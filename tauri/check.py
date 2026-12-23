#!/usr/bin/env python3
"""Checks the game's source (src/) before building the exe.

    python tauri/check.py               static checks (fast, no browser)
    python tauri/check.py --browser     also starts the game and loads every module in a browser
    python tauri/check.py --prebuild    check the prepared build copy after minification

Static checks:
  - every .json file parses
  - JS syntax (needs: pip install tree-sitter tree-sitter-javascript; skipped with a warning without it)
  - every `import ... from "/js/..."` points to an existing module that exports the imported names
  - every "js/...", "css/...", "server/..." path written in the code, css and html exists
  - every local src/href of the .html files exists
  - every song named in music.js / event-data.js exists in music/
  - no minified-looking lines (longer than MAX_LINE) in js/css
  - no leftover temporary files
  - every file of the network fingerprint list exists (server/data/fingerprint-files.json); with --prebuild, the
    copy's fingerprint.txt is the fingerprint of src (minifying must not change it)
  - language files (warnings, they don't stop the build): every language has the same keys as Spanish, no empty
    texts, every {@reference} exists and is not circular, the same {variables} and references as Spanish, at most one
    default language. A missing key shows nothing on screen (there is no fallback) and can break a screen.

--browser needs Playwright (pip install playwright) and Microsoft Edge or Chrome installed.
Exit code: 0 all good, 1 something failed.
"""
import argparse
import http.server
import json
import os
import re
import socketserver
import sys
import threading

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
CODE_DIRS = ("js", "server", "css")
MAX_LINE = 2000
LEFTOVERS = ("__lista.json",)
# Words that are valid as export/import aliases (`export { a as do }`) but that tree-sitter rejects
RESERVED = ("break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|"
            "for|function|if|import|in|instanceof|new|null|return|super|switch|this|throw|true|try|typeof|var|void|"
            "while|with|yield")

problems = []
warnings = []


def fail(group, text):
    problems.append((group, text))


def warn(group, text):
    warnings.append((group, text))


def read(path):
    with open(path, encoding="utf-8", errors="replace") as f:
        return f.read()


def files(exts, dirs=None):
    for base in dirs or [""]:
        for cur, subdirs, names in os.walk(os.path.join(SRC, base)):
            if os.path.relpath(cur, SRC).split(os.sep)[0] in ("sprites", "cries", "music", "fonts"):
                subdirs[:] = []
                continue
            for n in names:
                if n.endswith(exts):
                    yield os.path.join(cur, n)


def rel(path):
    return os.path.relpath(path, SRC).replace(os.sep, "/")


def check_json():
    count = 0
    for p in files((".json",)):
        count += 1
        try:
            json.loads(read(p))
        except ValueError as e:
            fail("json", f"{rel(p)}: {e}")
    return f"{count} JSON files"


def check_syntax():
    try:
        import tree_sitter_javascript as tsjs
        from tree_sitter import Language, Parser
    except ImportError:
        return "skipped"
    parser = Parser(Language(tsjs.language()))
    alias = re.compile(r"\bas\s+(?:%s)\b" % RESERVED)
    alias_left = re.compile(r"([{,]\s*)(?:%s)(\s+as\b)" % RESERVED)
    count = 0
    for p in files((".js",), CODE_DIRS):
        count += 1
        text = alias_left.sub(r"\1__alias__\2", alias.sub("as __alias__", read(p)))
        tree = parser.parse(text.encode("utf-8"))
        if not tree.root_node.has_error:
            missing = undeclared_exports(tree.root_node)
            if missing:
                fail("syntax", f"{rel(p)}: exports names it never declares: {', '.join(missing)}")
            continue
        lines = []

        def walk(node):
            if node.type == "ERROR" or node.is_missing:
                lines.append(node.start_point[0] + 1)
            for c in node.children:
                if c.has_error or c.is_missing or c.type == "ERROR":
                    walk(c)
        walk(tree.root_node)
        fail("syntax", f"{rel(p)}: error near line {lines[0] if lines else '?'}")
    return f"{count} JS files"


def undeclared_exports(root):
    """Names in `export { a as b }` with no top-level declaration or import: the browser refuses the module."""
    declared, exported = set(), []

    def names_in(node):
        if node.type in ("identifier", "shorthand_property_identifier_pattern"):
            declared.add(node.text.decode("utf-8"))
        for c in node.children:
            if c.type not in ("=", "default_value") and not (node.type == "pair_pattern" and c == node.child_by_field_name("key")):
                names_in(c) if c.type != "assignment_pattern" else names_in(c.child_by_field_name("left"))

    def top(node):
        if node.type in ("lexical_declaration", "variable_declaration"):
            for d in node.named_children:
                if d.type == "variable_declarator":
                    names_in(d.child_by_field_name("name"))
        elif node.type in ("function_declaration", "generator_function_declaration", "class_declaration"):
            n = node.child_by_field_name("name")
            if n:
                declared.add(n.text.decode("utf-8"))
        elif node.type == "import_statement":
            for d in node.named_children:
                if d.type == "import_clause":
                    for c in d.named_children:
                        if c.type == "identifier":
                            declared.add(c.text.decode("utf-8"))
                        elif c.type == "namespace_import":
                            names_in(c)
                        elif c.type == "named_imports":
                            for spec in c.named_children:
                                n = spec.child_by_field_name("alias") or spec.child_by_field_name("name")
                                declared.add(n.text.decode("utf-8"))
        elif node.type == "export_statement":
            if node.child_by_field_name("source"):
                return
            for c in node.named_children:
                if c.type == "export_clause":
                    for spec in c.named_children:
                        exported.append(spec.child_by_field_name("name").text.decode("utf-8"))
                else:
                    top(c)
    for node in root.named_children:
        top(node)
    return sorted({n for n in exported if n not in declared and n != "__alias__"})


EXPORT_LIST = re.compile(r"export\s*\{([^}]*)\}")
EXPORT_DECL = re.compile(r"export\s+(?:async\s+)?(?:function\*?|const|let|var|class)\s+([\w$]+)")
IMPORT = re.compile(r"""import\s*(?:([\w$]+)\s*,?\s*)?(?:\*\s*as\s+[\w$]+|\{([^}]*)\})?\s*from\s*["'](/[^"']+)["']""", re.S)
SIDE_IMPORT = re.compile(r"""import\s*["'](/[^"']+)["']""")
DYNAMIC_IMPORT = re.compile(r"""import\(\s*["'](/[^"']+)["']\s*\)""")


def exports_of(text):
    names = set()
    for m in EXPORT_LIST.finditer(text):
        for part in m.group(1).split(","):
            mm = re.match(r"\s*([\w$]+)(?:\s+as\s+([\w$]+))?", part)
            if mm:
                names.add(mm.group(2) or mm.group(1))
    names.update(EXPORT_DECL.findall(text))
    if re.search(r"export\s+default\b", text):
        names.add("default")
    return names, bool(re.search(r"export\s*\*\s*from", text))


_LISTINGS = {}


def exists_exact(path):
    """Whether a path relative to src exists with exactly that case (Windows does not tell; Linux and Android do)."""
    folder = SRC
    for part in [x for x in path.replace("\\", "/").split("/") if x and x != "."]:
        if folder not in _LISTINGS:
            try:
                _LISTINGS[folder] = set(os.listdir(folder))
            except OSError:
                return False
        if part not in _LISTINGS[folder]:
            return False
        folder = os.path.join(folder, part)
    return True


def check_imports():
    mods = {"/" + rel(p): read(p) for p in files((".js",), ("js", "server"))}
    exported = {path: exports_of(text) for path, text in mods.items()}
    names_checked = 0
    for path, text in mods.items():
        targets = [(m.group(3), m) for m in IMPORT.finditer(text)]
        for m in SIDE_IMPORT.finditer(text):
            targets.append((m.group(1), None))
        for m in DYNAMIC_IMPORT.finditer(text):
            targets.append((m.group(1), None))
        for target, m in targets:
            if target not in mods and not exists_exact(target.lstrip("/")):
                fail("imports", f"{path}: imports {target}, which does not exist")
                continue
            if m is None or target not in exported:
                continue
            names, star = exported[target]
            if m.group(1):
                names_checked += 1
                if "default" not in names and not star:
                    fail("imports", f"{path}: {target} has no default export")
            for part in (m.group(2) or "").split(","):
                part = part.strip()
                if not part:
                    continue
                names_checked += 1
                name = re.match(r"([\w$]+)", part).group(1)
                if name not in names and not star:
                    fail("imports", f"{path}: {target} does not export '{name}'")
    return f"{len(mods)} modules, {names_checked} imported names"


PATH_LITERAL = re.compile(r"""["'`]((?:/|\./)?(?:js|css|server)/[A-Za-z0-9_./-]+\.(?:js|css))(?:\?[^"'`\s]*)?["'`]""")


def check_paths():
    count = 0
    for p in list(files((".js", ".css", ".html"), CODE_DIRS)) + [os.path.join(SRC, "index.html")]:
        for m in PATH_LITERAL.finditer(read(p)):
            count += 1
            target = m.group(1).lstrip("/").lstrip("./") if m.group(1).startswith(("/", "./")) else m.group(1)
            if not exists_exact(target):
                fail("paths", f"{rel(p)}: {m.group(1)} does not exist")
    return f"{count} paths"


HTML_REF = re.compile(r"""(?:src|href)\s*=\s*["']([^"'#?]+)""")


def check_html():
    count = 0
    pages = [os.path.join(SRC, n) for n in sorted(os.listdir(SRC)) if n.endswith(".html")]
    static = os.path.join(SRC, "static")
    if os.path.isdir(static):
        pages += [os.path.join(static, n) for n in sorted(os.listdir(static)) if n.endswith(".html")]
    for page in pages:
        name = rel(page)
        for ref in HTML_REF.findall(read(page)):
            if re.match(r"[a-z]+:|//|data:", ref):
                continue
            count += 1
            if not exists_exact(ref.lstrip("/")):
                fail("html", f"{name}: {ref} does not exist")
    return f"{count} references"


def check_lines():
    for p in files((".js", ".css"), CODE_DIRS):
        longest = max((len(l) for l in read(p).split("\n")), default=0)
        if longest > MAX_LINE:
            fail("lines", f"{rel(p)}: a line has {longest} characters (minified? run the beautifier)")
    return f"max {MAX_LINE} characters per line"


def check_music():
    names = set(re.findall(r"""["'](battle(?:-[a-z-]+)?)["']""", read(os.path.join(SRC, "server", "logic", "music.js"))))
    names |= {"battle-" + m for m in re.findall(r"""musica:\s*["']([\w-]+)["']""", read(os.path.join(SRC, "server", "data", "event-data.js")))}
    for n in sorted(names):
        if not os.path.exists(os.path.join(SRC, "music", n + ".ogg")):
            fail("music", f"music/{n}.ogg does not exist")
    return f"{len(names)} songs named in the code"


LANG_REF = re.compile(r"\{@([A-Za-z_][\w.-]*)((?:\|\w+)*)\}")
LANG_VAR = re.compile(r"\{(?!@)(\d+|[A-Za-z_]\w*)(?:\|\w+)*\}")
# A word that agrees with an argument's gender: {0#ENVOYÉ|f:ENVOYÉE|fp:ENVOYÉES|mp:ENVOYÉS} (language-files.js GENERO)
LANG_GENDER = re.compile(r"\{(\d+)#([^{}|]*)((?:\|[^{}|]*)*)\}")
LANG_GENDERS = ("m", "f", "mp", "fp")
# Each language's own data, not texts to compare (the grammatical gender of its words)
LANG_OWN = ("genders.",)


def flatten(v, prefix=""):
    out = {}
    if isinstance(v, dict):
        for k, x in v.items():
            out.update(flatten(x, f"{prefix}{k}."))
    elif isinstance(v, list):
        for i, x in enumerate(v):
            out.update(flatten(x, f"{prefix}{i}."))
    else:
        out[prefix[:-1]] = v
    return out


def check_languages():
    folder = os.path.join(SRC, "languages")
    try:
        langs = json.loads(read(os.path.join(folder, "languages.json")))
    except Exception as e:
        warn("languages", f"languages/languages.json: {e}")
        return "no list"
    defaults = [c for c, d in langs.items() if d.get("predeterminado")]
    if len(defaults) > 1:
        warn("languages", f"more than one default language: {', '.join(defaults)}")
    texts = {}
    for code in langs:
        path = os.path.join(folder, code + ".json")
        if not os.path.exists(path):
            warn("languages", f"{code}: listed in languages.json but languages/{code}.json does not exist")
            continue
        try:
            texts[code] = flatten(json.loads(read(path)))
        except Exception as e:
            warn("languages", f"languages/{code}.json: {e}")
    base = texts.get("es")
    if base is None:
        warn("languages", "languages/es.json (the reference language) is missing")
        return "no reference"
    count = 0
    for code, t in texts.items():
        test_only = langs[code].get("soloPrueba")  # the template: same keys, every text empty on purpose
        for k in sorted(set(base) - set(t)):
            if not k.startswith(LANG_OWN):
                warn("languages", f"{code}: missing key {k}")
        for k in sorted(set(t) - set(base)):
            if not k.startswith(LANG_OWN):
                warn("languages", f"{code}: extra key {k} (not in es)")
        if test_only:
            continue
        for k, v in t.items():
            if k.startswith(LANG_OWN):
                continue
            count += 1
            if not isinstance(v, str):
                continue
            if not v.strip():
                warn("languages", f"{code}: {k} is empty")
            for m in LANG_GENDER.finditer(v):
                # A text without {variables} gets its value only to pick the form (the sex in the Pokédex details)
                if LANG_VAR.findall(v) and m.group(1) not in LANG_VAR.findall(v):
                    warn("languages", f"{code}: {k} has a gender word for {{{m.group(1)}}}, which the text does not use")
                for f in m.group(3).split("|")[1:]:
                    if f.split(":")[0] not in LANG_GENDERS or ":" not in f:
                        warn("languages", f"{code}: {k} has a gender word with a wrong form ({f}; use m, f, mp or fp)")
            for m in LANG_REF.finditer(v):
                seen, ref = [k], m.group(1)
                while True:
                    if ref in seen:
                        warn("languages", f"{code}: {k} has a circular reference ({' -> '.join(seen + [ref])})")
                        break
                    # A word with plural forms ({"one", "other"}) is its forms: {@names.movimiento|plural}
                    target = t.get(ref, t.get(ref + ".other"))
                    if not isinstance(target, str):
                        warn("languages", f"{code}: {k} points to {ref}, which does not exist")
                        break
                    seen.append(ref)
                    nxt = LANG_REF.search(target)
                    if not nxt:
                        break
                    ref = nxt.group(1)
            b = base.get(k)
            if code != "es" and isinstance(b, str):
                # The "one" form may carry the count where Spanish writes "1" / "un" (in French 0 takes "one" too)
                quitar = {"0"} if k.endswith(".one") else set()
                if sorted(set(LANG_VAR.findall(v)) - quitar) != sorted(set(LANG_VAR.findall(b)) - quitar):
                    warn("languages", f"{code}: {k} has other {{variables}} than es")
                # The same references, as many times each (not the Pokédex entries: each language has its own
                # official text, which names other things)
                if not k.startswith("dexEntries.") and sorted(m.group(1) for m in LANG_REF.finditer(v)) != sorted(m.group(1) for m in LANG_REF.finditer(b)):
                    warn("languages", f"{code}: {k} uses other {{@references}} than es")
    return f"{len(texts)} languages, {count} texts"


def check_leftovers():
    for n in LEFTOVERS:
        if os.path.exists(os.path.join(SRC, n)):
            fail("leftovers", f"src/{n} is a temporary file: delete it")
    return "ok"


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".json": "application/json", ".wasm": "application/wasm"}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=SRC, **k)

    def log_message(self, *a):
        pass


def check_browser():
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        fail("browser", "Playwright is not installed (python -m pip install playwright)")
        return "not run"
    socketserver.TCPServer.allow_reuse_address = True
    server = socketserver.ThreadingTCPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"
    mods = ["/" + rel(p) for p in files((".js",), ("js",))]
    errors = []
    with sync_playwright() as pw:
        browser = None
        for channel in ("msedge", "chrome", None):
            try:
                browser = pw.chromium.launch(channel=channel) if channel else pw.chromium.launch()
                break
            except Exception:
                continue
        if not browser:
            server.shutdown()
            fail("browser", "no browser found (install Microsoft Edge or Chrome, or run: playwright install chromium)")
            return "not run"
        # 1) the game starts without script errors
        page = browser.new_page()
        page.on("pageerror", lambda e: errors.append(f"game: {str(e)[:200]}"))
        page.goto(base + "/index.html")
        page.wait_for_timeout(6000)
        if not page.locator("button").count():
            fail("browser", "the game started without any button on screen")
        # 2) every module loads on its own (in the page of the game, once it has started)
        failed = page.evaluate(
            """async (mods) => {
              const bad = [];
              for (const m of mods) { try { await import(m); } catch (e) { bad.push(m + ': ' + String(e).slice(0, 160)); } }
              return bad;
            }""", mods)
        browser.close()
    server.shutdown()
    for e in errors:
        fail("browser", e)
    for e in failed:
        fail("browser", e)
    return f"game started + {len(mods)} modules imported"


def check_fingerprint():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import fingerprint
    src = os.path.join(ROOT, "src")
    with open(os.path.join(SRC, fingerprint.LISTA), encoding="utf-8-sig") as f:
        datos = json.load(f)
    for a in datos["archivos"]:
        if not os.path.isfile(os.path.join(SRC, a.replace("/", os.sep))):
            fail("fingerprint", f"{a} is in the list but does not exist")
    for c in datos["carpetas"]:
        if not os.path.isdir(os.path.join(SRC, c.replace("/", os.sep))):
            fail("fingerprint", f"folder {c} is in the list but does not exist")
    huella = fingerprint.calcular(src)
    if SRC != src:
        p = os.path.join(SRC, "fingerprint.txt")
        copia = read(p).strip() if os.path.isfile(p) else None
        if copia != huella:
            fail("fingerprint", f"fingerprint.txt of the copy is {copia}, src gives {huella}")
    elif os.path.exists(os.path.join(SRC, "fingerprint.txt")):
        fail("fingerprint", "src/fingerprint.txt must not exist (serve.py computes it; only the build copy has it)")
    return f"{huella}, {len(fingerprint.archivos(src))} files"


def main():
    global SRC
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--browser", action="store_true", help="also run the browser checks (Playwright)")
    ap.add_argument("--prebuild", action="store_true", help="check the prepared build copy instead of src")
    args = ap.parse_args()
    if args.prebuild:
        SRC = os.path.join(ROOT, "tauri", "prebuild")
        if not os.path.isdir(SRC):
            print("FAIL: prepared build copy not found")
            return 1
    steps = [("JSON", check_json), ("Syntax", check_syntax), ("Imports", check_imports), ("Paths", check_paths),
             ("HTML", check_html), ("Music", check_music)]
    if not args.prebuild:
        steps.append(("Lines", check_lines))
    steps.append(("Leftovers", check_leftovers))
    steps.append(("Fingerprint", check_fingerprint))
    steps.append(("Languages", check_languages))
    if args.browser:
        steps.append(("Browser", check_browser))
    skipped = []
    for title, fn in steps:
        before = len(problems)
        detail = fn()
        if detail == "skipped":
            skipped.append(title)
            print(f"{'FAIL' if args.prebuild else 'WARN'} {title}: skipped (python -m pip install tree-sitter tree-sitter-javascript)")
            continue
        warned = [w for w in warnings if w[0] == "languages"] if title == "Languages" else []
        print(f"{'FAIL' if len(problems) != before else 'WARN' if warned else 'OK  '} {title}: {detail}")
    if skipped:
        print(f"\nNot every check ran ({', '.join(skipped)}): install the libraries above for a full check.")
        if args.prebuild:
            return 1
    if warnings:
        # Warnings don't stop the build, but a missing text can leave a screen empty or broken: fix them first
        print(f"\n{len(warnings)} warning(s) (the build goes on):")
        for group, text in warnings[:60]:
            print(f"  [{group}] {text}")
        if len(warnings) > 60:
            print(f"  ... and {len(warnings) - 60} more")
    if problems:
        print(f"\n{len(problems)} problem(s):")
        for group, text in problems[:60]:
            print(f"  [{group}] {text}")
        if len(problems) > 60:
            print(f"  ... and {len(problems) - 60} more")
        return 1
    print("\nAll checks passed." + (" (with warnings)" if warnings else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
