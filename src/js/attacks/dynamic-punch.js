import {
  z as e
} from "/js/rules/regions.js";
import {
  gt as t,
  n,
  o as r,
  p as i,
  t as a,
  vt as o
} from "/js/game/curves.js";
import {
  t as s,
  u as c
} from "/js/game/textures.js";
import {
  g as l,
  t as u
} from "/js/rules/rules.js";
import {
  i as d,
  n as f,
  r as p
} from "/js/game/shader-mesh.js";
import {
  r as m,
  t as h
} from "/js/effects/superpower-shapes.js";
import {
  i as g,
  n as _,
  r as v,
  t as y
} from "/js/effects/fist-shared.js";
import {
  n as b,
  r as x
} from "/js/effects/superpower-art.js";
import {
  c as S
} from "/js/effects/johto-fight.js";
import {
  t as C
} from "/js/effects/elemental-punch.js";
import {
  t as w
} from "/js/effects/punch.js";
var T = `${_}
${c}
${b}

${v}
${g}

// una hebra de la hélice alrededor del eje x: (cara de adelante, cara de atrás) donde la vuelta pasa por (x, y)
vec2 helix(vec2 q, float r, float fase) {
  float yy = clamp(q.y / max(r, 1e-3), -1.0, 1.0);
  float th = acos(yy);
  float k = 4.2;
  float frente = cos(q.x * k - uTime * 22.0 + fase - th);
  float detras = cos(q.x * k - uTime * 22.0 + fase + th);
  float dentro = 1.0 - smoothstep(0.84, 1.02, abs(yy));
  return vec2(smoothstep(0.6, 0.96, frente), 0.5 * smoothstep(0.7, 0.98, detras)) * dentro;
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float back = p.x < 0.0 ? 1.0 + uSmear * ${m.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.45);
  q /= mix(0.4, 1.0, uPower);

  vec2 flow = vec2(t * 5.0, 0.0);
  vec2 w = vec2(noise(q * 2.2 + flow + uSeed), noise(q * 2.4 - flow * 0.6 + uSeed + 3.3)) - 0.5;
  float n = noise(q * 3.0 + w * 1.4 + flow) * 0.6 + noise(q * 6.1 - w + flow * 1.6 + 7.0) * 0.4;

  // el puño: la mano de siempre, con el borde que se come el ki
  float d = sdMix(q);
  float fade = smoothstep(-0.7, -2.4, q.x) * (1.0 - uFacing * 0.6);
  float erode = (n - 0.5) * (0.07 + fade * 0.8 + uBurst * 1.1 + (1.0 - uPower) * 0.6);
  float dd = d + erode + fade * 0.18 + (1.0 - uPower) * 0.22 + uBurst * 0.35;
  float body = 1.0 - smoothstep(-0.08, 0.06, dd);
  float inner = smoothstep(0.02, -0.3, d);
  // volumen: la cara de arriba más clara y la de abajo más oscura (sin esto el puño es una mancha)
  vec2 e = vec2(0.015, 0.0);
  vec2 nrm = normalize(vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx)) + 1e-5);
  float luz = dot(nrm, uUp) * smoothstep(-0.35, 0.0, d);
  float h = 0.36 + 0.2 * smoothstep(-0.4, 0.6, q.x) + inner * 0.12 + luz * 0.2 + (n - 0.5) * 0.22 + uHeat * 0.2 - fade * 0.28;
  vec3 col = kiRamp(clamp(h, 0.0, 1.0));
  // los nudillos (la cara que pega) arden en rojo: el golpe de Lucha
  float nud = smoothstep(0.25, 0.75, q.x) * smoothstep(0.08, -0.12, d) * (1.0 - uFacing * 0.5);
  col = mix(col, vec3(0.86, 0.12, 0.06), nud * 0.55 * (0.7 + 0.3 * n));
  // filo de luz arriba
  float rim = smoothstep(-0.16, -0.03, d) * (1.0 - smoothstep(-0.03, 0.03, dd));
  col = mix(col, vec3(1.0, 0.88, 0.7), clamp(rim * pow(max(0.0, dot(nrm, uUp)), 1.4) * body * 0.55, 0.0, 0.6));

  // el sacacorchos: dos hebras en hélice alrededor del antebrazo, que se abren en cono hacia atrás
  float cono = 0.62 + 0.34 * smoothstep(0.3, -2.4, q.x);
  float tramo = smoothstep(0.75, 0.25, q.x) * (1.0 - smoothstep(-1.4, -2.9, q.x));
  vec2 hx = (helix(q, cono, 0.0) + helix(q, cono, 3.14159)) * tramo * uPower * (1.0 - uBurst);
  float brk = smoothstep(0.25, 0.65, noise(vec2(q.x * 3.0 - t * 9.0, q.y * 4.0) + uSeed));
  float giro = (1.0 - uFacing * 0.55) * (0.6 + 0.4 * brk);
  // la hebra de adelante pasa por encima del brazo; la de atrás, solo por fuera de la silueta
  float spiralFront = hx.x * giro;
  float spiral = max(hx.x, hx.y) * giro;
  vec3 scol = kiRamp(clamp(0.66 + 0.3 * smoothstep(-2.0, 0.4, q.x) + 0.1 * brk, 0.0, 1.0));
  // y el halo del giro, que tiene que llegar a cero antes del borde del quad
  float halo = (1.0 - smoothstep(0.0, 0.9, max(d, 0.0))) * 0.3 * (0.6 + 0.4 * n) * uPower;
  float g = 1.0 + uBurst * 0.5;
  float ex = p.x >= 0.0 ? p.x / (1.7 * g) : -p.x / (3.2 * g * back);
  float edge = 1.0 - smoothstep(0.7, 0.97, max(ex, abs(p.y) / (1.8 * g)));

  vec3 c = mix(mix(kiRamp(0.3 + 0.3 * n), scol, clamp(spiral, 0.0, 1.0)), col, body);
  c = mix(c, scol, clamp(spiralFront * body * 0.85, 0.0, 1.0));
  float a = max(body * 0.96, max(spiral * 0.95, halo)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  E = class extends y {
    constructor(e = Math.random() * 50) {
      super(T, `dynamic-fist`, e)
    }
  },
  D = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uDir;
uniform vec4 uColor;

${c}
${b}

void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x);
  // un poco más hacia adelante del golpe
  float fwd = dot(p, uDir);
  // torcido en espiral: cuanto más afuera, más gira (el mareo)
  float tw = ang + r * 2.4 * (0.4 + k) + uTime * 1.5;
  float n = noise(vec2(tw * 2.2 + uSeed, r * 3.5 - uTime * 4.0)) * 0.6 + noise(vec2(tw * 5.0 - uSeed, r * 7.0 + uTime * 3.0)) * 0.4;

  // la bola de ki: crece rápido, se rompe en lenguas y se vuelve humo rojizo
  float rr = 0.18 + 0.62 * (1.0 - pow(1.0 - k, 3.0));
  float ball = 1.0 - smoothstep(rr * 0.55, rr + 0.12, r + (n - 0.5) * 0.32 - fwd * 0.08);
  ball *= pow(1.0 - k, 0.9);
  // núcleo blanco-rojo del primer instante
  float core = (1.0 - smoothstep(0.0, 0.16 + 0.3 * rr, r + (n - 0.5) * 0.15)) * pow(1.0 - k, 2.4);

  // las ondas que marean: dos frentes gruesos que se abren torcidos y ondulan
  float waves = 0.0;
  for (int i = 0; i < 2; i++) {
    float kk = clamp(k * 1.15 - float(i) * 0.22, 0.0, 1.0);
    float fr = 0.25 + 0.78 * (1.0 - pow(1.0 - kk, 2.2));
    float wob = sin(tw * 5.0 + float(i) * 2.0) * 0.045 + (n - 0.5) * 0.12;
    float th = mix(0.2, 0.08, kk);
    float front = 1.0 - smoothstep(0.0, th, abs(r - fr - wob));
    front *= smoothstep(0.3, 0.65, n + 0.15) * pow(1.0 - kk, 1.1) * step(0.001, kk);
    waves = max(waves, front);
  }

  vec3 col = kiRamp(clamp(0.2 + 0.45 * ball + 0.5 * core + 0.25 * n, 0.0, 1.0));
  col = mix(col, vec3(0.82, 0.1, 0.05), clamp(waves * 0.6 + (1.0 - ball) * 0.25, 0.0, 0.7));
  col = mix(col, vec3(1.0, 0.93, 0.85), clamp(core, 0.0, 1.0));
  float a = clamp(ball * 0.92 + waves * 0.75 + core, 0.0, 1.0);
  a *= (1.0 - smoothstep(1.02, 1.2, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  O = 1.25,
  k = class extends f {
    constructor(e = Math.random() * 50) {
      super(d({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: D,
        name: `dynamic-burst`,
        grupo: `dynamicBurstUniforms`,
        uniforms: {
          uK: p(0),
          uTime: p(0),
          uSeed: p(e),
          uAlpha: p(1),
          uDir: {
            value: new Float32Array([1, 0]),
            type: `vec2<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = O,
        r = e.radius * n,
        i = e.radius * n * e.squash;
      this.geometry.positions = new Float32Array([e.x - r, e.y - i, e.x + r, e.y - i, e.x + r, e.y + i, e.x - r, e.y + i]), this.geometry.uvs = new Float32Array([-1.25, -1.25, n, -1.25, n, n, -1.25, n]), this.u.uK = e.k, this.u.uTime = e.time, this.u.uAlpha = e.alpha, this.u.uDir.set([e.dirX, e.dirY / Math.max(.2, e.squash)])
    }
  },
  A = {
    windup: .55,
    stop: .07,
    vanish: .2,
    burstRadius: 36,
    burstTime: .5,
    aura: .85,
    auraOut: .3,
    gather: 70,
    embers: 60,
    sparks: 34
  },
  j = 14231066,
  M = class extends C {
    fist = new E;
    aura = new x;
    burst = new k;
    acc = {
      gather: 0,
      embers: 0
    };
    end = null;
    impact = null;
    lastDs = 1;
    constructor(e, t) {
      super(e, t, 16763024), this.host.addChild(this.aura.mesh, this.fist.mesh), e.fx.world.addChild(this.burst.mesh), this.start()
    }
    onCharge(e, t, n) {
      let i = A,
        a = i.windup * r(n) * t.r,
        o = n > .6 ? Math.sin(this.time * 70) * .6 * this.ds : 0,
        s = {
          ...t,
          x: t.x - t.dx * a + o,
          y: t.y - t.dy * a
        };
      this.drawFist(s, .25 + .75 * r(n), 0, 0, .3 + .5 * n, 1), this.drawAura(i.aura * n, t), this.emitGather(e, s, n)
    }
    onLunge(e, t, r) {
      let i = Math.sin(Math.min(1, r * 1.4) * Math.PI * .5) * .8;
      this.drawFist(t, 1, i, 0, .75 + .25 * n(r), 1), this.drawAura(A.aura, t), this.emitEmbers(e, t)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(16751226, .22), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.ctx.fx.shake(6, .1), this.ctx.fx.flash(h.core, .1, .06)
    }
    onMiss(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `miss`
      }
    }
    onChoke(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `choke`
      }
    }
    updateAfter(e) {
      let t = !1;
      return t = this.updateAuraOut() || t, t = this.updateEnd() || t, t = this.updateImpact() || t, t
    }
    dispose() {
      this.fist.destroy(), this.aura.destroy(), this.burst.destroy()
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    updateAuraOut() {
      let e = this.end;
      if (!e) return !1;
      let t = 1 - a((this.time - e.at) / A.auraOut);
      return t <= 0 || !this.caster.isAlive ? (this.aura.hide(), !1) : (this.drawAura(A.aura * t, e.o), !0)
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = A,
        n = this.time - e.at,
        r = e.o;
      if (e.kind === `hit` && n < t.stop) return this.drawFist(r, 1, 0, .1 * (n / t.stop), 1, 1), !0;
      e.kind === `hit` && !this.impact && this.explode(r);
      let i = a((n - (e.kind === `hit` ? t.stop : 0)) / t.vanish);
      if (i >= 1) return this.fist.hide(), !1;
      let o = e.kind === `hit` ? .2 + .8 * i : .7 * i;
      return this.drawFist(r, 1 - .35 * i, 0, o, (e.kind === `hit` ? .8 : .35) * (1 - i), 1 - i), !0
    }
    explode(e) {
      this.impact = {
        at: this.time,
        x: e.x,
        y: e.y,
        s: e.s,
        dx: e.dx,
        dy: e.dy
      }, this.emitSparks(e), this.ctx.fx.shake(10, .2)
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = A,
        n = (this.time - e.at) / t.burstTime;
      return this.burst.draw({
        x: e.x,
        y: e.y,
        radius: t.burstRadius * e.s,
        squash: .86,
        dirX: e.dx,
        dirY: e.dy,
        k: n,
        time: this.time,
        alpha: 1
      }), this.burst.mesh.zIndex = 1e6, n < 1
    }
    drawFist(e, t, n, r, i, a) {
      this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: e.ejes,
        mirror: this.mirror,
        power: t,
        smear: n,
        burst: r,
        heat: i,
        time: this.time,
        alpha: a
      }), this.sortFist(this.fist.mesh, e)
    }
    drawAura(e, t) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale,
        i = 7 * e;
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: .45,
        sputter: 0,
        windX: -t.dx * i,
        windY: -t.dy * i,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    emitGather(e, t, n) {
      let r = s(),
        i = this.ds;
      for (this.acc.gather += e * A.gather * (.4 + .6 * n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          n = t.r * (2.2 + Math.random() * 1.2),
          a = t.x + Math.cos(e) * n,
          o = t.y + Math.sin(e) * n * .8,
          s = (t.x - a) * 4.5 - Math.sin(e) * 90 * i,
          c = (t.y - o) * 4.5 + Math.cos(e) * 70 * i;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: a,
          y: o,
          vx: s,
          vy: c,
          drag: 1.5,
          life: .22,
          scaleFrom: .05 * i,
          scaleTo: .12 * i,
          alphaFrom: 0,
          alphaTo: .9,
          tint: Math.random() < .3 ? h.core : h.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
    emitEmbers(e, t) {
      let n = s(),
        r = this.ds;
      for (this.acc.embers += e * A.embers; this.acc.embers >= 1;) {
        --this.acc.embers;
        let e = t.r * (.4 + Math.random() * 1.8),
          i = (Math.random() - .5) * t.r * 1.4,
          a = t.x - t.dx * e - t.dy * i,
          o = t.y - t.dy * e + t.dx * i,
          s = (60 + Math.random() * 90) * r;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: a,
          y: o,
          vx: -t.dx * s - t.dy * i * 4,
          vy: -t.dy * s + t.dx * i * 4 - 30 * r,
          drag: 3,
          life: .2 + Math.random() * .15,
          scaleFrom: .11 * r,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .4 ? j : h.body,
          blend: `normal`,
          depthScale: r
        })
      }
    }
    emitSparks(e) {
      let t = s(),
        n = this.ds;
      for (let r = 0; r < A.sparks; r++) {
        let r = Math.atan2(e.dy, e.dx) + (Math.random() - .5) * 2.8,
          i = (200 + Math.random() * 280) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 50 * n,
          gravity: 280 * n,
          drag: 2.5,
          life: .25 + Math.random() * .2,
          scaleFrom: .15 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .25 ? h.core : Math.random() < .6 ? h.hot : j,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        })
      }
      for (let r = 0; r < 7; r++) {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .7 - 20 * n,
          drag: 2,
          life: .5 + Math.random() * .3,
          scaleFrom: .2 * n,
          scaleTo: .6 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: 8006172,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        })
      }
    }
  },
  N = class {
    regla;
    soltar;
    constructor(e, t) {
      this.regla = t, this.soltar = o(e).escuchar(n => {
        n.tipo === `fase` && n.proceso === t.id && n.nombre === `golpe` && n.a && (n.dano ?? 0) > 0 && i(e, n.a)
      })
    }
    update() {
      return this.regla.fase === `done` && (this.soltar(), !0)
    }
    destroy() {
      this.soltar()
    }
  },
  P = l({
    tiempos: S
  });

function F(e, n, r, i, a) {
  return P(e, n, r, i, n => {
    a?.(n), t(e).add(new N(e, n))
  })
}
var I = {
  ...e,
  cast: (e, t, n, r) => F(e, t, n, r),
  bot: {
    wants: (e, t) => u.wants(e, t) && !t.player.isConfused
  },
  cast: (e, t, n, r) => F(e, t, n, r, t => e.fx.add(new M(e, t))),
  indicator: w(M).indicator
};
export {
  I as
  default
};
