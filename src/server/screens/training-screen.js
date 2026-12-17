// TRAINING screen: your team on top, the arena in the middle and the rival team below,
// with SETUP (enable damage and AI) and START. All with the game's pieces that
// js/game/index.js (PRe) passes in when opening it: header, buttons, team strips, modal and editor.
// The data (rival, arena, rules) are kept by servidor-local.js: window.__PR_ENTRENO.
// Styles: pantalla-entrenamiento.css
(function () {
  "use strict";

  var MOVIMIENTOS_POR_POKEMON = 4;

  var textos = window.PR_IDIOMA.dicc("trainingScreen");

  function el(tag, clase) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    for (var i = 2; i < arguments.length; i++) {
      var h = arguments[i];
      if (h === null || h === undefined) continue;
      n.appendChild(typeof h === "string" ? document.createTextNode(h) : h);
    }
    return n;
  }

  // State of the rival's strip, with the same shape as the game's strips
  function estadoRival(api, rival, nivel) {
    var t = textos();
    return {
      titulo: t.equipoRival,
      // Q: R is VIEW REPLAY on this screen
      tecla: "Q",
      foco: "editar-rival",
      nombre: t.nivel(nivel),
      estado: {
        caramelos: 0,
        // Only the ones it has: no empty gaps up to your cap
        lugares: rival.length,
        titulares: rival.map(function (m) {
          var t2 = {
            key: m.key,
            nombre: api.nombre(m.key),
            nivel: m.nivel,
            tope: m.nivel,
            movimientos: Array.from({ length: MOVIMIENTOS_POR_POKEMON }, function (x, j) {
              return m.movimientos[j] ? api.movimiento(m.movimientos[j]) : null;
            }),
          };
          if (m.equipable) t2.objeto = m.equipable;
          if (m.baya) t2.baya = m.baya;
          if (m.shiny) t2.shiny = true;
          if (m.key === "missingno" && typeof m.unown === "string") t2.unown = m.unown;
          return t2;
        }),
      },
      fijo: false,
      equipos: 1,
      activo: 0,
    };
  }

  function Pantalla(api, servidor) {
    this.api = api;
    this.s = servidor;
    this.editando = false;
    this.raiz = null;
    this.tiraRival = null;
  }

  Pantalla.prototype.mostrar = function () {
    var api = this.api;
    var t = textos();
    var self = this;

    this.nivel = api.nivel();
    this.tiraRival = null;
    this.tv = null;
    this.estaticaCorriendo = false;
    var cab = api.cabecera({ miga: ["HOME", t.titulo], derecha: [api.volver(function () { api.alHub(); })] });
    this.subtitulo = el("p", "sub-entrenamiento", t.subtitulo(this.nivel));
    var banda = el("div", "banda-entrenamiento",
      el("h2", "px24 txt-duro", t.titulo),
      this.subtitulo);

    var tuya = el("div", "zona-entrenamiento");
    this.zonaRival = el("div", "zona-entrenamiento rival");
    this.selector = el("div", "arena-entrenamiento");
    this.pintarArena();
    // Who plays: a trainer card on each side of the arena, like the gyms' (yours left, the rival's right)
    this.entrenadores = el("div", "entrenadores-entrenamiento");
    this.pintarEntrenadores();

    var configurar = api.boton(t.configurar, function () { self.configurar(); }, { tecla: "C", clase: "config-entrenamiento" });
    configurar.dataset.foco = "configurar";
    var empezar = api.boton(t.empezar, function () { self.empezar(); }, { rol: "primario", tecla: "ENTER" });
    empezar.dataset.foco = "primario";
    this.botonEmpezar = empezar;
    // WATCH BATTLE: your team is handled by the CPU (at its max) against the rival; you only watch
    var ver = api.boton(t.ver, function () { self.empezar(true); }, { tecla: "V", clase: "config-entrenamiento ver-entrenamiento" });
    ver.dataset.foco = "ver";
    this.botonVer = ver;
    // VIEW REPLAY: the same as the ACCOUNT box's (replay-files.js): asks for the file and plays it
    var R = window.__PR_REPETICION;
    var repeticion = R && R.elegir ? api.boton(R.textos().ver, function () { R.elegir(self.raiz); },
      { tecla: "R", clase: "config-entrenamiento" }) : null;
    if (repeticion) repeticion.dataset.foco = "repeticion";
    // MULTIPLAYER BATTLE: in START's place (also with ENTER) when multiplayer is on; only one of the two is shown
    // (ponerBotones)
    var multi = api.boton(t.multi, function () { self.empezar(false, true); }, { rol: "primario", tecla: "ENTER" });
    multi.dataset.foco = "multi";
    this.botonMulti = multi;
    var acciones = el("div", "acciones-entrenamiento sombra-chica", empezar, multi, ver, repeticion, configurar);

    this.raiz = el("div", "escenario historia-c entrenamiento-pantalla",
      api.fondo(),
      el("div", "banda-ctx", null),
      cab,
      banda,
      tuya,
      this.entrenadores,
      this.selector,
      this.zonaRival,
      acciones);
    this.raiz.querySelector(".banda-ctx").setAttribute("data-forma", "| /");

    api.montar(this.raiz);
    // One-line strips, like the hub's (no attacks): room for the arena in the middle
    this.repintarTuya = api.tuEquipo(tuya, { conMovimientos: false });
    this.pintarRival();
    // On returning from your team's editor the levels may have changed (and the team, for the buttons)
    var soltarHistoria = api.historia.alCambiar(function () {
      if (!self.editando && self.raiz.isConnected) self.pintarRival();
    });
    api.ponerPantalla({
      teclado: function (e) { self.teclado(e); },
      soltar: function () { soltarHistoria(); },
    });
    api.formar(this.raiz);
    (empezar.hidden ? multi : empezar).focus({ preventScroll: true });
  };

  Pantalla.prototype.pintarRival = function () {
    var api = this.api;
    var self = this;
    this.nivel = api.nivel();
    var sub = textos().subtitulo(this.nivel); if (this.subtitulo.textContent !== sub) this.subtitulo.textContent = sub;
    var estado = estadoRival(api, this.s.rival(this.nivel), this.nivel);
    // Any change of either team passes through here
    this.ponerBotones();
    estado.equipos = this.s.cuantosRivales();
    estado.activo = this.s.rivalActivo();
    estado.favorito = !!(this.s.rivalFavorito && this.s.rivalFavorito());
    estado.nombre = this.s.nombreRival();
    // The rival's teams are saved on the spot: same ACTIVE / ORDER SAVED note as your strip
    estado.guardado = "guardado";
    // Same rival as the last paint: do not rebuild the strip (every history change calls this, and the portraits flickered)
    var firma = null; try { firma = JSON.stringify(estado); } catch (err) { firma = null; } if (this.tiraRival && firma !== null && firma === this.firmaRival) return; this.firmaRival = firma;
    if (this.tiraRival) {
      this.tiraRival.pintar(estado);
      return;
    }
    this.tiraRival = api.tira(estado, {
      editar: function (marca) { self.editarRival(marca); },
      subir: function () { return Promise.resolve(null); },
      pasar: function (paso) { self.s.pasarRival(paso); self.pintarRival(); },
      ordenar: function (de, a) { self.s.ordenarRival(de, a); self.pintarRival(); },
    }, { conMovimientos: false });
    this.zonaRival.appendChild(this.tiraRival.el);
    api.formar(this.zonaRival);
  };

  // The game's team editor, over the rival's virtual collection
  Pantalla.prototype.editarRival = function (marca) {
    var self = this;
    this.editando = true;
    this.s.editarRival(true, this.nivel);
    // If you leave to the start screen from the editor (breadcrumb or logo) you also return to your account
    window.__PR_ANTES_DE_INICIO = function () {
      window.__PR_ANTES_DE_INICIO = null;
      self.s.editarRival(false);
      self.editando = false;
    };
    var opciones = {
      origen: "entrenamiento",
      alVolver: function () {
        window.__PR_ANTES_DE_INICIO = null;
        self.s.editarRival(false);
        self.editando = false;
        self.pintarRival();
      },
    };
    if (marca) opciones.marca = marca;
    if (!this.api.abrirEquipo(opciones)) {
      window.__PR_ANTES_DE_INICIO = null;
      this.s.editarRival(false);
      this.editando = false;
    }
  };

  // cambio: the arena was just changed with an arrow (half a second of static)
  Pantalla.prototype.pintarArena = function (cambio) {
    var api = this.api;
    var t = textos();
    var self = this;
    var mapas = this.s.mapas;
    var actual = this.s.config().mapa;
    // No audience + the chosen arena's floor (with "random", the usual one)
    if (window.__PR_FONDO) {
      window.__PR_FONDO.publico(false);
      window.__PR_FONDO.poner(actual);
    }
    var mover = function (paso) {
      var i = mapas.indexOf(self.s.config().mapa);
      self.s.guardarConfig({ mapa: mapas[(i + paso + mapas.length) % mapas.length] });
      self.pintarArena(true);
    };
    // The team selector's arrows (flecha-eq), as tall as the TV. With data-foco it is reachable with the gamepad; on
    // changing, focus stays on the same arrow
    var flecha = function (lado, paso, foco, etiqueta) {
      var b = api.boton(el("span", "punta-flecha"), function () {
        mover(paso);
        var nueva = self.selector.querySelector('[data-foco="' + foco + '"]');
        if (nueva && document.activeElement === document.body) nueva.focus({ focusVisible: true });
      }, { rol: "secundario", clase: "flecha-eq flecha-arena " + lado, etiqueta: etiqueta });
      b.querySelector(".punta-flecha").setAttribute("aria-hidden", "true");
      b.dataset.forma = "/8 /8";
      b.dataset.foco = foco;
      return b;
    };
    var antes = flecha("izq", -1, "arena-antes", t.anterior);
    var despues = flecha("der", 1, "arena-despues", t.siguiente);
    // Preview: the same stadium as the background (stands, the arena's floor), small, inside a TV, with a TV static
    // layer. Built once: __PR_FONDO changes the floor of every stadium when the arena changes
    if (!this.tv) {
      this.estatica = el("canvas", "estatica-tv");
      this.estatica.width = 110;
      this.estatica.height = 62;
      this.tv = el("div", "tv-arena", el("div", "lienzo-tv-arena", api.fondo({ modo: "natural", quieto: true })), this.estatica);
    }
    var fondoMarco = el("span", "fondo-arena-entrenamiento");
    // Same cut corners as the trainer cards beside it
    fondoMarco.dataset.forma = "/16 /16";
    fondoMarco.setAttribute("aria-hidden", "true");
    this.selector.replaceChildren(
      fondoMarco,
      el("span", "ti", t.arena),
      antes,
      this.tv,
      despues,
      el("span", "nombre-arena-entrenamiento", api.mapa(actual)));
    this.colorDelPiso(actual);
    // Static: a quarter of a second on changing; always with "random"
    this.ponerEstatica(actual === "azar" ? Infinity : cambio ? 250 : 0);
    this.mover = mover;
    if (this.raiz) api.formar(this.selector);
  };

  // Each card: the side's mode (individual or double) and who handles each trainer, with the gyms' seals: cyan for a
  // player, magenta for the CPU. Your side: Red is player 1 and Misty (double) the CPU, or player 2 when multiplayer
  // is on with P2 as the ally. The rival's: Blue is the CPU, or player 2 when multiplayer is on with P2 as the rival
  // (also with P2 as the ally if your side has no Misty: multiplayer.js gives P2 to the rival then); Brock (double)
  // is always the CPU
  // The arena frame takes the average color of the floor shown in the TV (lightened), so it works for every arena;
  // neutral with "random" or while it is not known
  Pantalla.prototype.colorDelPiso = function (mapa) {
    var self = this, marco = this.selector;
    marco.style.removeProperty("--acento");
    if (mapa === "azar") return;
    // The TV's floor is updated by __PR_FONDO: read it on the next frame
    requestAnimationFrame(function () {
      var piso = self.tv && self.tv.querySelector(".piso");
      var url = piso && /url\("?([^")]+)"?\)/.exec(getComputedStyle(piso).backgroundImage);
      if (!url) return;
      var img = new Image();
      img.onload = function () {
        if (self.s.config().mapa !== mapa) return;
        var c = document.createElement("canvas");
        c.width = c.height = 8;
        var g = c.getContext("2d");
        g.drawImage(img, 0, 0, 8, 8);
        var d = g.getImageData(0, 0, 8, 8).data, r = 0, v = 0, a = 0;
        for (var i = 0; i < d.length; i += 4) { r += d[i]; v += d[i + 1]; a += d[i + 2]; }
        var n = d.length / 4;
        marco.style.setProperty("--acento", "color-mix(in srgb, rgb(" + Math.round(r / n) + " " + Math.round(v / n) + " " +
          Math.round(a / n) + ") 70%, #fff)");
      };
      img.src = url[1];
    });
  };

  Pantalla.prototype.pintarEntrenadores = function () {
    var api = this.api, t = textos(), c = this.s.config();
    var multi = window.__PR_MULTIJUGADOR;
    var conAliada = c.equipo === "doble";
    var p2Aliada = !!(multi && multi.activo()) && multi.bandoP2() === "aliado" && conAliada;
    var p2Rival = !!(multi && multi.activo()) && !p2Aliada;
    var sello = function (jugador) {
      var s = el("span", "sello-rival " + (jugador ? "sigue" : "jefe"), jugador || t.cpu);
      s.dataset.forma = "/ /";
      return s;
    };
    var ficha = function (lado, modo, quienes) {
      var fondo = el("span", "fondo-ficha");
      fondo.dataset.forma = "/16 /16";
      fondo.setAttribute("aria-hidden", "true");
      var figuras = el("div", "figuras-entreno");
      figuras.setAttribute("aria-hidden", "true");
      var sellos = el("span", "sellos-entreno");
      quienes.forEach(function (q) {
        figuras.appendChild(api.entrenador(q.id, 2, q.espejo));
        sellos.appendChild(sello(q.jugador));
      });
      var f = el("div", "ficha-entreno " + lado,
        fondo,
        el("div", "cab-rival", el("b", "dato10 nom-rival", t.modos[modo]), sellos),
        figuras);
      f.setAttribute("role", "group");
      return f;
    };
    // Red and Blue nearest the arena: Misty left of Red, Brock right of Blue
    var tuyos = [{ id: "rojo", jugador: t.jugador1 }];
    if (conAliada) tuyos.unshift({ id: "misty", jugador: p2Aliada ? t.jugador2 : null });
    var rivales = [{ id: "azul", espejo: true, jugador: p2Rival ? t.jugador2 : null }];
    if (c.oponentes === "doble") rivales.push({ id: "brock", espejo: true, jugador: null });
    // Seals read in the same order as the trainers
    this.entrenadores.replaceChildren(ficha("tu", c.equipo, tuyos), ficha("rival", c.oponentes, rivales));
    if (this.raiz) api.formar(this.entrenadores);
    this.ponerBotones();
  };

  // TV static over the preview for ms milliseconds (Infinity: until the next change; 0: off). Grey noise with
  // darker scanlines, drawn small and scaled up pixelated
  Pantalla.prototype.ponerEstatica = function (ms) {
    var c = this.estatica;
    if (!c) return;
    this.estaticaHasta = ms === Infinity ? Infinity : performance.now() + ms;
    c.hidden = !(ms > 0);
    if (!(ms > 0) || this.estaticaCorriendo) return;
    this.estaticaCorriendo = true;
    var self = this, g = c.getContext("2d"), img = g.createImageData(c.width, c.height), d = img.data;
    var cuadro = function () {
      if (!c.isConnected || performance.now() >= self.estaticaHasta) {
        self.estaticaCorriendo = false;
        c.hidden = true;
        return;
      }
      for (var y = 0, k = 0; y < c.height; y++) {
        var fila = y % 2 ? 0.65 : 1;
        for (var x = 0; x < c.width; x++, k += 4) {
          var v = Math.random() * 255 * fila;
          d[k] = d[k + 1] = d[k + 2] = v;
          d[k + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
      requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
  };

  // Rules modal: same shape as SETTINGS (rows with title, explanation and control)
  Pantalla.prototype.configurar = function () {
    var api = this.api;
    var t = textos();
    var s = this.s;
    var self = this;
    var fila = function (nombre, que, control) {
      return el("div", "fila-ajuste", el("div", "texto-ajuste", el("b", null, nombre), el("span", null, que)), control);
    };
    var dano = api.boton(s.config().dano ? t.si : t.no, function () {
      var nuevo = !s.config().dano;
      s.guardarConfig({ dano: nuevo });
      dano.textContent = nuevo ? t.si : t.no;
      dano.classList.toggle("prendido", nuevo);
      dano.setAttribute("aria-pressed", String(nuevo));
      if (dano.parentElement) api.formar(dano.parentElement);
    }, { chico: true, clase: "interruptor" + (s.config().dano ? " prendido" : "") });
    dano.setAttribute("aria-pressed", String(s.config().dano));

    var opcionesIa = el("div", "opciones-ia");
    var pintarIa = function () {
      var antes = opcionesIa.contains(document.activeElement) ? Array.prototype.indexOf.call(opcionesIa.children, document.activeElement) : -1;
      opcionesIa.replaceChildren.apply(opcionesIa, s.ias.map(function (ia) {
        var elegida = s.config().ia === ia;
        var b = api.boton(t.ias[ia], function () { s.guardarConfig({ ia: ia }); pintarIa(); },
          { chico: true, clase: "interruptor" + (elegida ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(elegida));
        return b;
      }));
      if (opcionesIa.isConnected) api.formar(opcionesIa);
      // Repainting takes away the focus: it goes back to the same place (gamepad)
      if (antes >= 0 && opcionesIa.children[antes]) opcionesIa.children[antes].focus({ preventScroll: true });
    };
    pintarIa();

    var opcionesModo = el("div", "opciones-ia");
    var pintarModo = function () {
      var antes = opcionesModo.contains(document.activeElement) ? Array.prototype.indexOf.call(opcionesModo.children, document.activeElement) : -1;
      opcionesModo.replaceChildren.apply(opcionesModo, s.oponentes.map(function (modo) {
        var elegido = s.config().oponentes === modo;
        var b = api.boton(t.modos[modo], function () { s.guardarConfig({ oponentes: modo }); pintarModo(); self.pintarEntrenadores(); },
          { chico: true, clase: "interruptor" + (elegido ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(elegido));
        return b;
      }));
      if (opcionesModo.isConnected) api.formar(opcionesModo);
      // Repainting takes away the focus: it goes back to the same place (gamepad)
      if (antes >= 0 && opcionesModo.children[antes]) opcionesModo.children[antes].focus({ preventScroll: true });
    };
    pintarModo();

    var opcionesEquipo = el("div", "opciones-ia");
    var pintarEquipo = function () {
      var antes = opcionesEquipo.contains(document.activeElement) ? Array.prototype.indexOf.call(opcionesEquipo.children, document.activeElement) : -1;
      opcionesEquipo.replaceChildren.apply(opcionesEquipo, (s.equipos || []).map(function (modo) {
        var elegido = s.config().equipo === modo;
        var b = api.boton(t.modos[modo], function () { s.guardarConfig({ equipo: modo }); pintarEquipo(); self.pintarEntrenadores(); },
          { chico: true, clase: "interruptor" + (elegido ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(elegido));
        return b;
      }));
      if (opcionesEquipo.isConnected) api.formar(opcionesEquipo);
      if (antes >= 0 && opcionesEquipo.children[antes]) opcionesEquipo.children[antes].focus({ preventScroll: true });
    };
    pintarEquipo();

    var filas = [fila(t.dano, t.danoQue, dano), fila(t.ia, t.iaQue, opcionesIa), fila(t.oponentes, t.oponentesQue, opcionesModo), fila(t.equipo, t.equipoQue, opcionesEquipo)];
    var cuadro = api.modal(this.raiz, {
      titulo: t.config,
      clase: "cuadro-ajustes cuadro-entrenamiento",
      cuerpo: filas,
    });
    // Two tabs, like SETTINGS: SETUP (these rows) and MULTIPLAYER (the same rows as in SETTINGS, settings-tabs.js).
    // A multiplayer change repaints the cards' seals and turns the MULTIPLAYER BATTLE button on or off
    var P = window.__PR_AJUSTES_PESTANAS;
    if (P && cuadro && cuadro.el) {
      var multi = P.multijugador(function () { self.pintarEntrenadores(); });
      if (multi.length) {
        this.memoriaPestanas = this.memoriaPestanas || { i: 0 };
        P.pestanas(cuadro.el, cuadro.el.querySelector(".cuerpo-cuadro"), [t.pestanaConfig, t.pestanaMulti], [filas, multi],
          this.memoriaPestanas);
      }
    }
  };

  // With multiplayer on only MULTIPLAYER BATTLE is shown, otherwise only START (the hidden one also disabled). Both and
  // WATCH BATTLE off when a side set to double has fewer than 2 Pokémon (otherwise it played with one). Called on any
  // change of rules, multiplayer or teams
  Pantalla.prototype.ponerBotones = function () {
    var empezar = this.botonEmpezar, multi = this.botonMulti, ver = this.botonVer;
    if (!empezar || !multi || !ver) return;
    var t = textos(), c = this.s.config();
    // titulares: the team's slot numbers (slot 0 is a Pokémon too: do not filter by truthiness)
    var tuyos = this.api.titulares().length;
    var rivales = this.s.rival(this.api.nivel()).length;
    var falta = (c.equipo === "doble" && tuyos < 2) || (c.oponentes === "doble" && rivales < 2);
    var multiOn = !!(window.__PR_MULTIJUGADOR && window.__PR_MULTIJUGADOR.activo());
    [empezar, ver].forEach(function (b) {
      b.disabled = falta;
      if (falta) b.setAttribute("aria-label", t.faltaDoble); else b.removeAttribute("aria-label");
    });
    // MULTIPLAYER BATTLE keeps its own check: off without SETTINGS › MULTIPLAYER
    multi.disabled = falta || !multiOn;
    multi.setAttribute("aria-label", falta ? t.faltaDoble : multiOn ? t.multi : t.multiOff);
    var oculto = multiOn ? empezar : multi, visible = multiOn ? multi : empezar;
    var conFoco = document.activeElement === oculto;
    oculto.hidden = true;
    oculto.disabled = true;
    visible.hidden = false;
    // Hidden it measured 0: fit its text again now that it has its width
    if (this.raiz && this.raiz.isConnected) this.api.formar(visible);
    if (conFoco) visible.focus({ preventScroll: true });
  };

  Pantalla.prototype.empezar = function (ver, multi) {
    var self = this;
    var M = window.__PR_MULTIJUGADOR;
    if (M) M.marcarPartida(!!multi);
    this.api.entrenar(this.api.titulares(), function () {
      if (M) M.marcarPartida(false);
      self.mostrar();
    }, !!ver, !!multi);
  };

  Pantalla.prototype.teclado = function (e) {
    var raiz = this.raiz;
    if (!raiz || !raiz.isConnected || this.editando) return;
    if (raiz.querySelector(".velo-cuadro") || e.ctrlKey || e.altKey || e.metaKey) return;
    // Arrows move between the buttons like on the other screens (the gamepad already did, with its own search)
    if (window.__PR_UI && window.__PR_UI.flechas && window.__PR_UI.flechas(raiz, e)) return;
    if (e.target instanceof HTMLInputElement) return;
    var tocar = function (foco) {
      var b = raiz.querySelector('[data-foco="' + foco + '"]:not(:disabled)');
      if (b) { e.preventDefault(); b.click(); }
      return !!b;
    };
    var tecla = e.key.toLowerCase();
    if (e.key === "Escape") { e.preventDefault(); this.api.alHub(); }
    // ENTER: START or MULTIPLAYER BATTLE, whichever is shown
    else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) tocar("primario") || tocar("multi");
    else if (tecla === "e") tocar("editar");
    else if (tecla === "q") tocar("editar-rival");
    else if (tecla === "r") tocar("repeticion");
    else if (tecla === "c") tocar("configurar");
    else if (tecla === "v") tocar("ver");
  };

  window.__PR_ENTRENAMIENTO = {
    abrir: function (api) {
      if (!window.__PR_ENTRENO) return;
      new Pantalla(api, window.__PR_ENTRENO).mostrar();
    },
  };
})();
