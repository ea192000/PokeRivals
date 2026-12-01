// Potions in the gym: in the SEND-OUT ORDER (the screen between battles, Sy in index-*.js)
// each Pokémon with lost HP has HEAL, with the list of the potions you have. The server
// (window.__PR_POCIONES) heals and deducts; this only builds the button and the list.
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      curar: "CURAR",
      nombres: { 99: "Poción", 100: "Superpoción", 101: "Hiperpoción", 102: "Poción Máxima" },
      cura: function (c) { return c === 100 ? "TODO" : "+" + c + "%"; },
      aria: function (n) { return "Curar a " + n; },
    },
    en: {
      curar: "HEAL",
      nombres: { 99: "Potion", 100: "Super Potion", 101: "Hyper Potion", 102: "Max Potion" },
      cura: function (c) { return c === 100 ? "ALL" : "+" + c + "%"; },
      aria: function (n) { return "Heal " + n; },
    },
  };
  function txt() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }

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
      el("img", null, { src: "/objetos/" + id + ".png", alt: "", width: "24", height: "24", draggable: "false" }));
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
      }, icono(p.id), el("span", "nom", null, t.nombres[p.id] || "#" + p.id), el("b", "cura", null, t.cura(p.cura)),
        el("small", "cuantas", null, "×" + p.cantidad));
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
      var primera = lista.querySelector("button");
      if (primera) primera.focus({ preventScroll: true });
    });
    menu.addEventListener("focusout", function (e) {
      if (!menu.contains(e.relatedTarget)) setTimeout(function () { if (!menu.contains(document.activeElement)) cerrar(); }, 0);
    });
    caja.append(menu);
    caja.classList.add("con-curar");
    return caja;
  }

  // The send-out order calls this first: ESC closes the open list (and does not leave to the gym)
  // and the arrows move inside the list
  function teclado(e) {
    var abierta = document.querySelector(".fila-lugar .pr-curar-caja.abierta");
    if (!abierta) return false;
    if (e.key === "Escape") {
      e.preventDefault();
      abierta.__prCerrar();
      return true;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      var ops = Array.prototype.slice.call(abierta.querySelectorAll(".pr-pocion"));
      var i = ops.indexOf(document.activeElement);
      var j = Math.max(0, Math.min(ops.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)));
      e.preventDefault();
      if (ops[j]) ops[j].focus({ preventScroll: true });
      return true;
    }
    return false;
  }

  window.__PR_POCIONES_UI = { fila: fila, teclado: teclado };
})();
