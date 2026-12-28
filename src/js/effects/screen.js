import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n
} from "/js/rules/regions.js";
import {
  D as r,
  M as i,
  a,
  t as o,
  vt as s
} from "/js/game/curves.js";
import {
  _ as c,
  d as l,
  g as u,
  t as d,
  u as f
} from "/js/game/textures.js";
import {
  h as p,
  lt as m
} from "/js/rules/rules.js";
import {
  t as h
} from "/js/game/battle-events.js";
var g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;       // achatado del piso (radio en y / radio en x)
uniform float uH;       // alto de la cúpula / radio en x
uniform float uFront;   // 1: cara de adelante; 0: cara de atrás y piso
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uFlash;   // 0..1 destello (al levantarse)
uniform float uBreak;   // 0..1 rajado y deshecho
uniform vec3 uHitDir;   // dónde absorbió el último golpe (sobre la esfera)
uniform float uHitT;    // 0..1 avance de la onda (1: ya no hay)
uniform vec3 uTint;     // color de la cúpula
uniform vec3 uLight;    // su tono claro
uniform vec4 uColor;

${f}

float shade(vec3 n, vec3 v) {
  float facing = abs(dot(n, v));
  float fres = pow(1.0 - facing, 2.2);
  // vetas de luz que suben y se deslizan alrededor
  float a = atan(n.z, n.x);
  float veil = noise(vec2(a * 3.0 + uTime * 0.6 + uSeed, n.y * 5.0 - uTime * 1.4));
  float bands = smoothstep(0.55, 0.9, sin(n.y * 16.0 - uTime * 3.0 + veil * 5.0) * 0.5 + 0.5);
  float spark = smoothstep(0.82, 0.98, noise(vec2(a * 9.0 - uTime * 2.0, n.y * 14.0 + uSeed)));
  vec3 L = normalize(vec3(-0.55, 0.75, 0.38));
  float spec = pow(max(0.0, dot(n, L)), 18.0);
  float ripple = 0.0;
  if (uHitT < 1.0) {
    float d = acos(clamp(dot(n, uHitDir), -1.0, 1.0));
    ripple = exp(-pow((d - uHitT * 2.4) / 0.18, 2.0)) * (1.0 - uHitT);
  }
  return 0.07 + fres * 0.62 + bands * 0.12 * (0.4 + fres) + spark * 0.18 + spec * 0.5 + ripple * 0.9;
}

void main() {
  float x = vUV.x;
  float Y = vUV.y;
  float k = uK;
  float h = uH;
  float c2 = 1.0 - x * x;
  float A = 1.0 + (h * h) / (k * k);
  float B = 2.0 * Y * h / (k * k);
  float C = Y * Y / (k * k) - c2;
  float disc = B * B - 4.0 * A * C;
  vec3 v = normalize(vec3(0.0, k, h));
  float light = 0.0;
  float glow = 0.0;
  vec3 n = vec3(0.0, 1.0, 0.0);
  if (disc >= 0.0 && c2 > 0.0) {
    float s = sqrt(disc);
    float y1 = (-B + s) / (2.0 * A);
    float y0 = (-B - s) / (2.0 * A);
    if (uFront > 0.5) {
      if (y1 >= 0.0) {
        n = vec3(x, y1, (Y + y1 * h) / k);
        light = shade(n, v);
        // pie de la cúpula: se funde con el piso, sin línea
        light *= smoothstep(0.0, 0.08, y1) * 0.85 + 0.15;
      }
    } else {
      if (y0 >= 0.0) {
        n = vec3(x, y0, (Y + y0 * h) / k);
        light = shade(n, v) * 0.55;
      } else {
        // el rayo llega al piso adentro de la base: el piso resplandece, más hacia el borde
        float z = Y / k;
        float r = sqrt(x * x + z * z);
        if (r <= 1.0) {
          n = vec3(x, 0.0, z);
          float pulse = 0.5 + 0.5 * sin(uTime * 2.2 - r * 6.0);
          light = (0.05 + 0.22 * smoothstep(0.55, 1.0, r) + 0.05 * pulse) * (1.0 - 0.6 * smoothstep(0.98, 1.0, r));
        }
      }
    }
  }
  // halo blando afuera de la silueta (sin contorno): crece con lo cerca que queda del corte
  bool solid = light > 0.0;
  if (!solid) {
    float edge = disc < 0.0 ? -disc : c2 < 0.0 ? -c2 * 4.0 : 1.0;
    // only above the floor: below it, the outline is the one of the buried half of the sphere
    glow = exp(-edge * 14.0) * (uFront > 0.5 ? 0.35 : 0.2) * (1.0 - smoothstep(0.0, 0.05, Y));
    light = glow;
  }
  // rajado: se corta en celdas que se van apagando, con el borde de cada grieta más claro
  if (uBreak > 0.0) {
    float cells = noise(vec2(atan(n.z, n.x) * 4.0, n.y * 6.0) + uSeed * 2.0);
    float gone = smoothstep(cells - 0.05, cells + 0.05, uBreak * 1.15);
    float crack = exp(-pow((cells - uBreak) / 0.04, 2.0)) * (1.0 - uBreak);
    // the cracks only on the dome: around it, all the pixels would light up at once
    light = light * (1.0 - gone) + (solid ? crack * 0.9 : 0.0);
  }
  float a = clamp(light * (1.0 + uFlash * 0.9), 0.0, 1.0);
  vec3 col = mix(uTint, uLight, clamp(light * 1.3 + uFlash * 0.4, 0.0, 1.0));
  col = mix(col, vec3(1.0), uFlash * 0.25);
  finalColor = vec4(col * a, a) * uAlpha * uColor;
}
`;

function _(e, t, r, i) {
  let a = n(e.x, e.z, i),
    o = n(e.x + t, e.z, i),
    s = n(e.x, e.z - t, i),
    c = n(e.x, e.z + t, i),
    l = Math.abs(o.sx - a.sx),
    u = Math.max(1, (s.sy - c.sy) / 2),
    d = (s.sy + c.sy) / 2;
  return {
    cx: a.sx,
    cy: d,
    rx: Math.max(1, l),
    ry: u,
    hs: t * r * a.scale
  }
}
var v = class {
    mesh;
    geometry;
    shader;
    u;
    positions = new Float32Array(8);
    uvs = new Float32Array(8);
    constructor(n, r, i, a) {
      this.geometry = new c({
        positions: this.positions,
        uvs: this.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: l,
          fragment: g,
          name: `screen-dome`
        },
        resources: {
          domeUniforms: {
            uK: {
              value: .5,
              type: `f32`
            },
            uH: {
              value: .7,
              type: `f32`
            },
            uFront: {
              value: +!!n,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uFlash: {
              value: 0,
              type: `f32`
            },
            uBreak: {
              value: 0,
              type: `f32`
            },
            uHitDir: {
              value: new Float32Array([0, 1, 0]),
              type: `vec3<f32>`
            },
            uHitT: {
              value: 1,
              type: `f32`
            },
            uTint: {
              value: new Float32Array(r),
              type: `vec3<f32>`
            },
            uLight: {
              value: new Float32Array(i),
              type: `vec3<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.domeUniforms.uniforms, this.mesh = new u({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.radio > .5;
      if (this.mesh.visible = t, !t) return;
      let n = _(e.center, e.radio, e.height, e.camX),
        r = 1.18,
        i = -1.18,
        a = r,
        o = -(n.hs / n.rx) * r - .1,
        s = n.ry / n.rx * r + .05,
        c = this.positions,
        l = this.uvs;
      [
        [i, o],
        [a, o],
        [a, s],
        [i, s]
      ].forEach(([e, t], r) => {
        c[r * 2] = n.cx + e * n.rx, c[r * 2 + 1] = n.cy + t * n.rx, l[r * 2] = e, l[r * 2 + 1] = t
      }), this.geometry.positions = c, this.geometry.uvs = l;
      let u = this.u;
      u.uK = n.ry / n.rx, u.uH = n.hs / n.rx, u.uTime = e.time, u.uAlpha = e.alpha, u.uFlash = e.flash, u.uBreak = e.breakK, u.uHitT = e.hitT, u.uHitDir[0] = e.hitDir.x, u.uHitDir[1] = e.hitDir.y, u.uHitDir[2] = e.hitDir.z
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  y = {
    reflect: {
      tint: [.92, .3, .78],
      light: [1, .86, .97],
      hex: 15486920,
      hexLight: 16768246
    },
    "light-screen": {
      tint: [1, .72, .16],
      light: [1, .97, .74],
      hex: 16759082,
      hexLight: 16774845
    },
    // Lapras's Gigamax (the move's `look`): Ice Beam's light blue
    ice: {
      tint: [.48, .82, 1],
      light: [.87, .96, 1],
      hex: 10477823,
      hexLight: 14677247
    }
  },
  b = {
    height: .78,
    flash: .5,
    ripple: .45,
    shatter: m.rompe,
    fade: m.desvanece
  },
  x = class {
    ctx;
    regla;
    caster;
    tipo;
    radio;
    center;
    colors;
    silent;
    back;
    front;
    soltarOyente;
    hitAt = -1;
    hitDir = {
      x: 0,
      y: 1,
      z: 0
    };
    constructor(e, t) {
      // The two domes of Lapras's Gigamax are one move: only the first one speaks
      this.silent = !!t.look && t.tipo !== `reflect`, this.ctx = e, this.regla = t, this.caster = t.caster, this.tipo = t.tipo, this.radio = t.radio, this.center = t.center;
      let n = this.colors = y[t.look ?? this.tipo],
        r = Math.random() * 40;
      this.back = new v(!1, n.tint, n.light, r), this.front = new v(!0, n.tint, n.light, r), (this.caster.container.parent ?? e.fx.world).addChild(this.back.mesh, this.front.mesh), this.caster.flashTint(n.hexLight, .3), this.castBurst(), this.soltarOyente = s(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `absorbe` && e.en ? this.absorb(e.en) : e.nombre === `rompe` && this.shatter())
      })
    }
    update() {
      let e = this.regla;
      if (e.acabada) return !0;
      let t = i(e.t),
        n = e.fadeFrom >= 0 ? 1 - o((e.t - e.fadeFrom) / b.fade) : 1,
        r = e.brokeAt >= 0 ? o((e.t - e.brokeAt) / b.shatter) : 0,
        s = t.titila > 0 ? .55 + .45 * Math.cos(e.t * (14 + 22 * t.titila)) : 1,
        c = .2 + .8 * a(t.crece, 2.2);
      return this.drawDome(this.radio * c, n * s, r), !1
    }
    destroy() {
      this.soltarOyente(), this.back.destroy(), this.front.destroy()
    }
    drawDome(e, t, n) {
      let r = this.regla.t,
        i = Math.max(0, 1 - r / b.flash) ** 1.5,
        a = this.hitAt >= 0 ? o((r - this.hitAt) / b.ripple) : 1,
        s = {
          center: this.center,
          radio: e,
          height: b.height,
          camX: this.ctx.fx.camX,
          time: r,
          alpha: t,
          flash: i,
          breakK: n,
          hitDir: this.hitDir,
          hitT: a
        };
      this.back.draw(s), this.front.draw(s), this.back.mesh.zIndex = -this.center.z - this.radio * .95, this.front.mesh.zIndex = -this.center.z + this.radio * .95
    }
    surfaceToward(e, t = .45) {
      let n = e.x - this.center.x,
        r = e.z - this.center.z,
        i = Math.hypot(n, r) || 1,
        a = n / i,
        o = r / i,
        s = Math.sqrt(1 - t * t),
        c = _(this.center, this.radio, b.height, this.ctx.fx.camX),
        l = {
          x: a * s,
          y: t,
          z: -o * s
        };
      return {
        x: c.cx + l.x * c.rx,
        y: c.cy + l.z * c.ry - l.y * c.hs,
        dir: l
      }
    }
    castBurst() {
      let e = this.colors,
        t = d(),
        i = this.ctx.fx.camX;
      this.ctx.fx.flash(e.hex, .16, .14), this.ctx.fx.shake(3, .15), this.silent || this.ctx.fx.floatingText(r(this.caster), h()[this.regla.look ? `gigamelodia` : this.tipo === `reflect` ? `reflejo` : `pantallaDeLuz`], e.hexLight, this.caster.depthScale);
      let a = n(this.center.x, this.center.z, i).scale;
      for (let r = 0; r < 28; r++) {
        let o = r / 28 * Math.PI * 2,
          s = n(this.center.x + Math.cos(o) * 6, this.center.z + Math.sin(o) * 6, i),
          c = n(this.center.x + Math.cos(o) * this.radio, this.center.z + Math.sin(o) * this.radio, i),
          l = .32;
        (Math.sin(o) < 0 ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: t.glow,
          x: s.sx,
          y: s.sy,
          vx: (c.sx - s.sx) / l,
          vy: (c.sy - s.sy) / l,
          life: l,
          scaleFrom: .5 * a,
          scaleTo: .3 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: r % 2 ? e.hex : e.hexLight,
          blend: `add`,
          depthScale: a
        })
      }
      let o = _(this.center, this.radio, b.height, i);
      this.ctx.fx.particles.burst(36, n => {
        let r = Math.random() * Math.PI * 2,
          i = Math.random() * .9,
          s = Math.sqrt(1 - i * i),
          c = o.cx + Math.cos(r) * s * o.rx,
          l = o.cy + Math.sin(r) * s * o.ry - i * o.hs;
        return {
          texture: n % 3 == 0 ? t.streak : t.spark,
          x: c,
          y: l,
          vx: Math.cos(r) * 20 * a,
          vy: -(60 + Math.random() * 90) * a,
          drag: 1.5,
          life: .5 + Math.random() * .4,
          scaleFrom: (n % 3 == 0 ? .3 : .12) * a,
          scaleTo: .04 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: n % 2 ? e.hexLight : e.hex,
          blend: `add`,
          faceVelocity: n % 3 == 0,
          stretch: 2,
          depthScale: a
        }
      });
      let s = this.caster.bodyScreenPoint;
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: s.x,
        y: s.y,
        vx: 0,
        vy: 0,
        life: .3,
        scaleFrom: .9 * a,
        scaleTo: 2.2 * a,
        alphaFrom: .6,
        alphaTo: 0,
        tint: e.hexLight,
        blend: `add`,
        depthScale: a
      })
    }
    absorb(e) {
      let t = this.colors,
        n = d(),
        r = this.surfaceToward(e);
      this.hitAt = this.regla.t, this.hitDir = r.dir;
      let i = this.caster.depthScale;
      this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          a = (60 + Math.random() * 120) * i;
        return {
          texture: n.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a,
          drag: 3,
          life: .3 + Math.random() * .2,
          scaleFrom: .14 * i,
          scaleTo: .03 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: t.hexLight,
          blend: `add`,
          depthScale: i
        }
      }), this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: r.x,
        y: r.y,
        vx: 0,
        vy: 0,
        life: .25,
        scaleFrom: .5 * i,
        scaleTo: 1.6 * i,
        alphaFrom: .9,
        alphaTo: 0,
        tint: t.hex,
        blend: `add`,
        depthScale: i
      })
    }
    shatter() {
      let e = this.colors,
        t = d(),
        n = _(this.center, this.radio, b.height, this.ctx.fx.camX),
        r = this.caster.depthScale;
      this.ctx.fx.flash(e.hexLight, .18, .12), this.silent || this.ctx.fx.floatingText({
        ...this.caster.bodyScreenPoint,
        x: n.cx,
        y: n.cy - n.hs - 8 * r
      }, h().rota, e.hexLight, r), this.ctx.fx.particles.burst(60, i => {
        let a = Math.random() * Math.PI * 2,
          o = Math.random() * .95,
          s = Math.sqrt(1 - o * o),
          c = n.cx + Math.cos(a) * s * n.rx,
          l = n.cy + Math.sin(a) * s * n.ry - o * n.hs,
          u = (80 + Math.random() * 160) * r;
        return {
          texture: i % 2 ? t.streak : t.spark,
          x: c,
          y: l,
          vx: Math.cos(a) * u,
          vy: Math.sin(a) * u * .5 - o * u * .6,
          gravity: 420 * r,
          drag: .8,
          life: .45 + Math.random() * .35,
          scaleFrom: (i % 2 ? .26 : .14) * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 ? e.hexLight : e.hex,
          blend: `add`,
          faceVelocity: i % 2 == 1,
          stretch: 1.6,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          depthScale: r
        }
      })
    }
  },
  S = {
    cast: (e, t, n, r) => p(e, t, n, r, t => e.fx.add(new x(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        e.ring(t.pos, r, n.radio ?? 52, {
          gap: 0,
          fill: .18
        })
      },
      wouldHit: () => !1
    }
  };
export {
  S as t
};
