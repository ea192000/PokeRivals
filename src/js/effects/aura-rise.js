import {
  ja as e,
  uo as t
} from "/js/rules/regions.js";
import {
  l as n,
  o as r
} from "/js/game/curves.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  t as a
} from "/js/game/psychic-aura.js";
import {
  t as o
} from "/js/game/visual-random.js";
import {
  c as s
} from "/js/effects/beam-shared.js";
import { t as c } from "/js/effects/boost-text.js";
import { pieceScale } from "/js/effects/rise-pieces.js";
var l = .32,
  u = .42,
  d = .25,
  f = 27.52,
  p = class extends c {
    estilo;
    aura;
    aro;
    destello;
    cortoEn = -1;
    acc = 0;
    constructor(e, t, n, r, o) {
      super(e, t, n, r), this.estilo = o, this.aura = new a(void 0, o.aura);
      let c = t.container.parent ?? e.fx.world,
        l = i();
      this.aro = s(l.ring, o.aro), this.destello = s(l.glow, o.destello), c.addChild(this.aura.mesh, this.aro, this.destello)
    }
    draw(e) {
      this.aborted && this.cortoEn < 0 && (this.cortoEn = this.t);
      let t = this.caster;
      if (!t.isAlive) {
        this.aura.hide(), this.aro.visible = !1, this.destello.visible = !1;
        return
      }
      let n = t.container.zIndex;
      if (this.dibujarAura(n), this.dibujarAro(n), this.dibujarDestello(n), !this.applied && !this.aborted) {
        let [n, i] = this.estilo.aplasta, a = r(this.windup);
        t.setSquash(1 + (n - 1) * a, 1 + (i - 1) * a), this.emitir(e)
      } else t.setSquash(1, 1)
    }
    onApply() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale,
        n = this.estilo.motas;
      this.ctx.fx.particles.burst(14, r => {
        let a = r / 14 * Math.PI * 2;
        return {
          texture: i().spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * 70 * t,
          vy: Math.sin(a) * 30 * t - 24 * t,
          drag: 1.8,
          life: .6,
          scaleFrom: .15 * t,
          scaleTo: .03 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: n[r % n.length] ?? 16777215,
          blend: `add`,
          depthScale: t
        }
      })
    }
    onAbort() {}
    isQuiet() {
      return this.aborted ? this.t - this.cortoEn >= d : this.applied && this.sinceApply >= Math.max(l, u)
    }
    dispose() {
      this.aura.destroy(), this.aro.destroy(), this.destello.destroy()
    }
    get apagado() {
      return this.aborted ? 1 - n(this.t - this.cortoEn, 0, d) : this.applied ? 1 - n(this.sinceApply, 0, u) : 1
    }
    dibujarAura(e) {
      let t = this.caster,
        n = t.spriteScreenCenter,
        r = t.renderScale,
        i = .5 + .5 * Math.sin(this.t * this.estilo.pulso * Math.PI * 2);
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: t.currentTexture,
        time: this.t,
        power: (.3 + .45 * this.windup + .15 * i) * (this.applied ? 1.25 : 1),
        alpha: .9 * this.apagado
      }), this.aura.mesh.zIndex = e + .001
    }
    dibujarAro(n) {
      let i = this.applied ? this.sinceApply / l : -1;
      if (this.aro.visible = i >= 0 && i < 1, !this.aro.visible) return;
      let a = this.caster,
        o = r(i),
        s = this.estilo.cierra ? 2.4 - 1.4 * o : 1 + 1.8 * o,
        c = t.bodyRadius * a.sizeFactor * s,
        u = this.ctx.fx.camX,
        d = e(a.x, a.z, u),
        p = e(a.x, a.z + c, u),
        m = c * d.scale;
      this.aro.position.set(d.sx, a.spriteScreenCenter.y), this.aro.scale.set(m / f, Math.max(m * .3, Math.abs(d.sy - p.sy)) / f), this.aro.alpha = .9 * (1 - i), this.aro.zIndex = n + .002
    }
    dibujarDestello(e) {
      let t = this.applied ? this.sinceApply / .22 : -1;
      if (this.destello.visible = t >= 0 && t < 1, !this.destello.visible) return;
      let n = this.caster,
        r = n.spriteScreenCenter;
      this.destello.position.set(r.x, r.y), this.destello.scale.set(40 * pieceScale(n) * (1 + .5 * t) / 64), this.destello.alpha = .75 * (1 - t), this.destello.zIndex = e + .003
    }
    emitir(e) {
      let t = this.estilo;
      this.acc += e * t.ritmo;
      let n = i();
      for (; this.acc >= 1;) {
        --this.acc;
        let e = this.caster.spriteScreenCenter,
          r = this.caster.feetScreenPoint,
          i = this.caster.depthScale,
          a = Math.max(8 * i, r.y - e.y);
        this.ctx.fx.particles.spawn({
          texture: t.rayas ? n.streak : n.spark,
          x: e.x + o(-1.1, 1.1) * a,
          y: r.y - o(0, 1) * a,
          vy: -t.sube * o(.8, 1.2) * i,
          drag: t.rayas ? .2 : .6,
          life: t.rayas ? .35 : .8,
          scaleFrom: (t.rayas ? .18 : .1) * i,
          scaleTo: .02 * i,
          alphaFrom: .85,
          alphaTo: 0,
          tint: t.motas[Math.floor(o(0, t.motas.length))] ?? 16777215,
          blend: `add`,
          faceVelocity: t.rayas,
          stretch: t.rayas ? 2.4 : 1,
          depthScale: i
        })
      }
    }
  },
  m = {
    aura: {
      rim: [.92, .97, 1],
      haloNear: [.55, .72, .95],
      haloFar: [.32, .42, .7],
      veil: [.82, .9, 1]
    },
    motas: [14674687, 11125484, 16777215],
    ritmo: 12,
    sube: 30,
    aro: 13163775,
    cierra: !0,
    destello: 15660287,
    aplasta: [1.06, .9],
    pulso: 2
  },
  h = {
    aura: {
      rim: [.95, 1, .7],
      haloNear: [.45, .95, .35],
      haloFar: [.9, .85, .25],
      veil: [.75, 1, .55]
    },
    motas: [10351226, 15265920, 6280282],
    ritmo: 18,
    sube: 55,
    aro: 12120186,
    cierra: !1,
    destello: 15400880,
    aplasta: [.96, 1.08],
    pulso: 1.6
  },
  g = {
    aura: {
      rim: [1, .95, .7],
      haloNear: [1, .55, .15],
      haloFar: [.95, .2, .08],
      veil: [1, .75, .4]
    },
    motas: [16756810, 16769162, 16738858],
    ritmo: 30,
    rayas: !0,
    sube: 160,
    aro: 16752704,
    cierra: !0,
    destello: 16769184,
    aplasta: [1.03, .96],
    pulso: 6
  };
export {
  p as i, h as n, g as r, m as t
};
