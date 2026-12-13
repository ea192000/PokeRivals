// Network battle connection (used by pantalla-online.js): a WebSocket to the host's
// port (the Python relay in tests, the Tauri exe afterwards). Sends and receives JSON.
//   window.__PR_RED.conectar({ rol: "host" | "guest", ip, puerto, alMensaje, alAbrir, alCerrar })
//   -> { enviar(obj), cerrar(), abierto(), oyentes(alMensaje, alCerrar) }
// alCerrar(motivo): "sinConexion" (never opened), "puertoOcupado" (the exe could not open the
// port) or "cerrado" (it was cut or the other side closed it).
//
// In the exe (escritorio.js defines window.__PR_RELE) the relay is inside the program: the
// host opens it before connecting and closes it when its connection ends.
(function () {
  "use strict";

  var ESPERA_MS = 5000;

  function conectar(op) {
    // The real WebSocket is used: the game's own is blocked outward in local mode
    var WS = window.__PR_WS_REAL || window.WebSocket;
    var url = "ws://" + op.ip + ":" + op.puerto + "/" + (op.rol === "host" ? "host" : "guest");
    var rele = op.rol === "host" && window.__PR_RELE ? window.__PR_RELE : null;
    var ws = null;
    var abierto = false;
    var terminado = false;
    var reloj = null;

    var soltarRele = function () {
      if (rele) { try { rele.cerrar(); } catch (e) { /* already closed */ } }
    };

    var terminar = function (motivo) {
      if (terminado) return;
      terminado = true;
      clearTimeout(reloj);
      try { if (ws) ws.close(); } catch (e) { /* already closed */ }
      soltarRele();
      if (op.alCerrar) op.alCerrar(motivo);
    };

    var iniciar = function () {
      try {
        ws = new WS(url);
      } catch (e) {
        setTimeout(function () { terminar("sinConexion"); }, 0);
        return;
      }
      reloj = setTimeout(function () { if (!abierto) terminar("sinConexion"); }, ESPERA_MS);
      ws.onopen = function () {
        abierto = true;
        clearTimeout(reloj);
        if (op.alAbrir) op.alAbrir();
      };
      ws.onmessage = function (e) {
        var msg = null;
        try { msg = JSON.parse(e.data); } catch (err) { return; }
        if (msg && typeof msg === "object" && op.alMensaje) op.alMensaje(msg);
      };
      ws.onerror = function () { /* closing notifies */ };
      ws.onclose = function () { terminar(abierto ? "cerrado" : "sinConexion"); };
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
        try { if (ws) ws.close(); } catch (e) { /* already closed */ }
        soltarRele();
      },
      abierto: function () { return abierto && !terminado; },
      // Hand the connection over to another screen (from the room to the battle): other listeners
      oyentes: function (alMensaje, alCerrar) { op.alMensaje = alMensaje; op.alCerrar = alCerrar; },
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

  window.__PR_RED = { conectar: conectar, disponible: disponible, hay: hay };
})();
