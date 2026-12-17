// Floor "planta" (used by planta, jardin): palette, dark colour under it and its painter (200x200 tile)
import { punto as j, ruidoFractal as Xr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, envolver as FT } from "/js/arenas/common/pixels.js";

function HT(e, t) {
  let n = Xr(39511, Z, 40, 3);
  for (let r = 0; r < Z; r++)
    for (let i = 0; i < Z; i++) j(e, i, r, Yr(t, n(i, r) * .55 + .22, i, r));
  let r = Ir(39512);
  for (let n = 0; n < 1400; n++) {
    let n = Math.floor(r() * Z),
      i = Math.floor(r() * Z),
      a = r() < .55,
      o = r() < .5 ? -1 : 1,
      s = a ? t[3] : t[0];
    j(e, n, i, s), j(e, n, FT(i - 1), s), r() < .6 && j(e, FT(n + o), FT(i - 2), a ? t[2] : t[1])
  }
}

export default { nombre: "planta", paleta: [3037219, 4026159, 5343289, 6922823], oscuro: 2046999, pintar: HT };
