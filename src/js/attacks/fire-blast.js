import {
  $a as e,
  Ta as t,
  Ui as n,
  Wo as r,
  Xi as i,
  ja as a,
  uo as o
} from "/js/rules/regions.js";
import {
  $ as s,
  Gt as c,
  J as l,
  a as u,
  f as d,
  gt as f,
  ht as p,
  o as m,
  t as h,
  v as g,
  vt as ee,
  yt as _
} from "/js/game/curves.js";
import {
  s as v
} from "/js/engine/filter.js";
import {
  f as y,
  p as b,
  t as x
} from "/js/game/textures.js";
import {
  o as S,
  r as C
} from "/js/game/release.js";
import {
  l as w,
  n as T,
  o as E
} from "/js/game/indicator-shapes.js";
import {
  At as D,
  k as O
} from "/js/rules/rules.js";
import {
  n as k
} from "/js/game/visual-random.js";
import {
  a as A,
  c as j,
  d as M,
  f as N,
  h as P,
  i as F,
  l as I,
  m as L,
  n as R,
  o as z,
  p as B,
  r as V,
  s as H,
  t as U,
  u as W
} from "/js/effects/fire-blast-shared.js";
import {
  t as G
} from "/js/effects/fire-blast-art.js";
import {
  t as K
} from "/js/effects/fire-burst.js";
import {
  t as q
} from "/js/effects/fire-floor.js";
import {
  zoneScale
} from "/js/effects/range.js";
var J = {
    embers: [16765503, 16754219, 16742938],
    flash: 16747069,
    glow: 16742938,
    smoke: 3484455,
    smokeDark: 2169109
  },
  Y = {
    ancho: U.grosor,
    trail: 64,
    trailIn: .22,
    lean: .22,
    fade: .32,
    burstRadius: 30,
    burstTime: .45,
    scorchHold: 1.6,
    scorchFade: 1.4,
    gather: 110,
    embers: 120,
    smoke: 26
  },
  X = class {
    ctx;
    caster;
    regla;
    figure = new G({
      alto: U.alto,
      brazo: U.brazo,
      ancho: Y.ancho
    });
    footprint;
    burst = new K;
    floor = new q;
    host;
    acc = {
      gather: 0,
      embers: 0,
      smoke: 0
    };
    soltarOyente;
    estado = `aviso`;
    time = 0;
    constructor(e, t) {
      this.ctx = e, this.caster = t.caster, this.regla = t, this.footprint = new v(x().glow), this.footprint.anchor.set(.5), this.footprint.blendMode = `add`, this.footprint.tint = J.glow, this.footprint.visible = !1, this.host = this.caster.container.parent ?? e.fx.world, e.fx.floor.addChild(this.floor.mesh, this.footprint), this.host.addChild(this.figure.mesh), e.fx.world.addChild(this.burst.mesh), this.caster.flashTint(16760960, U.carga), this.soltarOyente = ee(e).escuchar(e => this.alEmitir(e, t.id))
    }
    update(e) {
      switch (this.time += e, this.estado) {
        case `aviso`:
          return this.updateWindup(e), !1;
        case `vuelo`:
          return this.updateFlight(e), !1;
        case `ardor`:
          return this.updateBurn(e);
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.figure.destroy(), this.footprint.destroy(), this.burst.destroy(), this.floor.destroy()
    }
    alEmitir(e, t) {
      if (e.tipo === `fase` && e.proceso === t) switch (e.nombre) {
        case `suelta`:
          this.estado = `vuelo`, this.ctx.fx.flash(J.flash, .08, .1);
          return;
        case `frena`:
          this.estado = `ardor`, this.alFrenar();
          return;
        case `golpe`:
          e.a && e.a.flashTint(16756848, .3);
          return;
        case `ahogo`:
          this.estado = `cancelada`, this.alAhogar();
          return
      }
    }
    updateWindup(e) {
      let t = h(this.regla.t / U.carga),
        n = this.screen(this.pos);
      this.drawFigure(n, {
        power: u(t, 1.3),
        trail: 0,
        swell: 0,
        grow: 1,
        alpha: 1
      }), this.drawFootprint(n, 1, .5 * t), this.emitGather(e, n, t)
    }
    updateFlight(e) {
      let t = this.screen(this.pos),
        n = Y.trail * m(h(this.regla.t / Y.trailIn));
      this.drawFigure(t, {
        power: 1,
        trail: n,
        swell: 0,
        grow: 1,
        alpha: 1
      }), this.drawFootprint(t, 1, .75), this.emitEmbers(e, t), this.publishHaze(t, .75)
    }
    updateBurn(e) {
      let t = this.time - this.regla.stopStart,
        n = t >= U.ardor + Y.fade;
      return n ? (this.figure.hide(), this.footprint.visible = !1) : this.drawBurn(e, t), this.updateFloor(t) && n
    }
    drawBurn(e, t) {
      let n = Y,
        r = z(t),
        i = this.screen(this.pos),
        a = n.trail * Math.max(0, 1 - t / .12),
        o = t < U.ardor ? 1 - .4 * (t / U.ardor) : .6 * (1 - h((t - U.ardor) / n.fade)),
        s = 1 - m(h((t - U.ardor) / n.fade));
      this.drawFigure(i, {
        power: 1,
        trail: a,
        swell: o,
        grow: r,
        alpha: s
      }), this.drawFootprint(i, r, .9 * s);
      let c = t / n.burstTime;
      c < 1 ? this.burst.draw(i.x, i.y - U.alto * .45 * i.scale * this.regla.zone, n.burstRadius * i.scale * this.regla.zone, c, .9) : this.burst.hide(), s > 0 ? this.publishHaze(i, s) : this.ctx.fx.heat.set(this, null), this.emitSmoke(e, i, t)
    }
    updateFloor(e) {
      let t = Y,
        n = h((e - t.scorchHold) / t.scorchFade);
      return this.floor.draw({
        open: m(h(e / .12)),
        heat: e < U.ardor ? 1 : Math.exp(-(e - U.ardor) / .6),
        scorch: m(h(e / .25)),
        fade: n,
        ring: e / .3,
        ringMax: 70 * this.regla.zone,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), n >= 1
    }
    alFrenar() {
      let e = this.pos,
        t = L(e, this.dir, j() * this.regla.zone).map(t => ({
          dx: t.punta.x - e.x,
          dz: t.punta.z - e.z,
          anchoCentro: t.anchoCentro,
          anchoPunta: t.anchoPunta
        }));
      this.floor.setShape({
        center: e,
        half: Math.max(...t.map(e => Math.hypot(e.dx, e.dz))) + 34 * this.regla.zone,
        trazos: t
      }), this.ctx.fx.shake(12, .4), this.ctx.fx.flash(J.flash, .32, .2), this.emitStop()
    }
    alAhogar() {
      let e = x(),
        t = this.screen(this.origin),
        n = t.scale;
      this.figure.hide(), this.footprint.visible = !1, this.ctx.fx.smoke.burst(9, () => ({
        texture: e.puff,
        x: t.x + (Math.random() - .5) * 40 * n,
        y: t.y - (20 + Math.random() * 40) * n,
        vx: (Math.random() - .5) * 60 * n,
        vy: -(20 + Math.random() * 40) * n,
        drag: 1.5,
        life: .7 + Math.random() * .3,
        scaleFrom: .25 * n,
        scaleTo: .7 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: J.smokeDark,
        depthScale: n,
        rotation: Math.random() * 6.28
      }))
    }
    get pos() {
      return this.regla.pos
    }
    get dir() {
      return this.regla.dir
    }
    get origin() {
      return this.regla.origin
    }
    screen(e) {
      let t = this.ctx.fx.camX,
        n = a(e.x, e.z, t),
        r = a(e.x + this.dir.x * 10, e.z + this.dir.z * 10, t),
        i = Math.hypot(r.sx - n.sx, r.sy - n.sy) || 1;
      return {
        x: n.sx,
        y: n.sy,
        scale: n.scale,
        mx: (r.sx - n.sx) / i,
        my: (r.sy - n.sy) / i
      }
    }
    drawFigure(e, t) {
      this.figure.draw({
        x: e.x,
        y: e.y - 2 * e.scale,
        scale: e.scale * this.regla.zone,
        lean: e.mx * Y.lean,
        backX: -e.mx,
        backY: -e.my,
        time: this.time,
        arms: R(this.dir),
        ...t
      }), this.figure.mesh.zIndex = -this.pos.z + (this.estado === `ardor` ? .012 : .002)
    }
    drawFootprint(e, t, n) {
      let r = this.ctx.fx.camX,
        i = H(this.dir),
        o = (U.brazo + U.grosor) * t * this.regla.zone,
        s = U.grosor * t * this.regla.zone,
        c = a(this.pos.x - i.x * o, this.pos.z - i.z * o, r),
        l = a(this.pos.x + i.x * o, this.pos.z + i.z * o, r),
        u = a(this.pos.x + i.z * s, this.pos.z - i.x * s, r),
        d = a(this.pos.x - i.z * s, this.pos.z + i.x * s, r),
        f = Math.max(2, Math.hypot(l.sx - c.sx, l.sy - c.sy)),
        p = Math.max(2, Math.hypot(d.sx - u.sx, d.sy - u.sy));
      this.footprint.visible = n > .01, this.footprint.position.set((c.sx + l.sx) / 2, (c.sy + l.sy) / 2), this.footprint.rotation = Math.atan2(l.sy - c.sy, l.sx - c.sx), this.footprint.scale.set(f * 1.25 / 128, p * 2.4 / 128), this.footprint.alpha = n
    }
    publishHaze(e, t) {
      let n = e.scale * this.regla.zone,
        r = U.alto * n,
        i = this.burst.mesh,
        a = i.toGlobal({
          x: e.x,
          y: e.y - r * .2
        }),
        o = i.toGlobal({
          x: e.x,
          y: e.y - r * 1.1
        }),
        s = i.toGlobal({
          x: e.x + 100,
          y: e.y
        }),
        c = Math.hypot(s.x - a.x, s.y - a.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: U.brazo * n * c,
        rb: U.brazo * .7 * n * c,
        strength: t
      })
    }
    figurePoints(e, t) {
      let n = e.scale * t * this.regla.zone,
        r = U.alto,
        i = U.brazo * R(this.dir),
        a = e.mx * Y.lean,
        o = (t, r) => ({
          x: e.x + (t * Math.cos(a) + r * Math.sin(a)) * n,
          y: e.y + (t * Math.sin(a) - r * Math.cos(a)) * n
        });
      return [o(0, r * .6), o(0, r), o(-i, r * .6), o(i, r * .6), o(-i * .86, 2), o(i * .86, 2)]
    }
    emitGather(e, t, n) {
      let r = x(),
        i = t.scale,
        a = this.figurePoints(t, 1)[0] ?? t;
      for (this.acc.gather += e * Y.gather * (.5 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (40 + Math.random() * 30) * i * this.regla.zone,
          n = .2 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: a.x + Math.cos(e) * t,
          y: a.y + Math.sin(e) * t,
          vx: -Math.cos(e) * t / n,
          vy: -Math.sin(e) * t / n,
          life: n,
          scaleFrom: .06 * i,
          scaleTo: .02 * i,
          alphaFrom: .9,
          alphaTo: .4,
          tint: k(J.embers),
          blend: `add`,
          depthScale: i
        })
      }
    }
    emitEmbers(e, t) {
      let n = x(),
        r = t.scale,
        i = this.figurePoints(t, 1);
      for (this.acc.embers += e * Y.embers; this.acc.embers >= 1;) {
        --this.acc.embers;
        let e = k(i) ?? t,
          a = i[0] ?? t,
          o = Math.random(),
          s = e.x + (a.x - e.x) * o + (Math.random() - .5) * 10 * r,
          c = e.y + (a.y - e.y) * o + (Math.random() - .5) * 10 * r,
          l = (60 + Math.random() * 90) * r;
        Math.random() < .45 ? this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: s,
          y: c,
          vx: -t.mx * l * 1.6,
          vy: -t.my * l * 1.6 - 30 * r,
          drag: 2.2,
          life: .22 + Math.random() * .16,
          scaleFrom: (.3 + Math.random() * .25) * r,
          scaleTo: .06 * r,
          alphaFrom: .95,
          alphaTo: 0,
          tint: k(J.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: r
        }) : this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: s,
          y: c,
          vx: -t.mx * l + (Math.random() - .5) * 30 * r,
          vy: -t.my * l - (30 + Math.random() * 50) * r,
          gravity: -50 * r,
          drag: 1.6,
          life: .35 + Math.random() * .35,
          scaleFrom: (.04 + Math.random() * .035) * r,
          scaleTo: .01 * r,
          tint: k(J.embers),
          blend: `add`,
          depthScale: r
        }), Math.random() < .08 && this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: s,
          y: c,
          vx: -t.mx * 30 * r,
          vy: -(20 + Math.random() * 20) * r,
          drag: .9,
          life: .8 + Math.random() * .4,
          scaleFrom: .2 * r,
          scaleTo: .6 * r,
          alphaFrom: .3,
          alphaTo: 0,
          tint: J.smoke,
          rotation: Math.random() * 6.28,
          depthScale: r
        })
      }
    }
    emitStop() {
      let e = x(),
        t = this.screen(this.pos),
        n = t.scale,
        r = this.figurePoints(t, 1),
        i = r[0] ?? t;
      this.ctx.fx.particles.burst(44, () => {
        let t = Math.random() * Math.PI * 2,
          r = (160 + Math.random() * 260) * n;
        return {
          texture: e.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r * .8 - 60 * n,
          drag: 3.5,
          gravity: -30 * n,
          life: .25 + Math.random() * .22,
          scaleFrom: (.45 + Math.random() * .3) * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: k(J.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      });
      for (let t of r)
        for (let r = 0; r < 7; r++) this.ctx.fx.particles.spawn({
          texture: e.disc,
          x: t.x,
          y: t.y,
          vx: (Math.random() - .5) * 120 * n,
          vy: -(80 + Math.random() * 180) * n,
          gravity: 300 * n,
          drag: 1,
          life: .6 + Math.random() * .5,
          scaleFrom: (.04 + Math.random() * .04) * n,
          scaleTo: .01 * n,
          tint: k(J.embers),
          blend: `add`,
          depthScale: n
        })
    }
    emitSmoke(e, t, n) {
      if (n < U.ardor * .6) return;
      let r = x(),
        i = t.scale,
        a = this.figurePoints(t, z(n));
      for (this.acc.smoke += e * Y.smoke; this.acc.smoke >= 1;) {
        --this.acc.smoke;
        let e = k(a) ?? t;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: e.x + (Math.random() - .5) * 10 * i,
          y: e.y - Math.random() * 10 * i,
          vx: (Math.random() - .5) * 16 * i,
          vy: -(25 + Math.random() * 30) * i,
          drag: .8,
          life: 1.1 + Math.random() * .6,
          scaleFrom: .3 * i,
          scaleTo: .9 * i,
          alphaFrom: .34,
          alphaTo: 0,
          tint: Math.random() < .6 ? J.smoke : J.smokeDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2,
          depthScale: i
        })
      }
    }
  },
  Z = class {
    caster;
    move;
    id = p();
    alcance;
    velocidad;
    info;
    fase = `aviso`;
    t = 0;
    time = 0;
    dir;
    origin;
    pos;
    maximo = 1;
    stopStart = -1;
    ctx;
    hit = new Set;
    hitsAtStart;
    lastAim;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = y(n), this.zone = zoneScale(t), this.velocidad = n.velocidad ?? 560, this.dir = b(t.pos, r, i(t.direction)), this.lastAim = r, this.origin = N(t.pos, this.dir), this.pos = this.origin, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: this.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: V(this.dir) * this.zone
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`)
    }
    update(e) {
      switch (this.t += e, this.time += e, this.fase) {
        case `aviso`:
          return this.updateAviso(e);
        case `vuelo`:
          return this.updateVuelo(), !1;
        case `ardor`:
          return this.updateArdor();
        case `fin`:
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      S(this.ctx).delete(this.info), this.soltar()
    }
    updateAviso(e) {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `cancelada`, this.emitirFase(`ahogo`), this.soltar(), !0) : (this.steer(e), this.origin = N(this.caster.pos, this.dir), this.pos = this.origin, Math.min(1, Math.max(0, this.t / U.carga)) >= 1 && this.lanzar(), !1)
    }
    lanzar() {
      this.fase = `vuelo`, this.t = 0, this.origin = N(this.caster.pos, this.dir), this.pos = this.origin, this.maximo = P(this.caster.pos, this.dir, this.lastAim, this.alcance, e(this.ctx)), this.info.radio = V(this.dir) * this.zone, this.caster.playHold(`Shoot`), S(this.ctx).add(this.info), this.soltar(), this.emitirFase(`suelta`)
    }
    updateVuelo() {
      let e = this.pos,
        t = M(this.origin, this.dir, this.velocidad, this.t, this.maximo),
        r = s(this.ctx, this.caster).filter(e => n(`proyectil`, e.estado) > 0 && !e.isInvulnerable).map(l),
        i = F(e, t, r, o.bodyRadius, this.dir, this.zone);
      this.pos = i ? i.at : t, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      };
      let a = Math.hypot(this.pos.x - this.origin.x, this.pos.z - this.origin.z);
      (i || a >= this.maximo - 1e-6) && this.frenar()
    }
    frenar() {
      this.fase = `ardor`, this.t = 0, this.stopStart = this.time, S(this.ctx).delete(this.info), this.emitirFase(`frena`, void 0, this.pos)
    }
    updateArdor() {
      let e = this.time - this.stopStart;
      return I(e) ? (this.quemar(z(e) * this.zone), !1) : (this.fase = `fin`, !0)
    }
    quemar(e) {
      for (let r of s(this.ctx, this.caster)) {
        if (this.hit.has(r) || r.isInvulnerable || n(`proyectil`, r.estado) === 0 || !B(this.pos, r.pos, r.radioDeGolpe, e, this.dir)) continue;
        this.hit.add(r);
        let i = g(this.ctx, this.caster, r, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: U.empuje,
          stun: U.aturdimiento
        }, this.pos);
        !i || i.dano <= 0 || (this.emitirFase(`golpe`, r, r.pos, i.dano), i.efectividad > 0 && t(this.move.quemar ?? 0, c(this.ctx).siguiente) && d(this.ctx, r))
      }
    }
    steer(e) {
      let t = D(this.ctx, this.caster, this.dir, this.lastAim, 5 * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    soltar() {
      this.released || (this.released = !0, C(this.caster))
    }
    emitirFase(e, t, n, r) {
      _(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n,
        dano: r
      })
    }
  };

function Q(e, t, n, r, i) {
  let a = new Z(e, t, n, O(e, t, n, r));
  return i?.(a), f(e).add(a), !0
}
var te = {
  ...r,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= y(e) * .85,
    alcanzaAire: !0
  }
};

function $(t, n, r) {
  let {
    caster: i
  } = t, zone = zoneScale(i), a = N(i.pos, n), s = P(i.pos, n, r, y(t.move), e(t.ctx)), c = w(t, `proyectil`).map(l), u = {
    x: a.x + n.x * s,
    z: a.z + n.z * s
  }, d = F(a, u, c, o.bodyRadius, n, zone) !== null;
  return {
    zone,
    centro: W(a, n, s, c, o.bodyRadius, zone),
    choca: d
  }
}
var ne = {
  ...te,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new X(e, t))),
  indicator: {
    draw(e, t) {
      let {
        caster: n
      } = t, r = O(t.ctx, n, t.move, t.cursor), i = b(n.pos, r, t.facing), o = $(t, i, r), s = Math.max(1, (o.centro.x - n.x) * i.x + (o.centro.z - n.z) * i.z - U.grosor * U.crece * o.zone);
      e.arrow(n.pos, i, s, E(V(i) * o.zone));
      let c = A(o.centro, U.crece * o.zone, 48, i).flatMap(t => {
          let n = a(t.x, t.z, e.cam);
          return [n.sx, n.sy]
        }),
        l = e.hitK > .5 ? T.hitEdge : T.rangeEdge;
      e.graphics.poly(c, !0).fill({
        color: l,
        alpha: .24
      }).stroke({
        width: 2.5,
        color: l,
        alpha: 1,
        join: `round`
      })
    },
    wouldHit(e) {
      let t = O(e.ctx, e.caster, e.move, e.cursor),
        n = b(e.caster.pos, t, e.toCursor),
        r = $(e, n, t);
      return r.choca || w(e, `proyectil`).some(e => B(r.centro, e.pos, e.radioDeGolpe, U.crece * r.zone, n))
    }
  }
};
export {
  ne as
  default
};
