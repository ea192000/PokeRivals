import {
  _ as e,
  d as t,
  ea as n,
  f as r,
  g as i,
  m as a,
  p as o,
  u as s
} from "/js/rules/regions.js";
import {
  gt as c,
  ht as l,
  o as u,
  vt as d,
  yt as f
} from "/js/game/curves.js";
import {
  _ as p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  u as g
} from "/js/game/indicator-shapes.js";
import {
  n as _
} from "/js/game/visual-random.js";
import {
  n as v,
  r as y
} from "/js/game/shader-mesh.js";
import { n as b, r as x } from "/js/effects/boost-text.js";
var S = 16734780,
  C = {
    vida: .3,
    vidaFinal: .48,
    radio: 1.3,
    radioFinal: 2,
    aplasta: {
      y: .9,
      x: 1.1,
      yFinal: .82,
      xFinal: 1.2
    },
    vuelve: .12,
    sacude: [.6, 3.4]
  },
  w = {
    frio: [1, .95, .86],
    caliente: [1, .36, .2]
  },
  T = [14273974, 13221026, 15129800],
  E = [16738877, 16751178, 16765562],
  D = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAge;
uniform float uHeat;
uniform float uAlpha;
uniform vec3 uCool;
uniform vec3 uHot;
uniform vec4 uColor;

${h}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.11 + vec2(1.7, 6.3)) + 0.15 * noise(p * 4.3 + vec2(9.1, 3.4));
}

void main() {
  // radios (-1..1), achatado: el golpe del tambor empuja el aire hacia los costados
  vec2 p = vUV;
  float d = length(p);
  float a = atan(p.y, p.x);
  float k = clamp(uAge, 0.0, 1.0);
  float frente = mix(0.18, 0.92, 1.0 - pow(1.0 - k, 3.0));
  float grosor = mix(0.38, 0.2, k);
  // el frente se rompe en bocanadas de aire (nunca un anillo: lo cortan el ruido y los costados)
  float ruido = fbm(vec2(a * 2.4 + uSeed, d * 4.0 - uTime * 3.0));
  float bocanadas = smoothstep(0.2, 0.7, ruido);
  float costados = 0.45 + 0.55 * abs(cos(a));
  float capa = exp(-pow((d - frente + (ruido - 0.5) * 0.18) / grosor, 2.0));
  float velo = exp(-d * d * 5.0) * (1.0 - k) * 0.35;
  float dens = (capa * bocanadas * costados + velo) * (1.0 - k) * (1.0 - smoothstep(0.85, 1.0, d));
  vec3 c = mix(uCool, uHot, clamp(uHeat + capa * 0.2 * uHeat, 0.0, 1.0));
  float alpha = clamp(dens * 1.9, 0.0, 1.0) * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  O = class extends v {
    edad = 1;
    vida = C.vida;
    radio = 1;
    calor = 0;
    constructor() {
      super(new p({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: D,
        name: `belly-drum-shell`,
        uniforms: {
          uTime: y(0),
          uSeed: y(Math.random() * 40),
          uAge: y(1),
          uHeat: y(0),
          uAlpha: y(1),
          uCool: {
            value: new Float32Array(w.frio),
            type: `vec3<f32>`
          },
          uHot: {
            value: new Float32Array(w.caliente),
            type: `vec3<f32>`
          }
        }
      })
    }
    get viva() {
      return this.edad < 1
    }
    avanzar(e, t, n, r) {
      if (this.edad = Math.min(1, this.edad + e / this.vida), this.mesh.visible = this.viva, !this.viva) return;
      let i = this.radio,
        a = this.radio * .62;
      this.geometry.positions = new Float32Array([t - i, n - a, t + i, n - a, t + i, n + a, t - i, n + a]), Object.assign(this.u, {
        uTime: r,
        uAge: this.edad,
        uHeat: this.calor,
        uAlpha: 1
      })
    }
  },
  k = class {
    ctx;
    regla;
    caster;
    shells = [];
    golpes = 0;
    desdeGolpe = 1;
    final = !1;
    furia = 0;
    t = 0;
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      for (let t = 0; t < 3; t++) {
        let t = new O;
        this.shells.push(t), e.fx.behind.addChild(t.mesh)
      }
      this.soltarOyente = d(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (this.t += e, this.caster.isRetired) return !0;
      let t = this.caster.bodyScreenPoint;
      for (let n of this.shells) n.avanzar(e, t.x, t.y, this.t);
      this.desdeGolpe += e, !this.regla.aborted && this.caster.isAlive && this.aplastar(), this.furia > 0 && this.emitirFuria(e);
      let n = this.shells.every(e => !e.viva) && this.furia <= 0;
      return this.regla.released && n
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.shells) e.destroy();
      this.caster.isRetired || this.caster.setSquash(1, 1)
    }
    alFase(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && (e.nombre === `golpe` ? this.golpe(!1) : e.nombre === `sube` ? this.subio(e.dano ?? 0) : e.nombre === `corta` && !this.caster.isRetired && this.caster.setSquash(1, 1))
    }
    size() {
      let e = this.caster.depthScale;
      return {
        h: Math.max(24 * e, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y)),
        s: e
      }
    }
    golpe(e) {
      this.golpes += 1, this.desdeGolpe = 0, this.final = e;
      let t = this.size(),
        n = e ? 1 : Math.min(.85, .3 + .55 * (this.golpes - 1) / r.golpes.length),
        i = this.shells.find(e => !e.viva) ?? this.shells.reduce((e, t) => t.edad > e.edad ? t : e);
      i.edad = 0, i.vida = e ? C.vidaFinal : C.vida, i.radio = t.h * (e ? C.radioFinal : C.radio * (.8 + .2 * n)), i.calor = n;
      let a = e ? 1 : this.golpes / (r.golpes.length + 1),
        [o, s] = C.sacude;
      this.ctx.fx.shake((o + (s - o) * a * a) * t.s, e ? .22 : .08), this.polvo(t, e ? 16 : 7)
    }
    subio(e) {
      if (!this.caster.isAlive) return;
      this.golpe(!0);
      let t = this.size();
      e > 0 && this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `-${e}`, S, t.s * 1.1), this.regla.subio > 0 && (b(this.ctx, this.caster, [{
        stat: `ataque`,
        etapas: this.regla.subio
      }]), this.furia = .42)
    }
    aplastar() {
      let e = 1 - u(Math.min(1, this.desdeGolpe / C.vuelve)),
        t = C.aplasta,
        n = 1 + ((this.final ? t.yFinal : t.y) - 1) * e,
        r = 1 + ((this.final ? t.xFinal : t.x) - 1) * e;
      this.caster.setSquash(n, r)
    }
    polvo(e, t) {
      let n = m(),
        r = this.caster.feetScreenPoint;
      this.ctx.fx.smoke.burst(t, t => {
        let i = t % 2 == 0 ? -1 : 1;
        return {
          texture: n.puff,
          x: r.x + i * e.h * .25,
          y: r.y,
          vx: i * (40 + Math.random() * 50) * e.s,
          vy: -(6 + Math.random() * 14) * e.s,
          drag: 3,
          life: .35 + Math.random() * .2,
          scaleFrom: .2 * e.s,
          scaleTo: .42 * e.s,
          alphaFrom: .65,
          alphaTo: 0,
          tint: _(T),
          depthScale: e.s
        }
      })
    }
    emitirFuria(e) {
      this.furia -= e;
      let t = m(),
        n = this.size(),
        r = this.caster.feetScreenPoint;
      for (let e of [-1, 1]) this.ctx.fx.particles.spawn({
        texture: t.streak,
        x: r.x + e * (.32 + Math.random() * .18) * n.h,
        y: r.y - Math.random() * n.h * .5,
        vx: 0,
        vy: -(90 + Math.random() * 70) * n.s,
        drag: 1.5,
        life: .28 + Math.random() * .15,
        scaleFrom: .22 * n.s,
        scaleTo: .06 * n.s,
        alphaFrom: .85,
        alphaTo: 0,
        tint: _(E),
        faceVelocity: !0,
        stretch: 1.8,
        depthScale: n.s
      })
    }
  },
  A = 16734780,
  j = class {
    id = l();
    caster;
    move;
    t = 0;
    applied = !1;
    aborted = !1;
    released = !1;
    pagado = 0;
    subio = 0;
    ctx;
    hitsAtStart;
    golpe = 0;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.playOnce(`Pose`, `Charge`, `Attack`)
    }
    update(e) {
      return this.t += e, this.caster.isRetired ? !0 : (!this.applied && !this.aborted && this.redoble(), this.applied && this.t >= r.baile.total && this.soltar(), this.released)
    }
    destroy() {
      this.soltar()
    }
    redoble() {
      if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) this.aborted = !0, this.soltar(), this.avisar(`corta`);
      else {
        for (; this.golpe < r.golpes.length && this.t >= (r.golpes[this.golpe] ?? 1 / 0);) this.golpe += 1, this.avisar(`golpe`);
        this.t >= r.baile.aviso && this.subir()
      }
    }
    subir() {
      this.applied = !0;
      let r = this.caster;
      // Direct changeStat (Ji has no ceiling arg on older calls): still notify herbs via __PR_TRAS_ETAPA
      r.isAlive && e(r.hp, r.maxHp, r.stageOf(t.stat)) && (this.pagado = r.takeStatusDamage(a(r.maxHp), A), this.subio = r.isAlive ? r.changeStat(t.stat, t.etapas, void 0, n.max) : 0, this.subio > 0 && (i(r), window.__PR_TRAS_ETAPA ? window.__PR_TRAS_ETAPA(this.ctx, r, t.stat, this.subio) : f(this.ctx, {
        tipo: `etapa`,
        a: r,
        stat: t.stat,
        cambio: this.subio
      }))), this.avisar(`sube`, this.pagado)
    }
    soltar() {
      this.released || (this.released = !0, !this.caster.isRetired && this.caster.isAlive && this.caster.lockControl(!1))
    }
    avisar(e, t) {
      f(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        dano: t
      })
    }
  },
  M = (n, r, i, a, o) => {
    if (!e(r.hp, r.maxHp, r.stageOf(t.stat))) return r.hp <= r.maxHp / 2 && f(n, {
      tipo: `cartel`,
      a: r,
      cual: `falla`
    }), !1;
    let s = new j(n, r, i);
    return o?.(s), c(n).add(s), !0
  },
  N = {
    ...s,
    cast: (e, t, n, r) => M(e, t, n, r),
    bot: {
      wants: (e, {
        d: n,
        self: r
      }) => o(n, r.hp, r.maxHp, r.stageOf(t.stat))
    },
    cast: (e, r, i, a) => {
      let o = M(e, r, i, a, t => e.fx.add(new k(e, t)));
      return !o && r.stageOf(t.stat) >= n.max && x(e, r), o
    },
    indicator: g(1.5, e => e.caster.hp > e.caster.maxHp / 2 && e.caster.stageOf(t.stat) < n.max)
  };
export {
  N as
  default
};
