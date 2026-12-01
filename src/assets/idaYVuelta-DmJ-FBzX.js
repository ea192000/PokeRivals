import {
  Ui as e,
  bo as t,
  ja as n,
  uo as r
} from "regiones-Cx0SmwiM.js";
import {
  J as i,
  Q as a
} from "curvas-BnplgdOw.js";
import {
  f as o
} from "textures-wxjVGPkd.js";
import {
  dt as s,
  ft as c,
  m as l,
  mt as u,
  pt as d
} from "reglas-BWspsJum.js";

function f(e, t, r) {
  let i = n(e.x, e.z, t),
    a = n(e.x + r.x * 10, e.z + r.z * 10, t),
    o = a.sx - i.sx,
    s = a.sy - i.sy,
    c = Math.hypot(o, s);
  return c < 1e-6 ? {
    x: 1,
    y: 0,
    foreshorten: 1
  } : {
    x: o / c,
    y: s / c,
    foreshorten: c / (10 * i.scale)
  }
}

function p(e, t, r) {
  let i = n(e.x, e.z, t).scale,
    a = i > 0 ? (e.feetScreenPoint.y - e.spriteScreenCenter.y) / i : 0;
  return {
    p: e.pos,
    t: r,
    h: a
  }
}

function m(e, t) {
  return n(e.x, e.z, t).scale
}

function h(e, t, n, r) {
  t.isAlive && e.push(p(t, n, r))
}

function g(n, l, f, p) {
  let m = f.radio ?? 16,
    h = d(l.pos, p, o(f), t),
    g = a(n, l).filter(t => !t.isInvulnerable && e(`melee`, t.estado) > 0).map(i),
    _ = u(l.pos, p, 0, h, g, m + r.bodyRadius),
    v = _ ? _.cuerpo : {
      x: l.x + p.x * h,
      z: l.z + p.z * h
    };
  return {
    largo: h,
    radio: m,
    pega: _ !== null,
    vuelta: s(v, p, c(v, p, t), t)
  }
}

function _(e, t, r, i, a) {
  for (let o = 1; o < t.length; o += 2) {
    let s = t[o - 1],
      c = t[o],
      l = n(s.x, s.z, r),
      u = n(c.x, c.z, r);
    e.moveTo(l.sx, l.sy).lineTo(u.sx, u.sy).stroke({
      width: 2.5 * l.scale,
      color: i,
      alpha: a,
      cap: `round`
    })
  }
}

function v(e) {
  return (t, n, r, i) => l(t, n, r, i, n => t.fx.add(new e(t, n)))
}
export {
  m as a, h as i, _ as n, f as o, g as r, v as t
};
