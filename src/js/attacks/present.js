import {
  Ui as e,
  Xi as t,
  Y as n,
  ja as r,
  uo as i
} from "/js/rules/regions.js";
import {
  $ as a,
  Gt as o,
  J as s,
  gt as c,
  v as l,
  yt as u
} from "/js/game/curves.js";
import {
  f as d,
  o as f,
  p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  o as g
} from "/js/game/release.js";
import {
  o as _,
  s as v
} from "/js/game/indicator-shapes.js";
import {
  O as y,
  k as b
} from "/js/rules/rules.js";
import {
  t as x
} from "/js/game/visual-random.js";
import {
  n as S
} from "/js/game/paralysis.js";
import {
  r as C
} from "/js/game/shader-mesh.js";
import {
  t as w
} from "/js/rules/phase-rule.js";
import {
  i as T,
  n as E,
  r as D
} from "/js/effects/poison-sting-shared.js";
import {
  n as O
} from "/js/effects/johto-meshes.js";
var k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uPower;
uniform float uAbre;
const float N = 20.0;
// 0 nada, 1 caja, 2 tapa, 3 cinta, 4 moño, 5 nudo. La tapa y el moño suben \`alza\` celdas al abrirse.
int material(vec2 c, float alza) {
  float x = c.x;
  float y = c.y;
  float yt = y + alza;
  bool cintaX = x >= 9.0 && x <= 10.0;
  if (x >= 1.0 && x <= 18.0 && yt >= 7.0 && yt <= 9.0) return cintaX ? 3 : 2;
  if (x >= 9.0 && x <= 10.0 && yt >= 5.0 && yt <= 6.0) return 5;
  for (int i = 0; i < 2; i++) {
    vec2 o = vec2(i == 0 ? 6.0 : 13.0, 4.2);
    vec2 d = (vec2(x, yt) - o) / vec2(3.4, 2.5);
    vec2 h = (vec2(x, yt) - o) / vec2(1.4, 0.9);
    if (dot(d, d) <= 1.0 && dot(h, h) > 1.0) return 4;
  }
  if (x >= 2.0 && x <= 17.0 && y >= 10.0 && y <= 18.0) return (cintaX || (y >= 13.0 && y <= 14.0)) ? 3 : 1;
  return 0;
}
void main() {
  vec2 c = floor((vUV * 0.5 + 0.5) * N);
  float alza = floor(uAbre * 7.0);
  int m = material(c, alza);
  bool borde = m == 0 && (material(c + vec2(1.0, 0.0), alza) > 0 || material(c - vec2(1.0, 0.0), alza) > 0
    || material(c + vec2(0.0, 1.0), alza) > 0 || material(c - vec2(0.0, 1.0), alza) > 0);
  // la luz que sale de adentro cuando la tapa salta
  bool luz = m == 0 && !borde && uAbre > 0.0 && c.x >= 2.0 && c.x <= 17.0 && c.y < 10.0 && c.y >= 10.0 - alza;
  vec3 col = vec3(0.13, 0.05, 0.08);
  float yt = c.y + alza;
  if (m == 1) {
    col = vec3(0.84, 0.16, 0.2);
    if (c.x <= 3.0) col = vec3(0.95, 0.34, 0.34);
    if (c.x >= 15.0 || c.y >= 18.0) col = vec3(0.6, 0.09, 0.16);
    if (c.y == 10.0) col = vec3(0.5, 0.07, 0.13);
  } else if (m == 2) {
    col = vec3(0.95, 0.27, 0.3);
    if (yt == 7.0) col = vec3(1.0, 0.56, 0.52);
    if (c.x >= 16.0) col = vec3(0.72, 0.13, 0.2);
  } else if (m == 3 || m == 5) {
    col = vec3(1.0, 0.8, 0.22);
    if (c.x == 9.0 || yt == 7.0 || c.y == 13.0) col = vec3(1.0, 0.95, 0.62);
    if (c.x == 10.0 && m == 3 && c.y != 13.0) col = vec3(0.86, 0.58, 0.12);
    if (m == 5) col = vec3(0.88, 0.62, 0.14);
  } else if (m == 4) {
    col = vec3(1.0, 0.82, 0.24);
    if (yt <= 3.0) col = vec3(1.0, 0.95, 0.62);
    if (yt >= 6.0) col = vec3(0.82, 0.55, 0.12);
  }
  float a = (m > 0 || borde) ? 1.0 : 0.0;
  if (luz) {
    col = vec3(1.0, 0.95, 0.75);
    a = 0.85;
  }
  a *= uPower * (1.0 - uAbre * uAbre);
  finalColor = vec4(col * a, a);
}
`,
  A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uSeed;
uniform float uProg;
${h}
${f}
void main() {
  vec2 p = vUV;
  float r = length(p);
  float a = atan(p.y, p.x);
  float k = uProg;
  float frente = 0.25 + 0.75 * sqrt(k);
  float rayos = pow(fbm(vec2(a * 4.5 + uSeed, r * 1.2 - k * 3.0)), 2.2) * 2.4;
  float cuerpo = (1.0 - smoothstep(frente * 0.55, frente, r)) * (0.45 + 0.55 * rayos);
  float onda = exp(-pow((r - frente) / 0.07, 2.0)) * (1.0 - k);
  float nucleo = exp(-r * r / (0.05 + 0.25 * k));
  vec3 col = mix(vec3(1.0, 0.7, 0.3), vec3(1.0, 0.92, 0.7), clamp(rayos * 0.6, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.99, 0.95), nucleo * (1.0 - k));
  float alfa = clamp(cuerpo * (1.0 - k * k) + onda * 0.8 + nucleo * (1.0 - k), 0.0, 1.0);
  alfa *= 1.0 - smoothstep(0.88, 1.0, r);
  finalColor = vec4(col * alfa, alfa);
}
`,
  j = {
    40: {
      radio: 22,
      sacude: 1.6
    },
    80: {
      radio: 32,
      sacude: 3
    },
    120: {
      radio: 44,
      sacude: 5.2
    }
  },
  M = {
    estallido: .45,
    cura: .9,
    disipa: .3
  },
  N = 17,
  P = 26,
  F = class {
    ctx;
    regla;
    caja = new O(k, `presente-caja`, {
      uPower: C(0),
      uAbre: C(0)
    });
    estallido = new O(A, `presente-estallido`, {
      uSeed: C(Math.random() * 30),
      uProg: C(0)
    });
    e = -1;
    ultimo = null;
    chispaAcc = 0;
    abierta = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, (t.caster.container.parent ?? e.fx.world).addChild(this.caja.mesh), e.fx.world.addChild(this.estallido.mesh)
    }
    update(e) {
      let t = this.regla;
      return t.fase === `carga` ? (this.levantar(t.t / .2), !1) : t.fase === `vuela` ? (this.volar(e), !1) : t.fin === `ahogo` || (this.e = this.e < 0 ? 0 : this.e + e, t.fin === `golpe` ? this.abrir(e) : this.disipar())
    }
    destroy() {
      this.caja.destroy(), this.estallido.destroy()
    }
    levantar(e) {
      let t = this.regla.caster,
        n = S(t),
        r = Math.min(1, Math.max(0, e));
      this.dibujarCaja(n.x, n.y - n.hh * 1.1, t.depthScale, .4 + .6 * r, .5 + .5 * r, -t.z + .004)
    }
    volar(e) {
      let t = this.regla,
        n = Math.hypot(t.pos.x - t.origen.x, t.pos.z - t.origen.z),
        i = r(t.pos.x, t.pos.z, this.ctx.fx.camX),
        a = Math.sin(Math.PI * Math.min(1, n / Math.max(1, t.alcance))) * 14,
        o = i.sy - (P + a) * i.scale;
      this.ultimo = {
        x: i.sx,
        y: o,
        s: i.scale
      }, this.dibujarCaja(i.sx, o, i.scale, 1, 1, -t.pos.z + .003), this.chispaAcc += e * 26;
      let s = m();
      for (; this.chispaAcc >= 1;) --this.chispaAcc, this.ctx.fx.particles.spawn({
        texture: s.spark,
        x: i.sx + x(-6, 6) * i.scale,
        y: o + x(-6, 6) * i.scale,
        vx: -t.dir.x * 30 * i.scale,
        vy: x(-10, 20) * i.scale,
        drag: 2,
        life: x(.3, .5),
        scaleFrom: .12 * i.scale,
        scaleTo: .02 * i.scale,
        alphaFrom: 1,
        alphaTo: 0,
        tint: x(0, 1) < .7 ? 16766842 : 16774360,
        blend: `add`,
        depthScale: i.scale
      })
    }
    abrir(e) {
      let t = this.regla,
        n = t.target,
        r = t.regalo;
      if (!n || !r || n.container.destroyed) return this.disipar();
      let i = S(n),
        a = n.depthScale;
      if (this.abierta || (this.abierta = !0, r.tipo === `estallido` && this.reventar(i.x, i.y, a, n.pos, j[r.poder])), r.tipo === `estallido`) {
        let e = Math.min(1, this.e / M.estallido),
          t = j[r.poder].radio * a * 1.15;
        this.estallido.ubicar(i.x, i.y, t, t, 0), this.estallido.uniforms.uProg = e;
        let o = Math.min(1, this.e / .12);
        return o < 1 ? this.dibujarCaja(i.x, i.y, a, 1 + o * .25, 1, -n.z + .004, o) : this.caja.hide(), e >= 1 && this.apagar()
      }
      let o = Math.min(1, this.e / M.cura),
        s = Math.min(1, this.e / .35);
      s < 1 ? this.dibujarCaja(i.x, i.y - i.hh * .2, a, 1 + s * .15, 1 - s * .3, -n.z + .004, s) : this.caja.hide(), this.chispaAcc += e * 40 * (1 - o);
      let c = m();
      for (; this.chispaAcc >= 1;) --this.chispaAcc, this.ctx.fx.particles.spawn({
        texture: c.glow,
        x: i.x + x(-i.hw, i.hw),
        y: i.y + i.hh * x(0, .9),
        vy: -x(30, 60) * a,
        drag: .8,
        life: x(.5, .8),
        scaleFrom: .1 * a,
        scaleTo: .03 * a,
        alphaFrom: .9,
        alphaTo: 0,
        tint: x(0, 1) < .6 ? 13169320 : 16773832,
        blend: `add`,
        depthScale: a
      });
      return o >= 1 && this.apagar()
    }
    disipar() {
      let e = this.ultimo,
        t = Math.min(1, this.e / M.disipa);
      return !e || t >= 1 ? this.apagar() : (this.dibujarCaja(e.x, e.y, e.s, 1, 1 - t, -this.regla.pos.z + .003, t * .8), !1)
    }
    dibujarCaja(e, t, n, r, i, a, o = 0) {
      let s = N * n * r;
      this.caja.ubicar(Math.round(e), Math.round(t), s, s, 0, a);
      let c = this.caja.uniforms;
      c.uPower = i, c.uAbre = o
    }
    reventar(e, t, n, i, a) {
      let o = m(),
        s = Math.round(a.radio * .7);
      for (let r = 0; r < s; r++) {
        let i = x(0, Math.PI * 2),
          s = x(.6, 1.2) * a.radio * 6 * n;
        this.ctx.fx.particles.spawn({
          texture: o.spark,
          x: e,
          y: t,
          vx: Math.cos(i) * s,
          vy: Math.sin(i) * s * .7,
          drag: 3.5,
          gravity: 120 * n,
          life: x(.35, .6),
          scaleFrom: .16 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: r % 3 == 0 ? 16777215 : 16764778,
          blend: `add`,
          depthScale: n
        })
      }
      let c = r(i.x, i.z, this.ctx.fx.camX);
      for (let e = 0; e < Math.round(a.radio * .35); e++) {
        let e = x(-Math.PI, 0),
          t = x(30, 80) * n;
        this.ctx.fx.smoke.spawn({
          texture: o.puff,
          x: c.sx + x(-8, 8) * n,
          y: c.sy,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .4,
          drag: 2,
          life: x(.4, .7),
          scaleFrom: .15 * n,
          scaleTo: .4 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: 14207144,
          rotation: x(0, 6.28),
          depthScale: n
        })
      }
      this.ctx.fx.shake(a.sacude, .18)
    }
    apagar() {
      return this.caja.hide(), this.estallido.hide(), !0
    }
  },
  I = [{
    chance: .4,
    regalo: {
      tipo: `estallido`,
      poder: 40
    }
  }, {
    chance: .3,
    regalo: {
      tipo: `estallido`,
      poder: 80
    }
  }, {
    chance: .1,
    regalo: {
      tipo: `estallido`,
      poder: 120
    }
  }, {
    chance: .2,
    regalo: {
      tipo: `cura`
    }
  }],
  L = {
    carga: .2,
    cura: 1 / 4,
    empuje: {
      40: 50,
      80: 90,
      120: 150
    }
  };

function R(e) {
  let t = 0;
  for (let n of I)
    if (t += n.chance, e < t) return n.regalo;
  return I[I.length - 1]?.regalo ?? {
    tipo: `cura`
  }
}

function z(e) {
  return e > 0 ? Math.max(1, Math.round(e * L.cura)) : 0
}
var B = {
    velocidad: 430,
    alcance: 190,
    radio: 12
  },
  V = class extends w {
    velocidad;
    alcance;
    radio;
    info;
    fase = `carga`;
    dir;
    origen;
    pos;
    regalo = null;
    target = null;
    fin = null;
    constructor(e, n, r, i) {
      super(e, n, r), this.velocidad = r.velocidad ?? B.velocidad, this.alcance = r.alcance ?? B.alcance, this.radio = r.radio ?? B.radio, this.dir = p(n.pos, i, t(n.direction)), this.origen = n.pos, this.pos = n.pos, this.info = {
        owner: n,
        move: r,
        pos: n.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, n.lockControl(!0), n.faceTowardWorld(i), n.playOnce(`Shoot`, `Attack`, `Charge`)
    }
    update(e) {
      return this.t += e, this.fase === `carga` ? this.cortadoEnElAviso ? this.terminar(`ahogo`, this.caster.pos) : (this.t >= L.carga && this.salir(), !1) : (this.fase === `vuela` && this.volar(e), this.fase === `fin`)
    }
    destroy() {
      super.destroy(), g(this.ctx).delete(this.info)
    }
    get vuelo() {
      return T(this.velocidad, this.alcance)
    }
    salir() {
      this.fase = `vuela`, this.t = 0, this.origen = {
        ...this.caster.pos
      }, this.pos = this.origen, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, g(this.ctx).add(this.info), this.liberar(), this.emitirFase(`vuela`, {
        en: this.origen
      })
    }
    volar(t) {
      let n = Math.max(0, this.t - t),
        r = a(this.ctx, this.caster).filter(t => e(`proyectil`, t.estado) > 0 && !t.isInvulnerable).map(s),
        o = D(this.origen, this.dir, this.velocidad, this.alcance, n, Math.min(this.t, this.vuelo), r, this.radio + i.bodyRadius);
      this.pos = o ? o.at : E(this.origen, this.dir, this.velocidad, this.alcance, this.t), this.info.pos = this.pos, o ? this.abrir(o.id) : this.t >= this.vuelo && this.terminar(`disipa`, this.pos)
    }
    abrir(e) {
      let t = R(o(this.ctx).siguiente());
      if (this.regalo = t, this.target = e, t.tipo === `cura`) {
        let t = e.heal(z(e.maxHp));
        t > 0 && u(this.ctx, {
          tipo: `cura`,
          a: e,
          cuanto: t
        }), this.terminar(`golpe`, this.pos, {
          a: e,
          dano: 0
        });
        return
      }
      let n = this.move,
        r = l(this.ctx, this.caster, e, {
          moveId: n.id,
          poder: t.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `proyectil`,
          knockback: L.empuje[t.poder]
        }, this.origen);
      this.terminar(`golpe`, this.pos, {
        a: e,
        dano: r?.dano ?? 0
      })
    }
    terminar(e, t, n = {}) {
      return this.fin = e, this.fase = `fin`, g(this.ctx).delete(this.info), this.liberar(), this.emitirFase(e, {
        en: t,
        ...n
      }), !0
    }
  };

function H(e, t, n, r, i) {
  let a = new V(e, t, n, b(e, t, n, r));
  return i?.(a), c(e).add(a), !0
}
var U = {
  ...n,
  cast: (e, t, n, r) => H(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .7,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new F(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, y(t, t.facing), d(t.move), _(t.move.radio ?? 12))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 12) + i.bodyRadius;
      return v(e, `proyectil`, e.caster.pos, y(e, e.toCursor), d(e.move), () => t)
    }
  }
};
export {
  U as
  default
};
