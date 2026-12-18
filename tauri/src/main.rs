// PokeRivals for Windows: a WebView2 window with the game embedded in the exe.
// The saves (the game's localStorage) are kept in the "save" folder next to the exe.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::path::PathBuf;
use tauri::{Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent};

mod aspect;
mod relay;
mod update;
mod window;
use std::sync::Mutex;
use tauri::State;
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

// Saves a replay (.pkr) choosing where, with Windows' "Save as" window: WebView2 sends downloads to Downloads without
// asking. Starts in save/<folder> (replays), created if missing. true = saved, false = cancelled.
#[tauri::command]
async fn save_file(
    app: tauri::AppHandle,
    name: String,
    content: String,
    title: String,
    kind: String,
    folder: String,
) -> Result<bool, String> {
    use tauri_plugin_dialog::DialogExt;
    let mut dialog = app
        .dialog()
        .file()
        .set_title(&title)
        .set_file_name(&name)
        .set_directory(save_subfolder(&folder)?)
        .add_filter(&kind, &["pkr"]);
    if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
        dialog = dialog.set_parent(&w);
    }
    let Some(path) = dialog.blocking_save_file() else { return Ok(false) };
    let path = path.into_path().map_err(|e| e.to_string())?;
    std::fs::write(path, content).map_err(|e| e.to_string())?;
    Ok(true)
}

// Opens a replay (.pkr) with Windows' "Open" window, starting in save/<folder> (replays), created if missing. Its
// content, or None if cancelled.
#[tauri::command]
async fn open_file(app: tauri::AppHandle, title: String, kind: String, folder: String) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    let mut dialog = app
        .dialog()
        .file()
        .set_title(&title)
        .set_directory(save_subfolder(&folder)?)
        .add_filter(&kind, &["pkr"]);
    if let Some(w) = app.get_webview_window(MAIN_WINDOW) {
        dialog = dialog.set_parent(&w);
    }
    let Some(path) = dialog.blocking_pick_file() else { return Ok(None) };
    let path = path.into_path().map_err(|e| e.to_string())?;
    std::fs::read_to_string(path).map(Some).map_err(|e| e.to_string())
}

// New version (update.rs): download the zip, see how much has arrived and install it (closes the game, which opens
// again)
#[tauri::command]
fn update_download(state: State<update::DownloadState>, url: String, name: String) -> Result<(), String> {
    update::download(&state, url, name)
}

#[tauri::command]
fn update_status(state: State<update::DownloadState>) -> update::Download {
    update::status(&state)
}

#[tauri::command]
fn update_install(window: WebviewWindow, name: String) -> Result<(), String> {
    update::install(name)?;
    let _ = window.close();
    Ok(())
}

// What is injected into the page: F11, full screen, external links, relay and update
const DESKTOP_JS: &str = include_str!("desktop.js");

// The label of the game's window
const MAIN_WINDOW: &str = "main";

fn save_folder() -> PathBuf {
    update::game_folder().join("save")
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
    let _ = window.set_fullscreen(on);
}

// Closes like the window's X (so its size and position are saved)
#[tauri::command]
fn quit(window: WebviewWindow) {
    let _ = window.close();
}

// Opens http/https in the system's browser (Ko-fi, legal notice...)
#[tauri::command]
fn open_external(url: String) {
    if url.starts_with("https://") || url.starts_with("http://") {
        let _ = std::process::Command::new("rundll32")
            .args(["url.dll,FileProtocolHandler", &url])
            .spawn();
    }
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(RelayState(Mutex::new(None)))
        .manage(update::DownloadState::default())
        .invoke_handler(tauri::generate_handler![
            set_fullscreen,
            open_external,
            quit,
            relay_open,
            relay_close,
            save_file,
            open_file,
            update_download,
            update_status,
            update_install
        ])
        .on_window_event(|window, event| {
            let Some(w) = window.app_handle().get_webview_window(window.label()) else { return };
            let state = window.state::<WindowState>();
            match event {
                WindowEvent::Resized(_) | WindowEvent::Moved(_) => window::on_change(&w),
                WindowEvent::CloseRequested { .. } => window::on_close(&w, &state, &save_folder()),
                _ => {}
            }
        })
        .setup(|app| {
            update::clean_up();
            let save = save_folder();
            std::fs::create_dir_all(&save)?;
            let v = window::read(&save);
            app.manage(WindowState::new(v));
            let (min_width, min_height) = window::min_size();
            let mut builder = WebviewWindowBuilder::new(app, MAIN_WINDOW, WebviewUrl::App("index.html".into()))
                .title("PokeRivals")
                // The game area always in the game's proportion (a size saved by an older version may not be)
                .inner_size(v.width, aspect::height_for(v.width))
                .min_inner_size(min_width, min_height)
                .data_directory(save)
                // Tauri's default arguments + music without waiting for a click + no partial raster (at a fractional
                // scale it left thin lines on the edges of what was repainted)
                .additional_browser_args(
                    "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required --disable-partial-raster",
                )
                // Tells the script whether the window starts in full screen
                .initialization_script(&format!("window.__PR_INITIAL_FULLSCREEN={};\n{}", v.fullscreen, DESKTOP_JS))
                .on_navigation(|url| {
                    let local = url.scheme() == "tauri" || url.host_str() == Some("tauri.localhost");
                    if !local {
                        open_external(url.to_string());
                    }
                    local
                });
            builder = match (v.x, v.y) {
                (Some(x), Some(y)) => builder.position(x, y),
                _ => builder.center(),
            };
            let w = builder.build()?;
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
        })
        .run(tauri::generate_context!())
        .expect("PokeRivals could not start");
}
