import { e1_barr as reglas } from "/js/rules/regions.js";
import { w as subida } from "/js/rules/rules.js";
import { n as armar } from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import { ja as proyectar, uo as cuerpo } from "/js/rules/regions.js";
import { l as avance, o as curva } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { ANILLO, sprite } from "/js/effects/rise-pieces.js";

var Barrera = class extends Base {
  aro;
  halo;
  corto = -1;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let i = texturas(),
      a = t.container.parent ?? e.fx.world;
    this.aro = sprite(i.ring, 15532031), this.halo = sprite(i.glow, 16777215), a.addChild(this.aro), e.fx.world.addChild(this.halo)
  }
  draw() {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let e = this.caster;
    if (!e.isAlive) {
      this.aro.visible = !1, this.halo.visible = !1;
      return
    }
    let t = this.applied ? 1 : curva(this.windup),
      n = this.apagado(),
      r = e.spriteScreenCenter,
      i = cuerpo.bodyRadius * e.sizeFactor * (1.15 + .55 * t),
      a = this.ctx.fx.camX,
      o = proyectar(e.x, e.z, a),
      s = proyectar(e.x, e.z + i, a),
      c = i * o.scale;
    this.aro.visible = n > .02, this.aro.position.set(o.sx, r.y), this.aro.scale.set(c / ANILLO, Math.max(c * .34, Math.abs(o.sy - s.sy)) / ANILLO), this.aro.alpha = (.35 + .55 * t) * n, this.aro.zIndex = e.container.zIndex + .002, this.halo.visible = n > .02, this.halo.position.set(r.x, r.y), this.halo.scale.set(46 * e.depthScale * e.sizeFactor * (0.8 + .35 * t) / 64), this.halo.alpha = (.2 + .55 * t) * n, this.halo.zIndex = e.container.zIndex + .003
  }
  onApply() {
    this.caster.flashTint(16777215, .12), this.ctx.fx.flash(15532031, .06, .08)
  }
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .5
  }
  dispose() {
    this.aro.destroy(), this.halo.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : this.applied ? 1 - avance(this.sinceApply, .12, .5) : 1
  }
};

function barrera(e, t, n, r) {
  return new Barrera(e, t, n, r)
}

var r = { ...reglas, ...subida, ...armar((a, b, c, d) => barrera(a, b, c, d)) };
export { r as default };
