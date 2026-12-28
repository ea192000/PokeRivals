import { azarConSemilla as s } from "/js/arenas/common/pixels.js";
import {
  rayoAlInstante
} from "/js/effects/weather.js";
import {
  Ho as e,
  Ri as t,
  ja as n
} from "/js/rules/regions.js";
import {
  $ as r,
  gt as i,
  ht as a,
  o,
  t as c,
  vt as l,
  yt as u
} from "/js/game/curves.js";
import {
  s as d
} from "/js/engine/filter.js";
import {
  _ as f,
  f as p,
  o as m,
  t as h,
  u as g
} from "/js/game/textures.js";
import {
  n as _
} from "/js/engine/canvas-renderer.js";
import {
  v,
  y
} from "/js/game/index.js";
import {
  n as b,
  t as x
} from "/js/game/floor-shapes.js";
import {
  l as S
} from "/js/rules/rules.js";
import {
  n as C
} from "/js/game/visual-random.js";
import {
  a as w,
  o as T,
  t as E
} from "/js/game/lightning-path.js";
import {
  n as D
} from "/js/game/paralysis.js";
import {
  n as O,
  r as k
} from "/js/game/shader-mesh.js";
import {
  n as A,
  t as j
} from "/js/game/thunder-shaders.js";
import {
  n as ee
} from "/js/effects/landing.js";
import {
  t as M
} from "/js/effects/overhead-discharge.js";
import {
  a as N,
  c as P,
  l as F,
  n as I,
  o as L,
  r as R,
  t as z,
  u as B
} from "/js/effects/thunder-shared.js";
var V = {
    carga: .24,
    nube: .42,
    lider: .2,
    pasosLider: 10,
    empuje: 22,
    aturdimiento: .36
  },
  H = V.carga + V.nube,
  U = V.carga + V.nube + V.lider;

function W(e) {
  return e < V.carga ? `carga` : e < H ? `nube` : e < U ? `lider` : `golpe`
}

function G(e) {
  let t = Math.min(1, Math.max(0, e / H));
  return 1 - (1 - t) * (1 - t)
}

function K(e) {
  if (!(e > 0)) return 0;
  let t = Math.min(1, e / V.lider);
  return Math.min(1, Math.ceil(t * V.pasosLider - 1e-9) / V.pasosLider)
}

function q(e, t, n, r) {
  return L(e, t, n, r)
}
var J = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGather;
uniform float uLit;
uniform vec2 uLitPos;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 BELLY = vec3(0.13, 0.14, 0.20);
const vec3 BODY = vec3(0.27, 0.28, 0.37);
const vec3 TOP = vec3(0.52, 0.53, 0.63);
const vec3 LIT = vec3(1.00, 0.90, 0.45);
const vec3 LIT_CORE = vec3(1.00, 0.98, 0.85);

${g}

${m}

// distancia (aprox.) al borde del nubarrón: elipse ancha con bultos redondos arriba y panza más pareja
float field(vec2 p, float g) {
  vec2 q = vec2(p.x * 2.4, p.y * 1.7);
  float n = fbm(q * 1.05 + vec2(uTime * 0.12, -uTime * 0.04) + uSeed);
  float b = fbm(q * 2.4 - vec2(uTime * 0.2, 0.0) + n * 1.3 + uSeed * 0.3);
  float r = length(vec2(p.x, (p.y - 0.06) * 1.2));
  float size = mix(0.12, 0.6, g);
  float up = 1.0 - smoothstep(-0.3, 0.3, p.y);
  return r - size - (n - 0.5) * mix(0.25, 0.55, up) - (b - 0.5) * 0.2;
}

void main() {
  vec2 p = vUV;
  float g = uGather;
  // torbellino: mientras se junta, todo gira hacia adentro y se desenrolla al armarse
  float rr = length(p);
  float ang = (1.0 - g) * 2.4 * (1.0 - min(rr, 1.0)) + uTime * 0.06;
  float c = cos(ang), s = sin(ang);
  vec2 w = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  float d = field(w, g);
  // jirones: el borde se deshace con ruido fino
  float wisp = noise(w * vec2(9.0, 6.0) + vec2(uTime * 0.5, 0.0) + uSeed);
  float dens = 1.0 - smoothstep(-0.12, 0.05 + 0.04 * wisp, d + (wisp - 0.5) * 0.05);
  dens *= 1.0 - smoothstep(0.86, 1.0, max(abs(p.x), abs(p.y)));
  // volumen: la cara de arriba de cada bulto toma luz, abajo y adentro se oscurece
  float dUp = field(w + vec2(0.0, -0.06), g);
  float light = clamp((dUp - d) * 9.0, -1.0, 1.0);
  float depth = clamp(-d * 2.6, 0.0, 1.0);
  vec3 col = mix(BODY, TOP, clamp(light, 0.0, 1.0) * (1.0 - depth * 0.6));
  col = mix(col, BELLY, clamp(-light, 0.0, 1.0) * 0.8 + depth * 0.35 + smoothstep(0.0, 0.5, p.y) * 0.4);
  // luz de adentro: se filtra entre los bultos (más donde la nube es fina, en el borde)
  float dl = length((p - uLitPos) * vec2(1.0, 1.6));
  float lit = uLit * exp(-dl * 2.2);
  float thin = 1.0 - depth;
  vec3 glow = mix(LIT, LIT_CORE, clamp(lit - 0.6, 0.0, 1.0));
  col += glow * lit * (0.35 + 0.8 * thin);
  float a = dens * uAlpha * 0.97;
  // halo aditivo apenas afuera del borde cuando se ilumina
  float halo = uLit * exp(-dl * 1.6) * (1.0 - dens) * 0.25 * (1.0 - smoothstep(0.6, 1.0, rr)) * uAlpha;
  finalColor = vec4(col * a + LIT * halo, a) * uColor;
}
`,
  Y = new Uint32Array([0, 1, 2, 0, 2, 3]),
  X = class extends O {
    positions;
    constructor(e = Math.random() * 50) {
      let t = new Float32Array(8),
        n = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]);
      super(new f({
        positions: t,
        uvs: n,
        indices: Y.slice()
      }), {
        fragment: J,
        name: `storm-cloud`,
        grupo: `cloudUniforms`,
        uniforms: {
          uGather: k(0),
          uLit: k(0),
          uLitPos: {
            value: new Float32Array([0, 0]),
            type: `vec2<f32>`
          },
          uTime: k(0),
          uSeed: k(e),
          uAlpha: k(1)
        }
      }), this.positions = t
    }
    draw(e) {
      let t = e.alpha > 0 && e.gather > 0;
      if (this.mesh.visible = t, !t) return;
      let {
        x: n,
        y: r,
        halfW: i,
        halfH: a
      } = e;
      this.positions.set([n - i, r - a, n + i, r - a, n + i, r + a, n - i, r + a]), this.geometry.getBuffer(`aPosition`).update();
      let o = this.u;
      o.uGather = e.gather, o.uLit = e.lit, o.uLitPos = new Float32Array([e.litX, e.litY]), o.uTime = e.time, o.uAlpha = e.alpha
    }
  },
  Z = {
    core: 16777215,
    yellow: 16769354,
    glow: 16761370,
    leader: 16774048,
    rim: 15764490,
    flash: 16774084,
    shadow: 790300,
    ring: 16773280,
    spark: [16777215, 16773754, 16764928],
    dust: 6182995,
    cloudPuff: 1908784,
    hot: [16774870, 16757575, 14701082, 4856332],
    char: 1315864,
    ash: 3815998
  },
  Q = {
    nubeY: 100,
    nubeAncho: 3.6,
    nubeMargen: 110,
    nubeMedioAnchoMax: 300,
    nubeAltoMin: 62,
    halfLeader: 18,
    halfStroke: 50,
    core: .15,
    body: .32,
    gemelo: .5,
    subida: .12,
    arcos: .55,
    arcosGruesos: 8,
    crepitar: .22,
    rayosCrepitar: 20,
    domo: .22,
    anilloAbre: .13,
    anilloVive: .5,
    columna: .28,
    quemaAvanza: .14,
    enfria: .45,
    queda: 1.6,
    borra: 1.2,
    nubeSeVa: .7,
    parpadeo: .04
  },
  te = {
    avanza: Q.quemaAvanza,
    enfria: 1.1,
    anchos: [1.4, 1, .7],
    colores: Z
  },
  ne = Q.queda + Q.borra,
  re = class {
    ctx;
    regla;
    caster;
    target;
    radio;
    rng;
    soltarOyente;
    ahogada = !1;
    trunk;
    twin;
    branches;
    cloud;
    scorch;
    floorG = new _;
    arcsG = new _;
    groundGlow;
    dome;
    column;
    trazas;
    golpes;
    finDescargas;
    topX;
    casterArcs = [];
    cloudArcs = [];
    floorArcs = [];
    crackle = [];
    streamers = [];
    flickerAt = 0;
    cloudLit = 0;
    cloudLitAt = {
      x: 0,
      y: 0
    };
    t = 0;
    reGolpe = 1;
    acc = {
      cloud: 0,
      spark: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.target = t.target, this.radio = t.radio;
      let n = Math.floor(Math.random() * 1e9);
      this.rng = s(n ^ 739982445);
      let r = T(s(n)),
        i = T(s(n + 7));
      this.trunk = new j([r.tronco]), this.twin = new j([i.tronco]), this.branches = new j([...r.ramas, ...i.ramas.filter(e => e.nivel === 1)]), this.topX = r.tronco.points[0]?.x ?? 0, this.trazas = w(s(n + 1), this.radio), this.golpes = F(s(n + 2)), this.finDescargas = B(this.golpes), this.scorch = new A(n % 1e3 / 20), this.cloud = new X(n % 977 / 19);
      let a = h();
      this.groundGlow = new d(a.glow), this.dome = new d(a.glow), this.column = new d(a.glow);
      for (let e of [this.groundGlow, this.dome, this.column]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.groundGlow.tint = Z.glow, this.dome.tint = Z.yellow, this.dome.anchor.set(.5, .62), this.column.tint = Z.leader, this.column.anchor.set(.5, 1), e.fx.floor.addChild(this.scorch.mesh, this.floorG), e.fx.world.addChild(this.cloud.mesh, this.column, this.branches.mesh, this.twin.mesh, this.trunk.mesh, this.arcsG, this.groundGlow, this.dome), this.soltarOyente = l(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` ? this.onStrike() : e.nombre === `ahogo` && (this.ahogada = !0))
      })
    }
    update(e) {
      if (this.ahogada) return !0;
      this.t += e;
      let t = this.regla.fase;
      if (t === `ahogo`) return !0;
      let r = n(this.target.x, this.target.z, this.ctx.fx.camX),
        i = Q.nubeY,
        a = Math.max(40, r.sy - i);
      if (this.floorG.clear(), this.arcsG.clear(), this.flicker(t, r, a), t !== `golpe`) return this.drawWarning(t, e, r, a), !1;
      let o = this.t - (this.regla.instantaneo ? 0 : U);
      return this.checkRestrikes(o, r), this.drawStrike(o, r, a, e), o >= ne
    }
    destroy() {
      this.soltarOyente(), this.trunk.destroy(), this.twin.destroy(), this.branches.destroy(), this.cloud.destroy(), this.scorch.destroy(), this.floorG.destroy(), this.arcsG.destroy(), this.groundGlow.destroy(), this.dome.destroy(), this.column.destroy()
    }
    drawWarning(e, t, n, r) {
      let i = G(this.t);
      e === `carga` && this.drawCharge(t), e !== `carga` && this.drawUpBolt(this.t - V.carga), this.cloudLit = Math.max(0, this.cloudLit - t * 9), this.rng() < t * (4 + 14 * i) && (this.cloudLit = .5 + this.rng() * .6, this.cloudLitAt = {
        x: (this.rng() - .5) * 1.1,
        y: (this.rng() - .3) * .6
      }), this.drawCloud(n, r, i, this.cloudLit, 1);
      for (let e of this.cloudArcs) this.strokeArc(e, 2.2 * n.scale, this.cloudLit * .9);
      if (this.emitCloudPuffs(t, n, r, 1 - i * .6), this.drawTelegraph(n, e === `carga` ? i * .4 : e === `nube` ? .4 + .4 * i : 1), e === `lider`) {
        let e = K(this.t - H);
        this.drawStreamers(n, e);
        let t = .75 + .25 * this.rng(),
          i = Q.halfLeader * n.scale,
          a = {
            core: Q.core,
            body: Q.body * .75
          };
        this.trunk.draw({
          x: n.sx,
          y: n.sy,
          height: r,
          half: i,
          ...a,
          progress: e,
          leader: t,
          stroke: 0,
          after: 0
        }), this.twin.draw({
          x: n.sx,
          y: n.sy,
          height: r,
          half: i * Q.gemelo,
          ...a,
          progress: e * .9,
          leader: t * .6,
          stroke: 0,
          after: 0
        }), this.branches.draw({
          x: n.sx,
          y: n.sy,
          height: r,
          half: i,
          ...a,
          progress: e,
          leader: t * .8,
          stroke: 0,
          after: 0
        })
      }
    }
    drawTelegraph(e, t) {
      let n = this.ctx.fx.camX,
        r = .35 + .45 * Math.abs(Math.sin(this.t * (14 + 18 * t))) * t;
      x(this.floorG, this.target, this.radio, n, Z.shadow, .08 + .26 * t), x(this.floorG, this.target, this.radio, n, Z.ring, .03 + .06 * t * this.cloudLit), b(this.floorG, this.target, this.radio, n, {
        width: 2 * e.scale,
        color: Z.ring,
        alpha: r
      })
    }
    onStrike() {
      let e = n(this.target.x, this.target.z, this.ctx.fx.camX),
        t = this.regla.pego;
      this.ctx.fx.flash(Z.flash, .45, .22), this.ctx.fx.shake(t ? 16 : 13, .48), this.burstSparks(e, 1.5), this.burstRim(e);
      let r = h(),
        i = e.scale;
      this.ctx.fx.smoke.burst(22, () => {
        let t = Math.random() * Math.PI * 2,
          n = (35 + Math.random() * 60) * i;
        return {
          texture: r.puff,
          x: e.sx + Math.cos(t) * this.radio * .35 * i,
          y: e.sy - 2 * i,
          vx: Math.cos(t) * n,
          vy: -(20 + Math.random() * 36) * i,
          drag: 1.2,
          life: 1 + Math.random() * .7,
          scaleFrom: .3 * i,
          scaleTo: 1 * i,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Z.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2
        }
      })
    }
    checkRestrikes(e, t) {
      let n = this.golpes[this.reGolpe];
      !n || e < n.t || (this.reGolpe += 1, this.ctx.fx.flash(Z.flash, .35 * n.brillo, .08), this.ctx.fx.shake(4, .1), this.burstSparks(t, n.brillo * .6))
    }
    drawStrike(e, t, n, r) {
      let i = Q,
        a = t.scale,
        s = P(e, this.golpes),
        l = e - this.finDescargas,
        u = l <= 0 ? .85 : .85 * c(1 - l / (N.persistencia * 1.2)),
        d = i.halfLeader * a + (i.halfStroke - i.halfLeader) * a * Math.min(1, s * 1.4),
        f = {
          core: i.core + .04 * s,
          body: i.body
        };
      this.trunk.draw({
        x: t.sx,
        y: t.sy,
        height: n,
        half: d,
        ...f,
        progress: 1,
        leader: 0,
        stroke: s,
        after: u
      }), this.twin.draw({
        x: t.sx,
        y: t.sy,
        height: n,
        half: d * i.gemelo,
        ...f,
        progress: 1,
        leader: 0,
        stroke: s * .7,
        after: u * .6
      });
      let p = e < .06 ? s * .6 : 0;
      this.branches.draw({
        x: t.sx,
        y: t.sy,
        height: n,
        half: d * .8,
        core: i.core,
        body: i.body,
        progress: 1,
        leader: 0,
        stroke: p,
        after: u * .35 * c(1 - e / .3)
      });
      let m = c((e - .15) / i.nubeSeVa);
      this.drawCloud(t, n, 1 + m * .15, Math.max(s * 1.6, .3 * u), 1 - m), this.emitCloudPuffs(r, t, n, c(1 - e / .5));
      let h = c(1 - e / i.columna);
      this.column.visible = h > .02 || s > .05, this.column.position.set(t.sx + this.topX * n * .3, t.sy), this.column.scale.set(this.radio * 1.6 * a / 128, n * 1.25 / 128), this.column.alpha = Math.min(.75, Math.max(h * h, s * .5)), this.groundGlow.visible = s > .02, this.groundGlow.position.set(t.sx, t.sy - 4 * a), this.groundGlow.scale.set(this.radio * 2.6 * a / 128 * (.8 + s), this.radio * 1.3 * a / 128 * (.8 + s)), this.groundGlow.alpha = Math.min(1, s * 1.2), this.drawDome(e, t, s);
      let g = Math.exp(-e / i.enfria),
        _ = e <= i.queda ? 0 : c((e - i.queda) / i.borra);
      if (this.scorch.draw({
          center: this.target,
          radio: this.radio,
          camX: this.ctx.fx.camX,
          heat: g,
          ring: c(1 - e / i.anilloVive) * (.7 + .6 * Math.min(1, s * 2)),
          ringR: this.radio * o(e / i.anilloAbre),
          flash: s,
          fade: _,
          alpha: 1
        }), this.drawLichtenberg(e, a, s, _), e < i.crepitar)
        for (let t of this.crackle) this.strokeArc(t, 1.8 * a, 1 - e / i.crepitar);
      if (e < i.arcos) {
        let t = Math.max(s, .75 * (1 - e / i.arcos));
        if (t > .02)
          for (let e of this.floorArcs) this.strokeArc(e, 5 * a, t)
      }
      e < .7 && this.emitCrackle(r, t, 1 - e / .7)
    }
    nubeMedioAncho(e) {
      let t = Q;
      return Math.min(t.nubeMedioAnchoMax, Math.max(130, Math.min(this.radio * t.nubeAncho, this.radio + t.nubeMargen) * e))
    }
    drawCloud(e, t, n, r, i) {
      let a = e.scale,
        o = Q,
        s = this.nubeMedioAncho(a);
      this.cloud.draw({
        x: e.sx + this.topX * t,
        y: o.nubeY - 22,
        halfW: s,
        halfH: Math.max(o.nubeAltoMin, s * .34),
        gather: Math.min(1, n),
        lit: r,
        litX: this.cloudLitAt.x,
        litY: this.cloudLitAt.y,
        time: this.t,
        alpha: i
      })
    }
    drawCharge(e) {
      let t = this.caster,
        n = t.depthScale;
      for (let e of this.casterArcs) this.strokeArc(e, 2.6 * n, .95);
      this.emitBodySparks(e, t, 50)
    }
    drawUpBolt(e) {
      if (e > Q.subida) return;
      let t = 1 - e / Q.subida,
        n = this.caster,
        r = D(n),
        i = {
          x: r.x,
          y: r.y - r.hh
        },
        a = E(this.rng, i, {
          x: i.x + (this.rng() - .5) * 50,
          y: Q.nubeY
        }, 12, 4);
      this.strokeArc(a, 4 * n.depthScale, t)
    }
    drawStreamers(e, t) {
      let n = c((t - .4) / .6);
      if (!(n <= 0))
        for (let t of this.streamers) {
          let r = Math.max(2, Math.ceil(t.length * n));
          this.strokeArc(t.slice(0, r), 2.6 * e.scale, .5 + .5 * n, Z.leader)
        }
    }
    drawLichtenberg(e, t, n, r) {
      I(this.floorG, this.trazas, this.target, this.radio, this.ctx.fx.camX, t, {
        e,
        stroke: n,
        fade: r
      }, te)
    }
    drawDome(e, t, n) {
      z(this.dome, t, this.radio, e, n, {
        domo: Q.domo,
        crece: .1,
        aspecto: .75,
        alfaMax: .75
      })
    }
    strokeArc(e, t, n, r = Z.yellow) {
      R(this.arcsG, e, t, n, r, Z)
    }
    emitCloudPuffs(e, t, n, r) {
      if (r <= 0) return;
      let i = h(),
        a = t.scale,
        o = t.sx + this.topX * n,
        s = this.nubeMedioAncho(a) * 1.3;
      for (this.acc.cloud += e * 26 * r; this.acc.cloud >= 1;) {
        --this.acc.cloud;
        let e = Math.random() < .5 ? -1 : 1,
          t = o + e * s * (.7 + Math.random() * .4),
          n = Q.nubeY - 20 + Math.random() * 40,
          r = .9 + Math.random() * .4;
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: t,
          y: n,
          vx: (o - t) / r * .8,
          vy: (Math.random() - .5) * 10,
          drag: .4,
          life: r,
          scaleFrom: .5 * a,
          scaleTo: 1.1 * a,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Z.cloudPuff,
          rotation: Math.random() * 6.28,
          rotationSpeed: e * 1.4,
          depthScale: a
        })
      }
    }
    emitBodySparks(e, t, n) {
      let r = h(),
        i = t.depthScale,
        a = D(t);
      for (this.acc.spark += e * n; this.acc.spark >= 1;) {
        --this.acc.spark;
        let e = Math.random() * Math.PI * 2,
          t = (50 + Math.random() * 80) * i;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: a.x + Math.cos(e) * a.hw,
          y: a.y + Math.sin(e) * a.hh,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 3,
          life: .16 + Math.random() * .1,
          scaleFrom: .18 * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: C(Z.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7,
          depthScale: i
        })
      }
    }
    burstSparks(e, t) {
      let r = h(),
        i = e.scale;
      this.ctx.fx.particles.burst(Math.round(90 * t), () => {
        let n = -Math.PI / 2 + (Math.random() - .5) * 2.9,
          a = (180 + Math.random() * 360) * i * (.6 + .4 * Math.min(1, t));
        return {
          texture: r.streak,
          x: e.sx + (Math.random() - .5) * 14 * i,
          y: e.sy - 2 * i,
          vx: Math.cos(n) * a,
          vy: Math.sin(n) * a,
          gravity: 700 * i,
          drag: .6,
          life: .4 + Math.random() * .5,
          scaleFrom: .36 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: .2,
          tint: C(Z.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .8
        }
      }), this.ctx.fx.particles.burst(Math.round(26 * t), () => {
        let e = Math.random() * Math.PI * 2,
          t = Math.sqrt(Math.random()) * this.radio * .9,
          a = n(this.target.x + Math.cos(e) * t, this.target.z + Math.sin(e) * t, this.ctx.fx.camX);
        return {
          texture: r.glow,
          x: a.sx,
          y: a.sy - Math.random() * 8 * i,
          life: .16 + Math.random() * .16,
          scaleFrom: .4 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Z.yellow,
          blend: `add`
        }
      })
    }
    burstRim(e) {
      let t = h(),
        r = e.scale,
        i = this.ctx.fx.camX;
      this.ctx.fx.particles.burst(40, () => {
        let a = Math.random() * Math.PI * 2,
          o = n(this.target.x + Math.cos(a) * this.radio, this.target.z + Math.sin(a) * this.radio, i),
          s = o.sx - e.sx,
          c = o.sy - e.sy,
          l = Math.hypot(s, c) || 1,
          u = (100 + Math.random() * 140) * r;
        return {
          texture: t.streak,
          x: o.sx,
          y: o.sy,
          vx: s / l * u,
          vy: c / l * u * .5 - (70 + Math.random() * 90) * r,
          gravity: 500 * r,
          drag: 1.2,
          life: .24 + Math.random() * .22,
          scaleFrom: .24 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: C(Z.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7
        }
      })
    }
    emitCrackle(e, t, r) {
      let i = h(),
        a = t.scale;
      for (this.acc.spark += e * 60 * r; this.acc.spark >= 1;) {
        --this.acc.spark;
        let e = Math.random() * Math.PI * 2,
          t = Math.sqrt(Math.random()) * this.radio * .9,
          r = n(this.target.x + Math.cos(e) * t, this.target.z + Math.sin(e) * t, this.ctx.fx.camX),
          o = -Math.PI / 2 + (Math.random() - .5) * 1.6,
          s = (40 + Math.random() * 100) * a;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: r.sx,
          y: r.sy,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s,
          gravity: 400 * a,
          drag: 1,
          life: .15 + Math.random() * .15,
          scaleFrom: .13 * a,
          scaleTo: .03 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: C(Z.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .6
        })
      }
    }
    flicker(e, t, r) {
      if (this.t < this.flickerAt) return;
      this.flickerAt = this.t + Q.parpadeo;
      let i = this.rng,
        a = t.scale;
      if (e === `carga`) {
        let e = D(this.caster),
          t = () => {
            let t = i() * Math.PI * 2;
            return {
              x: e.x + Math.cos(t) * e.hw,
              y: e.y + Math.sin(t) * e.hh
            }
          };
        this.casterArcs = [0, 1, 2, 3].map(() => E(i, t(), t(), e.hh * .25, 3))
      }
      if (e === `nube` || e === `lider`) {
        let e = this.nubeMedioAncho(a),
          n = t.sx + this.topX * r,
          o = Q.nubeY,
          s = this.cloudLit > .3 ? 2 : 0;
        this.cloudArcs = [];
        for (let t = 0; t < s; t++) {
          let t = n + (this.cloudLitAt.x + (i() - .5) * .4) * e * .8,
            r = t + (i() - .5) * e * .7;
          this.cloudArcs.push(E(i, {
            x: t,
            y: o - 6 + i() * 10
          }, {
            x: r,
            y: o + i() * 14
          }, 8 * a, 3))
        }
      }
      if (e === `lider`) {
        let e = [{
          x: 0,
          z: 0
        }, ...[0, 1, 2, 3].map(() => {
          let e = i() * Math.PI * 2,
            t = (.35 + i() * .55) * this.radio;
          return {
            x: Math.cos(e) * t,
            z: Math.sin(e) * t
          }
        })];
        this.streamers = e.map((e, t) => {
          let r = n(this.target.x + e.x, this.target.z + e.z, this.ctx.fx.camX),
            o = (t === 0 ? 44 : 18 + i() * 14) * a;
          return E(i, {
            x: r.sx,
            y: r.sy
          }, {
            x: r.sx + (i() - .5) * 10 * a,
            y: r.sy - o
          }, 4 * a, 3)
        })
      }
      e === `golpe` && this.flickerExplosion(i)
    }
    flickerExplosion(e) {
      let t = this.ctx.fx.camX,
        r = n(this.target.x, this.target.z, t).scale,
        i = (i, a, o, s, c) => {
          let l = n(this.target.x + Math.cos(i) * a, this.target.z + Math.sin(i) * a, t),
            u = n(this.target.x + Math.cos(i) * o, this.target.z + Math.sin(i) * o, t),
            d = E(e, {
              x: l.sx,
              y: l.sy
            }, {
              x: u.sx,
              y: u.sy
            }, s * r, 3);
          return d.map((e, t) => ({
            x: e.x,
            y: e.y - Math.sin(Math.PI * t / (d.length - 1)) * c * r
          }))
        },
        a = Q.arcosGruesos,
        o = e() * Math.PI * 2;
      this.floorArcs = [];
      for (let t = 0; t < a; t++) {
        let n = o + t / a * Math.PI * 2 + (e() - .5) * .4;
        this.floorArcs.push(i(n, this.radio * .06, this.radio, 8, 10 + e() * 12));
        let r = n + (e() < .5 ? -1 : 1) * (.25 + e() * .3);
        this.floorArcs.push(i(r, this.radio * .4, this.radio * (.75 + e() * .25), 4, 4 + e() * 5))
      }
      this.crackle = [];
      for (let t = 0; t < Q.rayosCrepitar; t++) {
        let t = e() * Math.PI * 2;
        this.crackle.push(i(t, this.radio * .05, this.radio * (.5 + e() * .5), 3, 1))
      }
    }
  },
  ie = class {
    id = a();
    caster;
    move;
    target;
    radio;
    fase = `carga`;
    t = 0;
    pego = !1;
    ctx;
    hitsAtStart;
    descargaSonada = !1;
    suelto = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.instantaneo = rayoAlInstante(e) || !!(e.fx && e.fx.climaId === `lluvia` && !e.__aclimatado), this.instantaneo && (this.t = U, this.fase = `golpe`), this.caster = t, this.move = n, this.target = r, this.radio = n.radio ?? 85, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), y(e).add(this)
    }
    amenazaPara(e, n = 0) {
      if (this.fase === `golpe` || this.fase === `ahogo` || !r(this.ctx, this.caster).includes(e)) return null;
      let i = v(this.target, this.radio + n, e.pos, t(this.caster.pos, this.target));
      return i ? {
        salidas: i,
        falta: Math.max(0, U - this.t)
      } : null
    }
    update(e) {
      this.instantaneo && (this.t = Math.max(this.t, U));
      let pr = !this.instantaneo && W(this.t) !== `golpe` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move && this.move.id) || 1 : 1;
      this.t += e * pr;
      let t = W(this.t);
      return !this.caster.isAlive || t === `carga` && this.caster.hitsTaken > this.hitsAtStart ? this.ahogar() : (this.fase = t, t === `golpe` ? (this.strike(), !0) : (t !== `carga` && !this.descargaSonada && (this.descargaSonada = !0, this.caster.playOnce(`Shock`, `Shoot`, `Attack`)), this.t >= H && this.soltar(), !1))
    }
    destroy() {
      y(this.ctx).delete(this), this.soltar()
    }
    strike() {
      this.pego = M(this.ctx, this.caster, this.move, this.target, {
        alcanza: e => q(this.target, this.radio, e.pos, e.estado),
        empuje: V.empuje,
        aturdimiento: V.aturdimiento
      }), this.soltar(), this.emitirFase(`golpe`, this.target)
    }
    ahogar() {
      return this.fase = `ahogo`, this.emitirFase(`ahogo`), this.soltar(), !0
    }
    emitirFase(e, t) {
      u(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        en: t
      })
    }
    soltar() {
      this.suelto || (this.suelto = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  };

function $(e, t, n, r, a) {
  let o = new ie(e, t, n, S(e, t, r, p(n)));
  return a?.(o), i(e).add(o), !0
}
var ae = {
  ...e,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= p(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new re(e, t))),
  indicator: ee(`proyectil`, 26, p)
};
export {
  ae as
  default, X as StormCloud
};
