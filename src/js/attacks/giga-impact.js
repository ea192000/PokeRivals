// Gigaimpacto (giga-impact): Normal charge like Double-Edge with less reach, no recoil,
// then the same 1.5 s recharge lock as Hyper Beam (Recargando VFX).
import { prGigaImpact as rules, si as dobleFilo } from "/js/rules/regions.js";
import { Mt as tiempos, a as anticipar } from "/js/rules/rules.js";
import { t as crearCarga } from "/js/effects/loading.js";
import { t as DobleFilo } from "/js/effects/double-edge-shared.js";
import { vt as eventos } from "/js/game/curves.js";
import { t as Recarga } from "/js/effects/recharge.js";
import { t as hiper } from "/js/effects/hyper-beam-shared.js";

var VELOCIDAD = 700;
var RECARGO = hiper.recarga;

var base = crearCarga({
  ...dobleFilo,
  ...anticipar(tiempos.carga, VELOCIDAD)
}, DobleFilo);

class GigaRecarga {
  ctx;
  caster;
  recarga;
  soltar;
  activo = !1;
  listo = !1;
  t = 0;
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.recarga = new Recarga(ctx, caster);
    this.soltar = eventos(ctx).escuchar(e => {
      if (e.tipo !== `fase` || e.quien !== caster || e.movimiento !== `giga-impact`) return;
      if (e.nombre === `recover` || e.nombre === `recupera`) this.activo = !0, this.t = 0;
      else if (e.nombre === `fin` || e.nombre === `linger` || e.nombre === `ahogo` || e.nombre === `listo`) {
        this.activo && this.recarga.end();
        this.activo = !1;
        this.listo = !0;
      }
    });
  }
  update(dt) {
    if (this.listo) return !0;
    if (!this.activo) return !1;
    this.t += dt;
    let p = Math.min(1, this.t / RECARGO);
    return this.recarga.update(dt, p), p >= 1 ? (this.recarga.end(), this.listo = !0, !0) : !1;
  }
  destroy() {
    this.soltar?.(), this.soltar = null, this.recarga.destroy();
  }
}

var GigaImpact = {
  ...base,
  ...rules,
  cast(ctx, caster, move, aim) {
    let ok = base.cast(ctx, caster, move, aim);
    return ok && ctx.fx.add(new GigaRecarga(ctx, caster)), ok;
  }
};

export {
  GigaImpact as default
};
