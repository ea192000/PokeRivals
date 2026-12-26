// The stadium around the arenas, drawn by code: the lights with the big screen and the banners, the two stands
// with their audience (each with a glass railing in front), the step that closes the field (the material of the
// floor the trainers stand on) and the metal railing near the camera. From the horizon up (FONDO): the face of the
// step at the back of the field (muro), a strip of plates (the battle draws it in perspective; franja is its flat
// copy for the menus) with the railing on it, the low and high stands and the lights; each layer repeats sideways
// without a seam.
// The audience is a fraction (0..1) of the seats: 1 = full, 0 = empty. The same fraction and seed give the same crowd.
import { azarConSemilla } from "/js/arenas/common/pixels.js";

export const CAPAS = {
  // halo: rows above the layer for the lamps' glow (its widest radius, 58 from y 12), so it is not cut where a
  // screen or the battle shows the sky above the lights
  luces: { ancho: 992, alto: 64, halo: 48 },
  gradasAltas: { ancho: 864, alto: 50 },
  gradasBajas: { ancho: 864, alto: 53 },
  franja: { ancho: 864, alto: 13 },
  muro: { ancho: 1440, alto: 6 },
  primerPlano: { ancho: 432, alto: 16 }
};

var C = {
  hondo: `#0b1230`,
  estructura: `#1a2447`,
  estructuraLuz: `#2b3a66`,
  metal: `#5d6b8f`,
  metalLuz: `#97a6c7`,
  metalBrillo: `#d4dcef`,
  asiento: `#1f5596`,
  asientoLuz: `#3274bd`,
  asientoSombra: `#143a6b`,
  escalon: `#101c3c`,
  escalonLuz: `#22325e`,
  piso: `#16224a`,
  soga: `#3a4566`,
  ojos: `#1a1a2a`
};

var PIEL = [`#f6d2b0`, `#e8b48c`, `#c98a5c`, `#9c6440`, `#6b4128`],
  PELO = [`#2a1a12`, `#4a2c1a`, `#7a4a24`, `#c88a3a`, `#e8d070`, `#1c1c24`, `#b04030`, `#8a8a96`],
  ROPA = [`#d04040`, `#3870d0`, `#e8e8f0`, `#f0c030`, `#40a060`, `#8050c0`, `#f08030`, `#30b0c0`, `#e060a0`, `#505868`];

// leer: its pixels are read back (kept off the GPU, so reading them does not stall the frame)
function lienzo(ancho, alto, leer) {
  let c = document.createElement(`canvas`);
  c.width = ancho, c.height = alto;
  let g = c.getContext(`2d`, leer ? { willReadFrequently: !0 } : void 0);
  return g.imageSmoothingEnabled = !1, [c, g]
}

function R(g, x, y, w, h, color) {
  g.fillStyle = color, g.fillRect(x, y, w, h)
}

// Towards white by f (0..1)
function aclarar(hex, f) {
  let n = parseInt(hex.slice(1), 16),
    c = k => Math.round((n >> k & 255) + (255 - (n >> k & 255)) * f);
  return `rgb(${c(16)},${c(8)},${c(0)})`
}

function oscurecer(hex, f) {
  let n = parseInt(hex.slice(1), 16),
    c = k => Math.round((n >> k & 255) * f);
  return `rgb(${c(16)},${c(8)},${c(0)})`
}

// Draws something that may cross the side edges of a repeating layer once more on the other side
function envolver(ancho, x, w, dibujar) {
  dibujar(x), x < 0 && dibujar(x + ancho), x + w > ancho && dibujar(x - ancho)
}

// ---- people ----

// A seated fan, chibi pixel art. grande: 7 wide, 11 tall (low stands); chica: 5 wide, 8 tall (high stands, farther)
// gente (battles only): the list where each fan is kept for PublicoVivo; then the raised arms are not drawn here,
// PublicoVivo draws them moving
function persona(g, x, pie, grande, azar, gente) {
  let piel = PIEL[Math.floor(azar() * PIEL.length)],
    pelo = PELO[Math.floor(azar() * PELO.length)],
    ropa = ROPA[Math.floor(azar() * ROPA.length)],
    sombra = oscurecer(ropa, .72),
    peinado = azar(),
    // short, long, cap or bald
    estilo = peinado < .45 ? `corto` : peinado < .7 ? `largo` : peinado < .88 ? `gorra` : `pelado`,
    gorra = ROPA[Math.floor(azar() * ROPA.length)],
    brazos = azar() < .14;
  gente?.push({ x, pie, grande, piel, ropa, sombra, brazos, fase: (x * 13 + pie * 7) % 97 });
  if (grande) {
    R(g, x + 1, pie - 4, 5, 1, ropa), R(g, x, pie - 3, 7, 3, ropa), R(g, x + 6, pie - 3, 1, 3, sombra), R(g, x + 3, pie - 4, 1, 1, piel);
    R(g, x + 1, pie - 9, 5, 5, piel), R(g, x + 2, pie - 7, 1, 1, C.ojos), R(g, x + 4, pie - 7, 1, 1, C.ojos);
    estilo === `corto` && (R(g, x + 1, pie - 10, 5, 2, pelo), R(g, x + 1, pie - 8, 1, 1, pelo), R(g, x + 5, pie - 8, 1, 1, pelo));
    estilo === `largo` && (R(g, x + 1, pie - 10, 5, 2, pelo), R(g, x, pie - 9, 1, 5, pelo), R(g, x + 6, pie - 9, 1, 5, pelo));
    estilo === `gorra` && (R(g, x + 1, pie - 10, 5, 2, gorra), R(g, x, pie - 9, 2, 1, oscurecer(gorra, .75)));
    estilo === `pelado` && R(g, x + 2, pie - 10, 3, 1, piel);
    brazos && !gente && brazosArriba(g, x, pie, !0, ropa, sombra, piel, 0)
  } else {
    R(g, x, pie - 3, 5, 3, ropa), R(g, x + 4, pie - 3, 1, 3, sombra);
    R(g, x + 1, pie - 6, 3, 3, piel);
    estilo === `corto` && R(g, x + 1, pie - 7, 3, 1, pelo);
    estilo === `largo` && (R(g, x + 1, pie - 7, 3, 1, pelo), R(g, x, pie - 6, 1, 3, pelo), R(g, x + 4, pie - 6, 1, 3, pelo));
    estilo === `gorra` && R(g, x, pie - 7, 4, 1, gorra);
    brazos && !gente && brazosArriba(g, x, pie, !1, ropa, sombra, piel, 0)
  }
}

// Raised arms, leaning dx (-1, 0, 1) to a side
function brazosArriba(g, x, pie, grande, ropa, sombra, piel, dx) {
  let alto = grande ? 6 : 4,
    der = grande ? 6 : 4,
    y = pie - (grande ? 10 : 7);
  R(g, x, y + 1, 1, alto - 1, ropa), R(g, x + der, y + 1, 1, alto - 1, sombra);
  R(g, x + dx, y, 1, 1, ropa), R(g, x + der + dx, y, 1, 1, sombra);
  R(g, x + dx, y - 1, 1, 1, piel), R(g, x + der + dx, y - 1, 1, 1, piel)
}

// ---- glass railing ----

// Handrail on top, glass panels with reflections between posts, a dark base; the floor of the walkway behind
function vidrio(g, y, ancho, alto, cada) {
  R(g, 0, y, ancho, alto, C.piso);
  R(g, 0, y + 2, ancho, alto - 5, `rgba(120,170,230,0.22)`), R(g, 0, y + 2, ancho, 1, `rgba(170,210,255,0.35)`);
  for (let px = 0; px < ancho; px += cada)
    for (let d of [10, 16])
      for (let i = 0; i < alto - 5; i++) R(g, px + d + i, y + alto - 4 - i, 1, 1, `rgba(220,240,255,${d === 10 ? .3 : .18})`);
  R(g, 0, y, ancho, 1, C.metalBrillo), R(g, 0, y + 1, ancho, 1, C.metal);
  R(g, 0, y + alto - 3, ancho, 1, C.metal), R(g, 0, y + alto - 2, ancho, 2, C.estructura);
  for (let px = 0; px < ancho; px += cada) R(g, px, y, 2, alto, C.metal), R(g, px, y, 1, alto, C.metalLuz)
}

// ---- stands ----

var GRADAS = {
  // fila: row height; asiento: seat pitch; arriba / abajo: top edge and the glass railing under the last row;
  // encima: how much of the last row the railing covers (the low stands' one starts where the fans' bodies end, so
  // its glass shows above the railing on the strip of plates)
  gradasBajas: { filas: 3, fila: 13, asiento: 8, arriba: 3, abajo: 11, encima: 3, asientos: 12, pasillo: 12, grande: !0 },
  gradasAltas: { filas: 4, fila: 9, asiento: 6, arriba: 3, abajo: 11, encima: 0, asientos: 16, pasillo: 12, grande: !1 }
};

function dibujarGrada(nombre, publico, semilla, butacas = C.asiento, gente) {
  let { ancho, alto } = CAPAS[nombre],
    asiento = butacas,
    asientoLuz = butacas === C.asiento ? C.asientoLuz : aclarar(butacas, .22),
    asientoSombra = butacas === C.asiento ? C.asientoSombra : oscurecer(butacas, .68),
    p = GRADAS[nombre],
    [c, g] = lienzo(ancho, alto),
    azar = azarConSemilla(semilla),
    bloque = p.asientos * p.asiento + p.pasillo,
    // Who sits next to someone: more likely after a taken seat, so people come alone or in small groups
    cerca = Math.min(1, publico + (1 - publico) * .35),
    lejos = publico >= 1 ? 1 : .65 * publico;
  R(g, 0, 0, ancho, alto, C.escalon);
  R(g, 0, 0, ancho, 1, C.metalLuz), R(g, 0, 1, ancho, 1, C.metal), R(g, 0, 2, ancho, 1, C.estructura);
  for (let f = 0; f < p.filas; f++) {
    let y = p.arriba + f * p.fila,
      cojin = y + p.fila - (p.grande ? 3 : 2),
      respaldo = p.grande ? 5 : 4;
    R(g, 0, y, ancho, 1, C.escalonLuz);
    for (let bx = 0; bx < ancho; bx += bloque) {
      // Stairs of the aisle: two steps a row, with rails at both sides
      let ax = bx + p.asientos * p.asiento;
      R(g, ax, y, p.pasillo, p.fila, C.estructura);
      R(g, ax, y + Math.floor(p.fila / 2), p.pasillo, 1, C.escalonLuz), R(g, ax, y, p.pasillo, 1, C.estructuraLuz);
      R(g, ax, y, 1, p.fila, C.metal), R(g, ax + p.pasillo - 1, y, 1, p.fila, C.metal);
      let antes = !1;
      for (let s = 0; s < p.asientos; s++) {
        let sx = bx + s * p.asiento;
        R(g, sx + 1, cojin - respaldo, p.asiento - 2, respaldo, asiento), R(g, sx + 1, cojin - respaldo, p.asiento - 2, 1, asientoLuz);
        R(g, sx + p.asiento - 2, cojin - respaldo + 1, 1, respaldo - 1, asientoSombra), R(g, sx, cojin, p.asiento, 1, asientoSombra);
        let ocupado = azar() < (antes ? cerca : lejos);
        antes = ocupado, ocupado && persona(g, sx, cojin, p.grande, azar, gente)
      }
    }
  }
  // Night over the stands (more over the far ones), so the crowd sits in the stadium's light and does not shine
  R(g, 0, 0, ancho, p.arriba + p.filas * p.fila, `rgba(12,20,52,${p.grande ? .2 : .3})`);
  let frente = p.arriba + p.filas * p.fila - p.encima;
  R(g, 0, frente, ancho, 3, C.piso), R(g, 0, frente, ancho, 1, C.metalLuz), vidrio(g, frente + 3, ancho, p.abajo + p.encima - 3, 54);
  return c
}

// ---- railing near the camera ----

function dibujarPrimerPlano() {
  let { ancho, alto } = CAPAS.primerPlano,
    [c, g] = lienzo(ancho, alto),
    oscuro = `#26304d`,
    medio = `#4a5778`,
    claro = `#8a98b8`;
  // Thin bars every 12 px; every sixth one is a thick post, in the same place
  for (let x = 0; x < ancho; x += 12) x % 72 === 36 ? (R(g, x + 4, 0, 4, alto, oscuro), R(g, x + 4, 0, 1, alto, claro), R(g, x + 3, 0, 6, 3, medio)) : (R(g, x + 5, 3, 2, alto - 3, oscuro), R(g, x + 5, 3, 1, alto - 3, medio));
  return R(g, 0, 0, ancho, 1, claro), R(g, 0, 1, ancho, 1, medio), R(g, 0, 2, ancho, 1, oscuro), c
}

// The joints of the plates of the trainers' zones for a field of that half width: every 40 from x mitad + 46 on the
// right and from -(mitad + 47) on the left (layers.js: plates of 40 after the 6 of the nose)
function juntasDelMuro(mitad) {
  let r = (mitad + 46) % 40,
    l = (mitad + 47) % 40,
    juntas = [];
  for (let k = 0; k < 19; k++) juntas.push(r + 40 * k, -l - 40 * k);
  return juntas
}

// Where each part of the back goes, in px over the horizon (battle and menus): the step's face, the strip of plates
// (from 480 to 520 deep, as high as the zones: 13 px) with the railing halfway across it, and the low stands
export const FONDO = { muro: 6, franja: 13, baranda: 16 };

// The face of the step at the back of the field, as the zones' faces (layers.js colours): grainy, lighter at the
// top, a dark foot, and a joint on every joint of their plates. At the far edge of the floor it moves with the
// floor (both at scale 1), so the layer is laid out in world x (layer px = 480 + x); wide enough for the field
// and both zones, it never repeats in sight
function dibujarMuro(mitad) {
  let { ancho, alto } = CAPAS.muro,
    [c, g] = lienzo(ancho, alto),
    capa = x => ((480 + x) % ancho + ancho) % ancho,
    tonos = [[`#48505c`], [`#48505c`, `#434b57`], [`#434b57`], [`#434b57`, `#3e4652`], [`#3e4652`], [`#1b1f26`]];
  for (let x = 0; x < ancho; x++)
    tonos.forEach((t, i) => R(g, x, i, 1, 1, t[(x * 7 + i * 13 + (x * x + i * 31) % 17) % t.length]));
  for (let x of juntasDelMuro(mitad)) R(g, capa(x), 0, 1, alto - 1, `#2f3640`);
  return c
}

// The strip of plates flat, for the menus (the battle draws it in perspective): plates with their joints every 40,
// and at the bottom, next to the field, the zones' edge (dark line, bevel, light top)
function dibujarFranja() {
  let { ancho, alto } = CAPAS.franja,
    [c, g] = lienzo(ancho, alto),
    tonos = [`#56616f`, `#5d6876`, `#646f7d`];
  for (let x = 0; x < ancho; x++)
    for (let y = 0; y < alto - 3; y++) R(g, x, y, 1, 1, tonos[(x * 7 + y * 13 + (x * x + y * 31) % 17) % 3]);
  for (let x = 20; x < ancho; x += 40) R(g, x, 0, 1, alto - 3, `#2f3640`), R(g, x + 1, 0, 1, alto - 3, `#737f8c`);
  return R(g, 0, alto - 3, ancho, 1, `#2f3640`), R(g, 0, alto - 2, ancho, 1, `#7a8694`), R(g, 0, alto - 1, ancho, 1, `#96a2ae`), c
}

// ---- lights, banners and the big screen ----

// Towers every 144 px; the two next to the screen at half that from its frame. The layer is as wide as six of them
// plus the screen, so the spacing holds where it repeats. The screen's middle is at 480: in the middle of the
// view when the camera is (the battle shows layer px p at screen x p, less the scroll)
var TORRES = [56, 200, 344, 616, 760, 904],
  PANTALLA = { x: 424, y: 2, ancho: 112, alto: 54 },
  // The display inside the screen frame
  VISOR = { x: 428, y: 6, ancho: 104, alto: 42 },
  // Ropes of banners: from a tower to the next one (not across the screen)
  SOGAS = [[56, 200], [200, 344], [616, 760], [760, 904], [904, 1048]];

// Banners: the colour of a type and a 5x5 symbol of it
var TIPOS = [
  [`#e07a3a`, [`..#..`, `.###.`, `.##.#`, `#####`, `.###.`]],
  [`#5a82d8`, [`..#..`, `.###.`, `#####`, `#####`, `.###.`]],
  [`#5fae46`, [`...##`, `..###`, `.###.`, `###..`, `#....`]],
  [`#e0bb34`, [`...#.`, `..#..`, `.###.`, `..#..`, `.#...`]],
  [`#7ec2c4`, [`#.#.#`, `.###.`, `##.##`, `.###.`, `#.#.#`]],
  [`#b03a30`, [`.###.`, `#####`, `#####`, `.###.`, `.#.#.`]],
  [`#9248a0`, [`.###.`, `#.#.#`, `#####`, `.#.#.`, `.###.`]],
  [`#c9a95a`, [`.....`, `..#..`, `.###.`, `#####`, `#####`]],
  [`#8f7fd8`, [`#....`, `##...`, `####.`, `#####`, `.###.`]],
  [`#d85a7e`, [`.###.`, `#...#`, `#.#.#`, `#..#.`, `.##..`]],
  [`#94a52c`, [`#...#`, `.###.`, `#####`, `.###.`, `#.#.#`]],
  [`#a8933a`, [`.##..`, `####.`, `#####`, `#####`, `.###.`]],
  [`#66518a`, [`.###.`, `#.#.#`, `#####`, `#####`, `#.#.#`]],
  [`#6a40d0`, [`#...#`, `##.##`, `.###.`, `..#..`, `.#.#.`]],
  [`#665044`, [`.###.`, `##...`, `##...`, `##...`, `.###.`]],
  [`#a4a6bd`, [`.###.`, `#...#`, `#.#.#`, `#...#`, `.###.`]],
  [`#d888a0`, [`..#..`, `.###.`, `#####`, `.###.`, `.#.#.`]],
  [`#9a9a70`, [`.....`, `.###.`, `.#.#.`, `.###.`, `.....`]]
];

// A pennant: square on top, then a notch in the middle that leaves two points below
function bandera(g, x, y, tipo) {
  let [color, dibujo] = tipo,
    borde = oscurecer(color, .55);
  R(g, x, y, 9, 8, color), R(g, x, y, 9, 1, borde);
  for (let j = 8; j < 12; j++) {
    let ancho = 12 - j;
    R(g, x, y + j, ancho, 1, j === 11 ? borde : color), R(g, x + 9 - ancho, y + j, ancho, 1, j === 11 ? borde : color);
    R(g, x + ancho - 1, y + j, 1, 1, borde), R(g, x + 9 - ancho, y + j, 1, 1, borde)
  }
  R(g, x + 4, y + 7, 1, 1, borde), R(g, x, y, 1, 12, borde), R(g, x + 8, y, 1, 12, borde);
  dibujo.forEach((fila, j) => [...fila].forEach((p, i) => p === `#` && R(g, x + 2 + i, y + 2 + j, 1, 1, `#f4f0e4`)))
}

function dibujarLucesQuietas() {
  let { ancho, alto } = CAPAS.luces,
    [c, g] = lienzo(ancho, alto),
    azar = azarConSemilla(4417),
    orden = TIPOS.map((t, i) => i).sort(() => azar() - .5),
    n = 0;
  // Ropes with the banners
  for (let [a, b] of SOGAS) {
    let y0 = 26,
      cae = 7,
      enY = t => Math.round(y0 + cae * 4 * t * (1 - t));
    for (let x = a; x <= b; x++) envolver(ancho, x, 1, px => R(g, px, enY((x - a) / (b - a)), 1, 1, C.soga));
    for (let k = 0; k < 5; k++) {
      let t = (k + .5) / 5,
        x = Math.round(a + (b - a) * t) - 4,
        tipo = TIPOS[orden[n++ % orden.length]];
      envolver(ancho, x, 9, px => bandera(g, px, enY(t) + 1, tipo))
    }
  }
  // Towers: pole and the panel of lamps (the lamps themselves are painted lit on top, alive)
  for (let tx of TORRES) {
    R(g, tx - 1, 22, 3, alto - 22, C.estructura), R(g, tx - 1, 22, 1, alto - 22, C.metal);
    R(g, tx - 18, 2, 36, 20, C.estructura), R(g, tx - 18, 2, 36, 1, C.metal), R(g, tx - 17, 3, 34, 18, C.hondo)
  }
  // The big screen: frame, bezel and legs
  let { x, y, ancho: w, alto: h } = PANTALLA;
  R(g, x + 22, y + h, 2, alto - y - h, C.estructura), R(g, x + w - 24, y + h, 2, alto - y - h, C.estructura);
  R(g, x, y, w, h, C.estructura), R(g, x, y, w, 1, C.metal), R(g, x + 1, y + 1, w - 2, 1, C.metalLuz);
  R(g, x + 3, y + 3, w - 6, h - 9, C.hondo);
  R(g, x + 2, y + h - 6, w - 4, 4, C.estructuraLuz);
  for (let i = 0; i < 5; i++) R(g, x + w / 2 - 9 + i * 4, y + h - 5, 2, 2, i === 2 ? `#e05050` : C.metal);
  return c
}

// The game's name in its own pixel font, outlined; null until the font is there
var logo = null,
  logoBrillo = null;

function armarLogo() {
  let fuente = `8px "PokeRivals Start"`;
  if (!document.fonts?.check?.(fuente)) return document.fonts?.load?.(fuente).then(() => document.fonts.check(fuente) && armarLogo()).catch(() => {}), null;
  let texto = `POKERIVALS`,
    [, m] = lienzo(1, 1);
  m.font = fuente;
  let w = Math.ceil(m.measureText(texto).width) + 4,
    hacer = (relleno, contorno) => {
      let [c, g] = lienzo(w, 12, !0);
      g.font = fuente, g.textBaseline = `top`, g.fillStyle = contorno;
      for (let [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [0, 2], [1, 2]]) g.fillText(texto, 2 + dx, 2 + dy);
      g.fillStyle = relleno, g.fillText(texto, 2, 2);
      // Crisp pixels: no half-transparent edges from the text drawing
      let d = g.getImageData(0, 0, w, 12);
      for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
      return g.putImageData(d, 0, 0), c
    };
  return logo = hacer(`#ffd84a`, `#1a2a5a`), logoBrillo = hacer(`#fff6c8`, `#3a5aa0`), logo
}

// abre: px the two halves are apart (it opens)
function pokebola(g, cx, cy, r, giro, abre = 0) {
  if (r < 1) return;
  let cs = Math.cos(giro),
    sn = Math.sin(giro),
    banda = Math.max(1, r * .14),
    boton = r * .3;
  for (let py = -r; py <= r; py++)
    for (let px = -r; px <= r; px++) {
      let d = Math.hypot(px, py);
      if (d > r) continue;
      let qy = -sn * px + cs * py,
        color = d > r - 1 ? `#1b1b28` : d < boton ? `#f4f4f4` : d < boton + Math.max(1, r * .12) ? `#1b1b28` : Math.abs(qy) <= banda ? `#1b1b28` : qy < 0 ? (px * cs + py * sn < -r * .35 && qy < -r * .45 ? `#ff8a7a` : `#e33b3b`) : `#eceef4`;
      R(g, Math.round(cx + px), Math.round(cy + py + (abre ? qy < 0 ? -abre : abre : 0)), 1, 1, color)
    }
}

var suave = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3,
  rebote = t => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = 1.70158;
    return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2
  };

var FUENTE = `8px "PokeRivals Start"`;

// A line of text for the display, outlined, with crisp pixels (null while the font is not there)
function rotulo(texto, relleno = `#8ff0ff`, contorno = `#0c1838`) {
  if (!texto || !document.fonts?.check?.(FUENTE)) return null;
  let [, m] = lienzo(1, 1);
  m.font = FUENTE;
  let w = Math.ceil(m.measureText(texto).width) + 4,
    [c, g] = lienzo(w, 12, !0);
  g.font = FUENTE, g.textBaseline = `top`, g.fillStyle = contorno;
  for (let [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [0, 2], [1, 2]]) g.fillText(texto, 2 + dx, 2 + dy);
  g.fillStyle = relleno, g.fillText(texto, 2, 2);
  let d = g.getImageData(0, 0, w, 12);
  for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
  return g.putImageData(d, 0, 0), c
}

// The text of the battle (its mode) in lines that fit the display, outlined; a word too long for a line is cut after
// its hyphens (MEGA- / CHARIZARD) and, if it still does not fit, it scrolls. relleno / contorno: its colours (light
// blue by default); maximo: how many lines at most (what does not fit joins the last one, which scrolls: no word is
// lost)
function armarCartel(texto, relleno, contorno, maximo = 4) {
  if (!texto || !document.fonts?.check?.(FUENTE)) return null;
  let [, m] = lienzo(1, 1),
    medir = t => (m.font = FUENTE, Math.ceil(m.measureText(t).width)),
    cabe = VISOR.ancho - 6,
    lineas = [];
  let palabras = String(texto).toUpperCase().split(/\s+/).filter(Boolean).flatMap(p => medir(p) <= cabe ? [p] : p.split(/(?<=-)/));
  for (let palabra of palabras) {
    let ultima = lineas[lineas.length - 1];
    ultima !== void 0 && medir(`${ultima} ${palabra}`) <= cabe ? lineas[lineas.length - 1] = `${ultima} ${palabra}` : lineas.push(palabra)
  }
  lineas.length > maximo && (lineas = [...lineas.slice(0, maximo - 1), lineas.slice(maximo - 1).join(` `)]);
  return lineas.map(l => rotulo(l, relleno, contorno))
}

// The background of the display: dark blue with scan lines
function fondoDelVisor(g) {
  let { x, y, ancho: w, alto: h } = VISOR;
  for (let i = 0; i < h; i++) R(g, x, y + i, w, 1, i % 3 === 0 ? `#0c1838` : i < h / 2 ? `#10224c` : `#14306a`)
}

// The mode of the battle, line by line as if typed; a line wider than the display runs across it from right to
// left, whole, when its turn comes. Then the lines that stay slide out (s: seconds since it started)
var LETRAS = 18,
  CORRE = 75;

function inicioDeLinea(lineas, i) {
  return lineas.slice(0, i).reduce((a, c) => a + Math.ceil(c.width / 8), 0) / LETRAS
}

// How long the mode stays: typed and read, or until the last running line has gone out on the left
function duracionDelCartel(lineas) {
  let w = VISOR.ancho,
    fin = inicioDeLinea(lineas, lineas.length) + 1.6;
  lineas.forEach((l, i) => l.width > w - 2 && (fin = Math.max(fin, inicioDeLinea(lineas, i) + (l.width + w) / CORRE + .2)));
  return fin + .5
}

function mostrarCartel(g, lineas, s, dura) {
  let { x, y, ancho: w, alto: h } = VISOR,
    alto = lineas.length * 10,
    letras = Math.floor(s * LETRAS),
    fuera = s > dura - .5 ? suave((s - dura + .5) / .5) * (w + 10) : 0;
  lineas.forEach((l, i) => {
    let ly = Math.round(y + (h - alto) / 2 + i * 10 - 1),
      desde = inicioDeLinea(lineas, i);
    if (l.width > w - 2) return s > desde && g.drawImage(l, Math.round(x + w - (s - desde) * CORRE), ly);
    // Typed: the letters before this line, then this one's, a letter about every 8 px
    let lx = Math.round(x + (w - l.width) / 2),
      ver = Math.max(0, Math.min(l.width, (letras - Math.round(desde * LETRAS)) * 8));
    ver > 0 && g.drawImage(l, 0, 0, ver, l.height, lx - fuera, ly, ver, l.height)
  })
}

// With a mode: the time it takes at the start of the advert (a moment for the flash, then typed and read)
function extraDelCartel(cartel) {
  let lineas = cartel ? cartel.lineas ??= armarCartel(cartel.texto) : null;
  return lineas ? .4 + (cartel.dura ??= duracionDelCartel(lineas)) : 0
}

// The field live, after the advert: the Pokémon of each side as it is right now (its own frame), mine on the left and the
// other on the right, with a diagonal line between them. quienes: [mine, others], each a list of { cuadro, pies, altura }:
// frame, from its middle to the feet and height over the floor. All at their own size. Several on a side take turns
var EN_VIVO = 6,
  SESGO = 9;

function enVivo(g, s, quienes) {
  let { x, y, ancho: w, alto: h } = VISOR,
    medio = x + w / 2,
    entra = Math.round((1 - suave(s / .35) + (s > EN_VIVO - .35 ? suave((s - EN_VIVO + .35) / .35) : 0)) * (w / 2 + SESGO));
  quienes.forEach((lista, i) => {
    let signo = i ? 1 : -1,
      corre = signo * entra,
      borde = i ? x + w + SESGO : x - SESGO,
      p = lista.length ? lista[Math.floor(s / EN_VIVO * lista.length) % lista.length] : null;
    g.save(), g.beginPath(), g.moveTo(medio + SESGO + corre, y), g.lineTo(medio - SESGO + corre, y + h), g.lineTo(borde + corre, y + h), g.lineTo(borde + corre, y), g.closePath(), g.clip();
    for (let k = 0; k < h; k++) R(g, x, y + k, w, 1, i ? k % 3 ? `#5a1d3c` : `#4a1732` : k % 3 ? `#175068` : `#124256`);
    let suelo = y + h - 7;
    R(g, x, suelo - 3, w, h, i ? `#7c2c50` : `#226c86`);
    if (p) try {
      let f = p.cuadro.frame,
        cx = medio + signo * (w / 4 + 1) + corre,
        sube = Math.min(12, Math.round(p.altura / 2));
      R(g, Math.round(cx - 9), suelo - 1, 18, 3, `rgba(0,0,0,.35)`);
      g.drawImage(p.cuadro.source.resource, f.x, f.y, f.width, f.height, Math.round(cx - f.width / 2), Math.round(suelo - sube - f.height / 2 - p.pies), f.width, f.height)
    } catch {}
    g.restore()
  });
  // The line, in px (no smooth edges)
  for (let k = 0; k < h; k++) {
    let lx = Math.round(medio + SESGO - k / (h - 1) * SESGO * 2);
    entra < 2 && (R(g, lx - 2, y + k, 4, 1, `#1a2a5a`), R(g, lx - 1, y + k, 2, 1, `#ffd84a`))
  }
}

// The advert of the big screen in a loop: the mode of the battle typed (a line too wide runs across), then a
// pokéball comes in spinning and wobbles, the logo comes in over it with a zoom and a shine, sparkles, everything
// slides out and a flash starts it again
function anuncio(g, t, cartel, campo) {
  let { x, y, ancho: w, alto: h } = VISOR,
    extra = extraDelCartel(cartel),
    r = t % (extra + 8 + (campo ? EN_VIVO : 0));
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), fondoDelVisor(g);
  // Flash at the start of each loop
  let destello = a => R(g, x, y, w, h, `rgba(235,245,255,${a})`);
  if (r < extra) {
    r > .4 && mostrarCartel(g, cartel.lineas, r - .4, extra - .4);
    r < .15 && destello((1 - r / .15) * .6);
    return g.restore()
  }
  if (r >= extra + 8) return enVivo(g, r - extra - 8, campo()), g.restore();
  let s = r - extra,
    fuera = s > 6.5 ? suave((s - 6.5) / .8) * (w + 20) : 0,
    // The pokéball: in spinning with a bounce, then it wobbles less and less
    e = s < 1.4 ? rebote(s / 1.4) : 1,
    radio = Math.max(0, Math.round(13 * e)),
    giro = s < 1.4 ? (1 - e) * -Math.PI * 2 : Math.sin((s - 1.4) * 5) * .35 * Math.max(0, 1 - (s - 1.4) / 2.5),
    cx = x + w / 2 + fuera,
    cy = y + 27;
  pokebola(g, cx, cy, radio, giro);
  // The logo over it, at the top: in with a zoom, then a shine runs over it once
  let L = logo ?? armarLogo();
  if (L && s > 1.2) {
    let escala = Math.max(.05, s < 2.2 ? rebote((s - 1.2) / 1) : 1),
      lw = Math.round(L.width * escala),
      lh = Math.round(L.height * escala),
      lx = Math.round(x + (w - lw) / 2 + fuera),
      ly = Math.round(y + 1 + (L.height - lh) / 2);
    g.drawImage(L, lx, ly, lw, lh);
    if (s > 2.4 && s < 3.2 && logoBrillo) {
      let bx = Math.floor((s - 2.4) / .8 * (L.width + 8)) - 4;
      for (let k = 0; k < 4; k++) {
        let sx = bx + k;
        sx >= 0 && sx < L.width && g.drawImage(logoBrillo, sx, 0, 1, L.height, lx + sx, ly, 1, L.height)
      }
    }
  }
  // Sparkles around the pokéball while it waits
  if (s > 2.6 && s < 6.5)
    for (let k = 0; k < 4; k++) {
      let f = (s * 1.3 + k * .27) % 1,
        a = k * 1.7 + Math.floor(s * 1.3 + k * .27) * 2.3,
        px = Math.round(cx + Math.cos(a) * 26),
        py = Math.round(cy + Math.sin(a) * 9),
        l = f < .5 ? Math.round(f * 6) : Math.round((1 - f) * 6);
      l > 0 && (R(g, px - l + 1, py, l * 2 - 1, 1, `#fff6c8`), R(g, px, py - l + 1, 1, l * 2 - 1, `#fff6c8`))
    }
  // Flash before the next loop (and at the start of one without a mode)
  s > 7.4 && destello((1 - (s - 7.4) / .6) * .9);
  !extra && s < .15 && destello((1 - s / .15) * .6);
  g.restore()
}

// ---- what happens in the battle, on the big screen ----

// How long each part lasts (s): the flash, the fainted one's name, how many its side has left, the score and the
// start; how fast a running line goes (px/s)
var AVISO = { flash: .35, ko: 2.4, quedan: 1.8, marcador: 2.2, comienza: 1.8, pokebola: 2.9, sale: .25, corre: 95 };

// A text of the screen (stadiumScreen.<clave>) with its values in {0}, {1}
function textoDeAviso(clave, ...valores) {
  let t = window.PR_IDIOMA?.t(`stadiumScreen.${clave}`);
  return !t || t.startsWith(`{{`) ? null : valores.reduce((a, v, i) => a.replace(`{${i}}`, v), t)
}

// The parts of a message: big text (yellow, twice the size), the KO with the name under it, small text in lines,
// and a line that runs across under them (paso.corre: a super effective hit)
function grande(texto) {
  return { img: rotulo(String(texto ?? ``).toUpperCase(), `#ffd84a`, `#1a2a5a`) }
}

// A part with a line that runs across once, whole, from right to left: as long as it takes
function conLineaQueCorre(paso, texto) {
  let l = rotulo(String(texto ?? ``).toUpperCase());
  return l ? { ...paso, corre: l, dura: .3 + (l.width + VISOR.ancho) / AVISO.corre + .1 } : paso
}

// One part, s seconds after it started: it pops in, stays and slides out to the left
function pintarAviso(g, paso, s) {
  let { x, y, ancho: w, alto: h } = VISOR;
  if (paso.tipo === `flash`) return R(g, x, y, w, h, `rgba(255,255,255,${s < .1 ? 1 : 1 - (s - .1) / (paso.dura - .1)})`);
  // The pokéball alone (the start): it comes from the back spinning until it fills the display, wobbles, opens with
  // light coming out of it and everything goes white
  if (paso.tipo === `pokebola`) {
    let cx = x + w / 2,
      cy = y + h / 2,
      grande = Math.floor(h / 2) - 1,
      e = suave(s / 1.2),
      giro = s < 1.2 ? (1 - e) * -Math.PI * 3 : s < 1.8 ? Math.sin((s - 1.2) * 14) * .25 * (1 - (s - 1.2) / .6) : 0,
      abre = s > 1.8 ? suave((s - 1.8) / .5) * 9 : 0;
    // After the white peak only the white, fading out
    if (s > 2.45) return R(g, x, y, w, h, `rgba(255,255,255,${Math.max(0, 1 - (s - 2.45) / (paso.dura - 2.45))})`);
    if (abre) {
      let luz = g.createRadialGradient(cx, cy, 1, cx, cy, 8 + abre * 6);
      luz.addColorStop(0, `rgba(255,255,235,1)`), luz.addColorStop(.5, `rgba(255,240,170,${.4 + abre / 20})`), luz.addColorStop(1, `rgba(255,240,170,0)`);
      g.fillStyle = luz, g.fillRect(x, y, w, h)
    }
    pokebola(g, cx, cy, Math.round(2 + (grande - 2) * e), giro, Math.round(abre));
    abre && R(g, x, Math.round(cy - abre), w, Math.round(abre * 2), `rgba(255,255,240,${Math.min(1, abre / 9)})`);
    s > 2.3 && R(g, x, y, w, h, `rgba(255,255,255,${(s - 2.3) / .15})`);
    return
  }
  let entra = rebote(Math.min(1, s / .3)),
    fuera = s > paso.dura - AVISO.sale ? suave((s - paso.dura + AVISO.sale) / AVISO.sale) * (w + 10) : 0,
    lineas = paso.lineas ?? [],
    img = paso.img,
    // Twice as big when it fits (its 2 px of margin at each side may go; otherwise only twice as tall); a KO with
    // a name of two lines stays small
    ancho = img ? img.width * 2 <= w + 4 && lineas.length < 2 ? 2 : 1 : 0,
    alto = img ? lineas.length < 2 ? 2 : 1 : 0,
    total = (img ? img.height * alto : 0) + lineas.length * 10 + (paso.corre ? 10 : 0),
    py = Math.round(y + (h - total) / 2);
  if (img) {
    let iw = Math.max(1, Math.round(img.width * ancho * entra)),
      ih = Math.max(1, Math.round(img.height * alto * entra));
    g.drawImage(img, Math.round(x + (w - iw) / 2 - fuera), Math.round(py + (img.height * alto - ih) / 2), iw, ih), py += img.height * alto
  }
  // A line wider than the display pans from its start to its end while the part lasts, so it can be read whole
  for (let l of lineas) {
    if (l && s > .2) {
      let sobra = l.width - w,
        lx = sobra > 0 ? x - sobra * suave(Math.min(1, Math.max(0, (s - .6) / Math.max(.5, (isFinite(paso.dura) ? paso.dura : 4) - 1.2)))) : x + (w - l.width) / 2;
      g.drawImage(l, Math.round(lx - fuera), py)
    }
    py += 10
  }
  paso.corre && s > .3 && g.drawImage(paso.corre, Math.round(x + w - (s - .3) * AVISO.corre), py)
}

function pintarAvisos(g, e, s) {
  let { x, y, ancho: w, alto: h } = VISOR;
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), fondoDelVisor(g);
  for (let paso of e.pasos) {
    if (s < paso.dura) {
      pintarAviso(g, paso, s);
      break
    }
    s -= paso.dura
  }
  g.restore()
}

// The lamps of the towers; lit, a soft halo of light around each panel that breathes a little (each tower at its
// own pace). Off (or by day): dark lamps and nothing else. The halo grows with the night (lucesDeNoche); desfase:
// hours from the real time to the battle's (horaActual)
function lamparas(g, t, apagadas, desfase = 0) {
  let noche = apagadas ? 0 : lucesDeNoche(horaActual(desfase));
  apagadas = noche <= 0;
  TORRES.forEach((tx, i) => {
    if (!apagadas) {
      let vive = .5 + .3 * Math.sin(t * .9 + i * 2.1) + .2 * Math.sin(t * 2.3 + i * 4.7),
        radio = 30 + 16 * Math.min(1, noche) + 8 * Math.max(0, noche - 1) + 8 * vive,
        luz = g.createRadialGradient(tx, 12, 4, tx, 12, radio);
      luz.addColorStop(0, `rgba(210,230,255,${Math.min(.85, (.34 + .1 * vive) * noche)})`), luz.addColorStop(.45, `rgba(190,215,255,${Math.min(.4, (.14 + .05 * vive) * noche)})`), luz.addColorStop(1, `rgba(180,205,255,0)`);
      g.fillStyle = luz, g.fillRect(tx - radio, 12 - radio, radio * 2, Math.min(radio * 2, CAPAS.luces.alto - 12 + radio))
    }
    for (let f = 0; f < 3; f++)
      for (let k = 0; k < 5; k++) {
        let lx = tx - 16 + k * 7,
          ly = 4 + f * 6;
        R(g, lx, ly, 5, 4, apagadas ? `#2b3656` : `#c9dcf5`), R(g, lx + 1, ly + 1, 3, 2, apagadas ? `#3a4668` : `#f4faff`)
      }
  })
}

var quietas = null;

// The lights layer, alive: pintar(t) (seconds) repaints the lamps and the screen over the still parts.
// opciones.pantalla false: the screen stays off (backgrounds of the menus, the loading screen, the previews);
// opciones.cartel: the battle's mode, shown after the logo; opciones.apagadas: the lamps off (a still preview);
// opciones.desfase: hours from the real time to the battle's. In a battle, empezar and ko put its messages on the
// screen (arena.js pantallaDelEstadio)
export class LucesVivas {
  constructor(opciones = {}) {
    [this.canvas, this.g] = lienzo(CAPAS.luces.ancho, CAPAS.luces.alto + CAPAS.luces.halo), this.origen = 0, this.aviso = null, this.pantalla = opciones.pantalla !== !1, this.apagadas = !!opciones.apagadas, this.desfase = opciones.desfase ?? 0, this.cartel = opciones.cartel ? { texto: opciones.cartel } : null, this.ultimo = -1, this.pintar(0)
  }
  // Who is on the field, for its live view (arena.js pantallaDelEstadio); without it the advert has none
  campo = null;
  // Repaints at most 20 times a second; true when it changed
  pintar(t) {
    if (this.ultimo >= 0 && t - this.ultimo < .05) return !1;
    this.ultimo = t;
    let g = this.g;
    // The layer is drawn CAPAS.luces.halo rows down: the rows above hold only the glow
    return quietas ??= dibujarLucesQuietas(), g.clearRect(0, 0, this.canvas.width, this.canvas.height), g.save(), g.translate(0, CAPAS.luces.halo), g.drawImage(quietas, 0, 0), lamparas(g, t, this.apagadas, this.desfase), this.pantalla ? this.pintarPantalla(g, t) : (g.save(), fondoDelVisor(g), R(g, VISOR.x, VISOR.y, VISOR.ancho, VISOR.alto, `rgba(5,10,26,0.55)`), g.restore()), g.restore(), !0
  }
  // The advert runs from this.origen; a message of the battle (this.aviso) cuts it and takes the screen while it
  // lasts, and then the advert starts again
  pintarPantalla(g, t) {
    let e = this.aviso;
    if (e && t >= e.inicio && t < e.inicio + e.dura) return pintarAvisos(g, e, t - e.inicio);
    anuncio(g, Math.max(0, t - this.origen), this.cartel, this.campo)
  }
  // A message from now; prioridad: a later one with less does not cut it while it is on (a KO cuts everything)
  avisar(pasos, prioridad = 1) {
    let t = performance.now() / 1e3,
      e = this.aviso;
    if (e && t < e.inicio + e.dura && prioridad < e.prioridad) return;
    pasos = pasos.filter(p => p.tipo === `flash` || p.tipo === `pokebola` || p.img || p.corre || p.lineas?.some(Boolean));
    this.aviso = { pasos, inicio: t, prioridad, dura: pasos.reduce((a, p) => a + p.dura, 0) }, this.origen = t + this.aviso.dura, this.ultimo = -1
  }
  // The battle starts (mine, the other side: how many Pokémon each has): the pokéball, the start and the score, then
  // the advert
  empezar(mios, otros) {
    this.aviso = null, this.avisar([
      { tipo: `pokebola`, dura: AVISO.pokebola },
      { ...grande(textoDeAviso(`comienza`)), dura: AVISO.comienza },
      { ...grande(textoDeAviso(`marcador`, mios, otros)), dura: AVISO.marcador }
    ])
  }
  // A Pokémon fainted (its name; how many its side has left; the score from my side): a flash, the KO with its name,
  // how many are left (if any) and the score
  ko(nombre, quedan, mios, otros) {
    this.avisar([
      { tipo: `flash`, dura: AVISO.flash },
      { ...grande(textoDeAviso(`ko`)), lineas: armarCartel(nombre, void 0, void 0, 2), dura: AVISO.ko },
      ...quedan > 0 ? [{ lineas: armarCartel(textoDeAviso(quedan === 1 ? `queda` : `quedan`, quedan)), dura: AVISO.quedan }] : [],
      { ...grande(textoDeAviso(`marcador`, mios, otros)), dura: AVISO.marcador }
    ], 2)
  }
  // The last KO (its name; ganador: the winning side's name, n: how many trainers it has; none in a draw): the KO
  // with its name and, after a flash, the winner with WON! under it (THE BATTLE IS OVER when nobody won). That last
  // part stays (no advert after it) until the next battle starts
  fin(nombre, ganador) {
    if (this.aviso?.fin) return;
    // The winner's name takes the lines WON! leaves free on the display (4 in all)
    let gano = [];
    if (ganador?.texto) {
      let dijo = armarCartel(textoDeAviso(ganador.n > 1 ? `hanGanado` : `haGanado`)) ?? [];
      gano = [...armarCartel(ganador.texto, `#ffd84a`, `#1a2a5a`, Math.max(1, 4 - dijo.length)) ?? [], ...dijo]
    }
    let
      pasos = [
        { tipo: `flash`, dura: AVISO.flash },
        { ...grande(textoDeAviso(`ko`)), lineas: armarCartel(nombre, void 0, void 0, 2), dura: AVISO.ko },
        ...gano.length ? [{ tipo: `flash`, dura: AVISO.flash }, { lineas: gano, dura: 1 / 0 }] : [{ lineas: armarCartel(textoDeAviso(`terminado`)), dura: 1 / 0 }]
      ];
    this.avisar(pasos, 3), this.aviso.fin = !0
  }
  // A super effective hit (who landed it): a flash, its name and the news running under it. It does not cut another
  // message (the hits of a multi-hit move, a KO)
  superEficaz(nombre) {
    this.avisar([
      { tipo: `flash`, dura: AVISO.flash },
      conLineaQueCorre({ lineas: armarCartel(nombre, `#ffd84a`, `#1a2a5a`, 3), dura: AVISO.ko }, textoDeAviso(`superEficaz`))
    ], 0)
  }
}

// A still layer: canvas, cached by layer, audience, seed and colour of the seats (each arena's decorado.butacas;
// none: the stadium's blue)
var cache = new Map;

// vivo (battles): the stands without the raised arms, and the fans in canvas.prGente for PublicoVivo
// mitad: half width of the field (the joints of the step's face follow the plates beside it)
export function capaEstadio(nombre, publico = 1, semilla = 1, butacas, vivo = !1, mitad = 380) {
  publico = Math.max(0, Math.min(1, +publico || 0));
  butacas = /^#[0-9a-f]{6}$/i.test(butacas ?? ``) ? butacas : C.asiento;
  let clave = nombre in GRADAS ? `${nombre}:${Math.round(publico * 100)}:${semilla}:${butacas}:${vivo}` : nombre === `muro` ? `muro:${mitad}` : nombre,
    c = cache.get(clave);
  if (c) return c;
  let gente = vivo ? [] : null;
  c = nombre in GRADAS ? dibujarGrada(nombre, publico, semilla + (nombre === `gradasAltas` ? 7 : 0), butacas, gente) : nombre === `muro` ? dibujarMuro(mitad) : nombre === `franja` ? dibujarFranja() : nombre === `primerPlano` ? dibujarPrimerPlano() : null;
  if (!c) return null;
  gente && (c.prGente = gente);
  // Only a few crowds are kept (each screen asks for its own)
  if (cache.size > 24) cache.delete(cache.keys().next().value);
  return cache.set(clave, c), c
}

// Data URL of a still layer, for the screens' background (img)
var urls = new Map;

export function urlCapa(nombre, publico = 1, semilla = 1, butacas) {
  let c = capaEstadio(nombre, publico, semilla, butacas),
    u = urls.get(c);
  return u || (u = c.toDataURL(), urls.set(c, u), urls.size > 24 && urls.delete(urls.keys().next().value)), u
}

// The text of the big screen for a kind of battle (stadiumScreen.<clave>); a network battle, its two sides
export function textoDelCartel(clave, red) {
  let t = clave ? window.PR_IDIOMA?.t(`stadiumScreen.${clave}`) : null;
  if (!t || t.startsWith(`{{`)) return null;
  if (clave !== `red`) return t;
  let n = Array.isArray(red?.nombresLados) ? red.nombresLados : [];
  return n.length < 2 ? null : t.replace(`{0}`, n[0]).replace(`{1}`, n[1])
}

// ---- the audience, alive (battles only) ----

// Photo flashes: a moment of the crowd (s), how long a flash lasts (s), fans for one flash a second
var FOTOS = { momento: .5, dura: .2, porFan: 80 };

// A clear layer over a stand: the raised arms sway to the sides, the big fans look around and blink, and now and
// then someone takes a photo with a flash. Same night over it as over the stand. pintar(t) (seconds) at most 12
// times a second; true when it changed
export class PublicoVivo {
  constructor(nombre, gente) {
    let { ancho, alto } = CAPAS[nombre],
      p = GRADAS[nombre];
    [this.canvas, this.g] = lienzo(ancho, alto), this.gente = gente ?? [], this.grande = p.grande, this.noche = p.arriba + p.filas * p.fila, this.ultimo = -1
  }
  pintar(t) {
    if (this.ultimo >= 0 && t - this.ultimo < 1 / 12) return !1;
    this.ultimo = t;
    let g = this.g,
      gente = this.gente;
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let f of gente) {
      let { x, pie, grande, piel, ropa, sombra, brazos, fase } = f;
      // Arms up: lean to one side and back, each at its own pace
      brazos && brazosArriba(g, x, pie, grande, ropa, sombra, piel, Math.round(Math.sin(t * (1.6 + fase % 5 * .2) + fase)));
      if (!grande) continue;
      // Eyes: they look left, ahead or right for a few seconds, and blink
      let ciclo = (t + fase * .37) % 5.3,
        mira = [-1, 0, 1, 0][Math.floor((t + fase) / 3.1) % 4],
        parpadea = ciclo < .14;
      if (!mira && !parpadea) continue;
      R(g, x + 2, pie - 7, 3, 1, piel);
      parpadea || (R(g, x + 2 + mira, pie - 7, 1, 1, C.ojos), R(g, x + 4 + mira, pie - 7, 1, 1, C.ojos))
    }
    // The night over the stand, only on what was drawn
    g.globalCompositeOperation = `source-atop`, R(g, 0, 0, this.canvas.width, this.noche, `rgba(12,20,52,${this.grande ? .2 : .3})`), g.globalCompositeOperation = `source-over`;
    // Photos: in each moment of half a second some fans (always the same ones for that moment) light a quick flash,
    // each at its own time in it; about one a second for every 80 fans
    if (gente.length) {
      let momento = Math.floor(t / FOTOS.momento),
        azar = azarConSemilla(momento * 7919 + gente.length),
        cuantos = gente.length * FOTOS.momento / FOTOS.porFan,
        n = Math.floor(cuantos) + (azar() < cuantos % 1 ? 1 : 0),
        dentro = t - momento * FOTOS.momento;
      for (let k = 0; k < n; k++) {
        let q = gente[Math.floor(azar() * gente.length)],
          f = (dentro - azar() * (FOTOS.momento - FOTOS.dura)) / FOTOS.dura;
        if (f < 0 || f >= 1) continue;
        let l = Math.max(1, Math.round(Math.sin(f * Math.PI) * (q.grande ? 4 : 3))),
          cx = q.x + (q.grande ? 3 : 2),
          cy = q.pie - (q.grande ? 6 : 4);
        R(g, cx - l, cy, l * 2 + 1, 1, `rgba(255,255,255,0.85)`), R(g, cx, cy - l, 1, l * 2 + 1, `rgba(255,255,255,0.85)`), R(g, cx - 1, cy - 1, 3, 3, `#ffffff`)
      }
    }
    return !0
  }
}

// ---- the sky, by the real time of day ----

// Key moments of the day (hour, then top, middle and horizon colours); between two of them the colours blend.
// Midnight is the night of the stadium; the dawn is cool (lilac, pink, a pale yellow), blue at midday, the sunset
// warm (orange, red, purple)
var CIELO = [
  [0, `#080d24`, `#0e1634`, `#16204a`],
  [4.5, `#080d24`, `#0e1634`, `#16204a`],
  [5.5, `#101a44`, `#28306a`, `#4a4a86`],
  [6.5, `#283c7e`, `#8e7cb4`, `#f0b6b0`],
  [7.5, `#3a6ab6`, `#9cbade`, `#f2e4b8`],
  [9, `#3b78c8`, `#6aa2dc`, `#a6cdec`],
  [13, `#3580dc`, `#68aeea`, `#b0dcf6`],
  [17, `#3670c0`, `#6aa0d6`, `#bad4e6`],
  [18.5, `#30489a`, `#b07a86`, `#f6a04a`],
  [19.5, `#2a2064`, `#a83a58`, `#e8502c`],
  [20.5, `#141446`, `#3e2460`, `#7a3456`],
  [21.5, `#0a1030`, `#121a40`, `#1c2652`],
  [24, `#080d24`, `#0e1634`, `#16204a`]
];

var aRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
  aHex = c => `#${c.map(v => Math.round(v).toString(16).padStart(2, `0`)).join(``)}`,
  mezclar = (a, b, f) => aHex(aRgb(a).map((v, i) => v + (aRgb(b)[i] - v) * f));

// The hour now (with minutes, 0..24), moved desfase hours (a battle at the hour it was played: desfaseDe), or the
// one set in window.__PR_ESTADIO.hora to try the stadium at another time
export function horaActual(desfase = 0) {
  let h = window.__PR_ESTADIO?.hora;
  if (typeof h == `number`) return h;
  let d = new Date();
  return ((d.getHours() + d.getMinutes() / 60 + desfase) % 24 + 24) % 24
}

// Hours from now to a battle's hour (its start's hora: the host's in a network battle, the recorded one in a
// replay); none: 0, the real time
export function desfaseDe(hora) {
  return typeof hora == `number` && isFinite(hora) ? hora - horaActual() : 0
}

// How lit the towers' lamps are (0: off): off by day, they light up at sunset, shine more at dusk and most at
// midnight, and go off after the dawn. Key moments (hour, light); between two of them the light blends
var LUCES = [[0, 1.55], [3, 1.35], [5.5, 1], [6.5, .8], [8, 0], [17.5, 0], [19.5, 1], [20.5, 1.35], [22, 1.35], [24, 1.55]];

function lucesDeNoche(h = horaActual()) {
  let k = LUCES.findIndex(c => c[0] > h),
    [a, b] = [LUCES[k - 1], LUCES[k]];
  return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0])
}

// The colours of the sky now, from the top down: n bands (pixel steps, not a smooth gradient)
export function cieloAhora(n = 8, h = horaActual()) {
  let k = CIELO.findIndex(c => c[0] > h),
    [a, b] = [CIELO[k - 1], CIELO[k]],
    f = (h - a[0]) / (b[0] - a[0]),
    tres = [1, 2, 3].map(i => mezclar(a[i], b[i], f));
  return Array.from({ length: n }, (_, i) => {
    let t = i / (n - 1) * 2;
    return t <= 1 ? mezclar(tres[0], tres[1], t) : mezclar(tres[1], tres[2], t - 1)
  })
}

// The same as a CSS background: the bands over the lights layer (alto px), then the last colour down; hora: another
// time of day (0..24; none: now). The bands start --sky-offset lower (a screen's stadium past the game area), the first
// colour above them
export function cieloCss(alto, hora) {
  let c = cieloAhora(8, hora ?? horaActual()),
    paso = alto / c.length;
  return `linear-gradient(to bottom, ${c.map((x, i) => `${x} calc(${(i * paso).toFixed(1)}px + var(--sky-offset, 0px)) calc(${((i + 1) * paso).toFixed(1)}px + var(--sky-offset, 0px))`).join(`, `)}, ${c[c.length - 1]} calc(${alto}px + var(--sky-offset, 0px)))`
}

// For the classic scripts (arena-background.js)
window.__PR_ESTADIO = { urlCapa, LucesVivas, CAPAS, cieloAhora, cieloCss, hora: null };
