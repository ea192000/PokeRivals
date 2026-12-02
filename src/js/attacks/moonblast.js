import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Mi as n,
  ja as r,
  mr as i,
  uo as a,
  zi as o
} from "/js/rules/regions.js";
import {
  a as s,
  c,
  gt as l,
  l as u,
  o as d,
  t as f,
  vt as p
} from "/js/game/curves.js";
import {
  _ as m,
  d as h,
  f as g,
  g as _,
  n as v,
  p as y,
  t as b,
  u as x
} from "/js/game/textures.js";
import {
  o as S,
  r as C,
  s as w
} from "/js/game/indicator-shapes.js";
import {
  n as T
} from "/js/game/visual-random.js";
import {
  n as E
} from "/js/game/water-puddle.js";
import {
  t as D
} from "/js/effects/air-blade.js";
import {
  c as O,
  i as k
} from "/js/effects/beam-shared.js";
import {
  i as A,
  n as ee,
  r as te,
  t as ne
} from "/js/effects/orb-shared.js";
import {
  t as j
} from "/js/effects/gleam-textures.js";
import {
  a as re,
  i as M,
  n as N,
  t as P
} from "/js/rules/orb-to-point-rule.js";
var F = `
${x}
${v}
// iridiscencia de la luna de Champions: del magenta al celeste según h
vec3 prism(float h) {
  vec3 c = vec3(0.75, 0.55, 0.95) + vec3(0.25, 0.3, 0.05) * cos(6.2831853 * (h + vec3(0.0, 0.33, 0.67)));
  return clamp(c, 0.0, 1.0);
}
// el cuerpo de la luna (violeta magenta hondo), el rosa del limbo, el celeste de las medialunas, la luz y el charco
const vec3 MOON = vec3(0.40, 0.10, 0.52);
const vec3 PINK = vec3(1.0, 0.42, 0.84);
const vec3 LILAC = vec3(0.56, 0.84, 1.0);
const vec3 LIGHT = vec3(1.0, 0.9, 1.0);
const vec3 POOL = vec3(0.46, 0.16, 0.78);
`;

function I(e) {
  return new m({
    positions: new Float32Array([-e, -e, e, -e, e, e, -e, e]),
    uvs: new Float32Array([-e, -e, e, -e, e, e, -e, e]),
    indices: new Uint32Array([0, 1, 2, 0, 2, 3])
  })
}
var L = 2.4,
  R = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;   // 0..1: cuánto se formó
uniform float uGather;  // 0..1: hilos de luz que entran
uniform float uTrail;   // 0..1: estela (en vuelo)
uniform vec2 uBack;     // hacia atrás del vuelo, en pantalla (unitaria)
uniform vec4 uColor;
${F}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float grow = mix(0.35, 1.0, uPower);
  float rr = r / grow;
  // la luna: disco blando con mares de ruido y el borde que se disuelve
  vec2 q = p / grow;
  float maria = fbm(q * 2.4 + vec2(uSeed, t * 0.08));
  float edgeN = (fbm(vec2(ang * 1.6 + uSeed, t * 0.6)) - 0.5) * 0.08;
  float disc = 1.0 - smoothstep(0.86, 1.02, rr + edgeN);
  vec3 col = mix(MOON, mix(PINK, LILAC, maria * 0.6), smoothstep(0.45, 0.8, maria) * 0.4);
  // borde iridiscente que gira (más intenso en el limbo)
  float limb = smoothstep(0.55, 0.98, rr) * disc;
  col = mix(col, mix(PINK, prism(ang / 6.2831853 + t * 0.25 + rr * 0.6), 0.6), limb * 0.55);
  // núcleo blanco que late
  float core = (1.0 - smoothstep(0.0, 0.6, rr)) * (0.85 + 0.15 * sin(t * 9.0));
  col = mix(col, PINK, core * 0.5);
  // halo pastel ancho que llega a cero antes del borde del quad
  float halo = exp(-max(rr - 0.9, 0.0) * 2.2) * (1.0 - disc) * (1.0 - smoothstep(${(L*.7).toFixed(2)}, ${(L*.96).toFixed(2)}, r));
  vec3 haloCol = mix(PINK, LILAC, 0.3 + 0.3 * sin(ang * 2.0 + t * 1.5));
  // hilos de luz que entran en espiral mientras se junta
  float spiral = fbm(vec2(ang * 3.0 + rr * 3.0 + t * 3.0, rr * 2.0 - t * 4.0) + uSeed);
  float threads = smoothstep(0.62, 0.86, spiral) * smoothstep(0.9, 1.3, rr) * (1.0 - smoothstep(1.7, 2.2, rr)) * uGather;
  // estela: la luz se estira hacia atrás del vuelo
  float along = dot(p, uBack);
  float side = abs(dot(p, vec2(-uBack.y, uBack.x)));
  float trail = smoothstep(0.0, 0.5, along) * (1.0 - smoothstep(0.3, 2.2, along)) * (1.0 - smoothstep(0.25, 0.75 - along * 0.2, side)) * uTrail;
  float aDisc = disc * 0.97;
  float aGlow = clamp(halo * 0.8 + threads * 0.8 + trail * 0.55, 0.0, 1.0) * (1.0 - aDisc);
  vec3 rgb = col * aDisc + mix(haloCol, LIGHT, threads + trail * 0.5) * aGlow;
  // la luz se suma un poco: el alfa es menor que el color en el halo
  float a = (aDisc + aGlow * 0.7) * uPower;
  finalColor = vec4(rgb * uPower, a) * uColor;
}
`,
  z = class extends ne {
    constructor(e = Math.random() * 50) {
      super(I(L), {
        fragment: R,
        name: `moon-orb`,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: e,
            type: `f32`
          },
          uPower: {
            value: 0,
            type: `f32`
          },
          uGather: {
            value: 0,
            type: `f32`
          },
          uTrail: {
            value: 0,
            type: `f32`
          },
          uBack: {
            value: new Float32Array([-1, 0]),
            type: `vec2<f32>`
          }
        }
      })
    }
    setBack(e, t) {
      let n = Math.hypot(e, t) || 1;
      this.u.uBack = new Float32Array([e / n, t / n])
    }
  },
  B = 1.5,
  V = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;       // 0..1 avance
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;
${F}

void main() {
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x);
  float out_ = 1.0 - pow(1.0 - k, 3.0);
  float n = fbm(vec2(ang * 2.0 + uSeed, r * 3.0 - uTime * 2.0));
  // esfera de luz que se infla y se vacía de adentro hacia afuera
  float R = 0.35 + 0.65 * out_;
  float sphere = 1.0 - smoothstep(R * 0.7, R * 1.02, r + (n - 0.5) * 0.12);
  float hollow = smoothstep(R * (0.2 + 0.7 * k) - 0.1, R * (0.2 + 0.7 * k) + 0.2, r);
  float body = sphere * mix(1.0, hollow, smoothstep(0.15, 0.6, k)) * (1.0 - smoothstep(0.55, 1.0, k));
  float core = (1.0 - smoothstep(0.0, 0.45 * R, r)) * (1.0 - smoothstep(0.0, 0.4, k));
  // rayos blandos que giran despacio (luz, no línea)
  float rays = pow(max(0.0, cos(ang * 4.0 + uTime * 0.8 + uSeed)), 18.0) + 0.6 * pow(max(0.0, cos(ang * 4.0 + 0.785 + uTime * 0.8 + uSeed)), 30.0);
  rays *= exp(-r * 1.6) * smoothstep(0.08, 0.3, r) * (1.0 - smoothstep(0.1, 0.75, k)) * 1.4;
  // corona de chispitas en el borde
  float spark = smoothstep(0.82, 0.95, noise(vec2(ang * 18.0, uSeed + floor(uTime * 12.0)))) * exp(-pow((r - R) / 0.06, 2.0)) * (1.0 - k);
  vec3 col = mix(prism(ang / 6.2831853 + uTime * 0.3 + r), PINK, smoothstep(0.6, 0.0, r / max(R, 0.01)));
  col = mix(col, vec3(1.0), max(core, rays * 0.6));
  float a = clamp(body * 0.75 + core + rays * 0.8 + spark, 0.0, 1.0);
  a *= 1.0 - smoothstep(${(B*.82).toFixed(2)}, ${(B*.98).toFixed(2)}, r);
  finalColor = vec4(col * a, a * 0.8) * uColor;
}
`,
  H = class {
    mesh;
    geometry = I(B);
    shader;
    u;
    constructor(n = Math.random() * 50) {
      this.shader = e.from({
        gl: {
          vertex: h,
          fragment: V,
          name: `moon-burst`
        },
        resources: {
          moonBurstUniforms: {
            uK: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.moonBurstUniforms.uniforms, this.mesh = new _({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.k < 1 && e.radius > 0;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius, e.radius * e.squash), this.u.uK = e.k, this.u.uTime = e.time)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  U = 28,
  W = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;
uniform float uR;       // radio que pega (mundo)
uniform float uPool;    // 0..1: charco de luz blanda (invocación)
uniform float uLight;   // 0..1: piso iluminado del estallido
uniform float uFront;   // radio del frente del estallido (mundo); < 0 sin frente
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;
${F}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(wp.y, wp.x);
  float n = fbm(wp * 0.08 + uSeed + vec2(uTime * 0.3, -uTime * 0.2));
  // charco de luz de luna bajo el lanzador: blando, con ondas que se cierran
  float pool = (1.0 - smoothstep(uR * 0.25, uR * 0.85, d + (n - 0.5) * 10.0)) * uPool;
  float ripple = exp(-pow((fract(d / 14.0 + uTime * 1.6) - 0.5) * 4.0, 2.0)) * pool * 0.5;
  // el estallido: piso iluminado hasta el radio que pega, con el frente de luz que se abre
  float lit = (1.0 - smoothstep(uR - 6.0, uR + 2.0, d + (n - 0.5) * 5.0)) * uLight;
  float front = uFront < 0.0 ? 0.0 : exp(-pow((d - uFront) / 4.0, 2.0)) * smoothstep(0.3, 0.7, n + 0.2) * uLight;
  float glints = smoothstep(0.9, 0.97, noise(wp * 0.35 + uSeed + floor(uTime * 8.0))) * lit;
  vec3 col = mix(POOL, prism(ang / 6.2831853 + d * 0.01 + uTime * 0.2), 0.25 + 0.35 * n + lit * 0.3);
  float a = clamp(max(pool * 0.58 + ripple, lit * (0.32 + 0.18 * n)) + front * 0.7 + glints, 0.0, 1.0);
  vec2 e = abs(vUV);
  a *= 1.0 - smoothstep(0.86, 1.0, max(e.x, e.y));
  finalColor = vec4(mix(col, vec3(1.0), glints) * a, a * 0.85) * uColor;
}
`,
  G = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = E({
        x: 0,
        z: 0
      }, 1, 0, U);
      this.geometry = new m({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: h,
          fragment: W,
          name: `moon-floor`
        },
        resources: {
          moonFloorUniforms: {
            uGrid: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 1,
              type: `f32`
            },
            uPool: {
              value: 0,
              type: `f32`
            },
            uLight: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: -1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.moonFloorUniforms.uniforms, this.mesh = new _({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = (e.pool > .002 || e.light > .002) && e.radio > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * 1.2 + 10;
      this.geometry.positions = E(e.centro, n, e.camX, U).positions;
      let r = this.u;
      r.uGrid = n, r.uR = e.radio, r.uPool = e.pool, r.uLight = e.light, r.uFront = e.front, r.uTime = e.time
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  K = {
    medialuna: 9429247,
    aro: 11070719,
    rosa: 16747224
  },
  q = {
    n: 3,
    vuelta: 1.75,
    largo: 1.3,
    ancho: .5,
    giro: .9,
    achata: .38,
    inclina: -.32
  },
  ie = 27.5,
  ae = class {
    lunas;
    aros;
    constructor(e) {
      this.lunas = Array.from({
        length: q.n
      }, () => {
        let e = new D;
        return e.mesh.tint = K.medialuna, e
      });
      let t = b();
      this.aros = [O(t.ring, K.aro), O(t.ring, K.rosa)], e.addChild(this.aros[0], this.aros[1], ...this.lunas.map(e => e.mesh))
    }
    draw(e, t, n, r, i, a = 0) {
      if (r <= .01) return this.hide();
      let o = i * q.giro * Math.PI * 2,
        s = n * q.vuelta * (1 + 2.2 * a),
        c = Math.cos(q.inclina),
        l = Math.sin(q.inclina);
      this.lunas.forEach((u, d) => {
        let f = o + d * Math.PI * 2 / this.lunas.length,
          p = Math.cos(f) * s,
          m = Math.sin(f) * s * q.achata,
          h = e + p * c - m * l,
          g = t + p * l + m * c,
          _ = -Math.sin(f),
          v = Math.cos(f) * q.achata,
          y = (_ * c - v * l) * n * q.largo,
          b = (_ * l + v * c) * n * q.largo,
          x = Math.hypot(y, b) || 1,
          S = n * q.ancho,
          C = {
            fx: -b / x * S,
            fy: y / x * S,
            ax: y,
            ay: b
          },
          w = .55 + .45 * Math.max(0, Math.sin(f));
        u.draw({
          x: h,
          y: g,
          axes: C,
          power: 1,
          burst: a,
          fade: a,
          trail: 1.1,
          time: i + d,
          alpha: r * w
        })
      }), this.aros.forEach((o, s) => {
        let c = n * (1.45 + s * .3) * (1 + 1.5 * a) / ie;
        o.visible = !0, o.position.set(e, t), o.rotation = q.inclina, o.scale.set(c, c * q.achata * (1 + .1 * Math.sin(i * 6 + s))), o.alpha = r * (s ? .55 : .8) * (1 - a)
      })
    }
    hide() {
      for (let e of this.lunas) e.hide();
      for (let e of this.aros) e.visible = !1
    }
    destroy() {
      for (let e of this.lunas) e.destroy();
      for (let e of this.aros) e.destroy()
    }
  },
  J = {
    pastel: [16739024, 16751328, 11563263, 9429247, 16777215],
    lluvia: [9429247, 13169407, 16777215],
    flash: 15251711,
    casterTint: 14723327,
    hitTint: 16761072,
    dust: 12618472
  },
  Y = {
    orbe: 22,
    orbeVuelo: 18,
    sobreLaCabeza: 34,
    alturaEstallido: 16,
    charco: 30,
    estallido: .55,
    frente: .16,
    luzPiso: .75,
    apagado: .2
  },
  X = {
    gather: 70,
    trail: 60,
    lluvia: 46
  },
  oe = class {
    ctx;
    regla;
    caster;
    orb = new z;
    burst = new H;
    floor = new G;
    lunas;
    radioLuna = 0;
    accLluvia = 0;
    acc = {
      gather: 0,
      trail: 0
    };
    soltarOyente;
    phase = `invoca`;
    alturaSalida = 40;
    alturaLlegada = Y.alturaEstallido;
    centro = {
      x: 0,
      z: 0
    };
    alturaCentro = Y.alturaEstallido;
    t = 0;
    te = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.orb.mesh, this.burst.mesh), this.lunas = new ae(e.fx.world), this.caster.flashTint(J.casterTint, M.carga), this.soltarOyente = p(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.en)
      })
    }
    update(e) {
      switch (this.t += e, this.phase) {
        case `invoca`:
          return this.updateSummon(e), !1;
        case `vuelo`:
          return this.updateFlight(e), !1;
        case `estallido`:
          return this.te += e, this.updateBurst();
        case `apaga`:
          return this.updateFade(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.orb.destroy(), this.burst.destroy(), this.lunas.destroy(), this.floor.destroy()
    }
    alFase(e, t, n) {
      e === `vuelo` ? this.alSoltar() : e === `estalla` ? this.explode(n ?? this.regla.at(this.regla.recorrido), t ? k(t) : Y.alturaEstallido) : e === `apaga` ? (this.phase = `apaga`, this.te = 0) : e === `ahogo` && (this.fizzle(), this.phase = `fin`)
    }
    updateSummon(e) {
      let t = u(this.t, 0, M.carga),
        n = this.moonAboveHead(),
        r = .94 + .06 * Math.sin(this.t * 26);
      this.radioLuna = Y.orbe * n.scale * (.35 + .65 * s(t)) * r, this.lunas.draw(n.x, n.y, this.radioLuna, d(t), this.t), this.emitLluvia(e, n, t), this.orb.draw({
        x: n.x,
        y: n.y,
        radius: this.radioLuna,
        power: .25 + .75 * d(t),
        gather: 1,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), this.floor.draw({
        centro: this.caster.pos,
        radio: Y.charco,
        pool: d(t),
        light: 0,
        front: -1,
        camX: this.ctx.fx.camX,
        time: this.t
      }), this.emitGather(e, n, t)
    }
    alSoltar() {
      this.phase = `vuelo`;
      let e = this.moonAboveHead(),
        t = this.regla.origen;
      this.alturaSalida = (e.y - r(t.x, t.z, this.ctx.fx.camX).sy) / -e.scale, this.ctx.fx.flash(J.flash, .08, .12), this.burstAtLaunch(e)
    }
    updateFlight(e) {
      let t = this.regla;
      this.floor.draw({
        centro: t.origen,
        radio: Y.charco,
        pool: 1 - f((this.t - M.carga) / .25),
        light: 0,
        front: -1,
        camX: this.ctx.fx.camX,
        time: this.t
      });
      let n = this.screenOfOrb(),
        r = this.screenOfOrb(Math.min(t.largo, t.recorrido + 20));
      this.radioLuna = Y.orbeVuelo * n.scale * (.96 + .04 * Math.sin(this.t * 30)), this.lunas.draw(n.x, n.y, this.radioLuna, 1, this.t), this.orb.draw({
        x: n.x,
        y: n.y,
        radius: this.radioLuna,
        power: 1,
        gather: 0,
        trail: 1,
        backX: n.x - r.x,
        backY: n.y - r.y,
        time: this.t
      }), this.emitTrail(e, n, r)
    }
    explode(e, t) {
      this.phase = `estallido`, this.te = 0, this.centro = e, this.alturaCentro = t, this.orb.hide();
      let n = this.regla;
      for (let e of n.golpeados) e.flashTint(J.hitTint, .16);
      let r = n.golpeados.length > 0;
      this.ctx.fx.flash(J.flash, r ? .22 : .12, .18), this.ctx.fx.shake(r ? n.fuerte ? 8 : 6 : 3, .22), this.burstParticles(r ? 1 : .6)
    }
    updateBurst() {
      let e = this.regla.radio,
        t = f(this.te / Y.estallido),
        n = this.screenOf(this.centro, this.alturaCentro),
        r = this.radioEnPantalla();
      this.burst.draw({
        x: n.x,
        y: n.y,
        radius: r * 1.15,
        squash: .92,
        k: t,
        time: this.t
      });
      let i = f(this.te / .3);
      this.lunas.draw(n.x, n.y, this.radioLuna, 1 - i, this.t, d(i));
      let a = f(this.te / Y.frente),
        o = 1 - f((this.te - Y.frente) / (Y.luzPiso - Y.frente));
      return this.floor.draw({
        centro: this.centro,
        radio: e,
        pool: 0,
        light: o * (.4 + .6 * a),
        front: a < 1 ? e * d(a) : -1,
        camX: this.ctx.fx.camX,
        time: this.t
      }), this.te >= Math.max(Y.estallido, Y.luzPiso)
    }
    updateFade(e) {
      this.te += e;
      let t = f(this.te / Y.apagado),
        n = this.screenOfOrb();
      return this.lunas.draw(n.x, n.y, this.radioLuna, 1 - t, this.t), this.orb.draw({
        x: n.x,
        y: n.y,
        radius: Y.orbeVuelo * n.scale * (1 + .4 * t),
        power: 1 - t,
        gather: 0,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), t >= 1
    }
    moonAboveHead() {
      let e = this.caster.depthScale || 1,
        t = this.caster.feetScreenPoint,
        n = Math.max(8, (t.y - this.caster.bodyScreenPoint.y) / e);
      return {
        x: t.x,
        y: t.y - (n * 2 + Y.sobreLaCabeza) * e,
        scale: e
      }
    }
    screenOfOrb(e = this.regla.recorrido) {
      return this.screenOf(this.regla.at(e), c(this.alturaSalida, this.alturaLlegada, ee(e, this.regla.largo)))
    }
    screenOf(e, t) {
      return te(this.ctx.fx.camX, e, t)
    }
    radioEnPantalla() {
      return A(this.ctx.fx.camX, this.centro, this.regla.radio)
    }
    emitGather(e, t, n) {
      let r = b(),
        i = j(),
        a = t.scale,
        o = this.caster.feetScreenPoint;
      for (this.acc.gather += e * X.gather * (.6 + n); this.acc.gather >= 1;)
        if (--this.acc.gather, Math.random() < .55) {
          let e = o.x + (Math.random() - .5) * 50 * a,
            n = .32 + Math.random() * .12;
          this.ctx.fx.particles.spawn({
            texture: r.spark,
            x: e,
            y: o.y - Math.random() * 6 * a,
            vx: (t.x - e) / n,
            vy: (t.y - o.y) / n,
            life: n,
            scaleFrom: .12 * a,
            scaleTo: .05 * a,
            alphaFrom: .3,
            alphaTo: 1,
            ...Z(T(J.pastel)),
            depthScale: a
          })
        } else {
          let e = Math.random() * Math.PI * 2,
            n = (28 + Math.random() * 18) * a,
            r = .22 + Math.random() * .1;
          this.ctx.fx.particles.spawn({
            texture: i,
            x: t.x + Math.cos(e) * n,
            y: t.y + Math.sin(e) * n * .8,
            vx: -Math.cos(e) * n / r - Math.sin(e) * 40 * a,
            vy: -Math.sin(e) * n * .8 / r + Math.cos(e) * 30 * a,
            life: r,
            scaleFrom: .18 * a,
            scaleTo: .05 * a,
            alphaFrom: .4,
            alphaTo: 1,
            tint: T(J.pastel),
            blend: `normal`,
            rotation: Math.random() * 6.28,
            rotationSpeed: 5,
            depthScale: a
          })
        }
    }
    burstAtLaunch(e) {
      let t = j(),
        n = e.scale;
      this.ctx.fx.particles.burst(12, () => {
        let r = Math.random() * Math.PI * 2,
          i = (120 + Math.random() * 120) * n;
        return {
          texture: t,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .8,
          drag: 5,
          life: .3 + Math.random() * .15,
          scaleFrom: .22 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(T(J.pastel)),
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    emitTrail(e, t, n) {
      let r = b(),
        i = j(),
        a = t.scale,
        o = t.x - n.x,
        s = t.y - n.y,
        c = Math.hypot(o, s) || 1;
      for (this.acc.trail += e * X.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (6 + Math.random() * 16) * a,
          n = (Math.random() - .5) * 12 * a,
          l = t.x + o / c * e - s / c * n,
          u = t.y + s / c * e + o / c * n,
          d = Math.random() < .45;
        this.ctx.fx.particles.spawn({
          texture: d ? i : r.spark,
          x: l,
          y: u,
          vx: (Math.random() - .5) * 20 * a,
          vy: 12 * a,
          gravity: 30 * a,
          drag: 1.5,
          life: .4 + Math.random() * .3,
          scaleFrom: (d ? .2 : .12) * a,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(T(J.pastel)),
          rotation: Math.random() * 6.28,
          rotationSpeed: 3,
          depthScale: a
        })
      }
    }
    burstParticles(e) {
      let t = b(),
        n = j(),
        r = this.screenOf(this.centro, this.alturaCentro),
        i = r.scale,
        a = this.radioEnPantalla();
      this.ctx.fx.particles.burst(Math.round(14 * e), () => {
        let e = Math.random() * Math.PI * 2,
          t = (160 + Math.random() * 200) * i;
        return {
          texture: n,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .75,
          drag: 4.5,
          life: .4 + Math.random() * .25,
          scaleFrom: .34 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(T(J.pastel)),
          rotation: Math.random() * 6.28,
          rotationSpeed: 4,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(18 * e), () => {
        let e = Math.random() * Math.PI * 2,
          n = (240 + Math.random() * 260) * i;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .7,
          drag: 5.5,
          life: .22 + Math.random() * .14,
          scaleFrom: .36 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: T(J.pastel),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(26 * e), () => {
        let e = Math.random() * Math.PI * 2,
          o = Math.sqrt(Math.random()) * a;
        return {
          texture: Math.random() < .4 ? n : t.spark,
          x: r.x + Math.cos(e) * o,
          y: r.y + Math.sin(e) * o * .6 - Math.random() * 14 * i,
          vx: Math.cos(e) * 30 * i,
          vy: -20 * i,
          gravity: 40 * i,
          drag: 1.2,
          life: .7 + Math.random() * .5,
          scaleFrom: .16 * i,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(T(J.pastel)),
          rotation: Math.random() * 6.28,
          rotationSpeed: 3,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(Math.round(6 * e), () => {
        let e = Math.random() * Math.PI * 2,
          n = (40 + Math.random() * 70) * i;
        return {
          texture: t.puff,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .6 - 20 * i,
          drag: 2.5,
          life: .6 + Math.random() * .3,
          scaleFrom: .3 * i,
          scaleTo: .8 * i,
          alphaFrom: .4,
          alphaTo: 0,
          tint: J.dust,
          rotation: Math.random() * 6.28,
          depthScale: i
        }
      })
    }
    emitLluvia(e, t, n) {
      let r = b(),
        i = t.scale;
      for (this.accLluvia += e * X.lluvia * (.4 + n); this.accLluvia >= 1;) {
        --this.accLluvia;
        let e = t.x + (Math.random() - .5) * 70 * i,
          n = (380 + Math.random() * 160) * i,
          a = .18 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: e,
          y: t.y - (70 + Math.random() * 40) * i,
          vx: (t.x - e) * .6,
          vy: n,
          drag: .5,
          life: a,
          scaleFrom: .3 * i,
          scaleTo: .08 * i,
          alphaFrom: .9,
          alphaTo: 0,
          ...Z(T(J.lluvia)),
          faceVelocity: !0,
          stretch: 3.2,
          depthScale: i
        })
      }
    }
    fizzle() {
      this.lunas.hide();
      let e = b(),
        t = this.moonAboveHead(),
        n = t.scale;
      this.ctx.fx.particles.burst(12, () => {
        let r = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 60) * n;
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 80 * n,
          drag: 2,
          life: .4,
          scaleFrom: .14 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(T(J.pastel)),
          depthScale: n
        }
      }), this.caster.flashTint(J.casterTint, 0)
    }
  };

function Z(e) {
  return {
    tint: e,
    blend: e === 16777215 ? `add` : `normal`
  }
}

function Q(e, t, n, r, i) {
  let a = new P(e, t, n, r, N);
  return i?.(a), l(e).add(a), !0
}
var se = {
  ...i,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= 50 && t <= g(e) * .9,
    alcanzaAire: !0
  }
};

function $(e, t, r, i) {
  let a = g(t) || 230,
    s = re(e.pos, r, a, i),
    c = y(e.pos, s, i),
    l = Math.min(o(e.pos, s), n(e.pos, c, a, e.mapa));
  return {
    dir: c,
    largo: l,
    centro: {
      x: e.pos.x + c.x * l,
      z: e.pos.z + c.z * l
    }
  }
}
var ce = {
  ...se,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new oe(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = $(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, S(M.radioOrbe)), e.target(a.centro, a.dir, n.radio ?? 34, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = $(e.caster, e.move, e.cursor, e.toCursor);
      return w(e, M.contacto, e.caster.pos, t.dir, t.largo, () => M.radioOrbe + a.bodyRadius) || C(e, M.contacto, t.centro, e.move.radio ?? 34)
    }
  }
};
export {
  ce as
  default
};
