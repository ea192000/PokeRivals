import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  Br as n,
  Pi as r,
  Ui as i,
  Xi as a,
  Yn as o,
  ja as s,
  uo as c,
  zi as l,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as u,
  gt as d,
  ht as f,
  l as p,
  o as m,
  v as h,
  vt as g,
  yt as _
} from "/js/game/curves.js";
import {
  _ as v,
  d as y,
  g as b,
  l as x,
  p as S,
  t as C,
  u as w
} from "/js/game/textures.js";
import {
  g as T,
  h as E,
  y as D
} from "/js/game/index.js";
import {
  l as O
} from "/js/game/indicator-shapes.js";
import {
  n as k
} from "/js/game/visual-random.js";
import {
  t as A
} from "/js/game/ice-shards.js";
import {
  n as j
} from "/js/game/water-puddle.js";
import {
  e as M
} from "/js/effects/slow-down.js";
var N = {
    carga: r.corto,
    inicio: 14,
    expansion: .28,
    recupera: .14,
    arco: 69 * Math.PI / 180,
    empuje: 22,
    aturdimiento: c.hitStun,
    contacto: `proyectil`,
    // Official: −1 Speed stage (stats rework 12/12/2026; it was "60% of its speed")
    ralentiza: {
      etapas: 1,
      // Stage rebalance (12/12/2026): standard medium duration (it was 2 s)
      segundos: PRdur.media
    }
  },
  P = N.carga + N.expansion + N.recupera;

function F(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / N.expansion);
  return N.inicio + (t - N.inicio) * (1 - (1 - n) * (1 - n))
}

function I(e, t, r, i) {
  return n(e, t, r, i, N.arco)
}

function L(e, t, n, r, a) {
  return i(N.contacto, r) > 0 && I(e, t, n, a)
}
var R = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uGrid;     // medio lado de la grilla (mundo), centrada en el lanzador
uniform vec2 uDir;
uniform float uArco;
uniform float uR;
uniform float uCharge;   // 0..1 aviso
uniform float uFront;    // radio del frente (mundo); < 0 sin soplar todavía
uniform float uWind;     // 0..1 cuánto sopla (las vetas)
uniform float uMelt;     // 0..1 la escarcha se derrite
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 PLATE = vec3(0.86, 0.96, 1.00);
const vec3 PLATE_DEEP = vec3(0.48, 0.76, 1.00);
const vec3 RIM = vec3(0.30, 0.58, 0.94);
const vec3 WHITE = vec3(1.0);
const vec3 COLD = vec3(0.55, 0.85, 1.00);

${w}

${x}
// crestas: 1 en la línea donde el ruido cruza el medio (las nervaduras de un helecho de escarcha)
float ridge(vec2 p) {
  return 1.0 - abs(2.0 * fbm(p) - 1.0);
}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(uDir.x * wp.y - uDir.y * wp.x, dot(uDir, wp));
  float da = abs(ang) - uArco * 0.5;
  float sdA = d * sin(clamp(da, -1.5707, 1.5707));
  float nz = fbm(wp * 0.06 + uSeed + vec2(uTime * 0.4, -uTime * 0.25));
  // el cono: se abre un poco más allá del radio de las reglas y el borde se come con ruido
  float sd = max(sdA, d - uR * 1.04);
  float mask = 1.0 - smoothstep(-14.0, 4.0, sd + (nz - 0.5) * 14.0);
  mask *= smoothstep(0.0, 14.0, d + 2.0);
  mask *= 1.0 - smoothstep(0.84, 0.98, max(abs(vUV.x), abs(vUV.y)));
  float k = clamp(d / uR, 0.0, 1.0);

  // aviso: luz fría que late y ondas finas que se meten hacia el lanzador (el aire se lo lleva)
  float fine = pow(0.5 + 0.5 * sin(d * 0.35 + uTime * 26.0 + nz * 4.0), 4.0);
  float warn = uCharge * (0.12 + 0.08 * sin(uTime * 22.0) + 0.3 * fine * (0.3 + 0.7 * k));

  // el frente: banda blanca rota en jirones
  float front = 0.0;
  float cover = 0.0;
  if (uFront >= 0.0) {
    float shred = fbm(vec2(ang * 6.0 + uSeed, d * 0.05 - uTime * 4.0));
    float w = 7.0 + uFront * 0.06;
    float x = (d - uFront + (shred - 0.5) * 10.0) / w;
    front = exp(-x * x) * (0.4 + 0.6 * shred) * uWind;
    cover = smoothstep(-2.0, 10.0, uFront - d + (nz - 0.5) * 16.0);
  }

  // vetas de viento que corren hacia afuera detrás del frente
  float streak = pow(fbm(vec2(ang * 11.0 + uSeed * 1.7, d * 0.035 - uTime * 7.0)), 3.0) * 2.2;
  streak *= cover * uWind * (0.4 + 0.6 * k);

  // escarcha: helechos de hielo en dos escalas, más densa cerca del lanzador, que se derrite a parches
  vec2 fp = wp + vec2(uSeed * 13.0);
  float fern = pow(ridge(fp * 0.085), 7.0) + 0.6 * pow(ridge(fp * 0.19 + 4.0), 9.0) + 0.35 * pow(ridge(fp * 0.42 + 8.0), 10.0);
  float frostBase = 0.28 + 0.55 * (1.0 - k * 0.6);
  float meltN = fbm(wp * 0.05 + uSeed * 3.0);
  float alive = smoothstep(uMelt * 1.15 - 0.1, uMelt * 1.15 + 0.05, meltN);
  float frost = cover * alive * clamp(0.3 + frostBase * 0.3 + fern * 0.8, 0.0, 1.0);
  // destellos que titilan sobre las nervaduras
  float tw = pow(max(0.0, sin(uTime * 9.0 + hash(floor(fp * 0.25)) * 40.0)), 12.0);
  float star = step(0.93, hash(floor(fp * 0.25) + uSeed)) * tw * frost;

  vec3 frostCol = mix(PLATE_DEEP, PLATE, clamp(fern * 1.4, 0.0, 1.0));
  frostCol = mix(RIM, frostCol, smoothstep(0.0, 0.35, cover * alive));
  float aF = frost * 0.88;
  float aS = streak * 0.45;
  float aW = clamp(front, 0.0, 1.0) * 0.9;
  float aWarn = warn * 0.7;
  vec3 rgb = frostCol * aF + WHITE * aS * (1.0 - aF) + WHITE * aW + COLD * aWarn + WHITE * star * 0.9;
  float a = clamp(aF + aS * (1.0 - aF) + aW + aWarn, 0.0, 0.95);
  finalColor = vec4(rgb, a) * mask * uAlpha * uColor;
}
`,
  z = 26;

function B(e) {
  return e * 1.2 + 12
}
var V = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = j({
        x: 0,
        z: 0
      }, 1, 0, z);
      this.geometry = new v({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: y,
          fragment: R,
          name: `icy-wind-floor`
        },
        resources: {
          frostFanUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrid: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uArco: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 1,
              type: `f32`
            },
            uCharge: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: -1,
              type: `f32`
            },
            uWind: {
              value: 0,
              type: `f32`
            },
            uMelt: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.frostFanUniforms.uniforms, this.mesh = new b({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      let n = B(e.radio);
      this.geometry.positions = j(e.origen, n, e.camX, z).positions;
      let r = this.u;
      r.uTime = e.time, r.uGrid = n, r.uDir[0] = e.dir.x, r.uDir[1] = e.dir.z, r.uArco = e.arco, r.uR = e.radio, r.uCharge = e.charge, r.uFront = e.front, r.uWind = e.wind, r.uMelt = e.melt, r.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  H = {
    meltFrom: .7,
    melt: .9,
    windFade: .35
  },
  U = {
    gather: 90,
    gust: 420,
    mist: 110,
    chill: 40
  },
  W = class {
    ctx;
    caster;
    origen;
    dir;
    radio;
    floor = new V;
    helados = [];
    acc = {
      gather: 0,
      gust: 0,
      mist: 0,
      chill: 0
    };
    soltarOyente;
    t = 0;
    estado = `aviso`;
    constructor(e, t) {
      this.ctx = e, this.caster = t.caster, this.origen = t.origen, this.dir = t.dir, this.radio = t.radio, e.fx.floor.addChild(this.floor.mesh), this.caster.flashTint(13627391, N.carga), this.soltarOyente = g(e).escuchar(e => this.alEmitir(e, t.id))
    }
    update(e) {
      switch (this.t += e, this.estado) {
        case `aviso`:
          return this.updateCharge(e), !1;
        case `soplo`:
          return this.updateBlown(e);
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.floor.destroy()
    }
    alEmitir(e, t) {
      if (e.tipo === `fase` && e.proceso === t) switch (e.nombre) {
        case `suelta`:
          this.estado = `soplo`, this.alSoplar();
          return;
        case `golpe`:
          e.a && this.alAlcanzar(e.a, e.t);
          return;
        case `ahogo`:
          this.estado = `cancelada`, this.alAhogar();
          return
      }
    }
    updateCharge(e) {
      let t = p(this.t, 0, N.carga);
      this.drawFloor(m(Math.min(1, t * 1.4)), -1, 0, 0), this.emitGather(e, t)
    }
    alSoplar() {
      this.ctx.fx.flash(15005439, .07, .14), this.ctx.fx.shake(3, .2), this.burstAtMouth()
    }
    updateBlown(e) {
      let t = this.t - N.carga,
        n = F(t, this.radio),
        r = 1 - p(t, N.expansion, N.expansion + H.windFade),
        i = p(t, H.meltFrom, H.meltFrom + H.melt);
      this.drawFloor(0, n, r, i), r > 0 && this.emitGust(e, n, r), this.updateChill(e);
      let a = i >= 1,
        o = this.helados.every(e => this.t >= e.hasta || !e.actor.isAlive);
      return a && o
    }
    alAlcanzar(e, t) {
      this.frostBurst(e), this.helados.push({
        actor: e,
        hasta: t + N.ralentiza.segundos
      })
    }
    drawFloor(e, t, n, r) {
      this.floor.draw({
        origen: this.origen,
        dir: this.dir,
        arco: N.arco,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        charge: e,
        front: t,
        wind: n,
        melt: r,
        alpha: 1
      })
    }
    screenAxis() {
      let e = s(this.origen.x, this.origen.z, this.ctx.fx.camX),
        t = s(this.origen.x + this.dir.x * 10, this.origen.z + this.dir.z * 10, this.ctx.fx.camX),
        n = t.sx - e.sx,
        r = t.sy - e.sy,
        i = Math.hypot(n, r) || 1;
      return {
        x: n / i,
        y: r / i
      }
    }
    emitGather(e, t) {
      let n = C(),
        r = this.caster.bodyScreenPoint,
        i = this.caster.depthScale,
        a = this.screenAxis();
      for (this.acc.gather += e * U.gather * (.5 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.atan2(a.y, a.x) + (Math.random() - .5) * 2.2,
          t = (34 + Math.random() * 30) * i,
          o = .16 + Math.random() * .08,
          s = Math.random() < .45,
          c = r.x + Math.cos(e) * t,
          l = r.y + Math.sin(e) * t * .7;
        this.ctx.fx.particles.spawn({
          texture: s ? n.puff : n.streak,
          x: c,
          y: l,
          vx: (r.x - c) / o,
          vy: (r.y - l) / o,
          life: o,
          scaleFrom: (s ? .3 : .22) * i,
          scaleTo: (s ? .1 : .06) * i,
          alphaFrom: .2,
          alphaTo: .9,
          tint: s ? A.mist : 16777215,
          faceVelocity: !s,
          stretch: s ? 1 : 1.6,
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
    burstAtMouth() {
      let e = C(),
        t = this.caster.bodyScreenPoint,
        n = this.caster.depthScale,
        r = this.screenAxis();
      this.ctx.fx.particles.spawn({
        texture: e.ring,
        x: t.x + r.x * 10 * n,
        y: t.y + r.y * 10 * n,
        life: .22,
        scaleFrom: .15 * n,
        scaleTo: .9 * n,
        alphaFrom: .85,
        alphaTo: 0,
        tint: A.light,
        depthScale: n
      }), this.ctx.fx.particles.spawn({
        texture: e.glow,
        x: t.x,
        y: t.y,
        life: .2,
        scaleFrom: .35 * n,
        scaleTo: .7 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: n
      });
      let i = Math.atan2(r.y, r.x);
      this.ctx.fx.particles.burst(34, r => {
        let a = i + (Math.random() - .5) * N.arco,
          o = (300 + Math.random() * 360) * n,
          s = r % 3 == 0;
        return {
          texture: s ? e.disc : e.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .8,
          drag: 2.6,
          life: .3 + Math.random() * .2,
          scaleFrom: (s ? .06 : .36) * n,
          scaleTo: (s ? .04 : .08) * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: s || Math.random() < .5 ? 16777215 : A.light,
          faceVelocity: !s,
          stretch: s ? 1 : 2.6,
          depthScale: n
        }
      })
    }
    emitGust(e, t, n) {
      let r = C(),
        i = this.ctx.fx.camX,
        a = Math.atan2(this.dir.z, this.dir.x);
      for (this.acc.gust += e * U.gust * n; this.acc.gust >= 1;) {
        --this.acc.gust;
        let e = a + (Math.random() - .5) * N.arco * .95,
          n = Math.max(10, t * (.35 + .65 * Math.random())),
          o = {
            x: this.origen.x + Math.cos(e) * n,
            z: this.origen.z + Math.sin(e) * n
          },
          c = {
            x: o.x + Math.cos(e) * 12,
            z: o.z + Math.sin(e) * 12
          },
          l = s(o.x, o.z, i),
          u = s(c.x, c.z, i),
          d = l.scale,
          f = (u.sx - l.sx) / 12,
          p = (u.sy - l.sy) / 12,
          m = 420 + Math.random() * 380,
          h = (4 + Math.random() * 30) * d,
          g = Math.random() < .4;
        this.ctx.fx.particles.spawn({
          texture: g ? r.disc : r.streak,
          x: l.sx,
          y: l.sy - h,
          vx: f * m,
          vy: p * m - (g ? 20 * d : 0),
          drag: g ? 1.2 : 2.2,
          life: .16 + Math.random() * .16,
          scaleFrom: (g ? .035 + Math.random() * .03 : .3) * d,
          scaleTo: (g ? .02 : .06) * d,
          alphaFrom: g ? 1 : .75,
          alphaTo: 0,
          tint: g || Math.random() < .6 ? 16777215 : A.light,
          faceVelocity: !g,
          stretch: g ? 1 : 2.8,
          depthScale: d
        })
      }
      for (this.acc.mist += e * U.mist * n; this.acc.mist >= 1;) {
        --this.acc.mist;
        let e = a + (Math.random() - .5) * N.arco * .9,
          n = Math.max(14, t - Math.random() * 14),
          o = s(this.origen.x + Math.cos(e) * n, this.origen.z + Math.sin(e) * n, i),
          c = o.scale,
          l = s(this.origen.x + Math.cos(e) * (n + 10), this.origen.z + Math.sin(e) * (n + 10), i);
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: o.sx,
          y: o.sy - (2 + Math.random() * 14) * c,
          vx: (l.sx - o.sx) * 9,
          vy: (l.sy - o.sy) * 9 - 10 * c,
          drag: 2.4,
          life: .35 + Math.random() * .25,
          scaleFrom: (.28 + Math.random() * .2) * c,
          scaleTo: (.7 + Math.random() * .3) * c,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .6 ? 16777215 : A.mist,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: c
        })
      }
    }
    frostBurst(e) {
      e.reproject();
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = C();
      e.flashTint(12118271, .3), this.ctx.fx.shake(3.5, .14), this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .24,
        scaleFrom: .3 * n,
        scaleTo: .6 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: A.light,
        blend: `add`,
        depthScale: n
      });
      let i = this.screenAxis();
      this.ctx.fx.particles.burst(22, e => {
        let a = Math.atan2(i.y, i.x) + (Math.random() - .5) * 2.6,
          o = (90 + Math.random() * 200) * n,
          s = e % 2 == 0;
        return {
          texture: s ? r.spark : r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .8 - 30 * n,
          drag: 3,
          life: .25 + Math.random() * .2,
          scaleFrom: (s ? .14 : .26) * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: s ? 16777215 : A.light,
          faceVelocity: !s,
          stretch: s ? 1 : 2,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(8, () => ({
        texture: r.puff,
        x: t.x + (Math.random() - .5) * 20 * n,
        y: t.y + (Math.random() - .5) * 16 * n,
        vx: i.x * 60 * n,
        vy: i.y * 40 * n - 10 * n,
        drag: 2,
        life: .45 + Math.random() * .2,
        scaleFrom: .3 * n,
        scaleTo: .7 * n,
        alphaFrom: .65,
        alphaTo: 0,
        tint: A.mist,
        rotation: Math.random() * 6.28,
        depthScale: n
      }))
    }
    updateChill(e) {
      let t = this.helados.filter(e => this.t < e.hasta && e.actor.isAlive);
      if (t.length === 0) return;
      let n = C();
      for (this.acc.chill += e * U.chill * t.length; this.acc.chill >= 1;) {
        --this.acc.chill;
        let e = k(t);
        if (!e) continue;
        let r = e.actor.feetScreenPoint,
          i = e.actor.bodyScreenPoint,
          a = e.actor.depthScale;
        Math.random() < .6 ? this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: r.x + (Math.random() - .5) * 26 * a,
          y: r.y - 2 * a,
          vx: (Math.random() - .5) * 16 * a,
          vy: -10 * a,
          drag: 1.5,
          life: .55 + Math.random() * .3,
          scaleFrom: .2 * a,
          scaleTo: .55 * a,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .5 ? 16777215 : A.mist,
          rotation: Math.random() * 6.28,
          depthScale: a
        }) : this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: i.x + (Math.random() - .5) * 30 * a,
          y: i.y + (Math.random() - .5) * 24 * a,
          vy: 18 * a,
          life: .4 + Math.random() * .2,
          scaleFrom: .1 * a,
          scaleTo: .03 * a,
          alphaFrom: .95,
          alphaTo: 0,
          tint: 16777215,
          rotation: Math.random() * 6.28,
          rotationSpeed: 2,
          depthScale: a
        })
      }
    }
    alAhogar() {
      let e = C(),
        t = this.caster.bodyScreenPoint,
        n = this.caster.depthScale;
      this.ctx.fx.smoke.burst(6, () => ({
        texture: e.puff,
        x: t.x,
        y: t.y,
        vx: (Math.random() - .5) * 50 * n,
        vy: (Math.random() - .5) * 30 * n,
        drag: 2,
        life: .35,
        scaleFrom: .2 * n,
        scaleTo: .45 * n,
        alphaFrom: .5,
        alphaTo: 0,
        tint: A.mist,
        depthScale: n
      })), this.floor.draw({
        ...this.blankFrame(),
        alpha: 0
      }), this.caster.flashTint(13627391, 0)
    }
    blankFrame() {
      return {
        origen: this.origen,
        dir: this.dir,
        arco: N.arco,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        charge: 0,
        front: -1,
        wind: 0,
        melt: 1,
        alpha: 0
      }
    }
  },
  G = class {
    caster;
    move;
    id = f();
    origen;
    dir;
    radio;
    fase = `aviso`;
    t = 0;
    ctx;
    pasaron = new Set;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.dir = S(t.pos, r, a(t.direction)), this.radio = n.radio ?? 110, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Special`, `Idle`), D(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `aviso` && this.fase !== `soplo` || this.pasaron.has(e) || !u(this.ctx, this.caster).includes(e)) return null;
      let n = T(this.origen, this.dir, this.radio + t, N.arco, e.pos);
      if (!n) return null;
      let r = E(l(this.origen, e.pos), N.inicio, this.radio, N.expansion);
      return {
        salidas: n,
        falta: Math.max(0, N.carga + r - this.t)
      }
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `aviso`:
          return this.updateAviso();
        case `soplo`:
          return this.updateSoplo();
        case `fin`:
        case `cancelada`:
          return !0
      }
    }
    destroy() {
      D(this.ctx).delete(this), this.soltar()
    }
    updateAviso() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `cancelada`, this.emitirFase(`ahogo`), this.soltar(), !0) : (Math.min(1, Math.max(0, this.t / N.carga)) >= 1 && this.soplar(), !1)
    }
    soplar() {
      this.fase = `soplo`, this.caster.playOnce(`Shoot`, `Special`, `Attack`), this.emitirFase(`suelta`)
    }
    updateSoplo() {
      let e = this.t - N.carga;
      return this.t >= P && this.soltar(), this.golpear(e, F(e, this.radio)), this.t >= P && (this.fase = `fin`, !0)
    }
    golpear(e, t) {
      if (!(e > N.expansion + .05))
        for (let e of u(this.ctx, this.caster)) {
          if (this.pasaron.has(e) || !L(this.origen, this.dir, e.pos, e.estado, t)) continue;
          this.pasaron.add(e);
          let n = h(this.ctx, this.caster, e, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: N.contacto,
            knockback: N.empuje,
            stun: N.aturdimiento
          }, this.origen);
          if (!n || n.bloqueado) continue;
          let {
            etapas: r,
            segundos: i
          } = N.ralentiza;
          M(this.ctx, e, r, i), this.emitirFase(`golpe`, e, e.pos, n.dano)
        }
    }
    soltar() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n, r) {
      _(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n,
        dano: r
      })
    }
  };

function K(e, t, n, r, i) {
  let a = new G(e, t, n, r);
  return i?.(a), d(e).add(a), !0
}
var q = {
  ...o,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 110) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new W(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 110, {
        gap: 0,
        fill: .2,
        sector: N.arco / 2
      })
    },
    wouldHit: e => O(e, N.contacto).some(t => I(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 110))
  }
};
export {
  q as
  default
};
