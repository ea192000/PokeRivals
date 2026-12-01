import { i as e } from "./idioma-DokvrDOo.js";
import { prYawn as t } from "./regiones-Cx0SmwiM.js";
import { ja as n, Ui as r, uo as i, Vi as a } from "./regiones-Cx0SmwiM.js";
import { gt as o, l as s, o as c } from "./curvas-BnplgdOw.js";
import { m as l, o as u, t as d, u as f } from "./textures-B2S6_JIH.js";
import { Q as p, Ct as m, D as h } from "./curvas-BnplgdOw.js";
import { r as g, t as _ } from "./range-DC-rMSFh.js";
import { s as v } from "./indicatorShapes-JI5Tpk-x.js";
import { O as y, k as b } from "./reglas-BWspsJum.js";
import { n as x, t as S } from "./azarDeVista-fzsAg90c.js";
import { n as C, r as w } from "./shaderMesh-IfYWiGQI.js";
import { t as T } from "./vistaDeRegla-DL6Iibsz.js";
import { n as E, r as D, t as O } from "./bostezo-Bwt6YzdI.js";
import { t as k } from "./relojDePiso-XEAYwIzj.js";
var A = {
    altura: 18,
    largo: 1.35,
    mece: 5,
    meceHz: 1.3,
    cola: .6,
    reloj: 1.5
  },
  j = [16774882, 16771524, 15918335],
  M = 12169420,
  N = 8,
  P = {
    es: `¡Se despabiló!`,
    en: `Snapped awake!`
  },
  F = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uForma;
uniform float uAlpha;
uniform vec4 uColor;
${f}
${u}

const vec3 CREMA = vec3(1.0, 0.965, 0.89);
const vec3 TIBIO = vec3(1.0, 0.86, 0.6);
const vec3 SOMBRA = vec3(0.71, 0.68, 0.8);

void main() {
  // x: a lo largo del viaje (la cabeza adelante), y: a lo ancho; el vapor se estira y se enrolla lento hacia atrás
  vec2 p = vUV;
  vec2 q = vec2(p.x * 1.1 + uTime * 0.6, p.y);
  vec2 w = vec2(fbm(q * 1.7 + uSeed), fbm(q * 1.7 - uSeed + 4.0));
  float n = fbm(q * 2.3 + w * 1.6 + vec2(-uTime * 0.9, 0.0));
  // cuerpo: más ancho en la cabeza, se afina hacia la cola (una bocanada, no un anillo ni una onda)
  float ancho = mix(0.42, 0.95, smoothstep(-1.0, 0.45, p.x));
  float forma = length(vec2(p.x * 0.9, p.y / ancho));
  float d = forma + (n - 0.5) * 0.55;
  float a = (1.0 - smoothstep(0.55, 0.95, d)) * smoothstep(-1.05, -0.6, p.x) * uForma;
  // volumen: sombra lila abajo, crema arriba, corazón tibio que late lento
  float arriba = smoothstep(0.6, -0.5, p.y + (n - 0.5) * 0.4);
  vec3 col = mix(SOMBRA, CREMA, arriba);
  float corazon = exp(-dot(p - vec2(0.15, 0.0), p - vec2(0.15, 0.0)) * 3.2) * (0.7 + 0.3 * sin(uTime * 3.0));
  col = mix(col, TIBIO, corazon * 0.55);
  float alpha = clamp(a * (0.55 + 0.4 * n), 0.0, 1.0) * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  I = class extends C {
    constructor() {
      super(new l({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: F,
        name: `bostezo-bocanada`,
        uniforms: {
          uTime: w(0),
          uSeed: w(Math.random() * 30),
          uForma: w(1),
          uAlpha: w(1)
        }
      })
    }
    draw(e, t, n, r, i, a, o, s) {
      let c = s > .002 && a > .01;
      this.mesh.visible = c, c && (this.mesh.position.set(e, t), this.mesh.rotation = i, this.mesh.scale.set(n, r), Object.assign(this.u, {
        uTime: o,
        uForma: a,
        uAlpha: s
      }))
    }
  },
  L = class extends T {
    bocanada = new I;
    reloj = new k({
      velo: [.5, .42, .7],
      luz: [.88, .8, 1],
      filo: [1, .98, .95]
    });
    finEn = -1;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.pieza(this.bocanada), this.pieza(this.reloj), e.fx.world.addChild(this.bocanada.mesh), e.fx.floor.addChild(this.reloj.mesh)
    }
    alFase(e) {
      let t = this.regla;
      if (e.nombre === `somnoliento` || e.nombre === `sin-efecto` || e.nombre === `disipa`) {
        let n = this.enPantalla(t.pos);
        this.deshacer(n.x, n.y, n.s, e.nombre === `disipa` ? .6 : 1)
      }
      e.nombre === `despabila` && e.a && this.despabila(e.a), e.nombre === `duerme` && e.a && this.duerme(e.a), t.fase === `fin` && this.finEn < 0 && (this.finEn = this.time)
    }
    dibujar(e) {
      if (this.time > N) return !0;
      let t = this.regla;
      return t.fase === `carga` && this.cargar(e), t.fase === `vuela` ? this.volar(e) : this.bocanada.hide(), t.fase === `somnolencia` && t.blanco ? this.velar(t.blanco, e) : this.reloj.hide(), this.finEn >= 0 && (this.reloj.hide(), this.time - this.finEn >= A.cola)
    }
    enPantalla(e) {
      let t = n(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - A.altura * t.scale,
        s: t.scale
      }
    }
    cargar(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale,
        r = s(this.regla.t, 0, O.carga);
      this.acc += e * 26;
      let i = d();
      for (; this.acc >= 1;) --this.acc, this.ctx.fx.smoke.spawn({
        texture: i.puff,
        x: t.x + S(-6, 6) * n,
        y: t.y - 4 * n + S(-4, 4) * n,
        vx: S(-8, 8) * n,
        vy: -S(4, 14) * n,
        drag: 1.5,
        life: S(.35, .55),
        scaleFrom: .1 * n * (.6 + r),
        scaleTo: .26 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: x(j),
        rotation: S(0, 6.28),
        rotationSpeed: S(-.6, .6),
        depthScale: n
      })
    }
    volar(e) {
      let t = this.regla,
        r = this.ctx.fx.camX,
        i = this.enPantalla(t.pos),
        a = n(t.pos.x + t.dir.x * 40, t.pos.z + t.dir.z * 40, r),
        o = n(t.pos.x, t.pos.z, r),
        l = Math.atan2(a.sy - o.sy, a.sx - o.sx),
        u = Math.max(.55, Math.min(1, Math.hypot(a.sx - o.sx, a.sy - o.sy) / (40 * o.scale))),
        f = Math.sin(this.time * A.meceHz * Math.PI * 2) * A.mece * i.s,
        p = t.radio * i.s,
        m = c(s(t.tVuelo, 0, .2));
      this.bocanada.draw(i.x - Math.sin(l) * f, i.y + Math.cos(l) * f, p * A.largo * u, p, l, m, this.time, .95), this.bocanada.mesh.zIndex = o.sy, this.acc += e * 10;
      let h = d();
      for (; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: h.disc,
        x: i.x + S(-.6, .6) * p,
        y: i.y + S(-.5, .5) * p,
        vx: S(-6, 6) * i.s,
        vy: -S(10, 22) * i.s,
        drag: 1,
        life: S(.5, .8),
        scaleFrom: .05 * i.s,
        scaleTo: .08 * i.s,
        alphaFrom: .55,
        alphaTo: 0,
        tint: x(j),
        depthScale: i.s
      })
    }
    velar(e, t) {
      let n = this.regla,
        r = i.bodyRadius * A.reloj * e.sizeFactor;
      this.reloj.draw(e.pos, r, this.ctx.fx.camX, this.time, n.sueno, n.sueno > .9 ? (n.sueno - .9) * 6 : 0, .9), this.reloj.mesh.zIndex = 0;
      let a = e.spriteScreenCenter,
        o = e.feetScreenPoint,
        s = e.depthScale,
        c = Math.max(8 * s, o.y - a.y);
      this.acc += t * (10 + 14 * n.sueno);
      let l = d();
      for (; this.acc >= 1;) {
        --this.acc;
        let e = S(0, Math.PI * 2),
          t = c * S(.7, 1.1);
        this.ctx.fx.smoke.spawn({
          texture: l.puff,
          x: a.x + Math.cos(e) * t,
          y: a.y - c * .5 + Math.sin(e) * t * .4,
          vx: -Math.sin(e) * 22 * s,
          vy: Math.cos(e) * 6 * s - 4 * s,
          drag: 1.2,
          life: S(.45, .7),
          scaleFrom: .12 * s,
          scaleTo: .26 * s,
          alphaFrom: .35 + .25 * n.sueno,
          alphaTo: 0,
          tint: Math.random() < .3 ? M : x(j),
          rotation: S(0, 6.28),
          depthScale: s
        })
      }
    }
    deshacer(e, t, n, r) {
      let i = d(),
        a = Math.round(10 * r);
      for (let r = 0; r < a; r++) {
        let o = r / a * Math.PI * 2 + S(-.3, .3);
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: e,
          y: t,
          vx: Math.cos(o) * S(30, 60) * n,
          vy: Math.sin(o) * S(14, 30) * n,
          drag: 2.5,
          life: S(.45, .7),
          scaleFrom: .16 * n,
          scaleTo: .36 * n,
          alphaFrom: .6,
          alphaTo: 0,
          tint: r % 3 == 0 ? M : x(j),
          rotation: S(0, 6.28),
          depthScale: n
        })
      }
    }
    despabila(t) {
      let n = t.spriteScreenCenter,
        r = t.depthScale,
        i = d();
      for (let e = 0; e < 12; e++) {
        let t = e / 12 * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * 160 * r,
          vy: Math.sin(t) * 70 * r,
          drag: 5,
          life: .35,
          scaleFrom: .14 * r,
          scaleTo: .3 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: x(j),
          rotation: S(0, 6.28),
          depthScale: r
        })
      }!t.isRetired && t.isAlive && this.ctx.fx.floatingText(h(t), P[e()], 16773577, r * .85)
    }
    duerme(e) {
      let t = e.spriteScreenCenter,
        n = e.depthScale,
        r = d();
      for (let e = 0; e < 14; e++) this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: t.x + S(-14, 14) * n,
        y: t.y - S(14, 26) * n,
        vx: S(-10, 10) * n,
        vy: S(30, 60) * n,
        drag: 2,
        life: S(.5, .8),
        scaleFrom: .2 * n,
        scaleTo: .4 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: e % 4 == 0 ? M : x(j),
        rotation: S(0, 6.28),
        depthScale: n
      });
      e.flashTint(15130362, .25)
    }
  };

function R(e, t, n, r, i) {
  let a = new E(e, t, n, b(e, t, n, r));
  return i?.(a), o(e).add(a), !0
}
var z = {
  ...t,
  cast: (e, t, n, r) => R(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n,
      player: r
    }) => t <= _(e) * .7 && !m(e.clase, n.isTaunted) && D(r)
  },
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new L(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, y(t, t.facing), _(t.move), v(t.move.radio ?? 22))
    },
    wouldHit(e) {
      let t = y(e, e.toCursor);
      return p(e.ctx, e.caster).some(n => !n.isInvulnerable && r(`proyectil`, n.estado) > 0 && D(n) && g(e.caster.pos, t, _(e.move), () => (e.move.radio ?? 22) + i.bodyRadius + a(n), n.pos))
    }
  }
};
export {
  z as
  default
};