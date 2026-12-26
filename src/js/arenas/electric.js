// ELÉCTRICA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { punto as j, ruidoFractal as Xr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, lienzo as T, punto as y, tono as C } from "/js/arenas/common/pixels.js";
import { gi, U, W, _i } from "/js/arenas/common/pieces-base.js";
import { mt as Et, ft as Tt } from "/js/game/shape-bounds.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { n as dn } from "/js/game/electric-arcs.js";

function BT(e, t) {
  let n = Xr(57824, Z, 10, 2),
    r = Ir(57825),
    i = Array.from({
      length: (Z / 50) ** 2
    }, () => .38 + r() * .18),
    a = Array.from({
      length: (Z / 50) ** 2
    }, () => r() < .3);
  for (let r = 0; r < Z; r++)
    for (let o = 0; o < Z; o++) {
      let s = o % 50,
        c = r % 50,
        l = Math.floor(r / 50) * (Z / 50) + Math.floor(o / 50),
        u = (i[l] ?? .45) + (n(o, r) - .5) * .16;
      a[l] && s % 8 == 4 && c % 8 == (s >> 3) % 2 * 4 + 2 ? u = .95 : a[l] && s % 8 == 4 && c % 8 == (s >> 3) % 2 * 4 + 3 && (u = .1), (s === 1 || c === 1) && (u = .8), (s === 49 || c === 49) && (u = .3), (s === 0 || c === 0) && (u = 0), j(e, o, r, Yr(t, u, o, r, .35))
    }
  for (let n = 0; n < Z; n += 50)
    for (let r = 0; r < Z; r += 50)
      for (let [i, a] of [
          [5, 5],
          [44, 5],
          [5, 44],
          [44, 44]
        ]) j(e, r + i, n + a, t[3]), j(e, r + i + 1, n + a, t[2]), j(e, r + i, n + a + 1, t[2]), j(e, r + i + 1, n + a + 1, t[0])
}

var ci = [5514770, 9587228, 13006898, 15642206];

var H = [2106410, 3949130, 6844538, 10923704];

function yi(e) {
  let t = e,
    n = T(t, 54),
    r = t / 2;
  U(n, r, t * .84, 44, 51, () => H), W(n, r, 51, t * .42, 2.5, H, .25), W(n, r, 44, t * .42, 3.5, H, .7), U(n, r, t * .44, 12, 43, () => ci);
  for (let e = 12; e <= 43; e += 2)
    for (let i = Math.ceil(r - t * .22); i < r + t * .22; i++) {
      let a = (i + .5 - r) / (t * .22);
      y(n, i, e, C(ci, gi(a) - .3, i, e))
    }
  return U(n, r, t * .86, 6, 10, () => H, .15), W(n, r, 10, t * .43, 3, H, .35), W(n, r, 6, t * .43, 4, H, .85), W(n, r, 6, t * .16, 1.5, H, .05), _i(n, H), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

var N = {
    cambia: .07,
    alcance: 16,
    alPiso: {
      cada: [1.4, 3.2],
      dura: .12
    }
  };

var Zr = class {
    bobinas = [];
    tiempo = 0;
    constructor(e, t) {
      e.forEach(({
        obstaculo: e,
        alto: n
      }, r) => {
        let i = new dn(t, 3, 45233 + r);
        i.setZ(Et(e.forma) + .002), this.bobinas.push({
          obstaculo: e,
          arcos: i,
          alto: n,
          rumbo: Math.random() * Math.PI * 2,
          cambio: 0,
          alPiso: 1 + Math.random() * 2
        })
      })
    }
    update(e, t) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let n of this.bobinas) {
        let r = Tt(n.obstaculo.forma),
          i = _(r.x, r.z, e),
          a = v(r.z),
          o = {
            x: i.sx,
            y: i.sy - (n.alto - 4) * a
          };
        n.cambio -= t, n.cambio <= 0 && (n.cambio = N.cambia, n.rumbo = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.6), n.alPiso -= t, n.arcos.begin(Math.floor(this.tiempo / N.cambia));
        let s = N.alcance * a * (.6 + Math.random() * .4);
        if (n.arcos.drawNext({
            ax: o.x,
            ay: o.y,
            bx: o.x + Math.cos(n.rumbo) * s,
            by: o.y + Math.sin(n.rumbo) * s * .7,
            half: 2.4 * a,
            stroke: .85
          }), n.alPiso < 0) {
          let e = Math.sin(n.rumbo * 7) < 0 ? -1 : 1;
          n.arcos.drawNext({
            ax: o.x,
            ay: o.y,
            bx: i.sx + e * 22 * a,
            by: i.sy + 4 * a,
            half: 3 * a,
            stroke: 1
          }), n.alPiso < -N.alPiso.dura && (n.alPiso = N.alPiso.cada[0] + Math.random() * (N.alPiso.cada[1] - N.alPiso.cada[0]))
        }
      }
    }
    destroy() {
      for (let e of this.bobinas) e.arcos.destroy()
    }
  };

function PRpartesElectrica(e, t, n, r, i, a) {
  let s = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `bobina`).flatMap(t => {
    let r = e.obstaculos[t.obstaculo];
    return r ? [{
      obstaculo: r,
      alto: n.piezas[t.sprite]?.alto ?? 40
    }] : []
  });
  if (s.length === 0) return [];
  let o = new Zr(s, i);
  return [{
    update: (e, t) => o.update(e, t),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "electrica",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "electrica",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 3,
    obstaculos: [
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 0, zMax: 18 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 462, zMax: 480 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: -362, zMin: 0, zMax: 480 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: 362, xMax: 380, zMin: 0, zMax: 480 } },
      { tipo: "cerco", forma: { forma: "circulo", x: -120, z: 360, radio: 18 } },
      { tipo: "cerco", forma: { forma: "circulo", x: 120, z: 120, radio: 18 } },
      { tipo: "cerco", forma: { forma: "circulo", x: -250, z: 100, radio: 18 } },
      { tipo: "cerco", forma: { forma: "circulo", x: 250, z: 380, radio: 18 } }
    ],
    terrenoElectrico: true
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#c8a028",
    calcos: [],
    sueltas: [],
    carpeta: "electrica",
    porCodigo: { piso: "electrica", pintura: 14212578, muros: { bobina: "bobina" } },
    marcas: "cancha",
    lineaDelMedio: "linea",
    zonas: "zonas",
    muros: [{ sprite: "bobina", obstaculo: 4 }, { sprite: "bobina", obstaculo: 5 }, { sprite: "bobina", obstaculo: 6 }, { sprite: "bobina", obstaculo: 7 }],
    fisuras: { semilla: 57836, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-electric",
  // Trainers in the stands
  tribuna: ["sailor", "rocker", "ltsurge"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "electrica", paleta: [2830392, 4607062, 6449780, 9081500], oscuro: 1448222, pintar: BT }],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "electrica", material: "suelo" },
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "bobina", receta: e => yi(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesElectrica,
};
