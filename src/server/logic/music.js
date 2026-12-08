// Music of the screens and of each battle (TODO point 14).
// The game's player (PRMusica in js/game/trainers.js) asks for the list of files of
// a song with window.__PR_MUSICA.archivos(cancion) and plays the first that exists
// (music/<nombre>.ogg). If none exists, the generated music plays.
// Songs of the game: "lobby" (menus and result) and "arena" (battle).
// The battle's is set by the server when opening each fight (paraPelea), in this order:
// the music requested by the battle → the trainer's → the arena's → battle.ogg.
(function () {
  "use strict";

  // Music of each arena (the game's map id). The default arena ("estadio") has none: it uses the
  // battle one. "futbol" is the new stadium. "salas" is ENTRENAMIENTO/TRAINING.
  // Swapped 08/12: salas↔futbol refs only (battle-defense fits the stadium better).
  var ARENAS = {
    futbol: "battle-defense",
    roca: "battle-rock",
    agua: "battle-water",
    electrica: "battle-electric",
    planta: "battle-grass",
    veneno: "battle-poison",
    psiquica: "battle-psychic",
    fuego: "battle-fire",
    tierra: "battle-ground",
    hielo: "battle-ice",
    dojo: "battle-dojo",
    cementerio: "battle-graveyard",
    nido: "battle-nest",
    // The 12 arenas taken from the online. They REUSE existing songs (so they use their same loop, LOOPS below).
    // To replace by their own songs later: private/MUSICAS-ARENAS-NUEVAS.md
    bosque: "battle-blaine",
    jardin: "battle-erika",
    faro: "battle-mysterious",
    guarida: "battle-rival",
    emboscada: "battle-rocket",
    penumbra: "battle-sabrina",
    geiseres: "battle-koga",
    salas: "battle-oak",
    copas: "battle-elite-four",
    meteoro: "battle-misty",
    mina: "battle-brock",
    velas: "battle-giovanni",
    // Torre and Derrumbe (kept after the tests): Surge's electric one and the rival's final one
    torre: "battle-surge",
    derrumbe: "battle-blue",
    // Remolinos and Movedizas (30/11): the two songs that no stage used
    remolinos: "battle-legendary",
    movedizas: "battle-pokemon",
  };

  // Music of each trainer (id from datos-entrenadores.js / datos-eventos.js). In the events,
  // Giovanni and Blue ask for their own ("mysterious" and "rival" in event-data.js).
  var ENTRENADORES = {
    brock: "battle-brock",
    misty: "battle-misty",
    ltsurge: "battle-surge",
    erika: "battle-erika",
    koga: "battle-koga",
    sabrina: "battle-sabrina",
    blaine: "battle-blaine",
    giovanni: "battle-giovanni",
    lorelei: "battle-elite-four",
    bruno: "battle-elite-four",
    agatha: "battle-elite-four",
    lance: "battle-elite-four",
    azul: "battle-blue",
    jessie: "battle-rocket",
    james: "battle-rocket",
    oak: "battle-oak",
  };

  // Pokémon without a trainer (the events' ones); legendaries ask for "legendary"
  var SIN_ENTRENADOR = "battle-pokemon";
  var COMBATE = "battle";

  var pelea = [COMBATE];

  // Instant, in seconds, where the loop resumes. The theme plays from the start
  // and, on reaching the end, continues from here. Those not listed go back to 0.
  // battle-elite-four: 2:50.361 · battle: 1:05.642 · battle-blue: 0:23.485
  // battle-defense: 1:09.501 · battle-blaine: 1:29.707 · battle-fire: 0:02.834
  // battle-legendary: 0:18.707 · battle-mysterious: 1:23.472 · battle-pokemon: 0:21.621
  // battle-oak: 1:56.315 · battle-rival: 0:13.442 · battle-rocket: 0:12.715
  // battle-water: 0:00.286 · battle-brock: 0:11.171
  // battle-graveyard: 0:09.873 · battle-dojo: 0:18.339
  // battle-electric: 0:06.766 · battle-erika: 0:23.401
  // battle-ice: 1:15.474 · battle-koga: 1:12.707
  // battle-misty: 1:04.964 · battle-nest: 0:03.298
  // battle-grass: 0:23.082 · battle-psychic: 1:01.947
  // battle-rock: 0:59.092 · battle-sabrina: 0:03.567
  // battle-surge: 0:16.242 · battle-ground: 0:02.995
  // battle-poison: 0:22.289 · battle-giovanni: 0:12.638
  // login: 0:42.278 · menu: 0:06.500
  var LOOPS = {
    "battle-elite-four": 170.361,
    battle: 65.642,
    "battle-blue": 23.485,
    "battle-defense": 69.501,
    "battle-blaine": 89.707,
    "battle-fire": 2.834,
    "battle-legendary": 18.707,
    "battle-mysterious": 83.472,
    "battle-pokemon": 21.621,
    "battle-oak": 116.315,
    "battle-rival": 13.442,
    "battle-rocket": 12.715,
    "battle-water": 0.286,
    "battle-brock": 11.171,
    "battle-graveyard": 9.873,
    "battle-dojo": 18.339,
    "battle-electric": 6.766,
    "battle-erika": 23.401,
    "battle-ice": 75.474,
    "battle-koga": 72.707,
    "battle-misty": 64.964,
    "battle-nest": 3.298,
    "battle-grass": 23.082,
    "battle-psychic": 61.947,
    "battle-rock": 59.092,
    "battle-sabrina": 3.567,
    "battle-surge": 16.242,
    "battle-ground": 2.995,
    "battle-poison": 22.289,
    "battle-giovanni": 12.638,
    login: 42.278,
    menu: 6.5,
  };

  // With no active profile you are on the login screen (entering or leaving reloads the page)
  function enIngreso() {
    var p = window.__PR_PERFILES;
    return !!p && !p.activo();
  }

  window.__PR_MUSICA = {
    // datos: { musica (requested name: "defense" → battle-defense.ogg), entrenador, sinEntrenador, mapa }
    paraPelea: function (datos) {
      var d = datos || {};
      var lista = [];
      if (d.musica) lista.push("battle-" + d.musica);
      if (d.sinEntrenador) lista.push(SIN_ENTRENADOR);
      else if (ENTRENADORES[d.entrenador]) lista.push(ENTRENADORES[d.entrenador]);
      if (ARENAS[d.mapa]) lista.push(ARENAS[d.mapa]);
      lista.push(COMBATE);
      pelea = lista;
    },
    // The battle's is used once: those the server does not open (the tutorial's practice)
    // play the battle one and not the previous one's
    loopDe: function (archivo) {
      var s = LOOPS[archivo];
      return typeof s === "number" ? s : null;
    },
    archivos: function (cancion) {
      if (cancion === "arena") {
        var lista = pelea;
        pelea = [COMBATE];
        return lista;
      }
      if (cancion === "lobby") return enIngreso() ? ["login", "menu"] : ["menu"];
      return [];
    },
  };
})();
