import {
  a as Shader,
  w as Texture
} from "/js/engine/canvas-pool.js";
import {
  _ as MeshGeometry,
  d as vertexSrc,
  g as Mesh,
  t as texturas,
  u as noiseSrc
} from "/js/game/textures.js";

// Tera (Tera Shard / Orb): the body as if cut in crystal, diamonds in the type's color stuck to the silhouette
// (child of the actor's container, no trail) + sparks. No aura/halo.
// On entry: rings that open (like mega / Dynamax), in the type's color.

var COLORES = {
  normal: 0xa8a878,
  fire: 0xf08030,
  water: 0x6890f0,
  electric: 0xf8d030,
  grass: 0x78c850,
  ice: 0x98d8d8,
  fighting: 0xc03028,
  poison: 0xa040a0,
  ground: 0xe0c068,
  flying: 0xa890f0,
  psychic: 0xf85888,
  bug: 0xa8b820,
  rock: 0xb8a038,
  ghost: 0x705898,
  dragon: 0x7038f8,
  dark: 0x705848,
  steel: 0xb8b8d0,
  fairy: 0xee99ac
};
// Tera Blast's crystals have the color of the crystallized body (attacks/tera-blast.js)
export { COLORES as teraColors };

var CADENCIA = 0.32;
var azar = (a, b) => a + Math.random() * (b - a);

function sonar(ctx) {
  if (ctx && ctx.ensayo) return;
  try {
    var S = window.__PR_SFX_FONDO,
      motor = S && S.motor();
    motor && motor.tocar(`megaevolucion`, 0);
  } catch (e) {}
}

// Entry flash: growing rings + sparks + banner (same gesture as mega/Dynamax).
export function avisar(ctx, actor, texto, tipo) {
  if (!ctx || !ctx.fx || !actor) return;
  actor.reproject && actor.reproject();
  var fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || {
      x: 0,
      y: 0
    },
    s = actor.depthScale || 1,
    color = COLORES[tipo] || COLORES.normal,
    hi = 0xffffff;
  try {
    actor.flashTint && actor.flashTint(color, 0.45);
    fx.flash && fx.flash(color, 0.2, 0.18);
    for (var k = 0; k < 5; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x,
        y: p.y,
        life: 0.45 + k * 0.08,
        scaleFrom: 0.1 * s,
        scaleTo: (0.85 + k * 0.28) * s,
        alphaFrom: 0.95,
        alphaTo: 0,
        tint: k % 2 === 0 ? color : hi,
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x,
      y: p.y,
      life: 0.4,
      scaleFrom: 0.5 * s,
      scaleTo: 1.8 * s,
      alphaFrom: 0.95,
      alphaTo: 0,
      tint: color,
      blend: `add`,
      depthScale: s
    });
    for (var i = 0; i < 28; i++) {
      var o = azar(0, Math.PI * 2),
        v = azar(70, 170) * s;
      fx.particles.spawn({
        texture: tx.spark || tx.glow,
        x: p.x,
        y: p.y,
        vx: Math.cos(o) * v,
        vy: Math.sin(o) * v * 0.8 - 30 * s,
        drag: 2.2,
        life: azar(0.35, 0.6),
        scaleFrom: 0.16 * s,
        scaleTo: 0.03 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: i % 3 === 0 ? hi : color,
        blend: `add`,
        depthScale: s
      });
    }
  } catch (e) {}
  sonar(ctx);
  if (texto && window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, color);
}

// Exact type color (same palette as the HUD: Fd in index). Do not "improve" the tint.
function rgbDe(c) {
  return [(c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255];
}

function vivo(a) {
  return !!(a && a.isAlive && !a.isRetired && !a.isFainted);
}

function quadSilueta(e, w, h, pad = 2) {
  var a = -pad,
    o = w + pad,
    s = -pad,
    c = h + pad,
    lx = n => e.cx + (n - w / 2) * e.scaleX,
    ly = n => e.cy + (n - h / 2) * e.scaleY;
  return {
    positions: new Float32Array([lx(a), ly(s), lx(o), ly(s), lx(o), ly(c), lx(a), ly(c)]),
    uvs: new Float32Array([a, s, o, s, o, c, a, c])
  };
}

var FRAG = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec3 uTint;
${noiseSrc}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

// Size of each diamond, in px of the sprite
const vec2 CUT = vec2(8.0, 11.0);

// Contorno SOLO por fuera: 1 px vacío junto al cuerpo.
float bordeSilueta(vec2 px, float alphaBody) {
  if (alphaBody >= 0.4) return 0.0;
  float borde = 0.0;
  for (int i = 0; i < 8; i++) {
    float ang = 6.2831853 * (float(i) + 0.5) / 8.0;
    vec2 d = vec2(cos(ang), sin(ang));
    borde = max(borde, step(0.4, body(px + d)));
  }
  return borde;
}

void main() {
  // Everything by whole px of the sprite: cut like pixel art, not smooth
  vec2 px = floor(vUV) + 0.5;
  float alphaBody = body(px);
  // The outline tells the type, and covers the gap at the edge of the sprite
  if (bordeSilueta(px, alphaBody) > 0.5) {
    finalColor = vec4(uTint, 1.0);
    return;
  }
  if (alphaBody < 0.4) {
    finalColor = vec4(0.0);
    return;
  }

  // Diamonds side by side, each one cut in four faces from its center, lit from above on the left
  vec2 q = (px - uSize * 0.5) / CUT;
  vec2 d = vec2(q.x + q.y, q.x - q.y) + 0.5;
  vec2 cell = floor(d);
  vec2 f = fract(d) - 0.5;
  bool left = f.x + f.y < 0.0;
  bool top = f.x - f.y < 0.0;
  float face = top ? (left ? 1.5 : 1.1) : (left ? 0.85 : 0.6);

  // Each diamond lights up on its own, and now and then a shine goes through them one by one
  float own = hash(cell + uSeed);
  float twinkle = pow(max(0.0, sin(uTime * (1.3 + own) + own * 40.0)), 10.0);
  vec2 center = vec2(cell.x + cell.y, cell.x - cell.y) * 0.5;
  float sweep = fract(uTime * 0.38 + uSeed * 0.1) * 16.0 - 8.0;
  float light = min(1.0, max(twinkle * 0.85, 1.0 - abs(center.x - center.y * 0.5 - sweep) * 0.8));

  // The body in the type's color, with the light and dark of its drawing: it looks made of the crystal
  vec4 texel = texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw);
  vec3 drawn = texel.rgb / max(texel.a, 0.01);
  float tone = 0.5 * dot(drawn, vec3(0.299, 0.587, 0.114)) + 0.5 * max(drawn.r, max(drawn.g, drawn.b));
  // Dark types (ghost, dark) would look black: brighter, the same hue
  vec3 tint = mix(uTint / max(uTint.r, max(uTint.g, uTint.b)), uTint, 0.2);
  vec3 glass = tint * (0.12 + tone) * face;
  glass += (1.0 - glass) * max(0.0, face - 1.0) * 1.2 * min(1.0, tone * 2.0);
  glass += (0.8 + tint * 0.2 - glass) * light * 0.75 * (0.4 + 0.6 * min(1.0, face)) * min(1.0, 0.25 + tone * 1.5);

  // A four-pointed glint in the middle of the brightest ones
  vec2 g = abs(px - floor(center * CUT + uSize * 0.5) - 0.5);
  float arm = twinkle > 0.8 ? 2.5 : twinkle > 0.45 ? 1.5 : 0.0;
  bool glint = own > 0.45 && min(g.x, g.y) < 0.5 && max(g.x, g.y) < arm;

  float a = (glint ? 1.0 : 0.82 + 0.12 * light) * uAlpha;
  finalColor = vec4((glint ? vec3(1.0) : clamp(glass, 0.0, 1.0)) * a, a);
}
`;

class TeraCristal {
  mesh;
  geometry;
  shader;
  uniforms;
  source = null;

  constructor(seed = Math.random() * 50) {
    let q = quadSilueta({
      cx: 0,
      cy: 0,
      scaleX: 1,
      scaleY: 1
    }, 1, 1);
    this.geometry = new MeshGeometry({
      positions: q.positions,
      uvs: q.uvs,
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    });
    this.shader = Shader.from({
      gl: {
        vertex: vertexSrc,
        fragment: FRAG,
        name: `tera-cristal`
      },
      resources: {
        uTexture: Texture.EMPTY.source,
        uSampler: Texture.EMPTY.source.style,
        cristalUniforms: {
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
          uSeed: {
            value: seed,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          },
          uTint: {
            value: new Float32Array([1, 1, 1]),
            type: `vec3<f32>`
          }
        }
      }
    });
    this.uniforms = this.shader.resources.cristalUniforms.uniforms;
    this.mesh = new Mesh({
      geometry: this.geometry,
      shader: this.shader,
      texture: Texture.WHITE
    });
    // normal: sticks to the sprite; add left a trail/aura when moving.
    this.mesh.blendMode = `normal`;
    this.mesh.visible = false;
  }

  draw(e) {
    let ok = e.alpha > 0.01 && e.texture;
    if (this.mesh.visible = ok, !ok) return;
    let tex = e.texture,
      frame = tex.frame,
      src = tex.source;
    if (src !== this.source) {
      this.source = src;
      this.shader.resources.uTexture = src;
      this.shader.resources.uSampler = src.style;
    }
    let q = quadSilueta(e, frame.width, frame.height);
    this.geometry.positions = q.positions;
    this.geometry.uvs = q.uvs;
    let u = this.uniforms;
    u.uFrame.set([frame.x / src.width, frame.y / src.height, frame.width / src.width, frame.height / src.height]);
    u.uSize.set([frame.width, frame.height]);
    u.uTime = e.time;
    u.uAlpha = e.alpha;
    u.uTint.set(e.tint);
  }

  hide() {
    this.mesh.visible = false;
  }

  destroy() {
    if (!this.mesh.destroyed) this.mesh.destroy();
    this.geometry.destroy(true);
    this.shader.destroy();
  }
}

var cloaks = new Map();
var tiempo = 0;

function enganchar(actor, mesh) {
  var cont = actor.container;
  if (!cont || !actor.sprite) return false;
  if (mesh.parent === cont) return true;
  try {
    mesh.parent?.removeChild(mesh);
  } catch (e) {}
  var idx = cont.getChildIndex(actor.sprite);
  if (idx >= 0) cont.addChildAt(mesh, idx + 1);
  else cont.addChild(mesh);
  return true;
}

function cloakDe(actor) {
  var entry = cloaks.get(actor);
  if (entry) {
    enganchar(actor, entry.cristal.mesh);
    return entry;
  }
  var cristal = new TeraCristal((actor.id || Math.random()) * 17.3);
  enganchar(actor, cristal.mesh);
  entry = {
    cristal,
    t: 0
  };
  cloaks.set(actor, entry);
  return entry;
}

function soltar(actor) {
  var entry = cloaks.get(actor);
  if (!entry) return;
  entry.cristal.hide();
  if (!vivo(actor)) {
    try {
      entry.cristal.mesh.parent?.removeChild(entry.cristal.mesh);
    } catch (e) {}
    entry.cristal.destroy();
    cloaks.delete(actor);
  }
}

export function tick(ctx, actores, dt) {
  if (!ctx || !ctx.fx || !(dt > 0)) return;
  var PC = window.__PR_PASIVAS_COMBATE;
  if (!PC || !PC.tipoTera) return;
  tiempo = (tiempo + dt) % 3600;
  var tex = texturas();
  var lista = actores || [];
  var activos = new Set();

  // Entry notices (queue from alEntrar passives), when the FX is already ready.
  for (var j = 0; j < lista.length; j++) {
    var act = lista[j];
    if (!act || !act.__teraAviso || !vivo(act)) continue;
    var av = act.__teraAviso;
    act.__teraAviso = null;
    avisar(ctx, act, PC.textoCartel(av.c, av.v), av.tipo);
  }

  for (var i = 0; i < lista.length; i++) {
    var a = lista[i];
    if (!vivo(a)) continue;
    var tipo = PC.tipoTera(a);
    if (!tipo) continue;
    activos.add(a);
    var color = COLORES[tipo] || COLORES.normal;
    var entry = cloakDe(a);
    // The body is hidden (the recall beam took it, or it is out of sight in a move): its crystals and sparks too
    if (!a.sprite.visible) {
      entry.cristal.hide();
      continue;
    }
    entry.t = (entry.t || 0) + dt;

    // Sprite local coordinates: the mesh travels with the container (no offset).
    try {
      if (a.currentTexture && a.sprite) {
        entry.cristal.draw({
          cx: a.sprite.x,
          cy: a.sprite.y,
          scaleX: a.sprite.scale.x,
          scaleY: a.sprite.scale.y,
          texture: a.currentTexture,
          time: tiempo,
          alpha: 1,
          tint: rgbDe(color)
        });
      }
    } catch (e) {}

    if (!ctx.fx.particles) continue;
    if (entry.t < CADENCIA) continue;
    entry.t = 0;
    var p = a.bodyScreenPoint || a.spriteScreenCenter || a.feetScreenPoint || {
      x: 0,
      y: 0
    };
    var s = a.depthScale || 1;
    try {
      for (var k = 0; k < 2; k++) {
        var o = azar(0, Math.PI * 2),
          v = azar(12, 28) * s;
        ctx.fx.particles.spawn({
          texture: tex.spark || tex.glow,
          x: p.x + Math.cos(o) * 8 * s,
          y: p.y + Math.sin(o) * 5 * s - 10 * s,
          vx: Math.cos(o) * v,
          vy: -azar(28, 60) * s,
          drag: 1.6,
          life: azar(0.35, 0.55),
          scaleFrom: 0.14 * s,
          scaleTo: 0.03 * s,
          alphaFrom: 0.9,
          alphaTo: 0,
          tint: color,
          blend: `add`,
          depthScale: s
        });
      }
    } catch (e) {}
  }

  for (var [actor] of cloaks) {
    if (!activos.has(actor)) soltar(actor);
  }
}
