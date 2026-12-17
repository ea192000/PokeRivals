// CEMENTERIO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { punto as j, ruidoFractal as Xr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, envolver as FT, azarConSemilla as m, azarDePunto as S, lienzo as T, punto as y, tono as C } from "/js/arenas/common/pixels.js";
import { U, _i, Ti, G, Ai, ji, Mi, Ni, Fi } from "/js/arenas/common/pieces-base.js";

function UT(e, t) {
  let n = Xr(52784, Z, 40, 3),
    r = Xr(52785, Z, 8, 2);
  for (let i = 0; i < Z; i++)
    for (let a = 0; a < Z; a++) j(e, a, i, Yr(t, n(a, i) * .5 + (r(a, i) - .5) * .3 + .2, a, i));
  let i = Ir(52786);
  for (let n = 0; n < 520; n++) {
    let n = Math.floor(i() * Z),
      r = Math.floor(i() * Z);
    i() < .7 ? (j(e, n, r, t[3]), j(e, FT(n + 1), r, t[2])) : (j(e, n, r, t[3]), j(e, FT(n + 1), r, t[2]), j(e, n, FT(r + 1), t[2]), j(e, FT(n + 1), FT(r + 1), t[0]))
  }
}

function Oi(e, t) {
  let n = e,
    r = t === `cruz` ? 40 : 32,
    i = T(n, r),
    a = n / 2,
    o = m(6813 + n * 7 + (t === `cruz` ? 1 : t === `losa` ? 2 : 0));
  for (let e = r - 5; e < r; e++)
    for (let t = 1; t < n - 1; t++) y(i, t, e, C(Ti, e === r - 5 ? .62 : t < 3 ? .5 : .3, t, e));
  let s = Ai(t, n, r, o);
  for (let e = 0; e < r - 5; e++)
    for (let t = 0; t < n; t++) {
      let n = s(t, e);
      n !== null && y(i, t, e, C(Ti, n + (S(t, e, 6814) - .5) * .14, t, e))
    }
  return t !== `cruz` && ji(i, a, r, t === `losa` ? 2 : 0), _i(i, Ti), Mi(i, r, o), {
    lienzo: i,
    pieX: Math.floor(a),
    baseAncho: e
  }
}

function Pi(e) {
  let t = e,
    n = T(t, 86),
    r = t / 2;
  for (let e = 0; e < 3; e++)
    for (let r = 83 - e * 3; r < 86 - e * 3; r++) Ni(n, r, 2 + e * 4, t - 2 - e * 4, r === 83 - e * 3 ? .7 : .35);
  for (let e = 32; e < 77; e++) Ni(n, e, 12, t - 12, (e - 32) % 8 == 0 ? .3 : .5);
  for (let e = 32; e < 77; e++)
    for (let r = 12; r < t - 12; r++)(e - 32) % 8 != 0 && (r + Math.floor((e - 32) / 8) % 2 * 6) % 12 == 0 && y(n, r, e, G[1]);
  for (let e of [r - t * .3, r + t * .3]) {
    U(n, e, 8, 30, 76, () => G, .05);
    for (let t = Math.ceil(e - 6); t < e + 6; t++)
      for (let e of [29, 30]) y(n, t, e, C(G, .7, t, e))
  }
  Fi(n, r, 44, 77, Math.round(t * .12));
  for (let e = 13; e < 29; e++) {
    let i = (e - 13) / 16;
    Ni(n, e, r - (6 + i * (t / 2 - 8)), r + 6 + i * (t / 2 - 8), e === 28 ? .3 : .55 + (1 - i) * .15)
  }
  for (let e = 4; e < 13; e++) y(n, r, e, C(G, .6, Math.floor(r), e));
  for (let e = r - 3; e <= r + 3; e++) y(n, e, 7, C(G, .6, Math.floor(e), 7));
  return _i(n, G), Mi(n, 86, m(14853)), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

export default {
  id: "cementerio",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "cementerio",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 11,
    niebla: true,
    obstaculos: [
      { tipo: "muro", forma: { forma: "capsula", x1: -182, z1: 388, x2: -164, z2: 388, radio: 10 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -62, z1: 356, x2: -48, z2: 352, radio: 9 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 128, z1: 372, x2: 150, z2: 376, radio: 12 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -222, z1: 112, x2: -206, z2: 116, radio: 10 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 74, z1: 104, x2: 96, z2: 100, radio: 11 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 22, z1: 262, x2: 34, z2: 262, radio: 8 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 196, xMax: 300, zMin: 446, zMax: 480 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#4e4a6e",
    calcos: [],
    sueltas: [],
    carpeta: "cementerio",
    porCodigo: {
      piso: "cementerio",
      pintura: 7236196,
      muros: {
        lapida0: "lapida",
        lapida1: "cruz",
        lapida2: "losa",
        lapida3: "cruz",
        lapida4: "lapida",
        lapida5: "losa",
        mausoleo: "mausoleo"
      }
    },
    zonas: "zonas",
    muros: [
      { sprite: "lapida0", obstaculo: 0, sombraPlana: true },
      { sprite: "lapida1", obstaculo: 1, sombraPlana: true },
      { sprite: "lapida2", obstaculo: 2, sombraPlana: true },
      { sprite: "lapida3", obstaculo: 3, sombraPlana: true },
      { sprite: "lapida4", obstaculo: 4, sombraPlana: true },
      { sprite: "lapida5", obstaculo: 5, sombraPlana: true },
      { sprite: "mausoleo", obstaculo: 6, sombraPlana: true }
    ],
    fisuras: { semilla: 52848, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-graveyard",
  // Trainers in the stands
  tribuna: ["agatha"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "cementerio", paleta: [2433567, 3157032, 3946289, 4867132], oscuro: 1710102, pintar: UT }],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "cementerio", material: "suelo" },
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "lapida", receta: e => Oi(e, `arco`) }, { nombre: "cruz", receta: e => Oi(e, `cruz`) }, { nombre: "losa", receta: e => Oi(e, `losa`) }, { nombre: "mausoleo", receta: e => Pi(e) }],
};
