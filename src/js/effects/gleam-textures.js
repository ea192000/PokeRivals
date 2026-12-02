import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  i as t
} from "/js/effects/gleam-shapes.js";
var n = null,
  r = 128;

function i() {
  if (n) return n;
  let i = document.createElement(`canvas`);
  i.width = r, i.height = r;
  let a = i.getContext(`2d`);
  if (!a) throw Error(`Sin contexto 2D para generar el destello de Brillo Mágico`);
  let o = a.createImageData(r, r);
  for (let e = 0; e < r; e++)
    for (let n = 0; n < r; n++) {
      let i = t((n + .5) / r * 2 - 1, (e + .5) / r * 2 - 1),
        a = (e * r + n) * 4;
      o.data[a] = 255, o.data[a + 1] = 255, o.data[a + 2] = 255, o.data[a + 3] = Math.round(i * 255)
    }
  return a.putImageData(o, 0, 0), n = e.from(i), n.source.scaleMode = `linear`, n
}
export {
  i as t
};
