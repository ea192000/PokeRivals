import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  Na as t,
  Pa as n,
  Za as r,
  eo as i,
  ja as a,
  uo as o
} from "/js/rules/regions.js";
import {
  d as s
} from "/js/game/team.js";
import {
  qt as c
} from "/js/game/curves.js";
import {
  s as l
} from "/js/engine/filter.js";
import {
  _ as u,
  a as d,
  d as f,
  f as p,
  m,
  o as h,
  p as g,
  s as _,
  u as v
} from "/js/game/ambush.js";
var y = {
    retirada: .4,
    hueco: .5,
    salida: .25,
    cooldown: 0,
    fueraDeCombate: 0,
    empujeSalida: 14,
    esperaTrasKo: 5,
    toque: .2,
    amague: .15
  },
  ee = {
    retirada: `hueco`,
    hueco: `salida`,
    salida: `listo`,
    listo: `listo`
  };

function b(e, t) {
  switch (t) {
    case `retirada`:
      // KO still needs the withdraw beam (trainer recalls the fainted mon) before the next throw.
      // Only skip when there is nobody out (first send: de === null).
      return e.de === null ? 0 : y.retirada;
    case `hueco`:
      return y.hueco;
    case `salida`:
      return y.salida;
    case `listo`:
      return 1 / 0
  }
}

function te(e, t, r, i = n) {
  let a = e.activo,
    o = a !== null && (e.equipo[a]?.ko ?? !0),
    s = {
      jugadorId: e.id,
      ladoId: e.ladoId,
      de: a,
      desdeKo: o,
      a: t,
      caida: S(r, e.ladoId, i),
      fase: `retirada`,
      t: 0
    };
  return b(s, `retirada`) > 0 ? s : {
    ...s,
    fase: `hueco`
  }
}

function ne(e, t) {
  if (e.fase === `listo` || !(t > 0)) return {
    cambio: e,
    entradas: []
  };
  let n = [],
    r = e.fase,
    i = e.t + t;
  for (; r !== `listo` && i >= b(e, r) - 1e-9;) i = Math.max(0, i - b(e, r)), r = ee[r], n.push(r);
  return {
    cambio: {
      ...e,
      fase: r,
      t: r === `listo` ? 0 : i
    },
    entradas: n
  }
}

function re(e, t) {
  return e !== void 0 && t - e < y.fueraDeCombate
}

function ie(e, t, n, r = {}) {
  let i = e.equipo[t];
  if (!Number.isInteger(t) || !i || i.ko || r.cambiando) return !1;
  let a = e.activo;
  return a === null ? !0 : t === a ? !1 : e.equipo[a]?.ko ? !0 : !r.activoOcupado && n >= e.cooldownCambio && !re(r.ultimoCombate, n)
}

function ae(e, t, n) {
  let r = e.activo;
  if (r === null || e.equipo[r]?.ko) return 0;
  let i = n === void 0 ? 0 : n + y.fueraDeCombate - t;
  return Math.max(0, e.cooldownCambio - t, i)
}

function oe(e) {
  return e === 0 ? -1 : 1
}

function x(e, t = n) {
  let r = 2 * t.halfWidth / 3,
    i = t.halfWidth - r;
  return oe(e) < 0 ? {
    xMin: -t.halfWidth,
    xMax: -i,
    zMin: 0,
    zMax: t.depth
  } : {
    xMin: i,
    xMax: t.halfWidth,
    zMin: 0,
    zMax: t.depth
  }
}

function S(e, t, a = n) {
  let s = x(t, a),
    c = Number.isFinite(e.x) ? e.x : (s.xMin + s.xMax) / 2,
    l = Number.isFinite(e.z) ? e.z : (s.zMin + s.zMax) / 2,
    u = {
      x: Math.min(s.xMax, Math.max(s.xMin, c)),
      z: Math.min(s.zMax, Math.max(s.zMin, l))
    };
  return !se(a) || a.obstaculos.length === 0 || r(a, u, o.bodyRadius) ? u : i(a, u, o.bodyRadius)
}

function se(e) {
  return `obstaculos` in e
}

function C(e = 0, t = 1) {
  let n = Math.max(1, Math.floor(t));
  return (Math.min(n - 1, Math.max(0, Math.floor(e))) - (n - 1) / 2) * 120
}

function w(e, t = n, r = 0, i = 1) {
  let a = x(e, t);
  return {
    x: (a.xMin + a.xMax) / 2,
    z: t.depth / 2 + C(r, i)
  }
}

function ce(e, t, n, r = 2 * o.bodyRadius, i = y.empujeSalida) {
  return n.map(n => {
    if (n.ladoId === t) return {
      x: 0,
      z: 0
    };
    let a = n.pos.x - e.x,
      o = n.pos.z - e.z,
      s = Math.hypot(a, o);
    return s >= r ? {
      x: 0,
      z: 0
    } : s < 1e-6 ? {
      x: -oe(t) * i,
      z: 0
    } : {
      x: a / s * i,
      z: o / s * i
    }
  })
}

function T(e) {
  let t = e.equipo.length,
    n = e.activo ?? -1;
  for (let r = 1; r <= t; r++) {
    let i = (n + r + t) % t;
    if (i !== e.activo && !e.equipo[i]?.ko) return i
  }
  return null
}

function le(e) {
  let t = e.anterior;
  return t !== null && t !== e.activo && e.equipo[t] && !e.equipo[t].ko ? t : T(e)
}

function ue(e, t, n) {
  let r = e.equipo.length,
    i = e.equipo.flatMap((t, n) => t.ko || n === e.activo ? [] : [n]);
  if (i.length === 0 || r === 0) return null;
  let a = t ?? e.activo ?? -1;
  if (!Number.isInteger(n) || n === 0) return i.includes(a) ? a : i[0] ?? null;
  let o = Math.sign(n),
    s = a;
  for (let e = 0; e < Math.abs(n); e++)
    for (let e = 0; e < r && (s = (s + o + r) % r, !i.includes(s)); e++);
  return s
}

function de(e, t) {
  return t - e >= y.esperaTrasKo
}

function fe(e, t) {
  let n = t.de !== null && !e.equipo[t.de]?.ko ? t.de : e.anterior;
  return {
    ...e,
    activo: t.a,
    anterior: n
  }
}

function pe(e) {
  return e.de !== null && !e.desdeKo
}

function me(e, t, n) {
  return {
    ...s(e, t.a),
    cooldownCambio: pe(t) ? n + y.cooldown : n
  }
}
var E = {
    alto: 6,
    ancho: 320,
    placa: 40,
    nariz: 6
  },
  D = E,
  O = 480,
  he = [5661039, 6121590, 6582141],
  ge = [7569293, 8029844, 8490395],
  k = 9872046,
  _e = 7569292,
  ve = 4871265,
  A = 3094080,
  ye = [3489096, 3818061, 4147026],
  be = [4081234, 4410199, 4739164],
  xe = [4410456, 4739421, 5068386],
  Se = 1777446,
  j = {
    ancho: 2 * D.ancho,
    tapa: {
      fila: 0,
      alto: O
    },
    caraDerecha: {
      fila: O,
      alto: D.alto
    },
    caraIzquierda: {
      fila: O + D.alto,
      alto: D.alto
    },
    caraFrente: {
      fila: O + 2 * D.alto,
      alto: D.alto
    },
    alto: O + 3 * D.alto
  };

function M(e, t, n, r) {
  return e[Math.max(0, Math.min(2, Math.floor(t * 3 + (m(n, r) - .5) * .9)))] ?? e[1]
}

function N(e, t, n, r) {
  return .6 * e(t * .125, n) + .4 * h(t, n, r)
}

function P(e) {
  return (e % D.placa + D.placa) % D.placa
}

function Ce(e, t, n, r, i, a) {
  if (t === 0) return k;
  if (t < D.nariz) return M(ge, N(e, r, n, 3), r, i);
  if (t === D.nariz) return A;
  let o = P(t - D.nariz - 1),
    s = P(n);
  return o === D.placa - 1 || s === 0 ? A : we(o, s, a) ?? Te(o, s, a) ?? M(he, N(e, r, n, 1), r, i)
}

function we(e, t, n) {
  let r = e === 3 || e === 4 || e === D.placa - 5 || e === D.placa - 6,
    i = t === 3 || t === 4 || t === D.placa - 4 || t === D.placa - 5;
  if (!r || !i) return null;
  let a = n ? e === 3 || e === D.placa - 6 : e === 4 || e === D.placa - 5,
    o = t === 4 || t === D.placa - 4;
  return a && o ? k : !a && !o ? A : ve
}

function Te(e, t, n) {
  let r = n ? e === 0 : e === D.placa - 2,
    i = n ? e === D.placa - 2 : e === 0;
  return t === D.placa - 1 || r ? _e : t === 1 || i ? ve : null
}

function F(e, t, n, r, i) {
  return r === D.alto - 1 ? Se : i ? A : M(t, N(e, n, r, 5) * .8 + (1 - r / (D.alto - 1)) * .35 - .1, n, r)
}
var I = null;

function Ee() {
  if (I) return I;
  let e = j,
    t = v(e.ancho, e.alto),
    n = _(97, 1024, 16, 3);
  for (let r = 0; r < O; r++) {
    let i = 479 - r;
    for (let a = 0; a < e.ancho; a++) {
      let e = a < D.ancho,
        o = e ? D.ancho - 1 - a : a - D.ancho;
      f(t, a, r, Ce(n, o, i, a, r, !e))
    }
  }
  for (let r = 0; r < D.alto; r++) {
    for (let i = 0; i < O; i++) {
      let a = P(i) === 0 && r < D.alto - 1;
      f(t, i, e.caraDerecha.fila + r, F(n, be, i, r, a)), f(t, i, e.caraIzquierda.fila + r, F(n, ye, i + 512, r, a))
    }
    for (let i = 0; i < e.ancho; i++) {
      let a = i < D.ancho ? D.ancho - 1 - i : i - D.ancho,
        o = a === D.nariz || a > D.nariz && P(a - D.nariz - 1) === D.placa - 1;
      f(t, i, e.caraFrente.fila + r, r === 0 && a === 0 ? k : F(n, xe, i, r, o && r < D.alto - 1))
    }
  }
  return I = t, t
}
var L = {
    outline: 2367518,
    red: 14826794,
    white: 16052714
  },
  De = {
    color: 15983551,
    alpha: .85,
    width: 4
  };

function Oe(e, t, n) {
  let r = (n - 1) / 2,
    i = n / 2 - 1,
    a = e - r,
    o = t - r,
    s = Math.hypot(a, o);
  if (s > i) return 0;
  let c = Math.max(2, Math.round(n * .055)),
    l = Math.max(2, Math.round(n * .03)),
    u = Math.round(n * .17),
    d = Math.round(n * .1);
  return s > i - c ? L.outline : s <= u ? s <= d ? L.white : L.outline : Math.abs(o) <= l ? L.outline : o < 0 ? L.red : L.white
}

function ke(e, t, n) {
  let r = (n - 1) / 2,
    i = n / 2 - 1,
    a = e - r,
    o = t - r,
    s = Math.hypot(a, o),
    c = Math.max(2, Math.round(n * .027)),
    l = Math.round(n * .17),
    u = Math.round(n * .1);
  return s > i ? 0 : s > i - c || s <= l && s > l - c || s <= u && s > u - c || s > l && Math.abs(o) <= c / 2 ? L.white : 0
}

function Ae(e, t, n = 12, r) {
  let i = -e + n,
    a = e - n,
    o = n,
    s = t - n,
    c = [{
      closed: !0,
      points: [{
        x: i,
        z: o
      }, {
        x: a,
        z: o
      }, {
        x: a,
        z: s
      }, {
        x: i,
        z: s
      }]
    }];
  return r && r.from > o && r.to < s ? (c.push({
    closed: !1,
    points: [{
      x: 0,
      z: o
    }, {
      x: 0,
      z: r.from
    }]
  }), c.push({
    closed: !1,
    points: [{
      x: 0,
      z: r.to
    }, {
      x: 0,
      z: s
    }]
  })) : c.push({
    closed: !1,
    points: [{
      x: 0,
      z: o
    }, {
      x: 0,
      z: s
    }]
  }), c
}
var R = .55,
  je = class {
    sprite;
    center;
    size;
    constructor(e, t, n) {
      this.center = t, this.size = n, this.sprite = new l(e), this.sprite.anchor.set(.5)
    }
    coveredDepth(e = 2) {
      let n = a(this.center.x, this.center.z, 0),
        r = this.size * R / 2 * n.scale;
      return {
        from: t(n.sx, n.sy + r, 0).z + e,
        to: t(n.sx, n.sy - r, 0).z - e
      }
    }
    update(e) {
      let t = a(this.center.x, this.center.z, e),
        n = this.size / this.sprite.texture.width * t.scale;
      this.sprite.position.set(t.sx, t.sy);
      let r = a(this.center.x, this.center.z - 10, e),
        i = a(this.center.x, this.center.z + 10, e),
        o = (i.sx - r.sx) / (i.sy - r.sy),
        s = Math.atan(o);
      this.sprite.skew.x = s, this.sprite.scale.set(n, n / Math.cos(s))
    }
  };

function Me(t, n = R, r = Oe) {
  let i = Math.max(1, Math.round(t * n)),
    a = document.createElement(`canvas`);
  a.width = t, a.height = i;
  let o = a.getContext(`2d`);
  if (!o) throw Error(window.PR_CONSOLA.texto(`sinContextoPokebola`));
  let s = o.createImageData(t, i);
  for (let e = 0; e < i; e++) {
    let i = Math.min(t - 1, Math.floor((e + .5) / n));
    for (let n = 0; n < t; n++) {
      let a = r(n, i, t);
      if (!a) continue;
      let o = (e * t + n) * 4;
      s.data[o] = a >> 16 & 255, s.data[o + 1] = a >> 8 & 255, s.data[o + 2] = a & 255, s.data[o + 3] = 255
    }
  }
  o.putImageData(s, 0, 0);
  let c = e.from(a);
  return c.source.scaleMode = `nearest`, c
}
var z = [5527850, 6843444],
  B = [{
    petalo: 14260912,
    sombra: 11038858
  }, {
    petalo: 14208120,
    sombra: 11050064
  }, {
    petalo: 13950148,
    sombra: 10399380
  }, {
    petalo: 11114188,
    sombra: 8351392
  }],
  Ne = 14993504,
  V = 960,
  H = {
    candidatos: 32e3,
    base: .06,
    cercaDelPasto: 30,
    cercaDelMuro: 26,
    separacion: 3,
    grupito: .45,
    margen: 6
  };

function U(e, t, n) {
  return {
    x: -e.halfWidth + t + .5,
    z: e.depth - n - .5
  }
}

function W(e, t) {
  let n = Math.hypot(t.x, t.z - e.depth / 2);
  return Math.abs(t.x) < 2 || Math.abs(n - 99.5) < 1.6 || Math.abs(n - 22) < 1.6
}

function G(e, t, n, r, i, a) {
  let o = i - n,
    s = a - r,
    c = Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / Math.max(1e-9, o * o + s * s)));
  return Math.hypot(e - (n + o * c), t - (r + s * c))
}

function Pe(e) {
  let t = w(0, e),
    n = w(1, e),
    r = e.depth / 2;
  return [{
    a: t,
    b: {
      x: t.x * .55,
      z: r - 9
    },
    ancho: 40,
    fuerza: 1
  }, {
    a: {
      x: t.x * .55,
      z: r - 9
    },
    b: {
      x: -40,
      z: r + 4
    },
    ancho: 30,
    fuerza: .85
  }, {
    a: n,
    b: {
      x: n.x * .6,
      z: r + 12
    },
    ancho: 34,
    fuerza: .95
  }, {
    a: {
      x: n.x * .6,
      z: r + 12
    },
    b: {
      x: 38,
      z: r - 3
    },
    ancho: 26,
    fuerza: .8
  }, {
    a: {
      x: -6,
      z: r + 3
    },
    b: {
      x: 8,
      z: r - 2
    },
    ancho: 30,
    fuerza: .6
  }]
}

function Fe(e, t, n) {
  let r = new Uint8Array(e.ancho * e.alto),
    i = _(29152, V, 32, 3),
    a = _(29153, V, 20, 2),
    o = _(29155, V, 80, 2),
    s = Pe(t),
    c = Math.max(...s.map(e => e.ancho)) + 4,
    l = Math.max(0, Math.floor(Math.min(...s.flatMap(e => [e.a.x, e.b.x])) + t.halfWidth - c)),
    u = Math.min(e.ancho - 1, Math.ceil(Math.max(...s.flatMap(e => [e.a.x, e.b.x])) + t.halfWidth + c)),
    d = Math.max(0, Math.floor(t.depth - Math.max(...s.flatMap(e => [e.a.z, e.b.z])) - c)),
    p = Math.min(e.alto - 1, Math.ceil(t.depth - Math.min(...s.flatMap(e => [e.a.z, e.b.z])) + c));
  for (let c = d; c <= p; c++)
    for (let d = l; d <= u; d++) {
      let l = U(t, d, c),
        u = {
          x: l.x,
          z: l.z + (o(d, c) - .5) * 36
        },
        p = 0;
      for (let e of s) p = Math.max(p, e.fuerza * Math.max(0, 1 - G(u.x, u.z, e.a.x, e.a.z, e.b.x, e.b.z) / e.ancho));
      if (p <= 0) continue;
      let g = Math.max(0, Math.min(1, (i(d, c) - .4) / .24)),
        _ = Math.min(.8, p ** .8 * g * 1.15);
      if (_ <= m(d, c) || W(t, l) || n.pasto(l) < 2 || n.muro(l) < 0 || h(d, Math.floor((c + (d & 1)) / 2), 29154) < .13) continue;
      let v = a(d, c) + (m(d, c) - .5) * .25 < .5 - (_ - .5) * .3;
      f(e, d, c, v ? z[0] : z[1]), r[c * e.ancho + d] = 1
    }
  return r
}

function Ie(e, t, n, r, i) {
  r === 2 ? (f(e, t, n, i.petalo), f(e, t + 1, n, i.sombra)) : (f(e, t - 1, n, i.petalo), f(e, t + 1, n, i.sombra), f(e, t, n, Ne), r === 4 && f(e, t, n - 1, i.petalo))
}

function Le(e, t, n, r) {
  let i = c(61706),
    a = _(61707, V, 60, 2),
    o = new Set,
    s = (e, t) => Math.floor(t / H.separacion) * 1e3 + Math.floor(e / H.separacion),
    l = (e, t) => {
      for (let n = -1; n <= 1; n++)
        for (let r = -1; r <= 1; r++)
          if (o.has(s(e + r * H.separacion, t + n * H.separacion))) return !1;
      return !0
    },
    u = (r, i, a, c) => {
      if (r < H.margen || i < H.margen || r >= e.ancho - H.margen || i >= e.alto - H.margen) return !1;
      let u = U(t, r, i);
      return !l(r, i) || W(t, u) || n.muro(u) < 0 ? !1 : (o.add(s(r, i)), Ie(e, r, i, c, B[a] ?? B[0]), !0)
    };
  for (let o = 0; o < H.candidatos; o++) {
    let o = Math.floor(i() * e.ancho),
      s = Math.floor(i() * e.alto),
      c = Math.floor(i() * B.length),
      l = 2 + Math.floor(i() * 3),
      d = i(),
      f = U(t, o, s),
      p = n.pasto(f),
      m = n.muro(f),
      h = a(o, s),
      g = H.base * (.05 + 4 * h * h * h);
    if (p < 0 ? g = .022 : p < H.cercaDelPasto && (g += .3 * (1 - p / H.cercaDelPasto)), m >= 0 && m < H.cercaDelMuro && (g += .4 * (1 - m / H.cercaDelMuro)), r[s * e.ancho + o] && (g *= .15), d >= g || !u(o, s, c, l) || i() >= H.grupito) continue;
    let _ = 1 + Math.floor(i() * 3);
    for (let e = 0; e < _; e++) u(o + Math.round((i() - .5) * 10), s + Math.round((i() - .5) * 7), c, 2 + Math.floor(i() * 2))
  }
}

function Re(e, t) {
  let n = e.obstaculos.filter(e => e.tipo === `charco`).map(e => e.forma),
    r = e.obstaculos.filter(e => e.tipo === `muro`).map(e => e.forma),
    i = (e, n) => e.reduce((e, r) => Math.min(e, t(r, n)), 1 / 0);
  return {
    pasto: e => i(n, e),
    muro: e => i(r, e)
  }
}
var K = [1718549, 2379291, 3105315, 4159277],
  ze = 3037219,
  q = {
    ruido: 4,
    mata: 3,
    matas: .4,
    sueltas: 9
  },
  Be = 3874116,
  J = [1840176, 3352655, 5391740, 8812220],
  Y = [16743136, 7006463, 16767050],
  X = {
    amarillo: 14200864,
    negro: 2500138,
    borde: 9081500
  },
  Z = {
    fondo: 2040888,
    trama: 2501700,
    canto: 7031340
  },
  Ve = [2759956, 3811353, 4862752, 5914408],
  Q = {
    largo: 48,
    ancho: 8
  };

function $(e, t) {
  if (e.forma === `circulo`) return Math.hypot(t.x - e.x, t.z - e.z) - e.radio;
  if (e.forma === `capsula`) return G(t.x, t.z, e.x1, e.z1, e.x2, e.z2) - e.radio;
  if (e.forma === `afuera`) return Math.max(...e.circulos.map(e => e.radio - Math.hypot(t.x - e.x, t.z - e.z)));
  let n = Math.max(e.xMin - t.x, t.x - e.xMax),
    r = Math.max(e.zMin - t.z, t.z - e.zMax);
  return n > 0 || r > 0 ? Math.hypot(Math.max(n, 0), Math.max(r, 0)) : Math.max(n, r)
}

function He(e) {
  let t = e.obstaculos.filter(e => e.tipo === `charco` || e.tipo === `cerco` || e.tipo === `baldosa` || e.tipo === `sombra` || e.tipo === `lava` && e.efecto === `veneno` || Ye(e));
  if (t.length === 0) return null;
  let n = Math.round(e.halfWidth * 2),
    r = Math.round(e.depth),
    i = v(n, r),
    a = -e.halfWidth,
    o = p(8357, 480, 12),
    s = _(8358, 480, 6, 2),
    c = e.obstaculos.some(e => e.tipo === `charco`) ? Re(e, $) : null,
    l = c ? Fe(i, e, c) : null;
  for (let c of t) {
    let t = u(c.forma),
      l = Math.max(0, Math.floor(t.xMin - a - 26)),
      f = Math.min(n - 1, Math.ceil(t.xMax - a + 26)),
      p = Math.max(0, Math.floor(e.depth - t.zMax - 26)),
      m = Math.min(r - 1, Math.ceil(e.depth - t.zMin + 26)),
      h = (t, n) => $(c.forma, {
        x: a + t + .5,
        z: e.depth - n - .5
      }) - Ue(t, n, o(t, n));
    for (let t = p; t <= m; t++)
      for (let n = l; n <= f; n++) {
        let r = {
            x: a + n + .5,
            z: e.depth - t - .5
          },
          l = $(c.forma, r);
        l > 26 || c.deriva || (c.tipo === `charco` ? We(i, n, t, h, s(n, t)) : c.tipo === `lava` ? Ge(i, n, t, l + (o(n, t) - .5) * 16) : c.tipo === `cerco` ? (c.dana === !1 ? Ze : Ke)(i, n, t, r, c.forma, e) : c.tipo === `sombra` ? d(i, n, t, l, c.forma) : c.tipo === `hoyo` ? Xe(i, n, t, r, c.forma) : c.forma.forma === `circulo` && Qe(i, n, t, r, c.forma, Y[(c.par ?? 0) % Y.length] ?? 16777215))
      }
  }
  return c && l && Le(i, e, c, l), {
    lienzo: i,
    x0: a,
    zMax: e.depth
  }
}

function Ue(e, t, n) {
  let r = h(Math.floor(e / 3), Math.floor(t / 2), 39521);
  return n * q.ruido + (r < q.matas ? q.mata * (.5 + r / q.matas) : 0)
}

function We(e, t, n, r, i) {
  let a = r(t, n);
  if (a < 0) {
    let r = h(t, Math.floor(n / 3), 39522),
      a = (t % 3 == 0 ? -.15 : 0) + Math.floor(r * 5) * .04;
    f(e, t, n, g(K, .25 + i * .55 + a, t, n));
    return
  }
  let o = (e, i) => r(t + e, n + i) < 0;
  if (o(-1, 0) || o(0, -1) || (o(-2, 0) || o(0, -2) || o(-1, -1)) && !((t ^ n) & 1)) {
    f(e, t, n, ze);
    return
  }
  if (a >= q.sueltas) return;
  let s = 1 - a / q.sueltas;
  h(t, n, 39523) >= .16 * s * s || o(0, -1) || (f(e, t, n, K[1]), f(e, t, n - 1, K[2]))
}

function Ge(e, t, n, r) {
  if (r > 4) return;
  let i = Math.max(0, Math.min(1, (4 - r) / 22)),
    a = !(t & 1 ^ n & 1);
  i < .35 && !a || f(e, t, n, Be, Math.round(80 + 110 * i))
}

function Ke(e, t, n, r, i, a) {
  if (i.forma !== `rect` || $(i, r) > 0) return;
  let o = qe(r, i, a),
    s = (Math.floor(r.x) + Math.floor(r.z) & 15) < 8;
  f(e, t, n, o < 2 ? X.borde : s ? X.amarillo : X.negro)
}

function qe(e, t, n) {
  return t.xMax - t.xMin > t.zMax - t.zMin ? Math.abs(e.z - (t.zMin + t.zMax < n.depth ? t.zMax : t.zMin)) : Math.abs(e.x - (t.xMin + t.xMax < 0 ? t.xMax : t.xMin))
}

function Je(e) {
  let t = e.obstaculos.flatMap(e => e.tipo === `cerco` && e.dana === !1 && e.forma.forma === `rect` ? [e.forma] : []);
  return t.length === 0 ? {
    xMin: -e.halfWidth,
    xMax: e.halfWidth,
    zMin: 0,
    zMax: e.depth
  } : {
    xMin: Math.min(...t.map(e => e.xMin)),
    xMax: Math.max(...t.map(e => e.xMax)),
    zMin: Math.min(...t.map(e => e.zMin)),
    zMax: Math.max(...t.map(e => e.zMax))
  }
}

function Ye(e) {
  return e.tipo === `hoyo` && e.forma.forma === `rect`
}

function Xe(e, t, n, r, i) {
  if (i.forma !== `rect` || $(i, r) > 0) return;
  let a = Math.floor(r.z / Q.ancho),
    o = r.x + (a % 2 == 0 ? 0 : Q.largo / 2),
    s = Math.floor(r.z) % Q.ancho === 0 || (Math.floor(o) % Q.largo + Q.largo) % Q.largo === 0;
  f(e, t, n, s ? Ve[0] : g(Ve, .35 + .4 * h(Math.floor(o / Q.largo), a, 31297), t, n))
}

function Ze(e, t, n, r, i, a) {
  if (i.forma !== `rect` || $(i, r) > 0) return;
  let o = qe(r, i, a);
  f(e, t, n, o < 1 ? Z.canto : (t ^ n) & 3 ? Z.fondo : Z.trama)
}

function Qe(e, t, n, r, i, a) {
  let o = r.x - i.x,
    s = r.z - i.z,
    c = Math.hypot(o, s),
    l = i.radio + 3;
  if (c > l) return;
  let u = Math.atan2(s, o);
  c > l - 4 ? f(e, t, n, g(J, .5 - (o - s) / (l * 3), t, n)) : c > l - 5 ? f(e, t, n, J[0]) : c > l - 7 ? f(e, t, n, a) : c > l - 11 ? f(e, t, n, Math.floor((u + Math.PI) / (Math.PI * 2) * 12) % 2 == 0 ? J[2] : J[1]) : c > 7 ? f(e, t, n, g(J, .25 + .15 * Math.sin(c * .9), t, n)) : c > 5 ? f(e, t, n, a) : f(e, t, n, c > 2.5 ? J[0] : 16777215)
}

function $e(e, t) {
  let n = v(202, 202);
  for (let e = 0; e < 202; e++)
    for (let r = 0; r < 202; r++) {
      let i = Math.hypot(r + .5 - 101, e + .5 - 101);
      (Math.abs(i - 99.5) < .6 || Math.abs(i - 22) < .6) && f(n, r, e, t)
    }
  return {
    lienzo: n,
    x0: -101,
    zMax: e.depth / 2 + 101
  }
}

function et(e) {
  let t = v(2, 20);
  for (let n = 0; n < 20; n++)
    for (let r = 0; r < 2; r++) f(t, r, n, e);
  return t
}
var tt = [4856936, 6958226, 9324218, 12088544];

function nt(e) {
  let t = Math.ceil((e + 18) * 2),
    n = v(t, t),
    r = t / 2,
    i = _(27216, t, Math.max(4, Math.round(t / 4)), 2);
  for (let a = 0; a < t; a++)
    for (let o = 0; o < t; o++) {
      let t = i(o, a),
        s = Math.hypot(o + .5 - r, a + .5 - r),
        c = s - e + (t - .5) * 22,
        l = Math.max(0, Math.min(1, (18 - c) / 30));
      l <= 0 || f(n, o, a, g(tt, t * .55 + Math.max(0, 1 - s / e) * .45, o, a, .2), Math.round(255 * l))
    }
  return n
}
var rt = [3105315, 4159277, 5673530, 7384140];

function it() {
  let e = v(7, 12);
  for (let [t, n, r] of [
      [1, 7, -1],
      [3, 11, 0],
      [5, 8, 1]
    ])
    for (let i = 0; i < n; i++) {
      let a = i / n;
      f(e, t + Math.round(r * a * a * 1.5), 11 - i, g(rt, .15 + a * .8, t, i))
    }
  return e
}

function at() {
  let e = v(6, 28),
    t = [2106410, 3949130, 6844538, 10923704],
    n = [8018448, 12619808, 15253568, 16773280];
  for (let n = 2; n < 28; n++)
    for (let r = 1; r < 5; r++) f(e, r, n, g(t, r === 1 ? .9 : r === 2 ? .6 : r === 3 ? .35 : .1, r, n));
  for (let t of ot)
    for (let r = 0; r < 6; r++)
      for (let i = t - 1; i <= t + 1; i++) f(e, r, i, g(n, i === t - 1 ? .95 : r < 3 ? .6 : .3, r, i));
  for (let n = 1; n < 5; n++) f(e, n, 1, t[3]);
  return e
}
var ot = [6, 15],
  st = {
    rojo: [5903380, 10101282, 13777458, 15755866],
    azul: [1056330, 1981066, 3434192, 6986480],
    blanco: [6974066, 11053234, 14211294, 16185080]
  },
  ct = {
    ancho: 8,
    alto: 30
  },
  lt = [3816e3, 9079442, 13158608, 16053496];

function ut(e) {
  let {
    ancho: t,
    alto: n
  } = ct, r = v(t, n), i = [.15, .55, .9, .8, .62, .45, .3, .1], a = st[e];
  for (let e = 0; e < n; e++)
    for (let o = 0; o < t; o++) {
      let t = i[o] ?? .4;
      e < 3 ? f(r, o, e, g(lt, e === 0 ? t + .25 : t, o, e)) : e >= n - 2 ? f(r, o, e, lt[0]) : (e - 3) % 8 == 7 ? f(r, o, e, a[0]) : f(r, o, e, g(a, t - ((e - 3) % 8 == 0 ? 0 : .08), o, e, .3))
    }
  return r
}
export {
  ce as A, x as B, Ee as C, ne as D, me as E, S as F, w as I, ue as L, ae as M, te as N, le as O, ie as P, de as R, E as S, fe as T, Me as _, Je as a, ke as b, $ as c, nt as d, at as f, je as g, R as h, it as i, re as j, C as k, ut as l, U as m, Y as n, $e as o, G as p, ct as r, He as s, ot as t, et as u, De as v, y as w, j as x, Ae as y, T as z
};
