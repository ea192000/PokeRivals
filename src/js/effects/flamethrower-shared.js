import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Oa as n,
  Pi as r,
  Ta as i,
  Ui as a,
  Xi as o,
  ja as s
} from "/js/rules/regions.js";
import {
  $ as c,
  Gt as l,
  a as u,
  c as d,
  f as ee,
  ht as te,
  l as f,
  n as p,
  v as m,
  vt as h,
  yt as g
} from "/js/game/curves.js";
import {
  l as ne
} from "/js/engine/filter.js";
import {
  _ as re,
  d as ie,
  f as _,
  g as v,
  n as y,
  p as b,
  t as x,
  u as S
} from "/js/game/textures.js";
import {
  o as C,
  r as w
} from "/js/game/release.js";
import {
  a as T,
  c as E,
  i as D,
  l as ae,
  n as O,
  o as k,
  r as A,
  s as j,
  t as M
} from "/js/game/stream.js";
import {
  n as N
} from "/js/game/visual-random.js";
import {
  r as P
} from "/js/game/pixels.js";
import {
  n as F
} from "/js/game/water-puddle.js";
import {
  t as I
} from "/js/engine/tinted-sprite.js";
import {
  n as L,
  r as R,
  t as z
} from "/js/effects/flame-stream.js";
var B = {
    aviso: r.corto
  },
  V = 24,
  H = 820,
  U = .75,
  W = class {
    caster;
    move;
    id = te();
    alcance;
    radio;
    speed;
    history = [];
    sweep = {
      min: 0,
      max: 0
    };
    refDir;
    dir;
    boca;
    eje = [];
    span = {
      cola: 0,
      frente: 0
    };
    reach = 0;
    phase = `windup`;
    t = 0;
    time = 0;
    pourStart = 0;
    pourFor;
    lastAim;
    ctx;
    info;
    hitsAtStart;
    golpes = new Map;
    finished = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = _(n), this.radio = n.radio ?? V, this.speed = n.velocidad ?? H, this.pourFor = n.duracion ?? U, this.dir = b(t.pos, r, o(t.direction)), this.refDir = this.dir, this.lastAim = r, this.boca = O(t.pos, this.dir), this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio,
        contacto: `chorro`
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`)
    }
    get tiempoDeFuego() {
      return this.time - this.pourStart
    }
    update(e) {
      switch (this.t += e, this.time += e, this.phase) {
        case `windup`:
          return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.emitirFase(`ahogo`), !0) : (this.updateWindup(e), !1);
        case `pour`:
        case `tail`:
          return this.updateFuego(e);
        case `linger`:
          return !0
      }
    }
    destroy() {
      this.finish(), C(this.ctx).delete(this.info)
    }
    updateWindup(e) {
      this.steer(e), this.ubicarBoca(), f(this.t, 0, B.aviso) >= 1 && this.startPour()
    }
    startPour() {
      this.phase = `pour`, this.t = 0, this.pourStart = this.time, this.caster.playHold(`Shoot`), this.ubicarBoca(), this.refDir = this.dir, this.sweep.min = 0, this.sweep.max = 0, this.history.push({
        t: 0,
        boca: this.boca,
        dir: this.dir
      }), C(this.ctx).add(this.info), this.emitirFase(`suelta`)
    }
    updateFuego(e) {
      let t = this.tiempoDeFuego,
        n = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart;
      this.phase === `pour` && (t >= this.pourFor || n) && this.endPour(t, n), this.phase === `pour` && this.emitDirection(e, t);
      let r = ae(t, this.pourFor, this.speed, this.alcance);
      return this.span = r, this.eje = A(this.history, t, r, this.speed, 24), this.reach = Math.max(this.reach, r.frente), this.info.pos = this.puntoDelFuego(r.cola, t), this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, this.updateHits(), this.phase === `tail` && r.frente - r.cola <= .001 && this.enterLinger()
    }
    endPour(e, t) {
      this.pourFor = e, this.phase = `tail`, this.emitirFase(`cola`), w(this.caster), t && this.emitirFase(`corte`)
    }
    enterLinger() {
      return this.phase = `linger`, C(this.ctx).delete(this.info), this.emitirFase(`apaga`), !0
    }
    emitDirection(e, t) {
      this.steer(e), this.ubicarBoca(), this.history.push({
        t,
        boca: this.boca,
        dir: this.dir
      });
      let r = this.refDir,
        i = n.atan2(r.x * this.dir.z - r.z * this.dir.x, r.x * this.dir.x + r.z * this.dir.z);
      this.sweep.min = Math.min(this.sweep.min, i), this.sweep.max = Math.max(this.sweep.max, i)
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t;
      let n = b(this.caster.pos, t, this.dir);
      this.dir = T(this.dir, n, M.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    updateHits() {
      for (let e of c(this.ctx, this.caster)) {
        let prSalto = e.isJumping && e.estado === `aire`;
        if (!prSalto && a(`chorro`, e.estado) === 0 || e.isInvulnerable || !j(this.eje, this.alcance, this.radio, e.pos, e.radioDeGolpe)) continue;
        let t = this.golpes.get(e);
        if (!E(t, this.time)) continue;
        let n = m(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: prSalto ? `proyectil` : `chorro`,
          factor: 1 / M.golpesMax,
          knockback: M.empuje,
          stun: M.aturdimiento
        }, this.boca);
        n && (this.golpes.set(e, {
          golpes: (t?.golpes ?? 0) + 1,
          ultimo: this.time
        }), this.emitirFase(`golpe`, e, n.dano), !t && (this.emitirFase(`contacto`, e), n.efectividad > 0 && i(this.move.quemar ?? 0, l(this.ctx).siguiente) && ee(this.ctx, e)))
      }
    }
    ubicarBoca() {
      this.boca = O(this.caster.pos, this.dir)
    }
    puntoDelFuego(e, t) {
      if (this.history.length === 0) return {
        x: this.boca.x + this.dir.x * e,
        z: this.boca.z + this.dir.z * e
      };
      let n = D(this.history, t - e / this.speed);
      return {
        x: n.boca.x + n.dir.x * e,
        z: n.boca.z + n.dir.z * e
      }
    }
    emitirFase(e, t, n) {
      g(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n
      })
    }
    finish() {
      this.finished || (this.finished = !0, (this.phase === `windup` || this.phase === `pour`) && w(this.caster))
    }
  },
  G = {
    cool: .7,
    hold: 1,
    fadeTime: 1.6
  },
  K = G.hold + G.fadeTime;

function q(e) {
  return e <= 0 ? {
    heat: 1,
    fade: 0
  } : {
    heat: Math.exp(-e / G.cool),
    fade: e <= G.hold ? 0 : p(Math.min(1, (e - G.hold) / G.fadeTime))
  }
}
var oe = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uRadio;     // medio lado de la grilla (mundo)
uniform vec2 uBoca;       // boca respecto del centro de la grilla (mundo)
uniform vec2 uDir;        // dirección de referencia (la primera con que salió el fuego)
uniform vec2 uSweep;      // ángulos extremos que barrió, respecto de uDir (radianes)
uniform float uReach;     // hasta dónde llegó el fuego desde la boca
uniform float uAlcance;
uniform float uRadioPunta;
uniform float uRadioBoca;
uniform float uApertura;
uniform float uHeat;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 CHAR = vec3(0.16, 0.10, 0.06);
const vec3 DEEP = vec3(0.07, 0.04, 0.03);
const float EMBER_CELL = 5.0;

${S}
${R}

${y}

void main() {
  vec2 wp = vUV * uRadio;
  vec2 rel = wp - uBoca;
  // abanico barrido: dentro de los ángulos extremos la distancia al eje es cero; afuera, la del rayo más cercano
  float dist = length(rel);
  float ang = atan(uDir.x * rel.y - uDir.y * rel.x, dot(uDir, rel));
  float da = min(1.5707, max(0.0, max(uSweep.x - ang, ang - uSweep.y)));
  float along = dist * cos(da);
  float across = dist * sin(da);
  float k = clamp(along / uAlcance, 0.0, 1.0);
  float wR = uRadioBoca + (uRadioPunta - uRadioBoca) * pow(k, uApertura);

  // huella quemada: el cono un poco más angosto, con borde comido por ruido; corta en la boca y
  // en donde llegó el fuego; hacia el borde de la grilla va a "nada" (negativo), nunca a cero
  float nz = fbm(wp * 0.07 + uSeed);
  // manchoneado: el ruido manda bastante, así un barrido ancho deja jirones y no un abanico liso
  float f = 1.0 - across / (wR * 0.95) + (nz - 0.5) * 1.5 - 0.15;
  f = min(f, along / 6.0 + 0.4);
  f = min(f, (uReach - along) / 10.0 + (nz - 0.5) * 0.8);
  f = mix(f, -1.0, smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y))));
  float burnt = cut(0.0, f);

  // se borra grano a grano: cada grano de arena tapa su pedacito a su tiempo
  float grain = hash(floor(wp * 1.3 + uSeed));
  burnt *= step(uFade * 1.02, grain * 0.92 + 0.08 * clamp(f, 0.0, 1.0));

  vec3 col = mix(CHAR, DEEP, smoothstep(0.1, 0.9, f));

  // brasas sueltas que se enfrían, y el resplandor caliente de toda la huella mientras pasa el fuego
  vec2 cell = floor(wp / EMBER_CELL);
  vec2 h = hash2(cell + uSeed);
  vec2 at = (cell + 0.2 + 0.6 * hash2(cell + 7.3 + uSeed)) * EMBER_CELL;
  float dd = length(wp - at);
  float ember = step(h.x, 0.32) * exp(-dd * dd / (0.8 + 1.6 * h.y));
  float flick = 0.75 + 0.25 * sin(uTime * (9.0 + 8.0 * h.y) + h.x * 30.0);
  float temp = uHeat * (0.55 + 0.45 * h.y) * flick;
  vec3 glow = fireRamp(temp + 0.15) * ember * temp * 1.6;
  glow += vec3(1.0, 0.36, 0.06) * uHeat * uHeat * smoothstep(0.0, 0.7, f) * 0.35;

  float a = burnt * mix(0.32, 0.55, clamp(f, 0.0, 1.0)) * uAlpha;
  finalColor = vec4(col * a + glow * burnt * uAlpha, a) * uColor;
}
`,
  J = 14;

function se(e, t) {
  return e + t * 1.4
}
var Y = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      let r = F({
        x: 0,
        z: 0
      }, 1, 0, J);
      this.geometry = new re({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: ie,
          fragment: oe,
          name: `scorch`
        },
        resources: {
          scorchUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uRadio: {
              value: 1,
              type: `f32`
            },
            uBoca: {
              value: new Float32Array([0, 0]),
              type: `vec2<f32>`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uSweep: {
              value: new Float32Array([0, 0]),
              type: `vec2<f32>`
            },
            uReach: {
              value: 0,
              type: `f32`
            },
            uAlcance: {
              value: 1,
              type: `f32`
            },
            uRadioPunta: {
              value: 1,
              type: `f32`
            },
            uRadioBoca: {
              value: M.radioBoca,
              type: `f32`
            },
            uApertura: {
              value: M.apertura,
              type: `f32`
            },
            uHeat: {
              value: 1,
              type: `f32`
            },
            uFade: {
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
      }), this.uniforms = this.shader.resources.scorchUniforms.uniforms, this.mesh = new v({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.reach > 0 && e.fade < 1 && e.alpha > 0;
      if (this.mesh.visible = t, !t) return;
      let n = se(e.alcance, e.radioPunta),
        r = e.boca;
      this.geometry.positions = F(r, n, e.camX, J).positions;
      let i = this.uniforms;
      i.uTime = e.time, i.uRadio = n, i.uBoca[0] = e.boca.x - r.x, i.uBoca[1] = e.boca.z - r.z, i.uDir[0] = e.dir.x, i.uDir[1] = e.dir.z, i.uSweep[0] = e.sweep.min, i.uSweep[1] = e.sweep.max, i.uReach = e.reach, i.uAlcance = e.alcance, i.uRadioPunta = e.radioPunta, i.uHeat = e.heat, i.uFade = e.fade, i.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  X = {
    embers: [16765503, 16754219, 16742938],
    smoke: 3484455,
    smokeDark: 2169109,
    flare: 16752704,
    flareCore: 16773568,
    flash: 16747069
  },
  Z = {
    windup: B.aviso,
    alturaPunta: 16,
    rumble: 1.4,
    hazeIn: .15
  },
  ce = 1.8,
  le = 3,
  Q = {
    embers: 85,
    smoke: 20,
    mouth: 28,
    windup: 70
  },
  ue = class {
    ctx;
    regla;
    stream = new z;
    glow = new L;
    scorch = new Y;
    flareNode = new ne;
    flare;
    flareCore;
    acc = {
      embers: 0,
      smoke: 0,
      mouth: 0,
      windup: 0
    };
    soltarOyente;
    mouthOffset = {
      x: 0,
      z: 0
    };
    alturaBoca = 18;
    flicker = 1;
    time = 0;
    fireOutAt = 0;
    ahogada = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.locateMouth();
      let n = x();
      this.flare = I(n.glow, X.flare), this.flareCore = I(n.disc, X.flareCore), this.flareNode.addChild(this.flare, this.flareCore), e.fx.floor.addChild(this.scorch.mesh, this.glow.mesh), e.fx.world.addChildAt(this.stream.mesh, 0), e.fx.world.addChild(this.flareNode), this.soltarOyente = h(e).escuchar(e => this.onFase(e))
    }
    get boca() {
      return this.regla.boca
    }
    get dir() {
      return this.regla.dir
    }
    get alcance() {
      return this.regla.alcance
    }
    get radio() {
      return this.regla.radio
    }
    update(e) {
      if (this.ahogada) return !0;
      switch (this.time += e, this.flicker = d(this.flicker, .88 + Math.random() * .24, .45), this.regla.phase) {
        case `windup`:
          return this.locateMouth(), this.updateWindup(e), !1;
        case `pour`:
          return this.locateMouth(), this.updateFire(e), !1;
        case `tail`:
          return this.updateFire(e), !1;
        case `linger`:
          return this.updateLinger()
      }
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.stream.destroy(), this.glow.destroy(), this.scorch.destroy(), this.flareNode.destroy({
        children: !0
      })
    }
    onFase(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) switch (e.nombre) {
        case `suelta`:
          this.ctx.fx.flash(X.flash, .07, .12);
          break;
        case `golpe`:
          e.a && this.lick(e.a), this.ctx.fx.shake(2.5, .1);
          break;
        case `contacto`:
          this.ctx.fx.flash(X.flash, .1, .1);
          break;
        case `cola`:
          this.fireOutAt = this.regla.time;
          break;
        case `corte`:
          this.choke();
          break;
        case `ahogo`:
          this.ahogada = !0;
          break;
        case `apaga`:
          this.stream.hide(), this.glow.hide(), this.flareNode.visible = !1, this.ctx.fx.heat.set(this, null)
      }
    }
    updateWindup(e) {
      let t = f(this.regla.t, 0, B.aviso),
        n = this.screenAt(0);
      this.drawFlare(n, u(t) * .65, 1), this.emitWindup(e, n);
      let r = .25 + .2 * Math.abs(Math.sin(this.time * 18));
      this.glow.draw(this.frameFor(this.straightAxis(this.alcance), {
        cola: 0,
        frente: this.alcance
      }), this.time, 1, r * t)
    }
    updateFire(e) {
      let t = this.regla,
        n = t.tiempoDeFuego,
        r = t.span,
        i = t.phase === `tail` ? Math.min(1, r.cola / Math.max(1, r.frente) * 1.2) : 0,
        a = this.radio * ce,
        o = {
          cola: r.cola - (r.cola > 0 ? a : le),
          frente: r.frente + a
        },
        s = this.frameFor(this.toDrawn(A(t.history, n, o, t.speed, 24)), r);
      this.stream.draw({
        ...s,
        alturaBoca: this.alturaBoca,
        alturaPunta: Z.alturaPunta
      }, this.time, this.flicker), this.glow.draw(s, this.time, this.flicker, 1 - i * .6), this.drawScorch(), this.drawFlare(this.screenAt(0), +(t.phase === `pour`), this.flicker), this.publishHaze(r, t.phase === `pour` ? Math.min(1, n / Z.hazeIn) : 1 - i), this.emitFire(e, r), t.phase === `pour` && this.ctx.fx.shake(Z.rumble, .1)
    }
    updateLinger() {
      return this.drawScorch(), this.time - this.fireOutAt >= K
    }
    locateMouth() {
      let e = $(this.regla.caster, this.dir, this.ctx.fx.camX);
      this.mouthOffset = {
        x: e.boca.x - this.boca.x,
        z: e.boca.z - this.boca.z
      }, this.alturaBoca = e.altura
    }
    drawnPoint(e, t) {
      let n = Math.max(0, 1 - t / (this.alcance * .4));
      return {
        x: e.x + this.mouthOffset.x * n,
        z: e.z + this.mouthOffset.z * n
      }
    }
    toDrawn(e) {
      return e.map(e => ({
        p: this.drawnPoint(e.p, e.d),
        d: e.d
      }))
    }
    straightAxis(e) {
      return Array.from({
        length: 25
      }, (t, n) => {
        let r = e * n / 24;
        return {
          p: this.drawnPoint({
            x: this.boca.x + this.dir.x * r,
            z: this.boca.z + this.dir.z * r
          }, r),
          d: r
        }
      })
    }
    frameFor(e, t) {
      return {
        eje: e,
        cola: t.cola,
        frente: t.frente,
        alcance: this.alcance,
        radioPunta: this.radio,
        camX: this.ctx.fx.camX
      }
    }
    worldAt(e) {
      let t = this.regla;
      if (t.history.length === 0) return this.drawnPoint({
        x: this.boca.x + this.dir.x * e,
        z: this.boca.z + this.dir.z * e
      }, e);
      let n = D(t.history, t.tiempoDeFuego - e / t.speed);
      return this.drawnPoint({
        x: n.boca.x + n.dir.x * e,
        z: n.boca.z + n.dir.z * e
      }, e)
    }
    screenAt(e) {
      let t = this.worldAt(e),
        n = s(t.x, t.z, this.ctx.fx.camX),
        r = this.alcance > 0 ? Math.min(1, e / this.alcance) : 0,
        i = d(this.alturaBoca, Z.alturaPunta, r);
      return {
        x: n.sx,
        y: n.sy - i * n.scale,
        scale: n.scale
      }
    }
    screenFlow(e) {
      let t = this.screenAt(Math.max(0, e - 4)),
        n = this.screenAt(e + 4),
        r = Math.hypot(n.x - t.x, n.y - t.y) || 1;
      return {
        x: (n.x - t.x) / r,
        y: (n.y - t.y) / r
      }
    }
    drawScorch() {
      let e = this.regla,
        t = q(e.phase === `pour` || e.phase === `windup` ? -1 : this.time - this.fireOutAt);
      this.scorch.draw({
        boca: e.history[0]?.boca ?? this.boca,
        dir: e.refDir,
        sweep: e.sweep,
        alcance: this.alcance,
        radioPunta: this.radio,
        reach: e.reach,
        camX: this.ctx.fx.camX,
        time: this.time,
        heat: t.heat,
        fade: t.fade,
        alpha: 1
      })
    }
    publishHaze(e, t) {
      if (t <= 0 || e.frente <= e.cola) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let n = this.screenAt(e.cola),
        r = this.screenAt(e.frente),
        i = this.stream.mesh.toGlobal({
          x: n.x,
          y: n.y
        }),
        a = this.stream.mesh.toGlobal({
          x: r.x,
          y: r.y
        }),
        o = this.stream.mesh.toGlobal({
          x: n.x + 100,
          y: n.y
        }),
        s = Math.hypot(o.x - i.x, o.y - i.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: i.x,
        ay: i.y,
        bx: a.x,
        by: a.y,
        ra: k(e.cola, this.alcance, this.radio) * n.scale * s,
        rb: k(e.frente, this.alcance, this.radio) * r.scale * s,
        strength: t
      })
    }
    drawFlare(e, t, n) {
      this.flareNode.visible = t > 0, !(t <= 0) && (this.flareNode.position.set(e.x, e.y), this.flare.scale.set(.42 * e.scale * t * n), this.flare.alpha = .8, this.flareCore.scale.set(.12 * e.scale * t * n), this.flareCore.alpha = .95)
    }
    emitWindup(e, t) {
      let n = x(),
        r = t.scale;
      for (this.acc.windup += e * Q.windup; this.acc.windup >= 1;) {
        --this.acc.windup;
        let e = Math.random() * Math.PI * 2,
          i = (16 + Math.random() * 14) * r,
          a = .18 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i / a,
          life: a,
          scaleFrom: .05 * r,
          scaleTo: .02 * r,
          alphaFrom: .9,
          alphaTo: .4,
          tint: N(X.embers),
          blend: `add`,
          depthScale: r
        })
      }
    }
    emitFire(e, t) {
      let n = x(),
        r = t.frente - t.cola;
      if (r <= 0) return;
      let i = this.regla.phase === `pour`;
      for (this.acc.embers += e * Q.embers * (i ? 1 : .6); this.acc.embers >= 1;) {
        --this.acc.embers;
        let e = t.cola + Math.random() * r,
          i = this.screenAt(e),
          a = this.screenFlow(e),
          o = i.scale,
          s = (Math.random() - .5) * 2 * k(e, this.alcance, this.radio) * o,
          c = this.regla.speed * o * (.12 + Math.random() * .2);
        this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: i.x - a.y * s,
          y: i.y + a.x * s,
          vx: a.x * c,
          vy: a.y * c - (30 + Math.random() * 80) * o,
          gravity: -70 * o,
          drag: 1.6,
          life: .4 + Math.random() * .45,
          scaleFrom: (.035 + Math.random() * .035) * o,
          scaleTo: .01 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: N(X.embers),
          blend: `add`,
          depthScale: o
        })
      }
      if (i) {
        let t = this.screenAt(0),
          r = this.screenFlow(0);
        for (this.acc.mouth += e * Q.mouth; this.acc.mouth >= 1;) {
          --this.acc.mouth;
          let e = t.scale,
            i = (Math.random() - .5) * .9,
            a = (220 + Math.random() * 160) * e;
          this.ctx.fx.particles.spawn({
            texture: n.streak,
            x: t.x,
            y: t.y,
            vx: (r.x - r.y * i) * a,
            vy: (r.y + r.x * i) * a,
            drag: 4,
            life: .14 + Math.random() * .08,
            scaleFrom: .22 * e,
            scaleTo: .05 * e,
            alphaFrom: .9,
            alphaTo: 0,
            tint: N(X.embers),
            blend: `add`,
            faceVelocity: !0,
            stretch: 1.4,
            depthScale: e
          })
        }
      }
      this.emitSmoke(e, t, i)
    }
    emitSmoke(e, t, n) {
      let r = x();
      if (!(t.frente < this.alcance * .45))
        for (this.acc.smoke += e * Q.smoke * (n ? 1 : .5); this.acc.smoke >= 1;) {
          --this.acc.smoke;
          let e = d(Math.max(t.cola, t.frente * .55), t.frente, Math.random()),
            n = this.screenAt(e),
            i = this.screenFlow(e),
            a = n.scale;
          this.ctx.fx.smoke.spawn({
            texture: r.puff,
            x: n.x + (Math.random() - .5) * 10 * a,
            y: n.y - 6 * a,
            vx: i.x * 40 * a,
            vy: -(30 + Math.random() * 35) * a,
            drag: .9,
            life: 1 + Math.random() * .6,
            scaleFrom: .28 * a,
            scaleTo: .95 * a,
            alphaFrom: .42,
            alphaTo: 0,
            tint: Math.random() < .6 ? X.smoke : X.smokeDark,
            rotation: Math.random() * 6.28,
            rotationSpeed: (Math.random() - .5) * 1.2,
            depthScale: a
          })
        }
    }
    lick(e) {
      let t = x(),
        n = e.depthScale,
        r = e.bodyScreenPoint;
      this.ctx.fx.particles.burst(10, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          i = (70 + Math.random() * 110) * n;
        return {
          texture: t.streak,
          x: r.x + (Math.random() - .5) * 12 * n,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          drag: 2.8,
          gravity: -50 * n,
          life: .25 + Math.random() * .15,
          scaleFrom: .32 * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: N(X.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(2, () => ({
        texture: t.puff,
        x: r.x,
        y: r.y - 8 * n,
        vx: (Math.random() - .5) * 30 * n,
        vy: -40 * n,
        life: .8,
        scaleFrom: .25 * n,
        scaleTo: .7 * n,
        alphaFrom: .4,
        alphaTo: 0,
        tint: X.smoke,
        depthScale: n,
        rotation: Math.random() * 6.28
      }))
    }
    choke() {
      let e = x(),
        t = this.screenAt(0),
        n = t.scale;
      this.ctx.fx.smoke.burst(6, () => ({
        texture: e.puff,
        x: t.x,
        y: t.y,
        vx: (Math.random() - .5) * 60 * n,
        vy: -(20 + Math.random() * 40) * n,
        drag: 1.5,
        life: .7 + Math.random() * .3,
        scaleFrom: .2 * n,
        scaleTo: .6 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: X.smokeDark,
        depthScale: n,
        rotation: Math.random() * 6.28
      }))
    }
  };

function $(e, t, n) {
  let r = e.feetScreenPoint,
    i = e.bodyScreenPoint,
    a = e.renderScale,
    o = P(e.currentTexture, t.x),
    c = o ? i.x + o.dx * a.x : i.x + t.x * 10 * a.x,
    l = o ? i.y + o.dy * a.y : i.y - 6 * a.y,
    u = s(e.x, e.z, n).scale;
  return {
    boca: {
      x: e.x + (c - r.x) / u,
      z: e.z
    },
    altura: Math.max(4, (r.y - l) / u)
  }
}
export {
  q as a, Y as i, $ as n, W as o, K as r, ue as t
};
