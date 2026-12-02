import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n,
  zn as r
} from "/js/rules/regions.js";
import {
  gt as i,
  o as a,
  t as o
} from "/js/game/curves.js";
import {
  s
} from "/js/engine/filter.js";
import {
  _ as c,
  d as l,
  f as u,
  g as d,
  t as f,
  u as p
} from "/js/game/textures.js";
import {
  n as m
} from "/js/game/visual-random.js";
import {
  n as h
} from "/js/game/water-puddle.js";
import {
  _ as g,
  a as _,
  g as v,
  h as y,
  r as b,
  v as x,
  y as S
} from "/js/rules/arc-rule.js";
import {
  t as C
} from "/js/effects/thrown.js";
var w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uSpin;    // giro de la red (rad)
uniform float uGrid;    // medio lado de la grilla (mundo)
uniform float uR;       // radio de la red ahora (mundo)
uniform float uHole;    // 0..1 centro vacío
uniform float uHeat;    // 0..1 chispazo (al caer)
uniform float uAlpha;
uniform vec4 uColor;

${p}

const float TAU = 6.2831853;
const float SPOKES = 9.0;
const float TURNS = 4.0;
const float SPOKE_SEGS = 5.0;
const float CHORD_SEGS = 3.0;
const vec3 CORE = vec3(1.0, 1.0, 0.96);
const vec3 YEL = vec3(1.0, 0.86, 0.16);
const vec3 AMBER = vec3(1.0, 0.6, 0.08);

// desvío de un quiebre (k) del hilo (id), con la forma del cuadro (fs)
float kink(float id, float k, float fs) {
  return hash(vec2(id * 7.13 + k * 1.37, fs)) - 0.5;
}

// distancia a un zigzag que va sobre el eje x con quiebres cada L y desvío amp; cero en los extremos
// k = 0 y k = segs si \`pin\`. Devuelve (distancia, quiebre k, desvío en el quiebre k).
vec3 zigzag(vec2 q, float id, float L, float amp, float segs, float fs, bool pin) {
  float k = floor(q.x / L);
  float f = q.x / L - k;
  float h0 = kink(id, k, fs) * amp;
  float h1 = kink(id, k + 1.0, fs) * amp;
  if (pin) {
    h0 *= step(0.5, k) * step(k, segs - 0.5);
    h1 *= step(0.5, k + 1.0) * step(k + 1.0, segs - 0.5);
  } else {
    h0 *= step(0.5, k);
  }
  float slope = (h1 - h0) / L;
  float dist = abs(q.y - mix(h0, h1, f)) / sqrt(1.0 + slope * slope);
  return vec3(dist, k, h0);
}

// la rama que sale del quiebre k (a veces), hacia adelante y de costado, y se apaga en la punta
float branch(vec2 q, float id, float k, float h0, float L, float fs) {
  float on = step(0.45, hash(vec2(id * 3.1 + k, fs + 11.0))) * step(0.5, k);
  float side = hash(vec2(id + k * 5.3, fs + 4.0)) < 0.5 ? -1.0 : 1.0;
  float ang = 0.45 + 0.4 * hash(vec2(k + id, fs + 7.0));
  vec2 dir = vec2(cos(ang), side * sin(ang));
  float bl = L * (0.45 + 0.4 * hash(vec2(id - k, fs + 9.0)));
  vec2 st = vec2(k * L, h0);
  float t = clamp(dot(q - st, dir), 0.0, bl);
  float d = length(q - st - dir * t);
  float w = 0.5 * (1.0 - t / bl) + 0.08;
  return on * exp(-pow(d / w, 2.0)) * (1.0 - t / bl);
}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float r = d / max(uR, 1.0);
  float th = atan(wp.y, wp.x) + uSpin;
  // la forma salta a otra cada pocos cuadros: el parpadeo eléctrico, sin deslizarse
  float fs = uSeed + floor(uTime * 20.0) * 3.17;
  float sector = TAU / SPOKES;
  float w = 0.9 + 0.5 * uHeat;

  // rayos de la tela: en el marco del rayo más cercano, x hacia afuera
  float idx = floor(th / sector + 0.5);
  float tl = th - idx * sector;
  vec2 qs = vec2(d * cos(tl), d * sin(tl));
  float Ls = uR / SPOKE_SEGS;
  vec3 zs = zigzag(qs, idx, Ls, Ls * 0.55, SPOKE_SEGS, fs, false);
  float onS = step(0.2, hash(vec2(idx * 1.9 + zs.y, fs + 2.0)));
  float spoke = exp(-pow(zs.x / w, 2.0)) * onS * smoothstep(0.04, 0.14, r);
  float twig = branch(qs, idx, zs.y, zs.z, Ls, fs) * onS;

  // anillos: cuerdas rectas entre dos rayos (polígono), quebradas en zigzag y clavadas en los rayos
  float sidx = floor(th / sector);
  float tb = th - (sidx + 0.5) * sector;
  float pr = d * cos(tb);
  float pc = d * sin(tb);
  float gap = uR / TURNS * cos(sector * 0.5);
  float j = max(1.0, floor(pr / gap + 0.5));
  float hc = j * (uR / TURNS) * sin(sector * 0.5);
  float Lc = 2.0 * hc / CHORD_SEGS;
  vec3 zc = zigzag(vec2(pc + hc, pr - j * gap), sidx * 13.0 + j, Lc, Lc * 0.6, CHORD_SEGS, fs, true);
  float onC = step(0.25, hash(vec2(sidx * 2.7 + j * 1.3 + zc.y, fs + 5.0)));
  float ring = exp(-pow(zc.x / w, 2.0)) * onC * step(abs(pc), hc) * step(j, TURNS);

  float fil = max(max(spoke, ring), twig * 0.85);
  float dMin = min(zs.x, zc.x);
  float coreA = exp(-pow(dMin / (0.32 + 0.2 * uHeat), 2.0)) * max(onS, onC);
  // la red se termina blanda (sin borde) y, si se pide, con el centro vacío
  float body = (1.0 - smoothstep(0.88, 1.04, r)) * smoothstep(uHole * 0.8, uHole, r);
  float flick = 0.7 + 0.3 * hash(vec2(fs, 1.0));
  float e = fil * body * flick * (0.85 + uHeat * 0.6);
  // halo tibio alrededor de los hilos y un velo de carga en el centro
  float halo = (exp(-pow(dMin / (3.5 + 3.0 * uHeat), 2.0)) * 0.35 + 0.06 * (1.0 - r)) * body;
  vec3 col = mix(YEL, CORE, clamp(coreA * 1.2, 0.0, 1.0)) * e + AMBER * halo * (0.6 + uHeat);
  float a = clamp(e * 0.7 + halo * 0.25, 0.0, 1.0);
  float k = uAlpha;
  finalColor = vec4(col * k, a * k) * uColor;
}
`,
  T = 22,
  E = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      let r = h({
        x: 0,
        z: 0
      }, 1, 0, T);
      this.geometry = new c({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: l,
          fragment: w,
          name: `electroweb`
        },
        resources: {
          webUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uSpin: {
              value: 0,
              type: `f32`
            },
            uGrid: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 40,
              type: `f32`
            },
            uHole: {
              value: 0,
              type: `f32`
            },
            uHeat: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 0,
              type: `f32`
            },
            uColor: {
              value: new Float32Array([1, 1, 1, 1]),
              type: `vec4<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.webUniforms.uniforms, this.mesh = new d({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let r = Math.max(2, e.radio * 1.12),
        i = this.geometry.positions;
      for (let a = 0; a < 23; a++)
        for (let o = 0; o < 23; o++) {
          let s = n(e.center.x + (o / T * 2 - 1) * r, e.center.z + (a / T * 2 - 1) * r, t),
            c = (a * 23 + o) * 2;
          i[c] = s.sx, i[c + 1] = s.sy - e.altura * s.scale
        }
      this.geometry.getBuffer(`aPosition`).update();
      let a = this.u;
      a.uTime = e.time, a.uSpin = e.spin, a.uGrid = r, a.uR = e.radio, a.uHole = e.hole ?? 0, a.uHeat = e.heat ?? 0, a.uAlpha = e.alpha, this.mesh.visible = e.alpha > .002 && e.radio > .5
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  D = {
    glow: 16765503,
    core: 16776160,
    flash: 16770688,
    spark: [16777215, 16770688, 16765503, 16757274]
  },
  O = {
    giro: 2.2,
    chispazo: .22,
    shake: 3.5,
    envolturaRadio: 22,
    envolturaAltura: 14,
    envolturaHueco: .42,
    chispasVuelo: 70,
    chispasAtrapado: 14
  },
  k = class {
    ctx;
    regla;
    caster;
    target;
    origin;
    radio;
    flight;
    dist;
    seed = Math.random() * 40;
    web;
    orb;
    atrapados = [];
    phase = `charge`;
    t = 0;
    landedAt = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.target = t.target, this.radio = t.radio, this.origin = t.origin, this.dist = t.dist, this.flight = t.flight, this.web = new E(this.seed), this.orb = new s(f().glow), this.orb.anchor.set(.5), this.orb.tint = D.glow, this.orb.blendMode = `add`, this.orb.visible = !1, e.fx.world.addChild(this.web.mesh, this.orb)
    }
    update(e) {
      return this.t += e, this.phase === `charge` && this.updateCharge(e), this.phase === `flight` && this.updateFlight(e), this.phase === `landed` ? this.updateLanded(e) : this.phase === `cancelled`
    }
    destroy() {
      this.web.destroy();
      for (let e of this.atrapados) e.web.destroy();
      this.orb.destroy()
    }
    updateCharge(e) {
      if (this.regla.cancelada) {
        this.phase = `cancelled`, this.orb.visible = !1;
        return
      }
      let t = o(this.t / v.carga),
        n = this.handPoint(),
        r = this.caster.depthScale;
      this.orb.visible = !0, this.orb.position.set(n.x, n.y), this.orb.scale.set((.12 + .18 * t) * r * (.9 + .2 * Math.random())), this.orb.alpha = .6 + .4 * t, this.sparks(n, r, e * 60, 24), this.regla.fase !== `carga` && (this.phase = `flight`)
    }
    handPoint() {
      let e = n(this.origin.x, this.origin.z, this.ctx.fx.camX);
      return {
        x: e.sx,
        y: e.sy - v.alturaSalida * e.scale
      }
    }
    updateFlight(e) {
      let t = o((this.t - v.carga) / this.flight),
        r = {
          x: this.origin.x + (this.target.x - this.origin.x) * t,
          z: this.origin.z + (this.target.z - this.origin.z) * t
        },
        i = g(this.dist, t),
        a = x(t);
      this.web.draw({
        center: r,
        altura: i,
        radio: this.radio * a,
        spin: this.t * O.giro * Math.PI * 2,
        time: this.t,
        heat: .3 * (1 - t),
        alpha: 1
      }, this.ctx.fx.camX);
      let s = n(r.x, r.z, this.ctx.fx.camX),
        c = {
          x: s.sx,
          y: s.sy - i * s.scale
        };
      this.orb.position.set(c.x, c.y), this.orb.scale.set(.3 * s.scale * (1 - t * .6)), this.orb.alpha = .7 * (1 - t), this.sparks(c, s.scale, e * O.chispasVuelo, this.radio * a * .8), (this.regla.fase === `piso` || this.regla.fase === `fin`) && this.land()
    }
    land() {
      this.phase = `landed`, this.landedAt = this.regla.landedAt, this.orb.visible = !1;
      for (let {
          r: e,
          hasta: t
        }
        of this.regla.atrapados) {
        let n = new E(this.seed + this.atrapados.length * 7.3);
        this.ctx.fx.world.addChild(n.mesh), this.atrapados.push({
          r: e,
          web: n,
          hasta: t,
          acc: 0
        })
      }
      let e = n(this.target.x, this.target.z, this.ctx.fx.camX);
      this.ctx.fx.shake(O.shake, .22), this.ctx.fx.flash(D.flash, .12, .14), this.sparks({
        x: e.sx,
        y: e.sy - 4 * e.scale
      }, e.scale, 40, this.radio * .9)
    }
    updateLanded(e) {
      let t = this.t - this.landedAt,
        n = v.segundos + v.apaga,
        r = Math.max(0, 1 - t / O.chispazo),
        i = t < v.segundos ? 1 - .45 * o(t / v.segundos) : .55 * (1 - o((t - v.segundos) / v.apaga));
      return this.web.draw({
        center: this.target,
        altura: .5,
        radio: this.radio * (1 + .06 * a(o(t / .15))),
        spin: this.landedAt * O.giro * Math.PI * 2,
        time: this.t,
        heat: r,
        alpha: i
      }, this.ctx.fx.camX), this.updateTrapped(e), t >= n && this.atrapados.every(e => this.t >= e.hasta + v.apaga || !e.r.isAlive)
    }
    updateTrapped(e) {
      let t = O;
      for (let n of this.atrapados) {
        let r = n.r,
          i = n.hasta - this.t;
        if (!r.isAlive || i < -v.apaga) {
          n.web.hide();
          continue
        }
        let a = i > 0 ? Math.min(1, (v.segundos - i) / .1) : 1 + i / v.apaga;
        if (n.web.draw({
            center: r.pos,
            altura: t.envolturaAltura,
            radio: t.envolturaRadio,
            spin: this.t * .8,
            time: this.t,
            hole: t.envolturaHueco,
            heat: .2,
            alpha: a * .9
          }, this.ctx.fx.camX), i <= 0) continue;
        n.acc += e * t.chispasAtrapado;
        let o = r.bodyScreenPoint;
        for (; n.acc >= 1;) --n.acc, this.sparks(o, r.depthScale, 1, 18)
      }
    }
    sparks(e, t, n, r) {
      let i = f(),
        a = Math.floor(n) + +(Math.random() < n % 1);
      for (; a-- > 0;) {
        let n = Math.random() * Math.PI * 2,
          a = Math.random() * r * t,
          o = (30 + Math.random() * 70) * t;
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: e.x + Math.cos(n) * a,
          y: e.y + Math.sin(n) * a * .55,
          vx: Math.cos(n) * o,
          vy: Math.sin(n) * o * .6 - 10 * t,
          drag: 3,
          life: .12 + Math.random() * .18,
          scaleFrom: (.06 + Math.random() * .06) * t,
          scaleTo: .01 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(D.spark),
          blend: `add`,
          depthScale: t
        })
      }
    }
  };

function A(e, t, n, r, a) {
  let o = new b(e, t, n, _(e, t, n, r));
  return a?.(o), i(e).add(o), !0
}
var j = {
  ...r,
  cast: (e, t, n, r) => A(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= u(e) + (e.radio ?? 44) * .5,
    lead: (e, t) => S(t)
  },
  cast: (e, t, n, r) => A(e, t, n, r, t => e.fx.add(new k(e, t))),
  indicator: C(_, e => e.radio ?? 44, .22, y)
};
export {
  j as
  default
};
