import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  r as a,
  u as o
} from "/js/game/textures.js";
import {
  r as s
} from "/js/effects/flame-stream.js";

function c(e, t, n, r = 9) {
  let i = r * 1.6,
    a = -i + Math.min(0, e.windX),
    o = t + i + Math.max(0, e.windX),
    s = -i - r + Math.min(0, e.windY),
    c = n + i * .5,
    l = n => e.cx + (n - t / 2) * e.scaleX,
    u = t => e.cy + (t - n / 2) * e.scaleY;
  return {
    positions: new Float32Array([l(a), u(s), l(o), u(s), l(o), u(c), l(a), u(c)]),
    uvs: new Float32Array([a, s, o, s, o, c, a, c])
  }
}
var l = 10,
  u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;   // origen y tamaño del frame dentro de la hoja (uv)
uniform vec2 uSize;    // ancho y alto del frame en píxeles
uniform vec2 uWind;
uniform float uTime;
uniform float uPower;
uniform float uReach;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}
${s}

${a}

// alfa del sprite en un píxel del frame; afuera del frame, nada (la hoja tiene otros frames al lado)
float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

// ¿hay cuerpo a distancia r de px? (anillo de muestras)
float ring(vec2 px, float r) {
  float hit = 0.0;
  for (int i = 0; i < ${l}; i++) {
    float a = 6.2831853 * (float(i) + 0.5) / float(${l});
    hit = max(hit, body(px + vec2(cos(a), sin(a)) * r));
  }
  return step(0.5, hit);
}

void main() {
  vec2 px = vUV;
  float t = uTime;
  // ruido que sube (y se va con el viento): las lenguas corren hacia arriba
  float n = fbm(vec2(px.x * 0.17 + uSeed - uWind.x * t * 0.08, px.y * 0.12 + t * 4.2));
  float n2 = noise(vec2(px.x * 0.4 - t * 2.0, px.y * 0.3 + t * 7.0));
  // las llamas se miden contra la silueta "río abajo": se ve la silueta corrida contra el viento
  vec2 drift = uWind * (0.25 + 0.75 * n);
  float inside = step(0.5, body(px));
  float d = inside > 0.5 ? 0.0 : 3.0;
  d = min(d, mix(3.0, 1.0, ring(px + drift * 0.35, uReach * 0.34)));
  d = min(d, mix(3.0, 2.0, ring(px + drift * 0.7, uReach * 0.67)));
  d = min(d, mix(3.0, 2.7, ring(px + drift, uReach)));

  // se enciende desde los pies: arriba de la línea de encendido no hay fuego todavía
  float lit = cut(0.0, uPower * 1.35 - (1.0 - px.y / uSize.y) + (n - 0.5) * 0.35);

  float heat = 1.05 - d * 0.36 + (n - 0.5) * 0.7 + (n2 - 0.5) * 0.25;
  float flame = (1.0 - inside) * cut(0.32, heat) * lit;
  vec3 col = fireRamp(heat + 0.12);
  // el cuerpo brilla como brasa por debajo del fuego (deja ver el sprite)
  float glow = inside * lit * (0.28 + 0.12 * n2);
  vec3 glowCol = fireRamp(0.62 + 0.2 * n);
  float a = flame * uAlpha;
  float g = glow * uAlpha;
  finalColor = vec4(col * a + glowCol * g, a * 0.6) * uColor;
}
`,
  d = class {
    mesh;
    geometry;
    shader;
    uniforms;
    source = null;
    constructor(a = Math.random() * 50) {
      let o = c({
        cx: 0,
        cy: 0,
        scaleX: 1,
        scaleY: 1,
        windX: 0,
        windY: 0
      }, 1, 1);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: u,
          name: `fire-cloak`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          cloakUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uWind: {
              value: new Float32Array([0, -6]),
              type: `vec2<f32>`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uPower: {
              value: 0,
              type: `f32`
            },
            uReach: {
              value: 9,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.cloakUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = c(e, r.width, r.height);
      this.geometry.positions = a.positions, this.geometry.uvs = a.uvs;
      let o = this.uniforms;
      o.uFrame.set([r.x / i.width, r.y / i.height, r.width / i.width, r.height / i.height]), o.uSize.set([r.width, r.height]), o.uWind.set([e.windX, e.windY]), o.uTime = e.time, o.uPower = e.power, o.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  c as n, d as t
};
