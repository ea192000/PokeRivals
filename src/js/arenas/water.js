// AGUA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoAgua from "/js/arenas/common/floors/water.js";
import { lienzo as T } from "/js/arenas/common/pixels.js";
import { U, W, _i } from "/js/arenas/common/pieces-base.js";

var ai = [6165024, 10232368, 13648440, 15628888];

var oi = [6056052, 10003630, 13423834, 15922679];

var si = [9071120, 13672480, 16177226, 16774320];

function vi(e) {
  let t = e,
    n = T(t, 46),
    r = t / 2;
  return U(n, r, t, 34, 42, () => oi), W(n, r, 42, t / 2, 3.5, oi, .3), W(n, r, 34, t / 2, 4, oi, .8), U(n, r, t * .44, 10, 33, e => (e - 10) % 14 >= 7 && e < 26 ? oi : ai), W(n, r, 10, t * .22, 2, ai, .7), U(n, r, 6, 3, 9, () => si, .2), W(n, r, 3, 3, 1.5, si, .9), _i(n, ai), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

export default {
  id: "agua",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "agua",
    halfWidth: 380,
    depth: 480,
    superficie: "agua",
    etapa: 2,
    obstaculos: [
      // Four buoys, two per side, in cross mirror: (x, z) <-> (-x, 480 - z)
      { tipo: "muro", forma: { forma: "circulo", x: -195, z: 375, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: 195, z: 105, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: -195, z: 105, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: 195, z: 375, radio: 16 } }
    ],
    clima: "lluvia"
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#2a8ac4",
    calcos: [],
    sueltas: [],
    carpeta: "agua",
    porCodigo: { piso: "agua", pintura: 14216952, muros: { boya: "boya" } },
    muros: [{ sprite: "boya", obstaculo: 0 }, { sprite: "boya", obstaculo: 1 }, { sprite: "boya", obstaculo: 2 }, { sprite: "boya", obstaculo: 3 }],
    fisuras: { semilla: 42656, sueltas: 0, alPie: 0 },
    agua: true
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-water",
  // Trainers in the stands
  tribuna: ["swimmer", "picnicker", "misty"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoAgua],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "agua", material: "agua" },
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "boya", receta: e => vi(e) }],
};
