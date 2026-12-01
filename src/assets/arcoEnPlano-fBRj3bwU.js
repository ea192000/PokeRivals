import { ja as e } from "./regiones-Cx0SmwiM.js";
var t = .45;

function n(n, r, i, a) {
  let o = e(n.x, n.z, a),
    s = e(n.x + r.x * 40, n.z + r.z * 40, a),
    c = e(n.x - r.z * 40, n.z + r.x * 40, a),
    l = o.scale,
    u = (s.sx - o.sx) / (40 * l),
    d = (s.sy - o.sy) / (40 * l),
    f = Math.hypot(u, d),
    p = Math.max(t, f),
    m = f > 1e-4 ? u / f : 0,
    h = f > 1e-4 ? d / f : 1,
    g = (c.sx - o.sx) / (40 * l),
    _ = (c.sy - o.sy) / (40 * l),
    v = Math.hypot(g, _),
    y = Math.max(t, v),
    b = v > 1e-4 ? g / v : 1,
    x = v > 1e-4 ? _ / v : 0;
  return {
    x: o.sx,
    y: o.sy - i * l,
    ax: m * p,
    ay: h * p,
    cx: b * y,
    cy: x * y,
    escala: l
  }
}

function r(e, t, n, r) {
  let i = e.escala;
  return {
    x: e.x + (e.ax * t + e.cx * r) * i,
    y: e.y + (e.ay * t + e.cy * r) * i - n * i
  }
}

function i(e, t, n, r = 0, i = 1) {
  let a = e.length,
    o = new Float32Array(a * 4),
    s = new Float32Array(a * 4);
  for (let c = 0; c < a; c++) {
    let l = e[c] ?? {
        x: 0,
        y: 0
      },
      u = e[Math.max(0, c - 1)] ?? l,
      d = e[Math.min(a - 1, c + 1)] ?? l,
      f = d.x - u.x,
      p = d.y - u.y,
      m = Math.hypot(f, p);
    m < 1e-6 ? (f = 1, p = 0) : (f /= m, p /= m);
    let h = t(c),
      g = a > 1 ? r + (i - r) * c / (a - 1) : r;
    o.set([l.x + p * h, l.y - f * h, l.x - p * h, l.y + f * h], c * 4), s.set([g, -n, g, n], c * 4)
  }
  return {
    positions: o,
    uvs: s
  }
}
export {
  r as n, i as r, n as t
};