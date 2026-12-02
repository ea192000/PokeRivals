import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  _r as t,
  ja as n
} from "/js/rules/regions.js";
import {
  gt as r,
  l as i,
  o as a
} from "/js/game/curves.js";
import {
  l as o,
  s
} from "/js/engine/filter.js";
import {
  f as c,
  t as l
} from "/js/game/textures.js";
import {
  n as u
} from "/js/engine/canvas-renderer.js";
import {
  r as d,
  t as f
} from "/js/game/floor-shapes.js";
import {
  n as p
} from "/js/game/visual-random.js";
import {
  n as m,
  t as h
} from "/js/effects/rock-art.js";
import {
  i as g,
  n as _,
  r as v
} from "/js/effects/rock-mesh.js";
import {
  t as y
} from "/js/effects/ground-break-art.js";
import {
  i as b,
  o as x
} from "/js/rules/arc-rule.js";
import {
  a as S,
  r as C,
  t as w
} from "/js/effects/rock-throw-shared.js";
import {
  t as T
} from "/js/effects/thrown.js";
import {
  n as E,
  r as D,
  t as O
} from "/js/effects/rock-debris.js";
var k = {
    rock: 13,
    spin: 9,
    embed: .07,
    hold: .1,
    crater: 1.4,
    craterFade: .5,
    gravity: 1100,
    bounce: .34,
    dustRate: 70,
    chipRate: 12,
    streakRate: 40
  },
  A = class {
    ctx;
    regla;
    target;
    origin;
    flight;
    radio;
    seed = Math.floor(Math.random() * 1e3);
    floorG = new u;
    ground = new y;
    rock;
    pieces = new o;
    chips = new o;
    bodies = [];
    acc = {
      dust: 0,
      chip: 0,
      streak: 0
    };
    phase = `carga`;
    t = 0;
    landedAt = 0;
    rot = Math.random() * 6.28;
    split = !1;
    last = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.target = t.target, this.radio = t.radio, this.origin = t.origin, this.flight = t.flight, this.chica = t.move?.id === `rock-blast`, this.tam = k.rock * (this.chica ? .5 : 1), this.pullBurst(), this.rock = new _(v(`roca`, this.seed)), this.pieces.sortableChildren = !0, e.fx.floor.addChild(this.floorG, this.ground.mesh), e.fx.world.addChild(this.rock.mesh, this.pieces, this.chips)
    }
    update(e) {
      return this.t += e, this.phase === `carga` && this.updateCharge(), this.phase === `vuelo` && this.updateFlight(e), this.stepBodies(e), this.draw(), this.phase === `cayo` ? this.t - this.landedAt >= k.crater && this.bodies.length === 0 : this.phase === `cancelada` && this.bodies.length === 0
    }
    destroy() {
      this.floorG.destroy(), this.ground.destroy(), this.rock.destroy();
      for (let e of this.bodies) e.piece?.destroy();
      this.pieces.destroy({
        children: !0
      }), this.chips.destroy({
        children: !0
      })
    }
    updateCharge() {
      if (this.regla.cancelada) {
        let e = w.alturaMano * a(Math.min(1, this.t / w.carga));
        this.gravel(this.origin, this.tam, 4, .6, e), this.puffs(this.origin, this.tam, 3), this.phase = `cancelada`
      } else this.regla.fase !== `carga` && (this.phase = `vuelo`)
    }
    rockAt() {
      if (this.phase === `carga`) {
        let e = Math.min(1, this.t / w.carga);
        return {
          pos: this.origin,
          altura: w.alturaMano * a(e),
          grow: .35 + .65 * a(Math.min(1, e * 1.6))
        }
      }
      if (this.phase === `vuelo`) {
        let e = Math.min(1, (this.regla.t - w.carga) / this.flight);
        return {
          ...S(this.origin, this.target, e),
          grow: 1
        }
      }
      return null
    }
    updateFlight(e) {
      let t = Math.min(1, (this.regla.t - w.carga) / this.flight),
        n = S(this.origin, this.target, t),
        r = d(n.pos, this.ctx.fx.camX, n.altura);
      this.rot += k.spin * e, this.last && e > 0 && this.trail(r, (r.x - this.last.x) / e, (r.y - this.last.y) / e, n, e), this.last = {
        x: r.x,
        y: r.y
      }, (this.regla.fase === `piso` || this.regla.fase === `fin`) && this.land()
    }
    trail(e, t, n, r, i) {
      let a = e.scale,
        o = l(),
        s = this.tam * a;
      for (this.acc.dust += i * k.dustRate; this.acc.dust >= 1;) --this.acc.dust, this.ctx.fx.smoke.spawn({
        texture: o.puff,
        x: e.x + (Math.random() - .5) * s,
        y: e.y + (Math.random() - .5) * s,
        vx: -t * .08,
        vy: -n * .08 + 10 * a,
        drag: 2,
        life: .3 + Math.random() * .25,
        scaleFrom: .1 * a,
        scaleTo: (.24 + Math.random() * .1) * a,
        alphaFrom: .5,
        alphaTo: 0,
        tint: Math.random() < .3 ? h.dustDark : h.dust,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: a
      });
      for (this.acc.streak += i * k.streakRate; this.acc.streak >= 1;) --this.acc.streak, this.ctx.fx.particles.spawn({
        texture: o.streak,
        x: e.x - t * .02 + (Math.random() - .5) * s,
        y: e.y - n * .02 + (Math.random() - .5) * s,
        vx: t * .3,
        vy: n * .3,
        drag: 6,
        life: .1 + Math.random() * .06,
        scaleFrom: .22 * a,
        scaleTo: .08 * a,
        alphaFrom: .4,
        alphaTo: 0,
        tint: 16774886,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: a
      });
      for (this.acc.chip += i * k.chipRate; this.acc.chip >= 1;) --this.acc.chip, this.gravel(r.pos, this.tam * .5, 1, .25, r.altura)
    }
    land() {
      this.phase = `cayo`, this.landedAt = this.regla.landedAt, this.ctx.fx.shake(this.chica ? 3 : 6, .2), this.dustRing(this.target, this.radio), this.gravel(this.target, this.tam, 10, 1.1, this.tam * .4)
    }
    splitRock() {
      this.split = !0;
      let e = this.tam;
      // Rock Throw: breaks into splinters on touching the floor, without big pieces that bounce spinning
      if (this.chica) return this.gravel(this.target, e, 8, .8, e * .3), this.puffs(this.target, e, 4);
      for (let t = 0; t < 3; t++) {
        let n = this.rot + t / 3 * Math.PI * 2 + Math.random() * .6,
          r = 30 + Math.random() * 40,
          i = new _(v(`roca`, this.seed + 17 + t));
        this.pieces.addChild(i.mesh), this.bodies.push({
          x: this.target.x + Math.cos(n) * e * .35,
          z: this.target.z + Math.sin(n) * e * .2,
          h: e * .25,
          vx: Math.cos(n) * r,
          vz: Math.sin(n) * 25,
          vh: 90 + Math.random() * 80,
          rot: this.rot,
          spin: (Math.random() - .5) * 10,
          age: 0,
          life: .5 + Math.random() * .25,
          size: e * .42,
          bounces: 0,
          piece: i,
          yaw: Math.random() * 6.28
        })
      }
      this.puffs(this.target, e, 4)
    }
    gravel(t, n, r, i, a) {
      let o = m();
      for (let c = 0; c < r; c++) {
        let r = Math.random() * Math.PI * 2,
          c = (60 + Math.random() * 110) * i,
          l = new s(p(o) ?? e.WHITE);
        l.anchor.set(.5), this.chips.addChild(l), this.bodies.push({
          x: t.x + Math.cos(r) * n * .5,
          z: t.z + Math.sin(r) * n * .5,
          h: a,
          vx: Math.cos(r) * c,
          vz: Math.sin(r) * c,
          vh: (140 + Math.random() * 200) * i,
          rot: Math.random() * 6.28,
          spin: (Math.random() - .5) * 16,
          age: 0,
          life: .55 + Math.random() * .35,
          size: 1.4 + Math.random() * 1.8,
          bounces: 0,
          sprite: l
        })
      }
    }
    stepBodies(e) {
      for (let t = this.bodies.length - 1; t >= 0; t--) {
        let n = this.bodies[t];
        D(n, e, k, e => this.puffs({
          x: e.x,
          z: e.z
        }, e.size, 1)) || this.bodies.splice(t, 1)
      }
    }
    dustRing(e, t) {
      let r = l(),
        i = this.ctx.fx.camX;
      for (let a = 0; a < 20; a++) {
        let o = a / 20 * Math.PI * 2 + Math.random() * .4,
          s = n(e.x + Math.cos(o) * t * .35, e.z + Math.sin(o) * t * .35, i),
          c = n(e.x + Math.cos(o) * t * 1.05, e.z + Math.sin(o) * t * 1.05, i),
          l = s.scale,
          u = 2.2 + Math.random() * 1.2,
          d = Math.sin(o) < -.2;
        (d ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: r.puff,
          x: s.sx,
          y: s.sy - 3 * l,
          vx: (c.sx - s.sx) * u,
          vy: (c.sy - s.sy) * u - 12 * l,
          drag: 3.4,
          life: .5 + Math.random() * .35,
          scaleFrom: .16 * l,
          scaleTo: (.42 + Math.random() * .16) * l,
          alphaFrom: d ? .55 : .75,
          alphaTo: 0,
          tint: Math.random() < .35 ? h.dustDark : h.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.6,
          depthScale: l
        })
      }
      this.puffs(e, t * .7, 6)
    }
    puffs(e, t, r) {
      let i = l(),
        a = n(e.x, e.z, this.ctx.fx.camX),
        o = a.scale;
      this.ctx.fx.smoke.burst(r, () => ({
        texture: i.puff,
        x: a.sx + (Math.random() - .5) * t * o,
        y: a.sy - (2 + Math.random() * t * .5) * o,
        vx: (Math.random() - .5) * 30 * o,
        vy: -(14 + Math.random() * 20) * o,
        drag: 1.4,
        life: .7 + Math.random() * .4,
        scaleFrom: .16 * o,
        scaleTo: (.4 + Math.random() * .2) * o,
        alphaFrom: .55,
        alphaTo: 0,
        tint: h.dust,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: o
      }))
    }
    pullBurst() {
      let t = n(this.origin.x, this.origin.z, this.ctx.fx.camX),
        r = t.scale,
        i = m();
      this.ctx.fx.particles.burst(7, n => {
        let a = Math.random() * Math.PI * 2,
          o = (4 + Math.random() * 8) * r,
          s = (.1 + Math.random() * .08) * r;
        return {
          texture: i[n % i.length] ?? e.WHITE,
          x: t.sx + Math.cos(a) * o,
          y: t.sy + Math.sin(a) * o * .45,
          vx: Math.cos(a) * 30 * r,
          vy: -(110 + Math.random() * 120) * r,
          gravity: 600 * r,
          life: .35 + Math.random() * .15,
          scaleFrom: s,
          scaleTo: s * .8,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: r
        }
      }), this.puffs(this.origin, 10, 3)
    }
    draw() {
      let e = this.ctx.fx.camX;
      if (this.floorG.clear(), this.rock.hide(), this.phase === `cancelada`) {
        this.ground.draw(this.pits(), e);
        for (let t of this.bodies) E(t, e);
        return
      }
      this.drawFloor(e);
      let t = this.rockAt(),
        r = this.rot * .45;
      if (t) {
        let i = n(t.pos.x, t.pos.z, e),
          o = this.tam * i.scale * t.grow,
          s = this.phase === `carga` ? a(Math.min(1, this.t / (w.carga * .45))) : 1;
        this.rock.draw({
          floorX: i.sx,
          floorY: i.sy,
          unit: o,
          height: t.altura * i.scale + o * (-1 + 1.65 * s),
          rot: g(r, this.rot),
          soil: this.phase === `carga` ? .8 : .3,
          dust: .45
        })
      } else if (this.phase === `cayo`) {
        let t = this.t - this.landedAt;
        if (!this.split && t >= (this.chica ? 0 : k.embed + k.hold) && this.splitRock(), !this.split) {
          let o = n(this.target.x, this.target.z, e),
            s = this.tam * o.scale,
            c = a(i(t, 0, k.embed)),
            l = Math.sin(Math.min(1, t / k.embed) * Math.PI);
          this.rock.draw({
            floorX: o.sx,
            floorY: o.sy,
            unit: s,
            height: s * (.65 - .35 * c),
            rot: g(r, this.rot),
            scale: [1 + .1 * l, 1 - .16 * l, 1 + .1 * l],
            flash: .5 * (1 - i(t, 0, .12)),
            soil: .6
          })
        }
      }
      for (let t of this.bodies) t.piece && O(t, e);
      for (let t of this.bodies) t.piece || E(t, e)
    }
    pits() {
      let e = [],
        t = Math.min(1, this.t / (w.carga * .45)),
        n = 1 - i(this.t, w.carga + .3, w.carga + .8);
      if (e.push({
          at: this.origin,
          radius: this.tam * 1.3,
          open: a(t),
          crater: .5 * t,
          heave: t,
          glow: 1 - t * .7,
          seed: this.seed * .13,
          fade: n
        }), this.phase === `cayo`) {
        let t = this.t - this.landedAt,
          n = a(i(t, 0, .1)),
          r = 1 - i(t, k.crater - k.craterFade, k.crater);
        e.push({
          at: this.target,
          radius: this.radio * .85,
          open: n,
          crater: .75 * n,
          heave: n,
          glow: 1 - i(t, .04, .35),
          seed: this.seed * .29 + 5,
          fade: r
        })
      }
      return e
    }
    drawFloor(e) {
      let t = this.floorG,
        n = this.rockAt();
      if (n) {
        let r = 1 - Math.min(1, n.altura / 60),
          i = this.tam * n.grow * (.7 + .3 * r);
        f(t, n.pos, i * 1.3, e, 2759954, .08 + .1 * r), f(t, n.pos, i * .85, e, 2759954, .12 + .18 * r)
      }
      if (this.phase === `vuelo`) {
        let n = Math.min(1, (this.regla.t - w.carga) / this.flight);
        f(t, this.target, this.radio * (.45 + .55 * n), e, 2759954, .08 + .14 * n), f(t, this.target, this.radio * (.25 + .4 * n), e, 2759954, .08 + .16 * n)
      }
      this.ground.draw(this.pits(), e)
    }
  };

function j(e, t, n, i, a) {
  let o = new b(e, t, n, x(e, t, n, i));
  return a?.(o), r(e).add(o), !0
}
var M = {
  ...t,
  cast: (e, t, n, r) => j(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= c(e) + (e.radio ?? 24) * .5,
    lead: (e, t) => C(t)
  },
  cast: (e, t, n, r) => j(e, t, n, r, t => e.fx.add(new A(e, t))),
  indicator: T(x, e => e.radio ?? 24, .24, w.contacto)
};
export {
  M as
  default
};
