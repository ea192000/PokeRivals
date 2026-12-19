import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  a as r,
  d as i,
  g as a,
  u as o
} from "/js/game/textures.js";
import {
  t as s
} from "/js/engine/strip-indices.js";
import {
  a as c,
  t as l
} from "/js/effects/ice-beam-shader.js";
var u = 3.2,
  d = 1.7,
  f = 1.1,
  p = 4.2 / (1 + l),
  m = `
const vec3 INDIGO = vec3(0.17, 0.06, 0.45);
const vec3 VIOLET = vec3(0.56, 0.32, 1.0);
const vec3 LAV = vec3(0.80, 0.72, 1.0);
const vec3 HOT = vec3(0.96, 0.93, 1.0);
const vec3 TEAL = vec3(0.24, 0.98, 0.86);
const vec3 MAGENTA = vec3(1.0, 0.30, 0.80);
`,
  h = `
${r}
float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
// cápsula que se afina de ra (en a) a rb (en b): cuernos y bigotes
float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - mix(ra, rb, h);
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
`,
  g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente de las reglas (distancia desde la boca, mundo)
uniform float uTail;   // cola
uniform float uR;      // radio de las reglas (mundo)
uniform float uK;      // vUV.y a radios
uniform float uUp;     // +1 si el lado v > 0 es el de arriba en pantalla
uniform float uOpen;   // 0..1: cuánto abre la mandíbula
uniform float uHeadOn; // 0..1: cuánto se ve la cabeza (se deshace al pegar)
uniform float uBreath; // 1 = Dragon Breath: no dragon head, a puff of breath at the front instead
uniform float uFade;   // 0 entera, 1 deshecha
uniform float uBoost;  // golpe: se aclara un instante
uniform float uSeed;
uniform vec2 uSpan;    // tramo de la tira (distancias desde la boca, mundo): todo se apaga antes de sus puntas
uniform vec4 uColor;

${m}
${o}
${h}

const float S = ${d.toFixed(3)};

// cabeza de dragón vista de perfil, mirando a +x, arriba +y (unidades de cabeza)
float sdSkull(vec2 p, float open) {
  float skull = length((p - vec2(-1.05, 0.18)) / vec2(1.05, 0.72)) - 1.0;
  skull *= 0.72;
  float snout = sdTaper(p, vec2(-0.75, 0.3), vec2(0.72, 0.16 + 0.22 * open), 0.42, 0.24);
  float brow = sdCapsule(p, vec2(-1.3, 0.55), vec2(-0.45, 0.5), 0.2);
  float jaw = sdTaper(p, vec2(-0.85, -0.22), vec2(0.5, -0.38 - 0.42 * open), 0.3, 0.17);
  float d = smin(skull, snout, 0.3);
  d = smin(d, brow, 0.15);
  d = smin(d, jaw, 0.22);
  // la boca: una cuña abierta entre el hocico y la mandíbula
  float upper = 0.16 + 0.22 * open * smoothstep(-0.5, 0.7, p.x) - 0.12;
  float lower = -0.25 - 0.42 * open * smoothstep(-0.5, 0.6, p.x) + 0.1;
  float inMouth = max(max(lower - p.y, p.y - upper), -0.45 - p.x);
  return max(d, -inMouth * 0.8);
}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y * uK;
  float vy = v * uUp;
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);

  // turbulencia que corre hacia adelante (dominio deformado)
  vec2 q = vec2(a * 0.25 - t * 5.0, v * 0.6 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.45 - t * 12.0, v * 1.1 + uSeed) + warp * 2.0);

  // ---- el cuello: la onda que sale de la boca hasta la cabeza
  float neckEnd = head - 0.4 * S;
  float overTail = max(0.0, tail - a);
  float wobble = sin(a * 0.9 - t * 18.0) * 0.12;
  float neckW = 0.82 * (1.0 - 0.35 * fade);
  float dn = length(vec2((vy - wobble) / neckW, overTail * 1.4)) + (turb - 0.5) * 0.55;
  float neckSpan = smoothstep(tail - 0.5, tail + 1.0, a) * (1.0 - smoothstep(neckEnd, neckEnd + 1.2 * S, a));
  float keep = smoothstep(fade, fade + 0.35, noise(vec2(a * 0.3 - t * 8.0, uSeed)) * 0.9 + 0.1);
  float neck = (1.0 - smoothstep(0.55, 1.1, dn)) * neckSpan * keep;
  float neckCore = (1.0 - smoothstep(0.0, 0.32, dn)) * neckSpan * keep * (1.0 - 0.6 * fade);

  // dos cintas (turquesa y magenta) que se enroscan alrededor del cuello y corren hacia adelante
  float ph = a * 0.42 - t * 5.5;
  float tealR = 0.0;
  float magR = 0.0;
  for (int k = 0; k < 2; k++) {
    float ang = ph * 6.2831853 + float(k) * 3.14159265;
    float lat = 0.95 * sin(ang) + wobble;
    float depth = cos(ang);
    float thick = 0.12 + 0.07 * depth;
    float dist = vy - lat;
    float ridge = exp(-dist * dist / (thick * thick)) * mix(0.35, 1.0, smoothstep(-0.4, 0.5, depth));
    ridge *= 0.6 + 0.8 * noise(vec2(a * 1.4 - t * 20.0, float(k) * 9.0 + uSeed));
    if (k == 0) tealR = ridge; else magR = ridge;
  }
  float ribbonSpan = neckSpan * keep * smoothstep(tail, tail + 1.5, a);
  tealR *= ribbonSpan;
  magR *= ribbonSpan;

  // ---- la cabeza
  // la punta del hocico (x = 0,96 en unidades de cabeza) queda HOCICO radios delante del frente
  vec2 h = vec2((a - head) / S + ${(.96-f/d).toFixed(3)}, vy / S);
  vec2 hw = h + (vec2(noise(h * 2.3 + vec2(-t * 6.0, uSeed)), noise(h * 2.1 + vec2(uSeed, t * 5.0))) - 0.5) * 0.22;
  float on = clamp(uHeadOn, 0.0, 1.0);
  float ds = sdSkull(hw, uOpen);
  float erodeH = (fbm(h * 3.2 + vec2(-t * 7.0, uSeed)) - 0.5) * (0.22 + (1.0 - on) * 1.2);
  float dh = ds + erodeH + (1.0 - on) * 0.35;
  float headBody = (1.0 - smoothstep(-0.06, 0.1, dh));
  float headCore = (1.0 - smoothstep(-0.38, -0.08, dh)) * on;
  // el rugido: luz casi blanca que sale de la boca abierta hacia adelante
  float mouthY = mix(-0.04, -0.1 - 0.1 * uOpen, smoothstep(-0.5, 0.8, h.x));
  float roar = exp(-pow((h.y - mouthY) / (0.1 + 0.18 * uOpen), 2.0)) * smoothstep(-0.55, 0.0, h.x) * (1.0 - smoothstep(0.7, 1.5, h.x));
  roar *= uOpen * on * (0.75 + 0.5 * noise(vec2(h.x * 6.0 - t * 30.0, uSeed)));
  // cuernos que se van hacia atrás (turquesa) y bigotes ondulantes (magenta)
  float horn1 = sdTaper(hw, vec2(-1.25, 0.66), vec2(-2.75, 1.42 + 0.08 * sin(t * 9.0)), 0.17, 0.02);
  float horn2 = sdTaper(hw, vec2(-0.95, 0.74), vec2(-2.05, 1.62), 0.12, 0.015);
  float horns = (1.0 - smoothstep(-0.02, 0.07, min(horn1, horn2) + erodeH * 0.4)) * on;
  vec2 wp = hw - vec2(0.0, 0.1 * sin(hw.x * 3.5 + t * 16.0));
  float whisk = sdTaper(wp, vec2(0.35, -0.12), vec2(-2.7, -1.15), 0.06, 0.01);
  float whiskers = (1.0 - smoothstep(0.0, 0.05, whisk)) * on;
  // crin: vetas que corren hacia atrás desde la nuca, cada vez más sueltas
  float maneZone = (1.0 - smoothstep(-1.9, -1.3, h.x)) * smoothstep(-4.0, -2.8, h.x) * (1.0 - smoothstep(0.55, 1.15, abs(h.y - 0.15 + 0.12 * (h.x + 1.3))));
  float mane = smoothstep(0.52, 0.78, fbm(vec2(h.x * 1.2 + t * 9.0, h.y * 6.5 + uSeed))) * maneZone * on;
  // el ojo, un punto que arde
  float eye = exp(-dot(hw - vec2(-0.92, 0.42), hw - vec2(-0.92, 0.42)) * 45.0) * on;
  // la cabeza se funde con el cuello: el halo y los bordes se disuelven en la nuca
  float headMask = smoothstep(-4.2, -2.8, h.x);
  headBody *= headMask;
  // Dragon Breath: in place of the head, a round puff of breath that boils at the front of the wave
  if (uBreath > 0.5) {
    vec2 pb = vec2((a - head + 0.7 * S) / (1.15 * S), vy / (0.95 * S));
    float dp = length(pb) + (fbm(pb * 2.6 + vec2(-t * 9.0, uSeed)) - 0.5) * 0.55;
    headBody = (1.0 - smoothstep(0.62, 0.98, dp)) * on;
    headCore = (1.0 - smoothstep(0.0, 0.55, dp)) * on;
    dh = (dp - 0.8) * 0.6;
    horns = 0.0;
    whiskers = 0.0;
    mane = 0.0;
    eye = 0.0;
    roar = 0.0;
    headMask = 1.0;
  }

  // ---- color y alfa
  float dens = max(neck, headBody);
  // cuello: índigo en los bordes, violeta en el cuerpo y apenas una hebra lavanda en el medio
  vec3 neckCol = mix(INDIGO, VIOLET, smoothstep(1.05, 0.4, dn));
  neckCol = mix(neckCol, LAV, neckCore * 0.65);
  neckCol = mix(neckCol, HOT, neckCore * neckCore * 0.3);
  // cabeza: masa índigo que se aclara hacia adentro, vetas que corren hacia atrás y luz de arriba
  float inner = clamp(-dh / 0.45, 0.0, 1.0);
  vec3 headCol = mix(INDIGO, VIOLET, 0.3 + 0.7 * inner * (0.6 + 0.4 * turb));
  float flow = smoothstep(0.55, 0.85, noise(vec2(h.x * 1.6 + t * 11.0, h.y * 9.0 + uSeed)));
  headCol = mix(headCol, LAV, flow * 0.45 * inner);
  float rimLight = (1.0 - smoothstep(0.0, 0.14, abs(dh + 0.07))) * smoothstep(-0.1, 0.6, h.y);
  headCol = mix(headCol, LAV, rimLight * 0.75 * on);
  headCol = mix(headCol, HOT, headCore * headCore * 0.25);
  vec3 col = mix(neckCol, headCol, clamp(headBody * 1.2, 0.0, 1.0));
  col = mix(col, HOT, roar);
  col = mix(col, TEAL, clamp(tealR * 0.85 + horns * 0.75, 0.0, 1.0));
  col = mix(col, MAGENTA, clamp(magR * 0.85 + whiskers * 0.9 + mane * 0.55, 0.0, 1.0));
  col = mix(col, HOT, eye);
  col = min(col * (1.0 + 0.4 * uBoost), vec3(1.0));

  float solid = clamp(max(dens * 0.92, max(max(tealR, magR) * 0.8, max(horns, max(whiskers, mane)) * 0.85)), 0.0, 1.0);
  solid = max(solid, max(roar, eye));
  // resplandor violeta ancho que llega a cero antes del borde de la tira
  float rr = max(abs(v) / ${u.toFixed(2)}, 0.0);
  float glow = exp(-max(min(dn, dh * 2.0 + 1.0) - 0.9, 0.0) * 1.3) * (1.0 - smoothstep(0.62, 0.97, rr)) * max(neckSpan, on * headMask);
  glow *= (0.5 + 0.5 * turb) * (1.0 - 0.7 * fade) * (0.8 + 0.7 * uBoost);
  float overHead = max(0.0, a - head - ${f.toFixed(2)} * S);
  glow *= 1.0 - smoothstep(0.3, 2.5, overHead);

  // nada llega a las puntas de la tira (si no, el halo se corta en un rectángulo)
  float ends = smoothstep(uSpan.x, uSpan.x + 1.6 * uR, vUV.x) * (1.0 - smoothstep(uSpan.y - 1.6 * uR, uSpan.y, vUV.x));
  solid *= ends;
  glow *= ends;
  float alpha = solid * uColor.a;
  vec3 rgb = col * alpha + mix(VIOLET, MAGENTA, 0.25) * glow * 0.4 * (1.0 - alpha);
  // los núcleos blancos se suman un poco (alfa menor que el color)
  finalColor = vec4(min(rgb, vec3(1.1)), alpha * 0.9 + glow * 0.18 * (1.0 - alpha)) * vec4(uColor.rgb, 1.0);
}
`,
  _ = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(r = Math.random() * 50) {
      let o = c({
        boca: {
          x: 0,
          z: 0
        },
        dir: {
          x: 1,
          z: 0
        },
        offset: {
          x: 0,
          z: 0
        },
        desde: 0,
        hasta: 1,
        alcance: 1,
        radio: 1,
        alturaBoca: 0,
        alturaFin: 0,
        dFin: 1,
        camX: 0
      }, 16);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: s(16)
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: g,
          name: `dragon-pulse`
        },
        resources: {
          dragonPulseUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uHead: {
              value: 1,
              type: `f32`
            },
            uTail: {
              value: 0,
              type: `f32`
            },
            uR: {
              value: 1,
              type: `f32`
            },
            uK: {
              value: p,
              type: `f32`
            },
            uUp: {
              value: 1,
              type: `f32`
            },
            uOpen: {
              value: 0,
              type: `f32`
            },
            uHeadOn: {
              value: 1,
              type: `f32`
            },
            uBreath: {
              value: 0,
              type: `f32`
            },
            uFade: {
              value: 0,
              type: `f32`
            },
            uBoost: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: r,
              type: `f32`
            },
            uSpan: {
              value: new Float32Array([0, 1]),
              type: `vec2<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.dragonPulseUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let n = t.frente > t.cola && t.fade < 1 && e.radio > 0;
      if (this.mesh.visible = n, !n) return;
      let r = e.radio * 4.2,
        i = e.radio * 2.5,
        a = t.cola - r,
        o = t.frente + i,
        s = c({
          ...e,
          radio: e.radio * p,
          desde: a,
          hasta: o
        });
      this.geometry.positions = s.positions, this.geometry.uvs = s.uvs;
      let l = this.u;
      l.uTime = t.time, l.uHead = t.frente, l.uTail = t.cola, l.uR = e.radio, l.uUp = s.up, l.uOpen = t.open, l.uHeadOn = t.headOn, l.uFade = t.fade, l.uBoost = t.boost, l.uSpan = new Float32Array([a, o])
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  v = 1.6,
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uFlow;   // > 0: los filamentos entran (carga); < 0: salen (estallido)
uniform float uErode;  // 0 entera, 1 deshecha
uniform float uBright; // 0..1
uniform float uRing;   // radio de la onda de choque (0..1); < 0 sin onda
uniform vec4 uColor;

${m}
${o}
${h}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float r = length(p);
  // plasma que gira (rotación que crece hacia adentro: remolino), sin costura polar
  float ang = t * 2.2 + (1.0 - r) * 2.4;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 q = rot * p;
  float n = fbm(q * 2.6 + uSeed);
  float n2 = fbm(q * 5.5 - uSeed + vec2(t * 0.7, 0.0));
  // filamentos radiales que entran o salen
  vec2 dir = p / max(r, 1e-3);
  float ang2 = fbm(dir * 3.2 + uSeed * 1.3);
  float bands = 0.5 + 0.5 * sin(r * 16.0 + t * 26.0 * uFlow + ang2 * 6.0);
  float fil = smoothstep(0.62, 0.9, ang2 + 0.3 * n) * bands * smoothstep(0.2, 0.45, r) * (1.0 - smoothstep(0.85, 1.25, r));
  float erode = uErode * (0.7 + 0.6 * n);
  float body = 1.0 - smoothstep(0.42, 0.95, r + (n - 0.5) * 0.4 + erode);
  float core = 1.0 - smoothstep(0.0, 0.32, r + (n2 - 0.5) * 0.2 + erode * 0.6);
  float ring = uRing < 0.0 ? 0.0 : exp(-pow((r - uRing) / 0.07, 2.0)) * smoothstep(0.35, 0.65, n2) * (1.0 - uErode * 0.5);
  vec3 col = mix(INDIGO, VIOLET, smoothstep(0.0, 0.7, body + n * 0.3));
  col = mix(col, LAV, core * 0.8);
  col = mix(col, HOT, core * core * uBright);
  float which = step(0.5, fbm(dir * 2.0 - uSeed));
  vec3 filCol = mix(TEAL, MAGENTA, which);
  col = mix(col, filCol, clamp(fil * 0.9, 0.0, 1.0));
  col = mix(col, mix(LAV, TEAL, 0.4), ring * 0.8);
  float glow = exp(-max(r - 0.6, 0.0) * 3.0) * (1.0 - smoothstep(${(v*.75).toFixed(2)}, ${(v*.97).toFixed(2)}, r)) * (1.0 - uErode);
  float solid = clamp(max(body * 0.9, max(fil * 0.85, ring * 0.8)), 0.0, 1.0);
  float a = solid * uColor.a;
  vec3 rgb = col * a + VIOLET * glow * 0.35 * (1.0 - a);
  finalColor = vec4(rgb, a * 0.88 + glow * 0.15 * (1.0 - a)) * vec4(uColor.rgb, 1.0);
}
`,
  b = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(r = Math.random() * 50) {
      let o = v;
      this.geometry = new n({
        positions: new Float32Array([-1.6, -1.6, o, -1.6, o, o, -1.6, o]),
        uvs: new Float32Array([-1.6, -1.6, o, -1.6, o, o, -1.6, o]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: y,
          name: `dragon-orb`
        },
        resources: {
          dragonOrbUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: r,
              type: `f32`
            },
            uFlow: {
              value: 1,
              type: `f32`
            },
            uErode: {
              value: 0,
              type: `f32`
            },
            uBright: {
              value: 1,
              type: `f32`
            },
            uRing: {
              value: -1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.dragonOrbUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.radius > 0 && e.erode < 1;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius), this.mesh.alpha = e.alpha, this.u.uTime = e.time, this.u.uFlow = e.flow, this.u.uErode = e.erode, this.u.uBright = e.bright, this.u.uRing = e.ring)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  _ as n, b as t
};
