# -*- coding: utf-8 -*-
"""Builds the copy of the game that the compiler reads, with the JS, CSS and JSON minified.

It does not touch src. It copies the site to tauri/prebuild, minifies
the .js (jsbeautifier tokenizer), the .css (rcssmin) and the .json (json module) in that copy, and points
tauri.conf.json to tauri/loader: the program carries only the loading page, the game goes in data.pkr.

  (no flags)       minify .js, .css and .json
  --no-minify      copy as is, without touching .js, .css or .json (same flag as build-windows.bat)
  --pack <folder> [<zip>]  pack tauri/prebuild into <folder>/data.pkr (after checking it), with this version's
                           mark, and that file alone into <folder>/<zip> for the release (PokeRivals-Data.zip)

If src, the version and the minify option did not change since the last time, the copy, data.pkr and its zip are
reused as they are (the three build scripts share them): only tauri.conf.json is pointed to tauri/loader.
--force (with any of the above) makes everything again: the copy, data.pkr, its zip, and the program counts as changed.
  --binary-up-to-date <program> [<file>...]  exit 0 if <program> was built from the same program sources (Rust,
                           tauri.conf.json, tauri/loader, icons, version and the given files): only data.pkr changes
  --binary-mark <program> [<file>...]  note those sources after building <program>
  --loader                 only point tauri.conf.json to tauri/loader (to build the program alone: --binary-only)
  --start <script>         the first step of the build scripts: only one build at a time. If another one is running in
                           another window it says so and fails, and the script stops there
  --restore                point tauri.conf.json back to ../src and let the next build start

The old homemade CSS minifier removed spaces that change the meaning
(e.g. `.parent :not(...)` -> `.parent:not(...)`, `) .child` -> `).child`). That is
why rcssmin is used now: it knows which spaces must be kept.

If the check fails for a file while minifying, that file is left as it was.
"""
import json
import os
import shutil
import sys
import time

import fingerprint
import jsbeautifier
import rcssmin
from jsbeautifier.javascript.tokenizer import TOKEN, Tokenizer

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SITIO = os.path.join(RAIZ, "src")
TAURI = os.path.join(RAIZ, "tauri")
COPIA = os.path.join(TAURI, "prebuild")
CONF = os.path.join(TAURI, "tauri.conf.json")
CONF_BACKUP = os.path.join(TAURI, "tauri.conf.json.antes-copia")
DIST_ORIGINAL = '"frontendDist": "../src"'
DIST_COPIA = '"frontendDist": "loader"'
# The game file next to the program (tauri/src/data.rs reads it) and the version mark inside it
DATA_FILE = "data.pkr"
DATA_VERSION_FILE = "data-version.txt"
# Already compressed: stored as they are (deflating them again only costs time)
STORED_TYPES = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".ogg", ".mp3", ".wav", ".m4a", ".woff", ".woff2", ".ttf", ".otf", ".zip"}


def tokens(src):
    opts = jsbeautifier.default_options()
    return list(Tokenizer(src, opts).tokenize())


def significativos(src):
    return [
        (t.type, t.text)
        for t in tokens(src)
        if t.type not in (TOKEN.COMMENT, TOKEN.BLOCK_COMMENT) and t.text
    ]


def pegaria(anterior, siguiente):
    if not anterior or not siguiente:
        return False
    x, y = anterior[-1], siguiente[0]
    if (x.isalnum() or x in "$_") and (y.isalnum() or y in "$_"):
        return True
    if x in "+-" and y == x:
        return True
    return False


def minificar_js(src):
    partes = []
    prev = ""
    for t in tokens(src):
        if t.type in (TOKEN.COMMENT, TOKEN.BLOCK_COMMENT) or not t.text:
            continue
        if partes and pegaria(prev, t.text):
            partes.append(" ")
        partes.append(t.text)
        prev = t.text
    return "".join(partes)


def minificar_css(src):
    """Minify with rcssmin (keeps the spaces of selectors and values)."""
    return rcssmin.cssmin(src)


def minificar_json(src):
    return json.dumps(json.loads(src), ensure_ascii=False, separators=(",", ":"))


def textos_css(src):
    out = []
    i, n = 0, len(src)
    while i < n:
        c = src[i]
        if c == "/" and i + 1 < n and src[i + 1] == "*":
            j = src.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in ('"', "'"):
            q = c
            i += 1
            buf = []
            while i < n:
                if src[i] == "\\" and i + 1 < n:
                    buf.append(src[i])
                    buf.append(src[i + 1])
                    i += 2
                    continue
                if src[i] == q:
                    i += 1
                    break
                buf.append(src[i])
                i += 1
            out.append("".join(buf))
            continue
        i += 1
    return out


def apretar_arbol(raiz):
    avisos = []
    for carpeta, _, nombres in os.walk(raiz):
        for nombre in nombres:
            ext = os.path.splitext(nombre)[1].lower()
            if ext not in (".js", ".css", ".json"):
                continue
            ruta = os.path.join(carpeta, nombre)
            texto = open(ruta, encoding="utf-8-sig" if ext == ".json" else "utf-8").read()
            try:
                if ext == ".js":
                    nuevo = minificar_js(texto)
                    if significativos(texto) != significativos(nuevo):
                        raise ValueError("the tokens do not match")
                elif ext == ".json":
                    nuevo = minificar_json(texto)
                    if json.loads(nuevo) != json.loads(texto):
                        raise ValueError("the data does not match")
                else:
                    nuevo = minificar_css(texto)
                    if textos_css(texto) != textos_css(nuevo):
                        raise ValueError("a quoted string changed")
            except Exception as e:
                avisos.append("%s (%s)" % (os.path.relpath(ruta, raiz), e))
                continue
            open(ruta, "w", encoding="utf-8", newline="\n").write(nuevo)
    return avisos


def restaurar():
    if not os.path.isfile(CONF_BACKUP):
        return
    shutil.copy2(CONF_BACKUP, CONF)
    os.remove(CONF_BACKUP)
    print("tauri.conf.json points back to src")


# Only one build at a time: they all share tauri.conf.json and tauri/prebuild. The one that ended first pointed
# tauri.conf.json back to src while the other was compiling, and that program came out with the whole game inside
LOCK = os.path.join(TAURI, "target", "building.json")


def windows_api():
    import ctypes
    from ctypes import wintypes

    class Process(ctypes.Structure):
        _fields_ = [("size", wintypes.DWORD), ("usage", wintypes.DWORD), ("pid", wintypes.DWORD),
                    ("heap", ctypes.c_size_t), ("module", wintypes.DWORD), ("threads", wintypes.DWORD),
                    ("parent", wintypes.DWORD), ("priority", wintypes.LONG), ("flags", wintypes.DWORD),
                    ("program", wintypes.WCHAR * 260)]

    k = ctypes.WinDLL("kernel32")
    for name in ("OpenProcess", "CreateToolhelp32Snapshot"):
        getattr(k, name).restype = wintypes.HANDLE
    k.CloseHandle.argtypes = [wintypes.HANDLE]
    k.GetExitCodeProcess.argtypes = [wintypes.HANDLE, ctypes.c_void_p]
    k.GetProcessTimes.argtypes = [wintypes.HANDLE] + [ctypes.c_void_p] * 4
    for name in ("Process32FirstW", "Process32NextW"):
        getattr(k, name).argtypes = [wintypes.HANDLE, ctypes.c_void_p]
    return k, ctypes, wintypes, Process


def process_start(pid):
    """When that process started, or None if it is not running (its number may belong to another one by now)."""
    if os.name != "nt":
        try:
            with open("/proc/%d/stat" % pid) as f:
                return f.read().rsplit(")", 1)[1].split()[19]
        except (OSError, IndexError):
            return None
    k, ctypes, wintypes, _ = windows_api()
    handle = k.OpenProcess(0x1000, False, pid)  # only to ask about it
    if not handle:
        return None
    try:
        code, times = wintypes.DWORD(), [wintypes.FILETIME() for _ in range(4)]
        if not k.GetExitCodeProcess(handle, ctypes.byref(code)) or code.value != 259:  # 259: still running
            return None
        if not k.GetProcessTimes(handle, *[ctypes.byref(t) for t in times]):
            return None
        return str(times[0].dwHighDateTime << 32 | times[0].dwLowDateTime)
    finally:
        k.CloseHandle(handle)


def build_window():
    """The process of the script that called this one, the same one in every step of a build."""
    if os.environ.get("PR_BUILD_PID"):  # the .sh scripts say it
        return int(os.environ["PR_BUILD_PID"])
    if os.name == "nt":
        k, ctypes, _, Process = windows_api()
        found, process = {}, Process()
        process.size = ctypes.sizeof(Process)
        snapshot = k.CreateToolhelp32Snapshot(2, 0)
        more = k.Process32FirstW(snapshot, ctypes.byref(process))
        while more:
            found[process.pid] = (process.parent, process.program.lower())
            more = k.Process32NextW(snapshot, ctypes.byref(process))
        k.CloseHandle(snapshot)
        pid = os.getpid()
        while pid in found:
            parent = found.pop(pid)[0]
            if parent in found and found[parent][1] == "cmd.exe":
                return parent
            pid = parent
    return os.getppid()


def other_build():
    """The build running in another window, or None. What a closed window left behind does not count."""
    try:
        with open(LOCK, encoding="utf-8") as f:
            build = json.load(f)
        running = build["started"] and process_start(build["pid"]) == build["started"]
        return build if running and build["pid"] != build_window() else None
    except (OSError, ValueError, KeyError, TypeError):
        return None


def stop_if_busy():
    build = other_build()
    if build:
        sys.exit("Another build is already running in another window: %s, since %s.\n"
                 "Nothing was touched. Wait for it to end and start this one again (if that window is not building "
                 "anything, close it)." % (build.get("script"), build.get("since")))


def start_build(script):
    os.makedirs(os.path.dirname(LOCK), exist_ok=True)
    pid = build_window()
    while True:
        stop_if_busy()
        if os.path.isfile(LOCK):
            os.remove(LOCK)
        try:
            with open(LOCK, "x", encoding="utf-8") as f:
                json.dump({"script": script, "since": time.strftime("%H:%M"), "pid": pid, "started": process_start(pid)}, f)
            return
        except FileExistsError:  # another one started at this very moment
            time.sleep(.5)


def end_build():
    if os.path.isfile(LOCK):
        os.remove(LOCK)


# Marks of what was generated (tauri/target, ignored by Git): what src, version and options each thing came from
MARKS = os.path.join(TAURI, "target", "program-marks")
COPY_MARK = os.path.join(MARKS, "prebuild.txt")


# --force: no mark counts, everything is made again
FORCE = "--force" in sys.argv


def read_mark(path, always=False):
    if FORCE and not always:
        return None
    try:
        return open(path, encoding="ascii").read().strip()
    except OSError:
        return None


def write_mark(path, value):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="ascii").write(value)


# Files the systems leave in the folders by themselves (picture previews, folder looks): never part of the game
def is_system_file(name):
    name = name.lower()
    return name.startswith(("thumbs.db", "ehthumbs", "._")) or name in ("desktop.ini", ".ds_store")


# What the copy comes from: every file of src (name, size and date), the version, the minify option and the scripts
# that make it
def source_fingerprint(no_minify):
    import hashlib
    h = hashlib.sha256()
    conf = json.load(open(CONF_BACKUP if os.path.isfile(CONF_BACKUP) else CONF, encoding="utf-8"))
    h.update(("%s|%s\n" % (conf["version"], "no-minify" if no_minify else "minify")).encode("utf-8"))
    for script in (os.path.abspath(__file__), os.path.abspath(fingerprint.__file__)):
        h.update(open(script, "rb").read().replace(b"\r\n", b"\n"))
    for root, dirs, files in os.walk(SITIO):
        dirs.sort()
        for name in sorted(files):
            if is_system_file(name):
                continue
            path = os.path.join(root, name)
            st = os.stat(path)
            inner = os.path.relpath(path, SITIO).replace(os.sep, "/")
            h.update(("%s|%d|%d\n" % (inner, st.st_size, st.st_mtime_ns)).encode("utf-8"))
    return h.hexdigest()


def point_to_loader():
    conf = open(CONF, encoding="utf-8").read()
    if DIST_ORIGINAL not in conf:
        sys.exit("tauri.conf.json does not point frontendDist to ../src")
    shutil.copy2(CONF, CONF_BACKUP)
    open(CONF, "w", encoding="utf-8", newline="\n").write(conf.replace(DIST_ORIGINAL, DIST_COPIA, 1))
    print("The program will carry tauri\\loader; the game goes in data.pkr (--pack)")


def preparar(no_minify=False):
    restaurar()
    source = source_fingerprint(no_minify)
    if os.path.isdir(COPIA) and read_mark(COPY_MARK) == source:
        print("src did not change: tauri\\prebuild is reused")
        point_to_loader()
        return
    if os.path.isfile(COPY_MARK):
        os.remove(COPY_MARK)
    if os.path.isdir(COPIA):
        shutil.rmtree(COPIA)
    print("Copying the site to tauri\\prebuild ...")
    shutil.copytree(SITIO, COPIA, ignore=lambda folder, names: [n for n in names if is_system_file(n)])
    # The network fingerprint is computed over src (minifying must not change it): the exe reads this file
    game_print = fingerprint.calcular(SITIO)
    open(os.path.join(COPIA, "fingerprint.txt"), "w", encoding="ascii", newline="\n").write(game_print)
    print("Game fingerprint:", game_print)
    warnings = []
    if no_minify:
        print("Not minifying: the copy is identical to src")
    else:
        print("Minifying the .js, .css and .json of the copy ...")
        warnings = apretar_arbol(COPIA)
    point_to_loader()
    write_mark(COPY_MARK, source)
    if warnings:
        print("These files were left unminified (they still work in the copy):")
        for a in warnings:
            print(" -", a)


def mark_of(file):
    import hashlib
    return os.path.join(MARKS, "file-" + hashlib.sha256(os.path.abspath(file).lower().encode("utf-8")).hexdigest()[:16] + ".txt")


# data.pkr (and its zip) already made from this same copy: they stay as they are
def up_to_date(file):
    source = read_mark(COPY_MARK)
    return bool(source) and os.path.isfile(file) and read_mark(mark_of(file)) == source


def pack_data(folder):
    import zipfile
    if not os.path.isdir(COPIA) or not read_mark(COPY_MARK, True):
        sys.exit("tauri\\prebuild not found: prepare it first")
    if up_to_date(os.path.join(folder, DATA_FILE)):
        print("src did not change: data.pkr is reused")
        return
    conf = json.load(open(CONF_BACKUP if os.path.isfile(CONF_BACKUP) else CONF, encoding="utf-8"))
    version = conf["version"]
    os.makedirs(folder, exist_ok=True)
    target = os.path.join(folder, DATA_FILE)
    part = target + ".part"
    print("Packing the game into", target, "...")
    with zipfile.ZipFile(part, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        z.writestr(DATA_VERSION_FILE, version)
        for root, dirs, files in os.walk(COPIA):
            dirs.sort()
            for name in sorted(files):
                path = os.path.join(root, name)
                inner = os.path.relpath(path, COPIA).replace(os.sep, "/")
                method = zipfile.ZIP_STORED if os.path.splitext(name)[1].lower() in STORED_TYPES else zipfile.ZIP_DEFLATED
                z.write(path, inner, compress_type=method)
    os.replace(part, target)
    write_mark(mark_of(target), read_mark(COPY_MARK, True))
    print("data.pkr: version %s, %d MB" % (version, os.path.getsize(target) // 1048576))


def pack_zip(folder, name):
    import zipfile
    target = os.path.join(folder, name)
    if up_to_date(target):
        print("src did not change:", name, "is reused")
        return
    part = target + ".part"
    # data.pkr is already compressed inside: stored as it is
    with zipfile.ZipFile(part, "w", zipfile.ZIP_STORED) as z:
        z.write(os.path.join(folder, DATA_FILE), DATA_FILE)
    os.replace(part, target)
    write_mark(mark_of(target), read_mark(COPY_MARK, True))
    print("Zip:", target)


# What the program is built from: if none of it changed, the program already built is the same one
PROGRAM_SOURCES = ["src", "loader", "icons", "Cargo.toml", "Cargo.lock", "build.rs"]


def program_fingerprint(extras):
    import hashlib
    h = hashlib.sha256()
    paths = []
    for f in PROGRAM_SOURCES:
        path = os.path.join(TAURI, f)
        if os.path.isdir(path):
            for root, dirs, files in os.walk(path):
                dirs.sort()
                paths += [os.path.join(root, a) for a in sorted(files)]
        elif os.path.isfile(path):
            paths.append(path)
    # tauri.conf.json as it is in the repository (while building it points to tauri/loader)
    paths.append(CONF_BACKUP if os.path.isfile(CONF_BACKUP) else CONF)
    paths += [os.path.abspath(e) for e in extras]
    for path in paths:
        h.update(os.path.relpath(path, RAIZ).replace(os.sep, "/").replace(".antes-copia", "").encode("utf-8"))
        h.update(b"\0")
        h.update(open(path, "rb").read().replace(b"\r\n", b"\n"))
        h.update(b"\0")
    return h.hexdigest()


def program_mark(program):
    import hashlib
    key = hashlib.sha256(os.path.abspath(program).lower().encode("utf-8")).hexdigest()[:16]
    return os.path.join(TAURI, "target", "program-marks", key + ".txt")


def main():
    sys.argv[:] = [a for a in sys.argv if a != "--force"]
    if "--start" in sys.argv:
        start_build((sys.argv[sys.argv.index("--start") + 1:] or ["prepare-build.py"])[0])
        return 0
    if "--binary-up-to-date" not in sys.argv and "--binary-mark" not in sys.argv:
        stop_if_busy()
    if "--restore" in sys.argv or "--restaurar" in sys.argv:
        restaurar()
        end_build()
        return 0
    if "--loader" in sys.argv:
        restaurar()
        point_to_loader()
        return 0
    if "--pack" in sys.argv:
        i = sys.argv.index("--pack")
        if i + 1 >= len(sys.argv):
            sys.exit("Usage: prepare-build.py --pack <folder> [<zip>]")
        folder = os.path.abspath(sys.argv[i + 1])
        pack_data(folder)
        if i + 2 < len(sys.argv):
            pack_zip(folder, sys.argv[i + 2])
        return 0
    for option in ("--binary-up-to-date", "--binary-mark"):
        if option in sys.argv:
            i = sys.argv.index(option)
            if i + 1 >= len(sys.argv):
                sys.exit("Usage: prepare-build.py %s <program> [<file>...]" % option)
            program, extras = sys.argv[i + 1], sys.argv[i + 2:]
            mark = program_mark(program)
            if option == "--binary-mark":
                os.makedirs(os.path.dirname(mark), exist_ok=True)
                open(mark, "w", encoding="ascii").write(program_fingerprint(extras))
                return 0
            same = not FORCE and os.path.isfile(program) and os.path.isfile(mark) and \
                open(mark, encoding="ascii").read().strip() == program_fingerprint(extras)
            return 0 if same else 1
    if not os.path.isdir(SITIO):
        sys.exit("src folder not found")
    preparar(no_minify="--no-minify" in sys.argv or "--sin-apretar" in sys.argv)
    return 0


if __name__ == "__main__":
    sys.exit(main() or 0)
