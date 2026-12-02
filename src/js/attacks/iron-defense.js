import { a as e, w as t } from "/js/engine/canvas-pool.js";
import { prIronDefense as n } from "/js/rules/regions.js";
import { l as r, n as i, o as a } from "/js/game/curves.js";
import { d as o, g as s, _ as c, t as l, u } from "/js/game/textures.js";
import { w as d } from "/js/rules/rules.js";
import { n as f, t as p } from "/js/game/visual-random.js";
import { t as m } from "/js/effects/boost-text.js";
import { n as h } from "/js/effects/boost-aura.js";
var g = {
    aguanta: .4,
    escurre: .42,
    corta: .22,
    margen: 2
  },
  _ = [16777215, 14214902, 10466508],
  v = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform float uTime;
uniform float uCubre;
uniform float uBarre;
uniform float uAlpha;
uniform float uGolpe;
uniform vec4 uColor;
${u}

vec4 pixel(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return vec4(0.0);
  // al centro del píxel del sprite: el metal respeta los bordes de 1 px (R49)
  vec2 c = floor(px) + 0.5;
  return texture(uTexture, uFrame.xy + (c / uSize) * uFrame.zw);
}

void main() {
  vec2 px = vUV;
  vec4 s = pixel(px);
  float dentro = step(0.5, s.a);
  // altura desde los pies (0) a la cabeza (1); el frente del metal sube con ruido (se derrama, no es una línea recta)
  vec2 cel = floor(px);
  float h = 1.0 - cel.y / max(uSize.y, 1.0);
  float n = noise(vec2(cel.x * 0.35, uTime * 1.5));
  float frente = uCubre * 1.12 - 0.06 + (n - 0.5) * 0.12;
  float cubierto = dentro * step(h, frente);
  // el filo del frente: metal recién vertido, casi blanco y frío (solo un par de píxeles)
  float filo = dentro * (1.0 - step(h, frente)) * step(h, frente + 0.06) * step(0.02, uCubre) * step(uCubre, 0.995);
  // acero: el sombreado del sprite (su luminancia) llevado a la rampa del metal, así se lee el cuerpo debajo
  float l = dot(s.rgb, vec3(0.3, 0.55, 0.15));
  vec3 hondo = vec3(0.17, 0.2, 0.26);
  vec3 medio = vec3(0.45, 0.51, 0.6);
  vec3 claro = vec3(0.78, 0.84, 0.92);
  vec3 acero = mix(hondo, medio, smoothstep(0.08, 0.5, l));
  acero = mix(acero, claro, smoothstep(0.55, 0.95, l));
  // el brillo especular que barre en diagonal, de luz (estrecho y frío), y el destello del golpe que lo deja duro
  float diag = (cel.x + (uSize.y - cel.y) * 0.65) / max(uSize.x + uSize.y * 0.65, 1.0);
  float banda = exp(-pow((diag - uBarre) * 9.0, 2.0));
  acero = mix(acero, vec3(0.93, 0.97, 1.0), banda * 0.75);
  acero = mix(acero, vec3(1.0), uGolpe * 0.45);
  vec3 col = mix(acero, vec3(0.95, 0.98, 1.0), filo);
  float a = clamp(cubierto * 0.9 + filo, 0.0, 1.0) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  y = class {
    mesh;
    geometry;
    shader;
    u;
    source = null;
    constructor() {
      this.geometry = new c({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: o,
          fragment: v,
          name: `defensa-ferrea-piel`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          pielUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uCubre: {
              value: 0,
              type: `f32`
            },
            uBarre: {
              value: -1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uGolpe: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.pielUniforms.uniforms, this.mesh = new s({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.cubre > .001;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = r.width,
        o = r.height,
        s = g.margen,
        c = t => e.cx + (t - a / 2) * e.scaleX,
        l = t => e.cy + (t - o / 2) * e.scaleY;
      this.geometry.positions = new Float32Array([c(-s), l(-s), c(a + s), l(-s), c(a + s), l(o + s), c(-s), l(o + s)]), this.geometry.uvs = new Float32Array([-s, -s, a + s, -s, a + s, o + s, -s, o + s]);
      let u = this.u;
      u.uFrame.set([r.x / i.width, r.y / i.height, a / i.width, o / i.height]), u.uSize.set([a, o]), u.uTime = e.time, u.uCubre = Math.max(0, Math.min(1, e.cubre)), u.uBarre = e.barre, u.uGolpe = Math.max(0, Math.min(1, e.golpe)), u.uAlpha = Math.max(0, Math.min(1, e.alpha))
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  b = class extends m {
    piel = new y;
    cortoEn = -1;
    chispas = 0;
    constructor(e, t, n, r) {
      super(e, t, n, r), (t.container.parent ?? e.fx.world).addChild(this.piel.mesh)
    }
    draw(e) {
      this.aborted && this.cortoEn < 0 && (this.cortoEn = this.t);
      let t = this.caster;
      if (!t.isAlive) {
        this.piel.hide();
        return
      }
      let n = t.spriteScreenCenter,
        i = t.renderScale;
      if (this.piel.draw({
          cx: n.x,
          cy: n.y,
          scaleX: i.x,
          scaleY: i.y,
          texture: t.currentTexture,
          time: this.t,
          cubre: this.cubre,
          barre: this.barre,
          golpe: this.applied ? 1 - r(this.sinceApply, 0, .18) : 0,
          alpha: this.alfa
        }), this.piel.mesh.zIndex = t.container.zIndex + .001, !this.applied && !this.aborted) {
        let n = a(this.windup);
        t.setSquash(1 - .06 * n, 1 + .05 * n), this.destellos(e, 6 + 18 * this.windup)
      } else t.setSquash(1, 1), this.applied && this.sinceApply < g.aguanta && this.destellos(e, 10)
    }
    onApply() {
      let e = this.caster,
        t = e.spriteScreenCenter,
        n = e.feetScreenPoint,
        r = e.depthScale,
        i = l();
      this.ctx.fx.shake(1.6, .08), this.ctx.fx.particles.burst(12, e => {
        let n = e / 12 * Math.PI * 2 + p(-.2, .2);
        return {
          texture: i.spark,
          x: t.x + Math.cos(n) * 6 * r,
          y: t.y + Math.sin(n) * 8 * r,
          vx: Math.cos(n) * 90 * r,
          vy: Math.sin(n) * 60 * r - 20 * r,
          drag: 4,
          life: .28,
          scaleFrom: .2 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(_),
          blend: `add`,
          rotation: Math.PI / 4,
          depthScale: r
        }
      });
      for (let e = 0; e < 8; e++) {
        let t = e / 8 * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: n.x + Math.cos(t) * 8 * r,
          y: n.y + Math.sin(t) * 3 * r,
          vx: Math.cos(t) * 60 * r,
          vy: Math.sin(t) * 18 * r,
          drag: 3,
          life: .45,
          scaleFrom: .14 * r,
          scaleTo: .32 * r,
          alphaFrom: .45,
          alphaTo: 0,
          tint: 14271392,
          rotation: p(0, 6.28),
          depthScale: r
        })
      }
    }
    onAbort() {}
    isQuiet() {
      return this.aborted ? this.t - this.cortoEn >= g.corta : this.applied && this.sinceApply >= g.aguanta + g.escurre
    }
    dispose() {
      this.piel.destroy()
    }
    get cubre() {
      if (!this.applied) return a(this.windup) * .92;
      let e = this.sinceApply - g.aguanta;
      return 1 - i(r(e, 0, g.escurre))
    }
    get barre() {
      return this.applied ? -.2 + 1.5 * r(this.sinceApply, 0, .38) : -1
    }
    get alfa() {
      return this.aborted ? 1 - r(this.t - this.cortoEn, 0, g.corta) : 1
    }
    destellos(e, t) {
      this.chispas += e * t;
      let n = this.caster,
        r = n.spriteScreenCenter,
        i = n.feetScreenPoint,
        a = n.depthScale,
        o = Math.max(8 * a, i.y - r.y),
        s = l();
      for (; this.chispas >= 1;) {
        --this.chispas;
        let e = this.applied ? 1 : this.cubre;
        this.ctx.fx.particles.spawn({
          texture: s.spark,
          x: r.x + p(-.8, .8) * o,
          y: i.y - p(.1, e * 1.9) * o,
          life: p(.12, .22),
          scaleFrom: .04 * a,
          scaleTo: p(.16, .24) * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(_),
          blend: `add`,
          rotation: Math.PI / 4,
          depthScale: a
        })
      }
    }
  },
  x = {
    ...n,
    ...d,
    ...h((e, t, n, r) => new b(e, t, n, r))
  };
export {
  x as
  default
};