import {
  Zr as e
} from "/js/rules/regions.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  n as r,
  s as i
} from "/js/game/indicator-shapes.js";
import {
  chargeReach
} from "/js/effects/range.js";
var a = {
  draw(i, {
    caster: a,
    move: o,
    toCursor: s
  }) {
    let c = n(o),
      l = chargeReach(a, e.choque, r.bodyShare);
    i.flatLane(a.pos, s, c, l), i.target({
      x: a.x + s.x * c,
      z: a.z + s.z * c
    }, s, l, {
      gap: 0,
      fill: .14
    }), i.feetRing(a, s)
  },
  wouldHit(r) {
    return i(r, `melee`, r.caster.pos, r.toCursor, n(r.move), () => chargeReach(r.caster, e.choque))
  }
};
export {
  a as t
};
