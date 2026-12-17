// Holes in the floor (nest, collapse): the abyss under them and its mist
import { tono as C, azarDePunto as S, lienzo as T, punto as y } from "/js/arenas/common/pixels.js";
import { $ as D } from "/js/game/shape-distance.js";
import { J as v } from "/js/game/shape-bounds.js";

var Nt = [329483, 659223, 1120549, 1713203];

var Pt = [1053980, 1909806, 2831166, 3818576];

var Ft = {
    claro: 11056065,
    medio: 8226967
  };

var It = {
    luz: 9082533,
    sombra: 2501685
  };

var Lt = 16;

var N = {
    desde: 3,
    hasta: 18,
    densidad: .1
  };

var Rt = 70;

var zt = {
    Firme: 0,
    Hoyo: 1
  };

var Bt = new WeakMap;

function Vt(e) {
  let t = Bt.get(e);
  if (t) return t;
  let n = Ht(e);
  return Bt.set(e, n), n
}

function Ht(e) {
  let t = Math.round(e.halfWidth * 2),
    n = Math.round(e.depth),
    r = -e.halfWidth,
    i = e.obstaculos.filter(e => e.tipo === `hoyo`).map(e => e.forma),
    a = new Uint8Array(t * n),
    o = new Float32Array(t * n).fill(N.hasta + 1),
    s = i.map(v);
  for (let c = 0; c < n; c++)
    for (let n = 0; n < t; n++) {
      let l = {
          x: r + n + .5,
          z: e.depth - c - .5
        },
        u = 1 / 0;
      i.forEach((e, t) => {
        let n = s[t];
        n && (l.x < n.xMin - N.hasta - 1 || l.x > n.xMax + N.hasta + 1 || l.z < n.zMin - N.hasta - 1 || l.z > n.zMax + N.hasta + 1) || (u = Math.min(u, D(e, l)))
      }), u < 0 && (a[c * t + n] = zt.Hoyo), o[c * t + n] = Math.max(0, Math.min(N.hasta + 1, u))
    }
  return {
    ancho: t,
    alto: n,
    x0: r,
    piso: a,
    orilla: o
  }
}

function Ut(e) {
  if (!e.obstaculos.some(e => e.tipo === `hoyo`)) return null;
  let t = Vt(e),
    n = T(t.ancho, t.alto);
  for (let r = 0; r < t.ancho; r++) {
    let i = 1 / 0;
    for (let a = 0; a < t.alto; a++) {
      let o = a * t.ancho + r;
      t.piso[o] === zt.Hoyo ? (i++, i <= Lt ? Gt(n, r, a, i / Lt) : Wt(n, r, a, t, e)) : (i = 0, Kt(n, r, a, t.orilla[o] ?? 1 / 0))
    }
  }
  return {
    lienzo: n,
    x0: t.x0,
    zMax: e.depth
  }
}

function Wt(e, t, n, r, i) {
  let a = {
      x: r.x0 + t + .5,
      z: i.depth - n - .5
    },
    o = 0;
  for (let e of i.obstaculos) e.tipo === `hoyo` && (o = Math.max(o, -D(e.forma, a)));
  let s = Math.max(0, 1 - o / Rt),
    c = (S(t >> 2, n >> 3, 43797) - .5) * .12;
  y(e, t, n, C(Nt, .08 + s * .62 + c, t, n, .8))
}

function Gt(e, t, n, r) {
  let i = (S(t >> 3, n >> 1, 50341) - .5) * .25,
    a = S(t, n >> 2, 50342) < .06 ? -.3 : 0;
  y(e, t, n, C(Pt, .85 - r * .8 + i + a, t, n, .7))
}

function Kt(e, t, n, r) {
  if (r < 1.5) {
    y(e, t, n, Ft.claro);
    return
  }
  if (r < 2.5) {
    S(t, n, 61712) < .7 && y(e, t, n, Ft.medio);
    return
  }
  if (r < N.desde || r > N.hasta) return;
  let i = t >> 2,
    a = n >> 2,
    o = N.densidad * (1.6 - r / N.hasta);
  if (S(i, a, 40535) >= o) return;
  let s = (t & 3) - 1,
    c = (n & 3) - 1;
  s < 0 || c < 0 || s > 1 || c > 1 || y(e, t, n, s + c === 0 ? It.luz : s + c === 2 ? It.sombra : Ft.medio)
}

function qt(e) {
  let t = e.obstaculos.filter(e => e.tipo === `hoyo`).map(e => v(e.forma));
  if (t.length === 0) return null;
  let n = Vt(e),
    r = Math.max(-e.halfWidth, Math.floor(Math.min(...t.map(e => e.xMin)))),
    i = Math.min(e.halfWidth, Math.ceil(Math.max(...t.map(e => e.xMax)))),
    a = Math.max(0, Math.floor(Math.min(...t.map(e => e.zMin)))),
    o = Math.min(e.depth, Math.ceil(Math.max(...t.map(e => e.zMax)))),
    s = T(i - r, o - a),
    c = Math.round(r - n.x0),
    l = Math.round(e.depth - o);
  for (let e = 0; e < s.ancho; e++) {
    let t = 1 / 0;
    for (let r = 0; r < s.alto; r++) {
      let i = (r + l) * n.ancho + e + c;
      n.piso[i] === zt.Hoyo ? (t++, y(s, e, r, 16777215, t <= Lt ? 110 : 255)) : t = 0
    }
  }
  return {
    lienzo: s,
    x0: r,
    zMax: o
  }
}

export { Ut, qt };
