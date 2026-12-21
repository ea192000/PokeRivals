// Network battle connection (used by online-screen.js): a WebSocket to the host's
// port (the Python relay in tests, the Tauri exe afterwards), or WebRTC with a friend (conectarAmigos, below).
// Sends and receives JSON.
//   window.__PR_RED.conectar({ rol: "host" | "guest", ip, puerto, alMensaje, alAbrir, alCerrar })
//   -> { enviar(obj), cerrar(), abierto(), oyentes(alMensaje, alCerrar), mantener(alCaer), reconectar() }
// alCerrar(motivo): "sinConexion" (never opened), "puertoOcupado" (the exe could not open the
// port) or "cerrado" (it was cut or the other side closed it).
//
// mantener(alCaer) (a guest in a network battle): an unexpected close no longer ends the connection; it calls
// alCaer() and keeps trying to connect again, once a second, until cerrar(). The battle decides when to give up.
//
// In the exe (desktop.js defines window.__PR_RELE) the relay is inside the program: the
// host opens it before connecting and closes it when its connection ends.
(function () {
  "use strict";

  var ESPERA_MS = 5000;
  var REINTENTO_MS = 1000;

  function conectar(op) {
    var url = "ws://" + op.ip + ":" + op.puerto + "/" + (op.rol === "host" ? "host" : "guest");
    var rele = op.rol === "host" && window.__PR_RELE ? window.__PR_RELE : null;
    var ws = null;
    var abierto = false;
    var terminado = false;
    var reloj = null;
    var alCaer = null;      // set by mantener(): reconnect instead of ending
    var reintento = null;

    var soltarRele = function () {
      if (rele) { try { rele.cerrar(); } catch (e) { /* already closed */ } }
    };

    var terminar = function (motivo) {
      if (terminado) return;
      terminado = true;
      clearTimeout(reloj);
      clearTimeout(reintento);
      try { if (ws) ws.close(); } catch (e) { /* already closed */ }
      soltarRele();
      if (op.alCerrar) op.alCerrar(motivo);
    };

    // Kept connection: try again in a moment (the old socket is already closed)
    var otraVez = function () {
      if (terminado) return;
      clearTimeout(reintento);
      reintento = setTimeout(iniciar, REINTENTO_MS);
    };

    var iniciar = function () {
      if (terminado) return;
      var este;
      try {
        // The real WebSocket is used: the game's own is blocked outward in local mode
        var WS = window.__PR_WS_REAL || window.WebSocket;
        este = ws = new WS(url);
      } catch (e) {
        if (alCaer) { otraVez(); return; }
        setTimeout(function () { terminar("sinConexion"); }, 0);
        return;
      }
      if (!alCaer) reloj = setTimeout(function () { if (!abierto) terminar("sinConexion"); }, ESPERA_MS);
      este.onopen = function () {
        if (ws !== este) return;
        abierto = true;
        clearTimeout(reloj);
        if (op.alAbrir) op.alAbrir();
      };
      este.onmessage = function (e) {
        if (ws !== este) return;
        var msg = null;
        try { msg = JSON.parse(e.data); } catch (err) { return; }
        if (msg && msg.t === "rele" && op.alRele) op.alRele(msg);
        if (msg && typeof msg === "object" && op.alMensaje) op.alMensaje(msg);
      };
      este.onerror = function () { /* closing notifies */ };
      este.onclose = function () {
        if (ws !== este || terminado) return;
        if (alCaer && abierto) { try { alCaer(); } catch (e) { /* the battle's problem */ } }
        if (alCaer) { otraVez(); return; }
        terminar(abierto ? "cerrado" : "sinConexion");
      };
    };

    if (rele) {
      rele.abrir(Number(op.puerto)).then(function () {
        if (terminado) { soltarRele(); return; } // they closed the screen while the port was opening
        iniciar();
      }, function (err) {
        terminar(String(err).indexOf("ocupado") >= 0 ? "puertoOcupado" : "sinConexion");
      });
    } else {
      iniciar();
    }

    return {
      enviar: function (obj) {
        if (!ws || ws.readyState !== 1) return false;
        ws.send(JSON.stringify(obj));
        return true;
      },
      cerrar: function () {
        if (terminado) return;
        terminado = true;
        clearTimeout(reloj);
        clearTimeout(reintento);
        try { if (ws) ws.close(); } catch (e) { /* already closed */ }
        soltarRele();
      },
      abierto: function () { return abierto && !terminado; },
      // Hand the connection over to another screen (from the room to the battle): other listeners
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
      // Keep the connection alive through drops (only a guest: the host's relay is on its own PC)
      mantener: function (caer) { if (op.rol !== "host") alCaer = caer; },
      // A connection that went silent: drop it and connect again (only once kept)
      // (a silent socket can take long to report its close: it is left behind at once)
      reconectar: function () {
        if (!alCaer || terminado || !ws || ws.readyState !== 1) return;
        var viejo = ws;
        ws = null;
        try { viejo.close(); } catch (e) { /* already closed */ }
        try { alCaer(); } catch (e) { /* the battle's problem */ }
        otraVez();
      },
    };
  }

  // ---- Friends: WebRTC (friends-net.js carries the call) ---------------------------------------------------
  // The same interface as conectar, with the relay's messages, so the room and the battle do not change:
  //   conectarAmigos({ rol: "host" | "guest", amigo: (guest) the host's public key, alMensaje, alAbrir, alCerrar })
  // Host: the relay lives in this page (up to 3 guests, ids g1..g3). Guest: one data channel to the host.
  // The call (offer / answer, the whole SDP once gathered) goes encrypted between the two: {t:"rtc", tipo, n, ...}.
  var ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
  var LLAMADA_MS = 15000;
  var JUNTAR_MS = 4000;
  var INVITADOS_MAX = 3;
  var salaAmigos = null; // the friends room this page hosts (only one)

  // Resolves once ICE gathering is over (or after JUNTAR_MS: what was gathered is enough)
  function juntado(pc) {
    return new Promise(function (ok) {
      if (pc.iceGatheringState === "complete") { ok(); return; }
      var hecho = false;
      var fin = function () { if (hecho) return; hecho = true; ok(); };
      pc.addEventListener("icegatheringstatechange", function () { if (pc.iceGatheringState === "complete") fin(); });
      setTimeout(fin, JUNTAR_MS);
    });
  }

  function amigosRed() { return window.__PR_AMIGOS && window.__PR_AMIGOS.started() ? window.__PR_AMIGOS : null; }

  // Host: answers the calls of whoever wants in (ids a1..a3, apart from the relay's g1..g3).
  // op.unido: part of a room with the local relay too (alojar): no "rele" of its own; op.lan(): the relay's
  // { ips, puerto }, sent to each friend so they can come in through the local network next time
  function alojarAmigos(op) {
    var A = amigosRed();
    var abierto = false;
    var terminado = false;
    var pares = {}; // id -> { pub, pc, dc }
    var quitarOyente = null;

    var entregar = function (m) { if (!terminado && op.alMensaje) op.alMensaje(m); };
    var mandar = function (p, obj) { try { if (p.dc && p.dc.readyState === "open") p.dc.send(JSON.stringify(obj)); } catch (e) { /* closing */ } };
    var soltar = function (id, avisar) {
      var p = pares[id];
      if (!p) return;
      delete pares[id];
      try { p.dc && p.dc.close(); } catch (e) { /* closed */ }
      try { p.pc.close(); } catch (e) { /* closed */ }
      if (avisar && p.dentro) entregar({ t: "salio", id: id });
    };
    var libre = function () {
      for (var i = 1; i <= INVITADOS_MAX; i++) if (!pares["a" + i]) return "a" + i;
      return null;
    };

    var atender = function (de, d) {
      if (terminado) return;
      var id = libre();
      if (!id) { A.send(de, { t: "rtc", tipo: "error", error: "llena", n: d.n }).catch(function () {}); return; }
      var pc = new RTCPeerConnection({ iceServers: ICE });
      var p = pares[id] = { pub: de, pc: pc, dc: null, dentro: false };
      pc.ondatachannel = function (e) {
        p.dc = e.channel;
        p.dc.onopen = function () {
          if (pares[id] !== p) return;
          p.dentro = true;
          mandar(p, { t: "rele", rol: "guest", id: id, lan: op.lan ? op.lan() : null });
          entregar({ t: "entro", id: id });
        };
        p.dc.onmessage = function (ev) {
          if (pares[id] !== p) return;
          var m = null;
          try { m = JSON.parse(ev.data); } catch (err) { return; }
          if (!m || typeof m !== "object") return;
          m.de = id;
          entregar(m);
        };
        p.dc.onclose = function () { if (pares[id] === p) soltar(id, true); };
      };
      pc.onconnectionstatechange = function () {
        if ((pc.connectionState === "failed" || pc.connectionState === "closed") && pares[id] === p) soltar(id, true);
      };
      pc.setRemoteDescription({ type: "offer", sdp: String(d.sdp) })
        .then(function () { return pc.createAnswer(); })
        .then(function (r) { return pc.setLocalDescription(r); })
        .then(function () { return juntado(pc); })
        .then(function () {
          if (pares[id] !== p) return;
          return A.send(de, { t: "rtc", tipo: "respuesta", sdp: pc.localDescription.sdp, n: d.n });
        })
        .catch(function () { soltar(id, false); });
      // Never connected: the place is freed
      setTimeout(function () { if (pares[id] === p && !p.dentro) soltar(id, false); }, LLAMADA_MS);
    };

    var terminar = function (motivo) {
      if (terminado) return;
      cerrar();
      if (op.alCerrar) op.alCerrar(motivo);
    };
    var cerrar = function () {
      if (terminado) return;
      Object.keys(pares).forEach(function (id) { mandar(pares[id], { t: "hostCayo" }); });
      terminado = true;
      Object.keys(pares).forEach(function (id) { soltar(id, false); });
      if (quitarOyente) quitarOyente();
      if (salaAmigos === sala) salaAmigos = null;
    };

    var sala = {
      enviar: function (obj) {
        if (terminado) return false;
        if (obj && obj.t === "echar") { soltar(String(obj.id), true); return true; }
        var m = {};
        for (var k in obj) if (k !== "para") m[k] = obj[k];
        if (obj.para !== undefined) { if (pares[obj.para]) mandar(pares[obj.para], m); return true; }
        Object.keys(pares).forEach(function (id) { if (pares[id].dentro) mandar(pares[id], m); });
        return true;
      },
      cerrar: cerrar,
      abierto: function () { return abierto && !terminado; },
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
      mantener: function () { /* the host's relay is this page */ },
      reconectar: function () { /* nothing to reconnect */ },
      // The public key of the one with that id (to save them in JOIN)
      pubDe: function (id) { return pares[id] ? pares[id].pub : null; },
    };

    if (!A || typeof RTCPeerConnection !== "function") {
      setTimeout(function () { terminar("sinConexion"); }, 0);
      return sala;
    }
    if (salaAmigos) salaAmigos.cerrar();
    salaAmigos = sala;
    quitarOyente = A.on(function (e) {
      if (e.t !== "message" || !e.data || e.data.t !== "rtc" || e.data.tipo !== "oferta") return;
      atender(e.from, e.data);
    });
    setTimeout(function () {
      if (terminado) return;
      abierto = true;
      if (op.unido) return;
      if (op.alAbrir) op.alAbrir();
      entregar({ t: "rele", rol: "host", id: "host", ips: [], puerto: 0 });
    }, 0);
    return sala;
  }

  // Guest: calls the host and talks through one data channel
  function unirseAmigo(op) {
    var A = amigosRed();
    var pc = null, dc = null;
    var abierto = false;
    var terminado = false;
    var alCaer = null;
    var reintento = null;
    var reloj = null;
    var quitarOyente = null;
    var llamada = 0;

    var terminar = function (motivo) {
      if (terminado) return;
      terminado = true;
      limpiar();
      if (op.alCerrar) op.alCerrar(motivo);
    };
    var limpiar = function () {
      clearTimeout(reloj);
      clearTimeout(reintento);
      try { if (dc) dc.close(); } catch (e) { /* closed */ }
      try { if (pc) pc.close(); } catch (e) { /* closed */ }
      dc = null;
      pc = null;
      if (terminado && quitarOyente) quitarOyente();
    };
    var otraVez = function () {
      if (terminado) return;
      clearTimeout(reintento);
      reintento = setTimeout(llamar, 1000);
    };
    var cayo = function () {
      if (terminado) return;
      var estaba = abierto;
      limpiar();
      if (alCaer && estaba) { try { alCaer(); } catch (e) { /* the battle's problem */ } }
      if (alCaer) { otraVez(); return; }
      terminar(estaba ? "cerrado" : "sinConexion");
    };

    var llamar = function () {
      if (terminado) return;
      var n = ++llamada;
      var este = pc = new RTCPeerConnection({ iceServers: ICE });
      var canal = dc = este.createDataChannel("pr", { ordered: true });
      canal.onopen = function () {
        if (dc !== canal) return;
        abierto = true;
        clearTimeout(reloj);
        if (op.alAbrir) op.alAbrir();
      };
      canal.onmessage = function (e) {
        if (dc !== canal) return;
        var m = null;
        try { m = JSON.parse(e.data); } catch (err) { return; }
        if (m && typeof m === "object" && op.alMensaje) op.alMensaje(m);
      };
      canal.onclose = function () { if (dc === canal) cayo(); };
      este.onconnectionstatechange = function () { if (pc === este && este.connectionState === "failed") cayo(); };
      if (!alCaer || !abierto) reloj = setTimeout(function () { if (pc === este && !(dc && dc.readyState === "open")) cayo(); }, LLAMADA_MS);
      este.createOffer()
        .then(function (o) { return este.setLocalDescription(o); })
        .then(function () { return juntado(este); })
        .then(function () {
          if (pc !== este) return;
          este.n = n;
          return A.send(op.amigo, { t: "rtc", tipo: "oferta", sdp: este.localDescription.sdp, n: n });
        })
        .catch(function () { if (pc === este) cayo(); });
    };

    var conexion = {
      enviar: function (obj) {
        if (!dc || dc.readyState !== "open") return false;
        dc.send(JSON.stringify(obj));
        return true;
      },
      cerrar: function () {
        if (terminado) return;
        terminado = true;
        limpiar();
      },
      abierto: function () { return abierto && !terminado; },
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
      mantener: function (caer) { alCaer = caer; },
      reconectar: function () {
        if (!alCaer || terminado || !dc || dc.readyState !== "open") return;
        limpiar();
        try { alCaer(); } catch (e) { /* the battle's problem */ }
        otraVez();
      },
    };

    if (!A || typeof RTCPeerConnection !== "function") {
      setTimeout(function () { terminar("sinConexion"); }, 0);
      return conexion;
    }
    quitarOyente = A.on(function (e) {
      if (terminado || e.t !== "message" || e.from !== op.amigo || !e.data || e.data.t !== "rtc" || !pc) return;
      var d = e.data;
      if (d.n !== pc.n) return;
      if (d.tipo === "respuesta") pc.setRemoteDescription({ type: "answer", sdp: String(d.sdp) }).catch(function () { cayo(); });
      else if (d.tipo === "error" && op.alMensaje) op.alMensaje({ t: "rele", error: d.error === "llena" ? "llena" : "sinAnfitrion" });
    });
    llamar();
    return conexion;
  }

  // ---- One room, both ways ------------------------------------------------------------------------------
  // alojar(op): the room takes the local network (the relay, as always) and friends (WebRTC) at once; without a local
  // relay (a browser without serve.py), friends only. unirse(op): with ip and amigo, the local network first and, if
  // nobody answers there, the friend; with only one of them, that one. Both return conectar's interface.
  function hayRTC() { return !!amigosRed() && typeof RTCPeerConnection === "function"; }

  function alojar(op) {
    if (!hayRTC()) return conectar(op);
    var lan = null;
    var amigos = null;
    var wsAbierto = false;
    var soloAmigos = false;
    var ws = conectar({
      rol: "host", ip: op.ip, puerto: op.puerto,
      alMensaje: function (m) { if (op.alMensaje) op.alMensaje(m); },
      alAbrir: function () { wsAbierto = true; if (op.alAbrir) op.alAbrir(); },
      alCerrar: function (m) {
        // No local relay here (a browser without serve.py): the room goes on for friends only
        if (!wsAbierto && m === "sinConexion" && amigos) {
          soloAmigos = true;
          if (op.alAbrir) op.alAbrir();
          if (op.alMensaje) op.alMensaje({ t: "rele", rol: "host", id: "host", ips: [], puerto: 0 });
          return;
        }
        if (amigos) amigos.cerrar();
        if (op.alCerrar) op.alCerrar(m);
      },
      alRele: function (m) { if (!m.error) lan = { ips: m.ips || [], puerto: m.puerto }; },
    });
    amigos = alojarAmigos({
      unido: true,
      lan: function () { return lan; },
      alMensaje: function (m) { if (op.alMensaje) op.alMensaje(m); },
      alCerrar: function () { /* the room goes on through the local network */ },
    });
    var deAmigo = function (id) { return /^a\d/.test(String(id)); };
    return {
      enviar: function (obj) {
        if (!obj) return false;
        var id = obj.t === "echar" ? obj.id : obj.para;
        if (id !== undefined) return deAmigo(id) ? amigos.enviar(obj) : ws.enviar(obj);
        var r = ws.enviar(obj);
        amigos.enviar(obj);
        return r || soloAmigos;
      },
      cerrar: function () { ws.cerrar(); amigos.cerrar(); },
      abierto: function () { return soloAmigos ? amigos.abierto() : ws.abierto(); },
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
      mantener: function () { /* the host's relay is on its own PC */ },
      reconectar: function () { /* nothing to reconnect */ },
      pubDe: function (id) { return amigos.pubDe(id); },
    };
  }

  function unirse(op) {
    if (!op.amigo || !hayRTC()) return conectar(op);
    if (!op.ip) return unirseAmigo(op);
    var cur = null;
    var porLan = true;
    var abiertoLan = false;
    var terminado = false;
    var mant = null;
    var aAmigo = function () {
      if (terminado || !porLan) return;
      porLan = false;
      try { cur.cerrar(); } catch (e) { /* closed */ }
      cur = unirseAmigo(op);
      if (mant) cur.mantener(mant);
    };
    cur = conectar({
      rol: op.rol, ip: op.ip, puerto: op.puerto,
      alMensaje: function (m) {
        // The local relay answered but nobody hosts there: the friend
        if (m.t === "rele" && m.error === "sinAnfitrion" && porLan) { aAmigo(); return; }
        if (op.alMensaje) op.alMensaje(m);
      },
      alAbrir: function () { abiertoLan = true; if (op.alAbrir) op.alAbrir(); },
      alCerrar: function (m) {
        if (porLan && !abiertoLan && m === "sinConexion") { aAmigo(); return; }
        if (op.alCerrar) op.alCerrar(m);
      },
    });
    return {
      enviar: function (obj) { return cur.enviar(obj); },
      cerrar: function () { terminado = true; cur.cerrar(); },
      abierto: function () { return cur.abierto(); },
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
      mantener: function (caer) { mant = caer; cur.mantener(caer); },
      reconectar: function () { cur.reconectar(); },
      // "lan" or "amigo": how it got in
      via: function () { return porLan ? "lan" : "amigo"; },
    };
  }

  // Can a network battle be hosted from here? Used to show or hide the main menu button.
  // - In the exe the relay is built in (window.__PR_RELE): always.
  // - In a browser it needs the relay that serve.py starts on this PC. A plain HTTP request to its
  //   port is answered (426) if it is there and fails if it is not, and it does not open a
  //   room or a guest slot. It is only asked from a local page, so a public site never
  //   probes the visitor's machine.
  var PUERTO_BASE = 47800;
  var hayRele = false;

  function paginaLocal() {
    var h = location.hostname;
    return location.protocol === "http:" && (h === "127.0.0.1" || h === "localhost");
  }

  function puertos() {
    var lista = [PUERTO_BASE];
    try {
      var g = JSON.parse(localStorage.getItem("pr.online.cfg.v1") || "null");
      if (g && typeof g.puerto === "number" && g.puerto >= 1024 && g.puerto <= 65535 && lista.indexOf(g.puerto) < 0) lista.push(g.puerto);
    } catch (e) { /* no saved port: the default one */ }
    return lista;
  }

  function sondear(puerto) {
    var corte = typeof AbortController === "function" ? new AbortController() : null;
    var reloj = setTimeout(function () { if (corte) corte.abort(); }, 1500);
    return fetch("http://127.0.0.1:" + puerto + "/", { mode: "no-cors", cache: "no-store", signal: corte ? corte.signal : undefined })
      .then(function () { clearTimeout(reloj); return true; }, function () { clearTimeout(reloj); return false; });
  }

  // alCambiar(bool) with the answer; the last known answer is also in hay().
  // The relay is probed only once per page load (the answer is reused); reload the page after starting it.
  var sondeo = null;
  function disponible(alCambiar) {
    if (window.__PR_RELE) { hayRele = true; alCambiar(true); return; }
    if (!paginaLocal()) { hayRele = false; alCambiar(false); return; }
    if (!sondeo) sondeo = Promise.all(puertos().map(sondear)).then(function (r) { return r.some(Boolean); });
    sondeo.then(function (ok) {
      hayRele = ok;
      alCambiar(ok);
    });
  }

  function hay() { return !!window.__PR_RELE || hayRele; }

  window.__PR_RED = { conectar: conectar, alojar: alojar, unirse: unirse, disponible: disponible, hay: hay,
    // A friends room open in this page (friends-net.js shows "sala" in the presence)
    alojandoAmigos: function () { return !!salaAmigos; },
    // The same STUN servers and ICE gathering for PROFILE TRANSFER (profile-transfer.js)
    ice: ICE, juntado: juntado };
})();
