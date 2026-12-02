import { prHornDrill as reglas } from "/js/rules/regions.js";
import { createHornAttack } from "/js/attacks/megahorn.js";
import { blindSelf, rarely, acierta } from "/js/effects/instant-kill.js";

// Horn Drill: the charge of Megahorn (createHornAttack in megahorn.js) as an instant-kill attack (effects/instant-kill.js):
// it blinds the user to level 4 right before.
var base = createHornAttack(reglas);
var HornDrill = {
  ...base,
  cast: (ctx, caster, move, aim) => {
    blindSelf(ctx, caster, move);
    return base.cast(ctx, caster, move, aim);
  },
  bot: {
    ...base.bot,
    wants: (move, args) => base.bot.wants(move, args) && rarely(args.ctx, acierta(args.self, move) ? .5 : .015)
  }
};
export { HornDrill as default };
