import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  Ro as r,
  Vi as i,
  Xi as a,
  ja as o,
  no as s,
  uo as c
} from "/js/rules/regions.js";
import {
  Y as l,
  a as u,
  c as d,
  gt as f,
  ht as ee,
  l as p,
  o as m,
  v as h,
  vt as g,
  xn as _,
  yt as v
} from "/js/game/curves.js";
import {
  _ as te,
  d as ne,
  f as y,
  g as re,
  m as b,
  o as x,
  p as S,
  t as C,
  u as w
} from "/js/game/textures.js";
import {
  i as T,
  o as E,
  r as D
} from "/js/game/release.js";
import {
  $ as O,
  et as k,
  it as A,
  nt as j,
  rt as ie,
  tt as ae
} from "/js/game/index.js";
import {
  a as oe
} from "/js/game/stream.js";
import {
  l as se,
  n as ce
} from "/js/game/indicator-shapes.js";
import {
  t as M
} from "/js/effects/easing.js";
import {
  n as N
} from "/js/game/visual-random.js";
import {
  n as P
} from "/js/effects/rock-shapes.js";
import {
  d as F,
  i as I
} from "/js/effects/charge-shared.js";
var L = .35,
  R = .06,
  z = class {
    caster;
    move;
    id = ee();
    alcance;
    speed;
    radio;
    dir;
    origin;
    fase = `charge`;
    t = 0;
    traveled = 0;
    cortada = !1;
    ctx;
    hitsAtStart;
    info;
    lastAim;
    recoverFor = 0;
    grindFrom = {
      x: 0,
      z: 0
    };
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = y(n) || 120, this.speed = n.velocidad ?? 560, this.radio = n.radio ?? 14, this.dir = S(t.pos, r, a(t.direction)), this.lastAim = r, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio,
        contacto: `melee`
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, .05)
    }
    get enParada() {
      return this.fase === `grind` && this.t < .06
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && _(this.move.id, this.fase)), this.t += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.cortada = !0, this.release(), this.fase = `done`, !0;
          this.steer(e), p(this.t, 0, O.carga) >= 1 && this.startRush();
          break;
        case `rush`:
          this.updateRush(e);
          break;
        case `grind`:
          this.updateGrind();
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done`
    }
    destroy() {
      this.release(), E(this.ctx).delete(this.info)
    }
    startRush() {
      this.fase = `rush`, this.t = 0, this.origin = this.caster.pos, this.traveled = 0, this.caster.playHold(`Attack`, L), E(this.ctx).add(this.info), this.emitirFase(`rush`)
    }
    updateRush(e) {
      if (!this.caster.isAlive) {
        this.endRush(!1);
        return
      }
      let t = this.traveled,
        r = Math.min(this.alcance, t + this.speed * e),
        i = l(this.ctx, this.caster),
        a = A(this.origin, this.dir, t, r, i, this.radio + c.bodyRadius),
        o = a ? a.recorrido : r,
        u = ie(this.origin, this.dir, o).cuerpo,
        d = s(n(this.ctx), this.caster.pos, u, c.bodyRadius),
        f = d.x !== u.x || d.z !== u.z;
      this.moveCaster(f ? d : u, f ? t : o), a ? this.strike(a.id) : (f || r >= this.alcance) && this.endRush(!1)
    }
    updateGrind() {
      let e = p(this.t, R, O.molienda),
        t = ae(this.grindFrom, this.dir, e),
        r = s(n(this.ctx), this.caster.pos, t, c.bodyRadius);
      this.moveCaster(r, this.traveled), this.t >= O.molienda && this.enterRecover(O.recuperaGolpe)
    }
    strike(e) {
      this.fase = `grind`, this.t = 0, this.grindFrom = this.caster.pos, E(this.ctx).delete(this.info), h(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: O.empuje
      }, this.caster.pos), this.emitirFase(`golpe`, {
        a: e
      })
    }
    endRush(e) {
      E(this.ctx).delete(this.info), this.enterRecover(e ? O.recuperaGolpe : O.recuperaFallo)
    }
    enterRecover(e) {
      this.fase = `recover`, this.t = 0, this.recoverFor = e, this.emitirFase(`recupera`), T(this.caster)
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = oe(this.dir, S(this.caster.pos, t, this.dir), O.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    moveCaster(e, t) {
      this.traveled = t, this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z, this.info.pos = e, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      })
    }
    release() {
      this.released || (this.released = !0, D(this.caster, !0))
    }
    emitirFase(e, t = {}) {
      v(this.ctx, {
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
  B = {
    bola: 1.1,
    nariz: 2.3,
    ancho: 1.24,
    base: -.42,
    tapa: .6
  },
  V = .55,
  H = {
    ancho: 1.6,
    nariz: .35,
    cola: .3
  };

function U(e) {
  let t = M(e);
  return B.bola + (B.nariz - B.bola) * t
}

function W(e, t) {
  let n = M(t);
  return B.bola + (B.tapa - B.bola) * n - B.base * n + Math.max(0, e) * n
}

function G(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = e.axisX / t,
    r = e.axisY / t,
    i = -r,
    a = n,
    o = Math.max(V, Math.min(1, e.foreshorten)),
    s = -(W(e.tail, e.stretch) + H.cola),
    c = U(e.stretch) + H.nariz,
    l = H.ancho,
    u = (t, s) => [e.cx + n * t * e.radius * o + i * s * e.radius, e.cy + r * t * e.radius * o + a * s * e.radius];
  return {
    positions: new Float32Array([...u(s, -l), ...u(c, -l), ...u(c, l), ...u(s, l)]),
    uvs: new Float32Array([s, -l, c, -l, c, l, s, l])
  }
}

function K(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = Math.max(V, Math.min(1, e.foreshorten)),
    r = U(e.stretch) * e.radius * n;
  return {
    x: e.cx + e.axisX / t * r,
    y: e.cy + e.axisY / t * r
  }
}
var le = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSpin;
uniform float uTail;
uniform float uStretch;
uniform float uLight;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 C_CORE = vec3(1.0, 1.0, 1.0);
const vec3 C_AIR = vec3(0.9, 0.97, 1.0);
const vec3 C_SKY = vec3(0.46, 0.74, 1.0);
const vec3 C_HALO = vec3(0.66, 0.86, 1.0);
const float PI = 3.14159265;
const float BOLA = ${B.bola.toFixed(3)};
const float NARIZ = ${B.nariz.toFixed(3)};
const float ANCHO = ${B.ancho.toFixed(3)};
const float BASE = ${B.base.toFixed(3)};
const float TAPA = ${B.tapa.toFixed(3)};

${w}

${x}

// medio ancho de la mecha en s: la bola se afila sin saltos hasta el remolino en punta
float profile(float s, float st) {
  float w = mix(BOLA, ANCHO, st);
  float b = BASE * st;
  float n = mix(BOLA, NARIZ, st);
  float cap = mix(BOLA, TAPA, st);
  if (s >= b) {
    float x = min(1.0, (s - b) / (n - b));
    return w * pow(max(0.0, 1.0 - pow(x, 2.0 - st)), 0.5 + 0.5 * st);
  }
  float k = (b - s) / cap;
  return w * sqrt(max(0.0, 1.0 - k * k));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float st = clamp(uStretch, 0.0, 1.0);
  float prof = profile(s, st);

  // silueta blanda: distancia al perfil, deshilachada por ruido que corre hacia atrás
  float e0 = prof - abs(r);
  float wob = fbm(vec2(s * 2.2 + t * 7.0, r * 1.6 + uSeed)) - 0.5;
  float soft = smoothstep(-0.16, 0.34, e0 + wob * 0.2);
  float y = clamp(r / max(prof, 0.05), -1.0, 1.0);
  float ay = abs(y);
  float th = asin(y);

  // --- corrientes de aire en hélice ---
  float twist = mix(0.3, 0.55, st);
  float spin = t * uSpin * 2.0 * PI;
  float phF = th + s * twist * PI - spin;          // cara de adelante
  float phB = (PI - th) + s * twist * PI - spin;   // cara de atrás, vista a través
  vec2 w = vec2(noise(vec2(s * 1.3 + t * 4.0, th * 0.9 + uSeed)), noise(vec2(s * 1.1 + 3.0 + t * 3.0, th * 1.1 + 5.0)));
  // fino a través de la hélice (phase) y estirado a lo largo (s): hilos que siguen el giro
  float nF = fbm(vec2(phF * 1.4 + (w.x - 0.5) * 2.4, s * 0.8 + t * 6.0 + (w.y - 0.5) * 0.8));
  float nB = fbm(vec2(phB * 1.4 + (w.x - 0.5) * 2.4 + 9.0, s * 0.8 + t * 6.0));
  float wispF = smoothstep(0.44, 0.8, nF);
  float wispB = smoothstep(0.52, 0.85, nB);
  // la sugerencia del giro: una banda ancha y blanda en espiral
  float band = smoothstep(0.35, 1.0, 0.5 + 0.5 * sin(phF * 2.0 + (w.x - 0.5) * 3.0));

  // volumen de remolino hueco: más aire en la silueta que en el medio
  float fres = ay * ay;
  float density = soft * (0.13 + 1.05 * wispF * (0.45 + 0.55 * fres) + 0.3 * band * (0.4 + 0.6 * fres) + 0.36 * wispB * (1.0 - 0.5 * ay));

  // donde el aire se comprime: la punta, más blanca y más densa
  float noseS = mix(BOLA, NARIZ, st);
  float narrow = clamp(1.0 - prof / ANCHO, 0.0, 1.0);
  float tipGlow = exp(-length(vec2((s - noseS * 0.86) * 1.3, r * 2.0)) * 2.4) * mix(0.35, 1.0, st);
  density += soft * narrow * 0.18 * st;

  // tornasol fino que corre por las corrientes (refracción sugerida)
  float shim = pow(0.5 + 0.5 * sin(phF * 5.0 + (w.y - 0.5) * 9.0 + t * 18.0), 10.0) * soft * (1.0 - 0.6 * ay) * 0.22;

  // color: celeste en lo fino, blanco en las corrientes densas y del lado de la luz
  float light = clamp(0.3 + 0.7 * wispF + 0.25 * y * uLight + 0.4 * narrow * st, 0.0, 1.0);
  vec3 col = mix(C_SKY, C_AIR, light);
  col = mix(col, C_CORE, clamp(tipGlow, 0.0, 1.0));

  // --- hilos de viento que se despegan atrás (la estela) ---
  float backEnd = BASE * st - mix(BOLA, TAPA, st);
  float tailF = clamp((backEnd - s) / max(uTail, 0.2), 0.0, 1.0);
  float streaks = 0.0;
  if (s < backEnd + 0.4 && st > 0.0) {
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float side = mod(fi, 2.0) < 0.5 ? 1.0 : -1.0;
      float rr = side * (0.3 + 0.22 * fi) * ANCHO * 0.8 * (1.0 + 0.6 * tailF);
      float seg = smoothstep(0.4, 0.75, noise(vec2(s * 1.6 + t * 11.0 + fi * 5.3, fi * 3.7 + uSeed)));
      float wd = mix(0.07, 0.03, tailF);
      float q = (r - rr) / wd;
      streaks += exp(-q * q) * seg * (1.0 - tailF) * smoothstep(backEnd + 0.4, backEnd - 0.05, s);
    }
    streaks = clamp(streaks, 0.0, 1.0) * st * 0.6;
  }

  // halo frío afuera, medido en distancia sin ruido: llega a cero antes del borde del quad
  float out_ = max(-e0, 0.0);
  float halo = exp(-out_ * 6.0) * (1.0 - smoothstep(0.1, 0.26, out_)) * smoothstep(backEnd - 0.1, backEnd + 0.15, s) * 0.16;

  // mezcla normal (blanco y celeste aditivos sobre la arena tiran a amarillo); solo el brillo de la
  // punta y el tornasol suman un poco de luz
  float alpha = clamp(density + streaks * 0.75 + halo * 0.8 + tipGlow * 0.5 * soft, 0.0, 1.0);
  vec3 rgb = col * density + C_AIR * streaks * 0.75 + C_HALO * halo * 0.8 + C_CORE * (tipGlow * 0.6 * soft + shim * 0.6);
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  ue = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      let r = G({
        cx: 0,
        cy: 0,
        axisX: 1,
        axisY: 0,
        radius: 1,
        foreshorten: 1,
        tail: 1,
        stretch: 0
      });
      this.geometry = new te({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: ne,
          fragment: le,
          name: `drill-shell`
        },
        resources: {
          drillUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSpin: {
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
            uLight: {
              value: .5,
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
      }), this.uniforms = this.shader.resources.drillUniforms.uniforms, this.mesh = new re({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = G(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.uniforms;
      r.uTime = e.time, r.uSpin = e.spin, r.uTail = e.tail, r.uStretch = e.stretch, r.uLight = e.lightSide, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  q = {
    air: 15924223,
    pale: 14086143,
    sky: 10474229,
    dust: 14271392,
    dustDark: 12098680,
    flash: 15398655,
    leaves: [9424746, 7320918, 11918458]
  },
  J = {
    pose: L,
    spinCharge: 1.2,
    spinRush: 3.2,
    radiusOfFrame: .32,
    chargeStretch: .55,
    stretchIn: .08,
    tailMin: .5,
    tailMax: 1.8,
    tailGrowth: 50,
    fade: .2,
    hitStop: R,
    haze: .45,
    gust: .35
  },
  Y = {
    gather: 70,
    dustSwirl: 30,
    rings: 9,
    streaks: 55,
    floor: 24,
    dust: 30,
    feathers: 5,
    leaves: 7,
    grind: 60
  },
  de = class {
    ctx;
    regla;
    caster;
    shell = new ue;
    acc = {
      gather: 0,
      dustSwirl: 0,
      rings: 0,
      streaks: 0,
      floor: 0,
      dust: 0,
      feathers: 0,
      leaves: 0,
      grind: 0
    };
    soltarOyente;
    time = 0;
    shellTime = 0;
    fadeFrom = -1;
    rushStart = -1;
    stretch = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.shell.mesh), this.soltarOyente = g(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `rush` ? this.startRush() : e.nombre === `golpe` && e.a ? this.strike(e.a) : e.nombre === `recupera` && this.enterRecover())
      })
    }
    get dir() {
      return this.regla.dir
    }
    get traveled() {
      return this.regla.traveled
    }
    update(e) {
      let t = this.regla;
      if (t.cortada) return this.shell.hide(), this.ctx.fx.heat.set(this, null), !0;
      switch (this.time += e, t.enParada || (this.shellTime += e), t.fase) {
        case `charge`:
          this.updateCharge(e);
          break;
        case `rush`:
          this.updateRush(e);
          break;
        case `grind`:
          this.updateGrind(e);
          break;
        case `recover`:
        case `done`:
          this.drawShellFade()
      }
      let n = this.fadeFrom >= 0 && this.time - this.fadeFrom >= J.fade;
      return t.fase === `done` && n
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.shell.destroy()
    }
    updateCharge(e) {
      let t = p(this.regla.t, 0, O.carga),
        n = u(t, 1.6);
      this.stretch = J.chargeStretch * m(t), this.drawShell(.55 + .45 * n, d(J.spinCharge, J.spinRush, t * t), Math.min(1, t * 3)), this.publishHaze(J.haze * t), this.emitGather(e), this.emitDustSwirl(e, t)
    }
    startRush() {
      this.rushStart = this.time, this.emitRing(1.5, .35, .8), this.emitFloorPuff(10, 120), this.emitFeathers(3, 90), this.emitLeaves(4, 110)
    }
    updateRush(e) {
      this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      let t = m(p(this.time - this.rushStart, 0, J.stretchIn));
      this.stretch = d(J.chargeStretch, 1, t), this.drawShell(1, J.spinRush, 1), this.publishHaze(J.haze), this.emitRush(e)
    }
    updateGrind(e) {
      this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX), this.drawShell(1, J.spinRush * 1.3, 1), this.publishHaze(J.haze * 1.3), this.regla.enParada || this.emitGrind(e)
    }
    strike(e) {
      this.ctx.fx.shake(8, .24), this.ctx.fx.flash(q.flash, .14, .1), this.emitGust(e)
    }
    enterRecover() {
      this.fadeFrom = this.time, this.ctx.fx.heat.set(this, null), this.emitRing(1.3, .3, .5)
    }
    groundScale() {
      return o(this.caster.x, this.caster.z, this.ctx.fx.camX).scale
    }
    screenAxis() {
      return F(this.caster, this.dir, this.ctx.fx.camX)
    }
    tail() {
      return d(J.tailMin, J.tailMax, Math.min(1, this.traveled / J.tailGrowth))
    }
    shellFrame(e) {
      if (!this.caster.isAlive) return null;
      let t = this.caster.spriteScreenCenter,
        n = this.screenAxis(),
        r = I(this.caster, J.radiusOfFrame) * e,
        i = r * .12 * this.stretch,
        a = r * d(.3, .2, this.stretch);
      return {
        cx: t.x + n.x * i,
        cy: t.y + n.y * i - a,
        axisX: n.x,
        axisY: n.y,
        radius: r,
        foreshorten: n.foreshorten,
        tail: this.tail(),
        stretch: this.stretch,
        lightSide: -n.y * P.x + n.x * P.y,
        time: this.shellTime
      }
    }
    tipScreen() {
      let e = this.shellFrame(1);
      return e ? K(e) : null
    }
    shellCenter() {
      let e = this.shellFrame(1);
      return e ? {
        x: e.cx,
        y: e.cy
      } : null
    }
    drawShell(e, t, n) {
      let r = this.shellFrame(e);
      r ? this.shell.draw({
        ...r,
        spin: t,
        alpha: n
      }) : this.shell.hide()
    }
    drawShellFade() {
      if (this.fadeFrom < 0) return;
      let e = p(this.time, this.fadeFrom, this.fadeFrom + J.fade);
      e >= 1 ? this.shell.hide() : (this.stretch = Math.min(this.stretch, 1 - e), this.drawShell(1 + .35 * e, J.spinRush * (1 - e), (1 - e) * (1 - e)))
    }
    publishHaze(e) {
      let t = this.shellFrame(1);
      if (!t || e <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let n = K(t),
        r = this.shell.mesh,
        i = r.toGlobal({
          x: n.x,
          y: n.y
        }),
        a = t.radius * .9 * Math.max(.55, t.foreshorten),
        o = r.toGlobal({
          x: t.cx - t.axisX * a,
          y: t.cy - t.axisY * a
        }),
        s = r.toGlobal({
          x: t.cx + 100,
          y: t.cy
        }),
        c = r.toGlobal({
          x: t.cx,
          y: t.cy
        }),
        l = Math.hypot(s.x - c.x, s.y - c.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: i.x,
        ay: i.y,
        bx: o.x,
        by: o.y,
        ra: t.radius * .35 * l,
        rb: t.radius * 1.15 * l,
        strength: e
      })
    }
    emitGather(e) {
      let t = this.tipScreen();
      if (!t) return;
      let n = C(),
        r = this.groundScale();
      for (this.acc.gather += e * Y.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          i = (26 + Math.random() * 20) * r,
          a = i / .16;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i,
          vx: -Math.cos(e) * a,
          vy: -Math.sin(e) * a,
          life: .16,
          scaleFrom: .3 * r,
          scaleTo: .1 * r,
          alphaFrom: .85,
          alphaTo: .2,
          tint: q.air,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        })
      }
    }
    emitDustSwirl(e, t) {
      let n = C(),
        r = this.groundScale(),
        i = this.caster.feetScreenPoint;
      for (this.acc.dustSwirl += e * Y.dustSwirl * (.4 + .6 * t); this.acc.dustSwirl >= 1;) {
        --this.acc.dustSwirl;
        let e = Math.random() * Math.PI * 2,
          t = (20 + Math.random() * 12) * r,
          a = 90 * r;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .4,
          vx: -Math.sin(e) * a - Math.cos(e) * 30 * r,
          vy: Math.cos(e) * a * .4 - 25 * r,
          drag: 2.5,
          life: .4 + Math.random() * .2,
          scaleFrom: .1 * r,
          scaleTo: .3 * r,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.dust : q.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: 3,
          depthScale: r
        })
      }
    }
    emitRush(e) {
      let t = {
        s: this.groundScale(),
        c: this.caster.spriteScreenCenter,
        feet: this.caster.feetScreenPoint,
        axis: this.screenAxis(),
        R: I(this.caster, J.radiusOfFrame)
      };
      for (this.acc.rings += e * Y.rings; this.acc.rings >= 1;) --this.acc.rings, this.emitRing(1, .28, .4);
      for (this.emitRushStreaks(e, t), this.emitRushDust(e, t), this.acc.feathers += e * Y.feathers; this.acc.feathers >= 1;) --this.acc.feathers, this.emitFeathers(1, 50);
      for (this.acc.leaves += e * Y.leaves; this.acc.leaves >= 1;) --this.acc.leaves, this.emitLeaves(1, 90)
    }
    emitRushStreaks(e, t) {
      let n = C(),
        {
          s: r,
          c: i,
          feet: a,
          axis: o,
          R: s
        } = t;
      for (this.acc.streaks += e * Y.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = (Math.random() - .5) * 2.4 * s,
          t = (260 + Math.random() * 220) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x - o.y * e - o.x * s * .4,
          y: i.y + o.x * e - o.y * s * .4,
          vx: -o.x * t,
          vy: -o.y * t,
          drag: 4,
          life: .18 + Math.random() * .12,
          scaleFrom: .42 * r,
          scaleTo: .12 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: q.air,
          faceVelocity: !0,
          stretch: 3,
          depthScale: r
        })
      }
      for (this.acc.floor += e * Y.floor; this.acc.floor >= 1;) {
        --this.acc.floor;
        let e = (Math.random() - .5) * 30 * r,
          t = (200 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: a.x - o.y * e,
          y: a.y + o.x * e * .4 - 2 * r,
          vx: -o.x * t,
          vy: -o.y * t * .5,
          drag: 5,
          life: .22 + Math.random() * .1,
          scaleFrom: .4 * r,
          scaleTo: .1 * r,
          alphaFrom: .3,
          alphaTo: 0,
          tint: q.pale,
          faceVelocity: !0,
          stretch: 3.5,
          depthScale: r
        })
      }
    }
    emitRushDust(e, t) {
      let n = C(),
        {
          s: r,
          feet: i,
          axis: a
        } = t;
      for (this.acc.dust += e * Y.dust; this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.x - a.x * 10 * r + (Math.random() - .5) * 14 * r,
          y: i.y - 2 * r,
          vx: (-a.x * 50 - a.y * e * 40) * r,
          vy: (-(16 + Math.random() * 22) + a.x * e * 14) * r,
          drag: 2,
          life: .55 + Math.random() * .35,
          scaleFrom: .14 * r,
          scaleTo: .48 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? q.dust : q.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        })
      }
    }
    emitRing(e, t, n) {
      let r = this.shellCenter();
      if (!r) return;
      let i = C(),
        a = this.groundScale(),
        o = this.screenAxis(),
        s = I(this.caster, J.radiusOfFrame),
        c = s / 27.5,
        l = .28 + .6 * (1 - Math.min(1, o.foreshorten)),
        u = 60 * a,
        d = s * .3;
      this.ctx.fx.particles.spawn({
        texture: i.ring,
        x: r.x - o.x * d,
        y: r.y - o.y * d,
        vx: -o.x * u,
        vy: -o.y * u,
        drag: 3,
        life: t,
        scaleFrom: .85 * c * e,
        scaleTo: 1.7 * c * e,
        alphaFrom: n,
        alphaTo: 0,
        tint: q.air,
        faceVelocity: !0,
        stretch: l,
        depthScale: a
      })
    }
    emitGrind(e) {
      let t = this.tipScreen();
      if (!t) return;
      let n = C(),
        r = this.groundScale(),
        i = this.screenAxis();
      for (this.acc.grind += e * Y.grind; this.acc.grind >= 1;) {
        --this.acc.grind;
        let e = this.time * 30 + Math.random() * .8,
          a = Math.sin(e),
          o = (200 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x,
          y: t.y,
          vx: (-i.y * a - i.x * .4) * o,
          vy: (i.x * a - i.y * .4) * o,
          drag: 4,
          life: .18 + Math.random() * .1,
          scaleFrom: .45 * r,
          scaleTo: .12 * r,
          alphaFrom: .8,
          alphaTo: 0,
          tint: q.air,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        })
      }
    }
    emitGust(e) {
      let t = this.tipScreen();
      if (!t) return;
      let n = {
        tip: t,
        s: this.groundScale(),
        axis: this.screenAxis(),
        R: I(this.caster, J.radiusOfFrame),
        life: J.gust
      };
      this.emitGustLight(n);
      let r = e.feetScreenPoint;
      this.emitGustFloor(n, r), this.emitGustFan(n), this.emitFeathers(8, 190, t), this.emitLeaves(7, 210, t)
    }
    emitGustLight(e) {
      let t = C(),
        {
          tip: n,
          s: r,
          axis: i,
          R: a,
          life: o
        } = e;
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: n.x,
        y: n.y,
        life: o * .45,
        scaleFrom: a / 64 * 1.2,
        scaleTo: a / 64 * 2.2,
        alphaFrom: .55,
        alphaTo: 0,
        tint: q.sky,
        blend: `add`,
        depthScale: r
      }), this.ctx.fx.particles.spawn({
        texture: t.disc,
        x: n.x,
        y: n.y,
        life: o * .3,
        scaleFrom: a / 64 * .45,
        scaleTo: a / 64 * .9,
        alphaFrom: .85,
        alphaTo: 0,
        tint: 16777215,
        depthScale: r
      });
      let s = a / 27.5,
        c = .3 + .6 * (1 - Math.min(1, i.foreshorten));
      for (let [e, a] of [
          [0, 2.6],
          [1, 3.6]
        ]) this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: n.x,
        y: n.y,
        vx: i.x * (90 + 60 * e) * r,
        vy: i.y * (90 + 60 * e) * r,
        drag: 3,
        life: o * (.8 + .3 * e),
        scaleFrom: .8 * s,
        scaleTo: a * s,
        alphaFrom: .85 - .25 * e,
        alphaTo: 0,
        tint: q.air,
        faceVelocity: !0,
        stretch: c,
        depthScale: r
      })
    }
    emitGustFloor(e, t) {
      let n = C(),
        {
          s: r,
          axis: i,
          life: a
        } = e;
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: t.x,
        y: t.y,
        life: a * 1.1,
        scaleFrom: .9 * r,
        scaleTo: 3 * r,
        alphaFrom: .55,
        alphaTo: 0,
        tint: q.pale,
        stretch: 2.6,
        depthScale: r
      }), this.ctx.fx.smoke.burst(18, e => {
        let a = e / 18 * Math.PI * 2 + Math.random() * .3,
          o = (140 + Math.random() * 120) * r;
        return {
          texture: n.puff,
          x: t.x + Math.cos(a) * 8 * r,
          y: t.y + Math.sin(a) * 3 * r,
          vx: Math.cos(a) * o + i.x * 60 * r,
          vy: Math.sin(a) * o * .35 - 12 * r,
          drag: 3.2,
          life: .6 + Math.random() * .35,
          scaleFrom: .18 * r,
          scaleTo: .6 * r,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? q.dust : q.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      })
    }
    emitGustFan(e) {
      let t = C(),
        {
          tip: n,
          s: r,
          axis: i
        } = e;
      this.ctx.fx.particles.burst(26, e => {
        let a = Math.atan2(i.y, i.x) + (e / 25 - .5) * Math.PI * 1.5,
          o = (300 + Math.random() * 220) * r;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .75,
          drag: 5,
          life: .2 + Math.random() * .12,
          scaleFrom: .55 * r,
          scaleTo: .14 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: q.air,
          faceVelocity: !0,
          stretch: 3,
          depthScale: r
        }
      })
    }
    emitFloorPuff(e, t) {
      let n = C(),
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
          vx: Math.cos(s) * c - a.x * 50 * r,
          vy: Math.sin(s) * c * .35 - 10 * r,
          drag: 3,
          life: .5 + Math.random() * .3,
          scaleFrom: .15 * r,
          scaleTo: .45 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: q.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      })
    }
    emitFeathers(e, t, n) {
      this.emitDebris(fe(), e, t, 0, n)
    }
    emitLeaves(e, t, n) {
      this.emitDebris(pe(), e, t, -1, n)
    }
    emitDebris(e, t, n, r, i) {
      if (!this.caster.isAlive && !i) return;
      let a = this.groundScale(),
        o = this.screenAxis(),
        s = I(this.caster, J.radiusOfFrame),
        c = i ?? this.caster.spriteScreenCenter,
        l = +!i;
      this.ctx.fx.particles.burst(t, () => {
        let t = Math.random() * Math.PI * 2,
          u = n * (.4 + Math.random() * .8) * a,
          d = (.32 + Math.random() * .22) * a,
          f = i ? .1 : .9;
        return {
          texture: e,
          x: c.x + Math.cos(t) * s * f,
          y: c.y + Math.sin(t) * s * f * .8,
          vx: Math.cos(t) * u - o.x * 160 * a * l,
          vy: Math.sin(t) * u * .6 - o.y * 160 * a * l - 30 * a,
          gravity: 70 * a,
          drag: 2.4,
          life: .7 + Math.random() * .5,
          scaleFrom: d,
          scaleTo: d * .85,
          alphaFrom: 1,
          alphaTo: 0,
          tint: r < 0 ? N(q.leaves) : r === 0 ? 16777215 : r,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 9,
          depthScale: a
        }
      })
    }
  },
  X = null,
  Z = null;

function Q(e, t) {
  let n = document.createElement(`canvas`);
  n.width = e, n.height = t;
  let r = n.getContext(`2d`);
  if (!r) throw Error(window.PR_CONSOLA.texto(`sinContextoTextura`));
  return {
    canvas: n,
    ctx: r
  }
}

function fe() {
  if (!X) {
    let {
      canvas: e,
      ctx: n
    } = Q(40, 14);
    n.filter = `blur(0.7px)`;
    let r = () => {
        n.beginPath(), n.moveTo(2, 7), n.quadraticCurveTo(18, -14 * .1, 37, 5.88), n.quadraticCurveTo(20, 14 * 1.1, 2, 7), n.closePath()
      },
      i = n.createLinearGradient(0, 0, 0, 14);
    i.addColorStop(0, `rgba(250,253,255,0.95)`), i.addColorStop(1, `rgba(190,224,246,0.85)`), r(), n.fillStyle = i, n.fill(), n.beginPath(), n.moveTo(1, 7), n.lineTo(33, 6.44), n.lineWidth = 1, n.strokeStyle = `rgba(150,196,230,0.7)`, n.stroke(), X = t.from(e), X.source.scaleMode = `linear`
  }
  return X
}

function pe() {
  if (!Z) {
    let {
      canvas: e,
      ctx: n
    } = Q(30, 16);
    n.filter = `blur(0.6px)`;
    let r = n.createLinearGradient(0, 0, 0, 16);
    r.addColorStop(0, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(170,170,170,1)`), n.beginPath(), n.moveTo(2, 8), n.quadraticCurveTo(15, -3.2, 28, 8), n.quadraticCurveTo(15, 19.2, 2, 8), n.closePath(), n.fillStyle = r, n.fill(), n.beginPath(), n.moveTo(3, 8), n.lineTo(26, 8), n.lineWidth = 1, n.strokeStyle = `rgba(255,255,255,0.8)`, n.stroke(), Z = t.from(e), Z.source.scaleMode = `linear`
  }
  return Z
}

function $(e, t, n, r, i) {
  let a = new z(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
var me = {
  ...r,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= y(e) + O.punta + c.bodyRadius + i(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new de(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = (n.radio ?? 14) + c.bodyRadius * (1 - ce.bodyShare);
      // Like Peck: the tip is how far it hits, and the circle sits 32 before it, just behind the head
      let largo = k(y(n)), a = largo - 32;
      e.arrow(t.pos, r, largo, i), e.target({
        x: t.x + r.x * a,
        z: t.z + r.z * a
      }, r, c.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit(e) {
      let {
        caster: t,
        move: n,
        toCursor: r
      } = e;
      return se(e, `melee`).some(e => j(t.pos, r, e.pos) && b(t.pos, r, k(y(n)), () => (n.radio ?? 14) + c.bodyRadius + i(e), e.pos))
    }
  }
};
export {
  me as
  default
};
