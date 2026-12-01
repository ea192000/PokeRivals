import { prPsychoBoost as e, Pi as t } from "./regiones-Cx0SmwiM.js";
import { uo as n } from "./regiones-Cx0SmwiM.js";
import { gt as r } from "./curvas-BnplgdOw.js";
import { t as i } from "./range-DC-rMSFh.js";
import { c as a, s as o } from "./indicatorShapes-JI5Tpk-x.js";
import { O as s } from "./reglas-BWspsJum.js";
import { n as c } from "./proyectilesHoenn-Dri3SmCI.js";
import { t as l } from "./proyectilConBaja-BZYAf7ii.js";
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
      e.arrow(t.caster.pos, s(t, t.facing), i(t.move), o(u.radio))
    },
    wouldHit(e) {
      return a(e, `proyectil`, e.caster.pos, s(e, e.toCursor), i(e.move), () => u.radio + n.bodyRadius)
    }
  }
};
export {
  f as
  default
};