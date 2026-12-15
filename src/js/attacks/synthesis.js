import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  b as t
} from "/js/rules/regions.js";
import {
  D as n,
  l as r,
  n as i,
  o as a,
  vt as o,
  wn as s
} from "/js/game/curves.js";
import {
  s as c
} from "/js/engine/filter.js";
import {
  _ as l,
  t as u,
  u as d
} from "/js/game/textures.js";
import {
  gt as f,
  s as p
} from "/js/rules/rules.js";
import {
  n as m
} from "/js/game/visual-random.js";
import {
  n as h,
  r as g
} from "/js/game/shader-mesh.js";
import {
  t as _
} from "/js/effects/self-heal.js";
var v = 9305962,
  y = {
    hojas: 14,
    viaje: .5,
    radio: 2.3,
    minRadio: 62,
    vueltas: .85,
    remolino: 1.05,
    abre: .18
  },
  b = {
    hondo: [.1, .36, .14],
    hoja: [.36, .74, .26],
    lima: [.86, 1, .48]
  },
  x = [5221946, 7129162, 4036146, 9426522],
  S = [14221194, 11989098, 15925176],
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uOpen;
uniform float uPower;
uniform float uAlpha;
uniform vec3 uDeep;
uniform vec3 uLeaf;
uniform vec3 uLime;
uniform vec4 uColor;

${d}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.07 + vec2(3.1, 8.3)) + 0.15 * noise(p * 4.1 + vec2(5.9, 2.2));
}

void main() {
  // la elipse del piso en radios (-1..1): brazos de clorofila en espiral que corren hacia el centro
  vec2 p = vUV;
  float r = length(p);
  float a = atan(p.y, p.x);
  float t = uTime;
  float espiral = a * 2.0 + log(max(r, 0.02)) * 3.2 + t * 4.5;
  float ruido = fbm(vec2(espiral * 0.6 + uSeed, r * 3.0 + t * 1.6));
  float brazos = smoothstep(0.35, 0.95, 0.5 + 0.5 * sin(espiral + (ruido - 0.5) * 3.0));
  float borde = 1.0 - smoothstep(0.55 * uOpen + 0.2, 0.95 * uOpen + 0.05, r + (ruido - 0.5) * 0.18);
  float centro = exp(-r * r * 14.0);
  float cuerpo = borde * (0.18 + 0.42 * brazos * smoothstep(0.05, 0.3, r)) + centro * 0.5;
  vec3 c = mix(uDeep, uLeaf, clamp(brazos * 0.9 + (1.0 - r) * 0.3, 0.0, 1.0));
  c = mix(c, uLime, clamp(centro + brazos * smoothstep(0.6, 0.2, r) * 0.45, 0.0, 1.0));
  float alpha = clamp(cuerpo, 0.0, 1.0) * uPower * uAlpha;
  finalColor = vec4(c * alpha, alpha) * uColor;
}
`,
  w = class extends h {
    constructor() {
      super(new l({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: C,
        name: `synthesis-vortex`,
        uniforms: {
          uTime: g(0),
          uSeed: g(Math.random() * 40),
          uOpen: g(0),
          uPower: g(0),
          uAlpha: g(1),
          uDeep: {
            value: new Float32Array(b.hondo),
            type: `vec3<f32>`
          },
          uLeaf: {
            value: new Float32Array(b.hoja),
            type: `vec3<f32>`
          },
          uLime: {
            value: new Float32Array(b.lima),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e, t, n, r, i, a, o, s) {
      let c = s > .002 && o > .002;
      this.mesh.visible = c, c && (this.geometry.positions = new Float32Array([e - n, t - r, e + n, t - r, e + n, t + r, e - n, t + r]), Object.assign(this.u, {
        uTime: i,
        uOpen: a,
        uPower: o,
        uAlpha: s
      }))
    }
  },
  T = null;

function E() {
  if (!T) {
    let t = document.createElement(`canvas`);
    t.width = 30, t.height = 14;
    let n = t.getContext(`2d`);
    if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoHoja`));
    n.filter = `blur(0.6px)`;
    let r = n.createLinearGradient(0, 0, 0, 14);
    r.addColorStop(0, `rgba(205,235,195,1)`), r.addColorStop(.5, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(170,205,160,1)`), n.beginPath(), n.moveTo(2, 7), n.bezierCurveTo(9, -14 * .1, 22.5, 14 * .05, 29, 7), n.bezierCurveTo(22.5, 14 * .95, 9, 14 * 1.1, 2, 7), n.closePath(), n.fillStyle = r, n.fill(), n.filter = `blur(0.5px)`, n.fillStyle = `rgba(255,255,240,0.9)`, n.fillRect(4, 6.4, 21, 1.2), T = e.from(t), T.source.scaleMode = `linear`
  }
  return T
}
var D = class {
    ctx;
    regla;
    caster;
    vortex = new w;
    hojas = [];
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.floor.addChild(this.vortex.mesh);
      let n = E();
      for (let e = 0; e < y.hojas; e++) {
        let t = new c(n);
        t.anchor.set(.5), t.tint = m(x), t.visible = !1;
        let r = e % 2;
        this.hojas.push({
          sprite: t,
          nace: r * .14 + Math.random() * .18,
          angulo: e / y.hojas * Math.PI * 2 + Math.random() * .9,
          alto: .2 + Math.random() * .7,
          lejos: .7 + Math.random() * .5,
          absorbida: !1
        })
      }
      this.soltarOyente = o(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (!this.caster.isAlive || this.caster.isRetired) return !0;
      let t = this.regla.t,
        n = this.size(),
        i = a(r(t, 0, y.abre)),
        o = this.regla.curada ? Math.exp(-(t - s.cura) * 5) * .4 : 0,
        c = 1 - r(t, s.quieto - .3, s.quieto + f),
        l = n.radio * y.remolino;
      this.vortex.draw(n.fx, n.fy, l, l * .55, t, i, Math.min(1, .8 + o), c);
      for (let e of this.hojas) this.moverHoja(e, t, n);
      return this.regla.terminada
    }
    destroy() {
      this.soltarOyente(), this.vortex.destroy();
      for (let e of this.hojas) e.sprite.destroyed || e.sprite.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase` || e.proceso !== this.regla.id || e.nombre !== `cura`) return;
      let t = e.dano ?? 0;
      this.caster.flashTint(11989098, .18), this.caster.reproject(), t > 0 && this.ctx.fx.floatingText(n(this.caster), `+${t}`, v, this.caster.depthScale * 1.15), this.savia()
    }
    size() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale,
        n = Math.max(26 * t, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y));
      return {
        fx: e.x,
        fy: e.y,
        h: n,
        radio: Math.max(y.minRadio * t, n * y.radio),
        s: t
      }
    }
    moverHoja(e, t, n) {
      let r = (t - e.nace) / y.viaje;
      if (r < 0 || r >= 1 || t > s.quieto) {
        e.sprite.visible = !1, r >= 1 && !e.absorbida && this.absorber(e, n);
        return
      }
      let a = i(r),
        o = n.radio * e.lejos * (1 - a),
        c = e.angulo + r * y.vueltas * Math.PI * 2,
        l = n.fx + Math.cos(c) * o,
        u = n.fy + Math.sin(c) * o * .55 - n.h * (e.alto * (1 - a) + .45 * a),
        d = Math.sin(c) > 0 ? this.ctx.fx.world : this.ctx.fx.behind;
      e.sprite.parent !== d && d.addChild(e.sprite), e.sprite.visible = !0, e.sprite.position.set(l, u), e.sprite.rotation = c + Math.PI / 2 + Math.sin(t * 9 + e.angulo) * .4, e.sprite.scale.set(n.s * .62 * (1 - .65 * a), n.s * .62 * (1 - .65 * a) * (.7 + .3 * Math.abs(Math.cos(t * 7 + e.angulo)))), e.sprite.alpha = Math.min(1, r * 6) * (1 - i(Math.max(0, (r - .75) / .25)))
    }
    absorber(e, t) {
      e.absorbida = !0;
      let n = this.caster.bodyScreenPoint;
      this.ctx.fx.particles.spawn({
        texture: u().glow,
        x: n.x + (Math.random() - .5) * t.h * .3,
        y: n.y + (Math.random() - .5) * t.h * .3,
        life: .3,
        scaleFrom: .2 * t.s,
        scaleTo: .05 * t.s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: m(S),
        depthScale: t.s
      })
    }
    savia() {
      let e = u(),
        t = this.size();
      this.ctx.fx.particles.burst(14, () => ({
        texture: e.glow,
        x: t.fx + (Math.random() - .5) * t.h * .7,
        y: t.fy - Math.random() * t.h * .3,
        vx: (Math.random() - .5) * 12 * t.s,
        vy: -(70 + Math.random() * 60) * t.s,
        drag: 1.2,
        life: .5 + Math.random() * .25,
        scaleFrom: .1 * t.s,
        scaleTo: .03 * t.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: m(S),
        depthScale: t.s
      }))
    }
  },
  O = {
    ...t,
    ...p,
    ..._(D)
  };
export {
  O as
  default
};
