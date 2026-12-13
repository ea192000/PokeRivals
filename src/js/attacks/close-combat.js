import {
  $a as e,
  Fn as t,
  Pi as n,
  Xi as r,
  ja as i,
  no as a,
  uo as o
} from "/js/rules/regions.js";
import {
  S as s,
  Y as c,
  a as l,
  gt as u,
  ht as d,
  l as f,
  o as p,
  t as m,
  v as h,
  vt as g,
  xn as _,
  yt as v
} from "/js/game/curves.js";
import {
  s as y
} from "/js/engine/filter.js";
import {
  p as b,
  t as x
} from "/js/game/textures.js";
import {
  r as S
} from "/js/game/release.js";
import {
  E as C,
  ct as w,
  n as T,
  st as E,
  z as D
} from "/js/rules/rules.js";
import {
  i as O,
  s as k,
  t as A
} from "/js/effects/superpower-shapes.js";
import {
  a as j,
  i as M,
  r as N
} from "/js/effects/superpower-art.js";
import {
  o as P,
  u as F
} from "/js/effects/charge-shared.js";
import {
  t as I
} from "/js/effects/thrust.js";
var L = {
    carga: n.corto,
    zancada: .14,
    golpes: 3,
    entreGolpes: .18,
    empuje: 6,
    empujeFinal: 54,
    aturdimientoFinal: .24,
    pegado: 34,
    recuperaGolpe: .22,
    recuperaFallo: .44
  },
  R = [{
    stat: `defensa`,
    etapas: -1,
    en: .05
  }, {
    stat: `defensaEspecial`,
    etapas: -1,
    en: .4
  }];

function z(e = L.golpes) {
  return e >= 1 ? 1 / Math.floor(e) : 1
}

function B(e, t, n = L.golpes, r = L.entreGolpes) {
  let i = [];
  for (let a = 0; a < n; a++) {
    let n = a * r;
    n > e && n <= t && i.push(a)
  }
  return i
}

function V(e = L.golpes, t = L.entreGolpes) {
  return Math.max(0, e - 1) * t
}

function H(e, t = L.golpes, n = L.entreGolpes) {
  return e >= t - 1 ? {
    empuje: L.empujeFinal,
    aturdimiento: L.aturdimientoFinal
  } : {
    empuje: L.empuje,
    aturdimiento: n + .06
  }
}

function U(e) {
  return e > 0
}
var W = .055,
  G = .55,
  K = class {
    caster;
    move;
    alcance;
    radio;
    dir;
    origen;
    fase = `carga`;
    tFase = 0;
    tiempo = 0;
    k = 0;
    target = null;
    golpes = [];
    lastJab = -10;
    ahogada = !1;
    id = d();
    ctx;
    hitsAtStart;
    drops = [];
    golpeado = -1;
    danoTotal = 0;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, i) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? 58, this.radio = n.radio ?? 16, this.dir = b(t.pos, i, r(t.direction)), this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(i), t.playHold(`Attack`, .05), this.emitirFase(`carga`)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && _(this.move.id, this.fase)), this.tFase += e, this.tiempo += e, this.fase) {
        case `carga`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.ahogada = !0, this.fase = `fin`, this.emitirFase(`ahogo`), !0;
          this.updateCharge();
          break;
        case `zancada`:
          this.updateLunge();
          break;
        case `rafaga`:
          this.updateFlurry(e);
          break;
        case `recupera`:
          this.tFase >= this.recoverFor && (this.release(), this.fase = `fin`)
      }
      return this.updateDrops(), this.fase === `fin` && this.drops.length === 0
    }
    destroy() {
      this.release()
    }
    get sinCaidas() {
      return this.drops.length === 0
    }
    impactPoint() {
      let e = this.target;
      return e ? {
        x: e.x - this.dir.x * o.bodyRadius * .5,
        z: e.z - this.dir.z * o.bodyRadius * .5
      } : E(this.origen, this.dir, this.alcance, this.k).punta
    }
    updateCharge() {
      let e = D(this.tFase, L.carga);
      this.origen = this.caster.pos, e >= 1 && (this.fase = `zancada`, this.tFase = 0, this.caster.playHold(`Attack`, G), this.emitirFase(`zancada`))
    }
    updateLunge() {
      if (!this.caster.isAlive) {
        this.enterRecover(L.recuperaFallo);
        return
      }
      let t = this.k,
        n = Math.min(1, this.tFase / L.zancada),
        r = c(this.ctx, this.caster),
        i = w(this.origen, this.dir, this.alcance, t, n, r, this.radio + o.bodyRadius);
      this.k = i ? i.k : n;
      let s = E(this.origen, this.dir, this.alcance, this.k),
        l = i ? i.cuerpo : s.cuerpo;
      this.moveCaster(a(e(this.ctx), this.caster.pos, l, o.bodyRadius)), i ? (this.fase = `rafaga`, this.tFase = 0, this.target = i.id, this.strikes(-1, 0)) : n >= 1 && (this.emitirFase(`fallo`), this.enterRecover(L.recuperaFallo))
    }
    updateFlurry(e) {
      let t = this.target;
      this.strikes(this.tFase - e, this.tFase), !this.caster.isAlive || !t?.isAlive || this.tFase >= V() + .055 ? this.enterRecover(L.recuperaGolpe) : this.closeIn(e)
    }
    strikes(e, t) {
      let n = this.target;
      if (n)
        for (let r of B(e, t)) {
          if (r <= this.golpeado) continue;
          this.golpeado = r;
          let e = r >= L.golpes - 1,
            {
              empuje: t,
              aturdimiento: i
            } = H(r),
            a = this.impactPoint(),
            o = h(this.ctx, this.caster, n, {
              moveId: this.move.id,
              poder: this.move.poder,
              clase: this.move.clase,
              tipo: this.move.tipo,
              contacto: `melee`,
              factor: z(),
              knockback: t,
              stun: i
            }, this.caster.pos);
          if (this.lastJab = this.tiempo, o && !o.bloqueado && (this.danoTotal += o.dano), this.golpes.push({
              i: r,
              ultimo: e,
              a: n,
              en: a,
              out: o,
              t: this.tiempo
            }), this.emitirFase(`golpe`, {
              a: n,
              en: a,
              dano: o?.dano ?? 0
            }), e && U(this.danoTotal))
            for (let e of R) this.drops.push({
              stat: e.stat,
              etapas: e.etapas,
              at: this.tiempo + e.en
            })
        }
    }
    enterRecover(e) {
      this.fase = `recupera`, this.tFase = 0, this.recoverFor = e, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0), this.emitirFase(`recupera`)
    }
    updateDrops() {
      for (let e = this.drops.length - 1; e >= 0; e--) {
        let t = this.drops[e];
        !t || this.tiempo < t.at || (this.drops.splice(e, 1), this.caster.isAlive && s(this.ctx, this.caster, t.stat, t.etapas, t.segundos))
      }
    }
    closeIn(t) {
      let n = this.target;
      if (!n || !this.caster.isAlive) return;
      let r = n.x - this.caster.x,
        i = n.z - this.caster.z,
        s = Math.hypot(r, i);
      if (s <= L.pegado) return;
      let c = Math.min(s - L.pegado, 520 * t);
      this.moveCaster(a(e(this.ctx), this.caster.pos, {
        x: this.caster.x + r / s * c,
        z: this.caster.z + i / s * c
      }, o.bodyRadius))
    }
    moveCaster(e) {
      this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z)
    }
    release() {
      this.released || (this.released = !0, S(this.caster, !0))
    }
    emitirFase(e, t = {}) {
      v(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  },
  q = {
    jabOut: W,
    jabBack: .09,
    jabSize: 1,
    finalSize: 1.2,
    dome: 26,
    domeFinal: 46,
    domeTime: .3,
    ghosts: 2,
    flashSize: 2.4,
    flashTime: .12,
    fade: .18,
    pose: .55
  },
  J = {
    gather: 70,
    streaks: 90
  },
  Y = class {
    ctx;
    regla;
    caster;
    alcance;
    dir;
    host;
    aura = new N;
    fists = [new j, new j];
    ghosts = Array.from({
      length: q.ghosts
    }, () => new j);
    domes = [];
    flash;
    acc = {
      gather: 0,
      streaks: 0
    };
    pendientes = [];
    soltarOyente;
    dibujados = 0;
    time = 0;
    golpeado = -1;
    fadeFrom = -1;
    fadeAt = {
      x: 0,
      z: 0
    };
    flashAt = null;
    unsquashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.dir = t.dir, this.flash = new y(x().glow), this.flash.anchor.set(.5), this.flash.blendMode = `add`, this.flash.tint = A.hot, this.flash.visible = !1;
      for (let e = 0; e < 3; e++) this.domes.push({
        mesh: new M,
        at: {
          x: 0,
          z: 0
        },
        target: null,
        start: -10,
        radius: 0
      });
      this.host = this.caster.container.parent ?? e.fx.world, this.host.addChild(this.aura.mesh, ...this.ghosts.map(e => e.mesh), ...this.fists.map(e => e.mesh)), e.fx.world.addChild(...this.domes.map(e => e.mesh.mesh), this.flash), this.soltarOyente = g(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get origin() {
      return this.regla.origen
    }
    get k() {
      return this.regla.k
    }
    get target() {
      return this.regla.target
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.ahogada) return this.hideAll(), this.unsquash(), this.soltarOyente(), !0;
      t.fase !== `carga` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (t.fase) {
        case `carga`:
          this.drawCharge(e, f(t.tFase, 0, L.carga));
          break;
        case `zancada`: {
          let t = E(this.origin, this.dir, this.alcance, this.k);
          this.drawAura(1, .3, 1), this.drawPair(t.punta, {
            tamano: 1,
            fuerza: 1,
            estela: .45,
            estallido: 0,
            calor: .6,
            alfa: 1
          }), this.emitStreaks(e);
          break
        }
        case `rafaga`:
          this.drawAura(1, .6 + .4 * Math.max(0, 1 - (this.time - t.lastJab) / .1), .5), this.drawFlurryFists(), this.drawGhosts(), this.emitStreaks(e);
          break;
        case `recupera`:
        case `fin`:
          this.drawAfter()
      }
      this.drawDomes(), this.drawFlash(), t.fase === `fin` && this.unsquash(), t.fase === `fin` && t.sinCaidas && this.soltarOyente();
      let n = (this.fadeFrom < 0 || this.time - this.fadeFrom >= q.fade) && this.domes.every(e => this.time - e.start >= q.domeTime) && !this.flashAt;
      return t.fase === `fin` && t.sinCaidas && n
    }
    destroy() {
      this.soltarOyente(), this.unsquash(), this.aura.destroy();
      for (let e of [...this.fists, ...this.ghosts]) e.destroy();
      for (let e of this.domes) e.mesh.destroy();
      this.flash.destroy()
    }
    drawCharge(e, t) {
      this.caster.setSquash(1 - .08 * p(t), 1 + .06 * p(t)), this.drawAura(.3 + .7 * p(t), .5 * t, 0);
      let n = E(this.origin, this.dir, this.alcance, 0).punta,
        r = p(m(t * 1.4 - .1));
      this.drawPair(n, {
        tamano: .65 + .15 * t,
        fuerza: r,
        estela: 0,
        estallido: 0,
        calor: .3 + .5 * t,
        alfa: 1
      }), this.emitGather(e, t)
    }
    alFase(e) {
      if (e === `zancada`) this.caster.setSquash(1, 1);
      else if (e === `golpe`) {
        let e = this.regla.golpes[this.dibujados];
        if (!e) return;
        this.dibujados += 1, this.onGolpe(e)
      } else if (e === `recupera`) {
        this.fadeFrom = this.time, this.fadeAt = this.regla.impactPoint();
        for (let e of this.ghosts) e.hide()
      }
    }
    onGolpe(e) {
      this.golpeado = e.i;
      let t = e.a,
        n = t.bodyScreenPoint,
        r = t.depthScale;
      e.out && !e.out.bloqueado && (t.reproject(), t.flashTint(A.hot, .07)), this.ctx.fx.shake(e.ultimo ? e.out && e.out.efectividad > 1 ? 9 : 7 : 3.5, e.ultimo ? .22 : .1), this.startDome(e.en, t, e.ultimo ? q.domeFinal : q.dome), this.flashAt = {
        x: n.x,
        y: n.y,
        s: r,
        start: this.time,
        big: e.ultimo
      }, this.emitHit(n.x, n.y, r, e.ultimo), e.ultimo && this.ctx.fx.flash(A.hot, .14, .12)
    }
    unsquash() {
      this.unsquashed || (this.unsquashed = !0, this.caster.setSquash(1, 1))
    }
    drawAfter() {
      let e = m((this.time - this.fadeFrom) / q.fade);
      if (e < 1) this.drawPair(this.fadeAt, {
        tamano: this.target ? q.finalSize : 1,
        fuerza: 1,
        estela: 0,
        estallido: e,
        calor: 1 - e,
        alfa: 1 - e
      });
      else
        for (let e of this.fists) e.hide();
      let t = m((this.time - this.fadeFrom) / .5);
      t < 1 ? this.drawAura(1 - t, 0, 0, t) : this.aura.hide()
    }
    impactPoint() {
      return this.regla.impactPoint()
    }
    drawFlurryFists() {
      let e = Math.max(0, this.golpeado),
        t = e >= L.golpes - 1,
        n = this.time - this.regla.lastJab,
        r = n < 0 ? 0 : 1 - m((n - .02) / q.jabBack),
        i = this.impactPoint(),
        a = {
          x: this.caster.x + this.dir.x * this.alcance * .45,
          z: this.caster.z + this.dir.z * this.alcance * .45
        },
        o = e => ({
          x: a.x + (i.x - a.x) * e,
          z: a.z + (i.z - a.z) * e
        });
      if (t) {
        this.drawPair(o(Math.max(.6, r)), {
          tamano: q.finalSize,
          fuerza: 1,
          estela: .3 * r,
          estallido: 0,
          calor: 1,
          alfa: 1
        });
        return
      }
      let s = e % 2;
      this.drawFist(s, o(r), {
        tamano: q.jabSize,
        fuerza: 1,
        estela: .3 * r,
        estallido: 0,
        calor: .6 + .4 * r,
        alfa: 1
      }, s === 0 ? 7 : -7), this.drawFist(1 - s, o(.05), {
        tamano: q.jabSize * .92,
        fuerza: 1,
        estela: 0,
        estallido: 0,
        calor: .5,
        alfa: 1
      }, s === 0 ? -9 : 9)
    }
    drawGhosts() {
      let e = this.impactPoint(),
        t = -this.dir.z,
        n = this.dir.x;
      this.ghosts.forEach((r, i) => {
        let a = Math.floor(this.time * 26 + i * 7.3);
        if ((a + i) % 3 == 0) {
          r.hide();
          return
        }
        let o = (X(a * 13.1 + i) - .5) * 22,
          s = 6 + X(a * 7.7 + i * 3) * 12,
          c = {
            x: e.x - this.dir.x * s + t * o,
            z: e.z - this.dir.z * s + n * o
          },
          l = {
            tamano: q.jabSize * .8,
            fuerza: 1,
            estela: .25,
            estallido: 0,
            calor: .5,
            alfa: .6
          };
        this.drawFistMesh(r, c, l, i % 2 == 0 ? 1 : -1, (X(a * 3.3 + i) - .5) * 18)
      })
    }
    drawPair(e, t) {
      this.drawFist(0, e, t, 8), this.drawFist(1, e, t, -8)
    }
    drawFist(e, t, n, r) {
      let i = this.fists[e];
      if (!i) return;
      let a = {
        x: t.x - this.dir.z * r,
        z: t.z + this.dir.x * r
      };
      this.drawFistMesh(i, a, n, e === 0 ? 1 : -1, 0)
    }
    drawFistMesh(e, t, n, r, a) {
      let {
        tamano: o,
        fuerza: s,
        estela: c,
        estallido: l,
        calor: u,
        alfa: d
      } = n, f = this.ctx.fx.camX, p = this.screenAtBody(t), m = i(t.x, t.z, f), h = i(t.x + this.dir.x, t.z + this.dir.z, f);
      e.draw({
        x: p.x,
        y: p.y + a * p.scale,
        radius: O.radio * o * p.scale,
        ejes: k(h.sx - m.sx, h.sy - m.sy, m.scale, this.dir.z),
        mirror: r,
        power: s,
        smear: c,
        burst: l,
        heat: u,
        time: this.time + r * 3.7,
        alpha: d
      }), e.mesh.zIndex = Math.max(this.caster.container.zIndex, -t.z) + .002
    }
    drawAura(e, t, n, r = 0) {
      if (!this.caster.isAlive) {
        this.aura.hide();
        return
      }
      let i = this.caster.spriteScreenCenter,
        a = this.caster.renderScale,
        o = this.screenDir(this.caster.pos);
      this.aura.draw({
        cx: i.x,
        cy: i.y,
        scaleX: a.x,
        scaleY: a.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: t,
        sputter: r,
        windX: -o.x * n,
        windY: -o.y * n,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    startDome(e, t, n) {
      let r = this.domes.reduce((e, t) => e.start <= t.start ? e : t);
      r.at = e, r.target = t, r.start = this.time, r.radius = n
    }
    drawDomes() {
      for (let e of this.domes) {
        let t = this.time - e.start;
        if (t >= q.domeTime || t < 0) {
          e.mesh.hide();
          continue
        }
        let n = this.screenAtBody(e.at),
          r = this.screenDir(e.at),
          i = 1 + .5 * Math.abs(r.x);
        e.mesh.draw({
          x: n.x,
          y: n.y,
          radius: e.radius * n.scale * (.6 + .4 * l(m(t / .06))),
          dirX: r.x,
          dirY: r.y,
          stretch: i,
          k: t / q.domeTime,
          time: this.time,
          alpha: 1
        })
      }
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / q.flashTime;
      if (e >= 1) {
        this.flash.visible = !1, this.flashAt = null;
        return
      }
      let {
        x: t,
        y: n,
        s: r,
        big: i
      } = this.flashAt;
      this.flash.visible = !0, this.flash.position.set(t, n), this.flash.scale.set(q.flashSize * (i ? 1.5 : 1) * o.bodyRadius * 2 * r * (.6 + .8 * p(e)) / 128), this.flash.alpha = .55 * (1 - e) * (1 - e)
    }
    screenAtBody(e) {
      return F(this.caster, this.ctx.fx.camX, e)
    }
    screenDir(e) {
      return P(this.ctx.fx.camX, e, this.dir)
    }
    emitGather(e, t) {
      let n = x(),
        r = this.screenAtBody(E(this.origin, this.dir, this.alcance, 0).punta),
        i = r.scale;
      for (this.acc.gather += e * J.gather * (.5 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 16) * i,
          a = .14 + Math.random() * .06;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t,
          vx: -Math.cos(e) * t / a,
          vy: -Math.sin(e) * t / a,
          life: a,
          scaleFrom: .22 * i,
          scaleTo: .06 * i,
          alphaFrom: .4,
          alphaTo: 1,
          tint: Math.random() < .5 ? A.hot : A.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i
        })
      }
    }
    emitStreaks(e) {
      let t = x(),
        n = this.screenAtBody(this.impactPoint()),
        r = this.screenDir(this.caster.pos),
        i = n.scale;
      for (this.acc.streaks += e * J.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 34 * i;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: n.x - r.y * e - r.x * 20 * i,
          y: n.y + r.x * e - r.y * 20 * i,
          vx: -r.x * 420 * i,
          vy: -r.y * 420 * i,
          drag: 5,
          life: .12 + Math.random() * .06,
          scaleFrom: .42 * i,
          scaleTo: .1 * i,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .5 ? A.hot : A.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: i
        })
      }
    }
    emitHit(e, t, n, r) {
      let i = x(),
        a = this.screenDir(this.caster.pos),
        o = Math.atan2(a.y, a.x),
        s = r ? 1.8 : 1;
      if (this.ctx.fx.particles.burst(Math.round(14 * s), () => {
          let r = o + (Math.random() - .5) * 2.4,
            a = (240 + Math.random() * 280) * n;
          return {
            texture: i.streak,
            x: e,
            y: t,
            vx: Math.cos(r) * a,
            vy: Math.sin(r) * a,
            drag: 5.5,
            life: .16 + Math.random() * .12,
            scaleFrom: .42 * n,
            scaleTo: .08 * n,
            alphaFrom: 1,
            alphaTo: 0,
            tint: Math.random() < .4 ? A.core : A.hot,
            blend: `add`,
            faceVelocity: !0,
            stretch: 2,
            depthScale: n
          }
        }), this.ctx.fx.particles.burst(Math.round(8 * s), () => {
          let r = Math.random() * Math.PI * 2,
            a = (80 + Math.random() * 160) * n;
          return {
            texture: i.spark,
            x: e,
            y: t,
            vx: Math.cos(r) * a,
            vy: Math.sin(r) * a - 40 * n,
            gravity: 300 * n,
            drag: 2,
            life: .3 + Math.random() * .2,
            scaleFrom: .16 * n,
            scaleTo: 0,
            alphaFrom: 1,
            alphaTo: 0,
            tint: Math.random() < .5 ? A.body : A.deep,
            blend: `add`,
            depthScale: n
          }
        }), !r) return;
      let c = this.target?.feetScreenPoint ?? {
        x: e,
        y: t
      };
      this.ctx.fx.smoke.burst(8, () => {
        let e = Math.random() * Math.PI * 2,
          t = (70 + Math.random() * 90) * n;
        return {
          texture: i.puff,
          x: c.x,
          y: c.y - 4 * n,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .3 - 20 * n,
          drag: 2.6,
          life: .45 + Math.random() * .25,
          scaleFrom: .22 * n,
          scaleTo: .6 * n,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .6 ? A.dust : A.dustDark,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    hideAll() {
      this.aura.hide();
      for (let e of [...this.fists, ...this.ghosts]) e.hide()
    }
  };

function X(e) {
  let t = Math.sin(e * 12.9898) * 43758.5453;
  return t - Math.floor(t)
}

function Z(e, t, n, r, i) {
  let a = new K(e, t, n, r);
  return i?.(a), u(e).add(a), !0
}
var Q = {
  ...t,
  cast: (e, t, n, r) => Z(e, t, n, r),
  bot: C(T),
  cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new Y(e, t))),
  indicator: I(T)
};
export {
  Q as
  default
};
