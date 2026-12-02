import {
  a as Shader,
  w as Texture
} from "/js/engine/canvas-pool.js";
import {
  _ as MeshGeometry,
  d as vertexSrc,
  g as Mesh,
  o as fbmSrc,
  t as texturas,
  u as noiseSrc
} from "/js/game/textures.js";

// Tera (Tera Shard / Orb): crystals in the type's color stuck to the silhouette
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
  var fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyScreenPoint || actor.spriteScreenCenter || actor.feetScreenPoint || {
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
${fbmSrc}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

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

vec2 voronoi(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float md = 8.0;
  float md2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash2(n + g);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) { md2 = md; md = d; }
      else if (d < md2) { md2 = d; }
    }
  }
  return vec2(sqrt(md), sqrt(md2));
}

void main() {
  vec2 px = vUV;
  float alphaBody = body(px);
  float borde = bordeSilueta(px, alphaBody);
  // Contorno 100% opaco del color del tipo: tapa el desfaze en el borde del sprite.
  if (borde > 0.5) {
    finalColor = vec4(uTint, 1.0);
    return;
  }

  float inside = smoothstep(0.25, 0.6, alphaBody);
  if (inside < 0.01) {
    finalColor = vec4(0.0);
    return;
  }

  vec2 p = px / max(uSize.y, 1.0) * 6.2 + vec2(uSeed * 0.13, uSeed * 0.07);
  vec2 v = voronoi(p);
  float edge = 1.0 - smoothstep(0.0, 0.065, v.y - v.x);
  float face = 1.0 - edge * 0.9;

  // Haz fino y frecuente: pow alto = banda angosta; brillo contenido (no quema el sprite).
  float sweep = sin(p.x * 2.2 - p.y * 1.4 + uTime * 3.8 + uSeed);
  float spark = pow(max(0.0, sweep), 18.0) * face;
  float micro = pow(max(0.0, 1.0 - abs(sin(p.x * 7.5 + p.y * 6.0 + uTime * 3.2))), 10.0) * face * 0.3;

  vec3 hi = mix(uTint, vec3(1.0), 0.28);
  vec3 glass = uTint * (0.58 + 0.42 * face) + hi * (edge * 0.35 + spark * 0.75 + micro * 0.4);
  float a = (0.48 * face + 0.45 * edge + 0.4 * spark + 0.18 * micro) * inside * uAlpha;
  finalColor = vec4(glass, clamp(a, 0.0, 0.9));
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
  var en = document.documentElement.lang === `en`;

  // Entry notices (queue from alEntrar passives), when the FX is already ready.
  for (var j = 0; j < lista.length; j++) {
    var act = lista[j];
    if (!act || !act.__teraAviso || !vivo(act)) continue;
    var av = act.__teraAviso;
    act.__teraAviso = null;
    avisar(ctx, act, en ? av.en : av.es, av.tipo);
  }

  for (var i = 0; i < lista.length; i++) {
    var a = lista[i];
    if (!vivo(a)) continue;
    var tipo = PC.tipoTera(a);
    if (!tipo) continue;
    activos.add(a);
    var color = COLORES[tipo] || COLORES.normal;
    var entry = cloakDe(a);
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
          alpha: 0.95,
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
