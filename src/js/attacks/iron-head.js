import {
  $a as e,
  q as t
} from "/js/rules/regions.js";
import {
  D as n,
  a as r,
  l as i,
  o as a,
  vt as o
} from "/js/game/curves.js";
import {
  n as s,
  t as c,
  u as l
} from "/js/game/textures.js";
import {
  $ as u,
  E as d,
  Q as f,
  nt as p,
  tt as m
} from "/js/rules/rules.js";
import {
  t as h
} from "/js/game/battle-events.js";
import {
  t as g
} from "/js/game/earthquake-palette.js";
import {
  d as _
} from "/js/effects/charge-shared.js";
import {
  n as v
} from "/js/effects/headbutt-shapes.js";
import {
  n as y
} from "/js/effects/steel-diamond.js";
import {
  t as b
} from "/js/effects/thrust.js";
import {
  r as x,
  t as S
} from "/js/effects/johto-lunge.js";
import {
  r as C,
  t as w
} from "/js/effects/oriented-piece.js";
var T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uPower;
uniform float uFront;
uniform float uUp;
uniform float uGlint;
uniform float uHit;

const vec3 DEEP = vec3(0.17, 0.21, 0.30);
const vec3 BODY = vec3(0.36, 0.42, 0.54);
const vec3 LIT = vec3(0.78, 0.84, 0.93);
const vec3 COLD = vec3(0.72, 0.86, 1.00);
const vec3 WHITE = vec3(1.0, 1.0, 1.0);
${l}
${s}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uUp);
  float rho = length(q);
  float cosA = q.x / max(rho, 1e-3);
  float side = abs(atan(q.y, q.x));
  float fwd = mix(1.0, smoothstep(-0.75, 0.8, cosA), uFront);
  // el casco: cáscara gruesa adelante, que se afina hacia la nuca
  float thick = mix(0.16, 0.5, fwd);
  float r0 = 1.0 + 0.1 * fwd * uFront;
  float n = fbm(q * 3.0 + vec2(uSeed, 0.0));
  float d = rho - r0 + (n - 0.5) * 0.06;
  float shell = smoothstep(thick + 0.04, thick - 0.05, abs(d + thick * 0.35));
  // las placas trepan de la nuca a la frente mientras se forma
  float reveal = smoothstep(0.0, 0.3, uPower * 3.6 - (3.14159 - side) * 0.95);
  // caras planas irregulares: celdas por ruido, cada una con su normal
  vec2 cell = floor(vec2(side * 2.2 + n * 1.3, (rho - r0) * 5.0 + n * 0.9 + uSeed));
  float h = hash(cell);
  vec3 nrm = normalize(vec3(q * 0.9 + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.7, 0.55));
  vec3 L = normalize(vec3(-0.35, 0.75, 0.55));
  float lam = clamp(dot(nrm, L), 0.0, 1.0);
  vec3 col = mix(DEEP, BODY, 0.3 + 0.5 * lam);
  col = mix(col, LIT, smoothstep(0.62, 0.95, lam) * (0.55 + 0.35 * h));
  // brillo especular que barre el casco de lado a lado
  float spec = exp(-pow(dot(q, vec2(0.45, 0.89)) - uGlint, 2.0) * 22.0) * shell;
  col = mix(col, COLD, spec * 0.75);
  // la frente: filo blanco (la punta blanca del acero) que se enciende al pegar
  vec2 cap = q - vec2(1.02 * uFront, 0.0);
  float tip = exp(-dot(cap, cap) * mix(2.5, 7.0, uFront)) * fwd;
  col = mix(col, WHITE, clamp(tip * (0.55 + 0.6 * uHit) + spec * 0.25, 0.0, 1.0));
  float fill = (1.0 - smoothstep(0.2, 0.95, rho)) * 0.16 * fwd;
  float a = clamp(shell * 0.96 + fill, 0.0, 1.0) * reveal;
  // aire frío alrededor del metal, poco
  float halo = exp(-max(rho - r0 - thick * 0.5, 0.0) * 6.0) * (1.0 - shell) * 0.18 * fwd * reveal;
  float border = 1.0 - smoothstep(1.45, 1.6, max(abs(vUV.x), abs(vUV.y)));
  vec3 rgb = col * a + COLD * halo;
  finalColor = vec4(rgb, a + halo) * border * uAlpha;
}
`,
  E = class extends w {
    constructor() {
      super(T, `iron-head-shell`, {
        uPower: 0,
        uFront: 1,
        uUp: 1,
        uGlint: 0,
        uHit: 0
      })
    }
  },
  D = {
    headHeight: 1.6,
    quad: 1.6,
    fade: .18,
    shake: 9
  },
  O = class {
    ctx;
    regla;
    caster;
    casco = new E;
    pendientes = [];
    soltarOyente;
    time = 0;
    fadeFrom = -1;
    hitAt = -1;
    unsquashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.casco.mesh), this.soltarOyente = o(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fin?.tipo === `ahogo`) return this.casco.hide(), this.unsquash(), this.soltarOyente(), !0;
      t.fase !== `charge` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (t.fase) {
        case `charge`: {
          let e = i(t.tFase, 0, x.carga);
          this.dibujar(r(e, 1.6), 1), this.caster.setSquash(1 - .12 * a(e), 1 + .07 * a(e)), this.motasDeMetal(e);
          break
        }
        case `lunge`:
          this.dibujar(1, 1), this.rayas();
          break;
        case `stuck`:
          this.dibujar(1, 1);
          break;
        case `recover`:
        case `done`: {
          let e = this.fadeFrom < 0 ? 1 : i(this.time, this.fadeFrom, this.fadeFrom + D.fade);
          e >= 1 ? this.casco.hide() : this.dibujar(1, (1 - e) * (1 - e));
          break
        }
      }
      t.fase === `done` && (this.unsquash(), this.soltarOyente());
      let n = this.fadeFrom < 0 || this.time - this.fadeFrom >= D.fade;
      return t.fase === `done` && n
    }
    destroy() {
      this.soltarOyente(), this.unsquash(), this.casco.destroy()
    }
    get origin() {
      return this.regla.fase === `charge` ? this.caster.pos : this.regla.origen
    }
    unsquash() {
      this.unsquashed || (this.unsquashed = !0, this.caster.isRetired || this.caster.setSquash(1, 1))
    }
    alFase(e) {
      e === `lunge` ? (this.caster.setSquash(1, 1), this.polvo(this.caster, 10, 120)) : e === `golpe` ? this.clang() : e === `fallo` ? this.chispas(this.cabeza(), .3) : e === `recover` && (this.fadeFrom = this.time)
    }
    cabeza() {
      let e = this.regla,
        t = p(this.origin, e.dir, e.alcance, e.k).cabeza,
        n = Math.max(.001, this.caster.depthScale),
        r = (this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y) / n * D.headHeight;
      return C(t, Math.max(8, r), this.ctx.fx.camX)
    }
    dibujar(e, t) {
      if (!this.caster.isAlive) {
        this.casco.hide();
        return
      }
      let n = this.cabeza(),
        r = _(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        i = this.regla.radio * n.s * D.quad;
      this.casco.dibujar({
        cx: n.x,
        cy: n.y,
        ax: r.x,
        ay: r.y,
        halfAlong: i,
        halfAcross: i,
        uv: D.quad
      }, this.time, t);
      let a = this.casco.uni;
      a.uPower = Math.max(0, e), a.uFront = v(r.foreshorten), a.uUp = r.x >= 0 ? -1 : 1, a.uGlint = this.time * 2.2 % 3 - 1.5, a.uHit = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / .22)
    }
    clang() {
      let e = this.regla.fin?.golpe;
      if (!e) return;
      this.hitAt = this.time;
      let t = e.a;
      e.out && e.out.dano > 0 && (t.flashTint(14674175, .18), e.retrocede && (t.reproject(), this.ctx.fx.floatingText(n(t), h().retrocede, 15002879, t.depthScale))), this.ctx.fx.shake(D.shake, .24), this.ctx.fx.flash(15266047, .14, .1), this.chispas(this.cabeza(), 1), this.polvo(t, 16, 150)
    }
    chispas(e, t) {
      let n = e.s,
        r = c(),
        i = _(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        a = Math.atan2(i.y, i.x),
        o = e.x + i.x * this.regla.radio * n * .8,
        s = e.y + i.y * this.regla.radio * n * .8;
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: o,
        y: s,
        life: .2,
        scaleFrom: .7 * n * t,
        scaleTo: 1.7 * n * t,
        alphaFrom: .85,
        alphaTo: 0,
        tint: 16054527,
        blend: `add`,
        depthScale: n
      });
      for (let e of [0, Math.PI / 2]) this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: o,
        y: s,
        life: .16,
        scaleFrom: 1.6 * n * t,
        scaleTo: .4 * n * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        rotation: e + .4,
        stretch: 4,
        depthScale: n
      });
      this.ctx.fx.particles.burst(Math.round(40 * t), () => {
        let e = a + (Math.random() - .5) * 3.2,
          t = (220 + Math.random() * 360) * n;
        return {
          texture: r.streak,
          x: o,
          y: s,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .8 - 110 * n,
          gravity: 560 * n,
          drag: 1.4,
          life: .25 + Math.random() * .25,
          scaleFrom: .38 * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? 16777215 : 12900607,
          blend: Math.random() < .5 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        }
      });
      let l = y();
      this.ctx.fx.particles.burst(Math.round(11 * t), () => {
        let e = a + (Math.random() - .5) * 2.6,
          t = (130 + Math.random() * 190) * n;
        return {
          texture: l,
          x: o,
          y: s,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 170 * n,
          gravity: 620 * n,
          drag: .7,
          life: .5 + Math.random() * .3,
          scaleFrom: .26 * n,
          scaleTo: .18 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 20,
          depthScale: n
        }
      })
    }
    polvo(t, n, r) {
      let i = c(),
        a = g(e(this.ctx)),
        o = t.feetScreenPoint,
        s = t.depthScale;
      this.ctx.fx.smoke.burst(n, e => {
        let t = e / n * Math.PI * 2 + Math.random() * .3,
          c = r * (.6 + Math.random() * .6) * s;
        return {
          texture: i.puff,
          x: o.x,
          y: o.y,
          vx: Math.cos(t) * c,
          vy: Math.sin(t) * c * .35 - 12 * s,
          drag: 3,
          life: .5 + Math.random() * .3,
          scaleFrom: .15 * s,
          scaleTo: .5 * s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? a.dust : a.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: s
        }
      })
    }
    motasDeMetal(e) {
      if (!this.caster.isAlive || Math.random() > .8) return;
      let t = this.cabeza(),
        n = c(),
        r = t.s;
      for (let i = 0; i < 2; i++) {
        let i = Math.random() * Math.PI * 2,
          a = (30 + Math.random() * 16) * r,
          o = .12;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x + Math.cos(i) * a,
          y: t.y + Math.sin(i) * a,
          vx: -Math.cos(i) * (a / o),
          vy: -Math.sin(i) * (a / o),
          life: o,
          scaleFrom: .22 * r,
          scaleTo: .06 * r,
          alphaFrom: .4,
          alphaTo: .5 + .5 * e,
          tint: 11846362,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        })
      }
    }
    rayas() {
      let e = this.cabeza(),
        t = e.s,
        n = _(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        r = c(),
        i = this.regla.radio * t;
      for (let a = 0; a < 3; a++) {
        let a = (Math.random() - .5) * 3 * i,
          o = (260 + Math.random() * 200) * t;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: e.x - n.y * a - n.x * i,
          y: e.y + n.x * a - n.y * i,
          vx: -n.x * o,
          vy: -n.y * o,
          drag: 4,
          life: .15,
          scaleFrom: .42 * t,
          scaleTo: .1 * t,
          alphaFrom: .7,
          alphaTo: 0,
          tint: 14213872,
          faceVelocity: !0,
          stretch: 3,
          depthScale: t
        })
      }
    }
  },
  k = {
    alcancePorDefecto: x.alcance,
    radioPorDefecto: x.radio,
    frente: u,
    paso: f.paso,
    alcanza: m
  },
  A = {
    ...t,
    cast: (e, t, n, r) => S(e, t, n, r),
    bot: d(k),
    cast: (e, t, n, r) => S(e, t, n, r, t => e.fx.add(new O(e, t))),
    indicator: b(k)
  };
export {
  A as
  default
};
