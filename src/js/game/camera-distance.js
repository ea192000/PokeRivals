// CAMERA DISTANCE: how close the fights are seen, from 0 (closest) to 100 (farthest and default: the whole view the
// arenas are drawn for). Moved by its bar (SETTINGS > INTERFACE and the pause) and by the zoom keys; saved per profile and
// device. Only how the fight looks: nothing of it changes. No imports, so the fight and the settings can both use it.
var STORAGE_KEY = `pr.cameraDistance`,
  FARTHEST = 100,
  // The zoom at distance 0
  CLOSEST_ZOOM = 2.5,
  cached = null,
  listeners = new Set;

function clampDistance(v) {
  return Math.min(FARTHEST, Math.max(0, Math.round(v)))
}

function cameraDistance() {
  if (cached === null) {
    let v = NaN;
    try {
      v = parseFloat(localStorage.getItem(STORAGE_KEY))
    } catch {}
    cached = Number.isFinite(v) ? clampDistance(v) : FARTHEST
  }
  return cached
}

function setCameraDistance(v) {
  let n = clampDistance(v);
  if (n === cameraDistance()) return;
  cached = n;
  try {
    localStorage.setItem(STORAGE_KEY, String(n))
  } catch {}
  for (let f of [...listeners]) f()
}

// f(): called on every change. Returns how to stop listening
function onCameraDistance(f) {
  return listeners.add(f), () => listeners.delete(f)
}

// The zoom for that distance: each 1% brings the camera closer by the same proportion
function cameraZoom() {
  return CLOSEST_ZOOM ** (1 - cameraDistance() / FARTHEST)
}

// Px of the grid the fighters are placed on, per scene px. 1: whole scene px, as the pixel art is drawn; with the camera
// closer, the canvas's own px (arena.js proyectar): a scene px is then several, and they would shake while they walk
var grid = 1;

function toSceneGrid(v) {
  return Math.round(v * grid) / grid
}

function setSceneGrid(v) {
  grid = v
}

export { cameraDistance, cameraZoom, onCameraDistance, setCameraDistance, setSceneGrid, toSceneGrid };
