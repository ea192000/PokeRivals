import {
  ja as e
} from "/js/rules/regions.js";
import {
  l as t
} from "/js/game/curves.js";
import {
  i as n
} from "/js/effects/rock-mesh.js";

function r(e, t, n, r) {
  if (e.age += t, e.age >= e.life) return e.sprite?.destroy(), e.piece?.destroy(), !1;
  if (e.vh -= n.gravity * t, e.x += e.vx * t, e.z += e.vz * t, e.h += e.vh * t, e.rot += e.spin * t, e.h > 0) return !0;
  if (e.h = 0, e.vh < -70) e.vh = -e.vh * n.bounce, e.vx *= .55, e.vz *= .55, e.spin *= .5, e.bounces += 1, e.piece && e.bounces === 1 && r(e);
  else {
    e.vh = 0;
    let n = Math.exp(-7 * t);
    e.vx *= n, e.vz *= n, e.spin *= n
  }
  return !0
}

function i(r, i) {
  if (!r.piece) return;
  let a = e(r.x, r.z, i),
    o = 1 - t(r.age, r.life * .7, r.life),
    s = r.size * a.scale * (.85 + .15 * o);
  r.piece.mesh.zIndex = -r.z, r.piece.draw({
    floorX: a.sx,
    floorY: a.sy,
    unit: s,
    height: r.h * a.scale + s * (.55 - .9 * (1 - o)),
    rot: n(r.yaw ?? 0, r.rot),
    alpha: Math.min(1, o * 3),
    soil: .3
  })
}

function a(n, r) {
  let i = n.sprite;
  if (!i) return;
  let a = e(n.x, n.z, r);
  i.position.set(a.sx, a.sy - (n.h + n.size * .5) * a.scale), i.rotation = n.rot, i.scale.set(n.size * 2 * a.scale / 32), i.alpha = 1 - t(n.age, n.life * .5, n.life)
}
export {
  a as n, r, i as t
};
