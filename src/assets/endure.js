import { e6_endure as reglas } from "regiones-Cx0SmwiM.js";
import { yt as emitir } from "curvas-BnplgdOw.js";
import { u as indicadorPropio } from "indicatorShapes-fElu6Hcj.js";

// Endure: for DURA seconds no hit faints it, it is left at 1 HP
// (pasivas-combate.js: aguantar, and it resists in takeHit). While it lasts, the Pokémon glows orange.
var DURA = 2,
  COLOR = 16750848;

var d = {
  ...reglas,
  cast(e, t) {
    window.__PR_PASIVAS_COMBATE?.aguantar?.(t, DURA);
    t.flashTint?.(COLOR, DURA);
    emitir(e, { tipo: `fase`, quien: t, movimiento: `endure`, nombre: `aguanta`, t: 0 });
    return !0
  },
  bot: {
    wants: (e, { self: t, d: n }) => t.hp / Math.max(1, t.maxHp) < .35 && n < 160
  },
  indicator: indicadorPropio(1.5, e => (e.caster.__aguante ?? 0) > 0)
};
export { d as default };
