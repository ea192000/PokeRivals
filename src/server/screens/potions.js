// Potions in the gym: in the SEND-OUT ORDER (the screen between battles, Sy in index.js)
// each Pokémon with lost HP has HEAL, with the list of the potions you have. The server
// (window.__PR_POCIONES) heals and deducts; this only builds the button and the list.
(function () {
  "use strict";

  var txt = window.PR_IDIOMA.dicc("potions");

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
  function formar(nodo) { if (window.__PR_UI && window.__PR_UI.formar) window.__PR_UI.formar(nodo); }
  function icono(id) {
    return el("span", "px icono-objeto sprite-objeto", null,
      el("img", null, { src: "/items/" + id + ".png", alt: "", width: "24", height: "24", draggable: "false" }));
  }

  // boton: the order's slot (button.lugar-transicion). o: { slot, ps, frenar(), curado(ps) }
  function fila(boton, o) {
    var caja = el("div", "fila-lugar", null, boton);
    var srv = window.__PR_POCIONES;
    if (!srv || o.ps >= 100 || !srv.puedeCurar()) return caja;
    var tengo = srv.tengo();
    if (!tengo.length) return caja;
    var t = txt();
    var nombre = (boton.getAttribute("aria-label") || "").split(",")[0].replace(/^\d+:\s*/, "");
    var abrir = el("button", "btn pr-curar", {
      type: "button", "data-forma": "/ /", "data-foco": "curar:" + o.slot,
      "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": t.aria(nombre),
    }, el("span", "texto-btn", null, t.curar), el("i", "pr-flecha", { "aria-hidden": "true" }, "▾"));
    var lista = el("div", "pr-pociones", { role: "listbox", hidden: "" });
    tengo.forEach(function (p) {
      var b = el("button", "btn pr-pocion", {
        type: "button", role: "option", "data-forma": "/ /", "data-foco": "pocion:" + o.slot + ":" + p.id,
      }, icono(p.id), el("span", "nom", null, window.PR_IDIOMA.seccion("items")[p.id] || "#" + p.id), el("b", "cura", null, p.cura === 100 ? t.curaTodo : t.cura(p.cura)),
        el("small", "cuantas", null, "×" + p.cantidad));
      // It already has as much HP as this one leaves it with: turned off, but it keeps the focus (the list stays open)
      if (o.ps >= p.cura) b.setAttribute("aria-disabled", "true");
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var ps = srv.usar(o.slot, p.id);
        if (ps === null) return;
        o.curado(ps);
        // The order was repainted: focus returns to HEAL (or to the slot, if it is already full)
        var otra = document.querySelector('[data-foco="curar:' + o.slot + '"]') ||
          document.querySelector('.lugar-transicion[data-lugar="' + boton.dataset.lugar + '"]');
        if (otra) otra.focus({ preventScroll: true });
      });
      lista.append(b);
    });
    var menu = el("div", "pr-curar-caja", null, abrir, lista);
    function cerrar() { lista.hidden = true; abrir.setAttribute("aria-expanded", "false"); menu.classList.remove("abierta"); }
    menu.__prCerrar = function () { cerrar(); abrir.focus({ preventScroll: true }); };
    abrir.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!lista.hidden) return cerrar();
      o.frenar();
      lista.hidden = false;
      abrir.setAttribute("aria-expanded", "true");
      menu.classList.add("abierta");
      formar(lista);
      // It would cover the bottom buttons (and leave the screen): it opens upwards
      lista.classList.remove("up");
      var pie = document.querySelector(".pie-transicion");
      if (pie && lista.getBoundingClientRect().bottom > pie.getBoundingClientRect().top) lista.classList.add("up");
      var primera = lista.querySelector("button:not([aria-disabled])") || lista.querySelector("button");
      if (primera) primera.focus({ preventScroll: true });
    });
    menu.addEventListener("focusout", function (e) {
      if (!menu.contains(e.relatedTarget)) setTimeout(function () { if (!menu.contains(document.activeElement)) cerrar(); }, 0);
    });
    caja.append(menu);
    return caja;
  }

  // The send-out order calls this first: BACK closes the open list (and does not leave to the gym)
  // and the arrows move inside the list
  function teclado(e) {
    var abierta = document.querySelector(".fila-lugar .pr-curar-caja.abierta");
    if (!abierta) return false;
    var K = window.__PR_KEYS;
    if (K.es(e, "volver")) {
      e.preventDefault();
      abierta.__prCerrar();
      return true;
    }
    if (K.es(e, "abajo") || K.es(e, "arriba")) {
      var ops = Array.prototype.slice.call(abierta.querySelectorAll(".pr-pocion"));
      var i = ops.indexOf(document.activeElement);
      var j = Math.max(0, Math.min(ops.length - 1, i + (K.es(e, "abajo") ? 1 : -1)));
      e.preventDefault();
      if (ops[j]) ops[j].focus({ preventScroll: true });
      return true;
    }
    return false;
  }

  window.__PR_POCIONES_UI = { fila: fila, teclado: teclado };
})();
