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
var o = .12;

function s(e, t = o) {
  let n = Math.max(1, e.floorY - e.fullTop),
    r = e.x - e.w * (.5 + t),
    i = e.x + e.w * (.5 + t),
    a = (e.topY - e.fullTop) / n,
    s = (e.tipY - e.fullTop) / n;
  return {
    positions: new Float32Array([r, e.topY, i, e.topY, i, e.tipY, r, e.tipY]),
    uvs: new Float32Array([-t, a, 1 + t, a, 1 + t, s, -t, s])
  }
}
var c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform vec2 uSize;   // ancho del cuerpo y alto de la columna completa, en píxeles
uniform float uTop;   // borde superior visible, 0..1 del alto completo
uniform float uTip;   // punta visible, 0..1 del alto completo
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DEEP  = vec3(0.05, 0.25, 0.52);
const vec3 WATER = vec3(0.20, 0.56, 0.90);
const vec3 FOAM  = vec3(0.90, 0.96, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);
const vec3 LIGHT = vec3(-0.55, 0.45, 0.70); // arriba a la izquierda, por delante
const float ACCEL = 0.8;                   // < 1: el agua acelera al bajar
const float CELL = 11.0;                   // celda de los destellos, en píxeles

${a}

// relieve del agua: cuatro capas que bajan a distintas velocidades (paralaje), estiradas a lo alto
float heightAt(float u, float Y, float t) {
  return noise(vec2(u * 6.0, (Y - t * 2.4) * 0.8)) * 0.45
       + noise(vec2(u * 12.0 + 3.1, (Y - t * 3.8) * 0.6)) * 0.3
       + noise(vec2(u * 24.0 + 7.7, (Y - t * 5.4) * 1.0)) * 0.17
       + noise(vec2(u * 46.0 + 1.9, (Y - t * 6.6) * 1.8)) * 0.08;
}

// banda donde pega la luz sobre el cilindro (para repartir los destellos)
float lightBand(float u) {
  float x = clamp(u * 2.0 - 1.0, -1.0, 1.0);
  vec3 n = vec3(x, 0.0, sqrt(max(0.0, 1.0 - x * x)));
  return pow(max(0.0, dot(n, normalize(normalize(LIGHT) + vec3(0.0, 0.0, 1.0)))), 12.0);
}

// pocas estrellas de cuatro puntas que viajan con el agua y titilan donde pega la luz
float sparkles(vec2 px, float t) {
  vec2 cell = floor(px / CELL);
  float s = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c);
      // most cells have none, whatever the light
      if (h.x > 0.27) continue;
      vec2 p = (c + 0.2 + 0.6 * hash2(c + 17.0)) * CELL;
      if (h.x > 0.02 + 0.25 * lightBand(p.x / uSize.x)) continue;
      vec2 d = px - p;
      float tw = pow(max(0.0, sin(t * 8.0 + h.y * 40.0)), 10.0);
      float core = exp(-dot(d, d) / 0.7);
      float arms = exp(-d.x * d.x * 3.0) * exp(-d.y * d.y * 0.12) + exp(-d.y * d.y * 3.0) * exp(-d.x * d.x * 0.12);
      s += tw * (core + 0.6 * arms);
    }
  }
  return s;
}

void main() {
  float t = uTime;
  float v = vUV.y;
  float aspect = uSize.y / uSize.x;
  float Y = pow(clamp(v, 0.0, 1.0), ACCEL) * aspect;
  float u = vUV.x + (noise(vec2(Y * 1.6 - t * 3.0, 3.7)) - 0.5) * 0.04;

  // contorno ondulado que corre con el agua, con borde suave (no recortado)
  float edgeL = (noise(vec2(Y * 1.4 - t * 4.5, 1.3)) - 0.5) * 0.14;
  float edgeR = (noise(vec2(Y * 1.4 - t * 4.0, 8.1)) - 0.5) * 0.14;
  float d = u < 0.5 ? (0.5 - u) * 2.0 + edgeL : (u - 0.5) * 2.0 + edgeR;
  float mask = 1.0 - smoothstep(0.9, 1.0, d);
  if (mask * uAlpha <= 0.0) { finalColor = vec4(0.0); return; }

  // normal: cilindro + relieve del agua (diferencias finitas del campo que corre)
  float H = heightAt(u, Y, t);
  float dHu = (heightAt(u + 0.006, Y, t) - H) / 0.006;
  float dHY = (heightAt(u, Y + 0.03, t) - H) / 0.03;
  float x = clamp(u * 2.0 - 1.0, -0.98, 0.98);
  vec3 n = normalize(vec3(x - dHu * 0.035, dHY * 0.35, sqrt(1.0 - x * x)));

  vec3 L = normalize(LIGHT);
  float diff = max(0.0, dot(n, L));
  float spec = pow(max(0.0, dot(n, normalize(L + vec3(0.0, 0.0, 1.0)))), 70.0);
  float fres = pow(1.0 - max(0.0, n.z), 3.0);

  // agua aireada: las crestas del relieve se ponen blancas, y también reciben luz y sombra
  float aer = smoothstep(0.48, 0.64, H);
  vec3 col = mix(DEEP, WATER, 0.15 + 0.85 * diff);
  col = mix(col, FOAM * (0.6 + 0.4 * diff), aer * 0.9);
  col += SKY * fres * 0.4;
  col *= 0.78 + 0.22 * sqrt(1.0 - x * x); // los costados del chorro, más en sombra
  col += vec3(spec * 1.1);
  vec2 px = vec2(u * uSize.x, Y * uSize.x - t * 110.0);
  col += vec3(clamp(sparkles(px, t), 0.0, 1.0));

  // espuma batida en la cabeza mientras cae y en el pie cuando pega
  // (only near the tip: further up it changes nothing)
  float churnN = v < uTip - 0.16 ? 0.5 : noise(vec2(u * 9.0, (Y - t * 5.0) * 2.0)) * 0.6 + noise(vec2(u * 21.0 + 4.0, (Y - t * 7.0) * 3.5)) * 0.4;
  float churn = smoothstep(uTip - 0.16, uTip, v) * smoothstep(0.25, 0.6, churnN);
  col = mix(col, FOAM * (0.7 + 0.3 * diff) + vec3(spec), churn * 0.85);

  // cortes de arriba (cuando se apaga) y de la punta, con borde suave e irregular
  float topMask = smoothstep(uTop, uTop + 0.03, v + (H - 0.5) * 0.03);
  float tipMask = 1.0 - smoothstep(uTip - 0.02, uTip, v + (churnN - 0.5) * 0.03);

  float a = mask * topMask * tipMask * clamp(0.9 + 0.1 * aer + 0.1 * fres + 0.2 * churn, 0.0, 1.0) * uAlpha;
  finalColor = vec4(min(col, vec3(1.0)) * a, a) * uColor;
}
`,
  l = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor() {
      let a = s({
        x: 0,
        w: 1,
        topY: 0,
        tipY: 1,
        fullTop: 0,
        floorY: 1
      });
      this.geometry = new n({
        positions: a.positions,
        uvs: a.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      let o = this.shader = e.from({
        gl: {
          vertex: r,
          fragment: c,
          name: `water-column`
        },
        resources: {
          waterUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uTop: {
              value: 0,
              type: `f32`
            },
            uTip: {
              value: 1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      });
      this.uniforms = o.resources.waterUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: o,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      if (e.tipY - e.topY <= 0 || e.w <= 0 || e.alpha <= 0) {
        this.mesh.visible = !1;
        return
      }
      let t = s(e);
      this.geometry.positions = t.positions, this.geometry.uvs = t.uvs;
      let n = Math.max(1, e.floorY - e.fullTop),
        r = this.uniforms;
      r.uTime = e.time, r.uSize[0] = e.w, r.uSize[1] = n, r.uTop = (e.topY - e.fullTop) / n, r.uTip = (e.tipY - e.fullTop) / n, r.uAlpha = e.alpha, this.mesh.visible = !0
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  l as t
};
