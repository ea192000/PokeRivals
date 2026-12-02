import {
  Di as e,
  Oa as t,
  Pi as n,
  ja as r,
  wi as i
} from "/js/rules/regions.js";
import {
  c as a,
  o
} from "/js/game/curves.js";
import {
  r as s
} from "/js/effects/gleam-shapes.js";
var c = {
    carga: n.largo,
    barrido: .2,
    recupera: .36,
    alcance: 84,
    alcanceExtra: 14,
    arco: Math.PI * .85,
    quemarropa: 16,
    empuje: 54,
    aturdimiento: .38
  },
  l = c.carga + c.barrido + c.recupera;

function u(t = c) {
  return e(t)
}

function d(e) {
  return !(e >= 0) || e < c.carga ? `carga` : e < c.carga + c.barrido ? `barrido` : e < l ? `recupera` : `fin`
}

function f(e) {
  let t = Math.max(0, Math.min(1, e));
  return t * t * (3 - 2 * t)
}

function p(e, t = c, n = c.barrido) {
  let r = t.arco / 2;
  return n > 0 ? -r + 2 * r * f(e / n) : r
}

function m(e, n, r) {
  let i = r.x - e.x,
    a = r.z - e.z;
  return t.atan2(n.x * a - n.z * i, n.x * i + n.z * a)
}

function h(e, t, n, r, a = c, o = c.barrido) {
  return !(r >= 0) || !i(e, t, n, a) ? !1 : Math.hypot(n.x - e.x, n.z - e.z) <= a.quemarropa ? r >= o / 2 : p(r, a, o) >= m(e, t, n) - 1e-9
}

function g(e, t, n, r = c) {
  return i(e, t, n, r)
}
var _ = {
  puntos: 28,
  base: 9,
  enrosca: 1.6,
  largoInicial: .35,
  levanta: 26,
  retraso: .06,
  restallo: .38,
  restalloHasta: .35,
  alturaBase: 17,
  alturaPunta: 9,
  grosorBase: 9,
  grosorPunta: 2
};

function v(e, t, n, r) {
  let i = c,
    l = i.arco / 2,
    u = _.puntos,
    d = [];
  for (let c = 0; c <= u; c++) {
    let f = c / u,
      m, h, g = r;
    if (e < i.carga) {
      let t = o(e / i.carga);
      g = r * (_.largoInicial + (1 - _.largoInicial) * t), m = -l - _.enrosca * f * f * t + .16 * Math.sin(e * 11 + f * 6) * f * t, h = _.alturaBase + _.levanta * Math.sin(Math.PI * Math.min(1, f * 1.1)) * t
    } else if (e < i.carga + i.barrido) {
      let t = e - i.carga,
        n = t / i.barrido;
      m = p(t - _.retraso * f * (1 - n * .5)), m -= _.enrosca * f * f * (1 - o(n * 3)), h = a(_.alturaBase, _.alturaPunta, f) + _.levanta * .5 * Math.sin(Math.PI * f) * (1 - n)
    } else {
      let t = Math.min(1, (e - i.carga - i.barrido) / i.recupera),
        n = Math.sin(Math.PI * Math.min(1, t / _.restalloHasta));
      m = l + _.restallo * f * f * n - .25 * f * Math.max(0, t - _.restalloHasta), g = r * (1 - .8 * Math.max(0, (t - _.restalloHasta) / (1 - _.restalloHasta)) ** 2), h = a(_.alturaBase, _.alturaPunta, f) + 6 * Math.sin(Math.PI * f) * t
    }
    let v = s(n, m),
      y = _.base + f * Math.max(0, g - _.base);
    d.push({
      x: t.x + v.x * y,
      z: t.z + v.z * y,
      h,
      s: f
    })
  }
  return d
}

function y(e) {
  let t = Math.max(0, Math.min(1, e));
  return _.grosorBase + (_.grosorPunta - _.grosorBase) * t ** .8
}

function b(e, t, n = y) {
  return e.map(e => {
    let i = r(e.x, e.z, t);
    return {
      x: i.sx,
      y: i.sy - e.h * i.scale,
      hw: n(e.s) * i.scale,
      u: e.s
    }
  })
}

function x(e, t) {
  let n = e.length,
    r = new Float32Array(n * 4),
    i = new Float32Array(n * 4),
    a = 1 + t;
  for (let t = 0; t < n; t++) {
    let o = e[t],
      s = e[Math.max(0, t - 1)],
      c = e[Math.min(n - 1, t + 1)],
      l = c.x - s.x,
      u = c.y - s.y,
      d = Math.hypot(l, u);
    d < 1e-6 ? (l = 1, u = 0) : (l /= d, u /= d);
    let f = o.hw * a;
    r.set([o.x + u * f, o.y - l * f, o.x - u * f, o.y + l * f], t * 4), i.set([o.u, -a, o.u, a], t * 4)
  }
  return {
    positions: r,
    uvs: i
  }
}

function S(e, t, n, r, i, a, o = 24) {
  let c = [];
  for (let l = 0; l <= o; l++) {
    let u = l / o,
      d = s(t, r + (i - r) * u);
    c.push({
      x: e.x + d.x * n,
      z: e.z + d.z * n,
      h: a,
      s: u
    })
  }
  return c
}
export {
  x as a, h as c, u as d, v as i, d as l, b as n, c as o, S as r, p as s, _ as t, g as u
};
