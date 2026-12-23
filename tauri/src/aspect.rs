// Fixed shape of the window: while the player drags an edge or a corner, Windows asks (WM_SIZING) and the game area is
// kept at the game's proportion (960x540), never smaller than that. Maximized, full screen and Windows snap do not go
// through WM_SIZING: there the size depends on the monitor, as before. Only the Windows API, no extra crates.
// On Linux, once the player stops resizing (window.rs), the game area takes the proportion and the minimum size again
// (GTK's hints are not used: they count the title bar and the shadow, and they break maximizing). Maximized or in full
// screen it is left as it is, as on Windows.
use tauri::WebviewWindow;

const WIDTH: f64 = crate::window::NATIVE_WIDTH;
const HEIGHT: f64 = crate::window::NATIVE_HEIGHT;
#[cfg(any(windows, target_os = "linux"))]
const MIN_WIDTH: f64 = crate::window::MIN_WIDTH;

// The size asked for last, and whether the window manager has not answered it yet
#[cfg(target_os = "linux")]
static LAST: std::sync::Mutex<(f64, f64, bool)> = std::sync::Mutex::new((0.0, 0.0, false));

// The side the player moved the most decides: the other one follows it. Only once per resize: what the window manager
// gives after it (it may not give exactly that) is taken as it is, so they never answer each other back and forth.
#[cfg(target_os = "linux")]
pub fn snap(window: &WebviewWindow) {
    let Ok(size) = window.inner_size() else { return };
    let s = size.to_logical::<f64>(window.scale_factor().unwrap_or(1.0));
    let mut last = LAST.lock().unwrap();
    let normal = !window.is_maximized().unwrap_or(true)
        && !window.is_fullscreen().unwrap_or(true)
        && !window.is_minimized().unwrap_or(true);
    if !normal || last.2 {
        *last = (s.width, s.height, false);
        return;
    }
    let ratio = WIDTH / HEIGHT;
    let (dw, dh) = ((s.width - last.0).abs(), (s.height - last.1).abs());
    let width = (if dh * ratio > dw { s.height * ratio } else { s.width }).max(MIN_WIDTH).round();
    let height = (width / ratio).round();
    if (width - s.width).abs() > 2.0 || (height - s.height).abs() > 2.0 {
        *last = (width, height, true);
        let _ = window.set_size(tauri::LogicalSize::new(width, height));
    } else {
        *last = (s.width, s.height, false);
    }
}

#[cfg(windows)]
mod win {
    use std::ffi::c_void;

    type Hwnd = *mut c_void;

    #[repr(C)]
    #[derive(Default)]
    struct Rect {
        left: i32,
        top: i32,
        right: i32,
        bottom: i32,
    }

    type SubclassProc = unsafe extern "system" fn(Hwnd, u32, usize, isize, usize, usize) -> isize;

    #[link(name = "comctl32")]
    extern "system" {
        fn SetWindowSubclass(hwnd: Hwnd, proc_: SubclassProc, id: usize, data: usize) -> i32;
        fn DefSubclassProc(hwnd: Hwnd, msg: u32, wparam: usize, lparam: isize) -> isize;
    }

    #[link(name = "user32")]
    extern "system" {
        fn GetWindowRect(hwnd: Hwnd, r: *mut Rect) -> i32;
        fn GetClientRect(hwnd: Hwnd, r: *mut Rect) -> i32;
        fn GetDpiForWindow(hwnd: Hwnd) -> u32;
    }

    const WM_SIZING: u32 = 0x0214;
    // Which edge is being dragged (wParam of WM_SIZING)
    const WMSZ_LEFT: usize = 1;
    const WMSZ_RIGHT: usize = 2;
    const WMSZ_TOP: usize = 3;
    const WMSZ_TOPLEFT: usize = 4;
    const WMSZ_TOPRIGHT: usize = 5;
    const WMSZ_BOTTOM: usize = 6;
    const WMSZ_BOTTOMLEFT: usize = 7;
    const WMSZ_BOTTOMRIGHT: usize = 8;
    const SUBCLASS_ID: usize = 0x5052;

    unsafe extern "system" fn on_sizing(hwnd: Hwnd, msg: u32, wparam: usize, lparam: isize, _id: usize, _data: usize) -> isize {
        if msg == WM_SIZING && lparam != 0 {
            let r = &mut *(lparam as *mut Rect);
            // The border and title bar around the game area (the proportion is the game area's)
            let (mut outer, mut client) = (Rect::default(), Rect::default());
            GetWindowRect(hwnd, &mut outer);
            GetClientRect(hwnd, &mut client);
            let frame_x = (outer.right - outer.left) - (client.right - client.left);
            let frame_y = (outer.bottom - outer.top) - (client.bottom - client.top);
            let dpi = match GetDpiForWindow(hwnd) {
                0 => 96.0,
                d => d as f64,
            };
            let (ratio, min_width) = (super::HEIGHT / super::WIDTH, super::MIN_WIDTH * dpi / 96.0);
            let width = ((r.right - r.left - frame_x) as f64).max(min_width);
            let height = ((r.bottom - r.top - frame_y) as f64).max(min_width * ratio);
            match wparam {
                // Top or bottom edge: the height decides, the width follows (to the right)
                WMSZ_TOP | WMSZ_BOTTOM => {
                    r.right = r.left + (height / ratio).round() as i32 + frame_x;
                }
                // Left, right or a corner: the width decides and the height follows (the dragged corner's edge moves)
                _ => {
                    let outer_height = (width * ratio).round() as i32 + frame_y;
                    if wparam == WMSZ_TOPLEFT || wparam == WMSZ_TOPRIGHT {
                        r.top = r.bottom - outer_height;
                    } else {
                        r.bottom = r.top + outer_height;
                    }
                    let outer_width = width.round() as i32 + frame_x;
                    if wparam == WMSZ_LEFT || wparam == WMSZ_TOPLEFT || wparam == WMSZ_BOTTOMLEFT {
                        r.left = r.right - outer_width;
                    } else if wparam == WMSZ_RIGHT || wparam == WMSZ_TOPRIGHT || wparam == WMSZ_BOTTOMRIGHT {
                        r.right = r.left + outer_width;
                    }
                }
            }
            DefSubclassProc(hwnd, msg, wparam, lparam);
            return 1;
        }
        DefSubclassProc(hwnd, msg, wparam, lparam)
    }

    pub fn lock(hwnd: *mut c_void) {
        unsafe {
            SetWindowSubclass(hwnd, on_sizing, SUBCLASS_ID, 0);
        }
    }
}

// The height that keeps the game's proportion for a width (the saved size of an older version may have another one)
pub fn height_for(width: f64) -> f64 {
    width * HEIGHT / WIDTH
}

// Keeps the game's proportion while the player resizes the window by hand
pub fn lock(window: &WebviewWindow) {
    #[cfg(windows)]
    if let Ok(h) = window.hwnd() {
        win::lock(h.0 as *mut std::ffi::c_void);
    }
    #[cfg(target_os = "linux")]
    snap(window);
    #[cfg(not(any(windows, target_os = "linux")))]
    let _ = window;
}
