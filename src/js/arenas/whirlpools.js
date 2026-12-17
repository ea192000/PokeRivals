// REMOLINOS (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoAgua from "/js/arenas/common/floors/water.js";

export default {
  id: "remolinos",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "remolinos",
    halfWidth: 380,
    depth: 480,
    superficie: "agua",
    etapa: 13,
    region: "hoenn",
    dibujo: "agua",
    obstaculos: [
      { tipo: "remolino", forma: { forma: "circulo", x: 0, z: 240, radio: 66 }, tiron: 90, giro: 40, ojo: 16 },
      { tipo: "remolino", forma: { forma: "circulo", x: -170, z: 400, radio: 50 }, tiron: 90, giro: 40, ojo: 16 },
      { tipo: "remolino", forma: { forma: "circulo", x: 170, z: 80, radio: 50 }, tiron: 90, giro: 40, ojo: 16 }
    ],
    orbitan: true,
    clima: "lluvia"
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#3a5ac0",
    calcos: [],
    sueltas: [],
    carpeta: "agua",
    porCodigo: { piso: "agua", pintura: 14216952, muros: {} },
    muros: [],
    fisuras: { semilla: 42656, sueltas: 0, alPie: 0 },
    agua: true
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-legendary",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoAgua],
};
