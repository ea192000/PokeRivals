// PENUMBRA (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import GT from "/js/arenas/common/painters/boards.js";
import { contorno as y, lienzo as _, punto as h, tono as d } from "/js/arenas/common/pixels.js";
import { t as T } from "/js/game/textures.js";
import { ft as Tt } from "/js/game/shape-bounds.js";
import { ja as __2, ka as v } from "/js/rules/regions.js";
import { s as w } from "/js/engine/filter.js";

var gr = [1973796, 3947588, 5921380, 8158342];

var _r = {
    borde: 13793834,
    medio: 16758862,
    centro: 16773312
  };

var vr = new Set(Object.values(_r));

var yr = 36;

function br(e) {
  let t = Math.max(-1, Math.min(1, e));
  return Math.max(0, Math.min(1, .45 - .38 * t + .2 * Math.sqrt(1 - t * t)))
}

function W(e, t, n, r, i, a = 0) {
  let o = n / 2;
  for (let n = r; n <= i; n++)
    for (let r = Math.ceil(t - o); r < t + o; r++) h(e, r, n, d(gr, br((r + .5 - t) / o) + a, r, n))
}

function xr(e) {
  let t = Math.max(16, e),
    n = _(t, yr),
    r = t / 2;
  W(n, r, t * .9, 32, 35, -.05), W(n, r, t * .7, 31, 31, .25), W(n, r, t * .3, 20, 30), W(n, r, t * .72, 17, 19, .1), W(n, r, t * .6, 8, 16);
  let i = {
    x0: Math.round(r - 3),
    y0: 9
  };
  for (let e = 0; e < 5; e++)
    for (let t = 0; t < 6; t++) {
      let r = t === 0 || t === 5 || e === 0 || e === 4,
        a = (t === 2 || t === 3) && (e === 2 || e === 3);
      h(n, i.x0 + t, i.y0 + e, r ? _r.borde : a ? _r.centro : _r.medio)
    }
  for (let e = 0; e < 4; e++) W(n, r, t * (1 - e * .2), 7 - e, 7 - e, .3 - e * .12);
  return h(n, 0, 6, gr[2]), h(n, t - 1, 6, gr[1]), W(n, r, 4, 1, 3, .2), y(n, gr[0], e => !vr.has(e)), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

var PR_seg_Ps = {
  halo: .42,
  charco: .85,
  color: 16754768,
  alfaHalo: .85,
  alfaCharco: .5
};

var PR_seg_Ns = 10001;

var PR_seg_Fs = {
  lenta: 1.7,
  rapida: 7.3,
  hondo: .18,
  parpadeo: 3.5
};

var PR_seg_Is = class {
  faroles = [];
  tiempo = 0;
  constructor(e, t, n) {
    let r = e => {
      let t = new w(T().glow);
      return t.anchor.set(.5), t.blendMode = `add`, t.tint = PR_seg_Ps.color, e.addChild(t), t
    };
    e.forEach((e, i) => {
      let a = r(n);
      a.zIndex = PR_seg_Ns, this.faroles.push({
        apoyo: Tt(e.forma),
        halo: a,
        charco: r(t),
        fase: i * 2.3,
        baja: 0
      })
    })
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    for (let n of this.faroles) {
      n.baja <= 0 && Math.random() < t / PR_seg_Fs.parpadeo && (n.baja = .08 + Math.random() * .06), n.baja = Math.max(0, n.baja - t);
      let r = this.tiempo + n.fase,
        i = 1 - PR_seg_Fs.hondo * (.5 + .5 * Math.sin(r * PR_seg_Fs.lenta * Math.PI * 2)) * (.6 + .4 * Math.sin(r * PR_seg_Fs.rapida * Math.PI * 2)) - (n.baja > 0 ? .25 : 0),
        a = __2(n.apoyo.x, n.apoyo.z, e),
        o = v(n.apoyo.z);
      n.halo.position.set(a.sx, a.sy - 24 * o), n.halo.scale.set(PR_seg_Ps.halo * o * (.92 + .08 * i)), n.halo.alpha = PR_seg_Ps.alfaHalo * i;
      let s = PR_seg_Ps.charco * o * (.95 + .05 * i);
      n.charco.position.set(a.sx, a.sy), n.charco.scale.set(s, s * .5), n.charco.alpha = PR_seg_Ps.alfaCharco * i
    }
  }
  destroy() {
    for (let e of this.faroles) e.halo.destroy(), e.charco.destroy()
  }
};

function PRpartesPenumbra(e, t, n, r, i, a) {
  let l = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `farol`).flatMap(t => e.obstaculos[t.obstaculo] ?? []);
  if (l.length === 0) return [];
  let o = new PR_seg_Is(l, r, i);
  return [{
    update: (e, t) => o.update(e, t),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "penumbra",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "penumbra",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 2,
    region: "hoenn",
    // luces: the lanterns; whoever stands within "luz" of one is seen clearly through the fog
    niebla: { nitido: 300, silueta: 400, luces: [{ x: -160, z: 410 }, { x: 160, z: 70 }, { x: -160, z: 70 }, { x: 160, z: 410 }], luz: 55 },
    dibujo: "dojo",
    obstaculos: [
      { tipo: "muro", forma: { forma: "circulo", x: -160, z: 410, radio: 10 } },
      { tipo: "muro", forma: { forma: "circulo", x: 160, z: 70, radio: 10 } },
      { tipo: "muro", forma: { forma: "circulo", x: -160, z: 70, radio: 10 } },
      { tipo: "muro", forma: { forma: "circulo", x: 160, z: 410, radio: 10 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#8a5a36",
    carpeta: "penumbra",
    porCodigo: {
      piso: "dojo-oscuro",
      pintura: 5905434,
      muros: { farol0: "farol", farol1: "farol", farol2: "farol", farol3: "farol" }
    },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [
      { sprite: "farol0", obstaculo: 0 },
      { sprite: "farol1", obstaculo: 1 },
      { sprite: "farol2", obstaculo: 2 },
      { sprite: "farol3", obstaculo: 3 }
    ],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 53428, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-sabrina",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "dojo-oscuro", paleta: [5323813, 6244657, 6508086, 6837051], oscuro: 3942680, pintar: GT }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "farol", receta: e => xr(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesPenumbra,
};
