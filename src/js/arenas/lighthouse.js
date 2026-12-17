// FARO (johto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { PR_ens_vl as P } from "/js/arenas/common/art-base.js";
import { punto as j, ruidoFractal as Xr, tono as Yr, azarDePunto as Jr, azarConSemilla as Ir, TAM_PISO as Z, envolver as FT, leer as b, lienzo as T, punto as y, tono as C, tono as C_2, lienzo as T_2, punto as y_3 } from "/js/arenas/common/pixels.js";
import { V, Zr, ei, ni } from "/js/arenas/common/pieces-base.js";
import { g as Mt, _ as kt } from "/js/game/textures.js";
import { J } from "/js/arenas/common/effects-base.js";
import { ft as Tt } from "/js/game/shape-bounds.js";
import { ja as _, Ra as h, ka as v, uo as y_2 } from "/js/rules/regions.js";

function VT(e, t) {
  let n = Xr(64112, Z, 25, 3),
    r = Ir(64113),
    i = Array.from({
      length: Z / 100 * (Z / 50)
    }, () => .36 + r() * .16);
  for (let r = 0; r < Z; r++)
    for (let a = 0; a < Z; a++) {
      let o = a % 100,
        s = r % 50,
        c = (i[Math.floor(r / 50) * (Z / 100) + Math.floor(a / 100)] ?? .45) + (n(FT(a / 4 + Math.floor(r / 50) * 50), r) - .5) * .2 + (Jr(a, r, 64114) - .5) * .06;
      (o === 1 || s === 1) && (c = .8), (o === 99 || s === 49) && (c = .3), (o === 0 || s === 0) && (c = 0), j(e, a, r, Yr(t, c, a, r, .3))
    }
  for (let n = 0; n < Z; n += 50)
    for (let r = 0; r < Z; r += 100) {
      let i = [];
      for (let e = 5; e < 96; e += 10) i.push([e, 3], [e, 45]);
      for (let e = 13; e < 42; e += 10) i.push([3, e], [95, e]);
      for (let [a, o] of i) j(e, r + a, n + o, t[3]), j(e, r + a + 1, n + o + 1, t[0])
    }
}

var Yr_2 = 8;

function Xr_2(e) {
  let t = T(e, 84),
    n = Math.round(e * .16),
    r = e - 1 - n;
  for (let e = Yr_2; e < 80; e++) {
    let i = (e - Yr_2) % 22 >= 19;
    for (let a = n - +!!i; a <= r + +!!i; a++) y(t, a, e, Zr(a, e, n, r, i))
  }
  for (let n = 80; n < 84; n++)
    for (let r = 0; r < e; r++) {
      let i = (r === 3 || r === e - 4) && n === 81;
      y(t, r, n, i ? V.remache : n === 80 ? V.empalme : r < 2 ? V.biselFilo : C(V.cara, .7, r, n))
    }
  for (let n = 0; n < Yr_2; n++)
    for (let r = 0; r < e; r++) n < Yr_2 / 2 ? y(t, r, n, n === 1 ? V.cantoTapa : V.tapa) : y(t, r, n, r === 1 ? V.filo : n === Yr_2 / 2 ? V.biselFilo : C(V.cara, .8, r, n));
  return ii(t, V.contorno), {
    lienzo: t,
    pieX: Math.floor(e / 2),
    baseAncho: e
  }
}

function ti(e) {
  let t = T(e, 50),
    n = Math.floor(e / 2);
  ni(t, 0, 24, n - 1, 20, 6), ni(t, n, 24, e - n, 20, 6);
  let r = Math.round(e * .6);
  return ni(t, Math.round(e * .18), 3, r, 18, 6), ii(t, ei), {
    lienzo: t,
    pieX: Math.floor(e / 2),
    baseAncho: e
  }
}

function ii(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t)
}

var li = class {
  horario;
  antihorario;
  tiempo = 0;
  cuadro = -1;
  constructor(e, t) {
    let n = ui(e),
      r = e => {
        let r = n.filter(t => t.sentido === e).map(e => di(e.en));
        if (r.length === 0) return null;
        let i = new P(vn(), r);
        return t.addChild(i.mesh), i
      };
    this.horario = r(1), this.antihorario = r(-1)
  }
  update(e, t) {
    let n = Mn;
    this.tiempo = (this.tiempo + t) % 3600;
    let r = (n.punta + n.raiz) / 2,
      i = y_2.cinta.velocidad / (2 * Math.PI * r) * n.agujeros * n.cuadros,
      a = Math.floor(this.tiempo * i) % n.cuadros,
      o = a !== this.cuadro;
    this.cuadro = a, this.horario?.update(e), this.antihorario?.update(e), o && (this.horario?.correrUv(0, a / n.cuadros), this.antihorario?.correrUv(0, (n.cuadros - a) % n.cuadros / n.cuadros))
  }
};

function ui(e) {
  let t = [];
  for (let n of e.obstaculos) {
    let e = n.direccion,
      r = n.forma;
    if (n.tipo !== `cinta` || !e || r.forma !== `rect`) continue;
    let i = h(r),
      a = e.x + e.z > 0 ? 1 : -1,
      o = e.z === 0 ? [{
        x: r.xMin,
        z: i.z
      }, {
        x: r.xMax,
        z: i.z
      }] : [{
        x: i.x,
        z: r.zMin
      }, {
        x: i.x,
        z: r.zMax
      }];
    for (let e of o) t.push({
      en: e,
      sentido: a
    })
  }
  return t
}

function di(e) {
  let t = Mn.lado / 2,
    n = 1 / Mn.cuadros;
  return {
    mundo: [{
      x: e.x - t,
      z: e.z - t
    }, {
      x: e.x + t,
      z: e.z - t
    }, {
      x: e.x + t,
      z: e.z + t
    }, {
      x: e.x - t,
      z: e.z + t
    }],
    uv: [{
      x: 0,
      z: n
    }, {
      x: 1,
      z: n
    }, {
      x: 1,
      z: 0
    }, {
      x: 0,
      z: 0
    }]
  }
}

var fi = {
    dx: 6,
    dz: -6,
    ancho: 3
  };

var pi = class {
    tramos = [];
    sombra;
    constructor(e, t, n, r) {
      let i = t.map(t => {
          let n = e.obstaculos[t];
          if (!n || n.tipo !== `muro`) throw Error(window.PR_CONSOLA.texto(`pilarNoMuro`, [t, e.id]));
          return Tt(n.forma)
        }),
        a = [];
      i.forEach((e, t) => {
        let n = i[(t + 1) % i.length];
        n && (this.agregarViga(e, n, r), a.push(mi(e, n)))
      }), this.sombra = new P(jn(), a), n.addChild(this.sombra.mesh)
    }
    agregarViga(e, t, n) {
      let r = Math.hypot(t.x - e.x, t.z - e.z),
        i = Math.ceil(r / Fn.periodo - 1e-6);
      for (let a = 0; a < i; a++) {
        let i = a * Fn.periodo / r,
          o = Math.min(1, (a + 1) * Fn.periodo / r),
          s = {
            x: e.x + (t.x - e.x) * i,
            z: e.z + (t.z - e.z) * i
          },
          c = {
            x: e.x + (t.x - e.x) * o,
            z: e.z + (t.z - e.z) * o
          },
          l = (o - i) * r / Fn.periodo,
          u = new Float32Array(8),
          d = new kt({
            positions: u,
            uvs: new Float32Array([0, 0, l, 0, l, 1, 0, 1]),
            indices: new Uint32Array([0, 1, 2, 0, 2, 3])
          }),
          f = new Mt({
            geometry: d,
            texture: yn()
          });
        f.zIndex = -Math.max(s.z, c.z) - .001, n.addChild(f), this.tramos.push({
          a: s,
          b: c,
          u: l,
          mesh: f,
          pos: u
        })
      }
    }
    update(e) {
      this.sombra.update(e);
      let t = 82 - Fn.alto;
      for (let n of this.tramos) {
        let r = _(n.a.x, n.a.z, e),
          i = _(n.b.x, n.b.z, e),
          a = v(n.a.z),
          o = v(n.b.z);
        n.pos.set([r.sx, r.sy - 82 * a, i.sx, i.sy - 82 * o, i.sx, i.sy - t * o, r.sx, r.sy - t * a]), n.mesh.geometry.positions = n.pos
      }
    }
    destroy() {
      for (let e of this.tramos) e.mesh.destroy();
      this.sombra.mesh.destroy()
    }
  };

function mi(e, t) {
  let n = fi,
    r = n.ancho / 2,
    i = Math.min(e.x, t.x) + n.dx - r,
    a = Math.max(e.x, t.x) + n.dx + r,
    o = Math.min(e.z, t.z) + n.dz - r,
    s = Math.max(e.z, t.z) + n.dz + r;
  return {
    mundo: [{
      x: i,
      z: o
    }, {
      x: a,
      z: o
    }, {
      x: a,
      z: s
    }, {
      x: i,
      z: s
    }],
    uv: [{
      x: 0,
      z: 1
    }, {
      x: 1,
      z: 1
    }, {
      x: 1,
      z: 0
    }, {
      x: 0,
      z: 0
    }]
  }
}

function PRpartesFaro(e, t, n, r, i, a) {
  let o = new li(e, r),
    s = new pi(e, t.faro.pilares, r, i);
  return [{
    update: (e, t) => {
      o.update(e, t), s.update(e)
    },
    destroy: () => s.destroy()
  }]
}

var Mn = {
    lado: 40,
    dientes: 10,
    agujeros: 5,
    cuadros: 12,
    foso: 19.5,
    punta: 18,
    raiz: 14,
    cubo: 6,
    bulon: 2.5,
    agujero: {
      a: 9.5,
      r: 2.3
    }
  };

var Tt_2 = [4073996, 8018460, 11569716, 14466146];

var Et = 987412;

var Dt = 10466504;

function Ot(e) {
  let t = Mn,
    n = 2 * Math.PI / t.dientes,
    r = (e % n + n) % n / n,
    i = Math.abs(r - .5) * 2;
  return i < .36 ? t.punta : i > .64 ? t.raiz : t.punta - (i - .36) / .28 * (t.punta - t.raiz)
}

function kt_2(e, t, n, r, i) {
  let a = Mn,
    o = Math.hypot(e, t);
  if (o > a.foso) return null;
  let s = Ot(Math.atan2(t, e) - n);
  if (o > s) return Et;
  if (o <= a.bulon) return Dt;
  for (let r = 0; r < a.agujeros; r++) {
    let i = n + r * 2 * Math.PI / a.agujeros;
    if (Math.hypot(e - Math.cos(i) * a.agujero.a, t - Math.sin(i) * a.agujero.a) <= a.agujero.r) return Et
  }
  let c = .5 - .22 * ((e + t) / a.foso),
    l = o > s - 1.2 ? .22 : Math.abs(o - a.cubo) < .7 ? .3 : o < a.cubo ? .12 : 0;
  return C_2(Tt_2, c + l, r, i, .4)
}

function At() {
  let e = Mn,
    t = T_2(e.lado, e.lado * e.cuadros),
    n = (e.lado - 1) / 2;
  for (let r = 0; r < e.cuadros; r++) {
    let i = r / e.cuadros * (2 * Math.PI / e.agujeros);
    for (let a = 0; a < e.lado; a++)
      for (let o = 0; o < e.lado; o++) {
        let s = kt_2(o - n, a - n, i, o, a);
        s !== null && y_3(t, o, r * e.lado + a, s)
      }
  }
  return t
}

var Fn = {
    alto: 10,
    periodo: 20,
    cordon: 2
  };

var M = {
    canto: 9417420,
    cordon: 2501684,
    sombra: 1316893,
    diagonal: 3291716,
    remache: 6977672
  };

function Mt_2() {
  let e = Fn,
    t = T_2(e.periodo, e.alto);
  for (let n = 0; n < e.periodo; n++) y_3(t, n, 0, M.canto), y_3(t, n, 1, M.cordon), y_3(t, n, e.alto - 2, M.cordon), y_3(t, n, e.alto - 1, M.sombra);
  let n = e.periodo / 2,
    r = e.alto - 2 * e.cordon;
  for (let i = 0; i < r; i++) {
    let a = e.cordon + i,
      o = (i + .5) / r;
    for (let r of [Math.floor(o * n), Math.floor(e.periodo - 1 - o * n)]) y_3(t, r, a, M.diagonal), y_3(t, r + 1, a, M.sombra)
  }
  return y_3(t, 0, 1, M.remache), y_3(t, n, e.alto - 2, M.remache), t
}

function vn() {
  return J(`engranaje`, At)
}

function yn() {
  return J(`viga`, Mt_2)
}

function jn() {
  return J(`sombra-de-viga`, () => {
    let e = T_2(2, 2);
    return e.datos.set([0, 0, 0, 64, 0, 0, 0, 64, 0, 0, 0, 64, 0, 0, 0, 64]), e
  })
}

export default {
  id: "faro",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "faro",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 6,
    region: "johto",
    obstaculos: [
      {
        tipo: "cinta",
        direccion: { x: 0, z: -1 },
        forma: { forma: "rect", xMin: -178, xMax: -146, zMin: 272, zMax: 440 }
      },
      {
        tipo: "cinta",
        direccion: { x: 0, z: 1 },
        forma: { forma: "rect", xMin: -178, xMax: -146, zMin: 40, zMax: 208 }
      },
      {
        tipo: "cinta",
        direccion: { x: 0, z: -1 },
        forma: { forma: "rect", xMin: 146, xMax: 178, zMin: 272, zMax: 440 }
      },
      {
        tipo: "cinta",
        direccion: { x: 0, z: 1 },
        forma: { forma: "rect", xMin: 146, xMax: 178, zMin: 40, zMax: 208 }
      },
      { tipo: "muro", forma: { forma: "rect", xMin: -113, xMax: -87, zMin: 337, zMax: 363 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 87, xMax: 113, zMin: 337, zMax: 363 } },
      { tipo: "muro", forma: { forma: "rect", xMin: -113, xMax: -87, zMin: 117, zMax: 143 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 87, xMax: 113, zMin: 117, zMax: 143 } },
      { tipo: "muro", forma: { forma: "rect", xMin: -238, xMax: -194, zMin: 410, zMax: 442 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 194, xMax: 238, zMin: 38, zMax: 70 } }
    ],
    cintasSoloAlPisar: true
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#23757a",
    calcos: [],
    sueltas: [],
    carpeta: "faro",
    porCodigo: {
      piso: "faro",
      pintura: 10465474,
      muros: {
        pilar0: "pilar",
        pilar1: "pilar",
        pilar2: "pilar",
        pilar3: "pilar",
        cajones0: "cajones",
        cajones1: "cajones"
      }
    },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [
      { sprite: "pilar0", obstaculo: 4, brillo: "destello" },
      { sprite: "pilar1", obstaculo: 5, brillo: "destello" },
      { sprite: "pilar2", obstaculo: 6, brillo: "destello" },
      { sprite: "pilar3", obstaculo: 7, brillo: "destello" },
      { sprite: "cajones0", obstaculo: 8 },
      { sprite: "cajones1", obstaculo: 9 }
    ],
    fisuras: { semilla: 64112, sueltas: 0, alPie: 0 },
    faro: { pilares: [4, 5, 7, 6] }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-mysterious",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "faro", paleta: [1909031, 3488579, 4212303, 5857644], oscuro: 1118999, pintar: VT }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "pilar", receta: e => Xr_2(e) }, { nombre: "cajones", receta: e => ti(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesFaro,
};
