import {
  Dn as e,
  Pi as t,
  Ta as n,
  Ui as r,
  Xi as i,
  ja as a,
  zi as o
} from "/js/rules/regions.js";
import {
  $ as s,
  Gt as c,
  S as l,
  gt as u,
  ht as d,
  o as f,
  t as p,
  v as m,
  vt as h,
  yt as g
} from "/js/game/curves.js";
import {
  f as _,
  p as v,
  s as y,
  t as b,
  u as x
} from "/js/game/textures.js";
import {
  l as S
} from "/js/rules/rules.js";
import {
  t as C
} from "/js/effects/snow-column.js";
import {
  t as w
} from "/js/effects/ki-cracks.js";
import {
  n as T
} from "/js/effects/landing.js";
var E = {
  pisada: .24,
  aviso: t.largo,
  empuje: 30,
  aturdimiento: .32,
  contacto: `emerger`
};

function D(e, t, n) {
  return o(e, t) <= n
}
var O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;       // achatado del piso (radio en y / radio en x)
uniform float uH;       // alto / radio en x
uniform float uFront;   // 1: cara de adelante; 0: cara de atrás
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGrow;    // 0..1: cuánto subió
uniform float uFall;    // 0..1: cuánto se derrumbó
uniform float uHeat;    // 0..1: lava al rojo
uniform vec4 uColor;

const vec3 DIRT_DARK = vec3(0.40, 0.22, 0.10);
const vec3 DIRT = vec3(0.66, 0.42, 0.20);
const vec3 OCHRE = vec3(0.90, 0.66, 0.34);
const vec3 LAVA_DEEP = vec3(0.62, 0.12, 0.03);
const vec3 LAVA = vec3(1.00, 0.42, 0.07);
const vec3 LAVA_HOT = vec3(1.00, 0.80, 0.38);

${x}

${y}

void main() {
  float X = vUV.x;
  float Y = vUV.y;
  float t = uTime;
  float side = uFront > 0.5 ? 1.0 : -1.0;
  float z0 = side * sqrt(max(0.0, 1.0 - min(1.0, X * X)));
  float h0 = (z0 * uK - Y) / uH;
  // la base se abre (el piso que revienta), la punta se infla en polvo y los costados empujan
  float wob = (fbm(vec2(h0 * 2.6 - t * 2.4, uSeed)) - 0.5) * 0.5;
  float r = 1.0 + 0.7 * (1.0 - smoothstep(0.0, 0.2, h0)) + 0.55 * smoothstep(0.5, 1.0, h0) + wob + uFall * 0.4;
  float xs = X / r;
  float inside = 1.0 - abs(xs);
  float z = side * sqrt(max(0.0, 1.0 - min(1.0, xs * xs)));
  float h = (z * uK * r - Y) / uH;
  float th = atan(xs, z);
  // tierra que sube a chorros, terrones y vetas de lava que corren hacia arriba
  float flow = fbm(vec2(th * 1.4 + uSeed, h * 3.2 - t * 4.2));
  float clods = fbm(vec2(th * 3.4 - uSeed, h * 8.0 - t * 6.5));
  float veins = smoothstep(0.56, 0.82, fbm(vec2(th * 2.2 + uSeed * 1.3, h * 4.6 - t * 5.5)));
  float dens = 0.5 + 0.55 * flow + 0.35 * clods;
  float edge = smoothstep(0.0, 0.5, inside + (clods - 0.5) * 0.7);
  float base = smoothstep(-0.03, 0.05, h);
  // la punta: se deshace en nube; al derrumbarse baja
  float tope = mix(1.0, 0.25, uFall);
  float top = 1.0 - smoothstep(tope - 0.28, tope + 0.05, h + (flow - 0.5) * 0.45);
  float grow = 1.0 - smoothstep(uGrow - 0.14, uGrow, h);
  float a0 = clamp(dens, 0.0, 1.0) * edge * base * top * grow * (inside > -0.25 ? 1.0 : 0.0);
  // lava: vetas que suben y la base al rojo, más donde se mira a través de la columna
  float heat = uHeat * clamp(veins * 0.95 + (1.0 - smoothstep(0.0, 0.45, h)) * 0.55 * smoothstep(0.2, 0.8, inside), 0.0, 1.0);
  vec3 col = mix(DIRT_DARK, DIRT, clamp(flow * 1.2 - 0.1, 0.0, 1.0));
  col = mix(col, OCHRE, smoothstep(0.62, 0.9, clods) * 0.7 * (uFront > 0.5 ? 1.0 : 0.6));
  // nube de polvo de arriba: más clara y sin lava
  float dust = smoothstep(0.55, 0.95, h);
  col = mix(col, mix(DIRT, OCHRE, 0.5), dust * 0.6);
  heat *= 1.0 - dust;
  vec3 lava = mix(LAVA_DEEP, LAVA, smoothstep(0.1, 0.6, heat));
  lava = mix(lava, LAVA_HOT, smoothstep(0.65, 1.0, heat));
  col = mix(col, lava, smoothstep(0.05, 0.5, heat));
  if (uFront < 0.5) col *= 0.8;
  float alpha = clamp(a0 * (uFront > 0.5 ? 0.9 : 0.96), 0.0, 1.0);
  // la lava ilumina: un poco de color sumado (alfa no crece)
  vec3 rgb = col * alpha + lava * heat * alpha * 0.25;
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  k = {
    wide: 2.6,
    top: 1.25,
    bottom: 1.8
  },
  A = class extends C {
    constructor(e, t) {
      super({
        fragment: O,
        name: `eruption-column`,
        uniforms: {
          uK: {
            value: .5,
            type: `f32`
          },
          uH: {
            value: 4,
            type: `f32`
          },
          uFront: {
            value: +!!e,
            type: `f32`
          },
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: t,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          },
          uGrow: {
            value: 0,
            type: `f32`
          },
          uFall: {
            value: 0,
            type: `f32`
          },
          uHeat: {
            value: 1,
            type: `f32`
          }
        }
      })
    }
    draw(e) {
      let t = this.placeColumn(e, k);
      if (!t) return;
      let n = this.u;
      n.uK = t.ry / t.rx, n.uH = t.hs / t.rx, n.uTime = e.time, n.uAlpha = e.alpha, n.uGrow = e.grow, n.uFall = e.fall, n.uHeat = e.heat
    }
  },
  j = {
    dirt: 9068600,
    ochre: 13803610,
    dust: 13215610,
    lavaDeep: 11545098,
    lava: 16738836,
    lavaHot: 16762976,
    rock: 10251328,
    flash: 16751168,
    casterTint: 15249520
  },
  M = {
    veta: .22,
    columna: .55,
    alto: 88,
    sube: .12,
    sostiene: .32,
    cae: .5,
    enfria: 1.3
  },
  N = {
    veta: 70,
    temblor: 26
  },
  P = class {
    ctx;
    regla;
    cracks = new w;
    back;
    front;
    acc = {
      veta: 0,
      temblor: 0
    };
    t = 0;
    te = 0;
    quitarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = Math.random() * 40;
      this.back = new A(!1, n), this.front = new A(!0, n), (t.caster.container.parent ?? e.fx.world).addChild(this.back.mesh, this.front.mesh), this.cracks.mesh.tint = 16751206, e.fx.floor.addChild(this.cracks.mesh), t.caster.flashTint(j.casterTint, E.pisada), this.stomp(), this.quitarOyente = h(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.nombre === `erupcion` && this.erupt()
      })
    }
    get caster() {
      return this.regla.caster
    }
    get centro() {
      return this.regla.centro
    }
    get desde() {
      return this.regla.desde
    }
    get dir() {
      return this.regla.dir
    }
    get radio() {
      return this.regla.radio
    }
    update(e) {
      return this.caster.isRetired ? !0 : (this.t += e, this.regla.fase === `aviso` ? (this.updateWarning(e), !1) : (this.te = this.t - E.aviso, this.drawEruption(), this.te >= Math.max(M.enfria, M.sube + M.sostiene + M.cae)))
    }
    destroy() {
      this.quitarOyente(), this.cracks.destroy(), this.back.destroy(), this.front.destroy()
    }
    updateWarning(e) {
      let t = p(this.t / E.aviso),
        n = p(this.t / M.veta),
        r = p((this.t - M.veta * .8) / .12);
      this.cracks.draw({
        center: this.centro,
        radio: this.radio,
        dir: this.dir,
        camX: this.ctx.fx.camX,
        time: this.t * (1 + t),
        warn: r * (.3 + .35 * t),
        crack: r * (.2 + .4 * f(t)),
        heat: .45 + .15 * t,
        dent: 0,
        alpha: 1
      }), n < 1 ? this.emitVein(e, n) : this.emitTremor(e, t), n >= 1 && Math.random() < e * 8 && this.ctx.fx.shake(1.2 + 1.5 * t, .06)
    }
    erupt() {
      let e = this.regla.golpeados.length > 0;
      for (let e of this.regla.golpeados) e.flashTint(j.lava, .16);
      this.ctx.fx.flash(j.flash, e ? .2 : .12, .18), this.ctx.fx.shake(e ? this.regla.fuerte ? 11 : 9 : 6, .32), this.burst(e ? 1 : .8)
    }
    drawEruption() {
      let e = M,
        t = this.te,
        n = f(p(t / e.sube)),
        r = p((t - e.sube - e.sostiene) / e.cae),
        i = 1 - p((t - e.sube) / (e.sostiene + e.cae)),
        a = 1 - p((r - .6) / .4),
        o = {
          center: this.centro,
          radio: this.radio * e.columna,
          alto: e.alto,
          camX: this.ctx.fx.camX,
          time: this.t,
          alpha: a,
          grow: n,
          fall: f(r),
          heat: i
        };
      this.back.draw(o), this.front.draw(o), this.back.mesh.zIndex = -this.centro.z - this.radio * e.columna, this.front.mesh.zIndex = -this.centro.z + this.radio * e.columna;
      let s = p(t / e.enfria);
      this.cracks.draw({
        center: this.centro,
        radio: this.radio,
        dir: this.dir,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: Math.max(0, .35 - t * 4),
        crack: .6 + .4 * f(p(t / .14)),
        heat: .6 * (1 - s),
        dent: .85 * f(p(t / .1)),
        alpha: 1 - p((s - .75) / .25)
      })
    }
    screen(e, t = 0) {
      let n = a(e.x, e.z, this.ctx.fx.camX);
      return {
        x: n.sx,
        y: n.sy - t * n.scale,
        s: n.scale
      }
    }
    stomp() {
      let e = b(),
        t = this.screen(this.desde),
        n = t.s;
      this.ctx.fx.smoke.burst(8, () => {
        let r = Math.random() * Math.PI * 2,
          i = (60 + Math.random() * 60) * n;
        return {
          texture: e.puff,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .35 - 10 * n,
          drag: 3,
          life: .45 + Math.random() * .2,
          scaleFrom: .22 * n,
          scaleTo: .55 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: j.dust,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      }), this.ctx.fx.shake(2.5, .1)
    }
    emitVein(e, t) {
      let n = b();
      for (this.acc.veta += e * N.veta; this.acc.veta >= 1;) {
        --this.acc.veta;
        let e = Math.max(0, t - Math.random() * .12),
          r = {
            x: this.desde.x + (this.centro.x - this.desde.x) * e,
            z: this.desde.z + (this.centro.z - this.desde.z) * e
          },
          i = this.screen(r),
          a = i.s;
        Math.random() < .55 ? this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x + (Math.random() - .5) * 8 * a,
          y: i.y,
          vx: (Math.random() - .5) * 30 * a,
          vy: -(20 + Math.random() * 30) * a,
          drag: 2,
          life: .4 + Math.random() * .2,
          scaleFrom: .14 * a,
          scaleTo: .36 * a,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.dust : j.dirt,
          rotation: Math.random() * 6.28,
          depthScale: a
        }) : this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: i.x,
          y: i.y,
          vx: (Math.random() - .5) * 50 * a,
          vy: -(80 + Math.random() * 90) * a,
          gravity: 420 * a,
          drag: .8,
          life: .35 + Math.random() * .15,
          scaleFrom: .12 * a,
          scaleTo: .03 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.lava : j.lavaHot,
          blend: `normal`,
          depthScale: a
        })
      }
    }
    emitTremor(e, t) {
      let n = b();
      for (this.acc.temblor += e * N.temblor * (.6 + t); this.acc.temblor >= 1;) {
        --this.acc.temblor;
        let e = Math.random() * Math.PI * 2,
          t = Math.sqrt(Math.random()) * this.radio,
          r = this.screen({
            x: this.centro.x + Math.cos(e) * t,
            z: this.centro.z + Math.sin(e) * t
          }),
          i = r.s;
        Math.random() < .55 ? this.ctx.fx.particles.spawn({
          texture: n.rock,
          x: r.x,
          y: r.y,
          vx: (Math.random() - .5) * 20 * i,
          vy: -(50 + Math.random() * 50) * i,
          gravity: 420 * i,
          life: .28,
          scaleFrom: .16 * i,
          scaleTo: .14 * i,
          alphaFrom: 1,
          alphaTo: .6,
          tint: Math.random() < .5 ? j.dirt : j.rock,
          blend: `normal`,
          rotation: Math.random() * 6.28,
          rotationSpeed: 8,
          depthScale: i
        }) : this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: r.x,
          y: r.y,
          vx: 0,
          vy: -14 * i,
          drag: 1.5,
          life: .4,
          scaleFrom: .1 * i,
          scaleTo: .26 * i,
          alphaFrom: .35,
          alphaTo: 0,
          tint: j.dust,
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
    burst(e) {
      let t = b(),
        n = this.screen(this.centro),
        r = n.s,
        i = Math.abs(this.screen({
          x: this.centro.x + this.radio,
          z: this.centro.z
        }).x - n.x);
      this.ctx.fx.particles.burst(Math.round(26 * e), () => {
        let e = Math.random() * Math.PI * 2,
          a = Math.sqrt(Math.random());
        return {
          texture: t.rock,
          x: n.x + Math.cos(e) * a * i * .8,
          y: n.y + Math.sin(e) * a * i * .4,
          vx: Math.cos(e) * (40 + Math.random() * 90) * r,
          vy: -(300 + Math.random() * 260) * (1 - .5 * a) * r,
          gravity: 760 * r,
          drag: .4,
          life: .7 + Math.random() * .35,
          scaleFrom: (.3 + Math.random() * .3) * r,
          scaleTo: .18 * r,
          alphaFrom: 1,
          alphaTo: .4,
          tint: Math.random() < .5 ? j.dirt : j.rock,
          blend: `normal`,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(Math.round(22 * e), () => {
        let e = Math.random() * Math.PI * 2,
          a = Math.sqrt(Math.random()) * .6;
        return {
          texture: t.spark,
          x: n.x + Math.cos(e) * a * i,
          y: n.y + Math.sin(e) * a * i * .4 - 10 * r,
          vx: Math.cos(e) * (50 + Math.random() * 110) * r,
          vy: -(280 + Math.random() * 320) * r,
          gravity: 700 * r,
          drag: .3,
          life: .6 + Math.random() * .4,
          scaleFrom: (.14 + Math.random() * .1) * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: .2,
          tint: Math.random() < .35 ? j.lavaHot : Math.random() < .7 ? j.lava : j.lavaDeep,
          blend: `normal`,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(Math.round(18 * e), () => {
        let e = Math.random() * Math.PI * 2,
          a = i * 2.6 + Math.random() * i;
        return {
          texture: t.puff,
          x: n.x + Math.cos(e) * i * .25,
          y: n.y + Math.sin(e) * i * .12,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .42 - 8 * r,
          drag: 3.4,
          life: .7 + Math.random() * .35,
          scaleFrom: .3 * r,
          scaleTo: .9 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.dust : j.ochre,
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(Math.round(10 * e), () => ({
        texture: t.puff,
        x: n.x + (Math.random() - .5) * i * .6,
        y: n.y - Math.random() * 40 * r,
        vx: (Math.random() - .5) * 50 * r,
        vy: -(90 + Math.random() * 90) * r,
        drag: 1.6,
        life: .8 + Math.random() * .4,
        scaleFrom: .3 * r,
        scaleTo: .8 * r,
        alphaFrom: .45,
        alphaTo: 0,
        tint: Math.random() < .5 ? j.dirt : j.ochre,
        rotation: Math.random() * 6.28,
        rotationSpeed: 1,
        depthScale: r
      }))
    }
  },
  F = class {
    caster;
    move;
    radio;
    centro;
    desde;
    dir;
    id = d();
    fase = `aviso`;
    t = 0;
    golpeados = [];
    fuerte = !1;
    ctx;
    soltado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 45, this.centro = r, this.desde = t.pos, this.dir = v(t.pos, r, i(t.direction)), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`HitGround`, `Attack`, `Charge`)
    }
    update(e) {
      return this.caster.isRetired ? !0 : (this.t += e * (this.fase === `aviso` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.t >= E.pisada && this.soltar(), this.fase !== `aviso` || this.t < E.aviso ? !1 : (this.erupcionar(), !0))
    }
    destroy() {
      this.soltar()
    }
    erupcionar() {
      this.fase = `erupcion`;
      for (let e of s(this.ctx, this.caster)) {
        if (!D(this.centro, e.pos, this.radio) || r(E.contacto, e.estado) === 0 || e.isInvulnerable) continue;
        let t = m(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: E.contacto,
          knockback: E.empuje,
          stun: E.aturdimiento
        }, this.centro);
        if (!t) continue;
        this.golpeados.push(e), this.fuerte ||= t.efectividad > 1;
        let i = this.move.bajar;
        t.dano > 0 && i && n(i.prob, c(this.ctx).siguiente) && l(this.ctx, e, i.stat, i.etapas, i.segundos)
      }
      g(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `erupcion`,
        t: this.t,
        en: this.centro
      })
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.caster.isAlive && !this.caster.isRetired && this.caster.lockControl(!1))
    }
  };

function I(e, t, n, r, i) {
  let a = new F(e, t, n, S(e, t, r, _(n)));
  return i?.(a), u(e).add(a), !0
}
var L = {
  ...e,
  cast: (e, t, n, r) => I(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= _(e) * .95,
    lead: () => E.aviso * .6
  },
  cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new P(e, t))),
  indicator: T(E.contacto, 45, e => _(e))
};
export {
  L as
  default
};
