// Rules of SETTINGS › RULES (ajustes-pestanas.js).
// REDUCE DAMAGE: how much each hit is reduced.
// - escala(): the factor used by catalogo.js (a) for every hit. Stored in pr.reducirDano.
// - compensaFijo(): fixed damage (Sonic Boom, Seismic Toss, Psywave, Super Fang,
//   Bide) comes divided by BASE and always hits for what its text says, with any
//   reduction (curvas.js, Di).
// DIFFICULTY: shifts the AI skill of all rivals (ai-profile.js, m), between 1 and 6. Stored in pr.dificultad.
// HARD and NEW GAME + (+1 per round, local-server.js progreso.newGamePlus) go past 6, up to 10 (ai-profile.js T7-T10).
// SPEED: the time step of each battle frame (arena.js, cuadro) is multiplied by
// this factor, so everything slows down evenly. Stored in pr.ritmo.
(function () {
  "use strict";

  function guardado(clave, opciones, porDefecto) {
    try {
      var v = localStorage.getItem(clave);
      return opciones[v] ? v : porDefecto;
    } catch (e) { return porDefecto; }
  }
  function guardar(clave, v) {
    try { localStorage.setItem(clave, v); } catch (e) { /* unsaved */ }
  }

  // BASE stays 0.4: fixed-damage values are stored already divided by it (Sonic Boom keeps 50 to hit 20).
  var BASE = 0.4;
  var NIVELES = {
    deshabilitado: { reduce: 0, escala: 1 },
    // 60% → 65%, together with the stage reduction in stats-calc.js (REDUCCION_ETAPA)
    normal: { reduce: 65, escala: 0.35 },
    alta: { reduce: 90, escala: 0.1 },
  };
  var actual = guardado("pr.reducirDano", NIVELES, "normal");

  var DIFICULTADES = { facil: -1, normal: 0, dificil: 1 };
  var dificultad = guardado("pr.dificultad", DIFICULTADES, "normal");

  // Fast is the old one. Normal (the usual one since Nov 18) is the one the user feels as
  // the real one. Slow, more tactical.
  var VELOCIDADES = { rapida: 1, normal: 0.8, lenta: 0.65 };
  // First version (pr.velocidad): normal was 1 and slow 0.8. It is moved to the new key
  try {
    var vieja = localStorage.getItem("pr.velocidad");
    if (vieja !== null) {
      if (localStorage.getItem("pr.ritmo") === null) localStorage.setItem("pr.ritmo", vieja === "lenta" ? "normal" : "rapida");
      localStorage.removeItem("pr.velocidad");
    }
  } catch (e) { /* unsaved */ }
  var velocidad = guardado("pr.ritmo", VELOCIDADES, "normal");

  // NETWORK BATTLE: the room's rules (the host's) override yours for the duration of the
  // battle, without being saved. sobreescribir({ reducir, velocidad }) sets them and returns them; sobreescribir(null)
  // releases them. release(those): the same, only if no other battle has put its own since then.
  // REPLAY of a fight against the CPU (replay-files.js): also the difficulty it was played with (dificultad).
  var pisadas = null;
  function reducirVivo() { return pisadas && NIVELES[pisadas.reducir] ? pisadas.reducir : actual; }
  function velocidadViva() { return pisadas && VELOCIDADES[pisadas.velocidad] ? pisadas.velocidad : velocidad; }

  window.__PR_REGLAS_JUEGO = {
    niveles: ["deshabilitado", "normal", "alta"],
    sobreescribir: function (reglas) { return pisadas = reglas ? { reducir: reglas.reducir, velocidad: reglas.velocidad, dificultad: reglas.dificultad, newGamePlus: reglas.newGamePlus } : null; },
    release: function (reglas) { if (pisadas === reglas) pisadas = null; },
    reduce: function (id) { return (NIVELES[id || reducirVivo()] || NIVELES.normal).reduce; },
    actual: function () { return reducirVivo(); },
    poner: function (id) {
      if (!NIVELES[id]) return;
      actual = id;
      guardar("pr.reducirDano", id);
    },
    escala: function () { return NIVELES[reducirVivo()].escala; },
    compensaFijo: function () { return BASE / NIVELES[reducirVivo()].escala; },

    dificultades: ["facil", "normal", "dificil"],
    dificultad: function () { return dificultad; },
    ponerDificultad: function (id) {
      if (!(id in DIFICULTADES)) return;
      dificultad = id;
      guardar("pr.dificultad", id);
    },
    // NEW GAME + rounds of the profile (a replay: the ones it was played with; a network battle: none)
    newGamePlus: function () {
      if (pisadas) return Number(pisadas.newGamePlus) > 0 ? Number(pisadas.newGamePlus) : 0;
      var ng = window.__PR_NG_PLUS;
      return ng ? ng.rondas() : 0;
    },
    habilidad: function (h) {
      if (!Number.isFinite(h)) return h;
      // NETWORK BATTLE: the CPU plays with the same skill on both PCs (the local difficulty does not apply)
      var d = pisadas ? pisadas.dificultad : dificultad;
      var ng = this.newGamePlus();
      var tope = d === "dificil" || ng > 0 ? 10 : 6;
      return Math.min(tope, Math.max(1, h + (DIFICULTADES[d] || 0) + ng));
    },

    velocidades: ["rapida", "normal", "lenta"],
    velocidad: function () { return velocidadViva(); },
    ponerVelocidad: function (id) {
      if (!(id in VELOCIDADES)) return;
      velocidad = id;
      guardar("pr.ritmo", id);
    },
    factorVelocidad: function () { return VELOCIDADES[velocidadViva()]; },
  };
})();
