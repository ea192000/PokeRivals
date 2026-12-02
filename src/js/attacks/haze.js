import {
  ja as e,
  or as t,
  zi as n
} from "/js/rules/regions.js";
import {
  D as r,
  gt as i,
  ht as a,
  l as o,
  o as s,
  vt as c,
  yt as l
} from "/js/game/curves.js";
import {
  f as u,
  t as d
} from "/js/game/textures.js";
import {
  l as f
} from "/js/rules/rules.js";
import {
  t as p
} from "/js/game/battle-events.js";
import {
  n as m
} from "/js/game/visual-random.js";
import {
  t as h
} from "/js/effects/landing.js";
import {
  t as g
} from "/js/effects/mist-cloud.js";
var _ = {
    sopla: .3,
    expande: .35,
    dura: 2.6,
    disipa: 1
  },
  v = _.sopla + _.expande + _.dura,
  y = v + _.disipa;

function b(e, t) {
  if (!(e >= _.sopla) || e >= v) return 0;
  let n = Math.min(1, (e - _.sopla) / _.expande);
  return t * (1 - (1 - n) * (1 - n))
}

function x(e, t, r, i) {
  return t > 0 && i !== `subsuelo` && n(e, r) <= t
}
var S = {
    deep: 8230838,
    body: 13031918,
    light: 16186367,
    glint: 15268351
  },
  C = [15332351, 13624053, 16777215],
  w = {
    alto: 60,
    density: .95,
    breath: 70,
    wisps: 14,
    glitter: 20
  },
  T = class {
    ctx;
    caster;
    regla;
    centro;
    radio;
    cloud = new g(S, `haze`);
    soltarOyente;
    acc = {
      breath: 0,
      wisps: 0,
      glitter: 0
    };
    constructor(e, t) {
      this.ctx = e, this.caster = t.caster, this.regla = t, this.centro = t.centro, this.radio = t.radio, e.fx.floor.addChild(this.cloud.floor), e.fx.world.addChildAt(this.cloud.puff, 0), this.soltarOyente = c(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.a && this.borrado(e.a)
      })
    }
    get t() {
      return this.regla.t
    }
    update(e) {
      return this.t < _.sopla ? this.regla.acabada ? !0 : (this.emitBreath(e, .5), !1) : (this.t < _.sopla + _.expande && this.emitBreath(e, 1), this.drawCloud(), this.emitMist(e), this.regla.acabada)
    }
    destroy() {
      this.soltarOyente(), this.cloud.destroy()
    }
    drawCloud() {
      let e = s(o(this.t, _.sopla, _.sopla + _.expande)),
        t = 1 - o(this.t, v, y),
        n = 1 + .15 * o(this.t, v, y);
      this.cloud.draw({
        center: this.centro,
        radio: this.radio * Math.max(.15, e) * n,
        alto: w.alto * (.4 + .6 * e),
        camX: this.ctx.fx.camX,
        time: this.t * .8,
        density: w.density * Math.min(1, e * 1.4) * t,
        glint: .6 * t
      })
    }
    borrado(e) {
      e.reproject(), this.ctx.fx.floatingText(r(e), p().cambiosBorrados, 14676991, e.depthScale * .85), this.frostPuff(e)
    }
    emitBreath(t, n) {
      if (!this.caster.isAlive) return;
      let r = d(),
        i = this.caster.bodyScreenPoint,
        a = e(this.centro.x, this.centro.z, this.ctx.fx.camX),
        o = this.caster.depthScale,
        s = a.sx - i.x,
        c = a.sy - 12 * a.scale - i.y,
        l = Math.hypot(s, c) || 1;
      for (this.acc.breath += t * w.breath * n; this.acc.breath >= 1;) {
        --this.acc.breath;
        let e = (90 + Math.random() * 140) * o,
          t = (Math.random() - .5) * .5,
          n = s / l * e - c / l * e * t,
          a = c / l * e + s / l * e * t;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: i.x,
          y: i.y,
          vx: n,
          vy: a,
          drag: 1.6,
          life: .6 + Math.random() * .4,
          scaleFrom: .08 * o,
          scaleTo: .3 * o,
          alphaFrom: .45,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 1.5,
          tint: m(C),
          blend: `normal`,
          depthScale: o
        })
      }
    }
    emitMist(e) {
      let t = d(),
        n = 1 - o(this.t, v, y),
        r = o(this.t, _.sopla, _.sopla + _.expande);
      for (this.acc.wisps += e * w.wisps * n * r, this.acc.glitter += e * w.glitter * n * r; this.acc.wisps >= 1;) {
        --this.acc.wisps;
        let e = this.randomInside(.85),
          n = e.scale;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: e.sx,
          y: e.sy - Math.random() * 20 * n,
          vx: (Math.random() - .5) * 14 * n,
          vy: -(2 + Math.random() * 5) * n,
          drag: .3,
          life: 1.4 + Math.random() * .8,
          scaleFrom: .2 * n,
          scaleTo: .42 * n,
          alphaFrom: .22,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * .6,
          tint: m(C),
          blend: `normal`,
          depthScale: n
        })
      }
      for (; this.acc.glitter >= 1;) {
        --this.acc.glitter;
        let e = this.randomInside(.9),
          n = e.scale;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.sx,
          y: e.sy - Math.random() * w.alto * .7 * n,
          vx: 0,
          vy: -4 * n,
          life: .5 + Math.random() * .4,
          scaleFrom: .1 * n,
          scaleTo: .02 * n,
          alphaFrom: .9,
          alphaTo: 0,
          rotation: Math.random() * .8,
          tint: 16777215,
          blend: `add`,
          depthScale: n
        })
      }
    }
    frostPuff(e) {
      let t = d(),
        n = e.bodyScreenPoint,
        r = e.depthScale;
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: n.x,
        y: n.y,
        life: .4,
        scaleFrom: .2 * r,
        scaleTo: .5 * r,
        alphaFrom: .6,
        alphaTo: 0,
        tint: 14479359,
        blend: `normal`,
        depthScale: r
      }), this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 60) * r;
        return {
          texture: t.spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .7 - 10 * r,
          drag: 2.5,
          life: .4 + Math.random() * .3,
          scaleFrom: .12 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(C),
          blend: `normal`,
          depthScale: r
        }
      })
    }
    randomInside(t) {
      let n = Math.random() * Math.PI * 2,
        r = Math.sqrt(Math.random()) * this.radio * t;
      return e(this.centro.x + Math.cos(n) * r, this.centro.z + Math.sin(n) * r, this.ctx.fx.camX)
    }
  },
  E = class {
    id = a();
    caster;
    move;
    centro;
    radio;
    t = 0;
    released = !1;
    acabada = !1;
    ctx;
    hitsAtStart;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.centro = r, this.radio = n.radio ?? 64, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Idle`)
    }
    update(e) {
      if (this.t += e, this.t < _.sopla) return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.soltar(), this.acabada = !0, !0) : !1;
      this.soltar();
      let t = b(this.t, this.radio);
      return t > 0 && this.borrar(t), this.t >= y && (this.acabada = !0, !0)
    }
    destroy() {
      this.soltar()
    }
    borrar(e) {
      for (let t of this.ctx.actors) t.isAlive && x(this.centro, e, t.pos, t.estado) && t.resetStages() !== 0 && l(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `borra`,
        t: this.t,
        a: t
      })
    }
    soltar() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  D = [`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`];

function O(e, t, n, r, a) {
  let o = new E(e, t, n, f(e, t, r, u(n)));
  return a?.(o), i(e).add(o), !0
}
var k = {
  ...t,
  cast: (e, t, n, r) => O(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n,
      player: r
    }) => t <= u(e) && (D.some(e => r.stageOf(e) > 0) || D.some(e => n.stageOf(e) < 0) && t <= (e.radio ?? 64))
  },
  cast: (e, t, n, r) => O(e, t, n, r, t => e.fx.add(new T(e, t))),
  indicator: {
    draw: h(64, u),
    wouldHit(e) {
      let t = f(e.ctx, e.caster, e.cursor, u(e.move));
      return e.ctx.actors.some(n => n.isAlive && D.some(e => n.stageOf(e) !== 0) && x(t, e.move.radio ?? 64, n.pos, n.estado))
    }
  }
};
export {
  k as
  default
};
