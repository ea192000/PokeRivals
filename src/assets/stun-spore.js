import {
  Ln as e
} from "regiones.js";
import {
  Q as t,
  gt as n
} from "curvas.js";
import {
  f as r
} from "textures-2.js";
import {
  l as i
} from "reglas.js";
import {
  a,
  i as o,
  t as s
} from "nubeDePolvoRegla.js";
import {
  t as c
} from "landing.js";
import {
  n as l
} from "stunSpore.js";

function u(e, t, a, o, c) {
  let l = new s(e, t, a, i(e, t, o, r(a)), `stun-spore`);
  return c?.(l), n(e).add(l), !0
}
var d = {
  ...e,
  cast: (e, t, n, r) => u(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= r(e) && !n.isParalyzed && !o(n.tipos)
  },
  cast: (e, t, n, r) => u(e, t, n, r, t => e.fx.add(new l(e, t))),
  indicator: {
    draw: c(40, r),
    wouldHit(e) {
      let n = i(e.ctx, e.caster, e.cursor, r(e.move));
      return t(e.ctx, e.caster).some(t => !t.isInvulnerable && !t.isParalyzed && a(n, e.move.radio ?? 40, t.pos, t.estado, t.tipos))
    }
  }
};
export {
  d as
  default
};
