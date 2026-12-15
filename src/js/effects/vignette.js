import { w as e } from "/js/engine/canvas-pool.js";

var t = null;

function n() {
  if (t) return t;
  let n = document.createElement(`canvas`);
  n.width = 256, n.height = 144;
  let r = n.getContext(`2d`);
  if (!r) throw Error(window.PR_CONSOLA.texto(`sinContextoVineta`));
  let i = r.createRadialGradient(128, 72, 46.08, 128, 72, 158.72);
  return i.addColorStop(0, `rgba(255,255,255,0)`), i.addColorStop(.55, `rgba(255,255,255,0.35)`), i.addColorStop(1, `rgba(255,255,255,1)`), r.fillStyle = i, r.fillRect(0, 0, 256, 144), t = e.from(n), t.source.scaleMode = `linear`, t
}
export {
  n as t
};