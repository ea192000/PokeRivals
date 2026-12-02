import {
  v as e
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
    lunaAlto: 3.3,
    lunaMinAlto: 66,
    lunaRadio: .62,
    velo: .85,
    noche: 2.6,
    minNoche: 70,
    oscuro: .34,
    asoma: .22,
    polvo: 22
  },
  _ = {
    core: [1, .95, .98],
    halo: [.78, .8, 1],
    frio: [.7, .86, 1]
  },
  v = [16765678, 14084351, 16774395, 13154559],
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uRise;
uniform float uPower;
uniform float uAlpha;
uniform float uMoonY;
uniform float uMoonR;
uniform vec3 uCore;
uniform vec3 uHalo;
uniform vec3 uCold;
uniform vec4 uColor;

${c}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.1 + vec2(2.3, 5.1)) + 0.15 * noise(p * 4.3 + vec2(7.7, 1.9));
}

void main() {
  // x en altos del sprite (0 al centro), y en altos del sprite desde los pies (hacia arriba)
  vec2 p = vUV;
  float t = uTime;
  // la luna: un disco de luz con una mordida (medialuna), bordes que respiran con ruido
  vec2 m = p - vec2(0.0, uMoonY);
  float r = uMoonR * mix(0.55, 1.0, uRise);
  float d1 = length(m);
  float d2 = length(m - vec2(r * 0.42, r * 0.16));
  float borde = (fbm(m * 9.0 + uSeed + t * 0.6) - 0.5) * r * 0.12;
  float disco = 1.0 - smoothstep(r * 0.86, r * 1.02, d1 + borde);
  float mordida = smoothstep(r * 0.8, r * 0.98, d2 - borde);
  float luna = disco * mordida;
  // mares de la luna: manchas lilas suaves adentro
  float mares = smoothstep(0.45, 0.8, fbm(m / max(r, 1e-3) * 2.2 + uSeed));
  float halo = exp(-pow(max(d1 - r * 0.7, 0.0) / (r * 0.9), 2.0)) * (1.0 - luna * 0.6);
  // el haz de luz fría que cae de la luna y envuelve al cuerpo: un cono plateado con cortinas que ondulan de costado
  float yN = clamp(p.y / max(uMoonY, 1e-3), 0.0, 1.0);
  float ancho = mix(0.95, r * 0.7, yN);
  float cortina = 0.5 + 0.5 * sin(p.x * 11.0 / ancho + fbm(vec2(p.x * 3.0 + uSeed, p.y * 0.8 - t * 0.5)) * 6.0 + t * 1.3);
  float haz = exp(-pow(p.x / ancho, 2.0) * 2.0) * smoothstep(-0.05, 0.12, p.y) * (1.0 - smoothstep(uMoonY - r * 0.6, uMoonY, p.y));
  float baja = smoothstep(1.0 - uRise * 1.2, 1.0 - uRise * 1.2 + 0.25, 1.0 - yN);
  float velo = haz * baja * (0.34 + 0.24 * cortina);
  // halos que caen: anillos de luz que nacen bajo la luna, bajan por el haz y se cierran alrededor del cuerpo
  float halos = 0.0;
  for (int k = 0; k < 3; k++) {
    float f = fract(t * 0.75 + float(k) / 3.0);
    float yR = mix(uMoonY - r * 0.7, 0.3, f);
    float rx = mix(r * 0.7, 0.95, 1.0 - clamp(yR / max(uMoonY, 1e-3), 0.0, 1.0)) * 0.9;
    float dR = length(vec2(p.x / rx, (p.y - yR) / (rx * 0.3)));
    halos += exp(-pow((dR - 1.0) / 0.22, 2.0)) * sin(f * 3.14159) * baja;
  }
  vec3 c = mix(uCold, uCore, clamp(halos * 0.7, 0.0, 1.0));
  float a = max(velo, halos * 0.95);
  // halo y luna encima del velo
  c = mix(c, uHalo, clamp(halo * 1.2, 0.0, 1.0));
  a = max(a, halo * 0.38);
  vec3 cara = mix(uCore, uHalo * 0.92, mares * 0.45);
  c = mix(c, cara, luna);
  a = max(a, luna * 0.96);
  float alpha = clamp(a, 0.0, 1.0) * uPower * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  b = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uDark;
uniform vec4 uColor;

${c}

void main() {
  // elipse del piso en radios (-1..1): la noche se cierra alrededor y al centro queda el charco de luna
  vec2 p = vUV;
  float d = length(p);
  float n = noise(p * 3.0 + uSeed + uTime * 0.3) * 0.5 + noise(p * 7.0 - uTime * 0.2) * 0.25;
  float noche = (1.0 - smoothstep(0.55, 1.0, d + (n - 0.35) * 0.3)) * uDark;
  float charco = exp(-d * d * 6.0) * uDark;
  vec3 oscuro = vec3(0.1, 0.11, 0.36);
  vec3 luna = vec3(0.86, 0.9, 1.0);
  float aOsc = noche * (1.0 - charco * 1.6);
  float aLuz = charco * 0.9;
  float alpha = clamp(max(aOsc, 0.0) + aLuz, 0.0, 1.0);
  vec3 rgb = oscuro * max(aOsc, 0.0) + luna * aLuz;
  finalColor = vec4(rgb, alpha) * uColor;
}
`,
  x = {
    lados: 1.15,
    abajo: .08
  },
  S = class extends f {
    constructor() {
      super(new o({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: y,
        name: `moonlight-moon`,
        uniforms: {
          uTime: p(0),
          uSeed: p(Math.random() * 40),
          uRise: p(0),
          uPower: p(0),
          uAlpha: p(1),
          uMoonY: p(2),
          uMoonR: p(.35),
          uCore: {
            value: new Float32Array(_.core),
            type: `vec3<f32>`
          },
          uHalo: {
            value: new Float32Array(_.halo),
            type: `vec3<f32>`
          },
          uCold: {
            value: new Float32Array(_.frio),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e, t, n, r, i) {
      let {
        fx: a,
        fy: o,
        h: s,
        moonY: c,
        moonR: l
      } = e, u = i > .002 && r > .002;
      if (this.mesh.visible = u, !u) return;
      let d = c + l * 2.2,
        {
          lados: f,
          abajo: p
        } = x;
      this.geometry.positions = new Float32Array([a - f * s, o - d * s, a + f * s, o - d * s, a + f * s, o + p * s, a - f * s, o + p * s]), this.geometry.uvs = new Float32Array([-f, d, f, d, f, -p, -f, -p]), Object.assign(this.u, {
        uTime: t,
        uRise: n,
        uPower: r,
        uAlpha: i,
        uMoonY: c,
        uMoonR: l
      })
    }
  },
  C = class extends f {
    constructor() {
      super(new o({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: b,
        name: `moonlight-night`,
        uniforms: {
          uTime: p(0),
          uSeed: p(Math.random() * 40),
          uDark: p(0)
        }
      })
    }
    draw(e, t, n, r, i, a) {
      let o = a > .002;
      this.mesh.visible = o, o && (this.geometry.positions = new Float32Array([e - n, t - r, e + n, t - r, e + n, t + r, e - n, t + r]), this.u.uTime = i, this.u.uDark = a)
    }
  },
  w = class {
    ctx;
    regla;
    caster;
    veil = new S;
    night = new C;
    acc = 0;
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.floor.addChild(this.night.mesh), e.fx.behind.addChild(this.veil.mesh), this.soltarOyente = i(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (!this.caster.isAlive || this.caster.isRetired) return !0;
      let t = this.regla.t,
        i = this.size(),
        o = r(n(t, 0, g.asoma)),
        s = this.regla.curada ? Math.exp(-(t - a.cura) * 5) * .5 : 0,
        c = 1 - n(t, a.quieto - .3, a.quieto + l);
      return this.night.draw(i.fx, i.fy, i.noche, i.noche * .55, t, g.oscuro * o * c), this.veil.draw({
        ...i,
        moonR: g.lunaRadio * (1 + s * .25)
      }, t, o, Math.min(1, .85 + s), c), t < a.quieto && this.emitPolvo(e, i), this.regla.terminada
    }
    destroy() {
      this.soltarOyente(), this.veil.destroy(), this.night.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase` || e.proceso !== this.regla.id || e.nombre !== `cura`) return;
      let n = e.dano ?? 0;
      this.caster.flashTint(14083327, .2), this.caster.reproject(), n > 0 && this.ctx.fx.floatingText(t(this.caster), `+${n}`, h, this.caster.depthScale * 1.15), this.destello()
    }
    size() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = Math.max(26 * t, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y)),
        r = Math.min(e.y - n * g.lunaRadio * 1.4 - 4, Math.max(g.lunaMinAlto * t, n * g.lunaAlto));
      return {
        fx: e.x,
        fy: e.y,
        h: n,
        moonY: r / n,
        noche: Math.max(g.minNoche * t, n * g.noche),
        s: t
      }
    }
    emitPolvo(e, t) {
      let n = s();
      for (this.acc += e * g.polvo; this.acc >= 1;) {
        --this.acc;
        let e = t.fy - t.h * t.moonY * (.35 + Math.random() * .55);
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .35 ? n.spark : n.glow,
          x: t.fx + (Math.random() * 2 - 1) * t.h * .75,
          y: e,
          vx: (Math.random() - .5) * 16 * t.s,
          vy: (14 + Math.random() * 16) * t.s,
          gravity: 10 * t.s,
          drag: .5,
          life: .6 + Math.random() * .4,
          scaleFrom: (.06 + Math.random() * .06) * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 4,
          tint: d(v),
          depthScale: t.s
        })
      }
    }
    destello() {
      let e = s(),
        t = this.size(),
        n = this.caster.bodyScreenPoint;
      this.ctx.fx.particles.burst(18, r => {
        let i = r / 18 * Math.PI * 2,
          a = (60 + Math.random() * 40) * t.s;
        return {
          texture: r % 3 == 0 ? e.spark : e.glow,
          x: n.x,
          y: n.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .45 - 20 * t.s,
          gravity: 40 * t.s,
          drag: 2,
          life: .55 + Math.random() * .2,
          scaleFrom: .1 * t.s,
          scaleTo: .03 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: d(v),
          depthScale: t.s
        }
      })
    }
  },
  T = {
    ...e,
    ...u,
    ...m(w)
  };
export {
  T as
  default
};
