import {
  Xo as e,
  uo as t
} from "regiones-Cx0SmwiM.js";
import {
  gt as n
} from "curvas-BnplgdOw.js";
import {
  f as r
} from "textures-wxjVGPkd.js";
import {
  n as i,
  o as a,
  t as o
} from "stream-697BeKah.js";
import {
  c as s,
  s as c
} from "indicatorShapes-fElu6Hcj.js";
import {
  o as l,
  t as u
} from "flamethrower-xA2CEpnw.js";

function d(e, t, r, i, a) {
  let o = new l(e, t, r, i);
  return a?.(o), n(e).add(o), !0
}
var f = {
  ...e,
  cast: (e, t, n, r) => d(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= r(e) * .8
  },
  cast: (e, t, n, r) => d(e, t, n, r, t => e.fx.add(new u(e, t))),
  indicator: {
    draw(e, {
      caster: n,
      move: a,
      toCursor: c
    }) {
      let l = (a.radio ?? 24) + t.bodyRadius,
        u = s(i(n.pos, c), c, r(a), o.radioBoca, l, o.apertura);
      e.lane({
        ...u,
        headHalf: l * 1.05
      }), e.feetRing(n, c)
    },
    wouldHit(e) {
      let n = r(e.move);
      return c(e, `chorro`, i(e.caster.pos, e.toCursor), e.toCursor, n, r => a(r, n, e.move.radio ?? 24) + t.bodyRadius)
    }
  }
};
export {
  f as
  default
};
