// Pixel textures of the shared arena parts (water, belts, fog), also used by the earthquake
import { J } from "/js/arenas/common/effects-base.js";
import { lienzo as T, leer as b, ruidoFractal as w, punto as y } from "/js/arenas/common/pixels.js";
import { R as e, w as n } from "/js/engine/canvas-pool.js";

var qe = {
    ancho: 14,
    alto: 16
  };

var Je = {
    luz: 15526134,
    sombra: 12630234,
    contorno: 9340596,
    ojo: 2761792
  };

function Ye(e) {
  let {
    ancho: t,
    alto: n
  } = qe, r = T(t, n), i = t / 2, a = (t, r) => {
    let a = t + .5 - i;
    if (r + .5 < 7) return a * a + (r + .5 - 7) ** 2 <= 36;
    let o = n - 2 + (Math.floor((t + e * 2) / 2) % 2 == 0 ? 0 : -2);
    return Math.abs(a) <= 6 - (r > n - 5 ? .5 : 0) && r < o
  };
  for (let e = 0; e < n; e++)
    for (let n = 0; n < t; n++) {
      if (!a(n, e)) continue;
      let t = !a(n - 1, e) || !a(n + 1, e) || !a(n, e - 1) || !a(n, e + 1);
      y(r, n, e, t ? Je.contorno : n + .5 > i + 2 ? Je.sombra : Je.luz)
    }
  for (let e of [-3, 1])
    for (let t = 6; t <= 8; t++)
      for (let n = 0; n < 2; n++) y(r, i + e + n, t, Je.ojo);
  return r
}

function Xe() {
  let e = T(128, 128),
    t = [w(47008, 128, 32, 3), w(47009, 128, 32, 3), w(47010, 128, 16, 2)];
  for (let n = 0; n < 128; n++)
    for (let r = 0; r < 128; r++) {
      let [i, a, o] = t.map(e => Math.round(Math.min(1, Math.max(0, e(r, n))) * 255));
      y(e, r, n, (i ?? 0) << 16 | (a ?? 0) << 8 | (o ?? 0))
    }
  return e
}

var A = {
    periodo: 20,
    flecha: 4,
    respiro: 3,
    marco: 3,
    rodillo: 2,
    remache: 10,
    liston: 6
  };

var j = {
    marco: 2895926,
    biselMarco: 6186608,
    remache: 12897494,
    sombraRemache: 1382170,
    rodillo: 4672854,
    bordeRodillo: 2303531,
    banda: 2040358,
    liston: 1382170,
    flecha: 15919826,
    cantoFlecha: 9735288
  };

function bt(e, t, n) {
  let r = Math.abs(t - (n - 1) / 2);
  if (r > (n - 2 * A.marco) / 2 - A.respiro) return -1;
  let i = A.periodo,
    a = ((e + Math.floor(r)) % i + i) % i;
  return a < A.flecha ? a : -1
}

function xt(e, t, n, r) {
  let i = e - n,
    a = bt(i, t, r);
  if (a === 0) return j.cantoFlecha;
  if (a > 0) return j.flecha;
  let o = A.liston;
  return (i % o + o) % o === 0 ? j.liston : j.banda
}

function St(e, t) {
  if (t !== 1) return j.marco;
  let n = A.remache;
  return e >= 3 && ((e - 3) % n == 0 || (e - 4) % n == 0) ? (e - 3) % n == 0 ? j.remache : j.sombraRemache : j.biselMarco
}

function Ct(e, t) {
  let {
    periodo: n,
    marco: r,
    rodillo: i
  } = A, a = T(e, t * n);
  for (let o = 0; o < n; o++)
    for (let n = 0; n < t; n++)
      for (let s = 0; s < e; s++) {
        let c = n < r ? n : t - 1 - n,
          l;
        l = c < r ? St(s, c) : s < i || s >= e - i ? s === 0 || s === e - 1 ? j.bordeRodillo : j.rodillo : xt(s, n, o, t), y(a, s, o * t + n, l)
      }
  return a
}

var Hi = {
    chico: 22,
    medio: 30,
    grande: 38
  };

var Ui = {
    blanco: [16777215, 14737640, 10526900, 7237256],
    rojo: [16736384, 14688288, 10494016, 8388672],
    contorno: 0
  };

var Wi = {
    achatado: .42,
    tubo: .24,
    pared: .1
  };

function Gi(e) {
  return e <= 8 ? `chico` : e <= 14 ? `medio` : `grande`
}

function Ki(e) {
  let t = e / 2 - 1,
    n = t * Wi.achatado,
    r = t - Math.max(3, Math.round(e * Wi.tubo)),
    i = r * Wi.achatado,
    a = Math.max(2, Math.round(e * Wi.pared)),
    o = Math.ceil(2 * n + a) + 3,
    s = e / 2,
    c = n + 1.5,
    l = T(e, o),
    u = (e, t, n, r, i) => ((e - s) / n) ** 2 + ((t - i) / r) ** 2 <= 1;
  for (let f = 0; f < o; f++)
    for (let o = 0; o < e; o++) {
      let e = o + .5,
        p = f + .5,
        m = u(e, p, t, n, c) && !u(e, p, r, i, c),
        h = !m && u(e, p, t, n, c + a) && !u(e, p, t, n, c) && p > c,
        g = !m && u(e, p, r, i, c) && !u(e, p, r, i, c + a) && p < c;
      if (!m && !h && !g) continue;
      let _ = Math.atan2((p - c) / n, (e - s) / t),
        v = Math.floor((_ + Math.PI / 8 + Math.PI * 2) / (Math.PI / 4)) % 2 == 0 ? Ui.blanco : Ui.rojo;
      y(l, o, f, v[d(m, h, e, p)] ?? v[1])
    }
  return qi(l), {
    lienzo: l,
    centroY: Math.round(c)
  };

  function d(e, i, o, l) {
    if (i) return l > c + n + a * .5 ? 3 : 2;
    if (!e) return 2;
    let u = (Math.hypot((o - s) / t, (l - c) / n) - r / t) / (1 - r / t);
    return u < .22 || u > .85 && l > c ? 2 : u > .35 && u < .72 && l < c + n * .25 && o < s + t * .6 ? 0 : 1
  }
}

function qi(e) {
  let t = [];
  for (let n = 0; n < e.alto; n++)
    for (let r = 0; r < e.ancho; r++) b(e, r, n) < 0 || (b(e, r - 1, n) < 0 || b(e, r + 1, n) < 0 || b(e, r, n - 1) < 0 || b(e, r, n + 1) < 0) && t.push([r, n]);
  for (let [n, r] of t) y(e, n, r, Ui.contorno)
}

function _a() {
  return [J(`fantasma:0`, () => Ye(0)), J(`fantasma:1`, () => Ye(1))]
}

function va() {
  let e = J(`bruma`, Xe),
    t = e.source;
  return t.scaleMode = `linear`, t.addressMode = `repeat`, e
}

function ya(e, t) {
  return J(`cinta:${e}x${t}`, () => Ct(e, t))
}

var Ca = new Map;

function wa(t) {
  let r = Ca.get(t);
  if (r) return r;
  let i = Ki(Hi[t]),
    a = J(`flotador:${t}`, () => i.lienzo),
    {
      width: o,
      height: s
    } = a,
    c = {
      atras: new n({
        source: a.source,
        frame: new e(0, 0, o, i.centroY)
      }),
      adelante: new n({
        source: a.source,
        frame: new e(0, i.centroY, o, s - i.centroY)
      }),
      centro: {
        x: o / 2,
        y: i.centroY
      }
    };
  return Ca.set(t, c), c
}

export { A, Gi, _a, va, ya, Ca, wa };
