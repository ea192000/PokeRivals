// EMBOSCADA (johto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { PR_ens_yl as F, PR_ens_vl as P } from "/js/arenas/common/art-base.js";
import { Nt as ie } from "/js/arenas/common/column.js";
import { azarConSemilla as f, ruidoFractal as wt, punto as Y, tono as Z, azarConSemilla as st } from "/js/arenas/common/pixels.js";
import { d as At, n as Nt, u as Pt } from "/js/game/textures.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { a as n, w as o } from "/js/engine/canvas-pool.js";

var Q = 40;

function Ot(e, t) {
  let n = e.ancho,
    r = n / Q,
    i = f(51838),
    a = Array.from({
      length: r * r
    }, (e, t) => .42 + (t + Math.floor(t / r)) % 2 * .08 + i() * .06),
    o = wt(51839, n, 8, 2);
  for (let i = 0; i < n; i++)
    for (let s = 0; s < n; s++) {
      let n = s % Q,
        c = i % Q,
        l = (a[Math.floor(i / Q) * r + Math.floor(s / Q)] ?? .45) + (o(s, i) - .5) * .12;
      (n === 1 || c === 1) && (l = .78), (n === 39 || c === 39) && (l = .24), (n === 0 || c === 0) && (l = 0), Y(e, s, i, Z(t, l, s, i, .4))
    }
}

var Qi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uRadio;
uniform float uLado;
uniform float uFase;
${Pt}
${Nt}

const vec3 NEGRO = vec3(0.006, 0.007, 0.010);
const vec3 VOLUMEN = vec3(0.12, 0.135, 0.18);
/** How far the smoke reaches (radii): less than the side of the square, so it is never cut at its edge. */
const float LIMITE = 1.85;

vec2 girar(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

/** The smoke going out: the domain opens (what is drawn moves outwards) in two crossed phases, without a jump. */
float humo(vec2 q, float t) {
  float total = 0.0;
  for (int k = 0; k < 2; k++) {
    float f = fract(t * 0.11 + float(k) * 0.5);
    float peso = 1.0 - abs(2.0 * f - 1.0);
    total += peso * fbm(q / exp(f * 0.9) * 2.6 + float(k) * 31.7 + uFase);
  }
  return total;
}

void main() {
  vec2 l = vec2(vUV.x - 0.5, 0.5 - vUV.y) * 2.0 * uLado;
  float rho = length(l) / uRadio;
  if (rho > LIMITE) discard;
  // the spiral: turns slowly, faster towards the centre, like something falling into a hole
  vec2 q = girar(l / uRadio, uTime * 0.22 + 1.6 / (rho + 0.35) + uFase);
  float n = humo(q, uTime);
  // the dense shadow, its edge eaten by the smoke (never a clean circle); at 1 radius it is still thick
  float rhoN = rho + (n - 0.5) * 0.5;
  float densa = 1.0 - smoothstep(0.88, 1.5, rhoN);
  // the wisps that spread outwards and fade away
  float jirones = smoothstep(0.4, 0.7, n) * (1.0 - smoothstep(1.0, LIMITE, rho)) * 0.9;
  float nucleo = 1.0 - smoothstep(0.0, 0.5, rho);
  float alfa = mix(max(densa, jirones) * 0.96, 1.0, nucleo) * texture(uTexture, vUV).a;
  if (alfa <= 0.004) discard;
  // the volume: the lightest part of the smoke, off in the core (the hole is fully black)
  vec3 c = mix(NEGRO, VOLUMEN, smoothstep(0.5, 0.78, n) * (1.0 - nucleo) * smoothstep(0.35, 1.1, rho));
  finalColor = vec4(c * alfa, alfa);
}
`;

var $i = 1.9;

function ea(e, t, r) {
  let i = o.WHITE,
    a = n.from({
      gl: {
        vertex: At,
        fragment: Qi,
        name: `tiniebla-emboscada`
      },
      resources: {
        uTexture: i.source,
        uSampler: i.source.style,
        tinieblaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uRadio: {
            value: e,
            type: `f32`
          },
          uLado: {
            value: t,
            type: `f32`
          },
          uFase: {
            value: r,
            type: `f32`
          }
        }
      }
    }),
    s = a.resources.tinieblaUniforms.uniforms;
  return {
    shader: a,
    avanzar(e) {
      s.uTime = (s.uTime + e) % 3600
    }
  }
}

var z = {
    porSombra: 16,
    nacen: 1.6,
    nacenHasta: 2.1,
    cae: .22,
    tira: .45,
    giro: .5,
    remolino: 1.1,
    tragada: .14
  };

var ta = {
    mota: 263174,
    estela: 1316381
  };

var B = {
    motas: 12,
    radio: 30,
    traga: .35,
    sale: .6,
    abre: 55,
    sube: 22
  };

var na = class {
    sombras = [];
    motas = [];
    trazo = new E;
    antes = new WeakMap;
    azar = st(32331);
    soplos = [];
    constructor(e, t) {
      for (let n of e.obstaculos) {
        if (n.tipo !== `sombra` || n.forma.forma !== `circulo`) continue;
        let {
          x: e,
          z: r,
          radio: i
        } = n.forma, a = i * $i, s = ea(i, a, this.sombras.length * 1.7), c = new P(o.WHITE, [F(e - a, e + a, r - a, r + a)], s.shader);
        t.addChild(c.mesh), this.sombras.push({
          x: e,
          z: r,
          radio: i,
          malla: c,
          tiniebla: s
        })
      }
      this.sombras.forEach((e, t) => {
        for (let e = 0; e < z.porSombra; e++) this.motas.push({
          sombra: t,
          ang: this.azar() * Math.PI * 2,
          rho: z.tragada + this.azar() * (z.nacenHasta - z.tragada)
        })
      }), t.addChild(this.trazo)
    }
    update(e, t, n) {
      for (let n of this.sombras) n.tiniebla.avanzar(t), n.malla.update(e);
      for (let e of n) {
        let t = e.isAlive && e.hundido;
        t !== (this.antes.get(e) ?? !1) && this.cambio(e.x, e.z, t), this.antes.set(e, t)
      }
      this.trazo.clear();
      for (let n of this.motas) this.caer(n, t, e);
      for (let n of this.soplos) this.soplar(n, t, e);
      this.soplos = this.soplos.filter(e => e.t < e.dura)
    }
    destroy() {
      for (let e of this.sombras) e.malla.mesh.destroy(), e.tiniebla.shader.destroy();
      this.trazo.destroy()
    }
    caer(e, t, n) {
      let r = this.sombras[e.sombra];
      if (!r) return;
      let i = z.giro + z.remolino / (e.rho + .3),
        a = e.ang;
      if (e.rho -= t * (z.cae + z.tira / (e.rho + .2)), e.ang += t * i, e.rho < z.tragada) {
        e.rho = z.nacen + this.azar() * (z.nacenHasta - z.nacen), e.ang = this.azar() * Math.PI * 2;
        return
      }
      let o = Math.min(1, (z.nacenHasta - e.rho) / .4),
        s = e.rho * r.radio,
        c = r.z + Math.sin(e.ang) * s,
        l = Math.max(1, Math.round(2 * v(c))),
        u = a - i * .08,
        d = _(r.x + Math.cos(u) * (s + 3), r.z + Math.sin(u) * (s + 3), n);
      this.trazo.rect(Math.round(d.sx), Math.round(d.sy), l, l).fill({
        color: ta.estela,
        alpha: o * .55
      });
      let f = _(r.x + Math.cos(e.ang) * s, c, n);
      this.trazo.rect(Math.round(f.sx), Math.round(f.sy), l, l).fill({
        color: ta.mota,
        alpha: o * .9
      })
    }
    cambio(e, t, n) {
      for (let r = 0; r < B.motas; r++) {
        let i = r / B.motas * Math.PI * 2 + this.azar() * .4,
          a = Math.cos(i),
          o = Math.sin(i);
        if (n) {
          let n = B.radio / B.traga;
          this.soplos.push({
            x: e + a * B.radio,
            z: t + o * B.radio,
            vx: -a * n,
            vz: -o * n,
            vy: 0,
            dura: B.traga,
            t: 0
          })
        } else {
          let n = B.abre * (.6 + this.azar() * .6);
          this.soplos.push({
            x: e + a * 6,
            z: t + o * 6,
            vx: a * n,
            vz: o * n,
            vy: B.sube * (.5 + this.azar()),
            dura: B.sale,
            t: 0
          })
        }
      }
    }
    soplar(e, t, n) {
      e.t += t, e.x += e.vx * t, e.z += e.vz * t;
      let r = Math.min(1, e.t / e.dura),
        i = v(e.z),
        a = _(e.x, e.z, n),
        o = Math.max(1, Math.round((e.vy > 0 ? 2 + 2 * r : 3 - 2 * r) * i)),
        s = e.vy > 0 && r > .5 ? ta.estela : ta.mota;
      this.trazo.rect(Math.round(a.sx - o / 2), Math.round(a.sy - e.vy * e.t * i - o / 2), o, o).fill({
        color: s,
        alpha: (1 - r) * .9
      })
    }
  };

function PRpartesEmboscada(e, t, n, r, i, a) {
  return [new na(e, r)]
}

export default {
  id: "emboscada",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "emboscada",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 12,
    region: "johto",
    obstaculos: [
      { tipo: "muro", forma: { forma: "circulo", x: -64, z: 330, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: 64, z: 150, radio: 16 } },
      { tipo: "sombra", forma: { forma: "circulo", x: -150, z: 384, radio: 46 } },
      { tipo: "sombra", forma: { forma: "circulo", x: 150, z: 96, radio: 46 } },
      { tipo: "sombra", forma: { forma: "circulo", x: -176, z: 110, radio: 42 } },
      { tipo: "sombra", forma: { forma: "circulo", x: 176, z: 370, radio: 42 } },
      { tipo: "sombra", forma: { forma: "circulo", x: 0, z: 240, radio: 34 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#3a3c40",
    carpeta: "emboscada",
    calcos: [],
    sueltas: [],
    porCodigo: { piso: "emboscada", pintura: 3818068, muros: { columna0: "columna", columna1: "columna" } },
    zonas: "zonas",
    muros: [{ sprite: "columna0", obstaculo: 0 }, { sprite: "columna1", obstaculo: 1 }],
    fisuras: { semilla: 51824, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-rocket",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "emboscada", paleta: [1053207, 1842983, 2501172, 3488327], oscuro: 395017, pintar: Ot }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "columna", receta: e => ie(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesEmboscada,
};
