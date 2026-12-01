import { d as e } from "./iceShapes-DgermMYV.js";
var t = {
  punta: 3.2,
  cola: 1.6,
  escorzoMin: .5
};

function n(n) {
  let r = () => (n() - .5) * .18,
    i = [{
      x: t.punta,
      y: r() * .5
    }, {
      x: 1.1 + r(),
      y: -.82 + r()
    }, {
      x: -.3 + r(),
      y: -1
    }, {
      x: -t.cola * .8 + r(),
      y: -.55 + r()
    }, {
      x: -t.cola,
      y: r()
    }, {
      x: -t.cola * .75 + r(),
      y: .6 + r()
    }, {
      x: -.1 + r(),
      y: 1
    }, {
      x: 1.3 + r(),
      y: .7 + r()
    }];
  return e(i)
}

function r(e, n) {
  let r = Math.min(1, Math.max(t.escorzoMin, Number.isFinite(n) ? n : 1));
  return e.map(e => ({
    x: e.x * r,
    y: e.y
  }))
}

function i(e, t, n, r) {
  return !(n > 0) || !(r > 0) ? 1 : Math.min(1, Math.hypot(e, t) / (n * r))
}
export {
  i as n, n as r, r as t
};