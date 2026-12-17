// Drawing helpers shared by arena parts and the earthquake (shapes, texture cache, flower beds)
import { $ as D } from "/js/game/shape-distance.js";
import { w as E } from "/js/game/shape-anchor.js";
import { XT as de } from "/js/game/pixels-to-canvas.js";
import { azarConSemilla as m } from "/js/arenas/common/pixels.js";
import { w as n } from "/js/engine/canvas-pool.js";
import { ft as re, J as v } from "/js/game/shape-bounds.js";

var $e = {
    centro: [{
      petalo: 15911242,
      sombra: 12619818,
      ojo: 8012824
    }, {
      petalo: 15768126,
      sombra: 12347942,
      ojo: 6961172
    }],
    petalo: [{
      petalo: 15764662,
      sombra: 12344970,
      ojo: 16178296
    }, {
      petalo: 14176398,
      sombra: 10236006,
      ojo: 16178296
    }],
    anillo: [{
      petalo: 15920870,
      sombra: 12367044,
      ojo: 15254602
    }, {
      petalo: 12099810,
      sombra: 8679604,
      ojo: 15917200
    }]
  };

var et = [`centro`, `petalo`, `anillo`].flatMap(e => $e[e].flatMap(t => Array.from({
    length: 3
  }, (n, r) => ({
    parte: e,
    color: t,
    forma: r
  }))));

var k = {
    borde: 3,
    frente: 4,
    sombra: 3,
    juntaCada: 7
  };

var Yt = 8;

var Xt = {
    cada: 12,
    min: 12,
    max: 28
  };

var P = {
    desde: .24,
    hasta: .93,
    temblor: .035
  };

var Zt = {
    espiral: .1,
    marco: .03
  };

var Qt = .045;

var $t = .07;

var tn = .12;

function nn(e) {
  if (e.forma !== `circulo` && e.forma !== `capsula`) return null;
  let t = e.forma === `circulo` ? {
      x: e.x,
      z: e.z
    } : {
      x: (e.x1 + e.x2) / 2,
      z: (e.z1 + e.z2) / 2
    },
    n = m(Math.floor(Math.abs(t.x * 73 + t.z * 131)) + 7),
    r = e.forma === `capsula` ? 2 * Math.hypot(e.x2 - e.x1, e.z2 - e.z1) : 0,
    i = Math.max(Xt.min, Math.min(Xt.max, Math.round((Math.PI * 2 * e.radio + r) / Xt.cada))),
    a = n() * Math.PI * 2,
    o = Array.from({
      length: i
    }, (r, o) => F(e, t, a + (o + (n() - .5) * .5) / i * Math.PI * 2)),
    s = (e, n) => {
      let r = Math.floor(e),
        a = o[(r % i + i) % i] ?? t,
        s = o[((r + 1) % i + i) % i] ?? a,
        c = e - r,
        l = {
          x: a.x + (s.x - a.x) * c,
          z: a.z + (s.z - a.z) * c
        };
      return {
        x: t.x + (l.x - t.x) * n,
        z: t.z + (l.z - t.z) * n
      }
    },
    c = Math.max(...o.map(e => Math.hypot(e.x - t.x, e.z - t.z))),
    l = rn(i, Math.max(3, Math.round(c * (P.hasta - P.desde) / Yt)), s, t, n),
    u = o.flatMap((e, n) => [e, sn(e, o[(n + 1) % i] ?? e, t, Zt.marco)]),
    d = o.map((e, r) => {
      let i = s(r, .5),
        a = (n() - .5) * 2 * Qt;
      return [s(r, .05), {
        x: i.x - (e.z - t.z) * a,
        z: i.z + (e.x - t.x) * a
      }, e]
    }),
    f = [.06, .1, .15].map(e => o.map((t, r) => s(r, e * (.8 + n() * .4)))),
    p = l.filter((e, t) => t % 2 == 0),
    h = p.flatMap((e, t) => t > i && t < p.length - 1 && n() < $t ? [t] : []),
    g = h.flatMap(e => [an(p[e], p[e + 1], n), an(p[e + 1], p[e], n)]),
    _ = l.filter(() => n() < tn),
    v = p.filter((e, t) => t > i && n() < .08).slice(0, 6).map(e => ({
      en: e,
      color: Math.floor(n() * 4),
      giro: n() * Math.PI
    })),
    ee = n() < .6 ? s(Math.floor(n() * i), .45 + n() * .25) : null;
  return {
    centro: t,
    radios: d,
    espiral: l,
    rotos: h,
    sueltos: g,
    nudo: f,
    marco: u,
    zigzag: n() < .45 ? on(i, s, n) : [],
    gotas: _,
    hojas: v,
    presa: ee
  }
}

function rn(e, t, n, r, i) {
  let a = e * t,
    o = Array.from({
      length: a + 1
    }, (e, t) => {
      let r = P.desde + (P.hasta - P.desde) * t / a;
      return n(t, Math.min(P.hasta + .02, r + (i() - .5) * 2 * P.temblor))
    });
  return o.flatMap((e, t) => {
    let n = o[t + 1];
    return n ? [e, sn(e, n, r, Zt.espiral)] : [e]
  })
}

function an(e, t, n) {
  if (!e || !t) return [];
  let r = (t.x - e.x) * .3,
    i = (t.z - e.z) * .3,
    a = (n() < .5 ? -1 : 1) * (.6 + n() * .5);
  return [e, {
    x: e.x + r * .6,
    z: e.z + i * .6
  }, {
    x: e.x + r - i * a,
    z: e.z + i + r * a - 1.5
  }]
}

function on(e, t, n) {
  let r = Math.floor(n() * e);
  return [r, r + Math.round(e / 2)].map(e => Array.from({
    length: 9
  }, (n, r) => t(e + (r % 2 == 0 ? -.18 : .18), .16 + r * .045)))
}

function sn(e, t, n, r) {
  let i = {
      x: (e.x + t.x) / 2,
      z: (e.z + t.z) / 2
    },
    a = Math.hypot(n.x - i.x, n.z - i.z) || 1,
    o = Math.min(1, r * Math.hypot(t.x - e.x, t.z - e.z) / a);
  return {
    x: i.x + (n.x - i.x) * o,
    z: i.z + (n.z - i.z) * o
  }
}

function F(e, t, n, r = 1) {
  let i = Math.cos(n),
    a = Math.sin(n),
    o = 0,
    s = 400;
  for (let n = 0; n < 30; n++) {
    let n = (o + s) / 2;
    D(e, {
      x: t.x + i * n,
      z: t.z + a * n
    }) < -r ? o = n : s = n
  }
  return {
    x: t.x + i * o,
    z: t.z + a * o
  }
}

var ln = 64;

var un = 5;

var dn = Math.PI * 2 / 3;

var I = {
    distancia: 14,
    salidas: 40,
    muros: 10,
    telas: 8,
    orilla: 16,
    porTela: 2
  };

var fn = {
    distancia: 7,
    grupos: 4,
    salidas: 30
  };

var pn = {
    arbol: 14,
    tronco: 13,
    arbusto: 9,
    mata: 7,
    piedra: 1
  };

var mn = .32;

function hn(e) {
  let t = e.obstaculos.filter(e => e.tipo === `charco`).map(e => e.forma),
    n = e.obstaculos.filter(e => e.tipo === `muro`).map(e => e.forma),
    r = [0, 1].flatMap(t => [E(t, e), E(t, e, 0, 2), E(t, e, 1, 2)]),
    i = [],
    a = [],
    o = [],
    s = m(43457),
    c = a => Math.abs(a.x) < e.halfWidth - I.orilla && a.z > I.orilla && a.z < e.depth - I.orilla && r.every(e => Math.hypot(e.x - a.x, e.z - a.z) > I.salidas) && n.every(e => D(e, a) > I.muros) && t.every(e => D(e, a) > I.telas) && i.every(e => Math.hypot(e.en.x - a.x, e.en.z - a.z) > 22),
    l = t => Math.abs(t.x) < e.halfWidth - 8 && t.z > 8 && t.z < e.depth - 8 && r.every(e => Math.hypot(e.x - t.x, e.z - t.z) > fn.salidas) && n.every(e => D(e, t) > 4) && i.every(e => Math.hypot(e.en.x - t.x, e.en.z - t.z) > 14);
  return {
    anclas: t.map((e, t) => {
      let r = nn(e);
      if (!r) return [];
      let u = r.centro,
        d = n.flatMap(t => {
          let n = gn(t, u);
          return D(e, n.hasta) < ln ? [n] : []
        }).slice(0, 3);
      for (let t = 0; t < un && d.length < un; t++) {
        let t = _n(d.map(e => Math.atan2(e.hasta.z - u.z, e.hasta.x - u.x)));
        if (d.length >= 3 && t.ancho < dn) break;
        let n = d.filter(e => e.de === `arbusto`).length < I.porTela && d.length % 2 == 0 ? `arbusto` : `mata`;
        d.push(vn({
          t: e,
          c: u,
          ang: t.medio,
          quiere: n
        }, n === `arbusto` ? c : l, s, {
          arbustos: i,
          matas: a,
          piedras: o
        }))
      }
      return yn(e, u, t, l, a), d.map(t => {
        let n = Math.atan2(t.hasta.z - u.z, t.hasta.x - u.x);
        return {
          desde: [F(e, u, n - mn), F(e, u, n + mn)],
          hasta: t.hasta,
          altura: pn[t.de],
          de: t.de
        }
      })
    }),
    arbustos: i,
    matas: a,
    piedras: o
  }
}

function gn(e, t) {
  if (e.forma === `capsula`) {
    let n = e.x2 - e.x1,
      r = e.z2 - e.z1,
      i = Math.max(.1, Math.min(.9, ((t.x - e.x1) * n + (t.z - e.z1) * r) / (n * n + r * r || 1)));
    return {
      hasta: xn({
        x: e.x1 + n * i,
        z: e.z1 + r * i
      }, t, e.radio * .5),
      de: `tronco`
    }
  }
  return {
    hasta: xn(re(e), t, 2),
    de: `arbol`
  }
}

function _n(e) {
  if (e.length === 0) return {
    ancho: Math.PI * 2,
    medio: -Math.PI / 2
  };
  let t = [...e].sort((e, t) => e - t),
    n = {
      ancho: 0,
      medio: 0
    };
  return t.forEach((e, r) => {
    let i = r + 1 < t.length ? t[r + 1] ?? e : (t[0] ?? e) + Math.PI * 2;
    i - e > n.ancho && (n = {
      ancho: i - e,
      medio: (e + i) / 2
    })
  }), n
}

function vn(e, t, n, r) {
  let {
    t: i,
    c: a,
    ang: o,
    quiere: s
  } = e;
  for (let e of [0, .3, -.3, .6, -.6]) {
    let c = xn(F(i, a, o + e, 0), a, -(s === `arbusto` ? I.distancia : fn.distancia));
    if (t(c)) return s === `arbusto` ? r.arbustos.push({
      en: c,
      tamano: Math.floor(n() * 3)
    }) : r.matas.push(c), {
      hasta: c,
      de: s
    }
  }
  let c = r.piedras,
    l = xn(F(i, a, o, 0), a, -6);
  return c.push(l), {
    hasta: l,
    de: `piedra`
  }
}

function yn(e, t, n, r, i) {
  let a = m(43472 + n),
    o = a() * Math.PI * 2;
  for (let n = 0; n < fn.grupos; n++) {
    let s = o + (n + a() * .5) / fn.grupos * Math.PI * 2,
      c = 2 + Math.floor(a() * 2);
    for (let n = 0; n < c; n++) {
      let o = F(e, t, s + (n - (c - 1) / 2) * (14 / Math.max(10, Math.hypot(...bn(e)))), 2 - a() * 6);
      r(o) && i.every(e => Math.hypot(e.x - o.x, e.z - o.z) > 4) && i.push(o)
    }
  }
}

function bn(e) {
  let t = v(e);
  return [t.xMax - t.xMin, t.zMax - t.zMin]
}

function xn(e, t, n) {
  let r = Math.hypot(t.x - e.x, t.z - e.z) || 1;
  return {
    x: e.x + (t.x - e.x) / r * n,
    z: e.z + (t.z - e.z) / r * n
  }
}

var ha = new Map;

function J(e, t) {
  let r = ha.get(e);
  if (r) return r;
  let i = n.from(de(t()));
  return i.source.scaleMode = `nearest`, ha.set(e, i), i
}

export { $e, et, k, nn, F, hn, ha, J };
