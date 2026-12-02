import {
  o as e,
  u as t
} from "/js/game/textures.js";
import {
  c as n,
  n as r,
  t as i
} from "/js/effects/chop-mesh-shared.js";
var a = {
    pad: 10
  },
  o = {
    deep: 6951434,
    red: 13119514,
    orange: 16739358,
    amber: 16756034,
    hot: 16767120,
    core: 16774364,
    dust: 13217929,
    dustDark: 9073752,
    stone: 12101260
  },
  s = {
    deep: [.34, .05, .02],
    red: [.8, .17, .06],
    orange: [1, .43, .1],
    amber: [1, .68, .26],
    core: [1, .96, .86],
    halo: [1, .34, .07]
  },
  c = e => `vec3(${e.map(e=>e.toFixed(3)).join(`, `)})`,
  l = e => `const vec3 DEEP = ${c(e.deep)};
const vec3 RED = ${c(e.red)};
const vec3 ORANGE = ${c(e.orange)};
const vec3 AMBER = ${c(e.amber)};
const vec3 CORE = ${c(e.core)};
const vec3 HALO = ${c(e.halo)};`,
  u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;      // del hombro a la punta de los dedos
uniform float uH;      // altura del hombro sobre el piso (el piso es v = -uH)
uniform float uL;      // largo de la mano (muñeca a punta)
uniform float uW;      // medio ancho de la mano
uniform float uPhi;    // ángulo actual de la mano (desde adelante hacia arriba)
uniform float uFrom;   // ángulo donde arrancó el tajo (la mano levantada)
uniform float uHand;   // 0..1: cuánto se ve la mano
uniform float uHeat;   // 0..1: cuánto arde (junta ki en la carga)
uniform float uTrail;  // 0..1: el arco que deja al bajar
uniform float uFlare;  // 0..1: destello del impacto
uniform vec2 uTip;     // punto de impacto (local)
uniform vec4 uBounds;  // uMin, uMax, vMin, vMax del quad
uniform float uPad;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

PALETA

${t}

${e}

vec3 kiRamp(float h) {
  vec3 c = mix(DEEP, RED, smoothstep(0.0, 0.28, h));
  c = mix(c, ORANGE, smoothstep(0.28, 0.55, h));
  c = mix(c, AMBER, smoothstep(0.55, 0.8, h));
  return mix(c, CORE, smoothstep(0.86, 1.05, h));
}

float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main() {
  vec2 q = vUV;
  float t = uTime;
  float r = length(q);
  float th = atan(q.y, q.x);

  // ---- la mano, en su marco: hx a lo largo del brazo (desde el hombro), hy de costado (>0 atrás) ----
  vec2 er = vec2(cos(uPhi), sin(uPhi));
  vec2 et = vec2(-er.y, er.x);
  float hx = dot(q, er);
  float hy = dot(q, et);
  float wrist = uR - uL;
  float taper = mix(0.7, 1.0, smoothstep(wrist, wrist + uL * 0.5, hx));
  float dPalm = sdBox(vec2(hx - (uR - uL * 0.5), hy / taper), vec2(uL * 0.5, uW), uW * 0.85);
  float dThumb = sdCapsule(vec2(hx, hy), vec2(wrist + uL * 0.12, uW * 0.55), vec2(wrist + uL * 0.5, uW * 1.05), uW * 0.38);
  float d = smin(dPalm, dThumb, uW * 0.35);
  // la punta de los dedos apenas festoneada (cuatro dedos juntos), así se lee mano y no paleta
  d += uW * 0.14 * (0.5 + 0.5 * cos(hy / uW * 6.6)) * smoothstep(uR - uL * 0.16, uR, hx);

  // el ki corre hacia la punta de los dedos: un campo que tuerce a otro, dos capas
  vec2 fp = vec2(hx * 0.09 - t * 2.6, hy * 0.14 + uSeed);
  vec2 warp = vec2(fbm(fp), fbm(fp * 1.4 + 4.1));
  float n1 = fbm(vec2(hx * 0.15 - t * 5.0, hy * 0.2 + (warp.x - 0.5) * 2.4 + uSeed));
  float n2 = fbm(vec2(hx * 0.37 - t * 9.0 + 3.0, hy * 0.42 + (warp.y - 0.5) * 2.0));
  float n = n1 * 0.62 + n2 * 0.38;
  // medido en medio ancho: la mano llena casi todo su ancho y solo el último tramo se deshace
  float dn = -d / (uW * 0.5) + (n - 0.5) * 0.75;
  // lenguas de ki que se despegan del lado de atrás y de la punta (el movimiento las tira para atrás)
  float back = smoothstep(-uW * 0.4, uW * 1.8, hy) * smoothstep(wrist - uW, wrist + uL * 0.3, hx);
  float tongue = fbm(vec2(hx * 0.21 - t * 4.0 + uSeed, hy * 0.11 - t * 6.5));
  dn = max(dn, (tongue - 0.52) * 2.3 * back - max(0.0, d) / (uW * 1.6));
  float handM = smoothstep(0.0, 0.6, dn) * uHand;
  float core = smoothstep(0.8, 2.0, dn);
  // dedos: surcos de energía más oscura a lo largo; nudillos: una franja más clara
  float fingers = smoothstep(uR - uL * 0.52, uR - uL * 0.4, hx);
  float grooves = 0.0;
  for (int i = 0; i < 3; i++) {
    float k = (float(i) - 1.0) * 0.52 * uW - 0.06 * uW;
    grooves = max(grooves, 1.0 - smoothstep(0.0, uW * 0.13, abs(hy - k)));
  }
  grooves *= fingers;
  float knuckle = exp(-pow((hx - (uR - uL * 0.47)) / (uW * 0.35), 2.0));
  // el canto que pega arde casi blanco
  float lead = exp(-pow((hy + uW * 0.8) / (uW * 0.36), 2.0)) * smoothstep(-0.2, 0.5, dn) * smoothstep(wrist, wrist + uL * 0.4, hx);
  // el cuerpo de la mano es ámbar anaranjado; solo el borde que se deshace baja al rojo
  float heatH = clamp(0.3 + min(dn, 2.0) * 0.15 + core * 0.12 + lead * 0.85 + knuckle * 0.12 - grooves * 0.16 + uHeat * 0.14 - smoothstep(0.35, 0.0, dn) * 0.25, 0.0, 1.15);

  // el brazo: una corriente más tenue del hombro a la muñeca
  float dArm = sdCapsule(vec2(hx, hy), vec2(uW * 0.4, 0.0), vec2(wrist + uW * 0.3, 0.0), uW * 0.5);
  float an = fbm(vec2(hx * 0.2 - t * 4.0, hy * 0.3 + uSeed + 9.0));
  float armD = -dArm / (uW * 0.5) + (an - 0.5) * 1.3;
  float armM = smoothstep(0.0, 0.9, armD) * 0.7 * uHand * (1.0 - handM);

  // ---- el arco que deja al bajar: entre la mano y donde arrancó ----
  float span = max(uFrom - uPhi, 1e-3);
  float sa = (th - uPhi) / span;
  float band = (r - (uR - uL * 0.36)) / (uL * 0.58);
  float inArc = smoothstep(-0.03, 0.05, sa) * (1.0 - smoothstep(0.7, 1.0, sa));
  float fade = pow(clamp(1.0 - sa, 0.0, 1.0), 1.5);
  float streak = fbm(vec2(r * 0.3 + uSeed, (th - uPhi) * 3.0 - t * 3.0));
  float arcD = 1.0 - band * band * 1.3 + (streak - 0.5) * 1.4;
  float rim = exp(-pow((r - uR + 1.2) / 2.4, 2.0)) * pow(fade, 0.7);
  float trailM = smoothstep(0.0, 0.7, arcD) * inArc * fade * uTrail * (1.0 - handM);
  float rimM = rim * inArc * uTrail * (1.0 - handM);

  // ---- el destello del impacto: flor, tajo en la dirección del golpe, abanico a ras del piso ----
  vec2 tp = q - uTip;
  float fr = length(tp) / uR;
  float blob = exp(-fr * fr * 9.0);
  vec2 ed = normalize(uTip + vec2(1e-4));
  float along = dot(tp, ed);
  float across = dot(tp, vec2(-ed.y, ed.x));
  float slash = exp(-abs(across) / (uR * 0.03 + 0.6)) * exp(-abs(along) / (uR * 0.5));
  float ground = exp(-pow((q.y + uH) / (uR * 0.06 + 0.6), 2.0)) * exp(-pow(tp.x / (uR * 0.85), 2.0));
  float fn = noise(vec2(th * 5.0 + uSeed, t * 3.0));
  float flare = uFlare * (blob * 1.1 + slash * 0.95 + ground * 0.75) * (0.8 + 0.4 * fn);

  // resplandor alrededor de la mano
  float halo = (1.0 - handM) * exp(-max(0.0, d) / (uW * 0.7)) * (0.3 + 0.45 * uHeat) * uHand;

  // todo se apaga antes del borde del quad (nunca se ve el rectángulo)
  float edge = min(min(q.x - uBounds.x, uBounds.y - q.x), min(q.y - uBounds.z, uBounds.w - q.y));
  float frame = smoothstep(0.0, uPad, edge);

  vec3 handC = kiRamp(heatH);
  vec3 armC = kiRamp(0.3 + armD * 0.12);
  vec3 trailC = kiRamp(0.4 + fade * 0.55 + (streak - 0.5) * 0.3);
  vec3 flareC = mix(AMBER, CORE, clamp(blob * 1.4 + slash * 0.5, 0.0, 1.0));
  vec3 rgb = handC * handM + armC * armM + trailC * trailM + CORE * rimM * 0.55 + HALO * halo * 0.8 + flareC * flare;
  // la energía casi suma; el núcleo tapa un poco para que se lea sobre la arena clara
  float cover = handM * mix(0.95, 0.75, smoothstep(0.75, 1.0, heatH)) + armM * 0.5 + trailM * 0.38 + rimM * 0.2 + halo * 0.25 + flare * 0.22;
  float a = uAlpha * frame;
  finalColor = vec4(rgb * a, clamp(cover, 0.0, 1.0) * a) * uColor;
}
`,
  d = class extends i {
    constructor(e = Math.random() * 50, t = s) {
      super({
        fragment: u.replace(`PALETA`, l(t)),
        name: `ki-chop`,
        uniforms: r(e, a.pad, {
          uHand: {
            value: 0,
            type: `f32`
          },
          uHeat: {
            value: 0,
            type: `f32`
          },
          uTrail: {
            value: 0,
            type: `f32`
          },
          uFlare: {
            value: 0,
            type: `f32`
          }
        })
      })
    }
    bounds(e, t) {
      return n(e, t, a.pad)
    }
    draw(e) {
      let t = e.alpha > .002 && (e.hand > .002 || e.trail > .002 || e.flare > .002);
      if (this.mesh.visible = t, !t) return;
      this.writeFrame(e);
      let n = this.u;
      n.uHand = e.hand, n.uHeat = e.heat, n.uTrail = e.trail, n.uFlare = e.flare
    }
  };
export {
  d as n, o as t
};
