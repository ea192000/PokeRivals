// Filters and order of the team editor's lists (index.js calls them):
// - Pokémon (bm): TYPE and ORDER (number, level, type, name) with ↑/↓ direction, above the
//   grid. The text search is the game's own.
// - Attacks (Wh): text search, CATEGORY (ALL or the usual ones: melee, ranged…)
//   and ORDER (power, type, class, warning, wait, charges, name) with ↑/↓ direction.
// - Items / berries (_g): text search (same SEARCH control as the header).
// State is kept in ed.ui.prPk / prMov / prObj while the panel is open.
// The drop-down lists use the game's buttons (.pest): they work with mouse, keyboard and
// gamepad (they have data-foco).
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      tipo: "TIPO", orden: "ORDEN", categoria: "CATEGORÍA", todos: "TODOS",
      ordenes: { numero: "NÚMERO", nivel: "NIVEL", tipo: "TIPO", nombre: "NOMBRE", poder: "PODER", clase: "CLASE", aviso: "AVISO", espera: "ESPERA", cargas: "CARGAS" },
      sube: "De menor a mayor", baja: "De mayor a menor",
      buscar: "BUSCAR", buscarAria: "Buscar un ataque", nada: "Ningún ataque con ese filtro.",
      buscarAriaObj: "Buscar un objeto o consumible", nadaObj: "Ningún objeto con ese nombre.",
    },
    en: {
      tipo: "TYPE", orden: "SORT", categoria: "CATEGORY", todos: "ALL",
      ordenes: { numero: "NUMBER", nivel: "LEVEL", tipo: "TYPE", nombre: "NAME", poder: "POWER", clase: "CLASS", aviso: "WINDUP", espera: "COOLDOWN", cargas: "CHARGES" },
      sube: "Ascending", baja: "Descending",
      buscar: "SEARCH", buscarAria: "Search a move", nada: "No move matches that filter.",
      buscarAriaObj: "Search an item or consumable", nadaObj: "No item matches that name.",
    },
  };
  function txt() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }

  var TIPOS = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground",
    "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
  var CLASES = ["fisico", "especial", "estado"];
  var ORDEN_PK = ["numero", "nivel", "tipo", "nombre"];
  var ORDEN_MOV = ["poder", "tipo", "clase", "aviso", "espera", "cargas", "nombre"];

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
  function ui() { return window.__PR_UI || {}; }
  function nombreTipo(t) { return ui().tipo ? ui().tipo(t) : t.toUpperCase(); }
  function chipTipo(t) { return el("span", "chip-tipo", { "data-tipo": t, "data-forma": "/ /" }, nombreTipo(t)); }
  function normalizar(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

  // Drop-down list with the game's buttons: { id, etiqueta, opciones: [{ valor, texto,
  // cuenta?, punto? }], valor, columnas?, alElegir }
  function desplegable(o) {
    var actual = o.opciones.filter(function (x) { return x.valor === o.valor; })[0] || o.opciones[0];
    var conPunto = o.opciones.some(function (x) { return x.punto; });
    var boton = el("button", "pest pr-select", {
      type: "button", "data-forma": "/ /", "data-foco": "pr-" + o.id,
      "aria-haspopup": "listbox", "aria-expanded": "false",
    }, el("small", null, null, o.etiqueta), el("b", null, null, actual ? actual.texto : ""), el("i", "pr-flecha", { "aria-hidden": "true" }, "▾"),
      conPunto ? el("i", "punto-guia", { "aria-hidden": "true" }) : null);
    var lista = el("div", "pr-opciones" + (o.columnas ? " columnas-" + o.columnas : ""), { role: "listbox", hidden: "" });
    o.opciones.forEach(function (x) {
      var b = el("button", "pest pr-opcion" + (x === actual ? " activa" : ""), {
        type: "button", role: "option", "aria-selected": String(x === actual),
        "data-forma": "/ /", "data-foco": "pr-" + o.id + ":" + x.valor,
      }, x.nodo || x.texto, x.cuenta === undefined ? null : el("small", null, null, String(x.cuenta)),
        x.punto ? el("i", "punto-guia", { "aria-hidden": "true" }) : null);
      // Focus returns to the list's button: the editor restores it after repainting
      b.addEventListener("click", function () { cerrar(); boton.focus({ preventScroll: true }); o.alElegir(x.valor); });
      lista.append(b);
    });
    var caja = el("div", "pr-desplegable", null, boton, lista);
    function abierta() { return !lista.hidden; }
    // "desplegable": the editor leaves the arrows inside the open list (as in its selector)
    function cerrar() { lista.hidden = true; lista.classList.remove("desplegable"); boton.setAttribute("aria-expanded", "false"); caja.classList.remove("abierta"); }
    function abrir() {
      lista.hidden = false;
      lista.classList.add("desplegable");
      boton.setAttribute("aria-expanded", "true");
      caja.classList.add("abierta");
      if (ui().formar) ui().formar(lista);
      var elegida = lista.querySelector(".activa") || lista.firstElementChild;
      if (elegida) elegida.focus({ preventScroll: true });
    }
    caja.__prCerrar = function () { cerrar(); boton.focus({ preventScroll: true }); };
    boton.addEventListener("click", function () { if (abierta()) cerrar(); else abrir(); });
    caja.addEventListener("focusout", function (e) {
      if (!caja.contains(e.relatedTarget)) setTimeout(function () { if (!caja.contains(document.activeElement)) cerrar(); }, 0);
    });
    return caja;
  }

  // ↑/↓ button for the sort direction
  function sentido(id, dir, alCambiar) {
    var t = txt();
    var b = el("button", "pest pr-sentido", {
      type: "button", "data-forma": "/ /", "data-foco": "pr-" + id + "-sentido",
      "aria-label": dir > 0 ? t.sube : t.baja, title: dir > 0 ? t.sube : t.baja,
    }, dir > 0 ? "▲" : "▼");
    b.addEventListener("click", function () { alCambiar(-dir); });
    return b;
  }

  function comparar(valor, dir) {
    return function (a, b) {
      var x = valor(a), y = valor(b);
      var r = typeof x === "string" ? x.localeCompare(y) : x - y;
      return r * dir;
    };
  }

  // ---------- Pokémon ----------

  function estadoPk(ed) {
    var u = ed.ui.prPk || {};
    return { tipo: u.tipo || "todos", orden: ORDEN_PK.indexOf(u.orden) === -1 ? "numero" : u.orden, dir: u.dir === -1 ? -1 : 1 };
  }

  function barraPokemon(ed) {
    var t = txt();
    var f = estadoPk(ed);
    var poner = function (cambio) { ed.ponerUi({ prPk: Object.assign({}, f, cambio) }); };
    var opcionesTipo = [{ valor: "todos", texto: t.todos }].concat(TIPOS.map(function (x) {
      return { valor: x, texto: nombreTipo(x), nodo: chipTipo(x) };
    }));
    return el("div", "pestanas pr-filtros", null,
      desplegable({ id: "pk-tipo", etiqueta: t.tipo, opciones: opcionesTipo, valor: f.tipo, columnas: 3, alElegir: function (v) { poner({ tipo: v }); } }),
      desplegable({
        id: "pk-orden", etiqueta: t.orden, valor: f.orden,
        opciones: ORDEN_PK.map(function (x) { return { valor: x, texto: t.ordenes[x] }; }),
        alElegir: function (v) { poner({ orden: v }); },
      }),
      sentido("pk", f.dir, function (d) { poner({ dir: d }); }));
  }

  // lista: [{ key, dex, p: { tipos } }]
  function pokemon(ed, lista) {
    var f = estadoPk(ed);
    var nivel = function (x) { var m = ed.ctx.historia && ed.ctx.historia.miembroDe(x.key); return m ? m.nivel : 0; };
    var tipo = function (x) { var ts = x.p.tipos || []; return TIPOS.indexOf(ts[0]) * 100 + (ts[1] ? TIPOS.indexOf(ts[1]) + 1 : 0); };
    var valor = { numero: function (x) { return x.dex === 1000 ? 1e9 : x.dex % 1000; }, nivel: nivel, tipo: tipo, nombre: function (x) { return ed.nombre(x.key); } }[f.orden];
    var porDex = comparar(function (x) { return x.dex; }, 1);
    // Those in the daycare cannot go into a team (laboratorio.js)
    var guarderia = window.__PR_LAB ? window.__PR_LAB.dexEnCrianza() : [];
    return lista
      .filter(function (x) { return guarderia.indexOf(x.dex) === -1; })
      .filter(function (x) { return f.tipo === "todos" || (x.p.tipos || []).indexOf(f.tipo) !== -1; })
      .slice()
      .sort(function (a, b) { return comparar(valor, f.dir)(a, b) || porDex(a, b); });
  }

  // ---------- Attacks ----------

  function estadoMov(ed) {
    var u = ed.ui.prMov || {};
    return {
      cat: u.cat || "todos",
      orden: ORDEN_MOV.indexOf(u.orden) === -1 ? "poder" : u.orden,
      dir: u.dir === 1 ? 1 : -1,
      busqueda: u.busqueda || "",
    };
  }

  // cats: [{ id, titulo, movimientos: [{ id, que, cuando }] }]; nuevos: ids with a "new" notice
  function barraMovimientos(ed, cats, nuevos) {
    var t = txt();
    var f = estadoMov(ed);
    var poner = function (cambio) { ed.ponerUi({ prMov: Object.assign({}, f, cambio) }); };
    var esNuevo = function (c) { return c.movimientos.some(function (m) { return nuevos.indexOf(m.id) !== -1; }); };
    var total = todos(cats).length;
    var opciones = [{ valor: "todos", texto: t.todos, cuenta: total, punto: cats.some(esNuevo) }].concat(cats.map(function (c) {
      return { valor: c.id, texto: c.titulo, cuenta: c.movimientos.length, punto: esNuevo(c) };
    }));
    return el("div", "pestanas pr-filtros", null,
      desplegable({ id: "mov-cat", etiqueta: t.categoria, opciones: opciones, valor: f.cat, alElegir: function (v) { poner({ cat: v }); } }),
      desplegable({
        id: "mov-orden", etiqueta: t.orden, valor: f.orden,
        opciones: ORDEN_MOV.map(function (x) { return { valor: x, texto: t.ordenes[x] }; }),
        alElegir: function (v) { poner({ orden: v }); },
      }),
      sentido("mov", f.dir, function (d) { poner({ dir: d }); }));
  }

  function todos(cats) {
    var vistos = {};
    var out = [];
    cats.forEach(function (c) {
      c.movimientos.forEach(function (m) { if (!vistos[m.id]) { vistos[m.id] = true; out.push(m); } });
    });
    return out;
  }

  // datos(id) -> { poder, aviso, espera, cargas, tipo, clase, nombre }
  function movimientos(ed, cats, datos) {
    var f = estadoMov(ed);
    var cat = cats.filter(function (c) { return c.id === f.cat; })[0];
    var lista = f.cat === "todos" || !cat ? todos(cats) : cat.movimientos.slice();
    var cache = {};
    var d = function (m) { return cache[m.id] || (cache[m.id] = datos(m.id)); };
    var q = normalizar(f.busqueda.trim());
    if (q) {
      lista = lista.filter(function (m) {
        var x = d(m);
        return normalizar(x.nombre + " " + nombreTipo(x.tipo) + " " + m.que).indexOf(q) !== -1;
      });
    }
    var valor = {
      poder: function (m) { return d(m).poder; },
      tipo: function (m) { return TIPOS.indexOf(d(m).tipo); },
      clase: function (m) { return CLASES.indexOf(d(m).clase); },
      aviso: function (m) { return d(m).aviso; },
      espera: function (m) { return d(m).espera; },
      cargas: function (m) { return d(m).cargas; },
      nombre: function (m) { return d(m).nombre; },
    }[f.orden];
    var porNombre = comparar(function (m) { return d(m).nombre; }, 1);
    return lista.sort(function (a, b) { return comparar(valor, f.dir)(a, b) || porNombre(a, b); });
  }

  // Attack search (same as the Pokémon one); alCambiar repaints only the list
  function buscador(ed, alCambiar) {
    var t = txt();
    var entrada = el("input", null, {
      type: "search", placeholder: t.buscar, maxlength: "20", spellcheck: "false",
      autocomplete: "off", "aria-label": t.buscarAria, "data-foco": "buscar-mov",
    });
    entrada.value = estadoMov(ed).busqueda;
    entrada.addEventListener("input", function () {
      ed.ponerUi({ prMov: Object.assign({}, estadoMov(ed), { busqueda: entrada.value.slice(0, 20) }) }, false);
      alCambiar();
    });
    return el("label", "buscar", { "data-forma": "/ /" }, entrada);
  }

  // ---------- Items / berries ----------
  function estadoObj(ed) {
    var u = ed.ui.prObj || {};
    return { busqueda: u.busqueda || "" };
  }

  // Same SEARCH control as the header; alCambiar repaints the items/berries list
  function buscadorObjeto(ed, alCambiar) {
    var t = txt();
    var entrada = el("input", null, {
      type: "search", placeholder: t.buscar, maxlength: "20", spellcheck: "false",
      autocomplete: "off", "aria-label": t.buscarAriaObj, "data-foco": "buscar-obj",
    });
    entrada.value = estadoObj(ed).busqueda;
    entrada.addEventListener("input", function () {
      ed.ponerUi({ prObj: Object.assign({}, estadoObj(ed), { busqueda: entrada.value.slice(0, 20) }) }, false);
      alCambiar();
    });
    return el("label", "buscar", { "data-forma": "/ /" }, entrada);
  }

  function queryObj(ed) {
    return normalizar(estadoObj(ed).busqueda.trim());
  }

  // textos: item name and/or description
  function coincideObj(ed) {
    var q = queryObj(ed);
    if (!q) return function () { return true; };
    return function () {
      var s = "";
      for (var i = 0; i < arguments.length; i++) s += " " + (arguments[i] || "");
      return normalizar(s).indexOf(q) !== -1;
    };
  }

  function nadaObj() { return el("p", "nada", null, txt().nadaObj); }

  // The editor listens to the keyboard before anyone else (window, capture): it calls this first.
  // ESC closes the open list or clears the search (also the Pokémon one) before closing the
  // panel; down arrow in the search moves down to the list.
  function teclado(e) {
    var abierta = document.querySelector(".equipo-unico .pr-desplegable.abierta");
    var t = e.target;
    var buscador = t instanceof HTMLInputElement && t.type === "search" && t.closest(".equipo-unico .panel");
    if (e.key === "Escape" && abierta) {
      e.preventDefault();
      abierta.__prCerrar();
      return true;
    }
    if (e.key === "Escape" && buscador && t.value) {
      e.preventDefault();
      t.value = "";
      t.dispatchEvent(new Event("input"));
      return true;
    }
    if (e.key === "ArrowDown" && buscador) {
      var panel = t.closest(".equipo-unico .panel");
      var primero = panel && panel.querySelector(".candidatos [data-foco], .grilla [data-foco], .lista-obj [data-foco]");
      if (primero) { e.preventDefault(); primero.focus(); return true; }
    }
    return false;
  }

  function clave(ed) {
    var f = estadoMov(ed);
    return f.cat + ":" + f.orden + ":" + f.dir;
  }

  function nada() { return el("p", "nada", null, txt().nada); }

  window.__PR_FILTROS = {
    barraPokemon: barraPokemon,
    pokemon: pokemon,
    barraMovimientos: barraMovimientos,
    movimientos: movimientos,
    buscador: buscador,
    buscadorObjeto: buscadorObjeto,
    coincideObj: coincideObj,
    queryObj: queryObj,
    nadaObj: nadaObj,
    teclado: teclado,
    clave: clave,
    nada: nada,
  };
})();
