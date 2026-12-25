// Shop, «Training» tab: 6 vitamins, the Ability Patch (passives-ui.js), the Fresh-Start Mochi and
// 21 mints. It is the shop's first tab. The data and the rules
// are in nature-data.js (shared with the server); the shop (index.js) asks this file for the cards, the sheet, the
// «who?» list and the confirmation, like the Ability Patch (passives-ui.js). Bought and used on the spot on a Pokémon
// of the collection: they never go to the inventory. Server: «usarEntrenamiento» (local-server.js).
(function () {
  "use strict";

  // Texts: src/languages, section "shopTraining". The names of the vitamins, mints and Mochi are items (section
  // "items", by their negative ids) and the stats, section "stats".
  var tx = window.PR_IDIOMA.dicc("shopTraining");
  function stat(k) { return (window.PR_IDIOMA.seccion("stats") || {})[k] || k; }
  function N() { return window.__PR_NATURALEZAS; }
  function it(id) { return N() ? N().itemTienda(id) : null; }
  function natNombre(id) { return N().nombre(id); }

  function nombre(i) { return window.PR_IDIOMA.t("items." + i.id) || ""; }
  function abierto(estado, i) {
    var med = estado && estado.progreso ? estado.progreso.medallas : 0;
    // NEW GAME +: open from the start
    if (estado && estado.progreso && estado.progreso.newGamePlus > 0) return true;
    return !!(med & (1 << (i.desde - 1)));
  }
  // Collection members it serves, highest level first (like the Ability Patch)
  function candidatos(m, i) {
    return m.o.coleccion().filter(function (x) { return N().sirveEn(i, x); })
      .sort(function (a, b) { return b.nivel - a.nivel || a.slot - b.slot; });
  }
  function elegido(m, i) {
    var c = candidatos(m, i);
    for (var j = 0; j < c.length; j++) if (c[j].slot === m.paraEntrenar) return c[j];
    return null;
  }
  function detalle(i, x, cant) {
    var c = tx().cambio;
    if (i.k === "menta") return c.menta(natNombre(x.naturaleza), natNombre(i.naturaleza));
    if (i.k === "vitamina") {
      var a = (x.ev && x.ev[i.stat]) | 0, n = N().vitaminasUtiles(x.ev, i.stat, cant || 1).suma;
      return c.vitamina(n, stat(i.stat), a, a + n);
    }
    return c.mochi(N().total(x.ev));
  }

  var pendiente = null;

  window.__PR_TIENDA_ENT = {
    PESTANA: "entrenamiento",
    es: function (id) { return !!it(id); },
    titulo: function () { return tx().pestana; },
    nota: function () { return tx().nota; },
    // Big cards: the 6 vitamins, the Ability Patch (its own plugin) and the Mochi last
    grandes: function () {
      var g = N() ? N().idsGrandes() : [];
      if (window.__PR_PARCHE && g.length) g.splice(g.length - 1, 0, window.__PR_PARCHE.ID);
      return g;
    },
    // What medal «medalla» opens in this tab, for the gym card's «SHOP:» list
    gimnasio: function (medalla) {
      var t = tx().gimnasio, D = N() ? N().TIENDA.desde : {}, r = [];
      if (D.vitamina === medalla) r.push(t.vitaminas(N().idsGrandes().length - 1));
      if (window.__PR_PASIVAS && window.__PR_PARCHE && window.__PR_PASIVAS.DESDE_PARCHE === medalla) r.push(window.PR_IDIOMA.t("items." + window.__PR_PARCHE.ID) || "");
      if (D.mochi === medalla) r.push(nombre(it(N().idsGrandes().filter(function (id) { return it(id).k === "mochi"; })[0])));
      if (D.menta === medalla) r.push(t.mentas(N().idsMentas().length));
      return r;
    },
    chicas: function () { return N() ? N().idsMentas() : []; },
    icono: function (id) { var i = it(id); return i ? i.icono : ""; },
    // m = the shop when it is the detail panel: vitamins then use its amount, and with a Pokémon chosen
    // only the ones that still add EV are charged (same rule as the server)
    oferta: function (id, estado, m) {
      var i = it(id);
      if (!i) return null;
      var cant = m && i.k === "vitamina" ? Math.max(1, Math.min(N().MAX_VITAMINAS, m.cantidad | 0)) : 1;
      var x = cant > 1 ? elegido(m, i) : null;
      var usadas = x ? Math.max(1, N().vitaminasUtiles(x.ev, i.stat, cant).usadas) : cant;
      return { id: id, nombre: nombre(i), o: null, precio: i.precio * usadas, cantidad: cant, usadas: usadas, abierto: abierto(estado, i), tiene: 0, desde: i.desde };
    },
    // Only vitamins are bought several at once
    conCantidad: function (id) { var i = it(id); return !!(i && i.k === "vitamina"); },
    // MAX button: one vitamin's price and how many still add EV to the chosen Pokémon (with none chosen, to an
    // untrained one); null when it is not a vitamin
    precioUno: function (id) { var i = it(id); return i ? i.precio : null; },
    utiles: function (m, id) {
      var i = it(id);
      if (!i || i.k !== "vitamina") return null;
      var x = elegido(m, i);
      return N().vitaminasUtiles(x ? x.ev : null, i.stat, N().MAX_VITAMINAS).usadas;
    },
    cuantas: function () { return tx().cuantas; },
    // Small card of a mint: a tag in the mint's colour with the nature's name (instead of the type)
    chip: function (id, k) {
      var i = it(id);
      if (!i || i.k !== "menta") return null;
      var c = k("span", { class: "chip-tipo chip-menta", "data-forma": "/ /" }, natNombre(i.naturaleza).toUpperCase());
      c.style.setProperty("--tipo", i.color);
      return c;
    },
    queSeCompra: function (id) { return window.PR_IDIOMA.conArticulo("items." + id, "definido"); },
    etiqueta: function (id) { return tx().etiqueta[it(id).k]; },
    efecto: function (id) {
      var i = it(id), t = tx();
      if (i.k === "menta") {
        var d = N().datos[i.naturaleza];
        return d.mas ? t.efecto.menta(natNombre(i.naturaleza), stat(d.mas), stat(d.menos)) : t.efecto.mentaNeutra(natNombre(i.naturaleza));
      }
      if (i.k === "vitamina") return t.efecto.vitamina(stat(i.stat), N().TIENDA.puntos);
      return t.efecto.mochi;
    },
    cuantos: function (m, id) { return tx().cuantos(candidatos(m, it(id)).length); },
    traba: function (m, id) {
      var i = it(id);
      if (!candidatos(m, i).length) return tx().ninguno;
      return elegido(m, i) ? null : tx().elegiA;
    },
    // «Who?» list: the Pokémon it serves, with what they have now
    seccion: function (m, h, id) {
      var i = it(id), c = candidatos(m, i), t = tx();
      var lista = !c.length ? h.k("p", { class: "nota" }, t.ninguno) : h.k("div", {
        class: "brillo-market",
        role: "listbox",
        "aria-label": t.quien,
      }, ...c.map(function (x) {
        var on = x.slot === m.paraEntrenar;
        var b = h.k("button", {
          class: "cand-brillo" + (on ? " elegido" : ""),
          type: "button",
          role: "option",
          "aria-selected": String(on),
          "data-foco": "entrenar:" + x.slot,
        }, h.jp((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(x)) || x.key, "frente", h.DS, !!x.shiny),
          h.k("span", { class: "nv" }, h.nv + " ", h.k("b", {}, String(x.nivel))));
        b.addEventListener("click", function () {
          if (m.paraEntrenar !== x.slot) h.grito(x.key);
          m.paraEntrenar = x.slot;
          m.pintarFicha();
          if (window.__PR_UI && window.__PR_UI.formar) window.__PR_UI.formar(m.ficha);
          var f = m.ficha.querySelector('[data-foco="entrenar:' + x.slot + '"]');
          if (f) f.focus({ preventScroll: true });
        });
        return b;
      }));
      return [h.k("span", { class: "ti" }, t.quien)].concat(c.length ? m.buscador(lista, c, "pokemon") : lista);
    },
    confirmar: function (m, h, oferta, costo, oro) {
      var i = it(oferta.id), x = elegido(m, i);
      if (!i || !x) return;
      var t = tx(), c = h.W().confirmar;
      var boton = h.pr(h.W().ficha.verbos.comprarYUsar, function () {
        cuadro.cerrar();
        // The success line is built from what it has now (the server applies the same rule)
        pendiente = { id: i.id, slot: x.slot, n: i.k === "vitamina" ? N().vitaminasUtiles(x.ev, i.stat, oferta.cantidad).suma : 0 };
        m.comprar(oferta, costo, x);
      });
      // «Protein ×3»: how many are really used (fewer than chosen when the caps are near)
      var cual = oferta.nombre + ((oferta.usadas | 0) > 1 ? " ×" + oferta.usadas : "");
      var cuadro = h.Ec(m.el, {
        titulo: oferta.nombre.toUpperCase(),
        clase: "cuadro-compra",
        cuerpo: [
          h.k("div", { class: "fila-compra" }, h.jp((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(x)) || x.key, "frente", h.DS, !!x.shiny), h.k("p", {}, t.aQuien(cual, x.nombre, costo))),
          h.k("p", { class: "nota" }, c.teQuedan(oro - costo) + " " + detalle(i, x, oferta.cantidad)),
        ],
        acciones: [boton],
      });
    },
    pedido: function (id, x, oferta) {
      return { t: "usarEntrenamiento", objeto: id, slot: x.slot, cantidad: (oferta && oferta.cantidad) || 1 };
    },
    exito: function (x, id) {
      var i = it(id), e = tx().exito, p = pendiente && pendiente.id === id && pendiente.slot === x.slot ? pendiente : null;
      pendiente = null;
      if (i.k === "menta") return e.menta(x.nombre, natNombre(i.naturaleza));
      if (i.k === "vitamina") return e.vitamina(x.nombre, p ? p.n : N().TIENDA.puntos, stat(i.stat));
      return e.mochi(x.nombre);
    },
    fallo: function (x, r, generico) {
      pendiente = null;
      return r && r.motivo === "nada" ? tx().yaNo(x.nombre) : generico(r);
    },
  };
})();
