import {
  $a as e,
  Mi as t,
  Pi as n,
  Ta as r,
  Ui as i,
  Vi as a,
  Xi as o,
  ja as s,
  uo as c,
  vr as l
} from "/js/rules/regions.js";
import {
  $ as u,
  Gt as d,
  _ as f,
  gt as p,
  ht as m,
  o as h,
  t as g,
  v as _,
  vt as v,
  yt as y
} from "/js/game/curves.js";
import {
  p as b,
  t as x
} from "/js/game/textures.js";
import {
  l as S,
  o as C
} from "/js/game/indicator-shapes.js";
import {
  n as w
} from "/js/game/visual-random.js";
import {
  a as T,
  i as E,
  o as D,
  r as O,
  t as k
} from "/js/game/ice-shards.js";
import {
  n as A,
  r as j,
  t as M
} from "/js/effects/frost-trail.js";
import {
  n as N,
  r as P
} from "/js/effects/snow-column.js";
var F = {
  carga: n.largo,
  velocidad: 1300,
  empuje: 30,
  aturdimiento: .25,
  contacto: `proyectil`,
  disipa: .6
};

function I(e, n, r, i) {
  let a = Math.hypot(n.x, n.z) || 1,
    o = {
      x: n.x / a,
      z: n.z / a
    },
    s = t(e, {
      x: -o.x,
      z: -o.z
    }, 1 / 0, i),
    c = t(e, o, 1 / 0, i),
    l = Math.max(0, s - r);
  return {
    desde: {
      x: e.x - o.x * l,
      z: e.z - o.z * l
    },
    dir: o,
    largo: l + c
  }
}

function L(e, t) {
  return Math.min(e.largo, Math.max(0, t) * F.velocidad)
}

function R(e, t) {
  let n = L(e, t);
  return {
    x: e.desde.x + e.dir.x * n,
    z: e.desde.z + e.dir.z * n
  }
}

function z(e, t, n, r, a, o) {
  if (i(F.contacto, o) <= 0) return !1;
  let s = a.x - e.desde.x,
    c = a.z - e.desde.z,
    l = Math.max(0, Math.min(t, n)),
    u = Math.min(e.largo, Math.max(t, n)),
    d = Math.max(l, Math.min(u, s * e.dir.x + c * e.dir.z));
  return Math.hypot(s - e.dir.x * d, c - e.dir.z * d) <= r
}

function B(e, t, n) {
  let r = n.x - e.desde.x,
    i = n.z - e.desde.z,
    a = Math.max(0, Math.min(e.largo, r * e.dir.x + i * e.dir.z));
  return Math.hypot(r - e.dir.x * a, i - e.dir.z * a) <= t
}
var V = {
    alto: 125,
    spin: 3.2,
    frost: 1.05
  },
  H = {
    flake: 300,
    streak: 50,
    shard: 18,
    mist: 60,
    gather: 110,
    forming: 60
  },
  U = {
    trail: .14,
    gust: .09
  },
  W = class {
    ctx;
    caster;
    regla;
    radio;
    back;
    front;
    frost = new A;
    frostFrame;
    acc = {
      flake: 0,
      streak: 0,
      shard: 0,
      mist: 0,
      trail: 0,
      gust: 0,
      gather: 0,
      forming: 0
    };
    soltarOyente;
    phase = `carga`;
    t = 0;
    tDisipa = 0;
    constructor(e, t) {
      this.ctx = e, this.caster = t.caster, this.regla = t, this.radio = t.radio, this.frostFrame = {
        boca: t.rec.desde,
        dir: t.rec.dir,
        largo: t.rec.largo,
        ancho: this.radio * V.frost,
        mancha: 0,
        dMancha: 0,
        camX: e.fx.camX
      };
      let n = Math.random() * 40;
      this.back = new N(!1, n, V.spin), this.front = new N(!0, n, V.spin), (this.caster.container.parent ?? e.fx.world).addChild(this.back.mesh, this.front.mesh), e.fx.floor.addChild(this.frost.mesh), this.caster.flashTint(13627391, F.carga), this.soltarOyente = v(e).escuchar(e => this.alEmitir(e, t.id))
    }
    update(e) {
      switch (this.t += e, this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `viaje`:
          return this.updateTravel(e), !1;
        case `disipa`:
          return this.updateEnd(e);
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.back.destroy(), this.front.destroy(), this.frost.destroy()
    }
    alEmitir(e, t) {
      if (e.tipo === `fase` && e.proceso === t) switch (e.nombre) {
        case `suelta`:
          this.phase = `viaje`, this.alSoltar();
          return;
        case `golpe`:
          e.a && this.alGolpear(e.a);
          return;
        case `llego`:
          this.phase = `disipa`, this.tDisipa = 0, this.alLlegar();
          return;
        case `ahogo`:
          this.phase = `cancelada`, this.alAhogar();
          return
      }
    }
    updateCharge(e) {
      let t = g(this.t / F.carga);
      for (this.drawColumn(this.regla.rec.desde, h(t), .6 + .4 * t), this.drawFrost(0, .45 + .35 * (.5 + .5 * Math.sin(this.t * 22)), this.regla.rec.largo, 0), this.gatherOnCaster(e, t), this.acc.forming += e * H.forming; this.acc.forming >= 1;) --this.acc.forming, this.emitFlake(this.regla.rec.desde, t, !0)
    }
    alAhogar() {
      let e = this.caster.bodyScreenPoint;
      E(this.ctx.fx.smoke, e.x, e.y, this.caster.depthScale, 6, 20), this.back.hide(), this.front.hide(), this.frost.hide()
    }
    alSoltar() {
      this.ctx.fx.flash(k.light, .08, .1), this.ctx.fx.shake(3, .18);
      let e = this.caster.bodyScreenPoint;
      D(this.ctx.fx.particles, e.x, e.y, this.caster.depthScale, 12, 140)
    }
    gatherOnCaster(e, t) {
      let n = this.caster.bodyScreenPoint,
        r = this.caster.depthScale,
        i = x();
      for (this.acc.gather += e * H.gather * (.5 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (34 + Math.random() * 28) * r,
          a = .22 + Math.random() * .12,
          o = Math.random() < .75;
        this.ctx.fx.particles.spawn({
          texture: o ? i.disc : i.streak,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .6,
          vx: (-Math.cos(e) * t - Math.sin(e) * t * 1.4) / a,
          vy: (-Math.sin(e) * t + Math.cos(e) * t * 1.4) / a * .6,
          life: a,
          scaleFrom: (o ? .035 : .18) * r,
          scaleTo: (o ? .02 : .05) * r,
          alphaFrom: .3,
          alphaTo: .95,
          tint: o ? 16777215 : k.light,
          faceVelocity: !o,
          stretch: o ? 1 : 1.6,
          depthScale: r
        })
      }
      Math.random() < e * 14 && E(this.ctx.fx.smoke, n.x, n.y + 6 * r, r, 1, 30)
    }
    updateTravel(e) {
      let t = this.regla.centro,
        n = this.regla.avance;
      this.drawColumn(t, 1, 1), this.drawFrost(n, .7, n + 70, 0), this.emitColumn(e, t, 1), this.emitTrail(this.regla.desde, n)
    }
    alGolpear(e) {
      e.flashTint(12118271, .3), this.snowBurst(e), this.ctx.fx.shake(4, .16)
    }
    snowBurst(e) {
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = this.screenDir(e.pos);
      T(this.ctx.fx.particles, {
        x: t.x,
        y: t.y,
        s: n,
        count: 12,
        speed: 170,
        size: .32,
        dirX: r.x,
        dirY: r.y,
        bias: .35
      }), E(this.ctx.fx.smoke, t.x, t.y, n, 7, 26);
      let i = x();
      this.ctx.fx.particles.burst(26, () => {
        let e = Math.random() * Math.PI * 2,
          a = (90 + Math.random() * 200) * n;
        return {
          texture: i.disc,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * a + r.x * 120 * n,
          vy: Math.sin(e) * a * .7 + r.y * 120 * n,
          drag: 2.2,
          life: .35 + Math.random() * .3,
          scaleFrom: (.04 + Math.random() * .04) * n,
          scaleTo: .015 * n,
          alphaFrom: 1,
          alphaTo: .2,
          tint: 16777215,
          depthScale: n
        }
      })
    }
    alLlegar() {
      let e = this.regla.centro;
      this.ctx.fx.shake(2.5, .16);
      let t = s(e.x, e.z, this.ctx.fx.camX),
        n = t.scale,
        r = x();
      this.ctx.fx.smoke.burst(16, () => ({
        texture: r.puff,
        x: t.sx + (Math.random() - .5) * this.radio * 1.4 * n,
        y: t.sy - Math.random() * V.alto * .8 * n,
        vx: (Math.random() - .5) * 80 * n,
        vy: -(10 + Math.random() * 30) * n,
        drag: 1.2,
        life: .8 + Math.random() * .6,
        scaleFrom: .5 * n,
        scaleTo: (1.1 + Math.random() * .5) * n,
        alphaFrom: .5,
        alphaTo: 0,
        tint: Math.random() < .6 ? 16777215 : k.mist,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: n
      }))
    }
    updateEnd(e) {
      this.tDisipa += e;
      let t = this.tDisipa,
        n = 1 - g(t / F.disipa),
        r = this.regla.centro;
      return n > 0 ? (this.drawColumn(r, 1, n), this.emitColumn(e, r, n)) : (this.back.hide(), this.front.hide()), this.drawFrost(this.rec.largo, .7 * n, this.rec.largo + 70, j(t)), t >= Math.max(F.disipa, M)
    }
    get rec() {
      return this.regla.rec
    }
    drawColumn(e, t, n) {
      let r = {
        center: e,
        radio: this.radio,
        alto: V.alto,
        camX: this.ctx.fx.camX,
        time: this.t,
        alpha: n,
        grow: t
      };
      this.back.draw(r), this.front.draw(r), this.back.mesh.zIndex = -e.z - this.radio, this.front.mesh.zIndex = -e.z + this.radio
    }
    drawFrost(e, t, n, r) {
      this.frostFrame.camX = this.ctx.fx.camX, this.frost.draw(this.frostFrame, e, t, n, r, this.t)
    }
    screenDir(e) {
      let t = this.ctx.fx.camX,
        n = s(e.x, e.z, t),
        r = s(e.x + this.rec.dir.x * 10, e.z + this.rec.dir.z * 10, t),
        i = Math.hypot(r.sx - n.sx, r.sy - n.sy) || 1;
      return {
        x: (r.sx - n.sx) / i,
        y: (r.sy - n.sy) / i
      }
    }
    ring(e, t, n) {
      let r = P(e, this.radio, V.alto, this.ctx.fx.camX),
        i = V.spin * 1.4,
        a = Math.random() * Math.PI * 2;
      return {
        phi: a,
        front: Math.sin(a) > 0,
        s: r.hs / V.alto,
        x: r.cx + Math.cos(a) * t * r.rx,
        y: r.cy + Math.sin(a) * t * r.ry - n * r.hs,
        vx: -Math.sin(a) * t * r.rx * i,
        vy: Math.cos(a) * t * r.ry * i
      }
    }
    systemFor(e) {
      return e ? this.ctx.fx.particles : this.ctx.fx.smoke
    }
    emitFlake(e, t, n = !1) {
      let r = (n ? Math.random() * .3 : Math.random() ** 1.3) * Math.max(.1, t),
        i = this.ring(e, .45 + Math.random() * .75, r),
        a = i.s;
      this.systemFor(i.front).spawn({
        texture: x().disc,
        x: i.x,
        y: i.y,
        vx: i.vx,
        vy: i.vy - 25 * a,
        drag: .4,
        life: .22 + Math.random() * .2,
        scaleFrom: (.03 + Math.random() * .035) * a,
        scaleTo: .015 * a,
        alphaFrom: 1,
        alphaTo: .2,
        tint: Math.random() < .75 ? 16777215 : k.light,
        depthScale: a
      })
    }
    emitColumn(e, t, n) {
      let r = x(),
        i = O();
      for (this.acc.flake += e * H.flake * n; this.acc.flake >= 1;) --this.acc.flake, this.emitFlake(t, 1);
      for (this.acc.streak += e * H.streak * n; this.acc.streak >= 1;) {
        --this.acc.streak;
        let e = this.ring(t, .8 + Math.random() * .4, Math.random() * .95);
        this.systemFor(e.front).spawn({
          texture: r.streak,
          x: e.x,
          y: e.y,
          vx: e.vx,
          vy: e.vy - 10 * e.s,
          drag: .5,
          life: .14 + Math.random() * .1,
          scaleFrom: .3 * e.s,
          scaleTo: .1 * e.s,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .5 ? 16777215 : k.light,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: e.s
        })
      }
      for (this.acc.shard += e * H.shard * n; this.acc.shard >= 1;) {
        --this.acc.shard;
        let e = this.ring(t, .5 + Math.random() * .6, .1 + Math.random() * .8),
          n = (.13 + Math.random() * .12) * e.s;
        this.systemFor(e.front).spawn({
          texture: w(i) ?? r.disc,
          x: e.x,
          y: e.y,
          vx: e.vx,
          vy: e.vy - 30 * e.s,
          drag: .6,
          life: .3 + Math.random() * .25,
          scaleFrom: n,
          scaleTo: n * .8,
          alphaFrom: 1,
          alphaTo: .2,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 24,
          depthScale: e.s
        })
      }
      for (this.acc.mist += e * H.mist * n; this.acc.mist >= 1;) {
        --this.acc.mist;
        let e = this.ring(t, .8 + Math.random() * .7, Math.random() < .5 ? Math.random() * .12 : Math.random() * .95);
        this.systemFor(e.front).spawn({
          texture: r.puff,
          x: e.x,
          y: e.y,
          vx: e.vx * .35 + Math.cos(e.phi) * 30 * e.s,
          vy: e.vy * .35 - 6 * e.s,
          drag: 1.4,
          life: .5 + Math.random() * .4,
          scaleFrom: .4 * e.s,
          scaleTo: (.9 + Math.random() * .5) * e.s,
          alphaFrom: e.front ? .3 : .45,
          alphaTo: 0,
          tint: Math.random() < .6 ? 16777215 : k.mist,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: e.s
        })
      }
    }
    emitTrail(e, t) {
      let n = Math.max(0, t - e);
      for (this.acc.trail += n * U.trail; this.acc.trail >= 1;) --this.acc.trail, this.emitWisp(e + Math.random() * n);
      for (this.acc.gust += n * U.gust; this.acc.gust >= 1;) --this.acc.gust, this.emitGust(e + Math.random() * n)
    }
    along(e, t, n) {
      let r = this.rec.dir,
        i = e - t;
      return {
        x: this.rec.desde.x + r.x * i - r.z * n,
        z: this.rec.desde.z + r.z * i + r.x * n
      }
    }
    emitWisp(e) {
      let t = x(),
        n = this.along(e, this.radio * (.3 + Math.random() * .9), (Math.random() - .5) * this.radio * 1.4),
        r = s(n.x, n.z, this.ctx.fx.camX),
        i = r.scale,
        a = this.screenDir(n),
        o = Math.random() < .5;
      this.ctx.fx.smoke.spawn({
        texture: o ? t.puff : t.disc,
        x: r.sx,
        y: r.sy - Math.random() * V.alto * .35 * i,
        vx: a.x * 60 * i,
        vy: a.y * 60 * i + (o ? -8 : 30) * i,
        drag: 1.2,
        life: o ? .7 + Math.random() * .4 : .6,
        scaleFrom: o ? .3 * i : .03 * i,
        scaleTo: o ? .75 * i : .015 * i,
        alphaFrom: o ? .3 : .9,
        alphaTo: 0,
        tint: o ? k.mist : 16777215,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: i
      })
    }
    emitGust(e) {
      let t = this.along(e, -this.radio * .2 + Math.random() * this.radio * 1.2, (Math.random() - .5) * this.radio * 1.9),
        n = s(t.x, t.z, this.ctx.fx.camX),
        r = n.scale,
        i = this.screenDir(t),
        a = (380 + Math.random() * 260) * r,
        o = Math.random() < .5;
      this.systemFor(o).spawn({
        texture: x().streak,
        x: n.sx,
        y: n.sy - (.05 + Math.random() * .85) * V.alto * r,
        vx: i.x * a,
        vy: i.y * a,
        drag: 3,
        life: .16 + Math.random() * .12,
        scaleFrom: (.45 + Math.random() * .3) * r,
        scaleTo: .12 * r,
        alphaFrom: o ? .5 : .7,
        alphaTo: 0,
        tint: Math.random() < .55 ? 16777215 : k.light,
        faceVelocity: !0,
        stretch: 4.5,
        depthScale: r
      })
    }
  },
  G = class {
    caster;
    move;
    id = m();
    radio;
    contacto;
    rec;
    fase = `carga`;
    t = 0;
    centro;
    avance = 0;
    desde = 0;
    ctx;
    hit = new Set;
    hitsAtStart;
    released = !1;
    constructor(t, n, r, i) {
      this.ctx = t, this.caster = n, this.move = r, this.radio = r.radio ?? 48, this.contacto = this.radio + c.bodyRadius;
      let a = b(n.pos, i, o(n.direction));
      this.rec = I(n.pos, a, this.radio, e(this.ctx)), this.centro = this.rec.desde, this.hitsAtStart = n.hitsTaken, n.faceTowardWorld(i), n.playOnce(`Charge`, `Shoot`, `Attack`), n.lockControl(!0)
    }
    update(e) {
      switch (this.t += e * (this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase) {
        case `carga`:
          return this.updateCarga();
        case `viaje`:
          return this.updateViaje();
        case `fin`:
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      this.soltar()
    }
    updateCarga() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `cancelada`, this.emitirFase(`ahogo`), this.soltar(), !0) : (this.t >= F.carga && this.lanzar(), !1)
    }
    lanzar() {
      this.fase = `viaje`, this.soltar(), this.caster.playOnce(`Shoot`, `Attack`), this.emitirFase(`suelta`)
    }
    updateViaje() {
      let e = this.t - F.carga;
      return this.centro = R(this.rec, e), this.desde = this.avance, this.avance = L(this.rec, e), this.golpear(this.desde, this.avance), this.avance >= this.rec.largo && this.llegar()
    }
    golpear(e, t) {
      for (let n of u(this.ctx, this.caster)) {
        if (this.hit.has(n) || n.isInvulnerable || !z(this.rec, e, t, this.contacto + a(n), n.pos, n.estado)) continue;
        this.hit.add(n);
        let i = {
            x: n.pos.x - this.rec.dir.x * 20,
            z: n.pos.z - this.rec.dir.z * 20
          },
          o = _(this.ctx, this.caster, n, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: F.contacto,
            knockback: F.empuje,
            stun: F.aturdimiento
          }, i);
        !o || o.dano <= 0 || this.emitirFase(`golpe`, n, n.pos, o.dano)
      }
    }
    llegar() {
      return this.fase = `fin`, this.emitirFase(`llego`, void 0, this.centro), !0
    }
    soltar() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n, r) {
      y(this.ctx, {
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

function K(e, t, n, r, i) {
  let a = new G(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var q = {
  ...l,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= 520
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new W(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let o = i.radio ?? 48,
        s = I(r.pos, a, o, e(n));
      t.flatLane(s.desde, s.dir, s.largo, C(o))
    },
    wouldHit(t) {
      let n = t.move.radio ?? 48,
        r = I(t.caster.pos, t.toCursor, n, e(t.ctx));
      return S(t, F.contacto).some(e => B(r, n + c.bodyRadius + a(e), e.pos))
    }
  }
};
export {
  q as
  default
};
