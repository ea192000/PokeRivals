// Seeded free spots on the floor (for loose decals, bubbles, sparkles)
import { Ka as a, Za as s } from "/js/rules/regions.js";
import { azarConSemilla as f } from "/js/arenas/common/pixels.js";

function gt(e, t, n, r, i, o = r * 3, c = []) {
  let l = f(t),
    u = [];
  for (let t = 0; u.length < n && t < n * 40; t++) {
    let t = {
      x: -e.halfWidth + 30 + l() * (2 * (e.halfWidth - 30)),
      z: 30 + l() * (e.depth - 60)
    };
    s(e, t, r) && a(e, t) === i && (!i || _t(e, t, r)) && ([...c, ...u].some(e => Math.hypot(e.x - t.x, e.z - t.z) < o) || u.push(t))
  }
  return u
}

function _t(e, t, n) {
  for (let r = 0; r < 8; r++) {
    let i = r / 8 * Math.PI * 2;
    if (!a(e, {
        x: t.x + Math.cos(i) * n,
        z: t.z + Math.sin(i) * n
      })) return !1
  }
  return !0
}

export { gt };
