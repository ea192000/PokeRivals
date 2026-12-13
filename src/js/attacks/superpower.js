import {
  $a as e,
  $r as t,
  Mi as n,
  Pi as r,
  So as i,
  Xa as a,
  Xi as o,
  ja as s,
  no as c,
  uo as l,
  zi as u
} from "/js/rules/regions.js";
import {
  S as d,
  Y as f,
  gt as p,
  ht as m,
  l as h,
  ln as g,
  o as _,
  t as v,
  v as y,
  vt as b,
  yt as ee
} from "/js/game/curves.js";
import {
  s as x
} from "/js/engine/filter.js";
import {
  p as S,
  t as C
} from "/js/game/textures.js";
import {
  r as w
} from "/js/game/release.js";
import {
  nt as T
} from "/js/game/index.js";
import {
  At as E,
  E as D,
  z as O
} from "/js/rules/rules.js";
import {
  a as k,
  i as A,
  o as te,
  s as j,
  t as M
} from "/js/effects/superpower-shapes.js";
import {
  a as N,
  i as P,
  r as F
} from "/js/effects/superpower-art.js";
import {
  t as I
} from "/js/effects/superpower-floor.js";
import {
  o as L,
  u as R
} from "/js/effects/charge-shared.js";
import {
  t as z
} from "/js/effects/thrust.js";
var B = {
    carga: r.largo,
    bombeos: [.24, .64],
    giroMax: 5,
    embestida: .16,
    paso: 52,
    extensionInicial: .75,
    parada: .14,
    despedida: 110,
    vuelo: .34,
    vueloMin: .4,
    fueraDeJuego: .8,
    alturaVuelo: 16,
    choqueMin: 20,
    recuperaGolpe: .42,
    recuperaFallo: .76
  },
  V = [{
    stat: `ataque`,
    etapas: -1,
    en: 0
  }, {
    stat: `defensa`,
    etapas: -1,
    en: .35
  }];

function H(e, t, n, r) {
  let i = g(r),
    a = B.paso * i,
    o = n * (B.extensionInicial + (1 - B.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    frente: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    },
    largo: o
  }
}

function U(e) {
  return B.paso + e
}

function W(e, n, r, i, a, o, s) {
  let c = H(e, n, r, a),
    l = i <= 0 ? e : H(e, n, r, i).frente,
    d = o.filter(t => T(e, n, t.pos)),
    f = t(l, c.frente, d, s);
  if (!f) return null;
  let p = u(l, c.frente),
    m = p > 1e-6 ? u(l, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: H(e, n, r, h).cuerpo,
    k: h
  }
}

function G(e, t, n, r, i) {
  if (!T(e, t, i)) return !1;
  let a = U(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}

function K(e) {
  return e !== null && e.efectividad > 0
}

function q(e, t, r, i, o = B.despedida) {
  let s = t.x - e.x,
    c = t.z - e.z,
    u = Math.hypot(s, c),
    d = Math.hypot(r.x, r.z) || 1,
    f = u > 1e-6 ? {
      x: s / u,
      z: c / u
    } : {
      x: r.x / d,
      z: r.z / d
    },
    p = {
      x: Math.min(i.halfWidth, Math.max(-i.halfWidth, t.x)),
      z: Math.min(i.depth, Math.max(0, t.z))
    },
    m = a(i, p, f, n(p, f, o, i), l.bodyRadius),
    h = o > 0 ? Math.sqrt(Math.max(0, Math.min(1, m / o))) : 0,
    g = B.vuelo * Math.max(B.vueloMin, h);
  return {
    desde: p,
    dir: f,
    largo: m,
    destino: {
      x: p.x + f.x * m,
      z: p.z + f.z * m
    },
    contraPared: o - m > B.choqueMin,
    vuelo: g,
    tumbado: B.fueraDeJuego - B.parada - g
  }
}

function J(e, t) {
  let n = e.vuelo > 0 ? Math.max(0, Math.min(1, t / e.vuelo)) : 1,
    r = (1 - (1 - n) * (1 - n)) * e.largo;
  return {
    x: e.desde.x + e.dir.x * r,
    z: e.desde.z + e.dir.z * r
  }
}

function Y(e, t) {
  if (!(e.vuelo > 0)) return 0;
  let n = Math.max(0, Math.min(1, t / e.vuelo));
  return 4 * n * (1 - n)
}
var X = {
    pose: .55,
    domeRadius: 46,
    domeTime: .5,
    domeStretch: 1.5,
    ringRadius: 96,
    ringTime: .5,
    ringWidth: 16,
    craterRadius: 44,
    craterTime: 1.3,
    flashSize: 2,
    flashTime: .3,
    burstTime: .22,
    sputterTime: .55,
    steamTime: .9,
    pulseRadius: 70,
    pulseTime: .32,
    glowRadius: 44,
    rumble: 1.6,
    wind: 12
  },
  Z = {
    pebbles: 26,
    embers: 55,
    gather: 40,
    streaks: 50,
    dust: 30,
    skid: 45,
    steam: 16
  },
  ne = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    host;
    aura = new F;
    fists = [new N, new N];
    dome = new P;
    casterFloor = new I;
    impactFloor = new I;
    flash;
    acc = {
      pebbles: 0,
      embers: 0,
      gather: 0,
      streaks: 0,
      dust: 0,
      skid: 0,
      steam: 0
    };
    pumped;
    pendientes = [];
    soltarOyente;
    time = 0;
    fistTime = 0;
    lastPump = -10;
    finishAt = null;
    fistsAt = {
      x: 0,
      z: 0
    };
    impact = null;
    flashAt = null;
    flingSoltado = !1;
    unsquashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio, this.pumped = B.bombeos.map(() => !1);
      let n = C().glow;
      this.flash = new x(n), this.flash.anchor.set(.5), this.flash.blendMode = `add`, this.flash.tint = M.body, this.flash.visible = !1, this.host = this.caster.container.parent ?? e.fx.world, this.host.addChild(this.aura.mesh, this.fists[0].mesh, this.fists[1].mesh), e.fx.floor.addChild(this.casterFloor.mesh, this.impactFloor.mesh), e.fx.world.addChild(this.dome.mesh, this.flash), this.soltarOyente = b(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          a: e.a,
          en: e.en,
          dano: e.dano
        })
      })
    }
    get dir() {
      return this.regla.dir
    }
    get origin() {
      return this.regla.origen
    }
    get k() {
      return this.regla.k
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.tFase
    }
    get landed() {
      return this.regla.landed
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      t.fase !== `stuck` && (this.fistTime += e), t.fase === `lunge` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.en, e.dano ?? 0);
      switch (t.fase) {
        case `charge`:
          this.drawCharge(e);
          break;
        case `lunge`:
          this.drawLunge(e);
          break;
        case `stuck`: {
          let e = H(this.origin, this.dir, this.alcance, this.k).frente;
          this.drawFists(e, 1, .3, .15 * (this.t / B.parada), 1, 1), this.drawAura(1, 1, 0, X.wind * .5, this.screenDir(this.caster.pos));
          break
        }
        case `recover`:
        case `done`:
          this.updateAfter(e)
      }
      this.drawFling(e), this.drawImpact(), this.drawFlash(), t.fase === `done` && this.unsquash();
      let n = t.fase === `done` && t.terminoLoDeDespues;
      return n && this.soltarOyente(), n && this.isQuiet()
    }
    destroy() {
      this.soltarOyente(), this.unsquash(), this.soltarDespedido(), this.ctx.fx.heat.set(this, null), this.aura.destroy();
      for (let e of this.fists) e.destroy();
      this.dome.destroy(), this.casterFloor.destroy(), this.impactFloor.destroy(), this.flash.destroy()
    }
    alFase(e, t, n, r) {
      switch (e) {
        case `lunge`:
          this.onLunge();
          break;
        case `golpe`:
          t && n && this.onStrike(t, n, r);
          break;
        case `recover`:
          this.onFinish(this.regla.fin === `golpe`);
          break;
        case `ahogo`:
          this.onAbort();
          break;
        case `aterriza`:
          this.regla.fling && this.land(this.regla.fling);
          break;
        case `baja`:
          this.caster.flashTint(12174032, .16)
      }
    }
    drawCharge(e) {
      let t = B,
        n = h(this.t, 0, t.carga),
        r = Math.max(0, ...t.bombeos.map(e => k(n, e)));
      t.bombeos.forEach((e, t) => {
        !this.pumped[t] && n >= e && (this.pumped[t] = !0, this.onPump())
      });
      let i = .25 + .75 * _(n);
      this.caster.setSquash(1 - .06 * n + .05 * r, 1 + .04 * n + .1 * r), this.drawAura(i, r, 0, 0);
      let a = H(this.caster.pos, this.dir, this.alcance, 0).frente,
        o = _(v(n * 1.4 - .1));
      this.drawFists(a, o, 0, 0, .2 + .6 * r, 1, .72 + .08 * r), this.drawCasterFloor(n, 1), this.ctx.fx.shake(X.rumble * (.5 + n), .1), this.publishHaze(.4 + .6 * n), this.emitPebbles(e, n), this.emitEmbers(e, i), this.emitGather(e, a, o)
    }
    onPump() {
      this.lastPump = this.time, this.ctx.fx.shake(3.5, .14);
      let e = this.groundScale(),
        t = C();
      this.ctx.fx.particles.burst(8, () => {
        let n = this.groundPointAround(14, 46);
        return {
          texture: t.rock,
          x: n.x,
          y: n.y,
          vx: (Math.random() - .5) * 40 * e,
          vy: -(70 + Math.random() * 70) * e,
          gravity: 420 * e,
          drag: .5,
          life: .35 + Math.random() * .15,
          scaleFrom: (.16 + Math.random() * .12) * e,
          scaleTo: .12 * e,
          alphaFrom: 1,
          alphaTo: .6,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 12,
          tint: Math.random() < .5 ? M.dustDark : M.dust,
          depthScale: e
        }
      })
    }
    onLunge() {
      this.ctx.fx.shake(4, .12);
      let e = this.caster.feetScreenPoint,
        t = this.groundScale(),
        n = this.screenDir(this.caster.pos),
        r = C();
      this.ctx.fx.smoke.burst(10, () => {
        let i = Math.random() * Math.PI * 2,
          a = (60 + Math.random() * 90) * t;
        return {
          texture: r.puff,
          x: e.x,
          y: e.y - 3 * t,
          vx: Math.cos(i) * a - n.x * 80 * t,
          vy: Math.sin(i) * a * .35 - 12 * t,
          drag: 3,
          life: .45 + Math.random() * .25,
          scaleFrom: .16 * t,
          scaleTo: .42 * t,
          alphaFrom: .55,
          alphaTo: 0,
          tint: M.dust,
          rotation: Math.random() * 6,
          depthScale: t
        }
      }), this.ctx.fx.particles.burst(12, () => {
        let i = (160 + Math.random() * 160) * t,
          a = Math.atan2(-n.y, -n.x) + (Math.random() - .5) * 1.4;
        return {
          texture: r.spark,
          x: e.x,
          y: e.y - 14 * t,
          vx: Math.cos(a) * i,
          vy: Math.sin(a) * i,
          drag: 4,
          life: .22 + Math.random() * .12,
          scaleFrom: .16 * t,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? M.hot : M.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: t
        }
      })
    }
    drawLunge(e) {
      let t = Math.abs(this.dir.x);
      this.caster.setSquash(1 - .08 * t + .06 * (1 - t), 1 + .12 * t - .04 * (1 - t));
      let n = H(this.origin, this.dir, this.alcance, this.k).frente;
      this.drawFists(n, 1, 1, 0, .55, 1);
      let r = this.screenDir(this.caster.pos),
        i = Math.min(1, this.t / B.embestida);
      this.drawAura(1, .35, 0, X.wind, r), this.drawCasterFloor(1, 1 - i), this.publishHaze(1 - i), this.emitLunge(e, r)
    }
    onStrike(e, t, n) {
      n > 0 && e.flashTint(16765600, .3), this.impact = {
        at: t,
        start: this.time
      };
      let r = this.screenAtBody(t);
      this.flashAt = {
        x: r.x,
        y: r.y,
        s: r.scale,
        start: this.time
      }, this.ctx.fx.shake(14, .42), this.ctx.fx.flash(16754784, .16, .16), this.emitImpact(t, r)
    }
    onFinish(e) {
      this.fistsAt = H(this.origin, this.dir, this.alcance, this.k).frente, this.finishAt = this.time, this.ctx.fx.heat.set(this, null), !e && (this.ctx.fx.shake(3, .14), this.emitFizzle())
    }
    onAbort() {
      this.fistsAt = H(this.caster.pos, this.dir, this.alcance, 0).frente, this.finishAt = this.time, this.ctx.fx.heat.set(this, null)
    }
    updateAfter(e) {
      if (this.finishAt === null) return;
      let t = X,
        n = this.time - this.finishAt,
        r = v(n / t.burstTime);
      if (r < 1) this.drawFists(this.fistsAt, 1, 0, r, this.landed ? 1 - r : .3, 1 - r);
      else
        for (let e of this.fists) e.hide();
      let i = v(n / t.sputterTime);
      if (this.drawAura(1 - .5 * i, 0, i, 0), this.drawCasterFloor(0, 0), this.phase === `recover` && this.caster.isAlive) {
        let e = v(this.t / Math.max(.05, this.regla.recoverFor)),
          t = Math.sin(e * Math.PI * 2.5) * .025 * (1 - e);
        this.caster.setSquash(1 - .06 * (1 - e) + t, 1 + .03 * (1 - e))
      }
      n < t.steamTime && this.caster.isAlive && this.landed && this.emitSteam(e, 1 - n / t.steamTime)
    }
    isQuiet() {
      let e = X,
        t = this.finishAt === null ? 1 / 0 : this.time - this.finishAt,
        n = !this.impact || this.time - this.impact.start >= Math.max(e.craterTime, e.domeTime, e.ringTime);
      return t >= Math.max(e.sputterTime, e.burstTime, e.steamTime) && n && !this.flashAt
    }
    unsquash() {
      this.unsquashed || (this.unsquashed = !0, this.caster.isAlive && this.caster.setSquash(1))
    }
    drawFling(e) {
      let t = this.regla.fling;
      if (!t || this.flingSoltado) return;
      if (t.done) {
        this.soltarDespedido();
        return
      }
      let n = t.actor;
      if (t.t < t.d.vuelo) {
        n.setSquash(.88, 1.12), n.reproject(), this.emitSkid(e, n);
        return
      }
      let r = t.t - t.d.vuelo,
        i = _(v(r / Math.max(.05, t.d.tumbado)));
      n.setSquash(.74 + .26 * i, 1.2 - .2 * i), n.reproject()
    }
    soltarDespedido() {
      let e = this.regla.fling;
      if (!e || this.flingSoltado || !e.done) return;
      this.flingSoltado = !0;
      let t = e.actor;
      t.isRetired || (t.setSquash(1), t.reproject())
    }
    land(e) {
      let t = e.actor;
      t.reproject();
      let n = t.depthScale,
        r = t.feetScreenPoint,
        i = C();
      if (this.ctx.fx.smoke.burst(e.d.contraPared ? 18 : 12, () => {
          let e = Math.random() * Math.PI * 2,
            t = (40 + Math.random() * 90) * n;
          return {
            texture: i.puff,
            x: r.x,
            y: r.y - 2 * n,
            vx: Math.cos(e) * t,
            vy: Math.sin(e) * t * .35 - 12 * n,
            drag: 3,
            life: .5 + Math.random() * .3,
            scaleFrom: .2 * n,
            scaleTo: .5 * n,
            alphaFrom: .6,
            alphaTo: 0,
            tint: Math.random() < .6 ? M.dust : M.dustDark,
            rotation: Math.random() * 6,
            depthScale: n
          }
        }), e.d.contraPared) {
        this.ctx.fx.shake(10, .28);
        let e = this.screenDir(t.pos);
        this.ctx.fx.particles.burst(14, () => {
          let t = Math.atan2(-e.y, -e.x) + (Math.random() - .5) * 2,
            a = (120 + Math.random() * 200) * n;
          return {
            texture: Math.random() < .5 ? i.rock : i.spark,
            x: r.x,
            y: r.y - 16 * n,
            vx: Math.cos(t) * a,
            vy: Math.sin(t) * a - 60 * n,
            gravity: 500 * n,
            drag: 1,
            life: .35 + Math.random() * .2,
            scaleFrom: .2 * n,
            scaleTo: .06 * n,
            alphaFrom: 1,
            alphaTo: 0,
            rotation: Math.random() * 6,
            rotationSpeed: 8,
            tint: Math.random() < .5 ? M.dustDark : M.body,
            depthScale: n
          }
        })
      } else this.ctx.fx.shake(5, .16)
    }
    groundScale() {
      return s(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    screenAtBody(e) {
      return R(this.caster, this.ctx.fx.camX, e)
    }
    screenDir(e) {
      return L(this.ctx.fx.camX, e, this.dir)
    }
    drawFists(e, t, n, r, i, a, o = 1) {
      let c = this.ctx.fx.camX;
      te(e, this.dir, A.separacion).forEach((e, l) => {
        let u = this.fists[l],
          d = this.screenAtBody(e),
          f = s(e.x, e.z, c),
          p = s(e.x + this.dir.x, e.z + this.dir.z, c);
        u.draw({
          x: d.x,
          y: d.y,
          radius: A.radio * o * d.scale,
          ejes: j(p.sx - f.sx, p.sy - f.sy, f.scale, this.dir.z),
          mirror: l === 0 ? 1 : -1,
          power: t,
          smear: n,
          burst: r,
          heat: i,
          time: this.fistTime + l * 3.7,
          alpha: a
        }), u.mesh.zIndex = Math.max(this.caster.container.zIndex, -e.z) + .002
      })
    }
    drawAura(e, t, n, r, i = {
      x: 0,
      y: 0
    }) {
      if (!this.caster.isAlive) {
        this.aura.hide();
        return
      }
      let a = this.caster.spriteScreenCenter,
        o = this.caster.renderScale;
      this.aura.draw({
        cx: a.x,
        cy: a.y,
        scaleX: o.x,
        scaleY: o.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: t,
        sputter: n,
        windX: -i.x * r,
        windY: -i.y * r,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    drawCasterFloor(e, t) {
      let n = X,
        r = U(this.alcance) + this.radio,
        i = v((this.time - this.lastPump) / n.pulseTime),
        a = .85 + .15 * Math.sin(this.time * 22);
      this.casterFloor.draw({
        center: this.phase === `charge` ? this.caster.pos : this.origin,
        grid: r + 30,
        camX: this.ctx.fx.camX,
        dir: this.dir,
        time: this.time,
        lane: {
          strength: (.35 + .65 * e) * a,
          length: r,
          half: this.radio
        },
        glow: {
          strength: .35 + .65 * e,
          radius: n.glowRadius
        },
        pulse: {
          radius: 12 + n.pulseRadius * _(i),
          strength: i < 1 ? (1 - i) * (1 - i) : 0
        },
        alpha: t
      })
    }
    drawImpact() {
      if (!this.impact) return;
      let e = X,
        t = this.time - this.impact.start,
        n = this.impact.at,
        r = this.screenAtBody(n),
        i = this.screenDir(n),
        a = 1 + (e.domeStretch - 1) * Math.abs(i.x);
      this.dome.draw({
        x: r.x,
        y: r.y,
        radius: e.domeRadius * r.scale,
        dirX: i.x,
        dirY: i.y,
        stretch: a,
        k: t / e.domeTime,
        time: this.time,
        alpha: 1
      });
      let o = v(t / e.ringTime),
        s = v(t / e.craterTime);
      this.impactFloor.draw({
        center: n,
        grid: e.ringRadius + 24,
        camX: this.ctx.fx.camX,
        dir: this.dir,
        time: this.time,
        ring: {
          radius: 10 + e.ringRadius * _(o),
          width: e.ringWidth * (1 - .5 * o),
          strength: o < 1 ? (1 - o) ** 1.2 : 0
        },
        crater: {
          strength: 1 - _(s),
          radius: e.craterRadius
        },
        glow: {
          strength: Math.max(0, 1 - t / .25),
          radius: e.craterRadius
        },
        alpha: +(s < 1)
      })
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / X.flashTime;
      if (e >= 1) {
        this.flash.visible = !1, this.flashAt = null;
        return
      }
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt;
      this.flash.visible = !0, this.flash.position.set(t, n), this.flash.scale.set(X.flashSize * l.bodyRadius * 2 * r * (.6 + .8 * _(e)) / 128), this.flash.alpha = .45 * (1 - e) * (1 - e)
    }
    publishHaze(e) {
      if (e <= 0 || !this.caster.isAlive) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let t = this.caster.feetScreenPoint,
        n = this.caster.spriteScreenCenter,
        r = {
          x: n.x,
          y: n.y - (t.y - n.y) * 1.2
        },
        i = this.aura.mesh,
        a = i.toGlobal({
          x: t.x,
          y: t.y
        }),
        o = i.toGlobal({
          x: r.x,
          y: r.y
        }),
        s = i.toGlobal({
          x: t.x + 100,
          y: t.y
        }),
        c = Math.hypot(s.x - a.x, s.y - a.y) / 100 || 1,
        l = Math.max(10, (t.y - n.y) * .9) * c;
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: l,
        rb: l * 1.2,
        strength: e
      })
    }
    groundPointAround(e, t) {
      let n = Math.random() * Math.PI * 2,
        r = e + Math.random() * (t - e),
        i = Math.sin(n) * r,
        a = s(this.caster.x + Math.cos(n) * r, this.caster.z + i, this.ctx.fx.camX);
      return {
        x: a.sx,
        y: a.sy,
        behind: i > 0
      }
    }
    emitPebbles(e, t) {
      let n = C(),
        r = this.groundScale();
      for (this.acc.pebbles += e * Z.pebbles * (.3 + t); this.acc.pebbles >= 1;) {
        --this.acc.pebbles;
        let e = this.groundPointAround(16, 52);
        (e.behind ? this.ctx.fx.smoke : this.ctx.fx.particles).spawn({
          texture: n.rock,
          x: e.x,
          y: e.y,
          vx: (Math.random() - .5) * 12 * r,
          vy: -(14 + Math.random() * 30) * r,
          gravity: -8 * r,
          drag: 1.2,
          life: .45 + Math.random() * .3,
          scaleFrom: (.1 + Math.random() * .12) * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 6,
          tint: Math.random() < .5 ? M.dustDark : M.dust,
          depthScale: r
        })
      }
    }
    emitEmbers(e, t) {
      if (!this.caster.isAlive) return;
      let n = C(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter,
        a = this.caster.feetScreenPoint,
        o = Math.max(10, a.y - i.y);
      for (this.acc.embers += e * Z.embers * t; this.acc.embers >= 1;) --this.acc.embers, this.ctx.fx.particles.spawn({
        texture: n.spark,
        x: i.x + (Math.random() - .5) * o * 1.6,
        y: i.y + (Math.random() - .2) * o,
        vx: (Math.random() - .5) * 20 * r,
        vy: -(90 + Math.random() * 120) * r,
        drag: 1.5,
        life: .28 + Math.random() * .22,
        scaleFrom: .12 * r,
        scaleTo: .02,
        alphaFrom: .95,
        alphaTo: 0,
        tint: Math.random() < .15 ? M.core : Math.random() < .5 ? M.hot : M.body,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.2,
        depthScale: r
      })
    }
    emitGather(e, t, n) {
      let r = C(),
        i = this.screenAtBody(t),
        a = i.scale;
      for (this.acc.gather += e * Z.gather * (.4 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (1.6 + Math.random()) * A.radio * a,
          n = .2 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: r.glow,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t / n,
          vy: -Math.sin(e) * t * .8 / n,
          life: n,
          scaleFrom: .05 * a,
          scaleTo: .12 * a,
          alphaFrom: .2,
          alphaTo: .9,
          tint: Math.random() < .4 ? M.core : M.hot,
          blend: `add`,
          depthScale: a
        })
      }
    }
    emitLunge(e, t) {
      let n = C(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter,
        a = this.caster.feetScreenPoint;
      for (this.acc.streaks += e * Z.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 44 * r,
          a = (260 + Math.random() * 220) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x - t.y * e,
          y: i.y + t.x * e,
          vx: -t.x * a,
          vy: -t.y * a,
          drag: 4,
          life: .18 + Math.random() * .1,
          scaleFrom: .42 * r,
          scaleTo: .1 * r,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .3 ? M.hot : Math.random() < .6 ? M.body : M.deep,
          blend: Math.random() < .6 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: r
        })
      }
      for (this.acc.dust += e * Z.dust; this.acc.dust >= 1;) --this.acc.dust, this.ctx.fx.smoke.spawn({
        texture: n.puff,
        x: a.x + (Math.random() - .5) * 16 * r,
        y: a.y - 2 * r,
        vx: -t.x * (40 + Math.random() * 60) * r,
        vy: -(8 + Math.random() * 16) * r,
        drag: 2.5,
        life: .45 + Math.random() * .25,
        scaleFrom: .14 * r,
        scaleTo: .36 * r,
        alphaFrom: .5,
        alphaTo: 0,
        tint: M.dust,
        rotation: Math.random() * 6,
        depthScale: r
      })
    }
    emitImpact(e, t) {
      let n = C(),
        r = this.ctx.fx.camX,
        i = s(e.x, e.z, r),
        a = i.scale;
      for (let t = 0; t < 30; t++) {
        let i = t / 30 * Math.PI * 2 + Math.random() * .2,
          o = Math.cos(i),
          c = Math.sin(i),
          l = s(e.x + o * 12, e.z + c * 12, r),
          u = s(e.x + o * 13, e.z + c * 13, r),
          d = 120 + Math.random() * 120;
        (c > 0 ? this.ctx.fx.smoke : this.ctx.fx.particles).spawn({
          texture: n.puff,
          x: l.sx,
          y: l.sy - 4 * a,
          vx: (u.sx - l.sx) * d,
          vy: (u.sy - l.sy) * d - (20 + Math.random() * 30) * a,
          drag: 2.8,
          life: .7 + Math.random() * .35,
          scaleFrom: .28 * a,
          scaleTo: (.75 + Math.random() * .3) * a,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .65 ? M.dust : M.dustDark,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: a
        })
      }
      this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          t = (80 + Math.random() * 160) * a;
        return {
          texture: n.rock,
          x: i.sx,
          y: i.sy - 4 * a,
          vx: Math.cos(e) * t,
          vy: -(180 + Math.random() * 220) * a,
          gravity: 700 * a,
          drag: .6,
          life: .55 + Math.random() * .25,
          scaleFrom: (.2 + Math.random() * .2) * a,
          scaleTo: .14 * a,
          alphaFrom: 1,
          alphaTo: .4,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 14,
          tint: Math.random() < .5 ? M.dustDark : M.dust,
          depthScale: a
        }
      });
      let o = this.screenDir(e),
        c = Math.atan2(o.y, o.x);
      this.ctx.fx.particles.burst(22, e => {
        let r = e < 15 ? c + (Math.random() - .5) * 1.6 : Math.random() * Math.PI * 2,
          i = (220 + Math.random() * 220) * a;
        return {
          texture: n.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 6,
          gravity: 80 * a,
          life: .2 + Math.random() * .12,
          scaleFrom: .34 * a,
          scaleTo: .06 * a,
          alphaFrom: .8,
          alphaTo: 0,
          tint: e % 4 == 0 ? M.hot : e % 4 == 3 ? M.deep : M.body,
          blend: e % 2 == 0 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: a
        }
      }), this.ctx.fx.particles.burst(18, () => {
        let e = Math.random() * Math.PI * 2,
          r = (40 + Math.random() * 120) * a;
        return {
          texture: n.glow,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r - 40 * a,
          drag: 2,
          life: .5 + Math.random() * .4,
          scaleFrom: .13 * a,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? M.hot : M.deep,
          blend: `add`,
          depthScale: a
        }
      })
    }
    emitFizzle() {
      let e = C(),
        t = this.screenAtBody(this.fistsAt),
        n = this.screenDir(this.fistsAt),
        r = t.scale;
      this.ctx.fx.particles.burst(18, () => {
        let i = Math.atan2(n.y, n.x) + (Math.random() - .5) * 1.8,
          a = (80 + Math.random() * 160) * r;
        return {
          texture: Math.random() < .5 ? e.spark : e.glow,
          x: t.x + (Math.random() - .5) * 20 * r,
          y: t.y + (Math.random() - .5) * 20 * r,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a - 30 * r,
          drag: 3,
          life: .3 + Math.random() * .2,
          scaleFrom: .14 * r,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .4 ? M.hot : M.body,
          blend: `add`,
          depthScale: r
        }
      });
      let i = this.caster.feetScreenPoint,
        a = this.groundScale();
      this.ctx.fx.smoke.burst(8, () => ({
        texture: e.puff,
        x: i.x + (Math.random() - .5) * 14 * a,
        y: i.y - 2 * a,
        vx: n.x * (30 + Math.random() * 50) * a,
        vy: -(6 + Math.random() * 12) * a,
        drag: 2.5,
        life: .5 + Math.random() * .2,
        scaleFrom: .16 * a,
        scaleTo: .4 * a,
        alphaFrom: .5,
        alphaTo: 0,
        tint: M.dust,
        rotation: Math.random() * 6,
        depthScale: a
      }))
    }
    emitSkid(e, t) {
      let n = C(),
        r = t.depthScale,
        i = s(t.x, t.z, this.ctx.fx.camX),
        a = this.screenDir(t.pos);
      for (this.acc.skid += e * Z.skid; this.acc.skid >= 1;) --this.acc.skid, this.ctx.fx.smoke.spawn({
        texture: n.puff,
        x: i.sx + (Math.random() - .5) * 12 * r,
        y: i.sy - 2 * r,
        vx: -a.x * 30 * r + (Math.random() - .5) * 30 * r,
        vy: -(10 + Math.random() * 20) * r,
        drag: 2.5,
        life: .5 + Math.random() * .3,
        scaleFrom: .16 * r,
        scaleTo: .42 * r,
        alphaFrom: .55,
        alphaTo: 0,
        tint: Math.random() < .6 ? M.dust : M.dustDark,
        rotation: Math.random() * 6,
        depthScale: r
      })
    }
    emitSteam(e, t) {
      let n = C(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter,
        a = this.caster.feetScreenPoint,
        o = Math.max(10, a.y - i.y);
      for (this.acc.steam += e * Z.steam * t; this.acc.steam >= 1;) --this.acc.steam, this.ctx.fx.particles.spawn({
        texture: n.puff,
        x: i.x + (Math.random() - .5) * o * 1.2,
        y: i.y - o * (.3 + Math.random() * .6),
        vx: (Math.random() - .5) * 16 * r,
        vy: -(20 + Math.random() * 25) * r,
        drag: 1,
        life: .6 + Math.random() * .4,
        scaleFrom: .08 * r,
        scaleTo: .3 * r,
        alphaFrom: .38,
        alphaTo: 0,
        tint: M.steam,
        rotation: Math.random() * 6,
        rotationSpeed: (Math.random() - .5) * 1.5,
        depthScale: r
      })
    }
  },
  re = .55,
  ie = class {
    caster;
    move;
    alcance;
    radio;
    dir;
    origen;
    fase = `charge`;
    tFase = 0;
    tiempo = 0;
    k = 0;
    fin = null;
    landed = !1;
    recoverFor = 0;
    fling = null;
    id = m();
    ctx;
    hitsAtStart;
    drops = [];
    lastAim;
    pendingFling = null;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? 34, this.radio = n.radio ?? 24, this.dir = S(t.pos, r, o(t.direction)), this.lastAim = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Charge`, .5) || t.playHold(`Attack`, .05), this.emitirFase(`charge`)
    }
    update(e) {
      switch (this.tFase += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
        case `charge`:
          !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? this.abort() : this.updateCharge(e);
          break;
        case `lunge`:
          this.updateLunge();
          break;
        case `stuck`:
          this.tFase >= B.parada && this.finish(!0, B.recuperaGolpe);
          break;
        case `recover`:
          this.tFase >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.updateFling(e), this.updateDrops(), this.fase === `done` && this.terminoLoDeDespues
    }
    destroy() {
      this.release(), this.endFling()
    }
    get terminoLoDeDespues() {
      return (!this.fling || this.fling.done) && this.drops.length === 0
    }
    updateCharge(e) {
      let t = O(this.tFase, B.carga);
      this.steer(e), t >= 1 && this.startLunge()
    }
    startLunge() {
      this.fase = `lunge`, this.tFase = 0, this.k = 0, this.origen = this.caster.pos, this.caster.playHold(`Attack`, re), this.emitirFase(`lunge`)
    }
    updateLunge() {
      if (!this.caster.isAlive) {
        this.fin = `cae`, this.emitirFase(`cae`), this.finish(!1, B.recuperaFallo);
        return
      }
      let t = this.k,
        n = Math.min(1, this.tFase / B.embestida),
        r = f(this.ctx, this.caster),
        i = W(this.origen, this.dir, this.alcance, t, n, r, this.radio + l.bodyRadius),
        a = i ? i.k : n,
        o = H(this.origen, this.dir, this.alcance, a).cuerpo,
        s = c(e(this.ctx), this.caster.pos, o, l.bodyRadius),
        u = s.x !== o.x || s.z !== o.z;
      this.k = u ? t : a, this.moveCaster(u ? this.caster.pos : o), i ? this.strike(i.id) : (u || n >= 1) && this.errar()
    }
    strike(e) {
      let t = e.canBeLaunched,
        n = y(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: t ? 0 : void 0,
          stun: t ? B.fueraDeJuego : void 0,
          lanza: t ? `despide` : void 0
        }, this.caster.pos);
      if (!n) {
        this.errar();
        return
      }
      this.fase = `stuck`, this.tFase = 0, this.fin = `golpe`, this.landed = K(n), n.dano > 0 && e.isAlive && t && (this.pendingFling = e);
      let r = {
        x: e.x - this.dir.x * l.bodyRadius * .6,
        z: e.z - this.dir.z * l.bodyRadius * .6
      };
      this.emitirFase(`golpe`, {
        a: e,
        en: r,
        dano: n.dano
      })
    }
    errar() {
      this.fin = `fallo`, this.emitirFase(`fallo`), this.finish(!1, B.recuperaFallo)
    }
    finish(e, t) {
      if (this.fase = `recover`, this.tFase = 0, this.recoverFor = t, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0), e && (this.pendingFling && this.startFling(this.pendingFling), this.pendingFling = null, this.landed))
        for (let e of V) this.drops.push({
          stat: e.stat,
          etapas: e.etapas,
          at: this.tiempo + e.en
        });
      this.emitirFase(`recover`)
    }
    abort() {
      this.fase = `done`, this.fin = `ahogo`, this.release(), this.emitirFase(`ahogo`)
    }
    startFling(t) {
      this.fling = {
        actor: t,
        d: q(this.caster.pos, t.pos, this.dir, e(this.ctx)),
        t: 0,
        landed: !1,
        done: !1
      }
    }
    updateFling(e) {
      let t = this.fling;
      if (!t || t.done) return;
      let n = t.actor;
      if (n.isRetired || !n.isAlive) {
        this.endFling();
        return
      }
      t.t += e;
      let {
        d: r
      } = t, i = n.sizeFactor || 1;
      if (t.t < r.vuelo) {
        let e = J(r, t.t);
        n.x = e.x, n.z = e.z, n.altura = Y(r, t.t) * B.alturaVuelo / i, n.immobilize(.12);
        return
      }
      t.landed || (t.landed = !0, n.x = t.d.destino.x, n.z = t.d.destino.z, n.altura = 0, this.emitirFase(`aterriza`, {
        a: n
      }));
      let a = t.t - r.vuelo,
        o = Math.min(1, Math.max(0, a / .2));
      n.altura = a < .2 ? B.alturaVuelo * .25 * 4 * o * (1 - o) / i : 0, t.t >= r.vuelo + r.tumbado && this.endFling()
    }
    endFling() {
      let e = this.fling;
      if (!e || e.done) return;
      e.done = !0;
      let t = e.actor;
      t.isRetired || (t.altura = 0, t.startLaunchGrace())
    }
    updateDrops() {
      for (let e = this.drops.length - 1; e >= 0; e--) {
        let t = this.drops[e];
        !t || this.tiempo < t.at || (this.drops.splice(e, 1), d(this.ctx, this.caster, t.stat, t.etapas, t.segundos) !== 0 && this.emitirFase(`baja`))
      }
    }
    steer(e) {
      let t = E(this.ctx, this.caster, this.dir, this.lastAim, B.giroMax * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    moveCaster(e) {
      this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z)
    }
    release() {
      this.released || (this.released = !0, w(this.caster))
    }
    emitirFase(e, t = {}) {
      ee(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  },
  Q = {
    alcancePorDefecto: 34,
    radioPorDefecto: 24,
    frente: U,
    paso: B.paso,
    alcanza: G,
    margenBot: .85
  };

function $(e, t, n, r, i) {
  let a = new ie(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var ae = {
  ...i,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: D(Q),
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new ne(e, t))),
  indicator: z(Q)
};
export {
  ae as
  default
};
