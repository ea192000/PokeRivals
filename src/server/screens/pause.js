// Pause of all battles (story, route, training, tutorial and free against the CPU):
// ESC opens a box with CONTINUE or QUIT. While there is a battle the floating button at the top
// is hidden (class con-pausa, retoques-interfaz.css) and, with the box open, the simulation
// is frozen: arena.js (pausarPorGiro) checks window.__PR_PAUSA.activa.
// peleaLocal.js (story) and index.js (tutorial and free) report when there is a battle in
// progress with enCombate(jugando, salir, tipo) and when it ends with fuera().
// It also brings SETTINGS shortcuts: sound, camera distance, player marks, highlight mouse, slow motion, keyboard
// (touch controls on touch) and gamepad (via __PR_UI).
(function () {
  "use strict";

  var textos = window.PR_IDIOMA.dicc("pause");

  var combate = null; // { jugando: () => bool, salir: () => void, tipo }
  var cuadro = null;
  var botonSalir = null;

  function el(tag, clase) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    return n;
  }

  // YES / NO row with the game's switch (index.js, __PR_SI_NO)
  function filaSiNo(ui, nombre, que, leido, escribir) {
    var boton = window.__PR_SI_NO(!!leido(), escribir, { nombre: nombre });
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = nombre;
    var s = el("span"); s.textContent = que;
    texto.append(b, s);
    var fila = el("div", "fila-ajuste");
    fila.append(texto, boton);
    return fila;
  }

  // While keyboard/gamepad is on top: pause does not steal focus or the gamepad (inert).
  function conCuadroEncima(abrirEncima) {
    if (!cuadro) {
      abrirEncima();
      return;
    }
    var pausaEl = cuadro.el;
    pausaEl.setAttribute("inert", "");
    abrirEncima();
    var velos = document.querySelectorAll(".velo-cuadro");
    var encima = velos[velos.length - 1];
    if (!encima || encima === pausaEl) {
      pausaEl.removeAttribute("inert");
      return;
    }
    var obs = new MutationObserver(function () {
      if (encima.isConnected) return;
      obs.disconnect();
      if (pausaEl.isConnected) {
        pausaEl.removeAttribute("inert");
        var foco = pausaEl.querySelector("button:not([hidden])");
        if (foco) foco.focus({ preventScroll: true, focusVisible: true });
      }
    });
    obs.observe(encima.parentNode || document.body, { childList: true });
  }

  function filaConfig(ui, nombre, que, etiquetaBoton, alAbrir, clase) {
    var boton = ui.boton(etiquetaBoton, function () {
      conCuadroEncima(alAbrir);
    }, { chico: true });
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = nombre;
    var s = el("span"); s.textContent = que;
    texto.append(b, s);
    var fila = el("div", "fila-ajuste" + (clase ? " " + clase : ""));
    fila.append(texto, boton);
    return fila;
  }

  function opcionesPausa(ui, contenedor) {
    var caja = el("div", "opciones-pausa");
    var A = ui.textosAjustes && ui.textosAjustes();
    if (ui.filaSonido) caja.appendChild(ui.filaSonido());
    // The fight behind the box is seen moving with it
    if (ui.filaDistancia) caja.appendChild(ui.filaDistancia());
    // Only watching (arena.js soloMira): no camera height, highlight mouse nor slow motion
    var arena = document.getElementById("arena");
    var watching = !!arena && arena.classList.contains("solo-mira");
    if (ui.filaAltura && !watching) caja.appendChild(ui.filaAltura());
    // What is seen on the field: the same rows as SETTINGS (settings-tabs.js)
    var rows = window.__PR_AJUSTES_PESTANAS;
    if (rows) caja.appendChild(rows.playerMarks());
    if (rows && !watching) caja.appendChild(rows.highlightMouse());
    // In a network battle there is no slow motion (both PCs must run at the same pace)
    if (A && ui.camaraLenta && ui.ponerCamaraLenta && !window.__PR_RED_PARTIDA && !watching) {
      caja.appendChild(filaSiNo(ui, A.camaraLenta, A.camaraLentaQue, ui.camaraLenta, ui.ponerCamaraLenta));
    }
    if (ui.abrirTeclado && ui.textosTeclado) {
      var teclado = ui.textosTeclado();
      caja.appendChild(filaConfig(ui, teclado.fila, teclado.filaQue, teclado.configurar, function () {
        ui.abrirTeclado(contenedor);
      }, "fila-teclado"));
    }
    // TOUCH CONTROLS in KEYBOARD's place while on touch (index.css: the row follows the device in use)
    if (ui.abrirTactil && ui.textosTactil) {
      var tactil = ui.textosTactil();
      caja.appendChild(filaConfig(ui, tactil.fila, tactil.filaQue, tactil.configurar, function () {
        ui.abrirTactil(contenedor);
      }, "fila-tactil"));
    }
    if (ui.hayMando && ui.hayMando() && ui.abrirMando && ui.textosMando) {
      var mando = ui.textosMando();
      caja.appendChild(filaConfig(ui, mando.fila, mando.filaQue, mando.configurar, function () {
        ui.abrirMando(contenedor);
      }));
    }
    // Combat log (combat-log.js): what happened so far, in a box on top
    var R = window.__PR_REGISTRO;
    if (R && R.abrir) {
      var rt = R.textos();
      caja.appendChild(filaConfig(ui, rt.fila, rt.filaQue, rt.ver, function () {
        R.abrir(contenedor);
      }));
    }
    return caja.childNodes.length ? caja : null;
  }

  function abrir() {
    var ui = window.__PR_UI;
    if (cuadro || !combate || !combate.jugando() || !ui) return;
    var t = textos();
    // A replay (file or network) is left like a spectated battle: nothing of the profile changes (local-server.js)
    var repeticion = !!(window.__PR_REPRO_ACTIVA || (window.__PR_RED_PARTIDA && window.__PR_RED_PARTIDA.repeticion));
    var v = repeticion ? t.libre : (t[combate.tipo] || t.combate);
    var saliendo = false;
    pausa.activa = true;
    var continuar = ui.boton(t.continuar, function () { cuadro && cuadro.cerrar(); }, { rol: "primario", tecla: "volver" });
    // Leaving that counts as a loss asks first, like deleting a replay: the first press turns it into "LEAVE? YES"
    // for 3 s, the second leaves. The button is shaped again when its text changes
    var armado = null;
    var textoSalir = function (s) {
      (salir.querySelector(".texto-btn") || salir).textContent = s;
      if (ui.formar) ui.formar(salir);
    };
    var desarmar = function () {
      clearTimeout(armado);
      armado = null;
      salir.classList.remove("armado");
      textoSalir(v.salir);
    };
    var salir = ui.boton(v.salir, function () {
      if (v.salirSeguro && !armado) {
        armado = setTimeout(desarmar, 3000);
        salir.classList.add("armado");
        textoSalir(v.salirSeguro);
        return;
      }
      clearTimeout(armado);
      saliendo = true;
      cuadro && cuadro.cerrar();
    }, { tecla: "pausa.salir" });
    botonSalir = salir;
    var cuerpo = [el("p")];
    // A replay is paused like a battle against the CPU (arena.js freezes it): only a live network battle keeps going
    var partida = window.__PR_RED_PARTIDA;
    var enRed = !!partida && !partida.repeticion;
    cuerpo[0].textContent = enRed ? t.textoRed : t.texto;
    // What leaving does goes on the same line, in red
    if (v.aviso) {
      var aviso = el("span", "aviso-pausa");
      aviso.textContent = typeof v.aviso === "function" ? v.aviso(window.__PR_EQUIPO.starters()) : v.aviso;
      cuerpo[0].append(" ", aviso);
    }
    // Inside the HUD stage: the game's styles (buttons, boxes) hang from .escenario
    var contenedor = document.querySelector("#arena-hud .escenario") || document.body;
    var extras = opcionesPausa(ui, contenedor);
    if (extras) cuerpo.push(extras);
    cuadro = ui.modal(contenedor, {
      titulo: enRed ? t.tituloRed : t.titulo,
      clase: "cuadro-pausa",
      cuerpo: cuerpo,
      acciones: [continuar, salir],
      alCerrar: function () {
        clearTimeout(armado);
        cuadro = null;
        botonSalir = null;
        pausa.activa = false;
        if (saliendo && combate) {
          // Combat log: "Red left the battle" closes it (combat-log.js)
          if (window.__PR_REGISTRO && window.__PR_REGISTRO.abandono) window.__PR_REGISTRO.abandono();
          combate.salir();
        }
      },
    });
    if (ui.formar) ui.formar(cuadro.el);
    // Nothing is right under the loudspeaker: down goes to the next row, not to the buttons at the bottom
    cuadro.el.addEventListener("keydown", function (e) {
      if (window.__PR_KEYS.flecha(e) !== "abajo" || !e.target.closest(".parlante")) return;
      e.preventDefault();
      e.stopPropagation();
      e.target.closest(".fila-ajuste").nextElementSibling.querySelector("input, button").focus({ focusVisible: true });
    }, true);
    cuadro.el.addEventListener("keydown", function (e) {
      // If keyboard/gamepad is on top, do not steal keys (EXIT, arrows, BACK via CONTINUE)
      if (document.querySelectorAll(".velo-cuadro").length > 1) return;
      var K = window.__PR_KEYS;
      if (K.es(e, "pausa.salir")) {
        e.preventDefault();
        // Held down it does not confirm by itself
        if (!e.repeat) salir.click();
        return;
      }
      // The pause key again: back to the battle (like CONTINUE)
      if (K.es(e, "global.pausa") && !e.repeat) {
        e.preventDefault();
        e.stopPropagation();
        continuar.click();
        return;
      }
      // Arrows (keyboard or gamepad d-pad): the box moves the focus (index.js prFlechas); here, past the last option it
      // goes on from the first one, and the other way round. They are cut here so they do not reach the battle, which
      // uses them to move
      var flecha = K.flecha(e);
      var paso = { izquierda: -1, arriba: -1, derecha: 1, abajo: 1 }[flecha];
      if (!paso) return;
      e.stopPropagation();
      // Left and right on a bar move the bar
      if (e.defaultPrevented || (e.target.type === "range" && (flecha === "izquierda" || flecha === "derecha"))) return;
      e.preventDefault();
      var paradas = Array.prototype.filter.call(cuadro.el.querySelectorAll("button, input"), function (n) { return n.offsetParent; });
      if (!paradas.length) return;
      var i = paradas.indexOf(document.activeElement);
      paradas[i < 0 ? 0 : (i + paso + paradas.length) % paradas.length].focus({ focusVisible: true });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!window.__PR_KEYS.es(e, "global.pausa") || e.repeat || cuadro || !combate) return;
    if (document.querySelector(".velo-cuadro")) return;
    e.preventDefault();
    abrir();
  });

  var pausa = {
    activa: false,
    abrir: abrir,
    // Gamepad START: opens the pause or, if open, resumes playing. Returns whether there was a
    // battle with pause
    alternar: function () {
      if (!combate) return false;
      // START with keyboard/gamepad open: do not close the pause (let the box on top handle it)
      if (cuadro && document.querySelectorAll(".velo-cuadro").length > 1) return true;
      if (cuadro) cuadro.cerrar();
      else abrir();
      return true;
    },
    // Gamepad EXIT: opens the pause with EXIT focused or, if it already has the focus, leaves. Two presses,
    // so a stray press does not end the battle. Returns whether there was a battle with pause
    salir: function () {
      if (!combate) return false;
      if (document.querySelectorAll(".velo-cuadro").length > (cuadro ? 1 : 0)) return false;
      if (!cuadro) abrir();
      if (!botonSalir) return !!cuadro;
      if (document.activeElement === botonSalir) botonSalir.click();
      else botonSalir.focus({ preventScroll: true, focusVisible: true });
      return true;
    },
    enCombate: function (jugando, salir, tipo) {
      combate = { jugando: jugando, salir: salir, tipo: tipo || "combate" };
      document.documentElement.classList.add("con-pausa");
    },
    fuera: function () {
      combate = null;
      document.documentElement.classList.remove("con-pausa");
      if (cuadro) cuadro.cerrar();
      pausa.activa = false;
    },
  };
  window.__PR_PAUSA = pausa;
})();
