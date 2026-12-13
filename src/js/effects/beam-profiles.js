import {
  Ai as e,
  Oi as t,
  Pi as n,
  Ta as r,
  ki as i
} from "/js/rules/regions.js";
import {
  S as a,
  _ as o,
  f as s,
  p as c,
  y as l
} from "/js/game/curves.js";
import {
  t as u
} from "/js/effects/rise-on-hit.js";
var d = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .38,
    empuje: 24
  },
  f = {
    carga: n.corto,
    giroMax: 2.6,
    sostiene: .44,
    empuje: 42,
    aturdimiento: .3
  };

function p(e, t) {
  return !(e > 0) || !(t > 0) ? f.sostiene : Math.max(f.sostiene, e / t + .2)
}
var m = {
    carga: .55,
    giroMax: 2.2,
    sostiene: .6,
    cierra: .18,
    anchoFinal: .3,
    empuje: 44,
    aturde: .4,
    recarga: 1.5
  },
  h = m.carga + m.sostiene;

function g(e) {
  return Number.isFinite(e) ? Math.min(h, Math.max(m.carga, e)) : h
}

function _(e, t = h) {
  if (Number.isNaN(e)) return `recarga`;
  let n = g(t);
  return e < m.carga ? `carga` : e < n ? `rayo` : e < n + m.recarga ? `recarga` : `listo`
}

function v(e, t = h) {
  if (Number.isNaN(e)) return 0;
  let n = g(t);
  return Math.min(1, Math.max(0, (e - n) / m.recarga))
}

function y(e) {
  if (!(e >= 0) || e >= m.sostiene) return 0;
  let t = m.sostiene - m.cierra;
  if (e <= t) return 1;
  let n = (e - t) / m.cierra;
  return 1 - (1 - m.anchoFinal) * n
}
var b = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .4,
    empuje: 16
  },
  x = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .42,
    empuje: 22,
    descongela: !0
  },
  S = {
    carga: 1,
    giroMax: 1.8,
    sostiene: .7,
    cierra: .2,
    anchoFinal: .3,
    empuje: 46,
    aturde: .42
  };

function C(e) {
  if (!(e > 0)) return 0;
  let t = Math.min(1, e / S.carga);
  return t * t * (3 - 2 * t) * .6 + t * .4
}

function w(e) {
  if (!(e >= 0) || e >= S.sostiene) return 0;
  let t = S.sostiene - S.cierra;
  return e <= t ? 1 : 1 - (1 - S.anchoFinal) * ((e - t) / S.cierra)
}
var T = {
    carga: t.carga,
    giroMax: t.giroMax,
    sostiene: t.sostiene,
    empuje: t.empuje,
    alcance: 250,
    radio: 8,
    velocidad: 2400
  },
  E = ({
    ctx: e,
    blanco: t,
    move: n,
    out: i,
    azar: o
  }) => {
    let s = n.bajar;
    i.dano > 0 && s && r(s.prob, o.siguiente) && a(e, t, s.stat, s.etapas, s.segundos)
  },
  D = {
    carga: d.carga,
    giroMax: d.giroMax,
    sostiene: d.sostiene,
    empuje: d.empuje,
    alcance: 260,
    radio: 10,
    velocidad: 2800,
    alGolpear: E
  },
  O = {
    carga: e.carga,
    giroMax: e.giroMax,
    sostiene: e.sostiene,
    empuje: e.empuje,
    alcance: 220,
    radio: 11,
    velocidad: 1500,
    alGolpear: E
  },
  k = {
    carga: i.carga,
    giroMax: i.giroMax,
    sostiene: i.sostiene,
    empuje: i.empuje,
    alcance: 240,
    radio: 9,
    velocidad: 2200,
    alGolpear: E
  },
  A = {
    carga: b.carga,
    giroMax: b.giroMax,
    sostiene: b.sostiene,
    empuje: b.empuje,
    alcance: 240,
    radio: 9,
    velocidad: 2200,
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: n,
      out: i,
      azar: a
    }) => {
      i.dano > 0 && r(n.confundir ?? 0, a.siguiente) && c(e, t)
    }
  },
  j = {
    carga: x.carga,
    giroMax: x.giroMax,
    sostiene: x.sostiene,
    empuje: x.empuje,
    alcance: 230,
    radio: 9,
    velocidad: 1900,
    antesDeGolpear: e => {
      x.descongela && e.isFrozen && e.thaw()
    },
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: n,
      out: i,
      azar: a
    }) => {
      i.dano > 0 && r(n.quemar ?? 0, a.siguiente) && s(e, t)
    }
  },
  M = {
    carga: f.carga,
    giroMax: f.giroMax,
    sostiene: p,
    empuje: f.empuje,
    aturde: f.aturdimiento,
    alcance: 240,
    radio: 14,
    velocidad: 1300,
    sueltaAlSalir: !1
  },
  N = {
    carga: m.carga,
    giroMax: m.giroMax,
    sostiene: m.sostiene,
    empuje: m.empuje,
    aturde: m.aturde,
    alcance: 280,
    radio: 16,
    velocidad: 2600,
    ancho: y,
    recargaLista: (e, t) => _(e, t) === `listo`
  },
  P = {
    carga: S.carga,
    giroMax: S.giroMax,
    sostiene: S.sostiene,
    empuje: S.empuje,
    aturde: S.aturde,
    alcance: 280,
    radio: 15,
    velocidad: 2400,
    ancho: w
  },
  F = ({
    ctx: e,
    caster: t,
    move: n,
    out: r
  }) => {
    r.dano > 0 && u(e, t, n)
  },
  I = {
    carga: n.corto,
    giroMax: 3,
    sostiene: .34,
    empuje: 18,
    alcance: 245,
    radio: 9,
    velocidad: 2300
  },
  L = {
    carga: n.corto,
    giroMax: 3.2,
    sostiene: .28,
    empuje: 12,
    alcance: 230,
    radio: 8,
    velocidad: 2600,
    alGolpear: F
  },
  R = {
    carga: n.corto,
    giroMax: f.giroMax,
    sostiene: p,
    empuje: 18,
    alcance: 150,
    radio: 15,
    velocidad: 1300,
    sueltaAlSalir: !1,
    alGolpear: ({
      ctx: e,
      caster: t,
      blanco: n,
      move: i,
      out: a,
      azar: o
    }) => {
      a.dano > 0 && r(i.paralizar ?? 0, o.siguiente) && l(e, n, t)
    }
  },
  z = {
    carga: n.corto,
    giroMax: 3.2,
    sostiene: .38,
    empuje: 14,
    alcance: 220,
    radio: 12,
    velocidad: 1600,
    alGolpear: F
  },
  B = {
    carga: n.corto,
    giroMax: 3.4,
    sostiene: .3,
    empuje: 12,
    alcance: 210,
    radio: 11,
    velocidad: 1700
  };
export {
  x as _, I as a, d as b, k as c, T as d, P as f, C as g, S as h, N as i, O as l, z as m, R as n, A as o, B as p, j as r, M as s, D as t, L as u, m as v, v as y
};
