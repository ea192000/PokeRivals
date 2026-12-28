import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i
} from "/js/game/textures.js";
var a = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n, a) {
      let o = a.grupo ?? `meshUniforms`;
      this.geometry = n, this.shader = e.from({
        gl: {
          vertex: r,
          fragment: a.fragment,
          name: a.name
        },
        resources: {
          [o]: a.uniforms,
          ...a.textures
        }
      }), this.u = this.shader.resources[o].uniforms, this.mesh = new i({
        geometry: n,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  o = e => ({
    value: e,
    type: `f32`
  }),
  s = [0, 1, 2, 0, 2, 3];

function c(e) {
  return new n({
    positions: e.positions,
    uvs: e.uvs,
    indices: e.indices ?? new Uint32Array(s)
  })
}
var l = class extends a {
  constructor(e, t, n, r, i) {
    super(c(e), {
      fragment: t,
      name: n,
      uniforms: i,
      grupo: r
    })
  }
  setQuad(e) {
    this.geometry.positions = e.positions, this.geometry.uvs = e.uvs
  }
};
export {
  c as i, a as n, o as r, l as t
};
