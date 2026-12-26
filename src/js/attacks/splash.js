import { e2_splash as reglas } from "/js/rules/regions.js";
import { gt as lista, yt as emitir } from "/js/game/curves.js";
import { salpicar } from "/js/effects/water-lens.js";
import { rarely } from "/js/effects/instant-kill.js";

// A little hop in place: drops at the sides when it jumps and again when it lands, and the screen gets wet.
// It does not hit. On landing: puddle on the floor + splash SFX (so it does not read as a dry hop).
class Salto {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.suelto = !1;
    this.aterrizo = !1;
    caster.lockControl(!0);
    caster.playHold(`Attack`, .3);
    // Hop start: light spray only (no puddle yet — that is for the landing)
    salpicar(ctx, caster, { gotas: 8, lente: 2, charco: !1 });
  }
  update(e) {
    this.t += e;
    let t = Math.min(1, this.t / .32);
    this.caster.altura = Math.sin(t * Math.PI) * 8 * (this.caster.depthScale || 1);
    if (t >= 1 && !this.aterrizo) {
      this.aterrizo = !0;
      salpicar(this.ctx, this.caster, { gotas: 12, lente: 5, radio: 32 });
      emitir(this.ctx, { tipo: `sonido`, cual: `splash` });
    }
    if (this.t < .36) return !1;
    this.soltar();
    return !0;
  }
  destroy() {
    this.soltar();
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
  // It does nothing, so the AI only does it now and then, with the rival not too close
  bot: {
    soloApoyo: !0,
    wants: (move, { ctx, d }) => d > 60 && rarely(ctx, .02)
  }
};
export { r as default };
