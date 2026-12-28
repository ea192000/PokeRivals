// Return: a dash that leaves a trail of hearts. Its power is the friendship (effects/move-types.js)
import { prReturn as rules } from "/js/rules/regions.js";
import { n as pick } from "/js/game/visual-random.js";
import { n as heart } from "/js/effects/play-rough-art.js";
import { TrailDash, trailDash } from "/js/effects/trail-dash.js";

const HEARTS = [0xff5a8c, 0xff7fb0, 0xffa8c8];

class Hearts extends TrailDash {
  step = 7;
  get colors() {
    return { hot: 0xfff0f5, gold: 0xffa3c4, amber: 0xf5608f, flash: 0xffdbe8, blend: `normal` };
  }
  heart({ x, y, s }, vx, vy, size) {
    return {
      texture: heart(), x, y, vx: vx * s, vy: vy * s, drag: 1.6, life: .7 + Math.random() * .5,
      scaleFrom: size * .65 * s, scaleTo: size * s, alphaFrom: 1, alphaTo: 0, tint: pick(HEARTS),
      rotation: (Math.random() - .5) * .7, rotationSpeed: (Math.random() - .5) * 1.6, depthScale: s
    };
  }
  drop(at) {
    this.ctx.fx.particles.spawn(this.heart(at, (Math.random() - .5) * 30, -12 - Math.random() * 26, .24 + Math.random() * .16));
  }
  burst(at) {
    this.ctx.fx.particles.burst(14, () => {
      const a = Math.random() * Math.PI * 2, v = 70 + Math.random() * 110;
      return this.heart(at, Math.cos(a) * v, Math.sin(a) * v * .8 - 30, .3 + Math.random() * .22);
    });
  }
}

export default trailDash(rules, Hearts);
