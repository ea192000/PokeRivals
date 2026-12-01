// ARENAS NUEVAS DEL ONLINE: dibujos por codigo (pisos y piezas).
// Archivo GENERADO por private/scripts/armar-recetas-arenas-nuevas.py: no se edita a mano.
// Copia del codigo del online (copia del 28/11). No depende de ningun otro modulo.

const rng = e => {
  let t = Math.floor(e) >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
  }
};

const mina = (() => {
  const a = rng;

  function D(e, t) {
    return {
      ancho: e,
      alto: t,
      datos: new Uint8ClampedArray(e * t * 4)
    }
  }

  function O(e, t, n, r, i = 255) {
    let a = Math.floor(t),
      o = Math.floor(n);
    if (a < 0 || o < 0 || a >= e.ancho || o >= e.alto) return;
    let s = (o * e.ancho + a) * 4;
    e.datos[s] = r >> 16 & 255, e.datos[s + 1] = r >> 8 & 255, e.datos[s + 2] = r & 255, e.datos[s + 3] = i
  }

  function k(e, t, n) {
    if (t < 0 || n < 0 || t >= e.ancho || n >= e.alto) return -1;
    let r = (n * e.ancho + t) * 4;
    return (e.datos[r + 3] ?? 0) === 0 ? -1 : (e.datos[r] ?? 0) << 16 | (e.datos[r + 1] ?? 0) << 8 | (e.datos[r + 2] ?? 0)
  }

  function A(e, t, n = () => !0) {
    let r = [];
    for (let t = 0; t < e.alto; t++)
      for (let i = 0; i < e.ancho; i++) {
        let a = k(e, i, t);
        a < 0 || !n(a) || (k(e, i - 1, t) < 0 || k(e, i + 1, t) < 0 || k(e, i, t - 1) < 0 || k(e, i, t + 1) < 0) && r.push([i, t])
      }
    for (let [n, i] of r) O(e, n, i, t)
  }
  var j = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(e => (e + .5) / 16 - .5);

  function M(e, t) {
    return (j[(t & 3) << 2 | e & 3] ?? 0) + .5
  }

  function N(e, t, n = 0) {
    let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 1274126177) | 0;
    return r = Math.imul(r ^ r >>> 13, 1274126177), r ^= r >>> 16, (r >>> 0) / 4294967296
  }

  function P(e, t, n, r, i = .5) {
    let a = j[(r & 3) << 2 | n & 3] ?? 0;
    return e[Math.max(0, Math.min(3, Math.floor((t + a * i * .25) * 4)))] ?? e[0]
  }

  function F(e, t, n) {
    let r = Math.max(1, Math.round(t / n)),
      i = a(e),
      o = Array.from({
        length: r * r
      }, () => i()),
      s = (e, t) => o[(t % r + r) % r * r + (e % r + r) % r] ?? 0;
    return (e, t) => {
      let r = e / n,
        i = t / n,
        a = Math.floor(r),
        o = Math.floor(i),
        c = I(r - a),
        l = I(i - o),
        u = s(a, o) + (s(a + 1, o) - s(a, o)) * c;
      return u + (s(a, o + 1) + (s(a + 1, o + 1) - s(a, o + 1)) * c - u) * l
    }
  }

  function I(e) {
    return e * e * (3 - 2 * e)
  }

  function L(e, t, n, r) {
    let i = Array.from({
        length: r
      }, (r, i) => F(e + i * 7919, t, Math.max(1, n / 2 ** i))),
      a = i.reduce((e, t, n) => e + .5 ** n, 0);
    return (e, t) => i.reduce((n, r, i) => n + r(e, t) * .5 ** i, 0) / a
  }

  var z = [1710364, 2894382, 4012608, 5328214],
    B = 855055,
    V = 200,
    H = {
      ancho: 50,
      alto: 25
    };

  function U(e, t) {
    let n = L(20896, V, 8, 2),
      r = L(20897, V, 25, 3),
      i = a(20898),
      o = V / H.alto,
      s = V / H.ancho,
      c = Array.from({
        length: o * s
      }, () => .34 + i() * .22);
    for (let i = 0; i < V; i++)
      for (let a = 0; a < V; a++) {
        let o = Math.floor(i / H.alto),
          l = (a + o % 2 * (H.ancho / 2)) % H.ancho,
          u = i % H.alto,
          d = (c[o * s + Math.floor((a + o % 2 * (H.ancho / 2)) % V / H.ancho)] ?? .45) + (n(a, i) - .5) * .3 + (N(a, i, 20899) - .5) * .1;
        l === 0 || u === 0 ? d = .02 : (l === 1 || u === 1) && (d = Math.min(.99, d + .2));
        let f = Math.abs(r(a, i) - .5);
        f < .018 && (d = N(a, i, 20900) < .12 && f < .006 ? .99 : .02), O(e, a, i, P(t, d, a, i, .4))
      }
  }
  var W = [1448222, 2369840, 3422788, 5002595],
    G = 9417420,
    le = 6977672,
    ue = [526346, 1315607, 2105124, 3026227],
    de = [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
    fe = 7105138,
    K = {
      cuerpo: 1974566,
      aro: 5923952,
      eje: 9082532
    },
    pe = 658189,
    q = {
      alto: 38,
      carga: 9,
      ruedas: 7
    };

  function J(e) {
    let t = q.alto,
      n = D(e, t),
      r = q.carga,
      i = t - q.ruedas,
      a = Math.round(e * .08);
    for (let t = r; t < i; t++) {
      let o = (t - r) / (i - r),
        s = Math.round(a * o);
      for (let i = s; i < e - s; i++) {
        let a = i === s + 2 || i === e - s - 3 || (t - r) % 7 == 3,
          c = a && (i + t) % 4 == 0,
          l = P(W, .72 - o * .5 - (i - s) / e * .25 + (N(i, t, 23136) - .5) * .08, i, t);
        a && (l = c ? le : W[1]), t === r && i > s && (l = G), i === s && t < r + 4 && (l = G), O(n, i, t, l)
      }
    }
    return me(n, e, r), he(n, e, i, t), A(n, pe, e => e !== G), {
      lienzo: n,
      pieX: Math.floor(e / 2),
      baseAncho: e
    }
  }

  function me(e, t, n) {
    let r = (t - 1) / 2;
    for (let i = 0; i < n + 2; i++)
      for (let a = 3; a < t - 3; a++) {
        let o = (a - r) / (t / 2 - 3),
          s = n - Math.round((1 - o * o) * n * .95) + Math.round((N(a, 0, 23137) - .5) * 2);
        if (i < s) continue;
        let c = .25 + N(Math.floor(a / 3), Math.floor(i / 2), 23138) * .6 - (i - s) * .06 + (a % 3 == 0 ? .15 : 0),
          l = N(a, i, 23139) < .05 && i < n;
        O(e, a, i, l ? fe : P(ue, c, a, i, .6))
      }
  }

  function he(e, t, n, r) {
    let i = (r - n) / 2,
      a = n + i;
    for (let o of [Math.round(t * .25), Math.round(t * .75)])
      for (let t = n; t < r; t++)
        for (let n = o - i; n <= o + i; n++) {
          let r = Math.hypot(n - o, t - a);
          r > i || O(e, n, t, r > i - 1.2 ? K.aro : r < 1.5 ? K.eje : K.cuerpo)
        }
    for (let n = Math.round(t * .25); n <= Math.round(t * .75); n++) O(e, n, Math.round(a), K.eje)
  }
  var Y = {
      periodo: 16,
      alto: 14,
      durmiente: 4
    },
    ge = [2037008, 3351578, 4666404, 5915952],
    X = {
      luz: 10135220,
      cuerpo: 5923952,
      sombra: 2303789
    };

  function _e() {
    let e = D(Y.periodo, Y.alto);
    for (let t = 1; t < Y.alto - 1; t++)
      for (let n = 2; n < 2 + Y.durmiente; n++) O(e, n, t, P(ge, .55 - (n - 2) * .12 + (N(n, t, 23152) - .5) * .2, n, t));
    for (let t of [3, Y.alto - 5])
      for (let n = 0; n < Y.periodo; n++) O(e, n, t, X.luz), O(e, n, t + 1, X.cuerpo), O(e, n, t + 2, X.sombra);
    return e
  }
  var Z = [4867660, 6183520, 7630710, 9077900, 6969932],
    Q = 1118228,
    $ = {
      adentro: .42,
      borde: 4
    };

  function ve(e, t) {
    let n = Math.ceil(e + $.borde) * 2 + 2,
      r = D(n, n),
      i = (n - 1) / 2;
    for (let a = 0; a < n; a++)
      for (let o = 0; o < n; o++) {
        let n = Math.hypot(o - i, a - i),
          s = n < e ? 1 : Math.max(0, 1 - (n - e) / $.borde);
        if (N(o, a, t) > $.adentro * s * s) continue;
        let c = Z[Math.floor(N(o, a, t + 1) * Z.length)] ?? Z[0] ?? 0,
          l = N(o, a, t + 2) < .12;
        O(r, o, a, c), l ? (O(r, o + 1, a, c), O(r, o, a + 1, c), O(r, o + 1, a + 1, Q), O(r, o + 2, a + 1, Q)) : O(r, o + 1, a + 1, Q)
      }
    return r
  }

  return {
    D,
    O,
    k,
    A,
    M,
    N,
    P,
    F,
    L,
    I,
    U,
    J,
    z,
    B,
    ve,
    _e,
    Z,
    Y
  };
})();

const tex = ((_, h, d, g, v, y, m, p, u, b, f) => {
  var gr = [1973796, 3947588, 5921380, 8158342],
    _r = {
      borde: 13793834,
      medio: 16758862,
      centro: 16773312
    },
    vr = new Set(Object.values(_r)),
    yr = 36;

  function br(e) {
    let t = Math.max(-1, Math.min(1, e));
    return Math.max(0, Math.min(1, .45 - .38 * t + .2 * Math.sqrt(1 - t * t)))
  }

  function W(e, t, n, r, i, a = 0) {
    let o = n / 2;
    for (let n = r; n <= i; n++)
      for (let r = Math.ceil(t - o); r < t + o; r++) h(e, r, n, d(gr, br((r + .5 - t) / o) + a, r, n))
  }

  function xr(e) {
    let t = Math.max(16, e),
      n = _(t, yr),
      r = t / 2;
    W(n, r, t * .9, 32, 35, -.05), W(n, r, t * .7, 31, 31, .25), W(n, r, t * .3, 20, 30), W(n, r, t * .72, 17, 19, .1), W(n, r, t * .6, 8, 16);
    let i = {
      x0: Math.round(r - 3),
      y0: 9
    };
    for (let e = 0; e < 5; e++)
      for (let t = 0; t < 6; t++) {
        let r = t === 0 || t === 5 || e === 0 || e === 4,
          a = (t === 2 || t === 3) && (e === 2 || e === 3);
        h(n, i.x0 + t, i.y0 + e, r ? _r.borde : a ? _r.centro : _r.medio)
      }
    for (let e = 0; e < 4; e++) W(n, r, t * (1 - e * .2), 7 - e, 7 - e, .3 - e * .12);
    return h(n, 0, 6, gr[2]), h(n, t - 1, 6, gr[1]), W(n, r, 4, 1, 3, .2), y(n, gr[0], e => !vr.has(e)), {
      lienzo: n,
      pieX: Math.floor(r),
      baseAncho: e
    }
  }
  var G = [1380636, 2761780, 4143184, 5919344],
    Mr = [9076368, 13155524, 15261916, 16447214],
    Nr = {
      borde: 13788714,
      medio: 16758856,
      centro: 16774344
    },
    Pr = new Set(Object.values(Nr)),
    Fr = 58,
    Ir = [{
      dx: -9,
      alto: 44
    }, {
      dx: 0,
      alto: 52
    }, {
      dx: 9,
      alto: 44
    }];

  function Lr(e) {
    let t = Math.max(-1, Math.min(1, e));
    return Math.max(0, Math.min(1, .42 - .36 * t + .22 * Math.sqrt(1 - t * t)))
  }

  function Rr(e, t, n, r, i, a = 0) {
    let o = n / 2;
    for (let n = r; n <= i; n++)
      for (let r = Math.ceil(t - o); r < t + o; r++) h(e, r, n, d(G, Lr((r + .5 - t) / o) + a, r, n))
  }

  function zr(e, t, n, r, i) {
    for (let r = Math.ceil(t - i / 2 - 1); r < t + i / 2 + 1; r++) h(e, r, n, G[2]);
    h(e, Math.floor(t - i / 2 - 1), n + 1, G[1]), h(e, Math.floor(t + i / 2), n + 1, G[1]);
    let a = i / 2;
    for (let i = n - r; i < n; i++)
      for (let o = Math.ceil(t - a); o < t + a; o++) {
        let s = (o + .5 - t) / a,
          c = o === Math.ceil(t + a) - 1 && i > n - r + 2 && i < n - r + 6;
        h(e, o, i, d(Mr, Lr(s) + .35 - (c ? .25 : 0), o, i))
      }
    h(e, Math.floor(t), n - r - 1, G[0]);
    let o = n - r - 6;
    for (let n = 0; n < 5; n++)
      for (let r = -1; r <= 1; r++) {
        if (n === 0 && r !== 0) continue;
        let i = r === 0 && n >= 2,
          a = n <= 1 || r !== 0 && n === 4;
        h(e, Math.floor(t) + r, o + n, a ? Nr.borde : i ? Nr.centro : Nr.medio)
      }
  }

  function Br(e) {
    let t = Math.max(24, e + 8),
      n = _(t, Fr),
      r = t / 2;
    Rr(n, r, e, 55, 57, -.1), Rr(n, r, e * .6, 53, 54, .15), Rr(n, r, 3, 21, 52), Rr(n, r, 5, 35, 38, .2);
    for (let e of [-1, 1])
      for (let t = 0; t <= 9; t++) {
        let i = t / 9,
          a = r + e * (.5 + t),
          o = 33 - Math.round(i * i * 11);
        h(n, Math.floor(a), o, G[2]), h(n, Math.floor(a), o + 1, G[1])
      }
    let i = Ir;
    for (let e of i) zr(n, r + e.dx, 57 - (e.alto - 10), 7, e.dx === 0 ? 5 : 4);
    return y(n, G[0], e => !Pr.has(e)), {
      lienzo: n,
      pieX: Math.floor(r),
      baseAncho: e
    }
  }
  return {
    xr,
    Br
  };
})(mina.D, mina.O, mina.P, mina.N, mina.k, mina.A, mina.F, mina.L, rng, mina.M, mina.J);

const idx = ((w, S, Jn, Qn, er, Yn, C, qn, x, tr) => {
  var X = 200,
    LA = Math.PI * 2,
    RA = e => (e % X + X) % X,
    zA = {
      parquet: [5913118, 9067570, 11039806, 12749900],
      copas: [5521452, 8020034, 9796182, 11572842]
    },
    BA = {
      parquet: 3810322,
      copas: 727568
    },
    VA = {
      parquet: UA,
      copas: KA
    },
    HA = {
      cuadro: 40,
      tablillas: 4
    };

  function UA(e, t) {
    let {
      cuadro: n,
      tablillas: r
    } = HA, i = n / r, a = qn(23066, X, 40), o = C(23067, X, 50, 2), s = x(23068), c = X / n, l = Array.from({
      length: c * c * r
    }, () => .42 + s() * .22);
    for (let s = 0; s < X; s++)
      for (let u = 0; u < X; u++) {
        let d = Math.floor(u / n),
          f = Math.floor(s / n),
          p = (d + f) % 2 == 0,
          m = p ? u % n : s % n,
          h = p ? s % n : u % n,
          ee = (f * c + d) * r + Math.floor(h / i),
          te = Math.sin(LA * (h % i / 3.2 + .9 * a(u, s) + m / 160)),
          ne = (l[ee] ?? .5) + (o(u, s) - .5) * .2 + (te > .75 ? -.18 : 0);
        h % i === 1 && (ne += .16);
        let re = h % i === 0 || m === 0;
        w(e, u, s, S(t, re ? 0 : Math.max(.27, ne), u, s, .35))
      }
  }
  var WA = {
      alto: 20,
      junta: 3,
      largo: 100,
      vigaCada: 100,
      vigaAncho: 8
    },
    GA = {
      hondo: 727568,
      medio: 1323034,
      hoja: 2775594,
      viga: 3022610,
      vigaLuz: 4599836
    };

  function KA(e, t) {
    let {
      alto: n,
      junta: r,
      largo: i,
      vigaCada: a,
      vigaAncho: o
    } = WA, s = qn(49313, X, 50), c = C(49314, X, 25, 3), l = x(49315), u = X / n, d = Array.from({
      length: u
    }, () => Math.floor(l() * i)), f = Array.from({
      length: X / i * u
    }, () => .4 + l() * .22);
    for (let a = 0; a < X; a++)
      for (let o = 0; o < X; o++) {
        let l = Math.floor(a / n),
          u = a % n;
        if (u >= n - r) {
          w(e, o, a, qA(o, a));
          continue
        }
        let p = RA(o - (d[l] ?? 0)),
          m = X / i * l + Math.floor(p / i),
          h = Math.sin(LA * (u / 6 + .8 * s(o, a))),
          ee = (f[m] ?? .5) + h * .1 + (c(o, a) - .5) * .24;
        u === 0 && (ee += .24), u === n - r - 1 && (ee -= .2);
        let te = p % i === 0;
        w(e, o, a, S(t, te ? 0 : Math.max(.05, ee), o, a, .4))
      }
    for (let i = 0; i < u; i++)
      for (let o = a / 2; o < X; o += a)
        for (let a of [4, n - r - 5]) {
          let r = RA(o - 2 + i % 2 * 3);
          w(e, r, i * n + a, t[3]), w(e, RA(r + 1), i * n + a + 1, t[0])
        }
    for (let t = 0; t < X; t++)
      if (!(t % n < n - r))
        for (let n = a / 2; n < X; n += a)
          for (let r = -o / 2; r < o / 2; r++) w(e, RA(n + r), t, r === -o / 2 ? GA.vigaLuz : GA.viga)
  }

  function qA(e, t) {
    return Jn(e, t, 49316) < .03 ? GA.hoja : Jn(Math.floor(e / 5), Math.floor(t / 2), 49317) < .35 ? GA.medio : GA.hondo
  }
  var JA = [9336150, 11440744, 12887160, 14468250],
    YA = 6179638,
    XA = 200,
    ZA = e => (e % XA + XA) % XA;

  function QA(e, t) {
    let n = C(40469, XA, 40, 3),
      r = C(40470, XA, 5, 2);
    for (let i = 0; i < XA; i++)
      for (let a = 0; a < XA; a++) {
        let o = .38 + (n(a, i) - .5) * .5 + (r(a, i) - .5) * .3 + (Jn(a, i, 40471) - .5) * .12;
        w(e, a, i, S(t, o, a, i))
      }
    let i = x(40472);
    for (let n = 0; n < 70; n++) $A(e, t, Math.floor(i() * XA), Math.floor(i() * XA), 2 + Math.floor(i() * 3), i);
    for (let n = 0; n < 420; n++) {
      let n = Math.floor(i() * XA),
        r = Math.floor(i() * XA);
      w(e, n, r, t[0]), i() < .5 && w(e, n, ZA(r - 1), t[2])
    }
  }

  function $A(e, t, n, r, i, a) {
    for (let o = -i - 1; o <= i + 1; o++)
      for (let s = -i - 1; s <= i + 1; s++) {
        let c = Math.hypot(s + .3, o + .3),
          l = ZA(n + s),
          u = ZA(r + o);
        if (c > i + .6) {
          c < i + 1.6 && s + o > 0 && w(e, l, u, t[1]);
          continue
        }
        let d = a() < .22;
        w(e, l, u, d ? s + o < 0 ? t[1] : t[0] : s + o < 0 ? t[3] : t[2])
      }
  }
  var ej = [4866104, 8746596, 11575434, 14208182];

  function tj(e) {
    let t = e,
      n = Math.round(e * .78) + 4,
      r = Yn(t, n),
      i = x(40473 + e),
      a = t / 2,
      o = t / 2,
      s = Array.from({
        length: 5
      }, () => .82 + i() * .22),
      c = n - 3;
    for (let e = 0; e < t; e++) {
      let t = (e + .5 - a) / o;
      if (Math.abs(t) >= 1) continue;
      let i = s[Math.min(s.length - 1, Math.floor((t + 1) / 2 * s.length))] ?? 1,
        l = Math.round(n - 1 - c * Math.sqrt(1 - t * t) * i);
      for (let i = Math.max(0, l); i < n; i++) {
        let a = (n - 1 - i) / Math.max(1, n - 1 - l),
          o = .62 - .38 * t + .25 * a - (i > n - 4 ? .25 : 0) + (Jn(e, i, 40474) - .5) * .2;
        w(r, e, i, S(ej, o, e, i))
      }
    }
    for (let a = 0; a < Math.round(e * 1.4); a++) {
      let e = Math.floor(i() * t),
        a = Math.floor(i() * n);
      Qn(r, e, a) < 0 || Qn(r, e, a - 1) < 0 || (w(r, e, a, ej[0]), w(r, e, a - 1, ej[3]))
    }
    return er(r, ej[0]), {
      lienzo: r,
      pieX: Math.floor(a),
      baseAncho: e
    }
  }
  var nj = [8018492, 12098162, 14865072, 16183004],
    rj = [7222294, 10243614, 12874798, 14719570],
    ij = [931392, 1532014, 2790816, 7131088],
    aj = {
      quiebre: 2,
      ancho: 6
    };

  function oj(e) {
    return Math.ceil(e + aj.ancho + aj.quiebre + 2) * 2
  }

  function sj(e, t) {
    let n = oj(e),
      r = Yn(n, n),
      i = n / 2,
      a = C(t, 64, 8, 2),
      o = C(t ^ 3101, 64, 6, 2);
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        let n = c + .5 - i,
          l = s + .5 - i,
          u = Math.hypot(n, l),
          d = Math.round(Math.atan2(l, n) / (Math.PI * 2) * 64 + 64) % 64,
          f = e * .82 + (a(d, 5) - .5) * 2 * aj.quiebre,
          p = e + aj.ancho * (.7 + a(d, 30) * .5);
        if (u > p) continue;
        if (u <= f) {
          let e = .15 + .85 * (u / f) ** 1.6 + (Jn(c, s, t) - .5) * .15;
          w(r, c, s, S(ij, e, c, s));
          continue
        }
        let m = Math.floor((u - f) / 2) % 2 == 0 ? .12 : 0,
          h = l > 0 ? l / u * -.22 : .1,
          ee = u < f + 1.2 ? .25 : 0,
          te = o(c % 64, s % 64) > .62 ? rj : nj;
        w(r, c, s, S(te, .55 + m + h + ee - (u - f) / (p - f) * .2, c, s))
      }
    return r
  }

  function cj(e, t) {
    let n = Math.ceil(e + 4) * 2,
      r = Yn(n, n),
      i = n / 2,
      a = C(t, 64, 8, 2);
    for (let t = 0; t < n; t++)
      for (let o = 0; o < n; o++) {
        let n = o + .5 - i,
          s = (t + .5 - i) * 1.15,
          c = Math.hypot(n, s),
          l = e * (.85 + (a(Math.round(Math.atan2(s, n) / (Math.PI * 2) * 64 + 64) % 64, 9) - .5) * .3);
        c > l + 2.5 || (c > l ? w(r, o, t, S(nj, s > 0 ? .45 : .85, o, t)) : w(r, o, t, S(ij, .55 + c / l * .45, o, t)))
      }
    return r
  }
  var lj = [3617340, 4735567, 5722208, 8028308],
    uj = 2235942,
    dj = 200;

  function fj(e, t) {
    let n = C(49376, dj, 50, 3),
      r = C(49377, dj, 4, 2),
      i = C(49378, dj, 100, 3);
    for (let a = 0; a < dj; a++)
      for (let o = 0; o < dj; o++) {
        let s = i(o, a);
        if (Math.abs(s - .5) < .006) {
          w(e, o, a, t[3]);
          continue
        }
        let c = s > .5 && s - .5 < .014 ? -.25 : 0,
          l = .3 + (n(o, a) - .5) * .55 + (r(o, a) - .5) * .28 + c;
        w(e, o, a, S(t, Math.min(.72, l), o, a))
      }
    let a = x(49379);
    for (let n = 0; n < 40; n++) {
      let n = Math.floor(a() * dj),
        r = Math.floor(a() * dj);
      w(e, n, r, t[3]), w(e, (n + 1) % dj, (r + 1) % dj, t[0])
    }
  }

  function pj(e, t) {
    return .58 - .4 * e + .18 * t
  }
  var mj = [2499116, 5195864, 7761538, 10919604];

  function hj(e) {
    let t = e,
      n = Math.round(e * 1.7),
      r = Yn(t, n),
      i = t / 2,
      a = t / 2;
    for (let e = 0; e < n; e++) {
      let t = 1 - e / (n - 1),
        o = Math.floor(e / 6) % 2 == 0 ? 1 : .92,
        s = e > n - 5 ? 1 : .9,
        c = Math.max(.6, a * (1 - t) ** .75 * o * s);
      for (let n = Math.floor(i - c); n < i + c; n++) {
        let a = (n + .5 - i) / c,
          o = e % 6 == 0 ? .14 : 0;
        w(r, n, e, S(mj, pj(a, t) + o + (Jn(n, e, 22433) - .5) * .12, n, e))
      }
    }
    return er(r, mj[0]), w(r, Math.floor(i), 0, mj[3]), w(r, Math.floor(i) - 1, 2, mj[3]), {
      lienzo: r,
      pieX: Math.floor(i),
      baseAncho: e
    }
  }
  var gj = [1578524, 3420218, 5788767, 10131624],
    _j = [9051656, 13912594, 16747050, 16765562];

  function vj(e, t) {
    let n = e,
      r = Math.round(e * .82) + 2,
      i = Yn(n, r),
      a = Yn(n, r),
      o = x(t),
      s = n / 2,
      c = n / 2,
      l = Array.from({
        length: 4
      }, () => .78 + o() * .26);
    for (let e = 0; e < n; e++) {
      let n = (e + .5 - s) / c;
      if (Math.abs(n) >= 1) continue;
      let a = l[Math.min(l.length - 1, Math.floor((n + 1) / 2 * l.length))] ?? 1,
        o = Math.round(r - 1 - (r - 2) * Math.sqrt(1 - n * n) * a);
      for (let a = Math.max(0, o); a < r; a++) {
        let s = (r - 1 - a) / Math.max(1, r - 1 - o);
        w(i, e, a, S(gj, pj(n, s) - (a > r - 3 ? .2 : 0) + (Jn(e, a, t) - .5) * .18, e, a))
      }
    }
    for (let e = 0; e < 4; e++) {
      let e = Math.floor(s + (o() - .5) * c),
        t = Math.floor(r * (.2 + o() * .3));
      for (let n = 0; n < r && !(Qn(i, e, t) < 0); n++) w(i, e, t, gj[0]), w(a, e, t, _j[n < 3 ? 3 : 2]), o() < .35 && w(a, e + 1, t, _j[1]), e += o() < .33 ? -1 : +(o() < .5), t += 1
    }
    for (let e = 0; e < 5; e++) {
      let e = Math.floor(o() * n),
        t = Math.floor(o() * r * .6);
      Qn(i, e, t) >= 0 && Qn(i, e, t) !== gj[0] && w(i, e, t, gj[3])
    }
    return er(i, gj[0]), {
      roca: {
        lienzo: i,
        pieX: Math.floor(s),
        baseAncho: e
      },
      brasas: a
    }
  }

  function yj(e, t) {
    let n = Math.ceil(e) * 2 + 2,
      r = Yn(n, n),
      i = n / 2,
      a = C(t, 64, 8, 2);
    for (let t = 0; t < n; t++)
      for (let o = 0; o < n; o++) {
        let n = Math.hypot(o + .5 - i, (t + .5 - i) * 1.05) / e;
        n > 1 || (1 - n) * 1.5 + (a(o % 64, t % 64) - .5) * .6 > tr(o, t) && w(r, o, t, n < .45 ? 1314838 : 2366498, n < .45 ? 200 : 150)
      }
    let o = x(t ^ 23130);
    for (let t = 0; t < 7; t++) {
      let n = (t + o() * .6) / 7 * Math.PI * 2,
        a = i,
        s = i;
      for (let t = 0; t < e * (.7 + o() * .3); t++) a += Math.cos(n + (o() - .5) * .8), s += Math.sin(n + (o() - .5) * .8), w(r, a, s, 920078, 220)
    }
    return r
  }
  var bj = [1972770, 3156534, 4406346, 5919332];

  function xj(e, t, n, A0, A1) {
    let r = Yn(e, t),
      i = C(n, 256, 16, 3),
      a = C(n ^ 17, 256, 4, 2),
      o = {
        x0: A0 ?? e * .22,
        x1: A1 ?? e * .78
      };
    for (let n = 0; n < e; n++) {
      let e = Math.round(4 + i(n % 256, 3) * 14),
        s = Math.round(10 + i(n % 256, 40) * 8),
        c = (n - o.x0) / (o.x1 - o.x0);
      for (let l = e; l < t; l++) {
        let t = 3 + i(l % 256, 90) * 6;
        if (n > o.x0 + t && n < o.x1 - t && l >= s) {
          w(r, n, l, 255);
          continue
        }
        let u = c < .5 ? -1 : 1,
          d = .45 + (a(n % 256, l % 256) - .5) * .5 + (l < e + 2 ? .25 : 0) - (Math.abs(c - .5) < .6 && l > s - 2 ? .15 : 0) * u;
        w(r, n, l, S(bj, d, n, l))
      }
    }
    return r
  }
  var Sj = [1053994, 1712448, 2502744, 3885690],
    Cj = 527128,
    wj = 200,
    Tj = 40;

  function Ej(e, t) {
    let n = C(28896, wj, 10, 2);
    for (let r = 0; r < wj; r++)
      for (let i = 0; i < wj; i++) {
        let a = i % Tj,
          o = r % Tj,
          s = Math.floor(i / Tj),
          c = Math.floor(r / Tj),
          l = .42 + (n(i, r) - .5) * .2 + (Jn(i, r, 28897) - .5) * .06;
        (a === 1 || o === 1) && (l = .72), (a === 39 || o === 39) && (l = .28), (a === 0 || o === 0) && (l = .02);
        let u = (s + c) % 2 == 0,
          d = Math.abs(a - Tj / 2 + .5),
          f = Math.abs(o - Tj / 2 + .5);
        u && d < 1 && f < 1 ? l = .99 : u && d < 2 && f < 2 && (l = .7), w(e, i, r, S(t, l, i, r, .35))
      }
  }
  var Dj = [8376560, 8376560, 16765807, 16751194, 16734842],
    Oj = 1586778,
    kj = {
      P: [`XXXX.`, `X...X`, `X...X`, `XXXX.`, `X....`, `X....`, `X....`],
      1: [`..X..`, `.XX..`, `..X..`, `..X..`, `..X..`, `..X..`, `.XXX.`],
      2: [`.XXX.`, `X...X`, `....X`, `...X.`, `..X..`, `.X...`, `XXXXX`],
      3: [`XXXX.`, `....X`, `....X`, `.XXX.`, `....X`, `....X`, `XXXX.`],
      4: [`X...X`, `X...X`, `X...X`, `XXXXX`, `....X`, `....X`, `....X`]
    },
    Aj = {
      escala: 8,
      aire: 8,
      ancho: 5,
      alto: 7
    };

  function jj(e) {
    let t = [`P`, String(e)],
      n = t.length * Aj.ancho * Aj.escala + (t.length - 1) * Aj.aire,
      r = Aj.alto * Aj.escala,
      i = Yn(n, r),
      a = Dj[e] ?? Dj[1] ?? 16777215;
    return t.forEach((e, t) => {
      let n = kj[e] ?? [],
        r = t * (Aj.ancho * Aj.escala + Aj.aire);
      n.forEach((e, t) => {
        for (let n = 0; n < Aj.ancho; n++)
          if (e[n] === `X`)
            for (let e = 0; e < Aj.escala; e++)
              for (let o = 0; o < Aj.escala; o++) w(i, r + n * Aj.escala + o, t * Aj.escala + e, a)
      })
    }), er(i, Oj), i
  }
  var Mj = {
    aro: 4872832,
    aroLuz: 8031416,
    fondo: 790559,
    anillo: 1844548,
    ojo: 2898534
  };

  function Nj(e) {
    let t = e * 2 + 2,
      n = Yn(t, t),
      r = (t - 1) / 2;
    for (let i = 0; i < t; i++)
      for (let a = 0; a < t; a++) {
        let o = Math.hypot(a - r, i - r);
        if (o > e) continue;
        if (o > e - 2) {
          w(n, a, i, a + i < t ? Mj.aroLuz : Mj.aro);
          continue
        }
        let s = Math.abs(o % 7 - 3.5) < .6 && o > 6,
          c = Math.abs(Math.atan2(i - r, a - r) % (Math.PI / 4)) < .03 && o > 6;
        w(n, a, i, o < 5 ? Mj.ojo : s || c ? Mj.anillo : Mj.fondo)
      }
    return n
  }
  var Pj = [1708834, 2365999, 2957627, 3878220],
    Fj = 920084,
    Ij = {
      color: 5917298,
      luz: 8022166
    },
    Lj = 200,
    Rj = 100;

  function zj(e, t) {
    let n = C(24090, Lj, 40, 3),
      r = C(24091, Lj, 24, 3),
      i = C(24092, Lj, 9, 2);
    for (let a = 0; a < Lj; a++)
      for (let o = 0; o < Lj; o++) {
        let s = o % Rj === 0 || a % Rj === 0,
          c = o % Rj === 1 || a % Rj === 1;
        if (s) {
          w(e, o, a, t[0]);
          continue
        }
        let l = .3 + (Math.floor(o / Rj) + 2 * Math.floor(a / Rj)) * .06 + (n(o, a) - .5) * .5 + (Jn(o, a, 24093) - .5) * .1 + (c ? .18 : 0),
          u = Math.abs(r(o, a) - .5),
          d = Math.abs(i(o, a) - .5);
        u < .012 ? w(e, o, a, Jn(o, a, 24094) < .3 ? Ij.luz : Ij.color) : u < .03 || d < .006 ? w(e, o, a, S(t, Math.min(1, l + .45), o, a)) : w(e, o, a, S(t, l, o, a))
      }
  };

  function CF(e, t) {
    let n = C(52311, X, 12, 3);
    for (let r = 0; r < X; r++)
      for (let i = 0; i < X; i++) {
        let a = Math.floor(i / 100) % 2 === 0 ? t.slice(0, 4) : t.slice(4);
        w(e, i, r, S(a, n(i, r) * .4 + .3, i, r))
      }
  }
  return {
    CF,
    UA,
    KA,
    QA,
    fj,
    zj,
    Ej,
    zA,
    BA,
    JA,
    YA,
    lj,
    uj,
    Pj,
    Fj,
    Sj,
    Cj,
    tj,
    hj,
    vj,
    sj,
    cj,
    yj,
    xj,
    jj,
    Nj,
    oj
  };
})(mina.O, mina.P, mina.N, mina.k, mina.A, mina.D, mina.L, mina.F, rng, mina.M);

// Pisos: paleta, color oscuro (el de debajo) y la funcion que los dibuja (lienzo, paleta)
export const pisos = {
  paletas: {
    "dojo-oscuro": [5323813, 6244657, 6508086, 6837051],
    pomez: idx.JA,
    cueva: idx.lj,
    parquet: idx.zA.parquet,
    copas: idx.zA.copas,
    marmol: idx.Pj,
    mina: mina.z,
    torre: idx.Sj,
    futbol: [1923622, 2386221, 2914357, 3442493, 3115578, 3709508, 4368973, 5093976]
  },
  oscuros: {
    "dojo-oscuro": 3942680,
    pomez: idx.YA,
    cueva: idx.uj,
    parquet: idx.BA.parquet,
    copas: idx.BA.copas,
    marmol: idx.Fj,
    mina: mina.B,
    torre: idx.Cj,
    futbol: 1923622
  },
  pintores: {
    pomez: idx.QA,
    cueva: idx.fj,
    parquet: idx.UA,
    copas: idx.KA,
    marmol: idx.zj,
    mina: mina.U,
    torre: idx.Ej,
    futbol: idx.CF
  },
};

// Piezas (muros del decorado): receta -> (ancho, semilla) => { lienzo, pieX, baseAncho }
export const piezas = {
  farol: e => tex.xr(e),
  pomez: e => idx.tj(e),
  estalagmita: e => idx.hj(e),
  candelabro: e => tex.Br(e),
  vagoneta: e => mina.J(e),
};

// Texturas sueltas que usa el render de las arenas nuevas (geiser, remolino, cascada, numeros...)
export const sueltas = {
  roca: idx.vj,
  boca: idx.sj,
  anillo: idx.cj,
  humo: idx.yj,
  cascada: idx.xj,
  tamanoBoca: idx.oj
};
export const ayudas = {
  canvas: mina.D,
  poner: mina.O,
  leer: mina.k,
  contornear: mina.A,
  hash: mina.N,
  elegir: mina.P,
  ruido: mina.F,
  fbm: mina.L,
  rng
};
// Pedazos del dibujo de la mina que usa el render (durmientes de las vias, charco de piedras): constantes y dibujos
export const minaApi = {
  vias: mina.Y,
  durmientes: mina._e,
  charco: mina.ve
};
