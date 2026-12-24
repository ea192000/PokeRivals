// Where the touch controls go, their size and how see-through they are: saved on this device (CONTROLES TÁCTILES in
// the pause and SETTINGS). Game px of the 960x540 area; on screens that are not 16:9 they may go into the visual margin,
// up to the screen edge. No imports, so the touch layer and the settings can both use it.
var STORAGE_KEY = `pr.touchLayout`,
  CHANGE_EVENT = `pr-touch-layout`,
  // The bench shows up to 5 portraits (64 px, 2 px apart) and the "choose another" sign 6 px under it
  BENCH_SLOTS = 5,
  BENCH_SIDE = 64,
  BENCH_GAP = 2,
  // Where the idle joystick sits inside its area (as a share of it), and its radius
  STICK_REST = { x: .25, y: 294 / 404 },
  STICK_RADIUS = 56,
  // Smallest sizes; the biggest are the screen edge and the other controls (index.js PReditorTactil)
  LIMITS = {
    circle: [16, 4000],
    benchSide: [32, 4000],
    // Room for its text ("release here to cancel") on two lines
    cancel: { w: [140, 4000], h: [44, 4000] },
    stick: { w: 2 * STICK_RADIUS + 8, h: 2 * STICK_RADIUS + 8 }
  };

function defaultTouchLayout() {
  return {
    moves: [{ x: 858, y: 464, r: 40 }, { x: 748, y: 484, r: 35 }, { x: 774, y: 376, r: 35 }, { x: 874, y: 344, r: 35 }],
    dodge: { x: 654, y: 484, r: 34 },
    jump: { x: 670, y: 398, r: 30 },
    // x is the bench's centre, y its top
    bench: { x: 480, y: 8, side: BENCH_SIDE },
    cancel: { x: 360, y: 92, w: 240, h: 44 },
    // From just under the cancel zone (it ends at 136) to the bottom
    stick: { x: 0, y: 136, w: 480, h: 404 },
    // [at rest, in use], 0 to 1
    opacity: { buttons: [.45, .7], stick: [.45, .7], bench: [.45, .7] }
  }
}

var cached = null;

function num(v, d) {
  return typeof v === `number` && Number.isFinite(v) ? v : d
}

function mergeCircle(v, d) {
  return { x: num(v?.x, d.x), y: num(v?.y, d.y), r: num(v?.r, d.r) }
}

function mergeRect(v, d) {
  return { x: num(v?.x, d.x), y: num(v?.y, d.y), w: num(v?.w, d.w), h: num(v?.h, d.h) }
}

function clamp01(v, d) {
  return Math.min(1, Math.max(0, num(v, d)))
}

function loadTouchLayout() {
  if (cached) return structuredClone(cached);
  let d = defaultTouchLayout(),
    s = null;
  try {
    s = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? `null`)
  } catch {}
  let l = s && typeof s === `object` ? {
    moves: d.moves.map((m, i) => mergeCircle(s.moves?.[i], m)),
    dodge: mergeCircle(s.dodge, d.dodge),
    jump: mergeCircle(s.jump, d.jump),
    bench: { x: num(s.bench?.x, d.bench.x), y: num(s.bench?.y, d.bench.y), side: num(s.bench?.side, d.bench.side) },
    cancel: mergeRect(s.cancel, d.cancel),
    stick: mergeRect(s.stick, d.stick),
    opacity: Object.fromEntries(Object.entries(d.opacity).map(([k, v]) => [k, v.map((x, i) => clamp01(s.opacity?.[k]?.[i], x))]))
  } : d;
  return cached = l, structuredClone(l)
}

function changed() {
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function saveTouchLayout(l) {
  cached = structuredClone(l);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(l))
  } catch {}
  changed()
}

function resetTouchLayout() {
  cached = null;
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {}
  changed()
}

function onTouchLayoutChange(f) {
  return window.addEventListener(CHANGE_EVENT, f), () => window.removeEventListener(CHANGE_EVENT, f)
}

function between(v, lo, hi) {
  return Math.min(Math.max(v, lo), Math.max(lo, hi))
}

// The bench's size: portrait side and step, and its whole box (always the room for 5)
function benchGeometry(b) {
  let k = b.side / BENCH_SIDE,
    step = (BENCH_SIDE + BENCH_GAP) * k,
    w = BENCH_SLOTS * step - BENCH_GAP * k;
  return { side: b.side, step: step, scale: k, box: { x: b.x - w / 2, y: b.y, w: w, h: b.side } }
}

// Where the idle joystick is drawn inside its area, kept whole inside it
function stickRest(z) {
  return {
    x: between(z.x + z.w * STICK_REST.x, z.x + STICK_RADIUS, z.x + z.w - STICK_RADIUS),
    y: between(z.y + z.h * STICK_REST.y, z.y + STICK_RADIUS, z.y + z.h - STICK_RADIUS)
  }
}

// The screen in game px: the 960x540 area plus the visual margin m {x, y}
function screenBounds(m) {
  return { x0: -m.x, y0: -m.y, x1: 960 + m.x, y1: 540 + m.y }
}

function fitCircle(c, s) {
  let r = between(c.r, LIMITS.circle[0], Math.min(LIMITS.circle[1], (s.x1 - s.x0) / 2, (s.y1 - s.y0) / 2));
  return { x: between(c.x, s.x0 + r, s.x1 - r), y: between(c.y, s.y0 + r, s.y1 - r), r: r }
}

function fitRect(e, s, wl, hl) {
  let w = between(e.w, wl[0], Math.min(wl[1], s.x1 - s.x0)),
    h = between(e.h, hl[0], Math.min(hl[1], s.y1 - s.y0));
  return { x: between(e.x, s.x0, s.x1 - w), y: between(e.y, s.y0, s.y1 - h), w: w, h: h }
}

function fitBench(b, s) {
  let full = (BENCH_SLOTS * (BENCH_SIDE + BENCH_GAP) - BENCH_GAP) / BENCH_SIDE,
    side = between(b.side, LIMITS.benchSide[0], Math.min(LIMITS.benchSide[1], (s.x1 - s.x0) / full, s.y1 - s.y0)),
    half = side * full / 2;
  return { x: between(b.x, s.x0 + half, s.x1 - half), y: between(b.y, s.y0, s.y1 - side), side: side }
}

// The layout kept inside the screen (a layout made on a wider screen comes back in on a narrower one)
function fitTouchLayout(l, m) {
  let s = screenBounds(m);
  return {
    moves: l.moves.map(c => fitCircle(c, s)),
    dodge: fitCircle(l.dodge, s),
    jump: fitCircle(l.jump, s),
    bench: fitBench(l.bench, s),
    cancel: fitRect(l.cancel, s, LIMITS.cancel.w, LIMITS.cancel.h),
    stick: fitRect(l.stick, s, [LIMITS.stick.w, 4000], [LIMITS.stick.h, 4000]),
    opacity: structuredClone(l.opacity)
  }
}

// The visual margin an element sees (hud-stages.js Nn / Pn put it as CSS vars), in game px
function marginOf(el) {
  let c = getComputedStyle(el);
  return {
    x: parseFloat(c.getPropertyValue(`--visual-margin-x`)) || 0,
    y: parseFloat(c.getPropertyValue(`--visual-margin-y`)) || 0
  }
}

// The see-through levels as CSS vars (index.css .capa-tactil)
function setOpacityVars(el, o) {
  el.style.setProperty(`--touch-buttons`, String(o.buttons[0])), el.style.setProperty(`--touch-buttons-on`, String(o.buttons[1])), el.style.setProperty(`--touch-stick`, String(o.stick[0])), el.style.setProperty(`--touch-stick-on`, String(o.stick[1])), el.style.setProperty(`--touch-bench`, String(o.bench[0])), el.style.setProperty(`--touch-bench-on`, String(o.bench[1]))
}

export { BENCH_SLOTS, STICK_RADIUS, loadTouchLayout, saveTouchLayout, resetTouchLayout, onTouchLayoutChange, benchGeometry, stickRest, fitTouchLayout, marginOf, setOpacityVars };
