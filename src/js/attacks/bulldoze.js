import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  Jn as n,
  Pi as r,
  ja as i,
  uo as a,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  gt as o,
  ht as s,
  l as c,
  n as l,
  o as u,
  u as d,
  vt as f,
  yt as p
} from "/js/game/curves.js";
import {
  _ as m,
  d as h,
  g,
  l as _,
  t as v,
  u as y
} from "/js/game/textures.js";
import {
  m as b
} from "/js/game/index.js";
import {
  r as x
} from "/js/game/indicator-shapes.js";
import {
  n as S
} from "/js/game/visual-random.js";
import {
  n as C
} from "/js/game/water-puddle.js";
import {
  e as w
} from "/js/effects/slow-down.js";
var T = {
    aviso: r.corto,
    onda: .22,
    recupera: .2,
    empuje: 26,
    aturdimiento: a.hitStun,
    contacto: `terremoto`,
    // Official: −1 Speed stage (stats rework 12/12/2026; it was "70% of its speed")
    ralentiza: {
      etapas: 1,
      // Stage rebalance (12/12/2026): standard medium duration (it was 2 s)
      segundos: PRdur.media
    }
  },
  E = T.aviso + T.recupera;

function D(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / T.onda);
  return t * (1 - (1 - n) * (1 - n) * (1 - n))
}
var O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uGrid;
uniform float uR;        // radio del golpe (mundo)
uniform float uWarn;     // 0..1 aviso
uniform float uFront;    // radio de la cresta (mundo); < 0 todavía no pisó
uniform float uPower;    // 0..1 fuerza de la cresta (se apaga al llegar al borde)
uniform float uSettle;   // 0..1 el suelo removido se asienta
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DIRT_DARK = vec3(0.30, 0.20, 0.11);
const vec3 DIRT = vec3(0.52, 0.37, 0.21);
const vec3 SAND_LIT = vec3(0.98, 0.86, 0.62);
const vec3 SHADOW = vec3(0.22, 0.14, 0.07);

${y}

${_}
float ridge(vec2 p) {
  return 1.0 - abs(2.0 * fbm(p) - 1.0);
}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(wp.y, wp.x);
  float nz = fbm(wp * 0.07 + uSeed);
  float k = d / max(1.0, uR);
  // todo vive adentro del radio (con un margen donde se deshace)
  float inside = 1.0 - smoothstep(uR * 0.96, uR * 1.12, d + (nz - 0.5) * 12.0);
  float quad = 1.0 - smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y)));

  // aviso: la arena se oscurece y tiembla con ondulitas que se meten hacia el pie
  float rip = pow(0.5 + 0.5 * sin(d * 0.45 + uTime * 30.0 + nz * 7.0), 3.0) * (0.4 + 0.6 * fbm(wp * 0.12 - uTime));
  float warn = uWarn * (0.16 + 0.1 * sin(uTime * 40.0) + 0.24 * rip) * inside;

  float crest = 0.0;
  float trough = 0.0;
  float churn = 0.0;
  float cracks = 0.0;
  if (uFront >= 0.0) {
    float wob = (fbm(vec2(ang * 3.0 + uSeed, uTime * 2.0)) - 0.5) * 9.0;
    float w = 6.0 + uFront * 0.08;
    float x = (d - uFront + wob) / w;
    // el lomo: sube detrás del frente y cae delante (sombra del valle delante)
    crest = exp(-x * x * 1.6) * uPower;
    trough = (x > 0.0 ? exp(-(x - 0.9) * (x - 0.9) * 2.5) : 0.0) * uPower;
    // detrás: suelo removido que se asienta
    float behind = smoothstep(0.0, 8.0, uFront - d + wob);
    churn = behind * (1.0 - uSettle) * (0.45 + 0.55 * nz) * inside;
    // grietas radiales finas que salen del pie
    float rc = pow(ridge(vec2(ang * 5.0 + uSeed, d * 0.025)), 14.0) + 0.6 * pow(ridge(vec2(ang * 11.0 - uSeed, d * 0.05 + 3.0)), 18.0);
    cracks = rc * behind * (1.0 - smoothstep(0.2, 1.0, uSettle)) * (1.0 - 0.6 * k) * inside;
  }
  float grain = fbm(wp * 0.35 + uSeed * 2.0);

  vec3 churnCol = mix(DIRT, DIRT_DARK, grain * 0.7);
  vec3 crestCol = mix(SAND_LIT, DIRT, 0.25 * grain);
  float aW = warn * 0.55;
  float aC = churn * 0.55;
  float aK = cracks * 0.9;
  float aT = trough * 0.45;
  float aL = crest * 0.85;
  vec3 rgb = SHADOW * aW + churnCol * aC * (1.0 - aK) + DIRT_DARK * aK + SHADOW * aT * (1.0 - aL) + crestCol * aL;
  float a = clamp(aW + aC * (1.0 - aK) + aK + aT * (1.0 - aL) + aL, 0.0, 0.95);
  finalColor = vec4(rgb, a) * quad * uAlpha * uColor;
}
`,
  k = 26,
  A = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = C({
        x: 0,
        z: 0
      }, 1, 0, k);
      this.geometry = new m({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: h,
          fragment: O,
          name: `bulldoze-floor`
        },
        resources: {
          quakeRingUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrid: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 1,
              type: `f32`
            },
            uWarn: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: -1,
              type: `f32`
            },
            uPower: {
              value: 0,
              type: `f32`
            },
            uSettle: {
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
      }), this.u = this.shader.resources.quakeRingUniforms.uniforms, this.mesh = new g({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * 1.3 + 10;
      this.geometry.positions = C(e.center, n, e.camX, k).positions;
      let r = this.u;
      r.uTime = e.time, r.uGrid = n, r.uR = e.radio, r.uWarn = e.warn, r.uFront = e.front, r.uPower = e.power, r.uSettle = e.settle, r.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  j = {
    dust: 13214828,
    dustDark: 9071170,
    rock: 7032888,
    flash: 15983296,
    mud: 14270618
  },
  M = {
    settle: .9
  },
  N = {
    wall: 260,
    chips: 60,
    stuck: 32
  },
  P = class {
    ctx;
    regla;
    ring = new A;
    acc = {
      wall: 0,
      chips: 0,
      stuck: 0
    };
    phase = `aviso`;
    t = 0;
    stompAt = -1;
    quitarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, e.fx.floor.addChild(this.ring.mesh), this.quitarOyente = f(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.onFase(e.nombre)
      })
    }
    get caster() {
      return this.regla.caster
    }
    get center() {
      return this.regla.centro
    }
    get radio() {
      return this.regla.radio
    }
    get trabados() {
      return this.regla.trabados
    }
    update(e) {
      if (this.t += e, this.phase === `aviso`) return this.updateAviso();
      let t = this.t - this.stompAt;
      this.phase === `pisa` && this.updateStomp(t);
      let n = D(t, this.radio),
        r = 1 - c(t, T.onda * .7, T.onda + .18),
        i = c(t, .15, .15 + M.settle);
      this.ring.draw({
        center: this.center,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: 0,
        front: n,
        power: r,
        settle: i,
        alpha: 1
      }), r > 0 && this.emitWall(e, n, r), this.updateStuck(e);
      let a = this.trabados.every(e => this.t >= e.hasta || !e.actor.isAlive);
      return i >= 1 && a
    }
    destroy() {
      this.quitarOyente(), this.ring.destroy()
    }
    onFase(e) {
      e === `pisa` ? this.stomp() : e === `suelta` && this.caster.setSquash(1)
    }
    updateAviso() {
      if (this.regla.fase === `fin`) return this.ring.draw({
        center: this.center,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: 0,
        front: -1,
        power: 0,
        settle: 1,
        alpha: 0
      }), !0;
      let e = c(this.t, 0, T.aviso);
      return this.caster.setSquash(1 + .12 * e, 1 - .08 * e), this.ring.draw({
        center: this.center,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: u(e),
        front: -1,
        power: 0,
        settle: 0,
        alpha: 1
      }), this.ctx.fx.shake(1.2, .08), !1
    }
    stomp() {
      this.phase = `pisa`, this.stompAt = this.regla.pisadaEn, this.caster.setSquash(.78, 1.18);
      for (let e of this.trabados) this.dustHit(e.actor);
      this.ctx.fx.shake(this.regla.golpeados ? 9 : 7, .4), this.ctx.fx.flash(j.flash, .08, .1), this.stompBurst()
    }
    updateStomp(e) {
      let t = u(c(e, 0, .2));
      this.caster.setSquash(.78 + (1 - .78) * t, 1.18 + (1 - 1.18) * t), t >= 1 && (this.phase = `linger`)
    }
    stompBurst() {
      let e = v(),
        t = this.caster.feetScreenPoint,
        n = this.caster.depthScale;
      this.ctx.fx.smoke.burst(16, r => {
        let i = r / 16 * Math.PI * 2,
          a = (110 + Math.random() * 80) * n;
        return {
          texture: e.puff,
          x: t.x,
          y: t.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .35 - 20 * n,
          drag: 2.6,
          life: .55 + Math.random() * .3,
          scaleFrom: .3 * n,
          scaleTo: .85 * n,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .6 ? j.dust : j.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(12, () => {
        let r = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          i = (140 + Math.random() * 160) * n;
        return {
          texture: e.rock,
          x: t.x + (Math.random() - .5) * 20 * n,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 700 * n,
          drag: .4,
          life: .45 + Math.random() * .25,
          scaleFrom: (.16 + Math.random() * .14) * n,
          scaleTo: .1 * n,
          alphaFrom: 1,
          alphaTo: .6,
          tint: j.rock,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: n
        }
      })
    }
    emitWall(e, t, n) {
      let r = v(),
        a = this.ctx.fx.camX;
      for (this.acc.wall += e * N.wall * n; this.acc.wall >= 1;) {
        --this.acc.wall;
        let e = Math.random() * Math.PI * 2,
          n = Math.max(8, t - Math.random() * 6),
          o = i(this.center.x + Math.cos(e) * n, this.center.z + Math.sin(e) * n, a),
          s = i(this.center.x + Math.cos(e) * (n + 10), this.center.z + Math.sin(e) * (n + 10), a),
          c = o.scale;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: o.sx,
          y: o.sy,
          vx: (s.sx - o.sx) * 5,
          vy: (s.sy - o.sy) * 5 - (60 + Math.random() * 90) * c,
          gravity: 140 * c,
          drag: 1.8,
          life: .45 + Math.random() * .35,
          scaleFrom: (.2 + Math.random() * .12) * c,
          scaleTo: (.55 + Math.random() * .3) * c,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .65 ? j.dust : j.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: c
        })
      }
      for (this.acc.chips += e * N.chips * n; this.acc.chips >= 1;) {
        --this.acc.chips;
        let e = Math.random() * Math.PI * 2,
          n = i(this.center.x + Math.cos(e) * t, this.center.z + Math.sin(e) * t, a),
          o = n.scale,
          s = -Math.PI / 2 + (Math.random() - .5) * 1.2,
          c = (90 + Math.random() * 120) * o;
        this.ctx.fx.particles.spawn({
          texture: r.rock,
          x: n.sx,
          y: n.sy,
          vx: Math.cos(s) * c + Math.cos(e) * 40 * o,
          vy: Math.sin(s) * c,
          gravity: 600 * o,
          drag: .3,
          life: .35 + Math.random() * .2,
          scaleFrom: (.1 + Math.random() * .1) * o,
          scaleTo: .07 * o,
          alphaFrom: 1,
          alphaTo: .5,
          tint: j.rock,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: o
        })
      }
    }
    dustHit(e) {
      e.reproject();
      let t = e.feetScreenPoint,
        n = e.depthScale,
        r = v();
      e.flashTint(j.mud, .3), this.ctx.fx.smoke.burst(10, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          i = (60 + Math.random() * 90) * n;
        return {
          texture: r.puff,
          x: t.x + (Math.random() - .5) * 20 * n,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 90 * n,
          drag: 2,
          life: .5 + Math.random() * .25,
          scaleFrom: .25 * n,
          scaleTo: .65 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.dust : j.dustDark,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    updateStuck(e) {
      let t = this.trabados.filter(e => this.t < e.hasta && e.actor.isAlive);
      if (t.length === 0) return;
      let n = v();
      for (this.acc.stuck += e * N.stuck * t.length; this.acc.stuck >= 1;) {
        --this.acc.stuck;
        let e = S(t);
        if (!e) continue;
        let r = e.actor.feetScreenPoint,
          i = e.actor.depthScale;
        if (Math.random() < .7) this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: r.x + (Math.random() - .5) * 24 * i,
          y: r.y - 2 * i,
          vx: (Math.random() - .5) * 14 * i,
          vy: -8 * i,
          drag: 1.5,
          life: .5 + Math.random() * .3,
          scaleFrom: .14 * i,
          scaleTo: .38 * i,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? j.dust : j.dustDark,
          rotation: Math.random() * 6.28,
          depthScale: i
        });
        else {
          let t = e.actor.bodyScreenPoint;
          this.ctx.fx.particles.spawn({
            texture: n.rock,
            x: t.x + (Math.random() - .5) * 24 * i,
            y: t.y + (Math.random() - .2) * 16 * i,
            vy: 20 * i,
            gravity: 500 * i,
            life: .3 + Math.random() * .15,
            scaleFrom: .08 * i,
            scaleTo: .06 * i,
            alphaFrom: 1,
            alphaTo: .4,
            tint: j.rock,
            rotation: Math.random() * 6.28,
            rotationSpeed: 6,
            depthScale: i
          })
        }
      }
    }
  },
  F = class {
    caster;
    move;
    centro;
    radio;
    id = s();
    fase = `aviso`;
    t = 0;
    pisadaEn = -1;
    golpeados = 0;
    trabados = [];
    ctx;
    hitsAtStart;
    soltado = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.centro = t.pos, this.radio = n.radio ?? 70, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.playOnce(`Hop`, `Charge`, `Attack`)
    }
    update(e) {
      return this.t += e, this.fase === `aviso` ? this.updateAviso(e) : this.t >= E && this.terminar()
    }
    destroy() {
      this.soltar()
    }
    updateAviso(e) {
      let t = this.caster;
      if (!t.isAlive || b(t, this.hitsAtStart, this.t - e, T.aviso)) return this.fase = `fin`, this.soltar(), !0;
      let n = c(this.t, 0, T.aviso);
      return t.altura = 16 * u(Math.min(1, n * 1.6)) * (1 - l(Math.max(0, (n - .8) / .2))), n >= 1 && this.pisar(), !1
    }
    pisar() {
      this.fase = `pisa`, this.pisadaEn = this.t;
      let e = this.caster;
      e.altura = 0, e.playOnce(`HitGround`, `Attack`, `Strike`);
      let t = d(this.ctx, e, this.centro, this.radio, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: T.contacto,
          knockback: T.empuje,
          stun: T.aturdimiento
        }),
        {
          etapas: n,
          segundos: r
        } = T.ralentiza;
      for (let e of t) e.bloqueado || (w(this.ctx, e.defender, n, r), this.trabados.push({
        actor: e.defender,
        hasta: this.t + r
      }));
      this.golpeados = t.length, this.emitirFase(`pisa`)
    }
    emitirFase(e) {
      p(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      })
    }
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      if (this.soltado) return;
      this.soltado = !0;
      let e = this.caster;
      e.isAlive && (e.altura = 0, e.lockControl(!1), this.emitirFase(`suelta`))
    }
  };

function I(e, t, n, r, i) {
  let a = new F(e, t, n);
  return i?.(a), o(e).add(a), !0
}
var L = {
  ...n,
  cast: (e, t, n, r) => I(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t < (e.radio ?? 70) * .85
  },
  cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new P(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 70, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => x(e, T.contacto, e.caster.pos, e.move.radio ?? 70)
  }
};
export {
  L as
  default
};
