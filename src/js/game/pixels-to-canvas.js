// A canvas made from a pixel buffer ({ ancho, alto, datos })


function XT(e) {
  let t = document.createElement(`canvas`);
  t.width = e.ancho, t.height = e.alto;
  let n = t.getContext(`2d`);
  if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoArte`));
  return n.putImageData(new ImageData(new Uint8ClampedArray(e.datos), e.ancho, e.alto), 0, 0), t
}

export { XT };
