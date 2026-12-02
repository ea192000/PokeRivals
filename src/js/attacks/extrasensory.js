import {
  ja as e,
  ot as t
} from "/js/rules/regions.js";
import {
  gt as n,
  n as r,
  o as i,
  t as a
} from "/js/game/curves.js";
import {
  f as o,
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
  l as d
} from "/js/rules/rules.js";
import {
  t as f
} from "/js/game/psychic-aura.js";
import {
  n as p,
  t as m
} from "/js/game/visual-random.js";
import {
  t as h
} from "/js/game/psychic-shared.js";
import {
  c as g
} from "/js/effects/beam-shared.js";
import {
  t as _
} from "/js/effects/psychic-parts.js";
import {
  t as v
} from "/js/rules/rule-visual.js";
import {
  n as y
} from "/js/effects/landing.js";
import {
  r as b,
  t as x
} from "/js/rules/psychic-rule.js";
var S = {
    hondo: 5906344,
    violeta: 8008447,
    lila: 13081599,
    celeste: 9429247,
    nucleo: 15918847
  },
  C = {
    rim: [.62, .9, 1],
    haloNear: [.46, .24, 1],
    haloFar: [.28, .12, .82],
    veil: [.62, .52, 1]
  },
  w = {
    anillos: 3,
    anilloDesde: 3,
    ondas: 3,
    ondaRadio: 22,
    temblor: 3.2,
    apaga: .35
  },
  T = 27.5,
  E = class extends v {
    auraLanzador = this.pieza(new f(7, C));
    auraAgarrado = this.pieza(new f(10, C));
    fantasmas;
    piso = this.pieza(new c);
    ondas = [];
    ojos;
    finEn = -1;
    constructor(e, t) {
      super(e, t);
      let n = s();
      this.fantasmas = this.pieza(new _(e.fx.behind, [S.violeta, S.celeste]));
      for (let e = 0; e < w.ondas; e++) {
        let t = this.pieza(g(n.ring, e === 1 ? S.celeste : S.violeta));
        t.blendMode = `normal`, this.ondas.push(t)
      }
      this.ojos = this.pieza(g(n.glow, S.lila)), e.fx.floor.addChild(this.piso), e.fx.world.addChild(this.auraLanzador.mesh, this.auraAgarrado.mesh, ...this.ondas, this.ojos)
    }
    alFase(e) {
      if (e.nombre === `azote` && e.a) {
        let t = e.a.spriteScreenCenter;
        this.chispas(t.x, t.y, e.a.depthScale, 18, 1), this.ctx.fx.particles.spawn({
          texture: s().ring,
          x: t.x,
          y: t.y,
          life: .26,
          scaleFrom: .2 * e.a.depthScale,
          scaleTo: 1.2 * e.a.depthScale,
          alphaFrom: .9,
          alphaTo: 0,
          tint: S.lila,
          blend: `add`,
          depthScale: e.a.depthScale
        }), (e.dano ?? 0) > 0 && e.a.flashTint(S.lila, .2), this.ctx.fx.shake(2.4, .12)
      } else e.nombre === `cierre-en-falso` && this.chispas(...this.enPiso(), 8, .5)
    }
    dibujar() {
      let e = this.regla;
      if (this.piso.clear(), e.fase === `aviso`) return this.dibujarLanzador(1), this.dibujarAviso(), !1;
      if (e.fase === `sosten` && e.held) return this.dibujarLanzador(1), this.dibujarTemblor(e.held, this.time - e.grabAt), !1;
      this.esconderAgarrado(), this.finEn < 0 && (this.finEn = this.time);
      let t = 1 - a((this.time - this.finEn) / w.apaga);
      return this.dibujarLanzador(t), e.fase === `fin` && t <= 0
    }
    dibujarLanzador(e) {
      let t = this.caster;
      if (t.isRetired || e <= .01) {
        this.auraLanzador.hide(), this.ojos.visible = !1;
        return
      }
      let n = t.spriteScreenCenter,
        r = t.renderScale,
        i = .75 + .25 * Math.sin(this.time * 18),
        o = a(this.time / .08) * e;
      this.auraLanzador.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: t.currentTexture,
        time: this.time,
        power: .9 * i,
        alpha: o
      });
      let s = t.barScreenAnchor;
      this.ojos.visible = !0, this.ojos.position.set(n.x, s.y + (n.y - s.y) * .3), this.ojos.scale.set((.14 + .05 * i) * t.depthScale), this.ojos.alpha = .8 * o
    }
    dibujarAviso() {
      let e = this.regla,
        t = this.ctx.fx.camX,
        n = a(this.time / h);
      u(this.piso, e.target, e.radio, t, S.hondo, .18 + .12 * n), l(this.piso, e.target, e.radio, t, {
        width: 2,
        color: S.violeta,
        alpha: .7
      });
      for (let i = 0; i < w.anillos; i++) {
        let o = i * .18,
          s = a((n - o) / (1 - o));
        if (s >= 1) continue;
        let c = e.radio * (1 + (w.anilloDesde - 1) * (1 - r(s)));
        l(this.piso, e.target, c, t, {
          width: 2 + 2.5 * s,
          color: i === 1 ? S.celeste : S.lila,
          alpha: (.3 + .7 * s) * a(this.time / .1)
        })
      }
    }
    dibujarTemblor(e, t) {
      let n = e.spriteScreenCenter,
        r = e.renderScale,
        o = e.depthScale || 1,
        s = a(t / b),
        c = a(t / .05),
        l = Math.sin(this.time * 95) * w.temblor * o * (1 - .4 * s);
      e.setSquash(1 + .04 * Math.sin(this.time * 80), 1 - .04 * Math.sin(this.time * 80)), this.auraAgarrado.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: e.currentTexture,
        time: this.time,
        power: .85 + .15 * Math.sin(this.time * 30),
        alpha: c
      }), this.fantasmas.draw(e.currentTexture, n.x, n.y, r.x, r.y, {
        x: 2.5 * o + Math.abs(l),
        y: l * .3
      }, .65 * c);
      let d = Math.max(10 * o, (n.y - e.barScreenAnchor.y) * 1.2);
      this.ondas.forEach((e, t) => {
        let r = (this.time * 6 + t / this.ondas.length) % 1,
          a = (d * .6 + w.ondaRadio * o * i(r)) / T;
        e.visible = !0, e.position.set(n.x + l * (t % 2 ? -1 : 1), n.y), e.scale.set(a * (1 + .06 * Math.sin(this.time * 70 + t)), a * .85), e.alpha = c * (1 - r) * .85
      }), u(this.piso, e.pos, 18, this.ctx.fx.camX, S.violeta, .3 * c), Math.random() < .5 && this.chispas(n.x + m(-1, 1) * d * .5, n.y + m(-1, 1) * d * .4, o, 1, .4)
    }
    esconderAgarrado() {
      this.auraAgarrado.hide(), this.fantasmas.hide();
      for (let e of this.ondas) e.visible = !1;
      let e = this.regla.held;
      e && !e.isRetired && e.setSquash(1)
    }
    enPiso() {
      let t = e(this.regla.target.x, this.regla.target.z, this.ctx.fx.camX);
      return [t.sx, t.sy - 12 * t.scale, t.scale]
    }
    chispas(e, t, n, r, i) {
      let a = s();
      for (let o = 0; o < r; o++) {
        let r = m(0, Math.PI * 2),
          o = m(60, 180) * i * n;
        this.ctx.fx.particles.spawn({
          texture: a.spark,
          x: e,
          y: t,
          vx: Math.cos(r) * o,
          vy: Math.sin(r) * o * .7,
          drag: 3,
          life: m(.25, .45),
          scaleFrom: .16 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p([S.violeta, S.lila, S.celeste, S.nucleo]),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: n
        })
      }
    }
  };

function D(e, t, r, i, a) {
  let s = new x(e, t, r, d(e, t, i, o(r)), {
    alza: !1
  });
  return a?.(s), n(e).add(s), !0
}
var O = {
  ...t,
  cast: (e, t, n, r) => D(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= o(e),
    lead: () => h
  },
  cast: (e, t, n, r) => D(e, t, n, r, t => e.fx.add(new E(e, t))),
  indicator: y(`proyectil`, 26, o)
};
export {
  O as
  default
};
