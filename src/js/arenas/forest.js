// BOSQUE (johto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { hn as Sn, nn as hn } from "/js/arenas/common/effects-base.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { ft as re, J as v } from "/js/game/shape-bounds.js";
import { punto as j, ruidoFractal as Xr, tono as Yr, azarConSemilla as Ir, TAM_PISO as Z, envolver as FT, azarConSemilla as m, leer as b, lienzo as T, punto as y } from "/js/arenas/common/pixels.js";
import { Aa as r, ka as u, ja as _, ka as v_2 } from "/js/rules/regions.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { t as T_2 } from "/js/game/textures.js";
import { $ as an } from "/js/game/shape-distance.js";
import { s as w } from "/js/engine/filter.js";
import { fr, hr, _r, yr, fi, bi } from "/js/arenas/common/pieces-base.js";

function RT(e, t) {
  let n = Xr(45136, Z, 50, 3),
    r = Xr(45135, Z, 10, 2);
  for (let i = 0; i < Z; i++)
    for (let a = 0; a < Z; a++) j(e, a, i, Yr(t, n(a, i) * .6 + (r(a, i) - .5) * .25 + .15, a, i));
  let i = Ir(45134);
  for (let n = 0; n < 160; n++) {
    let n = Math.floor(i() * Z),
      r = Math.floor(i() * Z),
      a = i() < .5 ? 1 : -1;
    for (let i = 0; i < 3; i++) j(e, FT(n + i * a), FT(r + +(i === 2)), i === 0 ? t[3] : t[0])
  }
}

function gr(e, t) {
  let n = t?.forma === `capsula` ? t : {
      forma: `capsula`,
      x1: -e / 2 + 13,
      z1: 0,
      x2: e / 2 - 13,
      z2: 0,
      radio: 13
    },
    i = v(n),
    a = t ? re(n) : {
      x: 0,
      z: 0
    },
    o = u(a.z),
    s = Math.round(n.radio * 2 * hr),
    c = s + 12,
    l = T(e, c + 4),
    d = Math.floor(a.x - i.xMin),
    f = (e, t) => ({
      u: d + (e - a.x) * u(t) / o,
      v: c + (r(t) - r(a.z)) / o
    }),
    p = f(n.x1, n.z1),
    h = f(n.x2, n.z2),
    g = {
      izq: p.u < h.u ? p : h,
      der: p.u < h.u ? h : p,
      corteIzq: (p.u < h.u ? n.z1 : n.z2) <= (p.u < h.u ? n.z2 : n.z1),
      punta: n.radio * .55,
      grueso: s
    },
    _ = m(Math.floor(Math.abs(n.x1 * 31 + n.z2 * 7)) + 1);
  return _r(l, g, Array.from({
    length: s + 1
  }, () => Math.floor(_() * 4))), yr(l, g, n.radio), br(l, fr[0]), {
    lienzo: l,
    pieX: d,
    baseAncho: e
  }
}

function br(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t)
}

var V = {
    color: 13162206,
    espiral: .2,
    nudo: .3,
    suelto: .16,
    radio: .28,
    ancla: .34,
    marco: .42,
    zigzag: .5
  };

var ra = [.55, 1, 1.5];

function ia(e, t) {
  return Math.abs(Math.imul(e + 1, 2654435761) ^ Math.imul(Math.round(t * 10) + 7, 40503)) % ra.length
}

var H = {
    color: 16777215,
    ancho: .55,
    velocidad: .7,
    pisada: 2.6,
    niveles: [.14, .3, .56]
  };

var aa = {
    hz: .45,
    filo: 10,
    cruz: .7
  };

var oa = {
    pegados: 3,
    corta: 46,
    margen: 4
  };

var sa = [8018476, 9202228, 6965798, 10123836];

var ca = {
    seda: 15001308,
    sombra: 10132628,
    luz: 16777215
  };

var la = {
    brisa: .03,
    sacude: .12,
    velocidad: 1.1
  };

var ua = [`L.........L`, `.L..ggg..L.`, `L.LgGGGgL.L`, `..gGkGkGg..`, `L.gGGWGGg.L`, `.LLgGGGgLL.`, `...LgHgL...`, `..L.MHM.L..`, `.L.......L.`];

var da = {
    L: 9083450,
    G: 9227340,
    g: 5147182,
    W: 15788192,
    k: 1710612,
    H: 16053484,
    M: 14183050
  };

var fa = class {
    hilos = new E;
    adornos = new E;
    brillo = new E;
    telas = [];
    parados = [];
    pegados = new Map;
    adentro = new Map;
    fx;
    tiempo = 0;
    constructor(e, t, n, r, i) {
      this.fx = i;
      let a = Sn(e),
        o = e.obstaculos.filter(e => e.tipo === `charco`),
        s = e => e.forma.forma === `circulo` ? e.forma.radio : 0,
        c = [...o].sort((e, t) => s(t) - s(e))[0];
      o.forEach((e, t) => {
        let n = hn(e.forma);
        if (!n) return;
        let r = [...n.espiral.filter((e, t) => t % 2 == 0), ...n.marco.filter((e, t) => t % 2 == 0)];
        this.telas.push({
          forma: e.forma,
          hilos: n,
          anclas: a.anclas[t] ?? [],
          fase: t * 1.7,
          cruces: r,
          arana: e === c,
          temblor: 0
        })
      });
      let l = (e, n, i) => {
        let a = new w(k(t, n));
        a.anchor.set(.5, 1), i % 2 == 1 && (a.scale.x = -1), a.zIndex = -e.z, r.addChild(a);
        let o = this.telas.find(t => t.anclas.some(t => t.hasta === e) || an(t.forma, e) < oa.margen * 2);
        this.parados.push({
          en: e,
          sprite: a,
          tela: o,
          fase: i * 2.1
        })
      };
      a.arbustos.forEach((e, t) => l(e.en, `arbusto-${e.tamano}`, t)), a.matas.forEach((e, t) => l(e, `pasto-${t%2}`, t)), this.brillo.blendMode = `add`, n.addChild(this.hilos), n.addChild(this.adornos), n.addChild(this.brillo)
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      this.hilos.clear(), this.adornos.clear(), this.brillo.clear();
      for (let n of this.telas) {
        let i = r.filter(e => an(n.forma, e.pos) < oa.margen).map(e => e.pos);
        n.temblor = i.length > 0 ? Math.min(1, n.temblor + t * 4) : Math.max(0, n.temblor - t * 1.5);
        let a = e => xn(e, i);
        this.dibujarHilos(n, a, e), this.dibujarAdornos(n, a, e), this.dibujarBrillo(n, a, e);
        for (let t of i) this.pegarPies(n, t, a, e)
      }
      this.seguirPegados(r, e), this.mecerParados(e)
    }
    dibujarHilos(e, t, n) {
      let r = this.hilos,
        i = e.hilos;
      for (let e of i.nudo) _a(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.nudo
      });
      let a = i.espiral.map(t);
      ra.forEach((t, o) => {
        for (let t = 0; t + 2 < a.length; t += 2) i.rotos.includes(t / 2) || ia(t, e.fase) !== o || U(r, [a[t], a[t + 1], a[t + 2]], n);
        r.stroke({
          width: 1,
          color: V.color,
          alpha: V.espiral * t
        })
      });
      for (let e of i.sueltos) U(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.suelto
      }), ra.forEach((a, o) => {
        i.radios.forEach((i, a) => ia(a * 2, e.fase + 1) === o && U(r, i.map(t), n)), r.stroke({
          width: 1,
          color: V.color,
          alpha: V.radio * a
        })
      });
      for (let i of e.anclas) {
        let e = ha(i.hasta, i.altura, n);
        for (let a of i.desde) ga(r, t(a), e, n)
      }
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.ancla
      }), _a(r, i.marco.map(t), n), r.stroke({
        width: 1,
        color: V.color,
        alpha: V.marco
      });
      for (let e of i.zigzag) U(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: 15659760,
        alpha: V.zigzag
      })
    }
    dibujarAdornos(e, t, n) {
      let r = this.adornos;
      for (let i of e.hilos.hojas) {
        let [e, a] = ma(t(i.en), n), o = sa[i.color] ?? sa[0], s = i.giro > Math.PI / 2 ? -1 : 1;
        r.rect(e, a, 2, 1).fill(o), r.rect(e + s, a - 1, 2, 1).fill(o), r.rect(e + (s > 0 ? 2 : -1), a - 1, 1, 1).fill(13148240)
      }
      if (e.hilos.presa) {
        let [i, a] = ma(t(e.hilos.presa), n);
        r.rect(i - 1, a - 2, 3, 5).fill(ca.seda), r.rect(i + 1, a - 1, 1, 4).fill(ca.sombra), r.rect(i - 1, a - 2, 1, 1).fill(ca.luz), r.rect(i, a + 3, 1, 1).fill(ca.sombra)
      }
      if (e.arana) {
        let [i, a] = ma(t(e.hilos.centro), n), o = Math.round(Math.sin(this.tiempo * 22) * e.temblor);
        ua.forEach((e, t) => {
          for (let n = 0; n < e.length; n++) {
            let s = da[e[n] ?? `.`];
            s !== void 0 && r.rect(i - 5 + n + o, a - 4 + t, 1, 1).fill(s)
          }
        })
      }
    }
    dibujarBrillo(e, t, n) {
      let r = e.hilos.centro,
        i = this.tiempo * (H.velocidad + e.temblor * H.pisada) + e.fase,
        a = (t, n) => {
          let a = Math.atan2((t.z + n.z) / 2 - r.z, (t.x + n.x) / 2 - r.x),
            o = Math.abs(Math.atan2(Math.sin(a - i), Math.cos(a - i))) / H.ancho;
          if (o >= 1) return -1;
          let s = (1 - o) * (.55 + .45 * e.temblor);
          return Math.min(H.niveles.length - 1, Math.floor(s * H.niveles.length))
        },
        o = H.niveles.map(() => []),
        s = (e, t) => {
          let n = a(e, t);
          n >= 0 && o[n]?.push([e, t])
        };
      for (let [t, n, r] of e.hilos.radios) s(t, n), s(n, r);
      e.hilos.espiral.forEach((t, n) => n > 0 && s(e.hilos.espiral[n - 1] ?? t, t)), e.hilos.marco.forEach((t, n) => s(t, e.hilos.marco[(n + 1) % e.hilos.marco.length] ?? t)), o.forEach((e, r) => {
        if (e.length !== 0) {
          for (let [r, i] of e) U(this.brillo, [t(r), t(i)], n);
          this.brillo.stroke({
            width: 1,
            color: H.color,
            alpha: H.niveles[r] ?? .3
          })
        }
      }), e.hilos.gotas.forEach((r, i) => {
        let a = Math.min(1, Math.max(0, Math.sin(Math.PI * 2 * aa.hz * this.tiempo + i * 2.39 + e.fase)) ** aa.filo);
        if (a < .05) return;
        let [o, s] = ma(t(r), n);
        this.brillo.rect(o, s, 1, 1).fill({
          color: H.color,
          alpha: a
        }), a > aa.cruz && this.brillo.rect(o - 1, s, 3, 1).rect(o, s - 1, 1, 3).fill({
          color: H.color,
          alpha: (a - aa.cruz) * 1.5
        })
      })
    }
    pegarPies(e, t, n, r) {
      let i = [...e.cruces].sort((e, n) => pa(e, t) - pa(n, t)).slice(1, 1 + oa.pegados);
      for (let e of i) U(this.brillo, [t, n(e)], r);
      this.brillo.stroke({
        width: 1,
        color: H.color,
        alpha: .42
      })
    }
    seguirPegados(e, t) {
      for (let t of e) {
        let e = this.telas.find(e => an(e.forma, t.pos) < 0),
          n = this.adentro.get(t);
        if (e) this.adentro.set(t, e), this.pegados.delete(t);
        else if (n) {
          this.adentro.delete(t);
          let e = n.hilos.marco,
            r = e.reduce((e, n) => pa(n, t.pos) < pa(e, t.pos) ? n : e, e[0] ?? t.pos);
          this.pegados.set(t, {
            desde: r
          })
        }
      }
      for (let [e, n] of this.pegados) {
        let r = pa(n.desde, e.pos);
        !e.isAlive || e.altura >= 6 || r > oa.corta ? (this.pegados.delete(e), this.cortar(n.desde, t)) : (U(this.brillo, [n.desde, e.pos], t), this.brillo.stroke({
          width: 1,
          color: H.color,
          alpha: .5 * (1 - r / oa.corta) + .1
        }))
      }
    }
    mecerParados(e) {
      for (let t of this.parados) {
        let n = _(t.en.x, t.en.z, e),
          r = v_2(t.en.z);
        t.sprite.position.set(Math.round(n.sx), Math.round(n.sy)), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * r, r);
        let i = t.tela?.temblor ?? 0,
          a = Math.sin(this.tiempo * la.velocidad + t.fase) * la.brisa + Math.sin(this.tiempo * 24 + t.fase) * la.sacude * i;
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
    }
    cortar(e, t) {
      let n = _(e.x, e.z, t),
        r = T_2();
      this.fx.particles.burst(3, () => ({
        texture: r.spark,
        x: n.sx,
        y: n.sy - 2,
        vx: (Math.random() - .5) * 40,
        vy: -(10 + Math.random() * 20),
        gravity: 60,
        drag: 1.2,
        life: .35 + Math.random() * .15,
        scaleFrom: .06,
        scaleTo: .02,
        alphaFrom: .9,
        alphaTo: 0,
        rotation: 0,
        rotationSpeed: 0,
        stretch: 1,
        tint: V.color,
        depthScale: n.scale
      }))
    }
    destroy() {
      this.hilos.destroy(), this.adornos.destroy(), this.brillo.destroy();
      for (let e of this.parados) e.sprite.destroy()
    }
  };

function pa(e, t) {
  return Math.hypot(e.x - t.x, e.z - t.z)
}

function ma(e, t) {
  let n = _(e.x, e.z, t);
  return [Math.round(n.sx), Math.round(n.sy)]
}

function ha(e, t, n) {
  let r = _(e.x, e.z, n);
  return {
    x: Math.round(r.sx) + .5,
    y: Math.round(r.sy - t * r.scale) + .5
  }
}

function U(e, t, n) {
  t.forEach((t, r) => {
    let i = _(t.x, t.z, n),
      a = Math.round(i.sx) + .5,
      o = Math.round(i.sy) + .5;
    r === 0 ? e.moveTo(a, o) : e.lineTo(a, o)
  })
}

function ga(e, t, n, r) {
  U(e, [t], r), e.lineTo(n.x, n.y)
}

function _a(e, t, n) {
  t.length > 0 && U(e, [...t, t[0]], n)
}

function PRpartesBosque(e, t, n, r, i, a) {
  let o = new fa(e, n, r, i, a);
  return [{
    update: (e, t, n) => o.update(e, t, n),
    destroy: () => o.destroy()
  }]
}

var en = {
    alcance: 30,
    tira: .42
  };

function xn(e, t) {
  let n = e.x,
    r = e.z;
  for (let i of t) {
    let t = Math.hypot(i.x - e.x, i.z - e.z);
    if (t >= en.alcance) continue;
    let a = en.tira * (1 - t / en.alcance) ** 2;
    n += (i.x - e.x) * a, r += (i.z - e.z) * a
  }
  return {
    x: n,
    z: r
  }
}

export default {
  id: "bosque",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "bosque",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 2,
    region: "johto",
    obstaculos: [
      { tipo: "charco", forma: { forma: "circulo", x: -238, z: 384, radio: 42 } },
      { tipo: "charco", forma: { forma: "capsula", x1: 52, z1: 352, x2: 120, z2: 384, radio: 32 } },
      { tipo: "charco", forma: { forma: "circulo", x: -70, z: 112, radio: 44 } },
      { tipo: "charco", forma: { forma: "capsula", x1: 160, z1: 118, x2: 236, z2: 96, radio: 30 } },
      { tipo: "charco", forma: { forma: "circulo", x: 0, z: 240, radio: 26 } },
      { tipo: "muro", forma: { forma: "capsula", x1: -150, z1: 404, x2: -78, z2: 420, radio: 13 } },
      { tipo: "muro", forma: { forma: "capsula", x1: 84, z1: 66, x2: 158, z2: 52, radio: 13 } },
      { tipo: "muro", forma: { forma: "circulo", x: -300, z: 410, radio: 18 } },
      { tipo: "muro", forma: { forma: "circulo", x: 296, z: 66, radio: 18 } },
      { tipo: "muro", forma: { forma: "circulo", x: -6, z: 400, radio: 18 } }
    ],
    clima: "sol",
    noFrenaAlTipo: "bug"
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#2f6e3a",
    calcos: [],
    sueltas: [],
    carpeta: "bosque",
    porCodigo: {
      piso: "bosque",
      pintura: 14082792,
      muros: { tronco0: "tronco", tronco1: "tronco", arbol0: "roble", arbol1: "roble", arbol2: "roble" }
    },
    zonas: "zonas",
    telas: true,
    muros: [
      { sprite: "tronco0", obstaculo: 5 },
      { sprite: "tronco1", obstaculo: 6 },
      { sprite: "arbol0", obstaculo: 7 },
      { sprite: "arbol1", obstaculo: 8 },
      { sprite: "arbol2", obstaculo: 9 }
    ],
    fisuras: { semilla: 45150, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-blaine",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "bosque", paleta: [1844246, 2436891, 3095073, 3884584], oscuro: 1185806, pintar: RT }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "roble", receta: e => bi(e, fi, !1) }, { nombre: "tronco", receta: (e, t) => gr(e, t) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesBosque,
};
