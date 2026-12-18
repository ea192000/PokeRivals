// Updating to a new version (new version notice, update-notice.js). No libraries: it uses what Windows ships.
// download: Windows' curl.exe downloads the release's zip to the game folder (next to the exe).
// install: moves the running exe aside (Windows lets it be renamed, not deleted), takes the new one out of the zip with
// Windows' tar.exe and, when this game closes, opens the new one. The exe moved aside is deleted on the next start.
use serde::Serialize;
use std::os::windows::process::CommandExt;
use std::path::PathBuf;
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};

// The programs called do not open a console
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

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

pub fn game_folder() -> PathBuf {
    std::env::current_exe()
        .ok()
        .and_then(|exe| exe.parent().map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."))
}

fn system_program(name: &str) -> PathBuf {
    let root = std::env::var("SystemRoot").unwrap_or_else(|_| "C:\\Windows".into());
    PathBuf::from(root).join("System32").join(name)
}

fn moved_aside(exe: &PathBuf) -> PathBuf {
    let mut name = exe.file_name().map(|n| n.to_os_string()).unwrap_or_default();
    name.push(".old");
    exe.with_file_name(name)
}

// Only the name of a .zip file, with no folders
fn valid_name(name: &str) -> bool {
    !name.is_empty() && name.to_ascii_lowercase().ends_with(".zip") && !name.contains(['/', '\\', ':'])
}

// On start: deletes the exe an install moved aside (if the old one is still closing, it is left for the next time)
pub fn clean_up() {
    if let Ok(exe) = std::env::current_exe() {
        let _ = std::fs::remove_file(moved_aside(&exe));
    }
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
    let folder = game_folder();
    let part = folder.join(format!("{name}.part"));
    let zip = folder.join(&name);
    let shared = state.0.clone();
    std::thread::spawn(move || {
        let _ = std::fs::remove_file(&part);
        let status = Command::new(system_program("curl.exe"))
            .args(["-L", "--fail", "-s", "-o"])
            .arg(&part)
            .arg(&url)
            .stdin(Stdio::null())
            .creation_flags(CREATE_NO_WINDOW)
            .status();
        let result = match status {
            Ok(s) if s.success() => {
                let _ = std::fs::remove_file(&zip);
                std::fs::rename(&part, &zip).map_err(|e| e.to_string())
            }
            Ok(s) => Err(format!("curl {}", s.code().unwrap_or(-1))),
            Err(e) => Err(e.to_string()),
        };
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
        let folder = game_folder();
        let file = if d.done { folder.join(&d.name) } else { folder.join(format!("{}.part", d.name)) };
        d.bytes = std::fs::metadata(file).map(|m| m.len()).unwrap_or(0);
    }
    d
}

// Takes the new exe out of the zip into the game folder and gets it ready to open when this one closes. Ok means the
// game has to close (main.rs does it, like the window's X).
pub fn install(name: String) -> Result<(), String> {
    if !valid_name(&name) {
        return Err("invalido".into());
    }
    let folder = game_folder();
    let zip = folder.join(&name);
    if !zip.is_file() {
        return Err("sinZip".into());
    }
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let old = moved_aside(&exe);
    let _ = std::fs::remove_file(&old);
    std::fs::rename(&exe, &old).map_err(|e| e.to_string())?;
    let extracted = Command::new(system_program("tar.exe"))
        .arg("-xf")
        .arg(&zip)
        .arg("-C")
        .arg(&folder)
        .stdin(Stdio::null())
        .creation_flags(CREATE_NO_WINDOW)
        .status();
    // The zip holds PokeRivals.exe; if this exe had another name, the one that came is opened
    let new = if exe.is_file() { exe.clone() } else { folder.join("PokeRivals.exe") };
    if !matches!(extracted, Ok(ref s) if s.success()) || !new.is_file() {
        if !exe.is_file() {
            let _ = std::fs::rename(&old, &exe);
        }
        return Err("noSeSaco".into());
    }
    let _ = std::fs::remove_file(&zip);
    // Opens the new one when this process ends (the new one uses the same save folder)
    let path = new.to_string_lossy().replace('\'', "''");
    let dir = folder.to_string_lossy().replace('\'', "''");
    let script = format!(
        "Wait-Process -Id {} -ErrorAction SilentlyContinue; Start-Process -FilePath '{}' -WorkingDirectory '{}'",
        std::process::id(),
        path,
        dir
    );
    Command::new(system_program("WindowsPowerShell\\v1.0\\powershell.exe"))
        .args(["-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", &script])
        .stdin(Stdio::null())
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}
