// Pumice: floor and rock piece (geiseres, movedizas)
import { azarConSemilla as x, azarDePunto as Jn, contorno as er, leer as Qn, lienzo as Yn, punto as w, ruidoFractal as C, tono as S } from "/js/arenas/common/pixels.js";

var JA = [9336150, 11440744, 12887160, 14468250];

var YA = 6179638;

var XA = 200;

var ZA = e => (e % XA + XA) % XA;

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


// The floor and the piece as the arena files list them
export const piso = { nombre: "pomez", paleta: JA, oscuro: YA, pintar: QA };
export const pieza = { nombre: "pomez", receta: e => tj(e) };
