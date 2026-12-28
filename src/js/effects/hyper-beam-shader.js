import {
  ja as e
} from "/js/rules/regions.js";
import {
  n as t,
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  _ as i,
  a,
  u as o
} from "/js/game/textures.js";
import {
  n as s,
  r as c
} from "/js/game/shader-mesh.js";
import {
  n as l,
  t as u
} from "/js/effects/ice-beam-shader.js";
var d = {
  oscuro: .42,
  aclara: .4,
  orboDesde: 3,
  orboHasta: 14,
  orboRayo: 15,
  explosion: 62,
  abre: .12,
  explotaPor: .75
};

function f(e, n, i) {
  return !(e >= 0) || !(n > 0) ? 0 : e < n ? d.oscuro * t(e / n) ** .5 : e < i ? d.oscuro : e >= i + d.aclara ? 0 : d.oscuro * (1 - r((e - i) / d.aclara))
}

function p(e) {
  let t = n(r(e));
  return d.orboDesde + (d.orboHasta - d.orboDesde) * t
}

function m(e) {
  if (!(e >= 0) || e >= d.explotaPor) return null;
  let i = r(e / d.abre),
    a = e / d.explotaPor;
  return {
    radio: d.explosion * (.35 + .55 * n(i) + .1 * a),
    erosion: t(a) ** .7,
    brillo: 1 - a * a,
    onda: n(r(e / (d.explotaPor * .6)))
  }
}

function h(t, n, r, i, a, o, s = 20, c = 4) {
  let l = Math.hypot(n.x, n.z) || 1,
    u = n.x / l,
    d = n.z / l,
    f = s + 1,
    p = c + 1,
    m = new Float32Array(f * p * 2),
    h = new Float32Array(f * p * 2);
  for (let n = 0; n < p; n++) {
    let l = -a + 2 * a * n / c;
    for (let a = 0; a < f; a++) {
      let c = r + (i - r) * a / s,
        p = e(t.x + u * c - d * l, t.z + d * c + u * l, o),
        g = (n * f + a) * 2;
      m[g] = p.sx, m[g + 1] = p.sy, h[g] = c, h[g + 1] = l
    }
  }
  let g = new Uint32Array(s * c * 6),
    _ = 0;
  for (let e = 0; e < c; e++)
    for (let t = 0; t < s; t++) {
      let n = e * f + t;
      g.set([n, n + 1, n + f + 1, n, n + f + 1, n + f], _), _ += 6
    }
  return {
    positions: m,
    uvs: h,
    indices: g
  }
}
var g = 2.4,
  _ = 3.4 / (1 + u),
  v = `
const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 HOT = vec3(1.00, 0.97, 0.86);
const vec3 GOLD = vec3(1.00, 0.83, 0.45);
const vec3 AMBER = vec3(1.00, 0.62, 0.24);
`,
  // The same tones as uniforms, for whoever changes them (Raging Bull, by its type); without colors, the usual gold
  warm = `
const vec3 CORE = vec3(1.00, 1.00, 1.00);
uniform vec3 uHot;
uniform vec3 uGold;
uniform vec3 uAmber;
#define HOT uHot
#define GOLD uGold
#define AMBER uAmber
`,
  tone = (hex, usual) => ({
    value: new Float32Array(hex === void 0 ? usual : [hex >> 16 & 255, hex >> 8 & 255, hex & 255].map(e => e / 255)),
    type: `vec3<f32>`
  }),
  warmUniforms = colors => ({
    uHot: tone(colors?.hot, [1, .97, .86]),
    uGold: tone(colors?.gold, [1, .83, .45]),
    uAmber: tone(colors?.amber, [1, .62, .24])
  }),
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola
uniform float uR;      // radio del rayo de las reglas (mundo)
uniform float uK;      // vUV.y a radios del rayo
uniform float uAncho;  // 0..1: se afina al apagarse (el mismo ancho que pega)
uniform float uFade;   // 0 entero, 1 deshecho
uniform float uUp;
uniform float uSeed;
uniform float uBoost;  // golpe: el rayo se aclara un instante
uniform vec4 uColor;

${v}
${o}
${a}

void main() {
  float a = vUV.x / uR;            // a lo largo, en radios del rayo
  float v = vUV.y * uK;            // a lo ancho, en radios del rayo
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float w = max(uAncho, 0.05);
  float fade = clamp(uFade, 0.0, 1.0);

  // turbulencia que corre con el rayo (dominio deformado): la silueta nunca es un tubo liso
  vec2 q = vec2(a * 0.2 - t * 6.0, v * 0.6 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.38 - t * 15.0, v * 1.05 / w + uSeed) + warp * 2.2);

  // tapas blandas: la cola se funde en la boca, el frente es un bulbo algo más largo
  float overHead = max(0.0, a - head);
  float overTail = max(0.0, tail - a);
  float rr = length(vec2(r, overTail * 1.3 + overHead * 0.75));
  float d = rr / w + (turb - 0.5) * 0.5;

  // cuerpo denso hasta el radio de las reglas, con caída suave; núcleo blanco adentro
  float body = 1.0 - smoothstep(0.5, 1.12, d);
  float core = 1.0 - smoothstep(0.0, 0.34, d + (turb - 0.5) * 0.25);
  // al apagarse el rayo se rompe en tramos que se deshacen
  float keep = smoothstep(fade, fade + 0.35, noise(vec2(a * 0.3 - t * 8.0, uSeed)) * 0.9 + 0.1);
  body *= keep;
  core *= keep * (1.0 - 0.6 * fade);

  // dos hebras de energía en hélice: de perfil se ven como ondas que se cruzan y corren adelante
  float ph = a * 0.34 - t * 4.2;
  float fil = 0.0;
  float filOut = 0.0;
  for (int k = 0; k < 2; k++) {
    float ang = ph * 6.2831853 + float(k) * 3.14159265;
    float lat = 1.0 * w * sin(ang);
    float depth = cos(ang);            // > 0: la hebra pasa por delante
    float thick = w * (0.13 + 0.07 * depth);
    float dist = v - lat;
    float ridge = exp(-dist * dist / (thick * thick));
    float grain = 0.55 + 0.9 * noise(vec2(a * 1.2 - t * 22.0, float(k) * 9.0 + uSeed));
    float s = ridge * grain * mix(0.35, 1.0, smoothstep(-0.4, 0.5, depth));
    fil += s;
    filOut += s * step(0.0, depth);
  }
  float span = smoothstep(tail, tail + 2.0, a) * (1.0 - smoothstep(head - 0.5, head + 0.8, a)) * keep;
  fil *= span;
  filOut *= span;

  // vetas que corren hacia adelante, adentro del cuerpo
  float streak = smoothstep(0.6, 0.85, noise(vec2(a * 0.22 - t * 26.0, v * 2.6 / w + uSeed * 1.7))) * body;

  vec3 col = mix(AMBER, GOLD, smoothstep(1.12, 0.8, d));
  col = mix(col, HOT, smoothstep(0.8, 0.4, d));
  col = mix(col, CORE, max(core, streak * 0.45));
  // la hélice se lee sobre el blanco como vetas doradas que se retuercen (adentro del cuerpo)
  col = mix(col, mix(GOLD, AMBER, 0.35), clamp(fil, 0.0, 1.0) * 0.5 * (1.0 - 0.5 * core));
  col = min(col * (1.0 + 0.35 * uBoost), vec3(1.0));

  // resplandor ámbar y dorado, ancho, que llega a cero antes del borde de la tira
  float glow = exp(-max(d - 0.85, 0.0) * 1.25) * (1.0 - smoothstep(${(g*.62).toFixed(2)}, ${(g*.97).toFixed(2)}, rr));
  glow *= mix(0.45, 1.0, turb) * (1.0 - 0.7 * fade) * (0.85 + 0.6 * uBoost);
  glow *= 1.0 - smoothstep(0.5, 3.5, overHead);
  vec3 glowCol = mix(AMBER, GOLD, exp(-max(d - 1.0, 0.0) * 0.9));

  float bodyA = clamp(body * 0.94 + core * 0.06, 0.0, 1.0) * uColor.a;
  vec3 rgb = col * bodyA;
  rgb += glowCol * glow * 0.42 * (1.0 - bodyA);
  rgb += mix(GOLD, HOT, 0.5) * (fil * 0.32 + filOut * 0.22);
  finalColor = vec4(min(rgb, vec3(1.15)), bodyA * 0.86) * vec4(uColor.rgb, 1.0);
}
`,
  b = class extends l {
    constructor(e = Math.random() * 50) {
      super(y, `hyper-beam`, `hyperUniforms`, {
        uTime: c(0),
        uHead: c(1),
        uTail: c(0),
        uR: c(1),
        uK: c(_),
        uAncho: c(1),
        uFade: c(0),
        uUp: c(1),
        uSeed: c(e),
        uBoost: c(0)
      })
    }
    draw(e, t, n, r, i, a, o) {
      let s = n > t && i > 0 && a < 1 && e.radio > 0,
        c = this.armarTira(e, t, n, s, e.radio * _, e.radio * 3.4);
      if (!c) return;
      let l = this.u;
      l.uTime = r, l.uHead = n, l.uTail = t, l.uR = e.radio, l.uAncho = i, l.uFade = a, l.uUp = c.up, l.uBoost = o
    }
  },
  x = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uSpin;    // giro del plasma (rad/s)
uniform float uFlow;    // > 0: los filamentos entran al centro (carga); < 0: salen (explosión)
uniform float uErode;   // 0 entera, 1 deshecha (el ruido se la come desde afuera)
uniform float uBright;  // 0..1
uniform float uRing;    // radio de la onda de choque (0..1), < 0: sin onda
uniform float uRays;    // cuánto pesan los filamentos
uniform vec4 uColor;

${warm}
${o}
${a}

void main() {
  float rho = length(vUV);
  float th = atan(vUV.y, vUV.x);
  float t = uTime;
  // plasma que gira en polares, muestreado sobre el círculo (sin costura en ±π)
  float sw = th + t * uSpin + rho * 2.2;
  float plasma = fbm(vec2(cos(sw), sin(sw)) * 1.7 + vec2(rho * 3.2 - t * 2.0, uSeed));
  // filamentos radiales que entran (o salen) del centro
  float rays = noise(vec2(cos(th), sin(th)) * 5.0 + vec2(uSeed * 1.3, rho * 2.4 + t * uFlow));
  rays = smoothstep(0.55, 0.92, rays) * smoothstep(1.0, 0.25, rho) * smoothstep(0.08, 0.3, rho);

  float e = clamp(uErode, 0.0, 1.0);
  float edge = rho + (plasma - 0.5) * 0.4;
  float ball = 1.0 - smoothstep(0.3, 0.72, edge);
  // erosión desde afuera: quedan jirones de plasma que se apagan
  ball *= smoothstep(e, e + 0.3, plasma * 0.75 + (1.0 - rho) * 0.45);
  float core = exp(-rho * rho * 16.0) * (1.0 - e);
  float corona = exp(-max(rho - 0.35, 0.0) * 5.5) * (1.0 - smoothstep(0.72, 0.98, rho));
  corona *= mix(0.5, 1.0, plasma) * (1.0 - 0.8 * e);
  float ring = uRing < 0.0 ? 0.0 : exp(-pow((rho - uRing) / 0.13, 2.0)) * (1.0 - smoothstep(0.8, 0.98, rho)) * (1.0 - e * 0.6) * mix(0.6, 1.0, plasma);

  vec3 col = mix(GOLD, HOT, smoothstep(0.6, 0.2, edge));
  col = mix(col, CORE, max(core, smoothstep(0.66, 0.9, plasma) * ball * 0.5));
  float a = clamp(ball * 0.9 + core, 0.0, 1.0) * uBright;
  vec3 rgb = col * a;
  rgb += mix(AMBER, GOLD, 1.0 - rho) * corona * 0.6 * uBright * (1.0 - a);
  rgb += mix(GOLD, HOT, 0.6) * (rays * uRays + ring * 0.4) * uBright;
  finalColor = vec4(min(rgb, vec3(1.6)), a * 0.75) * uColor;
}
`,
  S = class extends s {
    positions;
    constructor(e = Math.random() * 50, colors) {
      let t = new Float32Array(8);
      super(new i({
        positions: t,
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: x,
        name: `hyper-orb`,
        grupo: `orbUniforms`,
        uniforms: {
          uTime: c(0),
          uSeed: c(e),
          uSpin: c(0),
          uFlow: c(0),
          uErode: c(0),
          uBright: c(1),
          uRing: c(-1),
          uRays: c(0),
          ...warmUniforms(colors)
        }
      }), this.positions = t
    }
    draw(e) {
      let t = e.radius > .5 && e.bright > 0 && e.erode < 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius,
        r = e.radius * (e.squash ?? 1);
      this.positions.set([e.x - n, e.y - r, e.x + n, e.y - r, e.x + n, e.y + r, e.x - n, e.y + r]), this.geometry.positions = this.positions;
      let i = this.u;
      i.uTime = e.time, i.uSpin = e.spin, i.uFlow = e.flow, i.uErode = e.erode, i.uBright = e.bright, i.uRing = e.ring, i.uRays = e.rays
    }
  },
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uR;       // radio del rayo de las reglas (mundo)
uniform float uLargo;   // largo previsto del rayo (aviso)
uniform float uReach;   // hasta dónde llegó el rayo
uniform float uWarn;    // 0..1: aviso de la carga
uniform float uLight;   // 0..1: luz del rayo encendido
uniform float uHeat;    // 0..1: cuánto arde la huella
uniform float uFade;    // 0..1: cuánto se borró
uniform float uCover;   // 0..1: how much of the ground the warning lane covers (0: only light)
uniform vec4 uColor;

${warm}
${o}
${a}

const vec3 CHAR = vec3(0.13, 0.10, 0.075);

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float lr = abs(v) / uR;
  float nz = fbm(vec2(u, v) * 0.055 + uSeed);

  // aviso: la franja exacta que va a barrer el rayo, blanda, con pulsos que corren hacia afuera
  float lane = 1.0 - smoothstep(0.75, 1.25, lr + (nz - 0.5) * 0.25);
  lane *= smoothstep(-8.0, 6.0, u) * (1.0 - smoothstep(uLargo - 6.0, uLargo + 6.0, u));
  float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 22.0 - u * 0.09), 2.0);
  float warn = lane * uWarn * pulse;

  // luz que el rayo encendido tira sobre el piso: ancha y blanda
  float pool = exp(-lr * lr * 0.45) * smoothstep(-uR, uR * 0.6, u) * (1.0 - smoothstep(uReach, uReach + uR * 2.2, u)) * uLight;

  // huella quemada: más angosta que el rayo, borde comido por ruido, corta en la boca y donde llegó
  float f = 1.0 - lr / 0.9 + (nz - 0.5) * 1.2;
  f = min(f, (uReach - u) / 7.0 + (nz - 0.5) * 0.6);
  f = min(f, u / 6.0 + 0.3);
  // hacia el borde de la grilla, nada (los halos llegan a cero antes del borde del mesh)
  f = mix(f, -1.0, smoothstep(2.0, 2.5, lr));
  float burnt = smoothstep(0.0, 0.45, f);
  float grain = hash(floor(vec2(u, v) * 1.2 + uSeed));
  burnt *= step(uFade * 1.02, grain * 0.9 + 0.1 * clamp(f, 0.0, 1.0));

  // la huella arde de blanco a dorado, a ámbar, y queda hollín
  float temp = uHeat * (0.55 + 0.45 * nz) * smoothstep(0.0, 0.8, f);
  vec3 hot = mix(AMBER * 0.85, mix(GOLD, HOT, smoothstep(0.65, 0.95, temp)), smoothstep(0.25, 0.7, temp));
  float charA = burnt * 0.5 * (1.0 - 0.6 * uHeat);
  vec3 rgb = CHAR * charA + hot * temp * burnt * 1.15;
  rgb += GOLD * pool * 0.4 + HOT * warn * 0.4 + GOLD * warn * 0.15;
  float veil = warn * uCover;
  rgb = mix(rgb, GOLD * warn, uCover);
  finalColor = vec4(rgb, max(charA, veil)) * uColor;
}
`,
  w = {
    largo: 24,
    ancho: 4
  },
  T = class extends s {
    constructor(e = Math.random() * 50, colors) {
      let t = h({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 0, 1, 1, 0, w.largo, w.ancho);
      super(new i({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: C,
        name: `hyper-scorch`,
        grupo: `scorchUniforms`,
        uniforms: {
          uTime: c(0),
          uSeed: c(e),
          uR: c(1),
          uLargo: c(1),
          uReach: c(0),
          uWarn: c(0),
          uLight: c(0),
          uHeat: c(0),
          uFade: c(0),
          uCover: c(colors ? .6 : 0),
          ...warmUniforms(colors)
        }
      })
    }
    draw(e) {
      let t = e.fade < 1 && (e.warn > 0 || e.light > 0 || e.reach > 0);
      if (this.mesh.visible = t, !t) return;
      let n = h(e.boca, e.dir, -e.radio * 1.5, e.largo + e.radio * 2.5, e.radio * 2.5, e.camX, w.largo, w.ancho);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uTime = e.time, r.uR = e.radio, r.uLargo = e.largo, r.uReach = e.reach, r.uWarn = e.warn, r.uLight = e.light, r.uHeat = e.heat, r.uFade = e.fade
    }
  };
export {
  d as a, f as c, T as i, p as l, g as n, m as o, b as r, h as s, S as t, warm, warmUniforms
};
