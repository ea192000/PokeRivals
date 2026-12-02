import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  o as a,
  u as o
} from "/js/game/textures.js";
import {
  r as s
} from "/js/game/aim-arrow.js";
import {
  n as c,
  r as l,
  t as u
} from "/js/effects/air-blade-shapes.js";
var d = e => e.toFixed(4),
  f = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uPower;
uniform float uBurst;
uniform float uFade;
uniform float uWide;
uniform float uTrail;
uniform vec4 uColor;

${o}

${a}

const float G0 = ${d(c.grosor)};
const float C0 = ${d(c.centro)};
const float FRONT = ${d(u.front)};
const float SIDE = ${d(u.side)};
const float BACK = ${d(u.back)};

void main() {
  vec2 p = vUV;
  float t = uTime;
  // al cortar, el tajo se estira a lo ancho y se afina; al formarse, crece desde chico
  float stretch = 1.0 + uBurst * 0.9;
  float grow = mix(0.4, 1.0, uPower);
  vec2 q = vec2(p.x, p.y / stretch) / grow;
  float g = G0 * (1.0 - uBurst * 0.6);
  float r = sqrt(1.0 + g * g * 0.25);
  vec2 oc = vec2(C0, 0.0);
  float dOuter = length(q - oc) - r;
  float dInner = length(q - oc + vec2(g, 0.0)) - r;
  float d = max(dOuter, -dInner);

  // corrientes de aire que corren a lo largo del arco (polares alrededor del círculo de adelante)
  float ang = atan(q.y, q.x - C0);
  vec2 w = vec2(noise(q * 2.6 + vec2(t * 4.0, 0.0) + uSeed), noise(q * 2.9 - vec2(0.0, t * 3.0) + uSeed + 3.7)) - 0.5;
  float n = fbm(vec2(ang * 3.2 - t * 9.0, length(q - oc) * 6.0) + w * 1.4 + uSeed);
  float n2 = fbm(q * 7.0 + w * 2.0 - vec2(t * 8.0, 0.0) + uSeed * 1.3);

  // cuerpo: blando, comido por el ruido (más al disiparse o al deshacerse después del tajo)
  float erode = (n - 0.5) * (0.16 + uFade * 0.9 + uBurst * 0.7) + (n2 - 0.5) * 0.07 + uFade * 0.3 + uBurst * uBurst * 0.25;
  float dd = d + erode;
  float body = 1.0 - smoothstep(-0.13, 0.05, dd);
  // las puntas se pierden en el aire
  float tip = 1.0 - smoothstep(0.5, 1.02, abs(q.y));
  // más denso y claro cerca del filo, casi transparente en el lado cóncavo
  float nearEdge = smoothstep(-0.42, 0.0, dOuter);
  // aire que refracta: ondas de luz corridas por el ruido, cruzan la medialuna
  float ripple = sin(q.x * 15.0 + n * 6.0 - t * 26.0) * 0.5 + 0.5;
  float aBody = body * (0.3 + 0.36 * nearEdge + 0.14 * n) * (0.5 + 0.5 * tip);
  vec3 sky = vec3(0.5, 0.77, 0.98);
  vec3 bodyCol = mix(sky, vec3(0.86, 0.95, 1.0), clamp(nearEdge * 0.65 + (n - 0.5) * 0.8 + ripple * 0.3, 0.0, 1.0));
  vec3 pc = bodyCol * aBody;
  float a = aBody;

  // banda de luz adentro del filo: le da volumen (aire comprimido contra el filo), blanda
  float band = exp(-pow(min(dOuter, 0.0) / 0.16, 2.0)) * body * tip * (1.0 - uFade);
  pc += vec3(0.72, 0.9, 1.0) * band * 0.4;
  a += band * 0.32;
  // filo de luz: el lado convexo, blanco celeste, que titila y se apaga hacia las puntas
  float boost = 1.0 + 1.6 * exp(-uBurst * 7.0) * step(0.001, uBurst);
  float wEdge = 0.05 + 0.04 * (1.0 - tip) + uBurst * 0.05;
  float edge = exp(-pow(dOuter / wEdge, 2.0)) * smoothstep(-0.06, 0.1, dInner) * (0.35 + 0.65 * tip);
  edge *= smoothstep(0.25, 0.6, n2 + 0.25) * (1.0 - uFade) * boost;
  pc += vec3(0.88, 0.97, 1.0) * edge * 1.05;
  a += edge * 0.75;
  // halo celeste adelante del filo: tiñe el aire de celeste (alfa real, no suma amarillo sobre la arena)
  float halo = exp(-pow(max(dOuter, 0.0) / (0.26 + uBurst * 0.3), 2.0)) * smoothstep(-0.2, 0.15, dInner) * tip * (1.0 - uFade);
  pc += sky * halo * (0.16 + uBurst * 0.3);
  a += halo * (0.16 + uBurst * 0.2);

  // estelas detrás de las puntas: hilos de viento estirados y dos remolinos en espiral
  float tipX = C0 - g * 0.5;
  float bx = q.x - tipX;
  float along = clamp(-bx / (2.9 * uTrail + 1e-3), 0.0, 1.0);
  float behind = smoothstep(0.25, -0.2, bx) * (1.0 - smoothstep(0.55, 1.0, along));
  float lane = fbm(vec2(q.x * 0.9 + t * 7.0, q.y * 6.5 + uSeed));
  float streaks = smoothstep(0.55, 0.85, lane) * (1.0 - smoothstep(0.7, 1.15, abs(q.y)));
  float vort = 0.0;
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? -1.0 : 1.0;
    float vc = s * (0.95 - along * 0.4) + 0.14 * sin(q.x * 4.6 + t * 30.0 + s * 1.7) * (0.35 + along);
    float br = smoothstep(0.32, 0.62, fbm(vec2(q.x * 2.0 + t * 9.0, s * 5.0 + uSeed)));
    vort += exp(-pow((q.y - vc) / (0.06 + along * 0.12), 2.0)) * br;
  }
  float trail = (streaks * 0.5 + vort * 0.75) * behind * (1.0 - uBurst) * (1.0 - uFade * 0.7);
  pc += vec3(0.7, 0.88, 1.0) * trail * 0.38;
  a += trail * 0.3;

  // todo llega a cero antes del borde del quad
  float ex = p.x >= 0.0 ? p.x / FRONT : -p.x / (BACK * uTrail + 1e-3);
  float ey = abs(p.y) / (SIDE * uWide);
  float mask = 1.0 - smoothstep(0.74, 0.97, max(ex, ey));
  float k = mask * uAlpha * uPower;
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}

${a}

void main() {
  vec2 p = vUV / 0.84;
  float rad = length(p);
  float ang = atan(p.y, p.x);
  float k = clamp(uK, 0.0, 1.0);
  float rr = 1.0 - pow(1.0 - k, 3.0);
  float n = fbm(vec2(ang * 2.5 + uSeed, rad * 3.0 - uTime * 5.0));
  float n2 = fbm(vec2(ang * 7.0 - uSeed, rad * 9.0 - uTime * 7.0));
  float th = mix(0.3, 0.07, k);
  float ring = exp(-pow((rad - rr + (n - 0.5) * 0.18) / th, 2.0)) * smoothstep(0.38, 0.62, n2 + 0.2);
  // hilos radiales que salen por detrás del frente
  float rays = smoothstep(0.6, 0.85, fbm(vec2(ang * 9.0 + uSeed, rad * 1.5 - uTime * 6.0))) * smoothstep(rr + 0.05, rr * 0.4, rad) * smoothstep(0.1, 0.35, rad);
  float life = pow(1.0 - k, 1.3);
  float a = (ring * 0.55 + rays * 0.3) * life;
  vec3 col = mix(vec3(0.5, 0.77, 0.98), vec3(0.88, 0.96, 1.0), clamp(ring * 0.7 + n * 0.3, 0.0, 1.0));
  a *= (1.0 - smoothstep(1.02, 1.18, rad)) * uAlpha;
  finalColor = vec4(col * a * 1.1, a * 0.9) * uColor;
}
`;

function m(t, n, i) {
  return e.from({
    gl: {
      vertex: r,
      fragment: n,
      name: t
    },
    resources: {
      airUniforms: i
    }
  })
}
var h = .9,
  g = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(e = Math.random() * 50) {
      let r = l(0, 0, {
        fx: 1,
        fy: 0,
        ax: 0,
        ay: 1
      });
      this.geometry = new n({
        positions: r.positions,
        uvs: r.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      let a = e => ({
        value: e,
        type: `f32`
      });
      this.shader = m(`air-blade`, f, {
        uTime: a(0),
        uSeed: a(e),
        uAlpha: a(1),
        uPower: a(0),
        uBurst: a(0),
        uFade: a(0),
        uWide: a(1),
        uTrail: a(1)
      }), this.u = this.shader.resources.airUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0;
      if (this.mesh.visible = t, !t) return;
      let n = 1 + e.burst * h,
        r = l(e.x, e.y, e.axes, n, Math.max(.05, e.trail));
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs;
      let i = this.u;
      i.uTime = e.time, i.uAlpha = e.alpha, i.uPower = e.power, i.uBurst = e.burst, i.uFade = e.fade, i.uWide = n, i.uTrail = Math.max(.05, e.trail)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  _ = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(e = Math.random() * 50) {
      let r = s({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 0);
      this.geometry = new n({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      });
      let a = e => ({
        value: e,
        type: `f32`
      });
      this.shader = m(`air-gust`, p, {
        uK: a(0),
        uTime: a(0),
        uSeed: a(e),
        uAlpha: a(1)
      }), this.u = this.shader.resources.airUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r, i, a, o = 1) {
      let c = o > 0 && i < 1 && n > 0;
      if (this.mesh.visible = c, !c) return;
      let l = s(e, t, n / .84, r);
      this.geometry.positions = l.positions, this.geometry.uvs = l.uvs, this.u.uK = i, this.u.uTime = a, this.u.uAlpha = o
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  _ as n, g as t
};
