import {
  Mi as e,
  Oa as t,
  Pi as n,
  Vi as r
} from "/js/rules/regions.js";
var i = {
    carga: n.corto,
    brazo: 36,
    grosor: 12,
    alto: 74,
    adelante: 24,
    distanciaMinima: 48,
    ardor: .34,
    crece: 1.25,
    empuje: 34,
    aturdimiento: .32,
    marca: {
      brazo: 60,
      angulos: [0, Math.PI / 2, -Math.PI / 2, 2.5, -2.5],
      largos: [.8, 1, 1, 1.06, 1.06],
      anchoCentro: 17,
      anchoPunta: 10
    }
  },
  a = {
    x: 0,
    z: -1
  };

function o(e) {
  let t = Math.hypot(e.x, e.z);
  return t < 1e-9 ? {
    x: 1,
    z: 0
  } : {
    x: -e.z / t,
    z: e.x / t
  }
}

function s(e, t, n = 1, r = a) {
  let s = o(r),
    c = t.x - e.x,
    l = t.z - e.z,
    u = c * s.x + l * s.z,
    d = -c * s.z + l * s.x,
    f = Math.max(0, Math.abs(u) - i.brazo * n);
  return Math.hypot(f, d) - i.grosor * n
}

function c(e, t, n, r = 1, i = a) {
  return s(e, t, r, i) <= n
}

function l(e) {
  return i.brazo + i.grosor
}

function u(e, t = .55) {
  return Math.max(t, Math.abs(o(e).x))
}

function d(t, n, r, a, o) {
  let s = e(t, n, a, o),
    c = (r.x - t.x) * n.x + (r.z - t.z) * n.z,
    l = Math.min(a, Math.max(i.distanciaMinima, c));
  return Math.max(1, Math.min(s, l))
}

function f(e, t) {
  return {
    x: e.x + t.x * i.adelante,
    z: e.z + t.z * i.adelante
  }
}

function p(e, t, n, r, a) {
  return Math.max(1, d(e, t, n, r, a) - i.adelante)
}

function m(e, t, n, r, i) {
  let a = Math.min(i, Math.max(0, n * r));
  return {
    x: e.x + t.x * a,
    z: e.z + t.z * a
  }
}
var h = 2;

function g(e, t, n, i, o, zone = 1) {
  if (n.length === 0) return null;
  let l = Math.hypot(t.x - e.x, t.z - e.z),
    u = o ?? (l > 1e-9 ? {
      x: t.x - e.x,
      z: t.z - e.z
    } : a),
    d = Math.max(1, Math.ceil(l / h)),
    f = n => ({
      x: e.x + (t.x - e.x) * n,
      z: e.z + (t.z - e.z) * n
    }),
    p = e => {
      let t = null,
        a = 1 / 0;
      for (let o of n) {
        let n = s(e, o.pos, zone, u) - i - r(o);
        n <= 0 && n < a && (t = o, a = n)
      }
      return t
    };
  for (let e = 0; e <= d; e++) {
    let t = p(f(e / d));
    if (!t) continue;
    if (e === 0) return {
      id: t.id,
      at: f(0)
    };
    let n = (e - 1) / d,
      a = e / d;
    for (let e = 0; e < 8; e++) {
      let e = (n + a) / 2;
      c(f(e), t.pos, i + r(t), zone, u) ? a = e : n = e
    }
    return {
      id: t.id,
      at: f(a)
    }
  }
  return null
}

function _(e, t, n, r, i, zone = 1) {
  let a = {
    x: e.x + t.x * n,
    z: e.z + t.z * n
  };
  return g(e, a, r, i, t, zone)?.at ?? a
}

function v(e) {
  return e >= 0 && e < i.ardor
}

function y(e) {
  let t = Math.min(1, Math.max(0, e / i.ardor));
  return 1 + (i.crece - 1) * (1 - (1 - t) * (1 - t))
}

function b(e, n = 1, r = 48, s = a) {
  let c = i.brazo * n,
    l = i.grosor * n,
    u = o(s),
    d = (t, n) => ({
      x: e.x + t * u.x - n * u.z,
      z: e.z + t * u.z + n * u.x
    }),
    f = Math.max(2, Math.floor(r / 2)),
    p = [];
  for (let e = 0; e < f; e++) {
    let n = -Math.PI / 2 + e / (f - 1) * Math.PI;
    p.push(d(c + t.cos(n) * l, t.sin(n) * l))
  }
  for (let e = 0; e < f; e++) {
    let n = Math.PI / 2 + e / (f - 1) * Math.PI;
    p.push(d(-c + t.cos(n) * l, t.sin(n) * l))
  }
  return p
}

function x(e, n, r = 1) {
  let a = i.marca,
    o = Math.hypot(n.x, n.z) || 1,
    s = n.x / o,
    c = n.z / o;
  return a.angulos.map((n, i) => {
    let o = t.cos(n),
      l = t.sin(n),
      u = a.brazo * (a.largos[i] ?? 1) * r,
      d = s * o - c * l,
      f = s * l + c * o;
    return {
      punta: {
        x: e.x + d * u,
        z: e.z + f * u
      },
      anchoCentro: a.anchoCentro * r,
      anchoPunta: a.anchoPunta * r
    }
  })
}

function S() {
  return (i.brazo * i.crece + i.grosor) / (i.marca.brazo * Math.max(...i.marca.largos))
}

function C(t, n, r, i) {
  return e(t, n, r, i)
}
export {
  b as a, S as c, m as d, f, C as g, p as h, g as i, v as l, x as m, u as n, y as o, c as p, l as r, o as s, i as t, _ as u
};
