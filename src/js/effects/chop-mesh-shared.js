import "/js/game/curves.js";
import {
  _ as e
} from "/js/game/textures.js";
import {
  n as t
} from "/js/game/shader-mesh.js";
var n = {
  lean: .55,
  leanUntil: .75,
  raised: 93 * Math.PI / 180
};

function r(e, t, r) {
  let i = r < 0 ? -1 : 1,
    a = Math.min(1, Math.abs(e.x) / (n.leanUntil * t)),
    o = i * n.lean * t * (1 - a);
  return {
    u: {
      x: e.x,
      y: e.y
    },
    v: {
      x: o,
      y: -t
    }
  }
}

function i(e, t, n, r) {
  return {
    x: e.x + t.u.x * n + t.v.x * r,
    y: e.y + t.u.y * n + t.v.y * r
  }
}

function a(e, t, n) {
  return {
    x: e.x + t.v.x * n,
    y: e.y + t.v.y * n
  }
}

function o(e, t) {
  return {
    radio: Math.hypot(e, t),
    desde: n.raised,
    hasta: Math.atan2(-t, e)
  }
}

function s(e, t) {
  let n = Math.min(1, Math.max(0, t));
  return e.desde + (e.hasta - e.desde) * n * n * (1.6 - .6 * n)
}

function c(e, t, n) {
  return {
    uMin: -e.radio - n,
    uMax: e.radio * 1.45 + n,
    vMin: -t - n * 2.2,
    vMax: e.radio + n
  }
}

function l(e, t, n, r, a) {
  [
    [n.uMin, n.vMin],
    [n.uMax, n.vMin],
    [n.uMax, n.vMax],
    [n.uMin, n.vMax]
  ].forEach(([n, o], s) => {
    let c = i(e, t, n, o);
    r[s * 2] = c.x, r[s * 2 + 1] = c.y, a[s * 2] = n, a[s * 2 + 1] = o
  })
}

function u(e, t, n) {
  return {
    uR: {
      value: 1,
      type: `f32`
    },
    uH: {
      value: 1,
      type: `f32`
    },
    uL: {
      value: 1,
      type: `f32`
    },
    uW: {
      value: 1,
      type: `f32`
    },
    uPhi: {
      value: 0,
      type: `f32`
    },
    uFrom: {
      value: 1,
      type: `f32`
    },
    uTip: {
      value: new Float32Array(2),
      type: `vec2<f32>`
    },
    uBounds: {
      value: new Float32Array([-1, 1, -1, 1]),
      type: `vec4<f32>`
    },
    uPad: {
      value: t,
      type: `f32`
    },
    uTime: {
      value: 0,
      type: `f32`
    },
    uSeed: {
      value: e,
      type: `f32`
    },
    uAlpha: {
      value: 1,
      type: `f32`
    },
    ...n
  }
}
var d = class extends t {
  positions = new Float32Array(8);
  uvs = new Float32Array(8);
  constructor(t) {
    let n = new e({
      positions: new Float32Array(8),
      uvs: new Float32Array(8),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    });
    super(n, t)
  }
  writeFrame(e) {
    let t = this.bounds(e.arc, e.altura);
    l(e.pivot, e.axes, t, this.positions, this.uvs), this.geometry.getBuffer(`aPosition`).data.set(this.positions), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).data.set(this.uvs), this.geometry.getBuffer(`aUV`).update();
    let n = this.u;
    n.uR = e.arc.radio, n.uH = e.altura, n.uL = e.largo, n.uW = e.ancho, n.uPhi = e.angle, n.uFrom = e.arc.desde, n.uTip[0] = e.arc.radio * Math.cos(e.arc.hasta), n.uTip[1] = e.arc.radio * Math.sin(e.arc.hasta), n.uBounds[0] = t.uMin, n.uBounds[1] = t.uMax, n.uBounds[2] = t.vMin, n.uBounds[3] = t.vMax, n.uTime = e.time, n.uAlpha = e.alpha
  }
};

function f(e, t) {
  let n = (e.feetScreenPoint.y - e.spriteScreenCenter.y) / Math.max(.01, e.depthScale);
  return Math.min(t.shoulderMax, Math.max(t.shoulderMin, n * t.shoulder))
}
export {
  s as a, c, n as i, a as l, u as n, o, f as r, r as s, d as t, i as u
};
