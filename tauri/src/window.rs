// Size, position and maximized state of the window: saved on close in save\window.json (ventana.json in older versions) and restored on open. The
// first time, the game area is 960x540 (its native resolution), which is also the smallest it can be.
use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use std::time::Duration;
use tauri::{Manager, Monitor, PhysicalPosition, WebviewWindow};

pub const NATIVE_WIDTH: f64 = 960.0;
pub const NATIVE_HEIGHT: f64 = 540.0;
// The smallest the game supports: its native resolution
pub const MIN_WIDTH: f64 = NATIVE_WIDTH;
const MIN_HEIGHT: f64 = NATIVE_HEIGHT;

// The field names are those of the saved file (older versions wrote them in Spanish): changing them would lose it
#[derive(Serialize, Deserialize, Clone, Copy)]
pub struct Saved {
    #[serde(rename = "ancho")]
    pub width: f64,
    #[serde(rename = "alto")]
    pub height: f64,
    pub x: Option<f64>,
    pub y: Option<f64>,
    #[serde(rename = "maximizada")]
    pub maximized: bool,
    #[serde(rename = "completa", default)]
    pub fullscreen: bool,
}

impl Default for Saved {
    fn default() -> Self {
        Saved { width: NATIVE_WIDTH, height: NATIVE_HEIGHT, x: None, y: None, maximized: false, fullscreen: false }
    }
}

// The last known state of the window while it is open, and a counter to keep only the last resize of a series
pub struct WindowState(pub Mutex<Saved>, pub AtomicU64);

impl WindowState {
    pub fn new(v: Saved) -> Self {
        WindowState(Mutex::new(v), AtomicU64::new(0))
    }
}

// On maximize, Windows reports the resize before marking the window as maximized: wait a moment and note it only if it
// is still the last change
const NOTE_DELAY: Duration = Duration::from_millis(300);

pub fn on_change(window: &WebviewWindow) {
    let turn = window.state::<WindowState>().1.fetch_add(1, Ordering::SeqCst) + 1;
    let w = window.clone();
    std::thread::spawn(move || {
        std::thread::sleep(NOTE_DELAY);
        let state = w.state::<WindowState>();
        if state.1.load(Ordering::SeqCst) == turn {
            note(&w, &state);
            #[cfg(target_os = "linux")]
            crate::aspect::snap(&w);
        }
    });
}

pub fn file(save: &Path) -> PathBuf {
    let file = save.join("window.json");
    // The name of older versions: renamed the first time
    let old = save.join("ventana.json");
    if !file.exists() && old.exists() {
        let _ = std::fs::rename(&old, &file);
    }
    file
}

pub fn read(save: &Path) -> Saved {
    std::fs::read_to_string(file(save))
        .ok()
        .and_then(|t| serde_json::from_str::<Saved>(&t).ok())
        .filter(|v| v.width >= MIN_WIDTH && v.height >= MIN_HEIGHT)
        .unwrap_or_default()
}

pub fn write(save: &Path, v: &Saved) {
    if let Ok(t) = serde_json::to_string_pretty(v) {
        let _ = std::fs::write(file(save), t);
    }
}

pub fn min_size() -> (f64, f64) {
    (MIN_WIDTH, MIN_HEIGHT)
}

// Notes size and position only in the normal state: maximized or in full screen the previous size is kept, to go back
// to it when restored
pub fn note(window: &WebviewWindow, state: &WindowState) {
    let normal = !window.is_maximized().unwrap_or(false)
        && !window.is_fullscreen().unwrap_or(false)
        && !window.is_minimized().unwrap_or(false);
    if !normal {
        return;
    }
    let scale = window.scale_factor().unwrap_or(1.0);
    let mut v = state.0.lock().unwrap();
    if let Ok(t) = window.inner_size() {
        let t = t.to_logical::<f64>(scale);
        if t.width >= MIN_WIDTH && t.height >= MIN_HEIGHT {
            v.width = t.width;
            v.height = t.height;
        }
    }
    if let Ok(p) = window.outer_position() {
        let p = p.to_logical::<f64>(scale);
        v.x = Some(p.x);
        v.y = Some(p.y);
    }
}

// On close: what was noted, plus whether it was left maximized or in full screen
pub fn on_close(window: &WebviewWindow, state: &WindowState, save: &Path) {
    let mut v = *state.0.lock().unwrap();
    v.fullscreen = window.is_fullscreen().unwrap_or(false);
    v.maximized = window.is_maximized().unwrap_or(false);
    write(save, &v);
}

// If the saved position ended up outside every monitor (one that is gone), the window is centered
pub fn ensure_visible(window: &WebviewWindow) {
    let (Ok(pos), Ok(monitors)) = (window.outer_position(), window.available_monitors()) else {
        return;
    };
    let inside = |m: &Monitor| {
        let PhysicalPosition { x, y } = *m.position();
        let t = m.size();
        pos.x + 40 >= x && pos.y >= y && pos.x + 40 < x + t.width as i32 && pos.y + 20 < y + t.height as i32
    };
    if !monitors.iter().any(inside) {
        let _ = window.center();
    }
}
