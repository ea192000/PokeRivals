
import { m as e, o as t, u as n } from "./textures-B2S6_JIH.js";
import { n as r } from "./waterPuddle-DJkIS7aL.js";
import { n as i, r as a } from "./shaderMesh-IfYWiGQI.js";
var o = 18,
  s = 1.25,
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uLleno;
uniform float uFlash;
uniform float uAlpha;
uniform vec3 uVelo;
uniform vec3 uLuz;
uniform vec3 uFilo;
uniform vec4 uColor;
${n}
${t}

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  // la aguja arranca arriba (hacia el fondo) y gira en sentido horario visto desde arriba
  float ang = atan(d.x, -d.y);
  float vuelta = fract(ang / 6.2831853 + 1.0);
  float n = fbm(vec2(ang * 1.4 + uSeed, r * 3.0 - uTime * 0.8));
  float m = fbm(d * 3.2 + vec2(uSeed, uTime * 0.35));
  // el disco: denso adentro y blando en el borde (el radio real), el borde respira con el ruido
  float disco = 1.0 - smoothstep(0.82, 1.04, r + (n - 0.5) * 0.07);
  // lo que ya pasó: el sector de la aguja con su frente blando
  float pasado = 1.0 - smoothstep(uLleno - 0.02, uLleno + 0.025, vuelta);
  float velo = disco * (0.16 + 0.12 * m);
  float luz = disco * pasado * (0.36 + 0.3 * m) * smoothstep(0.0, 0.35, r + 0.25);
  // el frente de la aguja brilla un poco (luz, no línea): se apaga hacia el centro
  float frente = disco * exp(-pow((vuelta - uLleno) * 38.0, 2.0)) * smoothstep(0.15, 0.85, r) * step(0.01, uLleno) * step(uLleno, 0.995);
  // el borde real, una franja blanda más clara que respira
  float borde = disco * exp(-pow((r - 0.93) * 11.0, 2.0)) * (0.35 + 0.35 * n);
  float a = clamp(velo + luz + frente * 0.55 + borde * 0.5 + uFlash * disco * 0.6, 0.0, 1.0) * uAlpha;
  vec3 col = uVelo * velo + uLuz * (luz + borde * 0.5) + uFilo * (frente * 0.55 + uFlash * disco * 0.6);
  col /= max(velo + luz + borde * 0.5 + frente * 0.55 + uFlash * disco * 0.6, 1e-4);
  finalColor = vec4(col * a, a) * uColor;
}
`,
  l = class extends i {
    constructor(t) {
      let n = r({
        x: 0,
        z: 0
      }, 1, 0, o);
      super(new e({
        positions: n.positions,
        uvs: n.uvs,
        indices: n.indices
      }), {
        fragment: c,
        name: `reloj-de-piso`,
        uniforms: {
          uHalf: a(1),
          uRadio: a(1),
          uTime: a(0),
          uSeed: a(Math.random() * 30),
          uLleno: a(0),
          uFlash: a(0),
          uAlpha: a(1),
          uVelo: {
            value: new Float32Array(t.velo),
            type: `vec3<f32>`
          },
          uLuz: {
            value: new Float32Array(t.luz),
            type: `vec3<f32>`
          },
          uFilo: {
            value: new Float32Array(t.filo),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e, t, n, i, a, c, l) {
      let u = l > .002 && t > 0;
      if (this.mesh.visible = u, !u) return;
      let d = t * s;
      this.geometry.positions = r(e, d, n, o).positions, Object.assign(this.u, {
        uHalf: d,
        uRadio: t,
        uTime: i,
        uLleno: Math.max(0, Math.min(1, a)),
        uFlash: Math.max(0, Math.min(1, c)),
        uAlpha: l
      })
    }
  };
export {
  l as t
};