import {
  e5_meteor as reglas
} from "/js/rules/regions.js";
import {
  vt as eventos
} from "/js/game/curves.js";
import {
  t as texturas
} from "/js/game/textures.js";
import derribo from "/js/attacks/take-down.js";

// Meteor Assault: Take Down's charge without recoil, leaving stars behind. On impact it
// stays still for a moment and confused (`meteor-assault` profile in reglas-*.js).
var COLORES = [16774010, 16766720, 16777215, 13421823];

class Estrellas {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.acc = 0;
    this.corre = !1;
    this.soltar = eventos(ctx).escuchar(e => {
      if (e.tipo !== `fase` || e.quien !== caster || e.movimiento !== `meteor-assault`) return;
      e.nombre === `carrera` ? this.corre = !0 : (e.nombre === `golpe` || e.nombre === `fallo` || e.nombre === `cae` || e.nombre === `ahogo`) && (this.corre = !1, this.fin = !0);
    });
  }
  update(dt) {
    this.t += dt;
    let c = this.caster;
    if (this.corre && c.isAlive) {
      let tx = texturas(),
        s = c.depthScale ?? 1,
        p = c.spriteScreenCenter;
      for (this.acc += dt * 50; this.acc >= 1;) {
        --this.acc;
        let a = Math.random() * Math.PI * 2,
          d = Math.random() * 16 * s;
        this.ctx.fx.particles.spawn({
          texture: tx.glow,
          x: p.x + Math.cos(a) * d,
          y: p.y + Math.sin(a) * d * .7,
          vx: (Math.random() - .5) * 20 * s,
          vy: -(10 + Math.random() * 20) * s,
          drag: 2,
          life: .35 + Math.random() * .25,
          scaleFrom: .12 * s,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: COLORES[Math.floor(Math.random() * COLORES.length)],
          blend: `add`,
          depthScale: s
        });
      }
    }
    return this.fin || this.t > 4;
  }
  destroy() {
    this.soltar?.(), this.soltar = null;
  }
}

var d = {
  ...derribo,
  ...reglas,
  cast(e, t, n, r) {
    let ok = derribo.cast(e, t, n, r);
    return ok && e.fx.add(new Estrellas(e, t)), ok
  }
};
export {
  d as
  default
};
