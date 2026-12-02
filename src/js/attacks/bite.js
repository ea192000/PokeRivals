import {
  uo as e
} from "/js/rules/regions.js";
import {
  f as t
} from "/js/game/textures.js";
import {
  o as n,
  s as r
} from "/js/game/indicator-shapes.js";
import {
  r as i
} from "/js/rules/bite-rule.js";
import {
  i as a,
  t as o
} from "/js/effects/crunch-shared.js";
import {
  n as s,
  t as c
} from "/js/rules/fang-rule.js";
var l = {
  ...s,
  cast: (e, t, n, r) => c(e, t, n, r, t => e.fx.add(new o(e, t, a))),
  indicator: {
    draw(e, {
      caster: r,
      move: a,
      toCursor: o
    }) {
      let s = i(t(a)),
        c = n(a.radio ?? 24);
      e.flatLane(r.pos, o, s, c), e.target({
        x: r.x + o.x * s,
        z: r.z + o.z * s
      }, o, c, {
        gap: 0,
        fill: .22
      }), e.feetRing(r, o)
    },
    wouldHit(n) {
      let a = (n.move.radio ?? 24) + e.bodyRadius;
      return r(n, `melee`, n.caster.pos, n.toCursor, i(t(n.move)), () => a)
    }
  }
};
export {
  l as
  default
};
