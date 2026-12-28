// Thrash: Outrage's engine (chases, 3 hits and 1 s of confusion at the end), with less reach. It is drawn with
// Frustration's aura (effects/anger-dash.js) around the body, also during the three hits. It is not a dash: without the
// light, the wave and the speed lines of the front
import { e5_thrash as rules, ja as project } from "/js/rules/regions.js";
import { r as bodyHeight } from "/js/effects/charge-shared.js";
import { AngerDash } from "/js/effects/anger-dash.js";
import outrage, { rampage, numbers } from "/js/attacks/outrage.js";

// The names that the comet gives to Outrage's phases
const PHASES = { aviso: `charge`, carrera: `rush`, serie: `series`, frenada: `recover`, fin: `linger` };
// around: sparks per second around the body, during the hits; small: a hit that is not the last one
const SERIES = { stretch: .3, around: 70, small: .5 };
const AURA = { stretch: .5, tail: 1.9 };

class Rage extends AngerDash {
  strikes = 0;
  rage = 0;
  get colors() {
    return { ...super.colors, front: 0 };
  }
  get t() {
    return this.regla.t;
  }
  get origin() {
    return this.regla.origin;
  }
  get phase() {
    return PHASES[this.regla.fase];
  }
  update(dt) {
    // Cut before running: the engine does not say so
    if (this.regla.fase === `fin` && this.rushStart < 0) this.alFase(`ahogo`);
    const done = super.update(dt);
    if (this.phase === `series`) this.updateSeries(dt);
    return done;
  }
  alFase(name, foe, damage) {
    if (name === `serie`) this.endRush();
    else if (name === `golpe` || name === `aire`) this.strike(foe, name === `golpe`);
    else if (name === `frenada`) this.stop();
    else super.alFase(name, foe, damage);
    if (name === `fin` && this.strikes) this.fadeFrom = this.time;
  }
  // It reached nobody
  stop() {
    this.endRush();
    this.caster.setSquash(.9, 1.08);
    this.emitFloorPuff(14, 150);
  }
  tail() {
    return AURA.tail;
  }
  drawComet(size, shock, alpha, boost) {
    this.stretch = Math.min(this.stretch, AURA.stretch);
    super.drawComet(size, 0, alpha, boost);
  }
  emitRing() {}
  emitRushStreaks() {}
  publishHaze() {}
  // It swells with each hit
  updateSeries(dt) {
    this.rage = Math.max(0, this.rage - dt * 5);
    if (!this.caster.isAlive) return this.comet.hide();
    this.caster.applyProjection(this.ctx.fx.camX);
    this.stretch += (SERIES.stretch - this.stretch) * Math.min(1, dt * 14);
    this.drawComet(1.05 + .25 * this.rage + .05 * Math.sin(this.time * 34), 0, .75 + .25 * this.rage, .3 * this.rage);
    const { cx, cy, radius } = this.cometFrame(1), s = this.caster.depthScale;
    for (this.acc.around = (this.acc.around ?? 0) + dt * SERIES.around; this.acc.around >= 1; this.acc.around--) {
      const a = Math.random() * Math.PI * 2;
      this.ctx.fx.particles.spawn(this.spark({ x: cx + Math.cos(a) * radius * .8, y: cy + Math.sin(a) * radius * .7, s }, 120));
    }
  }
  strike(foe, hit) {
    const last = ++this.strikes >= numbers.golpes, fx = this.ctx.fx;
    this.rage = 1;
    this.caster.flashTint(this.palette.flash, .09);
    if (!hit || !foe) return;
    foe.reproject();
    this.burstAt = { x: (this.pos.x + foe.x) / 2, z: (this.pos.z + foe.z) / 2 };
    this.burstAltura = bodyHeight(this.caster, fx.camX);
    this.burstStart = this.time;
    this.burstBig = last;
    fx.shake(last ? 9 : 4.5, last ? .3 : .16);
    fx.flash(this.palette.flash, last ? .2 : .08, last ? .14 : .06);
    this.explode(last, foe);
    const at = project(this.burstAt.x, this.burstAt.z, fx.camX);
    this.burst({ x: at.sx, y: at.sy - this.burstAltura * at.scale, s: at.scale }, last ? 1 : SERIES.small);
  }
  // The rival sees no lane during the warning, like Outrage's
  drawFloor() {
    if (this.phase !== `charge`) super.drawFloor();
  }
}

export default {
  ...outrage,
  ...rules,
  cast: (ctx, caster, move, aim) => rampage(ctx, caster, move, aim, rule => ctx.fx.add(new Rage(ctx, rule)))
};
