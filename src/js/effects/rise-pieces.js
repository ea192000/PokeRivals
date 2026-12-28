// Pieces shared by several boosts: the ring on the ground, a ready sprite and the pulse with aura
// (Rock Polish and Sharpen).
import { t as Base } from "/js/effects/boost-text.js";
import { ja as proyectar, uo as cuerpo } from "/js/rules/regions.js";
import { l as avance, o as curva } from "/js/game/curves.js";
import { s as Sprite } from "/js/engine/filter.js";
import { t as texturas } from "/js/game/textures.js";
import { t as Aura } from "/js/game/psychic-aura.js";
import { c as aroDe } from "/js/effects/beam-shared.js";

var ANILLO = 27.52;

// Scale of the pieces drawn on the body. depthScale already carries the size, so in Dynamax it is counted with the
// size from before (otherwise ×9 instead of ×3)
var pieceScale = e => e.depthScale * (e.__dinamax?.sizeAntes ?? e.sizeFactor);

function sprite(textura, tinte) {
  let s = new Sprite(textura);
  return s.anchor.set(.5), s.blendMode = `add`, s.tint = tinte, s.visible = !1, s
}

function latido(t, marcas) {
  let mejor = 0;
  for (let m of marcas) {
    let u = 1 - avance(t - m, 0, .16);
    u > mejor && (mejor = u)
  }
  return mejor
}

var Latidos = class extends Base {
  aura;
  aro;
  brillo;
  estilo;
  host;
  corto = -1;
  constructor(e, t, n, r, i) {
    super(e, t, n, r), this.estilo = i, this.aura = new Aura(void 0, i.aura);
    let o = t.container.parent ?? e.fx.world,
      s = texturas();
    this.aro = aroDe(s.ring, i.aro), this.brillo = aroDe(s.glow, i.destello), o.addChild(this.aura.mesh, this.aro, this.brillo)
  }
  draw() {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let e = this.caster;
    if (!e.isAlive) {
      this.aura.hide(), this.aro.visible = !1, this.brillo.visible = !1;
      return
    }
    let t = latido(this.t, this.estilo.marcas) * (this.aborted ? 0 : 1);
    e.setSquash(1 + (this.estilo.ancho - 1) * t, 1 + (this.estilo.alto - 1) * t);
    let n = e.spriteScreenCenter,
      r = e.renderScale,
      i = this.apagado();
    this.aura.draw({
      cx: n.x,
      cy: n.y,
      scaleX: r.x,
      scaleY: r.y,
      texture: e.currentTexture,
      time: this.t,
      power: (.25 + .4 * this.windup + .7 * t) * (this.applied ? 1.35 : 1),
      alpha: .9 * i
    }), this.aura.mesh.zIndex = e.container.zIndex + .001, this.dibujarAro(e), this.dibujarBrillo(e)
  }
  onApply() {
    this.caster.flashTint(this.estilo.destello, .14);
    let e = this.caster.spriteScreenCenter,
      t = this.caster.depthScale,
      n = texturas();
    this.ctx.fx.particles.burst(this.estilo.chispas, r => {
      let i = r / this.estilo.chispas * Math.PI * 2;
      return {
        texture: n.spark,
        x: e.x,
        y: e.y,
        vx: Math.cos(i) * 80 * t,
        vy: Math.sin(i) * 36 * t - 20 * t,
        drag: 2,
        life: .45,
        scaleFrom: .16 * t,
        scaleTo: .03 * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: this.estilo.motas[r % this.estilo.motas.length],
        blend: `add`,
        depthScale: t
      }
    })
  }
  onAbort() {
    this.caster.setSquash(1, 1)
  }
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .4
  }
  dispose() {
    this.aura.destroy(), this.aro.destroy(), this.brillo.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : this.applied ? 1 - avance(this.sinceApply, .05, .4) : 1
  }
  dibujarAro(e) {
    let t = this.applied ? this.sinceApply / .34 : -1;
    if (this.aro.visible = t >= 0 && t < 1, !this.aro.visible) return;
    let n = curva(t),
      r = cuerpo.bodyRadius * e.sizeFactor * (this.estilo.cierra ? 2.2 - 1.2 * n : 1.1 + 1.6 * n),
      i = this.ctx.fx.camX,
      a = proyectar(e.x, e.z, i),
      o = proyectar(e.x, e.z + r, i),
      s = r * a.scale;
    this.aro.position.set(a.sx, e.spriteScreenCenter.y), this.aro.scale.set(s / ANILLO, Math.max(s * .28, Math.abs(a.sy - o.sy)) / ANILLO), this.aro.alpha = .85 * (1 - t), this.aro.zIndex = e.container.zIndex + .002
  }
  dibujarBrillo(e) {
    let t = this.applied ? this.sinceApply / .28 : -1;
    if (this.brillo.visible = t >= 0 && t < 1, !this.brillo.visible) return;
    let n = e.spriteScreenCenter;
    this.brillo.position.set(n.x, n.y), this.brillo.scale.set(52 * pieceScale(e) * (1 + .8 * curva(t)) / 64), this.brillo.alpha = .9 * (1 - t), this.brillo.zIndex = e.container.zIndex + .003
  }
};

export { ANILLO, sprite, Latidos, pieceScale };
