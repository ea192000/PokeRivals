// TIERRA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
export default {
  id: "tierra",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "tierra",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 8,
    obstaculos: [
      {
        tipo: "cinta",
        direccion: { x: 0, z: 1 },
        forma: { forma: "rect", xMin: 124, xMax: 156, zMin: 250, zMax: 440 }
      },
      {
        tipo: "cinta",
        direccion: { x: -1, z: 0 },
        forma: { forma: "rect", xMin: -205, xMax: -15, zMin: 364, zMax: 396 }
      },
      {
        tipo: "cinta",
        direccion: { x: 0, z: -1 },
        forma: { forma: "rect", xMin: -156, xMax: -124, zMin: 40, zMax: 230 }
      },
      { tipo: "cinta", direccion: { x: 1, z: 0 }, forma: { forma: "rect", xMin: 15, xMax: 205, zMin: 84, zMax: 116 } }
    ],
    clima: "arena",
    cintasSoloAlPisar: true
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#a86c38",
    calcos: [],
    sueltas: [],
    carpeta: "tierra",
    pisoDeEstadio: true,
    muros: [],
    fisuras: { semilla: 32392, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-ground",
  // Trainers in the stands
  tribuna: ["rocketgrunt", "teamrocket", "giovanni"],
};
