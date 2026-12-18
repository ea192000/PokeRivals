// Repel and Super Repel: shop cards next to the Safari ticket and the Safari button's note.
// Server: «comprarRepelente» (tipo "super" for the Super Repel) and the «safari» pull (local-server.js).
// Repel: one per pull while there are any; the pull is a species you are missing or have at a low level.
// Super Repel: used first; the pull is a species you do not have now (never caught, or gone from the collection).
// The Safari button shows how many a pull uses, with the icon of the best one owned.
(function () {
  "use strict";

  var ID = -4;
  var ID_SUPER = -5;
  function esSuper(id) { return id === ID_SUPER; }
  var textos = window.PR_IDIOMA.dicc("shopRepel");
  function tx(id) { return textos()[esSuper(id) ? "super" : "normal"]; }
  function tengo(progreso, id) { return (progreso && (esSuper(id) ? progreso.superrepelentes : progreso.repelentes)) | 0; }
  function precioUno(estado, id) {
    var p = estado && (esSuper(id) ? estado.superrepelente : estado.repelente);
    return p ? p.precio : null;
  }

  window.__PR_REPELENTE = {
    ID: ID,
    ID_SUPER: ID_SUPER,
    es: function (id) { return id === ID || id === ID_SUPER; },
    icono: function (id) { return esSuper(id) ? "superrepelente" : "repelente"; },
    // c: the amount chosen in the detail panel (1 on the card)
    oferta: function (estado, c, id) {
      c = c || 1;
      id = esSuper(id) ? ID_SUPER : ID;
      var uno = precioUno(estado, id);
      return {
        id: id, nombre: tx(id).nombre, o: null, cantidad: c, abierto: true,
        precio: uno != null ? uno * c : null,
        tiene: tengo(estado && estado.progreso, id),
      };
    },
    precioUno: precioUno,
    queSeCompra: function (n, id) { return tx(id).queSeCompra(n || 1); },
    cuantas: function (id) { return tx(id).cuantas; },
    etiqueta: function (id) { return tx(id).etiqueta; },
    efecto: function (id) { return tx(id).efecto; },
    cuantos: function (n, id) { return tx(id).cuantos(n); },
    pedido: function (n, id) {
      var p = { t: "comprarRepelente", cantidad: n || 1 };
      if (esSuper(id)) p.tipo = "super";
      return p;
    },
    // Safari button: how many repels a pull of «tiradas» spends (both kinds together) and the icon of the best one
    // owned (the Super Repel's if there is any), or null when there are none. Super Repels go first: one per pull.
    enBoton: function (progreso, tiradas) {
      var sup = tengo(progreso, ID_SUPER);
      var n = Math.min(tiradas, sup + tengo(progreso, ID));
      return n > 0 ? { n: n, recurso: sup > 0 ? "superrepelentes" : "repelentes" } : null;
    },
  };
})();
