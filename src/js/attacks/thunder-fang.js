import {
  bt as e,
  uo as t
} from "/js/rules/regions.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  o as r,
  s as i
} from "/js/game/indicator-shapes.js";
import {
  r as a
} from "/js/rules/bite-rule.js";
import {
  a as o,
  t as s
} from "/js/effects/crunch-shared.js";
import {
  t as c
} from "/js/rules/fang-rule.js";
var l = {
  ...e,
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
    wouldHit(e) {
      let r = (e.move.radio ?? 24) + t.bodyRadius;
      return i(e, `melee`, e.caster.pos, e.toCursor, a(n(e.move)), () => r)
    }
  }
};
export {
  l as
  default
};
