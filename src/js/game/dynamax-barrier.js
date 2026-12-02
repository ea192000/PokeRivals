import { a as fromGl, w as pool } from "/js/engine/canvas-pool.js";
import { ja as aPantalla } from "/js/rules/regions.js";
import {
  D as anclaTexto,
  a as suavizar,
  gt as lista,
  ht as nuevoId,
  l as avance,
  rt as bajar,
  st as registrar,
  vt as eventos,
  yt as emitir
} from "/js/game/curves.js";
import { _ as Geo, d as vert, g as Mesh, t as texturas, u as noiseSrc } from "/js/game/textures.js";
import { t as textosCombate } from "/js/game/battle-events.js";

// Dynamax Barrier while you cast a status attack: same shell as Protect
// (blocks via Sr/Cr, with VFX and the "blocked" banner), but without locking the control
// (the status attack already has it) and without Protect's 0.5 s cap.

var PAD = 1.5;
var FRAG = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uAlpha;
uniform float uHit;
uniform vec2 uHitDir;
uniform vec4 uColor;

const vec3 CORE = vec3(1.0, 1.0, 0.97);
const vec3 MINT = vec3(0.62, 1.0, 0.84);
const vec3 TEAL = vec3(0.24, 0.86, 0.74);
const vec3 FLASH = vec3(1.0, 0.98, 0.86);

${noiseSrc}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.03 + vec2(5.1, 2.3)) + 0.15 * noise(p * 4.11 + vec2(1.7, 8.2));
}

void main() {
  vec2 uv = vUV;
  float t = uTime;
  float r = length(uv);
  float pw = clamp(uPower, 0.0, 1.0);
  float ang = atan(uv.y, uv.x);
  float wob = (noise(vec2(ang * 2.0 + t * 1.5, t * 0.7 + uSeed)) - 0.5) * 0.06;
  float rr = r + wob;
  float shell = smoothstep(0.35, 1.0, rr) * (1.0 - smoothstep(0.96, 1.08, rr));
  float fres = pow(clamp(rr, 0.0, 1.0), 2.2) * (1.0 - smoothstep(0.96, 1.08, rr));
  vec2 sph = uv / sqrt(max(1.0 - min(r * r, 0.98), 0.04));
  float vein = smoothstep(0.58, 0.82, fbm(sph * 1.6 + vec2(t * 0.6, -t * 0.9) + uSeed));
  float sparkle = smoothstep(0.86, 0.96, noise(sph * 5.0 + vec2(-t * 1.3, t * 0.8) + uSeed * 2.0));
  float inside = 1.0 - smoothstep(0.98, 1.06, rr);
  vec2 p0 = uHitDir * 0.92;
  float dHit = distance(uv, p0);
  float flash = exp(-dHit * dHit * 9.0) * uHit * inside;
  float wave = exp(-pow((dHit - (1.0 - uHit) * 1.7) * 5.0, 2.0)) * uHit * shell;

  float a = inside * (0.16 + 0.85 * fres + 0.5 * vein * (0.4 + 0.6 * shell) + 0.4 * sparkle * shell) * pw;
  a += wave * 0.7 + flash * 0.9;
  vec3 col = mix(TEAL, MINT, clamp(0.3 + 0.7 * shell + 0.4 * vein, 0.0, 1.0));
  col = mix(col, CORE, clamp(sparkle * 0.8 + fres * 0.35 + wave * 0.8, 0.0, 1.0));
  col = mix(col, FLASH, clamp(flash * 1.3, 0.0, 1.0));
  float halo = (1.0 - inside) * exp(-max(rr - 1.0, 0.0) * 7.0) * (1.0 - smoothstep(1.2, 1.45, r)) * (0.45 * pw + 0.6 * uHit);
  vec3 rgb = col * clamp(a, 0.0, 1.0) + MINT * halo;
  float alpha = clamp(a + halo * 0.8, 0.0, 1.0);
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`;

var COLORES = { mint: 10485718, teal: 4053949, white: 16777215, flash: 16776160, text: 12124134 };
var TAM = { porAlto: .72, minimo: 26, alto: 1.06 };
var HIT_S = .32;
var ALZA = .08;
var CAE = .2;
var CARTEL_CADA = .3;

class Escudo {
  constructor(seed = Math.random() * 50) {
    this.geometry = new Geo({
      positions: new Float32Array(8),
      uvs: new Float32Array([-1.5, -1.5, PAD, -1.5, PAD, PAD, -1.5, PAD]),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    });
    this.shader = fromGl.from({
      gl: { vertex: vert, fragment: FRAG, name: `dinamax-barrera` },
      resources: {
        shieldUniforms: {
          uTime: { value: 0, type: `f32` },
          uSeed: { value: seed, type: `f32` },
          uPower: { value: 0, type: `f32` },
          uAlpha: { value: 1, type: `f32` },
          uHit: { value: 0, type: `f32` },
          uHitDir: { value: new Float32Array([1, 0]), type: `vec2<f32>` }
        }
      }
    });
    this.u = this.shader.resources.shieldUniforms.uniforms;
    this.mesh = new Mesh({ geometry: this.geometry, shader: this.shader, texture: pool.WHITE });
    this.mesh.visible = false;
  }
  draw(e) {
    let ok = e.alpha > .002 && e.rx > .5 && e.ry > .5;
    if (this.mesh.visible = ok, !ok) return;
    let n = e.cx - e.rx * PAD, r = e.cx + e.rx * PAD, i = e.cy - e.ry * PAD, a = e.cy + e.ry * PAD;
    this.geometry.positions = new Float32Array([n, i, r, i, r, a, n, a]);
    this.u.uTime = e.time;
    this.u.uPower = e.power;
    this.u.uAlpha = e.alpha;
    this.u.uHit = Math.max(0, Math.min(1, e.hit));
    this.u.uHitDir.set([e.hitX, e.hitY]);
  }
  hide() { this.mesh.visible = false; }
  destroy() {
    if (!this.mesh.destroyed) this.mesh.destroy();
    this.geometry.destroy(true);
    this.shader.destroy();
  }
}

function esDano(move) {
  if (!move) return false;
  if (move.poder > 0 || (move.danoFijo != null && move.danoFijo !== 0)) return true;
  var f = window.__PR_FICHAS && move.id && window.__PR_FICHAS[move.id];
  return !!(f && (f.poder > 0 || f.danoFijo));
}

class BarreraDinamax {
  constructor(ctx, caster) {
    this.id = nuevoId();
    this.ctx = ctx;
    this.caster = caster;
    this.moveId = caster.__dinamaxMove && caster.__dinamaxMove.id;
    this.t = 0;
    this.hit = 0;
    this.hitDir = { x: 0, y: -1 };
    this.lastText = -1;
    this.fin = false;
    this.cayendo = false;
    this.caeT = 0;
    this.bubble = new Escudo();
    ctx.fx.world.addChild(this.bubble.mesh);
    registrar(caster, this);
    caster.flashTint && caster.flashTint(COLORES.mint, .18);
    this.emitOpen();
    this.soltarOyente = eventos(ctx).escuchar(e => this.alFase(e));
  }
  get terminada() { return this.fin; }
  update(dt) {
    this.t += dt;
    this.hit = Math.max(0, this.hit - dt / HIT_S);
    let c = this.caster;
    if (!c || !c.isAlive || c.isRetired || !c.__dinamax) return this.terminar();
    // Stays on while you cast a status attack (not damage)
    let sigue = c.isLocked && c.lockIsAttack && c.__dinamaxMove && !esDano(c.__dinamaxMove);
    if (!sigue && !this.cayendo) {
      this.cayendo = true;
      this.caeT = 0;
      bajar(c, this);
    }
    if (this.cayendo) {
      this.caeT += dt;
      let alfa = 1 - avance(this.caeT, 0, CAE);
      this.draw(1, alfa);
      if (this.caeT >= CAE) return this.terminar();
      return false;
    }
    if (c.__dinamaxMove) this.moveId = c.__dinamaxMove.id;
    let power = suavizar(avance(this.t, 0, ALZA));
    this.draw(power * 1.05, 1);
    return false;
  }
  destroy() {
    this.soltarOyente && this.soltarOyente();
    bajar(this.caster, this);
    if (this.caster && this.caster.__dinamaxBarrera === this) this.caster.__dinamaxBarrera = null;
    this.bubble.destroy();
  }
  bloquear(en) {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.moveId,
      proceso: this.id,
      nombre: `bloquea`,
      t: this.t,
      en
    });
  }
  alFase(e) {
    if (e.tipo === `fase` && e.proceso === this.id && e.nombre === `bloquea` && e.en) this.parry(e.en);
  }
  parry(en) {
    let t = this.center(),
      p = aPantalla(en.x, en.z, this.ctx.fx.camX),
      i = p.sx - t.x,
      s = p.sy - 20 * t.s - t.y,
      c = Math.hypot(i, s);
    if (c < 1) { i = 0; s = 1; } else { i /= c; s /= c; }
    this.hitDir = { x: i, y: s };
    this.hit = 1;
    this.ctx.fx.shake(2.5, .1);
    this.emitParry(t.x + i * t.rx * .92, t.y + s * t.ry * .92, i, s, t.s);
    if (this.lastText < 0 || this.t - this.lastText >= CARTEL_CADA) {
      this.lastText = this.t;
      this.caster.reproject && this.caster.reproject();
      this.ctx.fx.floatingText(anclaTexto(this.caster), textosCombate().bloqueado, COLORES.text, this.caster.depthScale);
    }
  }
  center() {
    let e = this.caster.bodyScreenPoint,
      t = this.caster.depthScale,
      n = (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y),
      r = Math.max(TAM.minimo * t, n * TAM.porAlto);
    return { x: e.x, y: e.y, rx: r, ry: r * TAM.alto, s: t };
  }
  draw(power, alpha) {
    let n = this.center();
    this.bubble.draw({
      cx: n.x, cy: n.y,
      rx: n.rx * power, ry: n.ry * power,
      time: this.t, power: Math.min(1, power), alpha,
      hit: this.hit, hitX: this.hitDir.x, hitY: this.hitDir.y
    });
  }
  emitOpen() {
    let e = texturas(), t = this.center();
    this.ctx.fx.particles.spawn({
      texture: e.glow, x: t.x, y: t.y, life: .22,
      scaleFrom: .6 * t.s, scaleTo: 1.6 * t.s, alphaFrom: .7, alphaTo: 0,
      tint: COLORES.mint, depthScale: t.s
    });
    this.ctx.fx.particles.burst(14, n => {
      let r = n / 14 * Math.PI * 2 + Math.random() * .3,
        i = t.rx / .18 * (.8 + Math.random() * .3);
      return {
        texture: e.spark, x: t.x, y: t.y,
        vx: Math.cos(r) * i, vy: Math.sin(r) * i * (t.ry / t.rx),
        drag: 9, life: .2 + Math.random() * .08,
        scaleFrom: .32 * t.s, scaleTo: .08 * t.s, alphaFrom: .9, alphaTo: 0,
        tint: Math.random() < .5 ? COLORES.mint : COLORES.white, depthScale: t.s
      };
    });
  }
  emitParry(e, t, n, r, i) {
    let a = texturas();
    this.ctx.fx.particles.spawn({
      texture: a.glow, x: e, y: t, life: .16,
      scaleFrom: .9 * i, scaleTo: 1.8 * i, alphaFrom: .95, alphaTo: 0,
      tint: COLORES.flash, depthScale: i
    });
    this.ctx.fx.particles.spawn({
      texture: a.ring, x: e, y: t, life: .22,
      scaleFrom: .2 * i, scaleTo: .9 * i, alphaFrom: .7, alphaTo: 0,
      tint: COLORES.mint, depthScale: i
    });
    this.ctx.fx.particles.burst(12, () => {
      let o = Math.atan2(r, n) + (Math.random() - .5) * 2.2,
        s = (260 + Math.random() * 220) * i;
      return {
        texture: a.spark, x: e, y: t,
        vx: Math.cos(o) * s, vy: Math.sin(o) * s,
        gravity: 240 * i, drag: 3, life: .22 + Math.random() * .12,
        scaleFrom: .38 * i, scaleTo: .08 * i, alphaFrom: 1, alphaTo: 0,
        tint: Math.random() < .5 ? COLORES.white : COLORES.mint,
        faceVelocity: true, stretch: 2.2, depthScale: i
      };
    });
  }
  terminar() {
    this.fin = true;
    this.bubble.hide();
    return true;
  }
}

export function poner(ctx, actor) {
  if (!ctx || !actor || actor.__dinamaxBarrera) return;
  let b = new BarreraDinamax(ctx, actor);
  actor.__dinamaxBarrera = b;
  lista(ctx).add(b);
}

export function quitar(actor) {
  if (!actor || !actor.__dinamaxBarrera) return;
  // The update takes care of it when it sees you are no longer casting; we force the drop
  let b = actor.__dinamaxBarrera;
  if (!b.cayendo && !b.fin) {
    b.cayendo = true;
    b.caeT = 0;
    bajar(actor, b);
  }
  actor.__dinamaxBarrera = null;
}
