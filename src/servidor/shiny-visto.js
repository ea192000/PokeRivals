// The shine obtained stays on the Pokémon. This list is which species do not show it.
window.__PR_SHINY_OCULTO = window.__PR_SHINY_OCULTO || new Set();
window.__PR_BRILLA = function (mon) {
  if (!mon || mon.shiny !== true) return false;
  return !(mon.dex != null && window.__PR_SHINY_OCULTO.has(mon.dex));
};
