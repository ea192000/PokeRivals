// Network battle relay inside the exe (the same as serve.py's relay): opens a TCP port with a minimal WebSocket and
// passes messages between the host and those who join. It simulates nothing: each PC runs the battle itself. Standard
// library only (+ serde_json, already included).
//   ws://IP:port/host   -> the host (only one)
//   ws://IP:port/guest  -> one who joins (up to 3)
//   GET http://IP:port/ping -> {"host": true/false}, without joining (saved rooms)
// What the host sends without "para" goes to everyone; with "para": id, only to that one.
// What a guest sends goes to the host with "de": id. (The message fields are the game's protocol: keep them.)
use serde_json::{json, Value};
use std::collections::HashMap;
use std::io::{ErrorKind, Read, Write};
use std::net::{IpAddr, Ipv4Addr, Shutdown, SocketAddr, TcpListener, TcpStream, ToSocketAddrs, UdpSocket};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::Duration;

const MAX_GUESTS: usize = 3;
const MAX_MESSAGE: u64 = 1 << 20;
const GUID: &str = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

// ---- SHA-1 and base64 (only for the WebSocket handshake) ---------------------------------

fn sha1(data: &[u8]) -> [u8; 20] {
    let mut h: [u32; 5] = [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0];
    let mut m = data.to_vec();
    let bits = (data.len() as u64) * 8;
    m.push(0x80);
    while m.len() % 64 != 56 {
        m.push(0);
    }
    m.extend_from_slice(&bits.to_be_bytes());
    for block in m.chunks(64) {
        let mut w = [0u32; 80];
        for i in 0..16 {
            w[i] = u32::from_be_bytes([block[4 * i], block[4 * i + 1], block[4 * i + 2], block[4 * i + 3]]);
        }
        for i in 16..80 {
            w[i] = (w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]).rotate_left(1);
        }
        let (mut a, mut b, mut c, mut d, mut e) = (h[0], h[1], h[2], h[3], h[4]);
        for (i, wi) in w.iter().enumerate() {
            let (f, k) = match i {
                0..=19 => ((b & c) | (!b & d), 0x5A827999u32),
                20..=39 => (b ^ c ^ d, 0x6ED9EBA1),
                40..=59 => ((b & c) | (b & d) | (c & d), 0x8F1BBCDC),
                _ => (b ^ c ^ d, 0xCA62C1D6),
            };
            let t = a
                .rotate_left(5)
                .wrapping_add(f)
                .wrapping_add(e)
                .wrapping_add(k)
                .wrapping_add(*wi);
            e = d;
            d = c;
            c = b.rotate_left(30);
            b = a;
            a = t;
        }
        h[0] = h[0].wrapping_add(a);
        h[1] = h[1].wrapping_add(b);
        h[2] = h[2].wrapping_add(c);
        h[3] = h[3].wrapping_add(d);
        h[4] = h[4].wrapping_add(e);
    }
    let mut out = [0u8; 20];
    for (i, x) in h.iter().enumerate() {
        out[4 * i..4 * i + 4].copy_from_slice(&x.to_be_bytes());
    }
    out
}

fn base64(data: &[u8]) -> String {
    const T: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut s = String::new();
    for chunk in data.chunks(3) {
        let n = (chunk[0] as u32) << 16
            | (*chunk.get(1).unwrap_or(&0) as u32) << 8
            | (*chunk.get(2).unwrap_or(&0) as u32);
        s.push(T[(n >> 18) as usize & 63] as char);
        s.push(T[(n >> 12) as usize & 63] as char);
        s.push(if chunk.len() > 1 { T[(n >> 6) as usize & 63] as char } else { '=' });
        s.push(if chunk.len() > 2 { T[n as usize & 63] as char } else { '=' });
    }
    s
}

// ---- Connected client ---------------------------------------------------------------------

fn frame(op: u8, data: &[u8]) -> Vec<u8> {
    let mut v = vec![0x80 | op];
    let n = data.len();
    if n < 126 {
        v.push(n as u8);
    } else if n < 65536 {
        v.push(126);
        v.extend_from_slice(&(n as u16).to_be_bytes());
    } else {
        v.push(127);
        v.extend_from_slice(&(n as u64).to_be_bytes());
    }
    v.extend_from_slice(data);
    v
}

#[derive(Clone)]
struct Client {
    token: u64,
    stream: Arc<Mutex<TcpStream>>,
}

impl Client {
    fn write(&self, bytes: &[u8]) -> bool {
        match self.stream.lock() {
            Ok(mut f) => f.write_all(bytes).is_ok(),
            Err(_) => false,
        }
    }

    fn send(&self, v: &Value) -> bool {
        self.write(&frame(0x1, v.to_string().as_bytes()))
    }

    fn close(&self) {
        if let Ok(mut f) = self.stream.lock() {
            let _ = f.write_all(&[0x88, 2, 0x03, 0xE8]);
            let _ = f.shutdown(Shutdown::Both);
        }
    }
}

// The next text message, or None if it closed or something invalid came
fn read_message(reader: &mut TcpStream, me: &Client) -> Option<String> {
    let mut parts: Vec<u8> = Vec::new();
    loop {
        let mut head = [0u8; 2];
        reader.read_exact(&mut head).ok()?;
        let op = head[0] & 0x0F;
        let masked = head[1] & 0x80 != 0;
        let mut n = (head[1] & 0x7F) as u64;
        if n == 126 {
            let mut b = [0u8; 2];
            reader.read_exact(&mut b).ok()?;
            n = u16::from_be_bytes(b) as u64;
        } else if n == 127 {
            let mut b = [0u8; 8];
            reader.read_exact(&mut b).ok()?;
            n = u64::from_be_bytes(b);
        }
        if n > MAX_MESSAGE {
            return None;
        }
        let mut mask = [0u8; 4];
        if masked {
            reader.read_exact(&mut mask).ok()?;
        }
        let mut data = vec![0u8; n as usize];
        reader.read_exact(&mut data).ok()?;
        if masked {
            for (i, x) in data.iter_mut().enumerate() {
                *x ^= mask[i & 3];
            }
        }
        match op {
            0x8 => return None,
            0x9 => {
                let len = data.len().min(125);
                me.write(&frame(0xA, &data[..len]));
                continue;
            }
            0xA => continue,
            _ => {}
        }
        parts.extend_from_slice(&data);
        if parts.len() as u64 > MAX_MESSAGE {
            return None;
        }
        if head[0] & 0x80 != 0 {
            return String::from_utf8(parts).ok();
        }
    }
}

// The handshake's HTTP header: (path, WebSocket key)
fn read_header(stream: &mut TcpStream) -> Option<(String, Option<String>)> {
    let mut buf: Vec<u8> = Vec::new();
    let mut one = [0u8; 1];
    while !buf.ends_with(b"\r\n\r\n") {
        if buf.len() > 8192 {
            return None;
        }
        stream.read_exact(&mut one).ok()?;
        buf.push(one[0]);
    }
    let text = String::from_utf8_lossy(&buf).to_string();
    let mut lines = text.split("\r\n");
    let first = lines.next()?;
    let path = first.split(' ').nth(1).unwrap_or("/").to_string();
    let mut key = None;
    for l in lines {
        if let Some((k, v)) = l.split_once(':') {
            if k.trim().eq_ignore_ascii_case("sec-websocket-key") {
                key = Some(v.trim().to_string());
            }
        }
    }
    Some((path, key))
}

// ---- This PC's IP on the local network --------------------------------------------------

fn local_ips() -> Vec<String> {
    let mut v: Vec<Ipv4Addr> = Vec::new();
    let mut add = |ip: Ipv4Addr| {
        if !ip.is_loopback() && !ip.is_link_local() && !ip.is_unspecified() && !v.contains(&ip) {
            v.push(ip);
        }
    };
    if let Ok(name) = std::env::var("COMPUTERNAME") {
        if let Ok(it) = (name.as_str(), 0u16).to_socket_addrs() {
            for a in it {
                if let IpAddr::V4(ip) = a.ip() {
                    add(ip);
                }
            }
        }
    }
    // Sending nothing: a UDP connect only picks the interface it would use to reach that range
    for target in ["10.255.255.255:1", "172.31.255.255:1", "192.168.255.255:1"] {
        if let Ok(s) = UdpSocket::bind("0.0.0.0:0") {
            if s.connect(target).is_ok() {
                if let Ok(SocketAddr::V4(a)) = s.local_addr() {
                    add(*a.ip());
                }
            }
        }
    }
    v.sort();
    // The one that reaches the internet first (the real network, not a virtual adapter)
    if let Ok(s) = UdpSocket::bind("0.0.0.0:0") {
        if s.connect("8.8.8.8:80").is_ok() {
            if let Ok(SocketAddr::V4(a)) = s.local_addr() {
                if let Some(i) = v.iter().position(|ip| ip == a.ip()) {
                    let ip = v.remove(i);
                    v.insert(0, ip);
                }
            }
        }
    }
    v.iter().map(|ip| ip.to_string()).collect()
}

// ---- Room ---------------------------------------------------------------------------------

#[derive(Default)]
struct Room {
    host: Option<Client>,
    guests: HashMap<String, Client>,
}

pub struct Relay {
    stop: Arc<AtomicBool>,
    room: Arc<Mutex<Room>>,
    thread: Option<JoinHandle<()>>,
}

impl Relay {
    // Opens the port. Err("ocupado") if another program already uses it (the game reads that word).
    pub fn open(port: u16) -> Result<Relay, String> {
        let listener = TcpListener::bind(("0.0.0.0", port)).map_err(|e| {
            if e.kind() == ErrorKind::AddrInUse {
                "ocupado".to_string()
            } else {
                format!("error: {e}")
            }
        })?;
        listener.set_nonblocking(true).map_err(|e| format!("error: {e}"))?;
        let stop = Arc::new(AtomicBool::new(false));
        let room = Arc::new(Mutex::new(Room::default()));
        let counter = Arc::new(AtomicU64::new(1));
        let (p, s) = (stop.clone(), room.clone());
        let thread = thread::spawn(move || {
            while !p.load(Ordering::Relaxed) {
                match listener.accept() {
                    Ok((stream, _)) => {
                        let _ = stream.set_nonblocking(false);
                        let (s, c) = (s.clone(), counter.clone());
                        thread::spawn(move || serve(stream, s, port, c));
                    }
                    Err(e) if e.kind() == ErrorKind::WouldBlock => thread::sleep(Duration::from_millis(30)),
                    Err(_) => thread::sleep(Duration::from_millis(100)),
                }
            }
            // Leaving here frees the port (the listener is dropped)
        });
        Ok(Relay { stop, room, thread: Some(thread) })
    }

    // Closes the port and cuts everyone connected
    pub fn close(mut self) {
        self.stop.store(true, Ordering::Relaxed);
        if let Some(h) = self.thread.take() {
            let _ = h.join();
        }
        let everyone: Vec<Client> = match self.room.lock() {
            Ok(s) => s.host.iter().cloned().chain(s.guests.values().cloned()).collect(),
            Err(_) => Vec::new(),
        };
        for c in everyone {
            c.close();
        }
    }
}

fn serve(mut stream: TcpStream, room: Arc<Mutex<Room>>, port: u16, counter: Arc<AtomicU64>) {
    let _ = stream.set_nodelay(true);
    let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
    let Some((path, key)) = read_header(&mut stream) else { return };
    // Saved rooms ask whether someone is hosting with a plain GET, without joining the room
    if path.starts_with("/ping") {
        let hosting = room.lock().map(|s| s.host.is_some()).unwrap_or(false);
        let body = json!({ "host": hosting }).to_string();
        let response = format!(
            "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-store\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
            body.len()
        );
        let _ = stream.write_all(response.as_bytes());
        return;
    }
    let Some(key) = key else {
        let _ = stream.write_all(b"HTTP/1.1 426 Upgrade Required\r\nContent-Length: 0\r\n\r\n");
        return;
    };
    let accept = base64(&sha1(format!("{key}{GUID}").as_bytes()));
    let response = format!(
        "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: {accept}\r\n\r\n"
    );
    if stream.write_all(response.as_bytes()).is_err() {
        return;
    }
    let _ = stream.set_read_timeout(None);
    let _ = stream.set_write_timeout(Some(Duration::from_secs(5)));
    let Ok(writer) = stream.try_clone() else { return };
    let cli = Client { token: counter.fetch_add(1, Ordering::Relaxed), stream: Arc::new(Mutex::new(writer)) };
    let is_host = path.starts_with("/host");

    // Sign up in the room
    let ident: String;
    {
        let Ok(mut s) = room.lock() else { return };
        if is_host {
            if s.host.is_some() {
                cli.send(&json!({"t": "rele", "error": "ocupado"}));
                cli.close();
                return;
            }
            s.host = Some(cli.clone());
            ident = "host".to_string();
            cli.send(&json!({"t": "rele", "rol": "host", "id": "host", "ips": local_ips(), "puerto": port}));
        } else {
            let Some(host) = s.host.clone() else {
                cli.send(&json!({"t": "rele", "error": "sinAnfitrion"}));
                cli.close();
                return;
            };
            let free = (1..=MAX_GUESTS)
                .map(|i| format!("g{i}"))
                .find(|k| !s.guests.contains_key(k));
            let Some(id) = free else {
                cli.send(&json!({"t": "rele", "error": "llena"}));
                cli.close();
                return;
            };
            s.guests.insert(id.clone(), cli.clone());
            cli.send(&json!({"t": "rele", "rol": "guest", "id": id}));
            host.send(&json!({"t": "entro", "id": id}));
            ident = id;
        }
    }

    // Pass messages along
    while let Some(text) = read_message(&mut stream, &cli) {
        let Ok(Value::Object(mut obj)) = serde_json::from_str::<Value>(&text) else { continue };
        let Ok(s) = room.lock() else { break };
        if is_host {
            // The host kicks a guest: the relay cuts their connection
            if obj.get("t").and_then(|v| v.as_str()) == Some("echar") {
                if let Some(g) = obj.get("id").and_then(|v| v.as_str()).and_then(|i| s.guests.get(i)) {
                    g.close();
                }
                continue;
            }
            let to = obj.remove("para").and_then(|v| v.as_str().map(String::from));
            let msg = Value::Object(obj);
            match to.as_ref().map(|p| s.guests.get(p)) {
                // Addressed to a guest: only to them. If they already left, the message is dropped.
                Some(Some(d)) => {
                    d.send(&msg);
                }
                Some(None) => {}
                None => {
                    for d in s.guests.values() {
                        d.send(&msg);
                    }
                }
            }
        } else if let Some(a) = &s.host {
            obj.insert("de".to_string(), json!(ident));
            a.send(&Value::Object(obj));
        }
    }

    // They left: tell the others
    if let Ok(mut s) = room.lock() {
        if is_host {
            if s.host.as_ref().map(|a| a.token) == Some(cli.token) {
                s.host = None;
                for (_, g) in s.guests.drain() {
                    g.send(&json!({"t": "hostCayo"}));
                    g.close();
                }
            }
        } else if s.guests.get(&ident).map(|g| g.token) == Some(cli.token) {
            s.guests.remove(&ident);
            if let Some(a) = &s.host {
                a.send(&json!({"t": "salio", "id": ident}));
            }
        }
    }
    cli.close();
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn websocket_handshake() {
        // The example of RFC 6455
        let key = "dGhlIHNhbXBsZSBub25jZQ==";
        let accept = base64(&sha1(format!("{key}{GUID}").as_bytes()));
        assert_eq!(accept, "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=");
    }
}
