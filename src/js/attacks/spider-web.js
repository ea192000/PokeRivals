/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
import {
  Z as e
} from "/js/rules/regions.js";
import {
  n as t,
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
uniform float uTenso;
${r}
void main() {
  float u = vUV.x * 0.5 + 0.5;
  // el hilo ondula (menos cuanto más tenso) y se afina hacia el lanzador
  float onda = sin(u * 14.0 - uTime * 18.0 + uSeed) * 0.35 * (1.0 - uTenso) * sin(u * 3.14159);
  float d = abs(vUV.y - onda);
  float w = mix(0.18, 0.34, u);
  float hilo = exp(-pow(d / w, 2.0));
  float brillo = smoothstep(0.55, 1.0, noise(vec2(u * 30.0 - uTime * 20.0, uSeed)));
  vec3 col = mix(vec3(0.86, 0.9, 0.84), vec3(1.0), brillo * 0.7);
  col = mix(col, vec3(0.72, 0.92, 0.42), 0.18 * (1.0 - brillo));
  float a = hilo * smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.96, 1.0, u)) * uPower;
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
uniform float uR;
uniform float uRasga;
${r}
${t}
const float N = 9.0;
const float TAU = 6.28318;
// la intensidad de los hilos en el punto w (mundo): radios + espiral + centro
float hilos(vec2 w, float grosor) {
  float r = length(w);
  float a = atan(w.y, w.x);
  float sec = a / TAU * N;
  float id = floor(sec + 0.5);
  float ai = (id + (hash(vec2(id, uSeed)) - 0.5) * 0.4) * TAU / N;
  float largo = uR * (0.82 + 0.2 * hash(vec2(id + 3.0, uSeed)));
  float dRadio = abs(sin(a - ai)) * r;
  float radio = (1.0 - smoothstep(0.35 * grosor, 1.2 * grosor, dRadio)) * (1.0 - smoothstep(largo - 3.0, largo, r)) * step(0.0, cos(a - ai));
  // la espiral de captura se comba hacia el centro entre radio y radio
  float s = fract(sec + 0.5) - 0.5;
  float rr = r * (1.0 + 0.09 * (1.0 - 4.0 * s * s)) + a / TAU * 5.2;
  float dEsp = abs(fract(rr / 5.2) - 0.5) * 5.2;
  float corte = smoothstep(0.28, 0.42, noise(vec2(a * 4.0 + uSeed, r * 0.35)));
  float esp = (1.0 - smoothstep(0.3 * grosor, 1.0 * grosor, dEsp)) * smoothstep(uR * 0.14, uR * 0.22, r) * (1.0 - smoothstep(uR * 0.78, uR * 0.9, r)) * corte;
  float centro = (1.0 - smoothstep(uR * 0.08, uR * 0.16, r)) * (0.6 + 0.4 * noise(w * 0.6 + uSeed));
  return max(max(radio, esp), centro);
}
void main() {
  vec2 w = vUV * uHalf;
  float h = hilos(w, 1.0);
  // la sombra de los hilos, corrida hacia la cámara (se lee sobre la arena clara)
  float sh = hilos(w - vec2(0.0, 1.8), 2.2) * 0.45;
  // al rasgarse se come en jirones de afuera hacia adentro
  float jiron = fbm(w * 0.18 + uSeed);
  float queda = smoothstep(uRasga - 0.1, uRasga + 0.1, jiron + 0.35 * (1.0 - length(w) / uR));
  float rocio = h * smoothstep(0.86, 0.95, noise(w * 0.9 + uSeed + floor(uTime * 3.0) * 0.37));
  vec3 seda = mix(vec3(0.88, 0.9, 0.85), vec3(0.76, 0.9, 0.5), 0.22 * fbm(w * 0.1 - uSeed));
  vec3 col = mix(seda, vec3(1.0), rocio);
  float a = clamp(h * 0.9 + rocio * 0.3, 0.0, 1.0);
  float as = sh * (1.0 - a);
  vec3 sombra = vec3(0.16, 0.17, 0.12);
  float alfa = (a + as) * queda * uPower;
  vec3 c = (col * a + sombra * as) / max(1e-4, a + as);
  vec2 e = abs(vUV);
  alfa *= 1.0 - smoothstep(0.9, 1.0, max(e.x, e.y));
  finalColor = vec4(c * alfa, alfa);
}
`,
  m = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
${r}
void main() {
  // y: -1 arriba, +1 en el piso; cinco hebras que suben de la tela a las patas
  float a = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float alto = 0.35 + 0.6 * hash(vec2(fi, uSeed));
    float sube = (1.0 - vUV.y) * 0.5;
    float x0 = (fi - 2.0) * 0.38 + (hash(vec2(fi + 7.0, uSeed)) - 0.5) * 0.2;
    float x = x0 + sin(vUV.y * 5.0 + uTime * 2.0 + fi * 1.7) * 0.06 * sube;
    float d = abs(vUV.x - x);
    float hebra = exp(-pow(d / 0.05, 2.0)) * (1.0 - smoothstep(alto - 0.12, alto, sube));
    a = max(a, hebra);
  }
  vec3 col = vec3(0.92, 0.94, 0.88);
  float al = a * 0.8 * uPower;
  finalColor = vec4(col * al, al);
}
`,
  h = {
    radio: 36,
    abre: .2,
    rasga: .45
  },
  g = .16,
  _ = class extends s {
    hilo = new l(f, `telarana-hilo`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0),
      uTenso: o(0)
    });
    tela = new u(p, `telarana-tela`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0),
      uR: o(h.radio),
      uRasga: o(-1)
    }, 32);
    hebras = new l(m, `telarana-hebras`, {
      uTime: o(0),
      uSeed: o(Math.random() * 30),
      uPower: o(0)
    });
    punta = null;
    acc = 0;
    rasgando = 0;
    constructor(e, t) {
      super(e, t), this.host.addChild(this.hilo.mesh), this.host.addChild(this.hebras.mesh), e.fx.floor.addChild(this.tela.mesh)
    }
    destroy() {
      super.destroy();
      for (let e of [this.hilo, this.tela, this.hebras]) e.destroy()
    }
    cruiseHeight() {
      return 14
    }
    onWindup(e, t) {
      let n = this.mouthScreen();
      this.motas(e, 22, n, 14 * (1 - t) + 3)
    }
    onFlight(e, t) {
      this.punta = t, this.dibujarHilo(t, 1, 0), this.motas(e, 16, t, 3), this.ctx.fx.particles.spawn({
        texture: n().glow,
        x: t.x,
        y: t.y,
        life: .06,
        scaleFrom: .22 * t.scale,
        scaleTo: .16 * t.scale,
        alphaFrom: .85,
        alphaTo: .5,
        tint: 16054510,
        blend: `normal`,
        depthScale: t.scale
      })
    }
    onImpact(e, t) {
      let n = this.target;
      return this.punta && this.dibujarHilo(this.punta, 1 - Math.min(1, t / g), 1), !n || !this.affected ? t >= g && this.apagar() : this.envolver(n, t, e) && t >= g ? this.apagar() : !1
    }
    onFizzle(e, t) {
      return this.punta && this.dibujarHilo(this.punta, 1 - Math.min(1, t / g), .5), t >= g && this.apagar()
    }
    envolver(e, t, n) {
      let r = e.isAlive && !e.isRetired,
        i = r ? e.menores.trabaRestante : 0;
      i <= 0 && (this.rasgando += n);
      let o = this.rasgando / h.rasga;
      if (o >= 1) return !0;
      let s = Math.min(1, t / h.abre),
        c = this.tela.uniforms;
      if (c.uR = h.radio * (s < 1 ? s * (1.12 - .12 * s) : 1), c.uTime = this.time, c.uPower = 1, c.uRasga = i > 0 ? -1 : -.6 + 1.8 * o, this.tela.apoyar(e.pos, h.radio * 1.3, this.ctx.fx.camX), !r) return this.hebras.hide(), !1;
      let l = a(e),
        u = e.feetScreenPoint,
        d = l.hh * .75;
      this.hebras.ubicar(l.x, u.y - d, l.hw * .95, d, 0, -e.z + .004);
      let f = this.hebras.uniforms;
      return f.uTime = this.time, f.uPower = Math.min(1, t / .25) * (i > 0 ? 1 : 1 - o), !1
    }
    dibujarHilo(e, t, n) {
      if (t <= .001) {
        this.hilo.hide();
        return
      }
      let r = this.mouthScreen(),
        i = e.x - r.x,
        a = e.y - r.y,
        o = Math.hypot(i, a);
      if (o < 2) return;
      this.hilo.ubicar((r.x + e.x) / 2, (r.y + e.y) / 2, o / 2, 4 * e.scale, Math.atan2(a, i), Math.max(-this.caster.z, this.zOf(this.pos)) + .003);
      let s = this.hilo.uniforms;
      s.uTime = this.time, s.uPower = t, s.uTenso = n
    }
    motas(e, t, r, a) {
      this.acc += e * t;
      let o = n();
      for (; this.acc >= 1;) {
        --this.acc;
        let e = i(0, Math.PI * 2);
        this.ctx.fx.particles.spawn({
          texture: o.spark,
          x: r.x + Math.cos(e) * a * r.scale,
          y: r.y + Math.sin(e) * a * r.scale,
          vx: -Math.cos(e) * 30 * r.scale,
          vy: -Math.sin(e) * 30 * r.scale,
          drag: 3,
          life: i(.25, .4),
          scaleFrom: .1 * r.scale,
          scaleTo: .02 * r.scale,
          alphaFrom: .9,
          alphaTo: 0,
          tint: i(0, 1) < .7 ? 15922924 : 13167754,
          blend: `normal`,
          depthScale: r.scale
        })
      }
    }
    apagar() {
      for (let e of [this.hilo, this.tela, this.hebras]) e.hide();
      return !0
    }
  },
  v = {
    ...e,
    ...d(`spider-web`),
    ...c(_, `spider-web`)
  };
export {
  v as
  default
};
