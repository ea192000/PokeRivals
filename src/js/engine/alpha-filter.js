// Alpha filter (fades a whole container)
import { t as Ft } from "/js/engine/default-filter.vert.js";
import { u as a, l as i, f as r } from "/js/engine/canvas-pool.js";
import { t as lt } from "/js/engine/filter.js";

var zn = `
in vec2 vTextureCoord;

out vec4 finalColor;

uniform float uAlpha;
uniform sampler2D uTexture;

void main()
{
    finalColor =  texture(uTexture, vTextureCoord) * uAlpha;
}
`;

var Bn = `struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct AlphaUniforms {
  uAlpha:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> alphaUniforms : AlphaUniforms;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>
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

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}

fn getSize() -> vec2<f32>
{
  return gfu.uGlobalFrame.zw;
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {
 
    var sample = textureSample(uTexture, uSampler, uv);
    
    return sample * alphaUniforms.uAlpha;
}`;

var Vn = class e extends lt {
    constructor(t) {
      t = {
        ...e.defaultOptions,
        ...t
      };
      let n = a.from({
          vertex: {
            source: Bn,
            entryPoint: `mainVertex`
          },
          fragment: {
            source: Bn,
            entryPoint: `mainFragment`
          }
        }),
        o = r.from({
          vertex: Ft,
          fragment: zn,
          name: `alpha-filter`
        }),
        {
          alpha: s,
          ...c
        } = t,
        l = new i({
          uAlpha: {
            value: s,
            type: `f32`
          }
        });
      super({
        ...c,
        gpuProgram: n,
        glProgram: o,
        resources: {
          alphaUniforms: l
        }
      })
    }
    get alpha() {
      return this.resources.alphaUniforms.uniforms.uAlpha
    }
    set alpha(e) {
      this.resources.alphaUniforms.uniforms.uAlpha = e
    }
  };
Vn.defaultOptions = {
  alpha: 1
};

export { Vn };
