# Android build (build-android.bat / build-android.sh call it after preparing the site in tauri/prebuild).
# Prepares what is missing, without Android Studio's window: Java 17 (Android Studio's own if it is installed, if not a
# portable one), the Android SDK and NDK (with sdkmanager), the Rust targets and the Tauri command line. Then builds
# the APK, signs it with the game's own key (created the first time: keep a copy, updates only install over an APK
# signed with the same key) and leaves it in tauri/dist, with its zip next to it.
# Everything it installs or creates goes in tauri/android-tools (ignored by git), nothing in the user's folder.
# Usage: python android.py [--force] [--verbose] <folder inside tauri> <apk name> [<zip name>]
# --verbose shows every step of the Tauri build (to see why it fails)
import os
import secrets
import shutil
import subprocess
import sys
import tarfile
import urllib.request
import zipfile
import json
from pathlib import Path

AQUI = Path(__file__).resolve().parent
WIN = os.name == "nt"
EXE = ".exe" if WIN else ""
BAT = ".bat" if WIN else ""

# Where the tools go when they are not installed yet. Android Studio's SDK and Java, if they are in their usual place,
# are used as they are.
BASE = AQUI / "android-tools"
STUDIO_SDK = Path(os.environ.get("LOCALAPPDATA", "")) / "Android" / "Sdk" if WIN else Path.home() / "Android" / "Sdk"
SDK_DEFAULT = STUDIO_SDK if (STUDIO_SDK / "platform-tools").is_dir() else BASE / "sdk"
JDK_PORTABLE = BASE / "jdk-17"
JDK_URL = ("https://aka.ms/download-jdk/microsoft-jdk-17-windows-x64.zip" if WIN
           else "https://aka.ms/download-jdk/microsoft-jdk-17-linux-x64.tar.gz")
TOOLS_URL = "https://dl.google.com/android/repository/commandlinetools-%s-11076708_latest.zip" % ("win" if WIN else "linux")
BUILD_TOOLS = "34.0.0"
PLATFORM = "android-34"
NDK = "27.0.12077973"
# Phones (64 and 32 bits) and the PC emulator
TARGETS = {"aarch64": "aarch64-linux-android", "armv7": "armv7-linux-androideabi", "x86_64": "x86_64-linux-android"}
# Gradle's downloads and Android's settings (by default in the user's folder)
GRADLE_HOME = BASE / "gradle"
ANDROID_USER = BASE / "android-user"
# The Tauri command line, when it is not installed already
TAURI_CLI = BASE / "tauri-cli"
# The signing key: one for good (ignored by git)
KEY_FOLDER = Path(os.environ.get("POKERIVALS_ANDROID_KEY", BASE / "key"))
KEYSTORE = KEY_FOLDER / "pokerivals-release.jks"
KEY_DATA = KEY_FOLDER / "pokerivals-release.json"
ALIAS = "pokerivals"
# The Kotlin part of updating from the game (copied into the generated project)
# The Kotlin plugins (installer.rs registers them): the installer for updating, and the system bars and Back
PLUGINS = [AQUI / "android" / "InstallerPlugin.kt", AQUI / "android" / "SystemPlugin.kt"]


def fail(message):
    print(message)
    sys.exit(1)


def run(args, env=None, cwd=None, input_text=None, secret=None):
    shown = " ".join(str(a) for a in args)
    print(">", shown.replace(secret, "***") if secret else shown)
    r = subprocess.run([str(a) for a in args], env=env, cwd=cwd, input=input_text, text=True if input_text else None)
    if r.returncode != 0:
        fail("Failed: %s" % " ".join(str(a) for a in args))


def download(url, to):
    print("Downloading", url)
    to.parent.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(url) as r, open(to, "wb") as f:
        shutil.copyfileobj(r, f)


def unpack_single_folder(archive, to):
    # The archive holds one folder: its content goes to "to"
    tmp = to.parent / (to.name + ".tmp")
    shutil.rmtree(tmp, ignore_errors=True)
    if str(archive).endswith(".zip"):
        with zipfile.ZipFile(archive) as z:
            z.extractall(tmp)
    else:
        with tarfile.open(archive) as t:
            t.extractall(tmp)
    inner = [p for p in tmp.iterdir()]
    source = inner[0] if len(inner) == 1 and inner[0].is_dir() else tmp
    shutil.rmtree(to, ignore_errors=True)
    shutil.move(str(source), str(to))
    shutil.rmtree(tmp, ignore_errors=True)
    if not WIN:
        for p in to.rglob("*"):
            if p.is_file() and p.parent.name == "bin":
                p.chmod(0o755)


def java_version(home):
    java = Path(home) / "bin" / ("java" + EXE)
    if not java.is_file():
        return 0
    try:
        out = subprocess.run([str(java), "-version"], capture_output=True, text=True).stderr
        first = out.split('"')[1] if '"' in out else ""
        major = first.split(".")[0]
        return int(major) if major.isdigit() else 0
    except Exception:
        return 0


def find_java():
    candidates = [os.environ.get("JAVA_HOME", "")]
    if WIN:
        candidates += [r"C:\Program Files\Android\Android Studio\jbr", r"C:\Program Files\Android\Android Studio\jre"]
    else:
        candidates += ["/opt/android-studio/jbr", str(Path.home() / "android-studio" / "jbr"),
                       "/snap/android-studio/current/jbr"]
    candidates.append(str(JDK_PORTABLE))
    for c in candidates:
        if c and java_version(c) >= 17:
            return Path(c)
    print("Java 17 was not found: a portable one is downloaded (it does not touch the installed Java).")
    archive = BASE / ("jdk-17" + (".zip" if WIN else ".tar.gz"))
    download(JDK_URL, archive)
    unpack_single_folder(archive, JDK_PORTABLE)
    archive.unlink()
    if java_version(JDK_PORTABLE) < 17:
        fail("Could not prepare Java 17 in %s" % JDK_PORTABLE)
    return JDK_PORTABLE


def find_sdk(env):
    sdk = Path(os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT") or SDK_DEFAULT)
    sdkmanager = sdk / "cmdline-tools" / "latest" / "bin" / ("sdkmanager" + BAT)
    if not sdkmanager.is_file():
        print("Installing the Android command-line tools in", sdk)
        archive = sdk / "commandlinetools.zip"
        download(TOOLS_URL, archive)
        unpack_single_folder(archive, sdk / "cmdline-tools" / "latest")
        archive.unlink()
    needed = {
        "platform-tools": sdk / "platform-tools",
        "platforms;" + PLATFORM: sdk / "platforms" / PLATFORM,
        "build-tools;" + BUILD_TOOLS: sdk / "build-tools" / BUILD_TOOLS,
        "ndk;" + NDK: sdk / "ndk" / NDK,
    }
    missing = [name for name, folder in needed.items() if not folder.is_dir()]
    # The licenses are accepted every time (new ones may appear): Gradle needs them
    run([sdkmanager, "--sdk_root=%s" % sdk, "--licenses"], env=env, input_text="y\n" * 100)
    if missing:
        print("Installing in the Android SDK:", ", ".join(missing))
        run([sdkmanager, "--sdk_root=%s" % sdk] + missing, env=env, input_text="y\n" * 100)
    return sdk


def prepare_rust(env):
    installed = subprocess.run(["rustup", "target", "list", "--installed"], capture_output=True, text=True, env=env).stdout.split()
    missing = [t for t in TARGETS.values() if t not in installed]
    if missing:
        run(["rustup", "target", "add"] + missing, env=env)
    if subprocess.run(["cargo", "tauri", "--version"], capture_output=True, env=env).returncode != 0:
        print("Installing the Tauri command line (the first time it takes several minutes)...")
        run(["cargo", "install", "tauri-cli", "--version", "^2", "--locked", "--root", TAURI_CLI], env=env)


def signing_key(java):
    if KEYSTORE.is_file() and KEY_DATA.is_file():
        return json.loads(KEY_DATA.read_text(encoding="utf-8"))["password"]
    if KEYSTORE.is_file():
        fail("%s exists but %s, with its password, is missing." % (KEYSTORE, KEY_DATA))
    KEY_FOLDER.mkdir(parents=True, exist_ok=True)
    password = secrets.token_urlsafe(24)
    run([java / "bin" / ("keytool" + EXE), "-genkeypair", "-keystore", KEYSTORE, "-storetype", "PKCS12",
         "-keyalg", "RSA", "-keysize", "4096", "-validity", "36500", "-alias", ALIAS,
         "-storepass", password, "-keypass", password, "-dname", "CN=PokeRivals"], secret=password)
    KEY_DATA.write_text(json.dumps({"password": password, "alias": ALIAS}), encoding="utf-8")
    print()
    print("A NEW SIGNING KEY was created in %s" % KEY_FOLDER)
    print("Keep a copy of that folder: an update only installs over an APK signed with the same key.")
    print()
    return password


def landscape():
    # The game is played with the phone lying down (either side): the generated project's activity is told so
    manifest = AQUI / "gen" / "android" / "app" / "src" / "main" / "AndroidManifest.xml"
    text = manifest.read_text(encoding="utf-8")
    if "android:screenOrientation" in text:
        return
    if text.count("<activity") != 1:
        fail("Could not set the landscape orientation in %s" % manifest)
    manifest.write_text(text.replace("<activity", '<activity\n            android:screenOrientation="sensorLandscape"', 1),
                        encoding="utf-8")


def installer():
    # Updating from the game: the Kotlin part that opens Android's installer (android/InstallerPlugin.kt, update.rs)
    # goes into the generated project, the manifest gets the permission to ask for installs, and the APK is shared
    # from the app's cache folder
    main = AQUI / "gen" / "android" / "app" / "src" / "main"
    package = main / "java" / "xyz" / "pokerivals" / "local"
    if not package.is_dir():
        fail("The generated project has no folder %s" % package)
    for plugin in PLUGINS:
        shutil.copy2(plugin, package / plugin.name)
    manifest = main / "AndroidManifest.xml"
    text = manifest.read_text(encoding="utf-8")
    permission = '<uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />'
    if permission not in text:
        internet = '<uses-permission android:name="android.permission.INTERNET" />'
        if text.count(internet) != 1:
            fail("Could not add the install permission to %s" % manifest)
        manifest.write_text(text.replace(internet, internet + "\n    " + permission, 1), encoding="utf-8")
    paths = main / "res" / "xml" / "file_paths.xml"
    if not paths.is_file() or "<cache-path" not in paths.read_text(encoding="utf-8"):
        fail("The generated project does not share its cache folder (%s)" % paths)


def android_icons(env):
    # The launcher icons from icons/icon.png (into a temporary folder, so icons/icon.ico is not replaced)
    tmp = AQUI / "gen" / "icons-tmp"
    shutil.rmtree(tmp, ignore_errors=True)
    run(["cargo", "tauri", "icon", "icons/icon.png", "--output", tmp], env=env, cwd=AQUI)
    res = AQUI / "gen" / "android" / "app" / "src" / "main" / "res"
    source = tmp / "android"
    if source.is_dir() and res.is_dir():
        shutil.copytree(source, res, dirs_exist_ok=True)
    shutil.rmtree(tmp, ignore_errors=True)


def main():
    force = "--force" in sys.argv
    verbose = "--verbose" in sys.argv
    sys.argv[:] = [a for a in sys.argv if a not in ("--force", "--verbose")]
    if len(sys.argv) < 3:
        fail("Usage: python android.py [--force] [--verbose] <folder inside tauri> <apk name> [<zip name>]")
    dist = AQUI / sys.argv[1]
    apk_name = sys.argv[2]
    zip_name = sys.argv[3] if len(sys.argv) > 3 else ""
    final = dist / apk_name

    # The APK is only built again if something of its own changed (prepare-build.py --binary-up-to-date): when only
    # the game changed, only data.pkr is
    marks = [final, AQUI / "android.py", *PLUGINS]
    prepare = [sys.executable, str(AQUI / "prepare-build.py")]
    if not force and subprocess.run(prepare + ["--binary-up-to-date"] + [str(m) for m in marks]).returncode == 0:
        print("The APK did not change: it is not built again (--force builds it).")
    else:
        build(dist, final, verbose)
        run(prepare + ["--binary-mark"] + [str(m) for m in marks])
    print("Done:", final)
    if zip_name:
        with zipfile.ZipFile(dist / zip_name, "w", zipfile.ZIP_DEFLATED) as z:
            z.write(final, final.name)
        print("Zip:", dist / zip_name)


def build(dist, final, verbose=False):
    env = dict(os.environ)
    cargo_bin = Path.home() / ".cargo" / "bin"
    env["PATH"] = os.pathsep.join([str(TAURI_CLI / "bin"), env.get("PATH", ""), str(cargo_bin)])
    env["GRADLE_USER_HOME"] = str(GRADLE_HOME)
    env["ANDROID_USER_HOME"] = str(ANDROID_USER)
    java = find_java()
    env["JAVA_HOME"] = str(java)
    env["PATH"] = str(java / "bin") + os.pathsep + env["PATH"]
    sdk = find_sdk(env)
    env["ANDROID_HOME"] = env["ANDROID_SDK_ROOT"] = str(sdk)
    env["NDK_HOME"] = str(sdk / "ndk" / NDK)
    prepare_rust(env)
    password = signing_key(java)

    if not (AQUI / "gen" / "android").is_dir():
        print("Creating the Android project (tauri/gen/android)...")
        run(["cargo", "tauri", "android", "init", "--ci"], env=env, cwd=AQUI)
    android_icons(env)
    landscape()
    installer()

    print("Building the APK...")
    outputs = AQUI / "gen" / "android" / "app" / "build" / "outputs" / "apk"
    shutil.rmtree(outputs, ignore_errors=True)
    run(["cargo", "tauri", "android", "build", "--apk", "--ci"] + (["--verbose"] if verbose else []) + ["--target"] + list(TARGETS),
        env=env, cwd=AQUI)
    built = sorted(outputs.rglob("*release*.apk"), key=lambda p: p.stat().st_mtime, reverse=True)
    if not built:
        fail("The APK was not created.")
    tools = sdk / "build-tools" / BUILD_TOOLS
    dist.mkdir(parents=True, exist_ok=True)
    aligned = dist / (final.name + ".aligned")
    run([tools / ("zipalign" + EXE), "-p", "-f", "4", built[0], aligned], env=env)
    run([tools / ("apksigner" + BAT), "sign", "--ks", KEYSTORE, "--ks-key-alias", ALIAS,
         "--ks-pass", "pass:" + password, "--key-pass", "pass:" + password, "--out", final, aligned], env=env,
        secret=password)
    aligned.unlink()
    for extra in dist.glob(final.name + ".idsig"):
        extra.unlink()


if __name__ == "__main__":
    main()
