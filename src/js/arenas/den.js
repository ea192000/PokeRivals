// GUARIDA (johto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import JT from "/js/arenas/common/painters/slabs.js";
import { punto as PRI_emb_d, leer as PRI_emb_l, azarDePunto as PRI_emb_o, tono as PRI_emb_p, lienzo as PRI_emb_u, azarConSemilla as st } from "/js/arenas/common/pixels.js";
import { Me as mn } from "/js/arenas/common/lava-shader.js";
import { PR_ens_yl as F, PR_ens_vl as P, PR_ens_bl as PRmallaPlana, PR_tex_Hi as PRtextura } from "/js/arenas/common/art-base.js";
import { l as PRcontenedor, s as PRsprite } from "/js/engine/filter.js";
import { prFaseHorario as PRfaseHorario } from "/js/game/curves.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, Ka as ee, Wa as re, ka as v } from "/js/rules/regions.js";

var L = {
    puntos: 48,
    semilla: 27280,
    sube: 46,
    vida: 1.6,
    colores: [16756800, 16742938, 16765024]
  };

var hi = {
    escala: .55,
    sube: .5,
    color: 16734744
  };

var gi = class {
    fx;
    lago;
    puntos;
    lejos;
    ritmo;
    pendientes = 0;
    constructor(e, t, n, r, i) {
      this.fx = i, this.ritmo = t.brasas;
      let a = n.piezas.lava,
        o = n.texturas.lava;
      if (a?.x0 !== void 0 && a.zMax !== void 0 && o) {
        let e = mn(o),
          t = new P(o, [F(a.x0, a.x0 + o.width, a.zMax - o.height, a.zMax)], e.shader);
        r.addChildAt(t.mesh, 0), this.lago = {
          malla: t,
          shader: e
        }
      } else this.lago = null;
      this.lejos = e.abismo === !0, this.puntos = _i(e, this.lejos ? t => re(e, t) && re(e, {
        x: t.x,
        z: t.z + 30
      }) : t => ee(e, t))
    }
    update(e, t) {
      if (this.lago && (this.lago.shader.avanzar(t), this.lago.malla.update(e)), this.puntos.length !== 0)
        for (this.pendientes += t * this.ritmo; this.pendientes >= 1; this.pendientes--) this.soltarBrasa(e)
    }
    soltarBrasa(e) {
      let t = this.puntos[Math.floor(Math.random() * this.puntos.length)];
      if (!t) return;
      let n = _(t.x + (Math.random() - .5) * 8, t.z + (Math.random() - .5) * 8, e),
        r = v(t.z) * (this.lejos ? hi.escala : 1),
        i = L.sube * (this.lejos ? hi.sube : 1) * (.7 + Math.random() * .6),
        a = this.lejos ? hi.color : L.colores[Math.floor(Math.random() * L.colores.length)] ?? 16742938;
      this.fx.particles.spawn({
        texture: T().spark,
        x: n.sx,
        y: n.sy,
        vx: (Math.random() - .5) * 14 * r,
        vy: -i * r,
        life: L.vida * (.7 + Math.random() * .6),
        scaleFrom: .07 * r,
        scaleTo: .02 * r,
        alphaFrom: .95,
        alphaTo: 0,
        tint: a,
        blend: `add`,
        depthScale: r
      })
    }
  };

function _i(e, t) {
  let n = st(L.semilla),
    r = [];
  for (let i = 0; r.length < L.puntos && i < L.puntos * 40; i++) {
    let i = {
      x: (n() * 2 - 1) * (e.halfWidth - 10),
      z: 10 + n() * (e.depth - 20)
    };
    t(i) && r.push(i)
  }
  return r
}

// Volcano (obstacle "volcan"): a lava vent that warns with embers and then erupts a column of fire (the
// structure of the geysers of GÉISERES, in fire)
var PR_volcan = {
  roca: [1445906, 2892326, 4733500, 7232602],
  lava: [5376004, 9185808, 14246942, 16752704, 16771488],
  semilla: 27731,
  alto: 150,
  sube: .14,
  cae: .3,
  nucleo: 1.3,
  halo: 3,
  humoQuieto: .8,
  humoAviso: 10,
  humoSopla: 30,
  brasasAviso: 10,
  brasasSopla: 60,
  arranque: 24
};

// The vent seen from above: a ring of dark rock with lava inside, hotter in the middle
function PRbocaDeVolcan(e) {
  let t = Math.ceil(e) * 2 + 2,
    n = PRI_emb_u(t, t),
    r = (t - 1) / 2;
  for (let i = 0; i < t; i++)
    for (let a = 0; a < t; a++) {
      let o = Math.hypot(a - r, i - r) + (PRI_emb_o(a >> 1, i >> 1, PR_volcan.semilla) - .5) * 2;
      if (o > e) continue;
      let s = PRI_emb_o(a, i, PR_volcan.semilla + 1);
      if (o > e * .62) {
        let c = .25 + (a + i < t ? .35 : 0) + (s - .5) * .3 - (o > e - 1.5 ? .2 : 0);
        PRI_emb_d(n, a, i, PRI_emb_p(PR_volcan.roca, Math.max(0, Math.min(1, c)), a, i, .6));
        continue
      }
      let c = 1 - o / (e * .62) * .75 + (s - .5) * .25;
      PRI_emb_d(n, a, i, PRI_emb_p(PR_volcan.lava, Math.max(0, Math.min(1, c)), a, i, .6))
    }
  return n
}

function PRluzDeVolcan(e, t) {
  let n = new PRsprite(e);
  return n.anchor.set(.5, 1), n.blendMode = `add`, n.tint = t, n.alpha = 0, n
}

var PRvolcanes = class {
  volcanes = [];
  fx;
  relojPropio = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = T();
    e.obstaculos.forEach(e => {
      if (e.tipo !== `volcan` || !e.horario || e.forma.forma !== `circulo`) return;
      let r = {
          x: e.forma.x,
          z: e.forma.z
        },
        a = PRmallaPlana(PRtextura(PRbocaDeVolcan(e.forma.radio)), r);
      t.addChild(a.mesh);
      let o = new PRcontenedor;
      o.zIndex = -r.z;
      let s = PRluzDeVolcan(i.glow, 16734750),
        c = PRluzDeVolcan(i.glow, 16765562),
        l = PRluzDeVolcan(i.disc, 16742442);
      l.anchor.set(.5, .5), o.addChild(s, c, l), n.addChild(o), this.volcanes.push({
        centro: r,
        radio: e.forma.radio,
        horario: e.horario,
        boca: a,
        columna: o,
        nucleo: c,
        halo: s,
        base: l,
        sopla: !1
      })
    })
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = n ?? this.relojPropio;
    for (let n of this.volcanes) this.actualizar(n, e, t, r)
  }
  actualizar(e, t, n, r) {
    let i = PRfaseHorario(e.horario, r),
      a = e.horario.dura ?? 0,
      o = i.fase === `aviso` ? 1 - i.falta / e.horario.aviso : 0,
      s = i.fase === `encendido` ? Math.min(1, i.hace / PR_volcan.sube) * Math.min(1, (a - i.hace) / PR_volcan.cae) : 0;
    if (i.fase === `encendido` && !e.sopla) {
      for (let n = 0; n < PR_volcan.arranque; n++) this.brasa(e, t, 1.3);
      for (let n = 0; n < 5; n++) this.humo(e.centro, t, .5, 2.4, e.radio * .6)
    }
    e.sopla = i.fase === `encendido`, e.boca.update(t), this.dibujarColumna(e, t, s, o);
    let c = i.fase === `encendido` ? PR_volcan.humoSopla * Math.max(.3, s) : PR_volcan.humoQuieto + o * PR_volcan.humoAviso;
    this.cada(c * n, () => this.humo(e.centro, t, .2 + o * .2 + s * .25, .6 + s * 2 + o * .5, e.radio * .5, s * PR_volcan.alto * .7)), i.fase === `encendido` ? this.cada(PR_volcan.brasasSopla * s * n, () => this.brasa(e, t, 1)) : o > .2 && this.cada(PR_volcan.brasasAviso * o * n, () => this.brasa(e, t, .3))
  }
  dibujarColumna(e, t, n, r) {
    let i = _(e.centro.x, e.centro.z, t),
      a = v(e.centro.z),
      o = 1 + Math.sin(this.relojPropio * 29 + e.centro.x) * .08;
    e.columna.position.set(i.sx, i.sy);
    let s = PR_volcan.alto * a * n,
      c = T().glow.width;
    e.nucleo.scale.set(e.radio * PR_volcan.nucleo * a * o / c, s * 1.2 / c), e.nucleo.alpha = .8 * n, e.halo.scale.set(e.radio * PR_volcan.halo * a / c, s / c), e.halo.alpha = .5 * n, e.base.scale.set(e.radio * 2.4 * a / c, e.radio * 1.1 * a / c), e.base.alpha = .2 + .35 * n + .3 * r, e.columna.visible = !0
  }
  cada(e, t) {
    let n = Math.floor(e);
    Math.random() < e - n && n++;
    for (let e = 0; e < n; e++) t()
  }
  humo(e, t, n, r, i = 6, a = 0) {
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
      tint: 3814444,
      depthScale: s
    }))
  }
  brasa(e, t, n) {
    let r = _(e.centro.x, e.centro.z, t),
      i = v(e.centro.z),
      a = T();
    this.fx.particles.burst(1, () => ({
      texture: a.glow,
      x: r.sx + (Math.random() - .5) * e.radio * .8 * i,
      y: r.sy - Math.random() * 10 * i * n,
      vx: (Math.random() - .5) * 90 * i * n,
      vy: -(200 + Math.random() * 160) * i * n,
      gravity: 520 * i,
      drag: .15,
      life: .55 + Math.random() * .45 * n,
      scaleFrom: .1 * i,
      scaleTo: .04 * i,
      alphaFrom: .95,
      alphaTo: .1,
      faceVelocity: !0,
      stretch: 1.6,
      tint: L.colores[Math.floor(Math.random() * L.colores.length)] ?? 16742938,
      blend: `add`,
      depthScale: i
    }))
  }
  destroy() {
    for (let e of this.volcanes) e.boca.mesh.destroy(), e.columna.destroy({
      children: !0
    })
  }
};

function PRpartesGuarida(e, t, n, r, i, a) {
  let o = new gi(e, t.guarida, n, r, a),
    PRvolcan = new PRvolcanes(e, r, i, a);
  return [{
    update: (e, t) => o.update(e, t)
  }, {
    update: (e, t, n, r) => PRvolcan.update(e, t, r),
    destroy: () => PRvolcan.destroy()
  }]
}
// Basalt pillar (piece "basalto"): copy of the recipe of TORRE's piece table
var PR_tex_Sr = {

  basalto: {

    paleta: [1445906, 2892326, 4733500, 7232602],

    contorno: 788489,

    alto: 2.2,

    semilla: 27165,

    // lit edge in the colour of the veins: dark, the "intermitente" glow lights it with them
    filo: 5906960,

    brasas: 3

  }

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

      if (PRI_emb_l(e, r, t) < 0) continue;

      let i = (n, i) => PRI_emb_l(e, r + n, t + i) < 0;

      (i(1, 0) || i(-1, 0) || i(0, 1) || i(0, -1)) && n.push({

        x: r,

        y: t,

        luz: i(-1, 0) || i(0, -1)

      })

    }

  for (let r of n) {

    let n = r.y < e.alto * .7;

    t.filo !== null && r.luz && n ? PRI_emb_d(e, r.x, r.y, t.filo) : PRI_emb_d(e, r.x, r.y, t.contorno)

  }

}

// Veins of cooled lava (dark red): the "intermitente" glow of the arena lights them up now and then
var PR_tex_Cr = [3806224, 5906960, 7219732];

function PR_tex_kr(e, t, n, r) {

  for (let i = 0; i < t.brasas; i++) {

    let a = Math.floor(n * (.25 + .5 * PRI_emb_o(i, 7, t.semilla))),

      o = Math.floor(r * (.2 + .2 * PRI_emb_o(i, 8, t.semilla))),

      s = Math.floor(r * (.25 + .25 * PRI_emb_o(i, 9, t.semilla)));

    for (let n = 0; n < s; n++) {

      let r = o + n;

      if (PRI_emb_o(i, r, t.semilla + 3) < .4 && (a += PRI_emb_o(i, r, t.semilla + 4) < .5 ? -1 : 1), PRI_emb_l(e, a, r) < 0 || PRI_emb_l(e, a - 1, r) < 0 || PRI_emb_l(e, a + 1, r) < 0) break;

      let c = n < 2 || n > s - 3 ? PR_tex_Cr[0] : n % 3 == 0 ? PR_tex_Cr[2] : PR_tex_Cr[1];

      PRI_emb_d(e, a, r, c)

    }

  }

}







function PR_tex_Dr(e, t) {

  let n = PR_tex_Sr[e],

    r = Math.max(8, Math.round(t)),

    i = Math.max(8, Math.round(t * n.alto)),

    a = PRI_emb_u(r, i),

    o = r / 2,

    s = r / 2,

    c = i;

  for (let e = 0; e < i; e++)

    for (let t = 0; t < r; t++) {

      let r = (i - (e + .5)) / c,

        u = (t + .5 - o + r * r * s * .22) / s,

        f = r > .7 ? (r - .7) * .9 : 0,

        p = (PRI_emb_o(Math.floor((t + 2) / 4), Math.floor((e + 1) / 4), n.semilla) - .5) * .3,

        m = u * u + r * r + f;

      if (m > 1 + p) continue;

      let _ = Math.sqrt(Math.max(0, 1 - Math.min(1, m))),

        v = Math.max(0, u * PR_tex_Er[0] - r * PR_tex_Er[1] + _ * PR_tex_Er[2]),

        y = (PRI_emb_o(Math.floor(t / 4), Math.floor(e / 3), n.semilla + 1) - .5) * .22,

        b = e >= i - 3 ? -.25 : 0,

        x = Math.max(0, Math.min(1, .12 + v * .85 + y + b));

      PRI_emb_d(a, t, e, PRI_emb_p(n.paleta, x, t, e, .8))

    }

  return PR_tex_Or(a, n), n.brasas > 0 && PR_tex_kr(a, n, r, i), {

    lienzo: a,

    pieX: Math.floor(o),

    baseAncho: Math.round(t)

  }

}

export default {
  id: "guarida",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "guarida",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 8,
    region: "johto",
    obstaculos: [
      { tipo: "lava", forma: { forma: "capsula", x1: -60, z1: 240, x2: 60, z2: 240, radio: 140 } },
      { tipo: "suelo", forma: { forma: "circulo", x: 0, z: 240, radio: 66 } },
      { tipo: "suelo", forma: { forma: "circulo", x: -134, z: 240, radio: 26 } },
      { tipo: "suelo", forma: { forma: "circulo", x: 134, z: 240, radio: 26 } },
      { tipo: "suelo", forma: { forma: "rect", xMin: -16, xMax: 16, zMin: 300, zMax: 384 } },
      { tipo: "suelo", forma: { forma: "rect", xMin: -16, xMax: 16, zMin: 96, zMax: 180 } },
      { tipo: "muro", forma: { forma: "circulo", x: -134, z: 240, radio: 11 } },
      { tipo: "muro", forma: { forma: "circulo", x: 134, z: 240, radio: 11 } },
      { tipo: "muro", forma: { forma: "circulo", x: -310, z: 75, radio: 14 } },
      { tipo: "muro", forma: { forma: "circulo", x: 310, z: 405, radio: 14 } },
      { tipo: "lava", encima: true, pintada: false, forma: { forma: "circulo", x: 0, z: 240, radio: 16 } },
      {
        tipo: "volcan",
        forma: { forma: "circulo", x: 0, z: 240, radio: 26 },
        horario: { desde: 4, periodo: 8, dura: 1.4, aviso: 1.2 },
        golpe: { fraccion: 0.125 }
      },
      { tipo: "lava", pintada: false, forma: { forma: "circulo", x: -309, z: 353, radio: 13 } },
      { tipo: "lava", pintada: false, forma: { forma: "circulo", x: 309, z: 127, radio: 13 } },
      {
        tipo: "volcan",
        forma: { forma: "circulo", x: -309, z: 353, radio: 22 },
        horario: { desde: 8, periodo: 8, dura: 1.4, aviso: 1.2 },
        golpe: { fraccion: 0.125 }
      },
      {
        tipo: "volcan",
        forma: { forma: "circulo", x: 309, z: 127, radio: 22 },
        horario: { desde: 8, periodo: 8, dura: 1.4, aviso: 1.2 },
        golpe: { fraccion: 0.125 }
      }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#8a3a24",
    calcos: [],
    sueltas: [],
    carpeta: "guarida",
    porCodigo: {
      piso: "guarida",
      pintura: 9071194,
      muros: {
        "estatua-chica-derecha": "estatua-dragonair-derecha",
        "estatua-chica-izquierda": "estatua-dragonair-izquierda",
        "basalto-izquierda": "basalto",
        "basalto-derecha": "basalto"
      }
    },
    muros: [
      { sprite: "estatua-chica-derecha", obstaculo: 6, brillo: "brasas" },
      { sprite: "estatua-chica-izquierda", obstaculo: 7, brillo: "brasas" },
      { sprite: "basalto-izquierda", obstaculo: 8, brillo: "intermitente" },
      { sprite: "basalto-derecha", obstaculo: 9, brillo: "intermitente" }
    ],
    fisuras: { semilla: 27197, sueltas: 3, alPie: 0, brasa: "#d9641e", espejo: true, late: true },
    guarida: { lago: true, brasas: 7 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-rival",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "guarida", paleta: [2038304, 3813689, 4536899, 5326159], oscuro: 1446422, pintar: JT }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesGuarida,
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "basalto", receta: e => PR_tex_Dr(`basalto`, e) }],
};
