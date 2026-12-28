import { t as e } from "/js/game/curves.js";
import { t } from "/js/game/textures.js";
import { t as n } from "/js/engine/text.js";
import { D as r } from "/js/game/curves.js";
import { t as i } from "/js/game/battle-events.js";
import { n as a } from "/js/game/visual-random.js";
import { n as o } from "/js/engine/color-mix.js";
var s = {
    dim: 9077364,
    lit: 11906462,
    steam: [15920352, 14998733, 14208957],
    sparks: [16774088, 16765806, 16757575],
    text: 16770728
  },
  c = {
    steam: 22,
    sparks: 4
  },
  l = class {
    ctx;
    caster;
    label;
    acc = {
      steam: 0,
      sparks: 0
    };
    hitsSeen;
    redLeft = 0;
    t = 0;
    active = !1;
    constructor(e, t) {
      this.ctx = e, this.caster = t, this.hitsSeen = t.hitsTaken, this.label = new n({
        text: i().recargando,
        style: {
          fontFamily: [`Oxanium`, `system-ui`, `sans-serif`],
          fontSize: 11,
          fontWeight: `800`,
          fill: s.text,
          stroke: {
            color: 0,
            width: 3
          }
        }
      }), this.label.anchor.set(.5, 1), this.label.resolution = 2, this.label.visible = !1, e.fx.world.addChild(this.label)
    }
    update(t, n) {
      let r = this.caster;
      if (this.t += t, this.active = !0, !r.isAlive) {
        this.end();
        return
      }
      let i = .5 + .5 * Math.sin(this.t * 7.5);
      r.hitsTaken > this.hitsSeen && (this.hitsSeen = r.hitsTaken, this.redLeft = .12), this.redLeft = Math.max(0, this.redLeft - t), this.redLeft <= 0 && r.flashTint(n > .85 ? o(s.dim, 16777215, e((n - .85) / .15)) : o(s.dim, s.lit, e(i * .6)), .05);
      let a = 1 - .7 * n;
      r.setSquash(1 - .045 * i * a, 1 + .025 * i * a), this.emit(t, n), this.drawLabel(n)
    }
    end() {
      this.label.visible = !1, this.active && (this.active = !1, this.caster.isAlive && (this.caster.setSquash(1), this.caster.flashTint(16777215, 0)))
    }
    destroy() {
      this.end(), this.label.destroy()
    }
    drawLabel(t) {
      let n = r(this.caster);
      this.label.visible = !0, this.label.position.set(n.x, n.y), this.label.scale.set(this.caster.depthScale / (n.growth ?? 1));
      let i = e(this.t / .12),
        a = 1 - e((t - .88) / .12);
      this.label.alpha = i * a * (.7 + .3 * Math.abs(Math.sin(this.t * 5)))
    }
    emit(e, n) {
      let r = t(),
        i = this.caster,
        o = i.depthScale,
        l = i.bodyScreenPoint,
        u = i.feetScreenPoint,
        d = Math.max(10 * o, u.y - l.y);
      for (this.acc.steam += e * c.steam * (1 - .6 * n); this.acc.steam >= 1;) {
        --this.acc.steam;
        let e = (.16 + Math.random() * .12) * o;
        this.ctx.fx.particles.spawn({
          texture: r.puff,
          x: l.x + (Math.random() - .5) * d * .9,
          y: l.y - d * (.2 + Math.random() * .5),
          vx: (Math.random() - .5) * 16 * o,
          vy: -(26 + Math.random() * 22) * o,
          drag: .6,
          life: .7 + Math.random() * .4,
          scaleFrom: e,
          scaleTo: e * 2.4,
          alphaFrom: .42,
          alphaTo: 0,
          tint: a(s.steam),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: o
        })
      }
      for (this.acc.sparks += e * c.sparks * (1 - n); this.acc.sparks >= 1;) {
        --this.acc.sparks;
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          t = (40 + Math.random() * 50) * o;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: l.x + (Math.random() - .5) * d * .6,
          y: l.y + (Math.random() - .5) * d * .4,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 160 * o,
          drag: 1.5,
          life: .3 + Math.random() * .2,
          scaleFrom: .12 * o,
          scaleTo: .02 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(s.sparks),
          blend: `add`,
          depthScale: o
        })
      }
    }
  };
export {
  l as t
};