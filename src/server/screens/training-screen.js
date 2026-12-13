// TRAINING screen: your team on top, the arena in the middle and the rival team below,
// with SETUP (enable damage and AI) and START. All with the game's pieces that
// js/game/index.js (PRe) passes in when opening it: header, buttons, team strips, modal and editor.
// The data (rival, arena, rules) are kept by servidor-local.js: window.__PR_ENTRENO.
// Styles: pantalla-entrenamiento.css
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      inicio: "INICIO",
      titulo: "ENTRENAMIENTO",
      subtitulo: function (n) { return "SIN PREMIOS · TODOS A NV " + n + ", EL DE TU POKÉMON MÁS ALTO"; },
      equipoRival: "EQUIPO RIVAL",
      nivel: function (n) { return "NV " + n; },
      arena: "ARENA",
      anterior: "Arena anterior",
      siguiente: "Arena siguiente",
      configurar: "CONFIGURAR",
      empezar: "COMENZAR ENTRENAMIENTO",
      ver: "VER COMBATE",
      multi: "COMBATE MULTIJUGADOR",
      multiOff: "Activa MULTIJUGADOR en AJUSTES para usar los combates multijugador.",
      config: "ENTRENAMIENTO",
      dano: "ACTIVAR DAÑO",
      danoQue: "Con NO, nadie pierde vida, ni tú ni el rival: cada golpe muestra su daño, pero la vida no baja.",
      ia: "IA DEL RIVAL",
      iaQue: "Ninguna: se queda quieto. Moverse: recorre la arena y esquiva sin atacar. Atacar: combate como la CPU.",
      ias: { ninguna: "NINGUNA", moverse: "MOVERSE", atacar: "ATACAR" },
      oponentes: "OPONENTES",
      oponentesQue: "Individual: un rival. Doble: los primeros van con Blue y el resto con Brock. Con un solo Pokémon sigue habiendo un rival.",
      modos: { individual: "INDIVIDUAL", doble: "DOBLE" },
      equipo: "EQUIPO",
      equipoQue: "Individual: manejas a todo tu equipo. Doble: los primeros los manejas tú y el resto va con Misty, un aliado de la CPU. Con un solo Pokémon no hay aliado.",
      si: "SÍ",
      no: "NO",
    },
    en: {
      inicio: "HOME",
      titulo: "TRAINING",
      subtitulo: function (n) { return "NO REWARDS · EVERYONE AT LV " + n + ", YOUR HIGHEST POKÉMON'S"; },
      equipoRival: "RIVAL TEAM",
      nivel: function (n) { return "LV " + n; },
      arena: "ARENA",
      anterior: "Previous arena",
      siguiente: "Next arena",
      configurar: "SET UP",
      empezar: "START TRAINING",
      ver: "WATCH BATTLE",
      multi: "MULTIPLAYER BATTLE",
      multiOff: "Turn on MULTIPLAYER in SETTINGS to play with two people.",
      config: "TRAINING",
      dano: "ENABLE DAMAGE",
      danoQue: "With NO, nobody loses HP, neither you nor the rival: each hit shows its damage, but HP doesn't go down.",
      ia: "RIVAL AI",
      iaQue: "None: stands still. Move: roams the arena and dodges without attacking. Attack: fights like the CPU.",
      ias: { ninguna: "NONE", moverse: "MOVE", atacar: "ATTACK" },
      oponentes: "OPPONENTS",
      oponentesQue: "Single: one rival. Double: the first ones go with Blue and the rest with Brock. With only one Pokémon it stays one rival.",
      modos: { individual: "SINGLE", doble: "DOUBLE" },
      equipo: "TEAM",
      equipoQue: "Single: you control your whole team. Double: you control the first ones and the rest go with Misty, a CPU ally. With only one Pokémon there is no ally.",
      si: "YES",
      no: "NO",
    },
  };
  var MOVIMIENTOS_POR_POKEMON = 4;

  function textos() { return document.documentElement.lang === "en" ? TEXTOS.en : TEXTOS.es; }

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
      tecla: "R",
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
    var cab = api.cabecera({ miga: [t.inicio, t.titulo], derecha: [api.volver(function () { api.alHub(); })] });
    this.subtitulo = el("p", "sub-entrenamiento", t.subtitulo(this.nivel));
    var banda = el("div", "banda-entrenamiento",
      el("h2", "px24 txt-duro", t.titulo),
      this.subtitulo);

    var tuya = el("div", "zona-entrenamiento");
    this.zonaRival = el("div", "zona-entrenamiento rival");
    this.selector = el("div", "arena-entrenamiento");
    this.pintarArena();

    var configurar = api.boton(t.configurar, function () { self.configurar(); }, { tecla: "C", clase: "config-entrenamiento" });
    configurar.dataset.foco = "configurar";
    var empezar = api.boton(t.empezar, function () { self.empezar(); }, { rol: "primario", tecla: "ENTER" });
    empezar.dataset.foco = "primario";
    // WATCH BATTLE: your team is handled by the CPU (at its max) against the rival; you only watch
    var ver = api.boton(t.ver, function () { self.empezar(true); }, { tecla: "V", clase: "config-entrenamiento ver-entrenamiento" });
    ver.dataset.foco = "ver";
    // MULTIPLAYER BATTLE: only if SETTINGS › MULTIPLAYER is on (P2 hooks in later)
    var multiOn = !!(window.__PR_MULTIJUGADOR && window.__PR_MULTIJUGADOR.activo());
    var multi = api.boton(t.multi, function () { self.empezar(false, true); }, {
      tecla: "M",
      clase: "config-entrenamiento multi-entrenamiento",
      etiqueta: multiOn ? t.multi : t.multiOff,
    });
    multi.dataset.foco = "multi";
    multi.disabled = !multiOn;
    var acciones = el("div", "acciones-entrenamiento sombra-chica", empezar, multi, ver, configurar);

    this.raiz = el("div", "escenario historia-c entrenamiento-pantalla",
      api.fondo(),
      el("div", "banda-ctx", null),
      cab,
      banda,
      tuya,
      this.selector,
      this.zonaRival,
      acciones);
    this.raiz.querySelector(".banda-ctx").setAttribute("data-forma", "| /");

    api.montar(this.raiz);
    this.repintarTuya = api.tuEquipo(tuya);
    this.pintarRival();
    // On returning from your team's editor the levels may have changed
    var soltarHistoria = api.historia.alCambiar(function () {
      if (!self.editando && self.raiz.isConnected) self.pintarRival();
    });
    api.ponerPantalla({
      teclado: function (e) { self.teclado(e); },
      soltar: function () { soltarHistoria(); },
    });
    api.formar(this.raiz);
    empezar.focus({ preventScroll: true });
  };

  Pantalla.prototype.pintarRival = function () {
    var api = this.api;
    var self = this;
    this.nivel = api.nivel();
    var sub = textos().subtitulo(this.nivel); if (this.subtitulo.textContent !== sub) this.subtitulo.textContent = sub;
    var estado = estadoRival(api, this.s.rival(this.nivel), this.nivel);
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
    }, { conMovimientos: true });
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

  Pantalla.prototype.pintarArena = function () {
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
      self.pintarArena();
    };
    // With data-foco it is reachable with the gamepad; on changing, focus stays on the same arrow
    var flecha = function (texto, paso, foco, etiqueta) {
      var b = api.boton(texto, function () {
        mover(paso);
        var nueva = self.selector.querySelector('[data-foco="' + foco + '"]');
        if (nueva && document.activeElement === document.body) nueva.focus({ focusVisible: true });
      }, { chico: true, clase: "flecha-arena", etiqueta: etiqueta });
      b.dataset.foco = foco;
      return b;
    };
    var antes = flecha("‹", -1, "arena-antes", t.anterior);
    var despues = flecha("›", 1, "arena-despues", t.siguiente);
    this.selector.replaceChildren(
      el("span", "ti", t.arena),
      antes,
      el("span", "nombre-arena-entrenamiento", api.mapa(actual)),
      despues);
    this.mover = mover;
    if (this.raiz) api.formar(this.selector);
  };

  // Rules modal: same shape as SETTINGS (rows with title, explanation and control)
  Pantalla.prototype.configurar = function () {
    var api = this.api;
    var t = textos();
    var s = this.s;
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
        var b = api.boton(t.modos[modo], function () { s.guardarConfig({ oponentes: modo }); pintarModo(); },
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
        var b = api.boton(t.modos[modo], function () { s.guardarConfig({ equipo: modo }); pintarEquipo(); },
          { chico: true, clase: "interruptor" + (elegido ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(elegido));
        return b;
      }));
      if (opcionesEquipo.isConnected) api.formar(opcionesEquipo);
      if (antes >= 0 && opcionesEquipo.children[antes]) opcionesEquipo.children[antes].focus({ preventScroll: true });
    };
    pintarEquipo();

    api.modal(this.raiz, {
      titulo: t.config,
      clase: "cuadro-ajustes cuadro-entrenamiento",
      cuerpo: [fila(t.dano, t.danoQue, dano), fila(t.ia, t.iaQue, opcionesIa), fila(t.oponentes, t.oponentesQue, opcionesModo), fila(t.equipo, t.equipoQue, opcionesEquipo)],
    });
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
    };
    var tecla = e.key.toLowerCase();
    if (e.key === "Escape") { e.preventDefault(); this.api.alHub(); }
    else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) tocar("primario");
    else if (tecla === "e") tocar("editar");
    else if (tecla === "r") tocar("editar-rival");
    else if (tecla === "c") tocar("configurar");
    else if (tecla === "v") tocar("ver");
    else if (tecla === "m") tocar("multi");
  };

  window.__PR_ENTRENAMIENTO = {
    abrir: function (api) {
      if (!window.__PR_ENTRENO) return;
      new Pantalla(api, window.__PR_ENTRENO).mostrar();
    },
  };
})();
