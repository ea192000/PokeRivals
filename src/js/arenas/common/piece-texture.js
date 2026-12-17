// Texture of a piece by name (fails loudly when an arena lacks it)


function k(e, t) {
  let n = e.texturas[t];
  if (!n) throw Error(window.PR_CONSOLA.texto(`faltaPieza`, [t]));
  return n
}

export { k };
