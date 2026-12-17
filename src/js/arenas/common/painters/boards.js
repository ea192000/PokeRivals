// Floor painter: wooden boards (dojo, penumbra). (canvas, palette)
import { punto as j, ruidoFractal as Xr, ruido as Wr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, VUELTA as PT, envolver as FT } from "/js/arenas/common/pixels.js";

function GT(e, t) {
  let n = Wr(53425, Z, 50),
    r = Xr(53426, Z, 25, 2),
    i = Ir(53427),
    a = Z / 20,
    o = Array.from({
      length: a
    }, () => Math.floor(i() * 100)),
    s = Array.from({
      length: Z / 100 * a
    }, () => .5 + i() * .16);
  for (let i = 0; i < Z; i++)
    for (let a = 0; a < Z; a++) {
      let c = Math.floor(i / 20),
        l = FT(a - (o[c] ?? 0)),
        u = Z / 100 * c + Math.floor(l / 100),
        d = Math.sin(PT * (i / 3.5 + .8 * n(a, i))),
        f = (s[u] ?? .58) + (r(a, i) - .5) * .22 + (d > .8 ? -.22 : 0);
      f = Math.max(.26, Math.min(.99, f)), (i % 20 == 0 || l % 100 == 0) && (f = 0), j(e, a, i, Yr(t, f, a, i, .3))
    }
}

export default GT;
