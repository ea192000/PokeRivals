import {
  Qn as e
} from "/js/rules/regions.js";
import {
  f as t
} from "/js/game/textures.js";
import {
  o as n
} from "/js/game/indicator-shapes.js";
import {
  ht as r,
  m as i,
  r as a
} from "/js/rules/rules.js";
import {
  r as o,
  t as s
} from "/js/effects/round-trip.js";
import {
  t as c
} from "/js/effects/water-jet.js";
var l = {
  ...e,
  cast: (e, t, n, r) => i(e, t, n, r),
  bot: {
    wants: (e, {
      d: n
    }) => n <= t(e) * .9,
    lead: (e, t) => a(r.aviso, e.velocidad ?? r.velocidad, t)
  },
  cast: s(c),
  indicator: {
    draw(e, {
      ctx: t,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let s = o(t, r, i, a);
      e.arrow(r.pos, a, s.largo + s.radio, n(s.radio))
    },
    wouldHit: e => o(e.ctx, e.caster, e.move, e.toCursor).pega
  }
};
export {
  l as
  default
};
