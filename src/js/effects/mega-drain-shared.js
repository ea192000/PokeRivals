import { azarConSemilla as u } from "/js/arenas/common/pixels.js";
import {
  Ui as e,
  uo as t
} from "/js/rules/regions.js";
import {
  $ as n,
  Nn as r,
  Pn as i,
  c as a,
  h as o,
  ht as s,
  l as c,
  o as l,
  t as d,
  v as f,
  vt as p,
  yt as m
} from "/js/game/curves.js";
import {
  l as h,
  s as g
} from "/js/engine/filter.js";
import {
  t as _
} from "/js/game/textures.js";
import {
  n as v
} from "/js/engine/canvas-renderer.js";
import {
  r as y
} from "/js/game/release.js";
import {
  n as b,
  r as x,
  t as S
} from "/js/game/floor-shapes.js";
import {
  n as C
} from "/js/game/visual-random.js";
import "/js/game/lightning-path.js";
import {
  n as w
} from "/js/game/paralysis.js";
import {
  t as T
} from "/js/engine/tinted-sprite.js";
import {
  a as E,
  i as D,
  n as O,
  o as k,
  r as A,
  t as j
} from "/js/effects/drain-art.js";

function M(t) {
  return t.isAlive && !t.isInvulnerable && e(`proyectil`, t.estado) > 0
}
var N = e => e.radio ?? 22;

function P(e, t, r, a) {
  return i(a, n(e, t).filter(M), N(r))
}
var F = class {
    caster;
    punto;
    target;
    move;
    id = s();
    fase = `carga`;
    t = 0;
    d = 0;
    dano = 0;
    ctx;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.punto = {
        ...r
      }, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(this.punto), t.playOnce(`Charge`, `Shoot`)
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.updateCarga();
        case `drenaje`:
          return this.updateDrenaje(e);
        case `falla`:
          return !0
      }
    }
    destroy() {
      this.unlock()
    }
    updateCarga() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? this.falla() : (this.caster.faceTowardWorld(this.punto), c(this.t, 0, r.carga) >= 1 && this.connect())
    }
    connect() {
      let e = P(this.ctx, this.caster, this.move, this.punto);
      if (!e) return this.falla();
      let t = e.x - this.caster.x,
        n = e.z - this.caster.z,
        i = Math.hypot(t, n) || 1,
        a = {
          x: e.x + t / i,
          z: e.z + n / i
        },
        o = f(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: r.empuje
        }, a);
      return !o || o.dano <= 0 ? this.falla() : (this.target = e, this.dano = o.dano, this.fase = `drenaje`, this.d = 0, this.emitirFase(`prende`, e, o.dano), !1)
    }
    updateDrenaje(e) {
      if (this.d += e, !this.released && this.d >= .1 && this.unlock(), this.d < r.viaje) return !1;
      let t = o(this.ctx, this.caster, this.dano, this.move.drenar ?? r.fraccion, this.target);
      return this.emitirFase(`absorbe`, void 0, t), !0
    }
    falla() {
      return this.fase = `falla`, this.unlock(), this.emitirFase(`falla`), !0
    }
    unlock() {
      this.released || (this.released = !0, y(this.caster))
    }
    emitirFase(e, t, n) {
      m(this.ctx, {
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
  },
  I = {
    leaf: 4181839,
    lime: 10354522,
    pale: 15400858,
    deep: 1937212,
    glow: 5695594,
    drained: 11128736,
    absorb: 14221256,
    sparks: [16777215, 15400858, 10354522]
  },
  L = {
    hebra: 15,
    motas: 46,
    hojas: 9,
    marcaDesde: 1.9,
    destello: .22,
    florece: .55,
    cruces: 12,
    resto: .6,
    falla: .45
  },
  R = class {
    ctx;
    regla;
    caster;
    target;
    radio;
    hebras = E(u(Math.floor(Math.random() * 1e9)));
    strands;
    node = new h;
    motesNode = new h;
    floor = new v;
    aura;
    gather;
    flash;
    bloom;
    bloomRing;
    motes = [];
    pool = [];
    tex;
    fin;
    soltarOyente;
    t = 0;
    d = 0;
    fallaT = 0;
    prendida = !1;
    fallando = !1;
    curada = !1;
    moteAcc = 0;
    leafAcc = 0;
    lastTarget;
    lastCaster;
    targetFeet;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = N(t.move), this.tex = O(), this.fin = D(this.hebras.length, r.viaje), this.lastCaster = w(this.caster), this.targetFeet = {
        ...t.punto
      }, this.lastTarget = this.puntoComoCuerpo();
      let n = _();
      this.strands = new j(this.hebras), this.aura = T(n.glow, I.glow), this.gather = T(n.glow, I.lime), this.flash = T(n.glow, I.pale), this.bloom = T(n.glow, I.lime), this.bloomRing = T(n.ring, I.pale);
      for (let e of [this.aura, this.flash, this.bloom, this.bloomRing]) e.visible = !1;
      e.fx.floor.addChild(this.floor), e.fx.behind.addChild(this.aura), this.node.addChild(this.gather, this.strands.mesh, this.motesNode, this.flash, this.bloom, this.bloomRing), e.fx.world.addChild(this.node), this.soltarOyente = p(e).escuchar(e => this.onFase(e))
    }
    update(e) {
      return this.caster.isRetired ? !0 : (this.t += e, this.track(), this.fallando ? (this.fallaT += e, this.updateFizzle()) : this.prendida ? this.updateDrain(e) : (this.updateCharge(), !1))
    }
    destroy() {
      this.soltarOyente(), this.strands.destroy(), this.node.destroy({
        children: !0
      }), this.aura.destroy(), this.floor.destroy();
      for (let e of this.pool) e.destroy()
    }
    onFase(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && (e.nombre === `prende` ? this.onPrende() : e.nombre === `absorbe` ? this.onAbsorbe(e.dano ?? 0) : e.nombre === `falla` && this.onFalla())
    }
    track() {
      this.target && !this.target.isRetired && (this.lastTarget = w(this.target), this.targetFeet = {
        ...this.target.pos
      }), this.caster.isAlive && (this.lastCaster = w(this.caster))
    }
    puntoComoCuerpo() {
      let e = x(this.regla.punto, this.ctx.fx.camX),
        n = t.bodyRadius * e.scale;
      return {
        x: e.x,
        y: e.y - n * .4,
        hw: n,
        hh: n * .5
      }
    }
    updateCharge() {
      let e = c(this.t, 0, r.carga),
        t = this.radio * a(L.marcaDesde, 1, l(e));
      this.drawMark(t, .35 + .65 * e, e);
      let n = this.lastCaster;
      this.gather.visible = !0, this.gather.position.set(n.x, n.y), this.gather.scale.set((n.hw + n.hh) / 64 * a(.9, 1.5, e)), this.gather.alpha = .18 + .32 * e, Math.random() < .8 && this.spawnGatherSpark(n)
    }
    onPrende() {
      let e = this.regla.target;
      e && (this.target = e, this.lastTarget = w(e), this.targetFeet = {
        ...e.pos
      }, this.prendida = !0, this.d = 0, e.flashTint(I.drained, .6), this.gather.visible = !1, this.burstFromTarget(), this.ctx.fx.shake(2, .1))
    }
    updateDrain(e) {
      this.d += e;
      let t = this.d,
        n = this.lastTarget,
        i = this.lastCaster,
        o = this.frame(this.caster.isAlive ? 1 : d(1 - (t - r.viaje) / .2));
      this.strands.draw(o);
      let s = 1 - c(t, .1, .5);
      this.floor.clear(), s > 0 && this.drawMark(this.radio * (1 + .15 * (1 - s)), s, 1);
      let u = c(t, 0, L.destello);
      this.flash.visible = u < 1, this.flash.position.set(n.x, n.y), this.flash.scale.set((n.hw + n.hh) / 64 * a(.9, 1.5, l(u))), this.flash.alpha = .6 * (1 - u);
      let f = Math.min(1, t / .08) * (1 - c(t, A.retrasoMax + A.cola, A.retrasoMax + A.cola + .35));
      return this.aura.visible = f > .01, this.aura.position.set(n.x, n.y), this.aura.scale.set((n.hw + n.hh) / 64 * (1.3 + .1 * Math.sin(t * 18))), this.aura.alpha = .3 * f, this.emitMotes(e, o), this.updateMotes(o), this.drawBloom(i), t >= this.fin + L.resto && this.motes.length === 0
    }
    frame(e) {
      let t = this.lastTarget,
        n = this.lastCaster;
      return {
        desde: {
          x: t.x,
          y: t.y
        },
        hasta: {
          x: n.x,
          y: n.y
        },
        cuerpo: {
          x: t.hw,
          y: t.hh
        },
        escalaDesde: !this.target || this.target.isRetired ? this.caster.depthScale : this.target.depthScale,
        escalaHasta: this.caster.depthScale,
        medio: L.hebra,
        t: this.d,
        time: this.t,
        viaje: r.viaje,
        alpha: e
      }
    }
    onAbsorbe(e) {
      if (this.curada = !0, !this.caster.isAlive) return;
      this.caster.flashTint(I.absorb, .3);
      let t = this.caster.depthScale,
        n = this.tex,
        r = this.lastCaster,
        i = e > 0 ? L.cruces : Math.round(L.cruces / 3);
      this.ctx.fx.particles.burst(i, () => ({
        texture: n.plus,
        x: r.x + (Math.random() - .5) * r.hw * 2.4,
        y: r.y + (Math.random() - .2) * r.hh * 1.6,
        vx: (Math.random() - .5) * 14 * t,
        vy: -(28 + Math.random() * 34) * t,
        drag: .6,
        depthScale: t,
        life: .75 + Math.random() * .45,
        scaleFrom: (.16 + Math.random() * .1) * t,
        scaleTo: .05 * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: C(I.sparks),
        blend: `add`
      }))
    }
    drawBloom(e) {
      let t = this.curada ? c(this.d, r.viaje, r.viaje + L.florece) : 0,
        n = this.curada && t < 1 && this.caster.isAlive;
      if (this.bloom.visible = n, this.bloomRing.visible = n, !n) return;
      let i = (e.hw + e.hh) / 64;
      this.bloom.position.set(e.x, e.y), this.bloom.scale.set(i * a(1.3, 2.4, l(t))), this.bloom.alpha = .5 * (1 - t) * (1 - t), this.bloomRing.position.set(e.x, e.y + e.hh * .3), this.bloomRing.scale.set(i * a(.8, 2.6, l(t)), i * a(.4, 1.3, l(t))), this.bloomRing.alpha = .7 * (1 - t)
    }
    emitMotes(e, t) {
      let n = A.retrasoMax + A.cola;
      if (!(this.d > n || !this.caster.isAlive)) {
        for (this.moteAcc += e * L.motas, this.leafAcc += e * L.hojas; this.moteAcc >= 1;) --this.moteAcc, this.addMote(!1, t);
        for (; this.leafAcc >= 1;) --this.leafAcc, this.addMote(!0, t)
      }
    }
    addMote(e, t) {
      let n = Math.floor(Math.random() * this.hebras.length),
        i = Math.max(this.d, k(n)),
        a = this.pool.pop() ?? new g;
      a.texture = e ? this.tex.leaf : _().spark, a.anchor.set(.5), a.blendMode = e ? `normal` : `add`, a.tint = C(e ? [I.leaf, I.lime, I.deep] : I.sparks), a.visible = !1, this.motesNode.addChild(a), this.motes.push({
        sprite: a,
        hebra: n,
        sale: i,
        viaje: r.viaje * (e ? 1.1 + Math.random() * .25 : .85 + Math.random() * .25),
        desde: {
          x: (Math.random() - .5) * 2 * t.cuerpo.x,
          y: (Math.random() - .5) * 2 * t.cuerpo.y
        },
        hoja: e,
        giro: (Math.random() - .5) * 12,
        escala: e ? .32 + Math.random() * .14 : .16 + Math.random() * .12
      })
    }
    updateMotes(e) {
      for (let t = this.motes.length - 1; t >= 0; t--) {
        let n = this.motes[t],
          r = (this.d - n.sale) / n.viaje;
        if (r >= 1 || !this.caster.isAlive) {
          r >= 1 && !n.hoja && Math.random() < .35 && this.sparkAt(e.hasta, this.caster.depthScale), this.recycle(t);
          continue
        }
        if (r < 0) continue;
        let i = this.strands.punto(e, n.hebra, r),
          o = 1 - l(Math.min(1, r / .28)),
          s = a(e.escalaDesde, e.escalaHasta, r);
        n.sprite.visible = !0, n.sprite.position.set(i.x + n.desde.x * o, i.y + n.desde.y * o), n.sprite.rotation = this.t * n.giro;
        let c = Math.min(1, r / .12) * (1 - Math.max(0, (r - .8) / .2) * .7);
        n.sprite.scale.set(n.escala * s * c), n.sprite.alpha = Math.min(1, r / .08) * (1 - Math.max(0, (r - .9) / .1))
      }
    }
    recycle(e) {
      let t = this.motes[e];
      t.sprite.visible = !1, this.motesNode.removeChild(t.sprite), this.pool.push(t.sprite);
      let n = this.motes.pop();
      e < this.motes.length && (this.motes[e] = n)
    }
    drawMark(e, t, n) {
      let r = this.floor,
        i = this.ctx.fx.camX,
        a = this.targetFeet;
      r.clear(), S(r, a, e, i, I.leaf, .12 * t + .1 * n * t), b(r, a, e + 2, i, {
        width: 6,
        color: I.glow,
        alpha: .22 * t
      }), b(r, a, e, i, {
        width: 2,
        color: I.pale,
        alpha: .9 * t
      }), b(r, a, e * .62, i, {
        width: 1.2,
        color: I.lime,
        alpha: .5 * t * n
      })
    }
    burstFromTarget() {
      let e = this.lastTarget,
        t = this.target?.depthScale ?? 1,
        n = _();
      this.ctx.fx.particles.burst(16, () => {
        let r = Math.random() * Math.PI * 2,
          i = (60 + Math.random() * 110) * t;
        return {
          texture: n.spark,
          x: e.x + Math.cos(r) * e.hw * .6,
          y: e.y + Math.sin(r) * e.hh * .6,
          depthScale: t,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .8,
          drag: 4,
          life: .25 + Math.random() * .15,
          scaleFrom: .2 * t,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: C(I.sparks),
          blend: `add`
        }
      })
    }
    spawnGatherSpark(e) {
      let t = _(),
        n = this.caster.depthScale,
        r = Math.random() * Math.PI * 2,
        i = (e.hw + e.hh) * (.9 + Math.random() * .4),
        a = .2 + Math.random() * .08;
      this.ctx.fx.particles.spawn({
        texture: t.spark,
        x: e.x + Math.cos(r) * i,
        y: e.y + Math.sin(r) * i * .8,
        depthScale: n,
        vx: -Math.cos(r) * i / a,
        vy: -Math.sin(r) * i * .8 / a,
        life: a,
        scaleFrom: .14 * n,
        scaleTo: .04 * n,
        alphaFrom: .9,
        alphaTo: .3,
        tint: C(I.sparks),
        blend: `add`
      })
    }
    sparkAt(e, t) {
      let n = _();
      this.ctx.fx.particles.spawn({
        texture: n.spark,
        x: e.x + (Math.random() - .5) * 10 * t,
        y: e.y + (Math.random() - .5) * 10 * t,
        depthScale: t,
        vx: (Math.random() - .5) * 30 * t,
        vy: -(20 + Math.random() * 40) * t,
        drag: 2,
        life: .35,
        scaleFrom: .14 * t,
        scaleTo: 0,
        alphaFrom: 1,
        alphaTo: 0,
        tint: C(I.sparks),
        blend: `add`
      })
    }
    onFalla() {
      this.fallando = !0, this.fallaT = 0, this.gather.visible = !1;
      let e = this.target ? this.lastTarget : this.puntoComoCuerpo(),
        t = !this.target || this.target.isRetired ? x(this.regla.punto, this.ctx.fx.camX).scale : this.target.depthScale,
        n = this.tex;
      this.ctx.fx.particles.burst(9, () => {
        let r = Math.random() * Math.PI * 2;
        return {
          texture: n.leaf,
          x: e.x + Math.cos(r) * e.hw * 1.3,
          y: e.y + e.hh * .9 + Math.sin(r) * 4 * t,
          depthScale: t,
          vx: Math.cos(r) * 40 * t,
          vy: -(30 + Math.random() * 30) * t,
          gravity: 160 * t,
          drag: 1.5,
          life: .5 + Math.random() * .2,
          scaleFrom: .3 * t,
          scaleTo: .2 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: C([I.leaf, I.deep]),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10
        }
      })
    }
    updateFizzle() {
      let e = c(this.fallaT, 0, L.falla);
      return this.drawMark(this.radio * a(1, 1.6, l(e)), (1 - e) * .7, 0), e >= 1
    }
  };
export {
  N as i, F as n, P as r, R as t
};
