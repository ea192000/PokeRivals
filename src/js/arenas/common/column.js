// Stone column piece drawn by code (ambush arena), and what any round piece needs
import { azarDePunto as X, punto as Y, tono as Z, lienzo as vt, contorno } from "/js/arenas/common/pixels.js";

var jt = [1184536, 2303277, 3553861, 5198946];

var Mt = {
    tenue: 3818068,
    luz: 5792634
  };

// ROUND PIECES as the camera shows them, from above: each disc has its top (an ellipse) and its side, which ends in the same
// curve. They are painted from the floor up, so each one covers the one below. f(s, x, y, v) gives the colour: s -1..1 from
// left to right, v 0..1 (side: from top to bottom; top: from the back to the front).
// How round the ellipses are (height / width): the top is almost level with the camera, so it is flatter than the foot
export const VISTA_ARRIBA = .2;
export const VISTA_PIE = .32;

export function costado(lienzo, cx, radio, y0, y1, f, vista0, vista1 = vista0) {
  for (let x = Math.ceil(cx - radio); x < cx + radio; x++) {
    let s = (x + .5 - cx) / radio,
      baja = radio * Math.sqrt(Math.max(0, 1 - s * s)),
      a = Math.round(y0 + baja * vista0),
      b = Math.round(y1 + baja * vista1);
    for (let y = a; y < b; y++) Y(lienzo, x, y, f(s, x, y, (y - a) / Math.max(1, b - a)))
  }
}

export function tapa(lienzo, cx, radio, y0, f, vista) {
  let ry = radio * vista;
  for (let x = Math.ceil(cx - radio); x < cx + radio; x++) {
    let s = (x + .5 - cx) / radio,
      h = ry * Math.sqrt(Math.max(0, 1 - s * s)),
      b = Math.round(y0 + h);
    for (let y = Math.round(y0 - h); y < b; y++) Y(lienzo, x, y, f(s, x, y, (y + .5 - y0 + ry) / (2 * ry)))
  }
}

// Light from the left on something round
export function luzRedonda(s) {
  return Math.max(0, .74 - .3 * s - .42 * s * s)
}

// The front edge of a top
function orilla(s, v) {
  return v > .4 && s * s + (v * 2 - 1) ** 2 > .62
}

// Flutes of a round shaft: they get closer together towards the sides. -1 (the groove) .. 0
function estria(s, cuantas) {
  let k = (Math.asin(Math.max(-1, Math.min(1, s))) / Math.PI + .5) * cuantas,
    d = Math.abs(k - Math.round(k));
  return d < .2 ? -1 : 0
}

// A stone column: two discs at the foot, the fluted shaft made of drums and the capital. o: { ancho, alto, paleta,
// estrias, semilla, juntas (height of each drum) }
export function columnaDePiedra(o) {
  let ancho = o.ancho + 4,
    cx = ancho / 2,
    r = ancho / 2,
    n = vt(ancho, o.alto + Math.round(r * VISTA_PIE)),
    piso = o.alto - 1,
    grano = (x, y) => (X(x, y, o.semilla) - .5) * .06,
    tinta = (v, x, y) => Z(o.paleta, v + grano(x, y), x, y, .22),
    // The side of a disc: its upper edge catches the light
    lado = (sube) => (s, x, y, v) => tinta(luzRedonda(s) * .82 - .06 + sube - v * .1, x, y),
    // The top of a disc: lit, darker where the shaft shades it (to the right)
    cara = (sube, sombra) => (s, x, y, v) => tinta(orilla(s, v) ? .92 + sube : .7 + sube - (sombra && s > .15 ? .32 : 0), x, y),
    rf = o.ancho / 2 - 2,
    arriba = Math.round(r * VISTA_ARRIBA) + 1,
    largo = piso - 16 - arriba;
  costado(n, cx, r, piso - 4, piso, lado(-.06), VISTA_PIE), tapa(n, cx, r, piso - 4, cara(-.05, !0), VISTA_PIE);
  costado(n, cx, r - 1.5, piso - 8, piso - 5, lado(0), VISTA_PIE), tapa(n, cx, r - 1.5, piso - 8, cara(0, !0), VISTA_PIE);
  costado(n, cx, rf, arriba + 8, piso - 8, (s, x, y, v) => {
    let d = v * largo,
      tambor = d % o.juntas,
      sombra = d < 5 ? .3 * (1 - d / 5) : 0,
      junta = d > 6 && tambor >= 0 && tambor < 1 ? -.35 : tambor >= 1 && tambor < 2 && d > 6 ? .12 : 0;
    return tinta(luzRedonda(s) + estria(s, o.estrias) * .24 + junta - sombra + (X(Math.floor(d / o.juntas), 1, o.semilla) - .5) * .1, x, y)
  }, VISTA_ARRIBA, VISTA_PIE);
  costado(n, cx, r - 1.5, arriba + 5, arriba + 8, lado(-.2), VISTA_ARRIBA);
  costado(n, cx, r, arriba, arriba + 5, lado(0), VISTA_ARRIBA);
  // The top: the slab with its front edge lit
  tapa(n, cx, r, arriba, (s, x, y, v) => tinta(orilla(s, v) ? .95 : v < .2 ? .5 : .66 - .05 * s, x, y), VISTA_ARRIBA);
  return {
    lienzo: n,
    pieX: Math.floor(cx),
    baseAncho: o.ancho
  }
}

function Nt(e) {
  let c = columnaDePiedra({
    ancho: e,
    alto: 72,
    paleta: jt,
    estrias: 11,
    juntas: 15,
    semilla: 3073
  });
  // Veins that give off a faint light
  for (let [t, r] of [
      [26, -5],
      [38, 4],
      [50, -3]
    ])
    for (let i = 0; i < 4; i++) Y(c.lienzo, c.pieX + r + i % 2, t + i, i === 0 ? Mt.luz : Mt.tenue);
  return contorno(c.lienzo, jt[0]), c
}

export { Nt };
