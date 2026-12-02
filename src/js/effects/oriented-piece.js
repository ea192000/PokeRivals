import {
  ja as e
} from "/js/rules/regions.js";
import {
  i as t,
  n,
  r
} from "/js/game/shader-mesh.js";
import {
  r as i
} from "/js/effects/headbutt-shapes.js";
var a = class extends n {
  constructor(e, n, a, o = Math.random() * 50) {
    let s = {
      uTime: r(0),
      uSeed: r(o),
      uAlpha: r(1)
    };
    for (let [e, t] of Object.entries(a)) s[e] = r(t);
    super(t(i(0, 0, 1, 0, 1, 1, 1)), {
      fragment: e,
      name: n,
      uniforms: s
    })
  }
  get uni() {
    return this.u
  }
  dibujar(e, t, n) {
    let r = n > .002 && e.halfAlong > .5 && e.halfAcross > .5;
    if (this.mesh.visible = r, !r) return;
    let a = i(e.cx, e.cy, e.ax, e.ay, e.halfAlong, e.halfAcross, e.uv);
    this.geometry.positions = a.positions, this.geometry.uvs = a.uvs, this.u.uTime = t, this.u.uAlpha = n
  }
};

function o(t, n, r) {
  let i = e(t.x, t.z, r);
  return {
    x: i.sx,
    y: i.sy - n * i.scale,
    s: i.scale
  }
}

function s(e) {
  let t = Math.max(.001, e.depthScale);
  return Math.max(10, (e.feetScreenPoint.y - e.spriteScreenCenter.y) / t)
}

function c(e, t = .5) {
  let n = Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1;
  return t + (1 - t) * n
}
export {
  c as i, s as n, o as r, a as t
};
