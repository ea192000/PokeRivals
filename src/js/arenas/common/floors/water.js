// Floor "agua" (used by agua, remolinos): palette, dark colour under it and its painter (200x200 tile)
import { punto as j, ruidoFractal as Xr, ruido as Wr, tono as Yr, TAM_PISO as Z, VUELTA as PT } from "/js/arenas/common/pixels.js";

function zT(e, t) {
  let n = Xr(42506, Z, 50, 3),
    r = Wr(42523, Z, 40);
  for (let i = 0; i < Z; i++)
    for (let a = 0; a < Z; a++) {
      let o = Math.sin(PT * (2 * a / Z + 5 * i / Z) + PT * .9 * r(a, i)),
        s = Math.max(0, o) ** 14;
      j(e, a, i, Yr(t, n(a, i) * .6 + .04 + s * .5, a, i))
    }
}

export default { nombre: "agua", paleta: [533052, 799832, 1264244, 2320538], oscuro: 399918, pintar: zT };
