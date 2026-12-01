import { nt as e } from "./index-BQ8Az2p1.js";
import { $r as t, Xa as n, Pi as i, Mi as a } from "./regiones-Cx0SmwiM.js";
import { ln as r } from "./curvas-BnplgdOw.js";
import { Oa as o, uo as s, zi as c } from "./regiones-Cx0SmwiM.js";
var l = {
    carga: i.largo,
    bombeos: [.24, .64],
    giroMax: 5,
    embestida: .16,
    paso: 52,
    extensionInicial: .75,
    parada: .14,
    despedida: 110,
    vuelo: .34,
    vueloMin: .4,
    fueraDeJuego: .8,
    alturaVuelo: 16,
    choqueMin: 20,
    recuperaGolpe: .42,
    recuperaFallo: .76
  },
  u = [{
    stat: `ataque`,
    etapas: -1,
    en: 0
  }, {
    stat: `defensa`,
    etapas: -1,
    en: .35
  }];

function d(e, t, n, i) {
  let a = r(i),
    o = l.paso * a,
    s = n * (l.extensionInicial + (1 - l.extensionInicial) * a);
  return {
    cuerpo: {
      x: e.x + t.x * o,
      z: e.z + t.z * o
    },
    frente: {
      x: e.x + t.x * (o + s),
      z: e.z + t.z * (o + s)
    },
    largo: s
  }
}

function f(e) {
  return l.paso + e
}

function p(n, r, i, a, o, s, l) {
  let u = d(n, r, i, o),
    f = a <= 0 ? n : d(n, r, i, a).frente,
    p = s.filter(t => e(n, r, t.pos)),
    m = t(f, u.frente, p, l);
  if (!m) return null;
  let h = c(f, u.frente),
    g = h > 1e-6 ? c(f, m.at) / h : 0,
    _ = a <= 0 ? o * g : a + (o - a) * g;
  return {
    id: m.id,
    at: m.at,
    cuerpo: d(n, r, i, _).cuerpo,
    k: _
  }
}

function m(t, n, r, i, a) {
  if (!e(t, n, a)) return !1;
  let s = f(r),
    c = a.x - t.x,
    l = a.z - t.z,
    u = c * n.x + l * n.z,
    d = -c * n.z + l * n.x,
    p = Math.max(0, Math.min(s, u));
  return o.hypot(u - p, d) <= i
}

function h(e) {
  return e !== null && e.efectividad > 0
}

function g(e, t, r, i, c = l.despedida) {
  let u = t.x - e.x,
    d = t.z - e.z,
    f = o.hypot(u, d),
    p = o.hypot(r.x, r.z) || 1,
    m = f > 1e-6 ? {
      x: u / f,
      z: d / f
    } : {
      x: r.x / p,
      z: r.z / p
    },
    h = {
      x: Math.min(i.halfWidth, Math.max(-i.halfWidth, t.x)),
      z: Math.min(i.depth, Math.max(0, t.z))
    },
    g = n(i, h, m, a(h, m, c, i), s.bodyRadius),
    _ = c > 0 ? Math.sqrt(Math.max(0, Math.min(1, g / c))) : 0,
    v = l.vuelo * Math.max(l.vueloMin, _);
  return {
    desde: h,
    dir: m,
    largo: g,
    destino: {
      x: h.x + m.x * g,
      z: h.z + m.z * g
    },
    contraPared: c - g > l.choqueMin,
    vuelo: v,
    tumbado: l.fueraDeJuego - l.parada - v
  }
}

function _(e, t) {
  let n = e.vuelo > 0 ? Math.max(0, Math.min(1, t / e.vuelo)) : 1,
    r = (1 - (1 - n) * (1 - n)) * e.largo;
  return {
    x: e.desde.x + e.dir.x * r,
    z: e.desde.z + e.dir.z * r
  }
}

function v(e, t) {
  if (!(e.vuelo > 0)) return 0;
  let n = Math.max(0, Math.min(1, t / e.vuelo));
  return 4 * n * (1 - n)
}
export {
  h as a, _ as c, v as i, d as l, l as n, g as o, f as r, m as s, u as t, p as u
};