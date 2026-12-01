import { s as base } from "./reglas-BWspsJum.js";
import { t as cura } from "./curaPropia-D-bkY6q1.js";
import {
  D as punto,
  vt as eventos,
  wn as tiempos
} from "./curvas-BnplgdOw.js";
import { t as texturas } from "./textures-wxjVGPkd.js";
import { w as texturaDe } from "./CanvasPool-CTz6W2rm.js";
import { s as Sprite } from "./Filter-DcApWjwm.js";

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

function pintarHuevo(ctx, quedarseArriba) {
  ctx.clearRect(0, 0, 64, 80);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.bezierCurveTo(58, 20, 56, 46, 32, 74);
  ctx.bezierCurveTo(8, 46, 6, 20, 32, 6);
  ctx.closePath();
  var tinta = ctx.createLinearGradient(0, 0, 0, 80);
  tinta.addColorStop(0, "#fff6e4");
  tinta.addColorStop(0.45, "#f3e2c4");
  tinta.addColorStop(1, "#e2c48a");
  ctx.fillStyle = tinta;
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.ellipse(26, 28, 8, 14, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.clearRect(0, quedarseArriba ? 40 : 0, 64, 40);
}

function cargarMitades() {
  if (mitades) return mitades;
  function una(arriba) {
    var lienzo = document.createElement("canvas");
    lienzo.width = 64;
    lienzo.height = 80;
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
    ctx.fx.world.addChild(this.arriba, this.abajo);
    this.caster.playOnce("Charge", "Pose", "Attack");
    this.oyente = eventos(ctx).escuchar(e => this.alFase(e));
  }
  update() {
    if (!this.caster.isAlive || this.caster.isRetired) return true;
    var t = this.regla.t;
    var lugar = this.lugar();
    var aparece = paso(t, 0, 0.12);
    var abre = paso(t, 0.16, 0.42);
    var seVa = 1 - paso(t, tiempos.quieto - 0.22, tiempos.quieto + 0.05);
    var alpha = aparece * seVa;
    // Egg height as a share of the Pokémon's height (was 0.42: too small next to the other cures)
    var alto = lugar.alto * HUEVO;
    var ancho = alto * (64 / 80);
    var separa = abre * alto * 0.38;
    this.poner(this.arriba, lugar.x, lugar.y - separa, ancho, alto, alpha);
    this.poner(this.abajo, lugar.x, lugar.y + separa, ancho, alto, alpha);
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
