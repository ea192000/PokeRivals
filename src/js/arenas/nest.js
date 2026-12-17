// NIDO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoNido from "/js/arenas/common/floors/nest.js";

export default {
  id: "nido",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "nido",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 12,
    viento: true,
    abismo: true,
    obstaculos: [
      {
        tipo: "hoyo",
        forma: {
          forma: "afuera",
          circulos: [
            { x: -258, z: 240, radio: 116 },
            { x: 258, z: 238, radio: 117 },
            { x: 6, z: 241, radio: 60 },
            { x: -91, z: 346, radio: 57 },
            { x: -91, z: 138, radio: 52 },
            { x: 97, z: 336, radio: 44 },
            { x: 95, z: 143, radio: 48 },
            { x: 16, z: 402, radio: 37 },
            { x: 5, z: 80, radio: 34 }
          ]
        }
      }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#8c8880",
    calcos: [],
    sueltas: [],
    carpeta: "nido",
    porCodigo: { piso: "nido", pintura: 13160668, muros: {} },
    zonas: "zonas",
    abismo: true,
    muros: [],
    fisuras: { semilla: 16851, sueltas: 4, alPie: 1 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-nest",
  // Trainers in the stands
  tribuna: ["lance"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoNido],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "nido", material: "suelo" },
};
