// Stone column piece drawn by code (ambush arena, tower)
import { azarDePunto as X, punto as Y, tono as Z, lienzo as vt } from "/js/arenas/common/pixels.js";

var jt = [1184536, 2303277, 3553861, 5198946];

var Mt = {
    tenue: 3818068,
    luz: 5792634
  };

function Nt(e) {
  let t = e + 4,
    n = vt(t, 74),
    r = t / 2,
    i = (e, t, i, a) => {
      for (let o = Math.ceil(r - t); o < r + t; o++) {
        let s = (o + .5 - r) / t,
          c = .62 - .5 * s - (a && Math.abs(Math.round(s * 4) - s * 4) < .18 ? .14 : 0);
        Y(n, o, e, Z(jt, i + c * .6 + (X(o, e, 3073) - .5) * .08, o, e))
      }
    };
  for (let e = 70; e < 74; e++) i(e, t / 2, e === 70 ? .25 : .05, !1);
  for (let e = 66; e < 70; e++) i(e, t / 2 - 2, e === 66 ? .25 : .05, !1);
  for (let t = 10; t < 66; t++) i(t, e / 2 - 2, .02, !0);
  for (let e = 3; e < 10; e++) i(e, t / 2 - (e < 6 ? 0 : 2), e === 3 ? .3 : .08, !1);
  for (let [e, t] of [
      [22, -2],
      [34, 1],
      [46, -1]
    ])
    for (let i = 0; i < 4; i++) Y(n, r + t + i % 2, e + i, i === 0 ? Mt.luz : Mt.tenue);
  return {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

export { Nt };
