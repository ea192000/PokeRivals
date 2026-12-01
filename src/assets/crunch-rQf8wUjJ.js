import {
  Ao as e,
  uo as t
} from "regiones-Cx0SmwiM.js";
import {
  gt as n
} from "curvas-BnplgdOw.js";
import {
  f as r
} from "textures-wxjVGPkd.js";
import {
  o as i,
  s as a
} from "indicatorShapes-fElu6Hcj.js";
import {
  r as o,
  t as s
} from "mordidaRegla-CiwpTCQ8.js";
import {
  t as c
} from "crunch-YeEN7xh4.js";

function l(e, t, r, i, a) {
  let o = new s(e, t, r, i);
  return a?.(o), n(e).add(o), !0
}
var u = {
  ...e,
  cast: (e, t, n, r) => l(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= o(r(e)) + (e.radio ?? 30)
  },
  cast: (e, t, n, r) => l(e, t, n, r, t => e.fx.add(new c(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: a
    }) {
      let s = o(r(n)),
        c = i(n.radio ?? 24);
      e.flatLane(t.pos, a, s, c), e.target({
        x: t.x + a.x * s,
        z: t.z + a.z * s
      }, a, c, {
        gap: 0,
        fill: .22
      }), e.feetRing(t, a)
    },
    wouldHit(e) {
      let n = (e.move.radio ?? 24) + t.bodyRadius;
      return a(e, `melee`, e.caster.pos, e.toCursor, o(r(e.move)), () => n)
    }
  }
};
export {
  u as
  default
};
