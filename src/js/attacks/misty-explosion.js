import { estallido } from "/js/effects/burst.js";

// Misty Explosion (Bruma Explosiva): Self-Destruct's blast, Fairy special; x1.5 on Misty Terrain if the user is grounded.
export default estallido("misty-explosion", 115, {
  factor: function (ctx, caster) {
    var C = window.__PR_CLIMA;
    return C && C.hay && C.hay("niebla", ctx) && (!C.pisa || C.pisa(caster)) ? 1.5 : 1;
  },
  paleta: { destello: 16770805, chispas: [16747224, 16765424], humo: [15255792, 16113131], rocas: false },
});
