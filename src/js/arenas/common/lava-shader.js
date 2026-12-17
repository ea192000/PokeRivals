// Heat shimmer shader of lava floors (several arenas)
import { d as oe } from "/js/game/textures.js";
import { a as t } from "/js/engine/canvas-pool.js";

var je = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uTexel;

void main() {
  vec2 uv = vUV;
  // heat: slow diagonal waves, smaller than a texel
  uv.x += sin(vUV.y * 37.0 + uTime * 1.7) * 0.55 * uTexel;
  uv.y += sin(vUV.x * 29.0 - uTime * 1.3) * 0.45 * uTexel;
  vec4 c = texture(uTexture, uv);
  float hot = clamp((c.r - c.b) * 2.2 - 0.7, 0.0, 1.0) * step(0.45, c.r);
  float pulso = 0.5 + 0.5 * sin(uTime * 1.1 + (vUV.x * 3.0 + vUV.y * 2.0) * 6.2831);
  float lento = 0.5 + 0.5 * sin(uTime * 0.37);
  vec3 col = c.rgb * (1.0 + hot * (0.06 + 0.12 * pulso + 0.05 * lento));
  col += hot * vec3(0.10, 0.035, 0.0) * pulso;
  finalColor = vec4(col, 1.0) * c.a;
}
`;

function Me(e) {
  let n = t.from({
      gl: {
        vertex: oe,
        fragment: je,
        name: `lava-piso`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        lavaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTexel: {
            value: 1 / Math.max(1, e.width),
            type: `f32`
          }
        }
      }
    }),
    r = n.resources.lavaUniforms.uniforms;
  return {
    shader: n,
    avanzar(e) {
      r.uTime = (r.uTime + e) % 3600
    }
  }
}

export { Me };
