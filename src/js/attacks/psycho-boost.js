/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prPsychoBoost as e, Pi as t } from "/js/rules/regions.js";
import { uo as n } from "/js/rules/regions.js";
import { gt as r } from "/js/game/curves.js";
import { t as i, zoneScale } from "/js/effects/range.js";
import { s as a, o } from "/js/game/indicator-shapes.js";
import { O as s } from "/js/rules/rules.js";
import { n as c } from "/js/effects/hoenn-projectiles.js";
import { t as l } from "/js/effects/projectile-with-drop.js";
var u = {
  carga: t.largo,
  giroMax: 2.4,
  radio: 13,
  velocidad: 780,
  alcance: 250,
  mano: 18,
  empuje: 46,
  aturdimiento: .3,
  bajasPropias: [{
    stat: `ataqueEspecial`,
    etapas: -2,
    en: .12
  }]
};

function d(e, t, n, i, a) {
  let o = new l(e, t, n, i, u);
  return a?.(o), r(e).add(o), !0
}
var f = {
  ...e,
  cast: (e, t, n, r) => d(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= i(e) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => d(e, t, n, r, t => e.fx.add(new c(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, s(t, t.facing), i(t.move), o(u.radio * zoneScale(t.caster)))
    },
    wouldHit(e) {
      return a(e, `proyectil`, e.caster.pos, s(e, e.toCursor), i(e.move), () => u.radio * zoneScale(e.caster) + n.bodyRadius)
    }
  }
};
export {
  f as
  default
};
