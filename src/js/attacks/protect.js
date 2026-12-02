import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Ur as n,
  ja as r
} from "/js/rules/regions.js";
import {
  An as i,
  D as a,
  Tn as o,
  a as s,
  gt as c,
  ht as l,
  l as u,
  rt as d,
  st as f,
  vt as p,
  yt as m
} from "/js/game/curves.js";
import {
  _ as h,
  d as g,
  g as _,
  t as v,
  u as y
} from "/js/game/textures.js";
import {
  u as b
} from "/js/game/indicator-shapes.js";
import {
  t as x
} from "/js/game/battle-events.js";
var S = 1.5,
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uAlpha;
uniform float uHit;
uniform vec2 uHitDir;
uniform vec4 uColor;

const vec3 CORE = vec3(1.0, 1.0, 0.97);
const vec3 MINT = vec3(0.62, 1.0, 0.84);
const vec3 TEAL = vec3(0.24, 0.86, 0.74);
const vec3 FLASH = vec3(1.0, 0.98, 0.86);

${y}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.03 + vec2(5.1, 2.3)) + 0.15 * noise(p * 4.11 + vec2(1.7, 8.2));
}

void main() {
  vec2 uv = vUV;
  float t = uTime;
  float r = length(uv);
  float pw = clamp(uPower, 0.0, 1.0);
  // el borde ondula apenas (energía, no vidrio)
  float ang = atan(uv.y, uv.x);
  float wob = (noise(vec2(ang * 2.0 + t * 1.5, t * 0.7 + uSeed)) - 0.5) * 0.06;
  float rr = r + wob;
  // casco: fresnel que sube hacia el borde y se disuelve justo afuera
  float shell = smoothstep(0.35, 1.0, rr) * (1.0 - smoothstep(0.96, 1.08, rr));
  float fres = pow(clamp(rr, 0.0, 1.0), 2.2) * (1.0 - smoothstep(0.96, 1.08, rr));
  // vetas de luz que corren por la superficie (proyección esférica: se apretan hacia el borde)
  vec2 sph = uv / sqrt(max(1.0 - min(r * r, 0.98), 0.04));
  float vein = smoothstep(0.58, 0.82, fbm(sph * 1.6 + vec2(t * 0.6, -t * 0.9) + uSeed));
  float sparkle = smoothstep(0.86, 0.96, noise(sph * 5.0 + vec2(-t * 1.3, t * 0.8) + uSeed * 2.0));
  float inside = 1.0 - smoothstep(0.98, 1.06, rr);
  // golpe: fogonazo donde pegó y onda que recorre el casco
  vec2 p0 = uHitDir * 0.92;
  float dHit = distance(uv, p0);
  float flash = exp(-dHit * dHit * 9.0) * uHit * inside;
  float wave = exp(-pow((dHit - (1.0 - uHit) * 1.7) * 5.0, 2.0)) * uHit * shell;

  float a = inside * (0.16 + 0.85 * fres + 0.5 * vein * (0.4 + 0.6 * shell) + 0.4 * sparkle * shell) * pw;
  a += wave * 0.7 + flash * 0.9;
  vec3 col = mix(TEAL, MINT, clamp(0.3 + 0.7 * shell + 0.4 * vein, 0.0, 1.0));
  col = mix(col, CORE, clamp(sparkle * 0.8 + fres * 0.35 + wave * 0.8, 0.0, 1.0));
  col = mix(col, FLASH, clamp(flash * 1.3, 0.0, 1.0));
  // halo blando afuera (llega a 0 antes del borde del quad)
  float halo = (1.0 - inside) * exp(-max(rr - 1.0, 0.0) * 7.0) * (1.0 - smoothstep(1.2, 1.45, r)) * (0.45 * pw + 0.6 * uHit);
  vec3 rgb = col * clamp(a, 0.0, 1.0) + MINT * halo;
  float alpha = clamp(a + halo * 0.8, 0.0, 1.0);
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  w = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      this.geometry = new h({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1.5, -1.5, S, -1.5, S, S, -1.5, S]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: g,
          fragment: C,
          name: `protect-shield`
        },
        resources: {
          shieldUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uPower: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uHit: {
              value: 0,
              type: `f32`
            },
            uHitDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.shieldUniforms.uniforms, this.mesh = new _({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.rx > .5 && e.ry > .5;
      if (this.mesh.visible = t, !t) return;
      let n = e.cx - e.rx * S,
        r = e.cx + e.rx * S,
        i = e.cy - e.ry * S,
        a = e.cy + e.ry * S;
      this.geometry.positions = new Float32Array([n, i, r, i, r, a, n, a]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uAlpha = e.alpha, this.u.uHit = Math.max(0, Math.min(1, e.hit)), this.u.uHitDir.set([e.hitX, e.hitY])
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  T = {
    mint: 10485718,
    teal: 4053949,
    white: 16777215,
    flash: 16776160,
    text: 12124134
  },
  E = {
    porAlto: .72,
    minimo: 26,
    alto: 1.06
  },
  D = .32,
  O = class {
    ctx;
    regla;
    caster;
    bubble = new w;
    soltarOyente;
    time = 0;
    hit = 0;
    hitDir = {
      x: 0,
      y: -1
    };
    lastText = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.bubble.mesh), this.caster.flashTint(T.mint, .18), this.emitOpen(), this.soltarOyente = p(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (this.time += e, this.hit = Math.max(0, this.hit - e / D), !this.caster.isAlive) return !0;
      let t = o.ventana + o.cae,
        n = this.regla.t,
        r = s(u(n, 0, o.alza)),
        i = 1 - u(n, o.ventana, t);
      return this.draw(r * (1 + .15 * (1 - i)), i), this.regla.terminada ? (this.bubble.hide(), !0) : !1
    }
    destroy() {
      this.soltarOyente(), this.bubble.destroy()
    }
    alFase(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && e.nombre === `bloquea` && e.en && this.bloquear(e.en)
    }
    bloquear(e) {
      let t = this.center(),
        n = r(e.x, e.z, this.ctx.fx.camX),
        i = n.sx - t.x,
        s = n.sy - 20 * t.s - t.y,
        c = Math.hypot(i, s);
      c < 1 ? (i = 0, s = 1) : (i /= c, s /= c), this.hitDir = {
        x: i,
        y: s
      }, this.hit = 1, this.ctx.fx.shake(2.5, .1), this.emitParry(t.x + i * t.rx * .92, t.y + s * t.ry * .92, i, s, t.s), (this.lastText < 0 || this.time - this.lastText >= o.cartelCada) && (this.lastText = this.time, this.caster.reproject(), this.ctx.fx.floatingText(a(this.caster), x().bloqueado, T.text, this.caster.depthScale))
    }
    center() {
      let e = this.caster.bodyScreenPoint,
        t = this.caster.depthScale,
        n = (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y),
        r = Math.max(E.minimo * t, n * E.porAlto);
      return {
        x: e.x,
        y: e.y,
        rx: r,
        ry: r * E.alto,
        s: t
      }
    }
    draw(e, t) {
      let n = this.center();
      this.bubble.draw({
        cx: n.x,
        cy: n.y,
        rx: n.rx * e,
        ry: n.ry * e,
        time: this.time,
        power: Math.min(1, e),
        alpha: t,
        hit: this.hit,
        hitX: this.hitDir.x,
        hitY: this.hitDir.y
      })
    }
    emitOpen() {
      let e = v(),
        t = this.center();
      this.ctx.fx.particles.spawn({
        texture: e.glow,
        x: t.x,
        y: t.y,
        life: .22,
        scaleFrom: .6 * t.s,
        scaleTo: 1.6 * t.s,
        alphaFrom: .7,
        alphaTo: 0,
        tint: T.mint,
        depthScale: t.s
      }), this.ctx.fx.particles.burst(14, n => {
        let r = n / 14 * Math.PI * 2 + Math.random() * .3,
          i = t.rx / .18 * (.8 + Math.random() * .3);
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * (t.ry / t.rx),
          drag: 9,
          life: .2 + Math.random() * .08,
          scaleFrom: .32 * t.s,
          scaleTo: .08 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? T.mint : T.white,
          depthScale: t.s
        }
      })
    }
    emitParry(e, t, n, r, i) {
      let a = v();
      this.ctx.fx.particles.spawn({
        texture: a.glow,
        x: e,
        y: t,
        life: .16,
        scaleFrom: .9 * i,
        scaleTo: 1.8 * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: T.flash,
        depthScale: i
      }), this.ctx.fx.particles.spawn({
        texture: a.ring,
        x: e,
        y: t,
        life: .22,
        scaleFrom: .2 * i,
        scaleTo: .9 * i,
        alphaFrom: .7,
        alphaTo: 0,
        tint: T.mint,
        depthScale: i
      }), this.ctx.fx.particles.burst(12, () => {
        let o = Math.atan2(r, n) + (Math.random() - .5) * 2.2,
          s = (260 + Math.random() * 220) * i;
        return {
          texture: a.spark,
          x: e,
          y: t,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s,
          gravity: 240 * i,
          drag: 3,
          life: .22 + Math.random() * .12,
          scaleFrom: .38 * i,
          scaleTo: .08 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? T.white : T.mint,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: i
        }
      })
    }
  },
  k = class {
    id = l();
    caster;
    move;
    moveId;
    t = 0;
    ctx;
    arriba = !0;
    liberada = !1;
    fin = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.moveId = n.id, f(t, this), t.lockControl(!0)
    }
    get terminada() {
      return this.fin
    }
    update(e) {
      return this.t += e, this.caster.isAlive ? (this.arriba && !i(this.t) && this.bajar(), this.t >= o.ventana + o.cae && (this.liberar(), this.terminar())) : this.terminar()
    }
    destroy() {
      this.bajar(), this.liberar()
    }
    bloquear(e) {
      m(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.moveId,
        proceso: this.id,
        nombre: `bloquea`,
        t: this.t,
        en: e
      })
    }
    bajar() {
      this.arriba && (this.arriba = !1, d(this.caster, this))
    }
    liberar() {
      this.liberada || (this.liberada = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar() {
      return this.fin = !0, !0
    }
  };

function A(e, t, n, r, i) {
  let a = new k(e, t, n);
  return i?.(a), c(e).add(a), !0
}
var j = {
  ...n,
  cast: (e, t, n, r) => A(e, t, n, r),
  cast: (e, t, n, r) => A(e, t, n, r, t => e.fx.add(new O(e, t))),
  indicator: b(2, () => !0)
};
export {
  j as
  default
};
