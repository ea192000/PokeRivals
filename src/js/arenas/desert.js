// DESIERTO (sinnoh): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { piso as pisoPomez, pieza as piezaPomez } from "/js/arenas/common/pumice.js";
import { azarDePunto as PRI_emb_o, lienzo as PRI_emb_u, punto as PRI_emb_d, ruidoFractal as PRI_emb_s, tono as PRI_emb_p } from "/js/arenas/common/pixels.js";
import { d as At, u as Pt, t as T } from "/js/game/textures.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { PRal_n, PR_tex_Hi, PR_ens_vl, PR_ens_yl, PR_ens_bl } from "/js/arenas/common/art-base.js";

var PR_seg_ku = {
  margen: 6,
  crestas: 9,
  banda: .07,
  parches: .5
};

var PR_seg_Eu = [10254926, 12294244, 13940350, 15258788];

function PR_seg_Au(e, t) {
  let n = Math.round(e.halfWidth * 2),
    r = Math.round(e.depth),
    i = -e.halfWidth,
    a = PRI_emb_u(n, r),
    o = e.obstaculos.flatMap(e => e.forma.forma === `circulo` && (e.tipo === `remolino` && e.forma.radio >= 55 || e.tipo === `muro`) ? [{
      x: e.forma.x,
      z: e.forma.z,
      r: e.forma.radio + (e.tipo === `remolino` ? 3 : 0) + PR_seg_ku.margen
    }] : []),
    s = PRI_emb_s(t, 480, 80, 2),
    c = PRI_emb_s(t + 31, 480, 120, 1),
    l = (e, t) => {
      let n = s(e, t) * PR_seg_ku.crestas;
      return n - Math.floor(n) < PR_seg_ku.banda && c(e, t) > PR_seg_ku.parches
    };
  for (let t = 0; t < r; t++)
    for (let r = 0; r < n; r++) {
      let n = {
        x: i + r + .5,
        z: e.depth - t - .5
      };
      o.some(e => Math.hypot(n.x - e.x, n.z - e.z) < e.r) || (l(r, t) ? PRI_emb_d(a, r, t, PR_seg_Eu[3]) : (l(r - 1, t - 1) || l(r, t - 1)) && PRI_emb_d(a, r, t, PR_seg_Eu[0], 200))
    }
  return {
    lienzo: a,
    x0: i,
    zMax: e.depth
  }
}

function PR_seg_Du(e) {
  return Math.round(e + 3) * 2
}

function PR_seg_Ou(e, t) {
  let n = PR_seg_Du(e),
    r = PRI_emb_u(n, n),
    i = n / 2,
    a = PRI_emb_s(t, 64, 6, 2);
  for (let o = 0; o < n; o++)
    for (let s = 0; s < n; s++) {
      let n = Math.hypot(s + .5 - i, o + .5 - i);
      if (n > e + 3) continue;
      let c = (PRI_emb_o(s, o, t) - .5) * .14;
      if (n > e) {
        let e = .72 + (a(s, o) - .5) * .3 + c;
        PRI_emb_d(r, s, o, PRI_emb_o(s, o, t + 1) < .06 ? PR_seg_Eu[0] : PRI_emb_p(PR_seg_Eu, e, s, o, .7));
        continue
      }
      let l = .5 - (1 - n / e) * .22 + (a(s, o) - .5) * .2 + c;
      PRI_emb_d(r, s, o, PRI_emb_p(PR_seg_Eu, l, s, o, .8))
    }
  return r
}

var PR_seg_wu = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uLado;
uniform float uRadio;
uniform float uOjo;
uniform float uSemilla;
${Pt}

const float TAU = 6.2831853;
const vec3 SOMBRA = vec3(0.42, 0.31, 0.19);
const vec3 HONDO = vec3(0.16, 0.11, 0.07);
const vec3 SURCO = vec3(0.91, 0.83, 0.64);
const vec3 GRANO = vec3(0.98, 0.94, 0.80);
const vec3 LABIO = vec3(0.86, 0.76, 0.55);

// 0 outside, 1 in the eye: how hard the quicksand pulls at d texels from the centre
float fuerza(float d) { return clamp((uRadio - d) / max(1.0, uRadio - uOjo), 0.0, 1.0); }

void main() {
  vec2 t = floor(vUV * uLado) + 0.5;
  vec2 c = vec2(uLado * 0.5);
  vec2 v = t - c;
  float d = length(v);
  // the warning tremor: rings running sideways towards the eye
  float k = fuerza(d);
  vec2 lee = t;
  if (k > 0.0 && d > 0.5) lee += vec2(v.y, -v.x) / d * k * 1.2 * sin(d * 0.3 + uTime * 2.2 + uSemilla);
  vec4 col4 = texture(uTexture, (floor(lee) + 0.5) / uLado);
  vec3 col = col4.rgb;
  float a = atan(-v.y, v.x);
  if (d < uRadio + 2.5) {
    // the sand sinks towards the eye, in four steps
    col = mix(col, SOMBRA, floor(k * k * 4.0) / 4.0 * 0.55);
    // three spiral furrows turning anticlockwise and closing inwards, with their shadow
    float surco = fract(a * 3.0 / TAU + d * 0.06 - uTime * 0.3 - uSemilla);
    float ancho = 0.07 + 0.12 * k;
    if (d >= uOjo && d < uRadio - 1.0) {
      if (surco < ancho) col = surco < ancho * 0.45 ? SURCO : mix(col, SURCO, 0.5);
      else if (surco < ancho + 0.05) col = mix(col, SOMBRA, 0.6);
    }
    // the eye: the pit, its edge crumbling in parts
    if (d < uOjo) col = d < uOjo * 0.55 ? HONDO : mix(HONDO, SOMBRA, 0.5);
    if (abs(d - uOjo) < 1.0 && fract(a * 4.0 / TAU - uTime * 0.5) < 0.5) col = SOMBRA;
    // the lip breathes
    float labio = uRadio - d + 1.2 * sin(a * 5.0 + uTime * 0.8 + uSemilla);
    if (labio > -1.0 && labio < 1.2) col = LABIO;
    // eight light grains spiralling down into the eye
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float s = fract(uTime * 0.22 + fi / 8.0 + uSemilla * 0.37);
      float rd = mix(uRadio - 2.0, uOjo, s * s);
      float ad = fi * TAU / 8.0 + s * TAU * 0.9 + uTime * 0.15;
      vec2 g = floor(c + rd * vec2(cos(ad), -sin(ad))) + 0.5;
      if (abs(t.x - g.x) < 1.0 && abs(t.y - g.y) < 1.0) col = GRANO;
    }
  }
  finalColor = vec4(col * col4.a, col4.a);
}
`;

function PR_seg_Tu(e, t, n, r) {
  let i = PRal_n.from({
      gl: {
        vertex: At,
        fragment: PR_seg_wu,
        name: `arena-movediza`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        movedizaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uLado: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uRadio: {
            value: t,
            type: `f32`
          },
          uOjo: {
            value: n,
            type: `f32`
          },
          uSemilla: {
            value: r,
            type: `f32`
          }
        }
      }
    }),
    a = i.resources.movedizaUniforms.uniforms;
  return {
    shader: i,
    avanzar(e) {
      a.uTime = (a.uTime + e) % 3600
    }
  }
}

var PR_seg_ju = {
  porSegundo: .9,
  alfa: .16
};

var PR_seg_Mu = class {
  movedizas = [];
  dunas;
  fx;
  constructor(e, t, n) {
    this.fx = n, this.mapa = e;
    let r = PR_seg_Au(e, 24177);
    this.dunas = new PR_ens_vl(PR_tex_Hi(r.lienzo), [PR_ens_yl(r.x0, r.x0 + r.lienzo.ancho, r.zMax - r.lienzo.alto, r.zMax)]), t.addChild(this.dunas.mesh), e.obstaculos.forEach((e, n) => {
      if (e.tipo !== `remolino` || e.forma.forma !== `circulo`) return;
      let r = {
          x: e.forma.x,
          z: e.forma.z
        },
        i = PR_tex_Hi(PR_seg_Ou(e.forma.radio, 24176 + n * 17)),
        a = PR_seg_Tu(i, e.forma.radio, e.ojo ?? 0, n * 1.3),
        o = PR_ens_bl(i, r, a.shader);
      t.addChild(o.mesh), this.movedizas.push({
        centro: r,
        origen: {
          x: r.x,
          z: r.z
        },
        obs: e,
        radioBase: e.forma.radio,
        ojo: e.ojo ?? 0,
        malla: o,
        arena: a
      })
    })
  }
  update(e, t) {
    this.dunas.update(e);
    window.__PR_REMOLINOS?.parpadear(this.mapa);
    for (let n of this.movedizas) {
      n.arena.avanzar(t);
      let rb = n.obs.forma.radioBase || n.radioBase,
        s = rb > 0 ? Math.min(1, n.obs.forma.radio / rb) : 1;
      n.malla.mesh.visible = s > .02, n.malla.mesh.alpha = Math.min(1, s * 1.6), n.centro.x = n.obs.forma.x, n.centro.z = n.obs.forma.z;
      let dx = n.obs.forma.x - n.origen.x,
        dz = n.obs.forma.z - n.origen.z,
        r = n.malla.posiciones;
      n.malla.puntos.forEach((p, a) => {
        let o = _(n.origen.x + dx + (p.x - n.origen.x) * s, n.origen.z + dz + (p.z - n.origen.z) * s, e);
        r[a * 2] = o.sx, r[a * 2 + 1] = o.sy
      });
      n.malla.mesh.geometry.positions = r, s > .45 && Math.random() < PR_seg_ju.porSegundo * t && this.polvo(n, e)
    }
  }
  polvo(e, t) {
    let n = _(e.centro.x, e.centro.z, t),
      r = v(e.centro.z);
    this.fx.smoke.burst(1, () => ({
      texture: T().puff,
      x: n.sx + (Math.random() - .5) * e.ojo * 1.5 * r,
      y: n.sy - Math.random() * 4 * r,
      vx: (Math.random() - .5) * 10 * r,
      vy: -(6 + Math.random() * 8) * r,
      drag: 1.2,
      life: 1.1 + Math.random() * .6,
      scaleFrom: .16 * r,
      scaleTo: .4 * r,
      alphaFrom: PR_seg_ju.alfa,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * .8,
      tint: PR_seg_Eu[2],
      depthScale: r
    }))
  }
  destroy() {
    this.dunas.mesh.destroy();
    for (let e of this.movedizas) e.malla.mesh.destroy()
  }
};

function PRpartesMovedizas(e, t, n, r, i, a) {
  let o = [];
  {
    // dunes + the sand whirlpools. The water whirlpools are drawn by the water floor (Fe).
    let t = new PR_seg_Mu(e, r, a);
    o.push({
      update: (e, n) => t.update(e, n),
      destroy: () => t.destroy()
    })
  }
  return o
}

export default {
  id: "movedizas",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "movedizas",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 10,
    region: "sinnoh",
    obstaculos: [
      { tipo: "muro", forma: { forma: "circulo", x: 60, z: 360, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: -60, z: 120, radio: 16 } },
      { tipo: "remolino", forma: { forma: "circulo", x: 0, z: 240, radio: 60 }, tiron: 80, giro: 20, ojo: 14 },
      { tipo: "remolino", forma: { forma: "circulo", x: -170, z: 400, radio: 46 }, tiron: 80, giro: 20, ojo: 14 },
      { tipo: "remolino", forma: { forma: "circulo", x: 170, z: 80, radio: 46 }, tiron: 80, giro: 20, ojo: 14 },
      { tipo: "remolino", forma: { forma: "circulo", x: -210, z: 150, radio: 46 }, tiron: 80, giro: 20, ojo: 14 },
      { tipo: "remolino", forma: { forma: "circulo", x: 210, z: 330, radio: 46 }, tiron: 80, giro: 20, ojo: 14 }
    ],
    clima: "arena",
    movediza: true
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#c8a060",
    carpeta: "geiseres",
    porCodigo: { piso: "pomez", pintura: 15918796, muros: { roca0: "pomez", roca1: "pomez" } },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [{ sprite: "roca0", obstaculo: 0 }, { sprite: "roca1", obstaculo: 1 }],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 24178, sueltas: 3, alPie: 1 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-pokemon",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoPomez],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [piezaPomez],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesMovedizas,
};
