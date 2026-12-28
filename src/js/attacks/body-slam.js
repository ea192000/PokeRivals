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
  ai as s,
  eo as c,
  ii as l,
  ja as u,
  ni as dBase,
  ri as f,
  ti as p,
  uo as m
} from "/js/rules/regions.js";
import {
  $ as h,
  Gt as g,
  a as _,
  c as v,
  gt as y,
  ht as b,
  l as x,
  n as S,
  o as C,
  v as w,
  vt as T,
  xn as E,
  y as D,
  yt as O
} from "/js/game/curves.js";
import {
  _ as k,
  a as A,
  d as j,
  f as M,
  g as N,
  p as P,
  t as F,
  u as I
} from "/js/game/textures.js";
import {
  r as L
} from "/js/game/indicator-shapes.js";
import {
  l as R
} from "/js/rules/rules.js";
import {
  n as z
} from "/js/game/visual-random.js";
import {
  r as B
} from "/js/effects/headbutt-shapes.js";
import {
  t as V
} from "/js/effects/headbutt-art.js";
import { FallingGlow } from "/js/effects/falling-glow.js";
import { zoneScale } from "/js/effects/range.js";

// Heavy Slam and Heat Crash: power from how many times heavier the user is than the foe (official table)
var POWER_BY_RATIO = [[5, 120], [4, 100], [3, 80], [2, 60]],
  GLOW_FADE = .22;

function powerByWeightRatio(caster, rival) {
  let P = window.__PR_PASIVAS_COMBATE,
    a = P?.pesoKg?.(caster) ?? 0,
    b = P?.pesoKg?.(rival, caster) ?? 0;
  if (!(b > 0)) return 120;
  for (let [veces, poder] of POWER_BY_RATIO) if (a / b >= veces) return poder;
  return 40
}

// Body Slam; Heavy Slam and Heat Crash pass cfg: { tiempos, poder(caster, rival), glow: `blanco` | `fuego` }
function createBodySlam(reglas, cfg = {}) {
let d = { ...dBase, ...cfg.tiempos },
  // With tiempos.frena: it stops over the point for that part of the jump and then drops straight down
  bajaDesde = d.cima + (d.frena ?? 0),
  trayecto = d.frena ? (o, dst, e) => {
    if (e < d.cima) {
      let r = e / d.cima, k = 1 - (1 - r) * (1 - r);
      return { pos: { x: o.x + (dst.x - o.x) * k, z: o.z + (dst.z - o.z) * k }, altura: dBase.altura * Math.sin(r * Math.PI / 2) };
    }
    let k = e < bajaDesde ? 0 : (e - bajaDesde) / (1 - bajaDesde);
    return { pos: { x: dst.x, z: dst.z }, altura: dBase.altura * (1 - k * k) };
  } : s;
var H = 1.3,
  U = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uFall;    // 0..1: cuánto falta para que caiga (1 = ya cae)
uniform float uBurst;   // 0..1: el aplastón (el borde estalla y se apaga)
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SHADE = vec3(0.36, 0.28, 0.20);
const vec3 DUST = vec3(0.92, 0.84, 0.70);
const vec3 HOT = vec3(1.00, 0.97, 0.86);
const vec3 GOLD = vec3(1.00, 0.83, 0.45);

${I}

${A}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float th = atan(p.y, p.x);
  float t = uTime;
  float n = fbm(vec2(cos(th), sin(th)) * 2.0 + vec2(uSeed, rho * 2.5 - t * 1.5));
  // la sombra: más oscura al centro y a medida que cae
  float shade = (1.0 - smoothstep(0.0, 1.0, rho + (n - 0.5) * 0.15)) * mix(0.15, 0.5, uFall) * (1.0 - uBurst);
  // el borde: banda de polvo en el radio, más apretada y clara cuanto más cerca está de caer
  float w = mix(0.2, 0.09, uFall) + 0.18 * uBurst;
  float r = 1.0 + 0.12 * uBurst;
  float d = rho - r + (n - 0.5) * 0.1;
  float band = exp(-d * d / (w * w)) * smoothstep(0.25, 0.7, n + 0.25);
  float rim = band * mix(0.35, 0.85, uFall) * (1.0 - uBurst) + band * 1.2 * uBurst * (1.0 - uBurst) * 4.0;
  float edge = 1.0 - smoothstep(1.1, MARK_UV_F, rho);
  float aShade = shade * edge;
  float aRim = clamp(rim, 0.0, 1.0) * edge;
  vec3 rimCol = mix(DUST, HOT, uFall * 0.6 + uBurst);
  rimCol = mix(rimCol, GOLD, 0.25 * uBurst);
  // sombra multiplicativa en premultiplicado: color oscuro con su alfa; el borde, encima
  vec3 rgb = SHADE * aShade * (1.0 - aRim) + rimCol * aRim;
  float a = clamp(aShade + aRim - aShade * aRim, 0.0, 1.0);
  finalColor = vec4(rgb, a) * uAlpha * uColor;
}
`.replace(`MARK_UV_F`, H.toFixed(2)),
  W = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = B(0, 0, 1, 0, 1, 1, H);
      this.geometry = new k({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: j,
          fragment: U,
          name: `body-slam-mark`
        },
        resources: {
          u: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uFall: {
              value: 0,
              type: `f32`
            },
            uBurst: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.u.uniforms, this.mesh = new N({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.rx > .5 && e.ry > .2;
      if (this.mesh.visible = t, !t) return;
      let n = B(e.cx, e.cy, 1, 0, e.rx * H, e.ry * H, H);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs, this.u.uTime = e.time, this.u.uFall = Math.max(0, Math.min(1, e.fall)), this.u.uBurst = Math.max(0, Math.min(1, e.burst)), this.u.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  G = .45,
  K = class {
    caster;
    move;
    id = b();
    destino;
    origin;
    fase = `aviso`;
    t = 0;
    pego = !1;
    recoverFor = 0;
    ctx;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.destino = r, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.play(`Charge`, !0)
    }
    update(e) {
      if (this.caster.isRetired) return this.released = !0, this.fase = `fin`, !0;
      switch (this.released || this.caster.setArmored(this.caster.isAlive && E(this.move.id, this.fase)), this.t += e, this.fase) {
        case `aviso`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.fase = `fin`, !0;
          this.t >= d.aviso && this.startSalto();
          break;
        case `salto`:
          this.updateSalto();
          break;
        case `aplaston`:
        case `recupera`:
          this.fase === `aplaston` && this.t >= Math.min(this.recoverFor, d.parada) && (this.fase = `recupera`), this.t >= this.recoverFor && this.finish()
      }
      return this.fase === `fin`
    }
    destroy() {
      this.release()
    }
    startSalto() {
      this.fase = `salto`, this.t = 0, this.origin = this.caster.pos, this.caster.estado = `aire`, this.caster.playHold(`Attack`, G), this.emitirFase(`salto`)
    }
    updateSalto() {
      if (!this.caster.isAlive) {
        this.land(), this.finish();
        return
      }
      let e = x(this.t, 0, d.salto),
        t = trayecto(this.origin, this.destino, e);
      this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura * d.altura / dBase.altura, e >= 1 && this.slam()
    }
    slam() {
      this.land(), this.fase = `aplaston`, this.t = 0;
      let e = h(this.ctx, this.caster).filter(e => !e.isInvulnerable && i(`melee`, e.estado) > 0 && f(this.destino, e.pos, e.estado, a(e), this.zone));
      this.pego = !1;
      for (let t of e) {
        let e = w(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: cfg.poder ? cfg.poder(this.caster, t) : this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: d.empuje
        }, this.destino);
        e && (e.dano > 0 && (this.pego = !0), e.dano > 0 && e.efectividad > 0 && r(this.move.paralizar ?? 0, g(this.ctx).siguiente) && D(this.ctx, t))
      }
      this.recoverFor = this.pego ? d.parada + d.recuperaGolpe : d.recuperaFallo, this.emitirFase(`aplaston`, {
        en: this.destino
      })
    }
    land() {
      this.caster.altura = 0, this.caster.estado === `aire` && (this.caster.estado = `suelo`)
    }
    finish() {
      this.fase = `fin`, this.release()
    }
    release() {
      this.released || (this.released = !0, !this.caster.isRetired && (this.land(), this.caster.setArmored(!1), this.caster.isAlive && (this.caster.releaseHold(), this.caster.lockControl(!1), this.caster.play(`Idle`, !0))))
    }
    emitirFase(e, t = {}) {
      O(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  };

function q(e, t, r, i, a) {
  let o = R(e, t, r, i),
    s = l(t.pos, o, i, a);
  return c(n(e), s, m.bodyRadius)
}

function J(e, t, n, r, i) {
  let a = P(t.pos, r, o(t.direction)),
    s = new K(e, t, n, q(e, t, r, M(n), a));
  return i?.(s), y(e).add(s), !0
}
var Y = {
    ...reglas,
    cast: (e, t, n, r) => J(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        player: n,
        self: r
      }) => t <= M(e) + d.radio * zoneScale(r) * .6 + a(n)
    }
  },
  X = {
    core: 16777215,
    hot: 16775136,
    cream: 16181970,
    gold: 16765034,
    dust: 14271392,
    dustDark: 12098680,
    pebble: [10257252, 8284752, 12099708],
    flash: 16774876
  },
  Z = {
    ringTime: .42,
    ringOver: 1.08,
    markOff: .3,
    flatY: .62,
    flatX: 1.34
  },
  Q = class {
    ctx;
    regla;
    caster;
    destino;
    mark = new W;
    ring = new V;
    soltarOyente;
    time = 0;
    slamAt = -1;
    pego = !1;
    streakAcc = 0;
    terminado = !1;
    constructor(e, t) {
      this.glow = cfg.glow ? new FallingGlow(e.fx.world, cfg.glow === `fuego`) : null;
      this.ctx = e, this.regla = t, this.caster = t.caster, this.destino = t.destino, e.fx.floor.addChild(this.mark.mesh, this.ring.mesh), this.soltarOyente = T(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `salto` ? this.startSalto() : e.nombre === `aplaston` && this.slam())
      })
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      let t = this.regla;
      switch (this.time += e, t.fase) {
        case `aviso`:
          this.updateAviso();
          break;
        case `salto`:
          this.updateSalto(e);
          break;
        case `aplaston`:
        case `recupera`:
          this.updateRecupera();
          break;
        case `fin`:
          this.finish()
      }
      return this.drawMark(), this.drawRing(), this.glow && this.drawGlow(), t.fase === `fin` && this.visualsDone()
    }
    destroy() {
      this.soltarOyente(), this.finish(), this.mark.destroy(), this.ring.destroy(), this.glow?.destroy()
    }
    // From the top of the jump, while falling: the glow points down; it fades right after the slam
    drawGlow() {
      let e = this.regla,
        o;
      if (e.fase === `salto`) {
        let t = x(e.t, 0, d.salto);
        if (t < bajaDesde) return this.glow.hide();
        let k = (t - bajaDesde) / (1 - bajaDesde);
        o = { escala: 1, alpha: Math.min(1, k * 3), stretch: .3 + .7 * k, tail: 1.4 + 2.4 * k, shock: k };
      } else if (this.slamAt >= 0) {
        let k = (this.time - this.slamAt) / GLOW_FADE;
        if (k >= 1) return this.glow.hide();
        o = { escala: 1, alpha: (1 - k) * (1 - k), stretch: 1 - k, tail: 3.8, shock: 1 - k };
      } else return this.glow.hide();
      this.glow.draw(this.ctx, this.caster, { ...o, time: this.time })
    }
    updateAviso() {
      let e = C(x(this.regla.t, 0, d.aviso));
      this.caster.setSquash(1 - .18 * e, 1 + .12 * e)
    }
    startSalto() {
      let e = this.caster.feetScreenPoint;
      this.emitPushOff(e.x, e.y, this.caster.depthScale)
    }
    updateSalto(e) {
      let t = x(this.regla.t, 0, d.salto);
      if (t < d.cima) {
        let e = t / d.cima;
        this.caster.setSquash(v(1.18, 1.05, e), v(.86, .98, e))
      } else if (t < bajaDesde) this.caster.setSquash(1.05, .98);
      else {
        let n = S((t - bajaDesde) / (1 - bajaDesde));
        this.caster.setSquash(v(1, .86, n), v(1, 1.2, n)), this.emitFallStreaks(e, n)
      }
      this.caster.reproject()
    }
    slam() {
      this.caster.reproject(), this.slamAt = this.time, this.pego = this.regla.pego, this.caster.setSquash(Z.flatY, Z.flatX);
      let e = this.caster.depthScale,
        t = this.caster.feetScreenPoint,
        n = this.caster.bodyScreenPoint;
      this.ctx.fx.shake(this.pego ? (cfg.glow ? 16 : 9) : 6, this.pego ? (cfg.glow ? .4 : .3) : .2), this.pego && this.ctx.fx.flash(X.flash, .08, .08), this.emitGlow(n.x, t.y - (t.y - n.y) * .3, e * (this.pego ? .95 : .7)), this.emitDustRing(e), this.emitPebbles(t.x, t.y, e)
    }
    updateRecupera() {
      let e = x(this.regla.t, d.parada, this.regla.recoverFor),
        t = _(e, 1.8);
      this.caster.setSquash(v(Z.flatY, 1, t), v(Z.flatX, 1, t))
    }
    finish() {
      this.terminado || (this.terminado = !0, !this.caster.isRetired && (this.caster.reproject(), this.caster.isAlive && this.caster.setSquash(1, 1)))
    }
    visualsDone() {
      if (this.slamAt < 0) return !0;
      let e = this.time - this.slamAt;
      return e >= Z.ringTime && e >= Z.markOff && (!this.glow || e >= GLOW_FADE)
    }
    floorEllipse(e) {
      let t = this.ctx.fx.camX,
        n = u(this.destino.x, this.destino.z, t),
        r = u(this.destino.x, this.destino.z - e, t),
        i = u(this.destino.x, this.destino.z + e, t);
      return {
        cx: n.sx,
        cy: (r.sy + i.sy) / 2,
        rx: e * n.scale,
        ry: Math.max(.5, (r.sy - i.sy) / 2)
      }
    }
    drawMark() {
      let {
        fase: e,
        t
      } = this.regla;
      if (e === `aviso` && t < d.aviso * .3) {
        this.mark.hide();
        return
      }
      let n = this.floorEllipse(d.radio * this.regla.zone),
        r = 0,
        i = 0,
        a = 1;
      if (e === `aviso`) a = x(t, d.aviso * .3, d.aviso);
      else if (e === `salto`) r = S(x(t, 0, d.salto));
      else if (this.slamAt >= 0) {
        let e = this.time - this.slamAt;
        r = 1, i = x(e, 0, Z.markOff), a = 1 - i
      }
      a <= 0 ? this.mark.hide() : this.mark.draw({
        ...n,
        time: this.time,
        fall: r,
        burst: i,
        alpha: a
      })
    }
    drawRing() {
      if (this.slamAt < 0) {
        this.ring.hide();
        return
      }
      let e = this.time - this.slamAt,
        t = this.floorEllipse(d.radio * this.regla.zone * Z.ringOver);
      this.ring.draw({
        cx: t.cx,
        cy: t.cy,
        axisX: 1,
        axisY: 0,
        radius: t.rx,
        foreshorten: 1,
        time: this.time,
        progress: e / Z.ringTime,
        floor: t.ry / t.rx
      })
    }
    emitGlow(e, t, n) {
      this.ctx.fx.particles.spawn({
        texture: F().glow,
        x: e,
        y: t,
        life: .18,
        scaleFrom: .5 * n,
        scaleTo: 1.2 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: X.hot,
        blend: `add`,
        depthScale: n
      })
    }
    emitPushOff(e, t, n) {
      let r = F();
      this.ctx.fx.smoke.burst(8, i => {
        let a = i / 8 * Math.PI * 2 + Math.random() * .4,
          o = (70 + Math.random() * 50) * n;
        return {
          texture: r.puff,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .3 - 8 * n,
          drag: 3.2,
          life: .35 + Math.random() * .2,
          scaleFrom: .12 * n,
          scaleTo: .34 * n,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? X.dust : X.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: n
        }
      })
    }
    emitFallStreaks(e, t) {
      let n = F(),
        r = this.caster.spriteScreenCenter,
        i = this.caster.feetScreenPoint,
        a = this.caster.depthScale,
        o = Math.max(8 * a, i.y - r.y);
      for (this.streakAcc += e * 70 * (.4 + t); this.streakAcc >= 1;) {
        --this.streakAcc;
        let e = (380 + Math.random() * 200) * a;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x + (Math.random() - .5) * 2.2 * o,
          y: r.y - o * (.6 + Math.random() * .8),
          vx: 0,
          vy: e,
          drag: 4,
          life: .14 + Math.random() * .08,
          scaleFrom: .42 * a,
          scaleTo: .12 * a,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .5 ? X.core : X.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: a
        })
      }
    }
    emitDustRing(e) {
      let t = F(),
        n = this.floorEllipse(d.radio * this.regla.zone * .8),
        r = this.pego ? 22 : 16;
      this.ctx.fx.smoke.burst(r, i => {
        let a = i / r * Math.PI * 2 + Math.random() * .3,
          o = Math.cos(a),
          s = Math.sin(a),
          c = (110 + Math.random() * 90) * e;
        return {
          texture: t.puff,
          x: n.cx + o * n.rx,
          y: n.cy + s * n.ry,
          vx: o * c,
          vy: s * c * (n.ry / n.rx) - (16 + Math.random() * 24) * e,
          drag: 3,
          life: .5 + Math.random() * .35,
          scaleFrom: .18 * e,
          scaleTo: .55 * e,
          alphaFrom: .62,
          alphaTo: 0,
          tint: Math.random() < .55 ? X.dust : Math.random() < .5 ? X.dustDark : X.cream,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: e
        }
      }), this.ctx.fx.particles.burst(this.pego ? 18 : 10, () => {
        let r = Math.random() * Math.PI * 2,
          i = (240 + Math.random() * 200) * e;
        return {
          texture: t.streak,
          x: n.cx,
          y: n.cy,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * (n.ry / n.rx),
          drag: 5,
          life: .18 + Math.random() * .1,
          scaleFrom: .45 * e,
          scaleTo: .12 * e,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .3 ? X.gold : X.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: e
        }
      })
    }
    emitPebbles(e, t, n) {
      let r = F();
      this.ctx.fx.particles.burst(this.pego ? 12 : 8, () => {
        let i = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          a = (160 + Math.random() * 170) * n,
          o = (.06 + Math.random() * .06) * n;
        return {
          texture: r.disc,
          x: e + (Math.random() - .5) * 30 * n,
          y: t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a,
          gravity: 900 * n,
          drag: .5,
          life: .45 + Math.random() * .25,
          scaleFrom: o,
          scaleTo: o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: z(X.pebble),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: n
        }
      })
    }
  },
  $ = {
    ...Y,
    cast: (e, t, n, r) => J(e, t, n, r, t => e.fx.add(new Q(e, t))),
    indicator: {
      draw(e, {
        ctx: t,
        caster: n,
        move: r,
        cursor: i,
        toCursor: a
      }) {
        let o = M(r);
        e.rangeCircle(n.pos, o), e.target(q(t, n, i, o, a), a, d.radio * zoneScale(n), {
          gap: 0,
          fill: .22
        }), e.feetRing(n, a)
      },
      wouldHit: e => L(e, `melee`, q(e.ctx, e.caster, e.cursor, M(e.move), e.toCursor), d.radio * zoneScale(e.caster), !0)
    }
  };
return $
}
var $ = createBodySlam(p);
export {
  $ as
  default,
  createBodySlam,
  powerByWeightRatio
};
