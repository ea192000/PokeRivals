// Pixel helpers shared by every arena drawing (floors, pieces, textures). It imports nothing, so any arena file or
// common piece can use it without import cycles.

// Seeded random: the same seed always gives the same sequence
export function azarConSemilla(e) {
  let t = Math.floor(e) >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
  }
}

// Empty canvas (RGBA bytes)
export function lienzo(e, t) {
  return {
    ancho: e,
    alto: t,
    datos: new Uint8ClampedArray(e * t * 4)
  }
}

// Paints one pixel (ignored outside the canvas)
export function punto(e, t, n, r, i = 255) {
  let a = Math.floor(t),
    o = Math.floor(n);
  if (a < 0 || o < 0 || a >= e.ancho || o >= e.alto) return;
  let s = (o * e.ancho + a) * 4;
  e.datos[s] = r >> 16 & 255, e.datos[s + 1] = r >> 8 & 255, e.datos[s + 2] = r & 255, e.datos[s + 3] = i
}

// Colour of one pixel, -1 if transparent or outside
export function leer(e, t, n) {
  if (t < 0 || n < 0 || t >= e.ancho || n >= e.alto) return -1;
  let r = (n * e.ancho + t) * 4;
  return (e.datos[r + 3] ?? 0) === 0 ? -1 : (e.datos[r] ?? 0) << 16 | (e.datos[r + 1] ?? 0) << 8 | (e.datos[r + 2] ?? 0)
}

// 4x4 ordered dither
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(e => (e + .5) / 16 - .5);

export function umbral(e, t) {
  return (BAYER[(t & 3) << 2 | e & 3] ?? 0) + .5
}

// Random value of a point (x, y, seed)
export function azarDePunto(e, t, n = 0) {
  let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 1274126177) | 0;
  return r = Math.imul(r ^ r >>> 13, 1274126177), r ^= r >>> 16, (r >>> 0) / 4294967296
}

// Palette colour for a 0..1 value, dithered
export function tono(e, t, n, r, i = .5) {
  let a = BAYER[(r & 3) << 2 | n & 3] ?? 0;
  return e[Math.max(0, Math.min(3, Math.floor((t + a * i * .25) * 4)))] ?? e[0]
}

// Smooth tileable noise (size t, cell n)
export function ruido(e, t, n) {
  let r = Math.max(1, Math.round(t / n)),
    i = azarConSemilla(e),
    a = Array.from({
      length: r * r
    }, () => i()),
    o = (e, t) => a[(t % r + r) % r * r + (e % r + r) % r] ?? 0;
  return (e, t) => {
    let r = e / n,
      i = t / n,
      a = Math.floor(r),
      s = Math.floor(i),
      c = suave(r - a),
      l = suave(i - s),
      u = o(a, s) + (o(a + 1, s) - o(a, s)) * c;
    return u + (o(a, s + 1) + (o(a + 1, s + 1) - o(a, s + 1)) * c - u) * l
  }
}

function suave(e) {
  return e * e * (3 - 2 * e)
}

// Noise of r octaves
export function ruidoFractal(e, t, n, r) {
  let i = Array.from({
      length: r
    }, (r, i) => ruido(e + i * 7919, t, Math.max(1, n / 2 ** i))),
    a = i.reduce((e, t, n) => e + .5 ** n, 0);
  return (e, t) => i.reduce((n, r, i) => n + r(e, t) * .5 ** i, 0) / a
}

// Floors drawn by code are a 200x200 tile that repeats
export const TAM_PISO = 200;
export const VUELTA = Math.PI * 2;
export const envolver = e => (e % TAM_PISO + TAM_PISO) % TAM_PISO;

// Paints colour t on the edge pixels of what is drawn (those next to a transparent one); n(colour) picks which count
export function contorno(e, t, n = () => !0) {
  let r = [];
  for (let t = 0; t < e.alto; t++)
    for (let i = 0; i < e.ancho; i++) {
      let a = leer(e, i, t);
      a < 0 || !n(a) || (leer(e, i - 1, t) < 0 || leer(e, i + 1, t) < 0 || leer(e, i, t - 1) < 0 || leer(e, i, t + 1) < 0) && r.push([i, t])
    }
  for (let [n, i] of r) punto(e, n, i, t)
}
