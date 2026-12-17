// ROCA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import * as arteRoca from "/js/arenas/common/images/rock.js";

export default {
  id: "roca",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "roca",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 1,
    obstaculos: [
      { tipo: "muro", forma: { forma: "capsula", x1: -180.5, z1: 372, x2: -159.5, z2: 372, radio: 23.5 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 166.2, z1: 108, x2: 173.8, z2: 108, radio: 25.2 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#8a6a42",
    carpeta: "roca",
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [{ sprite: "penasco1", obstaculo: 0 }, { sprite: "penasco2", obstaculo: 1 }],
    calcos: [],
    fisuras: { semilla: 28874, sueltas: 5, alPie: 2 },
    sueltas: [
      { textura: "piedras", cantidad: 2, semilla: 40222, separacion: 140 },
      { textura: "piedras2", cantidad: 2, semilla: 40239, separacion: 140 },
      { textura: "piedras3", cantidad: 2, semilla: 40240, separacion: 140 },
      { textura: "piedras4", cantidad: 1, semilla: 40257, separacion: 140 }
    ]
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-rock",
  // Trainers in the stands
  tribuna: ["camper", "hiker", "brock"],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { cara: [7963271, 7042171], oscuro: 4145991, material: "suelo" },
  // Art that is not drawn by code (folder "roca" of decorado.carpeta, shared): layers and images
  arte: { carpeta: "roca", capas: arteRoca.CAPAS, imagenes: arteRoca.IMAGENES },
};
