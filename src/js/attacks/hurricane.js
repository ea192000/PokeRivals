import {
  Mn as e,
  Pi as t,
  Vi as n,
  uo as r
} from "/js/rules/regions.js";
import {
  gt as i
} from "/js/game/curves.js";
import {
  f as a
} from "/js/game/textures.js";
import {
  c as o,
  l as s,
  o as c
} from "/js/game/indicator-shapes.js";
import {
  a as l,
  i as u,
  r as d,
  t as f
} from "/js/effects/gust-shared.js";
var p = {
  carga: t.corto,
  giroMax: 3.5,
  empuje: 40,
  aturdimiento: .3
};

function m(e) {
  return 1
}
var h = {
  carga: p.carga,
  giroMax: p.giroMax,
  empuje: p.empuje,
  aturdimiento: p.aturdimiento,
  factor: m,
  alto: 4.2
};

function g(e, t, n, r, a) {
  let o = new d(e, t, n, r, h);
  return a?.(o), i(e).add(o), !0
}
var _ = {
  ...e,
  cast: (e, t, n, r) => g(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= a(e) * .7,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => g(e, t, n, r, t => e.fx.add(new f(e, t, h.alto))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = {
          x: t.x + r.x * u.salida,
          z: t.z + r.z * u.salida
        },
        s = c(n.radio ?? 34);
      e.lane(o(i, r, a(n), s, s, 1)), e.feetRing(t, r)
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 34) + r.bodyRadius;
      return s(e, `proyectil`).some(r => l(e.caster.pos, e.toCursor, a(e.move), t + n(r), r.pos))
    }
  }
};
export {
  _ as
  default
};
