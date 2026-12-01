import {
  Qn as e
} from "regiones-Cx0SmwiM.js";
import {
  f as t
} from "textures-wxjVGPkd.js";
import {
  o as n
} from "indicatorShapes-fElu6Hcj.js";
import {
  ht as r,
  m as i,
  r as a
} from "reglas-BWspsJum.js";
import {
  r as o,
  t as s
} from "idaYVuelta-DmJ-FBzX.js";
import {
  t as c
} from "waterJet-Dln5exkI.js";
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
