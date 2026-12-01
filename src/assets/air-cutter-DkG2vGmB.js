import { Ya as e, $a as t, prAirCutter as n, Pi as r, Ia as i, Fa as a } from "./regiones-Cx0SmwiM.js";
import { Lt as o } from "./curvas-BnplgdOw.js";
import { Ui as s, uo as c, Xi as l } from "./regiones-Cx0SmwiM.js";
import { gt as u, yt as d, t as f, ht as p } from "./curvas-BnplgdOw.js";
import { n as m, t as h, u as g } from "./textures-B2S6_JIH.js";
import { hn as _, J as v, v as y, $ as b } from "./curvas-BnplgdOw.js";
import { n as x } from "./proyectiles-Cg0ABgps.js";
import { n as S, t as C } from "./range-DC-rMSFh.js";
import { C as w, E as T, b as E, u as D, v as O, w as k } from "./indicatorShapes-JI5Tpk-x.js";
import { O as A, k as j } from "./reglas-BWspsJum.js";
import { t as M } from "./airKit-cFYV-W6Y.js";
import { t as N } from "./centroDelBlanco-BO18v8OT.js";
import { n as P, r as F, t as I } from "./piezaOrientada-2uHDhOOU.js";
import { t as L } from "./vistaDeRegla-DL6Iibsz.js";
var R = {
  cuchillas: 3,
  paso: .26,
  carga: r.corto,
  entreCuchillas: .045,
  salida: 14,
  factor: 1 / 2,
  golpesMax: 2,
  empuje: 10,
  aturdimiento: .12,
  critico: o.alto
};

function z(e, t, n) {
  let r = R;
  return k(r.cuchillas).map((i, a) => {
    let o = w(t, i * r.paso);
    return {
      carril: i,
      dir: o,
      origen: {
        x: e.x + o.x * r.salida,
        z: e.z + o.z * r.salida
      },
      sale: r.carga + a * r.entreCuchillas,
      recorrido: Math.max(0, n - r.salida)
    }
  })
}

function B() {
  return R.carga + (R.cuchillas - 1) * R.entreCuchillas
}
var V = {
    corte: .26,
    disipa: .18
  },
  H = .04,
  U = class {
    caster;
    move;
    radio;
    velocidad;
    dir;
    hoces;
    id = p();
    t = 0;
    bloqueado = !0;
    ctx;
    soltarEn;
    hitsAtStart;
    golpes = new Map;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 14, this.velocidad = n.velocidad ?? 700, this.dir = S(t.pos, r, l(t.direction));
      let i = z(t.pos, this.dir, C(n) || 200);
      this.soltarEn = B() + H, this.hitsAtStart = t.hitsTaken, this.hoces = i.map(e => ({
        plan: e,
        info: {
          owner: t,
          move: n,
          pos: e.origen,
          vel: {
            x: 0,
            z: 0
          },
          radio: this.radio
        },
        estado: `espera`,
        pos: e.origen,
        since: 0,
        blanco: null
      })), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Charge`, `Attack`), t.lockControl(!0)
    }
    update(e) {
      this.t += e;
      let t = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart;
      if (t && this.bloqueado)
        for (let e of this.hoces) e.estado === `espera` && (e.estado = `fin`);
      this.bloqueado && (t || this.t >= this.soltarEn) && this.desbloquear();
      for (let e of this.hoces) this.updateHoz(e);
      return !this.bloqueado && this.hoces.every(e => e.estado === `fin`)
    }
    destroy() {
      this.desbloquear();
      for (let e of this.hoces) x(this.ctx).delete(e.info)
    }
    updateHoz(e) {
      switch (e.estado) {
        case `espera`:
          if (this.t < e.plan.sale) return;
          this.lanzar(e), this.volar(e);
          return;
        case `vuelo`:
          this.volar(e);
          return;
        case `corte`:
          this.t - e.since >= V.corte && (e.estado = `fin`);
          return;
        case `disipa`:
          this.t - e.since >= V.disipa && (e.estado = `fin`);
          return;
        case `fin`:
          return
      }
    }
    lanzar(e) {
      e.estado = `vuelo`, e.since = this.t, e.pos = e.plan.origen, e.info.vel = {
        x: e.plan.dir.x * this.velocidad,
        z: e.plan.dir.z * this.velocidad
      }, x(this.ctx).add(e.info), this.emitirHoz(e, `lanza`)
    }
    volar(n) {
      let r = n.pos,
        o = E(n.plan, this.t, this.velocidad),
        l = b(this.ctx, this.caster).filter(e => !e.isInvulnerable && s(`proyectil`, e.estado) > 0).map(v),
        u = e(t(this.ctx), r, o.pos),
        d = T(r, u.pos, l, this.radio + c.bodyRadius, this.golpes, R.golpesMax);
      if (d) {
        n.pos = d.pos, this.cortar(n, d.id, d.pos);
        return
      }
      n.pos = u.pos, n.info.pos = u.pos;
      let f = i(t(this.ctx), u.pos, a.tramo);
      u.choco && _(`proyectilesEnMuro`), (o.agotada || f || u.choco) && this.terminarVuelo(n, `disipa`)
    }
    cortar(e, t, n) {
      this.terminarVuelo(e, `corte`);
      let r = y(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        factor: R.factor,
        knockback: R.empuje,
        stun: R.aturdimiento,
        critico: R.critico
      }, n);
      this.golpes.set(t, (this.golpes.get(t) ?? 0) + 1), e.blanco = t, this.emitirHoz(e, `corte`, {
        a: t,
        dano: r?.dano ?? 0
      })
    }
    terminarVuelo(e, t) {
      e.estado = t, e.since = this.t, x(this.ctx).delete(e.info), t === `disipa` && this.emitirHoz(e, `disipa`)
    }
    desbloquear() {
      this.bloqueado && (this.bloqueado = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirHoz(e, t, n = {}) {
      d(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: t,
        t: this.t,
        en: e.pos,
        ...n
      })
    }
  },
  W = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGiro;

const vec3 CIELO = vec3(0.75, 0.90, 1.0);
const vec3 HONDO = vec3(0.56, 0.80, 0.96);
const vec3 BLANCO = vec3(1.0, 1.0, 1.0);
${g}
${m}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float th = atan(p.y, p.x);
  float n = fbm(vec2(th * 2.0 - uGiro * 0.5, rho * 5.0) + uSeed);
  float dens = 0.0;
  float filo = 0.0;
  // dos filos en espiral (el disco de viento): cada uno con su estela detrás del giro
  for (int k = 0; k < 2; k++) {
    float a = th - uGiro - float(k) * 3.14159;
    a = mod(a, 6.28318);
    // el filo va de adentro (0,22) a afuera (0,86) en media vuelta
    float t = a / 3.14159;
    float r = 0.22 + 0.64 * clamp(t, 0.0, 1.0);
    float ancho = mix(0.03, 0.11, sin(clamp(t, 0.0, 1.0) * 3.14159)) + 0.02;
    float d = abs(rho - r) / ancho;
    float hoja = (1.0 - smoothstep(0.5, 1.0, d + 0.3 * (n - 0.5))) * step(t, 1.0) * smoothstep(0.0, 0.08, t);
    // estela del giro: lo que acaba de pasar por ese radio, que se apaga en un cuarto de vuelta
    float a2 = mod(-(th - uGiro - float(k) * 3.14159), 6.28318);
    float tras = exp(-a2 * 1.6) * (1.0 - smoothstep(0.25, 0.95, rho)) * smoothstep(0.12, 0.3, rho);
    dens = max(dens, hoja * 0.85 + tras * 0.25 * n);
    filo = max(filo, exp(-pow((rho - r) / 0.018, 2.0)) * hoja * smoothstep(0.3, 0.9, t));
  }
  vec3 col = mix(HONDO, CIELO, smoothstep(0.2, 0.8, dens + 0.2 * n));
  col = mix(col, BLANCO, clamp(filo, 0.0, 1.0));
  float a = clamp(dens * 0.75 + filo * 0.6, 0.0, 0.88);
  float borde = 1.0 - smoothstep(0.9, 1.0, rho / 1.1);
  finalColor = vec4(col * a, a) * borde * uAlpha;
}
`,
  G = class extends I {
    constructor() {
      super(W, `air-cutter-sickle`, {
        uGiro: 0
      })
    }
  },
  K = {
    extra: 6,
    aplastado: .6,
    vueltas: 3.2,
    altura: .75,
    estelasPorSegundo: 40
  },
  q = class extends L {
    hoces;
    altura;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.altura = P(this.caster) * K.altura, this.hoces = t.hoces.map(() => this.pieza(new G));
      for (let t of this.hoces) e.fx.world.addChild(t.mesh)
    }
    alFase(e) {
      e.nombre === `lanza` ? this.soplo() : e.nombre === `corte` && e.en ? this.corte(e.en, e.dano ?? 0, e.a) : e.nombre === `disipa` && e.en && this.remolino(e.en)
    }
    dibujar(e) {
      let t = this.regla;
      this.acc += e * K.estelasPorSegundo;
      let n = Math.floor(this.acc);
      return this.acc -= n, t.hoces.forEach((e, t) => this.dibujarHoz(e, this.hoces[t], t, n)), t.bloqueado && t.t < t.hoces[0].plan.sale && this.bateElAire(), t.hoces.every(e => e.estado === `fin`)
    }
    dibujarHoz(e, t, n, r) {
      if (e.estado !== `vuelo` && e.estado !== `disipa`) {
        t.hide();
        return
      }
      let i = F(e.pos, this.altura, this.ctx.fx.camX),
        a = (this.regla.radio + K.extra) * i.s,
        o = e.estado === `disipa` ? 1 - f((this.regla.t - e.since) / V.disipa) : f((this.regla.t - e.since) / .04 + .4),
        s = e.estado === `disipa` ? 1 + .4 * (1 - o) : 1;
      t.dibujar({
        cx: i.x,
        cy: i.y,
        ax: 1,
        ay: 0,
        halfAlong: a * s / .86,
        halfAcross: a * s * K.aplastado / .86,
        uv: 1.1
      }, this.time, o);
      let c = e.plan.carril >= 0 ? 1 : -1;
      if (t.uni.uGiro = this.time * Math.PI * 2 * K.vueltas * c + n * 1.7, t.mesh.zIndex = -e.pos.z + .003, e.estado !== `vuelo`) return;
      let l = h(),
        u = F({
          x: e.pos.x - e.plan.dir.x * 12,
          z: e.pos.z - e.plan.dir.z * 12
        }, this.altura, this.ctx.fx.camX);
      for (let e = 0; e < r; e++) this.ctx.fx.particles.spawn({
        texture: l.streak,
        x: i.x + (Math.random() - .5) * a,
        y: i.y + (Math.random() - .5) * a * .4,
        vx: (u.x - i.x) * 6,
        vy: (u.y - i.y) * 6,
        drag: 5,
        life: .16,
        scaleFrom: .16 * i.s,
        scaleTo: .03 * i.s,
        alphaFrom: .55,
        alphaTo: 0,
        tint: e % 2 ? M.white : M.sky,
        faceVelocity: !0,
        stretch: 3,
        depthScale: i.s
      })
    }
    bateElAire() {
      if (Math.random() > .6) return;
      let e = this.caster.bodyScreenPoint,
        t = this.caster.depthScale,
        n = Math.random() * Math.PI * 2,
        r = 26 * t,
        i = .14;
      this.ctx.fx.particles.spawn({
        texture: h().streak,
        x: e.x + Math.cos(n) * r,
        y: e.y + Math.sin(n) * r * .6,
        vx: -Math.cos(n) * r / i,
        vy: -Math.sin(n) * r * .6 / i,
        life: i,
        scaleFrom: .2 * t,
        scaleTo: .05 * t,
        alphaFrom: .7,
        alphaTo: 0,
        tint: M.sky,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: t
      })
    }
    soplo() {
      let e = this.regla,
        t = {
          x: this.caster.x + e.dir.x * 16,
          z: this.caster.z + e.dir.z * 16
        },
        n = F(t, this.altura, this.ctx.fx.camX);
      this.ctx.fx.smoke.spawn({
        texture: h().puff,
        x: n.x,
        y: n.y,
        life: .3,
        scaleFrom: .12 * n.s,
        scaleTo: .36 * n.s,
        alphaFrom: .3,
        alphaTo: 0,
        tint: M.white,
        rotation: Math.random() * 6.28,
        depthScale: n.s
      })
    }
    corte(e, t, n) {
      let r = n ? N(n) : null,
        i = r ? {
          x: r.pantalla.x,
          y: r.pantalla.y,
          s: r.pantalla.scale
        } : F(e, this.altura, this.ctx.fx.camX),
        a = i.s,
        o = h(),
        s = this.ctx.fx,
        c = Math.random() * Math.PI;
      for (let e of [c, c + 1.2]) s.particles.spawn({
        texture: o.streak,
        x: i.x,
        y: i.y,
        life: .14,
        scaleFrom: .34 * a,
        scaleTo: .2 * a,
        alphaFrom: .8,
        alphaTo: 0,
        tint: M.white,
        blend: `add`,
        rotation: e,
        stretch: 2.2,
        depthScale: a
      });
      s.particles.burst(t > 0 ? 9 : 4, () => {
        let e = Math.random() * Math.PI * 2,
          t = (140 + Math.random() * 160) * a;
        return {
          texture: o.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6,
          drag: 5,
          life: .18,
          scaleFrom: .24 * a,
          scaleTo: .03 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? M.sky : M.white,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: a
        }
      }), s.smoke.spawn({
        texture: o.puff,
        x: i.x,
        y: i.y,
        life: .32,
        scaleFrom: .16 * a,
        scaleTo: .5 * a,
        alphaFrom: .35,
        alphaTo: 0,
        tint: M.flash,
        rotation: Math.random() * 6.28,
        depthScale: a
      }), t > 0 && s.shake(1.6, .06)
    }
    remolino(e) {
      let t = F(e, this.altura, this.ctx.fx.camX),
        n = t.s,
        r = h();
      for (let e = 0; e < 4; e++) {
        let i = e / 4 * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: t.x + Math.cos(i) * 6 * n,
          y: t.y + Math.sin(i) * 3 * n,
          vx: -Math.sin(i) * 40 * n,
          vy: Math.cos(i) * 20 * n,
          drag: 2,
          life: .35,
          scaleFrom: .1 * n,
          scaleTo: .26 * n,
          alphaFrom: .3,
          alphaTo: 0,
          tint: e % 2 ? M.white : M.sky,
          rotation: i,
          rotationSpeed: 4,
          depthScale: n
        })
      }
    }
  },
  J = (e, t, n, r, i) => {
    let a = new U(e, t, n, j(e, t, n, r));
    return i?.(a), u(e).add(a), !0
  },
  Y = {
    ...n,
    cast: (e, t, n, r) => J(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= C(e) * .75,
      alcanzaAire: !0
    },
    cast: (e, t, n, r) => J(e, t, n, r, t => e.fx.add(new q(e, t))),
    indicator: {
      draw(e, t) {
        let n = A(t, t.facing);
        e.fan.draw(z(t.caster.pos, n, C(t.move) || 200), t.move, c.bodyRadius, e.cam, e.time, e.hitK), e.feetRing(t.caster, n)
      },
      wouldHit(e) {
        let t = z(e.caster.pos, A(e, e.toCursor), C(e.move) || 200);
        return D(e, `proyectil`).some(n => O(t, e.move.radio ?? 14, n.radioDeGolpe, n.pos))
      }
    }
  };
export {
  Y as
  default
};