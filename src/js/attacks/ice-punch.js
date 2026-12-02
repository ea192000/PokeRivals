import {
  ja as e,
  qo as t
} from "/js/rules/regions.js";
import {
  a as n,
  l as r,
  o as i,
  sn as a,
  un as o,
  vt as s
} from "/js/game/curves.js";
import {
  l as c,
  s as l
} from "/js/engine/filter.js";
import {
  t as u
} from "/js/game/textures.js";
import {
  n as d
} from "/js/engine/canvas-renderer.js";
import {
  x as f
} from "/js/rules/rules.js";
import {
  n as p
} from "/js/game/pixels.js";
import {
  c as m,
  i as h,
  l as g,
  n as _,
  o as v,
  r as y,
  s as b,
  t as x,
  u as S
} from "/js/game/ice-shapes.js";
import {
  t as C
} from "/js/game/ice-block.js";
import {
  a as w,
  i as T,
  o as E,
  r as D,
  t as O
} from "/js/game/ice-shards.js";
import {
  t as k
} from "/js/effects/punch.js";
var A = .45,
  j = .25,
  M = class {
    view = new c;
    fist = new C(0);
    fistShape;
    pieces;
    rng;
    cracks = [];
    gauntletOn = !0;
    lastCenters = [];
    constructor(e = Math.random) {
      this.rng = e, this.fistShape = h(e);
      let t = g(e),
        n = [...t.slice(1), ...t.slice(0, 1)];
      this.pieces = n.map(e => ({
        block: new C(0),
        pieza: e
      }));
      for (let e of this.pieces) this.view.addChild(e.block.mesh);
      this.view.addChild(this.fist.mesh)
    }
    crack(e) {
      let t = this.fistPoly(e);
      this.cracks = m(t, S(t), this.rng, 6)
    }
    draw(e) {
      if (e.alpha <= 0 || e.radius <= 0 || e.px <= 0) {
        this.hide();
        return
      }
      let t = {
          x: e.dirX,
          y: e.dirY
        },
        n = e.radius / e.px,
        r = {
          cx: e.x,
          cy: e.y,
          scaleX: e.px,
          scaleY: e.px,
          solid: 1,
          frost: .25,
          time: e.time,
          grow: 1,
          alpha: e.alpha
        };
      this.lastCenters = [];
      for (let {
          block: i,
          pieza: a
        }
        of this.pieces) {
        let o = N(e.grow, a.retraso);
        if (!this.gauntletOn || o <= 0) {
          i.hide();
          continue
        }
        let s = a.retraso > 0,
          c = v(a.poly, a.raiz, (.25 + .75 * o) * (s ? 1 + j * e.sweep : 1)),
          l = x(c, t, n),
          u = S(l);
        i.setShape(l, u, []), i.draw({
          ...r,
          damage: 0,
          flash: e.flash * .6
        }), this.lastCenters.push({
          x: e.x + u.x * e.px,
          y: e.y + u.y * e.px
        })
      }
      let i = this.fistPoly(e);
      this.fist.setShape(i, S(i), this.cracks), this.fist.draw({
        ...r,
        damage: e.damage,
        flash: e.flash
      })
    }
    gauntletCenters() {
      return this.lastCenters
    }
    dropGauntlet() {
      this.gauntletOn = !1;
      for (let e of this.pieces) e.block.hide()
    }
    hide() {
      this.fist.hide();
      for (let e of this.pieces) e.block.hide()
    }
    destroy() {
      this.fist.destroy();
      for (let e of this.pieces) e.block.destroy();
      this.view.destroy()
    }
    fistPoly(e) {
      let t = A + .55 * Math.min(1.2, Math.max(0, e.grow));
      return x(this.fistShape, {
        x: e.dirX,
        y: e.dirY
      }, e.radius / e.px * t)
    }
  };

function N(e, t) {
  let n = ((Number.isFinite(e) ? e : 0) - t) / Math.max(.001, 1 - t);
  return Math.min(1, Math.max(0, n))
}
var P = {
    crack: .06,
    crumble: .12,
    ringRadius: 26,
    slabRadius: 13,
    ring: .9,
    shards: 4,
    orbit: 1.35,
    orbitSpeed: 3.2,
    gather: 60,
    mist: 12,
    trail: 90
  },
  F = {
    start: .74,
    speed: 4.4
  },
  I = class {
    ctx;
    regla;
    caster;
    fist = new M;
    orbiters = new c;
    slab = new C;
    floor = new d;
    acc = {
      gather: 0,
      mist: 0,
      trail: 0
    };
    soltarOyente;
    time = 0;
    endAt = {
      x: 0,
      y: 0,
      r: 0,
      px: 1,
      dx: 1,
      dy: 0
    };
    endStart = -1;
    endHit = !1;
    broken = !1;
    muerto = !1;
    ringAt = {
      x: 0,
      z: 0
    };
    ringStart = -1;
    slabShape = [];
    slabPx = 1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let n = D();
      for (let e = 0; e < P.shards; e++) {
        let t = new l(n[e % n.length]);
        t.anchor.set(.5), t.visible = !1, this.orbiters.addChild(t)
      }
      e.fx.floor.addChild(this.slab.mesh, this.floor), e.fx.world.addChild(this.fist.view, this.orbiters), this.caster.flashTint(13627391, a.carga + a.zancada), this.soltarOyente = s(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.en)
      })
    }
    update(e) {
      if (this.time += e, this.muerto) return !0;
      let t = this.regla;
      t.fase === `charge` ? this.drawCharge(e) : t.fase === `lunge` && this.drawLunge(e), this.drawEnd(), this.drawFloor(), t.fase === `done` && this.soltarOyente();
      let n = this.endStart < 0 || this.broken;
      return t.fase === `done` && n && this.time - this.ringStart >= P.ring
    }
    destroy() {
      this.soltarOyente(), this.fist.destroy(), this.orbiters.destroy({
        children: !0
      }), this.slab.destroy(), this.floor.destroy()
    }
    drawCharge(e) {
      let t = this.regla.tFase,
        i = r(t, 0, a.carga);
      this.caster.reproject();
      let o = this.fistAt(0),
        s = n(r(t, 0, a.carga * .75), 1.8);
      this.fist.draw(this.frame(o, {
        grow: s,
        sweep: 0
      })), this.drawOrbiters(o, i, 0), this.emitGather(e, o)
    }
    drawLunge(e) {
      this.caster.reproject();
      let t = this.fistAt(this.regla.k);
      this.drawLungeFist(t), this.emitTrail(e, t)
    }
    drawLungeFist(e) {
      let t = Math.sin(Math.min(1, this.regla.k * 1.4) * Math.PI * .5);
      this.fist.draw(this.frame(e, {
        grow: 1,
        sweep: t
      })), this.drawOrbiters(e, 1, t)
    }
    alFase(e, t, n) {
      let r = this.regla;
      if (e === `ahogo`) {
        if (!this.caster.isAlive) {
          this.muerto = !0, this.hideFist();
          return
        }
        this.caster.reproject(), this.endWith(this.fistAt(0), !1);
        return
      }
      if (e !== `golpe` && e !== `fallo`) return;
      this.caster.reproject();
      let i = this.fistAt(r.k);
      this.drawLungeFist(i), e === `golpe` && t && n ? this.strike(t, n, i) : this.endWith(i, !1)
    }
    strike(e, t, n) {
      let r = this.regla.fin?.golpe?.out ?? null;
      r && r.dano > 0 && e.flashTint(12118271, .18), this.endWith(n, !0), this.startFloor(t, n.px), this.ctx.fx.shake(9, .3), this.ctx.fx.flash(O.light, .32, .16)
    }
    endWith(e, t) {
      this.endAt = {
        ...e
      }, this.endStart = this.time, this.endHit = t, this.fist.crack(this.frame(e, {
        grow: 1,
        sweep: 0
      })), this.breakGauntlet(e, t)
    }
    hideFist() {
      this.fist.hide();
      for (let e of this.orbiters.children) e.visible = !1
    }
    fistAt(t) {
      let n = this.ctx.fx.camX,
        r = this.regla,
        i = o(r.origen, r.dir, r.alcance, t).punta,
        a = e(i.x, i.z, n),
        s = e(this.caster.x, this.caster.z, n),
        c = e(this.caster.x + r.dir.x * 20, this.caster.z + r.dir.z * 20, n),
        l = e(i.x + 10, i.z, n),
        u = Math.abs(l.sx - a.sx) / 10,
        d = Math.hypot(c.sx - s.sx, c.sy - s.sy) || 1;
      return {
        x: a.sx,
        y: a.sy - this.armHeight(),
        r: r.radioPuno * u,
        px: this.caster.renderScale.x,
        dx: (c.sx - s.sx) / d,
        dy: (c.sy - s.sy) / d
      }
    }
    armHeight() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.feetScreenPoint,
        n = this.caster.renderScale,
        r = p(this.caster.currentTexture),
        i = r ? b(r, 1, 0) : null,
        a = i ? e.y + i.dy * n.y : this.caster.bodyScreenPoint.y;
      return Math.max(6 * this.caster.depthScale, t.y - a)
    }
    frame(e, t) {
      return {
        x: e.x,
        y: e.y,
        dirX: e.dx,
        dirY: e.dy,
        radius: e.r,
        px: e.px,
        grow: t.grow,
        sweep: t.sweep,
        time: F.start + this.time * F.speed,
        damage: t.damage ?? 0,
        flash: t.flash ?? 0,
        alpha: t.alpha ?? 1
      }
    }
    drawOrbiters(e, t, n) {
      let r = this.orbiters.children.length;
      this.orbiters.children.forEach((i, a) => {
        let o = i,
          s = t * 1.5 - a / r * .7;
        if (o.visible = s > 0, !o.visible) return;
        let c = a / r * Math.PI * 2 + this.time * P.orbitSpeed,
          l = Math.cos(c) * P.orbit - n * 1.1,
          u = Math.sin(c) * P.orbit * .55;
        o.x = e.x + (e.dx * l - e.dy * u) * e.r, o.y = e.y + (e.dy * l + e.dx * u) * e.r, o.rotation = c * .6 + a, o.scale.set(e.r * .5 / 64 * Math.min(1, s)), o.alpha = 1
      })
    }
    releaseOrbiters(e, t) {
      let n = this.caster.depthScale;
      for (let r of this.orbiters.children) r.visible && w(this.ctx.fx.particles, {
        x: r.x,
        y: r.y,
        s: n,
        count: 1,
        speed: e,
        size: t,
        spread: 0
      }), r.visible = !1
    }
    breakGauntlet(e, t) {
      let n = this.caster.depthScale,
        r = this.shardSize(e, .4);
      for (let i of this.fist.gauntletCenters()) w(this.ctx.fx.particles, {
        x: i.x,
        y: i.y,
        s: n,
        count: t ? 3 : 2,
        speed: t ? 170 : 70,
        size: r,
        dirX: -e.dx * .5,
        dirY: .6,
        bias: .35,
        spread: e.r * .6 / n
      });
      this.fist.dropGauntlet(), this.releaseOrbiters(t ? 260 : 80, r)
    }
    shardSize(e, t) {
      return e.r * t / (32 * Math.max(.1, this.caster.depthScale))
    }
    emitGather(e, t) {
      let n = u(),
        r = this.caster.depthScale;
      for (this.acc.gather += e * P.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          i = t.r * (2 + Math.random() * 1.6),
          a = .16 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i * .8,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i * .8 / a,
          life: a,
          scaleFrom: .08 * r,
          scaleTo: .2 * r,
          alphaFrom: .5,
          alphaTo: 1,
          tint: 16777215,
          blend: `add`,
          depthScale: r
        })
      }
      for (this.acc.mist += e * P.mist; this.acc.mist >= 1;) --this.acc.mist, T(this.ctx.fx.smoke, t.x, t.y + t.r * .6, r * .9, 1, t.r * 1.5 / r)
    }
    emitTrail(e, t) {
      let n = u(),
        r = this.caster.depthScale;
      for (this.acc.trail += e * P.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (Math.random() - .5) * t.r * 1.6,
          i = t.r * (.8 + Math.random()),
          a = t.x - t.dx * i - t.dy * e,
          o = t.y - t.dy * i + t.dx * e;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: a,
          y: o,
          vx: -t.dx * 140 * r,
          vy: -t.dy * 140 * r,
          drag: 7,
          life: .16,
          scaleFrom: .3 * r,
          scaleTo: .1 * r,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .5 ? O.light : O.sparkle,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: r
        }), Math.random() < .3 && this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: a,
          y: o,
          life: .3,
          scaleFrom: .2 * r,
          scaleTo: .02 * r,
          tint: 16777215,
          blend: `add`,
          depthScale: r
        })
      }
    }
    drawEnd() {
      if (this.endStart < 0 || this.broken) return;
      let e = this.time - this.endStart,
        t = this.endAt,
        n = this.endHit ? P.crack : P.crumble,
        r = Math.min(1, e / n);
      if (r >= 1) {
        this.fist.hide(), this.shatter(t, this.endHit), this.broken = !0;
        return
      }
      let a = this.endHit ? 1 - r * .5 : 0;
      this.fist.draw(this.frame(t, {
        grow: 1 + (this.endHit ? .1 * r : 0),
        sweep: 0,
        damage: i(r * 1.6),
        flash: a
      }))
    }
    shatter(e, t) {
      let n = this.caster.depthScale,
        r = this.ctx.fx.particles,
        i = e.r * 1.6 / n;
      t ? (w(r, {
        x: e.x,
        y: e.y,
        s: n,
        count: 10,
        speed: 230,
        size: this.shardSize(e, 1.1),
        dirX: e.dx,
        dirY: e.dy - .5,
        bias: .25,
        spread: i
      }), w(r, {
        x: e.x,
        y: e.y,
        s: n,
        count: 10,
        speed: 200,
        size: this.shardSize(e, .45),
        spread: i
      }), E(r, e.x, e.y, n, 10, 200), T(this.ctx.fx.smoke, e.x, e.y + e.r * .5, n, 8, 30)) : (w(r, {
        x: e.x,
        y: e.y,
        s: n,
        count: 8,
        speed: 80,
        size: this.shardSize(e, .55),
        dirX: 0,
        dirY: 1,
        bias: .35,
        spread: i
      }), T(this.ctx.fx.smoke, e.x, e.y, n, 3, 14))
    }
    startFloor(t, n) {
      this.ringAt = t, this.ringStart = this.time, this.slabPx = n;
      let r = this.ctx.fx.camX,
        i = e(t.x, t.z, r),
        a = P.slabRadius,
        o = [];
      for (let s = 0; s < 16; s++) {
        let c = s / 16 * Math.PI * 2,
          l = e(t.x + Math.cos(c) * a, t.z + Math.sin(c) * a, r);
        o.push({
          x: (l.sx - i.sx) / n,
          y: (l.sy - i.sy) / n
        })
      }
      this.slabShape = _(y(o), Math.random, {
        caras: 9,
        margen: [.5, 2.5],
        margenArriba: 1,
        margenPiso: .5
      })
    }
    drawFloor() {
      let t = this.floor;
      if (t.clear(), this.ringStart < 0) return;
      let n = this.time - this.ringStart;
      if (n >= P.ring) {
        this.slab.hide();
        return
      }
      let r = n / P.ring,
        a = i(Math.min(1, r * 4)),
        o = r < .55 ? 1 : 1 - (r - .55) / .45,
        s = this.ctx.fx.camX,
        c = this.ringAt,
        l = e(c.x, c.z, s),
        u = v(this.slabShape, {
          x: 0,
          y: 0
        }, .2 + .8 * a);
      this.slab.setShape(u, S(u), []), this.slab.draw({
        cx: l.sx,
        cy: l.sy,
        scaleX: this.slabPx,
        scaleY: this.slabPx,
        solid: 1,
        time: F.start + n * F.speed,
        grow: 1,
        damage: 0,
        flash: Math.max(0, 1 - r * 5) * .6,
        alpha: o * .92
      });
      let d = 6 + (P.ringRadius - 6) * a,
        f = 8 * l.scale * (1 - r * .5),
        p = {
          width: 1.4,
          color: O.outline,
          alpha: o,
          join: `miter`
        };
      for (let n = 0; n < 14; n++) {
        let r = n / 14 * Math.PI * 2 + n % 2 * .1,
          i = n % 2 == 0 ? 1 : .6,
          a = .14,
          l = e(c.x + Math.cos(r - a) * d, c.z + Math.sin(r - a) * d, s),
          u = e(c.x + Math.cos(r + a) * d, c.z + Math.sin(r + a) * d, s),
          m = e(c.x + Math.cos(r) * (d + 8 * i), c.z + Math.sin(r) * (d + 8 * i), s),
          h = {
            x: m.sx,
            y: m.sy - f * i
          },
          g = {
            x: (l.sx + u.sx) / 2,
            y: (l.sy + u.sy) / 2
          };
        t.poly([l.sx, l.sy, g.x, g.y, h.x, h.y], !0).fill({
          color: O.light,
          alpha: o
        }), t.poly([g.x, g.y, u.sx, u.sy, h.x, h.y], !0).fill({
          color: O.mid,
          alpha: o
        }), t.poly([l.sx, l.sy, h.x, h.y, u.sx, u.sy], !0).stroke(p), t.moveTo(l.sx, l.sy).lineTo(h.x, h.y).stroke({
          width: 1,
          color: 16777215,
          alpha: o * .9
        })
      }
    }
  },
  L = {
    ...t,
    ...f(),
    ...k(I)
  };
export {
  L as
  default
};
