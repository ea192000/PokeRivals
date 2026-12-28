import {
  $a as e,
  Di as t,
  Si as n,
  Ti as r,
  Xi as i,
  ja as a,
  jo as o,
  wi as s
} from "/js/rules/regions.js";
import {
  $ as c,
  gt as l,
  ht as u,
  l as d,
  o as f,
  t as p,
  v as m,
  vt as h,
  yt as g
} from "/js/game/curves.js";
import {
  s as _
} from "/js/engine/filter.js";
import {
  t as y
} from "/js/game/textures.js";
import {
  n as b
} from "/js/engine/canvas-renderer.js";
import {
  a as x,
  l as S
} from "/js/game/indicator-shapes.js";
import {
  it as C
} from "/js/rules/rules.js";
import {
  t as w
} from "/js/game/pixels.js";
import {
  n as T,
  r as E,
  t as D
} from "/js/effects/launch-flight.js";
import {
  n as O,
  t as k
} from "/js/effects/dragon-tail-art.js";
import {
  fanScale
} from "/js/effects/range.js";

// The table of the tail with this attacker's length (fanScale); radio is the whole reach
function sized(actor, move) {
  let k = fanScale(actor, move),
    size = {
      ...n,
      alcance: n.alcance * k,
      alcanceExtra: n.alcanceExtra * k,
      quemarropa: n.quemarropa * k
    };
  return size.radio = t(size), size
}
var A = {
  atras: .95,
  pasada: .15,
  anchoArco: 15,
  anchoBase: 13,
  anchoPunta: 7,
  latigo: .55,
  alturaCola: .55,
  estela: .42,
  rastro: .24,
  anchoRastro: 11
};

function j(e) {
  return Math.atan2(e.z, e.x)
}

function M(e, t, n) {
  let r = j(e);
  return {
    inicio: r - t * (n / 2 + A.atras),
    fin: r + t * (n / 2 + A.pasada)
  }
}

function N(e, t, n) {
  return e + (t - e) * Math.max(0, Math.min(1, n))
}

function P(e, t, n, r, i) {
  let a = [];
  for (let o = 0; o < i; o++) {
    let s = n + (r - n) * (i > 1 ? o / (i - 1) : 0);
    a.push({
      x: e.x + Math.cos(s) * t,
      z: e.z + Math.sin(s) * t
    })
  }
  return a
}

function F(e) {
  return .18 + .82 * (1 - Math.max(0, Math.min(1, e))) ** .75
}

function I(e, t, n, r, i) {
  let a = [];
  for (let o = 0; o < i; o++) {
    let s = i > 1 ? o / (i - 1) : 0,
      c = 1 - s,
      l = n + r * A.latigo * s ** 1.4,
      u = t * (.12 + .88 * c);
    a.push({
      x: e.x + Math.cos(l) * u,
      z: e.z + Math.sin(l) * u
    })
  }
  return a
}

function L(e) {
  let t = Math.max(0, Math.min(1, e)),
    {
      anchoBase: n,
      anchoPunta: r
    } = A,
    i = .35 * Math.exp(-((t - .1) * (t - .1)) / .004);
  return r + (n - r) * t ** .8 + r * i
}

function R(e, t, n, r, i) {
  let a = j(t);
  return [e, ...P(e, n, a - r / 2, a + r / 2, i)]
}
var z = {
    body: 12100863,
    violet: 9392895,
    deep: 2756462,
    cyan: 4061915,
    magenta: 16731596,
    hot: 15789311,
    floorFill: 6960616,
    floorEdge: 16739032
  },
  B = [z.cyan, z.magenta, z.violet],
  V = 44,
  H = 22,
  U = 16,
  W = class {
    ctx;
    regla;
    caster;
    centro;
    dir;
    giroSign;
    inicio;
    fin;
    radio;
    floor = new b;
    arco = new k(V, {
      escamas: 26,
      cola: 1,
      cabeza: 1
    });
    cola = new k(H, {
      escamas: 9,
      cola: .35,
      cabeza: 1
    });
    glow = new _(y().glow);
    core = new _(y().glow);
    revoleos = [];
    xs = new Float32Array(V);
    ys = new Float32Array(V);
    hs = new Float32Array(V);
    soltarOyente;
    time = 0;
    despues = 0;
    k = 0;
    abortVisto = !1;
    destenido = !1;
    hayGolpe = !1;
    particleAcc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.radio = t.medida.radio;
      let r = t.caster;
      // Sweeps the same way as the other tails (iron-tail.js spin) and the sprite's swing
      this.caster = r, this.centro = t.centro, this.dir = t.dir, this.giroSign = this.dir.x >= 0 ? -1 : 1;
      let i = M(this.dir, this.giroSign, n.arco);
      this.inicio = i.inicio, this.fin = i.fin, r.flashTint(z.body, n.carga + n.giro);
      for (let e of [this.glow, this.core]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.glow.tint = z.violet, this.core.tint = z.cyan, e.fx.floor.addChild(this.floor), e.fx.world.addChild(this.arco.mesh, this.cola.mesh, this.glow, this.core), this.soltarOyente = h(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a)
      })
    }
    update(e) {
      let t = this.regla;
      if (this.time += e, this.floor.clear(), t.abortada && !this.abortVisto) this.abort();
      else switch (t.fase) {
        case `carga`:
          this.updateCarga(e);
          break;
        case `giro`:
          this.updateGiro(e);
          break;
        case `recupera`:
        case `fin`:
          t.abortada || (this.k = 1), this.despues += e
      }
      for (t.suelto && !this.destenido && this.destenir(), (t.fase === `recupera` || t.fase === `fin`) && this.drawEstela(); this.revoleos.length < t.vuelos.length;) this.startRevoleo(t.vuelos[this.revoleos.length]);
      for (let t of this.revoleos) this.updateRevoleo(t, e);
      return t.fase === `fin` && this.despues >= A.estela && this.revoleos.every(e => e.hecho) && t.vuelos.every(e => e.hecho)
    }
    destroy() {
      this.soltarOyente(), this.destenir();
      for (let e of this.revoleos) this.endRevoleo(e);
      for (let e of this.revoleos) e.rastro.destroy();
      this.arco.destroy(), this.cola.destroy(), this.floor.destroy(), this.glow.destroy(), this.core.destroy()
    }
    alFase(e, t) {
      e === `giro` || e === `aire` ? this.ctx.fx.shake(2, .1) : e === `golpe` && t ? (this.impactBurst(t), this.hayGolpe || (this.hayGolpe = !0, this.ctx.fx.shake(9, .26), this.ctx.fx.flash(11832575, .16, .12))) : e === `cae` && t && this.land(t)
    }
    destenir() {
      this.destenido || (this.destenido = !0, this.caster.isAlive && !this.caster.isRetired && this.caster.flashTint(0, 0))
    }
    updateCarga(e) {
      let t = this.caster,
        r = d(this.regla.t, 0, n.carga);
      this.drawFloor(.08 + .16 * r + .05 * Math.sin(this.time * 22) * r, .35 + .45 * r);
      let i = this.tailPoint(),
        a = t.depthScale,
        o = 1 + .12 * Math.sin(this.time * 30);
      this.showGlow(i, a * (.12 + .2 * f(r)) * o, .45 + .4 * r), this.emitCharge(e, i, a, r)
    }
    updateGiro(e) {
      let t = d(this.regla.t, 0, n.giro);
      this.k = f(t);
      let r = N(this.inicio, this.fin, this.k),
        i = this.regla.golpeo ? 1 - p((t - n.golpeEn) / (1 - n.golpeEn)) : .4 + .6 * t;
      this.drawFloor(.12 + .2 * i, .5 + .5 * i), this.drawArco(r, 1), this.drawCola(r, 1), this.glow.visible = !1, this.core.visible = !1, this.emitSwing(e, r)
    }
    abort() {
      if (this.abortVisto = !0, this.glow.visible = !1, this.core.visible = !1, this.regla.cortada && this.caster.isAlive) {
        let e = this.tailPoint(),
          t = this.caster.depthScale,
          n = O();
        this.ctx.fx.particles.burst(10, r => {
          let i = Math.random() * Math.PI * 2,
            a = (40 + Math.random() * 70) * t;
          return {
            texture: n,
            x: e.x,
            y: e.y,
            vx: Math.cos(i) * a,
            vy: Math.sin(i) * a - 30 * t,
            gravity: 160 * t,
            drag: 2,
            life: .35,
            scaleFrom: .22 * t,
            scaleTo: .05 * t,
            alphaFrom: .9,
            alphaTo: 0,
            tint: B[r % 3],
            blend: `add`,
            rotation: Math.random() * 6,
            rotationSpeed: 6
          }
        })
      }
      this.despues = A.estela
    }
    startRevoleo(e) {
      let t = new k(U, {
        escamas: 7,
        cola: 1,
        cabeza: .6
      });
      this.ctx.fx.behind.addChild(t.mesh), this.revoleos.push({
        vuelo: e,
        actor: e.actor,
        historia: [],
        rastro: t,
        rastroFade: 1,
        hecho: !1
      })
    }
    updateRevoleo(e, t) {
      if (e.hecho) {
        e.rastro.hide();
        return
      }
      let n = e.actor,
        r = e.vuelo;
      r.hecho && (n.isRetired || !n.isAlive) ? this.endRevoleo(e) : (E(r), r.enElAire ? (e.historia.push({
        x: n.x,
        z: n.z,
        alt: n.altura,
        t: r.tiempo
      }), this.emitFlight(t, n)) : (e.rastroFade = Math.max(0, e.rastroFade - t / .25), r.hecho && this.endRevoleo(e)), this.drawRastro(e))
    }
    land(e) {
      let t = this.regla.vuelos.find(t => t.actor === e)?.l;
      D(this.ctx, e, t?.contraPared ?? !1);
      let n = e.depthScale,
        r = {
          x: e.container.x,
          y: e.container.y
        },
        i = y();
      this.ctx.fx.particles.spawn({
        texture: i.ring,
        x: r.x,
        y: r.y,
        life: .28,
        scaleFrom: .2 * n,
        scaleTo: 1 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: z.violet,
        blend: `add`,
        stretch: 1.8
      }), t?.contraPared && this.wallBurst(e)
    }
    endRevoleo(e) {
      e.hecho || (e.hecho = !0, e.rastro.hide(), T(e.actor))
    }
    drawFloor(e, t) {
      let r = this.ctx.fx.camX,
        i = [];
      for (let e of R(this.centro, this.dir, this.radio, n.arco, 28)) {
        let t = a(e.x, e.z, r);
        i.push(t.sx, t.sy)
      }
      this.floor.poly(i, !0).fill({
        color: z.floorFill,
        alpha: p(e)
      }), this.floor.poly(i, !0).stroke({
        width: 1.6,
        color: z.floorEdge,
        alpha: p(t) * .8,
        join: `round`
      })
    }
    alturaCola() {
      let e = this.caster,
        t = e.depthScale / (e.sizeFactor || 1) || 1;
      return Math.max(4, (e.container.y - e.bodyScreenPoint.y) / t * A.alturaCola)
    }
    toScreen(e, t, n) {
      let r = this.ctx.fx.camX,
        i = e.length;
      for (let o = 0; o < i; o++) {
        let s = e[o],
          c = a(s.x, s.z, r);
        this.xs[o] = c.sx, this.ys[o] = c.sy - n * c.scale, this.hs[o] = t(i > 1 ? o / (i - 1) : 0) * c.scale
      }
    }
    drawArco(e, t) {
      let n = A.anchoArco,
        r = P(this.centro, this.radio - n * .5, e, this.inicio, V);
      this.toScreen(r, e => n * F(e), this.alturaCola()), this.arco.draw(this.xs, this.ys, this.hs, this.time, t)
    }
    drawCola(e, t) {
      let n = I(this.centro, this.radio - A.anchoPunta * .5, e, this.giroSign, H);
      this.toScreen(n, L, this.alturaCola()), this.cola.draw(this.xs, this.ys, this.hs, this.time, t)
    }
    drawEstela() {
      let e = p(this.despues / A.estela),
        t = N(this.inicio, this.fin, this.k);
      (this.regla.golpeo || this.k > 0) && this.drawArco(t, (1 - e) * (1 - e));
      let n = 1 - p(this.despues / .12);
      n > 0 && this.k > 0 ? this.drawCola(t, n) : this.cola.hide()
    }
    drawRastro(e) {
      let t = e.historia;
      if (t.length < 2 || e.rastroFade <= 0) {
        e.rastro.hide();
        return
      }
      let n = this.ctx.fx.camX,
        r = t[t.length - 1]?.t ?? 0,
        i = e.actor,
        o = i.depthScale / (i.sizeFactor || 1) || 1,
        s = i.container.y - i.bodyScreenPoint.y - i.altura * i.depthScale;
      for (let e = 0; e < U; e++) {
        let c = e / 15,
          l = this.historyAt(t, r - c * A.rastro),
          u = a(l.x, l.z, n);
        this.xs[e] = u.sx, this.ys[e] = u.sy - (s + l.alt * i.depthScale) * (u.scale / o), this.hs[e] = A.anchoRastro * u.scale * (.25 + .75 * (1 - c) ** .6)
      }
      e.rastro.draw(this.xs, this.ys, this.hs, this.time, e.rastroFade)
    }
    historyAt(e, t) {
      let n = e[0];
      if (t <= n.t) return n;
      for (let n = e.length - 1; n > 0; n--) {
        let r = e[n],
          i = e[n - 1];
        if (t >= i.t) {
          let e = (t - i.t) / Math.max(1e-6, r.t - i.t);
          return {
            x: i.x + (r.x - i.x) * e,
            z: i.z + (r.z - i.z) * e,
            alt: i.alt + (r.alt - i.alt) * e
          }
        }
      }
      return n
    }
    showGlow(e, t, n) {
      this.glow.visible = !0, this.core.visible = !0, this.glow.position.set(e.x, e.y), this.core.position.set(e.x, e.y), this.glow.scale.set(t * 1.6), this.core.scale.set(t * .5), this.glow.alpha = n * .7, this.core.alpha = n
    }
    tailPoint() {
      let e = this.caster,
        t = e.bodyScreenPoint,
        n = this.dir.x >= 0 ? -1 : 1,
        r = w(e.currentTexture, n),
        i = e.renderScale;
      return r ? {
        x: t.x + r.dx * i.x,
        y: t.y + r.dy * i.y
      } : {
        x: t.x + n * 16 * i.x,
        y: t.y
      }
    }
    emitCharge(e, t, n, r) {
      let i = y(),
        a = O();
      for (this.particleAcc += e * (40 + 50 * r); this.particleAcc >= 1;) {
        --this.particleAcc;
        let e = Math.random() * Math.PI * 2,
          r = (26 + Math.random() * 22) * n,
          o = .22 + Math.random() * .1,
          s = -Math.cos(e) * r / o - Math.sin(e) * 60 * n,
          c = -Math.sin(e) * r * .7 / o + Math.cos(e) * 42 * n,
          l = Math.random() < .35;
        this.ctx.fx.particles.spawn({
          texture: l ? a : i.spark,
          x: t.x + Math.cos(e) * r,
          y: t.y + Math.sin(e) * r * .7,
          vx: s,
          vy: c,
          life: o,
          scaleFrom: (l ? .16 : .2) * n,
          scaleTo: .04 * n,
          alphaFrom: .25,
          alphaTo: 1,
          tint: B[Math.floor(Math.random() * 3)],
          blend: `add`,
          rotation: Math.random() * 6,
          rotationSpeed: l ? 5 : 0
        })
      }
    }
    emitSwing(e, t) {
      let n = O(),
        r = y(),
        i = this.ctx.fx.camX,
        o = this.alturaCola(),
        s = {
          x: this.centro.x + Math.cos(t) * this.radio,
          z: this.centro.z + Math.sin(t) * this.radio
        },
        c = a(s.x, s.z, i),
        l = c.scale,
        u = -Math.sin(t) * this.giroSign,
        d = Math.cos(t) * this.giroSign;
      for (this.particleAcc += e * 120; this.particleAcc >= 1;) {
        --this.particleAcc;
        let e = (80 + Math.random() * 160) * l,
          t = Math.random() < .5;
        this.ctx.fx.particles.spawn({
          texture: t ? n : r.streak,
          x: c.sx + (Math.random() - .5) * 10 * l,
          y: c.sy - o * l + (Math.random() - .5) * 8 * l,
          vx: u * e + (Math.random() - .5) * 60 * l,
          vy: -d * e * .6 - 30 * l,
          gravity: t ? 220 * l : 0,
          drag: 2.2,
          life: .3 + Math.random() * .2,
          scaleFrom: (t ? .24 : .22) * l,
          scaleTo: .05 * l,
          alphaFrom: 1,
          alphaTo: 0,
          tint: B[Math.floor(Math.random() * 3)],
          blend: `add`,
          rotation: Math.random() * 6,
          rotationSpeed: t ? 9 : 0,
          faceVelocity: !t,
          stretch: t ? 1 : 2.2
        })
      }
    }
    impactBurst(e) {
      let t = y(),
        n = O(),
        r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.ctx.fx.particles;
      a.spawn({
        texture: t.glow,
        x: r.x,
        y: r.y,
        life: .3,
        scaleFrom: .5 * i,
        scaleTo: 2.1 * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: z.violet,
        blend: `add`
      }), a.spawn({
        texture: t.glow,
        x: r.x,
        y: r.y,
        life: .16,
        scaleFrom: .3 * i,
        scaleTo: .9 * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: z.hot,
        blend: `add`
      }), a.spawn({
        texture: t.ring,
        x: r.x,
        y: r.y,
        life: .26,
        scaleFrom: .2 * i,
        scaleTo: 1.7 * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: z.magenta,
        blend: `add`
      }), a.spawn({
        texture: t.ring,
        x: r.x,
        y: r.y,
        life: .34,
        scaleFrom: .1 * i,
        scaleTo: 1.15 * i,
        alphaFrom: .9,
        alphaTo: 0,
        tint: z.cyan,
        blend: `add`
      }), a.burst(22, e => {
        let n = Math.random() * Math.PI * 2,
          a = (180 + Math.random() * 260) * i;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(n) * a,
          vy: Math.sin(n) * a * .75,
          drag: 3.2,
          life: .22 + Math.random() * .14,
          scaleFrom: .32 * i,
          scaleTo: .08 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 2 == 0 ? z.cyan : z.magenta,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6
        }
      }), a.burst(16, e => {
        let t = Math.random() * Math.PI * 2,
          a = (90 + Math.random() * 180) * i;
        return {
          texture: n,
          x: r.x,
          y: r.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a - 70 * i,
          gravity: 380 * i,
          drag: 1.4,
          life: .45 + Math.random() * .25,
          scaleFrom: .3 * i,
          scaleTo: .08 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: B[e % 3],
          blend: `add`,
          rotation: Math.random() * 6,
          rotationSpeed: 10
        }
      })
    }
    emitFlight(e, t) {
      let n = t.bodyScreenPoint,
        r = t.depthScale,
        i = O(),
        a = Math.max(1, Math.round(e * 70));
      for (let e = 0; e < a; e++) this.ctx.fx.particles.spawn({
        texture: i,
        x: n.x + (Math.random() - .5) * 16 * r,
        y: n.y + (Math.random() - .5) * 16 * r,
        vx: (Math.random() - .5) * 50 * r,
        vy: (Math.random() - .5) * 50 * r - 20 * r,
        drag: 2,
        life: .35 + Math.random() * .15,
        scaleFrom: .2 * r,
        scaleTo: .04 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: B[Math.floor(Math.random() * 3)],
        blend: `add`,
        rotation: Math.random() * 6,
        rotationSpeed: 8
      })
    }
    wallBurst(e) {
      let t = y(),
        n = e.bodyScreenPoint,
        r = e.depthScale,
        i = this.regla.vuelos.find(t => t.actor === e)?.l.dir ?? {
          x: 1,
          z: 0
        },
        a = n.x + i.x * 10 * r,
        o = n.y - i.z * 6 * r;
      this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: a,
        y: o,
        life: .3,
        scaleFrom: .3 * r,
        scaleTo: 2 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: z.magenta,
        blend: `add`
      }), this.ctx.fx.particles.burst(18, e => {
        let n = Math.atan2(i.z, -i.x) + (Math.random() - .5) * 2.4,
          s = (160 + Math.random() * 200) * r;
        return {
          texture: t.streak,
          x: a,
          y: o,
          vx: Math.cos(n) * s,
          vy: -Math.sin(n) * s * .7,
          drag: 3,
          life: .24 + Math.random() * .12,
          scaleFrom: .3 * r,
          scaleTo: .06 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 2 == 0 ? z.cyan : z.magenta,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4
        }
      })
    }
  },
  G = class {
    caster;
    move;
    id = u();
    centro;
    dir;
    fase = `carga`;
    t = 0;
    golpeo = !1;
    abortada = !1;
    cortada = !1;
    suelto = !1;
    vuelos = [];
    ctx;
    hitsAlEmpezar;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.medida = sized(t, n), this.centro = t.pos, this.dir = i(t.direction), this.hitsAlEmpezar = t.hitsTaken, t.lockControl(!0), t.playOnce(`Charge`, `Idle`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          this.updateCarga();
          break;
        case `giro`:
          this.updateGiro();
          break;
        case `recupera`:
          this.t >= n.recupera && (this.release(), this.fase = `fin`)
      }
      for (let t of this.vuelos) t.update(e);
      return this.fase === `fin` && this.vuelos.every(e => e.hecho)
    }
    destroy() {
      this.release();
      for (let e of this.vuelos) e.terminar()
    }
    updateCarga() {
      let e = this.caster;
      if (!e.isAlive) return this.abort();
      if (e.hitsTaken > this.hitsAlEmpezar) return this.abort(!0);
      d(this.t, 0, n.carga) >= 1 && (this.fase = `giro`, this.t = 0, e.playOnce(`Swing`, `Attack`), this.emitirFase(`giro`))
    }
    updateGiro() {
      if (!this.caster.isAlive) return this.abort();
      let e = d(this.t, 0, n.giro);
      !this.golpeo && e >= n.golpeEn && (this.golpeo = !0, this.strike()), e >= 1 && (this.fase = `recupera`, this.t = 0)
    }
    abort(e = !1) {
      this.abortada = !0, this.cortada = e, this.release(), this.fase = `fin`, e && this.emitirFase(`ahogo`)
    }
    release() {
      if (this.suelto) return;
      this.suelto = !0;
      let e = this.caster;
      e.isAlive && (e.lockControl(!1), (e.currentAnim === `Swing` || e.currentAnim === `Charge`) && e.play(`Idle`, !0))
    }
    strike() {
      let t = !1;
      for (let i of c(this.ctx, this.caster)) {
        if (!s(this.centro, this.dir, i.pos, this.medida)) continue;
        let a = i.canBeLaunched,
          o = m(this.ctx, this.caster, i, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: `melee`,
            knockback: a ? 0 : void 0,
            stun: a ? n.fueraDeJuego : void 0,
            lanza: a ? `despide` : void 0
          }, this.centro);
        if (!(!o || o.dano <= 0) && (t = !0, this.emitirFase(`golpe`, {
            a: i,
            dano: o.dano
          }), i.isAlive && a)) {
          let t = r(this.centro, i.pos, this.dir, e(this.ctx));
          this.vuelos.push(new C(i, t, n.alturaVuelo, (e, t) => this.emitirFase(`cae`, {
            a: e,
            en: t.destino
          })))
        }
      }
      t || this.emitirFase(`aire`)
    }
    emitirFase(e, t = {}) {
      g(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  };

function K(e, t, n, r, i) {
  t.faceTowardWorld(r);
  let a = new G(e, t, n);
  return i?.(a), l(e).add(a), !0
}
var q = {
  ...o,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: r
    }) => t <= sized(r, e).radio * .75
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new W(e, t))),
  indicator: {
    draw(e, {
      caster: r,
      cursor: i,
      move: a
    }) {
      e.ring(r.pos, x(r, i), sized(r, a).radio, {
        gap: 0,
        fill: .2,
        sector: n.arco / 2
      })
    },
    wouldHit(e) {
      let t = x(e.caster, e.cursor),
        a = sized(e.caster, e.move);
      return S(e, `melee`).some(r => s(e.caster.pos, t, r.pos, a))
    }
  }
};
export {
  q as
  default
};
