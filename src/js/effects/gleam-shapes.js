import {
  ja as e
} from "/js/rules/regions.js";
var t = .94;

function n(e, n, r) {
  let i = r / 2 * t;
  return Array.from({
    length: n
  }, (t, r) => {
    let a = (r + .15 + e() * .7) / n,
      o = -i + a * 2 * i,
      s = 1 - Math.abs(o) / i;
    return {
      ang: o,
      largo: Math.min(1, .72 + .18 * s + e() * .12),
      ancho: 3 + e() * 5 + s * 3,
      alto: 2 + e() * 40,
      brillo: .5 + .3 * s + e() * .2
    }
  })
}

function r(e, t) {
  let n = Math.cos(t),
    r = Math.sin(t);
  return {
    x: e.x * n - e.z * r,
    z: e.x * r + e.z * n
  }
}

function i(e, t, n, i, a) {
  let o = r(n, (e() - .5) * a),
    s = i * Math.sqrt(e());
  return {
    x: t.x + o.x * s,
    z: t.z + o.z * s
  }
}

function a(t, n, r, i = 10) {
  let a = e(t.x, t.z, r),
    o = e(t.x + n.x * i, t.z + n.z * i, r),
    s = e(t.x - n.z * i, t.z + n.x * i, r);
  return {
    along: {
      x: (o.sx - a.sx) / i,
      y: (o.sy - a.sy) / i
    },
    across: {
      x: (s.sx - a.sx) / i,
      y: (s.sy - a.sy) / i
    }
  }
}

function o(e, t, n, r) {
  let i = t.x - e.x,
    a = t.y - e.y,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? -a / o : 0,
    c = o > 1e-6 ? i / o : 1;
  return {
    positions: new Float32Array([e.x + s * n, e.y + c * n, e.x - s * n, e.y - c * n, t.x - s * r, t.y - c * r, t.x + s * r, t.y + c * r])
  }
}

function s(e, t) {
  let n = Math.hypot(e, t);
  if (n >= .98) return 0;
  let r = Math.exp(-(n * n) / .012) + .35 * Math.exp(-(n * n) / .06),
    i = (e, t, n, r) => Math.exp(-Math.abs(t) / (n * (1 - Math.min(1, Math.abs(e)) * .8))) * Math.exp(-(e * e) / r),
    a = Math.max(i(e, t, .018, .22), i(t, e, .018, .22)),
    o = (e + t) / Math.SQRT2,
    s = (e - t) / Math.SQRT2,
    l = .45 * Math.max(i(o, s, .012, .05), i(s, o, .012, .05)),
    u = 1 - c(.7, .98, n);
  return Math.min(1, r + a + l) * u
}

function c(e, t, n) {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - 2 * r)
}
export {
  i as a, s as i, a as n, n as o, r, o as t
};
