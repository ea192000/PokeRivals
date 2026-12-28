// The shadow that creeps over the floor (Dream Eater, Nightmare), all in one piece: a thread that comes out from under the
// Pokémon and ends in a round head, which can open into a pool. Its edge is soft and crawls: no joints and no corners
import { n as ShaderMesh, i as geometryOf, r as f32 } from "/js/game/shader-mesh.js";
import { ja as toScreen } from "/js/rules/regions.js";

const ALONG = 22, ACROSS = 6;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUV; // world units: along the path from the feet, and across it
out vec4 finalColor;
uniform float uLength;
uniform float uTail;
uniform float uHead;
uniform float uCrawl;
uniform float uAlpha;
uniform vec3 uRim;
uniform vec3 uCore;
uniform vec4 uColor;

float hash(vec2 p) {
  p = fract(p * vec2(0.1231, 0.4567));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x * 7.13);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Joins two shapes with a curve instead of a corner
float melt(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void main() {
  vec2 p = vUV;
  float L = max(uLength, 0.001);
  float t = clamp(p.x / L, 0.0, 1.0);
  // The thread sways, still at both ends
  p.y -= sin((p.x - uCrawl) * 0.085) * uTail * 0.45 * smoothstep(0.0, 0.3, t) * (1.0 - smoothstep(0.6, 1.0, t));
  float thread = length(vec2(p.x - t * L, p.y)) - uTail * mix(0.45, 1.0, smoothstep(0.0, 0.8, t));
  float head = length(vec2(p.x - uLength, p.y)) - uHead;
  float d = melt(thread, head, uHead * 1.1);
  float grain = mix(0.13, 0.045, clamp(uHead / 90.0, 0.0, 1.0));
  float n = noise(vec2(p.x - uCrawl, p.y) * grain) * 0.65 + noise(vec2(p.x - uCrawl * 1.6, p.y + 40.0) * grain * 2.3) * 0.35;
  d += (n - 0.5) * min(3.0 + uHead * 0.22, 16.0);
  float soft = 2.2 + uHead * 0.07;
  float inside = 1.0 - smoothstep(-soft, soft * 0.6, d);
  float deep = clamp(smoothstep(0.0, uHead * 0.85 + 3.0, -d) + (n - 0.5) * 0.3, 0.0, 1.0);
  float a = inside * mix(0.6, 0.78, deep) * uAlpha;
  finalColor = vec4(mix(uRim, uCore, deep) * a, a) * uColor;
}
`;

const rgb = color => ({
  value: new Float32Array([(color >> 16 & 255) / 255, (color >> 8 & 255) / 255, (color & 255) / 255]),
  type: `vec3<f32>`
});

// Two triangles for each cell of the grid: always the same
function gridCells() {
  let columns = ACROSS + 1,
    indices = new Uint32Array(ALONG * ACROSS * 6);
  for (let i = 0; i < ALONG; i++)
    for (let j = 0; j < ACROSS; j++) {
      let v = i * columns + j;
      indices.set([v, v + 1, v + columns + 1, v, v + columns + 1, v + columns], (i * ACROSS + j) * 6)
    }
  return indices
}

// The piece of floor it covers: a grid, so that it lies flat with the arena's perspective
function floorGrid(from, dir, length, tail, head, cam) {
  let half = Math.max(head, tail) * 1.25 + 9,
    start = Math.min(-tail - 9, length - half),
    size = length + half - start,
    columns = ACROSS + 1,
    positions = new Float32Array((ALONG + 1) * columns * 2),
    uvs = new Float32Array(positions.length);
  for (let i = 0; i <= ALONG; i++)
    for (let j = 0; j <= ACROSS; j++) {
      let a = start + size * i / ALONG,
        c = half * (2 * j / ACROSS - 1),
        p = toScreen(from.x + dir.x * a - dir.z * c, from.z + dir.z * a + dir.x * c, cam),
        k = (i * columns + j) * 2;
      positions[k] = p.sx, positions[k + 1] = p.sy, uvs[k] = a, uvs[k + 1] = c
    }
  return { positions, uvs }
}

class CreepingShadow extends ShaderMesh {
  dir = { x: 1, z: 0 };
  constructor(ctx, { rim, core }) {
    super(geometryOf({ ...floorGrid({ x: 0, z: 0 }, { x: 1, z: 0 }, 1, 1, 1, 0), indices: gridCells() }), {
      name: `creeping-shadow`,
      fragment: FRAGMENT,
      uniforms: { uLength: f32(1), uTail: f32(1), uHead: f32(1), uCrawl: f32(0), uAlpha: f32(1), uRim: rgb(rim), uCore: rgb(core) }
    });
    ctx.fx.floor.addChild(this.mesh)
  }
  // tail: half the thread's width. head: the head's radius. crawl: how far its edge has moved towards the head
  draw(from, to, { tail, head, crawl, alpha }, cam) {
    let dx = to.x - from.x,
      dz = to.z - from.z,
      length = Math.hypot(dx, dz);
    length > 1 && (this.dir = { x: dx / length, z: dz / length });
    let grid = floorGrid(from, this.dir, length, tail, head, cam),
      u = this.u;
    this.geometry.positions = grid.positions, this.geometry.uvs = grid.uvs;
    u.uLength = length, u.uTail = tail, u.uHead = Math.max(.01, head), u.uCrawl = crawl, u.uAlpha = alpha, this.mesh.visible = alpha > 0
  }
}

export { CreepingShadow };
