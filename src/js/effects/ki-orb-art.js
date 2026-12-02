import "/js/game/curves.js";
import {
  _ as e,
  u as t
} from "/js/game/textures.js";
import {
  n
} from "/js/effects/superpower-art.js";
import {
  t as r
} from "/js/effects/orb-shared.js";
var i = 2.6,
  a = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;   // 0..1: cuánto se formó
uniform float uGather;  // 0..1: hilos que entran
uniform float uTrail;   // 0..1: estirada hacia atrás (vuelo)
uniform float uRough;   // 0..1: cuánto hierve el borde
uniform float uRings;   // 0..1: anillos de aura
uniform vec2 uBack;     // hacia atrás del vuelo, en pantalla (unitaria)
uniform vec4 uColor;
${t}
${n}

void main() {
  vec2 p = vUV;
  float t = uTime;
  vec2 side = vec2(-uBack.y, uBack.x);
  float along = dot(p, uBack);
  float across = dot(p, side);
  // en vuelo la parte de atrás se estira en llama (el frente queda redondo)
  float stretch = 1.0 + uTrail * 1.6 * smoothstep(0.0, 1.2, along);
  vec2 q = uBack * (along / stretch) + side * across * (1.0 + uTrail * 0.15 * smoothstep(0.0, 1.0, along));
  float grow = mix(0.32, 1.0, uPower);
  q /= grow;
  float r = length(q);
  float ang = atan(q.y, q.x);

  // borde en lenguas de ki que suben y se deshacen (sin línea)
  float tongues = fbm(vec2(ang * 3.2 + uSeed, r * 2.6 - t * 5.0));
  float fine = noise(vec2(ang * 9.0 - t * 3.0, r * 6.0 - t * 9.0 + uSeed));
  float edge = 0.8 + (tongues - 0.5) * (0.25 + 0.6 * uRough) + (fine - 0.5) * 0.12 * uRough;
  float body = 1.0 - smoothstep(edge - 0.22, edge + 0.05, r);

  // plasma que gira adentro
  float rot = t * (1.6 + 1.4 * uRings);
  vec2 qr = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * q;
  float swirl = fbm(qr * 2.1 + vec2(uSeed, -t * 0.9));
  float core = (1.0 - smoothstep(0.0, 0.58, r)) * (0.88 + 0.12 * sin(t * 13.0 + uSeed));
  float rings = uRings * smoothstep(0.45, 0.95, 0.5 + 0.5 * sin(r * 9.0 + t * 16.0 + swirl * 2.0)) * smoothstep(0.3, 0.55, r) * body;
  float h = 0.34 + 0.32 * swirl + 0.62 * core + 0.24 * rings - 0.18 * smoothstep(edge - 0.3, edge, r);
  vec3 col = kiRamp(clamp(h, 0.0, 1.0));

  // halo blando que llega a cero antes del borde del quad
  float halo = exp(-max(r - edge, 0.0) * 2.6) * (1.0 - body) * (1.0 - smoothstep(${(i*.66).toFixed(2)}, ${(i*.95).toFixed(2)}, length(p)));
  // hilos de ki que entran en espiral mientras se junta
  float spiral = fbm(vec2(ang * 3.0 - r * 3.4 - t * 3.5, r * 2.2 + t * 4.5) + uSeed);
  float threads = smoothstep(0.6, 0.85, spiral) * smoothstep(0.95, 1.3, r) * (1.0 - smoothstep(1.6, 2.2, r)) * uGather;
  // jirones que quedan atrás del vuelo
  float wisp = fbm(vec2(along * 2.2 - t * 6.0 + uSeed, across * 3.0));
  float trail = uTrail * smoothstep(0.4, 1.0, along) * (1.0 - smoothstep(1.2, 2.4, along)) * (1.0 - smoothstep(0.2, 0.7 - along * 0.12, abs(across))) * smoothstep(0.35, 0.7, wisp);

  float aGlow = clamp(halo * 0.5 + threads * 0.85 + trail * 0.75, 0.0, 1.0) * (1.0 - body);
  vec3 glowCol = kiRamp(0.42 + 0.3 * threads + 0.2 * trail + 0.1 * halo);
  vec3 rgb = col * body + glowCol * aGlow;
  float a = (body * 0.96 + aGlow * 0.62) * uPower;
  finalColor = vec4(rgb * uPower, a) * uColor;
}
`,
  o = class extends r {
    constructor(t, r = Math.random() * 50) {
      let o = i,
        s = new e({
          positions: new Float32Array([-2.6, -2.6, o, -2.6, o, o, -2.6, o]),
          uvs: new Float32Array([-2.6, -2.6, o, -2.6, o, o, -2.6, o]),
          indices: new Uint32Array([0, 1, 2, 0, 2, 3])
        });
      super(s, {
        fragment: t.rampa ? a.replace(n, t.rampa) : a,
        name: `ki-orb`,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: r,
            type: `f32`
          },
          uPower: {
            value: 0,
            type: `f32`
          },
          uGather: {
            value: 0,
            type: `f32`
          },
          uTrail: {
            value: 0,
            type: `f32`
          },
          uRough: {
            value: t.rough,
            type: `f32`
          },
          uRings: {
            value: t.rings,
            type: `f32`
          },
          uBack: {
            value: new Float32Array([-1, 0]),
            type: `vec2<f32>`
          }
        }
      })
    }
    setBack(e, t) {
      let n = Math.hypot(e, t);
      n > 1e-6 && this.u.uBack.set([e / n, t / n])
    }
  };
export {
  o as t
};
