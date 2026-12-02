import {
  Ta as e,
  Ui as t,
  Xi as n,
  fi as r,
  ja as i,
  uo as a
} from "/js/rules/regions.js";
import {
  $ as o,
  Gt as s,
  J as c,
  a as l,
  b as u,
  gt as d,
  ht as f,
  l as p,
  o as m,
  v as h,
  vt as g,
  yt as _
} from "/js/game/curves.js";
import {
  f as v,
  p as y,
  t as b
} from "/js/game/textures.js";
import {
  o as x
} from "/js/game/release.js";
import {
  a as S
} from "/js/game/stream.js";
import {
  o as C,
  s as w
} from "/js/game/indicator-shapes.js";
import {
  O as T,
  k as E
} from "/js/rules/rules.js";
import {
  a as D,
  i as O,
  n as k,
  o as A
} from "/js/game/toxic-fx.js";
import {
  c as j
} from "/js/effects/beam-shared.js";
import {
  i as M,
  n as N,
  r as P,
  t as F
} from "/js/effects/poison-sting-shared.js";
import {
  t as I
} from "/js/effects/venom-lance.js";
var L = {
    largo: 30,
    widthOfRadius: 1,
    minForeshorten: .55,
    baseAhead: .45,
    radiusOfFrame: .32,
    glint: .34,
    flashSize: .75,
    flashTime: .2,
    tail: .25
  },
  R = {
    gas: 70,
    drops: 26,
    streaks: 30,
    chargeDrops: 30
  },
  z = class {
    ctx;
    regla;
    caster;
    dart = new I;
    glint;
    glintStar;
    flash;
    soltarOyente;
    acc = {
      gas: 0,
      drops: 0,
      streaks: 0,
      chargeDrops: 0
    };
    altura = 16;
    time = 0;
    endAt = null;
    flashAt = null;
    ahogado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let n = b();
      this.glint = j(n.glow, k.magenta), this.glintStar = j(n.spark, k.hot), this.flash = j(n.glow, k.magenta), e.fx.world.addChild(this.dart.mesh, this.glint, this.glintStar, this.flash), this.soltarOyente = g(e).escuchar(e => {
        if (e.tipo === `fase` && e.proceso === t.id) switch (e.nombre) {
          case `vuela`:
            this.salir();
            break;
          case `golpe`: {
            e.a && (e.dano ?? 0) > 0 && e.a.flashTint(13073919, .2);
            let n = this.screenDart(e.en ?? t.info.pos);
            this.flashAt = {
              x: n.tip.x,
              y: n.tip.y,
              s: n.s,
              start: this.time
            }, this.ctx.fx.shake(2.5, .12), this.burst(n), this.cerrar();
            break
          }
          case `disipa`:
            this.fizzle(this.screenDart(e.en ?? t.info.pos)), this.cerrar();
            break;
          case `ahogo`:
            this.ahogado = !0, this.hideDart()
        }
      })
    }
    update(e) {
      if (this.time += e, this.ahogado) return !0;
      if (this.endAt === null) {
        if (this.regla.fase === `charge`) this.updateCharge(e);
        else if (this.regla.fase === `fly` && this.regla.t > 0) {
          let t = this.screenDart(this.regla.info.pos);
          this.drawDart(t), this.emitTrail(e, t)
        }
      }
      return this.drawFlash(), this.endAt !== null && this.time - this.endAt >= Math.max(L.tail, L.flashTime)
    }
    destroy() {
      this.soltarOyente(), this.dart.destroy(), this.glint.destroy(), this.glintStar.destroy(), this.flash.destroy()
    }
    updateCharge(e) {
      let t = p(this.time, 0, F.carga),
        n = this.limbOnScreen();
      for (this.drawGlint(n.x, n.y, n.s, .6 + .6 * l(t, 2.4), 1), this.acc.chargeDrops += e * R.chargeDrops; this.acc.chargeDrops >= 1;) --this.acc.chargeDrops, A(this.ctx.fx, n.x, n.y + 3 * n.s, n.s, {
        count: 1,
        angle: Math.PI / 2,
        spread: .6,
        speedMin: 10,
        speedMax: 40,
        sizeMin: .1,
        sizeMax: .18,
        gravity: 600,
        life: .45,
        stretch: 1.6
      })
    }
    salir() {
      let e = this.limbOnScreen(),
        t = this.caster.feetScreenPoint;
      this.altura = Math.max(6, (t.y - e.y) / Math.max(e.s, .01)), O(this.ctx.fx, e.x, e.y, e.s, {
        count: 3,
        spread: 6,
        rise: 30,
        vx: -this.regla.dir.x * 30,
        sizeFrom: .15,
        sizeTo: .4,
        life: .5,
        alpha: .6
      })
    }
    cerrar() {
      this.endAt = this.time, this.hideDart()
    }
    hideDart() {
      this.dart.hide(), this.glint.visible = !1, this.glintStar.visible = !1
    }
    limbOnScreen() {
      let e = this.caster.spriteScreenCenter,
        t = i(this.caster.x, this.caster.z, this.ctx.fx.camX),
        n = this.regla.dir,
        r = i(this.caster.x + n.x * 20, this.caster.z + n.z * 20, this.ctx.fx.camX),
        a = r.sx - t.sx,
        o = r.sy - t.sy,
        s = Math.hypot(a, o) || 1;
      a /= s, o /= s;
      let c = this.caster.currentTexture.frame,
        l = this.caster.renderScale,
        u = L.radiusOfFrame * Math.max(c.width * Math.abs(l.x), c.height * Math.abs(l.y));
      return {
        x: e.x + a * u * L.baseAhead,
        y: e.y + o * u * L.baseAhead,
        s: t.scale
      }
    }
    screenDart(e) {
      let t = this.ctx.fx.camX,
        n = this.regla.dir,
        r = i(e.x, e.z, t),
        a = {
          x: e.x - n.x * L.largo,
          z: e.z - n.z * L.largo
        },
        o = i(a.x, a.z, t),
        s = {
          x: r.sx,
          y: r.sy - this.altura * r.scale
        },
        c = s.x - o.sx,
        l = s.y - (o.sy - this.altura * o.scale),
        u = Math.hypot(c, l);
      u < .001 && (c = 0, l = 1, u = 1);
      let d = Math.max(u, L.largo * r.scale * L.minForeshorten),
        f = c / u,
        p = l / u,
        m = {
          x: s.x - f * d,
          y: s.y - p * d
        },
        h = this.regla.radio * L.widthOfRadius * r.scale;
      return {
        tip: s,
        base: m,
        s: r.scale,
        angle: Math.atan2(p, f),
        width: h
      }
    }
    drawDart(e) {
      this.dart.draw({
        baseX: e.base.x,
        baseY: e.base.y,
        tipX: e.tip.x,
        tipY: e.tip.y,
        width: e.width,
        time: this.time,
        heat: 1,
        boil: .5,
        alpha: 1
      }), this.dart.mesh.zIndex = 1;
      let t = .75 + .25 * Math.sin(this.time * 70);
      this.drawGlint(e.tip.x, e.tip.y, e.s, .55 * t, .8)
    }
    drawGlint(e, t, n, r, i) {
      let a = L;
      this.glint.visible = !0, this.glint.position.set(e, t), this.glint.scale.set(a.glint * n * r), this.glint.alpha = .55 * i, this.glintStar.visible = !0, this.glintStar.position.set(e, t), this.glintStar.rotation = this.time * 9, this.glintStar.scale.set(a.glint * .8 * n * r), this.glintStar.alpha = i
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / L.flashTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt;
      this.flash.position.set(t, n), this.flash.scale.set(L.flashSize * r * (.5 + .7 * m(e))), this.flash.alpha = .7 * (1 - e) * (1 - e)
    }
    emitTrail(e, t) {
      let n = b(),
        r = t.s,
        i = Math.cos(t.angle),
        a = Math.sin(t.angle);
      for (this.acc.gas += e * R.gas; this.acc.gas >= 1;) {
        --this.acc.gas;
        let e = Math.random() * 14 * r;
        O(this.ctx.fx, t.base.x - i * e, t.base.y - a * e, r, {
          count: 1,
          spread: 5,
          rise: 16,
          vx: -i * 30,
          vy: -a * 30,
          sizeFrom: .1,
          sizeTo: .36,
          life: .55,
          alpha: .5,
          front: .3
        })
      }
      for (this.acc.drops += e * R.drops; this.acc.drops >= 1;) --this.acc.drops, A(this.ctx.fx, t.base.x, t.base.y, r, {
        count: 1,
        angle: Math.PI / 2,
        spread: .7,
        speedMin: 10,
        speedMax: 50,
        sizeMin: .08,
        sizeMax: .16,
        gravity: 640,
        life: .45,
        stretch: 1.8
      });
      for (this.acc.streaks += e * R.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 12 * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.base.x - a * e,
          y: t.base.y + i * e,
          vx: -i * 160 * r,
          vy: -a * 160 * r,
          drag: 5,
          life: .16,
          scaleFrom: .22 * r,
          scaleTo: .05 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .3 ? k.hot : k.magenta,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        })
      }
    }
    burst(e) {
      let t = b(),
        {
          x: n,
          y: r
        } = e.tip,
        i = e.s;
      A(this.ctx.fx, n, r, i, {
        count: 14,
        angle: e.angle,
        spread: 2,
        speedMin: 110,
        speedMax: 280,
        sizeMin: .14,
        sizeMax: .3,
        lift: 80,
        gravity: 620,
        life: .65,
        stretch: 2.2
      }), O(this.ctx.fx, n, r, i, {
        count: 7,
        spread: 12,
        rise: 32,
        vx: Math.cos(e.angle) * 40,
        sizeFrom: .22,
        sizeTo: .65,
        life: .9,
        alpha: .5,
        front: .3
      }), D(this.ctx.fx, n, r, i, 6, 14, .3), this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: n,
        y: r,
        life: .24,
        scaleFrom: .15 * i,
        scaleTo: .85 * i,
        alphaFrom: .9,
        alphaTo: 0,
        tint: k.magenta,
        blend: `add`,
        depthScale: i
      })
    }
    fizzle(e) {
      A(this.ctx.fx, e.tip.x, e.tip.y, e.s, {
        count: 10,
        angle: e.angle,
        spread: 1.2,
        speedMin: 40,
        speedMax: 140,
        sizeMin: .12,
        sizeMax: .24,
        gravity: 600,
        lift: 30,
        life: .6,
        stretch: 1.8
      }), O(this.ctx.fx, e.tip.x, e.tip.y, e.s, {
        count: 4,
        spread: 8,
        rise: 24,
        vx: Math.cos(e.angle) * 40,
        sizeFrom: .2,
        sizeTo: .5,
        life: .7,
        alpha: .5
      })
    }
  },
  B = class {
    caster;
    move;
    velocidad;
    alcance;
    radio;
    info;
    id = f();
    fase = `charge`;
    t = 0;
    dir;
    origen;
    ctx;
    hitsAtStart;
    lastAim;
    released = !1;
    constructor(e, t, r, i) {
      this.ctx = e, this.caster = t, this.move = r, this.velocidad = r.velocidad ?? 760, this.alcance = r.alcance ?? 200, this.radio = r.radio ?? 7, this.dir = y(t.pos, i, n(t.direction)), this.lastAim = i, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: r,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(i), t.playOnce(`Shoot`, `Attack`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `charge`:
          return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `end`, this.release(), this.emitirFase(`ahogo`), !0) : (this.updateCharge(e), !1);
        case `fly`:
          return this.updateFly(e), !1;
        case `end`:
          return !0
      }
    }
    destroy() {
      this.release(), x(this.ctx).delete(this.info)
    }
    updateCharge(e) {
      let t = p(this.t, 0, F.carga),
        n = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = n, this.dir = S(this.dir, y(this.caster.pos, n, this.dir), F.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      }), t >= 1 && this.lanzar()
    }
    lanzar() {
      this.fase = `fly`, this.t = 0, this.origen = {
        ...this.caster.pos
      }, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, x(this.ctx).add(this.info), this.release(), this.emitirFase(`vuela`, {
        en: this.origen
      })
    }
    updateFly(e) {
      let n = this.t - e,
        r = M(this.velocidad, this.alcance),
        i = o(this.ctx, this.caster).filter(e => t(`proyectil`, e.estado) > 0 && !e.isInvulnerable).map(c),
        s = P(this.origen, this.dir, this.velocidad, this.alcance, Math.max(0, n), Math.min(this.t, r), i, this.radio + a.bodyRadius),
        l = s ? s.at : N(this.origen, this.dir, this.velocidad, this.alcance, this.t);
      this.info.pos = l, s ? this.golpear(s.id, l) : this.t >= r && this.apagar(l)
    }
    golpear(t, n) {
      let r = h(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: F.empuje,
        stun: F.aturdimiento
      }, this.origen);
      r && r.dano > 0 && e(this.move.envenenar ?? 0, s(this.ctx).siguiente) && u(this.ctx, t), this.emitirFase(`golpe`, {
        a: t,
        en: n,
        dano: r?.dano ?? 0
      }), this.terminar()
    }
    apagar(e) {
      this.emitirFase(`disipa`, {
        en: e
      }), this.terminar()
    }
    terminar() {
      this.fase = `end`, x(this.ctx).delete(this.info)
    }
    emitirFase(e, t = {}) {
      _(this.ctx, {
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

function V(e, t, n, r, i) {
  let a = new B(e, t, n, E(e, t, n, r));
  return i?.(a), d(e).add(a), !0
}
var H = {
  ...r,
  cast: (e, t, n, r) => V(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= v(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => V(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, T(t, t.facing), v(t.move), C(t.move.radio ?? 7))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 7) + a.bodyRadius;
      return w(e, `proyectil`, e.caster.pos, T(e, e.toCursor), v(e.move), () => t)
    }
  }
};
export {
  H as
  default
};
