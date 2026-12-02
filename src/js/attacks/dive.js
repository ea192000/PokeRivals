import {
  Oa as e,
  Pi as t,
  Zn as n,
  ja as r
} from "/js/rules/regions.js";
import {
  a as i,
  gt as a,
  ht as o,
  l as s,
  n as c,
  o as l,
  t as u,
  u as d,
  vt as f,
  yt as p
} from "/js/game/curves.js";
import {
  t as m
} from "/js/game/textures.js";
import {
  n as h
} from "/js/game/release.js";
import {
  m as g
} from "/js/game/index.js";
import {
  r as _
} from "/js/game/indicator-shapes.js";
import {
  t as v
} from "/js/game/water-puddle.js";
import {
  a as y
} from "/js/effects/crabhammer-shapes.js";
import {
  t as b
} from "/js/effects/splash-crown.js";
import {
  t as x
} from "/js/effects/water-column.js";
var S = {
  hunde: t.corto,
  bajoAgua: 1.2,
  emerge: .3,
  pegaEn: .35,
  recupera: .22,
  nada: 1.25,
  empuje: 46
};

function C(e) {
  return e * S.nada * S.bajoAgua
}
var w = class {
    caster;
    move;
    radio;
    id = o();
    fase = `sink`;
    t = 0;
    tiempo = 0;
    emergeEn = null;
    emergeT = -1;
    pegoA = 0;
    ctx;
    hitsAtStart;
    pedida = !1;
    emergido = !1;
    terminado = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 32, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.tomarSalida(this), t.playOnce(`Sink`, `Hop`)
    }
    pedirSalida() {
      this.pedida = !0
    }
    update(e) {
      switch (this.t += e, this.tiempo += e, !this.caster.isAlive && this.fase !== `linger` && (this.finish(), this.fase = `linger`, this.avisar(`corta`)), this.fase) {
        case `sink`:
          this.updateSink(e);
          break;
        case `under`:
          this.updateUnder();
          break;
        case `emerge`:
          this.updateEmerge();
          break;
        case `recover`:
          this.t >= S.recupera && (this.finish(), this.fase = `linger`)
      }
      return this.fase === `linger`
    }
    destroy() {
      this.finish()
    }
    updateSink(e) {
      let t = this.caster;
      if (g(t, this.hitsAtStart, this.t - e, S.hunde)) {
        this.finish(), this.fase = `linger`, this.avisar(`corta`);
        return
      }
      let n = s(this.t, 0, S.hunde);
      t.altura = -n * 12, n >= 1 && (t.estado = `subsuelo`, this.entrar(`under`))
    }
    updateUnder() {
      let e = this.caster;
      e.allowMoveWhileLocked = !0, e.speedFactor = S.nada, (this.t >= S.bajoAgua || this.pedida) && (e.allowMoveWhileLocked = !1, e.estado = `suelo`, e.playOnce(`Hop`, `Attack`), this.emergeEn = e.pos, this.emergeT = this.tiempo, this.entrar(`emerge`))
    }
    updateEmerge() {
      let t = this.caster,
        n = s(this.t, 0, S.emerge);
      t.altura = 72 * e.sin(n * Math.PI), !this.emergido && n >= S.pegaEn && this.golpear(), n >= 1 && this.entrar(`recover`)
    }
    golpear() {
      this.emergido = !0;
      let e = this.caster,
        t = d(this.ctx, e, e.pos, this.radio, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `emerger`,
          knockback: S.empuje
        });
      this.pegoA = t.length, this.avisar(`golpe`)
    }
    entrar(e) {
      this.fase = e, this.t = 0, this.pedida = !1, this.avisar(e)
    }
    finish() {
      if (this.terminado) return;
      this.terminado = !0, this.caster.soltarSalida(this);
      let e = this.caster;
      e.isAlive && (h(e), this.avisar(`fin`))
    }
    avisar(e) {
      p(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  },
  T = {
    deep: 2060226,
    water: 4169704,
    sheet: 8374527,
    foam: 15399167,
    mist: 13231871,
    flash: 14677247
  },
  E = {
    pool: 40,
    geyserWidth: .85,
    geyserHeight: 100,
    geyserRise: .12,
    geyserHold: .12,
    geyserFall: .35,
    dryTime: 1.2
  },
  D = {
    sinkSpray: 70,
    bubbles: 40,
    wake: 26,
    rain: 90,
    fountain: 90
  },
  O = class {
    ctx;
    regla;
    caster;
    pool = new v;
    geyserPool = new v;
    geyser = new x;
    crownBack = new b(-1);
    crownFront = new b(1);
    acc = {
      sinkSpray: 0,
      bubbles: 0,
      wake: 0,
      rain: 0,
      fountain: 0
    };
    soltarOyente;
    time = 0;
    splashAt = null;
    poolFadeFrom = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.floor.addChild(this.pool.mesh, this.geyserPool.mesh), (this.caster.container.parent ?? e.fx.world).addChild(this.crownBack.mesh, this.geyser.mesh, this.crownFront.mesh), this.splashAt = {
        at: this.caster.pos,
        start: 0,
        size: .75
      }, this.soltarOyente = f(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre)
      })
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.t
    }
    get emergeAt() {
      let e = this.regla;
      return e.emergeEn ? {
        at: e.emergeEn,
        start: e.emergeT
      } : null
    }
    update(e) {
      this.time += e;
      let t = this.caster;
      switch (this.phase) {
        case `sink`: {
          let n = s(this.t, 0, S.hunde);
          t.setSquash(1 - c(n) * .95, 1 + .15 * n), this.emitSinkSpray(e, n);
          break
        }
        case `under`:
          this.emitBubbles(e);
          break;
        case `emerge`:
          t.setSquash(Math.min(1, i(s(this.t, 0, S.emerge))))
      }
      return t.isAlive && this.phase !== `linger` && t.reproject(), this.drawPool(), this.drawSplash(), this.drawGeyser(e), this.phase === `linger` && this.isFaded()
    }
    destroy() {
      this.soltarOyente(), this.pool.destroy(), this.geyserPool.destroy(), this.geyser.destroy(), this.crownBack.destroy(), this.crownFront.destroy()
    }
    alFase(e) {
      let t = this.caster,
        n = this.regla.tiempo;
      switch (e) {
        case `under`:
          t.setHidden(!0), t.setSquash(1 - c(1) * .95, 1.15);
          break;
        case `emerge`:
          t.setHidden(!1), this.splashAt = {
            at: t.pos,
            start: n,
            size: 1
          }, this.poolFadeFrom = n;
          break;
        case `golpe`:
          this.golpear();
          break;
        case `fin`:
          t.isAlive && (t.setHidden(!1), t.setSquash(1));
          break;
        case `corta`:
          this.poolFadeFrom = n
      }
    }
    isFaded() {
      let e = !this.splashAt || y(this.time - this.splashAt.start).alpha <= 0,
        t = !this.emergeAt || this.time - this.emergeAt.start >= E.geyserRise + E.geyserHold + E.geyserFall + E.dryTime,
        n = this.poolFadeFrom >= 0 && this.time - this.poolFadeFrom >= E.dryTime;
      return e && t && n
    }
    golpear() {
      let e = this.caster,
        t = this.regla.radio,
        n = this.regla.pegoA;
      this.ctx.fx.shake(n ? 8 : 4, .26), n && this.ctx.fx.flash(T.flash, .1, .1);
      let i = m(),
        a = r(e.x, e.z, this.ctx.fx.camX),
        o = a.scale;
      this.ctx.fx.particles.burst(24, e => {
        let n = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          r = (200 + Math.random() * 280) * o;
        return {
          texture: i.drop,
          x: a.sx + (Math.random() - .5) * t * 1.4 * o,
          y: a.sy - 10 * o,
          vx: Math.cos(n) * r * .8,
          vy: Math.sin(n) * r,
          gravity: 900 * o,
          drag: .5,
          life: .6 + Math.random() * .35,
          scaleFrom: (.07 + Math.random() * .07) * o,
          scaleTo: .03 * o,
          alphaFrom: 1,
          alphaTo: .3,
          tint: e % 3 == 0 ? T.sheet : T.foam,
          faceVelocity: !0,
          depthScale: o
        }
      }), this.ctx.fx.smoke.burst(14, e => {
        let n = e / 14 * Math.PI * 2;
        return {
          texture: i.puff,
          x: a.sx + Math.cos(n) * t * .5 * o,
          y: a.sy - 6 * o + Math.sin(n) * t * .2 * o,
          vx: Math.cos(n) * 90 * o,
          vy: Math.sin(n) * 25 * o - 40 * o,
          drag: 2.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .25 * o,
          scaleTo: .7 * o,
          alphaFrom: .6,
          alphaTo: 0,
          tint: e % 2 ? T.mist : T.foam,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: o
        }
      })
    }
    drawPool() {
      let e = this.ctx.fx.camX,
        t = this.caster,
        n = this.phase === `under`,
        r = this.phase === `sink`,
        i = this.poolFadeFrom >= 0 ? u((this.time - this.poolFadeFrom) / E.dryTime) : 0,
        a = r ? .35 + .55 * l(s(this.t, 0, S.hunde)) : .9 + .05 * Math.sin(this.time * 9);
      this.pool.draw({
        center: n || r ? t.pos : this.emergeAt?.at ?? t.pos,
        radio: E.pool,
        camX: e,
        time: this.time * (n ? 1.8 : 1),
        spread: a,
        dry: i ** 1.5 * .97,
        foam: n ? .85 : r ? 1 : .4 * (1 - i),
        alpha: i >= 1 ? 0 : 1 - i ** 4
      });
      let o = this.emergeAt;
      if (!o) {
        this.geyserPool.draw({
          center: t.pos,
          radio: 1,
          camX: e,
          time: this.time,
          spread: 0,
          dry: 1,
          foam: 0,
          alpha: 0
        });
        return
      }
      let c = this.time - o.start,
        d = u((c - E.geyserRise - E.geyserHold) / (E.geyserFall + E.dryTime));
      this.geyserPool.draw({
        center: o.at,
        radio: this.regla.radio * 1.9,
        camX: e,
        time: this.time,
        spread: .3 + .6 * l(u(c / .3)),
        dry: d ** 2 * .97,
        foam: 1 - u(c / .5),
        alpha: d >= 1 ? 0 : 1 - d ** 4
      })
    }
    drawSplash() {
      let e = this.splashAt;
      if (!e) return;
      let t = y(this.time - e.start);
      if (t.alpha <= 0) {
        this.crownBack.hide(), this.crownFront.hide();
        return
      }
      let n = this.ctx.fx.camX,
        i = this.regla.radio * e.size,
        a = r(e.at.x, e.at.z, n),
        o = r(e.at.x, e.at.z + i, n),
        s = a.scale,
        c = {
          x: a.sx,
          y: a.sy,
          radius: i * t.radius * s,
          squash: Math.max(.2, (a.sy - o.sy) / Math.max(1, i * s)),
          height: i * t.height * s * (e.size >= 1 ? 1.3 : 1),
          flare: .42,
          breakup: t.breakup,
          time: this.time,
          alpha: t.alpha
        };
      this.crownBack.draw(c), this.crownFront.draw(c), this.crownBack.mesh.zIndex = -e.at.z - i * .6, this.crownFront.mesh.zIndex = -e.at.z + i * .6
    }
    drawGeyser(e) {
      let t = this.emergeAt;
      if (!t) {
        this.geyser.hide();
        return
      }
      let n = this.time - t.start,
        i = E,
        a = l(u(n / i.geyserRise)),
        o = u((n - i.geyserRise - i.geyserHold) / i.geyserFall);
      if (o >= 1) {
        this.geyser.hide();
        return
      }
      let s = this.ctx.fx.camX,
        d = r(t.at.x, t.at.z, s),
        f = d.scale,
        p = i.geyserHeight * f,
        m = this.regla.radio * i.geyserWidth * 2 * f * (1 - .35 * o),
        h = p * a * (1 - c(o));
      this.geyser.draw({
        x: 0,
        w: m,
        topY: 0,
        tipY: Math.max(.5, h),
        fullTop: 0,
        floorY: p,
        time: this.time,
        alpha: 1 - .4 * o
      }), this.geyser.mesh.position.set(d.sx, d.sy + 4 * f), this.geyser.mesh.scale.set(1, -1), this.geyser.mesh.zIndex = -t.at.z - 1, o < .7 && this.emitFountain(e, d.sx, d.sy + 4 * f - h, f, m), (o > 0 || a >= 1) && this.emitRain(e, d.sx, d.sy - h, f, m)
    }
    emitSinkSpray(e, t) {
      let n = m(),
        r = this.caster.depthScale,
        i = this.caster.feetScreenPoint;
      for (this.acc.sinkSpray += e * D.sinkSpray * (1 - .5 * t); this.acc.sinkSpray >= 1;) {
        --this.acc.sinkSpray;
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          t = (90 + Math.random() * 120) * r;
        this.ctx.fx.particles.spawn({
          texture: n.drop,
          x: i.x + (Math.random() - .5) * 30 * r,
          y: i.y - 2 * r,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 900 * r,
          life: .35 + Math.random() * .2,
          scaleFrom: (.06 + Math.random() * .05) * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: .3,
          tint: Math.random() < .5 ? T.sheet : T.foam,
          faceVelocity: !0,
          depthScale: r
        })
      }
    }
    emitBubbles(e) {
      let t = m(),
        n = this.caster,
        i = r(n.x, n.z, this.ctx.fx.camX),
        a = i.scale;
      for (this.acc.bubbles += e * D.bubbles; this.acc.bubbles >= 1;) {
        --this.acc.bubbles;
        let e = Math.random() * Math.PI * 2,
          n = Math.random() * E.pool * .55 * a;
        this.ctx.fx.particles.spawn({
          texture: t.ring,
          x: i.sx + Math.cos(e) * n,
          y: i.sy + Math.sin(e) * n * .4,
          vx: (Math.random() - .5) * 10 * a,
          vy: -(20 + Math.random() * 30) * a,
          life: .25 + Math.random() * .25,
          scaleFrom: .03 * a,
          scaleTo: (.07 + Math.random() * .05) * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: T.foam,
          depthScale: a
        })
      }
      for (this.acc.wake += e * D.wake; this.acc.wake >= 1;) {
        --this.acc.wake;
        let e = Math.random() * Math.PI * 2,
          n = (.5 + Math.random() * .5) * E.pool * .6 * a;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: i.sx + Math.cos(e) * n,
          y: i.sy + Math.sin(e) * n * .4,
          vx: 0,
          vy: -4 * a,
          drag: 1,
          life: .5 + Math.random() * .3,
          scaleFrom: .12 * a,
          scaleTo: .3 * a,
          alphaFrom: .45,
          alphaTo: 0,
          tint: T.foam,
          rotation: Math.random() * 6.28,
          depthScale: a
        })
      }
    }
    emitFountain(e, t, n, r, i) {
      let a = m();
      for (this.acc.fountain += e * D.fountain; this.acc.fountain >= 1;) {
        --this.acc.fountain;
        let e = Math.random() - .5;
        this.ctx.fx.smoke.spawn({
          texture: a.puff,
          x: t + e * i * .8,
          y: n + (Math.random() - .3) * 10 * r,
          vx: e * 260 * r,
          vy: -(60 + Math.random() * 90) * r,
          drag: 3,
          life: .3 + Math.random() * .2,
          scaleFrom: (.3 + Math.random() * .15) * r,
          scaleTo: .6 * r,
          alphaFrom: .95,
          alphaTo: 0,
          tint: Math.random() < .7 ? T.foam : T.mist,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: r
        });
        let o = -Math.PI / 2 + e * 2.2,
          s = (180 + Math.random() * 200) * r;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: t + e * i * .6,
          y: n,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s,
          gravity: 700 * r,
          drag: 1,
          life: .25 + Math.random() * .15,
          scaleFrom: .3 * r,
          scaleTo: .1 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: T.foam,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        })
      }
    }
    emitRain(e, t, n, r, i) {
      let a = m();
      for (this.acc.rain += e * D.rain; this.acc.rain >= 1;) {
        --this.acc.rain;
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.8,
          o = (60 + Math.random() * 140) * r;
        this.ctx.fx.particles.spawn({
          texture: a.drop,
          x: t + (Math.random() - .5) * i,
          y: n,
          vx: Math.cos(e) * o,
          vy: Math.sin(e) * o,
          gravity: 900 * r,
          life: .5 + Math.random() * .3,
          scaleFrom: (.06 + Math.random() * .05) * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: .3,
          tint: Math.random() < .4 ? T.foam : T.sheet,
          faceVelocity: !0,
          depthScale: r
        })
      }
    }
  };

function k(e, t, n, r, i) {
  let o = new w(e, t, n);
  return i?.(o), a(e).add(o), !0
}
var A = {
  ...n,
  cast: (e, t, n, r) => k(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= C(n.speed) * .75
  },
  cast: (e, t, n, r) => k(e, t, n, r, t => e.fx.add(new O(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 32, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => _(e, `emerger`, e.caster.pos, e.move.radio ?? 32)
  }
};
export {
  A as
  default
};
