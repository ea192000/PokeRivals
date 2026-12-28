import { azarConSemilla as l } from "/js/arenas/common/pixels.js";
import {
  $n as e,
  Ta as t,
  ja as n
} from "/js/rules/regions.js";
import {
  $ as r,
  Gt as i,
  gt as a,
  ht as o,
  l as s,
  o as c,
  t as u,
  v as d,
  vt as f,
  y as p,
  yt as m
} from "/js/game/curves.js";
import {
  s as h
} from "/js/engine/filter.js";
import {
  t as g
} from "/js/game/textures.js";
import {
  n as _
} from "/js/engine/canvas-renderer.js";
import {
  r as v
} from "/js/game/indicator-shapes.js";
import {
  n as y,
  t as b
} from "/js/game/floor-shapes.js";
import {
  Dt as x,
  bt as S,
  wt as C
} from "/js/rules/rules.js";
import {
  a as w
} from "/js/game/lightning-path.js";
import {
  n as T
} from "/js/game/paralysis.js";
import {
  n as E
} from "/js/game/thunder-shaders.js";
import {
  n as D,
  t as O
} from "/js/game/electric-arcs.js";
import {
  a as k,
  c as A,
  i as j,
  n as M,
  o as N,
  s as P
} from "/js/effects/electric-kit.js";
var F = {
    shellArcs: 6,
    flicker: .05,
    bolts: 8,
    halfShell: 3.6,
    halfBolt: 6.5,
    halfGround: 4.5,
    bolt: .38,
    floorArcs: 7,
    dome: 1.1,
    domeLife: .24,
    cool: .45,
    hold: .8,
    fade: .9
  },
  I = class {
    ctx;
    regla;
    caster;
    soltarOyente;
    ahogada = !1;
    floorG = new _;
    shellBolts;
    bodyBolts;
    groundBolts;
    halo;
    dome;
    scorch;
    host;
    rng = l(Math.floor(Math.random() * 1e9));
    trazas;
    t = 0;
    time = 0;
    flickerAt = -1;
    shell = [];
    bolts = [];
    ground = [];
    releasedAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.radio = t.radio, this.caster = t.caster, this.host = t.caster.container.parent ?? e.fx.world, this.trazas = w(l(Math.floor(Math.random() * 1e9)), this.radio), this.scorch = new E(Math.random() * 50);
      let n = g();
      this.halo = new h(n.glow), this.dome = new h(n.glow);
      for (let e of [this.halo, this.dome]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.halo.tint = M.glow, this.dome.tint = M.yellow, e.fx.floor.addChild(this.scorch.mesh, this.floorG), this.host.addChild(this.halo), this.shellBolts = new D(this.host, F.shellArcs), e.fx.world.addChild(this.dome), this.bodyBolts = new D(e.fx.world, F.bolts, void 0, {
        ...O,
        tramos: 11,
        probRama: .7,
        probRamita: .45
      }), this.groundBolts = new D(e.fx.world, F.floorArcs), this.soltarOyente = f(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `suelta` ? this.onSuelta(e.t) : e.nombre === `ahogo` && (this.halo.visible = !1, this.ahogada = !0))
      })
    }
    get center() {
      return this.regla.center
    }
    update(e) {
      if (this.ahogada) return !0;
      this.t += e, this.time += e, this.floorG.clear();
      let t = Math.floor(this.time / F.flicker) * 3;
      return this.shellBolts.begin(t), this.bodyBolts.begin(t), this.groundBolts.begin(t), this.regla.fase === `carga` ? (this.updateCarga(e), !1) : this.drawDischarge(e)
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy(), this.shellBolts.destroy(), this.bodyBolts.destroy(), this.groundBolts.destroy(), this.halo.destroy(), this.dome.destroy(), this.scorch.destroy()
    }
    updateCarga(e) {
      let t = s(this.t, 0, S.carga),
        n = c(t);
      this.drawShell(.3 + .7 * n, 1.05 + .45 * n);
      let r = this.ctx.fx.camX,
        i = .35 + .4 * Math.abs(Math.sin(this.time * (14 + 16 * t)));
      if (b(this.floorG, this.center, this.radio, r, M.glow, .05 + .12 * t), y(this.floorG, this.center, this.radio, r, {
          width: 2,
          color: M.ring,
          alpha: i * (.4 + .6 * t)
        }), this.rng() < e * (40 + 120 * t)) {
        let e = T(this.caster);
        N(this.ctx, e.x, e.y, e.hw * 1.8, this.caster.depthScale, 3, .8)
      }
    }
    onSuelta(e) {
      this.releasedAt = e;
      let t = T(this.caster),
        n = this.caster.depthScale;
      N(this.ctx, t.x, t.y, t.hw, n, 70, 1.8), this.ctx.fx.shake(9, .32), this.ctx.fx.flash(M.flash, .45, .16)
    }
    drawShell(e, t) {
      if (!this.caster.isAlive || e <= .01) {
        this.halo.visible = !1;
        return
      }
      let n = T(this.caster),
        r = this.caster.depthScale;
      this.time >= this.flickerAt && (this.flickerAt = this.time + F.flicker, this.shell = A(this.rng, n, F.shellArcs, t)), j(this.shellBolts, this.shell, F.halfShell * r, e), this.shellBolts.setZ(-this.caster.z + .003), this.halo.visible = !0, this.halo.position.set(n.x, n.y), this.halo.scale.set(n.hw * 3.6 * t / 64, n.hh * 3.2 * t / 64), this.halo.alpha = (.45 + .2 * Math.sin(this.time * 46)) * e, this.halo.zIndex = -this.caster.z - .001
    }
    makeBolts(e, t) {
      let r = this.ctx.fx.camX,
        i = [],
        a = F.bolts,
        o = this.rng() * Math.PI * 2;
      for (let s = 0; s < a; s++) {
        let c = o + s / a * Math.PI * 2 + (this.rng() - .5) * .4,
          l = this.radio * (.82 + this.rng() * .18),
          u = n(this.center.x + Math.cos(c) * l, this.center.z + Math.sin(c) * l, r),
          d = u.sx - e.x,
          f = u.sy - e.y,
          p = Math.hypot(d, f) || 1,
          m = Math.min(t * .8, p * .3);
        i.push({
          a: {
            x: e.x + d / p * m,
            y: e.y + f / p * m
          },
          b: {
            x: u.sx,
            y: u.sy
          }
        })
      }
      return i
    }
    drawDischarge(e) {
      let t = F,
        r = this.time - this.releasedAt,
        i = this.ctx.fx.camX,
        a = x(r, this.radio),
        o = a / this.radio,
        s = Math.exp(-r / t.cool),
        l = r <= t.hold ? 0 : u((r - t.hold) / t.fade);
      this.scorch.draw({
        center: this.center,
        radio: this.radio,
        camX: i,
        heat: s,
        ring: u(1 - r / .45),
        ringR: a,
        flash: u(1 - r / .14),
        fade: l,
        alpha: .6
      }), k(this.floorG, this.trazas, this.center, i, a, s, Math.min(1, s * 1.6) * (1 - l));
      let d = n(this.center.x, this.center.z, i);
      if (r < t.bolt) {
        let s = 1 - c(u((r - t.bolt * .35) / (t.bolt * .65)));
        if (this.time >= this.flickerAt || this.bolts.length === 0) {
          this.flickerAt = this.time + t.flicker;
          let e = this.caster.isAlive ? T(this.caster) : {
            x: d.sx,
            y: d.sy - 20 * d.scale,
            hw: 10,
            hh: 10
          };
          this.bolts = this.makeBolts({
            x: e.x,
            y: e.y + e.hh * .3
          }, e.hw), this.ground = P(this.rng, this.center, this.radio * .25, this.radio, t.floorArcs, i)
        }
        if (j(this.bodyBolts, this.bolts, t.halfBolt * d.scale, s, o), j(this.groundBolts, this.ground, t.halfGround * d.scale, s * .9, o), this.caster.isAlive && this.drawShell(s, 1.5), this.rng() < e * 60) {
          let e = this.rng() * Math.PI * 2,
            t = n(this.center.x + Math.cos(e) * a, this.center.z + Math.sin(e) * a, i);
          N(this.ctx, t.sx, t.sy, 6 * t.scale, t.scale, 6, 1)
        }
      } else this.halo.visible = !1;
      let f = u(1 - r / t.domeLife);
      if (this.dome.visible = f > .02, this.dome.visible) {
        let e = this.radio * 2 * t.dome * d.scale * (.5 + .5 * c(u(r / .08)));
        this.dome.position.set(d.sx, d.sy - 18 * d.scale), this.dome.scale.set(e / 128, e * .62 / 128), this.dome.alpha = .7 * f
      }
      return l >= 1
    }
  },
  L = class {
    id = o();
    caster;
    move;
    center;
    fase = `carga`;
    t = 0;
    ctx;
    hitsAtStart;
    suelto = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? S.radio, this.center = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.tipos.includes(`electric`) && t.play(`Shock`, !0) || t.play(`Charge`, !0)
    }
    update(e) {
      return this.t += e, !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? this.ahogar() : (this.center = this.caster.pos, s(this.t, 0, S.carga) >= 1 && (this.descargar(), !0))
    }
    destroy() {
      this.soltar()
    }
    descargar() {
      this.fase = `descarga`;
      for (let e of r(this.ctx, this.caster)) {
        if (e.isInvulnerable || !C(this.center, e.pos, e.estado, this.radio)) continue;
        let n = d(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: S.empuje,
          stun: S.aturdimiento
        }, this.center);
        n && n.dano > 0 && t(this.move.paralizar ?? 0, i(this.ctx).siguiente) && p(this.ctx, e)
      }
      this.soltar(), this.emitirFase(`suelta`, this.center)
    }
    ahogar() {
      return this.fase = `ahogo`, this.emitirFase(`ahogo`), this.soltar(), !0
    }
    emitirFase(e, t) {
      m(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        en: t
      })
    }
    soltar() {
      this.suelto || (this.suelto = !0, this.caster.releaseHold(), this.caster.isAlive && (this.caster.lockControl(!1), this.caster.play(`Idle`, !0)))
    }
  };

function R(e, t, n, r, i) {
  let o = new L(e, t, n);
  return i?.(o), a(e).add(o), !0
}
var z = {
  ...e,
  cast: (e, t, n, r) => R(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t < (e.radio ?? 80) * .8,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: r,
      facing: n
    }) {
      e.ring(t.pos, n, r.radio ?? S.radio, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => v(e, `proyectil`, e.caster.pos, e.move.radio ?? S.radio)
  }
};
export {
  z as
  default
};
