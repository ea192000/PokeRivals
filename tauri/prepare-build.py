# -*- coding: utf-8 -*-
"""Builds the copy of the game that the compiler reads, with the JS, CSS and JSON minified.

It does not touch src. It copies the site to tauri/prebuild, minifies
the .js (jsbeautifier tokenizer), the .css (rcssmin) and the .json (json module) in that copy, and points
tauri.conf.json to that folder.

  (no flags)     minify .js, .css and .json
  --no-minify    copy as is, without touching .js, .css or .json (same flag as build.bat)
  --restore      point tauri.conf.json back to ../src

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
DIST_COPIA = '"frontendDist": "prebuild"'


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


def preparar(sin_apretar=False):
    restaurar()
    if os.path.isdir(COPIA):
        shutil.rmtree(COPIA)
    print("Copying the site to tauri\\prebuild ...")
    shutil.copytree(SITIO, COPIA)
    # The network fingerprint is computed over src (minifying must not change it): the exe reads this file
    huella = fingerprint.calcular(SITIO)
    open(os.path.join(COPIA, "huella.txt"), "w", encoding="ascii", newline="\n").write(huella)
    print("Game fingerprint:", huella)
    avisos = []
    if sin_apretar:
        print("Not minifying: the copy is identical to src")
    else:
        print("Minifying the .js, .css and .json of the copy ...")
        avisos = apretar_arbol(COPIA)
    conf = open(CONF, encoding="utf-8").read()
    if DIST_ORIGINAL not in conf:
        sys.exit("tauri.conf.json does not point frontendDist to ../src")
    shutil.copy2(CONF, CONF_BACKUP)
    open(CONF, "w", encoding="utf-8", newline="\n").write(conf.replace(DIST_ORIGINAL, DIST_COPIA, 1))
    print("The compiler will read tauri\\prebuild")
    if avisos:
        print("These files were left unminified (they still work in the copy):")
        for a in avisos:
            print(" -", a)


def main():
    if "--restore" in sys.argv or "--restaurar" in sys.argv:
        restaurar()
        return 0
    if not os.path.isdir(SITIO):
        sys.exit("src folder not found")
    preparar(sin_apretar="--no-minify" in sys.argv or "--sin-apretar" in sys.argv)
    return 0


if __name__ == "__main__":
    sys.exit(main() or 0)
