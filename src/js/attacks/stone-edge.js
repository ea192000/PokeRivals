import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  In as r,
  Mi as i,
  Ri as a,
  Ui as o,
  Vi as s,
  Xi as c,
  ja as l,
  uo as u
} from "/js/rules/regions.js";
import {
  $ as d,
  D as f,
  Gt as p,
  a as ee,
  gt as m,
  ht as h,
  l as g,
  n as _,
  o as v,
  t as y,
  v as b,
  vt as x,
  yt as te
} from "/js/game/curves.js";
import {
  _ as S,
  d as C,
  f as w,
  g as T,
  n as E,
  p as D,
  t as O,
  u as ne
} from "/js/game/textures.js";
import {
  m as re
} from "/js/game/index.js";
import {
  o as k,
  s as A
} from "/js/game/indicator-shapes.js";
import {
  F as j,
  I as M,
  L as N,
  M as P,
  N as F,
  P as I,
  j as L
} from "/js/rules/rules.js";
import {
  t as R
} from "/js/game/battle-events.js";
import {
  n as z
} from "/js/game/water-puddle.js";
import {
  n as B,
  t as V
} from "/js/effects/rock-art.js";
import {
  c as H,
  l as U,
  t as ie
} from "/js/effects/rock-shapes.js";
import {
  n as W,
  r as G,
  t as K
} from "/js/effects/rock-mesh.js";
import {
  t as q
} from "/js/effects/ground-break-art.js";
var J = 30,
  Y = e => `vec3(${((e>>16&255)/255).toFixed(3)}, ${((e>>8&255)/255).toFixed(3)}, ${((e&255)/255).toFixed(3)})`,
  ae = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;    // medio lado de la grilla (mundo)
uniform vec2 uDir;      // eje de la fila (mundo, unitario)
uniform float uLen;     // largo de la fila (mundo); la grilla está centrada en su mitad
uniform float uHalf;    // medio ancho de lo que pega (mundo)
uniform float uCrack;   // hasta dónde se abrió la grieta (mundo)
uniform float uFront;   // hasta dónde llegó la tierra removida (mundo); < 0 nada
uniform float uFade;    // 1..0 al final
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;
${ne}
${E}
const vec3 CRACK = ${Y(V.crack)};
const vec3 CRATER = ${Y(V.crater)};
const vec3 DUST = ${Y(V.dust)};

void main() {
  vec2 wp = vUV * uGrid;
  float a = dot(wp, uDir) + uLen * 0.5;
  float c = dot(wp, vec2(-uDir.y, uDir.x));
  // la grieta principal serpentea a lo largo del eje
  float wob = (fbm(vec2(a * 0.045, uSeed)) - 0.5) * 9.0;
  float cc = abs(c - wob);
  float along = smoothstep(-4.0, 6.0, a) * (1.0 - smoothstep(uCrack - 6.0, uCrack + 2.0, a));
  float width = 2.4 + 2.6 * fbm(vec2(a * 0.12, uSeed + 3.0));
  float crack = (1.0 - smoothstep(width * 0.4, width, cc)) * along;
  // ramas cortas que salen al costado (ruido estirado)
  float branchN = fbm(vec2(a * 0.09 + uSeed, c * 0.35));
  float branches = smoothstep(0.62, 0.7, branchN) * (1.0 - smoothstep(0.0, uHalf * 1.3, cc)) * along * 0.8;
  // tierra levantada y oscurecida alrededor de la grieta (mientras se abre, angosta; con los pilares, el ancho que pega)
  float n = fbm(wp * 0.11 + uSeed);
  float halo = (1.0 - smoothstep(width, width + 12.0 + n * 6.0, cc + (n - 0.5) * 5.0)) * along * 0.42;
  float frontOn = uFront < 0.0 ? 0.0 : 1.0;
  float churn = frontOn * (1.0 - smoothstep(uHalf * 0.75, uHalf * 1.1, cc + (n - 0.5) * 6.0))
              * smoothstep(-2.0, 10.0, a) * (1.0 - smoothstep(uFront - 4.0, uFront + 6.0, a));
  float shade = clamp(max(halo, churn * (0.42 + 0.2 * n)), 0.0, 1.0);
  vec3 col = mix(CRATER, CRACK, crack);
  // polvo claro en el labio de la grieta
  float lip = (1.0 - smoothstep(width, width + 3.0, cc)) * smoothstep(width * 0.6, width, cc) * along;
  col = mix(col, DUST, lip * 0.5 * (1.0 - crack));
  float alpha = clamp(max(crack * 0.92, max(branches * 0.6, shade)) + lip * 0.25, 0.0, 1.0) * uFade;
  vec2 e = abs(vUV);
  alpha *= 1.0 - smoothstep(0.88, 1.0, max(e.x, e.y));
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  oe = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = z({
        x: 0,
        z: 0
      }, 1, 0, J);
      this.geometry = new S({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: C,
          fragment: ae,
          name: `stone-edge-fissure`
        },
        resources: {
          fissureUniforms: {
            uGrid: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uLen: {
              value: 1,
              type: `f32`
            },
            uHalf: {
              value: 1,
              type: `f32`
            },
            uCrack: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: -1,
              type: `f32`
            },
            uFade: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.fissureUniforms.uniforms, this.mesh = new T({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.fade > .002 && e.largo > 0;
      if (this.mesh.visible = t, !t) return;
      let n = {
          x: e.origen.x + e.dir.x * e.largo * .5,
          z: e.origen.z + e.dir.z * e.largo * .5
        },
        r = e.largo * .5 + e.half + 12;
      this.geometry.positions = z(n, r, e.camX, J).positions;
      let i = this.u;
      i.uGrid = r, i.uDir = new Float32Array([e.dir.x, e.dir.z]), i.uLen = e.largo, i.uHalf = e.half, i.uCrack = e.crack, i.uFront = e.front, i.uFade = e.fade, i.uTime = e.time
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  X = {
    rise: .12,
    crack: .17,
    heave: .08,
    stand: .4,
    sink: .3,
    look: 1,
    tall: 1.3,
    leanForward: .38,
    leanSide: .16,
    fissureFade: .35
  },
  se = {
    tremor: 70
  },
  ce = class {
    ctx;
    caster;
    regla;
    origen;
    dir;
    largo;
    radio;
    pilares;
    fissure = new oe;
    ground = new q;
    acc = {
      tremor: 0
    };
    soltarOyente;
    t = 0;
    tBrote = null;
    resto = !1;
    cancelled = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.origen = t.origen, this.dir = t.dir, this.largo = t.largo, this.radio = t.radio, B();
      let n = this.caster.container.parent ?? e.fx.world,
        r = Math.floor(Math.random() * 1e3);
      this.pilares = t.pilares.map((e, t) => {
        let i = r + t * 3,
          a = new W(G(`pilar`, i));
        return n.addChild(a.mesh), {
          plan: e,
          rock: a,
          seed: i,
          yaw: Math.random() * 6.28,
          size: .88 + Math.random() * .24,
          height: .8 + Math.random() * .4,
          lean: e.lado,
          cracked: !1,
          risen: !1,
          crumbled: !1,
          sunk: !1
        }
      }), e.fx.floor.addChild(this.fissure.mesh, this.ground.mesh), this.soltarOyente = x(e).escuchar(e => this.alEmitir(e))
    }
    update(e) {
      return this.t += e, this.cancelled ? (this.cancel(), !0) : this.tBrote === null || this.t <= this.tBrote ? (this.updateWarning(e), !1) : this.updateErupt()
    }
    destroy() {
      this.soltarOyente(), this.fissure.destroy(), this.ground.destroy();
      for (let e of this.pilares) e.rock.destroy()
    }
    alEmitir(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) switch (e.nombre) {
        case `ahogo`:
          this.cancelled = !0;
          break;
        case `brote`:
          this.tBrote = e.t, this.ctx.fx.shake(4, .15);
          break;
        case `resto`:
          this.resto = !0;
          break;
        case `golpe`:
        case `critico`:
          e.a && this.golpe(e.a, e.nombre === `critico`)
      }
    }
    sinceSprout(e) {
      return this.t - L.aviso - e.plan.brota
    }
    pits() {
      let e = X;
      return this.pilares.map(t => {
        let n = this.sinceSprout(t),
          r = v(g(n, -e.crack, -.02)),
          i = g(n, -e.heave, .02);
        return {
          at: t.plan.pos,
          radius: this.radio * 1.7,
          open: r,
          crater: .55 * g(n, -.03, .06),
          heave: i,
          glow: 1 - g(n, .02, .3),
          seed: t.seed * .07,
          fade: 1 - g(n, e.stand + e.sink * .5, e.stand + e.sink + e.fissureFade)
        }
      })
    }
    updateWarning(e) {
      let t = g(this.t, 0, L.aviso);
      this.fissure.draw({
        origen: this.origen,
        dir: this.dir,
        largo: this.largo,
        half: this.radio + u.bodyRadius,
        crack: this.largo * Math.min(1, t * 1.25),
        front: -1,
        fade: 1,
        camX: this.ctx.fx.camX,
        time: this.t
      }), this.ctx.fx.shake(1.2 + 1.6 * t, .06), this.emitTremor(e, t), this.updateGround()
    }
    updateErupt() {
      let e = this.t - (this.tBrote ?? 0),
        t = M(e, this.largo);
      for (let t of this.pilares) this.updatePilar(t, e);
      this.updateGround();
      let n = F(this.largo) + X.stand + X.sink,
        r = 1 - y((e - n) / X.fissureFade);
      return this.fissure.draw({
        origen: this.origen,
        dir: this.dir,
        largo: this.largo,
        half: this.radio + u.bodyRadius,
        crack: this.largo,
        front: t,
        fade: r,
        camX: this.ctx.fx.camX,
        time: this.t
      }), this.resto && r <= 0 && this.pilares.every(e => e.sunk)
    }
    golpe(e, t) {
      let n = e.bodyScreenPoint,
        r = e.depthScale;
      e.reproject(), e.flashTint(V.dust, .14), this.ctx.fx.shake(t ? 9 : 6.5, .22), this.ctx.fx.flash(V.lip, t ? .2 : .12, .12), t && this.ctx.fx.floatingText(f(e), R().critico, 16765562, r * 1.1), this.emitHit(n.x, n.y, r, t)
    }
    updateGround() {
      let e = this.ctx.fx.camX;
      for (let t of this.pilares) {
        if (t.cracked || this.sinceSprout(t) < -X.crack * .7) continue;
        t.cracked = !0;
        let n = l(t.plan.pos.x, t.plan.pos.z, e);
        this.crackDust(n.sx, n.sy, n.scale)
      }
      this.ground.draw(this.pits(), e, 1, this.t)
    }
    updatePilar(e, t) {
      let n = t - e.plan.brota;
      if (n < 0 || e.sunk) {
        e.rock.hide();
        return
      }
      let r = this.ctx.fx.camX,
        i = l(e.plan.pos.x, e.plan.pos.z, r),
        a = i.scale,
        o = this.radio;
      e.risen || this.rise(e, i.sx, i.sy, a);
      let s = ee(y(n / X.rise), 2.2),
        c = g(n, X.stand, X.stand + X.sink);
      if (c >= 1) {
        e.sunk = !0, e.rock.hide();
        return
      }
      c > 0 && !e.crumbled && (e.crumbled = !0, this.crumble(i.sx, i.sy, a));
      let u = o * a * X.look * e.size,
        d = X.tall * e.height * (1 + .12 * Math.max(0, s - 1)),
        f = (K * d + .4) * Math.cos(ie) * u,
        p = y(s) * (1 - _(c));
      e.rock.mesh.zIndex = -e.plan.pos.z, e.rock.draw({
        floorX: i.sx,
        floorY: i.sy,
        unit: u,
        height: -3 * a - f * (1 - p),
        scale: [1, d, 1],
        rot: U({
          yaw: e.yaw,
          inclina: X.leanForward * (.7 + .6 * (e.height - .8) / .4),
          hacia: this.dir,
          rueda: H(-e.lean * X.leanSide)
        }),
        alpha: 1 - g(c, .85, 1),
        flash: .4 * (1 - y(n / .1)),
        soil: .85,
        dust: .15,
        crack: .7
      }), s < 1 && this.fallingDust(i.sx, i.sy - f * p, a)
    }
    crackDust(e, t, n) {
      let r = O(),
        i = B(),
        a = this.radio;
      this.ctx.fx.smoke.burst(4, () => ({
        texture: r.puff,
        x: e + (Math.random() - .5) * a * 1.6 * n,
        y: t + (Math.random() - .5) * a * .5 * n,
        vx: (Math.random() - .5) * 20 * n,
        vy: -(25 + Math.random() * 25) * n,
        drag: 1.8,
        life: .4 + Math.random() * .2,
        scaleFrom: .12 * n,
        scaleTo: .4 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: V.dust,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: n
      })), this.ctx.fx.particles.burst(4, o => ({
        texture: i[o % i.length] ?? r.rock,
        x: e + (Math.random() - .5) * a * 1.4 * n,
        y: t + (Math.random() - .5) * a * .4 * n,
        vx: (Math.random() - .5) * 40 * n,
        vy: -(60 + Math.random() * 60) * n,
        gravity: 700 * n,
        life: .25 + Math.random() * .1,
        scaleFrom: (.06 + Math.random() * .05) * n,
        scaleTo: .05 * n,
        alphaFrom: 1,
        alphaTo: .6,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 12,
        depthScale: n
      }))
    }
    fallingDust(e, t, n) {
      if (Math.random() > .7) return;
      let r = O(),
        i = this.radio,
        a = Math.random() < .5 ? -1 : 1;
      this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: e + a * i * (.5 + Math.random() * .4) * n,
        y: t + Math.random() * 5 * n,
        vx: a * 14 * n,
        vy: (30 + Math.random() * 30) * n,
        gravity: 60 * n,
        drag: 1.2,
        life: .4 + Math.random() * .2,
        scaleFrom: .12 * n,
        scaleTo: .36 * n,
        alphaFrom: .65,
        alphaTo: 0,
        tint: Math.random() < .5 ? V.dust : V.dustDark,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: n
      })
    }
    rise(e, t, n, r) {
      e.risen = !0;
      let i = O(),
        a = this.radio;
      this.ctx.fx.shake(2.6, .1), this.ctx.fx.smoke.burst(7, e => {
        let o = e / 7 * Math.PI * 2 + Math.random() * .5,
          s = (70 + Math.random() * 70) * r;
        return {
          texture: i.puff,
          x: t + Math.cos(o) * a * .5 * r,
          y: n + Math.sin(o) * a * .2 * r,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .3 - 40 * r,
          drag: 2.4,
          life: .45 + Math.random() * .25,
          scaleFrom: .22 * r,
          scaleTo: .6 * r,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .6 ? V.dust : V.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      });
      let o = B();
      this.ctx.fx.particles.burst(10, e => {
        let s = -Math.PI / 2 + (Math.random() - .5) * 1.6,
          c = (180 + Math.random() * 200) * r;
        return {
          texture: o[e % o.length] ?? i.rock,
          x: t + (Math.random() - .5) * a * r,
          y: n - Math.random() * 10 * r,
          vx: Math.cos(s) * c,
          vy: Math.sin(s) * c,
          gravity: 900 * r,
          drag: .3,
          life: .45 + Math.random() * .25,
          scaleFrom: (.1 + Math.random() * .12) * r,
          scaleTo: .07 * r,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(4, () => ({
        texture: i.streak,
        x: t + (Math.random() - .5) * a * 1.4 * r,
        y: n - (20 + Math.random() * 30) * r,
        vx: 0,
        vy: -260 * r,
        drag: 6,
        life: .14,
        scaleFrom: .5 * r,
        scaleTo: .15 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: V.dust,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: r
      }))
    }
    crumble(e, t, n) {
      let r = O(),
        i = this.radio;
      this.ctx.fx.particles.burst(5, () => {
        let a = -Math.PI / 2 + (Math.random() - .5) * 2,
          o = (40 + Math.random() * 70) * n;
        return {
          texture: r.rock,
          x: e + (Math.random() - .5) * i * n,
          y: t - Math.random() * i * 3 * n,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          gravity: 600 * n,
          life: .35 + Math.random() * .2,
          scaleFrom: (.1 + Math.random() * .08) * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: .4,
          tint: Math.random() < .5 ? V.tones[1] : V.tones[2],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(3, () => ({
        texture: r.puff,
        x: e + (Math.random() - .5) * i * n,
        y: t - Math.random() * i * n,
        vx: (Math.random() - .5) * 30 * n,
        vy: -18 * n,
        drag: 1.6,
        life: .5 + Math.random() * .2,
        scaleFrom: .22 * n,
        scaleTo: .55 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: V.dust,
        rotation: Math.random() * 6.28,
        depthScale: n
      }))
    }
    emitTremor(e, t) {
      let n = O(),
        r = this.ctx.fx.camX;
      for (this.acc.tremor += e * se.tremor; this.acc.tremor >= 1;) {
        --this.acc.tremor;
        let e = Math.random() * this.largo * Math.min(1, t * 1.25),
          i = l(this.origen.x + this.dir.x * e, this.origen.z + this.dir.z * e, r),
          a = i.scale,
          o = Math.random() < .65;
        this.ctx.fx.particles.spawn({
          texture: o ? n.rock : n.puff,
          x: i.sx + (Math.random() - .5) * 14 * a,
          y: i.sy,
          vx: (Math.random() - .5) * 30 * a,
          vy: -(o ? 90 + Math.random() * 80 : 20) * a,
          gravity: o ? 700 * a : 0,
          drag: o ? .3 : 2,
          life: o ? .3 : .45,
          scaleFrom: (o ? .07 + Math.random() * .06 : .16) * a,
          scaleTo: (o ? .05 : .35) * a,
          alphaFrom: o ? 1 : .5,
          alphaTo: 0,
          tint: o ? V.tones[1] : V.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: a
        })
      }
    }
    emitHit(e, t, n, r) {
      let i = O(),
        a = r ? 1.5 : 1;
      this.ctx.fx.particles.burst(Math.round(12 * a), () => {
        let r = Math.atan2(-.6, this.dir.x >= 0 ? 1 : -1) + (Math.random() - .5) * 2.2,
          a = (200 + Math.random() * 220) * n;
        return {
          texture: i.rock,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a,
          gravity: 800 * n,
          drag: .4,
          life: .45 + Math.random() * .2,
          scaleFrom: (.14 + Math.random() * .14) * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: .4,
          tint: V.tones[Math.floor(Math.random() * 3)] ?? V.tones[1],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(Math.round(8 * a), () => {
        let a = Math.random() * Math.PI * 2,
          o = (260 + Math.random() * 200) * n;
        return {
          texture: i.streak,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .7,
          drag: 6,
          life: .18 + Math.random() * .1,
          scaleFrom: .4 * n,
          scaleTo: .1 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: r ? 16773840 : V.dust,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(Math.round(5 * a), () => {
        let r = Math.random() * Math.PI * 2,
          a = (50 + Math.random() * 70) * n;
        return {
          texture: i.puff,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a * .6 - 20 * n,
          drag: 2.4,
          life: .5 + Math.random() * .3,
          scaleFrom: .28 * n,
          scaleTo: .7 * n,
          alphaFrom: .7,
          alphaTo: 0,
          tint: V.dust,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    cancel() {
      this.fissure.hide(), this.ground.hide();
      for (let e of this.pilares) e.rock.hide()
    }
  },
  le = class {
    caster;
    move;
    origen;
    dir;
    largo;
    radio;
    pilares;
    id = h();
    fase = `aviso`;
    t = 0;
    te = 0;
    fullStrike = !1;
    ctx;
    hitsAtStart;
    golpeados = new Set;
    released = !1;
    constructor(e, t, r, a) {
      this.ctx = e, this.caster = t, this.move = r, this.origen = t.pos, this.dir = D(t.pos, a, c(t.direction)), this.radio = r.radio ?? 13, this.largo = i(this.origen, this.dir, w(r) || 150, n(this.ctx)), this.hitsAtStart = t.hitsTaken, this.pilares = N(this.origen, this.dir, this.largo, p(e).siguiente), t.lockControl(!0), t.faceTowardWorld(a), t.playOnce(`Strike`, `Attack`, `Charge`)
    }
    update(e) {
      return this.t += e, this.fase === `aviso` ? re(this.caster, this.hitsAtStart, this.t - e, L.aviso) ? (this.avisar(`ahogo`), this.release(), !0) : (this.t >= L.aviso && (this.fase = `brote`, this.te = 0, this.avisar(`brote`)), !1) : this.updateBrote(e)
    }
    destroy() {
      this.release()
    }
    updateBrote(e) {
      this.te += e;
      let t = M(this.te, this.largo),
        n = F(this.largo);
      return this.fase === `brote` && this.te >= n + L.recupera && (this.fase = `resto`, this.release(), this.avisar(`resto`)), this.fullStrike ||= (this.golpear(t), t >= this.largo), this.fase === `resto` && this.fullStrike
    }
    golpear(e) {
      let t = this.radio + u.bodyRadius;
      for (let n of d(this.ctx, this.caster)) {
        if (this.golpeados.has(n) || n.isInvulnerable || o(L.contacto, n.estado) === 0 || !I(this.origen, this.dir, e, t + s(n), n.pos)) continue;
        this.golpeados.add(n);
        let r = P(this.dir, c(n.direction)),
          i = (n.x - this.origen.x) * this.dir.x + (n.z - this.origen.z) * this.dir.z,
          a = {
            x: this.origen.x + this.dir.x * (i - 30),
            z: this.origen.z + this.dir.z * (i - 30)
          },
          l = b(this.ctx, this.caster, n, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: L.contacto,
            factor: j(r),
            knockback: L.empuje,
            stun: L.aturdimiento
          }, a);
        l && !l.bloqueado && this.avisar(r ? `critico` : `golpe`, {
          a: n,
          dano: l.dano
        })
      }
    }
    avisar(e, t = {}) {
      te(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  };

function Z(e, t, n, r, i) {
  let a = new le(e, t, n, r);
  return i?.(a), m(e).add(a), !0
}
var ue = {
    ...r,
    cast: (e, t, n, r) => Z(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t >= L.primero && t <= (w(e) || 150) * .9,
      oportunidad: (e, {
        self: t,
        player: n
      }) => P(a(t.pos, n.pos), c(n.direction)),
      lead: (e, t) => L.aviso + t / L.velocidad
    }
  },
  Q = (e, t, n) => i(e.pos, n, w(t) || 150, e.mapa),
  $ = e => e.radio ?? 13,
  de = {
    ...ue,
    cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new ce(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        e.arrow(t.pos, r, Q(t, n, r), k($(n)))
      },
      wouldHit(e) {
        let t = $(e.move) + u.bodyRadius;
        return A(e, L.contacto, e.caster.pos, e.toCursor, Q(e.caster, e.move, e.toCursor), () => t)
      }
    }
  };
export {
  de as
  default
};
