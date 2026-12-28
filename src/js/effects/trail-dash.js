// What Return, Frustration and Veevee Volley share: Take Down's comet in their own tones, leaving something behind along
// the way. Each one gives its colors (double-edge-shared.js), step (distance between pieces), drop() and burst()
import { ja as project } from "/js/rules/regions.js";
import { Mt as times, a as lead } from "/js/rules/rules.js";
import { t as dash } from "/js/effects/loading.js";
import { t as Comet } from "/js/effects/double-edge-shared.js";

export const trailDash = (rules, Visual) => dash({ ...rules, ...lead(times.carga, rules.rules.velocidad) }, Visual);

export class TrailDash extends Comet {
  dropped = 0;
  update(dt) {
    const done = super.update(dt);
    if (this.phase === `rush` && this.caster.isAlive) {
      for (; this.traveled - this.dropped >= this.step; this.dropped += this.step) this.drop(this.behind());
    }
    return done;
  }
  alFase(name, foe, damage) {
    super.alFase(name, foe, damage);
    if (name !== `golpe` || !foe) return;
    const p = project(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX);
    this.burst({ x: p.sx, y: p.sy - this.burstAltura * p.scale, s: p.scale });
  }
  // On the screen: at the back of the body, a bit to either side
  behind() {
    const { cx, cy, axisX, axisY, radius } = this.cometFrame(1), s = this.caster.depthScale;
    const side = (Math.random() - .5) * 1.5 * radius, back = (.4 + Math.random() * .6) * radius;
    return { x: cx - axisX * back - axisY * side, y: cy - axisY * back + axisX * side, s };
  }
}
