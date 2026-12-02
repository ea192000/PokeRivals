import {
  n as e
} from "/js/game/water-puddle.js";
import {
  i as t,
  n
} from "/js/game/shader-mesh.js";
var r = class extends n {
    celdas;
    constructor(n, r, i, a = 24) {
      let o = e({
        x: 0,
        z: 0
      }, 1, 0, a);
      super(t({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), {
        fragment: n,
        name: r,
        uniforms: {
          uHalf: {
            value: 1,
            type: `f32`
          },
          ...i
        },
        grupo: `pisoUniforms`
      }), this.celdas = a
    }
    get uniforms() {
      return this.u
    }
    apoyar(t, n, r) {
      this.geometry.positions = e(t, n, r, this.celdas).positions, this.u.uHalf = n, this.mesh.visible = !0
    }
  },
  i = {
    positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
    uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])
  },
  a = class extends n {
    constructor(e, n, r) {
      super(t({
        positions: i.positions.slice(),
        uvs: i.uvs.slice()
      }), {
        fragment: e,
        name: n,
        uniforms: r,
        grupo: `quadUniforms`
      })
    }
    get uniforms() {
      return this.u
    }
    ubicar(e, t, n, r, i = 0, a) {
      this.mesh.position.set(e, t), this.mesh.scale.set(n, r), this.mesh.rotation = i, a !== void 0 && (this.mesh.zIndex = a), this.mesh.visible = !0
    }
  };

function o(e) {
  return new Float32Array([(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255])
}
export {
  a as n, o as r, r as t
};
