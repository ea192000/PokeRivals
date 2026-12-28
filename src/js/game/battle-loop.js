import { w as puntoInicial } from "/js/game/shape-anchor.js";
// Core of a fight: the fixed-step clock, the players' intentions and the replays. Everything that decides how a fight
// turns out runs here, tick by tick, the same way in every mode (against the CPU, local multiplayer, network battle,
// replays, tutorial). The screen (arena.js) only reads the devices, turns them into intentions and draws.
import {
  I as Grabador
} from "/js/game/trainers.js";
import {
  b as esquivar,
  g as ProcesoSinAtaque3,
  x as saltar,
  y as lanzarAtaque
} from "/js/game/battle-scene.js";
import {
  Fn as erroresDeVista,
  In as reiniciarErroresDeVista,
  Ln as medir,
  ft as cuerpoDe,
  mt as ProcesoSinAtaque2,
  pt as ProcesoSinAtaque1
} from "/js/game/curves.js";
import {
  v as conDescanso
} from "/js/game/catalog.js";
import {
  uo as reglasDeCombate
} from "/js/rules/regions.js";

import {
  tick as climaTick
} from "/js/effects/weather.js";
import {
  t as perfilDeIa
} from "/js/game/ai-profile.js";

// One simulation tick (60 per second)
export const PASO = 1 / 60;
// The side of the first player (the host in a network battle)
export const LOCAL = `local`;
// The intentions' protocol: at most this many actions per tick, and the movement in this many steps per axis
export const PROTOCOLO = {
  accionesPorIntencion: 4,
  pasosDeDireccion: 16
};

// An intention as the simulation uses it (and as it is recorded and sent): the movement in PROTOCOLO steps, the aim
// and a switch's landing point in whole units. Rounding it again gives the same.
function redondear(e) {
  let t = PROTOCOLO.pasosDeDireccion,
    paso = v => Math.max(-t, Math.min(t, Math.round(v * t))) / t,
    entero = p => ({
      x: Math.round(p.x),
      z: Math.round(p.z)
    });
  return {
    mover: {
      x: paso(e.mover.x),
      z: paso(e.mover.z)
    },
    apuntar: entero(e.apuntar),
    acciones: e.acciones.map(a => a.a === `cambiar` && a.caida ? {
      ...a,
      caida: entero(a.caida)
    } : a),
    ...e.apuntaCaida ? {
      apuntaCaida: !0
    } : {}
  }
}

// The sides of a fight as the screen hands them to the engine (local-fight.js): the seed, the CPU's profile, the
// trainers and the extra teams (rival ally, CPU ally). e: the request; t: the start-up message
export function ladosDeLaPelea(e, t) {
  let n = {
      semilla: t.semilla,
      perfil: perfilDeIa(t.rival.ia),
      // Your trainer when it is not Red: the host's in a NETWORK BATTLE, the chosen one in TRAINING
      ...t.red?.skinLocal ?? t.skinLocal ? {
        skinLocal: t.red?.skinLocal ?? t.skinLocal
      } : {}
    },
    x = Array.isArray(t.rival.extra) && t.rival.extra.length ? {
      extra: t.rival.extra.map(e => ({
        skin: e.entrenador,
        equipo: e.equipo,
        perfil: perfilDeIa(e.ia ?? t.rival.ia)
      }))
    } : {};
  // Allies of your side's CPU (training with a double TEAM)
  Array.isArray(t.aliados) && t.aliados.length && (x.aliados = t.aliados.map(e => ({
    skin: e.entrenador,
    equipo: e.equipo,
    perfil: perfilDeIa(e.ia ?? t.rival.ia)
  })));
  return e.t === `historiaLegendario` || t.rival.sinEntrenador ? {
    ...n,
    ...x,
    sinEntrenador: !0
  } : {
    ...n,
    ...x,
    skin: t.rival.entrenador
  }
}

// An intention that does nothing (no move, no action) aiming at a point
export function intencionNeutra(apuntar) {
  return {
    mover: {
      x: 0,
      z: 0
    },
    apuntar: apuntar,
    acciones: [],
    apuntaEnVivo: !1,
    apuntaCaida: !1
  }
}

// The intention of a tick in which the player sent nothing new: keeps moving and aiming the same way, without actions
function repeatIntention(ultima) {
  return {
    ...ultima,
    acciones: []
  }
}

function moverNormalizado(m) {
  let largo = Math.hypot(m.x, m.z);
  return largo > 1 ? {
    x: m.x / largo,
    z: m.z / largo
  } : {
    x: m.x,
    z: m.z
  }
}

// Copies an intention into a player's hand, dropping switches and moves to slots it does not have
function tomarIntencion(mano, intencion, pokemon, ataques) {
  mano.mover = moverNormalizado(intencion.mover), mano.apuntar = intencion.apuntar, mano.apuntaCaida = intencion.apuntaCaida === !0;
  let valida = !0;
  for (let a of intencion.acciones) a.a === `cambiar` && a.slot >= pokemon || a.a === `lanzar` && a.slot >= ataques ? valida = !1 : mano.acciones.push(a);
  return valida
}

function caminar(actor, mover, dt) {
  let mueve = mover.x !== 0 || mover.z !== 0;
  mueve && actor.canMove ? (actor.move(mover.x, mover.z, dt), actor.isLocked || actor.play(actor.walkAnim, !0)) : !mueve && actor.isWalking && !actor.isLocked && !actor.caminoEsteCuadro && actor.play(`Idle`, !0)
}

// Dodges, jumps, casts and rests of one tick. Returns the move cast, if any
function aplicarAcciones(mano, quien, actor, acciones) {
  let comoActor = quien.comoActor(actor),
    // No Guard / Gravity banners only for what its shape allows (weather.js sinSalto / sinEsquiva): a Diglett that
    // presses jump, or a Metapod that presses either, gets no banner
    C = window.__PR_CLIMA,
    intenta = acciones.some(e => e.a === `esquivar` && !C?.sinEsquiva?.(comoActor) || e.a === `saltar` && !C?.sinSalto?.(comoActor));
  intenta && window.__PR_PASIVAS_COMBATE?.avisoIndefenso?.(quien.ctx, actor);
  intenta && window.__PR_CLIMA?.avisoGravedad?.(quien.ctx, actor);
  for (let a of acciones) a.a === `esquivar` ? esquivar(quien.ctx, comoActor, {
    x: mano.mover.x,
    z: mano.mover.z
  }) : a.a === `saltar` && saltar(quien.ctx, comoActor);
  let lanzado = null;
  for (let a of acciones)
    if (a.a === `salida`) actor.isLocked && actor.pedirSalida();
    else if (a.a === `lanzar`) {
    let ataque = actor.moves[a.slot];
    actor.isLocked ? actor.pedirSalida() : ataque && lanzarAtaque(quien.ctx, comoActor, ataque, mano.apuntar) && (mano.apuntaEnVivo = ataque.apuntaEnVivo === !0 || reglasDeCombate.apuntaDuranteCarga, lanzado = ataque)
  }
  return conDescanso() && acciones.some(e => e.a === `descansar`) && actor.rest(), lanzado
}

// Applies what is in a player's hand to their side: switches, the drop point, moving and the actions
function aplicarMano(mano, quien) {
  let acciones = mano.acciones;
  mano.acciones = [];
  for (let a of acciones) a.a === `cambiar` && quien.partida.pedirCambio(quien.id, a.slot, a.caida ?? quien.partida.salidaDe(quien.id));
  mano.apuntaCaida && quien.partida.apuntarCaida(quien.id, mano.apuntar);
  let actor = quien.activo();
  return !actor || !quien.ctx.actors.includes(actor) ? null : (caminar(actor, mano.mover, quien.dt), aplicarAcciones(mano, quien, actor, acciones))
}

// EV (Effort Training) counters of a fighter: physical / special / status moves used, physical / special hits received,
// jumps, dodges and HP lost (share of the max HP)
export function esfuerzoDe(a) {
  return a.__esfuerzo ??= { f: 0, e: 0, status: 0, df: 0, de: 0, sal: 0, esq: 0, perdido: 0, hpPrev: null, maxPrev: 0 }
}

// What each human player wants to do, waiting for the next tick. Every human (P1, P2, the other PC) works the same
// way: what arrives between two ticks piles up (the actions add up, up to the protocol's limit) and a tick with nothing
// new repeats the last move and aim without actions.
export class ColaDeIntenciones {
  pendiente = new Map;
  ultima = new Map;
  anotar(id, intencion) {
    let antes = this.pendiente.get(id)?.acciones ?? [];
    this.pendiente.set(id, {
      ...intencion,
      acciones: [...antes, ...intencion.acciones].slice(0, PROTOCOLO.accionesPorIntencion)
    })
  }
  tomar(id) {
    let nueva = this.pendiente.get(id);
    this.pendiente.delete(id);
    let actual = nueva ?? repeatIntention(this.ultima.get(id) ?? intencionNeutra(puntoInicial(0)));
    return this.ultima.set(id, actual), actual
  }
  // The humans that have sent something at least once
  ids() {
    return [...new Set([...this.ultima.keys(), ...this.pendiente.keys()])]
  }
}

// The fight's clock: how many ticks are due, each tick with its intentions, and the result at the end
export class RelojDeTicks {
  ticks = 0;
  eficaces = 0;
  tope;
  // Each human's hand, by id: a move being held keeps following the aim of whoever threw it
  hands = new Map;
  grabador = new Grabador;
  acumulado = 0;
  leyo = !1;
  // Move the first player cast in the last tick (the tutorial's guide asks for it)
  lanzado = null;
  constructor(tope) {
    this.tope = tope, reiniciarErroresDeVista()
  }
  pasos(frames) {
    this.acumulado += Math.min(Math.max(0, frames), 6);
    let n = Math.floor(this.acumulado + 1e-6);
    return this.acumulado = Math.max(0, this.acumulado - n), Math.min(n, this.tope - this.ticks)
  }
  pausar() {
    this.acumulado = 0
  }
  handOf(id) {
    return this.hands.has(id) || this.hands.set(id, intencionNeutra(puntoInicial(0))), this.hands.get(id)
  }
  // The live aim of the human this Pokémon belongs to, if the move they threw follows it. leyo: the first player's was
  // read in this tick (the recorders keep it only then)
  aimOf(combate, e) {
    for (let [id, mano] of this.hands)
      if (mano.apuntaEnVivo && combate?.actoresDe(id).some(t => t === e || cuerpoDe(t) === e)) return id === LOCAL && (this.leyo = !0), mano.apuntar
  }
  // propia: the first player's intention; extras: the other humans' ({ id, intencion }[]); avanzar: moves the world
  paso(combate, ctx, propia, extras, avanzar) {
    let a = redondear(propia);
    this.grabador.tick(this.ticks, a), this.leyo = !1, this.lanzado = null;
    try {
      let activo = () => combate.actorVisibleDe(LOCAL) ?? combate.actoresDe(LOCAL)[0],
        propiaMano = this.handOf(LOCAL);
      tomarIntencion(propiaMano, a, combate.actoresDe(LOCAL).length, activo()?.moves.length ?? 0), combate.update(PASO, !0), this.lanzado = aplicarMano(propiaMano, {
        ctx: ctx,
        partida: combate,
        id: LOCAL,
        activo: activo,
        comoActor: e => e,
        dt: PASO
      });
      for (let x of extras) {
        let id = x && x.id,
          intencion = x && x.intencion;
        if (!id || !intencion || id === LOCAL || !combate.jugador(id)) continue;
        let mano = this.handOf(id);
        tomarIntencion(mano, intencion, combate.actoresDe(id).length, (combate.actorVisibleDe(id) ?? combate.actoresDe(id)[0])?.moves.length ?? 0), aplicarMano(mano, {
          ctx: ctx,
          partida: combate,
          id: id,
          activo: () => combate.actorVisibleDe(id) ?? combate.actoresDe(id)[0],
          comoActor: e => e,
          dt: PASO
        })
      }
      avanzar()
    } finally {
      this.grabador.cerrar(this.leyo), this.ticks++, this.muestrearPs(combate)
    }
  }
  // EV (Effort Training): HP your Pokémon really lost, as a share of their max HP, summed over the whole fight
  // (also what is lost after healing; healing itself adds nothing). If the max HP changes (Dynamax), the previous
  // sample is rescaled so growing or shrinking back does not count as damage.
  muestrearPs(combate) {
    for (let a of combate.actoresDe(LOCAL) ?? []) {
      if (!a) continue;
      let s = esfuerzoDe(a), max = a.maxHp || 1;
      s.hpPrev !== null && s.maxPrev > 0 && max !== s.maxPrev && (s.hpPrev = s.hpPrev * max / s.maxPrev);
      s.hpPrev !== null && a.hp < s.hpPrev && (s.perdido += (s.hpPrev - a.hp) / max), s.hpPrev = a.hp, s.maxPrev = max
    }
  }
  // HP each of your Pokémon has now, 0 (fainted) to 1: also for a fight left halfway (local-fight.js snapshotVida)
  hpLeft(e, yoId = LOCAL, aliadoId = `aliado2`) {
    let pct = (jug, key) => {
      if (!jug) return [];
      let n = e.actorVisibleDe?.(key);
      return jug.equipo.map((m, r) => m.ko ? 0 : Math.max(0, Math.min(1, (r === jug.activo && n?.isAlive ? n.hp : m.hp) / m.maxHp)))
    };
    return [...pct(e.jugador(yoId), yoId), ...pct(e.jugador(aliadoId), aliadoId)]
  }
  // forzado: the side that wins because the other abandoned (network battle). yoId: which side I count for (network: mine).
  fin(e, forzado, yoId = LOCAL, aliadoParam) {
    let t = forzado !== void 0 ? {
      ganador: forzado
    } : e.resultado();
    if (!t && this.ticks < this.tope) return null;
    let aliadoId = aliadoParam ?? (yoId === LOCAL ? `aliado2` : `bot2`),
      miLado = e.jugador(yoId)?.ladoId ?? 0,
      n = {
        // 2 vs 2: also the ally's, next to yours (like the rival's)
        propios: [...(e.jugador(yoId)?.equipo.map(e => e.ko) ?? []), ...(e.jugador(aliadoId)?.equipo.map(e => e.ko) ?? [])],
        rivales: e.vistaDelRival(miLado).flatMap(e => e.slots).map(e => e.visto && e.estado === `ko`)
      },
      r = {
        ticks: this.ticks,
        registro: this.grabador.registro,
        ko: n,
        vista: erroresDeVista(),
        eficaces: this.eficaces,
        // EV (Effort Training): what each of your Pokémon did, by collection slot; the server decides (route only)
        esfuerzo: e.actoresDe(yoId).filter(a => a && a.slotColeccion != null).map(a => {
          let s = esfuerzoDe(a);
          return { slot: a.slotColeccion, f: s.f, e: s.e, df: s.df, de: s.de, vel: s.sal + s.esq + s.status, ps: Math.round(s.perdido * 100), ko: !!a.fainted }
        }),
        iluminacion: !!e.__iluminacion,
        // Missions: your Pokémon that dynamaxed / terastallized in this battle
        usos: (() => {
          let cuenta = (id, campo) => e.jugador(id) ? e.actoresDe(id).filter(a => !!a?.[campo]).length : 0;
          return {
            dinamax: cuenta(yoId, `__dinamaxUsada`) + cuenta(aliadoId, `__dinamaxUsada`),
            tera: cuenta(yoId, `__teraUsada`) + cuenta(aliadoId, `__teraUsada`),
            z: cuenta(yoId, `__zUsada`) + cuenta(aliadoId, `__zUsada`)
          };
        })(),
        // Order = the request's starters: first those in `local`, then yours in `aliado2` (2v2).
        vida: this.hpLeft(e, yoId, aliadoId)
      };
    return t ? {
      ...r,
      ganador: `ganador` in t ? t.ganador === miLado ? 0 : 1 : null,
      motivo: forzado !== void 0 ? `abandono` : `ko`
    } : {
      ...r,
      ganador: null,
      motivo: `tiempo`
    }
  }
}

// Seeded stream for the simulation's draws: the other PC of a network battle and any replay draw the same
export function azarSembrado(s) {
  let semilla = (s ?? 1) ^ 0x9e3779b9;
  return () => {
    semilla = semilla + 0x6D2B79F5 | 0;
    let z = Math.imul(semilla ^ semilla >>> 15, 1 | semilla);
    z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z;
    return ((z ^ z >>> 14) >>> 0) / 4294967296
  }
}

// REPLAY recording: what each human did per tick, only when it changes ({ id: [[tick, intention or null]] }; null = no
// intention from that player in that tick). The first player's goes as the simulation uses it (rounded; rounding again
// gives the same) and their aim only when the tick read it or there was an action, like the game's own recorder:
// otherwise the camera moving changes it every frame and it changes nothing. The others go as they are (used raw).
export class Grabacion {
  ints = {};
  ult = {};
  mira = void 0;
  anotar(tick, propia, extras, leyo) {
    let q = redondear(propia);
    leyo || q.acciones.length > 0 || q.apuntaCaida || !this.mira ? this.mira = q.apuntar : q.apuntar = this.mira;
    let ahora = {
      [LOCAL]: q
    };
    for (let x of extras) x?.id && x.intencion && (ahora[x.id] = x.intencion);
    for (let id of new Set([...Object.keys(ahora), ...Object.keys(this.ult)])) {
      let s = id in ahora ? JSON.stringify(ahora[id]) : `null`;
      this.ult[id] !== s && (this.ult[id] = s, (this.ints[id] ??= []).push([tick, JSON.parse(s)]))
    }
  }
  copia() {
    return JSON.parse(JSON.stringify(this.ints))
  }
}

// REPLAY playback (fights against the CPU and network ones, old recordings too): the intention of each human at a tick
// is the last one recorded at or before it. orden: the humans' order (network: the start-up's), for the extras.
export class LectorDeGrabacion {
  pos = {};
  val = {};
  constructor(ints, orden) {
    this.ints = ints;
    let ids = Object.keys(ints).filter(id => id !== LOCAL);
    this.otros = Array.isArray(orden) ? [...orden.filter(id => ids.includes(id)), ...ids.filter(id => !orden.includes(id))] : ids
  }
  en(id, k) {
    let l = this.ints[id] || [],
      p = this.pos[id] ?? 0;
    for (; p < l.length && l[p][0] <= k; p++) this.val[id] = l[p][1];
    return this.pos[id] = p, this.val[id] ?? null
  }
  valor(id, k) {
    let v = this.en(id, k);
    return v ? JSON.parse(JSON.stringify(v)) : null
  }
  extras(k) {
    return this.otros.filter(id => id !== LOCAL).map(id => ({
      id: id,
      intencion: this.valor(id, k)
    })).filter(x => x.intencion)
  }
}

// Where each tick's intentions come from. tick(k) returns { propia, extras } or null if they are not here yet (network:
// waiting for the other PC).
// - The humans of this PC (and VIEW BATTLE / the tutorial): their queue
export function fuenteLocal(cola) {
  return {
    tick: () => ({
      propia: cola.tomar(LOCAL),
      extras: cola.ids().filter(id => id !== LOCAL).map(id => ({
        id: id,
        intencion: cola.tomar(id)
      }))
    })
  }
}
// - A replay: what was recorded (if the first player has nothing recorded yet, an intention that does nothing)
export function fuenteGrabada(lector, cola) {
  return {
    tick: k => ({
      propia: lector.valor(LOCAL, k) ?? cola.tomar(LOCAL),
      extras: lector.extras(k)
    })
  }
}
// The fight's live processes (attacks and the rules they leave behind) on the effects layer: they stop while the fight
// is paused (menu, the tutorial's guide). deAtaque: how many are still alive, except the kinds that are not an attack.
const SIN_ATAQUE = [ProcesoSinAtaque1, ProcesoSinAtaque2, ProcesoSinAtaque3];
export class CapaDeProcesos {
  pausadas = !1;
  vivas = new Set;
  capa;
  constructor(e) {
    this.capa = e
  }
  get deAtaque() {
    return this.vivas.size
  }
  add(e) {
    SIN_ATAQUE.some(t => e instanceof t) || this.vivas.add(e), this.capa.add({
      update: t => !this.pausadas && e.update(t),
      destroy: () => {
        this.vivas.delete(e), e.destroy()
      }
    })
  }
}

// One step of the world, always in this order: the arena, every fighter, the effects and the stage (its hazards see
// every fighter). n: { dtTicks, dtSeconds, congelada } (frozen: only the world's look moves). vista: the screen's part,
// which does not change the fight: camara(dtTicks) before (camX() is where it ends up), proyectar() and
// encuadrar(dtSeconds) after; playersHere(): who plays on this PC, its first player first (the stage shows each of them
// behind a wall); shared(): the camera frames more than that first player.
export function avanzarMundo(escena, combate, n, vista) {
  let a = n.congelada ? 0 : n.dtSeconds;
  if (medir(`camaraYArena`, () => {
      vista.camara(n.dtTicks), escena.arena.update(vista.camX(), a)
    }), !n.congelada)
    for (let x of escena.actors) x.update(n.dtTicks);
  vista.tramo?.(`actores`), escena.fx.camX = vista.camX(), escena.fx.update(n.dtSeconds), vista.tramo?.(`fx`), medir(`proyeccionYEscenario`, () => {
    vista.proyectar(), escena.escenario?.update(vista.camX(), a, escena.actors, vista.playersHere().map(id => combate.actorDe(id)), combate.reloj, combate.reglas.mapa, vista.shared?.()), vista.encuadrar(n.dtSeconds)
  })
}

// Where a move that is still being held (wind-ups, channels, beams) aims now: the live aim of the human who threw it
// (reloj.aimOf, what their intention of this tick says) or, for a CPU player, the closest rival.
export function punteriaViva(reloj, combate, ctx, e) {
  return reloj?.aimOf(combate, e) ?? miraDelBot(ctx, e)
}

// The AI has no live aim: during wind-ups and channels (Focus Punch, beams, flames) it kept turning to the point
// picked at cast time, often behind it once the rival walked past. It follows the closest rival instead.
// Only CPU players (esBot): a human's aim is reloj.aimOf.
function miraDelBot(c, e) {
  if (!e || !c?.ladoDe || !c.esBot?.(e)) return;
  let lado = c.ladoDe(e),
    mejor, dmin = 1 / 0;
  for (let a of c.actors ?? []) {
    if (a === e || !a.isAlive || a.isRetired || c.ladoDe(a) === lado) continue;
    // Behind a Substitute (or hidden) the real body is not a target: aim at the doll instead
    let s = a.__senuelo,
      b = s?.isAlive && !s.isRetired ? s : a.isInvisible ? null : a;
    if (!b) continue;
    let d = Math.hypot(b.x - e.x, b.z - e.z);
    d < dmin && (dmin = d, mejor = b)
  }
  return mejor ? {
    x: mejor.x,
    z: mejor.z
  } : void 0
}

// Runs the ticks that are due. Each tick: its intentions (or stop and wait if they have not arrived), the weather and
// the passives' tick, the simulation and the world, the recording, and whether the fight ended (terminado()).
// Returns how many ticks ran and whether the first player cast a move in any of them.
export function correrTicks({ reloj, combate, ctx, cuantos, fuente, grabacion, avanzar, terminado }) {
  let hechos = 0,
    lanzo = !1;
  for (; hechos < cuantos;) {
    let k = reloj.ticks,
      ints = fuente.tick(k);
    if (!ints) {
      reloj.pausar();
      break
    }
    climaTick(ctx, ctx.actors, PASO), reloj.paso(combate, ctx, ints.propia, ints.extras, avanzar), lanzo = lanzo || !!reloj.lanzado, grabacion?.anotar(k, ints.propia, ints.extras, reloj.leyo), fuente.trasElTick?.(k), hechos++;
    if (terminado()) break
  }
  return {
    hechos,
    lanzo
  }
}
