// JARDÍN (johto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoPlanta from "/js/arenas/common/floors/grass.js";
import { $e as Pn, $e, et, k as k_2 } from "/js/arenas/common/effects-base.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { l as C, s as w } from "/js/engine/filter.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, ro as ue, ka as v, uo as y, Ra as o } from "/js/rules/regions.js";
import { $ as D } from "/js/game/shape-distance.js";
import { azarConSemilla as m, azarConSemilla as st } from "/js/arenas/common/pixels.js";

var ri = {
    paso: 6,
    semilla: 31328
  };

var ii = 12;

var ai = {
    inclina: .07,
    velocidad: 1.3,
    aparta: .45,
    alcance: 26
  };

var oi = {
    porSegundo: 12,
    roce: 3,
    velocidadMinima: 20
  };

var si = class {
    matas = [];
    bandas = new Map;
    mapa;
    fx;
    antes = new WeakMap;
    petalos = new WeakMap;
    tiempo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r;
      let i = st(ri.semilla);
      e.obstaculos.forEach((r, a) => {
        if (r.tipo !== `cantero`) return;
        let o = Nn(r, e);
        for (let e of fn(r, ri.paso, ri.semilla + a)) {
          let r = Math.floor(i() * Pn[o].length),
            a = new w(k(t, `mata-${pn(o,r,Math.floor(i()*3))}`));
          a.anchor.set(.5, 1), i() < .5 && (a.scale.x = -1), this.banda(e.z, n).addChild(a), this.matas.push({
            en: e,
            sprite: a,
            fase: i() * Math.PI * 2
          })
        }
      })
    }
    banda(e, t) {
      let n = Math.floor(e / ii),
        r = this.bandas.get(n);
      if (r) return r;
      let i = new C;
      return i.zIndex = -(n * ii), t.addChild(i), this.bandas.set(n, i), i
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      for (let t of this.matas) {
        let n = _(t.en.x, t.en.z, e),
          i = v(t.en.z);
        t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * i, i);
        let a = Math.sin(this.tiempo * ai.velocidad + t.fase + t.en.x * .02) * ai.inclina;
        for (let e of r) {
          let n = t.en.x - e.x,
            r = Math.hypot(n, t.en.z - e.z);
          r < ai.alcance && (a += Math.sign(n || 1) * ai.aparta * (1 - r / ai.alcance))
        }
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
      // Petals only jump under who walks through the bed (who flies over it does not touch them)
      for (let e of r) window.__PR_CLIMA?.pisa?.(e) !== !1 && this.saltarPetalos(e, t)
    }
    saltarPetalos(e, t) {
      let n = this.antes.get(e);
      this.antes.set(e, {
        x: e.x,
        z: e.z
      });
      let r = ci(this.mapa, e.pos);
      if (!n || !r || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < oi.velocidadMinima) return;
      let i = (this.petalos.get(e) ?? 0) + t * oi.porSegundo,
        a = Pn[Nn(r, this.mapa)],
        o = e.feetScreenPoint,
        s = e.depthScale,
        c = T();
      for (; i >= 1;) {
        --i;
        let e = a[Math.floor(Math.random() * a.length)] ?? a[0];
        this.fx.particles.burst(1, () => ({
          texture: c.spark,
          x: o.x + (Math.random() - .5) * 18 * s,
          y: o.y - Math.random() * 6 * s,
          vx: (Math.random() - .5) * 40 * s,
          vy: -(35 + Math.random() * 35) * s,
          gravity: 70 * s,
          drag: 1.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .07 * s,
          scaleTo: .05 * s,
          alphaFrom: 1,
          alphaTo: .3,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - .5) * 12,
          stretch: 1.4,
          tint: Math.random() < .7 ? e?.petalo ?? 15764662 : e?.sombra ?? 12344970,
          depthScale: s
        }))
      }
      this.petalos.set(e, i)
    }
    destroy() {
      for (let e of this.bandas.values()) e.destroy({
        children: !0
      })
    }
  };

function ci(e, t) {
  let n = ue(e, t, y.bodyRadius + oi.roce);
  return n?.tipo === `cantero` ? n : null
}

function PRpartesJardin(e, t, n, r, i, a) {
  return t.repisas ? [] : [new si(e, n, i, a)]
}

var Ze = 150;

function Nn(e, t) {
  if (e.forma.forma === `circulo`) return `centro`;
  let n = o(e.forma);
  return Math.hypot(n.x, n.z - t.depth / 2) < Ze ? `petalo` : `anillo`
}

function pn(e, t, n) {
  return et.findIndex(r => r.parte === e && r.color === $e[e][t % $e[e].length] && r.forma === n % 3)
}

function fn(e, t, n) {
  let r = e.forma;
  if (r.forma !== `circulo` && r.forma !== `capsula`) return [];
  let i = m(n),
    a = r.radio,
    o = r.forma === `circulo` ? [r.x] : [r.x1, r.x2],
    s = r.forma === `circulo` ? [r.z] : [r.z1, r.z2],
    c = [],
    l = 0;
  for (let e = Math.min(...s) - a; e <= Math.max(...s) + a; e += t * .8, l++)
    for (let n = Math.min(...o) - a + l % 2 * (t / 2); n <= Math.max(...o) + a; n += t) {
      let a = {
        x: n + (i() - .5) * t * .5,
        z: e + (i() - .5) * t * .4
      };
      D(r, a) < -(k_2.borde + 1.5) && c.push(a)
    }
  return c
}

export default {
  id: "jardin",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "jardin",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 3,
    region: "johto",
    obstaculos: [
      { tipo: "cantero", forma: { forma: "circulo", x: 0, z: 240, radio: 28 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 77.7, z1: 279, x2: 113.5, z2: 297, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 0, z1: 318, x2: 0, z2: 354, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -77.7, z1: 279, x2: -113.5, z2: 297, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -77.7, z1: 201, x2: -113.5, z2: 183, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 0, z1: 162, x2: 0, z2: 126, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 77.7, z1: 201, x2: 113.5, z2: 183, radio: 12 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 196, z1: 206, x2: 196, z2: 274, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 163.9, z1: 341.7, x2: 113.3, z2: 387.2, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 34, z1: 416, x2: -34, z2: 416, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -113.3, z1: 387.2, x2: -163.9, z2: 341.7, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -196, z1: 274, x2: -196, z2: 206, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -163.9, z1: 138.3, x2: -113.3, z2: 92.8, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: -34, z1: 64, x2: 34, z2: 64, radio: 10 } },
      { tipo: "cantero", forma: { forma: "capsula", x1: 113.3, z1: 92.8, x2: 163.9, z2: 138.3, radio: 10 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#3b5e2a",
    carpeta: "jardin",
    porCodigo: { piso: "planta", pintura: 15003340, muros: {} },
    zonas: "zonas",
    muros: [],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 31309, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-erika",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoPlanta],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesJardin,
};
