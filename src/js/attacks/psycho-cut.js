import { prPsychoCut as e, Pi as t } from "/js/rules/regions.js";
import { Lt as n } from "/js/game/curves.js";
import { ja as r, uo as i } from "/js/rules/regions.js";
import { gt as a, o, t as s } from "/js/game/curves.js";
import { n as c, t as l, u } from "/js/game/textures.js";
import { t as d, zoneScale } from "/js/effects/range.js";
import { s as f, o as p } from "/js/game/indicator-shapes.js";
import { O as m } from "/js/rules/rules.js";
import { n as h, t as g } from "/js/game/visual-random.js";
import { i as _, n as v, r as y } from "/js/game/shader-mesh.js";
import { i as b } from "/js/effects/beam-shared.js";
import { t as x } from "/js/effects/target-center.js";
import { t as S } from "/js/rules/rule-visual.js";
import { i as C } from "/js/effects/shot-particles.js";
import { i as w, r as T } from "/js/effects/orb-shared.js";
import { t as E } from "/js/effects/projectile-with-drop.js";
var D = {
    carga: t.corto,
    giroMax: 4,
    radio: 13,
    velocidad: 700,
    alcance: 300,
    mano: 18,
    empuje: 26,
    aturdimiento: .22,
    bajasPropias: [],
    critico: n.alto,
    poses: {
      junta: [`Charge`, `Attack`, `Shoot`],
      suelta: [`Attack`, `Strike`, `Shoot`]
    }
  },
  O = `
const vec3 V_HONDO = vec3(0.12, 0.03, 0.24);
const vec3 V_VIOLETA = vec3(0.42, 0.16, 0.86);
const vec3 V_LILA = vec3(0.70, 0.52, 1.00);
const vec3 V_FILO = vec3(0.95, 0.91, 1.00);
vec3 violetaRamp(float h) {
  vec3 c = mix(V_HONDO, V_VIOLETA, smoothstep(0.0, 0.45, h));
  c = mix(c, V_LILA, smoothstep(0.5, 0.85, h));
  return mix(c, V_FILO, smoothstep(0.88, 1.0, h));
}
`,
  k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uGiro;
uniform float uPower;
uniform float uCola;
uniform float uAlpha;
uniform vec4 uColor;

${u}
${c}
${O}

void main() {
  // q: el disco de la cuchilla en su plano (radio 1 = la punta de afuera); el quad ya viene inclinado y escorzado
  vec2 q = vUV;
  float r = length(q);
  float t = uTime;
  // ángulo relativo a la panza de la medialuna, que gira con uGiro
  float a = atan(q.y, q.x) - uGiro;
  a = mod(a + 3.14159265, 6.2831853) - 3.14159265;
  float n = fbm(vec2(a * 1.4 + uSeed, r * 4.0 - t * 5.0));
  // la medialuna: banda curva más gruesa en el medio y que se afila hacia las dos puntas
  float medio = 1.0 - smoothstep(0.0, 1.9, abs(a));
  float grosor = 0.12 + 0.26 * medio;
  float centro = 0.64 + 0.08 * medio;
  float d = abs(r - centro + (n - 0.5) * 0.06);
  float hoja = (1.0 - smoothstep(grosor * 0.55, grosor, d)) * smoothstep(1.95, 1.4, abs(a));
  // la cola del giro: lo que la hoja acaba de barrer, detrás en el sentido del giro (a < 0), se apaga en ruido
  float atras = clamp(-a, 0.0, 3.14159265);
  float cola = (1.0 - smoothstep(0.0, 0.16, abs(r - 0.78) + (n - 0.5) * 0.12)) * exp(-atras * 1.3) * step(a, 0.0) * smoothstep(0.25, 0.65, n + 0.2);
  cola *= uCola;
  // el filo: el borde de afuera de la panza, fino y claro
  float filo = (1.0 - smoothstep(0.0, 0.05, abs(r - (centro + grosor * 0.62)))) * medio * hoja * 0.55;
  // la presión: un halo hondo que oscurece y ondula alrededor (la distorsión del aire)
  float onda = 0.5 + 0.5 * sin(r * 22.0 - t * 30.0 + n * 3.0);
  float presion = (1.0 - smoothstep(0.35, 1.0, r)) * 0.28 * (0.7 + 0.3 * onda) * (1.0 - hoja);
  float h = clamp(0.2 + 0.42 * hoja * (1.0 - d / max(grosor, 0.01)) + 0.22 * n + 0.45 * filo, 0.0, 1.0);
  vec3 col = violetaRamp(h);
  vec3 colCola = violetaRamp(0.3 + 0.35 * n);
  float aHoja = clamp(hoja * 0.95 + filo, 0.0, 1.0);
  float aCola = cola * 0.45;
  vec3 rgb = col * aHoja + colCola * aCola * (1.0 - aHoja) + V_HONDO * presion * (1.0 - aHoja) * (1.0 - aCola);
  float alpha = clamp(aHoja + aCola * (1.0 - aHoja) + presion * (1.0 - aHoja) * (1.0 - aCola), 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.92, 1.0, r);
  float k = uPower * uAlpha * edge;
  finalColor = vec4(rgb * k, alpha * k) * uColor;
}
`,
  A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uK;
uniform float uAlpha;
uniform vec4 uColor;

${u}
${c}
${O}

void main() {
  // x a lo largo del corte (−1..1), y de costado (−1..1)
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  // se abre de golpe y se cierra: el ancho sube rápido y baja lento
  float abre = smoothstep(0.0, 0.12, k) * (1.0 - smoothstep(0.3, 1.0, k));
  float largo = 1.0 - smoothstep(0.75, 1.0, abs(p.x));
  float n = fbm(vec2(p.x * 3.0 + uSeed, uTime * 4.0));
  float ancho = (0.06 + 0.1 * (1.0 - abs(p.x))) * abre;
  float lente = (1.0 - smoothstep(ancho * 0.3, ancho, abs(p.y) + (n - 0.5) * 0.04)) * largo;
  // el aire rajado a los dos lados: jirones violetas que se separan del corte
  float raja = (1.0 - smoothstep(0.0, 0.55 * abre + 0.05, abs(p.y))) * largo * smoothstep(0.45, 0.8, fbm(vec2(p.x * 6.0 + uSeed, p.y * 9.0 - sign(p.y) * k * 6.0)));
  float h = clamp(0.4 + 0.65 * lente + 0.2 * n, 0.0, 1.0);
  vec3 col = violetaRamp(h);
  float a = clamp(lente + raja * 0.55 * (1.0 - lente), 0.0, 1.0) * (1.0 - smoothstep(0.85, 1.0, k)) * uAlpha;
  vec3 rgb = mix(violetaRamp(0.35 + 0.3 * n), col, lente);
  finalColor = vec4(rgb * a, a) * uColor;
}
`,
  j = class extends v {
    constructor(e = Math.random() * 50) {
      super(_({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: k,
        name: `psycho-cut-blade`,
        grupo: `psicocorteCuchillaUniforms`,
        uniforms: {
          uTime: y(0),
          uSeed: y(e),
          uGiro: y(0),
          uPower: y(0),
          uCola: y(1),
          uAlpha: y(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radio > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio,
        r = e.dirX * n,
        i = e.dirY * n,
        a = -e.dirY * n * e.achata,
        o = e.dirX * n * e.achata,
        s = (t, n) => [e.x + r * t + a * n, e.y + i * t + o * n];
      this.geometry.positions = new Float32Array([...s(-1, -1), ...s(1, -1), ...s(1, 1), ...s(-1, 1)]), this.geometry.uvs = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), this.u.uTime = e.time, this.u.uGiro = e.giro, this.u.uPower = e.power, this.u.uCola = e.cola, this.u.uAlpha = e.alpha
    }
  },
  M = class extends v {
    constructor(e = Math.random() * 50) {
      super(_({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: A,
        name: `psycho-cut-slash`,
        grupo: `psicocorteCorteUniforms`,
        uniforms: {
          uTime: y(0),
          uSeed: y(e),
          uK: y(0),
          uAlpha: y(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.largo > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.largo,
        r = n * .5,
        i = e.dirX * n,
        a = e.dirY * n,
        o = -e.dirY * r,
        s = e.dirX * r,
        c = (t, n) => [e.x + i * t + o * n, e.y + a * t + s * n];
      this.geometry.positions = new Float32Array([...c(-1, -1), ...c(1, -1), ...c(1, 1), ...c(-1, 1)]), this.geometry.uvs = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), this.u.uTime = e.time, this.u.uK = e.k, this.u.uAlpha = e.alpha
    }
  },
  N = {
    radio: 2,
    vueltas: 3.6,
    tajo: .14,
    tajoRadio: 1.6,
    corte: .3,
    corteLargo: 2.6,
    junta: 90,
    estela: 70,
    esquirlas: 22,
    sacudida: 4.2
  },
  P = {
    hondo: 2755662,
    violeta: 8008936,
    lila: 11832575,
    filo: 15853823,
    motas: [8008936, 10116351, 11832575, 5907128]
  },
  F = {
    golpe: .4,
    disipa: .25,
    ahogo: .2
  },
  I = class extends S {
    cuchilla = this.pieza(new j);
    tajo = this.pieza(new j);
    corte = this.pieza(new M);
    altura;
    final = null;
    soltoAt = -1;
    tajoDir = {
      x: 1,
      y: 0,
      achata: 1
    };
    giro = Math.random() * 6.28;
    acc = {
      junta: 0,
      estela: 0
    };
    constructor(e, t) {
      super(e, t), this.altura = b(t.caster) * .85, (t.caster.container.parent ?? e.fx.world).addChild(this.tajo.mesh, this.cuchilla.mesh), e.fx.world.addChild(this.corte.mesh), this.caster.flashTint(P.lila, t.perfil.carga + .06)
    }
    alFase(e) {
      if (e.nombre === `vuelo`) {
        this.soltoAt = this.time, this.tajoDir = this.dirEnPantalla(this.regla.pos, this.regla.dir), this.ctx.fx.shake(1.2, .06);
        return
      }
      if (e.nombre !== `golpe` && e.nombre !== `disipa` && e.nombre !== `ahogo`) return;
      let t = e.nombre === `golpe` && e.a ? x(e.a) : null,
        n = t ? t.pantalla : this.pantalla(e.en ?? this.regla.pos),
        r = this.dirEnPantalla(this.regla.pos, this.regla.dir),
        i = Math.cos(1.25),
        a = Math.sin(1.25),
        o = {
          x: r.x * i - r.y * a,
          y: r.x * a + r.y * i
        },
        s = (t ? Math.max(14, b(e.a ?? this.caster) * .9) : 10) * n.scale * (N.corteLargo / 2);
      this.final = {
        tipo: e.nombre,
        t: this.time,
        p: n,
        dir: o,
        largo: s
      }, e.nombre === `golpe` ? this.alGolpe(n, e) : this.motas(n, e.nombre === `disipa` ? 14 : 8, 90, .35)
    }
    dibujar(e) {
      let t = this.regla,
        n = w(this.ctx.fx.camX, t.pos, t.perfil.radio) * N.radio;
      if (this.dibujarTajo(n), this.final) {
        let e = this.time - this.final.t;
        this.cuchilla.hide();
        let t = this.final;
        return t.tipo === `golpe` && this.corte.draw({
          x: t.p.x,
          y: t.p.y,
          largo: t.largo,
          dirX: t.dir.x,
          dirY: t.dir.y,
          k: e / N.corte,
          time: this.time,
          alpha: 1
        }), e >= F[t.tipo] && this.tajoTermino()
      }
      let r = this.pantalla(t.pos),
        i = this.dirEnPantalla(t.pos, t.dir);
      if (t.fase === `carga`) {
        let a = s(t.t / Math.max(.01, t.perfil.carga));
        return this.giro += e * 6, this.cuchilla.draw({
          x: r.x,
          y: r.y,
          radio: n * (.35 + .65 * o(a)),
          dirX: i.x,
          dirY: i.y,
          achata: i.achata,
          giro: this.giro,
          cola: .3,
          power: o(s(a * 2.5)),
          time: this.time,
          alpha: 1
        }), this.juntar(e, r, a), !1
      }
      return this.giro += e * N.vueltas * Math.PI * 2, this.cuchilla.draw({
        x: r.x,
        y: r.y,
        radio: n,
        dirX: i.x,
        dirY: i.y,
        achata: i.achata,
        giro: this.giro,
        cola: 1,
        power: 1,
        time: this.time,
        alpha: 1
      }), this.cuchilla.mesh.zIndex = 1e6, this.estela(e, r, i, n), !1
    }
    pantalla(e) {
      return T(this.ctx.fx.camX, e, this.altura)
    }
    dirEnPantalla(e, t) {
      let n = this.ctx.fx.camX,
        i = r(e.x, e.z, n),
        a = r(e.x + t.x * 10, e.z + t.z * 10, n),
        o = a.sx - i.sx,
        s = a.sy - i.sy,
        c = Math.hypot(o, s),
        l = 10 * i.scale;
      if (c < 1e-4) return {
        x: 1,
        y: 0,
        achata: .45
      };
      let u = Math.min(1, c / Math.max(1e-6, l));
      return {
        x: o / c,
        y: s / c,
        achata: .45 + .2 * u
      }
    }
    dibujarTajo(e) {
      if (this.soltoAt < 0) {
        this.tajo.hide();
        return
      }
      let t = (this.time - this.soltoAt) / N.tajo;
      if (t >= 1) {
        this.tajo.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.tajoDir,
        i = e * .9;
      this.tajo.draw({
        x: n.x + r.x * i,
        y: n.y + r.y * i * .6,
        radio: e * N.tajoRadio * (.8 + .3 * t),
        dirX: r.x,
        dirY: r.y,
        achata: r.achata,
        giro: -1.6 + 3 * o(t),
        cola: 1,
        power: 1 - t * t,
        time: this.time,
        alpha: 1
      }), this.tajo.mesh.zIndex = this.caster.container.zIndex + (r.y >= 0 ? .003 : -.003)
    }
    tajoTermino() {
      return this.soltoAt < 0 || this.time - this.soltoAt >= N.tajo
    }
    juntar(e, t, n) {
      this.acc.junta += e * N.junta * (.5 + n);
      let r = t.scale;
      for (; this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = g(0, Math.PI * 2),
          n = g(22, 40) * r * this.regla.zone,
          i = g(.14, .22);
        this.ctx.fx.particles.spawn({
          texture: l().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .7,
          vx: -Math.cos(e) * n / i,
          vy: -Math.sin(e) * n * .7 / i,
          life: i,
          scaleFrom: .1 * r,
          scaleTo: .04 * r,
          alphaFrom: .2,
          alphaTo: .95,
          tint: h(P.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        })
      }
    }
    estela(e, t, n, r) {
      this.acc.estela += e * N.estela;
      let i = t.scale;
      for (; this.acc.estela >= 1;) {
        --this.acc.estela;
        let e = g(0, Math.PI * 2);
        this.ctx.fx.particles.spawn({
          texture: l().streak,
          x: t.x - n.x * r * g(.2, 1) + Math.cos(e) * r * .5,
          y: t.y - n.y * r * g(.2, 1) + Math.sin(e) * r * .3,
          vx: -n.x * g(40, 110) * i,
          vy: -n.y * g(40, 110) * i,
          drag: 3,
          life: g(.14, .26),
          scaleFrom: .22 * i,
          scaleTo: .05 * i,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .7 ? P.violeta : P.lila,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        })
      }
    }
    alGolpe(e, t) {
      let n = N;
      t.a?.flashTint(P.lila, .12), this.ctx.fx.shake(n.sacudida, .16), C(this.ctx.fx, e.x, e.y, e.scale, {
        n: 14,
        tinte: P.hondo,
        alfa: .55,
        tam: .42,
        vel: 130,
        vida: .45
      }), C(this.ctx.fx, e.x, e.y, e.scale, {
        n: 8,
        tinte: P.violeta,
        alfa: .5,
        tam: .3,
        vel: 90,
        vida: .35
      }), this.motas(e, n.esquirlas, 260, .4)
    }
    motas(e, t, n, r) {
      let i = e.scale;
      for (let a = 0; a < t; a++) {
        let t = g(0, Math.PI * 2),
          a = g(.4, 1) * n * i;
        this.ctx.fx.particles.spawn({
          texture: l().spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .7,
          drag: 3,
          life: g(r * .6, r),
          scaleFrom: .13 * i,
          scaleTo: .03 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: h([...P.motas, P.filo]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: i
        })
      }
    }
  };

function L(e, t, n, r, i) {
  let o = new E(e, t, n, r, D);
  return i?.(o), a(e).add(o), !0
}
var R = {
  ...e,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, m(t, t.facing), d(t.move), p(D.radio * zoneScale(t.caster)))
    },
    wouldHit(e) {
      return f(e, `proyectil`, e.caster.pos, m(e, e.toCursor), d(e.move), () => D.radio * zoneScale(e.caster) + i.bodyRadius)
    }
  }
};
export {
  R as
  default
};