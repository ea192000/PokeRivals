import {
  $a as e,
  Mi as t,
  Ui as n,
  Vi as r,
  Xi as i,
  ja as a,
  l as o,
  uo as s
} from "/js/rules/regions.js";
import {
  $ as c,
  D as l,
  Dt as u,
  J as d,
  Q as f,
  gt as p,
  ht as m,
  l as h,
  n as g,
  o as _,
  vt as v,
  wt as ee,
  yt as y
} from "/js/game/curves.js";
import {
  _ as b,
  f as x,
  m as S,
  p as C,
  t as w,
  u as T
} from "/js/game/textures.js";
import {
  o as E,
  r as D
} from "/js/game/release.js";
import {
  o as O
} from "/js/game/indicator-shapes.js";
import {
  O as k,
  k as te
} from "/js/rules/rules.js";
import {
  n as A
} from "/js/game/visual-random.js";
import {
  n as j,
  r as M
} from "/js/game/shader-mesh.js";
import {
  t as N
} from "/js/effects/axis-quad.js";
import {
  g as P
} from "/js/effects/fire-blast-shared.js";
var F = 9305962,
  I = 16756874,
  L = {
    altura: 18,
    radio: 1.05,
    lazo: .8,
    corte: .5,
    anchoLazo: 12,
    tiembla: .34,
    temblor: .05,
    deshace: .3
  },
  R = {
    crema: [1, .96, .86],
    oro: [1, .78, .42],
    dolor: [.96, .42, .36]
  },
  z = [16773586, 16765066, 16757920],
  B = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uUnravel;
uniform float uAlpha;
uniform vec3 uCream;
uniform vec3 uGold;
uniform vec3 uPain;
uniform vec4 uColor;

${T}

void main() {
  // s: a lo largo (positivo adelante, la cola atrás), r: a lo ancho; en radios del nudo
  vec2 p = vUV;
  float t = uTime;
  // dos hebras que se enroscan una sobre la otra: dos lóbulos que giran alrededor del centro
  float ang = t * 13.0;
  float abre = 1.0 + uUnravel * 1.6;
  vec2 c1 = vec2(cos(ang), sin(ang)) * 0.42 * abre;
  vec2 c2 = -c1;
  float n = noise(p * 4.0 + uSeed + t * 3.0);
  float l1 = exp(-dot(p - c1, p - c1) * 4.5);
  float l2 = exp(-dot(p - c2, p - c2) * 4.5);
  float nucleo = exp(-dot(p, p) * 9.0) * (1.0 - uUnravel);
  // la cola: dos hebras finas que se trenzan hacia atrás y se apagan
  float atras = clamp(-p.x, 0.0, 2.2);
  float trenza = sin(atras * 5.0 - t * 16.0) * 0.32 * (1.0 - atras / 2.4);
  float h1 = exp(-pow((p.y - trenza) / 0.12, 2.0));
  float h2 = exp(-pow((p.y + trenza) / 0.12, 2.0));
  float cola = (h1 + h2) * step(p.x, 0.0) * (1.0 - smoothstep(0.4, 2.2, atras)) * 0.55;
  float dens = (l1 + l2) * (0.8 + 0.4 * n) + nucleo * 0.9 + cola;
  dens *= 1.0 - smoothstep(0.75, 1.0, length(p) / 2.4);
  dens *= 1.0 - uUnravel * 0.7;
  vec3 c = mix(uGold, uCream, clamp(l1 * 1.3 + nucleo, 0.0, 1.0));
  c = mix(c, uPain, clamp(l2 * 0.55 * (1.0 - l1), 0.0, 1.0));
  float alpha = clamp(dens, 0.0, 1.0) * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  V = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uLen;
uniform float uFlow;
uniform float uCut;
uniform float uAlpha;
uniform vec3 uCream;
uniform vec3 uGold;
uniform vec3 uPain;
uniform vec4 uColor;

${T}

void main() {
  // s: 0 en el lanzador, uLen en el tocado; r: a lo ancho (en medios anchos)
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float k = s / max(uLen, 1e-3);
  // dos hebras trenzadas que se enroscan lento y desparejo (ruido en la fase), más abiertas al medio
  float n = noise(vec2(s * 0.05 + uSeed, t * 0.8));
  float n2 = noise(vec2(s * 0.21 - t * 5.0 * uFlow, r * 1.7 + uSeed));
  float fase = s * 0.085 + n * 2.4 - t * 5.0 * uFlow;
  float onda = sin(fase) * 0.5 * sin(k * 3.14159);
  float h1 = exp(-pow((r - onda) / 0.34, 2.0)) * (0.55 + 0.6 * n2);
  float h2 = exp(-pow((r + onda) / 0.34, 2.0)) * (0.55 + 0.6 * (1.0 - n2));
  float halo = exp(-r * r * 2.2) * 0.28;
  // la vida que pasa: bultos de luz que corren del que tenía más al que tenía menos
  float pulsos = exp(-pow(fract(s * 0.018 - t * 2.4 * uFlow) - 0.5, 2.0) * 45.0) * exp(-r * r * 1.5);
  float puntas = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.92, 1.0, k));
  // el corte: el lazo se abre desde el medio y se deshilacha
  float medio = abs(k - 0.5) * 2.0;
  float corte = smoothstep(uCut - 0.08, uCut + 0.05, medio + (n2 - 0.5) * 0.15);
  float dens = ((h1 + h2) * 0.6 + halo + pulsos * 0.75) * puntas * corte * (1.0 - smoothstep(0.85, 1.0, abs(r)));
  vec3 c = mix(uGold, uCream, clamp(pulsos + h1 * 0.4, 0.0, 1.0));
  c = mix(c, uPain, clamp(h2 * (1.0 - pulsos) * 0.35, 0.0, 1.0));
  float alpha = clamp(dens, 0.0, 1.0) * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  H = {
    uCream: {
      value: new Float32Array(R.crema),
      type: `vec3<f32>`
    },
    uGold: {
      value: new Float32Array(R.oro),
      type: `vec3<f32>`
    },
    uPain: {
      value: new Float32Array(R.dolor),
      type: `vec3<f32>`
    }
  },
  U = () => new b({
    positions: new Float32Array(8),
    uvs: new Float32Array(8),
    indices: new Uint32Array([0, 1, 2, 0, 2, 3])
  }),
  W = class extends j {
    constructor() {
      super(U(), {
        fragment: B,
        name: `pain-split-knot`,
        uniforms: {
          uTime: M(0),
          uSeed: M(Math.random() * 40),
          uUnravel: M(0),
          uAlpha: M(1),
          ...H
        }
      })
    }
    draw(e, t, n, r, i) {
      let {
        x: a,
        y: o,
        ax: s,
        ay: c,
        acorte: l
      } = e;
      if (this.mesh.visible = i > .002, !this.mesh.visible) return;
      let u = N({
        cx: a,
        cy: o,
        axisX: s,
        axisY: c,
        unit: t,
        foreshorten: l
      }, -2.4, 1.2, 1.2, .55);
      this.geometry.positions = u.positions, this.geometry.uvs = u.uvs, Object.assign(this.u, {
        uTime: n,
        uUnravel: r,
        uAlpha: i
      })
    }
  },
  G = class extends j {
    constructor() {
      super(U(), {
        fragment: V,
        name: `pain-split-tether`,
        uniforms: {
          uTime: M(0),
          uSeed: M(Math.random() * 40),
          uLen: M(1),
          uFlow: M(1),
          uCut: M(0),
          uAlpha: M(1),
          ...H
        }
      })
    }
    draw(e, t, n, r, i, a, o) {
      let s = t.x - e.x,
        c = t.y - e.y,
        l = Math.hypot(s, c);
      if (this.mesh.visible = o > .002 && l > 2, !this.mesh.visible) return;
      let u = -c / l * n,
        d = s / l * n;
      this.geometry.positions = new Float32Array([e.x - u, e.y - d, t.x - u, t.y - d, t.x + u, t.y + d, e.x + u, e.y + d]), this.geometry.uvs = new Float32Array([0, -1, l, -1, l, 1, 0, 1]), Object.assign(this.u, {
        uTime: r,
        uLen: l,
        uFlow: i,
        uCut: a,
        uAlpha: o
      })
    }
  },
  K = class {
    ctx;
    regla;
    caster;
    knot = new W;
    tether = new G;
    time = 0;
    desdeFin = null;
    ultimo = null;
    tocado = null;
    flow = 1;
    temblando = !1;
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.tether.mesh), e.fx.world.addChild(this.knot.mesh), this.soltarOyente = v(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      this.time += e, this.desdeFin !== null && (this.desdeFin += e);
      let t = this.regla;
      if (t.fin === `ahogo`) return !0;
      let n = t.radio * L.radio * this.escala(t.pos);
      if (t.fase === `flight`) this.ultimo = this.pantalla(t.pos), this.knot.draw(this.ultimo, n, this.time, 0, 1), this.estela();
      else if (t.fase === `windup`) this.knot.hide();
      else if (this.ultimo && this.desdeFin !== null) {
        let e = Math.min(1, this.desdeFin / L.deshace);
        this.knot.draw(this.ultimo, n, this.time, _(e), 1 - e)
      }
      return this.tocado && this.dibujarLazo(), this.terminado()
    }
    destroy() {
      this.soltarOyente(), this.soltarTemblor(), this.knot.destroy(), this.tether.destroy()
    }
    terminado() {
      return this.regla.fase !== `done` || this.desdeFin === null ? !1 : this.desdeFin >= (this.tocado ? L.lazo : L.deshace)
    }
    alFase(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && (e.nombre === `golpe` ? (this.desdeFin = 0, this.tocado = e.a ?? null, this.dividio()) : e.nombre === `disipa` && (this.desdeFin = 0, this.deshilachar()))
    }
    escala(e) {
      return a(e.x, e.z, this.ctx.fx.camX).scale
    }
    pantalla(e) {
      let t = this.ctx.fx.camX,
        n = a(e.x, e.z, t),
        r = a(e.x + this.regla.dir.x, e.z + this.regla.dir.z, t),
        i = Math.hypot(r.sx - n.sx, r.sy - n.sy) || 1;
      return {
        x: n.sx,
        y: n.sy - L.altura * n.scale,
        ax: (r.sx - n.sx) / i,
        ay: (r.sy - n.sy) / i,
        acorte: i / n.scale
      }
    }
    estela() {
      if (!this.ultimo || Math.random() > .5) return;
      let e = this.escala(this.regla.pos);
      this.ctx.fx.particles.spawn({
        texture: w().glow,
        x: this.ultimo.x + (Math.random() - .5) * 6 * e,
        y: this.ultimo.y + (Math.random() - .5) * 6 * e,
        vx: -this.ultimo.ax * 30 * e,
        vy: -this.ultimo.ay * 30 * e,
        drag: 2,
        life: .25,
        scaleFrom: .09 * e,
        scaleTo: .02 * e,
        alphaFrom: .8,
        alphaTo: 0,
        tint: A(z),
        depthScale: e
      })
    }
    dividio() {
      let e = this.regla,
        t = this.tocado;
      if (!t) return;
      this.flow = e.antes.tocado >= e.antes.lanzador ? -1 : 1;
      let n = e.despues.lanzador - e.antes.lanzador,
        r = e.despues.tocado - e.antes.tocado;
      for (let [e, i] of [
          [this.caster, n],
          [t, r]
        ]) e.isAlive && (e.flashTint(16769712, .3), e.reproject(), i > 0 ? this.ctx.fx.floatingText(l(e), `+${i}`, F, e.depthScale * 1.1) : i < 0 && this.ctx.fx.floatingText(e.bodyScreenPoint, `${i}`, I, e.depthScale * 1.1));
      this.temblando = !0;
      let i = t.bodyScreenPoint,
        a = t.depthScale;
      this.ctx.fx.particles.burst(12, e => {
        let t = e / 12 * Math.PI * 2;
        return {
          texture: w().glow,
          x: i.x,
          y: i.y,
          vx: Math.cos(t) * 70 * a,
          vy: Math.sin(t) * 40 * a,
          drag: 3,
          life: .35,
          scaleFrom: .12 * a,
          scaleTo: .03 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: A(z),
          depthScale: a
        }
      })
    }
    dibujarLazo() {
      let e = this.tocado;
      if (!e || this.desdeFin === null) return;
      let t = this.desdeFin,
        n = _(h(t, 0, .08)),
        r = g(h(t, L.corte, L.lazo)),
        i = n * (1 - h(t, L.lazo - .12, L.lazo)),
        a = this.caster.bodyScreenPoint,
        o = e.bodyScreenPoint,
        s = L.anchoLazo * (this.caster.depthScale + e.depthScale) * .5;
      if (this.tether.draw(a, o, s, this.time, this.flow, r, i), this.temblando && t < L.tiembla) {
        let n = Math.sin(this.time * 90) * L.temblor * (1 - t / L.tiembla);
        for (let t of [this.caster, e]) t.isAlive && !t.isRetired && t.setSquash(1 - n * .5, 1 + n)
      } else this.soltarTemblor()
    }
    soltarTemblor() {
      if (this.temblando) {
        this.temblando = !1;
        for (let e of [this.caster, this.tocado]) e && !e.isRetired && e.setSquash(1, 1)
      }
    }
    deshilachar() {
      if (!this.ultimo) return;
      let e = this.escala(this.regla.pos),
        t = this.ultimo;
      this.ctx.fx.particles.burst(8, () => ({
        texture: w().glow,
        x: t.x,
        y: t.y,
        vx: (Math.random() - .5) * 60 * e,
        vy: (Math.random() - .5) * 40 * e,
        drag: 2.5,
        life: .3,
        scaleFrom: .08 * e,
        scaleTo: .02 * e,
        alphaFrom: .9,
        alphaTo: 0,
        tint: A(z),
        depthScale: e
      }))
    }
  },
  q = {
    carga: .26
  };

function J(e, t, n, r) {
  let i = Math.floor((Math.max(0, Math.floor(e)) + Math.max(0, Math.floor(n))) / 2);
  return {
    a: Math.min(Math.max(0, t), i),
    b: Math.min(Math.max(0, r), i)
  }
}
var Y = {
  ganancia: .2,
  margen: .75
};

function X(e, t, n, r) {
  let {
    a: i
  } = J(e, t, n, r);
  return i - e >= t * Y.ganancia
}
var Z = 16769712,
  ne = class {
    id = m();
    caster;
    move;
    radio;
    velocidad;
    alcance;
    dir;
    origen;
    pos;
    fase = `windup`;
    t = 0;
    maximo = 1;
    target = null;
    antes = {
      lanzador: 0,
      tocado: 0
    };
    despues = {
      lanzador: 0,
      tocado: 0
    };
    fin = null;
    ctx;
    info;
    hitsAtStart;
    liberado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 16, this.velocidad = n.velocidad ?? 300, this.alcance = x(n), this.dir = C(t.pos, r, i(t.direction)), this.origen = t.pos, this.pos = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`, `Charge`)
    }
    update(e) {
      return this.t += e, this.fase === `windup` ? this.updateCarga() : this.fase === `flight` && this.updateVuelo(), this.fase === `done`
    }
    destroy() {
      E(this.ctx).delete(this.info), this.liberar()
    }
    updateCarga() {
      !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.liberar(), this.terminar(`ahogo`)) : this.t >= q.carga && this.lanzar()
    }
    lanzar() {
      this.fase = `flight`, this.t = 0, this.origen = this.caster.pos, this.pos = this.origen, this.maximo = Math.max(1, t(this.origen, this.dir, this.alcance, e(this.ctx))), E(this.ctx).add(this.info), this.liberar(), this.emitirFase(`lanzo`)
    }
    updateVuelo() {
      let e = this.pos,
        t = u(this.origen, this.dir, this.velocidad, this.t, this.maximo),
        r = c(this.ctx, this.caster).filter(e => !e.isInvulnerable && e.isAlive && n(`proyectil`, e.estado) > 0).map(d),
        i = ee(e, t, r, this.radio, s.bodyRadius);
      this.pos = i ? i.at : t, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      };
      let a = Math.hypot(this.pos.x - this.origen.x, this.pos.z - this.origen.z);
      i ? this.dividir(i.id) : a >= this.maximo - 1e-6 && (E(this.ctx).delete(this.info), this.terminar(`disipa`))
    }
    dividir(e) {
      E(this.ctx).delete(this.info), this.target = e;
      let t = this.caster;
      if (this.antes = {
          lanzador: t.hp,
          tocado: e.hp
        }, t.isAlive) {
        let n = J(t.hp, t.maxHp, e.hp, e.maxHp);
        Q(t, n.a), Q(e, n.b)
      }
      this.despues = {
        lanzador: t.hp,
        tocado: e.hp
      }, this.terminar(`golpe`, e, this.antes.tocado - this.despues.tocado)
    }
    terminar(e, t, n) {
      this.fin = e, this.fase = `done`, this.emitirFase(e, t, n)
    }
    liberar() {
      this.liberado || (this.liberado = !0, D(this.caster))
    }
    emitirFase(e, t, n) {
      y(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.pos,
        dano: n
      })
    }
  };

function Q(e, t) {
  let n = t - e.hp;
  n < 0 ? e.takeStatusDamage(-n, Z) : n > 0 && e.heal(n)
}
var $ = (e, t, n, r, i) => {
    let a = new ne(e, t, n, te(e, t, n, r));
    return i?.(a), p(e).add(a), !0
  },
  re = {
    ...o,
    cast: (e, t, n, r) => $(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        self: n,
        player: r
      }) => t <= x(e) * Y.margen && X(n.hp, n.maxHp, r.hp, r.maxHp)
    },
    cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new K(e, t))),
    indicator: {
      draw(t, n) {
        let r = k(n, n.facing);
        t.arrow(n.caster.pos, r, P(n.caster.pos, r, x(n.move), e(n.ctx)), O(n.move.radio ?? 16))
      },
      wouldHit(t) {
        let i = k(t, t.toCursor),
          a = P(t.caster.pos, i, x(t.move), e(t.ctx));
        return f(t.ctx, t.caster).some(e => !e.isInvulnerable && n(`proyectil`, e.estado) > 0 && S(t.caster.pos, i, a, () => (t.move.radio ?? 16) + s.bodyRadius + r(e), e.pos))
      }
    }
  };
export {
  re as
  default
};
