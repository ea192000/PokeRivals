import {
  J as e
} from "/js/rules/regions.js";
import {
  i as t,
  l as n,
  o as r,
  vt as i
} from "/js/game/curves.js";
import {
  n as a,
  t as o,
  u as s
} from "/js/game/textures.js";
import {
  B as c,
  E as l,
  H as u,
  U as d,
  V as f
} from "/js/rules/rules.js";
import {
  d as p
} from "/js/effects/charge-shared.js";
import {
  n as m
} from "/js/effects/steel-diamond.js";
import {
  t as h
} from "/js/effects/thrust.js";
import {
  n as g,
  t as _
} from "/js/effects/johto-lunge.js";
import {
  i as v,
  n as y,
  r as b,
  t as x
} from "/js/effects/oriented-piece.js";
var S = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uPower;
uniform float uUp;
uniform float uGlint;
uniform float uHit;

const vec3 DEEP = vec3(0.20, 0.24, 0.33);
const vec3 BODY = vec3(0.37, 0.43, 0.55);
const vec3 LIT = vec3(0.74, 0.80, 0.90);
const vec3 COLD = vec3(0.70, 0.84, 1.00);
const vec3 WHITE = vec3(1.0, 1.0, 1.0);
${s}
${a}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uUp);
  vec2 d = q - vec2(-0.30, -0.30);
  float rho = length(d);
  float th = atan(d.y, d.x);
  float thS = 2.05;
  float thL = mix(thS, -0.62, uSweep);
  float span = 1.05;
  float u = (th - thL) / span;
  if (u < -0.1 || u > 2.2) { finalColor = vec4(0.0); return; }
  float w = mix(0.05, 0.40, smoothstep(0.0, 0.85, u));
  float fi = u * 7.0;
  float idx = floor(fi);
  float f = fract(fi);
  float outer = 0.95 + 0.07 * (1.0 - f) * smoothstep(0.05, 0.3, u);
  float n = fbm(vec2(u * 6.0 + uSeed, rho * 5.0 - uTime * 1.5));
  float inner = outer - w * (0.85 + 0.3 * n);
  float dOut = outer - rho;
  float dIn = rho - inner;
  float inside = smoothstep(-0.015, 0.02, dOut) * smoothstep(-0.03, 0.06 + 0.05 * n, dIn) * smoothstep(-0.05, 0.03, u);
  float isBlade = 1.0 - smoothstep(0.95, 1.05, u);
  float rad = clamp(dIn / max(outer - inner, 1e-3), 0.0, 1.0);
  float h = hash(vec2(idx, uSeed));
  vec3 col = mix(DEEP, BODY, 0.35 + 0.4 * h);
  col = mix(col, LIT, smoothstep(0.55, 0.95, rad) * (0.5 + 0.3 * h));
  col *= 0.76 + 0.24 * smoothstep(0.0, 0.2, f);
  float spec = exp(-pow((u - uGlint) * 4.0, 2.0)) * smoothstep(0.2, 0.9, rad);
  col = mix(col, COLD, spec * 0.85);
  col = mix(col, WHITE, spec * spec * 0.6);
  float edge = exp(-pow(dOut / 0.035, 2.0)) * (1.0 - 0.6 * smoothstep(0.2, 1.0, u));
  col = mix(col, WHITE, clamp(edge * (1.0 + 0.4 * spec + 0.6 * uHit), 0.0, 1.0));
  float a = inside * isBlade * uPower;
  float halo = exp(-max(-dOut, 0.0) * 14.0) * (1.0 - inside) * isBlade * smoothstep(-0.05, 0.1, u) * 0.22 * uPower;
  float tr = (1.0 - isBlade) * smoothstep(2.2, 1.0, u) * smoothstep(-0.02, 0.06, dOut) * smoothstep(-0.25, 0.1, dIn) * 0.48 * step(th, thS) * uPower;
  float border = 1.0 - smoothstep(1.12, 1.24, max(abs(vUV.x), abs(vUV.y)));
  vec3 rgb = col * a + COLD * halo + mix(LIT, WHITE, 0.25 + 0.3 * n) * tr;
  float alpha = a + halo + tr;
  finalColor = vec4(rgb, alpha) * border * uAlpha;
}
`,
  C = class extends x {
    constructor() {
      super(S, `steel-wing-blade`, {
        uSweep: 0,
        uPower: 0,
        uUp: 1,
        uGlint: 0,
        uHit: 0
      })
    }
  },
  w = {
    quad: 1.45,
    uv: 1.25,
    fade: .22,
    shake: 7,
    frio: 13163775
  },
  T = class {
    ctx;
    regla;
    caster;
    ala = new C;
    pendientes = [];
    soltarOyente;
    time = 0;
    fadeFrom = -1;
    hitAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, (this.caster.container.parent ?? e.fx.world).addChild(this.ala.mesh), this.soltarOyente = i(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id ? this.pendientes.push({
          nombre: e.nombre
        }) : e.tipo === `etapa` && e.stat === `defensa` && e.cambio > 0 && this.pendientes.push({
          subio: e.a
        })
      })
    }
    update(e) {
      this.time += e;
      let i = this.regla;
      if (i.fin?.tipo === `ahogo`) return this.ala.hide(), this.soltarOyente(), !0;
      this.caster.isAlive && (i.fase === `charge` ? this.caster.reproject() : this.caster.applyProjection(this.ctx.fx.camX));
      for (let e of this.pendientes.splice(0))`nombre` in e ? this.alFase(e.nombre) : e.subio === this.caster && this.defensaSube();
      switch (i.fase) {
        case `charge`: {
          let e = n(i.tFase, 0, g.carga);
          this.dibujar(u(this.caster.pos, i.dir, i.alcance, 0).cruce, -.08 * (1 - e), r(e), .75 + .25 * e), this.juntarAcero(e);
          break
        }
        case `lunge`:
          this.dibujar(this.cruce(), t(i.k), 1, 1, t(i.k)), this.estelaDeVelocidad(), this.chispasDelArco();
          break;
        case `stuck`:
          this.dibujar(this.cruce(), 1, 1, 1);
          break;
        case `recover`:
        case `done`: {
          let e = this.fadeFrom < 0 ? 1 : n(this.time, this.fadeFrom, this.fadeFrom + w.fade);
          e >= 1 ? this.ala.hide() : this.dibujar(this.cruce(), 1 + .12 * e, 1 - .3 * e, (1 - e) * (1 - e));
          break
        }
      }
      i.fase === `done` && this.soltarOyente();
      let a = this.fadeFrom >= 0 && this.time - this.fadeFrom >= w.fade;
      return i.fase === `done` && (a || this.fadeFrom < 0)
    }
    destroy() {
      this.soltarOyente(), this.ala.destroy()
    }
    cruce() {
      let e = this.regla;
      return u(e.origen, e.dir, e.alcance, e.k).cruce
    }
    alFase(e) {
      e === `golpe` ? this.alPegar() : e === `fallo` ? this.chispas(this.cruce(), .3) : e === `recover` && (this.fadeFrom = this.time)
    }
    dibujar(e, t, n, r, i) {
      if (!this.caster.isAlive) {
        this.ala.hide();
        return
      }
      let a = b(e, y(this.caster), this.ctx.fx.camX),
        o = p(e, this.regla.dir, this.ctx.fx.camX),
        s = this.regla.radio * a.s * w.quad;
      this.ala.dibujar({
        cx: a.x,
        cy: a.y,
        ax: o.x,
        ay: o.y,
        halfAlong: s * v(o.foreshorten),
        halfAcross: s,
        uv: w.uv
      }, this.time, r);
      let c = this.ala.uni;
      c.uSweep = t, c.uPower = n, c.uUp = o.x >= 0 ? -1 : 1, c.uGlint = i === void 0 ? this.time * 1.6 % 1.4 - .2 : .9 - i * .8, c.uHit = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / .18), this.ala.mesh.zIndex = Math.max(this.caster.container.zIndex, -e.z) + .002
    }
    alPegar() {
      let e = this.regla.fin?.golpe;
      e && (this.hitAt = this.time, e.out && e.out.dano > 0 && e.a.flashTint(14674175, .16), this.ctx.fx.shake(w.shake, .16), this.ctx.fx.flash(15266047, .07, .08), this.chispas(e.en, 1), this.clang(e.en))
    }
    clang(e) {
      let t = b(e, y(this.caster), this.ctx.fx.camX),
        n = t.s,
        r = o();
      this.ctx.fx.particles.spawn({
        texture: r.ring,
        x: t.x,
        y: t.y,
        life: .22,
        scaleFrom: .2 * n,
        scaleTo: .75 * n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: w.frio,
        depthScale: n
      });
      for (let e of [0, Math.PI / 2]) this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: t.x,
        y: t.y,
        life: .12,
        scaleFrom: .5 * n,
        scaleTo: .15 * n,
        alphaFrom: .9,
        alphaTo: 0,
        rotation: e,
        stretch: 3,
        tint: 16777215,
        blend: `add`,
        depthScale: n
      });
      this.ctx.fx.particles.burst(10, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          i = (260 + Math.random() * 180) * n;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 1100 * n,
          drag: .6,
          life: .4 + Math.random() * .15,
          scaleFrom: .22 * n,
          scaleTo: .1 * n,
          alphaFrom: 1,
          alphaTo: .2,
          tint: Math.random() < .5 ? w.frio : 16770984,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      })
    }
    chispasDelArco() {
      if (!this.caster.isAlive || Math.random() > .8) return;
      let e = this.cruce(),
        t = b(e, y(this.caster), this.ctx.fx.camX),
        n = t.s,
        r = p(e, this.regla.dir, this.ctx.fx.camX),
        i = this.regla.radio * n;
      this.ctx.fx.particles.burst(2, () => {
        let e = Math.atan2(r.y, r.x) + (Math.random() - .5) * 1.6,
          a = (160 + Math.random() * 140) * n;
        return {
          texture: o().streak,
          x: t.x + r.x * i * .8,
          y: t.y + r.y * i * .8 - i * .3,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a - 60 * n,
          gravity: 700 * n,
          drag: 1.2,
          life: .18 + Math.random() * .1,
          scaleFrom: .2 * n,
          scaleTo: .05 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? 16777215 : w.frio,
          faceVelocity: !0,
          stretch: 2.2,
          blend: `add`,
          depthScale: n
        }
      })
    }
    defensaSube() {
      if (!this.caster.isAlive) return;
      this.caster.flashTint(11846876, .3);
      let e = y(this.caster),
        t = b(this.caster.pos, e * .5, this.ctx.fx.camX),
        n = t.s,
        r = m();
      this.ctx.fx.particles.burst(8, i => {
        let a = i / 8 * Math.PI * 2;
        return {
          texture: r,
          x: t.x + Math.cos(a) * e * .45 * n,
          y: t.y + Math.sin(a) * e * .2 * n,
          vx: 0,
          vy: -(70 + Math.random() * 40) * n,
          drag: 1.5,
          life: .5,
          scaleFrom: .18 * n,
          scaleTo: .12 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: a,
          rotationSpeed: 4,
          depthScale: n
        }
      })
    }
    chispas(e, t) {
      let n = b(e, y(this.caster), this.ctx.fx.camX),
        r = n.s,
        i = o(),
        a = p(e, this.regla.dir, this.ctx.fx.camX),
        s = Math.atan2(a.y, a.x);
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .4 * r * t,
        scaleTo: .8 * r * t,
        alphaFrom: .4,
        alphaTo: 0,
        tint: 16054527,
        blend: `add`,
        depthScale: r
      }), this.ctx.fx.particles.burst(Math.round(24 * t), () => {
        let e = s + (Math.random() - .5) * 2.4,
          t = (200 + Math.random() * 300) * r;
        return {
          texture: i.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .8 - 90 * r,
          gravity: 520 * r,
          drag: 1.6,
          life: .22 + Math.random() * .2,
          scaleFrom: .34 * r,
          scaleTo: .06 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .45 ? 16777215 : 13163775,
          blend: Math.random() < .3 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        }
      });
      let c = m();
      this.ctx.fx.particles.burst(Math.round(7 * t), () => {
        let e = s + (Math.random() - .5) * 2,
          t = (120 + Math.random() * 160) * r;
        return {
          texture: c,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 140 * r,
          gravity: 600 * r,
          drag: .8,
          life: .45 + Math.random() * .25,
          scaleFrom: .22 * r,
          scaleTo: .16 * r,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: r
        }
      })
    }
    juntarAcero(e) {
      if (!this.caster.isAlive || Math.random() > .7) return;
      let t = b(this.caster.pos, y(this.caster) * 1.5, this.ctx.fx.camX),
        n = t.s,
        r = o(),
        i = Math.random() * Math.PI * 2,
        a = (28 + Math.random() * 14) * n,
        s = .13;
      this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: t.x + Math.cos(i) * a,
        y: t.y + Math.sin(i) * a,
        vx: -Math.cos(i) * (a / s),
        vy: -Math.sin(i) * (a / s),
        life: s,
        scaleFrom: .2 * n,
        scaleTo: .06 * n,
        alphaFrom: .5,
        alphaTo: .6 + .4 * e,
        tint: 6253440,
        faceVelocity: !0,
        stretch: 2,
        depthScale: n
      })
    }
    estelaDeVelocidad() {
      let e = b(this.caster.pos, y(this.caster), this.ctx.fx.camX),
        t = e.s,
        n = p(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        r = o();
      for (let i = 0; i < 2; i++) {
        let a = (Math.random() - .5) * 40 * t,
          o = (240 + Math.random() * 160) * t;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: e.x - n.y * a,
          y: e.y + n.x * a,
          vx: -n.x * o,
          vy: -n.y * o,
          drag: 4,
          life: .16,
          scaleFrom: .4 * t,
          scaleTo: .08 * t,
          alphaFrom: .8,
          alphaTo: 0,
          tint: i === 0 ? 14674165 : 8161438,
          faceVelocity: !0,
          stretch: 3.4,
          depthScale: t
        })
      }
    }
  },
  E = {
    alcancePorDefecto: g.alcance,
    radioPorDefecto: g.radio,
    frente: f,
    paso: c.paso,
    alcanza: d
  },
  D = {
    ...e,
    cast: (e, t, n, r) => _(e, t, n, r),
    bot: l(E),
    cast: (e, t, n, r) => _(e, t, n, r, t => e.fx.add(new T(e, t))),
    indicator: h(E)
  };
export {
  D as
  default
};
