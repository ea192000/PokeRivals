import { Pi as e } from "/js/rules/regions.js";
import { Oa as t, zi as n } from "/js/rules/regions.js";
import { n as r } from "/js/effects/aerial-ace-shared.js";
var i = {
  carga: e.corto,
  cono: .35,
  giro: 1.7,
  presupuesto: 1,
  pasoDeLargo: Math.PI / 2,
  radio: 11,
  empuje: 36,
  aturdimiento: .24,
  contacto: `proyectil`
};

function a(e, t, a, o) {
  let s = null,
    c = 1 / 0;
  for (let l of a) {
    if (l.estado === `subsuelo`) continue;
    let a = n(e, l.pos);
    if (a > o) continue;
    let u = r(e, t, l.pos);
    if (u > i.cono) continue;
    let d = u * o + a * .5;
    d < c && (s = l, c = d)
  }
  return s
}

function o(e, n, r, a, o) {
  let s = t.hypot(n.x, n.z) || 1,
    c = {
      x: n.x / s,
      z: n.z / s
    };
  if (!(a > 0) || !(o > 0)) return {
    dir: c,
    presupuesto: Math.max(0, a || 0),
    guiando: a > 0
  };
  let l = r.x - e.x,
    u = r.z - e.z;
  if (t.hypot(l, u) < 1e-6) return {
    dir: c,
    presupuesto: a,
    guiando: !0
  };
  let d = t.atan2(c.z, c.x),
    f = t.atan2(u, l),
    p = t.atan2(t.sin(f - d), t.cos(f - d));
  if (Math.abs(p) > i.pasoDeLargo) return {
    dir: c,
    presupuesto: a,
    guiando: !1
  };
  let m = Math.min(Math.abs(p), i.giro * o, a),
    h = d + Math.sign(p) * m,
    g = a - m;
  return {
    dir: {
      x: t.cos(h),
      z: t.sin(h)
    },
    presupuesto: g,
    guiando: g > 1e-9
  }
}
export {
  a as n, o as r, i as t
};