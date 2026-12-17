// Builds the battle from the teams: one fighter per team member (EV, nature, reinforcement, starting HP),
// the sides (local player, bot, extra rivals and allies, who is human) and the seed. Core: in the network
// fingerprint. The bot's outfit when nothing sets it is chosen by the screen (tracking.js, skinDelBot).
import {
  o as gt
} from "/js/game/battle-scene.js";
import {
  R as nt
} from "/js/game/curves.js";

function dr(e, t) {
  // EV and nature of the team member (nature-data.js): before the reinforcement and the starting HP, because the HP EV
  // change the max HP
  window.__PR_NATURALEZAS?.aplicarACombatiente(e, t);
  t.refuerzo && e.reforzar(t.refuerzo.ps, t.refuerzo.dano, t.refuerzo.curas), t.hp !== void 0 && (e.hp = Math.max(1, Math.min(e.maxHp, Math.round(e.maxHp * t.hp)))), nt(e, t, e.data.dex)
}

var O = `local`;

async function Er(e, t) {
  let n = await Promise.allSettled(t),
    r = n.find(e => e.status === `rejected`),
    i = n.flatMap(e => e.status === `fulfilled` ? [e.value] : []);
  if (!r) return i;
  for (let t of i) e.descartar(t);
  throw e.flush(), r.reason
}

async function Dr(e, t, n, r, i, a, o, s = {}) {
  let {
    localEsBot: c = !1,
    retenerBot: l = !1,
    historia: d,
    humanos: H = null,
    skinBot: SB = null
  } = s, hu = id => !!H && H.indexOf(id) >= 0, eh = x => {
    let k = x - i.length;
    if (k < a.length) return hu(`bot`);
    k -= a.length;
    for (let q = 0; q < PX.length; q++) {
      if (k < PX[q].equipo.length) return hu(`bot${q+2}`);
      k -= PX[q].equipo.length
    }
    for (let q = 0; q < PL.length; q++) {
      if (k < PL[q].equipo.length) return hu(`aliado${q+2}`);
      k -= PL[q].equipo.length
    }
    return !1
  }, f = async (t, x) => {
    // A bare species has no EV or nature: it is logged (nature-data.js) and fights with 0 EV and a neutral nature
    if (typeof t == `string`) {
      let n = await e.crearActor(t);
      return window.__PR_NATURALEZAS?.aplicarACombatiente(n, { key: t }), n
    }
    let n = await e.crearActor(t.key, t.movimientos, t.nivel, t.shiny);
    return dr(n, t), await window.__PR_MEGA_COMBATE?.alCrear(e, n, t, x < i.length || eh(x)), n
  }, PX = d?.extra ?? [], PL = d?.aliados ?? [], p = await Er(e, [...i, ...a, ...PX.flatMap(e => e.equipo), ...PL.flatMap(e => e.equipo)].map(f)), m = p.slice(0, i.length), ee = p.slice(i.length, i.length + a.length), PA = [], PB = [];
  // Ditto & co.: the forms they could copy, with their own shine, are loaded before the battle starts
  await window.__PR_PASIVAS_COMBATE?.precargarCopias?.(p);
  {
    let e = i.length + a.length;
    for (let t of PX) PA.push(p.slice(e, e + t.equipo.length)), e += t.equipo.length;
    for (let t of PL) PB.push(p.slice(e, e + t.equipo.length)), e += t.equipo.length
  }
  if (r) {
    let t = [...r.lados.keys()].flatMap(e => r.actoresDe(e));
    r.destroy();
    for (let n of t) e.descartar(n)
  }
  n.splice(0);
  let te = d ? {
    nivel: d.perfil,
    skin: d.skin,
    sinEntrenador: d.sinEntrenador
  } : {
    nivel: o,
    skin: SB
  };
  return new gt(t, n, [{
    id: O,
    ladoId: 0,
    local: H ? !c && hu(O) : !c,
    actores: m,
    nivel: c || H && !hu(O) ? o : void 0,
    skin: d?.skinLocal ?? `rojo`
  }, {
    id: `bot`,
    ladoId: 1,
    local: hu(`bot`),
    actores: ee,
    ...te
  }, ...PX.map((e, t) => ({
    id: `bot${t+2}`,
    ladoId: 1,
    local: hu(`bot${t+2}`),
    actores: PA[t],
    nivel: e.perfil,
    skin: e.skin
  })), ...PL.map((e, t) => ({
    id: `aliado${t+2}`,
    ladoId: 0,
    local: hu(`aliado${t+2}`),
    actores: PB[t],
    nivel: e.perfil,
    skin: e.skin
  }))], d?.semilla, l ? [`bot`] : void 0)
}
export {
  Dr as armarCombate, O as ID_LOCAL
};
