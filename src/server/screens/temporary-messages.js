// Status lines (shop, safari, missions, laboratory) and the team editor's SAVED chip:
// shown right away, faded out after a while so they do not stay on screen forever.
// Styles: temporary-messages.css
(function () {
  "use strict";

  var MS = 3000;

  function quitar(el) {
    if (!el) return;
    clearTimeout(el.__prApagar);
    el.classList.remove("msg-apagado");
  }

  function mostrar(el, ms) {
    if (!el) return;
    quitar(el);
    if (!(el.textContent || "").trim()) return;
    el.__prApagar = setTimeout(function () { el.classList.add("msg-apagado"); }, ms || MS);
  }

  window.__PR_MENSAJE = { mostrar: mostrar, quitar: quitar };
})();
