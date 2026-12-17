// PSÍQUICA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { Y as sn } from "/js/arenas/common/pair-colors.js";
import { punto as j, ruidoFractal as Xr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z } from "/js/arenas/common/pixels.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, La as te, ka as v, uo as y } from "/js/rules/regions.js";

function KT(e, t) {
  let n = Xr(24256, Z, 50, 3);
  for (let r = 0; r < Z; r++)
    for (let i = 0; i < Z; i++) {
      let a = n(i, r) * .5 + .12;
      i % 100 == 0 || r % 100 == 0 ? a = 0 : (i % 100 == 1 || r % 100 == 1) && (a = Math.max(a, .5)), j(e, i, r, Yr(t, a, i, r))
    }
  let r = Ir(24257),
    i = [];
  for (let n = 0; i.length < 9 && n < 200; n++) {
    let n = 6 + Math.floor(r() * 188),
      a = 6 + Math.floor(r() * 188);
    n % 100 < 6 || a % 100 < 6 || n % 100 > 88 || a % 100 > 86 || i.some(e => Math.abs(e.x - n) < 26 && Math.abs(e.y - a) < 26) || (i.push({
      x: n,
      y: a
    }), qT(e, n, a, r, t[2]))
  }
}

function qT(e, t, n, r, i) {
  let a = (e, r) => ({
      x: t + e * 3,
      y: n + r * 3
    }),
    o = [
      [1, 0, 1, 3]
    ];
  for (let e of [
      [0, 0, 2, 0],
      [0, 1, 2, 1],
      [0, 0, 1, 1],
      [2, 0, 1, 1],
      [1, 2, 0, 3],
      [1, 2, 2, 3],
      [0, 2, 2, 2],
      [0, 1, 1, 2],
      [2, 1, 1, 2]
    ]) r() < .38 && o.push(e);
  for (let [t, n, r, s] of o) {
    let o = a(t, n),
      c = a(r, s),
      l = Math.max(Math.abs(c.x - o.x), Math.abs(c.y - o.y));
    for (let t = 0; t <= l; t++) j(e, Math.round(o.x + (c.x - o.x) * t / l), Math.round(o.y + (c.y - o.y) * t / l), i)
  }
}

var M = {
    arcos: 6,
    hueco: .35,
    vueltas: .18,
    ancho: 2,
    alpha: .75,
    puntos: 6
  };

var Wr = {
    relleno: .55,
    chispasPorSegundo: 40
  };

var Gr = class {
    baldosas = [];
    trazo = new E;
    mapa;
    fx;
    encima = new WeakMap;
    tiempo = 0;
    constructor(e, t, n) {
      this.mapa = e, this.fx = n;
      for (let t of e.obstaculos) {
        if (t.tipo !== `baldosa` || t.forma.forma !== `circulo`) continue;
        let e = t.par ?? 0;
        this.baldosas.push({
          x: t.forma.x,
          z: t.forma.z,
          radio: t.forma.radio,
          color: sn[e % sn.length] ?? 16777215,
          sentido: e % 2 == 0 ? 1 : -1,
          aviso: 0,
          chispas: 0
        })
      }
      this.trazo.blendMode = `add`, t.addChild(this.trazo)
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let e of this.baldosas) e.aviso = 0;
      for (let e of n) this.medirAviso(e, t);
      let r = this.trazo;
      r.clear();
      for (let n of this.baldosas) this.dibujar(r, n, e), n.aviso > 0 && this.chispas(n, e, t)
    }
    medirAviso(e, t) {
      let n = e.isAlive && e.estado === `suelo` && e.altura <= 0,
        r = e.mapa.id === this.mapa.id,
        i = null,
        a = 0;
      if (r) {
        let t = e.avisoDeBaldosa;
        t && ({
          baldosa: i,
          progreso: a
        } = t)
      } else {
        let r = n ? te(this.mapa, e.pos) : null,
          o = this.encima.get(e),
          s = r && o?.baldosa === r ? o.t + t : 0;
        r ? this.encima.set(e, {
          baldosa: r,
          t: s
        }) : this.encima.delete(e), i = r, a = Math.min(1, s / y.baldosa.aviso)
      }
      let o = i?.forma;
      if (!o || o.forma !== `circulo`) return;
      let s = this.baldosas.find(e => e.x === o.x && e.z === o.z);
      s && (s.aviso = Math.max(s.aviso, a))
    }
    dibujar(e, t, n) {
      let r = t.radio + 1,
        i = this.tiempo * Math.PI * 2 * M.vueltas * t.sentido * (1 + t.aviso * 3),
        a = Math.PI * 2 / M.arcos;
      for (let o = 0; o < M.arcos; o++) {
        let s = [];
        for (let e = 0; e <= M.puntos; e++) {
          let c = i + o * a + e / M.puntos * a * (1 - M.hueco),
            l = _(t.x + Math.cos(c) * r, t.z + Math.sin(c) * r, n);
          s.push(l.sx, l.sy)
        }
        e.poly(s, !1).stroke({
          width: M.ancho,
          color: t.color,
          alpha: M.alpha + t.aviso * .25
        })
      }
      if (t.aviso <= 0) return;
      // The lit disc: the tile's circle projected on the floor (same perspective as the rings and the floor marks)
      let c = t.radio * (.4 + .6 * t.aviso),
        o = [];
      for (let k = 0; k < 32; k++) {
        let g = k / 32 * Math.PI * 2,
          p = _(t.x + Math.cos(g) * c, t.z + Math.sin(g) * c, n);
        o.push(p.sx, p.sy)
      }
      e.poly(o).fill({
        color: t.color,
        alpha: Wr.relleno * t.aviso
      })
    }
    chispas(e, t, n) {
      e.chispas += n * Wr.chispasPorSegundo * (.4 + e.aviso);
      let r = v(e.z),
        i = T();
      for (; e.chispas >= 1;) {
        --e.chispas;
        let n = Math.random() * Math.PI * 2,
          a = Math.sqrt(Math.random()) * e.radio,
          o = _(e.x + Math.cos(n) * a, e.z + Math.sin(n) * a, t);
        this.fx.particles.burst(1, () => ({
          texture: i.spark,
          x: o.sx,
          y: o.sy,
          vy: -(50 + Math.random() * 50) * r,
          life: .35,
          scaleFrom: .09 * r,
          scaleTo: .02 * r,
          alphaFrom: .9,
          alphaTo: 0,
          stretch: 2.5,
          faceVelocity: !0,
          tint: e.color,
          blend: `add`,
          depthScale: r
        }))
      }
    }
  };

function PRpartesPsiquica(e, t, n, r, i, a) {
  return [new Gr(e, r, a)]
}

export default {
  id: "psiquica",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "psiquica",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 6,
    obstaculos: [
      { tipo: "baldosa", par: 0, forma: { forma: "circulo", x: -125, z: 420, radio: 22 } },
      { tipo: "baldosa", par: 0, forma: { forma: "circulo", x: 125, z: 60, radio: 22 } },
      { tipo: "baldosa", par: 1, forma: { forma: "circulo", x: -240, z: 80, radio: 22 } },
      { tipo: "baldosa", par: 1, forma: { forma: "circulo", x: 240, z: 400, radio: 22 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -18, z1: 150, x2: 18, z2: 140, radio: 22 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -18, z1: 330, x2: 18, z2: 340, radio: 22 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#b8467e",
    calcos: [],
    sueltas: [],
    carpeta: "psiquica",
    porCodigo: { piso: "psiquica", pintura: 11047144, muros: { cristal: "cristal" } },
    marcas: "cancha",
    lineaDelMedio: "linea",
    zonas: "zonas",
    muros: [
      { sprite: "cristal", obstaculo: 4, brillo: "destello" },
      { sprite: "cristal", obstaculo: 5, brillo: "destello" }
    ],
    fisuras: { semilla: 24144, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-psychic",
  // Trainers in the stands
  tribuna: ["psychic", "channeler", "sabrina"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "psiquica", paleta: [2760007, 3811682, 5060484, 6967725], oscuro: 1708336, pintar: KT }],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "psiquica", material: "suelo" },
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesPsiquica,
};
