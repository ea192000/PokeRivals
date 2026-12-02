import { e1_plot as reglas } from "/js/rules/regions.js";
import { w as subida } from "/js/rules/rules.js";
import { n as armar } from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import { l as avance } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { sprite } from "/js/effects/rise-pieces.js";

var TICKS = [0, .1333, .2667, .4];

function aguja(t) {
  let i = 0;
  for (let k = 0; k < TICKS.length; k++) t >= TICKS[k] && (i = k);
  let u = Math.min(1, Math.max(0, (t - TICKS[i]) / .07));
  return u * u * (3 - 2 * u) + i
}

var Reloj = class extends Base {
  cara;
  aro;
  marcas;
  aguja;
  corto = -1;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let i = texturas(),
      a = t.container.parent ?? e.fx.world;
    this.cara = sprite(i.disc, 1776927), this.cara.blendMode = `normal`, this.aro = sprite(i.ring, 16047326), this.aguja = sprite(i.streak, 16777215), this.aguja.anchor.set(0, .5), this.marcas = [];
    for (let e = 0; e < 12; e++) this.marcas.push(sprite(i.spark, e % 3 === 0 ? 16777215 : 16047326));
    a.addChild(this.cara, this.aro, ...this.marcas, this.aguja)
  }
  draw() {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let e = this.caster;
    if (!e.isAlive) {
      this.ocultar();
      return
    }
    let t = e.spriteScreenCenter,
      n = e.feetScreenPoint,
      r = Math.max(20 * e.depthScale, (n.y - t.y) * .34),
      i = t.y - (n.y - t.y) - r * 2.4,
      a = this.apagado(),
      o = -Math.PI / 2 + aguja(this.t) * Math.PI / 2,
      s = e.depthScale * e.sizeFactor;
    this.cara.visible = this.aro.visible = a > .02, this.cara.position.set(t.x, i), this.cara.scale.set(r * 2 / 128), this.cara.alpha = .94 * a, this.cara.zIndex = e.container.zIndex + .02, this.aro.position.set(t.x, i), this.aro.scale.set(r * 2.2 / 128), this.aro.alpha = a, this.aro.zIndex = e.container.zIndex + .021, this.marcas.forEach((n, o) => {
      let c = -Math.PI / 2 + o / 12 * Math.PI * 2,
        l = o % 3 === 0 ? .88 : .72;
      n.visible = this.cara.visible, n.position.set(t.x + Math.cos(c) * r * l, i + Math.sin(c) * r * l), n.scale.set((o % 3 === 0 ? 6 : 3.5) * s / 64), n.alpha = a, n.zIndex = e.container.zIndex + .022
    }), this.aguja.visible = a > .02, this.aguja.position.set(t.x, i), this.aguja.rotation = o, this.aguja.scale.set(r * .78 / 96, 3.4 * s / 96), this.aguja.alpha = a, this.aguja.zIndex = e.container.zIndex + .023
  }
  ocultar() {
    this.cara.visible = !1, this.aro.visible = !1, this.aguja.visible = !1;
    for (let e of this.marcas) e.visible = !1
  }
  onApply() {
    this.caster.flashTint(16047326, .12)
  }
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .4
  }
  dispose() {
    this.cara.destroy(), this.aro.destroy(), this.aguja.destroy();
    for (let e of this.marcas) e.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : this.applied ? 1 - avance(this.sinceApply, 0, .4) : 1
  }
};

function reloj(e, t, n, r) {
  return new Reloj(e, t, n, r)
}

var r = { ...reglas, ...subida, ...armar((a, b, c, d) => reloj(a, b, c, d)) };
export { r as default };
