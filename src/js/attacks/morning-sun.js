import {
  y as e
} from "/js/rules/regions.js";
import {
  D as t,
  l as n,
  o as r,
  vt as i,
  wn as a
} from "/js/game/curves.js";
import {
  _ as o,
  t as s,
  u as c
} from "/js/game/textures.js";
import {
  gt as l,
  s as u
} from "/js/rules/rules.js";
import {
  n as d
} from "/js/game/visual-random.js";
import {
  n as f,
  r as p
} from "/js/game/shader-mesh.js";
import {
  t as m
} from "/js/effects/self-heal.js";
var h = 9305962,
  g = {
    solAlto: 3.4,
    solMinAlto: 72,
    solRadio: .46,
    asoma: .12,
    cae: .3,
    polvo: 26
  },
  _ = {
    core: [1, .98, .88],
    oro: [1, .8, .36],
    corona: [1, .55, .2]
  },
  v = [16773576, 16765562, 16757575],
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uRise;
uniform float uReach;
uniform float uPower;
uniform float uAlpha;
uniform float uSunY;
uniform float uSunR;
uniform vec3 uCore;
uniform vec3 uGold;
uniform vec3 uCorona;
uniform vec4 uColor;

${c}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.03 + vec2(4.1, 1.7)) + 0.15 * noise(p * 4.1 + vec2(1.3, 7.9));
}

void main() {
  // x en altos del sprite (0 al centro), y en altos del sprite desde los pies (hacia arriba)
  vec2 p = vUV;
  float t = uTime;
  // el sol: disco blanco cálido que hierve apenas en el borde, con corona y rayos que giran lento
  vec2 m = p - vec2(0.0, uSunY);
  float r = uSunR * mix(0.4, 1.0, uRise);
  float d = length(m);
  float ang = atan(m.y, m.x);
  float hierve = (fbm(m * 10.0 + uSeed + t * 1.4) - 0.5) * r * 0.14;
  float disco = 1.0 - smoothstep(r * 0.9, r * 1.02, d + hierve);
  float rayosA = pow(abs(sin(ang * 6.0 + t * 0.7)), 10.0);
  float rayosB = pow(abs(sin(ang * 9.0 - t * 0.5 + 1.3)), 14.0) * 0.7;
  float largo = r * (1.25 + 0.55 * fbm(vec2(ang * 3.0 + uSeed, t * 0.8)));
  float rayos = max(rayosA, rayosB) * smoothstep(r * 0.95, r * 1.1, d) * (1.0 - smoothstep(r, r + largo * 1.1, d));
  float corona = exp(-pow(max(d - r * 0.9, 0.0) / (r * 0.75), 2.0));
  float sol = clamp(rayos * 0.85 + corona * 0.7, 0.0, 1.0) * (1.0 - disco);
  // el aura que cae del sol a los pies: un cono de luz cálida que se ensancha, con bandas que bajan
  float yN = clamp(p.y / max(uSunY, 1e-3), 0.0, 1.0);
  float ancho = mix(1.15, r * 0.85, yN);
  float n = fbm(vec2(p.x * 3.5 + uSeed, p.y * 0.9 - t * 0.6));
  float bandas = 0.55 + 0.45 * smoothstep(0.2, 0.95, sin(p.y * 7.0 + t * 9.0 + n * 2.5) * 0.5 + 0.5);
  float frente = 1.0 - uReach;
  float baja = smoothstep(frente - 0.04, frente + 0.1, yN + (n - 0.5) * 0.06);
  float cono = exp(-pow(p.x / ancho, 2.0) * 1.4) * baja * smoothstep(-0.04, 0.08, p.y) * (1.0 - smoothstep(uSunY - r, uSunY, p.y));
  float aura = cono * (0.36 + 0.3 * bandas + 0.1 * n);
  // a los pies el aura se junta en un charco de sol, y abraza al cuerpo (queda detrás del sprite: se ve como contorno)
  float charco = exp(-pow(p.y / 0.06, 2.0)) * exp(-p.x * p.x * 1.6) * smoothstep(0.75, 1.0, uReach);
  float abrazo = exp(-(p.x * p.x / 0.3 + pow(p.y - 0.5, 2.0) / 0.4)) * smoothstep(0.85, 1.0, uReach);
  vec3 c = mix(uCorona, uGold, clamp(cono * 1.2 + abrazo, 0.0, 1.0));
  c = mix(c, uCore, clamp(bandas * cono * 0.35 + charco * 0.6 + abrazo * 0.4, 0.0, 1.0));
  float a = aura + charco * 0.8 + abrazo * 0.55;
  // el sol encima del aura
  vec3 coronaC = mix(uCorona, uGold, clamp(corona + rayos * 0.5, 0.0, 1.0));
  c = mix(c, coronaC, sol);
  a = max(a, sol);
  c = mix(c, uCore, disco);
  a = max(a, disco);
  float alpha = clamp(a, 0.0, 1.0) * uPower * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  b = {
    lados: 1.45,
    abajo: .1
  },
  x = class extends f {
    constructor() {
      super(new o({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: y,
        name: `morning-sun-aura`,
        uniforms: {
          uTime: p(0),
          uSeed: p(Math.random() * 40),
          uRise: p(0),
          uReach: p(0),
          uPower: p(0),
          uAlpha: p(1),
          uSunY: p(2.6),
          uSunR: p(.36),
          uCore: {
            value: new Float32Array(_.core),
            type: `vec3<f32>`
          },
          uGold: {
            value: new Float32Array(_.oro),
            type: `vec3<f32>`
          },
          uCorona: {
            value: new Float32Array(_.corona),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.power > .002;
      if (this.mesh.visible = t, !t) return;
      let {
        fx: n,
        fy: r,
        h: i,
        sunY: a,
        sunR: o
      } = e, s = a + o * 3, {
        lados: c,
        abajo: l
      } = b;
      this.geometry.positions = new Float32Array([n - c * i, r - s * i, n + c * i, r - s * i, n + c * i, r + l * i, n - c * i, r + l * i]), this.geometry.uvs = new Float32Array([-c, s, c, s, c, -l, -c, -l]), Object.assign(this.u, {
        uTime: e.time,
        uRise: e.rise,
        uReach: e.reach,
        uPower: e.power,
        uAlpha: e.alpha,
        uSunY: a,
        uSunR: o
      })
    }
  },
  S = class {
    ctx;
    regla;
    caster;
    aura = new x;
    acc = 0;
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.behind.addChild(this.aura.mesh), this.soltarOyente = i(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (!this.caster.isAlive || this.caster.isRetired) return !0;
      let t = this.regla.t,
        i = this.size(),
        {
          asoma: o,
          cae: s,
          solRadio: c
        } = g,
        u = r(n(t, 0, o)),
        d = r(n(t, o * .5, o * .5 + s)),
        f = this.regla.curada ? Math.exp(-(t - a.cura) * 5) * .5 : 0,
        p = 1 - n(t, a.quieto - .3, a.quieto + l);
      return this.aura.draw({
        ...i,
        sunR: c * (1 + f * .3),
        time: t,
        rise: u,
        reach: d,
        power: Math.min(1, .85 + f),
        alpha: p
      }), t < a.quieto && this.emitPolvo(e, i, d), this.regla.terminada
    }
    destroy() {
      this.soltarOyente(), this.aura.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase` || e.proceso !== this.regla.id || e.nombre !== `cura`) return;
      let n = e.dano ?? 0;
      this.caster.flashTint(16773312, .18), this.caster.reproject(), n > 0 && this.ctx.fx.floatingText(t(this.caster), `+${n}`, h, this.caster.depthScale * 1.15), this.remolino()
    }
    size() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = Math.max(26 * t, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y)),
        {
          solAlto: r,
          solMinAlto: i,
          solRadio: a
        } = g,
        o = Math.min(e.y - n * a * 2.6 - 4, Math.max(i * t, n * r));
      return {
        fx: e.x,
        fy: e.y,
        h: n,
        sunY: o / n,
        s: t
      }
    }
    emitPolvo(e, t, n) {
      let r = s();
      for (this.acc += e * g.polvo; this.acc >= 1;) {
        --this.acc;
        let e = 1 - Math.random() * n * .9,
          i = 1.15 + (g.solRadio * .85 - 1.15) * e;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .3 ? r.spark : r.glow,
          x: t.fx + (Math.random() * 2 - 1) * i * t.h * .6,
          y: t.fy - t.h * t.sunY * e,
          vx: (Math.random() - .5) * 10 * t.s,
          vy: (40 + Math.random() * 40) * t.s,
          drag: .4,
          life: .45 + Math.random() * .3,
          scaleFrom: (.05 + Math.random() * .05) * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: .95,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          tint: d(v),
          depthScale: t.s
        })
      }
    }
    remolino() {
      let e = s(),
        t = this.size();
      this.ctx.fx.particles.burst(16, n => {
        let r = n / 16 * Math.PI * 2,
          i = t.h * .55;
        return {
          texture: e.glow,
          x: t.fx + Math.cos(r) * i,
          y: t.fy - t.h * .2 + Math.sin(r) * i * .3,
          vx: -Math.sin(r) * 40 * t.s,
          vy: -(70 + Math.random() * 50) * t.s,
          drag: 1.4,
          life: .5 + Math.random() * .2,
          scaleFrom: .11 * t.s,
          scaleTo: .03 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: d(v),
          depthScale: t.s
        }
      })
    }
  },
  C = {
    ...e,
    ...u,
    ...m(S)
  };
export {
  C as
  default
};
