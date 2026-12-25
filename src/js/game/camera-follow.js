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

// ---- Closer camera (camera-distance.js): a window of the usual view. Everything in scene px ----

// Room left around the bodies: half a Pokémon to the sides, the HP bars above and the moves below
var ROOM = { x: 90, y: 50 };

// What the window looks at (the middle of these bodies: x, y is the middle of each one) and its zoom: the chosen one or,
// if they do not fit whole (several fighters, a Dynamax), the most that fits them
function frameOf(bodies, zoom) {
  let x0 = Math.min(...bodies.map(b => b.x)),
    x1 = Math.max(...bodies.map(b => b.x)),
    y0 = Math.min(...bodies.map(b => b.y - b.height / 2)),
    y1 = Math.max(...bodies.map(b => b.y + b.height / 2));
  return {
    x: (x0 + x1) / 2,
    y: (y0 + y1) / 2,
    zoom: Math.max(1, Math.min(zoom, g.width / (x1 - x0 + 2 * ROOM.x), g.height / (y1 - y0 + 2 * ROOM.y)))
  }
}

// Where the scene goes on the screen to look at a point with that zoom, without showing anything the usual view does not
// (at zoom 1: the scene in its place). lift: how much the touch layout raises the scene; margin: the visual margin
function placeScene(look, zoom, lift, margin) {
  let within = (v, min, max) => Math.min(max, Math.max(min, v));
  return {
    x: within(g.width / 2 - look.x * zoom, (g.width + margin.x) * (1 - zoom), margin.x * (zoom - 1)),
    y: within(g.height / 2 - lift - look.y * zoom, g.height + margin.y - (g.height + lift + margin.y) * zoom, margin.y * (zoom - 1) - lift * zoom)
  }
}

export { Qn, tr, nr, frameOf, placeScene };
