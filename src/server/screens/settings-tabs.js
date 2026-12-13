// SETTINGS in five tabs: INTERFACE, SOUND, CONTROLS, RULES and MULTIPLAYER.
// - RULES: DIFFICULTY and REDUCE DAMAGE (reglas-juego.js) and SLOW MOTION, which index.js builds and which is taken out of
//   CONTROLS (recognized by its title).
// - MULTIPLAYER: options of __PR_MULTIJUGADOR (multijugador.js).
// - The modal is built by index.js (cw) with one row per option; here they are distributed when it appears
//   (recognized by the keyboard row). If the rows are not the expected ones, nothing is touched.
// - QUIT GAME (only in the exe, tauri\src\escritorio.js) moves to the footer, next to CLOSE,
//   outside the tabs.
// - HIGHLIGHT MOUSE: window.__PR_MARCA_MOUSE is read by the arena (arena.js, prMarca); it is stored
//   in pr.marcaMouse ("0" = off).
(function () {
  "use strict";

  var CLAVE = "pr.marcaMouse";
  try { window.__PR_MARCA_MOUSE = localStorage.getItem(CLAVE) !== "0"; } catch (e) { window.__PR_MARCA_MOUSE = true; }

  var TEXTOS = {
    es: {
      pestanas: ["INTERFAZ", "SONIDO", "CONTROLES", "REGLAS", "MULTIJUGADOR"],
      marca: "RESALTAR RATÓN",
      marcaQue: "Un círculo en el piso marca dónde apunta el ratón. Con joystick no se muestra.",
      si: "SÍ", no: "NO",
      camara: "CÁMARA LENTA",
      reducir: "REDUCIR DAÑO",
      reducirQue: "Reduce el daño de cada golpe, tuyo y del rival. Los movimientos de daño fijo no se ven afectados.",
      niveles: { deshabilitado: "DESHABILITADO", normal: "NORMAL", alta: "ALTA" },
      dificultad: "DIFICULTAD",
      dificultadQue: "Qué tan bien juegan los rivales: reaccionan, apuntan, esquivan y cambian de Pokémon.",
      dificultades: { facil: "FÁCIL", normal: "NORMAL", dificil: "DIFÍCIL" },
      velocidad: "VELOCIDAD",
      velocidadQue: "Qué tan rápido corre el combate. Cambia todo por igual, también las esperas y el clima.",
      velocidades: { rapida: "RÁPIDA", normal: "NORMAL", lenta: "LENTA" },
      multiActivo: "ACTIVAR MULTIJUGADOR",
      multiActivoQue: "Si está en NO, el juego funciona como siempre. Con SÍ, el Jugador 2 usa los controles y el bando de abajo.",
      multiControles: "CONTROLES JUGADOR 2",
      multiControlesQue: "Con qué juega el Jugador 2. El Jugador 1 usa lo que quede (teclado y ratón o mando).",
      multiControlesOps: { teclado: "TECLADO Y RATÓN", mando: "JOYSTICK" },
      multiBando: "BANDO JUGADOR 2",
      multiBandoQue: "Rival: solo en Entrenamiento (1v1, 2v2, etc.). Aliado: en combates 2v1/2v2 de Entrenamiento o torneo doble.",
      multiBandoOps: { rival: "RIVAL", aliado: "ALIADO" },
    },
    en: {
      pestanas: ["INTERFACE", "SOUND", "CONTROLS", "RULES", "MULTIPLAYER"],
      marca: "HIGHLIGHT MOUSE",
      marcaQue: "A circle on the floor shows where the mouse points. Hidden when using a controller.",
      si: "YES", no: "NO",
      camara: "SLOW MOTION",
      reducir: "REDUCE DAMAGE",
      reducirQue: "Reduces the damage of every hit, yours and the rival's. Fixed-damage moves are not affected.",
      niveles: { deshabilitado: "DISABLED", normal: "NORMAL", alta: "HIGH" },
      dificultad: "DIFFICULTY",
      dificultadQue: "How well rivals play: how they react, aim, dodge and switch Pokémon.",
      dificultades: { facil: "EASY", normal: "NORMAL", dificil: "HARD" },
      velocidad: "SPEED",
      velocidadQue: "How fast battles run. Everything changes evenly, including cooldowns and weather.",
      velocidades: { rapida: "FAST", normal: "NORMAL", lenta: "SLOW" },
      multiActivo: "ENABLE MULTIPLAYER",
      multiActivoQue: "With NO, the game works as usual. With YES, Player 2 uses the controls and side below.",
      multiControles: "PLAYER 2 CONTROLS",
      multiControlesQue: "What Player 2 uses. Player 1 gets the other (keyboard & mouse or controller).",
      multiControlesOps: { teclado: "KEYBOARD & MOUSE", mando: "JOYSTICK" },
      multiBando: "PLAYER 2 SIDE",
      multiBandoQue: "Rival: Training only (1v1, 2v2, etc.). Ally: 2v1/2v2 Training or double tournament.",
      multiBandoOps: { rival: "RIVAL", aliado: "ALLY" },
    },
  };
  function textos() { return document.documentElement.lang === "en" ? TEXTOS.en : TEXTOS.es; }

  var ultima = 0;

  function el(tag, clase, attrs) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function filaMarca(ui) {
    var t = textos();
    var on = window.__PR_MARCA_MOUSE !== false;
    var boton = ui.boton(on ? t.si : t.no, function () {
      on = !on;
      window.__PR_MARCA_MOUSE = on;
      try { localStorage.setItem(CLAVE, on ? "1" : "0"); } catch (e) { /* unsaved */ }
      boton.textContent = on ? t.si : t.no;
      boton.setAttribute("aria-pressed", String(on));
      boton.classList.toggle("prendido", on);
      if (boton.parentElement) ui.formar(boton.parentElement);
    }, { chico: true, clase: "interruptor" + (on ? " prendido" : ""), etiqueta: t.marca });
    boton.setAttribute("aria-pressed", String(on));
    var texto = el("div", "texto-ajuste");
    var b = el("b"); b.textContent = t.marca;
    var s = el("span"); s.textContent = t.marcaQue;
    texto.append(b, s);
    var fila = el("div", "fila-ajuste");
    fila.append(texto, boton);
    return fila;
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

  function panelMultijugador(ui) {
    var M = window.__PR_MULTIJUGADOR;
    if (!M) return [];
    var t = textos();
    var dependientes = [];
    var alCambiarActivo = function () {
      dependientes.forEach(function (f) { if (f && f._prRepintar) f._prRepintar(); });
    };
    var activo = filaOpciones(ui, t.multiActivo, t.multiActivoQue, ["si", "no"],
      { si: t.si, no: t.no },
      function () { return M.activo() ? "si" : "no"; },
      function (id) { M.ponerActivo(id === "si"); },
      { alCambiar: alCambiarActivo });
    var controles = filaOpciones(ui, t.multiControles, t.multiControlesQue,
      ["teclado", "mando"], t.multiControlesOps,
      function () { return M.controlesP2(); },
      function (id) { M.ponerControlesP2(id); },
      { apagado: function () { return !M.activo(); } });
    var bando = filaOpciones(ui, t.multiBando, t.multiBandoQue,
      ["rival", "aliado"], t.multiBandoOps,
      function () { return M.bandoP2(); },
      function (id) { M.ponerBandoP2(id); },
      { apagado: function () { return !M.activo(); } });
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
    var teclado = con(".abrir-teclado");
    var mando = con(".abrir-mando");
    var salir = filas.filter(function (f) { return f.classList.contains("salir-juego"); })[0] || null;
    var p = filas.indexOf(pantalla);
    if (p < 1 || !idioma || !teclado) return;
    var pixel = filas[p - 1], sonido = filas[p + 1], efectos = filas[p + 2], musica = filas[p + 3];
    if (!sonido || !efectos || !musica || [sonido, efectos, musica].indexOf(idioma) >= 0) return;
    var nombresCamara = [TEXTOS.es.camara, TEXTOS.en.camara];
    var camara = filas.filter(function (f) {
      var b = f.querySelector(".texto-ajuste b");
      return b && nombresCamara.indexOf(b.textContent.trim()) >= 0;
    })[0] || null;
    var usadas = [pixel, pantalla, idioma, sonido, efectos, musica, teclado, mando, salir, camara];
    var resto = filas.filter(function (f) { return usadas.indexOf(f) < 0; });

    var grupos = [
      [pixel, pantalla, idioma],
      [sonido, efectos, musica],
      [teclado, mando].concat(resto, [filaMarca(ui)]),
      [filaDificultad(ui), filaReducir(ui), filaVelocidad(ui), camara],
      panelMultijugador(ui),
    ].map(function (g) { return g.filter(Boolean); });

    cuerpo.dataset.prPestanas = "1";
    var t = textos();
    var barra = el("div", "pestanas pestanas-ajustes", { role: "tablist", "data-hombros": "1" });
    var paneles = grupos.map(function (g) {
      var d = el("div", "panel-ajustes", { role: "tabpanel" });
      g.forEach(function (f) { d.appendChild(f); });
      return d;
    });
    var botones = t.pestanas.map(function (nombre, i) {
      var b = el("button", "pest", { type: "button", role: "tab", "data-forma": "/ /" });
      b.textContent = nombre;
      // Q / E (gamepad L / R) hint on the first and last tab
      var tecla = i === 0 ? "Q" : i === t.pestanas.length - 1 ? "E" : null;
      if (tecla) {
        var kb = el("span", "kbd", { "data-forma": "/8 /8", "data-accion-mando": "hombro" });
        var tx = el("span", "rotulo-tecla"); tx.textContent = tecla;
        kb.append(tx, el("span", "rotulo-mando", { "aria-hidden": "true", "data-mando": tecla === "Q" ? "L" : "R" }));
        b.appendChild(kb);
      }
      b.addEventListener("click", function () { elegir(i); });
      b.addEventListener("keydown", function (e) {
        var paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!paso) return;
        e.preventDefault();
        elegir((i + paso + botones.length) % botones.length);
        botones[ultima].focus({ preventScroll: true });
      });
      barra.appendChild(b);
      return b;
    });
    // Q / E (gamepad L / R): previous / next tab. Not with another box on top (keys being changed)
    velo.addEventListener("keydown", function (e) {
      var k = e.key.toLowerCase();
      if ((k !== "q" && k !== "e") || e.ctrlKey || e.altKey || e.metaKey || (e.target instanceof HTMLInputElement && e.target.type !== "range")) return;
      if (document.querySelectorAll(".velo-cuadro").length > 1) return;
      var j = Math.max(0, Math.min(botones.length - 1, ultima + (k === "q" ? -1 : 1)));
      e.preventDefault();
      if (j === ultima) return;
      var a = document.activeElement;
      elegir(j);
      // The focus follows if it was on a tab or stayed in the hidden panel
      if (!a || botones.indexOf(a) >= 0 || !a.offsetParent) botones[j].focus({ preventScroll: true });
    });
    var cajon = el("div", "paneles-ajustes");
    paneles.forEach(function (d) { cajon.appendChild(d); });
    cuerpo.replaceChildren(barra, cajon);
    if (salir) salirAlPie(ui, velo, salir);

    // The height of the longest, so the box does not jump when changing tabs
    var alto = 0;
    paneles.forEach(function (d) {
      paneles.forEach(function (o) { o.hidden = o !== d; });
      alto = Math.max(alto, d.offsetHeight);
    });
    if (alto) cajon.style.minHeight = alto + "px";

    function elegir(i) {
      ultima = i;
      paneles.forEach(function (d, k) { d.hidden = k !== i; });
      botones.forEach(function (b, k) {
        b.classList.toggle("activa", k === i);
        b.setAttribute("aria-selected", String(k === i));
      });
      ui.formar(velo);
    }
    elegir(Math.min(ultima, paneles.length - 1));
  }

  new MutationObserver(function (cambios) {
    cambios.forEach(function (c) {
      c.addedNodes.forEach(function (n) {
        if (n.nodeType === 1 && n.classList.contains("velo-cuadro")) {
          try { repartir(n); } catch (e) { console.warn("ajustes en pestañas", e); }
        }
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
