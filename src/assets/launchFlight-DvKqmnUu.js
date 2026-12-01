import {
  o as e,
  t
} from "curvas-BnplgdOw.js";
import {
  t as n
} from "textures-wxjVGPkd.js";
var r = 13482908;

function i(n) {
  if (n.hecho) return;
  let r = n.actor;
  if (n.enElAire) r.setSquash(.86, 1.14);
  else {
    let i = e(t((n.tiempo - n.l.vuelo) / Math.max(.05, n.l.tumbado)));
    r.setSquash(.7 + .3 * i, 1.25 - .25 * i)
  }
  r.reproject()
}

function a(e) {
  e.isRetired || (e.setSquash(1), e.reproject())
}

function o(e, t, i) {
  t.reproject();
  let a = t.depthScale,
    o = {
      x: t.container.x,
      y: t.container.y
    },
    s = n();
  e.fx.smoke.burst(12, () => {
    let e = Math.random() * Math.PI * 2,
      t = (40 + Math.random() * 80) * a;
    return {
      texture: s.puff,
      x: o.x,
      y: o.y - 2 * a,
      vx: Math.cos(e) * t,
      vy: Math.sin(e) * t * .35 - 10 * a,
      drag: 3,
      life: .5 + Math.random() * .25,
      scaleFrom: .18 * a,
      scaleTo: .45 * a,
      alphaFrom: .55,
      alphaTo: 0,
      tint: r
    }
  }), e.fx.shake(i ? 10 : 5, i ? .26 : .16)
}
export {
  a as n, i as r, o as t
};
