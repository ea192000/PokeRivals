// The game's own console: every message of the game goes through here before reaching the browser console.
// A message is a key of the "console" section of the language files plus its values ({0}, {1}…), so it is
// written in the language selected in the interface. Extra arguments (errors, objects) go after the text as
// they are. Every message is also kept in a list (entradas), so it can be saved to a log later.
// Loaded right after server/logic/language-files.js. Library messages (PixiJS, zod, vite) do not come here.
(function () {
  "use strict";

  var TOPE = 500;
  var lista = [];

  // The text of a key with its values, in the current language (also for the messages of thrown errors)
  function texto(clave, valores) {
    return window.PR_IDIOMA.armar("console." + clave, valores || []);
  }

  function mandar(nivel, clave, valores, extra) {
    var args = Array.prototype.slice.call(extra);
    if (clave !== null && clave !== undefined) args.unshift(texto(clave, valores));
    lista.push({ nivel: nivel, hora: Date.now(), clave: clave, valores: valores || null, args: args });
    if (lista.length > TOPE) lista.shift();
    console[nivel].apply(console, args);
  }

  function nivel(n) {
    // (clave, valores, ...extra); clave null: only the extra arguments
    return function (clave, valores) {
      mandar(n, clave, valores, Array.prototype.slice.call(arguments, 2));
    };
  }

  window.PR_CONSOLA = {
    error: nivel("error"),
    warn: nivel("warn"),
    info: nivel("info"),
    log: nivel("log"),
    texto: texto,
    entradas: function () { return lista.slice(); }
  };
})();
