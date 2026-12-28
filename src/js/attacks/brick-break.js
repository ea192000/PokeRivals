import {
  $a as e,
  $r as t,
  Pi as n,
  Vi as r,
  Xi as i,
  ja as a,
  no as o,
  uo as s,
  wo as c,
  zi as l
} from "/js/rules/regions.js";
import {
  N as u,
  Y as d,
  a as f,
  gt as p,
  ht as m,
  l as h,
  ln as g,
  o as _,
  t as v,
  v as y,
  vt as b,
  xn as x,
  yt as S
} from "/js/game/curves.js";
import {
  p as C,
  t as w
} from "/js/game/textures.js";
import {
  i as T,
  r as E
} from "/js/game/release.js";
import {
  nt as D
} from "/js/game/index.js";
import {
  l as O,
  o as ee
} from "/js/game/indicator-shapes.js";
import {
  At as k
} from "/js/rules/rules.js";
import {
  c as A
} from "/js/effects/beam-shared.js";
import {
  a as j,
  i as M,
  l as N,
  o as P,
  r as F,
  s as I,
  u as L
} from "/js/effects/chop-mesh-shared.js";
import {
  n as R,
  t as z
} from "/js/effects/ki-chop.js";
import {
  t as B
} from "/js/effects/ki-cracks.js";
var V = {
  carga: n.corto,
  giroMax: 6,
  tajo: .1,
  paso: 18,
  separacion: 28,
  empuje: 34,
  aturdimiento: .34,
  parada: .11,
  recuperaGolpe: .18,
  recuperaFallo: .34
};

function H(e) {
  return V.paso + e
}

function U(e, t, n) {
  let r = H(n);
  return {
    x: e.x + t.x * r,
    z: e.z + t.z * r
  }
}

function W(e, t, n, i) {
  let a = V.paso;
  for (let o of n) {
    let n = o.pos.x - e.x,
      s = o.pos.z - e.z,
      c = n * t.x + s * t.z,
      l = Math.abs(-n * t.z + s * t.x);
    c <= 0 || l > i + r(o) || (a = Math.min(a, Math.max(0, c - V.separacion)))
  }
  return a
}

function G(e, t, n, r) {
  let i = n * g(r);
  return {
    x: e.x + t.x * i,
    z: e.z + t.z * i
  }
}

function K(e, n, r, i, a) {
  let o = i.filter(t => D(e, n, t.pos)),
    s = t(e, U(e, n, r), o, a);
  return s ? {
    id: s.id,
    at: s.at
  } : null
}

function q(e, t, n, r, i) {
  if (!D(e, t, i)) return !1;
  let a = H(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}
var J = .55,
  Y = class {
    caster;
    move;
    id = m();
    alcance;
    radio;
    dir;
    origin;
    fase = `charge`;
    t = 0;
    impacto = null;
    cortada = !1;
    ctx;
    hitsAtStart;
    lastAim;
    step = 0;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? 42, this.radio = n.radio ?? 25, this.dir = C(t.pos, r, i(t.direction)), this.lastAim = r, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, .05)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && x(this.move.id, this.fase)), this.t += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.cortada = !0, this.release(), this.fase = `done`, !0;
          this.steer(e), h(this.t, 0, V.carga) >= 1 && this.startChop();
          break;
        case `chop`:
          this.updateChop();
          break;
        case `stuck`:
          this.t >= V.parada && this.enterRecover(V.recuperaGolpe);
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done`
    }
    destroy() {
      this.release()
    }
    startChop() {
      this.fase = `chop`, this.t = 0, this.origin = this.caster.pos, this.step = W(this.origin, this.dir, d(this.ctx, this.caster), this.radio + s.bodyRadius), this.caster.playHold(`Attack`, J), this.emitirFase(`chop`)
    }
    updateChop() {
      if (!this.caster.isAlive) {
        this.land(!1);
        return
      }
      let t = Math.min(1, this.t / V.tajo),
        n = G(this.origin, this.dir, this.step, t),
        r = o(e(this.ctx), this.caster.pos, n, s.bodyRadius);
      this.caster.x = r.x, this.caster.z = r.z, t >= 1 && this.land(!0)
    }
    land(e) {
      let t = U(this.origin, this.dir, this.alcance),
        side = this.ctx.ladoDe?.(this.caster);
      // Only the rivals' barriers, never the ally's
      e && u(this.caster, t, this.radio, this.ctx.actors.filter(a => side === void 0 || this.ctx.ladoDe(a) !== side));
      let n = e ? K(this.origin, this.dir, this.alcance, d(this.ctx, this.caster), this.radio + s.bodyRadius) : null;
      this.impacto = {
        at: t,
        hit: n !== null
      }, this.emitirFase(`cae`, {
        en: t,
        a: n?.id
      }), n ? (this.strike(n.id), this.fase = `stuck`, this.t = 0) : this.enterRecover(V.recuperaFallo)
    }
    strike(e) {
      let t = y(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: V.empuje,
        stun: V.aturdimiento
      }, this.caster.pos);
      this.emitirFase(`golpe`, {
        a: e,
        dano: t?.dano ?? 0
      })
    }
    enterRecover(e) {
      this.fase = `recover`, this.t = 0, this.recoverFor = e, T(this.caster)
    }
    steer(e) {
      let t = k(this.ctx, this.caster, this.dir, this.lastAim, V.giroMax * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    release() {
      this.released || (this.released = !0, E(this.caster, !0))
    }
    emitirFase(e, t = {}) {
      S(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  },
  X = {
    pose: J,
    handLength: .72,
    handWidth: .25,
    shoulder: 1.25,
    shoulderMin: 16,
    shoulderMax: 46,
    handOut: .22,
    trailOut: .2,
    flareTime: .3,
    crackOpen: .12,
    crackCool: .9,
    crackLife: 1.6,
    missCrack: .7
  },
  Z = {
    gather: 70,
    wisps: 55,
    streaks: 120
  },
  Q = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    chop = new R;
    floor = new B;
    flash;
    acc = {
      gather: 0,
      wisps: 0,
      streaks: 0
    };
    soltarOyente;
    altura;
    time = 0;
    fxTime = 0;
    angle = 0;
    impact = null;
    flashAt = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = t.caster;
      this.caster = n, this.alcance = t.alcance, this.radio = t.radio;
      let r = X;
      this.altura = F(n, r), this.angle = M.raised, this.flash = A(w().glow, z.amber), (n.container.parent ?? e.fx.world).addChild(this.chop.mesh), e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.flash), this.soltarOyente = b(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.dano)
      })
    }
    update(e) {
      let t = this.regla;
      if (t.cortada) return this.chop.hide(), this.floor.hide(), !0;
      switch (this.time += e, t.fase !== `stuck` && (this.fxTime += e), t.fase) {
        case `charge`:
          this.updateCharge(e);
          break;
        case `chop`:
          this.updateChop(e);
          break;
        case `stuck`:
          this.drawHand(1, 1, 1, 1);
          break;
        case `recover`:
        case `done`:
          this.drawAfter(e)
      }
      this.drawFloor(), this.drawFlash();
      let n = X,
        r = this.impact ? this.time - this.impact.start : 0;
      return t.fase === `done` && r >= Math.max(n.crackLife, n.handOut, n.flareTime)
    }
    destroy() {
      this.soltarOyente(), this.chop.destroy(), this.floor.destroy(), this.flash.destroy()
    }
    alFase(e, t, n) {
      let r = this.regla.impacto;
      e === `cae` && r ? this.land(r.at, r.hit) : e === `golpe` && t && ((n ?? 0) > 0 && t.flashTint(16760960, .26), this.ctx.fx.shake(12, .34), this.ctx.fx.flash(16761466, .16, .13))
    }
    updateCharge(e) {
      let t = h(this.regla.t, 0, V.carga);
      this.angle = M.raised + .08 * _(t) + Math.sin(this.time * 70) * .012 * t;
      let n = this.drawHand(v(f(t, 2.2)), .35 + .65 * t, 0, 0);
      n && (this.emitGather(e, n, t), this.emitWisps(e, n, .5 + t))
    }
    updateChop(e) {
      this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      let t = Math.min(1, this.regla.t / V.tajo),
        n = this.currentArc();
      this.angle = j({
        ...n,
        desde: n.desde + .08
      }, t);
      let r = this.drawHand(1, 1, Math.min(1, t * 3), 0);
      r && this.emitStreaks(e, r)
    }
    land(e, t) {
      this.impact = {
        at: e,
        start: this.time,
        hit: t,
        size: t ? 1 : X.missCrack
      };
      let n = a(e.x, e.z, this.ctx.fx.camX);
      this.flashAt = {
        x: n.sx,
        y: n.sy,
        s: n.scale,
        start: this.time
      };
      let r = a(this.regla.origin.x, this.regla.origin.z, this.ctx.fx.camX);
      this.emitImpact(n, Math.atan2(n.sy - r.sy, n.sx - r.sx), t ? 1 : X.missCrack), t || this.ctx.fx.shake(5, .2)
    }
    currentArc() {
      let e = this.regla.fase === `charge` ? U(this.caster.pos, this.regla.dir, this.alcance) : U(this.regla.origin, this.regla.dir, this.alcance);
      return P(Math.max(4, l(this.caster.pos, e)), this.altura)
    }
    view() {
      let e = this.ctx.fx.camX,
        t = this.caster.pos,
        n = this.regla.fase === `charge` ? U(t, this.regla.dir, this.alcance) : this.impact?.at ?? U(this.regla.origin, this.regla.dir, this.alcance),
        r = Math.max(4, l(t, n)),
        i = a(t.x, t.z, e),
        o = a(n.x, n.z, e),
        s = I({
          x: (o.sx - i.sx) / r,
          y: (o.sy - i.sy) / r
        }, i.scale, this.regla.dir.x);
      return {
        pivot: N({
          x: i.sx,
          y: i.sy
        }, s, this.altura),
        axes: s,
        arc: P(r, this.altura),
        scale: i.scale
      }
    }
    drawHand(e, t, n, r, i = 1) {
      let a = this.view();
      if (!a) return this.chop.hide(), null;
      let o = X,
        s = this.regla.fase,
        c = s === `charge` || s === `chop` ? this.angle : a.arc.hasta,
        l = s === `charge` ? a.arc : {
          ...a.arc,
          desde: a.arc.desde + .08
        };
      this.chop.draw({
        pivot: a.pivot,
        axes: a.axes,
        arc: l,
        altura: this.altura,
        largo: a.arc.radio * o.handLength,
        ancho: a.arc.radio * o.handWidth,
        angle: c,
        hand: e,
        heat: t,
        trail: n,
        flare: r,
        time: this.fxTime,
        alpha: i
      });
      let u = this.impact?.at.z ?? this.caster.z;
      return this.chop.mesh.zIndex = Math.max(this.caster.container.zIndex, -u) + .002, a
    }
    drawAfter(e) {
      if (!this.impact) {
        this.chop.hide();
        return
      }
      let t = X,
        n = this.impact.hit ? V.parada : 0,
        r = this.time - this.impact.start - n,
        i = 1 - v(r / t.handOut),
        a = 1 - v(r / t.trailOut),
        o = this.impact.hit ? (1 - v(r / t.flareTime)) ** 2 : .5 * (1 - v(r / (t.flareTime * .6))) ** 2,
        s = this.drawHand(i * i, i, a * a, o);
      s && i > .3 && this.emitWisps(e, s, i * .6)
    }
    drawFloor() {
      let e = X,
        t = this.ctx.fx.camX;
      if (!this.impact) {
        let e = h(this.regla.t, 0, V.carga),
          n = this.regla.fase === `charge`,
          r = U(n ? this.caster.pos : this.regla.origin, this.regla.dir, this.alcance),
          i = n ? .35 + .65 * e : 1;
        this.floor.draw({
          center: r,
          radio: this.radio,
          dir: this.regla.dir,
          camX: t,
          time: this.fxTime,
          warn: i,
          crack: 0,
          heat: 1,
          dent: 0,
          alpha: 1
        });
        return
      }
      let n = this.time - this.impact.start,
        r = this.impact.size,
        i = _(v(n / e.crackOpen)) * r,
        a = 1 - v((n - (this.impact.hit ? V.parada : 0)) / e.crackCool),
        o = 1 - v((n - e.crackCool) / (e.crackLife - e.crackCool)),
        s = Math.max(0, 1 - n / .08);
      this.floor.draw({
        center: this.impact.at,
        radio: this.radio,
        dir: this.regla.dir,
        camX: t,
        time: this.fxTime,
        warn: s,
        crack: i,
        heat: a,
        dent: r,
        alpha: o
      })
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / X.flareTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt, i = this.impact?.hit ? 1 : .6;
      this.flash.position.set(t, n - 6 * r), this.flash.scale.set(this.radio * 4.2 * r * i * (.6 + .6 * _(e)) / 128, this.radio * 1.6 * r * i / 128), this.flash.alpha = .6 * (1 - e) * (1 - e)
    }
    handPoint(e, t, n = 0) {
      let r = X,
        i = e.arc.radio * (1 - r.handLength * (1 - t)),
        a = {
          x: Math.cos(this.angle),
          y: Math.sin(this.angle)
        },
        o = a.x * i - a.y * n * r.handWidth * e.arc.radio,
        s = a.y * i + a.x * n * r.handWidth * e.arc.radio;
      return L(e.pivot, e.axes, o, s)
    }
    emitGather(e, t, n) {
      let r = w(),
        i = t.scale;
      for (this.acc.gather += e * Z.gather * (.4 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = this.handPoint(t, .55),
          n = Math.random() * Math.PI * 2,
          a = (34 + Math.random() * 26) * i,
          o = .2 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: r.glow,
          x: e.x + Math.cos(n) * a,
          y: e.y + Math.sin(n) * a * .85,
          vx: -Math.cos(n) * a / o,
          vy: -Math.sin(n) * a * .85 / o,
          life: o,
          scaleFrom: .05 * i,
          scaleTo: .12 * i,
          alphaFrom: .2,
          alphaTo: .95,
          tint: Math.random() < .4 ? z.hot : z.orange,
          blend: `add`,
          depthScale: i
        })
      }
    }
    emitWisps(e, t, n) {
      let r = w(),
        i = t.scale;
      for (this.acc.wisps += e * Z.wisps * n; this.acc.wisps >= 1;) {
        --this.acc.wisps;
        let e = this.handPoint(t, Math.random(), (Math.random() - .3) * 2),
          n = Math.random() < .3;
        this.ctx.fx.particles.spawn({
          texture: n ? r.glow : r.puff,
          x: e.x,
          y: e.y,
          vx: (Math.random() - .5) * 16 * i,
          vy: -(50 + Math.random() * 60) * i,
          drag: 1.5,
          life: .28 + Math.random() * .2,
          scaleFrom: (n ? .09 : .16) * i,
          scaleTo: .03 * i,
          alphaFrom: n ? .9 : .5,
          alphaTo: 0,
          rotation: Math.random() * 3,
          rotationSpeed: 2,
          tint: n ? z.amber : Math.random() < .5 ? z.orange : z.red,
          blend: `add`,
          depthScale: i
        })
      }
    }
    emitStreaks(e, t) {
      let n = w(),
        r = t.scale;
      for (this.acc.streaks += e * Z.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = this.handPoint(t, .6 + Math.random() * .4, (Math.random() - .5) * 1.6),
          i = L(t.pivot, t.axes, -Math.sin(this.angle), Math.cos(this.angle)),
          a = i.x - t.pivot.x,
          o = i.y - t.pivot.y,
          s = Math.hypot(a, o) || 1,
          c = (90 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: e.x,
          y: e.y,
          vx: a / s * c,
          vy: o / s * c,
          drag: 4,
          life: .16 + Math.random() * .12,
          scaleFrom: .3 * r,
          scaleTo: .06 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .4 ? z.hot : z.orange,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        })
      }
    }
    emitImpact(e, t, n) {
      let r = w(),
        i = e.scale,
        a = e.sx,
        o = e.sy,
        s = this.radio * i;
      this.ctx.fx.particles.spawn({
        texture: r.ring,
        x: a,
        y: o,
        life: .32,
        scaleFrom: .3 * i * n,
        scaleTo: 1.9 * i * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: z.amber,
        blend: `add`,
        stretch: 2.4,
        depthScale: i
      }), this.ctx.fx.smoke.spawn({
        texture: r.ring,
        x: a,
        y: o,
        life: .5,
        scaleFrom: .4 * i * n,
        scaleTo: 2.4 * i * n,
        alphaFrom: .5,
        alphaTo: 0,
        tint: z.dust,
        blend: `normal`,
        stretch: 2.4,
        depthScale: i
      });
      let c = Math.round(26 * n);
      this.ctx.fx.particles.burst(c, e => {
        let s = (e % 3 == 0 ? -Math.PI / 2 : t + (e % 2 == 0 ? Math.PI / 2 : -Math.PI / 2)) + (Math.random() - .5) * .9,
          c = (220 + Math.random() * 300) * i * n;
        return {
          texture: r.streak,
          x: a,
          y: o - 4 * i,
          vx: Math.cos(s) * c,
          vy: Math.sin(s) * c * .7 - 60 * i,
          drag: 5,
          gravity: 260 * i,
          life: .24 + Math.random() * .16,
          scaleFrom: .4 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 4 == 0 ? z.core : e % 4 == 1 ? z.hot : z.orange,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.3,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(14 * n), () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          t = (140 + Math.random() * 220) * i * n;
        return {
          texture: r.rock,
          x: a + (Math.random() - .5) * s * .8,
          y: o - Math.random() * 4 * i,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 1,
          gravity: 900 * i,
          life: .5 + Math.random() * .3,
          scaleFrom: (.28 + Math.random() * .4) * i,
          scaleTo: .2 * i,
          alphaFrom: 1,
          alphaTo: .6,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 18,
          tint: Math.random() < .5 ? z.stone : 14207148,
          blend: `normal`,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(Math.round(16 * n), () => {
        let e = Math.random() * Math.PI * 2,
          t = (60 + Math.random() * 120) * i * n;
        return {
          texture: r.puff,
          x: a + Math.cos(e) * s * .4,
          y: o + Math.sin(e) * s * .15,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .35 - 22 * i,
          drag: 2.6,
          life: .7 + Math.random() * .4,
          scaleFrom: .3 * i,
          scaleTo: (.8 + Math.random() * .4) * i * n,
          alphaFrom: .4,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 1.5,
          tint: Math.random() < .5 ? z.dust : z.dustDark,
          blend: `normal`,
          depthScale: i
        }
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new Y(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var te = {
  ...c,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= H(e.alcance ?? 42) + s.bodyRadius + r(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Q(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = n.alcance ?? 42,
        a = ee(n.radio ?? 25);
      e.flatLane(t.pos, r, H(i), a), e.target(U(t.pos, r, i), r, a, {
        gap: 0,
        fill: .26
      }), e.feetRing(t, r)
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 25) + s.bodyRadius;
      return O(e, `melee`).some(n => q(e.caster.pos, e.toCursor, e.move.alcance ?? 42, t + r(n), n.pos))
    }
  }
};
export {
  te as
  default
};
