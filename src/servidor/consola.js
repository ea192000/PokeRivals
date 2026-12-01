// Console messages follow the language selected in the interface.
// The game and the bundles print Spanish. When the language is English (or anything
// other than Spanish), those phrases are replaced here. English is the fallback.
// PixiJS messages are already English and are left as they are.
// Loaded before every other script. Reads the language at the moment of the call
// (poketournament.idioma, the same key the game uses, otherwise <html lang>, otherwise English).
(function () {
  "use strict";

  // Whole messages that have a value in the middle. Checked before the plain phrases.
  var REGLAS = [
    [/^No se pudo cargar la hoja (.+) de (.+)$/, "Could not load the sheet $1 of $2"],
    [/^Falla de la vista \((.*)\), la regla sigue:$/, "View failed ($1), the rule continues:"],
    [/^No se pudo preparar el loop de (.+); se usará reproducción directa:$/, "Could not prepare the loop of $1; direct playback will be used:"],
    [/^Hoja de entrenador "(.+)" no disponible; queda el arte de respaldo$/, "Trainer sheet \"$1\" is not available; the fallback art is used"],
    [/^sin hoja shiny de (.+): va la normal$/, "no shiny sheet for $1: using the normal one"]
  ];

  // Spanish phrase -> English. Sorted longest first so a short phrase does not cut a longer one.
  var FRASES = [
    ["Error en el cuadro de la arena (segundo plano)", "Error in the arena frame (background)"],
    ["No se pudo adelantar la compilación de un shader", "Could not precompile a shader"],
    ["Sin catálogo de habilidades (correr tools/juego/catalogo_habilidades.py): los movimientos salen sin agrupar", "No ability catalog (run tools/juego/catalogo_habilidades.py): moves are shown ungrouped"],
    ["No se encontró una pista de música; se usará la música generada.", "No music track was found; generated music will be used."],
    ["No se pudieron guardar los equipos (almacenamiento bloqueado)", "Could not save the teams (storage is blocked)"],
    ["No bajó un pedazo del juego: hay una versión nueva", "A piece of the game did not download: there is a new version"],
    ["mensaje del servidor que no respeta el protocolo: se ignora", "server message that does not follow the protocol: ignored"],
    ["mensaje propio fuera del protocolo: no se manda", "own message is outside the protocol: not sent"],
    ["[EN RED] no se pudo guardar la repetición", "[NETWORK] could not save the replay"],
    ["No se pudo armar la pelea local de la historia", "Could not build the local story battle"],
    ["No se pudo calentar el catálogo en la sala", "Could not warm up the catalog in the room"],
    ["No se pudo cargar un Pokémon de la partida", "Could not load a Pokémon from the match"],
    ["No se pudo dibujar un movimiento de la partida", "Could not draw a move from the match"],
    ["No se pudo arrancar la partida en red", "Could not start the network match"],
    ["No se pudo armar la arena de la historia", "Could not build the story arena"],
    ["No se pudo abrir el combate de la historia", "Could not open the story battle"],
    ["No se pudo preparar la música del combate:", "Could not prepare the battle music:"],
    ["No se pudo leer el frame del sprite", "Could not read the sprite frame"],
    ["Una pantalla falló al leer el mando", "A screen failed to read the controller"],
    ["No se pudo iniciar el motor de audio:", "Could not start the audio engine:"],
    ["No se pudo crear el contexto de audio:", "Could not create the audio context:"],
    ["No se pudo cargar el ingreso con cuenta", "Could not load the account sign-in"],
    ["No se pudo reproducir la música de ", "Could not play the music of "],
    ["No se pudo ensayar los efectos", "Could not preview the effects"],
    ["No se pudo armar la arena en red", "Could not build the network arena"],
    ["Efecto descartado por error", "Effect dropped because of an error"],
    ["Error al destruir un efecto", "Error while destroying an effect"],
    ["No se pudo ensayar el catálogo", "Could not preview the catalog"],
    ["No se pudo sacar de la caché", "Could not remove it from the cache"],
    ["No se pudo armar la partida", "Could not build the match"],
    ["[EN RED] desfase en el tick ", "[NETWORK] desync at tick "],
    ["sin busto de entrenador", "no trainer bust"],
    ["no se pudo cargar el movimiento ", "could not load move "],
    ["Error en el cuadro de la arena", "Error in the arena frame"],
    ["[EN RED] repetición", "[NETWORK] replay"],
    ["[megas] no se pudo preparar", "[megas] could not prepare"],
    ["[dinamax-fx] cuenta", "[dinamax-fx] count"],
    ["[dinamax] barrera", "[dinamax] barrier"],
    ["sin retrato para ", "no portrait for "],
    ["sin sprite para ", "no sprite for "],
    ["No se pudo abrir ", "Could not open "],
    ["No implementado:", "Not implemented:"],
    ["mensaje '", "message '"],
    ["amigos '", "friends '"],
    ["Error procesando '", "Error processing '"],
    ["ajustes en pestañas", "settings tabs"],
    ["[megas] aviso", "[megas] notice"],
    ["sin cuadro", "no frame"],
    ["sin entrenador", "no trainer"]
  ];
  FRASES.sort(function (a, b) { return b[0].length - a[0].length; });

  function idioma() {
    try {
      var guardado = window.localStorage.getItem("poketournament.idioma");
      if (guardado === "es" || guardado === "en") return guardado;
    } catch (e) { /* no storage */ }
    var lang = document.documentElement && document.documentElement.lang;
    if (lang === "es" || lang === "en") return lang;
    return "en";
  }

  function traducir(texto) {
    if (typeof texto !== "string" || idioma() === "es") return texto;
    var i, regla;
    for (i = 0; i < REGLAS.length; i++) {
      regla = REGLAS[i];
      if (regla[0].test(texto)) return texto.replace(regla[0], regla[1]);
    }
    var salida = texto;
    for (i = 0; i < FRASES.length; i++) {
      if (salida.indexOf(FRASES[i][0]) !== -1) salida = salida.split(FRASES[i][0]).join(FRASES[i][1]);
    }
    return salida;
  }

  function envolver(metodo) {
    var original = console[metodo];
    if (typeof original !== "function") return;
    console[metodo] = function () {
      var args = new Array(arguments.length);
      for (var i = 0; i < arguments.length; i++) {
        args[i] = typeof arguments[i] === "string" ? traducir(arguments[i]) : arguments[i];
      }
      return original.apply(console, args);
    };
  }

  ["log", "warn", "error", "info", "debug"].forEach(envolver);
  window.__PR_CONSOLA = { idioma: idioma, texto: traducir };
})();
