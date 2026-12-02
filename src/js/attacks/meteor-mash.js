import { prMeteoro as e, prMeteorMash as t } from "/js/rules/regions.js";
import { gt as n, o as r, vt as i, t as a } from "/js/game/curves.js";
import { t as o } from "/js/game/textures.js";
import { g as s, t as c } from "/js/rules/rules.js";
import { i as l } from "/js/effects/beam-shared.js";
import { t as u } from "/js/effects/rise-on-hit.js";
import { n as d, t as f } from "/js/effects/power-light.js";
import { t as p } from "/js/effects/elemental-punch.js";
import { t as m } from "/js/effects/punch.js";
import { r as h, s as g } from "/js/effects/hoenn-fist-bursts.js";
var _ = {
    alza: .5,
    stop: .07,
    vanish: .2,
    burstRadius: 44,
    burstTime: .55,
    tail: 220,
    shards: 56,
    tajos: 18,
    destellos: 34,
    estela: 70,
    estelaVida: .22
  },
  v = {
    blanco: 15922943,
    frio: 12111344,
    plata: 9413570,
    hondo: 3820134
  },
  y = class extends p {
    fist = new g;
    burst = new h;
    acc = {
      tail: 0,
      estela: 0,
      destellos: 0
    };
    end = null;
    impact = null;
    lastDs = 1;
    luz;
    constructor(e, t) {
      super(e, t, 13162224), this.host.addChild(this.fist.mesh), e.fx.world.addChild(this.burst.mesh), this.luz = new d(e, t.caster, {
        halo: v.frio,
        nucleo: v.blanco,
        sombra: 658968
      }, f.casi), this.start()
    }
    onCharge(e, t, n) {
      let i = _.alza * r(n) * t.r,
        a = {
          ...t,
          y: t.y - i,
          x: t.x - t.dx * i * .5
        };
      this.drawFist(a, .3 + .7 * r(n), 0, 0, .3 + .4 * n, 1), this.luz.cargar(n), this.emitDestellos(e, a, n), Math.random() < e * 8 * n && this.ctx.fx.shake(.5 + 1.2 * n * n, .05)
    }
    onLunge(e, t, n) {
      this.luz.soltar();
      let i = _.alza * (1 - r(Math.min(1, n * 1.6))) * t.r,
        a = {
          ...t,
          y: t.y - i
        },
        o = Math.sin(Math.min(1, n * 1.4) * Math.PI * .5);
      this.drawFist(a, 1, o, 0, .6 + .4 * n, 1), this.emitTail(e, a)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(14674175, .28), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.ctx.fx.shake(7, .1), this.luz.impactar(e.pos, l(e) * .6, (t?.dano ?? 0) > 0)
    }
    onMiss(e) {
      this.luz.soltar(), this.end = {
        at: this.time,
        o: e,
        kind: `miss`
      }
    }
    onChoke(e) {
      this.luz.cortar(), this.end = {
        at: this.time,
        o: e,
        kind: `choke`
      }
    }
    updateAfter(e) {
      let t = this.luz.update(e);
      return t = this.updateEnd() || t, t = this.updateImpact() || t, t
    }
    dispose() {
      this.fist.destroy(), this.burst.destroy(), this.luz.destroy()
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = _,
        n = this.time - e.at,
        r = e.o;
      if (e.kind === `hit` && n < t.stop) return this.drawFist(r, 1, 0, .05, 1, 1), !0;
      e.kind === `hit` && !this.impact && this.explode(r);
      let i = a((n - (e.kind === `hit` ? t.stop : 0)) / t.vanish);
      return i >= 1 ? (this.fist.hide(), !1) : (this.drawFist(r, 1 - .35 * i, e.kind === `miss` ? .4 * (1 - i) : 0, (e.kind === `hit` ? .3 : .6) * i + (e.kind === `hit` ? .1 : 0), .5 * (1 - i), 1 - i), !0)
    }
    explode(e) {
      this.impact = {
        at: this.time,
        x: e.x,
        y: e.y,
        s: e.s,
        dx: e.dx,
        dy: e.dy
      }, this.emitShards(e), this.emitTajos(e), this.ctx.fx.shake(12, .26)
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = _,
        n = (this.time - e.at) / t.burstTime;
      return this.burst.draw({
        x: e.x,
        y: e.y,
        radius: t.burstRadius * e.s,
        squash: .86,
        dirX: e.dx,
        dirY: e.dy,
        k: n,
        time: this.time,
        alpha: 1
      }), this.burst.mesh.zIndex = 1e6, n < 1
    }
    drawFist(e, t, n, r, i, a) {
      this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: e.ejes,
        mirror: this.mirror,
        power: t,
        smear: n,
        burst: r,
        heat: i,
        time: this.time,
        alpha: a
      }), this.sortFist(this.fist.mesh, e)
    }
    emitDestellos(e, t, n) {
      let r = o(),
        i = this.ds;
      for (this.acc.destellos += e * _.destellos * (.3 + .7 * n); this.acc.destellos >= 1;) {
        --this.acc.destellos;
        let e = Math.random() * Math.PI * 2,
          n = t.r * (1.4 + Math.random() * 1.2),
          a = .18 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n / a,
          vy: -Math.sin(e) * n / a,
          life: a,
          scaleFrom: .12 * i,
          scaleTo: .03,
          alphaFrom: .9,
          alphaTo: .2,
          tint: Math.random() < .5 ? v.blanco : v.frio,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i
        })
      }
    }
    emitTail(e, t) {
      let n = o(),
        r = this.ds;
      for (this.acc.estela += e * _.estela; this.acc.estela >= 1;) {
        --this.acc.estela;
        let e = t.r * Math.random() * 1.4;
        this.ctx.fx.particles.spawn({
          texture: n.glow,
          x: t.x - t.dx * e,
          y: t.y - t.dy * e,
          vx: -t.dx * 40 * r,
          vy: -t.dy * 40 * r,
          drag: 3,
          life: _.estelaVida,
          scaleFrom: t.r * 2.4 / 128,
          scaleTo: t.r * .6 / 128,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .4 ? v.blanco : v.frio,
          blend: `add`,
          depthScale: r
        })
      }
      for (this.acc.tail += e * _.tail; this.acc.tail >= 1;) {
        --this.acc.tail;
        let e = t.r * (.6 + Math.random() * 2.2),
          i = (Math.random() - .5) * t.r * 1.1,
          a = t.x - t.dx * e - t.dy * i,
          o = t.y - t.dy * e + t.dx * i,
          s = (80 + Math.random() * 120) * r;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: a,
          y: o,
          vx: -t.dx * s,
          vy: -t.dy * s + 20 * r,
          gravity: 160 * r,
          drag: 2.5,
          life: .18 + Math.random() * .14,
          scaleFrom: .1 * r,
          scaleTo: .02,
          alphaFrom: .95,
          alphaTo: 0,
          tint: Math.random() < .35 ? v.blanco : v.frio,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        })
      }
    }
    emitTajos(e) {
      let t = o(),
        n = this.ds,
        r = Math.atan2(e.dy, e.dx);
      this.ctx.fx.particles.burst(_.tajos, () => {
        let i = r + (Math.random() - .5) * 2.6,
          a = (280 + Math.random() * 300) * n;
        return {
          texture: t.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a,
          drag: 6,
          life: .14 + Math.random() * .1,
          scaleFrom: .38 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? v.blanco : v.frio,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        }
      }), this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: e.x,
        y: e.y,
        life: .16,
        scaleFrom: .9 * n,
        scaleTo: .3 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: v.frio,
        blend: `add`,
        depthScale: n
      })
    }
    emitShards(e) {
      let t = o(),
        n = this.ds;
      for (let r = 0; r < _.shards; r++) {
        let r = Math.atan2(e.dy, e.dx) + (Math.random() - .5) * 3.2,
          i = (180 + Math.random() * 300) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 80 * n,
          gravity: 420 * n,
          drag: 1.8,
          life: .3 + Math.random() * .25,
          scaleFrom: .15 * n,
          scaleTo: .03,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .3 ? v.blanco : Math.random() < .6 ? v.plata : v.hondo,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        })
      }
      for (let r = 0; r < 10; r++) {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .6 - 15 * n,
          drag: 2,
          life: .5 + Math.random() * .3,
          scaleFrom: .2 * n,
          scaleTo: .55 * n,
          alphaFrom: .4,
          alphaTo: 0,
          tint: 5923960,
          rotation: Math.random() * 6.28,
          depthScale: n
        })
      }
    }
  },
  b = class {
    regla;
    soltar;
    constructor(e, t) {
      this.regla = t, this.soltar = i(e).escuchar(n => {
        n.tipo === `fase` && n.proceso === t.id && n.nombre === `golpe` && (n.dano ?? 0) > 0 && u(e, t.caster, t.move)
      })
    }
    update() {
      return this.regla.fase === `done` && (this.soltar(), !0)
    }
    destroy() {
      this.soltar()
    }
  },
  x = s({
    tiempos: e
  });

function S(e, t, r, i, a) {
  return x(e, t, r, i, t => {
    a?.(t), n(e).add(new b(e, t))
  })
}
var C = {
  ...t,
  cast: (e, t, n, r) => S(e, t, n, r),
  bot: c,
  cast: (e, t, n, r) => S(e, t, n, r, t => e.fx.add(new y(e, t))),
  indicator: m(y, {
    tiempos: e
  }).indicator
};
export {
  C as
  default
};