// SETTINGS in five tabs: INTERFACE, SOUND, CONTROLS, RULES and MULTIPLAYER.
// - RULES: DIFFICULTY and REDUCE DAMAGE (reglas-juego.js) and SLOW MOTION, which index.js builds and which is taken out of
//   CONTROLS (recognized by its title).
// - MULTIPLAYER: options of __PR_MULTIJUGADOR (multijugador.js).
// - The modal is built by index.js (cw) with one row per option; here they are distributed when it appears
//   (recognized by the keyboard row). If the rows are not the expected ones, nothing is touched.
// - QUIT GAME (only in the exe, tauri\src\desktop.js) moves to the footer, next to CLOSE,
//   outside the tabs.
// - HIGHLIGHT MOUSE: window.__PR_MARCA_MOUSE is read by the arena (arena.js, prMarca); it is stored
//   in pr.marcaMouse ("0" = off).
// - SHOW SHORTCUTS: off, <html> gets .sin-teclas and the key chips on the buttons are hidden (index.css); the keys
//   still work. Stored in pr.mostrarTeclas ("0" = off).
// - P1 / P2 MARKS: window.__PR_MARCAS_IGUALES is read by the battle (battle-scene.js, marcarIguales); stored in
//   pr.marcasIguales ("0" = off).
// - PAUSE WHEN UNFOCUSED: window.__PR_PAUSA_FUERA_FOCO; off, a battle against the CPU keeps going with the window hidden
//   (arena.js, the same heartbeat as the network battle, which never pauses). Stored in pr.pausaFueraFoco ("0" = off).
// - window.__PR_AJUSTES_PESTANAS: the tab bar and the MULTIPLAYER rows, also used by TRAINING's SET UP
//   (training-screen.js), so both places change the same options.
(function () {
  "use strict";

  var CLAVE = "pr.marcaMouse";
  try { window.__PR_MARCA_MOUSE = localStorage.getItem(CLAVE) !== "0"; } catch (e) { window.__PR_MARCA_MOUSE = true; }
  var CLAVE_TECLAS = "pr.mostrarTeclas";
  var teclasVisibles = true;
  try { teclasVisibles = localStorage.getItem(CLAVE_TECLAS) !== "0"; } catch (e) { /* shown */ }
  document.documentElement.classList.toggle("sin-teclas", !teclasVisibles);
  var CLAVE_MARCAS = "pr.marcasIguales";
  try { window.__PR_MARCAS_IGUALES = localStorage.getItem(CLAVE_MARCAS) !== "0"; } catch (e) { window.__PR_MARCAS_IGUALES = true; }
  var CLAVE_PAUSA = "pr.pausaFueraFoco";
  try { window.__PR_PAUSA_FUERA_FOCO = localStorage.getItem(CLAVE_PAUSA) !== "0"; } catch (e) { window.__PR_PAUSA_FUERA_FOCO = true; }

  var textos = window.PR_IDIOMA.dicc("settingsTabs");

  // The last tab chosen in SETTINGS (the next time it opens there)
  var memoriaAjustes = { i: 0 };

  function el(tag, clase, attrs) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  // A YES / NO row with the game's switch (index.js, __PR_SI_NO): «on» is read once, «poner» saves the new value
  function filaSiNo(ui, titulo, que, on, poner, claseFila) {
    var boton = window.__PR_SI_NO(on, poner, { nombre: titulo });
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = titulo;
    var s = el("span"); s.textContent = que;
    texto.append(b, s);
    var fila = el("div", "fila-ajuste" + (claseFila ? " " + claseFila : ""));
    fila.append(texto, boton);
    return fila;
  }
  function filaMarca(ui) {
    var t = textos();
    return filaSiNo(ui, t.marca, t.marcaQue, window.__PR_MARCA_MOUSE !== false, function (on) {
      window.__PR_MARCA_MOUSE = on;
      try { localStorage.setItem(CLAVE, on ? "1" : "0"); } catch (e) { /* unsaved */ }
    });
  }
  function filaTeclas(ui) {
    var t = textos();
    return filaSiNo(ui, t.teclas, t.teclasQue, teclasVisibles, function (on) {
      teclasVisibles = on;
      document.documentElement.classList.toggle("sin-teclas", !on);
      try { localStorage.setItem(CLAVE_TECLAS, on ? "1" : "0"); } catch (e) { /* unsaved */ }
      // The buttons on screen change width: their slanted shapes are made again for the new size
      ui.formar(document.body);
    });
  }

  function filaMarcasIguales(ui) {
    var t = textos();
    return filaSiNo(ui, t.marcasIguales, t.marcasIgualesQue, window.__PR_MARCAS_IGUALES !== false, function (on) {
      window.__PR_MARCAS_IGUALES = on;
      try { localStorage.setItem(CLAVE_MARCAS, on ? "1" : "0"); } catch (e) { /* unsaved */ }
    });
  }
  function filaPausaFoco(ui) {
    var t = textos();
    return filaSiNo(ui, t.pausaFoco, t.pausaFocoQue, window.__PR_PAUSA_FUERA_FOCO !== false, function (on) {
      window.__PR_PAUSA_FUERA_FOCO = on;
      try { localStorage.setItem(CLAVE_PAUSA, on ? "1" : "0"); } catch (e) { /* unsaved */ }
    });
  }

  // A row with several options and only one chosen (like SETUP in Training)
  function filaOpciones(ui, titulo, que, ids, nombres, elegida, elegir, opts) {
    opts = opts || {};
    var opciones = el("div", "opciones-reglas", { role: "group" });
    var fila = el("div", "fila-ajuste" + (opts.claseFila ? " " + opts.claseFila : ""));
    var pintar = function () {
      var off = typeof opts.apagado === "function" ? !!opts.apagado() : !!opts.apagado;
      fila.classList.toggle("multi-apagado", off);
      // Repainting takes away the focus: it goes back to the same place (gamepad)
      var antes = opciones.contains(document.activeElement) ? Array.prototype.indexOf.call(opciones.children, document.activeElement) : -1;
      opciones.replaceChildren.apply(opciones, ids.map(function (id) {
        var esta = elegida() === id;
        var b = ui.boton(nombres[id], function () {
          if (typeof opts.apagado === "function" ? opts.apagado() : opts.apagado) return;
          elegir(id);
          pintar();
          if (typeof opts.alCambiar === "function") opts.alCambiar();
        }, { chico: true, clase: "interruptor" + (esta ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(esta));
        b.disabled = off;
        return b;
      }));
      if (opciones.isConnected) ui.formar(opciones);
      if (antes >= 0 && opciones.children[antes]) opciones.children[antes].focus({ preventScroll: true });
    };
    pintar();
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = titulo;
    var s = el("span"); s.textContent = que;
    texto.append(b, s);
    fila.append(texto, opciones);
    fila._prRepintar = pintar;
    return fila;
  }

  function filaReducir(ui) {
    var R = window.__PR_REGLAS_JUEGO;
    if (!R) return null;
    var t = textos();
    return filaOpciones(ui, t.reducir, t.reducirQue, R.niveles, t.niveles, R.actual, R.poner);
  }

  function filaDificultad(ui) {
    var R = window.__PR_REGLAS_JUEGO;
    if (!R || !R.dificultades) return null;
    var t = textos();
    return filaOpciones(ui, t.dificultad, t.dificultadQue, R.dificultades, t.dificultades,
      R.dificultad, R.ponerDificultad);
  }

  function filaVelocidad(ui) {
    var R = window.__PR_REGLAS_JUEGO;
    if (!R || !R.velocidades) return null;
    var t = textos();
    return filaOpciones(ui, t.velocidad, t.velocidadQue, R.velocidades, t.velocidades,
      R.velocidad, R.ponerVelocidad);
  }

  // avisar (optional): called after any change, for the screen that shows them to repaint
  function panelMultijugador(ui, avisar) {
    var M = window.__PR_MULTIJUGADOR;
    if (!M) return [];
    var t = textos();
    var dependientes = [];
    var cambio = function () { if (typeof avisar === "function") avisar(); };
    var alCambiarActivo = function () {
      dependientes.forEach(function (f) { if (f && f._prRepintar) f._prRepintar(); });
      cambio();
    };
    var activo = filaSiNo(ui, t.multiActivo, t.multiActivoQue, M.activo(), function (on) {
      M.ponerActivo(on);
      alCambiarActivo();
    });
    var controles = filaOpciones(ui, t.multiControles, t.multiControlesQue,
      ["teclado", "mando"], t.multiControlesOps,
      function () { return M.controlesP2(); },
      function (id) { M.ponerControlesP2(id); },
      { apagado: function () { return !M.activo(); }, alCambiar: cambio });
    var bando = filaOpciones(ui, t.multiBando, t.multiBandoQue,
      ["rival", "aliado"], t.multiBandoOps,
      function () { return M.bandoP2(); },
      function (id) { M.ponerBandoP2(id); },
      { apagado: function () { return !M.activo(); }, alCambiar: cambio });
    dependientes.push(controles, bando);
    return [activo, controles, bando];
  }

  function salirAlPie(ui, velo, fila) {
    var pie = velo.querySelector(".acciones-cuadro");
    var cerrar = pie && pie.querySelector(".cerrar-cuadro");
    var salir = window.__PR_SALIR_JUEGO;
    if (!pie || !cerrar || typeof salir !== "function" || !salir.ajuste) return;
    var contenedor = velo.parentElement;
    var boton = ui.boton(salir.ajuste().nombre, function () {
      salir({ modal: ui.modal, boton: ui.boton, contenedor: contenedor });
    }, {});
    boton.classList.add("salir-juego");
    pie.insertBefore(boton, cerrar);
    fila.remove();
  }

  function repartir(velo) {
    var ui = window.__PR_UI;
    var cuerpo = velo.querySelector(".cuadro-ajustes .cuerpo-cuadro");
    if (!ui || !cuerpo || cuerpo.dataset.prPestanas || !cuerpo.querySelector(".abrir-teclado")) return;

    var filas = Array.prototype.slice.call(cuerpo.children);
    var con = function (sel) { return filas.filter(function (f) { return f.querySelector(sel); })[0] || null; };
    var pantalla = con(".pantalla-completa");
    var idioma = con(".bandera");
    var interfaz = con(".abrir-interfaz");
    var teclado = con(".abrir-teclado");
    var mando = con(".abrir-mando");
    var salir = filas.filter(function (f) { return f.classList.contains("salir-juego"); })[0] || null;
    var p = filas.indexOf(pantalla);
    if (p < 1 || !idioma || !teclado) return;
    var pixel = filas[p - 1], sonido = filas[p + 1], efectos = filas[p + 2], musica = filas[p + 3];
    if (!sonido || !efectos || !musica || [sonido, efectos, musica].indexOf(idioma) >= 0) return;
    var camara = filas.filter(function (f) { return f.classList.contains("camara-lenta"); })[0] || null;
    var usadas = [pixel, pantalla, idioma, sonido, efectos, musica, interfaz, teclado, mando, salir, camara];
    var resto = filas.filter(function (f) { return usadas.indexOf(f) < 0; });

    var grupos = [
      [pixel, pantalla, filaMarcasIguales(ui), filaPausaFoco(ui), idioma],
      [sonido, efectos, musica],
      [interfaz, teclado, mando].concat(resto, [filaMarca(ui), filaTeclas(ui)]),
      [filaDificultad(ui), filaReducir(ui), filaVelocidad(ui), camara],
      panelMultijugador(ui),
    ].map(function (g) { return g.filter(Boolean); });

    cuerpo.dataset.prPestanas = "1";
    if (salir) salirAlPie(ui, velo, salir);
    ponerPestanas(ui, velo, cuerpo, textos().pestanas, grupos, memoriaAjustes);
  }

  // Splits a modal's body into tabs: nombres (one per group), grupos (the rows of each). Q / E (gamepad L / R) and the
  // arrows on the bar change tab. memoria.i: the tab to open with, updated on choosing
  function ponerPestanas(ui, velo, cuerpo, nombres, grupos, memoria) {
    var barra = el("div", "pestanas pestanas-ajustes", { role: "tablist", "data-hombros": "1" });
    var paneles = grupos.map(function (g) {
      var d = el("div", "panel-ajustes", { role: "tabpanel" });
      g.forEach(function (f) { d.appendChild(f); });
      return d;
    });
    var botones = nombres.map(function (nombre, i) {
      var b = el("button", "pest", { type: "button", role: "tab", "data-forma": "/ /" });
      b.textContent = nombre;
      // Previous / next tab key (gamepad L / R) hint on the first and last tab
      var tecla = i === 0 ? "pestanaAnterior" : i === nombres.length - 1 ? "pestanaSiguiente" : null;
      if (tecla) {
        var kb = el("span", "kbd", { "data-forma": "/8 /8", "data-accion-mando": "hombro", "data-tecla": tecla });
        var tx = el("span", "rotulo-tecla"); tx.textContent = window.__PR_KEYS.rotulo(tecla);
        kb.append(tx, el("span", "rotulo-mando", { "aria-hidden": "true", "data-mando": tecla === "pestanaAnterior" ? "L" : "R" }));
        b.appendChild(kb);
      }
      b.addEventListener("click", function () { elegir(i); });
      b.addEventListener("keydown", function (e) {
        var flecha = window.__PR_KEYS.flecha(e);
        var paso = flecha === "derecha" ? 1 : flecha === "izquierda" ? -1 : 0;
        if (!paso) return;
        e.preventDefault();
        elegir((i + paso + botones.length) % botones.length);
        botones[memoria.i].focus({ preventScroll: true });
      });
      barra.appendChild(b);
      return b;
    });
    // Previous / next tab keys (gamepad L / R). Not with another box on top (keys being changed)
    velo.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      var d = K.es(e, "pestanaAnterior") ? -1 : K.es(e, "pestanaSiguiente") ? 1 : 0;
      if (!d || K.escribiendo(e)) return;
      if (document.querySelectorAll(".velo-cuadro").length > 1) return;
      var j = Math.max(0, Math.min(botones.length - 1, memoria.i + d));
      e.preventDefault();
      if (j === memoria.i) return;
      var a = document.activeElement;
      elegir(j);
      // The focus follows if it was on a tab or stayed in the hidden panel
      if (!a || botones.indexOf(a) >= 0 || !a.offsetParent) botones[j].focus({ preventScroll: true });
    });
    var cajon = el("div", "paneles-ajustes");
    paneles.forEach(function (d) { cajon.appendChild(d); });
    cuerpo.replaceChildren(barra, cajon);

    // The height of the longest, so the box does not jump when changing tabs. Exact height rounded up (offsetHeight
    // rounds a 167.4 down, and the centered box then moves 1 px on changing tab); the rect is divided by the screen's
    // scale
    var alto = 0;
    paneles.forEach(function (d) {
      paneles.forEach(function (o) { o.hidden = o !== d; });
      var r = d.getBoundingClientRect();
      var escala = d.offsetWidth ? r.width / d.offsetWidth : 1;
      alto = Math.max(alto, Math.ceil(r.height / (escala || 1)));
    });
    if (alto) cajon.style.minHeight = alto + "px";

    function elegir(i) {
      memoria.i = i;
      paneles.forEach(function (d, k) { d.hidden = k !== i; });
      botones.forEach(function (b, k) {
        b.classList.toggle("activa", k === i);
        b.setAttribute("aria-selected", String(k === i));
      });
      ui.formar(velo);
    }
    elegir(Math.min(memoria.i, paneles.length - 1));
  }

  window.__PR_AJUSTES_PESTANAS = {
    pestanas: function (velo, cuerpo, nombres, grupos, memoria) {
      ponerPestanas(window.__PR_UI, velo, cuerpo, nombres, grupos, memoria);
    },
    multijugador: function (avisar) { return panelMultijugador(window.__PR_UI, avisar); },
  };

  new MutationObserver(function (cambios) {
    cambios.forEach(function (c) {
      c.addedNodes.forEach(function (n) {
        if (n.nodeType === 1 && n.classList.contains("velo-cuadro")) {
          try { repartir(n); } catch (e) { window.PR_CONSOLA.warn("ajustesPestanas", null, e); }
        }
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
