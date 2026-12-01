import { prBlastBurn as e, $a as t, Mi as n } from "./regiones-Cx0SmwiM.js";
import { Oa as r, ja as i, Ui as a, Xi as o, zi as s } from "./regiones-Cx0SmwiM.js";
import { gt as c, yt as l, n as u, o as d, t as f, ht as p } from "./curvas-BnplgdOw.js";
import { m, o as h, t as g, u as _ } from "./textures-B2S6_JIH.js";
import { v, $ as y } from "./curvas-BnplgdOw.js";
import { n as b, t as x } from "./range-DC-rMSFh.js";
import { a as S } from "./stream-697BeKah.js";
import { r as C, s as w } from "./indicatorShapes-JI5Tpk-x.js";
import { r as T } from "./soltar-C-BGb-xG.js";
import { n as E } from "./azarDeVista-fzsAg90c.js";
import { n as D, r as O } from "./shaderMesh-IfYWiGQI.js";
import { r as k } from "./flameStream-DXvb-5K5.js";
import { t as ee } from "./vistaDeRegla-DL6Iibsz.js";
import { n as te, r as A, t as j } from "./definitivas-Bdn-p9Bx.js";
import { t as M } from "./definitivasVista-CkQhKqSs.js";
import { t as N } from "./fireFloor-Bf1DUP2G.js";
import { n as P } from "./luzDePoder-Sr8SuYyU.js";
import { t as F } from "./recharge-B2wZcPfZ.js";
import { t as I } from "./relojDeVista-nOxP2U6X.js";
var L = {
  junta: .25,
  giroMax: j.giroMax,
  velocidadReguero: 1400,
  cierre: .55,
  minimo: 50,
  empuje: 40,
  aturdimiento: .42,
  contacto: `proyectil`
};

function R(e) {
  return Math.max(0, e) / L.velocidadReguero
}

function z(e, t, n, i) {
  let a = t.x - e.x,
    o = t.z - e.z,
    s = r.hypot(a, o),
    c = s > 1e-6 ? {
      x: a / s,
      z: o / s
    } : i,
    l = Math.min(n, Math.max(L.minimo, s));
  return {
    x: e.x + c.x * l,
    z: e.z + c.z * l
  }
}

function B(e, t, n) {
  return s(e, t) <= n
}

function V(e) {
  return e > 0 ? Math.min(1, e / L.cierre) : 0
}
var H = 12;

function U(e) {
  let t = e.radius + H,
    n = -t,
    r = t,
    i = -e.height * 1.3 - e.radius * e.squash - H,
    a = e.radius * e.squash + H;
  return {
    positions: new Float32Array([e.x + n, e.y + i, e.x + r, e.y + i, e.x + r, e.y + a, e.x + n, e.y + a]),
    uvs: new Float32Array([n, i, r, i, r, a, n, a])
  }
}
var W = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;
uniform float uK;
uniform float uH;
uniform float uLean;
uniform float uHot;
uniform float uBreak;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uWalls;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.16, 0.10, 0.08);

${_}
${h}
${k}

// alto de las llamas en el ángulo th: lenguas desparejas que laten
float topAt(float th) {
  float n = noise(vec2(th * 2.4 + uSeed, uTime * 1.3));
  float tongues = pow(0.5 + 0.5 * cos(th * 7.0 + n * 4.0 + uSeed + uTime * 1.7), 2.0);
  return uH * (0.5 + 0.38 * tongues + 0.3 * (noise(vec2(th * 5.0 - uTime * 2.0, 3.1 + uSeed)) - 0.5));
}

vec4 wall(vec2 p, float side) {
  float hh = 0.0;
  float c = 0.0;
  float s = 0.0;
  float Rw = uR;
  for (int i = 0; i < 4; i++) {
    Rw = max(uR - uLean * max(hh, 0.0), 1.0);
    c = p.x / Rw;
    if (abs(c) >= 1.0) return vec4(0.0);
    s = side * sqrt(1.0 - c * c);
    hh = Rw * uK * s - p.y;
  }
  float th = atan(s, c);
  float top = max(topAt(th), 1.0);
  if (hh < -3.0 || hh > top * 1.25) return vec4(0.0);
  float v = clamp(hh / top, 0.0, 1.3);
  // turbulencia que sube: el fuego corre hacia arriba y se retuerce
  float n = fbm(vec2(th * 6.0 + uSeed, hh * 0.05 - uTime * 3.4));
  float n2 = fbm(vec2(th * 15.0 - uSeed, hh * 0.11 - uTime * 5.5));
  // el borde de arriba se come con ruido (lenguas que se separan); abajo se apoya en el piso con borde blando
  float cutTop = 1.0 - smoothstep(0.55 - uBreak * 0.4, 1.0 - uBreak * 0.35, v + (n - 0.5) * 0.55 + (n2 - 0.5) * 0.25);
  float cutBase = smoothstep(-3.0, 3.0, hh);
  float dens = cutTop * cutBase * (0.55 + 0.45 * smoothstep(0.3, 0.75, n2));
  // de canto (a los costados de la elipse) se ve más fuego: más denso
  float edgeOn = pow(abs(c), 5.0);
  dens = clamp(dens * (0.78 + edgeOn * 0.5), 0.0, 1.0);
  // la de adelante deja ver al que quedó adentro
  dens *= mix(0.92, 0.6, step(0.0, side));
  dens *= 1.0 - uBreak * smoothstep(0.35, 0.8, n) * 0.85;
  // temperatura: caliente en el pie, se enfría al subir; el núcleo blanco-amarillo solo abajo
  float heat = clamp(1.05 - v * 0.95 + (n - 0.5) * 0.5 + uHot * 0.25 * (1.0 - v), 0.0, 1.0);
  vec3 col = fireRamp(heat * (0.75 + 0.25 * uHot));
  // hollín arriba, donde la llama se apaga
  float soot = smoothstep(0.62, 1.05, v + (n2 - 0.5) * 0.3) * (1.0 - heat);
  col = mix(col, SOOT, soot * 0.65);
  float a = dens * (1.0 - soot * 0.45);
  return vec4(col * a, a);
}

void main() {
  vec2 p = vUV;
  vec4 back = uWalls > 0.5 ? vec4(0.0) : wall(p, -1.0);
  vec4 front = uWalls < -0.5 ? vec4(0.0) : wall(p, 1.0);
  vec4 outC = front + back * (1.0 - front.a);
  finalColor = outC * uAlpha * uColor;
}
`,
  G = class extends D {
    constructor(e, t = Math.random() * 50) {
      let n = U({
        x: 0,
        y: 0,
        radius: 1,
        squash: .5,
        height: 1
      });
      super(new m({
        positions: n.positions,
        uvs: n.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: W,
        name: `blast-burn-ring`,
        grupo: `fireRingUniforms`,
        uniforms: {
          uR: O(1),
          uK: O(.5),
          uH: O(1),
          uLean: O(0),
          uHot: O(0),
          uBreak: O(0),
          uTime: O(0),
          uSeed: O(t),
          uAlpha: O(1),
          uWalls: O(e)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.height > .5 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = U(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uR = e.radius, r.uK = e.squash, r.uH = e.height, r.uLean = Math.min(e.lean, e.radius * .85 / Math.max(1, e.height)), r.uHot = e.hot, r.uBreak = e.breakup, r.uTime = e.time, r.uAlpha = e.alpha
    }
  },
  K = {
    flame: [16757575, 16742938, 14828058, 16765806],
    core: [16773826, 16769162],
    embers: [16773570, 16760909, 16747050],
    smoke: [3811876, 2760475, 4864563],
    glow: 16747050
  },
  q = {
    sube: .12,
    entera: .22,
    deshace: .55
  },
  J = {
    quieto: 1.4,
    borra: 1.6
  },
  Y = {
    anillo: 20,
    cerrado: 38,
    columna: 112
  },
  X = class extends ee {
    back = this.pieza(new G(-1));
    front = this.pieza(new G(1));
    piso = this.pieza(new N);
    reguero = this.pieza(new N);
    luz;
    recarga;
    reloj = new I;
    acc = {
      junta: 0,
      reguero: 0,
      anillo: 0
    };
    estalloEn = -1;
    apagado = !1;
    ahogado = !1;
    regueroListo = !1;
    pisoListo = !1;
    constructor(e, t) {
      super(e, t), this.luz = this.pieza(new P(e, t.caster, {
        halo: K.glow,
        nucleo: 16769162,
        sombra: 1312260
      })), e.fx.floor.addChild(this.reguero.mesh, this.piso.mesh), (this.caster.container.parent ?? e.fx.world).addChild(this.back.mesh, this.front.mesh), this.recarga = this.pieza(new F(e, this.caster))
    }
    destroy() {
      this.ctx.fx.heat.set(this, null), super.destroy()
    }
    alFase(e) {
      e.nombre === `ahogo` ? this.fizzle() : e.nombre === `estalla` ? this.estallar() : e.nombre === `apaga` ? this.apagado = !0 : e.nombre === `listo` && this.recarga.end()
    }
    dibujar(e) {
      if (this.reloj.avanzar(this.regla, e), this.ahogado) return !0;
      let t = this.regla;
      t.fase === `junta` ? this.dibujarJunta(e) : this.luz.soltar(), this.luz.update(e), this.dibujarReguero(e), this.estalloEn < 0 && !this.apagado && t.anilloEn >= 0 && this.dibujarAnillo(e), this.apagado && this.estalloEn < 0 && (this.back.hide(), this.front.hide()), t.fase === `recarga` && this.recarga.update(e, te(t.t, t.estalloEn));
      let n = this.dibujarEstallido();
      return t.fase === `fin` && n
    }
    dibujarJunta(e) {
      let t = this.caster,
        n = f(this.reloj.t / L.junta),
        r = t.bodyScreenPoint,
        i = t.feetScreenPoint,
        a = t.depthScale,
        o = Math.max(12 * a, i.y - r.y);
      this.luz.cargar(n);
      let s = g();
      for (this.acc.junta += e * (90 + 140 * n); this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = i.x + (Math.random() - .5) * o * 1.4,
          t = (.18 + Math.random() * .16) * a;
        this.ctx.fx.particles.spawn({
          texture: s.puff,
          x: e,
          y: i.y - Math.random() * o * .3,
          vx: (r.x - e) * 1.5,
          vy: -(70 + Math.random() * 90) * a,
          drag: 1.2,
          life: .28 + Math.random() * .14,
          scaleFrom: t,
          scaleTo: t * .3,
          alphaFrom: .85,
          alphaTo: 0,
          tint: E(K.flame),
          rotation: Math.random() * 6.28,
          depthScale: a
        })
      }
      this.ctx.fx.shake(.4 + 1.6 * n * n, .05)
    }
    dibujarReguero(e) {
      let t = this.regla;
      if (t.salioEn < 0) return;
      let n = t.centro.x - t.desde.x,
        r = t.centro.z - t.desde.z,
        a = Math.hypot(n, r);
      this.regueroListo || (this.regueroListo = !0, this.reguero.setShape({
        center: t.desde,
        half: a + 16,
        trazos: [{
          dx: n,
          dz: r,
          anchoCentro: 5,
          anchoPunta: 6
        }]
      }));
      let o = this.reloj.t - t.salioEn,
        s = t.viaje > 0 ? f(o / t.viaje) : 1,
        c = this.estalloEn >= 0 ? this.reloj.t - this.estalloEn : -1,
        l = c < 0 ? 0 : f((c - J.quieto) / J.borra);
      if (this.reguero.draw({
          open: s,
          heat: c < 0 ? 1 : Math.exp(-c / .5),
          scorch: s,
          fade: l,
          ring: -1,
          ringMax: 0,
          time: this.time,
          alpha: 1
        }, this.ctx.fx.camX), s >= 1 || this.apagado) return;
      let u = i(t.desde.x + n * s, t.desde.z + r * s, this.ctx.fx.camX),
        d = g();
      for (this.acc.reguero += e * 220; this.acc.reguero >= 1;) {
        --this.acc.reguero;
        let e = u.scale,
          t = (.2 + Math.random() * .2) * e;
        this.ctx.fx.particles.spawn({
          texture: d.puff,
          x: u.sx + (Math.random() - .5) * 8 * e,
          y: u.sy - 2 * e,
          vx: (Math.random() - .5) * 30 * e,
          vy: -(60 + Math.random() * 80) * e,
          drag: 1.4,
          life: .25 + Math.random() * .2,
          scaleFrom: t,
          scaleTo: t * .4,
          alphaFrom: .9,
          alphaTo: 0,
          tint: E(K.flame),
          rotation: Math.random() * 6.28,
          depthScale: e
        })
      }
    }
    dibujarAnillo(e) {
      let t = this.regla,
        n = V(t.enAnillo),
        r = M(t.centro, t.radio, this.ctx.fx.camX);
      this.pisoListo || (this.pisoListo = !0, this.piso.setShape({
        center: t.centro,
        radio: t.radio,
        half: t.radio * 1.45
      }));
      let i = u(n),
        a = r.rx * (1 - .62 * i),
        o = (Y.anillo + (Y.cerrado - Y.anillo) * n) * r.scale * d(f(t.enAnillo / .08)),
        s = {
          x: r.x,
          y: r.y,
          radius: a,
          squash: r.squash,
          height: o,
          lean: (.15 + .55 * i) * (a / Math.max(1, o)) * .6,
          hot: .3 + .7 * n,
          breakup: 0,
          time: this.time,
          alpha: 1
        };
      this.dibujarParedes(s, t.radio), this.piso.draw({
        open: 1,
        heat: .35 + .65 * n,
        scorch: .15 * n,
        fade: 0,
        ring: -1,
        ringMax: 0,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), this.publicarCalor(r.x, r.y, o * 1.2, a, .35 + .4 * n), this.emitirAnillo(e, a, r, n), this.ctx.fx.shake(.8 + 2.2 * n, .05)
    }
    estallar() {
      let e = this.regla;
      this.estalloEn = this.reloj.t;
      let t = M(e.centro, e.radio, this.ctx.fx.camX);
      this.luz.impactar(e.centro, Y.columna * .25, e.fuerte), this.ctx.fx.shake(e.fuerte ? 12 : 10, .36);
      let n = g(),
        r = t.scale;
      this.ctx.fx.particles.burst(46, () => {
        let a = Math.random() * Math.PI * 2,
          o = (.25 + Math.random() * .75) * e.radio,
          s = i(e.centro.x + Math.cos(a) * o, e.centro.z + Math.sin(a) * o, this.ctx.fx.camX),
          c = (.35 + Math.random() * .3) * r;
        return {
          texture: n.puff,
          x: t.x,
          y: t.y - 4 * r,
          vx: (s.sx - t.x) * 3.2,
          vy: (s.sy - t.y) * 3.2 - 40 * r,
          drag: 3.2,
          life: .4 + Math.random() * .25,
          scaleFrom: c,
          scaleTo: c * 1.6,
          alphaFrom: .95,
          alphaTo: 0,
          tint: E(K.flame),
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(34, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          i = (160 + Math.random() * 260) * r;
        return {
          texture: n.spark,
          x: t.x + (Math.random() - .5) * t.rx * .6,
          y: t.y - Y.columna * .4 * r * Math.random(),
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 420 * r,
          drag: .8,
          life: .5 + Math.random() * .4,
          scaleFrom: .16 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: E(K.embers),
          blend: `add`,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(22, () => {
        let e = (.5 + Math.random() * .4) * r;
        return {
          texture: n.puff,
          x: t.x + (Math.random() - .5) * t.rx * .8,
          y: t.y - Math.random() * Y.columna * .8 * r,
          vx: (Math.random() - .5) * 50 * r,
          vy: -(40 + Math.random() * 60) * r,
          drag: .8,
          life: 1.1 + Math.random() * .5,
          scaleFrom: e,
          scaleTo: e * 2.6,
          alphaFrom: .5,
          alphaTo: 0,
          tint: E(K.smoke),
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      })
    }
    dibujarEstallido() {
      if (this.estalloEn < 0) return this.ahogado || this.apagado && this.regla.fase === `fin`;
      let e = this.regla,
        t = this.reloj.t - this.estalloEn,
        n = M(e.centro, e.radio, this.ctx.fx.camX),
        r = d(f(t / q.sube)),
        i = f((t - q.entera) / q.deshace),
        a = i < 1;
      if (a) {
        let t = {
          x: n.x,
          y: n.y,
          radius: n.rx * (.38 + .2 * r + .15 * i),
          squash: n.squash,
          height: Y.columna * n.scale * (.4 + .6 * r),
          lean: .12,
          hot: 1 - .6 * i,
          breakup: i,
          time: this.time,
          alpha: 1 - i * i
        };
        this.dibujarParedes(t, e.radio * .4), this.publicarCalor(n.x, n.y, t.height, t.radius, .7 * (1 - i))
      } else this.back.hide(), this.front.hide(), this.ctx.fx.heat.set(this, null);
      let o = f((t - J.quieto) / J.borra);
      return this.piso.draw({
        open: 1,
        heat: Math.exp(-t / .6),
        scorch: d(f(t / .2)),
        fade: o,
        ring: t / .32,
        ringMax: e.radio * 1.15,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), !a && o >= 1
    }
    dibujarParedes(e, t) {
      let n = this.regla.centro.z;
      this.back.draw(e), this.front.draw(e), this.back.mesh.zIndex = -n - t * .6, this.front.mesh.zIndex = -n + t * .6
    }
    emitirAnillo(e, t, n, r) {
      let i = g(),
        a = n.scale;
      for (this.acc.anillo += e * (60 + 80 * r); this.acc.anillo >= 1;) {
        --this.acc.anillo;
        let e = Math.random() * Math.PI * 2,
          r = n.x + Math.cos(e) * t,
          o = n.y + Math.sin(e) * t * n.squash,
          s = (.22 + Math.random() * .2) * a;
        (Math.sin(e) > 0 ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: i.puff,
          x: r,
          y: o - 6 * a,
          vx: (n.x - r) * .8,
          vy: -(70 + Math.random() * 70) * a,
          drag: 1.1,
          life: .3 + Math.random() * .2,
          scaleFrom: s,
          scaleTo: s * .35,
          alphaFrom: .85,
          alphaTo: 0,
          tint: E(K.flame),
          rotation: Math.random() * 6.28,
          depthScale: a
        })
      }
    }
    publicarCalor(e, t, n, r, i) {
      let a = this.front.mesh.parent;
      if (!a) return;
      let o = a.toGlobal({
          x: e,
          y: t
        }),
        s = a.toGlobal({
          x: e,
          y: t - n
        }),
        c = a.toGlobal({
          x: e + 100,
          y: t
        }),
        l = Math.hypot(c.x - o.x, c.y - o.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: o.x,
        ay: o.y,
        bx: s.x,
        by: s.y,
        ra: r * l,
        rb: r * .6 * l,
        strength: i
      })
    }
    fizzle() {
      this.ahogado = !0, this.luz.cortar();
      let e = g(),
        t = this.caster,
        n = t.bodyScreenPoint,
        r = t.depthScale;
      this.ctx.fx.particles.burst(16, () => {
        let t = Math.random() * Math.PI * 2,
          i = (50 + Math.random() * 90) * r;
        return {
          texture: e.spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i,
          drag: 3,
          life: .3,
          scaleFrom: .14 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: E(K.embers),
          blend: `add`,
          depthScale: r
        }
      })
    }
  },
  Z = class {
    caster;
    move;
    id = p();
    radio;
    alcance;
    fase = `junta`;
    t = 0;
    dir;
    centro;
    desde;
    salioEn = -1;
    viaje = 0;
    anilloEn = -1;
    estalloEn = -1;
    golpeados = [];
    fuerte = !1;
    ctx;
    hitsAtStart;
    cursor;
    suelto = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 58, this.alcance = x(n) || 230, this.dir = b(t.pos, r, o(t.direction)), this.cursor = r, this.desde = t.pos, this.centro = this.centroPara(r), this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Attack`)
    }
    update(e) {
      if (this.t += e * (this.fase === `junta` ? (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1) : 1), !this.caster.isAlive || this.caster.isRetired) return this.terminar(this.fase === `junta` ? `ahogo` : this.fase === `recarga` ? `listo` : `apaga`);
      switch (this.fase) {
        case `junta`:
          return this.caster.hitsTaken > this.hitsAtStart ? this.terminar(`ahogo`) : (this.apuntar(e), this.t >= L.junta && this.soltarReguero(), !1);
        case `reguero`:
          return this.t - this.salioEn >= this.viaje && this.levantarAnillo(), !1;
        case `anillo`:
          return this.t - this.anilloEn >= L.cierre && this.estallar(), !1;
        case `recarga`:
          return A(this.t, this.estalloEn) ? this.terminar(`listo`) : !1;
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltar()
    }
    get enAnillo() {
      return this.anilloEn < 0 ? 0 : this.t - this.anilloEn
    }
    centroPara(e) {
      let r = this.caster.pos,
        i = z(r, e, this.alcance, this.dir),
        a = s(r, i),
        o = b(r, i, this.dir),
        c = Math.min(a, n(r, o, a, t(this.ctx)));
      return {
        x: r.x + o.x * c,
        z: r.z + o.z * c
      }
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.cursor,
        n = this.caster.pos,
        r = b(n, t, this.dir);
      this.dir = S(this.dir, r, L.giroMax * e);
      let i = s(n, t);
      this.cursor = {
        x: n.x + this.dir.x * i,
        z: n.z + this.dir.z * i
      }, this.caster.faceTowardWorld({
        x: n.x + this.dir.x * 50,
        z: n.z + this.dir.z * 50
      }), this.centro = this.centroPara(this.cursor)
    }
    soltarReguero() {
      this.fase = `reguero`, this.salioEn = this.t, this.desde = this.caster.pos, this.viaje = R(s(this.desde, this.centro)), this.caster.playHold(`Shoot`), this.emitirFase(`suelta`, void 0, this.centro)
    }
    levantarAnillo() {
      this.fase = `anillo`, this.anilloEn = this.t, this.emitirFase(`anillo`, void 0, this.centro)
    }
    estallar() {
      this.fase = `recarga`, this.estalloEn = this.t;
      for (let e of y(this.ctx, this.caster)) {
        if (!B(this.centro, e.pos, this.radio) || a(L.contacto, e.estado) === 0 || e.isInvulnerable) continue;
        let t = v(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: L.contacto,
          knockback: L.empuje,
          stun: L.aturdimiento
        }, this.centro);
        t && (this.golpeados.push(e), this.fuerte ||= t.efectividad > 1)
      }
      this.caster.releaseHold(), this.emitirFase(`estalla`, this.golpeados[0], this.centro)
    }
    emitirFase(e, t, n) {
      l(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n
      })
    }
    soltar() {
      this.suelto || (this.suelto = !0, T(this.caster))
    }
    terminar(e) {
      return this.fase !== `fin` && this.emitirFase(e), this.fase = `fin`, this.soltar(), !0
    }
  };

function Q(e, t, n, r, i) {
  let a = new Z(e, t, n, r);
  return i?.(a), c(e).add(a), !0
}
var ne = {
  ...e,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= L.minimo && t <= x(e) * .95
  }
};

function $(e, t, r, i) {
  let a = z(e.pos, r, x(t) || 230, i),
    o = b(e.pos, a, i),
    c = s(e.pos, a),
    l = Math.min(c, n(e.pos, o, c, e.mapa));
  return {
    dir: o,
    largo: l,
    centro: {
      x: e.pos.x + o.x * l,
      z: e.pos.z + o.z * l
    }
  }
}
var re = {
  ...ne,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new X(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = $(t, n, r, i),
        o = n.radio ?? 58;
      e.arrow(t.pos, a.dir, Math.max(0, a.largo - o), w(2)), e.target(a.centro, a.dir, o, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = $(e.caster, e.move, e.cursor, e.toCursor);
      return C(e, L.contacto, t.centro, e.move.radio ?? 58)
    }
  }
};
export {
  re as
  default
};