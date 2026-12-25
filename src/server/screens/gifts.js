// GIFTS in the ACCOUNT box: PREPARE opens a box with two tabs, POKÉMON (those in none of your teams, with a search
// by name or number) and ITEMS (those no team needs, with the amount). WRAP saves the file and takes it out of the
// profile (gift-files.js); RECEIVE asks for a file and adds it. The lists use the shop's cards (Rainbow Dust's
// Pokémon, YOUR INVENTORY).
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("gifts");
  var txMarket = window.PR_IDIOMA.dicc("market");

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
  function nombrePokemon(p) { return window.PR_IDIOMA.t("pokemon." + p.key) || String(p.dex); }
  function nombreObjeto(id) { return window.PR_IDIOMA.t("items." + id) || ""; }
  function sinAcentos(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  // The tab open last time, while the game is open
  var memoria = { i: 0 };

  // A search bar like the blocked list's (NETWORK BATTLE): the field and RESET; "/" goes to it (uiKeys buscar)
  function barraBuscar(ui, t, placeholder, aria, alCambiar, extra) {
    var input = el("input", null, { type: "search", placeholder: placeholder, maxlength: "20", spellcheck: "false", autocomplete: "off", "aria-label": aria, "data-foco": "buscar" });
    input.addEventListener("input", function () { alCambiar(input.value.slice(0, 20)); });
    input.addEventListener("keydown", function (e) {
      if (window.__PR_KEYS.es(e, "volver") && input.value) { e.stopPropagation(); e.preventDefault(); input.value = ""; alCambiar(""); }
    });
    var restablecer = ui.boton(t.restablecer, function () { input.value = ""; alCambiar(""); input.focus(); }, { clase: "chico restablecer-online" });
    return el("div", "barra-banlist", null, el("label", "campo campo-busqueda", { "data-forma": "/ /" }, input), restablecer, extra || null);
  }

  // op (NETWORK BATTLE, online-screen.js): { titulo, boton, enviar(pedido, resumen) } sends it instead of saving a
  // file; nothing leaves the profile until the other one receives it
  function preparar(contenedor, op) {
    var ui = window.__PR_UI, R = window.__PR_REGALOS, A = window.__PR_REGALO_ARCHIVO;
    if (!ui || !R || !A) return;
    var t = tx();
    if (R.enGimnasio()) { A.aviso(contenedor, t.gimnasio, t.titulo); return; }
    var pokemon = R.pokemon();
    var objetos = R.objetos();
    var elegido = { pokemon: null, objeto: null };
    var cantidad = 1;
    var cantidadTexto = null;
    var buscaP = "", buscaO = "";
    var cuadro = null;
    // What is chosen in the tab shown, on the buttons row
    var nota = el("p", "nota-mando");
    var nv = function () { return window.PR_IDIOMA.t("ui.nv"); };

    // Over each list, like NETWORK BATTLE's banned list: how many are shown and which ones can be given
    function cabecera(nota) {
      var titulo = el("span", "ti");
      return { titulo: titulo, el: el("div", "cab-banlist", null, titulo, el("p", "nota-online", null, nota)) };
    }

    // ---- POKÉMON ----
    var lista = el("div", "brillo-market lista-regalo", { role: "listbox", "aria-label": t.pestanaPokemon });
    var cabP = cabecera(t.notaPokemon);
    function pintarPokemon() {
      var q = sinAcentos(buscaP.trim());
      var vistos = pokemon.filter(function (p) {
        return !q || sinAcentos(nombrePokemon(p)).indexOf(q) !== -1 || String(p.dex) === q.replace(/^#?0*/, "");
      });
      cabP.titulo.textContent = t.pestanaPokemon + " (" + vistos.length + ")";
      lista.replaceChildren.apply(lista, vistos.map(function (p) {
        var on = elegido.pokemon && elegido.pokemon.slot === p.slot;
        var b = el("button", "cand-brillo" + (on ? " elegido" : ""), { type: "button", role: "option", "aria-selected": String(on), "aria-label": nombrePokemon(p), "data-foco": "regalo:" + p.slot },
          ui.sprite((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(p)) || p.key, "frente", ui.tamCarta(), !!p.shiny),
          el("span", "nv", null, nv() + " ", el("b", null, null, String(p.nivel))));
        b.addEventListener("click", function () {
          elegido.pokemon = p;
          pintarPokemon();
          var f = lista.querySelector('[data-foco="regalo:' + p.slot + '"]');
          if (f) f.focus({ preventScroll: true });
        });
        return b;
      }));
      ponerPie();
      ui.formar(lista);
    }
    var panelPokemon = pokemon.length
      ? [barraBuscar(ui, t, t.buscarPokemon, t.buscarPokemonAria, function (v) { buscaP = v; pintarPokemon(); }), cabP.el, lista]
      : [el("p", "nota", null, t.sinPokemon)];

    // ---- ITEMS ----
    var grilla = el("div", "inventario-market lista-regalo", { role: "listbox", "aria-label": t.pestanaObjetos });
    var campo = el("input", null, { type: "text", inputmode: "numeric", maxlength: "5", spellcheck: "false", autocomplete: "off", "aria-label": txMarket().cantidad, "data-foco": "cantidad" });
    var maximo = function () { return elegido.objeto ? elegido.objeto.cantidad : 1; };
    function elegirCantidad(n, escribiendo) {
      if (!escribiendo) cantidadTexto = null;
      cantidad = Math.max(1, Math.min(maximo(), n));
      campo.value = cantidadTexto !== null ? cantidadTexto : String(cantidad);
    }
    campo.addEventListener("focus", function () { campo.select(); });
    campo.addEventListener("input", function () {
      var n = campo.value.replace(/\D/g, "");
      cantidadTexto = n;
      elegirCantidad(parseInt(n, 10) || 1, true);
    });
    campo.addEventListener("blur", function () { cantidadTexto = null; campo.value = String(cantidad); });
    // MAX looks like RESET, next to it in the same bar
    var botonMax = ui.boton(txMarket().cantidadMaxima, function () { elegirCantidad(maximo()); }, { clase: "chico restablecer-online" });
    botonMax.dataset.foco = "cantidad-max";
    // The amount goes next to the search, so the list keeps the room
    var cajaCantidad = el("div", "cantidad-market", { role: "group", "aria-label": txMarket().cantidad },
      el("label", "campo", { "data-forma": "/ /" }, campo), botonMax);
    var cabO = cabecera(t.notaObjetos);
    function pintarObjetos() {
      var q = sinAcentos(buscaO.trim());
      var vistos = objetos.filter(function (o) { return !q || sinAcentos(nombreObjeto(o.objeto)).indexOf(q) !== -1; });
      cabO.titulo.textContent = t.pestanaObjetos + " (" + vistos.length + ")";
      grilla.replaceChildren.apply(grilla, vistos.map(function (o) {
        var on = elegido.objeto && elegido.objeto.objeto === o.objeto;
        var b = el("button", "en-inventario" + (on ? " elegido" : ""), { type: "button", role: "option", "aria-selected": String(on), "aria-label": nombreObjeto(o.objeto), "data-foco": "regalo-objeto:" + o.objeto },
          ui.iconoObjeto(o.objeto, 2), el("b", null, null, "×" + o.cantidad));
        b.addEventListener("click", function () {
          elegido.objeto = o;
          elegirCantidad(1);
          pintarObjetos();
          var f = grilla.querySelector('[data-foco="regalo-objeto:' + o.objeto + '"]');
          if (f) f.focus({ preventScroll: true });
        });
        return b;
      }));
      cajaCantidad.classList.toggle("apagada", !elegido.objeto);
      campo.disabled = botonMax.disabled = !elegido.objeto;
      ponerPie();
    }
    var panelObjetos = objetos.length
      ? [barraBuscar(ui, t, t.buscarObjeto, t.buscarObjetoAria, function (v) { buscaO = v; pintarObjetos(); }, cajaCantidad), cabO.el, grilla]
      : [el("p", "nota", null, t.sinObjetos)];

    // ---- WRAP ----
    var enPokemon = function () { return memoria.i === 0; };
    var empaquetar = ui.boton(op ? op.boton : t.empaquetar, function () {
      var pedido, key = null;
      if (enPokemon()) {
        if (!elegido.pokemon) return;
        pedido = { slot: elegido.pokemon.slot };
        key = elegido.pokemon.key;
      } else {
        if (!elegido.objeto) return;
        pedido = { objeto: elegido.objeto.objeto, cantidad: cantidad };
      }
      if (op) {
        var p = elegido.pokemon;
        op.enviar(pedido, enPokemon()
          ? { tipo: "pokemon", key: p.key, dex: p.dex, nivel: p.nivel, shiny: !!p.shiny }
          : { tipo: "objeto", objeto: pedido.objeto, cantidad: pedido.cantidad });
        if (cuadro) cuadro.cerrar();
        return;
      }
      empaquetar.disabled = true;
      A.preparar(pedido, key).then(function (texto) {
        if (texto === null) { ponerPie(); return; }
        if (cuadro) cuadro.cerrar();
        animar(texto, false);
      }).catch(function (e) {
        window.PR_CONSOLA.warn("regaloNoGuardar", null, e);
        ponerPie();
        A.aviso(contenedor, (e && e.message) || t.noGuardo, t.titulo);
      });
    }, { rol: "primario" });
    // WRAP and the note follow what is chosen in the tab now shown
    function ponerPie() {
      var p = elegido.pokemon, o = elegido.objeto;
      empaquetar.disabled = enPokemon() ? !p : !o;
      nota.textContent = enPokemon() ? (p ? nombrePokemon(p) + " · " + nv() + " " + p.nivel : "") : (o ? nombreObjeto(o.objeto) : "");
    }
    // Enter in the amount field wraps, like buying in the shop
    campo.addEventListener("keydown", function (e) {
      if (window.__PR_KEYS.es(e, "principal")) { e.preventDefault(); e.stopPropagation(); empaquetar.click(); }
    });

    var grupos = [[el("div", "panel-regalo", null, ...panelPokemon)], [el("div", "panel-regalo", null, ...panelObjetos)]];
    cuadro = ui.modal(contenedor, { titulo: op ? op.titulo : t.titulo, clase: "cuadro-ajustes cuadro-regalo", cuerpo: [].concat.apply([], grupos), acciones: [empaquetar] });
    var P = window.__PR_AJUSTES_PESTANAS;
    if (P && cuadro && cuadro.el) P.pestanas(cuadro.el, cuadro.el.querySelector(".cuerpo-cuadro"), [t.pestanaPokemon, t.pestanaObjetos], grupos, memoria);
    // The note shares the buttons row, on the left (like the gamepad window's)
    var acciones = cuadro.el.querySelector(".acciones-cuadro");
    var pie = el("div", "pie-mando");
    acciones.before(pie);
    pie.append(nota, acciones);
    cuadro.el.querySelectorAll(".pest").forEach(function (b) { b.addEventListener("click", ponerPie); });
    cuadro.el.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      // "/": the search of the tab shown
      if (K.es(e, "buscar") && !K.escribiendo(e)) {
        var visible = [].filter.call(cuadro.el.querySelectorAll('input[type="search"]'), function (x) { return x.offsetParent; })[0];
        if (visible) { e.preventDefault(); visible.focus(); }
        return;
      }
      setTimeout(ponerPie, 0);
    });
    if (pokemon.length) pintarPokemon();
    if (objetos.length) pintarObjetos();
    ponerPie();
    ui.formar(cuadro.el);
  }

  // ---- The gift going or arriving (like the LABORATORY's wonder trade, laboratory.js animar) ----
  var SPRITE_CENTRO = { w: 240, h: 180, piso: 6, escala: 4, centrar: true };
  function espera(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // Items go in a gift box instead of a Poké Ball: 24x24 pixel art drawn once, split like the ball (lid: the top 15
  // rows = the ball's 75 px at ×5; base: the rest)
  var cajaUrl = null;
  function caja() {
    if (cajaUrl) return cajaUrl;
    var css = getComputedStyle(document.documentElement);
    var color = function (v, x) { return (css.getPropertyValue(v) || "").trim() || x; };
    var borde = color("--fondo", "#07080c"), cuerpo = color("--magenta", "#ff2d95"), cinta = color("--vida-media", "#ffd23f");
    var c = document.createElement("canvas");
    c.width = c.height = 24;
    var g = c.getContext("2d");
    var rect = function (col, x, y, w, h) { g.fillStyle = col; g.fillRect(x, y, w, h); };
    // Bow (rows 7-10), lid (11-14), body (15-22); each part with its outline
    rect(borde, 6, 6, 5, 5); rect(borde, 13, 6, 5, 5); rect(cinta, 7, 7, 3, 3); rect(cinta, 14, 7, 3, 3);
    rect(borde, 10, 8, 4, 3); rect(cinta, 11, 9, 2, 2);
    rect(borde, 2, 11, 20, 4); rect(cuerpo, 3, 12, 18, 2); rect("#ffffff55", 3, 12, 18, 1);
    rect(borde, 3, 15, 18, 8); rect(cuerpo, 4, 15, 16, 7); rect("#00000033", 4, 20, 16, 2);
    rect(cinta, 11, 11, 2, 11);
    cajaUrl = c.toDataURL();
    return cajaUrl;
  }
  function bola(src) {
    var parte = function (clase) {
      return el("span", clase, null, el("img", null, { src: src, alt: "", width: "120", height: "120", draggable: "false" }));
    };
    return el("span", "safari-ball", null, parte("tapa"), parte("base"));
  }

  // r: { tipo: "pokemon", key, dex, nivel, shiny, nuevo } or { tipo: "objeto", objeto, cantidad }.
  // llega: true = it was received (the ball opens and it comes out); false = it was sent (it goes into the ball, which
  // closes)
  function animar(r, llega) {
    var ui = window.__PR_UI;
    var x = tx();
    var lugar = document.querySelector("#app .escenario") || document.body;
    var esPokemon = r.tipo === "pokemon";
    // An item goes as { ref }: its gender (languages, "genders") makes the words around it agree
    var titulo = esPokemon
      ? (llega ? x.llegado : x.enviado)(nombrePokemon(r))
      : (llega ? x.llegadoObjeto : x.enviadoObjeto)({ ref: "items." + r.objeto }, r.cantidad);
    var figura = el("div", "pokemon-lab", null, esPokemon
      ? ui.sprite((window.__PR_SPRITE_KEY && window.__PR_SPRITE_KEY(r)) || r.key, "frente", SPRITE_CENTRO, !!r.shiny)
      : ui.iconoObjeto(r.objeto, 16));
    var bolaEl = el("div", "bola-safari", null, el("i", "rayos-safari"), bola(esPokemon ? "/items/poke-ball.png" : caja()), el("i", "sombra-bola"));
    var centro = el("div", "centro-safari centro-lab");
    var texto = el("div", "texto-lab");
    // tabindex: as in the game's boxes, a click on an empty part keeps the focus here (index.js Ec)
    var capa = el("div", "capa-lab capa-regalo", { role: "dialog", "aria-modal": "true", "aria-label": titulo, tabindex: "-1" }, centro, texto);
    var listo = false;
    var cerrar = function () { if (listo) capa.remove(); };
    capa.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      if (K.es(e, "principal") || K.es(e, "volver")) { e.preventDefault(); e.stopPropagation(); cerrar(); }
    });
    lugar.append(capa);
    var final = function () {
      var seguir = ui.boton(x.seguir, cerrar, { rol: "primario", tecla: "principal" });
      seguir.dataset.foco = "primario";
      var marcas = llega && esPokemon ? el("div", "evo-dos", null, r.nuevo ? el("span", "nuevo-dex", null, x.nuevoDex) : null, el("span", "nv-lab", null, x.nivel(r.nivel))) : null;
      texto.append(el("h2", "px24 txt-duro", null, titulo));
      if (marcas) texto.append(marcas);
      texto.append(seguir);
      ui.formar(capa);
      listo = true;
      seguir.focus({ preventScroll: true });
    };
    (async function () {
      if (llega) {
        // The light only once the lid opens: the rays behind and the flash come with it
        centro.append(bolaEl);
        await espera(600);
        bolaEl.classList.add("tirando");
        await espera(1150);
        bolaEl.classList.remove("tirando");
        bolaEl.classList.add("abierta");
        await espera(150);
        centro.prepend(el("i", "rayos-safari fijos"));
        centro.append(el("i", "destello-safari"));
        await espera(300);
        bolaEl.classList.add("ida");
        centro.append(figura);
      } else {
        // The other way round: the ball is already open under it; it shrinks into the ball, the lid closes and the
        // ball shakes
        bolaEl.classList.add("abierta", "vuelve");
        centro.append(bolaEl);
        figura.classList.add("quieto");
        centro.append(figura);
        await espera(900);
        figura.classList.replace("quieto", "se-va");
        centro.append(el("i", "destello-safari"));
        await espera(500);
        figura.remove();
        bolaEl.classList.remove("abierta", "vuelve");
        bolaEl.classList.add("cerrando");
        await espera(400);
        bolaEl.classList.add("tirando");
        await espera(1150);
        bolaEl.classList.remove("tirando", "cerrando");
      }
      final();
    })();
  }

  // ACCOUNT box: GIFTS row, below REPLAY
  function filaCuenta(contenedor) {
    var ui = window.__PR_UI;
    if (!ui || !window.__PR_REGALOS) return [];
    var t = tx();
    var botones = el("div", "botones-regalo", null,
      ui.boton(t.preparar, function () { preparar(contenedor); }, { clase: "chico" }),
      ui.boton(t.recibir, function () { window.__PR_REGALO_ARCHIVO.elegir(contenedor); }, { clase: "chico" }));
    return [el("div", "fila-usuario fila-regalos", null, el("span", "etiqueta", null, t.etiqueta), el("span", "nota-cuenta", null, t.nota), botones)];
  }

  // A gift's small picture in NETWORK BATTLE's chat: the Poké Ball or the gift box. r: like animar's
  function iconoRegalo(r) {
    return el("img", "icono-regalo", { src: r.tipo === "pokemon" ? "/items/poke-ball.png" : caja(), alt: "", draggable: "false" });
  }

  window.__PR_REGALOS_UI = { filaCuenta: filaCuenta, preparar: preparar, animar: animar, icono: iconoRegalo };
})();
