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
  --restore                point tauri.conf.json back to ../src

The old homemade CSS minifier removed spaces that change the meaning
(e.g. `.parent :not(...)` -> `.parent:not(...)`, `) .child` -> `).child`). That is
why rcssmin is used now: it knows which spaces must be kept.

If the check fails for a file while minifying, that file is left as it was.
"""
import json
import os
import shutil
import sys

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


# Marks of what was generated (tauri/target, ignored by Git): what src, version and options each thing came from
MARKS = os.path.join(TAURI, "target", "program-marks")
COPY_MARK = os.path.join(MARKS, "prebuild.txt")


# --force: no mark counts, everything is made again
FORCE = "--force" in sys.argv


def read_mark(path):
    if FORCE:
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
    if not os.path.isdir(COPIA) or not read_mark(COPY_MARK):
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
    write_mark(mark_of(target), read_mark(COPY_MARK))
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
    write_mark(mark_of(target), read_mark(COPY_MARK))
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
    if "--restore" in sys.argv or "--restaurar" in sys.argv:
        restaurar()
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
