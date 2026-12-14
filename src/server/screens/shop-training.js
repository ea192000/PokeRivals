// Shop, «Training» tab (user, 13/12/2026): 6 vitamins, the Ability Patch (passives-ui.js), the Fresh-Start Mochi and
// 21 mints. It is the shop's first tab. The data and the rules
// are in nature-data.js (shared with the server); the shop (index.js) asks this file for the cards, the sheet, the
// «who?» list and the confirmation, like the Ability Patch (passives-ui.js). Bought and used on the spot on a Pokémon
// of the collection: they never go to the inventory. Server: «usarEntrenamiento» (local-server.js).
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      pestana: "ENTRENAMIENTO",
      nota: "Se compran y se usan en el momento en un Pokémon de tu colección: las mentas cambian la naturaleza; las vitaminas y el Mochi Reinicio, el esfuerzo; el Parche Habilidad desbloquea otra habilidad.",
      // Gym card, «SHOP:» list (end-summary.js)
      gimnasio: { vitaminas: function (n) { return n + " vitaminas"; }, mentas: function (n) { return n + " mentas"; }, parche: "Parche Habilidad" },
      stats: { ps: "PS", ataque: "Ataque", defensa: "Defensa", ataqueEspecial: "Ataque Especial", defensaEspecial: "Defensa Especial", velocidad: "Velocidad" },
      vitaminas: { ps: "Más PS", ataque: "Proteína", defensa: "Hierro", ataqueEspecial: "Calcio", defensaEspecial: "Zinc", velocidad: "Carburante" },
      menta: function (nat) { return "Menta " + nat; },
      mochi: "Mochi Reinicio",
      queSeCompra: function (nom) { return (/^(Menta|Proteína)/.test(nom) ? "la " : "el ") + nom; },
      queSeCompraMochi: "el Mochi Reinicio",
      etiqueta: { menta: "MENTA", vitamina: "VITAMINA", mochi: "ENTRENAMIENTO" },
      efecto: {
        menta: function (nat, mas, menos) {
          return mas
            ? "Cambia la naturaleza de un Pokémon de tu colección a " + nat + ": " + mas + " +10 % y " + menos + " −10 %. Se usa al comprarla."
            : "Cambia la naturaleza de un Pokémon de tu colección a " + nat + ": no sube ni baja ninguna estadística. Se usa al comprarla.";
        },
        vitamina: function (stat, p) {
          return "Suma " + p + " Puntos de Esfuerzo de " + stat + " a un Pokémon de tu colección. Se usa al comprarla.";
        },
        mochi: "Deja en 0 todos los Puntos de Esfuerzo de un Pokémon de tu colección. Se usa al comprarlo.",
      },
      cuantos: function (n) { return n > 0 ? (n === 1 ? "1 Pokémon puede usarlo." : n + " Pokémon pueden usarlo.") : "Ninguno de tu colección puede usarlo."; },
      cuantas: "Cuántas vitaminas",
      ninguno: "Ninguno de tu colección puede usarlo.",
      elegiA: "Elige a quién.",
      quien: "¿A QUIÉN?",
      aQuien: function (obj, pk, p) { return "¿Usas " + obj + " en " + pk + " por " + p + " de oro?"; },
      cambio: {
        menta: function (antes, despues) { return "Su naturaleza pasa de " + antes + " a " + despues + "."; },
        vitamina: function (n, stat, a, b) { return "Suma " + n + " de esfuerzo en " + stat + " (" + a + " → " + b + ")."; },
        mochi: function (t) { return "Pierde sus " + t + " Puntos de Esfuerzo."; },
      },
      exito: {
        menta: function (pk, nat) { return "¡" + pk + " ahora tiene naturaleza " + nat + "!"; },
        vitamina: function (pk, n, stat) { return "¡" + pk + " sumó " + n + " de esfuerzo en " + stat + "!"; },
        mochi: function (pk) { return "¡" + pk + " volvió a 0 de esfuerzo!"; },
      },
      yaNo: function (pk) { return pk + " ya no puede usarlo: no se cobró nada."; },
      esfuerzo: "ESFUERZO",
    },
    en: {
      pestana: "TRAINING",
      nota: "Bought and used on the spot on a Pokémon of your collection: mints change the nature; vitamins and the Fresh-Start Mochi, the effort; the Ability Patch unlocks another ability.",
      gimnasio: { vitaminas: function (n) { return n + " vitamins"; }, mentas: function (n) { return n + " mints"; }, parche: "Ability Patch" },
      stats: { ps: "HP", ataque: "Attack", defensa: "Defense", ataqueEspecial: "Sp. Atk", defensaEspecial: "Sp. Def", velocidad: "Speed" },
      vitaminas: { ps: "HP Up", ataque: "Protein", defensa: "Iron", ataqueEspecial: "Calcium", defensaEspecial: "Zinc", velocidad: "Carbos" },
      menta: function (nat) { return nat + " Mint"; },
      mochi: "Fresh-Start Mochi",
      queSeCompra: function (nom) { return "the " + nom; },
      queSeCompraMochi: "the Fresh-Start Mochi",
      etiqueta: { menta: "MINT", vitamina: "VITAMIN", mochi: "TRAINING" },
      efecto: {
        menta: function (nat, mas, menos) {
          return mas
            ? "Changes the nature of a Pokémon of your collection to " + nat + ": " + mas + " +10% and " + menos + " −10%. Used on purchase."
            : "Changes the nature of a Pokémon of your collection to " + nat + ": no stat goes up or down. Used on purchase.";
        },
        vitamina: function (stat, p) {
          return "Adds " + p + " " + stat + " Effort Points to a Pokémon of your collection. Used on purchase.";
        },
        mochi: "Sets all the Effort Points of a Pokémon of your collection to 0. Used on purchase.",
      },
      cuantos: function (n) { return n > 0 ? (n === 1 ? "1 Pokémon can use it." : n + " Pokémon can use it.") : "None of your collection can use it."; },
      cuantas: "How many vitamins",
      ninguno: "None of your collection can use it.",
      elegiA: "Choose who.",
      quien: "WHO?",
      aQuien: function (obj, pk, p) { return "Use " + obj + " on " + pk + " for " + p + " gold?"; },
      cambio: {
        menta: function (antes, despues) { return "Its nature goes from " + antes + " to " + despues + "."; },
        vitamina: function (n, stat, a, b) { return "Adds " + n + " " + stat + " effort (" + a + " → " + b + ")."; },
        mochi: function (t) { return "It loses its " + t + " Effort Points."; },
      },
      exito: {
        menta: function (pk, nat) { return pk + " now has a " + nat + " nature!"; },
        vitamina: function (pk, n, stat) { return pk + " gained " + n + " " + stat + " effort!"; },
        mochi: function (pk) { return pk + " is back to 0 effort!"; },
      },
      yaNo: function (pk) { return pk + " can no longer use it: nothing was charged."; },
      esfuerzo: "EFFORT",
    },
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "es"; }
  function tx() { return TEXTOS[lang()]; }
  function N() { return window.__PR_NATURALEZAS; }
  function it(id) { return N() ? N().itemTienda(id) : null; }
  function natNombre(id) { return N().nombre(id, lang()); }

  function nombre(i) {
    var t = tx();
    if (i.k === "menta") return t.menta(natNombre(i.naturaleza));
    if (i.k === "vitamina") return t.vitaminas[i.stat];
    return t.mochi;
  }
  function abierto(estado, i) {
    var med = estado && estado.progreso ? estado.progreso.medallas : 0;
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
      return c.vitamina(n, tx().stats[i.stat], a, a + n);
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
      if (window.__PR_PASIVAS && window.__PR_PASIVAS.DESDE_PARCHE === medalla) r.push(t.parche);
      if (D.mochi === medalla) r.push(tx().mochi);
      if (D.menta === medalla) r.push(t.mentas(N().idsMentas().length));
      return r;
    },
    chicas: function () { return N() ? N().idsMentas() : []; },
    icono: function (id) { var i = it(id); return i ? i.icono : ""; },
    // m = the shop when it is the detail panel: vitamins then use its ×1/×5/×10 amount, and with a Pokémon chosen
    // only the ones that still add EV are charged (same rule as the server)
    oferta: function (id, estado, m) {
      var i = it(id);
      if (!i) return null;
      var cant = m && i.k === "vitamina" ? Math.max(1, Math.min(N().MAX_VITAMINAS, m.cantidad | 0)) : 1;
      var x = cant > 1 ? elegido(m, i) : null;
      var usadas = x ? Math.max(1, N().vitaminasUtiles(x.ev, i.stat, cant).usadas) : cant;
      return { id: id, nombre: nombre(i), o: null, precio: i.precio * usadas, cantidad: cant, usadas: usadas, abierto: abierto(estado, i), tiene: 0, desde: i.desde };
    },
    // Only vitamins are bought ×1 / ×5 / ×10
    conCantidad: function (id) { var i = it(id); return !!(i && i.k === "vitamina"); },
    cuantas: function () { return tx().cuantas; },
    // Small card of a mint: a tag in the mint's colour with the nature's name (instead of the type)
    chip: function (id, k) {
      var i = it(id);
      if (!i || i.k !== "menta") return null;
      var c = k("span", { class: "chip-tipo chip-menta", "data-forma": "/ /" }, natNombre(i.naturaleza).toUpperCase());
      c.style.setProperty("--tipo", i.color);
      return c;
    },
    queSeCompra: function (id) {
      var i = it(id);
      return i.k === "mochi" ? tx().queSeCompraMochi : tx().queSeCompra(nombre(i));
    },
    etiqueta: function (id) { return tx().etiqueta[it(id).k]; },
    efecto: function (id) {
      var i = it(id), t = tx();
      if (i.k === "menta") {
        var d = N().datos[i.naturaleza];
        return t.efecto.menta(natNombre(i.naturaleza), d.mas ? t.stats[d.mas] : null, d.menos ? t.stats[d.menos] : null);
      }
      if (i.k === "vitamina") return t.efecto.vitamina(t.stats[i.stat], N().TIENDA.puntos);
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
      return [h.k("span", { class: "ti" }, t.quien), lista];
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
      if (i.k === "vitamina") return e.vitamina(x.nombre, p ? p.n : N().TIENDA.puntos, tx().stats[i.stat]);
      return e.mochi(x.nombre);
    },
    fallo: function (x, r, generico) {
      pendiente = null;
      return r && r.motivo === "nada" ? tx().yaNo(x.nombre) : generico(r);
    },
  };
})();
