
import { m as e } from "./textures-B2S6_JIH.js";
import { n as t } from "./waterPuddle-DJkIS7aL.js";
import { n } from "./shaderMesh-IfYWiGQI.js";
var r = class extends n {
  celdas;
  margen;
  constructor(n, r = 22, i = 1.3) {
    let a = t({
      x: 0,
      z: 0
    }, 1, 0, r);
    super(new e({
      positions: a.positions,
      uvs: a.uvs,
      indices: a.indices
    }), {
      ...n,
      grupo: `discoUniforms`
    }), this.celdas = r, this.margen = i
  }
  colocar(e, n, r, i) {
    if (this.mesh.visible = i && n > 0, !this.mesh.visible) return !1;
    let a = n * this.margen;
    return this.geometry.positions.set(t(e, a, r, this.celdas).positions), this.geometry.getBuffer(`aPosition`).update(), this.u.uHalf = a, this.u.uRadio = n, !0
  }
};
export {
  r as t
};