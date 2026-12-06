import {
  $a as e,
  Bi as t,
  Gi as n,
  Ui as r,
  Xi as i,
  dr as a,
  eo as o,
  ja as s,
  uo as c,
  zi as l
} from "/js/rules/regions.js";
import {
  $ as u,
  D as d,
  Q as f,
  gt as p,
  ht as m,
  l as h,
  o as g,
  t as _,
  vt as v,
  yt as y
} from "/js/game/curves.js";
import {
  s as b
} from "/js/engine/filter.js";
import {
  f as x,
  t as S
} from "/js/game/textures.js";
import {
  n as ee
} from "/js/engine/canvas-renderer.js";
import {
  r as C,
  t as w
} from "/js/game/floor-shapes.js";
import {
  t as T
} from "/js/game/battle-events.js";
import {
  n as E
} from "/js/game/visual-random.js";
import {
  n as D,
  t as O
} from "/js/effects/rock-art.js";
import {
  c as k,
  l as te,
  r as ne
} from "/js/effects/rock-shapes.js";
import {
  n as A,
  r as j
} from "/js/effects/rock-mesh.js";
import {
  i as M
} from "/js/effects/rock-throw-shared.js";
import {
  t as N
} from "/js/effects/thrown.js";
import {
  i as P,
  n as F,
  r as I
} from "/js/effects/floor-traps.js";
var L = {
  carga: .22,
  vuelo: .32,
  duracion: 8,
  fraccion: 1 / 12,
  porRival: 1.5,
  cada: 1,
  raspon: 1 / 32,
  contacto: `picado`
};

function R(e, t, n, i) {
  return r(L.contacto, i) > 0 && l(e, n) <= t
}

function z(e, n) {
  return t(e, `rock`, n)
}

function B(e, t) {
  return H(e, t, L.fraccion)
}

function V(e, t) {
  return H(e, t, L.raspon)
}

function H(e, t, r) {
  return !(t > 0) || !(e > 0) ? 0 : Math.max(1, Math.round(e * r * n(t)))
}

function U(e, t, n, r) {
  return t && !e && r - n >= L.porRival
}

function W(e, t, n) {
  return e && n - t >= L.cada
}
var G = Math.PI * (3 - Math.sqrt(5));

function K(e, t, n = 56) {
  let r = [];
  for (let i = 0; i < n; i++) {
    let a = 2.4 + 2 * t(),
      o = i * G + (t() - .5) * .5,
      s = Math.max(0, e - a) * ((i + t()) / n) ** .7;
    r.push({
      off: {
        x: Math.cos(o) * s,
        z: Math.sin(o) * s
      },
      altura: 5 + 26 * t(),
      fase: t() * Math.PI * 2,
      size: a,
      giro: t() < .5 ? -1 : 1
    })
  }
  return r
}
var q = {
    bob: 2.2,
    spin: .6,
    turn: .35,
    orbit: .06,
    stab: 7,
    scrape: 2,
    stabTime: .09,
    regrow: 1.1,
    dustRate: 26,
    drop: .35,
    fadeOut: .5
  },
  J = 8,
  Y = .66,
  X = [.8, 1.4, .8],
  Z = [0, .3, 0],
  re = class {
    ctx;
    caster;
    regla;
    center;
    radio;
    stones;
    floorG = new ee;
    soltarOyente;
    phase = `carga`;
    t = 0;
    armedAt = 0;
    endAt = 0;
    orbit = 0;
    dustAcc = 0;
    dt = 0;
    crumbled = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.center = t.centro, this.radio = t.radio, D();
      let n = S().disc,
        r = this.caster.container.parent ?? e.fx.world;
      e.fx.floor.addChild(this.floorG);
      let i = Math.floor(Math.random() * 1e3);
      this.stones = K(this.radio, Math.random).map((t, a) => {
        let o = new A(j(`esquirla`, i + a % J)),
          s = new b(n);
        return s.anchor.set(.5), s.tint = 2759954, s.visible = !1, r.addChild(o.mesh), e.fx.floor.addChild(s), {
          lugar: t,
          rock: o,
          yaw: Math.random() * 6.28,
          shadow: s,
          rot: (Math.random() - .5) * .6,
          stabAt: -1,
          stabTo: null
        }
      }), this.soltarOyente = v(e).escuchar(e => this.alEmitir(e))
    }
    update(e) {
      switch (this.t += e, this.dt = e, this.orbit += q.orbit * e, this.phase) {
        case `carga`:
          this.gatherDust(e);
          break;
        case `armada`:
          this.floatDust(e);
          break;
        case `cae`:
          if (!this.crumbled && this.t - this.endAt >= q.drop && this.crumble(), this.t - this.endAt >= q.drop + q.fadeOut) return this.soltarOyente(), !0;
          break;
        case `cancelada`:
          return this.soltarOyente(), !0
      }
      return this.draw(), !1
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy();
      for (let e of this.stones) e.rock.destroy(), e.shadow.destroy()
    }
    alEmitir(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) switch (e.nombre) {
        case `ahogo`:
          this.gravelBurst(this.caster.pos, 6, .6), this.phase = `cancelada`;
          break;
        case `vuelo`:
          this.phase = `vuelo`;
          break;
        case `armada`:
          this.phase = `armada`, this.armedAt = e.t, this.ctx.fx.shake(2.5, .14), this.dustRing();
          break;
        case `cae`:
          this.phase = `cae`, this.endAt = e.t;
          break;
        case `cancelada`:
          this.phase = `cancelada`;
          break;
        case `entrada`:
        case `raspon`:
          e.a && this.pinchazo(e.a, e.nombre === `entrada`, e.dano ?? 0)
      }
    }
    crumble() {
      this.crumbled = !0, this.stones.forEach((e, t) => {
        t % 4 == 0 && this.gravelBurst(this.slotOf(e), 2, .35)
      }), this.ctx.fx.shake(1.5, .1)
    }
    pinchazo(e, t, n) {
      let r = this.regla.ultimo?.ef ?? 1,
        i = this.stones.filter(e => e.stabAt < 0 || this.t - e.stabAt > q.regrow).map(t => {
          let n = this.slotOf(t);
          return {
            s: t,
            d: Math.hypot(n.x - e.x, n.z - e.z)
          }
        }).sort((e, t) => e.d - t.d).slice(0, t ? q.stab : q.scrape);
      for (let {
          s: t
        }
        of i) t.stabAt = this.t, t.stabTo = e.pos;
      if (r <= 0) {
        t && this.ctx.fx.floatingText(e.bodyScreenPoint, T().inmune, 12303291, e.depthScale);
        return
      }
      let a = r > 1 ? 16765503 : r < 1 ? 10466248 : 16777215;
      this.ctx.fx.floatingText(e.bodyScreenPoint, `${n}`, a, e.depthScale * (t && r > 1 ? 1.3 : t ? 1 : .8)), t ? (this.ctx.fx.floatingText(d(e), T().trampaRocas, 15129803, e.depthScale), this.ctx.fx.shake(r > 1 ? 5 : 3, .14), this.gravelBurst(e.pos, r > 1 ? 12 : 8, 1, e.bodyScreenPoint)) : this.gravelBurst(e.pos, 4, .6, e.bodyScreenPoint)
    }
    gatherDust(e) {
      if (Math.random() > e * 30) return;
      let t = D(),
        n = this.caster.feetScreenPoint,
        r = this.caster.depthScale,
        i = Math.random() * Math.PI * 2,
        a = (14 + Math.random() * 12) * r,
        o = (.08 + Math.random() * .06) * r;
      this.ctx.fx.particles.spawn({
        texture: E(t) ?? S().disc,
        x: n.x + Math.cos(i) * a,
        y: n.y + Math.sin(i) * a * .45,
        vx: -Math.cos(i) * 20 * r,
        vy: -(70 + Math.random() * 60) * r,
        drag: 1.2,
        life: .3,
        scaleFrom: o,
        scaleTo: o,
        alphaFrom: 1,
        alphaTo: .3,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 6,
        depthScale: r
      })
    }
    floatDust(e) {
      this.dustAcc += e * q.dustRate;
      let t = S(),
        n = this.ctx.fx.camX;
      for (; this.dustAcc >= 1;) {
        --this.dustAcc;
        let e = Math.random() * Math.PI * 2,
          r = Math.random() ** .75 * this.radio * .95,
          i = s(this.center.x + Math.cos(e) * r, this.center.z + Math.sin(e) * r, n),
          a = i.scale,
          o = e + Math.PI / 2;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: i.sx,
          y: i.sy - 2 * a,
          vx: Math.cos(o) * 12 * a,
          vy: Math.sin(o) * 4 * a - 6 * a,
          drag: .6,
          life: 1.2 + Math.random() * .8,
          scaleFrom: .16 * a,
          scaleTo: (.38 + Math.random() * .16) * a,
          alphaFrom: .3,
          alphaTo: 0,
          tint: Math.random() < .4 ? O.dustDark : O.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * .8,
          depthScale: a
        })
      }
    }
    dustRing() {
      let e = S(),
        t = this.ctx.fx.camX;
      for (let n = 0; n < 30; n++) {
        let r = n / 30 * Math.PI * 2 + Math.random() * .3,
          i = .2 + Math.random() * .4,
          a = s(this.center.x + Math.cos(r) * this.radio * i, this.center.z + Math.sin(r) * this.radio * i, t),
          o = s(this.center.x + Math.cos(r) * this.radio, this.center.z + Math.sin(r) * this.radio, t),
          c = a.scale,
          l = Math.sin(r) < -.2;
        (l ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: e.puff,
          x: a.sx,
          y: a.sy - 2 * c,
          vx: (o.sx - a.sx) * 2,
          vy: (o.sy - a.sy) * 2 - 8 * c,
          drag: 3,
          life: .6 + Math.random() * .35,
          scaleFrom: .2 * c,
          scaleTo: (.5 + Math.random() * .2) * c,
          alphaFrom: l ? .45 : .6,
          alphaTo: 0,
          tint: Math.random() < .35 ? O.dustDark : O.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.6,
          depthScale: c
        })
      }
    }
    gravelBurst(e, t, n, r) {
      let i = D(),
        a = s(e.x, e.z, this.ctx.fx.camX),
        o = a.scale,
        c = r?.x ?? a.sx,
        l = r?.y ?? a.sy - 8 * o;
      this.ctx.fx.particles.burst(t, e => {
        let t = Math.random() * Math.PI * 2,
          r = (80 + Math.random() * 140) * n * o,
          a = (.08 + Math.random() * .08) * o;
        return {
          texture: i[e % i.length] ?? S().disc,
          x: c,
          y: l,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r * .6 - 90 * n * o,
          gravity: 700 * o,
          life: .45 + Math.random() * .25,
          scaleFrom: a,
          scaleTo: a * .8,
          alphaFrom: 1,
          alphaTo: .2,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: o
        }
      });
      let u = S();
      this.ctx.fx.smoke.burst(2, () => ({
        texture: u.puff,
        x: c + (Math.random() - .5) * 10 * o,
        y: l,
        vx: (Math.random() - .5) * 30 * o,
        vy: -(16 + Math.random() * 20) * o,
        drag: 1.4,
        life: .6 + Math.random() * .3,
        scaleFrom: .16 * o,
        scaleTo: .4 * o,
        alphaFrom: .5,
        alphaTo: 0,
        tint: O.dust,
        depthScale: o
      }))
    }
    slotOf(e) {
      let t = e.lugar.off,
        n = Math.cos(this.orbit),
        r = Math.sin(this.orbit);
      return {
        x: this.center.x + t.x * n - t.z * r,
        z: this.center.z + t.x * r + t.z * n
      }
    }
    stoneAt(e, t) {
      let n = e.lugar,
        r = this.slotOf(e),
        i = Math.sin(this.t * 2.1 + n.fase) * q.bob;
      if (this.phase === `carga`) {
        let e = _(this.t / L.carga),
          n = t / this.stones.length * Math.PI * 2 + this.t * 3,
          r = 12 + t % 3 * 6;
        return {
          pos: {
            x: this.caster.x + Math.cos(n) * r,
            z: this.caster.z + Math.sin(n) * r * .7
          },
          h: 6 + (16 + t % 4 * 5) * g(e),
          k: .5 + .3 * e,
          alpha: 1
        }
      }
      if (this.phase === `vuelo`) {
        let e = _((this.t - L.carga) / L.vuelo),
          t = this.caster.pos;
        return {
          pos: {
            x: t.x + (r.x - t.x) * e,
            z: t.z + (r.z - t.z) * e
          },
          h: 28 * (1 - e) + n.altura * e + 4 * e * (1 - e) * 34,
          k: .8 + .2 * e,
          alpha: 1
        }
      }
      if (this.phase === `cae`) {
        let e = this.t - this.endAt,
          t = _(e / q.drop),
          i = 1 - h(e, q.drop, q.drop + q.fadeOut);
        return {
          pos: r,
          h: Math.max(0, n.altura * (1 - t * t)),
          k: 1,
          alpha: i
        }
      }
      if (this.phase !== `armada`) return null;
      if (e.stabAt >= 0 && e.stabTo) {
        let t = this.t - e.stabAt;
        if (t < q.stabTime) {
          let i = t / q.stabTime;
          return {
            pos: {
              x: r.x + (e.stabTo.x - r.x) * i,
              z: r.z + (e.stabTo.z - r.z) * i
            },
            h: n.altura * (1 - i) + 14 * i,
            k: 1,
            alpha: 1
          }
        }
        if (t < q.regrow) {
          let e = h(t, q.regrow * .55, q.regrow);
          return e > 0 ? {
            pos: r,
            h: n.altura + i,
            k: g(e),
            alpha: 1
          } : null
        }
      }
      let a = h(this.t - this.armedAt, 0, .25);
      return {
        pos: r,
        h: n.altura + i + (1 - a) * 4 * Math.sin(a * 9),
        k: 1,
        alpha: 1
      }
    }
    draw() {
      let e = this.ctx.fx.camX,
        t = this.floorG;
      t.clear();
      let n = this.phase === `armada` ? g(h(this.t - this.armedAt, 0, .3)) : this.phase === `cae` ? 1 - _((this.t - this.endAt) / (q.drop + q.fadeOut)) : 0;
      if (n > 0)
        for (let [r, i] of [
            [1.04, .035],
            [.9, .04],
            [.74, .045],
            [.55, .05],
            [.34, .05]
          ]) w(t, this.center, this.radio * r, e, O.crater, i * n);
      let r = this.phase === `carga` || this.phase === `vuelo`;
      this.stones.forEach((t, n) => {
        let i = this.stoneAt(t, n);
        if (!i || i.alpha <= 0 || i.k <= 0) {
          t.rock.hide(), t.shadow.visible = !1;
          return
        }
        t.rot += (r ? 7 : q.spin) * t.lugar.giro * this.dt;
        let a = C(i.pos, e, i.h),
          o = t.lugar.size * i.k * a.scale;
        t.yaw += Math.PI * 2 * q.turn * t.lugar.giro * this.dt * (r ? 4 : 1);
        let c = o * Y,
          l = te({
            yaw: t.yaw,
            rueda: k(t.rot)
          }),
          u = ne(l, [Z[0], Z[1] * X[1], Z[2]]),
          d = a.y - o,
          f = s(i.pos.x, i.pos.z, e).sy,
          p = d + u[1] * c;
        t.rock.mesh.zIndex = r ? -this.caster.z + .5 : -i.pos.z, t.rock.draw({
          floorX: a.x - u[0] * c,
          floorY: f,
          unit: c,
          height: f - p,
          rot: l,
          scale: X,
          alpha: i.alpha,
          dust: .1,
          crack: .4
        });
        let m = 1 - Math.min(1, i.h / 40),
          h = s(i.pos.x, i.pos.z, e),
          g = t.shadow;
        g.visible = !0, g.position.set(h.sx, h.sy);
        let _ = t.lugar.size * i.k * (1.1 + .4 * m) * h.scale / 64;
        g.scale.set(_ * 1.6, _ * .7), g.alpha = (.12 + .2 * m) * i.alpha
      })
    }
  },
  ie = 14076077;

function ae(e) {
  return P(e, `stealth-rock`)
}

function Q(t, n, r, a) {
  let s = f(t, n).map(e => e.pos),
    l = e(t);
  return o(l, M(l, n.pos, a, s, x(r) || 240, c.aimAssistRadius, i(n.direction)), 0)
}
var oe = class {
  caster;
  move;
  centro;
  radio;
  id = m();
  fase = `carga`;
  t = 0;
  armedAt = 0;
  endAt = 0;
  ultimo = null;
  ctx;
  hitsAtStart;
  dentro = new Map;
  ultimoPinchazo = new Map;
  ultimoDano = new Map;
  released = !1;
  constructor(e, t, n, r) {
    this.ctx = e, this.caster = t, this.move = n, this.centro = r, this.radio = n.radio ?? 110, this.hitsAtStart = t.hitsTaken, F(this), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Attack`), t.lockControl(!0)
  }
  get moveId() {
    return this.move.id
  }
  get zonas() {
    return [{
      centro: this.centro,
      radio: this.radio
    }]
  }
  update(e) {
    switch (this.t += e, this.fase) {
      case `carga`:
        if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
          this.fase = `cancelada`, this.avisar(`ahogo`, {
            en: this.caster.pos
          }), this.release();
          break
        }
        this.t >= L.carga && (this.release(), this.caster.playOnce(`Shoot`, `Attack`), this.fase = `vuelo`, this.avisar(`vuelo`));
        break;
      case `vuelo`:
        this.t >= L.carga + L.vuelo && this.armar();
        break;
      case `armada`:
        this.revisarEntradas(), this.t - this.armedAt >= L.duracion && this.collapse();
        break;
      case `cae`:
      case `cancelada`:
        return !0
    }
    return !1
  }
  destroy() {
    this.release(), I(this)
  }
  collapse() {
    this.fase !== `cae` && this.fase !== `cancelada` && (this.release(), this.fase === `armada` ? (this.fase = `cae`, this.endAt = this.t, I(this), this.avisar(`cae`)) : (this.fase = `cancelada`, this.avisar(`cancelada`)))
  }
  armar() {
    this.fase = `armada`, this.armedAt = this.t, this.avisar(`armada`)
  }
  revisarEntradas() {
    for (let e of u(this.ctx, this.caster)) {
      let t = this.dentro.get(e) ?? !1,
        n = !e.isInvulnerable && R(this.centro, this.radio, e.pos, e.estado);
      this.dentro.set(e, n), U(t, n, this.ultimoPinchazo.get(e) ?? -1 / 0, this.t) ? (this.ultimoPinchazo.set(e, this.t), this.ultimoDano.set(e, this.t), this.pinchar(e, !0)) : t && W(n, this.ultimoDano.get(e) ?? this.t, this.t) ? (this.ultimoDano.set(e, this.t), this.pinchar(e, !1)) : n && !t && this.ultimoDano.set(e, this.t)
    }
  }
  pinchar(e, t) {
    if (e.objetos?.lleva?.(`botas`)) {
      this.ultimo = { a: e, ef: 0, dano: 0, entrada: t };
      this.avisar(t ? `entrada` : `raspon`, {
        en: e.pos,
        a: e,
        dano: 0
      });
      return
    }
    let n = z(this.ctx.matriz, e.tipos),
      r = n > 0 ? e.takeStatusDamage(t ? B(e.maxHp, n) : V(e.maxHp, n), ie) : 0;
    this.ultimo = {
      a: e,
      ef: n,
      dano: r,
      entrada: t
    }, this.avisar(t ? `entrada` : `raspon`, {
      en: e.pos,
      a: e,
      dano: r
    })
  }
  avisar(e, t = {}) {
    y(this.ctx, {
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
};

function $(e, t, n, r, i) {
  let a = new oe(e, t, n, Q(e, t, n, r));
  return i?.(a), p(e).add(a), !0
}
var se = {
  ...a,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= x(e) + (e.radio ?? 110) * .6 && !ae(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new re(e, t))),
  indicator: N(Q, e => e.radio ?? 110, .2, L.contacto)
};
export {
  se as
  default
};
