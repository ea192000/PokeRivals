// Reflect Type (reflect-type) / Clonatipo: instant status move, like Transform but it copies ONLY the types.
// No aiming, no damage, no indicator: it auto-picks the direct rival (PC.rivalDirecto / first alive rival) and copies
// its types through the same path as Transform's types and the Astral Tera Shard
// (actor.tipos + actor.data.tipos, see clonarTipos in server/logic/battle-passives.js). Nothing else is copied
// (no stats, moves, passive or form). The types last until the user returns to its Poké Ball.
import { prReflectType as reglas } from "/js/rules/regions.js";
import { $ as rivales } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";

var RESPLANDOR = {
    normal: 11184810, fire: 16734256, water: 6720255, electric: 16771152, grass: 8109152, ice: 10147583,
    fighting: 12599314, poison: 11160736, ground: 14793056, flying: 10127103, psychic: 16734640, bug: 10987325,
    rock: 12097082, ghost: 7554712, dragon: 7357183, dark: 7819088, steel: 12040153, fairy: 15637974
  },
  NEUTRO = 14083839;

function colorDe(actor) {
  return RESPLANDOR[(actor.tipos || [])[0]] ?? NEUTRO;
}

function rival(ctx, caster) {
  var PC = window.__PR_PASIVAS_COMBATE;
  var r = PC && ctx && ctx.__sim ? PC.rivalDirecto(ctx.__sim, caster) : null;
  if (r) return r;
  try {
    for (var x of rivales(ctx, caster)) if (x && x.isAlive && !x.isRetired) return x;
  } catch (e) {}
  return null;
}

// Tiny feedback only: a small ring + tint flash on the caster, in the new type's color.
function fx(ctx, caster) {
  try {
    var color = colorDe(caster), p = caster.bodyScreenPoint, s = caster.depthScale || 1;
    if (p && ctx.fx && ctx.fx.particles) {
      ctx.fx.particles.spawn({
        texture: texturas().ring, x: p.x, y: p.y, life: .4, scaleFrom: .2 * s, scaleTo: 1.4 * s,
        alphaFrom: .9, alphaTo: 0, tint: color, blend: `add`, depthScale: s
      });
    }
    if (caster.flashTint) caster.flashTint(color, .3);
  } catch (e) {}
}

var ReflectType = {
  ...reglas,
  cast(ctx, caster) {
    var PC = window.__PR_PASIVAS_COMBATE;
    if (!PC || !PC.clonarTipos || !caster.isAlive || caster.isRetired) return false;
    var r = rival(ctx, caster);
    if (!r || !PC.clonarTipos(caster, r, ctx)) return false;
    fx(ctx, caster);
    return true;
  },
  bot: {
    wants: function (_move, args) {
      var PC = window.__PR_PASIVAS_COMBATE;
      var self = args && args.self;
      if (!PC || !PC.tiposBase || !PC.mismosTipos || !self) return false;
      var r = rival(args.ctx, self);
      return !!(r && !PC.mismosTipos(PC.tiposBase(self), PC.tiposBase(r)));
    },
    soloApoyo: true
  }
};
export { ReflectType as default };
