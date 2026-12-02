import { e1_rock as reglas } from "/js/rules/regions.js";
import { w as subida } from "/js/rules/rules.js";
import { n as armar } from "/js/effects/boost-aura.js";
import { Latidos } from "/js/effects/rise-pieces.js";

function pulimento(e, t, n, r) {
  return new Latidos(e, t, n, r, {
    marcas: [0, .15, .3],
    ancho: 1.08,
    alto: .9,
    cierra: !0,
    chispas: 16,
    aro: 14935011,
    destello: 16777215,
    motas: [16777215, 14935011, 16774358],
    aura: { rim: [1, 1, 1], haloNear: [.78, .84, .92], haloFar: [.45, .5, .6], veil: [.95, .97, 1] }
  })
}

var r = { ...reglas, ...subida, ...armar((a, b, c, d) => pulimento(a, b, c, d)) };
export { r as default };
