import {
  B as e,
  G as t,
  K as n,
  N as r,
  P as i,
  c as a,
  i as o,
  l as s,
  n as c,
  r as l,
  w as u
} from "/js/engine/canvas-pool.js";
import {
  zi as d
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  c as f,
  r as p
} from "/js/engine/filter.js";
import {
  f as m
} from "/js/engine/render-target-system.js";
import {
  p as h
} from "/js/engine/gc-managed-hash.js";

function g(e, t, n, r, i, a, o, s) {
  let c = o - n,
    l = s - r,
    u = i - n,
    d = a - r,
    f = e - n,
    p = t - r,
    m = c * c + l * l,
    h = c * u + l * d,
    g = c * f + l * p,
    _ = u * u + d * d,
    v = u * f + d * p,
    y = 1 / (m * _ - h * h),
    b = (_ * g - h * v) * y,
    x = (m * v - h * g) * y;
  return b >= 0 && x >= 0 && b + x < 1
}
var _ = class e extends c {
  constructor(...t) {
    let n = t[0] ?? {};
    n instanceof Float32Array && (r(i, `use new MeshGeometry({ positions, uvs, indices }) instead`), n = {
      positions: n,
      uvs: t[1],
      indices: t[2]
    }), n = {
      ...e.defaultOptions,
      ...n
    };
    let a = n.positions || new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
      s = n.uvs;
    s ||= n.positions ? new Float32Array(a.length) : new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
    let c = n.indices || new Uint32Array([0, 1, 2, 0, 2, 3]),
      u = n.shrinkBuffersToFit,
      d = new l({
        data: a,
        label: `attribute-mesh-positions`,
        shrinkToFit: u,
        usage: o.VERTEX | o.COPY_DST
      }),
      f = new l({
        data: s,
        label: `attribute-mesh-uvs`,
        shrinkToFit: u,
        usage: o.VERTEX | o.COPY_DST
      }),
      p = new l({
        data: c,
        label: `index-mesh-buffer`,
        shrinkToFit: u,
        usage: o.INDEX | o.COPY_DST
      });
    super({
      attributes: {
        aPosition: {
          buffer: d,
          format: `float32x2`,
          stride: 8,
          offset: 0
        },
        aUV: {
          buffer: f,
          format: `float32x2`,
          stride: 8,
          offset: 0
        }
      },
      indexBuffer: p,
      topology: n.topology
    }), this.batchMode = `auto`
  }
  get positions() {
    return this.attributes.aPosition.buffer.data
  }
  set positions(e) {
    this.attributes.aPosition.buffer.data = e
  }
  get uvs() {
    return this.attributes.aUV.buffer.data
  }
  set uvs(e) {
    this.attributes.aUV.buffer.data = e
  }
  get indices() {
    return this.indexBuffer.data
  }
  set indices(e) {
    this.indexBuffer.data = e
  }
};
_.defaultOptions = {
  topology: `triangle-list`,
  shrinkBuffersToFit: !1
};
var v = _,
  y = class {
    constructor() {
      this.batcherName = `default`, this.packAsQuad = !1, this.indexOffset = 0, this.attributeOffset = 0, this.roundPixels = 0, this._batcher = null, this._batch = null, this._textureMatrixUpdateId = -1, this._uvUpdateId = -1
    }
    get blendMode() {
      return this.renderable.groupBlendMode
    }
    get topology() {
      return this._topology || this.geometry.topology
    }
    set topology(e) {
      this._topology = e
    }
    reset() {
      this.renderable = null, this.texture = null, this._batcher = null, this._batch = null, this.geometry = null, this._uvUpdateId = -1, this._textureMatrixUpdateId = -1
    }
    setTexture(e) {
      this.texture !== e && (this.texture = e, this._textureMatrixUpdateId = -1)
    }
    get uvs() {
      let e = this.geometry.getBuffer(`aUV`),
        t = e.data,
        n = t,
        r = this.texture.textureMatrix;
      return r.isSimple || (n = this._transformedUvs, (this._textureMatrixUpdateId !== r._updateID || this._uvUpdateId !== e._updateID) && ((!n || n.length < t.length) && (n = this._transformedUvs = new Float32Array(t.length)), this._textureMatrixUpdateId = r._updateID, this._uvUpdateId = e._updateID, r.multiplyUvs(t, n))), n
    }
    get positions() {
      return this.geometry.positions
    }
    get indices() {
      return this.geometry.indices
    }
    get color() {
      return this.renderable.groupColorAlpha
    }
    get groupTransform() {
      return this.renderable.groupTransform
    }
    get attributeSize() {
      return this.geometry.positions.length / 2
    }
    get indexSize() {
      return this.geometry.indices.length
    }
  },
  b = class {
    destroy() {}
  },
  x = class {
    constructor(t, n) {
      this.localUniforms = new s({
        uTransformMatrix: {
          value: new e,
          type: `mat3x3<f32>`
        },
        uColor: {
          value: new Float32Array([1, 1, 1, 1]),
          type: `vec4<f32>`
        },
        uRound: {
          value: 0,
          type: `f32`
        }
      }), this.localUniformsBindGroup = new a({
        0: this.localUniforms
      }), this.renderer = t, this._adaptor = n, this._adaptor.init()
    }
    validateRenderable(e) {
      let t = this._getMeshData(e),
        n = t.batched,
        r = e.batched;
      if (t.batched = r, n !== r) return !0;
      if (r) {
        let n = e._geometry;
        if (n.indices.length !== t.indexSize || n.positions.length !== t.vertexSize) return t.indexSize = n.indices.length, t.vertexSize = n.positions.length, !0;
        let r = this._getBatchableMesh(e);
        return r.texture.uid !== e._texture.uid && (r._textureMatrixUpdateId = -1), !r._batcher.checkAndUpdateTexture(r, e._texture)
      }
      return !1
    }
    addRenderable(e, t) {
      let n = this.renderer.renderPipes.batch,
        r = this._getMeshData(e);
      if (e.didViewUpdate && (r.indexSize = e._geometry.indices?.length, r.vertexSize = e._geometry.positions?.length), r.batched) {
        let r = this._getBatchableMesh(e);
        r.setTexture(e._texture), r.geometry = e._geometry, n.addToBatch(r, t)
      } else n.break(t), t.add(e)
    }
    updateRenderable(e) {
      if (e.batched) {
        let t = this._getBatchableMesh(e);
        t.setTexture(e._texture), t.geometry = e._geometry, t._batcher.updateElement(t)
      }
    }
    execute(e) {
      if (!e.isRenderable) return;
      e.state.blend && (e.state.blendMode = h(e.groupBlendMode, e.texture._source));
      let t = this.localUniforms;
      t.uniforms.uTransformMatrix = e.groupTransform, t.uniforms.uRound = this.renderer._roundPixels | e._roundPixels, t.update(), m(e.groupColorAlpha, t.uniforms.uColor, 0), this._adaptor.execute(this, e)
    }
    _getMeshData(e) {
      var t, n;
      return (t = e._gpuData)[n = this.renderer.uid] || (t[n] = new b), e._gpuData[this.renderer.uid].meshData || this._initMeshData(e)
    }
    _initMeshData(e) {
      return e._gpuData[this.renderer.uid].meshData = {
        batched: e.batched,
        indexSize: 0,
        vertexSize: 0
      }, e._gpuData[this.renderer.uid].meshData
    }
    _getBatchableMesh(e) {
      var t, n;
      return (t = e._gpuData)[n = this.renderer.uid] || (t[n] = new b), e._gpuData[this.renderer.uid].batchableMesh || this._initBatchableMesh(e)
    }
    _initBatchableMesh(e) {
      let t = new y;
      return t.renderable = e, t.setTexture(e._texture), t.transform = e.groupTransform, t.roundPixels = this.renderer._roundPixels | e._roundPixels, e._gpuData[this.renderer.uid].batchableMesh = t, t
    }
    destroy() {
      this.localUniforms = null, this.localUniformsBindGroup = null, this._adaptor.destroy(), this._adaptor = null, this.renderer = null
    }
  };
x.extension = {
  type: [t.WebGLPipes, t.WebGPUPipes],
  name: `mesh`
}, n.add(x);
var S = class extends f {
  constructor(...e) {
    let t = e[0];
    t instanceof c && (r(i, `Mesh: use new Mesh({ geometry, shader }) instead`), t = {
      geometry: t,
      shader: e[1]
    }, e[3] && (r(i, `Mesh: drawMode argument has been removed, use geometry.topology instead`), t.geometry.topology = e[3]));
    let {
      geometry: n,
      shader: a,
      texture: o,
      roundPixels: s,
      state: l,
      ...d
    } = t;
    super({
      label: `Mesh`,
      ...d
    }), this.renderPipeId = `mesh`, this._shader = null, this.allowChildren = !1, this.shader = a ?? null, this.texture = o ?? a?.texture ?? u.WHITE, this.state = l ?? p.for2d(), this._geometry = n, this._geometry.on(`update`, this.onViewUpdate, this), this.roundPixels = s ?? !1
  }
  get material() {
    return r(i, `mesh.material property has been removed, use mesh.shader instead`), this._shader
  }
  set shader(e) {
    this._shader !== e && (this._shader = e, this.onViewUpdate())
  }
  get shader() {
    return this._shader
  }
  set geometry(e) {
    this._geometry !== e && (this._geometry?.off(`update`, this.onViewUpdate, this), e.on(`update`, this.onViewUpdate, this), this._geometry = e, this.onViewUpdate())
  }
  get geometry() {
    return this._geometry
  }
  set texture(e) {
    e ||= u.EMPTY;
    let t = this._texture;
    t !== e && (t && t.dynamic && t.off(`update`, this.onViewUpdate, this), e.dynamic && e.on(`update`, this.onViewUpdate, this), this.shader && (this.shader.texture = e), this._texture = e, this.onViewUpdate())
  }
  get texture() {
    return this._texture
  }
  get batched() {
    return this._shader || this.state.data & 12 ? !1 : this._geometry instanceof v ? this._geometry.batchMode === `auto` ? this._geometry.positions.length / 2 <= 100 : this._geometry.batchMode === `batch` : !1
  }
  get bounds() {
    return this._geometry.bounds
  }
  updateBounds() {
    this._bounds = this._geometry.bounds
  }
  containsPoint(e) {
    let {
      x: t,
      y: n
    } = e;
    if (!this.bounds.containsPoint(t, n)) return !1;
    let r = this.geometry.getBuffer(`aPosition`).data,
      i = this.geometry.topology === `triangle-strip` ? 3 : 1;
    if (this.geometry.getIndex()) {
      let e = this.geometry.getIndex().data,
        a = e.length;
      for (let o = 0; o + 2 < a; o += i) {
        let i = e[o] * 2,
          a = e[o + 1] * 2,
          s = e[o + 2] * 2;
        if (g(t, n, r[i], r[i + 1], r[a], r[a + 1], r[s], r[s + 1])) return !0
      }
    } else {
      let e = r.length / 2;
      for (let a = 0; a + 2 < e; a += i) {
        let e = a * 2,
          i = (a + 1) * 2,
          o = (a + 2) * 2;
        if (g(t, n, r[e], r[e + 1], r[i], r[i + 1], r[o], r[o + 1])) return !0
      }
    }
    return !1
  }
  destroy(e) {
    if (super.destroy(e), typeof e == `boolean` ? e : e?.texture) {
      let t = typeof e == `boolean` ? e : e?.textureSource;
      this._texture.destroy(t)
    }
    this._geometry?.off(`update`, this.onViewUpdate, this), this._texture = null, this._geometry = null, this._shader = null
  }
};

function C(e) {
  return e.alcance === void 0 ? e.familia === `proyectil` ? 300 : 0 : e.alcance
}

function w(e, t, n, r) {
  if (d(e, n) <= r) return {
    pos: n,
    agotado: !1
  };
  let i = {
      x: n.x - t.x,
      z: n.z - t.z
    },
    a = {
      x: t.x - e.x,
      z: t.z - e.z
    },
    o = i.x * i.x + i.z * i.z,
    s = 2 * (a.x * i.x + a.z * i.z),
    c = a.x * a.x + a.z * a.z - r * r,
    l = s * s - 4 * o * c,
    u = o === 0 || l < 0 ? 0 : Math.min(1, Math.max(0, (-s + Math.sqrt(l)) / (2 * o)));
  return {
    pos: {
      x: t.x + i.x * u,
      z: t.z + i.z * u
    },
    agotado: !0
  }
}

function T(e, t, n) {
  let r = d(e, t);
  return r < 1e-6 ? n : {
    x: (t.x - e.x) / r,
    z: (t.z - e.z) / r
  }
}

function E(e, t, n, r, i) {
  if (!(n >= 0) || ![e.x, e.z, t.x, t.z, i.x, i.z].every(Number.isFinite)) return !1;
  let a = i.x - e.x,
    o = i.z - e.z,
    s = a * t.x + o * t.z,
    c = a * -t.z + o * t.x,
    l = Math.max(0, Math.min(n, s));
  return Math.hypot(s - l, c) <= r(l)
}
var D = `#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aUV;
}
`,
  O = `
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec2 hash2(vec2 p) {
  return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cut(float th, float x) {
  float w = fwidth(x) * 0.75 + 1e-4;
  return smoothstep(th - w, th + w, x);
}
`,
  k = `
float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 1.7) * 0.28 + noise(p * 4.1 + 5.3) * 0.15 + noise(p * 8.3 + 2.1) * 0.07;
}
`,
  A = `
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.3 + noise(p * 4.3 + 9.1) * 0.15;
}
`,
  j = `
float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.07 + vec2(7.3, 1.7)) + 0.15 * noise(p * 4.31 + vec2(3.1, 5.9));
}
`,
  M = `
float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 1.7) * 0.3 + noise(p * 4.1 + 5.3) * 0.2;
}
`,
  N = `
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.07 + 3.7) * 0.3 + noise(p * 4.3 + 9.1) * 0.15;
}
`,
  P = `
float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 3.7) * 0.27 + noise(p * 4.1 + 9.1) * 0.15 + noise(p * 8.3 + 1.3) * 0.08;
}
`,
  F = `
float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.07 + 3.1) * 0.27 + noise(p * 4.13 + 7.7) * 0.15 + noise(p * 8.3 + 1.3) * 0.08;
}
`,
  I = `
float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 1.7) * 0.27 + noise(p * 4.1 + 5.3) * 0.15 + noise(p * 8.2 + 2.9) * 0.08;
}
`,
  L = null;

function R() {
  return L ||= {
    glow: z(128, B(0, 1)),
    disc: z(128, B(.55, 1)),
    ring: z(128, V(.36, .5)),
    spark: z(64, H()),
    puff: z(96, U()),
    streak: z(96, W()),
    rock: z(32, G()),
    drop: z(48, K()),
    heart: z(32, Q()),
    bag: z(64, Fb())
  }, L
}

function z(e, t) {
  let n = document.createElement(`canvas`);
  n.width = e, n.height = e;
  let r = n.getContext(`2d`);
  if (!r) throw Error(`Sin contexto 2D para generar texturas de efectos`);
  t(r, e);
  let i = u.from(n);
  return i.source.scaleMode = `linear`, i
}

function B(e, t) {
  return (n, r) => {
    let i = r / 2,
      a = n.createRadialGradient(i, i, 0, i, i, i * t);
    a.addColorStop(0, `rgba(255,255,255,1)`), a.addColorStop(Math.min(.999, e), `rgba(255,255,255,1)`), a.addColorStop(1, `rgba(255,255,255,0)`), n.fillStyle = a, n.fillRect(0, 0, r, r)
  }
}

function V(e, t) {
  return (n, r) => {
    let i = r / 2,
      a = (e + t) / 2,
      o = n.createRadialGradient(i, i, 0, i, i, i);
    o.addColorStop(e, `rgba(255,255,255,0)`), o.addColorStop(a, `rgba(255,255,255,1)`), o.addColorStop(t, `rgba(255,255,255,0)`), n.fillStyle = o, n.fillRect(0, 0, r, r)
  }
}

function H() {
  return (e, t) => {
    let n = t / 2;
    e.translate(n, n);
    let r = e.createRadialGradient(0, 0, 0, 0, 0, n);
    r.addColorStop(0, `rgba(255,255,255,1)`), r.addColorStop(.25, `rgba(255,255,255,0.9)`), r.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = r, e.beginPath();
    for (let t = 0; t < 4; t++) e.moveTo(0, 0), e.lineTo(n * .18, n * .18), e.lineTo(n, 0), e.lineTo(n * .18, -n * .18), e.closePath(), e.rotate(Math.PI / 2);
    e.fill(), e.beginPath(), e.arc(0, 0, n * .22, 0, Math.PI * 2), e.fill()
  }
}

function U() {
  return (e, t) => {
    let n = t / 2;
    for (let [r, i, a] of [
        [0, 0, .55],
        [-.3, .1, .4],
        [.32, .05, .42],
        [.05, -.3, .38],
        [-.1, .3, .36]
      ]) {
      let o = n + r * n,
        s = n + i * n,
        c = e.createRadialGradient(o, s, 0, o, s, n * a);
      c.addColorStop(0, `rgba(255,255,255,0.9)`), c.addColorStop(.6, `rgba(255,255,255,0.45)`), c.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = c, e.fillRect(0, 0, t, t)
    }
  }
}

function W() {
  return (e, t) => {
    let n = t / 2,
      r = e.createLinearGradient(0, n, t, n);
    r.addColorStop(0, `rgba(255,255,255,0)`), r.addColorStop(.5, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = r, e.beginPath(), e.ellipse(n, n, n, n * .14, 0, 0, Math.PI * 2), e.fill()
  }
}

function G() {
  return (e, t) => {
    let n = t / 2,
      r = [];
    for (let e = 0; e < 7; e++) {
      let t = e / 7 * Math.PI * 2,
        i = n * (.55 + .4 * Math.abs(Math.sin(e * 2.7 + .4)));
      r.push([n + Math.cos(t) * i, n + Math.sin(t) * i])
    }
    e.beginPath(), r.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n)), e.closePath(), e.fillStyle = `rgba(255,255,255,1)`, e.fill(), e.beginPath(), r.slice(3, 7).forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n)), e.lineTo(n, n), e.closePath(), e.fillStyle = `rgba(255,255,255,0.65)`, e.globalCompositeOperation = `destination-out`, e.fill(), e.globalCompositeOperation = `source-over`
  }
}

function K() {
  return (e, t) => {
    let n = t / 2,
      r = e.createRadialGradient(n * .8, n * .7, n * .1, n, n, n * .95);
    r.addColorStop(0, `rgba(190,228,255,0.95)`), r.addColorStop(.55, `rgba(90,165,235,0.9)`), r.addColorStop(.9, `rgba(30,95,180,0.95)`), r.addColorStop(1, `rgba(30,95,180,0)`), e.fillStyle = r, e.beginPath(), e.arc(n, n, n * .95, 0, Math.PI * 2), e.fill();
    let i = e.createRadialGradient(n * .7, n * .62, 0, n * .7, n * .62, n * .32);
    i.addColorStop(0, `rgba(255,255,255,1)`), i.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = i, e.fillRect(0, 0, t, t)
  }
}

function Q() {
  return (e, t) => {
    let n = t / 2;
    e.fillStyle = `rgba(255,255,255,1)`, e.beginPath(), e.moveTo(n, t * .86), e.bezierCurveTo(t * .08, t * .58, t * .06, t * .28, t * .28, t * .2), e.bezierCurveTo(t * .4, t * .14, t * .48, t * .22, n, t * .34), e.bezierCurveTo(t * .52, t * .22, t * .6, t * .14, t * .72, t * .2), e.bezierCurveTo(t * .94, t * .28, t * .92, t * .58, n, t * .86), e.fill()
  }
}

function Fb() {
  return (e, t) => {
    let n = t / 2;
    e.fillStyle = `#5c3317`, e.beginPath(), e.ellipse(n, t * .64, t * .3, t * .26, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = `#3d2412`, e.fillRect(n - t * .07, t * .3, t * .14, t * .14), e.beginPath(), e.ellipse(n - t * .13, t * .3, t * .1, t * .055, -.5, 0, Math.PI * 2), e.ellipse(n + t * .13, t * .3, t * .1, t * .055, .5, 0, Math.PI * 2), e.arc(n, t * .3, t * .045, 0, Math.PI * 2), e.fill(), e.fillStyle = `#e2b340`, e.beginPath(), e.arc(n, t * .66, t * .12, 0, Math.PI * 2), e.fill(), e.fillStyle = `#3d2412`, e.font = `bold ${Math.round(t*.16)}px sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`$`, n, t * .68)
  }
}
export {
  v as _, j as a, I as c, D as d, C as f, S as g, w as h, N as i, P as l, E as m, A as n, k as o, T as p, M as r, F as s, R as t, O as u
};
