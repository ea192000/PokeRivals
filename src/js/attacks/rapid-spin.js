// ea as PRdur: standard stage durations
import {
  $a as e,
  H as t,
  Pi as n,
  Vi as r,
  Xi as i,
  ja as a,
  no as o,
  uo as s,
  zi as c,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as l,
  S as u,
  Y as d,
  gt as f,
  t as p,
  v as m,
  vt as h
} from "/js/game/curves.js";
import {
  n as g,
  p as _,
  t as v,
  u as y
} from "/js/game/textures.js";
import {
  r as b
} from "/js/game/release.js";
import {
  l as x
} from "/js/game/indicator-shapes.js";
import {
  t as S
} from "/js/game/earthquake-palette.js";
import {
  t as C
} from "/js/rules/phase-rule.js";
import {
  n as w,
  t as T
} from "/js/effects/oriented-piece.js";
import {
  t as E
} from "/js/effects/floor-traps.js";
var D = {
  carga: n.instantaneo,
  giro: .3,
  radio: 46,
  paso: 26,
  empuje: 36,
  aturdimiento: .22,
  recuperaGolpe: .12,
  recuperaFallo: .16,
  subida: {
    stat: `velocidad`,
    etapas: 1,
    // Stage rebalance: standard low duration (it was the 10 s default)
    segundos: PRdur.baja
  }
};

function O(e, t, n) {
  return c(e, n) <= t
}

function k(e, t, n, r) {
  let i = Math.max(0, Math.min(1, r)),
    a = 1 - (1 - i) * (1 - i);
  return {
    x: e.x + t.x * n * a,
    z: e.z + t.z * n * a
  }
}
var A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSpin;
uniform float uHalf;
uniform float uPower;

const vec3 AMBER = vec3(0.86, 0.48, 0.14);
const vec3 GOLD = vec3(1.00, 0.84, 0.46);
const vec3 HOT = vec3(1.00, 0.97, 0.86);
const vec3 WHITE = vec3(1.0, 1.0, 1.0);
${y}
${g}

void main() {
  vec2 p = vUV;
  // solo la mitad que le toca: la de atrás (arriba en pantalla) o la de adelante
  float lado = smoothstep(-0.06, 0.06, p.y * uHalf);
  float rho = length(p);
  float th = atan(p.y, p.x);
  float anillo = smoothstep(0.22, 0.42, rho) * (1.0 - smoothstep(0.92, 1.05, rho));
  // the arms curve back from the way they spin
  float brazo = fract(th * 3.0 / 6.28318 + uSpin - rho * 0.55 + uSeed);
  float n = fbm(vec2(th * 2.0 - uTime * 6.0, rho * 6.0 + uSeed));
  float d = (brazo - 0.5);
  float cinta = exp(-d * d / (0.006 + 0.004 * n));
  // la cinta se afina hacia su cola (barre por distancia, no una banda pareja)
  float cola = smoothstep(0.0, 0.5, fract(th * 3.0 / 6.28318 + uSpin * 0.97 + 0.3));
  float dens = cinta * anillo * (0.55 + 0.45 * cola) * uPower;
  float filo = exp(-d * d / 0.0006) * anillo * uPower;
  vec3 col = mix(AMBER, GOLD, smoothstep(0.1, 0.6, dens + 0.3 * n));
  col = mix(col, HOT, smoothstep(0.5, 0.9, dens));
  col = mix(col, WHITE, clamp(filo * 0.7, 0.0, 1.0));
  float a = clamp(dens * 1.25 + filo * 0.4, 0.0, 1.0) * lado * mix(1.0, 0.7, step(0.0, uHalf));
  float border = 1.0 - smoothstep(1.08, 1.18, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`,
  j = class extends T {
    constructor(e) {
      super(A, `rapid-spin-ribbons`, {
        uSpin: 0,
        uHalf: e,
        uPower: 0
      })
    }
  },
  M = {
    vueltas: 7,
    alturas: [.1, .6, 1.2],
    anchos: [1, .85, .65],
    achatado: .55,
    uv: 1.2,
    fade: .18
  },
  N = class {
    ctx;
    regla;
    caster;
    mitades = [];
    pendientes = [];
    soltarOyente;
    time = 0;
    giroDesde = -1;
    finDesde = -1;
    spin = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, M.alturas.forEach((t, n) => {
        let r = M.anchos[n] ?? 1,
          i = new j(-1),
          a = new j(1);
        e.fx.behind.addChild(i.mesh), e.fx.world.addChild(a.mesh), this.mitades.push({
          pieza: i,
          altura: t,
          ancho: r
        }, {
          pieza: a,
          altura: t,
          ancho: r
        })
      }), this.soltarOyente = h(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          ...e.en ? {
            en: e.en
          } : {}
        })
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.en);
      (t.fase === `recupera` || t.fase === `fin`) && this.giroDesde >= 0 && this.finDesde < 0 && (this.finDesde = this.time), t.fase === `giro` && this.caster.applyProjection(this.ctx.fx.camX), this.spin += e * M.vueltas * (t.fase === `giro` ? 1 : .6);
      let n = 0,
        r = 0;
      if (t.fase === `carga`) r = .8, n = 1;
      else if (this.giroDesde >= 0) {
        let i = this.finDesde < 0 ? 0 : p((this.time - this.finDesde) / M.fade);
        r = 1, n = (1 - i) * (1 - i), t.fase === `giro` && this.remolino(e)
      }
      return this.dibujar(n, r), t.fase === `fin` && this.soltarOyente(), t.fase === `fin` && (this.finDesde < 0 || this.time - this.finDesde >= M.fade)
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.mitades) e.pieza.destroy()
    }
    alFase(e, t) {
      e === `giro` ? this.giroDesde = this.time : e === `barre` && t ? this.barrer(t) : e === `suelta` ? this.chasquido() : e === `golpe` && t && this.despide(t)
    }
    dibujar(e, t) {
      if (!this.caster.isAlive || e <= 0) {
        for (let e of this.mitades) e.pieza.hide();
        return
      }
      let n = a(this.caster.x, this.caster.z, this.ctx.fx.camX),
        r = n.scale,
        i = w(this.caster),
        o = this.regla.radio * r;
      for (let a of this.mitades) {
        let s = n.sy - i * a.altura * r,
          c = a.ancho;
        a.pieza.dibujar({
          cx: n.sx,
          cy: s,
          ax: 1,
          ay: 0,
          halfAlong: o * c * M.uv,
          halfAcross: o * c * M.uv * M.achatado,
          uv: M.uv
        }, this.time, e);
        let l = a.pieza.uni;
        l.uSpin = this.spin * (a.altura > 1 ? -1 : 1), l.uPower = t
      }
    }
    remolino(t) {
      let n = Math.max(1, Math.round(t * 110)),
        r = a(this.caster.x, this.caster.z, this.ctx.fx.camX),
        i = r.scale,
        o = S(e(this.ctx)),
        s = v();
      for (let e = 0; e < n; e++) {
        let e = Math.random() * Math.PI * 2,
          t = this.regla.radio * (.55 + Math.random() * .5) * i,
          n = (120 + Math.random() * 80) * i;
        this.ctx.fx.smoke.spawn({
          texture: s.puff,
          x: r.sx + Math.cos(e) * t,
          y: r.sy + Math.sin(e) * t * M.achatado,
          vx: -Math.sin(e) * n + Math.cos(e) * 40 * i,
          vy: Math.cos(e) * n * M.achatado - 14 * i,
          drag: 2.6,
          life: .35 + Math.random() * .25,
          scaleFrom: .16 * i,
          scaleTo: .46 * i,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? o.dust : o.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: 4,
          depthScale: i
        })
      }
    }
    barrer(t) {
      let n = a(t.x, t.z, this.ctx.fx.camX),
        r = n.scale,
        i = S(e(this.ctx)),
        o = v(),
        s = (this.regla.barridas.find(e => e.centro.x === t.x && e.centro.z === t.z)?.radio ?? 60) * r;
      this.ctx.fx.smoke.burst(22, e => {
        let t = e / 22 * Math.PI * 2 + Math.random() * .3,
          a = s * Math.random() * .8,
          c = (160 + Math.random() * 140) * r;
        return {
          texture: o.puff,
          x: n.sx + Math.cos(t) * a,
          y: n.sy + Math.sin(t) * a * M.achatado,
          vx: (Math.cos(t) - Math.sin(t) * .8) * c,
          vy: (Math.sin(t) + Math.cos(t) * .8) * c * M.achatado - 20 * r,
          drag: 2.2,
          life: .5 + Math.random() * .3,
          scaleFrom: .16 * r,
          scaleTo: .5 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? i.dust : i.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: 3,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          t = (240 + Math.random() * 160) * r;
        return {
          texture: o.streak,
          x: n.sx + Math.cos(e) * s * .3,
          y: n.sy + Math.sin(e) * s * .3 * M.achatado - 6 * r,
          vx: (Math.cos(e) - Math.sin(e)) * t,
          vy: (Math.sin(e) + Math.cos(e)) * t * M.achatado,
          drag: 3,
          life: .22,
          scaleFrom: .36 * r,
          scaleTo: .08 * r,
          alphaFrom: .8,
          alphaTo: 0,
          tint: 16773577,
          faceVelocity: !0,
          stretch: 3,
          depthScale: r
        }
      })
    }
    chasquido() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = v();
      this.ctx.fx.particles.burst(12, r => {
        let i = r / 12 * Math.PI * 2,
          a = (180 + Math.random() * 100) * t;
        return {
          texture: n.streak,
          x: e.x,
          y: e.y - 6 * t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * M.achatado,
          drag: 3.5,
          life: .2,
          scaleFrom: .3 * t,
          scaleTo: .06 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: 16766067,
          faceVelocity: !0,
          stretch: 2.5,
          depthScale: t
        }
      })
    }
    despide(e) {
      let t = a(e.x, e.z, this.ctx.fx.camX),
        n = a(this.caster.x, this.caster.z, this.ctx.fx.camX),
        r = t.scale,
        i = t.sy - w(this.caster) * .7 * r,
        o = Math.atan2(t.sy - n.sy, t.sx - n.sx),
        s = v();
      this.ctx.fx.shake(4, .14), this.ctx.fx.particles.spawn({
        texture: s.glow,
        x: t.sx,
        y: i,
        life: .16,
        scaleFrom: .4 * r,
        scaleTo: 1 * r,
        alphaFrom: .6,
        alphaTo: 0,
        tint: 16774358,
        blend: `add`,
        depthScale: r
      }), this.ctx.fx.particles.burst(14, () => {
        let e = o + (Math.random() - .5) * 1.8,
          n = (200 + Math.random() * 220) * r;
        return {
          texture: s.streak,
          x: t.sx,
          y: i,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .7,
          drag: 4,
          life: .18 + Math.random() * .1,
          scaleFrom: .36 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? 16773577 : 16766067,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        }
      })
    }
  },
  P = [`Rotate`, `Twirl`],
  F = class extends C {
    fase = `carga`;
    dir;
    origen;
    k = 0;
    conecto = !1;
    subio = !1;
    barridas = [];
    tocados = new Set;
    recuperaHasta = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.dir = _(t.pos, r, i(t.direction)), this.origen = t.pos, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(...P)
    }
    get radio() {
      return this.move.radio ?? D.radio
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.t >= D.carga && this.empezar(), !1);
        case `giro`:
          return this.girar(), !1;
        case `recupera`:
          return this.t >= this.recuperaHasta && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      b(this.caster)
    }
    empezar() {
      this.fase = `giro`, this.t = 0, this.origen = this.caster.pos, this.emitirFase(`giro`), this.limpiar()
    }
    limpiar() {
      let e = new Set(l(this.ctx, this.caster));
      E(t => {
        if (!e.has(t.caster)) return !1;
        for (let e of t.zonas) this.barridas.push({
          centro: e.centro,
          radio: e.radio
        }), this.emitirFase(`barre`, {
          en: e.centro
        });
        return !0
      }), this.caster.desenraizar() && this.emitirFase(`suelta`, {
        a: this.caster
      })
    }
    girar() {
      if (!this.caster.isAlive) {
        this.terminarGiro();
        return
      }
      this.k = Math.min(1, this.t / D.giro);
      let t = k(this.origen, this.dir, D.paso, this.k),
        n = o(e(this.ctx), this.caster.pos, t, s.bodyRadius);
      this.caster.x = n.x, this.caster.z = n.z, this.seguirGirando();
      for (let e of d(this.ctx, this.caster)) {
        if (this.tocados.has(e.id) || !O(n, this.radio + s.bodyRadius + r(e), e.pos)) continue;
        this.tocados.add(e.id);
        let t = m(this.ctx, this.caster, e.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: D.empuje,
          stun: D.aturdimiento
        }, n);
        t && t.dano > 0 && !this.subio && (this.subio = !0, u(this.ctx, this.caster, D.subida.stat, D.subida.etapas, D.subida.segundos)), t && !t.bloqueado && !t.fallo && (this.conecto = !0), this.emitirFase(`golpe`, {
          a: e.id,
          en: e.pos,
          dano: t?.dano ?? 0
        })
      }
      this.k >= 1 && this.terminarGiro()
    }
    seguirGirando() {
      let e = P.find(e => this.caster.animNames.includes(e));
      e ? this.caster.currentAnim !== e && this.caster.playOnce(e) : this.caster.canTurn && !this.caster.isTurning && this.caster.playOnce(...P)
    }
    terminarGiro() {
      this.conecto || this.emitirFase(`fallo`, {
        en: this.caster.pos
      }), this.fase = `recupera`, this.recuperaHasta = this.t + (this.conecto ? D.recuperaGolpe : D.recuperaFallo)
    }
  },
  I = (e, t, n, r, i) => {
    let a = new F(e, t, n, r);
    return i?.(a), f(e).add(a), !0
  },
  L = {
    ...t,
    cast: (e, t, n, r) => I(e, t, n, r),
    bot: {
      wants: (e, {
        self: t,
        d: n,
        player: i
      }) => t.isRooted || n <= (e.radio ?? D.radio) + D.paso + s.bodyRadius + r(i)
    },
    cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new N(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        let i = (n.radio ?? D.radio) + s.bodyRadius;
        e.flatLane(t.pos, r, D.paso, i), e.target(k(t.pos, r, D.paso, 1), r, i, {
          gap: 0,
          fill: .2
        })
      },
      wouldHit(e) {
        let t = (e.move.radio ?? D.radio) + s.bodyRadius;
        return x(e, `melee`).some(n => [0, .5, 1].some(i => O(k(e.caster.pos, e.toCursor, D.paso, i), t + r(n), n.pos)))
      }
    }
  };
export {
  L as
  default
};
