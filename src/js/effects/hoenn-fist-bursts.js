import { o as e, u as t } from "/js/game/textures.js";
import { i as n, n as r, r as i } from "/js/game/shader-mesh.js";
import { r as a } from "/js/effects/superpower-shapes.js";
import { i as o, n as s, r as c, t as l } from "/js/effects/fist-shared.js";
import { n as u } from "/js/effects/superpower-art.js";
var d = `
  vec2 p = vUV;
  float t = uTime;
  float back = p.x < 0.0 ? 1.0 + uSmear * ${a.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.45);
  q /= mix(0.4, 1.0, uPower);
  vec2 flow = vec2(t * 5.0, 0.0);
  vec2 w = vec2(noise(q * 2.2 + flow + uSeed), noise(q * 2.4 - flow * 0.6 + uSeed + 3.3)) - 0.5;
  float n = noise(q * 3.0 + w * 1.4 + flow) * 0.6 + noise(q * 6.1 - w + flow * 1.6 + 7.0) * 0.4;
  float d = sdMix(q);
  float fade = smoothstep(-0.7, -2.4, q.x) * (1.0 - uFacing * 0.6);
  float erode = (n - 0.5) * (0.07 + fade * 0.8 + uBurst * 1.1 + (1.0 - uPower) * 0.6);
  float dd = d + erode + fade * 0.18 + (1.0 - uPower) * 0.22 + uBurst * 0.35;
  float body = 1.0 - smoothstep(-0.08, 0.06, dd);
  float inner = smoothstep(0.02, -0.3, d);
  vec2 e = vec2(0.015, 0.0);
  vec2 nrm = normalize(vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx)) + 1e-5);
  float luz = dot(nrm, uUp) * smoothstep(-0.35, 0.0, d);
  float rim = smoothstep(-0.16, -0.03, d) * (1.0 - smoothstep(-0.03, 0.03, dd));
  float nud = smoothstep(0.25, 0.75, q.x) * smoothstep(0.08, -0.12, d) * (1.0 - uFacing * 0.5);
  float g = 1.0 + uBurst * 0.5;
  // la cola de atrás crece con el estirón (sin estirón, el puño es compacto: lo que lo acota contra el piso)
  float ex = p.x >= 0.0 ? p.x / (1.7 * g) : -p.x / ((0.9 + 2.3 * clamp(uSmear, 0.0, 1.0)) * g * back);
  float edge = 1.0 - smoothstep(0.7, 0.97, max(ex, abs(p.y) / (1.8 * g)));
`,
  f = e => `${s}
${t}
${e}
${c}
${o}
`,
  p = `
  float h = 0.36 + 0.2 * smoothstep(-0.4, 0.6, q.x) + inner * 0.12 + luz * 0.2 + (n - 0.5) * 0.22 + uHeat * 0.18 - fade * 0.28;
  vec3 col = kiRamp(clamp(h, 0.0, 1.0));
  col = mix(col, vec3(0.86, 0.12, 0.06), nud * rojo * (0.7 + 0.3 * n));
  col = mix(col, vec3(1.0, 0.88, 0.7), clamp(rim * pow(max(0.0, dot(nrm, uUp)), 1.4) * body * 0.5, 0.0, 0.55));
`,
  m = `${f(u)}
void main() {
${d}
  float rojo = 0.25 + 0.55 * uHeat;
${p}
  // la concentración: el centro del puño se blanquea y late cada vez más rápido
  float late = 0.5 + 0.5 * sin(t * (9.0 + 28.0 * uHeat));
  float presion = smoothstep(-0.06, -0.5, d) * uHeat * (0.5 + 0.5 * late) * (1.0 - uBurst);
  col = mix(col, kiRamp(0.93), clamp(presion * 0.7, 0.0, 0.7));
  // hebras rectas de ki que nacen del puño y suben derecho por la pantalla
  vec2 lado = vec2(-uUp.y, uUp.x);
  float s = dot(q, uUp);
  float l = dot(q, lado);
  float columna = smoothstep(0.58, 0.88, noise(vec2(l * 6.5 + uSeed, 0.5))) * (1.0 - smoothstep(0.55, 1.15, abs(l)));
  float tramo = smoothstep(0.32, 0.72, noise(vec2(l * 6.5 + uSeed, s * 2.4 - t * 7.5)));
  float hebra = columna * tramo * smoothstep(-0.35, 0.25, s) * (1.0 - smoothstep(0.7, 1.65, s));
  hebra *= clamp(uHeat * 1.3, 0.0, 1.0) * (1.0 - uBurst) * uPower;
  float halo = (1.0 - smoothstep(0.0, 0.9, max(d, 0.0))) * (0.18 + 0.26 * uHeat) * (0.6 + 0.4 * n) * uPower;
  vec3 hc = kiRamp(0.6 + 0.3 * hebra);
  vec3 c = mix(mix(kiRamp(0.34 + 0.3 * n), hc, clamp(hebra * 1.4, 0.0, 1.0)), col, body);
  float a = max(body * 0.96, max(hebra * 0.85, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  h = class extends l {
    constructor(e = Math.random() * 50) {
      super(m, `focus-fist`, e)
    }
  },
  g = `${f(u)}
void main() {
${d}
  float rojo = 0.3 + 0.6 * uHeat;
${p}
  // la columna que deja la subida: detrás del puño (abajo), angosta y de hebras rectas que corren hacia el puño; el largo
  // crece con uSmear (la vista lo acota a lo que hay entre el puño y el piso: nunca pasa debajo de los pies)
  float tx = -q.x;
  float ancho = 0.5 + 0.22 * smoothstep(0.0, 2.6, tx);
  float colm = (1.0 - smoothstep(ancho * 0.45, ancho, abs(q.y) + (n - 0.5) * 0.22)) * smoothstep(-0.25, 0.45, tx);
  colm *= 1.0 - smoothstep(0.35 + 2.2 * uSmear, (0.6 + 2.8 * uSmear) * back, tx);
  float rayas = smoothstep(0.42, 0.84, noise(vec2(q.y * 8.0 + uSeed, tx * 1.4 + t * 10.0)));
  float estela = colm * (0.3 + 0.7 * rayas) * clamp(uSmear * 1.3, 0.0, 1.0) * (1.0 - uBurst * 0.6);
  vec3 ec = kiRamp(clamp(0.48 + 0.4 * rayas - tx * 0.08, 0.0, 1.0));
  ec = mix(ec, vec3(0.86, 0.12, 0.06), smoothstep(1.6, 3.2, tx) * 0.35);
  float halo = (1.0 - smoothstep(0.0, 0.8, max(d, 0.0))) * 0.22 * (0.6 + 0.4 * n) * uPower;
  vec3 c = mix(mix(kiRamp(0.32 + 0.3 * n), ec, clamp(estela, 0.0, 1.0)), col, body);
  float a = max(body * 0.96, max(estela * 0.88, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  _ = class extends l {
    constructor(e = Math.random() * 50) {
      super(g, `uppercut-fist`, e)
    }
  },
  v = `${f(``)}
void main() {
${d}
  // acero: gris azulado más oscuro que la arena, luz fría arriba y especular blanco
  float l2 = clamp(0.5 + 0.55 * luz + (n - 0.5) * 0.25, 0.0, 1.0);
  vec3 steel = mix(vec3(0.14, 0.18, 0.25), vec3(0.52, 0.6, 0.71), l2);
  float spec = pow(max(0.0, dot(nrm, uUp)), 6.0) * smoothstep(-0.25, -0.02, d);
  steel += vec3(0.7, 0.8, 0.95) * spec * 0.55;
  // el pulido que barre la mano (metal, no plástico)
  float barre = smoothstep(0.86, 1.0, 0.5 + 0.5 * sin(dot(q, vec2(0.8, 0.6)) * 3.2 - t * 6.0)) * inner;
  steel += vec3(0.55, 0.65, 0.82) * barre * 0.35;
  // la punta blanca: los nudillos que pegan
  steel = mix(steel, vec3(0.95, 0.97, 1.0), nud * (0.4 + 0.45 * uHeat));
  // destellos en rombo que titilan sobre el metal
  float rombo = 0.0;
  for (int i = 0; i < 3; i++) {
    vec2 cc = vec2(0.22 - 0.3 * float(i), -0.3 + 0.28 * float(i));
    float tw = 0.5 + 0.5 * sin(t * 9.0 + float(i) * 2.1 + uSeed);
    vec2 r = abs(q - cc);
    rombo = max(rombo, (1.0 - smoothstep(0.0, 0.08 + 0.07 * tw, r.x + r.y * 1.8)) * tw);
  }
  steel = mix(steel, vec3(1.0), rombo * body * 0.85);
  // la cola de meteoro: detrás del puño, se afina; cuerpo acero azulado y núcleo blanco celeste
  float tx = -q.x - 0.3;
  float wc = 0.62 * exp(-max(tx, 0.0) * 0.34) + 0.05;
  float cola = (1.0 - smoothstep(wc * 0.4, wc, abs(q.y) + (n - 0.5) * 0.3 * (0.3 + tx * 0.2))) * smoothstep(-0.5, 0.2, tx);
  cola *= (1.0 - smoothstep(1.2, 3.6 * back, tx)) * clamp(uSmear * 1.4, 0.0, 1.0) * (1.0 - uBurst);
  float nucleo = (1.0 - smoothstep(0.0, wc * 0.38, abs(q.y))) * cola;
  vec3 cc2 = mix(vec3(0.22, 0.31, 0.5), vec3(0.6, 0.76, 1.0), clamp(cola - tx * 0.12, 0.0, 1.0));
  cc2 = mix(cc2, vec3(0.97, 0.99, 1.0), clamp(nucleo * 1.3, 0.0, 1.0));
  float halo = (1.0 - smoothstep(0.0, 0.7, max(d, 0.0))) * 0.16 * uPower * (0.4 + 0.6 * uHeat);
  vec3 c = mix(mix(vec3(0.45, 0.58, 0.85), cc2, clamp(cola, 0.0, 1.0)), steel, body);
  float a = max(body, max(cola * 0.88, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  y = class extends l {
    constructor(e = Math.random() * 50) {
      super(v, `meteor-fist`, e)
    }
  },
  b = `${f(e)}
void main() {
${d}
  // humo de noche: violeta hondo casi negro, brillo púrpura adentro e hilo lila en el borde
  float h2 = clamp(0.22 + 0.32 * n + luz * 0.16 + inner * 0.12 + uHeat * 0.15, 0.0, 1.0);
  vec3 col = mix(vec3(0.05, 0.01, 0.09), vec3(0.26, 0.08, 0.38), h2);
  float hilo = smoothstep(-0.13, -0.02, d) * (1.0 - smoothstep(-0.02, 0.05, dd));
  col = mix(col, vec3(0.74, 0.56, 1.0), clamp(hilo * (0.45 + 0.55 * n), 0.0, 1.0) * 0.75);
  col = mix(col, vec3(0.62, 0.42, 0.95), nud * uHeat * 0.35);
  // la sombra que lo trae: detrás (abajo) el humo se deshilacha en jirones que caen hacia el piso
  float tx = -q.x;
  float jir = fbm(vec2(q.y * 2.4 + uSeed, tx * 1.2 + t * 2.6));
  float humo = smoothstep(0.42, 0.72, jir + 0.36 - abs(q.y) * 0.45 - tx * 0.1) * smoothstep(-0.2, 0.5, tx);
  humo *= (1.0 - smoothstep(0.35 + 2.2 * uSmear, (0.6 + 2.8 * uSmear) * back, tx)) * clamp(uSmear * 1.5, 0.0, 1.0);
  vec3 hc = mix(vec3(0.06, 0.02, 0.11), vec3(0.3, 0.11, 0.46), jir);
  float halo = (1.0 - smoothstep(0.0, 0.8, max(d, 0.0))) * 0.26 * uPower * (0.6 + 0.4 * n);
  vec3 c = mix(mix(vec3(0.36, 0.16, 0.56), hc, clamp(humo, 0.0, 1.0)), col, body);
  float a = max(body * 0.95, max(humo * 0.82, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  x = class extends l {
    constructor(e = Math.random() * 50) {
      super(b, `ghost-fist`, e)
    }
  };

function S(e) {
  let t = e => Math.max(.6 + 2.8 * e, .87 + 2.23 * e) * (1 + e * a);
  if (!(e > t(0))) return 0;
  if (e >= t(1)) return 1;
  let n = 0,
    r = 1;
  for (let i = 0; i < 16; i++) {
    let i = (n + r) / 2;
    t(i) <= e ? n = i : r = i
  }
  return n
}
var C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uDir;
uniform vec4 uColor;
`,
  w = `${C}
${t}
${u}
void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x);
  float fwd = dot(p / max(r, 1e-4), uDir);
  float n = noise(vec2(ang * 3.0 + uSeed, r * 4.0 - uTime * 5.0)) * 0.6 + noise(vec2(ang * 7.0 - uSeed, r * 9.0 + uTime * 3.0)) * 0.4;
  float ek = 1.0 - pow(1.0 - k, 3.0);
  // la bola de ki que revienta
  float rr = 0.2 + 0.5 * ek;
  float ball = (1.0 - smoothstep(rr * 0.5, rr + 0.12, r + (n - 0.5) * 0.3 - fwd * 0.06)) * pow(1.0 - k, 1.1);
  float core = (1.0 - smoothstep(0.0, 0.18 + 0.22 * rr, r + (n - 0.5) * 0.12)) * pow(1.0 - k, 2.2);
  // cuñas de ki rectas hacia adelante del golpe: se afinan hacia la punta
  float rayN = noise(vec2(ang * 8.0 + uSeed, 1.7));
  float largo = (0.35 + 0.7 * (1.0 - pow(1.0 - k, 2.0))) * (0.55 + 0.45 * rayN);
  float cuna = smoothstep(0.5, 0.82, rayN + 0.1 * (1.0 - r / max(largo, 1e-3))) * smoothstep(-0.25, 0.55, fwd);
  cuna *= (1.0 - smoothstep(largo * 0.55, largo, r)) * smoothstep(0.08, 0.22, r) * pow(1.0 - k, 0.8);
  // el frente que se abre: una masa gruesa rota por ruido
  float fr = 0.28 + 0.72 * (1.0 - pow(1.0 - k, 2.0));
  float frente = (1.0 - smoothstep(0.0, mix(0.22, 0.09, k), abs(r - fr - (n - 0.5) * 0.12)));
  frente *= smoothstep(0.3, 0.62, n + 0.12) * pow(1.0 - k, 1.2) * step(0.001, k);
  vec3 col = kiRamp(clamp(0.24 + 0.5 * ball + 0.38 * cuna + 0.5 * core + 0.2 * n, 0.0, 1.0));
  col = mix(col, vec3(0.84, 0.1, 0.05), clamp(frente * 0.7 + cuna * 0.22 + (1.0 - ball) * 0.2, 0.0, 0.75));
  col = mix(col, vec3(1.0, 0.95, 0.88), clamp(core * core, 0.0, 1.0));
  float a = clamp(ball * 0.92 + cuna * 0.85 + frente * 0.75 + core, 0.0, 1.0) * (1.0 - smoothstep(1.0, 1.18, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  T = `${C}
${t}
${u}
void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float up = -p.y;
  float n = noise(p * 3.0 + vec2(uSeed, -uTime * 4.0)) * 0.6 + noise(p * 7.0 - vec2(uSeed, uTime * 6.0)) * 0.4;
  // el géiser de ki: angosto, alto, de hebras rectas que suben
  float alto = 0.4 + 1.7 * (1.0 - pow(1.0 - k, 2.4));
  float ancho = 0.42 - 0.18 * smoothstep(0.0, 1.8, up) + 0.1 * k;
  float rayas = smoothstep(0.38, 0.84, noise(vec2(p.x * 7.0 + uSeed, up * 1.6 - uTime * 11.0)));
  float colm = (1.0 - smoothstep(ancho * 0.45, ancho, abs(p.x) + (n - 0.5) * 0.2)) * smoothstep(-0.3, 0.05, up);
  colm *= (1.0 - smoothstep(alto * 0.65, alto, up)) * pow(1.0 - k, 0.9);
  float bola = (1.0 - smoothstep(0.12, 0.5, length(p) + (n - 0.5) * 0.26)) * pow(1.0 - k, 1.6);
  float core = (1.0 - smoothstep(0.0, 0.22, length(p) + (n - 0.5) * 0.1)) * pow(1.0 - k, 2.4);
  float v = clamp(colm * (0.35 + 0.65 * rayas) + bola, 0.0, 1.0);
  vec3 col = kiRamp(clamp(0.3 + 0.45 * v + 0.15 * rayas - up * 0.1, 0.0, 1.0));
  col = mix(col, vec3(0.84, 0.1, 0.05), clamp(bola * 0.5 * (1.0 - core) + (1.0 - smoothstep(0.0, 0.5, up)) * colm * 0.3, 0.0, 0.7));
  col = mix(col, vec3(1.0, 0.95, 0.88), clamp(core, 0.0, 1.0));
  float a = clamp(v * 0.9 + core, 0.0, 1.0) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  E = `${C}
${t}
void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x);
  float n = noise(vec2(ang * 3.5 + uSeed, r * 4.0 - uTime * 4.0)) * 0.6 + noise(vec2(ang * 8.0 - uSeed, r * 8.0)) * 0.4;
  // núcleo blanco celeste del choque
  float core = (1.0 - smoothstep(0.0, 0.25 + 0.2 * k, r + (n - 0.5) * 0.12)) * pow(1.0 - k, 2.0);
  // el destello en cruz del acero (especular), que se apaga rápido
  float brillo = pow(1.0 - k, 2.6);
  float cruz = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 2.2) + exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 3.0);
  cruz *= brillo;
  // el frente de acero azulado: masa gruesa que se abre, rota por ruido
  float fr = 0.22 + 0.8 * (1.0 - pow(1.0 - k, 2.2));
  float frente = (1.0 - smoothstep(0.0, mix(0.24, 0.1, k), abs(r - fr - (n - 0.5) * 0.14))) * smoothstep(0.28, 0.6, n + 0.1);
  frente *= pow(1.0 - k, 1.1) * step(0.001, k);
  float bola = (1.0 - smoothstep(0.15, 0.55, r + (n - 0.5) * 0.3)) * pow(1.0 - k, 1.4);
  vec3 acero = mix(vec3(0.2, 0.27, 0.4), vec3(0.58, 0.7, 0.88), clamp(bola + n * 0.4, 0.0, 1.0));
  vec3 col = mix(acero, vec3(0.92, 0.97, 1.0), clamp(core + cruz, 0.0, 1.0));
  float a = clamp(bola * 0.85 + frente * 0.8 + core + cruz * 0.9, 0.0, 1.0) * (1.0 - smoothstep(1.0, 1.18, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  D = `${C}
${t}
${e}
void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float r = length(p);
  float fb = fbm(p * 2.2 + vec2(uSeed, -uTime * 0.7));
  float fb2 = fbm(p * 4.5 - vec2(uTime * 0.5, uSeed));
  // la nube de noche que se abre y oscurece; al final se come en manchas
  float rr = 0.25 + 0.65 * (1.0 - pow(1.0 - k, 2.5));
  float nube = (1.0 - smoothstep(rr * 0.4, rr, r + (fb - 0.5) * 0.5)) * pow(1.0 - k, 0.7);
  nube *= smoothstep(k * 0.85, k * 0.85 + 0.22, fb2 + 0.25);
  // el hilo lila de los bordes y el brillo púrpura del centro del golpe
  float hilo = (1.0 - smoothstep(0.0, 0.07, abs(r - rr * 0.82 - (fb - 0.5) * 0.3))) * nube * 0.8;
  float brillo = (1.0 - smoothstep(0.0, 0.3, r + (fb - 0.5) * 0.15)) * pow(1.0 - k, 2.0);
  vec3 col = mix(vec3(0.04, 0.01, 0.07), vec3(0.22, 0.07, 0.34), clamp(fb * 0.9 - r * 0.3, 0.0, 1.0));
  col = mix(col, vec3(0.72, 0.54, 1.0), clamp(hilo + brillo * 0.6, 0.0, 1.0));
  float a = clamp(nube * 0.9 + hilo * 0.5 + brillo * 0.5, 0.0, 1.0) * (1.0 - smoothstep(1.0, 1.15, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  O = {
    izq: 1.22,
    der: 1.22,
    arriba: 1.22,
    abajo: 1.22
  },
  k = {
    izq: .75,
    der: .75,
    arriba: 2.25,
    abajo: .65
  },
  A = class extends r {
    ext;
    constructor(e, t, r, a) {
      super(n({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: e,
        name: t,
        grupo: `reventonHoennUniforms`,
        uniforms: {
          uK: i(0),
          uTime: i(0),
          uSeed: i(a),
          uAlpha: i(1),
          uDir: {
            value: new Float32Array([1, 0]),
            type: `vec2<f32>`
          }
        }
      }), this.ext = r
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = this.ext,
        r = e.radius,
        i = e.squash,
        a = e.x - n.izq * r,
        o = e.x + n.der * r,
        s = e.y - n.arriba * r * i,
        c = e.y + n.abajo * r * i;
      this.geometry.positions = new Float32Array([a, s, o, s, o, c, a, c]), this.geometry.uvs = new Float32Array([-n.izq, -n.arriba, n.der, -n.arriba, n.der, n.abajo, -n.izq, n.abajo]), this.u.uK = e.k, this.u.uTime = e.time, this.u.uAlpha = e.alpha, this.u.uDir.set([e.dirX, e.dirY / Math.max(.2, i)])
    }
  },
  j = class extends A {
    constructor(e = Math.random() * 50) {
      super(w, `focus-burst`, O, e)
    }
  },
  M = class extends A {
    constructor(e = Math.random() * 50) {
      super(T, `uppercut-burst`, k, e)
    }
  },
  N = class extends A {
    constructor(e = Math.random() * 50) {
      super(E, `meteor-burst`, O, e)
    }
  },
  P = class extends A {
    constructor(e = Math.random() * 50) {
      super(D, `ghost-burst`, O, e)
    }
  };
export {
  h as a, _ as c, M as i, S as l, P as n, x as o, N as r, y as s, j as t
};