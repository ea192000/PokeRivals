import {
  Q as e
} from "/js/rules/regions.js";
import {
  o as t,
  t as n,
  u as r
} from "/js/game/textures.js";
import {
  t as i
} from "/js/game/visual-random.js";
import {
  n as a
} from "/js/game/paralysis.js";
import {
  r as o
} from "/js/game/shader-mesh.js";
import {
  n as s,
  t as c
} from "/js/effects/status.js";
import {
  n as l,
  t as u
} from "/js/effects/johto-meshes.js";
import {
  t as d
} from "/js/effects/lock.js";
var f = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
${r}
void main() {
  // u: -1 en el lanzador, +1 en la punta; v: a lo ancho
  float u = vUV.x * 0.5 + 0.5;
  float v = vUV.y;
  // dos rayos finos (uno por ojo): núcleo blanco, halo magenta y pulsos que viajan al rival
  float temblor = (noise(vec2(u * 14.0, uTime * 40.0 + uSeed)) - 0.5) * 0.35;
  float vv = v - temblor;
  float halo = exp(-pow(vv / 0.62, 2.0));
  float nucleo = exp(-pow(vv / 0.16, 2.0));
  float pulso = pow(0.5 + 0.5 * sin(u * 34.0 - uTime * 70.0), 8.0);
  float extremos = smoothstep(0.0, 0.05, u) * (1.0 - smoothstep(0.95, 1.0, u)) * (1.0 - smoothstep(0.85, 1.0, abs(v)));
  vec3 col = mix(vec3(0.62, 0.04, 0.32), vec3(1.0, 0.3, 0.62), halo);
  col = mix(col, vec3(1.0, 0.96, 0.99), clamp(nucleo + pulso * halo * 0.5, 0.0, 1.0));
  float a = clamp(halo * (0.45 + 0.4 * pulso) + nucleo, 0.0, 1.0) * extremos * uPower;
  finalColor = vec4(col * a, a);
}
`,
  p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uOpen;
uniform float uR;
${r}
${t}
void main() {
  vec2 w = vUV * uHalf;
  float r = length(w);
  float a = atan(w.y, w.x);
  float R = uR * (0.97 + 0.05 * fbm(vec2(a * 2.0 + uSeed, uTime * 0.4)));
  float Rp = R * (0.3 + 0.04 * sin(uTime * 2.6));
  float fibras = fbm(vec2(a * 7.0 + uSeed, r * 0.14 - uTime * 0.5));
  float vetas = fbm(vec2(a * 19.0 - uSeed, r * 0.05));
  float dentro = 1.0 - smoothstep(R * 0.92, R * 1.04, r);
  float sombra = (1.0 - smoothstep(R, R * 1.42, r)) * (1.0 - dentro);
  vec3 carmesi = vec3(0.5, 0.04, 0.05);
  vec3 oro = vec3(0.92, 0.66, 0.2);
  vec3 col = mix(carmesi, oro, smoothstep(Rp, R * 0.82, r) * (0.55 + 0.45 * fibras));
  col *= 0.75 + 0.35 * vetas;
  col = mix(col, vec3(0.14, 0.03, 0.02), smoothstep(R * 0.7, R * 1.0, r));
  float pupila = 1.0 - smoothstep(Rp * 0.82, Rp * 1.05, r);
  col = mix(col, vec3(0.02, 0.01, 0.015), pupila);
  // el brillo de la luz, corrido hacia arriba a la izquierda
  float brillo = exp(-dot(w - vec2(-Rp * 0.7, -Rp * 0.8), w - vec2(-Rp * 0.7, -Rp * 0.8)) / (Rp * Rp * 0.09));
  col = mix(col, vec3(1.0, 0.97, 0.9), brillo * 0.85);
  // párpado: una lente que se abre y se cierra a lo ancho del iris
  float L = R * 1.45;
  float lente = L * uOpen * sqrt(max(0.0, 1.0 - (w.x * w.x) / (L * L)));
  float parpado = 1.0 - smoothstep(lente - 3.0, lente + 1.0, abs(w.y));
  float alfa = (dentro * 0.92 + sombra * 0.4) * parpado * uPower;
  col = mix(vec3(0.08, 0.02, 0.02), col, dentro);
  vec2 e = abs(vUV);
  alfa *= 1.0 - smoothstep(0.9, 1.0, max(e.x, e.y));
  finalColor = vec4(col * alfa, alfa);
}
`,
  m = {
    radio: 30,
    abre: .18,
    cierra: .35
  },
  h = 7,
  g = .2,
  _ = class extends s {
    haz = new l(f, `mal-de-ojo-haz`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0)
    });
    haz2 = new l(f, `mal-de-ojo-haz`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0)
    });
    iris = new u(p, `mal-de-ojo-iris`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0),
      uOpen: o(0),
      uR: o(m.radio)
    });
    punta = null;
    flare = 0;
    cierre = 0;
    constructor(e, t) {
      super(e, t), this.host.addChild(this.haz.mesh, this.haz2.mesh), e.fx.floor.addChild(this.iris.mesh)
    }
    destroy() {
      super.destroy(), this.haz.destroy(), this.haz2.destroy(), this.iris.destroy()
    }
    cruiseHeight() {
      return 24
    }
    onWindup(e, t) {
      if (this.flare += e, this.flare < .05) return;
      this.flare = 0;
      let r = a(this.caster),
        i = this.caster.depthScale,
        o = n(),
        s = r.y - r.hh * .8;
      for (let e of [-1, 1]) {
        let n = r.x + e * r.hw * .28;
        this.ctx.fx.particles.spawn({
          texture: o.glow,
          x: n,
          y: s,
          life: .12,
          scaleFrom: (.08 + .1 * t) * i,
          scaleTo: .02 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16742072,
          blend: `add`,
          depthScale: i
        }), this.ctx.fx.particles.spawn({
          texture: o.streak,
          x: n,
          y: s,
          life: .12,
          scaleFrom: (.14 + .2 * t) * i,
          scaleTo: .04 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: 13639802,
          blend: `normal`,
          stretch: 4,
          depthScale: i
        })
      }
    }
    onFlight(e, t) {
      this.punta = t, this.dibujarHaz(t, 1)
    }
    onImpact(e, t) {
      let n = this.target;
      return this.punta && this.dibujarHaz(this.punta, 1 - Math.min(1, t / g)), t < .02 && n && this.golpe(n), !n || !this.affected ? t >= g && this.apagar() : this.mirar(n, t, e) && t >= g ? this.apagar() : !1
    }
    onFizzle(e, t) {
      return this.punta && this.dibujarHaz(this.punta, 1 - Math.min(1, t / g)), t >= g && this.apagar()
    }
    mirar(e, t, n) {
      let r = e.isAlive && !e.isRetired ? e.menores.trabaRestante : 0;
      r <= 0 && (this.cierre += n);
      let i = Math.min(1, t / m.abre),
        a = r > m.cierra ? 1 : r > 0 ? r / m.cierra : Math.max(0, 1 - this.cierre / m.cierra),
        o = Math.min(i, a);
      return o <= .001 && r <= 0 || (this.iris.apoyar(e.pos, m.radio * 1.5, this.ctx.fx.camX), this.iris.uniforms.uTime = this.time, this.iris.uniforms.uPower = 1, this.iris.uniforms.uOpen = o * o * (3 - 2 * o), !1)
    }
    dibujarHaz(e, t) {
      let d = [this.haz, this.haz2];
      if (t <= .001) {
        d.forEach(e => e.hide());
        return
      }
      let n = a(this.caster),
        i = n.y - n.hh * .8,
        l = Math.max(-this.caster.z, this.zOf(this.pos)) + .003;
      [-1, 1].forEach((u, f) => {
        let p = d[f],
          r = n.x + u * n.hw * .28,
          o = e.x - r,
          s = e.y - i,
          c = Math.hypot(o, s);
        c < 2 || (p.ubicar((r + e.x) / 2, (i + e.y) / 2, c / 2, h * e.scale, Math.atan2(s, o), l), p.uniforms.uTime = this.time, p.uniforms.uPower = t)
      })
    }
    golpe(e) {
      let t = a(e),
        r = e.depthScale,
        o = n();
      for (let e = 0; e < 8; e++) {
        let n = i(0, Math.PI * 2);
        this.ctx.fx.smoke.spawn({
          texture: o.puff,
          x: t.x + Math.cos(n) * t.hw * .6,
          y: t.y + Math.sin(n) * t.hh * .5,
          vx: Math.cos(n) * 30 * r,
          vy: Math.sin(n) * 16 * r - 10 * r,
          drag: 2,
          life: i(.4, .6),
          scaleFrom: .25 * r,
          scaleTo: .6 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: e % 2 ? 2755130 : 4853856,
          rotation: i(0, 6.28),
          depthScale: r
        })
      }
      for (let e = 0; e < 10; e++) this.ctx.fx.particles.spawn({
        texture: o.spark,
        x: t.x + i(-t.hw, t.hw) * .7,
        y: t.y - t.hh * .6,
        vx: i(-40, 40) * r,
        vy: i(-60, -10) * r,
        drag: 2,
        life: i(.3, .5),
        scaleFrom: .14 * r,
        scaleTo: .03 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: e % 2 ? 16742072 : 16777215,
        blend: `add`,
        depthScale: r
      })
    }
    apagar() {
      return this.haz.hide(), this.haz2.hide(), this.iris.hide(), !0
    }
  },
  v = {
    ...e,
    ...d(`mean-look`),
    ...c(_, `mean-look`)
  };
export {
  v as
  default
};
