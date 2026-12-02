import {
  ja as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/curves.js";
import {
  a as n,
  n as r
} from "/js/effects/bug-buzz-shared.js";
var i = {
  ondas: [0, .075, .15, .225],
  fuerzas: [1, .78, .6, .44],
  apaga: .14,
  elevacion: .46,
  celdasAncho: 22,
  celdasAlto: 8,
  zumbidoHz: 26,
  vibra: .06
};

function a(e, a) {
  return i.ondas.map((o, s) => {
    let c = e - o;
    if (!(c > 0)) return {
      radio: -1,
      fuerza: 0
    };
    let l = c - r.expansion,
      u = (i.fuerzas[s] ?? 0) * (l <= 0 ? 1 : 1 - t(l / i.apaga));
    return u <= 0 ? {
      radio: -1,
      fuerza: 0
    } : {
      radio: n(c, a),
      fuerza: u
    }
  })
}

function o(t, n, r, a, o, s, c = i.elevacion) {
  let l = i.celdasAncho,
    u = i.celdasAlto,
    d = new Float32Array((l + 1) * (u + 1) * 2),
    f = new Float32Array((l + 1) * (u + 1) * 2),
    p = Math.atan2(n.z, n.x),
    m = r > 0 ? Math.min(c, Math.asin(Math.min(1, Math.max(0, o) / r))) : 0;
  for (let n = 0; n <= u; n++) {
    let i = -1 + 2 * n / u,
      h = i < 0 ? i * m : i * c,
      g = r * Math.cos(h),
      _ = Math.max(0, o + r * Math.sin(h));
    for (let r = 0; r <= l; r++) {
      let o = -1 + 2 * r / l,
        c = p + o * a / 2,
        u = e(t.x + Math.cos(c) * g, t.z + Math.sin(c) * g, s),
        m = (n * (l + 1) + r) * 2;
      d[m] = u.sx, d[m + 1] = u.sy - _ * u.scale, f[m] = o, f[m + 1] = i
    }
  }
  return {
    positions: d,
    uvs: f
  }
}

function s() {
  let e = i.celdasAncho,
    t = i.celdasAlto,
    n = new Uint32Array(e * t * 6);
  for (let r = 0; r < t; r++)
    for (let t = 0; t < e; t++) {
      let i = r * (e + 1) + t;
      n.set([i, i + 1, i + e + 2, i, i + e + 2, i + e + 1], (r * e + t) * 6)
    }
  return n
}

function c(e, n) {
  let r = Math.sin(e * Math.PI * 2 * i.zumbidoHz) * i.vibra * t(n);
  return {
    x: 1 + r,
    y: 1 - r * .7
  }
}
export {
  c as a, o as i, a as n, s as r, i as t
};
