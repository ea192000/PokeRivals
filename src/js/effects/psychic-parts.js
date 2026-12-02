import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  s as t
} from "/js/engine/filter.js";
var n = 96,
  r = 54,
  i = null;

function a() {
  if (i) return i;
  let t = document.createElement(`canvas`);
  t.width = n, t.height = r;
  let a = t.getContext(`2d`);
  if (a) {
    let e = a.createImageData(n, r);
    for (let t = 0; t < r; t++)
      for (let i = 0; i < n; i++) {
        let a = (i + .5) / n * 2 - 1,
          o = (t + .5) / r * 2 - 1,
          s = Math.hypot(a, o) / Math.SQRT2,
          c = Math.min(1, Math.max(0, (s - .42) / .58)) ** 1.6,
          l = (t * n + i) * 4;
        e.data[l] = 255, e.data[l + 1] = 255, e.data[l + 2] = 255, e.data[l + 3] = Math.round(c * 255)
      }
    a.putImageData(e, 0, 0)
  }
  return i = e.from(t), i
}
var o = class {
  copies;
  constructor(n, r) {
    this.copies = [new t(e.EMPTY), new t(e.EMPTY)], this.copies.forEach((e, t) => {
      e.anchor.set(.5), e.blendMode = `add`, e.tint = r[t] ?? 16777215, e.visible = !1, n.addChild(e)
    })
  }
  draw(e, t, n, r, i, a, o) {
    this.copies.forEach((s, c) => {
      let l = c === 0 ? 1 : -1;
      s.texture = e, s.position.set(t + a.x * l, n + a.y * l), s.scale.set(r, i), s.alpha = o, s.visible = o > .002
    })
  }
  hide() {
    for (let e of this.copies) e.visible = !1
  }
  destroy() {
    for (let e of this.copies) e.destroy()
  }
};
export {
  a as n, o as t
};
