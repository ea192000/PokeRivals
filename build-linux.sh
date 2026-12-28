#!/usr/bin/env bash
# Builds the Linux AppImage into tauri/dist without modifying src, next to it data.pkr (the game: the AppImage needs it
# next to it) and the release zips: PokeRivals-Linux.zip (only the AppImage) and PokeRivals-Data.zip (only
# data.pkr), replaced if they exist. --no-zip skips the zips. The AppImage is only built again if something of its own
# changed (Rust, tauri.conf.json, the version, tauri/loader, icons): when only the game changed, only data.pkr is; and
# data.pkr only if src changed. --force makes everything again.
# Use --no-minify to keep the JS, CSS and JSON unminified (--sin-minificar is the old name, still accepted): that
# build goes to tauri/dist/unminified, with its own data.pkr.
# --binary-only builds only the AppImage (no check, copy or data.pkr); --data-only makes only data.pkr and its zip.
# Before building, tauri/check.py checks the source. --browser also starts the game in a browser (needs Playwright).
# --verbose shows every step of the AppImage build (to see why linuxdeploy fails: it prints a lot).
# What is missing is installed: the system packages (apt, asks for the sudo password), Rust, the Tauri command line
# and the Python libraries (in tauri/.venv-linux, so the system Python is not touched).
set -euo pipefail
cd "$(dirname "$0")"
RAIZ="$(pwd)"

OPCION=""
SALIDA="PokeRivals.AppImage"
DESTINO="dist"
ZIP="PokeRivals-Linux.zip"
ZIP_DATOS="PokeRivals-Data.zip"
CON_ZIP=1
CHECK_ARGS=""
FORZAR=""
VERBOSO=""
SOLO=""
for A in "$@"; do
  case "$A" in
    --no-minify|--sin-minificar) OPCION="--no-minify"; SALIDA="PokeRivals-unminified.AppImage"; DESTINO="dist/unminified"; ZIP="PokeRivals-Linux-unminified.zip"; ZIP_DATOS="PokeRivals-Data-unminified.zip" ;;
    --browser) CHECK_ARGS="--browser" ;;
    --no-zip) CON_ZIP="" ;;
    --force) FORZAR="--force" ;;
    --verbose) VERBOSO="--verbose" ;;
    --binary-only) SOLO="binary" ;;
    --data-only) SOLO="data" ;;
    *) echo "Usage: ./build-linux.sh [--no-minify] [--browser] [--no-zip] [--force] [--verbose] [--binary-only | --data-only]"; exit 1 ;;
  esac
done
if [ ! -f "$RAIZ/tauri/prepare-build.py" ]; then
  echo "The local Tauri folder or its preparation script was not found."
  exit 1
fi

# System packages: what Tauri needs on Linux (WebKitGTK), GStreamer (the sound, put inside the AppImage) and Python
PAQUETES="build-essential curl wget file patchelf pkg-config libwebkit2gtk-4.1-dev libxdo-dev libssl-dev
  libayatana-appindicator3-dev librsvg2-dev python3 python3-venv python3-pip
  gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-alsa
  libgstreamer1.0-dev libgstreamer-plugins-base1.0-dev"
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

# The Tauri command line: the one that builds the AppImage (the first time it takes several minutes)
if ! cargo tauri --version >/dev/null 2>&1; then
  echo "Installing the Tauri command line..."
  cargo install tauri-cli --version "^2" --locked
fi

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

cd "$RAIZ/tauri"
mkdir -p "$DESTINO"
if "$PYTHON" "$RAIZ/tauri/prepare-build.py" $FORZAR --binary-up-to-date "$DESTINO/$SALIDA" "$RAIZ/build-linux.sh"; then
  echo "The AppImage did not change: it is not built again (--force builds it)."
else
  echo "Building PokeRivals..."
  rm -rf target/release/bundle/appimage
  # Only the GStreamer plugins the game's sound uses (Ogg Vorbis files and Web Audio) go inside the AppImage: without
  # this folder Tauri's packer copies every plugin installed here, with their libraries (more than 100 MB). WebKitGTK
  # asks for some by name: deinterleave (in interleave) and scaletempo (in audiofx). tauriasset is added by Tauri
  PLUGINS="coreelements app playback typefindfunctions audioconvert audioresample audiofx interleave volume autodetect
    pulseaudio alsa ogg vorbis opus audioparsers gio"
  PLUGINS_DIR="$(pkg-config --variable=pluginsdir gstreamer-1.0)"
  export GSTREAMER_PLUGINS_DIR="$RAIZ/tauri/target/gstreamer-plugins"
  rm -rf "$GSTREAMER_PLUGINS_DIR"
  mkdir -p "$GSTREAMER_PLUGINS_DIR"
  for P in $PLUGINS; do
    cp "$PLUGINS_DIR/libgst$P.so" "$GSTREAMER_PLUGINS_DIR/" || { echo "The GStreamer plugin $P is missing."; exit 1; }
  done
  # Only for this build: the AppImage, with the PNG icon and GStreamer inside. The AppImage tools run without FUSE and
  # without stripping (it fails on recent systems)
  CONFIG='{"bundle":{"active":true,"targets":["appimage"],"icon":["icons/icon.png"],"linux":{"appimage":{"bundleMediaFramework":true}}}}'
  # With the program's own WebRTC (friends, battles online, profile transfer: Ubuntu's WebKitGTK has none). If it cannot
  # be downloaded or built, the build stops: a program without it cannot transfer profiles
  # An error inside WebRTC's own tasks ends only that task, not the whole game (on Linux only: Cargo.toml says abort)
  export CARGO_PROFILE_RELEASE_PANIC=unwind
  APPIMAGE_EXTRACT_AND_RUN=1 NO_STRIP=true cargo tauri build $VERBOSO --bundles appimage --config "$CONFIG" || {
    echo "The build failed: no new AppImage was made. Check the error above."
    exit 1
  }
  HECHO="$(ls -t target/release/bundle/appimage/*.AppImage 2>/dev/null | head -n 1 || true)"
  [ -n "$HECHO" ] || { echo "The AppImage was not created."; exit 1; }
  cp -f "$HECHO" "$DESTINO/$SALIDA"
  chmod +x "$DESTINO/$SALIDA"
  "$PYTHON" "$RAIZ/tauri/prepare-build.py" --binary-mark "$DESTINO/$SALIDA" "$RAIZ/build-linux.sh"
fi
echo "Done: $RAIZ/tauri/$DESTINO/$SALIDA"
echo "Game: $RAIZ/tauri/$DESTINO/data.pkr"
if [ -n "$CON_ZIP" ]; then
  "$PYTHON" -c "import sys, zipfile; z = zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED); z.write(sys.argv[2], sys.argv[3]); z.close()" "$DESTINO/$ZIP" "$DESTINO/$SALIDA" "$SALIDA" || { echo "Could not create the zip."; exit 1; }
  echo "Zip: $RAIZ/tauri/$DESTINO/$ZIP"
fi
echo "data.pkr has to stay next to the AppImage. Saved games are stored in the \"save\" folder next to the AppImage."
