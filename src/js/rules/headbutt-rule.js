import {
  ja as e,
  oi as t
} from "/js/rules/regions.js";
import {
  D as n,
  a as r,
  l as i,
  o as a,
  vt as o
} from "/js/game/curves.js";
import {
  t as s
} from "/js/game/textures.js";
import {
  $ as c,
  E as l,
  Q as u,
  nt as d,
  tt as f,
  y as p
} from "/js/rules/rules.js";
import {
  t as m
} from "/js/game/battle-events.js";
import {
  t as h
} from "/js/effects/shot-particles.js";
import {
  d as g
} from "/js/effects/charge-shared.js";
import {
  n as _,
  t as v
} from "/js/effects/headbutt-art.js";
var y = {
    core: 16777215,
    hot: 16775132,
    gold: 16766067,
    amber: 16752189,
    dust: 14271392,
    dustDark: 12098680,
    flash: 16774358,
    text: 16773577
  },
  b = {
    core: 16777215,
    hot: 15126783,
    gold: 11563263,
    amber: 7352560,
    dust: 11047128,
    dustDark: 8018608,
    flash: 14863615,
    text: 14205183
  },
  x = {
    headHeight: 1.6,
    bonkRadius: 3.2,
    bonkTime: .36,
    floorRadius: 3.4,
    floorTime: .45,
    fade: .16,
    poseCharge: .15,
    poseLunge: .55
  },
  S = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    c;
    shell;
    bonk;
    floorBonk;
    pendientes = [];
    soltarOyente;
    time = 0;
    shellTime = 0;
    fadeFrom = -1;
    bonkStart = -1;
    bonkAt = {
      x: 0,
      y: 0,
      scale: 1
    };
    floorAt = {
      x: 0,
      y: 0,
      scale: 1
    };
    unsquashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio;
      let n = t.move.tipo === `psychic` ? `psiquica` : `normal`;
      this.c = n === `psiquica` ? b : y, this.shell = new _(void 0, n), this.bonk = new v(void 0, n), this.floorBonk = new v(void 0, n), e.fx.world.addChild(this.shell.mesh, this.bonk.mesh), e.fx.floor.addChild(this.floorBonk.mesh), this.soltarOyente = o(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get dir() {
      return this.regla.dir
    }
    get k() {
      return this.regla.k
    }
    get origin() {
      return this.regla.fase === `charge` ? this.caster.pos : this.regla.origen
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fase !== `stuck` && (this.shellTime += e), t.fin?.tipo === `ahogo`) return this.shell.hide(), this.unsquash(), this.soltarOyente(), !0;
      t.fase !== `charge` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (t.fase) {
        case `charge`: {
          let e = i(t.tFase, 0, u.carga);
          this.drawShell(r(e, 1.8), .2 * e), this.caster.setSquash(1 - .1 * a(e), 1 + .06 * a(e)), this.emitGather(e);
          break
        }
        case `lunge`:
          this.drawShell(1, .3), this.emitStreaks();
          break;
        case `stuck`:
          this.drawShell(1, 1);
          break;
        case `recover`:
        case `done`:
          this.drawShellFade()
      }
      this.drawBonk(), t.fase === `done` && (this.unsquash(), this.soltarOyente());
      let n = this.fadeFrom >= 0 && this.time - this.fadeFrom >= x.fade,
        o = this.bonkStart < 0 || this.time - this.bonkStart >= x.floorTime;
      return t.fase === `done` && n && o
    }
    destroy() {
      this.soltarOyente(), this.unsquash(), this.shell.destroy(), this.bonk.destroy(), this.floorBonk.destroy()
    }
    alFase(e) {
      e === `lunge` ? (this.caster.setSquash(1, 1), this.emitFloorPuff(8, 110)) : e === `golpe` ? this.onStrike() : e === `fallo` ? this.emitPuff(!1) : e === `recover` && (this.fadeFrom = this.time)
    }
    onStrike() {
      let e = this.regla.fin?.golpe;
      if (!e) return;
      let t = e.a;
      e.out && e.out.dano > 0 && e.retrocede && (t.reproject(), this.ctx.fx.floatingText(n(t), m().retrocede, this.c.text, t.depthScale));
      let r = this.headScreen();
      this.bonkAt = r ?? {
        x: t.bodyScreenPoint.x,
        y: t.bodyScreenPoint.y,
        scale: t.depthScale
      };
      let i = t.feetScreenPoint;
      this.floorAt = {
        x: i.x,
        y: i.y,
        scale: t.depthScale
      }, this.bonkStart = this.time, this.ctx.fx.shake(7, .2), this.ctx.fx.flash(this.c.flash, .16, .1), this.c === b && this.ondasPsiquicas(), this.emitPuff(!0), this.emitImpactDust(t)
    }
    ondasPsiquicas() {
      let {
        x: e,
        y: t,
        scale: n
      } = this.bonkAt;
      h(this.ctx.fx, e, t, n, {
        tinte: this.c.amber,
        desde: .3,
        hasta: 2.1,
        vida: .36,
        alfa: .9,
        normal: !0
      }), h(this.ctx.fx, e, t, n, {
        tinte: this.c.gold,
        desde: .2,
        hasta: 1.5,
        vida: .3,
        alfa: .85
      }), h(this.ctx.fx, e, t, n, {
        tinte: this.c.hot,
        desde: .1,
        hasta: 1,
        vida: .22,
        alfa: .8
      })
    }
    unsquash() {
      this.unsquashed || (this.unsquashed = !0, this.caster.isRetired || this.caster.setSquash(1, 1))
    }
    screenAxis() {
      return g(this.caster, this.dir, this.ctx.fx.camX)
    }
    headScreen() {
      if (!this.caster.isAlive) return null;
      let t = d(this.origin, this.dir, this.alcance, this.k).cabeza,
        n = e(t.x, t.z, this.ctx.fx.camX),
        r = (this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y) * x.headHeight;
      return {
        x: n.sx,
        y: n.sy - Math.max(8 * n.scale, r),
        scale: n.scale
      }
    }
    drawShell(e, t) {
      let n = this.headScreen();
      if (!n || e <= 0) {
        this.shell.hide();
        return
      }
      let r = this.screenAxis();
      this.shell.draw({
        cx: n.x,
        cy: n.y,
        axisX: r.x,
        axisY: r.y,
        radius: this.radio * n.scale,
        foreshorten: r.foreshorten,
        time: this.shellTime,
        power: e,
        boost: t,
        alpha: 1
      })
    }
    drawShellFade() {
      if (this.fadeFrom < 0) return;
      let e = i(this.time, this.fadeFrom, this.fadeFrom + x.fade);
      if (e >= 1) {
        this.shell.hide();
        return
      }
      let t = this.headScreen();
      if (!t) {
        this.shell.hide();
        return
      }
      let n = this.screenAxis();
      this.shell.draw({
        cx: t.x,
        cy: t.y,
        axisX: n.x,
        axisY: n.y,
        radius: this.radio * t.scale * (1 + .5 * e),
        foreshorten: n.foreshorten,
        time: this.shellTime,
        power: 1 - e * .4,
        boost: .3,
        alpha: (1 - e) * (1 - e)
      })
    }
    drawBonk() {
      if (this.bonkStart < 0) {
        this.bonk.hide(), this.floorBonk.hide();
        return
      }
      let e = this.time - this.bonkStart,
        t = this.screenAxis(),
        n = this.radio * this.bonkAt.scale;
      this.bonk.draw({
        cx: this.bonkAt.x,
        cy: this.bonkAt.y,
        axisX: t.x,
        axisY: t.y,
        radius: n * x.bonkRadius,
        foreshorten: t.foreshorten,
        time: this.time,
        progress: e / x.bonkTime
      }), this.floorBonk.draw({
        cx: this.floorAt.x,
        cy: this.floorAt.y,
        axisX: 1,
        axisY: 0,
        radius: this.radio * this.floorAt.scale * x.floorRadius,
        foreshorten: 1,
        time: this.time,
        progress: e / x.floorTime,
        floor: .36
      })
    }
    emitGather(e) {
      let t = this.headScreen();
      if (!t || Math.random() > .8) return;
      let n = s(),
        r = t.scale;
      for (let i = 0; i < 2; i++) {
        let i = Math.random() * Math.PI * 2,
          a = (30 + Math.random() * 18) * r,
          o = .12;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x + Math.cos(i) * a,
          y: t.y + Math.sin(i) * a,
          vx: -Math.cos(i) * (a / o),
          vy: -Math.sin(i) * (a / o),
          life: o,
          scaleFrom: .2 * r,
          scaleTo: .06 * r,
          alphaFrom: .3,
          alphaTo: .9 * e + .1,
          tint: this.c.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        })
      }
    }
    emitStreaks() {
      let e = this.headScreen();
      if (!e) return;
      let t = s(),
        n = e.scale,
        r = this.screenAxis(),
        i = this.radio * n;
      for (let a = 0; a < 3; a++) {
        let a = (Math.random() - .5) * 3 * i,
          o = (260 + Math.random() * 200) * n;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: e.x - r.y * a - r.x * i,
          y: e.y + r.x * a - r.y * i,
          vx: -r.x * o,
          vy: -r.y * o,
          drag: 4,
          life: .14 + Math.random() * .08,
          scaleFrom: .42 * n,
          scaleTo: .1 * n,
          alphaFrom: .7,
          alphaTo: 0,
          tint: this.c.core,
          faceVelocity: !0,
          stretch: 3,
          depthScale: n
        })
      }
    }
    emitPuff(e) {
      let t = this.headScreen();
      if (!t) return;
      let n = s(),
        r = t.scale,
        i = this.screenAxis(),
        a = this.radio * r,
        o = t.x + i.x * a * .6,
        c = t.y + i.y * a * .6,
        l = e ? 1 : .35;
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: o,
        y: c,
        life: e ? .22 : .16,
        scaleFrom: a / 64 * 2,
        scaleTo: a / 64 * (e ? 4.2 : 2.6),
        alphaFrom: e ? .9 : .5,
        alphaTo: 0,
        tint: this.c.hot,
        blend: `add`,
        depthScale: r
      });
      let u = Math.atan2(i.y, i.x);
      this.ctx.fx.particles.burst(Math.round(22 * l), () => {
        let e = Math.random() < .75 ? u + (Math.random() - .5) * 2.6 : Math.random() * Math.PI * 2,
          t = (220 + Math.random() * 280) * r;
        return {
          texture: n.streak,
          x: o,
          y: c,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .8 - 30 * r,
          drag: 4.5,
          life: .18 + Math.random() * .14,
          scaleFrom: .5 * r,
          scaleTo: .1 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? this.c.core : this.c.gold,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(Math.round(14 * l), () => {
        let e = Math.random() * Math.PI * 2,
          t = (60 + Math.random() * 140) * r;
        return {
          texture: n.disc,
          x: o,
          y: c,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 70 * r,
          gravity: 240 * r,
          drag: .8,
          life: .4 + Math.random() * .3,
          scaleFrom: .04 * r,
          scaleTo: .012 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: this.c.gold,
          blend: `add`,
          depthScale: r
        }
      })
    }
    emitImpactDust(e) {
      let t = s(),
        n = e.feetScreenPoint,
        r = e.depthScale,
        i = this.screenAxis();
      this.ctx.fx.smoke.burst(16, e => {
        let a = e / 16 * Math.PI * 2 + Math.random() * .3,
          o = (120 + Math.random() * 110) * r;
        return {
          texture: t.puff,
          x: n.x + Math.cos(a) * 6 * r,
          y: n.y + Math.sin(a) * 2 * r,
          vx: Math.cos(a) * o + i.x * 50 * r,
          vy: Math.sin(a) * o * .35 - 12 * r,
          drag: 3.2,
          life: .55 + Math.random() * .3,
          scaleFrom: .16 * r,
          scaleTo: .55 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? this.c.dust : this.c.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      })
    }
    emitFloorPuff(e, t) {
      let n = s(),
        r = this.caster.feetScreenPoint,
        i = this.caster.depthScale,
        a = this.screenAxis();
      this.ctx.fx.smoke.burst(e, o => {
        let s = o / e * Math.PI * 2,
          c = t * (.6 + Math.random() * .6) * i;
        return {
          texture: n.puff,
          x: r.x,
          y: r.y,
          vx: Math.cos(s) * c - a.x * 50 * i,
          vy: Math.sin(s) * c * .35 - 10 * i,
          drag: 3,
          life: .45 + Math.random() * .25,
          scaleFrom: .13 * i,
          scaleTo: .4 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: this.c.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: i
        }
      })
    }
  },
  C = {
    alcancePorDefecto: 20,
    radioPorDefecto: 16,
    frente: c,
    paso: u.paso,
    alcanza: f
  },
  w = {
    ...t,
    cast: (e, t, n, r) => p(e, t, n, r),
    bot: l(C)
  };
export {
  w as n, S as r, C as t
};
