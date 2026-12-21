// PROFILE TRANSFER: a profile goes whole to another device (game, friends, chats, options; not the controls nor the
// screen, local-server.js SOLO_DEL_DISPOSITIVO), with both devices open at the same time.
// - EXPORT (ACCOUNT) shows a one-time code; IMPORT PROFILE (login screen) asks for it. Both keys of the meeting come
//   from the code (friends-net.js channel): only whoever has the code finds the other one. The profile goes through a
//   direct connection (WebRTC, the same STUN servers as the network battles), in parts, with its hash.
// - SYNC (ACCOUNT): the same profile on two devices. It asks its other devices (messages to itself, friends-net.js
//   sendSelf), the user picks one and that one sends it with a code made here, as in EXPORT.
// The copy is written at the next start (local-server.js recibirCopia).
(function () {
  "use strict";

  var ALFABETO = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  var LARGO = 10;
  var VIGENCIA_MS = 10 * 60 * 1000; // EXPORT's code
  var HOLA_MS = 3000; // the importer says hello again until the exporter answers
  var SIN_RESPUESTA_MS = 30000;
  var CONEXION_MS = 30000; // from the offer until the profile arrives
  var PARTE = 16000; // characters per message of the direct connection
  var CLAVE_IDENTIDAD = "pr.amigos.clave.v1";

  function amigos() { return window.__PR_AMIGOS; }
  function hayRTC() { return typeof RTCPeerConnection === "function" && window.__PR_RED && window.__PR_RED.ice; }

  function codigoNuevo() {
    var b = crypto.getRandomValues(new Uint8Array(LARGO));
    var s = "";
    for (var i = 0; i < LARGO; i++) s += ALFABETO[b[i] & 31];
    return s.slice(0, 5) + "-" + s.slice(5);
  }
  // What was typed, as a code (the look-alike letters as Crockford reads them); null if it is not one
  function normalizar(texto) {
    var s = String(texto || "").toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
    if (s.length !== LARGO || s.split("").some(function (c) { return ALFABETO.indexOf(c) === -1; })) return null;
    return s.slice(0, 5) + "-" + s.slice(5);
  }
  function sha256(texto) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto)).then(function (h) {
      return Array.from(new Uint8Array(h), function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    });
  }
  // Both keys of the meeting: a (who sends) and b (who receives)
  function claves(codigo) {
    var s = codigo.replace(/-/g, "");
    return Promise.all([sha256("pokerivals-transfer:a:" + s), sha256("pokerivals-transfer:b:" + s)]).then(function (k) {
      return { a: k[0], b: k[1], pubA: amigos().pubOf(k[0]), pubB: amigos().pubOf(k[1]) };
    });
  }

  // This device, to tell it apart in SYNC: its system and whether it is the browser
  function dispositivo() {
    var ua = navigator.userAgent || "";
    var so = /Android/i.test(ua) ? "android" : /iPhone|iPad/i.test(ua) ? "ios" : /Windows/i.test(ua) ? "windows"
      : /Mac OS/i.test(ua) ? "mac" : /Linux/i.test(ua) ? "linux" : "otro";
    return { so: so, navegador: !window.__TAURI_INTERNALS__, cual: cualNavegador(ua) };
  }
  // The browser's name (brands, not translated); "" if it is not known. The order matters: Edge and Opera also say Chrome
  function cualNavegador(ua) {
    if (window.__TAURI_INTERNALS__) return "";
    return /Edg(e|A|iOS)?\//.test(ua) ? "EDGE" : /OPR\/|Opera/.test(ua) ? "OPERA" : /SamsungBrowser/.test(ua) ? "SAMSUNG INTERNET"
      : /Firefox|FxiOS/.test(ua) ? "FIREFOX" : /Chrome|CriOS/.test(ua) ? "CHROME" : /Safari/.test(ua) ? "SAFARI" : "";
  }

  // The open profile, ready to send
  function paquete() {
    var P = window.__PR_PERFILES;
    var u = P.activo();
    return { v: 1, perfil: u, apodo: P.nombre ? P.nombre(u) : u, datos: P.datos(u) };
  }

  // Sends the open profile to whoever comes with the code. estado(e): esperando, conectando, enviando, listo, error,
  // vencido. Returns { cancelar }
  function exportar(codigo, estado) {
    var terminado = false, pc = null, ch = null, reloj = null;
    var vence = setTimeout(function () { cerrar("vencido"); }, VIGENCIA_MS);
    function cerrar(e) {
      if (terminado) return;
      terminado = true;
      clearTimeout(vence);
      clearTimeout(reloj);
      if (ch) ch.close();
      try { if (pc) pc.close(); } catch (err) { /* closed */ }
      if (e) estado(e);
    }
    // An attempt that failed or was refused (the other one already has the profile) does not end the export: it says
    // why and keeps waiting, so the same code can be tried again until the window is closed or the code expires
    function otraVez(e) {
      if (terminado) return;
      clearTimeout(reloj);
      var viejo = pc;
      pc = null;
      try { if (viejo) viejo.close(); } catch (err) { /* closed */ }
      estado(e);
    }
    if (!hayRTC() || !amigos()) { setTimeout(function () { cerrar("error"); }, 0); return { cancelar: function () { cerrar(); } }; }
    estado("esperando");
    claves(codigo).then(function (k) {
      if (terminado) return;
      ch = amigos().channel(k.a);
      ch.on(function (e) {
        if (terminado || e.t !== "message" || e.from !== k.pubB) return;
        // Each attempt has its own id (n, from its "hola"): the relays also hand a new channel the messages of the
        // last 30 s, and an answer to an older offer must not be taken
        if (e.data.t === "hola" && !pc) llamar(k, String(e.data.n || ""));
        else if (e.data.t === "respuesta" && pc && !pc.currentRemoteDescription && e.data.n === intento) {
          pc.setRemoteDescription({ type: "answer", sdp: String(e.data.sdp) }).catch(function () { cerrar("error"); });
        }
      });
    });
    var intento = null;
    function llamar(k, n) {
      intento = n;
      estado("conectando");
      pc = new RTCPeerConnection({ iceServers: window.__PR_RED.ice });
      var dc = pc.createDataChannel("perfil");
      reloj = setTimeout(function () { otraVez("error"); }, CONEXION_MS);
      dc.onopen = function () {
        estado("enviando");
        var texto = JSON.stringify(paquete());
        sha256(texto).then(function (hash) {
          if (terminado) return;
          var n = Math.ceil(texto.length / PARTE);
          dc.send(JSON.stringify({ t: "inicio", n: n, hash: hash }));
          for (var i = 0; i < n; i++) dc.send(texto.slice(i * PARTE, (i + 1) * PARTE));
        });
      };
      // "ok", or "no:" and why the other one did not take it (yaEsta: it already has this profile)
      dc.onmessage = function (ev) {
        if (ev.data === "ok") cerrar("listo");
        else if (String(ev.data).indexOf("no:") === 0) otraVez(String(ev.data).slice(3) === "yaEsta" ? "yaEsta" : "error");
      };
      var este = pc;
      pc.onconnectionstatechange = function () { if (pc === este && este.connectionState === "failed") otraVez("error"); };
      pc.createOffer()
        .then(function (o) { return pc.setLocalDescription(o); })
        .then(function () { return window.__PR_RED.juntado(pc); })
        .then(function () { if (!terminado && pc === este) return ch.send(k.pubB, { t: "oferta", n: n, sdp: este.localDescription.sdp }); })
        .catch(function () { if (pc === este) otraVez("error"); });
    }
    return { cancelar: function () { cerrar(); } };
  }

  // Brings the profile of whoever shows that code. estado(e): buscando, conectando, recibiendo. validar(p): why it is
  // not taken (the sender is told), or null. Resolves the package; rejects with "sinRespuesta" (nobody with that
  // code), what validar said, or "error"
  function importar(codigo, estado, validar) {
    return new Promise(function (ok, mal) {
      var terminado = false, pc = null, ch = null, hola = null, reloj = null;
      function cerrar() {
        terminado = true;
        clearInterval(hola);
        clearTimeout(reloj);
        if (ch) ch.close();
        setTimeout(function () { try { if (pc) pc.close(); } catch (err) { /* closed */ } }, 1000);
      }
      function fallar(motivo) { if (terminado) return; cerrar(); mal(new Error(motivo)); }
      if (!hayRTC() || !amigos()) { fallar("error"); return; }
      estado("buscando");
      // This attempt's id: only the offer made for it is taken (not one left from an earlier try with the same code)
      var yo = Math.random().toString(36).slice(2) + Date.now().toString(36);
      claves(codigo).then(function (k) {
        ch = amigos().channel(k.b);
        var saludar = function () { ch.send(k.pubA, { t: "hola", n: yo }).catch(function () { /* again */ }); };
        saludar();
        hola = setInterval(saludar, HOLA_MS);
        reloj = setTimeout(function () { fallar("sinRespuesta"); }, SIN_RESPUESTA_MS);
        ch.on(function (e) {
          if (terminado || e.t !== "message" || e.from !== k.pubA || e.data.t !== "oferta" || e.data.n !== yo || pc) return;
          clearInterval(hola);
          clearTimeout(reloj);
          reloj = setTimeout(function () { fallar("error"); }, CONEXION_MS);
          estado("conectando");
          atender(k, String(e.data.sdp));
        });
      });
      function atender(k, sdp) {
        pc = new RTCPeerConnection({ iceServers: window.__PR_RED.ice });
        pc.ondatachannel = function (ev) {
          var dc = ev.channel, cab = null, partes = [];
          dc.onmessage = function (m) {
            if (terminado) return;
            if (!cab) {
              try { cab = JSON.parse(m.data); } catch (err) { fallar("error"); return; }
              estado("recibiendo");
              return;
            }
            partes.push(String(m.data));
            if (partes.length < cab.n) return;
            var texto = partes.join("");
            sha256(texto).then(function (h) {
              if (h !== cab.hash) { fallar("error"); return; }
              var p;
              try { p = JSON.parse(texto); } catch (err) { fallar("error"); return; }
              if (!p || !p.datos || typeof p.datos !== "object") { fallar("error"); return; }
              var no = validar ? validar(p) : null;
              if (no) { dc.send("no:" + no); fallar(no); return; }
              dc.send("ok");
              cerrar();
              ok(p);
            });
          };
        };
        pc.onconnectionstatechange = function () { if (pc.connectionState === "failed") fallar("error"); };
        pc.setRemoteDescription({ type: "offer", sdp: sdp })
          .then(function () { return pc.createAnswer(); })
          .then(function (r) { return pc.setLocalDescription(r); })
          .then(function () { return window.__PR_RED.juntado(pc); })
          .then(function () { if (!terminado) return ch.send(k.pubA, { t: "respuesta", n: yo, sdp: pc.localDescription.sdp }); })
          .catch(function () { fallar("error"); });
      }
    });
  }

  // IMPORT PROFILE (login screen): brings it and opens it. Rejects with "sinRespuesta", "error" or "lleno"
  function importarPerfil(codigo, estado) {
    var P = window.__PR_PERFILES;
    var destino = null;
    return importar(codigo, estado, function (p) {
      destino = P.destinoDeCopia(p.datos, p.apodo || p.perfil);
      return destino.error || null;
    }).then(function (p) {
      if (!P.recibirCopia(destino.u, p.datos)) throw new Error("error");
    });
  }

  // SYNC, on the device that brings: its other devices with this profile open. alVer({ dev, so, navegador, cual }).
  // Returns the function that stops listening
  function buscar(alVer) {
    var A = amigos();
    if (!A || !A.started()) return function () {};
    var vistos = {};
    var quitar = A.on(function (e) {
      if (e.t !== "self" || e.data.t !== "syncAqui" || e.data.para !== A.deviceId() || vistos[e.data.dev]) return;
      vistos[e.data.dev] = true;
      alVer({ dev: String(e.data.dev), so: String(e.data.so || "otro"), navegador: !!e.data.navegador, cual: String(e.data.cual || "") });
    });
    A.sendSelf({ t: "syncBuscar" }).catch(function () { /* nobody answers */ });
    return quitar;
  }
  // Brings this profile from that device and opens it here (the next start writes it). Rejects like importar
  function traerDe(dev, estado) {
    var A = amigos();
    var codigo = codigoNuevo();
    A.sendSelf({ t: "syncPedir", para: dev, codigo: codigo }).catch(function () { /* the wait says it */ });
    return importar(codigo, estado).then(function (p) {
      var P = window.__PR_PERFILES;
      // Only the same profile (the same key pair) replaces this one
      if (p.datos[CLAVE_IDENTIDAD] !== localStorage.getItem(CLAVE_IDENTIDAD)) throw new Error("error");
      if (!P.recibirCopia(P.activo(), p.datos)) throw new Error("error");
    });
  }

  // Every device with a profile open: answers its other devices and sends the profile when one asks for it.
  // alPedir(estado) is told the steps (profile-transfer-screen.js shows them)
  var alEnviar = null;
  var esperar = setInterval(function () {
    var A = amigos();
    if (!A || !A.started() || !window.__PR_PERFILES) return;
    clearInterval(esperar);
    var mio = dispositivo();
    A.on(function (e) {
      if (e.t !== "self") return;
      var d = e.data;
      if (d.t === "syncBuscar") A.sendSelf({ t: "syncAqui", para: d.dev, so: mio.so, navegador: mio.navegador, cual: mio.cual }).catch(function () { /* again next time */ });
      else if (d.t === "syncPedir" && d.para === A.deviceId() && normalizar(d.codigo)) {
        var avisar = alEnviar ? alEnviar() : function () {};
        exportar(normalizar(d.codigo), avisar);
      }
    });
  }, 500);

  window.__PR_TRASPASO = {
    codigoNuevo: codigoNuevo,
    normalizar: normalizar,
    exportar: exportar,
    importarPerfil: importarPerfil,
    buscar: buscar,
    traerDe: traerDe,
    dispositivo: dispositivo,
    // The screen gives the one that shows SENDING on this device: () => estado(e)
    alEnviar: function (f) { alEnviar = f; },
  };
})();
