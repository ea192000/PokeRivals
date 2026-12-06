import {
  L as e,
  ja as t,
  uo as n
} from "/js/rules/regions.js";
import {
  o as r,
  t as i
} from "/js/game/curves.js";
import {
  s as a
} from "/js/engine/filter.js";
import {
  t as o,
  u as s
} from "/js/game/textures.js";
import {
  i as c,
  n as l,
  r as u
} from "/js/game/shader-mesh.js";
import {
  i as d
} from "/js/effects/beam-shared.js";
import {
  t as f
} from "/js/effects/superpower-shapes.js";
import {
  n as p,
  r as m
} from "/js/effects/superpower-art.js";
import {
  t as h
} from "/js/rules/rule-visual.js";
import {
  _ as g,
  a as _,
  b as v,
  f as y,
  g as b,
  h as x,
  r as S,
  t as C,
  v as w
} from "/js/effects/johto-fight.js";
import {
  n as T,
  t as E
} from "/js/effects/self-lunge.js";
var D = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uFuria;
uniform float uBase;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${s}
${p}

void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  // sube rápido hasta arriba, se sostiene y se va desde abajo
  float tope = 1.0 - pow(1.0 - clamp(k / 0.3, 0.0, 1.0), 3.0);
  float desde = smoothstep(0.55, 1.0, k);
  float y = p.y;
  // rayos verticales que corren hacia arriba (ruido estirado en y), con un poco de vaivén
  float vai = (noise(vec2(y * 2.5 - uTime * 3.0, uSeed)) - 0.5) * 0.18 * y;
  float x = p.x + vai;
  float rayos = noise(vec2(x * 7.0 + uSeed, y * 1.6 - uTime * 7.0)) * 0.6 + noise(vec2(x * 15.0 - uSeed, y * 3.0 - uTime * 11.0)) * 0.4;
  // ancho: lleno abajo, se afina arriba; el borde se come con los rayos
  float ancho = mix(1.0, 0.5, y) * (0.82 + 0.3 * rayos);
  float cuerpo = 1.0 - smoothstep(ancho * 0.55, ancho, abs(x));
  float arriba = 1.0 - smoothstep(tope - 0.18, tope, y + (rayos - 0.5) * 0.2);
  float abajo = smoothstep(desde - 0.05, desde + 0.12, y + (rayos - 0.5) * 0.15);
  float columna = cuerpo * arriba * mix(1.0, abajo, step(0.001, desde)) * step(0.0, y) * (0.55 + 0.45 * smoothstep(0.3, 0.7, rayos));
  // núcleo caliente abajo y al centro
  float nucleo = (1.0 - smoothstep(0.0, 0.35, abs(x))) * (1.0 - smoothstep(0.0, 0.45, y)) * (1.0 - desde) * columna;
  // la salpicadura acostada en el piso (elipse), que se abre al brotar
  float abre = 0.6 + 0.6 * clamp(k / 0.25, 0.0, 1.0);
  float pr = length(vec2(p.x / (1.25 * abre), p.y / max(uBase * abre, 1e-3)));
  float charco = (1.0 - smoothstep(0.55, 1.0, pr + (noise(vec2(atan(p.y, p.x) * 3.0 + uSeed, pr * 4.0)) - 0.5) * 0.35)) * (1.0 - smoothstep(0.35, 0.9, k));
  float h = clamp(0.2 + 0.5 * columna + 0.45 * nucleo + 0.25 * rayos - 0.2 * y, 0.0, 1.0);
  vec3 col = kiRamp(h);
  // cuanto más desesperado, más roja la columna (el rojo del golpe de Lucha), sobre todo arriba y en el borde
  col = mix(col, vec3(0.8, 0.1, 0.05), clamp(uFuria * (0.35 + 0.5 * y) * (1.0 - nucleo), 0.0, 0.8));
  col = mix(col, kiRamp(0.4 + 0.3 * rayos), charco * (1.0 - columna));
  float a = clamp(columna * 0.92 + nucleo * 0.5 + charco * 0.7, 0.0, 1.0);
  a *= (1.0 - smoothstep(1.25, 1.42, abs(p.x))) * (1.0 - smoothstep(0.96, 1.0, y)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  O = 1.45,
  k = class extends l {
    constructor(e = Math.random() * 50) {
      super(c({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: D,
        name: `reversal-pillar`,
        grupo: `reversalPillarUniforms`,
        uniforms: {
          uK: u(0),
          uFuria: u(0),
          uBase: u(.1),
          uTime: u(0),
          uSeed: u(e),
          uAlpha: u(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .003 && e.k < 1 && e.alto > 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.ancho * 1.25 * e.piso / e.alto,
        r = n * 1.3,
        i = e.x - e.ancho * O,
        a = e.x + e.ancho * O,
        o = e.y - e.alto,
        s = e.y + r * e.alto;
      this.geometry.positions = new Float32Array([i, o, a, o, a, s, i, s]), this.geometry.uvs = new Float32Array([-1.45, 1, O, 1, O, -r, -1.45, -r]);
      let c = this.u;
      c.uK = e.k, c.uFuria = e.furia, c.uBase = n, c.uTime = e.time, c.uAlpha = e.alpha
    }
  },
  A = {
    ancho: {
      min: 16,
      max: 34
    },
    alto: {
      min: 70,
      max: 210
    },
    dura: {
      min: .45,
      max: .85
    },
    aura: {
      min: .35,
      max: 1
    },
    entra: {
      min: 22,
      max: 120
    },
    sacudida: {
      min: 3,
      max: 13
    },
    anillo: 2.6,
    anilloVida: .42,
    palma: .5
  },
  j = 14231066,
  M = (e, t) => e.min + (e.max - e.min) * t,
  // Same table as Flail: from 20 with nearly full HP to 200 with almost none.
  potencia = c => {
    let k = c.maxHp > 0 ? c.hp / c.maxHp : 1;
    return k >= .6875 ? 20 : k >= .3542 ? 40 : k >= .2083 ? 80 : k >= .1042 ? 100 : k >= .0417 ? 150 : 200
  },
  N = class extends h {
    aura = new m;
    palma;
    columna = new k;
    furia;
    brote = null;
    finEn = null;
    entraAcc = 0;
    lastDs = 1;
    constructor(e, t) {
      super(e, t);
      let n = t.caster.container.parent ?? e.fx.world;
      this.furia = g(b(t.caster.hp, t.caster.maxHp)), this.pieza(this.aura), this.pieza(this.columna), this.palma = this.pieza(new a(o().glow)), this.palma.anchor.set(.5), this.palma.visible = !1, n.addChild(this.aura.mesh, this.columna.mesh, this.palma), this.caster.flashTint(this.furia > .5 ? 16747120 : 16763024, S.carga + S.zancada)
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.descargar(e.a, (e.dano ?? 0) > 0) : e.nombre === `fallo` ? this.soplo() : (e.nombre === `ahogo` || e.nombre === `cae`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      if (this.caster.isRetired || this.caster.reproject(), t.fase === `charge`) {
        this.furia = g(b(this.caster.hp, this.caster.maxHp));
        let n = i(t.tFase / Math.max(.001, t.perfil.tiempos.carga));
        this.dibujarAura(M(A.aura, this.furia) * r(n), 0), this.motasQueEntran(e), this.palma.visible = !1
      } else t.fase === `lunge` ? (this.dibujarAura(M(A.aura, this.furia), 1), this.dibujarPalma(t.k, 1)) : (this.aura.hide(), this.dibujarPalma(t.k, t.fase === `stuck` ? 1 - i(t.tFase / .1) : 0));
      let n = this.dibujarColumna();
      return this.finEn === null && t.fase === `done` && (this.finEn = this.time), this.finEn !== null && !n
    }
    dibujarPalma(e, n) {
      if (n <= .01) {
        this.palma.visible = !1;
        return
      }
      let r = this.regla,
        i = v(S, r.origen, r.dir, r.alcance, e),
        a = t(i.x, i.z, this.ctx.fx.camX),
        o = a.sy - d(this.caster) * A.palma * a.scale;
      this.palma.visible = !0, this.palma.position.set(a.sx, o), this.palma.scale.set(r.radio * a.scale * (1.6 + .8 * this.furia) / 128), this.palma.tint = this.furia > .6 ? j : f.body, this.palma.alpha = .75 * n, this.palma.zIndex = this.caster.container.zIndex + .002
    }
    dibujarAura(e, t) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale,
        i = this.regla.dir;
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: .2 + .6 * this.furia,
        sputter: 0,
        windX: -i.x * 8 * t,
        windY: 0,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    motasQueEntran(e) {
      let t = o(),
        n = this.ds,
        r = this.caster.spriteScreenCenter;
      for (this.entraAcc += e * M(A.entra, this.furia); this.entraAcc >= 1;) {
        --this.entraAcc;
        let e = Math.random() * Math.PI * 2,
          i = (34 + Math.random() * 26) * n,
          a = r.x + Math.cos(e) * i,
          o = r.y + Math.sin(e) * i * .75;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: a,
          y: o,
          vx: (r.x - a) * 4.2,
          vy: (r.y - o) * 4.2,
          drag: .5,
          life: .22,
          scaleFrom: .06 * n,
          scaleTo: .13 * n,
          alphaFrom: .1,
          alphaTo: 1,
          tint: Math.random() < this.furia * .7 ? j : f.hot,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        })
      }
    }
    descargar(e, r) {
      let i = g(b(this.caster.hp, this.caster.maxHp));
      this.brote = {
        at: this.time,
        a: e,
        furia: i,
        dura: M(A.dura, i)
      };
      let a = this.regla,
        s = x(v(S, a.origen, a.dir, a.alcance, a.k), a.dir, e.pos, n.bodyRadius * .5),
        c = t(s.x, s.z, this.ctx.fx.camX),
        l = c.scale,
        u = c.sy - d(this.caster) * A.palma * l,
        p = o(),
        m = Math.round(10 + 24 * i);
      for (let e = 0; e < m; e++) {
        let t = Math.random() * Math.PI * 2,
          n = (140 + Math.random() * 260) * l * (.6 + .6 * i);
        this.ctx.fx.particles.spawn({
          texture: p.streak,
          x: c.sx,
          y: u,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .8,
          drag: 5,
          life: .18,
          scaleFrom: .26 * l,
          scaleTo: .04 * l,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? j : e % 3 == 1 ? f.hot : f.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: l
        })
      }
      let h = t(e.pos.x, e.pos.z, this.ctx.fx.camX),
        _ = M(A.ancho, i) * h.scale;
      this.ctx.fx.particles.spawn({
        texture: p.glow,
        x: h.sx,
        y: h.sy,
        life: .35,
        scaleFrom: _ * 3 * .45 / 128,
        scaleTo: _ * 2 * .45 / 128,
        alphaFrom: .6,
        alphaTo: 0,
        tint: i > .6 ? j : f.body,
        blend: `normal`,
        stretch: 1 / .45,
        depthScale: h.scale
      }), this.anillos(h.sx, h.sy, h.scale, _, i), r && e.flashTint(i > .5 ? 16747120 : 16765088, .14 + .1 * i), this.ctx.fx.shake(M(A.sacudida, i), .1 + .1 * i), i >= .8 && this.ctx.fx.flash(f.core, .1, .06)
    }
    anillos(e, t, n, r, i) {
      let a = 1 + Math.round(i * (C - 1)),
        s = o().ring,
        c = .4;
      for (let o = 0; o < a; o++) {
        let l = r * A.anillo * (o + 1) / a;
        this.ctx.fx.particles.spawn({
          texture: s,
          x: e,
          y: t,
          life: A.anilloVida,
          scaleFrom: r * .6 * c / 64,
          scaleTo: l * c / 64,
          alphaFrom: .95,
          alphaTo: 0,
          tint: o === a - 1 && i > .6 ? j : f.hot,
          blend: `add`,
          stretch: 1 / c,
          depthScale: n
        })
      }
    }
    soplo() {
      let e = this.regla,
        n = v(S, e.origen, e.dir, e.alcance, 1),
        r = t(n.x, n.z, this.ctx.fx.camX),
        i = r.sy - d(this.caster) * A.palma * r.scale;
      this.ctx.fx.particles.spawn({
        texture: o().glow,
        x: r.sx,
        y: i,
        life: .14,
        scaleFrom: .5 * r.scale,
        scaleTo: .15 * r.scale,
        alphaFrom: .5,
        alphaTo: 0,
        tint: f.hot,
        blend: `normal`,
        depthScale: r.scale
      })
    }
    dibujarColumna() {
      let e = this.brote;
      if (!e) return !1;
      let n = (this.time - e.at) / e.dura;
      if (n >= 1) return this.columna.hide(), !1;
      let r = t(e.a.pos.x, e.a.pos.z, this.ctx.fx.camX),
        i = r.scale;
      return this.columna.draw({
        x: r.sx,
        y: r.sy,
        ancho: M(A.ancho, e.furia) * i,
        alto: M(A.alto, e.furia) * i,
        piso: .45,
        k: n,
        furia: e.furia,
        time: this.time,
        alpha: 1
      }), this.columna.mesh.zIndex = e.a.container.zIndex - .001, !0
    }
  },
  P = E(S, _, y, (e, {
    self: t
  }) => w(t)),
  F = {
    ...e,
    cast: (e, t, n, r) => P.lanzar(e, t, n, r),
    bot: P.bot,
    cast: (e, t, n, r) => (n.poder = potencia(t), P.lanzar(e, t, n, r, t => e.fx.add(new N(e, t)))),
    indicator: T(S, _)
  };
export {
  F as
  default
};
