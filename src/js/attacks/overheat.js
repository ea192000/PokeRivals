import { prOverheat as e } from "/js/rules/regions.js";
import { Ta as t, ja as n } from "/js/rules/regions.js";
import { Gt as r } from "/js/game/curves.js";
import { gt as i, o as a, t as o } from "/js/game/curves.js";
import { o as s, t as c, u as l } from "/js/game/textures.js";
import { S as u, f as d } from "/js/game/curves.js";
import { t as f } from "/js/effects/range.js";
import { i as p } from "/js/game/indicator-shapes.js";
import { n as m, t as h } from "/js/game/visual-random.js";
import { r as g } from "/js/effects/flame-stream.js";
import { r as _ } from "/js/effects/ice-beam-shader.js";
import { i as v } from "/js/effects/beam-shared.js";
import { t as y } from "/js/effects/basic-beam.js";
import { t as b } from "/js/rules/beam-rule.js";
import { t as x } from "/js/effects/ultimates.js";
import { n as S, t as C } from "/js/effects/power-light.js";
import { t as w } from "/js/effects/fire-burst.js";
import "/js/effects/hydro-cannon-shared.js";
import { a as T } from "/js/effects/superpower-shared.js";
var E = {
    carga: x.carga,
    giroMax: x.giroMax,
    sostiene: .4,
    empuje: 44,
    aturde: .3,
    bajaPropia: {
      stat: `ataqueEspecial`,
      etapas: -2
    }
  },
  D = {
    carga: E.carga,
    giroMax: E.giroMax,
    sostiene: E.sostiene,
    empuje: E.empuje,
    aturde: E.aturde,
    alcance: 210,
    radio: 15,
    velocidad: 950,
    alGolpear: ({
      ctx: e,
      caster: n,
      blanco: i,
      move: a,
      out: o
    }) => {
      o.dano > 0 && t(a.quemar ?? 0, r(e).siguiente) && d(e, i), O(o) && u(e, n, E.bajaPropia.stat, E.bajaPropia.etapas)
    }
  };

function O(e) {
  return T(e) && !e?.bloqueado && !e?.fallo
}
var k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uR;
uniform float uExt;
uniform float uUp;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.10, 0.08, 0.07);
const vec3 HALO = vec3(1.00, 0.40, 0.06);

${l}
${s}
${g}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  // el fuego rueda hacia adelante: dos capas con el dominio torcido, la fina más rápida (paralaje = volumen)
  vec2 w = vec2(noise(vec2(a * 0.35 - t * 5.0, v * 1.2 + uSeed)), noise(vec2(a * 0.4 - t * 4.0 + 3.1, v * 1.4 - 2.3)));
  float n1 = fbm(vec2(a * 0.42 - t * 8.0, v * 1.5 + (w.x - 0.5) * 2.0 + uSeed));
  float n2 = fbm(vec2(a * 0.95 - t * 13.0 + 7.0, v * 2.8 + (w.y - 0.5) * 2.4));
  float n = n1 * 0.6 + n2 * 0.4;
  // grosor: la columna es gruesa toda (sale del cuerpo entero) y la cabeza se hincha (el frente que empuja); se afina al apagarse
  float hincha = smoothstep(head - 4.5, head - 0.6, a) * (1.0 - fade);
  float rad = (1.0 + 0.32 * hincha) * (1.0 - 0.6 * fade) * (0.86 + 0.3 * n);
  float over = max(0.0, a - head) * 1.1 + max(0.0, tail - a) * 1.5;
  float rr = length(vec2(r, over)) / max(rad, 0.05);
  // borde blando que se mueve (R3): las lenguas salen del ruido, nunca del corte de la tira
  float shape = 1.0 - rr + (n - 0.5) * 0.85;
  float mask = smoothstep(0.0, 0.16, shape);
  // temperatura: espesor del tubo, más caliente cerca del cuerpo y en el frente; el blanco solo en el hilo del medio
  float grueso = sqrt(max(0.0, 1.0 - min(1.0, rr * rr)));
  float cerca = 1.0 - smoothstep(0.0, 5.0, a);
  float heat = grueso * 0.74 + (n - 0.5) * 0.55 + 0.15 * cerca + 0.1 * hincha - 0.45 * fade;
  vec3 col = fireRamp(clamp(heat, 0.0, 0.86));
  float hilo = exp(-pow(r / max(0.12 * rad, 0.02), 2.0)) * (1.0 - fade) * smoothstep(0.0, 1.0, mask);
  col = mix(col, vec3(1.0, 0.94, 0.78), hilo * 0.35);
  // carbón: lo frío del borde se vuelve hollín que tapa
  float hollin = (1.0 - smoothstep(0.06, 0.34, heat)) * smoothstep(0.35, 0.9, rr);
  col = mix(col, SOOT, hollin);
  float aFuego = mask * (0.55 + 0.45 * grueso + 0.35 * hollin);
  // humo negro que se escapa por arriba del borde (afuera del tubo, en el margen)
  float afuera = smoothstep(0.85, 1.3, rr) * (1.0 - smoothstep(1.6, 1.0 + uExt * 0.9, rr));
  float humo = smoothstep(0.52, 0.8, fbm(vec2(a * 0.5 - t * 3.0, v * 1.3 - t * 1.4 * uUp + uSeed * 0.7))) * afuera * (1.0 - smoothstep(0.0, 2.0, over));
  float aHumo = humo * 0.42 * (0.4 + 0.6 * smoothstep(1.0, 4.0, a));
  // halo de luz del fuego (aditivo puro), que se apaga antes del borde de la tira
  float halo = exp(-max(rr - 0.8, 0.0) * 2.2) * (1.0 - smoothstep(1.2, 1.0 + uExt * 0.85, rr)) * 0.3 * (1.0 - fade) * (1.0 - hollin);
  vec3 rgb = col * aFuego + SOOT * aHumo * (1.0 - aFuego) + HALO * halo;
  float alfa = aFuego * 0.92 + aHumo * (1.0 - aFuego);
  finalColor = vec4(rgb * uAlpha, alfa * uAlpha) * uColor;
}
`,
  A = {
    calor: 16738858,
    brasas: [16777215, 16765803, 16752938, 16734738],
    humo: 2762276,
    ceniza: 5591116,
    tinte: 16747088
  },
  j = {
    radioVisual: 15,
    alturaFin: 16,
    apagado: .14,
    cola: .5,
    boca: 16757594,
    destello: 16767392,
    chispas: [16777215, 16765803, 16742954]
  },
  M = class extends _ {
    constructor(e = Math.random() * 50) {
      super(k, `sofoco-columna`, e)
    }
  },
  N = class extends y {
    acc = 0;
    accHumo = 0;
    caster;
    luz;
    constructor(e, t) {
      super(e, t, new M, j), this.caster = t.caster, this.luz = new S(e, t.caster, {
        halo: 16742954,
        nucleo: 16765803,
        sombra: 1312260
      }, C.casi), this.caster.flashTint(A.tinte, t.perfil.carga + .1)
    }
    update(e) {
      let t = super.update(e);
      t && this.luz.cortar();
      let n = this.luz.update(e);
      return t && !n
    }
    destroy() {
      this.luz.destroy(), super.destroy()
    }
    alCargar(e, t, n) {
      this.luz.cargar(n);
      let r = this.caster;
      if (!r.isAlive) return;
      let i = r.depthScale,
        a = r.bodyScreenPoint,
        o = r.feetScreenPoint,
        s = Math.max(10, o.y - a.y) * 1.6,
        l = c();
      for (this.acc += e * (40 + 110 * n); this.acc >= 1;) {
        --this.acc;
        let e = r.spriteScreenCenter.x + h(-1, 1) * s * .4,
          t = o.y - h(0, s * 1.1);
        Math.random() < .55 ? this.ctx.fx.particles.spawn({
          texture: l.glow,
          x: e,
          y: t,
          vx: h(-8, 8) * i,
          vy: -h(50, 110) * i,
          drag: 1,
          life: h(.18, .3),
          scaleFrom: h(.14, .26) * i * (.6 + .6 * n),
          scaleTo: .03 * i,
          alphaFrom: .85,
          alphaTo: 0,
          tint: m([16742954, 16734738, 16752938]),
          blend: `normal`,
          stretch: .6,
          depthScale: i
        }) : this.ctx.fx.particles.spawn({
          texture: l.streak,
          x: e,
          y: t,
          vx: h(-20, 20) * i,
          vy: -h(80, 170) * i,
          drag: 1.5,
          life: h(.2, .34),
          scaleFrom: h(.1, .18) * i,
          scaleTo: .02 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(A.brasas),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        })
      }
      n > .4 && Math.random() < e * 30 && this.ctx.fx.smoke.spawn({
        texture: l.glow,
        x: r.spriteScreenCenter.x,
        y: a.y,
        life: .16,
        scaleFrom: .42 * i,
        scaleTo: .6 * i,
        alphaFrom: .28 * n,
        alphaTo: 0,
        tint: A.calor,
        blend: `normal`,
        depthScale: i
      })
    }
    aLoLargo(e, t, n) {
      this.luz.soltar();
      let r = c();
      for (this.acc += e * 120; this.acc >= 1;) {
        --this.acc;
        let e = this.puntoDelHaz(t, n, 1.2),
          i = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: e.x,
          y: e.y,
          vx: e.nx * i * h(60, 160) * e.s,
          vy: -h(40, 140) * e.s,
          gravity: 160 * e.s,
          drag: 1.2,
          life: h(.25, .45),
          scaleFrom: h(.12, .2) * e.s,
          scaleTo: .02 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(A.brasas),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: e.s
        })
      }
      for (this.accHumo += e * 26; this.accHumo >= 1;) {
        --this.accHumo;
        let e = this.puntoDelHaz(t, n, 1.4);
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: e.x,
          y: e.y - 8 * e.s,
          vx: h(-15, 15) * e.s,
          vy: -h(25, 60) * e.s,
          drag: 1,
          life: h(.6, .9),
          scaleFrom: .2 * e.s,
          scaleTo: .6 * e.s,
          alphaFrom: .42,
          alphaTo: 0,
          tint: A.humo,
          rotation: h(0, 6.28),
          rotationSpeed: h(-1.5, 1.5),
          depthScale: e.s
        })
      }
    }
    alGolpear(e, t) {
      this.ctx.fx.add(new F(this.ctx, e, t)), this.luz.impactar(e.pos, v(e) * .5, !0), this.caster.isAlive && this.ctx.fx.add(new I(this.ctx, this.caster)), e.flashTint(16756864, .16), this.ctx.fx.shake(t ? 7 : 5.5, .2)
    }
    alDeshacerse(e) {
      let t = c(),
        n = e.scale;
      for (let r = 0; r < 7; r++) this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: e.x + h(-12, 12) * n,
        y: e.y + h(-8, 8) * n,
        vx: h(-30, 30) * n,
        vy: -h(20, 50) * n,
        drag: 1.4,
        life: h(.5, .8),
        scaleFrom: .22 * n,
        scaleTo: .55 * n,
        alphaFrom: .45,
        alphaTo: 0,
        tint: A.humo,
        rotation: h(0, 6.28),
        rotationSpeed: h(-2, 2),
        depthScale: n
      });
      for (let r = 0; r < 12; r++) {
        let r = h(0, Math.PI * 2),
          i = h(40, 130) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * n,
          gravity: 200 * n,
          drag: 2,
          life: h(.25, .45),
          scaleFrom: .12 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(A.brasas),
          blend: `add`,
          depthScale: n
        })
      }
    }
  },
  P = {
    dura: .5,
    radio: 26
  },
  F = class {
    ctx;
    burst = new w;
    en;
    s;
    alto;
    t = 0;
    constructor(e, t, n) {
      this.ctx = e, this.en = {
        x: t.pos.x,
        z: t.pos.z
      }, this.s = t.depthScale, this.alto = Math.max(10, t.feetScreenPoint.y - t.bodyScreenPoint.y), (t.container.parent ?? e.fx.world).addChild(this.burst.mesh), this.burst.mesh.zIndex = t.container.zIndex + .003;
      let r = c(),
        i = t.feetScreenPoint,
        a = this.s,
        o = n ? 34 : 26;
      for (let t = 0; t < o; t++) {
        let t = -Math.PI / 2 + h(-.9, .9),
          n = h(120, 300) * a;
        e.fx.particles.spawn({
          texture: r.streak,
          x: i.x + h(-10, 10) * a,
          y: i.y - this.alto * .4,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          gravity: 420 * a,
          drag: 1,
          life: h(.4, .7),
          scaleFrom: h(.14, .24) * a,
          scaleTo: .03 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(A.brasas),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: a
        })
      }
      for (let t = 0; t < 9; t++) e.fx.smoke.spawn({
        texture: r.puff,
        x: i.x + h(-22, 22) * a,
        y: i.y - h(0, this.alto),
        vx: h(-25, 25) * a,
        vy: -h(30, 70) * a,
        drag: .8,
        life: h(.8, 1.2),
        scaleFrom: .3 * a,
        scaleTo: .85 * a,
        alphaFrom: .4,
        alphaTo: 0,
        tint: A.humo,
        rotation: h(0, 6.28),
        rotationSpeed: h(-1, 1),
        depthScale: a
      })
    }
    update(e) {
      this.t += e;
      let t = o(this.t / P.dura),
        n = R(this.ctx, this.en);
      return this.burst.draw(n.sx, n.sy - this.alto * this.s * (.55 + .35 * a(t)), P.radio * 2.1 * n.scale, t), t >= 1
    }
    destroy() {
      this.burst.destroy()
    }
  },
  I = class {
    ctx;
    c;
    t = 0;
    acc = 0;
    constructor(e, t) {
      this.ctx = e, this.c = t, t.flashTint(10130060, .45)
    }
    update(e) {
      this.t += e;
      let t = this.c;
      if (!t.isAlive || t.isRetired) return !0;
      let n = 1 - o(this.t / L.dura);
      this.acc += e * 24 * n;
      let r = c(),
        i = t.depthScale,
        a = t.bodyScreenPoint,
        s = t.feetScreenPoint,
        l = Math.max(10, s.y - a.y);
      for (; this.acc >= 1;) {
        --this.acc;
        let e = Math.random() < .3;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: a.x + h(-1, 1) * l * .6,
          y: a.y - h(0, l * .8),
          vx: h(-12, 12) * i,
          vy: -h(30, 60) * i,
          drag: .6,
          life: h(.6, .9),
          scaleFrom: .14 * i,
          scaleTo: .42 * i,
          alphaFrom: .38,
          alphaTo: 0,
          tint: e ? A.ceniza : A.humo,
          rotation: h(0, 6.28),
          rotationSpeed: h(-1.5, 1.5),
          depthScale: i
        })
      }
      return this.t >= L.dura
    }
    destroy() {}
  },
  L = {
    dura: 1.1
  };

function R(e, t) {
  return n(t.x, t.z, e.fx.camX)
}

function z(e, t, n, r, a) {
  let o = new b(e, t, n, r, D);
  return a?.(o), i(e).add(o), !0
}
var B = {
  ...e,
  cast: (e, t, n, r) => z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= f(e) * .9 && n.stageOf(`ataqueEspecial`) > -2
  },
  cast: (e, t, n, r) => z(e, t, n, r, t => e.fx.add(new N(e, t))),
  indicator: p(15)
};
export {
  B as
  default
};