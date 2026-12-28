// Updating to a new version (new version notice, update-notice.js). The same on every system: ureq downloads the
// release's zip (the one of this system) and PokeRivals-Data.zip (the game, data.rs) to the game folder, and zip takes
// the new program and data.pkr out of them. Only opening it again changes per system.
// What is already downloaded is noted next to it (update.json): if the game is closed before installing it, or Android's
// install is cancelled, the next start offers to install it without downloading it again.
// install (computer): moves the running program and data.pkr aside (Windows lets them be renamed, not deleted), puts the new ones
// in their place and, when this game closes, opens the new one. What was moved aside is deleted on the next start.
// install (Android): opens Android's installer with the new APK (installer.rs) and the game closes.
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
#[cfg(desktop)]
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};
use std::time::Duration;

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
    // The file on its way (empty between one and the next) and the size of those before it
    #[serde(skip)]
    name: String,
    #[serde(skip)]
    before: u64,
}

// A file of the release: the game says which ones are downloaded (update-notice.js)
#[derive(Deserialize)]
pub struct ReleaseFile {
    url: String,
    name: String,
}

// What is downloaded and not installed yet: its version and its complete zips
const WAITING: &str = "update.json";

#[derive(Default, Serialize, Deserialize)]
pub struct Waiting {
    version: String,
    files: Vec<String>,
}

// Only the zips that are still there
pub fn waiting() -> Waiting {
    let text = std::fs::read(target(WAITING)).unwrap_or_default();
    let mut waiting: Waiting = serde_json::from_slice(&text).unwrap_or_default();
    waiting.files.retain(|name| valid_name(name) && target(name).is_file());
    waiting
}

fn note(waiting: &Waiting) {
    let _ = std::fs::write(target(WAITING), serde_json::to_vec(waiting).unwrap_or_default());
}

fn forget(waiting: &Waiting) {
    for name in &waiting.files {
        let _ = std::fs::remove_file(target(name));
    }
    let _ = std::fs::remove_file(target(WAITING));
}

// "1.9.1" as numbers, to know which version is newer
fn numbers(version: &str) -> Option<Vec<u32>> {
    version.split('.').map(|n| n.parse().ok()).collect()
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

// Written to in the last minute: another copy of the program is downloading it
fn being_written(file: &PathBuf) -> bool {
    std::fs::metadata(file)
        .and_then(|m| m.modified())
        .ok()
        .and_then(|t| t.elapsed().ok())
        .is_some_and(|e| e < Duration::from_secs(60))
}

// On start: deletes what an install moved aside (if the old program is still closing, it is left for the next time),
// half downloads and the zips of an update that is already installed
pub fn clean_up() {
    if let Some(file) = running_file() {
        let _ = std::fs::remove_file(moved_aside(&file));
    }
    let data = data::path();
    let _ = std::fs::remove_file(moved_aside(&data));
    let _ = std::fs::remove_file(part_of(&data));
    for entry in std::fs::read_dir(game_folder()).into_iter().flatten().flatten() {
        let name = entry.file_name().to_string_lossy().into_owned();
        if name.starts_with("PokeRivals-") && name.ends_with(".zip.part") && !being_written(&entry.path()) {
            let _ = std::fs::remove_file(entry.path());
        }
    }
    let mut waiting = waiting();
    let mine = data::version();
    if numbers(&waiting.version) > numbers(&mine) {
        return;
    }
    // Android's update has just been installed: its data.pkr is still inside the zip (data.rs takes it out and deletes it)
    if waiting.version == mine && !data::in_place() {
        waiting.files.retain(|name| name != data::ZIP);
    }
    forget(&waiting);
}

// Asks for a file. With time limits: a connection that dies without a word would leave the download waiting for ever
pub fn request(url: &str) -> Result<ureq::http::Response<ureq::Body>, String> {
    ureq::get(url)
        .config()
        .timeout_connect(Some(Duration::from_secs(30)))
        .timeout_recv_response(Some(Duration::from_secs(30)))
        .timeout_per_read(Some(Duration::from_secs(60)))
        .build()
        .call()
        .map_err(|e| e.to_string())
}

fn fetch(url: &str, part: &PathBuf) -> Result<(), String> {
    let response = request(url)?;
    let mut body = response.into_body();
    let mut file = std::fs::File::create(part).map_err(|e| e.to_string())?;
    std::io::copy(&mut body.as_reader(), &mut file).map_err(|e| e.to_string())?;
    Ok(())
}

// Downloads the files of a version one after the other, in the background (status says how far it is)
pub fn download(state: &DownloadState, version: String, files: Vec<ReleaseFile>) -> Result<(), String> {
    if files.is_empty() || files.iter().any(|f| !f.url.starts_with("https://") || !valid_name(&f.name)) {
        return Err("invalido".into());
    }
    {
        let mut d = state.0.lock().map_err(|_| "error".to_string())?;
        if d.downloading {
            return Ok(());
        }
        *d = Download { downloading: true, ..Default::default() };
    }
    let shared = state.0.clone();
    std::thread::spawn(move || {
        let result = fetch_all(&shared, version, &files);
        if let Ok(mut d) = shared.lock() {
            d.downloading = false;
            d.done = result.is_ok();
            d.error = result.err();
        }
    });
    Ok(())
}

// A zip of this version that was already complete is not downloaded again; those of another version are deleted
fn fetch_all(state: &Mutex<Download>, version: String, files: &[ReleaseFile]) -> Result<(), String> {
    let mut ready = waiting();
    if ready.version != version {
        forget(&ready);
        ready = Waiting { version, files: Vec::new() };
    }
    for file in files {
        let zip = target(&file.name);
        if ready.files.contains(&file.name) {
            state.lock().map_err(|_| "error".to_string())?.before += size_of(&zip);
            continue;
        }
        let part = part_of(&zip);
        let _ = std::fs::remove_file(&part);
        state.lock().map_err(|_| "error".to_string())?.name = file.name.clone();
        let arrived = fetch(&file.url, &part).and_then(|_| {
            // Locked: status does not look while the file changes its name
            let mut d = state.lock().map_err(|_| "error".to_string())?;
            let _ = std::fs::remove_file(&zip);
            std::fs::rename(&part, &zip).map_err(|e| e.to_string())?;
            d.before += size_of(&zip);
            d.name.clear();
            Ok(())
        });
        if arrived.is_err() {
            let _ = std::fs::remove_file(&part);
            return arrived;
        }
        ready.files.push(file.name.clone());
        note(&ready);
    }
    Ok(())
}

fn size_of(file: &PathBuf) -> u64 {
    std::fs::metadata(file).map(|m| m.len()).unwrap_or(0)
}

// How much has arrived, of all the files together
pub fn status(state: &DownloadState) -> Download {
    let Ok(d) = state.0.lock() else { return Download::default() };
    let current = if d.name.is_empty() { 0 } else { size_of(&part_of(&target(&d.name))) };
    Download { bytes: d.before + current, ..d.clone() }
}

// The program inside the zip (only that file: its name, no folders), copied to `to`
#[cfg(desktop)]
fn take_program(zip: &PathBuf, to: &mut impl std::io::Write) -> Result<(), String> {
    let file = std::fs::File::open(zip).map_err(|e| e.to_string())?;
    let mut archive = zip::ZipArchive::new(file).map_err(|e| e.to_string())?;
    let mut entry = archive.by_name(PROGRAM).map_err(|e| e.to_string())?;
    std::io::copy(&mut entry, to).map_err(|e| e.to_string())?;
    Ok(())
}

// Takes the program out of the zip into the game folder
#[cfg(desktop)]
fn extract(zip: &PathBuf, to: &PathBuf) -> Result<(), String> {
    take_program(zip, &mut std::fs::File::create(to).map_err(|e| e.to_string())?)?;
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
// and the player installs it. Both zips stay in the folder: the new program takes data.pkr out of PokeRivals-Data.zip
// when it opens (data.rs) and deletes the other one (clean_up); if the install is cancelled, the old program keeps its
// own data.pkr and offers the install again.
#[cfg(mobile)]
pub fn install<R: tauri::Runtime>(app: &tauri::AppHandle<R>, name: String) -> Result<(), String> {
    if !valid_name(&name) {
        return Err("invalido".into());
    }
    let zip = target(&name);
    let cache = CACHE.get().ok_or_else(|| "noDisponible".to_string())?;
    std::fs::create_dir_all(cache).map_err(|e| e.to_string())?;
    let apk = cache.join(APK);
    if let Err(e) = take_apk(&zip, &mut std::fs::File::create(&apk).map_err(|e| e.to_string())?) {
        // A damaged zip is downloaded again the next time; a good one stays (there was no room for the program)
        if take_apk(&zip, &mut std::io::sink()).is_err() {
            let _ = std::fs::remove_file(&zip);
        }
        return Err(e);
    }
    crate::installer::open(app, &apk)
}

#[cfg(mobile)]
fn take_apk(zip: &PathBuf, to: &mut impl std::io::Write) -> Result<(), String> {
    let mut archive =
        zip::ZipArchive::new(std::fs::File::open(zip).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    let name = archive
        .file_names()
        .find(|n| n.to_ascii_lowercase().ends_with(".apk") && !n.contains('/'))
        .map(String::from)
        .ok_or_else(|| "noApk".to_string())?;
    let mut entry = archive.by_name(&name).map_err(|e| e.to_string())?;
    std::io::copy(&mut entry, to).map_err(|e| e.to_string())?;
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
        // A damaged zip is downloaded again the next time; a good one stays (there was no room for the program)
        if take_program(&zip, &mut std::io::sink()).is_err() {
            let _ = std::fs::remove_file(&zip);
        }
        return Err("noSeSaco".into());
    }
    let _ = std::fs::remove_file(&zip);
    replace_data();
    let _ = std::fs::remove_file(target(WAITING));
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
