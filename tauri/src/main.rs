// PokeRivals para Windows: una ventana WebView2 con el juego embebido en el exe.
// Las partidas (localStorage del juego) se guardan en la carpeta "save" al lado del exe.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::path::PathBuf;
use tauri::{Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent};

mod red;
mod ventana;
use std::sync::Mutex;
use tauri::State;
use ventana::EstadoVentana;

// Relé del VS en red: vive mientras el anfitrión tiene su sala abierta
struct EstadoRed(Mutex<Option<red::Rele>>);

// Abre el puerto para que otros se unan (Err("ocupado") si ya lo usa otro programa)
#[tauri::command]
fn red_abrir(estado: State<EstadoRed>, puerto: u16) -> Result<(), String> {
    let mut guardado = estado.0.lock().map_err(|_| "error".to_string())?;
    if let Some(anterior) = guardado.take() {
        anterior.cerrar();
    }
    *guardado = Some(red::Rele::abrir(puerto)?);
    Ok(())
}

#[tauri::command]
fn red_cerrar(estado: State<EstadoRed>) {
    if let Ok(mut guardado) = estado.0.lock() {
        if let Some(r) = guardado.take() {
            r.cerrar();
        }
    }
}

// Guarda una repeticion (.pkr) eligiendo donde, con la ventana "Guardar como" de Windows: el WebView2 manda las
// descargas a Descargas sin preguntar. true = guardada, false = cancelada.
#[tauri::command]
async fn guardar_archivo(
    app: tauri::AppHandle,
    nombre: String,
    contenido: String,
    titulo: String,
    tipo: String,
) -> Result<bool, String> {
    use tauri_plugin_dialog::DialogExt;
    let mut dialogo = app
        .dialog()
        .file()
        .set_title(&titulo)
        .set_file_name(&nombre)
        .add_filter(&tipo, &["pkr"]);
    if let Some(w) = app.get_webview_window("principal") {
        dialogo = dialogo.set_parent(&w);
    }
    let Some(ruta) = dialogo.blocking_save_file() else { return Ok(false) };
    let ruta = ruta.into_path().map_err(|e| e.to_string())?;
    std::fs::write(ruta, contenido).map_err(|e| e.to_string())?;
    Ok(true)
}

// Lo que se inyecta en la pagina: F11, pantalla completa y enlaces externos
const ESCRITORIO_JS: &str = include_str!("escritorio.js");

fn carpeta_save() -> PathBuf {
    let base = std::env::current_exe()
        .ok()
        .and_then(|exe| exe.parent().map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."));
    base.join("save")
}

#[tauri::command]
fn pantalla_completa(window: WebviewWindow, activa: bool) {
    let _ = window.set_fullscreen(activa);
}

// Cierra como la X de la ventana (así se guarda su tamaño y posición)
#[tauri::command]
fn salir(window: WebviewWindow) {
    let _ = window.close();
}

// Abre http/https en el navegador del sistema (Ko-fi, aviso legal...)
#[tauri::command]
fn abrir_afuera(url: String) {
    if url.starts_with("https://") || url.starts_with("http://") {
        let _ = std::process::Command::new("rundll32")
            .args(["url.dll,FileProtocolHandler", &url])
            .spawn();
    }
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(EstadoRed(Mutex::new(None)))
        .invoke_handler(tauri::generate_handler![pantalla_completa, abrir_afuera, salir, red_abrir, red_cerrar, guardar_archivo])
        .on_window_event(|window, evento| {
            let Some(w) = window.app_handle().get_webview_window(window.label()) else { return };
            let estado = window.state::<EstadoVentana>();
            match evento {
                WindowEvent::Resized(_) | WindowEvent::Moved(_) => ventana::al_cambiar(&w),
                WindowEvent::CloseRequested { .. } => ventana::al_cerrar(&w, &estado, &carpeta_save()),
                _ => {}
            }
        })
        .setup(|app| {
            let save = carpeta_save();
            std::fs::create_dir_all(&save)?;
            let v = ventana::leer(&save);
            app.manage(EstadoVentana::new(v));
            let (min_ancho, min_alto) = ventana::minimo();
            let mut constructor = WebviewWindowBuilder::new(app, "principal", WebviewUrl::App("index.html".into()))
                .title("PokeRivals")
                .inner_size(v.ancho, v.alto)
                .min_inner_size(min_ancho, min_alto)
                .data_directory(save)
                // Los argumentos por defecto de Tauri + musica sin esperar un clic + sin rasterizado
                // parcial (a escala fraccionaria dejaba rayas finas en los bordes de lo repintado)
                .additional_browser_args(
                    "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required --disable-partial-raster",
                )
                // Avisa al script si la ventana arranca en pantalla completa
                .initialization_script(&format!("window.__PR_COMPLETA_INICIAL={};\n{}", v.completa, ESCRITORIO_JS))
                .on_navigation(|url| {
                    let local = url.scheme() == "tauri"
                        || url.host_str() == Some("tauri.localhost");
                    if !local {
                        abrir_afuera(url.to_string());
                    }
                    local
                });
            constructor = match (v.x, v.y) {
                (Some(x), Some(y)) => constructor.position(x, y),
                _ => constructor.center(),
            };
            let w = constructor.build()?;
            ventana::asegurar_visible(&w);
            // Maximizada después de crearla, con el tamaño normal ya puesto para cuando se restaure
            if v.maximizada {
                let _ = w.maximize();
            }
            if v.completa {
                let _ = w.set_fullscreen(true);
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar PokeRivals");
}
