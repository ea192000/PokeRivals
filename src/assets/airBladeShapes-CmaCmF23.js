import {
  ja as e
} from "regiones-Cx0SmwiM.js";
var t = {
  grosor: .5,
  centro: -.3
};

function n(e = t.grosor) {
  return Math.sqrt(1 + e * e / 4)
}

function r(e = t) {
  let r = n(e.grosor);
  return {
    x: e.centro - e.grosor / 2,
    y: Math.sqrt(r * r - e.grosor * e.grosor / 4)
  }
}
var i = {
  front: 1.3,
  side: 1.45,
  back: 3.4
};

function a(t, n, r, i, a = 0) {
  let o = e(t.x, t.z, i),
    s = e(t.x + n.x * r, t.z + n.z * r, i),
    c = s.sx - o.sx,
    l = s.sy - o.sy;
  Math.hypot(c, l) < 1e-6 && (c = r * o.scale, l = 0);
  let u = Math.hypot(c, l),
    d = r * o.scale,
    f = -l / u * d,
    p = c / u * d,
    m = Math.cos(a),
    h = Math.sin(a);
  return {
    fx: c,
    fy: l,
    ax: f * m + c / u * d * h,
    ay: p * m + l / u * d * h
  }
}

function o(e, t, n, r = 1, a = 1) {
  let o = i.front,
    s = i.side * r,
    c = i.back * a,
    l = (r, i) => [e + n.fx * r + n.ax * i, t + n.fy * r + n.ay * i];
  return {
    positions: new Float32Array([...l(-c, -s), ...l(o, -s), ...l(o, s), ...l(-c, s)]),
    uvs: new Float32Array([-c, -s, o, -s, o, s, -c, s])
  }
}

function s(e) {
  let t = Math.hypot(e.fx, e.fy) || 1;
  return {
    x: e.fx / t,
    y: e.fy / t
  }
}
export {
  r as a, a as i, t as n, s as o, o as r, i as t
};
