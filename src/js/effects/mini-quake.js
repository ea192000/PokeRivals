import { Pi as tiempos } from "/js/rules/regions.js";
import { t as VistaTerremoto } from "/js/game/earthquake-shared.js";

// A small earthquake at one point: the drawing of Earthquake (game/earthquake-shared.js) at a smaller radius, started right at the
// shaking part and a bit faster. Only visual: the damage is dealt by whoever uses it (Fissure, attacks/fissure.js).
var RESTO = 1.4,
  RAPIDEZ = 1.5;

class MiniTerremoto {
  constructor(ctx, caster, centro, radio) {
    this.ctx = ctx;
    this.regla = { caster, centro, radio, id: -1, t: tiempos.largo, fase: `activa`, golpeados: 1 };
    this.vista = new VistaTerremoto(ctx, this.regla);
    ctx.fx.shake(3.5, .25);
    this.fin = tiempos.largo + RESTO;
  }
  update(dt) {
    this.regla.t += dt * RAPIDEZ;
    if (this.regla.t >= this.fin) return true;
    return this.vista.update(dt);
  }
  destroy() {
    this.vista.destroy();
  }
}

export { MiniTerremoto };
