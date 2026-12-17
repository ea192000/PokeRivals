// Geyser textures (geiseres, torre): mouth, ring, steam, rock; and the mouth size
import { azarConSemilla as x, azarDePunto as Jn, contorno as er, leer as Qn, lienzo as Yn, punto as w, ruidoFractal as C, tono as S, umbral as tr } from "/js/arenas/common/pixels.js";
import { pj } from "/js/arenas/common/rock-light.js";

var nj = [8018492, 12098162, 14865072, 16183004];

var rj = [7222294, 10243614, 12874798, 14719570];

var ij = [931392, 1532014, 2790816, 7131088];

var aj = {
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

var gj = [1578524, 3420218, 5788767, 10131624];

var _j = [9051656, 13912594, 16747050, 16765562];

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

export { sj, cj, yj, vj, oj };
