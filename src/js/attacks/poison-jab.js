import {
  $a as e,
  No as t,
  Ua as n,
  ja as r
} from "/js/rules/regions.js";
import {
  a as i,
  l as a,
  n as o,
  o as s,
  vt as c
} from "/js/game/curves.js";
import {
  t as l
} from "/js/game/textures.js";
import {
  E as u,
  n as d,
  ot as f,
  st as p,
  y as m
} from "/js/rules/rules.js";
import {
  a as h,
  i as g,
  n as _,
  o as v,
  r as y
} from "/js/game/toxic-fx.js";
import {
  c as b
} from "/js/effects/beam-shared.js";
import {
  t as x
} from "/js/effects/thrust.js";
import {
  t as S
} from "/js/effects/lunge-shared.js";
import {
  t as C
} from "/js/effects/venom-lance.js";
var w = {
    pose: .45,
    widthOfRadius: 1,
    minForeshorten: .6,
    baseAhead: .3,
    radiusOfFrame: .32,
    awayLift: .9,
    retract: .18,
    flashSize: 1.3,
    flashTime: .24,
    splatRadio: 30,
    splatIn: .14,
    splatHold: 1.3,
    splatEnd: 2,
    lingerGas: 9
  },
  T = {
    boilGas: 26,
    bubbles: 30,
    drips: 22,
    trailGas: 70,
    streaks: 40,
    splatBubbles: 14
  },
  E = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    host;
    lance = new C;
    limbGlow;
    floorGlow;
    flash;
    splatter = new y;
    acc = {
      boilGas: 0,
      bubbles: 0,
      drips: 0,
      trailGas: 0,
      streaks: 0,
      splatBubbles: 0,
      linger: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    retractFrom = -1;
    flashAt = null;
    splat = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio;
      let n = l().glow;
      this.limbGlow = b(n, _.bright), this.floorGlow = b(n, _.body), this.flash = b(n, _.magenta), this.host = this.caster.container.parent ?? e.fx.world, this.host.addChild(this.lance.mesh, this.limbGlow), e.fx.floor.addChild(this.splatter.mesh, this.floorGlow), e.fx.world.addChild(this.flash), this.soltarOyente = c(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get dir() {
      return this.regla.dir
    }
    get k() {
      return this.regla.k
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fin?.tipo === `ahogo`) return this.hideLance(), this.soltarOyente(), !0;
      this.caster.isAlive && (t.fase === `charge` ? this.caster.reproject() : this.caster.applyProjection(this.ctx.fx.camX));
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (t.fase) {
        case `charge`: {
          let n = a(t.tFase, 0, f.carga);
          this.drawLance(0, i(n, 2), n, 1, Math.min(1, n * 4)), this.emitBoil(e, n), this.emitDrips(e, n);
          break
        }
        case `lunge`:
          this.drawLance(this.k, 1, 1, .4, 1), this.emitTrail(e);
          break;
        case `stuck`:
          this.drawLance(this.k, 1 + .06 * Math.sin(this.time * 60), 1, .5, 1), this.emitDrips(e, .6);
          break;
        case `recover`:
        case `done`:
          this.drawRetract(e)
      }
      this.drawFlash(), this.updateSplatter(e), t.fase === `done` && this.soltarOyente();
      let n = this.retractFrom >= 0 && this.time - this.retractFrom >= w.retract,
        r = !this.flashAt || this.time - this.flashAt.start >= w.flashTime,
        o = !this.splat || this.time - this.splat.start >= w.splatEnd;
      return t.fase === `done` && n && r && o
    }
    destroy() {
      this.soltarOyente(), this.lance.destroy(), this.splatter.destroy(), this.limbGlow.destroy(), this.floorGlow.destroy(), this.flash.destroy()
    }
    alFase(e) {
      e === `lunge` ? this.onLunge() : e === `golpe` ? this.onStrike() : e === `fallo` ? this.onMiss() : e === `recover` && (this.retractFrom = this.time)
    }
    onLunge() {
      let e = this.caster.feetScreenPoint,
        t = this.groundScale();
      g(this.ctx.fx, e.x, e.y - 8 * t, t, {
        count: 6,
        spread: 14,
        rise: 30,
        sizeFrom: .3,
        sizeTo: .7,
        life: .7,
        alpha: .6
      })
    }
    onStrike() {
      let t = this.regla.fin?.golpe;
      if (!t) return;
      let {
        a: i,
        en: a,
        out: o
      } = t;
      o && o.dano > 0 && i.flashTint(13073919, .24);
      let s = this.lanceOnScreen(this.k)?.tip,
        c = r(a.x, a.z, this.ctx.fx.camX);
      this.flashAt = {
        x: s?.x ?? c.sx,
        y: s?.y ?? c.sy,
        s: c.scale,
        start: this.time
      };
      let l = n(e(this.ctx), {
        x: a.x + this.dir.x * 10,
        z: a.z + this.dir.z * 10
      });
      this.splat = {
        at: l,
        start: this.time,
        dir: this.dir
      }, this.ctx.fx.shake(7, .24), this.ctx.fx.flash(14264063, .1, .12), this.emitExplosion()
    }
    onMiss() {
      let e = this.lanceOnScreen(this.k);
      if (!e) return;
      let t = e.scale,
        n = Math.atan2(e.tip.y - e.base.y, e.tip.x - e.base.x);
      v(this.ctx.fx, e.tip.x, e.tip.y, t, {
        count: 9,
        angle: n,
        spread: .9,
        speedMin: 90,
        speedMax: 220,
        sizeMin: .16,
        sizeMax: .3,
        lift: 50,
        stretch: 2.2
      }), g(this.ctx.fx, e.tip.x, e.tip.y, t, {
        count: 5,
        spread: 10,
        rise: 26,
        vx: Math.cos(n) * 40,
        sizeFrom: .25,
        sizeTo: .65,
        life: .8,
        alpha: .55
      })
    }
    groundScale() {
      return r(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    bodyRadiusOnScreen() {
      let e = this.caster.currentTexture.frame,
        t = this.caster.renderScale;
      return w.radiusOfFrame * Math.max(e.width * Math.abs(t.x), e.height * Math.abs(t.y))
    }
    lanceOnScreen(e, t = 1) {
      if (!this.caster.isAlive) return null;
      let n = this.ctx.fx.camX,
        i = this.caster.spriteScreenCenter,
        a = this.caster.feetScreenPoint,
        o = r(this.caster.x, this.caster.z, n),
        s = i.y - a.y,
        c = (p({
          x: 0,
          z: 0
        }, this.dir, this.alcance, e).largo + this.radio) * t,
        l = r(this.caster.x + this.dir.x * c, this.caster.z + this.dir.z * c, n),
        u = l.sx - i.x,
        d = l.sy + s * (l.scale / o.scale) - i.y,
        f = Math.hypot(u, d);
      f < .001 && (u = 0, d = 1, f = 1);
      let m = Math.max(f, c * o.scale * w.minForeshorten),
        h = u / f,
        g = d / f,
        _ = this.bodyRadiusOnScreen(),
        v = _ * w.baseAhead,
        y = _ * w.awayLift * Math.max(0, this.dir.z);
      return {
        base: {
          x: i.x + h * v,
          y: i.y + g * v - y
        },
        tip: {
          x: i.x + h * m,
          y: i.y + g * m - y
        },
        scale: o.scale
      }
    }
    drawLance(e, t, n, r, i) {
      let a = this.lanceOnScreen(e, Math.max(0, t));
      if (!a) {
        this.hideLance();
        return
      }
      let o = this.radio * w.widthOfRadius * a.scale * Math.min(1.1, Math.max(0, t));
      this.lance.draw({
        baseX: a.base.x,
        baseY: a.base.y,
        tipX: a.tip.x,
        tipY: a.tip.y,
        width: o,
        time: this.time,
        heat: n,
        boil: r,
        alpha: i
      });
      let s = this.caster.container.zIndex + .001;
      this.lance.mesh.zIndex = s, this.limbGlow.zIndex = s + 1e-4;
      let c = .85 + .15 * Math.sin(this.time * 34);
      this.limbGlow.visible = i > 0, this.limbGlow.position.set(a.base.x, a.base.y), this.limbGlow.scale.set((18 + 10 * n) * a.scale * c / 64), this.limbGlow.alpha = .45 * i;
      let l = this.caster.feetScreenPoint,
        u = Math.hypot(a.tip.x - a.base.x, a.tip.y - a.base.y);
      this.floorGlow.visible = i > 0, this.floorGlow.position.set((a.base.x + a.tip.x) / 2, l.y + (a.tip.y - a.base.y) * .5), this.floorGlow.scale.set((u * 1.3 + 30 * a.scale) / 128, 22 * a.scale / 128), this.floorGlow.alpha = .5 * i * (.6 + .4 * n)
    }
    drawRetract(e) {
      if (this.retractFrom < 0) return;
      let t = a(this.time, this.retractFrom, this.retractFrom + w.retract);
      t >= 1 ? this.hideLance() : (this.drawLance(this.k, 1 - o(t) * .85, 1 - t, .3, 1 - t * t), this.emitDrips(e, 1 - t))
    }
    hideLance() {
      this.lance.hide(), this.limbGlow.visible = !1, this.floorGlow.visible = !1
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / w.flashTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt;
      this.flash.position.set(t, n), this.flash.scale.set(w.flashSize * r * (.6 + .6 * s(e))), this.flash.alpha = .85 * (1 - e) * (1 - e)
    }
    updateSplatter(e) {
      if (!this.splat) return;
      let t = this.time - this.splat.start,
        n = w;
      if (t >= n.splatEnd) {
        this.splatter.hide();
        return
      }
      let o = i(a(t, 0, n.splatIn), 1.4),
        s = 1 - a(t, n.splatHold, n.splatEnd),
        c = this.ctx.fx.camX;
      this.splatter.draw({
        center: this.splat.at,
        radio: n.splatRadio,
        dir: this.splat.dir,
        camX: c,
        time: this.time,
        spread: o,
        alpha: s
      });
      let l = r(this.splat.at.x, this.splat.at.z, c);
      for (this.acc.linger += e * n.lingerGas * s; this.acc.linger >= 1;) --this.acc.linger, g(this.ctx.fx, l.sx, l.sy - 4 * l.scale, l.scale, {
        count: 1,
        spread: n.splatRadio * .7,
        rise: 18,
        sizeFrom: .3,
        sizeTo: .75,
        life: 1.2,
        alpha: .3,
        front: .2
      });
      for (this.acc.splatBubbles += e * T.splatBubbles * s; this.acc.splatBubbles >= 1;) --this.acc.splatBubbles, h(this.ctx.fx, l.sx, l.sy, l.scale, 1, n.splatRadio * .6, .26)
    }
    emitBoil(e, t) {
      let n = this.lanceOnScreen(0);
      if (n) {
        for (this.acc.boilGas += e * T.boilGas * (.4 + t); this.acc.boilGas >= 1;) --this.acc.boilGas, g(this.ctx.fx, n.base.x, n.base.y, n.scale, {
          count: 1,
          spread: 12,
          rise: 70,
          sizeFrom: .16,
          sizeTo: .5,
          life: .55,
          alpha: .7,
          front: .5
        });
        for (this.acc.bubbles += e * T.bubbles * (.5 + t); this.acc.bubbles >= 1;) {
          --this.acc.bubbles;
          let e = Math.random() * .6;
          h(this.ctx.fx, n.base.x + (n.tip.x - n.base.x) * e, n.base.y + (n.tip.y - n.base.y) * e, n.scale, 1, 10, .34)
        }
      }
    }
    emitDrips(e, t) {
      let n = this.lanceOnScreen(this.k);
      if (n)
        for (this.acc.drips += e * T.drips * t; this.acc.drips >= 1;) {
          --this.acc.drips;
          let e = .1 + Math.random() * .8;
          v(this.ctx.fx, n.base.x + (n.tip.x - n.base.x) * e, n.base.y + (n.tip.y - n.base.y) * e + 4 * n.scale, n.scale, {
            count: 1,
            angle: Math.PI / 2,
            spread: .5,
            speedMin: 10,
            speedMax: 40,
            sizeMin: .1,
            sizeMax: .2,
            gravity: 600,
            life: .5,
            stretch: 1.8
          })
        }
    }
    emitTrail(e) {
      let t = this.lanceOnScreen(this.k);
      if (!t) return;
      let n = l(),
        r = this.caster.spriteScreenCenter,
        i = Math.hypot(t.tip.x - t.base.x, t.tip.y - t.base.y) || 1,
        a = (t.tip.x - t.base.x) / i,
        o = (t.tip.y - t.base.y) / i,
        s = t.scale;
      for (this.acc.trailGas += e * T.trailGas; this.acc.trailGas >= 1;) {
        --this.acc.trailGas;
        let e = Math.random() * 20 * s;
        g(this.ctx.fx, r.x - a * e, r.y - o * e + 6 * s, s, {
          count: 1,
          spread: 10,
          rise: 22,
          vx: -a * 60,
          vy: -o * 60,
          sizeFrom: .25,
          sizeTo: .75,
          life: .85,
          alpha: .6,
          front: .35
        })
      }
      for (this.acc.streaks += e * T.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 34 * s,
          t = (220 + Math.random() * 180) * s;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x - o * e,
          y: r.y + a * e,
          vx: -a * t,
          vy: -o * t,
          drag: 4,
          life: .2 + Math.random() * .1,
          scaleFrom: .36 * s,
          scaleTo: .1 * s,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .3 ? _.hot : _.magenta,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: s
        })
      }
      if (Math.random() < e * 30) {
        let e = .3 + Math.random() * .6;
        v(this.ctx.fx, t.base.x + (t.tip.x - t.base.x) * e, t.base.y + (t.tip.y - t.base.y) * e, s, {
          count: 1,
          angle: Math.atan2(-o, -a) + .6,
          spread: .8,
          speedMin: 40,
          speedMax: 120,
          sizeMin: .12,
          sizeMax: .22,
          stretch: 2
        })
      }
    }
    emitExplosion() {
      let e = this.flashAt;
      if (!e) return;
      let t = l(),
        n = e.s,
        r = this.lanceOnScreen(this.k),
        i = r ? Math.atan2(r.tip.y - r.base.y, r.tip.x - r.base.x) : 0;
      v(this.ctx.fx, e.x, e.y, n, {
        count: 26,
        angle: i,
        spread: 2.2,
        speedMin: 160,
        speedMax: 420,
        sizeMin: .2,
        sizeMax: .46,
        lift: 120,
        gravity: 620,
        life: .8,
        stretch: 2.6
      }), v(this.ctx.fx, e.x, e.y, n, {
        count: 14,
        angle: -Math.PI / 2,
        spread: Math.PI * 2,
        speedMin: 90,
        speedMax: 240,
        sizeMin: .14,
        sizeMax: .3,
        lift: 60,
        gravity: 560,
        life: .7,
        stretch: 1.6
      }), g(this.ctx.fx, e.x, e.y, n, {
        count: 16,
        spread: 22,
        rise: 40,
        vx: Math.cos(i) * 50,
        sizeFrom: .35,
        sizeTo: 1,
        life: 1.3,
        alpha: .55,
        front: .3
      }), h(this.ctx.fx, e.x, e.y, n, 14, 26, .42), this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: e.x,
        y: e.y,
        life: .3,
        scaleFrom: .25 * n,
        scaleTo: 1.5 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: _.magenta,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.particles.burst(12, r => {
        let a = r / 12 * Math.PI * 2 + Math.random() * .3,
          o = (240 + Math.random() * 200) * n;
        return {
          texture: t.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * o + Math.cos(i) * 80 * n,
          vy: Math.sin(a) * o * .65 + Math.sin(i) * 80 * n,
          drag: 5,
          life: .2 + Math.random() * .1,
          scaleFrom: .4 * n,
          scaleTo: .1 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: r % 3 == 0 ? _.hot : _.magenta,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        }
      })
    }
  },
  D = {
    ...t,
    cast: (e, t, n, r) => m(e, t, n, r),
    bot: u(d),
    cast: S(E),
    indicator: x(d)
  };
export {
  D as
  default
};
