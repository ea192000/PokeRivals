import {
  Oa as e,
  Pi as t,
  zi as n
} from "regiones-Cx0SmwiM.js";
var r = {
    aviso: t.corto,
    viaje: .12,
    llegada: .16,
    minimo: 40,
    separacion: 28,
    muestras: 24
  },
  i = r.aviso,
  a = r.aviso + r.viaje,
  o = a + r.llegada;

function s(e, t) {
  return Math.abs(e.x) <= t.halfWidth + 1e-9 && e.z >= -1e-9 && e.z <= t.depth + 1e-9
}

function c(e, t) {
  return {
    x: Math.min(t.halfWidth, Math.max(-t.halfWidth, e.x)),
    z: Math.min(t.depth, Math.max(0, e.z))
  }
}

function l(e, t, i, a, o) {
  let s = n(e, t),
    l = Math.hypot(i.x, i.z) || 1,
    u = s > 1e-6 ? {
      x: (t.x - e.x) / s,
      z: (t.z - e.z) / s
    } : {
      x: i.x / l,
      z: i.z / l
    },
    d = Math.min(r.minimo, a),
    f = Math.min(a, Math.max(d, s));
  return c({
    x: e.x + u.x * f,
    z: e.z + u.z * f
  }, o)
}

function u(e, t, i, a, o) {
  return !s(e, o) || n(t, e) > i + 1e-6 ? !1 : a.every(t => n(t, e) >= r.separacion - 1e-6)
}

function d(t, i, a, o, s, c) {
  let d = l(t, i, a, o, c);
  if (u(d, t, o, s, c)) return d;
  let f = [],
    p = r.separacion + .5,
    m = r.muestras;
  for (let t of s)
    if (!(n(t, d) >= r.separacion))
      for (let n = 0; n < m; n++) {
        let r = n / m * Math.PI * 2;
        f.push({
          x: t.x + e.cos(r) * p,
          z: t.z + e.sin(r) * p
        })
      }
  for (let e = 1; e <= 16; e++) {
    let n = 1 - e / 16;
    f.push({
      x: t.x + (d.x - t.x) * n,
      z: t.z + (d.z - t.z) * n
    })
  }
  let h = null,
    g = 1 / 0;
  for (let e of f) {
    if (!u(e, t, o, s, c)) continue;
    let r = n(e, d);
    r < g - 1e-9 && (g = r, h = e)
  }
  return h ?? t
}

function f(t, r, i, a) {
  let o = e.atan2(t.z - r.z, t.x - r.x),
    s = t,
    l = -1 / 0;
  for (let u of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
    let d = o + Math.PI / 6 * u,
      f = c({
        x: t.x + e.cos(d) * i,
        z: t.z + e.sin(d) * i
      }, a),
      p = n(f, r);
    p > l + 1e-6 && (l = p, s = f)
  }
  return s
}
export {
  d as a, r as i, o as n, f as o, a as r, i as t
};
