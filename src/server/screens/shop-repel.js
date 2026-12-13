// Repel (user, 13/12/2026): shop card next to the Safari ticket and the Safari button's note. Server:
// «comprarRepelente» and the «safari» pull (local-server.js), which spends one per pull while there are any and makes
// that pull a useful species. No icon anywhere else: only the Safari button says how many a pull uses.
(function () {
  "use strict";

  var ID = -4;
  var TEXTOS = {
    es: {
      nombre: "Repelente",
      queSeCompra: function (n) { return n > 1 ? n + " repelentes" : "un repelente"; },
      cuantas: "Cuántos repelentes",
      etiqueta: "REPELENTES",
      efecto: "Se gasta solo en el SAFARI, uno por tirada. Garantiza especies que te faltan o que tienes con poco nivel.",
      cuantos: function (n) { return n > 0 ? "Tienes " + n + " " + (n === 1 ? "repelente" : "repelentes") + "." : "No tienes repelentes."; },
      enBoton: function (n) { return n + " " + (n === 1 ? "REPELENTE" : "REPELENTES"); },
    },
    en: {
      nombre: "Repel",
      queSeCompra: function (n) { return n > 1 ? n + " repels" : "a repel"; },
      cuantas: "How many repels",
      etiqueta: "REPELS",
      efecto: "Spent on its own at the SAFARI, one per roll. It guarantees species you are missing or have at a low level.",
      cuantos: function (n) { return n > 0 ? "You have " + n + " " + (n === 1 ? "repel" : "repels") + "." : "You have no repels."; },
      enBoton: function (n) { return n + " " + (n === 1 ? "REPEL" : "REPELS"); },
    },
  };
  function tx() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }
  function tengo(progreso) { return (progreso && progreso.repelentes) | 0; }

  window.__PR_REPELENTE = {
    ID: ID,
    icono: "repelente",
    // c: ×1 / ×5 / ×10 chosen in the detail panel (1 on the card)
    oferta: function (estado, c) {
      c = c || 1;
      return {
        id: ID, nombre: tx().nombre, o: null, cantidad: c, abierto: true,
        precio: estado && estado.repelente ? estado.repelente.precio * c : null,
        tiene: tengo(estado && estado.progreso),
      };
    },
    queSeCompra: function (n) { return tx().queSeCompra(n || 1); },
    cuantas: function () { return tx().cuantas; },
    etiqueta: function () { return tx().etiqueta; },
    efecto: function () { return tx().efecto; },
    cuantos: function (n) { return tx().cuantos(n); },
    pedido: function (n) { return { t: "comprarRepelente", cantidad: n || 1 }; },
    // Safari button: « · N REPELS» for a pull of «tiradas» (empty when there are none)
    enBoton: function (progreso, tiradas) {
      var n = Math.min(tiradas, tengo(progreso));
      return n > 0 ? " · " + tx().enBoton(n) : "";
    },
  };
})();
