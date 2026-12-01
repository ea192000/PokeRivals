import { Pi as e } from "./regiones-Cx0SmwiM.js";
import { ja as t } from "./regiones-Cx0SmwiM.js";
import { l as n, yt as r, n as i, o as a, vt as o, t as s, ht as c } from "./curvas-BnplgdOw.js";
import { t as l } from "./textures-B2S6_JIH.js";
import { u } from "./curvas-BnplgdOw.js";
import { m as d } from "./index-BQ8Az2p1.js";
import { t as f } from "./easing-DXhG7q08.js";
import { t as p } from "./afterimage-De0gTf-G.js";
import { n as m } from "./airBlade-BiO2JEXk.js";
import { a as h, i as g, n as _, o as v, r as y, s as b, t as x } from "./airKit-cFYV-W6Y.js";
import { n as S, t as C } from "./flyArt-Chyw-NAM.js";
var w = {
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
    speedFactor: 1.15
  },
  T = class {
    caster;
    move;
    radio;
    id = c();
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
      return w.altura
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
          this.t >= w.land && (this.finish(), this.fase = `linger`)
      }
      return this.fase === `linger`
    }
    destroy() {
      this.finish()
    }
    enElAire() {
      return this.aterrizo ? !1 : this.fase === `takeoff` && this.t >= w.cortable || this.fase === `hover` || this.fase === `dive`
    }
    updateTakeoff(e) {
      let t = this.caster;
      if (d(t, this.hitsAtStart, this.t - e, w.cortable)) {
        this.finish(), this.fase = `linger`, this.avisar(`corta`);
        return
      }
      let r = n(this.t, 0, w.takeoff);
      if (t.estado = this.t < w.cortable ? `suelo` : `aire`, r < w.crouch) t.altura = 0;
      else {
        this.despegoEn < 0 && this.despegar();
        let e = (r - w.crouch) / (1 - w.crouch);
        t.altura = this.skyAltura() * i(e)
      }
      r >= 1 && this.entrar(`hover`)
    }
    updateHover() {
      let e = this.caster;
      e.allowMoveWhileLocked = !0, e.speedFactor = w.speedFactor, e.altura = this.skyAltura(), !e.isWalking && e.currentAnim !== `Hover` && (e.play(`Hover`, !0) || e.play(e.walkAnim, !0)), (this.t >= w.hover || this.pedida) && this.entrar(`dive`)
    }
    updateDive() {
      let e = this.caster;
      e.allowMoveWhileLocked = !1;
      let t = n(this.t, 0, w.dive);
      e.altura = this.skyAltura() * (1 - i(t)), t >= 1 && (this.aterrizar(), this.entrar(`land`))
    }
    despegar() {
      this.despegoEn = this.tiempo, this.origen = this.caster.pos, this.avisar(`despega`)
    }
    aterrizar() {
      if (this.aterrizo) return;
      this.aterrizo = !0;
      let e = this.caster;
      e.altura = 0, e.estado = `suelo`, this.avisar(`aterriza`);
      let t = u(this.ctx, e, e.pos, this.radio, {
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
      r(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  },
  E = {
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

function D(e, t) {
  let n = f(e),
    r = f(t);
  return {
    nucleo: .34 + .3 * n,
    blando: .2 + .36 * n,
    oscuro: Math.min(.72, .62 - .2 * n + .1 * r),
    remolino: .25 + .75 * r
  }
}

function O(e, t, n) {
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

function k(e, t, n) {
  let r = Math.max(0, e);
  return n <= 1e-6 ? 0 : t <= 1e-6 ? r / n : r * t / (1 - Math.exp(-t * n))
}
var A = {
    dust: 13219210,
    dustLight: 15129284,
    rock: 9075302,
    rockLight: 11573882
  },
  j = {
    gather: 90,
    rise: 70,
    fall: 200
  },
  M = {
    size: .6,
    alpha: .5
  },
  N = class {
    ctx;
    regla;
    caster;
    radio;
    shadow = new S;
    stream = new C;
    liftGust = new m;
    landGust = new m;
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
      this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = t.radio, this.ghosts = new p(e, this.caster, {
        every: 1 / 0,
        life: E.silueta.vida,
        alpha: E.silueta.alfa,
        maxGhosts: E.silueta.max,
        tint: e => e % 2 ? x.sky : x.white,
        streak: x.sky,
        blend: `normal`
      }), e.fx.floor.addChild(this.shadow.mesh, this.liftGust.mesh, this.landGust.mesh), e.fx.behind.addChild(this.stream.mesh), this.soltarOyente = o(e).escuchar(e => {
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
          let r = n(this.t, 0, w.takeoff);
          if (r < w.crouch) {
            let n = r / w.crouch;
            t.setSquash(1 + (w.squash.y - 1) * n, 1 + (w.squash.x - 1) * n), this.emitGather(e)
          } else {
            let n = 1 - (r - w.crouch) / (1 - w.crouch);
            t.setSquash(1 + (w.stretch.y - 1) * n, 1 + (w.stretch.x - 1) * n), t.reproject(), this.emitRise(e), this.dropGhosts(1)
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
          let e = 1 - a(n(this.t, 0, w.land * .7));
          t.setSquash(1 + (w.squash.y - 1) * e, 1 + (w.squash.x - 1) * e);
          break
        }
      }
      this.phase !== `linger` && t.reproject();
      let r = this.draw(e);
      return this.phase === `linger` && !r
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
        let e = (this.time - this.takeoffAt) / E.anilloDespegue;
        this.liftGust.draw(this.origin, {
          x: 1,
          z: 0
        }, this.radio * 1.1, t, e, this.time, .9), n ||= e < 1
      }
      if (this.landedAt >= 0) {
        let e = (this.time - this.landedAt) / E.onda;
        this.landGust.draw(this.landAt, {
          x: 1,
          z: 0
        }, this.radio * .92, t, e, this.time, this.hitSomeone ? 1 : .75), n ||= e < 1
      }
      return n ||= this.drawStream(), n || !this.ghosts.empty
    }
    drawShadow(e, t) {
      let r = this.caster,
        i = this.skyAltura(),
        a = this.landed ? 0 : s(r.altura / Math.max(1, i)),
        o = 1,
        c = 1;
      if (this.phase === `takeoff`) {
        let e = n(this.t, 0, w.takeoff);
        o = .3 * e, c = s(e * 2)
      } else this.phase === `hover` ? o = .35 + .45 * s(this.t / w.hover) : (this.landed || this.phase === `linger`) && (c = 0);
      if (this.shadowFade += (c - this.shadowFade) * Math.min(1, e * (c > this.shadowFade ? 14 : 22)), this.shadowFade < .01 && c === 0) return this.shadow.hide(), !1;
      let l = this.landed ? this.landAt : r.pos;
      return this.shadow.draw(l, this.radio, t, D(a, o), this.time, this.shadowFade), !0
    }
    drawStream() {
      let e = this.caster,
        n = e.depthScale,
        r = e.spriteScreenCenter,
        i = this.streamEndAt < 0 ? 0 : s((this.time - this.streamEndAt) / E.recoge),
        o = this.takeoffAt < 0 || this.phase === `linger` && this.streamEndAt < 0;
      if (i >= 1 || o && this.phase !== `dive`) return this.stream.hide(), !1;
      let c, l, u = E.medioAncho * n,
        d = 1;
      if (this.streamEndAt >= 0) c = this.streamFrom, l = this.streamTo, d = 1 - i, this.landed && (u *= 1.6);
      else if (this.phase === `dive`) c = {
        x: r.x,
        y: this.diveTopY - 60 * n
      }, l = r, u *= 1.6;
      else {
        let e = t(this.origin.x, this.origin.z, this.ctx.fx.camX);
        c = {
          x: e.sx,
          y: e.sy - 4 * n
        }, l = r
      }
      return this.stream.draw({
        tx: c.x,
        ty: c.y,
        hx: l.x,
        hy: l.y,
        half: u,
        nose: d,
        tail: a(i),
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
      } = O(this.lastGhostY, n.y, E.silueta.paso * t.depthScale);
      this.lastGhostY = i;
      for (let t of r) this.ghosts.dropAt(n.x, t, 0, e)
    }
    despegar() {
      let e = this.caster,
        t = e.feetScreenPoint,
        n = e.depthScale;
      v(this.ctx.fx, t.x, t.y, n, 16, 1, M), _(this.ctx.fx, t.x, t.y, n, 20, {
        r: this.radio * .3 * n,
        speed: 190 * n,
        life: .45,
        lifeJitter: .3,
        scaleTo: .55,
        alpha: .6,
        tint: A.dustLight
      }), this.ctx.fx.shake(3, .12)
    }
    aterrizar() {
      this.endStream(), this.caster.setSquash(w.squash.y, w.squash.x), this.ctx.fx.shake(this.hitSomeone ? 12 : 7, .34), this.emitImpact()
    }
    emitGather(e) {
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale;
      for (this.acc.wind += e * j.gather; this.acc.wind >= 1;) --this.acc.wind, g(this.ctx.fx, t.x, t.y, n)
    }
    emitRise(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (this.acc.wind += e * j.rise; this.acc.wind >= 1;) --this.acc.wind, b(this.ctx.fx, t.x, t.y, n, 1.4, M)
    }
    emitFall(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (this.acc.wind += e * j.fall; this.acc.wind >= 1;) --this.acc.wind, y(this.ctx.fx, t.x, t.y, n, 64, 1.3, M)
    }
    emitShadowDust(e) {
      let n = this.caster,
        r = n.depthScale,
        i = l();
      for (this.acc.dust += e * E.polvoSombra; this.acc.dust >= 1;) {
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
          tint: A.dustLight,
          rotation: Math.random() * 6.28,
          depthScale: r
        })
      }
    }
    emitImpact() {
      let e = this.caster,
        t = e.feetScreenPoint,
        n = e.depthScale,
        r = l(),
        i = this.radio * n;
      h(this.ctx.fx, t.x, t.y, n, this.hitSomeone ? E.rafagas + 6 : E.rafagas, (e, t) => k(i * .95 - 8 * n, t, e), M), _(this.ctx.fx, t.x, t.y, n, 22, {
        r: i * .22,
        speed: k(i * .55, 3, 1 / 0),
        drag: 3,
        life: .8,
        lifeJitter: .45,
        scaleTo: .48,
        alpha: .7,
        tint: A.dustLight
      }), this.ctx.fx.particles.burst(E.escombros, () => {
        let e = Math.random() * Math.PI * 2,
          a = .4 + Math.random() * .2,
          o = k(i * (.35 + .45 * Math.random()), 3, a);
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
          tint: Math.random() < .5 ? A.rock : A.rockLight,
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
        tint: x.flash,
        blend: `add`,
        stretch: 1 / .45,
        depthScale: n
      })
    }
  };
export {
  T as i, E as n, w as r, N as t
};