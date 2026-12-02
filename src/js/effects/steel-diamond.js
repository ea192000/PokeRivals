import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
var t = {
    lit: 15988735,
    upper: 12832736,
    lower: 8688814,
    deep: 5661823,
    outline: 2436416,
    glint: 15660287
  },
  n = null;

function r() {
  return n ||= a(), n
}

function i(e) {
  return `#${e.toString(16).padStart(6,`0`)}`
}

function a() {
  let n = document.createElement(`canvas`);
  n.width = 64, n.height = 64;
  let r = n.getContext(`2d`);
  if (!r) throw Error(`Sin contexto 2D para generar el rombo de acero`);
  let a = [2.5599999999999987, 32],
    o = [61.44, 32],
    s = [32, 17.28],
    c = [32, 46.72],
    l = [32, 32],
    u = (e, t) => {
      r.beginPath(), e.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath(), r.fillStyle = i(t), r.fill()
    };
  u([a, s, l], t.lit), u([s, o, l], t.upper), u([a, c, l], t.lower), u([c, o, l], t.deep), r.beginPath(), r.moveTo(...a), r.lineTo(...s), r.lineTo(...o), r.lineTo(...c), r.closePath(), r.lineJoin = `miter`, r.lineWidth = 2.2, r.strokeStyle = i(t.outline), r.stroke(), r.beginPath(), r.moveTo(a[0] + 3, a[1] - .5), r.lineTo(s[0], s[1] + 2), r.lineWidth = 1.6, r.strokeStyle = `rgba(255,255,255,0.95)`, r.stroke();
  let d = e.from(n);
  return d.source.scaleMode = `linear`, d
}
export {
  r as n, t
};
