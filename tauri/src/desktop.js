// Injected on every load of the game page (see main.rs). The window.__PR_* names are what the game reads: keep them.
(function () {
  "use strict";
  if (window.__PR_ESCRITORIO) return;
  window.__PR_ESCRITORIO = true;

  function call(cmd, args) {
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) tauri.invoke(cmd, args).catch(function () {});
  }

  // Full screen of the WINDOW (not the browser's: ESC cuts that one, and ESC is used in the game). The game keeps using
  // requestFullscreen / exitFullscreen / fullscreenElement as always; here they go to the window. The FULLSCREEN key
  // (F11 unless changed, ui-keys.js) enters and leaves.
  var fullscreen = window.__PR_INITIAL_FULLSCREEN === true;
  function setFullscreen(on) {
    if (fullscreen === on) return Promise.resolve();
    fullscreen = on;
    call("set_fullscreen", { on: on });
    document.dispatchEvent(new Event("fullscreenchange"));
    return Promise.resolve();
  }
  Element.prototype.requestFullscreen = function () { return setFullscreen(true); };
  Document.prototype.exitFullscreen = function () { return setFullscreen(false); };
  Object.defineProperty(Document.prototype, "fullscreenElement", {
    configurable: true,
    get: function () { return fullscreen ? document.documentElement : null; },
  });
  window.addEventListener("keydown", function (e) {
    var K = window.__PR_KEYS;
    if (e.repeat || !K || !K.es(e, "global.pantallaCompleta") || K.escribiendo(e)) return;
    e.preventDefault();
    setFullscreen(!fullscreen);
  }, true);

  // Every time the program opens the profile has to be chosen (the last one stays marked). The sessionStorage mark
  // survives reloads (entering a profile reloads) but not closing.
  try {
    if (!sessionStorage.getItem("pr.escritorio.abierto")) {
      sessionStorage.setItem("pr.escritorio.abierto", "1");
      localStorage.removeItem("pokerivals.cuentaLocal");
    }
  } catch (err) {}

  // NETWORK BATTLE: in the exe, the host opens the relay (the port) from here; network-client.js uses it.
  // abrir(port) rejects with "ocupado" if another program already uses that port.
  window.__PR_RELE = {
    abrir: function (port) {
      var tauri = window.__TAURI_INTERNALS__;
      if (!tauri) return Promise.reject("sinTauri");
      return tauri.invoke("relay_open", { port: port });
    },
    cerrar: function () { call("relay_close", {}); },
  };

  // Android: the screen does not turn off by itself while a battle is played or watched (arena.js) or something is
  // downloaded (update-notice.js, the loading page). Each one says when it begins and when it ends; a page that loads
  // begins with none
  var awake = {};
  window.__PR_KEEP_AWAKE = function (why, on) {
    if (window.__PR_SISTEMA !== "android" || !!awake[why] === on) return;
    awake[why] = on;
    call("keep_awake", { on: Object.keys(awake).some(function (k) { return awake[k]; }) });
  };
  if (window.__PR_SISTEMA === "android") {
    document.addEventListener("DOMContentLoaded", function () { call("keep_awake", { on: false }); });
  }

  // NEW VERSION (update-notice.js, lib.rs/update.rs): download the release's zips ([{ url, name }]) to the game folder,
  // how much has arrived ({ bajando, listo, error, bytes }), what is downloaded and not installed ({ version, files })
  // and install it (the game closes and opens again)
  window.__PR_ACTUALIZAR = {
    bajar: function (version, files) { return window.__TAURI_INTERNALS__.invoke("update_download", { version: version, files: files }); },
    estado: function () { return window.__TAURI_INTERNALS__.invoke("update_status", {}); },
    waiting: function () { return window.__TAURI_INTERNALS__.invoke("update_waiting", {}); },
    instalar: function (name) { return window.__TAURI_INTERNALS__.invoke("update_install", { name: name }); },
  };

  // Never the browser's menu on right click (the game uses it)
  window.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  }, true);

  // Links to other sites open in the system's browser
  function isExternal(url) {
    try {
      var u = new URL(url, location.href);
      return (u.protocol === "http:" || u.protocol === "https:") && u.origin !== location.origin;
    } catch (err) { return false; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !isExternal(a.href)) return;
    e.preventDefault();
    call("open_external", { url: new URL(a.href, location.href).href });
  }, true);
  var open = window.open;
  window.open = function (url) {
    if (url && isExternal(url)) {
      call("open_external", { url: new URL(url, location.href).href });
      return null;
    }
    return open.apply(window, arguments);
  };

  // ESC in the main menu: confirm and close the program (the hub calls this with the game's modal and buttons).
  // Injected before the page loads its language: the texts are read when used
  function texts() { return window.PR_IDIOMA.seccion("desktopExit"); }
  window.__PR_SALIR_JUEGO = function (game) {
    var t = texts();
    var text = document.createElement("p");
    text.textContent = t.texto;
    var quit = game.boton(t.salir, function () { call("quit", {}); }, { rol: "primario", tecla: "ENTER" });
    game.modal(game.contenedor, { titulo: t.titulo, clase: "cuadro-salir", cuerpo: [text], acciones: [quit] });
  };
  // Close right away, with no dialog (ESC on the login screen)
  window.__PR_SALIR_JUEGO.ya = function () { call("quit", {}); };
  // SETTINGS row (at the end, with no key) that opens the same dialog
  window.__PR_SALIR_JUEGO.ajuste = function () {
    var t = texts();
    return { nombre: t.salir, que: t.ajuste };
  };
})();
