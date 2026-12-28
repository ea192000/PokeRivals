import {
  Nn as e
} from "/js/rules/regions.js";
import {
  a as t,
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  o as i,
  t as a,
  u as o
} from "/js/game/textures.js";
var plumaTex = a;
import {
  a as s,
  jt as c
} from "/js/rules/rules.js";
import {
  n as l
} from "/js/game/visual-random.js";
import {
  r as u,
  t as d
} from "/js/game/shader-mesh.js";
import {
  c as f,
  d as p,
  t as m
} from "/js/effects/charge-shared.js";
import {
  t as h
} from "/js/effects/axis-quad.js";
import {
  t as g
} from "/js/effects/gleam-textures.js";
import {
  t as _
} from "/js/effects/visible-body.js";
import {
  t as v
} from "/js/effects/loading.js";
import {
  zoneScale
} from "/js/effects/range.js";
var y = {
    nariz: 24,
    cola: 15,
    ancho: 13,
    alaRaiz: 8,
    alaLargo: 48,
    alaGrosor: 17,
    colaLargo: 44
  },
  b = {
    adelante: 12,
    atras: 14,
    ancho: 16
  },
  x = e => `vec3(${((e>>16&255)/255).toFixed(3)}, ${((e>>8&255)/255).toFixed(3)}, ${((e&255)/255).toFixed(3)})`,
  S = {
    deep: 2047918,
    blue: 4160496,
    sky: 8370431,
    ice: 13625087,
    core: 16777215
  };

function C(e) {
  let t = Math.max(0, Math.min(1, e));
  return y.ancho + y.alaLargo * (.38 + .5 * t) + y.alaGrosor
}
var w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrow;
uniform float uSpread;
uniform float uFlap;
uniform float uHit;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
${o}
${i}
const vec3 C_DEEP = ${x(S.deep)};
const vec3 C_BLUE = ${x(S.blue)};
const vec3 C_SKY = ${x(S.sky)};
const vec3 C_ICE = ${x(S.ice)};
const vec3 C_CORE = ${x(S.core)};
const float NARIZ = ${y.nariz.toFixed(1)};
const float COLA = ${y.cola.toFixed(1)};
const float ANCHO = ${y.ancho.toFixed(1)};
const float RAIZ = ${y.alaRaiz.toFixed(1)};
const float ALA = ${y.alaLargo.toFixed(1)};
const float GROSOR = ${y.alaGrosor.toFixed(1)};
const float COLA_L = ${y.colaLargo.toFixed(1)};

// máximo suave (unión sin arista)
float smax(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(b, a, h) + k * h * (1.0 - h);
}

vec3 ramp(float h) {
  vec3 c = mix(C_DEEP, C_BLUE, smoothstep(0.0, 0.3, h));
  c = mix(c, C_SKY, smoothstep(0.28, 0.55, h));
  c = mix(c, C_ICE, smoothstep(0.52, 0.8, h));
  return mix(c, C_CORE, smoothstep(0.78, 1.0, h));
}

// un ala: distancia con signo (positiva adentro) y cuánto se va hacia la punta (0 raíz, 1 punta)
vec2 wing(vec2 p, float side, float spread, float flap) {
  // a lo largo del ala: de la raíz (adelante) hacia atrás
  float u = clamp((RAIZ - p.x) / ALA, 0.0, 1.0);
  // se barre hacia afuera: más abierta con spread, el aleteo la sube y la baja
  float slope = 0.22 + 0.5 * spread + 0.16 * sin(flap) * (0.4 + 0.6 * u);
  // el borde de ataque se curva (el ala se arquea) y el ruido lo deshilacha: nada de rectas
  float c = side * (ANCHO * 0.55 + (RAIZ - p.x) * slope * (1.0 - 0.25 * u) + ALA * 0.1 * sin(u * 3.14159) * (0.5 + 0.5 * spread));
  float n = fbm(vec2(p.x * 0.07 + uTime * 6.0, side * 3.0 + uSeed)) - 0.5;
  float th = GROSOR * mix(1.0, 0.3, pow(u, 1.3)) * (0.6 + 0.4 * spread) * (1.0 + 0.5 * n);
  // hacia atrás el ala se abre en lenguas (las plumas largas), más hacia la punta
  float y = (p.y - c) * side;
  float d = th - abs(y + n * 6.0 * u);
  // la raíz se funde con el cuerpo en curva; la punta se afila y se deshace en llama
  float root = RAIZ + 3.0 - p.x - abs(p.y) * 0.25 + n * 8.0;
  d = min(d, root * 0.8);
  float tipX = RAIZ - ALA * (0.75 + 0.25 * spread);
  d = min(d, (p.x - tipX + n * 14.0) * 0.45);
  return vec2(d, u);
}

void main() {
  float g = max(uGrow, 0.05);
  vec2 p = vUV / g;
  float t = uTime;
  // --- cuerpo: gota con la punta adelante ---
  float ax = p.x >= 0.0 ? p.x / NARIZ : p.x / COLA;
  float wb = ANCHO * sqrt(max(0.0, 1.0 - pow(abs(ax), p.x >= 0.0 ? 1.5 : 2.0)));
  float eB = wb - abs(p.y);
  // --- alas ---
  vec2 wL = wing(p, -1.0, uSpread, uFlap);
  vec2 wR = wing(p, 1.0, uSpread, uFlap + 0.4);
  float eW = max(wL.x, wR.x);
  float uW = wL.x > wR.x ? wL.y : wR.y;
  // --- cola: lenguas finas atrás; nace adentro del cuerpo, así no hay corte donde empieza ---
  float back = -COLA * 0.5 - p.x;
  float tailU = clamp(back / COLA_L, 0.0, 1.0);
  float tailN = fbm(vec2(p.y * 0.18 + uSeed, p.x * 0.05 + t * 9.0));
  float eT = mix(ANCHO * 0.6, 1.0, tailU) * (0.6 + 0.8 * tailN) - abs(p.y + (tailN - 0.5) * 8.0 * tailU);
  eT = min(eT, min(back + 6.0, (COLA_L - back) * 0.4));
  // silueta: unión suave de las tres (sin aristas donde se juntan), deshilachada por llama que corre
  // hacia atrás; las alas se deshacen más hacia la punta
  float e = smax(eB, smax(eW, eT, 4.0), 6.0);
  float wingness = smoothstep(-3.0, 3.0, eW - max(eB, eT));
  float uWw = uW * wingness;
  float flick = fbm(vec2(p.x * 0.09 + t * 8.0, p.y * 0.11 + uSeed)) - 0.5;
  float soft = smoothstep(-1.8, 3.0, e + flick * (6.0 + 7.0 * uWw + 5.0 * tailU));
  // --- materia ---
  // llama que corre hacia atrás, estirada a lo largo, con dominio deformado (nada liso)
  vec2 wq = vec2(noise(vec2(p.x * 0.04 + t * 3.0, p.y * 0.08 + uSeed)), noise(vec2(p.x * 0.05 + 4.0, p.y * 0.06 - t * 2.0)));
  float flow = fbm(vec2(p.x * 0.05 + t * 7.5 + (wq.x - 0.5) * 2.0, p.y * 0.14 + uSeed + (wq.y - 0.5) * 1.5));
  // vetas de pluma a lo largo de cada ala (finas a través, estiradas hacia la punta)
  float feather = smoothstep(0.5, 0.85, fbm(vec2(p.y * 0.32 + uSeed * 2.0, p.x * 0.03 + t * 5.0))) * wingness;
  // borde encendido (el volumen: la llama es más densa y clara en la silueta) y cuerpo hueco: el
  // Pokémon se ve adentro del ave, no tapado
  float rim = (1.0 - smoothstep(0.0, 6.0, e)) * soft;
  float hollow = mix(1.0, 0.38, smoothstep(2.0, ANCHO * 0.8, eB) * (1.0 - wingness));
  // calor: la nariz, el borde de ataque y la silueta
  float core = smoothstep(0.0, ANCHO * 0.9, eB) * (0.6 + 0.4 * smoothstep(-COLA, NARIZ, p.x));
  float heat = 0.22 + 0.3 * core + 0.3 * flow + 0.2 * feather + 0.3 * rim * (1.0 - uWw) + 0.35 * uHit - 0.25 * uWw - 0.3 * tailU;
  vec2 noseD = vec2((p.x - NARIZ * 0.8) * 0.6, p.y);
  float nose = exp(-length(noseD) * 0.16);
  heat += nose * 0.5;
  float density = soft * hollow * (0.42 + 0.42 * flow + 0.16 * feather + 0.25 * rim) * (1.0 - 0.3 * uWw) * (1.0 - 0.5 * tailU);
  // halo celeste, medido en distancia sin ruido: llega a cero antes del borde del quad
  float out_ = max(-e, 0.0);
  float halo = exp(-out_ * 0.25) * (1.0 - smoothstep(6.0, 13.0, out_)) * (0.18 + 0.25 * uHit);
  vec3 col = ramp(clamp(heat, 0.0, 1.0));
  vec3 rgb = col * density + C_SKY * halo + C_CORE * nose * 0.35 * soft;
  float alpha = clamp(density + halo + nose * 0.25 * soft, 0.0, 1.0);
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  T = class extends d {
    constructor(e = Math.random() * 50) {
      super(h({
        cx: 0,
        cy: 0,
        axisX: 1,
        axisY: 0,
        unit: 1,
        foreshorten: 1
      }, -1, 1, 1), w, `brave-bird`, `birdUniforms`, {
        uGrow: u(1),
        uSpread: u(0),
        uFlap: u(0),
        uHit: u(0),
        uTime: u(0),
        uSeed: u(e),
        uAlpha: u(1)
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.grow > .01 && e.unit > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.grow,
        r = -(y.cola + y.colaLargo + b.atras) * n,
        i = -(y.alaLargo - y.alaRaiz + b.atras) * n,
        a = h(e, Math.min(r, i), (y.nariz + b.adelante) * n, (C(e.spread) + b.ancho) * n);
      this.setQuad(a);
      let o = this.u;
      o.uGrow = n, o.uSpread = e.spread, o.uFlap = e.flap, o.uHit = e.hit, o.uTime = e.time, o.uAlpha = e.alpha
    }
  },
  E = {
    flame: [S.blue, S.sky, S.ice],
    dust: 14272680,
    flash: 13624575,
    casterTint: 12114175,
    hitTint: 14478591,
    recoil: 10274047
  },
  D = {
    fade: .25,
    hitFade: .2,
    flap: 2.6
  },
  O = {
    gather: 60,
    run: 110
  },
  k = class extends m {
    bird = new T;
    acc = {
      gather: 0,
      run: 0
    };
    time = 0;
    grow = 0;
    spread = 0;
    flap = 0;
    hitAt = -1;
    fadeFrom = -1;
    constructor(e, t) {
      super(e, t), this.zone = zoneScale(this.caster), e.fx.world.addChild(this.bird.mesh), t.move.id !== `sky-attack` && this.caster.flashTint(E.casterTint, c.carga)
    }
    get phase() {
      return this.regla.nombreDeFase
    }
    update(e) {
      this.time += e;
      let t = this.regla.fase;
      (t === `carrera` || t === `impacto`) && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `carga`:
          this.updateCharge(e);
          break;
        case `vuelo`:
          this.spread = Math.min(1, this.spread + e * 6), this.flap += e * Math.PI * 2 * 1.2, this.grow = 1, this.emitFlight(e), this.drawBird(), this.ctx.fx.shake(1.4, .08);
          break;
        case `impacto`:
          this.t >= c.parada && this.fadeFrom < 0 && (this.fadeFrom = this.time), this.drawBird();
          break;
        case `recupera`:
          this.drawBird();
          break;
        case `fin`:
          return this.soltarOyente(), !this.drawBird()
      }
      return !1
    }
    destroy() {
      this.soltarOyente(), this.bird.destroy()
    }
    alFase(e, t, n) {
      switch (e) {
        case `ahogo`:
          this.bird.hide(), this.soltar(), this.ahogado = !0;
          break;
        case `carrera`:
          this.caster.setSquash(1, 1), this.ctx.fx.flash(E.flash, .08, .08), this.ctx.fx.shake(3.5, .12), f(this.ctx, this.caster, 14, 160, E.dust);
          break;
        case `golpe`: {
          if (!t) break;
          let e = this.regla.golpe;
          n > 0 && t.flashTint(E.hitTint, .14), this.hitAt = this.time, this.ctx.fx.shake(e && e.efectividad > 1 ? 13 : 11, .36), this.ctx.fx.flash(E.flash, .14, .14), this.emitImpact();
          break
        }
        case `retroceso`:
          this.recoilFx(n);
          break;
        case `fallo`:
          f(this.ctx, this.caster, 16, 140, E.dust), this.aterriza(), this.caster.setSquash(1.1, .88);
          break;
        case `cae`:
          this.aterriza();
          break;
        case `fin`:
          this.soltar()
      }
    }
    updateCharge(e) {
      if (this.regla.move.id === `sky-attack`) {
        let i = r(this.t / .5),
          o = Math.sin(this.time * 30);
        this.flap += e * Math.PI * 2 * D.flap * (1 + 1.5 * i), this.caster.setSquash(1 + .05 * o, 1 - .05 * o), Math.random() < e * 14 * i && f(this.ctx, this.caster, 1, 70, E.dust), this.bird.hide();
        for (this.plumas = (this.plumas ?? 0) + e * (10 + 20 * i); this.plumas >= 1;) {
          --this.plumas;
          let p = _(this.caster),
            s = this.caster.depthScale,
            g = Math.random() * Math.PI * 2;
          this.ctx.fx.particles.spawn({
            texture: plumaTex().glow,
            x: p.x + Math.cos(g) * 14 * s,
            y: p.y - 4 * s + Math.sin(g) * 8 * s,
            vx: Math.cos(g) * 30 * s,
            vy: -(20 + Math.random() * 30) * s,
            gravity: 40 * s,
            drag: 2,
            life: .7 + Math.random() * .5,
            scaleFrom: .09 * s,
            scaleTo: .05 * s,
            alphaFrom: .95,
            alphaTo: 0,
            tint: Math.random() < .5 ? 16777215 : 15790320,
            rotation: Math.random() * 6.28,
            rotationSpeed: (Math.random() - .5) * 6,
            depthScale: s
          })
        }
        return
      }
      let i = r(this.t / c.carga),
        a = n(i);
      this.grow = Math.max(.02, t(i, 1.4)), this.flap += e * Math.PI * 2 * D.flap * (1 + 1.5 * i), this.spread = .35 + .5 * a, this.caster.setSquash(1 + .08 * a, 1 - .1 * a), this.emitGather(e, i), Math.random() < e * 14 * i && f(this.ctx, this.caster, 1, 70, E.dust), this.drawBird()
    }
    aterriza() {
      this.caster.isAlive && this.caster.reproject(), this.fadeFrom < 0 && (this.fadeFrom = this.time)
    }
    soltar() {
      this.caster.isAlive && this.caster.reproject(), this.caster.isRetired || this.caster.setSquash(1, 1)
    }
    recoilFx(e) {
      this.caster.reproject(), this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `${e}`, E.recoil, this.caster.depthScale * .9);
      let t = a(),
        n = _(this.caster),
        r = this.caster.depthScale,
        i = this.axis();
      this.ctx.fx.particles.burst(12, () => {
        let e = Math.atan2(-i.y, -i.x) + (Math.random() - .5) * 2.2,
          a = (140 + Math.random() * 160) * r;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .7 - 30 * r,
          drag: 4,
          life: .22 + Math.random() * .12,
          scaleFrom: .36 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: l(E.flame),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        }
      })
    }
    drawBird() {
      let e = this.fadeFrom < 0 ? 1 : 1 - r((this.time - this.fadeFrom) / D.fade);
      if (e <= 0 || !this.caster.isAlive) return this.bird.hide(), !1;
      let t = this.axis(),
        n = _(this.caster),
        i = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / D.hitFade);
      return this.bird.draw({
        cx: n.x,
        cy: n.y,
        axisX: t.x,
        axisY: t.y,
        unit: t.scale * this.zone,
        foreshorten: t.foreshorten,
        grow: this.grow * (1 + .12 * i) * (.8 + .2 * e),
        spread: this.spread,
        flap: this.flap,
        hit: i,
        time: this.time,
        alpha: e
      }), !0
    }
    axis() {
      return p(this.caster, this.dir, this.ctx.fx.camX)
    }
    emitGather(e, t) {
      let n = a(),
        r = this.caster.depthScale,
        i = _(this.caster);
      for (this.acc.gather += e * O.gather * (.6 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (30 + Math.random() * 20) * r,
          a = .16 + Math.random() * .06;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .7,
          vx: -Math.cos(e) * t / a,
          vy: -Math.sin(e) * t * .7 / a,
          life: a,
          scaleFrom: .22 * r,
          scaleTo: .06 * r,
          alphaFrom: .5,
          alphaTo: 1,
          tint: l(E.flame),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: r
        })
      }
    }
    emitFlight(e) {
      let t = a(),
        n = this.caster.depthScale,
        r = _(this.caster),
        i = this.axis(),
        o = -i.x,
        s = -i.y;
      for (this.acc.run += e * O.run; this.acc.run >= 1;) {
        --this.acc.run;
        let e = (Math.random() - .5) * 70 * n,
          i = Math.random() < .25;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: r.x - s * e + o * 10 * n,
          y: r.y + o * e + s * 10 * n,
          vx: o * 260 * n,
          vy: s * 260 * n,
          drag: 5,
          life: .14 + Math.random() * .12,
          scaleFrom: .4 * n,
          scaleTo: .06 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: i ? 16777215 : l(E.flame),
          blend: i ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        })
      }
      Math.random() < e * 24 && f(this.ctx, this.caster, 1, 80, E.dust)
    }
    emitImpact() {
      let e = a(),
        t = g(),
        n = _(this.caster),
        r = this.caster.depthScale,
        i = this.axis(),
        o = 18 * r,
        s = n.x + i.x * o,
        c = n.y + i.y * o;
      this.ctx.fx.particles.spawn({
        texture: t,
        x: s,
        y: c,
        vx: 0,
        vy: 0,
        life: .22,
        scaleFrom: 1.6 * r,
        scaleTo: .4 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        rotation: Math.random() * .5 - .25,
        depthScale: r
      }), this.ctx.fx.particles.spawn({
        texture: e.glow,
        x: s,
        y: c,
        vx: 0,
        vy: 0,
        life: .26,
        scaleFrom: .5 * r,
        scaleTo: 1.4 * r,
        alphaFrom: .6,
        alphaTo: 0,
        tint: S.sky,
        blend: `normal`,
        depthScale: r
      });
      let u = Math.atan2(i.y, i.x);
      this.ctx.fx.particles.burst(26, () => {
        let t = u + (Math.random() - .5) * 2.4,
          n = (240 + Math.random() * 320) * r,
          i = Math.random() < .3;
        return {
          texture: e.streak,
          x: s,
          y: c,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .8,
          drag: 5,
          life: .22 + Math.random() * .16,
          scaleFrom: .5 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i ? 16777215 : l(E.flame),
          blend: i ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        }
      })
    }
  },
  A = {
    ...e,
    ...s(c.carga, 700)
  },
  j = v(A, k);
export {
  j as
  default
};
