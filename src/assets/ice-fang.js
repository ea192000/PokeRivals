import {
  uo as e,
  xt as t
} from "regiones.js";
import {
  f as n
} from "textures-2.js";
import {
  o as r,
  s as i
} from "indicatorShapes-2.js";
import {
  r as a
} from "mordidaRegla.js";
import {
  r as o,
  t as s
} from "crunch.js";
import {
  t as c
} from "regla-2.js";
var l = {
  ...t,
  cast: (e, t, n, r) => c(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= a(n(e)) + (e.radio ?? 18)
  },
  cast: (e, t, n, r) => c(e, t, n, r, t => e.fx.add(new s(e, t, o))),
  indicator: {
    draw(e, {
      caster: t,
      move: i,
      toCursor: o
    }) {
      let s = a(n(i)),
        c = r(i.radio ?? 24);
      e.flatLane(t.pos, o, s, c), e.target({
        x: t.x + o.x * s,
        z: t.z + o.z * s
      }, o, c, {
        gap: 0,
        fill: .22
      }), e.feetRing(t, o)
    },
    wouldHit(t) {
      let r = (t.move.radio ?? 24) + e.bodyRadius;
      return i(t, `melee`, t.caster.pos, t.toCursor, a(n(t.move)), () => r)
    }
  }
};
export {
  l as
  default
};
