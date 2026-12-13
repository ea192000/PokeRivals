// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  $a as e,
  Oa as t,
  Pi as n,
  Ua as r,
  Ui as i,
  Xi as a,
  ja as o,
  qn as s,
  uo as c,
  zi as l,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as u,
  Gt as d,
  Q as f,
  gt as p,
  ht as m,
  l as h,
  n as g,
  o as _,
  v,
  vt as y,
  yt as b
} from "/js/game/curves.js";
import {
  s as x
} from "/js/engine/filter.js";
import {
  f as S,
  p as C,
  t as w
} from "/js/game/textures.js";
import {
  m as T
} from "/js/game/index.js";
import {
  r as E
} from "/js/game/indicator-shapes.js";
import {
  n as D
} from "/js/game/visual-random.js";
import {
  n as O,
  t as k
} from "/js/effects/rock-art.js";
import {
  c as A,
  l as j
} from "/js/effects/rock-shapes.js";
import {
  n as M,
  r as N
} from "/js/effects/rock-mesh.js";
import {
  e as P
} from "/js/effects/slow-down.js";
import {
  t as F
} from "/js/effects/ground-break-art.js";
import {
  n as I
} from "/js/effects/rock-slide-shared.js";
var L = {
  invocacion: n.instantaneo,
  cae: .5,
  entreRocas: .035,
  avisoDesde: .08,
  rocas: 6,
  radioAnillo: .78,
  radioRoca: [.3, .38],
  jitterAngulo: .12,
  empuje: 18,
  aturdimiento: c.hitStun,
  contacto: `proyectil`,
  // Official: −1 Speed stage (stats rework 12/12/2026; it was "70% of its speed")
  ralentiza: {
    etapas: 1,
    // Stage rebalance (12/12/2026): standard medium duration (it was 2.5 s)
    segundos: PRdur.media
  },
  escombros: 1.2
};

function R(e, n, i, a) {
  let o = L.rocas,
    s = a() * Math.PI * 2,
    [c, l] = L.radioRoca;
  return Array.from({
    length: o
  }, (u, d) => {
    let f = s + d / o * Math.PI * 2 + (a() * 2 - 1) * L.jitterAngulo,
      p = i * L.radioAnillo;
    return {
      pos: r(e, {
        x: n.x + t.cos(f) * p,
        z: n.z + t.sin(f) * p
      }),
      radio: i * (c + (l - c) * a()),
      orden: a()
    }
  }).sort((e, t) => e.orden - t.orden).map((e, t) => ({
    pos: e.pos,
    radio: e.radio,
    cae: L.cae + t * L.entreRocas
  }))
}

function z(e, t, n, r) {
  return i(L.contacto, r) > 0 && l(e, n) <= t
}

function B(e, t, n, r, i) {
  return r !== `suelo` || !(i >= L.cae) || i > L.cae + L.escombros ? !1 : l(e, n) <= t
}

function V(e, t) {
  if (t < L.avisoDesde || t > e.cae) return 0;
  let n = (t - L.avisoDesde) / Math.max(1e-6, e.cae - L.avisoDesde);
  return .3 + .7 * n * n
}

function H(t, n, r, i) {
  let o = f(t, n).map(e => e.pos);
  return I(e(t), n.pos, i, o, S(r) || 180, c.aimAssistRadius, a(n.direction))
}
var U = class {
    caster;
    move;
    centro;
    radio;
    pilares;
    id = m();
    t = 0;
    fin = null;
    ctx;
    hitsAtStart;
    frenados = new Set;
    struck = !1;
    released = !1;
    constructor(t, n, r, i) {
      this.ctx = t, this.caster = n, this.move = r, this.centro = i, this.radio = r.radio ?? 52, this.pilares = R(e(t), i, this.radio, d(t).siguiente).map(e => ({
        roca: e,
        landed: !1
      })), this.hitsAtStart = n.hitsTaken, n.lockControl(!0), n.faceTowardWorld(i), n.playOnce(`Charge`, `Special`, `Attack`)
    }
    update(e) {
      if (this.t += e, !this.released) {
        if (this.t < L.invocacion && (!this.caster.isAlive || T(this.caster, this.hitsAtStart, this.t - e, L.invocacion))) return this.fin = {
          tipo: `ahogo`,
          t: this.t
        }, this.avisar(`ahogo`), this.release(), !0;
        this.t >= L.invocacion && this.release()
      }
      for (let e of this.pilares) !e.landed && this.t >= e.roca.cae && (e.landed = !0, this.avisar(`clavada`, {
        en: e.roca.pos
      }));
      return !this.struck && this.pilares.some(e => e.landed) && this.golpe(), this.struck && this.frenarEscombros(), this.struck && this.t >= L.cae + L.escombros && this.pilares.every(e => e.landed)
    }
    destroy() {
      this.release()
    }
    golpe() {
      this.struck = !0;
      for (let e of u(this.ctx, this.caster)) {
        if (!z(this.centro, this.radio, e.pos, e.estado)) continue;
        let t = v(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: L.contacto,
          knockback: L.empuje,
          stun: L.aturdimiento
        }, this.centro);
        t && !t.bloqueado && this.frenar(e)
      }
    }
    frenarEscombros() {
      // Stats rework (12/12/2026, decision F): the debris no longer slows; the hit already lowers 1 Speed stage
    }
    frenar(e) {
      let {
        etapas: t,
        segundos: n
      } = L.ralentiza;
      this.frenados.add(e), P(this.ctx, e, t, n), this.avisar(`frenado`, {
        a: e
      })
    }
    avisar(e, t = {}) {
      b(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  W = {
    fall: .24,
    height: 300,
    embed: 4,
    look: .95,
    tall: .62,
    crumble: .32
  },
  G = {
    streak: 70,
    stuck: 32,
    summon: 60
  },
  K = class {
    ctx;
    caster;
    regla;
    pilares;
    trabados = [];
    acc = {
      streak: 0,
      stuck: 0,
      summon: 0
    };
    ground = new F;
    soltarOyente;
    t = 0;
    clavadas = 0;
    cancelled = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, O();
      let n = w(),
        r = this.caster.container.parent ?? e.fx.world,
        i = Math.floor(Math.random() * 1e3);
      e.fx.floor.addChild(this.ground.mesh), this.pilares = t.pilares.map((t, a) => {
        let o = i + a * 5,
          s = new M(N(`pilar`, o)),
          c = q(n.glow, 2365195);
        return e.fx.floor.addChild(c), r.addChild(s.mesh), {
          roca: t.roca,
          rock: s,
          yaw: Math.random() * 6.28,
          seed: o,
          shadow: c,
          lean: (Math.random() - .5) * .18,
          landed: !1,
          dusted: !1,
          crumbled: !1
        }
      }), this.soltarOyente = y(e).escuchar(e => this.alEmitir(e))
    }
    update(e) {
      if (this.t += e, this.cancelled) {
        this.ground.hide();
        for (let e of this.pilares) e.rock.hide(), e.shadow.visible = !1;
        return !0
      }
      this.t < L.invocacion && this.emitSummon(e);
      for (let t of this.pilares) this.updatePilar(t, e);
      this.ground.draw(this.pits(), this.ctx.fx.camX), this.updateStuck(e);
      let t = L.cae + L.escombros + W.crumble + .4,
        n = this.trabados.every(e => this.t >= e.hasta || !e.actor.isAlive);
      return this.t >= t && n
    }
    destroy() {
      this.soltarOyente(), this.ground.destroy();
      for (let e of this.pilares) e.rock.destroy(), e.shadow.destroy()
    }
    alEmitir(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) {
        if (e.nombre === `ahogo`) this.cancelled = !0;
        else if (e.nombre === `clavada` && e.en) {
          let t = this.pilares.find(t => t.roca.pos === e.en);
          if (!t) return;
          this.land(t)
        } else e.nombre === `frenado` && e.a && this.frenar(e.a, e.t)
      }
    }
    pits() {
      let e = L.cae + L.escombros + W.crumble,
        t = 1 - h(this.t, e, e + .4);
      return this.pilares.filter(e => e.landed).map(e => {
        let n = this.t - e.roca.cae,
          r = _(h(n, 0, .1));
        return {
          at: e.roca.pos,
          radius: e.roca.radio * 1.6,
          open: r,
          crater: .6 * r,
          heave: r,
          glow: 1 - h(n, .04, .35),
          seed: e.seed * .11,
          fade: t
        }
      })
    }
    updatePilar(e, t) {
      let n = this.ctx.fx.camX,
        r = o(e.roca.pos.x, e.roca.pos.z, n),
        i = r.scale,
        a = e.roca.radio,
        s = o(e.roca.pos.x, e.roca.pos.z + a, n),
        c = Math.max(.25, Math.min(.8, (r.sy - s.sy) / Math.max(1, a * i))),
        l = V(e.roca, this.t);
      e.shadow.visible = l > 0, l > 0 && J(e.shadow, r.sx, r.sy, a * 2.2 * l * i, c, .55 * l + .15);
      let u = e.roca.cae - W.fall,
        d = L.cae + L.escombros;
      if (this.t < u || e.crumbled) {
        e.rock.hide();
        return
      }
      let f = a * i * W.look,
        p = W.tall * 1.3;
      if (e.rock.mesh.zIndex = -e.roca.pos.z, this.t < e.roca.cae) {
        let n = h(this.t, u, e.roca.cae),
          a = W.height * (1 - g(n));
        e.rock.draw({
          floorX: r.sx,
          floorY: r.sy,
          unit: f,
          height: a * i,
          rot: this.rotOf(e, 1.5 - n),
          scale: [1, p * (1 + .25 * (1 - n)), 1],
          alpha: Math.min(1, n * 4),
          dust: .15
        }), this.emitStreak(t, r.sx, r.sy - a * i, f);
        return
      }
      let m = this.t - e.roca.cae,
        _ = Math.exp(-m * 18) * Math.sin(m * 40) * .06,
        v = h(this.t, d, d + W.crumble);
      if (v >= 1 && !e.crumbled) {
        e.crumbled = !0, e.rock.hide();
        return
      }
      let y = W.embed * Math.min(1, m / .05) + 14 * g(v);
      e.rock.draw({
        floorX: r.sx,
        floorY: r.sy,
        unit: f,
        height: -y * i,
        rot: this.rotOf(e, .5),
        scale: [1 + _, p * (1 - _) * (1 - .25 * v), 1 + _],
        alpha: 1 - v * v,
        flash: .45 * Math.exp(-m * 22),
        soil: .7,
        dust: .15,
        crack: .6 + .4 * v
      }), v > 0 && !e.dusted && (e.dusted = !0, this.crumbleBurst(r.sx, r.sy, i, a))
    }
    rotOf(e, t) {
      return j({
        yaw: e.yaw,
        rueda: A(-e.lean * t)
      })
    }
    land(e) {
      e.landed = !0, e.shadow.visible = !1;
      let t = this.ctx.fx.camX,
        n = o(e.roca.pos.x, e.roca.pos.z, t),
        r = n.scale,
        i = w(),
        a = e.roca.radio;
      this.ctx.fx.shake(this.clavadas === 0 ? 6 : 3, .18), this.clavadas += 1, this.ctx.fx.smoke.burst(9, e => {
        let t = e / 9 * Math.PI * 2 + Math.random() * .4,
          o = (80 + Math.random() * 70) * r;
        return {
          texture: i.puff,
          x: n.sx + Math.cos(t) * a * .6 * r,
          y: n.sy + Math.sin(t) * a * .25 * r,
          vx: Math.cos(t) * o,
          vy: Math.sin(t) * o * .35 - 25 * r,
          drag: 2.4,
          life: .5 + Math.random() * .3,
          scaleFrom: .25 * r,
          scaleTo: .7 * r,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .6 ? k.dust : k.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      });
      let s = O();
      this.ctx.fx.particles.burst(7, e => {
        let t = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          o = (110 + Math.random() * 140) * r;
        return {
          texture: s[e % s.length] ?? i.rock,
          x: n.sx + (Math.random() - .5) * a * r,
          y: n.sy,
          vx: Math.cos(t) * o,
          vy: Math.sin(t) * o,
          gravity: 700 * r,
          drag: .4,
          life: .4 + Math.random() * .25,
          scaleFrom: (.14 + Math.random() * .12) * r,
          scaleTo: .09 * r,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: r
        }
      })
    }
    crumbleBurst(e, t, n, r) {
      let i = w(),
        a = O();
      this.ctx.fx.particles.burst(8, o => {
        let s = -Math.PI / 2 + (Math.random() - .5) * 2,
          c = (40 + Math.random() * 80) * n;
        return {
          texture: a[o % a.length] ?? i.rock,
          x: e + (Math.random() - .5) * r * n,
          y: t - Math.random() * r * 2 * n,
          vx: Math.cos(s) * c,
          vy: Math.sin(s) * c,
          gravity: 600 * n,
          life: .35 + Math.random() * .2,
          scaleFrom: (.12 + Math.random() * .1) * n,
          scaleTo: .07 * n,
          alphaFrom: 1,
          alphaTo: .4,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(4, () => ({
        texture: i.puff,
        x: e + (Math.random() - .5) * r * n,
        y: t - Math.random() * r * n,
        vx: (Math.random() - .5) * 30 * n,
        vy: -20 * n,
        drag: 1.6,
        life: .5 + Math.random() * .2,
        scaleFrom: .25 * n,
        scaleTo: .6 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: k.dust,
        rotation: Math.random() * 6.28,
        depthScale: n
      }))
    }
    frenar(e, t) {
      this.trabados.push({
        actor: e,
        hasta: t + L.ralentiza.segundos
      }), e.reproject(), e.flashTint(k.dust, .25);
      let n = w(),
        r = e.feetScreenPoint,
        i = e.depthScale;
      this.ctx.fx.smoke.burst(6, () => ({
        texture: n.puff,
        x: r.x + (Math.random() - .5) * 20 * i,
        y: r.y,
        vx: (Math.random() - .5) * 60 * i,
        vy: -30 * i,
        drag: 2,
        life: .45 + Math.random() * .2,
        scaleFrom: .2 * i,
        scaleTo: .55 * i,
        alphaFrom: .75,
        alphaTo: 0,
        tint: k.dust,
        rotation: Math.random() * 6.28,
        depthScale: i
      }))
    }
    emitSummon(e) {
      let t = w(),
        n = this.caster.feetScreenPoint,
        r = this.caster.depthScale;
      for (this.acc.summon += e * G.summon; this.acc.summon >= 1;) {
        --this.acc.summon;
        let e = Math.random() * Math.PI * 2;
        this.ctx.fx.particles.spawn({
          texture: t.rock,
          x: n.x + Math.cos(e) * 22 * r,
          y: n.y + Math.sin(e) * 8 * r,
          vy: -(90 + Math.random() * 60) * r,
          drag: 1.5,
          life: .25,
          scaleFrom: (.1 + Math.random() * .08) * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: k.tones[1],
          rotation: Math.random() * 6.28,
          rotationSpeed: 8,
          depthScale: r
        })
      }
    }
    emitStreak(e, t, n, r) {
      let i = w();
      this.acc.streak += e * G.streak;
      let a = r / 29;
      for (; this.acc.streak >= 1;) {
        --this.acc.streak;
        let e = r * 2;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: t + (Math.random() - .5) * e,
          y: n - e * (.8 + Math.random()),
          vx: 0,
          vy: -10,
          life: .1,
          scaleFrom: .5 * a * 2,
          scaleTo: .2 * a * 2,
          alphaFrom: .6,
          alphaTo: 0,
          tint: k.dust,
          rotation: Math.PI / 2,
          stretch: 3
        })
      }
    }
    updateStuck(e) {
      let t = this.trabados.filter(e => this.t < e.hasta && e.actor.isAlive);
      if (t.length === 0) return;
      let n = w();
      for (this.acc.stuck += e * G.stuck * t.length; this.acc.stuck >= 1;) {
        --this.acc.stuck;
        let e = D(t);
        if (!e) continue;
        let r = e.actor.feetScreenPoint,
          i = e.actor.depthScale;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: r.x + (Math.random() - .5) * 24 * i,
          y: r.y - 2 * i,
          vx: (Math.random() - .5) * 14 * i,
          vy: -8 * i,
          drag: 1.5,
          life: .5 + Math.random() * .3,
          scaleFrom: .14 * i,
          scaleTo: .38 * i,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? k.dust : k.dustDark,
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
  };

function q(e, t) {
  let n = new x(e);
  return n.anchor.set(.5), n.tint = t, n.visible = !1, n
}

function J(e, t, n, r, i, a) {
  let o = r / 128;
  e.position.set(t, n), e.scale.set(o, o * i), e.alpha = a
}

function Y(e, t, n, r, i) {
  let a = new U(e, t, n, H(e, t, n, r));
  return i?.(a), p(e).add(a), !0
}
var X = {
  ...s,
  cast: (e, t, n, r) => Y(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= S(e) + (e.radio ?? 52) * .5,
    alcanzaAire: !0,
    lead: () => L.cae
  },
  cast: (e, t, n, r) => Y(e, t, n, r, t => e.fx.add(new K(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = H(t, n, r, i);
      e.rangeCircle(n.pos, S(r)), e.target(o, C(n.pos, o, a), r.radio ?? 52, {
        gap: 0,
        fill: .24
      }), e.feetRing(n, C(n.pos, o, a))
    },
    wouldHit: e => E(e, L.contacto, H(e.ctx, e.caster, e.move, e.cursor), e.move.radio ?? 52)
  }
};
export {
  X as
  default
};
