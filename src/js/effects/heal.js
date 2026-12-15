import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  D as t,
  l as n,
  o as r,
  vt as i,
  wn as a
} from "/js/game/curves.js";
import {
  _ as o,
  t as s,
  u as c
} from "/js/game/textures.js";
import {
  u as l
} from "/js/game/indicator-shapes.js";
import {
  f as u,
  gt as d
} from "/js/rules/rules.js";
import {
  n as f
} from "/js/game/visual-random.js";
import {
  n as p
} from "/js/game/shader-mesh.js";
var m = {
    recover: {
      core: [1, .99, .9],
      mid: [1, .86, .48],
      edge: [1, .62, .24],
      swirl: 0
    },
    roost: {
      core: [.98, 1, .97],
      mid: [.78, 1, .86],
      edge: [.6, .88, .96],
      swirl: 1
    }
  },
  h = {
    lados: 1.6,
    abajo: .14,
    arriba: .1
  },
  g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uAlpha;
uniform float uSwirl;
uniform vec3 uCore;
uniform vec3 uMid;
uniform vec3 uEdge;
uniform vec4 uColor;

${c}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.07 + vec2(3.7, 1.3)) + 0.15 * noise(p * 4.2 + vec2(8.1, 2.9));
}

void main() {
  float x = vUV.x;
  float y = vUV.y;
  float t = uTime;
  float pw = clamp(uPower, 0.0, 1.0);
  // la columna crece desde el piso con la intensidad
  float h = mix(0.35, 1.0, pw);
  float yy = clamp(y / h, 0.0, 1.2);
  // espiral (Respiro): las bandas se tuercen con la altura y la columna se ensancha un poco arriba
  float w = 1.0 + 0.25 * uSwirl * yy;
  float xs = x / w;
  float n = fbm(vec2(xs * 1.4 + uSeed, y * 2.2 - t * 1.6));
  float col = exp(-xs * xs * (2.2 - 0.6 * uSwirl)) * (1.0 + (n - 0.5) * 0.6);
  float top = 1.0 - smoothstep(0.55, 1.0, yy + (n - 0.5) * 0.3);
  float bot = smoothstep(-0.08, 0.06, y);
  float phase = mix(0.0, asin(clamp(xs, -1.0, 1.0)) * 2.0 - yy * 7.0, uSwirl);
  float bands = 0.5 + 0.5 * sin(y * 14.0 - t * 6.0 + phase + (n - 0.5) * 2.5);
  float streak = smoothstep(0.6, 0.9, noise(vec2(xs * 4.0 + phase * 0.5 + uSeed, y * 6.0 - t * 4.0)));
  float body = col * top * bot;
  float a = body * (0.34 + 0.5 * smoothstep(0.4, 1.0, bands) + 0.55 * streak);
  // núcleo más blanco abajo y al medio
  float core = exp(-xs * xs * 8.0) * (1.0 - smoothstep(0.0, 0.7, yy)) * bot;
  // charco de luz en el piso
  float pool = exp(-pow(y / 0.07, 2.0)) * exp(-x * x * 0.7) * (0.8 + 0.2 * sin(t * 5.0));
  vec3 c = mix(uEdge, uMid, clamp(col * 1.2, 0.0, 1.0));
  c = mix(c, uCore, clamp(core * 0.9 + streak * 0.5, 0.0, 1.0));
  float alpha = clamp(a + core * 0.6 + pool * 0.65, 0.0, 1.0) * pw;
  vec3 rgb = c * alpha + uCore * (pool + core) * 0.25 * pw;
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  _ = class extends p {
    constructor(e, t = Math.random() * 50) {
      let {
        lados: n,
        abajo: r,
        arriba: i
      } = h, a = new o({
        positions: new Float32Array(8),
        uvs: new Float32Array([-n, 1 + i, n, 1 + i, n, -r, -n, -r]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      super(a, {
        fragment: g,
        name: `heal-column`,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: t,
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
          uSwirl: {
            value: e.swirl,
            type: `f32`
          },
          uCore: {
            value: new Float32Array(e.core),
            type: `vec3<f32>`
          },
          uMid: {
            value: new Float32Array(e.mid),
            type: `vec3<f32>`
          },
          uEdge: {
            value: new Float32Array(e.edge),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.power > .002 && e.alto > 1 && e.ancho > .5;
      if (this.mesh.visible = t, !t) return;
      let {
        lados: n,
        abajo: r,
        arriba: i
      } = h, a = e.fx - e.ancho * n, o = e.fx + e.ancho * n, s = e.fy - e.alto * (1 + i), c = e.fy + e.alto * r;
      this.geometry.positions = new Float32Array([a, s, o, s, o, c, a, c]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uAlpha = e.alpha
    }
  },
  v = null;

function y() {
  if (!v) {
    let t = document.createElement(`canvas`);
    t.width = 34, t.height = 14;
    let n = t.getContext(`2d`);
    if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoPluma`));
    n.filter = `blur(0.7px)`;
    let r = n.createLinearGradient(0, 0, 34, 0);
    r.addColorStop(0, `rgba(230,230,230,0)`), r.addColorStop(.2, `rgba(235,235,235,0.9)`), r.addColorStop(1, `rgba(255,255,255,1)`), n.beginPath(), n.moveTo(2, 7), n.quadraticCurveTo(15.3, -2.1, 32, 14 * .4), n.quadraticCurveTo(17, 14 * 1.15, 2, 7), n.closePath(), n.fillStyle = r, n.fill(), n.filter = `blur(0.4px)`, n.strokeStyle = `rgba(255,255,255,0.9)`, n.lineWidth = 1, n.beginPath(), n.moveTo(3, 7), n.quadraticCurveTo(17, 5.88, 31, 5.88), n.stroke(), v = e.from(t), v.source.scaleMode = `linear`
  }
  return v
}
var b = 9305962,
  x = {
    recover: {
      tint: 16769162,
      motes: [16774084, 16765803, 16757575],
      feathers: !1
    },
    roost: {
      tint: 14286824,
      motes: [16777215, 13828068, 12577279],
      feathers: !0
    }
  },
  S = {
    motes: 26,
    feathers: 7,
    wind: 18
  },
  C = {
    ancho: .5,
    alto: 1.9,
    minAlto: 40
  },
  w = class {
    ctx;
    regla;
    caster;
    look;
    column;
    acc = {
      motes: 0,
      feathers: 0,
      wind: 0
    };
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let n = t.move.id === `roost` ? `roost` : `recover`;
      this.look = x[n], this.column = new _(m[n]), e.fx.world.addChild(this.column.mesh), this.soltarOyente = i(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (!this.caster.isAlive) return this.column.hide(), !0;
      let t = this.regla.t,
        i = r(n(t, 0, a.cura)),
        o = this.regla.curada ? Math.exp(-(t - a.cura) * 6) * .35 : 0,
        s = 1 - n(t, a.quieto - .25, a.quieto + d);
      return this.drawColumn(Math.min(1, i + o), s), t < a.quieto && (this.emitMotes(e), this.look.feathers && (this.emitFeathers(e), this.emitWind(e))), this.regla.terminada ? (this.column.hide(), !0) : !1
    }
    destroy() {
      this.soltarOyente(), this.column.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase` || e.proceso !== this.regla.id || e.nombre !== `cura`) return;
      let n = e.dano ?? 0;
      this.caster.flashTint(this.look.tint, .3), this.caster.reproject(), n > 0 && this.ctx.fx.floatingText(t(this.caster), `+${n}`, b, this.caster.depthScale * 1.15), this.emitPulse()
    }
    size() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y),
        r = Math.max(C.minAlto * t, n);
      return {
        fx: e.x,
        fy: e.y,
        ancho: r * C.ancho,
        alto: r * C.alto,
        s: t
      }
    }
    drawColumn(e, t) {
      let n = this.size();
      this.column.draw({
        fx: n.fx,
        fy: n.fy,
        ancho: n.ancho,
        alto: n.alto,
        time: this.regla.t,
        power: e,
        alpha: t
      })
    }
    emitMotes(e) {
      let t = s(),
        n = this.size();
      for (this.acc.motes += e * S.motes; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = n.fx + (Math.random() - .5) * n.ancho * 2.2;
        this.ctx.fx.particles.spawn({
          texture: t.glow,
          x: e,
          y: n.fy - Math.random() * n.alto * .3,
          vx: (Math.random() - .5) * 10 * n.s,
          vy: -(60 + Math.random() * 70) * n.s,
          drag: .6,
          life: .55 + Math.random() * .35,
          scaleFrom: (.12 + Math.random() * .08) * n.s,
          scaleTo: .03 * n.s,
          alphaFrom: .95,
          alphaTo: 0,
          tint: f(this.look.motes),
          depthScale: n.s
        })
      }
    }
    emitFeathers(e) {
      let t = this.size();
      for (this.acc.feathers += e * S.feathers; this.acc.feathers >= 1;) {
        --this.acc.feathers;
        let e = (.5 + Math.random() * .2) * t.s,
          n = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.particles.spawn({
          texture: y(),
          x: t.fx + n * t.ancho * (.3 + Math.random() * 1.1),
          y: t.fy - t.alto * (.75 + Math.random() * .3),
          vx: -n * (14 + Math.random() * 18) * t.s,
          vy: (22 + Math.random() * 18) * t.s,
          gravity: 18 * t.s,
          drag: .4,
          life: .9 + Math.random() * .4,
          scaleFrom: e,
          scaleTo: e,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .7 ? 16777215 : 15985368,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 5,
          depthScale: t.s
        })
      }
    }
    emitWind(e) {
      let t = s(),
        n = this.size();
      for (this.acc.wind += e * S.wind; this.acc.wind >= 1;) {
        --this.acc.wind;
        let e = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: n.fx + e * n.ancho * 1.1,
          y: n.fy - n.alto * (.1 + Math.random() * .6),
          vx: -e * (120 + Math.random() * 60) * n.s,
          vy: -(30 + Math.random() * 30) * n.s,
          drag: 2.5,
          life: .22 + Math.random() * .1,
          scaleFrom: .3 * n.s,
          scaleTo: .08 * n.s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .5 ? 16777215 : 13828068,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n.s
        })
      }
    }
    emitPulse() {
      let e = s(),
        t = this.size(),
        n = this.caster.bodyScreenPoint;
      this.ctx.fx.particles.spawn({
        texture: e.glow,
        x: n.x,
        y: n.y,
        life: .3,
        scaleFrom: .8 * t.s,
        scaleTo: 2 * t.s,
        alphaFrom: .6,
        alphaTo: 0,
        tint: this.look.motes[1],
        depthScale: t.s
      }), this.ctx.fx.particles.burst(18, n => {
        let r = n / 18 * Math.PI * 2,
          i = (90 + Math.random() * 40) * t.s;
        return {
          texture: e.glow,
          x: t.fx,
          y: t.fy,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .35 - 30 * t.s,
          drag: 2.5,
          life: .5 + Math.random() * .2,
          scaleFrom: .16 * t.s,
          scaleTo: .04 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: this.look.motes[n % this.look.motes.length],
          depthScale: t.s
        }
      })
    }
  },
  T = {
    cast: (e, t, n, r) => u(e, t, n, r, t => e.fx.add(new w(e, t))),
    indicator: l(1.5, e => e.caster.hp < e.caster.maxHp)
  };
export {
  T as t
};
