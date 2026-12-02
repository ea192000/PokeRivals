import {
  $a as e,
  V as t,
  Vi as n,
  Xi as r,
  ja as i,
  no as a,
  uo as o
} from "/js/rules/regions.js";
import {
  Y as s,
  gt as c,
  o as l,
  t as u,
  v as d
} from "/js/game/curves.js";
import {
  p as f,
  t as p,
  u as m
} from "/js/game/textures.js";
import {
  r as h
} from "/js/game/release.js";
import {
  K as g
} from "/js/game/index.js";
import {
  a as _
} from "/js/game/stream.js";
import {
  l as v
} from "/js/game/indicator-shapes.js";
import {
  i as y,
  n as b,
  r as x
} from "/js/game/shader-mesh.js";
import {
  i as S
} from "/js/effects/beam-shared.js";
import {
  t as C
} from "/js/effects/superpower-shapes.js";
import {
  n as w
} from "/js/effects/superpower-art.js";
import {
  t as T
} from "/js/rules/rule-visual.js";
import {
  t as E
} from "/js/rules/phase-rule.js";
import {
  m as D,
  u as O,
  y as k
} from "/js/effects/johto-fight.js";
var A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHead;
uniform float uLargo;
uniform float uGrosor;
uniform float uAlpha;
uniform float uLado;
uniform float uFuerza;
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;

${m}
${w}

const float TAU = 6.2831853;

void main() {
  vec2 p = vUV;
  float r = length(p);
  float ang = atan(p.y, p.x);
  // cuánto queda detrás de la cabeza, en el sentido del giro (ángulos crecientes)
  float rel = mod(uHead - ang + TAU * 4.0, TAU);
  float dentro = 1.0 - smoothstep(uLargo * 0.8, uLargo, rel);
  float cola = exp(-rel * 1.6 / max(uLargo, 0.3));
  float n = noise(vec2(rel * 5.0 - uTime * 14.0 + uSeed, r * 7.0)) * 0.6 + noise(vec2(rel * 13.0 - uTime * 22.0, r * 15.0 + uSeed)) * 0.4;
  // la banda: maciza en el centro y con caída suave al borde; gruesa cerca del pie, fina en la cola
  float ancho = uGrosor * mix(0.3, 1.0, cola) * (0.85 + 0.3 * n);
  float d = abs(r - 1.0 + (n - 0.5) * 0.06 * (1.0 - cola));
  float banda = 1.0 - smoothstep(ancho * 0.3, ancho, d);
  float nucleo = (1.0 - smoothstep(0.0, ancho * 0.35, d)) * cola;
  // vetas a lo largo del giro (la velocidad), más marcadas en la cola
  float vetas = smoothstep(0.35, 0.75, noise(vec2(rel * 3.0 - uTime * 9.0, (r - 1.0) * 40.0 + uSeed)));
  float cuerpo = banda * dentro * mix(0.6 + 0.4 * vetas, 1.0, cola);
  // el pie: una masa caliente en la cabeza, un poco más afuera (la pierna estirada)
  float pie = (1.0 - smoothstep(0.0, 0.45, rel)) * (1.0 - smoothstep(0.0, uGrosor * 1.8, abs(r - 1.04)));
  float a = clamp(cuerpo * (0.55 + 0.45 * cola) + pie, 0.0, 1.0);
  // mitad de atrás (arriba en pantalla) o de adelante, con fundido a los costados
  a *= smoothstep(-0.18, 0.18, p.y * uLado);
  vec3 col = kiRamp(clamp(0.42 + 0.35 * cola + 0.25 * nucleo + 0.35 * pie * uFuerza + 0.1 * n, 0.0, 1.0));
  // la cola se enfría al rojo del golpe de Lucha antes de apagarse
  col = mix(col, vec3(0.78, 0.14, 0.06), (1.0 - cola) * 0.5 * banda);
  a *= (1.0 - smoothstep(1.28, 1.43, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  j = 1.45,
  M = class extends b {
    constructor(e, t = Math.random() * 50) {
      super(y({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: A,
        name: `kick-arc`,
        grupo: `kickArcUniforms`,
        uniforms: {
          uHead: x(0),
          uLargo: x(1),
          uGrosor: x(.1),
          uAlpha: x(1),
          uLado: x(e),
          uFuerza: x(0),
          uTime: x(0),
          uSeed: x(t)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .003 && e.rx > .5;
      if (this.mesh.visible = t, !t) return;
      let n = j,
        r = e.x - e.rx * n,
        i = e.x + e.rx * n,
        a = e.y - e.ry * n,
        o = e.y + e.ry * n;
      this.geometry.positions = new Float32Array([r, a, i, a, i, o, r, o]), this.geometry.uvs = new Float32Array([-1.45, -1.45, n, -1.45, n, n, -1.45, n]);
      let s = this.u;
      s.uHead = e.head, s.uLargo = e.largo, s.uGrosor = e.grosor, s.uFuerza = e.fuerza, s.uTime = e.time, s.uAlpha = e.alpha
    }
  },
  N = [{
    altura: .28,
    grosor: .15,
    vuelta: 3,
    fuerza: .3,
    sacudida: 1.6,
    chispas: 9
  }, {
    altura: .46,
    grosor: .21,
    vuelta: 3.8,
    fuerza: .6,
    sacudida: 2.6,
    chispas: 13
  }, {
    altura: .62,
    grosor: .28,
    vuelta: 4.8,
    fuerza: 1,
    sacudida: 5.5,
    chispas: 22
  }],
  P = {
    llega: .05,
    apaga: .2
  },
  F = 14231066,
  I = 14271392,
  L = class extends T {
    host;
    barridas = [];
    vistas = 0;
    finEn = null;
    lastDs = 1;
    polvoAcc = 0;
    constructor(e, t) {
      super(e, t), this.host = t.caster.container.parent ?? e.fx.world;
      for (let e = 0; e < O.patadas.length; e++) {
        let t = this.pieza(new M(-1)),
          n = this.pieza(new M(1));
        this.host.addChild(t.mesh, n.mesh), this.barridas.push({
          i: e,
          desde: -1,
          atras: t,
          adelante: n
        })
      }
      this.caster.flashTint(16767392, O.carga + O.intervalo * 3)
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    alFase(e) {
      e.nombre === `patada` && e.a ? this.golpe(e.a, this.regla.hechas, (e.dano ?? 0) > 0) : e.nombre === `vacia` && e.en ? this.soplo(e.en, this.regla.hechas) : e.nombre === `ahogo` && (this.finEn = this.time)
    }
    dibujar(e) {
      for (; this.vistas < this.regla.hechas && this.vistas < this.barridas.length;) {
        let e = this.barridas[this.vistas];
        e && (e.desde = this.time), this.vistas += 1
      }
      this.regla.fase === `carga` && this.remolinoDeCarga(e);
      let t = !1;
      for (let e of this.barridas) t = this.dibujarBarrida(e) || t;
      return this.finEn === null && this.regla.fase === `fin` && (this.finEn = this.time), this.finEn !== null && !t
    }
    dibujarBarrida(e) {
      if (e.desde < 0) return !1;
      let t = this.time - e.desde;
      if (t >= P.llega + P.apaga || this.caster.isRetired) return e.atras.hide(), e.adelante.hide(), !1;
      let n = N[e.i] ?? N[0],
        r = k(e.i),
        a = this.ctx.fx.camX,
        o = this.caster.pos,
        s = this.regla.dir,
        c = i(o.x, o.z, a),
        d = c.scale,
        f = r.alcance * d,
        p = Math.max(f * .3, Math.abs(i(o.x, o.z + r.alcance, a).sy - c.sy)),
        m = S(this.caster) * n.altura * d,
        h = c.sy - m,
        g = i(o.x + s.x * r.alcance, o.z + s.z * r.alcance, a),
        _ = Math.atan2((g.sy - c.sy) / p, (g.sx - c.sx) / f),
        v = l(u(t / P.llega)),
        y = _ - n.vuelta * (1 - v),
        b = Math.max(.35, n.vuelta * v),
        x = t < P.llega ? 1 : 1 - l((t - P.llega) / P.apaga),
        C = {
          x: this.caster.isRetired ? c.sx : this.caster.spriteScreenCenter.x,
          y: h,
          rx: f,
          ry: p,
          head: y,
          largo: b,
          grosor: n.grosor,
          fuerza: n.fuerza,
          time: this.time,
          alpha: x
        };
      e.atras.draw(C), e.adelante.draw(C);
      let w = this.caster.container.zIndex;
      return e.atras.mesh.zIndex = w - .001, e.adelante.mesh.zIndex = w + .002, !0
    }
    remolinoDeCarga(e) {
      let t = p(),
        n = this.ds,
        r = this.caster.feetScreenPoint;
      for (this.polvoAcc += e * 40; this.polvoAcc >= 1;) {
        --this.polvoAcc;
        let e = Math.random() * Math.PI * 2,
          i = (14 + Math.random() * 10) * n;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: r.x + Math.cos(e) * i,
          y: r.y + Math.sin(e) * i * .45,
          vx: -Math.sin(e) * 90 * n,
          vy: Math.cos(e) * 40 * n,
          drag: 3,
          life: .3,
          scaleFrom: .08 * n,
          scaleTo: .22 * n,
          alphaFrom: .4,
          alphaTo: 0,
          tint: I,
          rotation: e,
          rotationSpeed: 3,
          depthScale: n
        })
      }
    }
    golpe(e, t, n) {
      let r = Math.min(N.length - 1, Math.max(0, t)),
        a = N[r] ?? N[0],
        o = i(e.pos.x, e.pos.z, this.ctx.fx.camX),
        s = o.scale,
        c = o.sy - S(e) * (.35 + a.altura * .4) * s,
        l = p(),
        u = .55 + .45 * a.fuerza,
        d = this.anguloEnPantalla();
      this.ctx.fx.particles.spawn({
        texture: l.glow,
        x: o.sx,
        y: c,
        life: .16,
        scaleFrom: .9 * s * u,
        scaleTo: .25 * s,
        alphaFrom: .85,
        alphaTo: 0,
        tint: r === 2 ? F : C.hot,
        blend: `normal`,
        depthScale: s
      }), this.ctx.fx.particles.spawn({
        texture: l.spark,
        x: o.sx,
        y: c,
        life: .12,
        scaleFrom: .8 * s * u,
        scaleTo: .1 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: C.core,
        blend: `add`,
        rotation: d,
        depthScale: s
      });
      for (let e = 0; e < a.chispas; e++) {
        let t = d + (Math.random() - .5) * 2,
          n = (160 + Math.random() * 240) * s * u;
        this.ctx.fx.particles.spawn({
          texture: l.streak,
          x: o.sx,
          y: c,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          drag: 6,
          life: .16,
          scaleFrom: .26 * s,
          scaleTo: .04 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? F : e % 3 == 1 ? C.hot : C.core,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: s
        })
      }
      r === 2 && this.polvo(o.sx, o.sy, s, 6), n && e.flashTint(r === 2 ? 16752768 : 16767392, .1), this.ctx.fx.shake(a.sacudida, .07 + .03 * r)
    }
    soplo(e, t) {
      let n = N[Math.min(N.length - 1, Math.max(0, t))] ?? N[0],
        r = i(e.x, e.z, this.ctx.fx.camX),
        a = r.scale,
        o = r.sy - S(this.caster) * n.altura * a;
      this.ctx.fx.particles.spawn({
        texture: p().glow,
        x: r.sx,
        y: o,
        life: .12,
        scaleFrom: .5 * a,
        scaleTo: .15 * a,
        alphaFrom: .5,
        alphaTo: 0,
        tint: C.hot,
        blend: `normal`,
        depthScale: a
      }), this.polvo(r.sx, r.sy, a, 2)
    }
    polvo(e, t, n, r) {
      let i = p();
      for (let a = 0; a < r; a++) this.ctx.fx.smoke.spawn({
        texture: i.puff,
        x: e + (Math.random() - .5) * 18 * n,
        y: t + (Math.random() - .5) * 4 * n,
        vx: (Math.random() - .5) * 120 * n,
        vy: -(10 + Math.random() * 30) * n,
        drag: 2,
        life: .35 + Math.random() * .2,
        scaleFrom: .12 * n,
        scaleTo: .4 * n,
        alphaFrom: .42,
        alphaTo: 0,
        tint: I,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: n
      })
    }
    anguloEnPantalla() {
      let e = this.caster.pos,
        t = this.regla.dir,
        n = i(e.x, e.z, this.ctx.fx.camX),
        r = i(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
  },
  R = class extends E {
    fase = `carga`;
    dir;
    hechas = 0;
    proxima = 0;
    lastAim;
    constructor(e, t, n, i) {
      super(e, t, n), this.dir = f(t.pos, i, r(t.direction)), this.lastAim = i, t.lockControl(!0), t.faceTowardWorld(i), t.playHold(`Attack`, .1), this.emitirFase(`carga`)
    }
    get golpes() {
      return O.patadas.length
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.cortar() : (this.apuntar(e), this.t >= O.carga && this.empezar(), !1);
        case `patadas`:
          for (; this.fase === `patadas` && this.t >= this.proxima;) this.patada();
          return !1;
        case `recupera`:
          return this.t >= this.proxima && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      h(this.caster)
    }
    cortar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    empezar() {
      this.fase = `patadas`, this.t = 0, this.proxima = 0, this.emitirFase(`sale`)
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = _(this.dir, f(this.caster.pos, t, this.dir), O.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    patada() {
      if (!this.caster.isAlive) {
        this.cortar();
        return
      }
      let t = O,
        r = k(this.hechas),
        i = {
          x: this.caster.x + this.dir.x * t.paso,
          z: this.caster.z + this.dir.z * t.paso
        },
        c = a(e(this.ctx), this.caster.pos, i, o.bodyRadius);
      this.caster.x = c.x, this.caster.z = c.z, this.caster.playHold(`Attack`, this.hechas % 2 == 0 ? .5 : .85);
      let l = this.caster.pos,
        u = !1;
      for (let e of s(this.ctx, this.caster)) {
        if (!g(l, this.dir, r.alcance, t.arco, o.bodyRadius + n(e), e.pos)) continue;
        let i = d(this.ctx, this.caster, e.id, {
          moveId: this.move.id,
          poder: r.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: r.empuje,
          stun: t.aturdimiento
        }, l);
        i && (u = !0), this.emitirFase(`patada`, {
          a: e.id,
          en: e.pos,
          dano: i?.dano ?? 0
        })
      }
      u || this.emitirFase(`vacia`, {
        en: {
          x: l.x + this.dir.x * r.alcance * .75,
          z: l.z + this.dir.z * r.alcance * .75
        }
      }), this.hechas += 1, this.proxima += t.intervalo, this.hechas >= this.golpes && (this.fase = `recupera`, this.proxima = this.t + t.recupera)
    }
  };

function z(e, t, n, r, i) {
  let a = new R(e, t, n, r);
  return i?.(a), c(e).add(a), !0
}
var B = {
  ...t,
  cast: (e, t, n, r) => z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: r
    }) => t <= D() * .8 + o.bodyRadius + n(r)
  },
  cast: (e, t, n, r) => z(e, t, n, r, t => e.fx.add(new L(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      toCursor: n
    }) {
      e.ring(t.pos, n, D() + o.bodyRadius, {
        gap: 0,
        fill: .22,
        sector: O.arco / 2
      })
    },
    wouldHit: e => v(e, `melee`).some(t => g(e.caster.pos, e.toCursor, D(), O.arco, o.bodyRadius + n(t), t.pos))
  }
};
export {
  B as
  default
};
