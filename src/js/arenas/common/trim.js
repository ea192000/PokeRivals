// A pixel buffer without its empty rows at the top and bottom
import { lienzo as T, leer as b } from "/js/arenas/common/pixels.js";

function zi(e) {
  let t = t => Array.from({
      length: e.ancho
    }, (n, r) => b(e, r, t)).every(e => e < 0),
    n = 0,
    r = e.alto - 1;
  for (; n < r && t(n);) n++;
  for (; r > n && t(r);) r--;
  if (n === 0 && r === e.alto - 1) return e;
  let i = T(e.ancho, r - n + 1);
  return i.datos.set(e.datos.subarray(n * e.ancho * 4, (r + 1) * e.ancho * 4)), i
}

export { zi };
