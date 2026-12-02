import {
  t as e
} from "/js/game/textures.js";
import {
  n as t,
  t as n
} from "/js/game/visual-random.js";
import {
  n as r
} from "/js/game/electric-arcs.js";
import {
  t as i
} from "/js/effects/basic-beam.js";
import {
  r as a
} from "/js/effects/play-rough-art.js";
import {
  i as o,
  r as s
} from "/js/effects/basic-beam-shader.js";
var c = {
    mesh: () => new s,
    medidas: {
      radioVisual: 10,
      alturaFin: 15,
      apagado: .12,
      cola: .6,
      boca: 16773840,
      destello: 16774880,
      chispas: [16777215, 16767083, 10479871, 16752600]
    },
    tonos: [16777215, 16767083, 10479871, 16752600, 11992991],
    pieza: `spark`,
    ritmo: {
      carga: 100,
      haz: 120
    },
    vuelo: `sube`,
    tam: .22,
    aro: 16771496,
    tinte: 16773840,
    destellos: 40,
    golpe: 2
  },
  l = {
    mesh: () => new o,
    medidas: {
      radioVisual: 5,
      alturaFin: 15,
      apagado: .08,
      cola: .4,
      boca: 16773754,
      destello: 16776160,
      chispas: [16777215, 16773754, 10479871]
    },
    tonos: [16777215, 16773754, 16769357],
    pieza: `streak`,
    ritmo: {
      carga: 70,
      haz: 80
    },
    vuelo: `salta`,
    tam: .14,
    aro: 16773754,
    tinte: 16773754,
    relampagos: !0
  },
  u = class extends i {
    vista;
    arcos;
    acc = 0;
    accDestellos = 0;
    constructor(e, t, n) {
      super(e, t, n.mesh(), n.medidas), this.vista = n, this.arcos = n.relampagos ? new r(e.fx.world, 6) : null
    }
    update(e) {
      return this.arcos?.begin(Math.floor(this.t * 28)), super.update(e)
    }
    destroy() {
      super.destroy(), this.arcos?.destroy()
    }
    alCargar(r, i, a) {
      let o = this.vista,
        s = i.scale;
      for (this.destellar(r, () => ({
          x: i.x + n(-22, 22) * s,
          y: i.y + n(-22, 22) * s,
          s
        }), .4 + .6 * a), this.acc += r * o.ritmo.carga * (.4 + .6 * a); this.acc >= 1;) {
        --this.acc;
        let r = n(0, Math.PI * 2),
          a = n(18, 32) * s,
          c = n(.18, .26);
        this.ctx.fx.particles.spawn({
          texture: e()[o.pieza],
          x: i.x + Math.cos(r) * a,
          y: i.y + Math.sin(r) * a,
          vx: -Math.cos(r) * a / c,
          vy: -Math.sin(r) * a / c,
          life: c,
          scaleFrom: o.tam * s,
          scaleTo: o.tam * .3 * s,
          alphaFrom: .9,
          alphaTo: .3,
          tint: t(o.tonos),
          blend: `add`,
          faceVelocity: o.pieza === `streak`,
          depthScale: s
        })
      }
    }
    aLoLargo(r, i, a) {
      let o = this.vista;
      for (this.arcos && this.relampagosDelHaz(i, a), this.destellar(r, () => {
          let e = this.puntoDelHaz(i, a, 1.6);
          return {
            x: e.x,
            y: e.y,
            s: e.s
          }
        }, 1), this.acc += r * o.ritmo.haz; this.acc >= 1;) {
        --this.acc;
        let r = this.puntoDelHaz(i, a, 1.4),
          s = o.vuelo === `salta` ? n(-120, 120) : n(-30, 30),
          c = o.vuelo === `sube` ? -n(20, 50) : o.vuelo === `salta` ? n(-120, 120) : n(-40, 40);
        this.ctx.fx.particles.spawn({
          texture: e()[o.pieza],
          x: r.x,
          y: r.y,
          vx: r.nx * s * r.s,
          vy: c * r.s,
          drag: o.vuelo === `salta` ? 6 : 2,
          life: o.vuelo === `salta` ? n(.08, .16) : n(.3, .5),
          scaleFrom: n(.7, 1.2) * o.tam * r.s,
          scaleTo: .15 * o.tam * r.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: t(o.tonos),
          blend: `add`,
          faceVelocity: o.pieza === `streak`,
          stretch: o.pieza === `streak` ? 2.6 : 1,
          rotation: n(0, 6.28),
          rotationSpeed: o.vuelo === `revolotea` ? n(-10, 10) : 0,
          depthScale: r.s
        })
      }
    }
    destellar(e, r, i) {
      let o = this.vista.destellos;
      if (o)
        for (this.accDestellos += e * o * i; this.accDestellos >= 1;) {
          --this.accDestellos;
          let e = r();
          this.ctx.fx.particles.spawn({
            texture: a(),
            x: e.x,
            y: e.y,
            vy: -n(10, 30) * e.s,
            drag: 2,
            life: n(.2, .4),
            scaleFrom: n(.18, .32) * e.s,
            scaleTo: 0,
            alphaFrom: 1,
            alphaTo: 0,
            tint: t(this.vista.tonos),
            blend: `add`,
            rotationSpeed: n(-4, 4),
            depthScale: e.s
          })
        }
    }
    relampagosDelHaz(e, t) {
      let r = this.arcos;
      if (!r) return;
      let i = Math.hypot(t.x - e.x, t.y - e.y) || 1,
        a = -(t.y - e.y) / i,
        o = (t.x - e.x) / i,
        s = t.scale;
      for (let n = 0; n < 2; n++) {
        let i = Math.sin(this.t * 31 + n * 2.1) * 4 * s;
        r.drawNext({
          ax: e.x + a * i,
          ay: e.y + o * i,
          bx: t.x - a * i,
          by: t.y - o * i,
          half: 6 * s,
          stroke: .75 + .25 * Math.random()
        })
      }
      for (let i = 0; i < 3; i++) {
        let i = this.puntoDelHaz(e, t, .6),
          a = Math.random() < .5 ? 1 : -1,
          o = n(10, 22) * i.s;
        r.drawNext({
          ax: i.x,
          ay: i.y,
          bx: i.x + i.nx * a * o + n(-6, 6) * i.s,
          by: i.y + i.ny * a * o,
          half: 3.5 * i.s,
          stroke: .8
        })
      }
    }
    alGolpear(r, i) {
      let o = this.vista,
        s = e(),
        c = r.depthScale,
        l = r.bodyScreenPoint,
        u = o.golpe ?? 1;
      for (let e = 0; e < (i ? 22 : 16) * u; e++) {
        let t = n(0, Math.PI * 2),
          r = n(60, 200) * c;
        this.ctx.fx.particles.spawn({
          texture: s[o.pieza],
          x: l.x,
          y: l.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r,
          drag: 3.5,
          life: n(.3, .5),
          scaleFrom: o.tam * 1.3 * c,
          scaleTo: .15 * o.tam * c,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o.tonos[e % o.tonos.length] ?? 16777215,
          blend: `add`,
          faceVelocity: o.pieza === `streak`,
          stretch: o.pieza === `streak` ? 2.6 : 1,
          rotation: n(0, 6.28),
          rotationSpeed: n(-8, 8),
          depthScale: c
        })
      }
      if (this.ctx.fx.particles.spawn({
          texture: s.glow,
          x: l.x,
          y: l.y,
          life: .2,
          scaleFrom: .6 * c * u,
          scaleTo: .2 * c,
          alphaFrom: .7,
          alphaTo: 0,
          tint: o.tinte,
          blend: `add`,
          depthScale: c
        }), this.ctx.fx.particles.spawn({
          texture: s.ring,
          x: l.x,
          y: l.y,
          life: .3,
          scaleFrom: .15 * c,
          scaleTo: 1.1 * c * u,
          alphaFrom: .7,
          alphaTo: 0,
          tint: o.aro,
          blend: `add`,
          depthScale: c
        }), r.flashTint(o.tinte, .14), !(u <= 1)) {
        this.ctx.fx.particles.spawn({
          texture: s.ring,
          x: l.x,
          y: l.y,
          life: .24,
          scaleFrom: .1 * c,
          scaleTo: .8 * c * u,
          alphaFrom: .85,
          alphaTo: 0,
          tint: 10479871,
          blend: `add`,
          depthScale: c
        });
        for (let e = 0; e < 10 * u; e++) {
          let e = n(0, Math.PI * 2),
            r = n(60, 180) * c;
          this.ctx.fx.particles.spawn({
            texture: a(),
            x: l.x,
            y: l.y,
            vx: Math.cos(e) * r,
            vy: Math.sin(e) * r - 30 * c,
            drag: 2.5,
            life: n(.35, .6),
            scaleFrom: n(.22, .38) * c,
            scaleTo: 0,
            alphaFrom: 1,
            alphaTo: 0,
            tint: t(o.tonos),
            blend: `add`,
            rotationSpeed: n(-5, 5),
            depthScale: c
          })
        }
        this.ctx.fx.flash(o.tinte, .1, .08), this.ctx.fx.shake(2 * u, .14)
      }
    }
    alDeshacerse(r) {
      let i = this.vista,
        a = r.scale;
      for (let o = 0; o < 8; o++) {
        let o = n(0, Math.PI * 2),
          s = n(20, 90) * a;
        this.ctx.fx.particles.spawn({
          texture: e()[i.pieza],
          x: r.x,
          y: r.y,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s,
          drag: 3,
          life: n(.25, .4),
          scaleFrom: i.tam * a,
          scaleTo: .15 * i.tam * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: t(i.tonos),
          blend: `add`,
          faceVelocity: i.pieza === `streak`,
          depthScale: a
        })
      }
    }
  };
export {
  c as n, l as r, u as t
};
