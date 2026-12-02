import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  o as a,
  u as o
} from "/js/game/textures.js";
import {
  r as s
} from "/js/game/aim-arrow.js";
import {
  t as c
} from "/js/engine/strip-indices.js";
import {
  t as l
} from "/js/effects/grass-palette.js";
import {
  a as u
} from "/js/effects/power-whip-shapes.js";
var d = 1.1,
  f = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uMode;
uniform float uAspect;
uniform float uCrack;
uniform float uHot;
uniform float uFade;
uniform vec4 uColor;

${o}
${l}

${a}

const float EXT = ${2.1.toFixed(4)};

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float r = abs(v);
  float along = u * uAspect;
  vec3 pc = vec3(0.0);
  float a = 0.0;
  if (uMode < 0.5) {
    // ---- liana ----
    vec2 w = vec2(noise(vec2(along * 0.8 - t * 3.0, v * 1.2 + uSeed)), noise(vec2(along * 0.7 + 4.0, v * 1.5 - t * 2.0))) - 0.5;
    float n = fbm(vec2(along * 1.6 - t * 7.0, v * 1.8 + w.x * 1.6 + uSeed));
    float n2 = fbm(vec2(along * 3.4 - t * 11.0 + 5.0, v * 3.6 + w.y * 2.0));
    // borde blando comido por el ruido; la punta se afina en aguja y la base se funde en el cuerpo
    float tipCap = smoothstep(0.8, 1.0, u) * 2.6;
    float edge = r + (n - 0.5) * 0.45 + (n2 - 0.5) * 0.2 + tipCap * (0.5 + r) + uFade * (0.9 + (n - 0.5) * 1.2);
    float body = 1.0 - smoothstep(0.62, 1.02, edge);
    body *= smoothstep(0.0, 0.06, u);
    // fibras trenzadas en hélice que corren hacia la punta
    float braid = sin(along * 5.5 + v * 2.6 - t * 9.0 + n * 3.0) * 0.5 + 0.5;
    float braid2 = sin(along * 4.2 - v * 2.9 - t * 7.0 + n2 * 3.0 + 1.7) * 0.5 + 0.5;
    float fibers = smoothstep(0.55, 0.95, max(braid, braid2));
    float thick = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
    // luz de arriba (v < 0 es el lado de arriba de la tira en pantalla) y núcleo de savia
    float lit = smoothstep(0.4, -0.7, v) * thick;
    vec3 col = mix(G_DEEP, G_LEAF, clamp(thick * 0.8 + fibers * 0.35 + (n - 0.5) * 0.6, 0.0, 1.0));
    // surcos hondos entre las fibras: se lee trenzada, viva
    col = mix(col, G_DEEP * 0.75, (1.0 - fibers) * 0.4 * thick);
    col = mix(col, G_LIME, clamp(lit * 0.5 + fibers * thick * 0.22, 0.0, 1.0));
    col = mix(col, G_PALE, clamp(lit * lit * 0.3 + uHot * 0.25, 0.0, 1.0));
    float core = exp(-pow((v + 0.15) / 0.28, 2.0)) * (0.35 + 0.65 * smoothstep(0.45, 0.8, n2)) * body;
    col += G_PALE * core * (0.12 + uHot * 0.5);
    // la punta restalla: se enciende blanca verdosa
    float tip = smoothstep(0.75, 1.0, u) * uCrack;
    col = mix(col, vec3(1.0, 1.0, 0.9), tip * 0.7 * body);
    float aBody = body * (0.82 + 0.18 * fibers);
    pc = col * aBody;
    a = aBody;
    // halo verde fuera del borde (tiñe la arena sin virar a amarillo)
    float halo = exp(-pow(max(r - 0.75, 0.0) / 0.45, 2.0)) * (1.0 - body) * smoothstep(0.0, 0.1, u) * (1.0 - smoothstep(0.9, 1.0, u) * 0.6);
    halo *= 0.4 + 0.45 * uHot + tip * 0.7;
    pc += mix(G_LEAF, G_LIME, 0.4 + tip * 0.4) * halo * 0.75;
    a += halo * 0.42;
  } else {
    // ---- estela del barrido: vetas de luz estiradas a lo largo del arco ----
    float n = fbm(vec2(along * 0.6 - t * 2.0, v * 4.0 + uSeed));
    float streaks = smoothstep(0.35, 0.8, fbm(vec2(along * 0.25 + uSeed, v * 7.0 + t * 0.5)));
    float band = exp(-pow(v / (0.55 + 0.35 * u), 2.0)) * (0.5 + 0.5 * streaks);
    float fresh = pow(clamp(u, 0.0, 1.0), 1.6) * (1.0 - smoothstep(0.96, 1.0, u));
    float dens = band * fresh * (0.6 + 0.6 * n) * (1.0 - uFade);
    vec3 col = mix(G_LIME, G_PALE, clamp(streaks * 0.6 + fresh * 0.4, 0.0, 1.0));
    pc = col * dens * 0.75;
    a = dens * 0.5;
  }
  // todo llega a cero antes del borde de la tira
  float mask = 1.0 - smoothstep(EXT * 0.78, EXT * 0.98, r);
  float k = mask * uAlpha;
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uHalf;
uniform float uWarn;
uniform float uSweep;
uniform float uSwept;
uniform float uLight;
uniform float uScuff;
uniform vec4 uColor;

${o}
${l}

${a}

void main() {
  vec2 p = vUV;
  float rad = length(p);
  float ang = atan(p.y, p.x);
  float t = uTime;
  float n = fbm(vec2(ang * 3.0 + uSeed, rad * 4.0 - t * 1.5));
  // dentro del abanico, con bordes blandos (en ángulo y en radio)
  float inAng = 1.0 - smoothstep(uHalf - 0.06, uHalf + 0.08, abs(ang));
  float inRad = 1.0 - smoothstep(0.94, 1.06, rad + (n - 0.5) * 0.06);
  float sector = inAng * inRad;
  vec3 pc = vec3(0.0);
  float a = 0.0;
  // aviso: verde que late, ondas que salen del cuerpo y el frente del radio más claro
  float waves = 0.5 + 0.5 * sin(rad * 18.0 - t * 14.0 + n * 2.0);
  float rim = exp(-pow((rad - 0.97) / 0.07, 2.0));
  float warn = sector * uWarn * (0.26 + 0.18 * waves * smoothstep(0.1, 0.5, rad) + rim * 0.35) * (0.75 + 0.5 * n);
  pc += mix(G_LEAF, G_LIME, rim * 0.6 + waves * 0.2) * warn;
  a += warn * 0.8;
  // luz detrás de la liana al barrer: la parte recién barrida brilla y se apaga
  float behind = smoothstep(uSweep + 0.05, uSweep - 0.05, ang) * smoothstep(-uHalf - 0.1, -uHalf + 0.15, ang);
  float trailK = exp(-max(0.0, uSweep - ang) * 2.2);
  float light = sector * behind * trailK * uLight * (0.35 + 0.65 * smoothstep(0.35, 0.95, rad)) * (0.6 + 0.6 * n);
  pc += mix(G_LIME, G_PALE, 0.4) * light * 0.7;
  a += light * 0.45;
  // raspón: tierra levantada en rayas a lo largo del arco, en la banda de afuera (donde roza la punta)
  float scuffBand = smoothstep(0.45, 0.75, rad) * (1.0 - smoothstep(0.95, 1.08, rad));
  float scratches = smoothstep(0.45, 0.8, fbm(vec2(ang * 1.5 + uSeed, rad * 22.0)));
  float sweptMask = smoothstep(uSwept + 0.05, uSwept - 0.1, ang) * inAng;
  float scuff = scuffBand * scratches * sweptMask * uScuff * (0.6 + 0.6 * n);
  pc += vec3(0.33, 0.22, 0.12) * scuff * 0.45;
  a += scuff * 0.45;
  float mask = 1.0 - smoothstep(1.05, 1.14, rad);
  finalColor = vec4(pc * mask, clamp(a, 0.0, 1.0) * mask) * uColor;
}
`,
  m = e => ({
    value: e,
    type: `f32`
  }),
  h = class {
    mesh;
    geometry;
    shader;
    u;
    n;
    constructor(a, o, s = Math.random() * 50) {
      this.n = a, this.geometry = new n({
        positions: new Float32Array(a * 4),
        uvs: new Float32Array(a * 4),
        indices: c(a - 1)
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: f,
          name: o === 0 ? `power-whip-vine` : `power-whip-trail`
        },
        resources: {
          vineUniforms: {
            uTime: m(0),
            uSeed: m(s),
            uAlpha: m(1),
            uMode: m(o),
            uAspect: m(8),
            uCrack: m(0),
            uHot: m(0),
            uFade: m(0)
          }
        }
      }), this.u = this.shader.resources.vineUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let n = t.alpha > 0 && e.length === this.n;
      if (this.mesh.visible = n, !n) return;
      let r = u(e, d);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs;
      let i = this.u;
      i.uTime = t.time, i.uAlpha = t.alpha, i.uAspect = t.aspect, i.uCrack = t.crack ?? 0, i.uHot = t.hot ?? 0, i.uFade = t.fade ?? 0
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  g = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(a = Math.random() * 50) {
      let o = s({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 0);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: p,
          name: `power-whip-floor`
        },
        resources: {
          floorUniforms: {
            uTime: m(0),
            uSeed: m(a),
            uHalf: m(1),
            uWarn: m(0),
            uSweep: m(-9),
            uSwept: m(-9),
            uLight: m(0),
            uScuff: m(0)
          }
        }
      }), this.u = this.shader.resources.floorUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let n = e.warn > 0 || e.light > 0 || e.scuff > 0;
      if (this.mesh.visible = n, !n) return;
      let r = s(e.center, e.dir, e.radius, t);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs;
      let i = this.u;
      i.uTime = e.time, i.uHalf = e.half, i.uWarn = e.warn, i.uSweep = e.sweep, i.uSwept = e.swept, i.uLight = e.light, i.uScuff = e.scuff
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  g as n, h as t
};
