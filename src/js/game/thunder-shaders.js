import "/js/game/curves.js";
import {
  _ as e,
  n as t,
  u as n
} from "/js/game/textures.js";
import {
  i as r,
  n as i,
  s as a
} from "/js/game/lightning-path.js";
import {
  n as o
} from "/js/game/water-puddle.js";
import {
  n as s,
  r as c
} from "/js/game/shader-mesh.js";
var l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uProgress; // frente del líder (en "arrive")
uniform float uLeader;   // brillo del líder (tenue)
uniform float uStroke;   // brillo de la descarga
uniform float uAfter;    // lo que queda en la retina
uniform float uCore;     // fracción del medio ancho que es núcleo blanco
uniform float uBody;     // fracción del medio ancho que es cuerpo amarillo
uniform vec4 uColor;

// el rayo de Pokémon como luz: núcleo blanco, cuerpo amarillo que se funde en el halo dorado, el ámbar
// solo en la caída del halo (nunca un filo); apenas un toque frío en el halo ancho
const vec3 WHITE = vec3(1.0);
const vec3 HOTWHITE = vec3(1.0, 0.97, 0.82);
const vec3 YELLOW = vec3(1.0, 0.88, 0.29);
const vec3 RIM = vec3(0.96, 0.55, 0.04);
const vec3 GOLD = vec3(1.0, 0.72, 0.12);
const vec3 AFTER = vec3(1.0, 0.78, 0.42);
const vec3 COOL = vec3(0.86, 0.92, 1.0);

// halo gaussiano reescalado para que valga 0 justo en el borde de la tira (d = 1)
float halo(float d, float k) {
  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));
}

float band(float d, float edge, float aa) {
  return 1.0 - smoothstep(edge - aa, edge + aa, d);
}

void main() {
  float d = abs(vUV.x);
  float aa = fwidth(vUV.x) + 1e-4;
  // núcleo con borde suave; cuerpo en gaussiana (≈0,2 en d = uBody) que se funde con el halo: sin bandas
  float core = 1.0 - smoothstep(uCore * 0.6, uCore + aa, d);
  float body = exp(-(d * d) / max(uBody * uBody, 1e-5) * 1.6);
  // solo lo que el frente ya recorrió; la punta recién formada brilla más (el escalón nuevo)
  float behind = uProgress - vUV.y;
  float shown = smoothstep(-0.006, 0.0, behind);
  float tip = exp(-max(behind, 0.0) / 0.05);
  float leader = uLeader * shown * (0.3 + 0.7 * tip);
  float stroke = uStroke * shown;
  float after = uAfter * shown;

  float lit = clamp((leader + stroke * 2.0) / (leader + stroke * 2.0 + after + 1e-4), 0.0, 1.0);
  float wideA = halo(d, 2.4) * stroke * 0.3;
  float g = halo(d, 5.0);
  float glowA = clamp(g * (leader * 0.4 + stroke * 0.7 + after * 0.2), 0.0, 1.0);
  float bodyA = body * clamp(leader * 0.6 + stroke * 1.4 + after * 0.45, 0.0, 1.0);
  float coreA = core * clamp(leader * 0.9 + stroke * 1.6 + after * 0.5, 0.0, 1.0);
  vec3 bodyCol = mix(AFTER, YELLOW, lit);
  vec3 coreCol = mix(AFTER, mix(HOTWHITE, WHITE, clamp(stroke * 2.0, 0.0, 1.0)), lit);
  // el ámbar vive en la caída del halo, no en un borde
  vec3 glowCol = mix(RIM, GOLD, g);

  // capas de afuera hacia adentro, premultiplicadas (el mesh se suma a la escena: es luz)
  vec3 rgb = mix(GOLD, COOL, 0.15) * wideA;
  float a = wideA;
  rgb = glowCol * glowA + rgb * (1.0 - glowA);
  a = glowA + a * (1.0 - glowA);
  rgb = bodyCol * bodyA + rgb * (1.0 - bodyA);
  a = bodyA + a * (1.0 - bodyA);
  rgb = coreCol * coreA + rgb * (1.0 - coreA);
  a = coreA + a * (1.0 - coreA);
  finalColor = vec4(rgb, a) * uColor;
}
`,
  u = class extends s {
    canales;
    positions;
    uvs;
    xs;
    ys;
    hs;
    constructor(t) {
      let n = t.reduce((e, t) => e + a(t.points.length), 0),
        i = t.reduce((e, t) => Math.max(e, t.points.length), 1),
        o = new Float32Array(Math.max(4, n) * 2),
        s = new Float32Array(Math.max(4, n) * 2),
        u = [],
        d = 0;
      for (let e of t) {
        for (let t = 0; t < e.points.length - 1; t++) {
          let n = e.arrive[t] ?? 0,
            r = e.arrive[t + 1] ?? n;
          s.set([1, n, -1, n, 1, r, -1, r], (d + t * 4) * 2)
        }
        r(e.points.length, d, u), d += a(e.points.length)
      }
      super(new e({
        positions: o,
        uvs: s,
        indices: new Uint32Array(u.length > 0 ? u : [0, 0, 0])
      }), {
        fragment: l,
        name: `thunderbolt-channel`,
        grupo: `boltUniforms`,
        uniforms: {
          uProgress: c(0),
          uLeader: c(0),
          uStroke: c(0),
          uAfter: c(0),
          uCore: c(.14),
          uBody: c(.3)
        }
      }), this.canales = t, this.positions = o, this.uvs = s, this.xs = new Float32Array(i), this.ys = new Float32Array(i), this.hs = new Float32Array(i), this.mesh.blendMode = `add`
    }
    draw(e) {
      let t = this.canales.length > 0 && e.leader + e.stroke + e.after > .004 && e.progress > 0;
      if (this.mesh.visible = t, !t) return;
      let n = 0;
      for (let t of this.canales) {
        let r = t.points.length;
        for (let n = 0; n < r; n++) {
          let r = t.points[n];
          r && (this.xs[n] = e.x + r.x * e.height, this.ys[n] = e.y + r.y * e.height, this.hs[n] = e.half * (t.width[n] ?? 1))
        }
        i(this.xs, this.ys, this.hs, r, this.positions, this.uvs, n), n += a(r)
      }
      this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();
      let r = this.u;
      r.uProgress = e.progress, r.uLeader = e.leader, r.uStroke = e.stroke, r.uAfter = e.after, r.uCore = e.core, r.uBody = e.body
    }
  },
  d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;    // medio lado de la grilla (mundo)
uniform float uRadio;   // radio de las reglas (mundo): el anillo del impacto cae justo ahí
uniform float uHeat;    // 0..1: el centro al rojo blanco que se enfría
uniform float uRing;    // 0..1: el anillo de choque
uniform float uRingR;   // radio del anillo (mundo): se abre del centro hasta uRadio y ahí se queda
uniform float uFlash;   // 0..1: la descarga ilumina el piso
uniform float uFade;    // 0..1: se borra grano a grano
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

// hollín neutro (carbón), no marrón ni verdoso sobre la arena (Ivan 2026-10-16)
const vec3 CHAR = vec3(0.10, 0.10, 0.11);
const vec3 DEEP = vec3(0.04, 0.04, 0.045);
const vec3 GLASS = vec3(0.30, 0.34, 0.42);
const vec3 RING = vec3(1.0, 0.93, 0.62);
const vec3 LIGHT = vec3(1.0, 0.84, 0.42);

${n}

${t}

vec3 heatRamp(float t) {
  vec3 c = mix(vec3(0.35, 0.05, 0.02), vec3(1.0, 0.38, 0.06), smoothstep(0.0, 0.4, t));
  c = mix(c, vec3(1.0, 0.85, 0.45), smoothstep(0.35, 0.7, t));
  return mix(c, vec3(1.0, 0.98, 0.92), smoothstep(0.7, 1.0, t));
}

void main() {
  vec2 wp = vUV * uHalf;
  float r = length(wp);
  float ang = atan(wp.y, wp.x);
  float n = fbm(wp * 0.09 + uSeed);

  // hollín: disco de borde comido, todo adentro del radio (lo que se ve no pasa de lo que pega)
  float edge = uRadio * (0.6 + 0.32 * n);
  float f = (edge - r) / 7.0;
  float burnt = cut(0.0, f);
  float rays = noise(vec2(ang * 6.0 + uSeed, r * 0.04 + uSeed));
  vec3 col = mix(CHAR, DEEP, smoothstep(0.0, 1.2, f) * (0.55 + 0.45 * rays));
  // cráter vidrioso en el centro (la arena fundida por el rayo), con un filo de luz fría
  float crater = cut(0.0, (uRadio * 0.2 - r) / 3.0 + (n - 0.5) * 0.7);
  col = mix(col, GLASS, crater * 0.7);

  // se borra grano a grano
  float grain = hash(floor(wp * 1.3 + uSeed));
  burnt *= step(uFade * 1.02, grain * 0.92 + 0.08 * clamp(f, 0.0, 1.0));
  float a = burnt * mix(0.5, 0.75, clamp(f, 0.0, 1.0)) * uAlpha;

  // el centro al rojo blanco que se enfría
  float hot = uHeat * exp(-r * r / (uRadio * uRadio * 0.09));
  vec3 glow = heatRamp(hot) * hot * 1.6 * burnt;
  // la descarga ilumina el piso alrededor (luz que se apaga con la distancia, cero antes del borde)
  float light = uFlash * exp(-r * r / (uRadio * uRadio * 0.55));
  // anillo de choque: se abre hasta el radio de las reglas (nunca más allá) y se apaga ahí
  float ring = uRing * exp(-pow((r - min(uRingR, uRadio)) / 2.2, 2.0));
  vec3 add = glow + LIGHT * light * 0.55 + RING * ring;

  float edgeMask = 1.0 - smoothstep(0.86, 0.97, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4((col * a + add * uAlpha) * edgeMask, max(a, max(ring * 0.9, light * 0.25) * uAlpha) * edgeMask) * uColor;
}
`,
  f = 16,
  p = 1.22,
  m = class extends s {
    constructor(t = Math.random() * 50) {
      let n = o({
        x: 0,
        z: 0
      }, 1, 0, f);
      super(new e({
        positions: n.positions,
        uvs: n.uvs,
        indices: n.indices
      }), {
        fragment: d,
        name: `thunderbolt-scorch`,
        grupo: `scorchUniforms`,
        uniforms: {
          uHalf: c(1),
          uRadio: c(1),
          uHeat: c(0),
          uRing: c(0),
          uRingR: c(1),
          uFlash: c(0),
          uFade: c(0),
          uSeed: c(t),
          uAlpha: c(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.fade < 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * p,
        r = o(e.center, n, e.camX, f);
      this.geometry.positions.set(r.positions), this.geometry.getBuffer(`aPosition`).update();
      let i = this.u;
      i.uHalf = n, i.uRadio = e.radio, i.uHeat = e.heat, i.uRing = e.ring, i.uRingR = e.ringR, i.uFlash = e.flash, i.uFade = e.fade, i.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  m as n, u as t
};
