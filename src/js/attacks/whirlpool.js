import {
  M as e,
  ja as t
} from "/js/rules/regions.js";
import {
  a as n
} from "/js/game/curves.js";
import {
  _ as r,
  t as i,
  u as a
} from "/js/game/textures.js";
import {
  n as o,
  t as s
} from "/js/game/visual-random.js";
import {
  n as c,
  r as l
} from "/js/game/shader-mesh.js";
import {
  i as u
} from "/js/effects/beam-shared.js";
import {
  t as d
} from "/js/effects/body-shot.js";
import {
  n as f,
  s as p
} from "/js/effects/basics.js";
import {
  n as m
} from "/js/effects/water-jet-shared.js";
var h = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSpin;   // radianes por segundo (signo = sentido)
uniform float uOpen;   // 0..1: cuánto se abrió (crece desde el centro)
uniform vec4 uColor;

const vec3 EYE   = vec3(0.02, 0.08, 0.20);
const vec3 DEEP  = vec3(0.04, 0.22, 0.48);
const vec3 WATER = vec3(0.16, 0.52, 0.90);
const vec3 SHEET = vec3(0.52, 0.82, 1.00);
const vec3 FOAM  = vec3(0.92, 0.97, 1.00);

${a}

void main() {
  vec2 p = vUV;
  float r = length(p);
  float th = atan(p.y, p.x);
  float t = uTime;
  float open = clamp(uOpen, 0.0, 1.0);
  float edgeN = noise(vec2(th * 2.5 + t * 2.0, r * 3.0 + uSeed)) - 0.5;
  float R = open * (0.92 + 0.12 * edgeN);
  float disc = 1.0 - smoothstep(R * 0.8, R, r);
  if (disc <= 0.0) { finalColor = vec4(0.0); return; }
  // la espiral: la fase gira con el tiempo y se enrosca hacia adentro
  float sp = th + 2.6 * log(max(r, 0.02)) - t * uSpin;
  float arms = 0.5 + 0.5 * sin(sp * 3.0 + noise(vec2(r * 4.0 - t, th)) * 1.5);
  float cortes = smoothstep(0.3, 0.7, noise(vec2(sp * 1.2, r * 5.0 - t * 3.0 + uSeed)));
  float cresta = smoothstep(0.72, 0.95, arms) * cortes;
  // profundidad: el ojo se hunde, el medio agua iluminada (luz arriba a la izquierda del disco)
  float hondo = 1.0 - smoothstep(0.0, 0.45, r);
  float luz = 0.5 + 0.5 * dot(normalize(p + vec2(0.0001)), normalize(vec2(-0.5, -0.8))) * smoothstep(0.1, 0.6, r);
  vec3 col = mix(DEEP, WATER, (0.25 + 0.55 * luz) * smoothstep(0.1, 0.7, r));
  col = mix(col, SHEET, smoothstep(0.55, 0.85, arms) * 0.35 * smoothstep(0.3, 0.8, r));
  col = mix(col, EYE, hondo * 0.85);
  col = mix(col, FOAM, cresta * smoothstep(0.15, 0.5, r) * 0.9);
  // espuma batida en el borde, que se deshace en rocío
  float borde = smoothstep(R * 0.55, R * 0.9, r) * smoothstep(0.4, 0.75, noise(vec2(th * 6.0 - t * uSpin * 0.6, uSeed)));
  col = mix(col, FOAM, borde * 0.7);
  float a = disc * (0.9 + 0.1 * cresta) * uAlpha;
  finalColor = vec4(min(col, vec3(1.0)) * a, a) * uColor;
}
`,
  g = class extends c {
    constructor(e = Math.random() * 50) {
      super(new r({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: h,
        name: `whirlpool`,
        grupo: `whirlpoolUniforms`,
        uniforms: {
          uTime: l(0),
          uSeed: l(e),
          uAlpha: l(1),
          uSpin: l(9),
          uOpen: l(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.rx > .5 && e.open > 0;
      if (this.mesh.visible = t, !t) return;
      this.geometry.positions = new Float32Array([e.x - e.rx, e.y - e.ry, e.x + e.rx, e.y - e.ry, e.x + e.rx, e.y + e.ry, e.x - e.rx, e.y + e.ry]);
      let n = this.u;
      n.uTime = e.time, n.uAlpha = e.alpha, n.uSpin = e.spin, n.uOpen = e.open
    }
  },
  _ = {
    honda: 2060226,
    agua: 4169704,
    lamina: 8374527,
    espuma: 15399167,
    bruma: 14085375
  },
  v = {
    radioVuelo: 16,
    achate: .5,
    radioPiso: 26,
    abre: .16,
    cierra: .35,
    giro: 10,
    cintas: 3,
    vueltas: 1.7,
    giroCintas: 8,
    pasos: 24,
    gotas: 40,
    restoTrasSoltar: .45
  },
  y = .034;

function b(e, t, n, r, a, o, c, l) {
  let u = i(),
    d = v,
    f = Math.PI * 2 * d.vueltas;
  for (let i = 0; i < d.cintas; i++) {
    let s = -o * d.giroCintas + i * Math.PI * 2 / d.cintas;
    for (let l = 0; l < d.pasos; l++) {
      let p = l / (d.pasos - 1),
        m = s + p * f,
        h = r * (.75 + .45 * p) * (1 + .06 * Math.sin(o * 19 + p * 8 + i)),
        g = Math.sin(m) > 0,
        v = -Math.sin(m) * h * f,
        b = -n + Math.cos(m) * h * .32 * f,
        x = (1 - .5 * p) * a * c,
        S = Math.atan2(b, v),
        C = t.x + Math.cos(m) * h,
        w = t.y - p * n + Math.sin(m) * h * .32;
      e.particles.spawn({
        texture: u.glow,
        x: C,
        y: w,
        life: y,
        scaleFrom: .065 * x,
        scaleTo: .055 * x,
        alphaFrom: (g ? .85 : .22) * c,
        alphaTo: 0,
        tint: p < .4 ? _.honda : p < .75 ? _.agua : _.lamina,
        blend: `normal`,
        rotation: S,
        stretch: 2.6,
        depthScale: a
      }), g && l % 2 == 0 && e.particles.spawn({
        texture: u.glow,
        x: C,
        y: w - 1.2 * a,
        life: y,
        scaleFrom: .03 * x,
        scaleTo: .025 * x,
        alphaFrom: .85 * c,
        alphaTo: 0,
        tint: _.espuma,
        blend: `normal`,
        rotation: S,
        stretch: 3,
        depthScale: a
      })
    }
  }
  for (let i = 0; i < l; i++) {
    if (Math.random() > .5 * c) continue;
    let i = s(0, Math.PI * 2),
      o = r * s(.8, 1.2),
      l = s(70, 150) * a;
    e.particles.spawn(m(t.x + Math.cos(i) * o, t.y - s(.4, 1) * n + Math.sin(i) * o * .32, -Math.sin(i) * l, Math.cos(i) * l * .32 - s(20, 60) * a, a, .8, _.espuma))
  }
}
var x = class extends d {
    cola = 4;
    vuela = this.pieza(new g);
    piso = this.pieza(new g);
    atrapado = null;
    atrapadoEn = -1;
    sueltoEn = -1;
    apretones = 0;
    acc = 0;
    terminado = !1;
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.piso.mesh), e.fx.world.addChild(this.vuela.mesh)
    }
    dibujar(e) {
      return super.dibujar(e) || this.terminado
    }
    enCarga(e, t) {
      this.remolinoEnElAire(e, n(t, 1.6) * .7, 0)
    }
    enVuelo(e, t) {
      this.remolinoEnElAire(e, 1, t)
    }
    alGolpear(e) {
      this.salpicar(e.x, e.y, e.s, 1), e.blanco && e.dano && e.blanco.flashTint(12575999, .16)
    }
    alDisipar(e) {
      this.salpicar(e.x, e.y, e.s, .6)
    }
    esconder() {
      this.vuela.hide()
    }
    despues(e, t) {
      let n = this.regla.fase === `atrapa` ? this.regla.atrapado : null;
      n && !this.atrapado && (this.atrapado = n, this.atrapadoEn = this.time);
      let r = this.atrapado;
      if (!r) {
        t > .5 && (this.terminado = !0);
        return
      }!n && this.sueltoEn < 0 && this.soltar(r);
      let i = this.time - this.atrapadoEn,
        a = this.sueltoEn >= 0 ? (this.time - this.sueltoEn) / v.cierra : 0;
      if (a >= 1 || !r.isAlive) {
        this.piso.hide(), (this.time - this.sueltoEn >= v.restoTrasSoltar || !r.isAlive) && (this.terminado = !0);
        return
      }
      let o = Math.max(0, 1 - a);
      this.dibujarPiso(r, Math.min(1, i / v.abre) * (.6 + .4 * o), o);
      let s = r.depthScale || 1,
        c = r.feetScreenPoint,
        l = Math.max(u(r) * s, (c.y - r.barScreenAnchor.y) * .8);
      this.acc += e * v.gotas;
      let d = Math.floor(this.acc);
      this.acc -= d, b(this.ctx.fx, c, l * 1.1, Math.max(18 * s, l * .5), s, this.time, o, d);
      let f = Math.floor(i + 1e-6);
      if (f > this.apretones && this.sueltoEn < 0) {
        this.apretones = f;
        let e = r.bodyScreenPoint;
        this.salpicar(e.x, e.y, s, .7), this.ctx.fx.shake(1.2, .08)
      }
    }
    remolinoEnElAire(e, t, n) {
      let r = v.radioVuelo * e.s * t;
      if (this.vuela.draw({
          x: e.x,
          y: e.y,
          rx: r,
          ry: r * v.achate,
          time: this.time,
          spin: v.giro * 1.4,
          open: 1,
          alpha: .95
        }), n <= 0) return;
      this.acc += n * 30;
      let i = Math.floor(this.acc);
      this.acc -= i, b(this.ctx.fx, {
        x: e.x,
        y: e.y + r * .2
      }, r * 1.5, r * .55, e.s * .8, this.time, .8 * t, i)
    }
    dibujarPiso(e, n, r) {
      let i = this.ctx.fx.camX,
        a = v.radioPiso,
        o = t(e.x, e.z, i),
        s = t(e.x, e.z + a, i),
        c = t(e.x, e.z - a, i);
      this.piso.draw({
        x: o.sx,
        y: o.sy,
        rx: a * o.scale,
        ry: Math.max(2, (c.sy - s.sy) / 2),
        time: this.time,
        spin: v.giro,
        open: n,
        alpha: .9 * r
      })
    }
    soltar(e) {
      this.sueltoEn = this.time;
      let t = e.bodyScreenPoint,
        n = e.depthScale || 1;
      this.ctx.fx.particles.burst(18, () => m(t.x + s(-14, 14) * n, t.y - s(0, 20) * n, s(-90, 90) * n, -s(30, 120) * n, n, 1, _.espuma))
    }
    salpicar(e, t, n, r) {
      let a = this.ctx.fx;
      a.particles.burst(Math.round(18 * r), () => {
        let r = -Math.PI / 2 + s(-1.8, 1.8),
          i = s(100, 230) * n;
        return m(e, t, Math.cos(r) * i, Math.sin(r) * i, n, 1, _.espuma)
      });
      for (let c = 0; c < Math.round(4 * r); c++) a.smoke.spawn({
        texture: i().puff,
        x: e + s(-8, 8) * n,
        y: t + s(-6, 6) * n,
        vx: s(-40, 40) * n,
        vy: -s(10, 40) * n,
        drag: 1.6,
        life: s(.4, .7),
        scaleFrom: .3 * n,
        scaleTo: .8 * n,
        alphaFrom: .4,
        alphaTo: 0,
        tint: o([_.bruma, 16777215]),
        rotation: s(0, 6.28),
        depthScale: n
      })
    }
  },
  S = {
    ...e,
    ...p,
    ...f(x)
  };
export {
  S as
  default
};
