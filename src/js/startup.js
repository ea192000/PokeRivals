// The first-frame text in the player's language, before the game downloads. Same rule as
// src/juego/idioma/idioma.ts: the saved value (poketournament.idioma), otherwise the browser's (Spanish or, failing that, English).
(function () {
  var idioma = null;
  try {
    idioma = window.localStorage.getItem("poketournament.idioma");
  } catch (e) {
    idioma = null;
  }
  if (idioma !== "es" && idioma !== "en") {
    idioma = "en";
    var lista = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < lista.length; i++) {
      var base = String(lista[i]).toLowerCase().split("-")[0];
      if (base === "es" || base === "en") {
        idioma = base;
        break;
      }
    }
  }
  document.documentElement.lang = idioma;
  var texto = document.querySelector(".arranque");
  if (texto && idioma === "en") texto.textContent = "Loading PokeRivals…";
})();
