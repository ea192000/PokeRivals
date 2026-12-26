import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Lo as n,
  ja as r
} from "/js/rules/regions.js";
import {
  l as i,
  n as a,
  vt as o
} from "/js/game/curves.js";
import {
  _ as s,
  d as c,
  f as l,
  g as u,
  t as d,
  u as f
} from "/js/game/textures.js";
import {
  n as p
} from "/js/engine/canvas-renderer.js";
import {
  d as m
} from "/js/game/index.js";
import {
  t as h
} from "/js/game/water-puddle.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  s as b,
  t as x
} from "/js/effects/wave-indicator.js";
import {
  n as S,
  t as C
} from "/js/effects/water-jet-shared.js";
import {
  r as w
} from "/js/effects/waterfall-shared.js";
var T = [{
    a: -1,
    y: 0
  }, {
    a: -.9,
    y: .16
  }, {
    a: -.8,
    y: .4
  }, {
    a: -.68,
    y: .66
  }, {
    a: -.56,
    y: .84
  }, {
    a: -.44,
    y: .92
  }, {
    a: -.33,
    y: .88
  }, {
    a: -.25,
    y: .78
  }, {
    a: -.19,
    y: .66
  }, {
    a: -.15,
    y: .56
  }, {
    a: -.12,
    y: .46
  }, {
    a: -.09,
    y: .32
  }, {
    a: -.07,
    y: .18
  }, {
    a: -.05,
    y: .06
  }, {
    a: -.025,
    y: 0
  }, {
    a: 0,
    y: 0
  }],
  E = [{
    a: -1,
    y: 0
  }, {
    a: -.88,
    y: .2
  }, {
    a: -.74,
    y: .48
  }, {
    a: -.6,
    y: .74
  }, {
    a: -.45,
    y: .92
  }, {
    a: -.3,
    y: 1
  }, {
    a: -.15,
    y: .98
  }, {
    a: -.04,
    y: .88
  }, {
    a: 0,
    y: .72
  }, {
    a: -.06,
    y: .62
  }, {
    a: -.15,
    y: .56
  }, {
    a: -.2,
    y: .36
  }, {
    a: -.19,
    y: .14
  }, {
    a: -.14,
    y: 0
  }, {
    a: -.06,
    y: 0
  }, {
    a: 0,
    y: 0
  }],
  D = E.length - 1,
  O = {
    cresta: 5 / D,
    labio: 8 / D,
    cara: 10 / D,
    pie: 13 / D
  },
  k = {
    a: -.45,
    y: .36
  };

function A(e, t, n, r, i) {
  let a = i * i,
    o = a * i;
  return .5 * (2 * t + (-e + n) * i + (2 * e - 5 * t + 4 * n - r) * a + (-e + 3 * t - 3 * n + r) * o)
}

function j(e, t) {
  let n = Math.min(1, Math.max(0, t)),
    r = Math.min(1, Math.max(0, e)) * D,
    i = Math.min(D - 1, Math.floor(r)),
    a = r - i,
    o = e => {
      let t = Math.min(D, Math.max(0, e)),
        r = T[t],
        i = E[t];
      return {
        a: r.a + (i.a - r.a) * n,
        y: r.y + (i.y - r.y) * n
      }
    },
    s = o(i - 1),
    c = o(i),
    l = o(i + 1),
    u = o(i + 2);
  return {
    a: Math.min(0, Math.max(-1, A(s.a, c.a, l.a, u.a, a))),
    y: Math.max(0, A(s.y, c.y, l.y, u.y, a))
  }
}

function M(e, t, n) {
  return 1 - .08 * Math.min(1, Math.abs(e)) ** 6 * (.5 + .5 * Math.sin(t * 11 + n * 9 + Math.sign(e) * 1.7))
}

function N(e, t, n) {
  let i = e.front + n.a * e.grosor,
    a = t * e.mitad * M(t, n.y, e.time),
    o = e.origin.x + e.dir.x * i - e.dir.z * a,
    s = e.origin.z + e.dir.z * i + e.dir.x * a,
    c = r(o, s, e.camX);
  return {
    x: c.sx,
    y: c.sy - n.y * e.alto * b(t, e.time) * c.scale,
    scale: c.scale,
    z: s
  }
}

function P(e, t, n) {
  return N(e, t, j(n, e.curl))
}

function F(e, t = 18, n = 30) {
  let r = (t + 1) * (n + 1),
    i = n + 2,
    a = I(r + i * 2),
    o = [];
  for (let t = 0; t <= n; t++) o.push(j(t / n, e.curl));
  let s = R(a, e, o, t, n);
  for (let [t, c] of [
      [0, -1],
      [1, 1]
    ]) s.push(...z(a, e, o, r + t * i, c, n));
  s.sort((e, t) => t.depth - e.depth);
  let c = new Uint32Array(s.length * 3);
  return s.forEach((e, t) => c.set(e.i, t * 3)), {
    positions: a.positions,
    uvs: a.uvs,
    indices: c,
    zNear: a.zNear
  }
}

function I(e) {
  return {
    positions: new Float32Array(e * 2),
    uvs: new Float32Array(e * 2),
    zs: new Float32Array(e),
    zNear: 1 / 0
  }
}

function L(e, t, n, r, i) {
  e.positions[t * 2] = n.x, e.positions[t * 2 + 1] = n.y, e.uvs[t * 2] = r, e.uvs[t * 2 + 1] = i, e.zs[t] = n.z, e.zNear = Math.min(e.zNear, n.z)
}

function R(e, t, n, r, i) {
  let a = r + 1,
    o = e.zs;
  for (let o = 0; o <= i; o++) {
    let s = n[o];
    for (let n = 0; n <= r; n++) {
      let c = n / r;
      L(e, o * a + n, N(t, c * 2 - 1, s), c, o / i)
    }
  }
  let s = [];
  for (let e = 0; e < i; e++)
    for (let t = 0; t < r; t++) {
      let n = e * a + t,
        r = ((o[n] ?? 0) + (o[n + 1] ?? 0) + (o[n + a] ?? 0) + (o[n + a + 1] ?? 0)) / 4;
      s.push({
        i: [n, n + 1, n + a + 1],
        depth: r
      }, {
        i: [n, n + a + 1, n + a],
        depth: r
      })
    }
  return s
}

function z(e, t, n, r, i, a) {
  L(e, r, N(t, i, k), -2 + k.a, k.y);
  for (let o = 0; o <= a; o++) {
    let a = n[o];
    L(e, r + 1 + o, N(t, i, a), -2 + a.a, a.y)
  }
  let o = 1 / 0;
  for (let t = r; t <= r + a + 1; t++) o = Math.min(o, e.zs[t] ?? 1 / 0);
  let s = [];
  for (let e = 0; e <= a; e++) {
    let t = r + 1 + e,
      n = e < a ? t + 1 : r + 1;
    s.push({
      i: [r, t, n],
      depth: o - .5
    })
  }
  return s
}
var B = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform vec2 uSize;   // ancho del frente y alto de la cresta, en píxeles
uniform float uCurl;  // 0 loma, 1 rulo
uniform float uFoam;  // espuma extra al romper
uniform float uAlpha;
uniform vec4 uColor;

// misma paleta y luz que la columna de Cascada
const vec3 DEEP  = vec3(0.05, 0.25, 0.52);
const vec3 WATER = vec3(0.20, 0.56, 0.90);
const vec3 FOAM  = vec3(0.90, 0.96, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);
const vec3 LIGHT = vec3(-0.55, 0.45, 0.70);
const vec3 HILITE = vec3(0.55, 0.75, 0.95);
const float CELL = 11.0;
const float S_CREST = ${O.cresta.toFixed(4)};
const float S_LIP = ${O.labio.toFixed(4)};
const float S_FACE = ${O.cara.toFixed(4)};
const float S_FOOT = ${O.pie.toFixed(4)};
const float TAPA = ${(-2).toFixed(1)};

${f}

// relieve del agua: cuatro capas a distintas velocidades (paralaje), estiradas a lo largo del perfil
float heightAt(float u, float Y, float t) {
  return noise(vec2(u * 9.0, (Y - t * 2.4) * 0.8)) * 0.45
       + noise(vec2(u * 18.0 + 3.1, (Y - t * 3.8) * 0.6)) * 0.3
       + noise(vec2(u * 36.0 + 7.7, (Y - t * 5.4) * 1.0)) * 0.17
       + noise(vec2(u * 70.0 + 1.9, (Y - t * 6.6) * 1.8)) * 0.08;
}

// destellos en estrella que viajan con el agua (como en la columna)
float sparkles(vec2 px, float t, float band) {
  vec2 cell = floor(px / CELL);
  float s = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c);
      if (h.x > 0.02 + 0.2 * band) continue;
      vec2 p = (c + 0.2 + 0.6 * hash2(c + 17.0)) * CELL;
      vec2 d = px - p;
      float tw = pow(max(0.0, sin(t * 8.0 + h.y * 40.0)), 10.0);
      float core = exp(-dot(d, d) / 0.7);
      float arms = exp(-d.x * d.x * 3.0) * exp(-d.y * d.y * 0.12) + exp(-d.y * d.y * 3.0) * exp(-d.x * d.x * 0.12);
      s += tw * (core + 0.6 * arms);
    }
  }
  return s;
}

vec4 shade(vec3 col, float a) {
  a *= uAlpha;
  return vec4(min(col, vec3(1.0)) * a, a) * uColor;
}

// las tapas: el cuerpo de agua visto de costado (a en -1..0, h = alto 0..1)
vec4 cap(float a, float h, float t) {
  float H = heightAt(a * 0.6 + 0.3, h * 2.4, t);
  vec3 col = mix(DEEP * 0.85, WATER, 0.12 + 0.7 * h);
  col = mix(col, FOAM * 0.85, smoothstep(0.52, 0.68, H) * 0.5);
  float foamN = noise(vec2(a * 14.0, h * 18.0 - t * 4.0)) * 0.6 + noise(vec2(a * 31.0 + 2.0, h * 37.0 - t * 6.0)) * 0.4;
  float top = smoothstep(0.74, 0.9, h + (foamN - 0.5) * 0.18);
  float lip = uCurl * smoothstep(-0.16, -0.02, a) * smoothstep(0.5, 0.64, h);
  float skirt = 1.0 - smoothstep(0.0, 0.1 + 0.08 * foamN, h);
  float foam = max(max(top, lip), skirt * smoothstep(0.25, 0.55, foamN + 0.15));
  foam = max(foam, uFoam * smoothstep(0.4, 0.7, foamN));
  col = mix(col, FOAM, foam * 0.92);
  return shade(col, 1.0);
}

void main() {
  float t = uTime;
  if (vUV.x < TAPA + 0.5) {
    finalColor = cap(vUV.x - TAPA, vUV.y, t);
    return;
  }
  float u = vUV.x;
  float s = vUV.y;

  // partes del perfil (con el rulo a medio armar las bandas se suavizan)
  float back = 1.0 - smoothstep(S_CREST - 0.04, S_CREST + 0.04, s);
  float crest = smoothstep(S_CREST - 0.2, S_CREST - 0.03, s) * (1.0 - smoothstep(S_LIP + 0.03, S_LIP + 0.09, s));
  float under = smoothstep(S_LIP, S_LIP + 0.04, s) * (1.0 - smoothstep(S_FACE, S_FACE + 0.05, s)) * uCurl;
  float face = smoothstep(S_FACE - 0.04, S_FACE + 0.02, s) * (1.0 - smoothstep(S_FOOT - 0.01, S_FOOT + 0.02, s));
  float skirt = smoothstep(S_FOOT - 0.01, S_FOOT + 0.02, s);
  float faceK = clamp((S_FOOT - s) / (S_FOOT - S_FACE), 0.0, 1.0); // 0 en el pie, 1 arriba de la cara

  // el agua sube: por el lomo hacia la cresta y por la cara del pie al labio
  float Y = s < S_LIP ? s * 3.2 : (2.0 - s) * 3.2;
  float H = heightAt(u, Y, t);
  float dHu = (heightAt(u + 0.004, Y, t) - H) / 0.004;
  float dHY = (heightAt(u, Y + 0.03, t) - H) / 0.03;
  float x = clamp(u * 2.0 - 1.0, -0.98, 0.98);
  // normal aproximada por partes: el lomo mira arriba y atrás, la cara adelante
  float ny = mix(mix(0.85, 1.0, crest), -0.35, face);
  vec3 n = normalize(vec3(x * 0.35 - dHu * 0.03, ny + dHY * 0.3, 0.75));

  vec3 L = normalize(LIGHT);
  float diff = max(0.0, dot(n, L));
  float spec = pow(max(0.0, dot(n, normalize(L + vec3(0.0, 0.0, 1.0)))), 70.0);
  float fres = pow(1.0 - max(0.0, n.z), 3.0);

  float aer = smoothstep(0.5, 0.66, H) * (0.35 + 0.65 * crest);
  vec3 col = mix(DEEP, WATER, 0.15 + 0.85 * diff);
  // el lomo, más hondo abajo: el volumen se lee del pie hacia la cresta
  col *= 0.62 + 0.38 * smoothstep(0.0, S_CREST, s);
  // la cara empinada: oscura y honda abajo, se aclara hacia el labio (el agua se afina arriba)
  vec3 faceCol = mix(DEEP * 0.75, mix(WATER, SKY, 0.25), 0.08 + 0.62 * faceK * faceK);
  float streak = face > 0.0 ? noise(vec2(u * 70.0, (s + t * 0.9) * 7.0)) : 0.0;
  faceCol += HILITE * smoothstep(0.72, 0.95, streak) * 0.22;
  col = mix(col, faceCol, face);
  // debajo del labio, el bolsillo en sombra
  col *= 1.0 - 0.55 * under;
  col = mix(col, FOAM * (0.6 + 0.4 * diff), aer * 0.9 * (1.0 - face));
  col += SKY * fres * 0.3 * (1.0 - face);
  col += vec3(spec * 1.1) * (1.0 - under) * (1.0 - 0.6 * face);
  vec2 px = vec2(u * uSize.x, Y * uSize.y);
  if (under < 1.0) col += vec3(clamp(sparkles(px, t, back + 0.4 * face), 0.0, 1.0)) * (1.0 - under);

  // cresta y labio doblado en espuma blanca, con borde irregular que corre
  float foamN = noise(vec2(u * 16.0, s * 22.0 - t * 4.0)) * 0.6 + noise(vec2(u * 34.0 + 5.0, s * 40.0 - t * 6.0)) * 0.4;
  float crestFoam = smoothstep(0.2, 0.5, crest * (0.8 + 0.2 * uCurl) + (foamN - 0.5) * 0.5);
  crestFoam = max(crestFoam, uCurl * smoothstep(S_LIP - 0.08, S_LIP - 0.01, s) * (1.0 - smoothstep(S_LIP + 0.03, S_LIP + 0.08, s)));
  // agua blanca: el pie de la cara se bate, el pie de atrás también, y la falda en el piso es espuma
  // (only the foot of each side has it)
  float churnN = s > 0.07 && s < S_FOOT - 0.12 ? 0.0 : noise(vec2(u * 12.0, (s - t * 1.5) * 9.0)) * 0.6 + noise(vec2(u * 28.0 + 4.0, (s + t * 2.0) * 15.0)) * 0.4;
  float footFoam = smoothstep(S_FOOT - 0.12, S_FOOT, s) * smoothstep(0.22, 0.52, churnN);
  float backFoot = (1.0 - smoothstep(0.0, 0.07, s)) * smoothstep(0.3, 0.6, churnN);
  // las puntas del frente se deshacen en espuma
  float ends = abs(x) < 0.72 ? 0.0 : smoothstep(0.78, 0.97, abs(x) + (noise(vec2(s * 7.0 - t * 2.0, u * 4.0)) - 0.5) * 0.12);
  float foam = max(max(crestFoam, footFoam), max(backFoot, ends * 0.8));
  foam = max(foam, skirt);
  foam = max(foam, uFoam * smoothstep(0.35, 0.65, foamN));
  col = mix(col, FOAM * (0.7 + 0.3 * diff) + vec3(spec * 0.5), foam * 0.92);

  // opaca: solo el pie de atrás entra suave, la falda es espuma rota que se abre hacia el frente
  // y el borde mismo de las puntas (las tapas cierran el volumen)
  float rag = 1.0 - (s - S_FOOT) / (1.0 - S_FOOT);
  float skirtA = smoothstep(0.35, 0.6, churnN * 0.8 + 0.45 * rag);
  float a = smoothstep(0.0, 0.03, s) * mix(1.0, skirtA, skirt) * (1.0 - smoothstep(0.985, 1.0, abs(u * 2.0 - 1.0)));
  finalColor = shade(col, a);
}
`,
  V = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(fragment = B) {
      let n = F({
        origin: {
          x: 0,
          z: 0
        },
        dir: {
          x: 1,
          z: 0
        },
        front: 1,
        grosor: 1,
        mitad: 1,
        alto: 1,
        curl: 0,
        camX: 0,
        time: 0
      });
      this.geometry = new s({
        positions: n.positions,
        uvs: n.uvs,
        indices: n.indices
      }), this.shader = e.from({
        gl: {
          vertex: c,
          fragment,
          name: `surf-wave`
        },
        resources: {
          surfUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uCurl: {
              value: 0,
              type: `f32`
            },
            uFoam: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.surfUniforms.uniforms, this.mesh = new u({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n) {
      if (!(e.alto > 0) || !(t > 0)) return this.mesh.visible = !1, null;
      let r = F(e);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs, this.geometry.indices = r.indices;
      let i = P(e, 0, 0).scale,
        a = this.uniforms;
      return a.uTime = e.time, a.uSize[0] = e.mitad * 2 * i, a.uSize[1] = e.alto * i, a.uCurl = e.curl, a.uFoam = n, a.uAlpha = t, this.mesh.visible = !0, r.zNear
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  H = {
    foam: 15399167,
    mist: 13231871,
    spray: 16777215,
    sheet: 8374527,
    flash: 14677247,
    call: 10475775
  },
  // How the wave looks: the shader of the wave, the colors of the particles, the colors of the puddle it leaves
  // ({ TINT, SKY, FOAM, WET }, null: water) and alGolpear(ctx, caster, target), called each time the wave hits
  LOOK = {
    shader: B,
    palette: H,
    puddle: null
  },
  U = {
    lip: 90,
    spindrift: 26,
    foot: 40,
    frontMist: 10,
    rise: 70,
    jet: 6,
    endSpray: 110,
    endMist: 14,
    endJet: 6
  },
  W = class {
    ctx;
    regla;
    wave;
    jetsGfx = new p;
    jets = [];
    puddles = [];
    acc = {
      lip: 0,
      spindrift: 0,
      foot: 0,
      frontMist: 0,
      rise: 0,
      jet: 0,
      endSpray: 0,
      endMist: 0,
      endJet: 0
    };
    host;
    time = 0;
    quitarOyente;
    constructor(e, t, look = LOOK) {
      this.ctx = e, this.regla = t, this.look = look, this.H = look.palette, this.wave = new V(look.shader), this.host = t.caster.container.parent ?? e.fx.world, this.host.addChild(this.wave.mesh), e.fx.world.addChild(this.jetsGfx), this.quitarOyente = o(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` && e.a ? (this.onGolpe(e.a), this.look.alGolpear?.(this.ctx, this.regla.caster, e.a, this.regla.move)) : e.nombre === `bajada` && e.en ? this.onBajada(e.en) : e.nombre === `rompe` ? this.onRompe() : e.nombre === `charco-camino` && e.en ? this.leavePuddle(e.en, this.mitad * g.charcoCamino, g.espumaCamino) : e.nombre === `charco-rompe` && e.en && this.leavePuddle(e.en, this.mitad * g.charcoRompe, 1))
      })
    }
    get caster() {
      return this.regla.caster
    }
    get origin() {
      return this.regla.origin
    }
    get dir() {
      return this.regla.dir
    }
    get front() {
      return this.regla.front
    }
    get mitad() {
      return this.regla.mitad
    }
    get riding() {
      return this.regla.riding
    }
    update(e) {
      if (this.regla.fase === `fin` && this.puddles.length === 0) return !0;
      switch (this.time += e, this.jetsGfx.clear(), this.regla.movio && this.caster.reproject(), this.regla.fase) {
        case `rise`: {
          let t = i(this.regla.t, 0, y.carga),
            n = this.frame(this.regla.alto, 0);
          this.drawWave(n, Math.min(1, t * 3), 0), this.emitRise(e, n);
          break
        }
        case `roll`: {
          let t = this.frame(this.regla.alto, this.regla.curl);
          this.drawWave(t, 1, 0), this.emitRoll(e, t, 1), this.emitEnds(e, t, 1);
          break
        }
        case `crash`: {
          let t = i(this.regla.t, 0, y.rompe),
            n = this.frame(this.regla.alto, 1);
          this.drawWave(n, 1 - a(t), .4 + .6 * t), this.emitRoll(e, n, 1 - t), this.emitEnds(e, n, 1 - t);
          break
        }
        case `linger`:
        case `fin`: {
          this.wave.hide();
          let e = this.puddles[this.puddles.length - 1];
          if (!e || this.time - e.born >= m) return !0;
          break
        }
      }
      return this.drawPuddles(), this.drawJets(), !1
    }
    destroy() {
      this.quitarOyente(), this.wave.destroy(), this.jetsGfx.destroy();
      for (let e of this.puddles) e.flood.destroy()
    }
    frame(e, t) {
      return {
        origin: this.origin,
        dir: this.dir,
        front: this.front,
        grosor: y.grosor,
        mitad: this.mitad,
        alto: e,
        curl: t,
        camX: this.ctx.fx.camX,
        time: this.time
      }
    }
    onGolpe(e) {
      this.ctx.fx.shake(6, .22), this.splashOn(e)
    }
    drawWave(e, t, n) {
      let r = this.wave.draw(e, t, n);
      r !== null && this.host !== this.ctx.fx.world && (this.wave.mesh.zIndex = this.riding ? Math.min(-r, -this.caster.z - .01) : -r)
    }
    onBajada(e) {
      let t = r(e.x, e.z, this.ctx.fx.camX),
        n = t.scale;
      this.ctx.fx.particles.burst(18, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          r = (110 + Math.random() * 160) * n;
        return this.dropSpec(t.sx + (Math.random() - .5) * 24 * n, t.sy - 2 * n, Math.cos(e) * r, Math.sin(e) * r, n, 1)
      }), this.ctx.fx.smoke.burst(6, () => ({
        texture: d().puff,
        x: t.sx + (Math.random() - .5) * 30 * n,
        y: t.sy - 3 * n,
        vx: (Math.random() - .5) * 70 * n,
        vy: -(10 + Math.random() * 20) * n,
        drag: .8,
        life: .8 + Math.random() * .4,
        scaleFrom: .3 * n,
        scaleTo: .8 * n,
        alphaFrom: .38,
        alphaTo: 0,
        tint: this.H.mist,
        rotation: Math.random() * 6.28
      })), this.ctx.fx.shake(3, .12)
    }
    splashOn(e) {
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = this.screenForward(this.front);
      this.ctx.fx.particles.burst(16, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          i = (120 + Math.random() * 200) * n;
        return this.dropSpec(t.x + (Math.random() - .5) * 20 * n, t.y, Math.cos(e) * i + r.x * 80 * n, Math.sin(e) * i, n, 1.1)
      })
    }
    screenOutward(e, t) {
      let n = P(e, t * .8, .4),
        r = P(e, t, .4),
        i = Math.hypot(r.x - n.x, r.y - n.y);
      return i > 4 ? {
        x: (r.x - n.x) / i,
        y: (r.y - n.y) / i
      } : {
        x: t,
        y: 0
      }
    }
    emitEnds(e, t, n) {
      let r = this.screenForward(t.front);
      for (let i of [-1, 1]) {
        let a = this.screenOutward(t, i);
        for (this.acc.endSpray += e * U.endSpray * n; this.acc.endSpray >= 1;) --this.acc.endSpray, this.ctx.fx.particles.spawn(this.plumeDrop(t, i, a, r, 1.15));
        for (this.acc.endMist += e * U.endMist * n; this.acc.endMist >= 1;) {
          --this.acc.endMist, this.ctx.fx.smoke.spawn(this.plumeMist(t, i, a));
          let e = P(t, i, Math.random() * O.labio);
          this.ctx.fx.particles.spawn({
            ...this.frontMistSpec(e, r),
            vx: a.x * (60 + Math.random() * 60) * e.scale,
            alphaFrom: .32
          })
        }
        for (this.acc.endJet += e * U.endJet * n; this.acc.endJet >= 1;) {
          --this.acc.endJet;
          let e = P(t, i, O.cara + Math.random() * (O.pie - O.cara));
          this.spawnJet(e, {
            x: a.x * 1.4 + r.x * .3,
            y: a.y
          }, 1.2)
        }
      }
    }
    plumeDrop(e, t, n, r, i) {
      let a = P(e, t * (.9 + Math.random() * .1), Math.random() * O.pie),
        o = a.scale,
        s = (90 + Math.random() * 200) * o,
        c = (150 + Math.random() * 260) * o;
      return this.dropSpec(a.x, a.y, n.x * s + r.x * 50 * o, n.y * s - c, o, i)
    }
    plumeMist(e, t, n) {
      let r = P(e, t, Math.random() * O.pie),
        i = r.scale;
      return {
        texture: d().puff,
        x: r.x,
        y: r.y,
        vx: n.x * (40 + Math.random() * 60) * i,
        vy: -(25 + Math.random() * 35) * i,
        drag: .7,
        life: .9 + Math.random() * .6,
        scaleFrom: .35 * i,
        scaleTo: 1.1 * i,
        alphaFrom: .4,
        alphaTo: 0,
        tint: this.H.mist,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * .8,
        stretch: 1.3
      }
    }
    screenForward(e) {
      let t = r(this.origin.x + this.dir.x * e, this.origin.z + this.dir.z * e, this.ctx.fx.camX),
        n = r(this.origin.x + this.dir.x * (e + 10), this.origin.z + this.dir.z * (e + 10), this.ctx.fx.camX),
        i = Math.hypot(n.sx - t.sx, n.sy - t.sy) || 1;
      return {
        x: (n.sx - t.sx) / i,
        y: (n.sy - t.sy) / i
      }
    }
    emitRise(e, t) {
      let n = d();
      for (this.acc.rise += e * U.rise; this.acc.rise >= 1;) {
        --this.acc.rise;
        let e = P(t, Math.random() * 2 - 1, Math.random()),
          r = e.scale;
        Math.random() < .6 ? this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: e.x,
          y: e.y,
          vy: -(200 + Math.random() * 180) * r,
          drag: .5,
          life: .45,
          scaleFrom: .11 * r,
          scaleTo: .04 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: this.H.call,
          blend: `add`
        }) : this.ctx.fx.particles.spawn(this.dropSpec(e.x, e.y, (Math.random() - .5) * 120 * r, -(140 + Math.random() * 160) * r, r, .9))
      }
    }
    emitRoll(e, t, n) {
      let r = this.screenForward(t.front),
        i = d();
      for (this.acc.lip += e * U.lip * n; this.acc.lip >= 1;) {
        --this.acc.lip;
        let e = P(t, (Math.random() * 2 - 1) * .92, O.labio - Math.random() * .12),
          n = e.scale,
          i = (60 + Math.random() * 140) * n;
        this.ctx.fx.particles.spawn(this.dropSpec(e.x, e.y, r.x * i, r.y * i - (60 + Math.random() * 150) * n, n, 1))
      }
      for (this.acc.spindrift += e * U.spindrift * n; this.acc.spindrift >= 1;) {
        --this.acc.spindrift;
        let e = P(t, (Math.random() * 2 - 1) * .9, O.cresta),
          n = e.scale;
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: e.x,
          y: e.y,
          vx: -r.x * (30 + Math.random() * 50) * n,
          vy: -(20 + Math.random() * 25) * n,
          drag: .7,
          life: .9 + Math.random() * .6,
          scaleFrom: .3 * n,
          scaleTo: .9 * n,
          alphaFrom: .38,
          alphaTo: 0,
          tint: this.H.mist,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * .8,
          stretch: 1.4
        })
      }
      for (this.acc.foot += e * U.foot * n; this.acc.foot >= 1;) {
        --this.acc.foot;
        let e = P(t, (Math.random() * 2 - 1) * .95, 1),
          n = e.scale,
          a = (40 + Math.random() * 90) * n;
        this.ctx.fx.particles.spawn({
          texture: i.disc,
          x: e.x,
          y: e.y - 2 * n,
          vx: r.x * a + (Math.random() - .5) * 40 * n,
          vy: r.y * a - (20 + Math.random() * 40) * n,
          gravity: 300 * n,
          life: .3 + Math.random() * .25,
          scaleFrom: .06 * n,
          scaleTo: .03 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: this.H.foam
        })
      }
      for (this.acc.jet += e * U.jet * n; this.acc.jet >= 1;) --this.acc.jet, this.spawnJet(P(t, (Math.random() * 2 - 1) * .85, O.pie), r, 1);
      for (this.acc.frontMist += e * U.frontMist * n; this.acc.frontMist >= 1;) {
        --this.acc.frontMist;
        let e = P(t, Math.random() * 2 - 1, O.labio + Math.random() * .4);
        this.ctx.fx.particles.spawn(this.frontMistSpec(e, r))
      }
    }
    onRompe() {
      let e = this.frame(g.alto, 1),
        t = this.screenForward(this.front);
      this.ctx.fx.shake(10, .38), this.ctx.fx.flash(this.H.flash, .16, .14), this.ctx.fx.particles.burst(72, () => {
        let n = P(e, Math.random() * 2 - 1, O.labio + (Math.random() - .5) * .3),
          r = n.scale,
          i = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          a = (160 + Math.random() * 240) * r;
        return this.dropSpec(n.x, n.y, Math.cos(i) * a + t.x * 90 * r, Math.sin(i) * a + t.y * 60 * r, r, 1.3)
      });
      for (let n = 0; n < 14; n++) this.spawnJet(P(e, Math.random() * 2 - 1, O.pie), t, 1.4);
      for (let n of [-1, 1]) {
        let r = this.screenOutward(e, n);
        this.ctx.fx.particles.burst(24, () => this.plumeDrop(e, n, r, t, 1.4)), this.ctx.fx.smoke.burst(6, () => this.plumeMist(e, n, r))
      }
      this.ctx.fx.smoke.burst(30, () => {
        let n = P(e, Math.random() * 2 - 1, .6 + Math.random() * .4),
          r = n.scale;
        return {
          texture: d().puff,
          x: n.x,
          y: n.y,
          vx: (t.x * 40 + (Math.random() - .5) * 50) * r,
          vy: -(10 + Math.random() * 25) * r,
          drag: .8,
          life: 1.4 + Math.random() * .8,
          scaleFrom: .45 * r,
          scaleTo: 1.4 * r,
          alphaFrom: .42,
          alphaTo: 0,
          tint: this.H.mist,
          rotation: (Math.random() - .5) * .6,
          rotationSpeed: (Math.random() - .5) * .5,
          stretch: 1.5
        }
      }), this.ctx.fx.particles.burst(14, () => this.frontMistSpec(P(e, Math.random() * 2 - 1, .8), t));
      let n = P(e, 0, 1);
      for (let e = 0; e < 8; e++) this.splashLens(n)
    }
    leavePuddle(e, t, n) {
      let r = new h(void 0, this.look.puddle);
      this.ctx.fx.floor.addChild(r.mesh), this.puddles.push({
        flood: r,
        center: e,
        radio: t,
        born: this.time,
        foam: n
      })
    }
    drawPuddles() {
      for (let e of this.puddles) {
        let t = w(this.time - e.born);
        e.flood.draw({
          center: e.center,
          radio: e.radio,
          camX: this.ctx.fx.camX,
          time: this.time,
          spread: t.spread,
          dry: t.dry,
          foam: t.foam * e.foam,
          alpha: t.alpha
        })
      }
    }
    dropSpec(e, t, n, r, i, a) {
      return S(e, t, n, r, i, a, this.H.foam)
    }
    frontMistSpec(e, t) {
      let n = e.scale;
      return {
        texture: d().puff,
        x: e.x,
        y: e.y,
        vx: (t.x * 40 + (Math.random() - .5) * 50) * n,
        vy: -(20 + Math.random() * 30) * n,
        drag: .6,
        life: 1 + Math.random() * .5,
        scaleFrom: .3 * n,
        scaleTo: 1 * n,
        alphaFrom: .2,
        alphaTo: 0,
        tint: this.H.spray,
        blend: `add`,
        rotation: Math.random() * 6.28
      }
    }
    spawnJet(e, t, n) {
      let r = e.scale,
        i = (90 + Math.random() * 100) * r * n,
        a = (Math.random() - .5) * .9,
        o = Math.atan2(-.9 + t.y * .5, t.x * .6 + a);
      this.jets.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(o) * i,
        vy: Math.sin(o) * i,
        born: this.time,
        life: .28 + Math.random() * .15
      })
    }
    drawJets() {
      let e = P(this.frame(1, 0), 0, 0).scale;
      C(this.jets, this.time, e, this.jetsGfx, this.H, 1, (t, n, r, i, a) => {
        this.ctx.fx.particles.spawn(this.dropSpec(t, n, r, i, e, a))
      })
    }
    splashLens(e) {
      let t = Math.random() < .4;
      this.ctx.fx.lens.add({
        x: e.x + (Math.random() - .5) * 520,
        y: 30 + Math.random() * Math.max(60, e.y - 30),
        r: 14 + Math.random() * 20,
        slide: t ? 12 + Math.random() * 28 : 0,
        life: 1.2 + Math.random() * 1.2
      })
    }
  };
function createWaveAttack(reglas, look = LOOK) {
  return {
    ...reglas,
    cast: (e, t, n, r) => v(e, t, n, r, _, t => e.fx.add(new W(e, t, look))),
    bot: {
      wants: (e, {
        d: t
      }) => t <= l(e) * .85
    },
    indicator: x(_)
  }
}
var G = createWaveAttack(n);
export {
  createWaveAttack,
  B as waveShader,
  H as waterPalette,
  G as
  default
};
