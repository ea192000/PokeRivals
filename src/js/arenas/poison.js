// VENENO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { sa as ft } from "/js/game/map-at-time.js";
import { PR_ens_yl as F, PR_ens_vl as P } from "/js/arenas/common/art-base.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { punto as j, ruidoFractal as Xr, ruido as Wr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, VUELTA as PT, envolver as FT } from "/js/arenas/common/pixels.js";
import { d as At, u as Pt, t as T } from "/js/game/textures.js";
import { ja as _, Ga as f, ka as v } from "/js/rules/regions.js";
import { a as n } from "/js/engine/canvas-pool.js";

function WT(e, t) {
  let n = Wr(31409, Z, 50),
    r = Xr(31410, Z, 25, 2),
    i = Ir(31411),
    a = Z / 25,
    o = Array.from({
      length: a
    }, () => Math.floor(i() * 100)),
    s = Array.from({
      length: Z / 100 * a
    }, () => .36 + i() * .2);
  for (let i = 0; i < Z; i++)
    for (let a = 0; a < Z; a++) {
      let c = Math.floor(i / 25),
        l = i % 25,
        u = FT(a - (o[c] ?? 0)),
        d = u % 100,
        f = Z / 100 * c + Math.floor(u / 100),
        p = Math.sin(PT * (3 * i / 25 + .7 * n(a, i))),
        m = (s[f] ?? .45) + p * .12 + (r(a, i) - .5) * .18;
      l === 1 && (m += .22), l === 24 && (m -= .2), (l === 0 || d === 0) && (m = 0), j(e, a, i, Yr(t, m, a, i, .4))
    }
  for (let n = 0; n < a; n++)
    for (let r = 0; r < Z / 100; r++) {
      let i = FT((o[n] ?? 0) + r * 100 + 4);
      for (let r of [5, 19]) j(e, i, n * 25 + r, t[3]), j(e, FT(i + 1), n * 25 + r + 1, t[0])
    }
}

var vi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uRespira;
uniform float uSemilla;
uniform float uRadio;
uniform float uMedio;
uniform float uLadoTex;
uniform vec2 uEstela;
uniform vec2 uVel;
${Pt}

const vec3 PIE = vec3(0.13, 0.05, 0.20);
const vec3 GAS0 = vec3(0.29, 0.11, 0.41);
const vec3 GAS1 = vec3(0.42, 0.17, 0.57);
const vec3 GAS2 = vec3(0.56, 0.27, 0.73);
const vec3 GAS3 = vec3(0.72, 0.45, 0.88);

// 4x4 Bayer threshold (0..1) to dither the alpha steps
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

// the edge around the cloud (0..1): seamless noise over the circle that changes with time
float borde(vec2 dir, float k) {
  return noise(dir * 1.7 + vec2(uTime * 0.23, -uTime * 0.17) + k) * 0.6
       + noise(dir * 3.6 + vec2(-uTime * 0.41, uTime * 0.31) + k * 2.3) * 0.4;
}

// three-octave fractal noise (0..1): big lumps with detail
float fbm(vec2 x) {
  return noise(x) * 0.5 + noise(x * 2.03 + 1.7) * 0.3 + noise(x * 4.07 + 3.1) * 0.2;
}

// the density (0..1) of a layer: radius uRadio·escala, moved up by alza texels and dragged against the drift.
// The noise rules it (lumps passing at their speed); the radius is only the envelope falling towards the edge. piso:
// the minimum density inside the edge (the foot layer has it: what is seen always covers the zone).
float capa(vec2 p, float escala, float alza, float arrastre, float k, float piso, out float grumo) {
  vec2 q = p + vec2(0.0, alza) + uVel * arrastre;
  float r = length(q);
  float radio = uRadio * escala;
  grumo = 0.0;
  // far from the widest possible edge and its wisps: nothing (no noise computed, most of the mesh)
  if (r > radio + 12.0 * escala + 10.0) return 0.0;
  float filo = radio + 12.0 * escala * borde(r > 0.0 ? q / r : vec2(1.0, 0.0), k + uSemilla);
  float lento = 0.06 + k * 0.05;
  grumo = fbm(q * (0.045 / escala) + vec2(uTime, -uTime * 0.7) * lento + k * 5.3 + uSemilla);
  if (r < filo) {
    float sobre = clamp((filo - r) / (filo * 0.85), 0.0, 1.0);
    float d = clamp(sqrt(sobre) * 1.15 - 0.62 + grumo * 1.05, 0.0, 1.0);
    return max(piso, d);
  }
  // thin wisps breaking off the edge and fading within 10 texels
  float h = noise(q * 0.2 + vec2(uTime * 0.7, -uTime * 0.5) + k * 9.1);
  return step(0.62, h) * 0.22 * clamp(1.0 - (r - filo) / 10.0, 0.0, 1.0);
}

// the trail: from the cloud towards where it was (uEstela), thinner and fainter the older it is
float estela(vec2 p) {
  float l2 = dot(uEstela, uEstela);
  if (l2 < 1.0) return 0.0;
  float s = clamp(dot(p, uEstela) / l2, 0.0, 1.0);
  float d = length(p - uEstela * s);
  float ancho = uRadio * (1.0 - 0.4 * s);
  float g = noise(p * 0.09 + vec2(-uTime * 0.3, uTime * 0.2) + 4.0);
  return step(d, ancho) * step(0.42, g) * 0.22 * (1.0 - s);
}

// alpha in four steps, dithered between them
float escalon(float a, float umbral) {
  return clamp(floor(a * 4.0 + umbral) / 4.0, 0.0, 1.0);
}

vec4 sobre(vec4 arriba, vec4 abajo) {
  return arriba + abajo * (1.0 - arriba.a);
}

void main() {
  float lado = 2.0 * uMedio;
  vec2 t = floor(vUV * lado) + 0.5;
  vec2 p = t - uMedio;
  // the corners of the mesh: no cloud, no wisps, no trail
  if (length(p) > uRadio + 26.0 + length(uEstela)) discard;
  float umbral = bayer(t);
  float densa = 1.0 + 0.35 * uRespira;
  float g0;
  float g1;
  float g2;
  // the foot: wide, dark and a bit towards the camera (it is heavy); with the trail
  float d0 = max(capa(p - vec2(0.0, 3.0), 1.0, 0.0, 0.0, 0.0, 0.45, g0), estela(p));
  // the body: the lumps of the piece, higher and somewhat dragged
  float d1 = capa(p, 0.8, 8.0, 0.35, 1.0, 0.0, g1);
  // the core: small, light and the highest
  float d2 = capa(p, 0.52, 15.0, 0.7, 2.0, 0.0, g2);
  vec2 q1 = p + vec2(0.0, 8.0) + uVel * 0.35;
  vec4 tx = texture(uTexture, clamp(q1 / uLadoTex + 0.5, 0.0, 1.0));
  // the lumps of the piece, only where it is dense (further out the colour divided by a small alpha blows up)
  vec3 tono = mix(GAS1, clamp(tx.rgb / max(tx.a, 1e-3), 0.0, 1.0), smoothstep(0.6, 0.95, tx.a) * 0.3);
  vec3 c0 = mix(PIE, GAS0, step(0.55, g0) * 0.6);
  vec3 c1 = mix(tono, GAS2, step(0.62, g1) * 0.6);
  vec3 c2 = mix(GAS2, GAS3, step(0.5, g2));
  vec3 brillo = uRespira * vec3(0.10, 0.03, 0.14);
  float a0 = escalon(d0 * 0.72 * densa, umbral);
  float a1 = escalon(d1 * 0.62 * densa, umbral);
  float a2 = escalon(d2 * 0.62 * densa, umbral);
  vec4 col = sobre(vec4((c2 + brillo) * a2, a2), sobre(vec4((c1 + brillo) * a1, a1), vec4(c0 * a0, a0)));
  finalColor = col;
}
`;

function yi(e, t, r, i) {
  let a = n.from({
      gl: {
        vertex: At,
        fragment: vi,
        name: `gas-nube`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        gasUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uRespira: {
            value: 0,
            type: `f32`
          },
          uSemilla: {
            value: i,
            type: `f32`
          },
          uRadio: {
            value: t,
            type: `f32`
          },
          uMedio: {
            value: r,
            type: `f32`
          },
          uLadoTex: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uEstela: {
            value: new Float32Array(2),
            type: `vec2<f32>`
          },
          uVel: {
            value: new Float32Array(2),
            type: `vec2<f32>`
          }
        }
      }
    }),
    o = a.resources.gasUniforms.uniforms;
  return {
    shader: a,
    avanzar(e, t, n, r) {
      o.uTime = (o.uTime + e) % 3600, o.uRespira = t, o.uVel[0] = n.x, o.uVel[1] = -n.z, o.uEstela[0] = r.x, o.uEstela[1] = -r.z
    }
  }
}

var bi = {
    sube: .25,
    baja: 1.2
  };

var xi = {
    porSegundo: 1.6,
    colores: [13144319, 10115798]
  };

var Si = {
    porSegundo: 1.8,
    colores: [9324218, 6958226, 12088544]
  };

var Ci = 42;

var wi = 1.2;

var Ti = .1;

function Ei(e, t, n) {
  let r = e.obstaculos[t]?.forma;
  return r?.forma === `circulo` ? {
    x: r.x,
    z: r.z
  } : n
}

var Di = class {
    nubes = [];
    mapa;
    fx;
    relojPropio = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, e.obstaculos.forEach((e, r) => {
        if (e.tipo !== `lava` || e.efecto !== `veneno` || e.forma.forma !== `circulo`) return;
        let {
          x: i,
          z: a,
          radio: o
        } = e.forma, s = k(t, `gas-${o}`), c = o + Ci, l = yi(s, o, c, r * 1.7), u = new P(s, [F(i - c, i + c, a - c, a + c)], l.shader);
        n.addChild(u.mesh), this.nubes.push({
          i: r,
          base: {
            x: i,
            z: a
          },
          radio: o,
          malla: u,
          shader: l,
          centro: {
            x: i,
            z: a
          },
          vel: {
            x: 0,
            z: 0
          },
          respira: 0,
          burbuja: Math.random(),
          voluta: Math.random()
        })
      })
    }
    update(e, t, n, r) {
      this.relojPropio += t;
      let i = r ?? this.relojPropio,
        a = ft(this.mapa, i),
        o = ft(this.mapa, i - Ti),
        s = ft(this.mapa, i + Ti),
        c = ft(this.mapa, i - wi);
      for (let r of this.nubes) {
        let i = Ei(a, r.i, r.base),
          l = Ei(o, r.i, r.base),
          u = Ei(s, r.i, r.base),
          d = Ei(c, r.i, r.base);
        r.centro = i, r.vel = {
          x: (u.x - l.x) / (2 * Ti),
          z: (u.z - l.z) / (2 * Ti)
        }, this.respirar(r, a, n, t), r.shader.avanzar(t, r.respira, r.vel, {
          x: d.x - i.x,
          z: d.z - i.z
        }), r.malla.update(e, i.x - r.base.x, i.z - r.base.z), this.soltarParticulas(r, e, t)
      }
    }
    respirar(e, t, n, r) {
      let {
        x: i,
        z: a
      } = e.centro, o = +!!n.some(n => n.isAlive && n.estado === `suelo` && n.altura <= 0 && f(t, n.pos) && Math.hypot(n.x - i, n.z - a) <= e.radio), s = r / (o > e.respira ? bi.sube : bi.baja);
      e.respira = o > e.respira ? Math.min(o, e.respira + s) : Math.max(o, e.respira - s)
    }
    soltarParticulas(e, t, n) {
      e.burbuja -= n * xi.porSegundo * (1 + e.respira * 2), e.burbuja <= 0 && (e.burbuja += 1, this.burbuja(e, t)), e.voluta -= n * Si.porSegundo * (1 + e.respira * 2), e.voluta <= 0 && (e.voluta += 1, this.voluta(e, t))
    }
    puntoAdentro(e, t, n, r) {
      let i = Math.random() * Math.PI * 2,
        a = (n + Math.sqrt(Math.random()) * (r - n)) * e.radio,
        o = e.centro.z + Math.sin(i) * a,
        s = _(e.centro.x + Math.cos(i) * a, o, t);
      return {
        x: s.sx,
        y: s.sy,
        s: v(o)
      }
    }
    burbuja(e, t) {
      let n = this.puntoAdentro(e, t, 0, .85),
        r = T();
      this.fx.particles.burst(1, () => ({
        texture: r.ring,
        x: n.x,
        y: n.y - 2 * n.s,
        vy: -6 * n.s,
        life: .5,
        scaleFrom: .04 * n.s,
        scaleTo: .12 * n.s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: xi.colores[Math.random() < .5 ? 0 : 1],
        depthScale: n.s
      }))
    }
    voluta(e, t) {
      let n = this.puntoAdentro(e, t, .35, .95),
        r = T(),
        i = (8 + Math.random() * 8) * n.s,
        a = Si.colores[Math.floor(Math.random() * Si.colores.length)] ?? Si.colores[0];
      this.fx.smoke.burst(1, () => ({
        texture: r.puff,
        x: n.x,
        y: n.y - i,
        vx: (e.vel.x * .6 + (Math.random() - .5) * 8) * n.s,
        vy: -(9 + Math.random() * 8) * n.s,
        drag: .6,
        life: 1.6 + Math.random() * .8,
        scaleFrom: .2 * n.s,
        scaleTo: .55 * n.s,
        alphaFrom: .34,
        alphaTo: 0,
        tint: a,
        depthScale: n.s
      }))
    }
  };

function PRpartesVeneno(e, t, n, r, i, a) {
  return [new Di(e, n, r, a)]
}

export default {
  id: "veneno",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "veneno",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 5,
    obstaculos: [
      {
        tipo: "lava",
        efecto: "veneno",
        forma: { forma: "circulo", x: -105, z: 335, radio: 72 },
        deriva: { centro: { x: 0, z: 240 }, periodo: 30, respiro: 10 }
      },
      {
        tipo: "lava",
        efecto: "veneno",
        forma: { forma: "circulo", x: 105, z: 145, radio: 72 },
        deriva: { centro: { x: 0, z: 240 }, periodo: 30, respiro: 10 }
      }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#7a3e9c",
    calcos: [],
    sueltas: [],
    carpeta: "veneno",
    porCodigo: { piso: "veneno", pintura: 9333850, muros: {} },
    marcas: "cancha",
    lineaDelMedio: "linea",
    zonas: "zonas",
    muros: [],
    fisuras: { semilla: 31312, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-poison",
  // Trainers in the stands
  tribuna: ["juggler", "tamer", "koga"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "veneno", paleta: [2233883, 3351080, 4533813, 5913667], oscuro: 1182478, pintar: WT }],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "veneno", material: "suelo" },
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesVeneno,
};
