import {
  Vi as e,
  uo as t
} from "/js/rules/regions.js";
import {
  gt as n
} from "/js/game/curves.js";
import {
  H as r,
  U as i
} from "/js/game/index.js";
import {
  l as a,
  o
} from "/js/game/indicator-shapes.js";
import {
  R as s
} from "/js/rules/rules.js";

function c(n, s) {
  let c = e => e.alcance ?? s.alcance,
    l = e => e.radio ?? s.radio;
  return {
    draw(e, {
      caster: i,
      move: a,
      toCursor: s
    }) {
      e.arrow(i.pos, s, r(n, c(a)) + l(a), o(l(a))), e.target({
        x: i.x + s.x * n.paso,
        z: i.z + s.z * n.paso
      }, s, t.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit(r) {
      let o = l(r.move) + t.bodyRadius;
      return a(r, `melee`).some(t => i(n, r.caster.pos, r.toCursor, c(r.move), o + e(t), t.pos))
    }
  }
}

function l(i, a, o, c) {
  let l = e => e.alcance ?? a.alcance,
    u = e => e.radio ?? a.radio,
    d = e => r(i, l(e));
  return {
    lanzar: (e, t, r, i, a) => {
      let c = new s(e, t, r, i, o, l(r), u(r));
      return a?.(c), n(e).add(c), !0
    },
    largo: d,
    bot: {
      wants: (n, r) => r.d <= d(n) + u(n) + t.bodyRadius + e(r.player) && (c?.(n, r) ?? !0)
    }
  }
}
export {
  c as n, l as t
};
