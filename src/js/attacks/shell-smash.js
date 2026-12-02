import { e1_shell as reglas } from "/js/rules/regions.js";
import { w as subida } from "/js/rules/rules.js";
import { n as armar } from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import { l as avance } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { sprite } from "/js/effects/rise-pieces.js";

var Coraza = class extends Base {
  mitadA;
  mitadB;
  corto = -1;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let i = texturas(),
      a = t.container.parent ?? e.fx.world;
    this.mitadA = sprite(i.glow, 15265791), this.mitadB = sprite(i.glow, 15265791), a.addChild(this.mitadA, this.mitadB)
  }
  draw() {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let e = this.caster;
    if (!e.isAlive) {
      this.mitadA.visible = !1, this.mitadB.visible = !1;
      return
    }
    let t = e.spriteScreenCenter,
      n = e.depthScale * e.sizeFactor,
      r = this.applied ? avance(this.sinceApply, 0, .28) : 0,
      i = this.apagado(),
      a = (this.applied ? 1 : .55 + .45 * this.windup) * (1 - r);
    this.mitadA.visible = this.mitadB.visible = i > .02 && a > .02;
    let o = 16 * n * (1 - this.windup * .25),
      s = (10 + 42 * r) * n;
    this.mitadA.position.set(t.x - s, t.y), this.mitadB.position.set(t.x + s, t.y), this.mitadA.scale.set(o / 64, 28 * n / 64), this.mitadB.scale.set(o / 64, 28 * n / 64), this.mitadA.alpha = this.mitadB.alpha = .55 * a * i, this.mitadA.zIndex = this.mitadB.zIndex = e.container.zIndex + .005
  }
  onApply() {
    this.ctx.fx.shake(3, .12), this.ctx.fx.flash(16777215, .1, .08), this.caster.flashTint(16777215, .1)
  }
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .45
  }
  dispose() {
    this.mitadA.destroy(), this.mitadB.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : 1
  }
};

function coraza(e, t, n, r) {
  return new Coraza(e, t, n, r)
}

var r = { ...reglas, ...subida, ...armar((a, b, c, d) => coraza(a, b, c, d)) };
export { r as default };
