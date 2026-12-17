// Camera that follows the fighters
import { lo as ce, _o as g, po as le, bo as oe, ho as se, ka as v } from "/js/rules/regions.js";

function Qn(e) {
  return Math.max(0, e - g.width / (2 * se.nearScale))
}

var $n = Qn(oe.halfWidth);

function er(e, t = $n) {
  return Math.min(t, Math.max(-t, e))
}

function tr(e, t, n, r = $n, i = ce.margenPropio) {
  if (e === `propio` || !n) return er(t.x, r);
  let a = Math.max(0, (g.width / 2 - i) / v(t.z)),
    o = (t.x + n.x) / 2;
  return er(Math.min(t.x + a, Math.max(t.x - a, o)), r)
}

function nr(e, t, n, r = le.cameraLerp) {
  return e + (t - e) * (1 - (1 - r) ** n)
}

export { Qn, tr, nr };
