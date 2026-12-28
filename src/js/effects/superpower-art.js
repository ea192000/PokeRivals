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
  n as s,
  r as c
} from "/js/effects/superpower-shapes.js";
import {
  i as l,
  n as u,
  r as d,
  t as f
} from "/js/effects/fist-shared.js";
var p = `
vec3 kiRamp(float h) {
  vec3 c = mix(vec3(0.42, 0.07, 0.03), vec3(0.88, 0.27, 0.09), smoothstep(0.05, 0.33, h));
  c = mix(c, vec3(1.00, 0.54, 0.18), smoothstep(0.30, 0.58, h));
  c = mix(c, vec3(1.00, 0.80, 0.47), smoothstep(0.56, 0.80, h));
  c = mix(c, vec3(1.00, 0.96, 0.89), smoothstep(0.80, 1.00, h));
  return c;
}
${a}
`,
  m = `
vec3 kiRamp(float h) {
  vec3 c = mix(vec3(0.03, 0.12, 0.42), vec3(0.09, 0.42, 0.9), smoothstep(0.05, 0.33, h));
  c = mix(c, vec3(0.3, 0.74, 1.0), smoothstep(0.30, 0.58, h));
  c = mix(c, vec3(0.7, 0.93, 1.0), smoothstep(0.56, 0.80, h));
  c = mix(c, vec3(0.95, 0.99, 1.0), smoothstep(0.80, 1.00, h));
  return c;
}
${a}
`,
  // Normal type punches (Mega Punch, Dizzy Punch, Comet Punch): cream and white instead of the fighting red
  rampaNormal = `
vec3 kiRamp(float h) {
  vec3 c = mix(vec3(0.40, 0.35, 0.30), vec3(0.70, 0.64, 0.56), smoothstep(0.05, 0.33, h));
  c = mix(c, vec3(0.90, 0.85, 0.76), smoothstep(0.30, 0.58, h));
  c = mix(c, vec3(0.98, 0.95, 0.88), smoothstep(0.56, 0.80, h));
  c = mix(c, vec3(1.00, 1.00, 0.98), smoothstep(0.80, 1.00, h));
  return c;
}
${a}
`,
  h = new Uint32Array([0, 1, 2, 0, 2, 3]);

function g(e, t, n, r = 16) {
  let i = r * 1.2,
    a = -i + Math.min(0, e.windX) * 1.1,
    o = t + i + Math.max(0, e.windX) * 1.1,
    s = -i - r * .6 + Math.min(0, e.windY) * 1.1,
    c = n + r * .45,
    l = n => e.cx + (n - t / 2) * e.scaleX,
    u = t => e.cy + (t - n / 2) * e.scaleY;
  return {
    positions: new Float32Array([l(a), u(s), l(o), u(s), l(o), u(c), l(a), u(c)]),
    uvs: new Float32Array([a, s, o, s, o, c, a, c])
  }
}
var _ = 10,
  v = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uTime;
uniform float uPower;
uniform float uPulse;
uniform float uSputter;
uniform float uReach;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}
${p}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}
float ring(vec2 px, float r) {
  float hit = 0.0;
  for (int i = 0; i < ${_}; i++) {
    float a = 6.2831853 * (float(i) + 0.5) / float(${_});
    hit = max(hit, body(px + vec2(cos(a), sin(a)) * r));
  }
  return step(0.5, hit);
}

void main() {
  vec2 px = vUV;
  float t = uTime;
  float reach = uReach * mix(0.5, 1.0, uPower) * (1.0 + 0.3 * uPulse);
  // lóbulos grandes que suben y rayas finas verticales: la presión del ki que trepa por el cuerpo
  float lobes = fbm(vec2(px.x * 0.09 + uSeed, px.y * 0.07 + t * 2.6));
  float streak = noise(vec2(px.x * 0.55 + uSeed * 1.3, px.y * 0.05 + t * 6.5)) * 0.6
               + noise(vec2(px.x * 1.1 - uSeed, px.y * 0.09 + t * 9.0)) * 0.4;
  // la silueta se mide corrida hacia abajo y contra el viento: el aura sale hacia arriba y hacia atrás
  vec2 lift = vec2(-uWind.x, reach * 0.45 - uWind.y) * (0.3 + 0.7 * lobes);
  float inside = step(0.5, body(px));
  float d = inside > 0.5 ? 0.0 : 9.0;
  d = min(d, mix(9.0, 0.18, ring(px + lift * 0.18, reach * 0.18)));
  d = min(d, mix(9.0, 0.40, ring(px + lift * 0.40, reach * 0.40)));
  d = min(d, mix(9.0, 0.68, ring(px + lift * 0.68, reach * 0.68)));
  d = min(d, mix(9.0, 1.00, ring(px + lift, reach)));

  float heat = 0.85 - d + (streak - 0.5) * (0.5 + d * 0.9) + (lobes - 0.5) * 0.45 + uPulse * 0.2;
  float flame = (1.0 - inside) * smoothstep(0.05, 0.5, heat);
  // las puntas se deshilachan en las rayas (nunca un borde)
  flame *= 1.0 - smoothstep(0.55, 1.05, d + (0.5 - streak) * 0.5);
  // se apaga a tirones: quedan jirones donde el ruido es alto
  float sp = noise(px * 0.18 + vec2(t * 7.0, -t * 9.0) + uSeed);
  flame *= smoothstep(uSputter * 1.3 - 0.3, uSputter * 1.3, sp);
  // filo blanco caliente pegado al cuerpo
  float rim = (1.0 - inside) * (1.0 - smoothstep(0.0, 0.3, d)) * (0.55 + 0.45 * uPulse) * (1.0 - uSputter);
  vec3 col = kiRamp(clamp(heat * 0.85 + 0.1, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.9, 0.72), rim * 0.35);
  float a = clamp(flame * (0.5 + 0.4 * uPower) + rim * 0.22, 0.0, 1.0) * uAlpha;
  // el cuerpo se ilumina por dentro (deja ver el sprite)
  float glow = inside * (0.04 + 0.16 * uPulse) * uPower * (1.0 - uSputter) * uAlpha;
  vec3 gcol = kiRamp(0.5 + 0.2 * lobes);
  finalColor = vec4(col * a + gcol * glow, a * 0.62) * uColor;
}
`,
  y = class {
    mesh;
    geometry;
    shader;
    u;
    source = null;
    constructor(a = Math.random() * 50, rampa = p) {
      let o = g({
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
        indices: h.slice()
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: v.replace(p, rampa),
          name: rampa === p ? `ki-aura` : `ki-aura-otra`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          kiAuraUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uWind: {
              value: new Float32Array([0, 0]),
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
            uPulse: {
              value: 0,
              type: `f32`
            },
            uSputter: {
              value: 0,
              type: `f32`
            },
            uReach: {
              value: 16,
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
      }), this.u = this.shader.resources.kiAuraUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.sputter < 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = g(e, r.width, r.height);
      this.geometry.positions = a.positions, this.geometry.uvs = a.uvs;
      let o = this.u;
      o.uFrame.set([r.x / i.width, r.y / i.height, r.width / i.width, r.height / i.height]), o.uSize.set([r.width, r.height]), o.uWind.set([e.windX, e.windY]), o.uTime = e.time, o.uPower = e.power, o.uPulse = e.pulse, o.uSputter = e.sputter, o.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  b = e => e.toFixed(3),
  x = `${u}
${o}
${p}

${d}
${l}
float groovesSide(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float y = (KY[i] + KY[i + 1]) * 0.5;
    g = max(g, (1.0 - smoothstep(0.0, 0.045, abs(p.y - y))) * smoothstep(0.08, 0.2, p.x) * (1.0 - smoothstep(0.62, 0.7, p.x)));
  }
  g = max(g, 1.0 - smoothstep(0.0, 0.04, abs(sdCapsule(p, TA, TB, TR))));
  g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.x + 0.56))) * (1.0 - smoothstep(0.3, 0.45, abs(p.y))));
  return g;
}
float groovesFront(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float x = -0.28 + 0.28 * float(i);
    g = max(g, (1.0 - smoothstep(0.0, 0.04, abs(p.x - x))) * smoothstep(-0.12, -0.04, p.y) * (1.0 - smoothstep(0.1, 0.18, p.y)) * 0.7);
  }
  g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.y + 0.16))) * (1.0 - smoothstep(0.45, 0.58, abs(p.x))) * 0.6);
  g = max(g, 1.0 - smoothstep(0.0, 0.035, abs(sdCapsule(p, vec2(-0.5, 0.36), vec2(0.2, 0.4), 0.15))));
  return g;
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  // mancha de movimiento hacia atrás; al reventar se infla
  float back = p.x < 0.0 ? 1.0 + uSmear * ${c.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.45);
  // nace chico y difuso y se condensa
  q /= mix(0.4, 1.0, uPower);

  vec2 flow = vec2(t * 4.2, 0.0);
  vec2 w = vec2(noise(q * 2.1 + flow + uSeed), noise(q * 2.3 - flow * 0.7 + uSeed + 4.1)) - 0.5;
  float n = fbm(q * 2.8 + w * 1.5 + flow);
  float n2 = fbm(q * 6.0 - w + flow * 1.7 + 9.0);

  float d = sdMix(q);
  // lo de atrás (antebrazo, estela) se pierde en el ki
  float fade = smoothstep(-0.7, -2.6, q.x) * (1.0 - uFacing * 0.6);
  float erode = (n - 0.5) * (0.14 + fade * 0.7 + uBurst * 1.1 + (1.0 - uPower) * 0.6) + (n2 - 0.5) * 0.07;
  float dd = d + erode + fade * 0.16 + (1.0 - uPower) * 0.22 + uBurst * 0.35;
  float body = 1.0 - smoothstep(-0.08, 0.06, dd);

  // más caliente adelante (los nudillos empujan) y por dentro
  float inner = smoothstep(0.02, -0.3, d);
  float h = 0.3 + 0.2 * smoothstep(-0.4, 0.6, q.x) + inner * 0.2 + (n - 0.5) * 0.45 + uHeat * 0.24 - fade * 0.25;
  vec3 col = kiRamp(clamp(h, 0.0, 1.0));
  // surcos entre dedos y del pulgar: ki más hondo (sombreado, no línea)
  // surcos de una sola vista (sumar las dos hace una grilla)
  float gr = (groovesSide(vec2(q.x, q.y * uMirror)) * (1.0 - uFacing) * (1.0 - uFacing) + groovesFront(toScreen(q)) * uFacing * uFacing) * body * (1.0 - fade);
  col *= 1.0 - gr * 0.42;
  // filo de luz del lado de arriba
  vec2 e = vec2(0.015, 0.0);
  vec2 nrm = normalize(vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx)) + 1e-5);
  float rim = smoothstep(-0.16, -0.03, d) * (1.0 - smoothstep(-0.03, 0.03, dd));
  float lit = rim * pow(max(0.0, dot(nrm, uUp)), 1.4) * body * (1.0 - fade);
  col = mix(col, vec3(1.0, 0.9, 0.72), clamp(lit * 0.6 + uHeat * inner * 0.15, 0.0, 0.7));

  // llamas de ki que se desprenden hacia atrás y un halo alrededor
  float streak = fbm(vec2(q.x * 1.4 + t * 6.0, q.y * 4.2 + w.y * 2.0 + uSeed));
  float wisp = (1.0 - smoothstep(0.0, 0.7 + uSmear * 0.6, dd)) * smoothstep(0.45, 0.75, streak) * (0.5 + 0.4 * step(p.x, 0.0));
  float halo = (1.0 - smoothstep(0.0, 0.9, dd)) * 0.38 * (0.6 + 0.4 * n);
  vec3 wcol = kiRamp(0.22 + 0.32 * streak + uHeat * 0.15);
  // tiene que llegar a cero antes del borde del quad
  float g = 1.0 + uBurst * 0.5;
  float ex = p.x >= 0.0 ? p.x / (${b(s.front)} * g) : -p.x / (${b(s.back)} * g * back);
  float edge = 1.0 - smoothstep(0.7, 0.97, max(ex, abs(p.y) / (${b(s.side)} * g)));

  vec3 c = mix(wcol, col, body);
  float a = max(body * 0.96, max(wisp * 0.7, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  S = class extends f {
    constructor(e = Math.random() * 50, rampa = p) {
      super(x.replace(p, rampa), rampa === p ? `ki-fist` : `ki-fist-otro`, e)
    }
  },
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uDir;
uniform float uStretch;
uniform vec4 uColor;

${o}
${p}

void main() {
  vec2 p = vUV;
  // marco del golpe: x hacia adelante (la onda se abre más hacia allá), y de costado
  float fa = dot(p, uDir);
  float fb = dot(p, vec2(-uDir.y, uDir.x));
  vec2 e = vec2(fa > 0.0 ? fa / uStretch : fa, fb);
  float r = length(e);
  float ang = atan(e.y, e.x);
  float k = clamp(uK, 0.0, 1.0);
  float rr = 1.0 - pow(1.0 - k, 3.0);
  // the wave has not got there: nothing shows, so without the noise, which is what costs
  if (r > min(1.22, rr + 0.5)) {
    finalColor = vec4(0.0);
    return;
  }
  float n = fbm(vec2(ang * 2.5 + uSeed, r * 3.0 - uTime * 5.0));
  // cáscara con volumen: más intensa en su borde, rota por el ruido
  float th = mix(0.36, 0.08, k);
  float n2 = abs(r - rr) < th + 0.12 ? fbm(vec2(ang * 6.0 - uSeed, r * 6.0 + uTime * 3.0)) : 0.0;
  float shell = 1.0 - smoothstep(0.0, th, abs(r - rr) + (n - 0.5) * 0.22);
  shell *= smoothstep(0.2, 0.5, n2 + 0.2) * pow(1.0 - k, 0.7);
  // adentro, un domo de ki semitransparente que se vacía
  float fill = (1.0 - smoothstep(rr * 0.35, rr, r)) * 0.32 * pow(1.0 - k, 1.5) * (0.6 + 0.4 * n);
  // núcleo blanco al principio
  float core = (1.0 - smoothstep(0.0, 0.14 + rr * 0.3, r + (n - 0.5) * 0.2)) * pow(1.0 - k, 3.0);
  // rayos de ki que salen, más hacia adelante del golpe
  float fwd = 0.3 + 0.7 * smoothstep(-0.2, 0.9, cos(ang));
  float rays = fwd * (1.0 - smoothstep(rr, rr + 0.35, r)) * smoothstep(0.1, 0.4, r) * pow(1.0 - k, 1.2);
  if (rays > 0.0) rays *= smoothstep(0.6, 0.85, noise(vec2(ang * 9.0 + uSeed, r * 1.5 - uTime * 7.0)));
  vec3 col = kiRamp(0.28 + 0.3 * shell + 0.5 * core + 0.2 * n);
  col = mix(col, vec3(1.0, 0.92, 0.78), clamp(core, 0.0, 1.0));
  float a = clamp(shell * 0.9 + fill + core + rays * 0.35, 0.0, 1.0);
  a *= (1.0 - smoothstep(1.05, 1.22, r)) * uAlpha;
  finalColor = vec4(col * a, a * 0.85) * uColor;
}
`,
  w = 1.3,
  T = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(a = Math.random() * 50, o = p) {
      this.geometry = new n({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: h.slice()
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: C.replace(p, o),
          name: `ki-dome`
        },
        resources: {
          kiDomeUniforms: {
            uK: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uStretch: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.kiDomeUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      // Of length 1: a shorter one (aiming up or down, flattened by the perspective) draws the wave bigger than its
      // quad, which cuts it into a square
      let largo = Math.hypot(e.dirX, e.dirY) || 1,
        n = w * Math.max(1, e.stretch),
        r = e.radius;
      this.geometry.positions = new Float32Array([e.x - n * r, e.y - n * r, e.x + n * r, e.y - n * r, e.x + n * r, e.y + n * r, e.x - n * r, e.y + n * r]), this.geometry.uvs = new Float32Array([-n, -n, n, -n, n, n, -n, n]);
      let i = this.u;
      i.uK = e.k, i.uTime = e.time, i.uAlpha = e.alpha, i.uDir.set([e.dirX / largo, e.dirY / largo]), i.uStretch = e.stretch
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
// Strength: an open palm drawn like the ki fist (the same shading, x above), fingers up and the palm facing the push.
// Side-on it is a slab with some thickness; facing the camera the whole palm shows, the thumb on +x (uMirror turns it)
var FORMA_PALMA = `
const vec2 TA = vec2(0.5, 0.1);
const vec2 TB = vec2(0.7, -0.2);
const float TR = 0.11;
// side (x forward, y down): palm, the fingers together, the thumb and the forearm
float sdSide(vec2 p) {
  float d = sdRoundBox(p - vec2(0.32, 0.0), vec2(0.3, 0.45), 0.22);
  d = smin(d, sdCapsule(p, vec2(0.32, -0.35), vec2(0.4, -0.84), 0.25), 0.1);
  d = smin(d, sdCapsule(p, TA, TB, TR), 0.06);
  float arm = sdCapsule(p, vec2(0.15, 0.3), vec2(-2.6, 0.3), 0.3 - 0.04 * clamp(-p.x - 0.5, 0.0, 2.0));
  return smin(d, arm, 0.15);
}
// front (screen, y down): palm, four fingers up and the thumb out to one side
float sdFront(vec2 p) {
  float d = sdRoundBox(p - vec2(0.0, 0.15), vec2(0.48, 0.42), 0.22);
  for (int i = 0; i < 4; i++) {
    float x = -0.36 + 0.24 * float(i);
    float largo = i == 0 ? 0.5 : i == 1 ? 0.62 : i == 2 ? 0.58 : 0.45;
    d = smin(d, sdCapsule(p, vec2(x, -0.2), vec2(x, -0.2 - largo), 0.12), 0.05);
  }
  return smin(d, sdCapsule(p, vec2(0.4, 0.35), vec2(0.72, 0.0), 0.13), 0.06);
}
vec2 toScreen(vec2 q) {
  vec2 s = uU * q.x + uN * q.y;
  return vec2(s.x * uMirror, s.y);
}
// fingers always up: y of the side view from the screen up (uUp), not from the mirror
float sdMix(vec2 q) {
  return mix(sdSide(vec2(q.x, q.y * (uUp.y <= 0.0 ? 1.0 : -1.0))), sdFront(toScreen(q)), uFacing);
}
`,
  SURCOS_PALMA = `float groovesSide(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float y = -0.42 - 0.2 * float(i);
    g = max(g, (1.0 - smoothstep(0.0, 0.04, abs(p.y - y))) * smoothstep(0.06, 0.14, p.x) * (1.0 - smoothstep(0.56, 0.64, p.x)) * 0.7);
  }
  return max(g, 1.0 - smoothstep(0.0, 0.035, abs(sdCapsule(p, TA, TB, TR))));
}
float groovesFront(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float x = -0.24 + 0.24 * float(i);
    g = max(g, (1.0 - smoothstep(0.0, 0.035, abs(p.x - x))) * smoothstep(-0.95, -0.7, p.y) * (1.0 - smoothstep(-0.3, -0.18, p.y)) * 0.6);
  }
  return max(g, (1.0 - smoothstep(0.0, 0.035, abs(sdCapsule(p, vec2(-0.36, 0.1), vec2(0.2, -0.05), 0.0)))) * 0.5);
}

`,
  fuentePalma = (() => {
    let e = x.replace(l, FORMA_PALMA).replace(`float fade = smoothstep(-0.7, -2.6, q.x) * (1.0 - uFacing * 0.6);`, `float fade = smoothstep(-0.7, -2.6, q.x) * (1.0 - uFacing);`),
      t = e.indexOf(`float groovesSide`),
      n = e.indexOf(`void main()`);
    return e.slice(0, t) + SURCOS_PALMA + e.slice(n)
  })(),
  PalmaKi = class extends f {
    constructor(e = Math.random() * 50, rampa = p) {
      super(fuentePalma.replace(p, rampa), `ki-palm`, e)
    }
  };
// A ki ramp from one color (a type's): dark, the color, and lighter towards white; dark colors (Dark, Ghost) get
// lighter less, so they stay dark
function rampaDeColor(c) {
  let v = [(c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255],
    luz = Math.min(1, Math.max(.35, (.3 * v[0] + .59 * v[1] + .11 * v[2]) * 1.5)),
    m = (k, w) => (w *= luz, `vec3(${v.map(x => (x * (1 - w) * k + w).toFixed(3)).join(`, `)})`);
  return `
vec3 kiRamp(float h) {
  vec3 c = mix(${m(.35, 0)}, ${m(.8, 0)}, smoothstep(0.05, 0.33, h));
  c = mix(c, ${m(1, .3)}, smoothstep(0.30, 0.58, h));
  c = mix(c, ${m(1, .65)}, smoothstep(0.56, 0.80, h));
  c = mix(c, ${m(1, .92)}, smoothstep(0.80, 1.00, h));
  return c;
}
${a}
`
}
export {
  S as a, T as i, p as n, y as r, m as t, rampaNormal, PalmaKi, rampaDeColor
};
