import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ci as n,
  ja as r
} from "/js/rules/regions.js";
import {
  c as i,
  gt as a,
  t as o
} from "/js/game/curves.js";
import {
  l as s,
  s as c
} from "/js/engine/filter.js";
import {
  _ as l,
  a as u,
  d,
  f,
  g as p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  i as g
} from "/js/game/indicator-shapes.js";
import {
  n as _
} from "/js/game/visual-random.js";
import {
  r as v
} from "/js/game/shader-mesh.js";
import {
  n as y,
  t as ee
} from "/js/effects/ice-beam-shader.js";
import {
  i as te,
  n as ne,
  o as b,
  s as x,
  t as S
} from "/js/effects/beam-shared.js";
import {
  t as C
} from "/js/rules/beam-rule.js";
import {
  n as w,
  t as T
} from "/js/effects/grass-palette.js";
import {
  f as E,
  g as D,
  h as O
} from "/js/effects/beam-profiles.js";
import {
  t as k
} from "/js/effects/visual-clock.js";
import {
  o as re,
  s as A,
  t as j
} from "/js/effects/hyper-beam-shader.js";
var M = {
  solDesde: 4,
  solHasta: 17,
  solRayo: 16,
  columnaArriba: 46,
  columnaAbajo: 22,
  columnaPiso: 6,
  tibieza: .16,
  enfria: .6
};

function N(e) {
  let t = o(e);
  return M.solDesde + (M.solHasta - M.solDesde) * Math.sqrt(t)
}

function P(e, t) {
  return e >= 0 ? e < O.carga ? M.tibieza * D(e) : e < t ? M.tibieza : M.tibieza * (1 - o((e - t) / M.enfria)) : 0
}

function F(e) {
  if (!(e >= 0)) return 0;
  if (e < O.carga) return Math.min(1, D(e) * 1.25);
  let t = e - O.carga;
  return Math.max(0, 1 - t / .25)
}

function I(e, t, n, r, i, a = 0) {
  let o = e - a;
  return {
    positions: new Float32Array([o - r, t, o + r, t, e + i, n, e - i, n]),
    uvs: new Float32Array([-1, 0, 1, 0, 1, 1, -1, 1])
  }
}
var L = 2.6,
  R = 3.6 / (1 + ee),
  z = `
const vec3 SUN_CORE = vec3(1.00, 1.00, 0.97);
const vec3 SUN_HOT = vec3(1.00, 0.97, 0.80);
const vec3 SUN_GOLD = vec3(1.00, 0.87, 0.46);
${T}
`,
  B = `
${u}
// motas de luz: una por celda, en un punto al azar de la celda, que titilan
float motes(vec2 p, float t, float density) {
  vec2 c = floor(p);
  vec2 f = fract(p);
  vec2 h = hash2(c);
  float on = step(1.0 - density, hash(c + 17.3));
  float tw = 0.5 + 0.5 * sin(t * (6.0 + h.x * 9.0) + h.y * 30.0);
  float d = length(f - (0.2 + 0.6 * h));
  return on * tw * exp(-d * d / 0.012);
}
`,
  V = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uR;
uniform float uK;
uniform float uAncho;
uniform float uFade;
uniform float uSeed;
uniform float uBoost;
uniform vec4 uColor;

${z}
${h}
${B}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y * uK;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float w = max(uAncho, 0.05);
  float fade = clamp(uFade, 0.0, 1.0);

  vec2 q = vec2(a * 0.18 - t * 5.0, v * 0.55 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.32 - t * 13.0, v * 0.95 / w + uSeed) + warp * 2.0);

  float overHead = max(0.0, a - head);
  float overTail = max(0.0, tail - a);
  float rr = length(vec2(r, overTail * 1.3 + overHead * 0.7));
  float d = rr / w + (turb - 0.5) * 0.45;

  float body = 1.0 - smoothstep(0.45, 1.15, d);
  float core = 1.0 - smoothstep(0.0, 0.5, d + (turb - 0.5) * 0.2);
  float keep = smoothstep(fade, fade + 0.35, noise(vec2(a * 0.3 - t * 8.0, uSeed)) * 0.9 + 0.1);
  body *= keep;
  core *= keep * (1.0 - 0.6 * fade);

  // vetas de luz que corren adelante (rayos de sol peinados a lo largo)
  float streak = smoothstep(0.58, 0.86, noise(vec2(a * 0.2 - t * 24.0, v * 3.0 / w + uSeed * 1.7))) * body;
  float span = smoothstep(tail, tail + 1.5, a) * (1.0 - smoothstep(head - 0.4, head + 0.8, a)) * keep;

  // el borde del cuerpo ya tira a lima: luz de sol que alimenta a la planta
  vec3 col = mix(mix(SUN_GOLD, G_LIME, 0.35), SUN_HOT, smoothstep(1.1, 0.6, d));
  col = mix(col, SUN_CORE, max(core, streak * 0.5));
  col = min(col * (1.0 + 0.3 * uBoost), vec3(1.0));

  // resplandor: dorado cerca del cuerpo, verde hacia afuera; llega a cero antes del borde de la tira
  float glow = exp(-max(d - 0.85, 0.0) * 1.15) * (1.0 - smoothstep(${(L*.6).toFixed(2)}, ${(L*.97).toFixed(2)}, rr));
  glow *= mix(0.5, 1.0, turb) * (1.0 - 0.7 * fade) * (0.85 + 0.6 * uBoost);
  glow *= 1.0 - smoothstep(0.5, 3.5, overHead);
  float outer = smoothstep(0.85, 1.7, d);
  vec3 glowCol = mix(mix(SUN_GOLD, G_LIME, 0.25), mix(G_LIME, G_LEAF, 0.5), outer);

  // motas de sol: dentro del rayo y en el resplandor, viajando con él
  float m = motes(vec2(a * 0.55 - t * 9.0, v * 1.6 + uSeed), t, 0.42) * (1.0 - smoothstep(1.4, 2.2, rr / w)) * span;
  float m2 = motes(vec2(a * 0.35 - t * 5.0 + 3.0, v * 1.1 - uSeed), t * 1.3, 0.3) * (1.0 - smoothstep(1.8, 2.4, rr / w)) * span;

  float bodyA = clamp(body * 0.94 + core * 0.06, 0.0, 1.0) * uColor.a;
  vec3 rgb = col * bodyA;
  float glowA = glow * 0.58 * (1.0 - bodyA);
  rgb += glowCol * glowA;
  rgb += mix(SUN_HOT, G_PALE, 0.35) * (m * 0.9 + m2 * 0.6);
  float alpha = bodyA * 0.9 + glowA * 0.7 + (m + m2) * 0.35;
  finalColor = vec4(min(rgb, vec3(1.15)), clamp(alpha, 0.0, 1.0)) * vec4(uColor.rgb, 1.0);
}
`,
  H = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uI;
uniform vec4 uColor;

${z}
${h}
${B}

void main() {
  float x = vUV.x;
  float y = vUV.y;
  float t = uTime;
  // haz blando: más denso en el medio, bordes que se disuelven con rayos que se mueven despacio
  float rays = fbm(vec2(x * 3.2 + t * 0.35 + uSeed, y * 0.6 - t * 0.2));
  float beam = exp(-x * x / (0.28 + 0.12 * rays)) * (0.65 + 0.55 * rays);
  float fall = smoothstep(0.0, 0.35, y) * (1.0 - smoothstep(0.97, 1.0, y) * 0.6);
  // charco de luz abajo (en los pies) y el polvo de luz que flota bajando
  float pool = exp(-pow((y - 0.95) / 0.12, 2.0)) * exp(-x * x / 0.5);
  float dust = motes(vec2(x * 7.0 + uSeed, y * 12.0 - t * 1.6), t, 0.35) * exp(-x * x / 0.5) * smoothstep(0.1, 0.4, y);
  float dens = (beam * fall * 0.5 + pool * 0.45) * uI;
  vec3 col = mix(SUN_GOLD, SUN_HOT, beam * 0.6 + pool * 0.4);
  col = mix(col, mix(G_LIME, G_PALE, 0.5), 0.18 * (1.0 - beam));
  vec3 rgb = col * dens + mix(SUN_HOT, G_PALE, 0.3) * dust * uI * 0.9;
  float edge = 1.0 - smoothstep(0.8, 1.0, abs(x));
  finalColor = vec4(rgb * edge, clamp(dens * 0.55 + dust * uI * 0.3, 0.0, 1.0) * edge) * uColor;
}
`,
  U = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uR;
uniform float uLargo;
uniform float uReach;
uniform float uWarn;
uniform float uLight;
uniform float uAfter;
uniform vec4 uColor;

${z}
${h}
${B}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float lr = abs(v) / uR;
  float nz = fbm(vec2(u, v) * 0.05 + uSeed);
  // aviso: la franja exacta que va a barrer, con pulsos de luz que corren hacia afuera
  float lane = 1.0 - smoothstep(0.75, 1.25, lr + (nz - 0.5) * 0.25);
  lane *= smoothstep(-8.0, 6.0, u) * (1.0 - smoothstep(uLargo - 6.0, uLargo + 6.0, u));
  float pulse = 0.4 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 14.0 - u * 0.08), 2.0);
  float warn = lane * uWarn * pulse;
  // luz del rayo encendido sobre la arena: ancha y blanda
  float pool = exp(-lr * lr * 0.4) * smoothstep(-uR, uR * 0.6, u) * (1.0 - smoothstep(uReach, uReach + uR * 2.0, u)) * uLight;
  // resplandor tibio que queda, con briznas verdes de luz
  float after = exp(-lr * lr * 0.9) * smoothstep(0.0, uR, u) * (1.0 - smoothstep(uReach - uR, uReach + uR, u)) * uAfter * (0.6 + 0.6 * nz);
  float edge = 1.0 - smoothstep(2.0, 2.5, lr);
  vec3 rgb = (mix(SUN_GOLD, G_LIME, 0.35) * warn * 0.42 + SUN_HOT * pool * 0.38 + mix(SUN_GOLD, G_LEAF, 0.5) * after * 0.32) * edge;
  float a = (warn * 0.3 + pool * 0.18 + after * 0.25) * edge;
  finalColor = vec4(rgb, a) * uColor;
}
`,
  W = class extends y {
    constructor(e = Math.random() * 50) {
      super(V, `solar-beam`, `solarUniforms`, {
        uTime: v(0),
        uHead: v(1),
        uTail: v(0),
        uR: v(1),
        uK: v(R),
        uAncho: v(1),
        uFade: v(0),
        uSeed: v(e),
        uBoost: v(0)
      })
    }
    draw(e, t, n, r, i, a, o) {
      let s = n > t && i > 0 && a < 1 && e.radio > 0;
      if (!this.armarTira(e, t, n, s, e.radio * R, e.radio * 3.6)) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uAncho = i, c.uFade = a, c.uBoost = o
    }
  },
  G = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = I(0, 0, 1, 1, 1);
      this.geometry = new l({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: d,
          fragment: H,
          name: `solar-shaft`
        },
        resources: {
          shaftUniforms: {
            uTime: v(0),
            uSeed: v(n),
            uI: v(0)
          }
        }
      }), this.u = this.shader.resources.shaftUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r, i, a, o, s) {
      let c = s > 0;
      this.mesh.visible = c, c && (this.geometry.positions = I(e, t, n, r, i, a).positions, this.u.uTime = o, this.u.uI = s)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  K = {
    largo: 24,
    ancho: 4
  },
  q = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = A({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 0, 1, 1, 0, K.largo, K.ancho);
      this.geometry = new l({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: d,
          fragment: U,
          name: `solar-floor`
        },
        resources: {
          sunFloorUniforms: {
            uTime: v(0),
            uSeed: v(n),
            uR: v(1),
            uLargo: v(1),
            uReach: v(0),
            uWarn: v(0),
            uLight: v(0),
            uAfter: v(0)
          }
        }
      }), this.u = this.shader.resources.sunFloorUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.warn > 0 || e.light > 0 || e.after > 0;
      if (this.mesh.visible = t, !t) return;
      let n = A(e.boca, e.dir, -e.radio * 1.5, e.largo + e.radio * 2.5, e.radio * 2.5, e.camX, K.largo, K.ancho);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uTime = e.time, r.uR = e.radio, r.uLargo = e.largo, r.uReach = e.reach, r.uWarn = e.warn, r.uLight = e.light, r.uAfter = e.after
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  J = {
    sun: [16777215, 16774863, 16770698],
    life: [15400858, 10354522, 16774863],
    warm: 16770976,
    orb: 15400888,
    dust: [14273456, 13351316]
  },
  Y = {
    spiral: 90,
    fall: 26,
    sparks: 110,
    motes: 50,
    leaves: 10
  },
  X = {
    parada: .08,
    destello: .3
  },
  ie = .9,
  ae = class {
    ctx;
    regla;
    caster;
    geo;
    beam = new W;
    sun = new j;
    blast = new j;
    shaft = new G;
    floor = new q;
    node = new s;
    sunGlow;
    headGlow;
    aura;
    warm;
    acc = {
      spiral: 0,
      fall: 0,
      sparks: 0,
      motes: 0,
      leaves: 0
    };
    fases;
    phase = `carga`;
    anim = 0;
    parada = 0;
    reach = 0;
    apagadoEn = 1 / 0;
    reloj = new k;
    impact = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.geo = new S(e, t, 16);
      let n = m();
      this.sunGlow = Z(J.sun[2]), this.headGlow = Z(J.sun[1]), this.aura = Z(w.lime), this.warm = new c(n.glow), this.warm.anchor.set(.5), this.warm.tint = J.warm, this.warm.alpha = 0, this.sun.mesh.tint = J.orb, this.blast.mesh.tint = J.orb;
      for (let e of [this.sunGlow, this.headGlow, this.aura]) e.visible = !1;
      this.node.addChild(this.shaft.mesh, this.beam.mesh, this.blast.mesh, this.sunGlow, this.sun.mesh, this.headGlow), e.fx.world.addChildAt(this.node, 0), e.fx.floor.addChild(this.floor.mesh), e.fx.behind.addChild(this.aura), e.fx.overlay.addChildAt(this.warm, 0), this.geo.locateMouth(), this.fases = new ne(e, t, {
        ahogo: () => this.scatter(),
        golpe: () => this.onHit(),
        apaga: e => this.turnOff(e)
      })
    }
    update(e) {
      if (this.reloj.avanzar(this.regla, e), this.fases.ahogada) return !0;
      switch (this.parada = Math.max(0, this.parada - e), this.parada <= 0 && (this.anim += e), this.impact && this.parada <= 0 && (this.impact.e += e), this.drawWarm(), this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `rayo`:
          return this.updateBeam(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.node.removeChild(this.beam.mesh, this.blast.mesh, this.sun.mesh, this.shaft.mesh), this.beam.destroy(), this.blast.destroy(), this.sun.destroy(), this.shaft.destroy(), this.floor.destroy(), this.node.destroy({
        children: !0
      }), this.aura.destroy(), this.warm.destroy()
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let t = D(this.reloj.t),
        n = this.geo.screenAt(0),
        r = .92 + .08 * Math.sin(this.anim * 41) * Math.sin(this.anim * 29),
        i = N(t) * n.scale * r;
      this.sun.draw({
        x: n.x,
        y: n.y,
        radius: i * 1.5,
        time: this.anim,
        spin: 2 + 4 * t,
        flow: 4 + 5 * t,
        erode: 0,
        bright: .5 + .5 * t,
        ring: 1 - this.anim * 2.2 % 1,
        rays: .4 + .8 * t
      }), Q(this.sunGlow, n.x, n.y, i * (2.4 + 1.6 * t), .18 + .3 * t), this.drawAura(t * .5), this.drawShaft(F(this.reloj.t)), this.floor.draw(this.floorFrame({
        warn: (.25 + .75 * t) * (.75 + .25 * Math.sin(this.anim * 24)),
        light: .2 * t * t,
        after: 0
      })), this.emitSpiral(e, t), this.emitShaftDust(e, F(this.reloj.t)), t > .6 && this.ctx.fx.shake(.4 + 1.8 * (t - .6), .06), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `rayo`, this.caster.flashTint(16774863, .25), this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(16774863, .28, .2), this.ctx.fx.shake(6, .22), this.burstRelease()
    }
    updateBeam(e) {
      let t = this.regla.ancho;
      this.reach = Math.max(this.reach, this.geo.frente);
      let n = o((1 - t) / (1 - O.anchoFinal)) * .75,
        r = this.impact ? Math.max(0, 1 - this.impact.e / X.destello) : 0;
      this.beam.draw(this.geo.beamFrame(), 0, this.geo.frente, this.anim, t, n, r);
      let i = this.geo.screenAt(0),
        a = this.geo.screenAt(this.geo.frente),
        s = .92 + .08 * Math.sin(this.anim * 53),
        c = M.solRayo * i.scale * t * s;
      this.sun.draw({
        x: i.x,
        y: i.y,
        radius: c * 1.5,
        time: this.anim,
        spin: 6,
        flow: -6,
        erode: 0,
        bright: 1,
        ring: -1,
        rays: .8
      }), Q(this.sunGlow, i.x, i.y, c * 2.8, .42 * s), Q(this.headGlow, a.x, a.y, this.regla.radio * (1 + L * .4) * a.scale * t * (this.regla.blanco ? .6 : 1), .45 * s), this.drawAura(.35 * t), this.drawShaft(F(this.reloj.t)), this.drawBlast(), this.floor.draw(this.floorFrame({
        warn: 0,
        light: t,
        after: 0
      })), this.emitBeam(e, i, a, t), this.ctx.fx.shake(3 * t, .08)
    }
    turnOff(e) {
      this.phase = `resto`, this.apagadoEn = e, this.beam.hide(), this.sun.hide(), this.headGlow.visible = !1, this.sunGlow.visible = !1, this.shaft.hide()
    }
    updateRest() {
      let e = this.reloj.t - this.apagadoEn;
      this.drawAura(0);
      let t = this.drawBlast(),
        n = Math.max(0, 1 - e / ie);
      return this.floor.draw(this.floorFrame({
        warn: 0,
        light: Math.max(0, 1 - e / .15),
        after: n
      })), t && n <= 0 && this.warm.alpha <= 0
    }
    onHit() {
      let e = x(this.regla, this.geo);
      if (!e) return;
      let {
        toque: t,
        efectividad: n
      } = e;
      this.impact = {
        at: t.at,
        altura: te(t.id),
        e: 0
      }, this.parada = X.parada, this.ctx.fx.flash(16777215, .3, .18), this.ctx.fx.shake(n > 1 ? 10 : 8, .3), this.burstImpact(t.id)
    }
    floorFrame(e) {
      return {
        boca: this.geo.boca,
        dir: this.geo.dir,
        radio: this.regla.radio,
        largo: this.regla.largo,
        reach: this.reach,
        camX: this.ctx.fx.camX,
        time: this.anim,
        ...e
      }
    }
    floorAt(e, t) {
      let n = r(this.geo.boca.x + this.geo.dir.x * e - this.geo.dir.z * t, this.geo.boca.z + this.geo.dir.z * e + this.geo.dir.x * t, this.ctx.fx.camX);
      return {
        x: n.sx,
        y: n.sy,
        scale: n.scale
      }
    }
    drawShaft(e) {
      if (e <= 0 || !this.caster.isAlive) {
        this.shaft.hide();
        return
      }
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale,
        r = 360 * n;
      this.shaft.draw(t.x, t.y - r, t.y + M.columnaPiso * n, M.columnaArriba * n, M.columnaAbajo * n, 70 * n, this.anim, e)
    }
    drawAura(e) {
      let t = this.caster;
      if (e <= 0 || !t.isAlive) {
        this.aura.visible = !1;
        return
      }
      let n = t.bodyScreenPoint,
        r = Math.max(12, t.feetScreenPoint.y - n.y);
      Q(this.aura, n.x, n.y, r * 2.2, e * (.8 + .2 * Math.sin(this.anim * 17)))
    }
    drawWarm() {
      let e = P(this.reloj.t, this.apagadoEn);
      if (this.warm.alpha = e, this.warm.visible = e > 0, !this.warm.visible || !this.caster.isAlive) return;
      let t = this.caster.bodyScreenPoint,
        n = this.ctx.fx.world.toGlobal({
          x: t.x,
          y: t.y
        }),
        r = this.ctx.fx.overlay.toLocal(n);
      this.warm.position.set(r.x, r.y), this.warm.scale.set(1500 / 128, 1100 / 128)
    }
    drawBlast() {
      let e = this.impact,
        t = e ? re(e.e) : null;
      if (!e || !t) return this.blast.hide(), !0;
      let n = r(e.at.x, e.at.z, this.ctx.fx.camX);
      return this.blast.draw({
        x: n.sx,
        y: n.sy - e.altura * n.scale,
        radius: t.radio * n.scale,
        time: this.anim,
        spin: 2,
        flow: -7,
        erode: t.erosion,
        bright: t.brillo,
        ring: .25 + .6 * t.onda,
        rays: 1
      }), !1
    }
    emitSpiral(e, t) {
      let n = m(),
        r = this.caster.bodyScreenPoint,
        i = this.caster.depthScale;
      for (this.acc.spiral += e * Y.spiral * (.35 + .65 * t); this.acc.spiral >= 1;) {
        --this.acc.spiral;
        let e = Math.random() * Math.PI * 2,
          a = (60 + Math.random() * 70) * i,
          o = .45 + Math.random() * .2 - .15 * t,
          s = -Math.cos(e) * a / o - Math.sin(e) * a * 1.4 / o,
          c = (-Math.sin(e) * a / o + Math.cos(e) * a * 1.4 / o) * .55;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .3 ? n.spark : n.disc,
          x: r.x + Math.cos(e) * a,
          y: r.y + Math.sin(e) * a * .55,
          vx: s,
          vy: c,
          drag: 1.2,
          life: o,
          scaleFrom: (.03 + .02 * Math.random()) * i,
          scaleTo: .012 * i,
          alphaFrom: .2,
          alphaTo: 1,
          tint: _(Math.random() < .55 ? J.sun : J.life),
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
    emitShaftDust(e, t) {
      if (t <= 0) return;
      let n = m(),
        r = this.caster.feetScreenPoint,
        i = this.caster.depthScale;
      for (this.acc.fall += e * Y.fall * t; this.acc.fall >= 1;) {
        --this.acc.fall;
        let e = r.y - (60 + Math.random() * 220) * i,
          t = (r.y - e) / (360 * i);
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: r.x - 70 * i * t + (Math.random() - .5) * 40 * i,
          y: e,
          vx: 14 * i,
          vy: (40 + Math.random() * 40) * i,
          life: .6 + Math.random() * .4,
          scaleFrom: .025 * i,
          scaleTo: .01 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: _(J.sun),
          depthScale: i
        })
      }
    }
    emitBeam(e, t, n, r) {
      let a = m(),
        o = this.regla.radio,
        {
          len: s,
          tx: c,
          ty: l,
          nx: u,
          ny: d
        } = b(t, n);
      for (this.acc.sparks += e * Y.sparks; this.acc.sparks >= 1;) {
        --this.acc.sparks;
        let e = Math.random(),
          s = i(t.scale, n.scale, e),
          f = Math.random() < .5 ? -1 : 1,
          p = f * o * r * (.8 + Math.random() * .6) * s,
          m = (80 + Math.random() * 140) * s;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: i(t.x, n.x, e) + u * p,
          y: i(t.y, n.y, e) + d * p,
          vx: u * f * m + c * m,
          vy: d * f * m + l * m,
          drag: 3,
          life: .18 + Math.random() * .16,
          scaleFrom: (.15 + Math.random() * .1) * s,
          scaleTo: .03 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(Math.random() < .6 ? J.sun : J.life),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: s
        })
      }
      for (this.acc.motes += e * Y.motes; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = Math.random() * .7,
          f = i(t.scale, n.scale, e),
          p = (Math.random() - .5) * 2.4 * o * r * f,
          m = s * (2 + Math.random() * 1.5);
        this.ctx.fx.particles.spawn({
          texture: a.spark,
          x: i(t.x, n.x, e) + u * p,
          y: i(t.y, n.y, e) + d * p,
          vx: c * m,
          vy: l * m,
          life: .14 + Math.random() * .08,
          scaleFrom: (.12 + Math.random() * .08) * f,
          scaleTo: .04 * f,
          alphaFrom: 1,
          alphaTo: .2,
          tint: _(J.sun),
          rotation: Math.random() * 6.28,
          depthScale: f
        })
      }
      for (this.acc.leaves += e * Y.leaves; this.acc.leaves >= 1;) {
        --this.acc.leaves;
        let e = Math.random() * this.geo.frente,
          t = Math.random() < .5 ? -1 : 1,
          n = this.floorAt(e, t * o * (1 + Math.random()));
        this.ctx.fx.particles.spawn({
          texture: a.disc,
          x: n.x,
          y: n.y - 4 * n.scale,
          vx: (Math.random() - .5) * 20 * n.scale,
          vy: -(30 + Math.random() * 40) * n.scale,
          drag: 1,
          life: .7 + Math.random() * .4,
          scaleFrom: .035 * n.scale,
          scaleTo: .01 * n.scale,
          alphaFrom: .9,
          alphaTo: 0,
          tint: _(J.life),
          depthScale: n.scale
        })
      }
    }
    burstRelease() {
      let e = m(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(24, () => {
        let r = Math.random() * Math.PI * 2,
          i = (160 + Math.random() * 220) * n;
        return {
          texture: e.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .8,
          drag: 4,
          life: .22 + Math.random() * .12,
          scaleFrom: .32 * n,
          scaleTo: .05 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(J.sun),
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      });
      let i = this.caster,
        a = r(i.x, i.z, this.ctx.fx.camX);
      this.ctx.fx.smoke.burst(12, () => {
        let t = Math.random() * Math.PI * 2,
          n = r(i.x + Math.cos(t) * 60, i.z + Math.sin(t) * 60, this.ctx.fx.camX),
          o = (.28 + Math.random() * .2) * a.scale;
        return {
          texture: e.puff,
          x: a.sx,
          y: a.sy - 2,
          vx: (n.sx - a.sx) * 2.2,
          vy: (n.sy - a.sy) * 2.2,
          drag: 2.4,
          life: .6 + Math.random() * .3,
          scaleFrom: o,
          scaleTo: o * 2,
          alphaFrom: .38,
          alphaTo: 0,
          tint: _(J.dust),
          rotation: Math.random() * 6.28,
          depthScale: a.scale
        }
      })
    }
    burstImpact(e) {
      let t = m(),
        n = e.depthScale,
        r = e.bodyScreenPoint;
      this.ctx.fx.particles.burst(28, () => {
        let e = Math.random() * Math.PI * 2,
          i = (140 + Math.random() * 260) * n;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          drag: 3.5,
          life: .25 + Math.random() * .2,
          scaleFrom: .4 * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(J.sun),
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(18, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          i = (110 + Math.random() * 180) * n;
        return {
          texture: t.disc,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 160 * n,
          drag: 1.2,
          life: .6 + Math.random() * .4,
          scaleFrom: .04 * n,
          scaleTo: .012 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(J.life),
          depthScale: n
        }
      });
      let i = e.feetScreenPoint;
      this.ctx.fx.smoke.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          r = (60 + Math.random() * 90) * n,
          a = (.32 + Math.random() * .22) * n;
        return {
          texture: t.puff,
          x: i.x,
          y: i.y - 4 * n,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .5 - 20 * n,
          drag: 1.8,
          life: .8 + Math.random() * .4,
          scaleFrom: a,
          scaleTo: a * 2.3,
          alphaFrom: .42,
          alphaTo: 0,
          tint: _(J.dust),
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    scatter() {
      let e = m(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(26, () => {
        let r = Math.random() * Math.PI * 2,
          i = (60 + Math.random() * 120) * n;
        return {
          texture: e.disc,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 20 * n,
          drag: 2.5,
          life: .4 + Math.random() * .3,
          scaleFrom: .035 * n,
          scaleTo: .01 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(Math.random() < .5 ? J.sun : J.life),
          depthScale: n
        }
      }), this.warm.alpha = 0
    }
  };

function Z(e) {
  let t = new c(m().glow);
  return t.anchor.set(.5), t.tint = e, t
}

function Q(e, t, n, r, i) {
  e.visible = r > .5 && i > 0, e.visible && (e.position.set(t, n), e.scale.set(r * 2 / 128), e.alpha = i)
}

function $(e, t, n, r, i) {
  let o = new C(e, t, n, r, E);
  return i?.(o), a(e).add(o), !0
}
var oe = {
  ...n,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= f(e) * .7
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new ae(e, t))),
  indicator: g(10)
};
export {
  oe as
  default
};
