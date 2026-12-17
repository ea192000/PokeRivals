// Actualizar a una versión nueva (aviso de versión, update-notice.js). Sin librerías: usa lo que trae Windows.
// bajar: el curl.exe de Windows baja el zip del release a la carpeta del juego (al lado del exe).
// instalar: aparta el exe que corre (Windows deja renombrarlo, no borrarlo), saca el nuevo del zip con el tar.exe de
// Windows y, cuando este juego se cierra, abre el nuevo. El exe apartado se borra al arrancar la próxima vez.
use serde::Serialize;
use std::os::windows::process::CommandExt;
use std::path::PathBuf;
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};

// Los programas que se llaman no abren una consola
const SIN_VENTANA: u32 = 0x0800_0000;

#[derive(Default)]
pub struct EstadoDescarga(pub Arc<Mutex<Descarga>>);

#[derive(Default, Clone, Serialize)]
pub struct Descarga {
    pub bajando: bool,
    pub listo: bool,
    pub error: Option<String>,
    pub bytes: u64,
    #[serde(skip)]
    pub nombre: String,
}

pub fn carpeta_juego() -> PathBuf {
    std::env::current_exe()
        .ok()
        .and_then(|exe| exe.parent().map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."))
}

fn programa(nombre: &str) -> PathBuf {
    let raiz = std::env::var("SystemRoot").unwrap_or_else(|_| "C:\\Windows".into());
    PathBuf::from(raiz).join("System32").join(nombre)
}

fn apartado(exe: &PathBuf) -> PathBuf {
    let mut nombre = exe.file_name().map(|n| n.to_os_string()).unwrap_or_default();
    nombre.push(".old");
    exe.with_file_name(nombre)
}

// Solo un nombre de archivo .zip, sin carpetas
fn nombre_valido(nombre: &str) -> bool {
    !nombre.is_empty() && nombre.to_ascii_lowercase().ends_with(".zip") && !nombre.contains(['/', '\\', ':'])
}

// Al arrancar: borra el exe que apartó una instalación (si el viejo todavía se está cerrando, queda para la próxima)
pub fn limpiar() {
    if let Ok(exe) = std::env::current_exe() {
        let _ = std::fs::remove_file(apartado(&exe));
    }
}

pub fn bajar(estado: &EstadoDescarga, url: String, nombre: String) -> Result<(), String> {
    if !url.starts_with("https://") || !nombre_valido(&nombre) {
        return Err("invalido".into());
    }
    {
        let mut d = estado.0.lock().map_err(|_| "error".to_string())?;
        if d.bajando {
            return Ok(());
        }
        *d = Descarga { bajando: true, nombre: nombre.clone(), ..Default::default() };
    }
    let carpeta = carpeta_juego();
    let parte = carpeta.join(format!("{nombre}.part"));
    let zip = carpeta.join(&nombre);
    let compartido = estado.0.clone();
    std::thread::spawn(move || {
        let _ = std::fs::remove_file(&parte);
        let salida = Command::new(programa("curl.exe"))
            .args(["-L", "--fail", "-s", "-o"])
            .arg(&parte)
            .arg(&url)
            .stdin(Stdio::null())
            .creation_flags(SIN_VENTANA)
            .status();
        let resultado = match salida {
            Ok(s) if s.success() => {
                let _ = std::fs::remove_file(&zip);
                std::fs::rename(&parte, &zip).map_err(|e| e.to_string())
            }
            Ok(s) => Err(format!("curl {}", s.code().unwrap_or(-1))),
            Err(e) => Err(e.to_string()),
        };
        if resultado.is_err() {
            let _ = std::fs::remove_file(&parte);
        }
        if let Ok(mut d) = compartido.lock() {
            d.bajando = false;
            d.listo = resultado.is_ok();
            d.error = resultado.err();
        }
    });
    Ok(())
}

// Lo que va bajado (bytes del archivo a medio bajar o del zip ya completo)
pub fn estado(estado: &EstadoDescarga) -> Descarga {
    let mut d = estado.0.lock().map(|d| d.clone()).unwrap_or_default();
    if !d.nombre.is_empty() {
        let carpeta = carpeta_juego();
        let archivo = if d.listo { carpeta.join(&d.nombre) } else { carpeta.join(format!("{}.part", d.nombre)) };
        d.bytes = std::fs::metadata(archivo).map(|m| m.len()).unwrap_or(0);
    }
    d
}

// Saca el exe nuevo del zip en la carpeta del juego y deja listo abrirlo cuando este se cierre. Devuelve Ok si hay
// que cerrar el juego (lo hace main.rs, como la X de la ventana).
pub fn instalar(nombre: String) -> Result<(), String> {
    if !nombre_valido(&nombre) {
        return Err("invalido".into());
    }
    let carpeta = carpeta_juego();
    let zip = carpeta.join(&nombre);
    if !zip.is_file() {
        return Err("sinZip".into());
    }
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let viejo = apartado(&exe);
    let _ = std::fs::remove_file(&viejo);
    std::fs::rename(&exe, &viejo).map_err(|e| e.to_string())?;
    let sacado = Command::new(programa("tar.exe"))
        .arg("-xf")
        .arg(&zip)
        .arg("-C")
        .arg(&carpeta)
        .stdin(Stdio::null())
        .creation_flags(SIN_VENTANA)
        .status();
    // El zip trae PokeRivals.exe; si este exe tenía otro nombre, se abre el que vino
    let nuevo = if exe.is_file() { exe.clone() } else { carpeta.join("PokeRivals.exe") };
    if !matches!(sacado, Ok(ref s) if s.success()) || !nuevo.is_file() {
        if !exe.is_file() {
            let _ = std::fs::rename(&viejo, &exe);
        }
        return Err("noSeSaco".into());
    }
    let _ = std::fs::remove_file(&zip);
    // Abre el nuevo cuando este proceso termine (el nuevo usa la misma carpeta save)
    let ruta = nuevo.to_string_lossy().replace('\'', "''");
    let dir = carpeta.to_string_lossy().replace('\'', "''");
    let orden = format!(
        "Wait-Process -Id {} -ErrorAction SilentlyContinue; Start-Process -FilePath '{}' -WorkingDirectory '{}'",
        std::process::id(),
        ruta,
        dir
    );
    Command::new(programa("WindowsPowerShell\\v1.0\\powershell.exe"))
        .args(["-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", &orden])
        .stdin(Stdio::null())
        .creation_flags(SIN_VENTANA)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}
