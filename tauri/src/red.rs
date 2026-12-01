// Relé del VS en red dentro del exe (lo mismo que hace el relé de serve.py): abre un puerto TCP con un
// WebSocket mínimo y pasa mensajes entre el anfitrión y los que se unen. No simula nada: el
// combate lo corre el juego en cada PC. Solo biblioteca estándar (+ serde_json ya incluido).
//   ws://IP:puerto/host   -> el anfitrión (uno solo)
//   ws://IP:puerto/guest  -> el que se une (hasta 3)
// Lo que manda el anfitrión sin "para" va a todos; con "para": id, solo a ese.
// Lo que manda un invitado va al anfitrión con "de": id.
use serde_json::{json, Value};
use std::collections::HashMap;
use std::io::{ErrorKind, Read, Write};
use std::net::{IpAddr, Ipv4Addr, Shutdown, SocketAddr, TcpListener, TcpStream, ToSocketAddrs, UdpSocket};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::Duration;

const MAX_INVITADOS: usize = 3;
const MAX_MENSAJE: u64 = 1 << 20;
const GUID: &str = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

// ---- SHA-1 y base64 (solo para el saludo del WebSocket) -----------------------------------

fn sha1(datos: &[u8]) -> [u8; 20] {
    let mut h: [u32; 5] = [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0];
    let mut m = datos.to_vec();
    let bits = (datos.len() as u64) * 8;
    m.push(0x80);
    while m.len() % 64 != 56 {
        m.push(0);
    }
    m.extend_from_slice(&bits.to_be_bytes());
    for bloque in m.chunks(64) {
        let mut w = [0u32; 80];
        for i in 0..16 {
            w[i] = u32::from_be_bytes([bloque[4 * i], bloque[4 * i + 1], bloque[4 * i + 2], bloque[4 * i + 3]]);
        }
        for i in 16..80 {
            w[i] = (w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]).rotate_left(1);
        }
        let (mut a, mut b, mut c, mut d, mut e) = (h[0], h[1], h[2], h[3], h[4]);
        for (i, wi) in w.iter().enumerate() {
            let (f, k) = match i {
                0..=19 => ((b & c) | (!b & d), 0x5A827999u32),
                20..=39 => (b ^ c ^ d, 0x6ED9EBA1),
                40..=59 => ((b & c) | (b & d) | (c & d), 0x8F1BBCDC),
                _ => (b ^ c ^ d, 0xCA62C1D6),
            };
            let t = a
                .rotate_left(5)
                .wrapping_add(f)
                .wrapping_add(e)
                .wrapping_add(k)
                .wrapping_add(*wi);
            e = d;
            d = c;
            c = b.rotate_left(30);
            b = a;
            a = t;
        }
        h[0] = h[0].wrapping_add(a);
        h[1] = h[1].wrapping_add(b);
        h[2] = h[2].wrapping_add(c);
        h[3] = h[3].wrapping_add(d);
        h[4] = h[4].wrapping_add(e);
    }
    let mut salida = [0u8; 20];
    for (i, x) in h.iter().enumerate() {
        salida[4 * i..4 * i + 4].copy_from_slice(&x.to_be_bytes());
    }
    salida
}

fn base64(datos: &[u8]) -> String {
    const T: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut s = String::new();
    for trozo in datos.chunks(3) {
        let n = (trozo[0] as u32) << 16
            | (*trozo.get(1).unwrap_or(&0) as u32) << 8
            | (*trozo.get(2).unwrap_or(&0) as u32);
        s.push(T[(n >> 18) as usize & 63] as char);
        s.push(T[(n >> 12) as usize & 63] as char);
        s.push(if trozo.len() > 1 { T[(n >> 6) as usize & 63] as char } else { '=' });
        s.push(if trozo.len() > 2 { T[n as usize & 63] as char } else { '=' });
    }
    s
}

// ---- Cliente conectado --------------------------------------------------------------------

fn marco(op: u8, datos: &[u8]) -> Vec<u8> {
    let mut v = vec![0x80 | op];
    let n = datos.len();
    if n < 126 {
        v.push(n as u8);
    } else if n < 65536 {
        v.push(126);
        v.extend_from_slice(&(n as u16).to_be_bytes());
    } else {
        v.push(127);
        v.extend_from_slice(&(n as u64).to_be_bytes());
    }
    v.extend_from_slice(datos);
    v
}

#[derive(Clone)]
struct Cli {
    token: u64,
    flujo: Arc<Mutex<TcpStream>>,
}

impl Cli {
    fn escribir(&self, bytes: &[u8]) -> bool {
        match self.flujo.lock() {
            Ok(mut f) => f.write_all(bytes).is_ok(),
            Err(_) => false,
        }
    }

    fn enviar(&self, v: &Value) -> bool {
        self.escribir(&marco(0x1, v.to_string().as_bytes()))
    }

    fn cerrar(&self) {
        if let Ok(mut f) = self.flujo.lock() {
            let _ = f.write_all(&[0x88, 2, 0x03, 0xE8]);
            let _ = f.shutdown(Shutdown::Both);
        }
    }
}

// Siguiente mensaje de texto, o None si se cerró o vino algo inválido
fn leer_mensaje(lector: &mut TcpStream, yo: &Cli) -> Option<String> {
    let mut partes: Vec<u8> = Vec::new();
    loop {
        let mut cab = [0u8; 2];
        lector.read_exact(&mut cab).ok()?;
        let op = cab[0] & 0x0F;
        let enmascarado = cab[1] & 0x80 != 0;
        let mut n = (cab[1] & 0x7F) as u64;
        if n == 126 {
            let mut b = [0u8; 2];
            lector.read_exact(&mut b).ok()?;
            n = u16::from_be_bytes(b) as u64;
        } else if n == 127 {
            let mut b = [0u8; 8];
            lector.read_exact(&mut b).ok()?;
            n = u64::from_be_bytes(b);
        }
        if n > MAX_MENSAJE {
            return None;
        }
        let mut mascara = [0u8; 4];
        if enmascarado {
            lector.read_exact(&mut mascara).ok()?;
        }
        let mut datos = vec![0u8; n as usize];
        lector.read_exact(&mut datos).ok()?;
        if enmascarado {
            for (i, x) in datos.iter_mut().enumerate() {
                *x ^= mascara[i & 3];
            }
        }
        match op {
            0x8 => return None,
            0x9 => {
                let largo = datos.len().min(125);
                yo.escribir(&marco(0xA, &datos[..largo]));
                continue;
            }
            0xA => continue,
            _ => {}
        }
        partes.extend_from_slice(&datos);
        if partes.len() as u64 > MAX_MENSAJE {
            return None;
        }
        if cab[0] & 0x80 != 0 {
            return String::from_utf8(partes).ok();
        }
    }
}

// Cabecera HTTP del saludo: (ruta, clave del WebSocket)
fn leer_cabecera(flujo: &mut TcpStream) -> Option<(String, Option<String>)> {
    let mut buf: Vec<u8> = Vec::new();
    let mut uno = [0u8; 1];
    while !buf.ends_with(b"\r\n\r\n") {
        if buf.len() > 8192 {
            return None;
        }
        flujo.read_exact(&mut uno).ok()?;
        buf.push(uno[0]);
    }
    let texto = String::from_utf8_lossy(&buf).to_string();
    let mut lineas = texto.split("\r\n");
    let primera = lineas.next()?;
    let ruta = primera.split(' ').nth(1).unwrap_or("/").to_string();
    let mut clave = None;
    for l in lineas {
        if let Some((k, v)) = l.split_once(':') {
            if k.trim().eq_ignore_ascii_case("sec-websocket-key") {
                clave = Some(v.trim().to_string());
            }
        }
    }
    Some((ruta, clave))
}

// ---- IP de esta PC en la red local --------------------------------------------------------

fn ips_locales() -> Vec<String> {
    let mut v: Vec<Ipv4Addr> = Vec::new();
    let mut meter = |ip: Ipv4Addr| {
        if !ip.is_loopback() && !ip.is_link_local() && !ip.is_unspecified() && !v.contains(&ip) {
            v.push(ip);
        }
    };
    if let Ok(nombre) = std::env::var("COMPUTERNAME") {
        if let Ok(it) = (nombre.as_str(), 0u16).to_socket_addrs() {
            for a in it {
                if let IpAddr::V4(ip) = a.ip() {
                    meter(ip);
                }
            }
        }
    }
    // Sin mandar nada: connect en UDP solo elige la interfaz que usaría para salir hacia ese rango
    for destino in ["10.255.255.255:1", "172.31.255.255:1", "192.168.255.255:1"] {
        if let Ok(s) = UdpSocket::bind("0.0.0.0:0") {
            if s.connect(destino).is_ok() {
                if let Ok(SocketAddr::V4(a)) = s.local_addr() {
                    meter(*a.ip());
                }
            }
        }
    }
    v.sort();
    v.iter().map(|ip| ip.to_string()).collect()
}

// ---- Sala ---------------------------------------------------------------------------------

#[derive(Default)]
struct Sala {
    anfitrion: Option<Cli>,
    invitados: HashMap<String, Cli>,
}

pub struct Rele {
    parar: Arc<AtomicBool>,
    sala: Arc<Mutex<Sala>>,
    hilo: Option<JoinHandle<()>>,
}

impl Rele {
    // Abre el puerto. Err("ocupado") si ya hay otro programa usándolo.
    pub fn abrir(puerto: u16) -> Result<Rele, String> {
        let escucha = TcpListener::bind(("0.0.0.0", puerto)).map_err(|e| {
            if e.kind() == ErrorKind::AddrInUse {
                "ocupado".to_string()
            } else {
                format!("error: {e}")
            }
        })?;
        escucha.set_nonblocking(true).map_err(|e| format!("error: {e}"))?;
        let parar = Arc::new(AtomicBool::new(false));
        let sala = Arc::new(Mutex::new(Sala::default()));
        let contador = Arc::new(AtomicU64::new(1));
        let (p, s) = (parar.clone(), sala.clone());
        let hilo = thread::spawn(move || {
            while !p.load(Ordering::Relaxed) {
                match escucha.accept() {
                    Ok((flujo, _)) => {
                        let _ = flujo.set_nonblocking(false);
                        let (s, c) = (s.clone(), contador.clone());
                        thread::spawn(move || atender(flujo, s, puerto, c));
                    }
                    Err(e) if e.kind() == ErrorKind::WouldBlock => thread::sleep(Duration::from_millis(30)),
                    Err(_) => thread::sleep(Duration::from_millis(100)),
                }
            }
            // Al salir de aquí se suelta el puerto (escucha se destruye)
        });
        Ok(Rele { parar, sala, hilo: Some(hilo) })
    }

    // Cierra el puerto y corta a todos los conectados
    pub fn cerrar(mut self) {
        self.parar.store(true, Ordering::Relaxed);
        if let Some(h) = self.hilo.take() {
            let _ = h.join();
        }
        let todos: Vec<Cli> = match self.sala.lock() {
            Ok(s) => s.anfitrion.iter().cloned().chain(s.invitados.values().cloned()).collect(),
            Err(_) => Vec::new(),
        };
        for c in todos {
            c.cerrar();
        }
    }
}

fn atender(mut flujo: TcpStream, sala: Arc<Mutex<Sala>>, puerto: u16, contador: Arc<AtomicU64>) {
    let _ = flujo.set_nodelay(true);
    let _ = flujo.set_read_timeout(Some(Duration::from_secs(5)));
    let Some((ruta, clave)) = leer_cabecera(&mut flujo) else { return };
    let Some(clave) = clave else {
        let _ = flujo.write_all(b"HTTP/1.1 426 Upgrade Required\r\nContent-Length: 0\r\n\r\n");
        return;
    };
    let acepta = base64(&sha1(format!("{clave}{GUID}").as_bytes()));
    let respuesta = format!(
        "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: {acepta}\r\n\r\n"
    );
    if flujo.write_all(respuesta.as_bytes()).is_err() {
        return;
    }
    let _ = flujo.set_read_timeout(None);
    let _ = flujo.set_write_timeout(Some(Duration::from_secs(5)));
    let Ok(escritor) = flujo.try_clone() else { return };
    let cli = Cli { token: contador.fetch_add(1, Ordering::Relaxed), flujo: Arc::new(Mutex::new(escritor)) };
    let es_host = ruta.starts_with("/host");

    // Registrarse en la sala
    let ident: String;
    {
        let Ok(mut s) = sala.lock() else { return };
        if es_host {
            if s.anfitrion.is_some() {
                cli.enviar(&json!({"t": "rele", "error": "ocupado"}));
                cli.cerrar();
                return;
            }
            s.anfitrion = Some(cli.clone());
            ident = "host".to_string();
            cli.enviar(&json!({"t": "rele", "rol": "host", "id": "host", "ips": ips_locales(), "puerto": puerto}));
        } else {
            let Some(anfitrion) = s.anfitrion.clone() else {
                cli.enviar(&json!({"t": "rele", "error": "sinAnfitrion"}));
                cli.cerrar();
                return;
            };
            let libre = (1..=MAX_INVITADOS)
                .map(|i| format!("g{i}"))
                .find(|k| !s.invitados.contains_key(k));
            let Some(id) = libre else {
                cli.enviar(&json!({"t": "rele", "error": "llena"}));
                cli.cerrar();
                return;
            };
            s.invitados.insert(id.clone(), cli.clone());
            cli.enviar(&json!({"t": "rele", "rol": "guest", "id": id}));
            anfitrion.enviar(&json!({"t": "entro", "id": id}));
            ident = id;
        }
    }

    // Pasar mensajes
    while let Some(texto) = leer_mensaje(&mut flujo, &cli) {
        let Ok(Value::Object(mut obj)) = serde_json::from_str::<Value>(&texto) else { continue };
        let Ok(s) = sala.lock() else { break };
        if es_host {
            // El anfitrión echa a un invitado: el relé le corta la conexión
            if obj.get("t").and_then(|v| v.as_str()) == Some("echar") {
                if let Some(g) = obj.get("id").and_then(|v| v.as_str()).and_then(|i| s.invitados.get(i)) {
                    g.cerrar();
                }
                continue;
            }
            let para = obj.remove("para").and_then(|v| v.as_str().map(String::from));
            let msg = Value::Object(obj);
            match para.as_ref().map(|p| s.invitados.get(p)) {
                // Addressed to a guest: only to them. If they already left, the message is dropped.
                Some(Some(d)) => {
                    d.enviar(&msg);
                }
                Some(None) => {}
                None => {
                    for d in s.invitados.values() {
                        d.enviar(&msg);
                    }
                }
            }
        } else if let Some(a) = &s.anfitrion {
            obj.insert("de".to_string(), json!(ident));
            a.enviar(&Value::Object(obj));
        }
    }

    // Se fue: avisar a los demás
    if let Ok(mut s) = sala.lock() {
        if es_host {
            if s.anfitrion.as_ref().map(|a| a.token) == Some(cli.token) {
                s.anfitrion = None;
                for (_, g) in s.invitados.drain() {
                    g.enviar(&json!({"t": "hostCayo"}));
                    g.cerrar();
                }
            }
        } else if s.invitados.get(&ident).map(|g| g.token) == Some(cli.token) {
            s.invitados.remove(&ident);
            if let Some(a) = &s.anfitrion {
                a.enviar(&json!({"t": "salio", "id": ident}));
            }
        }
    }
    cli.cerrar();
}

#[cfg(test)]
mod pruebas {
    use super::*;

    #[test]
    fn saludo_del_websocket() {
        // Ejemplo del RFC 6455
        let clave = "dGhlIHNhbXBsZSBub25jZQ==";
        let acepta = base64(&sha1(format!("{clave}{GUID}").as_bytes()));
        assert_eq!(acepta, "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=");
    }
}
