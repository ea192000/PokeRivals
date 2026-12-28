import { Oa as e, zi as t, uo as body } from "/js/rules/regions.js";

function n(e) {
  return e.alcance === void 0 ? e.familia === `proyectil` ? 300 : 0 : e.alcance
}

function r(e, n, r, i) {
  if (t(e, r) <= i) return {
    pos: r,
    agotado: !1
  };
  let a = {
      x: r.x - n.x,
      z: r.z - n.z
    },
    o = {
      x: n.x - e.x,
      z: n.z - e.z
    },
    s = a.x * a.x + a.z * a.z,
    c = 2 * (o.x * a.x + o.z * a.z),
    l = o.x * o.x + o.z * o.z - i * i,
    u = c * c - 4 * s * l,
    d = s === 0 || u < 0 ? 0 : Math.min(1, Math.max(0, (-c + Math.sqrt(u)) / (2 * s)));
  return {
    pos: {
      x: n.x + a.x * d,
      z: n.z + a.z * d
    },
    agotado: !0
  }
}

function i(e, n, r) {
  let i = t(e, n);
  return i < 1e-6 ? r : {
    x: (n.x - e.x) / i,
    z: (n.z - e.z) / i
  }
}

function a(t, n, r, i, a) {
  if (!(r >= 0) || ![t.x, t.z, n.x, n.z, a.x, a.z].every(Number.isFinite)) return !1;
  let o = a.x - t.x,
    s = a.z - t.z,
    c = o * n.x + s * n.z,
    l = o * -n.z + s * n.x,
    u = Math.max(0, Math.min(r, c));
  return e.hypot(c - u, l) <= i(u)
}
// How much a melee fan grows for this attacker: Dynamax, abilities and items (battle-passives.js fanScale). The rules read
// it once, when the move is cast: the type gem is spent on the first hit
function fanScale(actor, move) {
  return window.__PR_PASIVAS_COMBATE?.fanScale?.(actor, move) ?? 1
}
// How much a hit zone with a fixed size in its attack's code grows for this attacker: only with Dynamax (battle-passives.js
// zoneScale). The rules read it once, when the move is cast
function zoneScale(actor) {
  return window.__PR_PASIVAS_COMBATE?.zoneScale?.(actor) ?? 1
}
// How far from another body a charging one hits. touch: in body radii, both halves; its own half grows with zoneScale.
// share: how much of the other's half counts (the guides draw only part of it)
function chargeReach(actor, touch, share = 1) {
  return body.bodyRadius * ((touch - 1) * zoneScale(actor) + share)
}
export {
  r as i, i as n, a as r, n as t, fanScale, zoneScale, chargeReach
};