// The first-frame text in the player's language, before the game downloads
// (server/logic/language-files.js already loaded it).
(function () {
  var texto = document.querySelector(".arranque");
  if (texto && window.PR_IDIOMA) texto.textContent = window.PR_IDIOMA.t("arranque.cargando") || "";
})();
