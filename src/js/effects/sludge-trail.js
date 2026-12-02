import "/js/game/curves.js";
import {
  _ as e,
  u as t
} from "/js/game/textures.js";
import {
  n,
  r
} from "/js/game/shader-mesh.js";
import {
  i,
  s as a,
  u as o
} from "/js/effects/sludge-shapes.js";
var s = e => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o(e)}
${t}

void main() {
  float u = vUV.x;  // 0 cabeza, 1 cola
  float v = vUV.y;  // -1..1 a lo ancho (±1 es el borde de la tira)
  // el lodo ocupa el centro de la tira; el resto es el velo
  const float CORE = 0.62;
  // se parte en cuentas hacia la cola: el radio late a lo largo y se corta
  float beads = 0.55 + 0.45 * sin(u * 26.0 - uTime * 18.0 + uSeed);
  float n = noise(vec2(u * 9.0 - uTime * 7.0, uSeed));
  float rad = CORE * (1.0 - u * 0.55) * mix(1.0, beads * (0.6 + 0.6 * n), smoothstep(0.15, 0.7, u));
  float d = abs(v) - rad;            // distancia al borde del lodo, en unidades de la tira
  float aa = fwidth(d) + 1e-3;
  float body = 1.0 - smoothstep(-aa, aa, d);
  body *= 1.0 - smoothstep(0.88, 1.0, u);

  // tubo: la normal sale de la posición a lo ancho
  float k = clamp(v / max(rad, 1e-3), -1.0, 1.0);
  float nz = sqrt(max(0.0, 1.0 - k * k));
  float flow = noise(vec2(u * 14.0 - uTime * 9.0, k * 3.0 + uSeed));
  vec3 col = mix(DEEP, BODY, (0.35 + 0.65 * nz) * (0.6 + 0.6 * flow));
  col += LIGHTC * smoothstep(0.7, 1.0, flow) * nz * 0.35;
  // lomo brillante (la luz viene de arriba: el lado -v en pantalla) y borde magenta
  float spec = pow(max(0.0, 1.0 - abs(k + 0.45) * 2.2), 6.0);
  col += SPEC * spec * 0.9 * (1.0 - u);
  col += RIM * pow(1.0 - nz, 2.0) * 0.7;

  // velo violeta: suma luz, se apaga antes del borde de la tira y hacia la cola
  float veil = (1.0 - smoothstep(rad, 1.0, abs(v))) * (1.0 - body) * (1.0 - u) * 0.6;
  vec3 outCol = col * body + HALOC * veil;
  float outA = body + veil * 0.2;
  finalColor = vec4(outCol, outA) * uAlpha * uColor;
}
`,
  c = class extends n {
    constructor(t = Math.random() * 50, n = a) {
      let o = i([], 16);
      super(new e({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), {
        fragment: s(n),
        name: `sludge-trail`,
        grupo: `trailUniforms`,
        uniforms: {
          uTime: r(0),
          uSeed: r(t),
          uAlpha: r(1)
        }
      })
    }
    draw(e, t, n) {
      let r = e.length >= 2 && n > 0;
      this.mesh.visible = r, r && (this.geometry.positions = i(e, 16).positions, this.u.uTime = t, this.u.uAlpha = n)
    }
  };
export {
  c as t
};
