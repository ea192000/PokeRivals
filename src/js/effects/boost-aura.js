import {
  R as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Xi as n,
  ja as r,
  uo as i
} from "/js/rules/regions.js";
import {
  a,
  l as o,
  o as s
} from "/js/game/curves.js";
import {
  s as c
} from "/js/engine/filter.js";
import {
  _ as l,
  t as u,
  u as d
} from "/js/game/textures.js";
import {
  u as f
} from "/js/game/indicator-shapes.js";
import {
  T as p,
  v as m
} from "/js/rules/rules.js";
import {
  t as h
} from "/js/game/psychic-aura.js";
import {
  t as g
} from "/js/game/stat-boost.js";
import {
  n as _,
  r as v
} from "/js/game/shader-mesh.js";
import { r as y, t as b } from "/js/effects/boost-text.js";
import {
  t as x
} from "/js/effects/psychic-parts.js";
import {
  t as S
} from "/js/effects/superpower-shapes.js";
import {
  r as C
} from "/js/effects/superpower-art.js";
import {
  t as w
} from "/js/effects/superpower-floor.js";
var T = {
    jitterEvery: .035,
    jitter: 7,
    echoes: 4,
    echoSpread: 16,
    echoLife: .36,
    ring: 3.4,
    ringTime: .3
  },
  E = 16740312,
  D = g.velocidad,
  O = 27.52,
  k = class extends b {
    ghosts;
    echoes = [];
    ring;
    host;
    jitterSign = 1;
    jitterAcc = 0;
    lineAcc = 0;
    abortAt = -1;
    constructor(e, t, n, r) {
      super(e, t, n, r), this.host = t.container.parent ?? e.fx.world, this.ghosts = new x(this.host, [E, D]), this.ring = new c(u().ring), this.ring.anchor.set(.5), this.ring.blendMode = `add`, this.ring.tint = D, this.ring.visible = !1, e.fx.floor.addChild(this.ring)
    }
    draw(e) {
      this.aborted && this.abortAt < 0 && (this.abortAt = this.t), this.drawJitter(e), this.drawEchoes(), this.drawRing(), !this.applied && !this.aborted && this.speedLinesIn(e)
    }
    onApply() {
      let e = T,
        t = this.caster.spriteScreenCenter,
        n = this.caster.renderScale,
        r = this.caster.depthScale;
      for (let i = 0; i < e.echoes; i++) {
        let a = (i % 2 == 0 ? -1 : 1) * e.echoSpread * r * (1 + Math.floor(i / 2)),
          o = new c(this.caster.currentTexture);
        o.anchor.set(.5), o.position.set(t.x + a, t.y), o.scale.set(n.x, n.y), o.blendMode = `add`, o.tint = i % 2 == 0 ? D : E, o.zIndex = this.caster.container.zIndex - .002 - i * 1e-4, this.host.addChild(o), this.echoes.push({
          sprite: o,
          start: this.t
        })
      }
      let i = this.caster.feetScreenPoint,
        a = u();
      this.ctx.fx.particles.burst(8, e => {
        let n = e % 2 == 0 ? -1 : 1;
        return {
          texture: a.streak,
          x: t.x,
          y: t.y + (Math.random() - .3) * (i.y - t.y) * 1.4,
          vx: n * (260 + Math.random() * 160) * r,
          vy: 0,
          drag: 4,
          life: .26,
          scaleFrom: .24 * r,
          scaleTo: .08 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: e % 3 == 0 ? E : D,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        }
      }), this.ctx.fx.shake(1.2, .06)
    }
    onAbort() {
      this.ghosts.hide()
    }
    isQuiet() {
      return this.aborted ? !0 : this.applied && this.sinceApply >= Math.max(T.echoLife, T.ringTime)
    }
    dispose() {
      this.ghosts.destroy();
      for (let e of this.echoes) e.sprite.destroy();
      this.ring.destroy()
    }
    drawJitter(e) {
      let t = T,
        n = this.applied ? 1 - o(this.sinceApply, 0, .12) : +!this.aborted;
      if (n <= 0 || !this.caster.isAlive) {
        this.ghosts.hide();
        return
      }
      this.jitterAcc += e, this.jitterAcc >= t.jitterEvery && (this.jitterAcc = 0, this.jitterSign = -this.jitterSign);
      let r = this.caster.spriteScreenCenter,
        i = this.caster.renderScale,
        a = this.caster.depthScale,
        s = t.jitter * a * (.4 + .6 * this.windup);
      this.ghosts.draw(this.caster.currentTexture, r.x, r.y, i.x, i.y, {
        x: s * this.jitterSign,
        y: 0
      }, .75 * n)
    }
    drawEchoes() {
      for (let e of this.echoes) {
        let t = (this.t - e.start) / T.echoLife;
        e.sprite.visible = t < 1, !(t >= 1) && (e.sprite.alpha = .6 * (1 - t) * (1 - t))
      }
    }
    drawRing() {
      let e = this.applied ? this.sinceApply / T.ringTime : -1;
      if (this.ring.visible = e >= 0 && e < 1, !this.ring.visible) return;
      let t = this.caster,
        n = this.ctx.fx.camX,
        a = i.bodyRadius * t.sizeFactor * (.8 + (T.ring - .8) * s(e)),
        o = r(t.x, t.z, n),
        c = r(t.x, t.z + a, n),
        l = a * o.scale;
      this.ring.position.set(o.sx, o.sy), this.ring.scale.set(l / O, Math.max(l * .22, Math.abs(o.sy - c.sy)) / O), this.ring.alpha = .9 * (1 - e)
    }
    speedLinesIn(e) {
      this.lineAcc += e * 50;
      let t = this.caster.spriteScreenCenter,
        n = this.caster.feetScreenPoint,
        r = this.caster.depthScale;
      for (; this.lineAcc >= 1;) {
        --this.lineAcc;
        let e = Math.random() < .5 ? -1 : 1,
          i = (60 + Math.random() * 40) * r;
        this.ctx.fx.particles.spawn({
          texture: u().streak,
          x: t.x + e * i,
          y: t.y + (Math.random() - .3) * (n.y - t.y) * 1.6,
          vx: -e * 380 * r,
          vy: 0,
          life: i / (380 * r),
          scaleFrom: .24 * r,
          scaleTo: .1 * r,
          alphaFrom: .1,
          alphaTo: .7,
          tint: Math.random() < .5 ? D : E,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        })
      }
    }
  },
  A = {
    pumps: [.06, .28],
    flex: .16,
    squash: .9,
    widen: 1.12,
    bigSquash: .84,
    bigWiden: 1.2,
    pulseRadius: 46,
    ring: 96,
    ringTime: .42,
    glowRadius: 34,
    fade: .4
  },
  j = class extends b {
    aura = new C;
    floor = new w;
    flash;
    host;
    pumped = A.pumps.map(() => !1);
    lastPump = -10;
    lastBig = !1;
    abortAt = -1;
    constructor(e, t, n, r) {
      super(e, t, n, r), this.host = t.container.parent ?? e.fx.world, this.host.addChild(this.aura.mesh), e.fx.floor.addChild(this.floor.mesh), this.flash = new c(u().glow), this.flash.anchor.set(.5), this.flash.blendMode = `add`, this.flash.tint = S.body, this.flash.visible = !1, e.fx.world.addChild(this.flash)
    }
    draw() {
      this.aborted && this.abortAt < 0 && (this.abortAt = this.t), !this.applied && !this.aborted && A.pumps.forEach((e, t) => {
        !this.pumped[t] && this.t >= e && (this.pumped[t] = !0, this.pump(!1))
      }), this.flex(), this.drawAura(), this.drawFloor(), this.drawFlash()
    }
    onApply() {
      this.pump(!0), this.ctx.fx.shake(4, .16), this.dustRing()
    }
    onAbort() {
      this.caster.setSquash(1, 1)
    }
    isQuiet() {
      return this.aborted ? this.t - this.abortAt >= .25 : this.applied && this.sinceApply >= Math.max(A.fade, A.ringTime)
    }
    dispose() {
      this.aura.destroy(), this.floor.destroy(), this.flash.destroy()
    }
    pump(e) {
      this.lastPump = this.t, this.lastBig = e;
      let t = this.caster.spriteScreenCenter,
        n = this.caster.feetScreenPoint,
        r = this.caster.depthScale,
        i = Math.max(8 * r, n.y - t.y),
        a = u();
      this.ctx.fx.particles.burst(e ? 16 : 8, () => ({
        texture: a.spark,
        x: t.x + (Math.random() - .5) * i * 1.4,
        y: t.y + (Math.random() - .2) * i,
        vx: (Math.random() - .5) * 50 * r,
        vy: -(90 + Math.random() * 110) * r,
        drag: 2.2,
        life: .45,
        scaleFrom: (e ? .22 : .15) * r,
        scaleTo: .03 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: Math.random() < .5 ? S.hot : S.body,
        blend: `add`,
        faceVelocity: !0,
        stretch: 1.8,
        depthScale: r
      })), this.ctx.fx.shake(e ? 4 : 1.6, e ? .16 : .08)
    }
    flex() {
      if (this.aborted || !this.caster.isAlive) return;
      let e = A,
        t = o(this.t - this.lastPump, 0, e.flex * (this.lastBig ? 1.6 : 1));
      if (t >= 1) {
        this.caster.setSquash(1, 1);
        return
      }
      let n = t < .2 ? s(t / .2) : 1 - a((t - .2) / .8, 2.4),
        r = this.lastBig ? e.bigSquash : e.squash,
        i = this.lastBig ? e.bigWiden : e.widen;
      this.caster.setSquash(1 + (r - 1) * n, 1 + (i - 1) * n)
    }
    get power() {
      return this.aborted ? 1 - o(this.t - this.abortAt, 0, .25) : this.applied ? 1 : .45 + .55 * this.windup
    }
    drawAura() {
      if (!this.caster.isAlive) {
        this.aura.hide();
        return
      }
      let e = 1 - o(this.t - this.lastPump, 0, this.lastBig ? .4 : .22),
        t = this.applied ? o(this.sinceApply, .08, A.fade) : this.aborted ? o(this.t - this.abortAt, 0, .25) : 0,
        n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale;
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.t,
        power: this.power,
        pulse: e * e,
        sputter: t,
        windX: 0,
        windY: 0,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    drawFloor() {
      let e = A,
        t = o(this.t - this.lastPump, 0, .32),
        r = this.applied ? o(this.sinceApply, 0, e.ringTime) : 1,
        i = this.aborted ? 1 - o(this.t - this.abortAt, 0, .25) : this.applied ? 1 - o(this.sinceApply, e.ringTime * .6, e.ringTime) : 1;
      this.floor.draw({
        center: this.caster.pos,
        grid: e.ring + 50,
        camX: this.ctx.fx.camX,
        dir: n(this.caster.direction),
        time: this.t,
        glow: {
          strength: this.power * (this.applied ? .45 : .8),
          radius: e.glowRadius
        },
        pulse: {
          radius: 12 + e.pulseRadius * s(t),
          strength: t < 1 && !this.lastBig ? (1 - t) * (1 - t) : 0
        },
        ring: r < 1 ? {
          radius: 14 + e.ring * s(r),
          width: 5 + 7 * (1 - r),
          strength: 1 - r * r
        } : void 0,
        alpha: i
      })
    }
    drawFlash() {
      let e = this.applied ? this.sinceApply / .24 : 1;
      if (this.flash.visible = e < 1, e >= 1) return;
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      this.flash.position.set(t.x, t.y), this.flash.scale.set(90 * n * (.6 + .6 * s(e)) / 64), this.flash.alpha = .4 * (1 - e)
    }
    dustRing() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = u();
      this.ctx.fx.smoke.burst(14, r => {
        let i = r / 14 * Math.PI * 2,
          a = (150 + Math.random() * 60) * t;
        return {
          texture: n.puff,
          x: e.x + Math.cos(i) * 10 * t,
          y: e.y + Math.sin(i) * 4 * t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .32,
          drag: 3.2,
          life: .55,
          scaleFrom: .18 * t,
          scaleTo: .48 * t,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? S.dust : S.dustDark,
          depthScale: t
        }
      })
    }
  },
  M = {
    rings: [0, .16, .32, .48],
    rise: .8,
    top: 1.25,
    from: 1.15,
    to: 1.6,
    bloom: .42,
    bloomTo: 3.2,
    fade: .4
  },
  N = [16740312, 13213951, 9431295],
  P = null;

function F() {
  if (!P) {
    let n = u().ring;
    P = new t({
      source: n.source,
      frame: new e(0, 64, 128, 64)
    })
  }
  return P
}
var I = 27.52,
  L = class extends b {
    aura = new h;
    rings = [];
    host;
    glow;
    bloom;
    abortAt = -1;
    moteAcc = 0;
    constructor(e, t, n, r) {
      super(e, t, n, r), this.host = t.container.parent ?? e.fx.world, this.host.addChild(this.aura.mesh);
      let i = u();
      M.rings.forEach((e, t) => {
        let n = N[t % N.length] ?? 16740312,
          r = new c(i.ring);
        r.anchor.set(.5);
        let a = new c(F());
        a.anchor.set(.5, 0);
        for (let e of [r, a]) e.blendMode = `add`, e.tint = n, e.visible = !1, this.host.addChild(e);
        this.rings.push({
          start: e,
          back: r,
          front: a,
          color: n
        })
      }), this.glow = new c(i.glow), this.glow.anchor.set(.5), this.glow.blendMode = `add`, this.glow.tint = 16748518, this.glow.visible = !1, e.fx.world.addChild(this.glow), this.bloom = new c(i.ring), this.bloom.anchor.set(.5), this.bloom.blendMode = `add`, this.bloom.tint = 16762610, this.bloom.visible = !1, e.fx.world.addChild(this.bloom)
    }
    draw(e) {
      this.aborted && this.abortAt < 0 && (this.abortAt = this.t), this.drawAura(), this.drawRings(), this.drawGlow(), !this.applied && !this.aborted && this.emitMotes(e)
    }
    onApply() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      this.ctx.fx.particles.burst(12, n => {
        let r = n / 12 * Math.PI * 2;
        return {
          texture: u().spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * 60 * t,
          vy: Math.sin(r) * 26 * t - 20 * t,
          drag: 1.6,
          life: .7,
          scaleFrom: .14 * t,
          scaleTo: .03 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: N[n % 3],
          blend: `add`,
          depthScale: t
        }
      })
    }
    onAbort() {}
    isQuiet() {
      if (this.aborted) return this.t - this.abortAt >= .25;
      let e = (M.rings[M.rings.length - 1] ?? 0) + M.rise;
      return this.applied && this.sinceApply >= M.fade && this.t >= e && this.sinceApply >= M.bloom
    }
    dispose() {
      this.aura.destroy();
      for (let e of this.rings) e.back.destroy(), e.front.destroy();
      this.glow.destroy(), this.bloom.destroy()
    }
    get fadeOut() {
      return this.aborted ? 1 - o(this.t - this.abortAt, 0, .25) : this.applied ? 1 - o(this.sinceApply, 0, M.fade) : 1
    }
    drawAura() {
      if (!this.caster.isAlive) {
        this.aura.hide();
        return
      }
      let e = this.caster.spriteScreenCenter,
        t = this.caster.renderScale,
        n = .5 + .5 * Math.sin(this.t * 7);
      this.aura.draw({
        cx: e.x,
        cy: e.y,
        scaleX: t.x,
        scaleY: t.y,
        texture: this.caster.currentTexture,
        time: this.t,
        power: (.3 + .35 * this.windup + .12 * n) * (this.applied ? 1.2 : 1),
        alpha: .85 * this.fadeOut
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    drawRings() {
      let e = M,
        t = this.caster,
        n = this.ctx.fx.camX,
        a = t.feetScreenPoint,
        o = t.spriteScreenCenter,
        c = Math.max(24 * t.depthScale, (a.y - o.y) * 2),
        l = t.container.zIndex;
      for (let o of this.rings) {
        let u = (this.t - o.start) / e.rise,
          d = u >= 0 && u < 1 && t.isAlive && !(this.aborted && this.t - this.abortAt > .25);
        if (o.back.visible = d, o.front.visible = d, !d) continue;
        let f = s(u),
          p = i.bodyRadius * t.sizeFactor * (e.from + (e.to - e.from) * f),
          m = r(t.x, t.z, n),
          h = r(t.x, t.z + p, n),
          g = p * m.scale,
          _ = Math.max(g * .22, Math.abs(m.sy - h.sy)),
          v = a.y - c * e.top * f,
          y = Math.min(1, u / .15) * (1 - u) * (1 - u) * .75 * (this.aborted ? this.fadeOut : 1),
          b = g / I,
          x = _ / I;
        o.back.position.set(m.sx, v), o.back.scale.set(b, x), o.back.alpha = y * .7, o.back.zIndex = l - .001, o.front.position.set(m.sx, v), o.front.scale.set(b, x), o.front.alpha = y, o.front.zIndex = l + .002
      }
    }
    drawGlow() {
      let e = this.caster,
        t = e.spriteScreenCenter,
        n = e.feetScreenPoint,
        a = e.depthScale,
        c = {
          x: t.x,
          y: t.y - (n.y - t.y) * .5
        },
        l = this.fadeOut * (.25 + .35 * this.windup) * (.85 + .15 * Math.sin(this.t * 7));
      this.glow.visible = l > .01 && e.isAlive, this.glow.position.set(c.x, c.y), this.glow.scale.set(34 * a * (this.applied ? 1 + .6 * s(o(this.sinceApply, 0, .3)) : 1) / 64), this.glow.alpha = l;
      let u = this.applied ? this.sinceApply / M.bloom : -1;
      if (this.bloom.visible = u >= 0 && u < 1, !this.bloom.visible) return;
      let d = r(e.x, e.z, this.ctx.fx.camX),
        f = i.bodyRadius * e.sizeFactor * (1.2 + (M.bloomTo - 1.2) * s(u)),
        p = r(e.x, e.z + f, this.ctx.fx.camX),
        m = f * d.scale;
      this.bloom.position.set(d.sx, t.y), this.bloom.scale.set(m / I, Math.max(m * .22, Math.abs(d.sy - p.sy)) / I), this.bloom.alpha = .8 * (1 - u) * (1 - u)
    }
    emitMotes(e) {
      for (this.moteAcc += e * 16; this.moteAcc >= 1;) {
        --this.moteAcc;
        let e = this.caster.spriteScreenCenter,
          t = this.caster.feetScreenPoint,
          n = this.caster.depthScale,
          r = Math.max(8 * n, t.y - e.y);
        this.ctx.fx.particles.spawn({
          texture: u().spark,
          x: e.x + (Math.random() - .5) * r * 2.2,
          y: t.y - Math.random() * r,
          vy: -(30 + Math.random() * 25) * n,
          drag: .6,
          life: .8,
          scaleFrom: .1 * n,
          scaleTo: .02 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: N[Math.floor(Math.random() * 3)],
          blend: `add`,
          depthScale: n
        })
      }
    }
  },
  R = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform vec2 uHalf;    // medio quad en píxeles (x: a lo largo, y: de costado)
uniform float uLen;    // del pomo a la punta, en píxeles
uniform float uWidth;  // medio ancho de la hoja en la guarda, en píxeles (de cara)
uniform float uGlow;   // largo del halo, en píxeles
uniform float uFace;
uniform float uPower;
uniform float uBurst;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;

const vec3 CORE = vec3(1.0, 1.0, 1.0);
const vec3 STEEL = vec3(0.74, 0.83, 0.98);
const vec3 CREAM = vec3(1.0, 0.93, 0.72);
const vec3 GOLD = vec3(1.0, 0.8, 0.42);

${d}

// medio ancho de la silueta a la distancia x del pomo (de cara)
float widthAt(float x) {
  float L = max(uLen, 1.0);
  float W = uWidth;
  float grip = 0.18 * L;
  float guard = 0.235 * L;
  if (x < grip) return W * 0.38;
  if (x < guard) return W * 2.5 * (1.0 - 0.35 * smoothstep(grip, guard, x));
  // hoja: ancha en la guarda, apenas se afina y termina en punta
  float t = (x - guard) / (L - guard);
  float taper = 1.0 - 0.18 * t;
  float tip = clamp((1.0 - t) / 0.22, 0.0, 1.0);
  return W * taper * sqrt(tip);
}

void main() {
  vec2 q = vUV * uHalf;
  // x desde el pomo: el quad está centrado en el medio de la espada
  float x = q.x + uLen * 0.5;
  float face = max(0.25, uFace);
  float y = q.y / face;
  float w = widthAt(clamp(x, 0.0, uLen));
  float sd;
  if (x < 0.0) sd = length(vec2(x, y)) - uWidth * 0.55;          // pomo redondo
  else if (x > uLen) sd = length(vec2(x - uLen, y));            // más allá de la punta
  else sd = abs(y) - w;
  sd *= face; // de vuelta a píxeles de pantalla

  float n = noise(q * 0.09 + vec2(uTime * 1.7, uSeed));
  float n2 = noise(q * 0.21 - vec2(uSeed, uTime * 2.3));

  // se materializa desde chispas: la disolución avanza con uPower
  float reveal = smoothstep(0.0, 0.22, uPower * 1.25 - n2 * 0.9 - 0.05 * (x / max(uLen, 1.0)));

  float soft = max(0.9, uWidth * face * 0.18);
  float body = 1.0 - smoothstep(-soft, soft, sd + (n - 0.5) * soft * 0.4);
  // acanaladura: el medio de la hoja, más caliente
  float blade = step(0.235 * uLen, x);
  float fuller = blade * (1.0 - smoothstep(0.0, max(0.6, w * face * 0.45), abs(q.y))) * body;
  // brillo que barre de la guarda a la punta
  float sweepX = fract(uTime * 1.6 + uSeed * 0.13) * uLen * 1.5;
  float sweep = blade * exp(-pow((x - sweepX) / max(4.0, uLen * 0.08), 2.0)) * body;

  float halo = 1.0 - smoothstep(0.0, uGlow, max(sd, 0.0));
  halo = halo * halo * halo * (0.7 + 0.45 * n);

  vec3 col = mix(STEEL, CREAM, 0.25 + 0.25 * n);
  col = mix(col, CORE, clamp(fuller * 0.9 + sweep, 0.0, 1.0));
  col = mix(col, CORE, uBurst);
  vec3 hcol = mix(GOLD, CREAM, halo);

  // filo: una línea de luz justo en el borde de la hoja, que la recorta del halo
  float rim = blade * (1.0 - smoothstep(0.0, soft * 1.6, abs(sd))) * 0.6;
  col = mix(col, CORE, rim);
  float a = body * (0.85 + 0.15 * fuller) + halo * (0.3 + 0.4 * uBurst) * (1.0 - body);
  vec3 c = col * body + hcol * halo * (0.55 + 0.5 * uBurst) * (1.0 - body);
  a *= reveal * uAlpha;
  c *= reveal * uAlpha;
  // un poco aditiva: el alfa queda por debajo del color
  finalColor = vec4(c, clamp(a * 0.85, 0.0, 1.0));
}
`,
  z = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
  B = new Uint32Array([0, 1, 2, 0, 2, 3]),
  V = {
    factor: 1.5,
    min: 5,
    margin: 1.25
  },
  H = class extends _ {
    constructor(e = Math.random() * 50) {
      super(new l({
        positions: z.slice(),
        uvs: z.slice(),
        indices: B.slice()
      }), {
        fragment: R,
        name: `light-blade`,
        grupo: `bladeUniforms`,
        uniforms: {
          uHalf: {
            value: new Float32Array([1, 1]),
            type: `vec2<f32>`
          },
          uLen: v(1),
          uWidth: v(1),
          uGlow: v(1),
          uFace: v(1),
          uPower: v(0),
          uBurst: v(0),
          uTime: v(0),
          uSeed: v(e),
          uAlpha: v(1)
        }
      })
    }
    draw(e) {
      let t = Math.hypot(e.ax, e.ay),
        n = e.alpha > .002 && e.power > 0 && e.length > 1 && t > 0;
      if (this.mesh.visible = n, !n) return;
      let r = Math.max(V.min, e.width * V.factor),
        i = r * V.margin,
        a = e.length / 2 + e.width * .6 + i,
        o = e.width * 2.5 + i;
      this.mesh.position.set(e.x, e.y), this.mesh.rotation = Math.atan2(e.ay / t, e.ax / t), this.mesh.scale.set(a, o);
      let s = this.u;
      s.uHalf[0] = a, s.uHalf[1] = o, s.uLen = e.length, s.uWidth = e.width, s.uGlow = r, s.uFace = e.face, s.uPower = e.power, s.uBurst = e.burst, s.uTime = e.time, s.uAlpha = e.alpha
    }
  },
  U = {
    blades: 6,
    ring: 1.7,
    closeTo: .22,
    length: 1.3,
    width: .1,
    spinFrom: 3,
    spinTo: 17,
    appear: .2,
    converge: .78,
    flash: .32,
    star: 46,
    scatter: .26
  },
  W = 16774358,
  G = class extends b {
    blades = [];
    host;
    glow;
    rays = [];
    seeds = [];
    spin = 0;
    apex = {
      x: 0,
      y: 0,
      s: 1
    };
    sparkAcc = 0;
    constructor(e, t, n, r) {
      super(e, t, n, r), this.host = t.container.parent ?? e.fx.world;
      for (let e = 0; e < U.blades; e++) {
        let e = new H;
        this.blades.push(e), this.seeds.push(Math.random() * 10), this.host.addChild(e.mesh)
      }
      let i = u();
      this.glow = new c(i.glow), this.glow.anchor.set(.5), this.glow.blendMode = `add`, this.glow.tint = W, this.glow.visible = !1, e.fx.world.addChild(this.glow);
      for (let t = 0; t < 4; t++) {
        let n = new c(i.streak);
        n.anchor.set(.5), n.blendMode = `add`, n.rotation = t * Math.PI / 4, n.visible = !1, this.rays.push(n), e.fx.world.addChild(n)
      }
    }
    draw(e) {
      let t = U,
        n = this.windup;
      this.spin += e * (t.spinFrom + (t.spinTo - t.spinFrom) * n * n), this.drawBlades(e), this.drawFlash()
    }
    onApply() {
      this.ctx.fx.shake(2.5, .12), this.ctx.fx.flash(W, .08, .1), this.caster.flashTint(16777215, .12);
      let {
        x: e,
        y: t,
        s: n
      } = this.apex, r = u();
      this.ctx.fx.particles.burst(18, i => {
        let a = i / 18 * Math.PI * 2 + Math.random() * .3,
          o = (90 + Math.random() * 120) * n;
        return {
          texture: r.spark,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .75,
          drag: 3,
          life: .4,
          scaleFrom: .2 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 == 0 ? 16769696 : 16777215,
          blend: `add`,
          depthScale: n
        }
      })
    }
    onAbort() {}
    isQuiet() {
      let e = this.aborted ? .2 : U.flash + U.scatter,
        t = this.aborted ? this.t - this.abortAt : this.sinceApply;
      return (this.applied || this.aborted) && t >= e
    }
    dispose() {
      for (let e of this.blades) e.destroy();
      this.glow.destroy();
      for (let e of this.rays) e.destroy()
    }
    abortAt = 0;
    drawBlades(e) {
      let t = U;
      this.aborted && this.abortAt === 0 && (this.abortAt = this.t);
      let n = this.caster,
        a = this.ctx.fx.camX,
        c = n.feetScreenPoint,
        l = n.spriteScreenCenter,
        u = n.depthScale,
        d = Math.max(24 * u, (c.y - l.y) * 2),
        f = this.windup,
        p = s(o(f, 0, t.appear)),
        m = s(o(f, t.converge, 1)),
        h = this.applied ? o(this.sinceApply, 0, t.flash + t.scatter) : 0,
        g = this.applied ? s(o(this.sinceApply, t.flash * .25, t.flash + t.scatter)) : 0,
        _ = this.aborted ? o(this.t - this.abortAt, 0, .2) : 0,
        v = i.bodyRadius * n.sizeFactor * t.ring * (1 - (1 - t.closeTo) * m + 1.6 * g),
        y = d * t.length * (1 - .25 * m),
        b = d * (.15 + .35 * s(o(f, t.appear * .5, t.converge)) + .55 * m),
        x = c.y - b - y * .62;
      this.apex = {
        x: l.x,
        y: x,
        s: u
      };
      let S = (1 - _) * (1 - h * h);
      this.blades.forEach((i, s) => {
        let c = this.spin + s / t.blades * Math.PI * 2,
          l = n.x + Math.cos(c) * v,
          u = n.z + Math.sin(c) * v,
          d = r(l, u, a),
          f = (.12 + .95 * m - 1.4 * g) * -Math.cos(c),
          h = Math.sin(f),
          _ = -Math.cos(f),
          x = d.sy - b;
        i.draw({
          x: d.sx + h * y * .5,
          y: x + _ * y * .5,
          ax: h,
          ay: _,
          length: y,
          width: Math.max(1.5, y * t.width),
          face: .25 + .75 * Math.abs(Math.sin(c)),
          power: p,
          burst: this.applied ? 1 - o(this.sinceApply, 0, t.flash) : m * .35,
          time: this.t + (this.seeds[s] ?? 0),
          alpha: S
        }), i.mesh.zIndex = -u + 5e-4 * s, !this.applied && !this.aborted && p > .2 && this.emitSpark(e, d.sx + h * y, x + _ * y, d.scale)
      })
    }
    emitSpark(e, t, n, r) {
      this.sparkAcc += e * 9, !(this.sparkAcc < 1) && (--this.sparkAcc, this.ctx.fx.particles.spawn({
        texture: u().spark,
        x: t,
        y: n,
        vy: -30 * r,
        drag: 2,
        life: .3,
        scaleFrom: .1 * r,
        scaleTo: .02 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: 16773060,
        blend: `add`,
        depthScale: r
      }))
    }
    drawFlash() {
      let e = U,
        t = this.applied ? this.sinceApply / e.flash : -1,
        n = t >= 0 && t < 1;
      this.glow.visible = n;
      for (let e of this.rays) e.visible = n;
      if (!n) return;
      let {
        x: r,
        y: i,
        s: a
      } = this.apex, o = s(Math.min(1, t * 5)), c = 1 - t;
      this.glow.position.set(r, i), this.glow.scale.set(e.star * .45 * a / 64 * o), this.glow.alpha = .75 * c * c, this.rays.forEach((n, s) => {
        let l = (s % 2 == 0 ? 1 : .55) * e.star * a * o * (1 + .3 * t);
        n.position.set(r, i), n.scale.set(l / 96, (.22 + .1 * (1 - t)) * a), n.alpha = c * (s % 2 == 0 ? 1 : .7), n.tint = s % 2 == 0 ? 16777215 : W
      })
    }
  };

function K(e, t, n, r) {
  switch (n.id) {
    case `bulk-up`:
      return new j(e, t, n, r);
    case `calm-mind`:
      return new L(e, t, n, r);
    case `agility`:
      return new k(e, t, n, r);
    default:
      return new G(e, t, n, r)
  }
}

function q(e) {
  return {
    cast: (t, n, r) => m(t, n, r, {
      ver: i => t.fx.add(e(t, n, r, i)),
      enElTope: () => y(t, n)
    }),
    indicator: f(1.5, e => p(e.caster, e.move))
  }
}
var J = q(K);
export {
  q as n, J as t, L as auraRosa
};
