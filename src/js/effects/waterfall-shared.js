import {
  ja as e
} from "/js/rules/regions.js";
import {
  c as t,
  l as n,
  n as r,
  o as i,
  vt as a
} from "/js/game/curves.js";
import {
  t as o
} from "/js/game/textures.js";
import {
  n as s
} from "/js/engine/canvas-renderer.js";
import {
  d as c,
  f as l,
  l as u
} from "/js/game/index.js";
import {
  n as d,
  t as f
} from "/js/game/floor-shapes.js";
import {
  t as p
} from "/js/game/water-puddle.js";
import {
  t as m
} from "/js/effects/water-column.js";
import {
  n as h,
  t as g
} from "/js/effects/water-jet-shared.js";
var _ = {
    water: 4169704,
    waterDeep: 2060226,
    foam: 15399167,
    mist: 13231871,
    spray: 16777215,
    sheet: 8374527,
    ring: 12576511,
    flash: 14677247,
    call: 10475775
  },
  v = {
    ...l,
    anchoPorRadio: 52 / 38,
    topY: -90
  },
  y = {
    spray: 110,
    mist: 40,
    frontMist: 14,
    cloud: 26,
    call: 60,
    jet: 7,
    lens: 2.5
  },
  b = {
    radio: 2.6,
    spreadFrom: .2,
    spreadTo: .75,
    spreadTime: 1.1,
    still: u.still,
    dryTime: u.dryTime,
    fadeOut: .4
  },
  x = v.pour + v.fade;

function S(e) {
  let t = b.spreadFrom + (b.spreadTo - b.spreadFrom) * i(Math.min(1, Math.max(0, e) / b.spreadTime)),
    n = e <= v.pour ? 1 : Math.max(0, 1 - (e - v.pour) / v.fade),
    a = x + b.still;
  return {
    spread: t,
    foam: n,
    dry: e <= a ? 0 : r(Math.min(1, (e - a) / b.dryTime)) * .97,
    alpha: Math.min(1, Math.max(0, (c - e) / b.fadeOut))
  }
}
var C = class {
  ctx;
  regla;
  column = new s;
  puddle = new s;
  acc = {
    spray: 0,
    mist: 0,
    frontMist: 0,
    cloud: 0,
    call: 0,
    jet: 0,
    lens: 0
  };
  water = new m;
  jets = [];
  flood = new p;
  struckAt = 0;
  posterior = `ninguna`;
  postT = 0;
  time = 0;
  quitarOyente;
  constructor(e, t) {
    this.ctx = e, this.regla = t, e.fx.floor.addChild(this.flood.mesh, this.puddle), e.fx.world.addChildAt(this.water.mesh, 0), e.fx.world.addChildAt(this.column, 1), this.quitarOyente = a(e).escuchar(e => {
      e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` ? this.onGolpe() : e.nombre === `fin` && this.empezarPosterior())
    })
  }
  get target() {
    return this.regla.target
  }
  get radio() {
    return this.regla.radio
  }
  update(i) {
    if (this.regla.cortada) return !0;
    this.time += i;
    let a = e(this.target.x, this.target.z, this.ctx.fx.camX),
      o = this.radio * v.anchoPorRadio * a.scale;
    if (this.column.clear(), this.puddle.clear(), this.water.hide(), this.posterior !== `ninguna`) return this.updatePosterior(i, a, o);
    switch (this.regla.fase) {
      case `call`: {
        let e = n(this.regla.t, 0, v.call);
        return this.drawTelegraph(a, e), this.emitCall(i, a), this.emitCloud(i, a, o, e), !1
      }
      case `fall`: {
        let e = n(this.regla.t, 0, v.fall),
          s = t(v.topY, a.sy, r(e));
        return this.drawTelegraph(a, 1), this.drawColumn(a, o, v.topY, s, 1), this.emitCloud(i, a, o, 1), !1
      }
      case `pour`:
        return this.drawFlood(), this.drawColumn(a, o, v.topY, a.sy, 1), this.emitSplash(i, a, o, 1), this.drawJets(a, 1), this.emitCloud(i, a, o, 1), !1;
      case `fin`:
        return !1
    }
  }
  destroy() {
    this.quitarOyente(), this.column.destroy(), this.puddle.destroy(), this.water.destroy(), this.flood.destroy()
  }
  updatePosterior(e, i, a) {
    if (this.posterior === `fade`) {
      this.postT += e;
      let o = n(this.postT, 0, v.fade),
        s = t(v.topY, i.sy, r(o)),
        c = 1 - o;
      return this.drawFlood(), o < 1 && this.drawColumn(i, a * (.6 + .4 * c), s, i.sy, .5 + .5 * c), this.emitSplash(e, i, a, c * .6), this.drawJets(i, c), o >= 1 && (this.posterior = `linger`), !1
    }
    return this.drawFlood(), this.drawJets(i, 0), this.time - this.struckAt >= c
  }
  empezarPosterior() {
    this.posterior = `fade`, this.postT = 0, this.lastBreath()
  }
  lastBreath() {
    let t = e(this.target.x, this.target.z, this.ctx.fx.camX),
      n = this.radio * v.anchoPorRadio * t.scale;
    this.ctx.fx.smoke.burst(18, () => this.mistSpec(t, n, t.scale, 1.4)), this.ctx.fx.particles.burst(8, () => this.frontMistSpec(t, n, t.scale))
  }
  drawTelegraph(e, t) {
    let n = this.ctx.fx.camX,
      r = .35 + .3 * Math.abs(Math.sin(this.time * 14));
    d(this.puddle, this.target, this.radio, n, {
      width: 1.5 * e.scale,
      color: _.ring,
      alpha: r
    }), f(this.puddle, this.target, this.radio * t, n, _.sheet, .12)
  }
  drawFlood() {
    let e = S(this.time - this.struckAt);
    this.flood.draw({
      center: this.target,
      radio: this.radio * b.radio,
      camX: this.ctx.fx.camX,
      time: this.time,
      spread: e.spread,
      dry: e.dry,
      foam: e.foam,
      alpha: e.alpha
    })
  }
  drawColumn(e, t, n, r, i) {
    r - n <= 0 || t <= 0 || this.water.draw({
      x: e.sx,
      w: t,
      topY: n,
      tipY: r,
      fullTop: v.topY,
      floorY: e.sy,
      time: this.time,
      alpha: i
    })
  }
  onGolpe() {
    let t = e(this.target.x, this.target.z, this.ctx.fx.camX),
      n = this.radio * v.anchoPorRadio * t.scale;
    this.struckAt = this.time, this.ctx.fx.shake(this.regla.golpesAlTocar > 0 ? 8 : 5, .3), this.ctx.fx.flash(_.flash, .14, .12);
    let r = t.scale;
    this.ctx.fx.particles.burst(36, () => {
      let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
        i = (160 + Math.random() * 260) * r;
      return this.dropSpec(t.sx + (Math.random() - .5) * n, t.sy - 2 * r, Math.cos(e) * i, Math.sin(e) * i, r, 1.3)
    });
    for (let e = 0; e < 6; e++) this.spawnJet(t, n, 1.3);
    for (let e = 0; e < 8; e++) this.splashLens(t);
    this.ctx.fx.smoke.burst(14, () => this.mistSpec(t, n, r, 1.3)), this.ctx.fx.particles.burst(6, () => this.frontMistSpec(t, n, r))
  }
  emitCall(e, t) {
    let n = o(),
      r = t.scale;
    for (this.acc.call += e * y.call; this.acc.call >= 1;) --this.acc.call, this.ctx.fx.particles.spawn({
      texture: n.spark,
      x: t.sx + (Math.random() - .5) * this.radio * 1.6 * r,
      y: t.sy,
      vy: -(260 + Math.random() * 200) * r,
      drag: .5,
      life: .5,
      scaleFrom: .12 * r,
      scaleTo: .04 * r,
      alphaFrom: .9,
      alphaTo: 0,
      tint: _.call,
      blend: `add`
    })
  }
  emitCloud(e, t, n, r) {
    let i = o(),
      a = t.scale;
    for (this.acc.cloud += e * y.cloud * r; this.acc.cloud >= 1;) --this.acc.cloud, this.ctx.fx.smoke.spawn({
      texture: i.puff,
      x: t.sx + (Math.random() - .5) * n * 2.4,
      y: 14 + Math.random() * 26,
      vx: (Math.random() - .5) * 30 * a,
      vy: 8 * a,
      life: .9,
      scaleFrom: .7 * a,
      scaleTo: 1.4 * a,
      alphaFrom: .45,
      alphaTo: 0,
      tint: _.mist,
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 1.2,
      depthScale: a
    })
  }
  emitSplash(e, t, n, r) {
    let i = t.scale;
    for (this.acc.spray += e * y.spray * r; this.acc.spray >= 1;) {
      --this.acc.spray;
      let e = Math.random() < .5 ? -1 : 1;
      this.ctx.fx.particles.spawn(this.dropSpec(t.sx + (Math.random() - .5) * n * 1.1, t.sy - 2 * i, e * (40 + Math.random() * 200) * i, -(100 + Math.random() * 230) * i, i, 1))
    }
    for (this.acc.jet += e * y.jet * r; this.acc.jet >= 1;) --this.acc.jet, this.spawnJet(t, n, 1);
    for (this.acc.lens += e * y.lens * r; this.acc.lens >= 1;) --this.acc.lens, this.splashLens(t);
    for (this.acc.mist += e * y.mist * r; this.acc.mist >= 1;) --this.acc.mist, this.ctx.fx.smoke.spawn(this.mistSpec(t, n, i, 1));
    for (this.acc.frontMist += e * y.frontMist * r; this.acc.frontMist >= 1;) --this.acc.frontMist, this.ctx.fx.particles.spawn(this.frontMistSpec(t, n, i))
  }
  dropSpec(e, t, n, r, i, a) {
    return h(e, t, n, r, i, a, _.foam)
  }
  spawnJet(e, t, n) {
    let r = e.scale,
      i = -Math.PI / 2 + (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * .85),
      a = (90 + Math.random() * 100) * r * n;
    this.jets.push({
      x: e.sx + (Math.random() - .5) * t * .6,
      y: e.sy,
      vx: Math.cos(i) * a,
      vy: Math.sin(i) * a,
      born: this.time,
      life: .28 + Math.random() * .15
    })
  }
  drawJets(e, t) {
    let n = e.scale;
    g(this.jets, this.time, n, this.column, _, t, (e, t, r, i, a) => {
      this.ctx.fx.particles.spawn(this.dropSpec(e, t, r, i, n, a))
    })
  }
  splashLens(e) {
    let t = Math.random() < .4;
    this.ctx.fx.lens.add({
      x: e.sx + (Math.random() - .5) * 520,
      y: 30 + Math.random() * Math.max(60, e.sy - 30),
      r: 14 + Math.random() * 20,
      slide: t ? 12 + Math.random() * 28 : 0,
      life: 1.2 + Math.random() * 1.2
    })
  }
  mistSpec(e, t, n, r) {
    let i = o(),
      a = Math.random() < .5 ? -1 : 1;
    return {
      texture: i.puff,
      x: e.sx + (Math.random() - .5) * t * 2.2,
      y: e.sy - Math.random() * 8 * n,
      vx: a * (20 + Math.random() * 40) * n * r,
      vy: -(10 + Math.random() * 20) * n,
      drag: .8,
      life: 1.5 + Math.random() * .9,
      scaleFrom: .45 * n,
      scaleTo: 1.3 * n * r,
      alphaFrom: .42,
      alphaTo: 0,
      tint: _.mist,
      rotation: (Math.random() - .5) * .6,
      rotationSpeed: (Math.random() - .5) * .5,
      stretch: 1.5
    }
  }
  frontMistSpec(e, t, n) {
    let r = o(),
      i = Math.random() < .5 ? -1 : 1;
    return {
      texture: r.puff,
      x: e.sx + (Math.random() - .5) * t * 1.6,
      y: e.sy - (4 + Math.random() * 14) * n,
      vx: i * (25 + Math.random() * 45) * n,
      vy: -(20 + Math.random() * 30) * n,
      drag: .6,
      life: 1.1 + Math.random() * .5,
      scaleFrom: .35 * n,
      scaleTo: 1.1 * n,
      alphaFrom: .22,
      alphaTo: 0,
      tint: _.spray,
      blend: `add`,
      rotation: Math.random() * 6.28
    }
  }
};
export {
  C as n, S as r, v as t
};
