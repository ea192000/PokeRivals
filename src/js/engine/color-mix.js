import {
  c as e,
  t
} from "/js/game/curves.js";

function n(t, n, r) {
  let i = (e, t) => e >> t & 255,
    a = a => Math.round(e(i(t, a), i(n, a), r)) << a;
  return a(16) | a(8) | a(0)
}

function r(n, r) {
  let i = n.length - 1,
    a = t(r) * i,
    o = Math.min(i - 1, Math.floor(a)),
    s = a - o,
    c = n[o] ?? 0,
    l = n[o + 1] ?? c,
    u = t => Math.round(e(c >> t & 255, l >> t & 255, s)) << t;
  return u(16) | u(8) | u(0)
}
export {
  n,
  r as t
};
