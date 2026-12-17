import { t as flashBeamProfile } from "/js/effects/beam-profiles.js";
// Steel Beam: the beam of Flash Cannon (createFlashBeam in flash-cannon.js) in a grayer steel color, with a longer charge.
// When the beam is released the user loses half of its max HP (it never faints from that), so the attack
// cannot be used with half of the HP or less.
import { prSteelBeam as rules } from "/js/rules/regions.js";
import { yt as notify } from "/js/game/curves.js";
import { paintShader } from "/js/effects/shader-palette.js";
import {
  createFlashBeam,
  flashBeamShader
} from "/js/attacks/flash-cannon.js";

var COST_COLOR = 11580360;
var cost = caster => Math.max(1, Math.round(caster.maxHp / 2));
var canPay = caster => caster.hp > caster.maxHp / 2;

var STEEL_LOOK = {
  shader: paintShader(flashBeamShader, {
    EDGE: [0.80, 0.84, 0.90],
    RIM: [0.45, 0.50, 0.58],
    HALO: [0.70, 0.76, 0.84]
  }),
  profile: {
    ...flashBeamProfile,
    carga: 0.55,
    sostiene: 0.5,
    empuje: 30,
    alSoltar: ({ caster }) => {
      if (caster.isAlive) caster.takeStatusDamage(Math.min(cost(caster), caster.hp - 1), COST_COLOR);
    }
  }
};
var base = createFlashBeam(rules, STEEL_LOOK);
var SteelBeam = {
  ...base,
  cast: (ctx, caster, aim, extra) => {
    if (!canPay(caster)) {
      notify(ctx, { tipo: `cartel`, a: caster, cual: `falla` });
      return false;
    }
    return base.cast(ctx, caster, aim, extra);
  },
  bot: {
    wants: (ctx, args) => canPay(args.self) && base.bot.wants(ctx, args)
  }
};
export {
  SteelBeam as
  default
};
