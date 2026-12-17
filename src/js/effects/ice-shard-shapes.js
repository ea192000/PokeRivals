import "/js/game/ice-shapes.js";
var t = {
  punta: 3.2,
  cola: 1.6,
  escorzoMin: .5
};


function r(e, n) {
  let r = Math.min(1, Math.max(t.escorzoMin, Number.isFinite(n) ? n : 1));
  return e.map(e => ({
    x: e.x * r,
    y: e.y
  }))
}

export {
  r as t
};