import { e2_splash as reglas } from "regiones-Cx0SmwiM.js";
import { gt as lista } from "curvas-BnplgdOw.js";
import { t as texturas } from "textures-wxjVGPkd.js";

// A little hop in place with drops at the sides. It does not hit.
class Salto {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.suelto = !1;
    caster.lockControl(!0);
    caster.playHold(`Attack`, .3);
    this.gotas();
  }
  update(e) {
    this.t += e;
    let t = Math.min(1, this.t / .32);
    this.caster.altura = Math.sin(t * Math.PI) * 8 * (this.caster.depthScale || 1);
    if (this.t < .36) return !1;
    this.soltar();
    return !0;
  }
  destroy() {
    this.soltar();
  }
  gotas() {
    let e = this.ctx.fx,
      t = this.caster.feetScreenPoint;
    if (!e?.particles || !t) return;
    let n = texturas(),
      r = this.caster.depthScale || 1;
    for (let i = 0; i < 10; i++) {
      let a = i / 10 * Math.PI * 2,
        o = (70 + Math.random() * 40) * r;
      e.particles.spawn({
        texture: n.drop || n.disc,
        x: t.x,
        y: t.y,
        vx: Math.cos(a) * o,
        vy: Math.sin(a) * o * .35 - 30 * r,
        gravity: 460 * r,
        drag: 1.2,
        life: .4,
        scaleFrom: .07 * r,
        scaleTo: .02 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: 6737151,
        depthScale: r
      })
    }
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = !0;
    this.caster.altura = 0, this.caster.isAlive && (this.caster.lockControl(!1), this.caster.play(`Idle`, !0));
  }
}

var r = {
  ...reglas,
  cast(e, t) {
    return lista(e).add(new Salto(e, t)), !0
  },
  indicator: {
    draw() {},
    wouldHit: () => !1
  },
  bot: {
    wants: () => !1
  }
};
export { r as default };
