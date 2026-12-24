// The visual margin of the fight canvas (game px): the bit of arena drawn past the 960x540 game area on screens that
// are not 16:9. canvas-scale.js sets it; drawings that go to the canvas edges read it. No imports, so the arena files
// can use it without an import cycle.
var inUse = { x: 0, y: 0 };

function currentVisualMargin() {
  return inUse;
}

function setVisualMargin(m) {
  inUse = m;
}

// A screen-size overlay (an attack's vignette) stretched over the whole canvas, visual margin included; view = game size
function coverCanvas(e, view) {
  e.position.set(-inUse.x, -inUse.y), e.width = view.width + 2 * inUse.x, e.height = view.height + 2 * inUse.y;
}

// The area the stage's filters (heat, lens: whole-screen effects) are worked out on. It goes in the stage's own
// coordinates and the stage is moved by the margin: the canvas starts at -margin. canvas-scale.js keeps it in step
function stageFilterArea(app) {
  let r = app.screen.clone();
  return app.__stageFilterArea = r, placeStageFilterArea(app), r
}

function placeStageFilterArea(app) {
  let r = app.__stageFilterArea;
  r && (r.x = -inUse.x, r.y = -inUse.y, r.width = app.screen.width, r.height = app.screen.height)
}

export { currentVisualMargin, setVisualMargin, coverCanvas, stageFilterArea, placeStageFilterArea };
