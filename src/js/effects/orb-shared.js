import {
  ja as e
} from "/js/rules/regions.js";
import {
  n as t
} from "/js/game/shader-mesh.js";
var n = class extends t {
  draw(e) {
    let t = e.power > .002 && e.radius > 0;
    this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius), this.setBack(e.backX, e.backY), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uGather = e.gather, this.u.uTrail = e.trail)
  }
};

function r(t, n, r) {
  let i = e(n.x, n.z, t);
  return {
    x: i.sx,
    y: i.sy - r * i.scale,
    scale: i.scale
  }
}

function i(e, t) {
  let n = t > 0 ? Math.min(1, e / t) : 1;
  return n * n * (3 - 2 * n)
}

function a(t, n, r) {
  let i = e(n.x - r, n.z, t),
    a = e(n.x + r, n.z, t);
  return Math.abs(a.sx - i.sx) / 2
}
export {
  a as i, i as n, r, n as t
};
