// SANTUARIO (sinnoh): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { contorno as y, lienzo as _, punto as h, tono as d, azarDePunto as Jn, punto as w, ruidoFractal as C, tono as S } from "/js/arenas/common/pixels.js";
import { PR_tex_Ir } from "/js/arenas/common/art-base.js";
import { t as T } from "/js/game/textures.js";
import { ft as Tt } from "/js/game/shape-bounds.js";
import { ja as __2, ka as v } from "/js/rules/regions.js";
import { s as w_2 } from "/js/engine/filter.js";

var G = [1380636, 2761780, 4143184, 5919344];

var Mr = [9076368, 13155524, 15261916, 16447214];

var Nr = {
    borde: 13788714,
    medio: 16758856,
    centro: 16774344
  };

var Pr = new Set(Object.values(Nr));

var Fr = 58;

var Ir = [{
    dx: -9,
    alto: 44
  }, {
    dx: 0,
    alto: 52
  }, {
    dx: 9,
    alto: 44
  }];

function Lr(e) {
  let t = Math.max(-1, Math.min(1, e));
  return Math.max(0, Math.min(1, .42 - .36 * t + .22 * Math.sqrt(1 - t * t)))
}

function Rr(e, t, n, r, i, a = 0) {
  let o = n / 2;
  for (let n = r; n <= i; n++)
    for (let r = Math.ceil(t - o); r < t + o; r++) h(e, r, n, d(G, Lr((r + .5 - t) / o) + a, r, n))
}

function zr(e, t, n, r, i) {
  for (let r = Math.ceil(t - i / 2 - 1); r < t + i / 2 + 1; r++) h(e, r, n, G[2]);
  h(e, Math.floor(t - i / 2 - 1), n + 1, G[1]), h(e, Math.floor(t + i / 2), n + 1, G[1]);
  let a = i / 2;
  for (let i = n - r; i < n; i++)
    for (let o = Math.ceil(t - a); o < t + a; o++) {
      let s = (o + .5 - t) / a,
        c = o === Math.ceil(t + a) - 1 && i > n - r + 2 && i < n - r + 6;
      h(e, o, i, d(Mr, Lr(s) + .35 - (c ? .25 : 0), o, i))
    }
  h(e, Math.floor(t), n - r - 1, G[0]);
  let o = n - r - 6;
  for (let n = 0; n < 5; n++)
    for (let r = -1; r <= 1; r++) {
      if (n === 0 && r !== 0) continue;
      let i = r === 0 && n >= 2,
        a = n <= 1 || r !== 0 && n === 4;
      h(e, Math.floor(t) + r, o + n, a ? Nr.borde : i ? Nr.centro : Nr.medio)
    }
}

function Br(e) {
  let t = Math.max(24, e + 8),
    n = _(t, Fr),
    r = t / 2;
  Rr(n, r, e, 55, 57, -.1), Rr(n, r, e * .6, 53, 54, .15), Rr(n, r, 3, 21, 52), Rr(n, r, 5, 35, 38, .2);
  for (let e of [-1, 1])
    for (let t = 0; t <= 9; t++) {
      let i = t / 9,
        a = r + e * (.5 + t),
        o = 33 - Math.round(i * i * 11);
      h(n, Math.floor(a), o, G[2]), h(n, Math.floor(a), o + 1, G[1])
    }
  let i = Ir;
  for (let e of i) zr(n, r + e.dx, 57 - (e.alto - 10), 7, e.dx === 0 ? 5 : 4);
  return y(n, G[0], e => !Pr.has(e)), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

var Pj = [1708834, 2365999, 2957627, 3878220];

var Fj = 920084;

var Ij = {
    color: 5917298,
    luz: 8022166
  };

var Lj = 200;

var Rj = 100;

function zj(e, t) {
  let n = C(24090, Lj, 40, 3),
    r = C(24091, Lj, 24, 3),
    i = C(24092, Lj, 9, 2);
  for (let a = 0; a < Lj; a++)
    for (let o = 0; o < Lj; o++) {
      let s = o % Rj === 0 || a % Rj === 0,
        c = o % Rj === 1 || a % Rj === 1;
      if (s) {
        w(e, o, a, t[0]);
        continue
      }
      let l = .3 + (Math.floor(o / Rj) + 2 * Math.floor(a / Rj)) * .06 + (n(o, a) - .5) * .5 + (Jn(o, a, 24093) - .5) * .1 + (c ? .18 : 0),
        u = Math.abs(r(o, a) - .5),
        d = Math.abs(i(o, a) - .5);
      u < .012 ? w(e, o, a, Jn(o, a, 24094) < .3 ? Ij.luz : Ij.color) : u < .03 || d < .006 ? w(e, o, a, S(t, Math.min(1, l + .45), o, a)) : w(e, o, a, S(t, l, o, a))
    }
}

var PR_seg_vp = {
  halo: .2,
  charco: .95,
  color: 16756824,
  alfaHalo: .8,
  alfaCharco: .42
};

var PR_seg__p = 10001;

var PR_seg_yp = {
  lenta: 1.9,
  rapida: 8.1,
  hondo: .22,
  parpadeo: 2.8
};

var PR_seg_bp = {
  porSegundo: .35,
  color: 16767120
};

var PR_seg_Sp = class {
  candelabros = [];
  fx;
  tiempo = 0;
  chispa = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = e => {
      let t = new w_2(T().glow);
      return t.anchor.set(.5), t.blendMode = `add`, t.tint = PR_seg_vp.color, e.addChild(t), t
    };
    e.forEach((e, r) => {
      let a = Tt(e.forma),
        o = PR_tex_Ir.map((e, t) => {
          let o = i(n);
          return o.zIndex = PR_seg__p, {
            en: {
              x: a.x + e.dx,
              z: a.z
            },
            alto: e.alto,
            halo: o,
            fase: r * 2.3 + t * 1.1,
            baja: 0
          }
        });
      this.candelabros.push({
        apoyo: a,
        llamas: o,
        charco: i(t)
      })
    })
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    for (let n of this.candelabros) {
      let r = 0;
      for (let i of n.llamas) {
        i.baja <= 0 && Math.random() < t / PR_seg_yp.parpadeo && (i.baja = .06 + Math.random() * .06), i.baja = Math.max(0, i.baja - t);
        let n = this.tiempo + i.fase,
          a = 1 - PR_seg_yp.hondo * (.5 + .5 * Math.sin(n * PR_seg_yp.lenta * Math.PI * 2)) * (.6 + .4 * Math.sin(n * PR_seg_yp.rapida * Math.PI * 2)) - (i.baja > 0 ? .3 : 0);
        r += a;
        let o = __2(i.en.x, i.en.z, e),
          s = v(i.en.z);
        i.halo.position.set(o.sx, o.sy - i.alto * s), i.halo.scale.set(PR_seg_vp.halo * s * (.9 + .1 * a)), i.halo.alpha = PR_seg_vp.alfaHalo * a, this.chispa -= t * PR_seg_bp.porSegundo, this.chispa <= 0 && (this.chispa += 1, this.chispear(o.sx, o.sy - i.alto * s, s))
      }
      let i = r / n.llamas.length,
        a = __2(n.apoyo.x, n.apoyo.z, e),
        o = v(n.apoyo.z),
        s = PR_seg_vp.charco * o * (.95 + .05 * i);
      n.charco.position.set(a.sx, a.sy), n.charco.scale.set(s, s * .5), n.charco.alpha = PR_seg_vp.alfaCharco * i
    }
  }
  chispear(e, t, n) {
    let r = T();
    this.fx.particles.burst(1, () => ({
      texture: r.spark,
      x: e + (Math.random() - .5) * 3 * n,
      y: t,
      vx: (Math.random() - .5) * 10 * n,
      vy: -(14 + Math.random() * 16) * n,
      drag: .5,
      life: .5 + Math.random() * .4,
      scaleFrom: .05 * n,
      scaleTo: .02 * n,
      alphaFrom: 1,
      alphaTo: 0,
      tint: PR_seg_bp.color,
      blend: `add`,
      depthScale: n
    }))
  }
  destroy() {
    for (let e of this.candelabros) {
      for (let t of e.llamas) t.halo.destroy();
      e.charco.destroy()
    }
  }
};

var PR_seg_xp = {
  porSegundo: .9,
  velocidad: 9,
  vida: [5, 8],
  alfa: .11,
  colores: [6961806, 5122672, 9066164]
};

var PR_seg_Cp = class {
  mapa;
  fx;
  cuenta = .5;
  constructor(e, t) {
    this.mapa = e, this.fx = t
  }
  update(e, t) {
    if (this.cuenta -= t * PR_seg_xp.porSegundo, this.cuenta > 0) return;
    this.cuenta += 1;
    let n = Math.random() < .5 ? -1 : 1,
      r = 30 + Math.random() * (this.mapa.depth - 60),
      i = -n * (this.mapa.halfWidth - 20),
      a = __2(i, r, e),
      o = v(r),
      s = T(),
      c = PR_seg_xp.vida[0] + Math.random() * (PR_seg_xp.vida[1] - PR_seg_xp.vida[0]),
      l = PR_seg_xp.colores[Math.floor(Math.random() * PR_seg_xp.colores.length)] ?? PR_seg_xp.colores[0];
    this.fx.smoke.burst(1, () => ({
      texture: s.puff,
      x: a.sx,
      y: a.sy - (10 + Math.random() * 14) * o,
      vx: n * PR_seg_xp.velocidad * o * (.8 + Math.random() * .4),
      vy: -(1 + Math.random() * 2) * o,
      drag: 0,
      life: c,
      scaleFrom: .9 * o,
      scaleTo: 1.6 * o,
      alphaFrom: PR_seg_xp.alfa,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * .2,
      tint: l,
      depthScale: o
    }))
  }
};

function PRpartesVelas(e, t, n, r, i, a) {
  let c = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `candelabro`).flatMap(t => e.obstaculos[t.obstaculo] ?? []);
  if (c.length === 0) return [];
  let o = new PR_seg_Sp(c, r, i, a),
    s = new PR_seg_Cp(e, a);
  return [{
    update: (e, t) => {
      o.update(e, t), s.update(e, t)
    },
    destroy: () => o.destroy()
  }]
}

export default {
  id: "velas",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "velas",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 3,
    region: "sinnoh",
    // luces: the candelabra; whoever stands within "luz" of one is seen clearly through the fog
    niebla: { nitido: 280, silueta: 380, luces: [{ x: -160, z: 410 }, { x: 160, z: 70 }, { x: -160, z: 70 }, { x: 160, z: 410 }], luz: 55 },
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
    butacas: "#2e2a34",
    carpeta: "velas",
    porCodigo: {
      piso: "marmol",
      pintura: 5913712,
      muros: {
        candelabro0: "candelabro",
        candelabro1: "candelabro",
        candelabro2: "candelabro",
        candelabro3: "candelabro"
      }
    },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [
      { sprite: "candelabro0", obstaculo: 0 },
      { sprite: "candelabro1", obstaculo: 1 },
      { sprite: "candelabro2", obstaculo: 2 },
      { sprite: "candelabro3", obstaculo: 3 }
    ],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 24090, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-giovanni",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "marmol", paleta: Pj, oscuro: Fj, pintar: zj }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "candelabro", receta: e => Br(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesVelas,
};
