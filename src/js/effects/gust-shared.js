import {
  $a as e,
  $r as t,
  Oa as n,
  Pi as r,
  Ta as i,
  Ua as a,
  Ui as o,
  Xi as s,
  Ya as c,
  ja as l,
  uo as u
} from "/js/rules/regions.js";
import {
  $ as d,
  Gt as f,
  J as p,
  hn as m,
  ht as h,
  l as g,
  o as _,
  ot as v,
  p as y,
  v as b,
  vt as x,
  yt as S
} from "/js/game/curves.js";
import {
  f as C,
  p as w,
  t as T
} from "/js/game/textures.js";
import {
  o as E
} from "/js/game/release.js";
import {
  a as D
} from "/js/game/stream.js";
import {
  n as O
} from "/js/game/visual-random.js";
import {
  i as k,
  n as A,
  r as j,
  t as M
} from "/js/effects/gust-art.js";
var N = {
  carga: r.corto,
  giroMax: 6,
  salida: 20,
  empuje: 26,
  envuelve: .24,
  aturdimiento: .24,
  factorAire: 2
};

function P(e) {
  return e === `aire` ? N.factorAire : 1
}

function F(e, n, r, i, a, o, s, c) {
  let l = Math.min(o, r + Math.max(0, i * a)),
    u = {
      x: e.x + n.x * r,
      z: e.z + n.z * r
    },
    d = {
      x: e.x + n.x * l,
      z: e.z + n.z * l
    },
    f = t(u, d, s, c);
  return f ? {
    d: r + Math.hypot(f.at.x - u.x, f.at.z - u.z),
    centro: f.at,
    choque: f,
    agotado: !1
  } : {
    d: l,
    centro: d,
    choque: null,
    agotado: l >= o
  }
}

function I(e, t, n, r, i) {
  let a = {
      x: e.x + t.x * N.salida,
      z: e.z + t.z * N.salida
    },
    o = i.x - a.x,
    s = i.z - a.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(n, c)), l) <= r
}
var L = {
  sube: .32,
  cuelga: .46,
  cae: .22,
  rebote: .14,
  altura: 95,
  mece: 3,
  alturaRebote: 7,
  giros: 2.2
};

function R() {
  return L.sube + L.cuelga + L.cae + L.rebote
}

function z() {
  return L.sube + L.cuelga + L.cae
}

function B(e) {
  return e === `suelo`
}

function V(e) {
  return e >= 0 && e < z()
}

function H(e) {
  let t = L;
  if (!(e > 0)) return 0;
  if (e < t.sube) {
    let n = e / t.sube;
    return t.altura * (1 - (1 - n) * (1 - n) * (1 - n))
  }
  let r = t.sube + t.cuelga;
  if (e < r) return t.altura + n.sin((e - t.sube) / t.cuelga * Math.PI * 2) * t.mece;
  let i = r + t.cae;
  if (e < i) {
    let n = (e - r) / t.cae;
    return t.altura * (1 - n * n * n)
  }
  return e < i + t.rebote ? t.alturaRebote * n.sin((e - i) / t.rebote * Math.PI) : 0
}
var U = .28,
  W = {
    carga: N.carga,
    giroMax: N.giroMax,
    empuje: N.empuje,
    aturdimiento: N.aturdimiento,
    factor: P
  },
  G = class {
    caster;
    move;
    alcance;
    speed;
    radio;
    carga;
    id = h();
    info;
    dir;
    salida;
    pos;
    fase = `carga`;
    t = 0;
    d = 0;
    target = null;
    levantando = !1;
    aterrizo = !1;
    liftFace = 0;
    ctx;
    cfg;
    hitsAtStart;
    lastAim;
    released = !1;
    constructor(e, t, n, r, i = W) {
      this.ctx = e, this.cfg = i, this.caster = t, this.move = n, this.carga = i.carga, this.alcance = C(n) || 200, this.speed = n.velocidad ?? 480, this.radio = n.radio ?? 22, this.dir = w(t.pos, r, s(t.direction)), this.lastAim = r, this.salida = this.salidaDesde(t.pos), this.pos = this.salida, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: this.salida,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Attack`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.updateCarga(e);
        case `rodar`:
          return this.updateRodar(e), !1;
        case `envolver`:
          return this.updateEnvolver(e), !1;
        case `fundir`:
          return this.updateFundir(), !1;
        case `hecho`:
          return this.terminar();
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltarTarget(), this.release(), E(this.ctx).delete(this.info)
    }
    updateCarga(e) {
      if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.terminar();
      let t = g(this.t, 0, this.cfg.carga);
      return this.steer(e), this.salida = this.salidaDesde(this.caster.pos), this.pos = this.salida, t >= 1 && (this.fase = `rodar`, this.t = 0, this.release(), E(this.ctx).add(this.info)), !1
    }
    updateRodar(t) {
      let n = d(this.ctx, this.caster).filter(e => (window.__PR_SECRETOS?.golpe?.(this.ctx, this.move.id, e)?.k ?? (o(`proyectil`, e.estado) > 0 && !e.isInvulnerable)) > 0).map(p),
        r = F(this.salida, this.dir, this.d, this.speed, t, this.alcance, n, this.radio + u.bodyRadius);
      this.d = r.d;
      let i = a(e(this.ctx), r.centro),
        s = c(e(this.ctx), this.pos, i),
        l = i.x !== r.centro.x || i.z !== r.centro.z || s.choco;
      s.choco && !r.choque && m(`proyectilesEnMuro`), this.pos = s.pos, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, r.choque ? this.envolver(r.choque.id) : (r.agotado || l) && this.fundir()
    }
    envolver(e) {
      this.fase = `envolver`, this.t = 0, this.target = e, E(this.ctx).delete(this.info);
      let t = B(e.estado) && !v(e) && e.canBeLaunched,
        n = b(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          factor: this.cfg.factor(e.estado),
          knockback: t ? 0 : this.cfg.empuje,
          stun: t ? R() : this.cfg.aturdimiento,
          lanza: t ? `levanta` : void 0
        }, this.pos);
      this.levantando = t && n !== null && !n.bloqueado && n.efectividad > 0 && e.isAlive, n && n.dano > 0 && i(this.move.confundir ?? 0, f(this.ctx).siguiente) && y(this.ctx, e), this.levantando && (this.liftFace = e.direction, e.estado = `aire`), this.emitirFase(`golpe`, e, n?.dano ?? 0)
    }
    updateEnvolver(e) {
      if (this.levantando) {
        this.updateLevante(e);
        return
      }
      let t = this.target;
      t && (this.pos = t.pos), this.t >= N.envuelve && this.fundir()
    }
    updateLevante(e) {
      let t = this.target;
      if (!t || !t.isAlive || t.isRetired) {
        this.soltarTarget(), this.finish();
        return
      }
      let n = Math.min(1, e * 14);
      t.x += (this.pos.x - t.x) * n, t.z += (this.pos.z - t.z) * n, t.altura = H(this.t), V(this.t) ? (t.estado = `aire`, t.direction = (this.liftFace + Math.floor(this.t * L.giros * 8)) % 8) : this.aterrizo || this.aterrizar(t), this.t >= R() && (this.soltarTarget(), this.finish())
    }
    aterrizar(e) {
      this.aterrizo = !0, e.estado = `suelo`, e.direction = this.liftFace, this.emitirFase(`aterriza`, e)
    }
    soltarTarget() {
      if (!this.levantando) return;
      this.levantando = !1;
      let e = this.target;
      e && !e.isRetired && (e.altura = 0, e.estado === `aire` && (e.estado = `suelo`), this.emitirFase(`suelta`, e), e.startLaunchGrace())
    }
    fundir() {
      this.fase = `fundir`, this.t = 0, E(this.ctx).delete(this.info), this.emitirFase(`fundido`, this.target ?? void 0)
    }
    updateFundir() {
      g(this.t, 0, .28) >= 1 && (this.fase = `hecho`)
    }
    finish() {
      this.fase = `hecho`
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = D(this.dir, w(this.caster.pos, t, this.dir), this.cfg.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    salidaDesde(e) {
      return {
        x: e.x + this.dir.x * N.salida,
        z: e.z + this.dir.z * N.salida
      }
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      S(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n
      })
    }
    terminar() {
      return this.fase = `fin`, !0
    }
  },
  K = {
    air: 15924223,
    pale: 14086143,
    sky: 10474229,
    dust: 14271392,
    dustDark: 12098680,
    leaves: [9424746, 7320918, 11918458],
    debris: [9071176, 7230522, 11111010]
  },
  q = {
    ancho: 2,
    alto: 7,
    fade: U,
    haze: 0,
    lleno: 1.25
  },
  J = {
    dust: 46,
    leaves: 12,
    streaks: 40,
    flap: 50,
    debris: 24
  },
  Y = class {
    ctx;
    regla;
    caster;
    alto;
    tornado = new M;
    acc = {
      dust: 0,
      leaves: 0,
      streaks: 0,
      flap: 0,
      debris: 0
    };
    soltarOyente;
    time = 0;
    constructor(e, t, n = q.alto) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alto = n, e.fx.world.addChild(this.tornado.mesh), this.soltarOyente = x(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.onFase(e.nombre, e.a)
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      switch (t.fase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `rodar`:
          return this.updateRoll(e), !1;
        case `envolver`:
          return t.levantando ? this.updateLift(e) : this.updateBuffet(e), !1;
        case `fundir`:
          return this.updateFade(e), !1;
        case `hecho`:
          return this.hideAll(), !1;
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.tornado.destroy()
    }
    get t() {
      return this.regla.t
    }
    onFase(e, t) {
      switch (e) {
        case `golpe`:
          this.ctx.fx.shake(3, .15), this.emitBurst(10, .6);
          break;
        case `aterriza`:
          t && this.landSmoke(t);
          break;
        case `suelta`:
          t && (t.setSquash(1), t.reproject());
          break;
        case `fundido`:
          this.emitBurst(t ? 14 : 6, t ? 1 : .5)
      }
    }
    updateCharge(e) {
      let t = g(this.t, 0, this.regla.carga);
      this.drawTornado(_(t), 1), this.emitFlap(e), this.emitDust(e, t)
    }
    updateRoll(e) {
      this.drawTornado(1, 1), this.emitDust(e, 1), this.emitLeaves(e, 1), this.emitStreaks(e), this.emitDebris(e, 1)
    }
    updateBuffet(e) {
      this.drawTornado(1, 1, 1.15), this.emitDust(e, 1.4), this.emitLeaves(e, 2), this.emitStreaks(e)
    }
    updateLift(e) {
      let t = this.regla,
        n = t.target;
      if (!n) return;
      if (t.aterrizo) {
        let e = g(this.t, z(), R());
        n.setSquash(1 - .22 * Math.exp(-e * 7), 1 + .16 * Math.exp(-e * 7))
      }
      n.reproject();
      let r = L.sube + L.cuelga,
        i = 1 - g(this.t, r, z());
      i > 0 ? (this.drawTornado(1, i, q.lleno + .3 * (1 - i)), this.emitDust(e, 1.6 * i), this.emitLeaves(e, 2.2 * i), this.emitStreaks(e), this.emitDebris(e, 2 * i)) : (this.tornado.hide(), this.ctx.fx.heat.set(this, null))
    }
    updateFade(e) {
      let t = g(this.t, 0, q.fade);
      this.drawTornado(1 - t * .5, (1 - t) * (1 - t), 1 + .4 * t), this.emitDust(e, 1 - t)
    }
    hideAll() {
      this.tornado.hide(), this.ctx.fx.heat.set(this, null)
    }
    axisX() {
      let e = this.ctx.fx.camX,
        t = this.regla.pos,
        n = this.regla.dir,
        r = l(t.x, t.z, e),
        i = l(t.x + n.x * 10, t.z + n.z * 10, e),
        a = Math.hypot(i.sx - r.sx, i.sy - r.sy) || 1;
      return (i.sx - r.sx) / a
    }
    base() {
      let e = this.regla.pos,
        t = l(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy,
        scale: t.scale
      }
    }
    drawTornado(e, t, n = 1) {
      let r = this.base(),
        i = this.regla.radio * q.ancho * r.scale * n,
        a = this.regla.radio * this.alto * r.scale,
        o = this.regla.fase === `rodar` ? k(this.axisX(), i) : 0;
      this.tornado.draw({
        bx: r.x,
        by: r.y,
        alto: a,
        ancho: i,
        lean: o,
        time: this.time,
        power: e,
        alpha: t
      }), this.publishHaze(r, a, i, e * t)
    }
    publishHaze(e, t, n, r) {
      if (r <= .05 || q.haze <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let i = this.tornado.mesh,
        a = i.toGlobal({
          x: e.x,
          y: e.y - t * .1
        }),
        o = i.toGlobal({
          x: e.x,
          y: e.y - t * .85
        }),
        s = i.toGlobal({
          x: e.x + 100,
          y: e.y
        }),
        c = i.toGlobal({
          x: e.x,
          y: e.y
        }),
        l = Math.hypot(s.x - c.x, s.y - c.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: n * .4 * l,
        rb: n * .9 * l,
        strength: q.haze * r
      })
    }
    emitFlap(e) {
      if (!this.caster.isAlive) return;
      let t = T(),
        n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale,
        i = this.base(),
        a = i.x - n.x,
        o = i.y - 20 * r - n.y,
        s = Math.hypot(a, o) || 1;
      for (this.acc.flap += e * J.flap; this.acc.flap >= 1;) {
        --this.acc.flap;
        let e = (Math.random() - .5) * 30 * r,
          i = (220 + Math.random() * 140) * r;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: n.x - o / s * e,
          y: n.y + a / s * e,
          vx: a / s * i,
          vy: o / s * i,
          drag: 4,
          life: .16 + Math.random() * .1,
          scaleFrom: .36 * r,
          scaleTo: .1 * r,
          alphaFrom: .7,
          alphaTo: 0,
          tint: K.air,
          faceVelocity: !0,
          stretch: 3,
          depthScale: r
        })
      }
    }
    emitDust(e, t) {
      if (t <= 0) return;
      let n = T(),
        r = this.base(),
        i = r.scale,
        a = this.regla.radio * q.ancho * i;
      for (this.acc.dust += e * J.dust * t; this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() < .5 ? -1 : 1,
          t = a * (.8 + Math.random() * .6);
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: r.x + e * t,
          y: r.y + (Math.random() - .5) * 6 * i,
          vx: -e * (60 + Math.random() * 50) * i,
          vy: -(30 + Math.random() * 50) * i,
          drag: 2.2,
          life: .45 + Math.random() * .3,
          scaleFrom: .12 * i,
          scaleTo: .4 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? K.dust : K.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: e * 4,
          depthScale: i
        })
      }
    }
    emitLeaves(e, t) {
      let n = this.base(),
        r = n.scale,
        i = this.regla.radio * q.ancho * r,
        a = this.regla.radio * this.alto * r;
      for (this.acc.leaves += e * J.leaves * t; this.acc.leaves >= 1;) {
        --this.acc.leaves;
        let e = Math.random() < .5 ? -1 : 1,
          t = .05 + Math.random() * .75,
          o = i * j(t),
          s = (.3 + Math.random() * .2) * r;
        this.ctx.fx.particles.spawn({
          texture: A(),
          x: n.x + e * o * .9,
          y: n.y - a * t,
          vx: -e * (o * 4 + 60 * r),
          vy: -(a * .35 + Math.random() * a * .3),
          gravity: 30 * r,
          drag: .6,
          life: .5 + Math.random() * .3,
          scaleFrom: s,
          scaleTo: s * .8,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O(K.leaves),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: r
        })
      }
    }
    emitStreaks(e) {
      let t = T(),
        n = this.base(),
        r = n.scale,
        i = this.regla.radio * q.ancho * r,
        a = this.regla.radio * this.alto * r;
      for (this.acc.streaks += e * J.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = Math.random() < .5 ? -1 : 1,
          o = .2 + Math.random() * .75,
          s = i * j(o);
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: n.x + e * s * (.5 + Math.random() * .4),
          y: n.y - a * o,
          vx: -e * (s * 5 + 80 * r + Math.random() * 80 * r),
          vy: -(20 + Math.random() * 30) * r,
          drag: 3,
          life: .16 + Math.random() * .1,
          scaleFrom: .34 * r,
          scaleTo: .1 * r,
          alphaFrom: .65,
          alphaTo: 0,
          tint: Math.random() < .5 ? K.air : K.pale,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        })
      }
    }
    emitDebris(e, t) {
      if (t <= 0) return;
      let n = T(),
        r = this.base(),
        i = r.scale,
        a = this.regla.radio * q.ancho * i,
        o = this.regla.radio * this.alto * i;
      for (this.acc.debris += e * J.debris * t; this.acc.debris >= 1;) {
        --this.acc.debris;
        let e = Math.random() < .5 ? -1 : 1,
          t = (.07 + Math.random() * .06) * i,
          s = Math.random() * .55,
          c = a * j(s);
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: r.x + e * c * (.6 + Math.random() * .4),
          y: r.y - o * s,
          vx: -e * (c * 3.5 + 40 * i),
          vy: -(o * .7 + Math.random() * o * .5),
          gravity: 40 * i,
          drag: .4,
          life: .6 + Math.random() * .35,
          scaleFrom: t,
          scaleTo: t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O(K.debris),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: i
        })
      }
    }
    emitBurst(e, t) {
      let n = T(),
        r = this.base(),
        i = r.scale,
        a = this.regla.radio * this.alto * i;
      this.ctx.fx.smoke.burst(e, a => {
        let o = a / e * Math.PI * 2 + Math.random() * .4,
          s = (110 + Math.random() * 90) * i * t;
        return {
          texture: n.puff,
          x: r.x,
          y: r.y,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .35 - 14 * i,
          drag: 3,
          life: .5 + Math.random() * .3,
          scaleFrom: .15 * i,
          scaleTo: .5 * i,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? K.dust : K.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(16 * t), () => {
        let e = Math.random() * Math.PI * 2,
          t = (180 + Math.random() * 160) * i;
        return {
          texture: n.streak,
          x: r.x,
          y: r.y - a * (.2 + Math.random() * .6),
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6,
          drag: 4,
          life: .18 + Math.random() * .12,
          scaleFrom: .4 * i,
          scaleTo: .1 * i,
          alphaFrom: .8,
          alphaTo: 0,
          tint: K.air,
          faceVelocity: !0,
          stretch: 2.5,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(6 * t), () => {
        let e = Math.random() * Math.PI * 2,
          t = (90 + Math.random() * 120) * i,
          n = (.3 + Math.random() * .2) * i;
        return {
          texture: A(),
          x: r.x,
          y: r.y - a * .4,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6 - 60 * i,
          gravity: 90 * i,
          drag: 1.5,
          life: .7 + Math.random() * .4,
          scaleFrom: n,
          scaleTo: n * .85,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O(K.leaves),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: i
        }
      })
    }
    landSmoke(e) {
      this.ctx.fx.shake(3, .12);
      let t = T(),
        n = e.feetScreenPoint,
        r = e.depthScale;
      this.ctx.fx.smoke.burst(14, e => {
        let i = e / 14 * Math.PI * 2 + Math.random() * .3,
          a = (90 + Math.random() * 70) * r;
        return {
          texture: t.puff,
          x: n.x + Math.cos(i) * 6 * r,
          y: n.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .3 - 10 * r,
          drag: 3.2,
          life: .5 + Math.random() * .3,
          scaleFrom: .16 * r,
          scaleTo: .48 * r,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? K.dust : K.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: r
        }
      })
    }
  };
export {
  I as a, N as i, W as n, G as r, Y as t
};
