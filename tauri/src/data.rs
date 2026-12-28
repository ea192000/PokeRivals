// The game itself (the site: HTML, JS, images, music...) is not inside the program: it comes from data.pkr, a zip next
// to the program (next to the AppImage on Linux, in the app's folder on Android). The program carries only the loading
// page (tauri/loader), served while data.pkr is missing or belongs to another version: it downloads the one of this
// version from its GitHub release (PokeRivals-Data.zip, with data.pkr inside). The page's address does not change, so
// the saves are the same as always. The updater (update.rs) brings a new data.pkr together with the new program.
use serde::Serialize;
use std::borrow::Cow;
use std::fs::File;
use std::io::{Read, Write};
use std::path::{Path, PathBuf};
use std::sync::{Mutex, OnceLock};
use tauri::utils::assets::{AssetKey, AssetsIter, CspHash};
use tauri::{Assets, Runtime};

use crate::update::{game_folder, request};

pub const FILE: &str = "data.pkr";
// The release's zip with data.pkr inside
pub const ZIP: &str = "PokeRivals-Data.zip";
// Inside data.pkr: the version it belongs to (tauri/prepare-build.py writes it)
const VERSION_FILE: &str = "data-version.txt";
const RELEASES: &str = "https://github.com/ea192000/PokeRivals/releases";

enum Data {
    // Not open yet: the next request looks for it
    Missing,
    Open(zip::ZipArchive<File>),
}

static DATA: Mutex<Data> = Mutex::new(Data::Missing);
// The program's version (tauri.conf.json): data.pkr has to be the same one
static VERSION: OnceLock<String> = OnceLock::new();

pub fn version() -> String {
    VERSION.get().cloned().unwrap_or_default()
}

pub fn path() -> PathBuf {
    game_folder().join(FILE)
}

// data.pkr if it is a zip of this version
fn open(path: &Path) -> Option<zip::ZipArchive<File>> {
    let mut zip = zip::ZipArchive::new(File::open(path).ok()?).ok()?;
    let mut text = String::new();
    zip.by_name(VERSION_FILE).ok()?.read_to_string(&mut text).ok()?;
    (text.trim() == version()).then_some(zip)
}

// Whether the data.pkr next to the program is the one of this version
pub fn in_place() -> bool {
    open(&path()).is_some()
}

// While it is not open it is looked for again (it may have been put by hand, or downloaded)
fn look(data: &mut Data) {
    if matches!(data, Data::Missing) {
        *data = open(&path()).or_else(from_waiting_zip).map(Data::Open).unwrap_or(Data::Missing);
    }
}

// Android's update leaves the release's PokeRivals-Data.zip in the folder (update.rs): the new program takes its
// data.pkr out of it instead of downloading it again. Only if it is of this version (an install that was cancelled
// leaves the old program with the newer zip: it waits there). Tried once per run.
fn from_waiting_zip() -> Option<zip::ZipArchive<File>> {
    static TRIED: std::sync::atomic::AtomicBool = std::sync::atomic::AtomicBool::new(false);
    if TRIED.swap(true, std::sync::atomic::Ordering::SeqCst) {
        return None;
    }
    let zip = game_folder().join(ZIP);
    if !zip.is_file() {
        return None;
    }
    let target = path();
    let part = target.with_file_name(format!("{FILE}.part"));
    if take_out(&zip, &part).is_err() || open(&part).is_none() {
        let _ = std::fs::remove_file(&part);
        return None;
    }
    std::fs::rename(&part, &target).ok()?;
    let _ = std::fs::remove_file(&zip);
    open(&target)
}

// What the window asks for: from data.pkr; while it is not there, from inside the program (the loading page)
pub struct GameAssets<R: Runtime> {
    inside: Box<dyn Assets<R>>,
}

impl<R: Runtime> GameAssets<R> {
    pub fn new(inside: Box<dyn Assets<R>>, version: String) -> Self {
        let _ = VERSION.set(version);
        Self { inside }
    }
}

impl<R: Runtime> Assets<R> for GameAssets<R> {
    fn get(&self, key: &AssetKey) -> Option<Cow<'_, [u8]>> {
        let mut data = DATA.lock().ok()?;
        look(&mut data);
        match &mut *data {
            Data::Open(zip) => {
                let mut entry = zip.by_name(key.as_ref().trim_start_matches('/')).ok()?;
                let mut bytes = Vec::with_capacity(entry.size() as usize);
                entry.read_to_end(&mut bytes).ok()?;
                Some(Cow::Owned(bytes))
            }
            _ => self.inside.get(key),
        }
    }

    fn iter(&self) -> Box<AssetsIter<'_>> {
        self.inside.iter()
    }

    fn csp_hashes(&self, html_path: &AssetKey) -> Box<dyn Iterator<Item = CspHash<'_>> + '_> {
        self.inside.csp_hashes(html_path)
    }
}

// Stands in for a moment while the program's own assets are taken out of the context (lib.rs)
pub struct NoAssets;

impl<R: Runtime> Assets<R> for NoAssets {
    fn get(&self, _key: &AssetKey) -> Option<Cow<'_, [u8]>> {
        None
    }

    fn iter(&self) -> Box<AssetsIter<'_>> {
        Box::new(std::iter::empty())
    }

    fn csp_hashes(&self, _html_path: &AssetKey) -> Box<dyn Iterator<Item = CspHash<'_>> + '_> {
        Box::new(std::iter::empty())
    }
}

// The loading page reads this (the field names are the ones it uses)
#[derive(Default, Clone, Serialize)]
pub struct Status {
    ready: bool,
    downloading: bool,
    // The file the player chose is being copied (downloading is true too)
    copying: bool,
    bytes: u64,
    total: u64,
    error: Option<String>,
    // The release page of this version: where to get it by hand if the download fails
    url: String,
}

static PROGRESS: Mutex<Status> =
    Mutex::new(Status { ready: false, downloading: false, copying: false, bytes: 0, total: 0, error: None, url: String::new() });

fn ready() -> bool {
    DATA.lock().map(|mut data| {
        look(&mut data);
        matches!(*data, Data::Open(_))
    }).unwrap_or(false)
}

pub fn status() -> Status {
    let mut s = PROGRESS.lock().map(|p| p.clone()).unwrap_or_default();
    s.url = format!("{RELEASES}/tag/v{}", version());
    s.ready = ready();
    s
}

// Downloads this version's data.pkr from its release (in the background: status says how far it is)
pub fn download() -> Result<(), String> {
    // Already there (put by hand while the page waited): nothing to download
    if ready() {
        return Ok(());
    }
    {
        let mut p = PROGRESS.lock().map_err(|_| "error".to_string())?;
        if p.downloading {
            return Ok(());
        }
        *p = Status { downloading: true, ..Default::default() };
    }
    std::thread::spawn(|| {
        let result = fetch();
        if let Ok(mut p) = PROGRESS.lock() {
            p.downloading = false;
            p.error = result.err();
        }
    });
    Ok(())
}

fn fetch() -> Result<(), String> {
    let url = format!("{RELEASES}/download/v{}/{ZIP}", version());
    let target = path();
    let zip_part = target.with_file_name(format!("{ZIP}.part"));
    let part = target.with_file_name(format!("{FILE}.part"));
    let response = request(&url)?;
    let total = response
        .headers()
        .get("content-length")
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.parse().ok())
        .unwrap_or(0);
    if let Ok(mut p) = PROGRESS.lock() {
        p.total = total;
    }
    let mut body = response.into_body();
    let mut reader = body.as_reader();
    let mut file = File::create(&zip_part).map_err(|e| e.to_string())?;
    let mut buffer = vec![0u8; 1 << 16];
    loop {
        let n = reader.read(&mut buffer).map_err(|e| e.to_string())?;
        if n == 0 {
            break;
        }
        file.write_all(&buffer[..n]).map_err(|e| e.to_string())?;
        if let Ok(mut p) = PROGRESS.lock() {
            p.bytes += n as u64;
        }
    }
    drop(file);
    let taken = take_out(&zip_part, &part);
    let _ = std::fs::remove_file(&zip_part);
    if taken.is_err() || open(&part).is_none() {
        let _ = std::fs::remove_file(&part);
        return Err("invalidData".into());
    }
    // The game was not reading data.pkr (missing or of another version): it can be replaced
    let mut data = DATA.lock().map_err(|_| "error".to_string())?;
    *data = Data::Missing;
    std::fs::rename(&part, &target).map_err(|e| e.to_string())
}

// The file the player chose when the download failed (PokeRivals-Data.zip or data.pkr; on Android a content://
// address): copied to the game folder in the background and put in place if it is of this version
pub fn from_chosen<R: Runtime>(app: tauri::AppHandle<R>, chosen: tauri_plugin_dialog::FilePath) -> Result<(), String> {
    {
        let mut p = PROGRESS.lock().map_err(|_| "error".to_string())?;
        if p.downloading {
            return Ok(());
        }
        *p = Status { downloading: true, copying: true, ..Default::default() };
    }
    std::thread::spawn(move || {
        let result = copy_chosen(&app, chosen);
        if let Ok(mut p) = PROGRESS.lock() {
            p.downloading = false;
            p.copying = false;
            p.error = result.err();
        }
    });
    Ok(())
}

fn copy_chosen<R: Runtime>(app: &tauri::AppHandle<R>, chosen: tauri_plugin_dialog::FilePath) -> Result<(), String> {
    use tauri_plugin_fs::{FsExt, OpenOptions};
    let target = path();
    let copied = target.with_file_name(format!("{FILE}.chosen"));
    let part = target.with_file_name(format!("{FILE}.part"));
    let mut options = OpenOptions::new();
    options.read(true);
    let mut source = app.fs().open(chosen.clone(), options).map_err(|e| e.to_string())?;
    if let Ok(mut p) = PROGRESS.lock() {
        p.total = source.metadata().map(|m| m.len()).unwrap_or(0);
    }
    let copy = (|| -> Result<(), String> {
        let mut out = File::create(&copied).map_err(|e| e.to_string())?;
        let mut buffer = vec![0u8; 1 << 16];
        loop {
            let n = source.read(&mut buffer).map_err(|e| e.to_string())?;
            if n == 0 {
                return Ok(());
            }
            out.write_all(&buffer[..n]).map_err(|e| e.to_string())?;
            if let Ok(mut p) = PROGRESS.lock() {
                p.bytes += n as u64;
            }
        }
    })();
    drop(source);
    // The release's zip (data.pkr inside) or data.pkr itself
    let is_release_zip = copy.is_ok()
        && File::open(&copied)
            .ok()
            .and_then(|f| zip::ZipArchive::new(f).ok())
            .is_some_and(|mut z| z.by_name(FILE).is_ok());
    let placed = if copy.is_err() {
        Err(())
    } else if is_release_zip {
        take_out(&copied, &part).map_err(|_| ())
    } else {
        std::fs::rename(&copied, &part).map_err(|_| ())
    };
    let _ = std::fs::remove_file(&copied);
    copy?;
    if placed.is_err() || open(&part).is_none() {
        let _ = std::fs::remove_file(&part);
        return Err("wrongFile".into());
    }
    let mut data = DATA.lock().map_err(|_| "error".to_string())?;
    *data = Data::Missing;
    std::fs::rename(&part, &target).map_err(|e| e.to_string())?;
    // Once in place the chosen file is not needed: it is deleted so the game does not take up its space twice
    remove_chosen(app, &chosen);
    Ok(())
}

fn remove_chosen<R: Runtime>(app: &tauri::AppHandle<R>, chosen: &tauri_plugin_dialog::FilePath) {
    use tauri_plugin_dialog::FilePath;
    #[cfg(desktop)]
    {
        let _ = app;
        if let FilePath::Path(p) = chosen {
            let _ = std::fs::remove_file(p);
        }
    }
    #[cfg(mobile)]
    if let FilePath::Url(u) = chosen {
        crate::system::delete(app, u.as_str());
    }
}

// Takes data.pkr out of the release's zip (also used by the updater)
pub fn take_out(zip: &Path, to: &Path) -> Result<(), String> {
    let mut archive = zip::ZipArchive::new(File::open(zip).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    let mut entry = archive.by_name(FILE).map_err(|e| e.to_string())?;
    let mut out = File::create(to).map_err(|e| e.to_string())?;
    std::io::copy(&mut entry, &mut out).map_err(|e| e.to_string())?;
    Ok(())
}
