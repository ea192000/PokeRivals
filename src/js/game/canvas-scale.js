// Canvas size and scene zoom
import { J as Ce, K as we, B as ye } from "/js/game/hud-stages.js";
import { _o as g } from "/js/rules/regions.js";
import { setVisualMargin, placeStageFilterArea } from "/js/game/visual-margin.js";

function Cr(e, t, n) {
  e.scale.set(t), t === 1 ? e.position.set(0, 0) : e.position.set(Math.round(g.width / 2 - n.x * t), Math.round(g.height / 2 - n.y * t))
}

// Visual margin: when the window is not 16:9 (maximized, full screen), the canvas grows by the black bars that are
// left and the whole drawing moves that much (stage), so the game stays on the same pixel and shows a bit more of the
// arena at the edges. Only visual: the game area is still 960x540 (HUD, mouse and touch use it). Pixel exact: none.
function visualMargin(n) {
  if (we() === `exacto`) return { x: 0, y: 0 };
  return {
    x: Math.max(0, Math.ceil((window.innerWidth / n.css - g.width) / 2)),
    y: Math.max(0, Math.ceil((window.innerHeight / n.css - g.height) / 2))
  };
}

function wr(e) {
  let t = window.devicePixelRatio || 1,
    n = ye();
  Ce(we(), n);
  let m = visualMargin(n);
  setVisualMargin(m);
  // On screen, in CSS px: hud-stages.js Pn and input-state.js take the game area out of the canvas with it
  e.canvas.__visualMargin = { x: m.x * n.css, y: m.y * n.css };
  return e.renderer.resize(g.width + 2 * m.x, g.height + 2 * m.y, n.fisica), e.stage.position.set(m.x, m.y), placeStageFilterArea(e), e.canvas.style.width = `${Math.round((g.width+2*m.x)*n.css*t)/t}px`, e.canvas.style.height = `${Math.round((g.height+2*m.y)*n.css*t)/t}px`, e.canvas.style.imageRendering = n.entera ? `pixelated` : `auto`, n.css
}

export { Cr, wr };
