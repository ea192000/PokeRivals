# Local server for PokeRivals.
# Usage:  python tauri/serve.py [port] [--network-port N] [--no-network]
#         (then open http://127.0.0.1:8000/)
# Serves the src folder as the web root, with the MIME types that the ES modules,
# the .webp sprites and the .ogg cries need.
#
# It also starts the relay for NETWORK BATTLE (port 47800 by default), so the browser
# can host and join rooms. The desktop version (exe) has this relay built in.
# Use --no-network to serve the game only.
#
# The relay does the same job as the exe's relay (Rust / Tauri): open a port and pass
# messages between the host and the players who join. It simulates nothing: the game
# runs the battle.
#   ws://IP:port/host   -> the host (only one)
#   ws://IP:port/guest  -> whoever joins (up to 3)
#   GET http://IP:port/ping -> {"host": true/false}, without joining (saved rooms)
# What the host sends without "para" goes to everyone; with "para": id, only to that one.
# What a guest sends goes to the host with "de": id.
# The message types ("rele", "entro", "salio", "hostCayo", "echar", "para", "de") are the
# game's wire protocol (see src/server/screens/online-screen.js): do not rename them.
import argparse
import asyncio
import base64
import hashlib
import http.server
import functools
import json
import os
import socket
import struct
import sys
import threading

import fingerprint

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src")

# Relay state
PORT = 47800
MAX_GUESTS = 3
MAX_MESSAGE = 1 << 20
GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
host = None
guests = {}


class Server(http.server.ThreadingHTTPServer):
    # A page load asks for dozens of files at once: with the default queue (5),
    # Windows refuses some connections and the browser gets nothing.
    request_queue_size = 128

    def handle_error(self, request, client_address):
        # The browser cuts the download if the page is refreshed while a large
        # file is still being sent. The file on disk stays intact.
        kind, value, _ = sys.exc_info()
        if isinstance(value, (ConnectionAbortedError, ConnectionResetError, BrokenPipeError)):
            return
        super().handle_error(request, client_address)


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".json": "application/json",
        ".webp": "image/webp",
        ".ogg": "audio/ogg",
        ".woff2": "font/woff2",
        ".svg": "image/svg+xml",
        ".css": "text/css",
        ".html": "text/html",
        ".png": "image/png",
        ".jpg": "image/jpeg",
    }

    def end_headers(self):
        # The browser keeps the files and a normal refresh does not request them again.
        # no-cache forces it to ask: if the file did not change, the answer is 304 and
        # it is not downloaded again. If it was edited, the new one is sent. This
        # includes the program (.js, .json, .css, .html and "/", which is index.html), not
        # just the music.
        path = self.path.split("?", 1)[0]
        if path.endswith(("/", ".ogg", ".js", ".json", ".css", ".html")):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, format, *args):
        pass  # clean console

    def do_GET(self):
        # Game fingerprint for NETWORK BATTLE (fingerprint.py), computed now over src: the exe has it as a file
        if self.path.split("?", 1)[0] == "/fingerprint.txt":
            cuerpo = fingerprint.calcular(ROOT).encode("ascii")
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(cuerpo)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(cuerpo)
            return
        super().do_GET()


def local_ips():
    ips = set()
    try:
        for r in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = r[4][0]
            if not ip.startswith("127."):
                ips.add(ip)
    except OSError:
        pass
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))
        ips.add(s.getsockname()[0])
        s.close()
    except OSError:
        pass
    v = sorted(ip for ip in ips if not ip.startswith("127."))
    # The one that reaches the internet first (the real network, not a virtual adapter)
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        if ip in v:
            v.remove(ip)
            v.insert(0, ip)
    except OSError:
        pass
    return v


class Client:
    def __init__(self, reader, writer, role, ident):
        self.reader, self.writer, self.role, self.id = reader, writer, role, ident
        self.alive = True

    async def send(self, obj):
        if not self.alive:
            return
        data = json.dumps(obj, separators=(",", ":")).encode("utf-8")
        n = len(data)
        if n < 126:
            header = struct.pack("!BB", 0x81, n)
        elif n < 65536:
            header = struct.pack("!BBH", 0x81, 126, n)
        else:
            header = struct.pack("!BBQ", 0x81, 127, n)
        try:
            self.writer.write(header + data)
            await self.writer.drain()
        except (ConnectionError, OSError):
            self.alive = False

    async def close(self):
        if self.alive:
            self.alive = False
            try:
                self.writer.write(struct.pack("!BBH", 0x88, 2, 1000))
                await self.writer.drain()
            except (ConnectionError, OSError):
                pass
        try:
            self.writer.close()
        except OSError:
            pass

    async def read(self):
        """Return the next text message, or None if the connection was closed."""
        parts = []
        while True:
            try:
                b0, b1 = await self.reader.readexactly(2)
                op = b0 & 0x0F
                n = b1 & 0x7F
                if n == 126:
                    (n,) = struct.unpack("!H", await self.reader.readexactly(2))
                elif n == 127:
                    (n,) = struct.unpack("!Q", await self.reader.readexactly(8))
                if n > MAX_MESSAGE:
                    return None
                mask = await self.reader.readexactly(4) if b1 & 0x80 else b"\0\0\0\0"
                data = bytearray(await self.reader.readexactly(n))
            except (asyncio.IncompleteReadError, ConnectionError, OSError):
                return None
            if b1 & 0x80:
                for i in range(n):
                    data[i] ^= mask[i & 3]
            if op == 0x8:
                return None
            if op == 0x9:  # ping -> pong
                try:
                    self.writer.write(struct.pack("!BB", 0x8A, len(data)) + bytes(data[:125]))
                    await self.writer.drain()
                except (ConnectionError, OSError):
                    return None
                continue
            if op == 0xA:
                continue
            parts.append(bytes(data))
            if b0 & 0x80:
                try:
                    return b"".join(parts).decode("utf-8")
                except UnicodeDecodeError:
                    return None


async def handle(reader, writer):
    global host
    client = None
    try:
        request = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), 5)
        lines = request.decode("latin-1").split("\r\n")
        path = lines[0].split(" ")[1] if len(lines[0].split(" ")) > 1 else "/"
        headers = {}
        for line in lines[1:]:
            if ":" in line:
                k, v = line.split(":", 1)
                headers[k.strip().lower()] = v.strip()
        key = headers.get("sec-websocket-key")
        # Saved rooms ask whether someone is hosting with a plain GET, without joining the room
        if path.startswith("/ping"):
            body = json.dumps({"host": host is not None and host.alive}).encode()
            writer.write(b"HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nAccess-Control-Allow-Origin: *\r\n"
                         b"Cache-Control: no-store\r\nContent-Length: " + str(len(body)).encode() + b"\r\nConnection: close\r\n\r\n" + body)
            await writer.drain()
            writer.close()
            return
        if not key:
            writer.write(b"HTTP/1.1 426 Upgrade Required\r\nContent-Length: 0\r\n\r\n")
            await writer.drain()
            writer.close()
            return
        accept = base64.b64encode(hashlib.sha1((key + GUID).encode()).digest()).decode()
        writer.write((
            "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
            f"Sec-WebSocket-Accept: {accept}\r\n\r\n").encode())
        await writer.drain()

        role = "host" if path.startswith("/host") else "guest"
        if role == "host":
            client = Client(reader, writer, "host", "host")
            if host is not None and host.alive:
                await client.send({"t": "rele", "error": "ocupado"})
                await client.close()
                client = None
                return
            host = client
            await client.send({"t": "rele", "rol": "host", "id": "host", "ips": local_ips(), "puerto": PORT})
            print("host connected")
        else:
            ident = next((f"g{i}" for i in range(1, MAX_GUESTS + 1) if f"g{i}" not in guests), None)
            client = Client(reader, writer, "guest", ident or "")
            if host is None or not host.alive:
                await client.send({"t": "rele", "error": "sinAnfitrion"})
                await client.close()
                client = None
                return
            if ident is None:
                await client.send({"t": "rele", "error": "llena"})
                await client.close()
                client = None
                return
            guests[ident] = client
            await client.send({"t": "rele", "rol": "guest", "id": ident})
            await host.send({"t": "entro", "id": ident})
            print("guest connected:", ident)

        while True:
            text = await client.read()
            if text is None:
                break
            try:
                msg = json.loads(text)
            except ValueError:
                continue
            if not isinstance(msg, dict):
                continue
            if client.role == "host":
                if msg.get("t") == "echar":  # the host kicks a guest: its connection is cut
                    g = guests.get(msg.get("id"))
                    if g is not None:
                        await g.close()
                    continue
                target = msg.pop("para", None)
                if target is not None:
                    # Addressed to a guest: only to them; if they already left, the message is dropped
                    recipients = [guests[target]] if target in guests else []
                else:
                    recipients = list(guests.values())
                for d in recipients:
                    await d.send(msg)
            elif host is not None and host.alive:
                msg["de"] = client.id
                await host.send(msg)
    except (asyncio.TimeoutError, asyncio.IncompleteReadError, ConnectionError, OSError):
        pass
    finally:
        if client is not None:
            if client.role == "host" and host is client:
                host = None
                print("host disconnected")
                for g in list(guests.values()):
                    await g.send({"t": "hostCayo"})
                    await g.close()
                guests.clear()
            elif client.role == "guest" and guests.get(client.id) is client:
                del guests[client.id]
                print("guest disconnected:", client.id)
                if host is not None and host.alive:
                    await host.send({"t": "salio", "id": client.id})
            await client.close()


async def relay_main():
    server = await asyncio.start_server(handle, "0.0.0.0", PORT)
    print(f"Network battle relay on port {PORT}")
    ips = local_ips()
    if ips:
        print("IP on the local network:", ", ".join(ips))
    async with server:
        await server.serve_forever()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="PokeRivals local server (game + network battle relay)")
    parser.add_argument("port", nargs="?", type=int, default=8000, help="web port (default 8000)")
    parser.add_argument("--network-port", type=int, default=47800, help="relay port (default 47800)")
    parser.add_argument("--no-network", action="store_true", help="serve the game only, without the network battle relay")
    args = parser.parse_args()
    PORT = args.network_port

    if not os.path.isdir(ROOT):
        sys.exit(f"Folder not found: {ROOT}")
    server = Server(
        ("127.0.0.1", args.port),
        functools.partial(Handler, directory=ROOT),
    )
    print(f"PokeRivals local at http://127.0.0.1:{args.port}/  (Ctrl+C to quit)")
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        if args.no_network:
            threading.Event().wait()
        else:
            try:
                asyncio.run(relay_main())
            except OSError as e:
                # The game keeps working; only NETWORK BATTLE is missing
                print(f"Could not open the network relay on port {PORT} ({e.strerror or e}). Is another server already running?")
                threading.Event().wait()
    except KeyboardInterrupt:
        pass
