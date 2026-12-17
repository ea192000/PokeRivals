// PIXEL MAPS: pixel art written as text, like the game's other pixel drawings (HUD icons, forest, tower), drawn on a
// canvas when first used. Made from the old PNG files with private/herramientas/imagenes-a-mapas.py (exact pixels).
//   { ancho, alto, paleta: ["#rrggbb", ...], filas: ["3A.12bC", ...] }
// Each row is a run of letters: a letter is a palette color (A = paleta[0], B = paleta[1]...), "." is transparent,
// and a number before a letter repeats it that many times.
const LETRAS = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&*+-/:;<=>?@^_~`;

// The map drawn on a new canvas
function dibujarMapa(mapa) {
  const lienzo = document.createElement(`canvas`);
  lienzo.width = mapa.ancho, lienzo.height = mapa.alto;
  const ctx = lienzo.getContext(`2d`),
    datos = ctx.createImageData(mapa.ancho, mapa.alto),
    px = datos.data,
    colores = mapa.paleta.map(c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]);
  mapa.filas.forEach((fila, y) => {
    let x = 0,
      veces = 0;
    for (const ch of fila) {
      if (ch >= `0` && ch <= `9`) {
        veces = veces * 10 + (ch.charCodeAt(0) - 48);
        continue
      }
      const n = veces || 1,
        color = ch === `.` ? null : colores[LETRAS.indexOf(ch)];
      veces = 0;
      for (let k = 0; k < n; k++, x++) {
        if (!color) continue;
        const i = (y * mapa.ancho + x) * 4;
        px[i] = color[0], px[i + 1] = color[1], px[i + 2] = color[2], px[i + 3] = 255
      }
    }
  });
  ctx.putImageData(datos, 0, 0);
  return lienzo
}

// The maps as images (PNG data URIs, what the arenas and the screens use), each drawn only once, the first time it is asked for
export function imagenesDeMapas(mapas) {
  const hechas = {},
    imagenes = {};
  for (const nombre of Object.keys(mapas))
    Object.defineProperty(imagenes, nombre, {
      enumerable: !0,
      get: () => hechas[nombre] ??= dibujarMapa(mapas[nombre]).toDataURL(`image/png`)
    });
  return imagenes
}
