// Shape of the buttons (the diagonal cut of [data-forma]) as soon as they enter the page.
// The game computes it one frame after redrawing some panels (for example the market's
// on confirming a purchase) and for an instant the buttons looked square. DOM changes
// are notified before painting, so here they are shaped with the game's same function unnoticed.
(function () {
  "use strict";
  var pendiente = "[data-forma]:not([data-forma-hecha])";

  // Notices (and frame boxes) change size: the shape is computed again.
  // Otherwise the clip-path stays small and covers the footer (e.g. CLOSE in SETUP gamepad/keyboard).
  var medir = window.ResizeObserver ? new ResizeObserver(function (cambios) {
    var ui = window.__PR_UI;
    if (!ui || !ui.formar) return;
    for (var i = 0; i < cambios.length; i++) ui.formar(cambios[i].target);
  }) : null;

  function observarForma(el) {
    if (!medir || !el || !el.matches) return;
    if (el.matches(".aviso[data-forma], .marco-bloque[data-forma]")) medir.observe(el);
  }

  function formar(nodo) {
    var ui = window.__PR_UI;
    if (!ui || !ui.formar) return;
    if ((nodo.matches && nodo.matches(pendiente)) || nodo.querySelector(pendiente)) ui.formar(nodo);
    if (medir) {
      observarForma(nodo);
      if (nodo.querySelectorAll) {
        nodo.querySelectorAll(".aviso[data-forma], .marco-bloque[data-forma]").forEach(observarForma);
      }
    }
  }

  new MutationObserver(function (cambios) {
    for (var i = 0; i < cambios.length; i++) {
      var nuevos = cambios[i].addedNodes;
      for (var j = 0; j < nuevos.length; j++) {
        if (nuevos[j].nodeType === 1 && nuevos[j].isConnected) formar(nuevos[j]);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
