import {
  Oa as e,
  Pi as t,
  Ui as n,
  ja as r,
  zi as i
} from "/js/rules/regions.js";
import {
  o as a,
  t as o
} from "/js/game/curves.js";
import {
  r as s
} from "/js/game/lightning-path.js";
import {
  t as c
} from "/js/engine/color-mix.js";
var l = {
    carga: t.corto,
    lider: .2,
    pasosLider: 13,
    reDescargas: {
      min: 1,
      max: 3
    },
    entreDescargas: {
      min: .06,
      max: .1
    },
    brilloReDescarga: [.72, .52, .38],
    apagado: .045,
    persistencia: .55,
    empuje: 14,
    aturdimiento: .3
  },
  u = l.carga + l.lider;

function d(e) {
  let {
    min: t,
    max: n
  } = l.reDescargas, r = Math.min(n, t + Math.floor(e() * (n - t + 1))), i = [{
    t: 0,
    brillo: 1
  }], a = 0;
  for (let t = 0; t < r; t++) a += l.entreDescargas.min + e() * (l.entreDescargas.max - l.entreDescargas.min), i.push({
    t: a,
    brillo: l.brilloReDescarga[t] ?? .3
  });
  return i
}

function f(t, n) {
  let r = 0;
  for (let i of n) {
    let n = t - i.t;
    n >= 0 && (r = Math.max(r, i.brillo * e.exp(-n / l.apagado)))
  }
  return r
}

function p(e) {
  return e.reduce((e, t) => Math.max(e, t.t), 0)
}

function m(e) {
  if (!(e > 0)) return 0;
  let t = Math.min(1, e / l.lider);
  return Math.min(1, Math.ceil(t * l.pasosLider - 1e-9) / l.pasosLider)
}

function h(e, t, r, a) {
  return n(`proyectil`, a) > 0 && i(e, r) <= t
}

function g(e, t) {
  e.moveTo(t[0] ?? 0, t[1] ?? 0);
  for (let n = 2; n + 1 < t.length; n += 2) e.lineTo(t[n], t[n + 1]);
  return e
}

function _(e, t, n, r, i, s) {
  let c = o(1 - r / s.domo),
    l = Math.max(c * c, i * .6);
  if (e.visible = l > .02, !e.visible) return;
  let u = t.scale,
    d = .55 + .45 * a(r / s.crece),
    f = n * 2 * 1.25 * u * d;
  e.position.set(t.sx, t.sy), e.scale.set(f / 128, f * s.aspecto / 128), e.alpha = Math.min(s.alfaMax, l)
}

function v(e, t, n, r, i, a) {
  t.length < 2 || r <= 0 || (e.poly(s(t, n * 2.8), !0).fill({
    color: a.glow,
    alpha: .35 * r
  }), e.poly(s(t, n * 1.75, .25), !0).fill({
    color: a.rim,
    alpha: Math.min(1, r * 1.1)
  }), e.poly(s(t, n * 1.35, .25), !0).fill({
    color: i,
    alpha: Math.min(1, r * 1.1)
  }), e.poly(s(t, n * .55, .3), !0).fill({
    color: a.core,
    alpha: Math.min(1, r)
  }))
}

function y(e, t, n, i, a, s, l, u) {
  let {
    e: d,
    stroke: f,
    fade: p
  } = l, m = i * o(d / u.avanza), h = o(d / u.enfria), _ = c(u.colores.hot, h), v = 1 - p;
  if (!(v <= 0))
    for (let i of t) {
      let t = [];
      for (let e = 0; e < i.points.length && !((i.dist[e] ?? 0) > m); e++) {
        let o = i.points[e];
        if (!o) continue;
        let s = r(n.x + o.x, n.z + o.z, a);
        t.push(s.sx, s.sy)
      }
      if (t.length < 4) continue;
      let o = (i.gen === 0 ? u.anchos[0] : i.gen === 1 ? u.anchos[1] : u.anchos[2]) * s;
      g(e, t).stroke({
        width: o * 2.2,
        color: u.colores.ash,
        alpha: .35 * v,
        join: `miter`,
        cap: `butt`
      }), g(e, t).stroke({
        width: o * 1.3,
        color: u.colores.char,
        alpha: .9 * v,
        join: `miter`,
        cap: `butt`
      });
      let c = Math.max(f, 1 - h);
      c > .02 && g(e, t).stroke({
        width: o * .7,
        color: f > .3 ? u.colores.core : _,
        alpha: Math.min(1, c * 1.2) * v,
        join: `miter`,
        cap: `butt`
      })
    }
}
export {
  l as a, f as c, u as i, d as l, y as n, h as o, v as r, m as s, _ as t, p as u
};
