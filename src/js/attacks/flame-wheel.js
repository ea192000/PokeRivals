import {
  wt as e
} from "/js/rules/regions.js";
import {
  c as t,
  l as n,
  o as r
} from "/js/game/curves.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  a,
  yt as o
} from "/js/rules/rules.js";
import {
  n as s,
  t as c
} from "/js/game/visual-random.js";
import {
  c as l
} from "/js/effects/beam-shared.js";
import {
  a as u
} from "/js/effects/shot-particles.js";
import {
  n as d
} from "/js/effects/fire-spiral.js";
import {
  d as f,
  f as p,
  l as m,
  n as h,
  s as g
} from "/js/effects/charge-shared.js";
import {
  t as _
} from "/js/effects/loading.js";
import {
  t as v
} from "/js/effects/fire-cloak.js";
var y = {
    hondo: 14168074,
    naranja: 16742938,
    claro: 16760896,
    blanco: 16773824,
    brasa: 16734740,
    ceniza: 3811876
  },
  b = [16730640, 16751146, 16765024],
  x = {
    encendido: .2,
    cola: .35,
    radio: 34,
    lenguas: 14,
    giro: 18,
    estela: 6,
    llamas: 190,
    brasas: 60,
    rastro: 70,
    estallido: 1.9,
    sacudida: 5.5
  },
  S = class extends h {
    manto = new v;
    brillo;
    brasas = {
      ignite: 0
    };
    time = 0;
    acc = {
      llama: 0,
      brasa: 0,
      rastro: 0
    };
    finEn = null;
    constructor(e, t) {
      super(e, t), this.brillo = l(i().glow, y.naranja), e.fx.world.addChild(this.brillo, this.manto.mesh)
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      this.time += e;
      let t = this.regla.fase;
      (t === `carrera` || t === `impacto`) && this.caster.reproject();
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      if (this.ahogado) return !0;
      if (t === `aviso` ? this.aviso(e) : t === `carrera` ? this.rueda(e, 1) : (t === `impacto` || t === `recupera`) && this.rebote(e), t === `fin` && this.finEn === null && (this.finEn = this.time, this.soltarOyente()), this.finEn !== null) {
        let e = n(this.time - this.finEn, 0, x.cola);
        g(this.manto, this.caster, this.time, 1 - e, (1 - e) * .5, {
          x: 0,
          y: -9
        }), this.brillo.visible = !1
      }
      return this.finEn !== null && this.time - this.finEn >= x.cola
    }
    destroy() {
      this.soltarOyente(), this.manto.destroy(), this.brillo.destroy(), this.caster.isAlive && !this.caster.isRetired && this.caster.setSquash(1, 1)
    }
    alFase(e, n) {
      if (e === `ahogo`) this.ahogado = !0, this.manto.hide(), this.brillo.visible = !1, this.caster.isAlive && this.caster.setSquash(1, 1);
      else if (e === `golpe` && n) {
        let e = n.bodyScreenPoint,
          r = this.caster.bodyScreenPoint,
          a = (n.depthScale + this.caster.depthScale) / 2,
          o = t(r.x, e.x, .6),
          l = t(r.y, e.y, .6);
        d(this.ctx.fx, o, l, a, x.estallido), this.ctx.fx.particles.spawn({
          texture: i().ring,
          x: o,
          y: l,
          life: .36,
          scaleFrom: .3 * a,
          scaleTo: 2.2 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: y.naranja,
          blend: `add`,
          depthScale: a
        }), this.ctx.fx.particles.spawn({
          texture: i().ring,
          x: o,
          y: l,
          life: .28,
          scaleFrom: .2 * a,
          scaleTo: 1.4 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: y.claro,
          blend: `add`,
          depthScale: a
        });
        for (let e = 0; e < 26; e++) u(this.ctx.fx, o + c(-14, 14) * a, l + c(-6, 10) * a, a, {
          tinte: s([y.naranja, y.hondo, y.claro]),
          luz: y.blanco,
          tam: .38,
          vida: .6,
          sube: 3
        });
        this.ctx.fx.shake(x.sacudida, .2), this.ctx.fx.flash(16752704, .1, .1), n.flashTint(16747069, .22)
      } else if (e === `fallo`) {
        let e = this.caster.bodyScreenPoint;
        d(this.ctx.fx, e.x, e.y, this.caster.depthScale, .5)
      }
    }
    aviso(e) {
      let t = r(n(this.t, 0, x.encendido));
      this.caster.setSquash(1 + .08 * t, 1 - .14 * t), g(this.manto, this.caster, this.time, t, .4 + .4 * t, {
        x: 0,
        y: -7
      }), m(this.ctx, this.caster, this.brasas, 40, b, e), this.rueda(e, .35 + .35 * t, !1)
    }
    rueda(e, t, n = !0) {
      let r = this.ctx.fx,
        i = this.caster.spriteScreenCenter,
        a = this.caster.depthScale,
        o = f(this.pos, this.dir, r.camX);
      n && (this.caster.setSquash(.9 + .06 * Math.abs(Math.sin(this.time * 22)), 1.06), g(this.manto, this.caster, this.time, 1, .75, p(this.pos, this.dir, r.camX, 10))), this.brillo.visible = !0, this.brillo.position.set(i.x, i.y), this.brillo.scale.set(.85 * a * (.8 + .2 * t)), this.brillo.alpha = (.45 + .1 * Math.sin(this.time * 30)) * t;
      let l = x.radio * a * (.75 + .25 * t),
        d = o.x >= 0 ? 1 : -1,
        m = x.giro * d;
      this.arosYLenguas(i, a, l, m, d, t);
      let h = this.caster.feetScreenPoint;
      for (this.acc.llama += e * x.llamas * t; this.acc.llama >= 1;) {
        --this.acc.llama;
        let e = c(0, Math.PI * 2);
        u(r, i.x + Math.cos(e) * l - o.x * 6 * a, i.y + Math.sin(e) * l - o.y * 6 * a, a, {
          tinte: s([y.naranja, y.hondo, y.claro]),
          luz: y.blanco,
          tam: .3,
          vida: .38,
          sube: .9
        })
      }
      n && (this.rastro(e, h, a), this.brasasDelPiso(e, h, o, a))
    }
    arosYLenguas(e, t, n, r, a, o) {
      let s = this.ctx.fx,
        c = i();
      for (let [i, a, l] of [
          [2.1, y.naranja, .75],
          [1.45, y.claro, .55]
        ]) s.particles.spawn({
        texture: c.ring,
        x: e.x,
        y: e.y,
        life: .05,
        scaleFrom: n * i / 128,
        scaleTo: n * i / 128,
        alphaFrom: l * o,
        alphaTo: l * .55 * o,
        tint: a,
        blend: `add`,
        rotation: this.time * r,
        depthScale: t
      });
      let l = [y.blanco, y.claro, y.claro, y.naranja, y.naranja, y.hondo];
      for (let i = 0; i < x.lenguas; i++)
        for (let u = 0; u < x.estela; u++) {
          let d = this.time * r + i * Math.PI * 2 / x.lenguas - u * .12 * a;
          s.particles.spawn({
            texture: c.glow,
            x: e.x + Math.cos(d) * n,
            y: e.y + Math.sin(d) * n,
            life: .05,
            scaleFrom: (.22 - u * .03) * t * o,
            scaleTo: .04 * t,
            alphaFrom: (1 - u * .14) * o,
            alphaTo: 0,
            tint: l[u] ?? y.hondo,
            blend: `add`,
            depthScale: t
          })
        }
    }
    brasasDelPiso(e, t, n, r) {
      let a = this.ctx.fx,
        o = i();
      for (this.acc.brasa += e * x.brasas; this.acc.brasa >= 1;) --this.acc.brasa, a.particles.spawn({
        texture: o.spark,
        x: t.x + c(-6, 6) * r,
        y: t.y + c(-2, 2) * r,
        vx: -n.x * c(20, 60) * r,
        vy: -c(10, 50) * r,
        gravity: 300 * r,
        drag: 1.5,
        life: c(.3, .6),
        scaleFrom: c(.08, .14) * r,
        scaleTo: .02 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s(b),
        blend: `add`,
        depthScale: r
      }), c(0, 1) < .25 && a.smoke.spawn({
        texture: o.puff,
        x: t.x,
        y: t.y - 3 * r,
        vx: -n.x * 30 * r,
        vy: -c(15, 35) * r,
        drag: 1.8,
        life: c(.45, .7),
        scaleFrom: .16 * r,
        scaleTo: .45 * r,
        alphaFrom: .35,
        alphaTo: 0,
        tint: y.ceniza,
        rotation: c(0, 6.28),
        depthScale: r
      })
    }
    rastro(e, t, n) {
      for (this.acc.rastro += e * x.rastro; this.acc.rastro >= 1;) --this.acc.rastro, u(this.ctx.fx, t.x + c(-10, 10) * n, t.y + c(-3, 3) * n, n, {
        tinte: s([y.naranja, y.hondo]),
        luz: y.claro,
        tam: .26,
        vida: .7,
        sube: .5
      })
    }
    rebote(e) {
      let i = r(n(this.t, 0, .2));
      this.caster.setSquash(t(1.14, 1, i), t(.84, 1, i)), g(this.manto, this.caster, this.time, .6, .4, {
        x: 0,
        y: -9
      }), this.rueda(e, .4 * (1 - i), !1)
    }
  },
  C = {
    ...e,
    ...a(o.aviso, 600)
  },
  w = _(C, S);
export {
  w as
  default
};
