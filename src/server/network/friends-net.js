// FRIENDS: each profile has its own key pair (Schnorr, secp256k1). The public key is the profile's identity on the
// friends network; the USER CODE (ACCOUNT box, and the account's code everywhere) is its start, to give to a friend.
// The key is saved in the profile (localStorage is per profile) and never leaves the game. Loaded before index.js.
//
// The network: public Nostr relays (no account, no own server). Three kinds of event, all signed:
// - PROFILE (stored, replaceable): the code and the username, so a code can be looked up (tag "c").
// - PRESENCE (ephemeral, every 30 s): "I am here" with the username and the state; a friend counts as connected if
//   heard less than 90 s ago.
// - MESSAGE (ephemeral, to one person, tag "p"): chat, invitations and the WebRTC call, encrypted between the two
//   (ECDH + AES-GCM). Ephemeral: whoever is not connected does not get it.
import { schnorr, utils, getSharedSecret } from "../../js/vendor/noble-secp256k1.js";

const KEY = "pr.amigos.clave.v1";
const FRIENDS_KEY = "pr.amigos.lista.v1";
const BLOCKED_KEY = "pr.amigos.bloqueados.v1";
// Usernames heard (presence, messages, code lookups), so a name is shown and not the code, also before their
// presence arrives
const NAMES_KEY = "pr.amigos.nombres.v1";
const NAMES_MAX = 200;
// Crockford base32: no I, L, O, U, so a code read aloud or typed by hand is not mistaken
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const CODE_CHARS = 12;

const RELAYS = ["wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net", "wss://nostr.mom"];
const KIND_PROFILE = 30078;
const KIND_PRESENCE = 21078;
const KIND_MESSAGE = 21079;
const APP_TAG = "pokerivals-v1";
const HEARTBEAT_MS = 30000;
const ONLINE_MS = 90000;
const LOOKUP_MS = 6000;
// Events older or newer than this (s) are not trusted: a replayed message, or a clock far off
const SKEW_S = 300;

const toHex = b => Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
const fromHex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const utf8 = s => new TextEncoder().encode(s);
const b64 = b => btoa(String.fromCharCode(...b));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const now = () => Math.floor(Date.now() / 1000);
const isPub = p => typeof p === "string" && /^[0-9a-f]{64}$/.test(p);

// ---- Identity ---------------------------------------------------------------------------------------------

// The profile's secret key, created the first time
function secretKey() {
  let hex = localStorage.getItem(KEY);
  if (!/^[0-9a-f]{64}$/.test(hex || "")) {
    hex = toHex(utils.randomSecretKey());
    localStorage.setItem(KEY, hex);
  }
  return fromHex(hex);
}

// 12 base32 chars (60 bits) from the start of the public key, as XXXX-XXXX-XXXX. Anyone can check that a code
// belongs to a key; making a key with someone else's code takes about 2^60 tries
function codeOf(pubHex) {
  const bits = BigInt("0x" + pubHex.slice(0, 15));
  let s = "";
  for (let i = 11; i >= 0; i--) s += ALPHABET[Number((bits >> BigInt(i * 5)) & 31n)];
  return s.match(/.{4}/g).join("-");
}

// What a person typed, as a code: upper case, no spaces or dashes, the look-alike letters as Crockford reads them;
// null if it is not 12 valid chars
function normalizeCode(text) {
  const s = String(text || "").toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  if (s.length !== CODE_CHARS || [...s].some(c => !ALPHABET.includes(c))) return null;
  return s.match(/.{4}/g).join("-");
}

// The active profile's identity (one profile per page: changing profile reloads it)
let cache = null;
function identity() {
  const sk = secretKey();
  const skHex = toHex(sk);
  if (cache?.skHex === skHex) return cache.id;
  const pub = toHex(schnorr.getPublicKey(sk));
  const id = { pub, code: codeOf(pub) };
  cache = { skHex, id, sk };
  return id;
}

// ---- Saved lists (per profile) ----------------------------------------------------------------------------

function readList(key) {
  try {
    const a = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(a) ? a.filter(x => x && isPub(x.pub)) : [];
  } catch (e) {
    return [];
  }
}
function writeList(key, list) {
  localStorage.setItem(key, JSON.stringify(list.map(x => ({ pub: x.pub, apodo: String(x.apodo || "").slice(0, 24) }))));
}

// ---- Events -----------------------------------------------------------------------------------------------

async function sha256Hex(text) {
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", utf8(text))));
}

async function makeEvent(kind, tags, content) {
  identity();
  const ev = { pubkey: cache.id.pub, created_at: now(), kind, tags, content };
  ev.id = await sha256Hex(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content]));
  ev.sig = toHex(await schnorr.signAsync(fromHex(ev.id), cache.sk));
  return ev;
}

async function validEvent(ev) {
  try {
    if (!ev || !isPub(ev.pubkey) || typeof ev.content !== "string" || !Array.isArray(ev.tags)) return false;
    const id = await sha256Hex(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content]));
    if (id !== ev.id) return false;
    return await schnorr.verifyAsync(fromHex(ev.sig), fromHex(ev.id), fromHex(ev.pubkey));
  } catch (e) {
    return false;
  }
}

// AES-GCM key shared with another public key (ECDH: the same on both sides)
const sharedKeys = new Map();
async function sharedKey(pub) {
  if (sharedKeys.has(pub)) return sharedKeys.get(pub);
  identity();
  const x = getSharedSecret(cache.sk, fromHex("02" + pub)).slice(1);
  const raw = await crypto.subtle.digest("SHA-256", new Uint8Array([...utf8(APP_TAG), ...x]));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
  sharedKeys.set(pub, key);
  return key;
}
async function encrypt(pub, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await sharedKey(pub), utf8(JSON.stringify(obj)));
  return b64(iv) + "?" + b64(new Uint8Array(ct));
}
async function decrypt(pub, text) {
  const [iv, ct] = String(text).split("?");
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await sharedKey(pub), unb64(ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

// ---- Relays -----------------------------------------------------------------------------------------------

// One relay: reconnects by itself and sends again the open subscriptions
class Relay {
  constructor(url, net) {
    this.url = url;
    this.net = net;
    this.ws = null;
    this.open = false;
    this.wait = 2000;
    this.queue = [];
    this.connect();
  }
  connect() {
    const WS = window.__PR_WS_REAL || window.WebSocket;
    let ws;
    try { ws = new WS(this.url); } catch (e) { return this.retry(); }
    this.ws = ws;
    ws.onopen = () => {
      this.open = true;
      this.wait = 2000;
      for (const [id, filters] of this.net.subs) this.send(["REQ", id, ...filters]);
      const q = this.queue;
      this.queue = [];
      q.forEach(m => this.send(m));
      this.net.emit({ t: "relays" });
    };
    ws.onmessage = e => {
      let m;
      try { m = JSON.parse(e.data); } catch (err) { return; }
      if (Array.isArray(m)) this.net.fromRelay(this, m);
    };
    ws.onclose = () => {
      const was = this.open;
      this.open = false;
      this.ws = null;
      if (was) this.net.emit({ t: "relays" });
      this.retry();
    };
    ws.onerror = () => { /* onclose follows */ };
  }
  retry() {
    setTimeout(() => this.connect(), this.wait);
    this.wait = Math.min(this.wait * 2, 60000);
  }
  send(m) {
    if (this.open && this.ws) {
      try { this.ws.send(JSON.stringify(m)); return; } catch (e) { /* queued */ }
    }
    if (m[0] === "EVENT" && this.queue.length < 20) this.queue.push(m);
  }
}

// ---- The network ------------------------------------------------------------------------------------------

const net = {
  started: false,
  relays: [],
  subs: new Map(),
  listeners: new Set(),
  seen: new Set(),
  presence: new Map(),
  lookups: new Map(),
  watched: new Set(),
  opts: null,
  lastProfile: "",
  lastPing: new Map(),
  answerAt: 0,

  emit(e) {
    this.listeners.forEach(f => { try { f(e); } catch (err) { console.error(err); } });
  },
  publish(ev) {
    this.relays.forEach(r => r.send(["EVENT", ev]));
  },
  subscribe(id, filters) {
    this.subs.set(id, filters);
    this.relays.forEach(r => r.open && r.send(["REQ", id, ...filters]));
  },
  unsubscribe(id) {
    if (!this.subs.delete(id)) return;
    this.relays.forEach(r => r.open && r.send(["CLOSE", id]));
  },

  async fromRelay(relay, m) {
    if (m[0] === "EOSE") {
      const l = this.lookups.get(m[1]);
      if (l && ++l.eose >= this.relays.filter(r => r.open).length) l.finish();
      return;
    }
    if (m[0] !== "EVENT" || !m[2]) return;
    const ev = m[2];
    if (this.seen.has(ev.id)) return;
    this.seen.add(ev.id);
    if (this.seen.size > 2000) this.seen = new Set([...this.seen].slice(-1000));
    if (!(await validEvent(ev))) return;
    const me = identity().pub;
    if (ev.kind === KIND_PROFILE) {
      const l = this.lookups.get(m[1]);
      if (l) l.found(ev);
      return;
    }
    if (ev.pubkey === me || isBlocked(ev.pubkey)) return;
    if (Math.abs(now() - ev.created_at) > SKEW_S) return;
    if (ev.kind === KIND_PRESENCE) return this.onPresence(ev);
    if (ev.kind === KIND_MESSAGE && ev.tags.some(t => t[0] === "p" && t[1] === me)) return this.onMessage(ev);
  },

  onPresence(ev) {
    let c;
    try { c = JSON.parse(ev.content); } catch (e) { return; }
    const old = this.presence.get(ev.pubkey);
    if (old && old.at > ev.created_at) return;
    this.presence.set(ev.pubkey, {
      at: ev.created_at,
      heard: Date.now(),
      apodo: String(c.apodo || "").slice(0, 24),
      estado: c.estado === "off" ? "off" : String(c.estado || "libre"),
    });
    updateName(ev.pubkey, c.apodo);
    this.emit({ t: "presence", pub: ev.pubkey });
  },

  async onMessage(ev) {
    let data;
    try { data = await decrypt(ev.pubkey, ev.content); } catch (e) { return; }
    if (!data || typeof data !== "object") return;
    // Whoever writes is connected: no need to wait for the presence
    const p = this.presence.get(ev.pubkey);
    if (data.apodo) updateName(ev.pubkey, data.apodo);
    if (!p || p.estado === "off" || Date.now() - p.heard > ONLINE_MS || p.estado !== data.estado) {
      this.presence.set(ev.pubkey, { at: ev.created_at, heard: Date.now(), apodo: String(data.apodo || p?.apodo || "").slice(0, 24), estado: String(data.estado || "libre") });
      this.emit({ t: "presence", pub: ev.pubkey });
    }
    this.watch(ev.pubkey);
    if (data.t === "ping") return this.answerPing();
    this.emit({ t: "message", from: ev.pubkey, data, apodo: data.apodo || nameOf(ev.pubkey) });
  },

  // Someone asks if I am here: I send the presence (at most once every 5 s)
  answerPing() {
    if (Date.now() - this.answerAt < 5000) return;
    this.answerAt = Date.now();
    this.beat();
  },

  // Presence of friends, open chats and whoever wrote: one subscription with all of them
  watch(pub) {
    if (!isPub(pub) || this.watched.has(pub)) return;
    this.watched.add(pub);
    this.resubscribePresence();
  },
  resubscribePresence() {
    friendsList().forEach(f => this.watched.add(f.pub));
    const authors = [...this.watched];
    if (authors.length) this.subscribe("pres", [{ kinds: [KIND_PRESENCE], authors, since: now() - 120 }]);
  },

  async beat() {
    if (!this.started) return;
    const apodo = this.opts.apodo();
    const estado = this.opts.estado();
    this.publish(await makeEvent(KIND_PRESENCE, [["t", APP_TAG]], JSON.stringify({ apodo, estado })));
    // The PROFILE (code lookup) again when the name changes, and once per session
    if (this.lastProfile !== apodo) {
      this.lastProfile = apodo;
      const code = identity().code.replace(/-/g, "");
      this.publish(await makeEvent(KIND_PROFILE, [["d", APP_TAG], ["c", code]], JSON.stringify({ apodo })));
    }
  },

  // Asks a friend to send the presence now (instead of waiting up to 30 s)
  async ping(pub) {
    const t = this.lastPing.get(pub) || 0;
    if (Date.now() - t < 20000) return;
    this.lastPing.set(pub, Date.now());
    try { await send(pub, { t: "ping" }); } catch (e) { /* the presence will come */ }
  },
};

function friendsList() { return readList(FRIENDS_KEY); }
function blockedList() { return readList(BLOCKED_KEY); }
function isBlocked(pub) { return blockedList().some(b => b.pub === pub); }
function isFriend(pub) { return friendsList().some(f => f.pub === pub); }

function readNames() {
  try {
    const o = JSON.parse(localStorage.getItem(NAMES_KEY) || "{}");
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
}

// The name last heard, saved (the friend may have changed it)
function updateName(pub, apodo) {
  apodo = String(apodo || "").slice(0, 24);
  if (!apodo || !isPub(pub)) return;
  const names = readNames();
  if (names[pub] !== apodo) {
    delete names[pub];
    names[pub] = apodo;
    const keys = Object.keys(names);
    keys.slice(0, Math.max(0, keys.length - NAMES_MAX)).forEach(k => delete names[k]);
    try { localStorage.setItem(NAMES_KEY, JSON.stringify(names)); } catch (e) { /* unsaved */ }
  }
  const l = friendsList();
  const f = l.find(x => x.pub === pub);
  if (f && f.apodo !== apodo) { f.apodo = apodo; writeList(FRIENDS_KEY, l); net.emit({ t: "friends" }); }
}
function nameOf(pub) {
  return net.presence.get(pub)?.apodo || friendsList().find(f => f.pub === pub)?.apodo || readNames()[pub] || blockedList().find(b => b.pub === pub)?.apodo || codeOf(pub);
}

// ---- Public API -------------------------------------------------------------------------------------------

// Called once the profile is open (local-server.js, when the account is ready). apodo() and estado() are read on each
// presence: estado is "libre", "sala" or "combate"
function start(opts) {
  if (net.started) return;
  net.started = true;
  net.opts = opts;
  const me = identity().pub;
  net.relays = RELAYS.map(u => new Relay(u, net));
  net.subscribe("msg", [{ kinds: [KIND_MESSAGE], "#p": [me], since: now() - 30 }]);
  net.resubscribePresence();
  net.beat();
  setInterval(() => net.beat(), HEARTBEAT_MS);
  // Friends already connected answer the ping at once
  setTimeout(() => friendsList().forEach(f => net.ping(f.pub)), 1500);
  window.addEventListener("pagehide", () => {
    makeEvent(KIND_PRESENCE, [["t", APP_TAG]], JSON.stringify({ apodo: opts.apodo(), estado: "off" })).then(ev => net.publish(ev));
  });
}

function status(pub) {
  const p = net.presence.get(pub);
  const online = !!p && p.estado !== "off" && Date.now() - p.heard < ONLINE_MS;
  return { online, estado: online ? p.estado : "off", apodo: nameOf(pub) };
}

// Looks a code up on the relays: the public key whose start is that code (checked here, a relay cannot lie)
function lookup(code) {
  return new Promise(resolve => {
    const id = "look" + Math.random().toString(36).slice(2, 8);
    const plain = code.replace(/-/g, "");
    let best = null, done = false;
    const l = {
      eose: 0,
      found(ev) {
        if (codeOf(ev.pubkey) !== code) return;
        if (!best || ev.created_at > best.created_at) best = ev;
      },
      finish() {
        if (done) return;
        done = true;
        net.lookups.delete(id);
        net.unsubscribe(id);
        if (!best) return resolve(null);
        let apodo = "";
        try { apodo = String(JSON.parse(best.content).apodo || ""); } catch (e) { /* no name */ }
        updateName(best.pubkey, apodo);
        resolve({ pub: best.pubkey, apodo: apodo.slice(0, 24) });
      },
    };
    net.lookups.set(id, l);
    net.subscribe(id, [{ kinds: [KIND_PROFILE], "#c": [plain], limit: 5 }]);
    setTimeout(() => l.finish(), LOOKUP_MS);
  });
}

// Adds a friend by code (only to MY list). Result: { ok, friend } or { error: "invalido" | "propio" | "yaEsta" |
// "noEncontrado" }
async function add(text) {
  const code = normalizeCode(text);
  if (!code) return { error: "invalido" };
  if (code === identity().code) return { error: "propio" };
  const known = friendsList().find(f => codeOf(f.pub) === code);
  if (known) return { error: "yaEsta", friend: known };
  const r = await lookup(code);
  if (!r) return { error: "noEncontrado" };
  return { ok: true, friend: addPub(r.pub, r.apodo) };
}
// Adds a known public key (ADD TO FRIENDS in the chat of someone who wrote)
function addPub(pub, apodo) {
  const l = friendsList();
  let f = l.find(x => x.pub === pub);
  if (!f) { f = { pub, apodo: apodo || nameOf(pub) }; l.push(f); writeList(FRIENDS_KEY, l); }
  unblock(pub);
  net.watch(pub);
  net.ping(pub);
  net.emit({ t: "friends" });
  return f;
}
function remove(pub) {
  writeList(FRIENDS_KEY, friendsList().filter(f => f.pub !== pub));
  net.emit({ t: "friends" });
}
function block(pub) {
  const apodo = nameOf(pub);
  remove(pub);
  const l = blockedList();
  if (!l.some(b => b.pub === pub)) { l.push({ pub, apodo }); writeList(BLOCKED_KEY, l); }
  net.emit({ t: "friends" });
}
function unblock(pub) {
  const l = blockedList();
  if (!l.some(b => b.pub === pub)) return;
  writeList(BLOCKED_KEY, l.filter(b => b.pub !== pub));
  net.emit({ t: "friends" });
}

// Sends an encrypted message (chat, invitation, call). My name and state go with it
async function send(pub, data) {
  if (!net.started || !isPub(pub)) throw new Error("sin red");
  const body = Object.assign({}, data, { apodo: net.opts.apodo(), estado: net.opts.estado() });
  net.publish(await makeEvent(KIND_MESSAGE, [["p", pub]], await encrypt(pub, body)));
}

// The public key of a code already heard (friends, blocked, names, presence), or null
function pubForCode(text) {
  const code = normalizeCode(text);
  if (!code) return null;
  const pubs = [...friendsList().map(f => f.pub), ...blockedList().map(b => b.pub), ...Object.keys(readNames()), ...net.presence.keys()];
  return pubs.find(p => codeOf(p) === code) || null;
}
// The same, asking the relays if it was never heard: { pub, apodo } or null
async function findCode(text) {
  const code = normalizeCode(text);
  if (!code) return null;
  const known = pubForCode(code);
  if (known) return { pub: known, apodo: nameOf(known) };
  return net.started ? lookup(code) : null;
}

function on(f) {
  net.listeners.add(f);
  return () => net.listeners.delete(f);
}

window.__PR_AMIGOS = {
  identity, codeOf, normalizeCode, start, status, add, addPub, remove, block, unblock, send, on,
  watch: pub => net.watch(pub),
  ping: pub => net.ping(pub),
  friends: () => friendsList().map(f => Object.assign({ code: codeOf(f.pub) }, f, status(f.pub), { apodo: f.apodo || nameOf(f.pub) })),
  blocked: () => blockedList().map(b => Object.assign({ code: codeOf(b.pub) }, b)),
  isFriend, isBlocked, nameOf, pubForCode, findCode,
  started: () => net.started,
  connected: () => net.relays.filter(r => r.open).length,
  beat: () => net.beat(),
};
