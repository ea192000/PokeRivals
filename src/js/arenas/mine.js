// MINA (sinnoh): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { azarConSemilla as a, azarDePunto as N, contorno as A, leer as R, lienzo as D, punto as O, ruidoFractal as L, tono as P } from "/js/arenas/common/pixels.js";
import { t as T } from "/js/game/textures.js";
import { Ra as h, Ja as m } from "/js/rules/regions.js";
import { PR_tex_Hi, PR_ens_xl, PR_ens_vl, PR_ens_bl } from "/js/arenas/common/art-base.js";
import * as arteRoca from "/js/arenas/common/images/rock.js";

var z = [1710364, 2894382, 4012608, 5328214];

var B = 855055;

var V = 200;

var H = {
    ancho: 50,
    alto: 25
  };

function U(e, t) {
  let n = L(20896, V, 8, 2),
    r = L(20897, V, 25, 3),
    i = a(20898),
    o = V / H.alto,
    s = V / H.ancho,
    c = Array.from({
      length: o * s
    }, () => .34 + i() * .22);
  for (let i = 0; i < V; i++)
    for (let a = 0; a < V; a++) {
      let o = Math.floor(i / H.alto),
        l = (a + o % 2 * (H.ancho / 2)) % H.ancho,
        u = i % H.alto,
        d = (c[o * s + Math.floor((a + o % 2 * (H.ancho / 2)) % V / H.ancho)] ?? .45) + (n(a, i) - .5) * .3 + (N(a, i, 20899) - .5) * .1;
      l === 0 || u === 0 ? d = .02 : (l === 1 || u === 1) && (d = Math.min(.99, d + .2));
      let f = Math.abs(r(a, i) - .5);
      f < .018 && (d = N(a, i, 20900) < .12 && f < .006 ? .99 : .02), O(e, a, i, P(t, d, a, i, .4))
    }
}

var W = [1448222, 2369840, 3422788, 5002595];

var G = 9417420;

var le = 6977672;

var ue = [526346, 1315607, 2105124, 3026227];

var fe = 7105138;

var K = {
    cuerpo: 1974566,
    aro: 5923952,
    eje: 9082532
  };

var pe = 658189;

var q = {
    alto: 38,
    carga: 9,
    ruedas: 7
  };

function J(e) {
  let t = q.alto,
    n = D(e, t),
    r = q.carga,
    i = t - q.ruedas,
    a = Math.round(e * .08);
  for (let t = r; t < i; t++) {
    let o = (t - r) / (i - r),
      s = Math.round(a * o);
    for (let i = s; i < e - s; i++) {
      let a = i === s + 2 || i === e - s - 3 || (t - r) % 7 == 3,
        c = a && (i + t) % 4 == 0,
        l = P(W, .72 - o * .5 - (i - s) / e * .25 + (N(i, t, 23136) - .5) * .08, i, t);
      a && (l = c ? le : W[1]), t === r && i > s && (l = G), i === s && t < r + 4 && (l = G), O(n, i, t, l)
    }
  }
  return me(n, e, r), he(n, e, i, t), A(n, pe, e => e !== G), {
    lienzo: n,
    pieX: Math.floor(e / 2),
    baseAncho: e
  }
}

function me(e, t, n) {
  let r = (t - 1) / 2;
  for (let i = 0; i < n + 2; i++)
    for (let a = 3; a < t - 3; a++) {
      let o = (a - r) / (t / 2 - 3),
        s = n - Math.round((1 - o * o) * n * .95) + Math.round((N(a, 0, 23137) - .5) * 2);
      if (i < s) continue;
      let c = .25 + N(Math.floor(a / 3), Math.floor(i / 2), 23138) * .6 - (i - s) * .06 + (a % 3 == 0 ? .15 : 0),
        l = N(a, i, 23139) < .05 && i < n;
      O(e, a, i, l ? fe : P(ue, c, a, i, .6))
    }
}

function he(e, t, n, r) {
  let i = (r - n) / 2,
    a = n + i;
  for (let o of [Math.round(t * .25), Math.round(t * .75)])
    for (let t = n; t < r; t++)
      for (let n = o - i; n <= o + i; n++) {
        let r = Math.hypot(n - o, t - a);
        r > i || O(e, n, t, r > i - 1.2 ? K.aro : r < 1.5 ? K.eje : K.cuerpo)
      }
  for (let n = Math.round(t * .25); n <= Math.round(t * .75); n++) O(e, n, Math.round(a), K.eje)
}

var Y = {
    periodo: 16,
    alto: 14,
    durmiente: 4
  };

var ge = [2037008, 3351578, 4666404, 5915952];

var X = {
    luz: 10135220,
    cuerpo: 5923952,
    sombra: 2303789
  };

function _e() {
  let e = D(Y.periodo, Y.alto);
  for (let t = 1; t < Y.alto - 1; t++)
    for (let n = 2; n < 2 + Y.durmiente; n++) O(e, n, t, P(ge, .55 - (n - 2) * .12 + (N(n, t, 23152) - .5) * .2, n, t));
  for (let t of [3, Y.alto - 5])
    for (let n = 0; n < Y.periodo; n++) O(e, n, t, X.luz), O(e, n, t + 1, X.cuerpo), O(e, n, t + 2, X.sombra);
  return e
}

var Z = [4867660, 6183520, 7630710, 9077900, 6969932];

var Q = 1118228;

var $ = {
    adentro: .42,
    borde: 4
  };

function ve(e, t) {
  let n = Math.ceil(e + $.borde) * 2 + 2,
    r = D(n, n),
    i = (n - 1) / 2;
  for (let a = 0; a < n; a++)
    for (let o = 0; o < n; o++) {
      let n = Math.hypot(o - i, a - i),
        s = n < e ? 1 : Math.max(0, 1 - (n - e) / $.borde);
      if (N(o, a, t) > $.adentro * s * s) continue;
      let c = Z[Math.floor(N(o, a, t + 1) * Z.length)] ?? Z[0] ?? 0,
        l = N(o, a, t + 2) < .12;
      O(r, o, a, c), l ? (O(r, o + 1, a, c), O(r, o, a + 1, c), O(r, o + 1, a + 1, Q), O(r, o + 2, a + 1, Q)) : O(r, o + 1, a + 1, Q)
    }
  return r
}
// Cave rock (piece "roca-de-cueva", on the centre of each stone puddle): copy of the recipe of TORRE's piece table
var PR_cueva = {
  paleta: [989216, 1977914, 3426394, 5795978],
  contorno: 528406,
  alto: .85,
  semilla: 27662,
  filo: null,
  mojado: .22,
  // foot buried in the gravel of the puddle
  espuma: !0,
  // half height of the round base, as a part of half the width
  base: .4
};

var PR_tex_Er = (() => {
  let e = [-.62, -.58, .53],
    t = Math.hypot(...e);
  return [e[0] / t, e[1] / t, e[2] / t]
})();
function PR_tex_Or(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) {
      if (R(e, r, t) < 0) continue;
      let i = (n, i) => R(e, r + n, t + i) < 0;
      (i(1, 0) || i(-1, 0) || i(0, 1) || i(0, -1)) && n.push({
        x: r,
        y: t,
        luz: i(-1, 0) || i(0, -1)
      })
    }
  for (let r of n) {
    let n = r.y < e.alto * .7;
    t.filo !== null && r.luz && n ? O(e, r.x, r.y, t.filo) : O(e, r.x, r.y, t.contorno)
  }
}
var PR_tex_wr = 12573934;
function PR_tex_Ar(e, t, n) {
  let r = [...n].sort((e, t) => t.v - e.v).slice(0, Math.floor(n.length * t.mojado));
  for (let n of r) N(n.x, n.y, t.semilla + 9) < .3 && R(e, n.x, n.y) !== t.contorno && O(e, n.x, n.y, PR_tex_wr)
}

// Foot buried in the gravel: the lowest pixels of each column (they follow the round base) take the colours of the
// stone puddle around it, fewer the higher they are, so the rock melts into the floor
var PR_pie = [.6, .4, .2];

function PR_tex_jr(e, t, n) {
  for (let r = 0; r < t; r++) {
    let a = n - 1;
    for (; a >= 0 && R(e, r, a) < 0;) a--;
    PR_pie.forEach((t, n) => {
      let i = a - n;
      i < 0 || R(e, r, i) < 0 || N(r, i, 24074) >= t || O(e, r, i, Z[Math.floor(N(r, i, 24075) * (Z.length - 1))] ?? Z[0])
    })
  }
}

function PR_tex_Dr(t) {
  let n = PR_cueva,
    r = Math.max(8, Math.round(t)),
    i = Math.max(8, Math.round(t * n.alto)),
    a = D(r, i),
    o = r / 2,
    s = r / 2,
    c = i,
    l = [];
  for (let e = 0; e < i; e++)
    for (let t = 0; t < r; t++) {
      let r = (i - (e + .5)) / c,
        u = (t + .5 - o + r * r * s * .22) / s,
        f = r > .7 ? (r - .7) * .9 : 0,
        p = (N(Math.floor((t + 2) / 4), Math.floor((e + 1) / 4), n.semilla) - .5) * .3,
        m = u * u + r * r + f;
      if (m > 1 + p) continue;
      // Round base: the rock stands on the front half of an ellipse of the floor, not on a flat line
      let PRux = (t + .5 - o) / o,
        PRalBorde = i - e - .5 - o * n.base * (1 - Math.sqrt(Math.max(0, 1 - PRux * PRux)));
      if (PRalBorde < 0) continue;
      let _ = Math.sqrt(Math.max(0, 1 - Math.min(1, m))),
        v = Math.max(0, u * PR_tex_Er[0] - r * PR_tex_Er[1] + _ * PR_tex_Er[2]),
        y = (N(Math.floor(t / 4), Math.floor(e / 3), n.semilla + 1) - .5) * .22,
        b = PRalBorde < 3 ? -.25 : 0,
        x = Math.max(0, Math.min(1, .12 + v * .85 + y + b));
      O(a, t, e, P(n.paleta, x, t, e, .8)), l.push({
        x: t,
        y: e,
        v: x
      })
    }
  return PR_tex_Or(a, n), n.mojado > 0 && PR_tex_Ar(a, n, l), n.espuma && PR_tex_jr(a, r, i), {
    lienzo: a,
    pieX: Math.floor(o),
    baseAncho: Math.round(t)
  }
}

var PR_map_Mt = [415, 65];

var PR_seg_Ef = class {
  malla;
  constructor(e, t) {
    let n = PR_tex_Hi(texturas.durmientes()),
      r = PR_map_Mt.flatMap(t => PR_ens_xl({
        a: `x`,
        eje: t,
        altoTex: texturas.vias.alto,
        filaEje: texturas.vias.alto / 2
      }, -e.halfWidth, e.halfWidth, texturas.vias.periodo));
    this.malla = new PR_ens_vl(n, r), t.addChild(this.malla.mesh)
  }
  update(e) {
    this.malla.update(e)
  }
  destroy() {
    this.malla.mesh.destroy()
  }
};

var PR_seg_Tf = {
  porSegundo: 9,
  minVelocidad: 20,
  tint: 10129544,
  alpha: .32
};

var PR_seg_Df = class {
  mallas = [];
  mapa;
  fx;
  antes = new WeakMap;
  polvo = new WeakMap;
  constructor(e, t, n) {
    this.mapa = e, this.fx = n, e.obstaculos.forEach((e, n) => {
      if (e.tipo !== `charco` || e.forma.forma !== `circulo`) return;
      let r = PR_ens_bl(PR_tex_Hi(texturas.charco(e.forma.radio, 27152 + n * 23)), h(e.forma));
      this.mallas.push(r), t.addChild(r.mesh)
    })
  }
  update(e, t, n) {
    for (let t of this.mallas) t.update(e);
    for (let e of n) !e.isAlive || e.altura >= 6 || e.estado !== `suelo` || this.levantarPolvo(e, t)
  }
  levantarPolvo(e, t) {
    let n = this.antes.get(e);
    if (this.antes.set(e, {
        x: e.x,
        z: e.z
      }), !n || m(this.mapa, e.pos) >= 1 || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < PR_seg_Tf.minVelocidad) return;
    let r = (this.polvo.get(e) ?? 0) + t * PR_seg_Tf.porSegundo,
      i = e.feetScreenPoint,
      a = e.depthScale,
      o = T();
    for (; r >= 1;) --r, this.fx.smoke.burst(1, () => ({
      texture: o.puff,
      x: i.x + (Math.random() - .5) * 14 * a,
      y: i.y - Math.random() * 3 * a,
      vx: (Math.random() - .5) * 24 * a,
      vy: -(10 + Math.random() * 14) * a,
      drag: 1.6,
      life: .5 + Math.random() * .3,
      scaleFrom: .16 * a,
      scaleTo: .42 * a,
      alphaFrom: PR_seg_Tf.alpha,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.5,
      tint: PR_seg_Tf.tint,
      depthScale: a
    }));
    this.polvo.set(e, r)
  }
  destroy() {
    for (let e of this.mallas) e.mesh.destroy()
  }
};

function PRpartesMina(e, t, n, r, i, a) {
  let o = [];
  {
    let t = new PR_seg_Ef(e, r),
      n = new PR_seg_Df(e, r, a);
    o.push({
      update: e => t.update(e),
      destroy: () => t.destroy()
    }), o.push({
      update: (e, t, r) => n.update(e, t, r),
      destroy: () => n.destroy()
    })
  }
  return o
}

export default {
  id: "mina",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "mina",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 1,
    region: "sinnoh",
    dibujo: "roca",
    obstaculos: [
      { tipo: "muro", forma: { forma: "capsula", x1: -180.5, z1: 372, x2: -159.5, z2: 372, radio: 23.5 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 166.2, z1: 108, x2: 173.8, z2: 108, radio: 25.2 } },
      // The two carts: whoever walks against one of their ends pushes them along the rails (speed: px per second). They stop
      // at min / max, before the edge, so that there is room to get behind and push them back
      { tipo: "muro", rail: { speed: 24, min: -344, max: 344 }, forma: { forma: "rect", xMin: 20, xMax: 64, zMin: 404, zMax: 426 } },
      { tipo: "muro", rail: { speed: 24, min: -344, max: 344 }, forma: { forma: "rect", xMin: -64, xMax: -20, zMin: 54, zMax: 76 } },
      { tipo: "charco", factor: 0.8, forma: { forma: "circulo", x: -120, z: 130, radio: 38 } },
      { tipo: "charco", factor: 0.8, forma: { forma: "circulo", x: 120, z: 350, radio: 38 } },
      { tipo: "charco", factor: 0.8, forma: { forma: "circulo", x: 0, z: 240, radio: 34 } },
      { tipo: "muro", forma: { forma: "circulo", x: -120, z: 130, radio: 20 } },
      { tipo: "muro", forma: { forma: "circulo", x: 120, z: 350, radio: 20 } },
      { tipo: "muro", forma: { forma: "circulo", x: 0, z: 240, radio: 18 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#7c776e",
    carpeta: "roca",
    porCodigo: {
      piso: "mina",
      pintura: 13222580,
      muros: { vagoneta0: "vagoneta", vagoneta1: "vagoneta", cueva0: "roca-de-cueva", cueva1: "roca-de-cueva", cueva2: "roca-de-cueva" },
      imagenes: ["penasco1", "penasco2", "piedras", "piedras2", "piedras3", "piedras4"],
      recolor: {
        penasco1: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
        penasco2: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
        piedras: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
        piedras2: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
        piedras3: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
        piedras4: [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880]
      }
    },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [
      { sprite: "penasco1", obstaculo: 0 },
      { sprite: "penasco2", obstaculo: 1 },
      { sprite: "vagoneta0", obstaculo: 2 },
      { sprite: "vagoneta1", obstaculo: 3 },
      { sprite: "cueva0", obstaculo: 7 },
      { sprite: "cueva1", obstaculo: 8 },
      { sprite: "cueva2", obstaculo: 9 }
    ],
    calcos: [],
    fisuras: { semilla: 20901, sueltas: 4, alPie: 1 },
    sueltas: [
      { textura: "piedras", cantidad: 2, semilla: 40222, separacion: 140 },
      { textura: "piedras2", cantidad: 2, semilla: 40239, separacion: 140 },
      { textura: "piedras3", cantidad: 2, semilla: 40240, separacion: 140 },
      { textura: "piedras4", cantidad: 1, semilla: 40257, separacion: 140 }
    ],
    sinnoh: { mina: true }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-brock",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "mina", paleta: z, oscuro: B, pintar: U }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "vagoneta", receta: e => J(e) }, { nombre: "roca-de-cueva", receta: e => PR_tex_Dr(e) }],
  // Art that is not drawn by code (folder "roca" of decorado.carpeta, shared): layers and images
  arte: { carpeta: "roca", capas: arteRoca.CAPAS, imagenes: arteRoca.IMAGENES },
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesMina,
};

// Mine textures that the arena renderer uses (rails, sleepers, stone puddle)
const texturas = { vias: Y, durmientes: _e, charco: ve };
