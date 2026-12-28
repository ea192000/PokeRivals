import {
  Ui as e,
  Xi as t,
  ja as n,
  li as r
} from "/js/rules/regions.js";
import {
  $ as i,
  gt as a,
  l as o,
  o as s,
  t as c,
  v as l
} from "/js/game/curves.js";
import {
  s as u
} from "/js/engine/filter.js";
import {
  p as f,
  t as p
} from "/js/game/textures.js";
import {
  l as m
} from "/js/game/indicator-shapes.js";
import {
  n as h
} from "/js/game/visual-random.js";
import {
  n as g
} from "/js/effects/drain-art.js";
import {
  t as _
} from "/js/rules/rule-visual.js";
import {
  n as v
} from "/js/effects/grass-palette.js";
import {
  c as y,
  d as b,
  i as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O
} from "/js/effects/power-whip-shapes.js";
import {
  n as k,
  t as A
} from "/js/effects/power-whip-art.js";
import {
  t as j
} from "/js/rules/phase-rule.js";
import {
  fanScale
} from "/js/effects/range.js";

// The table of the whip with this attacker's length (fanScale)
function sized(actor, move) {
  let k = fanScale(actor, move);
  return {
    ...w,
    alcance: w.alcance * k,
    alcanceExtra: w.alcanceExtra * k,
    quemarropa: w.quemarropa * k
  }
}
var M = .07,
  N = class extends j {
    dir;
    centro;
    abortada = !1;
    hit = new Set;
    stopFor = 0;
    swingStarted = !1;
    cracked = !1;
    constructor(e, n, r, i) {
      super(e, n, r), this.medida = sized(n, r), this.dir = f(n.pos, i, t(n.direction)), this.centro = n.pos, n.faceTowardWorld(i), n.playOnce(`Charge`, `Swing`, `Attack`), n.lockControl(!0)
    }
    update(e) {
      let k = S(this.t) === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move && this.move.id) || 1 : 1;
      if (this.stopFor > 0 ? this.stopFor -= e : this.t += e * k, this.abortada) return !0;
      let t = S(this.t);
      return t === `carga` && this.cortadoEnElAviso ? (this.abortada = !0, this.liberar(), this.emitirFase(`ahogo`), !0) : (t !== `carga` && !this.swingStarted && this.startSwing(), t === `barrido` && this.checkHits(), t === `recupera` && !this.cracked && (this.cracked = !0, this.emitirFase(`restalla`)), t === `fin` && (this.liberar(), !0))
    }
    startSwing() {
      this.swingStarted = !0, this.caster.playOnce(`Swing`, `Strike`, `Attack`), this.emitirFase(`barrido`)
    }
    checkHits() {
      let t = this.t - w.carga;
      for (let n of i(this.ctx, this.caster)) {
        if (this.hit.has(n) || n.isInvulnerable || e(`melee`, n.estado) === 0 || !y(this.centro, this.dir, n.pos, t, this.medida)) continue;
        this.hit.add(n);
        let r = l(this.ctx, this.caster, n, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: w.empuje,
          stun: w.aturdimiento
        }, this.centro);
        r && (this.stopFor = M, this.emitirFase(`golpe`, {
          a: n,
          dano: r.dano
        }))
      }
    }
  },
  P = {
    parada: M,
    estelaRadio: .82,
    estelaAncho: 11,
    estelaAltura: 11,
    estelaSeApaga: .3,
    raspon: 1.4
  },
  F = 25,
  I = {
    windupLeaves: 22,
    windupMotes: 60,
    sweepLeaves: 50,
    sweepDust: 70
  },
  L = class extends _ {
    dir;
    centro;
    largo;
    vine = this.pieza(new A(D.puntos + 1, 0));
    trail = this.pieza(new A(F, 1));
    floor = this.pieza(new k);
    flare;
    acc = {
      windupLeaves: 0,
      windupMotes: 0,
      sweepLeaves: 0,
      sweepDust: 0
    };
    abortT = -1;
    endT = 0;
    constructor(e, t) {
      super(e, t), this.largo = b(t.medida), this.dir = t.dir, this.centro = t.centro, this.flare = this.pieza(new u(p().glow)), this.flare.anchor.set(.5), this.flare.tint = v.pale, this.flare.visible = !1, e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.trail.mesh, this.vine.mesh, this.flare)
    }
    alFase(e) {
      e.nombre === `barrido` ? this.ctx.fx.shake(2, .1) : e.nombre === `golpe` && e.a ? this.strike(e.a) : e.nombre === `restalla` && this.crack()
    }
    get t() {
      return this.regla.t
    }
    dibujar(e) {
      if (this.regla.abortada) return this.abortT < 0 && (this.abortT = this.time), this.updateAbort(e);
      let t = S(this.t);
      return t === `fin` && this.endT === 0 && (this.endT = this.time), this.draw(t, e), t === `fin` && this.time - this.endT >= P.raspon
    }
    strike(e) {
      this.ctx.fx.shake(7, .16), this.ctx.fx.flash(v.pale, .1, .1), this.burstOn(e)
    }
    crack() {
      let e = this.tipScreen(),
        t = p();
      this.ctx.fx.shake(3.5, .1), this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: e.x,
        y: e.y,
        life: .18,
        scaleFrom: .4 * e.scale,
        scaleTo: 1.1 * e.scale,
        alphaFrom: .85,
        alphaTo: 0,
        tint: v.pale,
        depthScale: e.scale
      }), this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: e.x,
        y: e.y,
        life: .24,
        scaleFrom: .15 * e.scale,
        scaleTo: 1 * e.scale,
        alphaFrom: .8,
        alphaTo: 0,
        tint: v.lime,
        stretch: 1.4,
        depthScale: e.scale
      }), this.ctx.fx.particles.burst(12, () => {
        let n = Math.random() * Math.PI * 2,
          r = (180 + Math.random() * 220) * e.scale;
        return {
          texture: t.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .7,
          drag: 6,
          life: .12 + Math.random() * .08,
          scaleFrom: .22 * e.scale,
          scaleTo: .05 * e.scale,
          alphaFrom: .95,
          alphaTo: 0,
          tint: h(v.sparks),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: e.scale
        }
      })
    }
    vinePoints() {
      return C(x(this.t, this.centro, this.dir, this.largo), this.ctx.fx.camX)
    }
    tipScreen() {
      let e = x(this.t, this.centro, this.dir, this.largo),
        t = e[e.length - 1] ?? {
          x: this.centro.x,
          z: this.centro.z,
          h: 10,
          s: 1
        },
        r = n(t.x, t.z, this.ctx.fx.camX);
      return {
        x: r.sx,
        y: r.sy - t.h * r.scale,
        scale: r.scale
      }
    }
    draw(e, t) {
      let n = this.ctx.fx.camX,
        r = w.arco / 2,
        i = this.t - w.carga,
        a = e === `carga` ? (.55 + .45 * Math.abs(Math.sin(this.time * 12))) * s(this.t / .12) : 0,
        o = e === `carga` ? -r - .2 : E(i),
        l = Math.max(0, i - w.barrido),
        u = e === `barrido` ? 1 : e === `carga` ? 0 : Math.max(0, 1 - l / P.estelaSeApaga),
        d = e === `carga` ? 0 : e === `barrido` ? 1 : Math.max(0, 1 - Math.max(0, this.time - this.swingTime() - .2) / P.raspon);
      this.floor.draw({
        center: this.centro,
        dir: this.dir,
        radius: this.largo,
        half: r,
        time: this.time,
        warn: a,
        sweep: o,
        light: u,
        swept: o,
        scuff: d
      }, n);
      let f = e === `recupera` || e === `fin` ? c(l / w.recupera) : 0,
        p = e === `fin` ? 0 : 1 - Math.max(0, (f - .55) / .45),
        m = e === `barrido` ? .6 + .4 * Math.sin(Math.PI * c(i / w.barrido)) : e === `carga` ? .15 * c(this.t / w.carga) : .3 * (1 - f),
        h = e === `recupera` ? Math.sin(Math.PI * c(f / D.restalloHasta)) : 0;
      if (this.vine.draw(this.vinePoints(), {
          time: this.time,
          alpha: p,
          aspect: this.largo / (D.grosorBase * 2),
          crack: h,
          hot: m,
          fade: Math.max(0, f - .5) * 1.6
        }), e !== `carga` && u > 0) {
        let t = this.largo * P.estelaRadio,
          a = -r - .1,
          o = e === `barrido` ? E(i - D.retraso * .6) : r + .05,
          s = C(T(this.centro, this.dir, t, a, Math.max(a + .05, o), P.estelaAltura, 24), n, () => P.estelaAncho);
        this.trail.draw(s, {
          time: this.time,
          alpha: 1,
          aspect: t * w.arco / P.estelaAncho,
          fade: 1 - u
        })
      } else this.trail.hide();
      this.drawFlare(e), e === `carga` && this.emitWindup(t), e === `barrido` && this.emitSweep(t)
    }
    swingTime() {
      return w.carga + w.barrido
    }
    drawFlare(e) {
      let t = e === `carga` || e === `barrido`;
      if (this.flare.visible = t, !t) return;
      let n = this.vinePoints(),
        r = n[1] ?? n[0];
      if (!r) return;
      let i = this.caster.depthScale;
      this.flare.position.set(r.x, r.y), this.flare.alpha = .35, this.flare.scale.set((.22 + .06 * Math.sin(this.time * 20)) * i)
    }
    emitWindup(e) {
      let t = p(),
        n = g().leaf,
        r = this.vinePoints(),
        i = this.caster.depthScale;
      for (this.acc.windupMotes += e * I.windupMotes; this.acc.windupMotes >= 1;) {
        --this.acc.windupMotes;
        let e = h(r);
        e && this.ctx.fx.particles.spawn({
          texture: t.disc,
          x: e.x + (Math.random() - .5) * e.hw * 2,
          y: e.y + (Math.random() - .5) * e.hw * 2,
          vx: (Math.random() - .5) * 30 * i,
          vy: -(20 + Math.random() * 30) * i,
          drag: 2,
          life: .3 + Math.random() * .2,
          scaleFrom: .03 * i,
          scaleTo: .01 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .6 ? v.lime : v.pale,
          depthScale: i
        })
      }
      for (this.acc.windupLeaves += e * I.windupLeaves; this.acc.windupLeaves >= 1;) {
        --this.acc.windupLeaves;
        let e = r[Math.floor(r.length * (.3 + Math.random() * .7))];
        e && this.ctx.fx.particles.spawn({
          texture: n,
          x: e.x,
          y: e.y,
          vx: (Math.random() - .5) * 60 * i,
          vy: -(10 + Math.random() * 30) * i,
          gravity: 50 * i,
          drag: 2,
          life: .5 + Math.random() * .3,
          scaleFrom: .2 * i,
          scaleTo: .12 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? v.leaf : v.lime,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: i
        })
      }
    }
    emitSweep(e) {
      let t = p(),
        r = g().leaf,
        i = this.vinePoints(),
        a = i[i.length - 1],
        o = i[i.length - 3];
      if (!a || !o) return;
      let s = this.caster.depthScale,
        c = (a.x - o.x) * 6,
        l = (a.y - o.y) * 6;
      for (this.acc.sweepLeaves += e * I.sweepLeaves; this.acc.sweepLeaves >= 1;) {
        --this.acc.sweepLeaves;
        let e = i[Math.floor(i.length * (.4 + Math.random() * .6))];
        e && this.ctx.fx.particles.spawn({
          texture: r,
          x: e.x,
          y: e.y,
          vx: c * .5 + (Math.random() - .5) * 80 * s,
          vy: l * .3 - (20 + Math.random() * 40) * s,
          gravity: 120 * s,
          drag: 2.2,
          life: .55 + Math.random() * .35,
          scaleFrom: (.18 + Math.random() * .1) * s,
          scaleTo: .1 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: [v.leaf, v.lime, v.deep][Math.floor(Math.random() * 3)],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: s
        })
      }
      let u = this.t - w.carga,
        d = E(u - D.retraso),
        f = Math.cos(d),
        m = Math.sin(d),
        h = {
          x: this.dir.x * f - this.dir.z * m,
          z: this.dir.x * m + this.dir.z * f
        },
        _ = n(this.centro.x + h.x * this.largo * .9, this.centro.z + h.z * this.largo * .9, this.ctx.fx.camX);
      for (this.acc.sweepDust += e * I.sweepDust; this.acc.sweepDust >= 1;) --this.acc.sweepDust, this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: _.sx + (Math.random() - .5) * 16 * _.scale,
        y: _.sy - 2 * _.scale,
        vx: c * .15,
        vy: -(16 + Math.random() * 24) * _.scale,
        drag: 1.8,
        life: .5 + Math.random() * .35,
        scaleFrom: .12 * _.scale,
        scaleTo: .42 * _.scale,
        alphaFrom: .3,
        alphaTo: 0,
        tint: 13482908,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: _.scale
      })
    }
    burstOn(e) {
      let t = p(),
        n = g().leaf,
        r = e.depthScale,
        i = e.bodyScreenPoint;
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: i.x,
        y: i.y,
        life: .14,
        scaleFrom: .3 * r,
        scaleTo: .6 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: v.pale,
        depthScale: r
      }), this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          n = (180 + Math.random() * 200) * r;
        return {
          texture: t.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .7,
          drag: 5,
          life: .16 + Math.random() * .1,
          scaleFrom: .28 * r,
          scaleTo: .05 * r,
          alphaFrom: .95,
          alphaTo: 0,
          tint: h(v.sparks),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(12, () => ({
        texture: n,
        x: i.x + (Math.random() - .5) * 10 * r,
        y: i.y + (Math.random() - .5) * 10 * r,
        vx: (Math.random() - .5) * 240 * r,
        vy: -(60 + Math.random() * 110) * r,
        gravity: 180 * r,
        drag: 1.5,
        life: .7 + Math.random() * .4,
        scaleFrom: (.18 + Math.random() * .14) * r,
        scaleTo: .1 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: [v.leaf, v.lime, v.deep][Math.floor(Math.random() * 3)],
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 22,
        stretch: .6 + Math.random() * .5,
        depthScale: r
      })), this.ctx.fx.particles.burst(10, () => ({
        texture: t.disc,
        x: i.x,
        y: i.y,
        vx: (Math.random() - .5) * 200 * r,
        vy: -(40 + Math.random() * 100) * r,
        gravity: 280 * r,
        drag: 1,
        life: .45 + Math.random() * .25,
        scaleFrom: .04 * r,
        scaleTo: .02 * r,
        alphaFrom: .95,
        alphaTo: 0,
        tint: v.sap,
        depthScale: r
      }));
      let a = e.feetScreenPoint;
      this.ctx.fx.smoke.burst(6, () => ({
        texture: t.puff,
        x: a.x + (Math.random() - .5) * 20 * r,
        y: a.y - 3 * r,
        vx: (Math.random() - .5) * 90 * r,
        vy: -(14 + Math.random() * 22) * r,
        drag: 1.8,
        life: .6 + Math.random() * .3,
        scaleFrom: .18 * r,
        scaleTo: .55 * r,
        alphaFrom: .3,
        alphaTo: 0,
        tint: 13482908,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: r
      }))
    }
    updateAbort(e) {
      let t = o(this.time - this.abortT, 0, .3);
      if (this.floor.hide(), this.trail.hide(), this.flare.visible = !1, this.vine.draw(this.vinePoints(), {
          time: this.time,
          alpha: 1 - t,
          aspect: this.largo / (D.grosorBase * 2),
          fade: t
        }), t < .1) {
        let t = this.vinePoints(),
          n = g().leaf,
          r = this.caster.depthScale;
        for (let i = 0; i < Math.ceil(e * 120); i++) {
          let e = h(t);
          e && this.ctx.fx.particles.spawn({
            texture: n,
            x: e.x,
            y: e.y,
            vx: (Math.random() - .5) * 70 * r,
            vy: -(10 + Math.random() * 30) * r,
            gravity: 120 * r,
            drag: 2,
            life: .5 + Math.random() * .3,
            scaleFrom: .18 * r,
            scaleTo: .1 * r,
            alphaFrom: .9,
            alphaTo: 0,
            tint: v.leaf,
            rotation: Math.random() * 6.28,
            rotationSpeed: (Math.random() - .5) * 14,
            depthScale: r
          })
        }
      }
      return t >= 1
    }
  };

function R(e, t, n, r, i) {
  let o = new N(e, t, n, r);
  return i?.(o), a(e).add(o), !0
}
var z = {
  ...r,
  cast: (e, t, n, r) => R(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= b(sized(n, e)) * .75
  },
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new L(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: r,
      toCursor: n
    }) {
      e.ring(t.pos, n, b(sized(t, r)), {
        gap: 0,
        fill: .2,
        sector: w.arco / 2
      })
    },
    wouldHit: e => m(e, `melee`).some(t => O(e.caster.pos, e.toCursor, t.pos, sized(e.caster, e.move)))
  }
};
export {
  z as
  default
};
