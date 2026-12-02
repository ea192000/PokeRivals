import { e5_thrash as reglas } from "/js/rules/regions.js";
import { vt as eventos } from "/js/game/curves.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import enfado from "/js/attacks/outrage.js";

// Thrash: Outrage's engine (chases, 3 hits and 1 s of confusion at the end), with less reach.
// Without the dragon-ray aura: a red glow (condition in outrage-*.js) and the anger
// mark above the head while chasing.
var ROJO = 15023914, BORDE = 8388608;

function marca(g, x, y, s, alfa) {
  // Four curved corners facing each other, like the anime's anger mark
  for (let [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    let cx = x + dx * 3.2 * s,
      cy = y + dy * 3.2 * s;
    g.moveTo(cx + dx * 3.6 * s, cy).quadraticCurveTo(cx, cy, cx, cy + dy * 3.6 * s).stroke({ width: 2.6 * s, color: BORDE, alpha: alfa });
    g.moveTo(cx + dx * 3.6 * s, cy).quadraticCurveTo(cx, cy, cx, cy + dy * 3.6 * s).stroke({ width: 1.5 * s, color: ROJO, alpha: alfa });
  }
}

class Enojo {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.g = new Lienzo();
    (caster.container.parent ?? ctx.fx.world).addChild(this.g);
    this.soltar = eventos(ctx).escuchar(e => {
      e.tipo === `fase` && e.quien === caster && e.movimiento === `thrash` && (e.nombre === `fin` || e.nombre === `ahogo`) && (this.fin = !0);
    });
  }
  update(dt) {
    this.t += dt;
    let c = this.caster,
      g = this.g;
    if (g.clear(), this.fin || this.t > 4 || !c.isAlive) return !0;
    let s = c.depthScale ?? 1,
      tex = c.currentTexture,
      alto = (tex?.frame?.height ?? tex?.height ?? 40) * Math.abs(c.renderScale?.y ?? 1),
      cima = c.spriteScreenCenter.y - alto / 2,
      lado = (c.renderScale?.x ?? 1) < 0 ? -1 : 1,
      latido = 1 + .15 * Math.abs(Math.sin(this.t * 9));
    marca(g, c.feetScreenPoint.x + lado * 10 * s, Math.min(cima, c.feetScreenPoint.y - 20 * s) - 4 * s, s * latido, Math.min(1, this.t / .1));
    g.zIndex = c.container.zIndex + .02;
    return !1;
  }
  destroy() {
    this.soltar?.(), this.g.destroy();
  }
}

var d = {
  ...enfado,
  ...reglas,
  cast(e, t, n, r) {
    let ok = enfado.cast(e, t, n, r);
    return ok && e.fx.add(new Enojo(e, t)), ok
  }
};
export { d as default };
