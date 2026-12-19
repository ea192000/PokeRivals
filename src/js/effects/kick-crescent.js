// Crescent of Blaze Kick: the band the foot draws when it kicks (shader), its sweep and size.
// Also used by Mega Kick in Normal colors (basics.js).
import { o as i, u as o } from "/js/game/textures.js";
import { i as l, n as u, r as d } from "/js/game/shader-mesh.js";
import { t as f } from "/js/engine/strip-indices.js";
import { r as p } from "/js/effects/flame-stream.js";
import { o as n, t as r } from "/js/game/curves.js";
import { n as g, r as _ } from "/js/effects/planar-arc.js";
var S = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uAspect;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.12, 0.09, 0.08);
const vec3 HALO = vec3(1.00, 0.42, 0.08);

// Normal colors (Mega Kick): from warm grey to white
vec3 normalRamp(float h) {
  vec3 c = mix(vec3(0.55, 0.52, 0.48), vec3(0.86, 0.82, 0.74), smoothstep(0.0, 0.35, h));
  c = mix(c, vec3(0.97, 0.94, 0.86), smoothstep(0.3, 0.6, h));
  return mix(c, vec3(1.0), smoothstep(0.6, 0.9, h));
}

${o}
${i}
${p}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float r = abs(v);
  float t = uTime;
  // fuera del tramo (las puntas): distancia en medios anchos, así se redondean
  float over = (max(0.0, u - 1.0) + max(0.0, -u)) * uAspect;
  float rr = length(vec2(r, over));
  float n1 = fbm(vec2(u * uAspect * 0.45 + t * 9.0, v * 1.4 + uSeed));
  float n2 = fbm(vec2(u * uAspect * 1.05 + t * 15.0 + 5.0, v * 2.6 - uSeed));
  float n = n1 * 0.6 + n2 * 0.4;
  float cola = smoothstep(0.0, 0.65, u);
  float shape = 1.0 - rr + (n - 0.5) * mix(1.25, 0.6, cola);
  float mask = smoothstep(0.0, 0.14, shape) * smoothstep(-0.02, 0.22, u);
  float grueso = sqrt(max(0.0, 1.0 - min(1.0, rr * rr)));
  // el pie: masa caliente en la cabeza de la medialuna
  float pie = exp(-pow(max(0.0, 1.0 - u) * uAspect * 0.32, 2.0));
  float heat = grueso * 0.7 + pie * 0.42 + cola * 0.16 + (n - 0.5) * 0.5 - (1.0 - cola) * 0.28 - uFade * 0.45;
  vec3 col = fireRamp(clamp(heat, 0.0, 0.9));
  float hilo = exp(-pow(r / 0.16, 2.0)) * pie * (1.0 - uFade);
  col = mix(col, vec3(1.0, 0.95, 0.8), hilo * 0.45);
  // la cola fría se vuelve hollín que tapa
  float hollin = (1.0 - smoothstep(0.08, 0.32, heat)) * (1.0 - 0.7 * cola);
  col = mix(col, SOOT, hollin);
  float a = mask * (0.5 + 0.5 * grueso + 0.3 * hollin) * uAlpha;
  float halo = exp(-max(rr - 0.75, 0.0) * 2.4) * (1.0 - smoothstep(1.1, 1.75, rr)) * 0.3 * (1.0 - hollin) * uAlpha * (1.0 - uFade);
  finalColor = vec4(col * a + HALO * halo, a * 0.92) * uColor;
}
`,
  C = 1.8,
  w = class extends u {
    // normal: the Normal-colored crescent (Mega Kick) instead of the fire one
    constructor(e = Math.random() * 50, normal = !1) {
      super(l({
        positions: new Float32Array(88),
        uvs: new Float32Array(88),
        indices: f(21)
      }), {
        fragment: normal ? S.replace(`const vec3 SOOT = vec3(0.12, 0.09, 0.08);
const vec3 HALO = vec3(1.00, 0.42, 0.08);`, `const vec3 SOOT = vec3(0.62, 0.60, 0.56);
const vec3 HALO = vec3(1.00, 0.95, 0.84);`).replace(`vec3 col = fireRamp(clamp(heat, 0.0, 0.9));`, `vec3 col = normalRamp(clamp(heat, 0.0, 0.9));`) : S,
        name: normal ? `patada-medialuna-normal` : `patada-ignea-medialuna`,
        grupo: `medialunaUniforms`,
        uniforms: {
          uTime: d(0),
          uAspect: d(6),
          uFade: d(0),
          uSeed: d(e),
          uAlpha: d(1)
        }
      })
    }
    draw(e, t, n, r, i) {
      let a = i > .003 && e.positions.length === 88;
      if (this.mesh.visible = a, !a) return;
      this.geometry.positions = e.positions, this.geometry.uvs = e.uvs;
      let o = this.u;
      o.uTime = n, o.uAspect = Math.max(1, t), o.uFade = r, o.uAlpha = i
    }
  },
  T = {
    desde: -165 * Math.PI / 180,
    hasta: 32 * Math.PI / 180,
    cola: 150 * Math.PI / 180,
    inclina: .42
  },
  E = {
    antes: .07,
    barre: .11,
    apaga: .3
  },
  D = {
    radio: 44,
    pie: 17,
    colaAncho: 5,
    cadera: .42
  };

// Draws the crescent e seconds after the sweep starts on the plane c; returns the point of the foot and the scale,
// or null once it is over
function trazarMedialuna(medialuna, c, e, time, dirZ, zCaster) {
  if (e >= E.barre + E.apaga) return medialuna.hide(), null;
  let i = n(r(e / E.barre)),
    a = r((e - E.barre) / E.apaga),
    o = T.desde + (T.hasta - T.desde) * i,
    s = o - Math.max(.12, Math.min(T.cola, o - T.desde) * (1 - a * .85)),
    l = [];
  for (let e = 0; e < 22; e++) {
    let t = s + (o - s) * e / 21,
      n = D.radio;
    l.push(g(c, n * Math.cos(t), n * Math.sin(t) * Math.cos(T.inclina), -n * Math.sin(t) * Math.sin(T.inclina)))
  }
  let u = c.escala,
    d = _(l, e => {
      let t = e / 21;
      return (D.colaAncho + (D.pie - D.colaAncho) * t ** 1.3) * u * (1 + C) * (1 - .35 * a)
    }, 1 + C, -.04, 1.06),
    f = 0;
  for (let e = 1; e < 22; e++) f += Math.hypot((l[e]?.x ?? 0) - (l[e - 1]?.x ?? 0), (l[e]?.y ?? 0) - (l[e - 1]?.y ?? 0));
  medialuna.draw(d, f / Math.max(1, D.pie * u), time, a, 1 - a * a);
  medialuna.mesh.zIndex = dirZ < -.35 ? zCaster - .001 : zCaster + .002;
  return {
    pie: l[21],
    escala: u,
    a
  }
}

export {
  w as Medialuna,
  E as tiemposMedialuna,
  D as medidasMedialuna,
  trazarMedialuna
};
