// Tamaño, posición y maximizado de la ventana: se guardan al cerrar en save\ventana.json y se
// restauran al abrir. La primera vez, el área del juego mide 960x540 (su resolución nativa).
use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use std::time::Duration;
use tauri::{Manager, Monitor, PhysicalPosition, WebviewWindow};

pub const ANCHO_NATIVO: f64 = 960.0;
pub const ALTO_NATIVO: f64 = 540.0;
const MINIMO_ANCHO: f64 = 480.0;
const MINIMO_ALTO: f64 = 270.0;

#[derive(Serialize, Deserialize, Clone, Copy)]
pub struct Ventana {
    pub ancho: f64,
    pub alto: f64,
    pub x: Option<f64>,
    pub y: Option<f64>,
    pub maximizada: bool,
    #[serde(default)]
    pub completa: bool,
}

impl Default for Ventana {
    fn default() -> Self {
        Ventana { ancho: ANCHO_NATIVO, alto: ALTO_NATIVO, x: None, y: None, maximizada: false, completa: false }
    }
}

// Lo último conocido de la ventana mientras está abierta, y un contador para quedarse solo
// con el último cambio de tamaño de una serie
pub struct EstadoVentana(pub Mutex<Ventana>, pub AtomicU64);

impl EstadoVentana {
    pub fn new(v: Ventana) -> Self {
        EstadoVentana(Mutex::new(v), AtomicU64::new(0))
    }
}

// Al maximizar, Windows avisa el cambio de tamaño antes de marcar la ventana como maximizada:
// se espera un instante y se anota solo si sigue siendo el último cambio
const ESPERA_ANOTAR: Duration = Duration::from_millis(300);

pub fn al_cambiar(window: &WebviewWindow) {
    let turno = window.state::<EstadoVentana>().1.fetch_add(1, Ordering::SeqCst) + 1;
    let w = window.clone();
    std::thread::spawn(move || {
        std::thread::sleep(ESPERA_ANOTAR);
        let estado = w.state::<EstadoVentana>();
        if estado.1.load(Ordering::SeqCst) == turno {
            anotar(&w, &estado);
        }
    });
}

pub fn archivo(save: &Path) -> PathBuf {
    save.join("ventana.json")
}

pub fn leer(save: &Path) -> Ventana {
    std::fs::read_to_string(archivo(save))
        .ok()
        .and_then(|t| serde_json::from_str::<Ventana>(&t).ok())
        .filter(|v| v.ancho >= MINIMO_ANCHO && v.alto >= MINIMO_ALTO)
        .unwrap_or_default()
}

pub fn guardar(save: &Path, v: &Ventana) {
    if let Ok(t) = serde_json::to_string_pretty(v) {
        let _ = std::fs::write(archivo(save), t);
    }
}

pub fn minimo() -> (f64, f64) {
    (MINIMO_ANCHO, MINIMO_ALTO)
}

// Anota tamaño y posición solo en estado normal: maximizada o en pantalla completa se
// conserva el tamaño anterior, para volver a él al restaurar
pub fn anotar(window: &WebviewWindow, estado: &EstadoVentana) {
    let normal = !window.is_maximized().unwrap_or(false)
        && !window.is_fullscreen().unwrap_or(false)
        && !window.is_minimized().unwrap_or(false);
    if !normal {
        return;
    }
    let escala = window.scale_factor().unwrap_or(1.0);
    let mut v = estado.0.lock().unwrap();
    if let Ok(t) = window.inner_size() {
        let t = t.to_logical::<f64>(escala);
        if t.width >= MINIMO_ANCHO && t.height >= MINIMO_ALTO {
            v.ancho = t.width;
            v.alto = t.height;
        }
    }
    if let Ok(p) = window.outer_position() {
        let p = p.to_logical::<f64>(escala);
        v.x = Some(p.x);
        v.y = Some(p.y);
    }
}

// Al cerrar: lo anotado más si quedó maximizada o en pantalla completa
pub fn al_cerrar(window: &WebviewWindow, estado: &EstadoVentana, save: &Path) {
    let mut v = *estado.0.lock().unwrap();
    v.completa = window.is_fullscreen().unwrap_or(false);
    v.maximizada = window.is_maximized().unwrap_or(false);
    guardar(save, &v);
}

// Si la posición guardada quedó fuera de todos los monitores (uno que ya no está), se centra
pub fn asegurar_visible(window: &WebviewWindow) {
    let (Ok(pos), Ok(monitores)) = (window.outer_position(), window.available_monitors()) else {
        return;
    };
    let dentro = |m: &Monitor| {
        let PhysicalPosition { x, y } = *m.position();
        let t = m.size();
        pos.x + 40 >= x && pos.y >= y && pos.x + 40 < x + t.width as i32 && pos.y + 20 < y + t.height as i32
    };
    if !monitores.iter().any(dentro) {
        let _ = window.center();
    }
}
