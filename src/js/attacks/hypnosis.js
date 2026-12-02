import {
  dn as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/textures.js";
import {
  c as n
} from "/js/rules/rules.js";
import {
  t as r
} from "/js/game/visual-random.js";
import {
  n as i
} from "/js/game/paralysis.js";
import {
  c as a
} from "/js/effects/beam-shared.js";
import {
  n as o,
  t as s
} from "/js/effects/status.js";
var c = {
    aros: 3,
    latido: 2.4,
    ondas: 7,
    ondasCarga: 9,
    cierra: .34,
    fizzle: .3
  },
  l = {
    indigo: 4930518,
    violeta: 9059298,
    rosa: 13848501,
    centro: 12160255,
    bruma: 8019920,
    mota: 16757740
  },
  u = [l.indigo, l.violeta, l.rosa],
  d = class extends o {
    nucleo;
    aros = [];
    acc = 0;
    ultimo = null;
    cierre = null;
    constructor(e, n) {
      super(e, n);
      let r = t();
      this.nucleo = a(r.glow, l.centro), this.nucleo.blendMode = `normal`, this.host.addChild(this.nucleo);
      for (let e = 0; e < c.aros; e++) {
        let t = a(r.ring, u[e % u.length] ?? l.violeta);
        t.blendMode = `normal`, this.aros.push(t), this.host.addChild(t)
      }
    }
    destroy() {
      super.destroy();
      for (let e of [this.nucleo, ...this.aros]) e.destroy()
    }
    cruiseHeight() {
      return 22
    }
    onWindup(e, t) {
      let n = this.mouthScreen();
      this.ondas(e, c.ondasCarga, n.x, n.y, n.scale, .5), this.dibujar(n.x, n.y, n.scale, .3 + .7 * t, t, 1), this.ordenar(-this.caster.z + .003)
    }
    onFlight(e, t) {
      this.ultimo = t, this.ondas(e, c.ondas, t.x, t.y, t.scale, .75), this.dibujar(t.x, t.y, t.scale, 1, 1, 1), this.ordenar(this.zOf(this.pos))
    }
    onImpact(e, t) {
      let n = this.target;
      if (n && !this.cierre) {
        let e = i(n);
        this.cierre = {
          x: e.x,
          y: e.y - e.hh * .6,
          s: n.depthScale
        }, this.affected && this.bruma(this.cierre.x, this.cierre.y, e.hw, this.cierre.s), this.ordenar(-n.z + .003)
      }
      let r = this.cierre ?? this.alUltimo(),
        a = Math.min(1, t / c.cierra);
      return !r || a >= 1 ? this.apagar() : (this.dibujar(r.x, r.y, r.s, 1.6 - 1.3 * a, 1, 1 - a * a), !1)
    }
    onFizzle(e, t) {
      let n = this.cierre ?? this.alUltimo();
      this.cierre = n;
      let r = Math.min(1, t / c.fizzle);
      return !n || r >= 1 ? this.apagar() : (this.dibujar(n.x, n.y, n.s, 1 + .8 * r, 1 - r, 1 - r), !1)
    }
    alUltimo() {
      return this.ultimo ? {
        x: this.ultimo.x,
        y: this.ultimo.y,
        s: this.ultimo.scale
      } : null
    }
    dibujar(e, t, n, r, i, a) {
      let o = this.radio * n * r;
      this.nucleo.visible = !0, this.nucleo.position.set(e, t), this.nucleo.scale.set(o / 64 * 1.6 * (.9 + .1 * Math.sin(this.time * 20))), this.nucleo.alpha = .75 * i * a, this.aros.forEach((n, r) => {
        let i = (this.time * c.latido + r / this.aros.length) % 1;
        n.visible = !0, n.position.set(e, t), n.scale.set(o / 64 * (.5 + 1.1 * i) * 1.4), n.alpha = a * (1 - i) * .9
      })
    }
    ordenar(e) {
      for (let t of [this.nucleo, ...this.aros]) t.zIndex = e
    }
    apagar() {
      for (let e of [this.nucleo, ...this.aros]) e.visible = !1;
      return !0
    }
    ondas(e, n, i, a, o, s) {
      let c = t();
      for (this.acc += e * n; this.acc >= 1;) {
        --this.acc;
        let e = u[Math.floor(r(0, u.length)) % u.length] ?? l.violeta;
        this.ctx.fx.particles.spawn({
          texture: c.ring,
          x: i,
          y: a,
          life: r(.45, .6),
          scaleFrom: .1 * o * s,
          scaleTo: .75 * o * s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: e,
          blend: `normal`,
          depthScale: o
        });
        let t = r(0, Math.PI * 2);
        this.ctx.fx.particles.spawn({
          texture: c.glow,
          x: i + Math.cos(t) * 8 * o,
          y: a + Math.sin(t) * 8 * o,
          vx: Math.cos(t) * 18 * o,
          vy: Math.sin(t) * 18 * o - 10 * o,
          drag: 1.5,
          life: .5,
          scaleFrom: .1 * o,
          scaleTo: .02 * o,
          alphaFrom: .8,
          alphaTo: 0,
          tint: l.mota,
          blend: `add`,
          depthScale: o
        })
      }
    }
    bruma(e, n, i, a) {
      let o = t();
      for (let t = 0; t < 14; t++) {
        let s = t / 14 * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: o.puff,
          x: e + Math.cos(s) * i * .6,
          y: n + Math.sin(s) * i * .3,
          vx: Math.cos(s) * 30 * a,
          vy: -r(10, 30) * a,
          drag: 1.2,
          life: r(.7, 1),
          scaleFrom: .16 * a,
          scaleTo: .5 * a,
          alphaFrom: .45,
          alphaTo: 0,
          tint: l.bruma,
          rotation: r(0, 6.28),
          rotationSpeed: r(-1, 1),
          depthScale: a
        })
      }
      this.ctx.fx.particles.spawn({
        texture: o.glow,
        x: e,
        y: n,
        life: .4,
        scaleFrom: .4 * a,
        scaleTo: 1.1 * a,
        alphaFrom: .5,
        alphaTo: 0,
        tint: l.violeta,
        blend: `add`,
        depthScale: a
      })
    }
  },
  f = {
    ...e,
    ...n(`hypnosis`),
    ...s(d, `hypnosis`)
  };
export {
  f as
  default
};
