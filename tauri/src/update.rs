// Updating to a new version (new version notice, update-notice.js). The same on every system: ureq downloads the
// release's zip (the one of this system) and PokeRivals-Data.zip (the game, data.rs) to the game folder, and zip takes
// the new program and data.pkr out of them. Only opening it again changes per system.
// install (computer): moves the running program and data.pkr aside (Windows lets them be renamed, not deleted), puts the new ones
// in their place and, when this game closes, opens the new one. What was moved aside is deleted on the next start.
// install (Android): opens Android's installer with the new APK (installer.rs) and the game closes.
use serde::Serialize;
use std::path::PathBuf;
#[cfg(desktop)]
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};

use crate::data;

#[cfg(windows)]
use std::os::windows::process::CommandExt;

// The programs called do not open a console
#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

// The name of the program inside this system's zip (Android's zip holds an .apk)
#[cfg(windows)]
const PROGRAM: &str = "PokeRivals.exe";
#[cfg(all(desktop, not(windows)))]
const PROGRAM: &str = "PokeRivals.AppImage";

// On Android the game folder is the app's own (lib.rs sets it on start)
static FOLDER: std::sync::OnceLock<PathBuf> = std::sync::OnceLock::new();

// On Android the APK is taken out to the app's cache folder: Android's installer reads it from there (installer.rs)
#[cfg(mobile)]
static CACHE: std::sync::OnceLock<PathBuf> = std::sync::OnceLock::new();
#[cfg(mobile)]
const APK: &str = "PokeRivals.apk";

#[cfg(mobile)]
pub fn set_game_folder(folder: PathBuf, cache: PathBuf) {
    let _ = FOLDER.set(folder);
    let _ = std::fs::remove_file(cache.join(APK));
    let _ = CACHE.set(cache);
}

#[derive(Default)]
pub struct DownloadState(pub Arc<Mutex<Download>>);

// The field names are the ones the game reads (update-notice.js)
#[derive(Default, Clone, Serialize)]
pub struct Download {
    #[serde(rename = "bajando")]
    pub downloading: bool,
    #[serde(rename = "listo")]
    pub done: bool,
    pub error: Option<String>,
    pub bytes: u64,
    #[serde(skip)]
    pub name: String,
}

// The file of the running program: the exe, or in a Linux AppImage the .AppImage file (the exe inside runs from a
// read-only mount)
fn running_file() -> Option<PathBuf> {
    std::env::var_os("APPIMAGE").map(PathBuf::from).or_else(|| std::env::current_exe().ok())
}

// The folder of the running program: the saves and the downloaded zip go there
pub fn game_folder() -> PathBuf {
    if let Some(folder) = FOLDER.get() {
        return folder.clone();
    }
    running_file()
        .and_then(|file| file.parent().map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."))
}

fn moved_aside(file: &PathBuf) -> PathBuf {
    let mut name = file.file_name().map(|n| n.to_os_string()).unwrap_or_default();
    name.push(".old");
    file.with_file_name(name)
}

// Only the name of a .zip file, with no folders
fn valid_name(name: &str) -> bool {
    !name.is_empty() && name.to_ascii_lowercase().ends_with(".zip") && !name.contains(['/', '\\', ':'])
}

// Where a download goes: the game folder, with its name
fn target(name: &str) -> PathBuf {
    game_folder().join(name)
}

fn part_of(file: &PathBuf) -> PathBuf {
    let mut name = file.file_name().map(|n| n.to_os_string()).unwrap_or_default();
    name.push(".part");
    file.with_file_name(name)
}

// On start: deletes what an install moved aside (if the old program is still closing, it is left for the next time)
// and half downloads
pub fn clean_up() {
    if let Some(file) = running_file() {
        let _ = std::fs::remove_file(moved_aside(&file));
    }
    let data = data::path();
    let _ = std::fs::remove_file(moved_aside(&data));
    let _ = std::fs::remove_file(part_of(&data));
}

fn fetch(url: &str, part: &PathBuf) -> Result<(), String> {
    let response = ureq::get(url).call().map_err(|e| e.to_string())?;
    let mut body = response.into_body();
    let mut file = std::fs::File::create(part).map_err(|e| e.to_string())?;
    std::io::copy(&mut body.as_reader(), &mut file).map_err(|e| e.to_string())?;
    Ok(())
}

pub fn download(state: &DownloadState, url: String, name: String) -> Result<(), String> {
    if !url.starts_with("https://") || !valid_name(&name) {
        return Err("invalido".into());
    }
    {
        let mut d = state.0.lock().map_err(|_| "error".to_string())?;
        if d.downloading {
            return Ok(());
        }
        *d = Download { downloading: true, name: name.clone(), ..Default::default() };
    }
    let zip = target(&name);
    let part = part_of(&zip);
    let shared = state.0.clone();
    std::thread::spawn(move || {
        let _ = std::fs::remove_file(&part);
        let result = fetch(&url, &part).and_then(|_| {
            let _ = std::fs::remove_file(&zip);
            std::fs::rename(&part, &zip).map_err(|e| e.to_string())
        });
        if result.is_err() {
            let _ = std::fs::remove_file(&part);
        }
        if let Ok(mut d) = shared.lock() {
            d.downloading = false;
            d.done = result.is_ok();
            d.error = result.err();
        }
    });
    Ok(())
}

// How much has arrived (bytes of the half-downloaded file or of the finished zip)
pub fn status(state: &DownloadState) -> Download {
    let mut d = state.0.lock().map(|d| d.clone()).unwrap_or_default();
    if !d.name.is_empty() {
        let file = target(&d.name);
        let file = if d.done { file } else { part_of(&file) };
        d.bytes = std::fs::metadata(file).map(|m| m.len()).unwrap_or(0);
    }
    d
}

// Takes the program out of the zip into the game folder (only that file: its name, no folders)
#[cfg(desktop)]
fn extract(zip: &PathBuf, to: &PathBuf) -> Result<(), String> {
    let file = std::fs::File::open(zip).map_err(|e| e.to_string())?;
    let mut archive = zip::ZipArchive::new(file).map_err(|e| e.to_string())?;
    let mut entry = archive.by_name(PROGRAM).map_err(|e| e.to_string())?;
    let mut out = std::fs::File::create(to).map_err(|e| e.to_string())?;
    std::io::copy(&mut entry, &mut out).map_err(|e| e.to_string())?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(to, std::fs::Permissions::from_mode(0o755)).map_err(|e| e.to_string())?;
    }
    Ok(())
}

// Opens the new program when this process ends (the new one uses the same save folder)
#[cfg(windows)]
fn open_after_exit(program: &PathBuf, folder: &PathBuf) -> Result<(), String> {
    let path = program.to_string_lossy().replace('\'', "''");
    let dir = folder.to_string_lossy().replace('\'', "''");
    let script = format!(
        "Wait-Process -Id {} -ErrorAction SilentlyContinue; Start-Process -FilePath '{}' -WorkingDirectory '{}'",
        std::process::id(),
        path,
        dir
    );
    let root = std::env::var("SystemRoot").unwrap_or_else(|_| "C:\\Windows".into());
    Command::new(PathBuf::from(root).join("System32").join("WindowsPowerShell\\v1.0\\powershell.exe"))
        .args(["-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", &script])
        .stdin(Stdio::null())
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg(all(desktop, not(windows)))]
fn open_after_exit(program: &PathBuf, folder: &PathBuf) -> Result<(), String> {
    let script = format!("while kill -0 {} 2>/dev/null; do sleep 0.2; done; exec \"$0\"", std::process::id());
    Command::new("sh")
        .arg("-c")
        .arg(script)
        .arg(program)
        .current_dir(folder)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

// Android: takes the APK out of the zip and opens Android's installer with it; Ok means the game has to close (lib.rs)
// and the player installs it. PokeRivals-Data.zip stays in the folder: the new program takes data.pkr out of it when
// it opens (data.rs), and if the install is cancelled the old program keeps its own data.pkr.
#[cfg(mobile)]
pub fn install<R: tauri::Runtime>(app: &tauri::AppHandle<R>, name: String) -> Result<(), String> {
    if !valid_name(&name) {
        return Err("invalido".into());
    }
    let zip = target(&name);
    let cache = CACHE.get().ok_or_else(|| "noDisponible".to_string())?;
    std::fs::create_dir_all(cache).map_err(|e| e.to_string())?;
    let apk = cache.join(APK);
    take_apk(&zip, &apk)?;
    let _ = std::fs::remove_file(&zip);
    crate::installer::open(app, &apk)
}

#[cfg(mobile)]
fn take_apk(zip: &PathBuf, to: &PathBuf) -> Result<(), String> {
    let mut archive =
        zip::ZipArchive::new(std::fs::File::open(zip).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    let name = archive
        .file_names()
        .find(|n| n.to_ascii_lowercase().ends_with(".apk") && !n.contains('/'))
        .map(String::from)
        .ok_or_else(|| "noApk".to_string())?;
    let mut entry = archive.by_name(&name).map_err(|e| e.to_string())?;
    let mut out = std::fs::File::create(to).map_err(|e| e.to_string())?;
    std::io::copy(&mut entry, &mut out).map_err(|e| e.to_string())?;
    Ok(())
}

// Takes the new program out of the zip into the game folder and gets it ready to open when this one closes. Ok means
// the game has to close (lib.rs does it, like the window's X).
#[cfg(desktop)]
pub fn install(name: String) -> Result<(), String> {
    if !valid_name(&name) {
        return Err("invalido".into());
    }
    let folder = game_folder();
    let zip = folder.join(&name);
    if !zip.is_file() {
        return Err("sinZip".into());
    }
    let running = running_file().ok_or("noSeSaco")?;
    let old = moved_aside(&running);
    let _ = std::fs::remove_file(&old);
    std::fs::rename(&running, &old).map_err(|e| e.to_string())?;
    // The zip holds PokeRivals.exe (PokeRivals.AppImage); if this program had another name, the one that came is
    // opened
    let new = folder.join(PROGRAM);
    if extract(&zip, &new).is_err() || !new.is_file() {
        let _ = std::fs::remove_file(&new);
        if !running.is_file() {
            let _ = std::fs::rename(&old, &running);
        }
        return Err("noSeSaco".into());
    }
    let _ = std::fs::remove_file(&zip);
    replace_data();
    open_after_exit(&new, &folder)
}

// The data.pkr of the PokeRivals-Data.zip that came with the update takes the place of the current one (if it fails,
// the new program downloads its own on start)
#[cfg(desktop)]
fn replace_data() {
    let zip = target(data::ZIP);
    if !zip.is_file() {
        return;
    }
    let current = data::path();
    let new = part_of(&current);
    let taken = data::take_out(&zip, &new);
    let _ = std::fs::remove_file(&zip);
    if taken.is_err() {
        let _ = std::fs::remove_file(&new);
        return;
    }
    let old = moved_aside(&current);
    let _ = std::fs::remove_file(&old);
    if current.is_file() && std::fs::rename(&current, &old).is_err() {
        let _ = std::fs::remove_file(&new);
        return;
    }
    if std::fs::rename(&new, &current).is_err() {
        let _ = std::fs::rename(&old, &current);
    }
}
