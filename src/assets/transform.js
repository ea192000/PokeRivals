import { $ as rivales } from "./curvas-BnplgdOw.js";

// Transform: the same as Imposter (pasivas-combate.js), but manual. It copies the rival
// directly and lasts until it returns to the Poké Ball. Once transformed, the attacks are the
// rival's, so it cannot be used twice.
function rival(ctx, caster) {
  var PC = window.__PR_PASIVAS_COMBATE;
  var r = PC && ctx && ctx.__sim ? PC.rivalDirecto(ctx.__sim, caster) : null;
  if (r) return r;
  try {
    for (var x of rivales(ctx, caster)) if (x && x.isAlive && !x.isRetired) return x;
  } catch (e) {}
  return null;
}

function cast(ctx, caster) {
  var PC = window.__PR_PASIVAS_COMBATE;
  if (!PC || !caster.isAlive || caster.isRetired || PC.transformado(caster)) return false;
  var r = rival(ctx, caster);
  if (!r) return false;
  return PC.transformar(caster, r, ctx);
}

export default {
  id: "transform",
  cast: cast,
  bot: {
    wants: function (_move, args) {
      var PC = window.__PR_PASIVAS_COMBATE;
      return !!(args && args.self && PC && !PC.transformado(args.self) && rival(args.ctx, args.self));
    },
    soloApoyo: true
  }
};
