import {
  ja as e,
  uo as t
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  s as n
} from "/js/engine/filter.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  n as i
} from "/js/engine/canvas-renderer.js";
import {
  t as a
} from "/js/game/afterimage.js";
var o = {
    ataque: 16738877,
    defensa: 16758087,
    ataqueEspecial: 16740312,
    defensaEspecial: 11767039,
    velocidad: 7333631
  },
  s = [`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`],
  c = 10485680,
  l = 3,
  u = {
    pool: 1.35,
    poolAlpha: .2,
    moteEvery: .24,
    ghostEvery: .05,
    ghostLife: .22,
    ghostAlpha: .42,
    maxGhosts: 7
  },
  d = new WeakSet;

function f(e, t) {
  d.has(t) || (d.add(t), e.fx.add(new p(e, t)))
}
var p = class {
  ctx;
  target;
  pool;
  chevrons = new i;
  trail;
  drawn = -1;
  t = 0;
  moteAcc = 0;
  moteIndex = 0;
  constructor(e, t) {
    this.ctx = e, this.target = t, this.trail = new a(e, t, {
      every: u.ghostEvery,
      life: u.ghostLife,
      alpha: u.ghostAlpha,
      maxGhosts: u.maxGhosts,
      tint: e => e % 2 == 0 ? o.velocidad : 16740312,
      streak: o.velocidad
    }), this.pool = new n(r().glow), this.pool.anchor.set(.5), this.pool.blendMode = `add`, e.fx.floor.addChild(this.pool), e.fx.world.addChild(this.chevrons)
  }
  update(e) {
    this.t += e;
    let t = s.filter(e => this.target.stageOf(e) > 0);
    if (!this.target.isAlive || t.length === 0) return this.fadeGhosts(e);
    let n = t.reduce((e, t) => this.target.stageOf(t) > this.target.stageOf(e) ? t : e),
      r = this.target.estado === `subsuelo`;
    return this.drawPool(n, r), this.drawChevrons(Math.min(l, Math.ceil(this.target.stageOf(n) / 2))), r || this.emitMotes(e, t), this.trail.update(e, !r && this.target.stageOf(`velocidad`) > 0), !1
  }
  destroy() {
    d.delete(this.target), this.pool.destroy(), this.chevrons.destroy(), this.trail.destroy()
  }
  drawPool(n, r) {
    let i = e(this.target.x, this.target.z, this.ctx.fx.camX),
      a = t.bodyRadius * u.pool * this.target.sizeFactor * i.scale,
      s = e(this.target.x, this.target.z + t.bodyRadius * u.pool * this.target.sizeFactor, this.ctx.fx.camX),
      c = Math.max(a * .28, Math.abs(i.sy - s.sy));
    this.pool.position.set(i.sx, i.sy), this.pool.scale.set(a / 64, c / 64), this.pool.tint = o[n], this.pool.alpha = r ? 0 : u.poolAlpha * (.8 + .2 * Math.sin(this.t * 3.4))
  }
  drawChevrons(e) {
    let t = this.target.barScreenAnchor;
    if (e !== this.drawn) {
      this.drawn = e;
      let t = this.chevrons;
      t.clear();
      for (let [n, r, i] of [
          [3, 1053728, .7],
          [1.4, c, 1]
        ])
        for (let a = 0; a < e; a++) {
          let e = -a * 3;
          t.moveTo(0, e).lineTo(2.5, e - 2.5).lineTo(5, e).stroke({
            width: n,
            color: r,
            alpha: i,
            join: `miter`
          })
        }
    }
    let n = Math.max(1, t.scale);
    this.chevrons.visible = t.visible, this.chevrons.scale.set(n);
    let r = this.t % .9 / .9;
    this.chevrons.position.set(Math.round(t.x + 3 * n), Math.round(t.y - 4 * n - Math.floor(r * 3) * n)), this.chevrons.alpha = .6 + .4 * Math.abs(Math.cos(this.t * 6))
  }
  emitMotes(e, t) {
    if (this.moteAcc += e, this.moteAcc < u.moteEvery) return;
    this.moteAcc -= u.moteEvery;
    let n = t[this.moteIndex++ % t.length] ?? `ataque`,
      i = this.target.spriteScreenCenter,
      a = this.target.feetScreenPoint,
      s = this.target.depthScale,
      c = Math.max(6 * s, a.y - i.y);
    this.ctx.fx.particles.spawn({
      texture: r().spark,
      x: i.x + (Math.random() - .5) * c * 1.2,
      y: i.y + Math.random() * c * .8,
      vy: -(26 + Math.random() * 18) * s,
      drag: 1.2,
      life: .7,
      scaleFrom: .12 * s,
      scaleTo: .04 * s,
      alphaFrom: .75,
      alphaTo: 0,
      tint: o[n],
      blend: `add`,
      depthScale: s
    })
  }
  fadeGhosts(e) {
    return this.pool.visible = !1, this.chevrons.visible = !1, this.trail.update(e, !1), this.trail.empty
  }
};
export {
  f as n, o as t
};
