import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  Bo as t,
  ja as n
} from "/js/rules/regions.js";
import {
  a as r,
  c as i,
  gt as a,
  l as o,
  o as s,
  t as c
} from "/js/game/curves.js";
import {
  l,
  s as u
} from "/js/engine/filter.js";
import {
  f as d,
  t as f,
  u as p
} from "/js/game/textures.js";
import {
  i as m
} from "/js/game/indicator-shapes.js";
import {
  n as h
} from "/js/game/visual-random.js";
import {
  t as g
} from "/js/game/water-puddle.js";
import {
  r as _
} from "/js/game/shader-mesh.js";
import {
  n as v,
  t as y
} from "/js/effects/ice-beam-shader.js";
import {
  i as b,
  n as x,
  t as S
} from "/js/effects/beam-shared.js";
import {
  t as C
} from "/js/rules/beam-rule.js";
import {
  _ as w,
  r as T
} from "/js/effects/beam-profiles.js";
var E = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola
uniform float uR;      // medio ancho del chorro (mundo): hasta acá el agua es densa
uniform float uExt;
uniform float uUp;     // qué lado de v mira hacia arriba (adonde se va el vapor)
uniform float uFade;   // 0 encendido, 1 apagado
uniform float uSeed;
uniform float uAlpha;
uniform float uBoost;  // golpe (0..1): el agua se aclara un instante
uniform vec4 uColor;

const vec3 CORE = vec3(0.94, 0.99, 1.00);
const vec3 WATER = vec3(0.76, 0.93, 1.00);
const vec3 WARM = vec3(1.00, 0.82, 0.74);
const vec3 STEAM = vec3(0.93, 0.96, 0.99);
const vec3 DAMP = vec3(0.86, 0.95, 1.00);

${p}

float fbm(vec2 p) {
  return 0.6 * noise(p) + 0.3 * noise(p * 2.1 + vec2(7.3, 1.7)) + 0.1 * noise(p * 4.3 + vec2(3.1, 5.9));
}

void main() {
  float a = vUV.x / uR;           // a lo largo, en radios del chorro
  float v = vUV.y;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float upSide = v * uUp;         // > 0: del lado de arriba
  float along = clamp((a - tail) / max(head - tail, 1.0), 0.0, 1.0);

  // turbulencia: ruido con el dominio deformado, que corre con el chorro y sube
  vec2 q = vec2(a * 0.32 - t * 7.0, upSide * 0.8 - t * 1.6 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.55 - t * 11.0, upSide * 1.3 - t * 3.0 + uSeed) + warp * 2.2);

  // distancia al eje en radios; pasado el frente se estira (la punta se abre, no es una cápsula)
  float overHead = max(0.0, a - head);
  float overTail = max(0.0, tail - a);
  float rr = length(vec2(r, overTail + overHead * 0.55));
  // la silueta tiembla: la distancia se corre con la turbulencia
  float d = rr + (turb - 0.5) * 0.55;

  // núcleo denso: agua hasta el radio de las reglas, cae suave (sin filo ni contorno)
  float thin = 1.0 - 0.45 * fade;
  float core = 1.0 - smoothstep(0.45 * thin, 1.05 * thin, d);
  // en la punta el agua se deshace en vapor
  core *= 1.0 - smoothstep(-0.6, 1.2, a - head + (turb - 0.5) * 1.2);
  // al apagarse el agua se corta en tramos que se deshacen
  if (fade > 0.0) core *= smoothstep(fade, fade + 0.3, noise(vec2(a * 0.35 - t * 7.0, uSeed)) + 0.1);

  // color del agua: celeste pálido afuera, casi blanco adentro, vetas a presión que corren
  float streak = smoothstep(0.62, 0.8, noise(vec2(a * 0.45 - t * 16.0, v * 2.6 + uSeed)));
  vec3 col = mix(WATER, CORE, smoothstep(0.8, 0.25, d));
  col = mix(col, CORE, 0.6 * streak);
  // burbujas del hervor: aros chicos que corren adentro
  vec2 bq = vec2(a * 0.9 - t * 9.0, v * 2.2);
  vec2 cell = floor(bq);
  float h = hash(cell + uSeed);
  vec2 c = 0.3 + 0.4 * hash2(cell + uSeed * 1.7);
  float ring = abs(length(fract(bq) - c) - (0.14 + 0.12 * h));
  float bubble = step(0.72, h) * (1.0 - smoothstep(0.02, 0.07, ring)) * smoothstep(0.5, 0.9, core);
  col = mix(col, vec3(1.0), bubble * 0.8);
  // lo más caliente: manchas tenues por el centro y la boca (un toque, el agua manda)
  float hot = smoothstep(0.62, 0.86, noise(vec2(a * 0.18 - t * 5.0, v * 0.9 + uSeed * 2.3)));
  hot = max(hot, (1.0 - smoothstep(0.0, 3.0, a - tail)) * 0.7) * smoothstep(0.3, 0.9, core);
  col = mix(col, WARM, 0.26 * hot);
  col = min(col * (1.0 + 0.25 * uBoost), vec3(1.0));

  // vaina de vapor: ancha, en jirones que se despegan hacia arriba; más espesa hacia la punta
  float wisps = smoothstep(0.3, 0.75, fbm(vec2(a * 0.4 - t * 5.0, upSide * 1.1 - t * 3.4 + uSeed * 1.7) + warp * 1.6));
  float reach = mix(0.7, 1.25, along) * (upSide > 0.0 ? 1.0 : 0.6);
  float vapor = exp(-max(d - 0.6, 0.0) / reach * 1.6) * mix(0.4, 1.0, wisps);
  // pasado el frente el vapor se abre y se apaga antes del final de la tira
  vapor *= 1.0 - smoothstep(0.3, 2.2, overHead + (turb - 0.5) * 0.6);
  // a lo ancho llega a cero antes del borde de la tira
  vapor *= 1.0 - smoothstep(1.0 + uExt * 0.4, 1.0 + uExt * 0.85, rr);
  vapor *= (0.55 + 0.45 * along) * (1.0 - 0.5 * fade) * uAlpha;
  vapor = clamp(vapor * 0.7, 0.0, 0.75);
  // el vapor pegado al agua es un poco celeste; el que se aleja, blanco como los soplos
  vec3 steamCol = mix(DAMP, STEAM, smoothstep(0.8, 1.6, d));

  float coreA = core * 0.9 * uAlpha * (1.0 - 0.6 * fade);
  vec3 rgb = col * coreA + steamCol * vapor * (1.0 - coreA);
  float alpha = coreA + vapor * (1.0 - coreA);
  finalColor = vec4(rgb, alpha) * uColor;
}
`,
  D = class extends v {
    constructor(e = Math.random() * 50) {
      super(E, `scald`, `scaldUniforms`, {
        uTime: _(0),
        uHead: _(1),
        uTail: _(0),
        uR: _(1),
        uExt: _(y),
        uUp: _(1),
        uFade: _(0),
        uSeed: _(e),
        uAlpha: _(1),
        uBoost: _(0)
      })
    }
    draw(e, t, n, r, i, a = 0) {
      let o = n > t && i < 1 && e.radio > 0,
        s = this.armarTira(e, t, n, o, e.radio, e.radio * (1 + y));
      if (!s) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uUp = s.up, c.uFade = i, c.uBoost = a
    }
  },
  O = {
    ritmoChorro: 96,
    ritmoCarga: 34,
    ritmoResto: 60,
    queda: .5,
    parejo: .25,
    haciaPunta: 2.5,
    vidaMin: .65,
    vidaMax: 1.15,
    subeMin: 16,
    subeMax: 38,
    empuje: 26,
    lado: 1.3,
    escalaBoca: .18,
    escalaPunta: .34,
    crece: 2.6,
    alfa: .8
  };

function k(e, t) {
  let n = Math.min(1, Math.max(0, t));
  return e < O.parejo ? n : n ** (1 / O.haciaPunta)
}

function A(e) {
  if (!(e >= 0) || e >= O.queda) return 0;
  let t = 1 - e / O.queda;
  return O.ritmoResto * t * t
}

function j(e, t, n) {
  let r = Math.min(1, Math.max(0, e)),
    i = O.subeMin + (O.subeMax - O.subeMin) * n(),
    a = (O.escalaBoca + (O.escalaPunta - O.escalaBoca) * r) * (.75 + .5 * n());
  return {
    lado: (n() * 2 - 1) * O.lado,
    vx: t * (10 + 30 * r) * n() + (n() - .5) * 14,
    vy: -i,
    gravedad: -O.empuje,
    vida: O.vidaMin + (O.vidaMax - O.vidaMin) * n(),
    escalaDe: a,
    escalaA: a * O.crece,
    alfa: O.alfa * (.45 + .55 * r),
    giro: (n() - .5) * 1.6
  }
}
var M = {
  soplos: 14,
  abreMin: 40,
  abreMax: 110,
  vidaMin: .8,
  vidaMax: 1.3,
  escala: .34,
  crece: 2.3,
  alfa: .78
};

function N(e, t) {
  let n = Math.max(0, Math.floor(e));
  return Array.from({
    length: n
  }, (e, r) => {
    let i = (r + t() * .8) / Math.max(1, n) * Math.PI * 2,
      a = M.abreMin + (M.abreMax - M.abreMin) * t(),
      o = M.escala * (.7 + .6 * t());
    return {
      vx: Math.cos(i) * a,
      vy: Math.sin(i) * a * .45 - a * .5,
      vida: M.vidaMin + (M.vidaMax - M.vidaMin) * t(),
      escalaDe: o,
      escalaA: o * M.crece,
      alfa: M.alfa * (.7 + .3 * t())
    }
  })
}
var P = {
    abre: .18,
    queda: .7,
    seca: .6,
    radio: 26
  },
  F = P.abre + P.queda + P.seca;

function I(e) {
  if (!(e >= 0) || e >= F) return {
    spread: 0,
    dry: +(e >= F),
    foam: 0,
    alpha: 0
  };
  let t = Math.min(1, e / P.abre),
    n = 1 - (1 - t) * (1 - t),
    r = Math.max(0, (e - P.abre - P.queda) / P.seca),
    i = Math.max(0, 1 - e / (P.abre + P.queda)) * .9;
  return {
    spread: n,
    dry: Math.min(1, r),
    foam: i,
    alpha: .85 * (1 - r * r)
  }
}
var L = 96,
  R = null;

function z() {
  if (R) return R;
  let t = document.createElement(`canvas`);
  t.width = L, t.height = L;
  let n = t.getContext(`2d`);
  if (!n) throw Error(`Sin contexto 2D para generar la textura de vapor`);
  return V(n, L), R = e.from(t), R.source.scaleMode = `linear`, R
}
var B = [
  [0, .12, .5],
  [-.34, .2, .36],
  [.36, .18, .38],
  [-.16, -.22, .4],
  [.2, -.26, .36],
  [.02, -.46, .26]
];

function V(e, t) {
  let n = t / 2;
  for (let [r, i, a] of B) {
    let o = n + r * n,
      s = n + i * n,
      c = Math.round(222 + 33 * Math.min(1, Math.max(0, .5 - i))),
      l = e.createRadialGradient(o - a * n * .2, s - a * n * .25, 0, o, s, a * n);
    l.addColorStop(0, `rgba(255,255,255,0.95)`), l.addColorStop(.55, `rgba(${c},${Math.min(255,c+1)},255,0.62)`), l.addColorStop(.85, `rgba(${c},${c},${Math.min(255,c+6)},0.22)`), l.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = l, e.fillRect(0, 0, t, t)
  }
}
var H = {
    core: 15137791,
    glow: 10476799,
    warm: 16757908,
    steam: [16777215, 15660282, 14542575, 13687782],
    spray: [16777215, 14086911, 12577023],
    flash: 15137023
  },
  U = {
    alturaFin: 14,
    apagado: .12,
    bocaCarga: 11,
    bocaChorro: 8,
    golpe: .32,
    radioGolpe: 30,
    boost: .14,
    calor: .55,
    calorAncho: 1.6
  },
  W = {
    drops: 34,
    gather: 36,
    spray: 70,
    puddle: 14
  },
  G = .3,
  K = class {
    ctx;
    regla;
    geo;
    node = new l;
    beam = new D;
    puddle = new g;
    mouthGlow;
    mouthCore;
    mouthWarm;
    hitGlow;
    acc = {
      steam: 0,
      drops: 0,
      gather: 0,
      spray: 0,
      puddle: 0
    };
    fases;
    phase = `carga`;
    t = 0;
    impact = null;
    charco = null;
    offAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new S(e, t, U.alturaFin), this.geo.locateMouth();
      let n = f();
      this.node.addChild(this.beam.mesh), this.mouthGlow = this.addSprite(n.glow, H.glow, `add`), this.mouthWarm = this.addSprite(n.glow, H.warm, `add`), this.mouthCore = this.addSprite(n.glow, H.core, `normal`), this.hitGlow = this.addSprite(n.glow, H.warm, `add`), e.fx.world.addChildAt(this.node, 0), e.fx.floor.addChild(this.puddle.mesh), this.fases = new x(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: e => this.turnOff(e)
      })
    }
    update(e) {
      if (this.fases.ahogada) return !0;
      switch (this.t += e, this.drawPuddle(e), this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `chorro`:
          return this.updateJet(e), !1;
        case `resto`:
          return this.updateRest(e)
      }
    }
    destroy() {
      this.fases.destroy(), this.ctx.fx.heat.set(this, null), this.node.removeChild(this.beam.mesh), this.beam.destroy(), this.puddle.mesh.removeFromParent(), this.puddle.destroy(), this.node.destroy({
        children: !0
      })
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let t = o(this.t, 0, w.carga),
        n = this.geo.screenAt(0),
        i = .9 + .1 * Math.sin(this.t * 34);
      this.drawMouth(n, U.bocaCarga * (.25 + .75 * r(t)) * i, .4 + .5 * t), this.emitGather(e, n), this.emitSteamAt(this.take(`steam`, O.ritmoCarga * (.4 + .6 * t), e), n, .3), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `chorro`, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.shake(1.8, .12), this.emitSteamAt(6, this.geo.screenAt(0), .6)
    }
    updateJet(e) {
      let t = w.sostiene - this.regla.ts;
      !this.charco && !this.regla.blanco && this.geo.frente >= this.geo.largo - 1 && (this.charco = {
        at: {
          x: this.geo.boca.x + this.geo.dir.x * this.geo.largo,
          z: this.geo.boca.z + this.geo.dir.z * this.geo.largo
        },
        t: this.t
      });
      let n = c(1 - t / U.apagado),
        r = this.impact ? Math.max(0, 1 - (this.t - this.impact.t) / U.boost) : 0;
      this.beam.draw(this.geo.beamFrame(), 0, this.geo.frente, this.t, n, r);
      let i = this.geo.screenAt(0),
        a = this.geo.screenAt(this.geo.frente);
      this.drawMouth(i, U.bocaChorro * (.94 + .06 * Math.sin(this.t * 46)) * (1 - .6 * n), 1 - n), this.drawImpact(), this.emitSteamAlong(this.take(`steam`, O.ritmoChorro, e), i, a), this.emitDrops(e, i, a), this.emitSpray(e, a, this.regla.blanco !== null), this.publishHaze(i, a, U.calor * Math.min(1, this.regla.ts / .08) * (1 - n)), this.ctx.fx.shake(1, .06)
    }
    turnOff(e) {
      this.phase = `resto`, this.offAt = e, this.beam.hide(), this.mouthGlow.visible = !1, this.mouthCore.visible = !1, this.mouthWarm.visible = !1, this.ctx.fx.heat.set(this, null)
    }
    updateRest(e) {
      let t = this.t - this.offAt;
      this.geo.frente > 0 && this.emitSteamAlong(this.take(`steam`, A(t), e), this.geo.screenAt(0), this.geo.screenAt(this.geo.frente));
      let n = this.drawImpact(),
        r = !this.charco || this.t - this.charco.t >= F;
      return t >= O.queda && n && r
    }
    onHit() {
      let e = this.regla.toque,
        t = this.regla.resultado;
      e && t && (this.geo.aimHeightAt(e), this.impact = {
        at: e.id.pos,
        altura: b(e.id),
        t: this.regla.t
      }, this.charco = {
        at: e.id.pos,
        t: this.t
      }, this.ctx.fx.flash(H.flash, .1, .1), this.ctx.fx.shake(t.efectividad > 1 ? 4 : 2.6, .16), this.burstOn(e.id))
    }
    addSprite(e, t, n) {
      let r = new u(e);
      return r.anchor.set(.5), r.tint = t, r.blendMode = n, r.visible = !1, this.node.addChild(r), r
    }
    drawMouth(e, t, n) {
      let r = t > 0 && n > 0;
      if (this.mouthGlow.visible = r, this.mouthCore.visible = r, this.mouthWarm.visible = r, !r) return;
      let i = t * 2 * e.scale / 128;
      this.mouthGlow.position.set(e.x, e.y), this.mouthGlow.scale.set(i * 2), this.mouthGlow.alpha = .35 * n, this.mouthWarm.position.set(e.x, e.y), this.mouthWarm.scale.set(i * 1.1), this.mouthWarm.alpha = .22 * n, this.mouthCore.position.set(e.x, e.y), this.mouthCore.scale.set(i * 1.5 * (1 + .06 * Math.sin(this.t * 51)), i * 1.5 * (1 + .06 * Math.cos(this.t * 43))), this.mouthCore.alpha = Math.min(.92, .55 + .4 * n)
    }
    drawImpact() {
      let e = this.impact;
      if (!e) return !0;
      let t = this.t - e.t,
        r = c(t / U.golpe),
        i = r >= 1;
      if (this.hitGlow.visible = !i, i) return !0;
      let a = n(e.at.x, e.at.z, this.ctx.fx.camX),
        o = t < .05 ? s(t / .05) : 1;
      return this.hitGlow.position.set(a.sx, a.sy - e.altura * a.scale), this.hitGlow.scale.set(U.radioGolpe * a.scale * o * (1 + .3 * r) / 64), this.hitGlow.alpha = .4 * (1 - r * r), !1
    }
    drawPuddle(e) {
      if (!this.charco) return;
      let t = I(this.t - this.charco.t);
      this.puddle.draw({
        center: this.charco.at,
        radio: P.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        spread: t.spread,
        dry: t.dry,
        foam: t.foam,
        alpha: t.alpha
      });
      let r = t.alpha > 0 && t.dry < .6 ? this.take(`puddle`, W.puddle, e) : 0;
      for (let e = 0; e < r; e++) {
        let e = n(this.charco.at.x + (Math.random() - .5) * P.radio, this.charco.at.z + (Math.random() - .5) * P.radio * .6, this.ctx.fx.camX);
        this.spawnPuff(this.ctx.fx.smoke, e.sx, e.sy, e.scale, j(.6, 0, Math.random), .7)
      }
    }
    publishHaze(e, t, n) {
      if (n <= 0 || this.geo.frente <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let r = this.beam.mesh.toGlobal({
          x: e.x,
          y: e.y
        }),
        i = this.beam.mesh.toGlobal({
          x: t.x,
          y: t.y
        }),
        a = this.beam.mesh.toGlobal({
          x: e.x + 100,
          y: e.y
        }),
        o = Math.hypot(a.x - r.x, a.y - r.y) / 100 || 1,
        s = this.geo.radio * U.calorAncho * o;
      this.ctx.fx.heat.set(this, {
        ax: r.x,
        ay: r.y,
        bx: i.x,
        by: i.y,
        ra: s * e.scale,
        rb: s * t.scale,
        strength: n
      })
    }
    take(e, t, n) {
      this.acc[e] += Math.max(0, t) * n;
      let r = Math.floor(this.acc[e]);
      return this.acc[e] -= r, r
    }
    spawnPuff(e, t, n, r, i, a = 1) {
      e.spawn({
        texture: z(),
        x: t,
        y: n,
        vx: i.vx * r,
        vy: i.vy * r,
        gravity: i.gravedad * r,
        drag: .9,
        life: i.vida,
        scaleFrom: i.escalaDe * r,
        scaleTo: i.escalaA * r,
        alphaFrom: i.alfa * a,
        alphaTo: 0,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: i.giro,
        tint: h(H.steam),
        depthScale: r
      })
    }
    emitSteamAlong(e, t, n) {
      if (e <= 0) return;
      let r = this.geo.screenAxis();
      for (let a = 0; a < e; a++) {
        let e = k(Math.random(), Math.random()),
          a = i(t.scale, n.scale, e),
          o = j(e, r.tx, Math.random),
          s = o.lado * this.geo.radio * a,
          c = Math.random() < G ? this.ctx.fx.smoke : this.ctx.fx.particles;
        this.spawnPuff(c, i(t.x, n.x, e) - r.ty * s, i(t.y, n.y, e) + r.tx * s, a, o)
      }
    }
    emitSteamAt(e, t, n) {
      for (let r = 0; r < e; r++) {
        let e = j(n, 0, Math.random),
          r = U.bocaCarga * t.scale;
        this.spawnPuff(this.ctx.fx.particles, t.x + (Math.random() - .5) * r, t.y - Math.random() * r * .6, t.scale, e, .85)
      }
    }
    emitGather(e, t) {
      let n = f().drop,
        r = t.scale,
        i = this.take(`gather`, W.gather, e);
      for (let e = 0; e < i; e++) {
        let e = Math.random() * Math.PI * 2,
          i = (20 + Math.random() * 16) * r,
          a = .2 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i * .7,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i * .7 / a,
          life: a,
          scaleFrom: (.12 + Math.random() * .08) * r,
          scaleTo: .06 * r,
          alphaFrom: .95,
          alphaTo: .5,
          depthScale: r
        })
      }
    }
    emitDrops(e, t, n) {
      let r = f().drop,
        a = this.geo.screenAxis(),
        o = this.take(`drops`, W.drops, e);
      for (let e = 0; e < o; e++) {
        let e = k(Math.random(), Math.random()),
          o = i(t.scale, n.scale, e),
          s = Math.random() < .5 ? -1 : 1,
          c = (40 + Math.random() * 60) * o,
          l = (60 + Math.random() * 120) * o;
        this.ctx.fx.particles.spawn({
          texture: r,
          x: i(t.x, n.x, e) - a.ty * s * this.geo.radio * o,
          y: i(t.y, n.y, e) + a.tx * s * this.geo.radio * o,
          vx: a.tx * l - a.ty * s * c,
          vy: a.ty * l + a.tx * s * c - 30 * o,
          gravity: 420 * o,
          drag: .6,
          life: .35 + Math.random() * .2,
          scaleFrom: (.1 + Math.random() * .08) * o,
          scaleTo: .05 * o,
          alphaFrom: .95,
          alphaTo: .2,
          depthScale: o
        })
      }
    }
    emitSpray(e, t, n) {
      if (this.geo.frente <= 0) return;
      let r = f(),
        i = this.geo.screenAxis(),
        a = t.scale,
        o = this.take(`spray`, W.spray * (n ? 1 : .55), e);
      for (let e = 0; e < o; e++) {
        let e = n ? -1 : 1,
          o = (Math.random() - .5) * 2.4,
          s = Math.atan2(i.ty * e, i.tx * e) + o - (n ? .6 : 0),
          c = (90 + Math.random() * 150) * a,
          l = Math.random() < .35;
        this.ctx.fx.particles.spawn({
          texture: l ? r.streak : r.drop,
          x: t.x,
          y: t.y,
          vx: Math.cos(s) * c,
          vy: Math.sin(s) * c - 50 * a,
          gravity: 520 * a,
          drag: 1.2,
          life: .28 + Math.random() * .2,
          scaleFrom: (l ? .22 : .1 + Math.random() * .1) * a,
          scaleTo: .04 * a,
          alphaFrom: .95,
          alphaTo: 0,
          tint: l ? h(H.spray) : 16777215,
          faceVelocity: l,
          stretch: l ? 1.4 : 1,
          depthScale: a
        })
      }
      if (Math.random() < (n ? .7 : .4)) {
        let e = j(1, i.tx * (n ? -.5 : 1), Math.random);
        this.spawnPuff(Math.random() < .4 ? this.ctx.fx.smoke : this.ctx.fx.particles, t.x + (Math.random() - .5) * 10 * a, t.y, a, e, .9)
      }
    }
    burstOn(e) {
      let t = f(),
        n = z(),
        r = e.depthScale,
        i = e.bodyScreenPoint;
      N(M.soplos, Math.random).forEach((e, t) => {
        (t % 2 == 0 ? this.ctx.fx.smoke : this.ctx.fx.particles).spawn({
          texture: n,
          x: i.x + (Math.random() - .5) * 10 * r,
          y: i.y + (Math.random() - .5) * 8 * r,
          vx: e.vx * r,
          vy: e.vy * r,
          gravity: -20 * r,
          drag: 2.2,
          life: e.vida,
          scaleFrom: e.escalaDe * r,
          scaleTo: e.escalaA * r,
          alphaFrom: e.alfa * (t % 2 == 0 ? 1 : .7),
          alphaTo: 0,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - .5) * 1.4,
          tint: h(H.steam),
          depthScale: r
        })
      }), this.ctx.fx.particles.burst(16, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 3,
          n = (110 + Math.random() * 170) * r;
        return {
          texture: t.drop,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          gravity: 560 * r,
          drag: .7,
          life: .45 + Math.random() * .25,
          scaleFrom: (.12 + Math.random() * .1) * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: .2,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(10, () => {
        let e = Math.random() * Math.PI * 2,
          n = (80 + Math.random() * 140) * r;
        return {
          texture: t.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          drag: 4,
          life: .2 + Math.random() * .12,
          scaleFrom: .28 * r,
          scaleTo: .06 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: h(H.spray),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: r
        }
      })
    }
    fizzle() {
      let e = f().drop,
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(8, () => {
        let r = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          i = (40 + Math.random() * 70) * n;
        return {
          texture: e,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 480 * n,
          life: .4,
          scaleFrom: .12 * n,
          scaleTo: .05 * n,
          alphaFrom: 1,
          alphaTo: .2,
          depthScale: n
        }
      }), this.emitSteamAt(4, t, .4)
    }
  };

function q(e, t, n, r, i) {
  let o = new C(e, t, n, r, T);
  return i?.(o), a(e).add(o), !0
}
var J = {
  ...t,
  cast: (e, t, n, r) => q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .9
  },
  cast: (e, t, n, r) => q(e, t, n, r, t => e.fx.add(new K(e, t))),
  indicator: m(10)
};
export {
  J as
  default
};
