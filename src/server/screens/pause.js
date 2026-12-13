// Pause of all battles (story, route, training, tutorial and free against the CPU):
// ESC opens a box with CONTINUE or QUIT. While there is a battle the floating button at the top
// is hidden (class con-pausa, retoques-interfaz.css) and, with the box open, the simulation
// is frozen: arena.js (pausarPorGiro) checks window.__PR_PAUSA.activa.
// peleaLocal.js (story) and index.js (tutorial and free) report when there is a battle in
// progress with enCombate(jugando, salir, tipo) and when it ends with fuera().
// It also brings SETTINGS shortcuts: sound, slow motion, keyboard and gamepad (via __PR_UI).
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      titulo: "PAUSA", texto: "La partida está en pausa.", continuar: "CONTINUAR",
      tituloRed: "MENÚ", textoRed: "El combate NO se pausa: tu rival sigue jugando.",
      combate: { salir: "SALIR", aviso: "Salir cuenta como derrota." },
      tutorial: { salir: "SALIR DEL TUTORIAL", aviso: "Vas directo a elegir tu inicial." },
      libre: { salir: "SALIR", aviso: "" },
    },
    en: {
      titulo: "PAUSE", texto: "The battle is paused.", continuar: "CONTINUE",
      tituloRed: "MENU", textoRed: "The battle is NOT paused: your rival keeps playing.",
      combate: { salir: "LEAVE", aviso: "Leaving counts as a loss." },
      tutorial: { salir: "SKIP TUTORIAL", aviso: "You go straight to picking your starter." },
      libre: { salir: "LEAVE", aviso: "" },
    },
  };
  function textos() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }

  var combate = null; // { jugando: () => bool, salir: () => void, tipo }
  var cuadro = null;

  function el(tag, clase) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    return n;
  }

  function filaSiNo(ui, nombre, que, leido, escribir, siNo) {
    var on = !!leido();
    var boton = ui.boton(on ? siNo.si : siNo.no, function () {
      on = !on;
      escribir(on);
      boton.textContent = on ? siNo.si : siNo.no;
      boton.setAttribute("aria-pressed", String(on));
      boton.classList.toggle("prendido", on);
      if (boton.parentElement) ui.formar(boton.parentElement);
    }, { chico: true, clase: "interruptor" + (on ? " prendido" : ""), etiqueta: nombre });
    boton.setAttribute("aria-pressed", String(on));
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

  function filaConfig(ui, nombre, que, etiquetaBoton, alAbrir) {
    var boton = ui.boton(etiquetaBoton, function () {
      conCuadroEncima(alAbrir);
    }, { chico: true });
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = nombre;
    var s = el("span"); s.textContent = que;
    texto.append(b, s);
    var fila = el("div", "fila-ajuste");
    fila.append(texto, boton);
    return fila;
  }

  function opcionesPausa(ui, contenedor) {
    var caja = el("div", "opciones-pausa");
    var A = ui.textosAjustes && ui.textosAjustes();
    var siNo = ui.siNo ? ui.siNo() : { si: "SÍ", no: "NO" };
    if (A && ui.sonidoPrendido && ui.ponerSonido) {
      caja.appendChild(filaSiNo(ui, A.sonido, A.sonidoQue, ui.sonidoPrendido, ui.ponerSonido, siNo));
    }
    // In a network battle there is no slow motion (both PCs must run at the same pace)
    if (A && ui.camaraLenta && ui.ponerCamaraLenta && !window.__PR_RED_PARTIDA) {
      caja.appendChild(filaSiNo(ui, A.camaraLenta, A.camaraLentaQue, ui.camaraLenta, ui.ponerCamaraLenta, siNo));
    }
    if (ui.abrirTeclado && ui.textosTeclado) {
      var teclado = ui.textosTeclado();
      caja.appendChild(filaConfig(ui, teclado.fila, teclado.filaQue, teclado.configurar, function () {
        ui.abrirTeclado(contenedor);
      }));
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
    var v = t[combate.tipo] || t.combate;
    var saliendo = false;
    pausa.activa = true;
    var continuar = ui.boton(t.continuar, function () { cuadro && cuadro.cerrar(); }, { rol: "primario", tecla: "ESC" });
    var salir = ui.boton(v.salir, function () { saliendo = true; cuadro && cuadro.cerrar(); }, { tecla: "S" });
    var cuerpo = [el("p")];
    // A replay is paused like a battle against the CPU (arena.js freezes it): only a live network battle keeps going
    var partida = window.__PR_RED_PARTIDA;
    var enRed = !!partida && !partida.repeticion;
    cuerpo[0].textContent = enRed ? t.textoRed : t.texto;
    if (v.aviso) {
      var aviso = el("p", "aviso-pausa");
      aviso.textContent = v.aviso;
      cuerpo.push(aviso);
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
        cuadro = null;
        pausa.activa = false;
        if (saliendo && combate) {
          // Combat log: "Red left the battle" closes it (combat-log.js)
          if (window.__PR_REGISTRO && window.__PR_REGISTRO.abandono) window.__PR_REGISTRO.abandono();
          combate.salir();
        }
      },
    });
    if (ui.formar) ui.formar(cuadro.el);
    cuadro.el.addEventListener("keydown", function (e) {
      // If keyboard/gamepad is on top, do not steal keys (S, arrows, ESC via CONTINUE)
      if (document.querySelectorAll(".velo-cuadro").length > 1) return;
      if (e.key.toLowerCase() === "s" && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        salir.click();
        return;
      }
      // Arrows (keyboard or gamepad d-pad): move from one button to the other. They are cut here so
      // they do not reach the battle, which uses them to move
      var paso = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
      if (!paso) return;
      e.preventDefault();
      e.stopPropagation();
      var botones = Array.prototype.slice.call(cuadro.el.querySelectorAll("button:not([hidden])"));
      if (!botones.length) return;
      var i = botones.indexOf(document.activeElement);
      var siguiente = botones[i < 0 ? 0 : (i + paso + botones.length) % botones.length];
      siguiente.focus({ focusVisible: true });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || e.repeat || cuadro || !combate) return;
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
