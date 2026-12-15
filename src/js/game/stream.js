import {
  Oa as e
} from "/js/rules/regions.js";
var t = {
  radioBoca: 5,
  apertura: .65,
  adelante: 14,
  giroMax: 2.4,
  cadaGolpe: .16,
  golpesMax: 5,
  empuje: 6,
  aturdimiento: .1
};

function n(e, t, n, r) {
  let i = Math.min(r, Math.max(0, e) * n);
  return {
    cola: Math.min(i, Math.max(0, e - t) * n),
    frente: i
  }
}

function r(e, n, r) {
  let i = n <= 0 ? 1 : Math.min(1, Math.max(0, e / n));
  return t.radioBoca + (r - t.radioBoca) * i ** +t.apertura
}

function i(t, n, r) {
  if (![t.x, t.z, n.x, n.z, r].every(Number.isFinite)) return t;
  let i = e.atan2(t.z, t.x),
    a = e.atan2(n.z, n.x),
    o = e.atan2(e.sin(a - i), e.cos(a - i)),
    s = i + Math.max(-r, Math.min(r, o));
  return {
    x: e.cos(s),
    z: e.sin(s)
  }
}

function a(e, n) {
  return {
    x: e.x + n.x * t.adelante,
    z: e.z + n.z * t.adelante
  }
}

function o(e, t) {
  let n = e[0];
  if (!n) throw Error(window.PR_CONSOLA.texto(`historiaVacia`));
  if (t <= n.t) return n;
  for (let n = 1; n < e.length; n++) {
    let r = e[n],
      i = e[n - 1];
    if (!i || !r || t > r.t) continue;
    let a = r.t > i.t ? (t - i.t) / (r.t - i.t) : 1,
      o = i.dir.x + (r.dir.x - i.dir.x) * a,
      s = i.dir.z + (r.dir.z - i.dir.z) * a,
      c = Math.hypot(o, s) || 1;
    return {
      t,
      boca: {
        x: i.boca.x + (r.boca.x - i.boca.x) * a,
        z: i.boca.z + (r.boca.z - i.boca.z) * a
      },
      dir: {
        x: o / c,
        z: s / c
      }
    }
  }
  return e[e.length - 1] ?? n
}

function s(e, t, n, r, i) {
  let a = [];
  if (e.length === 0 || !(i >= 1)) return a;
  let s = Math.max(0, n.frente - n.cola);
  for (let c = 0; c <= i; c++) {
    let l = n.cola + s * c / i,
      u = o(e, t - l / Math.max(1e-6, r));
    a.push({
      p: {
        x: u.boca.x + u.dir.x * l,
        z: u.boca.z + u.dir.z * l
      },
      d: l
    })
  }
  return a
}

function c(e, t, n, i, a) {
  for (let o = 1; o < e.length; o++) {
    let s = e[o - 1],
      c = e[o];
    if (!s || !c) continue;
    let l = c.p.x - s.p.x,
      u = c.p.z - s.p.z,
      d = l * l + u * u,
      f = d === 0 ? 0 : Math.max(0, Math.min(1, ((i.x - s.p.x) * l + (i.z - s.p.z) * u) / d)),
      p = s.p.x + l * f,
      m = s.p.z + u * f,
      h = r(s.d + (c.d - s.d) * f, t, n);
    if (Math.hypot(i.x - p, i.z - m) <= h + a) return !0
  }
  return !1
}

function l(e, n) {
  return !e || e.golpes < t.golpesMax && n - e.ultimo >= t.cadaGolpe - 1e-9
}
export {
  i as a, l as c, o as i, n as l, a as n, r as o, s as r, c as s, t
};
