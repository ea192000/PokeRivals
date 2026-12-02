import {
  ja as e
} from "/js/rules/regions.js";
import {
  D as t,
  l as n,
  o as r,
  vt as i
} from "/js/game/curves.js";
import {
  t as a
} from "/js/game/textures.js";
import {
  t as o
} from "/js/game/battle-events.js";
import {
  n as s
} from "/js/game/visual-random.js";
import {
  t as c
} from "/js/effects/mist-cloud.js";
var l = class {
  ctx;
  regla;
  caster;
  centro;
  radio;
  kind;
  cloud;
  from;
  marks;
  soltarOyente;
  t = 0;
  squashReset = !1;
  streamAcc = 0;
  sporeAcc = 0;
  constructor(e, n, r) {
    this.ctx = e, this.regla = n, this.caster = n.caster, this.centro = n.centro, this.radio = n.radio, this.kind = r;
    let a = n.tiempos,
      s = a.sacude + a.vuelo;
    this.marks = {
      sacude: a.sacude,
      desde: s,
      hasta: s + a.activa,
      fin: s + a.activa + a.apaga
    }, this.cloud = new c(r.palette, r.name), this.from = this.caster.bodyScreenPoint, e.fx.floor.addChild(this.cloud.floor), e.fx.world.addChildAt(this.cloud.puff, 0), this.soltarOyente = i(e).escuchar(e => {
      e.tipo === `fase` && e.proceso === n.id && e.a && (e.nombre === `entra` ? this.puffAt(e.a.bodyScreenPoint, e.a.depthScale, 14) : e.nombre === `inmune` && this.ctx.fx.floatingText(t(e.a), o().sinEfecto, 12303291, e.a.depthScale * .85))
    })
  }
  update(e) {
    this.t += e;
    let t = this.regla;
    if (t.fizzled) return this.puffAt(this.caster.bodyScreenPoint, this.caster.depthScale, 10), !0;
    let n = t.fase;
    return n === `sacude` ? (this.updateShake(e), !1) : (this.squashReset ||= (this.caster.setSquash(1), !0), this.drawCloud(), n === `vuelo` && this.emitStream(e), (n === `nube` || n === `apaga`) && this.emitSpores(e), n === `fin`)
  }
  destroy() {
    this.soltarOyente(), this.squashReset || this.caster.setSquash(1), this.cloud.destroy()
  }
  updateShake(e) {
    let t = n(this.t, 0, this.marks.sacude),
      r = Math.sin(this.t * 60) * .05 * (1 - t * .5);
    this.caster.setSquash(1 - Math.abs(r) * .6, 1 + r), this.puffAt(this.caster.bodyScreenPoint, this.caster.depthScale, e * 80)
  }
  drawCloud() {
    let e = this.t,
      t = this.marks,
      i = this.growK(),
      a = n(e, t.sacude, t.desde),
      o = 1 - n(e, t.hasta, t.fin),
      s = 1 + .04 * Math.sin(e * 3.1);
    this.cloud.draw({
      center: this.centro,
      radio: this.radio * i * s,
      alto: this.kind.fx.alto * (.5 + .5 * i),
      camX: this.ctx.fx.camX,
      time: e,
      density: this.kind.fx.density * Math.min(r(a) * 1.2, 1) * o,
      glint: Math.min(1, a * 1.5) * o
    })
  }
  growK() {
    let e = n(this.t, this.marks.sacude, this.marks.desde);
    return this.kind.fx.growFrom + (1 - this.kind.fx.growFrom) * r(e)
  }
  emitStream(t) {
    let r = a(),
      i = e(this.centro.x, this.centro.z, this.ctx.fx.camX),
      o = this.caster.isAlive ? this.caster.bodyScreenPoint : this.from,
      c = n(this.t, this.marks.sacude, this.marks.desde);
    for (this.streamAcc += t * this.kind.fx.stream; this.streamAcc >= 1;) {
      --this.streamAcc;
      let e = Math.random() * Math.min(1, c * 1.3),
        t = Math.sin(e * Math.PI) * 30 * i.scale,
        n = o.x + (i.sx - o.x) * e + (Math.random() - .5) * 12 * i.scale,
        a = o.y + (i.sy - 10 * i.scale - o.y) * e - t + (Math.random() - .5) * 10 * i.scale,
        l = i.scale;
      this.ctx.fx.particles.spawn({
        texture: Math.random() < .6 ? r.disc : r.glow,
        x: n,
        y: a,
        vx: (Math.random() - .5) * 16 * l,
        vy: (Math.random() - .3) * 12 * l,
        drag: 1.2,
        life: .5 + Math.random() * .5,
        scaleFrom: (.06 + Math.random() * .07) * l,
        scaleTo: .02 * l,
        alphaFrom: .85,
        alphaTo: 0,
        tint: s(this.kind.specks),
        blend: `normal`,
        depthScale: l
      })
    }
  }
  emitSpores(t) {
    let r = a(),
      i = 1 - n(this.t, this.marks.hasta, this.marks.fin);
    for (this.sporeAcc += t * this.kind.fx.spores * i; this.sporeAcc >= 1;) {
      --this.sporeAcc;
      let t = Math.random() * Math.PI * 2,
        n = Math.sqrt(Math.random()) * this.radio * .9,
        i = e(this.centro.x + Math.cos(t) * n, this.centro.z + Math.sin(t) * n, this.ctx.fx.camX),
        a = i.scale,
        o = Math.random() * this.kind.fx.alto * .8 * a;
      this.ctx.fx.particles.spawn({
        texture: r.disc,
        x: i.sx,
        y: i.sy - o,
        vx: (Math.random() - .5) * 10 * a,
        vy: -(3 + Math.random() * 9) * a,
        drag: .4,
        life: 1 + Math.random() * .8,
        scaleFrom: (.05 + Math.random() * .05) * a,
        scaleTo: .015 * a,
        alphaFrom: .95,
        alphaTo: 0,
        tint: s(this.kind.specks),
        blend: `normal`,
        depthScale: a
      })
    }
  }
  puffAt(e, t, n) {
    let r = a(),
      i = Math.floor(n) + +(Math.random() < n % 1);
    for (; i-- > 0;) {
      let n = Math.random() * Math.PI * 2,
        i = (15 + Math.random() * 35) * t;
      this.ctx.fx.particles.spawn({
        texture: r.disc,
        x: e.x + Math.cos(n) * 6 * t,
        y: e.y + Math.sin(n) * 6 * t,
        vx: Math.cos(n) * i,
        vy: Math.sin(n) * i * .7 - 6 * t,
        drag: 2,
        life: .5 + Math.random() * .4,
        scaleFrom: .07 * t,
        scaleTo: .02 * t,
        alphaFrom: .9,
        alphaTo: 0,
        tint: s(this.kind.specks),
        blend: `normal`,
        depthScale: t
      })
    }
  }
};
export {
  l as t
};
