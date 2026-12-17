// Look of the bot trainer (chosen once and remembered)
import { n as c } from "/js/game/trainers.js";
import { $a as u } from "/js/rules/regions.js";
import { Gt as xe } from "/js/game/hud-stages.js";

var fr = `arena.skinDelBot`;

var pr = `azul`;

function mr(e, t, n = Math.random) {
  let r = c[e],
    i = r.filter(e => e !== t),
    a = i.length > 0 ? i : r;
  return a[Math.min(a.length - 1, Math.floor(n() * a.length))] ?? pr
}

function hr() {
  try {
    return window.localStorage
  } catch {
    return
  }
}

function gr(e, t = hr(), n = Math.random) {
  let r = null;
  try {
    r = t?.getItem(fr) ?? null
  } catch {}
  let i = mr(e, r, n);
  try {
    t?.setItem(fr, i)
  } catch {}
  return i
}

function skinDelBot(e) {
  return gr(xe(u(e)))
}

export { skinDelBot };
