// Veevee Volley: Return with more reach and a rainbow behind. Its power is the friendship (effects/move-types.js)
import { prVeeveeVolley as rules, ja as project } from "/js/rules/regions.js";
import { t as clamp } from "/js/game/curves.js";
import { n as pick } from "/js/game/visual-random.js";
import { n as Canvas } from "/js/engine/canvas-renderer.js";
import { r as bodyHeight } from "/js/effects/charge-shared.js";
import { r as star } from "/js/effects/play-rough-art.js";
import { TrailDash, trailDash } from "/js/effects/trail-dash.js";

const BANDS = [0xf0483c, 0xff9630, 0xffe148, 0x55c95c, 0x45a2f2, 0x9860e2];
// half: half its width; slices: pieces of its length; fade: how long the tail takes to catch up with the head; behind:
// how far from the body it starts, in radiuses of the comet; melt: how many slices fade into the glow of the body
const RAINBOW = { half: 11, slices: 12, fade: .5, behind: .1, melt: 4 };

class Rainbow extends TrailDash {
  step = 13;
  ribbon = new Canvas;
  constructor(ctx, rule) {
    super(ctx, rule);
    // Over the comet's glow (added before it), or its colors are lost
    ctx.fx.world.addChild(this.ribbon);
  }
  get colors() {
    return { hot: 0xfffef2, gold: 0xfff0b8, amber: 0xffc6dc, flash: 0xffffff, blend: `normal` };
  }
  update(dt) {
    const done = super.update(dt);
    this.drawRibbon();
    return done;
  }
  destroy() {
    super.destroy();
    this.ribbon.destroy();
  }
  drawRibbon() {
    const g = this.ribbon.clear(), gone = this.rushEnd < 0 ? 0 : clamp((this.time - this.rushEnd) / RAINBOW.fade);
    const way = this.traveled - (this.cometFrame(1)?.radius ?? 0) / this.caster.depthScale * RAINBOW.behind;
    if (this.ahogado || this.rushStart < 0 || gone >= 1 || way < 2) return;
    const camX = this.ctx.fx.camX, points = [];
    this.lift ??= bodyHeight(this.caster, camX);
    for (let i = 0; i <= RAINBOW.slices; i++) {
      const k = i / RAINBOW.slices, far = way * (gone + (1 - gone) * k);
      const p = project(this.origin.x + this.dir.x * far, this.origin.z + this.dir.z * far, camX);
      points.push({ x: p.sx, y: p.sy - (this.lift + 1.6 * Math.sin(k * 7 - this.time * 9)) * p.scale, half: RAINBOW.half * this.zone * (.35 + .65 * k) * p.scale });
    }
    // Across the way on the screen, always with the red on top
    const a = points[0], b = points[RAINBOW.slices], long = Math.hypot(b.x - a.x, b.y - a.y) || 1, up = b.x < a.x ? -1 : 1;
    const nx = -(b.y - a.y) / long * up, ny = (b.x - a.x) / long * up;
    const edge = (part, n) => part.map(p => [p.x + nx * n * p.half, p.y + ny * n * p.half]);
    const paint = (part, alpha) => BANDS.forEach((color, i) => {
      const from = edge(part, i * 2 / BANDS.length - 1), to = edge(part, (i + 1) * 2 / BANDS.length - 1).reverse();
      g.poly([...from, ...to].flat(), !0).fill({ color, alpha: alpha * (1 - gone) });
    });
    const solid = RAINBOW.slices - RAINBOW.melt;
    paint(points.slice(0, solid + 1), .88);
    for (let i = 0; i < RAINBOW.melt; i++) paint(points.slice(solid + i, solid + i + 2), .88 * (1 - (i + 1) / (RAINBOW.melt + 1)));
  }
  star({ x, y, s }, vx, vy, size) {
    return {
      texture: star(), x, y, vx: vx * s, vy: vy * s, drag: 1.8, life: .45 + Math.random() * .35,
      scaleFrom: size * s, scaleTo: size * .4 * s, alphaFrom: 1, alphaTo: 0, tint: pick(BANDS),
      rotation: Math.random() * 6.28, rotationSpeed: (Math.random() - .5) * 8, depthScale: s
    };
  }
  drop(at) {
    this.ctx.fx.particles.spawn(this.star(at, (Math.random() - .5) * 50, -20 - Math.random() * 40, .22 + Math.random() * .1));
  }
  burst(at) {
    this.ctx.fx.particles.burst(16, () => {
      const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 130;
      return this.star(at, Math.cos(a) * v, Math.sin(a) * v * .8 - 20, .3 + Math.random() * .2);
    });
  }
}

export default trailDash(rules, Rainbow);
