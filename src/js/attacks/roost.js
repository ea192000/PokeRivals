import { Er as reglas, Wa as sobreHoyo } from "/js/rules/regions.js";
import { s as curaPropia } from "/js/rules/rules.js";
import { t as curaVista } from "/js/effects/heal.js";
import { gt as processes } from "/js/game/curves.js";

// Roost: heals 50%. While standing still it loses Flying (Ground hits it).
// If it is activated over a hole in the nest, it falls into the void (as with Gravity).
// It gets Flying back with the processes of the fight, not with the drawings: those go on while the fight is stopped (waiting for
// the other PC) and it would get it back a tick earlier only on this PC.

function ponerSinVolador(c) {
  if (!c || c.__roostGrounded) return;
  var antes = (c.tipos || []).slice();
  c.__roostTiposAntes = antes;
  c.__roostDataTiposAntes = c.data && c.data.tipos ? c.data.tipos.slice() : antes.slice();
  var tipos = antes.filter(function (t) { return t !== "flying"; });
  if (!tipos.length) tipos = ["normal"];
  c.tipos = tipos;
  if (c.data) c.data = Object.assign({}, c.data, { tipos: tipos });
  c.__roostGrounded = true;
  // Over a hole in the nest: mark the fall (verSiCae on the next floor tick).
  if (c.mapa && c.mapa.abismo && sobreHoyo(c.mapa, c.pos) &&
      !window.__PR_PASIVAS_COMBATE?.noCae?.(c)) {
    c.caeAlAbismo = true;
  }
  if (c.drawBars) { c.barsKey = ""; c.drawBars(); }
}

function quitarSinVolador(c) {
  if (!c || !c.__roostGrounded) return;
  var tipos = c.__roostTiposAntes || c.tipos;
  var dataTipos = c.__roostDataTiposAntes || tipos;
  c.tipos = tipos.slice();
  if (c.data) c.data = Object.assign({}, c.data, { tipos: dataTipos.slice() });
  delete c.__roostTiposAntes;
  delete c.__roostDataTiposAntes;
  c.__roostGrounded = false;
  if (c.drawBars) { c.barsKey = ""; c.drawBars(); }
}

function hacePieParaRespiro(c) {
  if (!c || !c.mapa || !c.mapa.abismo) return true;
  if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.noCae &&
      window.__PR_PASIVAS_COMBATE.noCae(c)) return true;
  return !sobreHoyo(c.mapa, c.pos);
}

var d = {
  ...reglas,
  ...curaPropia,
  ...curaVista,
  // AI: in the Nest only if it has footing (otherwise it would die falling into the hole). soloApoyo: used only as a heal,
  // by the HP it is missing (battle-scene.js healsFrom), never as one more attack
  bot: {
    soloApoyo: true,
    wants(e, { self: t }) {
      return hacePieParaRespiro(t);
    }
  },
  cast(e, t, n, r) {
    ponerSinVolador(t);
    var ok = curaVista.cast(e, t, n, r);
    if (!ok) {
      quitarSinVolador(t);
      return ok;
    }
    processes(e).add({
      update() {
        if (!t.isAlive || t.isRetired || !t.isLocked) {
          quitarSinVolador(t);
          return true;
        }
        return false;
      },
      destroy() { quitarSinVolador(t); }
    });
    return ok;
  }
};
export { d as default };
