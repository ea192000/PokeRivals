import { vt as eventos } from "/js/game/curves.js";
import { t as cura } from "/js/effects/heal.js";

// Recover's heal (column of light and all), and something more as soon as it heals (`cura` phase):
// Slack Off slows down, Rest clears the statuses and falls asleep.
class AlCurar {
  constructor(ctx, caster, move, alCurar) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.soltar = eventos(ctx).escuchar(e => {
      e.tipo === `fase` && e.nombre === `cura` && e.quien === caster && e.movimiento === move.id && !this.hecho && (this.hecho = !0, caster.isAlive && alCurar(ctx, caster));
    });
  }
  update(dt) {
    return this.t += dt, this.hecho || this.t > 3;
  }
  destroy() {
    this.soltar?.(), this.soltar = null;
  }
}

function curaYDespues(alCurar) {
  return {
    ...cura,
    cast(e, t, n, r) {
      let ok = cura.cast(e, t, n, r);
      return ok && e.fx.add(new AlCurar(e, t, n, alCurar)), ok
    }
  }
}
export { curaYDespues };
