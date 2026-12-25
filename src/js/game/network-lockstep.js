import { w as puntoInicial } from "/js/game/shape-anchor.js";
// NETWORK BATTLE (lockstep): both PCs run the same simulation (battle-loop.js) with the same seed, and each tick waits
// until every human's intention for it has arrived. This file is the protocol between the two PCs (and the spectators):
// who plays each side, what is sent, the wait for the other PC and the check that both still see the same fight.
// The connection comes from the room (online-screen.js) in __PR_RED_PARTIDA; the screen (arena.js) only calls this.
import {
  LOCAL,
  intencionNeutra
} from "/js/game/battle-loop.js";


// Ticks of margin: what a human does now is used D ticks later, which gives the network time
const MARGEN = 4;
// DROPS: both PCs send a heartbeat every second. Without news from the other one for a while a notice shows up; a guest
// (or spectator) whose connection went silent connects again on its own, and the host waits for them. Back in, each
// side says from which tick it lacks the other's intentions and gets them again (red.hist keeps the last ones).
// Only after LIMITE without news the battle ends (the one who stayed wins).
const LATIDO_MS = 1000,
  AVISO_MS = 3000,
  SILENCIO_MS = 5000,
  LIMITE_MS = 30000,
  HISTORIA = 1800;

// Who owns each role from my point of view. Team 0 = local + aliado2; team 1 = bot + bot2.
// V: role (the usual ids) -> real side. This way the HUD is built the same for anyone.
// c: the start-up's `red`; repeticion: a replay of a network battle (nobody waits for it, so it can be paused)
export function armarRed(c, repeticion) {
  let equipo = id => id === LOCAL || id === `aliado2` ? 0 : 1,
    yo = c.yo === `bot` || c.yo === `aliado2` || c.yo === `bot2` ? c.yo : LOCAL,
    yo2 = c.yo2 && c.yo2 !== yo ? c.yo2 : null,
    mio = equipo(yo),
    companero = mio === 0 ? [LOCAL, `aliado2`] : [`bot`, `bot2`],
    rivales = mio === 0 ? [`bot`, `bot2`] : [LOCAL, `aliado2`],
    V = {
      local: yo,
      aliado2: companero.find(x => x !== yo),
      bot: rivales[0],
      bot2: rivales[1]
    },
    rol = yo2 ? Object.keys(V).find(k => V[k] === yo2) : null,
    disp = c.disp ?? {};
  return {
    // The start-up's own object: the fight's end screen reads sinRed from it (local-fight.js)
    arranque: c,
    yo: yo,
    yo2: yo2,
    // SPECTATOR (watch only): controls no side; the host (who === `host`) passes the guest's data to them
    espectador: c.espectador === !0,
    repeticion: !!repeticion,
    esHost: c.quien === `host`,
    espectadores: Array.isArray(c.espectadores) ? c.espectadores : [],
    // Host: the id (from the relay) of the guest who plays. Only they can cut the battle.
    rivalId: typeof c.rivalId == `string` ? c.rivalId : null,
    mios: c.espectador === !0 ? [] : yo2 ? [yo, yo2] : [yo],
    humanos: Array.isArray(c.humanos) && c.humanos.length ? c.humanos : [LOCAL, `bot`],
    disp: disp,
    V: V,
    aliadoId: V.aliado2,
    // A single human on the right team: their HUD goes on the right (my HP and my Pokémon on that side)
    espejo: !yo2 && mio === 1,
    // HUD side: whoever plays on the right (even with two humans on this PC) sees their side on the right
    espejoHud: mio === 1,
    controlesVista: yo2 ? {
      local: disp[yo] ?? `teclado`,
      [rol]: disp[yo2] ?? `mando`
    } : null
  }
}

// Opens the battle on the connection: the state of the protocol, the first MARGEN ticks without input from anyone,
// and the messages (those that arrived while loading first). alCortar(): the other PC left.
export function abrirRed(red, trans, cola, alCortar) {
  Object.assign(red, {
    trans: trans,
    D: MARGEN,
    tick: 0,
    enviado: 0,
    // For each human side (mine and the other's): their intentions per tick
    buf: {},
    // Every human's intentions already used or sent, for the last HISTORIA ticks (to send them again after a drop)
    hist: {},
    ultimo: performance.now(),
    latido: 0,
    caido: !1,
    yoPronto: !1,
    rivalListo: !1,
    yoCargado: !1,
    rivalCargado: !1,
    esperando: 0,
    cortada: !1,
    terminada: !1,
    chk: {},
    desync: 0
  });
  // Spectator: does not wait for or notify anyone; starts once it has the players' data
  red.espectador && (red.rivalListo = !0, red.yoPronto = !0, red.yoCargado = !0, red.rivalCargado = !0);
  for (let id of red.humanos) {
    red.buf[id] = [], red.hist[id] = [];
    for (let k = 0; k < red.D; k++) red.buf[id][k] = red.hist[id][k] = intencionNeutra(puntoInicial(0))
  }
  red.enviado = red.D;
  let corte = () => {
    // Those watching only hear from the host: it tells them that the guest is gone
    red.esHost && !red.cortada && !red.terminada && red.espectadores.forEach(id => trans.enviar({ t: `left`, para: id }));
    cortarRed(red), alCortar?.()
  };
  // leftBy (`host` or `guest`, for a spectator): who left. Null: not known, only that it was cut
  red.corte = corte, red.arranque && (red.arranque.sinRed = !1, red.arranque.leftBy = null);
  trans.oyentes(m => mensajeDeRed(red, m, corte), corte);
  // A guest or spectator keeps trying through a drop (network-client.js); the battle decides when to give up
  !red.esHost && trans.mantener?.(() => { red.caido = !0 });
  (cola ?? []).forEach(m => mensajeDeRed(red, m, corte))
}

// A message from the other PC (or from the relay)
function mensajeDeRed(red, m, corte) {
  if (!red || !m) return;
  // Someone coming back after a drop (with a new relay id): the guest who plays or a spectator
  if (red.esHost && m.t === `vuelvo`) return void volvio(red, m);
  // Anything coming from a spectator does not count (nor their join/leave notices)
  if (red.esHost && m.t === `salio` && red.espectadores.includes(m.id)) return void (red.espectadores = red.espectadores.filter(id => id !== m.id));
  if (red.esHost && red.espectadores.includes(m.de)) return;
  // Someone joining or leaving while the battle is running (another spectator, one coming back...) is not the rival:
  // they are ignored, and anyone trying to join is told so and disconnected
  if (red.esHost && red.rivalId) {
    if (m.t === `hola` && m.de && m.de !== red.rivalId) return void (red.trans.enviar({
      t: `rechazo`,
      motivo: `enCurso`,
      para: m.de
    }), red.trans.enviar({
      t: `echar`,
      id: m.de
    }));
    if ((m.id && m.id !== red.rivalId) || (m.de && m.de !== red.rivalId)) return
  }
  // Guest or spectator: the relay greets every new connection, so in a battle it means I am back in
  if (!red.esHost && m.t === `rele`) return void (m.error || red.trans.enviar({
    t: `vuelvo`,
    clave: red.clave,
    tengo: faltaDesde(red),
    esp: red.espectador,
    cargado: red.yoCargado,
    pronto: red.yoPronto
  }));
  m.t !== `entro` && (red.ultimo = performance.now());
  // The host passes the guest's data on to spectators (the host's own already reaches them by broadcast)
  if (red.esHost && m.t === `ints` && m.de && red.espectadores.length) {
    let { de, ...resto } = m;
    for (let id of red.espectadores) red.trans.enviar({ ...resto, para: id })
  }
  if (m.t === `ints` && m.s && typeof m.s == `object`) {
    // (what was already used is not stored again: it can come twice after a drop)
    for (let id in m.s) !red.mios.includes(id) && red.buf[id] && Array.isArray(m.s[id]) && m.s[id].forEach((x, k) => {
      m.d + k >= red.tick && (red.buf[id][m.d + k] = red.hist[id][m.d + k] = x)
    })
  }
  else if (m.t === `pronto`) red.rivalListo = !0;
  else if (m.t === `cargado`) red.rivalCargado = !0;
  // Host: the guest's connection fell. It may come back (volvio): the wait is in vigilarRed
  // (guest or spectator: it is their own connection, unless the end was already told)
  else if (m.t === `salio`) red.esHost ? red.caido = !0 : (red.cortada || (red.arranque.sinRed = !0), corte());
  // The host fell, or the other one left on purpose (closed the battle)
  else if (m.t === `hostCayo` || m.t === `meVoy`) red.espectador && (red.arranque.leftBy ??= `host`), corte();
  // Spectator: the host says that the guest is gone
  else if (m.t === `left`) red.espectador && (red.arranque.leftBy ??= `guest`, corte());
  // Guest or spectator back in: the host says from which tick it lacks mine
  else if (m.t === `retomar`) {
    red.caido = !1, m.cargado && (red.rivalCargado = !0), m.pronto && (red.rivalListo = !0);
    red.espectador || reenviar(red, m.tengo, red.mios)
  }
  else if (m.t === `chk`) {
    (red.chk[m.k] ??= {}).otro = m.h, compararChequeo(red, m.k)
  }
}

// Host: the guest (or a spectator) is back in with a new relay id. Both sides send each other what the other lacks.
function volvio(red, m) {
  if (!m.de || m.clave !== red.clave) return;
  if (m.esp) red.espectadores.includes(m.de) || red.espectadores.push(m.de);
  else {
    red.rivalId = m.de, red.caido = !1, red.ultimo = performance.now();
    m.cargado && (red.rivalCargado = !0), m.pronto && (red.rivalListo = !0)
  }
  red.trans.enviar({
    t: `retomar`,
    tengo: faltaDesde(red),
    cargado: red.yoCargado,
    pronto: red.yoPronto,
    para: m.de
  });
  reenviar(red, m.tengo, m.esp ? red.humanos : red.mios, m.de);
  // A spectator back in when the guest has already left: it was not there to be told
  m.esp && red.cortada && red.trans.enviar({ t: `left`, para: m.de })
}

// The first tick for which some intention from the other PC is missing
function faltaDesde(red) {
  let desde = 1 / 0;
  for (let id of red.humanos) {
    if (red.mios.includes(id)) continue;
    let k = red.tick;
    for (; red.buf[id][k];) k++;
    desde = Math.min(desde, k)
  }
  return desde === 1 / 0 ? red.tick : desde
}

// The kept intentions of these sides, from that tick on, go out again (para: to that guest only)
function reenviar(red, desde, ids, para) {
  if (!Number.isInteger(desde) || desde < 0) return;
  for (let id of ids) {
    let h = red.hist[id],
      lista = [];
    for (let k = desde; h?.[k]; k++) lista.push(h[k]);
    lista.length && red.trans.enviar({
      t: `ints`,
      d: desde,
      s: {
        [id]: lista
      },
      ...(para ? { para } : {})
    })
  }
}

// Every frame of a live network battle (arena.js): the heartbeat, the silent connection and the deadline.
// Returns null, or the notice to show: { esHost, resta } (seconds left before the battle ends).
export function vigilarRed(red) {
  if (!red || red.terminada || red.cortada || red.repeticion) return null;
  let ahora = performance.now();
  !red.espectador && ahora - red.latido >= LATIDO_MS && (red.latido = ahora, red.trans.enviar({ t: `latido` }));
  let silencio = ahora - red.ultimo;
  // A connection with no news may be dead without knowing it: connect again
  !red.esHost && !red.caido && silencio > SILENCIO_MS && red.trans.reconectar?.();
  // (a guest or spectator whose own connection fell cannot tell who lost it: its end says only that it was cut)
  if (silencio > LIMITE_MS) return red.arranque.sinRed = !red.esHost && red.caido, red.corte?.(), null;
  if (!red.caido && silencio < AVISO_MS) return null;
  return {
    esHost: red.esHost,
    resta: Math.max(0, Math.ceil((LIMITE_MS - silencio) / 1000))
  }
}

// With everything loaded, the loading screen stays until the other PC has also finished loading. sigue(): false if
// this fight was left meanwhile.
export async function esperarRival(red, sigue, alEsperar) {
  if (!red || red.espectador) return void (red && (red.ultimo = performance.now()));
  red.yoCargado = !0, red.trans.enviar({ t: `cargado` }), alEsperar?.();
  for (; !red.rivalCargado && !red.cortada && sigue();) await new Promise(r => setTimeout(r, 100));
  red.ultimo = performance.now()
}

// Every human's intention for the next tick is already here
export function hasNextTick(red) {
  return red.humanos.every(id => red.buf[id][red.tick])
}

// Where each tick's intentions come from (battle-loop.js correrTicks): every human's intention for that tick, once
// it has arrived from both PCs. Every second, after the tick, both PCs compare the state of the fight.
export function fuenteDeRed(red, combate) {
  return {
    tick: () => {
      if (!hasNextTick(red)) return red.esperando++, null;
      return red.esperando = 0, {
        propia: red.buf[LOCAL][red.tick],
        extras: red.humanos.filter(id => id !== LOCAL).map(id => ({
          id: id,
          intencion: red.buf[id][red.tick]
        }))
      }
    },
    trasElTick: () => {
      for (let id of red.humanos) delete red.buf[id][red.tick], delete red.hist[id][red.tick - HISTORIA];
      red.tick++, red.tick % 60 === 0 && chequeoDeRed(red, combate())
    }
  }
}

// What this PC's humans want to do goes out for the next ticks, always D ahead of the simulation. Each copy is the one
// this PC will also use. cola: battle-loop.js ColaDeIntenciones; cursor(): the first player's pointer.
export function enviarIntenciones(red, cola, cursor) {
  let salida = {},
    desde = red.enviado,
    hubo = !1;
  for (; red.enviado < red.tick + red.D;) {
    for (let id of red.mios) {
      let copia = JSON.parse(JSON.stringify(cola.tomar(id, cursor())));
      red.buf[id][red.enviado] = red.hist[id][red.enviado] = copia, (salida[id] ??= []).push(copia)
    }
    red.enviado++, hubo = !0
  }
  hubo && red.trans.enviar({
    t: `ints`,
    d: desde,
    s: salida
  }), red.yoPronto || (red.yoPronto = !0, red.trans.enviar({
    t: `pronto`
  }))
}

// A "fingerprint" of the fight state: if the two PCs do not match, they have desynced
function huellaDelEstado(combate) {
  let partes = [];
  for (let id of combate.lados.keys())
    for (let a of combate.actoresDe(id)) partes.push(`${id}:${Math.round(a.hp)}:${a.x.toFixed(1)}:${a.z.toFixed(1)}`);
  return partes.join(`|`)
}

// This PC's fingerprint goes to the other one and both are compared when both are here
function chequeoDeRed(red, combate) {
  let h = huellaDelEstado(combate);
  (red.chk[red.tick] ??= {}).yo = h, !red.espectador && red.trans.enviar({
    t: `chk`,
    k: red.tick,
    h
  }), compararChequeo(red, red.tick)
}

function compararChequeo(red, k) {
  let c = red?.chk[k];
  if (!c || c.yo === void 0 || c.otro === void 0) return;
  if (c.yo !== c.otro) red.desync++, window.PR_CONSOLA.warn(`redDesfase`, [k], c.yo, c.otro);
  delete red.chk[k]
}

// The other PC left (or the host fell)
function cortarRed(red) {
  red && !red.terminada && (red.cortada = !0)
}

// Leaving on purpose (closing the battle before its end): the other one does not wait for me to come back
export function cerrarRed(red) {
  try {
    !red.terminada && !red.cortada && !red.espectador && !red.repeticion && red.trans.enviar({ t: `meVoy` }), red.trans.cerrar()
  } catch {}
}
