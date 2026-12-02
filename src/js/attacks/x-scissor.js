import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Do as n,
  ja as r
} from "/js/rules/regions.js";
import {
  a as i,
  l as a,
  o,
  t as s,
  vt as c
} from "/js/game/curves.js";
import {
  _ as l,
  d as u,
  g as d,
  t as f,
  u as p
} from "/js/game/textures.js";
import {
  B as m,
  E as h,
  H as g,
  U as _,
  V as v,
  y
} from "/js/rules/rules.js";
import {
  c as b
} from "/js/effects/beam-shared.js";
import {
  t as x
} from "/js/effects/thrust.js";
import {
  t as S
} from "/js/effects/lunge-shared.js";
var C = {
  minSide: .6,
  maxDepth: .3
};

function w(e, t, n) {
  let r = e.x === 0 ? n < 0 ? -1 : 1 : Math.sign(e.x),
    i = C.minSide * t,
    a = Math.abs(e.x) >= i ? e.x : r * i,
    o = C.maxDepth * t;
  return {
    u: {
      x: a,
      y: Math.max(-o, Math.min(o, e.y))
    },
    v: {
      x: 0,
      y: -t
    }
  }
}

function T(e, t, n, r = 2.1) {
  let i = e * r;
  return {
    uMin: -(i + t * n),
    uMax: i,
    vHalf: i
  }
}

function E(e, t, n, r, i) {
  [
    [n.uMin, -n.vHalf],
    [n.uMax, -n.vHalf],
    [n.uMax, n.vHalf],
    [n.uMin, n.vHalf]
  ].forEach(([n, a], o) => {
    r[o * 2] = e.x + t.u.x * n + t.v.x * a, r[o * 2 + 1] = e.y + t.u.y * n + t.v.y * a, i[o * 2] = n, i[o * 2 + 1] = a
  })
}

function D(e, t, n, r) {
  return {
    x: e.x + t.u.x * n + t.v.x * r,
    y: e.y + t.u.y * n + t.v.y * r
  }
}
var O = {
    bend: .16,
    trailGap: .34,
    trailCopies: 3,
    pad: 6
  },
  k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;       // medio tamaño de la X: cada hoja va del cruce a uR por cada lado
uniform float uW;       // medio ancho máximo de cada hoja
uniform float uBend;    // cuánto se abomba cada hoja hacia adelante, en fracciones de uR
uniform vec3 uBounds;   // x: u de atrás, y: u de adelante, z: medio alto (los bordes del quad)
uniform float uPad;     // margen en que todo se apaga antes del borde del quad
uniform float uTime;
uniform float uSeed;
uniform float uGrow0;   // 0..1: cuánto de la primera hoja ya se trazó
uniform float uGrow1;
uniform float uHeat;    // 0..1: cuánto arde
uniform float uFlare;   // 0..1: destello del impacto en el cruce
uniform float uTrail;   // 0..1: estela de copias detrás
uniform float uTrailGap;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DEEP = vec3(0.10, 0.32, 0.03);
const vec3 BODY = vec3(0.40, 0.76, 0.06);
const vec3 LIME = vec3(0.60, 0.96, 0.12);
const vec3 HOT = vec3(0.80, 1.00, 0.42);
const vec3 CORE = vec3(0.96, 1.00, 0.86);
const vec3 HALO = vec3(0.34, 0.85, 0.06);

${p}

vec3 bugRamp(float h) {
  vec3 c = mix(DEEP, BODY, smoothstep(0.0, 0.3, h));
  c = mix(c, LIME, smoothstep(0.3, 0.6, h));
  c = mix(c, HOT, smoothstep(0.62, 0.85, h));
  return mix(c, CORE, smoothstep(0.88, 1.0, h));
}

// una hoja de a hacia b, abombada hacia nrm. Devuelve la densidad (mayor a 0 adentro); core, el
// núcleo; hot, el frente caliente del trazo (la garra que corta)
float blade(vec2 q, vec2 a, vec2 b, vec2 nrm, float grow, float seed, float detail, out float core, out float hot) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 dir = ab / len;
  vec2 d = q - a;
  float s = dot(d, dir);
  float t = s / len;
  float tc = clamp(t, 0.0, 1.0);
  float x = 2.0 * tc - 1.0;
  float perp = dot(d, nrm) - uBend * uR * (1.0 - x * x);
  float w = uW * pow(max(sin(3.14159265 * tc), 0.0), 0.5) + 0.35;
  float over = max(0.0, -s) + max(0.0, s - len);
  float r = length(vec2(perp / w, over / (uW * 0.45)));
  // la energía corre por la hoja hacia adelante: ruido estirado a lo largo, deformado por otro
  float wv = noise(vec2(s * 0.08 - uTime * 4.0 + seed, perp * 0.3));
  float n = noise(vec2(s * 0.17 - uTime * 10.0 + seed, perp * 0.55 + (wv - 0.5) * 1.4 + seed));
  n = mix(n, n * 0.6 + noise(vec2(s * 0.41 - uTime * 17.0 - seed, perp * 1.2 + 3.0)) * 0.4, detail);
  // se traza de la punta de atrás a la de adelante
  float vis = 1.0 - smoothstep(grow - 0.12, grow + 0.02, t);
  float drawing = 1.0 - smoothstep(0.97, 1.02, grow);
  hot = exp(-pow((t - grow) / 0.06, 2.0)) * drawing * exp(-r * r * 1.5);
  core = exp(-r * r * 4.5) * vis * smoothstep(0.0, 0.15, tc) * (1.0 - smoothstep(0.85, 1.0, tc));
  // lo que todavía no se trazó queda bien afuera (densidad negativa), sin resplandor
  return mix(-3.0, 1.0 - r + (n - 0.5) * 0.8, vis);
}

void main() {
  vec2 q = vUV;
  const float K = 0.70710678;
  vec2 a0 = vec2(-uR, uR);
  vec2 b0 = vec2(uR, -uR);
  vec2 n0 = vec2(K, K);
  vec2 a1 = vec2(-uR, -uR);
  vec2 b1 = vec2(uR, uR);
  vec2 n1 = vec2(K, -K);

  float c0; float c1; float h0; float h1;
  float d0 = blade(q, a0, b0, n0, uGrow0, uSeed, 1.0, c0, h0);
  float d1 = blade(q, a1, b1, n1, uGrow1, uSeed + 7.3, 1.0, c1, h1);
  float dens = max(d0, d1);
  float core = max(c0, c1);
  float hot = max(h0, h1);

  // el cruce: donde se juntan las dos hojas arde blanco
  float rc = length(q) / uR;
  float both = smoothstep(0.45, 0.6, min(uGrow0, uGrow1));
  float crossing = exp(-rc * rc * 26.0) * both * (0.6 + 0.4 * uHeat);

  // estela: copias más frías detrás (ruido barato, sin núcleo)
  float ghost = 0.0;
  if (uTrail > 0.01) {
    for (int i = 1; i <= ${O.trailCopies}; i++) {
      vec2 g = q + vec2(float(i) * uTrailGap, 0.0);
      float gc; float gh;
      float gd = max(blade(g, a0, b0, n0, uGrow0, uSeed + float(i) * 3.1, 0.0, gc, gh), blade(g, a1, b1, n1, uGrow1, uSeed + float(i) * 5.7, 0.0, gc, gh));
      ghost = max(ghost, smoothstep(0.0, 0.7, gd) * pow(0.5, float(i)));
    }
    ghost *= uTrail;
  }

  // borde blando: la densidad se disuelve, no se corta
  float m = smoothstep(0.0, 0.6, dens);
  float h = clamp(dens * 0.75 + core * 0.45 + uHeat * 0.08, 0.0, 1.0);
  vec3 col = bugRamp(h);
  col = mix(col, CORE, clamp(core * 0.6 + crossing + hot * 0.9, 0.0, 1.0));

  // destello del impacto: rayos finos sobre las dos diagonales que pasan largo de la X, y una flor
  float l0 = abs(dot(q, vec2(K, -K)));
  float l1 = abs(dot(q, vec2(K, K)));
  float p0 = abs(dot(q, n0));
  float p1 = abs(dot(q, n1));
  float rays = exp(-p0 / (0.05 * uR + 0.4)) * exp(-l0 / (0.9 * uR)) + exp(-p1 / (0.05 * uR + 0.4)) * exp(-l1 / (0.9 * uR));
  float flare = clamp(uFlare * (rays + exp(-rc * rc * 5.0) * 0.8), 0.0, 1.2);
  vec3 flareCol = mix(LIME, CORE, clamp(exp(-rc * rc * 9.0) + rays * 0.35, 0.0, 1.0));

  // resplandor verde alrededor de las hojas
  float halo = (1.0 - m) * exp(-max(0.0, -dens) * 1.3) * (0.3 + 0.35 * uHeat);

  // todo se apaga antes del borde del quad (nunca se ve el rectángulo)
  float edge = min(min(q.x - uBounds.x, uBounds.y - q.x), uBounds.z - abs(q.y));
  float frame = smoothstep(0.0, uPad, edge);

  float a = m * uAlpha;
  float ga = ghost * uAlpha * (1.0 - m);
  vec3 ghostCol = mix(BODY, LIME, 0.45);
  // el resplandor y el destello tapan un poco además de sumar: así se leen verdes sobre la arena
  // clara (solo aditivo, el verde sobre el ocre se vuelve amarillo)
  float hA = halo * uAlpha * (1.0 - a);
  float fA = flare * uAlpha * (1.0 - a);
  vec3 rgb = col * a + ghostCol * ga + HALO * hA * 0.85 + flareCol * fA * 0.9 + CORE * crossing * 0.5 * uAlpha;
  float cover = a * mix(0.9, 0.6, smoothstep(0.7, 1.0, h)) + ga * 0.6 + hA * 0.5 + fA * 0.3;
  finalColor = vec4(rgb * frame, cover * frame) * uColor;
}
`,
  A = new Uint32Array([0, 1, 2, 0, 2, 3]),
  j = {
    deep: 3107336,
    body: 7127568,
    lime: 10285855,
    hot: 13434731,
    core: 16056284
  },
  M = class {
    mesh;
    geometry;
    shader;
    positions = new Float32Array(8);
    uvs = new Float32Array(8);
    uniforms;
    constructor(n = Math.random() * 50) {
      this.geometry = new l({
        positions: this.positions.slice(),
        uvs: this.uvs.slice(),
        indices: A.slice()
      }), this.shader = e.from({
        gl: {
          vertex: u,
          fragment: k,
          name: `bug-x`
        },
        resources: {
          bugXUniforms: {
            uR: {
              value: 1,
              type: `f32`
            },
            uW: {
              value: 1,
              type: `f32`
            },
            uBend: {
              value: O.bend,
              type: `f32`
            },
            uBounds: {
              value: new Float32Array([-1, 1, 1]),
              type: `vec3<f32>`
            },
            uPad: {
              value: O.pad,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uGrow0: {
              value: 0,
              type: `f32`
            },
            uGrow1: {
              value: 0,
              type: `f32`
            },
            uHeat: {
              value: 0,
              type: `f32`
            },
            uFlare: {
              value: 0,
              type: `f32`
            },
            uTrail: {
              value: 0,
              type: `f32`
            },
            uTrailGap: {
              value: 1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.bugXUniforms.uniforms, this.mesh = new d({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    bounds(e) {
      return T(e, e * O.trailGap, O.trailCopies)
    }
    draw(e) {
      let t = e.alpha > .002 && e.radio > .5;
      if (this.mesh.visible = t, !t) return;
      let n = this.bounds(e.radio);
      E(e.center, e.axes, n, this.positions, this.uvs), this.geometry.getBuffer(`aPosition`).data.set(this.positions), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).data.set(this.uvs), this.geometry.getBuffer(`aUV`).update();
      let r = this.uniforms;
      r.uR = e.radio, r.uW = e.radio * e.width, r.uBounds[0] = n.uMin, r.uBounds[1] = n.uMax, r.uBounds[2] = n.vHalf, r.uTime = e.time, r.uGrow0 = e.grow0, r.uGrow1 = e.grow1, r.uHeat = e.heat, r.uFlare = e.flare, r.uTrail = e.trail, r.uTrailGap = e.radio * O.trailGap, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  N = {
    pose: .5,
    width: .3,
    chargeSize: .62,
    outTime: .24,
    outDrift: 18,
    outGrow: .3,
    flashSize: 1.6,
    flashTime: .26,
    floorW: 2.6,
    floorH: .7,
    burstAhead: .7
  },
  P = {
    gather: 60,
    claw: 50,
    peel: 90,
    motes: 40,
    streaks: 45
  },
  F = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    host;
    blade = new M;
    floorGlow;
    flash;
    acc = {
      gather: 0,
      claw: 0,
      peel: 0,
      motes: 0,
      streaks: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    xTime = 0;
    outFrom = null;
    flashAt = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio;
      let n = f().glow;
      this.floorGlow = b(n, j.body), this.floorGlow.blendMode = `normal`, this.flash = b(n, j.lime), this.host = this.caster.container.parent ?? e.fx.world, this.host.addChild(this.blade.mesh), e.fx.floor.addChild(this.floorGlow), e.fx.world.addChild(this.flash), this.soltarOyente = c(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get dir() {
      return this.regla.dir
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fase !== `stuck` && (this.xTime += e), t.fin?.tipo === `ahogo`) return this.hideX(), this.soltarOyente(), !0;
      this.caster.isAlive && (t.fase === `charge` ? this.caster.reproject() : this.caster.applyProjection(this.ctx.fx.camX));
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (t.fase) {
        case `charge`:
          this.drawCharge(e, a(t.tFase, 0, m.carga));
          break;
        case `lunge`: {
          let t = this.drawAt(this.cruce(), 1, 1, 1, 1, 0, 1);
          t && this.emitSlice(e, t);
          break
        }
        case `stuck`:
          this.drawAt(this.cruce(), 1, 1, 1, 1, 1 - .3 * (t.tFase / m.parada), .6);
          break;
        case `recover`:
        case `done`:
          this.drawOut(e)
      }
      this.drawFlash(), t.fase === `done` && this.soltarOyente();
      let n = this.outFrom !== null && this.time - this.outFrom.start >= N.outTime,
        r = !this.flashAt || this.time - this.flashAt.start >= N.flashTime;
      return t.fase === `done` && n && r
    }
    destroy() {
      this.soltarOyente(), this.blade.destroy(), this.floorGlow.destroy(), this.flash.destroy()
    }
    cruce() {
      let e = this.regla;
      return g(e.origen, e.dir, e.alcance, e.k).cruce
    }
    drawCharge(e, t) {
      let n = s(t * 1.45),
        r = s(t * 1.45 - .42),
        a = N.chargeSize * (.55 + .45 * i(t, 2.2)),
        o = g(this.caster.pos, this.dir, this.alcance, 0).cruce,
        c = this.drawAt(o, a, n, r, .4 + .6 * t, 0, 0);
      c && (this.emitGather(e, c, a, t), this.emitClaws(e, c, a, n, r))
    }
    alFase(e) {
      e === `lunge` ? this.onLunge() : e === `golpe` ? this.onStrike() : e === `recover` && this.onRecover()
    }
    onLunge() {
      let e = this.caster.feetScreenPoint,
        t = this.groundScale(),
        n = f();
      this.ctx.fx.particles.burst(8, () => ({
        texture: n.glow,
        x: e.x + (Math.random() - .5) * 20 * t,
        y: e.y - Math.random() * 10 * t,
        vx: -this.dir.x * 60 * t,
        vy: -20 * t,
        drag: 3,
        life: .35,
        scaleFrom: .12 * t,
        scaleTo: .02,
        alphaFrom: .7,
        alphaTo: 0,
        tint: j.lime,
        blend: `add`,
        depthScale: t
      }))
    }
    onStrike() {
      let e = this.regla.fin?.golpe;
      if (!e) return;
      e.out && e.out.dano > 0 && e.a.flashTint(14221168, .24);
      let t = this.screenX(this.cruce()),
        n = t ? this.at(t, 1, N.burstAhead, 0) : null;
      t && n && (this.flashAt = {
        x: n.x,
        y: n.y,
        s: t.scale,
        start: this.time
      }), this.ctx.fx.shake(8, .26), this.ctx.fx.flash(13172618, .1, .12), t && n && this.emitBurst(t, n)
    }
    onRecover() {
      let e = this.cruce(),
        t = this.regla.fin?.tipo === `golpe`;
      if (this.outFrom = {
          at: e,
          start: this.time,
          hit: t
        }, !t) {
        let t = this.screenX(e);
        t && this.emitFizzle(t)
      }
    }
    groundScale() {
      return r(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    screenX(e) {
      let t = this.ctx.fx.camX,
        n = r(e.x, e.z, t),
        i = r(e.x + this.dir.x, e.z + this.dir.z, t),
        a = r(this.caster.x, this.caster.z, t),
        o = this.caster.isAlive ? this.caster.spriteScreenCenter.y - this.caster.feetScreenPoint.y : -18 * a.scale;
      return {
        center: {
          x: n.sx,
          y: n.sy + o * (n.scale / a.scale)
        },
        axes: w({
          x: i.sx - n.sx,
          y: i.sy - n.sy
        }, n.scale, this.dir.x),
        scale: n.scale,
        z: e.z
      }
    }
    drawAt(e, t, n, i, a, o, s, c = 1) {
      let l = this.screenX(e);
      if (!l) return this.hideX(), null;
      let u = this.radio * t;
      this.blade.draw({
        center: l.center,
        axes: l.axes,
        radio: u,
        width: N.width,
        time: this.xTime,
        grow0: n,
        grow1: i,
        heat: a,
        flare: o,
        trail: s,
        alpha: c
      }), this.blade.mesh.zIndex = Math.max(this.caster.container.zIndex, -l.z) + .002;
      let d = r(e.x, e.z, this.ctx.fx.camX),
        f = N;
      this.floorGlow.visible = c > 0, this.floorGlow.position.set(d.sx, d.sy);
      let p = Math.max(Math.abs(l.axes.u.x) * u * f.floorW, u * d.scale * 1.2);
      return this.floorGlow.scale.set(p / 128, u * d.scale * f.floorH / 64), this.floorGlow.alpha = .32 * c * Math.min(1, .4 + a * .6) * Math.max(n, i), l
    }
    drawOut(e) {
      if (!this.outFrom) return;
      let t = N,
        n = a(this.time, this.outFrom.start, this.outFrom.start + t.outTime);
      if (n >= 1) {
        this.hideX();
        return
      }
      let r = o(n),
        i = {
          x: this.outFrom.at.x + this.dir.x * t.outDrift * r,
          z: this.outFrom.at.z + this.dir.z * t.outDrift * r
        },
        s = this.outFrom.hit ? .7 * (1 - n) * (1 - n) : 0,
        c = this.drawAt(i, 1 + t.outGrow * r, 1, 1, 1 - n, s, 1 - n, (1 - n) * (1 - n * .5));
      c && n < .6 && this.emitPeel(e, c, .5)
    }
    hideX() {
      this.blade.hide(), this.floorGlow.visible = !1
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / N.flashTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt;
      this.flash.position.set(t, n), this.flash.scale.set(N.flashSize * r * (.6 + .7 * o(e))), this.flash.alpha = .45 * (1 - e) * (1 - e)
    }
    at(e, t, n, r) {
      let i = this.radio * t;
      return D(e.center, e.axes, n * i, r * i)
    }
    emitGather(e, t, n, r) {
      let i = f();
      for (this.acc.gather += e * P.gather * (.4 + r); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          r = (1.4 + Math.random() * .8) * this.radio * n * t.scale,
          a = .18 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: i.glow,
          x: t.center.x + Math.cos(e) * r,
          y: t.center.y + Math.sin(e) * r * .8,
          vx: -Math.cos(e) * r / a,
          vy: -Math.sin(e) * r * .8 / a,
          life: a,
          scaleFrom: .05 * t.scale,
          scaleTo: .11 * t.scale,
          alphaFrom: .2,
          alphaTo: .9,
          tint: Math.random() < .4 ? j.hot : j.lime,
          blend: `add`,
          depthScale: t.scale
        })
      }
    }
    emitClaws(e, t, n, r, i) {
      let a = f();
      for (this.acc.claw += e * P.claw; this.acc.claw >= 1;) {
        --this.acc.claw;
        let e = Math.random() < .5,
          o = e ? r : i;
        if (o <= 0 || o >= 1) continue;
        let s = -1 + 2 * o,
          c = e ? 1 - 2 * o : -1 + 2 * o,
          l = this.at(t, n, s, c),
          u = Math.random() * Math.PI * 2,
          d = (60 + Math.random() * 120) * t.scale;
        this.ctx.fx.particles.spawn({
          texture: a.spark,
          x: l.x,
          y: l.y,
          vx: Math.cos(u) * d,
          vy: Math.sin(u) * d,
          drag: 4,
          life: .16 + Math.random() * .1,
          scaleFrom: .16 * t.scale,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 3,
          rotationSpeed: 8,
          tint: Math.random() < .5 ? j.core : j.hot,
          blend: `add`,
          depthScale: t.scale
        })
      }
    }
    emitSlice(e, t) {
      this.emitPeel(e, t, 1);
      let n = f(),
        r = this.caster.spriteScreenCenter,
        i = Math.hypot(t.axes.u.x, t.axes.u.y) || 1,
        a = t.axes.u.x / i,
        o = t.axes.u.y / i,
        s = t.scale;
      for (this.acc.streaks += e * P.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 40 * s,
          t = (240 + Math.random() * 200) * s;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x - o * e,
          y: r.y + a * e,
          vx: -a * t,
          vy: -o * t,
          drag: 4,
          life: .18 + Math.random() * .1,
          scaleFrom: .38 * s,
          scaleTo: .1 * s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .3 ? j.hot : j.body,
          blend: Math.random() < .5 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: s
        })
      }
    }
    emitPeel(e, t, n) {
      let r = f(),
        i = t.scale,
        a = Math.hypot(t.axes.u.x, t.axes.u.y) || 1,
        o = t.axes.u.x / a,
        s = t.axes.u.y / a;
      for (this.acc.peel += e * P.peel * n; this.acc.peel >= 1;) {
        --this.acc.peel;
        let e = Math.random() < .5 ? Math.random() : 1 - Math.random() * .25,
          n = Math.random() < .5,
          a = -1 + 2 * e,
          c = this.at(t, 1, a, n ? -a : a),
          l = Math.atan2(s, o) + Math.PI + (Math.random() - .5) * 1.6,
          u = (90 + Math.random() * 200) * i;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .6 ? r.spark : r.streak,
          x: c.x,
          y: c.y,
          vx: Math.cos(l) * u,
          vy: Math.sin(l) * u - 30 * i,
          drag: 3.5,
          life: .2 + Math.random() * .15,
          scaleFrom: .15 * i,
          scaleTo: .02,
          alphaFrom: .95,
          alphaTo: 0,
          rotation: Math.random() * 3,
          rotationSpeed: 6,
          tint: Math.random() < .35 ? j.core : j.lime,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        })
      }
      for (this.acc.motes += e * P.motes * n; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = this.at(t, 1, -.6 - Math.random() * .8, (Math.random() - .5) * 1.6);
        this.ctx.fx.particles.spawn({
          texture: r.glow,
          x: e.x,
          y: e.y,
          vx: -o * 30 * i + (Math.random() - .5) * 20 * i,
          vy: -20 * i - Math.random() * 30 * i,
          drag: 1.5,
          life: .45 + Math.random() * .3,
          scaleFrom: .09 * i,
          scaleTo: .02,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.body : j.lime,
          blend: Math.random() < .5 ? `add` : `normal`,
          depthScale: i
        })
      }
    }
    emitBurst(e, t) {
      let n = f(),
        r = e.scale,
        {
          x: i,
          y: a
        } = t,
        o = this.radio * r,
        s = [this.at(e, 1, 1, -1), this.at(e, 1, 1, 1)].map(t => Math.atan2(t.y - e.center.y, t.x - e.center.x));
      for (let e of s)
        for (let t of [0, Math.PI]) this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i,
          y: a,
          vx: Math.cos(e + t) * 40 * r,
          vy: Math.sin(e + t) * 40 * r,
          life: .2,
          scaleFrom: o * 1.9 / 96,
          scaleTo: o * 2.5 / 96,
          alphaFrom: .7,
          alphaTo: 0,
          rotation: e,
          tint: j.hot,
          blend: `add`,
          stretch: 1.4,
          depthScale: r
        });
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: i,
        y: a,
        life: .3,
        scaleFrom: .3 * r,
        scaleTo: 1.8 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: j.lime,
        blend: `add`,
        depthScale: r
      });
      let c = Math.atan2(e.axes.u.y, e.axes.u.x);
      this.ctx.fx.particles.burst(22, e => {
        let t = (e < 16 ? (s[e % 2] ?? 0) + (e % 4 < 2 ? 0 : Math.PI) : c) + (Math.random() - .5) * .5,
          o = (260 + Math.random() * 280) * r;
        return {
          texture: n.streak,
          x: i,
          y: a,
          vx: Math.cos(t) * o,
          vy: Math.sin(t) * o,
          drag: 5,
          gravity: 120 * r,
          life: .24 + Math.random() * .14,
          scaleFrom: .42 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? j.core : e % 3 == 1 ? j.lime : j.body,
          blend: e % 3 == 0 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(16, () => {
        let e = Math.random() * Math.PI * 2,
          t = (40 + Math.random() * 110) * r;
        return {
          texture: n.glow,
          x: i,
          y: a,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 30 * r,
          drag: 2,
          life: .5 + Math.random() * .35,
          scaleFrom: .12 * r,
          scaleTo: .02,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.lime : j.body,
          blend: `add`,
          depthScale: r
        }
      })
    }
    emitFizzle(e) {
      let t = f(),
        n = e.scale;
      this.ctx.fx.particles.burst(14, () => {
        let r = -1 + Math.random() * 2,
          i = this.at(e, 1, r, Math.random() < .5 ? r : -r),
          a = Math.atan2(e.axes.u.y, e.axes.u.x) + (Math.random() - .5) * 1.8,
          o = (60 + Math.random() * 140) * n;
        return {
          texture: t.spark,
          x: i.x,
          y: i.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          drag: 3,
          life: .25 + Math.random() * .15,
          scaleFrom: .14 * n,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          rotation: Math.random() * 3,
          rotationSpeed: 6,
          tint: Math.random() < .4 ? j.hot : j.lime,
          blend: `add`,
          depthScale: n
        }
      })
    }
  },
  I = {
    alcancePorDefecto: 44,
    radioPorDefecto: 26,
    frente: v,
    paso: m.paso,
    alcanza: _
  },
  L = {
    ...n,
    cast: (e, t, n, r) => y(e, t, n, r),
    bot: h(I),
    cast: S(F),
    indicator: x(I)
  };
export {
  L as
  default
};
