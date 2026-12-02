import {
  K as e
} from "/js/rules/regions.js";
import {
  l as t,
  t as n,
  vt as r
} from "/js/game/curves.js";
import {
  n as i,
  u as a
} from "/js/game/textures.js";
import {
  B as o,
  E as s,
  H as c,
  U as l,
  V as u
} from "/js/rules/rules.js";
import {
  a as d,
  c as f,
  i as p,
  o as m
} from "/js/game/toxic-fx.js";
import {
  d as h
} from "/js/effects/charge-shared.js";
import {
  t as g
} from "/js/effects/thrust.js";
import {
  i as _,
  t as v
} from "/js/effects/johto-lunge.js";
import {
  i as y,
  n as b,
  r as x,
  t as S
} from "/js/effects/oriented-piece.js";
var C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uG1;
uniform float uG2;
uniform float uUp;
uniform float uDrip;
uniform float uHit;

const vec3 DEEP = vec3(0.17, 0.02, 0.24);
const vec3 BODY = vec3(0.47, 0.11, 0.66);
const vec3 BRIGHT = vec3(0.70, 0.24, 1.00);
const vec3 MAGENTA = vec3(0.88, 0.30, 1.00);
const vec3 HOT = vec3(0.97, 0.74, 1.00);
${a}
${i}

// un tajo de a a b, trazado hasta g (0..1): densidad, lomo y cuánto gotea en este punto
vec3 tajo(vec2 q, vec2 a, vec2 b, float g, float seed) {
  if (g <= 0.0) return vec3(0.0);
  vec2 ab = b - a;
  float L = length(ab);
  vec2 dirv = ab / L;
  vec2 nrm = vec2(-dirv.y, dirv.x);
  float t = dot(q - a, dirv) / L;
  float off = dot(q - a, nrm);
  float flow = fbm(vec2(t * 5.0 - uTime * 2.6 + seed, seed));
  // gruesa en el medio, afinada en las puntas, y viva (se hincha con el ruido que corre)
  float w = 0.15 * pow(sin(3.14159 * clamp(t, 0.0, 1.0)), 0.7) * (0.75 + 0.5 * flow) + 0.012;
  float dAlong = max(max(-t, t - g), 0.0) * L;
  float d = length(vec2(dAlong, off));
  float body = smoothstep(w + 0.03, w - 0.03, d + (flow - 0.5) * 0.05);
  float lomo = exp(-pow((off - w * 0.35) / max(w * 0.4, 1e-3), 2.0)) * body;
  // los hilos que cuelgan: columnas por debajo del tajo (q.y hacia abajo de la cinta)
  float col = floor(q.x * 9.0 + seed * 3.0);
  float hc = hash(vec2(col, seed));
  float cx = (col + 0.5 + (hc - 0.5) * 0.4) / 9.0 - seed * 3.0 / 9.0;
  float tl = (cx - a.x) / ab.x;
  float lineY = a.y + tl * ab.y;
  float below = lineY - q.y;
  float largo = uDrip * (0.15 + 0.35 * hc) * step(0.45, hc) * step(0.05, tl) * step(tl, g - 0.05);
  float ancho = 0.028 * (1.0 - 0.6 * clamp(below / max(largo, 1e-3), 0.0, 1.0));
  float hilo = smoothstep(ancho, ancho * 0.4, abs(q.x - cx)) * step(0.0, below) * smoothstep(largo, largo - 0.04, below);
  float gota = smoothstep(0.05, 0.03, length(vec2(q.x - cx, below - largo))) * step(0.01, largo);
  return vec3(body, lomo, max(hilo, gota));
}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uUp);
  vec3 A = tajo(q, vec2(-0.85, 0.85), vec2(0.85, -0.85), uG1, uSeed);
  vec3 B = tajo(q, vec2(0.85, 0.85), vec2(-0.85, -0.85), uG2, uSeed + 1.7);
  float body = max(A.x, B.x);
  float lomo = max(A.y, B.y);
  float hilos = max(A.z, B.z) * (1.0 - body);
  float n = fbm(q * 4.0 + vec2(uTime * 0.8, uSeed));
  vec3 col = mix(DEEP, BODY, 0.45 + 0.4 * n);
  col = mix(col, BRIGHT, smoothstep(0.2, 0.8, lomo));
  col = mix(col, MAGENTA, smoothstep(0.55, 0.95, lomo) * 0.8);
  // brillo húmedo que corre por el lomo
  float gloss = smoothstep(0.75, 1.0, lomo) * (0.6 + 0.4 * sin(uTime * 9.0 + q.x * 8.0));
  col = mix(col, HOT, clamp(gloss * 0.7 + uHit * lomo * 0.5, 0.0, 1.0));
  // donde se cruzan, el veneno se junta: más hondo y más brillante el centro
  float cruce = A.x * B.x;
  col = mix(col, MAGENTA, cruce * 0.35);
  vec3 hiloCol = mix(BODY, DEEP, 0.4);
  float a = clamp(body * 0.95 + hilos * 0.9, 0.0, 1.0);
  vec3 rgb = col * body * 0.95 + hiloCol * hilos * 0.9;
  float border = 1.0 - smoothstep(1.15, 1.25, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb, a) * border * uAlpha;
}
`,
  w = class extends S {
    constructor() {
      super(C, `cross-poison-x`, {
        uG1: 0,
        uG2: 0,
        uUp: 1,
        uDrip: 0,
        uHit: 0
      })
    }
  },
  T = {
    quad: 1,
    uv: 1.25,
    outTime: .26,
    outDrift: 14
  },
  E = class {
    ctx;
    regla;
    caster;
    x = new w;
    pendientes = [];
    soltarOyente;
    time = 0;
    drip = 0;
    outFrom = null;
    hitAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, (this.caster.container.parent ?? e.fx.world).addChild(this.x.mesh), this.soltarOyente = r(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    update(e) {
      this.time += e, this.drip = Math.min(1, this.drip + e * 2.4);
      let r = this.regla;
      if (r.fin?.tipo === `ahogo`) return this.x.hide(), this.soltarOyente(), !0;
      this.caster.isAlive && (r.fase === `charge` ? this.caster.reproject() : this.caster.applyProjection(this.ctx.fx.camX));
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      switch (r.fase) {
        case `charge`: {
          let i = t(r.tFase, 0, _.carga);
          this.dibujar(c(this.caster.pos, r.dir, r.alcance, 0).cruce, .7 + .3 * i, n(i * 1.3), 0, 1), this.gotear(e);
          break
        }
        case `lunge`:
          this.dibujar(this.cruce(), 1, 1, n(r.k * 1.6), 1), this.gotear(e);
          break;
        case `stuck`:
          this.dibujar(this.cruce(), 1, 1, 1, 1);
          break;
        case `recover`:
        case `done`: {
          let e = this.outFrom;
          if (!e) {
            this.x.hide();
            break
          }
          let t = n((this.time - e.start) / T.outTime);
          if (t >= 1) this.x.hide();
          else {
            let n = {
              x: e.at.x + r.dir.x * T.outDrift * t,
              z: e.at.z + r.dir.z * T.outDrift * t
            };
            this.dibujar(n, 1 + .2 * t, 1, 1, (1 - t) * (1 - t))
          }
          break
        }
      }
      r.fase === `done` && this.soltarOyente();
      let i = this.outFrom === null || this.time - this.outFrom.start >= T.outTime;
      return r.fase === `done` && i
    }
    destroy() {
      this.soltarOyente(), this.x.destroy()
    }
    cruce() {
      let e = this.regla;
      return c(e.origen, e.dir, e.alcance, e.k).cruce
    }
    alFase(e) {
      e === `golpe` ? this.revienta() : e === `fallo` ? this.alPiso() : e === `recover` && (this.outFrom = {
        at: this.cruce(),
        start: this.time
      })
    }
    pantalla(e) {
      return x(e, b(this.caster), this.ctx.fx.camX)
    }
    dibujar(e, t, n, r, i) {
      if (!this.caster.isAlive && !this.outFrom) {
        this.x.hide();
        return
      }
      let a = this.pantalla(e),
        o = h(e, this.regla.dir, this.ctx.fx.camX),
        s = this.regla.radio * a.s * T.quad * t;
      this.x.dibujar({
        cx: a.x,
        cy: a.y,
        ax: o.x,
        ay: o.y,
        halfAlong: s * y(o.foreshorten),
        halfAcross: s,
        uv: T.uv
      }, this.time, i);
      let c = this.x.uni;
      c.uG1 = n, c.uG2 = r, c.uUp = o.x >= 0 ? -1 : 1, c.uDrip = this.drip, c.uHit = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / .2), this.x.mesh.zIndex = Math.max(this.caster.container.zIndex, -e.z) + .002
    }
    gotear(e) {
      if (!this.caster.isAlive || Math.random() > e * 14) return;
      let t = this.pantalla(this.regla.fase === `charge` ? c(this.caster.pos, this.regla.dir, this.regla.alcance, 0).cruce : this.cruce()),
        n = this.regla.radio * t.s * .7;
      m(this.ctx.fx, t.x + (Math.random() - .5) * 2 * n, t.y + Math.random() * n * .6, t.s, {
        count: 1,
        angle: Math.PI / 2,
        spread: .3,
        speedMin: 20,
        speedMax: 60,
        sizeMin: .16,
        sizeMax: .26,
        gravity: 560,
        life: .45,
        stretch: 2.2
      })
    }
    revienta() {
      let e = this.regla.fin?.golpe;
      if (!e) return;
      this.hitAt = this.time;
      let t = e.a;
      e.out && e.out.dano > 0 && t.flashTint(14192895, .24);
      let n = this.pantalla(this.cruce()),
        r = n.s,
        i = h(this.caster.pos, this.regla.dir, this.ctx.fx.camX);
      this.ctx.fx.shake(5, .16), m(this.ctx.fx, n.x, n.y, r, {
        count: 26,
        angle: Math.atan2(i.y, i.x) - .4,
        spread: 2.6,
        speedMin: 120,
        speedMax: 320,
        sizeMin: .18,
        sizeMax: .34,
        gravity: 620,
        lift: 120,
        life: .7,
        stretch: 2.4
      });
      let a = t.feetScreenPoint,
        o = t.depthScale;
      p(this.ctx.fx, n.x, n.y, r, {
        count: 12,
        spread: 16,
        rise: 40,
        vx: i.x * 40,
        sizeFrom: .22,
        sizeTo: .6,
        life: .9,
        alpha: .6
      }), f(this.ctx.fx, {
        x: n.x,
        y: n.y,
        tamano: 1.1 * r,
        vida: .32,
        alfa: .55,
        profundidad: r
      }), d(this.ctx.fx, a.x, a.y - 4 * o, o, 6, 14)
    }
    alPiso() {
      let e = this.pantalla(this.cruce());
      m(this.ctx.fx, e.x, e.y, e.s, {
        count: 10,
        angle: Math.PI / 2,
        spread: 1.4,
        speedMin: 40,
        speedMax: 120,
        sizeMin: .16,
        sizeMax: .26,
        gravity: 560,
        life: .6
      }), p(this.ctx.fx, e.x, e.y, e.s, {
        count: 5,
        spread: 12,
        rise: 30,
        sizeFrom: .18,
        sizeTo: .45,
        life: .7,
        alpha: .45
      })
    }
  },
  D = {
    alcancePorDefecto: _.alcance,
    radioPorDefecto: _.radio,
    frente: u,
    paso: o.paso,
    alcanza: l
  },
  O = {
    ...e,
    cast: (e, t, n, r) => v(e, t, n, r),
    bot: s(D),
    cast: (e, t, n, r) => v(e, t, n, r, t => e.fx.add(new E(e, t))),
    indicator: g(D)
  };
export {
  O as
  default
};
