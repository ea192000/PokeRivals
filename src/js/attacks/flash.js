import { $ as rivales, D as punto } from "/js/game/curves.js";

// Seconds that a hidden rival stays in view. The cooldown is the same,
// so it can be used again when the effect ends.
var SEGUNDOS = 8;
var CARTEL = 16775880;
var CARTEL_TEXTO = () => window.PR_IDIOMA.t(`banners.revelados`) || ``;

function cast(ctx, caster, move) {
  if (!caster.isAlive || caster.isRetired) return false;
  var segs = move && move.revela > 0 ? move.revela : SEGUNDOS;
  if (!(move.cooldown > 0)) move.cooldown = SEGUNDOS;
  try {
    for (var r of rivales(ctx, caster)) {
      if (!r || !r.isAlive || r.isRetired) continue;
      if (r.revelarEnNiebla) r.revelarEnNiebla(segs);
      // REV chip (effect-icons.js): only Flash. reveladoLeft is also set on whoever attacks (seen in the fog).
      r.__destelloHasta = (r.clock || 0) + segs;
      // Substitute's decoy turns into the doll, as when it is hit (substitute.js descubrir)
      if (r.__senuelo) r.__senuelo.__destapado = true;
      // Substitute hides the user for a moment. Flash reveals them.
      if (r.reveal) r.reveal();
      if (r.setHidden) r.setHidden(false);
    }
  } catch (e) {}
  try {
    ctx.fx.floatingText(punto(caster), CARTEL_TEXTO(), CARTEL, (caster.depthScale || 1) * 0.9);
  } catch (e) {}
  try {
    caster.playOnce && caster.playOnce("Charge", "Shoot", "Attack");
  } catch (e) {}
  return true;
}

// The AI does not use it as one more attack: it throws it as soon as it loses sight of the rivals (battle-scene.js lookFor)
export default { id: "flash", cast, bot: { soloApoyo: true, revealsHidden: true, wants: () => false } };
