import {
  C as e,
  ja as t
} from "/js/rules/regions.js";
import {
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  _ as i,
  o as a,
  t as o,
  u as s
} from "/js/game/textures.js";
import {
  l as c
} from "/js/game/indicator-shapes.js";
import {
  n as l,
  t as u
} from "/js/game/visual-random.js";
import {
  n as d,
  r as f
} from "/js/game/shader-mesh.js";
import {
  i as p
} from "/js/effects/beam-shared.js";
import {
  t as m
} from "/js/rules/rule-visual.js";
import {
  i as h,
  n as g,
  o as _
} from "/js/effects/shot-particles.js";
import {
  r as v
} from "/js/effects/orb-shared.js";
import {
  a as y,
  i as b,
  n as x
} from "/js/effects/bug-buzz-shared.js";
import {
  t as S
} from "/js/rules/voice-rule.js";
// Opening of the cone: wider than the other voices (and less reach: radio in regions.js)
var ARCO = Math.PI * .6;
var C = 20,
  w = 6,
  T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uRasgo;
uniform vec4 uColor;
${s}
${a}

const vec3 WHITE = vec3(1.0, 0.99, 0.95);
const vec3 CREAM = vec3(0.99, 0.94, 0.8);
const vec3 GOLD = vec3(0.94, 0.76, 0.42);
const vec3 OCHRE = vec3(0.72, 0.45, 0.17);

void main() {
  float x = vUV.x;
  float v = vUV.y;
  float bordes = 1.0 - smoothstep(0.55, 1.0, abs(x));
  float perfil = smoothstep(0.0, 0.18, v) * (1.0 - smoothstep(0.42, 1.0, v));
  float n = fbm(vec2(x * 3.2 + uSeed, v * 2.4 - uTime * 2.6));
  float jirones = fbm(vec2(x * 7.0 - uSeed, v * 5.0 + uTime * 4.0));
  // se rasga al final: el ruido le come agujeros cada vez más grandes
  float d = perfil * bordes * (0.5 + 0.75 * n) * (1.0 - uRasgo * smoothstep(0.35, 0.75, jirones + uRasgo * 0.3));
  d = clamp(d, 0.0, 1.0);
  float espeso = smoothstep(0.55, 0.95, d);
  // ocre abajo y en lo ralo, crema arriba, blanco donde se espesa: el contraste que lo despega de la arena clara
  vec3 col = mix(OCHRE, CREAM, smoothstep(0.05, 0.6, v));
  col = mix(mix(OCHRE, GOLD, 0.4), col, smoothstep(0.12, 0.5, d));
  col = mix(col, WHITE, espeso * 0.8);
  float a = d * 0.78 * uPower;
  finalColor = vec4(col * a, a) * uColor;
}
`;

function E() {
  let e = new Float32Array(294);
  for (let t = 0; t < 7; t++)
    for (let n = 0; n < 21; n++) {
      let r = (t * 21 + n) * 2;
      e[r] = n / C * 2 - 1, e[r + 1] = t / w
    }
  let t = new Uint32Array(720),
    n = 0;
  for (let e = 0; e < w; e++)
    for (let r = 0; r < C; r++) {
      let i = e * 21 + r;
      t.set([i, i + 1, i + 21 + 1, i, i + 21 + 1, i + 21], n), n += 6
    }
  return {
    positions: new Float32Array(294),
    uvs: e,
    indices: t
  }
}
var D = class extends d {
    constructor(e = Math.random() * 50) {
      let t = E();
      super(new i({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: T,
        name: `shout-wall`,
        grupo: `shoutUniforms`,
        uniforms: {
          uTime: f(0),
          uSeed: f(e),
          uPower: f(0),
          uRasgo: f(0)
        }
      })
    }
    draw(e) {
      let n = e.power > .004 && e.radio > 1;
      if (this.mesh.visible = n, !n) return;
      let r = this.geometry.positions,
        i = Math.atan2(e.dir.z, e.dir.x);
      for (let n = 0; n <= C; n++) {
        let a = i + (n / C * 2 - 1) * (e.arco / 2),
          o = t(e.origen.x + Math.cos(a) * e.radio, e.origen.z + Math.sin(a) * e.radio, e.camX);
        for (let t = 0; t <= w; t++) {
          let i = (t * 21 + n) * 2;
          r[i] = o.sx, r[i + 1] = o.sy - t / w * e.alto * o.scale
        }
      }
      this.geometry.getBuffer(`aPosition`).update(), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uRasgo = e.rasgo
    }
  },
  O = {
    cream: 16773586,
    hitTint: 16773320,
    rayas: [16777215, 16773586, 16309402],
    polvo: [14207920, 13219988, 15129798]
  },
  k = {
    eco: .09,
    ecoFuerza: .42,
    espesor: 8,
    alto: 26,
    altoPorRadio: .24,
    apaga: .2,
    rayas: 16,
    rayasVel: 520,
    aplasta: .1,
    estira: .16,
    rebote: .32
  },
  A = class extends m {
    capas = [this.pieza(new D), this.pieza(new D)];
    eco = this.pieza(new D);
    boca = this.pieza(g(O.cream, !1));
    soltado = !1;
    accPolvo = 0;
    constructor(e, t) {
      super(e, t), e.fx.world.addChild(this.eco.mesh, ...this.capas.map(e => e.mesh), this.boca), this.caster.flashTint(O.cream, x.carga)
    }
    destroy() {
      this.caster.setSquash(1, 1), super.destroy()
    }
    alFase(e) {
      e.nombre === `onda` ? this.gritar() : e.nombre === `golpe` && e.a ? this.tocado(e.a.pos, e.a) : e.nombre === `ahogo` && (this.caster.setSquash(1, 1), this.soltado = !0)
    }
    dibujar(e) {
      let t = this.regla;
      if (t.cortado) return !0;
      if (t.fase === `carga`) {
        let e = n(r(t.t / x.carga));
        return this.caster.setSquash(1 - k.aplasta * e, 1 + k.aplasta * .7 * e), !1
      }
      let i = t.t - x.carga;
      return this.cuerpo(i), this.frentes(i, e), this.bocaDelGrito(i), i > x.expansion + k.eco + k.apaga + .05 && this.soltado
    }
    gritar() {
      let e = this.regla,
        t = this.ctx.fx.camX,
        n = v(t, {
          x: e.origen.x + e.dir.x * 8,
          z: e.origen.z + e.dir.z * 8
        }, p(this.caster) * .8);
      this.ctx.fx.shake(3.6, .2);
      let r = v(t, {
          x: e.origen.x + e.dir.x * 60,
          z: e.origen.z + e.dir.z * 60
        }, p(this.caster) * .8),
        i = Math.atan2(r.y - n.y, r.x - n.x),
        a = o();
      for (let e = 0; e < k.rayas; e++) {
        let e = i + u(-ARCO / 2, ARCO / 2) * .8,
          t = k.rayasVel * u(.6, 1.1) * n.scale;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: n.x + Math.cos(e) * 8 * n.scale,
          y: n.y + Math.sin(e) * 8 * n.scale + u(-10, 6) * n.scale,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 2.2,
          life: u(.16, .26),
          scaleFrom: u(.22, .34) * n.scale,
          scaleTo: .06 * n.scale,
          alphaFrom: .9,
          alphaTo: 0,
          tint: l(O.rayas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: n.scale
        })
      }
    }
    cuerpo(e) {
      if (this.soltado) return;
      let t = r(e / k.rebote);
      if (t >= 1 || this.regla.liberado) {
        this.caster.setSquash(1, 1), this.soltado = !0;
        return
      }
      let n = k.estira * Math.cos(t * Math.PI * 2.5) * (1 - t);
      this.caster.setSquash(1 + n, 1 - n * .6)
    }
    frentes(e, t) {
      let n = this.regla,
        i = this.ctx.fx.camX,
        a = (e, t, a, o) => {
          let s = y(t, n.radio) - o,
            c = t - x.expansion,
            l = r(c / k.apaga),
            u = t > 0 ? a * (1 - l) : 0;
          return e.draw({
            origen: n.origen,
            dir: n.dir,
            arco: ARCO,
            radio: s,
            alto: k.alto + s * k.altoPorRadio,
            power: u,
            rasgo: l,
            camX: i,
            time: this.time
          }), u > 0 ? s : -1
        },
        o = a(this.capas[0], e, 1, 0);
      a(this.capas[1], e, .75, k.espesor), a(this.eco, e - k.eco, k.ecoFuerza, 0), this.accPolvo += t, o > 18 && this.accPolvo > .025 && (this.accPolvo = 0, this.polvo(n.origen, n.dir, o))
    }
    bocaDelGrito(e) {
      let t = this.regla,
        n = r(e / .22),
        i = v(this.ctx.fx.camX, {
          x: t.origen.x + t.dir.x * 10,
          z: t.origen.z + t.dir.z * 10
        }, p(this.caster) * .8);
      _(this.boca, i.x, i.y, 26 * i.scale * (1 - .5 * n), .7 * (1 - n))
    }
    polvo(e, t, n) {
      let r = Math.atan2(t.z, t.x);
      for (let t = 0; t < 2; t++) {
        let t = r + u(-ARCO / 2, ARCO / 2) * .85,
          i = {
            x: e.x + Math.cos(t) * n,
            z: e.z + Math.sin(t) * n
          },
          a = v(this.ctx.fx.camX, i, 0),
          s = v(this.ctx.fx.camX, {
            x: i.x + Math.cos(t) * 20,
            z: i.z + Math.sin(t) * 20
          }, 0),
          c = (s.x - a.x) * 4,
          d = (s.y - a.y) * 4;
        this.ctx.fx.smoke.spawn({
          texture: o().puff,
          x: a.x,
          y: a.y - 2 * a.scale,
          vx: c,
          vy: d - u(10, 30) * a.scale,
          drag: 2.4,
          life: u(.35, .6),
          scaleFrom: .12 * a.scale,
          scaleTo: .32 * a.scale,
          alphaFrom: .4,
          alphaTo: 0,
          tint: l(O.polvo),
          rotation: u(0, 6.28),
          rotationSpeed: u(-1, 1),
          depthScale: a.scale
        })
      }
    }
    tocado(e, t) {
      t.flashTint(O.hitTint, .16);
      let n = v(this.ctx.fx.camX, e, 0);
      h(this.ctx.fx, n.x, n.y, n.scale, {
        n: 5,
        tinte: l(O.polvo),
        alfa: .45,
        tam: .3,
        vel: 60,
        vida: .5
      }), this.ctx.fx.shake(4.2, .18)
    }
  },
  j = {
    ...e,
    cast: (e, t, n, r) => S(e, t, n, r, null, ARCO),
    bot: {
      wants: (e, {
        d: t
      }) => t <= (e.radio ?? 110) * .8
    },
    cast: (e, t, n, r) => S(e, t, n, r, t => e.fx.add(new A(e, t)), ARCO),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        e.ring(t.pos, r, n.radio ?? 110, {
          gap: 0,
          fill: .2,
          sector: ARCO / 2
        })
      },
      wouldHit: e => c(e, x.contacto).some(t => b(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 110, ARCO))
    }
  };
export {
  j as
  default
};
