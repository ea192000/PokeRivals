import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  To as r,
  Xi as i,
  Za as a,
  eo as o,
  ja as s,
  uo as c
} from "/js/rules/regions.js";
import {
  Q as l,
  a as u,
  c as d,
  gt as f,
  ht as p,
  n as m,
  o as h,
  t as g,
  vt as _,
  yt as v
} from "/js/game/curves.js";
import {
  s as y
} from "/js/engine/filter.js";
import {
  _ as b,
  d as x,
  f as S,
  g as C,
  o as w,
  t as T,
  u as E
} from "/js/game/textures.js";
import {
  t as D
} from "/js/game/psychic-aura.js";
import {
  a as O,
  i as k,
  n as A,
  r as j,
  t as M
} from "/js/game/teleport-shared.js";
import {
  n as N
} from "/js/game/visual-random.js";
import {
  n as P
} from "/js/game/water-puddle.js";
import {
  t as F
} from "/js/effects/psychic-parts.js";
import {
  t as I
} from "/js/effects/thrown.js";

function L(e, t, n, r) {
  return R(e, t, t.pos, r, S(n) || 320)
}

function R(e, t, r, s, u) {
  let d = l(e, t).map(e => e.pos),
    f = n(e),
    p = O(r, s, i(t.direction), u, d, f);
  return a(f, p, c.bodyRadius) ? p : o(f, p, c.bodyRadius)
}
var z = class {
    caster;
    move;
    id = p();
    origin;
    dest;
    fase = `aviso`;
    t = 0;
    leftAt = -1;
    arrivedAt = -1;
    failedAt = -1;
    ctx;
    alcance;
    hits0;
    relocked = !1;
    holdsControl = !0;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = S(n) || 320, this.origin = t.pos, this.dest = this.resolve(r), this.hits0 = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(this.dest), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    update(e) {
      switch (this.t += e, !this.relocked && this.holdsControl && this.caster.isAlive && (this.relocked = !0, this.caster.lockControl(!0)), !this.caster.isAlive && (this.fase === `aviso` || this.fase === `viaje` || this.fase === `llegada`) && (this.soltar(), this.fase = `resto`, this.arrivedAt = this.arrivedAt < 0 ? this.t : this.arrivedAt, this.emitirFase(`resto`)), this.fase) {
        case `aviso`:
          this.caster.hitsTaken > this.hits0 ? this.fail() : this.t >= M && this.vanish();
          break;
        case `viaje`:
          this.t >= j && this.arrive();
          break;
        case `llegada`:
          this.t >= A && this.settle()
      }
      return this.fase === `resto` || this.fase === `fallo`
    }
    destroy() {
      this.soltar()
    }
    vanish() {
      this.fase = `viaje`, this.leftAt = this.t, this.dest = this.resolve(this.dest), this.caster.setInvulnerable(k.viaje), this.caster.x = this.dest.x, this.caster.z = this.dest.z, this.emitirFase(`viaje`, this.dest)
    }
    arrive() {
      this.fase = `llegada`, this.arrivedAt = this.t, this.emitirFase(`llegada`, this.dest)
    }
    settle() {
      this.fase = `resto`, this.soltar(), this.caster.isAlive && this.caster.currentAnim !== `Hurt` && this.caster.play(`Idle`, !0), this.emitirFase(`resto`)
    }
    fail() {
      this.fase = `fallo`, this.failedAt = this.t, this.soltar(), this.emitirFase(`fallo`)
    }
    soltar() {
      this.caster.isRetired || this.holdsControl && (this.holdsControl = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    resolve(e) {
      return R(this.ctx, this.caster, this.origin, e, this.alcance)
    }
    emitirFase(e, t) {
      v(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        en: t
      })
    }
  },
  B = 40;

function V(e, t, n) {
  return {
    center: {
      x: (e.x + t.x) / 2,
      z: (e.z + t.z) / 2
    },
    half: Math.max(Math.abs(t.x - e.x), Math.abs(t.z - e.z)) / 2 + n
  }
}
var H = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uTime;
uniform float uSeed;
uniform vec4 uA;      // origen: x, z, radio del resplandor, cantidad
uniform vec4 uB;      // destino
uniform vec4 uRip;    // onda del origen (radio, cantidad) y del destino (radio, cantidad)
uniform vec3 uMisc;   // marca del destino, reguero, cabeza del reguero

${E}

${w}

float glow(vec2 p, vec4 s) {
  vec2 d = p - s.xy;
  float r = length(d);
  float ang = atan(d.y, d.x);
  float n = fbm(vec2(ang * 2.0 + uTime * 1.6 + uSeed, r * 0.07 - uTime * 2.4));
  float R = max(s.z, 1e-3) * (0.72 + 0.56 * n);
  return exp(-pow(r / R, 2.0) * 2.4) * s.w;
}

// onda: un anillo blando con el radio movido por ruido y una estela tenue hacia adentro
float ripple(vec2 p, vec2 c, float R, float amt) {
  if (amt <= 0.001) return 0.0;
  vec2 d = p - c;
  float r = length(d);
  float ang = atan(d.y, d.x);
  float jr = R * (1.0 + 0.09 * (noise(vec2(ang * 3.0 + uSeed, uTime * 2.5)) - 0.5));
  float w = 4.5 + R * 0.13;
  float ring = 0.7 * exp(-pow((r - jr) / w, 2.0)) * (0.65 + 0.5 * noise(vec2(ang * 5.0 - uTime * 3.0, r * 0.1 + uSeed)));
  float wake = 0.3 * exp(-pow((r - jr * 0.78) / (w * 2.6), 2.0)) * step(r, jr);
  return (ring + wake) * amt;
}

void main() {
  vec2 p = vUV * uHalf;
  float t = uTime;

  float gA = glow(p, uA);
  float gB = glow(p, uB);
  float rA = ripple(p, uA.xy, uRip.x, uRip.y);
  float rB = ripple(p, uB.xy, uRip.z, uRip.w);

  // marca del destino: tres anillos que se cierran sobre el punto (el aviso para el rival)
  float prev = 0.0;
  if (uMisc.x > 0.001) {
    float r = length(p - uB.xy);
    for (int i = 0; i < 3; i++) {
      float ph = fract(t * 2.4 + float(i) / 3.0);
      float R = mix(56.0, 10.0, ph);
      prev += 0.6 * exp(-pow((r - R) / 5.5, 2.0)) * sin(ph * 3.14159);
    }
    prev += 0.5 * exp(-pow(r / 14.0, 2.0));
    prev *= uMisc.x * 0.7;
  }

  // reguero en el piso: una franja blanda del origen al destino que se enciende detrás de la cabeza
  float band = 0.0;
  if (uMisc.y > 0.001) {
    vec2 ab = uB.xy - uA.xy;
    float L = max(length(ab), 1e-3);
    vec2 dir = ab / L;
    vec2 q = p - uA.xy;
    float s = dot(q, dir) / L;
    float across = dot(q, vec2(-dir.y, dir.x));
    float inSeg = smoothstep(-0.04, 0.02, s) * (1.0 - smoothstep(0.98, 1.04, s));
    float tail = smoothstep(uMisc.z - 0.9, uMisc.z, s) * (1.0 - smoothstep(uMisc.z, uMisc.z + 0.06, s));
    float flow = 0.55 + 0.6 * fbm(vec2(s * L * 0.06 - t * 9.0, across * 0.12 + uSeed));
    band = exp(-pow(across / 9.0, 2.0)) * inSeg * (0.25 + 0.75 * tail) * flow * uMisc.y;
  }

  float light = gA + gB;
  float rings = rA + rB + prev;
  float total = light + rings + band;
  // color: violeta en lo tenue, magenta y rosa al subir, núcleo casi blanco; las ondas con filo celeste
  vec3 violet = vec3(0.6, 0.28, 1.0);
  vec3 magenta = vec3(1.0, 0.25, 0.82);
  vec3 pink = vec3(1.0, 0.62, 0.94);
  vec3 cyan = vec3(0.55, 0.93, 1.0);
  vec3 core = vec3(1.0, 0.92, 0.98);
  vec3 col = mix(violet, magenta, smoothstep(0.1, 0.5, light + band));
  col = mix(col, pink, smoothstep(0.5, 0.9, light + band));
  col = mix(col, cyan, clamp(rings / max(total, 1e-3), 0.0, 1.0) * 0.4);
  col = mix(col, core, smoothstep(0.85, 1.5, light + band) * 0.8);
  // la mitad tapa (se ve sobre la arena naranja) y la otra mitad suma luz
  float a = clamp(total * 0.62, 0.0, 0.9);
  vec3 add = col * clamp(total, 0.0, 1.6) * 0.38;
  vec2 e = abs(vUV);
  float edge = 1.0 - smoothstep(0.86, 1.0, max(e.x, e.y));
  finalColor = vec4((col * a + add) * edge, a * edge);
}
`,
  U = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = P({
        x: 0,
        z: 0
      }, 1, 0, B);
      this.geometry = new b({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: x,
          fragment: H,
          name: `teleport-floor`
        },
        resources: {
          floorUniforms: {
            uHalf: {
              value: 1,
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
            uA: {
              value: new Float32Array(4),
              type: `vec4<f32>`
            },
            uB: {
              value: new Float32Array(4),
              type: `vec4<f32>`
            },
            uRip: {
              value: new Float32Array(4),
              type: `vec4<f32>`
            },
            uMisc: {
              value: new Float32Array(3),
              type: `vec3<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.floorUniforms.uniforms, this.mesh = new C({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.originGlow > .001 || e.destGlow > .001 || e.originRipple > .001 || e.destRipple > .001 || e.preview > .001 || e.band > .001;
      if (this.mesh.visible = t, !t) return;
      let n = e.area.center;
      this.geometry.positions = P(n, e.area.half, e.camX, B).positions;
      let r = this.u;
      r.uHalf = e.area.half, r.uTime = e.time, r.uA.set([e.origin.x - n.x, e.origin.z - n.z, e.originGlowR, e.originGlow]), r.uB.set([e.dest.x - n.x, e.dest.z - n.z, e.destGlowR, e.destGlow]), r.uRip.set([e.originRippleR, e.originRipple, e.destRippleR, e.destRipple]), r.uMisc.set([e.preview, e.band, e.bandHead])
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  W = 2.2;

function G(e) {
  let t = e.bx - e.ax,
    n = e.by - e.ay,
    r = Math.hypot(t, n),
    i = r > 1e-6 ? t / r : 1,
    a = r > 1e-6 ? n / r : 0,
    o = -a,
    s = i,
    c = e.half * W,
    l = -c,
    u = r + c,
    d = (t, n) => [e.ax + i * t + o * n, e.ay + a * t + s * n],
    f = [d(l, -c), d(u, -c), d(u, c), d(l, c)];
  return {
    positions: new Float32Array(f.flat()),
    uvs: new Float32Array([l, -c, u, -c, u, c, l, c]),
    length: r
  }
}
var K = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uLen;
uniform float uHalf;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uAlpha;

${E}

void main() {
  float L = max(uLen, 1e-3);
  float headU = uHead * L;
  float tailU = max(uTail * L, uHalf);
  float u = vUV.x;
  float v = vUV.y;
  // distancia al segmento visible [cabeza - cola, cabeza] (con tapas redondas)
  float lo = max(headU - tailU, 0.0);
  float cu = clamp(u, lo, headU);
  float d = length(vec2(u - cu, v));
  // la cola se afina y se apaga hacia atrás; la cabeza es lo más brillante
  float k = clamp((cu - lo) / max(headU - lo, 1e-3), 0.0, 1.0);
  float w = uHalf * mix(0.35, 1.0, k);
  float n = noise(vec2(u * 0.05 - uTime * 26.0, v * 0.25));
  float body = exp(-pow(d / w, 2.0) * 2.2) * mix(0.25, 1.0, k * k) * (0.7 + 0.45 * n);
  float headGlow = exp(-pow(length(vec2(u - headU, v)) / (uHalf * 1.6), 2.0) * 2.0);
  float core = exp(-pow(d / (w * 0.32), 2.0) * 2.0) * k;
  vec3 halo = mix(vec3(0.62, 0.3, 1.0), vec3(1.0, 0.28, 0.84), k);
  vec3 col = halo * body + vec3(0.6, 0.94, 1.0) * headGlow * 0.6 + vec3(1.0, 0.93, 0.99) * (core + headGlow * 0.5);
  float a = clamp(body * 0.6 + core * 0.6 + headGlow * 0.5, 0.0, 1.0) * uAlpha;
  finalColor = vec4(col * uAlpha, a);
}
`,
  q = class {
    mesh;
    geometry;
    shader;
    u;
    constructor() {
      let n = G({
        ax: 0,
        ay: 0,
        bx: 1,
        by: 0,
        half: 1
      });
      this.geometry = new b({
        positions: n.positions,
        uvs: n.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: x,
          fragment: K,
          name: `teleport-streak`
        },
        resources: {
          streakUniforms: {
            uLen: {
              value: 1,
              type: `f32`
            },
            uHalf: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uHead: {
              value: 0,
              type: `f32`
            },
            uTail: {
              value: .5,
              type: `f32`
            },
            uAlpha: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.streakUniforms.uniforms, this.mesh = new C({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.blendMode = `add`, this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      let n = G(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uLen = n.length, r.uHalf = e.half, r.uTime = e.time, r.uHead = e.head, r.uTail = e.tail, r.uAlpha = Math.min(1, e.alpha)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  J = {
    magenta: 16728016,
    pink: 16748518,
    violet: 10505471,
    cyan: 8382719,
    core: 16770810,
    flash: 16765172
  },
  Y = [J.pink, J.cyan, J.core, J.magenta, J.violet],
  X = {
    deforma: .55,
    fino: .42,
    alto: 1.32,
    punto: .05,
    nucleo: 26,
    halo: 74,
    destello: 150,
    cromatico: 7,
    ondaAire: 150,
    ondaPiso: 78,
    ondaVida: .5,
    fantasmas: [.22, .46, .7],
    fantasmaVida: .45,
    estelaMedio: 9,
    estelaApaga: .32,
    resto: .6,
    chispasSalida: 20,
    chispasLlegada: 24,
    chispasJuntando: 110
  },
  Z = 128,
  Q = 110,
  ee = class {
    ctx;
    regla;
    caster;
    origin;
    dest;
    soltarOyente;
    floor = new U;
    streak = new q;
    aura = new D(8);
    ghosts;
    core;
    halo;
    flare;
    airRipples;
    afterimages;
    centerOffset;
    phase = `aviso`;
    t = 0;
    leftAt = -1;
    arrivedAt = -1;
    failedAt = -1;
    gatherAcc = 0;
    ghostTexture;
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = t.caster;
      this.caster = n, this.origin = t.origin, this.dest = t.dest;
      let r = T();
      this.core = this.glowSprite(r.glow, J.core), this.halo = this.glowSprite(r.glow, J.magenta), this.flare = this.glowSprite(r.glow, J.pink), this.airRipples = [this.glowSprite(r.ring, J.cyan), this.glowSprite(r.ring, J.pink)], this.ghostTexture = n.currentTexture, this.afterimages = X.fantasmas.map((e, t) => {
        let n = new y(this.ghostTexture);
        return n.anchor.set(.5), n.blendMode = `add`, n.tint = t % 2 == 0 ? J.magenta : J.cyan, n.visible = !1, n
      }), this.ghosts = new F(e.fx.behind, [J.magenta, J.cyan]), e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.streak.mesh, ...this.afterimages, this.aura.mesh, this.halo, this.flare, this.core, ...this.airRipples);
      let i = n.spriteScreenCenter,
        a = n.feetScreenPoint,
        o = n.depthScale || 1;
      this.centerOffset = {
        x: (i.x - a.x) / o,
        y: (i.y - a.y) / o
      }, this.soltarOyente = _(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre)
      })
    }
    update(e) {
      switch (this.t += e, this.phase) {
        case `aviso`:
          this.updateWindup(e);
          break;
        case `viaje`:
          this.updateTravel(e);
          break;
        case `llegada`:
          this.updateArrival()
      }
      this.drawCommon();
      let t = this.phase === `fallo` ? this.failedAt + X.resto * .6 : this.phase === `resto` ? this.arrivedAt + X.resto + .16 : 1 / 0;
      return this.t >= t
    }
    destroy() {
      this.soltarOyente(), this.restoreCaster(), this.floor.destroy(), this.streak.destroy(), this.aura.destroy(), this.ghosts.destroy();
      for (let e of [this.core, this.halo, this.flare, ...this.airRipples, ...this.afterimages]) e.destroy()
    }
    updateWindup(e) {
      let t = g(this.t / M),
        {
          deforma: n,
          fino: r,
          alto: i,
          punto: a
        } = X,
        o, s;
      if (t < n) {
        let e = h(t / n),
          a = Math.sin(this.t * 70) * .06 * e;
        o = d(1, r, e) + a, s = d(1, i, e) - a
      } else {
        let e = m((t - n) / (1 - n));
        o = d(r, a, e), s = d(i, a, e)
      }
      this.squashAroundCenter(o, s);
      let c = this.caster.spriteScreenCenter,
        l = this.caster.depthScale,
        u = this.caster.renderScale,
        f = .45 + .55 * t,
        p = 1 - g((t - .8) / .2);
      this.aura.draw({
        cx: c.x,
        cy: c.y,
        scaleX: u.x,
        scaleY: u.y,
        texture: this.caster.currentTexture,
        time: this.t,
        power: f,
        alpha: p
      });
      let _ = X.cromatico * t * l;
      this.ghosts.draw(this.caster.currentTexture, c.x, c.y, u.x, u.y, {
        x: _ * (.7 + .3 * Math.sin(this.t * 55)),
        y: -_ * .2
      }, .55 * p);
      let v = g((t - .35) / .65);
      for (this.drawPoint(c.x, c.y, l, m(v) * 1.15, 1), this.gatherAcc += e * X.chispasJuntando; this.gatherAcc >= 1;) --this.gatherAcc, this.gatherSpark(c.x, c.y, l)
    }
    alFase(e) {
      e === `viaje` ? this.vanish() : e === `llegada` ? this.arrive() : e === `fallo` ? this.fail() : e === `resto` && (this.caster.isAlive ? this.settle() : (this.restoreCaster(), this.phase = `resto`, this.arrivedAt = this.regla.arrivedAt))
    }
    vanish() {
      this.phase = `viaje`, this.leftAt = this.regla.leftAt;
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      this.ghostTexture = this.caster.currentTexture, this.dest = this.regla.dest, this.caster.container.visible = !1, this.aura.hide(), this.ghosts.hide(), this.caster.reproject(), this.ctx.fx.flash(J.flash, .14, .09), this.ctx.fx.shake(3, .1), this.burst(e.x, e.y, t, X.chispasSalida, 1)
    }
    updateTravel(e) {
      let t = g((this.t - M) / k.viaje),
        n = this.screenCenterAt(this.origin),
        r = this.screenCenterAt(this.dest);
      this.drawPoint(n.x, n.y, n.scale, 1.15 * (1 - h(t * 1.6)), 1 - t);
      let i = g((t - .55) / .45);
      i > 0 && this.drawPoint(r.x, r.y, r.scale, i * 1.1, 1);
      let a = h(t),
        o = d(n.x, r.x, a),
        s = d(n.y, r.y, a),
        c = d(n.scale, r.scale, a);
      for (let t = 0; t < Math.max(1, Math.round(e * 160)); t++) this.mote(o, s, c)
    }
    arrive() {
      this.phase = `llegada`, this.arrivedAt = this.regla.arrivedAt, this.caster.container.visible = !0, this.squashAroundCenter(X.punto, X.punto);
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      this.ctx.fx.flash(J.flash, .2, .11), this.ctx.fx.shake(4, .14), this.burst(e.x, e.y, t, X.chispasLlegada, 1.15)
    }
    updateArrival() {
      let e = g((this.t - j) / k.llegada),
        {
          punto: t,
          fino: n,
          alto: r,
          deforma: i
        } = X,
        a = 1 - i,
        o, s;
      if (e < a) {
        let i = h(e / a);
        o = d(t, n, i), s = d(t, r, i)
      } else {
        let t = u((e - a) / (1 - a), 2.6);
        o = d(n, 1, t), s = d(r, 1, t)
      }
      this.squashAroundCenter(o, s);
      let c = this.caster.spriteScreenCenter,
        l = this.caster.depthScale,
        f = this.caster.renderScale;
      this.aura.draw({
        cx: c.x,
        cy: c.y,
        scaleX: f.x,
        scaleY: f.y,
        texture: this.caster.currentTexture,
        time: this.t,
        power: 1 - .5 * e,
        alpha: 1 - e * .6
      });
      let p = X.cromatico * (1 - e) * l;
      this.ghosts.draw(this.caster.currentTexture, c.x, c.y, f.x, f.y, {
        x: -p,
        y: p * .2
      }, .6 * (1 - e)), this.drawPoint(c.x, c.y, l, 1.1 * (1 - h(e)), 1 - e)
    }
    settle() {
      this.phase = `resto`, this.aura.hide(), this.ghosts.hide(), this.restoreCaster()
    }
    fail() {
      this.phase = `fallo`, this.failedAt = this.regla.failedAt;
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      this.restoreCaster(), this.aura.hide(), this.ghosts.hide(), this.burst(e.x, e.y, t, 12, .6)
    }
    drawCommon() {
      let e = this.ctx.fx.camX,
        t = this.leftAt < 0 ? -1 : this.t - this.leftAt,
        n = this.arrivedAt < 0 ? -1 : this.t - this.arrivedAt,
        r = this.failedAt < 0 ? -1 : this.t - this.failedAt,
        i = e => e < 0 ? 1 : 1 - g(e / X.resto),
        a = this.phase === `aviso` ? g(this.t / M) : 0,
        o = i(r >= 0 ? r : n),
        s = (e, t) => e < 0 ? {
          r: 0,
          a: 0
        } : {
          r: 8 + X.ondaPiso * h(e / t),
          a: (1 - g(e / t)) ** 1.4
        },
        c = s(t, X.ondaVida),
        l = s(n, X.ondaVida * 1.15),
        u = t < 0 ? 0 : g(t / k.viaje);
      this.floor.draw({
        area: V(this.origin, this.dest, X.ondaPiso + 20),
        camX: e,
        time: this.t,
        origin: this.origin,
        dest: this.dest,
        originGlow: t < 0 ? r >= 0 ? .8 * o : .85 * a : .85 * (1 - g(t / .35)),
        originGlowR: 22 + 10 * a,
        destGlow: n < 0 ? t >= 0 ? .6 * u : 0 : .9 * o,
        destGlowR: 26,
        originRipple: c.a,
        originRippleR: c.r,
        destRipple: l.a,
        destRippleR: l.r * 1.1,
        preview: r >= 0 ? .6 * o : t < 0 ? .25 + .75 * a : 1 - u,
        band: t < 0 ? 0 : .7 * (n < 0 ? 1 : o),
        bandHead: h(u)
      }), this.drawStreak(t, n), this.drawAfterimages(t), this.drawAirRipple(this.airRipples[0], this.origin, t, 1), this.drawAirRipple(this.airRipples[1], this.dest, n, 1.2), (this.phase === `resto` || this.phase === `fallo`) && (this.core.visible = !1, this.halo.visible = !1, this.flare.visible = !1)
    }
    drawStreak(e, t) {
      if (e < 0) {
        this.streak.hide();
        return
      }
      let n = this.screenCenterAt(this.origin),
        r = this.screenCenterAt(this.dest),
        i = g(e / k.viaje),
        a = t < 0 ? 1 : 1 - g(t / X.estelaApaga),
        o = (n.scale + r.scale) / 2;
      this.streak.draw({
        ax: n.x,
        ay: n.y,
        bx: r.x,
        by: r.y,
        half: X.estelaMedio * o,
        time: this.t,
        head: h(i),
        tail: .95,
        alpha: a * .9
      })
    }
    drawAfterimages(e) {
      let t = this.screenCenterAt(this.origin),
        n = this.screenCenterAt(this.dest),
        r = e < 0 ? 0 : h(g(e / k.viaje));
      X.fantasmas.forEach((i, a) => {
        let o = this.afterimages[a];
        if (!o) return;
        let s = e < 0 || r < i ? -1 : e - i * k.viaje;
        if (s < 0 || s > X.fantasmaVida) {
          o.visible = !1;
          return
        }
        let c = s / X.fantasmaVida,
          l = d(t.scale, n.scale, i) * (this.caster.sizeFactor || 1);
        o.texture = this.ghostTexture, o.visible = !0, o.position.set(d(t.x, n.x, i), d(t.y, n.y, i) - 4 * c * l), o.scale.set(l * X.fino * (1 + .4 * c), l * X.alto * (1 - .15 * c)), o.alpha = .55 * (1 - c) * (1 - c)
      })
    }
    drawAirRipple(e, t, n, r) {
      if (n < 0 || n > X.ondaVida) {
        e.visible = !1;
        return
      }
      let i = n / X.ondaVida,
        a = this.screenCenterAt(t),
        o = X.ondaAire * r * a.scale * (.15 + .85 * h(i)) / Q;
      e.visible = !0, e.position.set(a.x, a.y), e.scale.set(o, o * .92), e.alpha = .42 * (1 - i) ** 1.5
    }
    drawPoint(e, t, n, r, i) {
      let a = r > .01 && i > .01;
      for (let n of [this.core, this.halo, this.flare]) n.visible = a, n.position.set(e, t);
      if (!a) return;
      let o = .9 + .1 * Math.sin(this.t * 90);
      this.core.scale.set(X.nucleo * n * r * o / Z), this.halo.scale.set(X.halo * n * r / Z), this.flare.scale.set(X.destello * n * r / Z, 10 * n * r / Z), this.core.alpha = i, this.halo.alpha = .75 * i, this.flare.alpha = .85 * i
    }
    screenCenterAt(e) {
      let t = s(e.x, e.z, this.ctx.fx.camX),
        n = t.scale * (this.caster.sizeFactor || 1);
      return {
        x: t.sx + this.centerOffset.x * n,
        y: t.sy + this.centerOffset.y * n,
        scale: t.scale
      }
    }
    squashAroundCenter(e, t) {
      this.caster.setSquash(t, e), this.caster.altura = this.centerOffset.y * (t - 1), this.caster.reproject()
    }
    restoreCaster() {
      this.caster.isRetired || (this.caster.container.visible = !0, this.caster.altura = 0, this.caster.setSquash(1, 1), this.caster.reproject())
    }
    glowSprite(e, t) {
      let n = new y(e);
      return n.anchor.set(.5), n.blendMode = `add`, n.tint = t, n.visible = !1, n
    }
    burst(e, t, n, r, i) {
      let a = T(),
        o = this.ctx.fx.particles;
      o.burst(r, o => {
        let s = o / r * Math.PI * 2 + Math.random() * .5,
          c = (110 + Math.random() * 260) * n * i;
        return {
          texture: a.spark,
          x: e,
          y: t,
          vx: Math.cos(s) * c,
          vy: Math.sin(s) * c * .75 - 40 * n,
          drag: 4.2,
          gravity: 30 * n,
          life: .35 + Math.random() * .35,
          scaleFrom: (.12 + Math.random() * .16) * n * i,
          scaleTo: .02,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - .5) * 10,
          tint: Y[o % Y.length],
          blend: `add`,
          depthScale: n
        }
      }), o.burst(Math.round(r / 3), r => {
        let o = Math.random() * Math.PI * 2,
          s = (40 + Math.random() * 90) * n * i;
        return {
          texture: a.puff,
          x: e,
          y: t,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .6,
          drag: 3,
          life: .4 + Math.random() * .25,
          scaleFrom: .2 * n * i,
          scaleTo: .5 * n * i,
          alphaFrom: .2,
          alphaTo: 0,
          tint: r % 2 == 0 ? J.violet : J.magenta,
          blend: `add`,
          depthScale: n
        }
      })
    }
    gatherSpark(e, t, n) {
      let r = Math.random() * Math.PI * 2,
        i = (34 + Math.random() * 26) * n,
        a = .16 + Math.random() * .08;
      this.ctx.fx.particles.spawn({
        texture: T().spark,
        x: e + Math.cos(r) * i,
        y: t + Math.sin(r) * i * .85,
        vx: -Math.cos(r) * i / a,
        vy: -Math.sin(r) * i * .85 / a,
        life: a,
        scaleFrom: .1 * n,
        scaleTo: .26 * n,
        alphaFrom: .2,
        alphaTo: 1,
        tint: N(Y),
        blend: `add`,
        depthScale: n
      })
    }
    mote(e, t, n) {
      this.ctx.fx.particles.spawn({
        texture: T().spark,
        x: e + (Math.random() - .5) * 12 * n,
        y: t + (Math.random() - .5) * 12 * n,
        vx: (Math.random() - .5) * 60 * n,
        vy: (-20 - Math.random() * 50) * n,
        drag: 2,
        life: .3 + Math.random() * .25,
        scaleFrom: (.12 + Math.random() * .14) * n,
        scaleTo: .02,
        tint: N(Y),
        blend: `add`,
        depthScale: n
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new z(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
var te = {
  ...r,
  cast: (e, t, n, r) => $(e, t, n, r),
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new ee(e, t))),
  indicator: I(L, () => c.bodyRadius * 1.3, .26, null)
};
export {
  te as
  default
};
