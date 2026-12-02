import {
  ut as e
} from "/js/rules/regions.js";
import {
  a as t,
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  n as i,
  t as a
} from "/js/game/visual-random.js";
import {
  t as o
} from "/js/effects/body-shot.js";
import {
  a as s
} from "/js/effects/shot-particles.js";
import {
  n as c,
  s as l
} from "/js/effects/basics.js";
import {
  t as u
} from "/js/effects/dragon-pulse-art.js";
import {
  n as d
} from "/js/effects/dragon-tail-art.js";
var f = {
    cintas: [4061915, 16731596],
    violeta: 9392895,
    luz: 15789311,
    escamas: [4061915, 9392895, 16731596, 12100863]
  },
  p = {
    cuerpo: 15,
    estallido: 42,
    golpe: .42,
    helice: 8,
    giro: 2.6
  },
  m = class extends o {
    cola = p.golpe;
    orbe = this.pieza(new u);
    golpe = this.pieza(new u);
    acc = {
      cinta: 0,
      escama: 0
    };
    final = null;
    constructor(e, t) {
      super(e, t), e.fx.world.addChild(this.orbe.mesh, this.golpe.mesh)
    }
    enCarga(e, n, r) {
      for (this.orbe.draw({
          x: e.x,
          y: e.y,
          radius: p.cuerpo * e.s * t(n, 1.6) * .9,
          flow: 1,
          erode: 0,
          bright: .7 + .3 * n,
          ring: -1,
          time: this.time,
          alpha: 1
        }), this.acc.cinta += r * 40; this.acc.cinta >= 1;) {
        --this.acc.cinta;
        let t = a(0, Math.PI * 2),
          n = a(24, 36) * e.s,
          r = .22;
        this.ctx.fx.particles.spawn({
          texture: d(),
          x: e.x + Math.cos(t) * n,
          y: e.y + Math.sin(t) * n,
          vx: -Math.cos(t) * n / r,
          vy: -Math.sin(t) * n / r,
          life: r,
          scaleFrom: .22 * e.s,
          scaleTo: .08 * e.s,
          alphaFrom: .9,
          alphaTo: .3,
          tint: i(f.escamas),
          blend: `normal`,
          rotation: t + Math.PI / 2,
          depthScale: e.s
        })
      }
    }
    enVuelo(e, t) {
      let n = p.cuerpo * e.s;
      this.orbe.draw({
        x: e.x,
        y: e.y,
        radius: n,
        flow: 1,
        erode: 0,
        bright: 1,
        ring: -1,
        time: this.time,
        alpha: 1
      });
      let r = this.ctx.fx;
      for (this.acc.cinta += t * 90; this.acc.cinta >= 1;) {
        --this.acc.cinta;
        let t = this.time * p.giro * Math.PI * 2;
        for (let i = 0; i < 2; i++) {
          let a = Math.sin(t + i * Math.PI) * p.helice * e.s,
            o = e.x - e.ax * n * .9 + e.nx * a,
            s = e.y - e.ay * n * .9 + e.ny * a;
          r.particles.spawn({
            texture: d(),
            x: o,
            y: s,
            vx: -e.ax * 30 * e.s,
            vy: -e.ay * 30 * e.s,
            drag: 3,
            life: .32,
            scaleFrom: .2 * e.s,
            scaleTo: .05 * e.s,
            alphaFrom: .95,
            alphaTo: 0,
            tint: f.cintas[i] ?? f.violeta,
            blend: `normal`,
            rotation: e.ang + Math.PI / 2,
            depthScale: e.s
          })
        }
      }
      for (this.acc.escama += t * 18; this.acc.escama >= 1;) --this.acc.escama, r.particles.spawn({
        texture: d(),
        x: e.x + a(-n, n),
        y: e.y + a(-n, n),
        vx: -e.ax * a(20, 60) * e.s + a(-30, 30) * e.s,
        vy: a(-40, 0) * e.s,
        gravity: 160 * e.s,
        drag: 1.2,
        life: a(.4, .65),
        scaleFrom: .26 * e.s,
        scaleTo: .14 * e.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: i(f.escamas),
        blend: `normal`,
        rotation: a(0, 6.28),
        rotationSpeed: a(-9, 9),
        depthScale: e.s
      }), s(r, e.x - e.ax * n, e.y - e.ay * n, e.s, {
        tinte: f.violeta,
        luz: f.luz,
        tam: .22,
        vida: .28
      })
    }
    alGolpear(e) {
      this.final = {
        f: e,
        fuerza: 1
      }, this.escamasQueVuelan(e, 18), e.blanco && e.dano && e.blanco.flashTint(14140671, .22), this.ctx.fx.flash(11832575, .1, .1), this.ctx.fx.shake(2.8, .14)
    }
    alDisipar(e) {
      this.final = {
        f: e,
        fuerza: .55
      }, this.escamasQueVuelan(e, 8)
    }
    esconder() {
      this.orbe.hide()
    }
    despues(e, i) {
      let a = this.final;
      if (!a) return;
      let o = r(i / p.golpe);
      if (o >= 1) {
        this.golpe.hide();
        return
      }
      let s = t(Math.min(1, i / .1), 1.8);
      this.golpe.draw({
        x: a.f.x,
        y: a.f.y,
        radius: p.estallido * a.fuerza * a.f.s * (.45 + .55 * s),
        flow: -1,
        erode: n(Math.max(0, (o - .25) / .75)),
        bright: 1 - o * .6,
        ring: n(o) * 1.15,
        time: this.time,
        alpha: 1
      })
    }
    escamasQueVuelan(e, t) {
      for (let n = 0; n < t; n++) {
        let t = a(0, Math.PI * 2),
          n = a(80, 240) * e.s;
        this.ctx.fx.particles.spawn({
          texture: d(),
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n - 40 * e.s,
          gravity: 260 * e.s,
          drag: 1.5,
          life: a(.45, .7),
          scaleFrom: .3 * e.s,
          scaleTo: .12 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(f.escamas),
          blend: `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-10, 10),
          depthScale: e.s
        })
      }
    }
  },
  h = {
    ...e,
    ...l,
    ...c(m)
  };
export {
  h as
  default
};
