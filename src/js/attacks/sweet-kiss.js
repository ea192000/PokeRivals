import {
  et as e
} from "/js/rules/regions.js";
import {
  o as t,
  t as n,
  u as r
} from "/js/game/textures.js";
import {
  c as i
} from "/js/rules/rules.js";
import {
  t as a
} from "/js/game/visual-random.js";
import {
  n as o
} from "/js/game/paralysis.js";
import {
  r as s
} from "/js/game/shader-mesh.js";
import {
  n as c,
  t as l
} from "/js/effects/status.js";
import {
  n as u
} from "/js/effects/johto-meshes.js";
// Sweet Kiss's heart; Attract uses it red (createKiss)
var KISS_PINK = {
  shader: `beso-dulce`,
  deep: `0.82, 0.18, 0.47`,
  rose: `1.0, 0.5, 0.72`,
  white: `1.0, 0.95, 0.97`,
  motas: [16748480, 16765412, 16777215, 15755942],
  estallido: 16761564
};

function createKiss(reglas, id, P) {
var d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uDis;

${r}
${t}

float dot2(vec2 v) { return dot(v, v); }
// corazón (distancia con signo): la punta abajo en y = 0, los lóbulos arriba hasta ~1,1
float sdHeart(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.0) return sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355;
  return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}

void main() {
  vec2 p = vec2(vUV.x, -vUV.y) * 0.82 + vec2(0.0, 0.5);
  float n = fbm(p * 3.2 + vec2(uSeed, -uTime * 1.7));
  float d = sdHeart(p) - (n - 0.5) * 0.13;
  float body = 1.0 - smoothstep(-0.03, 0.15, d);
  float inner = 1.0 - smoothstep(-0.38, -0.02, d);
  float core = exp(-dot2((p - vec2(0.0, 0.58)) / vec2(0.3, 0.26)));
  float halo = exp(-max(d, 0.0) * 8.0) * (1.0 - body);
  // deshacerse: el borde se come en ruido (al disiparse o al apretarse en la cara)
  float keep = smoothstep(uDis - 0.08, uDis + 0.08, n + inner * 0.25);
  vec3 deep = vec3(${P.deep});
  vec3 rose = vec3(${P.rose});
  vec3 white = vec3(${P.white});
  vec3 col = mix(deep, rose, inner);
  col += vec3(0.07, 0.03, 0.12) * sin(p.y * 10.0 + p.x * 4.0 - uTime * 6.0) * inner;
  col = mix(col, white, clamp(core * 0.85, 0.0, 1.0));
  float a = (body * 0.94 + halo * 0.32) * keep * uPower;
  col = mix(rose, col, body);
  finalColor = vec4(col * a, a);
}
`,
  f = class extends u {
    constructor() {
      super(d, P.shader, {
        uTime: s(0),
        uSeed: s(Math.random() * 40),
        uPower: s(0),
        uDis: s(-1)
      })
    }
    pintar(e, t, n = -1) {
      this.u.uTime = e, this.u.uPower = t, this.u.uDis = n
    }
  },
  p = {
    n: 5,
    vida: 1.1
  },
  m = .22,
  h = .35,
  g = 2.2,
  _ = {
    hz: 1.6,
    px: 7
  },
  v = P.motas,
  y = class extends c {
    grande = new f;
    chicos = [];
    acc = 0;
    ultimo = null;
    cara = null;
    constructor(e, t) {
      super(e, t), this.host.addChild(this.grande.mesh);
      for (let e = 0; e < p.n; e++) {
        let e = new f;
        this.chicos.push(e), this.host.addChild(e.mesh)
      }
    }
    destroy() {
      super.destroy();
      for (let e of [this.grande, ...this.chicos]) e.destroy()
    }
    cruiseHeight() {
      return 22
    }
    onWindup(e, t) {
      let n = this.mouthScreen();
      this.motas(e, 26, n.x, n.y, n.scale, !0), this.dibujar(n.x, n.y, n.scale, .35 + .65 * t, .5 + .5 * t, 0, 1), this.grande.mesh.zIndex = -this.caster.z + .003
    }
    onFlight(e, t) {
      this.ultimo = t;
      let n = Math.sin(this.time * Math.PI * 2 * _.hz) * _.px * t.scale,
        r = t.x - t.dy * n,
        i = t.y + t.dx * n * .5;
      this.motas(e, 30, r, i, t.scale, !1);
      let a = Math.max(0, Math.sin(this.time * Math.PI * 2 * g)) ** 6,
        o = Math.max(-1, Math.min(1, t.dx)) * .32 + Math.cos(this.time * Math.PI * 2 * _.hz) * .16;
      this.dibujar(r, i, t.scale, 1 + .16 * a, 1, o, Math.max(.55, Math.min(1, t.acorte))), this.grande.mesh.zIndex = this.zOf(this.pos)
    }
    onImpact(e, t) {
      let n = this.target;
      if (n && !this.cara) {
        let e = o(n);
        this.cara = {
          x: e.x,
          y: e.y - e.hh * .55,
          hw: e.hw,
          s: n.depthScale
        }, this.estallido(this.cara.x, this.cara.y, this.cara.s)
      }
      let r = this.cara;
      if (!r) return this.apagar();
      let i = Math.min(1, t / m);
      if (i < 1 ? this.dibujar(r.x, r.y, r.s, 1.1 - .35 * i, 1 - i * .4, 0, 1 + .4 * i, -.6 + 1.5 * i) : this.grande.hide(), !this.affected || !n) return i >= 1 && this.apagar();
      let a = Math.min(1, t / p.vida),
        s = n.isAlive && !n.isRetired,
        c = o(n),
        l = c.x,
        u = c.y - c.hh * .95;
      return this.chicos.forEach((e, i) => {
        if (!s) return e.hide();
        let o = i / p.n * Math.PI * 2 + t * 4.2,
          d = c.hw * .9 + 9 * r.s,
          f = 5.5 * r.s * (.6 + .4 * Math.min(1, t / .2));
        e.ubicar(l + Math.cos(o) * d, u + Math.sin(o) * d * .34, f, f, Math.cos(o) * .3, -n.z + (Math.sin(o) > 0 ? .004 : -.004)), e.pintar(this.time, (1 - a * a) * .95)
      }), a >= 1 || !s ? this.apagar() : !1
    }
    onFizzle(e, t) {
      let n = this.ultimo;
      if (!n) return this.apagar();
      let r = Math.min(1, t / h);
      return r >= 1 ? this.apagar() : (this.motas(e, 40, n.x, n.y, n.scale, !1), this.dibujar(n.x, n.y, n.scale, 1 + .25 * r, 1 - r * .5, 0, 1, -.6 + 1.6 * r), !1)
    }
    dibujar(e, t, n, r, i, a, o, s = -1) {
      let c = this.radio * n * 1.3 * r;
      this.grande.ubicar(e, t, c * o, c, a), this.grande.pintar(this.time, i, s)
    }
    apagar() {
      for (let e of [this.grande, ...this.chicos]) e.hide();
      return !0
    }
    motas(e, t, r, i, o, s) {
      this.acc += e * t;
      let c = n();
      for (; this.acc >= 1;) {
        --this.acc;
        let e = a(0, Math.PI * 2),
          t = (s ? 18 : 5) * o;
        this.ctx.fx.particles.spawn({
          texture: c.spark,
          x: r + Math.cos(e) * t,
          y: i + Math.sin(e) * t * .7,
          vx: s ? -Math.cos(e) * 60 * o : a(-14, 14) * o,
          vy: s ? -Math.sin(e) * 40 * o : a(8, 26) * o,
          drag: 2.2,
          life: a(.35, .6),
          scaleFrom: .14 * o,
          scaleTo: .03 * o,
          alphaFrom: .95,
          alphaTo: 0,
          tint: v[Math.floor(a(0, v.length))] ?? 16777215,
          blend: `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-6, 6),
          depthScale: o
        })
      }
    }
    estallido(e, t, r) {
      let i = n();
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: e,
        y: t,
        life: .3,
        scaleFrom: .3 * r,
        scaleTo: .9 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: P.estallido,
        blend: `normal`,
        depthScale: r
      });
      for (let n = 0; n < 14; n++) {
        let o = a(0, Math.PI * 2),
          s = a(50, 110) * r;
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: e,
          y: t,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .6 - 20 * r,
          drag: 3,
          gravity: 40 * r,
          life: a(.4, .7),
          scaleFrom: .16 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v[n % v.length] ?? 16777215,
          blend: `normal`,
          depthScale: r
        })
      }
    }
  },
  b = {
    ...reglas,
    ...i(id),
    ...l(y, id)
  };
return b
}
var b = createKiss(e, `sweet-kiss`, KISS_PINK);
export {
  b as
  default,
  createKiss
};
