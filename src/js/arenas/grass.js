// PLANTA: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoPlanta from "/js/arenas/common/floors/grass.js";
import { lienzo as T, punto as y, tono as C, azarConSemilla as st } from "/js/arenas/common/pixels.js";
import { hi, U, _i, bi } from "/js/arenas/common/pieces-base.js";
import { l as C_2, s as w } from "/js/engine/filter.js";
import { J as St } from "/js/game/shape-bounds.js";
import { t as T_2 } from "/js/game/textures.js";
import { ja as _, Ja as m, ka as v } from "/js/rules/regions.js";
import { $ as an } from "/js/game/shape-distance.js";
import { k } from "/js/arenas/common/piece-texture.js";

var ui = [2759959, 4665892, 6834740, 9005128];

function Ii(e) {
  let t = e,
    n = T(t, 24),
    r = t / 2,
    i = t / 2 - 2;
  U(n, r, i * 2, 8, 22, () => ui);
  for (let e = Math.ceil(r - i); e < r + i; e += 3)
    for (let t = 10; t < 22; t++) y(n, e, t, ui[0]);
  for (let e of [-1, 1])
    for (let t = 0; t < 4; t++) y(n, r + e * (i + t * .5), 22 - Math.floor(t / 2), ui[1]);
  for (let e = 3; e <= 13; e++)
    for (let t = Math.floor(r - i); t <= r + i; t++) {
      let a = (t + .5 - r) / i,
        o = (e + .5 - 8) / 5,
        s = Math.sqrt(a * a + o * o);
      s > 1 || y(n, t, e, s > .86 ? ui[2] : C(hi, Math.floor(s * 5) % 2 == 0 ? .7 - a * .15 : .4, t, e))
    }
  return _i(n, ui), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

var qi = {
    area: 64,
    adentro: 3,
    semilla: 39520
  };

var Ji = 12;

var Yi = {
    inclina: .16,
    velocidad: 1.6,
    abre: .55,
    alcance: 22
  };

var Xi = {
    porSegundo: 14,
    colores: [5673530, 4159277, 9224288]
  };

var Zi = class {
    matas = [];
    bandas = new Map;
    mapa;
    fx;
    antes = new WeakMap;
    hojas = new WeakMap;
    tiempo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r;
      let i = st(qi.semilla);
      for (let r of e.obstaculos) {
        if (r.tipo !== `charco`) continue;
        let e = St(r.forma),
          a = Math.round((e.xMax - e.xMin) * (e.zMax - e.zMin) / qi.area);
        for (let o = 0; o < a; o++) {
          let a = {
            x: e.xMin + i() * (e.xMax - e.xMin),
            z: e.zMin + i() * (e.zMax - e.zMin)
          };
          if (an(r.forma, a) > -qi.adentro) continue;
          let o = new w(t);
          o.anchor.set(.5, 1), i() < .5 && (o.scale.x = -1), this.banda(a.z, n).addChild(o), this.matas.push({
            en: a,
            sprite: o,
            fase: i() * Math.PI * 2
          })
        }
      }
    }
    banda(e, t) {
      let n = Math.floor(e / Ji),
        r = this.bandas.get(n);
      if (r) return r;
      let i = new C_2;
      return i.zIndex = -(n * Ji), t.addChild(i), this.bandas.set(n, i), i
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      for (let t of this.matas) {
        let n = _(t.en.x, t.en.z, e),
          i = v(t.en.z);
        t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * i, i);
        let a = Math.sin(this.tiempo * Yi.velocidad + t.fase + t.en.x * .03) * Yi.inclina;
        for (let e of r) {
          let n = t.en.x - e.x,
            r = Math.hypot(n, t.en.z - e.z);
          r < Yi.alcance && (a += Math.sign(n || 1) * Yi.abre * (1 - r / Yi.alcance))
        }
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
      for (let e of r) this.levantarHojas(e, t)
    }
    levantarHojas(e, t) {
      let n = this.antes.get(e);
      if (this.antes.set(e, {
          x: e.x,
          z: e.z
        }), !n || m(this.mapa, e.pos) >= 1 || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < 20) return;
      let r = (this.hojas.get(e) ?? 0) + t * Xi.porSegundo,
        i = e.feetScreenPoint,
        a = e.depthScale,
        o = T_2();
      for (; r >= 1;) --r, this.fx.particles.burst(1, () => ({
        texture: o.spark,
        x: i.x + (Math.random() - .5) * 16 * a,
        y: i.y - Math.random() * 4 * a,
        vx: (Math.random() - .5) * 30 * a,
        vy: -(30 + Math.random() * 30) * a,
        gravity: 120 * a,
        drag: .8,
        life: .45 + Math.random() * .2,
        scaleFrom: .07 * a,
        scaleTo: .05 * a,
        alphaFrom: 1,
        alphaTo: .4,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 10,
        stretch: 1.8,
        tint: Xi.colores[Math.floor(Math.random() * Xi.colores.length)] ?? 5673530,
        depthScale: a
      }));
      this.hojas.set(e, r)
    }
    destroy() {
      for (let e of this.bandas.values()) e.destroy({
        children: !0
      })
    }
  };

function PRpartesPlanta(e, t, n, r, i, a) {
  return [new Zi(e, k(n, `brizna`), i, a)]
}

export default {
  id: "planta",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "planta",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 4,
    obstaculos: [
      { tipo: "charco", factor: 0.7, forma: { forma: "capsula", x1: -95, z1: 395, x2: 45, z2: 375, radio: 44 } },
      { tipo: "charco", factor: 0.7, forma: { forma: "circulo", x: -175, z: 100, radio: 54 } },
      { tipo: "charco", factor: 0.7, forma: { forma: "capsula", x1: 115, z1: 140, x2: 205, z2: 95, radio: 40 } },
      { tipo: "muro", forma: { forma: "circulo", x: -215, z: 380, radio: 20 } },
      { tipo: "muro", forma: { forma: "circulo", x: 40, z: 90, radio: 20 } },
      { tipo: "muro", forma: { forma: "circulo", x: 250, z: 405, radio: 15 } }
    ],
    clima: "sol",
    noFrenaAlTipo: "grass"
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#3c8a3a",
    calcos: [],
    sueltas: [],
    carpeta: "planta",
    porCodigo: { piso: "planta", pintura: 15003340, muros: { arbol: "arbol", tocon: "tocon" } },
    marcas: "cancha",
    lineaDelMedio: "linea",
    zonas: "zonas",
    muros: [{ sprite: "arbol", obstaculo: 3 }, { sprite: "arbol", obstaculo: 4 }, { sprite: "tocon", obstaculo: 5 }],
    fisuras: { semilla: 39504, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-grass",
  // Trainers in the stands
  tribuna: ["beauty", "lass", "erika"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoPlanta],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "planta", material: "pasto" },
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "arbol", receta: e => bi(e) }, { nombre: "tocon", receta: e => Ii(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesPlanta,
};
