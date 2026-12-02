import {
  Br as e,
  Pi as t,
  Ta as n,
  Ui as r,
  Xi as i,
  ja as a,
  jn as o,
  zi as s
} from "/js/rules/regions.js";
import {
  $ as c,
  Gt as l,
  f as u,
  gt as d,
  ht as f,
  l as p,
  o as m,
  t as h,
  v as g,
  vt as _,
  yt as v
} from "/js/game/curves.js";
import {
  p as y,
  t as b
} from "/js/game/textures.js";
import {
  r as x
} from "/js/game/release.js";
import {
  g as S,
  h as C,
  m as w,
  y as T
} from "/js/game/index.js";
import {
  l as E
} from "/js/game/indicator-shapes.js";
import {
  n as D
} from "/js/game/visual-random.js";
import {
  t as O
} from "/js/effects/fire-floor.js";
import {
  t as k
} from "/js/effects/fire-cloak.js";
var A = {
  carga: t.corto,
  inicio: 16,
  expansion: .3,
  recupera: .14,
  arco: 2 * Math.PI / 3,
  empuje: 34,
  aturdimiento: .26,
  contacto: `proyectil`,
  calina: 1.4
};

function j(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / A.expansion);
  return A.inicio + (t - A.inicio) * (1 - (1 - n) * (1 - n))
}

function M(t, n, r, i) {
  return e(t, n, r, i, A.arco)
}

function N(e, t, n, i, a) {
  return r(A.contacto, i) > 0 && M(e, t, n, a)
}
var P = {
    embers: [16765503, 16754219, 16742938],
    heat: [16751165, 16742938, 16758876],
    smoke: 3812904,
    flash: 16747069,
    shimmer: 16769720
  },
  F = {
    lenguas: 260,
    muro: 120,
    junta: 70,
    calina: 26,
    tostado: .4
  },
  I = class {
    ctx;
    regla;
    cloak = new k;
    floor = new O;
    acc = {
      lenguas: 0,
      muro: 0,
      junta: 0,
      calina: 0
    };
    calinaT = 0;
    time = 0;
    calina = !1;
    cortada = !1;
    quitarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.cloak.mesh), this.quitarOyente = _(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `onda` ? this.startOnda() : e.nombre === `cortado` ? (this.cortada = !0, this.cloak.hide()) : e.nombre === `calina` && (this.calina = !0, this.cloak.hide()))
      })
    }
    get caster() {
      return this.regla.caster
    }
    get origin() {
      return this.regla.origin
    }
    get dir() {
      return this.regla.dir
    }
    get radio() {
      return this.regla.radio
    }
    get t() {
      return this.regla.t
    }
    update(e) {
      if (this.time += e, this.cortada) return !0;
      if (this.calina) return this.updateCalina(e);
      switch (this.regla.fase) {
        case `carga`: {
          let t = p(this.t, 0, A.carga);
          return this.drawCloak(m(t)), this.emitGather(e, t), !1
        }
        case `onda`: {
          let t = j(this.t, this.radio);
          return this.drawCloak(1), this.drawFloor(t / this.radio, 1), this.emitWall(e, t, 1), this.emitTongues(e, t, 1), this.publishHaze(t, 1), !1
        }
        case `eco`:
          return this.drawCloak(1 - this.t / A.recupera), this.drawFloor(1, 1), this.emitWall(e, this.radio, .4), !1;
        case `fin`:
          return !1
      }
    }
    destroy() {
      this.quitarOyente(), this.ctx.fx.heat.set(this, null), this.cloak.destroy(), this.floor.destroy()
    }
    startOnda() {
      this.floor.setShape({
        center: this.origin,
        half: this.radio + 26,
        radio: this.radio,
        sector: {
          dir: this.dir,
          half: A.arco / 2
        }
      }), this.ctx.fx.flash(P.flash, .16, .12), this.ctx.fx.shake(4, .25)
    }
    updateCalina(e) {
      this.calinaT += e;
      let t = h(this.calinaT / A.calina);
      return this.drawFloor(1, 1 - t), this.emitShimmer(e, 1 - t), this.publishHaze(this.radio * .7, (1 - t) * .6), t >= 1 && (this.floor.hide(), this.ctx.fx.heat.set(this, null), !0)
    }
    drawCloak(e) {
      if (!this.caster.isAlive || e <= .01) {
        this.cloak.hide();
        return
      }
      let t = this.caster.spriteScreenCenter,
        n = this.caster.renderScale;
      this.cloak.draw({
        cx: t.x,
        cy: t.y,
        scaleX: n.x,
        scaleY: n.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        windX: -this.dir.x * 6,
        windY: -8,
        alpha: e
      })
    }
    drawFloor(e, t) {
      let n = this.regla.fase === `onda`;
      this.floor.draw({
        open: Math.max(.05, e),
        heat: .3 + .7 * t,
        scorch: F.tostado * Math.min(1, e * 1.5),
        fade: this.calina ? Math.max(0, 1 - t * 1.6) : 0,
        ring: n ? Math.min(.999, Math.max(.001, e)) : -1,
        ringMax: this.radio,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX)
    }
    publishHaze(e, t) {
      if (t <= .05) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let n = this.ctx.fx.camX,
        r = a(this.origin.x + this.dir.x * 14, this.origin.z + this.dir.z * 14, n),
        i = a(this.origin.x + this.dir.x * e, this.origin.z + this.dir.z * e, n),
        o = this.floor.mesh.toGlobal({
          x: r.sx,
          y: r.sy - 14 * r.scale
        }),
        s = this.floor.mesh.toGlobal({
          x: i.sx,
          y: i.sy - 14 * i.scale
        }),
        c = this.floor.mesh.toGlobal({
          x: r.sx + 100,
          y: r.sy
        }),
        l = Math.hypot(c.x - o.x, c.y - o.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: o.x,
        ay: o.y,
        bx: s.x,
        by: s.y,
        ra: 20 * r.scale * l,
        rb: e * .6 * i.scale * l,
        strength: .6 * t
      })
    }
    onFront(e) {
      let t = A.arco / 2,
        n = Math.atan2(this.dir.z, this.dir.x) + (Math.random() * 2 - 1) * t * .95,
        r = e * (.92 + Math.random() * .1);
      return {
        x: this.origin.x + Math.cos(n) * r,
        z: this.origin.z + Math.sin(n) * r
      }
    }
    emitGather(e, t) {
      if (!this.caster.isAlive) return;
      let n = b(),
        r = this.caster.spriteScreenCenter,
        i = this.caster.depthScale;
      for (this.acc.junta += e * F.junta * (.4 + t); this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = this.onFront(40 + Math.random() * 30),
          t = a(e.x, e.z, this.ctx.fx.camX),
          o = .22 + Math.random() * .1,
          s = t.sy - (10 + Math.random() * 30) * t.scale;
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: t.sx,
          y: s,
          vx: (r.x - t.sx) / o,
          vy: (r.y - s) / o,
          drag: .5,
          life: o,
          scaleFrom: .03 * i,
          scaleTo: .06 * i,
          alphaFrom: .4,
          alphaTo: 1,
          tint: D(P.embers),
          blend: `add`,
          depthScale: i
        })
      }
    }
    emitWall(e, t, n) {
      let r = b(),
        i = this.ctx.fx.camX;
      for (this.acc.muro += e * F.muro * n; this.acc.muro >= 1;) {
        --this.acc.muro;
        let e = this.onFront(t),
          n = a(e.x, e.z, i),
          o = n.scale,
          s = a(e.x + (e.x - this.origin.x) * .2, e.z + (e.z - this.origin.z) * .2, i);
        this.ctx.fx.particles.spawn({
          texture: r.puff,
          x: n.sx,
          y: n.sy - (6 + Math.random() * 22) * o,
          vx: (s.sx - n.sx) * 3,
          vy: (s.sy - n.sy) * 3 - 30 * o,
          drag: 3,
          life: .3 + Math.random() * .2,
          scaleFrom: (.32 + Math.random() * .2) * o,
          scaleTo: .8 * o,
          alphaFrom: .42,
          alphaTo: 0,
          tint: D(P.heat),
          blend: `add`,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: o
        })
      }
    }
    emitTongues(e, t, n) {
      let r = b(),
        i = this.ctx.fx.camX;
      for (this.acc.lenguas += e * F.lenguas * n; this.acc.lenguas >= 1;) {
        --this.acc.lenguas;
        let e = this.onFront(t),
          n = a(e.x, e.z, i),
          o = n.scale;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: n.sx,
          y: n.sy - 2 * o,
          vx: (Math.random() - .5) * 40 * o,
          vy: -(140 + Math.random() * 140) * o,
          drag: 2.6,
          life: .2 + Math.random() * .18,
          scaleFrom: (.45 + Math.random() * .3) * o,
          scaleTo: .1 * o,
          alphaFrom: .95,
          alphaTo: 0,
          tint: D(P.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: o
        }), Math.random() < .08 && this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: n.sx,
          y: n.sy - 16 * o,
          vx: (Math.random() - .5) * 20 * o,
          vy: -(30 + Math.random() * 20) * o,
          drag: .8,
          life: .9 + Math.random() * .4,
          scaleFrom: .2 * o,
          scaleTo: .6 * o,
          alphaFrom: .28,
          alphaTo: 0,
          tint: P.smoke,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2,
          depthScale: o
        })
      }
    }
    emitShimmer(e, t) {
      let n = b(),
        r = this.ctx.fx.camX;
      for (this.acc.calina += e * F.calina * t; this.acc.calina >= 1;) {
        --this.acc.calina;
        let e = this.onFront(this.radio * (.2 + Math.random() * .75)),
          i = a(e.x, e.z, r),
          o = i.scale;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.sx,
          y: i.sy,
          vx: 0,
          vy: -(40 + Math.random() * 40) * o,
          drag: 1.5,
          life: .5 + Math.random() * .4,
          scaleFrom: .3 * o,
          scaleTo: .12 * o,
          alphaFrom: .35 * t,
          alphaTo: 0,
          tint: Math.random() < .5 ? P.shimmer : D(P.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: o
        })
      }
    }
  },
  L = class {
    caster;
    move;
    radio;
    dir;
    origin;
    id = f();
    fase = `carga`;
    t = 0;
    golpeados = new Set;
    cortada = !1;
    ctx;
    hitsAtStart;
    soltado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 130, this.dir = y(t.pos, r, i(t.direction)), this.origin = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.play(`Charge`, !0), T(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `carga` && this.fase !== `onda` || this.golpeados.has(e) || !c(this.ctx, this.caster).includes(e)) return null;
      let n = S(this.origin, this.dir, this.radio + t, A.arco, e.pos);
      if (!n) return null;
      let r = C(s(this.origin, e.pos), A.inicio, this.radio, A.expansion),
        i = this.fase === `carga` ? A.carga - this.t + r : r - this.t;
      return {
        salidas: n,
        falta: Math.max(0, i)
      }
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return !this.caster.isAlive || w(this.caster, this.hitsAtStart, this.t - e, A.carga) ? (this.cortada = !0, v(this.ctx, this.evento(`cortado`)), this.terminar()) : (p(this.t, 0, A.carga) >= 1 && this.salir(), !1);
        case `onda`:
          return this.golpearFrente(j(this.t, this.radio)), this.t >= A.expansion && this.entrar(`eco`), !1;
        case `eco`:
          return this.t >= A.recupera && (v(this.ctx, this.evento(`calina`)), this.terminar());
        case `fin`:
          return !0
      }
    }
    destroy() {
      T(this.ctx).delete(this), this.soltar()
    }
    salir() {
      this.origin = this.caster.pos, this.caster.playOnce(`Shoot`, `Attack`), this.entrar(`onda`), v(this.ctx, this.evento(`onda`))
    }
    entrar(e) {
      this.fase = e, this.t = 0
    }
    golpearFrente(e) {
      for (let t of c(this.ctx, this.caster)) {
        if (this.golpeados.has(t) || t.isInvulnerable || !N(this.origin, this.dir, t.pos, t.estado, e)) continue;
        this.golpeados.add(t);
        let r = g(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: A.contacto,
          knockback: A.empuje,
          stun: A.aturdimiento
        }, this.origin);
        r && r.dano > 0 && n(this.move.quemar ?? 0, l(this.ctx).siguiente) && u(this.ctx, t)
      }
    }
    evento(e) {
      return {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      }
    }
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      this.soltado || (this.soltado = !0, x(this.caster))
    }
  };

function R(e, t, n, r, i) {
  let a = new L(e, t, n, r);
  return i?.(a), d(e).add(a), !0
}
var z = {
  ...o,
  cast: (e, t, n, r) => R(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 130) * .8
  },
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 130, {
        gap: 0,
        fill: .2,
        sector: A.arco / 2
      })
    },
    wouldHit: e => E(e, A.contacto).some(t => M(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 130))
  }
};
export {
  z as
  default
};
