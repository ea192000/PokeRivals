import { e1_acid as reglas } from "/js/rules/regions.js";
import { w as subida } from "/js/rules/rules.js";
import { n as armar } from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import { l as avance, o as curva } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { sprite } from "/js/effects/rise-pieces.js";

var Acido = class extends Base {
  bola;
  charco;
  brillo;
  corto = -1;
  burbujas = 0;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let i = texturas();
    this.charco = sprite(i.disc, 5904538), this.charco.blendMode = `normal`, this.brillo = sprite(i.disc, 10289485), this.bola = sprite(i.drop, 13073919), e.fx.floor.addChild(this.charco, this.brillo), e.fx.world.addChild(this.bola)
  }
  draw(e) {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let t = this.caster;
    if (!t.isAlive) {
      this.bola.visible = !1, this.charco.visible = !1, this.brillo.visible = !1;
      return
    }
    let n = this.applied ? 1 : curva(this.windup),
      r = this.apagado(),
      i = t.spriteScreenCenter,
      a = t.feetScreenPoint,
      o = t.depthScale * t.sizeFactor,
      s = 1 - n,
      c = 78 * o * (.35 + .65 * n);
    this.charco.visible = n > .05 && r > .02, this.charco.position.set(a.x, a.y), this.charco.scale.set(c / 128, c * .36 / 128), this.charco.alpha = .92 * Math.min(1, n * 1.4) * r, this.brillo.visible = this.charco.visible, this.brillo.position.set(a.x, a.y - 2 * o), this.brillo.scale.set(c * .62 / 128, c * .2 / 128), this.brillo.alpha = .55 * n * r, this.bola.visible = s > .05 && r > .02, this.bola.position.set(i.x, i.y + (a.y - i.y) * curva(n)), this.bola.scale.set((.28 + .55 * n) * o, (.42 * s + .06) * o), this.bola.alpha = s * r, this.burbujas += e * (8 + 14 * n);
    let l = texturas();
    for (; this.burbujas >= 1 && !this.aborted && n > .15;) {
      this.burbujas -= 1;
      let e = (Math.random() - .5) * c * .8;
      this.ctx.fx.particles.spawn({
        texture: l.disc,
        x: a.x + e,
        y: a.y - 3 * o,
        vy: -(28 + Math.random() * 36) * o,
        drag: .8,
        life: .45 + Math.random() * .25,
        scaleFrom: (.12 + Math.random() * .1) * o,
        scaleTo: .02 * o,
        alphaFrom: .9,
        alphaTo: 0,
        tint: Math.random() < .5 ? 14715647 : 13073919,
        blend: `normal`,
        depthScale: o
      })
    }
  }
  onApply() {}
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .45
  }
  dispose() {
    this.bola.destroy(), this.charco.destroy(), this.brillo.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : this.applied ? 1 - avance(this.sinceApply, .08, .5) : 1
  }
};

function acido(e, t, n, r) {
  return new Acido(e, t, n, r)
}

var r = { ...reglas, ...subida, ...armar((a, b, c, d) => acido(a, b, c, d)) };
export { r as default };
