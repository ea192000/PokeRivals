import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Zr as n,
  ja as r,
  zi as a
} from "/js/rules/regions.js";
import {
  zoneScale,
  chargeReach
} from "/js/effects/range.js";
import {
  a as o,
  c as s,
  l as c,
  o as l
} from "/js/game/curves.js";
import {
  _ as u,
  a as d,
  d as f,
  g as p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  Mt as g
} from "/js/rules/rules.js";
import {
  t as _
} from "/js/effects/easing.js";
import {
  a as v,
  d as y,
  i as b,
  n as x,
  r as S
} from "/js/effects/charge-shared.js";
import {
  i as C,
  t as w,
  warm,
  warmUniforms
} from "/js/effects/hyper-beam-shader.js";
var T = {
  ancho: 2.15,
  nariz: .85,
  cola: .45
};

function E(e) {
  return 1.05 + .15 * _(e)
}

function D(e, t) {
  return 1.05 + (Math.max(1.05, e) - 1.05) * _(t)
}

function O(e) {
  return E(e) + .12 + .3 * _(e)
}
var k = .35;

function A(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = e.axisX / t,
    r = e.axisY / t,
    i = -r,
    a = n,
    o = Math.max(k, Math.min(1, Number.isFinite(e.foreshorten) ? e.foreshorten : 1)),
    s = -(D(e.tail, e.stretch) + T.cola),
    c = E(e.stretch) + T.nariz,
    l = T.ancho,
    u = (t, s) => [e.cx + n * t * e.radius * o + i * s * e.radius, e.cy + r * t * e.radius * o + a * s * e.radius];
  return {
    positions: new Float32Array([...u(s, -l), ...u(c, -l), ...u(c, l), ...u(s, l)]),
    uvs: new Float32Array([s, -l, c, -l, c, l, s, l])
  }
}

function j(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = Math.max(k, Math.min(1, Number.isFinite(e.foreshorten) ? e.foreshorten : 1)),
    r = O(e.stretch) * e.radius * n;
  return {
    x: e.cx + e.axisX / t * r,
    y: e.cy + e.axisY / t * r
  }
}
var M = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uTail;
uniform float uStretch;
uniform float uSeed;
uniform float uShock;
uniform float uBoost;
uniform float uAlpha;
uniform float uFront;  // 1: the light of the nose; 0: only an aura around the body, its outline waves like a flame
uniform vec4 uColor;

${warm}

${h}

${d}

// medio ancho del cometa en s (radios): círculo en la nariz, cola que se afina hacia atrás
float profile(float s, float nose, float lt, float st) {
  if (s >= 0.0) return sqrt(max(0.0, 1.0 - (s / nose) * (s / nose)));
  float x = clamp(-s / lt, 0.0, 1.0);
  return pow(max(0.0, 1.0 - pow(x, mix(2.0, 1.2, st))), mix(0.5, 0.95, st));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  if (uFront < 0.5) {
    vec2 wave = vec2(fbm(vec2(s, r) * 2.4 + vec2(t * 3.0, uSeed)), fbm(vec2(r, s) * 2.4 + vec2(uSeed + 5.0, t * 3.0))) - 0.5;
    s += wave.x * 0.8;
    r += wave.y * 0.8;
  }
  float st = clamp(uStretch, 0.0, 1.0);
  float nose = 1.05 + 0.15 * st;
  float lt = mix(1.05, max(1.05, uTail), st);
  float tailF = clamp(-s / lt, 0.0, 1.0);

  // turbulencia que corre hacia atrás (dominio deformado): la silueta nunca es lisa
  vec2 q = vec2(s * 1.5 + t * mix(2.5, 11.0, st), r * 1.7 + uSeed);
  vec2 warp = vec2(noise(q * 0.7 + 3.1), noise(q * 0.7 + 7.7)) - 0.5;
  float n = fbm(q + warp * 1.8);

  float prof = profile(s, nose, lt, st);
  float rho = prof * (1.0 + (n - 0.5) * mix(0.22, 0.95, tailF)) + (n - 0.5) * 0.08;
  float edge = rho - abs(r);
  // borde blando medido en distancia (no en cociente: donde el perfil se hace cero explota)
  float body = smoothstep(-0.14, 0.24, edge);
  // la cola se deshace en jirones
  body *= smoothstep(0.0, 0.5, n + 0.9 - tailF * 1.1);

  float y = clamp(r / max(rho, 0.05), -1.0, 1.0);
  float fres = y * y;
  // vetas que corren hacia atrás, a lo largo
  float streak = smoothstep(0.58, 0.9, noise(vec2(s * 0.8 + t * mix(4.0, 18.0, st), r * 5.5 + uSeed * 2.0)));
  float noseF = smoothstep(-0.2, nose, s) * uFront;
  float core = exp(-((s - 0.45) * (s - 0.45) * 1.3 + r * r * 2.2)) * (0.85 + 0.15 * sin(t * 30.0)) * uFront;

  float heat = 0.45 + 0.42 * noseF + 0.35 * core + 0.18 * streak - 0.5 * tailF + (n - 0.5) * mix(1.0, 0.35, uFront) + 0.25 * uBoost;
  if (uFront < 0.5) heat = min(heat - 0.16, 0.5);
  vec3 col = mix(AMBER, GOLD, smoothstep(0.05, 0.4, heat));
  col = mix(col, HOT, smoothstep(0.4, 0.72, heat));
  col = mix(col, CORE, smoothstep(0.72, 1.0, heat));

  // traslúcido al medio, más denso hacia el borde y en la nariz; las vetas tapan un poco más
  float a = body * (mix(0.45, 0.32, uFront) + mix(0.1, 0.45, uFront) * fres + 0.25 * streak + 0.45 * noseF * (0.5 + 0.5 * fres) + 0.55 * core) * (1.0 - 0.3 * tailF);
  a = clamp(a * (1.0 + 0.4 * uBoost), 0.0, 1.0);

  // halo cálido afuera del caparazón (pura luz), también medido en distancia, a cero antes del borde
  float halo = (1.0 - body) * exp(-max(-edge, 0.0) * 4.5) * (1.0 - smoothstep(0.2, 0.55, -edge)) * smoothstep(0.0, 0.3, prof) * (1.0 - tailF);
  halo *= 0.3 + 0.2 * uBoost;

  // onda de choque: paraboloide delante de la nariz que se abre hacia atrás, vibrando
  float apex = nose + 0.12 + 0.3 * st;
  float sb = apex - 0.38 * r * r + 0.04 * sin(t * 47.0 + r * 3.0);
  float dn = s - sb + (fbm(vec2(r * 2.6 + t * 9.0, uSeed + 4.0 + t * 3.0)) - 0.5) * 0.22;
  float thick = 0.16 + 0.12 * abs(r);
  float side = 1.0 - smoothstep(1.25, 2.0, abs(r));
  float shell = exp(-dn * dn / (thick * thick)) * side * smoothstep(-0.6, 0.2, s);
  // se rompe en tramos: la onda es aire, no un cascarón
  shell *= smoothstep(0.25, 0.8, fbm(vec2(r * 2.6 - t * 6.0, s * 1.6 + uSeed)) + 0.15);
  // adentro (entre la onda y la nariz) el aire empujado se aclara apenas
  float fill = smoothstep(0.1, -0.5, dn) * (1.0 - body) * smoothstep(-0.2, 0.5, s) * side * (0.55 + 0.45 * n);
  shell *= uShock;
  fill *= uShock;

  vec3 rgb = col * a;
  rgb += mix(AMBER, GOLD, 0.6) * halo * (1.0 - a);
  rgb += mix(HOT, CORE, 0.5) * shell * 0.5 + HOT * fill * 0.35;
  float alpha = a * 0.85 + shell * 0.22 + fill * 0.18;
  finalColor = vec4(min(rgb, vec3(1.2)), clamp(alpha, 0.0, 1.0)) * uAlpha * uColor;
}
`,
  N = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50, colors) {
      let r = A({
        cx: 0,
        cy: 0,
        axisX: 1,
        axisY: 0,
        radius: 1,
        foreshorten: 1,
        tail: 1,
        stretch: 0
      });
      this.geometry = new u({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: M,
          name: `double-edge-comet`
        },
        resources: {
          cometUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uTail: {
              value: 1,
              type: `f32`
            },
            uStretch: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uShock: {
              value: 0,
              type: `f32`
            },
            uBoost: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uFront: {
              value: colors?.front ?? 1,
              type: `f32`
            },
            ...warmUniforms(colors)
          }
        }
      }), this.uniforms = this.shader.resources.cometUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = A(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.uniforms;
      r.uTime = e.time, r.uTail = e.tail, r.uStretch = e.stretch, r.uShock = e.shock, r.uBoost = e.boost, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  P = {
    core: 16777215,
    hot: 16775132,
    gold: 16766067,
    amber: 16752189,
    dust: 14271392,
    dustDark: 12098680,
    flash: 16774358,
    recoil: 16757370,
    blend: `add`
  },
  F = {
    radiusOfFrame: .4,
    tailMin: 1.6,
    tailMax: 4.2,
    tailGrowth: 70,
    stretchIn: .1,
    burstRadius: 62,
    burstTime: .62,
    puffRadius: 30,
    puffTime: .42,
    cool: .55,
    gone: 1.1,
    haze: .4
  },
  I = {
    gather: 80,
    dustSwirl: 34,
    streaks: 70,
    floor: 30,
    dust: 34,
    rings: 10,
    sparks: 40
  },
  L = class extends x {
    alcance;
    // colors ({ hot, gold, amber, flash, blend }, a getter of the subclass): its own tones instead of the usual gold.
    // front: 0, without the light of the nose
    comet = new N(void 0, this.colors);
    floor = new C(void 0, this.colors);
    orb = new w(void 0, this.colors);
    palette = {
      ...P,
      ...this.colors
    };
    acc = {
      gather: 0,
      dustSwirl: 0,
      streaks: 0,
      floor: 0,
      dust: 0,
      rings: 0,
      sparks: 0
    };
    time = 0;
    cometTime = 0;
    traveled = 0;
    stretch = 0;
    rushStart = -1;
    rushEnd = -1;
    fadeFrom = -1;
    burstAt = {
      x: 0,
      z: 0
    };
    burstAltura = 0;
    burstStart = -1;
    burstBig = !1;
    hit = null;
    constructor(e, t) {
      super(e, t), this.alcance = t.alcance, this.laneHalf = chargeReach(this.caster, n.choque, .5), this.zone = zoneScale(this.caster), e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.comet.mesh, this.orb.mesh)
    }
    get phase() {
      return this.regla.nombreDeFase
    }
    update(e) {
      this.time += e, this.inHitStop() || (this.cometTime += e);
      let t = this.regla.fase;
      t === `carrera` && (this.traveled = a(this.origin, this.pos)), (t === `carrera` || t === `impacto`) && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `charge`:
          this.updateCharge(e);
          break;
        case `rush`:
          this.updateRush(e);
          break;
        case `impact`:
          this.inHitStop() ? this.drawComet(1.08, 1, 1, 1) : this.drawCometFade();
          break;
        case `recover`:
        case `linger`:
          this.drawCometFade()
      }
      return this.drawFloor(), this.drawBurst(), t === `fin` && this.soltarOyente(), t === `fin` && this.time - this.rushEnd >= F.gone && this.burstDone()
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.comet.destroy(), this.floor.destroy(), this.orb.destroy()
    }
    alFase(e, t, n) {
      switch (e) {
        case `ahogo`:
          this.comet.hide(), this.floor.hide(), this.ctx.fx.heat.set(this, null), this.caster.isRetired || this.caster.setSquash(1, 1), this.ahogado = !0;
          break;
        case `carrera`:
          this.traveled = 0, this.rushStart = this.time, this.caster.setSquash(1, 1), this.ctx.fx.flash(this.palette.flash, .1, .1), this.ctx.fx.shake(4, .12), this.emitRing(1.5, .35, .5), this.emitFloorPuff(14, 150);
          break;
        case `golpe`:
          if (!t) break;
          this.hit = t, this.traveled = a(this.origin, this.pos), this.endRush(), this.burstAt = {
            x: (this.pos.x + t.x) / 2,
            z: (this.pos.z + t.z) / 2
          }, this.burstAltura = S(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.burstBig = !0, this.ctx.fx.shake(12, .4), this.ctx.fx.flash(this.palette.flash, .32, .18), this.explode(!0, t);
          break;
        case `retroceso`:
          this.recoilFx(n);
          break;
        case `fallo`:
          this.traveled = a(this.origin, this.pos), this.endRush(), this.burstAt = this.pos, this.burstAltura = S(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.burstBig = !1, this.explode(!1, null), this.caster.setSquash(.9, 1.08);
          break;
        case `fin`:
          this.caster.isRetired || this.caster.setSquash(1, 1)
      }
    }
    updateCharge(e) {
      let t = c(this.t, 0, g.carga),
        n = o(t, 1.5);
      this.stretch = .25 * l(t);
      let r = 1 + .06 * Math.sin(this.time * s(12, 34, t));
      this.drawComet((.6 + .45 * n) * r, 0, Math.min(1, t * 2.2), .15 * t), this.publishHaze(F.haze * t * .6), this.emitGather(e, t), this.emitDustSwirl(e, t), this.caster.setSquash(1 - .08 * l(t), 1 + .05 * l(t))
    }
    updateRush(e) {
      let t = l(c(this.time - this.rushStart, 0, F.stretchIn));
      this.stretch = s(.25, 1, t), this.drawComet(1, t, 1, 0), this.publishHaze(F.haze), this.emitRush(e), this.ctx.fx.shake(1.8, .1)
    }
    inHitStop() {
      return this.regla.fase === `impacto` && this.t < g.parada
    }
    endRush() {
      this.rushEnd = this.time, this.fadeFrom = this.time, this.ctx.fx.heat.set(this, null)
    }
    recoilFx(e) {
      this.caster.reproject(), this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `${e}`, this.palette.recoil, this.caster.depthScale * .9);
      let t = m(),
        n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale,
        i = this.screenAxis();
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: n.x,
        y: n.y,
        life: .2,
        scaleFrom: .35 * r,
        scaleTo: .75 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: this.palette.amber,
        blend: this.palette.blend,
        depthScale: r
      }), this.ctx.fx.particles.burst(12, () => {
        let e = Math.atan2(-i.y, -i.x) + (Math.random() - .5) * 2.2,
          a = (140 + Math.random() * 160) * r;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .7 - 30 * r,
          drag: 4,
          life: .22 + Math.random() * .12,
          scaleFrom: .38 * r,
          scaleTo: .1 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? this.palette.gold : this.palette.amber,
          blend: this.palette.blend,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        }
      }), this.ctx.fx.shake(4, .12)
    }
    groundScale() {
      return r(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    screenAxis() {
      return y(this.pos, this.dir, this.ctx.fx.camX)
    }
    tail() {
      return s(F.tailMin, F.tailMax, Math.min(1, this.traveled / F.tailGrowth))
    }
    cometFrame(e) {
      if (!this.caster.isAlive) return null;
      let t = this.caster.spriteScreenCenter,
        n = this.screenAxis(),
        r = b(this.caster, F.radiusOfFrame) * e;
      return {
        ...v(t, n, r, this.stretch),
        axisX: n.x,
        axisY: n.y,
        radius: r,
        foreshorten: n.foreshorten,
        tail: this.tail(),
        stretch: this.stretch
      }
    }
    drawComet(e, t, n, r) {
      let i = this.cometFrame(e);
      i ? this.comet.draw({
        ...i,
        time: this.cometTime,
        shock: t,
        boost: r,
        alpha: n
      }) : this.comet.hide()
    }
    drawCometFade() {
      if (this.fadeFrom < 0) return;
      let e = c(this.time, this.fadeFrom + (this.hit ? g.parada : 0), this.fadeFrom + .28);
      e >= 1 ? this.comet.hide() : (this.stretch = Math.min(this.stretch, 1 - e), this.drawComet(1 + .4 * e, 1 - e, (1 - e) * (1 - e), .6 * (1 - e)))
    }
    drawFloor() {
      let e = this.phase === `charge`,
        t = e ? c(this.t, 0, g.carga) : 1,
        n = this.rushEnd < 0 ? 0 : this.time - this.rushEnd,
        r = this.rushEnd < 0 ? +!e : 1 - c(n, 0, F.cool),
        i = this.rushEnd < 0 ? 0 : c(n, F.cool * .6, F.gone);
      this.floor.draw({
        boca: this.origin,
        dir: this.dir,
        radio: this.laneHalf,
        largo: e ? this.alcance : this.traveled,
        reach: e ? 0 : this.traveled,
        camX: this.ctx.fx.camX,
        time: this.time,
        warn: e ? .85 * l(t) : 0,
        light: this.phase === `rush` ? .35 : 0,
        heat: r * .85,
        fade: i
      })
    }
    burstDone() {
      return this.burstStart < 0 || this.time - this.burstStart >= (this.burstBig ? F.burstTime : F.puffTime)
    }
    drawBurst() {
      if (this.burstStart < 0 || this.burstDone()) {
        this.orb.hide();
        return
      }
      let e = this.burstBig ? F.burstTime : F.puffTime,
        t = (this.time - this.burstStart) / e,
        n = r(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        i = (this.burstBig ? F.burstRadius : F.puffRadius) * this.zone * n.scale,
        a = this.burstBig ? g.parada / e : 0,
        o = l(c(t, a, 1));
      this.orb.draw({
        x: n.sx,
        y: n.sy - this.burstAltura * n.scale,
        radius: i * s(.45, 1.25, o),
        squash: .9,
        time: this.time,
        spin: 2.5,
        flow: -4,
        erode: c(t, a + .15, 1) ** 1.3,
        bright: 1 - .3 * o,
        ring: s(.2, .95, o),
        rays: this.burstBig ? .9 : .4
      })
    }
    publishHaze(e) {
      let t = this.cometFrame(1);
      if (!t || e <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let n = j(t),
        r = this.comet.mesh,
        i = t.radius * this.tail() * Math.max(.35, t.foreshorten) * .7,
        a = r.toGlobal({
          x: n.x,
          y: n.y
        }),
        o = r.toGlobal({
          x: t.cx - t.axisX * i,
          y: t.cy - t.axisY * i
        }),
        s = r.toGlobal({
          x: t.cx,
          y: t.cy
        }),
        c = r.toGlobal({
          x: t.cx + 100,
          y: t.cy
        }),
        l = Math.hypot(c.x - s.x, c.y - s.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: t.radius * 1.1 * l,
        rb: t.radius * .6 * l,
        strength: e
      })
    }
    emitGather(e, t) {
      if (!this.caster.isAlive) return;
      let n = m(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter;
      for (this.acc.gather += e * I.gather * (.5 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (40 + Math.random() * 26) * r,
          a = .18,
          o = t / a;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * o,
          vy: -Math.sin(e) * o * .8,
          life: a,
          scaleFrom: .36 * r,
          scaleTo: .1 * r,
          alphaFrom: .2,
          alphaTo: .95,
          tint: Math.random() < .6 ? this.palette.hot : this.palette.gold,
          blend: this.palette.blend,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        })
      }
    }
    emitDustSwirl(e, t) {
      let n = m(),
        r = this.groundScale(),
        i = this.caster.feetScreenPoint;
      for (this.acc.dustSwirl += e * I.dustSwirl * (.3 + .7 * t); this.acc.dustSwirl >= 1;) {
        --this.acc.dustSwirl;
        let e = Math.random() * Math.PI * 2,
          t = (22 + Math.random() * 14) * r,
          a = 80 * r;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .4,
          vx: -Math.sin(e) * a - Math.cos(e) * 26 * r,
          vy: Math.cos(e) * a * .4 - 22 * r,
          drag: 2.5,
          life: .45 + Math.random() * .2,
          scaleFrom: .1 * r,
          scaleTo: .32 * r,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .5 ? this.palette.dust : this.palette.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: 3,
          depthScale: r
        })
      }
    }
    emitRush(e) {
      if (!this.caster.isAlive) return;
      let t = {
        s: this.groundScale(),
        c: this.caster.spriteScreenCenter,
        feet: this.caster.feetScreenPoint,
        axis: this.screenAxis(),
        R: b(this.caster, F.radiusOfFrame)
      };
      for (this.emitRushStreaks(e, t), this.emitRushDust(e, t), this.acc.rings += e * I.rings; this.acc.rings >= 1;) --this.acc.rings, this.emitRing(1.1, .24, .3);
      this.emitRushSparks(e, t)
    }
    emitRushStreaks(e, t) {
      let n = m(),
        {
          s: r,
          c: i,
          feet: a,
          axis: o,
          R: s
        } = t;
      for (this.acc.streaks += e * I.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 3 * s,
          t = (300 + Math.random() * 260) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x - o.y * e + o.x * s * .6,
          y: i.y + o.x * e + o.y * s * .6 - s * .2,
          vx: -o.x * t,
          vy: -o.y * t,
          drag: 3.5,
          life: .16 + Math.random() * .12,
          scaleFrom: .5 * r,
          scaleTo: .14 * r,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .7 ? this.palette.core : this.palette.hot,
          faceVelocity: !0,
          stretch: 3.6,
          depthScale: r
        })
      }
      for (this.acc.floor += e * I.floor; this.acc.floor >= 1;) {
        --this.acc.floor;
        let e = (Math.random() - .5) * 34 * this.zone * r,
          t = (220 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: a.x - o.y * e,
          y: a.y + o.x * e * .4 - 2 * r,
          vx: -o.x * t,
          vy: -o.y * t * .5,
          drag: 5,
          life: .22 + Math.random() * .1,
          scaleFrom: .42 * r,
          scaleTo: .1 * r,
          alphaFrom: .35,
          alphaTo: 0,
          tint: this.palette.hot,
          faceVelocity: !0,
          stretch: 3.5,
          depthScale: r
        })
      }
    }
    emitRushDust(e, t) {
      let n = m(),
        {
          s: r,
          feet: i,
          axis: a
        } = t;
      for (this.acc.dust += e * I.dust; this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x - a.x * 12 * r + (Math.random() - .5) * 14 * r,
          y: i.y - 2 * r,
          vx: (-a.x * 40 - a.y * e * 70) * r,
          vy: (-(18 + Math.random() * 24) + a.x * e * 20) * r,
          drag: 2,
          life: .6 + Math.random() * .35,
          scaleFrom: .16 * r,
          scaleTo: .55 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? this.palette.dust : this.palette.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        })
      }
    }
    emitRushSparks(e, t) {
      let n = m(),
        {
          s: r,
          c: i,
          axis: a,
          R: o
        } = t;
      for (this.acc.sparks += e * I.sparks; this.acc.sparks >= 1;) {
        --this.acc.sparks;
        let e = Math.random() * Math.PI * 2;
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: i.x + Math.cos(e) * o * .8,
          y: i.y + Math.sin(e) * o * .7 - o * .2,
          vx: -a.x * (80 + Math.random() * 120) * r,
          vy: -a.y * 80 * r - (20 + Math.random() * 40) * r,
          drag: 1.5,
          life: .3 + Math.random() * .25,
          scaleFrom: .045 * r,
          scaleTo: .012 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? this.palette.gold : this.palette.hot,
          blend: this.palette.blend,
          depthScale: r
        })
      }
    }
    emitRing(e, t, n) {
      let r = this.cometFrame(1);
      if (!r) return;
      let i = m(),
        a = this.groundScale(),
        o = j(r),
        c = r.radius / 40,
        l = .28 + .6 * (1 - Math.min(1, r.foreshorten)),
        u = 70 * a;
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: s(r.cx, o.x, .6),
        y: s(r.cy, o.y, .6),
        vx: -r.axisX * u,
        vy: -r.axisY * u,
        drag: 3,
        life: t,
        scaleFrom: .5 * c * e,
        scaleTo: 1.1 * c * e,
        alphaFrom: n,
        alphaTo: 0,
        tint: this.palette.hot,
        faceVelocity: !0,
        stretch: l,
        depthScale: a
      })
    }
    emitFloorPuff(e, t) {
      let n = m(),
        r = this.groundScale(),
        i = this.caster.feetScreenPoint,
        a = this.screenAxis();
      this.ctx.fx.smoke.burst(e, o => {
        let s = o / e * Math.PI * 2,
          c = t * (.6 + Math.random() * .6) * r;
        return {
          texture: n.puff,
          x: i.x,
          y: i.y,
          vx: Math.cos(s) * c - a.x * 70 * r,
          vy: Math.sin(s) * c * .35 - 10 * r,
          drag: 3,
          life: .55 + Math.random() * .3,
          scaleFrom: .16 * r,
          scaleTo: .5 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: this.palette.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      })
    }
    explode(e, t) {
      let n = r(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        i = n.scale,
        a = n.sx,
        o = n.sy - this.burstAltura * i,
        s = this.screenAxis(),
        c = {
          g: n,
          s: i,
          x: a,
          y: o,
          axis: s,
          n: e ? 1 : .35,
          fwd: Math.atan2(s.y, s.x),
          feetAt: t ? t.feetScreenPoint : {
            x: n.sx,
            y: n.sy
          }
        };
      this.explodeSparks(c), this.explodeRings(c, e), this.explodeDust(c)
    }
    explodeSparks(e) {
      let t = m(),
        {
          s: n,
          x: r,
          y: i,
          n: a,
          fwd: o
        } = e;
      this.ctx.fx.particles.burst(Math.round(34 * a), () => {
        let e = Math.random() < .7 ? o + (Math.random() - .5) * 2.4 : Math.random() * Math.PI * 2,
          a = (260 + Math.random() * 360) * n;
        return {
          texture: t.streak,
          x: r,
          y: i,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .75 - 40 * n,
          drag: 3.8,
          gravity: -20 * n,
          life: .26 + Math.random() * .22,
          scaleFrom: .6 * n,
          scaleTo: .12 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .55 ? this.palette.core : this.palette.gold,
          blend: this.palette.blend,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(Math.round(26 * a), () => {
        let e = Math.random() * Math.PI * 2,
          a = (70 + Math.random() * 170) * n;
        return {
          texture: t.disc,
          x: r,
          y: i,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a - 90 * n,
          gravity: 260 * n,
          drag: .8,
          life: .5 + Math.random() * .35,
          scaleFrom: .05 * n,
          scaleTo: .015 * n,
          alphaFrom: 1,
          alphaTo: .1,
          tint: Math.random() < .5 ? this.palette.gold : this.palette.amber,
          blend: this.palette.blend,
          depthScale: n
        }
      })
    }
    explodeRings(e, t) {
      let n = m(),
        {
          s: r,
          x: i,
          y: a,
          axis: o,
          feetAt: s
        } = e;
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: s.x,
        y: s.y,
        life: .5,
        scaleFrom: .8 * this.zone * r,
        scaleTo: (t ? 4.2 : 2) * this.zone * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: this.palette.hot,
        stretch: 2.6,
        depthScale: r
      }), t && this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: i,
        y: a,
        vx: o.x * 120 * r,
        vy: o.y * 120 * r,
        drag: 3,
        life: .4,
        scaleFrom: 1 * this.zone * r,
        scaleTo: 3.6 * this.zone * r,
        alphaFrom: .85,
        alphaTo: 0,
        tint: this.palette.core,
        faceVelocity: !0,
        stretch: .3 + .6 * (1 - Math.min(1, o.foreshorten)),
        depthScale: r
      })
    }
    explodeDust(e) {
      let t = m(),
        {
          s: n,
          x: r,
          y: i,
          axis: a,
          n: o,
          feetAt: s
        } = e;
      this.ctx.fx.smoke.burst(Math.round(20 * o), e => {
        let r = e / 20 * Math.PI * 2 + Math.random() * .3,
          i = (150 + Math.random() * 140) * n;
        return {
          texture: t.puff,
          x: s.x + Math.cos(r) * 8 * n,
          y: s.y + Math.sin(r) * 3 * n,
          vx: Math.cos(r) * i + a.x * 70 * n,
          vy: Math.sin(r) * i * .35 - 14 * n,
          drag: 3,
          life: .65 + Math.random() * .4,
          scaleFrom: .2 * n,
          scaleTo: .7 * n,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? this.palette.dust : this.palette.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(Math.round(8 * o), () => {
        let e = Math.random() * Math.PI * 2,
          a = (30 + Math.random() * 70) * n;
        return {
          texture: t.puff,
          x: r,
          y: i,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .6 - 30 * n,
          drag: 2,
          life: .8 + Math.random() * .4,
          scaleFrom: .3 * n,
          scaleTo: 1 * n,
          alphaFrom: .35,
          alphaTo: 0,
          tint: 15985366,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: n
        }
      })
    }
  };
// Double-Edge's comet around a Pokémon for other charges (Covet), tinted: drawn from the body along dir
class AuraEmbestida {
  constructor(host, tinte) {
    this.comet = new N, this.comet.mesh.tint = tinte, host.addChild(this.comet.mesh)
  }
  draw(ctx, caster, dir, o) {
    if (!caster.isAlive || !(o.alpha > 0)) return this.comet.hide();
    // o.centro: the point it is drawn around, if not the middle of the frame
    let t = o.centro ?? caster.spriteScreenCenter,
      // o.eje: a screen axis instead of dir (Heavy Slam's glow points down while falling)
      n = o.eje ?? y(caster.pos, dir, ctx.fx.camX),
      r = b(caster, F.radiusOfFrame) * o.escala;
    this.comet.draw({
      ...v(t, n, r, o.stretch),
      axisX: n.x,
      axisY: n.y,
      radius: r,
      foreshorten: n.foreshorten,
      tail: o.tail,
      stretch: o.stretch,
      time: o.time,
      shock: o.shock,
      boost: o.boost,
      alpha: o.alpha
    })
  }
  hide() {
    this.comet.hide()
  }
  destroy() {
    this.comet.destroy()
  }
}
export {
  L as t, AuraEmbestida
};
