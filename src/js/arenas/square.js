// PLAZA (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { di, bi } from "/js/arenas/common/pieces-base.js";
import { ruidoFractal as C, azarDePunto as Jn, tono as S, ruido as qn, punto as w, azarConSemilla as x, TAM_PISO as X, VUELTA as LA, punto as PRI_emb_d_2, tono as PRI_emb_p_2, lienzo as PRI_emb_u_2 } from "/js/arenas/common/pixels.js";
import { Vn as PRI_cur_Vn, Pt as tt, Mt as et } from "/js/game/curves.js";
import { PR_tex_Hi } from "/js/arenas/common/art-base.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, _o as g, ka as v, ro as PR_flor_region, uo as PR_flor_cuerpo } from "/js/rules/regions.js";
import { $e as PR_flor_colores, et as PR_flor_matas, k as PR_flor_base } from "/js/arenas/common/effects-base.js";
import { k as PR_flor_k } from "/js/arenas/common/piece-texture.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { l as PR_flor_Contenedor, s as PR_flor_Sprite } from "/js/engine/filter.js";
import { $ as PR_flor_D } from "/js/game/shape-distance.js";

var RA = e => (e % X + X) % X;

var WA = {
    alto: 20,
    junta: 3,
    largo: 100,
    vigaCada: 100,
    vigaAncho: 8
  };

var GA = {
    hondo: 727568,
    medio: 1323034,
    hoja: 2775594,
    viga: 3022610,
    vigaLuz: 4599836
  };

function KA(e, t) {
  let {
    alto: n,
    junta: r,
    largo: i,
    vigaCada: a,
    vigaAncho: o
  } = WA, s = qn(49313, X, 50), c = C(49314, X, 25, 3), l = x(49315), u = X / n, d = Array.from({
    length: u
  }, () => Math.floor(l() * i)), f = Array.from({
    length: X / i * u
  }, () => .4 + l() * .22);
  for (let a = 0; a < X; a++)
    for (let o = 0; o < X; o++) {
      let l = Math.floor(a / n),
        u = a % n;
      if (u >= n - r) {
        w(e, o, a, qA(o, a));
        continue
      }
      let p = RA(o - (d[l] ?? 0)),
        m = X / i * l + Math.floor(p / i),
        h = Math.sin(LA * (u / 6 + .8 * s(o, a))),
        ee = (f[m] ?? .5) + h * .1 + (c(o, a) - .5) * .24;
      u === 0 && (ee += .24), u === n - r - 1 && (ee -= .2);
      let te = p % i === 0;
      w(e, o, a, S(t, te ? 0 : Math.max(.05, ee), o, a, .4))
    }
  for (let i = 0; i < u; i++)
    for (let o = a / 2; o < X; o += a)
      for (let a of [4, n - r - 5]) {
        let r = RA(o - 2 + i % 2 * 3);
        w(e, r, i * n + a, t[3]), w(e, RA(r + 1), i * n + a + 1, t[0])
      }
  for (let t = 0; t < X; t++)
    if (!(t % n < n - r))
      for (let n = a / 2; n < X; n += a)
        for (let r = -o / 2; r < o / 2; r++) w(e, RA(n + r), t, r === -o / 2 ? GA.vigaLuz : GA.viga)
}

function qA(e, t) {
  return Jn(e, t, 49316) < .03 ? GA.hoja : Jn(Math.floor(e / 5), Math.floor(t / 2), 49317) < .35 ? GA.medio : GA.hondo
}

function PRpartesCopas(e, t, n, r, i, a) {
  let o = [];
  if (t.rafaga) {
    // Gusts of wind with leaves
    let n = new PR_seg_qs(e, et(e), PR_seg_Hs[t.rafaga], a);
    o.push({
      update: (e, t, r, i) => n.update(e, t, i)
    })
  }
  // Flowers in the round beds under the trees
  o.push(new FloresCopas(e, n, i, a));
  return o
}

// Flowers of the beds (same plants and sway as JARDÍN): one sprite per spot, swaying and parting around who walks by
var FLORES = { paso: 6, semilla: 49330, banda: 12, inclina: .07, velocidad: 1.3, aparta: .45, alcance: 26, porSegundo: 12, roce: 3, velocidadMinima: 20 };

var FloresCopas = class {
    matas = [];
    bandas = new Map;
    antes = new WeakMap;
    petalos = new WeakMap;
    tiempo = 0;
    constructor(mapa, piezas, capa, fx) {
      this.mapa = mapa, this.fx = fx;
      let azar = x(FLORES.semilla),
        arboles = mapa.obstaculos.filter(e => e.tipo === `muro` && e.forma.forma === `circulo`);
      mapa.obstaculos.forEach((cantero, k) => {
        if (cantero.tipo !== `cantero`) return;
        for (let en of lugaresDeFlores(cantero, FLORES.paso, FLORES.semilla + k)) {
          // Not under the trunk
          if (arboles.some(a => Math.hypot(en.x - a.forma.x, en.z - a.forma.z) < a.forma.radio + 2)) continue;
          let c = Math.floor(azar() * PR_flor_colores.centro.length),
            sprite = new PR_flor_Sprite(PR_flor_k(piezas, `mata-${indiceDeMata(`centro`, c, Math.floor(azar() * 3))}`));
          sprite.anchor.set(.5, 1), azar() < .5 && (sprite.scale.x = -1), this.banda(en.z, capa).addChild(sprite), this.matas.push({ en, sprite, fase: azar() * Math.PI * 2 })
        }
      })
    }
    banda(z, capa) {
      let n = Math.floor(z / FLORES.banda),
        b = this.bandas.get(n);
      if (b) return b;
      b = new PR_flor_Contenedor;
      return b.zIndex = -(n * FLORES.banda), capa.addChild(b), this.bandas.set(n, b), b
    }
    update(cam, dt, actores) {
      this.tiempo = (this.tiempo + dt) % 3600;
      let cerca = actores.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      for (let m of this.matas) {
        let p = _(m.en.x, m.en.z, cam),
          esc = v(m.en.z);
        m.sprite.position.set(p.sx, p.sy), m.sprite.scale.set(Math.sign(m.sprite.scale.x) * esc, esc);
        let inc = Math.sin(this.tiempo * FLORES.velocidad + m.fase + m.en.x * .02) * FLORES.inclina;
        for (let e of cerca) {
          let dx = m.en.x - e.x,
            d = Math.hypot(dx, m.en.z - e.z);
          d < FLORES.alcance && (inc += Math.sign(dx || 1) * FLORES.aparta * (1 - d / FLORES.alcance))
        }
        m.sprite.skew.x = -inc * Math.sign(m.sprite.scale.x)
      }
      // Petals only jump under who walks through the bed (who flies over it does not touch them)
      for (let e of cerca) window.__PR_CLIMA?.pisa?.(e) !== !1 && this.saltarPetalos(e, dt)
    }
    saltarPetalos(e, dt) {
      let antes = this.antes.get(e);
      this.antes.set(e, { x: e.x, z: e.z });
      let cantero = PR_flor_region(this.mapa, e.pos, PR_flor_cuerpo.bodyRadius + FLORES.roce);
      if (!antes || cantero?.tipo !== `cantero` || Math.hypot(e.x - antes.x, e.z - antes.z) / Math.max(dt, .001) < FLORES.velocidadMinima) return;
      let n = (this.petalos.get(e) ?? 0) + dt * FLORES.porSegundo,
        colores = PR_flor_colores.centro,
        pie = e.feetScreenPoint,
        s = e.depthScale,
        tex = T();
      for (; n >= 1;) {
        --n;
        let c = colores[Math.floor(Math.random() * colores.length)] ?? colores[0];
        this.fx.particles.burst(1, () => ({
          texture: tex.spark,
          x: pie.x + (Math.random() - .5) * 18 * s,
          y: pie.y - Math.random() * 6 * s,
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
          tint: Math.random() < .7 ? c?.petalo ?? 15764662 : c?.sombra ?? 12344970,
          depthScale: s
        }))
      }
      this.petalos.set(e, n)
    }
    destroy() {
      for (let b of this.bandas.values()) b.destroy({ children: !0 })
    }
  };

function indiceDeMata(parte, color, forma) {
  return PR_flor_matas.findIndex(r => r.parte === parte && r.color === PR_flor_colores[parte][color % PR_flor_colores[parte].length] && r.forma === forma % 3)
}

// Spots for the flowers inside a round bed, staggered rows with a little jitter
function lugaresDeFlores(cantero, paso, semilla) {
  let f = cantero.forma;
  if (f.forma !== `circulo`) return [];
  let azar = x(semilla),
    lista = [],
    fila = 0;
  for (let z = f.z - f.radio; z <= f.z + f.radio; z += paso * .8, fila++)
    for (let px = f.x - f.radio + fila % 2 * (paso / 2); px <= f.x + f.radio; px += paso) {
      let en = { x: px + (azar() - .5) * paso * .5, z: z + (azar() - .5) * paso * .4 };
      PR_flor_D(f, en) < -(PR_flor_base.borde + 1.5) && lista.push(en)
    }
  return lista
}

var PR_seg_Gs = new Map;

var PR_seg_Ls = [1456670, 2383916, 3836988, 6075472];

function PR_seg_Rs() {
  let e = PRI_emb_u_2(5, 3);
  for (let [t, n, r] of [
      [1, 0, .95],
      [2, 0, .8],
      [3, 0, .6],
      [0, 1, .3],
      [1, 1, .6],
      [2, 1, .55],
      [3, 1, .45],
      [4, 1, .05],
      [2, 2, .3],
      [3, 2, .25]
    ]) PRI_emb_d_2(e, t, n, PRI_emb_p_2(PR_seg_Ls, r, t, n, 0));
  return e
}

var PR_seg_zs = {
  blanca: {
    canon: 9082534,
    sombra: 13161182,
    luz: 16185596
  },
  parda: {
    canon: 4863526,
    sombra: 9071178,
    luz: 13149306
  }
};

function PR_seg_Bs(e) {
  let t = PR_seg_zs[e],
    n = PRI_emb_u_2(7, 3);
  for (let e = 0; e < 7; e++) PRI_emb_d_2(n, e, 1, e === 0 ? t.sombra : t.canon);
  for (let e = 1; e < 6; e++) PRI_emb_d_2(n, e, 0, e < 5 ? t.luz : t.sombra);
  for (let e = 2; e < 6; e++) PRI_emb_d_2(n, e, 2, t.sombra);
  return n
}

function PR_seg_Vs() {
  let e = PRI_emb_u_2(5, 5),
    t = {
      borde: 6196412,
      blanco: 16777215,
      centro: 14217471
    };
  return [`..b..`, `.bwb.`, `bwcwb`, `.bwb.`, `..b..`].forEach((n, r) => {
    [...n].forEach((n, i) => {
      n !== `.` && PRI_emb_d_2(e, i, r, n === `b` ? t.borde : n === `c` ? t.centro : t.blanco)
    })
  }), e
}

function PR_seg_Ks(e) {
  let t = PR_seg_Gs.get(e);
  if (t) return t;
  let n = PR_tex_Hi({
    hoja: PR_seg_Rs,
    "pluma-blanca": () => PR_seg_Bs(`blanca`),
    "pluma-parda": () => PR_seg_Bs(`parda`),
    copo: PR_seg_Vs
  } [e]());
  return PR_seg_Gs.set(e, n), n
}

var PR_seg_Us = {
  hoja: {
    v: 230,
    vida: 4.6
  },
  "pluma-blanca": {
    v: 160,
    vida: 6.2
  },
  "pluma-parda": {
    v: 160,
    vida: 6.2
  },
  copo: {
    v: 270,
    vida: 3.8
  },
  veta: {
    v: 430,
    vida: 2.4
  },
  levanta: {
    v: 110,
    vida: 1.1
  }
};

var PR_seg_Ws = 2;

var PR_seg_qs = class {
  area;
  cada;
  estilo;
  fx;
  pesoTotal;
  relojPropio = 0;
  cuentas = {
    vuela: 0,
    vetas: 0,
    levanta: 0
  };
  viento = PRI_cur_Vn;
  constructor(e, t, n, r) {
    this.area = e, this.cada = t, this.estilo = n, this.fx = r, this.pesoTotal = n.vuela.reduce((e, t) => e + t.peso, 0);
    for (let e of n.vuela) PR_seg_Ks(e.que)
  }
  get ahora() {
    return this.viento
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = tt(n ?? this.relojPropio, this.cada);
    if (this.viento = r, r.fase === `calma`) return;
    let i = r.fase === `aviso`,
      a = i ? .4 + .6 * r.progreso : Math.max(.35, r.fuerza),
      o = this.estilo;
    this.cuentas.vuela += t * (i ? o.porSegundo.aviso : o.porSegundo.rafaga) * a, this.cuentas.vetas += t * o.vetas.porSegundo * (i ? 1 / 3 : 1) * a, o.levanta && !i && (this.cuentas.levanta += t * o.levanta.porSegundo * r.fuerza);
    let s = () => Math.random() < .7 ? 0 : Math.random();
    for (; this.cuentas.vuela >= 1; this.cuentas.vuela--) this.soltar(this.elegir(), r.lado, e, s());
    for (; this.cuentas.vetas >= 1; this.cuentas.vetas--) this.soltarVeta(r.lado, e, s());
    for (; this.cuentas.levanta >= 1; this.cuentas.levanta--) this.levantar(r.lado, r.fuerza, e)
  }
  elegir() {
    let e = Math.random() * this.pesoTotal;
    for (let t of this.estilo.vuela)
      if (e -= t.peso, e < 0) return t.que;
    return this.estilo.vuela[0]?.que ?? `hoja`
  }
  nacer(e, t, n) {
    let r = Math.random() * this.area.depth,
      i = v(r);
    return {
      // Born past the visual margin of the canvas too (canvas-scale.js): it comes in from the real edge of the screen
      x: (e >= 0 ? -16 - currentVisualMargin().x : g.width + 16 + currentVisualMargin().x) + e * n * g.width,
      y: _(0, r, t).sy,
      s: i
    }
  }
  soltar(e, t, n, r) {
    let i = this.nacer(t, n, r),
      a = PR_seg_Us[e],
      o = e === `pluma-blanca` || e === `pluma-parda`,
      s = e === `copo`;
    this.fx.particles.spawn({
      texture: PR_seg_Ks(e),
      x: i.x,
      y: i.y - (4 + Math.random() * (s ? 60 : 36)) * i.s,
      vx: t * a.v * (.8 + Math.random() * .4) * i.s,
      vy: (s ? 12 + Math.random() * 18 : (Math.random() - .5) * (o ? 14 : 30)) * i.s,
      life: a.vida,
      scaleFrom: (s ? 1 : PR_seg_Ws) * i.s,
      scaleTo: (s ? 1 : PR_seg_Ws) * i.s,
      alphaFrom: 1,
      alphaTo: s ? .6 : 1,
      rotation: s ? 0 : Math.random() * Math.PI * 2,
      rotationSpeed: s ? 0 : (Math.random() - .5) * (o ? 3 : 12),
      depthScale: i.s
    })
  }
  soltarVeta(e, t, n) {
    let r = this.nacer(e, t, n),
      {
        color: i,
        alfa: a
      } = this.estilo.vetas;
    this.fx.particles.spawn({
      texture: T().streak,
      x: r.x,
      y: r.y - (6 + Math.random() * 44) * r.s,
      vx: e * PR_seg_Us.veta.v * (.85 + Math.random() * .3) * r.s,
      life: PR_seg_Us.veta.vida,
      scaleFrom: .24 * r.s,
      scaleTo: .3 * r.s,
      alphaFrom: a,
      alphaTo: 0,
      tint: i,
      stretch: 3,
      faceVelocity: !0,
      depthScale: r.s
    })
  }
  levantar(e, t, n) {
    let r = this.estilo.levanta;
    if (!r) return;
    let i = Math.random() * this.area.depth,
      a = (Math.random() * 2 - 1) * this.area.halfWidth,
      o = _(a, i, n),
      s = v(i);
    this.fx.particles.spawn({
      texture: T().puff,
      x: o.sx,
      y: o.sy,
      vx: e * PR_seg_Us.levanta.v * (.5 + t * .5) * s,
      vy: -(14 + Math.random() * 18) * s,
      drag: .6,
      life: PR_seg_Us.levanta.vida * (.7 + Math.random() * .6),
      scaleFrom: .08 * s,
      scaleTo: .24 * s,
      alphaFrom: r.alfa,
      alphaTo: 0,
      tint: r.color,
      depthScale: s
    })
  }
};

var PR_seg_Hs = {
  copas: {
    vuela: [{
      que: `hoja`,
      peso: 6
    }, {
      que: `pluma-blanca`,
      peso: 1
    }, {
      que: `pluma-parda`,
      peso: 1
    }],
    porSegundo: {
      aviso: 26,
      rafaga: 72
    },
    vetas: {
      color: 16054508,
      alfa: .55,
      porSegundo: 48
    }
  },
  nieve: {
    vuela: [{
      que: `copo`,
      peso: 1
    }],
    porSegundo: {
      aviso: 40,
      rafaga: 130
    },
    vetas: {
      color: 16777215,
      alfa: .6,
      porSegundo: 56
    },
    levanta: {
      color: 12903167,
      alfa: .75,
      porSegundo: 55
    }
  }
};

export default {
  id: "copas",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "copas",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 6,
    region: "hoenn",
    viento: true,
    rafagasCada: 10,
    obstaculos: [
      { tipo: "muro", forma: { forma: "circulo", x: -240, z: 110, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: -80, z: 110, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: 80, z: 110, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: 240, z: 110, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: -240, z: 370, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: -80, z: 370, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: 80, z: 370, radio: 22 } },
      { tipo: "muro", forma: { forma: "circulo", x: 240, z: 370, radio: 22 } },
      { tipo: "cantero", forma: { forma: "circulo", x: -240, z: 110, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: -80, z: 110, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: 80, z: 110, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: 240, z: 110, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: -240, z: 370, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: -80, z: 370, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: 80, z: 370, radio: 44 } },
      { tipo: "cantero", forma: { forma: "circulo", x: 240, z: 370, radio: 44 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#d4d2c8",
    carpeta: "copas",
    porCodigo: {
      piso: "copas",
      pintura: 15261896,
      muros: { copa0: "copa", copa1: "copa", copa2: "copa", copa3: "copa", copa4: "copa", copa5: "copa", copa6: "copa", copa7: "copa" }
    },
    zonas: "zonas",
    franjas: false,
    muros: [
      { sprite: "copa0", obstaculo: 0 },
      { sprite: "copa1", obstaculo: 1 },
      { sprite: "copa2", obstaculo: 2 },
      { sprite: "copa3", obstaculo: 3 },
      { sprite: "copa4", obstaculo: 4 },
      { sprite: "copa5", obstaculo: 5 },
      { sprite: "copa6", obstaculo: 6 },
      { sprite: "copa7", obstaculo: 7 }
    ],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 49318, sueltas: 0, alPie: 0 },
    rafaga: "copas"
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-elite-four",
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "copa", receta: e => bi(e, di, !1) }],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "copas", paleta: [5521452, 8020034, 9796182, 11572842], oscuro: 727568, pintar: KA }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesCopas,
};
