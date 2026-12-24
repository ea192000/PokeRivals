import { _o as e } from "/js/rules/regions.js";
import { o as t, t as n } from "/js/game/curves.js";
import { s as r } from "/js/engine/filter.js";
import { t as i } from "/js/game/textures.js";
import { t as a } from "/js/game/visual-random.js";
import { r as o } from "/js/effects/orb-shared.js";
import { t as s } from "/js/effects/vignette.js";
import { coverCanvas } from "/js/game/visual-margin.js";
var c = {
    final: 1,
    casi: .75,
    oscuro: .26,
    soplo: .24,
    seVa: .35,
    fogonazo: .34,
    radioFogonazo: 70,
    destelloSuelta: .12,
    destelloImpacto: .26
  },
  l = 7;

function u(e = i().glow) {
  let t = new r(e);
  return t.anchor.set(.5), t.blendMode = `add`, t.visible = !1, t
}

function d(e, t, n, r, i, a = 1) {
  e.visible = r > .5 && i > .005, e.visible && (e.position.set(t, n), e.scale.set(r / 64, r / 64 * a), e.alpha = Math.min(1, i))
}
var f = class {
  halo = u();
  nucleo = u();
  piso = u();
  soplo = u();
  fogonazo = u();
  fogonazoNucleo = u();
  vineta = new r(s());
  rayos = [];
  angulos = [];
  time = 0;
  k = 0;
  soltoEn = -1;
  cortado = !1;
  impacto = null;
  accMotas = 0;
  ctx;
  caster;
  colores;
  nivel;
  constructor(t, n, o, s = c.final) {
    this.ctx = t, this.caster = n, this.colores = o, this.nivel = s;
    let u = i();
    this.halo.tint = o.halo, this.nucleo.tint = o.nucleo, this.piso.tint = o.halo, this.soplo.tint = o.nucleo, this.fogonazo.tint = o.halo, this.fogonazoNucleo.tint = o.nucleo;
    for (let e = 0; e < l; e++) {
      let t = new r(u.streak);
      t.anchor.set(.05, .5), t.blendMode = `add`, t.tint = e % 2 ? o.nucleo : o.halo, t.visible = !1, this.rayos.push(t), this.angulos.push(e / l * Math.PI * 2 + a(-.35, .35))
    }
    this.vineta.tint = o.sombra ?? 460044, coverCanvas(this.vineta, e), this.vineta.alpha = 0, t.fx.behind.addChild(this.halo, ...this.rayos, this.nucleo), t.fx.floor.addChild(this.piso), t.fx.world.addChild(this.soplo, this.fogonazo, this.fogonazoNucleo), t.fx.overlay.addChildAt(this.vineta, 0)
  }
  cargar(e) {
    this.soltoEn >= 0 || this.cortado || (this.k = n(e))
  }
  soltar() {
    this.soltoEn >= 0 || this.cortado || (this.soltoEn = this.time, this.k = Math.max(this.k, .85), this.ctx.fx.flash(this.colores.nucleo, c.destelloSuelta * this.nivel, .1))
  }
  cortar() {
    this.soltoEn >= 0 || (this.cortado = !0, this.soltoEn = this.time)
  }
  impactar(e, t, n) {
    this.soltoEn < 0 && this.soltar(), this.impacto = {
      en: {
        x: e.x,
        z: e.z
      },
      altura: t,
      at: this.time,
      fuerte: n
    }, this.ctx.fx.flash(this.colores.nucleo, Math.min(.3, c.destelloImpacto * this.nivel * (n ? 1.15 : .8)), .18)
  }
  update(e) {
    this.time += e;
    let t = this.dibujarCarga(e),
      n = this.dibujarSoplo(),
      r = this.dibujarFogonazo();
    return t || n || r
  }
  destroy() {
    for (let e of [this.halo, this.nucleo, this.piso, this.soplo, this.fogonazo, this.fogonazoNucleo, this.vineta, ...this.rayos]) e.destroy()
  }
  intensidad() {
    if (this.soltoEn < 0) return this.k;
    let e = this.cortado ? .1 : c.seVa;
    return this.k * (1 - n((this.time - this.soltoEn) / e))
  }
  dibujarCarga(e) {
    let t = this.caster,
      n = this.intensidad(),
      r = t.isAlive && n > .005;
    if (this.vineta.alpha = r ? c.oscuro * this.nivel * Math.sqrt(n) : 0, !r) {
      for (let e of [this.halo, this.nucleo, this.piso, ...this.rayos]) e.visible = !1;
      return !1
    }
    let i = this.nivel,
      a = t.bodyScreenPoint,
      o = t.feetScreenPoint,
      s = Math.max(12, o.y - a.y),
      l = .86 + .14 * Math.sin(this.time * (14 + 16 * n)) * Math.sin(this.time * 9.3);
    d(this.halo, a.x, a.y, s * (1.7 + 1.5 * n) * (.75 + .25 * i), (.2 + .42 * n) * i * l), d(this.nucleo, a.x, a.y, s * (.8 + .7 * n), (.25 + .5 * n) * i * l), d(this.piso, o.x, o.y, s * (1.2 + 1.4 * n) * (.8 + .2 * i), .5 * n * i, .42);
    for (let [e, t] of this.rayos.entries()) {
      let r = (this.angulos[e] ?? 0) + this.time * (e % 2 ? .5 : -.35),
        o = .5 + .5 * Math.sin(this.time * (5 + e * 1.7) + e * 2.1),
        c = s * (1.1 + 1.9 * n) * (.6 + .4 * o) * (.8 + .2 * i);
      t.visible = n > .08, t.position.set(a.x, a.y), t.rotation = r, t.scale.set(c / 96, (.5 + .35 * n) * (s / 40)), t.alpha = .3 * n * i * o
    }
    return this.motasQueSuben(e, a.x, a.y, s, n), !0
  }
  motasQueSuben(e, t, n, r, o) {
    if (this.soltoEn >= 0) return;
    this.accMotas += e * 16 * o * this.nivel;
    let s = this.caster.depthScale || 1;
    for (; this.accMotas >= 1;) --this.accMotas, this.ctx.fx.particles.spawn({
      texture: i().glow,
      x: t + a(-.6, .6) * r,
      y: n + a(-.2, .7) * r,
      vx: a(-6, 6) * s,
      vy: -a(30, 70) * s,
      drag: .8,
      life: a(.35, .6),
      scaleFrom: .1 * s,
      scaleTo: .02 * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: Math.random() < .5 ? this.colores.nucleo : this.colores.halo,
      blend: `add`,
      depthScale: s
    })
  }
  dibujarSoplo() {
    if (this.soltoEn < 0 || this.cortado) return this.soplo.visible = !1, !1;
    let e = n((this.time - this.soltoEn) / c.soplo);
    if (e >= 1 || !this.caster.isAlive) return this.soplo.visible = !1, !1;
    let r = this.caster.bodyScreenPoint,
      i = Math.max(12, this.caster.feetScreenPoint.y - r.y);
    return d(this.soplo, r.x, r.y, i * (1 + 2.6 * t(e)), .6 * this.nivel * (1 - e) * (1 - e), .85), !0
  }
  dibujarFogonazo() {
    let e = this.impacto;
    if (!e) return !1;
    let r = n((this.time - e.at) / c.fogonazo);
    if (r >= 1) return this.fogonazo.visible = !1, this.fogonazoNucleo.visible = !1, !1;
    let i = o(this.ctx.fx.camX, e.en, e.altura),
      a = c.radioFogonazo * i.scale * this.nivel * (e.fuerte ? 1.15 : 1) * (.55 + .45 * t(r)),
      s = (1 - r) * (1 - r);
    return d(this.fogonazo, i.x, i.y, a, .75 * s * this.nivel), d(this.fogonazoNucleo, i.x, i.y, a * .45, .85 * s), !0
  }
};
export {
  f as n, c as t
};