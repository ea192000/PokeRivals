import { prShadowClaw as e } from "/js/rules/regions.js";
import { ja as t } from "/js/rules/regions.js";
import { o as n, t as r } from "/js/game/curves.js";
import { t as i } from "/js/game/textures.js";
import { n as a, t as o } from "/js/game/visual-random.js";
import { i as s } from "/js/effects/beam-shared.js";
import { t as c } from "/js/rules/rule-visual.js";
import { n as l, r as u, t as d } from "/js/effects/planar-arc.js";
import { n as f, t as p } from "/js/effects/fan.js";
import { n as m, t as h } from "/js/effects/shadow-claw-art.js";
var g = {
    a0: 6,
    h0: 42,
    a1: 46,
    h1: -26,
    c0: 12,
    c1: -12,
    comba: 9,
    separa: 11,
    ancho: 7.4
  },
  _ = {
    antes: .05,
    rastrilla: .09,
    escalon: .018,
    abierto: .16,
    cierra: .26
  },
  v = 3,
  // Much darker than Dragon Claw (magenta/lilac): void purple / near-black.
  y = [657930, 1181726, 2360861, 3800368, 5571660],
  b = 2360861,
  x = 394758,
  coloresFantasma = { particulas: y, brillo: b, humo: x, destello: 1181726, luz: 5571660 },
  coloresSiniestro = { particulas: [0x111111, 0x24211f, 0x403936, 0x655c55, 0x9b9086], brillo: 0x403936, humo: 0x111111, destello: 0x24211f, luz: 0x9b9086 },
  S = class extends c {
    host;
    tajos = [];
    rastrilloEn = -1;
    finEn = -1;
    acc = 0;
    lastPlano = null;
    constructor(e, t) {
      super(e, t), this.host = t.caster.container.parent ?? e.fx.world;
      this.siniestro = t.move.id === `night-slash`;
      this.colores = this.siniestro ? coloresSiniestro : coloresFantasma;
      // Night Slash: a single slash (the middle one) when it is cast, not three claws
      for (let e = 0; e < v; e++) {
        if (this.siniestro && e !== 1) {
          this.tajos.push(null);
          continue
        }
        let n = this.pieza(new m(void 0, this.siniestro));
        this.host.addChild(n.mesh), this.tajos.push(n)
      }
      this.caster.flashTint(this.colores.brillo, t.perfil.carga + .06)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a && (e.dano ?? 0) > 0 ? this.ctx.fx.add(new w(this.ctx, e.a, this.regla.dir, this.siniestro)) : e.nombre === `fallo` && e.en ? this.chispasAlAire(e.en) : e.nombre === `ahogo` && this.deshacer()
    }
    dibujar(e) {
      let t = this.regla;
      if (t.fase === `carga` ? (this.juntarEnergia(e, r(t.t / t.perfil.carga)), t.t >= t.perfil.carga - _.antes && this.rastrilloEn < 0 && (this.rastrilloEn = this.time)) : this.rastrilloEn < 0 && t.fase !== `fin` && (this.rastrilloEn = this.time), t.fase === `fin` && this.finEn < 0 && (this.finEn = this.time), this.rastrilloEn < 0) {
        for (let e of this.tajos) e?.hide();
        return this.finEn >= 0
      }
      let n = !1;
      for (let e = 0; e < v; e++) n = this.dibujarTajo(e, this.time - this.rastrilloEn - e * _.escalon) || n;
      return this.finEn >= 0 && !n
    }
    plano() {
      if (this.caster.isRetired && this.lastPlano) return this.lastPlano;
      let e = s(this.caster) * .55,
        t = d(this.caster.pos, this.regla.dir, e, this.ctx.fx.camX);
      return this.lastPlano = {
        ...t,
        escala: t.escala * (this.regla.perfil.escala ?? 1)
      }, this.lastPlano
    }
    dibujarTajo(e, t) {
      let i = this.tajos[e];
      if (!i) return !1;
      let a = _.rastrilla + _.abierto + _.cierra;
      if (t < 0 || t >= a) return i.hide(), t < 0;
      let o = n(r(t / _.rastrilla)),
        s = Math.max(0, o - .85) * .4,
        c = r((t - _.rastrilla - _.abierto) / _.cierra),
        d = this.plano(),
        f = (e - 1) * g.separa,
        p = g.a1 - g.a0,
        m = g.h1 - g.h0,
        v = Math.hypot(p, m),
        y = -m / v,
        b = p / v,
        x = [];
      for (let e = 0; e < 12; e++) {
        let t = s + (o - s) * e / 11,
          n = Math.sin(Math.PI * t) * g.comba,
          r = g.a0 + p * t + y * (f + n),
          i = g.h0 + m * t + b * (f + n);
        x.push(l(d, r, i, g.c0 + (g.c1 - g.c0) * t))
      }
      let S = d.escala,
        C = g.ancho * (e === 1 ? 1.15 : .92) * S * (1 + h),
        w = u(x, () => C, 1 + h, 0, 1),
        T = 0;
      for (let e = 1; e < 12; e++) T += Math.hypot((x[e]?.x ?? 0) - (x[e - 1]?.x ?? 0), (x[e]?.y ?? 0) - (x[e - 1]?.y ?? 0));
      i.draw(w, T / Math.max(1, g.ancho * S), this.time, c, 1 - c * c);
      let E = this.caster.container.zIndex;
      return i.mesh.zIndex = this.regla.dir.z < -.35 ? E - .001 : E + .002, !0
    }
    juntarEnergia(e, t) {
      if (!this.caster.isAlive) return;
      let n = this.plano(),
        r = l(n, g.a0 * .6, g.h0 * .5, g.c0),
        s = n.escala,
        c = i();
      for (this.acc += e * (40 + 90 * t); this.acc >= 1;) {
        --this.acc;
        let e = o(0, Math.PI * 2),
          t = o(18, 30) * s;
        this.ctx.fx.particles.spawn({
          texture: c.glow,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t,
          vx: -Math.cos(e) * t * 5,
          vy: -Math.sin(e) * t * 5,
          drag: 3,
          life: .18,
          scaleFrom: .08 * s,
          scaleTo: .03 * s,
          alphaFrom: .2,
          alphaTo: .9,
          tint: a(this.colores.particulas),
          blend: `add`,
          depthScale: s
        })
      }
    }
    chispasAlAire(e) {
      let n = t(e.x, e.z, this.ctx.fx.camX),
        r = n.scale,
        c = n.sy - s(this.caster) * .5 * r,
        l = i();
      for (let e = 0; e < 8; e++) {
        let e = o(0, Math.PI * 2),
          t = o(40, 110) * r;
        this.ctx.fx.particles.spawn({
          texture: l.spark,
          x: n.sx,
          y: c,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 3,
          life: o(.18, .3),
          scaleFrom: .12 * r,
          scaleTo: .02 * r,
          alphaFrom: .8,
          alphaTo: 0,
          tint: a(this.colores.particulas),
          blend: `add`,
          depthScale: r
        })
      }
    }
    deshacer() {
      if (this.caster.isRetired) return;
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      for (let n = 0; n < 5; n++) this.ctx.fx.smoke.spawn({
        texture: i().puff,
        x: e.x + o(-12, 12) * t,
        y: e.y + o(-8, 8) * t,
        vx: o(-20, 20) * t,
        vy: -o(15, 35) * t,
        drag: 1.5,
        life: o(.35, .5),
        scaleFrom: .12 * t,
        scaleTo: .3 * t,
        alphaFrom: .4,
        alphaTo: 0,
        tint: this.colores.humo,
        rotation: o(0, 6.28),
        rotationSpeed: o(-2, 2),
        depthScale: t
      })
    }
  },
  C = {
    dura: .55,
    largo: 38,
    ancho: 5.2,
    separa: 9
  },
  w = class {
    ctx;
    tajos = [];
    en;
    dir;
    alto;
    t = 0;
    constructor(e, n, r, siniestro) {
      this.ctx = e, this.en = {
        x: n.pos.x,
        z: n.pos.z
      }, this.dir = r, this.alto = s(n);
      this.colores = siniestro ? coloresSiniestro : coloresFantasma;
      let c = n.container.parent ?? e.fx.world;
      for (let e = 0; e < v; e++) {
        let e = new m(void 0, siniestro);
        e.mesh.zIndex = n.container.zIndex + .003, c.addChild(e.mesh), this.tajos.push(e)
      }
      let l = t(this.en.x, this.en.z, e.fx.camX),
        u = l.scale,
        d = l.sy - this.alto * .55 * u,
        f = i();
      for (let t = 0; t < 26; t++) {
        let t = o(0, Math.PI * 2),
          n = o(120, 300) * u;
        e.fx.particles.spawn({
          texture: f.streak,
          x: l.sx,
          y: d,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          drag: 3,
          life: o(.18, .32),
          scaleFrom: o(.12, .2) * u,
          scaleTo: .02 * u,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(this.colores.particulas),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: u
        })
      }
      e.fx.particles.spawn({
        texture: f.glow,
        x: l.sx,
        y: d,
        life: .2,
        scaleFrom: 1.1 * u,
        scaleTo: .3 * u,
        alphaFrom: .85,
        alphaTo: 0,
        tint: this.colores.brillo,
        blend: `add`,
        depthScale: u
      }), e.fx.particles.spawn({
        texture: f.glow,
        x: l.sx,
        y: d,
        life: .12,
        scaleFrom: .45 * u,
        scaleTo: .15 * u,
        alphaFrom: .9,
        alphaTo: 0,
        tint: this.colores.luz,
        blend: `add`,
        depthScale: u
      });
      for (let t = 0; t < 6; t++) e.fx.smoke.spawn({
        texture: f.puff,
        x: l.sx + o(-10, 10) * u,
        y: d + o(-8, 8) * u,
        vx: (r.x * 60 + o(-30, 30)) * u,
        vy: o(-30, 10) * u,
        drag: 2.4,
        life: o(.35, .55),
        scaleFrom: .14 * u,
        scaleTo: .42 * u,
        alphaFrom: .45,
        alphaTo: 0,
        tint: this.colores.humo,
        rotation: o(0, 6.28),
        depthScale: u
      });
      n.flashTint(this.colores.brillo, .18), e.fx.shake(7, .18), e.fx.flash(this.colores.destello, .1, .08)
    }
    update(e) {
      this.t += e;
      let t = r(this.t / C.dura),
        i = d(this.en, this.dir, this.alto * .55, this.ctx.fx.camX),
        a = i.escala,
        o = n(r(t / .18)),
        s = r((t - .45) / .55);
      for (let e = 0; e < v; e++) {
        let t = this.tajos[e];
        if (!t) continue;
        let n = (e - 1) * C.separa,
          r = [];
        for (let e = 0; e < 12; e++) {
          let t = o * e / 11 - .5;
          r.push(l(i, n * .6 + t * C.largo * .5, -t * C.largo + n, t * 8))
        }
        let c = C.ancho * a * (1 + h);
        t.draw(u(r, () => c, 1 + h), C.largo * o / C.ancho, this.t, s, 1 - s)
      }
      return t >= 1
    }
    destroy() {
      for (let e of this.tajos) e.destroy()
    }
  },
  T = {
    ...e,
    ...f,
    ...p(S)
  };
export {
  T as
  default
};