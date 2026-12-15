// The player's language. server/logic/language-files.js loads it (src/languages) before the game;
// this module keeps the game's interface: list, current code, change and subscribers.
var P = window.PR_IDIOMA,
  e = P.lista(),
  t = `poketournament.idioma`;

function o(e) {
  try {
    window.localStorage.setItem(t, e)
  } catch {}
}
var l = new Set;
var d = () => P.codigo();

function f(e) {
  if (e !== P.codigo()) {
    P.cambiar(e), o(e);
    for (let t of [...l]) t(e)
  }
}

function p(e) {
  return l.add(e), () => {
    l.delete(e)
  }
}

export {
  d as i, p as n, f as r, e as t
};
