// Drawing helpers shared by the pieces drawn by code (outline, shading, the tree of planta/bosque/copas...)
import { azarConSemilla as m, azarDePunto as S, leer as b, lienzo as T, punto as y, tono as C } from "/js/arenas/common/pixels.js";

var fr = [2365972, 4074528, 6046768, 8151110];

var pr = [6965808, 9990216, 12752996, 14597768];

var mr = [1979416, 2903072, 4220972, 5933626];

var hr = .86;

function _r(e, t, n) {
  let {
    izq: r,
    der: i,
    punta: a,
    grueso: o,
    corteIzq: s
  } = t;
  for (let t = Math.max(0, Math.floor(r.u - a)); t <= Math.min(e.ancho - 1, Math.ceil(i.u + a)); t++) {
    let c = Math.max(0, Math.min(1, (t - r.u) / Math.max(1, i.u - r.u))),
      l = Math.round(r.v + (i.v - r.v) * c);
    for (let c = 0; c < o; c++)(s ? t > i.u + a - (n[c] ?? 0) : t < r.u - a + (n[c] ?? 0)) || y(e, t, l - c, vr(t, l - c, 1 - c / o))
  }
}

function vr(e, t, n) {
  let r = S(Math.floor(e / 5), Math.floor(n * 6), 1984) < .28 ? -.2 : 0;
  if (n < .34 && S(Math.floor(e / 3), Math.floor((1 - n) * 11), 1985) + (.34 - n) > .72) return C(mr, .8 - n, e, t);
  let i = .86 - n * .78 + (n > .12 && n < .3 ? .14 : 0) - (n > .82 ? .12 : 0);
  return C(fr, i + r, e, t)
}

function yr(e, t, n) {
  let r = t.corteIzq ? t.izq : t.der,
    i = t.corteIzq ? t.izq.u - t.punta + 2 : t.der.u + t.punta - 2,
    a = Math.round(r.v) - t.grueso / 2 + .5,
    o = Math.max(2, n * .32),
    s = t.grueso / 2;
  for (let t = Math.floor(a - s); t <= Math.ceil(a + s); t++)
    for (let n = Math.floor(i - o); n <= Math.ceil(i + o); n++) {
      let r = Math.hypot((n + .5 - i) / o, (t + .5 - a) / s);
      r > 1 || y(e, n, t, r > .8 ? fr[1] : C(pr, Math.floor(r * 6) % 2 == 0 ? .75 - (t - a) / (s * 4) : .4, n, t))
    }
}

var V = {
    cara: [1316893, 1843496, 2370098, 2896700],
    lado: 856083,
    empalme: 3291716,
    remache: 6977672,
    filo: 10470110,
    biselFilo: 4675178,
    tapa: 3686732,
    cantoTapa: 9417420,
    contorno: 592654
  };

function Zr(e, t, n, r, i) {
  if (e <= n + 1) return e === n + 1 ? V.filo : V.biselFilo;
  if (e === n + 2) return V.biselFilo;
  if (e >= r - 1) return V.lado;
  if (i) return (e === n + 4 || e === r - 3) && t % 2 == 0 ? V.remache : V.empalme;
  if ((e === n + 4 || e === r - 3) && t % 6 == 0) return V.remache;
  let a = (e - n) / Math.max(1, r - n),
    o = e === n + Math.round((r - n) * .3) ? .25 : 0;
  return C(V.cara, .85 - .75 * a + o + (S(e, t, 41440) - .5) * .1, e, t)
}

var Qr = [2759182, 5584928, 8016428, 10646334];

var $r = {
    cuerpo: 5003368,
    luz: 10467532
  };

var ei = 1708040;

function ni(e, t, n, r, i, a) {
  for (let i = 0; i < a; i++)
    for (let a = 0; a < r; a++) {
      let o = a % 7 == 6;
      y(e, t + a, n + i, o ? Qr[1] : C(Qr, (i === 0 ? .95 : .78) - a / r * .15, t + a, n + i))
    }
  for (let o = 0; o < i; o++)
    for (let s = 0; s < r; s++) y(e, t + s, n + a + o, ri(s, o, r, i, t + s, n + a + o))
}

function ri(e, t, n, r, i, a) {
  let o = (e, t, n) => e < n || e >= t - n;
  if (o(e, n, 3) && o(t, r, 3)) return (e === 1 || e === n - 2) && (t === 1 || t === r - 2) ? $r.luz : $r.cuerpo;
  if (o(e, n, 2) || o(t, r, 2)) return C(Qr, e < 2 || t < 2 ? .55 : .3, i, a);
  let s = e / (n - 1),
    c = t / (r - 1);
  return Math.abs(s - c) < .07 || Math.abs(s - (1 - c)) < .07 ? C(Qr, .7, i, a) : t % 5 == 0 ? Qr[0] : C(Qr, .42 - s * .12 + (S(i, a, 51824) - .5) * .12, i, a)
}

var li = [2761247, 4733490, 6969418, 9732200];

var di = [1456670, 2383916, 3836988, 6075472];

var fi = [926744, 1523238, 2447920, 3832378];

var pi = [{
    petalo: 15764660,
    sombra: 12081798,
    centro: 16773296
  }, {
    petalo: 16765670,
    sombra: 14192816,
    centro: 16173152
  }];

var mi = {
    cantidad: 16,
    separacion: 6
  };

var hi = [6965808, 9990216, 12752996, 14597768];

function gi(e) {
  let t = Math.max(-1, Math.min(1, e));
  return Math.max(0, Math.min(1, .5 - .42 * t + .25 * Math.sqrt(1 - t * t) - .1))
}

function U(e, t, n, r, i, a, o = 0) {
  let s = n / 2;
  for (let n = r; n <= i; n++)
    for (let r = Math.ceil(t - s); r < t + s; r++) {
      let i = (r + .5 - t) / s;
      y(e, r, n, C(a(n), gi(i) + o, r, n))
    }
}

function W(e, t, n, r, i, a, o = .62) {
  for (let s = Math.floor(n - i); s <= n + i; s++)
    for (let c = Math.floor(t - r); c <= t + r; c++) {
      let l = (c + .5 - t) / r,
        u = (s + .5 - n) / i;
      l * l + u * u > 1 || y(e, c, s, C(a, o - .18 * l - .12 * u, c, s))
    }
}

function _i(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t[0])
}

function bi(e, t = di, n = !0) {
  let r = e + 32,
    i = T(r, 102),
    a = r / 2,
    o = m(42160);
  for (let e = 32; e < 102; e++) {
    let t = (102 - e) / 70,
      n = 12 - 7 * t + (e > 95 ? (e - 95) * 1.6 : 0);
    U(i, a + Math.sin(t * 3) * 1.5, Math.max(3, n), e, e, () => li)
  }
  for (let t of [-1, 1])
    for (let n = 0; n < 7; n++) {
      let r = 101 - Math.floor(n / 3);
      for (let o = 0; o < e / 2 - n * 1.2; o++) y(i, a + t * (6 + o), r, C(li, t < 0 ? .55 : .3, o, r))
    }
  return wi(i, a, 50, -2.2, 22, 3, o), wi(i, a + 1, 42, -.9, 20, 3, o), wi(i, a, 32, -1.55, 16, 2, o), _i(i, li), xi(i, a, 102, r / 72, o, t), n && Si(i, o, t), {
    lienzo: i,
    pieX: Math.floor(a),
    baseAncho: e
  }
}

function xi(e, t, n, r, i, a) {
  let o = [{
      x: -2,
      y: -74,
      r: 16
    }, {
      x: -19,
      y: -70,
      r: 9
    }, {
      x: 17,
      y: -71,
      r: 10
    }, {
      x: -13,
      y: -58,
      r: 15
    }, {
      x: 12,
      y: -56,
      r: 14
    }, {
      x: 0,
      y: -46,
      r: 9
    }].map(e => ({
      x: t + e.x * r,
      y: n + e.y * r,
      r: e.r * r
    })),
    s = o.map(() => Array.from({
      length: 14
    }, () => Math.floor(i() * 4) - 1.5)),
    c = [{
      x: t + 1,
      y: n - 57 * r,
      rx: 4.5 * r,
      ry: 6 * r
    }, {
      x: t - 10 * r,
      y: n - 71 * r,
      rx: 3 * r,
      ry: 2.5 * r
    }],
    l = Math.floor(Math.min(...o.map(e => e.y - e.r)) - 2),
    u = Math.ceil(Math.max(...o.map(e => e.y + e.r)) + 2);
  for (let t = Math.max(0, l); t <= Math.min(e.alto - 1, u); t++)
    for (let n = 0; n < e.ancho; n++) {
      if (c.some(e => ((n + .5 - e.x) / e.rx) ** 2 + ((t + .5 - e.y) / e.ry) ** 2 < 1)) continue;
      let r = -1;
      o.forEach((e, i) => {
        let a = n + .5 - e.x,
          o = t + .5 - e.y,
          c = Math.hypot(a, o),
          l = Math.floor((Math.atan2(o, a) + Math.PI) / (Math.PI * 2) * 14) % 14;
        if (c > e.r + (s[i]?.[l] ?? 0)) return;
        let u = a / e.r,
          d = o / e.r;
        r = .66 - (u + d) * .36 - (c > e.r * .78 && u + d > 0 ? .2 : 0)
      }), !(r < 0) && (r += (S(Math.floor(n / 2), Math.floor(t / 2), 3082) - .5) * .16, y(e, n, t, C(a, Math.max(.26, r), n, t, 0)))
    }
  Ci(e, a)
}

function Si(e, t, n) {
  let r = (t, r) => {
      let i = b(e, t, r);
      return i !== n[0] && n.includes(i)
    },
    i = [];
  for (let n = 0; i.length < mi.cantidad && n < 400; n++) {
    let n = 1 + Math.floor(t() * (e.ancho - 2)),
      a = 1 + Math.floor(t() * (e.alto - 2)),
      o = !0;
    for (let e = -1; e <= 1 && o; e++)
      for (let t = -1; t <= 1; t++) r(n + t, a + e) || (o = !1);
    if (!o || i.some(e => Math.hypot(e.x - n, e.y - a) < mi.separacion)) continue;
    let s = pi[i.length % pi.length] ?? pi[0];
    i.push({
      x: n,
      y: a
    }), y(e, n - 1, a, s.petalo), y(e, n, a - 1, s.petalo), y(e, n + 1, a, s.sombra), y(e, n, a + 1, s.sombra), y(e, n, a, s.centro)
  }
}

function Ci(e, t) {
  let n = [];
  for (let r = 0; r < e.alto; r++)
    for (let i = 0; i < e.ancho; i++) {
      let a = b(e, i, r);
      a < 0 || !t.includes(a) || (b(e, i - 1, r) < 0 || b(e, i + 1, r) < 0 || b(e, i, r - 1) < 0 || b(e, i, r + 1) < 0) && n.push([i, r])
    }
  for (let [r, i] of n) y(e, r, i, t[0])
}

function wi(e, t, n, r, i, a, o) {
  let s = Math.cos(r),
    c = Math.sin(r);
  for (let r = 0; r < i; r++) {
    let o = Math.max(1, Math.round(a * (1 - r / (i * 1.4))));
    for (let i = 0; i < o; i++) {
      let a = t + s * r - c * (i - o / 2),
        l = n + c * r + s * (i - o / 2);
      y(e, a, l, C(li, i === 0 ? .7 : .35, Math.floor(a), Math.floor(l)))
    }
  }
  if (a <= 1 || i < 8) return;
  let l = t + s * i * .7,
    u = n + c * i * .7;
  wi(e, l, u, r - .5 - o() * .3, i * .55, a - 1, o), wi(e, l, u, r + .4 + o() * .3, i * .5, a - 1, o)
}

var Ti = [2763825, 4672081, 6843508, 9343642];

var G = [2697002, 4538954, 6446694, 8814986];

var Ei = [2896678, 3818544, 4871483, 5923912];

var Di = 1315350;

function ki(e, t, n) {
  return e <= t ? .78 : e >= n ? .22 : .48 - .12 * ((e - t) / Math.max(1, n - t))
}

function Ai(e, t, n, r) {
  let i = t / 2,
    a = n - 5;
  if (e === `cruz`) {
    let e = Math.max(3, Math.round(t * .16)),
      n = Math.round(t * .34);
    return (t, r) => {
      let a = Math.abs(t + .5 - i) <= e && r >= 2,
        o = Math.abs(t + .5 - i) <= n && r >= 9 && r <= 9 + e * 1.6;
      if (!a && !o) return null;
      let s = o && !a ? n : e;
      return ki(t, Math.floor(i - s), Math.ceil(i + s) - 1) + (r === 2 || r === 9 ? .2 : 0)
    }
  }
  let o = Math.round(t * .36),
    s = Math.floor(i - o),
    c = Math.ceil(i + o) - 1;
  if (e === `arco`) return (e, t) => {
    if (e < s || e > c || t >= a) return null;
    let n = o + 1;
    if (t < n) {
      let r = n - t,
        a = e + .5 - i;
      if (a * a + r * r > o * o) return null
    }
    return ki(e, s, c) + (t < n && e + .5 < i ? .12 : 0)
  };
  let l = 3 + Math.floor(r() * 3);
  return (e, t) => {
    let n = Math.floor((a - t) / 4),
      r = s + n,
      i = c + n - 2;
    return e < r || e > i || t < 4 || t >= a || t < 4 + l && e > i - (l - (t - 4)) ? null : ki(e, r, i) + (t === 4 ? .2 : 0)
  }
}

function ji(e, t, n, r) {
  for (let [i, a] of [
      [n - 18, 4],
      [n - 14, 6]
    ])
    for (let n = Math.ceil(t - a); n < t + a; n++) b(e, n + r, i) < 0 || (y(e, n + r, i, Ti[0]), b(e, n + r, i + 1) >= 0 && y(e, n + r, i + 1, Ti[3]))
}

function Mi(e, t, n) {
  let r = Array.from({
    length: 2
  }, () => ({
    x: Math.floor(n() * e.ancho),
    y: Math.floor(n() * (t - 10)),
    r: 2 + n() * 2
  }));
  for (let n = 0; n < e.alto; n++)
    for (let i = 0; i < e.ancho; i++) {
      if (b(e, i, n) < 0) continue;
      let a = n >= t - 7 ? .55 - (t - 1 - n) * .06 : 0,
        o = r.some(e => Math.hypot(i - e.x, n - e.y) < e.r) ? .5 : 0;
      S(i, n, 23216) >= Math.max(a, o) || y(e, i, n, C(Ei, .25 + S(i, n, 23217) * .6, i, n))
    }
}

function Ni(e, t, n, r, i) {
  for (let a = Math.ceil(n); a < r; a++) {
    let o = (a < n + 2 ? .2 : 0) - (a > r - 3 ? .2 : 0);
    y(e, a, t, C(G, i + o + (S(a, t, 14854) - .5) * .12, a, t))
  }
}

function Fi(e, t, n, r, i) {
  for (let a = n; a < r; a++)
    for (let r = Math.ceil(t - i); r < t + i; r++) {
      let o = n + i - a;
      o > 0 && (r + .5 - t) ** 2 + o * o > i * i || y(e, r, a, Math.round(r - t) % 4 == 0 && a > n + 4 ? G[1] : Di)
    }
}

export { fr, hr, _r, yr, V, Zr, ei, ni, di, fi, hi, gi, U, W, _i, bi, Ti, G, Ai, ji, Mi, Ni, Fi };
