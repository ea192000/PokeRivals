import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  paintShader
} from "/js/effects/shader-palette.js";
import {
  _ as r,
  d as i,
  g as a,
  n as o,
  u as s
} from "/js/game/textures.js";

function c(e, t, r, i) {
  let a = i + 1,
    o = new Float32Array(a * a * 2),
    s = new Float32Array(a * a * 2);
  for (let c = 0; c < a; c++)
    for (let l = 0; l < a; l++) {
      let u = l / i * 2 - 1,
        d = c / i * 2 - 1,
        f = n(e.x + u * t, e.z + d * t, r),
        p = (c * a + l) * 2;
      o[p] = f.sx, o[p + 1] = f.sy, s[p] = u, s[p + 1] = d
    }
  let c = new Uint32Array(i * i * 6),
    l = 0;
  for (let e = 0; e < i; e++)
    for (let t = 0; t < i; t++) {
      let n = e * a + t;
      c.set([n, n + 1, n + a + 1, n, n + a + 1, n + a], l), l += 6
    }
  return {
    positions: o,
    uvs: s,
    indices: c
  }
}
var l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSpread; // 0..1: hasta dónde llegó el agua
uniform float uDry;    // 0..1: cuánto se secó (0 recién mojado)
uniform float uFoam;   // 0..1: espuma batida en el centro (mientras cae la cascada)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 TINT = vec3(0.22, 0.62, 1.00);
const vec3 SKY  = vec3(0.82, 0.92, 1.00);
const vec3 FOAM = vec3(0.92, 0.97, 1.00);
const vec3 WET  = vec3(0.30, 0.19, 0.09);
const vec3 LIGHT = vec3(-0.3, 0.55, -0.78); // los reflectores del fondo del estadio: rebotan hacia la cámara

${s}

${o}

// salpicaduras sueltas alrededor: manchas chicas alargadas hacia afuera, como agua que cayó lejos.
// Cada una aparece cuando el agua llega a su distancia; devuelve el mismo tipo de campo que el
// cuerpo (1 en el centro de la mancha, 0 en su borde), así las chicas se secan primero.
float splats(vec2 p) {
  const float CELLS = 0.16;
  float best = -1.0;
  vec2 cell = floor(p / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed);
      if (h.x > 0.26) continue;
      vec2 center = (c + 0.2 + 0.6 * hash2(c * 1.7 + uSeed)) * CELLS;
      float dist = length(center);
      if (dist < 0.3 || dist > 0.9) continue;
      float appear = smoothstep(dist * 0.85, dist * 0.85 + 0.12, uSpread * 1.35);
      float size = h.y * h.y;                      // muchas chicas, pocas grandes
      float rad = (0.022 + 0.075 * size) * appear;
      if (rad <= 0.0) continue;
      vec2 rd = center / dist;
      vec2 d = p - center;
      float stretch = 0.4 + 0.45 * fract(h.x * 7.13);  // cada una alargada distinto hacia afuera
      float e = length(vec2(dot(d, rd) * stretch, dot(d, vec2(-rd.y, rd.x))));
      e *= 1.0 + (noise(d * 40.0 + c) - 0.5) * 0.5;   // contorno irregular
      // las chicas tienen menos agua: se filtran primero
      best = max(best, (1.0 - e / rad) * (0.45 + 0.55 * size));
    }
  }
  return best;
}

// relieve de la lámina: ondas que se abren desde el centro y vetas que corren hacia afuera
float waves(vec2 p, float t) {
  float r = length(p);
  // las ondas solo existen mientras cae el agua; después la lámina queda calma
  float rings = sin((r - t * 0.45) * 38.0) * exp(-r * 1.6) * 0.3 * uFoam;
  // vetas que se abren hacia afuera: el dibujo se agranda con el tiempo (sin singularidad en el centro)
  vec2 q = p / (1.0 + t * 0.8);
  float flow = noise(q * 7.0 + uSeed) * 0.6 + noise(q * 15.0 + uSeed * 1.3) * 0.4;
  return rings * 0.4 + flow * 0.6;
}

void main() {
  vec2 p = vUV;
  float r = length(p);
  float t = uTime;

  // forma: el borde avanza con uSpread y es irregular
  float shape = fbm(p * 2.4 + uSeed);
  // lenguas: el alcance cambia mucho con la dirección (ruido sobre la dirección, sin costura en
  // el ángulo), así el charco sale en dedos y no redondo
  vec2 dir = p / max(r, 1e-4);
  float fingers = fbm(dir * 1.6 + uSeed * 0.37);
  float reach = uSpread * (0.45 + 0.75 * pow(fingers, 1.4) + 0.12 * noise(dir * 3.5 + uSeed * 1.9));
  // lóbulos redondeados en el borde (ruido en el plano, no en la dirección: no salen picos)
  float body = 1.0 - r / max(reach, 1e-3) + (shape - 0.5) * 0.35 + (noise(p * 5.0 + uSeed) - 0.5) * 0.3;
  float field = max(body, splats(p));
  // nunca toca el borde de la grilla (no se ve el cuadrado)
  // (hacia el borde lo lleva a "seco", no a cero: cero cuenta como arena mojada)
  field = mix(field, -1.0, smoothstep(0.86, 0.98, max(abs(p.x), abs(p.y))));

  // se filtra por la arena: el nivel baja (lo finito se va primero) y se agujerea en puntitos del
  // tamaño de un grano, como poros que chupan el agua; no se parte en manchas ni se achica parejo
  float grain = hash(floor(p * 90.0 + uSeed)) * 0.6 + noise(p * 32.0 + uSeed) * 0.4;
  float soak = uDry * 1.1;
  float level = field + (grain - 0.5) * 0.55 * uDry + (fbm(p * 5.0 + uSeed * 0.7) - 0.5) * 0.25 * uDry;
  float water = smoothstep(soak, soak + 0.04, level);
  // la lámina se afina mientras se filtra: menos color y menos reflejo
  float thin = 1.0 - 0.55 * uDry;
  // arena mojada donde llegó el agua: se oscurece más a medida que la absorbe, granulada, y al
  // final se aclara de a poco
  float wetBase = smoothstep(-0.07 - 0.06 * uDry, -0.02, field);
  float wet = wetBase * (0.12 + 0.36 * smoothstep(0.0, 0.5, uDry)) * (1.0 - smoothstep(0.72, 1.0, uDry)) * (0.85 + 0.3 * (grain - 0.5));

  // normal del piso con el relieve de la lámina (la cámara la ve en ángulo: Fresnel alto)
  float h = waves(p, t);
  float e = 0.01;
  vec2 g = vec2(waves(p + vec2(e, 0.0), t) - h, waves(p + vec2(0.0, e), t) - h) / e;
  vec3 n = normalize(vec3(-g.x * 0.09, 1.0, -g.y * 0.09));
  vec3 view = normalize(vec3(0.0, 0.55, 0.83));
  vec3 L = normalize(LIGHT);
  float spec = pow(max(0.0, dot(n, normalize(L + view))), 60.0);
  float fres = 0.25 + 0.75 * pow(1.0 - max(0.0, dot(n, view)), 3.0);

  // agua poco profunda: oscurece y enfría la arena, y refleja el cielo según el ángulo
  vec3 col = mix(TINT, SKY, fres * 0.6);
  float a = water * (0.5 + 0.25 * fres) * thin;
  // espuma batida alrededor del pie mientras pega el agua
  float foam = uFoam * smoothstep(0.42, 0.12, r + (noise(p * 9.0 - t * 2.0) - 0.5) * 0.25) * water;
  col = mix(col, FOAM, foam);
  a = max(a, foam * 0.9);
  // brillos: especular sobre las ondas, más fuerte en el borde que avanza
  float lip = water * (1.0 - smoothstep(0.0, 0.12, level - soak)) * (1.0 - uDry);
  col += vec3(spec * 1.4 * thin + lip * 0.25);
  a = max(a, (spec * 0.9 * thin + lip * 0.35) * water);

  // debajo del agua (y donde ya se secó) la arena queda oscura
  vec3 outCol = col * a + WET * wet * (1.0 - a);
  float outA = a + wet * (1.0 - a);
  outA *= uAlpha;
  outCol *= uAlpha;
  finalColor = vec4(outCol, outA) * uColor;
}
`,
  u = 10,
  d = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50, colors = null) {
      let o = c({
        x: 0,
        z: 0
      }, 1, 0, u);
      this.geometry = new r({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: colors ? paintShader(l, colors) : l,
          name: `water-puddle`
        },
        resources: {
          puddleUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSpread: {
              value: 0,
              type: `f32`
            },
            uDry: {
              value: 0,
              type: `f32`
            },
            uFoam: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.puddleUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.spread > 0 && e.alpha > 0 && e.dry < 1;
      if (this.mesh.visible = t, !t) return;
      this.geometry.positions = c(e.center, e.radio, e.camX, u).positions;
      let n = this.uniforms;
      n.uTime = e.time, n.uSpread = e.spread, n.uDry = e.dry, n.uFoam = e.foam, n.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  c as n, d as t
};
