import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  Fa as r,
  Ia as i,
  Ui as a,
  Xi as o,
  Ya as s,
  ja as c,
  ui as l,
  uo as u
} from "/js/rules/regions.js";
import {
  $ as d,
  J as ee,
  Lt as critChance,
  c as f,
  gt as p,
  hn as te,
  ht as ne,
  l as m,
  o as h,
  v as g,
  yt as _
} from "/js/game/curves.js";
import {
  s as v
} from "/js/engine/filter.js";
import {
  _ as y,
  d as b,
  f as x,
  g as S,
  o as C,
  p as re,
  t as w,
  u as ie
} from "/js/game/textures.js";
import {
  o as T
} from "/js/game/release.js";
import {
  T as ae,
  d as oe,
  l as D,
  p as k,
  w as fan,
  y as A
} from "/js/game/indicator-shapes.js";
import {
  O as j,
  k as M
} from "/js/rules/rules.js";
import {
  n as N
} from "/js/game/visual-random.js";
import {
  n as P
} from "/js/effects/drain-art.js";
import {
  i as F,
  o as I
} from "/js/effects/air-blade-shapes.js";
import {
  n as L,
  t as R
} from "/js/effects/grass-palette.js";
var z = {
    parada: .05,
    corte: .26,
    disipa: .22
  },
  B = .04,
  V = class {
    caster;
    move;
    radio;
    velocidad;
    dir;
    hojas;
    id = ne();
    t = 0;
    bloqueado = !0;
    ctx;
    soltarEn;
    hitsAtStart;
    golpes = new Map;
    constructor(e, t, n, r, cfg = k) {
      this.ctx = e, this.caster = t, this.move = n, this.cfg = cfg, this.fxm = cfg.fx ?? 1, this.radio = n.radio ?? 14, this.velocidad = n.velocidad ?? 620, this.dir = re(t.pos, r, o(t.direction));
      let i = fan(t.pos, this.dir, x(n) || 210, cfg);
      this.soltarEn = cfg.carga + (cfg.cuchillas - 1) * cfg.entreCuchillas + B, this.hitsAtStart = t.hitsTaken, this.hojas = i.map(e => ({
        plan: e,
        info: {
          owner: t,
          move: n,
          pos: e.origen,
          vel: {
            x: 0,
            z: 0
          },
          radio: this.radio
        },
        estado: `espera`,
        pos: e.origen,
        since: 0,
        blanco: null
      })), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Strike`, `Attack`), t.lockControl(!0)
    }
    update(e) {
      this.t += e;
      let t = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart;
      if (t && this.bloqueado)
        for (let e of this.hojas) e.estado === `espera` && this.dispersar(e);
      this.bloqueado && (t || this.t >= this.soltarEn) && this.desbloquear();
      for (let e of this.hojas) this.updateHoja(e);
      return !this.bloqueado && this.hojas.every(e => e.estado === `fin`)
    }
    destroy() {
      this.desbloquear();
      for (let e of this.hojas) T(this.ctx).delete(e.info)
    }
    updateHoja(e) {
      switch (e.estado) {
        case `espera`:
          if (this.t < e.plan.sale) return;
          this.lanzar(e), this.volar(e);
          return;
        case `vuelo`:
          this.volar(e);
          return;
        case `corte`:
          this.corteTerminado(e) && (e.estado = `fin`);
          return;
        case `disipa`:
          m(this.t - e.since, 0, z.disipa) >= 1 && (e.estado = `fin`);
          return;
        case `fin`:
          return
      }
    }
    corteTerminado(e) {
      let t = this.t - e.since;
      return (t <= z.parada ? .05 : m(t, z.parada, z.corte)) >= 1
    }
    lanzar(e) {
      e.estado = `vuelo`, e.since = this.t, e.pos = e.plan.origen, e.info.vel = {
        x: e.plan.dir.x * this.velocidad,
        z: e.plan.dir.z * this.velocidad
      }, T(this.ctx).add(e.info), this.emitirHoja(e, `lanza`)
    }
    volar(e) {
      let t = A(e.plan, this.t, this.velocidad),
        o = d(this.ctx, this.caster).filter(e => !e.isInvulnerable && a(`proyectil`, e.estado) > 0).map(ee),
        c = s(n(this.ctx), e.pos, t.pos),
        l = ae(e.pos, c.pos, o, this.radio + u.bodyRadius, this.golpes, this.cfg.golpesMax);
      if (l) {
        e.pos = l.pos, this.cortar(e, l.id, l.pos);
        return
      }
      e.pos = c.pos, e.info.pos = c.pos;
      let f = i(n(this.ctx), c.pos, r.tramo);
      c.choco && te(`proyectilesEnMuro`), (t.agotada || f || c.choco) && this.terminarVuelo(e, `disipa`)
    }
    cortar(e, t, n) {
      this.terminarVuelo(e, `corte`), e.blanco = t;
      let r = g(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        factor: this.cfg.factor,
        knockback: this.cfg.empuje,
        stun: this.cfg.aturdimiento,
        critico: this.cfg.critico
      }, n);
      this.golpes.set(t, (this.golpes.get(t) ?? 0) + 1), this.cfg.alGolpear?.(this, r), this.emitirHoja(e, `corte`, {
        a: t,
        dano: r?.dano ?? 0
      })
    }
    terminarVuelo(e, t) {
      e.estado = t, e.since = this.t, T(this.ctx).delete(e.info), t === `disipa` && this.emitirHoja(e, `disipa`)
    }
    dispersar(e) {
      e.estado = `disipa`, e.since = this.t, e.pos = e.plan.origen, this.emitirHoja(e, `disipa`)
    }
    desbloquear() {
      this.bloqueado && (this.bloqueado = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirHoja(e, t, n = {}) {
      _(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: t,
        t: this.t,
        en: e.pos,
        ...n
      })
    }
  },
  H = {
    ancho: .36,
    giro: 15,
    estelaDeGiro: .3,
    escorzoMin: .5
  },
  U = {
    front: 1.5,
    side: 1.5,
    back: 3.2
  };

function W(e = H.ancho) {
  let t = (1 - e * e) / (2 * e);
  return {
    c: t,
    r: t + e
  }
}

function G(e, t = 0, n = H.giro) {
  return t + e * n
}

function K(e, t, n, r, i = H.escorzoMin) {
  let a = F(e, t, n, r),
    o = Math.hypot(a.fx, a.fy),
    s = Math.hypot(a.ax, a.ay);
  if (o >= s * i || o < 1e-9) return a;
  let c = s * i / o;
  return {
    fx: a.fx * c,
    fy: a.fy * c,
    ax: a.ax,
    ay: a.ay
  }
}

function q(e, t, n, r = 1, i = 1) {
  let a = U.front * r,
    o = U.side * r,
    s = Math.max(a, U.back * i),
    c = (r, i) => [e + n.fx * r + n.ax * i, t + n.fy * r + n.ay * i];
  return {
    positions: new Float32Array([...c(-s, -o), ...c(a, -o), ...c(a, o), ...c(-s, o)]),
    uvs: new Float32Array([-s, -o, a, -o, a, o, -s, o])
  }
}

function ce(e, t, n, r = 18) {
  let i = r * (1 - Math.min(1, Math.max(0, e)) * .85),
    a = t + n * 11;
  return {
    x: Math.cos(a) * i,
    y: Math.sin(a) * i * .45
  }
}
var J = e => e.toFixed(4),
  Y = W(),
  le = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uPower;
uniform float uBurst;
uniform float uFade;
uniform float uSpin;
uniform float uWide;
uniform float uTrail;
uniform vec4 uColor;

${ie}
${R}

${C}

const float W = ${J(H.ancho)};
const float LC = ${J(Y.c)};
const float LR = ${J(Y.r)};
const float FRONT = ${J(U.front)};
const float SIDE = ${J(U.side)};
const float BACK = ${J(U.back)};
const float SPIN_GAP = ${J(H.estelaDeGiro)};

// distancia a la hoja en medios anchos (−1 en el centro, 0 en el borde)
float leafD(vec2 q) {
  return (max(length(q - vec2(0.0, LC)), length(q + vec2(0.0, LC))) - LR) / W;
}

vec2 rot(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float grow = mix(0.35, 1.0, uPower);
  // al cortar se estira a lo largo de su filo (el tajo) y se afina
  float stretch = 1.0 + uBurst * 1.5;
  float thin = 1.0 - uBurst * 0.45;

  // savia que corre por la hoja: ruido en el espacio del quad (una vez, no por muestra)
  vec2 w = vec2(noise(p * 2.4 + vec2(t * 3.0, 0.0) + uSeed), noise(p * 2.7 - vec2(0.0, t * 2.6) + uSeed + 4.1)) - 0.5;
  float n = fbm(p * 3.1 + w * 1.5 + vec2(-t * 6.0, 0.0) + uSeed);
  float n2 = fbm(p * 7.5 + w * 2.2 + vec2(t * 4.0, -t * 3.0) + uSeed * 1.7);

  vec3 pc = vec3(0.0);
  float a = 0.0;
  float dMin = 10.0;
  // tres muestras del giro: la hoja de ahora y dos fantasmas atrás en el giro (desenfoque de giro)
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float wgt = i == 0 ? 1.0 : (i == 1 ? 0.42 : 0.18);
    wgt *= i == 0 ? 1.0 : (1.0 - uBurst);
    vec2 q = rot(p, uSpin - fi * SPIN_GAP) / grow;
    q.x /= stretch;
    q.y /= thin;
    float d = leafD(q);
    dMin = min(dMin, d);
    float erode = (n - 0.5) * (0.35 + uFade * 1.6 + uBurst * 1.4) + (n2 - 0.5) * 0.18 + uFade * 0.5 + uBurst * uBurst * 0.9;
    float dd = d + erode;
    float body = 1.0 - smoothstep(-0.55, 0.15, dd);
    // filo brillante: banda blanda justo adentro del borde
    float edge = exp(-pow((dd + 0.2) / 0.24, 2.0)) * smoothstep(0.3, 0.6, n2 + 0.2);
    // nervadura encendida en el medio, que se pierde hacia las puntas
    float vein = exp(-pow(q.y / 0.05, 2.0)) * (1.0 - smoothstep(0.55, 0.95, abs(q.x))) * body;
    float flow = smoothstep(0.35, 0.75, n + 0.15 * sin(q.x * 9.0 - t * 22.0));
    vec3 bodyCol = mix(G_DEEP, G_LEAF, clamp(0.35 + flow * 0.65 - dd * 0.25, 0.0, 1.0));
    float aBody = body * (0.62 + 0.25 * flow);
    vec3 c = bodyCol * aBody + mix(G_LIME, G_PALE, 0.4) * vein * 1.1 + G_PALE * edge * (1.1 + uBurst * 1.4);
    float aa = aBody + vein * 0.35 + edge * 0.7;
    pc += c * wgt;
    a += aa * wgt;
  }
  pc /= 1.6;
  a /= 1.6;

  // halo verde alrededor de la hoja (alfa real: tiñe sin virar a amarillo)
  float halo = exp(-pow(max(dMin, 0.0) / (1.6 + uBurst * 2.0), 2.0)) * (1.0 - uFade);
  pc += G_LEAF * halo * (0.22 + uBurst * 0.35);
  a += halo * (0.2 + uBurst * 0.2);

  // el tajo al cortar: luz larga y fina a lo largo de la hoja estirada, que destella y se apaga
  if (uBurst > 0.0) {
    vec2 q = rot(p, uSpin) / grow;
    float slash = exp(-pow(q.y / (0.05 + uBurst * 0.12), 2.0)) * (1.0 - smoothstep(0.4, 2.3, abs(q.x))) * sin(3.14159 * clamp(uBurst * 1.3, 0.0, 1.0));
    slash *= smoothstep(0.25, 0.55, n2 + 0.15);
    pc += mix(G_PALE, vec3(1.0), 0.5) * slash * 1.2;
    a += slash * 0.8;
  }

  // estela de viento detrás: hilos verde pálido estirados que se deshilachan
  float along = clamp(-p.x / (BACK * uTrail + 1e-3), 0.0, 1.0);
  float behind = smoothstep(0.35, -0.3, p.x) * (1.0 - smoothstep(0.45, 1.0, along));
  float lane = fbm(vec2(p.x * 0.9 + t * 9.0, p.y * 5.5 + uSeed));
  float streaks = smoothstep(0.55, 0.85, lane) * (1.0 - smoothstep(0.35, 0.95, abs(p.y)));
  float ribbon = exp(-pow(p.y / (0.22 + along * 0.35), 2.0)) * pow(1.0 - along, 1.5) * smoothstep(0.3, 0.6, fbm(vec2(p.x * 1.6 + t * 12.0, p.y * 3.0 - uSeed)));
  float trail = (streaks * 0.45 + ribbon * 0.4) * behind * (1.0 - uBurst) * (1.0 - uFade * 0.7);
  pc += mix(G_LEAF, G_PALE, 0.55) * trail * 0.5;
  a += trail * 0.38;

  // todo llega a cero antes del borde del quad
  float ex = p.x >= 0.0 ? p.x / (FRONT * uWide) : -p.x / max(FRONT * uWide, BACK * uTrail);
  float ey = abs(p.y) / (SIDE * uWide);
  float mask = 1.0 - smoothstep(0.72, 0.97, max(ex, ey));
  float k = mask * uAlpha * smoothstep(0.0, 0.25, uPower);
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  X = 1.5,
  ue = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = q(0, 0, {
        fx: 1,
        fy: 0,
        ax: 0,
        ay: 1
      });
      this.geometry = new y({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      let i = e => ({
        value: e,
        type: `f32`
      });
      this.shader = e.from({
        gl: {
          vertex: b,
          fragment: le,
          name: `razor-leaf`
        },
        resources: {
          leafUniforms: {
            uTime: i(0),
            uSeed: i(n),
            uAlpha: i(1),
            uPower: i(0),
            uBurst: i(0),
            uFade: i(0),
            uSpin: i(0),
            uWide: i(1),
            uTrail: i(1)
          }
        }
      }), this.u = this.shader.resources.leafUniforms.uniforms, this.mesh = new S({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0;
      if (this.mesh.visible = t, !t) return;
      let n = 1 + e.burst * X,
        r = Math.max(.05, e.trail),
        i = q(e.x, e.y, e.axes, n, r);
      this.geometry.positions = i.positions, this.geometry.uvs = i.uvs;
      let a = this.u;
      a.uTime = e.time, a.uAlpha = e.alpha, a.uPower = e.power, a.uBurst = e.burst, a.uFade = e.fade, a.uSpin = e.spin, a.uWide = n, a.uTrail = r
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  Z = {
    altura: 16,
    aparece: .1,
    estela: .12,
    orbita: 20
  },
  Q = {
    motes: 34,
    wind: 26,
    fleck: 6,
    windup: 80
  },
  de = class {
    ctx;
    regla;
    caster;
    glow;
    leaves;
    windupAcc = 0;
    swirlAcc = 0;
    coneAcc = 0;
    flashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.leaves = t.hojas.map((e, n) => ({
        mesh: new ue,
        spin: 0,
        axes: {
          fx: 1,
          fy: 0,
          ax: 0,
          ay: 1
        },
        cutScreen: {
          x: 0,
          y: 0,
          scale: 1
        },
        acc: {
          motes: 0,
          wind: 0,
          fleck: 0,
          gust: 0
        },
        visto: `espera`,
        phase: n / t.hojas.length * Math.PI * 2
      })), this.glow = new v(w().glow), this.glow.anchor.set(.5), this.glow.tint = L.glow, this.glow.visible = !1, e.fx.world.addChild(this.glow);
      for (let t of this.leaves) e.fx.world.addChild(t.mesh.mesh)
    }
    update(e) {
      return this.updateWindup(e), this.emitConeWind(e), this.regla.hojas.forEach((t, n) => {
        let r = this.leaves[n];
        r && this.updateLeaf(t, r, e)
      }), !this.regla.bloqueado && this.regla.hojas.every(e => e.estado === `fin`)
    }
    destroy() {
      for (let e of this.leaves) e.mesh.destroy();
      this.glow.destroy()
    }
    launchPoint() {
      let e = this.regla.dir,
        t = c(this.caster.x + e.x * this.regla.cfg.salida, this.caster.z + e.z * this.regla.cfg.salida, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - Z.altura * t.scale,
        scale: t.scale
      }
    }
    updateWindup(e) {
      let t = this.regla.bloqueado && this.regla.hojas.some(e => e.estado === `espera`);
      if (this.glow.visible = t, !t) return;
      let n = this.launchPoint(),
        r = m(this.regla.t, 0, this.regla.cfg.carga);
      this.glow.position.set(n.x, n.y), this.glow.scale.set((.2 + .24 * h(r)) * n.scale * (.92 + Math.random() * .16)), this.glow.alpha = .32, this.regla.cfg.remolino && this.swirl(n, e, r);
      let i = w();
      for (this.windupAcc += e * Q.windup * this.regla.fxm; this.windupAcc >= 1;) {
        --this.windupAcc;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 18) * n.scale,
          r = .2 + Math.random() * .08,
          a = -Math.cos(e) * t / r - Math.sin(e) * t * .8 / r,
          o = (-Math.sin(e) * t / r + Math.cos(e) * t * .8 / r) * .5;
        this.ctx.fx.particles.spawn({
          texture: i.disc,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .5,
          vx: a,
          vy: o,
          life: r,
          scaleFrom: .035 * n.scale,
          scaleTo: .012 * n.scale,
          alphaFrom: .9,
          alphaTo: .1,
          tint: Math.random() < .5 ? L.lime : L.pale,
          depthScale: n.scale
        })
      }
    }
    // Leaf Storm: leaves whirl around the caster while the move charges, faster and tighter as it gets close to firing
    swirl(n, e, r) {
      let i = P().leaf;
      for (this.swirlAcc += e * this.regla.cfg.remolino * (.5 + r); this.swirlAcc >= 1;) {
        --this.swirlAcc;
        let e = Math.random() * Math.PI * 2,
          t = (48 - 20 * r + Math.random() * 22) * n.scale,
          a = (150 + Math.random() * 90 + 140 * r) * n.scale;
        this.ctx.fx.particles.spawn({
          texture: i,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .5,
          vx: -Math.sin(e) * a,
          vy: Math.cos(e) * a * .5 - 24 * n.scale,
          drag: 1.4,
          life: .32 + Math.random() * .2,
          scaleFrom: (.2 + Math.random() * .1) * n.scale,
          scaleTo: .12 * n.scale,
          alphaFrom: .95,
          alphaTo: 0,
          tint: Math.random() < .5 ? L.leaf : L.lime,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 24,
          depthScale: n.scale
        })
      }
    }
    updateLeaf(e, t, n) {
      let r = t.visto;
      switch (t.visto = e.estado, r === `espera` && e.estado !== `espera` && e.estado !== `disipa` && this.lanzamiento(e), e.estado === `corte` && r !== `corte` && this.corte(e, t), e.estado) {
        case `espera`:
          this.drawOrbit(e, t);
          return;
        case `vuelo`:
          this.drawFly(e, t, n);
          return;
        case `corte`:
          this.drawCut(e, t);
          return;
        case `disipa`:
          this.drawFade(e, t);
          return;
        case `fin`:
          t.mesh.hide();
          return
      }
    }
    drawOrbit(e, t) {
      let n = this.launchPoint(),
        r = this.regla.t,
        i = ce(m(r, 0, e.plan.sale), t.phase, r, Z.orbita);
      t.spin = G(r, t.phase), t.axes = K(e.plan.origen, e.plan.dir, this.regla.radio, this.ctx.fx.camX), t.mesh.draw({
        x: n.x + i.x * n.scale,
        y: n.y + i.y * n.scale,
        axes: t.axes,
        power: h(r / Z.aparece) * .9,
        burst: 0,
        fade: 0,
        spin: t.spin,
        trail: .05,
        time: r + t.phase,
        alpha: 1
      })
    }
    lanzamiento(e) {
      this.ctx.fx.shake(.7 * (this.regla.cfg.sacude ?? 1), .05);
      let t = this.launchPoint(),
        n = I(K(e.plan.origen, e.plan.dir, this.regla.radio, this.ctx.fx.camX)),
        r = w();
      this.ctx.fx.particles.burst(Math.round(4 * this.regla.fxm), () => {
        let e = (Math.random() - .5) * 1.2,
          i = (160 + Math.random() * 120) * t.scale;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: (n.x - n.y * e) * i,
          vy: (n.y + n.x * e) * i,
          drag: 5,
          life: .14 + Math.random() * .06,
          scaleFrom: .18 * t.scale,
          scaleTo: .05 * t.scale,
          alphaFrom: .65,
          alphaTo: 0,
          tint: L.pale,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: t.scale
        }
      })
    }
    screenOf(e) {
      let t = c(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - Z.altura * t.scale,
        scale: t.scale
      }
    }
    drawFly(e, t, n) {
      let r = this.regla.t,
        i = this.screenOf(e.pos),
        a = r - e.since;
      t.axes = K(e.pos, e.plan.dir, this.regla.radio, this.ctx.fx.camX), t.spin = G(r, t.phase),       t.mesh.draw({
        x: i.x,
        y: i.y,
        axes: t.axes,
        power: 1,
        burst: 0,
        fade: 0,
        spin: t.spin,
        // with a forward wind cone the leaf trail stays short so parallel streaks don't fight the cone
        trail: f(.2, this.regla.cfg.rafagasCono ? .35 : 1, h(a / Z.estela)),
        time: r + t.phase,
        alpha: 1
      }), this.emitFlight(t, n, i)
    }
    corte(e, t) {
      let n = e.blanco;
      if (!n) return;
      let r = n.bodyScreenPoint,
        i = this.screenOf(e.pos);
      t.cutScreen = {
        x: f(i.x, r.x, .65),
        y: f(i.y, r.y, .65),
        scale: n.depthScale
      }, t.axes = K(n.pos, e.plan.dir, this.regla.radio, this.ctx.fx.camX), this.ctx.fx.shake(2.2 * (this.regla.cfg.sacude ?? 1), .08), this.flashed || (this.flashed = !0, this.ctx.fx.flash(L.pale, .06, .07)), this.burstParticles(t, n), this.drawCut(e, t)
    }
    drawCut(e, t) {
      let n = this.regla.t - e.since,
        r = n <= z.parada ? .05 : m(n, z.parada, z.corte);
      t.mesh.draw({
        x: t.cutScreen.x,
        y: t.cutScreen.y,
        axes: t.axes,
        power: 1,
        burst: Math.max(.05, h(r)),
        fade: Math.max(0, r * 1.3 - .35),
        spin: t.spin,
        trail: .05,
        time: this.regla.t + t.phase,
        alpha: 1 - Math.max(0, (r - .7) / .3)
      })
    }
    drawFade(e, t) {
      let n = this.regla.t,
        r = m(n - e.since, 0, z.disipa),
        i = this.regla.velocidad * z.disipa * .22 * h(r),
        a = {
          x: e.pos.x + e.plan.dir.x * i,
          z: e.pos.z + e.plan.dir.z * i
        },
        o = this.screenOf(a);
      t.mesh.draw({
        x: o.x,
        y: o.y,
        axes: K(a, e.plan.dir, this.regla.radio, this.ctx.fx.camX),
        power: 1,
        burst: 0,
        fade: r,
        spin: G(n, t.phase, 15 * (1 - r * .6)),
        trail: 1 - r * .7,
        time: n + t.phase,
        alpha: 1 - r * r
      })
    }
    emitFlight(e, t, n) {
      let r = w(),
        i = I(e.axes),
        a = this.regla.velocidad * n.scale,
        o = e.axes;
      for (e.acc.motes += t * Q.motes * this.regla.fxm; e.acc.motes >= 1;) {
        --e.acc.motes;
        let t = e.spin + Math.random() * Math.PI * 2,
          s = .8 + Math.random() * .3,
          c = n.x + (o.fx * Math.cos(t) + o.ax * Math.sin(t)) * s,
          l = n.y + (o.fy * Math.cos(t) + o.ay * Math.sin(t)) * s;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: c,
          y: l,
          vx: i.x * a * .1 + (Math.random() - .5) * 30 * n.scale,
          vy: i.y * a * .1 - (6 + Math.random() * 14) * n.scale,
          drag: 3,
          life: .3 + Math.random() * .2,
          scaleFrom: .03 * n.scale,
          scaleTo: .01 * n.scale,
          alphaFrom: .95,
          alphaTo: 0,
          tint: Math.random() < .6 ? L.lime : L.pale,
          depthScale: n.scale
        })
      }
      // Leaf Storm cone mode: no per-leaf parallel wind (that reads as a tube). Cone gusts come from emitConeWind.
      if (!this.regla.cfg.rafagasCono)
        for (e.acc.wind += t * Q.wind * this.regla.fxm; e.acc.wind >= 1;) {
          --e.acc.wind;
          let t = (Math.random() * 2 - 1) * .8;
          this.ctx.fx.particles.spawn({
            texture: r.streak,
            x: n.x - i.x * 6 * n.scale + o.ax * t,
            y: n.y - i.y * 6 * n.scale + o.ay * t,
            vx: i.x * a * .22,
            vy: i.y * a * .22,
            drag: 6,
            life: .13 + Math.random() * .07,
            scaleFrom: (.14 + Math.random() * .08) * n.scale,
            scaleTo: .04 * n.scale,
            alphaFrom: .38,
            alphaTo: 0,
            tint: L.pale,
            faceVelocity: !0,
            stretch: 1.6,
            depthScale: n.scale
          })
        }
      e.acc.fleck += t * Q.fleck * this.regla.fxm, this.regla.cfg.rafagas && !this.regla.cfg.rafagasCono && this.gust(e, t, n, i, a, o, r);
      let s = P().leaf;
      for (; e.acc.fleck >= 1;) --e.acc.fleck, this.ctx.fx.particles.spawn({
        texture: s,
        x: n.x,
        y: n.y,
        vx: i.x * a * .12 + (Math.random() - .5) * 50 * n.scale,
        vy: i.y * a * .12 - 25 * n.scale,
        gravity: 55 * n.scale,
        drag: 2.4,
        life: .55 + Math.random() * .3,
        scaleFrom: .22 * n.scale,
        scaleTo: .16 * n.scale,
        alphaFrom: .9,
        alphaTo: 0,
        tint: Math.random() < .5 ? L.leaf : L.lime,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 16,
        depthScale: n.scale
      })
    }
    // Leaf Storm: tight wind cone that runs the full leaf reach (to where the blades end)
    emitConeWind(dt) {
      let half = this.regla.cfg.rafagasCono;
      if (!half || this.regla.bloqueado) return;
      if (!this.regla.hojas.some(h => h.estado === `vuelo` || h.estado === `corte`)) return;
      let rate = this.regla.cfg.rafagas || 90,
        reach = this.regla.move?.alcance ?? 230,
        launch = this.launchPoint(),
        tipW = c(this.caster.x + this.regla.dir.x * reach, this.caster.z + this.regla.dir.z * reach, this.ctx.fx.camX),
        tipX = tipW.sx,
        tipY = tipW.sy - Z.altura * tipW.scale,
        dx = tipX - launch.x,
        dy = tipY - launch.y,
        dist = Math.hypot(dx, dy) || 1,
        ang0 = Math.atan2(dy, dx),
        tex = w(),
        // screen travel time ≈ world reach / leaf speed
        travel = reach / Math.max(1, this.regla.velocidad);
      for (this.coneAcc += dt * rate; this.coneAcc >= 1;) {
        --this.coneAcc;
        let ang = ang0 + (Math.random() * 2 - 1) * half,
          // spawn along the cone toward the tip so wind fills up to where leaves end
          u = Math.random(),
          along = u * dist * .95,
          remain = Math.max(.1, (1 - u) * travel * 1.2 + .06),
          spd = dist / Math.max(.12, travel) * (.9 + Math.random() * .25);
        this.ctx.fx.particles.spawn({
          texture: tex.streak,
          x: launch.x + Math.cos(ang) * along + (Math.random() - .5) * 4 * launch.scale,
          y: launch.y + Math.sin(ang) * along + (Math.random() - .5) * 3 * launch.scale,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          drag: .55,
          life: remain,
          scaleFrom: (.2 + Math.random() * .14) * launch.scale,
          scaleTo: .04 * launch.scale,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .55 ? L.pale : L.lime,
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: launch.scale
        })
      }
    }
    // Optional non-cone gusts alongside each leaf (Razor Leaf / other fans without rafagasCono)
    gust(e, t, n, i, a, o, r) {
      for (e.acc.gust += t * this.regla.cfg.rafagas; e.acc.gust >= 1;) {
        --e.acc.gust;
        let s = (Math.random() * 2 - 1) * 2.6,
          c = .35 + Math.random() * .35;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: n.x - i.x * (4 + Math.random() * 16) * n.scale + o.ax * s,
          y: n.y - i.y * (4 + Math.random() * 16) * n.scale + o.ay * s,
          vx: i.x * a * c,
          vy: i.y * a * c,
          drag: 3,
          life: .16 + Math.random() * .14,
          scaleFrom: (.22 + Math.random() * .16) * n.scale,
          scaleTo: .05 * n.scale,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? L.pale : L.lime,
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: n.scale
        })
      }
    }
    burstParticles(e, t) {
      let n = w(),
        r = P().leaf,
        i = t.depthScale,
        a = e.cutScreen;
      this.ctx.fx.particles.burst(Math.round(10 * this.regla.fxm), () => {
        let e = Math.random() * Math.PI * 2,
          t = (150 + Math.random() * 170) * i;
        return {
          texture: n.streak,
          x: a.x,
          y: a.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7,
          drag: 5,
          life: .15 + Math.random() * .1,
          scaleFrom: .24 * i,
          scaleTo: .05 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: N(L.sparks),
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(7 * this.regla.fxm), () => ({
        texture: r,
        x: a.x + (Math.random() - .5) * 8 * i,
        y: a.y + (Math.random() - .5) * 8 * i,
        vx: (Math.random() - .5) * 190 * i,
        vy: -(50 + Math.random() * 90) * i,
        gravity: 170 * i,
        drag: 1.6,
        life: .6 + Math.random() * .35,
        scaleFrom: (.16 + Math.random() * .12) * i,
        scaleTo: .08 * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: [L.leaf, L.lime, L.deep][Math.floor(Math.random() * 3)],
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 22,
        stretch: .6 + Math.random() * .5,
        depthScale: i
      })), this.ctx.fx.particles.burst(Math.round(6 * this.regla.fxm), () => ({
        texture: n.disc,
        x: a.x,
        y: a.y,
        vx: (Math.random() - .5) * 160 * i,
        vy: -(30 + Math.random() * 80) * i,
        gravity: 260 * i,
        drag: 1,
        life: .4 + Math.random() * .2,
        scaleFrom: .035 * i,
        scaleTo: .02 * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: L.sap,
        depthScale: i
      }))
    }
  };

function $(e, t, n, r, i, cfg) {
  let a = new V(e, t, n, M(e, t, n, r), cfg);
  return i?.(a), p(e).add(a), !0
}

// cfg: the fan of leaves (same fields as the default one in indicator-shapes.js) and, optionally,
// fx (particle multiplier), sacude (shake multiplier), remolino (leaves whirling while it charges) and
// alGolpear(cast, hit) (called each time a leaf hits)
function createLeafAttack(reglas, cfg = k) {
  let abanico = (caster, dir, move) => fan(caster.pos, dir, x(move) || 210, cfg);
  return {
    ...reglas,
    cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new de(e, t)), cfg),
    bot: {
      wants: (e, {
        d: t
      }) => t <= x(e) * .85,
      alcanzaAire: !0
    },
    indicator: {
      draw(e, t) {
        let n = j(t, t.facing);
        e.leafFan.draw(abanico(t.caster, n, t.move), t.move, u.bodyRadius, e.cam, e.time, e.hitK), e.feetRing(t.caster, n)
      },
      wouldHit(e) {
        let t = abanico(e.caster, j(e, e.toCursor), e.move);
        return D(e, `proyectil`).some(n => oe(t, e.move.radio ?? 14, n.radioDeGolpe, n.pos))
      }
    }
  }
}
// Every leaf has the high critical chance. Leaf Storm, built with the same function, does not
var fe = createLeafAttack(l, {
  ...k,
  critico: critChance.alto
});
export {
  createLeafAttack,
  fe as
  default
};
