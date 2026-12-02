import "/js/game/curves.js";
import {
  s as e
} from "/js/engine/filter.js";
import {
  t
} from "/js/game/textures.js";
var n = class {
  ctx;
  target;
  style;
  host;
  ghosts = [];
  acc = 0;
  last;
  constructor(e, t, n) {
    this.ctx = e, this.target = t, this.style = n, this.last = t.pos, this.host = t.container.parent ?? e.fx.world
  }
  get empty() {
    return this.ghosts.length === 0
  }
  update(e, t) {
    if (this.target.isRetired) {
      this.destroy();
      return
    }
    this.age(e);
    let n = Math.hypot(this.target.x - this.last.x, this.target.z - this.last.z),
      r = {
        x: this.last.x - this.target.x,
        z: this.last.z - this.target.z
      };
    this.last = this.target.pos, !t || n < .2 ? this.acc = 0 : (this.acc += e, !(this.acc < this.style.every || this.ghosts.length >= this.style.maxGhosts) && (this.acc = 0, this.spawn(r)))
  }
  destroy() {
    for (let e of this.ghosts) e.sprite.destroy();
    this.ghosts.length = 0
  }
  age(e) {
    for (let t = this.ghosts.length - 1; t >= 0; t--) {
      let n = this.ghosts[t];
      if (!n) continue;
      n.age += e;
      let r = n.age / this.style.life;
      r >= 1 ? (n.sprite.destroy(), this.ghosts.splice(t, 1)) : n.sprite.alpha = this.style.alpha * (1 - r) * (1 - r)
    }
  }
  dropAt(e, t, n, r) {
    if (this.target.isRetired || this.ghosts.length >= this.style.maxGhosts) return;
    let i = this.target.depthScale;
    this.place(e, t);
    let a = Math.hypot(n, r) || 1;
    this.streak(e + (Math.random() - .5) * 10 * i, t + (Math.random() - .5) * 16 * i, n / a * 160 * i, r / a * 160 * i)
  }
  spawn(e) {
    let t = this.target.spriteScreenCenter;
    this.place(t.x, t.y);
    let n = Math.hypot(e.x, e.z) || 1,
      r = this.target.depthScale,
      i = this.target.feetScreenPoint;
    this.streak(t.x + (Math.random() - .5) * 10 * r, (t.y + i.y) / 2 + (Math.random() - .5) * (i.y - t.y), e.x / n * 160 * r, e.z / n * -60 * r)
  }
  place(t, n) {
    let r = this.target.renderScale,
      i = new e(this.target.currentTexture);
    i.anchor.set(.5), i.position.set(t, n), i.scale.set(r.x, r.y), i.blendMode = this.style.blend ?? `add`, i.tint = this.style.tint(this.ghosts.length), i.alpha = this.style.alpha, i.zIndex = this.target.container.zIndex - .002, this.host.addChild(i), this.ghosts.push({
      sprite: i,
      age: 0
    })
  }
  streak(e, n, r, i) {
    let a = this.target.depthScale;
    this.ctx.fx.particles.spawn({
      texture: t().streak,
      x: e,
      y: n,
      vx: r,
      vy: i,
      drag: 3,
      life: .22,
      scaleFrom: .22 * a,
      scaleTo: .08 * a,
      alphaFrom: .55,
      alphaTo: 0,
      tint: this.style.streak,
      blend: `add`,
      faceVelocity: !0,
      stretch: 2.2,
      depthScale: a
    })
  }
};
export {
  n as t
};
