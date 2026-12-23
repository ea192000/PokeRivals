// Linux only: WebKitGTK comes without WebRTC in the distributions (Windows and Android use Chromium's), so the program
// carries its own (webrtc-rs) and rtc.js gives the page the part of RTCPeerConnection the game uses: data channels with
// text, and offer and answer with every candidate already in them. It is standard WebRTC: it connects with the other
// systems the same way. The page asks for what happened (rtc_events) and gets it in order.
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::atomic::{AtomicBool, AtomicU32, Ordering};
use std::sync::{Arc, Mutex, OnceLock, Weak};
use std::time::Duration;
use tokio::sync::Notify;
use webrtc::api::APIBuilder;
use webrtc::data_channel::data_channel_init::RTCDataChannelInit;
use webrtc::data_channel::data_channel_message::DataChannelMessage;
use webrtc::data_channel::RTCDataChannel;
use webrtc::ice_transport::ice_server::RTCIceServer;
use webrtc::peer_connection::configuration::RTCConfiguration;
use webrtc::peer_connection::peer_connection_state::RTCPeerConnectionState;
use webrtc::peer_connection::sdp::session_description::RTCSessionDescription;
use webrtc::peer_connection::RTCPeerConnection;

// As long as a browser waits for the candidates (network-client.js, JUNTAR_MS)
const GATHER: Duration = Duration::from_secs(4);

#[derive(Serialize, Clone)]
#[serde(tag = "t", rename_all = "lowercase")]
pub enum Event {
    State { state: String },
    Channel { ch: u32, label: String },
    Open { ch: u32 },
    Message { ch: u32, data: String },
    Close { ch: u32 },
}

struct Peer {
    pc: Arc<RTCPeerConnection>,
    channels: Mutex<HashMap<u32, Arc<RTCDataChannel>>>,
    events: Mutex<Vec<Event>>,
    notify: Notify,
    closed: AtomicBool,
}

impl Peer {
    fn push(&self, e: Event) {
        self.events.lock().unwrap().push(e);
        self.notify.notify_one();
    }
}

static NEXT: AtomicU32 = AtomicU32::new(0);

fn peers() -> &'static Mutex<HashMap<u32, Arc<Peer>>> {
    static PEERS: OnceLock<Mutex<HashMap<u32, Arc<Peer>>>> = OnceLock::new();
    PEERS.get_or_init(|| Mutex::new(HashMap::new()))
}

fn peer(id: u32) -> Result<Arc<Peer>, String> {
    peers().lock().unwrap().get(&id).cloned().ok_or_else(|| "closed".to_string())
}

fn channel(id: u32, ch: u32) -> Result<Arc<RTCDataChannel>, String> {
    peer(id)?.channels.lock().unwrap().get(&ch).cloned().ok_or_else(|| "closed".to_string())
}

fn text(e: impl std::fmt::Display) -> String {
    e.to_string()
}

// What a channel does reaches the page (the handlers hold the peer weakly: closing it frees everything)
fn watch(peer: &Weak<Peer>, ch: u32, dc: &Arc<RTCDataChannel>) {
    let w = peer.clone();
    dc.on_open(Box::new(move || {
        if let Some(p) = w.upgrade() {
            p.push(Event::Open { ch });
        }
        Box::pin(async {})
    }));
    let w = peer.clone();
    dc.on_message(Box::new(move |m: DataChannelMessage| {
        if let Some(p) = w.upgrade() {
            p.push(Event::Message { ch, data: String::from_utf8_lossy(&m.data).into_owned() });
        }
        Box::pin(async {})
    }));
    let w = peer.clone();
    dc.on_close(Box::new(move || {
        if let Some(p) = w.upgrade() {
            p.push(Event::Close { ch });
        }
        Box::pin(async {})
    }));
}

// A STUN or TURN server as the page gives it: urls is one address or several
#[derive(Deserialize)]
pub struct Ice {
    urls: Vec<String>,
    username: Option<String>,
    credential: Option<String>,
}

#[tauri::command]
pub async fn rtc_new(ice: Vec<Ice>) -> Result<u32, String> {
    // The secure connection's encryption: two are in the program (ureq's and WebRTC's) and rustls does not choose
    // alone (it stops the program); already chosen the second time
    let _ = rustls::crypto::aws_lc_rs::default_provider().install_default();
    let api = APIBuilder::new().build();
    let config = RTCConfiguration {
        ice_servers: ice
            .into_iter()
            .map(|i| RTCIceServer {
                urls: i.urls,
                username: i.username.unwrap_or_default(),
                credential: i.credential.unwrap_or_default(),
            })
            .collect(),
        ..Default::default()
    };
    let pc = Arc::new(api.new_peer_connection(config).await.map_err(text)?);
    let id = NEXT.fetch_add(1, Ordering::SeqCst) + 1;
    let peer = Arc::new(Peer {
        pc: pc.clone(),
        channels: Mutex::new(HashMap::new()),
        events: Mutex::new(Vec::new()),
        notify: Notify::new(),
        closed: AtomicBool::new(false),
    });
    let w = Arc::downgrade(&peer);
    pc.on_peer_connection_state_change(Box::new(move |s: RTCPeerConnectionState| {
        if let Some(p) = w.upgrade() {
            p.push(Event::State { state: s.to_string() });
        }
        Box::pin(async {})
    }));
    // A channel opened by the other side: the page learns of it before anything it does
    let w = Arc::downgrade(&peer);
    pc.on_data_channel(Box::new(move |dc: Arc<RTCDataChannel>| {
        if let Some(p) = w.upgrade() {
            let ch = NEXT.fetch_add(1, Ordering::SeqCst) + 1;
            p.channels.lock().unwrap().insert(ch, dc.clone());
            p.push(Event::Channel { ch, label: dc.label().to_string() });
            watch(&w, ch, &dc);
        }
        Box::pin(async {})
    }));
    peers().lock().unwrap().insert(id, peer);
    Ok(id)
}

#[tauri::command]
pub async fn rtc_channel(id: u32, label: String, ordered: bool) -> Result<u32, String> {
    let p = peer(id)?;
    let init = RTCDataChannelInit { ordered: Some(ordered), ..Default::default() };
    let dc = p.pc.create_data_channel(&label, Some(init)).await.map_err(text)?;
    let ch = NEXT.fetch_add(1, Ordering::SeqCst) + 1;
    p.channels.lock().unwrap().insert(ch, dc.clone());
    watch(&Arc::downgrade(&p), ch, &dc);
    Ok(ch)
}

// Sets the description and waits for the candidates: the SDP that comes back already has them
async fn set_local(pc: &RTCPeerConnection, desc: RTCSessionDescription) -> Result<String, String> {
    let mut gathered = pc.gathering_complete_promise().await;
    pc.set_local_description(desc).await.map_err(text)?;
    let _ = tokio::time::timeout(GATHER, gathered.recv()).await;
    Ok(pc.local_description().await.map(|d| d.sdp).unwrap_or_default())
}

#[tauri::command]
pub async fn rtc_offer(id: u32) -> Result<String, String> {
    let p = peer(id)?;
    let offer = p.pc.create_offer(None).await.map_err(text)?;
    set_local(&p.pc, offer).await
}

#[tauri::command]
pub async fn rtc_answer(id: u32) -> Result<String, String> {
    let p = peer(id)?;
    let answer = p.pc.create_answer(None).await.map_err(text)?;
    set_local(&p.pc, answer).await
}

#[tauri::command]
pub async fn rtc_remote(id: u32, kind: String, sdp: String) -> Result<(), String> {
    let p = peer(id)?;
    let desc = if kind == "offer" { RTCSessionDescription::offer(sdp) } else { RTCSessionDescription::answer(sdp) };
    p.pc.set_remote_description(desc.map_err(text)?).await.map_err(text)
}

#[tauri::command]
pub async fn rtc_send(id: u32, ch: u32, data: String) -> Result<(), String> {
    channel(id, ch)?.send_text(data).await.map(|_| ()).map_err(text)
}

#[tauri::command]
pub async fn rtc_close_channel(id: u32, ch: u32) -> Result<(), String> {
    channel(id, ch)?.close().await.map_err(text)
}

#[tauri::command]
pub async fn rtc_close(id: u32) -> Result<(), String> {
    let Some(p) = peers().lock().unwrap().remove(&id) else { return Ok(()) };
    p.closed.store(true, Ordering::SeqCst);
    p.notify.notify_one();
    p.pc.close().await.map_err(text)
}

// What happened since the last time, in order; waits until something does. None once closed.
#[tauri::command]
pub async fn rtc_events(id: u32) -> Result<Option<Vec<Event>>, String> {
    let Ok(p) = peer(id) else { return Ok(None) };
    loop {
        let list: Vec<Event> = std::mem::take(&mut *p.events.lock().unwrap());
        if !list.is_empty() {
            return Ok(Some(list));
        }
        if p.closed.load(Ordering::SeqCst) {
            return Ok(None);
        }
        p.notify.notified().await;
    }
}
