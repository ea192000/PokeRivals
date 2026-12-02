import {
  r as e
} from "/js/game/indicator-shapes.js";
import {
  l as t
} from "/js/rules/rules.js";

function n(e, n) {
  return (r, {
    ctx: i,
    caster: a,
    move: o,
    cursor: s,
    toCursor: c
  }) => {
    let l = n(o);
    r.rangeCircle(a.pos, l), r.target(t(i, a, s, l), c, o.radio ?? e, {
      gap: 0,
      fill: .22
    }), r.feetRing(a, c)
  }
}

function r(r, i, a) {
  return {
    draw: n(i, a),
    wouldHit(n) {
      return e(n, r, t(n.ctx, n.caster, n.cursor, a(n.move)), n.move.radio ?? i)
    }
  }
}
export {
  r as n, n as t
};
