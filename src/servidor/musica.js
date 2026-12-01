// Music of the screens and of each battle (TODO point 14).
// The game's player (PRMusica in assets/entrenadores-*.js) asks for the list of files of
// a song with window.__PR_MUSICA.archivos(cancion) and plays the first that exists
// (musica/<nombre>.ogg). If none exists, the generated music plays.
// Songs of the game: "lobby" (menus and result) and "arena" (battle).
// The battle's is set by the server when opening each fight (paraPelea), in this order:
// the music requested by the battle → the trainer's → the arena's → combate.ogg.
(function () {
  "use strict";

  // Music of each arena (the game's map id). The default arena ("estadio") has none: it uses the
  // battle one. "futbol" is the new stadium.
  var ARENAS = {
    futbol: "combate_oak",
    roca: "combate_roca",
    agua: "combate_agua",
    electrica: "combate_electrico",
    planta: "combate_planta",
    veneno: "combate_veneno",
    psiquica: "combate_psiquico",
    fuego: "combate_fuego",
    tierra: "combate_tierra",
    hielo: "combate_hielo",
    dojo: "combate_dojo",
    cementerio: "combate_cementerio",
    nido: "combate_nido",
    // The 12 arenas taken from the online. They REUSE existing songs (so they use their same loop, LOOPS below).
    // To replace by their own songs later: private/MUSICAS-ARENAS-NUEVAS.md
    bosque: "combate_blaine",
    jardin: "combate_erika",
    faro: "combate_misterioso",
    guarida: "combate_rival",
    emboscada: "combate_rocket",
    penumbra: "combate_sabrina",
    geiseres: "combate_koga",
    salas: "combate_defensa",
    copas: "combate_mando",
    meteoro: "combate_misty",
    mina: "combate_brock",
    velas: "combate_giovanni",
    // Torre and Derrumbe (kept after the tests): Surge's electric one and the rival's final one
    torre: "combate_surge",
    derrumbe: "combate_blue",
    // Remolinos and Movedizas (30/11): the two songs that no stage used
    remolinos: "combate_legendario",
    movedizas: "combate_pokemon",
  };

  // Music of each trainer (id from datos-entrenadores.js / datos-eventos.js). In the events,
  // Giovanni and Blue ask for their own ("misterioso" and "rival" in datos-eventos.js).
  var ENTRENADORES = {
    brock: "combate_brock",
    misty: "combate_misty",
    ltsurge: "combate_surge",
    erika: "combate_erika",
    koga: "combate_koga",
    sabrina: "combate_sabrina",
    blaine: "combate_blaine",
    giovanni: "combate_giovanni",
    lorelei: "combate_mando",
    bruno: "combate_mando",
    agatha: "combate_mando",
    lance: "combate_mando",
    azul: "combate_blue",
    jessie: "combate_rocket",
    james: "combate_rocket",
    oak: "combate_oak",
  };

  // Pokémon without a trainer (the events' ones); legendaries ask for "legendario"
  var SIN_ENTRENADOR = "combate_pokemon";
  var COMBATE = "combate";

  var pelea = [COMBATE];

  // Instant, in seconds, where the loop resumes. The theme plays from the start
  // and, on reaching the end, continues from here. Those not listed go back to 0.
  // combate_mando: 2:50.361 · combate: 1:05.642 · combate_blue: 0:23.485
  // combate_defensa: 1:09.501 · combate_blaine: 1:29.707 · combate_fuego: 0:02.834
  // combate_legendario: 0:18.707 · combate_misterioso: 1:23.472 · combate_pokemon: 0:21.621
  // combate_oak: 1:56.315 · combate_rival: 0:13.442 · combate_rocket: 0:12.715
  // combate_agua: 0:00.286 · combate_brock: 0:11.171
  // combate_cementerio: 0:09.873 · combate_dojo: 0:18.339
  // combate_electrico: 0:06.766 · combate_erika: 0:23.401
  // combate_hielo: 1:15.474 · combate_koga: 1:12.707
  // combate_misty: 1:04.964 · combate_nido: 0:03.298
  // combate_planta: 0:23.082 · combate_psiquico: 1:01.947
  // combate_roca: 0:59.092 · combate_sabrina: 0:03.567
  // combate_surge: 0:16.242 · combate_tierra: 0:02.995
  // combate_veneno: 0:22.289 · combate_giovanni: 0:12.638
  // login: 0:42.278 · menu: 0:06.500
  var LOOPS = {
    combate_mando: 170.361,
    combate: 65.642,
    combate_blue: 23.485,
    combate_defensa: 69.501,
    combate_blaine: 89.707,
    combate_fuego: 2.834,
    combate_legendario: 18.707,
    combate_misterioso: 83.472,
    combate_pokemon: 21.621,
    combate_oak: 116.315,
    combate_rival: 13.442,
    combate_rocket: 12.715,
    combate_agua: 0.286,
    combate_brock: 11.171,
    combate_cementerio: 9.873,
    combate_dojo: 18.339,
    combate_electrico: 6.766,
    combate_erika: 23.401,
    combate_hielo: 75.474,
    combate_koga: 72.707,
    combate_misty: 64.964,
    combate_nido: 3.298,
    combate_planta: 23.082,
    combate_psiquico: 61.947,
    combate_roca: 59.092,
    combate_sabrina: 3.567,
    combate_surge: 16.242,
    combate_tierra: 2.995,
    combate_veneno: 22.289,
    combate_giovanni: 12.638,
    login: 42.278,
    menu: 6.5,
  };

  // With no active profile you are on the login screen (entering or leaving reloads the page)
  function enIngreso() {
    var p = window.__PR_PERFILES;
    return !!p && !p.activo();
  }

  window.__PR_MUSICA = {
    // datos: { musica (requested name: "defensa" → combate_defensa.ogg), entrenador, sinEntrenador, mapa }
    paraPelea: function (datos) {
      var d = datos || {};
      var lista = [];
      if (d.musica) lista.push("combate_" + d.musica);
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
