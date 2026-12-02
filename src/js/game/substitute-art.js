import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  u as a
} from "/js/game/textures.js";
import {
  n as o
} from "/js/game/psychic-aura.js";
var s = 4,
  c = 12,
  l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform float uTime;
uniform float uReach;
uniform float uAlpha;
uniform float uHit;
uniform float uDissolve;

const vec3 GHOST = vec3(0.78, 0.9, 1.0);
const vec3 LAVENDER = vec3(0.7, 0.58, 1.0);
const vec3 RIM = vec3(0.92, 1.0, 1.0);
const vec3 EMBER = vec3(1.0, 0.97, 0.88);

${a}

vec4 sprite(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return vec4(0.0);
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw);
}

float ring(vec2 px, float r) {
  float hit = 0.0;
  for (int i = 0; i < ${c}; i++) {
    float a = 6.2831853 * (float(i) + 0.5) / float(${c});
    hit = max(hit, sprite(px + vec2(cos(a), sin(a)) * r).a);
  }
  return step(0.5, hit);
}

void main() {
  vec2 px = vUV;
  float t = uTime;
  vec4 s = sprite(px);
  float inside = step(0.5, s.a);
  float d = uReach * 1.2;
  if (inside > 0.5) {
    d = 0.0;
  } else {
    for (int k = 1; k <= ${s}; k++) {
      float r = uReach * float(k) / float(${s});
      if (ring(px, r) > 0.5) { d = r - 0.5 * uReach / float(${s}); break; }
    }
  }
  // velos que suben por adentro y respiran
  float veil = noise(vec2(px.x * 0.18, px.y * 0.12 + t * 1.6)) * 0.6 + noise(vec2(px.x * 0.4 - t * 0.5, px.y * 0.3 + t * 2.4)) * 0.4;
  // al deshacerse, el ruido se lo come de abajo hacia arriba
  float h = 1.0 - px.y / max(uSize.y, 1.0);
  float eat = noise(px * 0.22 + vec2(0.0, t * 0.8)) * 0.6 + h * 0.4;
  float keep = smoothstep(uDissolve * 1.15 - 0.05, uDissolve * 1.15 + 0.05, eat);
  float edgeBurn = (1.0 - smoothstep(0.0, 0.08, abs(eat - uDissolve * 1.15))) * step(0.001, uDissolve);

  float lum = dot(s.rgb / max(s.a, 1e-3), vec3(0.3, 0.55, 0.15));
  vec3 bodyCol = mix(LAVENDER, GHOST, smoothstep(0.2, 0.7, lum)) * (0.85 + 0.45 * lum);
  bodyCol = mix(bodyCol, vec3(1.0), uHit * 0.7);
  float aBody = inside * (0.66 + 0.18 * veil + 0.2 * uHit) * keep;

  float dn = d / max(uReach, 1e-3) + (noise(vec2(atan(px.y - uSize.y * 0.5, px.x - uSize.x * 0.5) * 2.0 + t * 2.0, t)) - 0.5) * 0.3;
  float rim = (1.0 - inside) * (1.0 - smoothstep(0.08, 0.3, dn)) * keep;
  float halo = (1.0 - inside) * pow(clamp(1.0 - dn, 0.0, 1.0), 1.8) * (1.0 - rim) * keep;

  float aRim = rim * (0.75 + 0.25 * uHit);
  float aHalo = halo * (0.6 + 0.3 * uHit);
  float aEdge = edgeBurn * inside;
  vec3 col = bodyCol * aBody + RIM * aRim + LAVENDER * aHalo + EMBER * aEdge;
  float a = clamp(aBody + aRim + aHalo * 0.7 + aEdge, 0.0, 1.0);
  finalColor = vec4(col, a) * uAlpha;
}
`,
  u = class {
    mesh;
    geometry;
    shader;
    u;
    source = null;
    constructor() {
      let a = o({
        cx: 0,
        cy: 0,
        scaleX: 1,
        scaleY: 1
      }, 1, 1, 8);
      this.geometry = new n({
        positions: a.positions,
        uvs: a.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: l,
          name: `substitute-ghost`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          ghostUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uReach: {
              value: 8,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uHit: {
              value: 0,
              type: `f32`
            },
            uDissolve: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.ghostUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && !e.texture.destroyed;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = o(e, r.width, r.height, 8);
      this.geometry.positions = a.positions, this.geometry.uvs = a.uvs;
      let s = this.u;
      s.uFrame.set([r.x / i.width, r.y / i.height, r.width / i.width, r.height / i.height]), s.uSize.set([r.width, r.height]), s.uTime = e.time, s.uAlpha = Math.max(0, Math.min(1, e.alpha)), s.uHit = Math.max(0, Math.min(1, e.hit)), s.uDissolve = Math.max(0, Math.min(1, e.dissolve))
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  u as t
};
