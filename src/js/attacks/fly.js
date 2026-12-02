import {
  Pi as e,
  ja as t,
  ts as n
} from "/js/rules/regions.js";
import {
  gt as r,
  ht as i,
  l as a,
  n as o,
  o as s,
  t as c,
  u as l,
  vt as u,
  yt as d
} from "/js/game/curves.js";
import {
  t as f
} from "/js/game/textures.js";
import {
  m as p
} from "/js/game/index.js";
import {
  r as m
} from "/js/game/indicator-shapes.js";
import {
  t as h
} from "/js/effects/easing.js";
import {
  t as g
} from "/js/game/afterimage.js";
import {
  n as _
} from "/js/effects/air-blade.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w
} from "/js/effects/air-kit.js";
import {
  n as T,
  t as E
} from "/js/effects/fly-art.js";
var D = {
    takeoff: .26,
    cortable: e.corto,
    crouch: .18,
    squash: {
      y: .78,
      x: 1.14
    },
    stretch: {
      y: 1.5,
      x: .78
    },
    hover: 1.3,
    dive: .13,
    land: .3,
    altura: 420,
    speedFactor: 1.5
  },
  O = class {
    caster;
    move;
    radio;
    id = i();
    fase = `takeoff`;
    t = 0;
    tiempo = 0;
    origen;
    aterrizaEn;
    despegoEn = -1;
    aterrizoEn = -1;
    aterrizo = !1;
    pegoA = !1;
    ctx;
    hitsAtStart;
    pedida = !1;
    terminado = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 40, this.origen = t.pos, this.aterrizaEn = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.tomarSalida(this), t.allowMoveWhileLocked = !1, t.playOnce(`Hop`, `Hover`)
    }
    skyAltura() {
      return D.altura
    }
    pedirSalida() {
      this.pedida = !0
    }
    update(e) {
      if (this.fase !== `linger` && !this.caster.isAlive) return !0;
      if (this.t += e, this.tiempo += e, this.caster.derribado && this.enElAire()) return this.avisar(`corta`), this.finish(), this.fase = `linger`, !0;
      switch (this.fase) {
        case `takeoff`:
          this.updateTakeoff(e);
          break;
        case `hover`:
          this.updateHover();
          break;
        case `dive`:
          this.updateDive();
          break;
        case `land`:
          this.t >= D.land && (this.finish(), this.fase = `linger`)
      }
      return this.fase === `linger`
    }
    destroy() {
      this.finish()
    }
    enElAire() {
      return this.aterrizo ? !1 : this.fase === `takeoff` && this.t >= D.cortable || this.fase === `hover` || this.fase === `dive`
    }
    updateTakeoff(e) {
      let t = this.caster;
      if (p(t, this.hitsAtStart, this.t - e, D.cortable)) {
        this.finish(), this.fase = `linger`, this.avisar(`corta`);
        return
      }
      let n = a(this.t, 0, D.takeoff);
      if (t.estado = this.t < D.cortable ? `suelo` : `aire`, n < D.crouch) t.altura = 0;
      else {
        this.despegoEn < 0 && this.despegar();
        let e = (n - D.crouch) / (1 - D.crouch);
        t.altura = this.skyAltura() * o(e)
      }
      n >= 1 && this.entrar(`hover`)
    }
    updateHover() {
      let e = this.caster;
      e.allowMoveWhileLocked = !0, e.speedFactor = D.speedFactor, e.altura = this.skyAltura(), !e.isWalking && e.currentAnim !== `Hover` && (e.play(`Hover`, !0) || e.play(e.walkAnim, !0)), (this.t >= D.hover || this.pedida) && this.entrar(`dive`)
    }
    updateDive() {
      let e = this.caster;
      e.allowMoveWhileLocked = !1;
      let t = a(this.t, 0, D.dive);
      e.altura = this.skyAltura() * (1 - o(t)), t >= 1 && (this.aterrizar(), this.entrar(`land`))
    }
    despegar() {
      this.despegoEn = this.tiempo, this.origen = this.caster.pos, this.avisar(`despega`)
    }
    aterrizar() {
      if (this.aterrizo) return;
      this.aterrizo = !0;
      let e = this.caster;
      e.altura = 0, e.estado = `suelo`, this.avisar(`aterriza`);
      let t = l(this.ctx, e, e.pos, this.radio, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `picado`,
        knockback: 50
      });
      this.pegoA = t.length > 0, this.aterrizaEn = e.pos, this.aterrizoEn = this.tiempo, this.avisar(`impacto`)
    }
    entrar(e) {
      this.fase = e, this.t = 0, this.pedida = !1, e === `dive` && this.caster.playOnce(`Attack`), this.avisar(e)
    }
    finish() {
      if (this.terminado) return;
      this.terminado = !0, this.caster.soltarSalida(this);
      let e = this.caster;
      e.isAlive && (e.altura = 0, e.estado = `suelo`, e.lockControl(!1), (e.currentAnim === `Hover` || e.isWalking) && e.play(`Idle`, !0), this.avisar(`fin`))
    }
    avisar(e) {
      d(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  },
  k = {
    anilloDespegue: .36,
    onda: .42,
    recoge: .16,
    medioAncho: 26,
    silueta: {
      paso: 30,
      vida: .26,
      alfa: .45,
      max: 20
    },
    polvoSombra: 9,
    escombros: 14,
    rafagas: 16
  };

function A(e, t) {
  let n = h(e),
    r = h(t);
  return {
    nucleo: .34 + .3 * n,
    blando: .2 + .36 * n,
    oscuro: Math.min(.72, .62 - .2 * n + .1 * r),
    remolino: .25 + .75 * r
  }
}

function j(e, t, n) {
  let r = Math.max(1, Number.isFinite(n) ? Math.abs(n) : 1),
    i = [],
    a = e,
    o = Math.sign(t - e);
  for (; o !== 0 && Math.abs(t - a) >= r && i.length < 64;) a += o * r, i.push(a);
  return {
    paradas: i,
    ultima: a
  }
}

function M(e, t, n) {
  let r = Math.max(0, e);
  return n <= 1e-6 ? 0 : t <= 1e-6 ? r / n : r * t / (1 - Math.exp(-t * n))
}
var N = {
    dust: 13219210,
    dustLight: 15129284,
    rock: 9075302,
    rockLight: 11573882
  },
  P = {
    gather: 90,
    rise: 70,
    fall: 200
  },
  F = {
    size: .6,
    alpha: .5
  },
  I = class {
    ctx;
    regla;
    caster;
    radio;
    shadow = new T;
    stream = new E;
    liftGust = new _;
    landGust = new _;
    ghosts;
    acc = {
      wind: 0,
      dust: 0
    };
    soltarOyente;
    time = 0;
    streamEndAt = -1;
    streamFrom = {
      x: 0,
      y: 0
    };
    streamTo = {
      x: 0,
      y: 0
    };
    lastGhostY = null;
    diveTopY = 0;
    shadowFade = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = t.radio, this.ghosts = new g(e, this.caster, {
        every: 1 / 0,
        life: k.silueta.vida,
        alpha: k.silueta.alfa,
        maxGhosts: k.silueta.max,
        tint: e => e % 2 ? w.sky : w.white,
        streak: w.sky,
        blend: `normal`
      }), e.fx.floor.addChild(this.shadow.mesh, this.liftGust.mesh, this.landGust.mesh), e.fx.behind.addChild(this.stream.mesh), this.soltarOyente = u(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre)
      })
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.t
    }
    get landed() {
      return this.regla.aterrizo
    }
    get origin() {
      return this.regla.origen
    }
    get landAt() {
      return this.regla.aterrizaEn
    }
    get takeoffAt() {
      return this.regla.despegoEn
    }
    get landedAt() {
      return this.regla.aterrizoEn
    }
    get hitSomeone() {
      return this.regla.pegoA
    }
    skyAltura() {
      return this.regla.skyAltura()
    }
    update(e) {
      if (this.phase !== `linger` && !this.caster.isAlive) return !0;
      this.time += e, this.ghosts.update(e, !1);
      let t = this.caster;
      switch (this.phase) {
        case `takeoff`: {
          let n = a(this.t, 0, D.takeoff);
          if (n < D.crouch) {
            let r = n / D.crouch;
            t.setSquash(1 + (D.squash.y - 1) * r, 1 + (D.squash.x - 1) * r), this.emitGather(e)
          } else {
            let r = 1 - (n - D.crouch) / (1 - D.crouch);
            t.setSquash(1 + (D.stretch.y - 1) * r, 1 + (D.stretch.x - 1) * r), t.reproject(), this.emitRise(e), this.dropGhosts(1)
          }
          break
        }
        case `hover`:
          this.emitShadowDust(e);
          break;
        case `dive`:
          t.reproject(), this.emitFall(e), this.dropGhosts(-1);
          break;
        case `land`: {
          let e = 1 - s(a(this.t, 0, D.land * .7));
          t.setSquash(1 + (D.squash.y - 1) * e, 1 + (D.squash.x - 1) * e);
          break
        }
      }
      this.phase !== `linger` && t.reproject();
      let n = this.draw(e);
      return this.phase === `linger` && !n
    }
    destroy() {
      this.soltarOyente(), this.ghosts.destroy(), this.shadow.destroy(), this.stream.destroy(), this.liftGust.destroy(), this.landGust.destroy()
    }
    alFase(e) {
      let t = this.caster;
      switch (e) {
        case `corta`:
          this.stream.hide();
          return;
        case `despega`:
          this.despegar();
          return;
        case `aterriza`:
          t.reproject();
          return;
        case `impacto`:
          this.aterrizar();
          return;
        case `fin`:
          t.isAlive && t.setSquash(1);
          return;
        case `hover`:
          t.setSquash(1), this.endStream();
          break;
        case `dive`:
          this.streamEndAt = -1, this.diveTopY = t.spriteScreenCenter.y
      }
      this.lastGhostY = null
    }
    draw(e) {
      let t = this.ctx.fx.camX,
        n = this.drawShadow(e, t);
      if (this.takeoffAt >= 0) {
        let e = (this.time - this.takeoffAt) / k.anilloDespegue;
        this.liftGust.draw(this.origin, {
          x: 1,
          z: 0
        }, this.radio * 1.1, t, e, this.time, .9), n ||= e < 1
      }
      if (this.landedAt >= 0) {
        let e = (this.time - this.landedAt) / k.onda;
        this.landGust.draw(this.landAt, {
          x: 1,
          z: 0
        }, this.radio * .92, t, e, this.time, this.hitSomeone ? 1 : .75), n ||= e < 1
      }
      return n ||= this.drawStream(), n || !this.ghosts.empty
    }
    drawShadow(e, t) {
      let n = this.caster,
        r = this.skyAltura(),
        i = this.landed ? 0 : c(n.altura / Math.max(1, r)),
        o = 1,
        s = 1;
      if (this.phase === `takeoff`) {
        let e = a(this.t, 0, D.takeoff);
        o = .3 * e, s = c(e * 2)
      } else this.phase === `hover` ? o = .35 + .45 * c(this.t / D.hover) : (this.landed || this.phase === `linger`) && (s = 0);
      if (this.shadowFade += (s - this.shadowFade) * Math.min(1, e * (s > this.shadowFade ? 14 : 22)), this.shadowFade < .01 && s === 0) return this.shadow.hide(), !1;
      let l = this.landed ? this.landAt : n.pos;
      return this.shadow.draw(l, this.radio, t, A(i, o), this.time, this.shadowFade), !0
    }
    drawStream() {
      let e = this.caster,
        n = e.depthScale,
        r = e.spriteScreenCenter,
        i = this.streamEndAt < 0 ? 0 : c((this.time - this.streamEndAt) / k.recoge),
        a = this.takeoffAt < 0 || this.phase === `linger` && this.streamEndAt < 0;
      if (i >= 1 || a && this.phase !== `dive`) return this.stream.hide(), !1;
      let o, l, u = k.medioAncho * n,
        d = 1;
      if (this.streamEndAt >= 0) o = this.streamFrom, l = this.streamTo, d = 1 - i, this.landed && (u *= 1.6);
      else if (this.phase === `dive`) o = {
        x: r.x,
        y: this.diveTopY - 60 * n
      }, l = r, u *= 1.6;
      else {
        let e = t(this.origin.x, this.origin.z, this.ctx.fx.camX);
        o = {
          x: e.sx,
          y: e.sy - 4 * n
        }, l = r
      }
      return this.stream.draw({
        tx: o.x,
        ty: o.y,
        hx: l.x,
        hy: l.y,
        half: u,
        nose: d,
        tail: s(i),
        time: this.time,
        alpha: 1
      }), !0
    }
    endStream() {
      let e = this.caster,
        n = e.depthScale,
        r = e.spriteScreenCenter;
      if (this.phase === `dive` || this.landed) this.streamFrom = {
        x: r.x,
        y: this.diveTopY - 60 * n
      }, this.streamTo = {
        x: r.x,
        y: e.feetScreenPoint.y - 6 * n
      };
      else {
        let e = t(this.origin.x, this.origin.z, this.ctx.fx.camX);
        this.streamFrom = {
          x: e.sx,
          y: e.sy - 4 * n
        }, this.streamTo = r
      }
      this.streamEndAt = this.regla.tiempo
    }
    dropGhosts(e) {
      let t = this.caster,
        n = t.spriteScreenCenter;
      this.lastGhostY === null && (this.lastGhostY = n.y);
      let {
        paradas: r,
        ultima: i
      } = j(this.lastGhostY, n.y, k.silueta.paso * t.depthScale);
      this.lastGhostY = i;
      for (let t of r) this.ghosts.dropAt(n.x, t, 0, e)
    }
    despegar() {
      let e = this.caster,
        t = e.feetScreenPoint,
        n = e.depthScale;
      x(this.ctx.fx, t.x, t.y, n, 16, 1, F), b(this.ctx.fx, t.x, t.y, n, 20, {
        r: this.radio * .3 * n,
        speed: 190 * n,
        life: .45,
        lifeJitter: .3,
        scaleTo: .55,
        alpha: .6,
        tint: N.dustLight
      }), this.ctx.fx.shake(3, .12)
    }
    aterrizar() {
      this.endStream(), this.caster.setSquash(D.squash.y, D.squash.x), this.ctx.fx.shake(this.hitSomeone ? 12 : 7, .34), this.emitImpact()
    }
    emitGather(e) {
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale;
      for (this.acc.wind += e * P.gather; this.acc.wind >= 1;) --this.acc.wind, y(this.ctx.fx, t.x, t.y, n)
    }
    emitRise(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (this.acc.wind += e * P.rise; this.acc.wind >= 1;) --this.acc.wind, C(this.ctx.fx, t.x, t.y, n, 1.4, F)
    }
    emitFall(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (this.acc.wind += e * P.fall; this.acc.wind >= 1;) --this.acc.wind, S(this.ctx.fx, t.x, t.y, n, 64, 1.3, F)
    }
    emitShadowDust(e) {
      let n = this.caster,
        r = n.depthScale,
        i = f();
      for (this.acc.dust += e * k.polvoSombra; this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() * Math.PI * 2,
          a = this.radio * (.62 + .18 * Math.random()),
          o = t(n.x + Math.cos(e) * a, n.z + Math.sin(e) * a, this.ctx.fx.camX),
          s = 34 * r;
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: o.sx,
          y: o.sy - 2 * r,
          vx: -Math.sin(e) * s,
          vy: Math.cos(e) * s * .45 - 8 * r,
          drag: 1.5,
          life: .5 + Math.random() * .25,
          scaleFrom: .14 * r,
          scaleTo: .32 * r,
          alphaFrom: .3,
          alphaTo: 0,
          tint: N.dustLight,
          rotation: Math.random() * 6.28,
          depthScale: r
        })
      }
    }
    emitImpact() {
      let e = this.caster,
        t = e.feetScreenPoint,
        n = e.depthScale,
        r = f(),
        i = this.radio * n;
      v(this.ctx.fx, t.x, t.y, n, this.hitSomeone ? k.rafagas + 6 : k.rafagas, (e, t) => M(i * .95 - 8 * n, t, e), F), b(this.ctx.fx, t.x, t.y, n, 22, {
        r: i * .22,
        speed: M(i * .55, 3, 1 / 0),
        drag: 3,
        life: .8,
        lifeJitter: .45,
        scaleTo: .48,
        alpha: .7,
        tint: N.dustLight
      }), this.ctx.fx.particles.burst(k.escombros, () => {
        let e = Math.random() * Math.PI * 2,
          a = .4 + Math.random() * .2,
          o = M(i * (.35 + .45 * Math.random()), 3, a);
        return {
          texture: r.rock,
          x: t.x,
          y: t.y - 3 * n,
          vx: Math.cos(e) * o,
          vy: Math.sin(e) * o * .42 - (150 + Math.random() * 110) * n,
          gravity: 900 * n,
          drag: 3,
          life: a,
          scaleFrom: (.22 + Math.random() * .2) * n,
          scaleTo: .12 * n,
          alphaFrom: 1,
          alphaTo: .4,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 18,
          tint: Math.random() < .5 ? N.rock : N.rockLight,
          depthScale: n
        }
      });
      let a = 2 * i * .8 * .45 / 128;
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y - 2 * n,
        life: .2,
        scaleFrom: a * .35,
        scaleTo: a,
        alphaFrom: this.hitSomeone ? .5 : .38,
        alphaTo: 0,
        tint: w.flash,
        blend: `add`,
        stretch: 1 / .45,
        depthScale: n
      })
    }
  };

function L(e, t, n, i, a) {
  let o = new O(e, t, n);
  return a?.(o), r(e).add(o), !0
}
var R = {
  ...n,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= n.speed * D.speedFactor * D.hover * .75
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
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
    wouldHit: e => m(e, `picado`, e.caster.pos, e.move.radio ?? 40)
  }
};
export {
  R as
  default
};
