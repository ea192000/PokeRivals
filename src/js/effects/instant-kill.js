import { Pt as blind } from "/js/rules/rules.js";
import { Gt as randomOf, sashSaves } from "/js/game/curves.js";

// Shared by the instant-kill attacks (Fissure, Guillotine, Horn Drill, Sheer Cold).
// They are an adaptation: they are meant to FAIL. Just before attacking, the user blinds itself to level 4 (misses 75 %),
// the same blindness as always (10 s), so its other attacks can miss too while it lasts. What avoids it:
//  - Lock-On / Mind Reader: the user cannot be blinded for that class of attacks (and the attack does not miss).
//  - No Guard (either side of the field): the attack cannot miss.
//  - Illuminate and fog block the blindness like any other (Pt).
//  - Its Z crystal: that time it hits with power, like any other attack, and it does not faint in one hit (server/logic/z-moves.js).
// Dynamax: they do nothing to it (`instantKill`, see `Ti` in game/curves.js).
// Sturdy: they never faint it (`noMata`, see `ki` in game/curves.js).
var SELF_BLINDNESS = 4;
// How much the hit deals: far above any HP (the fixed damage is later multiplied by the catalog scale)
var OVERKILL = 10;

// The user blinds itself right before attacking, unless Lock-On / Mind Reader protects that class
export function blindSelf(ctx, caster, move) {
  if (caster.menores.fijadoDe(move.clase) || window.__PR_Z?.fixedPower?.(caster, move.id)) return;
  caster.__golpeador = caster;
  blind(ctx, caster, SELF_BLINDNESS);
  caster.__golpeador = null;
}

// Parameters of the hit that kills (added to the usual ones of `golpear`)
export function killParams(target) {
  return {
    danoFijo: Math.max(1, target.maxHp) * OVERKILL,
    noMata: true,
    instantKill: true,
    sinFallo: !!window.__PR_PASIVAS_COMBATE?.indefensoEnCampo?.()
  };
}

// The AI uses these attacks rarely: true with probability `p`, with the combat's shared random (same on both PCs)
export function rarely(ctx, p) {
  return randomOf(ctx).siguiente() < p;
}

// The instant-kill attacks that can miss (the ones that blind the user), and when they are sure to hit: the user has the
// Lock-On / Mind Reader window of their class, or No Guard is on the field. The AI throws them much more often then.
var FULMINANTES = new Set([`fissure`, `guillotine`, `horn-drill`]);
export function tieneFulminante(self) {
  return (self.moves ?? []).some(m => FULMINANTES.has(m.id));
}
export function acierta(self, move) {
  return !!self.menores?.fijadoDe(move.clase) || !!window.__PR_PASIVAS_COMBATE?.indefensoEnCampo?.();
}

// The attacks that faint the user (Memento, Healing Wish, Final Gambit): the AI only throws them if its team still has another
// Pokémon able to fight, and always when it has less than 5% of its HP left. `normal` says whether it wants it otherwise.
export function sacrificio(self, ctx, normal) {
  if (!window.__PR_PASIVAS_COMBATE?.quedanSuplentes?.(ctx, self)) return false;
  return self.hp / Math.max(1, self.maxHp) < .05 || normal();
}

// Fissure and Horn Drill do not reach who flies or levitates (like Ground attacks); with Gravity they are grounded and do.
// Mold Breaker ignores Levitate (not the Flying type, nor being in the air)
export function grounded(target, attacker) {
  const weather = window.__PR_CLIMA;
  if (!weather?.enSuelo || weather.enSuelo(target)) return true;
  return target.estado !== `aire` && target.estado !== `subsuelo` && !!window.__PR_PASIVAS_COMBATE?.ignoraLevitar?.(attacker, target);
}

// The state the contact layer sees: under Gravity whoever is in the air counts as on the ground (like Earthquake)
export function contactState(target) {
  return window.__PR_CLIMA?.estadoParaGolpe?.(target) ?? target.estado;
}

// Sheer Cold: faints the target outright. Sturdy leaves it at 1 HP, and so does its Focus Sash, which is spent. Returns the
// damage dealt.
export function killOutright(ctx, target) {
  if (!target.isAlive) return 0;
  const sturdy = window.__PR_PASIVAS_COMBATE?.esRobusto?.(target);
  return target.takeStatusDamage(sturdy ? Math.max(0, target.hp - 1) : sashSaves(ctx, target, target.hp), undefined, true);
}
