// Canvas size and scene zoom
import { J as Ce, K as we, B as ye } from "/js/game/hud-stages.js";
import { _o as g } from "/js/rules/regions.js";

function Cr(e, t, n) {
  e.scale.set(t), t === 1 ? e.position.set(0, 0) : e.position.set(Math.round(g.width / 2 - n.x * t), Math.round(g.height / 2 - n.y * t))
}

function wr(e) {
  let t = window.devicePixelRatio || 1,
    n = ye();
  return Ce(we(), n), e.renderer.resize(g.width, g.height, n.fisica), e.canvas.style.width = `${Math.round(g.width*n.css*t)/t}px`, e.canvas.style.height = `${Math.round(g.height*n.css*t)/t}px`, e.canvas.style.imageRendering = n.entera ? `pixelated` : `auto`, n.css
}

export { Cr, wr };
