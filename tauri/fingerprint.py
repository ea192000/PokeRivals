# -*- coding: utf-8 -*-
"""Game fingerprint for NETWORK BATTLE: two PCs only play together if theirs match.

It is computed over src (never over the minified copy), so the browser and the exe give the same one:
  - serve.py serves it at /fingerprint.txt, computed at that moment (always matches the code being played);
  - prepare-build.py writes it as fingerprint.txt into the build copy (the exe has no Python).
The files are listed in src/server/data/fingerprint-files.json: the game core and every file of its folders.
The \\r are ignored (CRLF or LF gives the same). A missing file counts too.

    python tauri/fingerprint.py          prints the fingerprint of src and how many files it covers
"""
import hashlib
import json
import os
import sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SRC = os.path.join(RAIZ, "src")
LISTA = "server/data/fingerprint-files.json"


def archivos(src=SRC):
    """Relative paths (with /) of every file that counts, sorted."""
    with open(os.path.join(src, LISTA), encoding="utf-8-sig") as f:
        datos = json.load(f)
    rutas = set(datos["archivos"])
    for carpeta in datos["carpetas"]:
        for cur, _, nombres in os.walk(os.path.join(src, carpeta)):
            for n in nombres:
                if n.endswith(".js"):
                    rutas.add(os.path.relpath(os.path.join(cur, n), src).replace(os.sep, "/"))
    return sorted(rutas)


def calcular(src=SRC):
    """8 hex characters (sha256 of every file, name and content)."""
    h = hashlib.sha256()
    for ruta in archivos(src):
        h.update(ruta.encode("utf-8") + b"\0")
        try:
            with open(os.path.join(src, ruta.replace("/", os.sep)), "rb") as f:
                h.update(f.read().replace(b"\r", b""))
        except OSError:
            h.update(b"\xff")
        h.update(b"\0")
    return h.hexdigest()[:8]


if __name__ == "__main__":
    print(calcular(), "-", len(archivos()), "files")
    sys.exit(0)
