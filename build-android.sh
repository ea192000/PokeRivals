#!/usr/bin/env bash
# Builds the Android APK into tauri/dist from Linux, without modifying src, next to it data.pkr (the game: the app
# downloads it from the release the first time it opens) and the release zips: PokeRivals-Android.zip (only the APK)
# and PokeRivals-Data.zip (only data.pkr), replaced if they exist. --no-zip skips the zips. The APK is only built
# again if something of its own changed (Rust, tauri.conf.json, the version, tauri/loader, icons, android.py), and
# data.pkr only if src changed. --force makes everything again.
# What Android needs (Java 17, SDK, NDK, Rust targets, Tauri command line) is installed by tauri/android.py, which
# also signs the APK with the game's own key (kept in tauri/android-tools/key: keep a copy).
# Use --no-minify to keep the JS, CSS and JSON unminified (--sin-minificar is the old name, still accepted): that
# build goes to tauri/dist/unminified.
# --binary-only builds only the APK (no check, copy or data.pkr); --data-only makes only data.pkr and its zip.
# Before building, tauri/check.py checks the source. --browser also starts the game in a browser (needs Playwright).
# --verbose shows every step of the APK build (to see why it fails: it prints a lot).
# What is missing is installed: the system packages (apt, asks for the sudo password), Rust and the Python libraries
# (in tauri/.venv-linux, so the system Python is not touched).
set -euo pipefail
cd "$(dirname "$0")"
RAIZ="$(pwd)"

OPCION=""
SALIDA="PokeRivals.apk"
DESTINO="dist"
ZIP="PokeRivals-Android.zip"
ZIP_DATOS="PokeRivals-Data.zip"
CON_ZIP=1
CHECK_ARGS=""
FORZAR=""
VERBOSO=""
SOLO=""
for A in "$@"; do
  case "$A" in
    --no-minify|--sin-minificar) OPCION="--no-minify"; SALIDA="PokeRivals-unminified.apk"; DESTINO="dist/unminified"; ZIP="PokeRivals-Android-unminified.zip"; ZIP_DATOS="PokeRivals-Data-unminified.zip" ;;
    --browser) CHECK_ARGS="--browser" ;;
    --no-zip) CON_ZIP="" ;;
    --force) FORZAR="--force" ;;
    --verbose) VERBOSO="--verbose" ;;
    --binary-only) SOLO="binary" ;;
    --data-only) SOLO="data" ;;
    *) echo "Usage: ./build-android.sh [--no-minify] [--browser] [--no-zip] [--force] [--verbose] [--binary-only | --data-only]"; exit 1 ;;
  esac
done
if [ ! -f "$RAIZ/tauri/prepare-build.py" ]; then
  echo "The local Tauri folder or its preparation script was not found."
  exit 1
fi

# System packages: the compiler and Python (the Tauri command line also needs the WebKitGTK headers to install)
PAQUETES="build-essential curl wget file unzip pkg-config libwebkit2gtk-4.1-dev libssl-dev python3 python3-venv python3-pip"
FALTAN=""
for P in $PAQUETES; do
  dpkg -s "$P" >/dev/null 2>&1 || FALTAN="$FALTAN $P"
done
if [ -n "$FALTAN" ]; then
  if ! command -v apt-get >/dev/null 2>&1; then
    echo "These system packages are missing and there is no apt-get to install them:$FALTAN"
    exit 1
  fi
  echo "Installing the system packages:$FALTAN"
  sudo apt-get update
  sudo apt-get install -y $FALTAN
fi

# Rust
[ -f "$HOME/.cargo/env" ] && . "$HOME/.cargo/env"
if ! command -v cargo >/dev/null 2>&1; then
  echo "Installing Rust..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
  . "$HOME/.cargo/env"
fi
cargo --version >/dev/null || { echo "cargo does not work. Check the Rust installation."; exit 1; }

# Python libraries: minifier (jsbeautifier, rcssmin), syntax check (tree-sitter) and, with --browser, Playwright
VENV="$RAIZ/tauri/.venv-linux"
if [ ! -x "$VENV/bin/python" ]; then
  echo "Preparing the Python environment..."
  python3 -m venv "$VENV"
fi
PYTHON="$VENV/bin/python"
LIBRERIAS="jsbeautifier==2.0.3 rcssmin==1.3.0 tree-sitter tree-sitter-javascript"
PRUEBA="import jsbeautifier, rcssmin, tree_sitter, tree_sitter_javascript; from jsbeautifier.javascript.tokenizer import TOKEN, Tokenizer"
if [ -n "$CHECK_ARGS" ]; then
  LIBRERIAS="$LIBRERIAS playwright"
  PRUEBA="$PRUEBA; import playwright"
fi
if ! "$PYTHON" -c "$PRUEBA" >/dev/null 2>&1; then
  echo "Installing: $LIBRERIAS"
  "$PYTHON" -m pip install $LIBRERIAS
  "$PYTHON" -c "$PRUEBA" || { echo "The installed libraries cannot be loaded."; exit 1; }
fi

# Only one build at a time: if another one is running, it says so and stops. On the way out, whatever happens,
# tauri.conf.json points back to src and the next build can start
export PR_BUILD_PID=$$
"$PYTHON" "$RAIZ/tauri/prepare-build.py" --start "$(basename "$0")" || exit 1
trap '"$PYTHON" "$RAIZ/tauri/prepare-build.py" --restore' EXIT

if [ "$SOLO" = "binary" ]; then
  # Only the program: it carries tauri/loader, the game is not checked, copied nor packed
  "$PYTHON" "$RAIZ/tauri/prepare-build.py" --loader || { echo "Could not point tauri.conf.json to tauri/loader."; exit 1; }
else
echo "Checking the source..."
"$PYTHON" "$RAIZ/tauri/check.py" $CHECK_ARGS || { echo "The source check failed: fix the problems above before building."; exit 1; }

echo "Preparing the site copy..."
"$PYTHON" "$RAIZ/tauri/prepare-build.py" $OPCION $FORZAR || { echo "Could not prepare the copy."; exit 1; }

echo "Checking the prepared site..."
"$PYTHON" "$RAIZ/tauri/check.py" --prebuild $CHECK_ARGS || { echo "The prepared site check failed: fix the problems above before building."; exit 1; }

echo "Packing the game into data.pkr..."
"$PYTHON" "$RAIZ/tauri/prepare-build.py" $FORZAR --pack "$RAIZ/tauri/$DESTINO" ${CON_ZIP:+"$ZIP_DATOS"} || { echo "Could not create data.pkr."; exit 1; }
fi
if [ "$SOLO" = "data" ]; then
  echo "Done (only the game): $RAIZ/tauri/$DESTINO/data.pkr"
  exit 0
fi

echo "Building PokeRivals for Android..."
if [ -n "$CON_ZIP" ]; then
  "$PYTHON" "$RAIZ/tauri/android.py" $FORZAR $VERBOSO "$DESTINO" "$SALIDA" "$ZIP"
else
  "$PYTHON" "$RAIZ/tauri/android.py" $FORZAR $VERBOSO "$DESTINO" "$SALIDA"
fi
echo "The app downloads data.pkr (the game) the first time it opens. Saved games are stored inside the app."
