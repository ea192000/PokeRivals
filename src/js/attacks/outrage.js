import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  $r as r,
  Mi as i,
  Pi as a,
  Vi as o,
  Xi as s,
  Zr as c,
  ja as l,
  ns as u,
  uo as d
} from "/js/rules/regions.js";
import {
  Y as f,
  a as p,
  c as m,
  gt as h,
  ht as g,
  l as _,
  o as v,
  p as y,
  v as b,
  vt as x,
  xn as S,
  yt as ee
} from "/js/game/curves.js";
import {
  s as C
} from "/js/engine/filter.js";
import {
  _ as w,
  d as T,
  f as E,
  g as D,
  o as te,
  p as O,
  t as k,
  u as A
} from "/js/game/textures.js";
import {
  o as j
} from "/js/game/release.js";
import {
  l as M,
  n as N
} from "/js/game/indicator-shapes.js";
import {
  Nt as P
} from "/js/rules/rules.js";
import {
  t as F
} from "/js/effects/dragon-pulse-art.js";
import {
  n as I
} from "/js/effects/fire-cloak.js";
var L = {
  aviso: a.corto,
  alcance: 180,
  velocidad: 600,
  choque: c.choque,
  golpes: 3,
  entreGolpes: .14,
  empujeGolpe: 8,
  empujeFinal: 46,
  aturdimientoEntreGolpes: .24,
  recuperaGolpe: .14,
  frenada: .26,
  confusionPropia: 1
};

function R(e) {
  let t = e >= L.golpes - 1;
  return {
    factor: 1 / L.golpes,
    empuje: t ? L.empujeFinal : L.empujeGolpe,
    aturdimiento: t ? void 0 : L.aturdimientoEntreGolpes,
    ultimo: t
  }
}

function z(e) {
  return !Number.isFinite(e) || e < 0 ? 0 : Math.min(L.golpes, Math.floor(e / L.entreGolpes + 1e-9) + 1)
}

function B() {
  return (L.golpes - 1) * L.entreGolpes + L.recuperaGolpe
}

function V(e, t, n, r) {
  return i(e, t, n, r)
}

function H(e, t, n, r, i, a, o, s) {
  return P(e, t, n, r, i, a, o, s)
}

function U(e, t, n, i, a) {
  if (!(n >= 0)) return !1;
  let o = {
    x: e.x + t.x * n,
    z: e.z + t.z * n
  };
  return r(e, o, [{
    id: 0,
    pos: a
  }], i) !== null
}

function W(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = Math.hypot(r, i);
  return a > 1e-9 ? {
    x: t.x - r / a * n,
    z: t.z - i / a * n
  } : e
}
var G = .35,
  K = class {
    caster;
    move;
    id = g();
    dir;
    speed;
    origin;
    pos;
    largo = 0;
    fase = `aviso`;
    t = 0;
    target = null;
    golpesHechos = 0;
    ctx;
    hitsAtStart;
    info;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.speed = n.velocidad ?? L.velocidad, this.dir = O(t.pos, r, s(t.direction)), this.origin = t.pos, this.pos = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: d.bodyRadius,
        contacto: `melee`
      }, t.lockControl(!0), t.faceTowardWorld({
        x: t.x + this.dir.x * 50,
        z: t.z + this.dir.z * 50
      }), t.play(`Charge`, !0)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && S(this.move.id, this.fase)), this.t += e, this.fase) {
        case `aviso`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.release(!1), this.fase = `fin`;
            break
          }
          _(this.t, 0, L.aviso) >= 1 && this.startCarrera();
          break;
        case `carrera`:
          this.updateCarrera(e);
          break;
        case `serie`:
          this.updateSerie(e);
          break;
        case `frenada`:
          _(this.t, 0, L.frenada) >= 1 && this.end(!0)
      }
      return this.fase === `fin`
    }
    destroy() {
      this.release(!1), j(this.ctx).delete(this.info)
    }
    startCarrera() {
      this.fase = `carrera`, this.t = 0, this.origin = this.caster.pos, this.pos = this.caster.pos, this.largo = V(this.origin, this.dir, E(this.move) || L.alcance, n(this.ctx)), this.caster.setArmored(!0), this.caster.playHold(`Attack`, G), j(this.ctx).add(this.info), this.emitirFase(`carrera`)
    }
    updateCarrera(e) {
      if (!this.caster.isAlive) {
        this.end(!1);
        return
      }
      let t = f(this.ctx, this.caster),
        n = H(this.origin, this.pos, this.dir, this.speed, e, this.largo, t, d.bodyRadius * L.choque);
      this.moveCaster(n.pos), n.choque ? this.startSerie(n.choque.id) : (n.agotado || this.t * this.speed >= this.largo + 1) && this.startFrenada()
    }
    startSerie(e) {
      this.fase = `serie`, this.t = 0, this.target = e, this.golpesHechos = 0, j(this.ctx).delete(this.info), this.emitirFase(`serie`, {
        a: e
      }), this.updateSerie(0)
    }
    updateSerie(e) {
      let t = this.target;
      if (!this.caster.isAlive || !t) this.end(!1);
      else {
        if (t.isAlive && this.golpesHechos < L.golpes) {
          let n = W(this.pos, t.pos, d.bodyRadius * L.choque),
            r = Math.min(1, e * 30);
          this.moveCaster({
            x: m(this.pos.x, n.x, r),
            z: m(this.pos.z, n.z, r)
          }), this.caster.faceTowardWorld(t.pos)
        }
        for (; this.golpesHechos < z(this.t);) this.strike(t, this.golpesHechos), this.golpesHechos += 1;
        this.t >= B() && this.end(!0)
      }
    }
    startFrenada() {
      this.fase = `frenada`, this.t = 0, j(this.ctx).delete(this.info), this.caster.releaseHold(), this.caster.play(`Idle`, !0), this.emitirFase(`frenada`)
    }
    end(e) {
      j(this.ctx).delete(this.info), this.release(e), this.fase = `fin`, this.emitirFase(`fin`)
    }
    strike(e, t) {
      let n = R(t);
      this.caster.playOnce(`Attack`);
      let r = b(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        factor: n.factor,
        knockback: n.empuje,
        stun: n.aturdimiento
      }, this.pos);
      r ? this.emitirFase(`golpe`, {
        a: e,
        dano: r.dano
      }) : this.emitirFase(`aire`, {
        a: e
      })
    }
    moveCaster(e) {
      this.pos = e, this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z, this.info.pos = e, this.info.vel = this.fase === `carrera` ? {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      } : {
        x: 0,
        z: 0
      })
    }
    release(e) {
      this.released || (this.released = !0, this.caster.setArmored(!1), this.caster.releaseHold(), this.caster.isAlive && (this.caster.lockControl(!1), this.caster.currentAnim === `Charge` && this.caster.play(`Idle`, !0), e && y(this.ctx, this.caster, L.confusionPropia, !0)))
    }
    emitirFase(e, t = {}) {
      ee(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  },
  q = 10,
  J = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uTime;
uniform float uPower;
uniform float uReach;
uniform float uSeed;
uniform float uRage;
uniform float uAlpha;

${A}

const vec3 INDIGO = vec3(0.17, 0.06, 0.45);
const vec3 VIOLET = vec3(0.56, 0.32, 1.0);
const vec3 LAV = vec3(0.80, 0.72, 1.0);
const vec3 HOT = vec3(0.96, 0.93, 1.0);
const vec3 TEAL = vec3(0.24, 0.98, 0.86);
const vec3 MAGENTA = vec3(1.0, 0.30, 0.80);

${te}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

float ring(vec2 px, float r) {
  float hit = 0.0;
  for (int i = 0; i < ${q}; i++) {
    float a = 6.2831853 * (float(i) + 0.5) / float(${q});
    hit = max(hit, body(px + vec2(cos(a), sin(a)) * r));
  }
  return hit;
}

vec3 rampa(float h) {
  vec3 c = mix(INDIGO, VIOLET, smoothstep(0.05, 0.45, h));
  c = mix(c, LAV, smoothstep(0.5, 0.8, h));
  return mix(c, HOT, smoothstep(0.82, 1.05, h));
}

void main() {
  vec2 px = vUV;
  float t = uTime;
  vec2 wdir = uWind / max(length(uWind), 1e-3);
  // el flujo corre con el viento (arriba y hacia atrás); el dominio se deforma para que se retuerza
  vec2 q = px * 0.11 - wdir * t * 3.2 + uSeed;
  vec2 warp = vec2(fbm(q + vec2(0.0, t * 0.9)), fbm(q + vec2(5.2, -t * 0.7))) - 0.5;
  float n = fbm(q + warp * 2.4);
  float n2 = noise(px * 0.35 - wdir * t * 9.0 + 3.1);

  // distancia al cuerpo en cuartos del alcance, medida contra la silueta corrida contra el viento
  vec2 drift = uWind * (0.2 + 0.8 * n);
  float inside = body(px);
  float d = mix(4.0, 0.0, step(0.5, inside));
  d = min(d, mix(4.0, 1.0, step(0.5, ring(px + drift * 0.25, uReach * 0.25))));
  d = min(d, mix(4.0, 2.0, step(0.5, ring(px + drift * 0.5, uReach * 0.5))));
  d = min(d, mix(4.0, 3.0, step(0.5, ring(px + drift * 0.75, uReach * 0.75))));
  d = min(d, mix(4.0, 3.7, step(0.5, ring(px + drift, uReach))));

  // se enciende desde los pies (el aviso): arriba de la línea no hay furia todavía, borde blando
  float lit = smoothstep(-0.12, 0.12, uPower * 1.3 - (1.0 - px.y / uSize.y) + (n - 0.5) * 0.4);

  // densidad: alta pegada al cuerpo, se disuelve hacia afuera con el ruido (sin línea de borde)
  float h = 1.0 - d * 0.25 + (n - 0.5) * 0.85 + (n2 - 0.5) * 0.3 + uRage * 0.25;
  float mass = smoothstep(0.12, 0.62, h) * (1.0 - step(0.5, inside)) * lit;
  // casi toda la masa es violeta e índigo; lavanda y blanco solo pegados al cuerpo o en el golpe
  vec3 col = rampa(h * 0.82 + 0.2 * uRage);

  // vetas que chisporrotean: crestas del ruido en tiempo escalonado (cortan como la electricidad)
  float tick = floor(t * 22.0);
  float rv = 1.0 - abs(noise(px * 0.18 + warp * 3.0 + vec2(tick * 1.37, -tick * 0.71)) * 2.0 - 1.0);
  float vein = pow(rv, 10.0) * smoothstep(0.25, 0.55, h) * lit;
  vec3 veinCol = mix(TEAL, MAGENTA, step(0.5, hash(vec2(tick, floor(px.y * 0.08)))));

  // el cuerpo brilla debajo (deja ver el sprite)
  float glow = step(0.5, inside) * lit * (0.22 + 0.12 * n2 + 0.35 * uRage);

  // la masa tapa (alfa casi entero: sobre la arena clara se ve violeta, no lavada a blanco); las
  // vetas y el brillo del cuerpo suman luz
  float m = mass * (0.55 + 0.45 * smoothstep(0.4, 0.9, h));
  vec3 c = col * m + veinCol * vein * 1.3 + VIOLET * glow;
  float a = m * 0.88 + vein * 0.3;
  finalColor = vec4(c, a) * uAlpha;
}
`,
  Y = class {
    mesh;
    geometry;
    shader;
    uniforms;
    source = null;
    constructor(n = Math.random() * 50) {
      let r = I({
        cx: 0,
        cy: 0,
        scaleX: 1,
        scaleY: 1,
        windX: 0,
        windY: 0
      }, 1, 1, 15);
      this.geometry = new w({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: T,
          fragment: J,
          name: `outrage-rage-cloak`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          rageUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uWind: {
              value: new Float32Array([0, -6]),
              type: `vec2<f32>`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uPower: {
              value: 0,
              type: `f32`
            },
            uReach: {
              value: 15,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uRage: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.rageUniforms.uniforms, this.mesh = new D({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.power > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = I(e, r.width, r.height, 15);
      this.geometry.positions = a.positions, this.geometry.uvs = a.uvs;
      let o = this.uniforms;
      o.uFrame.set([r.x / i.width, r.y / i.height, r.width / i.width, r.height / i.height]), o.uSize.set([r.width, r.height]), o.uWind.set([e.windX, e.windY]), o.uTime = e.time, o.uPower = e.power, o.uRage = e.rage, o.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  X = {
    violet: 9392895,
    indigo: 3807902,
    lav: 13416703,
    hot: 16051967,
    teal: 4061916,
    magenta: 16731596,
    smoke: 1903147,
    smokeEdge: 4855408,
    ghost: 11554303,
    ghostHot: 16735472,
    dust: 13220262,
    dustDark: 10259064,
    flash: 14264063,
    rageTint: 16743128
  },
  Z = {
    ghosts: 45,
    burstRadius: [34, 38, 58],
    burstTime: .34,
    windRun: 16,
    fadeOut: .3,
    pose: G
  },
  Q = {
    smoke: 46,
    gather: 60,
    dust: 40,
    streaks: 40
  },
  ne = class {
    ctx;
    regla;
    caster;
    cloak = new Y;
    glow;
    bursts = [];
    acc = {
      smoke: 0,
      gather: 0,
      dust: 0,
      streaks: 0,
      ghosts: 0
    };
    soltarOyente;
    time = 0;
    rage = 0;
    endedAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.glow = new C(k().glow), this.glow.anchor.set(.5, .55), this.glow.tint = X.violet, this.glow.blendMode = `add`, this.glow.alpha = 0, e.fx.behind.addChild(this.glow), e.fx.world.addChild(this.cloak.mesh), this.soltarOyente = x(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a)
      })
    }
    update(e) {
      let t = this.regla;
      switch (this.time += e, this.rage = Math.max(0, this.rage - e * 5), t.fase === `fin` && this.endedAt < 0 && (this.endedAt = this.time, this.enderezar()), t.fase) {
        case `aviso`:
          this.updateAviso(e);
          break;
        case `carrera`:
          this.seguirAlCuerpo(), this.drawAura(1, 1, this.windFromRun(Z.windRun)), this.emitRun(e), this.ctx.fx.shake(1.6, .08);
          break;
        case `serie`:
          this.seguirAlCuerpo(), this.drawAura(1, 1, this.windFromRun(6)), this.emitSmoke(e, 1.2);
          break;
        case `frenada`: {
          let n = _(t.t, 0, L.frenada);
          this.caster.setSquash(m(.9, 1, v(n)), m(1.08, 1, v(n))), this.drawAura(1 - .3 * n, 1, this.windFromRun(Z.windRun * (1 - n))), this.emitSmoke(e, .8);
          break
        }
      }
      if (this.drawBursts(), t.fase === `fin`) {
        let e = _(this.time, this.endedAt, this.endedAt + Z.fadeOut);
        return this.drawAura(1 - e, (1 - e) * .8, {
          x: 0,
          y: -8
        }), e >= 1 && this.bursts.every(e => this.time - e.start >= Z.burstTime)
      }
      return !1
    }
    destroy() {
      this.soltarOyente(), this.enderezar(), this.cloak.destroy();
      for (let e of this.bursts) e.orb.destroy();
      this.glow.destroy()
    }
    alFase(e, t) {
      e === `carrera` ? this.startCarrera() : e === `frenada` ? this.startFrenada() : (e === `golpe` || e === `aire`) && t && this.strike(t, e === `golpe`)
    }
    updateAviso(e) {
      let t = _(this.regla.t, 0, L.aviso),
        n = v(t);
      this.drawAura(n, .6 + .4 * n, {
        x: 0,
        y: -8
      }), this.caster.setSquash(1 - .08 * n, 1 + .06 * n), this.emitSmoke(e, .6 + .6 * t), this.emitGather(e, t)
    }
    startCarrera() {
      this.caster.setSquash(1, 1), this.ctx.fx.flash(X.flash, .08, .08), this.ctx.fx.shake(4, .14), this.rage = 1, this.emitDustBurst(16, 150, !1)
    }
    startFrenada() {
      this.caster.setSquash(.9, 1.08), this.emitDustBurst(22, 190, !0), this.ctx.fx.shake(3, .16)
    }
    enderezar() {
      this.caster.isRetired || this.caster.setSquash(1, 1)
    }
    seguirAlCuerpo() {
      this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX)
    }
    strike(e, t) {
      let n = R(this.regla.golpesHechos);
      if (this.caster.flashTint(X.rageTint, .09), this.rage = 1, !t) return;
      e.reproject();
      let r = this.regla.pos,
        i = {
          x: (r.x + e.x) / 2,
          z: (r.z + e.z) / 2
        };
      this.spawnBurst(i, n.ultimo), this.ctx.fx.shake(n.ultimo ? 9 : 4.5, n.ultimo ? .3 : .16), this.ctx.fx.flash(X.flash, n.ultimo ? .2 : .08, n.ultimo ? .14 : .06), this.emitImpactSparks(e, n.ultimo)
    }
    spawnBurst(e, t) {
      let n = new F;
      this.ctx.fx.world.addChild(n.mesh), this.bursts.push({
        orb: n,
        at: e,
        altura: this.bodyAltura(),
        start: this.time,
        big: t
      })
    }
    drawBursts() {
      for (let [e, t] of this.bursts.entries()) {
        let n = this.time - t.start,
          r = n / Z.burstTime;
        if (r >= 1) {
          t.orb.hide();
          continue
        }
        let i = l(t.at.x, t.at.z, this.ctx.fx.camX),
          a = p(Math.min(1, n / .08), 1.8),
          o = Z.burstRadius[Math.min(e, Z.burstRadius.length - 1)] ?? 40;
        t.orb.draw({
          x: i.sx,
          y: i.sy - t.altura * i.scale,
          radius: o * i.scale * (.4 + .6 * a),
          flow: -1,
          erode: v(Math.max(0, (r - .2) / .8)),
          bright: 1 - r * .5,
          ring: v(r) * 1.2,
          time: this.time + e,
          alpha: 1
        })
      }
    }
    bodyAltura() {
      let e = l(this.caster.x, this.caster.z, this.ctx.fx.camX).scale;
      return Math.max(8, (this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y) / e)
    }
    groundScale() {
      return l(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    screenAxis() {
      let e = this.ctx.fx.camX,
        {
          pos: t,
          dir: n
        } = this.regla,
        r = l(t.x, t.z, e),
        i = l(t.x + n.x * 10, t.z + n.z * 10, e),
        a = i.sx - r.sx,
        o = i.sy - r.sy,
        s = Math.hypot(a, o);
      return s < 1e-6 ? {
        x: 1,
        y: 0,
        foreshorten: 1
      } : {
        x: a / s,
        y: o / s,
        foreshorten: s / (10 * r.scale)
      }
    }
    windFromRun(e) {
      let t = this.screenAxis();
      return {
        x: -t.x * e,
        y: -t.y * e * .5 - 8
      }
    }
    drawAura(e, t, n) {
      if (this.regla.move.id === `thrash`) {
        if (this.cloak.hide(), !this.caster.isAlive || e <= 0) {
          this.glow.alpha = 0;
          return
        }
        let r = this.caster.spriteScreenCenter,
          s = this.groundScale();
        this.glow.tint = 16724530, this.glow.position.set(r.x, r.y), this.glow.scale.set(.75 * s * (1 + .3 * this.rage), .95 * s * (1 + .3 * this.rage)), this.glow.alpha = (.34 + .14 * Math.sin(this.time * 22)) * t * Math.min(1, e * 1.5);
        return
      }
      if (!this.caster.isAlive || e <= 0) {
        this.cloak.hide(), this.glow.alpha = 0;
        return
      }
      let r = this.caster.spriteScreenCenter,
        i = this.caster.renderScale,
        a = Math.sign(i.x) || 1,
        o = Math.sign(i.y) || 1;
      this.cloak.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        windX: n.x * a,
        windY: n.y * o,
        rage: this.rage,
        alpha: t
      });
      let s = this.groundScale(),
        c = .85 + .15 * Math.sin(this.time * 37) * Math.sin(this.time * 23);
      this.glow.position.set(r.x, r.y), this.glow.scale.set(.6 * s * (1 + .3 * this.rage), .8 * s * (1 + .3 * this.rage)), this.glow.alpha = (.16 + .22 * this.rage) * c * t * Math.min(1, e * 1.5)
    }
    emitSmoke(e, t) {
      if (!this.caster.isAlive) return;
      let n = k(),
        r = this.groundScale(),
        i = this.caster.feetScreenPoint;
      for (this.acc.smoke += e * Q.smoke * t; this.acc.smoke >= 1;) {
        --this.acc.smoke;
        let e = (Math.random() - .5) * 34 * r;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x + e,
          y: i.y - 2 * r - Math.random() * 6 * r,
          vx: e * 1.1,
          vy: -(46 + Math.random() * 56) * r,
          drag: 1.3,
          life: .45 + Math.random() * .3,
          scaleFrom: .18 * r,
          scaleTo: .6 * r,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .55 ? X.smoke : X.smokeEdge,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: r
        })
      }
    }
    emitGather(e, t) {
      if (!this.caster.isAlive) return;
      let n = k(),
        r = this.groundScale(),
        i = this.caster.spriteScreenCenter;
      for (this.acc.gather += e * Q.gather * (.5 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (38 + Math.random() * 24) * r,
          a = .16,
          o = t / a;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * o,
          vy: -Math.sin(e) * o * .8,
          life: a,
          scaleFrom: .34 * r,
          scaleTo: .1 * r,
          alphaFrom: .2,
          alphaTo: .9,
          tint: Math.random() < .7 ? X.violet : X.magenta,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        })
      }
    }
    emitRun(e) {
      if (!this.caster.isAlive) return;
      let t = k(),
        n = this.groundScale(),
        r = this.caster.spriteScreenCenter,
        i = this.caster.feetScreenPoint,
        a = this.screenAxis();
      for (this.acc.ghosts += e * Z.ghosts; this.acc.ghosts >= 1;) --this.acc.ghosts, this.spawnGhost();
      for (this.acc.dust += e * Q.dust; this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: i.x - a.x * 10 * n + (Math.random() - .5) * 12 * n,
          y: i.y - 2 * n,
          vx: (-a.x * 50 - a.y * e * 80) * n,
          vy: (-(16 + Math.random() * 26) + a.x * e * 22) * n,
          drag: 2.2,
          life: .55 + Math.random() * .35,
          scaleFrom: .16 * n,
          scaleTo: .55 * n,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? X.dust : X.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        })
      }
      for (this.acc.streaks += e * Q.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 50 * n,
          i = (280 + Math.random() * 240) * n;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: r.x - a.y * e,
          y: r.y + a.x * e * .8,
          vx: -a.x * i,
          vy: -a.y * i,
          drag: 3.5,
          life: .14 + Math.random() * .1,
          scaleFrom: .36 * n,
          scaleTo: .08 * n,
          alphaFrom: .42,
          alphaTo: 0,
          tint: Math.random() < .6 ? X.violet : Math.random() < .6 ? X.magenta : X.indigo,
          faceVelocity: !0,
          stretch: 1.2 + 1.8 * Math.min(1, a.foreshorten),
          depthScale: n
        })
      }
    }
    spawnGhost() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.renderScale,
        n = new C(this.caster.currentTexture);
      n.anchor.set(.5), n.position.set(e.x, e.y), n.scale.set(t.x, t.y), n.tint = Math.random() < .5 ? X.ghost : X.ghostHot, n.alpha = .5, n.blendMode = `add`, this.ctx.fx.behind.addChild(n), this.ctx.fx.add({
        update: e => (n.alpha -= e * 3.2, n.alpha <= 0),
        destroy: () => n.destroy()
      })
    }
    emitDustBurst(e, t, n) {
      if (!this.caster.isAlive) return;
      let r = k(),
        i = this.groundScale(),
        a = this.caster.feetScreenPoint,
        o = this.screenAxis(),
        s = n ? 110 : -70;
      this.ctx.fx.smoke.burst(e, c => {
        let l = c / e * Math.PI * 2 + Math.random() * .3,
          u = t * (.6 + Math.random() * .6) * i;
        return {
          texture: r.puff,
          x: a.x,
          y: a.y,
          vx: Math.cos(l) * u + o.x * s * i,
          vy: Math.sin(l) * u * .35 - 12 * i + o.y * s * .4 * i,
          drag: 3,
          life: .6 + Math.random() * .35,
          scaleFrom: .18 * i,
          scaleTo: n ? .7 * i : .5 * i,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? X.dust : X.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: i
        }
      })
    }
    emitImpactSparks(e, t) {
      let n = k(),
        r = e.spriteScreenCenter,
        i = e.depthScale,
        a = this.screenAxis(),
        o = Math.atan2(a.y, a.x);
      this.ctx.fx.particles.burst(t ? 26 : 12, () => {
        let e = Math.random() < .7 ? o + (Math.random() - .5) * 2.2 : Math.random() * Math.PI * 2,
          t = (180 + Math.random() * 240) * i;
        return {
          texture: n.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .75 - 20 * i,
          drag: 4,
          life: .22 + Math.random() * .16,
          scaleFrom: .5 * i,
          scaleTo: .08 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .25 ? X.lav : Math.random() < .5 ? X.violet : X.magenta,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i
        }
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new K(e, t, n, r);
  return i?.(a), h(e).add(a), !0
}
var re = {
  ...u,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= E(e) * .85
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new ne(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let o = V(r.pos, a, E(i) || L.alcance, n(t)),
        s = d.bodyRadius * (L.choque - N.bodyShare);
      e.flatLane(r.pos, a, o, s), e.target({
        x: r.x + a.x * o,
        z: r.z + a.z * o
      }, a, s, {
        gap: 0,
        fill: .14
      }), e.feetRing(r, a)
    },
    wouldHit(e) {
      let t = V(e.caster.pos, e.toCursor, E(e.move) || L.alcance, n(e.ctx));
      return M(e, `melee`).some(n => U(e.caster.pos, e.toCursor, t, d.bodyRadius * L.choque + o(n), n.pos))
    }
  }
};
export {
  re as
  default
};
