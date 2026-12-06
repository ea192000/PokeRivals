import { s as base } from "/js/rules/rules.js";
import { t as cura } from "/js/effects/self-heal.js";
import {
  D as punto,
  vt as eventos,
  wn as tiempos
} from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { w as texturaDe } from "/js/engine/canvas-pool.js";
import { s as Sprite } from "/js/engine/filter.js";

// Egg split into two halves. It does not use a shader: the black box was
// that drawing when the shader failed to compile.
var COLOR_CURA = 16775880;
var HUEVO = 0.85;
var REGLAS = {
  id: "soft-boiled",
  rules: {
    familia: "curacion",
    cooldown: 30,
    ppArena: 4,
    curar: .5,
    apoyo: true,
    objetivo: "propio"
  },
  roles: ["sosten"]
};

var mitades = null;

// Smooth egg like the other attack effects: narrow end up, zigzag crack across the middle
var HUEVO_ANCHO = 96;
var HUEVO_ALTO = 124;
var CENTRO = { x: 48, y: 64 };

function contornoHuevo(ctx) {
  ctx.beginPath();
  for (var i = 0; i <= 64; i++) {
    var a = -Math.PI / 2 + (i / 64) * Math.PI * 2,
      s = Math.sin(a);
    // Wider near the bottom (s > 0), narrower near the top
    var x = CENTRO.x + 38 * Math.cos(a) * (1 + 0.14 * s),
      y = CENTRO.y + 56 * s;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function zigzag(ctx) {
  ctx.moveTo(0, CENTRO.y);
  for (var x = 0, k = 0; x <= HUEVO_ANCHO; x += 12, k++) ctx.lineTo(x, CENTRO.y + (k % 2 ? 7 : -5));
}

function pintarHuevo(ctx, quedarseArriba) {
  ctx.clearRect(0, 0, HUEVO_ANCHO, HUEVO_ALTO);
  ctx.save();
  // Keep only one side of the crack
  ctx.beginPath();
  zigzag(ctx);
  ctx.lineTo(HUEVO_ANCHO, quedarseArriba ? 0 : HUEVO_ALTO);
  ctx.lineTo(0, quedarseArriba ? 0 : HUEVO_ALTO);
  ctx.closePath();
  ctx.clip();
  contornoHuevo(ctx);
  var tinta = ctx.createRadialGradient(38, 40, 6, 48, 64, 70);
  tinta.addColorStop(0, "#fffdf6");
  tinta.addColorStop(0.55, "#f6e8cc");
  tinta.addColorStop(1, "#d6b77e");
  ctx.fillStyle = tinta;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(150,112,60,0.75)";
  ctx.stroke();
  ctx.save();
  contornoHuevo(ctx);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.ellipse(34, 34, 7, 15, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Broken edge along the crack
  ctx.save();
  contornoHuevo(ctx);
  ctx.clip();
  ctx.beginPath();
  zigzag(ctx);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(150,112,60,0.8)";
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function cargarMitades() {
  if (mitades) return mitades;
  function una(arriba) {
    var lienzo = document.createElement("canvas");
    lienzo.width = HUEVO_ANCHO;
    lienzo.height = HUEVO_ALTO;
    pintarHuevo(lienzo.getContext("2d"), arriba);
    var tex = texturaDe.from(lienzo);
    tex.source.scaleMode = "linear";
    return tex;
  }
  mitades = { arriba: una(true), abajo: una(false) };
  return mitades;
}

function paso(t, desde, hasta) {
  if (hasta <= desde) return t >= hasta ? 1 : 0;
  var x = Math.max(0, Math.min(1, (t - desde) / (hasta - desde)));
  return x * x * (3 - 2 * x);
}

function spriteDe(textura) {
  var s = new Sprite(textura);
  s.anchor.set(0.5);
  s.visible = false;
  return s;
}

var Dibujo = class {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.caster = regla.caster;
    this.solto = false;
    var tex = cargarMitades();
    this.arriba = spriteDe(tex.arriba);
    this.abajo = spriteDe(tex.abajo);
    // Light that bursts out between the halves when the egg opens
    this.luz = spriteDe(texturas().glow);
    this.luz.blendMode = "add";
    this.luz.tint = COLOR_CURA;
    ctx.fx.world.addChild(this.luz, this.arriba, this.abajo);
    this.caster.playOnce("Charge", "Pose", "Attack");
    this.oyente = eventos(ctx).escuchar(e => this.alFase(e));
  }
  update() {
    if (!this.caster.isAlive || this.caster.isRetired) return true;
    var t = this.regla.t;
    var lugar = this.lugar();
    var aparece = paso(t, 0, 0.1);
    var abre = paso(t, 0.12, 0.22);
    var seVa = 1 - paso(t, tiempos.quieto - 0.22, tiempos.quieto + 0.05);
    var alpha = aparece * seVa;
    // Egg height as a share of the Pokémon's height (was 0.42: too small next to the other cures)
    var alto = lugar.alto * HUEVO;
    var ancho = alto * (HUEVO_ANCHO / HUEVO_ALTO);
    var separa = abre * alto * 0.38;
    this.poner(this.arriba, lugar.x, lugar.y - separa, ancho, alto, alpha);
    this.poner(this.abajo, lugar.x, lugar.y + separa, ancho, alto, alpha);
    var brillo = paso(t, 0.12, 0.2) * (1 - paso(t, 0.24, 0.6));
    this.poner(this.luz, lugar.x, lugar.y, alto * (0.6 + 1.4 * paso(t, 0.12, 0.45)), alto * (0.6 + 1.4 * paso(t, 0.12, 0.45)), brillo * seVa);
    if (abre > 0.5) this.chispa();
    return this.regla.terminada;
  }
  poner(sprite, x, y, ancho, alto, alpha) {
    sprite.visible = alpha > 0.02;
    sprite.position.set(x, y);
    sprite.width = ancho;
    sprite.height = alto;
    sprite.alpha = alpha;
  }
  destroy() {
    this.oyente();
    this.arriba.destroy();
    this.abajo.destroy();
    this.luz.destroy();
  }
  alFase(e) {
    if (e.tipo !== "fase" || e.proceso !== this.regla.id || e.nombre !== "cura") return;
    var cuanto = e.dano ?? 0;
    this.caster.flashTint(COLOR_CURA, 0.2);
    this.caster.reproject();
    if (cuanto > 0) this.ctx.fx.floatingText(punto(this.caster), "+" + cuanto, COLOR_CURA, this.caster.depthScale * 1.15);
    this.chispa();
  }
  lugar() {
    var pies = this.caster.feetScreenPoint;
    var escala = this.caster.depthScale;
    var alto = Math.max(28 * escala, (this.caster.data.altoPx ?? 24) * Math.abs(this.caster.renderScale.y));
    return {
      x: pies.x,
      y: pies.y - alto * 1.3,
      alto: alto,
      s: escala
    };
  }
  chispa() {
    if (this.solto) return;
    this.solto = true;
    var tex = texturas();
    var lugar = this.lugar();
    this.ctx.fx.particles.burst(16, function (n) {
      var ang = -Math.PI / 2 + (n / 15 - 0.5) * Math.PI * 1.4;
      var v = (70 + Math.random() * 50) * lugar.s;
      return {
        texture: tex.glow,
        x: lugar.x,
        y: lugar.y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v,
        drag: 1.1,
        life: 0.35 + Math.random() * 0.2,
        scaleFrom: 0.08 * lugar.s,
        scaleTo: 0.02 * lugar.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLOR_CURA,
        depthScale: lugar.s
      };
    });
  }
};

export default { ...REGLAS, ...base, ...cura(Dibujo) };
