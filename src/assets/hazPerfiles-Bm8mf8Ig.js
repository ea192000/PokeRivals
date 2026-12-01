import { Ai as e, ki as t, Pi as n, Oi as r } from "./regiones-Cx0SmwiM.js";
import { Ta as i } from "./regiones-Cx0SmwiM.js";
import { p as a, p as o, S as s, f as c, y as l } from "./curvas-BnplgdOw.js";
import { t as u } from "./subirAlPegar-DdRG_bcl.js";
import { n as d, r as f, t as p } from "./hyperBeam-m7a-NO2f.js";
var m = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .38,
    empuje: 24
  },
  h = {
    carga: n.corto,
    giroMax: 2.6,
    sostiene: .44,
    empuje: 42,
    aturdimiento: .3
  };

function g(e, t) {
  return !(e > 0) || !(t > 0) ? h.sostiene : Math.max(h.sostiene, e / t + .2)
}
var _ = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .4,
    empuje: 16
  },
  v = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .42,
    empuje: 22,
    descongela: !0
  },
  y = {
    carga: 1,
    giroMax: 1.8,
    sostiene: .7,
    cierra: .2,
    anchoFinal: .3,
    empuje: 46,
    aturde: .42
  };

function b(e) {
  if (!(e > 0)) return 0;
  let t = Math.min(1, e / y.carga);
  return t * t * (3 - 2 * t) * .6 + t * .4
}

function x(e) {
  if (!(e >= 0) || e >= y.sostiene) return 0;
  let t = y.sostiene - y.cierra;
  return e <= t ? 1 : 1 - (1 - y.anchoFinal) * ((e - t) / y.cierra)
}
var S = {
    carga: r.carga,
    giroMax: r.giroMax,
    sostiene: r.sostiene,
    empuje: r.empuje,
    alcance: 250,
    radio: 8,
    velocidad: 2400,
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: n,
      out: r,
      azar: o
    }) => {
      r.dano > 0 && i(n.congelar ?? 0, o.siguiente) && a(e, t)
    }
  },
  C = ({
    ctx: e,
    blanco: t,
    move: n,
    out: r,
    azar: a
  }) => {
    let o = n.bajar;
    r.dano > 0 && o && i(o.prob, a.siguiente) && s(e, t, o.stat, o.etapas)
  },
  w = {
    carga: m.carga,
    giroMax: m.giroMax,
    sostiene: m.sostiene,
    empuje: m.empuje,
    alcance: 260,
    radio: 10,
    velocidad: 2800,
    alGolpear: C
  },
  T = {
    carga: e.carga,
    giroMax: e.giroMax,
    sostiene: e.sostiene,
    empuje: e.empuje,
    alcance: 220,
    radio: 11,
    velocidad: 1500,
    alGolpear: C
  },
  E = {
    carga: t.carga,
    giroMax: t.giroMax,
    sostiene: t.sostiene,
    empuje: t.empuje,
    alcance: 240,
    radio: 9,
    velocidad: 2200,
    alGolpear: C
  },
  D = {
    carga: _.carga,
    giroMax: _.giroMax,
    sostiene: _.sostiene,
    empuje: _.empuje,
    alcance: 240,
    radio: 9,
    velocidad: 2200,
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: n,
      out: r,
      azar: a
    }) => {
      r.dano > 0 && i(n.confundir ?? 0, a.siguiente) && o(e, t)
    }
  },
  O = {
    carga: v.carga,
    giroMax: v.giroMax,
    sostiene: v.sostiene,
    empuje: v.empuje,
    alcance: 230,
    radio: 9,
    velocidad: 1900,
    antesDeGolpear: e => {
      v.descongela && e.isFrozen && e.thaw()
    },
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: n,
      out: r,
      azar: a
    }) => {
      r.dano > 0 && i(n.quemar ?? 0, a.siguiente) && c(e, t)
    }
  },
  k = {
    carga: h.carga,
    giroMax: h.giroMax,
    sostiene: g,
    empuje: h.empuje,
    aturde: h.aturdimiento,
    alcance: 240,
    radio: 14,
    velocidad: 1300,
    sueltaAlSalir: !1
  },
  A = {
    carga: p.carga,
    giroMax: p.giroMax,
    sostiene: p.sostiene,
    empuje: p.empuje,
    aturde: p.aturde,
    alcance: 280,
    radio: 16,
    velocidad: 2600,
    ancho: d,
    recargaLista: (e, t) => f(e, t) === `listo`
  },
  j = {
    carga: y.carga,
    giroMax: y.giroMax,
    sostiene: y.sostiene,
    empuje: y.empuje,
    aturde: y.aturde,
    alcance: 280,
    radio: 15,
    velocidad: 2400,
    ancho: x
  },
  M = ({
    ctx: e,
    caster: t,
    move: n,
    out: r
  }) => {
    r.dano > 0 && u(e, t, n)
  },
  N = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .34,
    empuje: 18,
    alcance: 245,
    radio: 9,
    velocidad: 2300
  },
  P = {
    carga: n.corto,
    giroMax: 3.2,
    sostiene: .28,
    empuje: 12,
    alcance: 230,
    radio: 8,
    velocidad: 2600,
    alGolpear: M
  },
  F = {
    carga: n.corto,
    giroMax: h.giroMax,
    sostiene: g,
    empuje: 18,
    alcance: 150,
    radio: 15,
    velocidad: 1300,
    sueltaAlSalir: !1,
    alGolpear: ({
      ctx: e,
      caster: t,
      blanco: n,
      move: r,
      out: a,
      azar: o
    }) => {
      a.dano > 0 && i(r.paralizar ?? 0, o.siguiente) && l(e, n, t)
    }
  },
  I = {
    carga: n.corto,
    giroMax: 3.2,
    sostiene: .38,
    empuje: 14,
    alcance: 220,
    radio: 12,
    velocidad: 1600,
    alGolpear: M
  },
  L = {
    carga: n.corto,
    giroMax: 3.4,
    sostiene: .3,
    empuje: 12,
    alcance: 210,
    radio: 11,
    velocidad: 1700
  };
export {
  v as _, N as a, E as c, S as d, j as f, b as g, y as h, A as i, T as l, I as m, F as n, D as o, L as p, O as r, k as s, w as t, P as u, m as v
};