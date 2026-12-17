// ESTÁNDAR: everything this arena has. Its order in the game is the one of js/arenas/index.js.
export default {
  id: "estadio",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: { id: "estadio", halfWidth: 380, depth: 480, superficie: "normal", obstaculos: [], etapa: 13 },
  // Trainers in the stands (Blue fights his title in ESTADIO, stadium.js; he is here too for anything that looks up
  // this arena)
  tribuna: ["azul"],
};
