import { prGuillotine as reglas, uo as cuerpo } from "/js/rules/regions.js";
import { gt as reglasDe } from "/js/game/curves.js";
import { f as alcanceDe } from "/js/game/textures.js";
import { o as carril, s as alcanza } from "/js/game/indicator-shapes.js";
import { t as ReglaDeMordida, r as alcanceDeMordida } from "/js/rules/bite-rule.js";
import { VistaPinza } from "/js/effects/claw.js";
import { blindSelf, rarely, acierta } from "/js/effects/instant-kill.js";

// Guillotine: the charge, lunge and snap of the bite rule (rules/bite-rule.js) drawn as a big pincer (effects/claw.js).
// It is an instant-kill attack (effects/instant-kill.js): it blinds the user to level 4 right before.
// The pincer keeps the direction it was cast in (the bite rule would follow the aim while it charges)
class ReglaFija extends ReglaDeMordida {
  steer() {}
}

function lanzar(ctx, caster, move, aim, ver) {
  blindSelf(ctx, caster, move);
  let regla = new ReglaFija(ctx, caster, move, aim);
  // Still while charging: the bite family lets you walk, this one does not (like Hyper Fang)
  caster.allowMoveWhileLocked = false;
  caster.speedFactor = 1;
  ver?.(regla);
  reglasDe(ctx).add(regla);
  return true;
}

var Guillotine = {
  ...reglas,
  cast: (ctx, caster, move, aim) => lanzar(ctx, caster, move, aim, regla => ctx.fx.add(new VistaPinza(ctx, regla))),
  bot: {
    wants: (move, { self, d, ctx, player }) => !player?.__dinamax && d <= alcanceDeMordida(alcanceDe(move)) + (move.radio ?? 30) && rarely(ctx, acierta(self, move) ? .5 : .015)
  },
  indicator: {
    draw(g, { caster, move, toCursor }) {
      let largo = alcanceDeMordida(alcanceDe(move)),
        ancho = carril(move.radio ?? 24);
      g.flatLane(caster.pos, toCursor, largo, ancho), g.target({
        x: caster.x + toCursor.x * largo,
        z: caster.z + toCursor.z * largo
      }, toCursor, ancho, {
        gap: 0,
        fill: .22
      }), g.feetRing(caster, toCursor)
    },
    wouldHit(o) {
      let radio = (o.move.radio ?? 24) + cuerpo.bodyRadius;
      return alcanza(o, `melee`, o.caster.pos, o.toCursor, alcanceDeMordida(alcanceDe(o.move)), () => radio)
    }
  }
};
export { Guillotine as default };
