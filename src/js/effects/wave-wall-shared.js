import "/js/game/curves.js";
import {
  _ as e,
  i as t,
  u as n
} from "/js/game/textures.js";
import {
  n as r
} from "/js/game/water-puddle.js";
import {
  n as i
} from "/js/game/shader-mesh.js";
import {
  i as a,
  r as o
} from "/js/effects/bug-buzz-shapes.js";
var s = `
${n}
${t}
`,
  c = `
uniform float uTime;
uniform float uSeed;
uniform float uForce;   // 0..1: cuánto se ve este frente
uniform float uLead;    // 1 el primer frente (el que pega): más caliente
uniform float uAlpha;
uniform vec4 uColor;
`,
  l = `
uniform float uTime;
uniform float uGrid;     // medio lado de la grilla (mundo), centrada en el lanzador
uniform vec2 uDir;       // eje del cono
uniform float uArco;
uniform float uR;        // radio del cono (lo que pega)
uniform float uCharge;   // 0..1 aviso
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
`,
  u = `
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(uDir.x * wp.y - uDir.y * wp.x, dot(uDir, wp));
  // distancia con signo al cono (negativa adentro), en unidades de mundo
  float da = abs(ang) - uArco * 0.5;
  float sd = max(d * sin(clamp(da, -1.5707, 1.5707)), d - uR);
  float nz = fbm(wp * 0.07 + uSeed + vec2(uTime * 0.5, -uTime * 0.3));
  // borde blando: se disuelve en ~12 unidades, comido por el ruido
  float mask = 1.0 - smoothstep(-12.0, 3.0, sd + (nz - 0.5) * 10.0);
  mask *= smoothstep(0.0, 12.0, d + 2.0);
  mask *= 1.0 - smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y)));
  float k = clamp(d / uR, 0.0, 1.0);
`,
  d = class extends i {
    elevacion;
    constructor(t, n, r, i = {}, s) {
      let c = a({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 1, 0, 0);
      super(new e({
        positions: c.positions,
        uvs: c.uvs,
        indices: o()
      }), {
        fragment: t,
        name: n,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: r,
            type: `f32`
          },
          uForce: {
            value: 0,
            type: `f32`
          },
          uLead: {
            value: 0,
            type: `f32`
          },
          ...i,
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      }), this.elevacion = s
    }
    draw(e) {
      let t = e.frente > 0 && e.force * e.alpha > .002;
      this.mesh.visible = t, t && (this.geometry.positions = a(e.origen, e.dir, e.frente, e.arco, e.pecho, e.camX, this.elevacion).positions, this.u.uTime = e.time, this.u.uForce = e.force, this.u.uLead = +!!e.lead, this.u.uAlpha = e.alpha)
    }
  },
  f = 24,
  p = class extends i {
    constructor(t, n, i, a) {
      let o = r({
        x: 0,
        z: 0
      }, 1, 0, f);
      super(new e({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), {
        fragment: t,
        name: n,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uGrid: {
            value: 1,
            type: `f32`
          },
          uDir: {
            value: new Float32Array([1, 0]),
            type: `vec2<f32>`
          },
          uArco: {
            value: 1,
            type: `f32`
          },
          uR: {
            value: 1,
            type: `f32`
          },
          uCharge: {
            value: 0,
            type: `f32`
          },
          ...a,
          uSeed: {
            value: i,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      })
    }
    placeCone(e, t) {
      let n = e.alpha > .002;
      if (this.mesh.visible = n, !n) return !1;
      this.geometry.positions = r(e.origen, t, e.camX, f).positions;
      let i = this.u;
      return i.uTime = e.time, i.uGrid = t, i.uDir[0] = e.dir.x, i.uDir[1] = e.dir.z, i.uArco = e.arco, i.uR = e.radio, i.uCharge = e.charge, i.uAlpha = e.alpha, !0
    }
  };
export {
  c as a, s as i, l as n, d as o, p as r, u as t
};
