import { e4_dteam as reglas } from "/js/rules/regions.js";
import { yt as emitir } from "/js/game/curves.js";
import { s as Sprite } from "/js/engine/filter.js";
import { u as indicadorPropio } from "/js/game/indicator-shapes.js";

// Double Team: the dodge is ready again instantly. Two afterimages split apart and are erased.
var DURA = .45,
  ABRE = 22;

class Reflejos {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.host = caster.container.parent ?? ctx.fx.world;
    this.copias = [-1, 1].map(lado => {
      let s = new Sprite(caster.currentTexture);
      return s.anchor.set(.5), s.tint = 12112383, s.alpha = 0, this.host.addChild(s), { s, lado };
    });
  }
  update(dt) {
    this.t += dt;
    let c = this.caster,
      k = Math.min(1, this.t / DURA);
    if (!c.isAlive || c.isRetired || k >= 1) return !0;
    let p = c.spriteScreenCenter,
      esc = c.renderScale,
      ds = c.depthScale ?? 1;
    for (let { s, lado } of this.copias) {
      s.texture = c.currentTexture;
      s.position.set(p.x + lado * ABRE * ds * Math.sin(k * Math.PI * .5), p.y);
      s.scale.set(esc.x, esc.y);
      s.alpha = .55 * (1 - k);
      s.zIndex = c.container.zIndex - .001;
    }
    return !1;
  }
  destroy() {
    for (let { s } of this.copias) s.destroy();
  }
}

var d = {
  ...reglas,
  cast(e, t) {
    t.dashCooldownLeft = 0, t.drawBars?.();
    emitir(e, { tipo: `fase`, quien: t, movimiento: `double-team`, nombre: `reflejo`, t: 0 });
    e.fx.add(new Reflejos(e, t));
    return !0
  },
  bot: {
    wants: (e, { self: t }) => (t.dashCooldownLeft ?? 0) > 2
  },
  indicator: indicadorPropio(1.5, e => (e.caster.dashCooldownLeft ?? 0) > 0)
};
export { d as default };
