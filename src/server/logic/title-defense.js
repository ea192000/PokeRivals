// Defend your title (client part). After beating Blue, the start screen and the end-of-route
// screen change FIGHT to DEFEND YOUR TITLE: the battle is a route battle against
// the challenger chosen by the server (servidor-local.js: window.__PR_TITULO, equipoDeDefensa).
// index.js calls this from the start screen (hv/gv/_v) and the end of the route (Ay).
(function () {
  "use strict";

  var txt = window.PR_IDIOMA.dicc("titleDefense");
  function api() { return window.__PR_TITULO; }

  window.__PR_DEFENSA = {
    activa: function () { return !!api() && api().vigente(); },
    boton: function () { return txt().boton; },
    // Guide line on the start screen (instead of "READY FOR BLUE")
    guia: function () { return txt().guia; },
    marca: function () { var n = api().racha().actual; return n > 0 ? txt().marcaRacha(n) : txt().marcaRetador; },
    retador: function () {
      var id = api().retador() || "camper";
      // Trainer names: section "trainers"
      return { id: id, nombre: (window.PR_IDIOMA.t("trainers." + id) || id).toUpperCase() };
    },
    // ruta: the game function that starts a route battle
    pelear: function (ruta) {
      api().pedir();
      ruta();
    },
    // End screen title if the battle was a defense
    titulo: function () {
      var u = api() && api().ultima();
      if (!u) return undefined;
      return u.gane ? txt().defendido(u.racha) : txt().perdido;
    },
  };
})();
