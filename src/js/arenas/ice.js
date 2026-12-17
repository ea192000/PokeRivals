// HIELO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { imagenesDeMapas } from "/js/engine/pixel-map.js";
import { gt as Dt } from "/js/game/scatter-points.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { PR_ens_xl as I } from "/js/arenas/common/art-base.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { s as w } from "/js/engine/filter.js";

var W = {
    vida: .7,
    esperaMax: 2.6,
    escala: .13,
    colores: [16777215, 14217983],
    radio: 6,
    semilla: 24081
  };

var ya = {
    velMin: 30,
    diferencia: 25,
    porSegundo: 40,
    vida: .4,
    color: 15136511
  };

var G = {
    vida: 3.2,
    separacion: 5,
    ancho: 2,
    color: 4157336,
    alpha: .85,
    paso: 5,
    maximo: 480
  };

var ba = {
    porSegundo: 55,
    vida: .55,
    colores: [16777215, 9225450]
  };

var xa = class {
    destellos;
    mapa;
    fx;
    acumulado = new WeakMap;
    ultimaMarca = new WeakMap;
    marcas = [];
    trazo = new E;
    sorteo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, n.addChild(this.trazo);
      let i = T().spark;
      this.destellos = Dt(e, W.semilla, t, W.radio, !1).map((e, t) => {
        let r = new w(i);
        return r.anchor.set(.5), r.blendMode = `add`, r.tint = W.colores[t % 2 == 0 ? 0 : 1], r.visible = !1, n.addChild(r), {
          en: e,
          sprite: r,
          t: 0,
          espera: Math.random() * W.esperaMax
        }
      })
    }
    update(e, t, n) {
      for (let n of this.destellos) this.destellar(n, e, t);
      for (let r of n) this.estela(r, e, t);
      this.dibujarMarcas(e, t)
    }
    destellar(e, t, n) {
      if (e.espera > 0) {
        e.espera -= t, e.sprite.visible = !1;
        return
      }
      if (e.t += t, e.t >= W.vida) {
        e.t = 0, e.espera = Math.random() * W.esperaMax, e.en = Dt(this.mapa, W.semilla + 1 + ++this.sorteo, 1, W.radio, !1)[0] ?? e.en;
        return
      }
      let r = Math.sin(e.t / W.vida * Math.PI),
        i = _(e.en.x, e.en.z, n),
        a = v(e.en.z);
      e.sprite.position.set(i.sx, i.sy), e.sprite.scale.set(W.escala * a * (.6 + .4 * r)), e.sprite.alpha = r, e.sprite.visible = !0
    }
    estela(e, t, n) {
      if (!e.isAlive || e.estado !== `suelo` || !e.container.visible) return;
      let {
        vel: r,
        pedido: i
      } = e.patinada;
      if (Math.hypot(r.x, r.z) < ya.velMin || Math.hypot(r.x - i.x, r.z - i.z) < ya.diferencia) {
        this.acumulado.set(e, 0), this.ultimaMarca.delete(e);
        return
      }
      this.marcar(e), this.esquirlas(e, r, t, n);
      let a = (this.acumulado.get(e) ?? 0) + t * ya.porSegundo,
        o = _(e.x, e.z, n),
        s = _(e.x + r.x * .1, e.z + r.z * .1, n),
        c = Math.atan2(s.sy - o.sy, s.sx - o.sx),
        l = e.depthScale,
        u = T().streak;
      for (; a >= 1;) {
        --a;
        let e = (Math.random() - .5) * 12 * l;
        this.fx.smoke.spawn({
          texture: u,
          x: o.sx + Math.sin(c) * e,
          y: o.sy - Math.cos(c) * e * .4,
          life: ya.vida,
          scaleFrom: .16 * l,
          scaleTo: .05 * l,
          alphaFrom: .55,
          alphaTo: 0,
          tint: ya.color,
          blend: `add`,
          rotation: c,
          stretch: .3,
          depthScale: l
        })
      }
      this.acumulado.set(e, a)
    }
    marcar(e) {
      let t = {
          x: e.x,
          z: e.z
        },
        n = this.ultimaMarca.get(e);
      n ? Math.hypot(t.x - n.x, t.z - n.z) < G.paso || (this.marcas.push({
        a: n,
        b: t,
        t: 0
      }), this.marcas.length > G.maximo && this.marcas.shift(), this.ultimaMarca.set(e, t)) : this.ultimaMarca.set(e, t)
    }
    esquirlas(e, t, n, r) {
      let i = _(e.x, e.z, r),
        a = e.depthScale,
        o = Math.floor(n * ba.porSegundo + Math.random()),
        s = Math.hypot(t.x, t.z) || 1;
      for (let e = 0; e < o; e++) {
        let n = Math.random() < .5 ? -1 : 1,
          r = -t.z / s * n * (40 + Math.random() * 50) - t.x / s * 30;
        this.fx.particles.spawn({
          texture: T().spark,
          x: i.sx,
          y: i.sy - 2 * a,
          vx: r * a,
          vy: -(50 + Math.random() * 50) * a,
          gravity: 420 * a,
          life: ba.vida,
          scaleFrom: .1 * a,
          scaleTo: .05 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: ba.colores[e % 2],
          depthScale: a
        })
      }
    }
    dibujarMarcas(e, t) {
      let n = this.trazo;
      n.clear();
      for (let t = this.marcas.length - 1; t >= 0; t--) {
        let n = this.marcas[t];
        n.t += e, n.t >= G.vida && this.marcas.splice(t, 1)
      }
      for (let e of this.marcas) {
        let r = e.b.x - e.a.x,
          i = e.b.z - e.a.z,
          a = Math.hypot(r, i) || 1,
          o = -i / a * G.separacion,
          s = r / a * G.separacion,
          c = G.alpha * (1 - e.t / G.vida);
        for (let r of [-1, 1]) {
          let i = _(e.a.x + o * r, e.a.z + s * r, t),
            a = _(e.b.x + o * r, e.b.z + s * r, t);
          n.moveTo(i.sx, i.sy).lineTo(a.sx, a.sy).stroke({
            width: G.ancho,
            color: G.color,
            alpha: c
          })
        }
      }
    }
    destroy() {
      for (let e of this.destellos) e.sprite.destroy();
      this.trazo.destroy()
    }
  };

function Na(e, t, n) {
  let r = e.halfWidth,
    i = e.depth,
    a = (e, t) => ({
      a: e,
      eje: t,
      altoTex: n,
      filaEje: 0
    }),
    o = I(a(`x`, i), -r, r, t).map(Pa),
    s = I(a(`x`, n), -r, r, t),
    c = I(a(`z`, -r), 0, i, t).map(Pa),
    l = I(a(`z`, r - n), 0, i, t);
  return [...o, ...s, ...c, ...l]
}

function Pa(e) {
  let [t, n, r, i] = e.uv;
  return {
    mundo: e.mundo,
    uv: [{
      x: t.x,
      z: 1 - t.z
    }, {
      x: n.x,
      z: 1 - n.z
    }, {
      x: r.x,
      z: 1 - r.z
    }, {
      x: i.x,
      z: 1 - i.z
    }]
  }
}

function PRpisoHielo(ma, e, t, n) {
  t.hielo && ma.agregarMalla(k(n, t.hielo.escarcha), Na(e, n.piezas[t.hielo.escarcha]?.ancho ?? 1, n.piezas[t.hielo.escarcha]?.alto ?? 1))
}

function PRpartesHielo(e, t, n, r, i, a) {
  if (!t.hielo) return [];
  let o = new xa(e, t.hielo.destellos, r, a);
  return [{
    update: (e, t, n) => o.update(t, e, n),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "hielo",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "hielo",
    halfWidth: 380,
    depth: 480,
    superficie: "hielo",
    etapa: 9,
    volantesSobreHoyos: true,
    obstaculos: [
      { tipo: "hoyo", forma: { forma: "capsula", x1: -160.59, z1: 397.93, x2: -115.41, z2: 397.93, radio: 15.91 } },
      { tipo: "hoyo", forma: { forma: "capsula", x1: 82.13, z1: 345.68, x2: 107.87, z2: 345.68, radio: 23.63 } },
      { tipo: "hoyo", forma: { forma: "capsula", x1: 149.41, z1: 122.01, x2: 204.59, z2: 122.01, radio: 10.91 } },
      { tipo: "hoyo", forma: { forma: "capsula", x1: -130.03, z1: 95.47, x2: -89.97, z2: 95.47, radio: 16.47 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -55, z1: 435, x2: -25, z2: 435, radio: 21 } },
      { tipo: "muro", forma: { forma: "circulo", x: 300, z: 160, radio: 20 } },
      { tipo: "muro", forma: { forma: "circulo", x: -315, z: 330, radio: 20 } }
    ],
    clima: "nieve"
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#6cb4cc",
    carpeta: "hielo",
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [
      { sprite: "cristal3", obstaculo: 4, brillo: "destello" },
      { sprite: "cristal1", obstaculo: 5, brillo: "destello" },
      { sprite: "cristal2", obstaculo: 6, brillo: "destello" }
    ],
    calcos: [
      { textura: "hoyo", centro: { x: -140, z: 395 }, obstaculo: 0 },
      { textura: "hoyo-rama", centro: { x: 95, z: 345 }, obstaculo: 1 },
      { textura: "hoyo", centro: { x: 175, z: 120 }, obstaculo: 2 },
      { textura: "hoyo-rama", centro: { x: -110, z: 95 }, obstaculo: 3 }
    ],
    fisuras: { semilla: 7392, sueltas: 0, alPie: 0 },
    sueltas: [],
    hielo: { escarcha: "escarcha", destellos: 14 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-ice",
  // Trainers in the stands
  tribuna: ["lorelei"],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { cara: [11786999, 9814756], oscuro: 2839413, material: "hielo" },
  // Art that is not drawn by code (folder "hielo" of decorado.carpeta): layers and images, at the end of this file
  arte: { carpeta: "hielo", get capas() { return CAPAS; }, get imagenes() { return IMAGENES; } },
  // Floor layers drawn by code after the ground layer: (floor, mapa, decorado, textures)
  armarPiso: PRpisoHielo,
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesHielo,
};

// Layer definitions (kind, foot, base width, frames...) of the pieces of folder "hielo"
const CAPAS = {
    "piso": {
      "archivo": "hielo.jpg",
      "tipo": "piso",
      "celda": 5.12,
      "calidadGrilla": 2.49,
      "empalme": "entera",
      "costos": {
        "ancho": 0.436,
        "alto": 0.819,
        "anchoFinal": 0.436,
        "altoFinal": 0.819
      },
      "oscuro": "#2b5375",
      "ancho": 200,
      "alto": 200
    },
    "cristal1": {
      "archivo": "crisyalhielo.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 3.29,
      "baseAncho": 40,
      "pieX": 25,
      "pieY": 59,
      "huella": {
        "radio": 20.0,
        "medioLargo": 0.0
      },
      "ancho": 49,
      "alto": 59
    },
    "cristal2": {
      "archivo": "crisyalhielo2.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 2.27,
      "baseAncho": 40,
      "pieX": 29,
      "pieY": 62,
      "huella": {
        "radio": 20.0,
        "medioLargo": 0.0
      },
      "ancho": 49,
      "alto": 62
    },
    "cristal3": {
      "archivo": "crisyalhielo3.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 2.56,
      "baseAncho": 72,
      "pieX": 43,
      "pieY": 50,
      "huella": {
        "radio": 21.0,
        "medioLargo": 15.0
      },
      "ancho": 86,
      "alto": 50
    },
    "hoyo": {
      "archivo": "agujerohielo.jpg",
      "tipo": "decal",
      "celda": 7.995,
      "calidadGrilla": 1.27,
      "agua": [
        18,
        3,
        95,
        15
      ],
      "ancho": 109,
      "alto": 20
    },
    "hoyo-rama": {
      "archivo": "agujerohielo2.jpg",
      "tipo": "decal",
      "celda": 8.535,
      "calidadGrilla": 2.22,
      "agua": [
        16,
        4,
        89,
        23
      ],
      "ancho": 105,
      "alto": 27
    },
    "escarcha": {
      "archivo": "hielodecoracion.jpg",
      "tipo": "tira",
      "celda": 4.267,
      "calidadGrilla": 1.1,
      "costura": 0.05,
      "firmeDesde": 3,
      "firmeHasta": 21,
      "ancho": 128,
      "alto": 23
    },
    "cancha": {
      "tipo": "calco",
      "ancho": 202,
      "alto": 202,
      "x0": -101,
      "zMax": 341
    },
    "linea": {
      "tipo": "tira",
      "ancho": 2,
      "alto": 20
    }
  };

// Their images, as pixel maps drawn by the game (js/engine/pixel-map.js)
const MAPAS = {
    "cancha": {
      "ancho": 202,
      "alto": 202,
      "paleta": ["#ece6d8"],
      "filas": [
        "91.20A91.",
        "84.34A84.",
        "79.12A20.12A79.",
        "75.9A34.9A75.",
        "71.8A44.8A71.",
        "68.7A52.7A68.",
        "65.6A60.6A65.",
        "63.5A66.5A63.",
        "60.6A70.6A60.",
        "58.5A76.5A58.",
        "56.5A80.5A56.",
        "54.5A84.5A54.",
        "52.5A88.5A52.",
        "51.4A92.4A51.",
        "49.4A96.4A49.",
        "47.4A100.4A47.",
        "46.3A104.3A46.",
        "44.4A106.4A44.",
        "43.3A110.3A43.",
        "41.4A112.4A41.",
        "40.3A116.3A40.",
        "39.3A118.3A39.",
        "37.4A120.4A37.",
        "36.3A124.3A36.",
        "35.3A126.3A35.",
        "34.3A128.3A34.",
        "33.3A130.3A33.",
        "32.3A132.3A32.",
        "31.3A134.3A31.",
        "30.3A136.3A30.",
        "29.2A140.2A29.",
        "28.2A142.2A28.",
        "27.3A142.3A27.",
        "26.3A144.3A26.",
        "25.3A146.3A25.",
        "24.3A148.3A24.",
        "23.3A150.3A23.",
        "22.3A152.3A22.",
        "22.2A154.2A22.",
        "21.2A156.2A21.",
        "20.3A156.3A20.",
        "19.3A158.3A19.",
        "19.2A160.2A19.",
        "18.2A162.2A18.",
        "17.3A162.3A17.",
        "17.2A164.2A17.",
        "16.2A166.2A16.",
        "15.3A166.3A15.",
        "15.2A168.2A15.",
        "14.2A170.2A14.",
        "14.2A170.2A14.",
        "13.2A172.2A13.",
        "12.3A172.3A12.",
        "12.2A174.2A12.",
        "11.3A174.3A11.",
        "11.2A176.2A11.",
        "10.3A176.3A10.",
        "10.2A178.2A10.",
        "9.3A178.3A9.",
        "9.2A180.2A9.",
        "8.3A180.3A8.",
        "8.2A182.2A8.",
        "8.2A182.2A8.",
        "7.2A184.2A7.",
        "7.2A184.2A7.",
        "6.3A184.3A6.",
        "6.2A186.2A6.",
        "6.2A186.2A6.",
        "5.2A188.2A5.",
        "5.2A188.2A5.",
        "5.2A188.2A5.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "3.2A192.2A3.",
        "3.2A192.2A3.",
        "3.2A192.2A3.",
        "3.2A91.10A91.2A3.",
        "2.2A89.16A89.2A2.",
        "2.2A87.5A10.5A87.2A2.",
        "2.2A85.4A16.4A85.2A2.",
        "2.2A83.4A20.4A83.2A2.",
        "2.2A82.3A24.3A82.2A2.",
        ".2A82.3A26.3A82.2A.",
        ".2A81.3A28.3A81.2A.",
        ".2A80.3A30.3A80.2A.",
        ".2A79.3A32.3A79.2A.",
        ".2A79.2A34.2A79.2A.",
        ".2A78.2A36.2A78.2A.",
        ".2A78.2A36.2A78.2A.",
        "2A78.2A38.2A78.2A",
        "2A78.2A38.2A78.2A",
        "2A77.2A40.2A77.2A",
        "2A77.2A40.2A77.2A",
        "2A77.2A40.2A77.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A76.2A42.2A76.2A",
        "2A77.2A40.2A77.2A",
        "2A77.2A40.2A77.2A",
        "2A77.2A40.2A77.2A",
        "2A78.2A38.2A78.2A",
        "2A78.2A38.2A78.2A",
        ".2A78.2A36.2A78.2A.",
        ".2A78.2A36.2A78.2A.",
        ".2A79.2A34.2A79.2A.",
        ".2A79.3A32.3A79.2A.",
        ".2A80.3A30.3A80.2A.",
        ".2A81.3A28.3A81.2A.",
        ".2A82.3A26.3A82.2A.",
        "2.2A82.3A24.3A82.2A2.",
        "2.2A83.4A20.4A83.2A2.",
        "2.2A85.4A16.4A85.2A2.",
        "2.2A87.5A10.5A87.2A2.",
        "2.2A89.16A89.2A2.",
        "3.2A91.10A91.2A3.",
        "3.2A192.2A3.",
        "3.2A192.2A3.",
        "3.2A192.2A3.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "4.2A190.2A4.",
        "5.2A188.2A5.",
        "5.2A188.2A5.",
        "5.2A188.2A5.",
        "6.2A186.2A6.",
        "6.2A186.2A6.",
        "6.3A184.3A6.",
        "7.2A184.2A7.",
        "7.2A184.2A7.",
        "8.2A182.2A8.",
        "8.2A182.2A8.",
        "8.3A180.3A8.",
        "9.2A180.2A9.",
        "9.3A178.3A9.",
        "10.2A178.2A10.",
        "10.3A176.3A10.",
        "11.2A176.2A11.",
        "11.3A174.3A11.",
        "12.2A174.2A12.",
        "12.3A172.3A12.",
        "13.2A172.2A13.",
        "14.2A170.2A14.",
        "14.2A170.2A14.",
        "15.2A168.2A15.",
        "15.3A166.3A15.",
        "16.2A166.2A16.",
        "17.2A164.2A17.",
        "17.3A162.3A17.",
        "18.2A162.2A18.",
        "19.2A160.2A19.",
        "19.3A158.3A19.",
        "20.3A156.3A20.",
        "21.2A156.2A21.",
        "22.2A154.2A22.",
        "22.3A152.3A22.",
        "23.3A150.3A23.",
        "24.3A148.3A24.",
        "25.3A146.3A25.",
        "26.3A144.3A26.",
        "27.3A142.3A27.",
        "28.2A142.2A28.",
        "29.2A140.2A29.",
        "30.3A136.3A30.",
        "31.3A134.3A31.",
        "32.3A132.3A32.",
        "33.3A130.3A33.",
        "34.3A128.3A34.",
        "35.3A126.3A35.",
        "36.3A124.3A36.",
        "37.4A120.4A37.",
        "39.3A118.3A39.",
        "40.3A116.3A40.",
        "41.4A112.4A41.",
        "43.3A110.3A43.",
        "44.4A106.4A44.",
        "46.3A104.3A46.",
        "47.4A100.4A47.",
        "49.4A96.4A49.",
        "51.4A92.4A51.",
        "52.5A88.5A52.",
        "54.5A84.5A54.",
        "56.5A80.5A56.",
        "58.5A76.5A58.",
        "60.6A70.6A60.",
        "63.5A66.5A63.",
        "65.6A60.6A65.",
        "68.7A52.7A68.",
        "71.8A44.8A71.",
        "75.9A34.9A75.",
        "79.12A20.12A79.",
        "84.34A84.",
        "91.20A91."
      ]
    },
    "cristal1": {
      "ancho": 49,
      "alto": 59,
      "paleta": ["#beebfc", "#030756", "#0f60aa", "#6fb3e4", "#3388cc", "#6eb2e3", "#dff5fc", "#549cd5", "#8dc7eb", "#052f7c", "#16005b"],
      "filas": [
        "21.B27.",
        "20.BJB26.",
        "20.BGEB25.",
        "19.BHGDEB24.",
        "19.BGAGDEB23.",
        "18.2B2AG2FEB22.",
        "18.BG2AGF2DEB21.",
        "17.BC3AG3DFCB20.",
        "17.BG3AGF3DFEB19.",
        "16.BI5AF3D2FEB18.",
        "15.BHG4A2G4DFDEB17.",
        "15.BG6AGF4D2FEB16.",
        "15.B2G5AG6DFAB16.",
        "15.B3G4AG3DF2DAEB16.",
        "15.BGA2G2A2GAF3DA2EB16.",
        ".2B12.BG2A3G2FGDFDA2CEB10.3B3.",
        ".BI2B10.BAG2AGF3DAIAE2CEB8.2BCAB3.",
        ".BGA3B9.BG2AG2F3DA4CEB6.2BJGADB3.",
        ".B2GFA3B7.BG2AGF4DA4CEB4.KBJG2AGFB3.",
        ".B2G2DFA3B5.BG2AGF4DA4CEB4.BG3AG2DEB2.",
        ".BGAG2F2DA2BK3.BG3AF4DA4CEB4.B2G2AG2DFB2.",
        ".BGAGF3D2FAB3.BG2AG2F2DFA4CEB3.B2AGAGF3DB2.",
        ".BG2AG4DFAEB2.BG3A2F2DFA4CEB3.BGA2GAD2FDB2.",
        "BIG2AG2F3D2EB2.BIG3A4DA4CEB2.BI3AGA2ICEB2.",
        "BG5A3DA2CEB2.BG3AF3DA4CEB2.BG4A4CEB2.",
        "BG4A2G2DA2CEB2.B4A4DA4CEB.BI3AG4CEB3.",
        "BG4A2FGAE3CEB.BAF2A3DFA4CEB.B4AG4CEB3.",
        "B2G2AG2DFD4CEB.BA2FA4DA4CE2BI4A5CB4.",
        "2B4GF2DFA4CEKBAF2D4FA4CE2B4AG4CEB4.",
        ".BG2AG4DF4CE2BAFD2F4D4CE3B3A5C2B4.",
        "2.BG2AG3FDI4CEBA2D2F4D4CJBHEJ2A4CEB5.",
        "2.BG2AGDF3D4CEB2FD5FD3C2BAGEBA5CEB5.",
        "3.BG2AG4DA4CEB7FD2CBAGAGDCB4CEB6.",
        "3.B4A5D4CEB7FDCBAG2A2FHB4CEB6.",
        "4.BG2AG3DFA3CE2BDFH3FDCBG2AG3DB4CB7.",
        "4.BG3A2F3D4CEB2FE3FH2J2GAG2DFEB2CEBK6B",
        "5.BG2AG3DFA3CEBJFE3FHCJA2GF2DFHB2C3BD4GB",
        "5.BD2AGFD2FD4CEBDE3FEB2A2G3FIFBCE2BHDG2AEB",
        "6.BG2AG2F2DA3CE2B2EF2EBG2AG2AIEB2CEBC2DGA2EB",
        "6.BJ3AD2EDF4CEB5EBG2AD3CEBCE2B3FG3EB",
        "7.BADAG4EA3CEB4EBI3A4CEBCBC2D2FID2IB",
        "7.2B2F2I4E4CEJ3EBG2AG4C2B2CF3DI2CEB.",
        "8.BA2FA4EF3CEB3EJG2AH3CEBCED3FH2CEB2.",
        "8.BJI2DA4E4CEBEB4A4CEB2E2DFH2CEB3.",
        "9.BAD2F4EF3CEBEB3AG4CEB2E3D3CB4.",
        "9.HBA2FA4E2CAHIEB3A4CEB3E2F2CEB5.",
        "9.2BA2FA4EFCAFABJF2A4CEB3EF3CJ6.",
        "8.BDAFAFAF5EIFAJA2FA4CEB2EF2CECB6.",
        "7.B2D2AF2ADF3EAFDAH2FDE3CHB2EH3CH2B6.",
        "6.BFA2G4AFDA2EAFI2A2FA4CEB2E2CFAE2HB5.",
        "5.BD8A2F4AF4ADF3CIABE8AEB4.",
        "5.BDG5AFDI11A4F2AD8AFEB4.",
        "5.BFD3G3E4A2F16AH3CA3EB4.",
        "5.B2DF4EI2GAFDG17A4C2EB5.",
        "6.BD4EDI2DIFI7AG2E2F2D2G3H4C2B5.",
        "7.5BFI2D2H6GH5E5D3H4B7.",
        "12.2B2D2H3D9E2D3FAH2B10.",
        "14.3BHF2D7E9B12.",
        "17.11B21."
      ]
    },
    "cristal2": {
      "ancho": 49,
      "alto": 62,
      "paleta": ["#3281c4", "#172c79", "#042565", "#8dc7ed", "#afe2fa", "#2f81c5", "#b6e3f9", "#1f61a6", "#e6fafd", "#cdf1fb", "#418cc9"],
      "filas": [
        ".3C45.",
        ".C2IB2C42.",
        ".CEG2IK2C40.",
        ".CKGEIJIG2CH37.",
        ".CFIEGI2J2I3C35.",
        "CDFDG2EI4JIH2B33.",
        "CDFKG3EI4J2IC33.",
        "CD2FI4EJI2JIJDB32.",
        "CD2FDG4EG2JIGJC32.",
        "CD2FKG5EJI2GJDB31.",
        "BA2FAI3EGIDEJ2GIC31.",
        "BA3FD2GIKA2FI3GDC30.",
        "B4FAIK5FDGEGIC30.",
        "BA2FAED7FI3GDC29.",
        "CA2DEDK4F2AFE3GJC29.",
        "CA3BADA5F2AI3GKC28.",
        ".C4BKA5F2AD2GEJC28.",
        ".CH4BD7FAIGEGDB27.",
        "2.CH3BH4A4FDE2GJC27.",
        "2.CH4BD6F2AI2EGDC26.",
        "3.C5B4FAF2ADG2EIC26.",
        "3.CF4BD7FAIE2GDC25.",
        "4.C4BH8F2E2GJC13.BC10.",
        "4.CH4BD6F2AI3GDC11.BCJC9.",
        "5.C4BH5F3A3EGIC10.BCIKC9.",
        "5.CH4BD3F5AI3GDB8.BCIJFKC8.",
        "6.C4BH3F5A2E2GIC7.BCI2J2FC8.",
        "6.CH4BD2F6AI3GDC5.BCI2JI2FKC7.",
        "7.CH4BA4F3AG2EGIC5.CI3JG2FA2C6.",
        "7.CH4BD2AF5AI3G2C4.CI3JA2F2KC6.",
        "8.CA3BH8A2G2EIC4.CIEGIKGKBHC6.",
        "8.CF4BD8AI3GKC3.BI2EI4BCB6.",
        "9.CF4BF7AEG2EIC3.B3EI4BC7.",
        "9.CH4BD7AFI2EGKC2.BG2EI3BKC7.",
        "10.CH3BHF7AE2GEJC.CH3ED3BKC7.",
        "10.BH4BDF5AFAI2EJD2CGDEGH3BKC7.",
        "11.CF4B7AF2G2EI2CIDEG3B2HC7.",
        "3.C2B4C.CH4BD8AJ2EG2CJ2DGH2BHC8.",
        "3.CIJ3IJCBCH3BH8A4EIC3DG3BHC8.",
        "3.CD4JDJ2CA4BD8AI2EGC3DE3BKC2.4C2.",
        "3.CDAI2J2DJ2CH4B2AF3A2F3EGI4D3BACBCD2IDB.",
        "3.CD2AIJ3DECH4BDF7AI2EGH2DH2B2A2CI2J2DB.",
        "4.B3AI4DECF4B2F6AE2GEI2DH2B2HCG2JIADB.",
        "4.CAFJKG4DEC4BD2H6AI2EGHDABHA2CJEIAFDB.",
        "4.2CH3B5DEC4BF4H2AF3EGIKA2HKCI2EDBHCB.",
        "5.2CH3BG4DEC3BD5H3AJ2EGB3A2KGEI2BHC2.",
        "6.2CF3B5DEC3BD6HFDGEGI3ACGEJA2HCB2.",
        "7.2CH2BH5DECBHDK7HI2GJH2AG2ED2BAC3.",
        "8.2CF3B5DECBADF5HFG3EJKD2EG2BHC4.",
        "9.2CF3B5DKBF2DA4H2KJE3JIEGDHFAC4.",
        "10.2CF2BH4DEKFAD3K3HK2GEIGI2GHFD2C4.",
        "11.2CFKBA4DEAF3DKA2DKDI2JG2I3DC2DC3.",
        "11.3CA2FA3DJE2AE3DJ2DEI3JG2IJIJ2DEC2.",
        "10.CH2DC2D2AEGJ2I2JI2JEJ3IJ4EGD5EJC.",
        "9.2C3D4EJ5EGJIJ4EJIJ5EJHAKGIEDC",
        "9.CDEJIJEA2HG4EIJ3EG3EG2JEGIJDKHF3AKB",
        "9.CDKAF2A2H3AJ2G2ID2AHJEGE3J4AD3H2ACB",
        "9.CK3A3H2AF3AE4AF3H3I2D3AFK5CB.",
        "10.9C4AE4A5HI3DKA3C7.",
        "18.4CHKAHB3CB2HJ2DHCB10.",
        "22.5C3.2CHEHCB12.",
        "32.3B14."
      ]
    },
    "cristal3": {
      "ancho": 86,
      "alto": 50,
      "paleta": ["#3d8dd2", "#97cff6", "#091c69", "#014a9d", "#c3eafd", "#f0fefe", "#368ad1", "#145eaa", "#d8f4fd", "#59a2dd", "#00216c"],
      "filas": [
        "25.4C57.",
        "25.CEIH2C55.",
        "24.CJEF2B3C53.",
        "23.2C2EFI3B3C51.",
        "23.CB2E2F4BA2CH49.",
        "22.CA3E2FI5BG2C48.",
        "21.2C4E3F7BC48.",
        "21.CJ4E4F5BJDC47.",
        "20.CH6E3F4BI2DC13.3C31.",
        "20.C7E3FE2BEA2D2C10.2CBAC31.",
        "19.CJ7E2FIG2AB4DC9.2CEFG2C21.3C6.",
        "19.C8E2FJ5A3DC8.CJ2EI2AC18.3C2BC6.",
        "19.CAEI6FB5AB3D2C6.2C4E2G2C15.3CI2FGC6.",
        "5.4C10.C2AG4ABF6AB4DC6.CBI2EJ3GC13.2CJ4FJA2C5.",
        "5.C2B4C7.2C5A2GI8A3DC6.C2B2FA3GC12.CJ5FE3AC5.",
        "5.CB3F2E4C4.C8AB6AB3D2C4.CA2BIF3AGC12.CE5F4AC5.",
        "5.C2B3F4E2C3.C8AI6AB4DC4.C4BI4GC5.3C3.C2BE3FB3AGC5.",
        "5.C3B4F2IEC3.2C6AGI8A3DC3.2C5B4GC3.2C2JC2.2CI2B2FIG4AC5.",
        "5.C3B6FEBC3.C7AJB5AGB3D2C2.CA4B5GC.3C2FAC2.C4BIFBA2GABC5.",
        "5.C4B4F2AI2C2.C7ADB4A3C4DC2.CA3BF5G3C3FBGC.2CE4BIBEJ2DKC5.",
        "5.C4BE2FI3AB2C.2CG5ADE3AGCI2C3DC.CGA3BI4G2C5F2AG2CE4BEH5DC6.",
        "5.CBI3B2F5ABC2.C5AGD4ACBFB2C3D2C3A2BJ3GCJ5FBG2ACG6B6DC6.",
        "6.C2DB2FIG4ABJC.C4AG3DB2AC2F2BAC2DC4ABED2GHC6FG3AC5BE6DC7.",
        "6.2C4DF5AGB4CAGAG3DBACH2F4BCDC5AED2GCKI4FB4AC5BE5D2C7.",
        "7.2C3DHF6AB3C2GA4DHGCI2F5BCDKAG2AGD2GCIB3FI6AC3BI6DC8.",
        "8.C4D2B7A2CDGA5DAC4F5B2C4A3DGCE2B2FBG4AGC3BG5D2C8.",
        "8.2C4DF6ABG2C7DCJ4F5BDKD2AB3DC4B2F2ABEHDKC2BE6DC9.",
        "9.2C4DI6AB2C7DC5F3BE2DCD2AB3DCI4BIA5DC3B6D2C9.",
        "10.C5DB6ABCK6DC5F2BEH2DKDA2G2DCH4BEH5DKCG2B5DAC10.",
        "11.C4DB7ABCA5DC5F3B3DCDHA3DCE4BI6DC3AH4DG3C9.",
        "9.4C4DB8ACG4DCGAE3FE4DC2DA3DC5B7DC2AJ3DHAGCE4C6.",
        "7.3C2ECG4DB6ABA2G3DC4ABF5DCD2G2JCA4BI6DCAGB3DHGAC4EB3C4.",
        "4.4C5ECA3DG7ABG4AC5AF5DC5JC5BG5DGC2AH2DH2GJC2B5E3C2.",
        "2.3CI2F5EBCB3DAG5AJE4B2C4AJ5DC4BCG4BE5DAHCGB2DH2ABC4B4EIE2C.",
        "2.CEF7E5B3DB3AJ2E6BC4AJ6DC3BC5BH4D2GC2AHDHGA2BG2B6EFIEC.",
        ".2CE3F5E7B2D2A2E8BC4AJH4DAC3BJ4BE4DH2AC9B7E2FJAE2C",
        "2CE2BE4F22EBCB4AE4DAC3BE4BG3DH2GC4B10E2FI4AJEC",
        "C2E6B4F19EBCB4AE4DAC4BE3B3DH2ABC2B10E3FB6AEC",
        "C7B2D3A5EIE2FI10ECJB3AB3DGAC2BE2BEBJ3D2G2BHB4E3F2EB3DG6A3C",
        "2C5B2DG4AGE3F10EFI3EJB3AB2DAG3B4E2BHD2A5B7E2FE4DA2GDA3C2.",
        ".4CH2D7AE3F9EFI6E2BABDG3B21E4F2E5DAGD2C4.",
        "4.4C6AJEBAE10F9E2BJB6EIF13E2FEG2AB2EG5D3C5.",
        "7.6CGBEB5A4DE5F15EI3F9E3FB6AB2E6C7.",
        "12.3CE6A3DH2E3B6F8E15FB3H5AGABAC12.",
        "14.4CDAG4D2E8BE8FIB6ABE4FE5H4A5C13.",
        "17.7CG2E8BJ3BFE6D7A2BFB7H4C17.",
        "23.2CE8B2J3B2E5DH7A2BI6H3C20.",
        "24.5C5B2J3BE6D7AJ2BEJ3H3C22.",
        "28.7CA3BA4D9C3BEB4C24.",
        "35.10C7.7C27."
      ]
    },
    "escarcha": {
      "ancho": 128,
      "alto": 23,
      "paleta": ["#bde6fa", "#bee7fb", "#8aaacf", "#daf6fd", "#bce8fb"],
      "filas": [
        "32.6C67.5C18.",
        "4.3C9.3C12.C5DB2C29.CDC22.3C6.CA4DB2C16.",
        "4.D2AC4.DC.C3DC.C6.CA5D3AEA2C10.5C2.2C.CBC2.2C3DA2C5.2C9.3C4D4C6D3AE2C14.",
        "4C2A6CB3CAB3CD4C2A3DC8D11CA5DAC2B6CDABC2AE2A4CAD9C12DC8DA15C",
        "2C21D2C3D3CA5D4C7DCD3CD2CA11DA7D2C12D4C2DBA2D3CA5D4C7D2C6D",
        "A2B3A3EAC11DC2DCB4AC6AE4ACABCBAEAE7AE3DCB2ADBABD2ACAB9ADAECAE11AC3AC2AB2A2CBADC2B2A2BAEA",
        "B2A3EBABCDCBEABEAC2AC2BACEB2AE3B2EB2AE2BCAECBABA2B3ACB3A2BCDC3A2E2ABCDA3EA6EAEA5BE2ABAEA2CAEBE2AEBEC2ACACBC2BA2E2AB",
        "BABAEABAEBEBEAEC3B2A3EB2EBE2B3EBA2E2B3EAB2EBAEB2AEAE2AB2AECEDEAB2AB3EB2AE2B2E2A2E2B2EA4EA3EAE2CEBEA2B2EBEBE2B5EB2EB2E",
        "B3A2BA2B11E8B2A5B8EA2B7A5B2A2B7A4EB2AB11E4A2B5E8B7E10B2A2B",
        "B4ABA6B7E8B2AB3AB8EA2B8A7B8A4EB3A3B8E6B5E11B4E11BA2B",
        "B3AB3A6B5A5BAB3A2B6A4B3A2B8A2B2AB13A3B2A3BA3B8A2B5E2A27B",
        "B7A6B5A4B2AB3A2B13A6B4A2B8A5B4A2B2A3BAB11AB5E29B",
        "4B16A7B2AB12AB56A10B2A9B2A6B",
        "A3B9ABA2B7A2EAE70A2BA2B3E2B13AB6A",
        "11A2B12AEA2EBE52A3B12AB7E3B11A2B3A2BA",
        "3AEABAEAE2AB2E4AEB2ABE3C2EA2B3ABE2ABE4B2AEB2AEBABAEA2E4A2BE2AB5AE3A2BA3EA2BAEAEAE5AEA2EA3EAE2AE6AE2AE2A2BA",
        "4EAEA2EB2E3ABEAB2EAECA4D3C2EABDE3AB9AEAE2AE2A2B2EAEABABADE2AE6CB4C3EBAB2AE3A3EC3DA2CEB2A3E5A2EB2AEBE",
        "4A2BD3A3EAE2CA3BACA5D2AD2CB5ACE3AEB3AEABA2CAEB3EABE4AEAE2CA4DABC3DB2C4A2EACEAB2D4C2ACE2AE4A2B6AB2DA",
        "4DBC4D2C2AC2D3A2CE3A4D2C2AC2DBEA2EBABA3CABABCAE3A2C4AB3D3C8D2B6DCADBABC6A4D2B3A2DABE2AB6D2A2D",
        "CEBE2A3CD3A3DAB2DB3A3D3A10DBADA3DCAD4A2C15DA2D4A3CBA3D2A2D3A2D2C3D2AB6D3A4D4ACEBECA2C",
        "6CBD7CA20DB4CA5CB8CDA2CB10DA24CAD5CADAC2DADA14CAD",
        "6C2A2CB27CA7C2AC.CA26C3.5C.2C.CAD8CD24C2A",
        "51.2C75."
      ]
    },
    "hoyo-rama": {
      "ancho": 105,
      "alto": 27,
      "paleta": ["#010d1f", "#5684b3", "#a6d2ed", "#c6ecf9", "#314e7e", "#051632", "#000a1b"],
      "filas": [
        "105.",
        "65.E2.CD35.",
        "63.EDC2DB2C.D32.",
        "51.BDC2.D2CBDCB2E3BCBCBCB19.2C8E.F",
        "50.EDCB.C2BDC2BEF2EF3B2DCBC15.7DB3FEBF.",
        "46.EDCE2CB2D2BEBE3F2AGA2E5B3DED2C5.E3CB2E2F3ED6.",
        "46.3C2DC3BEF4E8AE4F3BD3C2.C2DCB2EF2EAGDC8.",
        "44.B2D4BEF3E4AG8A2G2AE.FE3B3D3BEFEFGF2DB10.",
        "41.DCD3BEF2E2F24A2FE3B4FGABDCB12.",
        "40.ED2B2F2EF3AG10AG16A3FG2AG2D2B14.",
        "19.CD.2D13.3C2BEFEFG15AG4AG2D2AG5A2G3A2GDCDB16.",
        "19.CBD2BD3C.D5.ECDCBE2FG2AG5A2G8AC3DCD2C3.3C2DC3GADEB2C17.",
        "16.EDCDB2EF2B2D3C2.E2C2BEFE7A2GBD2FAG3A2GFB2DB9.CB2.C3DCB20.",
        "15.2D3BFEGA2E2BD3BCD2B2EF3AG3AGAE2CDCB2C2A2G2AE2B2D38.",
        "12.EDC2BE2FG5A3FE2BCBE2F8AE3CBDCE4.DE3AGEF2B2C36.",
        "8.ED2.C2BE2F2AE2CDG2AGAE2FEFEAG5A2GCB2D10.CD2G2A3FEBD35.",
        "8.DCDBEF3EDCB.B.2CBAG2AGAF7AFD5CB12.DBE2GAGEFEC34.",
        "8.2CB2FGDBDC7.2CD2G7AGCD2B19.CBDG4AFC2F32.",
        "6.BD4E2C2.2C8.3CDF3AGEDBDBC23.2DG2AF2E3D30.",
        "5.C.EBDB17.3CDACDCEDC25.2B7AFED29.",
        "4.CEBC23.3C29.DEF2GBD3.D2FC28.",
        "2.BCDB56.DEF2ADF5.F.ED27.",
        ".BD58.2EFGDB11.C26.",
        "61.B2EB40.",
        "60.DEB42.",
        "59.DB44.",
        "58.C46."
      ]
    },
    "hoyo": {
      "ancho": 109,
      "alto": 20,
      "paleta": ["#021124", "#3a679f", "#c6e7f9", "#b3daf7", "#81bbe7", "#011125", "#112546"],
      "filas": [
        "109.",
        ".BE49.C2E2.E3CDCD2B43.",
        "2.E.BED24.EC3.DCD8.C3.CDCE8BED44.",
        "4.DAGB2D3.ECD.E12.ECDCD4BCD4.ECDE.EDC2E2B2GAGCD46.",
        "6.CGABD5C2B2D10.2DE4BG3BCD2.2CDE2CB2EA3FACE8.2E38.",
        "6.CEC2A3BG2FG2BC4.2C.DC2EBF4AFG3BCDE2D3BEB4ABC3D7.DC38.",
        "10.D2E2CE2DAG2BC4EC2EBFAF5AFAGB3E4BGF5AGBCE6.DCBDC37.",
        "18.DAF3BCD2EB2A2F2A2FAF3AFGE2BGF8AF3BC2.ECD4BDC5.C7.D22.",
        "19.C2AF2BEBAF3ACDEDE4AF5AF10AF3BDC2E2B2FBEBCD.2CD3.E2C2BED20.",
        "18.CBDB5F2ACD6.ED2F15AF3AF2B2EBFAF2AFG2B2C3DC7B2DCD2.C14.",
        "21.DC3ACD11.DC21AGB4F3AFAF2B2C2E3BGF2AFBDE2.DE.3D2C2E2B2GA.",
        "23.CD17.DE4F5A.ECEAF12A4F2GE2BF2AFADC2ABDC2D7B2.ED4.",
        "42.CB3ADCDBCD.D2C2D9AB2D5AF2A3FG2DCEDAF5BF2ABCD8.",
        "40.2C2B2F2C3D4.DC2.CE3FAFGCE2CDEA2F4ADCE5.C5AGDCBC10.",
        "39.EC2BAG2CD9.B.DECAFGC.E2CD2.C3AECE9.CA2CD15.",
        "38.DCBGAD.E16.EC10.DCD32.",
        "37.C2BGD30.ED35.",
        "36.DB.C69.",
        "35.BGD71.",
        "34.GA73."
      ]
    },
    "linea": {
      "ancho": 2,
      "alto": 20,
      "paleta": ["#ece6d8"],
      "filas": [
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A",
        "2A"
      ]
    },
    "piso": {
      "ancho": 200,
      "alto": 200,
      "paleta": ["#4687bd", "#e2f4fd", "#b3daf7", "#81bbe7", "#b3dcf8", "#99c8ed", "#4b8dc1", "#d4ebfb"],
      "filas": [
        "43A4D37ED2EC45EH40B2C2E3C2E17A",
        "17AD7AGD16A4D34E2CED2EC45E41BC3E3CE13A2G3A",
        "17AD7AG16A5D3E2C29EC2ED2EC45E40B3C3E2CE18A",
        "18AD6AD15A6DE2C5EC10ECECEC10E2CEC19EC7EC20E40B4CE2CE19A",
        "17AGD22A6D14EC5ECBCEC4EC6ED20EC7EC19EC39BCE3C4E19A",
        "19AD4AD16A7D18ECE2C12ED49E40B5C3EG19A",
        "7A2B10ADA2D18A7D5EC26ECED49E39B7C2E9AD10A",
        "7A2B11AD20A7D5EC27ED6EC13E2C7EC20E10B2D11BD14B7C2E21A",
        "20AD19A7D24ED6EC2ED6EC12EC2BC5E5C16EC12B3D8BD13BCE7C22A",
        "19AD20A7D25E2D5ECED19EC2BC3E8CEC12EC16B3D6BD11B9CE22A",
        "19AD20A6D29E2D2E2C21E12CE3C12EC19BD5BD10BCE2CE4CE23A",
        "18AD21A5DE3C10EC13E5CD16E6C3E11CB3C10EC22B2D3BD8BCE2C2E3CE24A",
        "18AD21A5DE5C25E2CED11EC2E20CE3C10EC25B4D7B7CECE25A",
        "18AD21A4DE4CE3C22E4CEF3EC10E23C9EC28BH2DC5BC3E3C2E26A",
        "17AD22A2DE2C2E6C22E2C10EC7E14C3E6C4E2C2EC31BDHD4BC3E3CE27A",
        "5AD11AD22A2DEC2E3CE3C20E4CED16E12C3EDE14C32BDFD2FDBC3E3CE27A",
        "16AD24A2D5E4C6E2C6E11CED3C3EC11E12C2E14C33BC3B3D4EC2E28A",
        "16AD24A7D2EC5E3C6E12CED4E5C10E26C33BD6B3DEC2ED28A",
        "17AD24A9D7EC3E14C2ED2E2DE4C10E26C32BD7B3E5D16ABG10A",
        "17AD25A11D2E16C3EAGA3D2E7C6E10CD14C2EC31BD8B2C4EFG28A",
        "18AD24AG12DE13C2E2D3AD2A2E8C5E7C2E2DE14C2EC30BD9B5CECG28A",
        "17AGD23AGAGA11DE12CE2G3AD3AG3E6C5E7CEDE16CE2C15B3D11B2D9B6C23AD6A",
        "17AGDG22AG3A14DECE4C2EDG4AD4AG2AE6C7E3C2EDE20C18B2D9BDH9B6C24A2DG3A",
        "17AGD28A15DE2C2E6AGD7AGAE5C8ECE2DE8C2E12C19B4D4BD11B4CE28A2DA",
        "4DGAG12AD20AD7A15D3EG6AD11AE3C5EC4EDE9C3E13C26BD10B2CECEC30AD",
        "4A2D2GD7A5D18AD8A17DAG4A2D13A2E3C2EC5EDE8C5E13C21BF3BD10BCEC2E32A",
        "9A7D5A2D16AD8A15D2ADA3GD17AEC2E7DFDE7C5E16C19BDBF10B2CEC2E32A",
        "21AGA3D12AD9A14DG3A2DAG17A2G3D8CED3E3C5E16C2E2C17BHF9B4C3E32A",
        "26A5D7AD9A13D6AG2DG19A8CE2CE3D2ECEC2E17C4EC16B2D8B6CE33A",
        "23AG7A7D11A11D9AG3D18AECE7C3EC2DE11C2E6C7EC15BHD8B2C2E2CE33A",
        "33A3DAD12A8DGAG12AD18AE12C3E11CEF5C9E15BDEF6BCE3CECE33A",
        "21AB11AD2A2D13A6D17A2D16A2E11C3E10CEF2E2C10EC15BD2BD5B4CEC35A",
        "31A2D4AD55AE11C3E11CDE2CBC9EC14BCD7BCE4CE10AD9AE14A",
        "30A2D5AD56AE11C2E10CEDE4C7E2CEC13BD8B6C11AD9AG14A",
        "28A2D8AGAB54A23CDE4C8E2CEC21BCE4CE11AD24A",
        "27A2D9AD2AG53A2E20CEDE4C5ECE6C19BC2E3CE12ADG23A",
        "26AD11ADAG25AG28AG2E18CEDE5C6E5C3EC2BCE4C8B6C2E12AD10AG2D4AB6A",
        "25AD13ADG25AB28AG2E18C2DE9C2E2CBC5E2C2EC2E2C2BC3B7CE12AD9A3D13A",
        "24AG14AD25ABG29A2E17CEDE11CECE2C12EC2EDE4CE5C13AD8A2D15A",
        "40AD55AE18CDCE14C12E3CECE9CE13AD26A",
        "23AD16AD16ABG36AE17CED2E6C2E7C12E6C2E6CE5A2D6A2D26A",
        "23AD16AD15AG21A2C2E2G8AGADE17C2D2E6C2E16C3E13C2E7A2DB2A2D27A",
        "22AG17AD31A2G3E4C3E7AGA2E16C2ED3E4C4E16C2E14CEAG9A3D28A",
        "22AG17AD30A2G2ECE8CE6AE15C3B2CD3E4C4E16C2E14CEAG8AGD30A",
        "22AD18AD30A3E11C3E2CE13C8BD3ECEC4E33CE11AD30A",
        "21AD19AD28A2E15C2E14C12B2CE2C3EC3B2CE6CE8C2E10CE10A2D30A",
        "19AGD20ADG24AGAEC3EC3E2CE19CEC14B6C6BCEC2ECBCE7C6E7C2D9AD31A",
        "19AD22AD25A2EC11E19C28B2C2E11C2E2D3E4C2E2D8AD15AD16A",
        "19AD23AD23A3E2C11E2CEB13C30BC2E10C2E5D2E2C2E4D7AD14A4D14A",
        "18A2D5AB18AD22AE3C10EC2E2CE12C32B3E8CE9D2E7D5AD6A2G2A2F3DF4D13A",
        "18AD26AD20A3E9C6E13CE33BECE7CE20DAG2AG5A2GD9F4D9AC2E",
        "F16AD27AG10AD9A18E10C2EC34BEC3ECE2CE23D2AD4A3D11FD2FD2A5GE3C",
        "2F14AD14AD13AG20A17E11CEC35BE3C4ECE26D2G2D16F5D5E3C",
        "2F12AHG51A15E9CE3C14BH21B4C5E29D18F4D5C2E2C",
        "3FAG10AG51A15E6CB4CE14BH21B5C5E29D12F5EC4E5CE3C",
        "3FAG15A2G45AEC13E12C35BCE6C3E28D11F2E2CE12C2E2C",
        "3FC7AGAGE2CECE47A14EC4E6CE37B7C3E27D10FE3C6E9C4E",
        "E2FCF7A2E5C4E44A24E2C37B5C3ECE27D9FE3C7E9C4E",
        "2E3F7E2CE7C2E12A6D25A23E2C19BD19B4C2E3CE25D9FE5C6E9CEC2E",
        "3EFC4E5C2E9C3EG9ADA2G2D18AD4A8ECE5C9EC20BD18B4C2E3CE25D9F6C6E11C2E",
        "3EF5E3C5E10CE11ADAG2A3D20A10E5C2EC6EC21B2D17B3CE4CE24D10F6C5E12C2E",
        "3EF3C11E10CE9AGDG6AD2G17A2EC5E5CB10EC22BD17B8CE24D9FE6C3E15CE",
        "C3E8C6E11C9A2G8A3D16AECE13C3E5CEC21BH16B9CE24D8FE6CE9CE8CE",
        "2E12C2E12CE9AGD11AD14AE14C5E6C2D20BF16B3C2E2CE26D8F6C2E7CECDE7CE",
        "27CE11AD12AD13A2E12CED4E5C3E4D17BHD13B4C4E7D12A8D7FE6C2ECE7CE2CE6C",
        "3H22CECEG10AD25A2EC2E9CED5E6C2EBHBH2D7B3D7BD12B3C5E4DAG14A7D7F7C5E3CEDE3CEC5B",
        "3H3BCE19CEG10AD13AG4A3E3AEC3EDE8CED4E6C3E6B3D8B2D4BD11BCE5CE2D20A6D7FE10C4EDE5C6B",
        "BH5B19CE11AD4AG9AG6EC3E3CECED3E4CED6E6CEC9B4D6B2D2B2D10B2E3CEC2DA2G18AG5D5E2FE7C2EC4EDE3C8B",
        "2BH6B16CE12AD4AB9A4E4CE2CE5CED2E3CED4E9CEC20BHD2BD9B5C3E23AG5DE4CEFE7C5E2DCE2C9B",
        "10B14C27A2EC4E3C2E8CEDE3CDE14C22BH3DH7B6C2E25AG4DE4CE2D2E4CE4DFEFDEC10B",
        "11B12CE26AE3C8EC4E3C2EDECECDE7CE4CEC27BD6BE4C2E2G4AG20A5D3E2CEC2D3E2DE3CECDEC11B",
        "11BE10CE24A2GE4C13E4C2EDCEDE7C2E5C29B2D3BCE2C3EDG6AG19A5DECE3CECE3DF3E2CHFH13B",
        "11B3E8CE25AE6C14E3CED2ED3E5CE5C31BHD2BC2ECEC2D4AF22A6DE7C4E3CEBD2H13B",
        "11B2CE7CE25AECE3C20EDFD2ECFC5E4C34BD2EC4EDG4AD23A5DE8CE3C2EF17B",
        "11BE8CE26AE5C22ED2E2C6E3C36BD6EDG4AG23AG5DE2CEC4E3CED18B",
        "12B8CE25AE7CEC6EC12EDFDEC8EC36BDEC3E2D32A8D2EDE4CD18B",
        "13B4CE2CE24AE2C3ECECEC6EC12EFDEC9EC35BCEDE2CE2D34A6DFDE3C2ED18B",
        "14BCECE2C2E9A4E10A2EC5ECEC6EC12E2FE2C8EC34BC3ED2CE2D34A8D2C3EDH18B",
        "14B2CE3C2EG7AE3C3E6A2G24EC2E2CEDE3C8EC33BC2E2CEDECDAG34A7D2CE2D2EH17B",
        "15B5C2E8A2E6C6A3EC21E5CEDEC9ECEC31B2CECEC2E3D2A2G33A9D2ECBDF16B",
        "15B5C3E6A3E6C2E2GAE2C23E4CED2EC8E2CEC30B5C2E4DA4D3GAD14AD13A6DF3EC4BD15B",
        "15BE2CEC2ECE4A2E9C2EDE3C17E3C5EC2D16EC28B5CE2D3E6AG3DGD28A5D5C5B3D12B",
        "14BFCE3C5E5CE6C4EDE3C18E2C4EF2ED10E2CECE6C23B5C2D2EC2E7AG3AD24AG2AG4DE5C20B",
        "14BFE4C2ECE3C6E2CEC3ED2ECEC16E2C3E3DE2C2D14ECE7CEC17BCE9C2EG10ADG21A6GA3D2E4C20B",
        "13BD2B13C4E6CED15E2C4ECE3DECE2C2ED17EC2EC3E2C16BCE8C2E13AD19A6D3A3D3E3C14BF5B",
        "13BD2B13C5E5CEDE2C16ECE2DECE3C4ED15ECEC6ECE15B2CE3CE5C13AGD17A2D9A4D2E3C14BF5B",
        "12BD3B11C7E5CEDC6E5C3E2C2E2D2FE5C2EC2ED16E2C7EC14B3C4E3CE15AD15A3D10A4DECE2C13BF6B",
        "12BD3B11C7E4CECDEC5E5CE3CE2D2EFDE8C2ED2E2C11ECBC7EC10BFDBCE3C5E16AG2AB11A2D2GAD7AGA4D3CEC13BC6B",
        "12BD3B11C7E5CEDEC3E7C3E3D2E2CE2DEC2E3C3ED14E3C7EC9BD3B2E3C2E2F2G15AD2AG10AD5AGD6AG5D2C2E14BC6B",
        "11BD4B11C6E5CEDE4C2E6C3D3E6CE2DEC4EC2EFE2C21E8BHD2BC4ECE2D2G6AE9AD11A2D8AD5A6D4C14BH6B",
        "10BF5BCE10C4E7CD3ECB8C2E11C2ED4E4CED21E3C7BD3B2C5ED19AD9AD11AG2D3A5D5C13BD7B",
        "10BF5BCE11CB7C2ED2E3C2E20C2ED2E5CED21E4C5BD2B3C5E2D43AGA7D4C14BD7B",
        "10BF6BCECE17CD5EC3E19C2E2D2E4C2EC20E3CEC6B5C3E2DG43AG7DE4C13BD8B",
        "10BC7B2CE16CED2EC2E23C2EDFDC2E4CFEC2E5C11E6C2B4CE3C3E2D44AG6DE5C12BD9B",
        "10BH9B17CECD2ECEC2E19C3EDEC3D2EC6E12C4E5CE11CE2D43AG7DE5C13BD9B",
        "9BF13B12CECDCEDE2C3E19C3EDE2C2E2D3E2F5E9C4E17CEDG20AG23A6DE3C2EC12BD10B",
        "9BD14B4C2E5C2EDEC2EC4E19C5E2C4E2DCFE2D2E10C4E17C2D20AG23A7DE6C12BD10B",
        "8BD19B7CED2E2CD4E21CED10EDEC2EFE10C4E16CED4AB16AD23A6DE6C12BD11B",
        "32B2C2ED2E2C4E22CEDC6E3CE6CD2ECE5CE4CE13C2E45A7D2E5C11BD12B",
        "33BCECE6CE21C2EDE2C4E11CEDE12CE12C2EG43A9D3E3CH11BD12B",
        "34BCE6CEFE19C3EDEC2B2CE10C3ED3E22C2E43A10D2ECE2C12BD12B",
        "35B8C2E2CE2C4B9C4EFE5B11CE2CD5E20CEFG41A11D2ECE2CH12BH11B",
        "25BDH8B14C7BE9CH8B13C2ED3E5C6EC2E5CE2F42A11D2ECE2C25B",
        "18BD4B2F10B12C10BCE6C10B8CE4C5E3CE2CE8D2E4C3D41A11D2E3CE25B",
        "19BD2BD12B12C11B4CEH12B12CE2C7E12DCE6D40A11DE4CEH24B",
        "19BDBD12B12C13B4C14B7CBCE5C3E26D4AGA4D27A12DE5C12BH11B",
        "19BHF14B10C32B15C2E29D3G8D24A12D5CE24B",
        "19BDH14B9C33B14CEFDB19DE20D23A12D7C23B",
        "18BD16B8C34B11C3E3F41D24A11D2E5C23B",
        "18BD17B6C35B10CE6F42D24A11DECE4C22B",
        "17BD19B5C35B9CE3F3DCF41DG22AGA10D2E6C21B",
        "16BHD21B2C17BD18B8CE2F49D23AG2A9DE5CEC20B",
        "16BDH41B2F15B9CEF29DG20D9AD13AD3A8DE9C18B",
        "16BD44BD14B9C52D24ADGA9D2E9C16B",
        "16BD18BD26BD12B9CE51D26A12D3E9C14B",
        "16BD19B3D22BHD12B8CE51DA4D23A12D2E8CEC13B",
        "15BF23B4D19BHD11B8CE50D4AG6D18ADG2A9DE11C12B",
        "15BD27B5D16BD9B8CE50D12A3D16AD7A5DE9CEC11B",
        "15BD32B4D13BD8B8CE19D3E28D15A4D13AD7A5DEC3E4CE2C10B",
        "14BHD36B2F12BFD6BCE5C2E15D3E5C28D18AD14AD5A7D2E6CEC10B",
        "7B2D5BD39B3DH10BF5BCE4C2E15D2E3CE3C2E27D18A3D3AG7AGDG4A7D2E8C9B",
        "9BD4BD41B5D8BD4BCE4CE16DE10CE27D19AG4DG7ADG4A8D2E7C9B",
        "10B5D46BDF6BD4BCE3CE17DE11CE26D24A2D7AD5A7D3E5CEC8B",
        "15B2D27B2D17BD5BF3B3C3E17DE13CE24D8AG2D16A2D5AD6A6DCE2CE2CE2C8B",
        "17B4D19B3D21B2D2BF4BCE2CE17DE16CE19D8A3D21A2D2AD7A6D5ECB4C7B",
        "21BC2F14BHD26B2D5B4CE17DE17CE15D10AD26A2D7AG5D5E2CE4C7B",
        "23B3D9BH3D29BD3BC2ECE18DE18CE13D8AG2D29AD6AG4DEC5E5CE2C5B",
        "26B4D3B2D34BDB6E18DE19CEC10D6A3D33AD5AG3D7E11C3B",
        "3B6CEC17B5D36BED5E18DE23C9DG3A2D37AD4AG2D3E19C",
        "2CE7CEC12BHD2H28BD11B2CD2E15DE5DE22C2E12D25AD13AD4AGF3E20C",
        "3E7CE2C9BDCFH30BD11BC2EDE20DE24CE12D40AD4AF2E21C",
        "14C8BD32BD11BC3E22DE23C3E12D23AD16AD2A3E22C",
        "14C7BD33BD10BC4E22DE24CEC15D20AD16AD2A3E22C",
        "14C6BD33BHD9B2C3E23DE25CE16D18AD20AE4C2E18C",
        "15C4BD34BD9B2CECE24DE2CE6C2E2CE11CDE15D18AD13AB4AG2EC6E17C",
        "3E12C4BD34BD7B2C3E27D24CEDE7DH7D17AD19AD9E17C",
        "2CE12C3BD33BH2D7C2ECE28DE8CE12C2EDECE14D17AD6AH12AECEC6E16CE",
        "3D2ECEC2ECE4CBD32BCE4D5ECECE30DE8C5B7CEDE3CE13D16ADAD5AG12A10E14C3E",
        "10D2E3CED32BC2E2DCDEC2ECECE31DE5CEC8BE2C2ED2EC2EC13D15AD9A2BG9AEC8E13C2E2D",
        "12D2C2D30B2E2C2EDE2CDEC3E33DE6C8BD2BCEDE5C2E13D18AD16ADFC8E12CE4D",
        "12DEC2EC28BCEC2ECD3E4C2E33DE6C13BC2EC2E4CE13D11AD21A3D9E11CE5D",
        "13DECEC12B5C10BCE2CECED7E12DB22D2E5C8BD4BCEC2E6CE13D10AD19A5D2C6E7C2E9D",
        "14DE3C9B5CE4C6B2CE2C2EDE2C3E37DCE3CEC7BD6B2CE8CE14D26A6D2E3C4E7CF10D",
        "15DE3C7BC2E6CE2C4B6C2ED2E40D2E5C7BD8BCE4C2ECECE15D21A9D2E2C5E6CE11D",
        "16DE2CEC3B14CE4CE4CEFEF41D6C22BC4E2C2E14D19A9D2E3C4E7CF11D",
        "17DEC2E4C2E17CECECE43D2E5C6BHD16B3CE3CE14DG15A10D2E6C2E6CE12D",
        "17D2E2CE24C2E43DECE5C6BH3D16BC3EC4E13D12A11DE2CE5C3E4CE13D",
        "18D3E23C2E2GDA39D3EC5EC6BDH2B2D15B2CECEC2ECE33DECE7C2E3C2E14D",
        "21DE16C4E5ADG6A32D3E3CE2C2EC5BD6BD16B2CE5C5EF24D3E11CE4CE14D",
        "7D8A7D12C3EC3D5ADG8AG29DE6C2EC3ECBH2D8B2D16B11CE2F20D3E16C3E14D",
        "5D11A7D4ECECECE4D8AD15A24DE7C2E2C3E2DH11BD16B13C2E2C2E2C11DECE17CE16D",
        "3D14A10D2E7D2AD5AD19A19D2E8C4E2DC16BC15BCE10C4E2CEC2E7D2E2C3E2C3B10CE16D",
        "18A17D8AD23AG14D2E8CB3EC2EC16BF16B13CE3CEC2E2C4E8C6B9CE16D",
        "18ADA14D8AD28A10D2E11C3E3C15BD17B2C2E9C4BCE14C9B8CE14D2G",
        "17AD2A13DG7AD30A8D2E11C4E2C16BD17BC2E5C2EC7BCE10CEC11B8CE11D4A",
        "17AD3A11D41A7DE16CEC16BD18B9C9B12C12B7CE11D5A",
        "16AD3A2G6D45AG6DE17C16BD22B4C34B2E4C2E11D6A",
        "15AD58A5D2E17C16BD59BC2E5C11D7A",
        "14AD30AG28A5D2E3C2E12C15BD60B2E5CE9D9A",
        "45AB29A4D3E2C2E11C15BD42BD17BCE5CE8D11A",
        "9A5D24AD19AD8AB8A3DECE8CE4CEC13B2D44B2D15BC3E2CE6D14A",
        "7AD5A4DG10AE9AD20A2D15A3DECE8C2ECE2C15B3D44BD14B2CED2E5D16A",
        "16A2D20AD22AD13AG3D2E9C4EC19B2D43BDC11B3CD2E5D17A",
        "18A2D19AD22A3DG10A2DFCE8CE3DFE20B3DH41B3DC8B2CED2E4D9A3D6A",
        "20A2D17AD25AG2DG6AGDF2E11CE2C4DH18BH2D11B7C26BD7BCEDECE4D12A5DA",
        "2D20AD43AG2D5A2DAFE15C4B4D18BF9B2CEC3E2C25BH2D5BEFD2CE4D17AD",
        "2A3D17AD17AD25AD2AG5D2AF2E14C8B3DH15BD6B7CE4C27B2DFCFD2E2CE4D18A",
        "5AD2GH56A2D7ADG2ACE14C12B2CH12BDH3B15C21BD7BHF3ECE4D19A",
        "22AGD17AD23AD7AGDG2ACE14C27BDHB18C20BD7BDHE3CE4D19A",
        "41AD30AGDG3A14CE19BCE2C4ECD2C2E17C26BCHB4CE4D19A",
        "34AE6AGD29A2DG2AG13CEC18BC8E2CD4E17C24B2D2B2CECE4D19A",
        "41AGD29ADG2DAC3E12C17BC11ED4E18C22BDH3BC4E4D19A",
        "42AD28ADA3G2EC2E11C17BC2E3C7ED2ED2E16CEC21BF5BC2ECE4D18A",
        "26A2G14AD27AD4AGC2E2DE3CE6C16BC2E4C10E3DE16CEC9BD9BFH5BCE3C5D17A",
        "26AB2GD13AD24AG2D4AD5ED6E4C15B2E6CE4C3ED3E2DE15CEC8BD10BF7BCE2CE5D16A",
        "25AD4ADG11AD23AG2D3A2D5ECE4DE5C15BCE14CEC3E2DE17C6BF10BCF7B5CE5D15A",
        "25AD17AD12A19DC4EC5E6C14B17CEC2EC2EFDE15C5BD11BD9B3C3E5D14A",
        "33A2D9AD9A21DE3C4E8C14B25C2E2D2CE11C4BD12BD9B5CE6D13A",
        "26AD7A4D6AD2AG5A22DECBC3E10C12BHE18CE7C3E2D2E9CBCFD11BHD11B3C3E6D12A",
        "9AD16AD10A5D2A4D4A23DC5E11C12BCE27C4E2DE3CECE4DH12BF13B2C3E6D12A",
        "26AD10AG3A3D6A2G22D2EC3E14C9BCE32C2ED3E3DE2CH13BD13BCEC3E6D5AB5A",
        "25AD13A3D9A22D7E12CE2C7B31C4ECE5DECE2C13BFD14BE3CE7D10A",
        "24AD13AD12A5DE14DE4C2E13C2E5C3B32C3E4D2ED2E5C11BD16B4CE7D10A",
        "23AD14AD12A2D2ECE2C11DE5C3E12CE40C2E2D5CEDE5CE11BD16B5CE7D9A",
        "37AD12A2DE7CEDEF2D2E3C8E9CE2C4E36CE2DE6CDE4CE2C10BDBD15B4CE8D9A",
        "50A2DE5C2EDECEDE5C8E2CE6CECEC3E35CED2E6CEDE4CEC10BD2BD14BH4CE8D9A",
        "36AE12A2D2E3CECEDE2CEDE4C10EC2E6C2EH3E36CE8CFDCE3CEC9BD3BD14B2C2ECE8D9A",
        "48A2DE7CEDE3CEFE3C11E2CE5C2EB2CE43CECDE7C8BD4BD13B4C2E8D10A",
        "18AB16AD11A2DE8C2E5CD2E3C13E6CE2C2E44CDE6CEC7BD6BD11B5C2E8D10A",
        "18AG27A2D2E13CECEDE3C12E12C2E41CED8C15BD10BCE4CE9D10A",
        "45A2DE17CED2E2C12E55CF8C17BD9B6CE8D11A",
        "44A2DE18CEDEC2EC9E57CF7C18BD8BCE5C9D11A",
        "8AH33A4DE6CE2CE9CED12E28CB29CECECE2C19BD8B6C9D12A",
        "41A4DE10CE10CEDE2C8E28CE29CECE2C22BD6BCE3C2E9D12A",
        "41A4DE21CEDEC3EC5E5CE39CBCE14C23BD6B5CE9DG12A",
        "40A6DE3C2E5C2E9C2EC9E5CDE54C31BCE3CE8D14A",
        "39A7DCEC4E4C6ECE5C10E5CD2E44CEC38BCE2CE9D14A",
        "38A8D2EC6EC22E4CECEDE46C40B2C2E8D15A",
        "38A8D33E4CED3E45C40B2CE8D16A",
        "26AD10A10D5EC6E2CEC16E4CED2E16C2E12C2E8CE5C40B3C7D17A"
      ]
    }
  };

const IMAGENES = imagenesDeMapas(MAPAS);
