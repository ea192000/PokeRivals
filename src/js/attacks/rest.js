import { e4_rest as reglas } from "/js/rules/regions.js";
import { yt as emitir, E as sinEfecto } from "/js/game/curves.js";
import { s as curaPropia } from "/js/rules/rules.js";
import { curaYDespues } from "/js/effects/heal-and-after.js";

// Rest: heals all HP, removes the other statuses (also blindness) and falls asleep. Each hit it takes has a WAKES chance
// of waking it (in the other sleeps the first one does).
// With Insomnia or Vital Spirit it heals anyway, but does not fall asleep.
var DUERME = 12,
  WAKES = .5,
  ESTADOS = [`quemadura`, `veneno`, `paralisis`, `confusion`, `congelado`];

function dormirse(ctx, c) {
  for (let e of ESTADOS) c.curarEstado(e);
  c.menores && (c.menores.cegueraLeft = 0, c.menores.cegueraN = 0);
  c.drawBars?.();
  // Insomnia and Vital Spirit do not let it fall asleep; neither does the mist on the ground (there are no statuses)
  if (window.__PR_PASIVAS_COMBATE?.noDuermeSolo?.(c) || window.__PR_PASIVAS_COMBATE?.nieblaProtege?.(ctx, c)) return sinEfecto(ctx, c);
  let dura = window.__PR_PASIVAS_COMBATE?.duracionEstado?.(ctx, c, `sueno`, DUERME) ?? DUERME;
  c.sleep(dura, WAKES) && emitir(ctx, { tipo: `estado`, a: c, cual: `sueno`, nuevo: !0 });
}

var d = {
  ...reglas,
  ...curaPropia,
  ...curaYDespues(dormirse)
};
export { d as default };
