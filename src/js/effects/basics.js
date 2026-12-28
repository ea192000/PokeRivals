import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  Ta as r,
  Ui as i,
  Vi as a,
  Xi as o,
  ja as s,
  no as c,
  uo as l
} from "/js/rules/regions.js";
import {
  $ as u,
  Gt as d,
  It as f,
  S as p,
  Y as m,
  a as h,
  gt as ee,
  l as g,
  n as te,
  o as _,
  t as v,
  v as ne,
  f as quemarCono,
  E as coneNoEffect
} from "/js/game/curves.js";
import {
  _ as re,
  d as ie,
  f as ae,
  g as oe,
  p as se,
  t as y,
  u as ce
} from "/js/game/textures.js";
import {
  r as le
} from "/js/game/release.js";
import {
  E as b,
  G as de,
  H as fe,
  J as pe,
  K as me,
  N as he,
  U as ge,
  V as x,
  X as _e,
  Y as ve,
  Z as ye,
  b as be,
  j as S,
  q as xe
} from "/js/game/index.js";
import {
  l as Se,
  o as Ce,
  s as we
} from "/js/game/indicator-shapes.js";
import {
  A as Te,
  O as Ee,
  Pt as De,
  et as Oe,
  k as ke
} from "/js/rules/rules.js";
import {
  t as C
} from "/js/game/visual-random.js";
import {
  n as w
} from "/js/effects/flamethrower-shared.js";
import {
  c as T,
  i as Ae
} from "/js/effects/beam-shared.js";
import {
  t as E
} from "/js/rules/rule-visual.js";
import {
  a as je,
  i as Me,
  t as Ne
} from "/js/effects/shot-particles.js";
import {
  n as Pe
} from "/js/effects/play-rough-art.js";
import {
  t as Fe
} from "/js/effects/fire-spiral.js";
import {
  t as Ie
} from "/js/effects/power-whip-art.js";
import {
  ChainRibbon
} from "/js/effects/chain-ribbon.js";
import {
  a as Le,
  i as Re,
  l as ze,
  o as Be,
  r as Ve,
  s as He
} from "/js/effects/chop-mesh-shared.js";
import {
  n as Ue
} from "/js/effects/ki-chop.js";
import {
  t as We
} from "/js/rules/phase-rule.js";
import {
  t as Ge
} from "/js/effects/scary-face-shared.js";
import {
  t as Ke
} from "/js/rules/shot-rule.js";
import {
  t as qe
} from "/js/effects/rise-on-hit.js";
import {
  r as Cuerno,
  estiloCuernoNormal
} from "/js/effects/megahorn-art.js";
import {
  d as ejeEnPantalla
} from "/js/effects/charge-shared.js";
import {
  n as curvaCuerno
} from "/js/effects/axis-quad.js";
import {
  t as cuerpoVisible
} from "/js/effects/visible-body.js";
import {
  r as medidasCuerpo
} from "/js/effects/electric-kit.js";
import {
  c as coloresTipo
} from "/js/game/charge-aura.js";
import {
  a as PunoKi,
  rampaNormal,
  PalmaKi,
  rampaDeColor
} from "/js/effects/superpower-art.js";
import {
  s as ejesPuno
} from "/js/effects/superpower-shapes.js";
import {
  adelanteArco,
  ArcoPatada,
  patadasArco,
  tiemposArco
} from "/js/effects/kick-arc.js";
import {
  y as patadaJohto
} from "/js/effects/johto-fight.js";
import {
  Medialuna,
  medidasMedialuna,
  trazarMedialuna
} from "/js/effects/kick-crescent.js";
import {
  Azote
} from "/js/effects/lash-art.js";
import {
  dibujarPunta,
  estilosPunta
} from "/js/effects/spikes-shared.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  AuraEmbestida
} from "/js/effects/double-edge-shared.js";
import {
  t as planoDeArco
} from "/js/effects/planar-arc.js";
import {
  fanScale
} from "/js/effects/range.js";
// Cone of the stage moves: 100° (b.arco); Captivate narrower
var CAPTIVATE_ARC = 60 / 180 * Math.PI;
var D = {
    negro: 458754,
    sombra: 1704452,
    hondo: 9046546,
    rojo: 14688298,
    luz: 16743018,
    blanco: 16773352
  },
  O = {
    ojos: 15,
    largoOjo: .22,
    altoOjo: .06,
    ceno: .55,
    ceja: 5,
    cejaCeno: .2,
    brillos: 15,
    ancho: 28,
    baja: 10,
    puntas: 10,
    debajo: 14,
    abre: 7,
    colmillosArriba: 4,
    colmillosAbajo: 3,
    jirones: 6
  },
  Je = class {
    sombra;
    jirones = [];
    halos = [];
    ojos = [];
    nucleos = [];
    pupilas = [];
    cejas = [];
    boca = [];
    colmillos = [];
    brilloBoca = [];
    constructor(e, t) {
      let n = y(),
        r = e => (e.blendMode = `normal`, e);
      this.sombra = r(t(T(n.glow, D.negro)));
      for (let e = 0; e < O.jirones; e++) this.jirones.push(r(t(T(n.puff, e % 2 ? D.sombra : D.negro))));
      for (let e = 0; e < 2; e++) this.halos.push(t(T(n.glow, D.hondo))), this.ojos.push(r(t(T(n.glow, D.rojo)))), this.nucleos.push(t(T(n.glow, D.blanco))), this.pupilas.push(r(t(T(n.glow, D.negro)))), this.cejas.push(r(t(T(n.glow, D.negro))));
      for (let e = 0; e < O.brillos; e++) this.boca.push(r(t(T(n.glow, D.rojo)))), this.brilloBoca.push(t(T(n.glow, D.luz)));
      for (let e = 0; e < O.colmillosArriba + O.colmillosAbajo; e++) this.colmillos.push(r(t(T(n.streak, D.negro))));
      e.addChild(this.sombra, ...this.jirones, ...this.halos, ...this.boca, ...this.brilloBoca, ...this.colmillos, ...this.ojos, ...this.nucleos, ...this.pupilas, ...this.cejas)
    }
    dibujar(e, t, n, r, i, a) {
      let o = i > .01,
        s = [this.sombra, ...this.jirones, ...this.halos, ...this.ojos, ...this.nucleos, ...this.pupilas, ...this.cejas, ...this.boca, ...this.brilloBoca, ...this.colmillos];
      for (let e of s) e.visible = o;
      if (!o) return;
      let c = .6 + .4 * r;
      this.sombra.position.set(e, t + 4 * n), this.sombra.scale.set(.72 * n * c, .56 * n * c), this.sombra.alpha = .62 * i, this.jirones.forEach((r, o) => {
        let s = a * 1.6 + o / this.jirones.length * Math.PI * 2;
        r.position.set(e + Math.cos(s) * 30 * n * c, t + 4 * n + Math.sin(s) * 18 * n * c), r.rotation = s * 2, r.scale.set(.3 * n * c, .22 * n * c), r.alpha = .45 * i * (.7 + .3 * Math.sin(a * 5 + o))
      }), this.dibujarOjos(e, t, n, r, i, a), this.dibujarSonrisa(e, t, n, r, i, a)
    }
    dibujarOjos(e, t, n, r, i, a) {
      let o = 1 + .1 * Math.sin(a * 18),
        s = Math.max(.15, r);
      this.ojos.forEach((r, c) => {
        let l = c ? 1 : -1,
          u = e + l * O.ojos * n,
          d = l * O.ceno,
          f = this.halos[c];
        f.position.set(u, t), f.rotation = d, f.scale.set(O.largoOjo * 1.7 * n * o, O.altoOjo * 3.4 * n * s), f.alpha = .7 * i, r.position.set(u, t), r.rotation = d, r.scale.set(O.largoOjo * n * o, O.altoOjo * n * s), r.alpha = i;
        let p = this.nucleos[c];
        p.position.set(u + l * 1.5 * n, t + .5 * n), p.rotation = d, p.scale.set(O.largoOjo * .5 * n, O.altoOjo * .55 * n * s), p.alpha = i * (.8 + .2 * Math.sin(a * 30));
        let m = this.pupilas[c];
        m.position.set(u - l * 2.5 * n, t), m.rotation = 0, m.scale.set(.018 * n, O.altoOjo * 1.15 * n * s), m.alpha = i;
        let h = this.cejas[c];
        h.position.set(u - l * 1 * n, t - O.ceja * n), h.rotation = l * (O.ceno + O.cejaCeno), h.scale.set(O.largoOjo * 1.25 * n, .05 * n), h.alpha = .9 * i
      })
    }
    curva(e, t, n, r) {
      return {
        y: e + O.debajo * t + (O.baja * (1 - n * n) - O.puntas * n * n * n * n) * t,
        pendiente: (-2 * O.baja * n - 4 * O.puntas * n * n * n) * t / Math.max(1, r)
      }
    }
    dibujarSonrisa(e, t, n, r, i, a) {
      let o = O.ancho * n * (.4 + .6 * r),
        s = Math.max(.2, r),
        c = this.boca.length;
      this.boca.forEach((r, l) => {
        let u = l / (c - 1) * 2 - 1,
          d = this.curva(t, n, u, o),
          f = 1 - .75 * Math.abs(u);
        r.position.set(e + u * o, d.y), r.rotation = Math.atan(d.pendiente), r.scale.set(.11 * n, O.abre * f * s * n / 40), r.alpha = i * (.92 + .08 * Math.sin(a * 22 + l));
        let p = this.brilloBoca[l];
        p.visible = i > .01, p.position.set(r.x, r.y), p.rotation = r.rotation, p.scale.set(.07 * n, O.abre * .4 * f * s * n / 40), p.alpha = i * .85
      }), this.colmillos.forEach((r, a) => {
        let c = a < O.colmillosArriba,
          l = c ? O.colmillosArriba : O.colmillosAbajo,
          u = ((c ? a : a - O.colmillosArriba) + .5) / l * 1.4 - .7,
          d = this.curva(t, n, u, o),
          f = O.abre * (1 - .75 * Math.abs(u)) * s * n / 2,
          p = f * 1.5,
          m = d.y + (c ? -f : f);
        r.position.set(e + u * o, m), r.rotation = Math.PI / 2 + Math.atan(d.pendiente), r.scale.set(p * 2 / 96, 4.2 * n / 27), r.alpha = i
      })
    }
  },
  Ye = 3,
  Xe = 11,
  Ze = .07,
  Qe = b.expansion * 1.6,
  $e = .3,
  et = .32,
  tt = 40,
  nt = {
    growl: {
      onda: 16773577,
      centro: 16766067
    },
    "tail-whip": {
      onda: 16757724,
      centro: 16743104
    },
    leer: {
      onda: 14692410,
      centro: 16722474,
      normal: !0
    },
    screech: {
      onda: 14271231,
      centro: 11697663,
      temblor: .08
    },
    // Charm all pink (opaque); Captivate keeps the pale (white-looking) glow Charm had, narrower
    charm: {
      onda: 16736174,
      centro: 16727450,
      normal: !0,
      motas: {
        textura: Pe,
        n: 7,
        color: 16727450,
        tam: .16,
        normal: !0
      }
    },
    captivate: {
      onda: 16761572,
      centro: 16743104,
      arco: CAPTIVATE_ARC,
      motas: {
        textura: Pe,
        n: 7,
        color: 16751314,
        tam: .16
      }
    },
    // Scorching Sands: hot sand cone shot forward (straight), not raining down like Sand Attack
    "scorching-sands": {
      onda: 16742954,
      centro: 16765562,
      motas: {
        textura: () => y().puff,
        n: 26,
        color: 16750411,
        tam: .07,
        recto: !0
      }
    },
    "sand-attack": {
      onda: 14203e3,
      centro: 13212245,
      normal: !0,
      motas: {
        textura: () => y().puff,
        n: 22,
        color: 13149286,
        tam: .07,
        normal: !0,
        caen: !0
      }
    }
  },
  rt = (e, t) => ({
    a: e * .618 % 1 - .5,
    adelanto: .75 + .35 * (e * .37 % 1),
    giro: (e % 2 ? 1 : -1) * (.6 + e / t)
  }),
  it = class extends E {
    colores;
    pulso;
    brillos = [];
    motas = [];
    cara;
    salioEn = -1;
    terminado = !1;
    constructor(e, t) {
      super(e, t), this.colores = nt[t.move.id] ?? nt.growl;
      let n = y();
      this.pulso = this.pieza(T(n.glow, this.colores.centro));
      for (let e = 0; e < 33; e++) this.brillos.push(this.pieza(T(n.glow, this.colores.onda)));
      if (this.colores.normal)
        for (let e of this.brillos) e.blendMode = `normal`;
      let r = this.colores.motas;
      for (let e = 0; r && e < r.n; e++) {
        let e = this.pieza(T(r.textura(), r.color));
        r.normal && (e.blendMode = `normal`), this.motas.push(e)
      }
      e.fx.world.addChild(this.pulso, ...this.brillos, ...this.motas), this.cara = t.move.id === `leer` ? new Je(e.fx.world, e => this.pieza(e)) : null
    }
    alFase(e) {
      e.nombre === `onda` ? (this.salioEn = this.time, this.ctx.fx.shake(this.colores.temblor ? 2 : 1.2, this.colores.temblor ? .2 : .12)) : e.nombre === `ahogo` && (this.terminado = !0)
    }
    dibujar() {
      if (this.terminado || this.caster.isRetired) return !0;
      let {
        boca: e,
        altura: t
      } = w(this.caster, this.regla.dir, this.ctx.fx.camX), n = s(e.x, e.z, this.ctx.fx.camX), r = this.salioEn < 0 ? Math.min(1, this.time / b.carga) : Math.max(0, 1 - (this.time - this.salioEn) / .2);
      this.pulso.visible = r > .01, this.pulso.position.set(n.sx, n.sy - t * n.scale), this.pulso.scale.set((.2 + .25 * r) * n.scale * (1 + .15 * Math.sin(this.time * 40))), this.pulso.alpha = .7 * r;
      let i = this.dibujarCara(n.sx, n.sy - t * n.scale, n.scale);
      if (this.salioEn < 0) return !1;
      let a = this.dibujarOndas(t),
        o = this.dibujarMotas(t);
      return !a && !o && !i && this.regla.fase === `fin`
    }
    dibujarCara(e, t, n) {
      let r = this.cara;
      if (!r) return !1;
      let i = this.regla.dir,
        a = i.x,
        o = i.z * .5,
        s = t - tt * n;
      if (this.salioEn < 0) {
        let t = Math.min(1, this.time / b.carga);
        return r.dibujar(e + a * 16 * n, s + o * 16 * n, n, t * t * (3 - 2 * t), Math.min(1, t * 2), this.time), !0
      }
      let c = this.time - this.salioEn,
        l = Math.max(0, Math.min(1, (c - $e) / et)),
        u = (16 + 30 * l) * n;
      return r.dibujar(e + a * u, s + o * u, n * (1 + .25 * l), 1, 1 - l, this.time), l < 1
    }
    dibujarOndas(e) {
      let t = this.regla,
        n = Math.atan2(t.dir.z, t.dir.x),
        r = !1;
      for (let i = 0; i < Ye; i++) {
        let a = (this.time - this.salioEn - i * Ze) / Qe,
          o = a > 0 && a < 1;
        r ||= a < 1;
        for (let r = 0; r < Xe; r++) {
          let c = this.brillos[i * Xe + r];
          if (!c || (c.visible = o, !o)) continue;
          let l = n + (r / 10 - .5) * (this.colores.arco ?? b.arco),
            u = t.radio * (.15 + .85 * a) * (1 + (this.colores.temblor ?? 0) * Math.sin(this.time * 70 + r * 1.9)),
            d = s(t.origen.x + Math.cos(l) * u, t.origen.z + Math.sin(l) * u, this.ctx.fx.camX);
          // Scorching Sands (`recto`): keep the wave near mouth height so sand shoots forward, not raining down
          c.position.set(d.sx, d.sy - e * d.scale * (this.colores.motas?.recto ? 1 - .12 * a : 1 - .5 * a)), c.scale.set((.16 + .1 * Math.sin(this.time * 30 + r)) * d.scale * (1 - .4 * a), .1 * d.scale), c.rotation = Math.atan2(Math.cos(l), -Math.sin(l)), c.alpha = (1 - a) * (i === 0 ? .9 : .55)
        }
      }
      return r
    }
    dibujarMotas(e) {
      let t = this.colores.motas;
      if (!t) return !1;
      let n = this.regla,
        r = Math.atan2(n.dir.z, n.dir.x),
        i = Qe * 1.5,
        a = (this.time - this.salioEn) / i;
      return this.motas.forEach((i, o) => {
        let c = rt(o, t.n),
          l = a < 1;
        if (i.visible = l, !l) return;
        let u = r + c.a * (this.colores.arco ?? b.arco),
          d = n.radio * (.1 + c.adelanto * Math.min(1, a * 1.4)),
          f = s(n.origen.x + Math.cos(u) * d, n.origen.z + Math.sin(u) * d, this.ctx.fx.camX),
          // caen: arcs down to the floor; recto: stays near mouth height and shoots forward; else drifts up a bit
          p = t.caen ? e * (1 - a) - 14 * a * a : t.recto ? e * (1 - .12 * a) : e * (1 - .4 * a) + 22 * a;
        i.position.set(f.sx, f.sy - p * f.scale), i.scale.set(t.tam * f.scale * (t.caen || t.recto ? 1 : 1 + .25 * Math.sin(this.time * 12 + o))), i.rotation = t.caen || t.recto ? 0 : c.giro * .4 * Math.sin(this.time * 6 + o), i.alpha = Math.min(1, (1 - a) * 2) * (t.caen ? .85 : .9)
      }), a < 1
    }
  };

function k(e, t, n, r, i) {
  let a = y();
  for (let o = 0; o < i.n; o++) {
    let s = i.ang + C(-i.abre, i.abre),
      c = C(i.vel[0], i.vel[1]) * r;
    e.particles.spawn({
      texture: a[i.tex ?? `spark`],
      x: t,
      y: n,
      vx: Math.cos(s) * c,
      vy: Math.sin(s) * c,
      gravity: (i.gravedad ?? 0) * r,
      drag: 3,
      life: i.vida * C(.7, 1.2),
      scaleFrom: i.tam * r * C(.7, 1.2),
      scaleTo: .02 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: i.tinte[o % i.tinte.length] ?? 16777215,
      blend: i.tex === `drop` ? `normal` : `add`,
      faceVelocity: i.tex === `streak` || i.tex === `drop`,
      stretch: i.estira ?? 1,
      depthScale: r
    })
  }
}

function A(e, t, n, r, i, a, o = .22) {
  e.particles.spawn({
    texture: y().ring,
    x: t,
    y: n,
    life: o,
    scaleFrom: .12 * r,
    scaleTo: a * r,
    alphaFrom: .9,
    alphaTo: 0,
    tint: i,
    blend: `add`,
    depthScale: r
  })
}

function j(e, t, n, r, i, a, o) {
  let s = y();
  for (let c = 0; c < a; c++) e.smoke.spawn({
    texture: s.puff,
    x: t + C(-6, 6) * r,
    y: n + C(-4, 4) * r,
    vx: C(-20, 20) * r,
    vy: C(-30, -8) * r,
    drag: 1.5,
    life: C(.4, .7),
    scaleFrom: .12 * r,
    scaleTo: .42 * r,
    alphaFrom: o,
    alphaTo: 0,
    tint: i,
    rotation: C(0, 6.28),
    rotationSpeed: C(-1, 1),
    depthScale: r
  })
}
var at = {
    halo: 4037631,
    nucleo: 14218239,
    destello: 16777215,
    tamano: .2,
    ondula: 1.2,
    tinte: 8177919,
    estelaPorSegundo: 70,
    estela(e, t, n, r, i) {
      k(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .5,
        vel: [20, 70],
        vida: .4,
        tam: .12,
        tinte: [16777215],
        tex: `drop`,
        gravedad: 520,
        estira: 1.6
      }), k(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .15,
        vel: [90, 160],
        vida: .16,
        tam: .2,
        tinte: [9425919, 16777215],
        tex: `streak`,
        estira: 2.4
      })
    },
    golpe(e, t, n, r, i) {
      k(e, t, n, r, {
        n: 16,
        ang: i + Math.PI,
        abre: 1.6,
        vel: [80, 240],
        vida: .55,
        tam: .18,
        tinte: [16777215],
        tex: `drop`,
        gravedad: 640,
        estira: 2
      }), A(e, t, n, r, 9425919, .75), j(e, t, n, r, 13626111, 4, .35)
    },
    disipa(e, t, n, r, i) {
      k(e, t, n, r, {
        n: 9,
        ang: i,
        abre: .9,
        vel: [30, 110],
        vida: .5,
        tam: .14,
        tinte: [16777215],
        tex: `drop`,
        gravedad: 600,
        estira: 1.6
      })
    }
  },
  ot = {
    halo: 16738842,
    nucleo: 16773296,
    destello: 16765803,
    tamano: .18,
    ondula: 2.4,
    tinte: 16747069,
    estelaPorSegundo: 60,
    estela(e, t, n, r, i) {
      k(e, t, n, r, {
        n: 1,
        ang: -Math.PI / 2 + C(-.6, .6),
        abre: .3,
        vel: [30, 90],
        vida: .45,
        tam: .14,
        tinte: [16760909, 16742938, 16773296],
        gravedad: -60
      }), C(0, 1) < .35 && j(e, t - Math.cos(i) * 6 * r, n - Math.sin(i) * 6 * r, r, 4866112, 1, .3)
    },
    golpe(e, t, n, r, i) {
      k(e, t, n, r, {
        n: 18,
        ang: i,
        abre: Math.PI,
        vel: [90, 260],
        vida: .45,
        tam: .18,
        tinte: [16773296, 16757575, 16738842],
        gravedad: -80
      }), k(e, t, n, r, {
        n: 5,
        ang: i,
        abre: Math.PI,
        vel: [20, 60],
        vida: .3,
        tam: .55,
        tinte: [16742938, 16757575],
        tex: `glow`
      }), j(e, t, n, r, 3814452, 5, .4)
    },
    disipa(e, t, n, r) {
      k(e, t, n, r, {
        n: 8,
        ang: -Math.PI / 2,
        abre: 1.2,
        vel: [20, 70],
        vida: .4,
        tam: .12,
        tinte: [16760909, 16742938],
        gravedad: -50
      }), j(e, t, n, r, 3814452, 2, .3)
    }
  },
  st = {
    halo: 10476799,
    nucleo: 4037631,
    destello: 16777215,
    tamano: .3,
    aro: !0,
    ondula: 4,
    tinte: 10476799,
    estelaPorSegundo: 14,
    estela(e, t, n, r) {
      let i = y();
      e.particles.spawn({
        texture: i.ring,
        x: t + C(-6, 6) * r,
        y: n + C(-4, 4) * r,
        vx: C(-10, 10) * r,
        vy: C(-30, -12) * r,
        drag: 1,
        life: C(.5, .8),
        scaleFrom: .07 * r,
        scaleTo: .1 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 12577023,
        blend: `add`,
        depthScale: r
      })
    },
    golpe(e, t, n, r, i) {
      A(e, t, n, r, 14218239, .9, .18), k(e, t, n, r, {
        n: 10,
        ang: i + Math.PI,
        abre: Math.PI,
        vel: [60, 180],
        vida: .45,
        tam: .12,
        tinte: [16777215],
        tex: `drop`,
        gravedad: 560,
        estira: 1.6
      })
    },
    disipa(e, t, n, r, i) {
      A(e, t, n, r, 14218239, .6, .16), k(e, t, n, r, {
        n: 6,
        ang: i,
        abre: Math.PI,
        vel: [40, 120],
        vida: .4,
        tam: .1,
        tinte: [16777215],
        tex: `drop`,
        gravedad: 560,
        estira: 1.4
      })
    }
  },
  ct = {
    halo: 9055202,
    nucleo: 14262527,
    destello: 16747752,
    tamano: .2,
    ondula: 2,
    tinte: 13073919,
    estelaPorSegundo: 34,
    estela(e, t, n, r) {
      e.particles.spawn({
        texture: y().ring,
        x: t,
        y: n,
        life: C(.32, .45),
        scaleFrom: .08 * r,
        scaleTo: .5 * r,
        alphaFrom: .75,
        alphaTo: 0,
        tint: C(0, 1) < .5 ? 9055202 : 12602848,
        blend: `normal`,
        depthScale: r
      })
    },
    golpe(e, t, n, r) {
      A(e, t, n, r, 16751856, .7, .2), A(e, t, n, r, 13073919, 1, .32), A(e, t, n, r, 9395199, 1.3, .44), k(e, t, n, r, {
        n: 10,
        ang: 0,
        abre: Math.PI,
        vel: [60, 180],
        vida: .4,
        tam: .16,
        tinte: [16770815, 13794303, 16747752]
      })
    },
    disipa(e, t, n, r) {
      A(e, t, n, r, 13073919, .7, .3), k(e, t, n, r, {
        n: 5,
        ang: 0,
        abre: Math.PI,
        vel: [20, 60],
        vida: .35,
        tam: .14,
        tinte: [16766719, 13073919],
        tex: `glow`
      })
    }
  };

function lt(e, t, n, r, i) {
  let a = y(),
    o = [5913116, 8016944, 10121284];
  for (let s = 0; s < i.n; s++) {
    let c = i.ang + C(-i.abre, i.abre),
      l = C(i.vel[0], i.vel[1]) * r;
    e.particles.spawn({
      texture: a.drop,
      x: t,
      y: n,
      vx: Math.cos(c) * l,
      vy: Math.sin(c) * l - 40 * r,
      gravity: 640 * r,
      drag: 1.5,
      life: i.vida * C(.7, 1.2),
      scaleFrom: i.tam * r * C(.7, 1.3),
      scaleTo: i.tam * .6 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: o[s % o.length] ?? 5913116,
      blend: `normal`,
      faceVelocity: !0,
      stretch: 1.4,
      depthScale: r
    })
  }
}
var ut = {
    halo: 8016944,
    nucleo: 5913116,
    destello: 14268810,
    tamano: .2,
    normal: !0,
    ondula: 1.4,
    tinte: 9069112,
    estelaPorSegundo: 40,
    estela(e, t, n, r, i) {
      lt(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .6,
        vel: [20, 70],
        vida: .45,
        tam: .12
      }), C(0, 1) < .3 && j(e, t, n, r, 12098162, 1, .3)
    },
    golpe(e, t, n, r, i) {
      lt(e, t, n, r, {
        n: 18,
        ang: i + Math.PI,
        abre: 1.7,
        vel: [80, 240],
        vida: .6,
        tam: .18
      }), lt(e, t, n, r, {
        n: 6,
        ang: i,
        abre: .7,
        vel: [60, 160],
        vida: .5,
        tam: .14
      }), j(e, t, n, r, 11045474, 6, .5), e.particles.spawn({
        texture: y().ring,
        x: t,
        y: n,
        life: .26,
        scaleFrom: .12 * r,
        scaleTo: .8 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 7031338,
        blend: `normal`,
        depthScale: r
      })
    },
    disipa(e, t, n, r, i) {
      lt(e, t, n, r, {
        n: 8,
        ang: i,
        abre: .9,
        vel: [30, 100],
        vida: .5,
        tam: .13
      })
    }
  },
  M = {
    borde: 8382719,
    cian: 3127024,
    claro: 14219519,
    hondo: 3117032,
    espuma: 16777215
  };

function dt(e, t, n, r, i, a) {
  let o = y();
  e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: a.vida,
    scaleFrom: a.tam * r,
    scaleTo: a.tam * a.crece * r,
    alphaFrom: a.alfa,
    alphaTo: 0,
    tint: M.cian,
    blend: `normal`,
    rotation: i,
    stretch: .36,
    depthScale: r
  }), e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: a.vida * .7,
    scaleFrom: a.tam * .86 * r,
    scaleTo: a.tam * .86 * a.crece * r,
    alphaFrom: a.alfa * .6,
    alphaTo: 0,
    tint: M.claro,
    blend: `add`,
    rotation: i,
    stretch: .3,
    depthScale: r
  }), e.particles.spawn({
    texture: o.glow,
    x: t,
    y: n,
    life: a.vida * .8,
    scaleFrom: a.tam * .8 * r,
    scaleTo: a.tam * .8 * a.crece * r,
    alphaFrom: a.alfa * .3,
    alphaTo: 0,
    tint: M.hondo,
    blend: `add`,
    rotation: i,
    stretch: .3,
    depthScale: r
  })
}

function ft(e, t, n, r, i, a) {
  let o = y();
  e.particles.spawn({
    texture: o.glow,
    x: t,
    y: n,
    vx: Math.cos(i) * 40 * r,
    vy: Math.sin(i) * 40 * r,
    drag: 3,
    life: .24,
    scaleFrom: .26 * r,
    scaleTo: .18 * r,
    alphaFrom: .5 * a,
    alphaTo: 0,
    tint: M.cian,
    blend: `normal`,
    rotation: i,
    stretch: 2.8,
    depthScale: r
  }), e.particles.spawn({
    texture: o.glow,
    x: t,
    y: n,
    life: .16,
    scaleFrom: .14 * r,
    scaleTo: .08 * r,
    alphaFrom: .5 * a,
    alphaTo: 0,
    tint: M.claro,
    blend: `add`,
    rotation: i,
    stretch: 3.4,
    depthScale: r
  })
}
var pt = {
    "water-gun": at,
    ember: ot,
    bubble: st,
    confusion: ct,
    "mud-slap": ut,
    "water-pulse": {
      halo: M.borde,
      nucleo: M.hondo,
      destello: M.claro,
      tamano: .14,
      aro: !0,
      sinCabeza: !0,
      ondula: .6,
      tinte: 8177919,
      estelaPorSegundo: 32,
      estela(e, t, n, r, i) {
        ft(e, t, n, r, i, 1), dt(e, t, n, r, i, {
          tam: .34,
          vida: .26,
          alfa: .95,
          crece: 1.45
        }), e.particles.spawn({
          texture: y().disc,
          x: t - Math.cos(i) * C(4, 12) * r,
          y: n + C(-8, 8) * r,
          vx: -Math.cos(i) * C(20, 60) * r,
          vy: C(-30, 10) * r,
          drag: 2,
          life: C(.2, .35),
          scaleFrom: C(.02, .035) * r,
          scaleTo: .008 * r,
          alphaFrom: .8,
          alphaTo: 0,
          tint: M.espuma,
          blend: `add`,
          depthScale: r
        })
      },
      golpe(e, t, n, r, i) {
        let a = y();
        for (let a = 0; a < 4; a++) dt(e, t - Math.cos(i) * a * 6 * r, n - Math.sin(i) * a * 6 * r, r, i, {
          tam: .4 + a * .12,
          vida: .3 + a * .06,
          alfa: .95 - a * .15,
          crece: 2.4
        });
        for (let i = 0; i < 8; i++) {
          let o = C(0, Math.PI * 2),
            s = C(40, 120) * r;
          e.particles.spawn({
            texture: a.glow,
            x: t,
            y: n,
            vx: Math.cos(o) * s,
            vy: Math.sin(o) * s * .6,
            drag: 3,
            life: C(.3, .45),
            scaleFrom: .2 * r,
            scaleTo: .42 * r,
            alphaFrom: .45,
            alphaTo: 0,
            tint: i % 2 ? M.cian : M.hondo,
            blend: `normal`,
            depthScale: r
          })
        }
        j(e, t, n, r, 13626111, 3, .3)
      },
      disipa(e, t, n, r, i) {
        dt(e, t, n, r, i, {
          tam: .4,
          vida: .3,
          alfa: .7,
          crece: 2
        }), ft(e, t, n, r, i, .6)
      }
    },
    "fire-spin": {
      halo: 16734740,
      nucleo: 16773296,
      destello: 16765803,
      tamano: .22,
      ondula: 2,
      tinte: 16747069,
      estelaPorSegundo: 80,
      estela(e, t, n, r) {
        let i = C(0, Math.PI * 2),
          a = C(5, 12) * r;
        e.particles.spawn({
          texture: y().streak,
          x: t + Math.cos(i) * a,
          y: n + Math.sin(i) * a * .6,
          vx: -Math.sin(i) * 220 * r,
          vy: Math.cos(i) * 130 * r - 40 * r,
          drag: 5,
          life: .2,
          scaleFrom: .22 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: C(0, 1) < .5 ? 16757575 : 16738842,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        }), C(0, 1) < .3 && k(e, t, n, r, {
          n: 1,
          ang: -Math.PI / 2,
          abre: .6,
          vel: [30, 80],
          vida: .45,
          tam: .12,
          tinte: [16760909, 16773296],
          gravedad: -60
        })
      },
      golpe(e, t, n, r, i) {
        k(e, t, n, r, {
          n: 16,
          ang: i,
          abre: Math.PI,
          vel: [80, 220],
          vida: .4,
          tam: .18,
          tinte: [16773296, 16757575, 16738842],
          gravedad: -90
        }), k(e, t, n, r, {
          n: 4,
          ang: i,
          abre: Math.PI,
          vel: [10, 40],
          vida: .3,
          tam: .6,
          tinte: [16742938, 16757575],
          tex: `glow`
        }), j(e, t, n, r, 3814452, 3, .35)
      },
      disipa(e, t, n, r) {
        k(e, t, n, r, {
          n: 8,
          ang: -Math.PI / 2,
          abre: 1.2,
          vel: [20, 70],
          vida: .4,
          tam: .12,
          tinte: [16760909, 16742938],
          gravedad: -50
        }), j(e, t, n, r, 3814452, 2, .3)
      }
    }
  },
  mt = .3,
  ht = class extends E {
    estilo;
    halo;
    nucleo;
    destello;
    altura = 16;
    acc = 0;
    finEn = null;
    ahogado = !1;
    inicioDelRemolino = null;
    constructor(e, t) {
      super(e, t), this.estilo = pt[t.move.id] ?? pt[`water-gun`];
      let n = y();
      if (this.halo = this.pieza(T(this.estilo.aro ? n.ring : n.glow, this.estilo.halo)), this.nucleo = this.pieza(T(this.estilo.aro ? n.glow : n.disc, this.estilo.nucleo)), this.destello = this.pieza(T(n.spark, this.estilo.destello)), this.estilo.normal)
        for (let e of [this.halo, this.nucleo]) e.blendMode = `normal`;
      e.fx.world.addChild(this.halo, this.nucleo, this.destello)
    }
    alFase(e) {
      if (e.nombre === `vuela`) this.altura = w(this.caster, this.regla.dir, this.ctx.fx.camX).altura * .85;
      else if (e.nombre === `golpe` || e.nombre === `disipa`) {
        let t = this.enPantalla(e.en ?? this.regla.info.pos),
          n = this.angulo();
        e.nombre === `golpe` ? (this.estilo.golpe(this.ctx.fx, t.x, t.y, t.s, n), e.a && (e.dano ?? 0) > 0 && e.a.flashTint(this.estilo.tinte, .18), this.ctx.fx.shake(1.6, .08)) : this.estilo.disipa(this.ctx.fx, t.x, t.y, t.s, n), this.cerrar()
      } else e.nombre === `ahogo` && (this.ahogado = !0, this.esconder())
    }
    dibujar(e) {
      if (this.ahogado) return !0;
      let t = this.regla.fase === `atrapa` ? this.regla.atrapado : null;
      return t ? (this.remolino(e, t), this.finEn = this.time, !1) : (this.finEn === null && (this.regla.fase === `charge` ? this.dibujarCarga() : this.regla.fase === `fly` && this.regla.t > 0 && this.dibujarVuelo(e)), this.finEn !== null && this.time - this.finEn >= mt)
    }
    enPantalla(e) {
      let t = s(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - this.altura * t.scale,
        s: t.scale
      }
    }
    angulo() {
      let e = this.regla.origen,
        t = this.regla.dir,
        n = s(e.x, e.z, this.ctx.fx.camX),
        r = s(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
    dibujarCarga() {
      let {
        boca: e,
        altura: t
      } = w(this.caster, this.regla.dir, this.ctx.fx.camX);
      this.altura = t;
      let n = this.enPantalla(e),
        r = g(this.time, 0, this.regla.perfil.carga);
      this.pintar(n.x, n.y, n.s, .4 + .6 * h(r, 2), .5 + .5 * r)
    }
    dibujarVuelo(e) {
      let t = this.enPantalla(this.regla.info.pos),
        n = this.angulo(),
        r = Math.sin(this.time * 18) * this.estilo.ondula * t.s,
        i = t.x - Math.sin(n) * r,
        a = t.y + Math.cos(n) * r;
      for (this.pintar(i, a, t.s, 1, 1), this.acc += e * this.estilo.estelaPorSegundo; this.acc >= 1;) --this.acc, this.estilo.estela(this.ctx.fx, i, a, t.s, n)
    }
    remolino(e, t) {
      let n = t.depthScale || 1,
        r = t.feetScreenPoint,
        i = Math.max(Ae(t) * n, (r.y - t.barScreenAnchor.y) * .8);
      this.inicioDelRemolino ??= this.time;
      let a = this.regla.segundosAtrapado - (this.time - this.inicioDelRemolino),
        o = Math.max(.2, Math.min(1, a / .5));
      this.acc += e * 280;
      let s = Math.floor(this.acc);
      this.acc -= s, Fe(this.ctx.fx, r, i * 1.15, Math.max(20 * n, i * .6), n, {
        t: this.time,
        k: o,
        n: s,
        tam: 1.2
      })
    }
    pintar(e, t, n, r, i) {
      if (this.estilo.sinCabeza) return;
      let a = this.estilo.tamano * n * r,
        o = .85 + .15 * Math.sin(this.time * 60);
      this.halo.visible = !0, this.halo.position.set(e, t), this.halo.scale.set(a * (this.estilo.aro ? 1.1 : 2.4)), this.halo.alpha = (this.estilo.aro ? .85 : .55) * i, this.nucleo.visible = !0, this.nucleo.position.set(e, t), this.nucleo.scale.set(a * (this.estilo.aro ? 1 : .9) * o), this.nucleo.alpha = (this.estilo.aro ? .25 : 1) * i, this.destello.visible = !0, this.destello.position.set(this.estilo.aro ? e - a * 18 : e, this.estilo.aro ? t - a * 18 : t), this.destello.rotation = this.time * 8, this.destello.scale.set(a * (this.estilo.aro ? .5 : 1.1)), this.destello.alpha = i * (this.estilo.aro ? .9 : .8 * o)
    }
    cerrar() {
      this.finEn = this.time, this.esconder()
    }
    esconder() {
      this.halo.visible = !1, this.nucleo.visible = !1, this.destello.visible = !1
    }
  },
  N = {
    nucleo: 16777215,
    caliente: 16773312,
    cuerpo: 16752704,
    borde: 16738842,
    polvo: 14271392
  },
  P = {
    nucleo: 16774364,
    caliente: 16767120,
    ambar: 16756034,
    naranja: 16739358,
    rojo: 13119514
  },
  F = {
    humo: 2758720,
    humoClaro: 5913226,
    ojo: 16763135,
    brillo: 13073919
  },
  I = {
    negro: 526347,
    oscuro: 1447452,
    gris: 3816516,
    frio: 11844812
  },
  L = {
    filo: 15267071,
    plata: 11060444,
    azul: 6986952,
    chispa: 16773808,
    chispaCaliente: 16758861
  };

function R(e, t, n, r, i) {
  let a = y();
  for (let o = 0; o < i.n; o++) {
    let s = i.ang + C(-i.abre, i.abre),
      c = C(i.vel[0], i.vel[1]) * r;
    e.particles.spawn({
      texture: a.streak,
      x: t,
      y: n,
      vx: Math.cos(s) * c,
      vy: Math.sin(s) * c,
      drag: 6,
      life: i.vida * C(.8, 1.2),
      scaleFrom: i.tam * r,
      scaleTo: .04 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: i.tintes[o % i.tintes.length] ?? 16777215,
      blend: `add`,
      faceVelocity: !0,
      stretch: i.estira ?? 2.6,
      depthScale: r
    })
  }
}

function z(e, t, n, r, i) {
  let a = y();
  for (let o = 0; o < i.n; o++) {
    let s = C(0, Math.PI * 2),
      c = C(.3, 1) * i.vel * r;
    e.smoke.spawn({
      texture: a.puff,
      x: t + Math.cos(s) * i.abre * r,
      y: n + Math.sin(s) * i.abre * .6 * r,
      vx: Math.cos(s) * c,
      vy: Math.sin(s) * c * .6 - (i.sube ?? 0) * r,
      drag: 2.4,
      life: i.vida * C(.8, 1.2),
      scaleFrom: i.desde * r,
      scaleTo: i.hasta * r,
      alphaFrom: i.alfa,
      alphaTo: 0,
      tint: i.tintes[o % i.tintes.length] ?? 0,
      rotation: C(0, 6.28),
      rotationSpeed: C(-1.4, 1.4),
      depthScale: r
    })
  }
}

function B(e, t, n, r, i, a, o, s = .9) {
  e.particles.spawn({
    texture: y().glow,
    x: t,
    y: n,
    life: o,
    scaleFrom: a * r,
    scaleTo: a * .25 * r,
    alphaFrom: s,
    alphaTo: 0,
    tint: i,
    blend: `add`,
    depthScale: r
  })
}

function V(e, t, n, r, i, a, o, s = `add`) {
  e.particles.spawn({
    texture: y().ring,
    x: t,
    y: n,
    life: o,
    scaleFrom: .15 * r,
    scaleTo: a * r,
    alphaFrom: .9,
    alphaTo: 0,
    tint: i,
    blend: s,
    depthScale: r
  })
}
var gt = {
  "karate-chop": {
    punta: P.caliente,
    estelaPorSegundo: 60,
    tinte: P.naranja,
    estela(e, t, n, r, i) {
      R(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .3,
        vel: [120, 220],
        vida: .14,
        tam: .26,
        tintes: [P.naranja, P.rojo]
      })
    },
    golpe(e, t, n, r, i) {
      let a = (Math.cos(i) >= 0 ? 1 : -1) * Math.PI * .36 + Math.PI / 2,
        o = 60 * r;
      for (let i = 0; i < 11; i++) {
        let s = i / 10 - .5,
          c = t - Math.cos(a) * o * s,
          l = n - Math.sin(a) * o * s;
        e.particles.spawn({
          texture: y().streak,
          x: c,
          y: l,
          vx: Math.cos(a) * 520 * r,
          vy: Math.sin(a) * 520 * r,
          drag: 10,
          life: .18,
          scaleFrom: (.55 - Math.abs(s) * .5) * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 == 1 ? P.nucleo : i % 3 ? P.naranja : P.rojo,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3.6,
          depthScale: r
        })
      }
      B(e, t, n, r, P.rojo, 1.2, .2), B(e, t, n, r, P.caliente, .5, .1), V(e, t, n, r, P.naranja, 1.3, .28), R(e, t, n, r, {
        n: 7,
        ang: a + Math.PI / 2,
        abre: .5,
        vel: [160, 320],
        vida: .2,
        tam: .22,
        tintes: [P.ambar, P.rojo]
      }), R(e, t, n, r, {
        n: 7,
        ang: a - Math.PI / 2,
        abre: .5,
        vel: [160, 320],
        vida: .2,
        tam: .22,
        tintes: [P.ambar, P.rojo]
      }), z(e, t, n + 10 * r, r, {
        n: 4,
        tintes: [N.polvo],
        abre: 8,
        vel: 70,
        vida: .45,
        desde: .14,
        hasta: .4,
        alfa: .4
      }), e.shake(3.8, .12)
    }
  },
  astonish: {
    // The light at the tip in the Ghost color instead of white
    punta: 7362712,
    brilloPunta: F.brillo,
    mezcla: `normal`,
    estelaPorSegundo: 40,
    tinte: F.brillo,
    estela(e, t, n, r) {
      z(e, t, n, r, {
        n: 1,
        tintes: [F.humo, F.humoClaro],
        abre: 6,
        vel: 20,
        vida: .4,
        desde: .14,
        hasta: .34,
        alfa: .55,
        sube: 14
      })
    },
    golpe(e, t, n, r, i) {
      z(e, t, n, r, {
        n: 10,
        tintes: [F.humo, F.humo, F.humoClaro],
        abre: 10,
        vel: 120,
        vida: .55,
        desde: .3,
        hasta: .85,
        alfa: .75,
        sube: 20
      });
      let a = 9 * r,
        o = t - Math.cos(i) * 6 * r,
        s = n - 6 * r;
      for (let t of [-1, 1]) e.particles.spawn({
        texture: y().glow,
        x: o + t * a,
        y: s,
        life: .32,
        scaleFrom: .08 * r,
        scaleTo: .3 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: F.ojo,
        blend: `add`,
        depthScale: r
      });
      B(e, t, n, r, F.brillo, .9, .22, .6), V(e, t, n, r, F.humoClaro, 1.1, .3, `normal`), e.shake(2.4, .1)
    }
  },
  pursuit: {
    // The light at the tip is dark (Dark type), drawn without adding light
    punta: I.gris,
    brilloPunta: I.oscuro,
    mezcla: `normal`,
    estelaPorSegundo: 70,
    tinte: I.gris,
    estela(e, t, n, r, i) {
      z(e, t - Math.cos(i) * 8 * r, n - Math.sin(i) * 8 * r, r, {
        n: 1,
        tintes: [I.negro, I.oscuro],
        abre: 5,
        vel: 30,
        vida: .38,
        desde: .16,
        hasta: .4,
        alfa: .7
      }), C(0, 1) < .5 && R(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .15,
        vel: [200, 320],
        vida: .12,
        tam: .24,
        tintes: [I.frio]
      })
    },
    golpe(e, t, n, r, i) {
      z(e, t, n, r, {
        n: 9,
        tintes: [I.negro, I.oscuro, I.gris],
        abre: 8,
        vel: 140,
        vida: .5,
        desde: .26,
        hasta: .75,
        alfa: .8
      }), R(e, t, n, r, {
        n: 5,
        ang: i,
        abre: .12,
        vel: [380, 520],
        vida: .14,
        tam: .42,
        tintes: [I.frio, 16777215],
        estira: 3.4
      }), R(e, t, n, r, {
        n: 8,
        ang: i,
        abre: .9,
        vel: [140, 300],
        vida: .2,
        tam: .18,
        tintes: [I.frio, I.gris]
      }), V(e, t, n, r, I.frio, .9, .22), e.shake(2.8, .1)
    }
  }
};

// sinBarrido: only the hit part (Low Kick draws its kick arc instead of the sweep)
function _t(e, t, n, r, i, a, sinBarrido) {
  let o = y(),
    s = n - 6 * r;
  for (let n = 0; n < (sinBarrido ? 0 : 12); n++) {
    let a = i + (n / 11 - .5) * Math.PI * .9,
      c = C(260, 380) * r;
    e.particles.spawn({
      texture: o.streak,
      x: t - Math.cos(a) * 18 * r,
      y: s - Math.sin(a) * 6 * r,
      vx: Math.cos(a) * c,
      vy: Math.sin(a) * c * .3,
      drag: 8,
      life: .16,
      scaleFrom: .3 * r,
      scaleTo: .05 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: n % 3 == 0 ? N.nucleo : N.caliente,
      blend: `add`,
      faceVelocity: !0,
      stretch: 3,
      depthScale: r
    })
  }
  for (let a = 0; a < (sinBarrido ? 0 : 8); a++) {
    let s = i + (a / 7 - .5) * Math.PI * .9;
    e.smoke.spawn({
      texture: o.puff,
      x: t + Math.cos(s) * 14 * r,
      y: n + Math.sin(s) * 4 * r,
      vx: Math.cos(s) * 110 * r,
      vy: -C(20, 50) * r,
      drag: 2.6,
      life: C(.4, .6),
      scaleFrom: .14 * r,
      scaleTo: .44 * r,
      alphaFrom: .5,
      alphaTo: 0,
      tint: N.polvo,
      rotation: C(0, 6.28),
      rotationSpeed: C(-1, 1),
      depthScale: r
    })
  }
  a && (B(e, t, s, r, N.cuerpo, .9, .16), e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: .3,
    scaleFrom: .2 * r,
    scaleTo: 1.4 * r,
    alphaFrom: .85,
    alphaTo: 0,
    tint: N.caliente,
    blend: `add`,
    depthScale: r
  }), e.shake(3, .1))
}

function vt(e, t, n, r, i, a) {
  let o = y(),
    s = -Math.sin(i),
    c = Math.cos(i);
  for (let a = 0; a < 3; a++) {
    let l = (a - 1) * 9 * r,
      u = t + s * l - Math.cos(i) * 22 * r,
      d = n + c * l - Math.sin(i) * 22 * r;
    e.particles.spawn({
      texture: o.streak,
      x: u,
      y: d,
      vx: Math.cos(i) * 560 * r,
      vy: Math.sin(i) * 560 * r,
      drag: 10,
      life: .15,
      scaleFrom: .5 * r,
      scaleTo: .1 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: a === 1 ? L.filo : L.plata,
      blend: `add`,
      faceVelocity: !0,
      stretch: 4.2,
      depthScale: r
    })
  }
  if (B(e, t, n, r, L.azul, .7, .14, .7), a) {
    for (let a = 0; a < 14; a++) {
      let s = i + C(-1.5, 1.5) - Math.PI / 2 * .3,
        c = C(160, 360) * r;
      e.particles.spawn({
        texture: o.spark,
        x: t,
        y: n,
        vx: Math.cos(s) * c,
        vy: Math.sin(s) * c - 80 * r,
        gravity: 700 * r,
        drag: 1.5,
        life: C(.3, .5),
        scaleFrom: .14 * r,
        scaleTo: .03 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: a % 3 == 0 ? L.chispaCaliente : L.chispa,
        blend: `add`,
        depthScale: r
      })
    }
    V(e, t, n, r, L.plata, .8, .2), e.shake(2.2, .08)
  }
}
var yt = {
    "low-kick": N.cuerpo,
    "mega-kick": N.cuerpo,
    "metal-claw": L.plata
  },
  H = {
    nucleo: 16777215,
    crema: 16773577,
    oro: 16766067,
    ambar: 16755018,
    polvo: 14271392,
    polvoOscuro: 12098680
  },
  U = {
    blanco: 16773344,
    naranja: 16747069,
    rojo: 16727338,
    hondo: 11016206,
    vapor: 16765120
  };

function W(e, t, n, r, i, a, o, s = .9) {
  e.particles.spawn({
    texture: y().ring,
    x: t,
    y: n,
    life: o,
    scaleFrom: .15 * r,
    scaleTo: a * r,
    alphaFrom: s,
    alphaTo: 0,
    tint: i,
    blend: `add`,
    depthScale: r
  })
}

function G(e, t, n, r, i) {
  let a = y();
  for (let o = 0; o < i.n; o++) {
    let s = C(0, Math.PI * 2),
      c = C(.3, 1) * i.vel * r;
    e.smoke.spawn({
      texture: a.puff,
      x: t + Math.cos(s) * i.abre * r,
      y: n + Math.sin(s) * i.abre * .5 * r,
      vx: Math.cos(s) * c,
      vy: Math.sin(s) * c * .4 - (i.sube ?? 0) * r,
      drag: 2.4,
      life: i.vida * C(.8, 1.2),
      scaleFrom: i.desde * r,
      scaleTo: i.hasta * r,
      alphaFrom: i.alfa,
      alphaTo: 0,
      tint: i.tintes[o % i.tintes.length] ?? 16777215,
      rotation: C(0, 6.28),
      rotationSpeed: C(-1.4, 1.4),
      depthScale: r
    })
  }
}

function bt(e, t, n, r, i, a) {
  let o = y();
  for (let s = 0; s < i; s++) {
    let i = -Math.PI / 2 + C(-1.2, 1.2),
      c = C(120, 260) * r * a;
    e.particles.spawn({
      texture: o.spark,
      x: t + C(-10, 10) * r,
      y: n,
      vx: Math.cos(i) * c,
      vy: Math.sin(i) * c,
      gravity: 760 * r,
      drag: 1,
      life: C(.35, .6),
      scaleFrom: C(.08, .16) * r,
      scaleTo: .05 * r,
      alphaFrom: 1,
      alphaTo: .3,
      tint: s % 2 ? H.polvoOscuro : H.polvo,
      blend: `normal`,
      depthScale: r
    })
  }
}

function xt(e, t, n, r, i, a) {
  let o = y();
  e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: .34,
    scaleFrom: .2 * r,
    scaleTo: i * r,
    alphaFrom: .9,
    alphaTo: 0,
    tint: a,
    blend: `add`,
    depthScale: r
  }), e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: .5,
    scaleFrom: .3 * r,
    scaleTo: i * 1.3 * r,
    alphaFrom: .5,
    alphaTo: 0,
    tint: H.polvoOscuro,
    blend: `normal`,
    depthScale: r
  })
}

function St(e, t, n, r, i) {
  let a = y(),
    o = 58 * r * i.tam,
    s = {
      x: Math.cos(1) * i.lado,
      y: Math.sin(1)
    },
    c = {
      x: -s.y,
      y: s.x
    },
    l = Math.atan2(s.y, s.x);
  for (let u = -1; u <= 1; u++) {
    let d = u * 19 * r * i.tam;
    for (let u = 0; u < 20; u++) {
      let f = u / 19,
        p = Math.sin(Math.PI * f),
        m = (p - .5) * 5 * r * i.tam,
        h = (f - .5) * o;
      e.particles.spawn({
        texture: a.glow,
        x: t + s.x * h + c.x * (d + m),
        y: n + s.y * h + c.y * (d + m),
        vx: s.x * 260 * r * i.tam,
        vy: s.y * 260 * r * i.tam,
        drag: 12,
        life: i.vida * (.7 + .3 * p),
        scaleFrom: (.012 + .04 * p) * r * i.tam,
        scaleTo: .006 * r,
        alphaFrom: .6,
        alphaTo: 0,
        tint: p > .5 ? i.tintes[0] : i.tintes[1],
        blend: `add`,
        rotation: l,
        stretch: 5.5,
        depthScale: r
      })
    }
  }
}

function Ct(e, t, n, r, i, a) {
  let o = y();
  for (let s = 0; s < 9; s++) {
    let c = s / 8,
      l = (c - .15) * a.largo * r,
      u = -c * c * 6 * r;
    e.particles.spawn({
      texture: o.glow,
      x: t + Math.cos(i) * l,
      y: n + Math.sin(i) * l + u,
      life: a.vida,
      scaleFrom: (.3 - .26 * c) * r,
      scaleTo: (.2 - .17 * c) * r,
      alphaFrom: a.alfa,
      alphaTo: 0,
      tint: c > .75 ? H.nucleo : s % 2 ? wt : H.crema,
      blend: `add`,
      rotation: i,
      stretch: 1.8,
      depthScale: r
    })
  }
  e.particles.spawn({
    texture: o.spark,
    x: t + Math.cos(i) * a.largo * .85 * r,
    y: n + Math.sin(i) * a.largo * .85 * r - 6 * r,
    life: a.vida,
    scaleFrom: .22 * r,
    scaleTo: .1 * r,
    alphaFrom: a.alfa,
    alphaTo: 0,
    tint: H.nucleo,
    blend: `add`,
    rotation: i,
    depthScale: r
  })
}
var wt = 16774876,
  Tt = {
    punta: H.crema,
    estelaPorSegundo: 50,
    tinte: H.crema,
    donde: `entre`,
    estela(e, t, n, r, i) {
      R(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .25,
        vel: [140, 240],
        vida: .12,
        tam: .22,
        tintes: [H.crema, H.nucleo]
      })
    },
    golpe(e, t, n, r, i) {
      let a = y();
      e.particles.spawn({
        texture: a.glow,
        x: t,
        y: n,
        life: .16,
        scaleFrom: .5 * r,
        scaleTo: 1.2 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: H.oro,
        blend: `add`,
        rotation: i,
        stretch: .45,
        depthScale: r
      }), B(e, t, n, r, H.nucleo, .55, .1), W(e, t, n, r, H.crema, 1.1, .24), R(e, t, n, r, {
        n: 12,
        ang: i,
        abre: Math.PI,
        vel: [140, 300],
        vida: .16,
        tam: .22,
        tintes: [H.nucleo, H.oro]
      }), e.shake(2.4, .08)
    }
  },
  Et = {
    punta: H.oro,
    estelaPorSegundo: 30,
    tinte: H.oro,
    donde: `rival`,
    estela(e, t, n, r, i) {
      G(e, t - Math.cos(i) * 10 * r, n + 12 * r, r, {
        n: 1,
        tintes: [H.polvo],
        abre: 4,
        vel: 30,
        vida: .4,
        desde: .12,
        hasta: .3,
        alfa: .4
      })
    },
    golpe(e, t, n, r) {
      let i = y(),
        a = n + 12 * r;
      for (let n = 0; n < 9; n++) {
        let o = (40 + n * 7) * r;
        e.particles.spawn({
          texture: i.glow,
          x: t + C(-5, 5) * r,
          y: a - o,
          vx: 0,
          vy: 900 * r,
          drag: 4,
          life: .09 + n * .008,
          scaleFrom: (.34 - n * .02) * r,
          scaleTo: .1 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: n < 3 ? H.nucleo : H.oro,
          blend: `add`,
          rotation: Math.PI / 2,
          stretch: 2.2,
          depthScale: r
        })
      }
      e.particles.spawn({
        texture: i.glow,
        x: t,
        y: a,
        life: .9,
        scaleFrom: .4 * r,
        scaleTo: .45 * r,
        alphaFrom: .55,
        alphaTo: 0,
        tint: H.polvoOscuro,
        blend: `normal`,
        stretch: 2.8,
        depthScale: r
      }), e.particles.spawn({
        texture: i.glow,
        x: t,
        y: a,
        life: .2,
        scaleFrom: .6 * r,
        scaleTo: .3 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: H.ambar,
        blend: `add`,
        stretch: 2.8,
        depthScale: r
      }), xt(e, t, a, r, 2.2, H.oro), bt(e, t, a, r, 18, 1.2), G(e, t, a, r, {
        n: 10,
        tintes: [H.polvo, H.polvoOscuro],
        abre: 16,
        vel: 140,
        vida: .7,
        desde: .18,
        hasta: .6,
        alfa: .6,
        sube: 14
      }), e.shake(5, .16)
    }
  },
  Dt = {
    punta: H.oro,
    estelaPorSegundo: 70,
    tinte: H.ambar,
    donde: `entre`,
    estela(e, t, n, r, i) {
      R(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .45,
        vel: [180, 300],
        vida: .16,
        tam: .34,
        tintes: [H.crema, H.oro],
        estira: 3
      })
    },
    golpe(e, t, n, r, i) {
      let a = y(),
        o = Math.cos(i) >= 0 ? 1 : -1;
      for (let i = 0; i < 14; i++) {
        let s = -Math.PI / 2 + i / 13 * o * Math.PI * .9,
          c = 26 * r,
          l = s + o * Math.PI / 2;
        e.particles.spawn({
          texture: a.streak,
          x: t + Math.cos(s) * c,
          y: n + Math.sin(s) * c * .7,
          vx: Math.cos(l) * 420 * r,
          vy: Math.sin(l) * 300 * r,
          drag: 8,
          life: .18,
          scaleFrom: .42 * r,
          scaleTo: .06 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 == 0 ? H.nucleo : H.oro,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3.2,
          depthScale: r
        })
      }
      B(e, t, n, r, H.ambar, 1.6, .22), B(e, t, n, r, H.nucleo, .7, .12), W(e, t, n, r, H.oro, 1.6, .3), W(e, t, n, r, H.crema, 2.2, .42, .5), R(e, t, n, r, {
        n: 10,
        ang: i,
        abre: .7,
        vel: [260, 460],
        vida: .18,
        tam: .3,
        tintes: [H.nucleo, H.crema]
      }), G(e, t, n + 12 * r, r, {
        n: 6,
        tintes: [H.polvo],
        abre: 10,
        vel: 110,
        vida: .55,
        desde: .18,
        hasta: .5,
        alfa: .45
      }), e.flash(16774358, .1, .08), e.shake(5.5, .16)
    }
  },
  Ot = {
    punta: H.crema,
    estelaPorSegundo: 60,
    tinte: H.oro,
    donde: `entre`,
    estela(e, t, n, r, i) {
      Ct(e, t - Math.cos(i) * 6 * r, n, r, i, {
        largo: 30,
        vida: .05,
        alfa: .75
      })
    },
    golpe(e, t, n, r, i) {
      Ct(e, t - Math.cos(i) * 14 * r, n, r, i, {
        largo: 40,
        vida: .16,
        alfa: 1
      }), R(e, t, n, r, {
        n: 6,
        ang: i,
        abre: .1,
        vel: [380, 560],
        vida: .14,
        tam: .3,
        tintes: [H.nucleo, wt],
        estira: 3.6
      }), R(e, t, n, r, {
        n: 8,
        ang: i,
        abre: 1,
        vel: [140, 260],
        vida: .18,
        tam: .16,
        tintes: [H.oro, H.ambar]
      }), W(e, t, n, r, H.crema, .9, .22), e.shake(2.8, .1)
    }
  },
  kt = {
    punta: U.naranja,
    estelaPorSegundo: 50,
    tinte: U.rojo,
    donde: `entre`,
    estela(e, t, n, r, i) {
      R(e, t, n, r, {
        n: 1,
        ang: i + Math.PI,
        abre: .4,
        vel: [140, 240],
        vida: .14,
        tam: .24,
        tintes: [U.rojo, U.naranja]
      }), C(0, 1) < .4 && G(e, t, n, r, {
        n: 1,
        tintes: [U.vapor],
        abre: 6,
        vel: 20,
        vida: .4,
        desde: .1,
        hasta: .28,
        alfa: .35,
        sube: 30
      })
    },
    golpe(e, t, n, r, i) {
      B(e, t, n, r, U.rojo, 1.1, .18), B(e, t, n, r, U.blanco, .45, .1), W(e, t, n, r, U.naranja, 1, .24), R(e, t, n, r, {
        n: 12,
        ang: i,
        abre: 1.4,
        vel: [160, 320],
        vida: .18,
        tam: .24,
        tintes: [U.naranja, U.rojo, U.blanco]
      }), G(e, t, n, r, {
        n: 4,
        tintes: [U.vapor, U.hondo],
        abre: 8,
        vel: 60,
        vida: .5,
        desde: .14,
        hasta: .4,
        alfa: .35,
        sube: 26
      }), e.shake(2.6, .1)
    }
  },
  K = {
    negro: 526347,
    oscuro: 1447452,
    gris: 3816516,
    frio: 11844812
  },
  At = {
    pound: Tt,
    stomp: Et,
    slam: Dt,
    "horn-attack": Ot,
    rage: kt,
    assurance: {
      punta: K.frio,
      estelaPorSegundo: 60,
      tinte: K.gris,
      donde: `entre`,
      estela(e, t, n, r, i) {
        G(e, t - Math.cos(i) * 8 * r, n - Math.sin(i) * 8 * r, r, {
          n: 1,
          tintes: [K.negro, K.oscuro],
          abre: 5,
          vel: 30,
          vida: .38,
          desde: .16,
          hasta: .4,
          alfa: .7
        })
      },
      golpe(e, t, n, r, i) {
        for (let a of [-1, 1]) R(e, t - Math.cos(i + a * .8) * 16 * r, n - Math.sin(i + a * .8) * 16 * r, r, {
          n: 4,
          ang: i + a * .8,
          abre: .06,
          vel: [420, 560],
          vida: .14,
          tam: .4,
          tintes: [K.frio, 16777215],
          estira: 3.8
        });
        G(e, t, n, r, {
          n: 9,
          tintes: [K.negro, K.oscuro, K.gris],
          abre: 8,
          vel: 140,
          vida: .5,
          desde: .26,
          hasta: .75,
          alfa: .8
        }), R(e, t, n, r, {
          n: 8,
          ang: i,
          abre: 1,
          vel: [140, 300],
          vida: .2,
          tam: .18,
          tintes: [K.frio, K.gris]
        }), W(e, t, n, r, K.frio, .9, .22, .6), e.shake(3, .1)
      }
    }
  },
  jt = {
    // Comet Punch: each punch enters with a comet trail
    "comet-punch": {
      tinte: 16739914,
      golpe(e, t, n, r, i, a, o) {
        o && e.shake(1.6, .06)
      }
    },
    slash: {
      tinte: H.crema,
      golpe(e, t, n, r, i, a, o) {
        let s = Math.cos(i) >= 0 ? 1 : -1;
        St(e, t, n, r, {
          lado: s,
          tam: 1,
          tintes: [H.crema, H.ambar],
          vida: .2
        }), o && (R(e, t, n, r, {
          n: 8,
          ang: i - Math.PI / 2 * s,
          abre: 1.1,
          vel: [160, 320],
          vida: .18,
          tam: .14,
          tintes: [H.oro, H.ambar]
        }), W(e, t, n, r, H.ambar, .9, .22, .5), e.shake(3.4, .1))
      }
    },
    "fury-attack": {
      tinte: H.oro,
      golpe(e, t, n, r, i, a, o) {
        let s = [H.crema, H.oro, H.ambar, U.naranja, U.rojo][Math.min(a, 4)] ?? H.crema,
          c = (Math.cos(i) >= 0 ? 1 : -1) * (a % 2 == 0 ? 1 : -1),
          l = (a % 2 == 0 ? -5 : 5) * r;
        St(e, t, n + l, r, {
          lado: c,
          tam: .55,
          tintes: [H.crema, s],
          vida: .14
        }), o && (R(e, t, n + l, r, {
          n: 4 + a,
          ang: i,
          abre: 1.1,
          vel: [120, 240],
          vida: .14,
          tam: .14,
          tintes: [s, H.nucleo]
        }), e.shake(1.2 + a * .3, .06))
      }
    },
    "double-slap": {
      tinte: H.crema,
      golpe(e, t, n, r, i, a, o) {
        let s = y(),
          c = i + (a % 2 == 0 ? 1 : -1) * Math.PI / 2;
        if (R(e, t, n, r, {
            n: 5,
            ang: c,
            abre: .35,
            vel: [240, 380],
            vida: .12,
            tam: .24,
            tintes: [H.nucleo, H.crema]
          }), o) {
          for (let i = 0; i < 6; i++) {
            let a = c + C(-1, 1) - .4,
              o = C(120, 220) * r;
            e.particles.spawn({
              texture: s.spark,
              x: t,
              y: n,
              vx: Math.cos(a) * o,
              vy: Math.sin(a) * o - 60 * r,
              gravity: 300 * r,
              drag: 2,
              life: C(.3, .45),
              scaleFrom: .16 * r,
              scaleTo: .04 * r,
              alphaFrom: 1,
              alphaTo: 0,
              tint: i % 2 ? H.oro : H.nucleo,
              blend: `add`,
              rotation: C(0, 6.28),
              rotationSpeed: C(-10, 10),
              depthScale: r
            })
          }
          W(e, t, n, r, H.crema, .7, .18), e.shake(1.6, .06)
        }
      }
    }
  },
  q = {
    minimo: 36,
    extra: 10,
    largo: 1.05,
    ancho: .34,
    shoulder: 1.15,
    shoulderMin: 14,
    shoulderMax: 34,
    sale: .2
  },
  Mt = class {
    ctx;
    regla;
    carga;
    mano = new Ue;
    altura;
    distancia;
    angle = Re.raised;
    time = 0;
    salioEn = null;
    constructor(e, t, n) {
      this.ctx = e, this.regla = t, this.carga = n;
      let r = t.caster;
      this.altura = Ve(r, q), this.distancia = Math.max(q.minimo, t.alcance + q.extra), (r.container.parent ?? e.fx.world).addChild(this.mano.mesh)
    }
    update(e) {
      this.time += e;
      let t = this.regla,
        n = Be(this.distancia, this.altura);
      switch (t.fase) {
        case `charge`: {
          let e = g(this.time, 0, this.carga);
          this.angle = Re.raised + .1 * _(e) + Math.sin(this.time * 70) * .015 * e, this.dibujar(n, v(h(e, 2.2)), .4 + .6 * e, 0, 0);
          break
        }
        case `lunge`:
          this.angle = Le({
            ...n,
            desde: n.desde + .1
          }, v(t.k * 1.25)), this.dibujar(n, 1, 1, Math.min(1, t.k * 3), 0);
          break;
        case `stuck`:
          this.angle = n.hasta, this.dibujar(n, 1, 1, 1, 1);
          break;
        default: {
          this.salioEn ??= this.time;
          let e = v((this.time - this.salioEn) / q.sale);
          this.angle = n.hasta, this.dibujar(n, (1 - e) * (1 - e), 1 - e, (1 - e) * (1 - e), (1 - e) ** 2 * .8)
        }
      }
    }
    get termino() {
      return this.salioEn !== null && this.time - this.salioEn >= q.sale
    }
    destroy() {
      this.mano.destroy()
    }
    dibujar(e, t, n, r, i) {
      let a = this.ctx.fx.camX,
        o = this.regla.caster,
        c = o.pos,
        l = this.regla.dir,
        u = this.distancia,
        d = s(c.x, c.z, a),
        f = s(c.x + l.x * u, c.z + l.z * u, a),
        p = He({
          x: (f.sx - d.sx) / u,
          y: (f.sy - d.sy) / u
        }, d.scale, l.x),
        m = this.regla.fase === `charge` ? e.desde : e.desde + .1;
      this.mano.draw({
        pivot: ze({
          x: d.sx,
          y: d.sy
        }, p, this.altura),
        axes: p,
        arc: {
          ...e,
          desde: m
        },
        altura: this.altura,
        largo: e.radio * q.largo,
        ancho: e.radio * q.ancho,
        angle: this.angle,
        hand: t,
        heat: n,
        trail: r,
        flare: i,
        time: this.time,
        alpha: 1
      }), this.mano.mesh.zIndex = Math.max(o.container.zIndex, -(c.z + l.z * u)) + .002
    }
  },
  J = {
    aire: 14086655,
    celeste: 9427199,
    blanco: 16777215
  },
  Y = {
    plumas: 4,
    largo: 44,
    acorta: 7,
    grosor: 7,
    abanico: .24,
    hombro: 7,
    abiertas: 1.45,
    batidas: .55,
    cerradas: 2.5,
    cierran: .08,
    sale: .22,
    sueltas: 30
  },
  Nt = class {
    ctx;
    regla;
    carga;
    plumas;
    time = 0;
    cerroEn = -1;
    salioEn = -1;
    acc = 0;
    constructor(e, t, n, r) {
      this.ctx = e, this.regla = t, this.carga = n;
      let i = y();
      this.plumas = Array.from({
        length: Y.plumas * 2
      }, (e, t) => {
        let n = {
          cuerpo: T(i.streak, t % 2 ? J.celeste : J.aire),
          centro: T(i.streak, J.blanco)
        };
        return r.addChild(n.cuerpo, n.centro), n
      })
    }
    cerrar() {
      this.cerroEn < 0 && (this.cerroEn = this.time)
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fase === `charge`) {
        let e = h(g(this.time, 0, this.carga), 1.6);
        this.dibujar(Y.batidas + (Y.abiertas - Y.batidas) * e + Math.sin(this.time * 60) * .04, .5 + .5 * e, .6 + .4 * e);
        return
      }
      if (t.fase === `lunge` && this.cerroEn < 0) {
        let n = _(t.k);
        this.dibujar(Y.abiertas + (Y.batidas - Y.abiertas) * n, 1, 1), this.soltar(e);
        return
      }
      if (this.cerroEn >= 0 && this.time - this.cerroEn < Y.cierran) {
        let e = te(v((this.time - this.cerroEn) / Y.cierran));
        this.dibujar(Y.batidas + (Y.cerradas - Y.batidas) * e, 1, 1 + .15 * e);
        return
      }
      this.salioEn < 0 && (this.salioEn = this.time);
      let n = v((this.time - this.salioEn) / Y.sale),
        r = this.cerroEn >= 0 ? Y.cerradas : Y.batidas;
      this.dibujar(r + (1 - r) * _(n) * .3, 1 - n, 1 - .3 * n)
    }
    get termino() {
      return this.salioEn >= 0 && this.time - this.salioEn >= Y.sale
    }
    destroy() {
      for (let e of this.plumas) e.cuerpo.destroy(), e.centro.destroy()
    }
    angulo() {
      let e = this.regla.caster.pos,
        t = this.regla.dir,
        n = s(e.x, e.z, this.ctx.fx.camX),
        r = s(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
    dibujar(e, t, n) {
      let r = this.regla.caster;
      if (!r.isAlive || t <= .01) {
        for (let e of this.plumas) e.cuerpo.visible = e.centro.visible = !1;
        return
      }
      let i = r.bodyScreenPoint,
        a = r.depthScale,
        o = this.angulo();
      for (let r of [-1, 1]) {
        let s = i.x - Math.sin(o) * r * Y.hombro * a,
          c = i.y + Math.cos(o) * r * Y.hombro * a * .6 - 4 * a;
        for (let i = 0; i < Y.plumas; i++) {
          let l = o + Math.PI - r * (e - i * Y.abanico),
            u = (Y.largo - i * Y.acorta) * a * n,
            d = s + Math.cos(l) * u,
            f = c + Math.sin(l) * u * .7,
            p = this.plumas[(r < 0 ? 0 : Y.plumas) + i];
          p && this.ponerPluma(p, s, c, d, f, (Y.grosor - i) * a * n, t * (1 - i * .15))
        }
      }
    }
    ponerPluma(e, t, n, r, i, a, o) {
      let s = Math.hypot(r - t, i - n),
        c = Math.atan2(i - n, r - t);
      for (let [l, u, d] of [
          [e.cuerpo, 1, .75],
          [e.centro, .4, .95]
        ]) l.visible = !0, l.position.set((t + r) / 2, (n + i) / 2), l.rotation = c, l.scale.set(s * 1.15 / 96, a * u / 27), l.alpha = o * d
    }
    soltar(e) {
      let t = this.regla.caster,
        n = t.bodyScreenPoint,
        r = t.depthScale,
        i = this.angulo();
      for (this.acc += e * Y.sueltas; this.acc >= 1;) {
        --this.acc;
        let e = C(0, 1) < .5 ? -1 : 1,
          t = i + Math.PI - e * C(.4, 1.2),
          a = C(20, 34) * r;
        this.ctx.fx.particles.spawn({
          texture: y().streak,
          x: n.x + Math.cos(t) * a,
          y: n.y + Math.sin(t) * a * .7,
          vx: Math.cos(t) * 60 * r,
          vy: Math.sin(t) * 40 * r - 20 * r,
          gravity: 60 * r,
          drag: 3,
          life: C(.35, .6),
          scaleFrom: .16 * r,
          scaleTo: .06 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: C(0, 1) < .5 ? J.blanco : J.aire,
          blend: `add`,
          rotation: t,
          rotationSpeed: C(-6, 6),
          stretch: 1.6,
          depthScale: r
        })
      }
    }
  },
  Pt = {
    roja: `
const vec3 HONDO = vec3(0.70, 0.05, 0.10);
const vec3 ROSA  = vec3(0.96, 0.22, 0.24);
const vec3 PIEL  = vec3(1.00, 0.56, 0.50);
const vec3 BLANCO = vec3(1.00, 0.97, 0.95);
`,
    siniestra: `
const vec3 HONDO = vec3(0.05, 0.01, 0.09);
const vec3 ROSA  = vec3(0.28, 0.07, 0.42);
const vec3 PIEL  = vec3(0.52, 0.30, 0.76);
const vec3 BLANCO = vec3(0.86, 0.78, 1.00);
`
  },
  Ft = e => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uDestello;
uniform float uAlpha;
uniform vec4 uColor;

${Pt[e]}
${ce}

float capsula(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float cajaRedonda(vec2 p, vec2 c, vec2 h, float r) {
  vec2 q = abs(p - c) - h + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// unión suave: las piezas se funden sin costura (la mano es una sola forma)
float suave(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float mano(vec2 p) {
  float d = cajaRedonda(p, vec2(0.02, -0.32), vec2(0.36, 0.34), 0.16);
  // los cuatro dedos, del índice (izquierda) al meñique, apenas abiertos en abanico
  d = suave(d, capsula(p, vec2(-0.25, -0.02), vec2(-0.33, 0.62), 0.088), 0.06);
  d = suave(d, capsula(p, vec2(-0.06, 0.0), vec2(-0.07, 0.76), 0.092), 0.06);
  d = suave(d, capsula(p, vec2(0.13, -0.02), vec2(0.19, 0.68), 0.088), 0.06);
  d = suave(d, capsula(p, vec2(0.3, -0.08), vec2(0.42, 0.44), 0.078), 0.06);
  // el pulgar, de costado y hacia afuera
  d = suave(d, capsula(p, vec2(-0.3, -0.42), vec2(-0.66, -0.02), 0.1), 0.09);
  return d;
}

void main() {
  vec2 p = vec2(vUV.x, -vUV.y);
  float d = mano(p);
  float dentro = 1.0 - smoothstep(-0.012, 0.012, d);
  // el volumen: del borde rosa hondo al centro casi blanco
  float hondura = smoothstep(0.0, 0.16, -d);
  vec3 col = mix(HONDO, ROSA, smoothstep(0.0, 0.05, -d));
  col = mix(col, PIEL, hondura);
  // la luz de arriba a la izquierda: los dedos y el canto izquierdo más claros
  col += vec3(0.08, 0.06, 0.06) * clamp(p.y * 0.6 - p.x * 0.4 + 0.3, 0.0, 1.0);
  // el pliegue de luz donde nacen los dedos y el del pulgar (sombras suaves, no rayas)
  float pliegue = exp(-pow((p.y - 0.02) * 14.0, 2.0)) * smoothstep(0.45, 0.1, abs(p.x + 0.02)) * hondura;
  col = mix(col, ROSA, pliegue * 0.35);
  // la energía que corre por adentro, hacia los dedos
  float n = noise(vec2(p.x * 5.0, p.y * 4.0 - uTime * 3.0)) * 0.6 + noise(vec2(p.x * 11.0 + 2.0, p.y * 9.0 - uTime * 5.0)) * 0.4;
  col += vec3(1.0, 0.85, 0.9) * smoothstep(0.62, 0.9, n) * 0.25 * hondura;
  col = mix(col, BLANCO, uDestello * (0.4 + 0.5 * hondura));
  // el halo de afuera, más grande y blanco en el cachetazo
  float halo = exp(-max(d, 0.0) * (11.0 - 5.0 * uDestello)) * (1.0 - dentro);
  vec3 colHalo = mix(ROSA, BLANCO, uDestello * 0.6);
  float a = dentro + halo * (0.38 + 0.4 * uDestello);
  vec3 rgb = (col * dentro + colHalo * halo * (0.38 + 0.4 * uDestello)) / max(a, 1e-3);
  a = clamp(a, 0.0, 1.0) * uAlpha;
  finalColor = vec4(rgb * a, a) * uColor;
}
`,
  It = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = `roja`) {
      this.geometry = new re({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: ie,
          fragment: Ft(n),
          name: `palma-${n}`
        },
        resources: {
          palmaUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uDestello: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.palmaUniforms.uniforms, this.mesh = new oe({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alfa > .002 && e.tam > 0;
      if (this.mesh.visible = t, !t) return;
      this.mesh.position.set(e.x, e.y), this.mesh.rotation = e.angulo, this.mesh.scale.set(e.tam * e.lado, e.tam);
      let n = this.uniforms;
      n.uTime = e.time, n.uDestello = e.destello, n.uAlpha = e.alfa
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  X = {
    tam: 36,
    sale: 14,
    costado: 9,
    muneca: .35,
    barre: .09,
    destello: .06,
    apaga: .14
  },
  Lt = class {
    manos;
    activas = [];
    time = 0;
    constructor(e, t = `roja`) {
      this.manos = [new It(t), new It(t)];
      for (let t of this.manos) e.addChild(t.mesh)
    }
    pegar(e, t, n, r, i, a) {
      let o = e % 2 == 0 ? 1 : -1,
        s = this.manos[e % 2 == 0 ? 0 : 1],
        c = this.activas.findIndex(e => e.mano === s);
      c >= 0 && this.activas.splice(c, 1), this.activas.push({
        mano: s,
        lado: o,
        x: t,
        y: n,
        s: r,
        z: i,
        ox: a.x,
        oy: a.y,
        desde: this.time
      })
    }
    update(e) {
      this.time += e;
      let t = X.barre + X.destello + X.apaga;
      for (let e = this.activas.length - 1; e >= 0; e--) {
        let n = this.activas[e],
          r = this.time - n.desde;
        r >= t ? (n.mano.hide(), this.activas.splice(e, 1)) : this.dibujar(n, r)
      }
      return this.activas.length > 0
    }
    destroy() {
      for (let e of this.manos) e.destroy()
    }
    dibujar(e, t) {
      let n = v(t / X.barre),
        r = Math.max(0, t - X.barre),
        i = 1 - v((r - X.destello) / X.apaga),
        a = t < X.barre ? .15 * n : 1 - v(r / (X.destello + X.apaga * .5)),
        o = e.x - e.ox,
        s = e.y - e.oy,
        c = Math.hypot(o, s) || 1,
        l = o / c,
        u = s / c,
        d = _(n),
        f = Math.min(c * .5, X.sale * e.s),
        p = f + (c - f) * d,
        m = e.lado * X.costado * e.s * (1 - .6 * d),
        h = e.lado * X.muneca * d,
        ee = Math.atan2(u, l) + Math.PI / 2 + h;
      e.mano.draw({
        x: e.ox + l * p - u * m,
        y: e.oy + u * p + l * m,
        tam: X.tam * e.s * (.75 + .25 * d) * (1 + .06 * a),
        angulo: ee,
        lado: e.lado,
        destello: a,
        alfa: i * Math.min(1, t / .03),
        time: this.time
      }), e.mano.mesh.zIndex = e.z + .003
    }
  },
  // Only the color of the light at the tip when it is cast (the hit stays the generic one): [light, spark]
  luzDeTipo = {
    "leech-life": [7915560, 13168736]
  },
  Rt = {
    tackle: `cuerpo`,
    peck: `pico`,
    "vine-whip": `liana`,
    bind: `atadura`,
    "wing-attack": `ala`
  },
  Z = {
    polvo: 14271392,
    crema: 16773577,
    aire: 14086655,
    celeste: 9427199,
    oro: 16766067,
    blanco: 16777215,
    hoja: 7328602,
    hojaClara: 13170074,
    liana: 4169274
  },
  zt = 22,
  // Bind: each coil around the trapped one is two pieces of chain, its back half behind the sprite and its front half before it
  VUELTA = 12,
  // Who draws the chains of each trapped one: hit again while still held, the same chains stay until the hold ends
  encadenados = new WeakMap,
  Bt = {
    base: 6.2,
    punta: .7,
    onda: 7,
    arco: .16,
    enrosca: 1.5,
    ventosas: 9,
    abulta: .18
  },
  Vt = .3,
  // Moves that push with two open palms (dibujarPalmas)
  PALMAS = new Set([`strength`, `astonish`, `pursuit`]),
  // Leech Life's needle: Pin Missile's, this many times bigger
  AGUIJON = 1.6,
  // Covet's aura: white as Double-Edge's, the tail of its comet (tailMin / tailMax) and its fade
  AURA_ANTOJO = {
    tinte: 16777215,
    cola: [1.6, 4.2],
    apaga: .25
  },
  // Slam's lash: Feint Attack's sizes and fade (feint-attack.js)
  AZOTE = {
    tam: 2.2 * .8,
    uv: 1.45,
    apaga: .24,
    adelante: .35
  },
  Ht = class extends E {
    estilo;
    propio;
    e;
    punta;
    brillo;
    liana;
    bandas = [];
    envuelto = null;
    mano;
    alasDeViento;
    bofeton;
    cuerno = null;
    palmas = null;
    puno = null;
    azote = null;
    aura = null;
    aguijon = null;
    auraHasta = null;
    azoteDesde = null;
    azoteEn = null;
    azoteBarre = 0;
    bofetonVivo = !1;
    accAura = 0;
    accAnillo = 0;
    envueltoDesde = 0;
    altura = 14;
    finEn = null;
    acc = 0;
    desaplastado = !1;
    constructor(e, t) {
      super(e, t), this.estilo = Rt[t.move.id] ?? `cuerpo`, this.propio = gt[t.move.id] ?? At[t.move.id], this.e = S[t.move.id] ?? x;
      let n = y();
      if (this.punta = this.pieza(T(this.estilo === `pico` ? n.streak : n.glow, this.propio?.punta ?? luzDeTipo[t.move.id]?.[0] ?? (this.estilo === `liana` ? Z.hojaClara : this.estilo === `ala` ? Z.aire : Z.crema))), this.brillo = this.pieza(T(n.spark, this.propio?.brilloPunta ?? luzDeTipo[t.move.id]?.[1] ?? Z.blanco)), this.propio?.mezcla && (this.punta.blendMode = this.brillo.blendMode = this.propio.mezcla), this.liana = this.estilo === `liana` ? this.pieza(new Ie(zt, 0)) : null, this.liana && e.fx.world.addChild(this.liana.mesh), this.mano = t.move.id === `karate-chop` ? this.pieza(new Mt(e, t, this.e.carga)) : null, this.alasDeViento = this.estilo === `ala` ? this.pieza(new Nt(e, t, this.e.carga, e.fx.world)) : null, this.bofeton = t.move.id === `assurance` ? this.pieza(new Lt(this.caster.container.parent ?? e.fx.world, `siniestra`)) : t.move.id === `covet` ? this.pieza(new Lt(this.caster.container.parent ?? e.fx.world)) : null, this.estilo === `atadura`)
        for (let e = 0; e < 6; e++) this.bandas.push(this.pieza(new ChainRibbon(VUELTA)));
      // Horn Attack: the horn of Megahorn (megahorn-art.js) in Normal colors instead of the light at the tip
      t.move.id === `horn-attack` && (this.cuerno = this.pieza(new Cuerno(void 0, estiloCuernoNormal)), e.fx.world.addChild(this.cuerno.mesh));
      // Pound: Mega Punch's fist (superpower-art.js) in Normal colors and smaller, instead of the light at the tip
      t.move.id === `pound` && (this.puno = this.pieza(new PunoKi(void 0, rampaNormal)), e.fx.world.addChild(this.puno.mesh));
      // Strength, Astonish and Pursuit: two open palms pushing forward instead of the light at the tip, drawn like the
      // ki fists in the type's color (Normal: the same cream as the Normal punches)
      if (PALMAS.has(t.move.id)) {
        let { tipo } = t.move,
          rampa = tipo === `normal` ? rampaNormal : rampaDeColor(coloresTipo[tipo] ?? coloresTipo.normal);
        this.palmas = [this.pieza(new PalmaKi(void 0, rampa)), this.pieza(new PalmaKi(void 0, rampa))], e.fx.world.addChild(...this.palmas.map(p => p.mesh))
      }
      // Leech Life: Pin Missile's needle (spikes-shared.js) held at the tip, inside its green light
      t.move.id === `leech-life` && (this.aguijon = this.pieza(new Lienzo()), e.fx.world.addChild(this.aguijon));
      // Covet: Double-Edge's charge aura (double-edge-shared.js), white as Double-Edge's, instead of the light at the tip
      t.move.id === `covet` && (this.aura = this.pieza(new AuraEmbestida(e.fx.world, AURA_ANTOJO.tinte)));
      // Slam: Feint Attack's upward lash (lash-art.js) in white instead of the light at the tip
      t.move.id === `slam` && (this.azote = this.pieza(new Azote(!0)), e.fx.world.addChild(this.azote.mesh));
      e.fx.world.addChild(this.punta, this.brillo, ...this.bandas.map(e => e.mesh))
    }
    alFase(e) {
      this.regla.move.id === `stomp` && (e.nombre === `golpe` && e.en || e.nombre === `fallo`) && this.barridoPisoton(e.nombre === `golpe` ? e.en : null);
      e.nombre === `golpe` && e.en ? this.golpe(e.en, e.a, e.dano) : e.nombre === `fallo` ? this.fallo() : e.nombre === `ahogo` && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      t.fase !== `charge` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX), t.fase === `charge` ? this.carga() : t.fase === `lunge` ? this.zancada(e) : this.apagarPunta(), this.liana && this.dibujarLiana(), this.azote && this.dibujarAzote(), this.aura && this.dibujarAura(), this.actualizarPiezas(e), this.dibujarEnvoltura(), t.fase === `done` && this.finEn === null && (this.finEn = this.time), !this.desaplastado && (t.fase === `done` || t.fase === `recover` || t.fase === `lunge`) && (this.desaplastado = !0, this.caster.setSquash(1));
      let n = this.envuelto !== null;
      return this.finEn !== null && !n && this.time - this.finEn >= Vt && this.piezasTerminaron()
    }
    actualizarPiezas(e) {
      this.mano?.update(e), this.alasDeViento?.update(e), this.bofetonVivo = this.bofeton?.update(e) ?? !1;
      let t = this.regla.fase;
      this.regla.move.id === `assurance` && (t === `charge` || t === `lunge`) && this.auraSiniestra(e)
    }
    piezasTerminaron() {
      return (this.mano?.termino ?? !0) && (this.alasDeViento?.termino ?? !0) && !this.bofetonVivo && (!this.azote || this.azoteDesde !== null && this.time - this.azoteDesde >= AZOTE.apaga) && (!this.aura || this.auraHasta !== null && this.time - this.auraHasta >= AURA_ANTOJO.apaga)
    }
    auraSiniestra(e) {
      if (!this.caster.isAlive) return;
      let t = this.caster.spriteScreenCenter,
        n = this.caster.feetScreenPoint,
        r = this.caster.depthScale || 1,
        i = this.ctx.fx;
      for (this.accAura += e * 110; this.accAura >= 1;) {
        --this.accAura;
        let e = C(0, Math.PI * 2),
          a = C(10, 22),
          o = C(0, 1);
        o < .55 ? Me(i, t.x + Math.cos(e) * a * r, t.y + Math.sin(e) * a * .8 * r, r, {
          n: 1,
          tinte: o < .35 ? 786964 : 3805792,
          alfa: .7,
          tam: .6,
          vel: 18,
          vida: .6
        }) : o < .85 ? je(i, t.x + Math.cos(e) * a * r, t.y + Math.sin(e) * a * .6 * r, r, {
          tinte: o < .7 ? 1705e3 : 5905040,
          luz: 10117344,
          tam: .26,
          vida: .45,
          sube: 1.6
        }) : Me(i, n.x + C(-14, 14) * r, n.y + C(-2, 2) * r, r, {
          n: 1,
          tinte: 655632,
          alfa: .65,
          tam: .55,
          vel: 8,
          vida: .7
        })
      }
      this.accAnillo += e, this.accAnillo >= .14 && (this.accAnillo -= .14, Ne(i, t.x, t.y, r, {
        tinte: 2754628,
        desde: 1.4,
        hasta: .4,
        vida: .18,
        alfa: .55,
        normal: !0
      }))
    }
    puntaEnPantalla(e) {
      let t = this.regla,
        n = t.fase === `charge` ? this.caster.pos : t.origen,
        r = ve(this.e, n, t.dir, t.alcance, e),
        i = s(r.punta.x, r.punta.z, this.ctx.fx.camX);
      return {
        x: i.sx,
        y: i.sy - this.altura * i.scale,
        s: i.scale,
        cuerpo: r.cuerpo,
        mundo: r.punta
      }
    }
    carga() {
      let e = g(this.time, 0, this.e.carga);
      this.altura = w(this.caster, this.regla.dir, this.ctx.fx.camX).altura * (this.estilo === `cuerpo` || this.estilo === `atadura` ? .6 : .9), this.estilo === `cuerpo` && this.caster.setSquash(1 - .12 * _(e), 1 + .08 * _(e));
      let t = this.puntaEnPantalla(0);
      this.ponerPunta(t.x, t.y, t.s, .35 + .65 * e, this.estilo === `pico` ? .8 : .5)
    }
    zancada(e) {
      let t = this.puntaEnPantalla(this.regla.k);
      for (this.ponerPunta(t.x, t.y, t.s, 1, 1), this.acc += e * (this.propio?.estelaPorSegundo ?? (this.estilo === `cuerpo` ? 70 : 50)); this.acc >= 1;) --this.acc, this.rayaDeVelocidad(t.s)
    }
    ponerPunta(e, t, n, r, i) {
      let a = this.anguloEnPantalla(),
        o = this.estilo === `cuerpo` || this.estilo === `atadura` ? .45 : .22;
      this.punta.visible = this.estilo !== `liana`, this.punta.position.set(e, t), this.punta.rotation = a, this.punta.scale.set(o * n * r * (this.estilo === `pico` ? 2.2 : 1), o * n * r * (this.estilo === `pico` ? .5 : 1)), this.punta.alpha = (this.estilo === `cuerpo` ? .35 : .8) * i, this.brillo.visible = !0, this.brillo.position.set(e, t), this.brillo.rotation = this.time * 9, this.brillo.scale.set(.22 * n * r), this.brillo.alpha = i * (.7 + .3 * Math.sin(this.time * 50)), (this.azote || this.aura) && (this.punta.visible = this.brillo.visible = !1), this.aguijon && this.dibujarAguijon(e, t, n, r, i), this.cuerno && this.dibujarCuerno(e, t, n, r, i), this.palmas && this.dibujarPalmas(e, t, n, r, i), this.puno && this.dibujarPuno(e, t, n, r, i)
    }
    // The lash sweeps with the lunge (its progress k), at the tip, and stays where the lunge ended while it fades
    dibujarAzote() {
      let t = this.regla;
      if (t.fase === `charge`) return this.azote.hide();
      t.fase === `lunge` ? (this.azoteEn = this.centroAzote(t.k), this.azoteBarre = t.k) : (this.azoteBarre = 1, this.azoteDesde ??= this.time);
      let n = this.azoteBarre,
        r = this.azoteDesde === null ? 0 : g(this.time - this.azoteDesde, 0, AZOTE.apaga),
        i = this.azoteEn;
      if (r >= 1 || !i) return this.azote.hide();
      let a = ejeEnPantalla(this.caster, t.dir, this.ctx.fx.camX),
        o = 14 * i.s * AZOTE.tam;
      this.azote.dibujar({
        cx: i.x,
        cy: i.y,
        ax: a.x,
        ay: a.y,
        halfAlong: o * Math.max(.55, Math.min(1, a.foreshorten)),
        halfAcross: o,
        uv: AZOTE.uv
      }, this.time, (1 - r) * (1 - r));
      let c = this.azote.uni;
      c.uSweep = n + .25 * r, c.uUp = a.x >= 0 ? -1 : 1, c.uHit = 0, this.azote.mesh.zIndex = Math.max(this.caster.container.zIndex, -i.mundo.z) + .002
    }
    // Pointing where the attack goes, shortened by the perspective; it grows during the charge
    dibujarAguijon(x, y, esc, crece, alfa) {
      let e = ejeEnPantalla(this.caster, this.regla.dir, this.ctx.fx.camX),
        f = Math.max(.35, Math.min(1, e.foreshorten)),
        g = this.aguijon;
      // the green light around the whole needle (an aura), the spark at half
      this.punta.scale.set(this.punta.scale.x * 1.3), this.brillo.alpha *= .5;
      g.clear(), dibujarPunta(g, x, y, e.x * f, e.y * f, esc * AGUIJON * (.5 + .5 * crece), estilosPunta.aguja), g.alpha = Math.min(1, alfa * 1.6), g.zIndex = this.caster.container.zIndex + .002
    }
    // As Double-Edge's (double-edge-shared.js updateCharge / updateRush): it gathers in the charge, stretches in the
    // lunge and fades after it
    dibujarAura() {
      let t = this.regla,
        a = AURA_ANTOJO,
        o;
      if (t.fase === `charge`) {
        let e = g(this.time, 0, this.e.carga);
        o = {
          escala: .6 + .45 * e,
          shock: 0,
          alpha: Math.min(1, e * 2.2),
          boost: .15 * e,
          stretch: 0,
          tail: a.cola[0]
        }
      } else if (t.fase === `lunge`) o = {
        escala: 1,
        shock: Math.min(1, t.k * 4),
        alpha: 1,
        boost: 0,
        stretch: .25 + .75 * Math.min(1, t.k * 4),
        tail: a.cola[0] + (a.cola[1] - a.cola[0]) * t.k
      };
      else {
        this.auraHasta ??= this.time;
        let e = 1 - g(this.time - this.auraHasta, 0, a.apaga);
        o = {
          escala: 1,
          shock: e,
          alpha: e * e,
          boost: 0,
          stretch: e,
          tail: a.cola[1]
        }
      }
      this.aura.draw(this.ctx, this.caster, t.dir, {
        ...o,
        centro: this.caster.bodyScreenPoint,
        time: this.time
      })
    }
    // Close to the body, as Feint Attack's lash wraps its target: a little ahead of the body, short of the tip
    centroAzote(k) {
      let e = this.puntaEnPantalla(k),
        t = s(e.cuerpo.x, e.cuerpo.z, this.ctx.fx.camX),
        n = t.sy - this.altura * t.scale;
      return {
        ...e,
        x: t.sx + (e.x - t.sx) * AZOTE.adelante,
        y: n + (e.y - n) * AZOTE.adelante,
        mundo: e.cuerpo
      }
    }
    apagarPunta() {
      this.punta.visible = !1, this.brillo.visible = !1, this.cuerno?.hide(), this.puno?.hide(), this.aguijon?.clear();
      for (let e of this.palmas ?? []) e.hide()
    }
    // The horn comes out of the same point as Megahorn's (megahorn.js hornBase), pointing where the attack goes; it grows
    // during the charge
    dibujarCuerno(x, y, s, crece, alfa) {
      let e = ejeEnPantalla(this.caster, this.regla.dir, this.ctx.fx.camX),
        c = cuerpoVisible(this.caster),
        d = medidasCuerpo(this.caster).hw * .35 * Math.max(.5, Math.min(1, e.foreshorten));
      this.punta.visible = !1, this.brillo.alpha *= .5, this.cuerno.draw({
        cx: c.x + e.x * d,
        cy: c.top + (c.feet - c.top) * .3 + e.y * d,
        axisX: e.x,
        axisY: e.y,
        unit: s,
        foreshorten: e.foreshorten,
        grow: .62 * Math.max(.05, crece),
        bend: curvaCuerno(e.x, e.y),
        hit: 0,
        time: this.time,
        alpha: Math.min(1, alfa * 1.4)
      }), this.cuerno.mesh.zIndex = this.caster.container.zIndex + .002
    }
    // The fist at the tip (x, y), facing where the attack goes (same frame as elemental-punch.js fistAt)
    dibujarPuno(x, y, esc, crece, alfa) {
      let c = this.caster.pos,
        d = this.regla.dir,
        camX = this.ctx.fx.camX,
        o = s(c.x, c.z, camX),
        q = s(c.x + d.x, c.z + d.z, camX),
        dx = q.sx - o.sx;
      this.punta.visible = !1, this.brillo.alpha *= .4, this.puno.draw({
        x,
        y,
        radius: 9 * esc * (.6 + .4 * crece),
        ejes: ejesPuno(dx, q.sy - o.sy, o.scale, d.z),
        mirror: dx < 0 ? -1 : 1,
        power: 1,
        smear: 0,
        burst: 0,
        heat: .5,
        time: this.time,
        alpha: Math.min(1, alfa * 1.6)
      }), this.puno.mesh.zIndex = this.caster.container.zIndex + .002
    }
    // Both palms ahead of the body, one at each side of it in the arena, fingers up and the palm facing the push: seen
    // from the side they are edge-on (with some thickness), pushing towards the camera or away the whole palm shows
    dibujarPalmas(x, y, esc, crece, alfa) {
      let c = this.caster.pos,
        d = this.regla.dir,
        camX = this.ctx.fx.camX,
        o = s(c.x, c.z, camX),
        lado = d.x >= 0 ? 1 : -1,
        f = Math.min(1, Math.max(0, (Math.abs(d.z) - .55) / .4)),
        ejes = {
          u: {
            x: lado,
            y: 0
          },
          n: {
            x: 0,
            y: 1
          },
          acorte: 1,
          frente: f * f * (3 - 2 * f)
        };
      let q = [-1, 1].map(k => s(c.x + d.x * 6 * crece - d.z * k * 9, c.z + d.z * 6 * crece + d.x * k * 9, camX));
      this.punta.visible = !1, this.brillo.visible = !1, this.palmas.forEach((p, i) => {
        let a = q[i],
          // The thumb always points to the other hand; side-on they overlap and it points forward
          dx = q[1 - i].sx - a.sx,
          pulgar = Math.abs(dx) > 1 ? Math.sign(dx) : lado;
        p.draw({
          x: x + a.sx - o.sx,
          y: y + a.sy - o.sy,
          radius: 11 * esc * (.55 + .45 * crece),
          ejes,
          mirror: pulgar,
          power: 1,
          smear: 0,
          burst: 0,
          heat: d.z > .3 ? .2 : .5,
          time: this.time,
          alpha: Math.min(1, alfa * 1.6)
        }), p.mesh.zIndex = this.caster.container.zIndex + (a.sy > o.sy ? .002 : .001)
      })
    }
    anguloEnPantalla() {
      let e = this.caster.pos,
        t = this.regla.dir,
        n = s(e.x, e.z, this.ctx.fx.camX),
        r = s(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
    rayaDeVelocidad(e) {
      let t = y(),
        n = this.anguloEnPantalla(),
        r = this.caster.spriteScreenCenter,
        i = C(-1, 1) * 14 * e;
      this.estilo !== `liana` && (this.propio ? this.propio.estela(this.ctx.fx, r.x, r.y, e, n) : this.estilo === `ala` ? this.alas(this.caster.bodyScreenPoint.x, r.y, e, n) : (this.ctx.fx.particles.spawn({
        texture: t.streak,
        x: r.x - Math.sin(n) * i,
        y: r.y + Math.cos(n) * i,
        vx: -Math.cos(n) * 260 * e,
        vy: -Math.sin(n) * 260 * e,
        drag: 6,
        life: .14,
        scaleFrom: .3 * e,
        scaleTo: .06 * e,
        alphaFrom: .7,
        alphaTo: 0,
        tint: this.estilo === `pico` ? Z.oro : Z.crema,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.6,
        depthScale: e
      }), this.estilo === `cuerpo` && Math.random() < .4 && this.polvo(this.caster.feetScreenPoint.x, this.caster.feetScreenPoint.y, e, 1, .35)))
    }
    dondeRevienta(e, t, n, r) {
      let i = this.propio?.donde ?? `punta`;
      if (!r || i === `punta`) return {
        x: e,
        y: t
      };
      if (i === `rival`) return {
        x: r.feetScreenPoint.x,
        y: r.feetScreenPoint.y - 12 * n
      };
      let a = r.bodyScreenPoint;
      return {
        x: (e + a.x) / 2,
        y: (t + a.y) / 2
      }
    }
    golpePropio(e, t, n, r, i, a) {
      let o = this.dondeRevienta(t, n, r, a);
      this.bofeton?.pegar(0, o.x, o.y, r, (a ?? this.caster).container.zIndex, this.caster.spriteScreenCenter), e.golpe(this.ctx.fx, o.x, o.y, r, i), a && a.flashTint(e.tinte, .14)
    }
    golpe(e, t, n) {
      let r = s(e.x, e.z, this.ctx.fx.camX),
        i = r.sx,
        a = r.sy - this.altura * r.scale,
        o = r.scale,
        c = this.anguloEnPantalla(),
        l = y(),
        u = this.ctx.fx;
      if (this.propio) {
        this.golpePropio(this.propio, i, a, o, c, t);
        return
      }
      this.bofeton?.pegar(0, i, a, o, (t ?? this.caster).container.zIndex, this.caster.spriteScreenCenter);
      let d = this.estilo === `cuerpo` ? 1 : .7,
        f = this.estilo === `ala` ? Z.celeste : Z.oro;
      u.particles.spawn({
        texture: l.ring,
        x: i,
        y: a,
        life: .24,
        scaleFrom: .15 * o,
        scaleTo: .9 * o * d,
        alphaFrom: .9,
        alphaTo: 0,
        tint: Z.crema,
        blend: `add`,
        depthScale: o
      }), u.particles.spawn({
        texture: l.glow,
        x: i,
        y: a,
        life: .16,
        scaleFrom: .7 * o * d,
        scaleTo: .2 * o,
        alphaFrom: .8,
        alphaTo: 0,
        tint: f,
        blend: `add`,
        depthScale: o
      });
      for (let e = 0; e < (this.estilo === `pico` ? 8 : 12); e++) {
        let t = c + C(-1.2, 1.2),
          n = C(120, 300) * o;
        u.particles.spawn({
          texture: l.streak,
          x: i,
          y: a,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          drag: 5,
          life: .18,
          scaleFrom: .24 * o,
          scaleTo: .04 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 2 ? Z.blanco : f,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: o
        })
      }
      this.estilo === `liana` && this.hojas(i, a, o, 10), this.estilo === `ala` && (this.alasDeViento?.cerrar(), this.rafagaDeAlas(i, a, o, c)), (this.estilo === `cuerpo` || this.estilo === `atadura`) && this.polvo(i, r.sy, o, 5, .5), u.shake(this.estilo === `cuerpo` ? 3 : 1.8, .1), t && t.flashTint(Z.crema, .12), this.estilo === `atadura` && t && (n ?? 0) > 0 && t.isRooted && encadenados.get(t)?.envuelto !== t && (encadenados.set(t, this), this.envuelto = t, this.envueltoDesde = this.time, (t.container.parent ?? this.ctx.fx.world).addChild(...this.bandas.map(o => o.mesh)))
    }
    alas(e, t, n, r) {
      let i = y();
      for (let a of [-1, 1]) {
        let o = r + Math.PI - a * C(.35, .6),
          s = a * C(10, 22) * n;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: e - Math.sin(r) * s,
          y: t + Math.cos(r) * s,
          vx: Math.cos(o) * 300 * n,
          vy: Math.sin(o) * 300 * n,
          drag: 7,
          life: .16,
          scaleFrom: .34 * n,
          scaleTo: .05 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .5 ? Z.aire : Z.celeste,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: n
        })
      }
    }
    rafagaDeAlas(e, t, n, r) {
      let i = y();
      for (let a of [-1, 1])
        for (let o = 0; o < 5; o++) {
          let s = r + a * C(.9, 1.5),
            c = C(18, 30) * n,
            l = s + Math.PI;
          this.ctx.fx.particles.spawn({
            texture: i.streak,
            x: e + Math.cos(s) * c,
            y: t + Math.sin(s) * c,
            vx: Math.cos(l) * 340 * n,
            vy: Math.sin(l) * 340 * n,
            drag: 8,
            life: .14,
            scaleFrom: .3 * n,
            scaleTo: .05 * n,
            alphaFrom: .9,
            alphaTo: 0,
            tint: o % 2 ? Z.blanco : Z.celeste,
            blend: `add`,
            faceVelocity: !0,
            stretch: 2.8,
            depthScale: n
          })
        }
      this.ctx.fx.particles.spawn({
        texture: i.ring,
        x: e,
        y: t,
        life: .3,
        scaleFrom: .2 * n,
        scaleTo: 1.1 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: Z.aire,
        blend: `add`,
        depthScale: n
      })
    }
    // Stomp: the white sweep on the floor that Low Kick used to have (_t without its hit part), where it lands
    barridoPisoton(en) {
      let c = this.caster.pos,
        d = this.regla.dir,
        p = en ?? {
          x: c.x + d.x * 20,
          z: c.z + d.z * 20
        },
        q = s(p.x, p.z, this.ctx.fx.camX);
      _t(this.ctx.fx, q.sx, q.sy, q.scale, d.x >= 0 ? 0 : Math.PI, !1)
    }
    fallo() {
      let e = this.puntaEnPantalla(this.regla.k);
      this.estilo === `liana` ? this.hojas(e.x, e.y, e.s, 4) : this.polvo(this.caster.feetScreenPoint.x, this.caster.feetScreenPoint.y, e.s, 3, .4)
    }
    polvo(e, t, n, r, i) {
      let a = y();
      for (let o = 0; o < r; o++) this.ctx.fx.smoke.spawn({
        texture: a.puff,
        x: e + C(-8, 8) * n,
        y: t + C(-3, 3) * n,
        vx: C(-50, 50) * n,
        vy: C(-30, -6) * n,
        drag: 2,
        life: C(.35, .6),
        scaleFrom: .14 * n,
        scaleTo: .42 * n,
        alphaFrom: i,
        alphaTo: 0,
        tint: Z.polvo,
        rotation: Math.random() * 6.28,
        depthScale: n
      })
    }
    hojas(e, t, n, r) {
      let i = y();
      for (let a = 0; a < r; a++) {
        let r = C(0, Math.PI * 2),
          o = C(40, 140) * n;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: e,
          y: t,
          vx: Math.cos(r) * o,
          vy: Math.sin(r) * o - 40 * n,
          gravity: 220 * n,
          drag: 2,
          life: C(.4, .7),
          scaleFrom: .16 * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a % 2 ? Z.hoja : Z.hojaClara,
          rotation: r,
          rotationSpeed: C(-8, 8),
          stretch: 1.3,
          depthScale: n
        })
      }
    }
    dibujarLiana() {
      let e = this.liana;
      if (!e) return;
      let t = this.regla,
        n = t.fase === `charge` ? 0 : t.k,
        r = 1;
      if (t.fase === `recover` || t.fase === `done`) {
        let e = Math.min(1, t.fase === `done` ? 1 : t.tFase / Math.max(.05, this.e.recuperaGolpe));
        n *= 1 - _(e), r = 1 - e
      }
      if (r <= .02 || t.fase === `charge` && this.time < this.e.carga * .3) return e.hide();
      let {
        boca: i
      } = w(this.caster, t.dir, this.ctx.fx.camX), a = s(i.x, i.z, this.ctx.fx.camX), o = this.puntaEnPantalla(Math.max(.02, n)), c = a.sx, l = a.sy - this.altura * a.scale, u = Math.hypot(o.x - c, o.y - l) || 1, d = -(o.y - l) / u, f = (o.x - c) / u, p = [], m = t.fase === `stuck` ? .25 : 1, h = Bt, ee = Math.sin(this.time * 6) * h.arco * u * m, g = h.enrosca * m * (.6 + .4 * Math.sin(this.time * 9)), te = (o.x - c) / u, v = (o.y - l) / u;
      for (let e = 0; e < zt; e++) {
        let t = e / 21,
          n = Math.sin(t * Math.PI * .9) * t * Math.sin(this.time * 20 - t * 9) * h.onda * o.s * m,
          r = Math.sin(t * Math.PI) * ee,
          i = Math.max(0, (t - .78) / .22),
          a = i * i * g * 10 * o.s * Math.sign(ee || 1),
          s = i * i * i * g * 6 * o.s,
          u = h.base + (h.punta - h.base) * t ** .8,
          _ = 1 + h.abulta * Math.max(0, Math.sin(t * Math.PI * 2 * h.ventosas)) * (1 - t);
        p.push({
          x: c + (o.x - c) * t + d * (n + r + a) - te * s,
          y: l + (o.y - l) * t + f * (n + r + a) - v * s,
          hw: u * _ * o.s,
          u: t
        })
      }
      e.draw(p, {
        time: this.time,
        alpha: r,
        aspect: u / (6 * o.s)
      })
    }
    dibujarEnvoltura() {
      let e = this.envuelto;
      if (!e) return;
      // What is left of the hold itself, not this drawing's own clock (it runs faster on screens of more than 60 Hz)
      if (!(e.isAlive && !e.isRetired && e.isRooted)) {
        for (let e of this.bandas) e.hide();
        this.envuelto = null, this.finEn ??= this.time;
        return
      }
      let t = e.feetScreenPoint,
        n = e.depthScale || 1,
        r = Math.max(Ae(e) * n, (t.y - e.barScreenAnchor.y) * .85),
        i = Math.max(20 * n, r * .75),
        grosor = 2.8 * n,
        // Half a turn of a full coil: the links do not change size while it grows
        medio = Math.PI * (3 * i * .92 - Math.sqrt(i * i * (3 * .7 + .22) * (.7 + 3 * .22))) / 2,
        // They climb from the ground one after another (the lowest first) and, before the hold ends, go back down
        // into it (the highest first): each coil's f goes 0 → 1 → 0
        entra = Math.min(1, (this.time - this.envueltoDesde) / .7),
        sale = Math.max(0, 1 - e.raizRestante / .6),
        suave = e => e * e * (3 - 2 * e);
      // 3 turns of chain up the body
      this.bandas.forEach((o, s) => {
        let vuelta = s >> 1,
          frente = s & 1,
          f = suave(Math.min(1, Math.max(0, (entra - vuelta * .2) / .6))) * (1 - suave(Math.min(1, Math.max(0, (sale - (2 - vuelta) * .2) / .6))));
        if (f <= .01) return void o.hide();
        let c = this.time * 4 + vuelta * 2.1,
          rx = i * .72 * (.95 + .05 * Math.cos(c)) * (.88 + .12 * f),
          ry = i * .22 * (.88 + .12 * f),
          // The first turn lies on the ground, around its feet
          cy = t.y - r * (.05 + .16 * vuelta) * f + Math.sin(c) * 1.2 * n * f,
          sube = r * .1 * f,
          p = [];
        for (let k = 0; k < VUELTA; k++) {
          // Both halves go a little past the sides, where they meet
          let u = k / (VUELTA - 1) * 1.08 - .04,
            th = Math.PI * (frente ? u : 2 - u);
          p.push({
            x: t.x + Math.cos(th) * rx,
            y: cy + Math.sin(th) * ry - (1 - Math.cos(th)) / 2 * sube,
            hw: grosor,
            u
          })
        }
        o.draw(p, {
          alpha: Math.min(1, f * 2),
          shade: frente ? 1 : .68,
          length: medio / grosor
        }), o.mesh.zIndex = e.container.zIndex + (frente ? .002 : -.002)
      })
    }
  },
  Q = {
    tajos: 3,
    separacion: 7,
    largo: 30,
    vida: .13,
    colores: [16777215, 16773577, 16767400]
  },
  Ut = [16773577, 16767400, 16756848, 16747085, 16738877],
  Wt = .25,
  $ = {
    nucleo: 16777215,
    calido: 16765066,
    fuego: 16751181,
    polvo: 14271392
  };

// oscuro (Thief): dark claws, drawn without adding light
function Gt(e, t, n, r, i, a, oscuro) {
  let o = y(),
    s = -Math.sin(i),
    c = Math.cos(i);
  for (let l = 0; l < Q.tajos; l++) {
    let u = (l - (Q.tajos - 1) / 2) * Q.separacion * r,
      d = t + s * u - Math.cos(i) * Q.largo * .5 * r,
      f = n + c * u - Math.sin(i) * Q.largo * .5 * r;
    e.particles.spawn({
      texture: o.streak,
      x: d,
      y: f,
      vx: Math.cos(i) * 420 * r,
      vy: Math.sin(i) * 420 * r,
      drag: 9,
      life: Q.vida,
      scaleFrom: .42 * r,
      scaleTo: .12 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: oscuro ? (l === 1 ? 2367775 : 4208950) : l === 1 ? Q.colores[0] : a,
      blend: oscuro ? `normal` : `add`,
      faceVelocity: !0,
      stretch: 3.4,
      depthScale: r
    })
  }
}

function Kt(e, t, n, r, i, a, o) {
  let s = y();
  for (let c = 0; c < o; c++) {
    let o = i + C(-1.4, 1.4),
      c = C(100, 240) * r;
    e.particles.spawn({
      texture: s.spark,
      x: t,
      y: n,
      vx: Math.cos(o) * c,
      vy: Math.sin(o) * c,
      drag: 5,
      life: .2,
      scaleFrom: .14 * r,
      scaleTo: .02 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: a,
      blend: `add`,
      depthScale: r
    })
  }
}

function qt(e, t, n, r, i, a) {
  let o = y();
  e.particles.spawn({
    texture: o.glow,
    x: t,
    y: n,
    life: .14,
    scaleFrom: .8 * r * a,
    scaleTo: .2 * r,
    alphaFrom: .9,
    alphaTo: 0,
    tint: $.calido,
    blend: `add`,
    depthScale: r
  }), e.particles.spawn({
    texture: o.spark,
    x: t,
    y: n,
    life: .12,
    scaleFrom: .7 * r * a,
    scaleTo: .1 * r,
    alphaFrom: 1,
    alphaTo: 0,
    tint: $.nucleo,
    blend: `add`,
    rotation: C(0, 6.28),
    depthScale: r
  }), e.particles.spawn({
    texture: o.ring,
    x: t,
    y: n,
    life: .26,
    scaleFrom: .15 * r,
    scaleTo: 1.05 * r * a,
    alphaFrom: .85,
    alphaTo: 0,
    tint: $.calido,
    blend: `add`,
    depthScale: r
  });
  for (let s = 0; s < 9; s++) {
    let c = i + C(-.8, .8),
      l = C(180, 360) * r * a;
    e.particles.spawn({
      texture: o.streak,
      x: t,
      y: n,
      vx: Math.cos(c) * l,
      vy: Math.sin(c) * l,
      drag: 6,
      life: .16,
      scaleFrom: .28 * r,
      scaleTo: .04 * r,
      alphaFrom: 1,
      alphaTo: 0,
      tint: s % 3 == 0 ? $.fuego : $.nucleo,
      blend: `add`,
      faceVelocity: !0,
      stretch: 2.8,
      depthScale: r
    })
  }
}

function Jt(e, t, n, r) {
  let i = y();
  for (let a = 0; a < 3; a++) e.smoke.spawn({
    texture: i.puff,
    x: t + C(-8, 8) * r,
    y: n + C(-2, 2) * r,
    vx: C(-50, 50) * r,
    vy: C(-24, -6) * r,
    drag: 2,
    life: C(.3, .5),
    scaleFrom: .1 * r,
    scaleTo: .32 * r,
    alphaFrom: .4,
    alphaTo: 0,
    tint: $.polvo,
    rotation: C(0, 6.28),
    rotationSpeed: C(-1, 1),
    depthScale: r
  })
}
// Kicks of this rule that play the sprite's kick animation: one spin per kick, from the end of the wind-up,
// ending a little before the next kick so the last frame (facing forward) shows
var PATADAS_CON_ANIM = new Set([`double-kick`, `low-kick`, `mega-kick`]),
  INICIO_GIRO = .43,
  // Mega Kick holds Blaze Kick's frame (fan.js): turned, the foot back
  CUADRO_PATADA = {
    "mega-kick": .62
  };
// Kicks that sweep Triple Kick's red arc (kick-arc.js) around the kicker: the look of each arc, in order
var ARCOS_PATADA = {
  "double-kick": [patadasArco[1], patadasArco[2]],
  // Low Kick: a single arc, low, at the height of the feet
  "low-kick": [{
    ...patadasArco[1],
    altura: .16
  }]
};
var Yt = class extends E {
    finEn = null;
    bofetones;
    arcos = [];
    medialuna = null;
    barridaEn = -1;
    constructor(e, t) {
      super(e, t), this.bofetones = t.move.id === `double-slap` || t.move.id === `flail` ? this.pieza(new Lt(this.caster.container.parent ?? e.fx.world)) : null;
      let host = this.caster.container.parent ?? e.fx.world;
      // Mega Kick: Blaze Kick's crescent (kick-crescent.js) in Normal colors
      t.move.id === `mega-kick` && (this.medialuna = this.pieza(new Medialuna(void 0, !0)), host.addChild(this.medialuna.mesh));
      for (let estilo of ARCOS_PATADA[t.move.id] ?? []) {
        let atras = this.pieza(new ArcoPatada(-1)),
          adelante = this.pieza(new ArcoPatada(1));
        host.addChild(atras.mesh, adelante.mesh), this.arcos.push({
          estilo,
          desde: -1,
          atras,
          adelante
        })
      }
    }
    // Same plane as Blaze Kick's crescent (blaze-kick.js plano)
    planoMedialuna() {
      if (this.caster.isRetired && this.lastPlano) return this.lastPlano;
      let e = planoDeArco(this.caster.pos, this.regla.dir, Ae(this.caster) * medidasMedialuna.cadera * 2, this.ctx.fx.camX);
      return this.lastPlano = {
        ...e,
        escala: e.escala * (this.regla.rafaga.escala ?? 1)
      }, this.lastPlano
    }
    // One arc per kick the rule has thrown (hit or not)
    lanzarArcos() {
      for (let a of this.arcos) {
        if (this.arcos.indexOf(a) >= (this.regla.hechos ?? 0)) break;
        a.desde < 0 && (a.desde = this.time)
      }
    }
    // Same sweep as triple-kick.js (dibujarBarrida): from behind to where the kick goes, then it fades
    dibujarArco(e) {
      if (e.desde < 0) return !1;
      let t = this.time - e.desde,
        P = tiemposArco;
      if (t >= P.llega + P.apaga || this.caster.isRetired) return e.atras.hide(), e.adelante.hide(), !1;
      let n = e.estilo,
        r = { alcance: patadaJohto(0).alcance * (this.regla.rafaga.escala ?? 1) },
        a = this.ctx.fx.camX,
        o = this.caster.pos,
        d0 = this.regla.dir,
        c = s(o.x, o.z, a),
        d = c.scale,
        f = r.alcance * d,
        p = Math.max(f * .3, Math.abs(s(o.x, o.z + r.alcance, a).sy - c.sy)),
        h = c.sy - Ae(this.caster) * n.altura * d,
        g = s(o.x + d0.x * r.alcance, o.z + d0.z * r.alcance, a),
        ang = Math.atan2((g.sy - c.sy) / p, (g.sx - c.sx) / f),
        v = _(Math.min(1, t / P.llega)),
        C = {
          x: c.sx + (g.sx - c.sx) * adelanteArco,
          y: h + (g.sy - c.sy) * adelanteArco,
          rx: f,
          ry: p,
          head: ang - n.vuelta * (1 - v),
          largo: Math.max(.35, n.vuelta * v),
          grosor: n.grosor,
          fuerza: n.fuerza,
          time: this.time,
          alpha: t < P.llega ? 1 : 1 - _(Math.min(1, (t - P.llega) / P.apaga))
        };
      e.atras.draw(C), e.adelante.draw(C);
      let w = this.caster.container.zIndex;
      return e.atras.mesh.zIndex = w - .001, e.adelante.mesh.zIndex = w + .002, !0
    }
    alFase(e) {
      e.nombre === `zarpazo` && e.a ? this.zarpazo(e.a.pos, Ae(e.a) * .55, !0, e.a, e.a.container.zIndex) : e.nombre === `fallo` && e.en ? this.zarpazo(e.en, Ae(this.caster) * .55, !1, void 0, this.caster.container.zIndex) : e.nombre === `ahogo` && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.bofetones?.update(e) ?? !1;
      this.lanzarArcos();
      for (let e of this.arcos) t = this.dibujarArco(e) || t;
      this.medialuna && (this.barridaEn < 0 && (this.regla.hechos ?? 0) > 0 && (this.barridaEn = this.time), this.barridaEn >= 0 && (t = !!trazarMedialuna(this.medialuna, this.planoMedialuna(), this.time - this.barridaEn, this.time, this.regla.dir.z, this.caster.container.zIndex) || t));
      return this.finEn === null && this.regla.fase === `fin` && (this.finEn = this.time), this.finEn !== null && this.time - this.finEn >= Wt && !t
    }
    zarpazo(e, t, n, r, i) {
      // The marks grow with the fan (fanOf); a shorter one leaves the usual ones
      let a = s(e.x, e.z, this.ctx.fx.camX),
        o = a.scale * Math.max(1, this.regla.rafaga.escala ?? 1),
        c = a.sx,
        l = a.sy - t * a.scale,
        u = this.regla.hechos,
        d = this.regla.dir.x >= 0 ? 1 : -1,
        f = (u % 2 == 0 ? Math.PI * .3 : Math.PI * .7) * (d > 0 ? 1 : -1) + (d > 0 ? 0 : Math.PI);
      if (this.regla.move.id === `double-kick`) {
        this.patada(c, l, o, a.sy, n, r);
        return
      }
      let p = jt[this.regla.move.id === `flail` ? `double-slap` : this.regla.move.id];
      if (this.bofetones?.pegar(u, c, l, o, i, this.caster.spriteScreenCenter), p) {
        p.golpe(this.ctx.fx, c, l, o, this.anguloEnPantalla(), u, n), n && r?.flashTint(p.tinte, .1);
        return
      }
      let m = yt[this.regla.move.id];
      m === void 0 ? this.garras(c, l, o, f, u, n, r) : (this.regla.move.id === `low-kick` || this.regla.move.id === `mega-kick` ? _t(this.ctx.fx, c, a.sy, o, this.regla.dir.x >= 0 ? 0 : Math.PI, n, this.arcos.length > 0 || !!this.medialuna) : vt(this.ctx.fx, c, l, o, f, n), n && r?.flashTint(m, .1))
    }
    garras(e, t, n, r, i, a, o) {
      if (this.regla.move.id === `cut`) {
        let s = y();
        this.ctx.fx.particles.spawn({
          texture: s.streak,
          x: e,
          y: t,
          vx: Math.cos(r) * 420 * n,
          vy: Math.sin(r) * 420 * n,
          drag: 9,
          life: Q.vida,
          scaleFrom: .55 * n,
          scaleTo: .16 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          faceVelocity: !0,
          stretch: 4.2,
          depthScale: n
        }), a && this.ctx.fx.shake(1.4, .06);
        return
      }
      let s = this.regla.move.id === `fury-swipes`,
        c = s ? Ut[Math.min(i, Ut.length - 1)] ?? Ut[0] : Q.colores[1];
      Gt(this.ctx.fx, e, t, n, r, c, this.regla.move.id === `thief`), a && (Kt(this.ctx.fx, e, t, n, r, c, s ? 6 + i : 7), this.ctx.fx.particles.spawn({
        texture: y().glow,
        x: e,
        y: t,
        life: .12,
        scaleFrom: .5 * n,
        scaleTo: .15 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: c,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.shake(1.2 + (s ? i * .3 : .4), .06), o?.flashTint(c, .08))
    }
    anguloEnPantalla() {
      let e = this.caster.pos,
        t = this.regla.dir,
        n = s(e.x, e.z, this.ctx.fx.camX),
        r = s(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
    patada(e, t, n, r, i, a) {
      let o = this.regla.hechos,
        s = this.regla.dir.x >= 0 ? 0 : Math.PI,
        c = o % 2 == 0 ? 4 : -6;
      this.arcos.length || qt(this.ctx.fx, e, t + c * n, n, s, i ? o % 2 == 0 ? .85 : 1 : .55), Jt(this.ctx.fx, this.caster.feetScreenPoint.x, this.caster.feetScreenPoint.y, n), i && (Jt(this.ctx.fx, e, r, n), this.ctx.fx.shake(1.6 + o * .8, .07), a?.flashTint($.calido, .1))
    }
  },
  Xt = Ge.contacto,
  Zt = {
    growl: {
      stat: `ataque`,
      etapas: b.etapas
    },
    "tail-whip": {
      stat: `defensa`,
      etapas: b.etapas
    },
    leer: {
      stat: `defensa`,
      etapas: b.etapas
    },
    screech: {
      stat: `defensa`,
      etapas: -2
    },
    charm: {
      stat: `ataque`,
      etapas: -2
    },
    // Captivate: by sex, like Cute Charm (battle-passives.js bySex)
    captivate: {
      stat: `ataqueEspecial`,
      etapas: -2,
      sexo: !0,
      arco: CAPTIVATE_ARC
    },
    "sand-attack": {
      ceguera: 1
    },
    // Damaging cone: no stat change, the move's own damage + burn chance (see `alcanzar`)
    "scorching-sands": {
      dano: !0
    }
  },
  Qt = e => Zt[e] ?? Zt.growl;

function inStageCone(efecto, o, dir, radio, pos) {
  if (!efecto?.arco) return de(o, dir, radio, pos);
  let x = pos.x - o.x,
    z = pos.z - o.z,
    c = Math.hypot(x, z),
    l = Math.hypot(dir.x, dir.z) || 1;
  return c <= radio && (c < 1e-6 || (x * dir.x + z * dir.z) / (c * l) >= Math.cos(efecto.arco / 2))
}

// AI: a cone stat-drop move is wanted while the target's stat can still drop (it was > -2, so drops never stacked)
function $t(e, t) {
  let n = Qt(e);
  return `dano` in n ? !0 : `ceguera` in n ? t.menores.ceguera < f.max : t.stageOf(n.stat) > -6
}
var en = class extends We {
  origen;
  dir;
  radio;
  efecto;
  fase = `carga`;
  alcanzados = new Set;
  constructor(e, t, n, r) {
    super(e, t, n), this.origen = t.pos, this.dir = se(t.pos, r, o(t.direction)), this.radio = n.radio ?? 100, this.efecto = Qt(n.id), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Attack`, `Idle`)
  }
  get frente() {
    let e = Math.min(Math.max(0, this.t - b.carga), b.expansion);
    return this.radio * e / b.expansion
  }
  update(e) {
    if (this.t += e, this.fase === `carga`) {
      if (this.cortadoEnElAviso) return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0;
      if (this.t < b.carga) return !1;
      this.fase = `onda`, this.caster.isAlive && this.caster.playOnce(`Attack`, `Strike`, `Idle`), this.emitirFase(`onda`, {
        en: this.origen
      })
    }
    return this.fase === `onda` && (this.alcanzar(), this.t >= b.carga + b.expansion + e && (this.fase = `recupera`)), this.t >= Math.max(b.tomado, b.carga + b.expansion) && (this.fase = `fin`, this.liberar()), this.fase === `fin`
  }
  alcanzar() {
    let e = this.frente;
    for (let t of u(this.ctx, this.caster)) {
      if (t.isInvulnerable || this.alcanzados.has(t) || i(Xt, t.estado) === 0 || Math.hypot(t.x - this.origen.x, t.z - this.origen.z) > e || !inStageCone(this.efecto, this.origen, this.dir, this.radio, t.pos)) continue;
      if (this.efecto.sexo) {
        let sexResult = window.__PR_PASIVAS_COMBATE?.bySex?.(this.ctx, this.caster, t);
        if (sexResult !== !0) {
          this.alcanzados.add(t), sexResult === !1 && coneNoEffect(this.ctx, t);
          continue
        }
      }
      // Damaging cone (Scorching Sands): each foe caught by the expanding front takes the move damage once,
      // plus the burn chance from the rule's `quemar` (Sheer Force and co. already read it).
      if (`dano` in this.efecto) {
        this.alcanzados.add(t);
        let res = ne(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: Xt
        }, this.origen);
        // Burn chance from the rule: same roll as shot-rule, skipped by Sheer Force / Shield Dust via sinEfectoExtra.
        res && res.dano > 0 && (res.efectividad > 0 && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(this.caster, {
          moveId: this.move.id
        }, t) && r(this.move.quemar ?? 0, d(this.ctx).siguiente) && quemarCono(this.ctx, t), qe(this.ctx, this.caster, this.move), this.emitirFase(`baja`, {
          a: t,
          en: t.pos
        }));
        continue
      }
      this.alcanzados.add(t), t.__golpeador = this.caster, `ceguera` in this.efecto ? De(this.ctx, t, this.efecto.ceguera) : p(this.ctx, t, this.efecto.stat, this.efecto.etapas, b.segundos), t.__golpeador = null, this.emitirFase(`baja`, {
        a: t,
        en: t.pos
      })
    }
  }
};

// Low Kick: power from the foe's weight in battle (kg), like the official games: 20 under 10 kg ... 120 from 200 kg
var PODER_POR_PESO = [[10, 20], [25, 40], [50, 60], [100, 80], [200, 100]];

function poderPorPeso(caster, rival) {
  let kg = window.__PR_PASIVAS_COMBATE?.pesoKg?.(rival, caster) ?? 0;
  for (let [hasta, poder] of PODER_POR_PESO) if (kg < hasta) return poder;
  return 120
}

function tn(e) {
  if (xe(e)) return {
    rafaga: he,
    golpes: e => pe(e()),
    factor: 1,
    tabla: he.tabla
  };
  let t = ye(e);
  return t ? {
    rafaga: t,
    golpes: () => t.golpes,
    factor: 1,
    ...t.critico ? {
      critico: t.critico
    } : {}
  } : {
    rafaga: be,
    golpes: () => be.golpes,
    factor: 1 / be.golpes
  }
}
// The fan with this attacker's length: Dynamax, abilities and items (fanScale; escala is for its drawing). Hyper Cutter:
// Cut with twice the reach and the angle (battle-passives.js cutScale)
function fanOf(caster, move, rafaga) {
  let k = window.__PR_PASIVAS_COMBATE?.cutScale?.(caster, move.id) || 1,
    escala = fanScale(caster, move);
  return k === 1 && escala === 1 ? rafaga : { ...rafaga, alcance: rafaga.alcance * k * escala, arco: Math.min(2 * Math.PI, rafaga.arco * k), escala }
}
var nn = class extends We {
  rafaga;
  golpes;
  factor;
  critico;
  fase = `carga`;
  dir;
  hechos = 0;
  proximo = 0;
  constructor(e, t, n, r) {
    super(e, t, n);
    let i = tn(n.id);
    this.rafaga = fanOf(t, n, i.rafaga), this.factor = i.factor, this.critico = i.critico;
    let cuenta = i.golpes(d(e).siguiente);
    if (i.tabla) {
      let tope = 0;
      for (let fila of i.tabla) fila.golpes > tope && (tope = fila.golpes);
      cuenta = window.__PR_PASIVAS_COMBATE?.alMaximo?.(t, tope, cuenta) ?? cuenta
    }
    // Kicks use the sprite's kick animation when it has one (as Blaze Kick in fan.js)
    this.animPatada = PATADAS_CON_ANIM.has(n.id), this.golpes = cuenta, this.dir = se(t.pos, r, o(t.direction)), t.lockControl(!0), t.faceTowardWorld(r), this.animPatada && t.playHold(`Kick`, n.id === `mega-kick` ? .12 : .1) || t.playHold(`Attack`, .1)
  }
  get ventana() {
    return (this.golpes - 1) * this.rafaga.intervalo
  }
  update(e) {
    // Quick Draw: only speeds up the charge (notice), not the slashes or the recovery
    let n = this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1;
    switch (this.t += e * n, this.fase) {
      case `carga`:
        return this.cortadoEnElAviso ? this.cortar() : (this.t >= this.rafaga.carga && this.empezar(), !1);
      case `zarpazos`:
        for (; this.fase === `zarpazos` && this.t >= this.proximo;) this.zarpazo();
        return !1;
      case `recupera`:
        return this.t >= this.proximo && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
      case `fin`:
        return !0
    }
  }
  alSoltar() {
    le(this.caster)
  }
  cortar() {
    return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
  }
  empezar() {
    this.fase = `zarpazos`, this.t = 0, this.proximo = 0, this.emitirFase(`sale`)
  }
  zarpazo() {
    if (!this.caster.isAlive) {
      this.cortar();
      return
    }
    let e = this.rafaga,
      t = {
        x: this.caster.x + this.dir.x * e.paso,
        z: this.caster.z + this.dir.z * e.paso
      },
      i = c(n(this.ctx), this.caster.pos, t, l.bodyRadius);
    this.caster.x = i.x, this.caster.z = i.z, this.animPatada && (this.move.id in CUADRO_PATADA ? this.caster.playHold(`Kick`, CUADRO_PATADA[this.move.id]) : this.caster.playSpan(`Kick`, INICIO_GIRO, (this.hechos + 1 < this.golpes ? e.intervalo : e.recupera) * .8)) || this.caster.playHold(`Attack`, this.hechos % 2 == 0 ? .55 : .85);
    let o = this.caster.pos,
      s = !1;
    for (let t of m(this.ctx, this.caster)) {
      if (!me(o, this.dir, e.alcance, e.arco, l.bodyRadius + a(t), t.pos)) continue;
      let n = r(this.move.amedrentar ?? 0, d(this.ctx).siguiente),
        i = ne(this.ctx, this.caster, t.id, {
          moveId: this.move.id,
          poder: this.move.poderPorPeso ? poderPorPeso(this.caster, t.id) : this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          factor: this.factor,
          knockback: e.empuje,
          ...this.critico ? {
            critico: this.critico
          } : {},
          stun: n ? Oe(!0, l.hitStun) : e.aturdimiento
        }, o);
      i && (s = !0), i && i.dano > 0 && qe(this.ctx, this.caster, this.move), i && !i.fallo && !i.bloqueado && i.efectividad !== 0 && window.__PR_PASIVAS_COMBATE?.robarPorAtaque?.(this.ctx, this.caster, t.id, this.move.id), this.emitirFase(`zarpazo`, {
        a: t.id,
        en: t.pos,
        dano: i?.dano ?? 0
      })
    }
    s || this.emitirFase(`fallo`, {
      en: {
        x: o.x + this.dir.x * e.alcance * .7,
        z: o.z + this.dir.z * e.alcance * .7
      }
    }), this.hechos += 1, this.proximo += e.intervalo, this.hechos >= this.golpes && (this.fase = `recupera`, this.proximo = this.t + e.recupera)
  }
};

function rn(e, t, n) {
  return n?.(t), ee(e).add(t), !0
}
var an = (e, t, n, r, i) => rn(e, new Ke(e, t, n, ke(e, t, n, r)), i),
  on = (e, t, n, r, i) => rn(e, new nn(e, t, n, r), i),
  sn = (e, t, n, r, i) => rn(e, new en(e, t, n, r), i),
  cn = (e, t, n, r, i) => rn(e, Te(e, t, n, r), i),
  ln = e => fe(S[e.id] ?? x, e.alcance ?? 20),
  un = {
    cast: (e, t, n, r) => an(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= ae(e) * ((e.velocidad ?? 600) < 400 ? .6 : .9),
      alcanzaAire: !0
    }
  },
  dn = {
    cast: (e, t, n, r) => cn(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        player: n
      }) => e.id === `bind` && n.isRooted ? !1 : t <= ln(e) + (e.radio ?? 12) + l.bodyRadius + a(n)
    }
  },
  fn = {
    cast: (e, t, n, r) => on(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        self: i,
        player: n
      }) => t <= 40 * fanScale(i, e) + l.bodyRadius + a(n)
    }
  },
  pn = {
    cast: (e, t, n, r) => sn(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        player: n
      }) => t <= (e.radio ?? 100) * .8 && $t(e.id, n)
    }
  },
  mn = {
    draw(e, t) {
      e.arrow(t.caster.pos, Ee(t, t.facing), ae(t.move), Ce(t.move.radio ?? 8))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 8) + l.bodyRadius;
      return we(e, `proyectil`, e.caster.pos, Ee(e, e.toCursor), ae(e.move), () => t)
    }
  },
  hn = {
    cast: (e, t, n, r) => an(e, t, n, r, t => e.fx.add(new ht(e, t))),
    indicator: mn
  };

function gn(e) {
  return {
    cast: (t, n, r, i) => an(t, n, r, i, n => t.fx.add(new e(t, n))),
    indicator: mn
  }
}
var _n = {
    cast: (e, t, n, r) => cn(e, t, n, r, t => e.fx.add(new Ht(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        let i = n.radio ?? 12,
          a = S[n.id] ?? x;
        e.arrow(t.pos, r, ln(n) + i, Ce(i)), e.target({
          x: t.x + r.x * a.paso,
          z: t.z + r.z * a.paso
        }, r, l.bodyRadius, {
          gap: 0,
          fill: .14
        })
      },
      wouldHit(e) {
        let t = S[e.move.id] ?? x,
          n = (e.move.radio ?? 12) + l.bodyRadius;
        return Se(e, `melee`).some(r => ge(t, e.caster.pos, e.toCursor, e.move.alcance ?? 20, n + a(r), r.pos))
      }
    }
  },
  vn = {
    cast: (e, t, n, r) => on(e, t, n, r, t => e.fx.add(new Yt(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        let i = fanOf(t, n, _e(n.id));
        e.ring(t.pos, r, i.alcance + l.bodyRadius, {
          gap: 0,
          fill: .22,
          sector: i.arco / 2
        })
      },
      wouldHit(e) {
        let t = fanOf(e.caster, e.move, _e(e.move.id));
        return Se(e, `melee`).some(n => me(e.caster.pos, e.toCursor, t.alcance, t.arco, l.bodyRadius + a(n), n.pos))
      }
    }
  },
  yn = {
    cast: (e, t, n, r) => sn(e, t, n, r, t => e.fx.add(new it(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        e.ring(t.pos, r, n.radio ?? 100, {
          gap: 0,
          fill: .2,
          sector: (Qt(n.id).arco ?? b.arco) / 2
        })
      },
      wouldHit: e => Se(e, `proyectil`).some(t => inStageCone(Qt(e.move.id), e.caster.pos, e.toCursor, e.move.radio ?? 100, t.pos))
    }
  };
export {
  vn as a, dn as c, Ht as d, _n as i, cn as l, gn as n, pn as o, hn as r, un as s, yn as t, fn as u, sn as conoCast, poderPorPeso as powerByFoeWeight
};
