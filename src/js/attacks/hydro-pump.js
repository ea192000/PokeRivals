import {
  F as e,
  Pi as t,
  ja as n
} from "/js/rules/regions.js";
import {
  gt as r
} from "/js/game/curves.js";
import {
  f as i,
  t as a,
  u as o
} from "/js/game/textures.js";
import {
  i as s
} from "/js/game/indicator-shapes.js";
import {
  n as c,
  t as l
} from "/js/game/visual-random.js";
import {
  t as u
} from "/js/game/water-puddle.js";
import {
  r as d
} from "/js/game/shader-mesh.js";
import {
  n as f,
  t as p
} from "/js/effects/ice-beam-shader.js";
import "/js/effects/beam-shared.js";
import {
  t as m
} from "/js/effects/basic-beam.js";
import {
  t as h
} from "/js/rules/beam-rule.js";
import {
  a as g,
  i as _,
  n as v
} from "/js/effects/crabhammer-shapes.js";
import {
  t as y
} from "/js/effects/splash-crown.js";
import {
  n as b
} from "/js/effects/water-jet-shared.js";
var x = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola
uniform float uR;      // medio ancho del agua densa (mundo)
uniform float uExt;
uniform float uUp;     // qué lado de v mira hacia arriba (la luz)
uniform float uFade;   // 0 encendido, 1 apagado
uniform float uSeed;
uniform float uAlpha;
uniform float uBoost;  // golpe (0..1): la cabeza revienta en espuma un instante
uniform vec4 uColor;

const vec3 DEEP  = vec3(0.04, 0.20, 0.46);
const vec3 WATER = vec3(0.16, 0.50, 0.88);
const vec3 SHEET = vec3(0.50, 0.80, 1.00);
const vec3 FOAM  = vec3(0.91, 0.97, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);
const vec3 MIST  = vec3(0.84, 0.93, 1.00);

${o}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.07 + vec2(7.3, 1.7)) + 0.15 * noise(p * 4.31 + vec2(3.1, 5.9));
}

// relieve del agua sobre el cilindro: capas que corren a distintas velocidades y en hélice (la rosca). Las dos capas
// gruesas dan la normal (se derivan); las finas solo suman a las crestas (derivarlas triplicaba el costo de compilar).
float relieveGrueso(float a, float ang, float t) {
  float h = noise(vec2(a * 0.45 - t * 9.0 + ang * 0.9, ang * 1.6 + uSeed)) * 0.42;
  h += noise(vec2(a * 0.9 - t * 14.0 + ang * 1.8, ang * 3.1 + 3.7)) * 0.3;
  return h;
}

float relieveFino(float a, float ang, float t) {
  return noise(vec2(a * 1.9 - t * 19.0, ang * 6.0 + 9.1)) * 0.18 + noise(vec2(a * 3.7 - t * 25.0, ang * 11.0 + 1.3)) * 0.1;
}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y;
  float t = uTime;
  float head = uHead / uR;
  float tail = uTail / uR;
  float fade = clamp(uFade, 0.0, 1.0);
  float upSide = v * uUp;
  float along = clamp((a - tail) / max(head - tail, 1.0), 0.0, 1.0);

  // el cuello: sale angosto de la boca y se abre en los primeros radios
  float neck = mix(0.62, 1.0, smoothstep(0.0, 2.6, a - tail));
  // turbulencia del borde: dominio deformado que corre con el agua
  vec2 q = vec2(a * 0.3 - t * 8.0, upSide * 0.9 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.6 - t * 12.0, upSide * 1.4 - t * 2.0 + uSeed) + warp * 2.0);

  // distancia al eje en radios del agua; pasado el frente la punta se abre (no es una cápsula)
  float overHead = max(0.0, a - head);
  float overTail = max(0.0, tail - a);
  float r = abs(v) / neck;
  float rr = length(vec2(r, overTail * 1.4 + overHead * 0.5));
  float d = rr + (turb - 0.5) * 0.36;

  // el cuerpo de agua: denso hasta el radio, cae suave en el último cuarto (sin filo ni contorno)
  float thin = 1.0 - 0.4 * fade;
  float body = 1.0 - smoothstep(0.74 * thin, 1.08 * thin, d);
  body *= 1.0 - smoothstep(-0.4, 1.4, a - head + (turb - 0.5) * 1.4);
  if (fade > 0.0) body *= smoothstep(fade, fade + 0.3, noise(vec2(a * 0.32 - t * 9.0, uSeed)) + 0.1);

  // el cilindro: normal desde el corte (x a lo ancho, con la luz del lado de arriba) + el relieve que corre
  float x = clamp(upSide / neck, -0.98, 0.98);
  float ang = asin(x);
  float G = relieveGrueso(a, ang, t);
  float H = G + relieveFino(a, ang, t);
  float dHa = (relieveGrueso(a + 0.05, ang, t) - G) / 0.05;
  float dHx = (relieveGrueso(a, ang + 0.06, t) - G) / 0.06;
  vec3 n = normalize(vec3(-dHa * 0.25, x - dHx * 0.05, sqrt(1.0 - x * x)));
  vec3 L = normalize(vec3(-0.35, 0.62, 0.70));
  float diff = max(0.0, dot(n, L));
  float spec = pow(max(0.0, dot(n, normalize(L + vec3(0.0, 0.0, 1.0)))), 60.0);
  float fres = pow(1.0 - max(0.0, n.z), 3.0);

  // agua honda abajo y en los costados, agua y lámina celeste donde pega la luz
  vec3 col = mix(DEEP, WATER, 0.2 + 0.8 * diff);
  col = mix(col, SHEET, smoothstep(0.55, 0.95, diff) * 0.55);
  // la rosca: crestas aireadas que corren en hélice y se ponen blancas
  float aer = smoothstep(0.52, 0.7, H);
  col = mix(col, FOAM * (0.7 + 0.3 * diff), aer * 0.85);
  col += SKY * fres * 0.35;
  col += vec3(spec * 0.9);
  // destellos chicos que viajan con el agua
  vec2 sq = vec2(a * 1.6 - t * 22.0, ang * 4.0);
  vec2 sc = floor(sq);
  float sh = hash(sc + uSeed);
  float sd = length(fract(sq) - 0.5 - 0.3 * (hash2(sc) - 0.5));
  float spark = step(0.9, sh) * (1.0 - smoothstep(0.0, 0.16, sd)) * pow(max(0.0, sin(t * 9.0 + sh * 40.0)), 6.0) * diff;
  col += vec3(spark);
  // la cabeza: espuma batida en el frente (más al pegar)
  float churnN = fbm(vec2(a * 0.9 - t * 15.0, upSide * 2.2 + uSeed));
  float churn = smoothstep(head - 2.4, head, a) * smoothstep(0.3, 0.62, churnN) * (0.8 + 0.6 * uBoost);
  // y en la boca, agua que sale batida
  churn = max(churn, (1.0 - smoothstep(0.0, 1.6, a - tail)) * 0.6 * smoothstep(0.35, 0.7, churnN));
  col = mix(col, FOAM * (0.8 + 0.2 * diff) + vec3(spec * 0.5), clamp(churn, 0.0, 1.0) * 0.85);

  // bruma de agua pulverizada: jirones que se despegan, más espesos hacia la punta y del lado de arriba
  float wisps = smoothstep(0.32, 0.78, fbm(vec2(a * 0.42 - t * 6.0, upSide * 1.2 - t * 2.6 + uSeed * 1.7) + warp * 1.7));
  float reach = mix(0.55, 1.35, along) * (upSide > 0.0 ? 1.0 : 0.75);
  float mist = exp(-max(d - 0.8, 0.0) / reach * 1.7) * mix(0.35, 1.0, wisps);
  mist *= 1.0 - smoothstep(0.4, 2.6, overHead + (turb - 0.5) * 0.7);
  mist *= 1.0 - smoothstep(1.0 + uExt * 0.45, 1.0 + uExt * 0.9, rr);
  mist *= (0.45 + 0.55 * along + 0.4 * uBoost) * (1.0 - 0.5 * fade) * uAlpha;
  mist = clamp(mist * 0.62, 0.0, 0.7);

  float bodyA = body * (0.93 + 0.07 * aer) * uAlpha * (1.0 - 0.6 * fade);
  vec3 rgb = min(col, vec3(1.0)) * bodyA + MIST * mist * (1.0 - bodyA);
  float alpha = bodyA + mist * (1.0 - bodyA);
  finalColor = vec4(rgb, alpha) * uColor;
}
`,
  S = class extends f {
    boost = 0;
    constructor(e = Math.random() * 50) {
      super(x, `hydro-pump`, `hydroPumpUniforms`, {
        uTime: d(0),
        uHead: d(1),
        uTail: d(0),
        uR: d(1),
        uExt: d(p),
        uUp: d(1),
        uFade: d(0),
        uSeed: d(e),
        uAlpha: d(1),
        uBoost: d(0)
      })
    }
    draw(e, t, n, r, i, a = 1) {
      let o = n > t && i < 1 && a > 0 && e.radio > 0,
        s = this.armarTira(e, t, n, o, e.radio, e.radio * (1 + p));
      if (!s) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uUp = s.up, c.uFade = i, c.uAlpha = a, c.uBoost = this.boost
    }
  },
  C = {
    hondo: 2060226,
    agua: 4169704,
    lamina: 8374527,
    espuma: 15399167,
    bruma: 14085375
  },
  w = [16777215, 14086911, 12577023],
  T = {
    radioVisual: 13,
    alturaFin: 14,
    apagado: .12,
    cola: .2,
    boca: 10476799,
    destello: 14677247,
    chispas: [16777215, 12577023]
  },
  E = {
    corona: 24,
    flare: .5,
    charco: 40,
    boost: .18,
    remolino: 26,
    gotasCarga: 70,
    gotas: 60,
    rocio: 90,
    lente: 3
  },
  D = class extends m {
    torrente;
    coronaAtras = new y(-1);
    coronaFrente = new y(1);
    charco = new u;
    golpe = null;
    golpeT = -1;
    acc = {
      carga: 0,
      gotas: 0,
      rocio: 0
    };
    constructor(e, t) {
      let n = new S;
      super(e, t, n, T), this.torrente = n, (t.caster.container.parent ?? e.fx.world).addChild(this.coronaAtras.mesh, this.coronaFrente.mesh), e.fx.floor.addChild(this.charco.mesh)
    }
    update(e) {
      let t = super.update(e);
      this.torrente.boost = this.golpeT >= 0 ? Math.max(0, 1 - (this.t - this.golpeT) / E.boost) : 0;
      let n = this.dibujarLoDelPiso();
      return t && !n
    }
    destroy() {
      super.destroy(), this.coronaAtras.destroy(), this.coronaFrente.destroy(), this.charco.mesh.removeFromParent(), this.charco.destroy()
    }
    alCargar(e, t, n) {
      let r = t.scale,
        i = a();
      for (this.acc.carga += e * E.gotasCarga * (.4 + .6 * n); this.acc.carga >= 1;) {
        --this.acc.carga;
        let e = l(0, Math.PI * 2),
          a = E.remolino * l(.7, 1.1) * r * (1 - .35 * n),
          o = .22,
          s = a / o;
        this.ctx.fx.particles.spawn({
          texture: i.drop,
          x: t.x + Math.cos(e) * a,
          y: t.y + Math.sin(e) * a * .65,
          vx: -Math.cos(e) * s + -Math.sin(e) * s * .9,
          vy: (-Math.sin(e) * s + Math.cos(e) * s * .9) * .65,
          life: o,
          scaleFrom: l(.1, .17) * r,
          scaleTo: .05 * r,
          alphaFrom: .95,
          alphaTo: .6,
          tint: c([16777215, 14086911, 10474751]),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: r
        })
      }
      n > .4 && l(0, 1) < .25 && this.ctx.fx.particles.spawn(b(t.x, t.y, l(-30, 30) * r, l(-20, 10) * r, r, .8, C.espuma)), n > .6 && this.ctx.fx.shake(.4 * n, .04)
    }
    aLoLargo(e, t, n) {
      let r = this.ctx.fx,
        i = a(),
        o = Math.hypot(n.x - t.x, n.y - t.y) || 1,
        s = (n.x - t.x) / o,
        u = (n.y - t.y) / o;
      for (this.acc.gotas += e * E.gotas; this.acc.gotas >= 1;) {
        --this.acc.gotas;
        let e = this.puntoDelHaz(t, n, .9),
          i = l(0, 1) < .5 ? -1 : 1,
          a = l(80, 200) * e.s;
        r.particles.spawn(b(e.x, e.y, s * a * 1.4 + e.nx * i * l(30, 90) * e.s, u * a * 1.4 + e.ny * i * l(30, 90) * e.s - 40 * e.s, e.s, 1.1, C.espuma))
      }
      let d = this.regla.blanco !== null;
      this.acc.rocio += e * E.rocio * (d ? 1.3 : .7);
      let f = n.scale;
      for (; this.acc.rocio >= 1;) {
        --this.acc.rocio;
        let e = d ? -1 : 1,
          t = Math.atan2(u * e, s * e) + l(-1.3, 1.3),
          a = l(110, 260) * f,
          o = l(0, 1) < .35;
        r.particles.spawn({
          texture: o ? i.streak : i.drop,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a - 60 * f,
          gravity: 560 * f,
          drag: 1.1,
          life: l(.28, .5),
          scaleFrom: (o ? .24 : l(.1, .2)) * f,
          scaleTo: .04 * f,
          alphaFrom: .95,
          alphaTo: 0,
          tint: o ? c(w) : 16777215,
          faceVelocity: o,
          stretch: o ? 1.5 : 1,
          depthScale: f
        })
      }
      l(0, 1) < (d ? .6 : .35) && r.smoke.spawn({
        texture: i.puff,
        x: n.x + l(-8, 8) * f,
        y: n.y + l(-6, 6) * f,
        vx: l(-30, 30) * f,
        vy: -l(10, 30) * f,
        drag: 1.2,
        life: l(.5, .8),
        scaleFrom: .3 * f,
        scaleTo: .75 * f,
        alphaFrom: .38,
        alphaTo: 0,
        tint: C.bruma,
        rotation: l(0, 6.28),
        depthScale: f
      }), r.shake(.9, .05)
    }
    alGolpear(e, t) {
      this.golpeT = this.t, this.golpe = {
        en: {
          ...e.pos
        },
        t: this.t
      }, e.flashTint(12575999, .18);
      let r = this.ctx.fx,
        i = a(),
        o = e.depthScale,
        s = e.bodyScreenPoint,
        u = t ? 1.3 : 1;
      r.particles.burst(Math.round(26 * u), () => {
        let e = -Math.PI / 2 + l(-1.7, 1.7),
          t = l(140, 320) * o * u;
        return b(s.x + l(-8, 8) * o, s.y + l(-6, 6) * o, Math.cos(e) * t, Math.sin(e) * t, o, 1.2, C.espuma)
      }), r.particles.burst(12, () => {
        let e = l(0, Math.PI * 2),
          t = l(120, 220) * o;
        return {
          texture: i.streak,
          x: s.x,
          y: s.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7,
          drag: 4,
          life: l(.18, .3),
          scaleFrom: .32 * o,
          scaleTo: .06 * o,
          alphaFrom: .9,
          alphaTo: 0,
          tint: c(w),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: o
        }
      });
      for (let e = 0; e < 8; e++) {
        let t = e % 2 == 0 ? r.smoke : r.particles,
          n = l(0, Math.PI * 2);
        t.spawn({
          texture: i.puff,
          x: s.x + Math.cos(n) * 10 * o,
          y: s.y + Math.sin(n) * 6 * o,
          vx: Math.cos(n) * l(40, 90) * o,
          vy: Math.sin(n) * l(20, 50) * o - 20 * o,
          drag: 2,
          life: l(.55, .85),
          scaleFrom: .4 * o,
          scaleTo: 1.05 * o,
          alphaFrom: e % 2 == 0 ? .5 : .32,
          alphaTo: 0,
          tint: C.bruma,
          rotation: l(0, 6.28),
          depthScale: o
        })
      }
      let d = n(e.x, e.z, r.camX);
      for (let e = 0; e < E.lente; e++) r.lens.add({
        x: d.sx + l(-160, 160),
        y: Math.max(30, d.sy - l(40, 140)),
        r: l(12, 22),
        slide: l(0, 1) < .4 ? l(10, 30) : 0,
        life: l(1, 1.8)
      })
    }
    alDeshacerse(e) {
      let t = this.ctx.fx,
        n = e.scale;
      t.particles.burst(16, () => b(e.x, e.y, l(-120, 120) * n, l(-140, -20) * n, n, 1, C.espuma));
      let r = this.geo.frente;
      this.golpe = {
        en: {
          x: this.geo.boca.x + this.geo.dir.x * r,
          z: this.geo.boca.z + this.geo.dir.z * r
        },
        t: this.t
      }
    }
    dibujarLoDelPiso() {
      let e = this.golpe;
      if (!e) return this.coronaAtras.hide(), this.coronaFrente.hide(), !1;
      let t = this.t - e.t,
        r = this.ctx.fx.camX,
        i = g(t),
        a = n(e.en.x, e.en.z, r),
        o = n(e.en.x, e.en.z + E.corona, r),
        s = E.corona,
        c = {
          x: a.sx,
          y: a.sy,
          radius: s * i.radius * a.scale,
          squash: Math.max(.2, (a.sy - o.sy) / Math.max(1, s * a.scale)),
          height: s * 1.6 * (i.height / Math.max(.01, O())) * a.scale,
          flare: E.flare,
          breakup: i.breakup,
          time: this.t,
          alpha: i.alpha
        };
      this.coronaAtras.draw(c), this.coronaFrente.draw(c), this.coronaAtras.mesh.zIndex = -e.en.z - s * .6, this.coronaFrente.mesh.zIndex = -e.en.z + s * .6;
      let l = _(t);
      return this.charco.draw({
        center: e.en,
        radio: E.charco,
        camX: r,
        time: this.t,
        spread: l.spread,
        dry: l.dry,
        foam: l.foam,
        alpha: l.alpha
      }), t < v
    }
  };

function O() {
  return g(.16).height || 1
}
var k = {
  carga: t.largo,
  giroMax: 2.4,
  sostiene: .5,
  empuje: 46,
  aturde: .24,
  alcance: 270,
  radio: 13,
  velocidad: 1500
};

function A(e, t, n, i, a) {
  let o = new h(e, t, n, i, k);
  return a?.(o), r(e).add(o), !0
}
var j = {
  ...e,
  cast: (e, t, n, r) => A(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= i(e) * .85
  },
  cast: (e, t, n, r) => A(e, t, n, r, t => e.fx.add(new D(e, t))),
  indicator: s(13)
};
export {
  j as
  default
};
