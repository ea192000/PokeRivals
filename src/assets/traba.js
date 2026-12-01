import {
  Ct as e,
  Et as t
} from "curvas.js";
import {
  f as n
} from "textures-2.js";
import {
  p as r
} from "reglas.js";
var i = {
  wants: (r, {
    d: i,
    self: a,
    player: o
  }) => i <= n(r) * .8 && !e(r.clase, a.isTaunted) && (r.id === `mean-look` || r.id === `spider-web`) && t(r.id, {
    tipos: o.tipos,
    estado: o.estado,
    isBadlyPoisoned: o.isBadlyPoisoned,
    isParalyzed: o.isParalyzed,
    isBurned: o.isBurned,
    isTaunted: o.isTaunted,
    usaEstados: !1,
    trabado: o.menores.trabado
  })
};

function a(e) {
  let t = r(e);
  return {
    cast: (e, n, r, i) => t(e, n, r, i),
    bot: i
  }
}
export {
  a as t
};
