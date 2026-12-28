// REPLAYS as files (.prr, "PokeRivals Replay", JSON inside): SAVE REPLAY on the end screen of every fight (won or lost) and ACCOUNT › VIEW REPLAY.
// The file holds the fight's start as the local server sent it (historiaArranque: teams, arena, seed, local-server.js
// keeps a copy in __PR_ULTIMO_ARRANQUE), the rules it was played with and what each human did per tick (arena.js:
// prGrab in fights against the CPU, red.grab in network ones; left in __PR_ULTIMA_GRABACION when the fight ends).
// Playing it: the local server sends that start again (abrirRepeticion) and the arena replaces the controls with the
// recording (against the CPU) or runs it as a network replay seen as a spectator (network).
(function () {
  "use strict";

  var FORMATO = "pokerivals-repeticion";
  var VERSION = 1;

  var tx = window.PR_IDIOMA.dicc("replays");

  function copia(x) { return JSON.parse(JSON.stringify(x)); }
  function huella() {
    var o = window.__PR_ONLINE;
    return o && o.huella ? o.huella().catch(function () { return null; }) : Promise.resolve(null);
  }

  // The end screen's button maker (hud-stages.js K): the same look as CONTINUE. Loaded in advance: the button has to
  // be there before the screen is shaped.
  var crearBoton = null;
  import("/js/game/hud-stages.js").then(function (m) { crearBoton = m.et; }).catch(function (e) { window.PR_CONSOLA.warn("repeticionBotones", null, e); });

  // ---- Saving ----
  // What goes in the file; null if there is no recording of this fight (abandoned, a replay, a spectator…)
  function armar(arranque) {
    var g = window.__PR_ULTIMA_GRABACION;
    if (!g || !arranque || g.semilla !== arranque.semilla || !g.ints || !(g.ticks > 0)) return null;
    var guardado = window.__PR_ULTIMO_ARRANQUE;
    var a = copia(guardado && guardado.pelea === arranque.pelea ? guardado : arranque);
    if (a.entrenamiento) delete a.entrenamiento.perfilVer;
    var R = window.__PR_REGLAS_JUEGO;
    // Network: the room's rules (they are in the start); against the CPU: yours, difficulty included
    var reglas = g.tipo === "red" ? (a.red && a.red.reglas) || null
      : R ? { reducir: R.actual(), velocidad: R.velocidad(), dificultad: R.dificultad(), newGamePlus: R.newGamePlus() } : null;
    return { formato: FORMATO, v: VERSION, fecha: Date.now(), tipo: g.tipo, ticks: g.ticks, reglas: reglas, arranque: a, ints: copia(g.ints) };
  }
  function dosCifras(n) { return ("0" + n).slice(-2); }
  function nombreArchivo(d) {
    var f = new Date(d.fecha);
    return "pokerivals-" + f.getFullYear() + "-" + dosCifras(f.getMonth() + 1) + "-" + dosCifras(f.getDate()) + "-" +
      dosCifras(f.getHours()) + dosCifras(f.getMinutes()) + ".prr";
  }
  // Resolves true when saved and false when cancelled. In the exe a "Save as" window asks where, starting in
  // save/replays, created if missing (the WebView2 sends downloads to the Downloads folder without asking); in the
  // browser a normal download.
  function bajar(datos) {
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) {
      var t = tx();
      return tauri.invoke("save_file", { name: nombreArchivo(datos), content: JSON.stringify(datos), title: t.dondeGuardar, kind: t.tipoArchivo, folder: "replays", ext: "prr" });
    }
    var url = URL.createObjectURL(new Blob([JSON.stringify(datos)], { type: "application/json" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = nombreArchivo(datos);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    return Promise.resolve(true);
  }

  // End screen (local-fight.js, mostrarFinal), to the right of CONTINUE: SAVE REPLAY (if this fight was recorded)
  // and VIEW LOG (the combat log of the fight that just ended: otherwise it is only seen from the pause)
  function botonEnFinal(texto, fn, tecla) {
    return crearBoton ? crearBoton(texto, fn, { rol: "secundario", tecla: tecla, clase: "boton-repeticion" })
      : window.__PR_UI.boton(texto, fn, { clase: "boton-repeticion" });
  }
  function botonFinal(modal, arranque) {
    var acciones = modal && modal.querySelector(".acciones");
    if (!acciones) return;
    var t = tx();
    var teclas = [];
    var datos = armar(arranque);
    if (datos) {
      var pendiente = huella().then(function (h) { datos.huella = h; });
      var b;
      var guardar = function () {
        if (b.disabled) return;
        b.disabled = true;
        pendiente.then(function () {
          return bajar(datos);
        }).then(function (ok) {
          // Cancelled in the "Save as" window: the button stays as it was
          if (ok === false) { b.disabled = false; return; }
          var texto = b.querySelector(".texto-btn") || b;
          // Same width as before: the button's slanted outline is drawn for its size, a shorter text left it square.
          // offsetWidth: the layout width (getBoundingClientRect includes the screen's scale and made it grow)
          b.style.width = b.offsetWidth + "px";
          texto.textContent = t.guardada;
        }).catch(function (e) { window.PR_CONSOLA.warn("repeticionNoGuardar", null, e); b.disabled = false; });
      };
      b = botonEnFinal(t.guardar, guardar, "finCombate.guardar");
      acciones.appendChild(b);
      teclas.push(["finCombate.guardar", guardar]);
    }
    var L = window.__PR_REGISTRO;
    if (L && L.abrir && L.actual && (L.actual() || L.ultimo())) {
      var verLog = function () {
        if (document.querySelector(".cuadro-registro")) return;
        // Inside the end screen's stage (.escenario, like the pause does with the fight's): outside it the box
        // loses the stage's scale and fonts
        var c = L.abrir(modal);
        // Keys inside the log stay there: Enter would press CONTINUE on the end screen below
        if (c && c.el) c.el.addEventListener("keydown", function (e) { if (!window.__PR_KEYS.es(e, "siguienteCampo")) e.stopPropagation(); });
      };
      acciones.appendChild(botonEnFinal(L.textos().ver, verLog, "finCombate.verRegistro"));
      teclas.push(["finCombate.verRegistro", verLog]);
    }
    var alTeclado = function (e) {
      if (!modal.isConnected) return document.removeEventListener("keydown", alTeclado);
      var par = teclas.filter(function (p) { return window.__PR_KEYS.es(e, p[0]); })[0];
      var fn = par && par[1];
      if (!fn || document.querySelector(".cuadro-registro")) return;
      e.preventDefault();
      fn();
    };
    document.addEventListener("keydown", alTeclado);
  }

  // ---- Playing ----
  var pendiente = null;
  function valido(d) {
    return !!(d && d.formato === FORMATO && (d.tipo === "local" || d.tipo === "red") && d.arranque && d.arranque.propio &&
      d.arranque.rival && d.ints && typeof d.ints === "object" && d.ticks > 0);
  }
  // The online screen opens it (it has the api that starts fights): online-screen.js, __PR_ONLINE.abrir
  function lanzarPendiente(api) {
    var d = pendiente;
    pendiente = null;
    if (!d || !api || !api.entrenarRed) return false;
    var a = copia(d.arranque);
    if (d.tipo === "red") {
      // Seen as a spectator from the host's side, with no network: played like any replay (the recording replaces the
      // network); the marker tells the pause, the combat log and the end screen that it is a network battle's replay
      a.red = Object.assign({}, a.red, { yo: "local", yo2: null, espectador: true, quien: "espectador", espectadores: [], rivalId: null });
      var falso = { enviar: function () {}, cerrar: function () {}, abierto: function () { return true; }, oyentes: function () {} };
      window.__PR_RED_PARTIDA = { red: falso, cola: [], repeticion: true };
    }
    window.__PR_REPRO = { tipo: d.tipo, semilla: a.semilla, ints: d.ints, arranque: a };
    var R = window.__PR_REGLAS_JUEGO;
    var suyas = R && R.sobreescribir ? R.sobreescribir(d.reglas || null) : null;
    // Once the router has finished opening this screen: started during abrir(), its screen replaced the fight's and
    // the game took the fight as cut (at the end it did not come back to the menu)
    setTimeout(function () {
      var fin = api.entrenarRed(api.titulares(), function () {
        window.__PR_REPRO = null;
        if (R && R.sobreescribir) R.sobreescribir(null);
        if (window.__PR_IR) window.__PR_IR(volverA.ruta); else api.alHub();
      }, { repeticion: true });
      // Left halfway with the browser's Back button, it ends without calling the function above: its rules stayed on
      // for the next fights
      if (R && R.release) Promise.resolve(fin).then(function () { R.release(suyas); });
      // The replay belongs to the screen it was chosen from, not to the online screen it plays through: with that
      // screen's address, leaving it halfway (or reloading) goes back there too
      history.replaceState(null, "", location.pathname + location.search + volverA.hash);
    }, 0);
    return true;
  }
  // The screen the replay was chosen from (TRAINING, the ACCOUNT box on any screen...): it comes back there at the end
  var volverA = { ruta: "hub", hash: "" };
  var RUTA_DE_HASH = { "": "hub", "#en-red": "enRed", "#como-se-juega": "como" };
  function lanzar(d) {
    pendiente = d;
    var h = location.hash || "";
    volverA = { ruta: RUTA_DE_HASH[h] || h.slice(1) || "hub", hash: h };
    if (window.__PR_IR) window.__PR_IR("enRed");
  }
  function aviso(contenedor, texto, acciones) {
    var ui = window.__PR_UI;
    var p = document.createElement("p");
    p.className = "nota-repeticion";
    p.textContent = texto;
    var c = ui.modal(contenedor || document.body, { titulo: tx().titulo, clase: "cuadro-repeticion", cuerpo: [p], acciones: acciones || [] });
    if (ui.formar) ui.formar(c.el);
    return c;
  }
  function leerArchivo(archivo, contenedor) {
    archivo.text().then(function (texto) { leerTexto(texto, contenedor); }).catch(function (e) {
      window.PR_CONSOLA.warn("repeticionNoLeer", null, e);
      aviso(contenedor, tx().noSeLee);
    });
  }
  // The file's text: from VIEW REPLAY or from a file dropped on the window (gift-files.js)
  function leerTexto(texto, contenedor) {
    var t = tx();
    Promise.resolve().then(function () {
      var d = JSON.parse(texto);
      if (!valido(d)) throw new Error(window.PR_CONSOLA.texto("formatoInvalido"));
      return huella().then(function (h) {
        if (!d.huella || !h || d.huella === h) return lanzar(d);
        var c = null;
        var ui = window.__PR_UI;
        c = aviso(contenedor, t.otraVersion, [
          ui.boton(t.verIgual, function () { if (c && c.cerrar) c.cerrar(); lanzar(d); }, { rol: "primario" }),
        ]);
      });
    }).catch(function (e) {
      window.PR_CONSOLA.warn("repeticionNoLeer", null, e);
      aviso(contenedor, t.noSeLee);
    });
  }
  // Only .prr files, under the name "PokeRivals Replay" where the browser allows it (Chrome / WebView2: file picker
  // with types); otherwise the usual file input, also only .prr
  var TIPO_ARCHIVO = { description: "PokeRivals Replay", accept: { "application/x-pokerivals-replay": [".prr"] } };
  // A browser where the picker failed once (it has it but it does not work there) goes straight to the file input:
  // otherwise every VIEW REPLAY asked for the file twice
  var CLAVE_FALLA = "pr.selectorArchivosFalla";
  var abierto = false;
  function elegirArchivo(contenedor) {
    if (abierto) return; // one window at a time (a second press while choosing)
    // Browsers only open a file window after a click or a key press: the gamepad's buttons do not count
    if (navigator.userActivation && !navigator.userActivation.isActive) {
      aviso(contenedor, tx().conMando);
      return;
    }
    // In the exe, the Windows "Open" window, starting in save/replays (main.rs open_file)
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) {
      var t = tx();
      abierto = true;
      tauri.invoke("open_file", { title: t.titulo, kind: t.tipoArchivo, folder: "replays", exts: ["prr"] }).then(function (r) {
        abierto = false;
        if (r) leerTexto(r[0], contenedor);
      }).catch(function (e) {
        abierto = false;
        window.PR_CONSOLA.warn("repeticionSelector", null, e);
        aviso(contenedor, tx().noSeLee);
      });
      return;
    }
    var picker = null;
    var falla = null;
    try { falla = localStorage.getItem(CLAVE_FALLA); } catch (e) { falla = null; }
    try {
      if (window.showOpenFilePicker && !falla) picker = window.showOpenFilePicker({ types: [TIPO_ARCHIVO], excludeAcceptAllOption: true, multiple: false });
    } catch (e) {
      window.PR_CONSOLA.warn("repeticionSelector", null, e);
    }
    if (picker) {
      abierto = true;
      picker.then(function (manijas) { return manijas[0].getFile(); })
        .then(function (archivo) { abierto = false; leerArchivo(archivo, contenedor); })
        .catch(function (e) {
          abierto = false;
          // Cancelled: nothing. Without a click or key press (SecurityError): this time only, the file input would
          // fail the same. Any other failure: the usual file input, and from now on only that.
          if (e && e.name === "AbortError") return;
          if (e && e.name === "SecurityError") { aviso(contenedor, tx().conMando); return; }
          window.PR_CONSOLA.warn("repeticionSelector", null, e && e.name, e);
          try { localStorage.setItem(CLAVE_FALLA, String((e && e.name) || "error")); } catch (x) { /* private mode */ }
          campoArchivo(contenedor);
        });
      return;
    }
    campoArchivo(contenedor);
  }
  function campoArchivo(contenedor) {
    var input = document.createElement("input");
    input.type = "file";
    input.accept = ".prr";
    input.addEventListener("change", function () {
      if (input.files && input.files[0]) leerArchivo(input.files[0], contenedor);
    });
    input.click();
  }

  // ACCOUNT box: REPLAY row with VIEW REPLAY (combat-log.js adds it below LAST BATTLE)
  function filaCuenta(contenedor) {
    var ui = window.__PR_UI;
    if (!ui) return [];
    var t = tx();
    var fila = document.createElement("div");
    fila.className = "fila-usuario fila-repeticion";
    var etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = t.etiqueta;
    var nota = document.createElement("span");
    nota.className = "nota-cuenta";
    nota.textContent = t.nota;
    fila.appendChild(etiqueta);
    fila.appendChild(nota);
    fila.appendChild(ui.boton(t.ver, function () { elegirArchivo(contenedor); }, { clase: "chico" }));
    return [fila];
  }

  window.__PR_REPETICION = {
    botonFinal: botonFinal,
    filaCuenta: filaCuenta,
    // VIEW REPLAY from elsewhere (TRAINING, training-screen.js): asks for the file and plays it, like the ACCOUNT row
    elegir: elegirArchivo,
    lanzarPendiente: lanzarPendiente,
    armar: armar, // also online-screen.js: network replays keep their file for EXPORT
    bajar: bajar,
    leer: function (d) { if (valido(d)) lanzar(d); }, // for tests: plays a replay already parsed
    leerArchivo: leerArchivo, // for tests: what VIEW REPLAY does with the chosen file
    leerTexto: leerTexto, // a .prr dropped on the window (gift-files.js)
    textos: tx,
  };
})();
