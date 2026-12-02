import {
  Vi as e,
  ko as t,
  uo as n
} from "/js/rules/regions.js";
import {
  a as r,
  c as i,
  l as a,
  o,
  vt as s
} from "/js/game/curves.js";
import {
  s as c
} from "/js/engine/filter.js";
import {
  f as l,
  o as u,
  t as d,
  u as f
} from "/js/game/textures.js";
import {
  n as p,
  o as m
} from "/js/game/indicator-shapes.js";
import {
  m as h,
  ut as g
} from "/js/rules/rules.js";
import {
  a as _,
  c as v,
  i as y,
  l as b,
  o as x,
  s as S
} from "/js/effects/fire-torpedo.js";
import {
  i as C
} from "/js/effects/charge-shared.js";
import {
  a as w,
  i as T,
  n as E,
  o as D,
  r as O,
  t as k
} from "/js/effects/round-trip.js";
var A = `
vec3 bugRamp(float h) {
  vec3 c = mix(vec3(0.08, 0.32, 0.04), vec3(0.34, 0.84, 0.09), smoothstep(0.05, 0.42, h));
  c = mix(c, vec3(0.60, 1.00, 0.24), smoothstep(0.42, 0.74, h));
  c = mix(c, vec3(0.90, 1.00, 0.72), smoothstep(0.82, 1.08, h));
  return c;
}
${u}
`,
  j = `${x}
const vec3 GLOW = vec3(0.36, 0.86, 0.10);

${f}
${A}

// medio ancho en s (radios): círculo en la nariz, cola que se afina hacia atrás
float profile(float s, float nose, float lt, float st) {
  if (s >= 0.0) return sqrt(max(0.0, 1.0 - (s / nose) * (s / nose)));
  float x = clamp(-s / lt, 0.0, 1.0);
  return pow(max(0.0, 1.0 - pow(x, mix(2.0, 1.2, st))), mix(0.5, 1.0, st));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float st = clamp(uStretch, 0.0, 1.0);
  float nose = 1.06 + 0.12 * st;
  float lt = mix(1.06, max(1.06, uTail), st);
  float tailF = clamp(-s / lt, 0.0, 1.0);

  // energía que corre hacia atrás: un ruido tuerce a otro (dominio deformado), más rápido estirado
  vec2 q = vec2(s * 1.5 + t * mix(4.0, 12.0, st), r * 1.7 + uSeed);
  vec2 w = vec2(fbm(q), fbm(q + vec2(5.2, 1.3)));
  float n = fbm(q * 1.3 + (w - 0.5) * 1.8);

  float body0 = profile(s, nose, lt, st);
  float rho = body0 * (1.0 + (n - 0.5) * mix(0.35, 1.2, tailF));
  // borde por distancia (no por cociente) y blando: una banda que se disuelve con ruido
  float edge = rho - abs(r);
  float body = smoothstep(-0.1, 0.62, edge + (n - 0.5) * 0.4);
  // la cola se deshace en jirones
  body *= smoothstep(0.0, 0.35, n + 0.95 - tailF * 1.2);

  float ay = clamp(abs(r) / max(rho, 0.05), 0.0, 1.0);
  // núcleo caliente apenas detrás de la nariz, a lo largo del eje
  float core = exp(-((s - 0.25) * (s - 0.25) * 1.4 + r * r * 4.5));
  // filamentos largos que corren hacia atrás (nervaduras de energía), solo de la nariz para atrás
  float fil = pow(0.5 + 0.5 * sin(r * 8.0 + (w.x - 0.5) * 6.0 + uSeed), 7.0) * smoothstep(0.4, -0.5, s) * (1.0 - tailF * 0.6);

  float heat = 0.28 + 0.62 * core + 0.3 * fil + (n - 0.5) * 0.45 - 0.4 * tailF;
  vec3 col = bugRamp(heat);
  // traslúcida al medio (se ve el cuerpo), más densa hacia el borde, con el núcleo encima
  // sin aro de fresnel marcado: un borde más denso se leía como burbuja dibujada
  float a = body * (0.2 + 0.16 * ay * ay + 0.55 * core + 0.3 * fil) * (1.0 - 0.45 * tailF);
  // luz suave alrededor (aditiva), que llega a cero antes del borde del quad
  float halo = (1.0 - body) * exp(-max(-edge, 0.0) * 5.0) * (1.0 - smoothstep(0.14, 0.36, -edge)) * smoothstep(0.0, 0.3, body0) * (1.0 - tailF) * 0.42;

  // la luz de alrededor también tapa un poco: sumada sola, sobre la arena naranja se vuelve amarilla
  vec3 rgb = col * a + GLOW * halo;
  finalColor = vec4(rgb, a * 0.78 + halo * 0.55) * uAlpha * uColor;
}
`,
  M = class extends _ {
    constructor(e = Math.random() * 50) {
      super(j, `bug-comet`, y, e)
    }
  },
  N = `${S}
const vec3 GLOW = vec3(0.34, 0.84, 0.10);

${f}
${A}

void main() {
  float bt = vUV.x;
  float v = vUV.y;
  float age = max(0.0, uTime - bt);
  float f = clamp(age / uLife, 0.0, 1.0);
  // puntas: la más vieja se afina en punta (sin corte recto); la nueva queda debajo del cometa
  float ends = smoothstep(uBirth0, uBirth0 + 0.05, bt) * (1.0 - smoothstep(uBirth1 - 0.025, uBirth1 + 0.001, bt) * 0.6);
  // ruido pegado al lugar (hora de nacimiento) que igual se mueve un poco: la energía hierve
  float n = fbm(vec2(bt * 24.0 + uSeed - uTime * 1.2, v * 1.2 + uTime * 0.5));
  float n2 = fbm(vec2(bt * 30.0 - uTime * 3.0, v * 2.6 - uSeed));

  if (uFloor > 0.5) {
    // la luz sobre la arena: campana a lo ancho que se apaga con la edad (aditiva pura)
    float g = exp(-v * v * 2.6) * pow(1.0 - f, 1.6) * ends * (0.7 + 0.3 * n) * uAlpha;
    finalColor = vec4(GLOW * g * 0.5, 0.0) * uColor;
    return;
  }

  // la estela se afina con la edad y el borde se disuelve (banda blanda, sin línea)
  float thick = (1.0 - 0.75 * f) * ends;
  float edge = thick - abs(v) + (n - 0.5) * (0.35 + 0.7 * f) + (n2 - 0.5) * 0.2;
  float m = smoothstep(0.0, 0.5, edge);
  // con la edad se rompe en jirones y motas
  m *= smoothstep(f * 1.1 - 0.12, f * 1.1 + 0.22, n + 0.12);
  float core = exp(-v * v * 7.0) * ends * (1.0 - f);
  float heat = 0.22 + 0.7 * core + (n2 - 0.5) * 0.35 - 0.2 * f;
  vec3 col = bugRamp(heat);
  float a = m * (0.3 + 0.7 * core) * (1.0 - f * f) * uAlpha;
  finalColor = vec4(col * a, a * 0.72) * uColor;
}
`,
  P = class extends v {
    constructor(e, t = Math.random() * 50) {
      super(e, N, `bug-trail`, t)
    }
  },
  F = {
    lime: 7330858,
    glow: 9430586,
    hot: 14483366,
    deep: 4028948,
    ghost: 7143242,
    flash: 12124042,
    dust: 13226906
  },
  I = {
    radiusOfFrame: .36,
    tailMin: .9,
    tailMax: 2.8,
    tailGrowth: 50,
    stretchIn: .07,
    trailLife: .95,
    trailHalf: 14,
    floorHalf: 26,
    ghostEvery: .032,
    fade: .16,
    burst: 74,
    burstTime: .22
  },
  L = {
    aire: I.trailHalf,
    piso: I.floorHalf,
    vida: I.trailLife,
    vidaPiso: I.trailLife
  },
  R = {
    gather: 70,
    motes: 60,
    streaks: 46
  },
  z = class {
    ctx;
    regla;
    caster;
    comet = new M;
    trail = new P(!1);
    floorTrail = new P(!0);
    bursts = [];
    samples = [];
    acc = {
      gather: 0,
      motes: 0,
      streaks: 0,
      ghost: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    outStart = -1;
    stretch = 0;
    fadeFrom = -1;
    burstAt = null;
    burstStart = -1;
    ahogado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let n = d();
      for (let e = 0; e < 2; e++) {
        let e = new c(n.glow);
        e.anchor.set(.5), e.blendMode = `add`, e.visible = !1, this.bursts.push(e)
      }
      e.fx.floor.addChild(this.floorTrail.mesh), e.fx.behind.addChild(this.trail.mesh), e.fx.world.addChild(this.comet.mesh, ...this.bursts), this.soltarOyente = s(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          a: e.a
        })
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla.fase;
      (t === `out` || t === `back`) && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      if (this.ahogado) return !0;
      switch (t) {
        case `charge`: {
          let t = a(this.regla.tFase, 0, g.carga);
          this.stretch = .35 * o(t), this.drawComet(.5 + .5 * r(t, 1.8), Math.min(1, t * 2.5)), this.emitGather(e);
          break
        }
        case `out`: {
          let t = o(a(this.time - this.outStart, 0, I.stretchIn));
          this.stretch = i(.35, 1, t), this.pushSample(), this.drawComet(1, 1), this.emitPath(e, !0);
          break
        }
        case `stop`:
          this.drawComet(1, 1);
          break;
        case `back`:
          this.pushSample(), this.drawComet(1, 1), this.emitPath(e, !1);
          break;
        case `recover`:
        case `linger`:
          this.drawCometFade()
      }
      return this.drawTrail(), this.drawBurst(), t === `linger` && this.soltarOyente(), t === `linger` && this.isFaded()
    }
    destroy() {
      this.soltarOyente(), this.comet.destroy(), this.trail.destroy(), this.floorTrail.destroy();
      for (let e of this.bursts) e.destroy()
    }
    alFase(e, t) {
      switch (e) {
        case `ahogo`:
          this.comet.hide(), this.ahogado = !0;
          break;
        case `out`:
          this.outStart = this.time;
          break;
        case `golpe`: {
          if (!t) break;
          this.pushSample();
          let e = this.caster.spriteScreenCenter,
            n = t.bodyScreenPoint,
            r = this.screenAxis(this.regla.dir);
          this.burstAt = {
            x: i(e.x, n.x, .62),
            y: i(e.y, n.y, .62),
            s: this.groundScale(),
            ax: r.x,
            ay: r.y
          }, this.burstStart = this.time, this.ctx.fx.shake(6, .22), this.ctx.fx.flash(F.flash, .1, .1), this.emitImpact();
          break
        }
        case `aterriza`:
          this.pushSample(), this.emitLanding();
          break;
        case `recover`:
          this.fadeFrom = this.time
      }
    }
    isFaded() {
      let e = this.samples[this.samples.length - 1],
        t = !e || this.time - e.t >= I.trailLife,
        n = this.fadeFrom >= 0 && this.time - this.fadeFrom >= I.fade,
        r = this.burstStart < 0 || this.time - this.burstStart >= I.burstTime;
      return t && n && r
    }
    pushSample() {
      T(this.samples, this.caster, this.ctx.fx.camX, this.time)
    }
    groundScale() {
      return w(this.caster, this.ctx.fx.camX)
    }
    screenAxis(e) {
      return D(this.caster, this.ctx.fx.camX, e)
    }
    bodyRadiusOnScreen() {
      return C(this.caster, I.radiusOfFrame)
    }
    drawComet(e, t) {
      if (!this.caster.isAlive) {
        this.comet.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.screenAxis(this.regla.heading),
        a = this.bodyRadiusOnScreen() * e,
        o = this.regla.fase === `back` ? 50 + this.regla.tFase * 300 : this.regla.recorrido,
        s = i(I.tailMin, I.tailMax, Math.min(1, o / I.tailGrowth));
      this.comet.draw({
        cx: n.x + r.x * a * .1 * this.stretch,
        cy: n.y - a * .18,
        axisX: r.x,
        axisY: r.y,
        radius: a,
        foreshorten: r.foreshorten,
        tail: s,
        stretch: this.stretch,
        time: this.time,
        alpha: t
      })
    }
    drawCometFade() {
      if (this.fadeFrom < 0) return;
      let e = a(this.time, this.fadeFrom, this.fadeFrom + I.fade);
      e >= 1 || !this.caster.isAlive ? this.comet.hide() : (this.stretch = Math.min(this.stretch, 1 - e), this.drawComet(1 + .35 * e, (1 - e) * (1 - e)))
    }
    drawTrail() {
      b(this.trail, this.floorTrail, this.samples, this.ctx.fx.camX, this.time, L)
    }
    drawBurst() {
      let e = this.burstAt,
        [t, n] = this.bursts;
      if (!e || !t || !n || this.burstStart < 0) return;
      let r = (this.time - this.burstStart) / I.burstTime;
      if (r >= 1) {
        t.visible = !1, n.visible = !1;
        return
      }
      let i = I.burst * e.s / 128,
        a = o(r),
        s = Math.atan2(e.ay, e.ax);
      t.visible = !0, t.tint = F.hot, t.blendMode = `add`, t.position.set(e.x + e.ax * 6 * e.s * a, e.y + e.ay * 6 * e.s * a), t.rotation = s, t.scale.set(i * (.35 + .6 * a) * 1.35, i * (.35 + .6 * a) * .8), t.alpha = (1 - r) * (1 - r), n.visible = !0, n.tint = F.lime, n.blendMode = `normal`, n.position.set(e.x + e.ax * 14 * e.s * a, e.y + e.ay * 14 * e.s * a), n.rotation = s, n.scale.set(i * (.8 + 1.3 * a) * 1.5, i * (.8 + 1.3 * a) * .85), n.alpha = .5 * (1 - r) * (1 - r)
    }
    emitGather(e) {
      if (!this.caster.isAlive) return;
      let t = d(),
        n = this.groundScale(),
        r = this.caster.spriteScreenCenter;
      for (this.acc.gather += e * R.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          i = (26 + Math.random() * 18) * n,
          a = .12 + Math.random() * .05;
        this.ctx.fx.particles.spawn({
          texture: t.glow,
          x: r.x + Math.cos(e) * i,
          y: r.y + Math.sin(e) * i * .8,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i * .8 / a,
          life: a,
          scaleFrom: .1 * n,
          scaleTo: .04 * n,
          alphaFrom: .5,
          alphaTo: 1,
          tint: Math.random() < .5 ? F.lime : F.hot,
          blend: `add`,
          depthScale: n
        })
      }
    }
    emitPath(e, t) {
      if (!this.caster.isAlive) return;
      let n = d(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter,
        a = this.screenAxis(this.regla.heading);
      for (this.acc.motes += e * R.motes; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = (Math.random() - .5) * 28 * r,
          t = (20 + Math.random() * 50) * r,
          o = Math.random() * Math.PI * 2;
        this.ctx.fx.particles.spawn({
          texture: n.glow,
          x: i.x - a.y * e - a.x * 8 * r,
          y: i.y + a.x * e - a.y * 8 * r,
          vx: Math.cos(o) * t - a.x * 30 * r,
          vy: Math.sin(o) * t - 18 * r,
          gravity: 26 * r,
          drag: 1.6,
          life: .45 + Math.random() * .4,
          scaleFrom: (.07 + Math.random() * .06) * r,
          scaleTo: .01 * r,
          alphaFrom: .95,
          alphaTo: 0,
          ...Math.random() < .35 ? {
            tint: F.hot,
            blend: `add`
          } : {
            tint: Math.random() < .5 ? F.lime : F.glow
          },
          depthScale: r
        })
      }
      if (t)
        for (this.acc.streaks += e * R.streaks; this.acc.streaks >= 1;) {
          --this.acc.streaks;
          let e = (Math.random() - .5) * 34 * r,
            t = (200 + Math.random() * 160) * r;
          this.ctx.fx.particles.spawn({
            texture: n.streak,
            x: i.x - a.y * e - a.x * 12 * r,
            y: i.y + a.x * e - a.y * 12 * r,
            vx: -a.x * t,
            vy: -a.y * t,
            drag: 4,
            life: .18 + Math.random() * .1,
            scaleFrom: .38 * r,
            scaleTo: .12 * r,
            alphaFrom: .55,
            alphaTo: 0,
            tint: F.lime,
            faceVelocity: !0,
            stretch: 2.6,
            depthScale: r
          })
        }
      for (this.acc.ghost += e; this.acc.ghost >= I.ghostEvery;) this.acc.ghost -= I.ghostEvery, this.spawnGhost()
    }
    spawnGhost() {
      let e = this.caster.spriteScreenCenter,
        t = new c(this.caster.currentTexture);
      t.anchor.set(.5), t.position.set(e.x, e.y);
      let n = this.caster.renderScale;
      t.scale.set(n.x, n.y), t.tint = F.ghost, t.alpha = .42, t.blendMode = `add`, this.ctx.fx.behind.addChild(t);
      let r = this.groundScale(),
        i = this.ctx.fx.camX;
      this.ctx.fx.add({
        update: e => (t.x -= (this.ctx.fx.camX - i) * r, i = this.ctx.fx.camX, t.alpha -= e * 2.6, t.alpha <= 0),
        destroy: () => t.destroy()
      })
    }
    emitImpact() {
      let e = this.burstAt;
      if (!e) return;
      let t = d(),
        n = e.s,
        r = Math.atan2(e.ay, e.ax);
      this.ctx.fx.particles.burst(18, i => {
        let a = r + (Math.random() - .5) * (i % 3 == 0 ? 3.6 : 1.9),
          o = (220 + Math.random() * 260) * n;
        return {
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .75 - 30 * n,
          gravity: 220 * n,
          drag: 3.2,
          life: .26 + Math.random() * .18,
          scaleFrom: (.2 + Math.random() * .12) * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 == 0 ? F.hot : F.lime,
          faceVelocity: !0,
          stretch: 2.2,
          blend: i % 3 == 0 ? `add` : `normal`,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(11, i => {
        let a = r + (i / 10 - .5) * 2.2 + (Math.random() - .5) * .2,
          o = (260 + Math.random() * 120) * n;
        return {
          texture: t.streak,
          x: e.x - e.ax * 8 * n,
          y: e.y - e.ay * 8 * n,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .7,
          drag: 5.5,
          life: .28 + Math.random() * .08,
          scaleFrom: .5 * n,
          scaleTo: .18 * n,
          alphaFrom: .55,
          alphaTo: 0,
          tint: F.glow,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(9, i => {
        let a = r + (i / 8 - .5) * 2 + (Math.random() - .5) * .3,
          o = (90 + Math.random() * 80) * n;
        return {
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .6 - 10 * n,
          drag: 2.6,
          life: .45 + Math.random() * .25,
          scaleFrom: .16 * n,
          scaleTo: .5 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: F.deep,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(18, () => {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 120) * n;
        return {
          texture: t.glow,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i + e.ax * 60 * n,
          vy: Math.sin(r) * i * .7 - 40 * n,
          gravity: 40 * n,
          drag: 2,
          life: .6 + Math.random() * .4,
          scaleFrom: (.08 + Math.random() * .07) * n,
          scaleTo: .01 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? F.lime : F.hot,
          blend: `add`,
          depthScale: n
        }
      })
    }
    emitLanding() {
      if (!this.caster.isAlive) return;
      let e = d(),
        t = this.groundScale(),
        n = this.caster.feetScreenPoint;
      this.ctx.fx.smoke.burst(6, r => {
        let i = r / 6 * Math.PI * 2;
        return {
          texture: e.puff,
          x: n.x,
          y: n.y - 2 * t,
          vx: Math.cos(i) * 60 * t - this.regla.heading.x * 40 * t,
          vy: Math.sin(i) * 16 * t - 8 * t,
          drag: 3,
          life: .4 + Math.random() * .2,
          scaleFrom: .12 * t,
          scaleTo: .34 * t,
          alphaFrom: .4,
          alphaTo: 0,
          tint: F.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: t
        }
      }), this.ctx.fx.particles.burst(14, r => {
        let i = r / 14 * Math.PI * 2,
          a = (90 + Math.random() * 40) * t;
        return {
          texture: e.glow,
          x: n.x,
          y: n.y - 4 * t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .35 - 20 * t,
          drag: 3,
          life: .35 + Math.random() * .2,
          scaleFrom: .09 * t,
          scaleTo: .01 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: F.lime,
          blend: `add`,
          depthScale: t
        }
      })
    }
  },
  B = {
    ...t,
    cast: (e, t, n, r) => h(e, t, n, r),
    bot: {
      wants: (t, {
        d: r,
        player: i
      }) => r <= l(t) + n.bodyRadius * 1.5 + e(i)
    },
    cast: k(z),
    indicator: {
      draw(e, {
        ctx: t,
        caster: r,
        move: i,
        toCursor: a
      }) {
        let o = O(t, r, i, a);
        e.arrow(r.pos, a, o.largo + o.radio, m(o.radio)), E(e.graphics, o.vuelta, e.cam, e.pega ? p.hitEdge : p.rangeEdge, .7);
        let s = o.vuelta[o.vuelta.length - 1];
        s && e.target(s, a, n.bodyRadius, {
          gap: 0,
          fill: .14
        })
      },
      wouldHit: e => O(e.ctx, e.caster, e.move, e.toCursor).pega
    }
  };
export {
  B as
  default
};
