// DOJO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import GT from "/js/arenas/common/painters/boards.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { s as A } from "/js/engine/filter.js";
import { ka as Fe, ja as x } from "/js/rules/regions.js";
import { Gc } from "/js/game/fence-hit.js";
import { n as M } from "/js/engine/canvas-renderer.js";

function PRpartesDojo(e, t, n, r, i, a) {
  let o = new mt(e, r, i, a, e => k(n, `esquinero-${e}`));
  return [{
    update: (e, t) => o.update(e, t),
    destroy: () => o.destroy()
  }]
}

var Lc = 7;

var Rc = [{
    alto: 22,
    color: 14696506,
    sombra: 9051674
  }, {
    alto: 15,
    color: 16052714,
    sombra: 10131086
  }, {
    alto: 8,
    color: 5214192,
    sombra: 2377870
  }];

var zc = 2;

var Bc = {
    color: 790040,
    alpha: .35
  };

var Vc = [`rojo`, `blanco`, `azul`, `blanco`];

var Hc = 42;

var Uc = 30;

var Wc = {
    amplitud: 3,
    hz: 9,
    dura: .42,
    alcance: 80,
    desfase: .7,
    paso: 6
  };

var mt = class {
  sombra = new M;
  rectas;
  tramos = [];
  postes = [];
  pulsos = [];
  caja;
  fx;
  constructor(e, t, n, r, i) {
    this.fx = r, this.caja = $n(e);
    let a = Lc,
      o = this.caja.xMin + a,
      s = this.caja.xMax - a,
      c = this.caja.zMin + a,
      l = this.caja.zMax - a;
    this.rectas = [{
      lado: `frente`,
      desde: o,
      hasta: s,
      en: (e, t) => ({
        x: e,
        z: c + t
      })
    }, {
      lado: `derecha`,
      desde: c,
      hasta: l,
      en: (e, t) => ({
        x: s - t,
        z: e
      })
    }, {
      lado: `fondo`,
      desde: s,
      hasta: o,
      en: (e, t) => ({
        x: e,
        z: l - t
      })
    }, {
      lado: `izquierda`,
      desde: l,
      hasta: c,
      en: (e, t) => ({
        x: o + t,
        z: e
      })
    }], t.addChild(this.sombra);
    for (let e of this.rectas) {
      let t = Math.max(1, Math.round(Math.abs(e.hasta - e.desde) / Hc));
      for (let r = 0; r < t; r++) this.agregarTramo(n, {
        recta: e,
        a: e.desde + (e.hasta - e.desde) * r / t,
        b: e.desde + (e.hasta - e.desde) * (r + 1) / t
      })
    } [{
      x: o,
      z: c
    }, {
      x: s,
      z: c
    }, {
      x: s,
      z: l
    }, {
      x: o,
      z: l
    }].forEach((e, t) => {
      let r = new A(i(Vc[t] ?? `blanco`));
      r.anchor.set(.5, 1), r.zIndex = -e.z, n.addChild(r), this.postes.push({
        en: e,
        sprite: r
      })
    }), Gc.set(r, this)
  }
  agregarTramo(e, t) {
    let n = new M;
    n.zIndex = -Math.max(...this.puntos(t, 0).map(e => e.z)) - .001, e.addChild(n), this.tramos.push({
      ...t,
      g: n
    })
  }
  vibrar(e) {
    let t = this.caja,
      n = {
        frente: e.z - t.zMin,
        fondo: t.zMax - e.z,
        izquierda: e.x - t.xMin,
        derecha: t.xMax - e.x
      },
      r = Object.keys(n).reduce((e, t) => n[t] < n[e] ? t : e),
      i = r === `frente` || r === `fondo` ? e.x : e.z;
    this.pulsos.push({
      lado: r,
      en: i,
      t: 0
    })
  }
  update(e, t) {
    for (let e of this.pulsos) e.t += t;
    for (let e = this.pulsos.length - 1; e >= 0; e--)(this.pulsos[e]?.t ?? 0) >= Wc.dura && this.pulsos.splice(e, 1);
    this.sombra.clear();
    for (let t of this.tramos) t.g.clear(), Rc.forEach((n, r) => {
      let i = this.puntos(t, r);
      this.trazar(t.g, i, e, n.alto, 1.5).stroke({
        width: 1,
        color: n.sombra
      }), this.trazar(t.g, i, e, n.alto, 0).stroke({
        width: zc,
        color: n.color
      })
    }), this.trazar(this.sombra, this.puntos(t, 1), e, 0, .5);
    this.sombra.stroke({
      width: 1,
      color: Bc.color,
      alpha: Bc.alpha
    });
    for (let t of this.postes) {
      let n = x(t.en.x, t.en.z, e);
      t.sprite.position.set(Math.round(n.sx), Math.round(n.sy)), t.sprite.scale.set(Fe(t.en.z))
    }
  }
  trazar(e, t, n, r, i) {
    return t.forEach((t, a) => {
      let o = x(t.x, t.z, n),
        s = Math.round(o.sx),
        c = Math.round(o.sy - r * Fe(t.z)) + i;
      a === 0 ? e.moveTo(s, c) : e.lineTo(s, c)
    }), e
  }
  puntos(e, t) {
    let n = this.pulsos.some(t => t.lado === e.recta.lado) ? Math.max(1, Math.ceil(Math.abs(e.b - e.a) / Wc.paso)) : 1;
    return Array.from({
      length: n + 1
    }, (r, i) => {
      let a = e.a + (e.b - e.a) * i / n;
      return e.recta.en(a, this.panzaEn(e.recta, a, t))
    })
  }
  panzaEn(e, t, n) {
    let r = 0;
    for (let i of this.pulsos) i.lado === e.lado && (r += Jc(i, t, n));
    return r === 0 ? 0 : r * Math.min(1, Math.abs(t - e.desde) / Uc, Math.abs(t - e.hasta) / Uc)
  }
  destroy() {
    Gc.get(this.fx) === this && Gc.delete(this.fx);
    for (let e of this.tramos) e.g.destroy();
    for (let e of this.postes) e.sprite.destroy();
    this.sombra.destroy()
  }
};

function Jc(e, t, n) {
  let r = Math.abs(t - e.en) / Wc.alcance;
  if (r >= 1) return 0;
  let i = .5 + .5 * Math.cos(Math.PI * r),
    a = 1 - e.t / Wc.dura;
  return Wc.amplitud * a * a * i * Math.sin(2 * Math.PI * Wc.hz * e.t + n * Wc.desfase)
}

function $n(e) {
  let t = e.obstaculos.flatMap(e => e.tipo === `cerco` && e.dana === !1 && e.forma.forma === `rect` ? [e.forma] : []);
  return t.length === 0 ? {
    xMin: -e.halfWidth,
    xMax: e.halfWidth,
    zMin: 0,
    zMax: e.depth
  } : {
    xMin: Math.min(...t.map(e => e.xMin)),
    xMax: Math.max(...t.map(e => e.xMax)),
    zMin: Math.min(...t.map(e => e.zMin)),
    zMax: Math.max(...t.map(e => e.zMax))
  }
}

export default {
  id: "dojo",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "dojo",
    halfWidth: 240,
    depth: 480,
    superficie: "normal",
    etapa: 10,
    obstaculos: [
      { tipo: "cerco", dana: false, empuje: 70, forma: { forma: "rect", xMin: -240, xMax: 240, zMin: 0, zMax: 14 } },
      {
        tipo: "cerco",
        dana: false,
        empuje: 70,
        forma: { forma: "rect", xMin: -240, xMax: 240, zMin: 466, zMax: 480 }
      },
      { tipo: "cerco", dana: false, empuje: 70, forma: { forma: "rect", xMin: -240, xMax: -226, zMin: 0, zMax: 480 } },
      { tipo: "cerco", dana: false, empuje: 70, forma: { forma: "rect", xMin: 226, xMax: 240, zMin: 0, zMax: 480 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#8a2e30",
    calcos: [],
    sueltas: [],
    carpeta: "dojo",
    porCodigo: { piso: "dojo", pintura: 10104362, muros: {} },
    marcas: "cancha",
    lineaDelMedio: "linea",
    zonas: "zonas",
    muros: [],
    fisuras: { semilla: 53424, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-dojo",
  // Trainers in the stands
  tribuna: ["bruno"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "dojo", paleta: [11107405, 13015142, 13607792, 14200187], oscuro: 8214066, pintar: GT }],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { piso: "dojo", material: "madera" },
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesDojo,
};
