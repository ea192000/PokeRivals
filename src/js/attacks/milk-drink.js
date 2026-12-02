/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
import {
  Xi as e,
  x as t
} from "/js/rules/regions.js";
import {
  D as n,
  a as r,
  l as i,
  n as a,
  o,
  vt as s,
  wn as c
} from "/js/game/curves.js";
import {
  _ as l,
  t as u,
  u as d
} from "/js/game/textures.js";
import {
  gt as f,
  s as p
} from "/js/rules/rules.js";
import {
  n as m
} from "/js/game/visual-random.js";
import {
  n as h,
  r as g
} from "/js/game/shader-mesh.js";
import {
  t as _
} from "/js/engine/strip-indices.js";
import {
  t as v
} from "/js/effects/self-heal.js";
var y = 9305962,
  b = {
    fuente: {
      atras: 1,
      alto: 2.6
    },
    boca: {
      adelante: .18,
      alto: .72
    },
    ancho: .24,
    minAncho: 5.5,
    llega: .13,
    corta: [.52, .66],
    tragos: [.16, .26],
    infla: {
      x: 1.16,
      y: 1.08,
      grande: 1.32
    },
    gotas: 34
  },
  x = {
    luz: [1, .99, .96],
    cuerpo: [.95, .9, .82],
    sombra: [.66, .56, .5]
  },
  S = [16775920, 16182492, 16772848],
  C = 28,
  w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uHead;
uniform float uTail;
uniform float uAlpha;
uniform vec3 uLight;
uniform vec3 uBody;
uniform vec3 uShadow;
uniform vec4 uColor;

${d}

void main() {
  // s: 0 en la fuente, 1 en la boca; r: -1..1 a lo ancho
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  // el líquido corre hacia la boca: ondas y burbujas que bajan, borde que tiembla
  float flujo = noise(vec2(s * 14.0 - t * 11.0 + uSeed, r * 1.5));
  float flujo2 = noise(vec2(s * 30.0 - t * 18.0, r * 3.0 + uSeed));
  // bultos que bajan por el chorro (el líquido no es un tubo parejo)
  float bulto = 0.82 + 0.18 * sin(s * 26.0 - t * 15.0 + flujo * 2.0);
  float borde = 1.0 - smoothstep(0.55 * bulto, 0.98 * bulto, abs(r) + (flujo - 0.5) * 0.3);
  // las puntas del tramo visible se afinan y se cortan blandas (gotas que se desprenden)
  float punta = smoothstep(uTail, uTail + 0.07, s) * (1.0 - smoothstep(uHead - 0.05, uHead + 0.01, s + (flujo2 - 0.5) * 0.05));
  float a = borde * punta;
  // volumen: sombra hacia los bordes, cuerpo crema, brillo blanco que corre por el lomo
  float lomo = 1.0 - smoothstep(0.0, 0.7, abs(r + 0.3));
  float brillo = smoothstep(0.6, 0.88, flujo2) * smoothstep(0.35, 0.0, abs(r + 0.45));
  vec3 c = mix(uShadow, uBody, clamp(lomo * 1.3, 0.0, 1.0));
  c = mix(c, uLight, clamp(brillo + lomo * 0.2, 0.0, 1.0));
  float alpha = clamp(a * 0.97, 0.0, 1.0) * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  T = class extends h {
    constructor() {
      let e = new Float32Array(116);
      for (let t = 0; t <= C; t++) e.set([t / C, -1, t / C, 1], t * 4);
      super(new l({
        positions: new Float32Array(116),
        uvs: e,
        indices: _(C)
      }), {
        fragment: w,
        name: `milk-drink-stream`,
        uniforms: {
          uTime: g(0),
          uSeed: g(Math.random() * 40),
          uHead: g(0),
          uTail: g(0),
          uAlpha: g(1),
          uLight: {
            value: new Float32Array(x.luz),
            type: `vec3<f32>`
          },
          uBody: {
            value: new Float32Array(x.cuerpo),
            type: `vec3<f32>`
          },
          uShadow: {
            value: new Float32Array(x.sombra),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e, t, n, r, i, a, o, s) {
      let c = s > .002 && a > o + .01;
      if (this.mesh.visible = c, !c) return;
      let l = new Float32Array(116);
      for (let i = 0; i <= C; i++) {
        let a = i / C,
          o = E(e, t, n, a),
          s = E(e, t, n, Math.min(1, a + .01)),
          c = E(e, t, n, Math.max(0, a - .01)),
          u = s.x - c.x,
          d = s.y - c.y,
          f = Math.hypot(u, d) || 1,
          p = r * (1.05 - .3 * a);
        l.set([o.x + d / f * p, o.y - u / f * p, o.x - d / f * p, o.y + u / f * p], i * 4)
      }
      this.geometry.positions = l, Object.assign(this.u, {
        uTime: i,
        uHead: a,
        uTail: o,
        uAlpha: s
      })
    }
  };

function E(e, t, n, r) {
  let i = 1 - r;
  return {
    x: i * i * e.x + 2 * i * r * t.x + r * r * n.x,
    y: i * i * e.y + 2 * i * r * t.y + r * r * n.y
  }
}
var D = class {
  ctx;
  regla;
  caster;
  stream = new T;
  lado;
  acc = 0;
  espuma = 0;
  infla = 0;
  soltarOyente;
  constructor(t, n) {
    this.ctx = t, this.regla = n, this.caster = n.caster;
    let r = e(this.caster.direction).x;
    this.lado = r < -.05 ? -1 : 1, t.fx.world.addChild(this.stream.mesh), this.caster.playOnce(`Eat`, `Charge`, `Pose`), this.soltarOyente = s(t).escuchar(e => this.alFase(e))
  }
  update(e) {
    if (!this.caster.isAlive || this.caster.isRetired) return !0;
    let t = this.regla.t,
      n = this.size(),
      r = o(i(t, 0, b.llega)),
      s = a(i(t, b.corta[0], b.corta[1])),
      l = 1 - i(t, c.quieto - .15, c.quieto + f);
    return this.stream.draw(n.fuente, n.control, n.boca, n.ancho, t, r, s, l), t < b.corta[1] && this.emitir(e, n, r >= .98 && s < .9), this.inflar(t), this.regla.terminada
  }
  destroy() {
    this.soltarOyente(), this.stream.destroy(), this.infla !== 0 && !this.caster.isRetired && this.caster.setSquash(1, 1)
  }
  alFase(e) {
    if (e.tipo !== `fase` || e.proceso !== this.regla.id || e.nombre !== `cura`) return;
    let t = e.dano ?? 0;
    this.caster.flashTint(16774118, .18), this.caster.reproject(), t > 0 && this.ctx.fx.floatingText(n(this.caster), `+${t}`, y, this.caster.depthScale * 1.15), this.salpicon()
  }
  size() {
    let e = this.caster.feetScreenPoint,
      t = this.caster.depthScale,
      n = Math.max(24 * t, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y)),
      r = Math.min(e.y - 8, n * b.fuente.alto),
      i = {
        x: e.x - this.lado * n * b.fuente.atras,
        y: e.y - r
      },
      a = {
        x: e.x + this.lado * n * b.boca.adelante,
        y: e.y - n * b.boca.alto
      };
    return {
      fuente: i,
      control: {
        x: a.x + this.lado * n * .25,
        y: i.y - n * .15
      },
      boca: a,
      ancho: Math.max(b.minAncho * t, n * b.ancho),
      h: n,
      s: t
    }
  }
  emitir(e, t, n) {
    let r = u();
    for (this.espuma += e * 22; this.espuma >= 1;) --this.espuma, this.ctx.fx.particles.spawn({
      texture: r.puff,
      x: t.fuente.x + (Math.random() - .5) * t.ancho * 3,
      y: t.fuente.y + (Math.random() - .5) * t.ancho * 2,
      vx: (Math.random() - .5) * 10 * t.s,
      vy: -(4 + Math.random() * 8) * t.s,
      drag: 1,
      life: .35 + Math.random() * .2,
      scaleFrom: .22 * t.s,
      scaleTo: .34 * t.s,
      alphaFrom: .85,
      alphaTo: 0,
      tint: m(S),
      depthScale: t.s
    });
    if (n)
      for (this.acc += e * b.gotas; this.acc >= 1;) {
        --this.acc;
        let e = (40 + Math.random() * 60) * t.s,
          n = -Math.PI / 2 + (Math.random() - .5) * 2.2;
        this.ctx.fx.particles.spawn({
          texture: r.glow,
          x: t.boca.x,
          y: t.boca.y,
          vx: Math.cos(n) * e,
          vy: Math.sin(n) * e * .8,
          gravity: 420 * t.s,
          drag: .4,
          life: .35 + Math.random() * .2,
          scaleFrom: (.05 + Math.random() * .04) * t.s,
          scaleTo: .03 * t.s,
          stretch: 1.5,
          alphaFrom: 1,
          alphaTo: .4,
          tint: m(S),
          faceVelocity: !0,
          depthScale: t.s
        })
      }
  }
  inflar(e) {
    let {
      tragos: t,
      infla: n
    } = b, a = 0;
    for (let n of t) a = Math.max(a, .6 * O(e, n, .12));
    let o = c.cura;
    a = Math.max(a, r(i(e, o - .02, o + .12)) * (1 - i(e, o + .2, c.quieto))), this.infla = a;
    let s = (n.grande - 1) / (n.x - 1),
      l = 1 + (n.x - 1) * a * s,
      u = 1 + (n.y - 1) * a * s * .6;
    this.caster.setSquash(u, l)
  }
  salpicon() {
    let e = u(),
      t = this.size();
    this.ctx.fx.particles.burst(20, n => {
      let r = -Math.PI / 2 + (n / 19 - .5) * 2.8,
        i = (90 + Math.random() * 70) * t.s;
      return {
        texture: e.glow,
        x: t.boca.x,
        y: t.boca.y,
        vx: Math.cos(r) * i,
        vy: Math.sin(r) * i,
        gravity: 460 * t.s,
        drag: .5,
        life: .45 + Math.random() * .25,
        scaleFrom: (.06 + Math.random() * .05) * t.s,
        scaleTo: .03 * t.s,
        stretch: 1.6,
        alphaFrom: 1,
        alphaTo: .3,
        tint: m(S),
        faceVelocity: !0,
        depthScale: t.s
      }
    })
  }
};

function O(e, t, n) {
  let r = (e - t) / n;
  return r < 0 || r > 1 ? 0 : Math.sin(r * Math.PI)
}
var k = {
  ...t,
  ...p,
  ...v(D)
};
export {
  k as
  default
};
