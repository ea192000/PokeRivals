// CAMERA HEIGHT: from how high the fights are seen, from 0 (the lowest: the field goes up on the screen, with room below
// it for the touch buttons) to 100 (the highest: the usual view the arenas are drawn for). Moved by its bar (SETTINGS >
// INTERFACE and the pause); saved per profile and device. Until it is moved each device has its own: halfway with the
// touch buttons, the highest without them. Only how the fight looks: nothing of it changes. No imports, so the fight and
// the settings can both use it.
var STORAGE_KEY = `pr.cameraHeight`,
  HIGHEST = 100,
  WITH_TOUCH = 50,
  // Px the scene goes up at height 0
  LOWEST_LIFT = 56,
  // Px of ground drawn under the game area, in front of the field
  GROUND_BELOW = 181,
  // The one the player set, or null
  chosen,
  listeners = new Set;

function chosenHeight() {
  if (chosen === undefined) {
    let v = NaN;
    try {
      v = parseFloat(localStorage.getItem(STORAGE_KEY))
    } catch {}
    chosen = Number.isFinite(v) ? clampHeight(v) : null
  }
  return chosen
}

function clampHeight(v) {
  return Math.min(HIGHEST, Math.max(0, Math.round(v)))
}

// touch: whether the touch interface is the one in use
function cameraHeight(touch) {
  return chosenHeight() ?? (touch ? WITH_TOUCH : HIGHEST)
}

function setCameraHeight(v) {
  let n = clampHeight(v);
  if (n === chosenHeight()) return;
  chosen = n;
  try {
    localStorage.setItem(STORAGE_KEY, String(n))
  } catch {}
  for (let f of [...listeners]) f()
}

// f(): called on every change. Returns how to stop listening
function onCameraHeight(f) {
  return listeners.add(f), () => listeners.delete(f)
}

// Px the scene goes up on the screen for that height
function cameraLift(touch) {
  return Math.round((1 - cameraHeight(touch) / HIGHEST) * LOWEST_LIFT)
}

// The same without showing where that ground ends. margin: px of scene the screen shows under the game area (a nearly
// square screen, like an open foldable phone's)
function liftWithGround(lift, margin) {
  return Math.min(lift, Math.max(0, GROUND_BELOW - margin))
}

export { cameraHeight, cameraLift, liftWithGround, onCameraHeight, setCameraHeight };
