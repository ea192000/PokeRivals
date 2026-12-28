/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prSortearGolpes as e, no as t, $a as n, prArmThrust as r, prEmpujon as i } from "/js/rules/regions.js";
import { Oa as a, ja as o, uo as s, Xi as c, Vi as l } from "/js/rules/regions.js";
import { Gt as u } from "/js/game/curves.js";
import { gt as d, o as f, vt as p, t as m } from "/js/game/curves.js";
import { t as h, u as g } from "/js/game/textures.js";
import { Y as _, v } from "/js/game/curves.js";
import { n as y } from "/js/effects/range.js";
import { a as b } from "/js/game/stream.js";
import { l as x } from "/js/game/indicator-shapes.js";
import { r as S } from "/js/game/release.js";
import { i as C, n as w, r as T } from "/js/game/shader-mesh.js";
import { t as E } from "/js/effects/superpower-shapes.js";
import { n as D } from "/js/effects/superpower-art.js";
import { t as O } from "/js/rules/phase-rule.js";

function k(e, t, n, r, i, o) {
  let s = o.x - e.x,
    c = o.z - e.z;
  if (a.hypot(s, c) <= i) return !0;
  let l = s * t.x + c * t.z;
  return l < 0 || l > n + i ? !1 : Math.abs(-s * t.z + c * t.x) <= r + i
}
var A = class extends O {
    golpes;
    fase = `carga`;
    dir;
    hechas = 0;
    proxima = 0;
    lastAim;
    constructor(t, n, r, i) {
      super(t, n, r), this.alcance = r.alcance, this.medioAncho = r.radio, this.golpes = (sorteo => window.__PR_PASIVAS_COMBATE?.alMaximo?.(n, 5, sorteo) ?? sorteo)(e(u(t).siguiente())), this.dir = y(n.pos, i, c(n.direction)), this.lastAim = i, n.lockControl(!0), n.faceTowardWorld(i), n.playHold(`Attack`, .1)
    }
    get ventana() {
      return (this.golpes - 1) * i.intervalo
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.cortar() : (this.steer(e), this.t >= i.carga && this.empezar(), !1);
        case `palmas`:
          for (; this.fase === `palmas` && this.t >= this.proxima;) this.palma();
          return !1;
        case `recupera`:
          return this.t >= this.proxima && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      S(this.caster)
    }
    cortar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    empezar() {
      this.fase = `palmas`, this.t = 0, this.proxima = 0, this.emitirFase(`sale`)
    }
    palma() {
      if (!this.caster.isAlive) {
        this.cortar();
        return
      }
      let e = i,
        r = {
          x: this.caster.x + this.dir.x * e.paso,
          z: this.caster.z + this.dir.z * e.paso
        },
        a = t(n(this.ctx), this.caster.pos, r, s.bodyRadius);
      this.caster.x = a.x, this.caster.z = a.z, this.caster.playHold(`Attack`, this.hechas % 2 == 0 ? .55 : .8);
      let o = this.caster.pos,
        c = !1;
      for (let t of _(this.ctx, this.caster)) {
        if (!k(o, this.dir, this.alcance, this.medioAncho, s.bodyRadius + l(t), t.pos)) continue;
        let n = v(this.ctx, this.caster, t.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: e.empuje,
          stun: e.aturdimiento
        }, o);
        n && (c = !0), this.emitirFase(`palma`, {
          a: t.id,
          en: t.pos,
          dano: n?.dano ?? 0
        })
      }
      c || this.emitirFase(`fallo`, {
        en: {
          x: o.x + this.dir.x * this.alcance * .75,
          z: o.z + this.dir.z * this.alcance * .75
        }
      }), this.hechas += 1, this.proxima += e.intervalo, this.hechas >= this.golpes && (this.fase = `recupera`, this.proxima = this.t + e.recupera)
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = b(this.dir, y(this.caster.pos, t, this.dir), i.giroMax * e)
    }
  },
  j = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uGolpe;
uniform float uAlpha;
uniform vec4 uColor;

${g}
${D}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
// la mano abierta de frente: y hacia abajo (pantalla), dedos arriba, pulgar a la derecha
float sdPalma(vec2 p) {
  float d = sdRoundBox(p - vec2(0.0, 0.18), vec2(0.4, 0.4), 0.2);
  vec4 fx = vec4(-0.3, -0.1, 0.1, 0.3);
  vec4 largo = vec4(0.62, 0.8, 0.76, 0.58);
  for (int i = 0; i < 4; i++) d = smin(d, sdCapsule(p, vec2(fx[i], -0.1), vec2(fx[i] * 1.08, -0.1 - largo[i]), 0.13), 0.06);
  return smin(d, sdCapsule(p, vec2(0.34, 0.26), vec2(0.7, -0.08), 0.115), 0.08);
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  vec2 q = p / mix(0.5, 1.0, uPower);
  float n = noise(q * 3.2 + vec2(uSeed, t * 4.0)) * 0.6 + noise(q * 7.0 - vec2(t * 3.0, uSeed)) * 0.4;
  // la mano llena el quad (el resto es la presión de aire): escala 1/0,7
  float d = sdPalma(q * 0.7) / 0.7;
  float dd = d + (n - 0.5) * (0.08 + (1.0 - uPower) * 0.5);
  float body = 1.0 - smoothstep(-0.06, 0.05, dd);
  float inner = smoothstep(0.0, -0.3, d);
  // centro claro (casi blanco cálido) y bordes ámbar: se despega de la arena y del rival
  float h = 0.46 + inner * 0.42 + (n - 0.5) * 0.2 + uGolpe * 0.1;
  vec3 col = kiRamp(clamp(h, 0.0, 1.0));
  // la cara que empuja se pone roja al pegar (el golpe de Lucha), sobre todo la base de la palma
  float base = smoothstep(-0.2, 0.45, q.y) * inner;
  col = mix(col, vec3(0.86, 0.12, 0.06), clamp(uGolpe * (0.35 + 0.5 * base), 0.0, 0.8));
  // la presión de aire alrededor: blanda y movida, no un aro
  float halo = (1.0 - smoothstep(0.0, 0.5 + 0.25 * uGolpe, max(d, 0.0) + (n - 0.5) * 0.18)) * (0.22 + 0.4 * uGolpe) * uPower;
  vec3 c = mix(kiRamp(0.4 + 0.25 * n), col, body);
  float edge = 1.0 - smoothstep(0.82, 1.0, max(abs(p.x) / 1.3, abs(p.y) / 1.45));
  float a = max(body * 0.94, halo) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  M = class extends w {
    constructor(e = Math.random() * 50) {
      super(C({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: j,
        name: `ki-palm`,
        grupo: `kiPalmUniforms`,
        uniforms: {
          uTime: T(0),
          uSeed: T(e),
          uPower: T(0),
          uGolpe: T(0),
          uAlpha: T(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = 1.3,
        r = 1.45,
        i = e.radius * n * Math.max(.25, Math.min(1, e.ancho)),
        a = e.radius * r,
        o = e.mano < 0 ? -1 : 1;
      this.geometry.positions = new Float32Array([e.x - i, e.y - a, e.x + i, e.y - a, e.x + i, e.y + a, e.x - i, e.y + a]), this.geometry.uvs = new Float32Array([-1.3 * o, -1.45, n * o, -1.45, n * o, r, -1.3 * o, r]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uGolpe = e.golpe, this.u.uAlpha = e.alpha
    }
  },
  N = {
    vida: .24,
    llega: .35,
    medio: 15,
    cuerpo: .5,
    canto: .62,
    lado: 7,
    desde: 10,
    alto: .5,
    sparks: 12
  },
  P = 14231066,
  F = class {
    ctx;
    regla;
    caster;
    host;
    palmas = [];
    soltarOyente;
    time = 0;
    vistas = 0;
    pegadas = new Set;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.host = t.caster.container.parent ?? e.fx.world;
      for (let e = 0; e < 3; e++) {
        let e = new M;
        this.host.addChild(e.mesh), this.palmas.push({
          mesh: e,
          at: 0,
          i: 0,
          pego: !1,
          viva: !1
        })
      }
      this.caster.flashTint(16763024, i.carga + .2), this.soltarOyente = p(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.nombre === `palma` && e.a && this.alPegar(e.a, e.dano ?? 0)
      })
    }
    update(e) {
      if (this.time += e, this.caster.isRetired) return !0;
      for (; this.vistas < this.regla.hechas;) this.nueva(this.vistas++);
      let t = !1;
      for (let e of this.palmas) t = this.dibujar(e) || t;
      let n = this.regla.fase === `fin` && !t;
      return n && this.soltarOyente(), n
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.palmas) e.mesh.destroy()
    }
    nueva(e) {
      let t = this.palmas[e % this.palmas.length];
      t && (t.at = this.time, t.i = e, t.pego = this.pegadas.has(e), t.viva = !0)
    }
    alPegar(e, t) {
      this.pegadas.add(this.regla.hechas), t > 0 && e.flashTint(16751226, .12), this.emitGolpe(e), this.ctx.fx.shake(2.5, .06)
    }
    dibujar(e) {
      if (!e.viva) return !1;
      let t = N,
        n = (this.time - e.at) / t.vida;
      if (n >= 1 || this.caster.isRetired) return e.viva = !1, e.mesh.hide(), !1;
      this.caster.isRetired || this.caster.reproject();
      let r = f(m(n / t.llega)),
        a = this.regla.dir,
        s = e.i % 2 == 0 ? 1 : -1,
        c = t.desde + (this.regla.alcance - t.desde) * r,
        l = t.lado * s,
        u = this.caster.x + a.x * c - a.z * l,
        d = this.caster.z + a.z * c + a.x * l,
        p = o(u, d, this.ctx.fx.camX),
        h = this.caster.feetScreenPoint,
        g = this.caster.spriteScreenCenter,
        _ = Math.max(1e-6, this.caster.depthScale),
        v = Math.max(10 * _, (h.y - g.y) * 2),
        y = p.sy - v * t.alto * (p.scale / _),
        b = n > t.llega ? m((n - t.llega) / (1 - t.llega)) : 0;
      return e.mesh.draw({
        x: p.sx,
        y,
        radius: Math.max(t.medio * p.scale, v * t.cuerpo * (p.scale / _)),
        ancho: t.canto + (1 - t.canto) * Math.abs(a.z),
        mano: s,
        power: m(n / .2),
        golpe: e.pego ? 1 - b * .6 : 0,
        time: this.time + e.i,
        alpha: 1 - b
      }), e.mesh.mesh.zIndex = Math.max(this.caster.container.zIndex, -d) + .002, !0
    }
    emitGolpe(e) {
      let t = h(),
        n = e.depthScale,
        r = e.bodyScreenPoint,
        i = this.regla.dir.x;
      for (let e = 0; e < N.sparks; e++) {
        let e = Math.atan2(-.3, i) + (Math.random() - .5) * 2,
          a = (140 + Math.random() * 180) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a,
          gravity: 280 * n,
          drag: 2.5,
          life: .2 + Math.random() * .15,
          scaleFrom: .12 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .4 ? P : E.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        })
      }
      this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: r.x,
        y: r.y,
        vx: i * 40 * n,
        vy: -10 * n,
        drag: 2,
        life: .35,
        scaleFrom: .2 * n,
        scaleTo: .5 * n,
        alphaFrom: .4,
        alphaTo: 0,
        tint: 9056288,
        rotation: Math.random() * 6.28,
        depthScale: n
      })
    }
  };

function I(e, t, n, r, i) {
  let a = new A(e, t, n, r);
  return i?.(a), d(e).add(a), !0
}
var L = {
  ...r,
  cast: (e, t, n, r) => I(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= e.alcance + i.paso + s.bodyRadius + l(n)
  },
  cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new F(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: r,
      toCursor: n
    }) {
      e.flatLane(t.pos, n, i.paso + r.alcance + s.bodyRadius, r.radio + s.bodyRadius)
    },
    wouldHit: e => x(e, `melee`).some(t => k(e.caster.pos, e.toCursor, e.move.alcance, e.move.radio, s.bodyRadius + l(t), t.pos))
  }
};
export {
  L as
  default
};
