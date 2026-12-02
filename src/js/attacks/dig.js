import {
  Oa as e,
  Pi as t,
  es as n,
  ja as r
} from "/js/rules/regions.js";
import {
  a as i,
  gt as a,
  ht as o,
  l as s,
  n as c,
  o as l,
  t as u,
  u as d,
  vt as f,
  yt as p
} from "/js/game/curves.js";
import {
  t as m
} from "/js/game/textures.js";
import {
  n as h
} from "/js/game/release.js";
import {
  m as g
} from "/js/game/index.js";
import {
  r as _
} from "/js/game/indicator-shapes.js";
import {
  n as v
} from "/js/game/visual-random.js";
import {
  n as y,
  t as b
} from "/js/effects/rock-art.js";
import {
  i as x,
  n as S,
  r as C
} from "/js/effects/rock-mesh.js";
import {
  t as w
} from "/js/effects/ground-break-art.js";
var T = {
    sink: t.corto,
    under: 1.4,
    emerge: .28,
    recover: .25,
    speedFactor: 1.25,
    bulge: .3,
    hitAt: .35,
    rise: 24
  },
  E = class {
    caster;
    move;
    id = o();
    fase = `sink`;
    t = 0;
    tiempo = 0;
    hundidoEn;
    emergeEn = null;
    emergeT = -1;
    hundidoT = null;
    pegoA = 0;
    ctx;
    hitsAtStart;
    pedida = !1;
    emergido = !1;
    terminado = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.hitsAtStart = t.hitsTaken, this.hundidoEn = t.pos, t.lockControl(!0), t.tomarSalida(this), t.playOnce(`Sink`, `Hop`)
    }
    pedirSalida() {
      this.pedida = !0
    }
    update(e) {
      switch (this.t += e, this.tiempo += e, !this.caster.isAlive && this.fase !== `linger` && (this.finish(), this.terminarEnLinger()), this.fase) {
        case `sink`:
          this.updateSink(e);
          break;
        case `under`:
          this.updateUnder();
          break;
        case `emerge`:
          this.updateEmerge();
          break;
        case `recover`:
          this.t >= T.recover && (this.finish(), this.terminarEnLinger())
      }
      return this.fase === `linger`
    }
    destroy() {
      this.finish()
    }
    updateSink(e) {
      let t = this.caster;
      if (g(t, this.hitsAtStart, this.t - e, T.sink)) {
        this.finish(), this.terminarEnLinger();
        return
      }
      let n = s(this.t, 0, T.sink);
      t.altura = -n * 10, n >= 1 && (t.estado = `subsuelo`, this.hundidoT = this.tiempo, this.entrar(`under`))
    }
    updateUnder() {
      let e = this.caster;
      e.allowMoveWhileLocked = !0, e.speedFactor = T.speedFactor, (this.t >= T.under || this.pedida) && (e.allowMoveWhileLocked = !1, e.estado = `suelo`, e.playOnce(`Hop`, `Attack`), this.emergeEn = e.pos, this.emergeT = this.tiempo, this.entrar(`emerge`))
    }
    updateEmerge() {
      let t = this.caster,
        n = s(this.t, 0, T.emerge),
        r = T.bulge;
      if (n < r) t.altura = -6;
      else {
        let i = (n - r) / (1 - r);
        t.altura = -6 * (1 - i) + T.rise * e.sin(i * Math.PI)
      }!this.emergido && n >= T.hitAt && this.golpear(), n >= 1 && this.entrar(`recover`)
    }
    golpear() {
      this.emergido = !0;
      let e = this.caster,
        t = this.move.radio ?? 30,
        n = d(this.ctx, e, e.pos, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `emerger`,
          knockback: 44
        });
      this.pegoA = n.length, this.avisar(`golpe`)
    }
    entrar(e) {
      this.fase = e, this.t = 0, this.pedida = !1, this.avisar(e)
    }
    terminarEnLinger() {
      this.fase = `linger`, this.hundidoT === null && (this.hundidoT = this.tiempo)
    }
    finish() {
      if (this.terminado) return;
      this.terminado = !0, this.caster.soltarSalida(this);
      let e = this.caster;
      e.isAlive && (h(e), this.avisar(`fin`))
    }
    avisar(e) {
      p(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  },
  D = {
    gravedad: 1100,
    rebote: .34,
    rebotaDesde: 70,
    roce: 7
  };

function O(e, t, n, r, i = 3) {
  let a = [];
  for (let o = 0; o < n; o++) {
    let s = o < i,
      c = o / n * Math.PI * 2 + (r() - .5) * .9,
      l = r() * t * .25,
      u = s ? 6.5 + r() * 2.5 : 3.5 + r() * 2.5,
      d = Math.min(t * (s ? .45 + r() * .2 : .55 + r() * .25), t - u),
      f = s ? 230 + r() * 70 : 280 + r() * 120,
      p = 2 * f / D.gravedad,
      m = Math.max(0, d - l) / p;
    a.push({
      x: e.x + Math.cos(c) * l,
      z: e.z + Math.sin(c) * l,
      h: 2,
      vx: Math.cos(c) * m,
      vz: Math.sin(c) * m,
      vh: f,
      size: u,
      rebotes: 0
    })
  }
  return a
}

function k(e, t, n) {
  let r = Math.hypot(t.x, t.z) || 1,
    i = t.x / r,
    a = t.z / r,
    o = n() < .5 ? -1 : 1,
    s = 40 + n() * 40,
    c = -(10 + n() * 25);
  return {
    x: e.x + i * 6,
    z: e.z + a * 6,
    h: 1,
    vx: -a * o * s + i * c,
    vz: i * o * s + a * c,
    vh: 120 + n() * 80,
    size: 2.2 + n() * 2,
    rebotes: 0
  }
}

function A(e, t, n, r) {
  let {
    x: i,
    z: a,
    h: o,
    vx: s,
    vz: c,
    vh: l,
    rebotes: u
  } = e;
  if (l -= D.gravedad * t, i += s * t, a += c * t, o += l * t, o <= 0) {
    if (o = 0, l < -D.rebotaDesde) l = -l * D.rebote, s *= .55, c *= .55, u += 1;
    else {
      l = 0;
      let e = Math.exp(-D.roce * t);
      s *= e, c *= e
    }
  }
  let d = Math.max(0, r - e.size),
    f = i - n.x,
    p = a - n.z,
    m = Math.hypot(f, p);
  if (m > d) {
    let e = m > 0 ? d / m : 0;
    i = n.x + f * e, a = n.z + p * e, s = 0, c = 0
  }
  return {
    x: i,
    z: a,
    h: o,
    vx: s,
    vz: c,
    vh: l,
    size: e.size,
    rebotes: u
  }
}

function j(e, t, n) {
  return e === null || Math.hypot(t.x - e.x, t.z - e.z) >= n
}
var M = {
    dust: 15122312,
    dustDark: 11039807,
    deep: 7227946,
    flash: 16773590
  },
  N = {
    sinkPit: 30,
    mound: 36,
    trail: 24,
    trailStep: 16,
    trailLife: .75,
    crackHold: .55,
    crackFade: .9,
    debris: 9,
    clodEvery: .14,
    pool: 16
  },
  P = {
    sinkDust: 70,
    sinkChips: 30,
    underDust: 26,
    underChips: 22,
    bulge: 110
  },
  F = class {
    ctx;
    regla;
    caster;
    ground = new w({
      grain: !0
    });
    trailGround = new w({
      grain: !0
    });
    pieces;
    prints = [];
    acc = {
      sinkDust: 0,
      sinkChips: 0,
      underDust: 0,
      underChips: 0,
      bulge: 0,
      clod: 0
    };
    soltarOyente;
    time = 0;
    lastPrint = null;
    lastPos;
    heading = {
      x: 1,
      z: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.lastPos = t.caster.pos, y();
      let n = this.caster.container.parent ?? e.fx.world,
        r = Math.floor(Math.random() * 1e3);
      this.pieces = Array.from({
        length: N.pool
      }, (e, t) => {
        let i = new S(C(`roca`, r + t * 5));
        return n.addChild(i.mesh), {
          rock: i,
          body: null,
          centro: this.caster.pos,
          maxR: 0,
          age: 0,
          life: 0,
          yaw: 0,
          rot: 0,
          spin: 0
        }
      }), e.fx.floor.addChild(this.ground.mesh, this.trailGround.mesh), this.soltarOyente = f(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre)
      })
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.t
    }
    get sinkEnd() {
      return this.regla.hundidoT
    }
    get sinkAt() {
      return this.regla.hundidoEn
    }
    get emergeAt() {
      let e = this.regla;
      return e.emergeEn ? {
        at: e.emergeEn,
        start: e.emergeT
      } : null
    }
    update(e) {
      this.time += e;
      let t = this.caster;
      switch (this.phase) {
        case `sink`: {
          let n = s(this.t, 0, T.sink);
          t.setSquash(1 - c(n) * .95), this.emitSink(e, n);
          break
        }
        case `under`:
          this.track(t.pos), this.emitUnder(e);
          break;
        case `emerge`: {
          let n = s(this.t, 0, T.emerge),
            r = T.bulge;
          if (n < r) t.setSquash(.05), this.emitBulge(e);
          else {
            let e = (n - r) / (1 - r);
            t.setSquash(Math.max(.05, Math.min(1, i(e))))
          }
          break
        }
      }
      return t.isAlive && this.phase !== `linger` && t.reproject(), this.stepPieces(e), this.draw(), this.phase === `linger` && this.isFaded()
    }
    destroy() {
      this.soltarOyente(), this.ground.destroy(), this.trailGround.destroy();
      for (let e of this.pieces) e.rock.destroy()
    }
    alFase(e) {
      let t = this.caster;
      switch (e) {
        case `under`:
          t.setHidden(!0), t.setSquash(1 - c(1) * .95);
          break;
        case `emerge`:
          t.setHidden(!1), this.ctx.fx.shake(2, .1);
          break;
        case `golpe`:
          this.golpear();
          break;
        case `recover`:
          this.settleDust();
          break;
        case `fin`:
          t.isAlive && (t.setHidden(!1), t.setSquash(1))
      }
    }
    isFaded() {
      let e = this.emergeAt ? this.time - this.emergeAt.start >= this.hitTime() + .16 + N.crackHold + N.crackFade : this.sinkEnd !== null && this.time - this.sinkEnd >= N.crackHold + N.crackFade,
        t = this.sinkEnd !== null && this.time - this.sinkEnd >= N.crackHold + N.crackFade,
        n = this.prints.every(e => this.time - e.born >= N.trailLife);
      return e && t && n && this.pieces.every(e => !e.body)
    }
    hitTime() {
      return T.emerge * T.hitAt
    }
    track(e) {
      let t = e.x - this.lastPos.x,
        n = e.z - this.lastPos.z;
      if (Math.hypot(t, n) > .01 && (this.heading = {
          x: t,
          z: n
        }), this.lastPos = e, !j(this.lastPrint, e, N.trailStep)) return;
      for (this.lastPrint = e, this.prints.push({
          at: e,
          born: this.time,
          radius: N.trail * (.9 + .25 * Math.random()),
          seed: Math.random() * 50
        }); this.prints.length > 9;) this.prints.shift();
      let i = r(e.x, e.z, this.ctx.fx.camX);
      this.puffs(i.sx, i.sy, i.scale, 2, N.trail * .5)
    }
    golpear() {
      let e = this.caster,
        t = this.regla.move.radio ?? 30,
        n = this.regla.pegoA;
      this.ctx.fx.shake(n ? 7 : 3, .25), n && this.ctx.fx.flash(M.flash, .1, .1);
      let i = this.emergeAt?.at ?? e.pos;
      O(i, t, N.debris, Math.random).forEach((e, n) => {
        this.spawnPiece(e, n % 4 == 3 ? `esquirla` : `roca`, i, t, 1 + Math.random() * .35)
      });
      let a = r(i.x, i.z, this.ctx.fx.camX);
      this.burstParticles(a.sx, a.sy, a.scale, t)
    }
    spawnPiece(e, t, n, r, i) {
      let a = this.pieces.find(e => !e.body) ?? this.pieces.reduce((e, t) => t.age > e.age ? t : e);
      a.rock.setLook(C(t, Math.floor(Math.random() * 40))), a.body = e, a.centro = n, a.maxR = r, a.age = 0, a.life = i, a.yaw = Math.random() * 6.28, a.rot = Math.random() * 6.28, a.spin = (Math.random() - .5) * (e.size > 5 ? 8 : 14)
    }
    stepPieces(e) {
      for (let t of this.pieces) {
        if (!t.body) continue;
        if (t.age += e, t.age >= t.life) {
          t.body = null, t.rock.hide();
          continue
        }
        let n = t.body.rebotes;
        t.body = A(t.body, e, t.centro, t.maxR);
        let i = t.body.h === 0 && t.body.vh === 0;
        if (t.spin *= i ? Math.exp(-7 * e) : 1, t.body.rebotes > n && (t.spin *= .5), t.rot += t.spin * e, n === 0 && t.body.rebotes === 1 && t.body.size > 5) {
          let e = r(t.body.x, t.body.z, this.ctx.fx.camX);
          this.puffs(e.sx, e.sy, e.scale, 2, t.body.size)
        }
      }
    }
    draw() {
      let e = this.ctx.fx.camX;
      this.ground.draw(this.mainPits(), e, 1, this.time), this.trailGround.draw(this.trailPits(), e, 1, this.time);
      for (let t of this.pieces) t.body && this.drawPiece(t, e)
    }
    mainPits() {
      let e = N,
        t = t => 1 - s(t, e.crackHold, e.crackHold + e.crackFade),
        n = l(this.time / T.sink),
        r = this.sinkEnd === null ? 1 : t(this.time - this.sinkEnd),
        i = [0, 1].map(t => ({
          at: this.sinkAt,
          radius: e.sinkPit * (t ? .6 : 1),
          open: (t ? 1 : .9) * n,
          crater: (t ? .9 : .75) * s(this.time, .05, T.sink),
          heave: s(this.time, 0, .12),
          glow: 1 - s(this.time, .1, .5),
          seed: 11.3 + t * 7.1,
          fade: r
        })),
        a = this.emergeAt;
      if (a) {
        let e = this.time - a.start,
          n = T.emerge * T.bulge,
          r = this.hitTime(),
          o = .55 * l(e / n) + .45 * l(s(e, r, r + .06)),
          c = this.regla.move.radio ?? 30;
        for (let [u, d, f] of [
            [0, .95, .5],
            [1, .62, .7],
            [2, .38, .9]
          ]) i.push({
          at: a.at,
          radius: c * d,
          open: o,
          crater: f * s(e, r, r + .05),
          heave: l(e / n),
          glow: 1 - s(e, r + .05, r + .45),
          seed: 23.7 + u * 5.3,
          fade: t(e - r - u * .08)
        })
      }
      return i
    }
    trailPits() {
      let e = N,
        t = [],
        n = this.caster,
        r = this.emergeAt,
        i = this.phase === `under` ? 1 : r && this.phase === `emerge` ? 1 - u((this.time - r.start) / (T.emerge * T.bulge)) : 0;
      i > 0 && t.push({
        at: r?.at ?? n.pos,
        radius: e.mound,
        open: (.45 + .06 * Math.sin(this.time * 21)) * i,
        crater: 0,
        heave: i,
        glow: .4 * i,
        seed: 3.7 + Math.floor(this.time * 8) * .013
      });
      for (let n of this.prints) {
        let r = this.time - n.born;
        if (r >= e.trailLife) continue;
        let i = .75 * l(r / .12);
        t.push({
          at: n.at,
          radius: n.radius,
          open: i,
          crater: .25 * i,
          heave: .85 * (1 - s(r, .1, .5)),
          glow: 1 - s(r, 0, .25),
          seed: n.seed,
          fade: 1 - s(r, .3, e.trailLife)
        })
      }
      return t
    }
    drawPiece(e, t) {
      let n = e.body;
      if (!n) return;
      let i = r(n.x, n.z, t),
        a = 1 - s(e.age, e.life * .7, e.life),
        o = n.size * i.scale * (.85 + .15 * a);
      e.rock.mesh.zIndex = -n.z, e.rock.draw({
        floorX: i.sx,
        floorY: i.sy,
        unit: o,
        height: n.h * i.scale + o * (.5 - .9 * (1 - a)),
        rot: x(e.yaw, e.rot),
        alpha: Math.min(1, a * 3),
        soil: .75,
        dust: .55,
        crack: .5
      })
    }
    emitSink(e, t) {
      let n = m(),
        i = y(),
        a = r(this.sinkAt.x, this.sinkAt.z, this.ctx.fx.camX),
        o = a.scale,
        s = N.sinkPit * .55 * o;
      for (this.acc.sinkDust += e * P.sinkDust; this.acc.sinkDust >= 1;) {
        --this.acc.sinkDust;
        let e = Math.random() * Math.PI * 2,
          r = Math.sin(e) > .1;
        (r ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: n.puff,
          x: a.sx + Math.cos(e) * s * Math.random(),
          y: a.sy + Math.sin(e) * s * .4 * Math.random() - 2 * o,
          vx: Math.cos(e) * 30 * o,
          vy: -(40 + Math.random() * 60) * o,
          gravity: 90 * o,
          drag: 1.6,
          life: .45 + Math.random() * .3,
          scaleFrom: (.16 + .1 * t) * o,
          scaleTo: (.42 + .15 * t) * o,
          alphaFrom: r ? .7 : .85,
          alphaTo: 0,
          tint: this.dustTint(),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: o
        })
      }
      for (this.acc.sinkChips += e * P.sinkChips; this.acc.sinkChips >= 1;) {
        --this.acc.sinkChips;
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          t = (110 + Math.random() * 110) * o;
        this.ctx.fx.particles.spawn({
          texture: v(i) ?? n.rock,
          x: a.sx + (Math.random() - .5) * s,
          y: a.sy - 2 * o,
          vx: Math.cos(e) * t * .5,
          vy: Math.sin(e) * t,
          gravity: 800 * o,
          life: .3 + Math.random() * .15,
          scaleFrom: (.08 + Math.random() * .06) * o,
          scaleTo: .05 * o,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: o
        })
      }
      if (this.acc.clod += e, this.acc.clod >= N.clodEvery * .8) {
        this.acc.clod = 0;
        let e = Math.random() * Math.PI * 2;
        this.spawnPiece(k(this.sinkAt, {
          x: Math.cos(e),
          z: Math.sin(e)
        }, Math.random), `esquirla`, this.sinkAt, N.sinkPit, .6 + Math.random() * .2)
      }
    }
    emitUnder(e) {
      let t = m(),
        n = y(),
        i = this.caster,
        a = r(i.x, i.z, this.ctx.fx.camX),
        o = a.scale,
        s = N.mound * .45 * o,
        c = Math.hypot(this.heading.x, this.heading.z) || 1,
        l = -this.heading.x / c * s * .9,
        u = -this.heading.z / c * s * .35;
      for (this.acc.underDust += e * P.underDust; this.acc.underDust >= 1;) {
        --this.acc.underDust;
        let e = Math.random() * Math.PI * 2,
          n = Math.sin(e) > .2;
        (n ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: t.puff,
          x: a.sx + l + Math.cos(e) * s * .8,
          y: a.sy + u + Math.sin(e) * s * .35,
          vx: Math.cos(e) * 18 * o,
          vy: -(18 + Math.random() * 30) * o,
          gravity: 30 * o,
          drag: 1.4,
          life: .45 + Math.random() * .3,
          scaleFrom: .14 * o,
          scaleTo: (.36 + Math.random() * .12) * o,
          alphaFrom: n ? .5 : .7,
          alphaTo: 0,
          tint: this.dustTint(),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: o
        })
      }
      for (this.acc.underChips += e * P.underChips; this.acc.underChips >= 1;) {
        --this.acc.underChips;
        let e = (90 + Math.random() * 90) * o;
        this.ctx.fx.particles.spawn({
          texture: v(n) ?? t.rock,
          x: a.sx + (Math.random() - .5) * s * 1.4,
          y: a.sy - 3 * o,
          vx: (Math.random() - .5) * 70 * o,
          vy: -e,
          gravity: 800 * o,
          life: .28 + Math.random() * .14,
          scaleFrom: (.07 + Math.random() * .06) * o,
          scaleTo: .04 * o,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: o
        })
      }
      this.acc.clod += e, this.acc.clod >= N.clodEvery && (this.acc.clod = 0, this.spawnPiece(k(i.pos, this.heading, Math.random), Math.random() < .6 ? `esquirla` : `roca`, i.pos, N.mound, .55 + Math.random() * .2))
    }
    emitBulge(e) {
      let t = this.emergeAt;
      if (!t) return;
      let n = m(),
        i = r(t.at.x, t.at.z, this.ctx.fx.camX),
        a = i.scale,
        o = (this.regla.move.radio ?? 30) * .6 * a;
      for (this.acc.bulge += e * P.bulge; this.acc.bulge >= 1;) {
        --this.acc.bulge;
        let e = Math.random() * Math.PI * 2,
          t = (.3 + .7 * Math.random()) * o,
          r = Math.random() < .4;
        this.ctx.fx.particles.spawn({
          texture: r ? n.rock : n.puff,
          x: i.sx + Math.cos(e) * t,
          y: i.sy + Math.sin(e) * t * .4,
          vx: Math.cos(e) * 20 * a,
          vy: -(r ? 120 + Math.random() * 80 : 70 + Math.random() * 70) * a,
          gravity: r ? 800 * a : 40 * a,
          drag: r ? .3 : 2.2,
          life: r ? .3 : .4 + Math.random() * .2,
          scaleFrom: (r ? .07 : .1) * a,
          scaleTo: (r ? .05 : .32) * a,
          alphaFrom: r ? 1 : .75,
          alphaTo: 0,
          tint: r ? b.tones[1] : this.dustTint(),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: a
        })
      }
    }
    burstParticles(e, t, n, i) {
      let a = m(),
        o = y(),
        s = this.ctx.fx.camX,
        c = this.emergeAt?.at ?? this.caster.pos;
      for (let e = 0; e < 18; e++) {
        let t = e / 18 * Math.PI * 2 + Math.random() * .3,
          o = r(c.x + Math.cos(t) * i * .3, c.z + Math.sin(t) * i * .3, s),
          l = r(c.x + Math.cos(t) * i * .85, c.z + Math.sin(t) * i * .85, s),
          u = Math.sin(t) > .2;
        (u ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: a.puff,
          x: o.sx,
          y: o.sy - 3 * n,
          vx: (l.sx - o.sx) * 3,
          vy: (l.sy - o.sy) * 3 - 10 * n,
          drag: 3.4,
          life: .6 + Math.random() * .4,
          scaleFrom: .2 * n,
          scaleTo: (.5 + Math.random() * .2) * n,
          alphaFrom: u ? .6 : .85,
          alphaTo: 0,
          tint: this.dustTint(),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.6,
          depthScale: n
        })
      }
      this.ctx.fx.smoke.burst(10, () => ({
        texture: a.puff,
        x: e + (Math.random() - .5) * i * .6 * n,
        y: t - Math.random() * 8 * n,
        vx: (Math.random() - .5) * 50 * n,
        vy: -(90 + Math.random() * 110) * n,
        gravity: 120 * n,
        drag: 1.8,
        life: .6 + Math.random() * .35,
        scaleFrom: .26 * n,
        scaleTo: (.62 + Math.random() * .2) * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: Math.random() < .3 ? M.deep : this.dustTint(),
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: n
      })), this.ctx.fx.particles.burst(16, r => {
        let s = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          c = (200 + Math.random() * 220) * n;
        return {
          texture: o[r % o.length] ?? a.rock,
          x: e + (Math.random() - .5) * i * .5 * n,
          y: t - 4 * n,
          vx: Math.cos(s) * c * .35,
          vy: Math.sin(s) * c,
          gravity: 1e3 * n,
          life: .45 + Math.random() * .2,
          scaleFrom: (.1 + Math.random() * .1) * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(4, () => ({
        texture: a.streak,
        x: e + (Math.random() - .5) * i * 1.1 * n,
        y: t - (10 + Math.random() * 25) * n,
        vx: 0,
        vy: -260 * n,
        drag: 6,
        life: .13,
        scaleFrom: .4 * n,
        scaleTo: .12 * n,
        alphaFrom: .4,
        alphaTo: 0,
        tint: M.dustDark,
        faceVelocity: !0,
        stretch: 1.6,
        depthScale: n
      }))
    }
    settleDust() {
      let e = this.emergeAt;
      if (!e) return;
      let t = m(),
        n = r(e.at.x, e.at.z, this.ctx.fx.camX),
        i = n.scale,
        a = (this.regla.move.radio ?? 30) * .8 * i;
      this.ctx.fx.smoke.burst(8, () => ({
        texture: t.puff,
        x: n.sx + (Math.random() - .5) * a * 2,
        y: n.sy + (Math.random() - .5) * a * .6 - 4 * i,
        vx: (Math.random() - .5) * 16 * i,
        vy: -(4 + Math.random() * 8) * i,
        gravity: 14 * i,
        drag: 1,
        life: 1 + Math.random() * .5,
        scaleFrom: .35 * i,
        scaleTo: (.7 + Math.random() * .25) * i,
        alphaFrom: .55,
        alphaTo: 0,
        tint: this.dustTint(),
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * .8,
        depthScale: i
      }))
    }
    puffs(e, t, n, r, i) {
      let a = m();
      this.ctx.fx.smoke.burst(r, () => ({
        texture: a.puff,
        x: e + (Math.random() - .5) * i * n,
        y: t - (1 + Math.random() * 3) * n,
        vx: (Math.random() - .5) * 24 * n,
        vy: -(12 + Math.random() * 18) * n,
        drag: 1.4,
        life: .6 + Math.random() * .4,
        scaleFrom: .16 * n,
        scaleTo: (.38 + Math.random() * .15) * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: this.dustTint(),
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: n
      }))
    }
    dustTint() {
      let e = Math.random();
      return e < .5 ? M.dust : e < .8 ? M.dustDark : b.dust
    }
  };

function I(e, t, n, r, i) {
  let o = new E(e, t, n);
  return i?.(o), a(e).add(o), !0
}
var L = {
  ...n,
  cast: (e, t, n, r) => I(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= n.speed * T.speedFactor * T.under * .75
  },
  cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new F(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 40, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => _(e, `emerger`, e.caster.pos, e.move.radio ?? 40)
  }
};
export {
  L as
  default
};
