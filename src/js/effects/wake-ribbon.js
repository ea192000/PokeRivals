import {
  t as e
} from "/js/game/shader-mesh.js";
var t = {
  atras: .6,
  adelante: 2.2,
  lados: 1.6
};

function n(e, n, r, i, a) {
  let o = r - e,
    s = i - n,
    c = Math.hypot(o, s),
    l = c > 1e-6 ? o / c : 1,
    u = c > 1e-6 ? s / c : 0,
    d = -u,
    f = l,
    p = Math.max(.5, a),
    m = p * t.atras,
    h = p * t.adelante,
    g = p * t.lados,
    _ = Math.max(c, .001),
    v = -m / _,
    y = 1 + h / _,
    b = t.lados,
    x = (t, r) => [e + l * t + d * r, n + u * t + f * r];
  return {
    positions: new Float32Array([...x(-m, -g), ...x(c + h, -g), ...x(c + h, g), ...x(-m, g)]),
    uvs: new Float32Array([v, -b, y, -b, y, b, v, b])
  }
}
var r = class extends e {
  constructor(e, t, r) {
    super(n(0, 0, 1, 0, 1), e, t, `u`, r)
  }
  place(e) {
    let t = e.alpha > 0 && e.half > .5 && e.tail < 1;
    return this.mesh.visible = t, t ? (this.setQuad(n(e.tx, e.ty, e.hx, e.hy, e.half)), this.u.uTime = e.time, this.u.uAspect = Math.max(Math.hypot(e.hx - e.tx, e.hy - e.ty), .001) / e.half, this.u.uNose = e.nose, this.u.uTail = e.tail, this.u.uAlpha = e.alpha, !0) : !1
  }
};
export {
  r as t
};
