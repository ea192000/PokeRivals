import { e4_slack as reglas } from "/js/rules/regions.js";
import { wn as tiemposCura } from "/js/game/curves.js";
import { s as curaPropia } from "/js/rules/rules.js";
import { n as ralentizar } from "/js/effects/slow-down.js";
import { t as texturas } from "/js/game/textures.js";
import { curaYDespues } from "/js/effects/heal-and-after.js";

// Slack Off: heals like Recover and, when released, continues for 8 s at half speed
var DESPUES = 8;

class Flojo {
  constructor(ctx, caster, dura) {
    this.ctx = ctx;
    this.caster = caster;
    this.dura = dura;
    this.t = 0;
    this.acc = 0;
  }
  update(dt) {
    this.t += dt;
    let c = this.caster;
    if (!c.isAlive || c.isRetired || this.t >= this.dura) return c.isAlive && c.setSquash(1), !0;
    let k = this.t / this.dura,
      caida = Math.sin(Math.min(1, this.t / .25) * Math.PI * .5) * (1 - k * k);
    c.setSquash(1 + .07 * caida, 1 - .1 * caida + .02 * Math.sin(this.t * 5));
    let tx = texturas(),
      s = c.depthScale ?? 1,
      p = c.spriteScreenCenter;
    for (this.acc += dt * 4; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
      texture: tx.glow,
      x: p.x + (Math.random() - .5) * 16 * s,
      y: p.y - 18 * s,
      vx: (Math.random() - .5) * 6 * s,
      vy: 14 * s,
      gravity: 30 * s,
      drag: .5,
      life: .5,
      scaleFrom: .06 * s,
      scaleTo: .03 * s,
      alphaFrom: .7,
      alphaTo: 0,
      tint: 10930943,
      depthScale: s
    });
    return !1;
  }
  destroy() {
    this.caster.isAlive && this.caster.setSquash(1);
  }
}

var d = {
  ...reglas,
  ...curaPropia,
  ...curaYDespues((ctx, c) => {
    let dura = tiemposCura.quieto - tiemposCura.cura + DESPUES;
    ralentizar(ctx, c, .5, dura, `relaja`), ctx.fx.add(new Flojo(ctx, c, dura));
  })
};
export { d as default };
