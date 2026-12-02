import {
  Pi as e,
  uo as t,
  w as n
} from "/js/rules/regions.js";
import {
  i as r
} from "/js/game/names.js";
import {
  D as i,
  Gt as a,
  gt as o,
  n as s,
  o as c,
  t as l
} from "/js/game/curves.js";
import {
  _ as u,
  f as d,
  n as f,
  t as p,
  u as m
} from "/js/game/textures.js";
import {
  k as h
} from "/js/rules/rules.js";
import {
  n as g
} from "/js/game/charge-aura.js";
import {
  n as _,
  t as v
} from "/js/game/visual-random.js";
import {
  n as y,
  r as b
} from "/js/game/shader-mesh.js";
import {
  i as x
} from "/js/effects/beam-shared.js";
import {
  t as S
} from "/js/rules/rule-visual.js";
import {
  n as C,
  o as w,
  t as T
} from "/js/effects/shot-particles.js";
import {
  r as E
} from "/js/effects/orb-shared.js";
import {
  n as D,
  t as O
} from "/js/effects/orb.js";
var k = {
    carga: e.corto,
    giroMax: 8,
    mano: 14,
    empuje: 12,
    aturdimiento: .14,
    poseCarga: [`Charge`, `Shoot`, `Attack`],
    poseSuelta: [`Shoot`, `Attack`]
  },
  A = [`fighting`, `flying`, `poison`, `ground`, `rock`, `bug`, `ghost`, `steel`, `fire`, `water`, `grass`, `electric`, `psychic`, `ice`, `dragon`, `dark`],
  j = `tipo-`,
  M = e => A.includes(e);

function N(e) {
  return a(e).elegir(A) ?? `fighting`
}
var P = class extends D {
    anunciado = !1;
    delServidor;
    constructor(e, t, n, r) {
      super(e, t, {
        ...n,
        tipo: N(e)
      }, r, k)
    }
    get tipo() {
      return this.delServidor ? this.delServidor : M(this.move.tipo) ? this.move.tipo : `fighting`
    }
    update(e) {
      return this.anunciado || (this.anunciado = !0, this.emitirFase(`${j}${this.tipo}`)), super.update(e)
    }
    alFaseDelServidor(e, t) {
      let n = e.startsWith(j) ? e.slice(5) : ``;
      M(n) && (this.delServidor = n)
    }
  },
  F = 2.4,
  I = {
    luz: 16432461,
    medio: 14388275,
    hondo: 11688980
  },
  L = e => new Float32Array([(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255]),
  R = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uBurst;
uniform float uSalto;
uniform vec4 uColor;
uniform vec3 uLuz;
uniform vec3 uMedio;
uniform vec3 uHondo;
${m}
${f}

const vec3 WHITE = vec3(1.0, 0.99, 0.94);

// distancia de p al trazo que pasa por c con dirección d y medio largo l
float trazo(vec2 p, vec2 c, vec2 d, float l) {
  vec2 q = p - c;
  float t = clamp(dot(q, d), -l, l);
  return length(q - d * t);
}

void main() {
  vec2 p = vUV;
  float grow = mix(0.4, 1.0, uPower) * (1.0 + uBurst * 1.1);
  float r = length(p) / grow;
  float n = fbm(p * 2.6 + vec2(uSeed, uTime * 1.4));
  float body = 1.0 - smoothstep(0.35, 0.95, r + (n - 0.5) * 0.35);
  // tres trazos que se reacomodan a saltos: el ángulo, el largo y el corrimiento salen del salto actual
  float k = floor(uTime / uSalto);
  float lines = 0.0;
  float rim = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float h = hash(vec2(uSeed + fi * 7.1, k));
    float a = h * 6.2832 + fi * 1.9;
    vec2 d = vec2(cos(a), sin(a));
    vec2 c = (hash2(vec2(k + fi, uSeed)) - 0.5) * 0.45 * grow;
    float l = mix(0.34, 0.72, hash(vec2(k * 1.3, uSeed + fi))) * grow;
    float w = 0.085 * grow;
    float dd = trazo(p, c, d, l);
    lines = max(lines, exp(-dd * dd / (w * w)));
    rim = max(rim, exp(-dd * dd / (w * w * 6.0)));
  }
  float dentro = (1.0 - smoothstep(0.8, 1.1, r)) * (1.0 - uBurst);
  lines *= dentro;
  rim *= dentro;
  float halo = exp(-max(r - 0.6, 0.0) * 3.0) * (1.0 - smoothstep(${(F*.6).toFixed(2)}, ${(F*.92).toFixed(2)}, length(p)));
  // el cuerpo es del tipo y el ribete de cada trazo más oscuro: así el blanco del trazo se lee sobre la arena clara
  vec3 col = mix(uMedio, uLuz, smoothstep(0.2, 0.8, n + 0.4 * (1.0 - r)));
  col = mix(col, uHondo, rim * 0.7);
  // el trazo es luz del tipo y solo su centro sube a blanco (R18): el color tiene que gritar el tipo (R17)
  col = mix(col, mix(uLuz, WHITE, 0.45), lines);
  col = mix(col, WHITE, smoothstep(0.8, 1.0, lines) * 0.75);
  float aBody = clamp(body * 0.8 + rim * 0.5 + lines * 0.95, 0.0, 1.0);
  float aHalo = halo * 0.5 * (1.0 - aBody);
  float fade = 1.0 - uBurst * uBurst;
  vec3 rgb = col * aBody + uLuz * aHalo;
  float a = (aBody + aHalo * 0.5) * uPower * fade;
  finalColor = vec4(rgb * uPower * fade, a) * uColor;
}
`,
  z = class extends y {
    paleta = I;
    constructor(e = Math.random() * 50, t = .11) {
      super(new u({
        positions: new Float32Array([-2.4, -2.4, F, -2.4, F, F, -2.4, F]),
        uvs: new Float32Array([-2.4, -2.4, F, -2.4, F, F, -2.4, F]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: R,
        name: `glyph-orb`,
        grupo: `glyphUniforms`,
        uniforms: {
          uTime: b(0),
          uSeed: b(e),
          uPower: b(0),
          uBurst: b(0),
          uSalto: b(t),
          uLuz: {
            value: L(I.luz),
            type: `vec3<f32>`
          },
          uMedio: {
            value: L(I.medio),
            type: `vec3<f32>`
          },
          uHondo: {
            value: L(I.hondo),
            type: `vec3<f32>`
          }
        }
      })
    }
    pintar(e) {
      e !== this.paleta && (this.paleta = e, this.u.uLuz.set(L(e.luz)), this.u.uMedio.set(L(e.medio)), this.u.uHondo.set(L(e.hondo)))
    }
    draw(e) {
      let t = e.power > .002 && e.radius > 0 && e.burst < 1;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uBurst = e.burst)
    }
  },
  B = {
    fighting: {
      luz: 16752714,
      medio: 14704682,
      hondo: 10101780
    },
    flying: {
      luz: 15135999,
      medio: 11062502,
      hondo: 5140624
    },
    poison: {
      luz: 13794024,
      medio: 10108096,
      hondo: 5117040
    },
    ground: {
      luz: 14723682,
      medio: 11563066,
      hondo: 6173208
    },
    rock: {
      luz: 13616308,
      medio: 9800318,
      hondo: 4866618
    },
    bug: {
      luz: 13167696,
      medio: 8831530,
      hondo: 3826704
    },
    ghost: {
      luz: 10912992,
      medio: 6044822,
      hondo: 1969718
    },
    steel: {
      luz: 14082798,
      medio: 8689324,
      hondo: 3292752
    },
    fire: {
      luz: 16762960,
      medio: 16742948,
      hondo: 11019280
    },
    water: {
      luz: 8180991,
      medio: 2918112,
      hondo: 930942
    },
    grass: {
      luz: 12119130,
      medio: 5025866,
      hondo: 1597482
    },
    electric: {
      luz: 16773242,
      medio: 16769354,
      hondo: 10517e3
    },
    psychic: {
      luz: 13213951,
      medio: 9065184,
      hondo: 4070008
    },
    ice: {
      luz: 14874367,
      medio: 9359598,
      hondo: 3041946
    },
    dragon: {
      luz: 10135807,
      medio: 5784784,
      hondo: 1840232
    },
    dark: {
      luz: 10130598,
      medio: 4538446,
      hondo: 920594
    }
  },
  V = {
    glifos: 6,
    chico: 8,
    cuerpo: 1.6,
    ronda: 24,
    vueltas: 1.6,
    paso: 10,
    helice: 7,
    heliceHz: 3.2,
    estallido: .26,
    apagado: .18,
    cartel: .06
  },
  H = class extends S {
    glifos;
    luz = this.pieza(C(B.fighting.luz, !1));
    anunciado = null;
    fase0 = Math.random() * Math.PI * 2;
    ultimo = {
      x: 0,
      y: 0,
      scale: 1
    };
    altura = 18;
    final = null;
    constructor(e, n) {
      super(e, n), this.glifos = Array.from({
        length: V.glifos
      }, (e, t) => this.pieza(new z(Math.random() * 50, .09 + t * .012))), e.fx.world.addChild(this.luz, ...this.glifos.map(e => e.mesh)), this.caster.flashTint(this.pal.medio, k.carga), t.auraDeCarga && e.fx.add(new g(e, this.caster, {
        ...n.move,
        tipo: n.tipo
      }))
    }
    get pal() {
      return B[this.regla.tipo]
    }
    alFase(e) {
      if (e.nombre === `travel`) this.altura = x(this.caster) * .85;
      else if (e.nombre === `golpe` || e.nombre === `disipa`) {
        let t = e.nombre === `golpe` && (e.dano ?? 0) > 0,
          n = e.en ?? this.regla.pos;
        this.final = {
          en: n,
          pego: t,
          t0: this.time,
          ahogo: !1
        };
        let r = E(this.ctx.fx.camX, n, this.altura);
        e.a && t && e.a.flashTint(this.pal.luz, .18), this.ctx.fx.shake(t ? 2.6 : 1.2, .14), this.motas(r, t ? 16 : 8, 150), t && T(this.ctx.fx, r.x, r.y, r.scale, {
          tinte: this.pal.luz,
          desde: .1,
          hasta: .55,
          vida: .2,
          alfa: .55,
          normal: !0
        })
      } else e.nombre === `ahogo` && (this.final = {
        en: this.regla.pos,
        pego: !1,
        t0: this.time,
        ahogo: !0
      })
    }
    dibujar(e) {
      let t = this.pal;
      for (let e of this.glifos) e.pintar(t);
      return this.luz.tint = t.luz, this.cartel(), this.final ? this.despues() : (this.regla.fase === `charge` ? this.ronda() : this.vuelo(e), !1)
    }
    cartel() {
      let e = this.regla.tipo;
      e === this.anunciado || this.regla.t < V.cartel || !this.caster.isAlive || (this.anunciado = e, this.ctx.fx.floatingText(i(this.caster), r(e).toUpperCase(), this.pal.luz, this.caster.depthScale * .85))
    }
    ronda() {
      let e = this.ctx.fx.camX,
        t = l(this.regla.t / k.carga),
        n = x(this.caster) * .85,
        r = this.regla.pos,
        i = this.fase0 + this.time * V.vueltas * Math.PI * 2,
        a = s(t);
      this.glifos.forEach((o, s) => {
        let u = i + s / this.glifos.length * Math.PI * 2,
          d = {
            x: this.caster.x + Math.cos(u) * V.ronda,
            z: this.caster.z + Math.sin(u) * V.ronda * .8
          },
          f = {
            x: d.x + (r.x - d.x) * a,
            z: d.z + (r.z - d.z) * a
          },
          p = E(e, f, n + Math.sin(u * 2) * 4 * (1 - a));
        o.draw({
          x: p.x,
          y: p.y,
          radius: V.chico * p.scale * (.6 + .4 * c(t)),
          power: .4 + .6 * c(l(t * 2)),
          burst: 0,
          time: this.time
        })
      });
      let o = E(e, r, n);
      this.ultimo = o, w(this.luz, o.x, o.y, 12 * o.scale * t, .22 * t)
    }
    vuelo(e) {
      let t = E(this.ctx.fx.camX, this.regla.pos, this.altura),
        n = {
          x: this.ultimo.x - t.x,
          y: this.ultimo.y - t.y
        },
        r = Math.hypot(n.x, n.y),
        i = r > .001 ? n.x / r : -this.regla.dir.x,
        a = r > .001 ? n.y / r : this.regla.dir.z;
      this.ultimo = t, this.glifos.forEach((e, n) => {
        if (n === 0) {
          e.draw({
            x: t.x,
            y: t.y,
            radius: this.regla.radio * V.cuerpo * t.scale,
            power: 1,
            burst: 0,
            time: this.time
          });
          return
        }
        let r = n * V.paso * t.scale,
          o = this.time * V.heliceHz * Math.PI * 2 + n * 1.3,
          s = Math.sin(o) * V.helice * t.scale;
        e.draw({
          x: t.x + i * r - a * s,
          y: t.y + a * r + i * s * .8,
          radius: V.chico * t.scale * (1 - n * .07),
          power: 1 - n * .08,
          burst: 0,
          time: this.time
        })
      }), w(this.luz, t.x, t.y, 14 * t.scale, .22), Math.random() < e * 50 && this.motas(t, 1, 30)
    }
    despues() {
      let e = this.final;
      if (!e) return !0;
      let t = this.time - e.t0,
        n = E(this.ctx.fx.camX, e.en, this.altura),
        r = e.ahogo ? V.apagado : V.estallido,
        i = l(t / r);
      return this.glifos.forEach((t, r) => {
        let a = r / this.glifos.length * Math.PI * 2 + this.fase0,
          o = (e.ahogo ? 4 : 18) * c(i) * n.scale;
        t.draw({
          x: n.x + Math.cos(a) * o,
          y: n.y + Math.sin(a) * o * .8,
          radius: (r === 0 ? this.regla.radio * V.cuerpo : V.chico) * n.scale,
          power: 1,
          burst: c(i),
          time: this.time
        })
      }), w(this.luz, n.x, n.y, (e.pego ? 26 : 16) * n.scale * (.6 + .4 * i), .45 * (1 - i)), i >= 1
    }
    motas(e, t, n) {
      let r = p();
      for (let i = 0; i < t; i++) {
        let t = v(0, Math.PI * 2),
          i = v(.3, 1) * n * e.scale;
        this.ctx.fx.particles.spawn({
          texture: r.glow,
          x: e.x + v(-3, 3) * e.scale,
          y: e.y + v(-3, 3) * e.scale,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i * .7,
          drag: 3,
          life: v(.2, .38),
          scaleFrom: .07 * e.scale,
          scaleTo: .01,
          alphaFrom: .95,
          alphaTo: 0,
          tint: _([this.pal.luz, this.pal.medio]),
          blend: `normal`,
          depthScale: e.scale
        })
      }
    }
  };

function U(e, t, n, r, i) {
  let a = new P(e, t, n, h(e, t, n, r));
  return i?.(a), o(e).add(a), !0
}
var W = {
  ...n,
  cast: (e, t, n, r) => U(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => U(e, t, n, r, t => e.fx.add(new H(e, t))),
  indicator: O
};
export {
  W as
  default
};
