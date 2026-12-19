import { AuraEmbestida } from "/js/effects/double-edge-shared.js";

// Heavy Slam and Heat Crash: the glow of the charges (Double-Edge's comet) around the falling body,
// pointing down on screen. White for Heavy Slam, fire-colored for Heat Crash.
var DOWN = { x: 0, y: 1, foreshorten: 1 },
  WHITE = 16777215,
  FIRE = 16747562;

export class FallingGlow {
  constructor(host, fuego) {
    this.aura = new AuraEmbestida(host, fuego ? FIRE : WHITE);
  }
  // o: { escala, alpha, stretch, tail, shock, time }
  draw(ctx, caster, o) {
    return this.aura.draw(ctx, caster, null, { boost: 0, ...o, eje: DOWN });
  }
  hide() {
    this.aura.hide()
  }
  destroy() {
    this.aura.destroy()
  }
}
