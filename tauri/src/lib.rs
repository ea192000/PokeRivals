// PokeRivals for Windows, Linux and Android: a window with the game (main.rs opens it on a computer; on Android the app
// calls run). The game comes from data.pkr next to the program (data.rs). The saves (the game's localStorage) are kept
// in the "save" folder next to the program (on Android, in the app's own folder).
use std::path::PathBuf;
use tauri::{Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder};

#[cfg(desktop)]
mod aspect;
mod data;
#[cfg(mobile)]
mod installer;
mod relay;
#[cfg(all(target_os = "linux", feature = "own-webrtc"))]
mod rtc;
#[cfg(mobile)]
mod system;
mod update;
#[cfg(desktop)]
mod window;
use std::sync::Mutex;
use tauri::State;
#[cfg(desktop)]
use window::WindowState;

// Network battle relay: lives while the host has their room open
struct RelayState(Mutex<Option<relay::Relay>>);

// Opens the port for others to join (Err("ocupado") if another program already uses it)
#[tauri::command]
fn relay_open(state: State<RelayState>, port: u16) -> Result<(), String> {
    let mut current = state.0.lock().map_err(|_| "error".to_string())?;
    if let Some(previous) = current.take() {
        previous.close();
    }
    *current = Some(relay::Relay::open(port)?);
    Ok(())
}

#[tauri::command]
fn relay_close(state: State<RelayState>) {
    if let Ok(mut current) = state.0.lock() {
        if let Some(r) = current.take() {
            r.close();
        }
    }
}

// Files the game saves and opens: replays (.prr) and gifts (.prp a Pokémon, .pro items). Only these extensions
const FILE_TYPES: [&str; 3] = ["prr", "prp", "pro"];

fn file_type(ext: &str) -> Result<&'static str, String> {
    FILE_TYPES.iter().copied().find(|e| *e == ext).ok_or_else(|| format!("invalid file type: {ext}"))
}

fn has_type(path: &std::path::Path, types: &[&str]) -> bool {
    path.extension().and_then(|e| e.to_str()).map(|e| e.to_ascii_lowercase()).is_some_and(|e| types.contains(&e.as_str()))
}

// Saves a file (replay or gift) choosing where, with Windows' "Save as" window: WebView2 sends downloads to Downloads
// without asking. Starts in save/<folder> (replays, gifts), created if missing. true = saved, false = cancelled.
#[tauri::command]
async fn save_file(
    app: tauri::AppHandle,
    name: String,
    content: String,
    title: String,
    kind: String,
    folder: String,
    ext: String,
) -> Result<bool, String> {
    use tauri_plugin_dialog::DialogExt;
    let ext = file_type(&ext)?;
    #[cfg_attr(mobile, allow(unused_mut))]
    let mut dialog = app
        .dialog()
        .file()
        .set_title(&title)
        .set_file_name(&name)
        .set_directory(save_subfolder(&folder)?)
        .add_filter(&kind, &[ext]);
    // On a computer the window stays on top of the game's (Android has its own file picker)
    #[cfg(desktop)]
    if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
        dialog = dialog.set_parent(&w);
    }
    let Some(path) = dialog.blocking_save_file() else { return Ok(false) };
    write_chosen(&app, path, content.as_bytes())?;
    Ok(true)
}

// Saves a HALL OF FAME photo (a PNG) choosing where, like save_file; starts in save/photos. true = saved, false =
// cancelled.
#[tauri::command]
async fn save_image(app: tauri::AppHandle, name: String, content: Vec<u8>, title: String, kind: String) -> Result<bool, String> {
    use tauri_plugin_dialog::DialogExt;
    #[cfg_attr(mobile, allow(unused_mut))]
    let mut dialog = app
        .dialog()
        .file()
        .set_title(&title)
        .set_file_name(&name)
        .set_directory(save_subfolder("photos")?)
        .add_filter(&kind, &["png"]);
    // On a computer the window stays on top of the game's (Android has its own file picker)
    #[cfg(desktop)]
    if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
        dialog = dialog.set_parent(&w);
    }
    let Some(path) = dialog.blocking_save_file() else { return Ok(false) };
    // A path without .png gets it (on Android the file picker already gives the name with its type)
    let path = match path {
        tauri_plugin_dialog::FilePath::Path(mut p) => {
            if !has_type(&p, &["png"]) {
                p.set_extension("png");
            }
            tauri_plugin_dialog::FilePath::Path(p)
        }
        other => other,
    };
    write_chosen(&app, path, &content)?;
    Ok(true)
}

// Writes the file the "Save" window chose: a path on a computer, a content:// address on Android (fs plugin)
fn write_chosen(app: &tauri::AppHandle, path: tauri_plugin_dialog::FilePath, content: &[u8]) -> Result<(), String> {
    use std::io::Write;
    use tauri_plugin_fs::{FsExt, OpenOptions};
    let mut options = OpenOptions::new();
    options.write(true).create(true).truncate(true);
    let mut file = app.fs().open(path, options).map_err(|e| e.to_string())?;
    file.write_all(content).map_err(|e| e.to_string())
}

// Opens a file (replay or gift) with Windows' "Open" window, starting in save/<folder> (replays, gifts), created if
// missing. [content, path], or None if cancelled. The path: a received gift is deleted afterwards (delete_gift).
#[tauri::command]
async fn open_file(
    app: tauri::AppHandle,
    title: String,
    kind: String,
    folder: String,
    exts: Vec<String>,
) -> Result<Option<(String, String)>, String> {
    use tauri_plugin_dialog::DialogExt;
    let exts = exts.iter().map(|e| file_type(e)).collect::<Result<Vec<_>, _>>()?;
    #[cfg_attr(mobile, allow(unused_mut))]
    let mut dialog = app
        .dialog()
        .file()
        .set_title(&title)
        .set_directory(save_subfolder(&folder)?)
        .add_filter(&kind, &exts);
    // On a computer the window stays on top of the game's (Android has its own file picker)
    #[cfg(desktop)]
    if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
        dialog = dialog.set_parent(&w);
    }
    let Some(path) = dialog.blocking_pick_file() else { return Ok(None) };
    // A path on a computer, a content:// address on Android: the fs plugin reads both
    use tauri_plugin_fs::FsExt;
    let content = app.fs().read_to_string(path.clone()).map_err(|e| e.to_string())?;
    Ok(Some((content, path.to_string())))
}

// A gift that was received is deleted, so it cannot be received twice. Only gift files (.prp / .pro). On Android
// the file stays (a content:// address cannot be deleted from here): the profile notes the gifts it received anyway
#[tauri::command]
fn delete_gift(path: String) -> Result<(), String> {
    if path.starts_with("content://") {
        return Ok(());
    }
    let path = PathBuf::from(path);
    if !has_type(&path, &["prp", "pro"]) {
        return Err("not a gift".into());
    }
    std::fs::remove_file(path).map_err(|e| e.to_string())
}

// A file dropped on the window: the first replay or gift goes to the page (gift-files.js, __PR_SOLTAR), which
// decides what to do with it
#[cfg(desktop)]
fn on_drop(w: &WebviewWindow, paths: &[PathBuf]) {
    let Some(path) = paths.iter().find(|p| has_type(p, &FILE_TYPES)) else { return };
    let Ok(content) = std::fs::read_to_string(path) else { return };
    let ext = path.extension().and_then(|e| e.to_str()).unwrap_or("").to_ascii_lowercase();
    let args = serde_json::to_string(&(content, path.to_string_lossy(), ext)).unwrap_or_default();
    let _ = w.eval(format!("window.__PR_SOLTAR && window.__PR_SOLTAR.apply(null, {args})"));
}

// New version (update.rs): download its zips, see how much has arrived, what is already downloaded and not installed,
// and install it (closes the game, which opens again)
#[tauri::command]
fn update_download(
    state: State<update::DownloadState>,
    version: String,
    files: Vec<update::ReleaseFile>,
) -> Result<(), String> {
    update::download(&state, version, files)
}

#[tauri::command]
fn update_status(state: State<update::DownloadState>) -> update::Download {
    update::status(&state)
}

#[tauri::command]
fn update_waiting() -> update::Waiting {
    update::waiting()
}

#[tauri::command]
fn update_install(window: WebviewWindow, name: String) -> Result<(), String> {
    #[cfg(desktop)]
    {
        update::install(name)?;
        let _ = window.close();
    }
    // Android: its installer is already open with the new APK; the game closes so it can be installed
    #[cfg(mobile)]
    {
        update::install(window.app_handle(), name)?;
        window.app_handle().exit(0);
    }
    Ok(())
}

// The loading page (tauri/loader): whether data.pkr is ready, and download it
#[tauri::command]
fn data_status() -> data::Status {
    data::status()
}

#[tauri::command]
fn data_download() -> Result<(), String> {
    data::download()
}

// The download failed: the player chooses PokeRivals-Data.zip (or data.pkr) wherever they downloaded it, and it is
// copied where the program reads it. false if the window was cancelled.
#[tauri::command]
async fn data_choose(app: tauri::AppHandle, title: String) -> Result<bool, String> {
    #[cfg(desktop)]
    let path = {
        use tauri_plugin_dialog::DialogExt;
        let mut dialog = app.dialog().file().set_title(&title).add_filter("PokeRivals", &["zip", "pkr"]);
        if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
            dialog = dialog.set_parent(&w);
        }
        dialog.blocking_pick_file()
    };
    // Android's own picker (system.rs), which also lets the file be deleted once copied; any file, checked afterwards
    #[cfg(mobile)]
    let path = {
        let _ = title;
        match system::pick(&app).await? {
            Some(uri) => Some(tauri_plugin_dialog::FilePath::Url(tauri::Url::parse(&uri).map_err(|e| e.to_string())?)),
            None => None,
        }
    };
    let Some(path) = path else { return Ok(false) };
    data::from_chosen(app, path)?;
    Ok(true)
}

// What is injected into the page: F11, full screen, external links, relay and update
const DESKTOP_JS: &str = include_str!("desktop.js");

// Linux: the program's own WebRTC for the page (rtc.rs); the other systems have the browser's
#[cfg(all(target_os = "linux", feature = "own-webrtc"))]
const RTC_JS: &str = include_str!("rtc.js");
#[cfg(not(all(target_os = "linux", feature = "own-webrtc")))]
const RTC_JS: &str = "";

// Linux: what WebKitGTK draws differently from the other systems' Chromium
#[cfg(target_os = "linux")]
const LINUX_JS: &str = include_str!("linux.js");
#[cfg(not(target_os = "linux"))]
const LINUX_JS: &str = "";

// The label of the game's window
const MAIN_WINDOW: &str = "main";

fn save_folder() -> PathBuf {
    update::game_folder().join("save")
}

// The script injected into the page: whether the window starts in full screen, on which system it runs (windows,
// linux, android) and desktop.js
fn page_script(fullscreen: bool) -> String {
    format!("window.__PR_INITIAL_FULLSCREEN={};\nwindow.__PR_SISTEMA={:?};\n{}{}{}", fullscreen, std::env::consts::OS, DESKTOP_JS, RTC_JS, LINUX_JS)
}

// Only the game's own pages open inside; any other link goes to the system's browser
fn local_page(app: &tauri::AppHandle, url: &tauri::Url) -> bool {
    let local = url.scheme() == "tauri" || url.host_str() == Some("tauri.localhost");
    if !local {
        open_external(app.clone(), url.to_string());
    }
    local
}

// A folder inside save for each kind of file (replays...), so they are not left loose; created if missing. Only a
// plain name: no paths
fn save_subfolder(name: &str) -> Result<PathBuf, String> {
    if name.is_empty() || !name.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_') {
        return Err(format!("invalid folder: {name}"));
    }
    let folder = save_folder().join(name);
    std::fs::create_dir_all(&folder).map_err(|e| e.to_string())?;
    Ok(folder)
}

#[tauri::command]
fn set_fullscreen(window: WebviewWindow, on: bool) {
    #[cfg(desktop)]
    let _ = window.set_fullscreen(on);
    #[cfg(mobile)]
    let _ = (window, on);
}

// Closes like the window's X (so its size and position are saved); on Android the app ends
#[tauri::command]
fn quit(window: WebviewWindow) {
    #[cfg(desktop)]
    let _ = window.close();
    #[cfg(mobile)]
    window.app_handle().exit(0);
}

// Android: the screen does not turn off by itself while the game asks for it (desktop.js)
#[tauri::command]
async fn keep_awake(app: tauri::AppHandle, on: bool) {
    #[cfg(desktop)]
    let _ = (app, on);
    #[cfg(mobile)]
    system::keep_awake(&app, on).await;
}

// Opens http/https in the system's browser (Ko-fi, legal notice...)
#[tauri::command]
fn open_external(app: tauri::AppHandle, url: String) {
    if url.starts_with("https://") || url.starts_with("http://") {
        use tauri_plugin_opener::OpenerExt;
        let _ = app.opener().open_url(url, None::<&str>);
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    // Android's installer, for updating from the game (installer.rs)
    #[cfg(mobile)]
    let builder = builder.plugin(installer::init()).plugin(system::init());
    builder
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_opener::init())
        .manage(RelayState(Mutex::new(None)))
        .manage(update::DownloadState::default())
        .invoke_handler(tauri::generate_handler![
            set_fullscreen,
            open_external,
            keep_awake,
            quit,
            relay_open,
            relay_close,
            save_file,
            save_image,
            open_file,
            delete_gift,
            update_download,
            update_status,
            update_waiting,
            update_install,
            data_status,
            data_download,
            data_choose,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_new,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_channel,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_offer,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_answer,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_remote,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_send,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_close_channel,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_close,
            #[cfg(all(target_os = "linux", feature = "own-webrtc"))]
            rtc::rtc_events
        ])
        .on_window_event(|window, event| {
            #[cfg(desktop)]
            {
                use tauri::WindowEvent;
                let Some(w) = window.app_handle().get_webview_window(window.label()) else { return };
                let state = window.state::<WindowState>();
                match event {
                    WindowEvent::Resized(_) | WindowEvent::Moved(_) => window::on_change(&w),
                    WindowEvent::CloseRequested { .. } => window::on_close(&w, &state, &save_folder()),
                    WindowEvent::DragDrop(tauri::DragDropEvent::Drop { paths, .. }) => on_drop(&w, paths),
                    _ => {}
                }
            }
            #[cfg(mobile)]
            let _ = (window, event);
        })
        .setup(|app| {
            #[cfg(mobile)]
            update::set_game_folder(app.path().app_data_dir()?, app.path().app_cache_dir()?);
            update::clean_up();
            let save = save_folder();
            std::fs::create_dir_all(&save)?;
            #[cfg(desktop)]
            open_desktop_window(app, save)?;
            #[cfg(mobile)]
            {
                let _ = save;
                let handle = app.handle().clone();
                WebviewWindowBuilder::new(app, MAIN_WINDOW, WebviewUrl::App("index.html".into()))
                    .initialization_script(&page_script(false))
                    .on_navigation(move |url| local_page(&handle, url))
                    .build()?;
            }
            Ok(())
        })
        .run(game_context())
        .expect("PokeRivals could not start");
}

// The program's context, with its assets served from data.pkr (data.rs); what the program carries inside (the loading
// page) is what is served while data.pkr is not there
fn game_context() -> tauri::Context {
    let mut context = tauri::generate_context!();
    let version = context.package_info().version.to_string();
    let inside = context.set_assets(Box::new(data::NoAssets));
    context.set_assets(Box::new(data::GameAssets::new(inside, version)));
    context
}

// The web view's own data in one folder inside save, as on Windows (WebView2 makes EBWebView there by itself;
// WebKitGTK would spread its folders straight in save)
#[cfg(desktop)]
fn webview_folder(save: &std::path::Path) -> PathBuf {
    #[cfg(target_os = "linux")]
    return save.join("WebKit");
    #[cfg(not(target_os = "linux"))]
    return save.to_path_buf();
}

// The computer's window: its saved size, position, maximized and full screen state
#[cfg(desktop)]
fn open_desktop_window(app: &mut tauri::App, save: PathBuf) -> tauri::Result<()> {
    let v = window::read(&save);
    app.manage(WindowState::new(v));
    let handle = app.handle().clone();
    let (min_width, min_height) = window::min_size();
    let mut builder = WebviewWindowBuilder::new(app, MAIN_WINDOW, WebviewUrl::App("index.html".into()))
        .title("PokeRivals")
        // The game area always in the game's proportion (a size saved by an older version may not be)
        .inner_size(v.width, aspect::height_for(v.width))
        .min_inner_size(min_width, min_height)
        .data_directory(webview_folder(&save))
        // Tauri's default arguments + music without waiting for a click + no partial raster (at a fractional
        // scale it left thin lines on the edges of what was repainted)
        .additional_browser_args(
            "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required --disable-partial-raster",
        )
        .initialization_script(&page_script(v.fullscreen))
        .on_navigation(move |url| local_page(&handle, url));
    builder = match (v.x, v.y) {
        (Some(x), Some(y)) => builder.position(x, y),
        _ => builder.center(),
    };
    let w = builder.build()?;
    // Linux: WebKitGTK comes with WebRTC off (friends and profile transfer use it); it is turned on here
    #[cfg(target_os = "linux")]
    let _ = w.with_webview(|webview| {
        use webkit2gtk::{SettingsExt, WebViewExt};
        if let Some(settings) = webview.inner().settings() {
            settings.set_enable_webrtc(true);
        }
    });
    window::ensure_visible(&w);
    aspect::lock(&w);
    // Maximized after creating it, with the normal size already set for when it is restored
    if v.maximized {
        let _ = w.maximize();
    }
    if v.fullscreen {
        let _ = w.set_fullscreen(true);
    }
    Ok(())
}
