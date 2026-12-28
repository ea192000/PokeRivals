// What Frustration and Thrash share: a comet in dark and red tones that leaves dark sparks and anger marks
import { w as Texture } from "/js/engine/canvas-pool.js";
import { t as textures } from "/js/game/textures.js";
import { n as pick } from "/js/game/visual-random.js";
import { TrailDash } from "/js/effects/trail-dash.js";

const SPARKS = [0x1c0810, 0x3d0712, 0xc81e1e, 0xff4a30];
const MARK_EVERY = 5;

// Four curved corners facing each other, like the anime's anger mark
let mark = null;
function angerMark() {
  if (mark) return mark;
  const canvas = document.createElement(`canvas`), g = canvas.getContext(`2d`);
  canvas.width = canvas.height = 64;
  g.lineCap = `round`;
  for (const [width, color] of [[11, `#4a0008`], [6, `#ee3b2b`]]) {
    g.lineWidth = width;
    g.strokeStyle = color;
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const x = 32 + dx * 7, y = 32 + dy * 7;
      g.beginPath();
      g.moveTo(x + dx * 17, y);
      g.quadraticCurveTo(x, y, x, y + dy * 17);
      g.stroke();
    }
  }
  mark = Texture.from(canvas);
  mark.source.scaleMode = `linear`;
  return mark;
}

export class AngerDash extends TrailDash {
  step = 5;
  count = 0;
  get colors() {
    return { hot: 0xff8a70, gold: 0xc4202a, amber: 0x2c0810, flash: 0xff6a50, blend: `normal` };
  }
  spark({ x, y, s }, speed) {
    const a = Math.random() * Math.PI * 2, v = speed * (.5 + Math.random() * .7) * s;
    return {
      texture: textures().streak, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40 * s, gravity: 260 * s, drag: 1.4,
      life: .28 + Math.random() * .3, scaleFrom: .34 * s, scaleTo: .06 * s, alphaFrom: 1, alphaTo: .2, tint: pick(SPARKS),
      faceVelocity: !0, stretch: 1.5, depthScale: s
    };
  }
  anger({ x, y, s }, spread) {
    return {
      texture: angerMark(), x: x + (Math.random() - .5) * spread * s, y: y - (8 + Math.random() * spread * .7) * s,
      vx: 0, vy: -14 * s, life: .55 + Math.random() * .25, scaleFrom: .34 * s, scaleTo: .26 * s, alphaFrom: 1, alphaTo: 0,
      rotation: (Math.random() - .5) * .5, depthScale: s
    };
  }
  drop(at) {
    const fx = this.ctx.fx.particles;
    fx.burst(2, () => this.spark(at, 110));
    if (this.count++ % MARK_EVERY === 0) fx.spawn(this.anger(at, 12));
  }
  // much: of a whole hit
  burst(at, much = 1) {
    this.ctx.fx.particles.burst(Math.round(26 * much), () => this.spark(at, 260));
    this.ctx.fx.particles.burst(Math.round(4 * much), () => this.anger(at, 54));
  }
}
