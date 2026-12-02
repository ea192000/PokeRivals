import {
  Po as e,
  ja as t
} from "/js/rules/regions.js";
import {
  gt as n,
  o as r
} from "/js/game/curves.js";
import {
  l as i,
  s as a
} from "/js/engine/filter.js";
import {
  f as o,
  t as s
} from "/js/game/textures.js";
import {
  n as c
} from "/js/engine/canvas-renderer.js";
import {
  n as l,
  r as u,
  t as d
} from "/js/game/floor-shapes.js";
import {
  c as f,
  l as p,
  s as m,
  t as h,
  u as g
} from "/js/game/toxic-fx.js";
import {
  c as _,
  f as v,
  l as y,
  n as b,
  p as x,
  s as S,
  u as C
} from "/js/rules/arc-rule.js";
import {
  t as w
} from "/js/effects/thrown.js";
import {
  a as T,
  c as E,
  l as D,
  n as O,
  r as k,
  t as A
} from "/js/effects/sludge-shapes.js";
import {
  t as j
} from "/js/effects/sludge-trail.js";
var M = [6957722, 10177994, 14048255],
  N = class {
    container = new i;
    drops = [];
    pool = [];
    fx;
    constructor(e) {
      this.fx = e
    }
    get count() {
      return this.drops.length
    }
    add(e) {
      let t = this.pool.pop() ?? new a(g().glob);
      t.anchor.set(.5), t.visible = !0, this.container.addChild(t);
      let {
        size: n,
        ...r
      } = e;
      this.drops.push({
        g: r,
        size: n,
        sprite: t
      })
    }
    update(e, t) {
      for (let n = this.drops.length - 1; n >= 0; n--) {
        let r = this.drops[n];
        if (!r) continue;
        let i = r.g,
          a = k(i, 760, e);
        r.g = a.gota, a.toco ? (this.splat(r), r.sprite.visible = !1, this.container.removeChild(r.sprite), this.pool.push(r.sprite), this.drops.splice(n, 1)) : this.place(r, i, t, e)
      }
    }
    destroy() {
      this.container.destroy({
        children: !0
      });
      for (let e of this.pool) e.destroyed || e.destroy()
    }
    place(e, n, r, i) {
      let a = t(e.g.x, e.g.z, r),
        o = t(n.x, n.z, r),
        s = a.sx,
        c = a.sy - e.g.h * a.scale,
        l = (s - o.sx) / Math.max(i, 1e-4),
        u = (c - (o.sy - n.h * o.scale)) / Math.max(i, 1e-4),
        d = Math.hypot(l, u),
        f = e.size * 2 * a.scale / 48,
        p = 1 + Math.min(.5, d / (1400 * a.scale));
      e.sprite.position.set(s, c), e.sprite.rotation = d > 1 ? Math.atan2(u, l) : 0, e.sprite.scale.set(f * p, f / Math.sqrt(p))
    }
    splat(e) {
      let n = t(e.g.x, e.g.z, this.fx.camX),
        r = n.scale,
        i = e.size;
      this.fx.particles.spawn({
        texture: s().ring,
        x: n.sx,
        y: n.sy,
        life: .25,
        scaleFrom: i * .012 * r,
        scaleTo: i * .04 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: M[2],
        blend: `add`,
        depthScale: r,
        stretch: 1.8
      }), !(i < 3) && this.fx.particles.burst(3, () => ({
        texture: g().glob,
        x: n.sx,
        y: n.sy - 1,
        vx: (Math.random() - .5) * 70 * r,
        vy: -(40 + Math.random() * 60) * r,
        gravity: 760 * r,
        life: .22,
        scaleFrom: i * .012 * r,
        scaleTo: i * .006 * r,
        alphaFrom: 1,
        alphaTo: .6,
        tint: 16777215,
        depthScale: r
      }))
    }
  },
  P = {
    shadow: 1311772,
    warn: 14048255,
    warnFill: 3804495,
    ring: 14711807,
    glow: 10170623,
    flash: 10502399
  },
  F = {
    globRadius: 16,
    globGlow: 2.4,
    trailTime: .2,
    trailWidth: 1.25,
    dripRate: 34,
    gasRate: 60,
    maxStretch: 1.25,
    crownHeight: .75,
    jetFrom: .06,
    jet: .5,
    jetWidth: .3,
    jetHeight: 2.6,
    globs: 18,
    rain: 28,
    rainFrom: .28,
    rainTo: 1.1,
    cloudPuffs: 38,
    cloudLife: 2.6,
    cloudAlpha: .6,
    fumeRate: 18,
    ring: .3,
    shake: 7
  },
  I = class {
    ctx;
    regla;
    caster;
    target;
    origin;
    flight;
    radio;
    floorG = new c;
    glob = new E(!1);
    jet = new E(!0);
    trail = new j;
    crownSeed = Math.random() * 50;
    crownBack = new T(!1, this.crownSeed);
    crownFront = new T(!0, this.crownSeed);
    puddle = new D;
    drops;
    glow;
    samples = [];
    acc = {
      drip: 0,
      gas: 0,
      fume: 0,
      rain: 0,
      charge: 0
    };
    phase = `charge`;
    t = 0;
    landedAt = 0;
    tipsSpawned = !1;
    lastScreen = null;
    dir = {
      x: 1,
      y: 0
    };
    stretch = 1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.target = t.target, this.radio = t.radio, this.origin = t.origin, this.flight = t.flight, this.esHuevo = t.move && (t.move.id === `egg-bomb` || t.move.id === `barrage`), this.huevoChico = t.move && t.move.id === `barrage`, g(), this.drops = new N(e.fx), this.glow = new a(s().glow), this.glow.anchor.set(.5), this.glow.tint = this.esHuevo ? 16775382 : P.glow, this.glow.blendMode = this.esHuevo ? `normal` : `add`, this.glow.visible = !1, this.huevoG = this.esHuevo ? new c : null, this.huevoG && e.fx.world.addChild(this.huevoG), e.fx.floor.addChild(this.floorG, this.puddle.mesh), e.fx.behind.addChild(this.crownBack.mesh), e.fx.world.addChild(this.glow, this.trail.mesh, this.jet.mesh, this.crownFront.mesh, this.drops.container, this.glob.mesh)
    }
    update(e) {
      return this.t += e, this.phase === `charge` && this.updateCharge(e), this.phase === `flight` && this.updateFlight(e), this.drops.update(e, this.ctx.fx.camX), this.phase === `landed` ? this.updateLanded(e) : this.phase === `cancelled` && this.drops.count === 0
    }
    destroy() {
      this.floorG.destroy(), this.huevoG && this.huevoG.destroy(), this.glob.destroy(), this.jet.destroy(), this.trail.destroy(), this.crownBack.destroy(), this.crownFront.destroy(), this.puddle.destroy(), this.drops.destroy(), this.glow.destroy()
    }
    updateCharge(e) {
      if (this.regla.cancelada) {
        this.splatAtMouth(), this.glob.hide(), this.glow.visible = !1, this.floorG.clear(), this.phase = `cancelled`;
        return
      }
      let t = Math.min(1, this.t / _.carga),
        n = u(this.origin, this.ctx.fx.camX, _.alturaBoca),
        i = F.globRadius * n.scale * r(t) * (this.esHuevo ? 1.35 : 1);
      this.esHuevo ? this.ponerHuevo(n.x, n.y, n.scale) : this.glob.draw({
        x: n.x,
        y: n.y,
        radius: i,
        time: this.t,
        dirX: 1,
        dirY: 0,
        stretch: 1,
        bubble: 1,
        alpha: 1
      }), this.esHuevo || this.drawGlow(n.x, n.y, i, .5 * t), this.esHuevo || this.convergeGas(n.x, n.y, n.scale, e), this.esHuevo || this.dripFrom(this.origin, _.alturaBoca, e * .5), this.drawWarning(0), this.regla.fase !== `carga` && (this.esHuevo || this.mouthSpray(n.x, n.y, n.scale), this.phase = `flight`)
    }
    updateFlight(e) {
      let t = this.regla.t - _.carga,
        n = Math.min(1, t / this.flight),
        r = x(this.origin, this.target, n),
        i = u(r.pos, this.ctx.fx.camX, r.altura);
      if (this.lastScreen && e > 0) {
        let t = (i.x - this.lastScreen.x) / e,
          n = (i.y - this.lastScreen.y) / e,
          r = Math.hypot(t, n);
        r > 1 && (this.dir = {
          x: t / r,
          y: n / r
        }), this.stretch = 1 + Math.min(F.maxStretch - 1, r / (2e3 * i.scale))
      }
      this.lastScreen = {
        x: i.x,
        y: i.y
      };
      let a = F.globRadius * i.scale * (this.esHuevo ? 1.35 : 1);
      for ((this.esHuevo ? this.ponerHuevo(i.x, i.y, i.scale) : this.glob.draw({
          x: i.x,
          y: i.y,
          radius: a,
          time: this.t,
          dirX: this.dir.x,
          dirY: this.dir.y,
          stretch: this.stretch,
          bubble: .9,
          alpha: 1
        })), this.esHuevo || this.drawGlow(i.x, i.y, a, .55), this.samples.unshift({
          t: this.t,
          pos: r.pos,
          altura: r.altura
        }); this.samples.length > 2 && (this.samples[this.samples.length - 1]?.t ?? this.t) < this.t - F.trailTime;) this.samples.pop();
      this.drawTrail(this.esHuevo ? 0 : 1), this.esHuevo || this.dripFrom(r.pos, r.altura, e), this.esHuevo || this.gasTrail(i.x, i.y, i.scale, e), this.drawWarning(n, r.pos, r.altura), (this.regla.fase === `piso` || this.regla.fase === `fin`) && this.land()
    }
    // Egg outline: narrower at the top. desde/hasta run along the edge; with a cut it
    // closes along a broken line at the middle (the broken shell)
    huevoPuntos(cx, cy, w, h, rot, desde = 0, hasta = Math.PI * 2, corte = 0) {
      let pts = [],
        c = Math.cos(rot),
        sn = Math.sin(rot),
        poner = (x, y) => pts.push(cx + x * c - y * sn, cy + x * sn + y * c);
      for (let k = 0; k <= 24; k++) {
        let a = desde + (hasta - desde) * k / 24;
        poner(w * Math.cos(a) * (1 + .14 * Math.sin(a)), h * Math.sin(a));
      }
      if (corte) for (let k = 1; k < 6; k++) poner(corte * w * (1 - 2 * k / 6), (k % 2 ? -1 : 1) * h * .14);
      return pts;
    }
    tamHuevo(sc) {
      let s = Math.max(.8, Math.min(2.2, sc || this.caster.depthScale || 1)),
        f = this.huevoChico ? .7 : 1;
      return { s, w: 7.5 * s * f, h: 10 * s * f };
    }
    dibujarHuevo(g, cx, cy, sc, rot, alfa = 1) {
      let { s, w, h } = this.tamHuevo(sc),
        c = Math.cos(rot),
        sn = Math.sin(rot);
      g.poly(this.huevoPuntos(cx, cy, w, h, rot), !0).fill({ color: 16775399, alpha: alfa });
      g.poly(this.huevoPuntos(cx - .32 * h * sn, cy + .32 * h * c, w * .78, h * .5, rot), !0).fill({ color: 15655124, alpha: .75 * alfa });
      g.ellipse(cx - .3 * w * c + .38 * h * sn, cy - .3 * w * sn - .38 * h * c, w * .22, h * .15).fill({ color: 16777215, alpha: .95 * alfa });
      g.poly(this.huevoPuntos(cx, cy, w, h, rot), !0).stroke({ width: 1.2 * s, color: 11706248, alpha: alfa });
    }
    ponerHuevo(e, t, sc) {
      this.glob.hide(), this.glow.visible = !1;
      let g = this.huevoG;
      if (!g) return;
      g.clear(), this.dibujarHuevo(g, e, t, sc, this.phase === `flight` ? this.t * 9 : 0);
    }
    // k from 0 to 1: the lid jumps off spinning and the base stays open on the floor
    romperHuevo(k) {
      let g = this.huevoG;
      if (!g) return;
      g.clear();
      if (k >= 1) return;
      let p = t(this.target.x, this.target.z, this.ctx.fx.camX),
        { s, w, h } = this.tamHuevo(p.scale),
        alfa = 1 - k * k,
        cy = p.sy - h * .7,
        base = this.huevoPuntos(p.sx - 3 * s * k, cy + h * .25 * k, w, h, -.35 * k, 0, Math.PI, 1),
        tapa = this.huevoPuntos(p.sx + 16 * s * k, cy - h * 1.3 * Math.sin(k * Math.PI) * .9 - h * .2 * k, w, h, 2.6 * k, Math.PI, Math.PI * 2, -1);
      g.poly(base, !0).fill({ color: 16775399, alpha: alfa }).stroke({ width: 1.2 * s, color: 11706248, alpha: alfa });
      g.poly(tapa, !0).fill({ color: 16775399, alpha: alfa }).stroke({ width: 1.2 * s, color: 11706248, alpha: alfa });
    }
    land() {
      this.phase = `landed`, this.landedAt = this.regla.landedAt, this.glob.hide(), this.glow.visible = !1, this.trail.hide(), this.floorG.clear(), this.ctx.fx.shake(this.esHuevo ? 2 : F.shake, .16), this.esHuevo || this.ctx.fx.flash(P.flash, .08, .14), this.explode()
    }
    updateLanded(e) {
      let t = this.t - this.landedAt,
        n = this.ctx.fx.camX,
        r = v(t);
      if (this.esHuevo) return this.manchaHuevo(t), this.romperHuevo(this.huevoChico ? 1 : Math.min(1, t / .45)), t >= 2.4 && this.drops.count === 0;
      return this.puddle.draw({
        center: this.target,
        radio: this.radio,
        camX: n,
        time: this.t,
        spread: r.spread,
        bubble: r.burbujeo,
        alpha: r.alpha,
        wave: t
      }), this.drawCrown(t), this.drawJet(t), this.drawShockRing(t), this.rainDown(t, e), this.emitFumes(e, r.burbujeo * r.alpha), t >= _.charco && this.drops.count === 0
    }
    manchaHuevo(e) {
      let r = this.floorG,
        i = this.ctx.fx.camX;
      r.clear();
      if (e >= 2.4) return;
      let o = e < 1.7 ? 1 : 1 - (e - 1.7) / .7,
        a = 1 - Math.pow(1 - Math.min(1, e / .18), 2),
        R = this.radio * .9 * a * (this.huevoChico ? .65 : 1),
        c = this.target;
      this.lobulos ??= Array.from({ length: 6 }, (e, t) => ({ ang: t / 6 * Math.PI * 2 + Math.random() * .6, lejos: .5 + Math.random() * .25, tam: .35 + Math.random() * .2 }));
      d(r, c, R, i, 16777215, .9 * o);
      for (let e of this.lobulos) d(r, { x: c.x + Math.cos(e.ang) * R * e.lejos, z: c.z + Math.sin(e.ang) * R * e.lejos }, R * e.tam, i, 16777215, .9 * o);
      d(r, c, R * .3, i, 16763904, .95 * o), d(r, { x: c.x - R * .08, z: c.z + R * .06 }, R * .1, i, 16775370, .9 * o)
    }
    cascaron() {
      let e = t(this.target.x, this.target.z, this.ctx.fx.camX),
        n = e.scale,
        r = this.ctx.fx,
        i = s();
      for (let t = 0; t < 14; t++) {
        let a = t / 14 * Math.PI * 2 + Math.random() * .3,
          o = (80 + Math.random() * 90) * n;
        r.particles.spawn({
          texture: i.drop || i.disc,
          x: e.sx,
          y: e.sy - 4 * n,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .45 - 90 * n,
          gravity: 520 * n,
          drag: 1.4,
          life: .42,
          scaleFrom: .09 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: t % 4 ? 16777215 : 16763904,
          depthScale: n
        })
      }
      for (let t = 0; t < 6; t++) {
        let a = Math.random() * Math.PI * 2,
          o = (60 + Math.random() * 60) * n;
        r.particles.spawn({
          texture: i.rock || i.disc,
          x: e.sx,
          y: e.sy - 8 * n,
          vx: Math.cos(a) * o,
          vy: -120 * n - Math.random() * 60 * n,
          gravity: 600 * n,
          drag: 1,
          life: .5,
          scaleFrom: .35 * n,
          scaleTo: .25 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: 10,
          tint: 16775399,
          depthScale: n
        })
      }
    }
    explode() {
      if (this.esHuevo) {
        this.cascaron();
        return
      }
      let e = t(this.target.x, this.target.z, this.ctx.fx.camX),
        n = e.scale,
        r = this.ctx.fx;
      r.particles.spawn({
        texture: s().glow,
        x: e.sx,
        y: e.sy - 10 * n,
        life: .3,
        scaleFrom: this.radio * .015 * n,
        scaleTo: this.radio * .03 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: P.glow,
        blend: `add`,
        depthScale: n,
        stretch: 1.4
      }), m(r, {
        x: e.sx,
        y: e.sy,
        radius: this.radio * n * 1.25,
        depth: n,
        count: F.cloudPuffs,
        life: F.cloudLife,
        alpha: F.cloudAlpha
      });
      for (let t = 0; t < 6; t++) f(r, {
        x: e.sx + (Math.random() - .5) * this.radio * n,
        y: e.sy - Math.random() * 30 * n,
        tamano: this.radio * .011 * n,
        vida: .9 + Math.random() * .6,
        alfa: .22,
        profundidad: n,
        vx: (Math.random() - .5) * 60 * n,
        vy: -(20 + Math.random() * 30) * n
      });
      for (let e = 0; e < F.globs; e++) {
        let e = Math.random() * Math.PI * 2,
          t = this.radio * (.55 + Math.random() * .4),
          n = 50 + Math.random() * 90;
        this.drops.add({
          x: this.target.x + Math.cos(e) * t,
          z: this.target.z + Math.sin(e) * t,
          h: 6 + Math.random() * 20,
          vx: Math.cos(e) * n,
          vz: Math.sin(e) * n,
          vh: 160 + Math.random() * 180,
          size: 2 + Math.random() * 3.2
        })
      }
    }
    drawWarning(e, t, n = 0) {
      let r = this.floorG,
        i = this.ctx.fx.camX;
      r.clear();
      let a = .5 + .5 * Math.sin(this.t * 22);
      if (this.esHuevo) {
        d(r, this.target, this.radio, i, 16775382, .16 + .2 * e), l(r, this.target, this.radio, i, {
          width: 2,
          color: 16763904,
          alpha: .45 + .35 * e * (.6 + .4 * a)
        });
        t && d(r, t, 8 * (1 - .4 * Math.min(1, n / 110)), i, 0, .3 - .12 * Math.min(1, n / 110));
        return
      }
      if (d(r, this.target, this.radio, i, P.warnFill, .12 + .2 * e), l(r, this.target, this.radio, i, {
          width: 2,
          color: P.warn,
          alpha: .35 + .4 * e * (.6 + .4 * a)
        }), d(r, this.target, this.radio * (.18 + .4 * e * e), i, P.shadow, .25 + .35 * e), t) {
        let e = Math.min(1, n / 110);
        d(r, t, F.globRadius * (1.1 - .5 * e), i, P.shadow, .45 - .22 * e)
      }
    }
    drawGlow(e, t, n, r) {
      this.glow.visible = n > .5, this.glow.position.set(e, t), this.glow.scale.set(n * F.globGlow / 64), this.glow.alpha = r * .6 * (.85 + .15 * Math.sin(this.t * 20))
    }
    drawTrail(e) {
      let t = this.ctx.fx.camX,
        n = this.samples.map((e, n) => {
          let r = u(e.pos, t, e.altura),
            i = n / Math.max(1, this.samples.length - 1);
          return {
            x: r.x,
            y: r.y,
            hw: F.globRadius * F.trailWidth * r.scale * (1 - .35 * i)
          }
        });
      this.trail.draw(n, this.t, e)
    }
    drawCrown(e) {
      if (e > A) {
        this.crownBack.hide(), this.crownFront.hide();
        return
      }
      let n = O(e),
        r = this.ctx.fx.camX,
        i = t(this.target.x, this.target.z, r),
        a = t(this.target.x, this.target.z + this.radio, r),
        o = t(this.target.x, this.target.z - this.radio, r),
        s = this.radio * i.scale,
        c = Math.max(2, (o.sy - a.sy) / 2),
        l = this.radio * F.crownHeight * i.scale,
        u = {
          x: i.sx,
          y: i.sy,
          rx: s,
          ry: c,
          h: l * n.alto,
          hMax: l,
          rotura: n.rotura,
          time: this.t,
          alpha: n.alpha
        };
      this.crownBack.draw(u), this.crownFront.draw(u), !this.tipsSpawned && n.rotura > .2 && (this.tipsSpawned = !0, this.spikeDrops(l / i.scale))
    }
    spikeDrops(e) {
      for (let t = 0; t < 11; t++) {
        let n = (t * Math.PI * 2 - this.crownSeed) / 11,
          r = this.radio * 1.15;
        this.drops.add({
          x: this.target.x + Math.cos(n) * r,
          z: this.target.z + Math.sin(n) * r,
          h: e * 1.2,
          vx: Math.cos(n) * (40 + Math.random() * 40),
          vz: Math.sin(n) * (40 + Math.random() * 40),
          vh: 60 + Math.random() * 80,
          size: 2.5 + Math.random() * 2
        })
      }
    }
    drawJet(e) {
      let n = (e - F.jetFrom) / F.jet;
      if (n <= 0 || n >= 1) {
        this.jet.hide();
        return
      }
      let i = t(this.target.x, this.target.z, this.ctx.fx.camX),
        a = n < .4 ? r(n / .4) : 1 - r((n - .4) / .6);
      this.jet.draw({
        x: i.sx,
        y: i.sy,
        radius: this.radio * F.jetWidth * i.scale * (.7 + .3 * a),
        time: this.t,
        dirX: 1,
        dirY: 0,
        stretch: 1,
        bubble: 1,
        alpha: Math.min(1, (1 - n) * 4),
        domeHeight: F.jetHeight * Math.max(.05, a)
      })
    }
    drawShockRing(e) {
      let t = this.floorG;
      t.clear();
      let n = e / F.ring;
      if (n >= 1) return;
      let i = this.ctx.fx.camX,
        a = this.radio * (.3 + .7 * r(n));
      l(t, this.target, a, i, {
        width: 6 * (1 - n) + 1,
        color: P.ring,
        alpha: .85 * (1 - n)
      }), l(t, this.target, a * .8, i, {
        width: 2,
        color: P.warn,
        alpha: .4 * (1 - n)
      })
    }
    dripFrom(e, t, n) {
      for (this.acc.drip += n * F.dripRate; this.acc.drip >= 1;) --this.acc.drip, this.drops.add({
        x: e.x + (Math.random() - .5) * 10,
        z: e.z + (Math.random() - .5) * 6,
        h: Math.max(1, t - F.globRadius * .5),
        vx: (Math.random() - .5) * 30,
        vz: (Math.random() - .5) * 20,
        vh: -10 - Math.random() * 40,
        size: 1.6 + Math.random() * 2.4
      })
    }
    gasTrail(e, t, n, r) {
      for (this.acc.gas += r * F.gasRate; this.acc.gas >= 1;) {
        --this.acc.gas;
        let r = F.globRadius * n * .6;
        p(this.ctx.fx, {
          x: e - this.dir.x * r + (Math.random() - .5) * 10 * n,
          y: t - this.dir.y * r + (Math.random() - .5) * 10 * n,
          vx: -this.dir.x * 25 * n + (Math.random() - .5) * 20 * n,
          vy: -this.dir.y * 25 * n - 12 * n,
          from: .18 * n,
          to: (.45 + Math.random() * .3) * n,
          life: .6 + Math.random() * .4,
          alpha: .5,
          depth: n,
          drag: 1.8,
          front: Math.random() < .5
        })
      }
    }
    convergeGas(e, t, n, r) {
      for (this.acc.charge += r * 50; this.acc.charge >= 1;) {
        --this.acc.charge;
        let r = Math.random() * Math.PI * 2,
          i = (26 + Math.random() * 16) * n;
        p(this.ctx.fx, {
          x: e + Math.cos(r) * i,
          y: t + Math.sin(r) * i * .7,
          vx: -Math.cos(r) * i * 4,
          vy: -Math.sin(r) * i * 2.8,
          from: .25 * n,
          to: .08 * n,
          life: .22,
          alpha: .55,
          depth: n,
          drag: .5,
          front: !0,
          tint: h.light
        })
      }
    }
    mouthSpray(e, t, n) {
      let r = g().glob,
        i = this.target.x >= this.caster.x ? 1 : -1;
      this.ctx.fx.particles.burst(12, () => ({
        texture: r,
        x: e,
        y: t,
        vx: i * (60 + Math.random() * 120) * n,
        vy: -(40 + Math.random() * 120) * n,
        gravity: 700 * n,
        life: .3 + Math.random() * .2,
        scaleFrom: (.08 + Math.random() * .12) * n,
        scaleTo: .05 * n,
        alphaFrom: 1,
        alphaTo: .6,
        faceVelocity: !0,
        stretch: .8,
        depthScale: n
      }));
      for (let r = 0; r < 6; r++) p(this.ctx.fx, {
        x: e,
        y: t,
        vx: i * (40 + Math.random() * 60) * n,
        vy: -(10 + Math.random() * 40) * n,
        from: .2 * n,
        to: .6 * n,
        life: .7,
        alpha: .5,
        depth: n,
        drag: 2,
        front: r % 2 == 0
      });
      f(this.ctx.fx, {
        x: e,
        y: t,
        tamano: .5 * n,
        vida: .25,
        alfa: .6,
        profundidad: n
      })
    }
    rainDown(e, t) {
      if (!(e < F.rainFrom || e > F.rainTo))
        for (this.acc.rain += t * (F.rain / (F.rainTo - F.rainFrom)); this.acc.rain >= 1;) {
          --this.acc.rain;
          let e = Math.random() * Math.PI * 2,
            t = Math.sqrt(Math.random()) * this.radio * 1.15;
          this.drops.add({
            x: this.target.x + Math.cos(e) * t,
            z: this.target.z + Math.sin(e) * t,
            h: 150 + Math.random() * 120,
            vx: (Math.random() - .5) * 20,
            vz: (Math.random() - .5) * 10,
            vh: -40 - Math.random() * 60,
            size: 1.2 + Math.random() * 1.8
          })
        }
    }
    emitFumes(e, n) {
      for (this.acc.fume += e * F.fumeRate * n; this.acc.fume >= 1;) {
        --this.acc.fume;
        let e = Math.random() * Math.PI * 2,
          n = Math.sqrt(Math.random()) * this.radio * .8,
          r = t(this.target.x + Math.cos(e) * n, this.target.z + Math.sin(e) * n, this.ctx.fx.camX),
          i = r.scale;
        p(this.ctx.fx, {
          x: r.sx,
          y: r.sy - 2 * i,
          vx: (Math.random() - .5) * 12 * i,
          vy: -(18 + Math.random() * 18) * i,
          lift: -14 * i,
          from: .15 * i,
          to: (.5 + Math.random() * .3) * i,
          life: 1.3 + Math.random() * .7,
          alpha: .42,
          depth: i,
          drag: .8,
          front: Math.random() < .25
        }), Math.random() < .12 && f(this.ctx.fx, {
          x: r.sx,
          y: r.sy - 6 * i,
          tamano: .35 * i,
          vida: .6,
          alfa: .3,
          profundidad: i,
          vx: 0,
          vy: -20 * i
        })
      }
    }
    splatAtMouth() {
      for (let e = 0; e < 6; e++) this.drops.add({
        x: this.origin.x + (Math.random() - .5) * 8,
        z: this.origin.z + (Math.random() - .5) * 6,
        h: _.alturaBoca,
        vx: (Math.random() - .5) * 60,
        vz: (Math.random() - .5) * 30,
        vh: 40 + Math.random() * 80,
        size: 3 + Math.random() * 2
      })
    }
  };

function L(e, t, r, i, a) {
  let o = new b(e, t, r, S(e, t, r, i));
  return a?.(o), n(e).add(o), !0
}
var R = {
  ...e,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= o(e) + (e.radio ?? 44) * .5,
    lead: (e, t) => C(t)
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: w(S, e => e.radio ?? 44, .24, y)
};
export {
  R as
  default
};
