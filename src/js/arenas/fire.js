// FUEGO: everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { imagenesDeMapas } from "/js/engine/pixel-map.js";
import { gt as Dt } from "/js/game/scatter-points.js";
import { PR_ens_xl as I, PR_ens_Sl as ei } from "/js/arenas/common/art-base.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { w as o, R as t } from "/js/engine/canvas-pool.js";
import { s as w } from "/js/engine/filter.js";

function zr(e, n) {
  let r = k(e, n),
    i = e.piezas[n],
    a = i?.cuadros ?? 1,
    s = i?.anchoCuadro ?? r.width / a;
  return Array.from({
    length: a
  }, (e, n) => new o({
    source: r.source,
    frame: new t(n * s, 0, s, r.height)
  }))
}

var K = {
    cuadro: .11,
    esperaMin: .8,
    esperaMax: 3.6,
    revienta: 2,
    radio: 10,
    semilla: 45232
  };

var Sa = {
    n: 3,
    colores: [16757575, 16742938]
  };

var Ca = class {
    burbujas;
    cuadros;
    fx;
    // fijas: spots of their own (decorado.lava.fijas), on top of the scattered ones
    constructor(e, t, n, r, i, fijas) {
      this.cuadros = n, this.fx = i, this.burbujas = [...Dt(e, K.semilla, t, K.radio, !0), ...(fijas ?? [])].map(e => {
        let t = new w(n[0]);
        return t.anchor.set(.5, 1), t.visible = !1, r.addChild(t), {
          en: e,
          sprite: t,
          espera: Math.random() * K.esperaMax,
          t: 0
        }
      })
    }
    update(e, t) {
      let n = this.cuadros.length * K.cuadro;
      for (let r of this.burbujas) {
        if (r.espera > 0) {
          r.espera -= e, r.sprite.visible = !1;
          continue
        }
        let i = Math.floor(r.t / K.cuadro);
        r.t += e;
        let a = Math.floor(r.t / K.cuadro);
        if (r.t >= n) {
          r.t = 0, r.espera = K.esperaMin + Math.random() * (K.esperaMax - K.esperaMin), r.sprite.visible = !1;
          continue
        }
        let o = _(r.en.x, r.en.z, t),
          s = v(r.en.z);
        r.sprite.texture = this.cuadros[a] ?? r.sprite.texture, r.sprite.position.set(o.sx, o.sy), r.sprite.scale.set(s), r.sprite.visible = !0, i < K.revienta && a >= K.revienta && this.gotas(o.sx, o.sy, s)
      }
    }
    gotas(e, t, n) {
      let r = T();
      this.fx.particles.burst(Sa.n, () => ({
        texture: r.spark,
        x: e + (Math.random() - .5) * 6 * n,
        y: t - 6 * n,
        vx: (Math.random() - .5) * 40 * n,
        vy: -(50 + Math.random() * 40) * n,
        gravity: 220 * n,
        life: .35 + Math.random() * .15,
        scaleFrom: .1 * n,
        scaleTo: .04 * n,
        alphaFrom: .95,
        alphaTo: .2,
        tint: Sa.colores[Math.random() < .5 ? 0 : 1],
        blend: `add`,
        depthScale: n
      }))
    }
    destroy() {
      for (let e of this.burbujas) e.sprite.destroy()
    }
  };

function PRarmarPasarelas(ma, e, t) {
  let n = k(t, `pasarela`),
    r = t.piezas.pasarela,
    i = Math.round(((r?.firmeDesde ?? 0) + (r?.firmeHasta ?? n.height)) / 2),
    a = k(t, `pasarela-extremo`),
    o = a.width,
    s = [],
    c = [];
  for (let t of e.pasarelas ?? []) {
    let e = {
      a: t.a,
      eje: t.eje,
      altoTex: n.height,
      filaEje: i
    };
    c.push(ei(e, t.desde, t.desde + o, 0, 1), ei(e, t.hasta - o, t.hasta, 1, 0)), s.push(...I(e, t.desde + o, t.hasta - o, n.width))
  }
  ma.agregarMalla(n, s), ma.agregarMalla(a, c)
}

function PRpisoFuego(ma, e, t, n) {
  t.pasarelas && PRarmarPasarelas(ma, t, n)
}

function PRpartesFuego(e, t, n, r, i, a) {
  if (!t.lava) return [];
  let o = new Ca(e, t.lava.burbujas, zr(n, `burbuja`), r, a, t.lava.fijas);
  return [{
    update: (e, t) => o.update(t, e),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "fuego",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "fuego",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 7,
    obstaculos: [
      { tipo: "lava", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 0, zMax: 12 } },
      { tipo: "lava", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 468, zMax: 480 } },
      { tipo: "lava", forma: { forma: "rect", xMin: -380, xMax: -368, zMin: 0, zMax: 480 } },
      { tipo: "lava", forma: { forma: "rect", xMin: 368, xMax: 380, zMin: 0, zMax: 480 } },
      { tipo: "lava", forma: { forma: "circulo", x: -372, z: 8, radio: 58 } },
      { tipo: "lava", forma: { forma: "circulo", x: -300, z: -6, radio: 54 } },
      { tipo: "lava", forma: { forma: "circulo", x: -377, z: -6.7, radio: 23.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -348.3, z: -7.2, radio: 29.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -314.7, z: -2.9, radio: 35.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -282.5, z: -6.1, radio: 37.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -249.4, z: -4.2, radio: 22.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -213.1, z: -0.2, radio: 34.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -171.2, z: -6.9, radio: 35.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -137.8, z: -3.7, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -111.2, z: -3.3, radio: 35.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: -72.8, z: -1.8, radio: 30.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: -43.4, z: -3.7, radio: 36 } },
      { tipo: "lava", forma: { forma: "circulo", x: -2.4, z: -3.5, radio: 36 } },
      { tipo: "lava", forma: { forma: "circulo", x: 33, z: -9.2, radio: 25.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: 64.9, z: -3.6, radio: 33 } },
      { tipo: "lava", forma: { forma: "circulo", x: 96.4, z: -7.2, radio: 29 } },
      { tipo: "lava", forma: { forma: "circulo", x: 132, z: -7.8, radio: 35.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 161.8, z: -9.7, radio: 26.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: 203.2, z: -3.5, radio: 35.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: 227.2, z: -3.2, radio: 31 } },
      { tipo: "lava", forma: { forma: "circulo", x: 265.4, z: -2.3, radio: 28 } },
      { tipo: "lava", forma: { forma: "circulo", x: 295.3, z: -2.5, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 332.7, z: -6.2, radio: 23.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 370.2, z: -8.2, radio: 25.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: -386.4, z: 39, radio: 36.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -386.5, z: 68.2, radio: 23.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -389.5, z: 103, radio: 27.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -382.5, z: 141.4, radio: 32.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -386.6, z: 171, radio: 34.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -388.4, z: 210.1, radio: 37.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -384.1, z: 241.1, radio: 32.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -384.3, z: 279.2, radio: 27.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: -384.5, z: 308.2, radio: 27.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: -384.4, z: 340.1, radio: 35.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -389.6, z: 383.7, radio: 24.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -389.1, z: 418.6, radio: 22.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: 140.5, z: -12, radio: 31.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 137.5, z: 4.2, radio: 34.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 157.2, z: 0, radio: 21.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 136.5, z: 20.4, radio: 30.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 132.4, z: 36.6, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 153, z: 42.5, radio: 13.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 129.7, z: 52.8, radio: 28.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: 151.6, z: 47, radio: 14.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: 122.6, z: 69, radio: 25.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 105.7, z: 68.4, radio: 16.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 121, z: 85.2, radio: 22.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 106.2, z: 84, radio: 14.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 116.4, z: 101.4, radio: 22.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 132.8, z: 106.3, radio: 12.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 113.7, z: 117.6, radio: 19 } },
      { tipo: "lava", forma: { forma: "circulo", x: 109.7, z: 133.8, radio: 15.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 118.3, z: 137.2, radio: 8.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: 115.5, z: 150, radio: 14.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: 123.9, z: 155.2, radio: 6.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: -165, z: 165, radio: 32 } },
      { tipo: "lava", forma: { forma: "circulo", x: -138.8, z: 175.5, radio: 16.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: -149.9, z: 189.7, radio: 23.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -173.7, z: 186.7, radio: 23.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: -186.7, z: 172.5, radio: 16.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -169.2, z: 138.2, radio: 23.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -160.9, z: 140.6, radio: 17 } },
      { tipo: "lava", forma: { forma: "circulo", x: 372, z: 472, radio: 58 } },
      { tipo: "lava", forma: { forma: "circulo", x: 300, z: 486, radio: 54 } },
      { tipo: "lava", forma: { forma: "circulo", x: 377, z: 486.7, radio: 23.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 348.3, z: 487.2, radio: 29.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 314.7, z: 482.9, radio: 35.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 282.5, z: 486.1, radio: 37.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 249.4, z: 484.2, radio: 22.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 213.1, z: 480.2, radio: 34.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 171.2, z: 486.9, radio: 35.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 137.8, z: 483.7, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: 111.2, z: 483.3, radio: 35.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: 72.8, z: 481.8, radio: 30.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: 43.4, z: 483.7, radio: 36 } },
      { tipo: "lava", forma: { forma: "circulo", x: 2.4, z: 483.5, radio: 36 } },
      { tipo: "lava", forma: { forma: "circulo", x: -33, z: 489.2, radio: 25.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: -64.9, z: 483.6, radio: 33 } },
      { tipo: "lava", forma: { forma: "circulo", x: -96.4, z: 487.2, radio: 29 } },
      { tipo: "lava", forma: { forma: "circulo", x: -132, z: 487.8, radio: 35.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -161.8, z: 489.7, radio: 26.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: -203.2, z: 483.5, radio: 35.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: -227.2, z: 483.2, radio: 31 } },
      { tipo: "lava", forma: { forma: "circulo", x: -265.4, z: 482.3, radio: 28 } },
      { tipo: "lava", forma: { forma: "circulo", x: -295.3, z: 482.5, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -332.7, z: 486.2, radio: 23.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -370.2, z: 488.2, radio: 25.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: 386.4, z: 441, radio: 36.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 386.5, z: 411.8, radio: 23.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 389.5, z: 377, radio: 27.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 382.5, z: 338.6, radio: 32.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 386.6, z: 309, radio: 34.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 388.4, z: 269.9, radio: 37.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 384.1, z: 238.9, radio: 32.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 384.3, z: 200.8, radio: 27.6 } },
      { tipo: "lava", forma: { forma: "circulo", x: 384.5, z: 171.8, radio: 27.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: 384.4, z: 139.9, radio: 35.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 389.6, z: 96.3, radio: 24.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: 389.1, z: 61.4, radio: 22.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: -140.5, z: 492, radio: 31.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -137.5, z: 475.8, radio: 34.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -157.2, z: 480, radio: 21.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -136.5, z: 459.6, radio: 30.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -132.4, z: 443.4, radio: 28.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -153, z: 437.5, radio: 13.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -129.7, z: 427.2, radio: 28.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: -151.6, z: 433, radio: 14.9 } },
      { tipo: "lava", forma: { forma: "circulo", x: -122.6, z: 411, radio: 25.8 } },
      { tipo: "lava", forma: { forma: "circulo", x: -105.7, z: 411.6, radio: 16.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -121, z: 394.8, radio: 22.1 } },
      { tipo: "lava", forma: { forma: "circulo", x: -106.2, z: 396, radio: 14.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: -116.4, z: 378.6, radio: 22.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -132.8, z: 373.7, radio: 12.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -113.7, z: 362.4, radio: 19 } },
      { tipo: "lava", forma: { forma: "circulo", x: -109.7, z: 346.2, radio: 15.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: -118.3, z: 342.8, radio: 8.5 } },
      { tipo: "lava", forma: { forma: "circulo", x: -115.5, z: 330, radio: 14.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: -123.9, z: 324.8, radio: 6.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: 165, z: 315, radio: 32 } },
      { tipo: "lava", forma: { forma: "circulo", x: 138.8, z: 304.5, radio: 16.2 } },
      { tipo: "lava", forma: { forma: "circulo", x: 149.9, z: 290.3, radio: 23.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 173.7, z: 293.3, radio: 23.7 } },
      { tipo: "lava", forma: { forma: "circulo", x: 186.7, z: 307.5, radio: 16.4 } },
      { tipo: "lava", forma: { forma: "circulo", x: 169.2, z: 341.8, radio: 23.3 } },
      { tipo: "lava", forma: { forma: "circulo", x: 160.9, z: 339.4, radio: 17 } },
      { tipo: "suelo", forma: { forma: "rect", xMin: 72, xMax: 170, zMin: 54, zMax: 86 } },
      { tipo: "suelo", forma: { forma: "rect", xMin: -170, xMax: -72, zMin: 394, zMax: 426 } },
      { tipo: "muro", forma: { forma: "circulo", x: -20, z: 380, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: 20, z: 100, radio: 22 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -22.3, z1: 455, x2: 22.3, z2: 455, radio: 20.2 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#b8402c",
    carpeta: "fuego",
    muros: [
      { sprite: "roca1", obstaculo: 132, brillo: "brasas" },
      { sprite: "roca2", obstaculo: 133, brillo: "brasas" },
      { sprite: "roca3", obstaculo: 134, brillo: "brasas" }
    ],
    calcos: [],
    fisuras: { semilla: 61670, sueltas: 6, alPie: 1, brasa: "#d9641e" },
    sueltas: [],
    suelo: "suelo",
    pasarelas: [{ a: "x", desde: 72, hasta: 170, eje: 70 }, { a: "x", desde: -170, hasta: -72, eje: 410 }],
    lineaDelMedio: "cadena",
    // Bubbles: 7 scattered on the lava, plus the corner pools (lower left, upper right; cross mirror)
    lava: {
      burbujas: 7,
      fijas: [{ x: -345, z: 30 }, { x: -328, z: 14 }, { x: -356, z: 52 }, { x: 345, z: 450 }, { x: 328, z: 466 }, { x: 356, z: 428 }]
    }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-fire",
  // Trainers in the stands
  tribuna: ["supernerd", "burglar", "blaine"],
  // Earthquake cracks: colours of the face (or the ones of floor "piso") and material
  grietas: { cara: [3685438, 2302759], oscuro: 921106, material: "basalto" },
  // Art that is not drawn by code (folder "fuego" of decorado.carpeta): layers and images, at the end of this file
  arte: { carpeta: "fuego", get capas() { return CAPAS; }, get imagenes() { return IMAGENES; } },
  // Floor layers drawn by code after the ground layer: (floor, mapa, decorado, textures)
  armarPiso: PRpisoFuego,
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesFuego,
};

// Layer definitions (kind, foot, base width, frames...) of the pieces of folder "fuego"
const CAPAS = {
    "piso": {
      "archivo": "lava-fundida2.jpg",
      "tipo": "piso",
      "celda": 5.12,
      "calidadGrilla": 2.26,
      "empalme": "entera (a ojo)",
      "costos": {
        "ancho": 1.036,
        "alto": 1.753
      },
      "oscuro": "#560100",
      "ancho": 200,
      "alto": 200
    },
    "pasarela": {
      "archivo": "pasarelalava.jpg",
      "tipo": "tira",
      "celda": 4.267,
      "calidadGrilla": 1.03,
      "costura": 0.26,
      "firmeDesde": 13,
      "firmeHasta": 45,
      "ancho": 180,
      "alto": 56
    },
    "pasarela-extremo": {
      "tipo": "tira",
      "ancho": 22,
      "alto": 56,
      "de": "pasarela"
    },
    "roca1": {
      "archivo": "rocavolcanica.jpg",
      "tipo": "sprite",
      "celda": 8.53,
      "calidadGrilla": 2.09,
      "baseAncho": 48,
      "pieX": 30,
      "pieY": 63,
      "huella": {
        "radio": 24.0,
        "medioLargo": 0.0
      },
      "ancho": 61,
      "alto": 63
    },
    "roca2": {
      "archivo": "rocavolcanica2.jpg",
      "tipo": "sprite",
      "celda": 8.533,
      "calidadGrilla": 2.19,
      "baseAncho": 41,
      "pieX": 20,
      "pieY": 63,
      "huella": {
        "radio": 20.5,
        "medioLargo": 0.0
      },
      "ancho": 41,
      "alto": 63
    },
    "roca3": {
      "archivo": "rocavolcanica3.jpg",
      "tipo": "sprite",
      "celda": 8.533,
      "calidadGrilla": 2.04,
      "baseAncho": 85,
      "pieX": 55,
      "pieY": 48,
      "huella": {
        "radio": 20.2,
        "medioLargo": 22.3
      },
      "ancho": 109,
      "alto": 48
    },
    "burbuja": {
      "archivo": "salpicaduralava.jpg",
      "tipo": "cuadros",
      "celda": 8.535,
      "calidadGrilla": 3.31,
      "cuadros": 4,
      "ancho": 104,
      "alto": 27,
      "anchoCuadro": 26
    },
    "suelo": {
      "tipo": "suelo",
      "ancho": 760,
      "alto": 480,
      "x0": -380,
      "zMax": 480,
      "lava": [
        [
          -372.0,
          8.0,
          58.0
        ],
        [
          -300.0,
          -6.0,
          54.0
        ],
        [
          -377.0,
          -6.7,
          23.4
        ],
        [
          -348.3,
          -7.2,
          29.3
        ],
        [
          -314.7,
          -2.9,
          35.6
        ],
        [
          -282.5,
          -6.1,
          37.4
        ],
        [
          -249.4,
          -4.2,
          22.1
        ],
        [
          -213.1,
          -0.2,
          34.6
        ],
        [
          -171.2,
          -6.9,
          35.6
        ],
        [
          -137.8,
          -3.7,
          28.1
        ],
        [
          -111.2,
          -3.3,
          35.5
        ],
        [
          -72.8,
          -1.8,
          30.9
        ],
        [
          -43.4,
          -3.7,
          36.0
        ],
        [
          -2.4,
          -3.5,
          36.0
        ],
        [
          33.0,
          -9.2,
          25.5
        ],
        [
          64.9,
          -3.6,
          33.0
        ],
        [
          96.4,
          -7.2,
          29.0
        ],
        [
          132.0,
          -7.8,
          35.4
        ],
        [
          161.8,
          -9.7,
          26.7
        ],
        [
          203.2,
          -3.5,
          35.2
        ],
        [
          227.2,
          -3.2,
          31.0
        ],
        [
          265.4,
          -2.3,
          28.0
        ],
        [
          295.3,
          -2.5,
          28.1
        ],
        [
          332.7,
          -6.2,
          23.1
        ],
        [
          370.2,
          -8.2,
          25.9
        ],
        [
          -386.4,
          39.0,
          36.6
        ],
        [
          -386.5,
          68.2,
          23.4
        ],
        [
          -389.5,
          103.0,
          27.8
        ],
        [
          -382.5,
          141.4,
          32.4
        ],
        [
          -386.6,
          171.0,
          34.3
        ],
        [
          -388.4,
          210.1,
          37.6
        ],
        [
          -384.1,
          241.1,
          32.6
        ],
        [
          -384.3,
          279.2,
          27.6
        ],
        [
          -384.5,
          308.2,
          27.5
        ],
        [
          -384.4,
          340.1,
          35.8
        ],
        [
          -389.6,
          383.7,
          24.8
        ],
        [
          -389.1,
          418.6,
          22.2
        ],
        [
          140.5,
          -12.0,
          31.8
        ],
        [
          137.5,
          4.2,
          34.4
        ],
        [
          157.2,
          0.0,
          21.8
        ],
        [
          136.5,
          20.4,
          30.3
        ],
        [
          132.4,
          36.6,
          28.1
        ],
        [
          153.0,
          42.5,
          13.8
        ],
        [
          129.7,
          52.8,
          28.7
        ],
        [
          151.6,
          47.0,
          14.9
        ],
        [
          122.6,
          69.0,
          25.8
        ],
        [
          105.7,
          68.4,
          16.4
        ],
        [
          121.0,
          85.2,
          22.1
        ],
        [
          106.2,
          84.0,
          14.3
        ],
        [
          116.4,
          101.4,
          22.4
        ],
        [
          132.8,
          106.3,
          12.4
        ],
        [
          113.7,
          117.6,
          19.0
        ],
        [
          109.7,
          133.8,
          15.4
        ],
        [
          118.3,
          137.2,
          8.5
        ],
        [
          115.5,
          150.0,
          14.2
        ],
        [
          123.9,
          155.2,
          6.7
        ],
        [
          -165.0,
          165.0,
          32.0
        ],
        [
          -138.8,
          175.5,
          16.2
        ],
        [
          -149.9,
          189.7,
          23.3
        ],
        [
          -173.7,
          186.7,
          23.7
        ],
        [
          -186.7,
          172.5,
          16.4
        ],
        [
          -169.2,
          138.2,
          23.3
        ],
        [
          -160.9,
          140.6,
          17.0
        ],
        [
          372.0,
          472.0,
          58.0
        ],
        [
          300.0,
          486.0,
          54.0
        ],
        [
          377.0,
          486.7,
          23.4
        ],
        [
          348.3,
          487.2,
          29.3
        ],
        [
          314.7,
          482.9,
          35.6
        ],
        [
          282.5,
          486.1,
          37.4
        ],
        [
          249.4,
          484.2,
          22.1
        ],
        [
          213.1,
          480.2,
          34.6
        ],
        [
          171.2,
          486.9,
          35.6
        ],
        [
          137.8,
          483.7,
          28.1
        ],
        [
          111.2,
          483.3,
          35.5
        ],
        [
          72.8,
          481.8,
          30.9
        ],
        [
          43.4,
          483.7,
          36.0
        ],
        [
          2.4,
          483.5,
          36.0
        ],
        [
          -33.0,
          489.2,
          25.5
        ],
        [
          -64.9,
          483.6,
          33.0
        ],
        [
          -96.4,
          487.2,
          29.0
        ],
        [
          -132.0,
          487.8,
          35.4
        ],
        [
          -161.8,
          489.7,
          26.7
        ],
        [
          -203.2,
          483.5,
          35.2
        ],
        [
          -227.2,
          483.2,
          31.0
        ],
        [
          -265.4,
          482.3,
          28.0
        ],
        [
          -295.3,
          482.5,
          28.1
        ],
        [
          -332.7,
          486.2,
          23.1
        ],
        [
          -370.2,
          488.2,
          25.9
        ],
        [
          386.4,
          441.0,
          36.6
        ],
        [
          386.5,
          411.8,
          23.4
        ],
        [
          389.5,
          377.0,
          27.8
        ],
        [
          382.5,
          338.6,
          32.4
        ],
        [
          386.6,
          309.0,
          34.3
        ],
        [
          388.4,
          269.9,
          37.6
        ],
        [
          384.1,
          238.9,
          32.6
        ],
        [
          384.3,
          200.8,
          27.6
        ],
        [
          384.5,
          171.8,
          27.5
        ],
        [
          384.4,
          139.9,
          35.8
        ],
        [
          389.6,
          96.3,
          24.8
        ],
        [
          389.1,
          61.4,
          22.2
        ],
        [
          -140.5,
          492.0,
          31.8
        ],
        [
          -137.5,
          475.8,
          34.4
        ],
        [
          -157.2,
          480.0,
          21.8
        ],
        [
          -136.5,
          459.6,
          30.3
        ],
        [
          -132.4,
          443.4,
          28.1
        ],
        [
          -153.0,
          437.5,
          13.8
        ],
        [
          -129.7,
          427.2,
          28.7
        ],
        [
          -151.6,
          433.0,
          14.9
        ],
        [
          -122.6,
          411.0,
          25.8
        ],
        [
          -105.7,
          411.6,
          16.4
        ],
        [
          -121.0,
          394.8,
          22.1
        ],
        [
          -106.2,
          396.0,
          14.3
        ],
        [
          -116.4,
          378.6,
          22.4
        ],
        [
          -132.8,
          373.7,
          12.4
        ],
        [
          -113.7,
          362.4,
          19.0
        ],
        [
          -109.7,
          346.2,
          15.4
        ],
        [
          -118.3,
          342.8,
          8.5
        ],
        [
          -115.5,
          330.0,
          14.2
        ],
        [
          -123.9,
          324.8,
          6.7
        ],
        [
          165.0,
          315.0,
          32.0
        ],
        [
          138.8,
          304.5,
          16.2
        ],
        [
          149.9,
          290.3,
          23.3
        ],
        [
          173.7,
          293.3,
          23.7
        ],
        [
          186.7,
          307.5,
          16.4
        ],
        [
          169.2,
          341.8,
          23.3
        ],
        [
          160.9,
          339.4,
          17.0
        ]
      ],
      "oscuro": "#000001"
    },
    "cadena": {
      "tipo": "tira",
      "ancho": 9,
      "alto": 20
    }
  };

// Their images, as pixel maps drawn by the game (js/engine/pixel-map.js)
const MAPAS = {
    "burbuja": {
      "ancho": 104,
      "alto": 27,
      "paleta": ["#fa5c04", "#c70502", "#fdac06", "#020002", "#000000", "#6c030d", "#100004", "#000002"],
      "filas": [
        "43.C60.",
        "42.2A60.",
        "32.A9.A61.",
        "32.2A70.",
        "34.GC5.CD.2A23.D34.",
        "33.EBDC4.CF2D23.DCD33.",
        "32.DBACD4.DC2BD21.G2CD33.",
        "31.DBA2CD4.2DCABD20.DCD34.",
        "31.DBACD6.DCABD21.D35.",
        "30.DBA2CED5.EACABD8.DHE45.",
        "30.DBA3CAD3.GA2CABE8.ECD12.DE31.",
        "30.DBA4CD3.D3CABD9.DC12.DCD30.",
        "30.DBA4CADED4CABE10.2D10.DC2D30.",
        "30.DBA5C3A4CABD10.DAD10.DE31.",
        "30.HB2A10CA2BE10.DAD43.",
        "30.D2BA9C2A2BE11.D9.D34.",
        "31.DB2A8C2ABD21.DCE33.",
        "31.DB2A7C3ABD9.2D10.DAE33.",
        "31.DB2A6C4ABE8.D2CD3.D5.DA2D32.",
        "11.4D16.DB3A6C3ABD9.DCD2.DCD5.DB2E31.",
        "10.G4BDE14.DB5A3C4ABD10.D4.HD5.3BD31.",
        "9.DB4A2BG13.DB6AC5ABD12.D7.2D2BD32.",
        "8.GBA4CA2BD13.DB10ABD12.GC2D4.DCDBD33.",
        "7.DBA6CABE12.DEB10ABEH10.D2BCAD3.D2AG16.DEDH2D2HD9.",
        "7.FBA6CA2B11.2F3B8A3B2F7.3FB3ABF2.BAB5F12.2A6BA9.",
        "7.12B11.18B7.6B2AB2.8B12.2BA2C3AB9.",
        "104."
      ]
    },
    "cadena": {
      "ancho": 9,
      "alto": 20,
      "paleta": ["#181416", "#78726c", "#b8b2a6", "#464242"],
      "filas": [
        "3.3A3.",
        "2.ACBDA2.",
        "2.ACADA2.",
        ".ACA.ADA.",
        ".2A3.2A.",
        ".2A3.2A.",
        ".2A3.2A.",
        ".2A3.2A.",
        ".ACA.ADA.",
        "2.ACADA2.",
        "2.ACBDA2.",
        "3.3A3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.ABA3.",
        "3.3A3."
      ]
    },
    "pasarela-extremo": {
      "ancho": 22,
      "alto": 56,
      "paleta": ["#222126", "#212025", "#464445", "#1d1d21", "#0f0a0d", "#212024", "#000205", "#291e20", "#211d22", "#000003", "#202122", "#000000"],
      "filas": [
        "22.",
        "22.",
        "22.",
        "22.",
        "22.",
        "22.",
        "22.",
        "21.C",
        "14.E6.A",
        "13.H.C5.H",
        "14.CAD5.",
        "13.C.D3.H2.",
        "4.H3.H.C.2ACIAE2CGC",
        "9.C.C.C.I.C.2DC",
        "6.C.G.G.C.EG2CDBEA",
        "11.D.D.C.C.D.A",
        "4.J.D.C.J.CDCDF2AG2A",
        "9.G.C.J.G.G.D2G",
        "6.F.B.G.D.JDBDBFBA",
        "11.E.E.F.B.F.B",
        "4.B.B.F.B.I2BK6B",
        "9.B.B.B.B.I.A2B",
        "6.B.B.B.B.2BFBE3B",
        "11.B.B.G.A.B.B",
        "4.A.B.B.B.4B2A4B",
        "9.B.A.B.B.B.3A",
        "6.A.B.B.A.3B5A",
        "11.A.A.B.A.A.A",
        "4.A.A.A.A.4A2B4A",
        "9.F.B.F.A.B.3A",
        "6.A.B.F.D.3B5A",
        "11.B.F.A.A.A.A",
        "4.A.B.B.B.2BDAB5A",
        "9.A.B.F.F.B.B2A",
        "6.A.A.B.B.6BIE",
        "11.A.B.B.B.D.A",
        "4.B.B.A.A.4AB5A",
        "9.A.A.A.A.A.3A",
        "6.F.D.C.A.3ADEFEF",
        "11.D.E.C.E.G.E",
        "4.D.A.D.F.E3CDA3CD",
        "9.D.A.C.G.E.2CD",
        "6.C.D.D.E.GA2CJ2EC",
        "11.B.A.C.C.I.D",
        "4.C.C.E.B.2DA2CIEDED",
        "9.H.L.I.E.D.E.H",
        "6.D8.E2H4.",
        "21.H",
        "19.2CH",
        "19.CE.",
        "18.E3.",
        "22.",
        "22.",
        "22.",
        "22.",
        "22."
      ]
    },
    "pasarela": {
      "ancho": 180,
      "alto": 56,
      "paleta": ["#222126", "#212025", "#464445", "#1d1d21", "#0f0a0d", "#212024", "#000205", "#211d22", "#291e20", "#202122", "#000003", "#000000"],
      "filas": [
        "52.3E125.",
        "48.IE2DFHDHE123.",
        "46.HD2H3D3HAHE121.",
        "45.EAJ2DFEF2D2HCD121.",
        "46.2EC4DBAC2E122.",
        "48.IEAD2ADI124.",
        "51.2IC126.",
        "21.2C157.",
        "14.E6.AC16.I2C57.2CI57.2CI18.",
        "13.I2CE4.I2C14.I2CH31.I2CE21.I2CD31.I2CE21.I2CD18.",
        "13.2CAD5.2I11.EI.3CDE30.C2AD18.EI.3CHI30.2CAE18.EI.3CDI17.",
        "12.I2C2D2.I7.2C5.I3CA2CDH6.IH2C19.I2CJD2.I7.2C5.4CA2CDH6.CACI19.H2CDH2.I7.2C5.4CACADB6.A2C8.",
        "2IECI2.2I2CE2ACHAE2CGC2I6C.3CA2CHACA3D2C2I5C2.ICE5ICI.2IE2CECAC2DE2CEC2I6C.3CA2CHACA2DECI.I6C.IC2E3IECI.3I2CECAC2DL2CGC2I6C.3CA2CDACA2DECE.I5C2.IC3I",
        "5CAECJCE3CDHD2C2D5CADFEGADE2A2DGHADA3CD6C2A2C2E2CA3CAEADCD3C3DAC2D5CADJEGADE2A2DKD2JB3CD6C2A2CEB2CA3CAECFCD3CEFE2C2D5CA2D2GADEAC2DKJADA3CD6CA3CEDC",
        "DG2CE3CGCGE2CEG2CDBEACFCJDKD2CDGCEGDA2CKCE2CEGE4CDFEKEGE2HG2CA3CGCLD2CDE2C2DEACDC2DKH2CEGC2GEA2CKAE2CAGE4C3DKE2GBFG2CD3CGCED2CEG2C2DEACDC2DKA2CDGC2GD3CGCG3CGE4C2DEG2EGF",
        "EDHFD2CD2CFDHDA4CDGAEDCDE3CEDH3CK3CD2C3DGEDADGCDG4CE5D2CE2CADBDA4CDGAEJCDE3CED3CAG3CD2C3DGEJAFGCDE4CGE4D2CD2CADFJA4CDEAEDCDE3CGD3CAG3CD2C3DGEDJDGCDE4CE",
        "GE2DKGDE2CK2CDCDF2AG2AGDCAEADHEKEJDBGJD3ECEHDGAGDG2A2G4D2EG2D2GDE2CL2CDCAD2AG2AKDCDGA2JEGEH2DGFH2EDCE2DKCGHGAC2GEF2DEGE2D2G2E2CG2CDC2DHAECAGDCDGA2DEG4DGJD3ECE2DGCEDK2AKGEB2DE",
        "2A2EAFEGEGA2CKE3GKD4GE2GACJKDG2EK3GDCG2E2G2CEGD2EDHD2ED3A2EFHEGEGA2CGE4GDGK2GEGKACJGEG2E4GDCGED2G2CEG3EDH3EF2AD2EBHEKEGA2CKE4GEGK2GE2GACDKEKGE4GDC2GD2G2CDGD2EDH3EBA",
        "2BA2B2FDBFG2DGKDBDBFB2ABEFHGEGD2A2EDBADG2EA2EG2DGD2BAF5BDAFBAB2FD2AG2D2GDAD2F3AFEDHEDG3A2EDB2AG2EDEKE2DGAB2FAF2BHADAF2BA2FD2AG2DKGDFDBHF2BFEAH2EGABA2ED3AG2EDE2GDHEDFA2B2FBHFD",
        "2FHA6BA3E2F2B2F6B2AEDBAH2A4BDEF2B2F2EDA3BA7BA7B2A3E2F10B2ADE2FDH5BFEA3FD2EDF4BA6B3A4BF2B3E2F10BFB2EFA4BFBHBEHFB2A2ED10BF",
        "BFHA4B2F2BH2BJ10BABF3BE2F4BABF3BF7BAD6B2F2B2FBFJAFA14B2AB2AEAF5BA3B2A4J4BD8BA7BFHABJ11BA3BFEF2BF4BABA5BA4BD5B",
        "3B2A12BHEA17BAEDB2FBFGF6BDH22BAEA6BH10BFED3B2AE7BD2F20BFBEA18BEDB3FHG6BAFD5B",
        "3B2A11BFBE3B4FD10B2HF4BHFA5BFBA17B4ABHEH6BD11B2F5B3ABF2BH12B2F8BA2BD3B4FD10BHBAB3FAH6BH2B2F3B",
        "2B4A8BHG2A28BCHBF8B3A11B2AFGA9BA4B6A7BFHC6B3A6B2A10BHGA18B2F9BC9B2A2B",
        "B5A10B2A5B2A3B3F4B2CA2B2A2B4FBF7B10A3B5AB2A10BF2B4A2C7B2A6B5A4B3A12BA9B3F6BCA18B5A",
        "7A4B2A5B7A2B2AH2BF2BAE3B2A2BHF3B5AEDAB16A2B2A9BFAD6AE7BHF7BAGD5AB7A6B3A6B2AB2ADBA3BHD7BH7BABGE4A",
        "7A5B2A3B8A2BF8B6A3BF2B8A3B15A2B4A7BFBFB2AB3ABAB2AFB2A7B8A2B7A4B6A4B3A2B4A12BF2B5A2B5A",
        "7A4B4AB2AB7A4B5AB6A5B9A3B8AB12A6BA4B11A2B4A2B2AB8A2B2A2B13A4B3A2B5A8BA3B8AB5A",
        "2AB4AC8A2B7A3B5ABA2B24AFABH2ACA2B2AB7A5B8AF5A2B18ABF2A3BC4AF5A5B4A2B4ABF6B19A",
        "AFHD3A3F2B2F2A2B5A5B4ABF3B11AB13ABD2ABFD3B9A5B5AFH2B5A2B18A2B2H8B2FABA7B2A5BAD8B4A3B12A",
        "2AD2F3A2B2F2D3B5A2BE4BABA2D2B2A2B8A2B9A3BDBF6AB2D5B3A2FDB2A3BFED3B23ABADAF2B3FBF2D8BFADA5B3DA3BF3B2A2B2F3B9A",
        "A2B2F3A4BAF2AB5ABFD3B2ABAB2FBA3B8A3B10A2B2F6ABAF5B3ABFH3A3BH3FB24ABFADA7BF10BD2A6BFBF5B4A7B9A",
        "5A2BA6BDAB5A5B4A4BG5B6A2FA2B11A2B8A2B7A4B4A3BFDGFAB2A4B2ABF2A5B6A2B4A5BAHA10B3A6BG6A4BFD2F3B7A",
        "11AB2FKF4B3A4B3A6BF4B5ADCD25AG7A4B9AF3B2A4BAFCD2A7B4A2B4A4BFHGF10B3A6BAF5A4BDCD4B7A",
        "10ABA8BHEA4B6A5BFAB6AHB31ADE2B9A5BHA3B3ABHBHA10BAB8A7BAHDE5B2A10B3A5BHAF6B4A",
        "5A2B5A6B2DF4AB7A5BFG6ABAFA6B17AB4ADA4B9A5BAG2AB3A2B2F6BA4BA3B5A8BA2BF5B2A2B4A2BFBGA6B2F8B3A",
        "7B9AB12A3BADA2B10AD2A6BHEFB20AB2A5B5AD2A7B3ABDABA3B2AHEA4BA3B5A8B4A3B6ADA11BFD2A6BHEBA",
        "2BF2D2B24ABAB13AFABA3B2ABAF4A2D2A2B10A2B2A5B6AB3A5B4AFABA3B5A4B2D2B5A6B7AB12A10B2A5B2AB2A",
        "BFA2CDFHDECEAF3ADEFEFABFABAB2A2BHDBAFABAF2AFBF2BH2AJDE3BH2A2D2CD2FBGCEAB2FADEFE3AF2B2FAF3BD2ABFA2BAF2A3B2FDBDE2AB3AJ3C2DFDGCEA2BAFDEAEABF3BHAFA3BD2AFB2FBA2FHFH2FJ3DE2AB2A",
        "BE3CB2AE2CDGEG2CED2GEDBH2D2ED3EKCGED8E2AD2E3C3EDE2FE3CD2AE2CDG2E2C2EG2EDBA3D5EGCGEF2D2EDAED2BFDE3C3EDE2BE3C4A2CDG2E2CGDG2EDHB2EDED3EGC2EH4EDBEDAB2DE3C3EDEB",
        "EAC2DEAEDCFGE3CDA3CDEDEK3C2GACAEAGC2ACA2CDGACDCDE2CAC2GDGEFC2DEAEDCHGE3CG4CD3EK3CKGACJ2AGCA2CA2CDGC2ACEDC2ACE2G2E2A2DEBEDCJGD3CG4C2D3E3C2KAC3ADCD2CJ2CEG2AECEDC2AC2EGE",
        "GCA2DGEG2DEA3C2GE3CD3CE2DEG5CG6CDAD5C2GH3CE2CAGCA2DGEG2DEA3CE2G3CD3CEH2DK5CG6CEAEA4CLGE6CDGCA2DG2E2DGA3C2GK3CA3CE2DEG5CG6CEDEAD3C2GD6CA",
        "EAEDFGCGDCD2EKGA2CK2E4CE4CG4CE2D4CAG2CJGA3CGAGACEFGEAEDBGCGDCADEKGA2CGDE4CECA2CG4CGDA4CJE2CGLA3C2EGAC2DGEC3DKCGACEGEKGA2CKFK4CLCJ2CE4CK2D5CE2C2GJ3CEDG2CEAG",
        "JDFDGFACEADB2A4CEHED3CGA3CE3DH2DE2CACG3CAFJ3CJ2CDCGECADBJGDHCGHD3A4CEDED3CGA3CE4DEFE2CEAG3CADA6CACGACAEBDG2ACE2D2A4CAGFGD3CL4CEDHDFEAE2CACL3CADA6CJCKEC",
        "CEA4CKEDBE2DA2CHEDE2DEIGDHFD2EH2DEDEBCDHGDCJAHDAFE2DCGDG3CDA4CGEDAE2DA2CHEDEDBEHGJ2DH2EF2DEHEDCDHGACIFDH2DG2ACEDG3CGA4CGEDFG2DACAHEHG2DLDGJ2DH2E3DEHEDCDHGHCDF2B2DEJACEDG2C",
        "DGE2CDHDKIHLDHDEAD2E.ID2ECHJH2E2.I3.EDHJ2EBHB2J3DJ2CHEJADJDKD2C3DGHDKD2HDADEI.ID2EIHDA2E.EI3.3IJDEH2DHDHDEA2CJEDAFCDGA2CDHDE2HEABHE2DEI.IH2EI2DA2E2.I3.EHBJDE6DBDA2CHEDADA",
        "DEB2DHDE7.E2I21.3EIHD2ICIEG2CJG2EAGDHGF4DE7.E2I21.EDEIDH2I.IHE2CJGIDAEDFKDJE2AE7.E2I21.ED2EID2I.IHE2CDG2EAGA",
        "2.4E14.CI28.IACDE.CDE3.4E44.IHCD2.CDI3.4E13.ECI28.IDCJ2.CJE.",
        "19.2CI29.IDI2.C2H52.EHE.ECHE20.2CI29.EDE.ICHE.",
        "18.ECE31.E3.ABD53.E2.ICDJ19.ACE31.E2.C3A.",
        "18.E37.I2A57.EAH19.E37.ICJ.",
        "57.2I58.E59.IC.",
        "109.3E68.",
        "24.E82.EH3DHI66.",
        "23.ID81.CE4DHI66.",
        "109.E2I68."
      ]
    },
    "piso": {
      "ancho": 200,
      "alto": 200,
      "paleta": ["#bd0e02", "#ef5803", "#fa7a07", "#8c0201", "#f56604", "#d12303", "#e34203", "#fa8b10", "#ec4d05", "#fcae2d"],
      "filas": [
        "3H5I2A4D3A2H3J2H2AH4A2G2AD6G2E10G7C3JCH4A2G2B3J3HIF3DA4G2E2H5J4C5I2A4D3A2H3J2H2AH4A2GFAD6G2E10G7C3JCH4A2GBI3J3HIF3DA4G2E2H5JC",
        "3H5I2A4D2AE2H3JH8A2G2A7G3EI9G6C2JCE4AF2GE3J4HIFADAF3G3E2H5J4C5I2A4D2AB2H3JH8A2G2A7G3EI7GIG6C2JCE4AF2GB3J4HI2FD2F3G3E2H5JC",
        "JH2CB3I2A4DAG4HJ2H3AH4A8G9E7G8CGF3DA3GIJ3H4IA3F3GEC6H5J3C4I2A4DAG4HJ2H3AH4A8G8EC7G8CGF3DA3GIJ3H4I4F3GEC6H4J",
        "2JH2C3IA5DA7H9AD6G12E2GI2GI6CBF4DA10G7ICE8H6JH2C3IA5DA7H9AD6G12E5GI6CBF4DA10G7ICE8H4J",
        "2JH2C3IA4D2A6HAH8AD6G5E2H7EI2G7CBF3D2A9GBE3I3CE10H5JH2C3IA4D2A6HAH6AFAD6G5E2H7E3G7CBF3D2A9GEC3I3CE10H3J",
        "J2HE4IA3D3A5H2AH6AI3D4G3EC5H7EI2E6CBG4A3G6E2B7C9HB2H3J2HC4IA3D3A5H2AC6AB3D4G3EC5H7EI8CBG4A3G7EB7C9HB2H2J",
        "3H4I2A2D6A2H9A2G3D4G3E3H2J2H8E4J2C2BG3A3G5EBEBE8C7HE2B6H4I2A2D6A2H9A2G3D4G3E3H2J2H8E4J2C2BG3A3G9E8C7H3B3H",
        "3E4I2A2D9A2D7AG3D4G3E3H2JH9E4JECBF3AI3G5EB2E6CGC2E5HC3BEH4E4I2A2D9A2D7AG3D4G3E3H2JH9E4J2CBF3AI3G7E7CG2CE5HE3BEHE",
        "3E3I2A3D2A3D3A4D6A4D3G2E7H2B10EJ2ECGAD2AI10E6CGI2G3E2HC4B6EG2I2A3D2A3D3A4D6A4D3G2E7HB11EJE2CGA2DAI10E6CGI2G3E2HC4BE2B",
        "4I3A3D3A3D3A5D5A4D3G2E7HEBEG11EI4AGI2E4G2E2B6C2GIGI4E3I2CEG2I2GI3A3D3A3D3A5D5A4D3G2E7HEBEG11EI2ADA2ICE4G4E6C4GI4E3I2CE2G",
        "2I5A2D3ADI4CA5D4A4D4G3E6HEB2G11E4AI2CEGI3G3BE2C3JCEG2I2G2EBG4CG4I5A2D3ADIECECA5D4A4D4G3E6HEB2G7E2C2E4AI3CGI3G2BE3C3JCE5GCEBG4C3G",
        "I5A3D2ADAG4C2E4D3A4D5G4E5H4G4E6G5AICECE4G2BEHC4JHC4G2C2I5CG3I5A3D2ADAF2E4C4D3A4D5G4E5H4G4E3G3I5AI2E2C4G2BC2H4JHC4G2C2G5C3G",
        "3A2E3D2A2D2F7EA2D3A4D4G7E2C4G4EI3GFI6A3CE5GB3H6JH2GE3C2I5CG2I3A2E3D2A2D2F7EA2D3A4D4G7E2C4G4EI3GFI6A3CE5GBC2H6JH2GCE2C2G5CG2I",
        "FAB2E4DFA4F3EFB2E4DA3D4G4E4CB5G3EGI2BG2I2A3DA4C4GB2CH7J2H3ECE2I5C2GAFA3E4DFA4F3EFB2E4DA3D4G4E2CHCE5G3EGI2B3G2A3DA4C4GBC2H7J2HECECE2G5CGIA",
        "F3BA3DGBE8FGB2CF6D4G3E6C5GE2CG2I2C2GI5A2CE4GE2C9J3HC2EC2I3C3I2AFEBEA3D2GE9F2ECF6D4G3E4C2H5GECH3I2C3G5A3C4GE2C9J3HC3EIG3CG2I2A",
        "3BA3D2GB4FB2G2FG3FIA5D3GB2E8C4G9CGI2A2DA2CE4GE2C9J3H2ECG8I2A2BEA3D2GB4FB2G2FG3FIA5D3GB2E4C2H2C4G9C2G2A2DA3C4GE2C9J3H3E2G7IFA",
        "2B2A2DFG9BG6F2A3D4G3B7CBE2B11CIF4DACE4GE3C3J9HE6I2F4ABI2A2DFG9BGA4FG2A3D4GE2B5CHC3EB11CGA4DA2C4GE3C3J9HC3G3IF4AF",
        "BAF3DF11BFI6F3DF3G3B7C2BE4C2J6CGI4DA2E5G4C2HEC7H3GI5AF3AI2A3DF11BFI6F3D4G3B5CHC3B4C2J6C2G4DA2E5G4C2H2C7H4G9A",
        "A4D2F13BE9F3G3B7C2B3C6J5CIA3DAF2EGD2F2G3CB3E5HB2G3A2DAD2AF2A4D2F13BE7F5G2BE5CHC2B3C6J5CIA3DAF2EGD2F2G3CB3E5HB2G3AD2AD4A",
        "DA3D2FI12B11FGF3B7CB3C8J4CIA4DFA2EFDF6GI4E2C2I2F7D3A2DA3D2F13B8F5GBEB7CB3C8J4CG2A3D2A2EADF6G5E2CIB2F6D4AD",
        "2AI3FI4B3C12B5FGFG3B5C4BC8J4C3IA2D3A2E2AF2A5G3EBGIGA2D2A2D3A3D2AG2AFI4B3C12B2F6G3B5C4BC8J4C3IA2D3AEB3F2A5G3EB2GIA2D2A2D3A3D",
        "3IBDG4B2C2HC12B4FGF3G11B2C6J3C4I2A3D2AG3I2G2D8GAD3A2F3A3D2A4IDG4B2C2HC12B2F7GBE2BE6B2C6J3C4I2A3D2AG3I2G2DF5GFGAD8A3D2A",
        "2I2FDGB2I2E5H11BI4F6G9B4C3H3C5I2A6D2FA2D2F3DFGF3D7A4D2A3I2GDG3BEC5H12BF9G9B4C3H3C5I2A6D3F2D2F3DF2G3D7A4DAFI",
        "I2A2DG2B2C6HCE10B2FGF11G4BC2HJH3CG5I4A10D4A4D3A10DG2IGI2A2DGBI2C6HC11BF14GBE2BC2HJH3CG5I4A10D4A4D3A10DG3I",
        "3A2DG2B2C5H2E3HBH5BIFB3G3B8GEB4H4C4I6A15D6AF7A5I2G3A2DGBI2C5H2E3HBH5BIFE3G2EB8GEB4H4C2IGI6A15D6AF7A7I",
        "3A2DF2B2C5HE4HEC5B2FGF5B7G2E5H3C3I7A2D4A3F7D7A4I2G6IGD3A2DG2B2C5HE4HEC5B4F5BF6G2E5H3C3I7A2D2A5F7D7A11I2GD",
        "4ADI2B2C5HEC4HC5B3F5BCIB4G3E5H3C3I2ADAF2DA2GA3I2F2A6D5AIB10I3D4AD3I2C5H2E4HC5B3F5BC2I4G3E5H3C3I2ADAF2DA2GA3I2G2A6D5A12I3D",
        "3GIDIBI4C2HC4ECHE9B5C3B3G3E5H2C3I3F5A9GF3A5D3AG3I11DF2G2ID3I4C2H2C3ECHE9B5C3B3G3E5H2CB2I8A9G2F2A5D3AG3I11DA",
        "3JAD4I4CEC4EC2H4BIE6CE4C4I4CECI2C3I3FA3DA6GI4EF2A20DA2E3JAD4I3C7EC2H5B3E5CE3C4I4CECI2C3I3FA2D2A6GI4EF2A20DA2B",
        "2JAF2A4I5C4E2CHC3BCE5C2H5C2IB5C7I5FD6G7EFB2A19DA2E2J2ADA4I3C5E2CEHC3B2C2E3C2H5C3I5C3IB3IA3FAD6G7EFI2A19DAEB",
        "5ADA5I2E2C2E9C8H5CIB7C6I4F2D5G9EI2GF10DI7D2AE5ADA3IBI3E4C4E4C8H5C2I7C3I2BI4F2D5G9EI2GF10DI7D2AB",
        "3A3D2A5IB2C2E5CEC10H5C3I7C3IB2I2AF2D6G8EB3IG3AD6GI8D4A3DAF6I2E7CEC10H5C3I7C4IBI3F2D6G9E3IGD3A7G8DA",
        "7DA8I3E6C4H4J2H5C2I10CB3I2A3D6G11EBEB4E4BE3F14DA8I8CE4H4J2H5C2I10C3BIFA3D6G14E2B7E3F7D",
        "5A3DA13IE2C3H6JH6CI2C4H5CB2IFA2D3GE3G3EH2EB4E2B5EF4A2F7D6A4D13I3C3H6JH6CI2C4H5CB2IFA2D3GE3G3EH2C9E2BEA4FAF7DA",
        "4G2A3D2A12I3C2H6J2H7C3HJ3H3CB2IA3DGCGE4G2E4H2EB8EA7D4A3F4G2A3D2A12I3C2H6J2H7C3HJ3H3CB2IF3DFCIB4G2E4H9E2BA7D4A3F",
        "4B2F2A2D2A11I3C2H6J2H6C3H4J2H3C2I2ADFG3CGAFGE5H4E3B5A2D7A2I7BFG2A2D2A11I3C2H6J2H6C3H4J2H3C2I3AFI3CG2AGE5H7E5A2D7A5I",
        "6BI2A2DA2FI4A4I3C2H5J3H3C6H5J2HEC4I2AG3CGDAGB3HJH3E4F6DA4D2AI11BG2A2DA2FI4A3IB3C2H5J3H2E3C4H5J2HEC4I2AG3CF2DGE3HJHEBE4F6DA4D2A3B3I",
        "7BIA3DAD6A2IE4C2H3J3HCEC2J3H7J2H2C4I3AB2CDA2GC2H2JH2BG2FA6D2A2D5AI11BGA3D8A2I3C2E2H3J3HCEC2J3H7J2HEC4I3AE2C2D2GC2H2JHEBG2FA6D2A2D5A4IB",
        "8BI2A6D3A2IE3CE7H3C12J3HEC4I3ADHCDAG2EC2J2H3GF5D13AI12B2A6DA2F2IEC3E7H3C12J3HEC3IG3AD2H2DG2EC2J2HI2GF5D13A4I",
        "9BIA7D3AIE3C2E4H4C10J6HEC3I4ADGCD2G2E4H4G3DFEB7A3G4AIBI9BIA7D3FIEC3EC4H2E2C10J6HEC3I4ADICD2G2E4H2I2G3DF2E7A3G4A3I",
        "B5C2BCI9D2FIE3C4E6C10J7HC3I2A3DG2D2G2E3HBI2G3D2G3E7AE2GD4A2B5C2BCI9DAFI3E3C4E2CEC10J7HC3I2A3DG2D2G2E3HB2IG3D2G3E7AE2G5AI",
        "G5C2BCI4D2A3DFA2I4E3H2CE3C8J8HE2IF3A2D2AD2IB3E2CB2F3D2GC2E8A2EB2G2D2AI5C2BCB4D2A3DFAIB4E3H4E2C8J8HE2IF3A2D2ADIGB5EIGF3D2GCBE8A2EB2G2D2A",
        "3AEI3BCID5ADAD3AB4E4HEGE3C7J7HC3I3A2D2ADF2I3EB7DBG3E3A6BA3EIG3D3ABI3BCID5ADAD3AB3EC4HEGE3C7J7HC3I3A2D2ADF2I3EI7DIG3E3A6BA3E2I3D",
        "3A2DI2B2IF2D3ADA2F2AF2E2C4EG2IG4C4J7HE3I2FA2D2AD2G3I9DIBG2E3A8B3AIG2ID3A2D3B2IF2D3ADA2F2AF2E2C4EG2IG4C4J7HE3I2FA2D2ADG4I9DIBG2E3A8B3A4ID",
        "BAB5IBI2F2D2AD2AF2AG7E4IG5C3J5H2EC3I3A2DAD2I3G3D6ABIF2E3A10B4AI3BDIBI4BI2F2D2ADFAF2AI8EGI2GE4C3J5H2ECIBI3A2DADI3GIA2D6ABIFBE3A10B4A3I",
        "2BD3I4B3FDAD2AD3A6EG7I5C3J3H3EIB2IA3D2AD3IA4DA2D2A2BI2EB2A11B2FA3FG2BDI5BI3FDAD2AD3A6E3I5G5C3J3H3EIB2IA3D2AD2IG2A3DA2D2AIBG2EB2A11B2FA3FG",
        "2BAD2I4BIGADADFAD2A7E8IG5C2J2HC3EC2BI2A2DA2DIDA4DAD4A2BAEB2A7B3H2BG5F3BADBIBI2BIGFDAD2AD2A7E9G5C2J2H4ECIBI2A2DA2DI6DAD4AIBAEB2A7B3H2BI5FB",
        "B2ADFIBI3BGADAD2AD2A6E2GIGIG5IG8C3E3BI2A4DGA5D3AD2A2BABE2BI6B5H3BG3F2B3AF2IBI2BGFDAD2AD2A6E2GI7GIG6C5EIB2I2A4DGA5D3AD2A2BA4BI6B5H3BG2FGB",
        "B3ADI3B2CEF3D2A2DA6E2GE2C5IGE9CE2IBI2A11D5ADABA11B7H8B3AD2I2B2CEF3D2A2DA6E2GE2CI3GIG5CEC4E4I2A11D5A2DBA8B3E7H7B",
        "2B2AD2IB4CI2D3A2DFG5E2B4C4IG9CB3IBI2A10D7A2DE11B9H7B2AD2IB4CI2D3A2DFG5EBE4CIG2IG7C2E6I2A10D7A2D8B4E9H5B",
        "3B2A2GE4CB2D4ADAI5EI5C5I7C2IB3IB6A5D10ADF3BG3B6C7HCH6BAD2G5CB2D4A2DI5EI5C3I2G6CE7I6A5D10ADF7B6C9H3B",
        "3BA3GE4CA2DAI2A2DA4E7C6I2CECE6I2F2AD3A4D3A2G4AJ7A2B7C3H3J3H6BA3G5CA2DAI2A2DA4E7CI5GCE2CEB4IG4AD3A4D3AGF4AJ7AIB7C3H3J3H3B",
        "4B4G3CF2ADA2IA2D3ABE2I4CIB2I3A6F4I4AD3A4D2A3F3GFA2J6A4B4C2H5J3H7B4G3CF2ADA2IA2D3ABE2I4CIE2G3A6F2IBI4AD3A4D2A3F3GFA2J6A3IE4C2H5J3H3B",
        "6B2GCI5AG2I2A2D3A2IB3CBIE2I4A5FI6A2D8AG4F2BFA3J5D4I4C8J2H9B2GCI5AG2I2A2D3A3I3CBIE2G3A6FI6A2D8A5F2BFA3J5D4I4C8J2H3B",
        "6B2GEIF2AFADBI2A3D2A2I2B4IFG4A5D7A2D2AG2A2FAFGF2BI2B2F3A2D2AF2A4I3C7JC10B2GBIAF3AD2I2A3D2A4IBIBIFG4A5D7A2D2AG2A2FA3F5B2F3A2D5A4I3C7JH4B",
        "5B4GAF4A2DIG4D3AB5IBF10A6DA2DAGF2A2I10BGF3AG3F2A6I2C6J3C7B4G6A2D2IA3D3AIB3IBIF10A6DA3D2G2A3I9B4FAG5A4IBI2C6J3C2B",
        "5B4GD4AFA2DG2A3D3A4I3BFA5D4A7D2A2F2A3G11B3I2B2I2FAF3IB3C4J5C6B4G6AF2DGFA3D3A6IBFA5D4A8D2F3A3G14B4I3FA3IB3C4J5CB",
        "5B4GAD2A4FDAFA4D5AI4BA6D10A3F2A2G2CH12BI4B2I2FAFI2B3C2J6C6B4GAD2A4FD3A4D5A4IBA6D10A3F2A2GE2C12BIBI2B2IF2AF2BI3C2JH5CB",
        "6B4G2D2A3FADAF2A4D6AG2A4D3AD8AD3AIGE3C8B4C3B4I2FAFI3B8C9B4G2DA4FAD4A4D6AG2A4D3AD8AD3A2GE3C8B4CBI2B3I2A2F2B2I8C3B",
        "7B4G2DA4F6A6DA2FDAD3AI4A2D4A3D3A3B3C5B8CB6IFA2FI4B5C11B4G2D5F6A6DAFADAD3AI4A2D4A3D3AI2B3C5BE7CE6I4F3I2B5C4B",
        "8B4G2DA5FD5A5D3A2D3AF2EF3A6DFA12B12C4IAFAI5B4C13B4G2DAF4AD5A5D3A2D3AG2EFA2F6DFAI11BCE10C4I3FIBI3B4C5B",
        "4B2E5B2GFD2A3F2D5A5DA2D3AG2C2E2F6AG14B15CIAFAI18B2E3B2E3G2D3AF2D5A5DA2D3AG2CEBGF5AFG14B12CE2CI3FIBI12B",
        "6HE6B2FA2DA2F2D5A6D4A5CBIAF3AGI3B3C7B4C5J6CB2G3A2BA10BC6H6EB2FA2DA2F2D5A6D4A5CBI2F3AFI3B3C7B4C5J6CBGI3A2IA10BC",
        "3H3J3C5B3FA2DFA3D4A5D4A5CBA2F4I3B2H5C3B4C6J6CB3G2A3FA8B2C3H3J3CE2BEBFAFA2D2F3D4A5D4A5CB3FI2G2I2BH6C3B4C6J6CB3G4AFA8B2C",
        "2H4J3H2E5B3F4D2AG3A5D3AG5CG6IB3CH3J9C8JH4C2E4G2DFA2I6B2E2H5J2H2EBE3B3F4D2AGAFA5D3AG5CG7I3CH3J9C8JHE5C4G2DFABI6B2E",
        "2H5J5H5B2FA2D3AI2FGA4D3AG4C8ICEJH3JH8C9JH5C3EGFA2D3A5B3E2H5J5HE4B2FA2D3AG2FG5D3AG4C8ICE2H3JH8C9JHE3C4EGFA2D3AI4B3E",
        "2H5JH3J3H2BE5F3AIGI4F5AGCG7IE4C4JH4C15JE3C5EIA2FD2A2F3B3E2H5JH3J3H3E5F3A3G4F5AGCI3G3IGE4C4J5C15JC8EB2AFD4A3B3E",
        "2H10J2H2BE3B3FGFIGIEG2F6AB7IE5C2JH6C15J4C3E2CEG2A2D3F3B3E2H10J2H6E3FGF3G2I2F6ABI4G2IE5C2J7C15JC7E2CG2A2D3AI2B3E",
        "H10J4H6B3F2JF3HB2F6A6I2E7CE6C9J5CJ2E2CEC4EF3AD2FAF2B3EH10J4H2EB2EB3F2JF3HB2F6AI4GI2E7CE6C9JH4CJ10EG3ADFAFA2B3E",
        "H8J6H6BFGFD2J4HBF6A6I7C3BEB4C9JHCH2CJ2E3C5EI3AD3FA2BC2JH8J6H2EBE2BFGFD2JC3HBF6AI5G2E5C3BEB4C9J3HCEJ10EB3AD2F2A2BE2J",
        "5J9H2B2E2BF2G3F5H2EF2D5AG4IEB2C8BC3H10JC3EC9EG2A2FA3F2BE7J9H4E2BF2G3F5HBEF2D5A2G3IEB2C8B3CH10JC13EG2AFA3FA2BE2J",
        "4J9H5BG3FE4FB2HJ2E2FD5A2FA2FIB2C8B3HCH9JH11ECEA3FA2DFA2BE6J9HB4EG3FE3FAI2HJ2E2FD6A2F2AIE2C8BC4H9JH13E5A2DFA2BE2J",
        "3J2H2E5HBE2BG5FE3AG2C2HBGF2D11A6B3E2BCEC2H5JH2J3H7EGF6AG3DFA2ECJH3J2H2E5HB3EG5FE3AG2CHCBGF2D11A5B4E2B2CHCH5JH2J3H7EG7AG3DFA3E2H",
        "4H4E2H2E4B5FI4AE2CH4F2D2FC2E2HC2H6B4H3BE14H6E2F2DADADFG3DFI4CJ4H4E2H2EB2EB5FI4AE2CH4F2D2AC2E5HE5B4H3BEH2C11H6E2F4DADFG3DFI4CH",
        "3H9EBGB4FIBGB3A3C5F2D2FBEBCH4C4B5H3B2E12H7E3F5D2F2D2FIG4C3H9EBGB4FBEGI3A3C5F2D2AI2EH2C2HC4B5H3B2E2C6H2C2H7E3F5D2F2DAFIG4C",
        "6C3B2C3BIFA3F3G2AI2E5F3D2FI5BHC4BE4H4B13H8EGIAFDA2D2F2DAFI2B9C3B2C4BFAF5G2AG2E5F3D2FI5B2H4BE4H4BC8H2C2H8EGIAFDA2D2F2D2A3I3C",
        "5C11BA4EAF2A3E3FA4D2FI11BE4H5BC9H11EIB2F2DF3ADA4B8CI9BIAE3CAF2A3E3FA4D2FI11BE4H5B2C5H3C11E2I2F2DG3ADA4I3C",
        "3C13BIF2E4A3E4A4DA2F12B2C2HE8BC5H14EIF2D4ADI4BI5C14BF2EF3A3E4A4DA2F12BC3HC8B3HC2HB13EIF2DF3AD6I2C",
        "17BA2E3AG2E8D3A4BE8BGC2H8B7EB3G10EIF2DI3AD2FGFBI2C17BA2EA2FI2E8D3A4BE8BGHCH7B8EB3G10EGF2DI3AD4F2I2C",
        "4BGF11B2FEAFA2EB7D3AI4B2CH6B2ECH6BFAI4E7GI8E2FDFGJ2A2D4FI2C4B2F11BFAE3AC2E7DAFA5B3C6B3CH6BFAIE2BE8G2I6E2FDFGJ2A2D4FI2C",
        "IA5FI9B2F2AFI2E6D3F6B2C2HC3BH4JHC6B2F4A3GIF9AG2F2DA2JEA3DA2FI2CB6FI9B2F3AG2C6D3F6BH4C3BH4JHE5BEF5A4GF7A5F2DF2JEA3DA2FI2C",
        "BAFA4F9B2F3A3E6D8B6C2BCH4J2H3BC4BD4AG2A10DF3D2A4J4D2FIBIB2A5F9B2F3A3E6D8B6C2B2H4J2H3BC4BD4AG2A10DF3DAF4J4D2F3I",
        "BI4D3F7B3FDAGEC6DI7B10CHJH2J2HEB4C3B2D3A15DB2A2H7DA5I4D3F7B3FDAG2E5DAI7BH5CH3CHJH2J2HEB4C2BI2D3A15DI2A2C7DA3I",
        "2B2DEA3FI2BIBI4FDA3E5DG5B3HB10C7HB5C2BA5D5AFG4AD3B4A7D2A2I2B2DEA3FI4BI4FDF3E5DI5B2HCB10C7HB5C2BA5D5A2G4AD2IB4A7D2A2I",
        "5B5FI3B5FDA2E6DG3B3CH3CH9C5HE2B4C4B4D5AFAEB3AD2B4A8D2A2I4B4FAI2BI5FDA2E6DI3B3CH10CH2C5HE2B4C4B4D7AEB3ADIB4A8D2AI",
        "A4BA12FD2A2E5D2F2B5C2H2JH6CH3J3HEC2B3C6BE2D6ADBE3AIB4A9D3A4BA12FD2A2E5DFG2B6C3JH7C4J2HEC2B3C7B2D6AD2E3AIB4A9D2A",
        "D7A9F2D2A2E5D2F3B3CE2H5JH2C4J5H2C14B6AD3E8A2D2A7DA3F2ADA7FA2D2A2E5D2F3B3CE7JH2C6J3H2C13BE6ADC2E8A2D2A6D",
        "2D5A2D7FADCBA2E5D2F3B3CB2H14J3H2C3B3F7BG6AD3EC4A2E6A4DA2D5A2D7F2DCGA2E5D2F3B3CB16J3HCE2IB3F7BF6AD3EC4A2E6A5D",
        "A3D4A2D5F2DB2EIG3A3D2FE2B2C3BH14J4HE3B4G2A5BF5AD3EC3FAE13A3D4A2D5F2D2EBIF3A3D2F3B2C3BH14J4HEI2B2G2I2A5BF5ADECECG2FAC12A",
        "2A3D4A8D3EI5A2D2FE7B3H3J2CH6J3HEI3B8A4ED6A2ECE18A3D4A8D3EG5A2D2F8B3C3J3H6J3HE3IB8AB3ED6A2E2CF15A",
        "B5A2DF5D3A4C5A2DF9B3HJ3C3H6J2HECE2BF7A3EB2D5AEGC3E3A5D2A5B5A2DF5D3A4C5A2DF9B3CJ3CHCH6J2H3E2BF7A3EBAD5AEI2C2E3A5D2AE3B",
        "3B4A3DA2D4A4C5A2DF9BE2HJ4CHC6J3H3EBIFA3D3AE2B2D8A2E2I3A4DAB2E5B4A3DA2D4A4C5A2DF2B2E5BE2HJ4CHC6J3H3E2BFA3D3AE2BAD8A2EIG3A4DA2E3B",
        "5BI2A5D5A2C3AGF2BD6F6BCH6CH5J3H3E2BEBAF3D2AEB3D7A3EG11AI4B2EB2A5D5A2C3AGF2BD6F5BECHCE4CH5J2CHECE4B2A3D2A2B3D7A3EG8A3D2B",
        "2F5B2ADAF6AC4A2G2BFD6F3B4CH5CH6J2H2C5E3B3D3A2D8A4E5A3D2F3A2F5B2ADAF6AC4A2G2BFD6F3B4CH5CH6J2H2C3E3BIB3D3A2D8A4E5A3D2F3A",
        "D2A6B2AF11AGF2BIGD4FA3G4C3HEBECH6J4CB4C2BI7D8A3E2AF3D2F2GEBF2DAF6B2AF11A2G3BGD4FA3G4C3HEBE2H6J4CB4C2BI7D8A3E3A3D2F2G2EFD",
        "B3A4BE2AFD6AEBC3F4BI4A2D3G5CB2E3H5J4C2I5C2BGF4D3AIB4A2E3A2D3F5EB2E3AI3BE2AFD6A2BCA2F4BI4A2D3G5C3ECHC5J4C2I5C2BGF4D3A2I4A2E3A2D3F7E",
        "2E3A3B3AFD5AC4H2F2BJHB5AD3GE2CEC3G2E2H4J4C3I4CE2IF3D4A2BE2A3EA3DF6EB5E3A3B3AFD5AC4H2F2BJHB5AD3GE2CEC3G2ECH4J4C3I4CE2IF3D4AE2B2A3EF3DF10E",
        "3EAF3B3AD5AFC5HA2BJHC5AD4G3EGIG4EH4J3C5I3CE2IG2F4A2CECGA2EDFDAF3EH2E2C4E2BAF3B3AD6AC5HA2BJHE5AD4GE2C3G4EC4J3C5I3CE2I3F4A2H2EIA2EDFDAF3EJ2E2C3E",
        "2E6B3AD5A2C5HA3BCF6A5GCE5G3E3J4C5I3CE4I2A2E3CHEI2BDAF2AF2EH6C2E8B3AD5A2C5HA3BHF6A5G2E5G3E3J3CE5I3CE4I2A3C2HJEG2ID2FA2F2EH6C2E",
        "3E5B3AD5A2C5HA3BF2AG4A5G2E7G3IE5CE2CH3CE3I2AGEC2J2HEG2IDA2FAB2EH6C2E8B3AD5A2C5HA3BF2AG3AD5G2E10G4E2C2ECH3CE3I2AGEC4JEG2ID4F3E7C2E",
        "3E5B2A2D5A3C4HFAH2F2A2GF2A6G2E10G7C3H2C3I3AIG3J3H2GADA3FEBE3H5JE8B2A2D5A3C4HFAH4AGIFAD6G2E10GC2E4C3H2CG2I3A2G3J3H2GAD4F3EC2H5JE",
        "2BC5B2A2D4A2H2C3H3F5A2GFA7G3EI7GIGE3C2E2H2EF6AI3J4HI2G3FB3EBE2H5JE2BC5B2A2D4A2H2C3HG2F5A2GFA7G3EI9G3E3C2HEBF6AI3J4HI2G3F2B3EB2H5JE",
        "J3C3BIA5DC7HB3FJ3AF8G9E7GE4C3E2G3DA3FIJ3HI3B2GF3B4E5H5J3C3BGA5D2C2HCHCHB3FJ2AFA8G9E7G4EC3EGF3DA3FGJ3H4I3G4B2EC5H4J",
        "2J2CE2BFA5DF5HCIA5F2AFD6G12E6G3E2C2EG4D2A9G7BCE7HC6J2C3BFA5DF5HCI2A6FAD6G12E6G7EG4DAF9G7B2E8H4J",
        "2J2CE2BFA4DAF6HAEA4F3AD6G5E2H7E3GE3CE2CEG3D2A9GEC3B4C8H2C5J2CE2IFA4DAF5HCAEA6FAD6G5E2H7E3G8EI3D2A9GEC3B4C10H3J",
        "J3CGI3F3D2AF5HI2G6FB3D4GI2E3H3J7EGE3CE4CG4A3G8E7C8HEB2C3J3CGIFAF3D2AFHC3HBGI6FB3D4GI2E3H3J7EGEC7EI4A3G8E7C8HEB2C2J",
        "3CB2I3F2D3A3F2H10FI3D4G3E3H3J9E4J3ECI3F3G8E8C8H3B2CH3C3I3A2D3A3F2H10FI3D4G3E3H3J9E4J4EIAFA3G7EB8C8H3ICHC",
        "3BIG2IAF2D3A5FA2D7FA3D4G3E3H2JH9E4JC2EGF2A4G7E7C2I2E5HBIBIBE4BIG2I2A2D3A5FA2D7FA3D4G3E3H2JH9E4J3EF3A4G7E7C2G2E5HE3IB2E",
        "3BG2I2A3D3A2D3F4D6F4D3G2E7H2B10EJ2ECGF2AGIC9E3C3HG2IG3E2HCI5BE3BG2I2A3D3A2D3F4D6F4D3G2E7H2B10EJ3EGADA2GC5EB3E3C2HCGI2G3E3H5IBE",
        "2BGB3A3D3A3D3F5D5F4D3G2E7H2BEG11EIA2D2G2CE4G4E3C3HG5I3E3I2E5BGB3A3D3A3D3F5D5F4D3G2E7H2BEG11EGA2D2G2CE4GEBEB3C3HG5I3EG2I2EI2B",
        "2B5A2D3ADE4CF5D4F4D4G3E3C3H2B2G11E4AG3CGB3G2BE3C3JHEG2I2G2E2I4E4BI5A2D3ADB4CF5D4F4D4G3E3C3H2B2G11E4AG3CGB3G2BE3C4HE3I2G2EIG4E3B",
        "B5A3D2ADAG6C4D3F4D5G4E2C3H4G4E4GIG3AFA5CI3G2B2HC4JECGI2G2E2G5E4B5A3D2ADAGE5C4D3F4D5G4E5C4G4E6GAF3A5CI3G2B2HC4JEH2I2G2EGI5E3B",
        "3A2C3D2A2DGFC6EA2D3F4D4G9E4G4E4GFI3A3F4C5GB2CH6JH2G4EIG5E3B3A2E3D2A2D2F7EA2D3F4D4G9E4G4E4GFG3A2FA4C5GBC2H6JH2I4E2G5EB2I",
        "ADE2C4DFA4F3EGI2E2DADF3D4G4E2C2HE5G3EIB2EB2I2A3DA4C4GB2CH7JHC5E2I5EBI2FD3E4DFA4F3EGI2E2DADF3D4G4E4CB5G3E2I3BGI2A3DA4C4GB2CH7JHC5E2I5EBIF",
        "FB2EA3D2IB8F2G2CF6D3G4E2C4H5GECH2I3CGIG5A3C4GE2CH8J3H4E2I5EI3FB2EA3D2IB7F3GCHF6D3G4E6C5GE2C2I3CG2I5A3C4GE2C9J3H4E2I5EI2F",
        "3EA3D2GB4FE2BF2G3FBF5D3G3EH2CHC2HE3GI9C2G2A2DA3C4GE2CH8J3H3E5I3E3F3BA3D2GB4FE2BF2G3FBA5D3G3E7CE4G9C2G2A2DA3C4GE2C9J3H3E5I3E3F",
        "2G2A2D2F9BG5FG3A2DF3G3E5CHC4E11CIF4DF2C4GE3C3JC7H2E2G4I6F2G2A2D2F9BFA4FG3A2D4G3E7C4E11CGA4DF2C4GE3C3J3C5H2EG5I6F",
        "G3A2DF11BFI6F3D4G3E5CHC3E4C2J6CGI4DF2C4GF6CEC6HE4G3A6FG3A2DF11BGI6F3D4G3E7C3E4C2J6C2G4DF2C5G6CEC6HE2G2I3A6F",
        "A4D2F12BIE7F5G3E5CHC2E3C6J5CG4DFGCEGAF3GE2CB3E5HBF5A2F2D3FA4D2F12B2E5FGF5G3E7C2E3C5JH5CG4DFGCEGA3GFE2CB3E5HGF5A2F2D3F",
        "DA3D2F13B8F6G2E5CHCEB2C7J5CG4D3A2E3FGFG3F7E2G2F8D2F6D2F13B8F5GI2E7C2B2C7JH4CG4DAFA2E3FGFG3F7E2G2A8D2FD",
        "2DA3F5B3C12B2F6G3E4C2E3BC8J4C3IA2D3A2E3F2A5F3EI3GF2D2A2D2AF3DAD4F5B3C12B2F6G3E4CE4BH8J4C2GIA2D3A2E3F2A5F3E2IGIA2D2A2D3F3D",
        "4GDG4B2C3H12BF8G2E3C3E2BE3C5J3CG3I2A3D2A6G2D2F6GAD3AF4A3DAGI3GDG4B2C3H12BF8G2E3CE4BE3C5J3CG3I2A3D2AF5G2D3F3GFGAD8A3DAG",
        "4GDG3B2C5H12B10G6E3B3C5HEC3G2I2A6D3F2A2F3D3F3D4AF2A4D3G2I2GDF3B2C5H11BIF9G5BE3B3C5HEC3G2I2A6D3F2A2F3D3F3D7A4D3G",
        "GFG2DG2B2C6HBC10B15G3EB3HJ3HEB4GI4A10D4A4D2A11D4GI2G2DF2B2C6HBC10B15G3EB3HJ3HEB4GI4A10D4A4D3A9DA4G",
        "2FG2DG2B2C5H2E3HBH6B5G3E8G2E4HC3H2B2G6A15D6A3F6AF4GI3F2DG2B2C5H2E3HBH6BF4G3E8GEB4HC3H2B2G6A15D6A4F5A5GI",
        "3A2D3B2C5HE4HCH5B4F3B2E7G2E5H3C3B2F5A2D7F7D7A2I5GI5G5AD3B2C5HE4HCH5B4F3I2E7G2E5H3C3B2F5A2D7F7D7A4I9GA",
        "4AD2B3C5H2E3HCH5B3F5ECBE4G3E5H3C3B2FD2F2DA2GF5G2F6D5A4I6GI2G6AD2BC2E5H2E3HCH5B3F5EC2E4G3E5H3C3BFAD2F2DA2GF5GFA6D5A4IGIGI5G2A",
        "3AFD3B4C2H4CECH7B6EC4E3G3E5H2C3B6F2A10GF2A6D2AF3IA9D5AFD3BE3C2H6EH7B10EB3G3E5H2C3B3F2A2FA10G3A6D2AF3I10D2A",
        "3JFDI2BE10CE2H5BE11CE3G5CEI2C3B3F5A7G4E3A20DF2I3JFDI2BE3C8E2H5B12CE3G4CHEI2C3B3FAD3A7G4E3A20DF2I",
        "2JAF2A2I2B11C2H3B7CHJ5CB2G4CEBI5B5FA6G7EGI2A19DF2G2JAF2A2I2B3C7EC2H3B2E5C2H5CB2G4CEBI5B5FD6G7EGI2A18DAF2G",
        "A3FADAI4B2E7CECE3C8H5CBGE6C6B4F2D5G9EG2FA10DGA5DA2FG5FDAI4B10EC2ECE8H5CBGE6C6B4F2D5G9EI2FA10DG2A3DA3FG",
        "3F3DAF4BIBE8CEC10H5C3B7C6B3F2D6G8E5I4A5B2E7DA4F3DAF6B5E3CE2C10H5C3B7C6B3F2D6G8EB4I4A7B5DADAF",
        "7DFI7BECE6C3H5J3H4C2B8C2H4B2F3D6G12EIB3E6B3F14DFIB2IBI3B5E3C4H4J3H4C2B8C2H4B2F3D6G12EIE2B2E5B3F3DA3D",
        "5A3DAIGI4B2IB3I2CEC2H6J2H5CB2C4H2C3HE2BFA2D3GE2GF3EHC8EB4E4FA2F4D2AD6A3DAIG7IB3IE3C2H6J2H5CI2C4H2C3HE2BFA2D3GE2GA3E2H7EBE4B4FA2F4DA2DA",
        "4G2A4DFIBI5B4ICEC2H6J2H7C3HJH2C3HC2BF2DAICBE2GFB2E4H7E2B2EF7DF2AFGF5G2A4DGI3B7IBE2CH7J2H7C3HJ6HC2BF2DAGCBE2GAB2E4H7E4BF7D3A2GFG",
        "E3B2G2A3DF2I3B6I3C2H6J2H6C3H4J4HC2B3AFE3CG2FBE5H7E5AD6A2F3B2E4B2G2A3DFI2B8IE2C2H6J2H6C3H4J4HC2B3AFE3CG2AIE5H7E3ADAD8A2EB2E",
        "3BEBEB2A2DA2GIGF2A3IB3C2H5J3H5CH2JH5J2H2C2B2I2AG3CGDFBE5H3E4G11DAF2E7B2EBE2A2DA2GIF3A4IE2C2H5J3H4C2H2JH5J2H2C2B2I2AG3CGDAIE5H3E4G11D2AB5E",
        "4B3EIA3D8A2IE2C2E2H3J3H3C12J2H2C4B2AD3CADEB3H2JH2EG3F6D2A2D5A11BEBA3D8A2IE2CEC2H3J3H3C12J2H2C3BI3A3CADBI3H2JHEBG2FA6D2A2D5AB4E",
        "5B3EI2A6D3AIBE4C7H2CH11J4H2C4B3AD2CDFG2EH2J2HB2GF5D13AG2E6B2EBI2A6D3A2IE4C7HCEH11J4H2C2B2I3ADHCDAG2EH2J2HB2GF5D13AG3E",
        "2BE2B2E2BGA7D2AFIE5C4HE3C10J6H2C3BD3ADFHD2G2E4HB3G3DF2E8AIG3AFG7BEBEBGA7D3AIECE3C4H4C10J6H2C3BD3ADGHD2G2E4HI3G3DF2E7AFIG2D2AG2E",
        "G5C2BEI9D2FIE8C3E2C10J7HC2BI3A2DF2D2G2E3HI3G3DGB3E6ABE2FAD3A2I5C3EIA8D2AIECE2CE3CE4C10J7HC2BI3A2DFAD2G2E3H4G3DIB3E6AECGF3D2AI",
        "A2E3C2BEI3D3A3D2FI4EC2HCBC2E2C8J8H2EB4A2D2FD2G6E3G3D2GC2E8A3E2I2D3A2E3C3EI3D3A3DAFI2CE2C3H3E3C8J8H2EB4A2D2FDIGBE4B3G3DGIC2E7AF3E2I2D2A",
        "3A2GE2BEID5ADFDF2A4EC2H2CEG2E2C6J8H2E2BF2A2D2FDF2IB2EG7DIGCBE3A2I2BF2A4EBI2D3AIG4EID5ADAD2AF3E2C3HCEGE3C6J8H2EBIF2A2DAFDF2I2EBF7D2GCBE3AI3BGFA5EI2D",
        "3A2DI3BIF2D3ADFAF2AG2E2C4E4G4C4J7H2E2B2FAD2AFD3I2GDA7D2IG2B2AG2F3B2IA2FA2GIGAD4AI2E2IF2D3AD3A2FG2E2C4E4G3CH4J7H2E2I2FAD2AFD2G3IA8D2IGEB2AIFG4BI4AIGIGA",
        "BA5I2BI2FAD2ADF2A2FG8E5G5C2J6H2E3BAF2D2AD4IGA2D6ABIF2B2AIBI6BI2F3A2GBIA8I2FAD2ADF2A2FG8E3GIG5C2J5HC2E3IAF2D3AI4GA2D6ABIA2B2AI8BI2F3AFGB",
        "2BD5I2B2GFDADFADA2F6E8G5C3J3H3EI3BA3DFADG2IA4DA2D2A2IGI2BAG10BI2F2A2FG2BDIB5I2GFDAD2ADAFA6E8G5C3J3HC2E2IBIA3DFADI2G5DA2D2A2IGIBIAF10BI2F2A2FG",
        "2B2A5I2BGFDAD2FD2F7E9G4CE2J2H4EH3B2A2DA2DI2A4DAD4AGIA2B2A5B3CHEBI6F3B2A5I2BGFDAD2FD2F7E9G5C2J2H4EH2BI2A2DA2DI6DAD4AGIABI2AI4B2C2HE2B6FI",
        "B3AF5IBGFDAD2FD2F6E12G8C3E3BI2A4DGA5D3A2DA2IAF2BI5B2E4CE2IB3FI2B3AF4I2BGFDAD2FDAF6E8G2I2G5C2E2C2E2B2I2A4DGA5D3A2DA2GAG2B2I4B2ECHCHE2IB2F2IB",
        "B4AF3I2CEF3D2F2DF6E2GE2CBG2I2GE8CE2I3B2A4DA6D5ADAIAI8B2E2C2HC2E8BF3AF2IB2CBF3DFA2DF6E2GE2CB5IE4C5E2I2BI2A4DA6D5ADAIDI8B2E5H2E7B",
        "2B3A3IE3CB3D2F2DF6EGI4CGI3GE8C3I2BI2A10D8ADG7B4EHC2H5C7B3AGIB4CB3D2F2DFB5EGB4CG3IG6C3E4IBI2A10D8ADFI6B4E7H2C5B",
        "2B3A2GE4CE2DA3FDAG2IEBCI5C4GI7CIB5I6A5D10ADA3BI2BE6C4H5C5B3A2GE4CB2DA3F2D3I2BCI5C4IG2CE2C2E7I6A5D10ADAI5BE6C4H5C3B",
        "3BA3GE4CA2DAI2FDAD2G2B7C4GIG2CEC2IB3IG8A4D3A4F2AJ7A2B7C6H3C6BA3GE4CA2DAI2F2DAIG2B7C2G3IG4C2B4IG8A4D3A4F2AJ7A2B7C6H3C3B",
        "4B4G2CE3FDA2IF3D2F4B4CIE2G3A6FB3I4AD3A4D2A8F2J6A2I2B4C2H3J2H3C7B4GECE2FADA2IF3DFG4B4CGEGI3A6F4I4AD3A4D2A8F2J6A3BE4C2H3J2H3C3B",
        "6B2GCI4F2A3IF2D3F3B3C3BGI6A3FB6A2D6ADA5F2B2F3J5AI3B4C7JH3C8B2GEI4F2A3IF2D3F3B3C3B2I4A5FB6A2D6ADA5F2B2F3J5A2I2B4C7JH3C2B",
        "6B2GEI5FD3IF3D2F8BFG4A5D7A2D2AG3AFA3F5BI4F5A2F4B3C6JHC10B2GBI5FD3IA3D2F8BFG4A5D7A4DG3AFD3F5BG4F6AF4B3C6J2H4B",
        "5B4GA5FDA2IF3D2FA7BF10A2D4A4DGF2A3G10B4FI2A3F6B2C3J3HC9B4GA5FDA2IF3D3F7BF10A2D4A4DFG2A2GFG8BI4FI3A2F6B2C3J3HC4B",
        "5B4GA6FDAG2F3D3F2BI4BF6D4A7D2AG3A2GF15BIAI4FI2BI3C4H3C8B4GA6FDAG2F3D3FBI5BF6D4A7DAFG3A3G14B2IAI4FI3B3C4H3C3B",
        "5B4GFD6FDA2F4D5FI4BA6D4AD5A3F2A2G2BC17BI4FI3B3C3H3C8B4GAD6FDA2F4D5F5BA6D4AD5A3F2A2G2EC12BI2BI2B4FI3B3C3H3C3B",
        "6B4G2D6FD3FA4D2F4AI2A4D3AD8AD3AGFE3C8B4C6BI4FI3B8C9B4G2D6FD3FA4D2F4AI2A4D3AD8AD3A2GE3C8B4CBI4BI4FI3B8C3B",
        "7B3GF2D6FA3FA3D6AD5AI4A2D4A3D3A3B3C6B7C4B3I4F5B5C11B4G2D6FA3FA3D6ADAD3AI4A2D4A3D3A3B3C6B7C3B4I4F5B5C4B",
        "8B5FDA5FA3F2A3D5A2D2AFB2CI3A6D2A12B10C2EB3I3F6B4C13B3G2FDA5FA3F2A3D5A2D2AFI2CI3A6D2A12B10C2E4I2FAI5B4C5B",
        "11BFGF2DA2FA2D2F3A5DAD4AB5CF7AFA12B10C5EG3F22B2EBE3F2DA2FA2D2F3A5DAD4AI5CF7A2F12BE8C6EI3FI14B",
        "6CE5B3FA2D3F2D2F3A6D4A7C2F4AI3BH2C7B4C5JC5EB2G3F2BF11B6CE5B3F3D3F2D2F3A6D4A6CE2F4A3IBH2C7B4C5JC5EB2G3FIBA11B",
        "3C3J3C5B3F3D2F3D4A5D3AG6CG2F5I2B2H5C3B4C6JC5E4G2A3FA10B3C3J3C5B3F3D2F3D4A5D3AG6CG2F6IB2H5C3B4C6JC5E4G6A10B",
        "2C8J6B2FA4D2AGAFA5D3AG5C6BI2EC2H3J3CB5C8JH6E3GF2D2A8B4C5J2HJ6B2FA4D2AGAFA5D3AG5C4B3I3E2H3J3CB5C8JH6E3GF2DFA8B2C",
        "2C8J2H5B2F3D3A2GFGA4D3AG4C7B2CEHC4JH7C9JH8EGFA2D3A5B5C5J5H5B2F3D3A2GFGA4D3AG4C5BEB2CEHC3JH8C9JH8EG2F2D3A5B3C",
        "2C9JH2C3B5F3A4G3F5AGC8B5C4J3H2C15J9EGAF2D2AFA3B5C5JH3JH2C3B5F3A4G3FD4AGC8B5CH3JH4C15J9EGAF2D4A3B3C",
        "2CH9J2C6B4FA3GEG2F6AE7B6C2J6HC15J10EG2A2DF2A3B5CH9J2C5BI3FGA3GEG2F6AE2I5B6CHJ7C15J10EG2A2D3A3B3C",
        "C10J4C6B3F2JGC2HB2F6AI5BE12C2HC9J5CJ10EG3ADF3A2B4C10J4C6BFGF2JFC2HB2F6AI5BE15C9J5CJ10EG3AD3FA2B3C",
        "H8J6C6B2FAD2JE2HCIF6A2FB3I2E5C3B2EH3C9JHCH2CJ10EI3AD4A2B2CJH8J6C6B2FAD2JE2HCIF6A2FBIBI2E5C3B2E4C9J2CH2CH10EI3AD3FA2B2CJ",
        "5J4H5C6B3F4AC2HC2IFD10AG2E2C8B3CH10JH2C11EG8A2B2C6J3H6C6B3F4A3HC2BFD10AFEB2C8B3CH10JH2C11EG5AF2A2B2CJ",
        "4J3H6C5BI3FIA2FAI2CH2IFAD5A6F6B2E3B3CH10JH2C10EG3AF2D3A2B2C5J3H6C5BG3FI4AIHCH2BF2D5A3FG2FI5B3E2B4C10JH2C10EI3AF2D3A2B2CJ",
        "3J2H7C4BG5FI3AG2CHC2IF2D11AI3B5C2BCE3C5JH2J4C7E3F4AF2D3AB2E2C3J2H7C4BG5FI3AGECHE2IF2D11AI3B5C2BCE3C5JC2J4C7E3F4AF2D3ABEB2C",
        "4H3CB2C2E3BI6F4A3CH2G2F2D2FH7C4BE5C3BE13CH6E2F6A2F2D2FGB2E2C4H3CB2C2E3BGFA3FG4A2ECH2G2F2D2FH7C4BE5C3BE13CH6E2F6A2F2D2AIBEB2C",
        "3H4CB4EBFB4FEB2G3A3C4F3D2FB8CE2B6C5B12C7E3F4AD2F2D2FIGE2BC3H4CB4EBFB4A2BGI3AC2E2FGF3D2FI8CE2B6C5B12CB6E3F4AD2F2D2A2IBEBC",
        "6C3B2C4B4F2GFG2AGEBF2G2F3D2FB5E2C4B5C4B13C8EGI2FDA2D2F2DAF3IB2E6C3B2C4B4F2GFI2AG2E2FG2F3D2FI5E2C4B5C4B13C8E2G2FDA2D2F2D2F3I3E",
        "5C11BF4CF3A2BG3FA3DA2FB4E7B5C5B8C2B11EIE2F2DF3ADA4IE2B5C11BACE2C4ABEG3FA3DA2FI4E7B5C5B8CB12EGB2F2DF3ADA4I3E",
        "3C14BG2C2F2A2BE4A4D3F12B4C9B4C2B3G11EIF2DF3ADG5IEB3C14BG2EF3A2EBD3A4DF2A12B4C9B4CBE3I11EIF2DG3ADG5I2E",
        "17BA2C2FA3B8D2A5BE8BI3C14B5G10EIF2DG3AD4FIG2E17BAEC2FAIBE8DFA5BE8BI3C14B4GFB9EIF2DG3AD4FIG2E",
        "4B2F11BAGC2FA3B7D2AI5B3C6B4C6BA2F4B8G8EFAD2FJ2A2D4FG2E3BI2F11BAGC2FA2BE7D2AI5B3C6B4C6B2AF3BE5GF2GIB6E2AD2FJDA2D4FG2E",
        "B5FG9BI2FA2FGEB6D3AI5B5C3BH3JCHC6BF5A4G12AFDFA3JA3DA2FG2EB5FG10B2FA2FG2B6D3A6B5C3BH3J2HC6BFD4A4G12AFDAF3J4DA2FG2E",
        "B7F8B3FA2F2EI6D8B6C2B2C4J2H3BC2BIB2A2FAG12DF3D2A4J4DAFGBEB2FA4F8B3FA2FBEG6D8B6C2ICH4J2C3BC2BIBA3FAF12DF3DFA4J4D2FGBE",
        "2B4D3F7B3FD2FBE6D8B10CH4J2HCB4C3B2D2FA15DI2AEC8DF4B4D3F7B3FD2FBE6D8B11C4J3CB4C3B2D2FA15DI2ABE8DF2B",
        "2B2DID3F6B4FDA2BG5DG6B2CI11C6HB5C2B6D2A3D2G4AD3I4A9DF3B2DID3F5BI4FDA2BG5DG6B2CI10C6HCB5C2B6D5A2G4AD2IB4A9DFB",
        "2B3EA4F4B5FDA2B6DG3B6CHCH8C5HCEB4C2BIF4D5AFABI4AIB4A10DF3B2EA4F4B5FDAEB6DG3B6CJ9C6HE2B4C3BF4D5AFAIGD3AIB4A10DF",
        "A2F2EA12F2DA2B5DFG2B6C4JH6CH3J2H2C2B3C6BG2D6ADBED2AIB4A11DA2F2EA12F2DA2E5DAF2B6C4J7CH3J2H2E2B3C6BG2D6ADBED2AIB4A10DA",
        "D5F2A9FA2DA2B5D2F2B5C8J3H5J3H2C3BC10B6AD3E8A2D2A3D2A2D6FA9FA2DA2E5DAF2B4CE8JHCH5J3HEC3BC10B6AD3E8A2D2A3D2AD",
        "2D3F2A2D7FADEFA2B5DFG2B4CBH15J3H2C4BI2A6BF6AD4E4A2E6AD4A2D2F3A2D7FADEFA2B5DAF2B4CBH15J3H2E4BI2A6BF6AD4E4A2E6AD4A",
        "F3D2AFA2D5F2D2E4FGA2DAFG3B3C2BC14J3HCI7B2F4B2F5AD4EG2FAE13A3D2AFA2D5F2D2E2F2AFA2DA2F3B3C2BC14J3HC2I2BI2BI2A4B2F5AD4EG3AE12A",
        "FADADA3F6D2A3EF2A3FDA2F8B3C3JH2C6J3HEI3B7FA4BD6A4E15A2FADAD3AF6D2A3E3A3FDA2F8B3C3J3C6J3HE3IBA7F4BD6A4E16A",
        "F5A2DF5D3A4EAFA2FDAF9B3CJ6C6J2HEC3BGDA4FA4B2D5AEG4E3A2D3A6BF5A2DF5D3A4E3A2FDAF9B3CJ6C6J2H2EB2IGDA5F4B2D5AEG4E3A2D3AI5B",
        "3B3AF3DG2D4A4EAFI2F2AFI9B2CJ6CH5J3HCE2BIFA2DF3A2BE2D8A2E2G3A4DI7BI3AF3DG2D4A4E2AI4AFI9B2CJ6CH5J3HEC3IF3DF3A3B2D8A2E2G3A4D6B",
        "G5BAF5DF4A2EA2F2I2BD5F7B8CH5J3H3C4B2A3D2A2B3DF6A3EG8A3D2BG5B2F5D5A2E2AF4ID5F7B8CH5J3H3E3IB2A3D2A2B3D7A3EG7A4D2B",
        "FAE4B2F2DFDF4AEA3F2I2BAD6F3B4CH6C6J2H5C4BI3D3A2D3F5A4E5A3D7F5B2F2DAD5AEA3F3IGAD6F3B4CH6C6J2H3E2C3B2I3D3A2D2F6A4E5A3D5F",
        "3A6B2DFAF5A3F3IBEB2D4FAF2B4C2H2CIBCH5JH2CHCI3C2B2IA6D2FI5A3E3A3D4G3EF3A5BE2DFAF5A2FA3GIBI2D4FAF2B4C2HCEIB2C5JH2C2HB3CE3IA6D2FI5AB2E3A3D4G3EF",
        "E3A5B2AFD6AI2EG2IB3E5A2D3B3CHE3I3C5J3CH2B5C2I2F4D3FIB3AB2E3A2D3G7EB3A5BDAFD6AI2E4G3B5A2D3B3CHE3IH2C5J3CH2B5C2I2F4D3FGI3A2BE3ADA3G7E",
        "2B3A3B4AD5AE4C2IBE2JB5AD3B3C2E4G2CH4J4C3B4CE2BF3D4FIBE2A3EADADIB11E3A3B3AFD5AECH2C2GIB2JB5AD3B3C2E3GIECH4J4C3B5CBIF3D4FEBC2AE2BADADIB9E",
        "3BAIE2BF2AD4AFAE5CGIE2JE6A4B2CE5G2C5H3C5B3C3BF3G3FE2CE2IBEAF2DG3EJ2E2C4E2BAI3BF2AD6AE5CGIB2JE6A4B2CE5GEC5H3CI2BIB3C3B7FE2CEI3BDF2DG3EJ2E2C3E",
        "BE6BF2AD5A2E5C2I3EF6A5B2E6G2E3HE8B3C4B3F4E2HE3BD2FDAG2EHE4C2JE8BF2AD5A2E5CGI3BF6A5B2E5GI2E3HE4I4B3CBIBI2AF4E2HC2BID2FDAG2EHE4C2JE",
        "BE5BEF2AD3A2F2EH4CGI2EF7A5B3E9G2BI5B2H3CE2BI2F3E4HE3BD3FAG2E5C4J8BF2AD5A2ECH3CGI2B8A5B3E9G3I5B2H3CE3B2A3E4HC2IBD3FAG2E5C4J"
      ]
    },
    "roca1": {
      "ancho": 61,
      "alto": 63,
      "paleta": ["#18151c", "#3b3a40", "#504a4f", "#2a2730", "#2b2931", "#4e494e", "#73635d", "#0e0b13", "#201f25", "#513439", "#37343b", "#000207", "#000005", "#000000"],
      "filas": [
        "37.LIH21.",
        "35.LB2GBH20.",
        "25.HB2GB2HCJD3G3BAH18.",
        "23.DL4GB2EGF3G5BKHL16.",
        "22.LE3G3FEJG2FG4B5E2H14.",
        "19.2JF3G2C3FIGC2F2BK2D7EH13.",
        "18.LEC3GFCF2CBJF2CF2KE2F2CFA3EDL12.",
        "14.JLHF4GC2F3CKJFDF9CABF2EAI12.",
        "13.LE5GAEK2F2CBJ3CE8CFC2FEH2IA11.",
        "12.H3GCF2CF3C2F13CB2CFKEA2IDH11.",
        "12.L2G2CF2C3F2CFCF10C2FBK2EB4IL11.",
        "12.B2F2G5C2FEC2F4CB10CED5IA10.",
        "11.H3C2FG4CFHCFC2FC2FCIJF4C4FH4IDH10.",
        "11.EFCKC2F3GHA2C2FDE6CDJB2F2CGED3I2DH10.",
        "10.A3FD4CF3AGC2FHF4CF3CJGI2CIED2IHK2IH9.",
        "10.H3CF4CBHAE3G5CG4C2F2GJ4DH5AH9.",
        "9.JA2FE2C2FCB2AKBD3B3G6CG2DG4DH6AH8.",
        "9.HFCKD3CBFHI11B5GDEDGJE3DE2AIDAL8.",
        "9.AJFDBFCF2CHF13B2GE2DEGJ4DE2AK3AD7.",
        "9.I3JCF3CAF5BD2AI6BGDEDEDJD2ED7AH7.",
        "8.D2A2J3CFE5BKBAI2E6BG2EDEIJ4EAI4AH8.",
        "7.I3JH3J2FDF4BDKIEDC6BGE2DEIJ2E2D2AE2AHA8.",
        "6.DF2C2G2A2JC5BA2BDEC8B3DEGJE3D2AE2AJA8.",
        "5.CB2G3C2G4J2BEH3BGC4BFC3B4D2G4DAEAIH2JH7.",
        "4.H3G6CG2AJBDAE5BKI6BA3DEDEJD2EAE2H2JE2DH5.",
        "3.M4G5C2FCJA2EC6BADE5BA2DE2DEJ2E3DHIJE2D2E5.",
        "2.H3GKAK3C2FCFCFB2F6B2DG4BK3DEJE2DJ3D2E2J3DEDH4.",
        ".L3GH2DG3CF3CH2F2CF6BK4BGIE3DH2EDJE2DEDG2E2DEDH4.",
        "H3GFBFG3FKEC2KC2F3CF9BGB5DI3EJ4EMJE3DEIA4.",
        "AG4FCFC2F2HG3C2FG4F7BGKAEF6D5EDHJ3BDAHA4.",
        "HKGC5FAH2G2F2CFG4CF6BC3ADFE4DE2D3EDJ2BH3B2AI3.",
        "H2B3GE3A2GF2C3FCF2C2FC4BGCA2BDFED2EH2D4EH3BD3B2AH3.",
        ".A2BK5AFGF2C4FCKEFCDGB3GA3BKI3DHE3D2E2I6BM3A3.",
        ".L3B4AKFCAFCF2CFHA2C3F3GA4BKEAEDHDIE2DL4BI3BL3A3.",
        ".ABE2B3A2CAD2CFBEACFCF3C2GA5BKB2A2DEA2HI5BADBL4AH2.",
        "2.4BAH2FDABCFCEIH4F3GCAI7B3AIE2AL8B2L4AH2.",
        "2.IBK2BA2FHDFCF2E2D3FC3GFA9B2ALD2AEIHLAH2BKAL4AH2.",
        "2.LBK2BHCFID2FAEDJ4C3GCFA3BAE5BAH3AE4F2AD3ALAEAL2.",
        "3.2B2IBF4CFHEJ2F2C3GC2FA2B2AI2BK2B4ALD5FL4AL4A2.",
        "3.L3I2F2CFCGHJ2C2F3GCFGIA2BHE6B4ALD5FDL8AH.",
        "3.H2ILG4CF2HCFCD3F2CGK3A5BK3B3ALHED3F3D4AD3AL.",
        "4.HLD2G2FC2AGFCFC3F2GE2D2AK5B2D3ALIBEDEFB3DI3AE3AM.",
        "4.HLBHI2CHAHGC3F2C2GIED5A4BE4A2JBH3DE3DJ3A2E3AH",
        "4.LK3BH3AH8GA2D3AID2AB6AJG3BA2E4DJ4A2D2AH",
        "4.A2BA2B2AJAB2HE3GI2D3ADBE2AH4AHIG4BLA4D2E4AE3AH",
        "4.4BIB2AJI5B2H3EDADBK2D4AHJGFJ3BE2A4D2EAJ2AD2AM.",
        "4.A4BKAJG6BKA4E2FD2E3A4J2F2JB5A3D2EJ5AH2.",
        "4.L4BKIJGKB2K3BAD5EDE3AIJE3FBAJ2E2D3AD3EDIAIAH3.",
        "4.HBEA2BIJGA2K4BKD2E2D2E4AJ3AFBI2D4EL2A4EAI3AJ3.",
        "5.2BA2BIDJI2B2IBKBH2EAI2D3AJ3ABK3D2E3DM4AD2AI2AM4.",
        "5.MKF2BADJGIB3I2BK2AIEI7AKBD5EDIAL7AI2JA4.",
        "5.L2B2KAEJGAK3ID2KAID6ALAIKA3E2DI4AM7ADJ5.",
        "5.AIKADIE2JA2K2BIEBH7ALHAB2ADE2D3AIEAM7AH6.",
        "6.H2IADEJ2GK2BIB3K7AHADK2AE3D3ADEAL6AL7.",
        "7.HLAD2J2GI6BD9AKADK2E2D2A2EI6AHL8.",
        "9.2H2.ANIEK4B10AKAKD2EI3AEI3A2LHAJ9.",
        "15.LIE4BL4AEIALAK5EI2AID3AM14.",
        "15.H2A4BM4AD4AI5E3AI3AH15.",
        "16.H2A3KM9A5EI5ALH16.",
        "17.L3AEM7AH3A2ED4ALJ18.",
        "19.L2AL5A2HI4.5H21.",
        "20.H3AHLH34.",
        "21.3DJ36."
      ]
    },
    "roca2": {
      "ancho": 41,
      "alto": 63,
      "paleta": ["#1f1d23", "#4e484d", "#36363c", "#4c474b", "#121117", "#27262d", "#0f0813", "#6a5f5b", "#16141b", "#2b262e", "#242329", "#4b2a34", "#473e42", "#000000"],
      "filas": [
        "18.2G21.",
        "16.JNHK21.",
        "16.MHBKG20.",
        "15.GHDBKG20.",
        "15.MHBD2K20.",
        "15.HIDH2F20.",
        "14.GHKDBFKG19.",
        "14.EH2B2KEA.2G16.",
        "14.BH2DKFGKBCMG15.",
        "13.GHBD2KFGFGJFC15.",
        "13.NHBH2I2KFGKFM3.IG10.",
        "13.H2D3IK2FEKFMI2.DBG9.",
        "12.GHBD4I5FJI.N3B9.",
        "12.AHBC3IEFEFKGEC.CBDIG8.",
        "12.M2DICBGEF2EKEFAGB2DAG8.",
        "11.BHBDEH2BEGAEAJFKFDB2AG8.",
        "11.GH2BADHDG4EKFGMBHA2K8.",
        "11.CDBIH3BD3EIGN2L2MK2J8.",
        "11.H2DIH2BHDGEGHD2GL2MJ2FA7.",
        "10.GH2BKD2BHBALGHD2BGLC3FA7.",
        "10.ID2BKDB2D2ALB2DHKFHCFIFA7.",
        "10.DBMDHBDBDIAL2BH2FKHM2FJG7.",
        "10.H3BHEI2BALEB2H3FGAF2JI7.",
        "9.GDJ3BEFHBALH2DHF2JIAFG2F7.",
        "9.GDCB2DBHBDALH2BDF2JILFGJFG6.",
        "9.GM2BD2BD2BKHBD2B2JFKLFJ2FG6.",
        "9.GI2BFBD3BAGD3B3FJHKF2JG6.",
        "9.GLBDF5BJI3BDI2FJHG3JF6.",
        "8.MD2LMCD3BDJIBEJBIF2JLI3JF6.",
        "7.G2DMACBME3BJIDACDCF3JL2FJF6.",
        "6.I2HD2BACB4D2HB3DAF2JFEF2JFG5.",
        "6.G2BH2DHA2DBDHBH2B2DCJ2F4JGFG5.",
        "6.M3B2HLA3DBHDM3BIMFJ5FEFG5.",
        "6.H3D2BLA3BML2BD2BICMFJ4FEJG5.",
        "6.HBEI2DLA2DMLBDLH2BIJMF2G3FJFE5.",
        "5.GDEAJBDLADBF3B2L2BICIFG6FI5.",
        "5.GDIK2BDLHC2B3D2B2DICI4FJ3FIA4.",
        "5.CB2H2DC2LHA2DBC4DICBM5FJEKFG3.",
        "4.LHDBM2BKJ2D2LFDAD3BFJD4FGJAEFAI3.",
        "4.GMD4BFHD2B2L2I2DBIFCDE2JFGKI2F2I3.",
        "4.ADH4BIHBDMCBAC3DIF2BJG2F3GFGEA3.",
        "4.JMHBDBJGHDBFDBALB2DIDBK2DEIJ2CAGIKG2.",
        "3.GCHFB2DIGDBD3BIJLDBADA4DECI2EGEAG2.",
        "3.NCH2D2BEHD3B3DKL2DAK5D6EAKG2.",
        "3.A2CDBDEIHB3D2BHF2LDJDB2DBKA3EI4A2.",
        "2.JCJIK2DI3H2D3BIFKLB2H2DBH2AG2EIAI2A2.",
        "2.GCIFCDGECA3H2BH2KICK3HDH4A3EAI2AG.",
        "2.KC2F2B2E3CJ3HE2FI2CK3H2A2GAG2EAE2AI.",
        "2.3CJD2EG4CEJBA2FG4CH3AG2AG2EA2EKG.",
        ".G3CBC2E5CKJC3FG4CH4ACAI3EAE2A.",
        ".ECA2CAEI6CHC2F2KACJCJ3AC3AG2EAE2A.",
        ".ACFCFC2E8CIFKEK4C7AG5EKG",
        "HCA2CK2EN8CIK2EA4CAE6A5EAG",
        "G3C2A2E3CE6C3EGA2CJ4A2G2AG5EI",
        "I2CKA3E2CIE3CA2C3EGA2C5AG3AG5EA",
        ".IF2A3E2C2F6C3E2A2C4A2GK3A3EIG.",
        "2.GA3EN2CKH6C3E2K2CJ3AEAC3AG2EG2.",
        "7.G9CF3EAK4C8A2GA3.",
        "7.GA8C4E2ACE2C8AG5.",
        "8.GKAKA4C3EG2AKIKC8AI5.",
        "10.GI2K2CA2EGI2AK2AC4AEGL7.",
        "13.2GAKEL3.K3AC2AGJ10.",
        "24.JLJB13."
      ]
    },
    "roca3": {
      "ancho": 109,
      "alto": 48,
      "paleta": ["#4c464a", "#323136", "#221f25", "#121117", "#6c635e", "#4e484c", "#4b474b", "#100814", "#413e43", "#26242a", "#17141b", "#493137", "#4e454a", "#000000"],
      "filas": [
        "36.KCI3EH66.",
        "31.LM2H5EF5A4H.9H2L47.",
        "28.M2C6EMAMC2F3AI2BM2G3AF4G2FGAK2DHE40.",
        "25.2H4EF2AIAGF5AGBJI5A10GA2F2A3GCH37.",
        "25.4E3AFGKJEA2F5AG2AFADC2JB7GBJ2AG2ID2C37.",
        "24.HI2E2AF2A2FE2A2F6A3GAGJBEF5G3A3GKJ4CH36.",
        "24.N3IE2F5AFG3AGBF2A3GAM6AE7G3JD2C2H2.2HK31.",
        "23.L6I2E4AJ3K2E5A4F4A2G2A5GMACD3L2H2A2G4B2HK25.",
        "23.H2L3IB2IEF2KDKEAG4AFG12A3G2E2CLC2DA2MGAFAGBGA4BK3H20.",
        "23.HJ2L2IJ3I3KB2EAG3AFJG2F9AFEJ2CDCBFMA2GID2E4AGIBI5BFGJH17.",
        "19.MNIE2FJDL2J3I3K3I2E6AFAF3AF3EG3DBF2AG5AKJCJF4AGI5BI4AGJNH13.",
        "15.M2K2EMF4AG2B2L2I2KLB3I2BE2FA4F2ECDKDJBAM10AG2EIEA2FAI6BC2F6AJKC11.",
        "12.MNI2EM4AF3AF2AB3LKLELB2I3BIB3E2D4KD2A2F3A4G3AG2AG3AI5B2G2FGA2MFAI4DC11.",
        "12.IE2AMGI2KCG2F7AM2B2JL2CL5BJ5KDI2EF8A3F3AM5F2E4FA3EFC8DC11.",
        "12.IEF2ADC3IE5AICF3A2FA2JB2LC3BC5KL3I3E2AF6A2GA4EJ7CK4CJ4DNH2JH11.",
        "11.LIB2FAC2I2E5AFJI2AG3A2F2GAIB3LK2D2LEK3IB3I10EG4CJ8CJ4C2K2HJBFB2H10.",
        "11.HIBEMAG3AG2FAG6AMG6ABL2AG3AFAMEK3IJ7I10C2BC6H3LB6J2GB3C10.",
        "11.HI2B8EFC2E6G7ELBGBK5AM2A2DBJB5IB8C3H3L6J4BF2AI3E4CN9.",
        "11.H4I2C4J6C5KC8LAM4AGF3AGBL4JN2IJC5HJ2L4B4GA2G4A2G4FI5CH8.",
        "10.KHBDBIJLK6HC3L6E4B2E2LJF6GI2J3LG3AFBJ8BAG6A2FA2GFMGKAFAGF2CN2CJC8.",
        "7.L2BJ3BIBD2EM2AM2AM2F3AF6AGAJ2E11L2ELCAFG2A2F4A3FAIA3F3AFB2K2FEAFAE2D2CHJCDCH7.",
        "7.HEBC4BK2I2AG6A2F4A2FG5AGIC2AMAMAMA4M2EC3EF3A2F3AFAFAMGKG2AMCBJ3AFAE2CD5CDJC7.",
        "6.HGE2BH3BL2BIEG6AKA2F2AF4AMFAIJAF2A3F6AG2MEK2CF6EF3AF10AF2AFE4CD2CNCK2CH6.",
        "5.LBAF2BD2IJLBIBIEA3F2AJ3AGF3A2FD2KGF2A3KAF4AF2AGFGMEL2K2C2J3CJ3E3AF2AG3A3E5CD3CH3C2DBH3.",
        "5.J2AFE2BHB2L4B2EF4AG2AGIGBDHK2EG3CG7AFDJ4A2GM2G2AGF2JC3J5CJCF3EF5CHB2CD4CKCKD2BJH2.",
        "4.NG3AE2B2C5BC2B2EF3A2K4DEF7A2F6ADJBF6AM3AMF2GM8L3K3CD5CKJCKDH2N2CHD3B2CH.",
        "4.HAJF2A3C6BC5BC3D3K2E2F4A2FE3AF3AF7AI2A2I11A2FA2M2FEL6CKJDKN2AMIH2C2DBJCKDJ",
        "3.MGFCAB2CN2ED10B7DH5E2FAEAMAG2E3AMF3AKJ2FD2KEAF3A2D3C2EA4EDLJ6C2KN4A3CJC2D2C2DN",
        "3.CBK2ICK2G2EJ2BIJ6B4DJ2BH4BJC3E3FG3A2FA2ICGA3GJB2E2A2FAFAG4B6CKLHD4C2KH2AI5C2N6D",
        "2.NID2AKJ3A2EC3BJBIDKBI3DK3BHI4BK3BIB2EAFAGKDE2A2F2GA2G2FG2AF2E2C2D2B6CHCLCDH2ND2HFG5CDC7D",
        ".HIECICDKF2AH2CHIC3BKJ2B2DJ11BI6BIB2K15E7C2DJB6CHCJL2C3J2CK5CDB3DH2DHC",
        "HI3B2CDNAMK4CBC5BIJDC3BDCD3BIDI4B2I2BDKI5B2I3DKD4CB2CK3CDBJ5CNCJ2L2HD2H2NK3CDBJC4DNHK.",
        "H4B2CKJ2A5CN6BJ2D2BGBDJH5BE4BK3B2D3IBDH2B5DK3CK5C2DCLJCHNDC3L4B2A2FDN3DB2C5DH2.",
        "NI2B2CDH3GCN2CDKDBND2BKD3BDH2BJ10BCJBIDK3B2KD3B5D6CK3HD4L3C3L2BA3FEI7D2C5DH2.",
        ".H4CN3AGCH2CD2H2AICJ2D4BJDKCJH8BC3BDK3BDKJI2B5DK4CJH2CB2KC6LC2L2MAFE5DN4DC4DH3.",
        "2.2HCDBFAJ5CHG3FGDCH7CKF2JBH6BC3BDK3BD6B6DCK2C2K5L5BFA2ML2EH7DN7DL4.",
        "5.E2A2BCH3KNM2AFIJHGIFG2J3AHJ3BH2BDC5BD3BI2EF4B4DN2CJC2L6B7A2ECHB8DH5DK6.",
        "6.HBJ2CDNHC3FADKDBC2E4AG2JBHJ6BHD2JDKI8B6D2NJ5B2G2AGF2AF2E5CNB4DB3D2NHJ8.",
        "7.4HC.NEA2FDKDK2BCBE3F5AF2HI2GA5B2DA3IHD2KC2B4D2KBK4F3AF3EHD6CNJ4DB3DH11.",
        "13.B2E2BD2K5BJB2EG2FG2MF4A4FGDHFAF3E7BC3D3BKCE3FEFDKDKHD6CNC2DJ5D11.",
        "13.I2BIK2DHJ2IC6BCJ2EG5A2E2C2DH11B4C2D7B2DKD4CB6CNHIN7D11.",
        "14.3JCM4.H5BI2BC2B3CJK5C2D3BDK3BD2B5C2DBC5BDK2CD7CDF3AIH4DJCL11.",
        "26.2H3BCJ6B6C2D2BDCI3BDJBJH3C2DBC5BD4C2H4CNJCEI3C2DH15.",
        "29.CN2J4BID5C2DK2BK2I3BDCGCJHDH2D4BD2BI2CN3AG3CH2B6CL16.",
        "31.HNBI3B2J4C2H8B3DH2CJKD3H2BD2BIBDH2E2A2JN2HB4CKH18.",
        "33.CH2BH3CKJ3.I4B3C3DJ2C2DH3.H2BI3BD2B2E3CH2.4KJ20.",
        "47.8H2.KJ2DL12.H2BCJCH28.",
        "75.4HJ29."
      ]
    },
    "suelo": {
      "ancho": 760,
      "alto": 480,
      "paleta": ["#18171c", "#373b3c", "#383c3e", "#2b2f30", "#18161b", "#0e0e12", "#000003", "#232227", "#232228", "#100c0e", "#970e07", "#110001", "#242529", "#56585a", "#1e1f23", "#3c2427", "#232327", "#18181b", "#232026", "#ece6d8", "#232225"],
      "filas": [
        "Q.Q.Q.Q.I.J.K.K.K.K.K.K.J.Q.Q.Q.Q.Q.QHQ.Q.Q.J.K.K.J.J.Q.2QI.H.H.J.K.K.P.I3.Q19.Q.Q.Q3.Q19.J.H.H.Q.Q.Q.Q3.H51.H.Q.Q.Q.Q.Q.Q.Q.I.J.K3.K47.J3.K.P.I3.Q15.Q.Q.Q.Q.Q27.H3.Q.Q.Q.Q.H.I.J3.K.J.J.Q.Q.I.I.I.J35.Q3.Q63.K3.I55.H3.Q3.Q31.K.P.Q3.Q31.I3.K.K.K.K.K.K.J3.Q3.Q3.Q.Q.Q119.",
        ".Q15.K.K.K.K.J.U.Q.Q.Q.Q.Q.Q.Q11.J.J.I.Q.H.J.J.K.J59.Q3.Q63.H.Q.Q.Q.Q131.Q3.I11.J3.Q255.K.K.K.K.K138.",
        "Q.Q.Q.Q.I.J.K.K.K.K.K.3K.QIQ.3Q.3Q.Q.H.Q.Q.P.K.K.K.K.J.U2S.Q2J.K.J.P.I.Q19.Q3.Q.Q.Q23.U.I.I.H.H.Q.Q55.Q.Q.Q.Q.Q.Q.Q.I.J3.K51.K3.P.I.Q15.I3.Q3.Q31.I.H.H.Q.Q.H.I.Q.P.K.K.K.K.J.H.I.H39.Q63.K3.P55.U3.I3.H31.K3.P3.I35.J.K.K.K.K.K.K.K.Q3.Q3.Q.Q.Q121.",
        ".Q.Q3.I7.J.J.J.J.K.P.I.Q.I.I.I.Q.Q.Q.Q3.K3.P.K.K.J.J.U.J.J.K63.I3.I63.Q.Q.Q.Q.I127.I3.Q3.I3.K3.P.K.K3.J255.J3.J3.K136.",
        "3Q.I.H.J.K.K.J.6P2J2KJIH2Q5I7Q.S.K.K.J.J4K3P6JK.J.H.I.I.Q15.Q.Q.H.I.I.I.I3.J15.K.J.I.I.I.I.Q.Q.Q51.Q.Q.Q.Q.3Q.2IH.J.K.K.J.P3.P43.J.K.J.H.I.I.Q3.Q3.Q3.J.P.Q.Q.H.I.I27.I.I.I.I.Q.Q.Q.I.S.K.K.J.J.K.K.P.J.J.J35.Q3.I3.J55.J.K.J.H.I3.Q31.J3.K7.P3.K3.I.I.I.I.Q27.J.K.J.H.I.I.Q31.J.K.K.J.P.P.P.J.K.J.H.Q.I.I.Q.Q.Q119.",
        ".Q.I.I.H.J.K.J.P.P.P.P.J3KJS2Q5I2Q.Q.Q.Q.K.K.J.I.J.7K2P2K.K.P.I.I23.I31.I.I.I.I.Q59.Q.Q.Q.I.I.H.J3.J55.P3.I59.I.I.Q.Q.I.I.K.K.J.H.J.K.K.K.K207.P43.J3.P.P.P.J.K3.Q3.I3.Q122.",
        "I.3I.I.J.K.J.2PS3HS2PJ3K2J2Q3I7Q.ISJ.2KJ.3IQ2J7KP4KJ.H.I.I3.Q11.J3.I.I.I.I.I.H.S15.P.K.K.J.U.I.I.Q.Q.Q.I51.H.Q.Q.I.5I2J.K.J.P3.H47.K.J.H.I.I.I.Q.Q.Q.Q.J.K.J.Q.I.I.I.I.I27.U.I.I.Q.Q.Q.I.J.2KJ.3I.2JK.K.K.K3.K31.Q3.I3.I59.K.J.H.I.I35.K7.I3.P3.K.J.U.I.I3.Q27.K.J.H.I.I35.K.J.P.S.H.S.P.K.K.J.Q.I.Q.Q.Q.Q.I117.",
        ".I.I.I.J.K.P.P.S.3H.I2PJ3KJ2I3H6Q.Q.J.K.K.U.I.HI3J10K.P.I23.I3.I27.K.I.I.I.Q59.Q.Q.Q.I.I.I.J.K.P59.I3.I15.Q3.I39.Q.Q.Q.I.J.K.K.U.I.U.J.J.K211.I43.S.H.H.I.P.K.K.I.H.H.Q124.",
        "3I2HS2J2K2J2PQ4H4I2PJ3KJ11QIHJ3KJHQ6IQ3JP6KJH2I.I.I.I.Q.Q3.H3.K.J.H.I.I.I.I.I.H.J.K.J.P3.I.I.I.U.P.K.KJQ.3I.Q.Q.Q.H.K3.I3.I7.P3.K23.K.J.H.Q.Q.Q.3I2HS2J2KJ.P.Q.H.H.I.I.P35.P.K.K.K.H.I.I.I.I.Q.Q.Q.H.J.K.J.H.I.I.I.I.I.H19.P3.K.Q.I.I.6QHJ3KJ6IHIU2J.P.K.K.K.I27.Q3.I.I.H.J.K3.P23.Q3.Q3.K15.P3.K.K.H.I.I.I.I3.Q23.H.J.K.J.P3.I.I.I.U.P.K.K.Q.I.I.Q.Q.Q3.K11.U3.P.K.K.K.I.I.I.I.I3.I27.K.J.P.Q.3H4I2PJK.KJQ.Q.Q.Q.Q.Q.H.K115.",
        ".H.HUJ.2KJ.2PH.9IQJ3KJU5QIQ3IQ2J2K.JIH9IQ3J4KJ2I.I.I.I.I15.H.I.H.H.H3.J15.I3.J.K.J.I.I.I.Q55.Q.H.I.I.H.HUJ.2KJ.P.H55.I.I.I.I.I.I.I.I.J.K.J.S.H.I.H3.H27.J.I.I.I.Q.Q.Q.J2K.JIH.I2Q.Q.H.U.J107.I3.I51.J3.J.I.I3.Q27.K3.I.I.I39.H.I.I.3I.IQJ.K.J.Q.Q.Q.Q122.",
        "S.U3J2K2J2PH13IJ2KJI5Q4IHUJ3KPUIH9I3Q2J3KJQ4I.I.I.I.I.I.H.J.K.J.Q.Q.H.I.H.S.J.K.J.P.S.I.I.I.I.I.I.J2K.H6I.Q.H.J.K.P3.H3.Q3.Q3.J27.J.Q.I.I.2I2SU3J2K2J2PH.I.I.I.I.I39.J.K.K.Q.I.I.I.I.I.I.I.H.J.K.J.Q.Q.H.I.H.S3.K15.I3.J.K.H.I.3I3QHUJ3KPS2I2H4QH.2QI.J.K.K3.I27.I.S.U.J.K3.P27.I3.J3.P11.I3.J.K.K.Q.I.I.I.I.I27.K.J.P.S.I.I.I.I.I.I.J.K.H.I.I.I.Q.H.J11.Q3.Q3.J.K.K.I.I.I.I.I.I27.K3.P.H.12IJ2KJI2Q.2QI.I.H.J117.",
        ".U.J.2K2J2P14ISJP2KJ5Q5I2J3KJHQH9I3QSJ3KJ.I.I.I.I.I.I11.J.J.U.S.S.U.J.K.J11.I.I.I.S.P.K.Q.Q.I.I.Q55.H.S.H.U.J.2KJ.P.I.I.I3.I47.J.I.I.I.I.I.I.I.I.J.K.K.J.J.U.S.S31.Q.Q.I.I2Q.2J3KJ3I2Q.3Q.Q.I.I.J103.J3.I43.I3.I3.I.S.P.K.Q.Q.I31.J3.I3.I35.I.I.I.I.I.3I.S.P.K.Q.Q.Q.I.I120.",
        "4J3KJ2PS9I2H3QIQJ3KJ4Q5IJP3KJ2QI3H5I5QHJ2KJQ6I.3I.I.H.J.J.K.K.3J.3J.3J.P2K.P.H.I.I.I.Q.3Q.QIHJ2KPJQH5Q.Q.P.K.J.Q.Q.Q.H.Q.H.H.I.J.K.Q3.I3.I3.I3.J.J.K.K.J.J.8J3KJ2PS4I.I.I.H.Q.Q3.K31.Q.Q.J.K.Q6I.3I.I2HI3J5K3J.3J.J.J.P.K.P.H.I3.I.Q.Q.Q.Q.H.K.P.QH7QJP3KJ6Q3H2Q4HI.J.K.Q.I.I3.I11.K3.J.J.J.J.J.J.K.K.P.S.I3.I11.K3.Q.Q.I.I.I.P.K.J.Q3.H.I.I.Q.Q.Q.J.K.Q.I.I.I.I.I.I3.J11.J3.J.J.P.K.P.H.I.I.I.Q.Q.Q.QIH.2KP.QHQ.Q.Q.Q.P.K.J.Q.Q.Q3.Q.H.H.I.J.K.Q.I.I.I.I.I.I3.J19.K.K.P.S.8I2H3QIQJ3KJ4Q3I.I.P.K115.",
        ".J.3K2J2IH4I5QH4Q2IJ3KJQ6ISQJ3K2J6Q3I7QHJ2KJSH4I.I.I.H.H.S.J.K.K.K.K.J.J.J.J.K.K.S.Q.I.I.I.Q.Q.Q.Q.I.J2K.J2Q.3Q.H.J.K.J3.Q3.Q7.I27.K.K.K.J.J.4J3K2J2IHI.I.Q.Q3.Q43.K.J.H.I.I.I.I.H.H.S.J.3K.K.K.J.J.J.J.K.K19.I.J.K.J.Q.3QIHQJ3K2J11Q.I.I.Q.K31.J3.J.K.K35.J3.J15.Q.H.K.J.H.I.I3.I27.K3.Q.I.I.I.Q.Q.Q.Q.I.J.K.J.Q.Q.Q.H.J15.Q3.I.Q.K.J.H.I.I.I.I31.I.I.I.5QH4Q2IJ3KJQ3I.I.S.J118.",
        "K.3K2J2Q4I13Q4GKJQ6IHJ3KJIU17Q2JK2JI2H5I.3H.H.J.P.K.3K.11K2J2Q.I.I.Q.Q.3Q.3Q2HJP2KJ4Q2HIHJ.K.J.Q.Q.Q.Q.Q.Q.Q.I.I.J.K3.H3.I3.I3.Q.J.P.K.K.K.11K2J2Q4I4Q.Q.Q.Q3.I35.Q.J.K.JI2H6I3HSH3JP10K.3K.K.K.J.Q.I.I.Q.Q.Q.Q.Q.Q.H.P.KJ4Q2HIHJ3KJI7QH5Q4IUJ.K.J.H3.I3.I7.P3.K3.K.K.K.K.K.K.J.Q.I.I.Q3.Q7.I3.K3.I.I.I.J.K.J.U.Q.Q.Q.Q.Q.Q.Q.Q.J.K.J.H.I.I.I.H.H.H3.P3.K3.K3.K3.K.K.J.Q.I.I.Q.Q.Q.Q.3Q.HJP2KJQ.2QH.I.J.K.J.Q.Q.Q.Q.Q.Q.Q.I.I.J.K.J.H2I.I.I.I.I.Q3.P15.K3.J.Q.I.I.12QIJ3KJQ4I.I.J.K.J.U113.",
        ".K.K.JHI2Q3I4Q2H5Q2G2ML8GQIHJ3KJIQH14QIQ2J2K2J2H.I.I.I.H.H.J.P.K.K.K.K.K.3K.3K.J.I.Q.I.H.Q.Q.Q.Q.Q.2QJ.2KJ4Q.H.Q.K.K.I.H3.Q3.Q3.I3.U23.K.K.K.K.K.7K2JHI2Q2I.Q.Q.H.Q47.K.J2H.3I.I2H.H2J.P2K.3K.K.K.K.K.K.K3.I3.I3.Q3.Q3.Q.Q.J.K.J.3QUHIQJ3KJ2IH10QHI.I.U.J.K27.K3.K.K.K.J.I31.H3.K3.H3.Q7.Q.Q.Q.J.K.J.H.I.I3.H23.K3.I.Q.I.H.Q.Q.Q.Q.Q.Q.J.K.J.Q.Q.H.Q.K.K3.H3.Q3.Q3.I.I.U.J.K.J.I.I.I31.I.Q.I.Q.Q.2H8Q2J2KJ2Q2I.Q.H.K.K116.",
        "4KJQ2HQ3I7Q3IQGN2M2LGN3M3L3G3KJQ2IH14Q2H2J3K3JHUQ3HI2H3J4K7P9KJ2H5IQH14QJ2K2JS6J3K.QIH.Q.Q.Q.Q.I.I.I.H.J.K.K.J.U.I.I.H.U.J.K.K.7P9KJQ2HQ3I7Q.I.Q.Q.Q.J31.Q.H.J.K.K3JHUQ3HI2H3J4K7P8K.J.H.I.I.Q.Q.Q.Q.Q.Q.4QJ2K2JS6J3KJQIH9Q5I3H2JK.K.J.U.I.I.H.U.J.K.K.P.P.P.P.K.K.3K.JQH.Q.I.Q.Q.Q.Q.I.Q.Q.Q.J.K.J.U.J.J.K.K.Q.I.Q.Q.Q.Q.Q.Q.2QH.2J3K3JHUQ.H.I.H.J.K.K.P.P.P.P.K.K.K.K.J.H.3I.QHQ.12QJ2K2JS6J3K.Q.H.Q.Q.Q.Q.I.I.I2H.2J3K3JUQI.I.H.U.J.K.K.P3.P3.K.K.K.K.J.H.Q3I7Q3I6QJ2K2J2U4J.3K.Q.I.Q3.Q59.Q47.",
        ".K.K.QH2Q3I2H3QHQ4GN2M3LG3M3L3GN2GKJ2IQIHI6Q2H3QHU2JP4K5J2HS.S2J.P2K.3J.7JP5KJQ4I.I.Q.3Q.QHQH5QJ2KP4J2KP3K.J.I.H.Q.H.I.I.I.I.S.J.P3.K3.J3.S3.J3.K.J.J.J.J.4J5KJQH2Q3I2H3QH.I.I43.P.K.K5J2HSIS3JP3K11J.3K.K.Q.I.I.I.Q.Q.Q.Q.Q.Q.Q.QJK.P4J2KP4KJQ2IH3Q2H8IS.J.P.K.K3.J3.S11.J3.J.J.J.K.K.K.Q.Q.I.I.H3.H11.P3.J.J.K.K.K.J.I.I.I.Q.Q.Q.H.Q.H.J.P.3K.J.J.H.S.S.J3.K3.J7.J3.K.K.Q.I.I.I.Q.Q.Q.QHQ.5QJ2KP4J2K.K.K.J.I.H.Q.H.I.I.I.I.S.J.P.3K.3J.H.S3.J23.Q.Q.I.I2H3QHQ3IH2Q2IQJPKP4J2K.K.K.J.I114.",
        "J.3KJHQH3I7GLG2N2M4LG2M3L2GN2G2M2GJQHIH11GQS2J9K9J4K3J9P3J4KJ6I2H5Q3IH2QIQ2J13KP2JQI2H.3I.3I.3I.J.K.K.K.K.K.J.J.J.J.K.K.J.J.8P3J4KJHQH3I2H3QHQ2I.I.I.Q35.J.K.7K9J4K3J9P3J4K.3I.2IH.Q.Q.Q2I.H2QIQ2J13KP2JQI3H11IQ2J5K.K.K.J.J.J.J.K.K.J.J.P.P.P.P.3J4KJHQH.I.H.Q.Q.Q.I.I.I.Q.J.K.K.K.K.K.K.P2J.H.H.Q.Q.Q.Q.3QS2J9K4J.J.J.K.K.J.J.P.P.P.P.J.J.K.K.3I.2I2H5Q3IH2QIQ2J13KP2J.I2H.I.I.3I.3I.2J9K4J.J.J.K.K.J.J.P3.P3.J.J.K.K.HQH.2I2H3QHQ6I2Q2JP11K.P.J.H.H.Q109.",
        ".J.K.2J5IGM6LGN2M5LGM3LG4NMG3L5G3M2L2G3ML3GP11K6J4K2J6PQH4P3J3K2J5I.11IQH2JP14KJ.J.I.I.I.I.I.S.J.J.P.K.K3.K.K.J3.J3.K.J.P.P.P.QS4P3J3K2J9I.Q.I.I.I39.P.K.K.6K6J4K2J6PQH4PJ.J2K.J.I.I.I.I.I.I.I.I.I.H2JP14K2J4G8ISQ4JP.K.K.K.K.K.J3.J3.K3.P.P.P.Q.P.P.J.J2K.J.I.I.I.I.I.Q.I3.I3.J.P.K.K.K.K.K.K.J.J.I.I.I.I.Q.U.J.J.P.3K.3K.K.J.J.J.K.K.J.P3.P3.P.P.J.J.K.J.I.I.I.3I.7IQH2JP7K.3K.K.J.J.I.I.I.I.I.S.J.J.P.3K.3K.K.J.J.J.K.K15.J3.K.J.I.I.I.3I3Q7I2J2P8K.K.K.J116.",
        "P2J3K2JU3I10GM6L6G3N3M2G2L2GN3M2LGN3G4L3G5J14KJ4PS4H3IS3P2J3K2JU14I2Q2J3P12J2P3JH5IHS2U4JPK.3J.J.K.3K.K.K.K.K.J4P2S4I3H3P2J3K2JU7IQ2H4I.Q.J.K27.U3.J.K.6J14KJ4PS4H3IS3P2J3K2JU14I2Q2J3P12JP3G3M2G2IHS2U4JP2K6JK.3K.K.K.K.K.J.P.P2S.3I3H3P2J3K2JU6I.Q2H.I.I.Q.J.KPJ.10JKP3JH7ISU4JP2K6J13K.J2P.P.H.H.I.ISP.P2J.2K2JU14I2Q2J3P12J2P3JH5IHS2U4JP2K6J9K.3K.J.P.P.S.I.I.H.P.P.J.2K2JU7IQ2H5IQ2J2KP12JK.J.J.I.I.I3.U47.K3.U3.I47.",
        ".P.4K2JU2I3G5N6G3LG4M2GN3M2L2GLGN3M3LG3NM5G2N2G3P3J10KJ3PHS8IHS3PJ4K2JH6IH3I3HQ2JPK5J8P2J2P3JQ5I.3J.3K.J.P.P.P.J.K.K.K.K.K.J.P.I2S.7IS3PJ4K2GU6I2H.I.H.Q.J37.J.P.3P3J10KJ3PHS8IHS3PJ4K2JH.3I.IHI.I3HQ2JPK5J8P5G3M2LG2I5J4KJ6P.J.K.K.K.K.K.J.P.I.S.I.I.3I.3PJ4K2JU.I.I.I.H.I.H.Q.J.K.J.J.P.P.P.2PJ.KPJ.J.I.I.H.4J4KJ6P3JK.3K.K.K.J.P.H.I.I.I.I.H.P.P.K.K.2JH6IH3I3HQ2JPK5J8P2J2P3JQI.3I.4J4KJ6P3J5K.K.K.J.P.I.S3.I3.I.P.P.K.K.2JU6I3HI2HIQ2JPK5J8PJ.K.J.J.I110.",
        "S.PJ3KPJSH2I2G4NMG5N3G6MG3M4L10G3N2M2L2G3N2M2G3P2J8KJ3PHIH12IQPJ3KPJS2HUHSH3IHIHS3JKP3J4PHSH3IHUJ2K3JS3IS3J5KJ6P.2P2J3K.3K.2J2PH2S2HIH7I2SPJ3K2GSH3IH6I.S.J.K31.K3.J.P.6P2J8KJ3PHIH12IQPJ3KPJS2HUHSH3IHIHS3JKP3J4PHSHI4G2N2GM4LGS3J5KJ9P2J3K.3K.2JP.H2S.HIH7I2SPJ3KPJSH3IH6I.S2J.KPJ.J4PS2HS2HQSJ2K3J5I3J5KJ9P2J8KJ3PHIH.3I.7IQPJ3KPJS2HUHSH3IHIHS3JKP3J4PHSH3IHUJ2K3JS3IS3J5KJ9P2J7K.2JP.H.S.H.H.I.I.I.S.PJ3KPJSH3IH6IHS2J4G2J4PS2HS2HQSJK.J.J.I.I.J51.K3.H49.",
        ".H.P.3KJ2Q2IG4N2MG5N2MG7MGM6LG7NG2N2M4LG2N3M2L3G2PJ6KPJ2P2SH9IH4IQPJ3KJQ2H3SHI2HQU3JPKP3J2PQ8IH2IJ2K8JP4K.J2P.S.H.S.P.P.K.K.K.P.P.S2H.2H10I2HPJKGNG2Q5I.I.Q.J.J39.P.S.S.S4PJ6KPJ2P2SH9IH4IQPJ3KJQ2H3SHI2HQU3JPKP3J2PQ5IG2LG4NMG2L2GM2GP4K2J2PHS2H.S2P.PJK.K.K.P.P.S.H.H.I.8I2HPJ3KJ2QI.I.I.I.Q.J.J.K.J.J.P.H2I.3H.Q2IJ2KJ.6JP4K2J2P6S4PJ5K.PJP.S.H.I.I.I.I.H2I.IQPJ3KJQ2H3SHI2HQU3JPKP3J2PQ8IH2IJ2K8JP4K2J2PHS3HS4PJ5K.P.P.S.H.H.I.I.I.I.I.H.P.K.K.2Q8IQU2J2G3M2G2PQH3I4HQ2I.K.J3.J108.",
        "2IQH2J2K3JHIHG2N3MG3NG2MLG4M5G6LG6N2MG2M5LGN3M3LG2M3GJ5KPJP2S2H15IU2J2K3JS2H2SHQ5JPKP4J2PQ10I2QJ2K6J4KJ4PQ2S4IH2SQPJ5KPJPI6H11IQH2JGMG2JHIH4I5J.K.J.J3.Q23.K3.P.P.HUH2SH2SUQPJ5KPJP6G13IU2J2K3JS2H2SHQ5JPKP4J2PQ5G2LG4N2ML2G5MG2KJ4PQ2S4IH2SQPJ5KPJPI6H11IQH2J2K3JHIH4I5JPKP4J2P2Q3I4H3IQJ2K6J4KJ4PSHUH2SH2SUQPJ5KPJP2S2H15IU2J2K3JS2H2SHQ5JPKP4J2PQ10I2QJ2K6J4KJ4PQ2S4IH2SQPJ5KPJPI6H11IQH2J2K3JHIH4I2J3G4ML2G2P2Q3I4H3IQJ2K3J.J.K.K3.P39.I3.J.K.J.J.H3.H43.",
        ".I.IQ2J2K5JGN3MLGN2GA3GL4G2E3A2G2L2G6N3MGM6L2G2M3LG3M3L3G3K2JI2HIH9IH2IHI2HG2J2K13JPK12G2IH2IH3IPJ3KP5K2JQ3PS4I6H2Q2J4K2JSUH2IH8IHQH4I2G2MG9J.J.J.P.J35.P.I.I.3H5I2J4K2JG5ML5G2IH2IHI3H2J2K13JPKP5J2PQ2G4LG4N2M2LG7M2GQ3PS4I6H2Q2J4K2JSUH.IH8IHQH4IQ2J2K13J3PJ.3J2PQ8IH3IPJ2KP6K2JS3PH4I3H5I2J4K2JI2HIH2I.6IH2IHI3H2J2K13JPKP2G3J2P2Q4IH2IH3IPJ3KP5K2JQ3PS4I6H2Q2J4K2JSUH.IHI.I.I.I.H.H2I.IQ2J2K10JGLG4M2LGM2GQ8IH3IP.K.P.K.K106.",
        "I.IHSUJ2K5JG3M2L2G6AGFE2A2E5A2GA4G2N3M2LG6L4G2LG3M4LG2N2GK2JQ3I17GL2G2K9JP2K3G3N2M2LGM3L2G7IPJ8KJ2P4SH9I4H2J3K2JH13IHQ5GN3MG9JP2K.K.J.P.J.J27.S.S.H.I.9IQ2JK5G4M5LGM3G6IQSJ2K9JP5K2J2P3J2GLG4LG3N2M3LG7M2L3GSH9I4H2J3K2JH13IH2Q3IHSUJ2K9JP5K2J2P3JPQ12IPJ8KJ2PSU2SH12IQ2J3K2JQ20IQSJ2K9JP2K4G2M2G2JP2Q11IPJ8KJ2P4SH9I4H2J3K2JH13IH2Q3IHSUJ2K8J2G2LG3M3LG3LG12IPJ2K.K.K.K.P.S3.H35.I3.I.Q.J.K.J3.J45.",
        ".I.H.SJ2KP3JG3M3L2G4A2EFAE14A2F5G2L7G5NG3M4L2GN3M8G3NGM6LGN5GL14G2LG2N2M3L2G5L2G4IQPJ7KJ2PQH3SH9I3HUS2J3KJU13I2G3LGN3M2LG5JP2K.K.K.J39.I.I.I.6IHU2J5G3M6L2G3L4GIHISJ3K5JP7KJ4PJ2G3L2G2L3GN2M4LG6M3LG2NGH9I3HUS2J3KJU13IH2QH2I2HSJ2KP5JP7KJ4P3JPQ12IPJ7KJ2PQ2S3H12IHU2J3KJQ19IHISJ3K5JP3K2GLGN3M2L7G8IQPJ7KJ2PQH3SH9I3HUS2J3KJU8I.3I.H2QH2I2HSJ2KP5J2G4LG2M3L2G4LG11IPJK.K.K.K.P51.K52.",
        "5HSQJ5KG2M5G6A3EAR13AFE5A2GAR2A2E2G5NGML7G2M6LG6N2G2L4G6N2GN3M4L3G4LGN2M5LG3L2GN3G2IUQJP5KJPUH18I2H3J2KJ9I11G3M3LG12KJ.P.S.P.J.P23.H.H.H.H.I.11I2JG2M2L11G3L6GHIQJ4KP9KJ2P2S2G5L15G5M3LG4NG12I2H3J2KJ17I5HSQJ14KJ2P3SP3JPIH10ISJP5KJPQ7H14I3J2KJ17I5HIQJ3K8G3LG3M3L3G2M6G4IUQJP5KJPUH6I6G6I2H3J2KJ17I5HSQJ6K16G2L2GH10ISJP3K.KJP.H.H.H.H.I.I.I3.I7.K3.I3.I3.I3.I.I.H.H.H.Q.K.K.P.K.K43.",
        ".H.2H2IJ5K3G2N2M2G9AR7A3E11A3E3AE2AG3N2M3G4MLGM6LG6N2ML2G3NG5N2ML9G3N6G6L4G4NGN7G3K2JUQ19I2HQ2J2KJ8IG2L2G3N3MG2M3L3G7K.K2J.P.I35.I3.I.I.3Q5IQJGM3L3G7ML3GM2G3NGHIJ11K8G2L2G2LG3N3G3N2MGC7G2LG4N2M2G10I2HQ2J2KJ17I5H2IJ12K2J2PU2ISPS2JPS2H9ISJP4K2J2Q3H7I5GQ5IQ2J2KJ17I3HUQHIJK2G5NM7GM2L2G3N3G2N2ML13GJUQ4I3GLG4N3G3I2HQ2J2KJ17I5H2IJ5KG2N2M2L2G7N3G2MGH9ISJP2K.K.J.Q.H3.I39.H3.H.J.K3.K46.",
        "H.HI4JKP3KG3N3M2G9AFAE5AEFAE2AE7A2E2FR2E3AGN2MLG5M3L8G5N2M2LG4N2G3N2M2LG6MLG3N2MG4N6G7NMG2N3M2L3GJ2SH19I3H2J2KJ5I4GL2G3N3M2LGL3G2MG6K3J2PHIS.I.Q.J27.I.I.I.I.3I2QH5IQJG4LG8M2LG4MG4N18GM6L3G5NG2N4GB2C3G3N3G3N2M2L3G8I3H2J2KJ17IHSHI4JKP7K3J2PHIS2I2QP3JP2H9IS2J4KJQIH10G2MLGN2G4IQ2J2KJQ16I3UI2J3G6N2MG3N2M2GLG4NMG3N2M2LG2N2M4LG3N7G2M2LG4N2M4G3H2J2KJ17IHSHI4JKPK2G2N2M4LG6N2MG4M2G8IS2J4KJ.IHI.I.I.I.I.I3.Q3.I3.J3.J3.I3.I3.I.I.I.U.U.J.J.K.K.K.K3.J41.",
        ".J.J.2KP3J2KG2N3M2LNGE4A2E3FE4AR2F2A3E4A5E2FR3E2AG2M2LG4M3LG4N3MG4N2M3LG4NMG2N2M3LG5M2LG2N2MLG4N2ML3G6N2MGN3M3LG2N7G16I3H2J2K2JQHI3G3NG3N3M4L2G4MG6KJ2P.I.I.Q.H35.I.I.H.3Q6IJG4LG7M3LG4MG4NMG2N2M3LG4N3MG7LG6NMGNG2C5B3CGN3MG2N2M2LG3N3G5I3H2J2K2JQH3I6H2IU2I8G3J6KJ2PS4IQ2H2QP2JPS3HI17G3MLG6MLGN3M5G2J2K2JQ12IQ3I3J2G2LG5N3MG2N3ML2G4N2MLGN2M3LGN2M5LG4N2MLGN2M3LG3N2MLG2NM2GH2J2K2JQH3I6H2IU2IQ4J2KP2JGLGN2M4LG6N2MLG5M2G7IHIJ4K.H.I.I.I3.I35.I3.J.K.K.J.K48.",
        "3J2K3J3PJ2KG3M3LNGE6A2FE2AE2AR2AE2A2EAF4A3E2F2E5A3GLG3M4LG3N3MLG3N2M4L4N2MGN2M4LG4M3LGN2M2LG3N2M4LG5N3MG3M4LG3N2M2LGN5G11I3HJ10G3NMG2N3M5LG6MG4KJ2PSH4I.Q.Q.U.J3.H19.I3.I.I.I.2H4Q6IJG4L2G5M3LG4MLG3N2MGN2M4LG3N3MLG7LG5N2MLG3C4BF4CG2MLGN2M3LG3N2ML3G2I3H2JPK3JH3I5H2I4G4MG2NM2GPJ4KJ2PSH4I4QIGSJP2S3G4NMG2M3LG4N3M2L2G4MLGN3M3LG2N7GS10IHIQ4JGM3LG4N3MLGN3M3LG3N2M2LG2M4LG2M6LG3N2M2LG2M3LG3N2M2LGN3MGH2JPK3JH3I5H4IQ4J2K3J2G2LG2M5LG5N2M2LG4M2L2G8IJ4KJH5I.I.I.I.H.Q.Q.I.I.I.J.K.J.J.I.I.I.I.I.H.Q.J.J.K2J.3P.K.K.J.P.H39.",
        ".P.2KPUQS2QJ2KG2M4L2GE16A2EAEA3E5A2EAEA2E6AE7GLG3N3M3LGN2M4LG3N2MLG2M5LG3M4LG2M3LG2N2M5LG4N3M2LGM5LG2N2M3LG2N3M16G2L2GM2L2G3N2MLG3M5LG7MG4KJPHSIH.Q.Q.Q.I35.I.Q.Q2H6IJG4L4G2M4LG3M2LG2N2M2LGM4LG3N3M2LG6L2G4N2MLG4CBC3B4CGM3LGM3LG3N2M3LGN5G3J2K3JUI8G8MGN2M2L6GJPHS10GM5G6N2MLG4LG3N3M3L4GMLGN3M4LG5N3ML4G3IH10GM4L3GN3M2LG3M4LG2N2M3LGM5LGM7LG2N2M3L2G4LG2N2M3LG3M2L2G2J2K3JU2I5HI2Q4JP3KP2GM3LGM6LG4N2G3LG3M3LGNG5IHIJ4KJIH3I.I.I.I.I3.Q3.I11.J3.I3.I.H.J.J.P.K.P.U.S.J.K46.",
        "K.KPJU2HIH2QJG2M4L3G17A4EAFE6A9EAE2A3ER2FRA3GN3M4LG2M4L3GN2M2LGM6L2GM5LGM4LGN12G3M3L8GN2M3LG2N3M2LG5LG3M6LG2M4G3N2M2LG2M6LG6MGQJ3KJ6I2Q.Q.Q.Q.S.U27.H.I.3Q6IHIQJG3LG3M3G4LG2M4LG2M3LG3L3G2N3M4LG2L3GNG3N2MLG3C4BFB6CG3LG4LG2N2M5L16G2M5LG8MG2M4LG2M2L4G2N3MLG2N3M4L5N2M2L2G3LG2N3M3L2G3M3G3M5LG4N3M2LGM2L4G4N2MLG2M5LGM5G2LG2M2L10GL9G6L3G2M5LG4LGN2M4L2GM3L8G2JSU2HIUHQ3JP4K3G2M4L2G5L2GN3G2AG2LG2M4LG2M2G5IJ4KJ8I.H.I.Q.Q.I.I.I.I.J.J.K.J.J.Q.H.H.I.J.3K.KPJ2SHS.HQJ.K.J.H41.",
        ".P.U.S5HQJGML6G15AF3A3EAE8A7E5A4E7A47G12C2G3L2G5NMG2M4LGN3M4LG3L3GM4L3G6MG2N2M3L2G7LG5MGHQ2J2KJ3I.I.Q.Q.Q39.Q.5IHS2HJG3LG4MGD2GLG2M5LGM4L3G4NG3M5L3G5NGN2M2GF3CB11C10GN2M4L4G5N2M3G2L2GML6G7M2LG4L2GM5LG2N3M2LGN3M4L2G3N2M4LGL3GN3M3L3G5MG2M4L2GNG2N3M4L7G3N2M2LGM5LG7M3GM3GDBC2G5CG4N2M3G4L2G3M2G5LG3L2GM9GL2G4NG2NM18G2MGM5LG4N5G6AGLGM3L3GM3LG4IJ4KJ7I.I.I.I.Q.I.I.I.S3.J3.K.K.J.I.U.J.P.K.K.P.U.S.H.H.H.J.K44.",
        "J.USQU3H2IHI3G5NG15AFE3A5E8A7E2F2RA3E4AE10A2DF4DG19D2F9DCB9CBCBF5G4N2MLG5L3GM5L4G3N5G2NG5MLGN2M5LG3L10G2IHIUJKJ6I4Q.I.I.I3.H23.H.I.I.Q.Q5IH3SJ5G4MLG2D5G4L7G5N2MGM5L2G7NM3GCBF3B3CB2CB10CB2GMG2M3L3GNG5N3MG2M6G3N2M3G4M3LG4L2G5L2GN3M3LG3M4L4GN2M5L2G2N2G2M3L4G6MG4LG4NG3M4L2G4MLG2N2M3L2G5LG6M3L2G4DCB8C14G6M3G2L8G3N3ML2G5N2M9G3LG3MLG5MLG3L2G5N2MG2E7A6GN2M6G3IJ4KJ7IH5IQ.Q2I.2IH.2SJ.J.K.3K.3J.J6K2JSUSHS3H3IQUJ.J.I.I3.I35.",
        ".H.4I2H2IHIG6NMG8A4E2A4E2FA3E6AE3A6EFEARA2EA6E5A2E2A27DF11D12C3B4G3N2M3LG2L2G3N8G6NG5NG4M3LGM6L2G5NM4GNG2IH2IJKJI.2IH.Q.Q.Q.I35.I.Q.I.4IHS2JG3MG3M2LG7D4G3N3MG4N2ML2GL6GN9G2C4B2F3CBCB10CBCB3G3L2G3NMG3N3MLG4MG5N3MGN3GM4L2G3M3GL2G3MG2M3L2G2M4LG3N2GM6LG5N2GL2G3NG5ML2GL2G4N2M8G4M2L3GM5L7G5M3L2G6D12C4B2F5G2M2G4ML3G3N2G4N3M2LG5N3MG3NM8G2ML2G4M2L2G3NG4N2MG3E8AG4N2MLG3N2M2GIJ4KJ5I2HIH.3I.Q.I.I.I.H.J.J.K.K.K.K.K.K.K.3J.SHSIQH2I2HI.H.U.K.I42.",
        "I.10ISG5N2MG15A3EFE10AEFE6A4EAR2E3AE7AFA2E19DF12DO8D11C4BFC4GM4L2GM2G4N2M4G6NMG4NMG3M4L8G6N3MG3NG3ISQJK2JU2I.H.Q.Q.I.I.I.I27.I.I.Q.Q5IHS3JG3MG2M3LG8D3G2N3MLG3N2M3L2G4N3G11C4BF4CB6CBF7C3B3G4N2MG2N3MLG6MG3N3MLG4N2G2LG5M2L2G6M5G2NG3L2G4N5G3LG5N3M2G3N4G2M3L2G5N3MG4NMG4M3LG2M3G2LG5NM9GO8D11C4BF4CB3G2C4G2LGN10GM3LG4N3MLG2N2M2LG3NMGML2G4M3LG4NG3N2MG2E11AG2N2M2LG2N3ML2GJ4KJ2IQ3IH6I3Q5IHS3JPK.K2J.JP6KJSU3S3IH8IS.J.J.Q.I.I3.I33.",
        ".I.I.7IQG4N3MG4AEAE6A3R3E11AE5AF2A2E3A2F12AEF2E24DF6DO2F7D11C5B3C2B2G3LGMGM2G2N2M4LG5N2MG3N2MLGM5LG4N2M6G3MLG3NG3IQU2JKJ.S.Q.Q3.Q39.I.I.4IQ2J2KGM2LM4LG10D2GM19G3D11C5B3C2B6CB5CF3C2B2C3GN2MLGN3M2LG5MLG2N3M2LG3N7G3M3LG6ML2G4N2MGL2G4NMG2N2M4G4N3MLG2N2G2A2E3GL5G2N3MLG3N2MG3M4LG5M2G5N3GF6DO2F7D11C5B3C2B6CB2C4G3C2B2C2FB5G3N3M2LGN2M2LG3N3M3G4M4LG4NM5GF8AEAE3AG2M2LG2N3M2LGN2G3K2JHI2H8IQI.3I.2IQ.J.K.K.P.P.J.J2K.KJU2SH13I.U.P.J.I40.",
        "12IGL3N3MLG3AEFE6A2R2F4E10AE5A2F2AE3AF2R7AF4A3E24D2F5DOF8DCFB8C2F2BCB6C5GC4G2M3L2G5N3MG2N2M2L15G5AGM2L2GNG5IUIJ2KJS3Q.Q.Q.I.I.Q3.H23.I.I.I.I.7I3J3KG2LG4LG12DG5D2F5DOF8DCFB8C2F2BCB16C2F4CBCF2B3GLG3M3LG4M2LGN3M2LG2N2G5AEA2G4LG5M2LG4N2M2LG5N2MGN2M4G4N3M2L3GA2F2AE3AG2R3A2GM8GML2M5LG5MLG2N3G3D2F5DOF8DCFB8C2F2BCB16C2F4CBCF4B2D2GN3M3LG2M3LG2N3M2LG4M4LG3N4GA2EFE7AEFE5A2G2LGN3M3LG3NG3K2JS19I3J3KJ4P2SU2J4KJUSIQ2IQ9IQHI.2KJ.H.I.I.I.I31.",
        ".Q.9IGLGN3M2LG3AE8A2RFA2EFE6AE5AE3ARF6AE10AE3A3E25DF15D3B8CFDBCF17C5G2C15G20AG3LGN3G5IQJPK.J.Q.Q.Q3.Q35.I.I.I.IQ5J2KJG2LG4LG19DF15D3B8CFDBCF18CF5C6BD16G3M3L3G9ARE8GM4L2N4G2LG4N2MGN3GE2A11G3ARF6AE7AG2AE3A2E10G4M2L3G7DF15D3B8CFDBCF18CF5C6B4D2GM3L2GM3LG2N3M3LG3M3L6GF2RA7E5AE8AR2GN3M4LG3NM2G2K2J12IH3IQ5J2KJ3P2HIH2QJ4K2JS2I3Q3I2H6I.J.K.J.I38.",
        "J.U9I5GM3LG3AE16AE15AR7A3E12A2R42DBCB28C4B5C5B2C4D2E7AE14AG3LG3NG5IS2JK2JI.Q.Q.Q.Q.Q.Q.I27.I.I.I.H.S6J2KJPG2L2G3LG35DBCB28C4B5C5B2C4D2E7AE2A2G2L3G12A2E6AE7G2AEA5GN2ML2G4AE15AR7A3E12A2R10D7G25DBCB28C4B5C5B2C4DEG3L2G3L2GN3M5L8G2A2E6A5EAE3AE11AG2M3L4GN2M2L2G3JH10IH2S6J2KJ2P2SH2I3Q2JP3K6JHIHI2H6IQ2J.2JS.I.I.I33.",
        ".J.I.7I2G3N5G2AE8AE24AR7A3E12AE43DB30C3B6C6B2C3DE24AGLG4NG5IQHJK.J.Q.H43.I.S.J.3J3KJPG2L2G3LG35DB30C3B6C6B2C3DE13A4G13A3E5A5EAE2AE7A4G22AR7A3E12AE43DB30C3B6C6B2C3DEA16G2L2GM3G5A3E5A5EAE2AE8AE4AG2L2G2NMG2M4L2G2JU11IS6J3KJP2SH3IQHQI2J7K3J3I2H6I2Q.K.J.I.I36.",
        "2K2J2S6I2G5N2MG6A2CE5A2E7AEAR7AE11A3E11AR42DOB5CBCB31C5B3CB2D2ER2AE13AE5A3G5NG5ISJ2K2JQS.I.H.H.H.I.H.I3.J19.S.H.H.Q.7J3KJPS10G33DOB5CBCB31C5B3CB2D2ER2AE13AE9A2E8A6E7A2CE5A2E7AEAR7AE11A3E11AR42DOB5CBCB31C5B3CB2D2ER2AE12A5G6A2E8A6E7A2CE5A2EA2G3N2MLG3L2G2N4GQS2HS2H2Q7J3KJP2S2H6IH2J9K2JIQ10IJKP2JUH.I.I.I.I.I3.I23.",
        ".K.2JS6I2G4N2MLG5AEBCR3A3E8AR2F6AEF11AEFE11AE13DO2F7DF12DF5D2B5C3B12C2F7CF9CBCBFBC3B5DR6AE9A2F3AGLG4NMG6IJK.J.J43.Q.J.J.3JP2KJ2IHG2MG5N2G3DO2F7DF12DF5D2B5C3B12C2F7CF9CBCBFBC3B5DR6AE9A2F7AF10A2EFE7AEBCR3A3E8AR2F6AEF11AEFE11AE13DO2F7DF12DF5D2B5C3B12C2F7CF9CBCBFBC3B5DR6AE9A2F7AF10A2EFE7AEBCR3A3E3AG2N2M3L3G4NM2GL2G2USIQ8JP2KJ2I4H4I3H2JK5J4K2JQ9ISJK.J.J.Q.U34.",
        "J.2K2J6I2G3N2M2LG6AEAE2AE2AF7AE3F6A4E9A2FE8A3E5DF8D3F19D2F5D5C4B3CF8C2FB17C2B2FC4B5DRA2E3AF4AE2AE3F3AGLG3N2MG5IQJ3KJ.J.J.J3.Q.I.I27.J.J.J.J.JP4K2JIQ2HGMG4NMGMG2D3F19D2F5D5C4B3CF8C2FB17C2B2FC4B5DRA2E3AF4AE2AE3F18AE2FE8AEAE2AE2AF7AE3F6A4E9A2FE8A3E5DF8D3F19D2F5D5C4B3CF8C2FB17C2B2FC4B5DRA2E3AF4AE2AE3F18AE2FE8AEAE2AE2AF4AG2M3LG2N2G2N3ML5G8JP4K2JIQ4H4I3H2JK3QU6G2J8IHSJ3KJ.J.J.J.I.I.I.I3.S21.",
        ".J.K.2JS4I2G2N2M3LG22A2EF2E17AE2FE8A2E16DF20D2F5D10CBCB10CB18CB2F2C3B6D7AE4AE2AEF4AGLG2N2MG3IHQHJ2K.K.P.J43.K.K.K.3KJS4I3G3N2MG2MG2DF20D2F5D10CBCB10CB18CB2F2C3B6D7AE4AE2AEF19AR2FE2R22A2EF2E17AE2FE8A2E16DF20D2F5D10CBCB10CB18CB2F2C3B6D7AE4AE2AEF19AR2FE2R19AGM4LG3NGN3M3L2G2N3GP9KJS6I4HQS2JKJ4GNMG3N3GS5HUSJP3K.P.J.J.J32.",
        "UH2J2K2JQH2I2GN2M4LG26AE9AE2AE15AE47D46C3B6D3E8AE8AG2LGN2MLGH2IHIQJ7K.K.K.J.J.J.J.J23.P.K.K.K.6K2J2U5IG3N3MLG2MG30D46C3B6D3E8AE13AE42AE9AE2AE15AE47D46C3B6D3E8AE13AE36AG3LG4NMG2M5LG4NM8G2J2U6I4HQJ4G4N2MG5NM2GQH2Q2IJP10K.J.J.J.J.J.J.J3.J15.",
        ".H.UJK3JH2I2G2M5LG56A47DB2CB42C3B6D20AG2LG2M2LGH3ISJP2K.K.K.K.K3.P3.J31.K.K.K.3K2JS6I2GN3M2LGMLG30DB2CB42C3B6D36AR61A47DB2CB42C3B6D36AR26A4G3N3MG6LG3N3M2LG4L16G2LG4N3MG4N2MLGQH2SQJP6K.K.K.K.K.J.J3.J22.",
        "H.2HIJP3J2S2GM5L2G17A2E2AE3AE7ARA3EA3E7AEA2E3A48DCB3C4B12C3B10C4B5C4B7DE7AER5AE4A4GM3LGJ2S3J6K.K.K.K.K.P.K.K27.K.K.K.K.4KJ3S7IG2M3LG3LG30DCB3C4B12C3B10C4B5C4B7DE7AER5AE17A3E23A2E2AE3AE7ARA3EA3E7AEA2E3A48DCB3C4B12C3B10C4B5C4B7DE7AER5AE17A3E23A2E2AE2AGN4GL2G4LG3N3M3L2G2LG4N3M2L2GM5LG4N3MLG3N2M3LGUS3J14K.K.K.K.K.K.K.K3.H13.",
        ".H.U.UJP4J10G16AEFE2AE14A2E2A2EFR11AF11DF24DF11DCB10CBF5CB18CF3C2B3C6DOA2E5AEF4A2EAE3AG2M6G4JP5K.J.J.J.J3.K35.K.K.K.KJSIH8IG4L6G17DF11DCB10CBF5CB18CF3C2B3C6DOA2E5AEF4A2EAE14A2EFE22AEFE2AE14A2E2A2EFR11AF11DF24DF11DCB10CBF5CB18CF3C2B3C6DOA2E5AEF4A2EAE14A2EFE22AEFE2AE3AG4A3G4L2GN3M4L4GNG2N3M2L10G3N3M2LG2N2M2L2GM2G2JP5K4J.J.J.K.K.K.K24.",
        "4HQHSJ2K2J2G6NMG17ARFEAEAFAE5AF10E2FE6A2E2O13DF5DO6DF11DO13D8C3BF4C3B5CF8C2B4CB2CBC6D10AEF3AEF5AGMLG4NG3J5K2J7P.J.J.J.J.J23.K3.J.J.J.J.3KJIS9IG3LG5MG5DF11DO13D8C3BF4C3B5CF8C2B4CB2CBC6D10AEF3AEF6AEFER6A3E2A2E20ARFEAEAFAE5AF10E2FE6A2E2O13DF5DO6DF11DO13D8C3BF4C3B5CF8C2B4CB2CBC6D10AEF3AEF6AEFER6A3E2A2E20ARFEAEAFAE5AF2GL14G4NG3ML3G2M2G4M2GN3M3LGN2ML4G3MGP4K2J8P7J.J.K.K.J.I.I.H3.I7.",
        ".H.4I2J2KJPG5N2MG25A2E3A3F9E2AEA2E2AE2A19DOF6D3F25D7CB7CF2B4C3F7C4BC2BC3B5D4AE18AG2LG4NGKJP4KJ2P2S.H.H.H.H3.Q35.P.J.K.2JQH7ISUGLG5M2LG3D3F25D7CB7CF2B4C3F7C4BC2BC3B5D4AE19A3FE5A5EA3E27A2E3A3F9E2AEA2E2AE2A19DOF6D3F25D7CB7CF2B4C3F7C4BC2BC3B5D4AE19A3FE5A5EA3E27A2E3A3FEG2N2G6N2MG6NGM2G2N2MLG6MG3M4L5G2NMG4M2G2KJ2P10H.Q.Q.Q.J.K.K3.Q14.",
        "H.H4I2UJ3KG4N3M2G10AE7AE5A2E3AE2F6E5AEAF3ACBC19D2O7D2F13DF12D6CB6CBC3B3CB2F8C5BFC3B4DE4AE18AGLG5NMG5K2JPHQI3H.I.H.H.S.U27.J3.P.P.2PJ3KJQ8IHJ3G4M4LG3D2F13DF12D6CB6CBC3B3CB2F8C5BFC3B4DE4AE19AE2FE12AF14AE7AE5A2E3AE2F6E5AEAF3ACBC19D2O7D2F13DF12D6CB6CBC3B3CB2F8C5BFC3B4DE4AE19AE2FE12AF14AE7AE5A2E3AE2F2EG2NG5N2MLG5N2M2G2N2M2LG7MGM4L4G3N2MG3M3LG2JP9I6HS2Q.J.K.K.J.Q.I.I9.",
        ".H.I.2ISHJP3KG2N3ML2G8AEA2FR6AE8A4EA7E3A3ERBC3B8D2F17DO29DC2FCB4C4B2CB2C6B6C5B4C2B3D2EAEA2R2F2R14AGLG4N2MG5KJPIS4I.H.I.H.H35.P.P.P.J.K.J2H6IHSGMG3M5LG2DO29DC2FCB4C4B2CB2C6B6C5B4C2B3D2EAEA2R2F2R14A5E6AE5AE12AEA2FR6AE8A4EA7E3A3ERBC3B8D2F17DO29DC2FCB4C4B2CB2C6B6C5B4C2B3D2EAEA2R2F2R14A5E6AE5AE12AEA2FR6AE8A4EA2E4G3N2M2LG4N2MLG2N2M3LG6M2L3G2NM2G3N2MLG2M4L2GPUH8I4H.H.H.J.K.K.K16.",
        "H.H3I2Q2J4KGN3M2L2G10A3FAE5ARE9AEF2AE4A3E2AE2B4C8D3F19DF26DC3FB2CBC4B7C3BF2B4C10B2CD8A3F2AE3A2RE7A2G3N3MLG4KJQ10I3H.H.S.J3.J19.K3.S.I.I.S.PJ3KPJSQ2I5HGMG2M6LG5DF26DC3FB2CBC4B7C3BF2B4C10B2CD8A3F2AE3A2RE9AEF27A3FAE5ARE9AEF2AE4A3E2AE2B4C8D3F19DF26DC3FB2CBC4B7C3BF2B4C10B2CD8A3F2AE3A2RE9AEF27A3FAE5ARE9AEF2AE3A8G3N2M2LGN2M4LG5M2L2GDGN3MG2N2M2LGM5LGMGH3I2HIH2I4HSHQI2JPK2JK.K.K.J.U.S3.J3.",
        ".H.H.HQ3J4KG3M3LGLG9AEFRAE4ARFE9AE9A3EA4B4C8DFO7DF39DBF5B2CBF8C6BCB5C7B2CD9AFA3E3ARF9AG2N3M2LG4KJQ8I.I.H.H.H35.H.Q.P.J.K.S3I6HGLG7LG33DBF5B2CBF8C6BCB5C7B2CD9AFA3E3ARF10A2E5AE21AEFRAE4ARFE9AE9A3EA4B4C8DFO7DF39DBF5B2CBF8C6BCB5C7B2CD9AFA3E3ARF10A2E5AE21AEFRAE4ARFE9AE9A3EAB3G2M4L15GF3D6G2M3LG6LGMLG4IHIH2I7H3J.J.H.P.K.K.J10.",
        "H.3HS2JP5KG2M4L3G10AREAE3AR2F21AEODC5B2C8DB7D2F39DB3C2B3C2F9C7B2C2FC6B3CD10AEA2EAEA2FE9AG3M4LG3KJH10IH.H.H.J.K.K23.S3.I.I.H.U.U2J2KJQ2I5HIU2G7L2G32DB3C2B3C2F9C7B2C2FC6B3CD10AEA2EAEA2FE18AE20AREAE3AR2F21AEODC5B2C8DB7D2F39DB3C2B3C2F9C7B2C2FC6B3CD10AEA2EAEA2FE18AE20AREAE3AR2F21AEODC3B6G6DB7D2F9D3GL8GM3LG8I5HS2J3KSU2IJP.K.J.J.J.J3.K.",
        "3.I.2JP6KGM5L3G17ARFR15AE2R2F2AD2BC4B2C7DBE7DF18D2F20DB3CB4CF9C3BC4BC2FC9BCD15AEAFR11AGM5LG3KJHU6I3H.U.I3.K35.I.I.Q.J.K.S5HQUQJ9GLG9D2F20DB3CB4CF9C3BC4BC2FC9BCD15AEAFR17A2F28ARFR15AE2R2F2AD2BC4B2C7DBE7DF18D2F20DB3CB4CF9C3BC4BC2FC9BCD15AEAFR17A2F28ARFR15AE2R2F2AD2BC4B2C7DBE7DF13D2G5N2MG4L2G6H2IHIQ2J2KPJH.H.Q.J.K.K.J8.",
        "I.I.2JP7K9GNGEFE24AF6AER2FR2AD2BC5BDF34DF14DF6DB3CB6CB7CF2C6BF3C10BEF2E11A2EAE8AF3AG5L3GKJHU6I3HIQU.J.P.J.U.H3.U15.S3.H.I.I.I.I.I.QJ2KJS6HUQJG5N2M3G9DF14DF6DB3CB6CB7CF2C6BF3C10BEF2E11A2EAE8AF8AF2E7AR3AEFE24AF6AER2FR2AD2BC5BDF34DF14DF6DB3CB6CB7CF2C6BF3C10BEF2E11A2EAE8AF8AF2E7AR3AEFE24AF6AER2FR2AD2BC5BDF31DG3N2M2LG5LG6H2QUJ2P3JQI4HIHJ.K.K.P.K.K.J.",
        ".J.J.K.2P2J3KG6NG2NGE34A3EAR3C2B2FC2BC44D2F12D2B8C2B6CBC6BCB4C2B2C2F3BA2E13AE14A2G4L2GNGJHU6IQ4H.J.K.P.I31.I.I.I.Q.J.KJ2S7HSJG3N3ML2G18D2F12D2B8C2B6CBC6BCB4C2B2C2F3BA2E13AE20AE5A2E2F3AE34A3EAR3C2B2FC2BC44D2F12D2B8C2B6CBC6BCB4C2B2C2F3BA2E13AE20AE5A2E2F3AE34A3EAR3C2B2FC2BC33DGN2M3L9G4HQSJ2KJPUQSIQ3IUS.H.K.K.K6.",
        "J.4K3JQ2J2KG5NMG2NG18AE3AE4AE7A4ER4C3F5B42D3F13D6CBC8B2C16B3F3BE13A2E2AE8AE3AG2N4G3NGHU6IU2HIUJ2P.P.I.Q3.H23.I.I.I.I.I.I.J2KJQ2HU3H2IJG2N3M2L2G17D3F13D6CBC8B2C16B3F3BE13A2E2AE8AE8AE6AE3F21AE3AE4AE7A4ER4C3F5B42D3F13D6CBC8B2C16B3F3BE13A2E2AE8AE8AE6AE3F21AE3AE4AE7A4ER4C3F5B33DGM4LG5N2GN2GHSUJ2PJ2P2IHQ5IH2IH.K.K.K.J.S.",
        ".P.K.P2JQHQJ2KG4N2MGNGAE13A2RAF15A7E2B2C4F2B3CB13DF26D4F12D3CB2CBF7CBC4B2C5B4C2B4FBFE16AF14AGN2MLG4N2G6I2HIHSJP.P.S35.I3.I3.P.J.I2UH2IH2JGN3M3L2G17D4F12D3CB2CBF7CBC4B2C5B4C2B4FBFE16AF20AE2AEAE4F2AE13A2RAF15A7E2B2C4F2B3CB13DF26D4F12D3CB2CBF7CBC4B2C5B4C2B4FBFE16AF20AE2AEAE4F2AE13A2RAF15A7E2B2C4F2B3CB13DF18DG4LG5NMG3N2GSJPJ2PQ10I.I.S.K3.J4.",
        "2KP3J2QHIQJPKG3N2M2LNG3AE2A2E7A2R6A2E9AFREA2E2FB3C2FB3C4B28DF5D2F4D2F14DC2BCBCB5CBC6B2CF4BC2F3CB2FBCA2EA3R14AE11AG2M2LG4N2MGH5IHQ2JP2JPS.H.H.H.H.I19.I3.I.I.I.H.I.J.KJQI4HIH2JG3M4L2G6DF5D2F4D2F14DC2BCBCB5CBC6B2CF4BC2F3CB2FBCA2EA3R14AE12AFE2A2E2F2A2E2FE4AE2A2E7A2R6A2E9AFREA2E2FB3C2FB3C4B28DF5D2F4D2F14DC2BCBCB5CBC6B2CF4BC2F3CB2FBCA2EA3R14AE12AFE2A2E2F2A2E2FE4AE2A2E7A2R6A2E9AFREA2E2FB3C2FB3C4B28DF3DG2LG5N2MG3N2MGK2JPSH8I3HS2IQ.K.J.P.H.",
        ".J.J.Q2HUI2QJKG2N2M3L2G3A2F2E16AF4AE5A2F3AE2FB3C3B2C2B2F2C16DF10D2F4D2F11D2F7D5BCB2CBCF8B2C2F4B2F3C4BC3A2FER10A3EAEAF10AG3LG3N3MGHIU3IQ2J2PJPS.H.H3.H35.H.K.J.I3H2IQ2JG2M6LG6D2F4D2F11D2F7D5BCB2CBCF8B2C2F4B2F3C4BC3A2FER10A3EAEAF10A2F2A2E2F4A3E4A2F2E16AF4AE5A2F3AE2FB3C3B2C2B2F2C16DF10D2F4D2F11D2F7D5BCB2CBCF8B2C2F4B2F3C4BC3A2FER10A3EAEAF10A2F2A2E2F4A3E4A2F2E16AF4AE5A2F3AE2FB3C3B2C2B2F2C16DF10D2F3D3G4N3MG2N3ML2GPS2H11IU.Q.J.K6.",
        "J.HS5HIH2JKGN2M4LG4A2FAE8A2E6A2E12A3EF2BC3B4C2B2F2C11D3CB18DF12D2F8D4B7C5B8C3BF6C2B2E2A2FER27AG4L2N3M2LG6JKPK2JPS3H.H.H.I23.I3.I.I.I.H.J.K.JQ4SQ2JKGM6L2G12DF12D2F8D4B7C5B8C3BF6C2B2E2A2FER29AE2AEF5A3E4A2FAE8A2E6A2E12A3EF2BC3B4C2B2F2C11D3CB18DF12D2F8D4B7C5B8C3BF6C2B2E2A2FER29AE2AEF5A3E4A2FAE8A2E6A2E12A3EF2BC3B4C2B2F2C11D3CB18DF4G3M2LG3M3L4G14I.Q.K.J.I.I.",
        ".H.H.4HIQ2J2G2M5LGE3A2F2E9AE15AE4A2EAC2O2B5C3B2FB7C3BCB3CB2C29D2F8D4B7C5B8C4B2C2B3CB3EAF2E4A2E23AG3L2G2M4LGP4JKP2KJ.S.H.H.H39.K.K.J.6JKG7L2G25D2F8D4B7C5B8C4B2C2B3CB3EAF2E4A2E26A2E6AEA2E3A2F2E9AE15AE4A2EAC2O2B5C3B2FB7C3BCB3CB2C29D2F8D4B7C5B8C4B2C2B3CB3EAF2E4A2E26A2E6AEA2E3A2F2E9AE15AE4A2EAC2O2B5C3B2FB7C3BCB3CB2C21D2G3LG2M4LGN2MG12I.I.J.K.I4.",
        "I.I6HIQ2J2GM6LGEAR2A2E3AF5AE2D2A3E6A4E5A2EC2OC2B5C7BCF3C2B2CB3CB4C33DF4D3BC2B5C9B4C4B2CB3CA3EAR5AF2E24AGLGN3G4L2G8KJP6H.S.H.I3.I15.I3.I.I.I.H.J.J.12K10G31DF4D3BC2B5C9B4C4B2CB3CA3EAR5AF2E26A3E5AE2AEAR2A2E3AF5AE2D2A3E6A4E5A2EC2OC2B5C7BCF3C2B2CB3CB4C33DF4D3BC2B5C9B4C4B2CB3CA3EAR5AF2E26A3E5AE2AEAR2A2E3AF5AE2D2A3E6A4E5A2EC2OC2B5C7BCF3C2B2CB3CB4C21DG2LGM5LG3ML2G4IHI3H3IQ.K.J.I.I.",
        ".H.7HQ2J4G4L2G10AEFE3A2DO5D2R4A3E7A2CF8C7B2CBF2C7BC2B4C19DO13DF4DBC4B5C8B4C4B5CD3A2E6AEF11AEAE3A2R7A2G4N4G2NG7K2JQ.H.H.I.I35.J.K.K.9K2G4M2L2G18DO13DF4DBC4B5C8B4C4B5CD3A2E6AEF11AEAE3A2R17A2R10AEFE3A2DO5D2R4A3E7A2CF8C7B2CBF2C7BC2B4C19DO13DF4DBC4B5C8B4C4B5CD3A2E6AEF11AEAE3A2R17A2R10AEFE3A2DO5D2R4A3E7A2CF8C7B2CBF2C7BC2B4C19DODGLG3L11G2I6H3I.J.K.I.H2.",
        "H.7HU2JKG3N6GR3E6A3E3A7D2F2D2O3F6AR2C2B4CB2F3C9B3C7BC2F4C3F16D2F17DC5B2F4C3F3B4C6B2CR2F3A2E12AE5A2F4A3FE7AG3N3MG2NG4J3K2J4H.H.I.I.I.I19.I3.H.H.J.J.K.K.7J4KG3M3L2G3F16D2F17DC5B2F4C3F3B4C6B2CR2F3A2E12AE5A2F4A3FE14AE2FR3E6A3E3A7D2F2D2O3F6AR2C2B4CB2F3C9B3C7BC2F4C3F16D2F17DC5B2F4C3F3B4C6B2CR2F3A2E12AE5A2F4A3FE14AE2FR3E6A3E3A7D2F2D2O3F6AR2C2B4CB2F3C9B3C7BC2F4C3F16D2F5G4MG4NMG2I6H4IJK.J.H.H.",
        ".H.H.3HS2J2KG3N2MLGNGFR2E6A4E2A6D3F2D2OE2FA2RFORD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF12D3F17D4B3F4C2EF3BF6C4B2A3FR15AE3AE3F4A3FR2AF4AG2N3MLG3NG2P2J2K2J3H.H.I.I.I35.K.J.P.4P2J2KG2M4LGNG2F3BF12D3F17D4B3F4C2EF3BF6C4B2A3FR15AE3AE3F4A3FR2AF12A3FR2E6A4E2A6D3F2D2OE2FA2RFORD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF12D3F17D4B3F4C2EF3BF6C4B2A3FR15AE3AE3F4A3FR2AF12A3FR2E6A4E2A6D3F2D2OE2FA2RFORD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF12D3FD2G5MG3N2MG2I6HI.I.J.K.I4.",
        "3HUHISQJP3KG2N2M2LGNGFE2A3E3A2EA2E6BD2F3DO2DE2D3OB5C7B2FB2C15BC2B2F2C2B2CF4BC13D2F19DCB2F6CFC3B8CB3E2A2F9AR2E9A2FE2A3EFE3AE5AG3M2LG3NG3PJ2K2JS5H.H2I.H.H.I15.H3.H.S.J.J.K.J.2J2PSH2Q2P2JKGM6L2GF4BC13D2F19DCB2F6CFC3B8CB3E2A2F9AR2E9A2FE2A3EFE3AE11AEA2FE2A3E3A2EA2E6BD2F3DO2DE2D3OB5C7B2FB2C15BC2B2F2C2B2CF4BC13D2F19DCB2F6CFC3B8CB3E2A2F9AR2E9A2FE2A3EFE3AE11AEA2FE2A3E3A2EA2E6BD2F3DO2DE2D3OB5C7B2FB2C15BC2B2F2C2B2CF4BC13D2F3DG4M2GN3MLG8HIH2J2KJ.S.H.",
        ".H.3HQ2J3KJGN2M3LGNG4A4E2R3FO8B9D15BC3B4C6B3FB2C8B6C7B23D3F9D4B6C7BC2O2A3E13A3FE9AR4A2E12AGM3LG2N2MGQPJP2KJS4H.H.I.I.H27.J3.K.J.P.2SH3Q2P2JG7L2G7B23D3F9D4B6C7BC2O2A3E13A3FE9AR4A2E24A4E2R3FO8B9D15BC3B4C6B3FB2C8B6C7B23D3F9D4B6C7BC2O2A3E13A3FE9AR4A2E24A4E2R3FO8B9D15BC3B4C6B3FB2C8B6C7B18DG4MG3M2LG8HIH.J.K.I.H2.",
        "S.JIH3JP3KJG2M4LGNG2ARDC3B3CFC10B6D4C21B2C5BFC5B3C16B24DF11DO4B3C2DO6E20ARFRE28AG4LGN3MGISPJ2KJQ3I4H.I.H.H19.H.H.J.J.K.K.J.P.3S2HQ2HIHJG6L3G7B24DF11DO4B3C2DO6E20ARFRE38ARDC3B3CFC10B6D4C21B2C5BFC5B3C16B24DF11DO4B3C2DO6E20ARFRE38ARDC3B3CFC10B6D4C21B2C5BFC5B3C16B18DG3MLG2M4LG7HIH2JK.JIH.H.",
        ".J.J.2JP3KJPGM5LGNG2AB4CB4C9B2C7B6C10B2C4B5C5BC2B6C10B2CBC3B45DA7E14AE5AE7AE2AE20AG3LG3M2LG2SJP2KJQH.H.H.H.H27.J.K.K.P.P.H.4HS2H3QG6LGNGB2CBC3B45DA7E14AE5AE7AE2AE23AEA2E2AB4CB4C9B2C7B6C10B2C4B5C5BC2B6C10B2CBC3B45DA7E14AE5AE7AE2AE23AEA2E2AB4CB4C9B2C7B6C10B2C4B5C5BC2B6C10B2CBC3B18DGM2LGM4L2G7HIQ2J.K.H4.",
        "2P4J4KJPSG3L6G2C2B2CF3B3C8B6C6B4CBF5B3C5B3CBFC7B6C9B6C2BF17DF25DEA4EFE14AEAF3A3E9A3E13AFE4AG2L8GS2J2KJI8H.H.H.H3.K7.H3.H.H.S.J.P2K.J2PHS6H2S4HG5LG2NG6C2BF17DF25DEA4EFE14AEAF3A3E9A3E13AFE6A3EB2C2B2CF3B3C8B6C6B4CBF5B3C5B3CBFC7B6C9B6C2BF17DF25DEA4EFE14AEAF3A3E9A3E13AFE6A3EB2C2B2CF3B3C8B6C6B4CBF5B3C5B3CBFC7B6C9B6C2BF17DF5G4LGNG6HI3J2KP2J.H.",
        ".K.KP4KJPSH4G2N2M2GBC3BRB2CBC10BC2F3C7B3CFC3B12CBFB3C5B7C2F6B3C4BF17DFO15D2F5DOE3A3EF2E15AF2E5AE7AR2F13AFE2AE3A3G6NGI2J2KJQ2SH.H.H.H.H25.J.K.J.P.I2H.4HS3HS7G3NG3C4BF17DFO15D2F5DOE3A3EF2E15AF2E5AE7AR2F13AFE2AE5A4BC3BRB2CBC10BC2F3C7B3CFC3B12CBFB3C5B7C2F6B3C4BF17DFO15D2F5DOE3A3EF2E15AF2E5AE7AR2F13AFE2AE5A4BC3BRB2CBC10BC2F3C7B3CFC3B12CBFB3C5B7C2F6B3C4BF17DFOD11G4H2SI3J2K.J.Q.H",
        "J.6KJP3H2G3N3M2G7B2CBC7BCB2CF4C8B2CFC2B4CB7C3B8C2B2C2B2CF10C2B2CF34DF6D2E4A2EFAE12A3E2AER10AE2AF2E11AEFCBC3BC2G6N2MG2J3KJS5H.H.H.H.J.J11.H3.I.J.J.K.J.P.2S4H8IG4NMG3NG3C2B2CF34DF6D2E4A2EFAE12A3E2AER10AE2AF2E11AEFCBC3B5C8B2CBC7BCB2CF4C8B2CFC2B4CB7C3B8C2B2C2B2CF10C2B2CF34DF6D2E4A2EFAE12A3E2AER10AE2AF2E11AEFCBC3B5C8B2CBC7BCB2CF4C8B2CFC2B4CB7C3B8C2B2C2B2CF10C2B2CF21DGLG5NM2GISHSH4J3KPJ.U.",
        ".K.K.2KJUP2HSG3N3ML2G7B4C2B2C5BCB5C9B3C2B6CB5C3B3CB4CBC5B7CB4C2B2CBC39D3E4A4E10A6E2AER10AEAE10A2E3A2C7BG5N3MGQJ3KJ2SQ2H.H.H27.K.K.P.H.H.3H5I2H2G3N2MG3NG3C2B2CBC39D3E4A4E10A6E2AER10AEAE10A2E3A2C7B3C8B4C2B2C5BCB5C9B3C2B6CB5C3B3CB4CBC5B7CB4C2B2CBC39D3E4A4E10A6E2AER10AEAE10A2E3A2C7B3C8B4C2B2C5BCB5C9B3C2B6CB5C3B3CB4CBC5B7CB4C2B2CBC20D2G5N2M2GI2S5J3K.K.J.S",
        "JP5KJPHS2HG2N3M2L2G8BF2C4BCBF2B2CB4C5B2F2B3CB4C2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5D2F12DF8DF9DA4E2FRE3AE2AEA2F7AE4AFAE4A2EFE11A2R2FE3BC5B2FG4N3MLGIJ3K2JQ4H2I.S.J.J.K.K3.K3.J3.S.Q.J.K.K.J.H.H.4H8IG2N3ML2NGCBC2F4BC5D2F12DF8DF9DA4E2FRE3AE2AEA2F7AE4AFAE4A2EFE11A2R2FE3BC5B2FB2C9BF2C4BCBF2B2CB4C5B2F2B3CB4C2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5D2F12DF8DF9DA4E2FRE3AE2AEA2F7AE4AFAE4A2EFE11A2R2FE3BC5B2FB2C9BF2C4BCBF2B2CB4C5B2F2B3CB4C2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5D2F12DF2G4N2MGNGHS5J7KPJ.",
        ".P.4KJPQ3HGN3M2LGMG5B2C3FC5B2F14B2F6B4CF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C5DF12D3F6D2F8D3A3E2FR7AEAF2E10A3FE4AE2FE13A2FO5B3CBFBG3N3M2L2GJ4KJUQ2S2H.I.J23.J3.K.S.H.H.H.H8IGN3M2L2G2CBC2F3B2C5DF12D3F6D2F8D3A3E2FR7AEAF2E10A3FE4AE2FE13A2FO5B3CBF3B2C5B2C3FC5B2F14B2F6B4CF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C5DF12D3F6D2F8D3A3E2FR7AEAF2E10A3FE4AE2FE13A2FO5B3CBF3B2C5B2C3FC5B2F14B2F6B4CF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C5DF12D2FG4N2MLG2NG5J5K.K.K.P",
        "J.5KJU3HS2G2M3LGMG7B2F2B3C2BC7BF7B2F4B5C2B4C8B2FCB3C7B3CF4B3C2F3B2C18D2F15DFO5AE2F8A2EA2E10A2FR3AEA2ER6AF7A2F6B4C3BGN3M3LGMG4KJQ3IH2I2J.P.K.J15.J.J.K.K.J.H.5HS2I2H4IG3M3L2GB3C2F3B2C18D2F15DFO5AE2F8A2EA2E10A2FR3AEA2ER6AF7A2F6B4C3B3C7B2F2B3C2BC7BF7B2F4B5C2B4C8B2FCB3C7B3CF4B3C2F3B2C18D2F15DFO5AE2F8A2EA2E10A2FR3AEA2ER6AF7A2F6B4C3B3C7B2F2B3C2BC7BF7B2F4B5C2B4C8B2FCB3C7B3CF4B3C2F3B2C18D2FG3N2M2LG2NG2JP2K5J3K.K.",
        ".J.K.2KJUQ4H3G3LGMG7B2C3B2C8B2C8B3C3B5C2B2C3FCB5C2BCB3C8B3C4BC3BC4BC8D3F25DAR4A2EAE10AEA3F2R5ARAE6A2R12A3O3C4B3C4BG3M4LGMG4K2JI2S.H.J.K.J27.S.H.H.3H8IG2M4L2GBC3BC4BC8D3F25DAR4A2EAE10AEA3F2R5ARAE6A2R12A3O3C4B3C4B3F7B2C3B2C8B2C8B3C3B5C2B2C3FCB5C2BCB3C8B3C4BC3BC4BC8D3F25DAR4A2EAE10AEA3F2R5ARAE6A2R12A3O3C4B3C4B3F7B2C3B2C8B2C8B3C3B5C2B2C3FCB5C2BCB3C8B3C4BC3BC4BC8D3F9DG2N2M3LGNMGP2K3J4P2J.J.J",
        "2J4KJ2S4HIG2M6G8B2CB3C8BF7B3C5B5C4B2F12C4B3C4BF2C11BC3B7D2FO22DF2D8A2E5AE6A2FE4A6E3AE3AR2AEAF5A4OB2C9BCBCFGM4L2GMG4KP7JPK.J.J.P.S11.K.K.K.K.K.J.H.H.12HGM2L5G8BC3B7D2FO22DF2D8A2E5AE6A2FE4A6E3AE3AR2AEAF5A4OB2C9BCBC2F9B2CB3C8BF7B3C5B5C4B2F12C4B3C4BF2C11BC3B7D2FO22DF2D8A2E5AE6A2FE4A6E3AE3AR2AEAF5A4OB2C9BCBC2F9B2CB3C8BF7B3C5B5C4B2F12C4B3C4BF2C11BC3B7D2FO8D2GN2M4LGMGP2K3J2P3S5P.",
        ".J.3KJHI4H2IGML2G3MG9B3CBC10BC4B3C5B7C4B12C3BF4C4B2C11BC3B34DE5AE6A3ER13A6E3ARF7A2E3A4O4C8B3C2B11G4KP5J.K.J.P.P23.J.Q.H.H.H.9H4G2NM2G8BC3B34DE5AE6A3ER13A6E3ARF7A2E3A4O4C8B3C14B3CBC10BC4B3C5B7C4B12C3BF4C4B2C11BC3B34DE5AE6A3ER13A6E3ARF7A2E3A4O4C8B3C14B3CBC10BC4B3C5B7C4B12C3BF4C4B2C11BC3B18DGL2G4L2GMG2K2J3P4S2H.H.P",
        "J.3KPJQI4H2IG2LG4MG8B4CBF17B5C2B2F4C4B13C2BF2CB2C2B2C3B2C4BC5BFE23DF9DE11A3E2F14A2E6ARFE11A2O4BC5B2F5C3BG4N2G2NG5KP7K.P.S.S3.H11.K.K.K.K.J.Q.13H2G4N2M2GC4BC5BFE23DF9DE11A3E2F14A2E6ARFE11A2O4BC5B2F5C13B4CBF17B5C2B2F4C4B13C2BF2CB2C2B2C3B2C4BC5BFE23DF9DE11A3E2F14A2E6ARFE11A2O4BC5B2F5C13B4CBF17B5C2B2F4C4B13C2BF2CB2C2B2C3B2C4BC5BFE17DGLGN8G2KJPQ4HS4H.Q.",
        ".P.K.PJI6HIG2LG4MG8B3C3B3CB2C3B5C4BCB2C2BFB4C5B12C3B2C2FC7B3C9BFC33DE5A2E3A4EFR3AE10A3E5A3ER2F3A2EA2EO5BC4BCF4C6BG2N2MG3NG9K.K.J.Q23.K3.J.S.S.10H2G3N2ML2G2C9BFC33DE5A2E3A4EFR3AE10A3E5A3ER2F3A2EA2EO5BC4BCF4C15B3C3B3CB2C3B5C4BCB2C2BFB4C5B12C3B2C2FC7B3C9BFC33DE5A2E3A4EFR3AE10A3E5A3ER2F3A2EA2EO5BC4BCF4C15B3C3B3CB2C3B5C4BCB2C2BFB4C5B12C3B2C2FC7B3C9BFC17D2G5N2M3GKPJQHQ7H.H.H",
        "P.4KJSU6HG2LG4MLGB2C2BF2B17C3BF3B3C5B4C4B2C2B9C3BCF2C8BCBF7B3C16DF15DE6AFE2AEA3E4AEAE18A3EF6A3EC2BF7B4C8BGN2MLG2NMG11K2JH.H.H.H3.I3.I3.H.U.K.K.K.J.US3H7S3I2G2N2M2L2GCBF7B3C16DF15DE6AFE2AEA3E4AEAE18A3EF6A3EC2BF7B4C11B2C2BF2B17C3BF3B3C5B4C4B2C2B9C3BCF2C8BCBF7B3C16DF15DE6AFE2AEA3E4AEAE18A3EF6A3EC2BF7B4C11B2C2BF2B17C3BF3B3C5B4C4B2C2B9C3BCF2C8BCBF7B3C16DF2G4N2MLGNGK2JS12H.",
        ".K.K.K.J7H5G2M2LG6CFB2CB13C4BC2B2CF2C5B2FC3B4C3B8C2B4C7B4C4BF4C2BD2F13DF14DE4AE6AF3E3AE2FR8AE7A2RERE7AR5B2C3BF6CB2F6BGM2LGN2MG2K3J4K.KJQ.H.H19.K.K.K.J.S.2H3U2Q2S2HGLGN2M3L2G3C4BF4C2BD2F13DF14DE4AE6AF3E3AE2FR8AE7A2RERE7AR5B2C3BF6CB2F7B6CFB2CB13C4BC2B2CF2C5B2FC3B4C3B8C2B4C7B4C4BF4C2BD2F13DF14DE4AE6AF3E3AE2FR8AE7A2RERE7AR5B2C3BF6CB2F7B6CFB2CB13C4BC2B2CF2C5B2FC3B4C3B8C2B4C7B4C4BF4C2BD2F13DFG3N2M2LGNGKJQU2HS4H.H.H.H",
        "K.K.3K2JQ6HG3N2G3LGFB21C8BC2FC5BF3C2B4CF2B7C2F2B3C7BC3BC3B2F3C2B11DF18DA2E6AE3A2F5AER2E7AF7A2R2FA5E3AD5B2C3B2F4C2BF7BG3LG2M2LG2JISJ5KJHI.H.H.H.H3.I3.I3.Q.J.K.K.K2J.12JGLG2M3L2GC3BC3B2F3C2B11DF18DA2E6AE3A2F5AER2E7AF7A2R2FA5E3AD5B2C3B2F4C2BF9BFB21C8BC2FC5BF3C2B4CF2B7C2F2B3C7BC3BC3B2F3C2B11DF18DA2E6AE3A2F5AER2E7AF7A2R2FA5E3AD5B2C3B2F4C2BF9BFB21C8BC2FC5BF3C2B4CF2B7C2F2B3C7BC3BC3B2F3C2B11DF5DG2N2M2L2GNGKJ2I10H.H.",
        "3.K.K.P2JHI4HG2N2M5GCB2CB6CB12C3B2C4BF2C7B8C3B6C2F2BF3C9B3C3BF2CB2C30DAE10AERFRE5A2E8A2E6AR2F2EF2E4A12BF2C6B4C3BG3LG3LGJ2PU2J4K.Q.I23.K.K.K.J.J.9JGLGM4L2G3B3C3BF2CB2C30DAE10AERFRE5A2E8A2E6AR2F2EF2E4A12BF2C6B4C4BCB2CB6CB12C3B2C4BF2C7B8C3B6C2F2BF3C9B3C3BF2CB2C30DAE10AERFRE5A2E8A2E6AR2F2EF2E4A12BF2C6B4C4BCB2CB6CB12C3B2C4BF2C7B8C3B6C2F2BF3C9B3C3BF2CB2C17DGN2ML4GNGKJQH3I2H.H.H.H.H",
        "P.J.2J3K2J3S2HGN3M2G2NG2BC2B6CB12C5BC3B3C9B8CBCB6C3B3CBCBC5B3C7B31D13A2EAE22AE5A4E4A12B2C7B6C2BG2LGL3G2PQSU2J3KJIU.I.H.H.I.I3.I3.I.I.J.K.3K.6KP5JPKGL2G4LG4B3C7B31D13A2EAE22AE5A4E4A12B2C7B6C4BC2B6CB12C5BC3B3C9B8CBCB6C3B3CBCBC5B3C7B31D13A2EAE22AE5A4E4A12B2C7B6C4BC2B6CB12C5BC3B3C9B8CBCB6C3B3CBCBC5B3C7B19DGM3GN2ML2GKJHUH2I5H.H.H.",
        ".J.P.J.3K3J3HG3MLG3NG5B6CB12C11BC3BC4B9C3B5CBC3B4C16B30DC4E10A2EAE11AE4A3E12AE4A14BC6B7CB2GL2G2NGP2SIUIJ3K2J.I.I19.K.K.K.K.K.11K3GN5G13B30DC4E10A2EAE11AE4A3E12AE4A14BC6B7C6B6CB12C11BC3BC4B9C3B5CBC3B4C16B30DC4E10A2EAE11AE4A3E12AE4A14BC6B7C6B6CB12C11BC3BC4B9C3B5CBC3B4C16B19D4G2N2M2L2GK2JUH2I4H.H.S2.",
        "P.S.H.PJ2K2P2JIHG2ML2G2NMGCB17CB4C7B9C6B18C4B9C4BCBC2B29D2C5E10A3E15A2EA2C16A3C5BCBC8BC4B5C3G4NGHS3HQJ3KPJSIH.H.H.H3.I3.H3.J.P.K.K.4J11KGLG5N2G4C4BCBC2B29D2C5E10A3E15A2EA2C16A3C5BCBC8BC4B6CB17CB4C7B9C6B18C4B9C4BCBC2B29D2C5E10A3E15A2EA2C16A3C5BCBC8BC4B6CB17CB4C7B9C6B18C4B9C4BCBC2B19DGMG2N2M3LG2KPJ2U5H.H.H.H.",
        "3.H.H.P.3KP3JGM2LG2N2MG8CBCBCB6CB2F2C5BF12CF4BR5CDBC3B6C5B2F5C2BFC4B7DF17DF2DAECEAE2F6A2EF2AE9AF4AF6AC2A5E6AEA2F2C5BF3C7B2CF4BRBG2LG5NGS3HQ2J2K.J.S.H.H19.J3.P.J.J.2J6KJ2G4N2MG4C2BFC4B7DF17DF2DAECEAE2F6A2EF2AE9AF4AF6AC2A5E6AEA2F2C5BF3C7B2CF4BRB9CBCBCB6CB2F2C5BF12CF4BR5CDBC3B6C5B2F5C2BFC4B7DF17DF2DAECEAE2F6A2EF2AE9AF4AF6AC2A5E6AEA2F2C5BF3C7B2CF4BRB9CBCBCB6CB2F2C5BF12CF4BR5CDBC3B6C5B2F5C2BFC4B7DF12DGLGN2M4LG3K2JU4H.S.H4.",
        "H.H.HSQ2PJ4K2JG2LG2N3MGCB6CBCF4B3CB3F2C6B11C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F14D3EFRA5EA3FR4A6E7AE2F2A2EAE5AR2A3EF2E5AE2F3C4B3CB3C5BC2F5BG3LG4NGS4HUQ2J3K2JHIS.H.S.I3.H3.S3.K.J.P.S.S6PJP3K2J2G3N3MG3C3BC4B7D2F14D3EFRA5EA3FR4A6E7AE2F2A2EAE5AR2A3EF2E5AE2F3C4B3CB3C5BC2F5B3CB6CBCF4B3CB3F2C6B11C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F14D3EFRA5EA3FR4A6E7AE2F2A2EAE5AR2A3EF2E5AE2F3C4B3CB3C5BC2F5B3CB6CBCF4B3CB3F2C6B11C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F11DG2LG2M4L2GJ3K2J5HSH.H.S.",
        ".H.I.I.SP2J3KPJG2LGN3M2LG2C7BC2B2C4BCF2BC5BC2B9C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AE2FE13A3EAEAE4AE8B5CB3C4BC2F4BG4LG3NG7H2SJP2K.J.H.H.H19.S.H.Q.2HQISJ3KJPG3N3MLGBC3B2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AE2FE13A3EAEAE4AE8B5CB3C4BC2F6B4C7BC2B2C4BCF2BC5BC2B9C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AE2FE13A3EAEAE4AE8B5CB3C4BC2F6B4C7BC2B2C4BCF2BC5BC2B9C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F8DA2DG3LG5LGSJP3K2JS.H.I.I.H2.",
        "H.H.I.2HSUJ5KGL2G3M3LGC2BC2B3C3B2C4B3C5B3CB23C9B3C3BEA3D3B3C2B17DR11A3EAE5AR4A3EA3EAE5AEA2E13A6ECB4C8B3C10B5C2BG4LG3NG8HIHJP3KJ.S.S.H3.H11.P.S.Q.5HI2SJ3KJ2G2N3M2L2G3B3C2B17DR11A3EAE5AR4A3EA3EAE5AEA2E13A6ECB4C8B3C10B5C4B3C2BC2B3C3B2C4B3C5B3CB23C9B3C3BEA3D3B3C2B17DR11A3EAE5AR4A3EA3EAE5AEA2E13A6ECB4C8B3C10B5C4B3C2BC2B3C3B2C4B3C5B3CB23C9B3C3BEA3D3B3C2B17DR4AG3LG4L2GSIJP3K2J2SH.I.H.H.",
        "3.I.I.H.UJ5K3G3M2L3G4C7B3C4B3C5B3CB23C10B2CB3E3A3EB2C2B18D18AE12A3EAE7AE12A2RDC3BC3B3C7B3C12B3C3B10G8HQUS.P.K.J.J23.H.H.H.I2SJ3KJ3G3M3L2G2EB2C2B18D18AE12A3EAE7AE12A2RDC3BC3B3C7B3C12B3C5B6C7B3C4B3C5B3CB23C10B2CB3E3A3EB2C2B18D18AE12A3EAE7AE12A2RDC3BC3B3C7B3C12B3C5B6C7B3C4B3C5B3CB23C10B2CB3E3A3EB2C2B18D5AG2L8GQHSJP2K.J.J.I.H4.",
        "H.H.2I3HU2J4KGN2GML2G2MG5C5BCB2C2B5C9B10C3B10C4B2C3BC8A2E4A20DEAE52A2E3DC3BC4BC6BC2B2C9B3C6BG2M2LG2N2GH3IHS5HUJ3K.J.J.J.I11.K.P.H.H.4HS2HQ2J2KG2N9G4A20DEAE52A2E3DC3BC4BC6BC2B2C9B3C8B7C5BCB2C2B5C9B10C3B10C4B2C3BC8A2E4A20DEAE52A2E3DC3BC4BC6BC2B2C9B3C8B7C5BCB2C2B5C9B10C3B10C4B2C3BC8A2E4A20DEAE3A4G4M3G2IQIJ3KP3J.J.H3.",
        ".H.I.I.2HU2J4KG3N3G3MG5C6BCF13B2C2B2C2B3CFC4B7C7B3C2BF8A2E3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF5A2E6A2E3D3C3BF3B4C3BCBC11BF8BGM3LG3NGH3I7H.J.P.K.K.J19.H.H.H.2HIHQ2J2KGNMG2N3M2LG3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF5A2E6A2E3D3C3BF3B4C3BCBC11BF9B8C6BCF13B2C2B2C2B3CFC4B7C7B3C2BF8A2E3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF5A2E6A2E3D3C3BF3B4C3BCBC11BF9B8C6BCF13B2C2B2C2B3CFC4B7C7B3C2BF8A2E3A4E5AEOF8D7AGMG4M2LG3I2Q2JP2K.K.J6.",
        "H.H3I3HU2J4KG4NG4MG6C5B2CF2CBC6BCBF10B2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E6A3E4AE4D3BC4BF2B4C3B3CF10B2F3C4BG4LG3NGH3I6H2Q.P.K.K.K.P3.U11.P.H.H.H.3HIHQ2J2KG2MGN3M3LG2A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E6A3E4AE4D3BC4BF2B4C3B3CF10B2F3C5B9C5B2CF2CBC6BCBF10B2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E6A3E4AE4D3BC4BF2B4C3B3CF10B2F3C5B9C5B2CF2CBC6BCBF10B2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR7AGLG3M3LG4IQJP6K.P.J.U.",
        ".H.H.HUIH2JP2K3JG2NMG4MGB4CBC5B4C2BF4B2C3FC3B5C5BC15BCR2A2E10AR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F14A3E10D13BF4B2C3F11B2CB3CG5LG3NG4I4H3I.J.K.K.J23.H.H.4HQ2J2KJGLG3M4LGAR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F14A3E10D13BF4B2C3F11B2CB3C6B4CBC5B4C2BF4B2C3FC3B5C5BC15BCR2A2E10AR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F14A3E10D13BF4B2C3F11B2CB3C6B4CBC5B4C2BF4B2C3FC3B5C5BC15BCR2A2E10AR3FR7AE4A2O2E6A2EA2G2M4LGI3HSJ2K.K.P.K6.",
        "7HI2J3K2J2PGN2MLG3MLG8C4B3C8BCB2F3B3C3BC3BF3C8B3C2BE3AE2A2E8AE2F13AF10ADA2ER3AE4A2E2AE3A2EA2F13AFAR11D6BC11B3C2F12BCF3CG4LG3NMG4I4H3I2JK.K.J.J.K.K3.J7.J.Q.H.H.7HSQJ2KJGL2GM4LG3AE2F13AF10ADA2ER3AE4A2E2AE3A2EA2F13AFAR11D6BC11B3C2F12BCF3C6B8C4B3C8BCB2F3B3C3BC3BF3C8B3C2BE3AE2A2E8AE2F13AF10ADA2ER3AEA6GAE3A2EA2F13AFAR11D6BC11B3C2F12BCF3C6B8C4B3C8BCB2F3B3C3BC3BF3C8B3C2BE3AE2A2E8AE2F13AF10ADGLGM5LGI3H2J3K2J.J.K.K3.",
        ".H.H.2HQ2J2K2J3PG2M2LG2M2LG4BC2F6B2C10BC5B4CBC2B3C9B4C2F3E15AR17AE7A4E2F17AE2AE6A2E5AR12DB2F15B6C13B4CG3LG2N2MG4I4HI.H.K.K.J.S.J19.H.H.H.5HSJ3KG2LG5LG4AR17AE7A4E2F17AE2AE6A2E5AR12DB2F15B6C13B4C9BC2F6B2C10BC5B4CBC2B3C9B4C2F3E15AR17AE7A4E2F4GL2G3M10GE6A2E5AR12DB2F15B6C13B4C9BC2F6B2C10BC5B4CBC2B3C9B4C2F3E15AR17AE7AEGLG6LGI3HJ3K2J.S.J6.",
        "H.4HQ2J3KJ3P2SG4LG4LG4C3F6B8C4BCF9C2B2C3B6CB3CO3FE7AE10AF2AE21AEAE3F3AE4AE10AFA2E5A3ER14DB3F2B4C8B3C2BFC3B5C3B5CGL2GNG3MG5H3IHISJ.K.J.S.I.J.K.K7.K3.H.I.H.I.3I3HU2J2KG2LG5LG6AF2AE21AEAE3F3AE4AE10AFA2E5A3ER14DB3F2B4C8B3C2BFC3B5C3B6C4B5C3F6B8C4BCF9C2B2C3B6CB3CO3FE7AE10AF2AE21AEAEFGM3L4GM3LGN3M3L4G5A3ER14DB3F2B4C8B3C2BFC3B5C3B6C4B5C3F6B8C4BCF9C2B2C3B6CB3CO3FE7AE10AF2AE21AGLG6LG2IQUJ3KJ3SH.J.K.K.",
        ".H.H.Q3J2KPJ2P2SHG4LG2L3G2CB2CF2BC5BF6C4B2C3B6C3BC3B5C3BEARAF2AE5AF6AE7AE8A2E11A4EFR2AE4AFE2A3E5AEA4E3A3E15DCBF2C2B4CF6B2C3B2C3B6C2B5C2G4N4G5H3IH.J.K.K.H.H.S.J19.H.I.2I3HU2J2KG2LG5LGAE7AE8A2E11A4EFR2AE4AFE2A3E5AEA4E3A3E15DCBF2C2B4CF6B2C3B2C3B6C2B6CBC2B3CB2CF2BC5BF6C4B2C3B6C3BC3B5C3BEARAF2AE5AF6AE7AE8A2E11A2E2GM2L4G2N3GLG3M5LG2N2G3A3E15DCBF2C2B4CF6B2C3B2C3B6C2B6CBC2B3CB2CF2BC5BF6C4B2C3B6C3BC3B5C3BEARAF2AE5AF6AE7AE8A2E11AGLG7LGIQ2J3K.S.H.U6.",
        "4HU3J2K2J2PQ3IG4L2G3N2GCBCBC7B2F6C4B2C4B2C2FC7B4C3DE7A2E3A2F12A2E4A2F3AE15A3E4AEA2FE8A2EA2E3AEF3AE15D2B7CB2FC5B2C3BCBC4B2F10CG4NMGNG5H4IQJP2K.JHI.I.I.Q.J.P.K.K.K.Q.H.I.H.5I3HU2J2K10G7A2E4A2F3AE15A3E4AEA2FE8A2EA2E3AEF3AE15D2B7CB2FC5B2C3BCBC4B2F11C3B3CBCBC7B2F6C4B2C4B2C2FC7B4C3DE7A2E3A2F12A2E4A2F3AE12A3GML2GNMG4NM3G2M3L5GN2M7G14D2B7CB2FC5B2C3BCBC4B2F11C3B3CBCBC7B2F6C4B2C4B2C2FC7B4C3DE7A2E3A2F12A2E4A2F3AE11AGL10GIHJ3K2JIHSH.I.U.J.",
        ".H.Q2JP2K2JP7H4G6N2G11BF4C9B5C2F2CBC3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E14AE6A2EF2E7AEAE3A2EA2F3A16DC9BFC11BCBC3B2F6C3B2CG3N2MGNG5H3IQ.J.K.J.Q.H.H.H.H15.H.H.H.6H2J2K2G6NMG4A3E5A2FE2A3E14AE6A2EF2E7AEAE3A2EA2F3A16DC9BFC11BCBC3B2F6C3B3C17BF4C9B5C2F2CBC3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E10A6G2N2MG3N2M2LGML3G3NM2GM5L2GNG13DC9BFC11BCBC3B2F6C3B3C17BF4C9B5C2F2CBC3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E10A3G4N2M3GI2J3KJSQ.H.H6.",
        "H.Q3J2K2JPS7H3G6NM2G10B2C2B6C5B4CBF3C2BC5B2CDFRE10A2E11AF2E6AF2E7AE4AFE12AEA2E8AF2E4A2EF3E11DF4DC10B2C8BFC3BC3BF2B5CBC2BCG2N3MGNG5H3IQJP2KPJS.Q2H.H.H.S.H.J.K.K.Q.H.H.11H2J2K2G5NMG4AF2E6AF2E7AE4AFE12AEA2E8AF2E4A2EF3E11DF4DC10B2C8BFC3BC3BF2B5CBC2B2CBF14B2C2B6C5B4CBF3C2BC5B2CDFRE10A2E11AF2E6AF2E7AE4AFEG3LG3N3MG2N2M3L3G5N2MGN2G2L2G4NG6DF4DC10B2C8BFC3BC3BF2B5CBC2B2CBF14B2C2B6C5B4CBF3C2BC5B2CDFRE10A2E11AF2E6AF2E7AE4AFEA2G4N3ML2GQJP2KPJIQ3H.H.I.I.",
        ".U.J.2K2JP2HSHS5H2G5N2MGNG9B3C2BCB4C4B3C8B3C2F2BCR14A4EAE5A4E5A5E3A2E2FE5AE14AEAE6A3E4A2ER3E5D2F9D11B3C12BC8B4C2F2BGN3MLGNMG7H2JK.K.U.H.H.H.S15.H.H.H.H.4H2Q2J2K2G4N2MG3A4E5A5E3A2E2FE5AE14AEAE6A3E4A2ER3E5D2F9D11B3C12BC8B4C2F2BCBC14B3C2BCB4C4B3C8B3C2F2BCR14A4EAE5A4E5A5E3A2E2FE4AG4LG2N3MLGN2M4LG6N2M2G2NM2G5NMG2F9D11B3C12BC8B4C2F2BCBC14B3C2BCB4C4B3C8B3C2F2BCR14A4EAE5A4E5A5E3A2E2FE5AE2G3N3M2LGH2J3KJU.U.H.H.H4.",
        "4JP2KJP12HG4N3MGNMG8B3C5B3C13BC2BC3FB2E8AEAED3A6E5A4E3AEA5E4A3FE5AE7AE8AE6A6E3AEA2E4D3F8D12B3C22B2C3F3BG2M2LG2MG3HI2HSJP3KJS7H.H.H.U.H.J.K.Q.H.H.H.8H3JKGLG3N3MG3A4E3AEA5E4A3FE5AE7AE8AE6A6E3AEA2E4D3F8D12B3C22B2C3F4B2C13B3C5B3C13BC2BC3FB2E8AEAED3A6E5A4E3AEA5E4A3FE2A2G5LGN3M2LG2M4L6GN3MG2N3MG4N3MGF8D12B3C22B2C3F4B2C13B3C5B3C13BC2BC3FB2E8AEAED3A6E5A4E3AEA5E4A3FE5AEGL2N3M3LGSJP3KJ2HU4HS.H.H.",
        ".J.K.K.IU3HS6I3HG2N3MLG3MG7BCF2C6BC6BC5B5C4F2E14A3EF3AEA8E2AE5A3E2A4F5AE13AF21AEO3D4F7D11BCF2C5BC6B3C9B4F2BGM3LG2MLGH2IH2SJ3KJ.H.H.H.H.H.H15.H.H.H.3HSU3JKGLG2N3M2LG7E2AE5A3E2A4F5AE13AF21AEO3D4F7D11BCF2C5BC6B3C9B4F3BC14BCF2C6BC6BC5B5C4F2E14A3EF3AEA8E2AE5A3E2A4F3G6LG3M3LGM5GJ5H3GLGN3MLG3N3MLG2F7D11BCF2C5BC6B3C9B4F3BC14BCF2C6BC6BC5B5C4F2E14A3EF3AEA8E2AE5A3E2A4F5AEGLG3M4LGSJ3K2J3H.H.H.H.H2.",
        "K.K.K.JQUI3H6I4HG3M2LG2MLG7B4CBC11BFBC3B2F4C2FC2E14A2E4A2EA3EA6EF2RA2E2F3EA2F3E23AE8AEF5R2F4D2F7D2C11BC14BCF5C2F4B2F2BCG4LGM2LGH2IHUJP2KJ2Q8H.H.H.H.Q3.K3.H.H.7HSU3JPKGLGN3M3L2GEA6EF2RA2E2F3EA2F3E23AE8AEF5R2F4D2F7D2C11BC14BCF5C2F4B2F2BC2B3C11B4CBC11BFBC3B2F4C2FC2E14A2E4A2EA3EA6EF2RA2E2F3EAF2GL2G6LG2M3L3GP2KJ2Q8H3G2M2LG2N3M3LG7D2C11BC14BCF5C2F4B2F2BC2B3C11B4CBC11BFBC3B2F4C2FC2E14A2E4A2EA3EA6EF2RA2E2F3EA2F3E3AG2LG2M4LGSJP2KJ2Q6H.H.H.H.",
        ".K.K.J.I.4H6I4H2GM3LGM3LG6B6CF9BC2F4B2F6CR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA2R2AE2A2FE16AF2E8AE2F4R2F11D2F2C16BF6C3BC2F4C2F7B2CBG3LG4LG4QJ3KJ2QH.3H.H.H.H.H15.H.H.H.S3J3K12G3A5E2FR3A2F3EA2R2AE2A2FE16AF2E8AE2F4R2F11D2F2C16BF6C3BC2F4C2F7B2C2B2F2C10B6CF9BC2F4B2F6CR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA6G6L2G3L2GUJ3KJI12H2GL2GN3M4LG5D2F2C16BF6C3BC2F4C2F7B2C2B2F2C10B6CF9BC2F4B2F6CR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA2R2AE2AG3LGM4LGIUJ3KJI6H.H.H.H.H",
        "K.K.J.S.16H3G2LG4L2G6B6C9B4C3BF4BCBC3A2E2F18AE8A3E4ARF10A2E2F2R8AE5AEAF2E7A3E4AF12D2F2C16B5CBC5B5CF9BCB6G4LG3J3KJSHI8H.H.H.H.U.J3.K.J.Q.U.2H2SH3JP3KG2N2G2N3MLG6A3E4ARF10A2E2F2R8AE5AEAF2E7A3E4AF12D2F2C16B5CBC5B5CF9BC2B2F3C10B6C9B4C3BF4BCBC3A2E2F18AE8A3E4ARF4A2G4NM11G3J3KJSHU4HS8H3G3M5L3G3D2F2C16B5CBC5B5CF9BC2B2F3C10B6C9B4C3BF4BCBC3A2E2F18AE8A3E4ARF10A2EG3LG4L2G2J3KJSHU4HS3H.3H.",
        ".K.K.U.H.H.14HGL8GMGC5B5C8B5C11B3A2E2FE6AE4A2E4AE10A2E4A3E9AE2FR8AEO18A3EA2E13DFR2C17B7C8B3C6B3CBGL2G2N6G5KJSIQ7H.H.S15.J.U.S.U4J4KG3NGN3M2LG8A2E4A3E9AE2FR8AEO18A3EA2E13DFR2C17B7C8B3C6B3C2B2F2C6BC5B5C8B5C11B3A2E2FE6AE4A2E4AE10A2E4A3E2AG4N2MG4NM3GJ7KJHSU4HQ5HQ4HS4G4LGML2GDFR2C17B7C8B3C6B3C2B2F2C6BC5B5C8B5C11B3A2E2FE6AE4A2E4AE10A2E4A3E9A5GN5G6KJHSU3H.Q2H.H.Q.H",
        "J.K.K.H.H.15HG2L2G5N2GCB2C2B8C5B6C8BCR4AE6AF8AE9A3E4AE3AE6A3E2ARE3R3AF3AEBE13A2E6A3EDF12D5CF4BC9B6C10B3C5B3C2B2G5NMG2NG4K2J2H3S7H.S.H.J7.K.K.J.J.4J4K2JG2NMG3M2LG3A3E4AE3AE6A3E2ARE3R3AF3AEBE13A2E6A3EDF12D5CF4BC9B6C10B3C5B3C2B3C3BF3BCB2C2B8C5B6C8BCR4AE6AF8AE9A3E4AE3AE4AG4N3MG3N2MG10K2JSUS8HU3H2S2JKG2N9GD5CF4BC9B6C10B3C5B3C2B3C3BF3BCB2C2B8C5B6C8BCR4AE6AF8AE9A3E4AE3AE6A3E2A2G5NG3NG6K2JSUS5H.2HU.H.",
        "7.I.I.H.H.H.8HJGLG6NMGB3C3B8C4B6C8BOAR5AE4AEF7AE2A3E4A4E13AEAE11ARF2AEO2E5AE6A3E3AR3E15D3C2BCFC10BC2B3C3B4C5B3C10BCG4N2MG2NG4K3J2S2HSH.H.I.U.J15.J.J.2J4K2JPGN2MLGM3LG3A4E13AEAE11ARF2AEO2E5AE6A3E3AR3E15D3C2BCFC10BC2B3C3B4C5B3C10B5C2BF2CB3C3B8C4B6C8BOAR5AE4AEF7AE2A3E4A4E12AG3N3MLG2N2MG11K3JSI10HS4JP2KG3MLG5NG3C2BCFC10BC2B3C3B4C5B3C10B5C2BF2CB3C3B8C4B6C8BOAR5AE4AEF7AE2A3E4A4E13AEAE3AG5NMG2NG7K3JSI.H.H.H.H.H.J",
        "P.J.K.J.S.H.8HSHIQ3J2G5N2MGB3C4BC2F4C3F2B5C3BC3B2E2F11AE8A2ER2F4A3FE14AE2FR9A3E4RAEA3E2F4A3F16D2F4D2B2C2B3C8B2C2F4C3F4C7B3C2B2FBC3BG3N2MLG3NG2J2K3J3H2I2HSQH2J.J.K.J.J.J.K.K.K.8KJ3PG2M2LG4LG3A3FE14AE2FR9A3E4RAEA3E2F4A3F16D2F4D2B2C2B3C8B2C2F4C3F4C7B3C2B2FBC3B2CB5C2B3C4BC2F4C3F2B5C3BC3B2E2F11AE8A2ER2F4A3FE11AG3N3MLG2N2MG11J2K3JS6HSHQ5J2K3JGM2LG6NG2C2B3C8B2C2F4C3F4C7B3C2B2FBC3B2CB5C2B3C4BC2F4C3F2B5C3BC3B2E2F11AE8A2ER2F4A3FE14AE2FRG5N2MG2NG6J2K3JS6HS.Q.J.",
        "5.K3.H.H.H.7HI3JP2G4N2MLGB2C5B3F4CE2F3BFCBC3BC3B2E3FE8A2E3AE3A3E3F2R2A3FE2AF7AE2A2E3FR5AEA2EAREAEAR4E3F4D3F3DF12D3FDC3B2C3B2C8BC3F3CB3F3CF6B4C2B3F2C2BCGN2M2LG3NGP2JKP3JH3I2S.J.J.P.K3.P3.P3.K.K.K.4KJ3PSGM3L2G2LG2R2A3FE2AF7AE2A2E3FR5AEA2EAREAEAR4E3F4D3F3DF12D3FDC3B2C3B2C8BC3F3CB3F3CF6B4C2B3F2C2BC2B3C4B2C5B3F4CE2F3BFCBC3BC3B2E3FE8A2E3AE3A3E3F2R2A3FE2AF7A2G2N3M2LGNM2G3J8P2JKP3JHI2HSU5JP2KPJ4PG2LG5NMG2C3B2C8BC3F3CB3F3CF6B4C2B3F2C2BC2B3C4B2C5B3F4CE2F3BFCBC3BC3B2E3FE8A2E3AE3A3E3F2R2A3FE2AF7AE2A2E3FG4N3MGNG6P2JKPJ.J.I.H.U.J.J.P",
        "2.P3.K.J.H.H.HI3H2S4J2PJG3N2M3LG3B3CB2F4BCBFC9B2C2BEA2E2FE3AE3AER4E5A2E2F4AEAFEAEAE6AE4A2E2F8A3EA2E6DO2F6DF18DEF2D4B7C7BC2F3CBCBFCB3C6B2C5BEFC3B2CGM3LG2N2M4G2K3JS3QS3J.K.K.J.P.P.P.P.J.8K2J2P2SG3L2G3NG3AEAFEAEAE6AE4A2E2F8A3EA2E6DO2F6DF18DEF2D4B7C7BC2F3CBCBFCB3C6B2C5BEFC3B3CB2C7B3CB2F4BCBFC9B2C2BEA2E2FE3AE3AER4E5A2E2F4AEAFEAEAE6AEGMG3M3LGMG3J4PH3S3HIJPK3J5S3J5KJ5PG2LG4N2MLG7C7BC2F3CBCBFCB3C6B2C5BEFC3B3CB2C7B3CB2F4BCBFC9B2C2BEA2E2FE3AE3AER4E5A2E2F4AEAFEAEAE6AE4A2EF2G3N3ML2GPH3S3HIJPK3J.3S.J.J.K.",
        "11.H3.H.2HUQ3J2K2JG2N2M4L2G2B3C8B3C9B3C2EA5E8A3FE2AE2A3ER2E2A3E6A2E3A2EB2E14A3F39D3B5C3FC8B7C20B3C3B3CG2L2GN3M3LGJ2K9J.K.K.J.P7.P.P.K.4KPJ2P2SHG2L2G3N2MGA3E6A2E3A2EB2E14A3F39D3B5C3FC8B7C20B3C3B5C3F5B3C8B3C9B3C2EA5E8A3FE2AE2A3ER2E2A3E6A2E3AEG2M2GM3L3G3J2P3S5H.S.I.K.J.J.J.J.P.3K2J2P3S2H6G2ML3G2C3FC8B7C20B3C3B5C3F5B3C8B3C9B3C2EA5E8A3FE2AE2A3ER2E2A3E6A2E3A2EB2E4AGL9GS6HS2I.K.J.J.J3.P4.",
        "4.J3.J.J.S.H.SH5J2P4JG2M5L2G2B5C8BCB2C7BCR4AE9AEARFR2E8A2E4AE6A2EA7E13A2DF40D3B5CBF2C8B7C7B3C4BC5B3C3B3C6G2M4LGQJ2K6J4KJ.3P.S.H.S.S.SIPJ5K2JPSIHU3G4N2MG4AE6A2EA7E13A2DF40D3B5CBF2C8B7C7B3C4BC5B3C3B6CF2C4B5C8BCB2C7BCR4AE9AEARFR2E8A2E4AE6A2EA2EG2ML4G2L2G4J2PH2S9HQJK.6J4KJ4PISQH2S2GN5GN2MG2CBF2C8B7C7B3C4BC5B3C3B6CF2C4B5C8BCB2C7BCR4AE9AEARFR2E8A2E4AE6A2EA7E3AG2L4G2NMG2S9HQJK.J.J.J.K.K.J.",
        "13.J.J.J.3J2P5J2G4L2G2NG4B3C9B2C4BCBC16AE2A2E17AE7A8E6A2EAEAE44D2B3C3BC16B4C6BCBC14B3C2BG3M8GQPJ2K2P5K2J.P.P.H.H3.I.H.Q.2J4K2JIU3SGNG3N3MG5AE7A8E6A2EAEAE44D2B3C3BC16B4C6BCBC14B3C3B3C8B3C9B2C4BCBC16AE2A2E17AE7A2EG2ML2G2N4G5J2PQI4H.H.S.H.P.K.P.K.K.K.J.3PS5H2SGNMG3N2M2LGBC16B4C6BCBC14B3C3B3C8B3C9B2C4BCBC16AE2A2E17AE7A8E3AG2LG4NMGQI7HS.H.P.K.P3.K6.",
        "10.J.J.J.J.6K2J2P2J2G3NG3NG4B4C8B3C2BFCB2E13AF16AR14AFE4AE8AEARF31DF13DB3CF3BC16B4C6BCFC14BCBF2BG2MLG5N2MGPJ8KJ2P3H.H.H.H.H.I.H.HISJ3K2JQ4HGMG2N3M2LG12AFE4AE8AEARF31DF13DB3CF3BC16B4C6BCFC14BCBF4B2C8B4C8B3C2BFCB2E13AF16AR14AFEGML2G2N2ML2GJ2P3JPQI2HI4H.H.S.J.K.K.K.KJ2PU2QHS5HSHG2MG2N2M2L2GBC16B4C6BCFC14BCBF4B2C8B4C8B3C2BFCB2E13AF16AR14AFE4AE4AG2LG3N2MGQI2HI7HS.J.K.K.K.K3.U.",
        "15.K.K.K.2KJ4P2JG3NMG3NG4BC2FC8B4CFC2B3E11AFAE14A2F11A2EFRE4A2ED5A3EF16D2F13DF14DBCBFB4C11B2F3B4C6BF2C4BC10BFBC2BG2LG4N2M2LGJ7KJP.S.H.H.H.H.S.I.I.H.Q.2J3KJQI3HG2MG3M3LG9A2EFRE4A2ED5A3EF16D2F13DF14DBCBFB4C11B2F3B4C6BF2C4BC10BFBC3B2C8BC2FC8B4CFC2B3E11AFAE14A2F11A2EFREG2LG2N2M2L2G3P3JPHISH.H.H.H.H3.K3.K3.P.S.H.10HGMGN2M3L2G2C11B2F3B4C6BF2C4BC10BFBC3B2C8BC2FC8B4CFC2B3E11AFAE14A2F11A2EFRE4A2ED2AG2LG2N2MGPHIS5H.H.H.P.K12.",
        "8.K3.K.K.5KPJP3SQP2JGN3MGN2MG4BF3C10BCFCB2EA2E9AEAE15AFE10A3EF7A2E7AE17DF14DF14DBC4BC13BF4B3C3BC3BF6BC10BCB2C2BGLG3N2M2LGNG6KJP4S4H.H.H.H.H.3H.H3J2KJI4HGMLG2M4LG8A3EF7A2E7AE17DF14DF14DBC4BC13BF4B3C3BC3BF6BC10BCB2C3BC9BF3C10BCFCB2EA2E9AEAE15AFE10A3EF2AGLG2N2M3LG3SQP3JPS2HI2H.H.S.H.J.K.K.K.P.S.H.12HGLGM3LGNG13BF4B3C3BC3BF6BC10BCB2C3BC9BF3C10BCFCB2EA2E9AEAE15AFE10A3EF7A2E2AG2LGN2MLGJPS2HI5H2SHSJ.K.K.K3.S3.",
        "17.K.K.JPUH2S2Q2JG3MLG3MG3BCB4C9B3CBE3AERE9AEA2E11AE10AERE4AE5A2E7AE47DBC4BC6BC2BC6B7CBC7B5C10B3C3B2G2N2M3LGNGP4K2JSHSH.H.H.H.H.H.H.H.H.H.S.J2KJI4HG3LG3L2G7AERE4AE5A2E7AE47DBC4BC6BC2BC6B7CBC7B5C10B3C7B2C3BCB4C9B3CBE3AERE9AEA2E11AE10AERE4AE2G2N2M4LGI2HQU3JPS.H.H.I.H3.H7.J3.Q.H.H.9HGLG3LG2NG6BC2BC6B7CBC7B5C10B3C7B2C3BCB4C9B3CBE3AERE9AEA2E11AE10AERE4AE5A2E2AGL2G2M2LGJP2S4H2IH.H.H14.",
        "10.K3.K.K.2JP2S4HQIPJG2M2LG2M2LG5B2C6B2F2B3CBE3A2F12AF2E5AEF3A2E8AE2F9AR2FA2E3A2E4DF8DF14D2F10D2F6D6BF7BCF2C7B5C2FC7B2C2F12BF2C3BG2M4LG2NG4KJIQ10H.H.H.H.H.H.HS2J2KJHS3HG3L4GNG6AE2F9AR2FA2E3A2E4DF8DF14D2F10D2F6D6BF7BCF2C7B5C2FC7B2C2F12BF2C5BCFC5B2C6B2F2B3CBE3A2F12AF2E5AEF3A2E8AE2F5A3GN2M4LG2I3HSP3JPSHI.S.H.H.H.J3.K.J.I.H.H.H.11H3GL2GNMG7BCF2C7B5C2FC7B2C2F12BF2C5BCFC5B2C6B2F2B3CBE3A2F12AF2E5AEF3A2E8AE2F9AR2FAE3GN5G3JPSHIH2S5H.J.K.K9.",
        "17.J.P.S3H4ISPJ5GM3LG5BC4BC2B2F5BC2A2EF2E2AR6AE3FE4AE2FE2A2E8AE2FR9AF3A2E2A2E3D3F6D2F14D2F10DF7DBC3B3F6B2FC2BC9BC2F2C6B2CF2B2C8B3F4CGM5LGNMG4KJQ6H.H.H.H.H7.H.S2J2KJUIS2H6G3NG6AE2FR9AF3A2E2A2E3D3F6D2F14D2F10DF7DBC3B3F6B2FC2BC9BC2F2C6B2CF2B2C8B3F4CBC2FC5BC4BC2B2F5BC2A2EF2E2AR6AE3FE4AE2FE2A2E8AE2FR4A2GN2M4LGS6HSPJ.P.H.H.H19.H.H.H.8HGL3GN2MGF6B2FC2BC9BC2F2C6B2CF2B2C8B3F4CBC2FC5BC4BC2B2F5BC2A2EF2E2AR6AE3FE4AE2FE2A2E8AE2FR9AF3AG2N2MG2NGP2JPIHI3H.H.H16.",
        "12.K.K.J.P.S4H3IH2SJGN3MG3L2G4BF5B2C2F5BC2A2EAE3AR6AE2FR6A2RE3AEAF5A2E2FR13A2E3AR3D2F15DF7D2F18DBC3BEF4C8BC2BF6BC2F2C4BCB2C6BC3BC2B2F3C3BG5LG2MG4KJQ9H.H.H.H.H.H.H.HS2J2K3JQ2HG2N2MG2NGF5A2E2FR13A2E3AR3D2F15DF7D2F18DBC3BEF4C8BC2BF6BC2F2C4BCB2C6BC3BC2B2F3C3B5C4BF5B2C2F5BC2A2EAE3AR6AE2FR6A2RE3AEAF5A2E2FR3AGN8G9HSJ2PI.I.H.H.H.H3.K3.J.H.H.H.14H4G3MG4C8BC2BF6BC2F2C4BCB2C6BC3BC2B2F3C3B5C4BF5B2C2F5BC2A2EAE3AR6AE2FR6A2RE3AEAF5A2E2FR12AG2N3MG2NGSJ2P3I6H.H.H.K3.J7.",
        "17.U.S.H.2H3I2HSJG3M2L5G8BC3B2C5BC2A2E5AF8AR14A2E6A2ER13A3FERA44D3F2DBC3B3C4BC6BCB2C7B4C11B3F8B3CB2CBC6G2MLG3KJQS5H.S.H.H7.H.H.S.JP2K3JSHSG2MLG2NGE6A2ER13A3FERA44D3F2DBC3B3C4BC6BCB2C7B4C11B3F8B3CB2CB5C8BC3B2C5BC2A2E5AF8AR14A2E6A2ER4AG2N2G4MG8HS.J.P.I.H19.H.H.H.11HG2N2GMLGC4BC6BCB2C7B4C11B3F8B3CB2CB5C8BC3B2C5BC2A2E5AF8AR14A2E6A2ER12AG2N3ML3NGS2JP3IH.S.H.H.H14.",
        "14.K.J.H.11HQG2M2LG3NMG2BF7B4C5BC8AE6AE16AFE8AE7AR3AE2A2FR3E19DF24D2F3D3C2B4C5BC5BF7BC2BC6B2C5B2FC5B2C2BC2B2C2BG4ML4G3KJQ7H.H.H.H.H.H.H.H.HS3J3K3JUG2M2LGNMG8AE7AR3AE2A2FR3E19DF24D2F3D3C2B4C5BC5BF7BC2BC6B2C5B2FC5B2C2BC2B2C2B4C2BF7B4C5BC8AE6AE16AFE8AE5AG2NMG3MLGI6H4IJ.Q.I.H3.H11.H.I.I.H.HI8H2IG3N4G2C5BC5BF7BC2BC6B2C5B2FC5B2C2BC2B2C2B4C2BF7B4C5BC8AE6AE16AFE8AE7AR3AEAGN3MLG3NG2I2JQ2I4H.H.I.I13.",
        "19.H.H.H.6HQGM2LG3N2MG2BC7B5C6D14AE7AE5AE19A2R9A2EO11DF37D5CB3C3B4C9BCB2C6B6C4B3C5B2C4B3CF2BG2M2LG2NG3KJQ6H.H.H.H.H7.H.S3J4KP2JGM3LG2MG15A2R9A2EO11DF37D5CB3C3B4C9BCB2C6B6C4B3C5B2C4B3CF2B3C2BC7B5C6D14AE7AE5AE17AG2N2MG2MLGHI6H.I.Q.Q.Q23.H.H.I.7H2IG2N2MGMG2C3B4C9BCB2C6B6C4B3C5B2C4B3CF2B3C2BC7B5C6D14AE7AE5AE19A2R6AG2M2LG3NGI3QJQHS.H.H.H16.",
        "12.U3.J.H.12HG2LG3N2MG4C7B2CB5DO2F14AE8AFE22AE2FAE8AE12DF24D2F11D4C3B2C3BF3C5BC3B4C6BCB2F2C4B2C6BC2BC5BF2BGM3LG2NG3KJ5HSH2SH.H.H.H.H.H.H.2S3J5KPGM4LG2MLG13AE2FAE8AE12DF24D2F11D4C3B2C3BF3C5BC3B4C6BCB2F2C4B2C6BC2BC5BF2B6C7B2CB5DO2F14AE8AFE20AG2N2MLGM2LG2I8HI.I.U.U.H.I3.I11.H.I.S.HI9HIGN2MLG2MGC3BF3C5BC3B4C6BCB2F2C4B2C6BC2BC5BF2B6C7B2CB5DO2F14AE8AFE22AE2FAE4AGM3LG2NMG3IHUJU3HI2H.I.I.K11.",
        "17.I.S.H.5H2SHSGLG3N2MLG5C6B2C6DOFD8A3E11AEAE11A2E6AE2AEFA2E2AE3AEAE15D2F20DF12D2BC8BC13B4C5BC2BF17BC2BC6BG4LG2NG3KJI4H.H.H.H.H.H.H.H.H.H.3JP6KG5LGM2LG2A2E6AE2AEFA2E2AE3AEAE15D2F20DF12D2BC8BC13B4C5BC2BF17BC2BC6B2F5C6B2C6DOFD8A3E11AEAE11A2E6AG2N2M2LG3LG7HS2H.S.H27.S.H.10HGM2LG2MG3BC13B4C5BC2BF17BC2BC6B2F5C6B2C6DOFD8A3E11AEAE11A2E6AE2AEFA2E2AEAG4LGN2MGH2SHS2JU.I.H.H.I14.",
        "14.J.J.U.H.10H3G2N2M2LG5C5BDF8DOD5E4A2EAE3AF5A2E15AF4AR2AEAE2AEAE5A16DR12DF21D3BCBF3B3C16BF2B4CBC6BC4BCB4CBCB4C3BG5LG2NG3KJS2H3I2H.H.H.H.H.H.H.HS3JP3K3J2G5L5G5AF4AR2AEAE2AEAE5A16DR12DF21D3BCBF3B3C16BF2B4CBC6BC4BCB4CBCB4C4BF6C5BDF8DOD5E4A2EAE3AF5A2E15AF4AGN2M4LG2LG8H3IHS.S.J.H19.H.H.11HSHG3LG3MG3C16BF2B4CBC6BC4BCB4CBCB4C4BF6C5BDF8DOD5E4A2EAE3AF5A2E15AF4AR2AEAE2AEAEAG4LG2MLGIHSH2S2JH2I.I.H.J13.",
        "19.S.H.H.8HG2N2M3LG5C5B6DF6DE2FE8AEA2EF22AE3AF7A2FE4AR34DF7D2F7DBC2B2CFCBCBC11BC4BC2B2CFC6B2FC6BC3B2C3B2C3BG5L4G3K2JQ3H.H.H.H.H.H.H.H.Q.U.JP3KJQUHG2N5G3NG6AE3AF7A2FE4AR34DF7D2F2D20T8BC4BC2B2CFC6B2FC6BC3B2C3B2C5B6C5B6DF6DE2FE8AEA2EF22AE2AGN2M5LGLGS5H3S.I.H27.H.H.H.7HS2HG3LG4MGBC11BC4BC2B2CFC6B2FC6BC3B2C3B2C5B6C5B6DF6DE2FE8AEA2EF22AE3AF7A2FEA3G2LGMLG2I4HS.J.S.I.H16.",
        "12.H3.K.J.S12HGN2M4LG2B3C4B7D2F5DER9AF2A2E23A2E2A2FR5ARAR5ARDF9D2F20D2F16DF2B4CBCBC18B3C2F6B2C7BCF3BCBC2BC2FBG5LG2MG4KJSQ3I2HS5H.H2S2HQH3J3KJ2QISG3N2MG4NG6A2E2A2FR5ARAR5ARDF9D2F20D2F3D34T8B3C2F6B2C7BCF3BCBC2BC2F6B3C4B7D2F5DER9AF2A2E23A2EA11GJU8H3I.H.H.S3.U3.S11.H.H.14HSG3LG3M2LGC18B3C2F6B2C7BCF3BCBC2BC2F6B3C4B7D2F5DER9AF2A2E23A2E2A2FR5ARARAG2N3G2LG2I2HI2HSUJ.U.I.S.J.K11.",
        "17.K.J.H.10HG2M5LG8B9DF6D2E38A3RFR14A11D2F2DF18DF18D2B4C8BC14BCBF7BCBC2BC9BCB2CFEG3L3G3MG5K2J2U.3H.H.H.H.S.SUJ.3J2KJ3ISG3N2MLG3NG9A3RFR14A11D2F2DF17D12T8D2B4C6B12T5BCBF7BCBC2BC9BCB2CFE2BF9B9DF6D2E38AGMG4N2M3G2JS6HS2H.H.H23.U.H.H.H.H.3HSQH2JG3LG2M2L3G5BC14BCBF7BCBC2BC9BCB2CFE2BF9B9DF6D2E38A3RFR9AGN2ML4G9H.J.U18.",
        "14.S.J.J.Q.11H2G3L4G5BCB18DE6AE34A2R14A54DB4C36B3C4BC7B3C2G3NMG2MG4J2K3J4H.S2H.3H2S6J2KJU3HSG2N2M3LGNG13A2R14A29D9T16DB4C13B9T14B3C4BC7B4C8BCB18DE6AE31AGLG3N3ML2G2J2S9H.H.H.H.Q15.J.J.H.H.7HSU4J9G2NG33B3C4BC7B4C8BCB18DE6AE34A2R8AGN2M2LG2NG9HQ2J.Q.J.P13.",
        "19.J.Q.H.8HGM3G2MG7B19DE13AE15AE10AE2R14A54D5C2BC2B2C12B2C9BC5B4CB6C6BG4N2MGMGJ4PJ2KJ.U.H.I.H.H.H.S.J.3J3KJQH2IHGN2M4LGNGAE10AE2R14A25D8T21D5C2BC2B2C11B8T4BC5B4CB6C6B2C9B19DE13AE15AE8AGLG2N3M2L2G3J7H.H.H27.H.H.H.4HS5JG3ML2G3NGC2B2C12B2C9BC5B4CB6C6B2C9B19DE13AE15AE10AE2R8AG2M3LG2NG7H.H.I.J.J16.",
        "12.H.H.J.K.2J3HS7HGLG4MG7B19D2E18AE7AEAE7AE15A5E54DC4B3C5BCB2C3BC18B5C4B2C7BG3N2M2LMG6PJ2K2JSUHSH.2HSQ7JP2KJUI3HGN2M5L2GEAE7AE15A5E21D7T26DC4B3C5BCB2C3BC5B7T6B5C4B2C8B3C7B19D2E18AE7AEAE7AG2L2N3M3L2GK3JI3S5H.H.H.H.H.J3.J3.P3.P3.J.U.5HSHQ7JG2M2LG4NG2C5BCB2C3BC18B5C4B2C8B3C7B19D2E18AE7AEAE7AE13AGM4LG2NG11HJQJ.J.K.P11.",
        "17.K.J.J.2SUSI2S3HGLG4MG2BC2B2F7DF11DRFE2AE13AFR6A2EFR7AF12AF3AEFER20D2F7DF12DF4DF7D4BCF2C3B2D2CFC2B2OC2BF12BF2B2C4B4C6BG2N2M3LG2PS2HS2PJ2KJ.J.S.S.S.J.J.3JP2KJ2IS3HG2M5L2G2EFR7AF12AF3AEFER18D6T5DF12DF4DF7D4BCF2C3B2D2CFC2B2OC2BF4B6T2BF2B2C4B4C6B4C2BC2B2F7DF11DRFE2AE13AFR6A2EFR7AGLGN3M4LGPK3JQ2US2H.H.H.H23.J.J.S.S.H8J2KG3LG3N2MG2C3B2D2CFC2B2OC2BF12BF2B2C4B4C6B4C2BC2B2F7DF11DRFE2AE13AFR6A2EFR7AF12AGM4LG3NG7H2S.Q.J.J16.",
        "14.H.J.K.7JH2S3H4G3MG2BCB2F20D2FE15ARFR7A3F8A2E8AE2F3AE2AR10DF8D2F20D2F17DF8D3F2B3O2BC9BCB2FCBC4B3C7BG2N2M4LGSHS2HSQHPJ2K3J.J.J.3J.P5KJ3S4HGM3L3GNGA3F8A2E8AE2F3AE2AR10DF5D5T20D2F17DF8D3F2B3O2BC7B5TFCBC4B3C7BF4C2BCB2F20D2FE15ARFR7A3F6A5G2M4LGJP2K7JUQ.H.H.S.S.U3.J3.I3.H3.P.K.J.J.8JP5KG3LG2N3MG8D3F2B3O2BC9BCB2FCBC4B3C7BF4C2BCB2F20D2FE15ARFR7A3F8A2E8AE2FG4LG3NGQ4H4SU2J.J.K.I13.",
        "19.K.P.7JS2Q2GM2G2MGBCBC2B20D2F9AE5AEAE7A2E2FR16A2E2FE5AR41D2F27D2FBC4O5BC7B2F4C8B3C2B2G2M5L2G3H2SH2QP.K.J.J.J3.K.K.K.3KJ3S3H2GL3G4NG2E2FR16A2E2FE5AR13D6T22D2F27D2FBC4O5BC5B6T2C8B3C2BCBC3BCBC2B20D2F9AE5AEAE7A2E2FR4AG3NMGM4LGJP3K2P2J.J.J.J.H27.J.J.J.J2P8KG3LGN3MLG9D2FBC4O5BC7B2F4C8B3C2BCBC3BCBC2B20D2F9AE5AEAE7A2E2FR16A2E2FG3L3G2NMGSH2S2USJ.J.J.K16.",
        "12.H.J.K.K.7K5JG3M3GMG6B20D8A3E19AR5A2EAE9A3E6AO55DA2E2A11D2BC4ORAR3C5B5C11BCBC2B11G3I4HUQPJK.K.K.P.K.6K2JU2S4HGM2G5NMG3AR5A2EAE9A3E6AO11D5T39DA2E2A11D2BC4ORAR3C5B3C5T8BCBC5B2C6B20D8A3E19AR4AG3N2ML6GJ11K4J.J.J.J3.J.K.H3.H.H.H.Q.P.K.5KP8K2JUG2LG3M2LG10D2BC4ORAR3C5B5C11BCBC5B2C6B20D8A3E19AR5A2EAE9A3E4G2N2G2MG11J2K.H.S.H11.",
        "17.K.K.K.6KP2JG2ML2GM2G5BC20D49AE8A55DRA2E2A4EA6D3C5O4ARC4B3C13B3CBGLG4N2M2LG3I4HUHUP.K.K3.K.K.K.3KJI2S4HG2MG5N2MG22AE8A10D5T40DRA2E2A4EA6D3C5O4ARC4B3C2B5T6B3C12BC20D35AG2N2ML2G3MGJP10K.K.P.J.J23.P3.K.K.K.7KJSH10G3EA6D3C5O4ARC4B3C13B3C12BC20D49AE2AG2MG4NGLG8J.J.K3.U14.",
        "10.I3.J.K.13KG2M2LG2MG2CB4C20D11AE9A3E8AEAE12AE2A3E4AO53D7A3EA2R2A4EO2B3O2A2E4A2ERD3C10BCB4CBGLG3N2M2L2G2S7H2QPJK.K.K.K.K.4KJS2U4HGMLG4N2MLG5AEAE12AE2A3E4AO8D5T40D7A3EA2R2A4EO2B3O2A2E4A2ERD3C4B5TBCB4C6B2CB4C20D11AE9A3E8AEAG2N2M2LG4MGJ14K.K.K.K3.P3.P7.H3.I.S.Q.K.12KJHIG2MLG5MGA2R2A4EO2B3O2A2E4A2ERD3C10BCB4C6B2CB4C20D11AE9A3E8AEAE12AE2A2EGMLG3N2M2G7K2P2K.P.S.S13.",
        "15.K.K.K.8JPKGM3LG2MG2B5C17DFRDR20AEF23AEF4AE2AE2O14DF24D2F11DE3A2E2AE3AFRA3EAE6ARE7AEAFE3C9B6CBGLG2N2M3L2G9H.I.J.K.K3.K.K.K.KJUQ5HG2LG3N2MLG20AEF4AE2AE2O6D5T3DF24D2F11DE3A2E2AE3AFRA3EAE6ARE7AEAFE3C5B5T5C5BF2B5C17DFRDR20AEF11AGN2M2LG4MGJP5K4J.J.J.P.K31.K.K.K.5KJHIGM2LG5MGAFRA3EAE6ARE7AEAFE3C9B6C5BF2B5C17DFRDR20AEF23AEF4AG2LG2N3MLG8K.K.K.Q16.",
        "8.K.J.J.K.2K2J9PJGM4LG2MGF4CF2B2D2BOF10DER2DEA3E15A2EFE2AEFE5A2F2E6A4E4A3E2O15DF4DF6DRF10D2O10D2E11ARF3EAF6A2F2E8AEAE11B6CBGLGN2M3L2GI8H3SH.3K.J.J.3JP3KJI4HG4L2N2M2LGAEFE5A2F2E6A4E4A3E2O5D4T6DF4DF6DRF10D2O10D2E11ARF3EAF6A2F2E8AEAE9B4T4C6BF4CF2B2D2BOF10DER2DEA3E15A2EFE2AEFE4AG2M3LG4MGP4K2J7P.P.J.J3.J3.K7.H3.H3.Q.U.K.K.7JP3KJIHG2LG6MGRF3EAF6A2F2E8AEAE11B6C6BF4CF2B2D2BOF10DER2DEA3E15A2EFE2AEFE5A2F2E6A4E4AGLGN3M2LG7J5KJ.S.H.H3.H7.",
        "13.K.K.J.PSH3S2H2SHG4L2GMLG7C3B2C3FC13DE24A3E5A3F7A2E6AE4O27D3F20D2E14A4E7A3FE6AE3A2EC6B3CB2C5B2G2M4L2GIHIQ4H.H.J.J.K.J.P.P.P.JP2KJI4HG4LG2M2LG2A3E5A3F7A2E6AE4O3D4T20D3F20D2E14A4E7A3FE6AE3A2EC6B3C4T8B7C3B2C3FC13DE24A3E3A2GM3LG4MG5K2JPSH.H.I.S.H31.K.J.P.4PJP2KJHSGLG8MGA4E7A3FE6AE3A2EC6B3CB2C9B7C3B2C3FC13DE24A3E5A3F7A2E6AGLG3M3LGH3SUQ2J.K.K.J.H14.",
        "6.I3.K.K.K.J.PUS4HIHISIG4LGM2LGCB5C3BC2B2FC3B10DF14A2E8AEAE5AE2FE6A5EAFA5O28D2F14DF4DEAE15AEAE7AE2FE6AE3AEAE6B3CB2C2B3C2GM4LGMGIUI4HIHQ3J2K.J2P.6PJ3KJI2SG5LGM3LG2AEAE5AE2FE6A5EAFA5OD4T23D2F14DF4DEAE15AEAE7AE2FE6AE3AEAE6B3CBC4T2C4BCB5C3BC2B2FC3B10DF14A2E8AEAE3A2G3L2G3MG5KJSPU2H2SH.S.I.I3.U23.J.K.J.P.6PJ3KJHGLG7ML2GAEAE7AE2FE6AE3AEAE6B3CB2C2B3C4BCB5C3BC2B2FC3B10DF14A2E8AEAE5AE2FE6A5EAFA3G2M5LG3SUIH2J4K2J.S.H.H9.",
        "11.K.K.K.P.U.7H2IG3L2G2LG3CB4C3B2C7BC9D4B2R8A2FE16AE2AE9AE3A6O8D2F39DE8A2F15AREAR14AC6B3C5B2FC2G4L4G2JQS3HIQJ.J.K.J.P.S.S.HSP2J2K2JS7GN4G11AE2AE9AE3A6O3T5D2F39DE8A2F15AREAR14AC6B3C4B3TCB5CB4C3B2C7BC9D4B2R8A2FE13AG2N4G3MLG5KJPSU.H.H.H.H35.P.I.I.QSP2J2KPJS2G6M3LG9AREAR14AC6B3C5B2FCB5CB4C3B2C7BC9D4B2R8A2FE16AE2AE9AE3AOGN2G6LG4SISJPK.K.K.J.J12.",
        "H3.U3.J.K.K.K.JQU11H4GN4G2BCBC11BF6B5D7BR8A2FE3AE4AE10AF8A3E8O8D3F19DF18D9A2F20AF6AE6A13BC3FB9GP2JHS2HS4J2K2J2P5H2S2PJ3KJG4NMG4NG4AE10AF8A3E6O4T6D3F19DF18D9A2F20AF6AE6A13BC4T4BCBC11BF6B5D7BR8A2FE3AE4AE3AG2NM9G5KJSU8H.H.H.H23.J.K.J.P.2S3IHS2PJ3K2JSG5M4LG14AF6AE6A13BC3F5BCBC11BF6B5D7BR8A2FE3AE4AE10AF8A3E3OGN2MG3L3G2H3S2JPKSJK.K.P.J.H.H7.",
        "9.J.K.K.K.H.10HG7NMG2B2CFCB2C10B4C11BCBE7A2RE7AF11A3E8A9O9DF8DF29DR9A2R7ARF18AE6A9B3CBCBF2CG4NG2NGKP3JUS4JK.KJP.S2H.2H2S3H2JKG4N2MG4NG3AF11A3E8A6O3T9DF8DF29DR9A2R7ARF18AE6A9B3CBCBF3T3B2CFCB2C10B4C11BCBE7A2RE7AFA3G2N2M2G2NG2NG6KJ2Q3H.H.H35.P.S.H.2IHQSIQ2J3KJG4M5LGARF18AE6A9B3CBCBF2C4B2CFCB2C10B4C11BCBE7A2RE7AF11A3E8A3OGN3ML2G3NG3HU3JKJUS.P.K3.J10.",
        "2.H3.J.P.K.K.2KJHU10HG6N2MG2BC2F16B2C2F11B2E6AFAE5AR2F18A2F12O16D2F18D2F8DE10AFRE5AR2FE14A3R2F5ABC11B2C3BG5NGNMGK7JP3KJ2P2S8H2US2JG3N2MLG3NG2AR2F18A2F6O4T2O16D2F18D2F8DE10AFRE5AR2FE14A3R2F5ABC11B2C2B4TBC2F16B2C2F11B2E6AFAE5AR2FAG3N3MG2NMGNG7KJHU6H.H.H.H27.K.P.S.H.3I3H2UH2J2KJQ5G4L2G2FE14A3R2F5ABC11B2C7BC2F16B2C2F11B2E6AFAE5AR2F18A2F6OG2MLG4NMG3H2JKPJU3IJP.K.J.J9.",
        "11.K.K.K.HU9HG6N2MG4BF16B2C2F12BE7ARF7AFR9A2E3AEAR2FR12O16DF18D2F9DE7AEAEAF6AEFR16AR2F6ABC8BC8BG4NMGMG2KP5J3K2JPQS3HS6HIHIJG2N2M2L3NMG3AFR9A2E3AEAR2FR5O3T4O16DF18D2F9DE7AEAEAF6AEFR16AR2F6ABC8BC8B3TBF16B2C2F12BE7ARF7AFRAG2N3MG2N2MGNG7KJHUH.H.H39.S.H.H.3HIH2Q2J2KJHG4M3GNGFR16AR2F6ABC8BC12BF16B2C2F12BE7ARF7AFR9A2E3AEAR2FR6OGM2LG3NMGUIU2JPKJ2S.H.Q3.K12.",
        "H3.J.K.K.K.4KJHU9HG5N3MG14BFBC4B2CF2C11BCF6A2E6AEAE8AF8AF2E12OF25DF8DF10DE3AFE4A2E18AF6AEAF2E5AE6BF2BCBC6BG3N2MGMLG3K4P2K2JPSH4I9HQG2N2M2LG2NMG3AEAE8AF8AF2E4O3T5OF25DF8DF10DE3AFE4A2E18AF6AEAF2E5AE6BF2BCBC7B3T10BFBC4B2CF2C11BCF6A2E6AEAEG2N3MLGN3MLG8KJHU4H.H.H.U3.J27.S.H.S.H.7HIQJPKJ2SG3M2LGNG10AF6AEAF2E5AE6BF2BCBC20BFBC4B2CF2C11BCF6A2E6AEAE8AF8AF2E6OG2LG3N2MG2UJKP3JS4H.S.J.K.K.P7.",
        "9.J.K.K.KJHU8H2G4N3MLG3BC11BC5B5C6B2FB3C2R3A3E18AE3AE4A3E6O2F4O44D2F2E8A2E35AR2F2B2C12BG2N3MLG2LG8KJQIHIHIHI8H3GN2M3LGN2MG14AE3AE4A3E2O4T2F4O44D2F2E8A2E35AR2F2B2C14B4T9BC5B5C6B2FB3C2R3A3E10AGN3MLGN3ML2G3JP4KJHU3H.H.H39.H.H.H.4HQIJPKJUSG2M4LGNG26AR2F2B2C15BC11BC5B5C6B2FB3C2R3A3E18AE3AE4A3E6OG2LG2N3MGSJ2KJPUI4H.H.S14.",
        "2.K3.J.U.J.K.2KJIHS4HS2H2G3N3MLG5B2C9BC8B2CBC3B3F6CRA4E5AE4A3E15A2E5O3F4O43D3F4E7AE4AE2A2EAE8A2E13AE3FD2CBC12BG3M2L5G6KJSI14HG2LG2M4LG3MGAE4A3E15A2EO3TO3F4O43D3F4E7AE4AE2A2EAE8A2E13AE3FD2CBC15B3T8BC8B2CBC3B3F6CRA4E5AE4A2G2ML2G3MLG2JSQ2J4KJSH3SH.H.H3.J31.H.H.H.H.5HUH2J2KJQGM5LGNGAE8A2E13AE3FD2CBC15B2C9BC8B2CBC3B3F6CRA4E5AE4A3E15A2E5OFGLG2N3MLGJ2PJ2PQS3H.H.I.I3.K9.",
        "11.J.K.K.I9H2G2N3M2LG4BCF7C7BC5B4C2B4F6CA2E10AF15AE5A5O4F3O16DF26D4F3E16AFE19A4EAE4F11C2BC2B2GM3LG3NM2G3KJPS14HG3LGM4L2G2MG5AF15AE5A3T2O4F3O16DF26D4F3E16AFE19A4EAE4F11C2BC4BCF3T4C7BC5B4C2B4F6CA2E10AFG2N2GLG3MLG3PS2UJ4KJ2SH.H.H43.H.H.H.S3HSJ2KJQIG4LGM2GE19A4EAE4F11C2BC4BCF7C7BC5B4C2B4F6CA2E10AF15AE5A5OF3GN3M2LGJPJ2P2S3H.H.H16.",
        "K3.P.S.H.Q.P3KJIUH2S3HQ5G2M2LG5B4C2BC8B2CF4BC2F4C2FB3C3BCB3A4E8AE4A2E3A2EF3AEA2F4O2F4O32DF5D2F3DO2F5E2AE6A2E4A2E14AF4AE2F3AE2F2A5CB4C6B2GL2G3N3ML2G2J6IH2I5H8G4L5GE8AE4A2E3A2EF3AE3T4O2F4O32DF5D2F3DO2F5E2AE6A2E4A2E14AF4AE2F3AE2F2A5CB4C7B3C3TC8B2CF4BC2F4C2FB3C3BCB3A4E4AG4NM2G2MLGP4SHSJP3KJH2S3H.H.H.J31.I.I.H.H.10HJ2KJQIG3L2G3MG14AF4AE2F3AE2F2A5CB4C7B4C2BC8B2CF4BC2F4C2FB3C3BCB3A4E8AE4A2E3A2EF3AEA2F4OGNMG2M2L2GP2JP3S6H.I.I.H11.",
        "9.I.I.P.KJIUHSUS2HQ3G2N3GLG8BC2BF8B2C2FC2BC2F3C4B3CB2F2B2CA4E3A3EAEF4A2E3A2E2F2AEA2F10OD2F18DF10D2F4D2F2DR4AEA2E2FE11A5EF11A2F3AE2F3AE2AE2A2C2FCB3C7B3G3N3M2LGM2G10I2H3G3M3L5GM2G3E3A3EAEF4A2E3A2E2F2A3TF10OD2F18DF10D2F4D2F2DR4AEA2E2FE11A5EF11A2F3AE2F3AE2AE2A2C2FCB3C10BC3T8B2C2FC2BC2F3C4B3CB2F2B2CA4E3AEG3N3M2GL2GUS2H2SUQJ3KJQ.S.U.Q.Q39.H3.H.H.H.2HSJ2KJQIG3LG3MLG2EF11A2F3AE2F3AE2AE2A2C2FCB3C10BC2BF8B2C2FC2BC2F3C4B3CB2F2B2CA4E3A3EAEF4A2E3A2E2F2AEA2F4OG2M5GNGPJPS6H.H.H.I14.",
        "6.H.H.S.J.2KP9JGNG6NG5B4C11B4C3BCF3C6BC2B2FB4C3BE4A4EAF5A2E3AE4AEF11OD2F35DF2D9AE2FE11A5EAF15AEFRE8ADC2F3BC8BGL3N3M4L15G2LG2M4LG5MG3BE4A4EAF5A2E3AE2A3TF11OD2F35DF2D9AE2FE11A5EAF15AEFRE8ADC2F3BC8B4CB3T7B4C3BCF3C6BC2B2FB4C3BE4AG2N3M2L4G5HIH2J3KP4J.J.J.J35.I.I.H.H.I.3IHS2JP2KJU4G3M2LG2EAF15AEFRE8ADC2F3BC8B4C11B4C3BCF3C6BC2B2FB4C3BE4A4EAF5A2E3AE4AEF5OG2MLG4NG2JPS7H.I.I.I13.",
        "11.J.P.K.3K3P2JGNMG5NG6B6C9B6C3B2C3B7CF4BC5B4CB2E15AE15ODF38DR10AF14A5E23AE5ABF4B3C6BCG2N3M5L2G6NMG2N2M2LG2M5LG4MG5B4CB2E15A3T13ODF38DR10AF14A5E23AE5ABF4B3C6B6C3T6B6C3B2C3B7CF4BC5B4CGN3M3LGNG6HIQJ.K.K.P.K.P.J47.I.I.HU2JP3K2J3G2M3LG3E23AE5ABF4B3C6B6C9B6C3B2C3B7CF4BC5B4CB2E15AE10OG2LG3N2MGJP7H.I.I16.",
        "4.H.H.H.S.J12KG2MG4NMG6B6C2B2C7B4C3BF6B3C2BC4BCF10B16A5OF11O6DF31DFE10AR2AR2AF2AE8AE3AE25A2E4B2CFC6BCGN3M5LG7N2MGN2M3LGM6LG3MGCF10B15A3T3OF11O6DF31DFE10AR2AR2AF2AE8AE3AE25A2E4B2CFC6B6CB3T7B4C3BF6B3C2BC4BCF8BG3M4LGNG3HS2HIQ2J6K.3K.K.K.K31.I.I.I.H.S.I.I2HU3J6KGLGM4LGAE3AE25A2E4B2CFC6B6C2B2C7B4C3BF6B3C2BC4BCF10B16A5OF5OG2LG2N3MGJP8H2I.I.I.H11.",
        "9.S.J.K.P7J2KG2MG3N2MG3B3C4B5C10B3C5BC3B2C9BCF9BCA2E2A2E3AEA21O6DF29D2EAE4AR10AEF10AE7AR21A2E4B2CBF3B3C2B2GM6LG6N2M2LGM3LGM7LGM2G2BCF9BCA2E2A2E3AEAO2T18O6DF29D2EAE4AR10AEF10AE7AR21A2E4B2CBF3B3C4B5C2T8B3C5BC3B2C9BCF7BG2M5L2GH2S4HSU2JK.P.J.J.J.K.K43.H.H.H.3JP4K2JGLG5LGAE7AR21A2E4B2CBF3B3C4B5C10B3C5BC3B2C9BCF9BCA2E2A2E3AEA15OGLGN3MLG2J9H.H.H14.",
        "6.H.H.J.K.11JGMLG2N3MG3B3C4BC2F2C2B3F4B3C5B2CBC2F2C8B4C6B3C2FB2ER3F16O2F5O18D2F4D3F8DR2E4AE2F21AEA2F4A3FAEA3E10A2F2A2ERB4C5B3C4B2G5LG5N2M3LG4LG8LMG4B4C6B3C2FB2ER3F2O2T12O2F5O18D2F4D3F8DR2E4AE2F21AEA2F4A3FAEA3E10A2F2A2ERB4C5B3C4BC2F2CB2T2F4B3C5B2CBC2F2C8B4C5B2G5L3GHS5HU2JK.J.J.J.J.J.J.J3.K31.H3.H.H.H.S.3JP4KJ2P3G5LGEA2F4A3FAEA3E10A2F2A2ERB4C5B3C4BC2F2C2B3F4B3C5B2CBC2F2C8B4C6B3C2FB2ER3F16OFGLG3M2LG2JH2S5H.H.H.H13.",
        "11.K.K.P.8PG2LGN3MLG3B3C4B3F2C2B3F3BF2C5B3C2B3FC9B3C6B2C3F3BC2EF3OF12O3F5O16D3F4D3F3DF2DRE2AR4AE3FR19AE3F3AR3FR2AF11AE3FE2ARE3C6B3C4B2F6G4N2M5LG2L2G7LGMG5B3C6B2C3F3BC2EFO3T12O3F5O16D3F4D3F3DF2DRE2AR4AE3FR19AE3F3AR3FR2AF11AE3FE2ARE3C6B3C4B3F2CB3TF3BF2C5B3C2B3FC9B3C5B10GHS2H3SJ.K.K.P3.P3.P47.H.J.J.3K3J2PGN2G4LGE3F3AR3FR2AF11AE3FE2ARE3C6B3C4B3F2C2B3F3BF2C5B3C2B3FC9B3C6B2C3F3BC2EF3OF12OFGLG2M2L2G2JS6H.H.H16.",
        "4.H.S.J.K.KJ11PG2L7G3B3C4B2F3C3BF5BC12BRFC5BC2B3C8BC2F4B2CF18O2F6O15D2F6DF6D2E8AEA2FE8ARER8AE2F5AEF3A2E11AEA2FRE3A3C6B3C4B2FCG3MG3N2M5L6G4L5G2BC2B3C8BC2F4B2CFO3T14O2F6O15D2F6DF6D2E8AEA2FE8ARER8AE2F5AEF3A2E11AEA2FRE3A3C6B3C4B2F3C2B3T4BC12BRFC5BC2B3C5B2GMG5MGI2HIHUS2J3KJP.P.P.P.P.P.P.J3.J23.H3.H.H.H3.H.Q.3JP2K2JPJ2PHG3MGL3GE2F5AEF3A2E11AEA2FRE3A3C6B3C4B2F3C3BF5BC12BRFC5BC2B3C8BC2F4B2CF18OF5G2NG2JU9H.H.H.H11.",
        "9.K.K.P.PS8HG2LG5MGFB6C5B4C4B3C11BCB3C3B5C3FCBC11B3CB27O2D3F21D4E17A2E3A3FE9AR25A3E4A2C2B3FB6C5BCGML5G5LG5N5G2C3B5C3FCBC11B3CB3T24O2D3F21D4E17A2E3A3FE9AR25A3E4A2C2B3FB6C5B4CB3T3C11BCB3C3B5C3FCBC2BGMG6MG2HISUQ2JK.K.P.P5.H3.Q43.H.J.J.3K5PSHG2MLG4NGAR25A3E4A2C2B3FB6C5B4C4B3C11BCB3C3B5C3FCBC11B3CB19O2G5NGKJHUS4H.H.H.H14.",
        "6.J.P.K.J.PS9HGLG6MG6CBC34B7CF20BA26O2DF21D2A3E22AEFR43AC4BF6CBC7B4G2N6G5NMGN2G5B7CF18B3T26O2DF21D2A3E22AEFR43AC4BF6CBC11B3T20B7CF6BGLG5MLG2JHU3JP3KJ.P.Q.H.H.H.H.H.S.K3.Q23.H3.H.H.H.H.S.J.3KJ2P4SHGM2LG4NG34AC4BF6CBC34B7CF20BA17O2G5NGKJ2Q6H.H.H.H3.H9.",
        "11.J.Q.H.6HSH3G5MLG6BCB2C3B2C5B5C2B4C3BC5B6CB2C4B6C6BC5B27O22D5A4E14AE3AE12AE15AEA2R2D11ARC3BC7BCB2C3B2C4B2G3N2MG4NM3G5B6CB2C4B6C6BCB3TB27O22D5A4E14AE3AE12AE15AEA2R2D11ARC3BC7BCB2C3B2C5B3T2C2B4C3BC5B6CB2C4B2CG2LG4M2LG6JK.K.J.S.I55.J.K.K.3PS4HG3LG4NGE15AEA2R2D11ARC3BC7BCB2C3B2C5B5C2B4C3BC5B6CB2C4B6C6BC5B17O3G3NMG2KJ2Q4H.H.H16.",
        "4.P.K.K.J.S9H2SHGLG4M2LG8B3C2B2C5BC3BCBF4C9B4CF8B6CB2C9B2C3OF17OF4O20DR5AEF16AEF14A2ER14AF3EBDE10ARF2B2C9B3C2B2C5BC4GMGN4G8B4CF8B6CB2C4B3T2B2C3OF17OF4O20DR5AEF16AEF14A2ER14AF3EBDE10ARF2B2C9B3C2B2C5BC3TCBF4C9B4CF8B2CG2LG3M3LG4PJ4KJPS.H.H.H.H.H.H.H.S.J.K3.H15.K3.J3.H.H.H.H.H.J.P3KJ2PHSH2SHG2LG5NGER14AF3EBDE10ARF2B2C9B3C2B2C5BC3BCBF4C9B4CF8B6CB2C9B2C3OF11OGMG2N2MG2KJQ8H.H.H.I3.K7.",
        "9.J.S.H.8H2SGLG3M3LG5BC2B2C2F2BC10BFCB3C9B2CBF9B7C2FC5BCBC4BF17OF6O10D2F6D2R5AFR2E13A3E10AE3AE2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC10B3G3C9B2CBF9B7C2FC3B2TCBC4BF17OF6O10D2F6D2R5AFR2E13A3E10AE3AE2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC7B2TBFCB3C9B2CBF9B2CGL2G2M3L2G8KJ.H.H7.H3.H3.J35.H3.J.J.K.J2PHQ5HG2LG4NMG2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC10BFCB3C9B2CBF9B7C2FC5BCBC4BF12OGLGN2MLG2KJ2SHS4H.H.S14.",
        "6.K.J.S.S2HS9HGL4G3LG8B2CFC10B3CFC7B6C6B2CB4C5B2CF2C2B3C7BFB25O8DF6D3AR3AEF10AE23AF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10B3CFC7B6C6B2CB4C5B2CF2C2B2TC7BFB25O8DF6D3AR3AEF10AE23AF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10BC2TFC7B6C6B2CB4C2BGL2GM4L2G7KJP3S.H.I.I.H.H.H.H.U.J3.J19.P3.H3.H.I.S.J.J.K.2JP7HIG2LG3N2MGF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10B3CFC7B6C6B2CB4C5B2CF2C2B3C7BFB11OG2LGM3LG2KJU8HS.H.J.J9.",
        "7.J.I.H.2HS3HS5H2G4M3G9B7C6B6C7B4C8B6C6B3C4B4CB3C5B26O12D2E2AR4A2E9A2E30A2EA2E2AEAE3A3E8AE2B4C9B7C6B6C7B4C8B6C6B3C3B3T2CB3C5B26O12D2E2AR4A2E9A2E30A2EA2E2AEAE3A3E8AE2B4C9B7C6B2C3TC7B4C8B6C3B8GL2G6KJ.I.H.I.I3.H47.J.J.K.K.P.S6H5G2N2MLG8A2EA2E2AEAE3A3E8AE2B4C9B7C6B6C7B4C8B6C6B3C4B4CB3C5B10OG2LG4LG2KJ2SU2H.H.S.S.J12.",
        "J3.K.K.UI11HS2HGNG5MLG6BF4B5C5B2F5C5B2FB5C6BF4C2BCBFC8B3CBC2F8B2O2F12OF8OF7DR4E2A2F10A2FE9A2EF6A2EFE13A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F5C5B2FB5C6BF4C2BCBFC6B3T2CBC2F8B2O2F12OF8OF7DR4E2A2F10A2FE9A2EF6A2EFE13A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F2C3T5B2FB5C6BF4C2BCB2G5M4G6KJU4H2I.I.I.H.H.H.H.H.J.K.J.I3.H3.S3.J3.K3.K3.J.J.U.U.J.K.2KJ9HGN2MGN2MLG11A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F5C5B2FB5C6BF4C2BCBFC8B3CBC2F8B2O2F4OG2L7GK2JI7HS2J.J.K.K7.",
        "5.K.J.H.13HGMG4M2LG5B2FC5B3C5B2F2C8BF3B4C4BC3F4C2B2F3C4B2C4BC2F9BOF12O3F6O2F5OD4A4E2FR8AEF5AE5AR3FE4AE2F2E2AE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2C8BF3B4C4BC3F4C2B2F3C4B2T4BC2F9BOF12O3F6O2F5OD4A4E2FR8AEF5AE5AR3FE4AE2F2E2AE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2CB2T5BF3B4C4BC3F4C2B2FG6ML2G6KJIH.H.H.H.H.H.H43.J.J.J.K.K.2S7HG3ML5GAE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2C8BF3B4C4BC3F4C2B2F3C4B2C4BC2F9BOF5O3G6NG2KJU4HI.U.J.J.K10.",
        "2.K.K.K.Q.2H2S10HGMG3M3LG2C2B4C5BF3C4B2FBC7BC3B5C4BC2F3C4B5C3BF2C4BC2F10B13O2F14OEF7A2FR2AE6A2E4AE6A2FRA3EAE3AE4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC7BC3B5C4BC2F3C4B5C3B2TC4BC2F10B13O2F14OEF7A2FR2AE6A2E4AE6A2FRA3EAE3AE4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC2B2T3BC3B5C4BC2F3C4B3CG4M3LGP5KJS4H.H.S.H.H.H.H.H3.J3.K3.I3.Q15.K3.K.J.J.J.4KJHS6HSG2M2L2GMG4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC7BC3B5C4BC2F3C4B5C3BF2C4BC2F10B6OGMG5NMG2KJHQ3IHQ2J.J.K.J9.",
        "7.J.H.H.11HGMG2M4LG4B6C2BCBC8BC3B4C5B3F4C3B3CB3CB2C2BC4B3C17BC2O3F22OE8AEAR12AR3F22AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B4C5B3F4C3B3CB3CB2C2BC3B3TC17BC2O3F22OE8AEAR12AR3F22AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B3TC5B3F4C3B3CB3CB2C2BG3M4LGP5KJQH.H.H.H.H.H47.J.P.K.PJS7HG2M3LG2MG2AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B4C5B3F4C3B3CB3CB2C2BC4B3C17BC2O3FGLG4N2MG2K2J3QUQ2J.K.J12.",
        "J.K.K.J.15HGMLGM5LG2B3C3BC2BFCBC11B5C2B3C2F5C3B4CBCB6CBCF2B2C17B2CO2F20O3AF9AEAE5AR4AEA2FE13AE8AF15AEAE8A3EA3C7B3C3BC2BFCBC11B5C2B3C2F5C3B4CBCB6CBCF2T2C17B2CO2F20O3AF9AEAE5AR4AEA2FE13AE8AF15AEAE8A3EA3C7B3C3BC2BFCBC11B2C2TC2B3C2F5C3B4CBCB6CGM4L2GP4KJQI6H.3H.H.H.H3.S3.K3.J.J.J.J.K3.J11.P.J.K.K.5K2JU7HGM4LGMG3AF15AEAE8A3EA3C7B3C3BC2BFCBC11B5C2B3C2F5C3B4CBCB6CBCF2B2C17B2CO2FOGLG3N2MLG2KP8J2KJ.J.P.H3.P3.",
        ".P3.K.Q.H.12HG3LG5LG2B8CBC7BC7B8CBC3BC5B5C2BF6C4B2C3BC16B22OE19A2R22ARFR5AEAE16AR7AEAE2A3C7B8CBC7BC7B8CBC3BC5B5C2BF6CB2TB2C3BC16B22OE19A2R22ARFR5AEAE16AR7AEAE2A3C7B8CBC7BC7B2C2T4CBC3BC5B5C2BF5CG5L2GP4KJQIH.3H.H.H.H.H19.J23.K.K.K.2K2JU6HGM5L2G3AEAE16AR7AEAE2A3C7B8CBC7BC7B8CBC3BC5B5C2BF6C4B2C3BC16B3OGLG2N2MLG4KP5J.K.J.P.H10.",
        "K.K.K.J.I.13HG3LG5LG2BCF7C8B2C7B2F3C12BCB4C2BF5C11B2C6B2FCB2C3B16OF3OE19AE2F22ARFR21A2E2F9A3EB4C5BCF7C8B2C7B2F3C12BCB4C2BF5CB3T7B2C6B2FCB2C3B16OF3OE19AE2F22ARFR21A2E2F9A3EB4C5BCF7C8B2C7BF3TC12BCB4C2BF5CG5LGNG3KPJHI8H.H.H.H11.K3.P.K.K3.P15.I.J.K.K.3K3J5HS2G5L2G19A2E2F9A3EB4C5BCF7C8B2C7B2F3C12BCB4C2BF5C11B2C6B2FCB2C3B2OGLGN2M3LG5KP5KP.P.H.H.H.H5.",
        "3.K3.Q.H.H.10HG3LG5LG4B7C7B3C7BF2B2C14B5C2B2C2FC4B2C5B3C4BCF4C4B20OE10AEAE6AEFE22A2E2A2F16AE3AFE8A4E2B3C7B7C7B3C7BF2B2C14B5C2B2C2FCB2TB2C5B3C4BCF4C4B20OE10AEAE6AEFE22A2E2A2F16AE3AFE8A4E2B3C7B7C7B3C7BFB2TC14B5C2B2C2FCG5LGNG3KPJ5H.H.H.H.H47.K.K.2K3JQH3SG2M4GLG2F16AE3AFE8A4E2B3C7B7C7B3C7BF2B2C14B5C2B2C2FC4B2C5B3C4BCF4C4B2OGLG2M4LG11K.J.H3.H8.",
        "K.K.K.J.UQ13H5G3L2GNG2B10C6BF2B2C3BC3BCBC7B2C2B11C2B2C2B4C3BF3C4BC2B3C4B9OF9O13AF7AE3A2EAE18AEA2E12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3BCBC7B2C2B11C2BC2TB4C3BF3C4BC2B3C4B9OF9O13AF7AE3A2EAE18AEA2E12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3B2TC7B2C2B11C2BCG5LG2MG2KPJHU4HS3H.H.H.H.H11.K.K.K.K.J3.H11.H.H.H.U.J4KP3JU3HG4ML3GE12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3BCBC7B2C2B11C2B2C2B4C3BF3C4BC2B3C4B2O3GM5LG10KP2JQ.H.H.H.H.H3.",
        "5.K.J.H.9HS2HG2N5G3NG2B11C7B3CF2BC4B2F7B2CB12C3BCB5C3B3C2BF2C4BC2F4B9OF7O14AR4AFE6A2F9AE11A2E15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC4B2F7B2CB12C3B2T5C3B3C2BF2C4BC2F4B9OF7O14AR4AFE6A2F9AE11A2E15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC3B2TF7B2CB12C3B10G4KJU3H2S.H.H23.K23.H.J.K.3K4JI2HG3M3L2GE15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC4B2F7B2CB12C3BCB5C3B3C2BF2C4BC2F4BGML8G2K3J4K.P.J.H.H10.",
        "2.K.K.K.J.S9HS2HGN3MLG4NG11CBC7BCBC2F7BC8BFB8C2FC4B8C6BC2F3BC9B3OF12O14ARE3A2F15AEF9A2F4E14A2E2FR5ARE7ACF3B16CBC7BCBC2F7BC8BFB8C2FC3B2T7C6BC2F3BC9B3OF12O14ARE3A2F15AEF9A2F4E14A2E2FR5ARE7ACF3B16CBC7BCBC2F6B2T8BFB8C2FC4BCG2N2M2GNG4K2JQS2H2S2H.H.H.H15.J.J.K.J.Q11.H3.H.H.Q.J.5K6JG2M4LNG2E14A2E2FR5ARE7ACF3B16CBC7BCBC2F7BC8BFB8C2FC4B8C6BC2F3BC8BG2LG6MGK2JIQ3J3KJ.Q.H.H.H.H3.H.",
        "7.P.J.S.8H3SG2M2LG4NG12C4B5CBCBFC15B10C2FCBF3B12CB2CFC12B16O20AFE10AE5A2E6AR2F2AF2E15AEFR6A2E6A3B19C4B5CBCBFC15B10C2FCBF3T12CB2CFC12B16O20AFE10AE5A2E6AR2F2AF2E15AEFR6A2E6A3B19C4B5CBCBFC5B3T7B10C2FCBF3BGN3MLG2NG3KP2J2I2H.I.H.I47.J.P.5KP3JG2M4L2GAF2E15AEFR6A2E6A3B19C4B5CBCBFC15B10C2FCBF3B12CB2CFC11BG2LG6MG2J2PQ3UJ2K.J.H12.",
        "J3.J.K.P.J.2S7H2SUGM3LG4NG12C4B5C2B2C15B14C5B12C5BC4B3CBC2B15OE47A2R2AR16A2E2R6A2E6AC2B19C4B5C2B2C15B14C2B2TB12C5BC4B3CBC2B15OE47A2R2AR16A2E2R6A2E6AC2B19C4B5C2B2C7B2T6B14C5BG3M2LG2NG2J2KP2JSU6H.I.U.J11.S.H.I.J.K.J.U3.H3.H.H.H.H.H.H.J11KGM5L2GAR16A2E2R6A2E6AC2B19C4B5C2B2C15B14C5B12C5BC4B3CBCBG2LG6MG3PSIHSI2J2K2J.U.H.H.H.H3.",
        "9.K.J.S.HS4HS2JG3L2G3NMG11C5B5C10BC8B12C8B2CB8C11B5CBC14OE8AE24A3E6A2E7AR16AE3R11A2E2C2B18C5B5C10BC8B12C3B3T2B2CB8C11B5CBC14OE8AE24A3E6A2E7AR16AE3R11A2E2C2B18C5B5C10BC3T5B12C8BGM3LG3NGPJ3K3JS.H.H.I.I19.Q3.K15.S.H.H.J.3K3J5KG6LG2AR16AE3R11A2E2C2B18C5B5C10BC8B12C8B2CB8C11B5CG2LG6MG2P2S3IUQ.J.K.J.I10.",
        "6.P.K.K.J.S4H2QH3JGL4GN2MG4C2B7C4B3CB3C9B2C5B10C12B6C3B3C8B3C3BC14O6A2ERE7AE11AE12ACE14A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2C5B10C5B2T5B6C3B3C8B3C3BC14O6A2ERE7AE11AE12ACE14A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2T5B10C10BG3L4GNGSPJ3KP2JSQH.S.H.J.J.K7.S3.H.H.Q.J.K.J.I3.H3.H.H.H.H.3J2KPJP4JKG6LG9A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2C5B10C12B6C3B3C8B3C2BGLG6MG2PSQS5HQ2J.K.J.I3.H5.",
        "11.K.J.8J2P2G2NM2G2MGCF4B5CFC3B4CF3C7BCBF2CBDO2B8C12B2F4C3BF6C5BCFC3B13OF7AE2FE7AF11ARFE10AF3A2E6AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCBF2CBDO2B8C5B3T4B2F4C3BF6C5BCFC3B13OF7AE2FE7AF11ARFE10AF3A2E6AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCB3TBDO2B8C11BG3LG2N3GHSPJ3KP3J.J.J19.H3.H15.H3.S.U.J.PKJ5PJ3G3L3G5AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCBF2CBDO2B8C12B2F4C3BF6C5BCFC2BGLG5MLGS7H.H.H.J.K12.",
        "4.I.I.P.K.KP7JP3KG2N2M5GCFC3B3CB3FC2B10C2B3CB2F3C4B10CF8B2F3C5B9C3B2FCBC2B12OFE6AE3F2AE5A2E9A2FE16AF5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F3C4B10CF2B2T4B2F3C5B9C3B2FCBC2B12OFE6AE3F2AE5A2E9A2FE16AF5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F2TC4B10CF8BG2LG5NGHSUPJ4K5J.J.K.K.K.J3.S.I.H.H.H.H.P.J.K.J.I.H.H.H.H.Q.3JP2KJ2PSQ2I7G2NG5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F3C4B10CF8B2F3C5B9C3B2FCBC3G4MLG2SHI8H.P.J.K.J.I3.H3.",
        "9.J.K.K.5JP4KGN3MG3MG10CB2F18CB2F17C8B3C4B3CB11CB2FB3CB14O6AER2F19A2FE11AE13AE20AR2F4AC6B15CB2F18CB2F17C2B3T3B3C4B3CB11CB2FB3CB14O6AER2F19A2FE11AE13AE20AR2F4AC6B15CB2F18CB2F3T14C8BC4G4NMG2HSPJ4KP3J.J.K.K.K11.H.I.I.I.P3.K3.I3.I.I.I.S.J.3KJ2PSHI3G2NG3NG9AE20AR2F4AC6B15CB2F18CB2F17C8B3C4B3CB11CB2FB2CG2M4GLG7H4I.I.P14.",
        "6.I.H.J.K.11KG3MLG3MG10C4B37CB10CB9CB4C2B5C4B15O86A21C4B37CBC2T7CB9CB4C2B5C4B15O86A21C4B21C2T14CB8CG2MG3N3MG2HSUJ10K.K.K.J.S.H.H.H.H.I.I.I.H.P.J.K.J.Q.I.I.I.IH2JP2K2JP4HG3NMG3NG38A21C4B37CB10CB9CB4C2B5C2BG2MLG3M2G7H5I.H.P.J.K9.",
        "11.K.K.9KJG2M2LG2MLG3CB5C4B48C2B22C2BC16O2R8AR74A14CB5C4B39C3T6C2B22C2BC16O2R8AR74A14CB5C4B22C3T22CG2MG2N3MLG2QHUJ5K.K.K.K.K3.S3.H3.H.Q.I.I.I.H.P.K.K.J.H.I.I.I.Q.J3KJ2PQ2HG3N2MG3NG38A14CB5C4B48C2B22CG2M2LG4MG2HQ3HQ2I.I.I16.",
        "4.Q.Q.I.J.12KJGM3LGM2LG3CB5C4B48C2B22C2BC16O2R8AR74A14CB5C4B39C2T7C2B22C2BC16O2R8AR74A14CB5C4B23C2T23CG2LG3M3LGQIU2J11K.J.H.H.Q.Q.Q.3Q.H3I2JK.KPJ.2JQ.2Q5IS2J3KJ2P2QG3N2MLG3NG38A14CB5C4B48C2B22CGM2LG5MG9QH2I.J.K.K3.J7.",
        "9.I.J.K.9KJG4LG3LG10C4B37CB10CB9CB4C2B5C4B15O86A21C4B37CB2T8CB9CB4C2B5C4B15O86A21C4B22C2T13CB9CG2LG2M5LGIH2J10K.K.J.I.Q.Q.Q.Q.Q.Q.I.I.J.K.K.K.J.J.Q.S3I3J3KJP2HG3N2M2LG3NG38A21C4B37CB10CB9CB4C2B5CBG3LG4MLG9QHI.I.J14.",
        "6.Q.I.J.K.10K2G3L3G2LG10CB2F18CB2F17C8B3C4B3CB11CB2FB3CB14O6AER2F19A2FE11AE13AE20AR2F4AC6B15CB2F18CB2F17C2T6B3C4B3CB11CB2FB3CB14O6AER2F19A2FE11AE13AE20AR2F4AC6B15CB2F18CB2F3C2T12C8B3CGL2G5L2GIU2J13K.UHI.I2H.H2Q.2QH3IQJP8K3J2H2IH3J2KJ2PQ2G2N2M3LG2NG10AE20AR2F4AC6B15CB2F18CB2F17C8B3C4B3CB11CB2FBG2L2G3M2LG2HQH5QH.I.Q.P3.K9.",
        "11.K.K.8JKGM3G2N3GBCFC3B3CB3FC2B10C2B3CB2F3C4B10CF8B2F3C5B9C3B2FCBC2B12OFE6AE3F2AE5A2E9A2FE16AF5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F3C4B10C2T7B2F3C5B9C3B2FCBC2B12OFE6AE3F2AE5A2E9A2FE16AF5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F3C2T2B10CF8B2FGL8GLG2J3K6J.J.K.K.Q.I.I.I.I.Q.Q.3I.J2K.2KP.3K.9J2KJPSH2GN2M3L2GNMGAF5AEAR2FR7AE11A2F4A9BC2BCFC3B3CB3FC2B10C2B3CB2F3C4B10CF8B2F3C5B9C3B2FC3G2MGM2LG6I4Q.I.I16.",
        "4.I.H.J.K.K2J7P2JG2MG4NMG2CF4B5CFC3B4CF3C7BCBF2CBDO2B8C12B2F4C3BF6C5BCFC3B13OF7AE2FE7AF11ARFE10AF3A2E6AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCBF2CBDO2B8CB3T8B2F4C3BF6C5BCFC3B13OF7AE2FE7AF11ARFE10AF3A2E6AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCBF2CB3TB8C12B2F2G5N2M3G3K2J7P2J2KJS8I5Q3ISJ3K4J4K3P6J2KJPH10GM2G2E6AE2AR2F7AF11ARF3AEFC7B4CF4B5CFC3B4CF3C7BCBF2CBDO2B8C12B2F4C3BF6C5BCFCG4MG3LG6I5Q2I.S.K.K11.",
        "9.J.K.J.8PJGML4NMG6C2B7C4B3CB3C9B2C5B10C12B6C3B3C8B3C3BC14O6A2ERE7AE11AE12ACE14A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2C5B10C2T10B6C3B3C8B3C3BC14O6A2ERE7AE11AE12ACE14A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2C3B2T10C12BC2G4N2MLG2NGK2J9PJ2KPJS5I.I5Q3IJ3K2JUH2JP8KP4KJP6G3N2ML2G12A2R7AE12AE2A3E8B7C2B7C4B3CB3C9B2C5B10C12B6C3B3C8B3CG3M2L4G6I2Q.Q.I.I.K14.",
        "6.I.J.K.J.2PS3HS2PJGLG3N2MG13C5B5C10BC8B12C8B2CB8C11B5CBC14OE8AE24A3E6A2E7AR16AE3R11A2E2C2B18C5B5C10BC8B10C2T8B2CB8C11B5CBC14OE8AE24A3E6A2E7AR16AE3R11A2E2C2B18C5B5C10BC6B2T12C8B2CB2CG2N2ML2G3NGJ3PH3IS2PJ3K2JIU4I6Q2IHJ3KJU3IQ2J12KJG3MG4N2M2LG7AR16AE3R11A2E2C2B18C5B5C10BC8B12C8B2CB8C11B3CG2M2LG3NGU4I6Q.I.J.K13.",
        "11.P.P.2S3H2IPG2LG2N2M2LG13C4B5C2B2C15B14C5B12C5BC4B3CBC2B15OE47A2R2AR16A2E2R6A2E6AC2B19C4B5C2B2C15B9C2T3C5B12C5BC4B3CBC2B15OE47A2R2AR16A2E2R6A2E6AC2B19C4B5C2B2C14B2T13C5B7CG2M2LG5NG2PSIH3IH2PJ3KJ6I6QIQ2J3KJU3IUQ3J10KG3M2L3N2M2LG4A2R2AR16A2E2R6A2E6AC2B19C4B5C2B2C15B14C5B12C5BC4B3CBGM3LG2NMG5I3Q.Q.I.J16.",
        "I3.H.J.K.J.2PQ4H4IG2LGN2M3LG13C4B5CBCBFC15B10C2FCBF3B12CB2CFC12B16O20AFE10AE5A2E6AR2F2AF2E15AEFR6A2E6A3B19C4B5CBCBFC15B8C2T2FCBF3B12CB2CFC12B16O20AFE10AE5A2E6AR2F2AF2E15AEFR6A2E6A3B19C4B5CBCBFC13B2T10C2FCBF3B8CG3LG4N2MG3IH4IU2PJ3KJQ4I7QHJ3KJ6IHIU3JP5K2G3M3LGN2ML2G4AR2F2AF2E15AEFR6A2E6A3B19C4B5CBCBFC15B10C2FCBF3B12CB2CFC9BG3LG2N2MGQ4I7QH.K.K.I11.",
        "9.J.P.H.8IG2LG2M5LG11CBC7BCBC2F7BC8BFB8C2FC4B8C6BC2F3BC9B3OF12O14ARE3A2F15AEF9A2F4E14A2E2FR5ARE7ACF3B16CBC7BCBC2F7BC8BFB6C2T2FC4B8C6BC2F3BC9B3OF12O14ARE3A2F15AEF9A2F4E14A2E2FR5ARE7ACF3B16CBC7BCBC2F7BC6B2TFB8C2FC4B8C2BG2LG3N3ML2G8IHJ3KJQ6I3QIQ2J3KJI2HI4QIHQU3J2KGN3M4LG2MLG7A2F4E14A2E2FR5ARE7ACF3B16CBC7BCBC2F7BC8BFB8C2FC4B8C6BC2F3BC6BG3LGN3MGQ6IQ.Q.Q18.",
        "2.U.J.K.J.2PH10IG2LGM5L2G2B11C7B3CF2BC4B2F7B2CB12C3BCB5C3B3C2BF2C4BC2F4B9OF7O14AR4AFE6A2F9AE11A2E15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC4B2F7B2CB5C2T5C3BCB5C3B3C2BF2C4BC2F4B9OF7O14AR4AFE6A2F9AE11A2E15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC4B2F7B2TB12C3BCB5C3BCGLG2N3M3L3G8IJ2KJH6I3QHUJ3KPS2I2H4QH3QIQJ2GLG2M4L2GMLG11A2E15A2EF7A2F7ABC2B2CF2C3B11C7B3CF2BC4B2F7B2CB12C3BCB5C3B3C2BF2C4BC2F2B5G3MLGH6I3QH.J.K.P13.",
        "7.J.P.I.10I4G3L3G2NGB10C6BF2B2C3BC3BCBC7B2C2B11C2B2C2B4C3BF3C4BC2B3C4B9OF9O13AF7AE3A2EAE18AEA2E12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3BCBC7B2C2B4C2T5C2B2C2B4C3BF3C4BC2B3C4B9OF9O13AF7AE3A2EAE18AEA2E12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3BCBC7B2T2B11C2B2C2B4C3BFC2GN3M4LG2MG6ISJP2KJQHQ4I3Q2J3KJ3I9Q4G3L11G10AEA2E12AF3AE4AE3AE7AEOBCBCFB2C3B10C6BF2B2C3BC3BCBC7B2C2B11C2B2C2B4C3BF3C4BC2B3C3BG4NGMLGKJQHQ4I.Q.J.K16.",
        "J.J.K.K.2PS9I2HQG3M3G5NG2B7C7B3C7BF2B2C14B5C2B2C2FC4B2C5B3C4BCF4C4B20OE10AEAE6AEFE22A2E2A2F16AE3AFE8A4E2B3C7B7C7B3C7BF2B2C14B2C2TC2B2C2FC4B2C5B3C4BCF4C4B20OE10AEAE6AEFE22A2E2A2F16AE3AFE8A4E2B3C7B7C7B3C7BF2B2C8B2T4B5C2B2C2FC4B2C5B2C2G2M4LG4M2G4QIHJ2KPJQH7QJP3KJ5Q8G2M4LG5NM2GNG9A2E2A2F16AE3AFE8A4E2B3C7B7C7B3C7BF2B2C14B5C2B2C2FC4B2C5B3C4BCF4C3BG3N2MGLGKPJQH7QJP.K.J.Q11.",
        ".J3.K.J.I.4I5QH2QG3MG6NMGCF7C8B2C7B2F3C12BCB4C2BF5C11B2C6B2FCB2C3B16OF3OE19AE2F22ARFR21A2E2F9A3EB4C5BCF7C8B2C7B2F3C12BCB2C2T2BF5C11B2C6B2FCB2C3B16OF3OE19AE2F22ARFR21A2E2F9A3EB4C5BCF7C8B2C7B2F3C8B2T2BCB4C2BF5C11B2CB7G4M3L6GJ3KJ5Q15G3N2ML9G4N2MGNG10ARFR21A2E2F9A3EB4C5BCF7C8B2C7B2F3C12BCB4C2BF5C11B2C6B2FCB2C2BG2N3M3G2KJ6Q.H.J.K.J14.",
        "K.K.K.J.Q.3I10QG3MG5NMGB8CBC7BC7B8CBC3BC5B5C2BF6C4B2C3BC16B22OE19A2R22ARFR5AEAE16AR7AEAE2A3C7B8CBC7BC7B8CBC3BC5B2C2TC2BF6C4B2C3BC16B22OE19A2R22ARFR5AEAE16AR7AEAE2A3C7B8CBC7BC7B8CBC3BCB2T2B5C2BF6C4B2C3BC3BG5MG3M7LG2M2G2KJ2Q3GMG4M5LG5N2M2LG6MLG3N2M3G11ARFR5AEAE16AR7AEAE2A3C7B8CBC7BC7B8CBC3BC5B5C2BF6C4B2C3BC15BG2N3MLGNG2KJ4Q2HIHJ.K.J.Q13.",
        "3.K3.I.Q.I.4Q2H5QG2MLG3N2MGB3C3BC2BFCBC11B5C2B3C2F5C3B4CBCB6CBCF2B2C17B2CO2F20O3AF9AEAE5AR4AEA2FE13AE8AF15AEAE8A3EA3C7B3C3BC2BFCBC11B5C2B3C2F5C3B2C2TBCB6CBCF2B2C17B2CO2F20O3AF9AEAE5AR4AEA2FE13AE8AF15AEAE8A3EA3C7B3C3BC2BFCBC11B5C2B3C2F4C2T2B4CBCB6CBCF2B2C8BG4MG2M8LG4M5G4MG3M6LG4N2M3LG5M2LG2NM2GE13AE8AF15AEAE8A3EA3C7B3C3BC2BFCBC11B5C2B3C2F5C3B4CBCB6CBCF2B2C17B2CGN3MLG2NG2KJ4QUHIQ.K.K16.",
        "K.K.J.H.Q3I7Q3I2QGM2LG2N2MLG3B6C2BCBC8BC3B4C5B3F4C3B3CB3CB2C2BC4B3C17BC2O3F22OE8AEAR12AR3F22AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B4C5B3F4C3B2C2T3CB2C2BC4B3C17BC2O3F22OE8AEAR12AR3F22AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B4C5B3F3C2T2B3CB3CB2C2BC4B3C9BG3MLG9LG7MG4MLG2M7LG3N2M4LG4M3LGNMG3F22AEAE6AE2RE14AF3ARBCBC7B6C2BCBC8BC3B4C5B3F4C3B3CB3CB2C2BC4B3C17BCOG3M2LG2NMGK2JS6J3K.Q.H.Q11.",
        ".K.K.Q.Q.I.I2H3QHQ3IH2QG2LGN2M2LGC2B4C5BF3C4B2FBC7BC3B5C4BC2F3C4B5C3BF2C4BC2F10B13O2F14OEF7A2FR2AE6A2E4AE6A2FRA3EAE3AE4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC7BC3B5C4BC2F2TC4B5C3BF2C4BC2F10B13O2F14OEF7A2FR2AE6A2E4AEA10T2EAE3AE4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC7BC3B5CB2TBC2F3C4B5C3BF2C4BC2F3B2G2LG8L3G6MG3M2LGM8LG2N2M5LG3M4L3G4AE6A2FRA3EAE3AE4AFE6A2F4A3E13AB2C2FCB2C2B4C5BF3C4B2FBC7BC3B5C4BC2F3C4B5C3BF2C4BC2F10B2OG2M2LG2N2MGKP4J2KPK.K.J.I14.",
        "J.K.K.H.H.2I2H3QHQ6IG2LG2M3LG4B2FC5B3C5B2F2C8BF3B4C4BC3F4C2B2F3C4B2C4BC2F9BOF12O3F6O2F5OD4A4E2FR8AEF5AE5AR3FE4AE2F2E2AE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2C8BF3B4C4BCF2T4C2B2F3C4B2C4BC2F9BOF12O3F6O2F5OD4A4E2FR8AEF4A16TE2F2E2AE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2C8BF3B4C2B2TC3F4C2B2F3C4B2C4BC2F5B4G6L5G4MLG2M3LG8L2GN2M5L2G2M5LGF5AE5AR3FE4AE2F2E2AE2AE6A2FAE8AF9AR2C3F6B2FC5B3C5B2F2C8BF3B4C4BC3F4C2B2F3C4B2C4BC2F9BOFOGM3LGN2MLG11K.P.J.I13.",
        "3.K3.I.I.I.3I3Q6IG2LGM3L2G5BF4B5C5B2F5C5B2FB5C6BF4C2BCBFC8B3CBC2F8B2O2F12OF8OF7DR4E2A2F10A2FE9A2EF6A2EFE13A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F5C5B2FB5C6B2T3C2BCBFC8B3CBC2F8B2O2F12OF8OF7DR4E2A2F10A2FE5T4A2EF3A5TFE13A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F5C5B2FB5C2B2T2BF4C2BCBFC8B3CBC2F7B2G5L2G4M2GM2LGM3L3G4L4GM3G4L3GM4L2GA2FE9A2EF6A2EFE13A2FE7A2E2FE8A2BCF2C6BF4B5C5B2F5C5B2FB5C6BF4C2BCBFC8B3CBC2F8B2O2F8G2LG10K.K.J16.",
        "P.J.K.J.U2I.4IQ2H5IQ7G2MG8B7C6B6C7B4C8B6C6B3C4B4CB3C5B26O12D2E2AR4A2E9A2E30A2EA2E2AEAE3A3E8AE2B4C9B7C6B6C7B4C8B2T4C6B3C4B4CB3C5B26O12D2E2AR4A2E6A4TE15A4T11A2EA2E2AEAE3A3E8AE2B4C9B7C6B6C7B4C4B2T2B6C6B3C4B4CB3C5BO6G2NG6M14G3N3MG2N4GN7G7A2E30A2EA2E2AEAE3A3E8AE2B4C9B7C6B6C7B4C8B6C6B3C4B4CB3C5B7O2G5M3G12JP.J.J.I3.I7.",
        ".P3.K3.U.I.I.I3HI2HIQJG3MG5MG7B2CFC10B3CFC7B6C6B2CB4C5B2CF2C2B3C7BFB25O8DF6D3AR3AEF10AE23AF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10B3CFC7B6C6B2TB4C5B2CF2C2B3C7BFB25O8DF6D3AR3AEF5A4TAE18A4TAF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10B3CFC7B6C2B2T2B2CB4C5B2CF2C2B3C7BFB4O4G2NG7MLG4N2MLG5N3M2G4N3G2AEF10AE23AF6AE6AEF2AE2AE8AEAE2B4C9B2CFC10B3CFC7B6C6B2CB4C5B2CF2C2B3C7BFB8O3G3M3LG3J7P.J.P.J14.",
        "S.P.K.K.J.H.I.H6IHS2JG3MG5MG4BC2B2C2F2BC10BFCB3C9B2CBF9B7C2FC5BCBC4BF17OF6O10D2F6D2R5AFR2E13A3E10AE3AE2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC10BFCB3C9B2CBF2B2T5B7C2FC5BCBC4BF17OF6O10D2F6D2R5AFR2EA3T9A3E10AEA3T2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC10BFCB3C9B2C2T9B7C2FC5BCBC4BF9O5GM6G3N2M2L4GN3MLG2N4G5AFR2E13A3E10AE3AE2F12ARF2E2AEDRE8AEF2B3C6BC2B2C2F2BC10BFCB3C9B2CBF9B7C2FC5BCBC4BF9OGMG2M4LGJ4PHSH3I.U.K.J.J.I9.",
        "11.I.I.I.2IQU3JPKG2MG5MG7B3C2B2C5BC3BCBF4C9B4CF8B6CB2C9B2C3OF17OF4O20DR5AEF16AEF14A2ER14AF3EBDE10ARF2B2C9B3C2B2C5BC3BCBF4C9B4CF2T6B6CB2C9B2C3OF17OF4O20DR5AEF2A3T11AEF13A3TR14AF3EBDE10ARF2B2C9B3C2B2C5BC3BCBF4C9B3C2T8B6CB2C9B2C3OF13OG3OF2O8G3D3GL4G3DR5AEF16AEF14A2ER14AF3EBDE10ARF2B2C9B3C2B2C5BC3BCBF4C9B4CF8B6CB2C9B2C3OF9O2GM5LG2PQ7I.H.I16.",
        "I3.J.K.J.J.IH4I5JPKPG2MG4M2LG4BCB2C3B2C5B5C2B4C3BC5B6CB2C4B6C6BC5B27O22D5A4E14AE3AE12AE15AEA2R2D11ARC3BC7BCB2C3B2C5B5C2B4C3BC5B5C2T2C4B6C6BC5B27O22D5A3E3T12AE3AE11A3T14AEA2R2D11ARC3BC7BCB2C3B2C5B5C2B4C3BC5B3C2TCB2C4B6C6BC5B27O13DG8D5A4E14AE3AE12AE15AEA2R2D11ARC3BC7BCB2C3B2C5B5C2B4C3BC5B6CB2C4B6C6BC5B15O2G6LG2PQ10I.Q.K.J.J.J7.",
        "9.J.J.J.7J3PJGM2LG2M3LG4CBC34B7CF20BA26O2DF21D2A3E22AEFR43AC4BF6CBC34B3C2T2CF20BA26O2DF21D2A3EA3T18AEFR9A3T31AC4BF6CBC34BC2T4CF20BA26O2DF21D2A3E22AEFR43AC4BF6CBC34B7CF20BA15OGLG5LG2P2Q4IH2IH.I.P14.",
        "6.J.K.J.J.4JP5K2JPG2LGM3L2G6C5B4C4B3C11BCB3C3B5C3FCBC11B3CB27O2D3F21D4E17A2E3A3FE9AR25A3E4A2C2B3FB6C5B4C4B3C11BCB3C3B2C2TC3FCBC11B3CB27O2D3F21D4E3T14A2E3A3FE9A3T23A3E4A2C2B3FB6C5B4C4B3C11BCB3C3B2T3C3FCBC11B3CB27O2D3F21D4E17A2E3A3FE9AR25A3E4A2C2B3FB6C5B4C4B3C11BCB3C3B5C3FCBC11B3CB16OG2LG5LGJP2Q11I.J.K.K9.",
        "11.J.J.P.6KJ3PG2L5GNMG3C4B2F3C3BF5BC12BRFC5BC2B3C8BC2F4B2CF18O2F6O15D2F6DF6D2E8AEA2FE8ARER8AE2F5AEF3A2E11AEA2FRE3A3C6B3C4B2F3C3BF5BC12BRFC5B2TB3C8BC2F4B2CF18O2F6O15D2F6DF6DE2T7AEA2FE8ARER8AE2F2T3AEF3A2E11AEA2FRE3A3C6B3C4B2F3C3BF5BC12BRFC3B2TC2B3C8BC2F4B2CF18O2F6O15D2F6DF6D2E8AEA2FE8ARER8AE2F5AEF3A2E11AEA2FRE3A3C6B3C4B2F3C3BF5BC12BRFC5BC2B3C8BC2F4B2CF16OG2L2G4LGJP2Q6I.I.I16.",
        "4.H3.K.K.K.K.6KJ2P3S3G4N2MG3C4B3F2C2B3F3BF2C5B3C2B3FC9B3C6B2C3F3BC2EF3OF12O3F5O16D3F4D3F3DF2DRE2AR4AE3FR19AE3F3AR3FR2AF11AE3FE2ARE3C6B3C4B3F2C2B3F3BF2C5B3C2B3FC5B2T2B3C6B2C3F3BC2EF3OF12O3F5O16D3F4D3F3DFD2TE2AR4AE3FR19AE3F2TAR3FR2AF11AE3FE2ARE3C6B3C4B3F2C2B3F3BF2C5B3C2B3FC3B2T4B3C6B2C3F3BC2EF3OF12O3F5O16D3F4D3F3DF2DRE2AR4AE3FR19AE3F3AR3FR2AF11AE3FE2ARE3C6B3C4B3F2C2B3F3BF2C5B3C2B3FC9B3C6B2C3F3BC2EF3OF10OG3L2G3L3GJPHS2H6I.U.J.K.K.K3.H3.",
        "13.K.K.K.K2J2PU2ISP2G3N3MG3C4BC2F2C2B3F4B3C5B2CBC2F2C8B4C6B3C2FB2ER3F16O2F5O18D2F4D3F8DR2E4AE2F21AEA2F4A3FAEA3E10A2F2A2ERB4C5B3C4BC2F2C2B3F4B3C5B2CBC2F2C5B2TB4C6B3C2FB2ER3F16O2F5O18D2F4D3F5D2TDR2E4AE2F21AEA2F2T2A3FAEA3E10A2F2A2ERB4C5B3C4BC2F2C2B3F4B3C5B2CBC2F2C3B2T3B4C6B3C2FB2ER3F16O2F5O18D2F4D3F8DR2E4AE2F21AEA2F4A3FAEA3E10A2F2A2ERB4C5B3C4BC2F2C2B3F4B3C5B2CBC2F2C8B4C6B3C2FB2ER3F14O8G3NGJP2S2H5I.I.Q14.",
        "10.K.K.K.K.2J2PHIS2I2Q2G2N3MLG3C4B5C10B3C5BC3B2C9BCF9BCA2E2A2E3AEA21O6DF29D2EAE4AR10AEF10AE7AR21A2E4B2CBF3B3C4B5C10B3C5BC3B2C5B2T2BCF9BCA2E2A2E3AEA21O6DF24D2T3D2EAE4AR10AEF10AE3A2T2AR21A2E4B2CBF3B3C4B5C10B3C5BC3B2C5B2T2BCF9BCA2E2A2E3AEA21O6DF29D2EAE4AR10AEF10AE7AR21A2E4B2CBF3B3C4B5C10B3C5BC3B2C9BCF9BCA2E2A2E3AEA12OG2M3LG4NG2JP2S8IH.J.K.K9.",
        "15.K.J.P.4IQ2HQ2GN3M2LG3B6C2B2C7B4C3BF6B3C2BC4BCF10B16A5OF11O6DF31DFE10AR2AR2AF2AE8AE3AE25A2E4B2CFC6B6C2B2C7B4C3BF6B3C2BCB2TBCF10B16A5OF11O6DF25D2T4DFE10AR2AR2AF2AE8AE3A2T24A2E4B2CFC6B6C2B2C7B4C3BF6B3C2BCB2TBCF10B16A5OF11O6DF31DFE10AR2AR2AF2AE8AE3AE25A2E4B2CFC6B6C2B2C7B4C3BF6B3C2BC4BCF10B16A5OF3OGM4LG4NG2JPH5I.I.I16.",
        "8.P.P.K.K.J2PSH4I4QIG3M3LG3B6C9B6C3B2C3B7CF4BC5B4CB2E15AE15ODF38DR10AF14A5E23AE5ABF4B3C6B6C9B6C3B2C3B7CFB2TBC5B4CB2E15AE15ODF30D2T6DR10AF14A5E3A2T18AE5ABF4B3C6B6C9B6C3B2C3B7CFB2TBC5B4CB2E15AE15ODF38DR10AF14A5E23AE5ABF4B3C6B6C9B6C3B2C3B7CF4BC5B4CB2E15AE8OG5LG4NG2JP9I.I.I.K.K.J7.",
        "13.K.K.P.SI2H6QIG2M3L2G3B4C11B4C3BCF3C6BC2B2FB4C3BE4A4EAF5A2E3AE4AEF11OD2F35DF2D9AE2FE11A5EAF15AEFRE8ADC2F3BC8B4C11B4C3BCF3C6BC2B2F2T3C3BE4A4EAF5A2E3AE4AEF11OD2F29D2T4DF2D9AE2FE11A5EAF2A2T11AEFRE8ADC2F3BC8B4C11B4C3BCF3C6BC2B2F2T3C3BE4A4EAF5A2E3AE4AEF11OD2F35DF2D9AE2FE11A5EAF15AEFRE8ADC2F3BC8B4C11B4C3BCF3C6BC2B2FB4C3BE4A4EAF5A2E3AE4AEF5OG4LG4NG2JP8I.I.I14.",
        "10.Q.J.K.J.5I6QI2G4L2G6BC2BF8B2C2FC2BC2F3C4B3CB2F2B2CA4E3A3EAEF4A2E3A2E2F2AEA2F10OD2F18DF10D2F4D2F2DR4AEA2E2FE11A5EF11A2F3AE2F3AE2AE2A2C2FCB3C10BC2BF8B2C2FC2BC2F3C4B3CB2F2T2CA4E3A3EAEF4A2E3A2E2F2AEA2F10OD2F18DF10D2T4D2F2DR4AEA2E2FE11A5EF3A2T6A2F3AE2F3AE2AE2A2C2FCB3C10BC2BF8B2C2FC2BC2F3C4B3CB2F2T2CA4E3A3EAEF4A2E3A2E2F2AEA2F10OD2F18DF10D2F4D2F2DR4AEA2E2FE11A5EF11A2F3AE2F3AE2AE2A2C2FCB3C10BC2BF8B2C2FC2BC2F3C4B3CB2F2B2CA4E3A3EAEF4A2E3A2E2F2AEA2F4OG4LG4NGI2J4I2HI.I.I.I.K.K9.",
        "15.K.I.I.2I5Q2IGN5GMG2B4C2BC8B2CF4BC2F4C2FB3C3BCB3A4E8AE4A2E3A2EF3AEA2F4O2F4O32DF5D2F3DO2F5E2AE6A2E4A2E14AF4AE2F3AE2F2A5CB4C7B4C2BC8B2CF4BC2F4C2FB3C3B2T3A4E8AE4A2E3A2EF3AEA2F4O2F4O31D2T5D2F3DO2F5E2AE6A2E4A2E7A2T5AF4AE2F3AE2F2A5CB4C7B4C2BC8B2CF4BC2F4C2FB3C3B2T3A4E8AE4A2E3A2EF3AEA2F4O2F4O32DF5D2F3DO2F5E2AE6A2E4A2E14AF4AE2F3AE2F2A5CB4C7B4C2BC8B2CF4BC2F4C2FB3C3BCB3A4E8AE4A2E3A2EF3AEA2F4OFG2L3G2NMGQIQJQ4H.I.I16.",
        "8.H3.I.J.J6I5Q2IG5NGLG2BCF7C7BC5B4C2B4F6CA2E10AF15AE5A5O4F3O16DF26D4F3E16AFE19A4EAE4F11C2BC4BCF7C7BC5B4C2B4F6C2TE10AF15AE5A5O4F3O16DF14D2T10D4F3E16AFE7A2T10A4EAE4F11C2BC4BCF7C7BC5B4C2B4F6C2TE10AF15AE5A5O4F3O16DF26D4F3E16AFE19A4EAE4F11C2BC4BCF7C7BC5B4C2B4F6CA2E10AF15AE5A5O2FGLG2M2G2MG2IHQJU2S2H2I.H.I.K11.",
        "17.I.2I2H5QIG5N2M3G2B2C9BC8B2CBC3B3F6CRA4E5AE4A3E15A2E5O3F4O43D3F4E7AE4AE2A2EAE8A2E13AE3FD2CBC15B2C9BC8B2CBC3B3F6CR2T3E5AE4A3E15A2E5O3F4O31D2T10D3F4E7AE4AE2A2EAE6A2T2E13AE3FD2CBC15B2C9BC8B2CBC3B3F6CR2T3E5AE4A3E15A2E5O3F4O43D3F4E7AE4AE2A2EAE8A2E13AE3FD2CBC15B2C9BC8B2CBC3B3F6CRA4E5AE4A3E15A2E5O2F3G4MGLGHQHISJS.H.I.I.I14.",
        "14.J.J.U3IH5Q2IG3N3ML2GBC11BC5B5C6B2FB3C2R3A3E18AE3AE4A3E6O2F4O44D2F2E8A2E35AR2F2B2C15BC11BC5B5C6B2FB3C2RA2T3E18AE3AE4A3E6O2F4O31D2T11D2F2E8A2E17A2T16AR2F2B2C15BC11BC5B5C6B2FB3C2RA2T3E18AE3AE4A3E6O2F4O44D2F2E8A2E35AR2F2B2C15BC11BC5B5C6B2FB3C2R3A3E18AE3AE4A3E6OF3G5M2G3Q2I2JUHI.H.H.J13.",
        "17.J.S.7Q2IG2N3M2L2G12BFBC4B2CF2C11BCF6A2E6AEAE8AF8AF2E12OF25DF8DF10DE3AFE4A2E18AF6AEAF2E5AE6BF2BCBC20BFBC4B2CF2C11BCF2A2T2A2E6AEAE8AF8AF2E12OF25DF4D2T2DF10DE3AFE4A2E17A2T6AEAF2E5AE6BF2BCBC20BFBC4B2CF2C11BCF2A2T2A2E6AEAE8AF8AF2E12OF25DF8DF10DE3AFE4A2E18AF6AEAF2E5AE6BF2BCBC20BFBC4B2CF2C11BCF6A2E6AEAE8AF8AF2E7OGNG5MGIH4QH2JQ.I.H16.",
        "12.I.I.K.JS8Q2IGN3M3LGNGBF16B2C2F12BE7ARF7AFR9A2E3AEAR2FR12O16DF18D2F9DE7AEAEAF6AEFR16AR2F6ABC8BC12BF16B2C2F12BE3A2T2ARF7AFR9A2E3AEAR2FR12O16DF14D2T2D2F9DE7AEAEAF6AEFR7A2T7AR2F6ABC8BC12BF16B2C2F12BE3A2T2ARF7AFR9A2E3AEAR2FR12O16DF18D2F9DE7AEAEAF6AEFR16AR2F6ABC8BC12BF16B2C2F12BE7ARF7AFR9A2E3AEAR2FR7OGMG4MLG2I4QIQ2JHIH.S.J.K11.",
        "17.K.JI7QHQG3M4LGNGC2F16B2C2F11B2E6AFAE5AR2F18A2F12O16D2F18D2F8DE10AFRE5AR2FE14A3R2F5ABC11B2C7BC2F16B2C2F11B2E2A2T2AFAE5AR2F18A2F12O16D2F13D2T3D2F8DE10AFRE5AR2FE6A2T6A3R2F5ABC11B2C7BC2F16B2C2F11B2E2A2T2AFAE5AR2F18A2F12O16D2F18D2F8DE10AFRE5AR2FE14A3R2F5ABC11B2C7BC2F16B2C2F11B2E6AFAE5AR2F18A2F7OGMG3M2LG8I.J.Q.H.J14.",
        "14.S.J.2JI2QH6QG2M5LGMG2CFCB2C10B4C11BCBE7A2RE7AF11A3E8A9O9DF8DF29DR9A2R7ARF18AE6A9B3CBCBF2C4B2CFCB2C10B4C11BCBE3A2T2A2RE7AF11A3E8A9O9DF8DF13D2T14DR9A2R7ARF7A2T9AE6A9B3CBCBF2C4B2CFCB2C10B4C11BCBE3A2T2A2RE7AF11A3E8A9O9DF8DF29DR9A2R7ARF18AE6A9B3CBCBF2C4B2CFCB2C10B4C11BCBE7A2RE7AF11A3E8A5OGMLGM3L2G8I2J.Q.J.K13.",
        "15.H.K.J.Q2H6QGM5L4GCBC11BF6B5D7BR8A2FE3AE4AE10AF8A3E8O8D3F19DF18D9A2F20AF6AE6A13BC3F5BCBC11BF6B5D7BR4A2T2A2FE3AE4AE10AF8A3E8O8D3F19DFD2T15D9A2F16A2T2AF6AE6A13BC3F5BCBC11BF6B5D7BR4A2T2A2FE3AE4AE10AF8A3E8O8D3F19DF18D9A2F20AF6AE6A13BC3F5BCBC11BF6B5D7BR8A2FE3AE4AE10AF8A3E4OGL8G8IQ.J.J16.",
        "12.I.I.J2K2JQS2I5HG5L2G2MGCB4C3B2C7BC9D4B2R8A2FE16AE2AE9AE3A6O8D2F39DE8A2F15AREAR14AC6B3C5B2FCB5CB4C3B2C7BC9D4B2R4A2T2A2FE16AE2AE9AE3A6O8D2F22D2T15DE8A2F15AR2TR14AC6B3C5B2FCB5CB4C3B2C7BC9D4B2R4A2T2A2FE16AE2AE9AE3A6O8D2F39DE8A2F15AREAR14AC6B3C5B2FCB5CB4C3B2C7BC9D4B2R8A2FE16AE2AE9AE3A2O4G2N3MG8ISJQJ.J.K.P11.",
        "13.I.I.K.4J4H3Q7G2MGCB5C3BC2B2FC3B10DF14A2E8AEAE5AE2FE6A5EAFA5O28D2F14DF4DEAE15AEAE7AE2FE6AE3AEAE6B3CB2C2B3C4BCB5C3BC2B2FC3B10DF9A2T3A2E8AEAE5AE2FE6A5EAFA5O28D2F3D2T9DF4DEAE15AEAE5A2TE2FE6AE3AEAE6B3CB2C2B3C4BCB5C3BC2B2FC3B10DF9A2T3A2E8AEAE5AE2FE6A5EAFA5O28D2F14DF4DEAE15AEAE7AE2FE6AE3AEAE6B3CB2C2B3C4BCB5C3BC2B2FC3B10DF14A2E8AEAE5AE2FE6A5EAFA2OGLGN3MLG7I.S.J.J.K14.",
        "10.I.I.I.J.2K7JU2QG4NMG2MG7C3B2C3FC13DE24A3E5A3F7A2E6AE4O27D3F20D2E14A4E7A3FE6AE3A2EC6B3CB2C9B7C3B2C3FC13DE9A2T13A3E5A3F7A2E6AE4O27D3F3D2T15D2E14A4E5A2T3FE6AE3A2EC6B3CB2C9B7C3B2C3FC13DE9A2T13A3E5A3F7A2E6AE4O27D3F20D2E14A4E7A3FE6AE3A2EC6B3CB2C9B7C3B2C3FC13DE24A3E5A3F7A2E6AEOGLG3M2LG6IHS2J.J.K.J13.",
        "15.J.K.K.P8JG3N2MG2MGF4CF2B2D2BOF10DER2DEA3E15A2EFE2AEFE5A2F2E6A4E4A3E2O15DF4DF6DRF10D2O10D2E11ARF3EAF6A2F2E8AEAE11B6C6BF4CF2B2D2BOF10DER2DEA3E6A2T7A2EFE2AEFE5A2F2E6A4E4A3E2O15DF4DF6DRF4D2T4D2O10D2E11ARF3EAF4A2T2F2E8AEAE11B6C6BF4CF2B2D2BOF10DER2DEA3E6A2T7A2EFE2AEFE5A2F2E6A4E4A3E2O15DF4DF6DRF10D2O10D2E11ARF3EAF6A2F2E8AEAE11B6C6BF4CF2B2D2BOF10DER2DEA3E15A2EFE2AEFE5A2F2E6A4E4A2EGLG2M3LG3I3S3J.J.K16.",
        "8.Q.I.H.Q.11K3JG2N3MLGMLGB5C17DFRDR20AEF23AEF4AE2AE2O14DF24D2F11DE3A2E2AE3AFRA3EAE6ARE7AEAFE3C9B6C5BF2B5C17DFRDR11A2T7AEF23AEF4AE2AE2O14DF19D2T3D2F11DE3A2E2AE3AFRA3EAE2A2T2ARE7AEAFE3C9B6C5BF2B5C17DFRDR11A2T7AEF23AEF4AE2AE2O14DF24D2F11DE3A2E2AE3AFRA3EAE6ARE7AEAFE3C9B6C5BF2B5C17DFRDR20AEF23AEF4AE2A3GM4LG10J2K.J.H.I3.I7.",
        "13.S.P.K.10KPGN3M2LG2LGCB4C20D11AE9A3E8AEAE12AE2A3E4AO53D7A3EA2R2A4EO2B3O2A2E4A2ERD3C10BCB4C6B2CB4C20D11AE2T7A3E8AEAE12AE2A3E4AO34D2T17D7A3EA2R2A4EOB2T2O2A2E4A2ERD3C10BCB4C6B2CB4C20D11AE2T7A3E8AEAE12AE2A3E4AO53D7A3EA2R2A4EO2B3O2A2E4A2ERD3C10BCB4C6B2CB4C20D11AE9A3E8AEAE12AE2A3E2A3G5L2G8J2K.J.U14.",
        "6.P3.S.J.J.K.12KG3M3L2GLG5BC20D49AE8A55DRA2E2A4EA6D3C5O4ARC4B3C13B3C12BC20D13A2T34AE8A35D2T18DRA2E2A4EA6DC2T5O4ARC4B3C13B3C12BC20D11A2T36AE8A55DRA2E2A4EA6D3C5O4ARC4B3C13B3C12BC20D49AE5AGN8G11K.S.H.S.I9.",
        "15.K.K.K.7JPKG2M3L2GN2G6B20D8A3E19AR5A2EAE9A3E6AO55DA2E2A11D2BC4ORAR3C5B5C11BCBC5B2C6B20D8A3E2A2T15AR5A2EAE9A3E6AO34D2T19DA2E2A11DB2T4ORAR3C5B5C11BCBC5B2C6B20D8A3E2T17AR5A2EAE9A3E6AO55DA2E2A11D2BC4ORAR3C5B5C11BCBC5B2C6B20D8A3E19AR5A2EAE9A3E4AGMG4M2LG7K.K.J.I.H12.",
        "4.Q3.K.J.J.K.2K2J8P2J3G3LG2NG2BCBC2B20D2F9AE5AEAE7A2E2FR16A2E2FE5AR41D2F27D2FBC4O5BC7B2F4C8B3C2BCBC3BCBC2B20D2F9AEA2T2AEAE7A2E2FR16A2E2FE5AR35D2T4D2F27DF2TC4O5BC7B2F4C8B3C2BCBC3BCBC2B20D2F9A2T4AEAE7A2E2FR16A2E2FE5AR41D2F27D2FBC4O5BC7B2F4C8B3C2BCBC3BCBC2B20D2F9AE5AEAE7A2E2FR16A2E2FE3AGMG3M2L2G4J5K2JI.I.H.I.I3.S3.",
        "13.K.K.J.P2SI6HGM2L3G3NGC2BCB2F20D2FE15ARFR7A3F8A2E8AE2F3AE2AR10DF8D2F20D2F17DF8D3F2B3O2BC9BCB2FCBC4B3C7BF4C2BCB2F20D2FE10A2T3ARFR7A3F8A2E8AE2F3AE2AR10DF8D2F14D3T3D2F17DF8DF3TB3O2BC9BCB2FCBC4B3C7BF4C2BCB2F20D2FE8A2T5ARFR7A3F8A2E8AE2F3AE2AR10DF8D2F20D2F17DF8D3F2B3O2BC9BCB2FCBC4B3C7BF4C2BCB2F20D2FE15ARFR7A3F8A2E8AE2F3AEGMG2M3L2G3Q2J4K.J.Q.H.Q10.",
        "10.K.K.K.J.PHQI3H3IHG5LG2NG2C2BC2B2F7DF11DRFE2AE13AFR6A2EFR7AF12AF3AEFER20D2F7DF12DF4DF7D4BCF2C3B2D2CFC2B2OC2BF12BF2B2C4B4C6B4C2BC2B2F7DF11DRFE2AE7A2T4AFR6A2EFR7AF12AF3AEFER20D2F7DF6D3T3DF4DF7D4BCF2C3B2DC3T2B2OC2BF12BF2B2C4B4C6B4C2BC2B2F7DF11DRFE2AE5A2T6AFR6A2EFR7AF12AF3AEFER20D2F7DF12DF4DF7D4BCF2C3B2D2CFC2B2OC2BF12BF2B2C4B4C6B4C2BC2B2F7DF11DRFE2AE13AFR6A2EFR7AF12AF3AEGL2M4LGNGS2Q2J4K2J.Q.I.I3.H3.J.",
        "15.K.P.S.4IH2IHG5LG2NG2C7B19D2E18AE7AEAE7AE15A5E54DC4B3C5BCB2C3BC16B12GC8B3C7B19D2E11A2T5AE7AEAE7AE15A5E37D3T14DC4B3C5BC3T3BC18B5C4B2C8B3C7B19D2E9A2T7AE7AEAE7AE15A5E54DC4B3C5BCB2C3BC18B5C4B2C8B3C7B19D2E18AE7AEAE7AE15A2E2GM5LGNGQHSJPKJ3K.J.J12.",
        "8.J.K.K.K.JQ10IHG4LG2N2MG8B19DE13AE15AE10AE2R14A54D5C2BC2B2C12B2C9BC2GLG5N2M2L6G3B2C9B19DE12A2T15AE10AE2R14A39D3T12D5C2BC2B2C2B3T7B2C9BC5B4CB6C6B2C9B19DE10A2TAE15AE10AE2R14A54D5C2BC2B2C12B2C9BC5B4CB6C6B2C9B19DE13AE15AE10AE2R12A2G6LGNGQI2JPK2J5K.J.U.S.S.J.K.",
        "13.K.K.Q.9I2HG3LGN3MG7BCB18DE6AE34A2R14A54DB4C30BG3LG4N2M3LG2M3L2G3C8BCB18DE6AE6A2T26A2R14A40D3T11DB4C8B3T25B3C4BC7B4C8BCB18DE6AE2A2T30A2R14A54DB4C36B3C4BC7B4C8BCB18DE6AE34A2R12A2G6LGNGH3JPJUHJP2K.K.J.I.J6.",
        "10.K.K.K.J.10I2HG3LG3MLGF9B9DF6D2E38A3RFR14A11D2F2DF18DF18D2B4C8BC9B12G3LG4N2M4LGM6L4GF9B9DF6D2E13A2T23A3RFR14A11D2F2DF18DF6D4T8D2B4C6B4T13BCBF7BCBC2BC9BCB2CFE2BF9B9DF6D2E9A2T27A3RFR14A11D2F2DF18DF18D2B4C8BC14BCBF7BCBC2BC9BCB2CFE2BF9B9DF6D2E38A3RFR12A2G5LGNMG2J3KSU2IJP3KJ.J.J.J.K.K.",
        "15.K.H.I.4I3HQUG3LG2M2LG4B3C4B7D2F5DER9AF2A2E23A2E2A2FR5ARAR5ARDF9D2F20D2F16DF2B4CBCBC12B3G5LG4L2GL4G2N2M4L4G5LG2NM6GC4B7D2F5DER9AF2A2E2T21A2E2A2FR5ARAR5ARDF9D2F20D2F8D4T4DF2B4CBCBCB4T13B3C2F6B2C7BCF3BCBC2BC2F6B3C4B7D2F5DER9AF2T2E23A2E2A2FR5ARAR5ARDF9D2F20D2F16DF2B4CBCBC18B3C2F6B2C7BCF3BCBC2BC2F6B3C4B7D2F5DER9AF2A2E23A2E2A2FR5ARAR5A8GMGJ2KPJHQH2Q.J.K.K.J.J.K4.",
        "8.K3.K.K.JHU6I3HIQ6GL3GB6C5B6DF6DE2FE8AEA2EF22AE3AF7A2FE4AR34DF7D2F7DBC2B2CFCBCBC8B4G7LGM7G4NG2M2L5G3N2G2LGN3M4L2G5B6DF6DE2FE8AEA2E2T21AE3AF7A2FE4AR34DF7D2F2D5TBC2B2CFCBC5T8BC4BC2B2CFC6B2FC6BC3B2C3B2C5B6C5B6DF6DE2FE8A2T2EF22AE3AF7A2FE4AR34DF7D2F7DBC2B2CFCBCBC11BC4BC2B2CFC6B2FC6BC3B2C3B2C5B6C5B6DF6DE2FE8AEA2EF22AE3AF7A2FE4ARG5N2MGLG3JQI4HIH2J3K.P.K.K.J.",
        "17.H.6IQ4HG3N2M2GNGF6C5BDF8DOD5E4A2EAE3AF5A2E15AF4AR2AEAE2AEAE5A16DR12DF21D3BCBF3B3C7BGM2LG6LG4ML2G7N4G2N2MG4NM3G3M4LG2N2G3BDF8DOD5E4A2EAE3AF2T3A2E15AF4AR2AEAE2AEAE5A16DR12DF18D16T15BF2B4CBC6BC4BCB4CBCB4C4BF6C5BDF8DOD5E4A2EAE2TAF5A2E15AF4AR2AEAE2AEAE5A16DR12DF21D3BCBF3B3C16BF2B4CBC6BC4BCB4CBCB4C4BF6C5BDF8DOD5E4A2EAE3AF5A2E15AF4AR2AEAE2AEAE5AG4N3ML2GPUQSIQ3IUSUHJK.K.K.K.J.H",
        "14.K.J.U6IU2HIUG2N2MLG2NG2F5C6B2C6DOFD8A3E11AEAE11A2E6AE2AEFA2E2AE3AEAE15D2F20DF12D2BC8BC5B2GM3L7G4M3LG6N2MG3N3MG3N3MGN4G3LG3NMG3B2C6DOFD8A3E7A2T2AEAE11A2E6AE2AEFA2E2AE3AEAE15D2F20DF12D10TBC13B4C5BC2BF17BC2BC6B2F5C6B2C6DOFD8A3EA2T8AEAE11A2E6AE2AEFA2E2AE3AEAE15D2F20DF12D2BC8BC13B4C5BC2BF17BC2BC6B2F5C6B2C6DOFD8A3E11AEAE11A2E6AE2AEFA2E2AE3AEAG3N3M2LGMG2IHQ5IH2IHJK.K.K.J.S.",
        "17.I.I.4I2HIHSGN2M2LG2NG6C7B2CB5DO2F14AE8AFE22AE2FAE8AE12DF24D2F11D4C3B2C3BFC3G2M4LG5NG3M4LG5N2MLG2N3ML3N3MLG5N3G3N2MLG2B2CB5DO2F14AE3A2T3AFE22AE2FAE8AE12DF24D2F11D4C3B2C3BF3C5BC3B4C6BCB2F2C4B2C6BC2BC5BF2B6C7B2CB5DO2F12A2TE8AFE22AE2FAE8AE12DF24D2F11D4C3B2C3BF3C5BC3B4C6BCB2F2C4B2C6BC2BC5BF2B6C7B2CB5DO2F14AE8AFE22AE2FAE8AG2N3M3LGMG12I.S.K.K.J3.S",
        "12.P.K.J.UIH5IHQ2JG2M3LG3NG2C2BC7B5C6D14AE7AE5AE19A2R9A2EO11DF37D5CB3C3BC2G3M4LG5NMG2M5LG4N2M2LGN3ML9G4N3MG2N2M3LGB5C6D14AE3A2T2AE5AE19A2R9A2EO11DF37D5CB3C3B4C9BCB2C6B6C4B3C5B2C4B3CF2B3C2BC7B5C6D12A2TE7AE5AE19A2R9A2EO11DF37D5CB3C3B4C9BCB2C6B6C4B3C5B2C4B3CF2B3C2BC7B5C6D14AE7AE5AE19A2R9AEGN3M4LG2MG7I3HS2IQ.K.J.P.H.",
        "17.I.IHIU3IQ2JPGM4LG3NG2C2BF7B4C5BC8AE6AE16AFE8AE7AR3AE2A2FR3E19DF24D2F3D3C2B4C2B2G2LGM5LG4N2MLM6LG3N2M2L8GJ2PJPSH3GN3M2LG2M5LG4C5BC8AE6AE3A2T11AFE8AE7AR3AE2A2FR3E19DF24D2F3D3C2B4C5BC5BF7BC2BC6B2C5B2FC5B2C2BC2B2C2B4C2BF7B4C5BC8AE4A2TE16AFE8AE7AR3AE2A2FR3E19DF24D2F3D3C2B4C5BC5BF7BC2BC6B2C5B2FC5B2C2BC2B2C2B4C2BF7B4C5BC8AE6AE16AFE8AE7AR3AE2A2FREG3M4LG3MG10IU.Q.J.K.I.S2.",
        "14.K.P.9JKPKG5LG2NMG2C8BC3B2C5BC2A2E5AF8AR14A2E6A2ER13A3FERA44D3F2DBC3B3CB2GL3GN8G2N2M2LGL13G7JKPK2JPS4HG2M3LGM6L2GB2C5BC2A2E5AF8ARA2T11A2E6A2ER13A3FERA44D3F2DBC3B3C4BC6BCB2C7B4C11B3F8B3CB2CB5C8BC3B2C5BC2A2E5AF2A2T4AR14A2E6A2ER13A3FERA44D3F2DBC3B3C4BC6BCB2C7B4C11B3F8B3CB2CB5C8BC3B2C5BC2A2E5AF8AR14A2E6A2ER13A3FEG2M5LG3MG12I.Q.K.J.I.I.",
        "19.P.2P4JKPKG5LGN2MG2C4BF5B2C2F5BC2A2EAE3AR6AE2FR6A2RE3AEAF5A2E2FR13A2E3AR3D2F15DF7D2F18DBC3BE9G4NG4NGM6G2HIQ2J4K6P4JKP2KJPS5H2G2L3G5L2GMG2F5BC2A2EAE3AR6AE2FR2T4A2RE3AEAF5A2E2FR13A2E3AR3D2F15DF7D2F18DBC3BEF4C8BC2BF6BC2F2C4BCB2C6BC3BC2B2F3C3B5C4BF5B2C2F5BC2A2EAE3AR2A2T2AE2FR6A2RE3AEAF5A2E2FR13A2E3AR3D2F15DF7D2F18DBC3BEF4C8BC2BF6BC2F2C4BCB2C6BC3BC2B2F3C3B5C4BF5B2C2F5BC2A2EAE3AR6AE2FR6A2RE3AEAF5A2E2FR13A2EA11GMG11I.I.J3.I4.",
        "12.J.K.K.12KG3L4GMLGC5BC4BC2B2F5BC2A2EF2E2AR6AE3FE4AE2FE2A2E8AE2FR9AF3A2E2A2E3D3F6D2F14D2F10DF7DBC3B2G4N2M2G3NMG4N2G2I6HIQ2J18KJP6H2S9GLG2MG2F5BC2A2EF2E2AR6AE3F2T3AE2FE2A2E8AE2FR9AF3A2E2A2E3D3F6D2F14D2F10DF7DBC3B3F6B2FC2BC9BC2F2C6B2CF2B2C8B3F4CBC2FC5BC4BC2B2F5BC2A2EF2E2AR2A2T2AE3FE4AE2FE2A2E8AE2FR9AF3A2E2A2E3D3F6D2F14D2F10DF7DBC3B3F6B2FC2BC9BC2F2C6B2CF2B2C8B3F4CBC2FC5BC4BC2B2F5BC2A2EF2E2AR6AE3FE4AE2FE2A2E8AE2FR9AF3A2E2AG5NMG2N2G5IHI3H3IQ.K.J.I.I.",
        "17.J.3JP7KGL2G3NM2GFC5B2C6B2F2B3CBE3A2F12AF2E5AEF3A2E8AE2F9AR2FA2E3A2E4DF8DF14D2F10D2F6D5B2G3N3MG3N2MG2N2GI10HQ2J2KP6JP8K2JQ5H4I3G4N6GF2B3CBE3A2F12AFE2T4AEF3A2E8AE2F9AR2FA2E3A2E4DF8DF14D2F10D2F6D6BF7BCF2C7B5C2FC7B2C2F12BF2C5BCFC5B2C6B2F2B3CBE3A2F6A2T4AF2E5AEF3A2E8AE2F9AR2FA2E3A2E4DF8DF14D2F10D2F6D6BF7BCF2C7B5C2FC7B2C2F12BF2C5BCFC5B2C6B2F2B3CBE3A2F12AF2E5AEF3A2E8AE2F9AR2FA2E3AG4N2MG2NG5I5H.I.I.J.K6.",
        "14.J.J.10J2K2G4N2M2GC3BCB4C9B3CBE3AERE9AEA2E11AE10AERE4AE5A2E7AE47DBC2BGMG2N3MLG2N2ML3GQ11HU2J2K14J3K2J6H7IG2N3MG2NG3B3CBE3AERE9AEA2EA2T8AE10AERE4AE5A2E7AE47DBC4BC6BC2BC6B7CBC7B5C10B3C7B2C3BCB4C9B3CBE3AERE4A2T3AEA2E11AE10AERE4AE5A2E7AE47DBC4BC6BC2BC6B7CBC7B5C10B3C7B2C3BCB4C9B3CBE3AERE9AEA2E11AE10AERE4AE5A2E5AG3N2MLG2NG5I6H2I.I.K.J.H.H.",
        "17.P.P.6P2JKG4N3M2G5BF3C10BCFCB2EA2E9AEAE15AFE10A3EF7A2E7AE17DF14DF14DBC2BGMGN3M2LGN2M2G3JSHI8HS2J3KJ12P2J2K2J6H7IGN3MLG3NG2BCFCB2EA2E9AEAE4A2T9AFE10A3EF7A2E7AE17DF14DF14DBC4BC13BF4B3C3BC3BF6BC10BCB2C3BC9BF3C10BCFCB2EA2E6A2TAEAE15AFE10A3EF7A2E7AE17DF14DF14DBC4BC13BF4B3C3BC3BF6BC10BCB2C3BC9BF3C10BCFCB2EA2E9AEAE15AFE10A3EF7A2E6AGN2MLG2NMG5I3H.H.I.I.J8.",
        "12.K.P.P.P.8PJKG3N3ML2G4BC2FC8B4CFC2B3E11AFAE14A2F11A2EFRE4A2ED5A3EF16D2F13DF14DBCBGM2LG2M3LG2MG2KP2JSHI3HUHISQJP3KJ14PJ2K2JS7H3I3HG2M2LG4NG2CFC2B3E11AFAE3A2T9A2F11A2EFRE4A2ED5A3EF16D2F13DF14DBCBFB4C11B2F3B4C6BF2C4BC10BFBC3B2C8BC2FC8B4CFC2B3E7A2T2AFAE14A2F11A2EFRE4A2ED5A3EF16D2F13DF14DBCBFB4C11B2F3B4C6BF2C4BC10BFBC3B2C8BC2FC8B4CFC2B3E11AFAE14A2F11A2EFRE4A2ED5AEG2M2LGN2MG3I9HI.J.K.J.S3.",
        "17.H.H.H.3HQPJPG2N3M2L2G4B4C8B3C2BFCB2E13AF16AR14AFE4AE8AEARF31DF13DB2CG3LGM4LGMG2J2K3JIQ2HS3HQ2J3KJ3PS9HQPJP2KJS7H3I3HIG3LG4NMG2BFCB2E13AF5A2T9AR14AFE4AE8AEARF31DF13DB3CF3BC16B4C6BCFC14BCBF4B2C8B4C8B3C2BFCB2E7A2T4AF16AR14AFE4AE8AEARF31DF13DB3CF3BC16B4C6BCFC14BCBF4B2C8B4C8B3C2BFCB2E13AF16AR14AFE4AE8AGM3LG3MG3I7H.H.H10.",
        "14.P.Q.7HUISPJGN3M3L2G4B3C9B2C4BCBC16AE2A2E17AE7A8E6A2EAEAE44D2BCG3L2G3L3G2H2J3K3J2SJIH3JP3KJ2PSQ8HUISPJ2KJQ3I4H3I3HIHGL5G2ML2GBCBC16AE2AE2T16AE7A8E6A2EAEAE44D2B3C3BC16B4C6BCBC14B3C3B3C8B3C9B2C4BCBC8A2T6AE2A2E17AE7A8E6A2EAEAE44D2B3C3BC16B4C6BCBC14B3C3B3C8B3C9B2C4BCBC16AE2A2E17AE7A8E6AEGL4G2MLG3I9HI.J.K.J5.",
        "15.H.H.H.S5H2SJG3M4L2GB5C8BCB2C7BCR4AE9AEARFR2E8A2E4AE6A2EA7E13A2DF40D2BG4L4GLG5HJP2JK6J.2JP3KJ2PS5H.S.H.H.S.J.K.J.H.11HSI3G2N4GL2G3BCR4AE9AEARF3T8A2E4AE6A2EA7E13A2DF40D3B5CBF2C8B7C7B3C4BC5B3C3B6CF2C4B5C8BCB2C7BCR4AE3T6AEARFR2E8A2E4AE6A2EA7E13A2DF40D3B5CBF2C8B7C7B3C4BC5B3C3B6CF2C4B5C8BCB2C7BCR4AE9AEARFR2E8A2E4AE6A2EA7E7A2G4N2GLG8H.H.H12.",
        "8.K3.S.H.5HS5H2SG3M5LG2B3C8B3C9B3C2EA5E8A3FE2AE2A3ER2E2A3E6A2E3A2EB2E14A3F39D2B7G3MG6HS2PJKJ2P4J4KJPS8HS5H2S2J2KJI12HIH2JG6NM3G2B3C2EA5E8A3F2TAE2A3ER2E2A3E6A2E3A2EB2E14A3F39D3B5C3FC8B7C20B3C3B5C3F5B3C8B3C9B3C2EA2E2TE8A3FE2AE2A3ER2E2A3E6A2E3A2EB2E14A3F39D3B5C3FC8B7C20B3C3B5C3F5B3C8B3C9B3C2EA5E8A3FE2AE2A3ER2E2A3E6A2E3A2EB2E7AG4N2ML2G11H.I.J.K3.J3.",
        "13.H.H.I.3HS5HI10G2B3CB2F4BCBFC9B2C2BEA2E2FE3AE3AER4E5A2E2F4AEAFEAEAE6AE4A2E2F8A3EA2E6DO2F6DF18DEF2DGN2M2LG3MGHS3H2SU3P2J2K.KPK.2KJ.S2H.H2I.H.H.H.H.H.J.K.J.S.H.8HIQ2JG5N2ML2G2B2C2BEA2E2FE3AE3AER2E2T5A2E2F4AEAFEAEAE6AE4A2E2F8A3EA2E6DO2F6DF18DEF2D4B7C7BC2F3CBCBFCB3C6B2C5BEFC3B3CB2C7B3CB2F4BCBFC9B2C2BEA2E2TE3AE3AER4E5A2E2F4AEAFEAEAE6AE4A2E2F8A3EA2E6DO2F6DF18DEF2D4B7C7BC2F3CBCBFCB3C6B2C5BEFC3B3CB2C7B3CB2F4BCBFC9B2C2BEA2E2FE3AE3AER4E5A2E2F4AEAFEAEAE6AE4A2E2F2AG3N2M2L2G8H.H.S.J10.",
        "10.H.H.H.I.I9HQG5NM3GC5B3F4CE2F3BFCBC3BC3B2E3FE8A2E3AE3A3E3F2R2A3FE2AF7AE2A2E3FR5AEA2EAREAEAR4E3F4D3F3DF12D3FDCG2M3LG3MG9IHS2PJP6KJP6HI.I2H.H.H.H.Q.J.K.J.H.7HI2H4JG3N2M3L2G2BC3B2E3FE8A2E2A2T3A3E3F2R2A3FE2AF7AE2A2E3FR5AEA2EAREAEAR4E3F4D3F3DF12D3FDC3B2C3B2C8BC3F3CB3F3CF6B4C2B3F2C2BC2B3C4B2C5B3F4CE2F3BFCBC3BC3B2E2TFE8A2E3AE3A3E3F2R2A3FE2AF7AE2A2E3FR5AEA2EAREAEAR4E3F4D3F3DF12D3FDC3B2C3B2C8BC3F3CB3F3CF6B4C2B3F2C2BC2B3C4B2C5B3F4CE2F3BFCBC3BC3B2E3FE8A2E3AE3A3E3F2R2A3FE2AF7AE2A2E3FRAG2N2M2L3GI4H3IS.S.J.J3.K5.",
        "15.H.I.I.I6HIG4N3M2G2C4BC2F4C3F2B5C3BC3B2E2F11AE8A2ER2F4A3FE14AE2FR9A3E4RAEA3E2F4A3F16D2FD2G2M3LG3MG10I.I.P.K.K.K.J.P.H.S.H.I.I.I.H3.H3.K.K.S.Q.H.3H2S4JP2KGN2M4L2G2BC3B2E2F11AE2A2T4A2ER2F4A3FE14AE2FR9A3E4RAEA3E2F4A3F16D2F4D2B2C2B3C8B2C2F4C3F4C7B3C2B2FBC3B2CB5C2B3C4BC2F4C3F2B5C3BC3B2E2T11AE8A2ER2F4A3FE14AE2FR9A3E4RAEA3E2F4A3F16D2F4D2B2C2B3C8B2C2F4C3F4C7B3C2B2FBC3B2CB5C2B3C4BC2F4C3F2B5C3BC3B2E2F11AE8A2ER2F4A3FE14AE2FR2AGN2M3LGNGHQ4H2I.S.J12.",
        "8.P.S.H.H.6I6HG4N3ML2G2C3B8C4B6C8BOAR5AE4AEF7AE2A3E4A4E13AEAE11ARF2AEO2E5AE6A3E3AR3E10D2G2M4LG2MG14I.JPK.3K.PHS.3H.3I.I.H.H.H.I.J.K.J.Q2H.H2IHS5J3KG2M5L2G7BOAR5AE4AEF2A3T2AE2A3E4A4E13AEAE11ARF2AEO2E5AE6A3E3AR3E15D3C2BCFC10BC2B3C3B4C5B3C10B5C2BF2CB3C3B8C4B6C8B3T5AE4AEF7AE2A3E4A4E13AEAE11ARF2AEO2E5AE6A3E3AR3E15D3C2BCFC10BC2B3C3B4C5B3C10B5C2BF2CB3C3B8C4B6C8BOAR5AE4AEF7AE2A3E4A4E13AEAE4AG2M3LG2NG2SIH3IHS2J.J.K.K3.K3.",
        "13.H.I.I.6IUHIG3N3M2L2G2C2B8C5B6C8BCR4AE6AF8AE9A3E4AE3AE6A3E2ARE3R3AF3AEBE13A2E6A3EDF7D2GM4L2G2MG11I.I.I.P.K.K.J.Q.H.H.I.I.I.I3.U7.K.J.Q.S.H.I3J2P4KGM4L3GNG6BCR4AE6AF4A2T2AE9A3E4AE3AE6A3E2ARE3R3AF3AEBE13A2E6A3EDF12D5CF4BC9B6C10B3C5B3C2B3C3BF3BCB2C2B8C5B6C8B2T4AE6AF8AE9A3E4AE3AE6A3E2ARE3R3AF3AEBE13A2E6A3EDF12D5CF4BC9B6C10B3C5B3C2B3C3BF3BCB2C2B8C5B6C8BCR4AE6AF8AE9A3E4AE3AE6A3E2ARGM4LG2NG2S2HIQIS2J.J.K10.",
        "10.H.S.11I2HSG2N3M3L2G4B5C8B5C11B3A2E2FE6AE4A2E4AE10A2E4A3E9AE2FR8AEO18A3EA2E8DGL2G4LG2MG2H11I.I.J.K.K.K.U.H.S.I.I.I.I.I.I.H3.J.K.K.Q.I.H.I3JP2K5JGL3G2NG2NG7B3A2E2FE6AEA3T2E4AE10A2E4A3E9AE2FR8AEO18A3EA2E13DFR2C17B7C8B3C6B3C2B2F2C6BC5B5C8B5C8B3T3A2E2FE6AE4A2E4AE10A2E4A3E9AE2FR8AEO18A3EA2E13DFR2C17B7C8B3C6B3C2B2F2C6BC5B5C8B5C11B3A2E2FE6AE4A2E4AE10A2E4A3E9AG4LG2NMGS3H3I3JP2K.J.J.K5.",
        "11.H.H.I.I.I.5I2H3G2M4L2G3B6C9B4C3BF4BCBC3A2E2F18AE8A3E4ARF10A2E2F2R8AE5AEAF2E7A3E4AF7DG2L6GMG9I.I.I.I.I11.H3.I.I.I19.S.H.J.2K3J4P2G4N2MGNG4BCBC3A2E2F10A2T6AE8A3E4ARF10A2E2F2R8AE5AEAF2E7A3E4AF12D2F2C16B5CBC5B5CF9BC2B2F3C10B6C9B4C3BF4B2TC3A2E2F18AE8A3E4ARF10A2E2F2R8AE5AEAF2E7A3E4AF12D2F2C16B5CBC5B5CF9BC2B2F3C10B6C9B4C3BF4BCBC3A2E2F18AE8A3E4ARF10AEG3L2GN2MGJQH3S2J.K.J12.",
        "4.K3.S.H.H12I3HG2N2G2L3G3B6CF9BC2F4B2F6CR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA2R2AE2A2FE16AF2E8AE2F4R2F6D4G4N3GH11I.I.I.J.K.K.J.S.H.H.I.I.I.I.I.I.H.H3.K.K.J.J.3JP2K3J2P2SIG4N3MGMGF6CR4E2FR3AE5A3TAE3AF5A5E2FR3A2F3EA2R2AE2A2FE16AF2E8AE2F4R2F11D2F2C16BF6C3BC2F4C2F7B2C2B2F2C10B6CF9BC2F4B2F2C3TCR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA2R2AE2A2FE16AF2E8AE2F4R2F11D2F2C16BF6C3BC2F4C2F7B2C2B2F2C10B6CF9BC2F4B2F6CR4E2FR3AE7AEAE3AF5A5E2FR3A2F3EA2R2AEA5GN2MGP7JP2KJ.J.P.S.P.P3.",
        "9.H.H.I.I.8I3HG2N2M3GNG3B4CBC11BFBC3B2F4C2FC2E14A2E4A2EA3EA6EF2RA2E2F3EA2F3E23AE8AEF5R2F4D2F3G5NMG3H9I.I.I15.I3.I19.J.J.J.K.J.3P4SHG2N3M2L2GF4C2FC2E14AE2T3A2EA3EA6EF2RA2E2F3EA2F3E23AE8AEF5R2F4D2F7D2C11BC14BCF5C2F4B2F2BC2B3C11B4CBC11BFBC3B2F2C2T2FC2E14A2E4A2EA3EA6EF2RA2E2F3EA2F3E23AE8AEF5R2F4D2F7D2C11BC14BCF5C2F4B2F2BC2B3C11B4CBC11BFBC3B2F4C2FC2E14A2E4A2EA3EA6EF2RA2E2F3EA2F3EG5NGMLGKP5JP2KJ.P.P10.",
        "6.J.I.H.H.11I2HSGN3MLG2NG3BCF2C6BC6BC5B5C4F2E14A3EF3AEA8E2AE5A3E2A4F5AE13AF21AEO3D3FGLG4N2MG6H3I2H.I.I.Q3.K3.J3.H3.I.I.I.I.I3.H7.K.K.K.K.3KJPQ3S4HGN3M2L3G4C4F2E14AE3T3AEA8E2AE5A3E2A4F5AE13AF21AEO3D4F7D11BCF2C5BC6B3C9B4F3BC14BCF2C6BC6BC5B3C3T3F2E14A3EF3AEA8E2AE5A3E2A4F5AE13AF21AEO3D4F7D11BCF2C5BC6B3C9B4F3BC14BCF2C6BC6BC5B5C4F2E14A3EF3AEA8E2AE5A3E2A4F3AG4NM3G2KP7KJPQH.H.S.H3.Q.",
        "11.H.H.I.2I8HSG3M2LG2NG3B3C5B3C13BC2BC3FB2E8AEAED3A6E5A4E3AEA5E4A3FE5AE7AE8AE6A6E3AEA2E4D2FG2L4N2MG2S2H2U4HS.H.I43.K.K.K.J.Q7HG3M2L2G2NG2BC3FB2E8AEAED3AE2T3E5A4E3AEA5E4A3FE5AE7AE8AE6A6E3AEA2E4D3F8D12B3C22B2C3F4B2C13B3C5B3C13BCB2T3FB2E8AEAED3A6E5A4E3AEA5E4A3FE5AE7AE8AE6A6E3AEA2E4D3F8D12B3C22B2C3F4B2C13B3C5B3C13BC2BC3FB2E8AEAED3A6E5A4E3AEA5E4A3FE3AG3N2MG2NG8K.J.H.H.H8.",
        "P3.K.J.U.H.4H3I8HG3M3LG2NG3B3C2BCB4C4B3C8B3C2F2BCR14A4EAE5A4E5A5E3A2E2FE5AE14AEAE6A3E4A2ER3E5DFGLG3N2MLG2HI4H3IHS2U.J.J.P3.K3.U3.H.H.I.I.H.H.H11.K.K.K.K.2J10HGM2L2G2N2MG3C2F2BCR14AE3TAE5A4E5A5E3A2E2FE5AE14AEAE6A3E4A2ER3E5D2F9D11B3C12BC8B4C2F2BCBC14B3C2BCB4C4B3C7B3TC2F2BCR14A4EAE5A4E5A5E3A2E2FE5AE14AEAE6A3E4A2ER3E5D2F9D11B3C12BC8B4C2F2BCBC14B3C2BCB4C4B3C8B3C2F2BCR14A4EAE5A4E5A5E3A2E2FE3AG2N3MG2NG8K2JS4H.H.H.H.H.",
        "9.H.H.H.12H2GM4LGNMG3B2C2B6C5B4CBF3C2BC5B2CDFRE10A2E11AF2E6AF2E7AE4AFE12AEA2E8AF2E4A2EF3E5DG2LG2N2MLG6H3QH.J.J.J21.H23.K.K.Q.4HS3HQG2LG3N2MLGC5B2CDFRE10A2EA2T8AF2E6AF2E7AE4AFE12AEA2E8AF2E4A2EF3E11DF4DC10B2C8BFC3BC3BF2B5CBC2B2CBF14B2C2B6C5B4CBF3CB2T5B2CDFRE10A2E11AF2E6AF2E7AE4AFE12AEA2E8AF2E4A2EF3E11DF4DC10B2C8BFC3BC3BF2B5CBC2B2CBF14B2C2B6C5B4CBF3C2BC5B2CDFRE10A2E11AF2E6AF2E7AE4AFG3M2L3NGJ6KJQ.H.S.H.H6.",
        "2.K3.K.J.H.H.9H2S2H2G5LG2MG4BF4C9B5C2F2CBC3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E14AE6A2EF2E7AEAE3A2EA2F3A4D4GN2MLG14J.K.K.K15.H.H.H.H.H15.J.K.K.JHI2HS6H3G3N2M2LG3BC3BCB2D3E6AEA3EF2T8A3E5A2FE2A3E14AE6A2EF2E7AEAE3A2EA2F3A16DC9BFC11BCBC3B2F6C3B3C17BF4C9B5C2F2C2T3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E14AE6A2EF2E7AEAE3A2EA2F3A16DC9BFC11BCBC3B2F6C3B3C17BF4C9B5C2F2CBC3BC3BCB2D3E6AEA3EF10A3E5A2FE2A3E8AG2M3LG2NGSJ5KJ2I2H.H.H.H.H.H.",
        "11.I.H.H.5HS2HSJGLG4LGMG5B2F6C4B2C4B2C2FC7B4C3DE7A2E3A2F12A2E4A2F3AE15A3E4AEA2FE8A2EA2E3AEF3AE2DGN2MG2M2LG9J.J.K.P.K47.K.Q.3I3H3IGMG2N2M3LG5B4C3DE7A2E3AF2T11A2E4A2F3AE15A3E4AEA2FE8A2EA2E3AEF3AE15D2B7CB2FC5B2C3BCBC4B2F11C3B3CBCBC7B2F6C4B2C4B2C2FC2T5B4C3DE7A2E3A2F12A2E4A2F3AE15A3E4AEA2FE8A2EA2E3AEF3AE15D2B7CB2FC5B2C3BCBC4B2F11C3B3CBCBC7B2F6C4B2C4B2C2FC7B4C3DE7A2E3A2F12A2E4A2F3AE9AGM4LGNMGI2J4K.Q.I.I.H3.H4.",
        "P3.J.K.K.J.2S7HSHS3JP7GLGC5BF6C4B2C3B6C3BC3B5C3BEARAF2AE5AF6AE7AE8A2E11A4EFR2AE4AFE2A3E5AEA4E3A3EDGN3MLG3LG3KP5JP6K.K3.P11.S3.H.H.H.H.J11.Q.U.J.K.JIU3I3H4I2GN2M4LGBC3B5C3BEARAF2AE5AF2T4AE7AE8A2E11A4EFR2AE4AFE2A3E5AEA4E3A3E15DCBF2C2B4CF6B2C3B2C3B6C2B6CBC2B3CB2CF2BC5BF6C4B2C3B5C2T2BC3B5C3BEARAF2AE5AF6AE7AE8A2E11A4EFR2AE4AFE2A3E5AEA4E3A3E15DCBF2C2B4CF6B2C3B2C3B6C2B6CBC2B3CB2CF2BC5BF6C4B2C3B6C3BC3B5C3BEARAF2AE5AF6AE7AE8A2E8AG5L4GQU2J3KJHUH2IH.H.H.H.H.",
        "9.K.J.H.2H2SH3S3JPK3G2N2M3G4B8C4BCF9C2B2C3B6CB3CO3FE7AE10AF2AE21AEAE3F3AE4AE10AFA2E5A3ERG3M2L5G11K.K.K47.K.K.J.3I3H3IHGL8G2C3B6CB3CO3FE7A3T8AF2AE21AEAE3F3AE4AE10AFA2E5A3ER14DB3F2B4C8B3C2BFC3B5C3B6C4B5C3F6B8C4BCF7C3TB2C3B6CB3CO3FE7AE10AF2AE21AEAE3F3AE4AE10AFA2E5A3ER14DB3F2B4C8B3C2BFC3B5C3B6C4B5C3F6B8C4BCF9C2B2C3B6CB3CO3FE7AE10AF2AE19AG3LG3NGIQSJ3K2J.H.I.H.H3.S2.",
        "2.S3.P.K.P.J.IHS2HUS4J2PK2G2N3MGNG3B2C10BC5B4CBC2B3C9B4C2F3E15AR17AE7A4E2F17AE2AE6A2E4AG2M2LG4NG13KJ.J.P.P15.I3.H.S.J15.H.J.K.P.SIHU6H2I2G4N2MG3C9B4C2F3E7A2T6AR17AE7A4E2F17AE2AE6A2E5AR12DB2F15B6C13B4C9BC2F6B2C10BC5B4C2T2B3C9B4C2F3E15AR17AE7A4E2F17AE2AE6A2E5AR12DB2F15B6C13B4C9BC2F6B2C10BC5B4CBC2B3C9B4C2F3E15AR17AE6A5G3NG2IHJ3KPJ2UH.H.H.H.H.H.",
        "11.K.J.J.6J5K2GN3MLGNG2B3C8BCB2F3B3C3BC3BF3C8B3C2BE3AE2A2E8AE2F13AF10ADA2ER3AE4A2E2AE3A2EA2F12AG2M3LG3NG5J5K.J.J.P49.K.J.S.7H2IG4N2MLGBF3C8B3C2BE3AE2A2E2A2T4AE2F13AF10ADA2ER3AE4A2E2AE3A2EA2F13AFAR11D6BC11B3C2F12BCF3C6B8C4B3C8BCB2F3B3CB2TC3BF3C8B3C2BE3AE2A2E8AE2F13AF10ADA2ER3AE4A2E2AE3A2EA2F13AFAR11D6BC11B3C2F12BCF3C6B8C4B3C8BCB2F3B3C3BC3BF3C8B3C2BE3AE2A2E8AE2F13AF8AG4MG3NG2IS2J3KJ.U.H.H8.",
        "4.H.Q.P.K.K.7JP5KPGN3M3LNGB4C2BF4B2C3FC3B5C5BC15BCR2A2E10AR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F12AGM3LG4NG5PJP3K2JP.P.I.U.I.H11.K3.J.J.J.K.K3.J3.S.S.H.H.Q.J.2K2JHI2SH2SH2IG3N2M2LG2BC15BCR2A2E5A3T2AR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F14A3E10D13BF4B2C3F11B2CB3C6B4CBC5B4C2BF4B2C3FC3B2C3T5BC15BCR2A2E10AR3FR7AE4A2O2E6A2E3AR3A2E3A3EAE5A3F14A3E10D13BF4B2C3F11B2CB3C6B4CBC5B4C2BF4B2C3FC3B5C5BC15BCR2A2E10AR3FR7AE4A2O2E4AG6MG2NGHIHQ2J3K2J3H.H.H.H.S.",
        "13.K.J.J.JP5K2JG3M4L2G2CF2CBC6BCBF10B2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E3AG4LG3NMG3SHUSJK.KJP.P.H43.H3.S.P.K.2JHSHS6HGN2M3LG5B3C10B2CB2EFE5A2T3A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E6A3E4AE4D3BC4BF2B4C3B3CF10B2F3C5B9C5B2CF2CBC6BCBF7B2TB2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR14AE2AFEA2EF2AE3A2F2E6A2E6A3E4AE4D3BC4BF2B4C3B3CF10B2F3C5B9C5B2CF2CBC6BCBF10B2F6B3C10B2CB2EFE6AE3A2F3E5A2EAE6DR3AG6MGNMG4HSJP2K.J.S.H.I6.",
        "10.J.K.K.3KP5K2JHG2M4L3GCF13B2C2B2C2B3CFC4B7C7B3C2BF8A2E3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF2AG3LG3NMG5HSQJ3KJ2P.H.H.I.I19.K3.K3.J3.H.H.H.H.H.H.H.P.2K2JSHS3HS2HG2M4LG3B7C7B3C2BF8A2T3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF5A2E6A2E3D3C3BF3B4C3BCBC11BF9B8C6BCF13B2C2B2CB2T2CFC4B7C7B3C2BF8A2E3A4E5AEOF8D16AF2E3A2EA2E3AR9AEF5A2E6A2E3D3C3BF3B4C3BCBC11BF9B8C6BCF13B2C2B2C2B3CFC4B7C7B3C2BF8A2E3A4E5AEOF8D2AG6MLG2MG4HSIJP3KJ.S.H.I3.H.",
        "15.K.7KJUQHGM4L4GB2C2B5C9B10C3B10C4B2C3BC8A2E4A20DEAE40AG2L2G2NMG5HIHQ.K.K.P.S51.S.P.K.3J2Q2HS2HGM5LG3B10C4B2C3BC8A3T3A20DEAE52A2E3DC3BC4BC6BC2B2C9B3C8B7C5BCB2C2B5C9B2C3T5C3B10C4B2C3BC8A2E4A20DEAE52A2E3DC3BC4BC6BC2B2C9B3C8B7C5BCB2C2B5C9B10C3B10C4B2C3BC8A2E4A20DEG5ML4G5HQHS.P.K.J.J8.",
        "8.H.J.K.K.8KJ2QHG3L2GM3G3C4B3C5B3CB23C10B2CB3E3A3EB2C2B18D18AE12A3EAE6A4G2N2MG2I5HQ2J2KJPU.H.H.I.I.H3.I3.H3.K3.K3.K.K.J.Q.H.H.H.I.I.S.H.H.UJ3KP5JSI2H9G12C10B2CB3E3A3TB2C2B18D18AE12A3EAE7AE12A2RDC3BC3B3C7B3C12B3C5B6C7B3C4B3C5B3CBC3T19C10B2CB3E3A3EB2C2B18D18AE12A3EAE7AE12A2RDC3BC3B3C7B3C12B3C5B6C7B3C4B3C5B3CB23C10B2CB3E3A3EB2C2B18D11G2H5IQIJ3K.J.J.J.H3.",
        "13.K.K.K.5K2JQUGL2G3M3GB2C4B3C5B3CB23C9B3C3BEA3D3B3C2B17DR11A3EAE5AR4A3EA3EAE5AEG2N5G3I5HQ2J.K.P3.H39.H7.H3.J.P.3K4J2QI2G5M2G12C9B3C3BEA3D2TB3C2B17DR11A3EAE5AR4A3EA3EAE5AEA2E13A6ECB4C8B3C10B5C4B3C2BC2B3C3B2C4B3C5B3CBC2T20C9B3C3BEA3D3B3C2B17DR11A3EAE5AR4A3EA3EAE5AEA2E13A6ECB4C8B3C10B5C4B3C2BC2B3C3B2C4B3C5B3CB23C9B3C3BEA3D3B3C2B17D4GN3MLNG7I2QJ.P.K10.",
        "10.J.K.K.9KJQS3G4M3GB2C4BCF2BC5BC2B9C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AG2NMG3NG3I6HJ.K.J.Q.H.H.I.I3.H19.K3.Q3.H.H.I.I.H.H.H.Q.P7KP3JGMG5M2GF3C2B6C2BC7BC5B3CBC2TB2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AE2FE13A3EAEAE4AE8B5CB3C4BC2F6B4C7BC2B2C4BCF2BC5BCB2T8C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F8DA3D2E4A3EA2EA2E2F5AEA4E7AE2FE13A3EAEAE4AE8B5CB3C4BC2F6B4C7BC2B2C4BCF2BC5BC2B9C2F3C2B6C2BC7BC5B3CBC3B2C3B7DO2F6D2G2N3ML2G9IQJP2K.K.K.P5.",
        "15.J.J.J.2J3KJQG7MG4B3CB3F2C6B11C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F14D3EFRA5EA3FR4A6E7AGN2MLG2NG2I6HS.J.K47.I11.K.2KJ4KP2J2G5M2GF3B8CBC4BFB3C4B2F4C3TBC4B7D2F14D3EFRA5EA3FR4A6E7AE2F2A2EAE5AR2A3EF2E5AE2F3C4B3CB3C5BC2F5B3CB6CBCF4B3CB3F2C6B3T8C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F14D3EFRA5EA3FR4A6E7AE2F2A2EAE5AR2A3EF2E5AE2F3C4B3CB3C5BC2F5B3CB6CBCF4B3CB3F2C6B11C2F3B8CBC4BFB3C4B2F5C3BC4B7D2F6D2GN3M2L2G6I3H.J.K12.",
        "8.J3.K.J.6P2J2KJQG7MGCB6CB2F2C5BF12CF4BR5CDBC3B6C5B2F5C2BFC4B7DF17DF2DAECEAE2F6A2EF2AE7AG2M2LG2NG2I7HUJK.J.Q.H.I.I.I.H3.H19.K3.H.H.H.I.I.H.H.I.J.K.K4J6K2G4ML2GF4BR5CDBC3B6C5B2F4C3TFC4B7DF17DF2DAECEAE2F6A2EF2AE9AF4AF6AC2A5E6AEA2F2C5BF3C7B2CF4BRB9CBCBCB6CB2F2C5B3T10CF4BR5CDBC3B6C2B8G2C2BFC4B7DF17DF2DAECEAE2F6A2EF2AE9AF4AF6AC2A5E6AEA2F2C5BF3C7B2CF4BRB9CBCBCB6CB2F2C5BF12CF4BR5CDBC3B6C5B2F5C2BFC4B7DF6D2G3M3L2G6I3H2JK.K.J.J3.K3.",
        "13.J.P.P.4PJ2KPJG6MLG8CB4C7B9C6B18C4B9C4BCBC2B29D2C5E10A3E5AGM3LGNMG2I7H.J.K.J43.I3.H7.K.K.JUS2JP4K2G3M3L2G3B18C4B9C3TBCBC2B29D2C5E10A3E15A2EA2C16A3C5BCBC8BC4B6CB17CB4C4B3T9C6B17C4G3N2M3L7GBC2B29D2C5E10A3E15A2EA2C16A3C5BCBC8BC4B6CB17CB4C7B9C6B18C4B9C4BCBC2B12DGL3G4L2G6I3HJK.K.J10.",
        "10.K.J.P.S.2SQ2PJ3KJG5ML2GB12C11BC3BC4B9C3B5CBC3B4C16B30DC4E10A2EAE5AG3L2G2MG3I7H.J.K.S.I.I3.I31.H.S.H.H.I.I.I.J.2KJ3SIS2J3K2G2M4L2GB9C3B5CBC3B4C8B3T5B30DC4E10A2EAE11AE4A3E12AE4A14BC6B7C6B6CB12C3B3T5BC3BC4B9C3B3C4GL3G2N2M4LG3M3L3GB30DC4E10A2EAE11AE4A3E12AE4A14BC6B7C6B6CB12C11BC3BC4B9C3B5CBC3B4C16B12D2G3M3GL2G7IQUJ2K.J.S3.J5.",
        "15.S.H.S.H2PJ3KJG3M2L2GB12C5BC3B3C9B8CBCB6C3B3CBCBC5B3C7B31D13A2EAE5AGL6G3HI6H.J.K47.H7.J.K.K.3HISI3JP2GM5L2G2B8CBCB6C3B3CBCBC5B2C3T5B31D13A2EAE22AE5A4E4A12B2C7B6C4BC2B6CB12C2B3TC3B3C9B8CBCBC7G3NG2M5LG2M4L2GL3G30D13A2EAE22AE5A4E4A12B2C7B6C4BC2B6CB12C5BC3B3C9B8CBCB6C3B3CBCBC5B3C7B11DG7MGNG7IQJ.K.K12.",
        "8.K3.P.Q.2IH3SQISJ3K4G2L2GB12C3B2C4BF2C7B8C3B6C2F2BF3C9B3C3BF2CB2C30DAE10AERFRE4A2GN2ML2G4I7H2J.K.J.I.H.H.I.H27.K.Q.H.H.H.I.I.Q.P2K2JH3IQISQ2J2G2L6G8C3B6C2F2BF3C9B3C3TF2CB2C30DAE10AERFRE5A2E8A2E6AR2F2EF2E4A12BF2C6B4C4BCB2CB6CB12CB3TC4BF2C7B8C3BC2G2LG6N2MG3L4GM6L6G30DAE10AERFRE5A2E8A2E6AR2F2EF2E4A12BF2C6B4C4BCB2CB6CB12C3B2C4BF2C7B8C3B6C2F2BF3C9B3C3BF2CB2C9DG6MLGNG7IHJ3K.J.H.H3.U3.",
        "17.H.H2S2HUJ3KJG3N3G12C8BC2FC5BF3C2B4CF2B7C2F2B3C7BC3BC3B2F3C2B11DF18DA2E6AE3A2F5AEGN2M2L2G10H.J.K.J43.H3.H3.Q.J.K.JIQI7HU4G4N2GC2B4CF2B7C2F2B3C7BC3BC2B2TF3C2B11DF18DA2E6AE3A2F5AER2E7AF7A2R2FA5E3AD5B2C3B2F4C2BF9BFB21C2B2T4BC2FC5BF3C2B4CF2B2GM3LG5N2ML3G4ML8G4N2G10DF18DA2E6AE3A2F5AER2E7AF7A2R2FA5E3AD5B2C3B2F4C2BF9BFB21C8BC2FC5BF3C2B4CF2B7C2F2B3C7BC3BC3B2F3C2B9DG5M2L2NG2H5I2J.K.J.Q10.",
        "10.P3.H.H.6HSQJ2KJG4N2G12C4BC2B2CF2C5B2FC3B4C3B8C2B4C7B4C4BF4C2BD2F13DF14DE4AE6AF3E3AEG2M2LG2MG9HQ2J.K.J.I.H.H.I31.I.H.H.H.I.I.J.K.PJSHQ7HS2G5NMGC3B4C3B8C2B4C7B4C4B2T3C2BD2F13DF14DE4AE6AF3E3AE2FR8AE7A2RERE7AR5B2C3BF6CB2F7B6CFB2CB13CB2TBC2B2CF2C5B2FC3B4C2BG2M4LG4N2M2LG5M2LG6NG5N2GF13DF14DE4AE6AF3E3AE2FR8AE7A2RERE7AR5B2C3BF6CB2F7B6CFB2CB13C4BC2B2CF2C5B2FC3B4C3B8C2B4C7B4C4BF4C2BD2F6DG4M2LG2NG3H2IHQJPK.P.I.H.H.H5.",
        "15.H.H.H.4HSJP2KG3NMGNG12C3BF3B3C5B4C4B2C2B9C3BCF2C8BCBF7B3C16DF15DE6AFE2AEA3E4AGM3LG2MG8HS.J.K3.J43.H.H.H.J.K.K.U.6H3SGL5N2MGC4B2C2B9C3BCF2C8BCBF5B3T2C16DF15DE6AFE2AEA3E4AEAE18A3EF6A3EC2BF7B4C11B2C2BF2B15C3T2BF3B3C5B4C4B2C2BG2M5L4N2M3LG4M3LG5NMG4N2M2G12DF15DE6AFE2AEA3E4AEAE18A3EF6A3EC2BF7B4C11B2C2BF2B17C3BF3B3C5B4C4B2C2B9C3BCF2C8BCBF7B3C10DG3M3LG2NG6H2JK.K.U12.",
        "8.P3.H.H.9HQIJKG3N2MGNG3CB2C3B5C4BCB2C2BFB4C5B12C3B2C2FC7B3C9BFC33DE5A2E3A4EFR3AG3LG2MG9H3J.K.K.J.J.J.J.J27.K3.S.H.H.H.SJP3KJS10H2G4N3MG5B12C3B2C2FC7B3C7B3TC33DE5A2E3A4EFR3AE10A3E5A3ER2F3A2EA2EO5BC4BCF4C15B3C3B3CB2C3B3T2C4BCB2C2BFB4C5B3CG2M5LG3N2M4L9G4N2MG3N3M3G28DE5A2E3A4EFR3AE10A3E5A3ER2F3A2EA2EO5BC4BCF4C15B3C3B3CB2C3B5C4BCB2C2BFB4C5B12C3B2C2FC7B3C9BFC9DG3M4LGNMG5HSJP3KJ.H.H.H.S.H3.",
        "13.I.I.I.7HIJKG2N3ML2G17B5C2B2F4C4B13C2BF2CB2C2B2C3B2C4BC5BFE23DF9DE11A3E2F3AG3LG3MG5HIHS2J.K.K.K.K39.H.H.I.S.J.2KJ.10HGLG3N3M2LG3B13C2BF2CB2C2B2C3B2C4BC4B3T23DF9DE11A3E2F14A2E6ARFE11A2O4BC5B2F5C13B4CBF8B3T6B5C2B2F4C4B3C2GM6LG2N2M2L3G9J2GN3MLGN3M2LGLG17DF9DE11A3E2F14A2E6ARFE11A2O4BC5B2F5C13B4CBF17B5C2B2F4C4B13C2BF2CB2C2B2C3B2C4BC5BFE9DG2M5LGMG5H2SJ3KJ.H.H10.",
        "10.H.H.I.I.I6HIHJPGN3M2LGMG9BC4B3C5B7C4B12C3BF4C4B2C11BC3B34DE5AE6A3ER3AG2L2G3MLG4HSQ3JP2K.K.K.K.K.K31.J.H.H.I.HUJP2KJ2Q9H4G2N3M2LG4B12C3BF4C4B2C11BC2B3T32DE5AE6A3ER13A6E3ARF7A2E3A4O4C8B3C14B3CBC7B3TC4B3C5B7C4B2C3G7LGN2M3G14KG2ML3G2M3L4G26DE5AE6A3ER13A6E3ARF7A2E3A4O4C8B3C14B3CBC10BC4B3C5B7C4B12C3BF4C4B2C11BC3B10D9GMG5HSJP2KJ2Q.H.H.H.H5.",
        "15.I.I.H.4HIH2JG3M3L3G6BF7B3C5B5C4B2F12C4B3C4BF2C11BC3B7D2FO22DF2D8A2E5AE3AGL8G3HSU2J.P.K.K.K3.K39.H.Q.Q.3K.2Q9HGN2MG3M3LG2B2F12C4B3C4BF2C11BC3B3T4D2FO22DF2D8A2E5AE6A2FE4A6E3AE3AR2AEAF5A4OB2C9BCBC2F9B2CB3C7B3T6B3C5B5C4B2FC5G6L4G17KJ4G2NG3L2G3MGO22DF2D8A2E5AE6A2FE4A6E3AE3AR2AEAF5A4OB2C9BCBC2F9B2CB3C8BF7B3C5B5C4B2F12C4B3C4BF2C11BC3B7D2F3G6N3GI2Q2IUJ3K.I.H.H.H8.",
        "8.H.H.H.H.9HIH2JG2M3LG2NG6B2C8B3C3B5C2B2C3FCB5C2BCB3C8B3C4BC3BC4BC8D3F25DAR4A2EAE10A2G5NMGSH2S3JP3K3J.J.K.K.K.K27.J3.J.J.4J3KJSHI8HGN2MLG2M3LGB2C3FCB5C2BCB3C8B3C4BC3BC4BC2D3T3D3F25DAR4A2EAE10AEA3F2R5ARAE6A2R12A3O3C4B3C4B3F7B2C3B2C6B3TC8B3C3B5C2B2C2FG2M2GN6GNG2K6JP9KJ2QSH2G2M3G5MGF25DAR4A2EAE10AEA3F2R5ARAE6A2R12A3O3C4B3C4B3F7B2C3B2C8B2C8B3C3B5C2B2C3FCB5C2BCB3C8B3C4BC3BC4BC8D2FGNG5N2MG7J3KJSHU.H.H.H.H.H3.",
        "13.H.H.H.7HU2J2G3LG3NGC7BF7B2F4B5C2B4C8B2FCB3C7B3CF4B3C2F3B2C18D2F15DFO5AE2F8A2EA2G4N3MGSU4J3KP2J.J.S3.J35.J.J.K.4KJSIQ8HG2M3L6GB4C8B2FCB3C7B3CF4B3C2F3B2C3D3T12D2F15DFO5AE2F8A2EA2E10A2FR3AEA2ER6AF7A2F6B4C3B3C7B2F2B3C2BC2B3T2BF7B2F4B5C2B4CG2M2G5NM2G3K5JS4J6KJI3H2IG2LG6MG8D2F15DFO5AE2F8A2EA2E10A2FR3AEA2ER6AF7A2F6B4C3B3C7B2F2B3C2BC7BF7B2F4B5C2B4C8B2FCB3C7B3CF4B3C2F3B2C9DG2NG4N2M2G3J6K.J.S.H.H10.",
        "10.H.H.H.H.8H3J6G3NMGF14B2F6B4CF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C5DF12D3F6D2F8D3A3E2FR7AEAF2G3N3MLG4J4K3J4P.P.P.J31.K.K.K.K.5K2J2H3S4HG2M3LG5NGF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C4D4T10D3F6D2F8D3A3E2FR7AEAF2E10A3FE4AE2FE13A2FO5B3CBF3B2C5B2C3FC5BF4T11B2F6B4CF3CG2MLG5N2MG2K3J9P3J4KJ2SH2IHGLG5M2LG7D3F6D2F8D3A3E2FR7AEAF2E10A3FE4AE2FE13A2FO5B3CBF3B2C5B2C3FC5B2F14B2F6B4CF3C9B3FB3C2B2F3B3C3B3CBC2F3B2C5DF3DG2N2G2N2ML2G10K2J.USH.H.H.H3.H.",
        "15.H.H.H.4H3JKG5NGN2MGF2B2CB4C5B2F2B3CB4C2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5D2F12DF8DF9DA4E2FRE3AE2AEAF2G2N3M2LG3J4K2JP.P.S.S.P39.K.K.K.2K3J2S2HS2HG2M4LG4NGC2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5DF3T10DF8DF9DA4E2FRE3AE2AEA2F7AE4AFAE4A2EFE11A2R2FE3BC5B2FB2C9BF2C4BC3TB2CB4C5B2F2B3CB4C2FCG2M2LG4N2MG2K2J3PHI2HS4P3J3K2JIUI2HGLG4M3LG8DF8DF9DA4E2FRE3AE2AEA2F7AE4AFAE4A2EFE11A2R2FE3BC5B2FB2C9BF2C4BCBF2B2CB4C5B2F2B3CB4C2F8C2B2CF2B3CBCBF3B4C2B3CBC2F4BC5D2F2DGN2MGN2M2LG10K.J.J.I12.",
        "4.K3.S.H.H.H.4HSHIQ3JPKPG4NMGM2LG2BCB5C9B3C2B6CB5C3B3CB4CBC5B7CB4C2B2CBC39D3E4A4E6AGLG3M4LG5KJ3P2S3H.H.S.Q.P27.K.J.J.J.6J2K3J3H2IG2M5LG3NG5CB5C3B3CB4CBC5B7CB4C2B2CBC7D3T29D3E4A4E10A6E2AER10AEAE10A2E3A2C7B3C8B4C2B2C3T2BCB5C9B3C2B6CGM2LG4N2MG2KJ3PSH4IS3HQ2P2J3KJSU4H2G3M5LG27D3E4A4E10A6E2AER10AEAE10A2E3A2C7B3C8B4C2B2C5BCB5C9B3C2B6CB5C3B3CB4CBC5B7CB4C2B2CBC9DG2MLG2M3LG10J2K3J.H.H.H.S.Q3.",
        "13.H.H.H.3HI3J2P2JG3N3MG2LGCB2CF4C8B2CFC2B4CB7C3B8C2B2C2B2CF10C2B2CF34DF6D2E4A2EFAE5AGLG2M5LG4KJ3P2SH.H.H.H.S35.P.P.P.2P2JKP3JH3IGM5LG4NG3CB7C3B8C2B2C2B2CF10C2B2CF9D4T21DF6D2E4A2EFAE12A3E2AER10AE2AF2E11AEFCBC3B5C8B2CBC2B4TBCB2CF4C8B2CFC2B4CBCG3LG3N3MGKJ3P2SHI2HI3HIHQ2PJ4K2J4HG3M7LG20DF6D2E4A2EFAE12A3E2AER10AE2AF2E11AEFCBC3B5C8B2CBC7BCB2CF4C8B2CFC2B4CB7C3B8C2B2C2B2CF10C2B2CF10DGM2LGM3L2GJ8PJ.K.J.J.I10.",
        "6.K3.H.H.H.H.H2S4J2P3JG2N3M2LGLG3BC2F3C7B3CFC3B12CBFB3C5B7C2F6B3C4BF17DFO15D2F5DOE3A3EF2E5AGLGM6L2G2K2J2PS2HS3H.H.H.H27.P3.J.P.P4SIH2SJ2K3JSQGM6LG3NGB12CBFB3C5B7C2F6B3C4BF11D3T3DFO15D2F5DOE3A3EF2E15AF2E5AE7AR2F13AFE2AE5A4BC3BRB2CBCB3T6BC2F3C7B3CFC3B4CG4LG2N3MGK2J2P5S6H5IPJ3K2JQHIH2GM8LG3DFO15D2F5DOE3A3EF2E15AF2E5AE7AR2F13AFE2AE5A4BC3BRB2CBC10BC2F3C7B3CFC3B12CBFB3C5B7C2F6B3C4BF10DG3L2G3LG4PH3S3HIJP.J.J.S.S.J5.",
        "15.H.H.U.3J2K4JGN3M3L3G3B6C6B4CBF5B3C5B3CBFC7B6C9B6C2BF17DF25DEA4EFE5AG2LG4L3GNGPJ2P4S3H.H.H35.P.H.H.4H3IJ2K3JGN2G4L2G2NG4B3C5B3CBFC7B6C9B6C2BF11D4T2DF25DEA4EFE14AEAF3A3E9A3E13AFE6A3EB2C2B2CF3B4T7B6C6B4CBF5B2CGL4GN3MLGPJ2P2S2H2SH.H.H.I.I.2SP.3KJ2QHSH3G4L3G5DF25DEA4EFE14AEAF3A3E9A3E13AFE6A3EB2C2B2CF3B3C8B6C6B4CBF5B3C5B3CBFC7B6C9B6C2BF9DG4LG2L2GP3S5H.S.I.K.J12.",
        "4.J3.J.J.S.H.SH5J2P5J2G2M5L2G3B2C7B6C10B2C4B5C5BC2B6C10B2CBC3B45DA7E5A6G3MGMG2JP2I9H.H.H.H3.J19.P3.J.P.H.4IH2I3HQJ2KJG3N6G2NMG6B2C4B5C5BC2B6C10B2CBC3B14D3T28DA7E14AE5AE7AE2AE23AEA2E2AB4CBC3T9B2C7B6C10B2G3NG3MLGK2JPSIHU9H3IQIQI2J2K3J2SHGNM3G3NG32DA7E14AE5AE7AE2AE23AEA2E2AB4CB4C9B2C7B6C10B2C4B5C5BC2B6C10B2CBC3B9DG5L4G2PH2S8H.Q.K.J.J.J3.K3.",
        "13.J.J.J.3J2P6JGM2G4LGMG5B6D4C21B2C5BFC5B3C16B24DF11DO4B3C2DO6E8AG7M2G2JIS3HS5H.H.H31.J3.Q.7H2SQPJ2KG2N2G2N2M4G15B2C5BFC5B3C16B16D4T4DF11DO4B3C2DO6E20ARFRE38ARDC2B4TFC10B6D4C12B2G4NMGM2LGK2JIU4SH.H.H.H.H.I.I.2IJP2K6JGMG4NG11DF11DO4B3C2DO6E20ARFRE38ARDC3B3CFC10B6D4C21B2C5BFC5B3C16B10D4GL2G2NG2PQI7HS.H.P14.",
        "10.J.J.J.J.6K2J2P2JG3M2GLG2MG4B9D15BC3B4C6B3FB2C8B6C7B23D3F9D4B6C7BC2O2A3E2AG6M2G2JSI12H.H.H.H19.K3.P.J.J.Q.Q9HIPJKG2NM2GN3ML3G7BC3B4C6B3FB2C8B6C7B18D4TD3F9D4B6C7BC2O2A3E13A3FE9AR4A2E24AE4TR3FO8B9D14BG4N2ML3G2K2JQ9H.H.H.5IUIQJ2K6JGMG4NG10D3F9D4B6C7BC2O2A3E13A3FE9AR4A2E24A4E2R3FO8B9D15BC3B4C6B3FB2C8B6C7B9DG2N2MG3NG2JPQI2HI4H.H.S.J3.K9.",
        "15.K.K.K.2KJ4P2JG2M2L2G3MG3BD2F3DO2DE2D3OB5C7B2FB2C15BC2B2F2C2B2CF4BC13D2F19DCB2F6CFC3B8CB3E2AFG4MLGMGJUQ7H.H.H.H.H31.P.H.H.2HS4HIPJG2N2MGN3M2L2G4C7B2FB2C15BC2B2F2C2B2CF4BC13D2F6D4T9DCB2F6CFC3B8CB3E2A2F9AR2E9A2FE2A3EFE3AE11AEA2FEA4T3A2EA2E6BD2F3DO2DE2D3OB5C3BG3N2M3L2G3KJQI3H.H.H.H.H.I.H.H.H.SJ2KP4JGMLG3NMGF19DCB2F6CFC3B8CB3E2A2F9AR2E9A2FE2A3EFE3AE11AEA2FE2A3E3A2EA2E6BD2F3DO2DE2D3OB5C7B2FB2C15BC2B2F2C2B2CF4BC10DGN3MG3NG2JPHIS5H.H.H16.",
        "8.K.K.K.K.5KPJP3SQPJGM4LG3MG4D3F2D2OE2FA2RFORD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF12D3F17D4B3F4C2EF3BF6C4B2A2FG3M2LG2MG16H.H.H.S3.K3.K3.K3.K.J.S.S.P.J.P3S8HUSJGN2MLG3M2L2GRD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF12D3F7D5T5D4B3F4C2EF3BF6C4B2A3FR15AE3AE3F4A3FR2AF12A3F5T4A4E2A6D3F2D2OE2FA2RFORD3CBCGMGN2M4L2GJ2KJI7H.H.H.H.H.5H2SJ6KG2L3N2MGF17D4B3F4C2EF3BF6C4B2A3FR15AE3AE3F4A3FR2AF12A3FR2E6A4E2A6D3F2D2OE2FA2RFORD3CB4CB3F3C8B3CBC5B3F2B2CE2F3BF9DGN3MLG3NG3JPS2HI5HS.H.J.K3.K7.",
        "13.K.K.K.K.JPUH2S2QJG5L3MG6D2F2D2O3F6AR2C2B4CB2F3C9B3C7BC2F4C3F16D2F17DC5B2F4C3F3B4C6B2CR2FG2M3LG2MG11H.H.H.H.H27.J.J.S.S9HSGN2MLG3M2LG3AR2C2B4CB2F3C9B3C7BC2F4C3F16D2F10D5T2DC5B2F4C3F3B4C6B2CR2F3A2E12AE5A2F4A3FE14AEF5T6A3E3A7D2F2D2O3F6AR2C2BCGLG2M5LG2J2KJI6H.H.H3.H.H.H.2H2SJ6KGLG2N2MLG17DC5B2F4C3F3B4C6B2CR2F3A2E12AE5A2F4A3FE14AE2FR3E6A3E3A7D2F2D2O3F6AR2C2B4CB2F3C9B3C7BC2F4C3F13DG3M2LG3NG3JP2S3H.I.H.H.H14.",
        "10.K.K.K.K.2JP2S4HQIPG4LG3MGDO5D2R4A3E7A2CF8C7B2CBF2C7BC2B4C19DO13DF4DBC4B5C8B4C4B5CDAGM4LG3MGI12H.H.S.S.J.J3.K3.K3.J3.S.H.H.I.J.JPS10HS2GM2LG2M2LG6A2CF8C7B2CBF2C7BC2B4C19DO13DF5TC4B5C8B4C4B5CD3A2E6AEF11AEAE3A2R16A5T8AEFE3A2DO5D2R4A3E7A2CFG2LGM6LG2J2KJHS8H.H.H.4H2S3JP5KG2LGN2M2LG11DF4DBC4B5C8B4C4B5CD3A2E6AEF11AEAE3A2R17A2R10AEFE3A2DO5D2R4A3E7A2CF8C7B2CBF2C7BC2B4C17DG2M3LG2NMGP3JPSHIH2SH.H.H.J13.",
        "15.K.J.P.S3H4ISPG3LG2MLG2D2A3E6A4E5A2EC2OC2B5C7BCF3C2B2CB3CB4C33DF4D3BC2B5C9B4C4B2CB3CAG5LG3MGIQ6H.H.H.Q.U27.I.S.J.PSH.7HSGN5GM2LGE5A2EC2OC2B5C7BCF3C2B2CB3CB4C33DF3D5T2B5C9B4C4B2CB3CA3EAR5AF2E26A3E3A5TEAR2A2E3AF5AE2D2A3E6A4E5A2ECOG3LG5LGS2J2KJUIS2H.H.H.H.H.Q.U.H.J.3K3J2KG2LG2M3LG10DF4D3BC2B5C9B4C4B2CB3CA3EAR5AF2E26A3E5AE2AEAR2A2E3AF5AE2D2A3E6A4E5A2EC2OC2B5C7BCF3C2B2CB3CB4C18DGM4LGN2MGSP2JPIH.H.H.H.H16.",
        "8.P3.K.K.J.P.S4H3IH2SGL5G2LG15AE4A2EAC2O2B5C3B2FB7C3BCB3CB2C29D2F8D4B7C5B8C4B2C2B3CBG3L8GQ11HUQ.J.J.K.J.P3.K3.J.P.S.H.H.I.H.SJSPQS9HG3NM5GAE4A2EAC2O2B5C3B2FB7C3BCB3CB2C29D2F8D2B6T3C5B8C4B2C2B3CB3EAF2E4A2E26A2EA6TA2E3A2F2E9AE15AE4A2EACOG2L4G2L2GS2J2K3JQ5H.S.H.S.Q.3J2P3J3PJ2K3GM3L2G4D2F8D4B7C5B8C4B2C2B3CB3EAF2E4A2E26A2E6AEA2E3A2F2E9AE15AE4A2EAC2O2B5C3B2FB7C3BCB3CB2C20DG5LG2MG2HSJ2P3I2H.H.H.H3.K11.",
        "17.U.S.H.2H3I2HS2G2NG2N3G6A2E12A3EF2BC3B4C2B2F2C11D3CB18DF12D2F8D4B7C5B8C3BF6C2BG2L2G2NG3MGJ2S6H.H.J.J.J23.I.I.H.2JPQ10HG2N3MGNG7A3EF2BC3B4C2B2F2C11D3CB18DF12D2F8D4BC5TC5B8C3BF6C2B2E2A2FER29AE2A5T2A3E4A2FAE8A2E6A2E12A3EF5G3M3GHS2JP2K3JSHSH.H.H.S.J.J.J.K2PS2U2QJ2K3GL3GNG4D2F8D4B7C5B8C3BF6C2B2E2A2FER29AE2AEF5A3E4A2FAE8A2E6A2E12A3EF2BC3B4C2B2F2C11D3CB18DF3DG5L4GH2S2JP3IH.S.H18.",
        "14.K.J.H.11HG3NG4NG6AF4AE5A2F3AE2FB3C3B2C2B2F2C16DF10D2F4D2F11D2F7D5BCB2CBCF8B2C2F4B2F3C4B3G4N2G2MG2J2S2I3HU2J.P.K.K.J.H7.K3.H.H.H.H.H.H.HQ2JQ2I7HG2N3ML2G5A2F3AE2FB3C3B2C2B2F2C16DF10D2F4D2F11D2F7D5BCBC6T6B2C2F4B2F3C4BC3A2FER10A3EAEAF10A2F6T4A3E4A2F2E16AF4AE5A2F3AEFGLG4M2L2GHS3J3K3J2USUIQ.H.J.P4KPJSHS2HIHJKGL3G2NG5D2F7D5BCB2CBCF8B2C2F4B2F3C4BC3A2FER10A3EAEAF10A2F2A2E2F4A3E4A2F2E16AF4AE5A2F3AE2FB3C3B2C2B2F2C16DF10D2F4D2F2D8GNG4I2JQ2I4H.H3.I13.",
        "19.H.10HG3NG4NG6A2E9AFREA2E2FB3C2FB3C4B28DF5D2F4D2F14DC2BCBCB5CBC6B2CF4BC2F3CB2FBCG5NMG2MGP2J3QU3JP.P.K27.H.H.Q.QJQIS3H2SHGN3M2LNG5AFREA2E2FB3C2FB3C4B28DF5D2F4D2F14DC2BCBCB4C7T2B2CF4BC2F3CB2FBCA2EA3R14AE10A7TE2F2A2E2FE4AE2A2E7A2R6A2E9AFREA2EFGLG3M3LG2HS3J4KP2J.I.H.J.K.K.K.K2JQS5HSJG2LG4NG14DC2BCBCB5CBC6B2CF4BC2F3CB2FBCA2EA3R14AE12AFE2A2E2F2A2E2FE4AE2A2E7A2R6A2E9AFREA2E2FB3C2FB3C4B28DF5D2F2DG4MLG2NG3I3QJQ.S.H20.",
        "12.U.J.J.H.11HG2NM2G2NMGAF15A7E2B2C4F2B3CB13DF26D4F12D3CB2CBF7CBC4B2C5B4C2B4FBG4N2MG2MGKP5JP5KP.J.U.S3.H3.U3.J3.H.H.H.H.5HQSJUS3HSHGMG2M2LGNG5A7E2B2C4F2B3CB13DF26D4F12D3CB2CBF7C8T5B4C2B4FBFE16AF9A8T3AE2AEAE4F2AE13A2RAF15A7E2G3M4LG3S3J5KP5JP2K.2KP2J2SHIH3SHIHG3LG4NGF12D3CB2CBF7CBC4B2C5B4C2B4FBFE16AF20AE2AEAE4F2AE13A2RAF15A7E2B2C4F2B3CB13DF25DG3M2LG2NG2H3IHUJU2H.I.H.I15.",
        "17.I.S.H.5H2SHGN3MGN2MG2AE3AE4AE7A4ER4C3F5B42D3F13D6CBC8B2C16B3F2BG3N2M2LGMG9K.J.J.I.S23.H.H.S.4S2J2S3HGMLGM3LGNG7A4ER4C3F5B42D3F13D6CBC8B2CB9T6B3F3BE13A2E2AE3A9T5AE6AE3F21AE3AE4AE7A4EGLG2M4LG2HU3JP5K.K.K.K.K.J.J.SUSQ7HIHG3LG3NMG13D6CBC8B2C16B3F3BE13A2E2AE8AE8AE6AE3F21AE3AE4AE7A4ER4C3F5B41DG2M3LG2NG3H2SHS2JU.I.H18.",
        "14.J.J.U.H.9HG3MLG2MLG19A3EAR3C2B2FC2BC44D2F12D2B8C2B6CBC6BCB4C2B2C2F2BG2N2M3LGLG2J7KJUS.Q.H.H19.H.H.H.H.5HU2JSHIGM2L2G3LGMG7A3EAR3C2B2FC2BC44D2F12D2B8C2B6CBC4B12T2F3BA2E12A12T10AE5A2E2F3AE34A3EAGLGM5LGHS3JP3K4J2K.3K.JS2Q2H2SHS7HG4LG2NMGF12D2B8C2B6CBC6BCB4C2B2C2F3BA2E13AE20AE5A2E2F3AE34A3EAR3C2B2FC2BC42DGM4LGNMG3IHSH2S2JH.I.I17.",
        "19.S.H.8HG2M2LGM2LG11AF6AER2FR2AD2BC5BDF34DF14DF6DB3CB6CB7CF2C6BF3C10BG2M4LGLGQI2J5KJS.Q.Q27.H.H.H.3HS2JSHG4LG2L2GMG6AER2FR2AD2BC5BDF34DF14DF6DB3CB6CB7CF2C6BFC34T5AF8AF2E7AR3AEFE24AF6AER2FRGLG5LGQHU2JP3KJQ.H.J.K.K.K.S.H.H.9HG5LGN2MG5DF6DB3CB6CB7CF2C6BF3C10BEF2E11A2EAE8AF8AF2E7AR3AEFE24AF6AER2FR2AD2BC5BDF34DF6DG5LG2MG3I4HS.J.S20.",
        "12.H.Q.K.J.S10H6G2LGARFR15AE2R2F2AD2BC4B2C7DBE7DF18D2F20DB3CB4CF9C3BC4BC2FC9BCDAG5L3G2USU2J3KPJ3Q.H.H.H11.K3.S.H.H.H.8HSU2JG5L3G2N2G6AE2R2F2AD2BC4B2C7DBE7DF18D2F20DB3CB4CF9C3BC4BC2FC6B20TEAFR17A2F28ARFR15AE2R2F3G4L2GQH3J3KJ2QISU.U2J.2KP.Q13H10G13DB3CB4CF9C3BC4BC2FC9BCD15AEAFR17A2F28ARFR15AE2R2F2AD2BC4B2C7DBE7DF18D2F5DG6L3G3I2HI2HSUJ.U.I.S15.",
        "17.K.J.H.8HG3N2M2GNGR2F21AEODC5B2C8DB7D2F39DB3C2B3C2F9C7B2C2FC6B3CDAG5L3G3HSQJP2K.J.Q.S.S23.H.H.H.8HGM3GL2G4N2G12AEODC5B2C8DB7D2F39DB3C2B3C2F9C7B2C2FC6B3CD10AEA2EAEA2FE18AE20AREAE3AR2F19AG2N4G2NG5J2KJI.I.H.H.Q.P.K.J.S.H.Q.8HG4MG2NG13DB3C2B3C2F9C7B2C2FC6B3CD10AEA2EAEA2FE18AE20AREAE3AR2F21AEODC5B2C8DB7D2F24DG5LGMGS10H.J.U18.",
        "14.S.J.J.QU9HG2N2M2L2NGARFE9AE9A3EA4B4C8DFO7DF39DBF5B2CBF8C6BCB5C7B2CDA6G2NG4HU2JP2KPJ.J.J.H15.J3.H.H.H.H.8HQG3M3G5NG2AE9A3EA4B4C8DFO7DF39DBF5B2CBF8C6BCB5C7B2CD9AFA3E3ARF10A2E5AE21AEFRAE4ARFE9AE8AG2NMG4NG4J2KJU3HS.H.H.J.P.K.J.4J9HG4MG2NG13DBF5B2CBF8C6BCB5C7B2CD9AFA3E3ARF10A2E5AE21AEFRAE4ARFE9AE9A3EA4B4C8DFO7DF24D7GMG11HQ2J.Q.J.P13.",
        "19.J.Q9HGN2M3LGNG2ARE9AEF2AE4A3E2AE2B4C8D3F19DF26DC3FB2CBC4B7C3BF2B4C10B2CD2AG2M2G3NG3HUH2JK.K.K.K23.H.H.H.H.7HIG2M2LG5NG3AEF2AE4A3E2AE2B4C8D3F19DF26DC3FB2CBC4B7C3BF2B4C10B2CD8A3F2AE3A2RE9AEF27A3FAE5ARE9AEF2AE4AGN2MG4NG3J3KJ.H.I.H.H3.J3.K.K.K.2J8HG4MG2NG12DC3FB2CBC4B7C3BF2B4C10B2CD8A3F2AE3A2RE9AEF27A3FAE5ARE9AEF2AE4A3E2AE2B4C8D3F19DF12DG2N3MGMG9H.H.I.J18.",
        "12.H.H.J.K.2J3HS5HG2M4LGMGAE8A4EA7E3A3ERBC3B8D2F17DO29DC2FCB4C4B2CB2C6B6C5B4C2B3DEG2MLG3NG5H2J6K.K.J.S11.J.K.J.H.H.H.11HGM3LG4NGA4EA7E3A3ERBC3B8D2F17DO29DC2FCB4C4B2CB2C6B6C5B4C2B3D2EAEA2R2F2R14A5E6AE5AE12AEA2FR6AE8A4EA7EG3MG3NMG2JP2KJUI2H.H.H.H.H.J.K.6K2JQ6HG3MLG2NG12DC2FCB4C4B2CB2C6B6C5B4C2B3D2EAEA2R2F2R14A5E6AE5AE12AEA2FR6AE8A4EA7E3A3ERBC3B8D2F17DO15DGN3MLG2MG11H.J.J.J3.P11.",
        "13.H.Q.K.J.J3SUSI2SG2M5LGMGE5A2E3AE2F6E5AEAF3ACBC19D2O7D2F13DF12D6CB6CBC3B3CB2F8C5BFC3B4DGM2LG3NG5H2JK.J.J.K.K19.J.S.U.I.S.5HS2HG4LG3NG3AE2F6E5AEAF3ACBC19D2O7D2F13DF12D6CB6CBC3B3CB2F8C5BFC3B4DE4AE19AE2FE12AF14AE7AE5A2E3AE2F6EAG3MLG2N2MGJP2KJ2ISH.H.H3.S3.K.J.J.4K2JI5HG2M2L2GNG11D6CB6CBC3B3CB2F8C5BFC3B4DE4AE19AE2FE12AF14AE7AE5A2E3AE2F6E5AEAF3ACBC19D2O7D2F13DFG2M2LG2MG8H2S.Q.J18.",
        "10.H.H.H.J.KP7JH2SGM6L2G7A2E3A3F9E2AEA2E2AE2A19DOF6D3F25D7CB7CF2B4C3F7C4BC2BC3B4DG3LG2N2MG4H2JKU2S.J.J.K3.I7.H3.K.J.J.J.JH2S4H3SHG5L2G2NG3A3F9E2AEA2E2AE2A19DOF6D3F25D7CB7CF2B4C3F7C4BC2BC3B5D4AE19A3FE5A5EA3E27A2E3A3F7EG2M3LG3MG3KJ3S3H.H.H.H.Q.J.U.U.3J3K2J5HGM3L3GNG9D7CB7CF2B4C3F7C4BC2BC3B5D4AE19A3FE5A5EA3E27A2E3A3F9E2AEA2E2AE2A19DOF6D3F14DGM3LG2MG2Q4H4SU2J.J.K.I13.",
        "15.J.K.K.P8JG5L4GFEAEAFAE5AF10E2FE6A2E2O13DF5DO6DF11DO13D8C3BF4C3B5CF8C2B4CB2CBC5DG2LGN3MGHSU2JKJSH.H.S23.J.J.J.JS3QU2SJ4GL5G5AF10E2FE6A2E2O13DF5DO6DF11DO13D8C3BF4C3B5CF8C2B4CB2CBC6D10AEF3AEF6AEFER6A3E2A2E20ARFEAEAFAE5AF8EGM4LG2MG4KJ3S.H.H.H.H3.J.J.Q.Q.S.J3KJ2I2SHG3LG2M2GMG7D8C3BF4C3B5CF8C2B4CB2CBC6D10AEF3AEF6AEFER6A3E2A2E20ARFEAEAFAE5AF10E2FE6A2E2O13DF5DO6DF11DO3DG3L3G2MGJSH2S2U.J.J.J.K16.",
        "8.I.H.H.J.11K3J6GN3GE2AE14A2E2A2EFR11AF11DF24DF11DCB10CBF5CB18CF3C2B3C5D4G3M2LGS3JKJQIHSH.S.J.K.J.I.H.H.J.K.K.K.K.3K11JG2L3G3NG10A2E2A2EFR11AF11DF24DF11DCB10CBF5CB18CF3C2B3C6DOA2E5AEF4A2EAE14A2EFE22AEFE2AE14A2E2AG4L2GMLG2K2JU2S4H.H.H.S.J.P.H.2H3SI2J2KJ2S3HG2LG4M3G3DCB10CBF5CB18CF3C2B3C6DOA2E5AEF4A2EAE14A2EFE22AEFE2AE14A2E2A2EFR11AF11DF24DF4DG2LG2N2GMG12J2K.H.S.H11.",
        "13.J.P.K.10K2G6NGNGE2AE3AE7ARA3EA3E7AEA2E3A48DCB3C4B12C3B10C4B5C4B5D4G2M3LGH4JSUIQH.S.U15.K3.K.K.K.2KP7JG4LG3NGE7ARA3EA3E7AEA2E3A48DCB3C4B12C3B10C4B5C4B7DE7AER5AE17A3E23A2E2AE3AE7ARA3EAEG2L3GM3G2KJI2S4H.H.H.H.J.J.H.H.H.SUHQUJK3J2HSU2G6M3G2DCB3C4B12C3B10C4B5C4B7DE7AER5AE17A3E23A2E2AE3AE7ARA3EA3E7AEA2E3A41D3G2N2M3GP8J.J.K.U.U14.",
        "6.K3.I.J.J.13K2G5NMGNG38A47DB2CB42C3B5DGML6GSJPJ2S7H.H.S.K.J.I.J.J.K.K.K.15KG4LG2NG32A47DB2CB42C3B6D36AR46A2G4MGNG2KJS2U6HI.I.H.P.S.H.H.2H5SJP3JIS2JG5M2L3GB2CB42C3B6D36AR61A41DG3N3ML2G8K2P2K.P.S.S13.",
        "15.K.3K8JGL5N2M2G9AE9AE2AE15AE47D46C3B5DGLG5N2GJPJUI2H.H.H.H.Q3.K3.J3.K3.K.J.J.4JP6KG5LG2NG2AE9AE2AE15AE47D46C3B6D3E8AE13AE42AE9AE2AEAG5MGNG2KJUQ5H.H.I.I.J.J.H.H.I.H.I.H2SJK6JPG3M4L5G43C3B6D3E8AE13AE42AE9AE2AE15AE41DG2N3M2L2GP10K.K.Q16.",
        "H3.H.S.K.J.J.4K2J8P2G4N2ML2G5A2EF2E17AE2FE8A2E16DF20D2F5D10CBCB10CB18CB2F2C3B5DGLG4N2MG2JISQ9H.H.S.K.J.J.K.K.J.9P7JG5LG2NGF2E17AE2FE8A2E16DF20D2F5D10CBCB10CB18CB2F2C3B6D7AE4AE2AEF19AR2FE2R22A2EF2E14AG5MGNG3KJI7H2IH.3J.Q.H.H2IH2IS2H2UJ2K3JPKG2M6LG3NG5CBCB10CB18CB2F2C3B6D7AE4AE2AEF19AR2FE2R22A2EF2E17AE2FE8A2E16DF20D2FDG3M2LG2MG7J5KJ.S.H.H3.H7.",
        "9.K.J.K.2K2JPSH3S2HGLG3N2MLGNG5AE3F6A4E9A2FE8A3E5DF8D3F19D2F5D5C4B3CF8C2FB17C2B2FC4B5DGLG3N3MG2JQHI8H.H.H.J.K.J.K.K.J.P.H.2S2H2SH3I2H2G4LG2NG3F6A4E9A2FE8A3E5DF8D3F19D2F5D5C4B3CF8C2FB17C2B2FC4B5DRA2E3AF4AE2AE3F18AE2FE8AEAE2AE2AF7AE3F6A4E5AG4MLGNGP2KJI5H.H.H.U.J.S.H.H.H.H.H.3HI2J2KJ3KGM7LG3NMG3B3CF8C2FB17C2B2FC4B5DRA2E3AF4AE2AE3F18AE2FE8AEAE2AE2AF7AE3F6A4E9A2FE8A3E5DF8D3F19D2FDG2M3LG2MGH3SUQ2J4K.J.H14.",
        "2.H.H.I.J.K.K.2KJUPUS4HIG2LG2N2M2L2G7AR2F6AEF11AEFE11AE13DO2F7DF12DF5D2B5C3B12C2F7CF9CBCBFBC3B5DRG3N3ML2GQUHI11H.IQJ.3K.2KJ.PUS4HIHIS2I3HGLG4LGNMGR2F6AEF11AEFE11AE13DO2F7DF12DF5D2B5C3B12C2F7CF9CBCBFBC3B5DR6AE9A2F7AF10A2EFE7AEBCR3A3E8AR2F6AEF7AG3M2LGNGJ3KJI2S5H.Q.J.U.H.H.H.H.H.4H2Q2J5KG8L2GN3MG3B12C2F7CF9CBCBFBC3B5DR6AE9A2F7AF10A2EFE7AEBCR3A3E8AR2F6AEF11AEFE11AE13DO2F7DF12DFDGM4LG3MG3SUIH2J4K2J.S.H.H3.H5.",
        "7.I3.K.K.K.PHU6HG2LGN2M3L2G7AEAR7AE11A3E11AR42DOB5CBCB31C5B3CB2D2ER2A2G3M2L2GJUSI6H.H.H.H.I.J.K.K.K.P.U.7H2I3H6GL2G2MGEAR7AE11A3E11AR42DOB5CBCB31C5B3CB2D2ER2AE13AE9A2E8A6E7A2CE5A2E7AEAR7AE7AG2M3LGMG2J2K2J2S.H.H.H.U.J.Q3.H3.H.H.H.2HS2J6K8GN3GM2LGCB31C5B3CB2D2ER2AE13AE9A2E8A6E7A2CE5A2E7AEAR7AE11A3E11AR39DG3L2G3MLG3SISJPK.K.K.J.J12.",
        "H.H.U.I.J.K.4KJQU7HG2LG2M3L2G21AR7A3E12AE43DB30C3B6C6B2C3DE4A4G3LGMGJU11HUHIQ2J6KJQU12HSG3N2M2G2NGMG13AR7A3E12AE43DB30C3B6C6B2C3DE30A3E5A5EAE2AE8AE24AR3A10GPJ3K2JU6HS.S.J.Q.H.I.H.3HIU2QU2J6KG4NM2G4N2GLG24C3B6C6B2C3DE30A3E5A5EAE2AE8AE24AR7A3E12AE40D3GM3G2LGH3S2JPKSJ3K2P.J.H.H.J.J3.",
        ".H3.U.J.J.K.K.KJHU6H11G6AE15AR7A3E12A2R42DBCB28C4B5C5B2C4D2E4AGNM7GJI9HS2U.3J.3K.KJHU12HG3N3MG3N2G14AR7A3E12A2R42DBCB28C4B5C5B2C4D2E7AE21A2E6A5EAE3AE16AE15AR3AG4NM2GNG2H2J3KJIH.H.H.I.Q7.H.H.H.4Q3J6KJ2GN2M2G6N3G23C4B5C5B2C4D2E7AE21A2E6A5EAE3AE16AE15AR7A3E12A2R40D2G4M3G2HU3JKJUS.P.K.K.J10.",
        "H.H.H.J.P.6KJHU6HGM2G5MGRFA2EFE6AE5AE3ARF6AE10AE3A3E25DF15D3B8CFDBCF18CF5C6B5DA2E4AGM2L3G2NGJS8HIHS2JP7KJHU11HG3N3M2G3NMG4AE5AE3ARF6AE10AE3A3E25DF15D3B8CFDBCF18CF5C6B5DA2E27AR2EF2RA7E5AE8A2RFA2EFE6AE5AE3ARF2AG3N2MGNMG2US2J2KJIQ3H.H.I.J3.S.I.H.H.2SHU2JP7KJHUG2MG6N2M2G3CFDBCF18CF5C6B5DA2E27AR2EF2RA7E5AE8A2RFA2EFE6AE5AE3ARF6AE10AE3A3E25DF14DG6M2GH2JKPJU3IJP.K.J.J.J.J3.K.",
        "3.S.J.K.K.K.3KJHU5HG2MLG5MGR2F4E10AE5A2F2AE3AF2R7AF4A3E24D2F5DOF8DCFB8C2F2BCB16C2F4CBCF4B5DFE5AG4LG3NMGJQH3QH2U2SJP5K.3KJHU10HG3N3MLG3NMG9AE5A2F2AE3AF2R7AF4A3E24D2F5DOF8DCFB8C2F2BCB16C2F4CBCF4B5DFE26AEA2R2FR3A2EFE7AEFE6A2R2F4E10AE5A2F2AG2N2MLG2MGHIHI2J2KJH.H.H.H11.H.U.S.J10KJHUHGLG5N2ML2G3C2F2BCB16C2F4CBCF4B5DFE26AEA2R2FR3A2EFE7AEFE6A2R2F4E10AE5A2F2AE3AF2R7AF4A3E24D2F5DOF7DG5M2LG2JPKJ2S3HQ.J.K.P.J8.",
        "H.I.2J10KJHU4HG2M2LG4MGA3R3E11AE5AF2A2E3A2F12AEF2E24DF6DO2F7D11C5B3C2B6CB5CF3C2B2C2F3B6DE2AEF2AG3LG2N2MLGJU3S2HI3J10KJHU9HG3N3M2LG2NMG10AE5AF2A2E3A2F12AEF2E24DF6DO2F7D11C5B3C2B6CB5CF3C2B2C2F3B6DE2AEF5AE19ARFR6E2F8AEAE6A3R3E11AE5AF2AEGN2MLG3MG3HQUJPKJ2S2H.H.H.J.P3.U.S.S.S.2J10KJHU2H2G4N2M2LGNG2C5B3C2B6CB5CF3C2B2C2F3B6DE2AEF5AE19ARFR6E2F8AEAE6A3R3E11AE5AF2A2E3A2F12AEF2E24DF6DO2F6DG4M3LGKP3JS5HSU2J3K.P.P.K.J.",
        ".J.J.P.P2J.5KJHU3HG2M3LG4MG3A3EFE10AEFE6A4EAR2E3AE7AFA2E19DF12DO8D11C4BF4CB6CBF7C3B5CB7D3AFAEAG2L2GN2M3LGSQ2HU3JKPKP3J5KJHU7H3G2N3M2LG2N2MG10AEFE6A4EAR2E3AE7AFA2E19DF12DO8D11C4BF4CB6CBF7C3B5CB7D3AFAE5AE13AEFE3AR2AEA7E17A3EFE10AEFE6AEG2M2LG2MLG3HQIJPKJS.H.H15.J.J.P.P3JP4KJHU3HG3N2M3LGNG2C4BF4CB6CBF7C3B5CB7D3AFAE5AE13AEFE3AR2AEA7E17A3EFE10AEFE6A4EAR2E3AE7AFA2E19DF12DO7D2G2M4L2GJPUI6HUS.J.K.K.K3.J2.",
        "J.K.K.2J2U2J4KJIHSHG2M4LG3MGE2A4E2FA3E6AE3A6EFEARA2EA6E5A2E2A27DF11D12C4B2F3CBCB10CBC2BFB6C7D4AEAE6GM5LG5J3K3J2U2J4KJIHS4HS3GNG3M3LGN2MGFA3E6AE3A6EFEARA2EA6E5A2E2A27DF11D12C4B2F3CBCB10CBC2BFB6C7D4AEA7E5AE15AEF9E8A4E2A4E2FA3E6AE3A6EFG2L2GM2LG5H2J2KJ3H.H.H.S7.J.J.K.P3JSQ2J4KJSH3SHGN2M4LGNG2C4B2F3CBCB10CBC2BFB6C7D4AEA7E5AE15AEF9E8A4E2A4E2FA3E6AE3A6EFEARA2EA6E5A2E2A27DF11DCGM5L2G2PQS6HIHIUSJ3K.K.J.U.",
        "3.P.P.P.2QJ4KJI3HGM5L2GMG5AFE3A5E8A7E2F2RA3E4AE10A2DF24D2F9DCB9CBCBF3B3CB2CB10CB2CB2FB5C8D7AG3M5GL5GKPKPJ3PS2QJ4KJI6HG3NM2GM3L2GM2G2A5E8A7E2F2RA3E4AE10A2DF24D2F9DCB9CBCBF3B3CB2CB10CB2CB2FB5C8D9AFE6AE15AE2F2A6E15AFE3A5E8A7E2GL3G3LG3I3HJP.J.I.H.H15.K.P.P.2UJ4KJ2S5HGM5LGNMGCBF3B3CB2CB10CB2CB2FB5C8D9AFE6AE15AE2F2A6E15AFE3A5E8A7E2F2RA3E4AE10A2DF24D2F9DCB10G2S8H3I.U.K.K.J3.I",
        "K.P.P3SHIQJP3KJIUH2G5LGN3G5AF3A3EAE8A7E5A4E15A38DB13CF3CB20C4B3C9D2E5AG2MLG4M3G3M2GPJP3SHIQJP3KJIUHS3G3N2M4G2LGMG3A3EAE8A7E5A4E15A38DB13CF3CB20C4B3C9D2E14AE16A2R2A7E15AF3A3EAE8A7EG2N4G3LG2IH3SJPKJQIH.H.I.J.K3.K.K.P.P.P4SHSJP3KJH2S4H2G5L4G2CF3CB20C4B3C9D2E14AE16A2R2A7E15AF3A3EAE8A7E5A4E15A38DBC2G4N2MGNGS7H3I2HIUJ2KJ.H.I.",
        ".J.H.Q.H2IQIJP2KJIUHGM6G3NG8A4EAFE6A9EAE2A3ER2FR12A10DF24DOFB18C4BFB15C4B3C2DF7D7AGL2G6M10G2H2IQIJP2KJI4G4N3MG3N4G3A4EAFE6A9EAE2A3ER2FR12A10DF24DOFB18C4BFB15C4B3C2DF7D16AF15A2R3A5EF18A4EAFE6A8EG5N5G3IH2SJPKJ.I.H15.J.I.S.H2S.QJ3KJQI2S2UQ11G6C4BFB15C4B3C2DF7D16AF15A2R3A5EF18A4EAFE6A9EAE2A3ER2FR12A10DF24DOFB2CG4N3MG2NG7H3IQUI.J.K.I.I.I",
        "P.U.H.3HIS2JP2KP3JG4M2G3NG9A2EAEA3E5A2EAEA2E6A3ER3F7AR3AE33D2C3F20CBC3B9CB7C3B2D3F7D7A2G7MG5NM2GN12G3NG3N3M2G2NM2G5A2EAEA3E5A2EAEA2E6A3ER3F7AR3AE33D2C3F20CBC3B9CB7C3B2D3F7D26A2E8A3EA3FE16A2EAEA3E5A2EAEA2EAG4NMG3NG4HS2J3KJUS.S.U.J3.J.J.J.P.S.H.3HIH2J3KP8JG5MG3NG7CBC3B9CB7C3B2D3F7D26A2E8A3EA3FE16A2EAEA3E5A2EAEA2E6A3ER3F7AR3AE33D2C3F2CG3N3MLG3NG3H6I3HIJ2KJIH.H.",
        "3.H.H.H.HS2JP5KG4M2LG3NGFE2AE2AR2AE2A2EAF4A3E2F2E7A2EAE2AR5AEA2F3A12DF7D2F4DB2C2B13CB2F2C2B7C4BF7C2FB4C5BO3D2O7D2FR6AG5MLG4N3MG6N2MG6NMG2N3MLG2NMG2AE2AR2AE2A2EAF4A3E2F2E7A2EAE2AR5AEA2F3A12DF7D2F4DB2C2B13CB2F2C2B7C4BF7C2FB4C5BO3D2O7D2FR14AF6AE2F9AEAEA2EAE6A2FE2AE2AR2AE2A2EAF4A3E2F2E2AG3N2MG3NG3HQU2JP2K.J.J.J15.H.H.H.I.J.4K2P2K2P2JG4MLG3NG7C4BF7C2FB4C5BO3D2O7D2FR14AF6AE2F9AEAEA2EAE6A2FE2AE2AR2AE2A2EAF4A3E2F2E7A2EAE2AR5AEA2F3A12DF7D2F4DB2C2B10CGN3M2LG2N2MG2H6I3HIJ.K.I.H.I",
        "I.I.H.H.2HS2J6KG3M3LG3NG2FE4AR2F2A3E4A5E2FR3E6AF2E2AR5AEA3FEA4D2F14D2FD2C6BCFB10CB3F6C2F2C5B7C2F2BC6BDF12D3F4A2EFG3M2LG3N3MLG5N2MLG5N2MGN3MLG2NMGFE4AR2F2A3E4A5E2FR3E6AF2E2AR5AEA3FEA4D2F14D2FD2C6BCFB10CB3F6C2F2C5B7C2F2BC6BDF12D3F4A2E2F4AE7ARE2FR8AEFE3A2E4A2E3FE4AR2F2A3E4A5E2FR3EAGN3MG3NG2H2S3J6K.K.K.K.K.J.U.I.I.S.2HS.HIQ2J13KG2M3LGNMG3C2F2C5B7C2F2BC6BDF12D3F4A2E2F4AE7ARE2FR8AEFE3A2E4A2E3FE4AR2F2A3E4A5E2FR3E6AF2E2AR5AEA3FEA4D2F14D2FD2C6BCFB8CG2M3LGN3MG2H6I3HIJ2KJI3H.",
        "5.H.U.S.2J2KP3JG2M4LG2N2MGAE5AEFAE2AE7A2E2FR2E7A2F10A2EFRAER4DF14D2FB3C3B3C2FB9CBCF8CF2C3B8CB2F6CBC2D2F12DFRE6AF2G3LG2N3M2LG4N2M2LG4N2M2LG2M2LGN2MGAE5AEFAE2AE7A2E2FR2E7A2F10A2EFRAER4DF14D2FB3C3B3C2FB9CBCF8CF2C3B8CB2F6CBC2D2F12DFRE6AF4A2E8A2F9AR2F12AFAE5AEFAE2AE7A2E2FR2E2AG3MLG3NGHSH3JP3K.J.J.K.K11.H.S.H.H.S.J.K.P7J4KG4LG2MG4CF2C3B8CB2F6CBC2D2F12DFRE6AF4A2E8A2F9AR2F12AFAE5AEFAE2AE7A2E2FR2E7A2F10A2EFRAER4DF14D2FB3C3B3C2FB7C2G5LG2M2LG10HIJ2K.I.H.I",
        "2.H.H.H.HU2J2K5JGM5LGN3MG7A3E11A3E3AE2AE3A3E10AE2A2E2A9DO7DB7C3B14CB12C2B12C2B6CB18D11AGLG2N3M3LG3N2M3LG3N2M3LGM2LGN2MGR7A3E11A3E3AE2AE3A3E10AE2A2E2A9DO7DB7C3B14CB12C2B12C2B6CB18D12AE11AR2A2E6A2E12AR7A3E11A3E3AEAG3M2LG2NMG2Q3JP4KJ2P.P.J.K.K.J.S.I.H.H.H.H.H.J.K.13JKG3LG2MLG4C2B12C2B6CB18D12AE11AR2A2E6A2E12AR7A3E11A3E3AE2AE3A3E10AE2A2E2A9DO7DB7C3B14CBG4LGM3LG10HIJ2KJIH.H.",
        "7.H.J.3KJ5PG4L3G2MGR13AFE8AR2A2EF5AE10AEAE2AE3AR8DF7DB5CBFB33CF11CBCDF21D12A2GN3M3L3GN2M4LG2N2M4L2GL2GM2GAR13AFE8AR2A2EF5AE10AEAE2AE3AR8DF7DB5CBFB33CF11CBCDF21D12AEFE9AR2AEF16A3EAR13AFE8AR2A2EFG2M3LGN2MGS3JP3K2J.P.P.P15.S3.S.J.K.K.P.10PJG3L5G8CF11CBCDF21D12AEFE9AR2AEF16A3EAR13AFE8AR2A2EF5AE10AEAE2AE3AR8DF7DB5CBFB18CG3L7G9HIJ2KJI.H.I",
        "H.H.H.S.2J3KJ6PG2L2G3N3G14A2FAE7A4EFRE2AE12AF2A3E2AE8D2F5D2CB5CF17CFB2CB12C2F4CB5C3DF17DF4D12AF2GM3L2G2N2G5LGN2M6LGL3GFAE14A2FAE7A4EFRE2AE12AF2A3E2AE8D2F5D2CB5CF17CFB2CB12C2F4CB5C3DF17DF4D12A2F13AF15A2EFAE14A2FAE7A4EFRG4LG2MGS3JP2K2JPJ2PH.H.H.S.K.P.J3.H.H.I.U.J.K.K.P.12P5G3NG8C2F4CB5C3DF17DF4D12A2F13AF15A2EFAE14A2FAE7A4EFRE2AE12AF2A3E2AE8D2F5D2CB5CF17CFBCGLG6M2G8HIJ2KJ4H.",
        "5.I.J.K.KJ3PS3H3G6NMG2A2E11A2E6AEA5EF15A2EF6AE14DCB8CF17CF3B17C3BC7DF17DF5D4AE6ARA2G2LG3N2M2G3L3G6L3G3AEFE2A2E11A2E6AEA5EF15A2EF6AE14DCB8CF17CF3B17C3BC7DF17DF5D4AE6ARA2E7AE3AF16AEFE2A2E11A2E6AEA5EFG4LG2MG3J4K4P.S.H19.U.J.K3.P.P.Q.6HQHG3MLG2NG14C3BC7DF17DF5D4AE6ARA2E7AE3AF16AEFE2A2E11A2E6AEA5EF15A2EF6AE14DCB8CF17CF2BG8MG9HJ2K.H.H.H",
        "2.J.U.J.P3KJ2PS4H2G6N2MG4E6AE4A2E5A8EAE15AE7AE12D17CB7CB6CB6C3B5C3BC3B33DAEAE6A4D6G2ML4G2M7G6AEA5E6AE4A2E5A8EAE15AE7AE12D17CB7CB6CB6C3B5C3BC3B33DAEAE6A4D2AE4AE7AE12AEA5E6AE4A2E5A8EA9G2JP3KJ2P3S.H.H.H.I11.J.U.J.P.K.J.P.Q.7HQHG2M2LG2NG2C3B5C3BC3B33DAEAE6A4D2AE4AE7AE12AEA5E6AE4A2E5A8EAE15AE7AE12D17CB7CB6CBG8MG9HJ2KJ2H.H.",
        "7.K.2KJPQS6HG5N2MLG3EFRE8A3E3A9E2AE8AE12AF2R10DB36CF10C3B3CB32DF3D6E6D4C2E10G2AEA3E8A3EFRE8A3E3A9E2AE8AE12AF2R10DB36CF10C3B3CB32DF3D6E6D4C4E3A2E5AEA3E8A3EFRE8A3E3A9E2AG2N2MG2NG2JP2KJ3P.H.H23.K3.J.S.I.H.8HGM3LG3NG8C3B3CB32DF3D6E6D4C4E3A2E5AEA3E8A3EFRE8A3E3A9E2AE8AE12AF2R10DB35CG6ML2G4H2IU2J2K.S.I.H",
        "P.P.P.K.2KJPS8HG4N2M2LG2E3FE2A2E2A4E3A11E9A2EFAE8A3FA9D7CB8CB3CB5CF10C3FCB4C5B5C20DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A11E9A2EFAE8A3FA9D7CB8CB3CB5CF10C3FCB4C5B5C20DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A11EG2N2MLG2NGJP3KJ2PHS2H.H.H.H3.I7.P3.P.K.K.J.2S13HG4LG3NGB4C5B5C20DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A11E9A2EFAE8A3FA9D7CB8CB3CB5CF10CG5M2L2G5HI3J2K3J2I.",
        "5.K.K.J.2S7H2G3N2M3LG6E6A2E2F2A4EFEA2E12AE3F11AEA7DO2F6CF16CBD2F9C4B6C2B2F5CDF17DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2E12AE3F11AEA7DO2F6CF16CBD2F9C4B6C2B2F5CDF17DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2E3AGN2M2LG2NGJP2KJ2PSHSH.H.H19.K3.J.H.H.12HSG3LG2NMG6C2B2F5CDF17DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2E12AE3F11AEA7DO2F6CF16CBD2F9CG4M3L3GH2SUH3J2K.J.Q.H",
        "2.K.K.K.JP3S2HS4H2G2N2M4LGA4E2A2RA4E3FA3E3F3EF3AE7AE3FE3AE7A9D3FC3B3F3CF12C3F10C2B7CBR3F3CD3F3DF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EF3AE7AE3FE3AE7A9D3FC3B3F3CF12C3F10C2B7CBR3F3CD3F3DF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EFAGN2M3LG3NG2K2JP2S6H.H.H.H11.K.K.K.J.S.S.2H3I9HG3LGN2MLG5CBR3F3CD3F3DF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EF3AE7AE3FE3AE7A9D3FC3B3F3CF12C3F9CG3M5L2GSIHS4J2KP.J.H.",
        "7.J.I5HS3HS2GN2M4LG2AE6AR3A3E2F4A3F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB9C2B7CBDO2F3CD3F16D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB9C2B7CBDO2F3CD3F16D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3E2AG2M4LG2NMG2KJPSISH.H.H.H21.J3.H.I.I.2I9HG3LG2MLG6CBDO2F3CD3F16D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB8C2GM6L2G2S5JK.K.P3.Q",
        "J.K.K.K.UI10H3GM5LGA2EAF2ARCREAEAEAEAE3AR3A2E12AE2R10AEFO6DO10CB18CBCB7C2BF8CBCBD3C34DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2E12AE2R10AEFO6DO10CB18CBCB7C2BF8CBCBD3C34DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2E2A12G2KJI7H.H.H.H3.H7.J3.K.K.U.H.H6I8H10G6CBCBD3C34DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2E12AE2R10AEFO6DO10CB18CBCB7CBGN3G4L2GS5J5K.K.J.",
        "5.K.J.H.8H7G2L2G3AF4ACREAR32ARAR4AEFE7D36CB4CF3B8C2B3C33DF16D9CB6CB3E7A2RE3AF4ACREAR32ARAR4AEFE7D36CB4CF3B8C2B3C33DF16D9CB6CB3E7A2RE3AF4ACREAR18AGN3M5G3KJS6H.H.H19.K.J.H.H.H.12HG4MG3NG8C2B3C33DF16D9CB6CB3E7A2RE3AF4ACREAR32ARAR4AEFE7D36CB4CG4N4GNG5J5K.K.K2.",
        "2.K.K.KJQ3H2S5HGN2G3N2GNG7AER2AER2A2E25AE4A2F3A2E6DB4C4B8C2B18C2F4CB2CB8C4B28D2F21D9CB5C2B3E7A2F8AER2AER2A2E25AE4A2F3A2E6DB4C4B8C2B18C2F4CB2CB8C4B28D2F21D9CB5C2B3E7A2F8AER2AER2A2E14AG3M3LGNG3KJS8HI.I.I.I11.K.K.K.S.6HS10HG4MG3NG8C4B28D2F21D9CB5C2B3E7A2F8AER2AER2A2E25AE4A2F3A2E6DB4C4B8C2B18C2F4CG3N2MLG2NG3J2K5JK.K.K.",
        "3.K.K.J.10HGM2G3NM2G8A2E9AE13A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F18CB16DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE13A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F18CB16DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE12AG2M4LGNG2KPJ5H.H.H23.J.H.H.14HG3MLG3NG10CB16DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE13A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F4CG2N2M2LG2NGJ2K3J2P.P.J4.",
        "J.K.2KJQ11HGMG3N2M2G10AE2AR4AF4AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB17CF10D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB17CF10D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2FEGM5LGNG2K2JU6HS2H.H.H.H.H3.H3.J.K.K.J.I.H.13H2G3M2LG2NG11CF10D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB4CG2M3LG2NG2K3J2PSHSP.P.P.",
        ".P.K.K.QI10HGMG2N3M2G12AEAE14AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B21C11DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B21C11DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14AFREG6LGNG2K2J2Q5H.H.H3.H15.K3.H.H.H.10HG3M3LG2NG11C11DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B8CGM4L3NGK2JPSHQ2SH.S.S2.",
        "K.K.K.JQI10HGLGN3MLGR13AFE15A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B13CBCF3C23D4F19DF7D12C5BCD4FE4AR13AFE15A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B13CBCF3C23D4F19DF7D12C5BCD4FE4AR13AFE15A2E10G2K3J9H.H.H.H.H.H3.Q3.K.K.J.I.H.H.12HGM4LGNMG4CBCF3C23D4F19DF7D12C5BCD4FE4AR13AFE15A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B7CG4LG3NGPJPS7H.H.H.",
        "3.K.P.Q.10HGLG3M2LGR34A6E3F3A6ER21CB4C5BC3B2C3F2C4B13C4B24D3F28D2CB7C3BC3BCD3FOAE3AR34A6E3F3A6ER21CB4C5BC3B2C3F2C4B13C4B24D3F28D2CB7C3BC3BCD3FOAE3AR31AG4N2M3G3K3JQH2S.H.H.U.U23.H.H.H.9HG4L3GMG5C4B24D3F28D2CB7C3BC3BCD3FOAE3AR34A6E3F3A6ER21CB4C5BC3B2C3F2C4B6CG4LG2NMGPJ6H.H.H4.",
        "K.K.KPJQUQ8HGL2G2M3LG24AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B14C2B26D2F28D3B7C6B3CB2FBD28AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B14C2B26D2F28D3B7C6B3CB2FBD28AE3AE3AG3N2ML2G5K3J4H6S.H.H.S.H.J3.K3.K.J.U.H.HS12HG2L2G2NMGLG5C2B26D2F28D3B7C6B3CB2FBD28AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B6CG3L2GN2MG2JQ8H.H.H.",
        ".K.K.K.JU9HGLG2M3L2G24AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF16C9DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF16C9DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF6AG3N2M2L2G5K4J.S.U.U.S.H.H19.H.H.S.11H3G3N2M3G6C9DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF7C4G2NG2MLGJI7H.H.H2.",
        "K.5K2JQS7H7GNG14AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B24CFB17D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B24CFB17D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE2AG3N2M3L2G5KP6J.J.J.J.J.J3.K11.K.J.S.H.S11HG4N2MLGNG5CFB17D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B17CG4NM4GJQ10H.H.",
        ".K.K.2KP2JHS5HGL2G5NGR6A2E3A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CB6C2F48D2F6D11CB12CB2AR6A2E3A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CB6C2F48D2F6D11CB12CB2AR6A2E3A3R2FE13AG2N2M3LGNG7KPJ.J.J.J3.J23.I.H.I.2H3I2HQUJG2N2M2LG2NG4C2F48D2F6D11CB12CB2AR6A2E3A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CG3N2MG2MG2JHS3H.H.H.H.H",
        "6J2KP2J3S3HG2LG4NMGR6AFAR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBF6CBDF40DF8DF6D26CER6AFAR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBF6CBDF40DF8DF6D26CER6AFAR2A2RARF9A2E3AGN2M4LGNG13KP.J.J.P.K.K3.K7.J3.P.J.U6H3I2U3JGN2M3LG2NG3CBDF40DF8DF6D26CER6AFAR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBFG2N2MLG2MG3JUI9H.",
        ".P.2PIJ3K3JS2HSG2LG3N2MGR5A3FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C3FB2CBC14DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C3FB2CBC14DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF2AG2M4LG2NG3K3J3K.K.K.K.K3.K19.K.J.S.4H3I4JKG2M4LG2NGCBC14DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C2FGN2M2LG2MGK3JI6H.H.S",
        "P.SIHIPJ3KP2JSHG3LG2N2MLGE3A2R2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2F2CBC2B42D2F15D27CE3A2R2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2F2CBC2B42D2F15D27CE3A2R2F13AE3A3E2A2GM5LG2NG2KPJP4J3K.K.K.K.K.K.J.J15.K.J.SQH2SUHI3JP2KG5LG2NMG2B42D2F15D27CE3A2R2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2FCGM3LG2MG2K3JI6H.H.",
        ".H.I.2IPJ3KP3J6G2M2LG25AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF22C12D2F13DF31D2CB2F12CBF8C25AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF22C12D2F13DF31D2CB2F12CBF8C25AE2FEA9GNMGPKJ4P.3J.J.K27.K.J.J.6J6KG3L3G2MG2C12D2F13DF31D2CB2F12CBF8C25AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF17CG4LG3MG2K3JQI3H.H.H",
        "3H4IUPJ3KP2J4GN3G2LG25A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB34C11D3F40DF4D2C3F22C25A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB34C11D3F40DF4D2C3F22C25A3FEAGMG5N3G2KJ2PU3I6P.J.K.J.P.P.S.U7.H3.P.K.K.J.5JP5KPJG2L2G2M3G2C11D3F40DF4D2C3F22C25A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB29CG4L5GJ2K3JI6H.",
        ".H.5HPJ4KPJG2LG5N2GE11ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF24CF4DF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF24CF4DF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE3A2G4N2M2G2KJ2P2Q3I.I.I.Q.K3.P23.K.J.J.JP5K2JSH3G5MGCF4DF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF20C6G3NMGJ2K2JH3I.I.I",
        "H.H5IHUJ4KG3L5N2MG11AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF24CFC23DF24DF10D14CF11C12AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF24CFC23DF24DF10D14CF11C12AEFR4A2E5A3E3A2G3N2ML2GK2JP2QH6I.Q.J.K.J.P.I.I11.H3.J.K.K.9K2J3S2G5M2LGC23DF24DF10D14CF11C12AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF21CG3NMG2N2MGPJ2K3JQ2I.I.",
        ".H.I.4IHJ5KGLG4N3MLG11AER2AE8AE11A2E9AR4D7C5B10CBCB9CB26C59D26C13AER2AE8AE11A2E9AR4D7C5B10CBCB9CB26C59D26C13AER2AE8AE4AGL3N2M2L2GKJ2PH2QI.I.I.I.H31.K.K.K.3K2JUS2HQG4M3L3G58D26C13AER2AE8AE11A2E9AR4D7C5B10CBCB9CB20CG3N3MG3MGPJ3K3JH.I.I",
        "8QIU2J5K2G3N3M2LG11AER2AE8AE11A2E9AR4D7C5B10CBCB9CB26C59D26C13AER2AE8AE11A2E9AR4D7C5B10CBCB9CB26C59D26C13AER2AE8AE4AGL2N2M3LGMGJ2PI5Q5I.J.K.J.H.Q.Q.Q3.Q3.Q3.I.J.K.K.8K2JHQH2QG3M5LGMG57D26C13AER2AE8AE11A2E9AR4D7C5B10CBCB9CB20CG2N3MLG2MLG2KP4J4QI.",
        ".Q.Q.Q.Q2I2J5K2G2N3M3L2G9AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF24CFC23DF24DF10D14CF11C12AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF24CFC23DF24DF10D14CF11C12AEFR4A2E5A3E2A2GN2M4L2GKJPSI5Q.I.I.Q.J.K.P23.K.K.K.5K2J2I3QG2M6LGLG21DF24DF10D14CF11C12AEFR4A2E5A3E8AEF11A4D8CBFB11CB11CF20CGN3M2L3GLG5K2J.J.Q.S",
        "Q.6Q2I2J6KGN3M4L2G10ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF24CF4DF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF24CF4DF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE2A2G2M5L2GJ2PSIH4Q3I.IQJ.K.J.I.Q.Q11.Q3.J.K.K.K.7KJUH3IHG7LG2LGDF7DF11DF24DF9D2CBFB10CF10CRE11ARFE2AEFE5AEFE8AE13A2D2B7CBCFB4CB6CF8CBCBF19CG3M3LG2N3G7K2J.H.",
        "3.Q.Q.I.2J3K4JG3M5LGLG22A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB34C11D3F40DF4D2C3F22C25A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB34C11D3F40DF4D2C3F22C25A3FEA3G5L3GJPS4IQ.Q.Q.H.S.J.K27.J.J.J.2J3KJQ5IG6L2GLG8D3F40DF4D2C3F22C25A3FE7AE4A2E5AE3D2B6C2B2C2B2CF6C3FCB28CG2M3LG4NMG3KP4K.J.J",
        "Q.Q.2IHQ2J3K2J4PGM6L4G21AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF22C12D2F13DF31D2CB2F12CBF8C25AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF22C12D2F13DF31D2CB2F12CBF8C25AE2FEA3G3L2GM2GJPH4I4Q.QHQ.Q.K.J.P.Q.Q.H11.J3.K.J.P.P.2P2J2KJS5I4G3L5G8D2F13DF31D2CB2F12CBF8C25AE2FE12AF4A4EDCB10C3B2C2B6C2F2B11CF16C3G2LG4NMG2K4J4K2P.",
        ".Q.I.I.H2J2K2J5P8G4M2G2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2F2CBC2B42D2F15D27CE3A2R2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2F2CBC2B42D2F15D27CE3A2R2F13AE3A3E3A2GL2G4MGJPH4IH2Q.Q.Q.Q.J.K.J23.J3.P.P.P.J2KPJS4IG4N3G4MG37D2F15D27CE3A2R2F13AE3A3E10A3E10A5C2FB20CB9C4B13C2FCGM3G3N2MGK2JUH2JPK.K.K",
        "I.I.I.I2J3KJ3PS2H2G4NMG6MG2FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C3FB2CBC14DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C3FB2CBC14DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF2A4G4MGKJPH7I3Q.Q.Q.J.K.J3.I19.P.H.I.S.PJ3K2JIU3IG3N2MG5MG8DF27D3F14D5CFB19C2R5A3FR2A2RAER3E6A2EF10A3E8AE5C3F19CF27C3FG3MG2N2MLGKJU3IQ2JK.K.",
        "3.I.I.J.2KPJ2P2S3HG3N2MG7M2GR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBF6CBDF40DF8DF6D26CER6AFAR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBF6CBDF40DF8DF6D26CER6AFAR2A2RARF9A2E3AGLG5MGKJP6I.I.Q3.Q31.S3.I.H.P.3KJ6IGN3MG5MG37DF8DF6D26CER6AFAR2A2RARF9A2E3A3E11A3E3AE3CBCF2C2B4CF8C4B9CBC2B12CBCBFCG2MLGN2M2LGKJU3IUQJ.J.K",
        "I.I.H.J.2K2J2PQ4HIG2N3MG6M3LG2A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CB6C2F48D2F6D11CB12CB2AR6A2E3A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CB6C2F48D2F6D11CB12CB2AR6A2E3A3R2FE13AGLG5MGJH9IQ.Q.Q.H.J.K.J.H3.I15.P.I.I.I.2IU2PJ3KJQ4IG3MLG5MLG44D2F6D11CB12CB2AR6A2E3A3R2FE21A3E10ABC4B7C2F8C3B6C2BFC3B10CB6CBGM2LG2M3LGJ6IHIU2J.",
        "5.J.K.J.2PH6IGN3MLG5M4L2G3AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B24CFB17D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B24CFB17D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE2AG2L5MGJ6IH3I.I.I35.I.I.I.IHJ3KJQ5IGM3L4M2LG13D2F29DF7D2CB8CB2F7C2B2C16AEFR11AE5A2F3A3E9A2E2B2C2B6CF7C5B6CB2FC3B18CG4LG4LGJI2HI4Q.H.U",
        "2.U.J.K.J.2PH7IG3M2LG4M5LGN3G11AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF16C9DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF16C9DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF4AG3LG4MGJQ8I.I.I.I3.J3.J23.I.I.I.I.4IJ2KJH6IG2L3GM4LG3DF8DF14DF23D2CF8C2F2B5C3BCRAFE24AF7AEFA7E6AF4E10C3B6C2BF2B6C2F5BCB6CF9CG4LG4LGS2I2H4QH.Q.",
        "3.J.K.J.P.I.8I4GL3GM4L4GN2M2G9AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B14C2B26D2F28D3B7C6B3CB2FBD28AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B14C2B26D2F28D3B7C6B3CB2FBD28AE3AEG2L4GMLGJQ7I.I.I39.I.I.I.SJP2KJQHQ4I3GN4G3L2G19D2F28D3B7C6B3CB2FBD28AE3AE5A8E2F3A5EA12CB6C5B6C6BCBC2F3C3B7CG5L6G3I6Q.Q.I",
        "J.J.K.K.2PS9I2H3Q15GM2LG19A6E3F3A6ER21CB4C5BC3B2C3F2C4B13C4B24D3F28D2CB7C3BC3BCD3FOAE3AR34A6E3F3A6ER21CB4C5BC3B2C3F2C4B13C4B24D3F28D2CB7C3BC3BCD3FOAE3AR28AGL2G3M2GLGQ10I.I.H.J3.K.K.J19.I.I.I.Q.Q.Q.QIHJ2KPJQH4Q3G4NM6G17D3F28D2CB7C3BC3BCD3FOAE3AR34A6E3F3A6ER21CB4C5BC3B2C3F2C4B8C2G3L2G3NG6Q3H2QH.",
        "5.K.J.I.4I5QH4Q2IG2M5LG4N5G14A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B13CBCF3C23D4F19DF7D12C5BCD4FE4AR13AFE15A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B13CBCF3C23D4F19DF7D12C5BCD4FE4AR13AFE13A3G6M2GSH6I.I.H.H35.Q3.Q.Q.I.J3KJ6QI2G3N3ML6G15D4F19DF7D12C5BCD4FE4AR13AFE15A2E2A3EA2E4F9AR3C2B4CF15CB6C4B4F4B9CGM3G5NG9Q.Q.I",
        "2.K.K.J.Q.3I13QIJG6LG4N2MG2M3G10AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B21C11DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B21C11DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14A2G7MGJI2H5I.H.H.H.J.P3.K3.K19.Q3.Q.Q.Q.Q.HJP2KJ4Q2HIHG2N3M3LG4MG3DF5D2F4D2F28D8CF5C2FBC2D2FR4AER12AEAE14AFR4E2FA3E2FRE9AE2CB8C2B9C2BF5C2F4B2F4B10CG3LG4NG7QH3Q.Q.",
        "7.I.Q.I.4Q2H8Q2JG4LG4N3MLG3MLG3AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB17CF10D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB17CF10D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2G6MLG2J2H4I.I.H.H.J39.Q.Q.J.2KJ4QUHIQGN3M4LG4MG3D2F4D2F11D2F18DF2D8C2F4C2F2BD4R4A2F10AE2AR4AF4AE5A2F4E2FA3E3RE3A2FRA3E3O8C2BF8C2B2F4C2F2B3C4B2C2FB6CG3LG4NGIH8Q.Q.I",
        "K.K.J.H.Q3I7Q3I6QJK2G2LG3N3M2LG2M3LG12A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F18CB16DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE13A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F18CB16DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE9A2G5M2LGK3JHUQ3HI.H2J.K.K.P.P.P3.K15.Q3.Q.Q.Q.Q.4QJ2K2JS6J2G2M4LG5MG9DF12D2F21D8CB5CFCBO2E6AE2F8A2E9AE13A2EFE11A2FREA2E5D6C3B9C3B4CFCB4C3B2CB2F7CG3LG4NGH9Q3I.",
        "5.Q.Q.I.I.H.2QHQ3IH2Q2IQJPKP3G2N3M3LGM5LG21AE4A2F3A2E6DB4C4B8C2B18C2F4CB2CB8C4B28D2F21D9CB5C2B3E7A2F8AER2AER2A2E25AE4A2F3A2E6DB4C4B8C2B18C2F4CB2CB8C4B28D2F21D9CB5C2B3E7A2F8AER2AER2A2E11A2G4M3LG2K5J2HS.S.J.P.K39.Q.Q.2KP4J2KP3KG5LG5MG22D2F21D9CB5C2B3E7A2F8AER2AER2A2E25AE4A2F3A2E6DB4C4B8C2B18C2F4CB2CG2L2G4NGIH3Q2HI.I.I.I",
        "2.K.K.H.H.2I2H3QHQ6I2Q2JP4K2G3M5LG3L4G23ARAR4AEFE7D36CB4CF3B8C2B3C33DF16D9CB6CB3E7A2RE3AF4ACREAR32ARAR4AEFE7D36CB4CF3B8C2B3C33DF16D9CB6CB3E7A2RE3AF4ACREAR15A2G3M5LG4K8J.K.K.J.J.P.P.P23.Q3.H.Q.Q2J13KPG4LG5MG28DF16D9CB6CB3E7A2RE3AF4ACREAR32ARAR4AEFE7D36CB4CF3B4G3NMGI3H7I.I.",
        "7.I.I.I.I.I.2Q7I2J2P6KGM6L4G3NGR3A2E12AE2R10AEFO6DO10CB18CBCB7C2BF8CBCBD3C34DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2E12AE2R10AEFO6DO10CB18CBCB7C2BF8CBCBD3C34DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2EGMGM6LG6K3J.J.K.K.J.P39.J.K.12KJ5G4M2LG28DF15D9C3B4CR2EA2ER8A2EAF2ARCREAEAEAEAE3AR3A2E12AE2R10AEFO6DO10CB18CBCB7C2BF2CGNM6GH9I.S.J",
        "P.J.K.J.U.I.4IQ2H5IQ2J2KP7J9G6NG2F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB9C2B7CBDO2F3CD3F16D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB9C2B7CBDO2F3CD3F16D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3EAGMG6L2G14KJ2P.P.H.H.I.I19.I3.I.I.Q.J.2P12J2PJGM5G3LG15D2F23D2F2D2B3F5C2B2CBD2AEAE2F9AE6AR3A3E2F4A3F3E4AE7AE2FAE3AE7A8DC3F2C2B3F15CB2FCB9C2BCG2ML2G2NGJH5IHS2U2J.",
        "9.U.I.I.I.H.I2HIQ2JPK5J6P2G2N2MG5N2MGF3EF3AE7AEFGFE3AE7A9D3FC3B3F3CF12C3F10C2B7CBR3F3CD3F3DF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EF3AE7AE3FE3AE7A9D3FC3B3F3CF12C3F10C2B7CBR3F3CD3F3DF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EFG2L9G2J9K.J.P.H.I35.J.K.J.2J8P2J2PJ2G5M4GDF12D3F21D3F2D2B3F3CFC5BR2AEAE3FE7A4E2A2RA4E3FA3E3F3EF3AE7AE3FE3AE7A9D3FC3B3F3CF12C3F10C2BCGM2LG3NMGJQ5I2J.J.K",
        "2.P3.K.J.H.I.H.I.3IHS3JKP3J4PS2HS2HG3MG4N3ML18GM3G4A2G3AE7GDO2F6CF16CBD2F9C4B6C2B2F5CDF17DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2E12AE3F11AEA7DO2F6CF16CBD2F9C4B6C2B2F5CDF17DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2EAG2LG5NGNGP2J8KJ3PHIH.I.I.I27.S.J.K.J.J4PHSH3IHUJ2KJG4M3L2G14DO2F21D2F3D2CBF6C3BE5A2E3F7A6E6A2E2F2A4EFEA2E12AE3F11AEA7DO2F6CF16CBD2F9C4BG3LG2N2MG2JS3IS3J.K.",
        "15.I.I.Q.J.J.KP3J2PQH3I4HQGMLG3N3M2L7G9MG5M4G2M4G2M3LGN4G6CB8CB3CB5CF10C3FCB4C5B5C20DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A11E9A2EFAE8A3FA9D7CB8CB3CB5CF10C3FCB4C5B5C20DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A10E3G4NMG2NG2PJ5K.P.P.S.H.I.I35.J.J.P.I.I.4IH2IJ2KG3M4LGMG14DF10D3F14D11C5E3A3EF7A3E3FE2A2E2A4E3A11E9A2EFAE8A3FA9D7CB8CB3CB5CF10C3FG4LGN3MG8JP.K.K",
        "4.J3.J.J.I.I.I.J.3JPKP4J2P2Q3I4H2I3G2N3M2LG2N3MLG9MG4M3LG2M3LG2M4LG2M3L2G35CF10C3B3CB32DF3D6E6D4C4E3A2E5AEA3E8A3EFRE8A3E3A9E2AE8AE12AF2R10DB36CF10C3B3CB32DF3D6E6D4C4E3A2E5AEA3E8A3EFRE8A3E3A9E2G4N2MG2NGUQPJ5KPJP2S2HI.I.I.I.I23.J.J.K.J.J.P.Q10I2QJ2KGM5LGMG26DF3D6E6D4C4E3A2E5AEA3E8A3EFRE8A3E3A9E2AE8AE12AF2R10DB36CFCG4LG3MLGK6J4KJ.",
        "13.J3.J.J.J.P.J.3J2PQ8IH3I2G3M2LG2N3M2LG8MLG3M4LGM4LGM5LGM5L3G15CB7CB6CB6C3B5C3BC3B33DAEAE6A4D2AE4AE7AE12AEA5E6AE4A2E5A8EAE15AE7AE12D17CB7CB6CB6C3B5C3BC3B33DAEAE6A4D2AE4AE7AE12AEA5E6AE4A2E5A8EG3N2MLG3NG2I2J4K2JI2H.H.I.I.I31.J.J.J.P.Q.I.I.2IH3IPJKG5LG3MG27DAEAE6A4D2AE4AE7AE12AEA5E6AE4A2E5A8EAE15AE7AE12D17CB7CB6CB4CG4LG2M2LG3KP5K.J.P",
        "10.J3.J.J.P.K.2KJ.2P3JPQ12IP2GM2LG2N3M3L2G6M2LG2M6LG4L2G5L2G4LG3NGB8CF17CF3B17C3BC7DF17DF5D4AE6ARA2E7AE3AF16AEFE2A2E11A2E6AEA5EF15A2EF6AE14DCB8CF17CF3B17C3BC7DF17DF5D4AE6ARA2E7AE3AF16AEFE2A2E11A2E6AEA5EG2N2M2LG2NMG2IQ2J3K2JQ5I.I.I.I27.K.J.P.J.J.Q.11IPJ2KG4LG3MG2DF17DF5D4AE6ARA2E7AE3AF16AEFE2A2E11A2E6AEA5EF15A2EF6AE14DCB8CF17CF3B3CG4LGM3LG8KJP.S.",
        "19.K3.J.P.P.J.P.12IPJ4G2N3M4L5G2M3LGM7L2G3L2G4L3G2L3G3NM2GB5CF17CFB2CB12C2F4CB5C3DF17DF4D12A2F13AF15A2EFAE14A2FAE7A4EFRE2AE12AF2A3E2AE8D2F5D2CB5CF17CFB2CB12C2F4CB5C3DF17DF4D12A2F13AF15A2EFAE14A2FAE7A4EFRG2M3L2G2MG2IHU2J3KJQ.I.I.I.I35.P.J.P.Q.I.I.I.3IQPJ2K6G3MGDF17DF4D12A2F13AF15A2EFAE14A2FAE7A4EFRE2AE12AF2A3E2AE8D2F5D2CB5CF17CFB2CB3C4GL6G7KJP.Q.S",
        "8.K3.K.K.K.K.K.J.P.S.P3JPIH10ISJPGNGN3M5L14G4L11G3N3G2M2GN2M2L6GFB33CF11CBCDF21D12AEFE9AR2AEF16A3EAR13AFE8AR2A2EF5AE10AEAE2AE3AR8DF7DB5CBFB33CF11CBCDF21D12AEFE9AR2AEF16A3EAR13AFE8AR2A2EFA10GLG3I3J2KJ8I.I.I.I23.K3.P.S.P.J.P.S.H7IUQJP2KG2MLG2M2LGF21D12AEFE9AR2AEF16A3EAR13AFE8AR2A2EF5AE10AEAE2AE3AR8DF7DB5CBFB24CGML2G5MGP5KJPUH2I.",
        "21.J3.I.S.S.J.S.H9ISJP2GMG2M4L3G5N2M2G3ML5G3NM2G7N2G5MGM3L2G3M2G3B14CB12C2B12C2B6CB18D12AE11AR2A2E6A2E12AR7A3E11A3E3AE2AE3A3E10AE2A2E2A9DO7DB7C3B14CB12C2B12C2B6CB18D12AE11AR2A2E6A2E12AR7A3E11A3E3AE2AEG2M2G4N3G2IQ2J2KJ3I.I.I.I.I35.U3.S.H.I.5IHQJP2KGM3LG2LG4CB18D12AE11AR2A2E6A2E12AR7A3E11A3E3AE2AE3A3E10AE2A2E2A9DO7DB7C3B14CB7CG3LG5MGP4K2JUQ.I.I",
        "14.K3.J.P.H.S.I.Q.J.J.2H9IS2J2K3G3L2G3NG3N2M2LGM12GLG2N2G3NMG6MGL2G4M2L3GB3C2FB9CBCF8CF2C3B8CB2F6CBC2D2F12DFRE6AF4A2E8A2F9AR2F12AFAE5AEFAE2AE7A2E2FR2E7A2F10A2EFRAER4DF14D2FB3C3B3C2FB9CBCF8CF2C3B8CB2F6CBC2D2F12DFRE6AF4A2E8A2F9AR2F12AFAE5AEFAE2AE7A2E2FR2E4AG2LG3N3M4G2J2KJQ5I.I.I.I3.I23.Q3.Q.S.J.J.S.I.6IHS2J3KG4L3G4CBC2D2F12DFRE6AF4A2E8A2F9AR2F12AFAE5AEFAE2AE7A2E2FR2E7A2F10A2EFRAER4DF14D2FB3C3B3C2FB9CBCF4CG3LG5MGJ4KJ2SHI.I.",
        "31.J.P.H.H7IHIJ4K4G5NG2N2M3L2GQ6I2J2KJ4G2I6G5ML2G4M3LG2NG2BCFB10CB3F6C2F2C5B7C2F2BC6BDF12D3F4A2E2F4AE7ARE2FR8AEFE3A2E4A2E3FE4AR2F2A3E4A5E2FR3E6AF2E2AR5AEA3FEA4D2F14D2FD2C6BCFB10CB3F6C2F2C5B7C2F2BC6BDF12D3F4A2E2F4AE7ARE2FR8AEFE3A2E4A2E3FE4AR2F2A3E4A5E2FR3E4AGLG2N3M3L2G2J2K2JQ3I.I.I35.I7.I.I.I.3I3HJ3KG4LGNGC6BDF12D3F4A2E2F4AE7ARE2FR8AEFE3A2E4A2E3FE4AR2F2A3E4A5E2FR3E6AF2E2AR5AEA3FEA4D2F14D2FD2C6BCFB10CB3F4CGLG6MLG4KJ3I.I.I",
        "16.J3.H.I.I.Q.Q.U.JP2S2H9IJ4KJH3GN11G3Q6I2J2K3JS9I3GM2LG4M4LGN2MGB13CB2F2C2B7C4BF7C2FB4C5BO3D2O7D2FR14AF6AE2F9AEAEA2EAE6A2FE2AE2AR2AE2A2EAF4A3E2F2E7A2EAE2AR5AEA2F3A12DF7D2F4DB2C2B13CB2F2C2B7C4BF7C2FB4C5BO3D2O7D2FR14AF6AE2F9AEAEA2EAE6A2FE2AE2AR2AE2A2EAF4A3E2F2E6A2G2N3M4L2G2J2K3JS5I.I.I.H3.J19.H3.H.I.I.S.J.I.I.I.7IJ3KG4LGNG3C5BO3D2O7D2FR14AF6AE2F9AEAEA2EAE6A2FE2AE2AR2AE2A2EAF4A3E2F2E7A2EAE2AR5AEA2F3A12DF7D2F4DB2C2B13CB2F2C2BCGLG5M2LG4KJ6I.",
        "29.I3.S.S.H.6IHIJ4KJIH2IG8IH3Q2H6I3J2K3JQH4IHI2HQJ2GLG3M5LG3MLG2D2C3F20CBC3B9CB7C3B2D3F7D26A2E8A3EA3FE16A2EAEA3E5A2EAEA2E6A3ER3F7AR3AE33D2C3F20CBC3B9CB7C3B2D3F7D26A2E8A3EA3FE16A2EAEA3E5A2EAEA2E6AGN3M5LGI3J2K3JQH.I.I.I43.I.I.I.4IJ3KG4LGNG6C3B2D3F7D26A2E8A3EA3FE16A2EAEA3E5A2EAEA2E6A3ER3F7AR3AE33D2C3F14CGLG4M2LGJ4KJ5I.I",
        "26.Q3.Q.S.U.H.9IJ4KJ8I2H3I3Q6IHIQ3J3K3J3QHIHQI3J2K2G2M6L2GM3LG3DOFB18C4BFB14C3G2B3C2DF7D16AF15A2R3A5EF18A4EAFE6A9EAE2A3ER2FR12A10DF24DOFB18C4BFB15C4B3C2DF7D16AF15A2R3A5EF18A4EAFE6A9EAE2AE2GM4L3GQ3J3K3J2Q.H.H.I.J.K27.I.I.I3.I.I.2H7IJ3K6G2MG2C4B3C2DF7D16AF15A2R3A5EF18A4EAFE6A9EAE2A3ER2FR12A10DF24DOFB15C5G3LGJ4KJ4I.I.",
        "35.Q.I.I.I.4IJ4KJ13I2QH5IHS2H3J3KPK2J3IU3J2P4K2G8LG4L4G3DB13CF3CB17C2G3N8G6D2E14AE16A2R2A7E15AF3A3EAE8A7E5A4E15A38DB13CF3CB20C4B3C9D2E14AE16A2R2A7E15AF3A3EAE8A7E5A3E8GH3J3KPK2J.I.U35.I11.H.6IJ3KG2N3M3G2C4B3C9D2E14AE16A2R2A7E15AF3A3EAE8A7E5A4E15A38DB13CF9GJ4KJ3I.I.I",
        "28.I.I.I.U.H.I.7IJ4KJ7IH5I3Q5IH3S3J6K6J6K2JSU2G4L2GN4G4N2GDCB9CBCBF3B3CB2CB10CG4N3M13G8AFE6AE15AE2F2A6E15AFE3A5E8A7E2F2RA3E4AE10A2DF24D2F9DCB9CBCBF3B3CB2CB10CB2CB2FB5C5D7G5AFE6AE15AE2F2A6E15AFE3A5E8A7E2F2RA2EG4N2M2G3J6K4J.J.K.K.K.J23.I.I.H.H.I.Q.U.S.H3IH2IJ3KGN3ML2G2CB2FB5C6D11GFE6AE15AE2F2A6E15AFE3A5E8A7E2F2RA3E4AE10A2DF24D2F9DCB9CBCBF2G6MGJ4KJ6I.",
        "37.U.I.I.H3IJ4KJ5I2HIH4I3Q6IHS3J14K4JUSHSIQH4G5NMG4N2M2G12C4B2F3CBCB6C4G4N3MLG3NG5N2ML2GEA7E5AE15AEF9E8A4E2A4E2FA3E6AE3A6EFEARA2EAE6G4A2E2A27DF8D7G8C4B2F3CBCBC2G7CBC2BFB2C9G2N2MLGM3G5E5AE15AEF9E8A4E2A4E2FA3E6AE3A6EFEARA2EG3N3M2G2J8K.K.K.K35.H7.S.H.I.IHIQJ3KG3M2L2GC2BFB6C4D5G4N3ML2GE5AE15AEF9E8A4E2A4E2FA3E6AE3A6EFEARA2EA6E5A2E2A27DF11D12C2B2G6MGJ4KJ3I2H.I",
        "34.I.J.S.H.3IS2J4KJ2IQ3IH6I3Q5IHS3JP3K4JP6KJSU3S3IH5IG3N2MG3N3ML2G11C4BF4CB3C5G2NG4N3ML2G3N2G3N2M3L4G4AE13AEFE3AR2AEA7E17A3EFE10AEFE2A14GN2MLGM9G17DF9D8G2M2LG2M8G2B11G2N3G7C5G3N3MLG2N2M3LG2L3GAE13AEFE3AR2AEA7E17A3EFE10AEFE6A4EAR2EG2N3M2LGJP3K4JPK.K.K.J.U.S27.I.I.I.Q.I.J.UH2IHIHI2J4KGM3L2G2C3B5CB2D2G4MG3N3M2LGM2G11AEFE3AR2AEA7E17A3EFE10AEFE6A4EAR2E3AE7AFA2E19DF12DO8D11CBGLG6MGJ4KJQIHI.I.",
        "39.U.I.I.U.P.3K2JHI2H8IQ5I.2IQ.J2K.KJP.2PJ.J2K.KJU2SH11IGN3MG2N3M2LGMG10C5B3C2BC2G6NMG3N3M2LG3N2MG2N2M3LG4N3GE19ARFR6E2F8AEAE6A3R3E11AEA3GN3MG4N3MGN2M2LG2M5L2GM2G5D8GD6GF2D2G2MLG2N3M3LG5M2LG2M2G3LGN3M2LG5N7G2N2MLGN3M2LGN2M4L3G3N3G17ARFR6E2F8AEAE6A3R3E5A10G2AF2A2E3A2FAGN3M3L2G3KJ4PJ.J.K3.U39.Q.J.Q.I2HISJ4KGM4LMG3C2B2CF6G4M2LGN3M3LG3M10G5A3GR6E2F8AEAE6A3R3E11AE5AF2A2E3A2F12AEF2E24DF6DO2F7D11CBGLG5MLG5K2J2I.I.I",
        "32.Q3.H.J.H.I.I2J6K2JS19I3J3KJ4P2SU2J4KJUSIQ2IQ8IG2M2LG3M3LG2MGB8C2F2BCB4CGLG5N2MLGN3M2LG3N2MLGN2M4LG3N3ML3G14AEA2R2FR6GE7AEFE6A2R2F4E5A7G3N3MLG3N3MLG2M3LGM6LG4MG2D3GN3M3LG3N3M3G3M3LG3M3LG5M3LG3M3LGN3M3LG5N3MLG3N2M2LG3M3LG2M5LG5N2M5G10AEA2R2FR3A2EFE7AEFE6A2R2F3E5GN3M2LGM2L2G2F2AE3AF2RG3M4LNG2KJ4P2SU2J.K.K.U.I.I23.I.I.I.I.Q.Q.IQ2JHI2HS2J4KG4LG2MGC6G2M3LG3M3LG3M4LG3M6LG3N5GN2M3G2A2EFE7AEFE6A2R2F4E10AE5A2F2AE3AF2R7AF4A3E24D2F5DOF8DCFB8CFGLG4M2LG6KJSH3I.",
        "41.H.H.J.K.K.3K2J10I.I.I.I.J.J.J.K.P.P.H.H.Q.K.K.2JS2I3Q3I2H4I2G2LG2M4LGM2LG8CFDBCF4CG2L5N2M2LG3M2L2G2N2M3LGM4LG3N3M3LGM3GA17GLG4M3G5AE8A2RFA2EFE3A2G4LG4N3M2LG2N3M2L2G4LG7LG5M2G2LG3M4LG2N3MLGN3M4LG2M4LG4M4LG2M4LG3M4LG4N3M2LG2N2M3LG2M4LGM6LG4N3MLGM2L2G10AR2EF2RA7E5AE8A2RFAE2G2LG2N3M3LG4LGRF4AGAE2AG2M4LG2NGJ3P2HIH2Q.K.K35.I3.I.I.I.2JQIH3J4KG2L3G3MG3LGN2M4L3M4LG2M5LG2M7LG4N3MG2M4L2G6E5AE8A2RFA2EFE6AE5AE3ARF6AE10AE3A3E25DF15D3B8CFG2LG2M3LG7K2J.I.I",
        "38.I.J.U.J.3K3J2K3JH7I.2IH.S2J.3J.K.P.S.H.I2Q.2JP.2K6JHIHI2H6IGL9G2L3G14CG2LG4N2M3L4G2LG2N2M4LG4L2G2N3M4LGM3L3G3N3MLG2N3M3LG7M2G3AE16A3GM5LG3N3M3LGN3M3L2G4L2G5L2G4M5LG2M5L2G3M2LG3M5L8G3M5LGM5LG2M5LG3N3M3L2G2M4L6GLG5L4G2N3M2L8G9A2E6A5EAE3AE13G4LGN3M3L2G5LG4AGL4G2M5LG2NG2P2SH2I3Q2JP.K.J.J27.I.I.I.I.I.I.I3J2Q2J3KJ4G2MLGM5LG2M3L3GM5LGM4L3GM4L4G4N3ML2G5LGMG2E6G2AE16AE15AR7A3E7A3G2A2R42DBCB9CG2LGM4LG2K3J2K3J.I.",
        "43.J.J.K.P.P.2KJ.U2I.I.I.I.I.S.J.J.J.K.J3.H.I.Q.Q.J.K.K.K.K.2J3I2H6IQ2G5NM3G4N8G4C2G3LG3N2M4LG3N2G2N2M6L5G2N3M6L9G3M2LGN3M4LG6M3L30G2N3M4L13GL11GM6LGM5LGM4G2L2GM6LG6NG2M6L2G5LGM2L5G2N3M3LGN2G4LG4NM3G4L2G2N2G3M3LG4M2GMG8A3E5A5EAE2A4G3M5L2G5L4G4L2G4L6G4L2GM6LG2NGP2SH3IQ.Q.J.K.K35.I.I.I.I.Q.5J2KJPG4M3LG5LGM3LG3NG5L2GL3G2NM4G3N2MG2N3M3LG4L6G3LGML2G8AE4A11G4A4GAR7A3E3A4G2L4G43DB11CGL2G5LGKJ3PJ2KJ.Q.Q",
        "36.I3.J.J.J.K.5PJ2K2J2QS2H.2HQ.J.J.J.J.K.J.S.H.I.I.I.H.J2K.6K2JIQ10IJG3N2MLG5NM11GL5G2N2M4LG2N2GH9G2LG3N2G3M6LG4N8G2L2G2M5L4G2M3L3G3L2G6NMG4N2G5M8G5L2G3N3MLG3NG7M10GL3G3LG5ML5G5LG6N2MG7L10G2N3MGN3M3LG4N4G4N2M3L5G5NGM3LG4M2LGML7GE8A6E2AG2MLG2M7LG3L2G4N6G4LGN3M5L5G3L3GMG2S2H6IH2J.K.K.K.K23.I3.I.I.7ISJQ3J2KJ2PG3M4L2G4LGL3G3N2MGL3GNMG4N2MG5N2MLGN3M4L6G3M3G2LG4L9GA3GM5L9G2L17GN2G2L2G3M2G40DOB5CBCB3C10GJ5PJ2K2JQ.",
        "45.K.P.S.S2P.2KJ.J.U.S.Q.J.J3.J3.J3.H3.I.I.H.J.K.J.J.K.K.2JQ9ISJKGN2M2LG4N2M3G2M5L2G5N2GM4L4GJ2S2H2Q5J5G3N10G5NG4N2M23GN3G6N2MG4NMG6M2LG4N5G4NG2ML2G2NMG7MG6N2M3G2N3G5M4LG3M4G6N3ML8G2N5G3N3M2LG2M3LG4N2MLG4N2M4LG2N2G4N2MG2LG4M4L7GMLG9A2EFEA2G2M2L3G7L5G6N2M3GL14G5N7G4H4I2H.J.K.J.J31.I.I.I.I.I.S4J2KJ2PG3M6L2G3L3G4N2ML2G3N2MG3N3MG4N2M2L3GM4LG5NG5M7G2M2G4N2M2G2M5LG6N5G3N2G2M3L4G4N2M3G4M2L3G8DO2F7DF12DF5D2B5C3B4CGMG5NG2P3S2PJ2KJ.J",
        "42.J.K.J.S.HI2QPJ2K3J.J.J.J.J.J.K.K.J.I.H.H.I.I.H.H.J.Q.Q.J.J.2K2J8IHSJ2KGM3LG3N3MG3M6LG6N9GK13J2P3K6G3M2LG7NG2N2M2LG3N2ML4G6N2ML2G3NG5N2MLG3N2MG5M3LG5N2MLGN3GJ7GM6G2MLG4N3MLG4N2MG3M4LG6MLG5N2M13GIHS2J5G3L7G3N2M3LG2NM21G3M5LG5M5G8AE2F2G3M3LG2N3G3LG4NG5N2M3L2G3N2G4N2M2LG6NMG3MG4H4I3H2J.Q.Q.J27.J.I.I.I.I.IHS4J3KJPUG2M6L2GN5G4N2M2LG3N2M9G3NM4G3N2G2L2G4NMG5M2LG6MLG3N3ML9G5N2M3LG5NGL3G3NG3N3MLG4M4L3G7D3F19D2F5D5C4B3CFCGMG5NGPU3S2UPJK.J.",
        "47.H.H.I.I.P.K.J.J.J31.H.S.S.J.K.J.S5HUSJP3KG3L3N3MLG2M6LG6N2M5GUPJ2K7JP9KJ4HI2G3LG6NMGN2M3LG2N2M5LG5N2M2LG4NMG3N2M2LG2N3MG4M3LG5N2ML3G4JP6KG2KJS2I2GLG3N3M2LG3N2MLG2M5LG5M2LGN6G7JU3I3S5JP2KJ4G5N2GN2M3L5G8KJ4H6I2G2M5LG7MLGNG7A6G2M3LG5NM3G5NMG3N2M4LG5NG3N2M3LG5N3MG3MG3I4H.S.J.J.H35.I3.S.J.3JP2KJPIHGM6LG3N2MLG4N2M3L6GH7IS4GJIUS3GM4G4N2MG4M3LG5M2LG2N3M2LG4N2M2G4N2M3LG5N2M2G4NMG2N3M2LG3M6L4G6DF20D2F5D10CBCBCGLG5NGI5HSUP.K.J",
        "40.J.K.J.H.H.I.2IQ.PJK.P.K.K.K.K.K.K.J.U3.I.I.H.H.Q.J.K.Q.H.H.H.J.2K2J2QH2Q2IJP4KGLG2N3M2LGM7LG5N2MG4IH2QPJ2KP13K2JSHS2H3IG2LG5N2MLGM4LGN2M6LG4N2M3LG3N2MG2N2M3L2N3M2LG2M4LG4N4GKP13K2J2U4I3GN3M2LG3N2M2LGM5L11G10K14J3KJSH2I14G11K2JSHS2H7IS3G4LG6M2LG2NG5AG2N2MLGM4LG4N3MG4N6G2M5LG5NMGN2M3LG5N3MLG3MG3I4HQ3JKJQ.H.H.H23.K3.J.J.J.J.5J3KJSH2IG6LG3N2M2LG3N2M2L3GJSHS2H7IS3JKJ2Q3HI6G2N3MLG2M4LG4M3LGN3M2LG4N2M2LG3N2M4LG4N3MG4N3MG3M3LG2M7LG3M3G32D13CGLG5NG6IH2QPJK.",
        "49.I.I.H.S.P.K.K35.H3.I.U.K.2JQH2SQJP6K2GN3M3LG8LG4N2MG5I3HUPJ15K2JSHS2H4I7G2M2LG4L12G3N2G3LG3N3MGN2M3LGN3M3LGM5LG2N2GSUPJ15K2JS7IH10GM3L8G2JQH2SQJP14K10J3KJIU7I3HUPJ15K2JSHS2H7IH3JG2LG6M3LG3N3G2AGN2M3LG3LG4N3MLGN3GJP2KJI8G4N2MG2M4LG4N3M2LG3MG3I4HQJ.P.H.H.H35.J.J.J.J3KJIU3I2G3L2G3N2M4L7G2K2JSHS2H7IH4JQ5HIQH2UJK7GM5LG3M4LG3M3LG3N2M3LG2N2M5LG3N3MLG3N3MLG2M4LGM8LG6M4G28DB2CB9CGLG4NMG6I3H.P.K",
        "42.K3.I.I.I.I.I.I.I.K.K3.K3.K19.P3.H.H.H.I.S.S.KP2JUS3J9K3G4LG8LG3N2MG3S3I2HSU2SJ14KJ3H7I3HIJPJ11GHIJP3J2S4G2K5GN3M2LGM4LG3M4L10G4IHIJ14KJ3S9IHSJPJS2H4GH2ISUSJKP2JUS3J28KJS2H3S3I2HSU2SJ14KJ3H7I3HIJPJH3G5M4LG2N2M2L2GN2M4L2GL2G3N3M2L2GK3P3KJSH7I5GMLG5LG3N3M3LG3MG6IHSJPJS.H.H.H31.K.K.K.K.5KJS2H3S5G3N2M4L2G8KJ3H7I3HIJPJHI10HIJP3J2SJ6G3M5LG2M4LG2N2M5L9G3N3M2LG2N3M2LGM5LG8L3G4MLG2ML2G27DCB3C4B3C3G3N2MG3S3I2HSU.S.",
        "51.I3.I47.H.S.K.J.J.JP5K5JG2N5G6L3GN2MGI3H3I4HSQJ8K.5KJHQH10IUJPJUQS8HUHUJP6JP5K3J2GM3L8GM4L2GSH11I2QJ14KJSIH10IQJPJUS6H3IHISJK6JP5K8J14K2JH2I3H3I4HSQJ14KJHQH10IUJPJUQSH3GM5L4G4LG2M5L2GLG3N3M3G8K2JSH11IQ4G4LG2N3M4LG3MG7IQJPJ.S.H39.K.K.K.K2JH2I3HG2M2G2N2M3L2G10KJHQH10IUJPJUQS8HUHUJP6JP2K3GM6L2G4L2GN2M4L2G6ML2G2N3M4LG3M3L2G5L3G5LG2N3GM2LGM4L6G9DF11DCB10C3G2N2MLG3H3I3H.S.J",
        "44.S.I.I.I.I.I.Q.H.K3.J3.J3.K19.Q3.H.H.I.I.H.I.2K3JP4K2J6PGN3MLG4L3G2N3G2I3H3I3H3SJ4K7JP3KJ2H10I3JIQI10HQHSJ2K3J5K2J5P6G4N2M5G2JSH10I2QHJ4K8J3KJIS10I3JH2Q6H3I2HQIJ2K3JP4K2J8P9J5K2J3I3H3I3H3SJ4K7JP3KJ2H10I3JIQI5HG4LG5M13GNG2N2M2G6J5K2JSH10I2QHJ2KGL3GN3M5L3G2LG6I3JH2QH.H.H.I3.H23.J.J.J.J.J5K2J3I3HG3MGN2M3LG2K7JP3KJ2H10I3JIQI10HQHSJ2K3J5KJ2G3L3G2N21G3L2G2M4L3GM3L10G2M4G5N2GL8G2M3L2G3D9G10D8CBG2MG2M2LG3H3I3H3S.",
        "49.Q3.I51.H.J.K.J.K.2KJ2P7H2GM3L3GM3G2N2GIQI2HQ3I3HIQ2J2K.J2P.3P.2JK.2JH9IQ3JQH7I3H4I2J2KJP4KJ2P2SI8H7G5KJSQ2IHQ7IQ2J3KJ7P2J2K2JQH7ISU3JQ14HQ2J2KJP4KJ2P11H5Q2J5KJIQI2HQ3I3HIQ2J3KJ7P2J2K2JH9IQ3JQH7I6G4M3LG7MG3N4G2H4QH2J5KJSQ2IHQ7IQ2J3KG2N3GMG3L8G4ISU2J.Q.H.H.H35.Q.Q.J.K.K.JIQI2HQG3MLGM2L2G2KJ7P2J2K2JH9IQ3JQH7I3H4I2J2KJP4KJ2PS5G2NM3GN3G2N3G2KJSQ2IHQ4GM13G3P2J2K2JQ4GLG4N2MLG2N3M3GM4G2N3G4MG4N2G9D7CG2M2L5G2HQ3I3H.Q.J",
        "46.Q.H.I.I.I.H.J43.H.H.H.U.6K2JP9IHG3LG4M2GNGK3J2Q5I3HI2J3KJ2P.6PJ3KJ9IH3JUSH7I3H4I2UJ6K2JPHQI3H3I4H2SUHUJP4K3J2Q2H5I2H2J3KJ9PJ3KJQ8IH3JUS3H2S10H2UJ6K2JP9I6HS2Q2J4K3J2Q5I3HI2J3KJ9PJ3KJ9IH3JUSH7I2HG2NG3M4LG6M2G3NMGI4H2SUHUJP4K3J2Q2H5I2H2J3KJP6GP5GJQ3IG4IH3JUSH.H.S.H31.H.H.S.Q.J4K3J2Q2IG2M2L5G2KJ9PJ3KJ9IH3JUSH7I3H4I2UJ6K2JPHQI3HI12GP4K3J2Q2H4I7GKJ9PJ3KJQ4I3G2N2M2LGN3M4L2G4N2MG5MG3N2ML2G6D8G2M2LG4NGQ5I3HI.J.",
        "107.U.J.K.K.K.PUH8I2HG2LG3M4G4K3J2Q2IHSHQ.J.K.J.P.P.P.P.P.J.K.J9IQH2JSH7I3H4ISHJP5KJPIS5IH2I5H2SHSJPKJ4K3JQI2H2IHS2J2K.J.P.P.P.P.P.J2K.J2H6IH2S2JQ15HUSJ6KJPUH8I.H.H.HQH.J.K.K.K.3J2Q2IHSHQ2JP2KJ6P.3P.J2K.J.I.3I.2IQH2JSH7I3HGMG2M5LG5MLG3N2G2I5H2SHSJPKJ4K3JQI2H2IHS2J3KJ4PG5PUJ3KJ2H6IH2S2JQ.H.H39.H.J.K.K.2K3J2QIG2LGQ2JP2KJ10PSJ2K.J2I.3I.I.Q.2JS.7I3H4ISHJP5KJPIS5IH2I5H2SHSJPKJ4K3JQI2H2IHS2J3KJ10PUJ3KJ2H5I3G3LG3M4LG5N3MG4M2L2N2M4L6GM3LG4M3LG3NMGJ2Q2IHSHQ.J.K",
        "44.K3.J.S.I.S.J3.K39.H3.H.S.J.K.4KJSH3I2HIH2I2HG2L3MGJPK2J5K3JU4S3J2KPJP.SIH.QHS.PJ4KJ2Q2HS4HIQ2JUIH5I3H3I2Q2J6KJQ10I5H3S2J2K2J5K3JSU2IS3J3KJ2PSQ3IHS2PJ3KPJSQ2I5HSU2J2Q12HSU2J6KJSH3I2HIH2I4HSHQI2JPK2J5K3JU4S3J2KPJ2PSIH2QHS2PJ4KJ2Q2HS4HIQ2JUIH5I3HIGLG6LG4M2L4G4I5H3S2J2K2J5K3JSU2IS3J3KJ2PSQ3IHS2PJ3KPJSQ2I5HSU2J2QH.H.H.H27.H.H.S.Q.J.P.2J5K3JUGLGS3J2KPJ2PSIH2QHS2PJ4KJ2Q2HS4HIQ2JUIH5I3H3I2Q2J6KJQ10I5H3S2J2K2J5K3JSU2IS3J3KJ2PSQ3IHS2PJ3KPJSQ2I5H4G2M5LG4N3MLG3M3LG2M6LGN3M4LG3M4LG2N2MG3JU4S3JK.",
        "109.J.K.K.K.H.4IHIH2I3H3GMG2JPJUHJP4K3JIUJ.J.K.K.P.H.I.H.H.H.P.J.K.JQ8HS3JUH5I6HQ3J6KJQ10I6HQ3JKJQIJP4KP2JHQ4JK.K.P.Q.Q.H.H.Q.P.J.K.S3I6HUS2JS12HQ3J6KJH.3I.H.H.I.H.H.H.J.J.J.H.P.K.K3JIU4J3KJ2P2HI.H.H.H.P.J.K.J.H.H.H.2HS3JUH5I5H2G6LG3M2L2G7I6HQ3JKJQIJP4KP2JHQ4J3KJ2PQSQI3HSQ2P2J3KS3I6HU.J.S.H.H39.J.J.H.P4K3J2G4J3KJ2P2HI6H2P.J.K.J.H.H.H.H.S.2JU.3I.I2H.3HQ3J6KJQ10I6HQ3JKJQIJP4KP2JHQ4J3KJ2PQSQI3HSQ2P2J3KS3I6HUS2G6LG3N3M2LG2M4LGM7LG3M5LG2M5LGN3MGK3JIU3J.K.K",
        "50.J3.J51.J.P.K.K.2KJH10I5H2GJ3KSU2IJP3K7JPK.K.P.S.I.H.H.H.U.Q.J.KJUS7HUJP2JQ5I5HS2JP7KJH10I6H2J3K4QJP4KP5J2P2KJP.S.H.I.I.H.U.U2J2KJQ2I5HIUJK2JS10HS2JP7KJH7I.2IH.3H.J.K.KSU.IJP3K7JP3KJ2PS3I3H.H.U.Q.J.K.U.3H.3HUJP2JQ5I5HSJ3G3LG2M3LG8I6H2J3K4QJP4KP5J2P2KJ2PS3H3I3H3U2J2KJQ2I5HIUJKJ.S.H.H31.H3.J.K.KSU2IJP3K4JG2JP3KJ2PS3I6HU2Q2J.KJU.H.H.3H.JP2JQ5I5HS2JP7KJH10I6H2J3K4QJP4KP5J2P2KJ2PS3H3I3H3U2J2KJQ2I5HIUJKJG5LG2N3M2L2GM5LG8LG2M6LGM5L2G3MLGK7JPK.K.",
        "111.K.K.K.H.I.I6H2IHIQ2J2KPJHQH2Q2JPK.KPJ.J.K.K.J3.H11.Q.J.K.H.H.4HUJ2K2JQ.3I.U.I.J.P.K.K.K.K.HUI.4I3HQUHIQ2J3KJSQ3H2JP3KPJ.J.K.K.J.U.H3.I3.I.I.Q.J.K.S.H.2HQUQJ2P2J5H.Q.S.J.K.K.K.K.K.H.I.I.H.H.H.I.I.J.K.P.H.H.Q.J.K.K.J.2JK.K2J.U.H.H.I.I.I.I.Q3.K.H.H.H.H.U.K.2JQ4IHUHIQ2JP2K9G6I3HQUHIQ2JK.KJS.H.H.J.K.K.J.2JK.K2JPU4H6IHI2Q2J2K2S5HQUQJP.J.H43.H.H.Q.JP3KP4J3K2JPUI3H2I.I.I.I.Q.J.K.H.H.H.H.U.K.J.Q.I.I.U.I.J.P.3K.3KJHU6I3HQUHIQ2J3KJSQ3H2JP3KP4J3K2JPU4H6IHI2Q2J2K2S5HQUQJ2PJ2GL3GN3M3L2G6L12G5L11GM2LG3KP4JK.K.J",
        "48.K3.P55.K.K.K.K.JH2I9H2QUJ2P3JQI4HIH2J3K2P2K.K.J.S.I.H.I.I.I.I.I.I.P.J8HU2J2KJH7I3JP9KJHU6I3HIQ2UJKP3JU5H2U2J3K3P3K2J.S.H.H.I.I.I.I.I.QJK.JS6HUQ2J2KJ5HIHQ3J5K.4KJHI.3H.H.H.H.Q.J.P.J.Q.H.H.IHJ.3K2P4K2JP2SI3HI.I.I.I.I.I.P.J.H.H.H.HU2J2KJH7I3JP9KJHU6I3HIQ2UJKP3JU4H.2UJ.3K3P3K2JPSQ4H10IQJ2KJS6HUQ2J2KJ.H.H.I31.J.P.J.Q.4HIH2J3K2P4K2JP2SI3H9I.I.P.J.H.H.H.H.J.2KJ.3I.3I.2JP9KJHU6I3HIQ2UJKP3JU5H2U2J3K3P3K2JPSQ4H10IQJ2KJS6HUQ2J2KJH6GM4L8G6N2MG4N4G8MG2N4GJ3K2P4K2J.",
        "113.K.K.H.3I7HQSJ2KJPUQSIQ3IUSUH.K.K.K.K.J19.J.K.H.H.H.2HI.J2K.QHQ.S.J.J.K.P.J.K.K.K.H.3I.2IQ4HUJ2KJPUISHQ3HQS.IJK.K.K.K.J.H.H3.H3.I3.I.Q.J.K.S.H.H.3H.J2K.2HQ.S.J.J.K.K.J.K.K.K.H.I.I.H.H.H.Q3.K3.Q3.I.I.S.H.K.K.K.K.J.H.H.S.H.I.I3.I3.J3.H3.H.H.I.J.K.QHQH2S3J3K2P2J5KJHU6IQ4HUJ2K.P.I.H.H.H.S.I.K.K.K.K.J.3HS3H9IQIJPKJ2S7HSJ.K.H.Q39.Q.I.I.IUSUHJ8KJPHI2HS2H.I.I.I.I.I.J3.H3.H3.I.J.K.Q.Q.S.J.J.K.P.J.K.K.KJH.6IQ4HUJ2KJPUISHQ3HQS.IJ8KJP3HS3H4I.3I.QIJPKJ2S7HSJ2KJ2HQ2S11G2K5G2N3MG7NG7M6GSUHJ8KJ.H",
        "110.J.P.K.J.IH2I6HSUJ2PJ2P2IHQ5IH2IH.K.K.K.J.S3.S3.I3.I3.H.I.J.K.Q.H.3H2IJ2KJQI.3J.K.K.J.J.J.K.2KJ.U6IU2HIUJ2PJ2PI2Q6HU2HS.3K.K.J.I.H.H.H.I.I.I.I.I.I.J.K.Q2HU3H2IJ2KJHU.J.J.P.K.J.J.J.P.K.J.I.I.H.H.H.S.J.P.P.I.H.I.I.I.I.H.K.K.2KJ.S2H.S.H.I.I.I.H.H.I.J.K.Q.H.H.H.I.K.JQIS4J4K3JQ2J4KJHU6IU2HIUJ2P.2PI.Q.H.H.H.H.S.K.K.2KJ.I6H10IQI2J2KJQ2HU3H2IJK.J.U.J3.P31.P.I.H.I.3IH2IHJ6KJPS2H2S2H4I.I.H.H.I.J.K.Q.H.H.H.I.K.J.I.J.J.K.K.J.J.2JK.2KJHU6IU2HIUJ2PJ2PI2Q6HU2HSJ6KJPI6H10IQI2J2KJQ2HU3H2IJ2KJHUQ4JP3K3JQ2JP3KJH6G6NMG5M2GQ5IH2IHJ6KJ.S.",
        "119.I.I.H.3H2SJPJ2PQ8I.I.I.S.K31.I.H.H.Q.J.K.J.J.K.P.K.P.J3.J3.K.I.I.I.I.H.I.SJP.P.S.H.H.H.H.I.I.S.K.K.J23.P3.I.U.I.H.J.K.J.J.K3.K3.J3.J.K.K.Q.I.I.H23.I3.K.K.J.P.S.H.I3.I19.H3.J.K.J.J3KP3KP2JQHQJ4KJIU6I2HI.S.P.P.S3.H3.H3.I.S.K.K.J.P.H.2HI.11IHSJPKJQI.UH2IH2J.K.J43.I.I.I.4ISJ4K2JP2S3HI.I.I.I.I23.J3.K.P.K3.J.H.J.K.K.I.I.4I2HIHSJPJ2PS.H.H.H.H.I.I.S.K.K.J.PSH.2HI.I.I.I.I.I.I.S.P.J.I.UH2IH2J2K4JP2KP3KP2J2QUJ4KJQ5I2G4N2MG4MG12ISJ4KJ.P.S",
        "108.Q3.P.K.J.H.3I4HS2JK2JPSH8I3H.I.Q.K.J.P.H.H3.I3.I3.H3.I.J.K.Q.3H.IQJ.3K.3K.K.P.J.Q.H.Q.P.K.JIU.H5IHQ2JP2JP2S7H.I2H.H.I.K.J.P.H.S.H.I.I.I.I.I.H.I.J.K.Q.3H.IHJ.3K.K.K.K.P.J.Q.Q.Q.P.K.J.H.I.I.H.H.J.K.J3.I.I.I.I.H.H.I.Q.2KJ.P2H.H.H.I.I.I.I.H.S.I3.K.Q.H.H.I.J.3KP6KP3J2QHIQJP3KJIUIH5IHQ2JP.J.S.H.H.H.H.I.H.H.I.K.J.PS2HS2H11IH2ISJPKJQI4HIH2J3K.K.K.K31.J.S.I.I.4I3HS2IQJ2K2JP6H4I.I.I.H.S.I.J.K.Q.H.H.I.J.K.K.K.K.K.P.J.Q.H.Q.P.K.JIUIH5IHQ2JP2JP2S3H.3H.I2H.2HI.2K2JPS2HS2H8I.2IH.ISJ.KJQI4HIH2J10KP3J3QIQJP3KJQH4I2H2GN2M6G8I3HS2IQJ2K2JP2H.",
        "117.Q.I.I.2I2Q2JPKJPS2H10I.U.Q31.J.I.H.I.Q.J.K.K.K.K.J3.Q7.K3.I.I.I.I.I.J.P.J.S.H.H.H.H.H.I.I.Q.J.K27.J.I.H.I.Q.J.K.K.K3.J3.Q7.K3.Q3.I27.Q3.K.I.S.H.H3.I27.K.K.K.K4JSQ2HUI2QJ3KJIUIHIU3I.J.P.J.S3.H3.H3.I3.Q3.K.I.S.I.H.3I.3I.3I.I2H.2KJ.I2H.2IQ.J.K43.I.I.I.I.I.UIQIJ2KJIPS4H.I.I.I.I27.K3.J3.Q3.I.Q.K.K.I.I.I.3IQ2JP.JPS.H.H.H.H.H.I.I.Q.J.K.I.S.I2H.I.I.I.I.I.I.I.H.K.J.I.H.2IQ2J7KP4JIQ4HUQJ3KJQ7I2Q3GKJPS2H11IUIQIJ2KJIPS.H",
        "114.K.P.J.J.5J3K2JPH11I.I.I.Q.K.J23.J.K.J.H.S.U.J.K.J.J.J.J.H.H.H3.H3.K.P.J.J.J.J.JKP.2JP.3H.H.H.I.I.I.I.I.K.J.H.I3.I11.I3.J.K.J.S.S.Q.J.K.J.J.J.J.I.S.H3.H.J.K.P.J.J.J3.J3.J11.I3.I.I.Q.K.J.I.I.H.H.I.I3.I15.S3.J.K.J.J.3J2HS5HIH2J3KP10JKP.J.P.H.H.H.H.I3.I.I.I.K.J.H.I.I.IHI.7I.2IH2J3KJQ4SQ2J2K.J.J.J35.I3.I.I.3I.4IQJ2KJSIHI4H2I.I.I.I.S.H7.J7.J3.J3.J.J.H.H.H.H.H.J.K.P.J.J.5JKPK2JP.3H.H.H.I.I.I.I.I.K.JI2H3I.IHI.I.I.I.I.I.H.J.K.J.S.2SQ2J3K7JU2ISI3HIH2J3KP10J3K2JPH16IQJ2KJSI.I.",
        "119.P.P.J.2JK.2KJP2H5I.I.I.I.I35.J3.J.J.K3.P23.P3.J.J.K.K.J.S.H.H.H3.I3.I3.J35.J.J.K3.P59.I3.H35.P.P.U.8HIQ2J4K6PJ.J.K.K.J27.I.I.I.I.I.I.I.I.I.J.K.K.J.J.J.J.K47.I.I.I.I.I.IQJ2KJI.2IH.H.I.I.I51.P.P.J.J.K.K.J.S.H.H.H3.I3.I3.J.K.I.I.I.I.I.I.I3.I7.K3.J.J.J.2J2KPJ4PU6HS2HIQ2J4K6P4JKP2KJP2H15IQJ2KJI.I.H",
        "112.J3.K.K.K.K.7KJPH8IHI3H.I.Q.K3.I19.J3.K.K.K.K.K.K.K.J.Q.I.I.I.H.H.H3.J3.K.K.K.K.K.K.3K.P2H.H.H.S.H.I.I.I.I.K.J.H3.I15.J3.K.K.K.K.K.K.K.J.S.S.H3.H3.H3.J.K.K.K.K.K.K3.K15.H3.I.Q.K.J.I.I.H.H.I3.I15.K3.K.K.K.J.2QIH3I6HIQ2J14K.3K.P.H.H.H.S3.I3.I3.K.J.H.I.3I.3I.3I.I2H.3J.3K.3K.3K.K.J.S3.H31.P3.I.I.I.H.3H.2IQJ2KJ4I4H.I.I.I.H.H3.J15.K3.Q3.I3.H3.H.Q.J.K.K.K.K.K.7KJP2H.H.H.S.H.I.I.I.I.K.J.2HI.3I.I.I.I.I.I.H.J.J.K.K.K.K.5K2JP3SI2HS6HIQ2J18KJPH8IHI3H3IQJ2KJ4I.",
        "121.J.K.K.K.K.J.Q.3I.I.H.H.H.I.I35.K3.K3.J27.J3.K.K.K.J.Q.H.H3.I7.I39.K.K.J63.H39.Q.I.H.3H.3H.2J2KP2J.3J.K.K.K.K27.I3.I.I.I.I.H.H.S.J.J.K.K.K.K.K.K.K.J47.H.H.H.I.I.J2KJI2H.H.H.I.I51.J3.J.K.K.K.K.J.Q.H.H3.I11.K.I.I.I.I.I.I3.H11.K3.K.K.K.KP2JQ10HS3HS2J2KP6JP8K2JQ7I5H.3I.J2KJI.H.H",
        "114.J3.J.J.J.J.2JK.K2J.3I.3I.3H.H.I.I31.J.J.J.J.K.K.J.Q.H3.H15.J.J.J.J.J.K.K.J.H.H.H.I.I.I.I.I.I3.J27.J3.J.J.K.K.J.I.I19.J3.J27.I3.J.H.H.H.H27.K3.J.Q.H.H.7HU2J2K11J.J.K.K.J.H19.J.I.I.I.I.I.I.I.H.H.J.J.K.K.J.J.J.J.K.K.J43.I.I.H.H.H.I.IJ2KJI5H.H.I.I3.H39.J3.J.J.J.J.J.J.2JK.K2J.H.H.H.I.I3.I3.I.K.J.I.I.I.I.I.I.I.H3.J3.K.K.J.J.J.J.3K3J5I7H2S2J2K14J3K2JQ7I6H4IJ2KJIH.H.",
        "123.P3.J.K.J.Q.I.I.I.H.H3.I79.J3.J59.K107.I.H.H.H.H.J.K.K.P.P.P.P.P.P.J35.I3.I3.H3.J3.K3.P3.P.J.K55.I.I.J.K.I.H.H.H.I59.P.P.J.K.J3.H23.I3.I23.P.J.K.P3JH3I2HI.3H.J.K.K.P.P.P.6P2J2K2JQ7I3H.H.I.I.J.K.I.H.H",
        "116.P.P.P.P.P.P.J2K.J.I.3I.3H.H.H.I.J.K27.J3.S.Q.P.J.K.P.J3.H19.P.P.P.P.J.K.J.H.H.H.H.I.H3.I3.K3.I27.S.Q.P.J.K.P.J3.U15.P3.P27.I3.K.J.S.H.H3.H27.K.P.J.H.3H.HISQJPK.KJ5P.3P.P.P.J.K.J3.H15.K3.I.I.I.H.H.H.H.S.J.J.K.J.J.P.S.Q.P.J.K.P.J39.I3.H.H.H.H.IHJ.2KJ3SH.H.H.H.I.I43.K3.P.P.P.P.3P.J2K.J.H.H.H.H3.H3.I3.K.J.I.I.I.H.H.H.H3.J3.K3.J.P.S.Q.2P2J2KP2JSQHU2HS2H2IJP3KJP.12PJ2K2J6I8H.IHJ.2KJ3SH.",
        "121.H.H.H.P.P.K.I.I.I.H.H.H.H43.P39.P59.P111.H.H.H.J.K.K.P.P.H.H.H.H.H39.H19.H3.P55.H.H.H.J.K.I.H.H.H59.H.H.H.P.P.K.S23.I3.I23.H.Q.P.J.K.3JIQSH.H.S.J.K.K.P.P.H.H.H.4HPJP2KJ5I.H.H.H.H.H.H.J.K.I.H.H",
        "118.H.H.H.H.H.P.K.J.I.I.I.H.H.H.H.I.J35.H.Q.H3.K27.H3.I.P.K3.I51.H.H.I.J.K59.J3.H35.K3.J.S.J.H.J.P.K.J.P.Q.H.H.H.H.I.P.K27.I3.H.H.H.H.J3.K3.J3.S.S.H.H.I.J.K47.H.H.H.I.J.K.JIH.H.H.H.H.I51.H.H.H.H.I.P.K.J.I3.H15.J.I.I.I.H.H.H15.S3.H.H.IH2J3K3J2SJIS.2JP.K.J.P.S.HSH.5HUPJ2KJU5I2H.H.H.H.I.J.K.J.H.H.",
        "135.H.H.H.H.H259.J.J.P3.J.P.H.H.H.S.H127.J.K.H.Q.H63.H.H.S3.K55.S3.Q.J.J.K2J.J.J.J.P.K.J3.H3.H.S.H.2HS.JPK.J.H.H.H.H.H7.J3.H.Q.H",
        "116.H3.H.H.H.H.S.J.K.I.H.H.H.H.H.H.I3.K31.H.H.H.H.H3.P27.H.H.S.J.K19.K31.H3.S.H.H3.P55.K3.J3.H35.P.K.P.J.J.K.K.J.S.H.H.H.H.H.H.H.S3.K27.H.H.H.H.S3.P3.J3.S3.H.H.S.H.H3.P43.H3.H.H.I.J.K.P.JQH.H.H.H.H.H51.H.H.H.H.S.J.K.I.H19.J.H.H.H.H3.S15.H.H.S.H.H2S2PJPJPKJ.2JP.K.J.I.S.H.H.5HSH2S2J2KJI4H.H.H.H.H.I.J.K.P.J.H.",
        "137.H.H.H.H.H255.K.K.K3.J3.H3.I3.H3.H123.J3.K.J.Q.H.H63.H.H.J59.H.S.H.P.P.P.K.K.K.K.J3.H3.H.H.H.H.H.H.J.K.J.H.H.H.H15.Q.H",
        "118.H3.H3.H3.J3.J.I.H.H.I.S.S3.J35.I3.I35.H3.J59.I3.I59.K3.U39.P.J.K.K.K.J.H.H.H.I.I.H.H.H.H3.J31.H3.I19.I3.I55.S3.J.K.K.J.U.U.H3.I55.H.H.H.Q.J.K.J23.I.S.H23.I.I.I.I.I.S.2PJ.K.K.K.J.S.H.H.H.H.H.3H.2HQ.J2K.JSI.H.H.I.S.S3.J3.K.J.U.",
        "139.H3.I259.K151.K.J.S67.H63.I3.H.I.P.P.K15.S.H.H.H.H.I.K.K.S.Q.H19.S"
      ]
    }
  };

const IMAGENES = imagenesDeMapas(MAPAS);
