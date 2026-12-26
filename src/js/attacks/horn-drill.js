import { prHornDrill as reglas } from "/js/rules/regions.js";
import { createHornAttack } from "/js/attacks/megahorn.js";
import { estiloTaladro } from "/js/effects/megahorn-art.js";
import { blindSelf, rarely, acierta } from "/js/effects/instant-kill.js";

// Horn Drill: the charge of Megahorn (createHornAttack in megahorn.js) as an instant-kill attack (effects/instant-kill.js):
// it blinds the user to level 4 right before. Its horn is Horn Attack's with drill grooves that turn (megahorn-art.js estiloTaladro).
var base = createHornAttack(reglas, {
  arte: estiloTaladro,
  pal: {
    ki: [12099198, 14733224, 16182484],
    lime: 14733224,
    dust: 14268810,
    flash: 14221210,
    casterTint: 13172618,
    hitTint: 15007664
  }
});
var HornDrill = {
  ...base,
  cast: (ctx, caster, move, aim) => {
    blindSelf(ctx, caster, move);
    return base.cast(ctx, caster, move, aim);
  },
  bot: {
    ...base.bot,
    wants: (move, args) => !args.player?.__dinamax && base.bot.wants(move, args) && rarely(args.ctx, acierta(args.self, move) ? .5 : .015)
  }
};
export { HornDrill as default };
