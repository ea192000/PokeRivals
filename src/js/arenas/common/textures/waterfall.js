// Waterfall texture
import { lienzo as Yn, punto as w, ruidoFractal as C, tono as S } from "/js/arenas/common/pixels.js";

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

export { xj };
