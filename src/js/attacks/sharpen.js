import {
  e1_sharp as reglas
} from "/js/rules/regions.js";
import {
  w as subida
} from "/js/rules/rules.js";
import {
  n as armar
} from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import {
  l as avance
} from "/js/game/curves.js";
import {
  s as Sprite
} from "/js/engine/filter.js";
import {
  t as texturas
} from "/js/game/textures.js";
import {
  w as Textura
} from "/js/engine/canvas-pool.js";

// Slash blade: thin, pointed at both ends and slightly curved, with the edge lighter
function texturaHoja() {
  if (texturaHoja.lista) return texturaHoja.lista;
  let e = document.createElement(`canvas`);
  e.width = 96, e.height = 24;
  let t = e.getContext(`2d`);
  t.fillStyle = `#c8d0da`, t.beginPath(), t.moveTo(2, 14), t.quadraticCurveTo(48, 0, 94, 12), t.quadraticCurveTo(48, 12, 2, 14), t.fill();
  t.fillStyle = `#fff`, t.beginPath(), t.moveTo(6, 13), t.quadraticCurveTo(48, 3, 90, 12), t.quadraticCurveTo(48, 8, 6, 13), t.fill();
  texturaHoja.lista = Textura.from(e);
  return texturaHoja.lista
}

var azar = (a, b) => a + Math.random() * (b - a);
var CHISPAS = [16777215, 16774848, 15132390];
// Rubs per second and how far each blade slides over the other (times its length)
var FROTA = 2.6,
  DESLIZA = .2;

var Afilar = class extends Base {
  hojas = [];
  brillo;
  corto = -1;
  accChispa = 0;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let host = t.container.parent ?? e.fx.world;
    for (let k = 0; k < 2; k++) {
      let s = new Sprite(texturaHoja());
      s.anchor.set(.5, .5), s.blendMode = `normal`, s.visible = !1, host.addChild(s), this.hojas.push(s)
    }
    this.brillo = new Sprite(texturas().glow), this.brillo.anchor.set(.5), this.brillo.blendMode = `add`, this.brillo.tint = 16777215, this.brillo.visible = !1, host.addChild(this.brillo)
  }
  draw(e) {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let t = this.caster,
      c = t.spriteScreenCenter,
      r = t.feetScreenPoint,
      s = t.depthScale,
      h = Math.max(20 * s, r.y - c.y),
      L = Math.max(26 * s, h * 1.25),
      z = t.container.zIndex,
      vivo = t.isAlive,
      entra = avance(this.t, 0, .12),
      tajo = this.applied ? avance(this.sinceApply, 0, .26) : 0,
      a = entra * (this.aborted ? 1 - avance(this.t - this.corto, 0, .2) : 1 - tajo),
      frota = this.applied ? 0 : Math.sin(this.t * FROTA * Math.PI * 2),
      cy = c.y - h * .15;
    this.hojas.forEach((p, k) => {
      let ang = k ? Math.PI / 4 : -Math.PI / 4,
        lado = k ? -1 : 1,
        d = lado * frota * L * DESLIZA + (this.applied ? lado * L * .25 * tajo : 0),
        largo = L * (1 + .35 * tajo);
      p.visible = vivo && a > .02, p.position.set(c.x + Math.cos(ang) * d, cy + Math.sin(ang) * d), p.rotation = ang, p.scale.set(largo / 96, (k ? -1 : 1) * 1.15 * s * (1 - .5 * tajo)), p.alpha = a, p.zIndex = z + .03
    });
    if (vivo && !this.applied && !this.aborted)
      for (this.accChispa += e * 30 * Math.abs(Math.cos(this.t * FROTA * Math.PI * 2)); this.accChispa >= 1;) --this.accChispa, this.chispa(c.x, cy, s);
    let g = this.applied ? 1 - avance(this.sinceApply, .04, .3) : 0;
    this.brillo.visible = vivo && g > .02, this.brillo.position.set(c.x, cy), this.brillo.scale.set(.5 * s * (1 + tajo)), this.brillo.alpha = g, this.brillo.zIndex = z + .031
  }
  chispa(x, y, s) {
    let o = azar(0, Math.PI * 2),
      v = azar(60, 140) * s;
    this.ctx.fx.particles.spawn({
      texture: texturas().spark,
      x: x + azar(-3, 3) * s,
      y: y + azar(-3, 3) * s,
      vx: Math.cos(o) * v,
      vy: Math.sin(o) * v - 20 * s,
      gravity: 260 * s,
      drag: 1.4,
      life: azar(.14, .26),
      scaleFrom: .12 * s,
      scaleTo: .02 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: CHISPAS[Math.floor(Math.random() * CHISPAS.length)],
      blend: `add`,
      depthScale: s
    })
  }
  onApply() {
    let c = this.caster.spriteScreenCenter,
      s = this.caster.depthScale;
    for (let k = 0; k < 14; k++) this.chispa(c.x, c.y, s);
    this.caster.flashTint(16777215, .1)
  }
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .34
  }
  dispose() {
    for (let e of this.hojas) e.destroy();
    this.brillo.destroy()
  }
};

function afilar(e, t, n, r) {
  return new Afilar(e, t, n, r)
}

var r = {
  ...reglas,
  ...subida,
  ...armar((a, b, c, d) => afilar(a, b, c, d))
};
export {
  r as
  default
};
