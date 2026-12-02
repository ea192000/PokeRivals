import {
  Pt as e
} from "/js/rules/regions.js";
import {
  Bt as t,
  c as n,
  l as r,
  o as i
} from "/js/game/curves.js";
import {
  t as a
} from "/js/game/textures.js";
import {
  a as o,
  vt as s
} from "/js/rules/rules.js";
import {
  t as c
} from "/js/game/visual-random.js";
import {
  c as l
} from "/js/effects/beam-shared.js";
import {
  d as u,
  n as d
} from "/js/effects/charge-shared.js";
import {
  t as f
} from "/js/effects/loading.js";
var p = {
    piedra: 10521196,
    piedraClara: 14206628,
    polvo: 14271392,
    polvoOscuro: 10257510,
    blanco: 16777215,
    calor: [15259832, 16757594, 16738858]
  },
  m = .35,
  h = class extends d {
    brillo;
    racha;
    time = 0;
    acc = 0;
    finEn = null;
    constructor(e, t) {
      super(e, t), this.racha = this.caster.menores.rachaDeRodar, this.brillo = l(a().glow, this.calor), e.fx.world.addChild(this.brillo)
    }
    get calor() {
      return p.calor[Math.min(this.racha, p.calor.length - 1)] ?? p.piedraClara
    }
    get fuerza() {
      return this.racha / Math.max(1, t.racha)
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      this.time += e;
      let t = this.regla.fase;
      (t === `carrera` || t === `impacto`) && this.caster.reproject();
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      return this.ahogado ? !0 : (t === `aviso` ? this.aviso() : t === `carrera` ? this.rueda(e) : this.brillo.visible = !1, t === `impacto` && this.rebote(), t === `fin` && this.finEn === null && (this.finEn = this.time, this.soltarOyente()), this.finEn !== null && this.time - this.finEn >= m)
    }
    destroy() {
      this.soltarOyente(), this.brillo.destroy(), this.caster.isAlive && !this.caster.isRetired && this.caster.setSquash(1, 1)
    }
    alFase(e, t) {
      if (e === `ahogo`) this.ahogado = !0, this.brillo.visible = !1, this.caster.isAlive && this.caster.setSquash(1, 1);
      else if (e === `carrera`) {
        let e = this.caster.feetScreenPoint;
        this.polvo(e.x, e.y, this.caster.depthScale, 6, .5, 110), this.ctx.fx.shake(1.6, .06)
      } else if (e === `golpe` && t) this.choque(t);
      else if (e === `fallo`) {
        let e = this.caster.feetScreenPoint;
        this.polvo(e.x, e.y, this.caster.depthScale, 5, .45, 80)
      }
    }
    aviso() {
      let e = i(r(this.t, 0, s.aviso));
      this.caster.setSquash(1 + .08 * e, 1 - .14 * e);
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      if (this.ponerBrillo(t.x, t.y, n, .5 + .5 * e, .4 * e), c(0, 1) < .5) {
        let e = this.caster.feetScreenPoint,
          t = c(0, Math.PI * 2),
          r = 26 * n;
        this.ctx.fx.smoke.spawn({
          texture: a().puff,
          x: e.x + Math.cos(t) * r,
          y: e.y + Math.sin(t) * r * .4,
          vx: -Math.cos(t) * 60 * n,
          vy: -Math.sin(t) * 24 * n,
          drag: 3,
          life: .3,
          scaleFrom: .14 * n,
          scaleTo: .06 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: p.polvo,
          rotation: t,
          depthScale: n
        })
      }
    }
    rueda(e) {
      let t = a(),
        n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale,
        i = u(this.pos, this.dir, this.ctx.fx.camX),
        o = Math.atan2(i.y, i.x);
      this.caster.setSquash(.9 + .06 * Math.abs(Math.sin(this.time * 22)), 1.06), this.ponerBrillo(n.x, n.y, r, 1 + .4 * this.fuerza, .4 + .2 * this.fuerza);
      let s = (22 + 6 * this.fuerza) * r,
        l = Math.cos(o) >= 0 ? 1 : -1,
        d = (16 + 6 * this.fuerza) * l;
      for (let e = 0; e < 12; e++)
        for (let i = 0; i < 3; i++) {
          let a = this.time * d + e * Math.PI * 2 / 12 - i * .14 * l;
          this.ctx.fx.particles.spawn({
            texture: t.glow,
            x: n.x + Math.cos(a) * s,
            y: n.y + Math.sin(a) * s,
            life: .05,
            scaleFrom: (.13 - i * .03) * r,
            scaleTo: .04 * r,
            alphaFrom: (e % 3 == 0 ? 1 : .7) * (1 - i * .3),
            alphaTo: 0,
            tint: e % 3 == 0 ? this.calor : p.piedraClara,
            blend: `add`,
            depthScale: r
          })
        }
      for (this.ctx.fx.particles.spawn({
          texture: t.ring,
          x: n.x,
          y: n.y,
          life: .05,
          scaleFrom: s * 2.1 / 128,
          scaleTo: s * 2.1 / 128,
          alphaFrom: .5,
          alphaTo: .3,
          tint: this.calor,
          blend: `add`,
          rotation: this.time * d,
          depthScale: r
        }), this.acc += e * (30 + 20 * this.fuerza); this.acc >= 1;) --this.acc, c(0, 1) < .5 && this.piedrita(this.caster.feetScreenPoint.x, this.caster.feetScreenPoint.y, r, o + Math.PI), c(0, 1) < .4 && this.polvo(this.caster.feetScreenPoint.x, this.caster.feetScreenPoint.y, r, 1, .4, 30)
    }
    rebote() {
      let e = i(r(this.t, 0, s.impacto));
      this.caster.setSquash(n(1.14, 1, e), n(.84, 1, e))
    }
    choque(e) {
      let t = this.ctx.fx,
        r = a(),
        i = e.bodyScreenPoint,
        o = this.caster.bodyScreenPoint,
        s = (e.depthScale + this.caster.depthScale) / 2,
        l = n(o.x, i.x, .6),
        u = n(o.y, i.y, .6),
        d = 1 + .5 * this.fuerza;
      t.particles.spawn({
        texture: r.glow,
        x: l,
        y: u,
        life: .2,
        scaleFrom: 1.1 * s * d,
        scaleTo: .3 * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: this.calor,
        blend: `add`,
        depthScale: s
      }), t.particles.spawn({
        texture: r.glow,
        x: l,
        y: u,
        life: .1,
        scaleFrom: .5 * s * d,
        scaleTo: .1 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: p.blanco,
        blend: `add`,
        depthScale: s
      }), t.particles.spawn({
        texture: r.ring,
        x: l,
        y: u,
        life: .3,
        scaleFrom: .2 * s,
        scaleTo: 1.4 * s * d,
        alphaFrom: .85,
        alphaTo: 0,
        tint: this.calor,
        blend: `add`,
        depthScale: s
      });
      let f = e.bodyScreenPoint;
      for (let e = 0; e < 12 + 6 * this.racha; e++) this.piedrita(l, u, s, c(-Math.PI, 0), 1.4);
      this.polvo(f.x, u + 14 * s, s, 6 + 2 * this.racha, .55, 130), this.racha > 0 && t.flash(16773336, .06 + .04 * this.racha, .08), t.shake(3 + 2.2 * this.racha, .12 + .04 * this.racha), e.flashTint(this.calor, .12)
    }
    ponerBrillo(e, t, n, r, i) {
      this.brillo.visible = i > .01, this.brillo.position.set(e, t), this.brillo.scale.set(.5 * n * r), this.brillo.alpha = i * (.85 + .15 * Math.sin(this.time * 30))
    }
    piedrita(e, t, n, r, i = 1) {
      let o = r + c(-.6, .6),
        s = c(100, 220) * n * i;
      this.ctx.fx.particles.spawn({
        texture: a().spark,
        x: e,
        y: t,
        vx: Math.cos(o) * s,
        vy: Math.sin(o) * s - 90 * n,
        gravity: 820 * n,
        drag: 1,
        life: c(.3, .55),
        scaleFrom: c(.08, .15) * n,
        scaleTo: .04 * n,
        alphaFrom: 1,
        alphaTo: .2,
        tint: c(0, 1) < .5 ? p.piedra : p.polvoOscuro,
        blend: `normal`,
        rotation: c(0, 6.28),
        rotationSpeed: c(-12, 12),
        depthScale: n
      })
    }
    polvo(e, t, n, r, i, o) {
      for (let s = 0; s < r; s++) {
        let r = c(0, Math.PI * 2);
        this.ctx.fx.smoke.spawn({
          texture: a().puff,
          x: e + c(-8, 8) * n,
          y: t + c(-3, 3) * n,
          vx: Math.cos(r) * o * c(.3, 1) * n,
          vy: -c(10, 40) * n,
          drag: 2.4,
          life: c(.4, .65),
          scaleFrom: .14 * n,
          scaleTo: .46 * n,
          alphaFrom: i,
          alphaTo: 0,
          tint: s % 2 ? p.polvoOscuro : p.polvo,
          rotation: c(0, 6.28),
          rotationSpeed: c(-1, 1),
          depthScale: n
        })
      }
    }
  },
  g = {
    ...e,
    ...o(s.aviso, 560)
  },
  _ = f(g, h);
export {
  _ as
  default
};
