import {
  Pi as e,
  Ui as t,
  ja as n,
  zi as r
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  _ as i,
  o as a,
  u as o
} from "/js/game/textures.js";
import {
  n as s
} from "/js/game/water-puddle.js";
import {
  n as c,
  r as l
} from "/js/game/shader-mesh.js";
var u = {
    carga: e.corto,
    inicio: 12,
    expansion: .3,
    recupera: .2,
    empuje: 30,
    aturdimiento: .24,
    retroceso: .35,
    contacto: `proyectil`
  },
  d = u.carga + u.expansion + u.recupera;

function f(e, t) {
  if (!(e >= 0) || !(t > 0)) return -1;
  let n = Math.min(1, e / u.expansion),
    r = Math.min(u.inicio, t);
  return r + (t - r) * (1 - (1 - n) * (1 - n))
}

function p(e, t, n) {
  return r(e, t) <= n
}

function m(e, n, i, a, o) {
  if (!(a >= 0) || t(u.contacto, i) === 0) return !1;
  let s = r(e, n);
  return s <= o && s <= a
}

function h(e) {
  return e ? u.retroceso : u.aturdimiento
}
var g = [0, .1, .2],
  _ = .22;

function v(e, t) {
  return g.map((n, r) => {
    let i = e - n,
      a = f(i, t);
    if (a < 0) return {
      frente: -1,
      fuerza: 0
    };
    let o = Math.max(0, i - u.expansion);
    return {
      frente: a,
      fuerza: (r === 0 ? 1 : r === 1 ? .72 : .5) * Math.max(0, 1 - o / _)
    }
  })
}

function y(e, t, r, i, a, o) {
  let s = new Float32Array((a + 1) * 4),
    c = new Float32Array((a + 1) * 4),
    l = o === `frente` ? Math.PI : 0;
  for (let o = 0; o <= a; o++) {
    let u = l + Math.PI * o / a,
      d = n(e.x + Math.cos(u) * t, e.z + Math.sin(u) * t, i),
      f = o * 4;
    s[f] = d.sx, s[f + 1] = d.sy, s[f + 2] = d.sx, s[f + 3] = d.sy - r * d.scale, c[f] = u, c[f + 1] = 0, c[f + 2] = u, c[f + 3] = 1
  }
  return {
    positions: s,
    uvs: c
  }
}

function b(e) {
  let t = new Uint32Array(e * 6);
  for (let n = 0; n < e; n++) {
    let e = n * 2;
    t.set([e, e + 2, e + 3, e, e + 3, e + 1], n * 6)
  }
  return t
}

function x(e, t, n) {
  return e.frente < 0 || e.fuerza <= 0 ? 0 : n * (t === 0 ? 1 : t === 1 ? .75 : .55) * (.55 + .45 * e.fuerza)
}
var S = `
const vec3 INK = vec3(0.016, 0.014, 0.022);
const vec3 SMOKE = vec3(0.105, 0.1, 0.125);
const vec3 COLD = vec3(0.6, 0.65, 0.75);
`,
  C = 40;

function w(e) {
  return e * 1.18 + 14
}
var T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;
uniform float uR;
uniform float uCharge;
uniform vec3 uFronts;
uniform vec3 uForce;
uniform float uStain;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}
${a}
${S}

float ringDensity(float x) {
  // x = distancia al frente (positivo afuera). Cresta angosta y estela que se apaga hacia adentro
  float crest = exp(-x * x / 60.0);
  float wake = x < 0.0 ? exp(x / 22.0) * 0.7 : 0.0;
  return max(crest, wake);
}

void main() {
  vec2 wp = vUV * uGrid;
  float t = uTime;
  float d = length(wp);
  float ang = atan(wp.y, wp.x);
  // distorsión de sombra: el piso se tuerce con las ondas
  vec2 w = vec2(noise(wp * 0.045 + uSeed + t * 0.7), noise(wp * 0.045 - uSeed - t * 0.6)) - 0.5;
  float dw = d + w.x * 9.0;
  // humo que corre hacia afuera, en jirones a lo largo del anillo
  float n = fbm(vec2(ang * 3.2 + uSeed + w.y * 2.0, d * 0.07 - t * 2.4));
  float n2 = fbm(wp * 0.1 + w * 2.2 + vec2(t * 0.6, -t * 0.45));
  float inside = 1.0 - smoothstep(uR - 4.0, uR + 6.0, dw);

  // ---- aviso: charco, ondas que se cierran y el borde del aura que late
  float pool = (1.0 - smoothstep(uR * 0.16, uR * 0.42, dw + (n - 0.5) * 16.0)) * uCharge;
  // ondas anchas de humo que se cierran hacia el lanzador, rotas en manchones (no aros de línea)
  float inward = fract(d / 26.0 + t * 2.4 + (n - 0.5) * 0.35);
  float ripple = exp(-pow((inward - 0.5) * 3.2, 2.0)) * smoothstep(0.45, 0.75, n2) * inside * uCharge * 0.38;
  // el borde del aura late hacia adentro: una franja que se esfuma hacia el centro, sin filo afuera
  float blink = 0.6 + 0.4 * sin(t * 22.0);
  float band = smoothstep(uR - 22.0, uR - 2.0, dw) * (1.0 - smoothstep(uR - 2.0, uR + 5.0, dw));
  float edge = band * smoothstep(0.3, 0.7, n + 0.1) * uCharge * 0.42 * blink;

  // ---- los tres anillos
  float dens = 0.0;
  float rim = 0.0;
  for (int i = 0; i < 3; i++) {
    float f = uFronts[i];
    float s = uForce[i];
    if (f < 0.0 || s <= 0.0) continue;
    float x = dw - f;
    float broken = smoothstep(0.2, 0.62, n + 0.18 - float(i) * 0.06);
    float ring = ringDensity(x) * mix(0.55, 1.0, broken) * (0.6 + 0.55 * n2);
    dens = max(dens, ring * s);
    // gris frío apenas delante de la cresta, en hilos
    rim = max(rim, exp(-(x - 4.5) * (x - 4.5) / 5.0) * smoothstep(0.58, 0.82, n2) * s);
  }
  dens *= inside;
  rim *= inside * 0.55;

  // ---- lo que queda: la arena manchada de sombra que se apaga
  float stain = (1.0 - smoothstep(uR * 0.45, uR * 1.02, dw + (n - 0.5) * 18.0)) * uStain * (0.22 + 0.16 * n2);

  float a0 = max(max(pool * 0.86, dens * 0.92), max(stain, max(ripple, edge)));
  vec3 col = mix(INK, SMOKE, smoothstep(0.3, 0.85, n2) * 0.8);
  col = mix(col, COLD, rim * (1.0 - a0 * 0.5));
  float alpha = clamp(a0 + rim * 0.35, 0.0, 1.0);
  vec2 e = abs(vUV);
  alpha *= (1.0 - smoothstep(0.86, 1.0, max(e.x, e.y))) * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  E = class extends c {
    constructor(e = Math.random() * 50) {
      let t = s({
        x: 0,
        z: 0
      }, 1, 0, C);
      super(new i({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: T,
        name: `dark-pulse-floor`,
        grupo: `pulseFloorUniforms`,
        uniforms: {
          uGrid: l(1),
          uR: l(1),
          uCharge: l(0),
          uFronts: {
            value: new Float32Array([-1, -1, -1]),
            type: `vec3<f32>`
          },
          uForce: {
            value: new Float32Array(3),
            type: `vec3<f32>`
          },
          uStain: l(0),
          uTime: l(0),
          uSeed: l(e),
          uAlpha: l(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && (e.charge > .002 || e.stain > .002 || e.force.some(e => e > .002));
      if (this.mesh.visible = t, !t) return;
      let n = w(e.radio);
      this.geometry.positions = s(e.origen, n, e.camX, C).positions;
      let r = this.u;
      r.uGrid = n, r.uR = e.radio, r.uCharge = e.charge, r.uFronts = new Float32Array(e.fronts), r.uForce = new Float32Array(e.force), r.uStain = e.stain, r.uTime = e.time, r.uAlpha = e.alpha
    }
  },
  D = 40,
  O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uStrength;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}
${a}
${S}

void main() {
  float a = vUV.x;
  float v = vUV.y;
  float t = uTime;
  // humo que sube y se arremolina a lo largo del anillo
  vec2 q = vec2(a * 5.0, v * 1.8 - t * 2.6);
  vec2 w = vec2(noise(q * 1.3 + uSeed), noise(q * 1.5 - uSeed + 3.0)) - 0.5;
  float n = fbm(q * 1.6 + w * 1.5);
  // lenguas de humo: cada una con su altura (columnas que suben a destiempo), nunca un borde recto
  float column = fbm(vec2(a * 7.0 + uSeed + w.x * 0.8, t * 0.9));
  float h = 0.28 + 0.55 * smoothstep(0.25, 0.8, column);
  float tongue = 1.0 - smoothstep(h * 0.5, h, v + (n - 0.5) * 0.35);
  float wisps = smoothstep(0.42, 0.72, fbm(vec2(a * 16.0 + uSeed - w.y, v * 3.2 - t * 4.0)) + (1.0 - v) * 0.35);
  // al pie es una franja densa de humo negro (la cresta del anillo) que nace del piso sin filo
  float foot = (1.0 - smoothstep(0.1, 0.32, v + (n - 0.5) * 0.12)) * smoothstep(0.0, 0.16, v);
  float dens = max(tongue * wisps * smoothstep(0.0, 0.12, v), foot * (0.7 + 0.3 * n));
  // nada llega al borde de arriba de la malla: las puntas se esfuman antes
  dens *= 1.0 - smoothstep(0.78, 0.97, v);
  // de canto (a los costados del anillo) una lámina de humo se vería como una raya: ahí se apaga
  float side = smoothstep(0.05, 0.45, abs(sin(a)));
  vec3 col = mix(INK, SMOKE, smoothstep(0.35, 0.85, n) * 0.8);
  // gris frío apenas en las puntas que suben
  float rim = smoothstep(0.62, 0.86, n) * smoothstep(0.35, 0.7, v) * tongue * 0.35;
  col = mix(col, COLD, rim);
  float alpha = clamp(dens * 0.95, 0.0, 1.0) * side * uStrength * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  k = class extends c {
    constructor(e) {
      let t = y({
        x: 0,
        z: 0
      }, 1, 1, 0, D, `fondo`);
      super(new i({
        positions: t.positions,
        uvs: t.uvs,
        indices: b(D)
      }), {
        fragment: O,
        name: `dark-pulse-wall`,
        grupo: `pulseWallUniforms`,
        uniforms: {
          uStrength: l(0),
          uTime: l(0),
          uSeed: l(e),
          uAlpha: l(1)
        }
      })
    }
    draw(e, t) {
      let n = e.strength > .002 && e.altura > .5 && e.radio > 0;
      if (this.mesh.visible = n, !n) return;
      let r = y(e.centro, e.radio, e.altura, e.camX, D, t);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs, this.u.uStrength = e.strength, this.u.uTime = e.time
    }
  },
  A = class {
    backHalf;
    frontHalf;
    constructor(e = Math.random() * 50) {
      this.backHalf = new k(e), this.frontHalf = new k(e)
    }
    get back() {
      return this.backHalf.mesh
    }
    get front() {
      return this.frontHalf.mesh
    }
    draw(e) {
      this.backHalf.draw(e, `fondo`), this.frontHalf.draw(e, `frente`)
    }
    hide() {
      this.backHalf.hide(), this.frontHalf.hide()
    }
    destroy() {
      this.backHalf.destroy(), this.frontHalf.destroy()
    }
  },
  j = 1.9,
  M = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uPower;
uniform float uBurst;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}
${a}
${S}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float r = length(p);
  float ang = atan(p.y, p.x);
  // al soltar revienta: se agranda y se vacía de adentro hacia afuera
  float grow = mix(0.5, 1.0, uPower) * (1.0 + uBurst * 0.75);
  float rr = r / grow;
  // humo que se arremolina hacia el centro mientras junta (los "malos pensamientos")
  float swirl = ang + t * 1.8 + rr * 2.4;
  vec2 w = vec2(noise(vec2(swirl * 1.3, rr * 2.0 + t * 3.0) + uSeed), noise(vec2(swirl * 1.1 + 4.0, rr * 2.4 - t * 2.0) - uSeed)) - 0.5;
  float n = fbm(vec2(swirl * 1.6, rr * 3.2 + t * 4.5) + w * 1.4);
  float n2 = fbm(vec2(ang * 3.0 - t * 2.2 + rr * 2.0, rr * 4.5 + t * 5.0) + uSeed);
  // ondas de distorsión que laten dentro de la esfera
  float beat = 0.88 + 0.12 * sin(rr * 16.0 - t * 15.0);
  float ball = 1.0 - smoothstep(0.55, 1.0, rr + (n - 0.5) * 0.55);
  // al reventar el centro queda vacío: un aro grueso de humo que se abre
  float hollow = mix(1.0, smoothstep(0.15 + uBurst * 0.5, 0.55 + uBurst * 0.45, rr), uBurst);
  float body = ball * beat * hollow;
  // hilachas que se cierran desde afuera mientras junta
  float wisp = smoothstep(0.62, 0.82, n2) * smoothstep(0.45, 0.8, rr) * (1.0 - smoothstep(1.0, 1.6, rr)) * (1.0 - uBurst);
  float haze = (1.0 - smoothstep(0.6, 1.5, rr)) * 0.3 * (0.6 + 0.4 * n);
  // un filo gris frío arriba, apenas (la "luz" que no tiene)
  float rim = exp(-pow((rr - 0.84) / 0.09, 2.0)) * smoothstep(0.55, 0.8, n2) * max(0.0, -p.y / max(r, 1e-3)) * 0.55;
  vec3 col = mix(INK, SMOKE, smoothstep(0.35, 0.85, n) * 0.75);
  col = mix(col, vec3(0.0), (1.0 - smoothstep(0.0, 0.4, rr)) * (1.0 - uBurst) * 0.8);
  col = mix(col, COLD, clamp(rim, 0.0, 0.6) * (1.0 - uBurst));
  float a = max(body * 0.95, max(wisp * 0.7, haze)) * uPower;
  a = max(a, rim * 0.4 * uPower);
  a *= (1.0 - smoothstep(${(j*.82).toFixed(3)}, ${(j*.98).toFixed(3)}, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  N = class extends c {
    constructor(e = Math.random() * 50) {
      let t = j;
      super(new i({
        positions: new Float32Array([-1.9, -1.9, t, -1.9, t, t, -1.9, t]),
        uvs: new Float32Array([-1.9, -1.9, t, -1.9, t, t, -1.9, t]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: M,
        name: `dark-pulse-core`,
        grupo: `pulseCoreUniforms`,
        uniforms: {
          uPower: l(0),
          uBurst: l(0),
          uTime: l(0),
          uSeed: l(e),
          uAlpha: l(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.power > .002 && e.radius > 0;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius), this.u.uPower = e.power, this.u.uBurst = e.burst, this.u.uTime = e.time, this.u.uAlpha = e.alpha)
    }
  };
export {
  _ as a, u as c, h as d, p as f, g as i, d as l, E as n, x as o, f as p, A as r, v as s, N as t, m as u
};
