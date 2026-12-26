import {
  o as e,
  u as t
} from "/js/game/textures.js";
import {
  r as n
} from "/js/effects/flame-stream.js";
import {
  n as r,
  r as i
} from "/js/effects/superpower-shapes.js";
import {
  i as a,
  n as o,
  r as s,
  t as c
} from "/js/effects/fist-shared.js";
var l = e => e.toFixed(3),
  u = `
${s}
${e}
${a}
float groovesSide(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float y = (KY[i] + KY[i + 1]) * 0.5;
    g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.y - y))) * smoothstep(0.08, 0.2, p.x) * (1.0 - smoothstep(0.62, 0.7, p.x)));
  }
  g = max(g, 1.0 - smoothstep(0.0, 0.045, abs(sdCapsule(p, TA, TB, TR))));
  g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.x + 0.56))) * (1.0 - smoothstep(0.3, 0.45, abs(p.y))));
  return g;
}
float knucklesSide(vec2 p) {
  float k = 0.0;
  for (int i = 0; i < 4; i++) k = max(k, 1.0 - smoothstep(0.0, KR * 1.15, length(p - vec2(KX, KY[i]))));
  return k;
}
float groovesFront(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float x = -0.28 + 0.28 * float(i);
    g = max(g, (1.0 - smoothstep(0.0, 0.045, abs(p.x - x))) * smoothstep(-0.12, -0.04, p.y) * (1.0 - smoothstep(0.1, 0.18, p.y)) * 0.8);
  }
  g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.y + 0.16))) * (1.0 - smoothstep(0.45, 0.58, abs(p.x))) * 0.6);
  g = max(g, 1.0 - smoothstep(0.0, 0.04, abs(sdCapsule(p, vec2(-0.5, 0.36), vec2(0.2, 0.4), 0.15))));
  return g;
}
float knucklesFront(vec2 p) {
  float k = 0.0;
  for (int i = 0; i < 4; i++) k = max(k, 1.0 - smoothstep(0.0, 0.24, length(p - vec2(-0.42 + 0.28 * float(i), -0.36))));
  return k;
}
float groovesMix(vec2 q) {
  // una sola vista por vez (sumar las dos hace una grilla)
  return groovesSide(vec2(q.x, q.y * uMirror)) * (1.0 - uFacing) * (1.0 - uFacing) + groovesFront(toScreen(q)) * uFacing * uFacing;
}
float knucklesMix(vec2 q) {
  return mix(knucklesSide(vec2(q.x, q.y * uMirror)), knucklesFront(toScreen(q)), uFacing);
}
`,
  d = r,
  f = `
vec2 fistSpace(vec2 p, out float back) {
  back = p.x < 0.0 ? 1.0 + uSmear * ${i.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.45);
  // nace chico y difuso y se condensa
  return q / mix(0.4, 1.0, uPower);
}
/** 1 adentro del quad, 0 antes de su borde (todo lo que se dibuja llega a cero antes del filo). */
float quadEdge(vec2 p, float back) {
  float g = 1.0 + uBurst * 0.5;
  float ex = p.x >= 0.0 ? p.x / (${l(d.front)} * g) : -p.x / (${l(d.back)} * g * back);
  return 1.0 - smoothstep(0.7, 0.97, max(ex, abs(p.y) / (${l(d.side)} * g)));
}
`,
  p = `${o}
${t}
${n}
${u}
${f}

const vec3 HALO = vec3(1.00, 0.42, 0.08);

void main() {
  vec2 p = vUV;
  float t = uTime;
  float back;
  vec2 q = fistSpace(p, back);
  // outside the drawing nothing is worked out
  float edge = quadEdge(p, back);
  if (edge * uAlpha <= 0.0) { finalColor = vec4(0.0); return; }
  vec2 up = uUp;
  vec2 side = vec2(-up.y, up.x);
  // el fuego sube (aire caliente) y, en la zancada, se va hacia atrás del golpe
  vec2 drift = -up * t * 2.6 + vec2(t * (0.9 + uSmear * 4.0), 0.0);
  vec2 w = vec2(noise(q * 2.0 + drift + uSeed), noise(q * 2.2 + drift * 1.1 + uSeed + 4.1)) - 0.5;
  float n = fbm(q * 2.6 + w * 1.6 + drift * 1.3);
  float n2 = fbm(q * 5.6 - w + drift * 2.1 + 9.0);

  // lenguas: arriba de la mano el contorno se mide más abajo (tirado por el ruido), así el fuego
  // se estira hacia arriba en lenguas que se desprenden; atrás, en la zancada, se estira la estela
  float hUp = dot(q, up);
  float tongue = hUp <= -0.3 ? 0.0 : fbm(vec2(dot(q, side) * 1.7 + uSeed, hUp * 1.0 - t * 6.5 + w.x * 1.2));
  float lift = max(0.0, hUp + 0.3) * smoothstep(0.32, 0.78, tongue) * (1.0 + uHeat * 0.5) * (1.0 - uBurst * 0.5);
  float trail = max(0.0, -q.x - 0.2) * smoothstep(0.35, 0.75, n) * uSmear * 0.7;
  vec2 qs = q - up * lift * 0.7 + vec2(trail, 0.0);
  float d0 = sdMix(q);
  float d = lift + trail > 0.0 ? sdMix(qs) : d0;

  // lo de atrás (antebrazo) se pierde en el fuego
  float fade = smoothstep(-0.7, -2.6, q.x) * (1.0 - uFacing * 0.6);
  float erode = (n - 0.5) * (0.2 + fade * 0.7 + uBurst * 1.3 + (1.0 - uPower) * 0.6) + (n2 - 0.5) * 0.1;
  float dd = d + erode + fade * 0.16 + (1.0 - uPower) * 0.22 + uBurst * 0.4 + lift * 0.25;
  float body = 1.0 - smoothstep(-0.09, 0.07, dd);

  // halo de calor alrededor (aditivo): llega a cero antes del borde del quad
  float halo = (1.0 - smoothstep(0.0, 0.85, dd)) * (0.3 + uHeat * 0.25) * (0.55 + 0.45 * n);
  if (body <= 0.0) { finalColor = vec4(HALO * halo * edge * uAlpha, 0.0) * uColor; return; }

  // temperatura: caliente por dentro y en los nudillos (empujan el golpe), las lenguas se enfrían
  float inner = smoothstep(0.05, -0.38, d0);
  float knuck = knucklesMix(q) * (1.0 - fade);
  float h = 0.26 + inner * 0.55 + knuck * 0.25 + 0.1 * smoothstep(-0.4, 0.6, q.x) + (n - 0.5) * 0.7 + uHeat * 0.28
          - fade * 0.32 - lift * 0.5 - groovesMix(q) * body * 0.3 * (1.0 - fade) + uBurst * 0.3;
  vec3 col = fireRamp(clamp(h, 0.0, 1.0));
  // filo de luz arriba: el borde de la mano que mira al cielo
  float rim = smoothstep(-0.16, -0.03, d0) * (1.0 - smoothstep(-0.03, 0.03, dd));
  float lit = 0.0;
  if (rim * (1.0 - fade) > 0.0) {
    vec2 e = vec2(0.015, 0.0);
    vec2 nrm = normalize(vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx)) + 1e-5);
    lit = rim * pow(max(0.0, dot(nrm, up)), 1.4) * body * (1.0 - fade);
  }
  col = mix(col, vec3(1.0, 0.95, 0.78), clamp(lit * 0.55, 0.0, 0.6));

  // lo frío (puntas de las lenguas, borde) se vuelve transparente en vez de rojo oscuro
  float a = body * edge * uAlpha * smoothstep(0.06, 0.3, h);
  // lo caliente suma luz: el cuerpo de la mano se lee sólido, lo más blanco casi aditivo
  float cover = mix(0.92, 0.55, smoothstep(0.6, 0.95, h));
  finalColor = vec4(col * a + HALO * halo * (1.0 - body) * edge * uAlpha, a * cover) * uColor;
}
`,
  m = `${o}
${t}
${u}
${f}

const vec3 CORE = vec3(1.00, 1.00, 0.96);
const vec3 BODY = vec3(1.00, 0.84, 0.10);
const vec3 RIM = vec3(0.92, 0.47, 0.02);
const vec3 HALO = vec3(1.00, 0.80, 0.22);

/**
 * Arcos: bordes de celdas de Voronoi, que son tramos RECTOS que se quiebran y se bifurcan en las
 * esquinas (zigzag con ramas, nunca curvas: LINEAMIENTOS-FX regla 9); se apaga un borde de cada tanto
 * para que se lean como rayos sueltos y no como una malla.
 */
float arcs(vec2 p, float sharp) {
  vec2 ip = floor(p);
  vec2 fp = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  vec2 r1 = vec2(0.0);
  vec2 r2 = vec2(0.0);
  vec2 c1 = vec2(0.0);
  vec2 c2 = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + hash2(ip + g) - fp;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1; r2 = r1; c2 = c1;
        d1 = d; r1 = r; c1 = ip + g;
      } else if (d < d2) {
        d2 = d; r2 = r; c2 = ip + g;
      }
    }
  }
  // distancia a la mediatriz entre los dos puntos más cercanos: el borde recto de la celda
  float e = dot(0.5 * (r1 + r2), normalize(r2 - r1 + 1e-5));
  float on = step(0.42, hash(c1 + c2 * 1.7));
  return on * exp(-pow(e * sharp * 0.45, 2.0));
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float back;
  vec2 q = fistSpace(p, back);
  // outside the drawing nothing is worked out
  float edge = quadEdge(p, back);
  if (edge * uAlpha <= 0.0) { finalColor = vec4(0.0); return; }
  // la luz eléctrica salta: el reloj de los arcos avanza a saltos y el borde tiembla de a ratos
  float tick = floor(t * 22.0);
  float flick = 0.82 + 0.18 * hash(vec2(tick, uSeed));
  vec2 jit = (hash2(vec2(tick, uSeed + 3.0)) - 0.5) * 0.03;
  vec2 drift = vec2(t * (1.0 + uSmear * 5.0), 0.0);
  vec2 w = vec2(noise(q * 2.4 + drift + uSeed), noise(q * 2.6 - drift + uSeed + 4.1)) - 0.5;
  float n = fbm(q * 3.2 + w * 1.4 + drift * 1.5 + tick * 0.13);

  float d = sdMix(q + jit);
  float fade = smoothstep(-0.7, -2.6, q.x) * (1.0 - uFacing * 0.6);
  float trail = max(0.0, -q.x - 0.2) * uSmear * 0.35;
  float erode = (n - 0.5) * (0.12 + fade * 0.7 + uBurst * 1.3 + (1.0 - uPower) * 0.6);
  float dd = d + erode + fade * 0.16 + (1.0 - uPower) * 0.22 + uBurst * 0.4 - trail * smoothstep(0.4, 0.7, n);
  float body = 1.0 - smoothstep(-0.07, 0.06, dd);

  // arcos que salen un poco afuera y se apagan con la distancia, y el halo
  float outer = (1.0 - smoothstep(0.0, 0.55 + uHeat * 0.35, dd)) * (1.0 - body);
  float arcOut = outer > 0.0 ? arcs(q * 1.8 + vec2(tick * 0.43, tick * 0.29) + 7.0, 40.0) * outer * (0.3 + 0.3 * uHeat) : 0.0;
  float halo = (1.0 - smoothstep(0.0, 0.8, dd)) * (0.18 + uHeat * 0.15) * flick;
  vec3 glow = HALO * halo * (1.0 - body) + mix(BODY, CORE, 0.5) * arcOut;
  if (body <= 0.0) { finalColor = vec4(glow * edge * uAlpha, 0.0) * uColor; return; }

  // plasma: blanco por dentro y en los nudillos, amarillo, filo ámbar
  float inner = smoothstep(0.03, -0.34, d);
  float knuck = knucklesMix(q) * (1.0 - fade);
  float h = 0.16 + inner * 0.34 + knuck * 0.3 + (n - 0.5) * 0.45 + uHeat * 0.14 - fade * 0.3 - groovesMix(q) * body * 0.4 * (1.0 - fade) + uBurst * 0.3;
  vec3 col = mix(RIM, BODY, smoothstep(0.1, 0.38, h));
  col = mix(col, CORE, smoothstep(0.8, 1.0, h) * 0.9);
  // filo ámbar marcado: separa la mano de la arena (sin línea: una franja que se funde hacia adentro)
  col = mix(col, RIM, smoothstep(-0.2, -0.03, d) * 0.85 * (1.0 - fade));

  // arcos que se arrastran por la superficie (dos capas que saltan a distinto ritmo)
  vec2 a1p = q * 2.6 + vec2(tick * 0.71, -tick * 0.37) + w * 0.8;
  vec2 a2p = q * 4.3 + vec2(-tick * 0.53, tick * 0.91) + uSeed;
  float arcIn = max(arcs(a1p, 22.0), arcs(a2p, 28.0) * 0.8) * body;
  col = mix(col, CORE, clamp(arcIn * 0.6, 0.0, 1.0));
  // filo de luz arriba
  float rim = smoothstep(-0.14, -0.03, d) * (1.0 - smoothstep(-0.03, 0.03, dd));
  if (rim > 0.0) {
    vec2 e = vec2(0.015, 0.0);
    vec2 nrm = normalize(vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx)) + 1e-5);
    col = mix(col, CORE, clamp(rim * pow(max(0.0, dot(nrm, uUp)), 1.4) * body * 0.6, 0.0, 0.6));
  }

  float a = body * edge * uAlpha * mix(1.0, flick, 0.5);
  // el plasma es luz: tapa poco; los arcos de afuera suman sin tapar
  finalColor = vec4(col * a + glow * edge * uAlpha, a * 0.92) * uColor;
}
`,
  h = class extends c {
    constructor(e, t = Math.random() * 50) {
      super(e === `fire` ? p : m, `element-fist-${e}`, t)
    }
  };
export {
  h as t
};
