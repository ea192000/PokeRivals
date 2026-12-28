import { gt as processes, vt as eventos } from "/js/game/curves.js";
import { t as cura } from "/js/effects/heal.js";

// Recover's heal (column of light and all), and something more as soon as it heals (`cura` phase):
// Slack Off slows down, Rest clears the statuses and falls asleep. It goes with the processes of the fight, not with the
// drawings: those go on while the fight is stopped (waiting for the other PC, a phone
// held upright) and it would give up before the heal.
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
      return ok && processes(e).add(new AlCurar(e, t, n, alCurar)), ok
    }
  }
}
export { curaYDespues };
