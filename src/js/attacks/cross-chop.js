import {
  R as e,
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
  b as g,
  h as _,
  l as v,
  o as y,
  p as b
} from "/js/effects/johto-fight.js";
import {
  n as x,
  t as S
} from "/js/effects/self-lunge.js";
var C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uArde;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${s}
${p}

// un tajo por la diagonal (dirección d, de arriba hacia abajo): devuelve (cuerpo, filo, cabeza)
vec3 tajo(vec2 p, vec2 d, float k, float semilla) {
  vec2 nrm = vec2(-d.y, d.x);
  float s = dot(p, d);
  float c = dot(p, nrm);
  float largo = 1.15;
  float cabeza = mix(-largo, largo, k);
  // detrás de la cabeza: el corte que dejó, más fino y apagado cuanto más atrás
  float atras = cabeza - s;
  float tras = smoothstep(-0.02, 0.05, atras) * (1.0 - smoothstep(largo * 2.0 - 0.1, largo * 2.0, atras));
  float cola = exp(-max(atras, 0.0) * 1.6);
  float n = noise(vec2(s * 6.0 - uTime * 10.0 + semilla, c * 9.0)) * 0.6 + noise(vec2(s * 14.0 + semilla, c * 20.0 - uTime * 6.0)) * 0.4;
  float ancho = mix(0.035, 0.15, cola) * (0.8 + 0.45 * n) * (1.0 + uArde * 0.5);
  float corte = (1.0 - smoothstep(0.0, ancho, abs(c + (n - 0.5) * 0.04))) * tras;
  // el filo que corta: del lado de adelante del movimiento de la mano (hacia d), al rojo
  float filo = (1.0 - smoothstep(0.0, ancho * 0.45, abs(c - ancho * 0.25))) * tras * cola;
  // la mano: una masa ancha de ki en la cabeza, alargada de costado al corte (el canto)
  vec2 h = vec2(s - cabeza, c);
  float mano = (1.0 - smoothstep(0.0, 1.0, length(h / vec2(0.2, 0.32)) + (n - 0.5) * 0.4)) * step(0.001, k);
  mano *= 1.0 - uArde;
  return vec3(max(corte * (0.35 + 0.65 * cola), 0.0), filo, mano);
}

void main() {
  vec2 p = vUV;
  // las dos diagonales: de arriba atrás hacia abajo adelante, y de arriba adelante hacia abajo atrás
  vec3 a = tajo(p, normalize(vec2(0.78, -1.0)), uK, uSeed);
  vec3 b = tajo(p, normalize(vec2(-0.78, -1.0)), uK, uSeed + 7.3);
  float cuerpo = max(a.x, b.x);
  float filo = max(a.y, b.y);
  float mano = max(a.z, b.z);
  float n = noise(p * 5.0 + vec2(uTime * 3.0, -uTime * 4.0) + uSeed);
  // el cruce: cuando las dos cabezas pasan por el centro, el centro estalla
  float cruce = (1.0 - smoothstep(0.0, 0.42 + 0.3 * uArde, length(p) + (n - 0.5) * 0.25)) * smoothstep(0.42, 0.55, uK) * (1.0 - uArde * 0.7);
  // arder: la X se queda al rojo y se come en jirones
  float come = smoothstep(uArde * 1.1 - 0.15, uArde * 1.1 + 0.05, n * 0.7 + 0.3 * noise(p * 11.0 + uSeed));
  float vivo = mix(1.0, come, step(0.001, uArde));
  float h = clamp(0.25 + 0.4 * cuerpo + 0.5 * mano + 0.35 * cruce - uArde * 0.25, 0.0, 1.0);
  vec3 col = kiRamp(h);
  col = mix(col, vec3(0.86, 0.1, 0.05), clamp(filo * 0.85 + uArde * cuerpo * 0.6, 0.0, 0.9));
  // apenas un hilo claro en el núcleo de la mano y del cruce (el blanco solo en filos)
  col = mix(col, vec3(1.0, 0.92, 0.8), clamp(mano * 0.35 + cruce * 0.45 * (1.0 - uArde), 0.0, 0.6));
  float alpha = clamp(max(cuerpo, filo) * 0.95 + mano * 0.8 + cruce * 0.7, 0.0, 1.0) * vivo;
  float r = max(abs(p.x), abs(p.y));
  alpha *= (1.0 - smoothstep(1.2, 1.38, r)) * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  w = 1.42,
  T = class extends l {
    constructor(e = Math.random() * 50) {
      super(c({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: C,
        name: `cross-chop`,
        grupo: `crossChopUniforms`,
        uniforms: {
          uK: u(0),
          uArde: u(0),
          uTime: u(0),
          uSeed: u(e),
          uAlpha: u(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .003 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = w,
        r = e.ux * e.acorte * e.radius,
        i = e.uy * e.acorte * e.radius,
        a = (t, n) => [e.x + r * t, e.y + i * t - e.radius * n];
      this.geometry.positions = new Float32Array([...a(-1.42, n), ...a(n, n), ...a(n, -1.42), ...a(-1.42, -1.42)]), this.geometry.uvs = new Float32Array([-1.42, n, n, n, n, -1.42, -1.42, -1.42]);
      let o = this.u;
      o.uK = e.k, o.uArde = e.arde, o.uTime = e.time, o.uAlpha = e.alpha
    }
  },
  E = {
    altura: .55,
    escala: 1.6,
    cierra: .06,
    arde: .38,
    acorteMin: .5,
    manos: .7,
    sube: .95,
    aura: .75,
    chispas: 40
  },
  D = 14231066,
  O = class extends h {
    x = new T;
    aura = new m;
    manos;
    fin = null;
    finEn = null;
    lastDs = 1;
    altoCuerpo = 0;
    constructor(e, t) {
      super(e, t);
      let n = t.caster.container.parent ?? e.fx.world;
      this.pieza(this.x), this.pieza(this.aura);
      let r = o();
      this.manos = [this.pieza(new a(r.glow)), this.pieza(new a(r.glow))];
      for (let e of this.manos) e.anchor.set(.5), e.tint = f.hot, e.blendMode = `add`, e.visible = !1;
      n.addChild(this.aura.mesh, ...this.manos, this.x.mesh), this.caster.flashTint(16763024, v.carga + v.zancada)
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.cerrar(!0, e.a, (e.dano ?? 0) > 0) : e.nombre === `fallo` ? this.cerrar(!1, null, !1) : (e.nombre === `ahogo` || e.nombre === `cae`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      if (this.caster.isRetired || this.caster.reproject(), t.fase === `charge`) {
        let e = i(t.tFase / Math.max(.001, t.perfil.tiempos.carga));
        this.dibujarManos(e), this.dibujarAura(E.aura * e), this.x.hide()
      } else
        for (let e of this.manos) e.visible = !1;
      t.fase === `lunge` && !this.fin && (this.dibujarAura(E.aura), this.dibujarX(this.puntaEn(t.k), Math.min(.5, t.k * .62), 0, 1));
      let n = this.dibujarFin();
      return this.finEn === null && t.fase === `done` && (this.finEn = this.time), this.finEn !== null && !n
    }
    puntaEn(e) {
      let t = this.regla;
      return g(v, t.origen, t.dir, t.alcance, e)
    }
    cruceEn(e) {
      let n = this.regla,
        r = this.ctx.fx.camX,
        i = t(e.x, e.z, r),
        a = t(e.x + n.dir.x * 10, e.z + n.dir.z * 10, r),
        o = Math.abs(t(e.x + 10, e.z, r).sx - i.sx),
        s = a.sx - i.sx,
        c = a.sy - i.sy,
        l = Math.hypot(s, c) || 1,
        u = Math.max(E.acorteMin, Math.min(1, l / Math.max(1e-6, o))),
        f = Math.abs(s / l) < .35 ? n.dir.x >= 0 ? 1 : -1 : s / l,
        p = Math.abs(s / l) < .35 ? 0 : c / l;
      return this.caster.isRetired || (this.altoCuerpo = d(this.caster)), {
        x: i.sx,
        y: i.sy - this.altoCuerpo * E.altura * i.scale,
        s: i.scale,
        ux: f,
        uy: p,
        acorte: u
      }
    }
    dibujarX(e, t, n, r) {
      let i = this.cruceEn(e);
      this.x.draw({
        x: i.x,
        y: i.y,
        radius: this.regla.radio * i.s * E.escala,
        ux: i.ux,
        uy: i.uy,
        acorte: i.acorte,
        k: t,
        arde: n,
        time: this.time,
        alpha: r
      }), this.x.mesh.zIndex = this.caster.container.zIndex + .002
    }
    dibujarManos(e) {
      let t = this.cruceEn(this.puntaEn(0)),
        n = this.caster.spriteScreenCenter,
        i = d(this.caster) * E.sube * this.ds,
        a = e > .5 ? Math.sin(this.time * 80) * .8 * this.ds : 0,
        o = this.regla.radio * t.s * E.manos * (.4 + .6 * r(e));
      this.manos.forEach((r, s) => {
        let c = (s === 0 ? -1 : 1) * this.regla.radio * .45 * t.s * t.acorte;
        r.visible = !0, r.position.set(n.x + t.ux * c + a, n.y - i * (.5 + .3 * e) + t.uy * c), r.scale.set(o * 2 / 128), r.alpha = .95 * e, r.zIndex = this.caster.container.zIndex + .001
      })
    }
    dibujarAura(e) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let t = this.caster.spriteScreenCenter,
        n = this.caster.renderScale;
      this.aura.draw({
        cx: t.x,
        cy: t.y,
        scaleX: n.x,
        scaleY: n.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: .35,
        sputter: 0,
        windX: 0,
        windY: 0,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + 8e-4
    }
    cerrar(e, t, r) {
      if (this.fin) return;
      let i = this.puntaEn(this.regla.k),
        a = t ? _(i, this.regla.dir, t.pos, n.bodyRadius * .5) : i;
      if (this.fin = {
          at: this.time,
          en: a,
          golpe: e
        }, !e) return;
      let s = this.cruceEn(a),
        c = o(),
        l = s.s,
        u = s.ux >= 0 ? 1 : -1;
      for (let e = 0; e < E.chispas; e++) {
        let t = (e % 2 == 0 ? Math.atan2(1, .78 * u) : Math.atan2(1, -.78 * u)) + (Math.random() < .5 ? 0 : Math.PI) + (Math.random() - .5) * .5,
          n = (260 + Math.random() * 380) * l;
        this.ctx.fx.particles.spawn({
          texture: c.streak,
          x: s.x,
          y: s.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          drag: 5,
          life: .18 + Math.random() * .1,
          scaleFrom: .42 * l,
          scaleTo: .05 * l,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? D : e % 3 == 1 ? f.hot : f.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: l
        })
      }
      this.ctx.fx.particles.spawn({
        texture: c.glow,
        x: s.x,
        y: s.y,
        life: .24,
        scaleFrom: 1 * l,
        scaleTo: .3 * l,
        alphaFrom: .8,
        alphaTo: 0,
        tint: D,
        blend: `normal`,
        depthScale: l
      }), r && t?.flashTint(16751232, .18), this.ctx.fx.shake(10, .18), this.ctx.fx.flash(f.core, .08, .05)
    }
    dibujarFin() {
      let e = this.fin;
      if (!e) return !1;
      let t = E,
        n = this.time - e.at,
        a = e.golpe ? t.arde : t.arde * .6;
      if (n >= t.cierra + a) return this.x.hide(), this.aura.hide(), !1;
      let o = .5 + .5 * r(i(n / t.cierra)),
        s = i((n - t.cierra) / a);
      return this.dibujarX(e.en, Math.min(1, o), s, 1 - s * s), this.dibujarAura(t.aura * (1 - s)), !0
    }
  },
  k = S(v, y, b),
  A = {
    ...e,
    cast: (e, t, n, r) => k.lanzar(e, t, n, r),
    bot: k.bot,
    cast: (e, t, n, r) => k.lanzar(e, t, n, r, t => e.fx.add(new O(e, t))),
    indicator: x(v, y)
  };
export {
  A as
  default
};
