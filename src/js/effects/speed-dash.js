import {
  Xr as e,
  ja as t,
  uo as n
} from "/js/rules/regions.js";
import {
  a as r,
  c as i,
  l as a,
  o
} from "/js/game/curves.js";
import {
  s
} from "/js/engine/filter.js";
import {
  a as c,
  t as l,
  u
} from "/js/game/textures.js";
import {
  r as d
} from "/js/game/shader-mesh.js";
import {
  d as f,
  n as p
} from "/js/effects/charge-shared.js";
import {
  t as m
} from "/js/effects/headbutt-art.js";
import {
  t as h
} from "/js/effects/wake-ribbon.js";
var g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAspect;  // largo de la cinta en medios anchos
uniform float uGold;    // 0: Ataque Rápido (blanco y crema); 1: Velocidad Extrema (más dorado)
uniform float uNose;    // 0..1: resplandor de la punta (sale y se apaga)
uniform float uTail;    // 0..1: hasta dónde se borró la cola (al terminar se recoge hacia la cabeza)
uniform float uAlpha;
uniform vec4 uColor;

const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 HOT = vec3(1.00, 0.97, 0.88);
const vec3 CREAM = vec3(0.98, 0.92, 0.80);
const vec3 GOLD = vec3(1.00, 0.82, 0.42);
const vec3 SHADE = vec3(0.78, 0.74, 0.70);

${u}

${c}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float s = u * uAspect;                     // a lo largo, en medios anchos
  float uc = clamp(u, 0.0, 1.0);
  float w = 0.25 + 0.75 * (uc * uc * (3.0 - 2.0 * uc));
  float n = fbm(vec2(s * 0.35 - t * 9.0, v * 1.6 + uSeed));
  float across = v / w;
  // cuerpo: bordes que se deshacen en jirones
  float edge = 1.0 - smoothstep(0.45, 1.05, abs(across) + (n - 0.5) * 0.55);
  float core = exp(-across * across * 4.0);
  // rayas: vetas muy estiradas que corren hacia atrás
  float lines = smoothstep(0.58, 0.92, noise(vec2(s * 0.08 + t * 14.0, v * 7.0 + uSeed)));
  lines *= smoothstep(1.25, 0.2, abs(v));
  // a lo largo: se apaga hacia la cola (y se recoge al terminar) y corta suave en la cabeza
  float tailCut = smoothstep(uTail - 0.02, uTail + 0.35, u + (n - 0.5) * 0.15);
  float headCut = 1.0 - smoothstep(0.98, 1.0 + 0.6 / max(uAspect, 0.6), u);
  float body = (core * 0.45 + edge * 0.45 + lines * 0.65) * edge * tailCut * headCut;
  // la punta: el aire apartado delante del cuerpo, redondo en el espacio de medios anchos
  vec2 q = vec2((u - 1.0) * uAspect - 0.35, v * 1.1);
  float nose = exp(-dot(q, q) * 1.6) * uNose;
  float ring = exp(-pow(length(q) - 0.9, 2.0) * 10.0) * uNose * smoothstep(0.0, 0.6, q.x + 0.6) * 0.6;

  float a = clamp(body + nose * 0.9 + ring * 0.5, 0.0, 1.0);
  float heat = clamp(core * 0.7 + nose + lines * 0.3, 0.0, 1.0);
  vec3 col = mix(SHADE, CREAM, smoothstep(0.0, 0.35, heat));
  col = mix(col, HOT, smoothstep(0.35, 0.7, heat));
  col = mix(col, CORE, smoothstep(0.7, 1.0, heat));
  col = mix(col, GOLD, uGold * (0.45 * lines + 0.35 * nose + 0.2 * (1.0 - core)));
  finalColor = vec4(col * a, a * 0.92) * uAlpha * uColor;
}
`,
  _ = class extends h {
    constructor(e = Math.random() * 50) {
      super(g, `speed-wake`, {
        uTime: d(0),
        uSeed: d(e),
        uAspect: d(1),
        uGold: d(0),
        uNose: d(0),
        uTail: d(0),
        uAlpha: d(1)
      })
    }
    draw(e) {
      this.place(e) && (this.u.uGold = e.gold)
    }
  },
  v = {
    core: 16777215,
    hot: 16775136,
    cream: 16181970,
    gold: 16765034,
    amber: 16755018,
    dust: 14271392,
    dustDark: 12098680,
    flash: 16774876
  },
  y = {
    rapido: {
      gold: .15,
      wakeWidth: 1,
      vanish: !1,
      ghostEvery: 1,
      ghostLife: .24,
      ringBodies: 2.6,
      ringTime: .3,
      shake: 5,
      slashes: 0
    },
    extrema: {
      gold: 1,
      wakeWidth: 1.3,
      vanish: !0,
      ghostEvery: 1.4,
      ghostLife: .34,
      ringBodies: 3.6,
      ringTime: .42,
      shake: 11,
      slashes: 3
    }
  },
  b = {
    wakeGone: .26,
    noseOff: .16
  },
  x = class extends p {
    perfil;
    look;
    wake = new _;
    ring = new m;
    host;
    ghosts = [];
    time = 0;
    runEnd = -1;
    ringStart = -1;
    ringAt = {
      x: 0,
      y: 0,
      scale: 1
    };
    lastBody = null;
    ghostAcc = 0;
    hidden = !1;
    constructor(t, n) {
      super(t, n), this.perfil = e(n.move.id), this.look = n.move.id === `extreme-speed` ? y.extrema : y.rapido, this.host = this.caster.container.parent ?? t.fx.world, t.fx.world.addChild(this.wake.mesh, this.ring.mesh)
    }
    get phase() {
      return this.regla.nombreDeFase
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      this.time += e;
      let t = this.regla.fase;
      (t === `carrera` || t === `impacto`) && this.caster.reproject();
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `aviso`: {
          let e = a(this.t, 0, this.perfil.aviso);
          this.caster.setSquash(1 - .12 * e, 1 + .08 * e);
          break
        }
        case `carrera`:
          this.spawnGhostsAlong(), this.emitRunDust();
          break;
        case `impacto`: {
          if (this.t < this.perfil.parada) break;
          let e = a(this.t, this.perfil.parada, this.perfil.parada + this.perfil.recuperaGolpe),
            t = r(e, 1.6);
          this.caster.setSquash(i(1.12, 1, t), i(.86, 1, t));
          break
        }
        case `recupera`: {
          let e = o(a(this.t, 0, this.perfil.recuperaFallo));
          this.caster.setSquash(i(.9, 1, e), i(1.12, 1, e));
          break
        }
      }
      return this.ageGhosts(e), this.drawWake(), this.drawRing(), t === `fin` && this.soltarOyente(), t === `fin` && this.visualsDone()
    }
    destroy() {
      this.soltarOyente(), this.unhide();
      for (let e of this.ghosts) e.sprite.destroy();
      this.ghosts.length = 0, this.wake.destroy(), this.ring.destroy()
    }
    alFase(e, t) {
      switch (e) {
        case `ahogo`:
          this.soltar(), this.ahogado = !0;
          break;
        case `carrera`:
          this.alArrancar();
          break;
        case `golpe`:
          t && this.alGolpear(t);
          break;
        case `fallo`:
          this.alFallar();
          break;
        case `cae`:
          this.endRun();
          break;
        case `fin`:
          this.soltar()
      }
    }
    alArrancar() {
      this.caster.setSquash(.94, 1.12), this.lastBody = this.bodyPoint();
      let e = this.caster.depthScale,
        t = this.caster.feetScreenPoint;
      this.emitLaunchDust(t.x, t.y, e), this.emitGlow(this.lastBody.x, this.lastBody.y, e * (this.look.vanish ? .9 : .5), this.look.vanish ? v.gold : v.hot), this.look.vanish && (this.caster.setHidden(!0), this.hidden = !0, this.ctx.fx.flash(v.flash, .12, .08)), this.ctx.fx.shake(this.look.vanish ? 4 : 2, .08)
    }
    alGolpear(e) {
      this.endRun();
      let t = this.bodyPoint(),
        n = e.bodyScreenPoint,
        r = this.caster.depthScale;
      this.ringAt = {
        x: i(t.x, n.x, .6),
        y: i(t.y, n.y, .6),
        scale: (r + e.depthScale) / 2
      }, this.ringStart = this.time, this.caster.setSquash(1.12, .86), this.ctx.fx.shake(this.look.shake, this.look.vanish ? .32 : .16), this.look.vanish && this.ctx.fx.flash(v.flash, .12, .12), this.emitGlow(this.ringAt.x, this.ringAt.y, this.ringAt.scale * (this.look.vanish ? 1.2 : .75), v.core), this.emitImpactSpray(this.ringAt.x, this.ringAt.y, this.ringAt.scale), this.look.slashes > 0 && this.emitSlashes(e)
    }
    alFallar() {
      this.endRun();
      let e = this.caster.feetScreenPoint;
      this.emitSkid(e.x, e.y, this.caster.depthScale), this.caster.setSquash(.9, 1.12)
    }
    endRun() {
      this.runEnd = this.time, this.unhide()
    }
    soltar() {
      this.unhide(), this.caster.isAlive && this.caster.setSquash(1, 1)
    }
    unhide() {
      this.hidden && !this.caster.isRetired && (this.caster.setHidden(!1), this.hidden = !1)
    }
    visualsDone() {
      let e = this.runEnd < 0 || this.time - this.runEnd >= b.wakeGone,
        t = this.ringStart < 0 || this.time - this.ringStart >= this.look.ringTime;
      return e && t && this.ghosts.length === 0
    }
    bodyPoint() {
      let e = this.caster.bodyScreenPoint;
      return {
        x: e.x,
        y: e.y
      }
    }
    drawWake() {
      if (this.phase === `aviso` || this.runEnd >= 0 && this.time - this.runEnd >= b.wakeGone) {
        this.wake.hide();
        return
      }
      let e = this.ctx.fx.camX,
        n = this.bodyPoint(),
        r = this.caster.feetScreenPoint,
        i = this.caster.depthScale,
        s = t(this.origin.x, this.origin.z, e),
        c = {
          x: s.sx,
          y: s.sy + (n.y - r.y) * (s.scale / Math.max(i, .001))
        },
        l = Math.max(8 * i, r.y - this.caster.spriteScreenCenter.y),
        u = this.runEnd < 0 ? 0 : this.time - this.runEnd,
        d = this.runEnd < 0 ? 0 : a(u, 0, b.wakeGone);
      this.wake.draw({
        tx: c.x,
        ty: c.y,
        hx: n.x,
        hy: n.y,
        half: l * this.look.wakeWidth,
        time: this.time,
        gold: this.look.gold,
        nose: this.runEnd < 0 ? 1 : 1 - a(u, 0, b.noseOff),
        tail: o(d),
        alpha: 1 - d * d
      })
    }
    drawRing() {
      if (this.ringStart < 0) {
        this.ring.hide();
        return
      }
      let e = this.time - this.ringStart,
        t = this.screenAxis();
      this.ring.draw({
        cx: this.ringAt.x,
        cy: this.ringAt.y,
        axisX: t.x,
        axisY: t.y,
        radius: n.bodyRadius * this.look.ringBodies * this.ringAt.scale,
        foreshorten: t.foreshorten,
        time: this.time,
        progress: e / this.look.ringTime
      })
    }
    screenAxis() {
      let e = f(this.pos, this.dir, this.ctx.fx.camX);
      return {
        x: e.x,
        y: e.y,
        foreshorten: Math.min(1, e.foreshorten)
      }
    }
    spawnGhostsAlong() {
      let e = this.bodyPoint(),
        t = this.lastBody ?? e;
      this.lastBody = e;
      let n = this.caster.depthScale,
        r = Math.hypot(e.x - t.x, e.y - t.y);
      this.ghostAcc += r / (12 * n) * this.look.ghostEvery;
      let a = Math.min(5, Math.floor(this.ghostAcc));
      this.ghostAcc -= a;
      let o = this.caster.spriteScreenCenter,
        s = {
          x: o.x - e.x,
          y: o.y - e.y
        };
      for (let n = 0; n < a; n++) {
        let r = (n + 1) / (a + 1);
        this.spawnGhost(i(t.x, e.x, r) + s.x, i(t.y, e.y, r) + s.y, n)
      }
      this.emitRunStreaks(t, e, n)
    }
    spawnGhost(e, t, n) {
      if (this.caster.isRetired) return;
      let r = this.caster.renderScale,
        i = new s(this.caster.currentTexture);
      i.anchor.set(.5), i.position.set(e, t), i.scale.set(r.x, r.y);
      let a = (this.ghosts.length + n) % 2 == 0;
      i.blendMode = a ? `add` : `normal`, i.tint = a ? this.look.gold > .5 ? v.gold : v.hot : v.cream;
      let o = a ? .6 : .58;
      i.alpha = o, i.zIndex = this.caster.container.zIndex - .002, this.host.addChild(i), this.ghosts.push({
        sprite: i,
        age: 0,
        life: this.look.ghostLife,
        alpha: o
      })
    }
    ageGhosts(e) {
      let t = this.caster.isRetired;
      for (let n = this.ghosts.length - 1; n >= 0; n--) {
        let r = this.ghosts[n];
        if (!r) continue;
        r.age += e;
        let i = r.age / r.life;
        i >= 1 || t ? (r.sprite.destroy(), this.ghosts.splice(n, 1)) : r.sprite.alpha = r.alpha * (1 - i) * (1 - i)
      }
    }
    emitGlow(e, t, n, r) {
      this.ctx.fx.particles.spawn({
        texture: l().glow,
        x: e,
        y: t,
        life: .22,
        scaleFrom: .5 * n,
        scaleTo: 1.2 * n,
        alphaFrom: .95,
        alphaTo: 0,
        tint: r,
        blend: `add`,
        depthScale: n
      })
    }
    emitLaunchDust(e, t, n) {
      let r = l(),
        i = this.screenAxis(),
        a = this.look.vanish ? 14 : 9;
      this.ctx.fx.smoke.burst(a, () => {
        let a = Math.atan2(-i.y, -i.x) + (Math.random() - .5) * 2.4,
          o = (120 + Math.random() * 120) * n;
        return {
          texture: r.puff,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .35 - 12 * n,
          drag: 3.4,
          life: .4 + Math.random() * .25,
          scaleFrom: .14 * n,
          scaleTo: .42 * n,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? v.dust : v.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: n
        }
      })
    }
    emitRunDust() {
      let e = l(),
        t = this.caster.feetScreenPoint,
        n = this.caster.depthScale,
        r = this.screenAxis(),
        i = this.look.vanish ? 3 : 2;
      for (let a = 0; a < i; a++) {
        let i = (40 + Math.random() * 60) * n;
        this.ctx.fx.smoke.spawn({
          texture: e.puff,
          x: t.x - r.x * Math.random() * 20 * n,
          y: t.y + (Math.random() - .5) * 4 * n,
          vx: -r.x * i + (Math.random() - .5) * 40 * n,
          vy: -r.y * i * .4 - (10 + Math.random() * 20) * n,
          drag: 2.6,
          life: .35 + Math.random() * .25,
          scaleFrom: .12 * n,
          scaleTo: .36 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .6 ? v.dust : v.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: n
        })
      }
    }
    emitRunStreaks(e, t, n) {
      let r = l(),
        a = this.screenAxis(),
        o = Math.max(8 * n, this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y),
        s = this.look.vanish ? 5 : 3;
      for (let c = 0; c < s; c++) {
        let s = Math.random(),
          c = (Math.random() - .5) * 2 * o,
          l = (260 + Math.random() * 200) * n;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: i(e.x, t.x, s) - a.y * c,
          y: i(e.y, t.y, s) + a.x * c * .8,
          vx: -a.x * l,
          vy: -a.y * l,
          drag: 5,
          life: .16 + Math.random() * .12,
          scaleFrom: .42 * n,
          scaleTo: .12 * n,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < this.look.gold * .6 ? v.gold : Math.random() < .5 ? v.core : v.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: n
        })
      }
    }
    emitImpactSpray(e, t, n) {
      let r = l(),
        i = this.screenAxis(),
        a = this.look.vanish ? 16 : 10;
      this.ctx.fx.particles.burst(a, () => {
        let a = Math.atan2(i.y, i.x) + (Math.random() - .5) * 2.2,
          o = (220 + Math.random() * 260) * n;
        return {
          texture: r.streak,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .8,
          drag: 5,
          life: .18 + Math.random() * .14,
          scaleFrom: .5 * n,
          scaleTo: .12 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < this.look.gold * .7 ? v.gold : v.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(this.look.vanish ? 10 : 6, () => {
        let i = Math.random() * Math.PI * 2,
          a = (60 + Math.random() * 80) * n;
        return {
          texture: r.puff,
          x: e,
          y: t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .6,
          drag: 3,
          life: .35 + Math.random() * .2,
          scaleFrom: .16 * n,
          scaleTo: .45 * n,
          alphaFrom: .4,
          alphaTo: 0,
          tint: v.cream,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: n
        }
      })
    }
    emitSlashes(e) {
      let t = l(),
        n = e.spriteScreenCenter,
        r = e.depthScale,
        i = Math.random() * Math.PI;
      for (let e = 0; e < this.look.slashes; e++) {
        let a = i + e * Math.PI / this.look.slashes + (Math.random() - .5) * .3,
          o = 900 * r,
          s = 34 * r;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: n.x - Math.cos(a) * s,
          y: n.y - Math.sin(a) * s,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          drag: 9,
          life: .14 + e * .05,
          scaleFrom: .9 * r,
          scaleTo: .3 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 2 == 0 ? v.core : v.gold,
          blend: `add`,
          faceVelocity: !0,
          stretch: 4.5,
          depthScale: r
        })
      }
    }
    emitSkid(e, t, n) {
      let r = l(),
        i = this.screenAxis();
      this.ctx.fx.smoke.burst(this.look.vanish ? 12 : 8, () => {
        let a = Math.atan2(i.y, i.x) + (Math.random() - .5) * 1.4,
          o = (90 + Math.random() * 110) * n;
        return {
          texture: r.puff,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .35 - 10 * n,
          drag: 3,
          life: .4 + Math.random() * .25,
          scaleFrom: .14 * n,
          scaleTo: .42 * n,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? v.dust : v.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: n
        }
      })
    }
  };
export {
  x as t
};
