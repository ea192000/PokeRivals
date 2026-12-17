// GÉISERES (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { piso as pisoPomez, pieza as piezaPomez } from "/js/arenas/common/pumice.js";
import { d as At, u as Pt, t as T } from "/js/game/textures.js";
import { l as C, s as w } from "/js/engine/filter.js";
import { prFaseHorario as PRI_cur_prFaseHorario } from "/js/game/curves.js";
import { PR_ens_bl, PR_tex_Hi, PRal_n } from "/js/arenas/common/art-base.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { PRrec_sueltas } from "/js/arenas/common/loose-stones.js";

var PR_seg_Ul = [{
  x: -318,
  z: 66,
  r: 15
}, {
  x: 318,
  z: 414,
  r: 15
}, {
  x: -196,
  z: 452,
  r: 11
}, {
  x: 196,
  z: 28,
  r: 11
}];

var PR_seg_Vl = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uLado;
uniform float uHierve;
uniform float uSopla;
uniform float uSemilla;
${Pt}

void main() {
  vec2 t = floor(vUV * uLado) + 0.5;
  vec4 c = texture(uTexture, t / uLado);
  float esAgua = step(c.r + 0.08, c.b) * step(0.01, c.a);
  vec2 q = (t - uLado * 0.5) / (uLado * 0.5);
  float d = length(q);
  // waves leaving the centre: faster and closer together the harder it boils
  float onda = sin(d * (16.0 + uHierve * 10.0) - uTime * (1.6 + uHierve * 9.0) + uSemilla);
  float bandas = step(0.72 - uHierve * 0.2, onda) * (0.05 + uHierve * 0.08);
  // bubbles: one per 3-texel cell, appearing and bursting on its middle texel
  vec2 celda = floor(t / 3.0);
  vec2 enCelda = t - celda * 3.0;
  float medio = step(abs(enCelda.x - 1.5) + abs(enCelda.y - 1.5), 0.6);
  float ritmo = 0.7 + uHierve * 3.2;
  float fase = uTime * ritmo + hash(celda + uSemilla) * 7.0;
  float hay = step(hash(celda * 1.37 + floor(fase) + uSemilla), 0.04 + uHierve * 0.4 * (1.0 - d * 0.4));
  float burbuja = hay * medio * step(0.55, fract(fase));
  float ruido = noise(t * 0.22 + vec2(uTime * 0.4, -uTime * 0.3) + uSemilla);
  float sube = uHierve * 0.16 * (1.0 - d) + step(0.62, ruido) * 0.04;
  float espuma = uSopla * clamp(1.15 - d * 0.9 + (ruido - 0.5) * 0.5, 0.0, 1.0);
  float brillo = esAgua * (bandas + burbuja * (0.35 + uHierve * 0.3) + sube);
  vec3 col = c.rgb + brillo * vec3(0.7, 0.95, 1.0) * c.a;
  col = mix(col, vec3(0.9, 0.98, 1.0) * c.a, esAgua * floor(espuma * 3.0 + 0.5) / 3.0 * 0.85);
  finalColor = vec4(col, c.a);
}
`;

function PR_seg_Hl(e, t) {
  let n = PRal_n.from({
      gl: {
        vertex: At,
        fragment: PR_seg_Vl,
        name: `agua-de-geiser`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        geiserUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uLado: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uHierve: {
            value: 0,
            type: `f32`
          },
          uSopla: {
            value: 0,
            type: `f32`
          },
          uSemilla: {
            value: t,
            type: `f32`
          }
        }
      }
    }),
    r = n.resources.geiserUniforms.uniforms;
  return {
    shader: n,
    avanzar(e, t, n) {
      r.uTime = (r.uTime + e) % 3600, r.uHierve = t, r.uSopla = n
    }
  }
}

function PR_seg_ql(e, t) {
  let n = new w(e);
  return n.anchor.set(.5, 1), n.blendMode = `add`, n.tint = t, n.alpha = 0, n
}

var PR_seg_Gl = {
  quieto: .6,
  aviso: 20,
  sopla: 42,
  queda: 1.6,
  charco: .5
};

var PR_seg_Wl = {
  alto: 170,
  sube: .14,
  cae: .3,
  nucleo: 1.5,
  halo: 3.4
};

var PR_seg_Kl = {
  sopla: 55,
  arranque: 22,
  avisoSaltan: 8
};

var PR_seg_Jl = class {
  geiseres = [];
  charcos = [];
  fx;
  relojPropio = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = T();
    PR_seg_Ul.forEach((e, n) => {
      let r = PR_tex_Hi(PRrec_sueltas.anillo(e.r, 32320 + n * 13)),
        i = PR_seg_Hl(r, 3.1 + n),
        a = PR_ens_bl(r, e, i.shader);
      t.addChild(a.mesh), this.charcos.push({
        centro: {
          x: e.x,
          z: e.z
        },
        malla: a,
        agua: i
      })
    }), e.obstaculos.forEach((e, r) => {
      if (e.tipo !== `geiser` || !e.horario || e.forma.forma !== `circulo`) return;
      let a = {
          x: e.forma.x,
          z: e.forma.z
        },
        o = PR_tex_Hi(PRrec_sueltas.boca(e.forma.radio, 28240 + r * 29)),
        s = PR_seg_Hl(o, r * 1.7),
        c = PR_ens_bl(o, a, s.shader);
      t.addChild(c.mesh);
      let l = new C;
      l.zIndex = -a.z;
      let u = PR_seg_ql(i.glow, 11068144),
        d = PR_seg_ql(i.glow, 15924479),
        f = PR_seg_ql(i.disc, 14219007);
      f.anchor.set(.5, .5), l.addChild(u, d, f), n.addChild(l), this.geiseres.push({
        centro: a,
        radio: e.forma.radio,
        horario: e.horario,
        boca: c,
        agua: s,
        columna: l,
        nucleo: d,
        halo: u,
        base: f,
        soplando: !1,
        despues: 1 / 0
      })
    })
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = n ?? this.relojPropio;
    for (let n of this.charcos) n.agua.avanzar(t, .08, 0), n.malla.update(e), Math.random() < PR_seg_Gl.charco * t && this.vapor(n.centro, e, .12, .6);
    for (let n of this.geiseres) this.actualizar(n, e, t, r)
  }
  actualizar(e, t, n, r) {
    let i = PRI_cur_prFaseHorario(e.horario, r),
      a = e.horario.dura ?? 0,
      o = i.fase === `aviso` ? 1 - i.falta / e.horario.aviso : 0,
      s = i.fase === `encendido` ? Math.min(1, i.hace / PR_seg_Wl.sube) * Math.min(1, (a - i.hace) / PR_seg_Wl.cae) : 0;
    i.fase === `encendido` && !e.soplando && i.hace < PR_seg_Wl.sube && this.arranque(e, t), e.soplando && i.fase !== `encendido` && (e.despues = 0), e.soplando = i.fase === `encendido`, e.despues += n, e.agua.avanzar(n, i.fase === `encendido` ? 1 : .06 + o * .94, s), e.boca.update(t), this.dibujarColumna(e, t, s, o);
    let c = e.despues < PR_seg_Gl.queda ? 1 - e.despues / PR_seg_Gl.queda : 0,
      l = i.fase === `encendido` ? PR_seg_Gl.sopla * Math.max(.3, s) : PR_seg_Gl.quieto + o * PR_seg_Gl.aviso + c * PR_seg_Gl.aviso;
    this.cada(l * n, () => this.vapor(e.centro, t, .18 + o * .22 + s * .3 + c * .15, .6 + s * 2.2 + o * .5, e.radio * .5, s * PR_seg_Wl.alto * .7)), i.fase === `encendido` ? this.cada(PR_seg_Kl.sopla * s * n, () => this.gota(e, t, 1)) : o > .25 && this.cada(PR_seg_Kl.avisoSaltan * o * n, () => this.gota(e, t, .25))
  }
  dibujarColumna(e, t, n, r) {
    let i = _(e.centro.x, e.centro.z, t),
      a = v(e.centro.z),
      o = 1 + Math.sin(this.relojPropio * 31 + e.centro.x) * .06;
    e.columna.position.set(i.sx, i.sy);
    let s = PR_seg_Wl.alto * a * n,
      c = T().glow.width;
    e.nucleo.scale.set(e.radio * PR_seg_Wl.nucleo * a * o / c, s * 1.25 / c), e.nucleo.alpha = .7 * n, e.halo.scale.set(e.radio * PR_seg_Wl.halo * a / c, s / c), e.halo.alpha = .42 * n, e.base.scale.set(e.radio * 2.4 * a / c, e.radio * 1.1 * a / c), e.base.alpha = .3 * n + .22 * r, e.columna.visible = n > 0 || r > 0
  }
  arranque(e, t) {
    for (let n = 0; n < PR_seg_Kl.arranque; n++) this.gota(e, t, 1.3);
    for (let n = 0; n < 6; n++) this.vapor(e.centro, t, .45, 2.6, e.radio * .6)
  }
  cada(e, t) {
    let n = Math.floor(e);
    Math.random() < e - n && n++;
    for (let e = 0; e < n; e++) t()
  }
  vapor(e, t, n, r, i = 6, a = 0) {
    let o = _(e.x, e.z, t),
      s = v(e.z),
      c = T();
    this.fx.smoke.burst(1, () => ({
      texture: c.puff,
      x: o.sx + (Math.random() - .5) * i * 2 * s,
      y: o.sy - (Math.random() * 6 + Math.random() * a) * s,
      vx: (Math.random() - .5) * 18 * s,
      vy: -(18 + Math.random() * 24) * r * s,
      drag: .9,
      life: .9 + Math.random() * .6,
      scaleFrom: (.22 + a * .002) * s,
      scaleTo: (.5 + r * .28) * s,
      alphaFrom: n,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.5,
      tint: 16055295,
      depthScale: s
    }))
  }
  gota(e, t, n) {
    let r = _(e.centro.x, e.centro.z, t),
      i = v(e.centro.z),
      a = T(),
      o = Math.random() < .3;
    this.fx.particles.burst(1, () => ({
      texture: o ? a.drop : a.glow,
      x: r.sx + (Math.random() - .5) * e.radio * .8 * i,
      y: r.sy - Math.random() * 10 * i * n,
      vx: (Math.random() - .5) * 90 * i * n,
      vy: -(220 + Math.random() * 170) * i * n,
      gravity: 560 * i,
      drag: .15,
      life: .55 + Math.random() * .45 * n,
      scaleFrom: (o ? .08 : .1) * i,
      scaleTo: (o ? .06 : .04) * i,
      alphaFrom: .9,
      alphaTo: .1,
      faceVelocity: !0,
      stretch: o ? 1 : 1.8,
      tint: o ? 16777215 : 15662079,
      ...o ? {} : {
        blend: `add`
      },
      depthScale: i
    }))
  }
  destroy() {
    for (let e of this.charcos) e.malla.mesh.destroy();
    for (let e of this.geiseres) e.boca.mesh.destroy(), e.columna.destroy({
      children: !0
    })
  }
};

function PRpartesGeiseres(e, t, n, r, i, a) {
  let o = new PR_seg_Jl(e, r, i, a);
  return [{
    update: (e, t, n, r) => o.update(e, t, r),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "geiseres",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "geiseres",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 4,
    region: "hoenn",
    obstaculos: [
      {
        tipo: "geiser",
        forma: { forma: "circulo", x: 0, z: 240, radio: 32 },
        horario: { desde: 0, periodo: 6, dura: 1.2, aviso: 1 },
        golpe: { fraccion: 0.125 }
      },
      {
        tipo: "geiser",
        forma: { forma: "circulo", x: -140, z: 130, radio: 28 },
        horario: { desde: 2, periodo: 6, dura: 1.2, aviso: 1 },
        golpe: { fraccion: 0.125 }
      },
      {
        tipo: "geiser",
        forma: { forma: "circulo", x: 140, z: 350, radio: 28 },
        horario: { desde: 2, periodo: 6, dura: 1.2, aviso: 1 },
        golpe: { fraccion: 0.125 }
      },
      {
        tipo: "geiser",
        forma: { forma: "circulo", x: -140, z: 350, radio: 28 },
        horario: { desde: 4, periodo: 6, dura: 1.2, aviso: 1 },
        golpe: { fraccion: 0.125 }
      },
      {
        tipo: "geiser",
        forma: { forma: "circulo", x: 140, z: 130, radio: 28 },
        horario: { desde: 4, periodo: 6, dura: 1.2, aviso: 1 },
        golpe: { fraccion: 0.125 }
      },
      { tipo: "muro", forma: { forma: "circulo", x: -60, z: 420, radio: 18 } },
      { tipo: "muro", forma: { forma: "circulo", x: 60, z: 60, radio: 18 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#4a8a9a",
    carpeta: "geiseres",
    porCodigo: { piso: "pomez", pintura: 15918796, muros: { roca1: "pomez", roca2: "pomez" } },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [{ sprite: "roca1", obstaculo: 5 }, { sprite: "roca2", obstaculo: 6 }],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 28181, sueltas: 4, alPie: 1 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-koga",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoPomez],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [piezaPomez],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesGeiseres,
};
