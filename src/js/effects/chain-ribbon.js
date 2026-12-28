// A steel chain along a ribbon: what holds the one caught by Bind (basics.js dibujarEnvoltura). Drawn like the vine of
// Power Whip (power-whip-art.js): points { x, y, hw, u } along the coil.
import { a as strip } from "/js/effects/power-whip-shapes.js";
import { t as stripIndices } from "/js/engine/strip-indices.js";
import { n as ShaderMesh, r as f32 } from "/js/game/shader-mesh.js";
import { _ as MeshGeometry } from "/js/game/textures.js";

// Length of a pair of links (one seen from the front, one from the side), in half widths of the chain
const PAIR = 4;
// Room for the outline outside the links, in half widths
const MARGIN = .3;
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uPairs;
uniform float uAlpha;
uniform float uShade;   // under 1 for the half that goes behind
uniform vec4 uColor;

const vec3 OUTLINE = vec3(0.09, 0.10, 0.14);

// Round steel wire lit from above. up: 1 its upper side, -1 the lower one; across: -1..1 over the wire
vec3 steel(float up, float across) {
  float body = sqrt(max(0.0, 1.0 - across * across));
  vec3 c = mix(vec3(0.27, 0.29, 0.36), vec3(0.60, 0.64, 0.72), clamp(0.55 + 0.55 * up, 0.0, 1.0));
  return mix(c, vec3(0.95, 0.97, 1.0), smoothstep(0.1, 0.7, up) * (0.35 + 0.65 * body) * 0.85);
}

void main() {
  float along = vUV.x * uPairs * ${PAIR.toFixed(1)};
  float v = vUV.y;
  float px = max(fwidth(along), fwidth(v)) * 0.75;
  // From the centre of the nearest ring and of the nearest link seen from the side: each one goes through the next
  float x = mod(along + ${(PAIR / 2).toFixed(1)}, ${PAIR.toFixed(1)}) - ${(PAIR / 2).toFixed(1)};
  float b = mod(along, ${PAIR.toFixed(1)}) - ${(PAIR / 2).toFixed(1)};
  vec2 q = vec2(max(abs(x) - 0.55, 0.0) * sign(x), v);
  vec2 k = vec2(max(abs(b) - 0.92, 0.0) * sign(b), v);
  float lq = max(length(q), 1e-3);
  float lk = max(length(k), 1e-3);
  float ring = abs(lq - 0.70) - 0.25;
  float bar = lk - 0.28;
  float overRing = (lq - 0.70) / 0.25;
  float overBar = lk / 0.28;
  vec3 col = mix(OUTLINE, steel(-q.y / lq * overRing, overRing), 1.0 - smoothstep(-px, px, ring));
  // Its own outline separates the link seen from the side from the ring it goes through
  float aroundBar = 1.0 - smoothstep(0.15 - px, 0.15 + px, bar);
  col = mix(col, OUTLINE, aroundBar);
  col = mix(col, steel(-k.y / lk * overBar, overBar), 1.0 - smoothstep(-px, px, bar));
  float a = max(1.0 - smoothstep(0.17 - px, 0.17 + px, ring), aroundBar) * uAlpha;
  finalColor = vec4(col * uShade * a, a) * uColor;
}
`;

export class ChainRibbon extends ShaderMesh {
  points;
  constructor(points) {
    super(new MeshGeometry({
      positions: new Float32Array(points * 4),
      uvs: new Float32Array(points * 4),
      indices: stripIndices(points - 1)
    }), {
      fragment: FRAGMENT,
      name: `chain-ribbon`,
      grupo: `chainUniforms`,
      uniforms: {
        uPairs: f32(4),
        uAlpha: f32(1),
        uShade: f32(1)
      }
    });
    this.points = points
  }
  // length: of the whole ribbon, in half widths. It always holds whole pairs of links, so two ribbons join without a cut
  draw(points, { alpha, shade, length }) {
    let visible = alpha > 0 && points.length === this.points;
    if (this.mesh.visible = visible, !visible) return;
    let s = strip(points, MARGIN);
    this.geometry.positions = s.positions, this.geometry.uvs = s.uvs;
    this.u.uPairs = Math.max(2, Math.round(length / PAIR)), this.u.uAlpha = alpha, this.u.uShade = shade
  }
}
