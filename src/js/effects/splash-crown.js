import "/js/game/curves.js";
import {
  _ as e,
  u as t
} from "/js/game/textures.js";
import {
  n,
  r
} from "/js/game/shader-mesh.js";
var i = 10;

function a(e) {
  let t = e.height * 1.25,
    n = e.radius + e.flare * t + i,
    r = -n,
    a = n,
    o = -t - (e.radius + e.flare * t) * e.squash - i,
    s = e.radius * e.squash + i;
  return {
    positions: new Float32Array([e.x + r, e.y + o, e.x + a, e.y + o, e.x + a, e.y + s, e.x + r, e.y + s]),
    uvs: new Float32Array([r, o, a, o, a, s, r, s])
  }
}
var o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;
uniform float uK;
uniform float uH;
uniform float uFlare;
uniform float uBreak;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uWalls;  // -1 solo la pared de atrás, 1 solo la de adelante, 0 las dos
uniform vec4 uColor;

const vec3 DEEP  = vec3(0.05, 0.25, 0.52);
const vec3 WATER = vec3(0.22, 0.58, 0.92);
const vec3 FOAM  = vec3(0.92, 0.97, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);

${t}

// alto de la pared en el ángulo th: puntas desparejas (la corona)
float topAt(float th) {
  float n = noise(vec2(th * 2.2 + uSeed, 1.7));
  float spikes = pow(0.5 + 0.5 * cos(th * 9.0 + n * 3.0 + uSeed), 3.0);
  return uH * (0.55 + 0.45 * spikes + 0.22 * (noise(vec2(th * 5.0 + uSeed, 3.1)) - 0.5));
}

// pinta una de las dos paredes (side = -1 atrás, +1 adelante); devuelve color premultiplicado y alfa
vec4 wall(vec2 p, float side) {
  // la altura sobre el piso de este píxel en esa pared (la copa se abre: el radio crece con la altura)
  float hh = 0.0;
  float c = 0.0;
  float s = 0.0;
  float Rw = uR;
  for (int i = 0; i < 3; i++) {
    Rw = uR + uFlare * max(hh, 0.0);
    c = p.x / Rw;
    if (abs(c) >= 1.0) return vec4(0.0);
    s = side * sqrt(1.0 - c * c);
    hh = Rw * uK * s - p.y;
  }
  float th = atan(s, c);
  float top = topAt(th);
  if (hh < -2.0 || hh > top * 1.15) return vec4(0.0);
  float v = clamp(hh / max(top, 1.0), 0.0, 1.2);
  // vetas que suben con el agua y se rompen arriba
  float streak = noise(vec2(th * 14.0 + uSeed, hh * 0.08 - uTime * 6.0)) * 0.6 + noise(vec2(th * 30.0, hh * 0.2 - uTime * 9.0)) * 0.4;
  float edgeN = noise(vec2(th * 18.0 + uSeed * 2.0, hh * 0.15 - uTime * 4.0));
  // arriba se deshace en puntas (más con breakup); abajo se pega al piso con borde blando
  float cutTop = 1.0 - smoothstep(0.78 - uBreak * 0.55, 1.0 - uBreak * 0.45, v + (edgeN - 0.5) * 0.35);
  float cutBase = smoothstep(-2.0, 2.0, hh);
  // la lámina es más fina (más transparente) en el medio de la altura, cargada abajo y en el labio
  float sheet = 0.55 + 0.25 * smoothstep(0.5, 0.0, v) + 0.35 * smoothstep(0.55, 0.9, v);
  // de canto (a los costados de la elipse) se ve más agua: más opaca y más clara
  float edgeOn = pow(abs(c), 6.0);
  float a = cutTop * cutBase * clamp(sheet + edgeOn * 0.4, 0.0, 1.0) * mix(0.75, 0.55, step(0.0, side));
  // dentro de la lámina, huecos que se abren al romperse
  a *= 1.0 - uBreak * smoothstep(0.55, 0.8, streak) * 0.7;
  vec3 col = mix(DEEP, WATER, 0.25 + 0.55 * v + 0.2 * streak);
  col = mix(col, FOAM, smoothstep(0.72, 1.0, v + (streak - 0.5) * 0.4) * 0.85);
  col += SKY * edgeOn * 0.35;
  // espuma en la base, donde la pared se apoya en el piso
  col = mix(col, FOAM, smoothstep(0.12, 0.0, v) * 0.6);
  // brillos sobre la lámina de adelante (del lado de la luz)
  float glint = pow(max(0.0, sin(th * 3.0 + 0.8)), 8.0) * smoothstep(0.3, 0.7, streak) * step(0.0, side);
  col += vec3(glint * 0.5);
  return vec4(min(col, vec3(1.0)) * a, a);
}

void main() {
  vec2 p = vUV;
  vec4 back = uWalls > 0.5 ? vec4(0.0) : wall(p, -1.0);
  vec4 front = uWalls < -0.5 ? vec4(0.0) : wall(p, 1.0);
  // la de adelante va encima de la de atrás
  vec4 outC = front + back * (1.0 - front.a);
  finalColor = outC * uAlpha * uColor;
}
`,
  s = class extends n {
    constructor(t = 0, n = Math.random() * 50) {
      let i = a({
        x: 0,
        y: 0,
        radius: 1,
        squash: .5,
        height: 1,
        flare: 0
      });
      super(new e({
        positions: i.positions,
        uvs: i.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: o,
        name: `splash-crown`,
        grupo: `crownUniforms`,
        uniforms: {
          uR: r(1),
          uK: r(.5),
          uH: r(1),
          uFlare: r(0),
          uBreak: r(0),
          uTime: r(0),
          uSeed: r(n),
          uAlpha: r(1),
          uWalls: r(t)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.height > .5 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = a(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uR = e.radius, r.uK = e.squash, r.uH = e.height, r.uFlare = e.flare, r.uBreak = e.breakup, r.uTime = e.time, r.uAlpha = e.alpha
    }
  };
export {
  s as t
};
