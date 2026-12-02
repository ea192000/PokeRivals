import {
  ja as e,
  pi as t
} from "/js/rules/regions.js";
import {
  a as n,
  c as r,
  gt as i,
  l as a,
  t as o
} from "/js/game/curves.js";
import {
  l as s
} from "/js/engine/filter.js";
import {
  f as c,
  t as l,
  u
} from "/js/game/textures.js";
import {
  i as d
} from "/js/game/indicator-shapes.js";
import {
  n as f
} from "/js/game/visual-random.js";
import {
  r as p
} from "/js/game/shader-mesh.js";
import {
  n as m,
  t as h
} from "/js/effects/ice-beam-shader.js";
import {
  n as g,
  r as _,
  t as v
} from "/js/effects/beam-shared.js";
import {
  t as y
} from "/js/rules/beam-rule.js";
import {
  t as b
} from "/js/effects/psychic-parts.js";
import {
  o as x
} from "/js/effects/beam-profiles.js";
var S = 1.6,
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola (0: sale de la boca)
uniform float uR;      // radio del rayo (mundo): el que pega
uniform float uK;      // radio de la tira / radio del rayo
uniform float uExt;
uniform float uFade;   // 0 encendido, 1 apagado
uniform float uSeed;
uniform float uAlpha;

const vec3 DEEP = vec3(0.22, 0.04, 0.40);
const vec3 VIOLET = vec3(0.56, 0.18, 0.95);
const vec3 MAGENTA = vec3(0.95, 0.20, 0.78);
const vec3 HOT = vec3(1.00, 0.55, 0.92);
const vec3 CORE = vec3(1.00, 0.93, 1.00);

${u}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 3.1) * 0.28 + noise(p * 4.1 + 7.7) * 0.15 + noise(p * 8.3 + 1.9) * 0.07;
}

// una sola rampa: violeta hondo, violeta, magenta, rosa caliente y núcleo blanco violáceo
vec3 psyRamp(float h) {
  vec3 c = mix(DEEP, VIOLET, smoothstep(0.0, 0.3, h));
  c = mix(c, MAGENTA, smoothstep(0.28, 0.55, h));
  c = mix(c, HOT, smoothstep(0.55, 0.8, h));
  return mix(c, CORE, smoothstep(0.8, 1.0, h));
}

void main() {
  float a = vUV.x / uR;            // a lo largo, en radios del rayo
  float vv = vUV.y * uK;           // de costado, en radios del rayo
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float thin = 1.0 - 0.75 * fade;

  // anillos de presión que viajan hacia adelante (distancia al más cercano, a lo largo)
  const float S = 5.2;
  float travel = a - t * 30.0;
  float ci = floor(travel / S);
  float la = (fract(travel / S) - 0.5) * S;
  float band = exp(-la * la / 0.45);
  float alive = smoothstep(tail + 1.0, tail + 2.5, a) * (1.0 - smoothstep(head - 2.0, head - 0.3, a));
  band *= alive;

  // domain warp: el plasma corre hacia adelante y se retuerce; el anillo lo aprieta
  vec2 p = vec2(a * 0.42 - t * 8.0, vv * (0.95 + 0.6 * band));
  vec2 q = vec2(fbm(p + uSeed), fbm(p + vec2(5.2, 1.3) - uSeed));
  vec2 w = p + 1.7 * q + vec2(-t * 2.5, 0.0);
  float n = fbm(w);
  float n2 = fbm(w * 2.3 + 7.0);

  // el eje tiembla con ruido (sin seno), quieto en la boca
  float jitter = (fbm(vec2(a * 0.22 - t * 6.0, uSeed)) - 0.5) * 0.55 * smoothstep(0.0, 3.0, a);
  float vy = vv - jitter;
  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(vy, over));

  // grosor: el ruido lo come y el anillo lo hincha
  float rad = (0.92 + 0.3 * (n - 0.5) + 0.42 * band) * thin;
  float edge = rr + (n - 0.5) * 0.6 + (n2 - 0.5) * 0.28;
  float body = 1.0 - smoothstep(rad * 0.28, rad * 1.1, edge);
  float core = exp(-pow(rr / max(rad * 0.22, 0.05), 2.0)) * (0.85 + 0.15 * sin(t * 37.0 + uSeed));
  // filamentos finos a lo largo
  float fil = smoothstep(0.62, 0.92, noise(vec2(a * 0.16 - t * 11.0, vy * 4.5 + uSeed))) * body;

  float h = clamp(0.1 + 0.42 * n + 0.7 * core + 0.3 * band + 0.18 * fil, 0.0, 1.0);
  vec3 col = psyRamp(h);
  // el borde del cuerpo se hunde en violeta hondo: peso, no neón
  col = mix(col, DEEP, smoothstep(0.45, 1.0, edge / max(rad, 0.05)) * 0.55 * (1.0 - core));

  // el aro de presión de canto por fuera del haz, roto en jirones
  float ringR = (1.75 + 0.35 * hash(vec2(ci, uSeed))) * thin;
  float dRing = length(vec2(la / 0.42, vy)) - ringR;
  float shell = exp(-dRing * dRing / 0.05) * alive * smoothstep(0.3, 0.6, n2 + 0.15);
  float frontHalf = 0.55 + 0.45 * smoothstep(-0.3, 0.3, la);
  vec3 shellCol = mix(VIOLET, CORE, 0.4);

  // halo violeta hondo alrededor: se apaga antes del borde de la tira
  float stripEdge = uK * (1.0 + uExt);
  float frame = 1.0 - smoothstep(stripEdge * 0.7, stripEdge * 0.95, abs(vv));
  float halo = exp(-max(edge - rad, 0.0) * 1.2) * (1.0 - body) * 0.6 * thin * (0.6 + 0.6 * n2);

  float alpha = body * uAlpha * frame;
  float cover = mix(0.85, 0.6, core);
  float shellA = shell * frontHalf * uAlpha * frame;
  vec3 rgb = col * alpha * (1.0 - shellA * 0.4) + shellCol * shellA * 0.8 + mix(DEEP, VIOLET, 0.6) * halo * uAlpha * frame;
  finalColor = vec4(rgb, alpha * cover + shellA * 0.5 + halo * 0.35 * uAlpha * frame);
}
`,
  w = class extends m {
    constructor(e = Math.random() * 50) {
      super(C, `psybeam`, `psyUniforms`, {
        uTime: p(0),
        uHead: p(1),
        uTail: p(0),
        uR: p(1),
        uK: p(S),
        uExt: p(h),
        uFade: p(0),
        uSeed: p(e),
        uAlpha: p(1)
      })
    }
    draw(e, t, n, r, i, a = 1) {
      let o = e.radio * S,
        s = n > t && a > 0 && i < 1 && e.radio > 0;
      if (!this.armarTira(e, t, n, s, o, o * 2.6)) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uFade = i, c.uAlpha = a
    }
  },
  T = {
    magenta: 15875272,
    pink: 16747752,
    violet: 9319154,
    deep: 3803750,
    core: 16773375,
    flash: 15780095
  },
  E = [T.magenta, T.violet],
  D = {
    alturaFin: 15,
    apagado: .12,
    orbe: .32,
    ondas: 3,
    ondaCada: .06,
    ondaRadio: 1.05,
    cromatico: 4,
    cromaticoVida: .45,
    resto: .5
  },
  O = {
    rings: 10,
    motes: 50,
    beam: 45
  },
  k = class {
    ctx;
    regla;
    geo;
    beam = new w;
    node = new s;
    orb;
    orbCore;
    lineGlow;
    ghosts;
    acc = {
      rings: 0,
      motes: 0,
      beam: 0
    };
    fases;
    phase = `carga`;
    t = 0;
    impact = null;
    offAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new v(e, t, D.alturaFin), this.geo.locateMouth();
      let n = l();
      this.orb = _(n.glow, T.violet), this.orbCore = _(n.glow, T.core), this.lineGlow = _(n.glow, T.pink), this.node.addChild(this.orb, this.orbCore), e.fx.floor.addChild(this.lineGlow), e.fx.world.addChildAt(this.beam.mesh, 0), e.fx.world.addChild(this.node), this.ghosts = new b(e.fx.behind, [T.magenta, T.violet]), this.fases = new g(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: () => this.turnOff()
      })
    }
    update(e) {
      if (this.fases.ahogada) return !0;
      switch (this.t += e, this.drawImpact(), this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `rayo`:
          return this.updateBeam(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.beam.destroy(), this.ghosts.destroy(), this.lineGlow.destroy(), this.node.destroy({
        children: !0
      })
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let t = a(this.t, 0, this.regla.perfil.carga),
        r = this.geo.screenAt(0);
      this.drawOrb(r, .35 + .65 * n(t, 2), 1);
      let i = .35 + .35 * Math.abs(Math.sin(this.t * 24));
      this.drawLine(this.geo.largo, i * t), this.emitCharge(e, r, t), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `rayo`, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(T.flash, .1, .1), this.ctx.fx.shake(1.5, .12);
      let t = this.geo.screenAt(0);
      this.ctx.fx.particles.spawn({
        texture: l().ring,
        x: t.x,
        y: t.y,
        life: .22,
        scaleFrom: .1 * t.scale,
        scaleTo: .5 * t.scale,
        alphaFrom: 1,
        alphaTo: 0,
        tint: T.pink,
        blend: `add`,
        depthScale: t.scale
      })
    }
    updateBeam(e) {
      let t = this.regla.sostiene - this.regla.ts,
        n = o(1 - t / D.apagado);
      this.beam.draw(this.geo.beamFrame(), 0, this.geo.frente, this.t, n);
      let r = this.geo.screenAt(0),
        i = this.geo.screenAt(this.geo.frente);
      this.drawOrb(r, 1.1, 1 - n), this.drawLine(this.geo.frente, .55 * (1 - n)), this.emitBeam(e, r, i), this.ctx.fx.shake(1, .08)
    }
    turnOff() {
      this.phase = `resto`, this.offAt = this.t, this.beam.hide(), this.node.visible = !1, !this.impact && this.geo.frente > 0 && this.dissolveTip(this.geo.screenAt(this.geo.frente))
    }
    updateRest() {
      let e = this.t - this.offAt;
      this.drawLine(this.geo.frente, .55 * Math.max(0, 1 - e / .15));
      let t = !this.impact || this.t - this.impact.t >= D.cromaticoVida;
      return e >= D.resto && t
    }
    onHit() {
      let e = this.regla.toque,
        t = this.regla.resultado;
      e && t && (this.geo.aimHeightAt(e), this.impact = {
        target: e.id,
        t: this.regla.t,
        waves: 0
      }, this.ctx.fx.flash(T.flash, .2, .14), this.ctx.fx.shake(t.efectividad > 1 ? 6.5 : 4.5, .2), t.dano > 0 && (e.id.flashTint(T.pink, .22), this.emitHitSparks(e.id)))
    }
    drawOrb(e, t, n) {
      if (this.node.visible = n > 0, n <= 0) return;
      let r = .85 + .15 * Math.sin(this.t * 32);
      this.orb.position.set(e.x, e.y), this.orb.scale.set(D.orbe * e.scale * t * r), this.orb.alpha = .6 * n, this.orbCore.position.set(e.x, e.y), this.orbCore.scale.set(D.orbe * .45 * e.scale * t), this.orbCore.alpha = .9 * n
    }
    drawLine(t, n) {
      if (this.lineGlow.visible = n > .01 && t > 0, !this.lineGlow.visible) return;
      let r = this.ctx.fx.camX,
        i = e(this.geo.boca.x, this.geo.boca.z, r),
        a = e(this.geo.boca.x + this.geo.dir.x * t, this.geo.boca.z + this.geo.dir.z * t, r),
        o = Math.hypot(a.sx - i.sx, a.sy - i.sy),
        s = (i.scale + a.scale) / 2;
      this.lineGlow.position.set((i.sx + a.sx) / 2, (i.sy + a.sy) / 2), this.lineGlow.rotation = Math.atan2(a.sy - i.sy, a.sx - i.sx), this.lineGlow.scale.set((o + 20 * s) / 128, this.geo.radio * 2.6 * s / 128), this.lineGlow.alpha = n
    }
    drawImpact() {
      let e = this.impact;
      if (!e) return;
      let t = this.t - e.t,
        n = e.target;
      if (n.isRetired) return;
      let r = n.depthScale,
        i = n.spriteScreenCenter;
      for (; e.waves < D.ondas && t >= e.waves * D.ondaCada;) {
        let t = E[e.waves % E.length] ?? T.pink;
        this.ctx.fx.particles.spawn({
          texture: l().ring,
          x: i.x,
          y: i.y,
          life: .34,
          scaleFrom: .12 * r,
          scaleTo: D.ondaRadio * r,
          alphaFrom: .95,
          alphaTo: 0,
          tint: t,
          blend: `add`,
          depthScale: r
        }), e.waves += 1
      }
      let a = t / D.cromaticoVida;
      if (a >= 1 || !n.isAlive) {
        this.ghosts.hide();
        return
      }
      let o = n.renderScale,
        s = {
          x: D.cromatico * r * (1 - a) * (1 + .4 * Math.sin(this.t * 60)),
          y: Math.sin(this.t * 41) * 1.2 * r * (1 - a)
        };
      this.ghosts.draw(n.currentTexture, i.x, i.y, o.x, o.y, s, .65 * (1 - a))
    }
    emitCharge(e, t, n) {
      let r = l(),
        i = t.scale;
      for (this.acc.rings += e * O.rings; this.acc.rings >= 1;) --this.acc.rings, this.ctx.fx.particles.spawn({
        texture: r.ring,
        x: t.x,
        y: t.y,
        life: .22,
        scaleFrom: (.7 + .2 * Math.random()) * i,
        scaleTo: .06 * i,
        alphaFrom: .15,
        alphaTo: .9,
        tint: f(E),
        blend: `add`,
        depthScale: i
      });
      for (this.acc.motes += e * O.motes * (.5 + n); this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = Math.random() * Math.PI * 2,
          n = (22 + Math.random() * 18) * i,
          a = .2 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .7,
          vx: -Math.cos(e) * n / a,
          vy: -Math.sin(e) * n * .7 / a,
          life: a,
          scaleFrom: .16 * i,
          scaleTo: .05 * i,
          faceVelocity: !0,
          stretch: 1.6,
          alphaFrom: .9,
          alphaTo: .3,
          tint: f([T.core, T.pink, T.violet]),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
    emitBeam(e, t, n) {
      let i = l();
      for (this.acc.beam += e * O.beam; this.acc.beam >= 1;) {
        --this.acc.beam;
        let e = Math.random(),
          a = r(t.x, n.x, e),
          o = r(t.y, n.y, e),
          s = r(t.scale, n.scale, e),
          c = Math.hypot(n.x - t.x, n.y - t.y) || 1,
          l = -(n.y - t.y) / c,
          u = (n.x - t.x) / c,
          d = Math.random() < .5 ? -1 : 1,
          p = this.geo.radio * (1.2 + Math.random()) * s * d;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: a + l * p,
          y: o + u * p,
          vx: l * d * 60 * s + (n.x - t.x) / c * 120 * s,
          vy: u * d * 60 * s + (n.y - t.y) / c * 120 * s,
          drag: 3,
          life: .18 + Math.random() * .12,
          scaleFrom: (.12 + Math.random() * .08) * s,
          scaleTo: .02 * s,
          faceVelocity: !0,
          stretch: 1.8,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f([T.pink, T.magenta, T.violet, T.core]),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: s
        })
      }
    }
    emitHitSparks(e) {
      let t = l(),
        n = e.depthScale,
        r = e.spriteScreenCenter;
      this.ctx.fx.particles.burst(12, e => {
        let i = e / 12 * Math.PI * 2 + Math.random() * .4,
          a = (90 + Math.random() * 110) * n;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .7,
          drag: 4,
          life: .26 + Math.random() * .1,
          scaleFrom: .2 * n,
          scaleTo: .04 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: f([T.pink, T.magenta, T.core]),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      }), this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: r.x,
        y: r.y,
        life: .16,
        scaleFrom: .35 * n,
        scaleTo: .75 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: T.core,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.smoke.burst(7, () => {
        let e = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n;
        return {
          texture: t.puff,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .6 - 10 * n,
          drag: 2.4,
          life: .5 + Math.random() * .25,
          scaleFrom: .2 * n,
          scaleTo: .55 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .5 ? T.deep : T.violet,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    dissolveTip(e) {
      let t = l(),
        n = e.scale;
      this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: e.x,
        y: e.y,
        life: .3,
        scaleFrom: .15 * n,
        scaleTo: .55 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: T.violet,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.particles.burst(7, () => {
        let r = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 50) * n;
        return {
          texture: t.glow,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 2,
          life: .35,
          scaleFrom: .07 * n,
          scaleTo: .01 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: f([T.pink, T.violet]),
          blend: `add`,
          depthScale: n
        }
      })
    }
    fizzle() {
      let e = l(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(8, () => {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n;
        return {
          texture: e.glow,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 3,
          life: .25,
          scaleFrom: .08 * n,
          scaleTo: .01 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(E),
          blend: `add`,
          depthScale: n
        }
      })
    }
  };

function A(e, t, n, r, a) {
  let o = new y(e, t, n, r, x);
  return a?.(o), i(e).add(o), !0
}
var j = {
  ...t,
  cast: (e, t, n, r) => A(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= c(e) * .9
  },
  cast: (e, t, n, r) => A(e, t, n, r, t => e.fx.add(new k(e, t))),
  indicator: d(10)
};
export {
  j as
  default
};
