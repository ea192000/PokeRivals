import "/js/game/curves.js";
import {
  _ as e,
  n as t,
  u as n
} from "/js/game/textures.js";
import {
  n as r,
  r as i
} from "/js/game/shader-mesh.js";
var a = 2.2,
  o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uBurst;
uniform float uBoil;
uniform vec2 uBack;
uniform vec4 uColor;
${n}
${t}

const vec3 WHITE = vec3(1.0, 0.99, 0.93);
const vec3 YELLOW = vec3(1.0, 0.88, 0.29);
const vec3 AMBER = vec3(0.9, 0.48, 0.04);
const vec3 GOLD = vec3(1.0, 0.75, 0.16);

void main() {
  vec2 p = vUV;
  // la estela: la esfera se estira apenas hacia atrás del vuelo
  float along = dot(p, uBack);
  vec2 q = p - uBack * max(along, 0.0) * 0.28;
  float grow = mix(0.35, 1.0, uPower) * (1.0 + uBurst * 1.3);
  float r = length(q) / grow;
  float ang = atan(q.y, q.x);
  // plasma que hierve: domain warp que gira
  vec2 w = vec2(fbm(q * 2.3 + vec2(uSeed, uTime * 2.1)), fbm(q * 2.3 + vec2(-uTime * 1.7, uSeed * 0.7)));
  float n = fbm(q * 3.1 + w * 1.6 * uBoil + vec2(uTime * 0.9, -uTime * 1.3));
  // filamentos: crestas finas del ruido que corren en espiral
  float f = fbm(vec2(ang * 1.6 + uTime * 4.0 + r * 3.0, r * 4.5 - uTime * 3.0) + w);
  float fil = pow(1.0 - abs(f * 2.0 - 1.0), 7.0) * (1.0 - smoothstep(0.55, 1.0, r));
  float body = 1.0 - smoothstep(0.5, 1.02, r + (n - 0.5) * 0.42);
  float hollow = uBurst * (1.0 - smoothstep(0.0, 0.95, r));
  body = clamp(body - hollow * 1.3, 0.0, 1.0);
  float core = (1.0 - smoothstep(0.0, 0.34, r + (n - 0.5) * 0.12)) * (1.0 - uBurst) * (0.85 + 0.15 * sin(uTime * 37.0));
  float halo = exp(-max(r - 0.7, 0.0) * 2.8) * (1.0 - smoothstep(${(a*.66).toFixed(2)}, ${(a*.95).toFixed(2)}, length(p)));
  vec3 col = mix(AMBER, YELLOW, smoothstep(0.35, 0.8, n + 0.45 * (1.0 - r)));
  col = mix(col, WHITE, clamp(core + fil * 0.85, 0.0, 1.0));
  float aBody = body * 0.96;
  float aHalo = halo * 0.42 * (1.0 - aBody);
  float fade = 1.0 - uBurst * uBurst;
  vec3 rgb = col * aBody + GOLD * aHalo;
  float a = (aBody + aHalo * 0.55) * uPower * fade;
  finalColor = vec4(rgb * uPower * fade, a) * uColor;
}
`,
  s = class extends r {
    constructor(t = Math.random() * 50) {
      super(new e({
        positions: new Float32Array([-2.2, -2.2, a, -2.2, a, a, -2.2, a]),
        uvs: new Float32Array([-2.2, -2.2, a, -2.2, a, a, -2.2, a]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: o,
        name: `plasma-orb`,
        grupo: `plasmaUniforms`,
        uniforms: {
          uTime: i(0),
          uSeed: i(t),
          uPower: i(0),
          uBurst: i(0),
          uBoil: i(1),
          uBack: {
            value: new Float32Array([0, 0]),
            type: `vec2<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.power > .002 && e.radius > 0 && e.burst < 1;
      if (this.mesh.visible = t, !t) return;
      this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius);
      let n = Math.hypot(e.backX, e.backY),
        r = this.u;
      r.uBack = n > .001 ? new Float32Array([e.backX / n, e.backY / n]) : new Float32Array([0, 0]), r.uTime = e.time, r.uPower = e.power, r.uBurst = e.burst, r.uBoil = e.boil
    }
  };
export {
  s as t
};
