import {
  Ta as PRprob
} from "/js/rules/regions.js";
import {
  Gt as PRazar,
  S as PRetapa
} from "/js/game/curves.js";
import {
  Oa as e,
  Pi as t,
  Qo as n,
  Xi as r,
  zi as i
} from "/js/rules/regions.js";
import {
  $ as a,
  gt as o,
  ht as s,
  l as c,
  o as l,
  v as u,
  yt as d
} from "/js/game/curves.js";
import {
  t as f
} from "/js/game/textures.js";
import {
  n as p
} from "/js/engine/canvas-renderer.js";
import {
  m
} from "/js/game/index.js";
import {
  a as h,
  l as g
} from "/js/game/indicator-shapes.js";
import {
  t as _
} from "/js/game/pixels.js";
import {
  fanScale
} from "/js/effects/range.js";
// Official secondary effect (stats rework): the move's "bajar" chance when the hit deals damage.
// Sheer Force / Shield Dust skip it, as in the other moves.
function PRbajaAlPegar(ctx, caster, rival, golpe, move) {
  let b = move?.bajar;
  golpe && golpe.dano > 0 && b && rival?.isAlive && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(caster, {
    moveId: move.id
  }, rival) && PRprob(b.prob, PRazar(ctx).siguiente) && PRetapa(ctx, rival, b.stat, b.etapas, b.segundos);
  return golpe
}

var v = {
  charge: t.corto,
  swing: .3,
  hitAt: .55,
  recover: .18,
  alcance: 38,
  arco: Math.PI / 1.6,
  alcanceExtra: 10,
  quemarropa: 12,
  empuje: 60
};

function y(e, move) {
  let t = e.alcanceFactor * fanScale(e, move);
  return {
    alcance: v.alcance * t,
    alcanceExtra: v.alcanceExtra * t,
    quemarropa: v.quemarropa * t
  }
}
var b = class {
    caster;
    move;
    id = s();
    dir;
    fase = `charge`;
    t = 0;
    golpeo = !1;
    golpeados = [];
    ctx;
    hitsAtStart;
    finished = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.medida = y(t, n), this.dir = r(t.direction), this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.playOnce(`Charge`, `Idle`)
    }
    update(e) {
      if (!this.caster.isAlive) return this.fase = `fin`, !0;
      switch (this.t += e, this.fase) {
        case `charge`:
          if (m(this.caster, this.hitsAtStart, this.t - e, v.charge)) return this.finish(), this.emitirFase(`ahogo`), !0;
          c(this.t, 0, v.charge) >= 1 && (this.enter(`swing`), this.caster.playOnce(`Swing`, `Attack`), this.emitirFase(`swing`));
          break;
        case `swing`: {
          let e = c(this.t, 0, v.swing);
          !this.golpeo && e >= v.hitAt && (this.golpeo = !0, this.strike()), e >= 1 && this.enter(`recover`);
          break
        }
        case `recover`:
          if (c(this.t, 0, v.recover) >= 1) return this.finish(), !0;
          break;
        case `fin`:
          return !0
      }
      return !1
    }
    destroy() {
      this.finish()
    }
    enter(e) {
      this.fase = e, this.t = 0
    }
    strike() {
      let {
        alcance: t,
        alcanceExtra: n,
        quemarropa: r
      } = this.medida;
      for (let o of a(this.ctx, this.caster)) {
        let a = i(this.caster.pos, o.pos);
        if (a > t + n) continue;
        let s = {
            x: (o.x - this.caster.x) / (a || 1),
            z: (o.z - this.caster.z) / (a || 1)
          },
          c = s.x * this.dir.x + s.z * this.dir.z;
        a > r && c < e.cos(v.arco / 2) || PRbajaAlPegar(this.ctx, this.caster, o, u(this.ctx, this.caster, o, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: v.empuje
        }, this.caster.pos), this.move) && (this.golpeados.push(o), this.emitirFase(`golpe`, o))
      }
      this.golpeados.length === 0 && this.emitirFase(`aire`)
    }
    finish() {
      if (this.fase = `fin`, this.finished) return;
      this.finished = !0;
      let e = this.caster;
      e.isAlive && (e.lockControl(!1), (e.currentAnim === `Swing` || e.currentAnim === `Charge`) && e.play(`Idle`, !0))
    }
    emitirFase(e, t) {
      d(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t
      })
    }
  },
  x = {
    steelBody: 14674162,
    tailFlare: 16777215,
    tailGlow: 13624319,
    arcEdge: 16777215,
    arcBody: 10335180,
    arcOutline: 3030876,
    spark: 16777215
  },
  S = {
    ...v,
    arcRadius: 22,
    arcSpan: Math.PI * 1.1,
    trail: 1.4
  },
  C = class {
    ctx;
    regla;
    caster;
    gfx = new p;
    dir;
    spin;
    swingStart = 0;
    swingR = 0;
    alcance;
    swingListo = !1;
    colaAntes = null;
    struckDrawn = !1;
    finished = !1;
    constructor(e, t, pal = x) {
      this.ctx = e, this.regla = t, this.pal = pal;
      let n = t.caster;
      this.caster = n, this.dir = t.dir, this.spin = this.dir.x >= 0 ? 1 : -1, this.alcance = n.alcanceFactor * (n.__dinamax ? 1 : fanScale(n, t.move)), n.flashTint(pal.steelBody, S.charge + S.swing), e.fx.world.addChild(this.gfx)
    }
    update(e) {
      if (!this.caster.isAlive || this.regla.fase === `fin`) return !0;
      let t = this.caster.depthScale,
        n = this.caster.bodyScreenPoint;
      switch (this.gfx.clear(), this.regla.fase) {
        case `charge`: {
          let r = c(this.regla.t, 0, S.charge),
            i = this.tailPoint(n);
          this.colaAntes = {
            x: i.x - n.x,
            y: i.y - n.y
          }, this.drawTailFlare(i, t, .3 + .7 * r), this.emitGlint(e, n, t);
          break
        }
        case `swing`: {
          this.swingListo || this.startSwing(n, t);
          let e = c(this.regla.t, 0, S.swing),
            r = l(e),
            i = this.swingR,
            a = this.swingStart + this.spin * S.arcSpan * r;
          this.drawArc(n, t, i, a, r), this.drawTailFlare({
            x: n.x + Math.cos(a) * i,
            y: n.y + Math.sin(a) * i * .6
          }, t, 1 - .4 * e), !this.struckDrawn && this.regla.golpeo && (this.struckDrawn = !0, this.strike(t));
          break
        }
      }
      return !1
    }
    destroy() {
      this.finish(), this.gfx.destroy()
    }
    startSwing(e, t) {
      this.swingListo = !0;
      let n = this.colaAntes ? {
        x: e.x + this.colaAntes.x,
        y: e.y + this.colaAntes.y
      } : this.tailPoint(e);
      this.swingR = Math.max(S.arcRadius * t * this.alcance, Math.hypot(n.x - e.x, (n.y - e.y) / .6)), this.swingStart = Math.atan2((n.y - e.y) / .6, n.x - e.x)
    }
    tailPoint(e) {
      let t = this.dir.x >= 0 ? -1 : 1,
        n = _(this.caster.currentTexture, t),
        r = this.caster.renderScale;
      return n ? {
        x: e.x + n.dx * r.x,
        y: e.y + n.dy * r.y
      } : {
        x: e.x + t * S.arcRadius * .75 * r.x,
        y: e.y
      }
    }
    drawTailFlare(e, t, n) {
      let x = this.pal,
        r = e.x,
        i = e.y,
        a = this.gfx;
      a.circle(r, i, 9 * t * n).fill({
        color: x.tailGlow,
        alpha: .45 * n
      }), a.circle(r, i, 5.5 * t * n).fill({
        color: x.tailFlare,
        alpha: .95 * n
      });
      let o = 13 * t * n;
      a.moveTo(r - o, i).lineTo(r + o, i).stroke({
        width: 1.5 * t,
        color: x.tailFlare,
        alpha: .8 * n
      }), a.moveTo(r, i - o * .7).lineTo(r, i + o * .7).stroke({
        width: 1.5 * t,
        color: x.tailFlare,
        alpha: .8 * n
      })
    }
    drawArc(e, t, n, r, i) {
      let x = this.pal,
        a = this.gfx,
        o = S.trail * Math.min(1, i * 2.5),
        s = [],
        c = [],
        l = i => {
          let a = r - this.spin * o * (i / 14),
            s = 7 * t * this.alcance * (1 - i / 14);
          return {
            o: {
              x: e.x + Math.cos(a) * (n + s),
              y: e.y + Math.sin(a) * (n + s) * .6
            },
            i: {
              x: e.x + Math.cos(a) * (n - s),
              y: e.y + Math.sin(a) * (n - s) * .6
            }
          }
        };
      for (let e = 0; e < 14; e++) {
        let t = l(e),
          n = l(e + 1),
          r = 1 - e / 14;
        a.poly([t.o.x, t.o.y, n.o.x, n.o.y, n.i.x, n.i.y, t.i.x, t.i.y], !0).fill({
          color: x.arcBody,
          alpha: .9 * r
        }), e === 0 && s.push(t.o.x, t.o.y), s.push(n.o.x, n.o.y), e === 0 && c.push(t.i.x, t.i.y), c.push(n.i.x, n.i.y)
      }
      let u = [...s];
      for (let e = c.length - 2; e >= 0; e -= 2) u.push(c[e], c[e + 1]);
      a.poly(u, !0).stroke({
        width: 1.2 * t,
        color: x.arcOutline,
        alpha: .6
      });
      let d = [];
      for (let i = 0; i <= 6; i++) {
        let a = r - this.spin * .22 * (i / 6);
        d.push(e.x + Math.cos(a) * (n + 2 * t * this.alcance), e.y + Math.sin(a) * (n + 2 * t * this.alcance) * .6)
      }
      a.poly(d, !1).stroke({
        width: 2.5 * t * Math.sqrt(this.alcance),
        color: x.arcEdge,
        alpha: 1,
        cap: `round`
      })
    }
    glintAcc = 0;
    emitGlint(e, t, n) {
      let x = this.pal,
        r = f();
      for (this.glintAcc += e * 30; this.glintAcc >= 1;) --this.glintAcc, this.ctx.fx.particles.spawn({
        texture: r.spark,
        x: t.x + (Math.random() - .5) * 20 * n,
        y: t.y + (Math.random() - .5) * 22 * n,
        life: .18,
        scaleFrom: .08 * n,
        scaleTo: .3 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: x.spark,
        blend: `add`,
        rotation: Math.random() * Math.PI
      })
    }
    strike(e) {
      let x = this.pal,
        t = f();
      for (let n of this.regla.golpeados) {
        let r = n.bodyScreenPoint;
        this.ctx.fx.particles.burst(16, () => {
          let n = Math.random() * Math.PI * 2,
            i = (120 + Math.random() * 220) * e;
          return {
            texture: t.spark,
            x: r.x,
            y: r.y,
            vx: Math.cos(n) * i,
            vy: Math.sin(n) * i - 60 * e,
            gravity: 420 * e,
            drag: 1.5,
            life: .3 + Math.random() * .2,
            scaleFrom: .28 * e,
            scaleTo: .05 * e,
            alphaFrom: 1,
            alphaTo: 0,
            tint: x.spark,
            blend: `add`,
            rotationSpeed: 8
          }
        }), this.ctx.fx.particles.spawn({
          texture: t.ring,
          x: r.x,
          y: r.y,
          life: .2,
          scaleFrom: .2 * e,
          scaleTo: 1.1 * e,
          alphaFrom: .9,
          alphaTo: 0,
          tint: x.arcBody,
          blend: `add`
        }), x.drops && this.ctx.fx.particles.burst(18, () => {
          let n = -Math.PI / 2 + (Math.random() - .5) * 2.6,
            i = (110 + Math.random() * 170) * e;
          return {
            texture: t.drop,
            x: r.x,
            y: r.y,
            vx: Math.cos(n) * i,
            vy: Math.sin(n) * i,
            gravity: 520 * e,
            drag: .6,
            life: .45 + Math.random() * .3,
            scaleFrom: (.14 + Math.random() * .1) * e,
            scaleTo: .06 * e,
            alphaFrom: .95,
            alphaTo: .2,
            tint: x.drops,
            depthScale: e
          }
        }), this.ctx.fx.shake(5, .18)
      }
      this.regla.golpeados.length === 0 && this.ctx.fx.shake(1.5, .08)
    }
    finish() {
      this.finished || (this.finished = !0, this.caster.isAlive && !this.caster.isRetired && this.caster.flashTint(0, 0))
    }
  };

function w(e, t, n, r, i) {
  t.faceTowardWorld(r);
  let a = new b(e, t, n);
  return i?.(a), o(e).add(a), !0
}
// pal: the colors of the drawing (the default ones are the steel ones of Iron Tail); drops: color of the droplets on hit (optional)
function createTailAttack(reglas, pal = x) {
  return {
    ...reglas,
    cast: (e, t, n, r) => w(e, t, n, r, t => e.fx.add(new C(e, t, pal))),
    bot: {
      wants: (e, {
        d: t,
        self: n
      }) => {
        let {
          alcance: r,
          alcanceExtra: i
        } = y(n, e);
        return t <= r + i
      }
    },
    indicator: {
      draw(e, {
        caster: t,
        cursor: n,
        move: a
      }) {
        let {
          alcance: r,
          alcanceExtra: i
        } = y(t, a);
        e.ring(t.pos, h(t, n), r + i, {
          gap: 0,
          fill: .2,
          sector: S.arco / 2
        })
      },
      wouldHit(e) {
        let {
          caster: t
        } = e, n = h(t, e.cursor), {
          alcance: r,
          alcanceExtra: a,
          quemarropa: o
        } = y(t, e.move);
        return g(e, `melee`).some(e => {
          let s = i(t.pos, e.pos);
          if (s > r + a) return !1;
          let c = ((e.x - t.x) * n.x + (e.z - t.z) * n.z) / (s || 1);
          return s <= o || c >= Math.cos(S.arco / 2)
        })
      }
    }
  }
}
var T = createTailAttack(n);
export {
  createTailAttack,
  T as
  default
};
