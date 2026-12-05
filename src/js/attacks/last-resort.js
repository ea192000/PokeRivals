// Último Recurso (last-resort): Normal charge. Only if every other move is on cooldown
// (or it's the only move). Otherwise shows «Bloqueado» and does not spend CD/PP.
import { prLastResort as rules, si as dobleFilo } from "/js/rules/regions.js";
import { Mt as tiempos, a as anticipar } from "/js/rules/rules.js";
import { t as crearCarga } from "/js/effects/loading.js";
import { t as DobleFilo } from "/js/effects/double-edge-shared.js";
import { yt as notify } from "/js/game/curves.js";

var VELOCIDAD = 640;

var base = crearCarga({
  ...dobleFilo,
  ...anticipar(tiempos.carga, VELOCIDAD)
}, DobleFilo);

// "On cooldown" also covers a move you cannot use right now for another resource reason (0 PP, no charges left),
// otherwise Last Resort stays locked forever when the other moves ran out of PP instead of waiting on a cooldown.
function otrosEnCooldown(caster, move) {
  let otros = caster.moves.filter(m => m.id !== move.id);
  return otros.length === 0 || otros.every(m => caster.cooldownOf(m.id) > 0 || (caster.recursos?.alcanza ? !caster.recursos.alcanza(m) : !1));
}

var LastResort = {
  ...base,
  ...rules,
  cast(ctx, caster, move, aim) {
    if (!otrosEnCooldown(caster, move)) {
      caster.isBusy || notify(ctx, {
        tipo: `bloqueado`,
        a: caster
      });
      return !1;
    }
    return base.cast(ctx, caster, move, aim);
  },
  bot: {
    wants(move, args) {
      return otrosEnCooldown(args.self, move) && (base.bot?.wants?.(move, args) ?? args.d <= (move.alcance || 130) * .85);
    },
    lead: base.bot?.lead
  }
};

export {
  LastResort as default
};
