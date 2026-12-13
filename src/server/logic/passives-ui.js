// Passives interface (pasivas.js). Separate from the attacks; index.js only calls it:
// - Team card: gold button with the passive set, between the types and the attacks. It ends
//   before the level-up button (which changes width), so it is measured when painted.
// - Editor panel (mark { k: "pasiva", hueco }): the unlocked ones, and below, if any are missing,
//   a collapsible "OBTAINED WITH ABILITY PATCH" with those it does not have yet, disabled.
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      titulo: function (pk) { return "HABILIDAD · " + pk; },
      regla: "Es de este equipo: en otros equipos puede llevar otra.",
      boton: function (pk, p) { return "Habilidad de " + pk + ": " + p + ". Cambiarla"; },
      buscar: "BUSCAR", buscarAria: "Buscar una habilidad",
      nada: "Ninguna habilidad con ese nombre.",
      puesta: "PUESTA", sale: "SALE", entra: "ENTRA",
      cuando: function (t) { return "Cuándo: " + t; },
      seObtienen: "SE OBTIENEN CON PARCHE HABILIDAD",
    },
    en: {
      titulo: function (pk) { return "ABILITY · " + pk; },
      regla: "It belongs to this team: other teams can carry a different one.",
      boton: function (pk, p) { return pk + "'s ability: " + p + ". Change it"; },
      buscar: "SEARCH", buscarAria: "Search an ability",
      nada: "No ability with that name.",
      puesta: "SET", sale: "OUT", entra: "IN",
      cuando: function (t) { return "When: " + t; },
      seObtienen: "OBTAINED WITH ABILITY PATCH",
    },
  };
  function tx() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }
  function P() { return window.__PR_PASIVAS; }
  function SRV() { return window.__PR_PASIVAS_SRV; }
  function formar(n) { if (window.__PR_UI && window.__PR_UI.formar && n.isConnected) window.__PR_UI.formar(n); }
  function normalizar(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

  function el(tag, clase, attrs) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    for (var i = 3; i < arguments.length; i++) {
      var h = arguments[i];
      if (h === null || h === undefined || h === false) continue;
      e.append(h);
    }
    return e;
  }

  // ---------- Card button ----------

  var MARGEN = 6;
  // The width reaches the level-up button (or the NEW banner, if further left)
  function ajustar(b) {
    var tj = b.closest(".tj");
    if (!tj) return;
    var limite = tj.clientWidth - 10;
    [".subir", ".marca.nuevos-tj"].forEach(function (sel) {
      var x = tj.querySelector(sel);
      if (x && x.offsetParent) limite = Math.min(limite, x.offsetLeft);
    });
    var ancho = Math.max(40, Math.floor(limite - MARGEN - b.offsetLeft)) + "px";
    if (b.style.width !== ancho) b.style.width = ancho;
    b.style.opacity = "";
    formar(b);
  }
  var medir = window.ResizeObserver ? new ResizeObserver(function (cambios) {
    for (var i = 0; i < cambios.length; i++) ajustar(cambios[i].target);
  }) : null;

  function abierta(ed, hueco) {
    var m = ed.estado.marca;
    return !!m && m.k === "pasiva" && m.hueco === hueco;
  }
  function marcar(ed, hueco) {
    ed.poner(Object.assign({}, ed.estado, {
      marca: abierta(ed, hueco) ? null : { k: "pasiva", hueco: hueco },
      confirmando: null,
      animar: null,
    }), void 0, "pas:" + hueco);
  }

  // ed: the editor; hueco: slot in the team; miembro: the Pokémon from the collection; enviando: busy
  function boton(ed, hueco, miembro, enviando) {
    if (!P() || !SRV() || !miembro || miembro.slot === undefined) return null;
    var d = SRV().de(miembro.slot);
    if (!d || !d.pasiva) return null;
    var nom = P().nombre(d.pasiva), on = abierta(ed, hueco);
    var b = el("button", "pr-pasiva" + (on ? " marcado" : ""), {
      type: "button", "data-forma": "/ /", "data-foco": "pas:" + hueco,
      "aria-pressed": String(on), "aria-label": tx().boton(ed.nombre(miembro.key), nom),
    }, el("span", "pr-pasiva-txt", null, nom));
    b.disabled = !!enviando;
    b.addEventListener("click", function () { marcar(ed, hueco); });
    // Transparent (not hidden: it must be able to receive focus) until it has its width
    if (medir) {
      b.style.opacity = "0";
      medir.observe(b);
    }
    return b;
  }

  // ---------- Editor panel ----------

  function comparar(d, id) {
    var t = tx(), puesta = d.pasiva, otra = id && id !== puesta ? id : null;
    var info = P().texto(otra || puesta);
    var fila = function (quien, clase, pid) {
      return el("div", "cmp-fila pr-cmp-fila", null, el("span", "quien " + clase, null, quien), el("b", null, null, P().nombre(pid)));
    };
    return [
      fila(t.sale, "sale", puesta),
      otra ? fila(t.entra, "entra", otra) : null,
      info.que ? el("p", "cmp-txt", null, info.que) : null,
      info.cuando ? el("p", "cmp-txt gris", null, t.cuando(info.cuando)) : null,
    ];
  }

  // The same padlock as "unlocked at higher level", in pixels.
  var CANDADO = ["..XXXXX..", ".XX...XX.", ".X.....X.", ".X.....X.", "XXXXXXXXX", "XXXX.XXXX", "XXX...XXX", "XXXX.XXXX", "XXXXXXXXX"];
  function candado() {
    var sombras = [];
    CANDADO.forEach(function (fila, y) {
      for (var x = 0; x < fila.length; x++) if (fila.charAt(x) === "X") sombras.push(x + "px " + y + "px 0 currentColor");
    });
    var punto = el("i");
    punto.style.boxShadow = sombras.join(",");
    return el("span", "pr-candado", { "aria-hidden": "true" }, punto);
  }

  function panel(ed, h) {
    var marca = ed.estado.marca;
    if (!marca || marca.k !== "pasiva" || !P() || !SRV()) return null;
    var miembro = ed.delHueco(marca.hueco);
    var d = miembro && SRV().de(miembro.slot);
    if (!d) return null;
    var t = tx();
    var det = h.rm("comparar");
    var ver = function (id) { det.ver(comparar(d, id)); };
    ver(null);

    // Species order (hidden first). The unlocked ones on top; the missing ones,
    // if any, go in a collapsible like the one for attacks unlocked at higher levels.
    var deLaEspecie = P().deEspecie(d.dex);
    var orden = deLaEspecie.filter(function (id) { return d.pasivas.indexOf(id) !== -1; });
    if (orden.length > 3) orden.sort(function (a, b) { return P().nombre(a).localeCompare(P().nombre(b)); });
    var faltan = deLaEspecie.filter(function (id) { return d.pasivas.indexOf(id) === -1; });
    var uiPas = (ed.ui.prPas && ed.ui.prPas.slot === d.slot) ? ed.ui.prPas : null;
    var busqueda = uiPas ? uiPas.busqueda : "";
    var verFaltan = !!(uiPas && uiPas.ver);
    var lista = el("div", "candidatos");

    function guardar(busq, ver) {
      busqueda = busq;
      verFaltan = ver;
      ed.ponerUi({ prPas: { slot: d.slot, busqueda: busqueda, ver: verFaltan } }, false);
    }

    function fila(id) {
      var puesta = id === d.pasiva;
      var b = el("button", "cand pr-cand-pasiva" + (puesta ? " puesto" : ""), {
        type: "button", "data-forma": "/16 /16", "data-foco": "pas-cand:" + id,
      }, el("span", "txt", null, el("span", "nom", null, el("b", null, null, P().nombre(id))), el("small", null, null, P().texto(id).que)));
      b.addEventListener("click", function () {
        if (!puesta) SRV().equipar(d.slot, id);
      });
      h.im(b, function () { ver(id); }, function () { ver(null); });
      return el("div", "caja", null, b, puesta ? el("span", "marca", { "data-forma": "/ /" }, t.puesta) : null);
    }
    // It is visible and can be read; tapping it goes to the shop with the Ability Patch selected
    function filaBloqueada(id) {
      var tienda = window.__PR_A_TIENDA && window.__PR_PARCHE ? window.__PR_A_TIENDA(ed) : null;
      var b = el(tienda ? "button" : "div", "cand bloqueado pr-cand-pasiva", tienda ? { type: "button", "data-forma": "/16 /16", "data-foco": "pas-bloq:" + id } : { "data-forma": "/16 /16", "aria-disabled": "true" },
        el("span", "txt", null, el("span", "nom", null, el("b", null, null, P().nombre(id))), el("small", null, null, P().texto(id).que)));
      if (tienda) b.addEventListener("click", function () { tienda({ id: window.__PR_PARCHE.ID, slot: d.slot }); });
      return el("div", "caja", null, b);
    }
    function plegado() {
      if (!faltan.length) return null;
      var nombres = faltan.map(function (id) { return P().nombre(id); }).join(", ");
      var b = el("button", "plegado", {
        type: "button", "data-forma": "/ /", "data-foco": "pas-bloqueadas",
        "aria-expanded": String(verFaltan),
      }, candado(), t.seObtienen + " · " + faltan.length, el("span", "der", null, nombres));
      b.addEventListener("click", function () {
        guardar(busqueda, !verFaltan);
        pintarLista();
      });
      return b;
    }
    function pintarLista() {
      var q = normalizar(busqueda.trim());
      var ids = q ? orden.filter(function (id) { return normalizar(P().nombre(id)).indexOf(q) !== -1; }) : orden;
      var hijos = ids.length ? ids.map(fila) : [el("p", "nada", null, t.nada)];
      var pl = plegado();
      if (pl) hijos.push(pl);
      if (verFaltan) faltan.forEach(function (id) { hijos.push(filaBloqueada(id)); });
      lista.replaceChildren.apply(lista, hijos);
      formar(lista);
    }
    pintarLista();

    var entrada = el("input", null, {
      type: "search", placeholder: t.buscar, maxlength: "20", spellcheck: "false",
      autocomplete: "off", "aria-label": t.buscarAria, "data-foco": "buscar-pas",
    });
    entrada.value = busqueda;
    entrada.addEventListener("input", function () {
      guardar(entrada.value.slice(0, 20), verFaltan);
      pintarLista();
    });

    return h.em(ed, {
      titulo: t.titulo(ed.nombre(miembro.key).toUpperCase()),
      regla: t.regla,
      clase: "panel-pasivas",
      derecha: [el("label", "buscar", { "data-forma": "/ /" }, entrada)],
    }, el("div", "desliza pr-desliza-pasivas", { "data-clave": "pas:" + d.slot + ":" + (verFaltan ? "1" : "0") }, lista), det.el);
  }

  // ---------- Pokédex ----------
  // Under the move set: only the species' first one (the hidden one if it has one). It does not change with what
  // the specimen carries. Megas show their own.

  function dex(nro) {
    if (!P()) return null;
    var id = nro >= 9000 ? P().deEspecie(nro - 9000)[0] : nro >= 7000 ? P().deMega(nro) : P().deEspecie(nro)[0];
    if (!id) return null;
    var nom = P().nombre(id);
    return el("div", "seccion-dex pr-hab-dex", null,
      el("span", "etiqueta", null, document.documentElement.lang === "en" ? "MAIN ABILITY" : "HABILIDAD PRINCIPAL"),
      el("ul", "movs-pk", null, el("li", "mov-pk pr-hab-pk", null,
        el("i", "tipo-punto"), el("span", null, null, nom), el("i", "tipo-punto"))));
  }

  window.__PR_PASIVAS_UI = {
    boton: boton,
    panel: panel,
    dex: dex,
  };

  // ---------- Market: Ability Patch ----------
  // Consumables card before the Rainbow Dust; it is bought and used on a Pokémon, like the Dust.
  // The market (FS in index.js) calls here when the card is the patch's (id PARCHE).

  var PARCHE = -3;
  var TEXTOS_PARCHE = {
    es: {
      nombre: "Parche Habilidad",
      queSeCompra: "el Parche Habilidad",
      etiqueta: "HABILIDADES",
      efecto: function () { return "Le desbloquea otra habilidad al azar a un Pokémon de tu colección, que la puede elegir desde el equipo. Se usa al comprarlo."; },
      cuantos: function (n) { return n > 0 ? (n === 1 ? "1 Pokémon puede aprender otra habilidad." : n + " Pokémon pueden aprender otra habilidad.") : "Ninguno puede aprender otra habilidad."; },
      ninguno: "Todos tus Pokémon ya tienen todas sus habilidades.",
      elegiA: "Elige a quién.",
      quien: "¿A QUIÉN?",
      aQuien: function (pk, p) { return "¿Usas el Parche Habilidad en " + pk + " por " + p + " de oro?"; },
      noSeDeshace: "Aprende una habilidad nueva al azar de las que le faltan.",
      aprendio: function (pk, h) { return "¡" + pk + " ha aprendido la habilidad " + h + "!"; },
      yaTiene: function (pk) { return pk + " ya tiene todas sus habilidades: no se cobró nada."; },
    },
    en: {
      nombre: "Ability Patch",
      queSeCompra: "the Ability Patch",
      etiqueta: "ABILITIES",
      efecto: function () { return "Unlocks another random ability for a Pokémon in your collection, which it can pick from the team. Used on purchase."; },
      cuantos: function (n) { return n > 0 ? (n === 1 ? "1 Pokémon can learn another ability." : n + " Pokémon can learn another ability.") : "None can learn another ability."; },
      ninguno: "All your Pokémon already have all their abilities.",
      elegiA: "Choose who.",
      quien: "WHO?",
      aQuien: function (pk, p) { return "Use the Ability Patch on " + pk + " for " + p + " gold?"; },
      noSeDeshace: "It learns a random new ability among the ones it is missing.",
      aprendio: function (pk, h) { return pk + " learned the ability " + h + "!"; },
      yaTiene: function (pk) { return pk + " already has all its abilities: nothing was charged."; },
    },
  };
  function tp() { return TEXTOS_PARCHE[document.documentElement.lang === "en" ? "en" : "es"]; }
  function precio() { return P() ? P().PRECIO_PARCHE : 500; }

  // Those in the collection that still have something left to unlock (like yS: higher level first)
  function candidatos(m) {
    if (!SRV()) return [];
    return m.o.coleccion().filter(function (x) {
      var d = SRV().de(x.slot);
      return d && d.bloqueadas.length > 0;
    }).sort(function (a, b) { return b.nivel - a.nivel || a.slot - b.slot; });
  }
  function elegido(m) {
    var c = candidatos(m);
    for (var i = 0; i < c.length; i++) if (c[i].slot === m.paraParche) return c[i];
    return null;
  }

  window.__PR_PARCHE = {
    ID: PARCHE,
    oferta: function (estado) {
      var desde = P() ? P().DESDE_PARCHE : 5, med = estado && estado.progreso ? estado.progreso.medallas : 0;
      return { id: PARCHE, nombre: tp().nombre, o: null, precio: precio(), cantidad: 1, abierto: !!(med & (1 << (desde - 1))), tiene: 0, desde: desde };
    },
    queSeCompra: function () { return tp().queSeCompra; },
    etiqueta: function () { return tp().etiqueta; },
    efecto: function () { return tp().efecto(); },
    cuantos: function (m) { return tp().cuantos(candidatos(m).length); },
    // Why it cannot be bought now (or null); the market already checked the gold
    traba: function (m) {
      if (!candidatos(m).length) return tp().ninguno;
      return elegido(m) ? null : tp().elegiA;
    },
    // Title and list of whom to use it on (same styles as the Rainbow Dust's)
    seccion: function (m, h) {
      var c = candidatos(m), t = tp();
      var lista = !c.length ? h.k("p", { class: "nota" }, t.ninguno) : h.k("div", {
        class: "brillo-market",
        role: "listbox",
        "aria-label": t.quien,
      }, ...c.map(function (x) {
        var on = x.slot === m.paraParche;
        var b = h.k("button", {
          class: "cand-brillo" + (on ? " elegido" : ""),
          type: "button",
          role: "option",
          "aria-selected": String(on),
          "data-foco": "parche:" + x.slot,
        }, h.jp((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(x)) || x.key, "frente", h.DS, !!x.shiny), h.k("span", { class: "nv" }, h.nv + " ", h.k("b", {}, String(x.nivel))));
        b.addEventListener("click", function () {
          if (m.paraParche !== x.slot) h.grito(x.key);
          m.paraParche = x.slot;
          m.pintarFicha();
          formar(m.ficha);
          var f = m.ficha.querySelector('[data-foco="parche:' + x.slot + '"]');
          if (f) f.focus({ preventScroll: true });
        });
        return b;
      }));
      return [h.k("span", { class: "ti" }, t.quien), lista];
    },
    confirmar: function (m, h, oferta, costo, oro) {
      var x = elegido(m);
      if (!x) return;
      var t = tp(), c = h.W().confirmar;
      var boton = h.pr(h.W().ficha.verbos.comprarYUsar, function () {
        cuadro.cerrar();
        m.comprar(oferta, costo, x);
      });
      var cuadro = h.Ec(m.el, {
        titulo: t.nombre.toUpperCase(),
        clase: "cuadro-compra",
        cuerpo: [
          h.k("div", { class: "fila-compra" }, h.jp((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(x)) || x.key, "frente", h.DS, !!x.shiny), h.k("p", {}, t.aQuien(x.nombre, costo))),
          h.k("p", { class: "nota" }, c.teQuedan(oro - costo) + " " + t.noSeDeshace),
        ],
        acciones: [boton],
      });
    },
    aprendio: function (x) {
      var u = SRV() && SRV().ultimoParche();
      return tp().aprendio(x.nombre, u ? P().nombre(u.pasiva) : "");
    },
    fallo: function (x, r, generico) {
      return r && r.motivo === "nada" ? tp().yaTiene(x.nombre) : generico(r);
    },
  };
})();
