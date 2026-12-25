// SHADOWS made of dots, like the floors' pixel art: solid in the middle and every other dot in the two (or more) around
// it. The login's and the HALL OF FAME's photo (a canvas of its own: index.js dottedShadow) and the fighters' and
// trainers' in the fights (a texture per size, drawn once and shared by all of them)
import { w as Texture } from "/js/engine/canvas-pool.js";

var textures = new Map;

// An ellipse of w × h dots on a canvas; its solid part, of solidW × solidH
function dottedEllipse(w, h, solidW, solidH, color) {
  let c = document.createElement(`canvas`);
  c.width = w, c.height = h;
  let g = c.getContext(`2d`);
  g.fillStyle = color;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let a = 2 * x + 1 - w,
        b = 2 * y + 1 - h;
      (Math.hypot(a / solidW, b / solidH) <= 1 || Math.hypot(a / w, b / h) <= 1 && (x + y) % 2) && g.fillRect(x, y, 1, 1)
    }
  return c
}

// The shadow of a sprite, w × h of its own px, in the login's tone (index.css .escena .sombra). Even sizes: centered on
// the feet, its dots fall on the sprite's px
function shadowTexture(w, h) {
  w = Math.max(1, Math.round(w / 2)) * 2, h = Math.max(1, Math.round(h / 2)) * 2;
  let k = w * 1e3 + h,
    t = textures.get(k);
  return t || (t = Texture.from(dottedEllipse(w + 2, h + 2, Math.max(2, w - 2), Math.max(2, h - 2), `rgba(11, 13, 18, .22)`)), t.source.scaleMode = `nearest`, textures.set(k, t)), t
}

export { dottedEllipse, shadowTexture };
