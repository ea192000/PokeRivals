import { azarConSemilla as i } from "/js/arenas/common/pixels.js";
import {
  ei as e,
  ja as t
} from "/js/rules/regions.js";
import {
  l as n,
  o as r,
  t as a
} from "/js/game/curves.js";
import {
  s as o
} from "/js/engine/filter.js";
import {
  t as s
} from "/js/game/textures.js";
import {
  n as c
} from "/js/engine/canvas-renderer.js";
import {
  n as l,
  t as u
} from "/js/game/floor-shapes.js";
import {
  St as d
} from "/js/rules/rules.js";
import "/js/game/lightning-path.js";
import {
  n as f
} from "/js/game/paralysis.js";
import {
  n as p
} from "/js/game/electric-arcs.js";
import {
  n as m
} from "/js/effects/charge-shared.js";
import {
  c as h,
  i as g,
  n as _,
  o as v
} from "/js/effects/electric-kit.js";
import {
  zoneScale
} from "/js/effects/range.js";
var y = {
    shellArcs: 7,
    flicker: .05,
    halfShell: 4,
    halfTrail: 3.2,
    halfBurst: 6.5,
    halfRecoil: 3.6,
    halo: 3.2,
    trailArcs: 4,
    trailLen: 58,
    sparks: 90,
    burstArcs: 9,
    burstReach: 60,
    burst: .34,
    recoilArcs: 6,
    recoil: .4
  },
  b = class extends m {
    floorG = new c;
    bolts;
    burstBolts;
    halo;
    burstGlow;
    host;
    rng = i(Math.floor(Math.random() * 1e9));
    time = 0;
    flickerAt = -1;
    shell = [];
    burstAt = null;
    burstStart = -1;
    burstArcs = [];
    recoilStart = -1;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.zone = zoneScale(this.caster), this.host = this.caster.container.parent ?? e.fx.world;
      let n = s();
      this.halo = new o(n.glow), this.burstGlow = new o(n.glow);
      for (let e of [this.halo, this.burstGlow]) e.anchor.set(.5), e.blendMode = `add`, e.tint = _.glow, e.visible = !1;
      this.burstGlow.tint = _.yellow, e.fx.floor.addChild(this.floorG), this.host.addChild(this.halo), this.bolts = new p(this.host, 20), e.fx.world.addChild(this.burstGlow), this.burstBolts = new p(e.fx.world, 10)
    }
    update(e) {
      this.time += e, this.floorG.clear();
      let t = this.regla.fase;
      (t === `carrera` || t === `impacto`) && this.caster.isAlive && this.caster.reproject();
      let r = Math.floor(this.time / y.flicker) * 7;
      this.bolts.begin(r), this.burstBolts.begin(r);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      if (this.ahogado) return !0;
      switch (t) {
        case `aviso`:
          this.drawCarga(e);
          break;
        case `carrera`:
          this.drawShell(1), this.drawTrail(), this.emitCrackle(e, y.sparks), this.ctx.fx.shake(1.4, .1);
          break;
        case `impacto`:
          this.drawShell(1 - .6 * n(this.t, 0, d.impacto));
          break;
        case `recupera`:
          this.drawShell(.4 * (1 - n(this.t, 0, this.regla.recuperaPor)))
      }
      let i = this.drawBurst(),
        a = this.drawRecoil(e);
      return t === `fin` && this.soltarOyente(), t === `fin` && !i && !a
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy(), this.bolts.destroy(), this.burstBolts.destroy(), this.halo.destroy(), this.burstGlow.destroy()
    }
    alFase(e, t, n) {
      switch (e) {
        case `ahogo`:
          this.halo.visible = !1, this.ahogado = !0;
          break;
        case `carrera`:
          this.ctx.fx.flash(_.flash, .08, .08);
          break;
        case `golpe`: {
          if (!t) break;
          let e = f(this.caster),
            n = f(t);
          this.startBurst((e.x + n.x) / 2, (e.y + n.y) / 2, this.caster.depthScale, 1), this.ctx.fx.shake(10, .34), this.ctx.fx.flash(_.flash, .3, .14);
          break
        }
        case `fallo`: {
          let e = f(this.caster);
          this.startBurst(e.x, e.y, this.caster.depthScale, .45);
          break
        }
        case `retroceso`: {
          this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `${n}`, _.ring, this.caster.depthScale * .85), this.recoilStart = this.time, this.caster.flashTint(16777215, .22);
          let e = f(this.caster);
          v(this.ctx, e.x, e.y, e.hw, this.caster.depthScale, 22), this.ctx.fx.shake(4, .14);
          break
        }
        case `fin`:
          this.halo.visible = !1
      }
    }
    drawCarga(e) {
      let t = n(this.t, 0, d.carga);
      this.drawShell(r(t));
      let i = this.ctx.fx.camX,
        a = .3 + .3 * Math.abs(Math.sin(this.time * 24));
      u(this.floorG, this.caster.pos, (14 + 8 * t) * this.zone, i, _.glow, .25 * t), l(this.floorG, this.caster.pos, (18 + 10 * t) * this.zone, i, {
        width: 1.5,
        color: _.ring,
        alpha: a * t
      }), this.emitCrackle(e, 40 + 60 * t)
    }
    screenDir() {
      let e = this.ctx.fx.camX,
        n = t(this.pos.x, this.pos.z, e),
        r = t(this.pos.x + this.dir.x * 10, this.pos.z + this.dir.z * 10, e),
        i = Math.hypot(r.sx - n.sx, r.sy - n.sy) || 1;
      return {
        x: (r.sx - n.sx) / i,
        y: (r.sy - n.sy) / i
      }
    }
    drawShell(e) {
      if (!this.caster.isAlive || e <= .01) {
        this.halo.visible = !1;
        return
      }
      let t = f(this.caster),
        n = this.caster.depthScale;
      this.time >= this.flickerAt && (this.flickerAt = this.time + y.flicker, this.shell = h(this.rng, t, y.shellArcs, 1.1 + .25 * e)), g(this.bolts, this.shell, y.halfShell * n, e), this.bolts.setZ(-this.caster.z + .003), this.halo.visible = !0, this.halo.position.set(t.x, t.y), this.halo.scale.set(t.hw * y.halo / 64, t.hh * y.halo * .9 / 64), this.halo.alpha = (.45 + .15 * Math.sin(this.time * 40)) * e, this.halo.zIndex = -this.caster.z - .001
    }
    drawTrail() {
      let t = f(this.caster),
        n = this.caster.depthScale,
        r = this.screenDir(),
        i = Math.min(1, e(this.origin, this.pos) / 40),
        a = [];
      for (let e = 0; e < y.trailArcs; e++) {
        let e = (this.rng() - .5) * t.hh * 1.4,
          o = {
            x: t.x - r.x * t.hw * .6 - r.y * e * .3,
            y: t.y - r.y * t.hw * .6 + e * .5
          },
          s = y.trailLen * n * i * (.6 + this.rng() * .5),
          c = {
            x: o.x - r.x * s + (this.rng() - .5) * 10 * n,
            y: o.y - r.y * s + (this.rng() - .5) * 14 * n
          };
        a.push({
          a: o,
          b: c
        })
      }
      g(this.bolts, a, y.halfTrail * n, .85)
    }
    startBurst(e, t, n, r) {
      this.burstAt = {
        x: e,
        y: t,
        s: n * r
      }, this.burstStart = this.time;
      let i = y.burstReach * n * r,
        a = Math.max(3, Math.round(y.burstArcs * r));
      this.burstArcs = Array.from({
        length: a
      }, (n, r) => {
        let o = r / a * Math.PI * 2 + (this.rng() - .5) * .6,
          s = i * (.65 + this.rng() * .35);
        return {
          a: {
            x: e,
            y: t
          },
          b: {
            x: e + Math.cos(o) * s,
            y: t + Math.sin(o) * s * .75
          }
        }
      }), v(this.ctx, e, t, 8 * n, n, 40 * r, 1.4);
      let o = s();
      this.ctx.fx.particles.spawn({
        texture: o.ring,
        x: e,
        y: t,
        life: .3,
        scaleFrom: i / 64 * .3,
        scaleTo: i / 64 * 1.6,
        alphaFrom: .9,
        alphaTo: 0,
        tint: _.ring,
        blend: `add`,
        depthScale: n
      })
    }
    drawBurst() {
      let e = this.burstAt;
      if (!e) return !1;
      let t = this.time - this.burstStart,
        n = a(t / y.burst);
      if (n >= 1) return this.burstGlow.visible = !1, !1;
      let i = 1 - n;
      return g(this.burstBolts, this.burstArcs, y.halfBurst * e.s, i * i * 1.2, r(a(t / .06))), this.burstGlow.visible = !0, this.burstGlow.position.set(e.x, e.y), this.burstGlow.scale.set(y.burstReach * 2.2 * e.s * (.6 + .4 * r(n * 3)) / 128), this.burstGlow.alpha = .85 * i, !0
    }
    drawRecoil(e) {
      if (this.recoilStart < 0) return !1;
      let t = this.time - this.recoilStart;
      if (t >= y.recoil || !this.caster.isAlive) return !1;
      let n = 1 - t / y.recoil,
        r = f(this.caster),
        i = this.caster.depthScale;
      return g(this.bolts, h(this.rng, r, y.recoilArcs, .8), y.halfRecoil * i, n), this.bolts.setZ(-this.caster.z + .003), this.rng() < e * 30 && v(this.ctx, r.x, r.y, r.hw, i, 3), !0
    }
    emitCrackle(e, t) {
      if (!this.caster.isAlive) return;
      this.acc += e * t;
      let n = Math.floor(this.acc);
      if (n <= 0) return;
      this.acc -= n;
      let r = f(this.caster);
      v(this.ctx, r.x, r.y, r.hw * 1.6, this.caster.depthScale, n, .7)
    }
  };
export {
  b as t
};
