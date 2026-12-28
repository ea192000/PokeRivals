import { Kc } from "/js/game/fence-hit.js";
import { aa, oa, sa } from "/js/game/map-at-time.js";
import { childrenTick, childRepeats } from "/js/game/parental-child.js";
import "/js/game/dynamax-barrier.js";
import { shadowTexture } from "/js/game/dotted-shadow.js";
import { Y as rr } from "/js/arenas/common/pair-colors.js";
import { w as Gn, C as nr, x as throwZone } from "/js/game/shape-anchor.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/engine/web-gpu-renderer.js", "js/engine/canvas-pool.js", "js/engine/filter.js", "js/engine/render-target-system.js", "js/engine/gc-managed-hash.js", "js/engine/get-texture-batch-bind-group.js", "js/engine/get-texel-range-rects.js", "js/engine/web-gl-renderer.js", "js/engine/canvas-renderer.js", "js/engine/canvas-utils.js", "js/engine/graphics-context.js"]))) => i.map(i => d[i]);
import {
  D as e,
  G as t,
  K as n,
  N as r,
  O as i,
  P as a,
  S as o,
  d as s,
  f as c,
  h as l,
  i as u,
  l as d,
  n as f,
  r as p,
  u as m,
  w as h
} from "/js/engine/canvas-pool.js";
import {
  A as g,
  C as _,
  D as v,
  E as ee,
  M as te,
  O as ne,
  S as re,
  T as ie,
  b as ae,
  j as oe,
  k as se,
  l as ce,
  s as le,
  u as ue,
  v as de
} from "/js/game/trainers.js";
import {
  $a as y,
  $i as fe,
  Ba as pe,
  Bi as me,
  Fi as he,
  Ga as ge,
  Gi as _e,
  Ha as ve,
  Ii as ye,
  Ka as be,
  La as xe,
  Li as Se,
  Ma as Ce,
  Oa as we,
  Ra as Te,
  Ri as b,
  Ua as Ee,
  Va as De,
  Xi as Oe,
  Za as ke,
  _o as Ae,
  ao as je,
  bo as Me,
  i as Ne,
  io as Pe,
  ja as x,
  ka as Fe,
  no as Ie,
  o as Le,
  qa as Re,
  qi as ze,
  s as Be,
  so as Ve,
  uo as S,
  Wa as $h,
  xa as He,
  za as Ue,
  zi as C,
  prPuntoEnForma
} from "/js/rules/regions.js";
import {
  C as We,
  b as Ge,
  o as Ke,
  p as qe,
  s as Je,
  v as Ye,
  tieneFamiliaCd
} from "/js/game/catalog.js";
import {
  r as Xe
} from "/js/game/names.js";
import {
  a as Ze,
  c as Qe,
  f as $e,
  g as et,
  h as tt,
  i as nt,
  l as rt,
  m as it,
  o as at,
  p as ot,
  r as st,
  s as ct,
  u as lt
} from "/js/game/team.js";
import {
  Cn as ut,
  Ct as dt,
  D as w,
  Gt as ft,
  Jt as pt,
  Kt as mt,
  L as ht,
  Ln as gt,
  Mt as _t,
  Nt as vt,
  Pt as yt,
  Q as bt,
  Sn as xt,
  Wt as St,
  X as Ct,
  $ as rivalsOf,
  Z as wt,
  _n as T,
  duracionSalto,
  RETIRADA_ALTURA,
  at as Tt,
  c as E,
  et as Dt,
  fn as Ot,
  gn as kt,
  gt as At,
  hn as jt,
  jn as Mt,
  kt as Nt,
  l as Pt,
  mn as Ft,
  mt as It,
  n as Lt,
  nt as Rt,
  o as zt,
  pn as Bt,
  pt as Vt,
  s as Ht,
  t as D,
  tt as Ut,
  vn as Wt,
  vt as Gt,
  w as Kt,
  yn as qt,
  yt as O,
  z as Jt,
  prGolpeAlcanza,
  prFaseHorario
} from "/js/game/curves.js";
import {
  a as Yt,
  i as Xt,
  l as k,
  s as A,
  t as Zt
} from "/js/engine/filter.js";
import {
  dibujar as dibujarClima,
  fraccionCura,
  limpiarFx as limpiarFxClima
} from "/js/effects/weather.js";
import {
  i as Qt,
  m as $t,
  p as en
} from "/js/engine/render-target-system.js";
import {
  g as tn
} from "/js/engine/gc-managed-hash.js";
import {
  _ as nn,
  f as rn,
  g as an,
  p as on,
  t as j,
  u as sn
} from "/js/game/textures.js";
import {
  t as cn
} from "/js/engine/default-filter.vert.js";
import {
  n as M
} from "/js/engine/canvas-renderer.js";
import {
  n as ln,
  o as un,
  s as dn
} from "/js/engine/get-texel-range-rects.js";
import {
  t as fn
} from "/js/engine/text.js";
import {
  a as pn,
  c as mn,
  d as hn,
  i as gn,
  l as _n,
  n as vn,
  o as yn,
  r as bn,
  s as xn,
  u as Sn
} from "/js/engine/web-gl-renderer.js";
import {
  n as Cn,
  r as wn
} from "/js/engine/web-gpu-renderer.js";
import {
  o as Tn
} from "/js/game/release.js";
import {
  Bt as N,
  Ft as En,
  _t as Dn,
  dt as On,
  ft as kn,
  gt as An,
  ht as jn,
  mt as Mn,
  pt as Nn,
  y as Pn,
  prKeyCampo,
  preloadTrainerSheets,
  preloadPictures,
  zt as Fn
} from "/js/game/index.js";
import {
  t as In
} from "/js/game/indicator-shapes.js";
import {
  D as Ln,
  It as Rn
} from "/js/rules/rules.js";
import {
  c as prColorTipo,
  n as zn,
  t as Bn
} from "/js/game/charge-aura.js";
import {
  A as Vn,
  D as Hn,
  E as Un,
  F as Wn,
  M as Kn,
  N as qn,
  O as Jn,
  P as Yn,
  R as Xn,
  S as Zn,
  T as Qn,
  h as er,
  j as tr,
  w as P,
  z as ir
} from "/js/game/layers.js";
import {
  t as F
} from "/js/game/battle-events.js";
import {
  o as ar
} from "/js/game/teleport-shared.js";
import {
  n as or
} from "/js/game/combos.js";
import {
  n as sr
} from "/js/game/visual-random.js";
import {
  n as cr
} from "/js/game/pixels.js";
import {
  a as lr,
  c as ur,
  f as dr,
  n as fr,
  r as pr,
  u as mr
} from "/js/game/ice-shapes.js";
import {
  t as hr
} from "/js/game/ice-block.js";
import {
  a as gr,
  i as _r,
  o as vr,
  t as yr
} from "/js/game/ice-shards.js";
import {
  n as br,
  t as xr
} from "/js/game/paralysis.js";
import {
  c as Sr,
  l as Cr,
  t as wr,
  u as Tr
} from "/js/game/toxic-fx.js";
import {
  t as Er
} from "/js/engine/tinted-sprite.js";
import {
  n as Or
} from "/js/game/stat-boost.js";
import {
  n as kr
} from "/js/game/taunted.js";
import {
  n as Ar
} from "/js/game/electric-arcs.js";
var jr;

function Mr(e) {
  return jr === void 0 && (jr = (() => {
    let t = {
      stencil: !0,
      failIfMajorPerformanceCaveat: e ?? $t.defaultOptions.failIfMajorPerformanceCaveat
    };
    try {
      if (!l.get().getWebGLRenderingContext()) return !1;
      let e = l.get().createCanvas().getContext(`webgl`, t),
        n = !!e?.getContextAttributes()?.stencil;
      if (e) {
        let t = e.getExtension(`WEBGL_lose_context`);
        t && t.loseContext()
      }
      return e = null, n
    } catch {
      return !1
    }
  })()), jr
}
var Nr;
async function Pr(e = {}) {
  return Nr === void 0 && (Nr = await (async () => {
    let t = l.get().getNavigator().gpu;
    if (!t) return !1;
    try {
      return await (await t.requestAdapter(e)).requestDevice(), !0
    } catch {
      return !1
    }
  })()), Nr
}
var Fr = [`webgl`, `webgpu`, `canvas`];
async function Ir(e) {
  let t = [];
  e.preference ? Array.isArray(e.preference) ? t = e.preference.slice() : (t.push(e.preference), Fr.forEach(n => {
    n !== e.preference && t.push(n)
  })) : t = Fr.slice();
  let n, r = {};
  for (let i = 0; i < t.length; i++) {
    let a = t[i];
    if (a === `webgpu` && await Pr()) {
      let {
        WebGPURenderer: t
      } = await Je(async () => {
        let {
          WebGPURenderer: e
        } = await import(`/js/engine/web-gpu-renderer.js`).then(e => e.t);
        return {
          WebGPURenderer: e
        }
      }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]));
      n = t, r = {
        ...e,
        ...e.webgpu
      };
      break
    }
    if (a === `webgl` && Mr(e.failIfMajorPerformanceCaveat ?? $t.defaultOptions.failIfMajorPerformanceCaveat)) {
      let {
        WebGLRenderer: t
      } = await Je(async () => {
        let {
          WebGLRenderer: e
        } = await import(`/js/engine/web-gl-renderer.js`).then(e => e.t);
        return {
          WebGLRenderer: e
        }
      }, __vite__mapDeps([7, 1, 2, 3, 4, 6]));
      n = t, r = {
        ...e,
        ...e.webgl
      };
      break
    }
    if (a === `canvas`) {
      let {
        CanvasRenderer: t
      } = await Je(async () => {
        let {
          CanvasRenderer: e
        } = await import(`/js/engine/canvas-renderer.js`).then(e => e.t);
        return {
          CanvasRenderer: e
        }
      }, __vite__mapDeps([8, 1, 2, 9, 3, 4, 10, 5]));
      n = t, r = {
        ...e,
        ...e.canvasOptions
      };
      break
    }
  }
  if (delete r.webgpu, delete r.webgl, delete r.canvasOptions, !n) throw Error(`No available renderer for the current environment`);
  let i = new n;
  return await i.init(r), i
}
var Lr = class {
  static init(e) {
    Object.defineProperty(this, "resizeTo", {
      configurable: !0,
      set(e) {
        globalThis.removeEventListener(`resize`, this.queueResize), this._resizeTo = e, e && (globalThis.addEventListener(`resize`, this.queueResize), this.resize())
      },
      get() {
        return this._resizeTo
      }
    }), this.queueResize = () => {
      this._resizeTo && (this._cancelResize(), this._resizeId = requestAnimationFrame(() => this.resize()))
    }, this._cancelResize = () => {
      this._resizeId &&= (cancelAnimationFrame(this._resizeId), null)
    }, this.resize = () => {
      if (!this._resizeTo) return;
      this._cancelResize();
      let e, t;
      if (this._resizeTo === globalThis.window) e = globalThis.innerWidth, t = globalThis.innerHeight;
      else {
        let {
          clientWidth: n,
          clientHeight: r
        } = this._resizeTo;
        e = n, t = r
      }
      this.renderer.resize(e, t), this.render()
    }, this._resizeId = null, this._resizeTo = null, this.resizeTo = e.resizeTo || null
  }
  static destroy() {
    globalThis.removeEventListener(`resize`, this.queueResize), this._cancelResize(), this._cancelResize = null, this.queueResize = null, this.resizeTo = null, this.resize = null
  }
};
Lr.extension = t.Application;
var Rr = class {
  static init(e) {
    e = Object.assign({
      autoStart: !0,
      sharedTicker: !1
    }, e), Object.defineProperty(this, "ticker", {
      configurable: !0,
      set(e) {
        this._ticker && this._ticker.remove(this.render, this), this._ticker = e, e && e.add(this.render, this, Yt.LOW)
      },
      get() {
        return this._ticker
      }
    }), this.stop = () => {
      this._ticker.stop()
    }, this.start = () => {
      this._ticker.start()
    }, this._ticker = null, this.ticker = e.sharedTicker ? Xt.shared : new Xt, e.autoStart && this.start()
  }
  static destroy() {
    if (this._ticker) {
      let e = this._ticker;
      this.ticker = null, e.destroy()
    }
  }
};
Rr.extension = t.Application, n.add(Lr), n.add(Rr);
var zr = class e {
  constructor(...e) {
    this.stage = new k, e[0] !== void 0 && r(a, `Application constructor options are deprecated, please use Application.init() instead.`)
  }
  async init(t) {
    t = {
      ...t
    }, this.stage ||= new k, this.renderer = await Ir(t), e._plugins.forEach(e => {
      e.init.call(this, t)
    })
  }
  render() {
    this.renderer.render({
      container: this.stage
    })
  }
  get canvas() {
    return this.renderer.canvas
  }
  get view() {
    return r(a, `Application.view is deprecated, please use Application.canvas instead.`), this.renderer.canvas
  }
  get screen() {
    return this.renderer.screen
  }
  get domContainerRoot() {
    return this.renderer.renderPipes.dom?._domElement
  }
  destroy(t = !1, n = !1) {
    let r = e._plugins.slice(0);
    r.reverse(), r.forEach(e => {
      e.destroy.call(this)
    }), this.stage.destroy(n), this.stage = null, this.renderer.destroy(t), this.renderer = null
  }
};
zr._plugins = [];
var Br = zr;
n.handleByList(t.Application, Br._plugins), n.add(en);
var Vr = `
in vec2 vTextureCoord;
in vec4 vColor;

out vec4 finalColor;

uniform float uColorMatrix[20];
uniform float uAlpha;

uniform sampler2D uTexture;

float rand(vec2 co)
{
    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main()
{
    vec4 color = texture(uTexture, vTextureCoord);
    float randomValue = rand(gl_FragCoord.xy * 0.2);
    float diff = (randomValue - 0.5) *  0.5;

    if (uAlpha == 0.0) {
        finalColor = color;
        return;
    }

    if (color.a > 0.0) {
        color.rgb /= color.a;
    }

    vec4 result;

    result.r = (uColorMatrix[0] * color.r);
        result.r += (uColorMatrix[1] * color.g);
        result.r += (uColorMatrix[2] * color.b);
        result.r += (uColorMatrix[3] * color.a);
        result.r += uColorMatrix[4];

    result.g = (uColorMatrix[5] * color.r);
        result.g += (uColorMatrix[6] * color.g);
        result.g += (uColorMatrix[7] * color.b);
        result.g += (uColorMatrix[8] * color.a);
        result.g += uColorMatrix[9];

    result.b = (uColorMatrix[10] * color.r);
       result.b += (uColorMatrix[11] * color.g);
       result.b += (uColorMatrix[12] * color.b);
       result.b += (uColorMatrix[13] * color.a);
       result.b += uColorMatrix[14];

    result.a = (uColorMatrix[15] * color.r);
       result.a += (uColorMatrix[16] * color.g);
       result.a += (uColorMatrix[17] * color.b);
       result.a += (uColorMatrix[18] * color.a);
       result.a += uColorMatrix[19];

    vec3 rgb = mix(color.rgb, result.rgb, uAlpha);

    // Premultiply alpha again.
    rgb *= result.a;

    finalColor = vec4(rgb, result.a);
}
`,
  Hr = `struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct ColorMatrixUniforms {
  uColorMatrix:array<vec4<f32>, 5>,
  uAlpha:f32,
};


@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;
@group(1) @binding(0) var<uniform> colorMatrixUniforms : ColorMatrixUniforms;


struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
  };
  
fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition),
  );
}


@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
) -> @location(0) vec4<f32> {


  var c = textureSample(uTexture, uSampler, uv);
  
  if (colorMatrixUniforms.uAlpha == 0.0) {
    return c;
  }

 
    // Un-premultiply alpha before applying the color matrix. See issue #3539.
    if (c.a > 0.0) {
      c.r /= c.a;
      c.g /= c.a;
      c.b /= c.a;
    }

    var cm = colorMatrixUniforms.uColorMatrix;


    var result = vec4<f32>(0.);

    result.r = (cm[0][0] * c.r);
    result.r += (cm[0][1] * c.g);
    result.r += (cm[0][2] * c.b);
    result.r += (cm[0][3] * c.a);
    result.r += cm[1][0];

    result.g = (cm[1][1] * c.r);
    result.g += (cm[1][2] * c.g);
    result.g += (cm[1][3] * c.b);
    result.g += (cm[2][0] * c.a);
    result.g += cm[2][1];

    result.b = (cm[2][2] * c.r);
    result.b += (cm[2][3] * c.g);
    result.b += (cm[3][0] * c.b);
    result.b += (cm[3][1] * c.a);
    result.b += cm[3][2];

    result.a = (cm[3][3] * c.r);
    result.a += (cm[4][0] * c.g);
    result.a += (cm[4][1] * c.b);
    result.a += (cm[4][2] * c.a);
    result.a += cm[4][3];

    var rgb = mix(c.rgb, result.rgb, colorMatrixUniforms.uAlpha);

    rgb.r *= result.a;
    rgb.g *= result.a;
    rgb.b *= result.a;

    return vec4(rgb, result.a);
}`,
  Ur = class extends Zt {
    constructor(e = {}) {
      let t = new d({
          uColorMatrix: {
            value: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
            type: `f32`,
            size: 20
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }),
        n = m.from({
          vertex: {
            source: Hr,
            entryPoint: `mainVertex`
          },
          fragment: {
            source: Hr,
            entryPoint: `mainFragment`
          }
        }),
        r = c.from({
          vertex: cn,
          fragment: Vr,
          name: `color-matrix-filter`
        });
      super({
        ...e,
        gpuProgram: n,
        glProgram: r,
        resources: {
          colorMatrixUniforms: t
        }
      }), this.alpha = 1
    }
    _loadMatrix(e, t = !1) {
      if (t) {
        let t = [...e];
        this._multiply(t, this.matrix, e), this.resources.colorMatrixUniforms.uniforms.uColorMatrix = t
      } else this.resources.colorMatrixUniforms.uniforms.uColorMatrix = e;
      this.resources.colorMatrixUniforms.update()
    }
    _multiply(e, t, n) {
      return e[0] = t[0] * n[0] + t[1] * n[5] + t[2] * n[10] + t[3] * n[15], e[1] = t[0] * n[1] + t[1] * n[6] + t[2] * n[11] + t[3] * n[16], e[2] = t[0] * n[2] + t[1] * n[7] + t[2] * n[12] + t[3] * n[17], e[3] = t[0] * n[3] + t[1] * n[8] + t[2] * n[13] + t[3] * n[18], e[4] = t[0] * n[4] + t[1] * n[9] + t[2] * n[14] + t[3] * n[19] + t[4], e[5] = t[5] * n[0] + t[6] * n[5] + t[7] * n[10] + t[8] * n[15], e[6] = t[5] * n[1] + t[6] * n[6] + t[7] * n[11] + t[8] * n[16], e[7] = t[5] * n[2] + t[6] * n[7] + t[7] * n[12] + t[8] * n[17], e[8] = t[5] * n[3] + t[6] * n[8] + t[7] * n[13] + t[8] * n[18], e[9] = t[5] * n[4] + t[6] * n[9] + t[7] * n[14] + t[8] * n[19] + t[9], e[10] = t[10] * n[0] + t[11] * n[5] + t[12] * n[10] + t[13] * n[15], e[11] = t[10] * n[1] + t[11] * n[6] + t[12] * n[11] + t[13] * n[16], e[12] = t[10] * n[2] + t[11] * n[7] + t[12] * n[12] + t[13] * n[17], e[13] = t[10] * n[3] + t[11] * n[8] + t[12] * n[13] + t[13] * n[18], e[14] = t[10] * n[4] + t[11] * n[9] + t[12] * n[14] + t[13] * n[19] + t[14], e[15] = t[15] * n[0] + t[16] * n[5] + t[17] * n[10] + t[18] * n[15], e[16] = t[15] * n[1] + t[16] * n[6] + t[17] * n[11] + t[18] * n[16], e[17] = t[15] * n[2] + t[16] * n[7] + t[17] * n[12] + t[18] * n[17], e[18] = t[15] * n[3] + t[16] * n[8] + t[17] * n[13] + t[18] * n[18], e[19] = t[15] * n[4] + t[16] * n[9] + t[17] * n[14] + t[18] * n[19] + t[19], e
    }
    brightness(e, t) {
      let n = [e, 0, 0, 0, 0, 0, e, 0, 0, 0, 0, 0, e, 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(n, t)
    }
    tint(e, t) {
      let [n, r, i] = o.shared.setValue(e).toArray(), a = [n, 0, 0, 0, 0, 0, r, 0, 0, 0, 0, 0, i, 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(a, t)
    }
    greyscale(e, t) {
      let n = [e, e, e, 0, 0, e, e, e, 0, 0, e, e, e, 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(n, t)
    }
    grayscale(e, t) {
      this.greyscale(e, t)
    }
    blackAndWhite(e) {
      this._loadMatrix([.3, .6, .1, 0, 0, .3, .6, .1, 0, 0, .3, .6, .1, 0, 0, 0, 0, 0, 1, 0], e)
    }
    hue(e, t) {
      e = (e || 0) / 180 * Math.PI;
      let n = Math.cos(e),
        r = Math.sin(e),
        i = Math.sqrt,
        a = 1 / 3,
        o = i(a),
        s = [n + (1 - n) * a, a * (1 - n) - o * r, a * (1 - n) + o * r, 0, 0, a * (1 - n) + o * r, n + a * (1 - n), a * (1 - n) - o * r, 0, 0, a * (1 - n) - o * r, a * (1 - n) + o * r, n + a * (1 - n), 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(s, t)
    }
    contrast(e, t) {
      let n = (e || 0) + 1,
        r = -.5 * (n - 1),
        i = [n, 0, 0, 0, r, 0, n, 0, 0, r, 0, 0, n, 0, r, 0, 0, 0, 1, 0];
      this._loadMatrix(i, t)
    }
    saturate(e = 0, t) {
      let n = e * 2 / 3 + 1,
        r = (n - 1) * -.5,
        i = [n, r, r, 0, 0, r, n, r, 0, 0, r, r, n, 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(i, t)
    }
    desaturate() {
      this.saturate(-1)
    }
    negative(e) {
      this._loadMatrix([-1, 0, 0, 1, 0, 0, -1, 0, 1, 0, 0, 0, -1, 1, 0, 0, 0, 0, 1, 0], e)
    }
    sepia(e) {
      this._loadMatrix([.393, .7689999, .18899999, 0, 0, .349, .6859999, .16799999, 0, 0, .272, .5339999, .13099999, 0, 0, 0, 0, 0, 1, 0], e)
    }
    technicolor(e) {
      this._loadMatrix([1.9125277891456083, -.8545344976951645, -.09155508482755585, 0, .046249425232852304, -.3087833385928097, 1.7658908555458428, -.10601743074722245, 0, -.2758903984886823, -.231103377548616, -.7501899197440212, 1.847597816108189, 0, .12137623870388682, 0, 0, 0, 1, 0], e)
    }
    polaroid(e) {
      this._loadMatrix([1.438, -.062, -.062, 0, 0, -.122, 1.378, -.122, 0, 0, -.016, -.016, 1.483, 0, 0, 0, 0, 0, 1, 0], e)
    }
    toBGR(e) {
      this._loadMatrix([0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0], e)
    }
    kodachrome(e) {
      this._loadMatrix([1.1285582396593525, -.3967382283601348, -.03992559172921793, 0, .24991995145868634, -.16404339962244616, 1.0835251566291304, -.05498805115633132, 0, .09698983488904393, -.16786010706155763, -.5603416277695248, 1.6014850761964943, 0, .13972481597886063, 0, 0, 0, 1, 0], e)
    }
    browni(e) {
      this._loadMatrix([.5997023498159715, .34553243048391263, -.2708298674538042, 0, .1860075629647401, -.037703249837783157, .8609577587992641, .15059552388459913, 0, -.14497417640467167, .24113635128153335, -.07441037908422492, .44972182064877153, 0, -.029655197167024642, 0, 0, 0, 1, 0], e)
    }
    vintage(e) {
      this._loadMatrix([.6279345635605994, .3202183420819367, -.03965408211312453, 0, .037848179746251466, .02578397704808868, .6441188644374771, .03259127616149294, 0, .029265996770472907, .0466055556782719, -.0851232987247891, .5241648018700465, 0, .020232119953863904, 0, 0, 0, 1, 0], e)
    }
    colorTone(e, t, n, r, i) {
      e ||= .2, t ||= .15, n ||= 16770432, r ||= 3375104;
      let a = o.shared,
        [s, c, l] = a.setValue(n).toArray(),
        [u, d, f] = a.setValue(r).toArray(),
        p = [.3, .59, .11, 0, 0, s, c, l, e, 0, u, d, f, t, 0, s - u, c - d, l - f, 0, 0];
      this._loadMatrix(p, i)
    }
    night(e, t) {
      e ||= .1;
      let n = [e * -2, -e, 0, 0, 0, -e, 0, e, 0, 0, 0, e, e * 2, 0, 0, 0, 0, 0, 1, 0];
      this._loadMatrix(n, t)
    }
    predator(e, t) {
      let n = [11.224130630493164 * e, -4.794486999511719 * e, -2.8746118545532227 * e, 0 * e, .40342438220977783 * e, -3.6330697536468506 * e, 9.193157196044922 * e, -2.951810836791992 * e, 0 * e, -1.316135048866272 * e, -3.2184197902679443 * e, -4.2375030517578125 * e, 7.476448059082031 * e, 0 * e, .8044459223747253 * e, 0, 0, 0, 1, 0];
      this._loadMatrix(n, t)
    }
    lsd(e) {
      this._loadMatrix([2, -.4, .5, 0, 0, -.5, 2, -.4, 0, 0, -.4, -.5, 3, 0, 0, 0, 0, 0, 1, 0], e)
    }
    reset() {
      this._loadMatrix([1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], !1)
    }
    get matrix() {
      return this.resources.colorMatrixUniforms.uniforms.uColorMatrix
    }
    set matrix(e) {
      this.resources.colorMatrixUniforms.uniforms.uColorMatrix = e
    }
    get alpha() {
      return this.resources.colorMatrixUniforms.uniforms.uAlpha
    }
    set alpha(e) {
      this.resources.colorMatrixUniforms.uniforms.uAlpha = e
    }
  };

function Wr(e, t = null) {
  let n = e * 6;
  if (t ||= n > 65535 ? new Uint32Array(n) : new Uint16Array(n), t.length !== n) throw Error(`Out buffer length is incorrect, got ${t.length} and expected ${n}`);
  for (let e = 0, r = 0; e < n; e += 6, r += 4) t[e + 0] = r + 0, t[e + 1] = r + 1, t[e + 2] = r + 2, t[e + 3] = r + 0, t[e + 4] = r + 2, t[e + 5] = r + 3;
  return t
}

function Gr(e) {
  return {
    dynamicUpdate: Kr(e, !0),
    staticUpdate: Kr(e, !1)
  }
}

function Kr(e, t) {
  let n = [];
  n.push(`

        var index = 0;

        for (let i = 0; i < ps.length; ++i)
        {
            const p = ps[i];

            `);
  let r = 0;
  for (let i in e) {
    let a = e[i];
    if (t !== a.dynamic) continue;
    n.push(`offset = index + ${r}`), n.push(a.code);
    let o = s(a.format);
    r += o.stride / 4
  }
  n.push(`
            index += stride * 4;
        }
    `), n.unshift(`
        var stride = ${r};
    `);
  let i = n.join(`
`);
  return Function(`ps`, `f32v`, `u32v`, i)
}
var qr = class {
  constructor(e) {
    this._size = 0, this._generateParticleUpdateCache = {};
    let t = this._size = e.size ?? 1e3,
      n = e.properties,
      r = 0,
      i = 0;
    for (let e in n) {
      let t = n[e],
        a = s(t.format);
      t.dynamic ? i += a.stride : r += a.stride
    }
    this._dynamicStride = i / 4, this._staticStride = r / 4, this.staticAttributeBuffer = new tn(t * 4 * r), this.dynamicAttributeBuffer = new tn(t * 4 * i), this.indexBuffer = Wr(t);
    let a = new f,
      o = 0,
      c = 0;
    this._staticBuffer = new p({
      data: new Float32Array(1),
      label: `static-particle-buffer`,
      shrinkToFit: !1,
      usage: u.VERTEX | u.COPY_DST
    }), this._dynamicBuffer = new p({
      data: new Float32Array(1),
      label: `dynamic-particle-buffer`,
      shrinkToFit: !1,
      usage: u.VERTEX | u.COPY_DST
    });
    for (let e in n) {
      let t = n[e],
        r = s(t.format);
      t.dynamic ? (a.addAttribute(t.attributeName, {
        buffer: this._dynamicBuffer,
        stride: this._dynamicStride * 4,
        offset: o * 4,
        format: t.format
      }), o += r.size) : (a.addAttribute(t.attributeName, {
        buffer: this._staticBuffer,
        stride: this._staticStride * 4,
        offset: c * 4,
        format: t.format
      }), c += r.size)
    }
    a.addIndex(this.indexBuffer);
    let l = this.getParticleUpdate(n);
    this._dynamicUpload = l.dynamicUpdate, this._staticUpload = l.staticUpdate, this.geometry = a
  }
  getParticleUpdate(e) {
    let t = Jr(e);
    return this._generateParticleUpdateCache[t] || (this._generateParticleUpdateCache[t] = this.generateParticleUpdate(e)), this._generateParticleUpdateCache[t]
  }
  generateParticleUpdate(e) {
    return Gr(e)
  }
  update(e, t) {
    e.length > this._size && (t = !0, this._size = Math.max(e.length, this._size * 1.5 | 0), this.staticAttributeBuffer = new tn(this._size * this._staticStride * 4 * 4), this.dynamicAttributeBuffer = new tn(this._size * this._dynamicStride * 4 * 4), this.indexBuffer = Wr(this._size), this.geometry.indexBuffer.setDataWithSize(this.indexBuffer, this.indexBuffer.byteLength, !0));
    let n = this.dynamicAttributeBuffer;
    if (this._dynamicUpload(e, n.float32View, n.uint32View), this._dynamicBuffer.setDataWithSize(this.dynamicAttributeBuffer.float32View, e.length * this._dynamicStride * 4, !0), t) {
      let t = this.staticAttributeBuffer;
      this._staticUpload(e, t.float32View, t.uint32View), this._staticBuffer.setDataWithSize(t.float32View, e.length * this._staticStride * 4, !0)
    }
  }
  destroy() {
    this._staticBuffer.destroy(), this._dynamicBuffer.destroy(), this.geometry.destroy()
  }
};

function Jr(e) {
  let t = [];
  for (let n in e) {
    let r = e[n];
    t.push(n, r.code, r.dynamic ? `d` : `s`)
  }
  return t.join(`_`)
}
var Yr = {
  aVertex: (e, t, n, r, i) => {
    let a = 0,
      o = 0,
      s = 0,
      c = 0;
    for (let n = 0; n < e.length; ++n) {
      let l = e[n],
        u = l.texture,
        d = l.scaleX,
        f = l.scaleY,
        p = l.anchorX,
        m = l.anchorY,
        h = u.trim,
        g = u.orig;
      h ? (o = h.x - p * g.width, a = o + h.width, c = h.y - m * g.height, s = c + h.height) : (a = g.width * (1 - p), o = g.width * -p, s = g.height * (1 - m), c = g.height * -m), t[r] = o * d, t[r + 1] = c * f, t[r + i] = a * d, t[r + i + 1] = c * f, t[r + i * 2] = a * d, t[r + i * 2 + 1] = s * f, t[r + i * 3] = o * d, t[r + i * 3 + 1] = s * f, r += i * 4
    }
  },
  aPosition: (e, t, n, r, i) => {
    for (let n = 0; n < e.length; ++n) {
      let a = e[n],
        o = a.x,
        s = a.y;
      t[r] = o, t[r + 1] = s, t[r + i] = o, t[r + i + 1] = s, t[r + i * 2] = o, t[r + i * 2 + 1] = s, t[r + i * 3] = o, t[r + i * 3 + 1] = s, r += i * 4
    }
  },
  aRotation: (e, t, n, r, i) => {
    for (let n = 0; n < e.length; ++n) {
      let a = e[n].rotation;
      t[r] = a, t[r + i] = a, t[r + i * 2] = a, t[r + i * 3] = a, r += i * 4
    }
  },
  aUV: (e, t, n, r, i) => {
    for (let n = 0; n < e.length; ++n) {
      let a = e[n].texture.uvs;
      t[r] = a.x0, t[r + 1] = a.y0, t[r + i] = a.x1, t[r + i + 1] = a.y1, t[r + i * 2] = a.x2, t[r + i * 2 + 1] = a.y2, t[r + i * 3] = a.x3, t[r + i * 3 + 1] = a.y3, r += i * 4
    }
  },
  aColor: (e, t, n, r, i) => {
    for (let t = 0; t < e.length; ++t) {
      let a = e[t].color;
      n[r] = a, n[r + i] = a, n[r + i * 2] = a, n[r + i * 3] = a, r += i * 4
    }
  }
};

function Xr(e) {
  let t = Object.values(e),
    n = t.filter(e => e.dynamic),
    r = t.filter(e => !e.dynamic);
  return {
    dynamicUpdate: Zr(n),
    staticUpdate: Zr(r)
  }
}

function Zr(e) {
  let t = 0,
    n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r],
      a = s(i.format).stride / 4;
    t += a, n.push({
      stride: a,
      updateFunction: i.updateFunction || Yr[i.attributeName]
    })
  }
  return (e, r, i) => {
    let a = 0;
    for (let o = 0; o < n.length; o++) {
      let s = n[o];
      s.updateFunction(e, r, i, a, t), a += s.stride
    }
  }
}

function Qr() {
  return $r
}

function $r(t, n, r) {
  let a = t.gl,
    o = t.shader,
    s = o._getProgramData(n.glProgram);
  for (let c in n.groups) {
    let l = n.groups[c];
    for (let u in l.resources) {
      let f = l.resources[u];
      if (f instanceof d) f.ubo ? o.bindUniformBlock(f, n._uniformBindMap[c][u], r.blockIndex++) : o.updateUniformGroup(f);
      else if (f instanceof ln) o.bindUniformBlock(f, n._uniformBindMap[c][u], r.blockIndex++);
      else if (f instanceof e || f instanceof _n) {
        t.texture.bind(f, r.textureCount);
        let e = n._uniformBindMap[c][u],
          i = s.uniformData[e];
        i && (i.value !== r.textureCount && a.uniform1i(i.location, r.textureCount), r.textureCount++)
      } else f instanceof i
    }
  }
}
var ei = [(e, t, n, r, i) => {
    let a = r[e].toArray(!0);
    t[n] = a[0], t[n + 1] = a[1], t[n + 2] = a[2], t[n + 4] = a[3], t[n + 5] = a[4], t[n + 6] = a[5], t[n + 8] = a[6], t[n + 9] = a[7], t[n + 10] = a[8]
  }, (e, t, n, r, i) => {
    i = r[e], t[n] = i.x, t[n + 1] = i.y, t[n + 2] = i.width, t[n + 3] = i.height
  }, (e, t, n, r, i) => {
    i = r[e], t[n] = i.x, t[n + 1] = i.y
  }, (e, t, n, r, i) => {
    i = r[e], t[n] = i.red, t[n + 1] = i.green, t[n + 2] = i.blue, t[n + 3] = i.alpha
  }, (e, t, n, r, i) => {
    i = r[e], t[n] = i.red, t[n + 1] = i.green, t[n + 2] = i.blue
  }],
  ti = {
    f32: (e, t, n, r, i) => {
      t[n] = i
    },
    i32: (e, t, n, r, i) => {
      t[n] = i
    },
    "vec2<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1]
    },
    "vec3<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2]
    },
    "vec4<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2], t[n + 3] = i[3]
    },
    "mat2x2<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2], t[n + 3] = i[3]
    },
    "mat3x3<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2], t[n + 4] = i[3], t[n + 5] = i[4], t[n + 6] = i[5], t[n + 8] = i[6], t[n + 9] = i[7], t[n + 10] = i[8]
    },
    "mat4x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 16; e++) t[n + e] = i[e]
    },
    "mat3x2<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 6; e++) t[n + (e / 3 | 0) * 4 + e % 3] = i[e]
    },
    "mat4x2<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 8; e++) t[n + (e / 4 | 0) * 4 + e % 4] = i[e]
    },
    "mat2x3<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 6; e++) t[n + (e / 2 | 0) * 4 + e % 2] = i[e]
    },
    "mat4x3<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 12; e++) t[n + (e / 4 | 0) * 4 + e % 4] = i[e]
    },
    "mat2x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 8; e++) t[n + (e / 2 | 0) * 4 + e % 2] = i[e]
    },
    "mat3x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 12; e++) t[n + (e / 3 | 0) * 4 + e % 3] = i[e]
    }
  },
  ni = {
    f32: (e, t, n, r, i) => {
      t[n] = i
    },
    i32: (e, t, n, r, i) => {
      t[n] = i
    },
    "vec2<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1]
    },
    "vec3<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2]
    },
    "vec4<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2], t[n + 3] = i[3]
    },
    "mat2x2<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 4] = i[2], t[n + 5] = i[3]
    },
    "mat3x3<f32>": (e, t, n, r, i) => {
      t[n] = i[0], t[n + 1] = i[1], t[n + 2] = i[2], t[n + 4] = i[3], t[n + 5] = i[4], t[n + 6] = i[5], t[n + 8] = i[6], t[n + 9] = i[7], t[n + 10] = i[8]
    },
    "mat4x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 16; e++) t[n + e] = i[e]
    },
    "mat3x2<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 6; e++) t[n + (e / 3 | 0) * 4 + e % 3] = i[e]
    },
    "mat4x2<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 8; e++) t[n + (e / 4 | 0) * 4 + e % 4] = i[e]
    },
    "mat2x3<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 6; e++) t[n + (e / 2 | 0) * 4 + e % 2] = i[e]
    },
    "mat4x3<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 12; e++) t[n + (e / 4 | 0) * 4 + e % 4] = i[e]
    },
    "mat2x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 8; e++) t[n + (e / 2 | 0) * 4 + e % 2] = i[e]
    },
    "mat3x4<f32>": (e, t, n, r, i) => {
      for (let e = 0; e < 12; e++) t[n + (e / 3 | 0) * 4 + e % 3] = i[e]
    }
  };

function ri(e) {
  return ai(e, ni, e => {
    let t = Math.max(hn[e.data.type] / 16, 1),
      n = e.data.value.length / e.data.size,
      r = (4 - n % 4) % 4;
    return (i, a, o, s, c) => {
      let l = 0;
      for (let i = 0; i < e.data.size * t; i++) {
        for (let e = 0; e < n; e++) a[o++] = c[l++];
        o += r
      }
    }
  })
}

function ii(e) {
  return ai(e, ti, e => {
    let {
      size: t,
      align: n
    } = wn[e.data.type], r = (Math.max(t, n) - t) / 4;
    return (n, i, a, o, s) => {
      let c = 0;
      for (let n = 0; n < e.data.size; n++) {
        for (let e = 0; e < t / 4; e++) i[a++] = s[c++];
        a += r
      }
    }
  })
}

function ai(e, t, n) {
  let r = {};
  for (let i in e) {
    let a = e[i],
      o = a.data,
      s = !1;
    r[o.name] = {
      offset: a.offset / 4,
      func: null
    };
    for (let e = 0; e < un.length; e++) {
      let t = un[e];
      if (o.type === t.type && t.test(o)) {
        r[o.name].func = ei[e], s = !0;
        break
      }
    }
    s || (o.size === 1 ? r[o.name].func = t[o.type] : r[o.name].func = n(a))
  }
  return (e, t, n, i) => {
    for (let n in r) r[n].func(n, t, i + r[n].offset, e, e[n])
  }
}
var oi = {
    f32(e, t, n, r, i, a, o) {
      n !== r && (t.value = r, o.uniform1f(i[e].location, r))
    },
    "vec2<f32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1]) && (n[0] = r[0], n[1] = r[1], o.uniform2f(i[e].location, r[0], r[1]))
    },
    "vec3<f32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], o.uniform3f(i[e].location, r[0], r[1], r[2]))
    },
    "vec4<f32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2] || n[3] !== r[3]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], o.uniform4f(i[e].location, r[0], r[1], r[2], r[3]))
    },
    i32(e, t, n, r, i, a, o) {
      n !== r && (t.value = r, o.uniform1i(i[e].location, r))
    },
    "vec2<i32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1]) && (n[0] = r[0], n[1] = r[1], o.uniform2i(i[e].location, r[0], r[1]))
    },
    "vec3<i32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], o.uniform3i(i[e].location, r[0], r[1], r[2]))
    },
    "vec4<i32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2] || n[3] !== r[3]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], o.uniform4i(i[e].location, r[0], r[1], r[2], r[3]))
    },
    u32(e, t, n, r, i, a, o) {
      n !== r && (t.value = r, o.uniform1ui(i[e].location, r))
    },
    "vec2<u32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1]) && (n[0] = r[0], n[1] = r[1], o.uniform2ui(i[e].location, r[0], r[1]))
    },
    "vec3<u32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], o.uniform3ui(i[e].location, r[0], r[1], r[2]))
    },
    "vec4<u32>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2] || n[3] !== r[3]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], o.uniform4ui(i[e].location, r[0], r[1], r[2], r[3]))
    },
    bool(e, t, n, r, i, a, o) {
      n !== r && (t.value = r, o.uniform1i(i[e].location, r))
    },
    "vec2<bool>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1]) && (n[0] = r[0], n[1] = r[1], o.uniform2i(i[e].location, r[0], r[1]))
    },
    "vec3<bool>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], o.uniform3i(i[e].location, r[0], r[1], r[2]))
    },
    "vec4<bool>"(e, t, n, r, i, a, o) {
      (n[0] !== r[0] || n[1] !== r[1] || n[2] !== r[2] || n[3] !== r[3]) && (n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], o.uniform4i(i[e].location, r[0], r[1], r[2], r[3]))
    },
    "mat2x2<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix2fv(i[e].location, !1, r)
    },
    "mat3x3<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix3fv(i[e].location, !1, r)
    },
    "mat4x4<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix4fv(i[e].location, !1, r)
    }
  },
  si = {
    f32(e, t, n, r, i, a, o) {
      o.uniform1fv(i[e].location, r)
    },
    "vec2<f32>"(e, t, n, r, i, a, o) {
      o.uniform2fv(i[e].location, r)
    },
    "vec3<f32>"(e, t, n, r, i, a, o) {
      o.uniform3fv(i[e].location, r)
    },
    "vec4<f32>"(e, t, n, r, i, a, o) {
      o.uniform4fv(i[e].location, r)
    },
    "mat2x2<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix2fv(i[e].location, !1, r)
    },
    "mat3x3<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix3fv(i[e].location, !1, r)
    },
    "mat4x4<f32>"(e, t, n, r, i, a, o) {
      o.uniformMatrix4fv(i[e].location, !1, r)
    },
    i32(e, t, n, r, i, a, o) {
      o.uniform1iv(i[e].location, r)
    },
    "vec2<i32>"(e, t, n, r, i, a, o) {
      o.uniform2iv(i[e].location, r)
    },
    "vec3<i32>"(e, t, n, r, i, a, o) {
      o.uniform3iv(i[e].location, r)
    },
    "vec4<i32>"(e, t, n, r, i, a, o) {
      o.uniform4iv(i[e].location, r)
    },
    u32(e, t, n, r, i, a, o) {
      o.uniform1iv(i[e].location, r)
    },
    "vec2<u32>"(e, t, n, r, i, a, o) {
      o.uniform2iv(i[e].location, r)
    },
    "vec3<u32>"(e, t, n, r, i, a, o) {
      o.uniform3iv(i[e].location, r)
    },
    "vec4<u32>"(e, t, n, r, i, a, o) {
      o.uniform4iv(i[e].location, r)
    },
    bool(e, t, n, r, i, a, o) {
      o.uniform1iv(i[e].location, r)
    },
    "vec2<bool>"(e, t, n, r, i, a, o) {
      o.uniform2iv(i[e].location, r)
    },
    "vec3<bool>"(e, t, n, r, i, a, o) {
      o.uniform3iv(i[e].location, r)
    },
    "vec4<bool>"(e, t, n, r, i, a, o) {
      o.uniform4iv(i[e].location, r)
    }
  },
  ci = [(e, t, n, r, i, a, o) => {
    o.uniformMatrix3fv(i[e].location, !1, a[e].toArray(!0))
  }, (e, t, n, r, i, a, o) => {
    n = i[e].value, r = a[e], (n[0] !== r.x || n[1] !== r.y || n[2] !== r.width || n[3] !== r.height) && (n[0] = r.x, n[1] = r.y, n[2] = r.width, n[3] = r.height, o.uniform4f(i[e].location, r.x, r.y, r.width, r.height))
  }, (e, t, n, r, i, a, o) => {
    n = i[e].value, r = a[e], (n[0] !== r.x || n[1] !== r.y) && (n[0] = r.x, n[1] = r.y, o.uniform2f(i[e].location, r.x, r.y))
  }, (e, t, n, r, i, a, o) => {
    n = i[e].value, r = a[e], (n[0] !== r.red || n[1] !== r.green || n[2] !== r.blue || n[3] !== r.alpha) && (n[0] = r.red, n[1] = r.green, n[2] = r.blue, n[3] = r.alpha, o.uniform4f(i[e].location, r.red, r.green, r.blue, r.alpha))
  }, (e, t, n, r, i, a, o) => {
    n = i[e].value, r = a[e], (n[0] !== r.red || n[1] !== r.green || n[2] !== r.blue) && (n[0] = r.red, n[1] = r.green, n[2] = r.blue, o.uniform3f(i[e].location, r.red, r.green, r.blue))
  }];

function li(e, t) {
  let n = {};
  for (let r in e.uniformStructures) {
    if (!t[r]) continue;
    let i = e.uniformStructures[r],
      a = !1;
    for (let e = 0; e < un.length; e++) {
      let t = un[e];
      if (i.type === t.type && t.test(i)) {
        n[r] = ci[e], a = !0;
        break
      }
    }
    a || (n[r] = (i.size === 1 ? oi : si)[i.type])
  }
  return (e, t, r) => {
    let i = r.gl;
    for (let r in n) {
      let a = t[r],
        o = e[r],
        s = e[r].value;
      n[r](r, o, s, a, e, t, i)
    }
  }
}

function ui() {
  Object.assign($t.prototype, {
    _unsafeEvalCheck() {}
  }), Object.assign(dn.prototype, {
    _systemCheck() {}
  }), Object.assign(vn.prototype, {
    _generateUniformsSync: li
  }), Object.assign(Sn.prototype, {
    _generateUboSync: ri
  }), Object.assign(Cn.prototype, {
    _generateUboSync: ii
  }), Object.assign(bn.prototype, {
    _generateShaderSync: Qr
  }), Object.assign(qr.prototype, {
    generateParticleUpdate: Xr
  })
}
ui();
var di = 14,
  fi = class {
    pen = new In;
    container = this.pen.container;
    time = 0;
    hitK = 0;
    hide() {
      this.pen.hide()
    }
    draw(e, t, n, r, i) {
      this.time += i;
      let a = Fn(n.id)?.indicator;
      if (!a) {
        this.pen.hide();
        return
      }
      let o = Oe(t.direction),
        s = {
          ctx: e,
          caster: t,
          move: n,
          cursor: r,
          facing: o,
          toCursor: on(t.pos, r, o)
        },
        c = a.wouldHit(s);
      this.hitK += (+!!c - this.hitK) * Math.min(1, i * di), this.pen.begin(e.fx.camX, this.time, this.hitK, c), a.draw(this.pen, s)
    }
    destroy() {
      this.pen.destroy()
    }
  },
  pi = 3.2;

function mi(e) {
  let t = new Float32Array(8),
    n = new Float32Array(8),
    r = e.filter(e => e.strength > 0).slice(0, 2);
  return r.forEach((e, r) => {
    t.set([e.ax, e.ay, e.bx, e.by], r * 4), n.set([e.ra, e.rb, e.strength * pi, 0], r * 4)
  }), {
    a: t,
    b: n,
    count: r.length
  }
}
var hi = `#version 300 es
precision highp float;
in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uInputClamp;
uniform vec4 uSegA[2];
uniform vec4 uSegB[2];
uniform float uCount;
uniform float uTime;

${sn}

void main() {
  vec2 px = vTextureCoord * uInputSize.xy + uOutputFrame.xy;
  vec2 off = vec2(0.0);
  for (int i = 0; i < 2; i++) {
    if (float(i) >= uCount) break;
    vec2 a = uSegA[i].xy;
    vec2 b = uSegA[i].zw;
    vec2 ab = b - a;
    float k = clamp(dot(px - a, ab) / max(dot(ab, ab), 1.0), 0.0, 1.0);
    vec2 d = px - (a + ab * k);
    d.y *= d.y < 0.0 ? 0.5 : 1.4; // más alto que ancho hacia arriba: el calor sube
    float r = mix(uSegB[i].x, uSegB[i].y, k);
    float fall = 1.0 - smoothstep(r * 0.5, r * 2.6, length(d));
    if (fall <= 0.0) continue;
    vec2 q = px * 0.085 + vec2(0.0, uTime * 4.5);
    vec2 n = vec2(noise(q) - 0.5, noise(q * 1.3 + vec2(5.2, 1.3)) - 0.5);
    off += n * 2.0 * fall * uSegB[i].z;
  }
  vec2 uv = clamp((px + off - uOutputFrame.xy) * uInputSize.zw, uInputClamp.xy, uInputClamp.zw);
  finalColor = texture(uTexture, uv);
}
`,
  gi = class {
    filter;
    segments = new Map;
    uniforms;
    time = 0;
    constructor() {
      this.filter = new Zt({
        glProgram: c.from({
          vertex: cn,
          fragment: hi,
          name: `heat-haze`
        }),
        resources: {
          hazeUniforms: {
            uSegA: {
              value: new Float32Array(8),
              type: `vec4<f32>`,
              size: 2
            },
            uSegB: {
              value: new Float32Array(8),
              type: `vec4<f32>`,
              size: 2
            },
            uCount: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.filter.resources.hazeUniforms.uniforms
    }
    get active() {
      return this.uniforms.uCount > 0
    }
    set(e, t) {
      t ? this.segments.set(e, t) : this.segments.delete(e)
    }
    clear() {
      this.segments.clear(), this.uniforms.uCount = 0, this.uniforms.uSegA.fill(0), this.uniforms.uSegB.fill(0)
    }
    update(e) {
      this.time += e;
      let t = mi([...this.segments.values()]);
      this.uniforms.uSegA.set(t.a), this.uniforms.uSegB.set(t.b), this.uniforms.uCount = t.count, this.uniforms.uTime = this.time
    }
  },
  _i = .55;

function vi(e) {
  let t = e.age / e.life;
  if (t >= 1) return {
    alpha: 0,
    r: 0
  };
  let n = t <= _i ? 0 : (t - _i) / .44999999999999996;
  return {
    alpha: Math.min(1, e.age / .06) * (1 - n * n),
    r: e.r * (1 - .45 * n)
  }
}

function yi(e, t) {
  return e.map(e => ({
    ...e,
    age: e.age + t,
    y: e.y + e.slide * t
  })).filter(e => e.age < e.life)
}
var bi = `#version 300 es
precision highp float;
in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uInputClamp;
uniform vec4 uDrops[12]; // x, y, radio (px de escena), opacidad
uniform float uCount;

void main() {
  vec2 px = vTextureCoord * uInputSize.xy + uOutputFrame.xy;
  vec4 base = texture(uTexture, vTextureCoord);
  // la gota más cercana que cubre este píxel (se tocan poco: alcanza con una)
  vec2 q = vec2(2.0);
  vec4 hit = vec4(0.0);
  for (int i = 0; i < 12; i++) {
    if (float(i) >= uCount) break;
    vec4 d = uDrops[i];
    if (d.z <= 0.0) continue;
    vec2 k = (px - d.xy) / d.z;
    k.y *= k.y > 0.0 ? 0.88 : 1.08; // panza abajo, punta más fina arriba
    // contorno irregular, distinto en cada gota: no son esferas perfectas
    float ang = atan(k.y, k.x);
    k /= 1.0 + 0.1 * sin(ang * 3.0 + float(i) * 1.7) + 0.06 * sin(ang * 5.0 + float(i) * 2.9);
    if (dot(k, k) < dot(q, q)) { q = k; hit = d; }
  }
  float r2 = dot(q, q);
  if (r2 >= 1.0 || hit.w <= 0.0) { finalColor = base; return; }
  float r = sqrt(r2);
  // refracción de lente gruesa: lo de atrás se ve agrandado y curvado hacia el borde
  float h = sqrt(1.0 - r2);
  vec2 sampleAt = px - q * hit.z * 0.32 * (1.0 - h);
  vec2 uv = clamp((sampleAt - uOutputFrame.xy) * uInputSize.zw, uInputClamp.xy, uInputClamp.zw);
  vec3 refr = texture(uTexture, uv).rgb * 1.06 + vec3(0.015, 0.03, 0.05);
  // borde: oscuro abajo (la gota hace sombra de lente), claro arriba
  float edge = smoothstep(0.62, 1.0, r);
  refr *= 1.0 - edge * (0.15 + 0.15 * q.y);
  refr += edge * max(0.0, -q.y) * 0.22;
  // brillo arriba a la izquierda y uno chico abajo a la derecha
  vec2 h1 = q - vec2(-0.32, -0.42);
  vec2 h2 = q - vec2(0.38, 0.5);
  refr += vec3(exp(-dot(h1, h1) * 45.0) * 0.4 + exp(-dot(h2, h2) * 120.0) * 0.12);
  // canto suave: la gota se funde con la escena en el último píxel
  float cover = 0.8 * hit.w * (1.0 - smoothstep(0.85, 1.0, r));
  finalColor = vec4(mix(base.rgb, min(refr, vec3(1.0)), cover), base.a);
}
`,
  xi = class {
    filter;
    drops = [];
    uniforms;
    constructor() {
      this.filter = new Zt({
        glProgram: c.from({
          vertex: cn,
          fragment: bi,
          name: `lens-drops`
        }),
        resources: {
          lensUniforms: {
            uDrops: {
              value: new Float32Array(48),
              type: `vec4<f32>`,
              size: 12
            },
            uCount: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.filter.resources.lensUniforms.uniforms
    }
    get active() {
      return this.drops.length > 0
    }
    add(e) {
      let t = [...this.drops, {
        ...e,
        age: 0
      }];
      this.drops = t.length > 12 ? t.sort((e, t) => t.age - e.age).slice(1) : t
    }
    update(e) {
      this.drops = yi(this.drops, e);
      let t = this.uniforms.uDrops;
      t.fill(0), this.drops.forEach((e, n) => {
        let r = vi(e);
        t.set([e.x, e.y, r.r, r.alpha], n * 4)
      }), this.uniforms.uCount = this.drops.length
    }
    clear() {
      this.drops = [], this.uniforms.uCount = 0
    }
  },
  Si = class {
    container = new k;
    live = [];
    pool = [];
    spawn(e) {
      let t = this.pool.pop() ?? new A;
      t.texture = e.texture, t.anchor.set(.5), t.position.set(e.x, e.y), t.tint = e.tint ?? 16777215, t.blendMode = e.blend ?? `normal`, t.rotation = e.rotation ?? 0, t.visible = !0, this.container.addChild(t), this.live.push({
        sprite: t,
        depth: e.depthScale ?? Ce(e.y),
        age: 0,
        spec: {
          ...e,
          vx: e.vx ?? 0,
          vy: e.vy ?? 0,
          gravity: e.gravity ?? 0,
          drag: e.drag ?? 0,
          alphaFrom: e.alphaFrom ?? 1,
          alphaTo: e.alphaTo ?? 0,
          rotationSpeed: e.rotationSpeed ?? 0,
          stretch: e.stretch ?? 1,
          faceVelocity: e.faceVelocity ?? !1
        }
      }), this.applyVisual(this.live[this.live.length - 1], 0)
    }
    burst(e, t) {
      for (let n = 0; n < e; n++) this.spawn(t(n))
    }
    get count() {
      return this.live.length
    }
    update(e, t = 0) {
      for (let n = this.live.length - 1; n >= 0; n--) {
        let r = this.live[n];
        if (r.age += e, r.age >= r.spec.life) {
          this.recycle(n);
          continue
        }
        let i = r.spec,
          a = Math.exp(-i.drag * e);
        i.vx *= a, i.vy = (i.vy + i.gravity * e) * a, r.sprite.x += i.vx * e - t * r.depth, r.sprite.y += i.vy * e, r.sprite.rotation += i.rotationSpeed * e, i.faceVelocity && (i.vx !== 0 || i.vy !== 0) && (r.sprite.rotation = Math.atan2(i.vy, i.vx)), this.applyVisual(r, r.age / i.life)
      }
    }
    clear() {
      for (let e = this.live.length - 1; e >= 0; e--) this.recycle(e)
    }
    applyVisual(e, t) {
      let n = e.spec,
        r = E(n.scaleFrom, n.scaleTo, t);
      e.sprite.scale.set(r * n.stretch, r), e.sprite.alpha = E(n.alphaFrom, n.alphaTo, t)
    }
    recycle(e) {
      let t = this.live[e];
      this.container.removeChild(t.sprite), t.sprite.visible = !1, this.pool.push(t.sprite);
      let n = this.live.pop();
      e < this.live.length && (this.live[e] = n)
    }
  },
  Ci = class {
    floor = new k;
    behind = new k;
    world = new k;
    overlay = new k;
    particles = new Si;
    smoke = new Si;
    projectiles = new Set;
    lens = new xi;
    heat = new gi;
    camX = 0;
    effects = [];
    flashRect = new M;
    shakeState = null;
    lastCamX = null;
    camShift = 0;
    flashState = null;
    constructor() {
      // The screen flash goes one screen past each edge: it also covers the visual margin of the canvas (canvas-scale.js)
      this.behind.addChild(this.smoke.container), this.world.addChild(this.particles.container), this.flashRect.rect(-Ae.width, -Ae.height, Ae.width * 3, Ae.height * 3).fill(16777215), this.flashRect.alpha = 0, this.overlay.addChild(this.flashRect)
    }
    add(e) {
      window.__PR_Z_LANZA && e && (e.__golpeZ = window.__PR_Z_LANZA), this.effects.push(e)
    }
    vaciar() {
      for (let e of this.effects.splice(0)) try {
        e.destroy()
      } catch (e) {
        window.PR_CONSOLA.error(`errorDestruirEfecto`, null, e)
      }
      // Lens (wet screen) and heat haze are screen filters; without clear() they
      // survive into the next battle and look "stuck" until their life runs out.
      this.particles.clear(), this.smoke.clear(), this.lens.clear(), this.heat.clear(), this.shakeState = null, this.flashState = null, this.flashRect.alpha = 0, limpiarFxClima(this)
    }
    get activeEffects() {
      return this.effects.length
    }
    shake(e, t) {
      let n = this.shakeState;
      n && n.amplitude * (1 - n.elapsed / n.duration) > e || (this.shakeState = {
        amplitude: e,
        duration: t,
        elapsed: 0
      })
    }
    flash(e, t, n) {
      this.flashState = {
        color: e,
        alpha: t,
        duration: n,
        elapsed: 0
      }, this.flashRect.tint = e
    }
    // e: a point of the fighter (bodyScreenPoint or its head); r: its depthScale
    floatingText(e, t, n, r) {
      let y = e.y;
      // Over a Dynamax the text does not grow with it: the usual size, from its bar down, and whole on the screen until it ends (it
      // is 17 r tall and goes up 21 r)
      e.growth > 1 && (r /= e.growth, y = Math.max(y, e.top + 10 * r, this.world.toLocal({ x: 0, y: 0 }).y + 48 * r));
      let i = new fn({
        text: t,
        style: {
          fontFamily: [`Oxanium`, `system-ui`, `sans-serif`],
          fontSize: 11 * r,
          fontWeight: `800`,
          fill: n,
          stroke: {
            color: 0,
            width: 3 * r
          }
        }
      });
      i.anchor.set(.5, 1), i.position.set(e.x + (Math.random() - .5) * 10, y - 10 * r), i.resolution = 2, this.world.addChild(i);
      let a = Ce(e.y),
        o = 0,
        ahora = performance.now() / 1e3;
      this._cartelLibre = Math.max(this._cartelLibre || 0, ahora);
      let espera = this._cartelLibre - ahora;
      this._cartelLibre += .35, i.visible = espera <= 0, this.add({
        update: e => {
          if (i.x -= this.camShift * a, espera > 0) return espera -= e, i.visible = espera <= 0, !1;
          return o += e, i.y -= 28 * r * e, i.alpha = o < .45 ? 1 : 1 - (o - .45) / .3, o >= .75
        },
        destroy: () => i.destroy()
      })
    }
    get screenFilters() {
      let e = [];
      return this.heat.active && e.push(this.heat.filter), this.lens.active && e.push(this.lens.filter), e
    }
    shakeOffset() {
      let e = this.shakeState;
      if (!e) return {
        x: 0,
        y: 0
      };
      let t = e.amplitude * (1 - e.elapsed / e.duration);
      return {
        x: Math.round((Math.random() * 2 - 1) * t),
        y: Math.round((Math.random() * 2 - 1) * t)
      }
    }
    update(e) {
      dibujarClima(this, e), this.camShift = this.lastCamX === null ? 0 : this.camX - this.lastCamX, this.lastCamX = this.camX;
      for (let t = this.effects.length - 1; t >= 0; t--) {
        let n = this.effects[t];
        if (!n) continue;
        let r = !0;
        // What a Z move created keeps its mark while it runs, and passes it to what it creates
        window.__PR_Z_LANZA = n.__golpeZ ?? null;
        try {
          r = n.update(e)
        } catch (e) {
          window.PR_CONSOLA.error(`efectoDescartado`, null, e)
        } finally {
          window.__PR_Z_LANZA = null
        }
        if (r) {
          try {
            n.destroy()
          } catch (e) {
            window.PR_CONSOLA.error(`errorDestruirEfecto`, null, e)
          }
          this.effects.splice(t, 1)
        }
      }
      if (this.smoke.update(e, this.camShift), this.particles.update(e, this.camShift), this.lens.update(e), this.heat.update(e), this.shakeState && (this.shakeState.elapsed += e, this.shakeState.elapsed >= this.shakeState.duration && (this.shakeState = null)), this.flashState) {
        let t = this.flashState;
        t.elapsed += e, this.flashRect.alpha = t.elapsed >= t.duration ? 0 : t.alpha * (1 - t.elapsed / t.duration), t.elapsed >= t.duration && (this.flashState = null)
      }
    }
  };

function wi(e) {
  return 1 - (1 - Math.min(1, Math.max(0, e))) ** 3
}

function prResbala(e) {
  if (!e) return !0;
  return window.__PR_CLIMA?.resbala ? window.__PR_CLIMA.resbala(e) : !0
}

function Ti(e, t = !1, n) {
  let i = e.superficie === `hielo` && prResbala(n) ? S.dash.distance * S.hielo.esquiva : t ? S.dash.distance * S.agua.esquiva : S.dash.distance;
  // Light Metal: the dodge goes 100% farther. Ice and water are applied first.
  let a = window.__PR_PASIVAS_COMBATE?.factorEsquiva?.(n);
  return a ? i * a : i
}

function Ei(e, t, n, r = !1, i) {
  let a = Math.hypot(n.x, n.z) || 1,
    o = Ti(e, r, i);
  return Ie(e, t, {
    x: t.x + n.x / a * o,
    z: t.z + n.z / a * o
  }, S.bodyRadius, {
    // Ghosts dodge through walls (weather.js atraviesaMuros)
    atraviesa: !!window.__PR_CLIMA?.atraviesaMuros?.(i)
  })
}
var Di = .9;

function Oi(e, t, n, r, i) {
  return Math.hypot(n.x - t.x, n.z - t.z) < Di * Ti(e, r, i)
}
var ki = class {
  desde;
  hasta;
  actor;
  t = 0;
  terminada = !1;
  constructor(e, t) {
    this.actor = e, this.desde = e.pos, this.hasta = Ei(e.mapa, e.pos, t, e.conFlotador, e), e.mapa.obstaculos.length > 0 && Oi(e.mapa, this.desde, this.hasta, e.conFlotador, e) && jt(`esquivasCortas`), e.startDash(), e.lockControl(!0), e.setInvulnerable(S.dash.invulnerable), e.faceTowardWorld(this.hasta), e.play(`Walk`, !0)
  }
  update(e) {
    if (!this.actor.isAlive) return !0;
    this.t += e;
    let t = Math.min(1, this.t / S.dash.duration),
      n = wi(t);
    return this.actor.x = this.desde.x + (this.hasta.x - this.desde.x) * n, this.actor.z = this.desde.z + (this.hasta.z - this.desde.z) * n, t >= 1 && (this.terminar(), !0)
  }
  destroy() {
    this.terminar()
  }
  terminar() {
    this.terminada || (this.terminada = !0, this.actor.isAlive && (this.actor.lockControl(!1), this.actor.currentAnim === `Walk` && this.actor.play(`Idle`, !0)))
  }
};

function Ai(e, t, n, r) {
  if (dt(n.clase, t.isTaunted)) return t.isBusy || Kt(e, t), !1;
  if (t.menores.enamorado) return t.isBusy || window.__PR_PASIVAS_COMBATE?.avisoEnamorado?.(e, t), !1;
  if (t.menores.estaAnulado(n.id)) return t.isBusy || Rn(e, t), !1;
  // Gravity: Fly cannot be used (weather.js bloqueaMovimiento), with the same banner as the jump
  if (window.__PR_CLIMA?.bloqueaMovimiento?.(t, n)) return t.isBusy || window.__PR_CLIMA.avisoGravedad?.(e, t), !1;
  if (!t.canCast(n)) return !1;
  let i = N(n.id);
  // Soundproof: records the sound attacks that are cast (pasivas-combate.js)
  window.__PR_PASIVAS_COMBATE?.alLanzar?.(e, t, n);
  // Z crystal: reserve before cast so an instant hit already gets the Z damage factor
  window.__PR_Z?.preparar?.(e, t, n);
  // Life Orb: each damaging cast opens an id BEFORE the cast (melee can
  // hit in the same frame). If the cast fails, it is closed. Hits carry that id
  // (or are paired by moveId FIFO); a miss/status leaves no balance for another attack.
  let o = t.objetos,
    s = null;
  if (o && (n.poder > 0 || (n.danoFijo ?? 0) > 0 || window.__PR_Z?.fixedPower?.(t, n.id))) {
    o.vidasferaAbiertos || (o.vidasferaAbiertos = new Map);
    s = (o.vidasferaSeq = (o.vidasferaSeq | 0) + 1);
    o.vidasferaAbiertos.set(s, {
      moveId: n.id,
      cobrado: !1
    }), t.__vidasferaLanzo = s
  }
  // Z move: everything this cast creates is marked (fx add), so it also hits a foe that jumps (curves.js estado)
  let lanzo = !1;
  window.__PR_Z_LANZA = t.__zCast ? t : null;
  try {
    lanzo = !!i && i.cast(e, t, n, r)
  } finally {
    window.__PR_Z_LANZA = null
  }
  if (!lanzo) {
    s != null && o?.vidasferaAbiertos?.delete(s);
    s != null && t.__vidasferaLanzo === s && (t.__vidasferaLanzo = null);
    window.__PR_Z?.cancelar?.(t);
    return !1
  }
  return childRepeats(e, t, n, r, (c, a, m, p) => i.cast(c, a, m, p)), t.spend(n), t.revelarEnNiebla(he(Ge[n.id]) + S.niebla.revela), O(e, {
    tipo: `lanzo`,
    quien: t,
    move: n,
    destino: r,
    aura: ye(n, S.auraDeCarga)
  }), !0
}

function ji(e, t, n) {
  if (!t.canDash) return !1;
  let r = new ki(t, n.x === 0 && n.z === 0 ? Ni(t) : n);
  return At(e).add(r), O(e, {
    tipo: `esquiva`,
    quien: t,
    desde: r.desde,
    hasta: r.hasta
  }), !0
}

function Mi(e, t) {
  return t.canJump ? (At(e).add(new Wt(t)), O(e, {
    tipo: `salto`,
    quien: t
  }), !0) : (window.__PR_CLIMA?.sinSalto?.(t) && t.playGroundHop?.(), !1)
}

function Ni(e) {
  return Oe(e.direction)
}
var Pi = {
  jitter: .3,
  maximo: 2.5,
  defensa: .5
};

function Fi(e, t, n = Pi.jitter) {
  return Math.max(0, e * (1 + n * (2 * t - 1)))
}

function Ii(e, t, n, r) {
  return {
    move: e,
    desde: t,
    hasta: t + n,
    al: {
      ...r
    }
  }
}

function Li(e, t, n) {
  return t === null || e - t >= n - 1e-9
}

function Ri(e, t) {
  return t.golpes > e.al.golpes || t.etapaVelocidad < e.al.etapaVelocidad || t.paralizado && !e.al.paralizado || t.blanco === null || t.blanco !== e.al.blanco
}

function zi(e, t, n, r, i, a) {
  return Ri(e, t) || n - e.desde >= Pi.maximo ? `cancela` : n >= e.hasta && a && Li(n, r, i) ? `suelta` : `sigue`
}
var Bi = {
    margen: 10
  },
  Vi = class {
    perillas;
    decisiones = new WeakMap;
    constructor(e) {
      this.perillas = e
    }
    get activa() {
      return this.perillas.saleDeAreas > 0
    }
    mirar(e, t, n) {
      if (this.activa)
        for (let r of Pn(t)) r.caster !== e && !childsSide(t, r.caster, e) && !this.decisiones.has(r) && r.amenazaPara(e) && (this.decisiones.set(r, {
          desde: n,
          sale: null,
          dir: null
        }), Ot(`areasVistas`))
    }
    salir(e, t, n, r, i) {
      if (!this.activa || !e.canMove) return !1;
      for (let a of Pn(t)) {
        let o = this.decisiones.get(a);
        if (!o || o.sale === !1 || n - o.desde < this.perillas.reaccion) continue;
        let s = a.amenazaPara(e, Bi.margen);
        if (s && (o.sale === null && this.decidir(o, s, e, y(t), r), o.sale && o.dir)) return i(o.dir), !0
      }
      return !1
    }
    decidir(e, t, n, r, i) {
      let a = t.salidas.find(e => e.largo / Math.max(1, n.speed) <= t.falta && Hi(r, n.pos, e));
      a ? (e.sale = i.siguiente() < this.perillas.saleDeAreas, e.dir = a.dir, e.sale && Ot(`areasIntentos`)) : (e.sale = !1, Ot(`areasSinTiempo`))
    }
  };

function Hi(e, t, n) {
  let r = n.largo + S.bodyRadius,
    i = {
      x: t.x + n.dir.x * r,
      z: t.z + n.dir.z * r
    },
    a = Ee(e, i);
  return Math.abs(a.x - i.x) < 1e-6 && Math.abs(a.z - i.z) < 1e-6
}
var I = {
    vidaBaja: .4,
    suplenteSano: .5,
    ventajaParaVidaBaja: 1,
    desventajaClara: .5,
    ventajaParaDesventaja: 1,
    amenaza: 2,
    amenazaRecibe: 1,
    cadaMin: 12,
    noVolverAntes: 20
  },
  Ui = {
    motivos: [`estado`, `vidaBaja`, `desventaja`, `amenaza`],
    leeTipos: !0
  };

function Wi(e, t, n) {
  if (e.length === 0 || t.length === 0) return 1;
  let r = Math.max(...e.map(e => me(n, e, t))),
    i = Gi(e, t, n);
  return i === 0 ? 1 / 0 : r / i
}

function Gi(e, t, n) {
  return e.length === 0 || t.length === 0 ? 1 : Math.max(...t.map(t => me(n, t, e)))
}
var Ki = [{
  motivo: `estado`,
  sinRival: !0,
  vale: e => e.vista.activoInutil,
  elegibles: e => e.todosSanos.filter(e => !e.s.estados.sueno && !e.s.estados.congelado)
}, {
  motivo: `vidaBaja`,
  vale: e => e.activo.hp / e.activo.maxHp < I.vidaBaja,
  elegibles: e => e.sanos.filter(e => e.v >= I.ventajaParaVidaBaja)
}, {
  motivo: `desventaja`,
  vale: e => e.ventaja(e.activo) <= I.desventajaClara,
  elegibles: e => {
    let t = t => t.v >= I.ventajaParaDesventaja && t.v > e.ventaja(e.activo),
      n = e.sanos.filter(t);
    return n.length === 0 && e.guardado && t(e.guardado) ? [e.guardado] : n
  }
}, {
  motivo: `amenaza`,
  vale: e => e.recibe(e.activo) >= I.amenaza,
  elegibles: e => e.sanos.filter(t => e.recibe(t.s) <= I.amenazaRecibe && t.v >= I.ventajaParaDesventaja)
}, {
  motivo: `castigo`,
  vale: e => e.vista.castigado === !0,
  elegibles: e => e.sanos.filter(e => e.v >= I.ventajaParaDesventaja)
}];

function qi(e, t, n, r = Ui) {
  let i = Qe(t, e.jugadorId);
  if (!i || i.activo === null || e.cambiando) return null;
  let a = i.equipo[i.activo];
  if (!a) return null;
  let o = e.rivalActivo === null ? null : e.tiposDe(e.rivalActivo),
    s = t => o && r.leeTipos ? Wi(e.tiposDe(t.key), o, e.matriz) : 1,
    c = t => o && r.leeTipos ? Gi(e.tiposDe(t.key), o, e.matriz) : 1,
    {
      libres: l,
      guardado: u
    } = Yi(i, e, n, r, s),
    d = l.length > 0 ? l : u ? [u] : [];
  if (d.length === 0) return null;
  if (a.ko) return {
    slot: Zi(d).i,
    motivo: `ko`
  };
  if (e.ultimoCambio !== null && n - e.ultimoCambio < I.cadaMin) return null;
  let f = {
    vista: e,
    activo: a,
    ...Ji(l, u, e, n),
    ventaja: s,
    recibe: c
  };
  for (let e of Ki) {
    if (!e.sinRival && !o) return null;
    if (!r.motivos.includes(e.motivo) || !e.vale(f)) continue;
    let t = e.elegibles(f);
    if (t.length > 0) return {
      slot: Zi(t).i,
      motivo: e.motivo
    }
  }
  return null
}

function Ji(e, t, n, r) {
  let i = n.ultimoCambio !== null && r - n.ultimoCambio < I.noVolverAntes,
    a = n.recienSacado ?? null,
    o = e => e.s.hp / e.s.maxHp >= I.suplenteSano,
    s = e => o(e) && !(i && e.i === a),
    c = e.filter(o);
  return {
    todosSanos: c,
    sanos: c.filter(s),
    guardado: t && s(t) ? t : null
  }
}

function Yi(e, t, n, r, i) {
  let a = {
      cambiando: t.cambiando,
      activoOcupado: t.activoOcupado,
      ultimoCombate: t.ultimoCombate
    },
    o = e.equipo.flatMap((t, r) => Yn(e, r, n, a) ? [{
      i: r,
      s: t,
      v: i(t)
    }] : []),
    s = r.motivos.includes(`reserva`) && e.activo !== null ? Xi(e.equipo, e.activo, t) : null;
  return {
    libres: o.filter(e => e.i !== s),
    guardado: o.find(e => e.i === s) ?? null
  }
}

function Xi(e, t, n) {
  let r = e.flatMap((e, n) => e.ko || n === t ? [] : [n]),
    i = n.rivalesVistos && n.rivalesVistos.length > 0 ? n.rivalesVistos : n.rivalActivo ? [n.rivalActivo] : [];
  if (r.length < 2 || i.length === 0) return null;
  let a = t => {
    let r = n.tiposDe(e[t]?.key ?? ``);
    return i.reduce((e, t) => e + Math.min(4, Wi(r, n.tiposDe(t), n.matriz)), 0) / i.length
  };
  return r.reduce((e, t) => a(t) >= a(e) ? t : e)
}

function Zi(e) {
  return e.reduce((e, t) => {
    if (t.v !== e.v) return t.v > e.v ? t : e;
    let n = e.s.hp / e.s.maxHp;
    return t.s.hp / t.s.maxHp > n ? t : e
  })
}
var Qi = {
    vida: .3,
    ventana: 3,
    kitea: 3
  },
  $i = class {
    perdidas = [];
    vidaAntes = -1;
    hasta = -1 / 0;
    castigos = 0;
    reiniciar(e) {
      this.perdidas = [], this.vidaAntes = e, this.hasta = -1 / 0
    }
    castigado(e) {
      return e < this.hasta
    }
    mirar(e, t, n) {
      let r = this.vidaAntes >= 0 && t < this.vidaAntes ? this.vidaAntes - t : 0;
      this.vidaAntes = t;
      let i = this.perdidas.filter(t => e - t.t <= Qi.ventana);
      this.perdidas = r > 0 ? [...i, {
        t: e,
        perdida: r
      }] : i, !this.castigado(e) && (this.perdidas.reduce((e, t) => e + t.perdida, 0) < Qi.vida * n || (this.hasta = e + Qi.kitea, this.perdidas = [], this.castigos++))
    }
  },
  ea = {
    paciencia: 3
  },
  ta = class {
    desde = null;
    buscando = !1;
    get activo() {
      return this.buscando
    }
    mirar(e, t, n) {
      t || !n ? this.desde = null : (this.desde ??= e, e - this.desde >= ea.paciencia && (this.buscando = !0))
    }
    reiniciar() {
      this.desde = null, this.buscando = !1
    }
  };


var L = {
    avanceMinimo: .6,
    pruebaMinima: 18,
    mantener: .4,
    pasoLinea: 24,
    pasosLinea: 8,
    anchoLinea: 8,
    anilloLava: 10,
    anillosLava: 40,
    esquivaMinima: .6,
    esquivaMinimaHielo: .9,
    margenHielo: 10,
    margenCerco: 22,
    margenCuerda: 6,
    anticipoDeGas: .5,
    cintaGanancia: 30,
    cintaBorde: 40
  },
  ca = new WeakMap;

function la(e) {
  if (!e.base) return null;
  let t = ca.get(e);
  return t || (t = sa(e, (e.reloj ?? 0) + L.anticipoDeGas), ca.set(e, t)), t
}

// r: true / {gas} = the poison gas is harmless to whoever asks; {lava} = so is the lava (Fire, floating, boots);
// {cinta} = the conveyors do not push it (floating). Without r: the flags of the bot that is thinking (mirarGas),
// so its dodge / kite / escape points also cross what does not hurt it.
var prRiesgoBot = null;
// Something of the arena that still hurts whoever steps on it (TORRE's electric plates, lit for 15 s): not only its warning
function hurtsNow(map, o, pos) {
  if (!o.golpe || !o.horario) return !1;
  let s = prFaseHorario(o.horario, map.reloj ?? 0);
  return s.fase === `encendido` && s.hace <= (o.golpe.dura ?? o.horario.dura ?? 0) && (o.golpe.radio === void 0 ? prPuntoEnForma(o.forma, pos, S.bodyRadius) : prGolpeAlcanza(o, pos))
}

function R(e, t, n = null, r = prRiesgoBot ?? !1) {
  let gas = r === !0 || !!r?.gas,
    lava = !!r?.lava;
  if (!lava && be(e, t) || !gas && ge(e, t) || xe(e, t) !== null || e.avisos?.some(e => e.obstaculo.tipo !== `cerco` && (prPuntoEnForma(e.obstaculo.forma, t, S.bodyRadius) || e.obstaculo.golpe !== void 0 && prGolpeAlcanza(e.obstaculo, t))) || e.avisos && e.obstaculos.some(o => o.tipo === `geiser` && prPuntoEnForma(o.forma, t, S.bodyRadius) || hurtsNow(e, o, t))) return !0;
  let i = r?.cinta ? null : pe(e, t);
  if (i && !da(e, i, t, n)) return !0;
  if (gas) return !1;
  let a = la(e);
  return a !== null && ge(a, t)
}

function ua(e, t) {
  let n = e.direccion,
    r = e.forma;
  if (!n || r.forma !== `rect`) return null;
  let i = 1 / 0;
  if (n.x > 0 && (i = Math.min(i, (r.xMax - t.x) / n.x)), n.x < 0 && (i = Math.min(i, (r.xMin - t.x) / n.x)), n.z > 0 && (i = Math.min(i, (r.zMax - t.z) / n.z)), n.z < 0 && (i = Math.min(i, (r.zMin - t.z) / n.z)), !Number.isFinite(i)) return null;
  let a = Math.max(0, i);
  return {
    x: t.x + n.x * a,
    z: t.z + n.z * a
  }
}

function da(e, t, n, r) {
  let i = r ? ua(t, n) : null;
  if (!r || !i) return !1;
  let a = L.cintaBorde;
  return Math.abs(i.x) < e.halfWidth - a && i.z > a && i.z < e.depth - a && C(i, r) <= C(n, r) - L.cintaGanancia
}
var fa = 4,
  pa = 3;

function ma(e, t, n, r) {
  if (!e.obstaculos.some(e => e.tipo === `cinta`)) return !1;
  let i = Math.max(1, Math.ceil(C(t, n) / fa));
  for (let a = 1; a <= i; a++) {
    let o = {
        x: t.x + (n.x - t.x) * a / i,
        z: t.z + (n.z - t.z) * a / i
      },
      s = pe(e, o, pa);
    if (s && !da(e, s, o, r)) return !0
  }
  return !1
}
var ha = 24,
  ga = 300;

function _a(e, t, n, r, i) {
  let a = Math.max(1, Math.ceil(C(t, r) / fa));
  for (let o = 1; o <= a; o++) {
    let s = {
        x: t.x + (r.x - t.x) * o / a,
        z: t.z + (r.z - t.z) * o / a
      },
      c = pe(e, s, pa);
    if (!c || da(e, c, s, i) || c.forma.forma !== `rect`) continue;
    let l = c.forma,
      u = l.xMax - l.xMin >= l.zMax - l.zMin,
      d = (l.xMin + l.xMax) / 2,
      f = (l.zMin + l.zMax) / 2,
      p = u ? [{
        x: l.xMin - ha,
        z: f
      }, {
        x: l.xMax + ha,
        z: f
      }] : [{
        x: d,
        z: l.zMin - ha
      }, {
        x: d,
        z: l.zMax + ha
      }],
      m = {
        x: t.x + n.x * ga,
        z: t.z + n.z * ga
      },
      h = e => C(t, e) + C(e, m),
      [g, _] = p,
      v = h(g) <= h(_) ? g : _;
    return Math.sign(n.x * (v.z - t.z) - n.z * (v.x - t.x))
  }
  return 0
}

function va(e, t, n) {
  if (je(e, t, n + L.margenCuerda)) return !0;
  let r = Ue(e, t, n + L.margenCerco);
  return r !== null && r.dana !== !1
}
var ya = [1, 2, -1, -2, 3, -3];

function z(e, t) {
  let n = (t % 8 + 8) % 8,
    r = [1, Math.SQRT1_2, 0, -Math.SQRT1_2, -1, -Math.SQRT1_2, 0, Math.SQRT1_2][n] ?? 1,
    i = [0, Math.SQRT1_2, 1, Math.SQRT1_2, 0, -Math.SQRT1_2, -1, -Math.SQRT1_2][n] ?? 0;
  return {
    x: e.x * r - e.z * i,
    z: e.x * i + e.z * r
  }
}

function ba(e) {
  let t = Math.sqrt(e.x * e.x + e.z * e.z);
  return t > 0 ? {
    x: e.x / t,
    z: e.z / t
  } : null
}

function xa(e, t) {
  return e.superficie === `hielo` ? (t.x * t.x + t.z * t.z) / (2 * S.hielo.frenado) : 0
}

function Sa(e, t, n, r) {
  if (e.obstaculos.length === 0) return {
    dir: n,
    giro: 0
  };
  let i = ba(n);
  if (!i) return {
    dir: n,
    giro: 0
  };
  let a = r.radio ?? S.bodyRadius,
    o = Math.max(L.pruebaMinima, r.mira),
    s = r.rival ?? null,
    c = {
      gas: !!r.gasInofensivo,
      lava: !!r.lavaInofensiva,
      cinta: !!r.cintaInofensiva
    },
    l = R(e, t, s, c),
    u = va(e, t, a),
    d = n => {
      let d = n === 0 ? i : z(i, n),
        f = Ie(e, t, {
          x: t.x + d.x * o,
          z: t.z + d.z * o
        }, a, {
          sobreHoyos: r.sobreHoyos,
          vuela: r.vuela
        }),
        p = f.x - t.x,
        m = f.z - t.z,
        h = p * d.x + m * d.z >= L.avanceMinimo * o,
        g = {
          x: t.x + p / 2,
          z: t.z + m / 2
        },
        _ = u || !va(e, f, a);
      return {
        sirve: h && _ && (l || !R(e, f, s, c) && !R(e, g, s, c) && (c.cinta || !ma(e, t, f, s))),
        llega: f
      }
    };
  if (r.previo && d(r.previo).sirve) return {
    dir: z(i, r.previo),
    giro: r.previo
  };
  let f = d(0);
  if (f.sirve) return {
    dir: n,
    giro: 0
  };
  let p = i.x * (f.llega.z - t.z) - i.z * (f.llega.x - t.x),
    m = Math.abs(p) > .05 * o ? 0 : _a(e, t, i, f.llega, s),
    h = Math.abs(p) > .05 * o ? Math.sign(p) : m || Math.sign(r.lado) || 1;
  for (let e of ya) {
    let t = e * h;
    if (d(t).sirve) return {
      dir: z(i, t),
      giro: t
    }
  }
  return {
    dir: {
      x: 0,
      z: 0
    },
    giro: 0
  }
}
var Ca = Array.from({
  length: 16
}, (e, t) => ({
  x: we.cos(t * Math.PI / 8),
  z: we.sin(t * Math.PI / 8)
}));

function wa(e, t, n = S.bodyRadius) {
  for (let r = 1; r <= L.anillosLava; r++)
    for (let i of Ca) {
      let a = Ee(e, {
        x: t.x + i.x * r * L.anilloLava,
        z: t.z + i.z * r * L.anilloLava
      });
      if (!R(e, a) && ke(e, a, n)) return a
    }
  return null
}

function Ta(e, t) {
  return e.obstaculos.length === 0 || !R(e, t) ? t : wa(e, t) ?? t
}

function Ea(e, t, n, r = L.anchoLinea) {
  return e.obstaculos.length === 0 || De(e, t, n, r) === null
}

function Da(e, t, n, r, i = S.bodyRadius) {
  let a = ba({
    x: n.x - t.x,
    z: n.z - t.z
  });
  if (!a) return null;
  let o = {
      x: -a.z,
      z: a.x
    },
    s = Math.sign(r) || 1,
    c = {
      1: !1,
      [-1]: !1
    };
  for (let r = 1; r <= L.pasosLinea; r++)
    for (let a of [s, -s]) {
      if (c[a]) continue;
      let s = r * L.pasoLinea * a,
        l = {
          x: t.x + o.x * s,
          z: t.z + o.z * s
        };
      if (!ke(e, l, i)) c[a] = !0;
      else if (!(R(e, l) || va(e, l, i)) && Ea(e, l, n)) return {
        punto: l,
        lado: a
      }
    }
  return null
}

function Oa(e, t, n, r = !1, i) {
  let a = n[0] ?? {
    x: 0,
    z: 0
  };
  if (e.obstaculos.length === 0) return a;
  let o = e.superficie === `hielo` && prResbala(i),
    s = Ti(e, r, i),
    c = o ? L.esquivaMinimaHielo : L.esquivaMinima;
  for (let a of n) {
    let n = Ei(e, t, a, r, i),
      l = n.x - t.x,
      u = n.z - t.z;
    if (!(Math.sqrt(l * l + u * u) < c * s || R(e, n) || va(e, n, S.bodyRadius)) && (!o || ke(e, n, S.bodyRadius + L.margenHielo))) return a
  }
  return a
}
var ka = 170,
  Aa = 80;

function ja(e, t, n) {
  let r = null,
    i = ka,
    a = C(t, n) + Aa;
  for (let o of e.obstaculos) {
    if (o.tipo !== `baldosa`) continue;
    let s = Pe(e, o);
    if (!s) continue;
    let c = Te(o.forma),
      l = C(t, c);
    l >= i || l >= C(n, c) || C(n, Te(s.forma)) < a || De(e, t, c, S.bodyRadius) === null && (r = o, i = l)
  }
  return r
}

function Ma(e) {
  return [e, z(e, 1), z(e, -1), z(e, 4), z(e, 3), z(e, -3)]
}
var Na = {
  vidaBaja: .35
};

function Pa(e, t, n, r) {
  // Stats rework: the same computed stats as the real hit
  let PS = window.__PR_STATS,
    i = Se({
    calc: !!PS,
    poder: n.poder,
    clase: n.clase,
    tipoAtaque: n.tipo,
    atacante: {
      stats: PS ? PS.todas(e) : e.combatStats,
      tipos: e.tipos,
      quemado: e.isBurned,
      nivel: e.nivel
    },
    defensor: {
      stats: PS ? PS.todas(t) : t.combatStats,
      tipos: t.tipos,
      nivel: t.nivel
    },
    matriz: r
  });
  return We(i.dano) / Math.max(1, t.maxHp)
}

function Fa(e, t, n) {
  return n <= 0 || e.fraccion === null || e.deEstado ? !0 : t < Na.vidaBaja ? e.fraccion > 0 : e.fraccion >= n
}

function Ia(e, t, n, r, i) {
  if (!e.canDash) return !1;
  if (i <= 0) return !0;
  let a = n.find(e => e === t.owner);
  return Fa({
    fraccion: t.move && a ? Pa(a, e, t.move, r) : null,
    deEstado: t.move?.clase === `estado`
  }, e.hp / Math.max(1, e.maxHp), i)
}
var La = class {
  giro = 0;
  giroHasta = 0;
  sinLineaDesde = null;
  ladoLinea = 1;
  rival = null;
  gasInofensivo = !1;
  lavaInofensiva = !1;
  cintaInofensiva = !1;
  verRival(e) {
    this.rival = e
  }
  reiniciar() {
    this.giro = 0, this.sinLineaDesde = null
  }
  caminar(e, t, n, r, i, a) {
    if (y(e).obstaculos.length === 0) return e.move(t.x, t.z, n);
    let o = this.rumbo(e, t, r, i, a);
    return e.move(o.x, o.z, n)
  }
  rumbo(e, t, n, r, i) {
    let a = y(e);
    if (a.obstaculos.length === 0) return t;
    let o = n < this.giroHasta ? this.giro : null,
      s = e.speed * r + (a.superficie === `hielo` && prResbala(e) ? xa(a, e.vel) : 0),
      c = Sa(a, e.pos, t, {
        mira: s,
        lado: i,
        previo: o,
        rival: this.rival,
        sobreHoyos: (e.porArriba ?? Ve(a, e.key)) || !!(a.volantesSobreHoyos && e.objetos?.lleva?.(`botas`)),
        vuela: !!window.__PR_CLIMA?.pisa && !window.__PR_CLIMA.pisa(e),
        ...this.gasInofensivo ? {
          gasInofensivo: !0
        } : {},
        ...this.lavaInofensiva ? {
          lavaInofensiva: !0
        } : {},
        ...this.cintaInofensiva ? {
          cintaInofensiva: !0
        } : {}
      }),
      l = a.superficie === `hielo` && prResbala(e) ? Ba(e.speed) : L.mantener;
    return c.giro !== 0 && c.giro !== o && (this.giroHasta = n + l), this.giro = c.giro, c.dir
  }
  puntoDeLinea(e, t, n, r, i) {
    let a = y(e);
    if (a.obstaculos.length === 0) return null;
    if (Ea(a, e.pos, t.pos)) return this.sinLineaDesde = null, null;
    if (this.sinLineaDesde ??= n, n - this.sinLineaDesde < r || !i()) return null;
    let o = Da(a, e.pos, t.pos, this.ladoLinea);
    return o ? (this.ladoLinea = o.lado, o.punto) : null
  }
};

function Ra(e, t) {
  return !Be(e.id, `proyectil`) && !Be(e.id, `rayo`) ? !1 : !((N(e.id)?.bot?.lead?.(e, t) ?? 0) > 0)
}

function za(e, t) {
  let n = y(e);
  return n.obstaculos.length > 0 && De(n, t.pos, e.pos, t.radio) !== null
}

function Ba(e) {
  return Math.max(L.mantener, Math.SQRT2 * e / S.hielo.aceleracion)
}
var B = {
    dodgeDistance: 75,
    dodgeHorizon: 160,
    dodgeChance: de,
    protectSoon: .3,
    protectClose: 60,
    jumpSoon: .3,
    jumpChance: .9,
    dashOutClose: 90,
    peelOutHp: .35,
    escapeHp: .35,
    escapeClose: 55,
    escapeEvery: 4
  },
  // The attacks of a child and of its side are no threat to each other
  childsSide = (ctx, owner, e) => !!(e.__madre || owner?.__madre) && ctx.ladoDe?.(owner) === ctx.ladoDe?.(e),
  Va = class {
    perillas;
    reloj = 0;
    azar = St;
    vistoDesde = new WeakMap;
    ataqueDesde = new WeakMap;
    amenazas = 0;
    esquivados = 0;
    contados = new WeakSet;
    esquivadosYa = new WeakSet;
    cercaAmenazas = 0;
    cercaProtegidos = 0;
    protecciones = 0;
    cercaContado = new WeakMap;
    cercaTapado = new WeakMap;
    protegeDe = new WeakMap;
    reaccionDe = new WeakMap;
    leeProyectil = new WeakMap;
    dashOutLeft = 0;
    golpesVistos = 0;
    escapeTimer = 2;
    constructor(e) {
      this.perillas = e
    }
    cuadro(e, t) {
      this.reloj = e, this.azar = t
    }
    pasar(e) {
      this.escapeTimer -= e, this.dashOutLeft -= e
    }
    nuevaVida(e) {
      this.dashOutLeft = 0, this.golpesVistos = e.hitsTaken
    }
    get metrica() {
      return {
        amenazas: this.amenazas,
        esquivados: this.esquivados,
        cercaAmenazas: this.cercaAmenazas,
        cercaProtegidos: this.cercaProtegidos,
        protecciones: this.protecciones
      }
    }
    get escapeListo() {
      return this.escapeTimer <= 0
    }
    mirar(e, t) {
      for (let n of t.actors) {
        if (n === e) continue;
        n.isAttacking ? this.ataqueDesde.has(n) || this.ataqueDesde.set(n, this.reloj) : this.ataqueDesde.delete(n);
        let t = this.ataqueDesde.get(n);
        t !== void 0 && this.cercaContado.get(n) !== t && C(e.pos, n.pos) < B.protectClose && e.moves.some(e => e.familia === `proteccion`) && (this.cercaContado.set(n, t), this.cercaAmenazas++)
      }
      this.mirarProyectiles(e, t)
    }
    mirarProyectiles(e, t) {
      let ctx = t;
      for (let n of Tn(t)) {
        if (n.owner === e || childsSide(ctx, n.owner, e)) continue;
        let t = typeof n.owner == `object` && n.owner !== null ? n.owner : null;
        if (this.vistoDesde.has(n) || this.vistoDesde.set(n, (t && this.ataqueDesde.get(t)) ?? this.reloj), this.contados.has(n)) continue;
        let r = Wa(e, n);
        r.along > 0 && r.along <= B.dodgeHorizon && r.perp < n.radio + e.radioDeGolpe && !za(e, n) && (this.contados.add(n), this.amenazas++)
      }
    }
    esquivar(e, t) {
      if (!e.canDash && !e.canJump) return !1;
      for (let n of Tn(t)) {
        if (n.owner === e || childsSide(t, n.owner, e) || n.contacto !== void 0 && !this.perillas.leeContacto) continue;
        let r = {
            x: e.x - n.pos.x,
            z: e.z - n.pos.z
          },
          i = Math.hypot(n.vel.x, n.vel.z) || 1,
          a = Ga(e, n);
        if (a === null || !this.loLee(n) || !this.reacciono(n)) continue;
        let o = -Math.sign(r.x * n.vel.z - r.z * n.vel.x) || 1,
          s = {
            x: -n.vel.z / i * o,
            z: n.vel.x / i * o
          };
        if (qt(n.contacto) && n.move?.id !== `flamethrower` && a / i <= B.jumpSoon && this.azar.siguiente() < B.jumpChance && Mi(t, e)) return this.esquivo(n), !0;
        if (Ia(e, n, t.actors, t.matriz, this.perillas.reservaEsquiva)) return ji(t, e, Oa(y(e), e.pos, Ma(s), e.conFlotador, e)) ? (this.esquivo(n), !0) : !1
      }
      return !1
    }
    proteccion(e, t, n, r) {
      if (e.isBusy) return null;
      let i = e.moves.find(t => t.familia === `proteccion` && !window.__PR_Z?.strikes?.(e, t) && e.canCast(t) && !dt(t.clase, e.isTaunted));
      return !i || !this.amenaza(e, t, n, B.protectSoon + r) || e.canDash && this.azar.siguiente() < .5 ? null : i
    }
    amenaza(e, t, n, r = B.protectSoon) {
      let ctx = n,
        i = this.ataqueDesde.get(t),
        a = t.isAttacking && i !== void 0 && this.reloj - i >= this.reaccionA(t, i) && C(e.pos, t.pos) < B.protectClose && this.seProtegeDe(t, i),
        o = !1;
      for (let t of Tn(n)) {
        if (t.owner === e || childsSide(ctx, t.owner, e) || t.contacto !== void 0 && !this.seProtegeDe(t, 0) || za(e, t)) continue;
        let n = Math.hypot(t.vel.x, t.vel.z) || 1,
          {
            along: i,
            perp: a
          } = Wa(e, t);
        i > 0 && i / n < r && a < t.radio + e.radioDeGolpe && this.reacciono(t) && (o = !0)
      }
      return !a && !o ? null : {
        cerca: a && i !== void 0 ? i : null
      }
    }
    contarProteccion(e, t) {
      this.protecciones++;
      let n = t.cerca;
      n !== null && this.cercaContado.get(e) === n && this.cercaTapado.get(e) !== n && (this.cercaTapado.set(e, n), this.cercaProtegidos++)
    }
    notarGolpes(e, t, n) {
      e.hitsTaken !== this.golpesVistos && (this.golpesVistos = e.hitsTaken, C(e.pos, t.pos) < B.dashOutClose && (n || e.hp / e.maxHp < B.peelOutHp) && (this.dashOutLeft = 1))
    }
    salirConDash(e, t, n) {
      return this.dashOutLeft <= 0 || !e.canDash ? !1 : (this.dashOutLeft = 0, this.dashDeHuida(e, t, n))
    }
    teletransporte(e, t, n) {
      if (this.escapeTimer > 0 || e.isBusy) return null;
      let r = Ha(e);
      if (!r) return null;
      let i = C(e.pos, t.pos),
        a = e.hp / e.maxHp < B.escapeHp && i < n,
        s = i < B.escapeClose && t.isAttacking;
      if (!s) this.teleDe = null;
      else if (this.teleDe !== t) this.teleDe = t, this.teleSi = this.azar.siguiente() < .4;
      let o = s ? !!this.teleSi : !1;
      if (!s && i < B.escapeClose && this.reloj >= (this.teleAzarEn || 0)) this.teleAzarEn = this.reloj + 1, o = this.azar.siguiente() < .02;
      return !a && !o ? null : (this.escapeTimer = B.escapeEvery, this.teleDe = null, r)
    }
    escapar(e, t, n) {
      let r = Ha(e);
      return r ? (this.escapeTimer = B.escapeEvery, r) : !e.canDash || !this.dashDeHuida(e, t, n) ? null : (this.escapeTimer = B.escapeEvery / 2, `dash`)
    }
    dashDeHuida(e, t, n) {
      return ji(n, e, Oa(y(e), e.pos, Ma(Ua(y(n), e.pos, t.pos)), e.conFlotador, e))
    }
    seProtegeDe(e, t) {
      if (this.perillas.leeContacto) return !0;
      let n = this.perillas.protegeContacto;
      if (n <= 0) return !1;
      if (n >= 1) return !0;
      let r = this.protegeDe.get(e);
      if (r && r.desde === t) return r.si;
      let i = this.azar.siguiente() < n;
      return this.protegeDe.set(e, {
        desde: t,
        si: i
      }), i
    }
    loLee(e) {
      let t = this.leeProyectil.get(e);
      return t === void 0 && this.leeProyectil.set(e, t = this.azar.siguiente() < B.dodgeChance * this.perillas.esquiva), t
    }
    reacciono(e) {
      let t = this.vistoDesde.get(e) ?? this.reloj;
      return this.vistoDesde.has(e) || this.vistoDesde.set(e, t), this.reloj - t >= this.reaccionA(e, 0)
    }
    reaccionA(e, t) {
      let n = this.perillas;
      if (!(n.ruidoReaccion > 0)) return n.reaccion;
      let r = this.reaccionDe.get(e);
      if (r && r.desde === t) return r.r;
      let i = n.reaccion * (1 + n.ruidoReaccion * (2 * this.azar.siguiente() - 1));
      return this.reaccionDe.set(e, {
        desde: t,
        r: i
      }), i
    }
    esquivo(e) {
      this.contados.has(e) && !this.esquivadosYa.has(e) && (this.esquivadosYa.add(e), this.esquivados++)
    }
  };

function Ha(e) {
  return e.moves.find(t => t.familia === `teletransporte` && e.canCast(t) && !dt(t.clase, e.isTaunted))
}

function Ua(e, t, n) {
  return b(t, ar(t, n, 60, e))
}

function Wa(e, t) {
  let n = {
      x: e.x - t.pos.x,
      z: e.z - t.pos.z
    },
    r = Math.hypot(t.vel.x, t.vel.z) || 1;
  return {
    along: (n.x * t.vel.x + n.z * t.vel.z) / r,
    perp: Math.abs((n.x * t.vel.z - n.z * t.vel.x) / r)
  }
}

function Ga(e, t) {
  let {
    along: n,
    perp: r
  } = Wa(e, t);
  return n <= 0 || n > B.dodgeHorizon || r > B.dodgeDistance || za(e, t) ? null : n
}
var Ka = {
  nieblaMargen: 40,
  flanco: 1,
  gasBusca: 240,
  gasCentro: .45,
  // The cloud is only a refuge while the rival is this close to its edge (it gets poisoned if it follows)
  gasRival: 70,
  histeresis: 30
};

function qa(e, t) {
  let n = y(e);
  if (!(n.niebla || window.__PR_NIEBLA_CLIMA)) return Ct(e, t);
  let r = wt(e, t),
    i, a = 1 / 0;
  for (let o of bt(e, t)) {
    if (!Ut(Rt(n, r, o))) continue;
    let e = C(t.pos, o.pos);
    e < a && (a = e, i = o)
  }
  return i
}
var Ja = class {
  punto = null;
  reiniciar() {
    this.punto = null
  }
  rumbo(e, t) {
    let n = Ya(e);
    this.punto ??= n.reduce((e, r, i) => C(t, r) < C(t, n[e] ?? r) ? i : e, 0);
    let r = n[this.punto];
    return r && C(t, r) <= 20 && (this.punto = (this.punto + 1) % n.length, r = n[this.punto]), r ? {
      x: r.x - t.x,
      z: r.z - t.z
    } : null
  }
};

function Ya(e) {
  let [t, n, r] = [e.halfWidth * .5, e.depth * .3, e.depth * .7];
  return [{
    x: -t,
    z: n
  }, {
    x: t,
    z: n
  }, {
    x: t,
    z: r
  }, {
    x: -t,
    z: r
  }]
}

function Xa(e) {
  return e.tipo === `lava` && e.efecto === `veneno` && e.forma.forma === `circulo`
}

function prLavaCirculo(e) {
  return e.tipo === `lava` && (e.efecto ?? `lava`) === `lava` && e.forma.forma === `circulo`
}

function Za(e, t, n, cual = Xa) {
  let r = null,
    i = 1 / 0;
  for (let a of e.obstaculos) {
    if (!cual(a) || a.forma.forma !== `circulo`) continue;
    let e = {
        x: a.forma.x,
        z: a.forma.z
      },
      o = C(t, e);
    o > Ka.gasBusca || C(n, e) > Ka.gasBusca || o >= i || (r = {
      centro: e,
      radio: a.forma.radio
    }, i = o)
  }
  return r
}

function Qa(e) {
  // e.estado keeps the last choice: every border has a margin so the AI does not flip direction each frame
  let s = e.estado;
  if (e.gas || e.lava) {
    let t = e.gas && Za(e.mapa, e.yo, e.rival) || e.lava && Za(e.mapa, e.yo, e.rival, prLavaCirculo);
    // Against a rival that keeps its distance the cloud is a trap (a still target): fight normally.
    // Inside, strafe instead of standing at the centre.
    s.refugio = !!t && C(e.rival, t.centro) <= t.radio + Ka.gasRival + (s.refugio ? Ka.histeresis : 0);
    if (s.refugio) {
      let d = C(e.yo, t.centro);
      s.alCentro = d > t.radio * (s.alCentro ? Ka.gasCentro * .5 : Ka.gasCentro);
      return s.alCentro ? b(e.yo, t.centro) : e.costado
    }
  }
  let t = e.niebla ? Dt(e.mapa) : null;
  if (!t) return e.quiere;
  let n = b(e.yo, e.rival),
    r = C(e.yo, e.rival),
    {
      costado: i
    } = e,
    {
      nitido: a
    } = t;
  // Fog: approach from out of sight while ready / back off while not, with a margin at the visibility edge
  s.lejos = r > a + (s.lejos ? -Ka.histeresis / 2 : Ka.histeresis / 2);
  s.cerca = r < a + Ka.nieblaMargen + (s.cerca ? Ka.histeresis / 2 : -Ka.histeresis / 2);
  return e.listo ? s.lejos ? {
    x: n.x + i.x * Ka.flanco,
    z: n.z + i.z * Ka.flanco
  } : e.quiere : s.cerca ? {
    x: i.x * .4 - n.x,
    z: i.z * .4 - n.z
  } : i
}
var V = {
  paciencia: 4,
  emboscada: 220,
  pelea: 4,
  llego: .45,
  vidaBaja: .35,
  eligeBien: .5,
  cercaMin: xt.cerca + 40,
  ideal: 180,
  pesoCamino: 1,
  viaje: 160,
  // Without seeing any rival: how long it stays hidden, and how near a hole it has to look to be sure that nobody is there
  // (closer than what gives away whoever hides)
  esperaSinVer: 8,
  mira: xt.cerca * .75,
  // Range it keeps with a rival it has found in a hole: from further away it would lose it again
  pegado: xt.cerca * .5
};

function $a(e) {
  return e.obstaculos.flatMap(e => e.tipo === `sombra` && e.forma.forma === `circulo` ? [{
    centro: {
      x: e.forma.x,
      z: e.forma.z
    },
    radio: e.forma.radio
  }] : [])
}

function eo(e, t, n, r, i, a) {
  let o = e.map((e, t) => t).filter(t => t !== a || e.length === 1);
  if (o.length === 0) return null;
  let s = a => {
    let o = e[a];
    return i < V.vidaBaja ? -C(o.centro, n) : r < V.eligeBien ? C(t, o.centro) : (C(o.centro, n) < V.cercaMin ? 1e4 : 0) + Math.abs(C(o.centro, n) - V.ideal) + C(t, o.centro) * V.pesoCamino
  };
  return o.reduce((e, t) => s(t) < s(e) ? t : e)
}
var to = class {
    perilla;
    fase = `ir`;
    sombra = null;
    ultima = null;
    desde = 0;
    golpes = null;
    // Without seeing any rival: since when it waits hidden, and the holes it has already looked into
    esperaDesde = null;
    mirados = new Set;
    constructor(e) {
      this.perilla = e
    }
    rivalSeen() {
      this.esperaDesde = null, this.mirados.clear()
    }
    // No rival in sight in AMBUSH: hidden, it stays for a while; then it looks into the holes, first the one nearest to where it
    // last saw a rival, and hides again if there is nobody. lastSeen: that place, or null
    withoutRival(now, me, lastSeen) {
      let holes = $a(me.mapa);
      if (!holes.length) return null;
      let hit = this.golpes !== null && me.hitsTaken > this.golpes;
      this.golpes = me.hitsTaken;
      if (this.activo(me) && me.hundido && !hit) {
        this.esperaDesde ??= now;
        if (now - this.esperaDesde < V.esperaSinVer) return {
          x: 0,
          z: 0
        }
      } else hit && (this.esperaDesde = -1 / 0);
      holes.forEach((h, i) => C(me.pos, h.centro) < V.mira && this.mirados.add(i));
      let from = lastSeen ?? me.pos,
        left = holes.map((h, i) => i).filter(i => !this.mirados.has(i));
      if (!left.length) return this.rivalSeen(), {
        x: 0,
        z: 0
      };
      let next = left.reduce((a, b) => C(from, holes[b].centro) < C(from, holes[a].centro) ? b : a);
      return b(me.pos, holes[next].centro)
    }
    activo(e) {
      return this.perilla > 0 && e.seEscondeEnSombras && e.mapa.obstaculos.some(e => e.tipo === `sombra`)
    }
    reiniciar() {
      this.fase = `ir`, this.sombra = null, this.ultima = null, this.golpes = null, this.rivalSeen()
    }
    tiro(e) {
      this.fase === `ir` || this.fase === `pelear` && e - this.desde < V.pelea || (this.ultima = this.sombra ?? this.ultima, this.sombra = null, this.fase = `ir`)
    }
    get paciencia() {
      return V.paciencia * this.perilla
    }
    rumbo(e, t, n) {
      if (!this.activo(t)) return null;
      // Hit: hiding is no use, it comes out and fights. Each new hit restarts the time it fights before hiding again
      let g = this.golpes;
      this.golpes = t.hitsTaken, g !== null && t.hitsTaken > g && (this.fase === `pelear` || (this.ultima = this.sombra ?? this.ultima), this.fase = `pelear`, this.desde = e);
      let r = $a(t.mapa);
      if (this.fase === `pelear`) return null;
      let i = t.hp / Math.max(1, t.maxHp);
      (this.fase === `ir` || this.sombra === null) && (this.sombra = eo(r, t.pos, n, this.perilla, i, this.ultima));
      let a = this.sombra === null ? void 0 : r[this.sombra];
      if (!a || this.fase === `ir` && i >= V.vidaBaja && C(t.pos, a.centro) > V.viaje) return null;
      let o = C(t.pos, a.centro) <= a.radio * V.llego;
      return this.fase === `ir` && o ? (this.fase = `esperar`, this.desde = e) : this.fase === `esperar` && !o && (this.fase = `ir`), this.fase === `esperar` && (e - this.desde >= this.paciencia || C(t.pos, n) < xt.cerca) ? (this.fase = `pelear`, this.desde = e, null) : this.fase === `ir` ? b(t.pos, a.centro) : {
        x: 0,
        z: 0
      }
    }
    retieneTiro(e, t) {
      return !this.activo(e) || this.fase !== `esperar` || !e.hundido ? !1 : C(e.pos, t) > V.emboscada
    }
  },
  no = {
    tope: 1.5,
    cada: 6
  },
  ro = class {
    huida = null;
    listaEn = 0;
    reiniciar() {
      this.huida = null
    }
    paso(e, t, n, r, i) {
      if (this.huida && i > this.huida.hasta && (this.huida = null), !this.huida) {
        if (!r || i < this.listaEn) return null;
        let a = ja(e, t, n);
        if (!a) return null;
        this.huida = {
          baldosa: a,
          hasta: i + no.tope
        }, this.listaEn = i + no.cada
      }
      let a = this.huida.baldosa,
        o = xe(e, t);
      return o === a ? `encima` : o ? (this.huida = null, null) : b(t, Te(a.forma))
    }
  },
  io = {
    quieto: 40,
    radial: 20,
    compromiso: .4,
    margenDeFreno: 30
  };

function H(e) {
  return Math.sqrt(e.x * e.x + e.z * e.z)
}

function ao(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.sqrt(i * i + a * a),
    s = H(t);
  if (!(s > 0)) {
    let t = H(e);
    return t > r ? {
      x: -e.x / t,
      z: -e.z / t
    } : null
  }
  if (o <= r) return s >= n || H(e) < s ? {
    x: t.x / s,
    z: t.z / s
  } : null;
  let c = i * i + a * a,
    l = e.x * i + e.z * a,
    u = e.x * e.x + e.z * e.z - n * n,
    d = l * l - c * u;
  if (d < 0) return {
    x: i / o,
    z: a / o
  };
  let f = (-l + Math.sqrt(d)) / c,
    p = e.x + f * i,
    m = e.z + f * a,
    h = Math.sqrt(p * p + m * m);
  return h > 0 ? o < io.margenDeFreno && p * e.x + m * e.z < 0 ? null : {
    x: p / h,
    z: m / h
  } : {
    x: i / o,
    z: a / o
  }
}

function oo(e, t, n) {
  return Math.min(t, Math.sqrt(2 * n * Math.max(0, e)))
}

function so(e, t, n, r, i, a, o) {
  let s = H(e);
  if (!(s > 0)) return {
    x: 0,
    z: 0
  };
  let c = {
      x: e.x / s * i,
      z: e.z / s * i
    },
    l = c.x * t.x + c.z * t.z,
    u = o.x * t.x + o.z * t.z,
    d = l - u,
    f = oo(d > 0 ? n - r : r - n, 1 / 0, a);
  if (Math.abs(d) <= f) return c;
  let p = Math.max(-i, Math.min(i, u + (d > 0 ? f : -f))),
    m = {
      x: c.x - t.x * l,
      z: c.z - t.z * l
    },
    h = H(m),
    g = Math.sqrt(Math.max(0, i * i - p * p)),
    _ = h > g ? g / h : 1;
  return {
    x: t.x * p + m.x * _,
    z: t.z * p + m.z * _
  }
}

function co(e, t) {
  let n = H(e);
  return n > 0 ? {
    x: e.x / n * t,
    z: e.z / n * t
  } : {
    x: 0,
    z: 0
  }
}
var lo = {
  x: 0,
  z: 0
};

function uo(e, t, n, r, i, a) {
  return r ? co(b(e.pos, r), oo(C(e.pos, r), e.rapidez, e.freno)) : so(n, b(e.pos, t.pos), C(e.pos, t.pos), i, e.rapidez, e.freno, a ? t.vel : lo)
}

function fo(e, t, n, r, i) {
  let a = H(e);
  return ao(n, a > 0 ? co({
    x: e.x / a,
    z: e.z / a
  }, t) : {
    x: 0,
    z: 0
  }, r, i)
}

function po(e) {
  return S.hielo.aceleracion * e
}
var mo = class {
    franja = null;
    desde = 0;
    distancia(e, t, n, r) {
      let i = e > t + n ? 1 : e < t - n ? -1 : 0,
        a = Math.abs(e - t) > 2 * n;
      return (this.franja === null || i !== this.franja && (r - this.desde >= io.compromiso || a)) && (this.franja = i, this.desde = r), this.franja === 1 ? Math.max(e, t + n + 1) : this.franja === -1 ? Math.min(e, t - n - 1) : Math.min(t + n, Math.max(t - n, e))
    }
    reiniciar() {
      this.franja = null
    }
  },
  ho = class {
    previo = null;
    sentido = 0;
    ultimo = null;
    rango = 0;
    heredado = !1;
    recienCortado = !1;
    medir(e, t, n, r, i, a) {
      let {
        d: o,
        rango: s,
        tolerancia: c,
        hacia: l
      } = a;
      (this.ultimo === null || e - this.ultimo > 1.5 * t || s !== this.rango) && this.reiniciar(), this.ultimo = e, this.rango = s, jt(`segundosConduciendo`, t), r && this.previo && r.x * this.previo.x + r.z * this.previo.z < 0 && jt(`inversiones`), r && (this.previo = r);
      let u = H(n);
      i && u > io.quieto && n.x * i.x + n.z * i.z < 0 && jt(`segundosDerrape`, t);
      let d = n.x * l.x + n.z * l.z,
        f = d > io.radial ? 1 : d < -io.radial ? -1 : this.sentido;
      this.sentido !== 0 && f !== this.sentido && !this.heredado && this.vuelta(this.sentido === 1 ? Math.max(0, s - c - o) : Math.max(0, o - s - c)), f !== this.sentido && (this.heredado = this.sentido === 0 && this.recienCortado), this.recienCortado = !1, this.sentido = f
    }
    reiniciar() {
      this.previo = null, this.sentido = 0, this.ultimo = null, this.recienCortado = !0
    }
    vuelta(e) {
      jt(`vueltas`), jt(`sobrepasoSuma`, e)
    }
  },
  U = {
    celda: 8,
    muestra: 3,
    margen: 5
  },
  go = [{
    x: 1,
    z: 0
  }, {
    x: -1,
    z: 0
  }, {
    x: 0,
    z: 1
  }, {
    x: 0,
    z: -1
  }];

function _o(e, t) {
  return !be(e, t) && go.every(n => !be(e, {
    x: t.x + n.x * U.margen,
    z: t.z + n.z * U.margen
  }))
}
var vo = new WeakMap;

function yo(e) {
  return e.obstaculos.some(e => e.tipo === `lava`) && e.obstaculos.some(e => e.tipo === `suelo` && e.forma.forma === `circulo`)
}

function bo(e) {
  if (vo.has(e)) return vo.get(e) ?? null;
  let t = yo(e) ? xo(e) : null;
  return vo.set(e, t), t
}

function xo(e) {
  let t = U.celda,
    n = -e.halfWidth,
    r = Math.floor(2 * e.halfWidth / t),
    i = Math.floor(e.depth / t),
    a = new Uint8Array(r * i);
  for (let o = 0; o < i; o++)
    for (let i = 0; i < r; i++) {
      let s = {
        x: n + (i + .5) * t,
        z: (o + .5) * t
      };
      a[o * r + i] = ke(e, s, S.bodyRadius) && _o(e, s) ? 1 : 0
    }
  return {
    x0: n,
    cols: r,
    filas: i,
    seco: a
  }
}

function So(e, t, n, r = !1) {
  let i = Math.max(1, Math.ceil(Math.hypot(n.x - t.x, n.z - t.z) / U.muestra)),
    a = r ? t => _o(e, t) : t => !be(e, t);
  for (let e = 0; e <= i; e++)
    if (!a({
        x: t.x + (n.x - t.x) * e / i,
        z: t.z + (n.z - t.z) * e / i
      })) return !1;
  return !0
}

function Co(e, t) {
  let n = Math.floor((t.x - e.x0) / U.celda),
    r = Math.floor(t.z / U.celda);
  for (let t = 0; t <= 2; t++)
    for (let i = -t; i <= t; i++)
      for (let a = -t; a <= t; a++) {
        let t = n + a,
          o = r + i;
        if (t >= 0 && o >= 0 && t < e.cols && o < e.filas && e.seco[o * e.cols + t] === 1) return o * e.cols + t
      }
  return -1
}

function wo(e, t, n) {
  let r = new Int32Array(e.cols * e.filas).fill(-1);
  r[t] = t;
  let i = [t];
  for (let t = 0; t < i.length && r[n] === -1; t++) {
    let n = i[t],
      a = n % e.cols,
      o = Math.floor(n / e.cols);
    for (let t = -1; t <= 1; t++)
      for (let s = -1; s <= 1; s++) {
        let c = a + s,
          l = o + t;
        if (s === 0 && t === 0 || c < 0 || l < 0 || c >= e.cols || l >= e.filas) continue;
        let u = l * e.cols + c;
        r[u] === -1 && e.seco[u] === 1 && e.seco[o * e.cols + c] === 1 && e.seco[l * e.cols + a] === 1 && (r[u] = n, i.push(u))
      }
  }
  if (r[n] === -1) return [];
  let a = [n];
  for (let e = n; e !== t; e = r[e]) a.push(r[e]);
  return a.reverse()
}

function To(e, t, n) {
  let r = bo(e);
  if (!r || be(e, t) || be(e, n) || So(e, t, n)) return null;
  let i = Co(r, t),
    a = Co(r, n);
  if (i < 0 || a < 0) return null;
  let o = wo(r, i, a),
    s = e => ({
      x: r.x0 + (e % r.cols + .5) * U.celda,
      z: (Math.floor(e / r.cols) + .5) * U.celda
    });
  for (let n = o.length - 1; n >= 1; n--) {
    let r = s(o[n]);
    if (So(e, t, r, !0) && !De(e, t, r, S.bodyRadius)) return r
  }
  return o.length > 1 ? s(o[1]) : null
}

function Eo(e) {
  (!e.isLocked || e.currentAnim === `Idle` || e.isWalking) && e.play(e.walkAnim, !0)
}
var W = {
  despegue: 15,
  margen: 12,
  enLaPunta: 8,
  sotavento: 75,
  linea: 6,
  // Calm needed after the jump (added to the jumper's own jump time)
  calmaParaSalir: .15,
  pasado: 30
};

function Do(e) {
  for (let t of e.obstaculos)
    if (t.tipo === `hoyo` && t.forma.forma === `afuera`) return t.forma.circulos;
  return null
}

function Oo(e, t) {
  let n = 0,
    r = -1 / 0;
  return e.forEach((e, i) => {
    let a = e.radio - C(t, e);
    a > r && (r = a, n = i)
  }), n
}

function ko(e, t) {
  return C(e, t) - e.radio - t.radio
}

function Ao(e, t, n, r) {
  let i = {
      punto: n,
      salto: null
    },
    a = Do(e);
  if (!a || !ve(e, t, n, jo(a) ? S.bodyRadius : W.linea)) return i;
  let o = Oo(a, t),
    s = No(a, o, Oo(a, n), r - W.despegue - W.margen),
    c = a[o],
    l = s === null ? void 0 : a[s];
  if (!c || !l) return i;
  let u = Mo(e, t, c, l);
  if (u) return {
    punto: u,
    salto: null
  };
  let d = b(c, l),
    f = {
      x: c.x + d.x * (c.radio - W.despegue),
      z: c.z + d.z * (c.radio - W.despegue)
    };
  return {
    punto: f,
    salto: C(t, f) < W.enLaPunta ? d : null
  }
}

function jo(e) {
  return e.some((t, n) => e.some((e, r) => r > n && ko(t, e) < 0))
}

function Mo(e, t, n, r) {
  if (ko(n, r) >= 0) return null;
  let i = C(n, r),
    a = b(n, r),
    o = (n.radio * n.radio - r.radio * r.radio + i * i) / (2 * i),
    s = e => ({
      x: n.x + a.x * e,
      z: n.z + a.z * e
    });
  if (!ke(e, s(o), S.bodyRadius)) return null;
  let c = s(o + W.pasado);
  return ve(e, t, c, S.bodyRadius) ? s(o - W.pasado) : c
}

function No(e, t, n, r) {
  if (t === n) return null;
  let i = e.map(() => 1 / 0),
    a = e.map(() => -1),
    o = e.map(() => !1);
  for (i[t] = 0;;) {
    let t = -1;
    for (let n = 0; n < e.length; n++) !o[n] && (i[n] ?? 1 / 0) < 1 / 0 && (t < 0 || (i[n] ?? 0) < (i[t] ?? 0)) && (t = n);
    if (t < 0 || t === n) break;
    o[t] = !0;
    let s = e[t];
    if (!s) break;
    e.forEach((e, n) => {
      if (o[n] || ko(s, e) > r) return;
      let c = (i[t] ?? 0) + C(s, e);
      c < (i[n] ?? 1 / 0) && (i[n] = c, a[n] = t)
    })
  }
  let s = n;
  for (;
    (a[s] ?? -1) !== -1 && a[s] !== t;) s = a[s] ?? -1;
  return a[s] === t ? s : null
}

function Po(e, t) {
  let n = vt(e);
  return n.fase === `calma` || !e.abismo ? null : ve(e, t, {
    x: t.x + n.lado * W.sotavento,
    z: t.z
  }, W.linea) ? {
    x: -n.lado,
    z: 0
  } : null
}

// Seconds until the recall beam hides the body (RETIRADA_ALTURA) and the whole withdraw (plus the flight to the ball)
function ocultoDe(actor) {
  let min = P.retirada * Hs,
    {
      bajo: b,
      alto: a
    } = RETIRADA_ALTURA,
    h = window.__PR_PASIVAS_COMBATE?.alturaM?.(actor) ?? 0,
    k = Math.min(1, Math.max(0, (h - b.m) / (a.m - b.m)));
  return min + (a.s - min) * k
}

function retiradaDe(actor) {
  return ocultoDe(actor) + P.retirada * (1 - Hs)
}

function Fo(e) {
  return e.speed * duracionSalto(e)
}

function Io(e, t) {
  let n = y(e);
  return Ve(n, e.key) || window.__PR_PASIVAS_COMBATE?.noCae?.(e) || n.volantesSobreHoyos && e.objetos?.lleva?.(`botas`) ? null : Ao(n, e.pos, t, Fo(e))
}
var Lo = class {
    saltoHacia = null;
    seguirSalto(e, t) {
      if (!t.isJumping) return this.saltoHacia = null, !1;
      if (this.saltoHacia) return t.move(this.saltoHacia.x, this.saltoHacia.z, e), !0;
      let n = y(t);
      return n.abismo === !0 && !Ve(n, t.key) && !window.__PR_PASIVAS_COMBATE?.noCae?.(t)
    }
    cuidarse(e, t) {
      let n = y(t);
      if (!n.abismo || !t.canMove || Ve(n, t.key) || window.__PR_PASIVAS_COMBATE?.noCae?.(t)) return !1;
      let r = t.isJumping ? null : Po(n, t.pos);
      return r ? (t.move(r.x, r.z, e) && Eo(t), !0) : !1
    }
    cruzar(e, t, n, r) {
      if (!n.canMove) return !1;
      let i = Io(n, r);
      if (!i || i.punto === r) return !1;
      if (i.salto) return t && this.saltarSiToca(t, n, i), this.saltoHacia && n.move(this.saltoHacia.x, this.saltoHacia.z, e), !0;
      let a = b(n.pos, i.punto);
      return n.move(a.x, a.z, e), !0
    }
    saltarSiToca(e, t, n) {
      if (!n.salto || !t.canJump) return;
      let r = y(t),
        i = r.reloj ?? 0,
        a = _t(r);
      yt(i, a).fase === `calma` && yt(i + duracionSalto(t) + W.calmaParaSalir, a).fase === `calma` && Mi(e, t) && (this.saltoHacia = n.salto)
    }
  },
  Ro = {
    tolerance: 25,
    strafeEvery: 1.4,
    encima: 12,
    deslizar: .7,
    lavaConEsquiva: .3
  },
  zo = class {
    terreno = new La;
    nido = new Lo;
    perillas;
    reloj = 0;
    azar = St;
    quietoLeft = 0;
    strafeSign = 1;
    strafeTimer = 0;
    ultimoVisto = null;
    patrulla = new Ja;
    conduccion = new ho;
    compromiso = new mo;
    baldosa = new ro;
    acecho;
    constructor(e) {
      this.perillas = e, this.acecho = new to(e.acecho)
    }
    cuadro(e, t) {
      this.reloj = e, this.azar = t
    }
    nuevaVida() {
      this.ultimoVisto = null, this.terreno.reiniciar(), this.conduccion.reiniciar(), this.compromiso.reiniciar(), this.baldosa.reiniciar(), this.patrulla.reiniciar(), this.acecho.reiniciar()
    }
    mirarGas(e) {
      this.terreno.gasInofensivo = this.perillas.prefiereGas && y(e).obstaculos.some(Xa) && !He(e.tipos);
      this.terreno.lavaInofensiva = y(e).obstaculos.some(o => o.tipo === `lava` && (o.efecto ?? `lava`) === `lava`) && !!window.__PR_PASIVAS_COMBATE?.sinDanoDelPiso?.(e, `lava`);
      // Same rule as the push itself (curvas pisarCinta): in the "cintasSoloAlPisar" arenas (Faro, Tierra) the
      // conveyors do not move who floats
      this.terreno.cintaInofensiva = y(e).cintasSoloAlPisar === !0 && window.__PR_CLIMA?.pisa?.(e) === !1;
      prRiesgoBot = {
        gas: this.terreno.gasInofensivo,
        lava: this.terreno.lavaInofensiva,
        cinta: this.terreno.cintaInofensiva
      };
      // Same refuge as the gas, in the lava pools, for those it does not hurt
      this.lavaRefugio = this.perillas.prefiereGas && this.terreno.lavaInofensiva
    }
    visto(e) {
      this.ultimoVisto = e, this.patrulla.reiniciar(), this.acecho.rivalSeen()
    }
    pasar(e) {
      this.strafeTimer -= e, this.quietoLeft -= e, !(this.strafeTimer > 0) && (this.strafeTimer = Ro.strafeEvery * (.6 + this.azar.siguiente() * .8), this.strafeSign = this.azar.siguiente() < .5 ? -1 : 1, this.perillas.quieto > 0 && this.azar.siguiente() < this.perillas.quieto && (this.quietoLeft = this.perillas.quietoSegundos))
    }
    buscar(e, t) {
      let hunt = this.acecho.withoutRival(this.reloj, t, this.ultimoVisto);
      if (hunt) return this.animarPaso(t, hunt.x || hunt.z ? this.caminar(e, t, hunt) : !1);
      let n = te(t.pos, this.ultimoVisto);
      if (!n && this.perillas.sufreNiebla && (y(t).niebla || window.__PR_NIEBLA_CLIMA) && (this.ultimoVisto = null, n = this.patrulla.rumbo(y(t), t.pos)), !n) {
        y(t).superficie === `hielo` && prResbala(t) && this.caminar(e, t, {
          x: 0,
          z: 0
        }), t.isWalking && !t.isLocked && t.play(`Idle`, !0);
        return
      }
      let r = oo(H(n), t.speed, this.freno);
      this.caminar(e, t, n, r) && Eo(t)
    }
    rodear(e, t, n, r, i, a) {
      // Its side's Wish star is pending and it is hurt: go stand on it
      let deseo = t.isLocked ? null : window.__PR_ESTRELLA_DESEO?.(t);
      if (deseo) return this.animarPaso(t, this.caminar(e, t, b(t.pos, deseo)));
      let o = y(t).superficie === `hielo` && prResbala(t),
        s = i.rango,
        c = Ro.tolerance,
        l = C(t.pos, n.pos),
        u = o ? this.compromiso.distancia(l, s, c, this.reloj) : l;
      if (u > s && this.cruzarAlOtroLado(e, a, t, n.pos)) return;
      // On top of the rival the direction to it flips every frame (twitching back and forth): keep the last one
      let d = l < Ro.encima && this.haciaPrevio ? this.haciaPrevio : b(t.pos, n.pos);
      this.haciaPrevio = d;
      let f = {
          x: -d.z * this.strafeSign,
          z: d.x * this.strafeSign
        },
        p = r.distancia <= 70 ? .15 : .4,
        m = t.isAttacking && t.isLocked && t.allowMoveWhileLocked,
        // Approach / keep / back off with memory: once backing off it goes on until the middle of the band
        // (and the same approaching), so it does not switch every frame while the rival moves at the band's edge
        modo = u > s + c ? `acerca` : u < s - c ? `aleja` : this.modoDist === `aleja` && u < s ? `aleja` : this.modoDist === `acerca` && u > s ? `acerca` : `rodea`,
        h = {
          d: modo === `acerca` ? Math.max(u, s + c + 1) : modo === `aleja` ? Math.min(u, s - c - 1) : s,
          rango: s,
          tolerancia: c,
          haciaRival: d,
          costado: f,
          rodeo: p,
          cargaCaminando: m
        },
        g = this.quietoLeft > 0 && !m ? {
          x: 0,
          z: 0
        } : ee(h, i.kiteaForzado ? `kitea` : this.perillas.movimiento),
        _ = m ? g : this.rumboDelMapa(t, n, g, f),
        v = m ? null : this.puntoDeLinea(t, n, u, i.apuntado),
        te = v ? b(t.pos, v) : _,
        ne = o && !m ? uo({
          pos: t.pos,
          rapidez: t.speed,
          freno: this.freno
        }, n, _, v, s, this.perillas.movimiento !== `directo`) : o || m ? te : this.salirDelBorde(t, te, f, d),
        re = this.caminar(e, t, ne, o ? H(ne) : void 0);
      this.modoDist = modo;
      if (this.animarPaso(t, re), o) {
        let n = ne.x !== 0 || ne.z !== 0 ? ne : null;
        this.conduccion.medir(this.reloj, e, t.patinada.vel, re ? t.patinada.pedido : null, n, {
          d: l,
          rango: s,
          tolerancia: c,
          hacia: d
        })
      }
    }
    // Once it has to slide out of an edge or corner it keeps that way for a moment; otherwise backing off pulls it
    // straight back into the corner the next frame and it twitches there
    salirDelBorde(t, v, lado, hacia) {
      let mapa = y(t);
      if (this.deslizaHasta > this.reloj && this.deslizaDir) {
        let r = prContraBorde(mapa, t.pos, this.deslizaDir, lado, hacia);
        if (!r.desliza) return r.dir;
      }
      let r = prContraBorde(mapa, t.pos, v, lado, hacia);
      return r.desliza && (this.deslizaDir = r.dir, this.deslizaHasta = this.reloj + Ro.deslizar), r.dir
    }
    cruzarAlOtroLado(e, t, n, r) {
      if (this.nido.cruzar(e, t, n, r)) return this.animarPaso(n, !0), !0;
      // Den: the path over the platforms is only for those the lava hurts
      let i = this.terreno.lavaInofensiva ? null : To(y(n), n.pos, r);
      if (!i) return !1;
      let a = b(n.pos, i);
      return this.animarPaso(n, n.move(a.x, a.z, e)), !0
    }
    acechar(e, t, n) {
      let r = t.isAttacking && t.isLocked ? null : this.acecho.rumbo(this.reloj, t, n.pos);
      return r ? (this.animarPaso(t, this.caminar(e, t, r)), !0) : !1
    }
    animarPaso(e, t) {
      t ? Eo(e) : this.perillas.movimiento !== `kitea` && e.isWalking && !e.isLocked && e.play(`Idle`, !0)
    }
    caminar(e, t, n, r = t.speed) {
      if (y(t).superficie !== `hielo` || !prResbala(t)) return this.terreno.caminar(t, n, e, this.reloj, this.perillas.anticipa, this.strafeSign);
      let i = fo(this.terreno.rumbo(t, n, this.reloj, this.perillas.anticipa, this.strafeSign), r, t.patinada.vel, t.speed, S.hielo.aceleracion * e);
      return i !== null && t.move(i.x, i.z, e)
    }
    get freno() {
      return po(this.perillas.frenoHielo)
    }
    huirPorBaldosa(e, t, n, r) {
      if (!this.perillas.huyePorBaldosa || !t.canMove || t.isJumping) return this.baldosa.reiniciar(), !1;
      let i = t.hp / t.maxHp < B.escapeHp && C(t.pos, n.pos) < r,
        a = this.baldosa.paso(y(t), t.pos, n.pos, i, this.reloj);
      return a !== null && (a === `encima` ? t.isWalking && t.play(`Idle`, !0) : this.animarPaso(t, t.move(a.x, a.z, e)), !0)
    }
    salirDeLava(e, t, n, r) {
      let i = y(t);
      if (i.obstaculos.length === 0 || !R(i, t.pos, null, {
          gas: this.terreno.gasInofensivo,
          lava: this.terreno.lavaInofensiva,
          cinta: this.terreno.cintaInofensiva
        }) || !t.canMove || t.isJumping || r()) return !1;
      let a = wa(i, t.pos);
      if (!a) return !1;
      let o = b(t.pos, a);
      return t.hp / t.maxHp < Ro.lavaConEsquiva && t.canDash && !R(i, Ei(i, t.pos, o, t.conFlotador, t)) && ji(n, t, o) || this.caminar(e, t, b(t.pos, a)) && Eo(t), !0
    }
    caerEncima(e, t, n) {
      let r = t.estado === `aire` ? `vuelo` : `excavar`,
        i = t.moves.find(e => e.familia === r)?.radio ?? 40;
      C(t.pos, n.pos) <= i * .5 ? t.pedirSalida() : this.caminar(e, t, b(t.pos, n.pos))
    }
    rumboDelMapa(e, t, n, r) {
      let i = this.perillas.usaNiebla && !e.reveladoEnNiebla;
      if (!this.terreno.gasInofensivo && !this.lavaRefugio && !i) return n;
      let a = i && e.moves.some(t => e.canCast(t) && N(t.id)?.bot !== void 0);
      return Qa({
        mapa: y(e),
        yo: e.pos,
        rival: t.pos,
        quiere: n,
        costado: r,
        gas: this.terreno.gasInofensivo,
        lava: this.lavaRefugio,
        niebla: i,
        listo: a,
        estado: this.estadoMapa ??= {}
      })
    }
    puntoDeLinea(e, t, n, r) {
      return this.terreno.puntoDeLinea(e, t, this.reloj, this.perillas.buscaLineaTras, () => r ? Ra(r, n) : e.moves.some(t => e.canCast(t) && Ra(t, n)))
    }
  };

// Against the map edge the push into it does nothing (the AI looked stuck, twitching in place): keep only the part
// along the edge, and if almost nothing is left, slide along it to the side that leaves the rival behind.
// Returns {dir, desliza} (desliza: it had to pick a slide, the caller keeps it a moment to get out of corners).
function prContraBorde(m, p, v, lado, hacia) {
  let g = S.bodyRadius + 8,
    libre = w => ({
      x: p.x > m.halfWidth - g && w.x > 0 || p.x < -m.halfWidth + g && w.x < 0 ? 0 : w.x,
      z: p.z > m.depth - g && w.z > 0 || p.z < g && w.z < 0 ? 0 : w.z
    }),
    a = libre(v),
    largo = Math.hypot(v.x, v.z);
  if (a.x === v.x && a.z === v.z || largo === 0) return {
    dir: v,
    desliza: !1
  };
  if (Math.hypot(a.x, a.z) >= .35 * largo) return {
    dir: a,
    desliza: !1
  };
  let mejor = null,
    puntaje = -1 / 0;
  for (let s of [1, -1]) {
    let c = libre({
        x: lado.x * s,
        z: lado.z * s
      }),
      n = Math.hypot(c.x, c.z);
    if (n < .35) continue;
    let q = -(c.x * hacia.x + c.z * hacia.z) / n + (s === 1 ? .01 : 0);
    q > puntaje && (puntaje = q, mejor = c)
  }
  // Corner with both sides closed: straight away from the rival along whichever axis is free
  mejor ??= libre({
    x: -hacia.x,
    z: 0
  }).x !== 0 ? {
    x: -Math.sign(hacia.x),
    z: 0
  } : {
    x: 0,
    z: -Math.sign(hacia.z) || 1
  };
  return {
    dir: mejor,
    desliza: !0
  }
}

function Bo(e, t, n, r) {
  if (!(r > 0)) return t;
  let i = {
    x: t.x + n.x * r,
    z: t.z + n.z * r
  };
  return (i.x - e.x) * (t.x - e.x) + (i.z - e.z) * (t.z - e.z) > 0 ? i : t
}

// Beyond this lead the rival has usually changed direction: slow projectiles (Psystrike flies up to 1.5 s)
// aimed far ahead of a dodging or strafing rival land anywhere.
var PR_ANTICIPO_MAX = .6;

function prVelPrevista(n) {
  let v = n.vel,
    m = Math.hypot(v.x, v.z),
    tope = n.speed > 0 ? n.speed : m;
  return m > tope && m > 0 ? {
    x: v.x * tope / m,
    z: v.z * tope / m
  } : v
}

// The lead never moves the aim more than half the distance to the rival: walking around the AI up close used to
// send the shot to the other side of it (a point the rival could never reach in time)
function prAnticipoAcotado(origen, blanco, punto) {
  let dx = punto.x - blanco.x,
    dz = punto.z - blanco.z,
    off = Math.hypot(dx, dz),
    tope = Math.max(16, .5 * Math.hypot(blanco.x - origen.x, blanco.z - origen.z));
  return off <= tope ? punto : {
    x: blanco.x + dx * tope / off,
    z: blanco.z + dz * tope / off
  }
}

function Vo(e, t, n, r, i) {
  let a = N(r.id)?.bot?.lead?.(r, i) ?? 0;
  if (a > 0 || !r.velocidad || !Be(r.id, `proyectil`)) return prAnticipoAcotado(t.pos, n.pos, Bo(t.pos, n.pos, prVelPrevista(n), Math.min(a, PR_ANTICIPO_MAX)));
  let c = he(r),
    w = Number.isFinite(c) && c >= 0 ? c : Ln,
    v = prVelPrevista(n),
    rap = Math.hypot(v.x, v.z),
    o = {
      x: n.x + v.x * w,
      z: n.z + v.z * w
    };
  if (rap < 1e-6) return Ee(e, o);
  let p = ze(t.pos, o, v, r.velocidad),
    vuelo = Math.hypot(p.x - o.x, p.z - o.z) / rap,
    total = Math.min(w + vuelo, PR_ANTICIPO_MAX);
  return Ee(e, prAnticipoAcotado(t.pos, n.pos, {
    x: n.x + v.x * total,
    z: n.z + v.z * total
  }))
}

function Ho(e, t) {
  return {
    golpes: e.hitsTaken,
    etapaVelocidad: e.stageOf(`velocidad`),
    paralizado: e.isParalyzed,
    blanco: t
  }
}

function Uo(e, t, n, r) {
  let i = y(e);
  return Ea(i, e.pos, t.pos) && Ea(i, e.pos, Vo(i, e, t, n, r))
}

function Wo(e) {
  return e.isAsleep || e.isFrozen || !e.canBeLaunched || e.isBusy && !e.isAttacking && !e.canMove && !e.isJumping
}

function Go(e, t) {
  let n = b(t.pos, e.pos);
  return t.vel.x * n.x + t.vel.z * n.z
}

function Ko(e, t, n, r) {
  let i = t => e.moves.some(n => n.id === t && e.canCast(n) && !dt(n.clase, e.isTaunted));
  return {
    d: r,
    rival: {
      dormido: t.isAsleep,
      envenenado: t.isPoisoned || t.isBadlyPoisoned,
      paralizado: t.isParalyzed,
      quemado: t.isBurned,
      congelado: t.isFrozen,
      confundido: t.isConfused,
      aturdido: Wo(t)
    },
    etapa: t => e.stageOf(t),
    listo: i,
    puede: e => n.some(t => t.id === e) || !N(e)?.bot && i(e)
  }
}
var qo = {
  ppMaximo: 1,
  lejos: 180,
  cerca: 140,
  rangoParaDescansar: 220
};

function Jo(e) {
  return e.descansando ? e.distanciaAlJugador < qo.cerca || e.ppTotal >= e.ppLleno ? `levantarse` : `seguir` : e.ppTotal <= qo.ppMaximo && e.distanciaAlJugador > qo.lejos ? `descansar` : `seguir`
}

function Yo(e) {
  return e <= qo.ppMaximo
}
var Xo = {
  cerca: .6,
  vidaBaja: .35
};

function Zo(e) {
  return e.cargasMax <= 1 || e.cargas !== 1 || e.rivalControlado || e.vida <= Xo.vidaBaja ? !1 : e.d > e.alcance * Xo.cerca
}

function Qo(e, t, n) {
  let r = t.objetos;
  if (!r?.lleva(`banda`) || r.bandaGastada) return e;
  let i = e.filter(n);
  if (i.length < 2) return e;
  let a = Math.min(...i.map(e => e.cooldown));
  return i.filter(e => e.cooldown === a)
}

function $o(e, t, n) {
  if (e.clase === `estado`) return 1;
  let r = me(n, e.tipo, t.tipos);
  return e.poder > 0 ? _e(r) : r === 0 ? 0 : 1
}

function es(e, t, n, r, i, a) {
  if (!(i > 0)) return e;
  let o = t.map(e => $o(e, n, r)),
    s = o.filter((t, n) => (e[n] ?? 0) > 0);
  if (s.every(e => e === s[0]) || a() >= i) return e;
  let c = e.map((e, t) => e * (o[t] ?? 1));
  return c.some(e => e > 0) ? c : e
}
var G = {
    range: 120,
    castGap: .5,
    castJitter: .5,
    // The least and the most HP left (0 to 1) with which it heals: see healsFrom
    healFrom: [.25, .5],
    substituteHp: .6,
    supportEvery: 3,
    airCombo: .15,
    salidaEspera: 1.2,
    trasCarga: 1.5
  },
  // The HP left (0 to 1) from which the CPU uses a healing move: when it is missing what the move gives back right now (its
  // amount, with the weather and the hour), so none of it is wasted; not at the very last, nor with more than half left.
  // Rest gives back all of it: with a quarter left; Recover, half of it: with half left
  healsFrom = (ctx, move) => Math.min(G.healFrom[1], Math.max(G.healFrom[0], 1 - fraccionCura(ctx, move, move.curar))),
  ts = class {
    perillas;
    azar = St;
    reloj = 0;
    defensa;
    areas;
    sinBlanco = !1;
    // It does everything but attack (evadir)
    sinAtacar = !1;
    castTimer = 1;
    supportTimer = 1.5;
    salidaLeft = 0;
    salidaPendiente = 0;
    golpesDelRival = 0;
    actor = null;
    abrio = !1;
    vivo = !1;
    trasCargaLeft = 0;
    ultimoCambio = null;
    recienSacado = null;
    rivalesVistos = [];
    apuntado = null;
    piloto = new or;
    castigo = new $i;
    irABuscar = new ta;
    ultimoTiro = null;
    pies;
    constructor(e = ae) {
      this.perillas = ie(e), this.defensa = new Va(this.perillas), this.areas = new Vi(this.perillas), this.pies = new zo(this.perillas)
    }
    get apuntando() {
      return this.apuntado
    }
    get esquivas() {
      return this.defensa.metrica
    }
    get combos() {
      return {
        ...this.piloto.metrica,
        castigos: this.castigo.castigos
      }
    }
    get kitea() {
      return this.perillas.movimiento === `kitea`
    }
    pideCambioUrgente = !1;
    pensarCambio(e, t) {
      // AI 6: heal on cooldown with critical HP → switch out now (does not wait for the 12 s cadaMin)
      if (this.pideCambioUrgente) {
        this.pideCambioUrgente = !1;
        let s = e.vistaDeCambio(t),
          c = Qe(e.partida, t);
        if (s && !s.cambiando && c && c.activo !== null) {
          for (let l = 0; l < c.equipo.length; l++) {
            if (l === c.activo || c.equipo[l]?.ko) continue;
            if (e.pedirCambio(t, l, e.salidaDe(t))) return this.ultimoCambio = e.reloj, this.recienSacado = c.activo, {
              slot: l,
              motivo: `curaCritica`
            }
          }
        }
      }
      let n = e.vistaDeCambio(t);
      if (!n) return null;
      let r = {
        motivos: this.perillas.castigo ? [...this.perillas.cambios, `castigo`] : this.perillas.cambios,
        leeTipos: this.perillas.leeTipos
      };
      n.rivalActivo !== null && !this.rivalesVistos.includes(n.rivalActivo) && this.rivalesVistos.push(n.rivalActivo);
      let i = qi({
          ...n,
          ultimoCambio: this.ultimoCambio,
          recienSacado: this.recienSacado,
          rivalesVistos: this.rivalesVistos,
          castigado: this.castigado
        }, e.partida, e.reloj, r),
        a = Qe(e.partida, t)?.activo ?? null;
      return !i || !e.pedirCambio(t, i.slot, e.salidaDe(t)) ? null : (i.motivo !== `ko` && (this.ultimoCambio = e.reloj), this.recienSacado = i.motivo === `ko` ? null : a, i)
    }
    update(e, t, n) {
      if (this.azar = ft(n), !t.isAlive) {
        this.vivo = !1, this.apuntado = null;
        return
      }
      if ((!this.vivo || this.actor !== t) && this.nuevaVida(t), this.reloj += e, this.defensa.cuadro(this.reloj, this.azar), this.pies.cuadro(this.reloj, this.azar), this.pies.nido.seguirSalto(e, t)) return;
      let r = this.percibir(e, t, n);
      if (!r) return;
      let i = this.preparar(e, t, r);
      if (this.sinAtacar) return this.evadir(e, t, r, n, i);
      this.reaccionar(e, t, r, n, i) || this.cuidarse(e, t, r, n, i) || (this.salirDeAreas(e, t, n) || this.moveAround(e, t, r, i, n), this.lanzar(t, r, n, i))
    }
    // MOVERSE in training: everything it does in a fight (walking, jumping, dodging, hiding, using the arena) without
    // any of its moves
    evadir(e, t, n, r, i) {
      // It never shoots: its time fighting runs out as if it had, so it goes back to hiding
      this.pies.acecho.tiro(this.reloj);
      if (this.defensa.esquivar(t, r) || this.pies.huirPorBaldosa(e, t, n, G.range) || this.pies.nido.cuidarse(e, t) || this.salirDeLava(e, t, n, r) || this.perillas.dashOut && this.defensa.salirConDash(t, n, r) || t.isBusy && !t.canMove) return;
      this.salirDeAreas(e, t, r) || this.moveAround(e, t, n, i, r)
    }
    // The tutorial: it only walks around and dodges
    updateSinAtacar(e, t, n) {
      if (this.azar = ft(n), !t.isAlive) {
        this.vivo = !1, this.apuntado = null;
        return
      }
      if ((!this.vivo || this.actor !== t) && this.nuevaVida(t), this.reloj += e, this.defensa.cuadro(this.reloj, this.azar), this.pies.cuadro(this.reloj, this.azar), this.pies.nido.seguirSalto(e, t)) return;
      this.defensa.mirar(t, n), this.areas.mirar(t, n, this.reloj), this.pies.mirarGas(t), this.defensa.pasar(e), this.pies.pasar(e);
      if (this.defensa.esquivar(t, n) || this.salirDeAreas(e, t, n) || !t.canMove) return;
      let r = this.pies.patrulla.rumbo(y(t), t.pos);
      this.pies.animarPaso(t, r ? this.pies.caminar(e, t, r) : !1)
    }
    // A child that fights next to its mother (parental-child.js): watch() dodges, jumps and gets out of the areas like any
    // other, true if it did; walkTo() takes it to a point around the obstacles
    watch(e, t, n) {
      this.azar = ft(n);
      if (!this.vivo || this.actor !== t) this.nuevaVida(t);
      this.reloj += e, this.defensa.cuadro(this.reloj, this.azar), this.pies.cuadro(this.reloj, this.azar);
      if (this.pies.nido.seguirSalto(e, t)) return !0;
      this.defensa.mirar(t, n), this.areas.mirar(t, n, this.reloj), this.pies.mirarGas(t), this.defensa.pasar(e), this.pies.pasar(e);
      return this.defensa.esquivar(t, n) || this.pies.nido.cuidarse(e, t) || this.salirDeAreas(e, t, n)
    }
    walkTo(e, t, n, point, speed) {
      if (C(t.pos, point) > 60 && this.pies.cruzarAlOtroLado(e, n, t, point)) return !0;
      let dir = this.pies.terreno.rumbo(t, b(t.pos, point), this.reloj, this.perillas.anticipa, this.pies.strafeSign);
      return t.move(dir.x, dir.z, e, speed)
    }
    // Rivals on the field and none in sight (a hole of AMBUSH, Substitute, the fog): the move that reveals them, if it has one
    lookFor(e, t) {
      if (this.sinAtacar || t.isBusy || t.isLocked || !rivalsOf(e, t).some(r => r.isAlive && !r.isRetired)) return !1;
      let move = t.moves.find(m => N(m.id)?.bot?.revealsHidden && t.canCast(m) && !dt(m.clase, t.isTaunted));
      return !!move && Ai(e, t, move, t.pos)
    }
    percibir(e, t, n) {
      this.defensa.mirar(t, n), this.areas.mirar(t, n, this.reloj), this.perillas.castigo && this.castigo.mirar(this.reloj, t.hp, t.maxHp), this.pies.mirarGas(t);
      let r = this.perillas.sufreNiebla ? qa(n, t) : Ct(n, t);
      if (!r) this.apuntado = null, jt(`segundosSinVer`, e), !this.defensa.esquivar(t, n) && !this.lookFor(n, t) && (!t.isBusy || t.canMove) && this.pies.buscar(e, t);
      else return this.pies.visto(r.pos), r
    }
    preparar(e, t, n) {
      this.castTimer -= e, this.defensa.pasar(e), this.supportTimer -= e, this.salidaLeft -= e, this.salidaPendiente -= e, this.trasCargaLeft -= e, this.pies.pasar(e);
      let r = ne(is(t), this.perillas.personalidad);
      return this.pies.terreno.verRival(n.pos), this.apuntado && zi(this.apuntado, Ho(t, n), this.reloj, this.ultimoTiro, this.perillas.pisoEntreTiros, !0) === `cancela` && this.cancelarApuntar(), this.defensa.notarGolpes(t, n, r.distancia > 100 || r.salida > 0), this.salidaPendiente > 0 && n.hitsTaken > this.golpesDelRival && (this.salidaPendiente = 0, this.salidaLeft = r.salida), r
    }
    reaccionar(e, t, n, r, i) {
      if (this.handleRest(t, n)) return this.cancelarApuntar(), !0;
      if (this.apuntado?.defensa) return this.seguirDefensa(e, t, n, r, i), !0;
      let a = this.defensa.proteccion(t, n, r, this.apuntarDe({
        tipo: `proteccion`
      }));
      return a ? (this.empezarApuntar(t, n, a, `preparar`, {
        tipo: `proteccion`
      }), !0) : this.defensa.esquivar(t, r)
    }
    cuidarse(e, t, n, r, i) {
      if (this.pies.huirPorBaldosa(e, t, n, G.range) || this.pies.nido.cuidarse(e, t) || this.salirDeLava(e, t, n, r) || this.perillas.dashOut && this.defensa.salirConDash(t, n, r)) return !0;
      let a = this.perillas.escapa ? this.defensa.teletransporte(t, n, G.range) : null;
      return a ? (this.empezarApuntar(t, n, a, `escapar`, {
        tipo: `escape`
      }), !0) : this.trySupport(t, n, r, i) ? (this.cancelarApuntar(), !0) : t.isBusy && !t.canMove ? !0 : t.isLocked && (t.estado === `aire` || t.estado === `subsuelo`) ? (this.pies.caerEncima(e, t, n), !0) : !1
    }
    lanzar(e, t, n, r) {
      t.estado === `aire` && !t.canMove && (this.castTimer = Math.min(this.castTimer, G.airCombo)), this.apuntado ? this.soltarSiToca(e, t, n, r) : this.castTimer <= 0 && !e.isBusy && !this.pies.acecho.retieneTiro(e, t.pos) && this.castSomething(e, t, n, r)
    }
    soltarSiToca(e, t, n, r) {
      let i = this.apuntado;
      if (!i) return;
      let a = zi(i, Ho(e, t), this.reloj, this.ultimoTiro, this.perillas.pisoEntreTiros, !e.isBusy);
      if (a === `cancela`) return this.cancelarApuntar();
      if (a !== `suelta` || !(i.sinBlanco || i.delCombo === !0 && !N(i.move.id)?.bot) && !(N(i.move.id)?.bot?.wants(i.move, { ...this.argsDe(e, t, n, r), aiming: !0 }) ?? !1)) return;
      let o = C(e.pos, t.pos);
      (i.sinBlanco || !Ra(i.move, o) || Uo(e, t, i.move, o)) && (this.apuntado = null, !e.canCast(i.move) || !Ai(n, e, i.move, this.conError(y(n), e, Vo(y(n), e, t, i.move, o))) ? this.castTimer = 0 : (this.ultimoTiro = this.reloj, i.move.poder > 0 && (this.irABuscar.reiniciar(), this.pies.acecho.tiro(this.reloj)), i.delCombo && this.piloto.avanzar(this.reloj), this.despuesDeTirar(Le(i.move.id), i.quiere, r, t), this.proximaDecision()))
    }
    empezarApuntar(e, t, n, r, i, a = !1) {
      let o = Fi(this.apuntarDe(i), this.azar.siguiente()),
        s = {
          ...Ii(n, this.reloj, o, Ho(e, t)),
          quiere: r,
          sinBlanco: this.sinBlanco,
          ...a ? {
            delCombo: a
          } : {}
        };
      this.apuntado = i ? {
        ...s,
        defensa: i
      } : s
    }
    apuntarDe(e) {
      return this.perillas.apuntar * (e ? Pi.defensa : 1)
    }
    seguirDefensa(e, t, n, r, i) {
      let a = this.apuntado;
      if (!a?.defensa) return;
      let o = zi(a, Ho(t, n), this.reloj, null, 0, !t.isBusy);
      if (o === `cancela`) return this.cancelarApuntar();
      if (o === `sigue`) {
        if (this.defensa.esquivar(t, r) || this.salirDeLava(e, t, n, r)) return;
        (!t.isBusy || t.canMove) && !this.salirDeAreas(e, t, r) && this.moveAround(e, t, n, i);
        return
      }
      let s = a.defensa,
        c = s.tipo === `proteccion` ? this.defensa.amenaza(t, n, r) : null;
      if (s.tipo === `proteccion` && !c) return this.cancelarApuntar();
      let l = s.tipo === `escape` ? Ta(y(t), ar(t.pos, n.pos, rn(a.move), y(r))) : t.pos;
      this.apuntado = null, !t.canCast(a.move) || !Ai(r, t, a.move, l) ? this.castTimer = 0 : (this.ultimoTiro = this.reloj, c && this.defensa.contarProteccion(n, c))
    }
    cancelarApuntar() {
      this.apuntado && (this.apuntado = null, this.castTimer = 0)
    }
    proximaDecision() {
      let e = this.perillas;
      this.castTimer = G.castGap * e.cadencia + this.azar.siguiente() * G.castJitter * e.cadencia, e.duda > 0 && this.azar.siguiente() < e.duda && (this.castTimer += e.dudaSegundos), this.sinBlanco = e.tiroSinBlanco > 0 && this.azar.siguiente() < e.tiroSinBlanco
    }
    nuevaVida(e) {
      this.vivo = !0, this.apuntado = null, this.actor = e, this.abrio = !1, this.salidaLeft = 0, this.salidaPendiente = 0, this.pideCambioUrgente = !1, this.defensa.nuevaVida(e), this.trasCargaLeft = 0, this.pies.nuevaVida(), this.piloto.soltar(), this.castigo.reiniciar(e.hp), this.irABuscar.reiniciar()
    }
    handleRest(e, t) {
      if (!Ye()) return !1;
      let n = Jo({
        ppTotal: rs(e),
        ppLleno: e.moves.reduce((e, t) => e + t.ppArena, 0),
        distanciaAlJugador: C(e.pos, t.pos),
        descansando: e.isResting
      });
      return n === `levantarse` ? (e.stopResting(), !1) : e.isResting ? !0 : n === `descansar` && !t.isAttacking && e.rest()
    }
    salirDeAreas(e, t, n) {
      return !this.piloto.comprometido(this.reloj) && this.areas.salir(t, n, this.reloj, this.azar, n => {
        this.pies.caminar(e, t, n) && Eo(t)
      })
    }
    moveAround(e, t, n, r, i) {
      let found = n.seEscondeEnSombras && Re(y(t), n.pos);
      if (!(found && t.hp / t.maxHp >= V.vidaBaja) && this.pies.acechar(e, t, n)) return;
      let a = this.apuntado;
      this.pies.rodear(e, t, n, r, {
        rango: found ? V.pegado : this.rangoDe(t, r),
        kiteaForzado: this.kiteaForzado,
        apuntado: a && !a.defensa ? a.move : null
      }, i)
    }
    rangoDe(e, t) {
      return this.perillas.descansa && Ye() && Yo(rs(e)) ? qo.rangoParaDescansar : this.irABuscar.activo && !this.kiteaForzado ? 0 : this.kitea && this.salidaLeft > 0 || this.kiteaForzado ? Math.max(t.distancia, G.range) * 1.5 : t.distancia
    }
    salirDeLava(e, t, n, r) {
      return this.pies.salirDeLava(e, t, r, () => this.rematando(t, n, r))
    }
    rematando(e, t, n) {
      let r = this.apuntado;
      return !r || r.defensa || !(r.move.poder > 0) ? !1 : Pa(e, t, r.move, window.__PR_PASIVAS_COMBATE?.matrizPara?.(n, e, r.move) || n.matriz) >= t.hp / Math.max(1, t.maxHp)
    }
    castSomething(e, t, n, r) {
      let i = this.argsDe(e, t, n, r),
        {
          d: a,
          acercamiento: o
        } = i,
        s = n => N(n.id)?.bot?.soloApoyo ? !1 : this.sinBlanco ? N(n.id)?.bot !== void 0 : (N(n.id)?.bot?.wants(n, i) ?? !1) && (!Ra(n, a) || Uo(e, t, n, a)),
        c = Wo(t),
        l = t => qe(t) > 1 && Zo({
          cargas: e.cargasDe(t.id),
          cargasMax: qe(t),
          rivalControlado: c,
          d: a,
          alcance: rn(t),
          vida: e.hp / e.maxHp
        }),
        u = e.moves.filter(t => e.canCast(t) && s(t) && !l(t)),
        // Gravity: whoever is in Fly counts as grounded → the AI is not limited to alcanzaAire
        d = t.estado === `aire` && !window.__PR_CLIMA?.hay?.(`gravedad`) ? u.filter(e => N(e.id)?.bot?.alcanzaAire) : u,
        f = new Set(d.flatMap(e => Le(e.id))),
        p = e => e.poder > 0;
      this.irABuscar.mirar(this.reloj, d.some(p), e.moves.some(t => p(t) && e.canCast(t) && N(t.id)?.bot !== void 0)), this.defensa.escapeListo && e.moves.some(t => t.familia === `teletransporte` && e.canCast(t)) && f.add(`escape`);
      let m = this.perillas.combos.length > 0 ? this.jugarCombo(e, t, d, a) : null;
      if (m === `tiro` || m === `espera`) return;
      let h = m === `kitear` || this.castigado ? `kitear` : g(r, {
        d: a,
        vida: e.hp / e.maxHp,
        acercamiento: o,
        rivalControlado: c,
        saliendo: this.salidaLeft > 0,
        abrio: this.abrio,
        trasCarga: this.trasCargaLeft > 0,
        listo: f
      }, this.perillas.personalidad);
      if (h === `escapar` && this.perillas.escapa) {
        let r = this.defensa.escapar(e, t, n);
        if (r && r !== `dash` && this.empezarApuntar(e, t, r, `escapar`, {
            tipo: `escape`
          }), r) return this.proximaDecision()
      }
      let _ = Qo(d, t, r => r.poder > 0 && Pa(e, t, r, window.__PR_PASIVAS_COMBATE?.matrizPara?.(n, e, r) || n.matriz) >= t.hp / Math.max(1, t.maxHp)),
        v = this.elegirMovimiento(_, h, c, i);
      v && this.empezarApuntar(e, t, v, h)
    }
    jugarCombo(e, t, n, r) {
      let i = this.piloto.decidir(this.perillas.combos, Ko(e, t, n, r), this.reloj);
      if (!i) return null;
      if (i.tipo === `esperar`) return this.castTimer = ns, `espera`;
      if (i.tipo === `kitear`) return `kitear`;
      let a = e.moves.find(e => e.id === i.movimiento);
      return a ? (this.empezarApuntar(e, t, a, `pegar`, void 0, !0), `tiro`) : null
    }
    get kiteaForzado() {
      return this.piloto.kitea(this.reloj) || this.castigado
    }
    get castigado() {
      return this.castigo.castigado(this.reloj)
    }
    argsDe(e, t, n, r) {
      return {
        ctx: n,
        self: e,
        player: t,
        d: C(e.pos, t.pos),
        rango: Math.max(r.distancia, G.range),
        acercamiento: Go(e, t)
      }
    }
    elegirMovimiento(e, t, n, r) {
      let i = this.perillas;
      if (i.eligeMejor < 1 && this.azar.siguiente() >= i.eligeMejor) return e[Math.floor(this.azar.siguiente() * e.length)];
      let a = t === `retener` ? [] : e.filter(e => N(e.id)?.bot?.oportunidad?.(e, r) ?? !1),
        o = a.length > 0 ? a : e,
        s = es(o.map(e => oe(Le(e.id), t, n)), o, r.player, r.ctx.matriz, i.pesaTipos, () => this.azar.siguiente());
      return o[se(s, this.azar.siguiente())]
    }
    conError(e, t, n) {
      let r = this.perillas.errorPunteria;
      return r <= 0 ? n : Ee(e, re(t.pos, n, _(r, this.azar.siguiente())))
    }
    despuesDeTirar(e, t, n, r) {
      (t === `controlar` || e.includes(`control`) || e.includes(`zona`)) && (this.abrio = !0), n.entraDesde > 0 && e.includes(`carga`) && (this.trasCargaLeft = G.trasCarga), n.salida > 0 && (e.includes(`contacto`) || e.includes(`carga`)) && (this.salidaPendiente = G.salidaEspera, this.golpesDelRival = r.hitsTaken)
    }
    trySupport(e, t, n, r) {
      if (this.supportTimer > 0 || e.isBusy) return !1;
      let i = C(e.pos, t.pos),
        a = e.hp / e.maxHp,
        argsCura = this.argsDe(e, t, n, r),
        // Roost and Rest over the void: only if it has footing (they put it on the floor and it would fall)
        curaIa = mov => {
          if (mov.id === `roost` || mov.id === `rest`) {
            let c = e,
              P = window.__PR_PASIVAS_COMBATE;
            if (c.mapa?.abismo && !(P && P.noCae && P.noCae(c)) && $h(c.mapa, c.pos)) return !1
          }
          let w = N(mov.id)?.bot?.wants;
          return !w || !!w(mov, argsCura)
        },
        curas = e.moves.filter(mov => mov.familia === `curacion` && curaIa(mov)),
        // Of the ones it can use now, the one that gives back the most of the HP it is missing
        repone = mov => Math.min(1 - a, fraccionCura(n, mov, mov.curar)),
        mejorCura = vale => curas.filter(mov => e.canCast(mov) && vale(mov)).reduce((m, mov) => m && repone(m) >= repone(mov) ? m : mov, null);
      // AI 6: <15% with a heal → use it no matter what; if on cooldown and there is a reserve → urgent switch
      if (this.perillas.curaCritica && a < .15 && curas.length) {
        let u = mejorCura(() => !0);
        if (u) return this.supportTimer = G.supportEvery, Ai(n, e, u, e.pos);
        return this.pideCambioUrgente = !0, this.supportTimer = G.supportEvery, !1
      }
      // With the rival glued to it, only when little HP is left
      let o = i > B.escapeClose || a <= G.healFrom[0] ? mejorCura(mov => a <= healsFrom(n, mov)) : null,
        s = e.moves.find(mov => mov.familia === `sustituto` && e.canCast(mov)),
        l = o ? o : s && a > G.substituteHp && i > B.escapeClose && Mt(e.hp, e.maxHp) && this.azar.siguiente() < .4 ? s : void 0;
      if (!l) {
        let o = this.argsDe(e, t, n, r),
          // Variety among convenient support moves: the first in the list does not always win.
          d = e.moves.filter(t => e.canCast(t) && (N(t.id)?.bot?.wants(t, o) ?? !1) && (t.id === `sunny-day` || t.id === `rain-dance` || t.id === `sandstorm` || t.id === `snowscape` || t.id === `electric-terrain` || t.id === `grassy-terrain` || t.id === `psychic-terrain` || t.id === `trick-room` || t.id === `wonder-room` || t.id === `magic-room` || t.id === `gravity` || t.id === `mist` || t.id === `defog` || t.id === `transform` || t.id === `reflect-type` || t.id === `destiny-bond` || t.id === `memento` || t.id === `healing-wish` || t.id === `lock-on` || t.id === `mind-reader` || t.id === `splash`));
        if (d.length === 1) l = d[0];
        else if (d.length > 1) l = d[Math.floor(this.azar.siguiente() * d.length)]
      }
      return l ? (this.supportTimer = G.supportEvery, Ai(n, e, l, e.pos)) : !1
    }
  },
  ns = .15;

function rs(e) {
  return e.moves.reduce((t, n) => t + e.ppOf(n.id), 0)
}

function is(e) {
  let t = e.data.arquetipo;
  return v[Ne(t) ? t : `bruiser`]
}
var ss = [`quemadura`, `veneno`, `paralisis`, `sueno`, `congelado`, `confusion`];

function cs(e) {
  return e.isBurned || e.isPoisoned || e.isParalyzed || e.isAsleep || e.isFrozen || e.isConfused
}
// What eating a berry does, by the kind of its effect. The Pokémon that eats its own spends it first (`bayas`); Pluck
// eats the rival's (battle-passives.js eatBerry). The berries that answer a hit do nothing when eaten.
function berryEffect(ctx, e, k) {
  let r = ht[k];
  if (k === `zidra` || k === `aranja`) {
    let n = e.heal(k === `zidra` ? Math.round(e.maxHp * r.cura) : r.ps);
    n > 0 && O(ctx, {
      tipo: `cura`,
      a: e,
      cuanto: n
    })
  } else if (k === `ziuela`) {
    for (let t of ss) e.curarEstado(t)
  } else {
    // Direct changeStat: Misty Terrain must not block berries; herbs still see the raise
    let tras = window.__PR_TRAS_ETAPA;
    for (let t of BERRY_RAISES[k] ?? []) {
      let n = e.changeStat(t, r.etapas, r.segundos);
      n !== 0 && (tras ? tras(ctx, e, t, n, r.segundos) : O(ctx, {
        tipo: `etapa`,
        a: e,
        stat: t,
        cambio: n
      }))
    }
  }
}
var BERRY_RAISES = {
  lichi: [`ataque`, `ataqueEspecial`],
  gonlan: [`defensa`, `defensaEspecial`],
  aslac: [`velocidad`]
};
typeof window < `u` && (window.__PR_BERRY_EFFECT = berryEffect);
var ls = class {
    reglas;
    actores;
    soltar;
    termino;
    constructor(e, t, n = () => !1) {
      // Life Orb no longer listens to `lanzo`: the charge goes by counters in the cast (curvas / Ai).
      this.reglas = e, this.actores = t, this.termino = n, this.soltar = () => {}
    }
    update(e) {
      if (this.termino()) return !0;
      for (let t of this.actores) {
        let n = t.objetos;
        n && (t.isAlive ? (this.restos(t, n, e), this.bayas(t, n, e), n.vidaVista = t.hp) : n.vidaVista = -1)
      }
      return !1
    }
    destroy() {
      this.soltar()
    }
    restos(e, t, n) {
      t.vidaVista >= 0 && e.hp < t.vidaVista ? t.sinDano = 0 : t.sinDano += n;
      let r = ht.restos;
      if (!t.lleva(`restos`) || t.sinDano < r.espera || e.hp >= e.maxHp) {
        t.restosAcumulado = 0;
        return
      }
      if (t.restosAcumulado += n, t.restosAcumulado < 1) return;
      --t.restosAcumulado;
      let i = e.heal(Math.max(1, Math.round(e.maxHp * r.porSegundo)));
      i > 0 && O(this.reglas, {
        tipo: `cura`,
        a: e,
        cuanto: i
      })
    }
    bayas(e, t, dt = 0) {
      // b: the effect that fires, to spend the item of its slot (two berries on MissingNo.: one per tick, each on its own)
      let P = window.__PR_PASIVAS_COMBATE,
        tras = window.__PR_TRAS_ETAPA,
        b;
      // White Herb: keep clearing for ~0.55 s, then consume (covers Close Combat / Shell Smash)
      if (t.__blancaVentana > 0) {
        if (t.__blancaVentana -= dt, !(t.__blancaVentana > 0)) {
          t.__blancaVentana = 0, (b = t.unspent(`hierbaBlanca`)) && Jt(this.reglas, e, t, b);
          return
        }
      }
      if (P?.bloqueaBaya?.(this.reglas, e) || P?.rumiaEspera?.(e, t)) return;
      let n = e.hp / e.maxHp,
        r = ht,
        u = (k, a) => P?.umbralBaya?.(e, k, a) ?? a;
      for (let k of [`zidra`, `lichi`, `aranja`, `gonlan`, `aslac`])
        if ((b = t.bayaSinGastar(k)) && n < u(k, r[k].umbral)) {
          Jt(this.reglas, e, t, b), berryEffect(this.reglas, e, k);
          return
        }
      if ((b = t.bayaSinGastar(`ziuela`)) && cs(e)) {
        Jt(this.reglas, e, t, b), berryEffect(this.reglas, e, `ziuela`)
      } else if ((b = t.bayaSinGastar(`hierbaMental`)) && (e.menores.enamorado || e.menores.anulado || e.isTaunted)) {
        // Mental Herb: any move-nullifying status we have
        Jt(this.reglas, e, t, b);
        e.menores.anuladoId = null, e.menores.anuladoLeft = 0, e.menores.enamoradoLeft = 0, e.curarEstado(`mofa`), e.drawBars()
      } else if (t.__espejoActiva) {
        t.__espejoActiva = !1, (b = t.unspent(`hierbaEspejo`)) && Jt(this.reglas, e, t, b)
      } else if (t.__poderPendiente) {
        t.__poderPendiente = !1, (b = t.unspent(`hierbaPoder`)) && Jt(this.reglas, e, t, b)
      } else {
        // Stage rebalance: every terrain seed raises Defense AND Special Defense
        // (it was Defense for Electric/Grassy and Special Defense for Misty/Psychic)
        let S = [
          [`semillaElectro`, `electrico`],
          [`semillaHierba`, `templado`],
          [`semillaNiebla`, `niebla`],
          [`semillaPsique`, `psiquico`]
        ], se = ht.semilla;
        for (let [k, terreno] of S) {
          if (!(b = t.bayaSinGastar(k)) || !window.__PR_CLIMA?.hay?.(terreno)) continue;
          // Seeds keep direct changeStat so Misty Terrain does not block Misty Seed
          Jt(this.reglas, e, t, b);
          for (let stat of [`defensa`, `defensaEspecial`]) {
            let n = e.changeStat(stat, se.etapas, se.segundos);
            n !== 0 && (tras ? tras(this.reglas, e, stat, n, se.segundos) : O(this.reglas, {
              tipo: `etapa`,
              a: e,
              stat,
              cambio: n
            }))
          }
          break
        }
      }
    }
  },
  us = class {
    partida;
    reloj = 0;
    azar;
    mapa;
    // The map as the fight starts: mapa changes when something on rails is pushed
    startMap;
    conDeriva;
    conSombras;
    withRails;
    reglas;
    arena;
    jugadores;
    oyente;
    ladoDeActor = new Map;
    golpesVistos = new WeakMap;
    terminada = !1;
    decisiones = [];
    constructor(e, t, n, r = {}) {
      // Moving whirlpools (Remolinos / Movedizas) follow this clock, not the PC's: see prRelojMapa in curvas-*.js
      window.__PR_RELOJ_MAPA = 0, window.__PR_REMOLINOS?.reiniciar?.();
      this.reglas = e, this.arena = t, this.oyente = r.oyente ?? {}, this.azar = mt(r.semilla ?? pt()), this.mapa = aa(r.mapa ?? y(e)), this.startMap = this.mapa, this.withRails = this.mapa.obstaculos.some(e => e.rail), this.conDeriva = oa(this.mapa), this.conSombras = this.mapa.obstaculos.some(e => e.tipo === `sombra`), e.mapa = this.mapa, this.partida = $e(n.map(e => ot(e.id, e.ladoId, e.actores.map(e => it(e.key, e.moves, e.maxHp, e.nivel, e.hp))))), this.jugadores = n.map(t => {
        for (let n of t.actores) this.ladoDeActor.set(n, t.ladoId), n.azar = this.azar, n.mapa = this.mapa, n.pushes = null, n.peleaTerminada = !1, n.alPisarLava = t => O(e, {
          tipo: `lava`,
          a: n,
          dano: t
        }), n.alPisarGas = () => fs(e, n), n.alTocarCerco = t => O(e, {
          tipo: `cerco`,
          a: n,
          dano: t
        }), n.alGolpeDeZona = t => O(e, {
          tipo: `golpe`,
          a: n,
          dano: t
        }), n.alCruzarBaldosa = (t, r) => O(e, {
          tipo: `baldosa`,
          a: n,
          desde: t,
          hasta: r
        }), n.seEscondeEnSombras = !0, n.guardarEnBanco();
        return {
          def: t,
          bot: r.cerebroDe?.(t),
          cambio: null,
          tiroPendiente: null,
          tiroLanzado: !1,
          koEn: null,
          vidaAlRetirarse: 0,
          ultimaSalida: null,
          ultimoCombate: void 0
        }
      }), e.ladoDe = e => this.ladoDeActor.get(e?.__madre ?? e), e.equipoDe = t => {
        t = t?.__madre ?? t;
        let n = this.ladoDeActor.get(t);
        if (n === void 0) return [t];
        let r = this.jugadores.filter(e => e.def.ladoId === n).flatMap(e => e.def.actores);
        return r.length ? r : [t]
      }, e.sufreNiebla = e => this.jugadores.some(t => t.def.local && t.def.actores.includes(e)), e.esBot = e => !!e?.__madre || this.jugadores.some(t => !t.def.local && !!t.bot && t.def.actores.includes(e)), e.reloj = () => this.reloj, e.azar = this.azar, kt();
      // The last sound move (Soundproof) was timed with the clock of the fight before: each one starts without it
      e.__sonido = void 0;
      // Everyone, also those who enter with nothing: if a berry is stolen mid-fight, they must be able to eat it
      let i = n.flatMap(e => e.actores);
      i.length > 0 && At(e).add(new ls(e, i, () => this.terminada));
      for (let e of this.jugadores) r.retenerSalida?.includes(e.def.id) || this.pedirTiro(e, 0, this.salidaDe(e.def.id))
    }
    soltarSalida(e) {
      let t = this.estado(e),
        n = this.jugador(e);
      !t || !n || this.terminada || n.activo !== null || t.tiroPendiente || t.cambio || this.pedirTiro(t, 0, this.salidaDe(e))
    }
    salidaDe(e) {
      let t = this.estado(e);
      if (!t) return Gn(0, this.mapa);
      let n = this.jugadores.filter(e => e.def.ladoId === t.def.ladoId),
        // With two on a side, the first one's Pokémon comes out at the bottom, like its trainer (Ys)
        base = Gn(t.def.ladoId, this.mapa, n.length - 1 - n.indexOf(t), n.length),
        // Training with AI «none» (ponerQuieto): no AI rule at all, it always throws to its usual point
        lejos = t.def.local || this.quietos?.has(e) ? 0 : t.bot?.alejaSalida ?? 0;
      if (!(lejos > 0)) return base;
      // CPU: it throws to its usual point (the middle of its launch zone) unless a rival is standing near it.
      // Then it picks, among several random points of its own zone, the one farthest from the rivals, so nobody
      // can wait at the landing spot with a ranged attack. The "near" radius and the number of tries grow with
      // its level. The same clamp the human aim uses (Wn) keeps it inside the zone and out of obstacles.
      // At the top level (alejaSalida 1) it never falls back to the usual point, even with the rivals far away:
      // it always throws to the random point farthest from them, so the landing spot cannot be predicted.
      let siempre = lejos >= 1,
        rivales = this.arena.filter(a => a.isAlive && (this.ladoDeActor.get(a) ?? t.def.ladoId) !== t.def.ladoId).map(a => a.pos),
        cerca = 80 + 120 * lejos,
        lejosDe = p => rivales.length ? Math.min(...rivales.map(r => Math.hypot(r.x - p.x, r.z - p.z))) : 1 / 0;
      if (!siempre && lejosDe(base) >= cerca) return base;
      let zona = throwZone(t.def.ladoId, this.mapa),
        intentos = 2 + Math.round(lejos * 6),
        mejor = base,
        dist = siempre ? -1 : lejosDe(base);
      for (let i = 0; i < intentos; i++) {
        let p = Wn({
            x: zona.xMin + this.azar.siguiente() * (zona.xMax - zona.xMin),
            z: 60 + this.azar.siguiente() * (this.mapa.depth - 120)
          }, t.def.ladoId, this.mapa),
          d = lejosDe(p);
        d > dist && (dist = d, mejor = p)
      }
      return mejor
    }
    jugador(e) {
      return Qe(this.partida, e)
    }
    actorDe(e) {
      let t = this.jugador(e),
        n = this.estado(e);
      if (t && n) return t.activo === null ? void 0 : n.def.actores[t.activo]
    }
    actorVisibleDe(e) {
      let t = this.estado(e),
        n = t?.cambio;
      return t && n && n.fase === `retirada` && n.de !== null ? t.def.actores[n.de] : this.actorDe(e)
    }
    actoresDe(e) {
      return this.estado(e)?.def.actores ?? []
    }
    cambioDe(e) {
      return this.estado(e)?.cambio ?? null
    }
    debeElegir(e) {
      let t = this.estado(e);
      return !!t && t.koEn !== null && !t.cambio && !t.tiroPendiente && !this.terminada
    }
    esperaTrasKo(e) {
      let t = this.estado(e);
      return t?.koEn == null ? 0 : Math.max(0, P.esperaTrasKo - (this.reloj - t.koEn))
    }
    // Why the active Pokémon cannot be switched, or null. Its Dynamax goes above everything, Run Away gets it out of all the
    // rest, and what holds it (a move or an ability) goes before its own attack
    whyNoSwitch(e) {
      let t = this.actorDe(e),
        n = window.__PR_PASIVAS_COMBATE;
      if (!t?.isAlive) return null;
      if (window.__PR_DINAMAX?.bloqueaCambio?.(t)) return {
        cause: `dynamax`
      };
      return n?.puedeCambiarAtacando?.(t) ? null : n?.trapOf?.(this, t) ?? (t.isLocked ? {
        cause: `attacking`
      } : null)
    }
    // Held by a move or an ability it can ask: the refusal (pedirCambio) is seen over the Pokémon
    puedePedir(e, t) {
      let n = this.jugador(e),
        r = this.estado(e);
      if (!n || !r || this.terminada) return !1;
      let i = this.whyNoSwitch(e)?.cause;
      return Yn(n, t, this.reloj, {
        cambiando: r.cambio !== null || r.tiroPendiente !== null,
        activoOcupado: i === `dynamax` || i === `attacking`,
        ultimoCombate: r.ultimoCombate
      })
    }
    esperaDeCambio(e) {
      let t = this.jugador(e),
        n = this.estado(e);
      return t && n ? Kn(t, this.reloj, n.ultimoCombate) : 0
    }
    enCombate(e) {
      return tr(this.estado(e)?.ultimoCombate, this.reloj)
    }
    resultado() {
      if (ct(this.partida)) return {
        empate: !0
      };
      let e = rt(this.partida);
      return e === null ? null : {
        ganador: e
      }
    }
    get termino() {
      return this.terminada
    }
    vista(e) {
      let t = this.jugador(e),
        n = this.estado(e);
      if (t && n) return {
        id: e,
        ladoId: t.ladoId,
        activo: t.activo,
        fase: n.cambio?.fase ?? null,
        tFase: n.cambio?.t ?? 0,
        espera: Kn(t, this.reloj, n.ultimoCombate),
        koEn: n.koEn,
        ultimaSalida: n.ultimaSalida
      }
    }
    vistaDelRival(e) {
      return lt(this.partida, e)
    }
    vistaDeCambio(e) {
      let t = this.estado(e),
        n = this.jugador(e);
      if (!t || !n) return;
      let r = this.actorDe(e),
        i = et(this.partida, n.ladoId).map(e => this.actorVisibleDe(e.id)).find(e => !!e && e.isAlive && this.arena.includes(e)),
        a = new Map;
      for (let e of this.jugadores)
        for (let t of e.def.actores) a.set(t.key, t.tipos);
      return {
        jugadorId: e,
        ladoId: n.ladoId,
        tiposDe: e => a.get(e) ?? [],
        matriz: this.reglas.matriz,
        rivalActivo: i?.key ?? null,
        activoInutil: !!r && r.isAlive && (r.isAsleep || r.isFrozen),
        activoOcupado: !!r && r.isAlive && r.isLocked,
        cambiando: t.cambio !== null || t.tiroPendiente !== null,
        ultimoCombate: t.ultimoCombate
      }
    }
    decisionesDeCambio() {
      return this.decisiones
    }
    pedirCambio(e, t, n) {
      let r = this.estado(e);
      if (!r || !this.puedePedir(e, t)) return !1;
      let i = this.jugador(e);
      if (!i) return !1;
      let a = i.activo === null ? void 0 : r.def.actores[i.activo];
      if (this.whyNoSwitch(e)) return window.__PR_PASIVAS_COMBATE?.avisoTrampa?.(this.reglas, a), !1;
      // Nobody out yet → only throw. Alive or KO'd active → withdraw first (beam), then throw.
      if (!a) return this.pedirTiro(r, t, n), !0;
      return this.empezarCambio(r, qn(i, t, n, this.mapa)), !0
    }
    cambioRapido(e) {
      let t = this.jugador(e);
      if (!t) return !1;
      let n = Jn(t);
      return n !== null && this.pedirCambio(e, n, this.salidaDe(e))
    }
    tomarConBot(e, t) {
      let n = this.jugadores.findIndex(t => t.def.id === e),
        r = this.jugadores[n];
      return !r || !r.def.local ? !1 : (this.jugadores[n] = {
        ...r,
        def: {
          ...r.def,
          local: !1
        },
        bot: t
      }, !0)
    }
    apuntarCaida(e, t) {
      let n = this.estado(e);
      if (!n) return;
      let r = n.def.ladoId;
      n.tiroPendiente &&= {
        ...n.tiroPendiente,
        caida: Wn(t, r, this.mapa)
      }, n.cambio && (n.cambio.fase === `retirada` || n.cambio.fase === `hueco`) && (n.cambio = {
        ...n.cambio,
        caida: Wn(t, r, this.mapa)
      })
    }
    reemplazarActivo(e, t) {
      let n = this.estado(e),
        r = this.jugador(e);
      if (!n || !r) return;
      let i = r.activo ?? 0,
        a = n.def.actores[i],
        o = a?.pos ?? this.salidaDe(e);
      return n.def.actores[i] = t, this.ladoDeActor.set(t, r.ladoId), t.azar = this.azar, a && (this.ladoDeActor.delete(a), this.sacarDeLaArena(a)), n.cambio = null, n.tiroPendiente = null, n.koEn = null, t.respawn(o.x, o.z, ds(r.ladoId)), this.ponerEnLaArena(t), this.partida = nt(this.partida, {
        ...Ze(r, i, {
          ...it(t.key, t.moves, t.maxHp, t.nivel),
          visto: !0
        }),
        activo: i
      }), a
    }
    update(e, t) {
      // The quicksand pits only follow this clock: the ones worked out before the first tick (the rehearsal, the drawing) go away
      this.reloj === 0 && window.__PR_REMOLINOS?.reiniciar?.();
      this.reloj += e, window.__PR_RELOJ_MAPA = this.reloj, this.withRails && this.pushRails(e), (this.conDeriva || this.withRails) && this.correrMapa(), this.conSombras && this.correrSombras(e), this.marcarCombate(), childrenTick(this.reglas, this.arena, () => new ts({
        ...ie(),
        // It has nothing to save its dodge for: weak hits too
        reservaEsquiva: 0
      }));
      for (let n of this.jugadores) {
        this.oyente.alAvanzarJugador?.(n.def.id, e), this.avanzarTiroPendiente(n, e), n.cambio && this.avanzar(n, e), this.sincronizarActivo(n);
        let r = this.jugador(n.def.id),
          i = r ? st(r, e) : void 0;
        i && i !== r && (this.partida = nt(this.partida, i)), n.def.local ? this.salidaAutomatica(n) : this.manejarBot(n, e, t)
      }
      this.verFin(), this.terminada && this.retirarAlFinal(), this.marcarIguales()
    }
    // Two that look the same on the field (same sprite, prKeyCampo, both shiny or both not): P1 over the ones on your side (you and your ally), P2 over the rivals.
    // Off in SETTINGS > INTERFACE (P1 / P2 MARKS). Without a local player (spectator, replay) "your side" is the first trainer's
    marcarIguales() {
      let yo = (this.jugadores.find(e => e.def.local) ?? this.jugadores[0])?.def.ladoId,
        vivos = this.jugadores.map(e => this.actorVisibleDe(e.def.id)).filter(e => e && e.isAlive && !e.isRetired),
        cuantos = new Map,
        igual = e => `${prKeyCampo(e)}|${!!e.__shiny}`;
      for (let e of vivos) cuantos.set(igual(e), (cuantos.get(igual(e)) ?? 0) + 1);
      for (let e of this.jugadores)
        for (let t of e.def.actores) {
          let n = window.__PR_MARCAS_IGUALES !== !1 && vivos.includes(t) && cuantos.get(igual(t)) > 1 ? (this.ladoDeActor.get(t) === yo ? 1 : 2) : 0;
          t.ponerMarca?.(n)
        }
    }
    // Battle over: 1 s after the last KO every trainer withdraws its Pokémon, standing or fainted,
    // with the recall beam, so nobody is left on the field once the match is decided (2v2 and the like)
    retirarAlFinal() {
      if (this.retiradosAlFinal) return;
      if (this.finEn === void 0) this.finEn = this.reloj;
      if (this.reloj - this.finEn < 1) return;
      this.retiradosAlFinal = !0;
      for (let e of this.jugadores) {
        let t = this.jugador(e.def.id),
          n = t && t.activo !== null ? e.def.actores[t.activo] : null;
        if (!n || n.isRetired) continue;
        n.__hijo?.comeBack();
        let r = () => {
          window.__PR_PASIVAS_COMBATE?.antesDelBanco?.(n), this.sacarDeLaArena(n)
        };
        // A fainted one is no longer waited for (salirSolo skips retired ones)
        e.koEn = null, n.isAlive ? (n.lockControl(!0), n.isWalking || n.play(`Idle`, !0)) : n.lockControl(!1), this.oyente.retirar ? this.oyente.retirar(e.def.id, n, r) : r()
      }
    }
    // Obstacles on rails (rail in the arena's fight data): the ones walked against in the last tick (curves.js railPush) move
    // slowly along them, unless a Pokémon is in the way, or is about to land there. Only the fight's own copy of the map
    // changes, inside the tick: both PCs of a network battle and a replay get the same one
    pushRails(dt) {
      let pushes = this.arena.flatMap(a => a.pushes ?? []);
      for (let a of this.arena) a.pushes = null;
      if (pushes.length === 0) return;
      let inTheWay = [
        ...this.arena.filter(a => a.isAlive && !window.__PR_CLIMA?.atraviesaMuros?.(a)).map(a => a.pos),
        ...this.jugadores.flatMap(j => [j.tiroPendiente, j.cambio]).flatMap(t => t?.caida ?? [])
      ];
      this.mapa = {
        ...this.mapa,
        obstaculos: this.mapa.obstaculos.map(o => {
          let push = o.rail && pushes.find(p => p.rail === o.rail);
          if (!push) return o;
          let f = o.forma,
            dx = push.way * Math.min(o.rail.speed * dt, push.way > 0 ? o.rail.max - f.xMax : f.xMin - o.rail.min),
            forma = {
              ...f,
              xMin: f.xMin + dx,
              xMax: f.xMax + dx
            };
          return inTheWay.some(p => prPuntoEnForma(forma, p, S.bodyRadius)) ? o : {
            ...o,
            forma
          }
        })
      }
    }
    correrMapa() {
      let e = sa(this.mapa, this.reloj);
      this.reglas.mapa = e;
      for (let t of this.jugadores)
        for (let n of t.def.actores) n.mapa = e
    }
    correrSombras(e) {
      for (let t of this.arena) {
        let n = this.ladoDeActor.get(t),
          r = this.arena.filter(e => e.isAlive && n !== void 0 && this.ladoDeActor.has(e) && this.ladoDeActor.get(e) !== n).map(e => e.pos);
        t.pasoDeSombra(e, ut({
          seEsconde: t.seEscondeEnSombras && t.isAlive,
          enSombra: Re(this.mapa, t.pos),
          enElSuelo: t.estado === `suelo` && !t.isJumping,
          revelado: t.reveladoPorSombra,
          rivales: r,
          pos: t.pos
        }))
      }
    }
    soltar() {
      window.__PR_RELOJ_MAPA = void 0, this.arena.splice(0), (this.conDeriva || this.withRails) && (this.reglas.mapa = this.startMap), this.reglas.ladoDe && (this.reglas.ladoDe = void 0), this.reglas.sufreNiebla && (this.reglas.sufreNiebla = void 0), this.reglas.esBot && (this.reglas.esBot = void 0), this.reglas.reloj && (this.reglas.reloj = void 0), this.reglas.azar === this.azar && (this.reglas.azar = void 0)
    }
    marcarCombate() {
      for (let e of this.jugadores) {
        let t = this.actorDe(e.def.id);
        if (!t?.isAlive) continue;
        let n = this.golpesVistos.get(t) ?? t.hitsTaken;
        if (this.golpesVistos.set(t, t.hitsTaken), t.isAttacking && (e.ultimoCombate = this.reloj), t.hitsTaken <= n) continue;
        e.ultimoCombate = this.reloj;
        let r = this.jugador(e.def.id)?.ladoId;
        for (let e of this.jugadores) this.jugador(e.def.id)?.ladoId !== r && (e.ultimoCombate = this.reloj)
      }
    }
    estado(e) {
      return this.jugadores.find(t => t.def.id === e)
    }
    manejarBot(e, t, n) {
      let r = e.bot;
      if (!r) return;
      if (e.koEn !== null && !e.cambio && !e.tiroPendiente) {
        this.reloj - e.koEn >= 1 && !r.pensarCambio(this, e.def.id) && this.salirSolo(e);
        return
      }
      let i = this.actorDe(e.def.id);
      if (!n || !i?.isAlive || e.cambio || e.tiroPendiente) return;
      let a = r.pensarCambio(this, e.def.id);
      a ? this.decisiones.push({
        jugador: e.def.id,
        motivo: a.motivo,
        reloj: this.reloj
      }) : r.update(t, i)
    }
    salidaAutomatica(e) {
      e.koEn !== null && !e.cambio && !e.tiroPendiente && Xn(e.koEn, this.reloj) && this.salirSolo(e)
    }
    salirSolo(e) {
      let t = this.jugador(e.def.id),
        n = t ? ir(t) : null;
      if (t && n !== null) {
        this.pedirCambio(e.def.id, n, this.salidaDe(e.def.id));
        return
      }
      // Last KO: withdraw beam (retirar), NOT throw — throwing is sending out the next one and the
      // trainer would try to send out one already fainted when opening the ball.
      if (!t || e.tiroPendiente || e.cambio) return;
      let a = t.activo === null ? null : e.def.actores[t.activo];
      if (!a || a.isAlive || a.isRetired) return;
      // Keep the body until the beam finishes; banking it immediately made the recall look like a
      // no-op (sprite gone → beam fell back to a floating orb).
      // The beam only draws it: the time is counted by the fight. The drawings advance with each screen's own frames, and
      // the body left the field at another tick on each PC (the CPU looks at who is on it)
      let left = retiradaDe(a);
      e.koEn = null, a.lockControl(!1), this.oyente.retirar?.(e.def.id, a, () => {}), e.def.sinEntrenador || At(this.reglas).add({
        // With the fight over, retirarAlFinal takes everyone out
        update: dt => this.retiradosAlFinal || (left -= dt) <= 0 && (window.__PR_PASIVAS_COMBATE?.antesDelBanco?.(a), this.sacarDeLaArena(a), !0),
        destroy() {}
      })
    }
    sincronizarActivo(e) {
      let t = this.jugador(e.def.id);
      if (!t || t.activo === null || e.cambio?.fase === `hueco` || e.tiroPendiente) return;
      let n = e.def.actores[t.activo],
        r = t.equipo[t.activo];
      n && r && !n.isRetired && (!n.isAlive && !r.ko ? (this.partida = nt(this.partida, Ze(t, t.activo, {
        ...r,
        hp: 0,
        ko: !0
      })), e.koEn = this.reloj, this.oyente.alKo?.(e.def.id)) : n.isAlive && r.hp !== n.hp && (this.partida = nt(this.partida, Ze(t, t.activo, {
        ...r,
        hp: n.hp
      }))))
    }
    pedirTiro(e, t, n) {
      e.tiroPendiente = {
        a: t,
        caida: Wn(n, e.def.ladoId, this.mapa),
        falta: P.amague
      }, e.tiroLanzado = !0, this.lanzarBola(e)
    }
    avanzarTiroPendiente(e, t) {
      let n = e.tiroPendiente;
      if (!n) return;
      let r = n.falta - t;
      if (r > 0) {
        e.tiroPendiente = {
          ...n,
          falta: r
        };
        return
      }
      e.tiroPendiente = null;
      let i = this.jugador(e.def.id);
      if (!i) return;
      let a = qn(i, n.a, n.caida, this.mapa);
      e.cambio = a, this.alEmpezarHueco(e, a), r < 0 && this.avanzar(e, -r)
    }
    empezarCambio(e, t) {
      e.cambio = t, e.tiroLanzado = !1;
      let n = t.de === null ? void 0 : e.def.actores[t.de];
      n && (t.retirada = retiradaDe(n), t.oculto = ocultoDe(n));
      n && (e.vidaAlRetirarse = n.hp, n.__hijo?.comeBack(), n.lockControl(!0), window.__PR_PASIVAS_COMBATE?.alEmpezarCambio?.(n, t.retirada), n.isWalking || n.play(`Idle`, !0), this.oyente.retirar?.(e.def.id, n))
    }
    avanzar(e, t) {
      let n = e.cambio;
      if (!n) return;
      n.fase === `retirada` && !e.tiroLanzado && (n.retirada ?? P.retirada) - n.t - t <= P.amague && (e.tiroLanzado = !0, this.lanzarBola(e));
      let {
        cambio: r,
        entradas: i
      } = Hn(n, t);
      if (e.cambio = r, r.fase === `retirada` && r.de !== null) {
        let t = e.def.actores[r.de];
        t?.isAlive && !t.isLocked && t.lockControl(!0);
        // The recall beam hides the body at r.oculto (Ks.dibujarCuerpo): from then on it is gone from
        // the field, so hits no longer reach it until it leaves the arena. .1 s early: the battle clock runs
        // a few frames behind the beam's
        let fin = r.retirada ?? P.retirada;
        t?.isAlive && r.t >= (r.oculto ?? P.retirada * Hs) - .1 && t.setInvulnerable(fin - r.t + .05)
      }
      for (let t of i) t === `hueco` ? this.alEmpezarHueco(e, r) : t === `salida` ? this.alSalir(e, r) : t === `listo` && this.alQuedarListo(e, r)
    }
    lanzarBola(e) {
      // Its drawing keeps the last point it was given: asking salidaDe for one took numbers from the fight's draws, on this PC only
      let p = e.tiroPendiente?.caida ?? e.cambio?.caida;
      this.oyente.tirar?.(e.def.id, () => p = e.tiroPendiente?.caida ?? e.cambio?.caida ?? p)
    }
    alEmpezarHueco(e, t) {
      let n = this.jugador(e.def.id);
      if (!n) return;
      if (t.de !== null) {
        let r = e.def.actores[t.de];
        if (r) {
          let i = r.hp < e.vidaAlRetirarse;
          t.desdeKo || Bt({
            jugador: e.def.id,
            de: r.key,
            a: e.def.actores[t.a]?.key ?? `?`,
            vidaPct: Math.round(100 * e.vidaAlRetirarse / r.maxHp),
            castigado: i,
            trasKo: !1,
            caida: t.caida
          });
          // Natural Cure: before the bench snapshot (what gets put back on entry)
          window.__PR_PASIVAS_COMBATE?.antesDelBanco?.(r);
          let a = at(r);
          n = Ze(n, t.de, a), r.lockControl(!1), this.sacarDeLaArena(r)
        }
      }(t.de === null || t.desdeKo) && Bt({
        jugador: e.def.id,
        de: t.de === null ? null : e.def.actores[t.de]?.key ?? null,
        a: e.def.actores[t.a]?.key ?? `?`,
        vidaPct: null,
        castigado: !1,
        trasKo: t.desdeKo,
        caida: t.caida
      }), this.partida = nt(this.partida, Qn(n, t)), e.koEn = null;
      let r = e.def.actores[t.a];
      r && (r.x = t.caida.x, r.z = t.caida.z, r.lockControl(!0))
    }
    alSalir(e, t) {
      let n = this.jugador(e.def.id),
        r = e.def.actores[t.a],
        i = n?.equipo[t.a];
      if (!n || !r || !i) return;
      e.ultimaSalida = this.reloj, r.entrarDesdeBanco(tt(i), t.caida.x, t.caida.z, ds(n.ladoId)), r.setInvulnerable(P.salida), r.lockControl(!0), this.ponerEnLaArena(r), r.isBurned && At(this.reglas).add(new Vt(this.reglas, r)), r.isPoisoned && At(this.reglas).add(new It(this.reglas, r)), this.oyente.alSalir?.(e.def.id, r), this.copiarForma(r);
      let a = this.arena.filter(e => e !== r && e.isAlive),
        o = Vn(t.caida, n.ladoId, a.map(e => ({
          ladoId: this.ladoDeActor.get(e) ?? -1,
          pos: e.pos
        })), 2 * S.bodyRadius);
      a.forEach((e, t) => {
        let n = o[t];
        if (!n || n.x === 0 && n.z === 0) return;
        let r = Ie(this.mapa, e.pos, {
          x: e.x + n.x,
          z: e.z + n.z
        }, S.bodyRadius);
        e.x = r.x, e.z = r.z
      }), this.partida = nt(this.partida, Un(n, t, this.reloj)), Ft(r, e.def.id)
    }
    alQuedarListo(e, t) {
      e.cambio = null;
      let n = e.def.actores[t.a];
      n?.isAlive && n.lockControl(!1)
    }
    copiarForma(e) {
      window.__PR_MEGA_COMBATE?.alEntrar(e);
      window.__PR_DINAMAX?.alEntrar(e, this.reglas);
      window.__PR_PASIVAS_COMBATE?.alEntrar(e, this.reglas, this);
      let t = this.ladoDeActor,
        n = t.get(e);
      if (e.formaPendiente = !1, window.__PR_PASIVAS_COMBATE ? window.__PR_PASIVAS_COMBATE.transforma(e) : e.key === `ditto`) {
        let PC = window.__PR_PASIVAS_COMBATE, r = PC ? PC.rivalDirecto(this, e) : this.arena.find(r => r !== e && r.isAlive && t.get(r) !== n);
        r ? (PC ? PC.transformar(e, r, this.reglas) : e.transformarEn?.(r)) : e.formaPendiente = !0;
        return
      }
      for (let r of this.arena) r !== e && r.formaPendiente && r.isAlive && t.get(r) !== n && (!window.__PR_PASIVAS_COMBATE || window.__PR_PASIVAS_COMBATE.rivalDirecto(this, r) === e) && (r.formaPendiente = !1, window.__PR_PASIVAS_COMBATE ? window.__PR_PASIVAS_COMBATE.transformar(r, e, this.reglas) : r.transformarEn?.(e))
    }
    ponerEnLaArena(e) {
      this.arena.includes(e) || this.arena.push(e)
    }
    sacarDeLaArena(e) {
      e.guardarEnBanco();
      let t = this.arena.indexOf(e);
      t >= 0 && this.arena.splice(t, 1)
    }
    verFin() {
      if (!this.terminada && this.resultado()) {
        this.terminada = !0;
        // From here on nothing else happens to anyone (curves.js peleaTerminada): the wind, the floor, the weather...
        for (let e of this.jugadores) {
          e.cambio = null, e.tiroPendiente = null;
          for (let t of e.def.actores) t.peleaTerminada = !0
        }
        for (let e of this.arena) e.peleaTerminada = !0
      }
    }
  };

function ds(e) {
  return e === 0 ? 2 : 6
}

function fs(e, t) {
  return !t.isAlive || !He(t.tipos) || Tt(t) || window.__PR_PASIVAS_COMBATE?.bloqueaEstado?.(e, t, `veneno`) || !t.poison() ? !1 : (At(e).add(new It(e, t)), O(e, {
    tipo: `estado`,
    a: t,
    cual: `veneno`,
    nuevo: !0
  }), !0)
}

var hs = class {
    aura = new Bn;
    caster;
    apuntando;
    constructor(e, t, n) {
      this.caster = t, this.apuntando = n, e.fx.world.addChild(this.aura.container)
    }
    update(e) {
      let t = this.apuntando();
      return !t || !this.caster.isAlive || (this.caster.isInvisible || !ye(t, S.auraDeCarga) ? this.aura.hide() : this.aura.draw(this.caster, t, e), !1)
    }
    destroy() {
      this.aura.destroy()
    }
  },
  gs = {
    flames: [16742938, 16754219, 16765503],
    smoke: 3813420,
    number: 16747069
  },
  _s = {
    flame: 16,
    smoke: 3
  },
  vs = new WeakMap;

function ys(e, t, n) {
  n > 0 && e.fx.floatingText(t.bodyScreenPoint, `${n}`, gs.number, t.depthScale * .9), vs.get(t)?.flare()
}
var bs = class {
    ctx;
    target;
    acc = {
      flame: 0,
      smoke: 0
    };
    constructor(e, t) {
      this.ctx = e, this.target = t, vs.set(t, this)
    }
    update(e) {
      let t = this.target;
      return !t.isAlive || !t.isBurned || (t.estado === `suelo` && this.emit(e), !t.isAlive)
    }
    destroy() {
      vs.get(this.target) === this && vs.delete(this.target)
    }
    emit(e) {
      let t = j(),
        n = this.target,
        r = n.depthScale,
        i = n.bodyScreenPoint,
        a = n.feetScreenPoint,
        o = Math.max(6, (a.y - i.y) * .9);
      for (this.acc.flame += e * _s.flame; this.acc.flame >= 1;) {
        --this.acc.flame;
        let e = sr(gs.flames);
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: i.x + (Math.random() - .5) * o * 1.4,
          y: i.y + (Math.random() - .2) * o,
          vx: (Math.random() - .5) * 12 * r,
          vy: -(45 + Math.random() * 40) * r,
          gravity: -60 * r,
          drag: .8,
          life: .35 + Math.random() * .25,
          scaleFrom: .22 * r,
          scaleTo: .05 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: e,
          blend: `add`,
          rotation: -Math.PI / 2,
          stretch: .45,
          depthScale: r
        })
      }
      for (this.acc.smoke += e * _s.smoke; this.acc.smoke >= 1;) --this.acc.smoke, this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: i.x + (Math.random() - .5) * o,
        y: i.y - o * .6,
        vx: (Math.random() - .5) * 10 * r,
        vy: -28 * r,
        life: .9,
        scaleFrom: .18 * r,
        scaleTo: .5 * r,
        alphaFrom: .35,
        alphaTo: 0,
        tint: gs.smoke,
        depthScale: r,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.5
      })
    }
    flare() {
      let e = j(),
        t = this.target,
        n = t.depthScale,
        r = t.bodyScreenPoint;
      this.ctx.fx.particles.burst(8, () => {
        let t = -Math.PI / 2 + (Math.random() - .5) * 1.8,
          i = (60 + Math.random() * 70) * n;
        return {
          texture: e.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i,
          drag: 2.5,
          gravity: -40 * n,
          life: .3 + Math.random() * .15,
          scaleFrom: .3 * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: gs.flames[Math.floor(Math.random() * 3)] ?? gs.flames[0],
          blend: `add`,
          faceVelocity: !0,
          stretch: .6,
          depthScale: n
        }
      })
    }
  },
  xs = {
    grow: .14,
    flash: .16,
    glints: 2.2,
    mist: 3
  },
  Ss = class {
    ctx;
    target;
    block = new hr;
    acc = {
      glints: 0,
      mist: 0
    };
    hits;
    left = fe.duracion;
    t = 0;
    flashLeft = 0;
    shapeOf = null;
    poly = [];
    core = {
      x: 0,
      y: 0
    };
    constructor(e, t) {
      this.ctx = e, this.target = t, this.hits = t.hitsTaken, e.fx.world.addChild(this.block.mesh);
      let n = t.feetScreenPoint;
      _r(e.fx.smoke, n.x, n.y - 4 * t.depthScale, t.depthScale, 6, 22), vr(e.fx.particles, t.bodyScreenPoint.x, t.bodyScreenPoint.y, t.depthScale, 8, 70)
    }
    update(e) {
      let t = this.target;
      if (!t.isAlive) return t.isRetired || this.shatter(), !0;
      let n = t.hitsTaken - this.hits;
      if (this.hits = t.hitsTaken, this.left -= n * fe.grietaPorGolpe, !t.isFrozen) return t.wasMeltedByFire ? this.melt() : this.shatter(), !0;
      this.t += e, this.left = Math.max(0, this.left - e), n > 0 && (this.flashLeft = xs.flash, this.chip()), this.flashLeft = Math.max(0, this.flashLeft - e), this.ensureShape(t.currentTexture);
      let r = t.spriteScreenCenter,
        i = t.renderScale;
      return this.block.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: t.currentTexture,
        time: this.t,
        grow: Pt(this.t, 0, xs.grow),
        damage: 1 - this.left / fe.duracion,
        flash: this.flashLeft / xs.flash,
        alpha: 1
      }), this.emit(e), !1
    }
    destroy() {
      this.block.destroy()
    }
    ensureShape(e) {
      if (e === this.shapeOf) return;
      this.shapeOf = e;
      let t = cr(e),
        n = e.frame,
        r = t ? dr(t) : [],
        i = pr(r.length > 0 ? r : [{
          x: n.width * .3,
          y: n.height * .35
        }, {
          x: n.width * .7,
          y: n.height * .35
        }, {
          x: n.width * .7,
          y: n.height * .85
        }, {
          x: n.width * .3,
          y: n.height * .85
        }]);
      this.poly = fr(i, Math.random), this.core = mr(this.poly), this.block.setShape(this.poly, this.core, ur(this.poly, this.core, Math.random, 6))
    }
    toScreen(e) {
      let t = this.target,
        n = t.spriteScreenCenter,
        r = t.renderScale,
        i = t.currentTexture.frame;
      return {
        x: n.x + (e.x - i.width / 2) * r.x,
        y: n.y + (e.y - i.height / 2) * r.y
      }
    }
    randomInside() {
      let e = 1 / 0,
        t = 1 / 0,
        n = -1 / 0,
        r = -1 / 0;
      for (let i of this.poly) e = Math.min(e, i.x), t = Math.min(t, i.y), n = Math.max(n, i.x), r = Math.max(r, i.y);
      for (let i = 0; i < 8 && Number.isFinite(e); i++) {
        let i = {
          x: e + (n - e) * Math.random(),
          y: t + (r - t) * Math.random()
        };
        if (lr(this.poly, i) > 1) return this.toScreen(i)
      }
      return this.toScreen(this.core)
    }
    emit(e) {
      let t = this.target,
        n = t.depthScale;
      for (this.acc.glints += e * xs.glints; this.acc.glints >= 1;) {
        --this.acc.glints;
        let e = this.randomInside();
        this.ctx.fx.particles.spawn({
          texture: j().spark,
          x: e.x,
          y: e.y,
          life: .32,
          scaleFrom: .05 * n,
          scaleTo: .22 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          rotation: Math.random() * .6,
          depthScale: n
        })
      }
      for (this.acc.mist += e * xs.mist; this.acc.mist >= 1;) {
        --this.acc.mist;
        let e = t.feetScreenPoint;
        _r(this.ctx.fx.smoke, e.x, e.y - 3 * n, n * .8, 1, 26)
      }
    }
    chip() {
      let e = this.target.depthScale,
        t = this.randomInside();
      gr(this.ctx.fx.particles, {
        x: t.x,
        y: t.y,
        s: e,
        count: 5,
        speed: 120,
        size: .22
      }), vr(this.ctx.fx.particles, t.x, t.y, e, 4, 60)
    }
    shatter() {
      let e = this.target,
        t = e.depthScale,
        n = this.toScreen(this.core);
      for (let e = 0; e < 4; e++) {
        let e = this.randomInside();
        gr(this.ctx.fx.particles, {
          x: e.x,
          y: e.y,
          s: t,
          count: 5,
          speed: 170,
          size: .36,
          spread: 8
        })
      }
      vr(this.ctx.fx.particles, n.x, n.y, t, 10, 120);
      let r = e.feetScreenPoint;
      _r(this.ctx.fx.smoke, r.x, r.y - 8 * t, t, 7, 30), this.ctx.fx.flash(yr.light, .1, .1), this.ctx.fx.shake(3, .12)
    }
    melt() {
      let e = this.target,
        t = e.depthScale,
        n = j(),
        r = e.bodyScreenPoint;
      this.ctx.fx.smoke.burst(9, () => ({
        texture: n.puff,
        x: r.x + (Math.random() - .5) * 26 * t,
        y: r.y + (Math.random() - .3) * 20 * t,
        vx: (Math.random() - .5) * 20 * t,
        vy: -(40 + Math.random() * 40) * t,
        drag: 1.2,
        life: .8 + Math.random() * .4,
        scaleFrom: .16 * t,
        scaleTo: .5 * t,
        alphaFrom: .6,
        alphaTo: 0,
        tint: 16054266,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.5,
        depthScale: t
      })), this.ctx.fx.particles.burst(12, () => {
        let e = this.randomInside();
        return {
          texture: n.drop,
          x: e.x,
          y: e.y,
          vx: (Math.random() - .5) * 40 * t,
          vy: (Math.random() * 30 - 40) * t,
          gravity: 600 * t,
          life: .35 + Math.random() * .25,
          scaleFrom: .07 * t,
          scaleTo: .05 * t,
          alphaFrom: 1,
          alphaTo: .3,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: t
        }
      })
    }
  },
  Cs = {
    bubbles: [14264063, 13073919, 15320831],
    number: 13798655,
    ring: 14048255
  },
  K = {
    gasRate: 14,
    bubbleRate: 9,
    dripRate: 3,
    pulse: .36,
    pulseBubbles: 16,
    pulseGas: 12,
    squeeze: .12,
    squeezeTime: .18
  },
  ws = new WeakMap;

function Ts(e, t, n, r) {
  n > 0 && (e.fx.floatingText(t.bodyScreenPoint, `${n}`, Cs.number, t.depthScale * (1 + Math.min(r, 6) * .07)), t.flashTint(Nt, K.pulse)), ws.get(t)?.pulse(r > 0 ? 1 + r * .18 : 1)
}
var Es = class {
    ctx;
    target;
    duplicate;
    acc = {
      gas: 0,
      bubble: 0,
      drip: 0
    };
    t = 0;
    squeezeUntil = -1;
    squeezing = !1;
    constructor(e, t) {
      this.ctx = e, this.target = t, this.duplicate = ws.has(t), this.duplicate || ws.set(t, this)
    }
    update(e) {
      let t = this.target;
      return this.duplicate || !t.isAlive || (this.t += e, this.squeeze(), !t.isPoisoned) ? !0 : (t.estado !== `subsuelo` && this.emit(e), !t.isAlive)
    }
    destroy() {
      this.duplicate || (ws.delete(this.target), this.stopSqueeze())
    }
    emit(e) {
      let t = this.target,
        n = t.depthScale,
        r = br(t),
        i = this.ctx.fx;
      for (this.acc.gas += e * K.gasRate; this.acc.gas >= 1;) {
        --this.acc.gas;
        let e = Math.random() < .5 ? -1 : 1;
        Cr(i, {
          x: r.x + e * r.hw * (.3 + Math.random() * .6),
          y: r.y + (Math.random() - .2) * r.hh,
          vx: e * (8 + Math.random() * 18) * n,
          vy: -(10 + Math.random() * 20) * n,
          lift: -10 * n,
          from: .16 * n,
          to: (.38 + Math.random() * .2) * n,
          life: .9 + Math.random() * .5,
          alpha: .4,
          depth: n,
          drag: 1,
          front: Math.random() < .35
        })
      }
      for (this.acc.bubble += e * K.bubbleRate; this.acc.bubble >= 1;) --this.acc.bubble, this.bubble(r.x + (Math.random() - .5) * r.hw * 1.6, r.y + (Math.random() - .3) * r.hh, n, 1);
      for (this.acc.drip += e * K.dripRate; this.acc.drip >= 1;) {
        --this.acc.drip;
        let e = t.feetScreenPoint,
          a = r.y + (Math.random() - .2) * r.hh;
        i.particles.spawn({
          texture: Tr().glob,
          x: r.x + (Math.random() - .5) * r.hw * 1.4,
          y: a,
          vy: 10 * n,
          gravity: 500 * n,
          life: Math.max(.1, Math.sqrt(2 * Math.max(4, e.y - a) / (500 * n))),
          scaleFrom: .1 * n,
          scaleTo: .07 * n,
          alphaFrom: 1,
          alphaTo: .8,
          faceVelocity: !0,
          stretch: .7,
          depthScale: n
        })
      }
    }
    pulse(e = 1) {
      let t = this.target;
      if (t.estado === `subsuelo`) return;
      let n = br(t),
        r = t.depthScale,
        i = this.ctx.fx;
      Sr(i, {
        x: n.x,
        y: n.y,
        tamano: n.hh / 40 * 1.6,
        vida: .35,
        alfa: .7,
        profundidad: r
      }), i.particles.spawn({
        texture: j().ring,
        x: n.x,
        y: n.y,
        life: .32,
        scaleFrom: n.hh / 64 * .8,
        scaleTo: n.hh / 64 * 2.4 * e,
        alphaFrom: .9,
        alphaTo: 0,
        tint: Cs.ring,
        blend: `add`,
        depthScale: r
      });
      for (let t = 0; t < Math.round(K.pulseGas * e); t++) {
        let e = Math.random() * Math.PI * 2;
        Cr(i, {
          x: n.x + Math.cos(e) * n.hw * .6,
          y: n.y + Math.sin(e) * n.hh * .6,
          vx: Math.cos(e) * (50 + Math.random() * 50) * r,
          vy: Math.sin(e) * (30 + Math.random() * 30) * r - 20 * r,
          from: .18 * r,
          to: (.5 + Math.random() * .25) * r,
          life: .7 + Math.random() * .4,
          alpha: .5,
          depth: r,
          drag: 2.4,
          front: t % 2 == 0,
          tint: t % 3 == 0 ? wr.light : void 0
        })
      }
      for (let t = 0; t < Math.round(K.pulseBubbles * e); t++) this.bubble(n.x + (Math.random() - .5) * n.hw * 1.4, n.y + (Math.random() - .5) * n.hh, r, 2.6);
      this.squeezeUntil = this.t + K.squeezeTime
    }
    bubble(e, t, n, r) {
      let i = (.2 + Math.random() * .18) * n;
      this.ctx.fx.particles.spawn({
        texture: Tr().bubble,
        x: e,
        y: t,
        vx: (Math.random() - .5) * 18 * n * r,
        vy: -(22 + Math.random() * 26) * n * r,
        gravity: -30 * n,
        drag: 1.2,
        life: .5 + Math.random() * .35,
        scaleFrom: i * .5,
        scaleTo: i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: sr(Cs.bubbles),
        depthScale: n
      })
    }
    squeeze() {
      let e = this.target,
        t = (this.squeezeUntil - this.t) / K.squeezeTime;
      if (t <= 0 || e.isLocked || e.isFrozen || e.estado !== `suelo`) {
        this.stopSqueeze();
        return
      }
      this.squeezing = !0;
      let n = K.squeeze * Math.sin(t * Math.PI);
      e.setSquash(1 - n, 1 + n * .6)
    }
    stopSqueeze() {
      this.squeezing && (this.squeezing = !1, !this.target.isLocked && this.target.isAlive && this.target.setSquash(1))
    }
  },
  Ds = {
    halo: 10397439,
    motes: [13225727, 11859408, 15264511],
    zzz: 14212351
  },
  q = {
    breath: .7,
    swell: .035,
    zzzEvery: .85,
    motes: 9,
    fade: .2
  },
  Os = new WeakSet,
  ks = class {
    ctx;
    target;
    halo;
    duplicate;
    t = 0;
    zAcc = 0;
    moteAcc = 0;
    zCount = 0;
    constructor(e, t) {
      this.ctx = e, this.target = t, this.duplicate = Os.has(t), this.halo = new A(j().glow), this.halo.anchor.set(.5), this.halo.tint = Ds.halo, this.halo.blendMode = `normal`, this.halo.alpha = 0, !this.duplicate && (Os.add(t), e.fx.world.addChild(this.halo))
    }
    update(e) {
      if (this.duplicate) return !0;
      let t = this.target;
      if (!t.isAsleep || !t.isAlive) return !0;
      this.t += e;
      let n = Math.min(1, this.t / q.fade),
        r = Math.sin(this.t * Math.PI * 2 * q.breath);
      t.setSquash(1 + r * q.swell, 1 - r * q.swell * .5);
      let i = w(t),
        a = t.depthScale;
      if (this.halo.position.set(i.x, i.y + 6 * a), this.halo.scale.set((.3 + .03 * r) * a), this.halo.alpha = .3 * n * (.8 + .2 * r), this.emitMotes(e, i, a), this.zAcc += e, this.zAcc >= q.zzzEvery) {
        this.zAcc -= q.zzzEvery, this.zCount += 1;
        let e = this.zCount % 2 == 0;
        this.ctx.fx.floatingText({
          x: i.x + (e ? 8 : 3) * a,
          y: i.y + 4 * a
        }, e ? `Z` : `z`, Ds.zzz, a * (e ? 1.3 : 1))
      }
      return !1
    }
    destroy() {
      this.duplicate || (Os.delete(this.target), this.target.isAlive && this.target.setSquash(1)), this.halo.destroy()
    }
    emitMotes(e, t, n) {
      let r = j();
      for (this.moteAcc += e * q.motes; this.moteAcc >= 1;) {
        --this.moteAcc;
        let e = Math.random() * Math.PI * 2,
          i = (8 + Math.random() * 12) * n,
          a = sr(Ds.motes) ?? Ds.halo;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: t.x + Math.cos(e) * i,
          y: t.y + 8 * n + Math.sin(e) * i * .6,
          vx: (Math.random() - .5) * 8 * n,
          vy: -(4 + Math.random() * 8) * n,
          drag: .5,
          life: .9 + Math.random() * .6,
          scaleFrom: .05 * n,
          scaleTo: .02 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: a,
          blend: `normal`,
          depthScale: n
        })
      }
    }
  },
  J = {
    vuelo: .5,
    apertura: .25
  },
  Y = {
    amague: P.amague,
    regreso: .2,
    gesto: 1
  };

function As(e, t = 0, n = 1, r = Me.halfWidth) {
  let i = e === `izquierda` ? -1 : 1,
    a = Math.min(Me.depth - 20, Math.max(20, Me.depth / 2 + nr(t, n)));
  return {
    x: i * (r + 56),
    z: a
  }
}

function js(e, t, n) {
  let r = D(e),
    i = Math.max(0, n - t),
    a = 2 * i + 2 * Math.sqrt(i * (i + Math.max(0, t))),
    o = -(a + t);
  return Math.max(0, o * r * r + a * r + t)
}

function Ms(e, t) {
  return Math.min(130, Math.max(e + 24, 34 + t * .18))
}
var Ns = .84,
  Ps = 9;

function Fs(e, t) {
  let {
    desde: n,
    hasta: r,
    h0: i
  } = t, a = J.vuelo * Ns, o = r.x - n.x, s = r.z - n.z, c = Math.hypot(o, s), l = c > 18 ? Ps / c : 0, u = {
    x: r.x - o * l,
    z: r.z - s * l
  };
  if (e < a) {
    let t = D(e / a);
    return {
      x: E(n.x, u.x, t),
      z: E(n.z, u.z, t),
      altura: js(t, i, Ms(i, c)),
      fase: `vuelo`
    }
  }
  if (e < J.vuelo) {
    let t = D((e - a) / (J.vuelo - a));
    return {
      x: E(u.x, r.x, t),
      z: E(u.z, r.z, t),
      altura: 36 * t * (1 - t),
      fase: `rebote`
    }
  }
  let d = J.vuelo + J.apertura;
  if (e < d) return {
    x: r.x,
    z: r.z,
    altura: 0,
    fase: `abierta`
  };
  if (e < d + Y.regreso) {
    let t = D((e - d) / Y.regreso),
      a = t * t;
    return {
      x: E(r.x, n.x, a),
      z: E(r.z, n.z, a),
      altura: E(0, i, a) + 22 * Math.sin(Math.PI * t),
      fase: `regreso`
    }
  }
  return {
    x: n.x,
    z: n.z,
    altura: i,
    fase: `fin`
  }
}
var Is = J.vuelo + J.apertura + Y.regreso,
  Ls = 16,
  Rs = 17,
  zs = .022,
  Bs = class {
    ctx;
    desde;
    hastaDe;
    alCaer;
    opciones;
    h0;
    hastaFijo = null;
    bola;
    sombra;
    destello;
    nucleo;
    columna;
    ondas;
    punto;
    t = 0;
    abierta = !1;
    estela = 0;
    cancelada = !1;
    constructor(e, t, n, r, i = {}) {
      this.ctx = e, this.desde = {
        ...t
      }, this.hastaDe = typeof n == `function` ? n : () => n, this.alCaer = r, this.opciones = i, this.h0 = i.h0 ?? 26;
      let a = j(),
        o = Nn();
      this.bola = this.sprite(o.cerrada, `normal`), this.sombra = this.sprite(a.disc, `normal`), this.sombra.tint = 0, this.destello = this.sprite(a.glow, `add`), this.nucleo = this.sprite(a.disc, `add`), this.columna = this.sprite(o.haz, `add`), this.columna.anchor.set(0, .5), this.columna.rotation = -Math.PI / 2, this.ondas = [this.sprite(a.ring, `normal`), this.sprite(a.ring, `add`)], this.punto = this.sprite(a.glow, `add`);
      for (let e of [this.destello, this.nucleo, this.columna, ...this.ondas, this.punto]) e.visible = !1;
      e.fx.floor.addChild(this.sombra, ...this.ondas), e.fx.world.addChild(this.columna, this.destello, this.bola, this.nucleo, this.punto)
    }
    cancelar() {
      this.cancelada = !0
    }
    update(e) {
      if (this.cancelada) return !0;
      this.t += e;
      let t = Fs(this.t, this.ruta());
      return t.fase === `vuelo` || t.fase === `rebote` ? (this.opciones.alVolar?.(Math.min(1, this.t / J.vuelo)), t.fase === `rebote` && !this.hastaFijo && (this.hastaFijo = {
        ...this.hastaDe()
      }), this.dibujarVuelo(t, e)) : t.fase === `abierta` ? (this.abierta || this.abrir(t), this.dibujarApertura(t)) : t.fase === `regreso` && this.dibujarRegreso(t, e), this.t >= Is
    }
    destroy() {
      for (let e of [this.bola, this.sombra, this.destello, this.nucleo, this.columna, ...this.ondas, this.punto]) e.destroy()
    }
    sprite(e, t) {
      let n = new A(e);
      return n.anchor.set(.5), n.blendMode = t, n
    }
    ruta() {
      let e = this.hastaFijo ?? this.hastaDe();
      if (this.t < J.vuelo + J.apertura) return {
        desde: this.desde,
        hasta: e,
        h0: this.h0
      };
      let t = this.opciones.vuelveA?.() ?? {
        pos: this.desde,
        altura: this.h0
      };
      return {
        desde: t.pos,
        hasta: e,
        h0: t.altura
      }
    }
    pantalla(e, t, n) {
      let r = x(e, t, this.ctx.fx.camX);
      return {
        x: r.sx,
        y: r.sy - n * r.scale,
        piso: r.sy,
        s: r.scale
      }
    }
    dibujarVuelo(e, t) {
      let n = this.pantalla(e.x, e.z, e.altura);
      this.bola.position.set(Math.round(n.x), Math.round(n.y)), this.bola.scale.set(n.s), this.bola.rotation += Rs * (e.fase === `rebote` ? .45 : 1) * t, this.dibujarSombra(e, n), this.estela += t, e.fase === `vuelo` && this.estela >= zs && this.t < J.vuelo * .84 && (this.estela = 0, this.ctx.fx.particles.spawn({
        texture: j().glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .1 * n.s,
        scaleTo: .02 * n.s,
        alphaFrom: .55,
        alphaTo: 0,
        tint: 16773862,
        blend: `add`,
        depthScale: n.s
      }))
    }
    dibujarSombra(e, t) {
      let n = Math.max(.35, 1 - e.altura / 160),
        r = 11 * 1.15 * n * t.s;
      this.sombra.position.set(t.x, t.piso), this.sombra.scale.set(r / this.sombra.texture.width, r * er / this.sombra.texture.height), this.sombra.alpha = .38 * n
    }
    abrir(e) {
      this.abierta = !0, this.alCaer();
      let t = this.pantalla(e.x, e.z, Ls);
      this.bola.texture = Nn().abierta, this.bola.rotation = 0;
      for (let e of [this.destello, this.nucleo, this.columna, ...this.ondas]) e.visible = !0;
      this.ctx.fx.shake(2, .12);
      let n = j();
      this.ctx.fx.particles.burst(10, e => {
        let r = e / 10 * Math.PI * 2 + Math.random() * .3,
          i = (260 + Math.random() * 160) * t.s;
        return {
          texture: n.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .75,
          drag: 6,
          life: .24,
          scaleFrom: .42 * t.s,
          scaleTo: .12 * t.s,
          stretch: 2.2,
          faceVelocity: !0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          depthScale: t.s
        }
      }), this.ctx.fx.smoke.burst(12, e => {
        let r = e / 12 * Math.PI * 2 + Math.random() * .4,
          i = (70 + Math.random() * 60) * t.s;
        return {
          texture: n.puff,
          x: t.x + Math.cos(r) * 6 * t.s,
          y: t.piso - 6 * t.s + Math.sin(r) * 3 * t.s,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * er - 18 * t.s,
          drag: 3.2,
          life: .4,
          scaleFrom: .3 * t.s,
          scaleTo: .75 * t.s,
          alphaFrom: .85,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 2,
          tint: 16777215,
          depthScale: t.s
        }
      })
    }
    dibujarApertura(e) {
      let t = Math.min(1, (this.t - J.vuelo) / J.apertura),
        n = this.pantalla(e.x, e.z, 0),
        r = this.pantalla(e.x, e.z, Ls),
        i = n.s;
      this.bola.position.set(Math.round(n.x), Math.round(n.y - 11 / 2 * i)), this.bola.scale.set(i), this.dibujarSombra(e, n);
      let a = Ht(t),
        o = (30 + 46 * a) * i;
      this.destello.position.set(r.x, r.y), this.destello.scale.set(o * 2 / this.destello.texture.width), this.destello.alpha = (1 - t) ** 3, this.nucleo.position.set(r.x, r.y), this.nucleo.scale.set(((1 - t) * 22 + 4) * i * 2 / this.nucleo.texture.width), this.nucleo.alpha = 1 - t, this.columna.position.set(n.x, n.y), this.columna.scale.set(70 * i * (.6 + .4 * a) / this.columna.texture.width, 30 * i * (1 - t * .7) / this.columna.texture.height), this.columna.alpha = .9 * (1 - t), this.ondas.forEach((e, r) => {
        let a = zt(Math.min(1, Math.max(0, t * 1.25 - r * .25))),
          o = (8 + 38 * a) * i / .43;
        e.position.set(n.x, n.y), e.scale.set(o * 2 / e.texture.width, o * 2 * er / e.texture.height), e.alpha = (1 - a) * (r === 0 ? .95 : .8)
      })
    }
    dibujarRegreso(e, t) {
      for (let e of [this.bola, this.sombra, this.destello, this.nucleo, this.columna, ...this.ondas]) e.visible = !1;
      let n = this.pantalla(e.x, e.z, e.altura),
        r = Math.min(1, (this.t - J.vuelo - J.apertura) / Y.regreso);
      this.punto.visible = !0, this.punto.position.set(n.x, n.y), this.punto.scale.set(14 * n.s / this.punto.texture.width * (1 + .4 * (1 - r))), this.punto.tint = 16769240, this.punto.alpha = 1, this.estela += t, this.estela >= zs * .6 && (this.estela = 0, this.ctx.fx.particles.spawn({
        texture: j().glow,
        x: n.x,
        y: n.y,
        life: .12,
        scaleFrom: .09 * n.s,
        scaleTo: .02 * n.s,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 16747130,
        blend: `add`,
        depthScale: n.s
      }))
    }
  },
  Vs = .2,
  Hs = .38,
  Us = 16722474,
  Ws = .018,
  Gs = 18,
  Ks = class {
    ctx;
    desde;
    mano;
    duracion;
    alTerminar;
    cuerpo;
    halo;
    nucleo;
    brillo;
    // Round light at the beam's tip, so it does not end square
    punta;
    puntaNucleo;
    silueta;
    orbe;
    filtro = new Ur;
    t = 0;
    chispa = 0;
    oculto = !1;
    terminado = !1;
    constructor(e, t, n, r, i, a) {
      this.ctx = e, this.desde = typeof t == `function` ? t : () => t, this.mano = n, this.duracion = Math.max(.05, r), this.alTerminar = i, this.cuerpo = a;
      // Part of the beam until the body vanishes: by the Pokémon's height (ocultoDe)
      this.hs = a ? Math.min(.95, ocultoDe(a) / this.duracion) : Hs;
      let o = j(),
        s = Nn().haz;
      this.halo = this.sprite(s, 0, .5), this.nucleo = this.sprite(s, 0, .5), this.brillo = this.sprite(o.glow, .5, .5), this.punta = this.sprite(o.glow, .5, .5), this.puntaNucleo = this.sprite(o.glow, .5, .5), this.orbe = this.sprite(o.glow, .5, .5), this.silueta = new A, this.silueta.anchor.set(.5), this.silueta.filters = [this.filtro], this.silueta.alpha = 0, this.orbe.visible = !a, e.fx.world.addChild(this.halo, this.punta, this.silueta, this.orbe, this.nucleo, this.puntaNucleo, this.brillo)
    }
    cancelar() {
      this.terminado = !0, this.oculto && this.cuerpo && !this.cuerpo.isRetired && this.cuerpo.setHidden(!1)
    }
    update(e) {
      if (this.terminado) return !0;
      this.t += e;
      let t = D(this.t / this.duracion),
        n = this.mano(),
        r = this.puntoDelCuerpo();
      return this.dibujarCuerpo(t, r, n), this.dibujarHaz(t, n, this.puntoDelHaz(r)), this.chispas(e, t, r, n), t >= 1 && (this.terminado = !0, this.cerrar(n), this.alTerminar(), !0)
    }
    destroy() {
      for (let e of [this.halo, this.nucleo, this.brillo, this.punta, this.puntaNucleo, this.silueta, this.orbe]) e.destroy();
      this.filtro.destroy()
    }
    sprite(e, t, n) {
      let r = new A(e);
      return r.anchor.set(t, n), r.blendMode = `add`, r
    }
    puntoDelCuerpo() {
      let e = this.cuerpo;
      if (e && !e.isRetired) {
        let t = e.spriteScreenCenter;
        return {
          x: t.x,
          y: t.y,
          s: e.depthScale
        }
      }
      let t = this.desde(),
        n = x(t.x, t.z, this.ctx.fx.camX);
      return {
        x: n.sx,
        y: n.sy - Gs * n.scale,
        s: n.scale
      }
    }
    // Where the beam ends: the middle of the body (feet to head by altoPx), not the middle of the frame, which
    // has room above and falls near the feet
    puntoDelHaz(r) {
      let e = this.cuerpo;
      if (!e || e.isRetired || !e.container || !(e.data?.altoPx > 0)) return r;
      return {
        x: r.x,
        y: e.container.y - e.data.altoPx / 2 * e.container.scale.y,
        s: r.s
      }
    }
    aspiracion(e) {
      return Lt(D((e - this.hs) / (1 - this.hs)))
    }
    dibujarCuerpo(e, t, n) {
      let r = this.aspiracion(e),
        i = E(t.x, n.x, r),
        a = E(t.y, n.y, r),
        o = E(1, .06, r),
        s = .25 + .35 * (.5 + .5 * Math.sin(this.t * 55)) + .4 * r,
        c = E(.16, 1, s),
        l = E(.16, 1, s);
      this.filtro.matrix = [0, 0, 0, 0, 1, 0, 0, 0, 0, c, 0, 0, 0, 0, l, 0, 0, 0, 1, 0];
      let u = this.cuerpo;
      if (u && !u.isRetired) {
        this.silueta.texture = u.currentTexture;
        let t = u.renderScale;
        this.silueta.position.set(i, a), this.silueta.scale.set(t.x * o, t.y * o), this.silueta.alpha = zt(D(e / this.hs)), u.flashTint(Us, .05), !this.oculto && e >= this.hs && (this.oculto = !0, u.setHidden(!0, !0))
      } else this.silueta.visible = !1, this.orbe.position.set(i, a), this.orbe.tint = Us, this.orbe.scale.set(E(36, 6, r) * t.s / this.orbe.texture.width * 2), this.orbe.alpha = zt(D(e / this.hs))
    }
    dibujarHaz(e, t, n) {
      let r = this.aspiracion(e),
        i = zt(D(e / Vs)),
        a = n.x - t.x,
        o = n.y - t.y,
        s = Math.hypot(a, o) * i * (1 - r),
        c = Math.atan2(o, a),
        l = 1 + .18 * Math.sin(this.t * 70),
        u = t.s;
      for (let [e, n, i, a] of [
          [this.halo, 16, Us, .85],
          [this.nucleo, 4, 16777215, 1]
        ]) e.position.set(t.x, t.y), e.rotation = c, e.scale.set(s / e.texture.width, n * u * l / e.texture.height * 2.2), e.tint = i, e.alpha = a * (1 - r * .6);
      // Behind the Pokémon while it is on the field, so the end of the beam does not show
      let cu = this.cuerpo,
        z = cu && !cu.isRetired && cu.container ? cu.container.zIndex - .01 : 0;
      this.halo.zIndex = z, this.nucleo.zIndex = z;
      // Tip: a pulsing round light where the beam ends (halo red, white core), as wide as the beam
      let largo = Math.hypot(a, o) || 1,
        px = t.x + a / largo * s,
        py = t.y + o / largo * s,
        vis = s > 1;
      for (let [p, ancho, color, alfa] of [
          [this.punta, 16 * 2.2 * 1.6, Us, .9],
          [this.puntaNucleo, 4 * 2.2 * 2, 16777215, 1]
        ]) p.visible = vis, p.position.set(px, py), p.zIndex = z, p.tint = color, p.alpha = alfa * (1 - r * .6), p.scale.set(ancho * u * l / p.texture.width);
      this.brillo.position.set(t.x, t.y), this.brillo.tint = 16736336, this.brillo.scale.set((18 + 10 * Math.sin(this.t * 30) + 14 * r) * u * 2 / this.brillo.texture.width), this.brillo.alpha = .9
    }
    chispas(e, t, n, r) {
      if (this.chispa += e, this.chispa < Ws || t < Vs * .5) return;
      this.chispa = 0;
      let i = r.x - n.x,
        a = r.y - n.y,
        o = .16,
        s = n.s;
      this.ctx.fx.particles.spawn({
        texture: j().spark,
        x: n.x + (Math.random() - .5) * 18 * s,
        y: n.y + (Math.random() - .5) * 22 * s,
        vx: i / o,
        vy: a / o,
        life: o,
        scaleFrom: .22 * s,
        scaleTo: .08 * s,
        alphaFrom: 1,
        alphaTo: .3,
        tint: Math.random() < .35 ? 16777215 : 16730682,
        blend: `add`,
        rotation: Math.random() * 6,
        depthScale: s
      })
    }
    cerrar(e) {
      for (let e of [this.halo, this.nucleo, this.punta, this.puntaNucleo, this.silueta, this.orbe]) e.visible = !1;
      let t = j();
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: e.x,
        y: e.y,
        life: .18,
        scaleFrom: .7 * e.s,
        scaleTo: .15 * e.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16765128,
        blend: `add`,
        depthScale: e.s
      }), this.ctx.fx.particles.burst(6, n => {
        let r = n / 6 * Math.PI * 2;
        return {
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * 90 * e.s,
          vy: Math.sin(r) * 90 * e.s,
          drag: 5,
          life: .2,
          scaleFrom: .2 * e.s,
          scaleTo: .05 * e.s,
          tint: 16738906,
          blend: `add`,
          depthScale: e.s
        }
      })
    }
  },
  qs = P.retirada,
  Js = [16774048, 16777215, 10479871, 16756952, 12124080],
  Ys = class {
    ladoId;
    jugadorId;
    lado;
    pos;
    container = new k;
    ctx;
    skin;
    arte;
    arteFinal;
    seq;
    sprite;
    sombra = new A;
    escalaMundo = 1;
    mira;
    accion;
    tAccion = 0;
    cuadro;
    // Its Pokémon is out: no Poké Ball in the hand, from the throw until it is called back
    ballOut = !1;
    bola = null;
    haz = null;
    tiro = null;
    destruido = !1;
    // Saying a phrase (trainer-speech.js): its portrait stays meanwhile
    speaking = !1;
    constructor(e, t, n, r, i = {}) {
      this.ctx = e, this.ladoId = t, this.jugadorId = n, this.lado = r, // With two on a side, the first one goes at the bottom, the second at the top (as their HP bars read; the
      // teams and their Pokémon keep their order)
      this.pos = As(r, i.de - 1 - i.indice, i.de, y(e).halfWidth), this.mira = r === `izquierda` ? 1 : -1, this.skin = i.skin ?? (r === `izquierda` ? `rojo` : `azul`), this.arte = On(this.skin), this.arteFinal = Mn(this.skin), this.seq = Dn(this.arte, Y), this.accion = {
        cuadros: this.seq.quieto,
        loop: !0,
        hasta: 1 / 0
      }, this.cuadro = this.seq.quieto[0], this.arte.fuente === `codigo` && kn(), this.sprite = new A(this.textura()), this.anclar(), this.sprite.scale.x = this.mira, this.container.label = `entrenador`, this.container.addChild(this.sombra, this.sprite), e.fx.behind.addChild(this.container), this.ubicar()
    }
    tirar(e, t, n) {
      this.destruido || (!this.arteFinal && Mn(this.skin) && (this.arte = On(this.skin), this.arteFinal = !0, this.seq = Dn(this.arte, Y), this.anclar()), this.empezar(this.seq.tiro, !1, jn(this.seq.tiro)), this.tiro = {
        destino: e,
        alVolar: t,
        alCaer: n,
        falta: Y.amague
      })
    }
    retirar(e, t, n) {
      if (this.destruido) return;
      let d = n ? retiradaDe(n) : qs;
      this.ballOut = !1, this.haz?.cancelar(), this.empezar(this.seq.levanta, !0, d);
      let r = new Ks(this.ctx, e, () => this.manoEnPantalla(), d, () => {
        this.haz = null, this.accion.cuadros === this.seq.levanta && this.empezar(this.seq.quieto, !0, 1 / 0), t()
      }, n);
      this.haz = r, this.ctx.fx.add(r)
    }
    festejar() {
      this.destruido || (this.empezar(this.seq.festejo, !0, Y.gesto), this.confeti())
    }
    lamentar() {
      this.destruido || (this.empezar(this.seq.lamento, !1, Y.gesto), this.gota())
    }
    update(e) {
      this.destruido || (this.tAccion += e, this.tiro && (this.tiro.falta -= e, this.tiro.falta <= 0 && this.soltar()), this.tAccion >= this.accion.hasta && this.empezar(this.seq.quieto, !0, 1 / 0), this.cambiarDeArte(), this.cuadro = this.cuadroActual(), this.sprite.texture = this.textura(), this.ubicar())
    }
    destroy() {
      this.destruido || (this.destruido = !0, this.bola?.cancelar(), this.haz?.cancelar(), this.container.destroy({
        children: !0
      }))
    }
    get poseActual() {
      return {
        pose: this.cuadro.pose,
        cuadro: this.cuadro.i,
        arte: this.arte.fuente
      }
    }
    vista() {
      return {
        textura: this.sprite.texture,
        ancla: {
          x: this.sprite.anchor.x,
          y: this.sprite.anchor.y
        },
        escala: this.container.scale.y,
        mira: this.mira,
        pose: this.cuadro.pose,
        pie: {
          x: this.container.x,
          y: this.container.y
        },
        altura: this.arte.altura,
        speaking: this.speaking
      }
    }
    manoEnMundo() {
      return this.enMundo(this.mano())
    }
    enMundo(e) {
      let t = this.arte.escala;
      return {
        pos: {
          x: this.pos.x + this.mira * e.x / t,
          z: this.pos.z
        },
        altura: e.y / t + Zn.alto
      }
    }
    manoEnPantalla() {
      let e = this.mano(),
        t = this.container.scale.y;
      return {
        x: this.container.x + this.mira * e.x * t,
        y: this.container.y - e.y * t,
        s: this.escalaMundo
      }
    }
    mano() {
      return this.arte.mano[this.cuadro.pose][this.cuadro.i] ?? this.arte.mano.quieto[0] ?? {
        x: 0,
        y: 30
      }
    }
    anclar() {
      let {
        cuadro: e,
        pies: t,
        altura: n
      } = this.arte,
        // The shadow comes from the sheet's JSON (center and width in the frame's pixels, like the feet point); it turns
        // with the trainer. Without one, it goes under the feet
        r = this.arte.sombra ?? {
          x: t.x + .5,
          y: t.y + 1,
          ancho: 18 * n / 44
        };
      // Rounded: its dots fall on the sheet's px
      this.sprite.anchor.set((t.x + .5) / e.ancho, (t.y + 1) / e.alto), this.sombra.texture = shadowTexture(r.ancho, 6.4 * n / 44), this.sombra.anchor.set(.5), this.sombra.position.set(this.mira * (Math.round(r.x) - t.x - .5), Math.round(r.y) - t.y - 1)
    }
    // Its sheet, during the fight's loading; when it arrives it replaces the stand-in before the first frame
    cargarHoja() {
      return preloadTrainerSheets([this.skin]).then(() => this.destruido || this.cambiarDeArte())
    }
    // The stand-in (Red's sheet or the code drawing) gives way to its own sheet as soon as it is there, also in the
    // middle of a throw (the first throws start before the sheets arrive): the action goes on where it was
    cambiarDeArte() {
      if (this.arteFinal) return;
      let e = On(this.skin),
        t = this.accion.cuadros === this.seq.tiro ? `tiro` : this.accion.cuadros === this.seq.quieto ? `quieto` : null;
      e === this.arte || !t || (this.arte = e, this.arteFinal = Mn(this.skin), this.seq = Dn(e, Y), this.anclar(), this.accion.cuadros = this.seq[t], this.cuadro = this.cuadroActual(), this.sprite.texture = this.textura())
    }
    soltar() {
      let e = this.tiro;
      if (this.tiro = null, !e) return;
      this.cuadro = this.seq.tiro[this.arte.suelta];
      let t = this.enMundo(this.arte.salida);
      this.ballOut = !0;
      let n = new Bs(this.ctx, t.pos, e.destino, () => e.alCaer(), {
        h0: t.altura,
        alVolar: e.alVolar,
        vuelveA: () => this.manoEnMundo()
      });
      this.bola = n, this.ctx.fx.add(n)
    }
    empezar(e, t, n) {
      this.accion = {
        cuadros: e,
        loop: t,
        hasta: n
      }, this.tAccion = 0, this.cuadro = e[0]
    }
    cuadroActual() {
      let {
        cuadros: e,
        loop: t
      } = this.accion, n = e.reduce((e, t) => e + t.dur, 0), r = t && n > 0 ? this.tAccion % n : this.tAccion;
      for (let t of e) {
        if (r < t.dur) return t;
        r -= t.dur
      }
      return e[e.length - 1]
    }
    textura() {
      let e = this.ballOut ? this.arte.sinBola : this.arte.conBola;
      return e[this.cuadro.pose][this.cuadro.i] ?? e.quieto[0]
    }
    ubicar() {
      let e = x(this.pos.x, this.pos.z, this.ctx.fx.camX);
      this.container.position.set(Math.round(e.sx), Math.round(e.sy - Zn.alto * e.scale)), this.escalaMundo = e.scale, this.container.scale.set(An(e.scale, this.arte.escala))
    }
    confeti() {
      let e = this.escalaMundo,
        t = this.container.x,
        n = this.container.y - this.arte.altura * this.container.scale.y,
        r = j();
      this.ctx.fx.particles.burst(22, i => {
        let a = -Math.PI / 2 + (Math.random() - .5) * 2,
          o = (120 + Math.random() * 110) * e;
        return {
          texture: r.spark,
          x: t + (Math.random() - .5) * 10 * e,
          y: n,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          gravity: 280 * e,
          drag: 1.6,
          life: .75 + Math.random() * .3,
          scaleFrom: (.1 + Math.random() * .06) * e,
          scaleTo: .04 * e,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 14,
          tint: Js[i % Js.length],
          blend: `add`,
          depthScale: e
        }
      })
    }
    gota() {
      let e = this.escalaMundo;
      this.ctx.fx.particles.spawn({
        texture: j().drop,
        x: this.container.x + this.mira * 10 * e,
        y: this.container.y - this.arte.altura * .86 * this.container.scale.y,
        vx: this.mira * 6 * e,
        vy: 4 * e,
        gravity: 70 * e,
        life: .8,
        scaleFrom: .085 * e,
        scaleTo: .075 * e,
        alphaFrom: 1,
        alphaTo: .2,
        tint: 16777215,
        depthScale: e
      })
    }
  };
typeof window < `u` && kn();
var Xs = {
    fire: `fuego`,
    water: `agua`,
    electric: `electrico`,
    grass: `planta`,
    ice: `hielo`,
    psychic: `psiquico`,
    ghost: `fantasma`,
    dark: `fantasma`,
    rock: `temblor`,
    ground: `temblor`,
    poison: `veneno`,
    flying: `viento`,
    bug: `bicho`,
    dragon: `dragon`,
    fairy: `hada`,
    steel: `acero`
  },
  Zs = new Set([`proyectil`, `pulso`, `dragon-pulso`, `esfera-aural`, `onda-certera`, `aguijon`, `esquirla`, `bomba`, `acido`, `triataque`, `psicorrayo`, `hiperrayo`, `disparo`, `haz`, `lanzarrocas`, `brillo`, `luna`, `tornado`]),
  Qs = new Set([`embestida-veloz`, `ida-vuelta`, `teletransporte`, `vuelo`, `embestida`, `golpe-cuerpo`]),
  $s = new Set([`puño`, `golpe`, `karate`, `fuerza-bruta`, `bocajarro`, `megacuerno`, `pajaro-osado`, `doble-filo`, `contraataque`, `llave-giro`, `hiperrayo`, `cabezazo`, `golpe-cuerpo`, `trifulca`, `avalancha`, `terremoto`]),
  ec = new Set([`potenciar`, `sustituto`, `proteccion`, `cono-etapa`]);

var bdSonidosMudos = {
    "growl": "growl",
    "tail-whip": "tail-whip",
    "leer": "leer",
    "screech": "screech",
    "charm": "charm",
    "sand-attack": "sand-attack",
    "scary-face": "scary-face",
    "swords-dance": "swords-dance",
    "bulk-up": "bulk-up",
    "calm-mind": "calm-mind",
    "agility": "agility",
    "growth": "growth",
    "focus-energy": "focus-energy",
    "belly-drum": "belly-drum",
    "harden": "harden",
    "withdraw": "withdraw",
    "defense-curl": "defense-curl",
    "protect": "protect",
    "substitute": "esquiva",
    "flash": "flash",
    "transform": "growth",
    "reflect-type": "growth",
    // Boomburst: silent on cast; the shout (`roar`) starts with the `onda` phase so it tracks the expanding ring.
    "boomburst": null,
    "electro-ball": "electrico",
    "scorching-sands": "fuego",
    // Triple Dive: splash only on each landing (see `aterrizar`), not when the hop starts.
    "triple-dive": null,
    "disable": "disable",
    "supersonic": "supersonic",
    "mean-look": "mean-look",
    "pain-split": "pain-split",
    "roar": "roar",
    "whirlwind": "whirlwind",
    "rock-polish": "rock-polish",
    "work-up": "growth",
    "sharpen": "sharpen",
    "meditate": "calm-mind",
    "amnesia": "amnesia",
    "acid-armor": "acid-armor",
    "barrier": "barrier",
    "dragon-dance": "dragon-dance",
    "nasty-plot": "nasty-plot",
    "quiver-dance": "quiver-dance",
    "shell-smash": "shell-smash",
    "splash": "splash",
    "strength": "strength",
    "mega-punch": "mega-punch",
    "leaf-blade": "leaf-blade",
    "brutal-swing": "brutal-swing",
    "egg-bomb": "egg-bomb",
    "mega-kick": "mega-kick",
    "rolling-kick": "rolling-kick",
    "hyper-fang": "hyper-fang",
    "sonic-boom": "sonic-boom",
    "glare": "glare",
    "sing": "sing",
    "alluring-voice": "alluring-voice",
    "scale-shot": "icicle-spear",
    "gyro-ball": "brutal-swing",
    "lovely-kiss": "lovely-kiss",
    "attract": "lovely-kiss",
    "captivate": "charm",
    "smokescreen": "smokescreen",
    "kinesis": "kinesis",
    "double-team": "double-team",
    "seismic-toss": "seismic-toss",
    "psywave": "psywave",
    "super-fang": "super-fang",
    "guillotine": "super-fang",
    "pay-day": "esquiva",
    "thrash": "dragon",
    "petal-dance": "petal-dance",
    "dream-eater": "dream-eater",
    "sky-attack": "sky-attack",
    "meteor-assault": "meteor-assault",
    "last-resort": "meteor-assault",
    "giga-impact": "meteor-assault",
    "psystrike": "psystrike",
    "focus-punch": "focus-punch",
    "bide": "bide",
    "perish-song": "perish-song",
    "endure": "focus-energy",
    "nightmare": "dream-eater",
    // Attacks with their own sound; state moves are only heard if they are listed here
    "yawn": "yawn",
    "iron-defense": "iron-defense",
    "charge": "charge",
    "judgment": "judgment",
    "destiny-bond": "perish-song",
    "memento": "perish-song",
    "healing-wish": "curacion",
    "mind-reader": "focus-energy",
    "lock-on": "focus-energy",
    "minimize": "double-team",
  };
// Slack Off and Rest: the Heal sound plays, together with their own
var conCuracion = new Set([`slack-off`, `rest`]);
// Those with a long charge: the sound starts late, so their hit lands with the drawing's.
// Bide sounds like Protect when cast and its own at the end of the wait; with its Z crystal there is no wait, only its own.
var sonidoTarde = { bide: .85 },
  sonidoAntes = { bide: `protect` };
var porPieza = new Set([`bone-club`, `twineedle`, `bonemerang`, `pin-missile`, `icicle-spear`, `scale-shot`, `spike-cannon`, `rock-blast`, `barrage`, `shadow-bone`, `bone-rush`]);
function tc(e) {
  // `null` entries mute the cast sound (the move plays its own from a phase, e.g. Boomburst / Triple Dive).
  if (Object.hasOwn(bdSonidosMudos, e.id)) return bdSonidosMudos[e.id];
  return ec.has(e.familia) ? null : e.familia === `curacion` ? `curacion` : Xs[e.tipo] || (Zs.has(e.familia) ? `proyectil` : Qs.has(e.familia) || tieneFamiliaCd(e, `carga`) || e.clase === `fisico` ? `esquiva` : e.clase === `especial` ? `viento` : null)
}

function nc(e) {
  return e.devolucion ? `golpe-fuerte` : e.dano <= 0 || e.efectividad < 1 ? `poco-eficaz` : e.efectividad > 1 ? `super-eficaz` : e.familia && $s.has(e.familia) ? `golpe-fuerte` : `golpe`
}
var rc = {
    sonar: ce,
    grito: ue,
    precargarGritos: le
  },
  ic = .35,
  ac = .25,
  oc = 1,
  sc = .5,
  cc = new WeakMap;

function lc(e, t, n) {
  switch (n.tipo) {
    case `lanzo`:
      return dc(t, n.quien, n.move);
    case `impacto`:
      return e.salida.sonar(nc({
        dano: n.dano,
        efectividad: n.efectividad,
        devolucion: n.devolucion,
        familia: n.movimiento ? Ge[n.movimiento]?.familia : void 0
      }));
    case `inmune`:
      return e.salida.sonar(`poco-eficaz`);
    case `sonido`:
      return e.salida.sonar(n.cual);
    case `esquiva`:
      return e.salida.sonar(`esquiva`);
    case `etapa`:
      n.cambio !== 0 && e.salida.sonar(n.cambio > 0 ? `subida` : `bajada`);
      return;
    case `pasiva`:
      return e.salida.sonar(`subida`);
    case `cura`:
      return e.salida.sonar(`curacion`, 0, oc);
    case `fase`:
      n.movimiento === `egg-bomb` && n.nombre === `cae` && e.salida.sonar(`egg-bomb`);
      n.nombre === `sonido-pieza` && porPieza.has(n.movimiento) && e.salida.sonar(bdSonidosMudos[n.movimiento] || n.movimiento);
      n.movimiento === `smokescreen` && n.nombre === `golpe` && e.salida.sonar(`smokescreen-cae`);
      n.movimiento === `lovely-kiss` && n.nombre === `golpe` && e.salida.sonar(`lovely-kiss-cae`);
      n.movimiento === `pay-day` && n.nombre === `golpe` && e.salida.sonar(`pay-day-cae`);
      n.movimiento === `focus-punch` && n.nombre === `lunge` && e.salida.sonar(`viento`);
      n.movimiento === `sky-attack` && n.nombre === `carrera` && e.salida.sonar(`viento`);
      n.movimiento === `fissure` && n.nombre === `abre` && e.salida.sonar(`temblor`);
      // Boomburst: roar starts with the expanding wave (not during the inhale) so it lines up with the rings.
      n.movimiento === `boomburst` && n.nombre === `onda` && e.salida.sonar(`roar`);
      // Toxic Spikes: hiss when somebody steps on the zone (the cast already uses the Poison sound by type)
      n.movimiento === `toxic-spikes` && n.nombre === `entrada` && !n.inmune && e.salida.sonar(`veneno`);
      // Venoshock: a second Poison hiss when the doubled hit connects (the cast itself already uses the Poison sound by type)
      n.movimiento === `venoshock` && n.nombre === `golpe` && n.doble && e.salida.sonar(`veneno`);
      return;
    default:
      return
  }
}

function uc(e, t = rc, n = () => performance.now() / 1e3) {
  if (cc.has(e)) return;
  let r = {
    salida: t,
    reloj: n,
    ultimoLanzamiento: new WeakMap
  };
  cc.set(e, r), Gt(e).escuchar(t => lc(r, e, t))
}

function dc(e, t, n) {
  let r = cc.get(e);
  if (!r) return;
  let i = r.reloj(),
    a = r.ultimoLanzamiento.get(t);
  if (a && a.movimiento === n.id && i - a.t < sc) return;
  r.ultimoLanzamiento.set(t, {
    movimiento: n.id,
    t: i
  });
  // Egg Bomb: when cast it sounds like a projectile; its own sound is the egg breaking (`cae` phase)
  // Bones, needles, rocks and eggs: they do not sound when cast; each piece sounds (`sonido-pieza` phase)
  if (porPieza.has(n.id)) return;
  let o = n.id === `egg-bomb` ? `proyectil` : tc(n);
  if (sonidoTarde[n.id] && !window.__PR_Z?.fixedPower?.(t, n.id)) {
    sonidoAntes[n.id] && r.salida.sonar(sonidoAntes[n.id]);
    o && setTimeout(() => r.salida.sonar(o), sonidoTarde[n.id] * 1e3);
    return;
  }
  o && r.salida.sonar(o);
  conCuracion.has(n.id) && r.salida.sonar(n.id)
}

// Whoever enters for the first time with their mega stone plays the mega's cry (megas.js);
// with the Dynamax Band and a Gigamax form, the Gigamax's
function dexDeGrito(t) {
  return t.__mega && !t.__megaUsada && t.__mega.data ? t.__mega.data.dex : t.__gmax && !t.__dinamaxUsada && t.__gmax.data ? t.__gmax.data.dex : t.data.dex
}

function fc(e, t) {
  let n = cc.get(e);
  n && (n.salida.sonar(`pokebola`), t && n.salida.grito(dexDeGrito(t), !1, ic))
}


function mc(e, t) {
  let n = cc.get(e);
  n && (t && n.salida.grito(t.data.dex, !0), n.salida.sonar(`debilitado`, t ? ac : 0))
}

function hc(e, t) {
  cc.get(e)?.salida.precargarGritos(t.flatMap(e => e.__mega && e.__mega.data ? [e.data.dex, e.__mega.data.dex] : e.__gmax && e.__gmax.data ? [e.data.dex, e.__gmax.data.dex] : [e.data.dex]))
}
var gc = {
    tint: 16734778,
    number: 16738877,
    smoke: 4864564,
    embers: [16742938, 16757575]
  },
  _c = .16,
  vc = 4,
  yc = 3;

function bc(e, t, n) {
  t.flashTint(gc.tint, _c), n > 0 && e.fx.floatingText(t.bodyScreenPoint, `${n}`, gc.number, t.depthScale * .85);
  let r = j(),
    i = t.depthScale,
    a = t.feetScreenPoint;
  e.fx.smoke.burst(vc, () => ({
    texture: r.puff,
    x: a.x + (Math.random() - .5) * 18 * i,
    y: a.y - Math.random() * 3 * i,
    vx: (Math.random() - .5) * 14 * i,
    vy: -(18 + Math.random() * 16) * i,
    drag: 1.2,
    life: .45 + Math.random() * .25,
    scaleFrom: .16 * i,
    scaleTo: .34 * i,
    alphaFrom: .45,
    alphaTo: 0,
    tint: gc.smoke,
    depthScale: i
  })), e.fx.particles.burst(yc, () => ({
    texture: r.spark,
    x: a.x + (Math.random() - .5) * 16 * i,
    y: a.y - Math.random() * 4 * i,
    vx: (Math.random() - .5) * 24 * i,
    vy: -(40 + Math.random() * 30) * i,
    gravity: 70 * i,
    drag: .6,
    life: .3 + Math.random() * .2,
    scaleFrom: .12 * i,
    scaleTo: .03 * i,
    alphaFrom: .9,
    alphaTo: 0,
    tint: gc.embers[Math.random() < .5 ? 0 : 1],
    blend: `add`,
    depthScale: i
  }))
}
var xc = {
    stars: [16728016, 16770810, 8382719],
    halo: 16728016,
    swirl: 10505471
  },
  X = {
    stars: 3,
    orbitX: 13,
    orbitY: 4.5,
    lift: 7,
    spin: 1.1,
    spinStumble: 3.2,
    stumbleTime: .45,
    star: .26,
    halo: .16,
    trail: 14,
    fadeIn: .15
  },
  Sc = new WeakSet,
  Cc = class {
    ctx;
    target;
    node = new k;
    stars = [];
    duplicate;
    stumbles;
    stumbleLeft = 0;
    angle = 0;
    t = 0;
    trailAcc = 0;
    constructor(e, t) {
      if (this.ctx = e, this.target = t, this.duplicate = Sc.has(t), this.stumbles = t.confusionStumbles, this.duplicate) return;
      Sc.add(t);
      let n = j();
      for (let e = 0; e < X.stars; e++) {
        let t = xc.stars[e % xc.stars.length] ?? 16777215,
          r = Er(n.glow, t),
          i = Er(n.spark, t);
        i.blendMode = `normal`, this.node.addChild(r, i), this.stars.push({
          core: i,
          halo: r,
          phase: e / X.stars * Math.PI * 2
        })
      }
      e.fx.world.addChild(this.node)
    }
    update(e) {
      if (this.duplicate) return !0;
      let t = this.target;
      if (!t.isAlive || !t.isConfused) return !0;
      this.t += e, t.confusionStumbles > this.stumbles && (this.stumbles = t.confusionStumbles, this.stumbleLeft = X.stumbleTime, this.emitSwirl()), this.stumbleLeft = Math.max(0, this.stumbleLeft - e);
      let n = this.stumbleLeft / X.stumbleTime;
      return this.angle += e * Math.PI * 2 * (X.spin + (X.spinStumble - X.spin) * n), this.draw(e), !1
    }
    destroy() {
      this.duplicate || (Sc.delete(this.target), this.node.destroy({
        children: !0
      }))
    }
    center() {
      let e = this.target.barScreenAnchor,
        t = this.target.depthScale;
      return {
        x: this.target.feetScreenPoint?.x ?? e.x,
        y: e.y - X.lift * t,
        s: t
      }
    }
    draw(e) {
      let t = this.center(),
        n = t.s,
        r = D(this.t / X.fadeIn);
      this.node.visible = this.target.estado !== `subsuelo`, this.node.zIndex = this.target.container.zIndex + .002, this.trailAcc += e * X.trail * this.stars.length;
      let i = this.trailAcc >= 1;
      i && (this.trailAcc -= Math.floor(this.trailAcc));
      let a = j();
      this.stars.forEach((e, o) => {
        let s = this.angle + e.phase,
          c = Math.sin(s),
          l = .7 + .3 * (c * .5 + .5),
          u = t.x + Math.cos(s) * X.orbitX * n,
          d = t.y + c * X.orbitY * n,
          f = .85 + .15 * Math.sin(this.t * 17 + o * 2.1);
        e.core.position.set(u, d), e.core.scale.set(X.star * n * l * f), e.core.rotation = this.t * 5 + o, e.core.alpha = r * (.55 + .45 * l), e.halo.position.set(u, d), e.halo.scale.set(X.halo * n * l), e.halo.alpha = r * .35 * l, i && this.target.estado !== `subsuelo` && this.ctx.fx.particles.spawn({
          texture: a.glow,
          x: u,
          y: d,
          vx: -Math.sin(s) * 10 * n,
          vy: 6 * n,
          life: .28,
          scaleFrom: .05 * n * l,
          scaleTo: .01 * n,
          alphaFrom: .6 * r,
          alphaTo: 0,
          tint: xc.stars[o % xc.stars.length],
          blend: `add`,
          depthScale: n
        })
      })
    }
    emitSwirl() {
      let e = this.center(),
        t = e.s,
        n = j();
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: e.x,
        y: e.y + 2 * t,
        life: .35,
        scaleFrom: .1 * t,
        scaleTo: .42 * t,
        alphaFrom: .8,
        alphaTo: 0,
        tint: xc.halo,
        blend: `add`,
        depthScale: t
      }), this.ctx.fx.particles.burst(8, r => {
        let i = r / 8 * Math.PI * 2,
          a = 55 * t;
        return {
          texture: n.streak,
          x: e.x + Math.cos(i) * 6 * t,
          y: e.y + Math.sin(i) * 2.5 * t,
          vx: -Math.sin(i) * a,
          vy: Math.cos(i) * a * .4,
          drag: 3,
          life: .3,
          scaleFrom: .12 * t,
          scaleTo: .03 * t,
          alphaFrom: .85,
          alphaTo: 0,
          tint: r % 2 ? xc.swirl : xc.halo,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: t
        }
      })
    }
  },
  wc = 12577279,
  Tc = class {
    ctx;
    actor;
    t = 0;
    ghostAcc = 0;
    constructor(e, t) {
      this.ctx = e, this.actor = t
    }
    update(e) {
      if (!this.actor.isAlive) return !0;
      for (this.t += e, this.actor.reproject(), this.ghostAcc += e * 70; this.ghostAcc >= 1;) --this.ghostAcc, this.spawnGhost();
      return this.t >= S.dash.duration
    }
    destroy() {}
    spawnGhost() {
      let e = this.actor.bodyScreenPoint,
        t = new A(this.actor.currentTexture);
      t.anchor.set(.5), t.position.set(e.x, e.y), t.scale.set(this.actor.depthScale), t.tint = wc, t.alpha = .5, t.blendMode = `add`, this.ctx.fx.world.addChild(t), this.ctx.fx.add({
        update: e => (t.alpha -= e * 4, t.alpha <= 0),
        destroy: () => t.destroy()
      })
    }
  },
  Ec = 13219210,
  Dc = class {
    ctx;
    actor;
    t = 0;
    landed = !1;
    landedAt = 0;
    finished = !1;
    constructor(e, t) {
      this.ctx = e, this.actor = t
    }
    update(e) {
      if (!this.actor.isAlive) return !0;
      this.t += e;
      let t = this.actor;
      if (!this.landed) {
        let e = 1 - Pt(this.t, 0, T.despegue);
        return t.setSquash(1 + (T.estiron.y - 1) * e, 1 + (T.estiron.x - 1) * e), t.isJumping || this.land(), !1
      }
      let n = Pt(this.t, this.landedAt, this.landedAt + T.aterrizaje),
        r = 1 - zt(n);
      return t.setSquash(1 + (T.aplastada.y - 1) * r, 1 + (T.aplastada.x - 1) * r), n >= 1 && (this.finish(), !0)
    }
    destroy() {
      this.finish()
    }
    land() {
      this.landed = !0, this.landedAt = this.t;
      let e = this.actor,
        t = j(),
        n = e.feetScreenPoint,
        r = e.depthScale;
      this.ctx.fx.smoke.burst(9, () => {
        let e = Math.random() * Math.PI * 2,
          i = (50 + Math.random() * 60) * r;
        return {
          texture: t.puff,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .3 - 8 * r,
          drag: 4,
          life: .4 + Math.random() * .2,
          scaleFrom: .3 * r,
          scaleTo: .75 * r,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Ec,
          rotation: Math.random() * 6.28
        }
      })
    }
    finish() {
      this.finished || (this.finished = !0, this.actor.setSquash(1))
    }
  };
var jc = 10465996,
  Mc = 3,
  Nc = .9,
  Pc = new WeakMap;

function Fc(e, t, n) {
  let r = Pc.get(t) ?? new Set;
  r.has(n) || (r.add(n), Pc.set(t, r), e.fx.add(new Ic(e, t, n)))
}
var Ic = class {
    target;
    stat;
    g = new M;
    drawn = 0;
    t = 0;
    constructor(e, t, n) {
      this.target = t, this.stat = n, e.fx.world.addChild(this.g)
    }
    update(e) {
      this.t += e;
      let t = this.target.stageOf(this.stat);
      if (!this.target.isAlive || t >= 0) return !0;
      // One arrow per 2 stages (−1/−2: 1, −3/−4: 2, −5/−6: 3)
      let n = Math.min(Mc, Math.ceil(-t / 2));
      n !== this.drawn && this.redraw(n);
      let r = this.target.barScreenAnchor;
      this.g.visible = r.visible;
      let i = this.t % Nc / Nc,
        a = Math.max(1, r.scale);
      return this.g.scale.set(a), this.g.position.set(Math.round(r.x + 3 * a), Math.round(r.y - 2 * a + Math.floor(i * 3) * a)), this.g.alpha = .55 + .45 * Math.abs(Math.cos(this.t * 7)), !1
    }
    destroy() {
      Pc.get(this.target)?.delete(this.stat), this.g.destroy()
    }
    redraw(e) {
      this.drawn = e;
      let t = this.g;
      t.clear();
      for (let n = 0; n < e; n++) {
        let e = n * 3;
        t.moveTo(0, e).lineTo(2.5, e + 2.5).lineTo(5, e).stroke({
          width: 3,
          color: 1053728,
          alpha: .7,
          join: `miter`
        })
      }
      for (let n = 0; n < e; n++) {
        let e = n * 3;
        t.moveTo(0, e).lineTo(2.5, e + 2.5).lineTo(5, e).stroke({
          width: 1.4,
          color: jc,
          join: `miter`
        })
      }
    }
  };


var Q = {
    tinte: 16773536,
    tinteDura: .14,
    numero: 16769354,
    sacude: [2.2, .1],
    chispas: 10,
    colores: [16774848, 16765503],
    arcoDura: .22
  },
  Yc = {
    tinte: 16767408,
    tinteDura: .1
  },
  $ = {
    luz: 15127807,
    chispas: 14,
    anillo: .32,
    parpadeo: .26,
    cada: .045
  },
  Xc = 9;

function Zc(e, t, n) {
  if (y(e).obstaculos.some(e => e.tipo === `cerco` && e.dana === !1)) {
    t.flashTint(Yc.tinte, Yc.tinteDura), Kc(e.fx, t.pos);
    return
  }
  t.flashTint(Q.tinte, Q.tinteDura), n > 0 && e.fx.floatingText(t.bodyScreenPoint, `${n}`, Q.numero, t.depthScale * .85), e.fx.shake(Q.sacude[0], Q.sacude[1]);
  let r = Qc(e, t.pos);
  e.fx.add(new $c(e, t, r));
  let i = t.depthScale,
    a = t.bodyScreenPoint,
    o = j();
  e.fx.particles.burst(Q.chispas, () => ({
    texture: o.spark,
    x: a.x,
    y: a.y,
    vx: (Math.random() - .5) * 160 * i,
    vy: -(30 + Math.random() * 90) * i,
    gravity: 260 * i,
    drag: .4,
    life: .25 + Math.random() * .2,
    scaleFrom: .1 * i,
    scaleTo: .02 * i,
    alphaFrom: 1,
    alphaTo: 0,
    stretch: 2.2,
    faceVelocity: !0,
    tint: Q.colores[Math.random() < .5 ? 0 : 1],
    blend: `add`,
    depthScale: i
  }))
}

function Qc(e, t) {
  let n = y(e),
    r = n.halfWidth - Xc,
    i = n.depth - Xc;
  return [{
    x: -r,
    z: t.z
  }, {
    x: r,
    z: t.z
  }, {
    x: t.x,
    z: Xc
  }, {
    x: t.x,
    z: i
  }].reduce((e, n) => Math.hypot(n.x - t.x, n.z - t.z) < Math.hypot(e.x - t.x, e.z - t.z) ? n : e)
}
var $c = class {
  arcos;
  ctx;
  a;
  hilo;
  t = 0;
  constructor(e, t, n) {
    this.ctx = e, this.a = t, this.hilo = n, this.arcos = new Ar(e.fx.world, 2), this.arcos.setZ(-Math.min(n.z, t.z) + .01)
  }
  update(e) {
    if (this.t += e, this.t >= Q.arcoDura) return !1;
    let t = 1 - this.t / Q.arcoDura,
      n = Fe(this.hilo.z),
      r = x(this.hilo.x, this.hilo.z, this.ctx.fx.camX),
      i = this.a.bodyScreenPoint;
    return this.arcos.begin(Math.floor(this.t / .04)), this.arcos.drawNext({
      ax: r.sx,
      ay: r.sy - 20 * n,
      bx: i.x,
      by: i.y,
      half: 3.5 * n,
      stroke: t
    }), this.arcos.drawNext({
      ax: r.sx,
      ay: r.sy - 11 * n,
      bx: i.x,
      by: i.y + 6 * n,
      half: 2.5 * n,
      stroke: t * .7
    }), !0
  }
  destroy() {
    this.arcos.destroy()
  }
};

function el(e, t, n, r) {
  let i = xe(y(e), n) ?? xe(t.mapa, n),
    a = i ? rr[(i.par ?? 0) % rr.length] ?? $.luz : $.luz;
  for (let t of [n, r]) e.fx.add(new tl(e, t, a));
  e.fx.add(new nl(t)), t.flashTint($.luz, $.parpadeo)
}
var tl = class {
    g = new M;
    ctx;
    en;
    color;
    t = 0;
    constructor(e, t, n) {
      this.ctx = e, this.en = t, this.color = n, this.g.blendMode = `add`, e.fx.floor.addChild(this.g);
      let r = Fe(t.z),
        i = x(t.x, t.z, e.fx.camX),
        a = j();
      e.fx.particles.burst($.chispas, () => ({
        texture: a.spark,
        x: i.sx + (Math.random() - .5) * 30 * r,
        y: i.sy - Math.random() * 4 * r,
        vy: -(90 + Math.random() * 120) * r,
        drag: .5,
        life: .4 + Math.random() * .2,
        scaleFrom: .12 * r,
        scaleTo: .02 * r,
        alphaFrom: 1,
        alphaTo: 0,
        stretch: 3,
        faceVelocity: !0,
        tint: Math.random() < .5 ? n : $.luz,
        blend: `add`,
        depthScale: r
      }))
    }
    update(e) {
      if (this.t += e, this.t >= $.anillo) return !1;
      let t = this.t / $.anillo,
        n = Fe(this.en.z),
        r = x(this.en.x, this.en.z, this.ctx.fx.camX),
        i = (14 + 30 * t) * n;
      return this.g.clear(), this.g.ellipse(r.sx, r.sy, i, i * .36).stroke({
        width: 3 * (1 - t) + 1,
        color: this.color,
        alpha: 1 - t
      }), this.g.ellipse(r.sx, r.sy, i * .6, i * .22).fill({
        color: $.luz,
        alpha: .5 * (1 - t)
      }), !0
    }
    destroy() {
      this.g.destroy()
    }
  },
  nl = class {
    a;
    t = 0;
    oculto = !1;
    constructor(e) {
      this.a = e
    }
    update(e) {
      return this.t += e, this.a.estado !== `suelo` || this.t >= $.parpadeo ? !1 : (this.oculto = Math.floor(this.t / $.cada) % 2 == 0, this.a.setHidden(this.oculto), !0)
    }
    destroy() {
      this.oculto && this.a.setHidden(!1), this.oculto = !1
    }
  },
  rl = {
    quemadura: {
      color: 16747069,
      efecto: (e, t) => new bs(e, t)
    },
    // G-Max damage over time: the same flames as the burn, violet floating text
    gmax: {
      color: 14100991,
      efecto: (e, t) => new bs(e, t)
    },
    congelado: {
      color: 10479871,
      efecto: (e, t) => new Ss(e, t)
    },
    veneno: {
      color: 13073919,
      efecto: (e, t) => new Es(e, t)
    },
    "veneno-grave": {
      color: 14048255,
      tam: 1.1,
      efecto: (e, t) => new Es(e, t)
    },
    mofa: {
      color: 13949152,
      efecto: (e, t) => new kr(e, t)
    },
    paralisis: {
      color: 16765503,
      efecto: (e, t) => new xr(e, t)
    },
    confusion: {
      color: 16748518,
      efecto: (e, t) => new Cc(e, t)
    },
    sueno: {
      color: 12174079,
      efecto: (e, t) => new ks(e, t)
    }
  },
  il = 9305962,
  al = 16762977;

function ol(e, t) {
  let n = e.fx;
  switch (t.tipo) {
    case `lanzo`:
      t.aura && n.add(new zn(e, t.quien, t.move));
      return;
    case `z-move`: {
      let a = t.a;
      if (!a || !a.isAlive) return;
      // Expanding type-colored rings + mega shine SFX (same family as mega / Dynamax / Tera)
      import(`/js/game/z-move-fx.js`).then(m => m.avisar?.(e, a, t.texto, t.tipoAura)).catch(() => {
        a.reproject?.();
        let p = a.bodyScreenPoint || a.feetScreenPoint || { x: 0, y: 0 },
          s = a.depthScale || 1,
          col = (t.tipoAura && prColorTipo[t.tipoAura]) || 16777215;
        a.flashTint?.(col, .4);
        n.flash?.(col, .12, .22);
        n.floatingText({ ...p, y: p.y - 42 * s }, t.texto, col, s * 1.05)
      });
      return
    }
    case `esquiva`:
      n.add(new Tc(e, t.quien));
      return;
    case `salto`:
      n.add(new Dc(e, t.quien));
      return;
    case `fase`:
      return;
    case `impacto`: {
      let e = t.a;
      if (t.devolucion) {
        n.floatingText(e.bodyScreenPoint, `${t.dano}`, 16765503, e.depthScale * 1.3);
        return
      }
      let r = t.efectividad > 1 ? 16765503 : t.efectividad < 1 ? 10466248 : 16777215;
      n.floatingText(e.bodyScreenPoint, `${t.dano}`, r, e.depthScale * (t.efectividad > 1 ? 1.3 : 1)), t.efectividad > 1 && n.shake(3, .12);
      return
    }
    case `inmune`:
      n.floatingText(t.a.bodyScreenPoint, F().inmune, 12303291, t.a.depthScale);
      return;
    case `estado`: {
      let r = rl[t.cual];
      t.a.reproject(), t.nuevo && n.add(r.efecto(e, t.a)), n.floatingText(w(t.a), F().estados[t.cual], r.color, t.a.depthScale * (r.tam ?? 1));
      return
    }
    case `lava`:
      return bc(e, t.a, t.dano);
    case `golpe`:
      return bc(e, t.a, t.dano);
    case `cerco`:
      Zc(e, t.a, t.dano);
      return;
    case `baldosa`:
      el(e, t.a, t.desde, t.hasta);
      return;
    case `dano-de-estado`:
      t.cual === `quemadura` ? ys(e, t.a, t.dano) : Ts(e, t.a, t.dano, t.n);
      return;
    case `etapa`: {
      let r = t.a;
      r.reproject();
      let i = (t.cambio < 0 ? F().statBaja : F().statSube)[Math.min(Math.abs(t.cambio) || 1, 3) - 1](F().stats[t.stat]);
      n.floatingText(w(r), i, t.cambio < 0 ? 12174032 : 10485680, r.depthScale * .85), t.cambio < 0 ? Fc(e, r, t.stat) : Or(e, r);
      return
    }
    case `cura`:
      t.a.reproject(), n.floatingText(t.a.bodyScreenPoint, `+${t.cuanto}`, il, t.a.depthScale * 1.1);
      return;
    case `desperto`:
      n.floatingText(w(t.a), F().desperto, 14212351, t.a.depthScale * .9);
      return;
    case `resiste`: {
      let e = w(t.a);
      n.floatingText({
        ...e,
        y: e.y - 16 * t.a.depthScale
      }, F().resiste, 14086399, t.a.depthScale * .85);
      return
    }
    case `mofa-bloquea`:
      n.floatingText(w(t.a), F().mofaBloquea, 11186364, t.a.depthScale * .85);
      return;
    case `bloqueado`:
      n.floatingText(w(t.a), F().bloqueado, 11186364, t.a.depthScale * .85);
      return;
    case `sin-efecto`:
      n.floatingText(w(t.a), F().sinEfecto, 10466248, t.a.depthScale * .85);
      return;
    case `cartel`:
      return cl(e, t.a, t.cual);
    case `pasiva`: {
      let a = t.a;
      if (!a || !a.isAlive) return;
      a.reproject();
      let p = a.bodyScreenPoint || a.feetScreenPoint || { x: 0, y: 0 },
        s = a.depthScale || 1;
      n.floatingText({ ...p, y: p.y - 36 * s }, t.texto, t.color || 11184810, s * .9);
      return
    }
    case `objeto`:
      return ll(e, t.a, t.objeto)
  }
}
var sl = {
  falla: {
    color: 12174032
  },
  critico: {
    color: 16765803
  },
  anulado: {
    color: 11186364
  },
  cegado: {
    color: 12174032
  },
  enfocado: {
    color: 16756848
  },
  enfurecido: {
    color: 16743004
  },
  trabado: {
    color: 15259304
  },
  atrapado: {
    color: 15259304
  },
  revelados: {
    color: 16775880
  },
  aturdido: {
    color: 16748518
  },
  ralentizado: {
    color: 6852848
  },
  fijado: {
    color: 16739946
  },
  racha: {
    color: 16743004
  },
  cargado: {
    color: 16765503
  },
  aguanta: {
    color: 16750848
  },
  relaja: {
    color: 10479871
  }
};

function cl(e, t, n) {
  let r = sl[n];
  e.fx.floatingText(w(t), F().menores[n], r.color, t.depthScale * (n === `critico` ? 1 : .85))
}

function ll(e, t, n) {
  let r = Ke(n);
  if (!r) return;
  // Type gems / type resists: same type palette as charge auras (no invented colors)
  let i = r.efecto?.tipo && (r.efecto.k === `gema` || r.efecto.k === `resiste` || r.efecto.k === `tipo` || r.efecto.k === `zTipo`) ? prColorTipo[r.efecto.tipo] ?? al : al;
  e.fx.floatingText(w(t), F().objeto(Xe(r)), i, t.depthScale * .9)
}
var ul = new WeakSet;

function dl(e) {
  ul.has(e) || (ul.add(e), Gt(e).escuchar(t => ol(e, t)))
}
var fl = class {
  reglas;
  entrenadores = new Map;
  lados = new Map;
  ultimaApertura = new Map;
  bots = new Map;
  // What the trainers say (trainer-speech.js, set by arena.js); null: nothing
  speech = null;
  pasivos = new Set;
  quietos = new Set;
  constructor(e, t, n, r, i) {
    dl(e);
    let a = new Map,
      o = this.bots,
      s = this.pasivos;
    for (let t of n) {
      let r = a.get(t.ladoId) ?? 0;
      a.set(t.ladoId, r + 1);
      let i = n.filter(e => e.ladoId === t.ladoId).length;
      t.sinEntrenador || this.entrenadores.set(t.id, new Ys(e, String(t.ladoId), t.id, t.ladoId === 0 ? `izquierda` : `derecha`, {
        indice: r,
        de: i,
        skin: t.skin
      })), this.lados.set(t.id, t.ladoId), o.set(t.id, new ts(t.nivel))
    }
    this.reglas = new us(e, t, n, {
      cerebroDe: t => {
        let n = o.get(t.id),
          r = null;
        return n && {
          // How far from the middle this CPU throws its Pokémon (AI level); read by salidaDe
          alejaSalida: n.perillas?.alejaSalida ?? 0,
          pensarCambio: (e, t) => s.has(t) ? null : n.pensarCambio(e, t),
          update: (i, a) => {
            if (s.has(t.id) && !n.sinAtacar) return void(this.quietos.has(t.id) || n.updateSinAtacar(i, a, e));
            n.update(i, a, e);
            let o = n.apuntando;
            o && o !== r && gt(`auraDelBot`, () => e.fx.add(new hs(e, a, () => n.apuntando === o ? o.move : null))), r = o
          }
        }
      },
      oyente: {
        alAvanzarJugador: (e, t) => gt(`entrenador`, () => this.entrenadores.get(e)?.update(t)),
        tirar: (t, n) => (gt(`tiroDeLaBola`, () => this.entrenadores.get(t)?.tirar(n, () => {}, () => {
          this.ultimaApertura.set(t, this.reglas.reloj), fc(e, this.reglas.actorDe(t))
        })), this.speech && gt(`frase`, () => this.speech.onSend(t, this.comingOut(t)))),
        // n: only when nobody comes out after it (the last one fainted, or the fight is over)
        retirar: (e, t, n) => (gt(`retiro`, () => this.entrenadores.get(e)?.retirar(() => t.pos, () => {
          n?.()
        }, t)), this.speech && !n && t.isAlive && gt(`frase`, () => this.speech.onRecall(e, t))),
        alKo: t => gt(`ko`, () => this.festejarKo(e, t)),
        alSalir: (t, n) => gt(`estadosDelQueSale`, () => pl(e, n))
      },
      semilla: r,
      retenerSalida: i
    });
    let actors = n.flatMap(e => e.actores);
    hc(e, actors), preloadPictures(actors)
  }
  // alKoPantalla (arena.js): the big screen of the stadium tells who fainted
  festejarKo(e, t) {
    mc(e, this.reglas.actorDe(t)), this.alKoPantalla?.(t);
    let n = this.lados.get(t);
    this.speech && gt(`frase`, () => this.speech.onFaint(t)), this.entrenadores.get(t)?.lamentar();
    for (let [e, t] of this.entrenadores) this.lados.get(e) !== n && t.festejar()
  }
  get partida() {
    return this.reglas.partida
  }
  get reloj() {
    return this.reglas.reloj
  }
  jugador(e) {
    return this.reglas.jugador(e)
  }
  actorDe(e) {
    return this.reglas.actorDe(e)
  }
  actorVisibleDe(e) {
    return this.reglas.actorVisibleDe(e)
  }
  actoresDe(e) {
    return this.reglas.actoresDe(e)
  }
  entrenadorDe(e) {
    return this.entrenadores.get(e)
  }
  // The fight is over and every trainer has its Pokémon back in the ball
  allBack() {
    return !!this.reglas.retiradosAlFinal && [...this.entrenadores.values()].every(e => !e.haz)
  }
  // The Pokémon a trainer is about to send out
  comingOut(e) {
    let t = this.reglas.estado(e);
    return t?.def.actores[t.tiroPendiente?.a ?? t.cambio?.a]
  }
  cargarHojas() {
    return Promise.all([...this.entrenadores.values()].map(e => e.cargarHoja()))
  }
  cambioDe(e) {
    return this.reglas.cambioDe(e)
  }
  debeElegir(e) {
    return this.reglas.debeElegir(e)
  }
  esperaTrasKo(e) {
    return this.reglas.esperaTrasKo(e)
  }
  puedePedir(e, t) {
    return this.reglas.puedePedir(e, t)
  }
  whyNoSwitch(e) {
    return this.reglas.whyNoSwitch(e)
  }
  esperaDeCambio(e) {
    return this.reglas.esperaDeCambio(e)
  }
  enCombate(e) {
    return this.reglas.enCombate(e)
  }
  resultado() {
    return this.reglas.resultado()
  }
  vista(e) {
    let t = this.reglas.vista(e);
    if (!t) return;
    let {
      ultimaSalida: n,
      ...r
    } = t, i = this.ultimaApertura.get(e), a = n !== null && i !== void 0 ? Math.round((i - n) * 1e3) / 1e3 : null;
    return {
      ...r,
      desfaseBola: a
    }
  }
  vistaDelRival(e) {
    return this.reglas.vistaDelRival(e)
  }
  vistaDeCambio(e) {
    return this.reglas.vistaDeCambio(e)
  }
  esquivasDe(e) {
    return this.bots.get(e)?.esquivas
  }
  decisionesDeCambio() {
    return this.reglas.decisionesDeCambio()
  }
  get termino() {
    return this.reglas.termino
  }
  pedirCambio(e, t, n) {
    return this.reglas.pedirCambio(e, t, n)
  }
  salidaDe(e) {
    return this.reglas.salidaDe(e)
  }
  cambioRapido(e) {
    return this.reglas.cambioRapido(e)
  }
  apuntarCaida(e, t) {
    this.reglas.apuntarCaida(e, t)
  }
  reemplazarActivo(e, t) {
    return this.reglas.reemplazarActivo(e, t)
  }
  soltarSalida(e) {
    this.reglas.soltarSalida(e)
  }
  ponerPasivo(e, t) {
    t ? this.pasivos.add(e) : this.pasivos.delete(e)
  }
  // It does not switch nor attack, but moves like in a fight
  ponerEvasivo(e) {
    let t = this.bots.get(e);
    this.pasivos.add(e), t && (t.sinAtacar = !0)
  }
  // Its first throw is chosen when the fight is built, before this: it is aimed again, at its usual point
  ponerQuieto(e) {
    this.quietos.add(e), this.pasivos.add(e), (this.reglas.quietos ??= new Set).add(e), this.apuntarCaida(e, this.salidaDe(e))
  }
  update(e, t) {
    this.reglas.update(e, t)
  }
  destroy() {
    this.speech?.destroy(), this.speech = null;
    for (let e of this.entrenadores.values()) e.destroy();
    this.reglas.soltar()
  }
};

function pl(e, t) {
  t.isBurned && e.fx.add(new bs(e, t)), t.isPoisoned && e.fx.add(new Es(e, t)), t.isParalyzed && e.fx.add(new xr(e, t)), t.isAsleep && e.fx.add(new ks(e, t)), t.isFrozen && e.fx.add(new Ss(e, t)), t.menores?.enamorado && prAmor(e, t)
}
// Hearts while in love. Only one per Pokémon.
var amorPuestos = new Set,
  AmorFx = class {
    ctx;
    target;
    acc = 0;
    constructor(e, t) {
      this.ctx = e, this.target = t
    }
    update(e) {
      let t = this.target;
      if (!t?.menores?.enamorado || !t.isAlive) return !0;
      this.acc += e;
      if (this.acc < .4) return !1;
      this.acc -= .4;
      let n = w(t), r = t.depthScale || 1;
      this.ctx.fx.particles.spawn({
        texture: j().heart,
        x: n.x + (Math.random() - .5) * 12 * r,
        y: n.y + 2 * r,
        vx: (Math.random() - .5) * 8 * r,
        vy: -(16 + Math.random() * 12) * r,
        drag: .35,
        life: .85 + Math.random() * .25,
        scaleFrom: .2 * r,
        scaleTo: .14 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: Math.random() < .5 ? 16738740 : 16761087,
        blend: `normal`,
        depthScale: r
      });
      return !1
    }
    destroy() {
      amorPuestos.delete(this.target)
    }
  };

function prAmor(e, t) {
  !e?.fx || !t || amorPuestos.has(t) || (amorPuestos.add(t), e.fx.add(new AmorFx(e, t)))
}
typeof window < `u` && (window.__PR_AMOR = prAmor);
// Heart or bag at the center of the hit, only when Thief or Covet steal
function prMarca(e, t, n) {
  if (!e?.fx?.particles || !t) return;
  let r = t.bodyScreenPoint || w(t),
    i = t.depthScale || 1,
    a = n === `corazon`,
    o = a ? j().heart : j().bag || j().heart;
  e.fx.particles.spawn({
    texture: j().glow,
    x: r.x,
    y: r.y - 20 * i,
    vx: 0,
    vy: -18 * i,
    drag: .2,
    life: 1.35,
    scaleFrom: (a ? .2 : .12) * i,
    scaleTo: (a ? .55 : .32) * i,
    alphaFrom: .4,
    alphaTo: 0,
    tint: a ? 16751052 : 6042391,
    blend: `normal`,
    depthScale: 0
  }), e.fx.particles.spawn({
    texture: o,
    x: r.x,
    y: r.y - 20 * i,
    vx: 0,
    vy: -28 * i,
    drag: .15,
    life: 1.35,
    scaleFrom: (a ? .4 : .22) * i,
    scaleTo: (a ? 1.2 : .68) * i,
    alphaFrom: 1,
    alphaTo: 0,
    tint: a ? 16738740 : 16777215,
    blend: `normal`,
    depthScale: 0
  })
}
typeof window < `u` && (window.__PR_MARCA = prMarca);
// Lets the page breathe (the loading bar) without waiting for the next frame
var ceder = () => new Promise(e => {
    let t = new MessageChannel;
    t.port1.onmessage = () => {
      t.port1.close(), e()
    }, t.port2.postMessage(0)
  }),
  COLA = 2,
  ml = () => new Promise(e => requestAnimationFrame(() => e())),
  hl = async e => {
    for (let t = 0; t < e; t++) await ml()
  }, gl = new Set,  vl = new Set, yl = null;

function bl(e) {
  if (!yl) {
    let e = c.from.bind(c);
    yl = c.from, c.from = t => {
      let n = e(t);
      gl.add(n);
      for (let e of vl) e(n);
      return n
    }
  }
  return vl.add(e), () => {
    vl.delete(e), vl.size === 0 && yl && (c.from = yl, yl = null)
  }
}

function xl(e) {
  let t = e,
    n = t.gl,
    r = t.shader?._programDataHash;
  if (!n || !r || typeof c.from != `function`) return;
  let i = n.getExtension(`KHR_parallel_shader_compile`),
    a = new Map,
    o = e => {
      if (!e._key || !e.vertex || !e.fragment || r[e._key] || a.has(e._key) || e.transformFeedbackVaryings) return;
      let t = n.createShader(n.VERTEX_SHADER),
        i = n.createShader(n.FRAGMENT_SHADER),
        o = n.createProgram();
      t && i && o && (n.shaderSource(t, e.vertex), n.compileShader(t), n.shaderSource(i, e.fragment), n.compileShader(i), n.attachShader(o, t), n.attachShader(o, i), n.linkProgram(o), a.set(e._key, {
        programa: e,
        gl: o,
        vs: t,
        fs: i
      }))
    },
    // Linking is not enough: many drivers (phones above all) finish preparing a program on its first draw, and that
    // froze the battle when the move started to charge. An empty triangle, on the screen's buffer and on a texture's
    estrenar = (programa, datos) => {
      if (Object.keys(datos._uniformBlockData).length) return;
      let antes = n.getParameter(n.CURRENT_PROGRAM),
        vao = n.getParameter(n.VERTEX_ARRAY_BINDING),
        lienzo = n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),
        mezcla = n.isEnabled(n.BLEND);
      n.useProgram(programa), n.bindVertexArray(null), n.enable(n.BLEND);
      for (let e of new Set([lienzo, null])) n.bindFramebuffer(n.DRAW_FRAMEBUFFER, e), n.drawArrays(n.TRIANGLES, 0, 3);
      n.bindFramebuffer(n.DRAW_FRAMEBUFFER, lienzo), mezcla || n.disable(n.BLEND), n.bindVertexArray(vao), n.useProgram(antes)
    },
    s = e => {
      let {
        programa: t
      } = e;
      if (n.deleteShader(e.vs), n.deleteShader(e.fs), r[t._key] || !n.getProgramParameter(e.gl, n.LINK_STATUS)) {
        n.deleteProgram(e.gl);
        return
      }
      t._attributeData = yn(e.gl, n, !/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(t.vertex)), t._uniformData = gn(e.gl, n), t._uniformBlockData = pn(e.gl, n);
      let i = {};
      for (let r in t._uniformData) {
        let a = t._uniformData[r];
        a && (i[r] = {
          location: n.getUniformLocation(e.gl, r),
          value: xn(a.type, a.size)
        })
      }
      r[t._key] = new mn(e.gl, i), estrenar(e.gl, t)
    },
    l = e => {
      try {
        o(e)
      } catch (e) {
        window.PR_CONSOLA.warn(`noShader`, null, e)
      }
    };
  return {
    get pendientes() {
      return a.size
    },
    adelantar: l,
    recoger() {
      for (let [e, t] of a)
        if (!(i && n.getProgramParameter(t.gl, i.COMPLETION_STATUS_KHR) !== !0) && (a.delete(e), s(t), !i)) return
    },
    soltar: bl(l)
  }
}
var Cl = 1 / 60,
  wl = 10,
  Tl = 4,
  El = 3,
  Dl = .2,
  Ol = .5,
  kl = .6,
  Al = 90,
  jl = 240,
  Ml = 2e4,
  Nl = 12,
  Pl = 28,
  Fl = .3,
  Il = e => ({
    hp: e.maxHp,
    pp: {},
    cooldowns: {},
    energia: 1,
    estados: {
      quemadura: null,
      veneno: null,
      paralisis: null,
      sueno: null,
      congelado: null
    }
  });
async function Ll(e) {
  let t = performance.now(),
    n = new k;
  n.sortableChildren = !0;
  let r = new En(e.manifest, n),
    i = t => (t.movimientos ?? r.setPorDefecto(t.key)).filter(t => !e.ensayados.has(t)).length,
    a = [...e.local, ...e.rival].reduce((e, t) => e + i(t), 0);
  if (a === 0) return {
    hojasPorEspecie: new Map,
    movimientos: 0,
    sinLanzar: [],
    ms: 0
  };
  let o = new Rl(e, r, n, a);
  try {
    return await o.correr(), {
      hojasPorEspecie: o.hojasPedidas(),
      movimientos: o.hechos,
      sinLanzar: o.sinLanzar,
      ms: Math.round(performance.now() - t)
    }
  } finally {
    o.cerrar()
  }
}
var Rl = class {
  hechos = 0;
  sinLanzar = [];
  compilador;
  fx;
  escena = new k;
  malla;
  actors = [];
  ctx;
  destino = Qt.create({
    width: Ae.width,
    height: Ae.height
  });
  indicador = new fi;
  aura = new Bn;
  combate = null;
  locales = [];
  rivales = [];
  lote = performance.now();
  pasos = 0;
  op;
  roster;
  total;
  constructor(e, t, n, r) {
    this.op = e, this.roster = t, this.total = r, this.compilador = xl(e.renderer), this.fx = new Ci, this.malla = new an({
      geometry: new nn({
        positions: new Float32Array([0, 0, 8, 0, 8, 8, 0, 8]),
        uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }),
      texture: h.WHITE
    }), this.malla.geometry.batchMode = `no-batch`;
    let a = new M().rect(0, 0, 8, 8).fill(16777215);
    a.context.batchMode = `no-batch`;
    let o = new A(h.WHITE);
    o.filters = [new Ur], this.escena.addChild(this.malla, a, o, this.fx.floor, this.fx.behind, n, this.fx.world, this.fx.overlay), this.fx.floor.addChild(this.indicador.container), this.fx.world.addChild(this.aura.container), this.ctx = {
      // The loading-screen rehearsal: the weather does not sound here (clima.js)
      ensayo: !0,
      fx: this.fx,
      actors: this.actors,
      matriz: e.manifest.efectividad,
      aimOf: () => void 0
    }
  }
  async correr() {
    let e = e => this.roster.crearActor(e.key, e.movimientos);
    [this.locales, this.rivales] = await Promise.all([Promise.all(this.op.local.map(e)), Promise.all(this.op.rival.map(e))]);
    let t = new fl(this.ctx, this.actors, [{
      id: `a`,
      ladoId: 0,
      local: !0,
      actores: [...this.locales]
    }, {
      id: `b`,
      ladoId: 1,
      local: !0,
      actores: [...this.rivales]
    }]);
    this.combate = t, await this.avanzar(2, () => !!t.actorDe(`a`) && !!t.actorDe(`b`) && !t.cambioDe(`a`) && !t.cambioDe(`b`));
    for (let e = 0; e < Math.max(this.locales.length, this.rivales.length); e++) {
      let n = this.locales[e] ?? this.locales[0],
        r = this.rivales[e] ?? this.rivales[0];
      if (!n || !r || this.vencido()) break;
      await this.lanzarTodos(t, n, r, !0), await this.lanzarTodos(t, r, n, !1)
    }
    // The last moves' effects go on for a while (the others' went on during the next ones): their final parts count too
    await this.avanzar(COLA), await this.esperarCompilacion(), this.dibujar()
  }
  hojasPedidas() {
    let e = new Map;
    for (let t of [...this.locales, ...this.rivales]) e.set(t.key, [...new Set([...e.get(t.key) ?? [], ...this.roster.hojasPedidas(t)])]);
    return e
  }
  cerrar() {
    this.compilador?.soltar(), this.aura.destroy(), this.indicador.destroy();
    let e = new Set([...this.locales, ...this.rivales]);
    if (this.combate) {
      for (let t of [...this.combate.actoresDe(`a`), ...this.combate.actoresDe(`b`)]) e.add(t);
      this.combate.destroy()
    }
    this.fx.vaciar();
    for (let t of e) this.roster.descartar(t);
    this.roster.flush(), this.malla.geometry.destroy(!0), this.escena.destroy({
      children: !0
    }), this.destino.destroy(!0)
  }
  // Every move of both teams is rehearsed, however long it takes: each one ends by itself (avanzar has a limit of ticks)
  vencido() {
    return this.op.cancelado?.() === !0
  }
  dibujar() {
    this.escena.filters = this.fx.screenFilters, this.op.renderer.render({
      container: this.escena,
      target: this.destino,
      clear: !0
    })
  }
  async avanzar(e, t, n) {
    // The fast rehearsal goes two ticks at a time: checked with every move, no shader is missed
    let paso = this.op.rapido ? 2 : 1,
      dt = Cl * paso,
      r = Math.ceil(e / dt);
    for (let e = 0; e < r && !t?.() && this.op.cancelado?.() !== !0; e++) {
      this.combate?.update(dt, !1);
      for (let e of this.actors) e.isAlive && (e.hp = e.maxHp);
      for (let e of this.actors) e.update(paso);
      this.fx.update(dt), n?.();
      for (let e of this.actors) e.applyProjection(0);
      this.compilador?.recoger(), (!this.op.rapido || ++this.pasos % Nl === 0) && (!this.compilador || this.compilador.pendientes === 0) && this.dibujar(), performance.now() - this.lote > (this.op.rapido ? Pl : wl) && (await (this.op.rapido ? ceder() : ml()), this.lote = performance.now())
    }
  }
  async esperarCompilacion() {
    // Only a driver that never finishes is not waited for
    let e = performance.now() + Ml;
    for (; this.compilador && this.compilador.pendientes > 0 && performance.now() < e && this.op.cancelado?.() !== !0;) this.compilador.recoger(), this.compilador.pendientes > 0 && await ml()
  }
  reponer(e, t, n, r) {
    (e.actorDe(t) !== n || !this.actors.includes(n)) && e.reemplazarActivo(t, n), n.entrarDesdeBanco(Il(n), r, jl, n.direction)
  }
  async lanzarTodos(e, t, n, r) {
    for (let i of t.moves)
      if (!(this.op.ensayados.has(i.id) || this.vencido())) {
        if (this.op.ensayados.add(i.id), this.reponer(e, r ? `a` : `b`, t, -45), this.reponer(e, r ? `b` : `a`, n, Al / 2), t.faceTowardWorld(n.pos), n.faceTowardWorld(t.pos), t.setInvulnerable(8.3), await this.avanzar(Tl, () => !t.isBusy && t.canCast(i)), await this.apuntar(t, n, i, r), Ai(this.ctx, t, i, n.pos) || this.sinLanzar.push(i.id), await this.avanzar(Ol), t.isLocked && t.pedirSalida(), await this.avanzar(El, () => !t.isLocked), await this.avanzar(this.op.rapido ? Fl : kl), this.op.cancelado?.() === !0) {
          this.op.ensayados.delete(i.id);
          return
        }
        this.hechos += 1, this.op.progreso?.(this.hechos / this.total)
      }
  }
  async apuntar(e, t, n, r) {
    if (r) {
      await this.avanzar(Dl, void 0, () => {
        this.indicador.draw(this.ctx, e, n, t.pos, Cl), this.aura.draw(e, n, Cl)
      }), this.indicador.hide(), this.aura.hide();
      return
    }
    let i = !0;
    this.fx.add(new hs(this.ctx, e, () => i ? n : null)), await this.avanzar(Dl), i = !1
  }
};
export { Br as E, fi as T, hl as a, ji as b, ls as g, ml as i, uc as l, fl as o, xl as r, Ll as t, Ni as v, Ci as w, Mi as x, Ai as y };
