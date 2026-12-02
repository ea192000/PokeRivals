import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  u as a
} from "/js/game/textures.js";
var o = {
    rim: [.65, .965, 1],
    haloNear: [1, .18, .78],
    haloFar: [.58, .22, 1],
    veil: [1, .55, .92]
  },
  s = 1.35,
  c = 5,
  l = 12;

function u(e, t, n, r = 7) {
  let i = r * s,
    a = -i,
    o = t + i,
    c = -i,
    l = n + i,
    u = n => e.cx + (n - t / 2) * e.scaleX,
    d = t => e.cy + (t - n / 2) * e.scaleY;
  return {
    positions: new Float32Array([u(a), d(c), u(o), d(c), u(o), d(l), u(a), d(l)]),
    uvs: new Float32Array([a, c, o, c, o, l, a, l])
  }
}
var d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;   // origen y tamaño del frame dentro de la hoja (uv)
uniform vec2 uSize;    // ancho y alto del frame en píxeles
uniform float uTime;
uniform float uPower;
uniform float uReach;
uniform float uAlpha;
uniform vec3 uRim;
uniform vec3 uHaloNear;
uniform vec3 uHaloFar;
uniform vec3 uVeil;
uniform vec4 uUmbra;    // rgb + fuerza (0: sin umbra)
uniform float uRimAncho;

${a}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

float ring(vec2 px, float r) {
  float hit = 0.0;
  for (int i = 0; i < ${l}; i++) {
    float a = 6.2831853 * (float(i) + 0.5) / float(${l});
    hit = max(hit, body(px + vec2(cos(a), sin(a)) * r));
  }
  return step(0.5, hit);
}

void main() {
  vec2 px = vUV;
  float reach = uReach * (0.6 + 0.4 * uPower);
  float inside = step(0.5, body(px));
  // distancia al cuerpo: el primer anillo que lo toca (con medio paso de suavizado)
  float d = reach * 1.2;
  if (inside > 0.5) {
    d = 0.0;
  } else {
    for (int k = 1; k <= ${c}; k++) {
      float r = reach * float(k) / float(${c});
      if (ring(px, r) > 0.5) { d = r - 0.5 * reach / float(${c}); break; }
    }
  }
  // el halo ondula: ruido que gira alrededor del cuerpo
  vec2 c = px - uSize * 0.5;
  float ang = atan(c.y, c.x);
  float n = noise(vec2(ang * 2.5 + uTime * 3.0, length(c) * 0.12 - uTime * 2.2));
  float dn = d / max(reach, 1e-3) + (n - 0.5) * 0.35;

  // filo celeste pegado al cuerpo (1 a 2 píxeles), halo magenta que se apaga en violeta hasta 0
  // con más intensidad el filo engorda y el halo se satura (el agarrado de la v2 va casi a pleno)
  float rim = (1.0 - inside) * (1.0 - smoothstep(0.1 + 0.1 * uPower + uRimAncho, 0.24 + 0.2 * uPower + uRimAncho, dn));
  float halo = (1.0 - inside) * pow(clamp(1.0 - dn, 0.0, 1.0), 1.6);
  vec3 rimCol = uRim;
  vec3 haloCol = mix(uHaloNear, uHaloFar, clamp(dn * 1.4, 0.0, 1.0));
  // velo sobre el cuerpo: rosado que late (deja ver el sprite)
  float veil = inside * (0.24 + 0.12 * sin(uTime * 14.0 + px.y * 0.25)) * uPower;
  vec3 veilCol = uVeil;

  float aRim = rim * uAlpha;
  float aHalo = halo * (0.6 + 0.35 * uPower) * uAlpha * (1.0 - rim);
  float aVeil = veil * uAlpha;
  vec3 col = rimCol * aRim + haloCol * aHalo + veilCol * aVeil;
  float a = clamp(aRim + aHalo * 0.8 + aVeil, 0.0, 1.0);
  // umbra: sombra blanda del color del tipo, debajo de la luz, del ancho del halo: en 0 desde dn 0,95
  // (fuera del alcance dn vale 1,2 menos el ruido, ~1,03 como mínimo: el quad no se marca)
  float umbra = (1.0 - inside) * (1.0 - smoothstep(0.3, 0.95, dn)) * uUmbra.a * uAlpha;
  col += uUmbra.rgb * umbra * (1.0 - a);
  a += umbra * (1.0 - a);
  finalColor = vec4(col, a);
}
`,
  f = class {
    mesh;
    geometry;
    shader;
    uniforms;
    source = null;
    constructor(a = 7, s = o) {
      let c = u({
        cx: 0,
        cy: 0,
        scaleX: 1,
        scaleY: 1
      }, 1, 1, a);
      this.geometry = new n({
        positions: c.positions,
        uvs: c.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: d,
          name: `psychic-aura`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          auraUniforms: {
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
            uPower: {
              value: 1,
              type: `f32`
            },
            uReach: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uRim: {
              value: new Float32Array(s.rim),
              type: `vec3<f32>`
            },
            uHaloNear: {
              value: new Float32Array(s.haloNear),
              type: `vec3<f32>`
            },
            uHaloFar: {
              value: new Float32Array(s.haloFar),
              type: `vec3<f32>`
            },
            uVeil: {
              value: new Float32Array(s.veil),
              type: `vec3<f32>`
            },
            uUmbra: {
              value: new Float32Array([...s.umbra ?? [0, 0, 0], s.umbraFuerza ?? 0]),
              type: `vec4<f32>`
            },
            uRimAncho: {
              value: s.rimAncho ?? 0,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.auraUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      let n = e.texture,
        r = n.frame,
        i = n.source;
      i !== this.source && (this.source = i, this.shader.resources.uTexture = i, this.shader.resources.uSampler = i.style);
      let a = u(e, r.width, r.height, this.uniforms.uReach);
      this.geometry.positions = a.positions, this.geometry.uvs = a.uvs;
      let o = this.uniforms;
      o.uFrame.set([r.x / i.width, r.y / i.height, r.width / i.width, r.height / i.height]), o.uSize.set([r.width, r.height]), o.uTime = e.time, o.uPower = Math.max(0, Math.min(1, e.power)), o.uAlpha = Math.max(0, Math.min(1, e.alpha))
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  u as n, f as t
};
