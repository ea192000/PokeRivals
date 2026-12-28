// Attacks whose type and power follow the active weather or terrain (Weather Ball, Terrain Pulse). A Pokémon's attacks
// have both live (move-types.js), so the battle bar, the guide, the CPU, the gems and the Max / Z effects see the ones of
// that moment; each cast keeps the ones it started with (fixedMove), also if the field ends on the way.
const FIELD_TYPES = {
  "weather-ball": { sol: `fire`, lluvia: `water`, arena: `rock`, nieve: `ice` },
  "terrain-pulse": { electrico: `electric`, templado: `grass`, niebla: `fairy`, psiquico: `psychic` }
};
const BOOST = 2;
// The power of each attack before the field
const basePower = new WeakMap();

// The field that counts for this attack now (Cloud Nine turns it off), or null. Without ctx, the current fight's
function activeField(id, ctx) {
  let types = FIELD_TYPES[id], fields = window.__PR_CLIMA;
  return types && fields ? Object.keys(types).find(field => fields.hay(field, ctx)) ?? null : null
}

// Its type by the field; none without one (then it is Normal)
export function fieldType(id, ctx) {
  return FIELD_TYPES[id][activeField(id, ctx)]
}

// The type an attack has, or would have, with a field on (the CPU rates a field before setting it: weather.js puntaje)
export function typeUnder(move, field) {
  return FIELD_TYPES[move.id]?.[field] ?? move.tipo
}

export function changesWith(move, field) {
  return !!FIELD_TYPES[move.id]?.[field]
}

// Live power, next to the live type (move-types.js). The other attacks stay as they are
export function bindFieldPower(move) {
  if (!FIELD_TYPES[move.id]) return;
  basePower.set(move, move.poder);
  Object.defineProperty(move, `poder`, {
    configurable: !0,
    enumerable: !0,
    get: () => basePower.get(move) * (activeField(move.id) ? BOOST : 1),
    set: value => { basePower.set(move, value) }
  })
}

// What a cast uses until it ends: a copy with the type, the power and the field of this moment
export function fixedMove(ctx, move) {
  let field = activeField(move.id, ctx);
  return { ...move, tipo: fieldType(move.id, ctx) ?? `normal`, poder: (basePower.get(move) ?? move.poder) * (field ? BOOST : 1), field }
}

// The fields whose drawing a cast has to make: its own one. In the loading rehearsal, all of them (and none), so that
// their shaders are ready in the fight
export function fieldsToDraw(ctx, move) {
  return ctx.ensayo ? [null, ...Object.keys(FIELD_TYPES[move.id])] : [move.field]
}
