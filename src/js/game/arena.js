import { Qa as k } from "/js/game/gated-events.js";
import { Tr as I } from "/js/game/shown-hp.js";
import { Ia as A, Va as j, za as z } from "/js/game/arena-scene.js";
import { wr as M } from "/js/game/canvas-scale.js";
import { cameraDistance, cameraZoom, setCameraDistance, setSceneGrid, toSceneGrid } from "/js/game/camera-distance.js";
import { cameraLift, liftWithGround, onCameraHeight } from "/js/game/camera-height.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { Or as F, eo as V, Fo as U, $a as Ae } from "/js/game/switch-picker.js";
import { Zn as pe, go as ve } from "/js/game/camera-target.js";
import { Yo as he, Zo as Se } from "/js/game/gamepad-rumble.js";
import { to as ge, uo as xe, mo as we, Za as ke, ro as je } from "/js/game/move-input.js";
import { ho as ye, shownInvisible } from "/js/game/fog-veil.js";
import { nr as N, tr as P, Qn as fe, frameOf, placeScene } from "/js/game/camera-follow.js";
import { drawPortraits } from "/js/game/offscreen-indicator.js";
import { TrainerSpeech } from "/js/game/trainer-speech.js";
import { Xa as H } from "/js/game/battle-hud.js";
import { Io as _e } from "/js/game/touch-input.js";
import { co as be } from "/js/game/input-state.js";
import { t as SceneText } from "/js/engine/text.js";
import { Oo as De } from "/js/game/touch-buttons.js";
import { skinDelBot } from "/js/game/bot-skin.js";
import { textoDelCartel } from "/js/game/stadium-art.js";
import { w as G } from "/js/game/shape-anchor.js";
import {
  marcas as climaMarcas,
  quitar as climaQuitar,
  tick as climaTick
} from "/js/effects/weather.js";
import {
  D as e
} from "/js/engine/canvas-pool.js";
import {
  c as i,
  mt as esperarMusicaDePelea,
  o as a
} from "/js/game/trainers.js";
import {
  ColaDeIntenciones,
  Grabacion,
  LectorDeGrabacion,
  PASO,
  RelojDeTicks,
  azarSembrado,
  correrTicks,
  esfuerzoDe,
  fuenteGrabada,
  fuenteLocal,
  intencionNeutra,
} from "/js/game/battle-loop.js";
import {
  CapaDeProcesos,
  PROTOCOLO,
  avanzarMundo,
  punteriaViva
} from "/js/game/battle-loop.js";
import {
  abrirRed,
  armarRed,
  cerrarRed,
  enviarIntenciones,
  esperarRival,
  fuenteDeRed,
  hasNextTick,
  vigilarRed
} from "/js/game/network-lockstep.js";
import {
  $a as o,
  Na as s,
  _o as c,
  uo as l,
  ja as prProy
} from "/js/rules/regions.js";
import {
  h as d,
  v as f
} from "/js/game/catalog.js";
import {
  t as textosDeCombate
} from "/js/game/battle-events.js";
import {
  n as p,
  t as m
} from "/js/game/names.js";
import {
  Bt as h,
  Gt as g,
  Ht as PRtextos,
  Kt as _,
  V as v,
  Wt as y,
  m as ee,
  qt as b,
  t as x
} from "/js/game/hud-stages.js";
import "/js/game/team.js";
import {
  Gt as C,
  Ln as w,
  Wt as ne,
  ft as re,
  vt as busPelea
} from "/js/game/curves.js";
import {
  E as oe,
  a as se,
  i as ue,
  l as de,
  t as T,
  v as E
} from "/js/game/battle-scene.js";
import {
  n as Ce,
  r as Te,
  t as Ee
} from "/js/game/tracking.js";
import {
  armarCombate as B,
  ID_LOCAL as L
} from "/js/game/battle-sides.js";
import {
  Dt as W,
  Ht as Me,
  Lt as Ne,
  Nt as Pe,
  Pt as Fe,
  o as Ie,
  prKeyHud,
  st as Le
} from "/js/game/index.js";

import "/js/game/ai-profile.js";
var Re = class {
  camX = 0;
  // Closer camera: its zoom now, what it looks at (scene px; null: it goes straight there), who it was following last
  // time and where they were, and who it keeps in sight (null: your own fighter)
  zoom = 1;
  mira = null;
  seguidos = null;
  blanco = null;
  encuadrados = null;
  // Someone plays here and the camera frames more than your fighter: two players on this PC, or an ally once your team is out
  shared = !1;
  // The zoom the texts of the scene are drawn for
  nitidez = 1;
  // When a held zoom key moves the camera again (ms)
  repiteTecla = 0;
  // NETWORK BATTLE: who my opponent is (null = local / the usual bot)
  rivalId = null;
  subida = 0;
  filtersKey = ``;
  // Everyone the camera follows has come out once; the fight is over (avisarFin)
  salieron = !1;
  acabo = !1;
  dioramaBase = {
    x: 0,
    y: 0
  };
  p;
  constructor(e) {
    this.p = e;
    let {
      lens: t,
      world: n
    } = e.escena.fx, r = t.add;
    // Water drops on the lens: they do not grow with the zoom and fall around where what wets it is seen now
    t.add = e => r.call(t, this.mira ? {
      ...e,
      x: e.x + this.dioramaBase.x + this.mira.x * (this.zoom - 1)
    } : e), n.on(`childAdded`, e => this.afinar(e))
  }
  // A text of the scene (damage, notices): as sharp with the camera closer as in the usual view
  afinar(e) {
    e instanceof SceneText && (e.resolution = 2 * this.nitidez)
  }
  cursor(e) {
    let {
      mouse: t
    } = this.p.input;
    return this.alMundo(t.x / e, t.y / e)
  }
  alMundo(e, t) {
    return s((e - this.dioramaBase.x) / this.zoom, (t - this.dioramaBase.y) / this.zoom, this.camX)
  }
  // One step of the world (battle-loop.js avanzarMundo) with this screen's camera. Returns the rival's actor.
  avanzar(e, t, n) {
    let {
      escena: r
    } = this.p, i = e.actorVisibleDe(this.rivalId ?? `bot`);
    return avanzarMundo(r, e, n, {
      playersHere: () => this.p.playersHere(),
      shared: () => this.shared,
      camX: () => this.camX,
      camara: dtTicks => this.camara(t, i, dtTicks, e),
      tramo: x => this.p.tramo?.(x),
      proyectar: () => this.proyectar(),
      encuadrar: dt => this.encuadrar(e, t, dt, n.congelada ? 0 : n.dtTicks)
    }), this.p.input.endFrame(), w(`hojas`, () => r.roster.subirUnaHoja()), r.roster.flush(), i
  }
  // Where the camera goes: your fighter or, if the arena says so (sujetosCamara), the middle of those it frames
  camara(e, t, n, combate) {
    let {
      escena: i,
      ctx: a
    } = this.p;
    ye(a, e, this.p.sidesHere?.(combate));
    let half = fe(o(a).halfWidth),
      multi = this.p.sujetosCamara?.(combate),
      seVe = x => x?.isAlive && !x.isInvisible && x.veloDeNiebla !== `oculto`,
      alvo;
    // The closer camera keeps all of them in sight, also who is falling, coming in or hidden: it does not come and go
    // with each one
    this.encuadrados = multi?.lista ?? null;
    this.shared = !!multi && !multi.aLaVista;
    if (multi) {
      let xs = multi.lista.filter(x => !multi.aLaVista || seVe(x)).map(x => x.x);
      // Nobody in sight for a moment: it waits where it is
      if (!xs.length) return;
      // From the leftmost to the rightmost
      alvo = P(`propio`, {
        x: (Math.min(...xs) + Math.max(...xs)) / 2
      }, void 0, half)
    } else alvo = P(this.p.modoCamara, e, seVe(t) ? t : void 0, half);
    this.camX = N(this.camX, alvo, n)
  }
  proyectar() {
    this.filtros(), setSceneGrid(this.zoom === 1 ? 1 : this.zoom * this.p.app.renderer.resolution);
    for (let e of this.p.escena.actors) e.applyProjection(this.camX)
  }
  sinFiltros() {
    this.filtersKey = ``, this.p.app.stage.filters = []
  }
  filtros() {
    let {
      fx: e
    } = this.p.escena, t = `${+!!e.heat.active}${+!!e.lens.active}`;
    t !== this.filtersKey && (this.filtersKey = t, this.p.app.stage.filters = e.screenFilters)
  }
  encuadrar(e, t, n, i) {
    let {
      escena: r
    } = this.p;
    this.teclasDeDistancia(), this.acercar(t, n, i, this.desdeLejos(e, t));
    for (let t of r.retratos) {
      let i = e.entrenadorDe(t.id);
      // The trainer stays on its spot of the floor while the camera moves (battle-scene.js places it a step behind)
      i && (i.container.x = toSceneGrid(prProy(i.pos.x, i.pos.z, this.camX).sx))
    }
    drawPortraits(r.retratos, t => e.entrenadorDe(t), this.dioramaBase, this.zoom, n), e.speech?.draw(r.retratos, r.actors, this.dioramaBase, this.zoom, n);
    let s = r.fx.shakeOffset();
    r.diorama.position.set(this.dioramaBase.x + s.x, this.dioramaBase.y + s.y);
    for (let e of r.actors) e.marca.place(this.p.app.renderer.resolution)
  }
  // The zoom keys move the camera 1% closer or farther; held, they repeat like the keyboard does. Not with a team strip
  // open (a network guest's is P2's): the camera is in the usual view, and a key may be both (input-state.js codigosDe)
  teclasDeDistancia() {
    let {
      input: e,
      escena: a
    } = this.p;
    if (a.picker.t > 0 || a.pickerP2.t > 0) return;
    let t = W(`alejar`), n = W(`acercar`), r = +!!e.justPressed(t) - !!e.justPressed(n), i = performance.now();
    if (r) this.repiteTecla = i + 400;
    else {
      if (r = +!!e.isDown(t) - !!e.isDown(n), !r || i < this.repiteTecla) return;
      this.repiteTecla = i + 33
    }
    setCameraDistance(cameraDistance() + r)
  }
  // When the camera opens to the usual view: at the start, until those it follows are out (before that they are nowhere),
  // while you choose who comes in (longer than a tap), since where they can land does not fit in a closer one, and once
  // the fight is over (by the last KO, the time or the other PC leaving)
  desdeLejos(combate, propio) {
    let {
      picker: e,
      pickerP2: t
    } = this.p.escena;
    this.salieron ||= (this.encuadrados ?? [propio]).every(e => [...combate.lados.keys()].some(t => combate.actorVisibleDe(t) === e));
    return !this.salieron || this.acabo || combate.termino || e.t > .2 || t.t > .2
  }
  // The camera at its distance (camera-distance.js): a window of the usual view on your fighter (propio), or on everyone
  // the camera follows (as close as they all fit). It glides there: the zoom with the time (dt: seconds) and what it
  // looks at with the fight (ticks). On the frames in between (ticks: 0) it goes along with whom it was following, who
  // only move with camX: otherwise the fighter would shake on screens faster than the fight
  acercar(propio, dt, ticks, lejos) {
    let {
      escena: r,
      app: e
    } = this.p, m = this.mira, b = this.blanco, q = e.renderer.resolution;
    (!m || ticks > 0) && (this.seguidos = this.encuadrados?.length ? this.encuadrados : [propio]);
    let t = frameOf(this.seguidos.map(x => this.cuerpoDe(x)), lejos ? 1 : cameraZoom());
    this.zoom = m ? N(this.zoom, t.zoom, dt * 60) : t.zoom, Math.abs(this.zoom - t.zoom) < .001 && (this.zoom = t.zoom), this.blanco = t, this.mira = m ? ticks > 0 ? {
      x: N(m.x, t.x, ticks),
      y: N(m.y, t.y, ticks)
    } : {
      x: m.x + t.x - b.x,
      y: m.y + t.y - b.y
    } : {
      x: t.x,
      y: t.y
    };
    let margin = currentVisualMargin(),
      o = placeScene(this.mira, this.zoom, liftWithGround(this.subida, margin.y), margin);
    // Whole px of the canvas, so everything in the scene moves together
    this.dioramaBase.x = Math.round(o.x * q) / q, this.dioramaBase.y = Math.round(o.y * q) / q, r.diorama.scale.set(this.zoom), r.diorama.position.copyFrom(this.dioramaBase), r.arena.keepEdges(this.dioramaBase, this.zoom);
    let k = Math.round(this.zoom * 20) / 20;
    k !== this.nitidez && (this.nitidez = k, r.fx.world.children.forEach(e => this.afinar(e)))
  }
  // The middle of a fighter's body in the scene and its height, standing still: the camera does not go up and down with
  // its jumps nor with the frames of its attacks
  cuerpoDe(e) {
    let t = prProy(e.x, e.z, this.camX),
      n = (e.data?.altoPx ?? 0) * t.scale * (e.sizeFactor ?? 1);
    return {
      x: t.sx,
      y: t.sy - n / 2,
      height: n
    }
  }
};

function K(e) {
  let t = [];
  return e.isBurned && t.push(`quemadura`), e.isGmax && t.push(`gmax`), e.isPoisoned && t.push(e.isBadlyPoisoned ? `venenoGrave` : `veneno`), e.isParalyzed && t.push(`paralisis`), e.isAsleep && t.push(`sueno`), e.isFrozen && t.push(`congelado`), e.isConfused && t.push(`confusion`), t.push(...(window.__PR_EFECTOS?.lista?.(e) ?? [])), t
}

// Shiny portrait: the actor's own shine (a transformed Ditto keeps its own), unless it is hidden in the Pokédex
// for the form shown. base: the team minis, which always show the base form
function prShinyHud(e, base) {
  let d = base || e?.__transformado ? e?.__dexBase : e?.data?.dex;
  return !!(e && e.__shiny && !window.__PR_SHINY_OCULTO?.has?.(d))
}

// V: who owns each role from my point of view (NETWORK BATTLE). By default, the usual ids.
function q(e, t, n, r, i, a, controles, gestoP2, V = {
  local: `local`,
  aliado2: `aliado2`,
  bot: `bot`,
  bot2: `bot2`
}) {
  let o = e => i.pokemon[e],
    s = e => m(e),
    c = e => o(e)?.tipos ?? [`normal`],
    prMN = e => e.data?.dex >= 7e3 ? s(e.data.clave) : s(e.key),
    // Mega / transform / Orb / MissingNo. slot: the actor's live types; otherwise the dex ones.
    prMT = e => e.data?.dex >= 7e3 || e.__transformado || e.__teraExtra || e.__tiposDePuesto ? e.tipos : c(e.key),
    // Type boosted by Tera Shard/Orb (null if there is no tera or Magic Room cancels it).
    prTera = e => window.__PR_PASIVAS_COMBATE?.tipoTera?.(e) || null,
    // Big HUD portrait: if mega, the mega's key; if transformed (Imposter,
    // Transform), the opponent's. Team thumbnails keep using the base form.
    prMK = prKeyHud,
    // Seconds of Dynamax left, for the tag over the card (0: none)
    dynamaxLeft = e => e.isAlive && !e.isRetired && e.__dinamax && !e.__dinamax.achicando ? Math.max(0, e.__dinamax.queda) : 0,
    u = {
      key: prMK(n),
      shiny: prShinyHud(n),
      nombre: prMN(n),
      seconds: dynamaxLeft(n),
      nivel: n.nivel,
      tipos: prMT(n),
      tipoTera: prTera(n),
      estados: (window.__PR_EFECTOS?.marcarPropio?.(n), K(n)),
      hp: n.hp,
      maxHp: n.maxHp,
      etapas: x(n)
    },
    // Strip of 6 (own + ally) as usual; the 2nd bar only draws the ally's active one
    prEquipoDe = (jug, conGesto, gestoSrc) => {
      if (!jug) return [];
      let fa = e.actoresDe(jug.id),
        gSrc = gestoSrc || a,
        el = conGesto ? gSrc.elegido(jug) : -1;
      return jug.equipo.map((mon, n) => {
        let act = fa[n],
          enCampo = n === jug.activo && act?.isAlive;
        return {
          key: (act && !act.__transformado && (act.__spriteMissing || act.__gorra)) || mon.key,
          shiny: act ? prShinyHud(act, !0) : mon.shiny === !0,
          // What it is now (mega, Dynamax, transformed...), for the touch bench: the same picture as the switch strip's
          forma: act ? prKeyHud(act) : mon.key,
          formaShiny: act ? prShinyHud(act) : mon.shiny === !0,
          nombre: s(mon.key),
          hp: enCampo ? act.hp : mon.hp,
          // Dynamax (or other HP buffs): the actor carries the live max; the roster stays at base
          maxHp: enCampo ? act.maxHp : mon.maxHp,
          ko: mon.ko,
          activo: n === jug.activo,
          elegido: n === el,
          // Of the lower card of its side (2v2)
          lower: jug.id === `aliado2` || jug.id === `bot2`
        }
      })
    },
    g = (() => {
      let propios = prEquipoDe(t, !0),
        al = e.jugador?.(V.aliado2),
        // If P2 is an ally, their gesture marks the chosen one on the shared strip.
        gAliado = controles && window.__PR_MULTIJUGADOR?.esDispositivo?.(controles.aliado2) ? gestoP2 || a : null;
      return al ? propios.concat(prEquipoDe(al, !!gAliado, gAliado)) : propios
    })(),
    prFicha = (act, pct) => act ? {
      key: prMK(act),
      shiny: prShinyHud(act),
      nombre: prMN(act),
      seconds: dynamaxLeft(act),
      nivel: act.nivel,
      tipos: prMT(act),
      tipoTera: prTera(act),
      // INV only for whoever plays it: not in the panel of a rival that is not on this screen (pct)
      estados: act.isFainted ? [] : pct ? K(act).filter(x => x !== `invisible`) : (window.__PR_EFECTOS?.marcarPropio?.(act), K(act)),
      ...(pct ? {
        vida: act.isFainted ? 0 : I(act, n) / Math.max(1, act.maxHp)
      } : {
        hp: act.hp,
        maxHp: act.maxHp,
        etapas: x(act)
      })
    } : null,
    alJ = e.jugador?.(V.aliado2),
    alAct = alJ ? e.actorVisibleDe(V.aliado2) ?? e.actoresDe(V.aliado2)[alJ.activo ?? 0] : null,
    aliado = alJ && alAct ? {
      propio: prFicha(alAct, !1)
    } : null,
    _ = prFicha(r, !0),
    rivales = e.vistaDelRival(t.ladoId),
    v = rivales.flatMap(e => e.slots).map(e => e.visto ? {
      ko: e.estado === `ko`,
      activo: e.activo
    } : {
      ko: !1,
      activo: !1
    }),
    bot2 = e.jugador?.(V.bot2),
    bot2Act = bot2 ? e.actorVisibleDe(V.bot2) ?? e.actoresDe(V.bot2)[bot2.activo ?? 0] : null,
    rivalAliado = bot2 && bot2Act ? {
      rival: prFicha(bot2Act, !0),
      actor: bot2Act
    } : null,
    y = l.limitesDeUso,
    // Local multiplayer (max 2 humans): P2 as bot / ally2 / bot2.
    prEsDisp = v => !!(window.__PR_MULTIJUGADOR?.esDispositivo?.(v)),
    p2Id = controles && prEsDisp(controles.bot) ? `bot` : controles && prEsDisp(controles.aliado2) ? `aliado2` : controles && prEsDisp(controles.bot2) ? `bot2` : null,
    multi = !!p2Id,
    // If P2 is a rival: thumbnails (like P1) instead of pokeballs; includes the rival ally.
    bancoRivalMinis = !1;
  if (p2Id === `bot` || p2Id === `bot2`) {
    let botJ = e.jugador?.(V.bot),
      gP2 = gestoP2 || a,
      banco = prEquipoDe(botJ, p2Id === `bot`, gP2);
    // Human rival: HP in numbers (not %), like P1.
    bot2 && (banco = banco.concat(prEquipoDe(bot2, p2Id === `bot2`, gP2))), v = banco, bancoRivalMinis = !0, _ = prFicha(r, !1), rivalAliado = bot2 && bot2Act ? {
      rival: prFicha(bot2Act, !1),
      actor: bot2Act
    } : null
  }
  let prMovs = act => act.moves.map((mv, i) => ({
      id: mv.id,
      nombre: p(mv.id),
      tipo: mv.tipo,
      // Its name in gold while an unspent gem or Z crystal is for this attack
      boosted: window.__PR_PASIVAS_COMBATE?.boostedByItem?.(e.reglas, act, mv) === !0,
      // Under the name of the chosen one, the Z, Gigamax or Max move it goes out as
      special: i === act.selected ? window.__PR_PASIVAS_COMBATE?.specialName?.(act, mv) : ``,
      ...y ? d(mv, act.esperaDe(mv.id), act.cargasGuardadas(mv.id)?.n ?? act.cargasDe(mv.id)) : {
        cooldown: 0,
        cooldownTotal: 0
      }
    })),
    p2 = null;
  if (p2Id) {
    let jugP2 = e.jugador?.(V[p2Id]),
      actP2 = jugP2 ? e.actorVisibleDe(V[p2Id]) ?? e.actoresDe(V[p2Id])[jugP2.activo ?? 0] : null;
    jugP2 && actP2 && (p2 = {
      id: p2Id,
      // P2's fixed device: key labels do not depend on the last input.
      disp: controles[p2Id],
      movimientos: prMovs(actP2),
      seleccionado: actP2.selected,
      esquiva: prEsquiva(actP2)
    })
  }
  return {
    propio: u,
    equipo: g,
    // HUD strip order: the same on every screen (seat 1 team first, then seat 2); `equipo` keeps own + ally for the touch layer
    equipoVista: (V.local === `aliado2` || V.local === `bot2`) && g.length > t.equipo.length ? g.slice(t.equipo.length).concat(g.slice(0, t.equipo.length)) : g,
    // Same for the two big cards: the seat-1 player's card goes first on every screen
    propioVista: (V.local === `aliado2` || V.local === `bot2`) && aliado ? aliado.propio : u,
    aliadoVista: (V.local === `aliado2` || V.local === `bot2`) && aliado ? { propio: u } : aliado,
    aliado: aliado,
    rival: _,
    bancoRival: v,
    bancoRivalMinis: bancoRivalMinis,
    rivalAliado: rivalAliado,
    movimientos: prMovs(n),
    seleccionado: n.selected,
    cambio: {
      espera: e.esperaDeCambio(t.id),
      enCombate: e.enCombate(t.id),
      cambiando: !!e.cambioDe(t.id)
    },
    esquiva: prEsquiva(n),
    multi: multi,
    dispP1: multi && prEsDisp(controles.local) ? controles.local : null,
    p2: p2
  }
}
var ze = {
  espera: 2
};

function Be(e) {
  return e.proyectiles > 0 || e.reglasVivas > 0 ? !1 : e.actores.every(e => !e.isAlive || e.isRetired || !e.isAttacking && !e.isLocked && !e.isJumping && e.estado === `suelo`)
}
var J = {
  congelada: !1,
  esperando: 0
};

function Ve(e, t, n, r) {
  if (!t) return J;
  if (e.congelada) return e;
  if (n) return {
    congelada: !0,
    esperando: 0
  };
  let i = e.esperando + r;
  return i >= ze.espera ? {
    congelada: !0,
    esperando: 0
  } : {
    congelada: !1,
    esperando: i
  }
}
var He = (e, t) => t && !e.congelada;

function Y(e) {
  return typeof e == `string` ? {
    key: e
  } : e
}
var Ke = class {
    fuentes;
    arenasCalientes = new Set;
    ensayados = new Set;
    calentando = Promise.resolve();
    constructor(e) {
      this.fuentes = e
    }
    async preparar(e, o = {}) {
      let {
        app: t,
        escena: n,
        ctx: r
      } = this.fuentes, i = _(e), a = {
        calentar: null
      };
      // Copy: the ke map is shared; the public one cannot mutate it. publico: how full the stands are (0..1);
      // semilla: the battle's, so its crowd is always the same one; cartel: the text of the big screen; hora: the
      // battle's hour of the day (sky and lamps)
      (o.publico !== void 0 || o.semilla !== void 0 || o.cartel || o.hora !== void 0) && (i = {
        ...i,
        publico: o.publico,
        semilla: o.semilla,
        cartel: o.cartel,
        hora: o.hora
      });
      await z(n, i, async e => {
        let n = await j(t.renderer, e);
        return a.calentar = n.calentar, n.valor
      }), r.mapa = i, !this.arenasCalientes.has(e) && (this.arenasCalientes.add(e), await (a.calentar ?? this.fuentes.calentarLaPrimera)(t.stage))
    }
    ensayarEnFila(e, t, n) {
      let {
        app: r,
        manifest: i,
        conEnsayo: a
      } = this.fuentes, o = this.calentando.then(async () => {
        // A side of the rehearsal takes up to 6: in 2v2 with full teams there are 12, so it goes in groups
        let local = e.map(Y),
          rival = t.map(Y),
          ensayados = a ? this.ensayados : new Set(Me),
          grupos = Math.ceil(Math.max(local.length, rival.length) / 6),
          total = {
            hojasPorEspecie: new Map,
            movimientos: 0,
            sinLanzar: [],
            ms: 0
          },
          grupo = (l, g) => l.length > g * 6 ? l.slice(g * 6, g * 6 + 6) : l.slice(0, 1);
        for (let g = 0; g < grupos; g++) {
          let hecho = await T({
            renderer: r.renderer,
            manifest: i,
            local: grupo(local, g),
            rival: grupo(rival, g),
            ensayados,
            // Every shader is drawn once as soon as it compiles: drawing every frame only left slow phones without time
            rapido: !0,
            progreso: x => n?.((g + x) / grupos)
          });
          for (let [k, v] of hecho.hojasPorEspecie) total.hojasPorEspecie.set(k, [...new Set([...total.hojasPorEspecie.get(k) ?? [], ...v])]);
          total.movimientos += hecho.movimientos, total.sinLanzar.push(...hecho.sinLanzar), total.ms += hecho.ms
        }
        return total
      });
      return this.calentando = o.catch(() => void 0), o
    }
  },
  qe = class {
    deps;
    actual = null;
    etapaActual() {
      return this.actual?.etapa?.() ?? null
    }
    dir = null;
    reloj = 0;
    pausa = J;
    constructor(e) {
      this.deps = e
    }
    get guia() {
      return this.actual
    }
    get dirigido() {
      return this.dir
    }
    poner(e) {
      this.actual = e, this.reloj = 0, this.deps.capaHud.appendChild(e.el)
    }
    soltar() {
      this.actual?.cerrar(), this.actual?.el.remove(), this.actual = null, this.dir = null, this.pausa = J, this.deps.reglas.pausadas = !1
    }
    pausaDelCuadro(e, t) {
      let n = this.dir;
      if (!n) return !1;
      let r = n.congelada;
      return this.pausa = Ve(this.pausa, r, this.deps.quieta(), t), e.ponerPasivo(`bot`, n.rival === `pasivo` || He(this.pausa, r)), this.deps.reglas.pausadas = this.pausa.congelada, this.pausa.congelada
    }
    paso(e, t, n, r) {
      let i = this.actual;
      if (!i) return;
      this.reloj += r.dt;
      let {
        gesto: a,
        manifest: o
      } = this.deps, {
        x: s,
        z: c
      } = r.mando.mover, l = a.elegido(t), u = e => m(e), d = t.equipo.flatMap((e, n) => n === t.activo ? [] : [{
        nombre: u(e.key),
        elegido: n === l,
        ko: e.ko
      }]), f = i.cuadro({
        ahora: this.reloj,
        dt: r.dt,
        movio: !r.congelada && (s !== 0 || c !== 0),
        lanzo: r.lanzo,
        rueda: r.rueda,
        salto: !r.congelada && r.mando.saltar,
        esquivo: !r.congelada && r.mando.esquivar,
        cambiando: e.cambioDe(L) !== null,
        vida: n.maxHp > 0 ? n.hp / n.maxHp : 0,
        puedeCambiar: e.esperaDeCambio(L) === 0,
        bancoSano: d.some(e => !e.ko),
        ko: e.debeElegir(L),
        termino: e.termino
      }, d, r.congelada);
      f.rival !== `oculto` && e.soltarSalida(`bot`), this.dir = f
    }
  };

function X(e, t, n) {
  let {
    roster: r,
    actors: i,
    fx: a,
    retratos: o
  } = t, s = [...e.lados.keys()].flatMap(t => e.actoresDe(t));
  e.destroy();
  for (let e of o) e.inset.hide();
  for (let e of s) {
    r.descartar(e);
    let t = i.indexOf(e);
    t >= 0 && i.splice(t, 1)
  }
  a.vaciar(), n.sinFiltros(), r.flush()
}
var Je = 15;

function Z(e) {
  return {
    koPropios: e.jugador(`local`)?.equipo.filter(e => e.ko).length ?? 0,
    koRivales: e.jugador(`bot`)?.equipo.filter(e => e.ko).length ?? 0,
    duracionS: e.reloj
  }
}
var Ye = class {
  fuentes;
  seguimiento = null;
  activoVisto = null;
  cuadrosSeguidos = 0;
  inicioCargaMs = void 0;
  constructor(e) {
    this.fuentes = e
  }
  marcarInicio() {
    this.inicioCargaMs = performance.now()
  }
  gesto(e) {
    this.seguimiento?.gesto(e)
  }
  empezar(e, t, n = `bot`) {
    let {
      renderer: r,
      ctx: i,
      actorLocal: a
    } = this.fuentes;
    this.activoVisto = null, this.seguimiento = new Ee({
      renderer: r,
      lanzamientos: Te(i, e => e === a()),
      modo: n,
      nivel: n === `historia` ? null : t ?? `normal`,
      formato: e.jugador(`local`)?.equipo.length ?? 1,
      mapa: this.fuentes.mapa(),
      estado: () => Z(e),
      eventos: Ce(i, e => e === a()),
      entrada: this.fuentes.entrada,
      etapaGuia: this.fuentes.etapaGuia,
      ...this.inicioCargaMs === void 0 ? {} : {
        inicioCargaMs: this.inicioCargaMs
      }
    }), n === `historia` && Ie(`pelea`)
  }
  cerrar(e, t, n) {
    let r = this.seguimiento;
    this.seguimiento = null, r && t && r.terminar({
      resultado: e,
      ...Z(t),
      ...n ? {
        salida: n
      } : {}
    })
  }
  cuadro(e, t) {
    let n = this.seguimiento;
    if (!n || !t) return;
    if (n.cuadro(e.elapsedMS, e.lastTime, this.fuentes.fx.activeEffects, this.fuentes.zoom()), ++this.cuadrosSeguidos % Je === 0) {
      let e = t.jugador(`local`)?.activo ?? null;
      e !== null && e !== this.activoVisto && (this.activoVisto !== null && n.cambio(), this.activoVisto = e)
    }
    if (!t.termino) return;
    let r = t.resultado();
    this.cerrar(!r || `empate` in r ? `empate` : r.ganador === t.jugador(`local`)?.ladoId ? `ganaste` : `perdiste`, t)
  }
};

// Whether a player has to choose who comes in after a KO (with nobody left, their ally fights on: nothing to choose)
function eligeOtro(e, t) {
  return e.debeElegir(t) && e.jugador(t).equipo.some(e => !e.ko)
}

// Switch strip of a human player: their gesture (TAB, the wheel, the touch strip) and the picker that shows the team.
// P2 has their own gesture and picker, on the right and mirrored. The strip always sits flush with its side's edge, right
// below the HP bars (switch-strip.js measures the height of 1 or 2 bars), single or multiplayer.
function tiraDeCambio(e, t, n, r, i, {
  jugId = L,
  gesto = null,
  p2 = !1
} = {}) {
  let {
    hud: s
  } = e, g = p2 ? gesto : e.gesto, o = p2 ? e.pickerP2 : e.picker, c = r.cursor, l = {
    ahora: t.reloj,
    ...r.tira,
    rueda: 0,
    tiraForzada: eligeOtro(t, jugId)
  }, u = g.abierta(l), d = g.paso({
    ...l,
    rueda: u ? r.rueda : 0
  }, n);
  Ae(g, n);
  let f = [],
    // The notice always says why it cannot switch. Held by a move or an ability it is asked all the same: the fight also says
    // it over the Pokémon, on both screens
    pedir = (slot, caida) => {
      let no = slot === null || !t.puedePedir(jugId, slot);
      (no || t.whyNoSwitch(jugId)) && s.avisar(F(t, n, slot));
      if (no) return;
      f.push({
        a: `cambiar`,
        slot: slot,
        ...caida ? {
          caida: caida
        } : {}
      })
    };
  d.tipo === `lanzar` && pedir(d.slot, c), d.tipo === `rapido` && pedir(d.slot, null), r.cambio && pedir(r.cambio.slot, r.cambio.caida ?? null);
  let m = t.entrenadorDe(jugId),
    // Touch: dragging a bench portrait shows the zone and the mark where it would come out, like holding TAB
    enVuelo = p2 ? null : r.caidaRetrato ?? null;
  if (o)
    if ((u || enVuelo) && m) {
      let datos = {
        jugador: n,
        actores: t.actoresDe(jugId),
        entrenador: m.pos,
        marcado: p2 ? g.marcado ?? g.elegido(n) : g.marcado,
        espera: t.esperaDeCambio(jugId),
        eligeEn: l.tiraForzada ? t.esperaTrasKo(jugId) : null,
        caida: p2 ? c || m.pos : enVuelo || c,
        arrastre: !!enVuelo,
        mapa: t.reglas.mapa,
        brilla: prShinyHud,
        camX: e.camX()
      };
      // P2: on the right (same margin as P1 on the left), mirrored
      p2 && Object.assign(datos, {
        espejo: !0,
        ladoDerecho: !0
      }), o.draw(datos, i)
    } else o.hide();
  return {
    abierta: u,
    acciones: f,
    apuntaCaida: l.tabApretado
  }
}

// What a human player wants to do in this frame, from their device's reading (raw): switches, dodge, jump, the move
// and the aim. opc.sinPicker: P2's strip (their own gesture, opc.gesto).
function intencionDe(e, t, n, i, a, o, s) {
  let c = tiraDeCambio(e, t, n, a, o, {
    jugId: s?.jugId || L,
    gesto: s?.gesto,
    p2: !!s?.sinPicker
  });
  ge(a, i, c.abierta);
  let l = [...c.acciones],
    lanza = a.lanzar ? i.moves[a.lanzar.slot ?? i.selected] : null;
  // No PP left: warn only this PC's human (the simulation just ignores the launch)
  f() && lanza && i.isAlive && !i.isLocked && i.ppOf(lanza.id) <= 0 && e.hud.avisar(textosDeCombate().sinPp(p(lanza.id)));
  return a.esquivar && l.push({
    a: `esquivar`
  }), a.saltar && l.push({
    a: `saltar`
  }), a.lanzar ? l.push({
    a: `lanzar`,
    slot: a.lanzar.slot ?? i.selected
  }) : a.reactivar && l.push({
    a: `salida`
  }), f() && a.descansar && l.push({
    a: `descansar`
  }), {
    mover: a.mover,
    apuntar: a.lanzar?.punto ?? a.cursor,
    acciones: l.slice(0, PROTOCOLO.accionesPorIntencion),
    apuntaCaida: c.apuntaCaida
  }
}

// Dodge for the HUD. With Choice Scarf there is an extra charge: while it lasts, the dodge is not shown while waiting
// The bar fills with the fighter's own recharge (by its Speed, curves.js esquivaTotal)
function prEsquiva(n) {
  let total = n.esquivaTotal;
  let max = 1 + (n.dashExtraMax ?? 0);
  if (window.__PR_CLIMA?.sinEsquiva?.(n) || window.__PR_PASIVAS_COMBATE?.bloqueaEsquiva?.(n) || window.__PR_CLIMA?.bloqueaEsquivaYSalto?.(n)) return {
    cooldown: total,
    cooldownTotal: total,
    cargas: 0,
    cargasMax: max
  };
  let cd = n.dashCooldown,
    hay = (cd <= 0 ? 1 : 0) + (n.dashExtra ?? 0);
  return {
    cooldown: hay > 0 ? 0 : cd,
    cooldownTotal: total,
    cargas: hay >= max ? max : hay + Math.max(0, 1 - cd / total),
    cargasMax: max
  }
}


var at = 2,
  at = 2,
  ot = 3e3,
  st = `Faint`,
  ct = 2e3,
  lt = 300,
  ut = class {
    app;
    hud;
    escena;
    manifest;
    forzada;
    primera;
    ctx;
    input;
    teclado;
    tactil = new _e;
    capaTactil;
    detector = new Pe;
    mando = Se();
    pausadaPorGiro = !1;
    mundo;
    control;
    reglas;
    guia;
    ensayos;
    telemetria;
    fichaEnNiebla = new ve;
    // The second rival (2 against 2)
    secondRivalCard = new ve;
    medir = null;
    localEsBot = !1;
    // Generic start-up map: { local|bot|aliado2|…: "teclado"|"mando" }
    controles = null;
    conEnsayo = !0;
    historia = null;
    // NETWORK BATTLE: state of the battle between two PCs (null = regular battle)
    red = null;
    cssScale = 1;
    activa = !1;
    combate = null;
    alTerminar = null;
    fallosDeCuadro = 0;
    tanda = 0;
    armandoPartida = Promise.resolve();
    constructor(e) {
      let {
        app: t,
        escena: n
      } = e;
      this.app = t, this.hud = e.hud, this.escena = n, this.manifest = e.manifest, this.primera = e.primera, this.forzada = e.forzada, this.reglas = new CapaDeProcesos(n.fx), this.ctx = {
        fx: n.fx,
        procesos: this.reglas,
        actors: n.actors,
        matriz: e.manifest.efectividad,
        mapa: n.mapa,
        aimOf: e => this.punteriaViva(e),
        // An invisible Pokémon that this screen shows see-through
        showsInvisible: e => shownInvisible(this.ctx, this.sidesHere(this.combate), e)
      }, de(this.ctx), he(this.ctx, () => this.padActor()), this.input = new be(k(() => this.activa)), this.input.attachPointer(t.canvas), this.teclado = new we(this.input, () => this.cursorWorld()), this.mundo = new Re({
        app: t,
        escena: n,
        ctx: this.ctx,
        input: this.input,
        modoCamara: pe(new URLSearchParams(location.search).get(`camara`)),
        sujetosCamara: e => this.sujetosCamara(e),
        playersHere: () => this.playersHere(),
        sidesHere: e => this.sidesHere(e),
        tramo: e => this.medir?.tramo(e)
      }), this.control = {
        ctx: this.ctx,
        gesto: n.gesto,
        picker: n.picker,
        pickerP2: n.pickerP2,
        aims: n.aims.map(marks => ({
          ctx: this.ctx,
          ...marks
        })),
        hud: this.hud,
        camX: () => this.mundo.camX
      }, this.guia = new qe({
        gesto: n.gesto,
        manifest: e.manifest,
        reglas: this.reglas,
        quieta: () => this.quietaAhora(),
        capaHud: e.capaHud
      }), this.capaTactil = new De(this.tactil), e.capaHud.append(this.capaTactil.el, this.capaTactil.cartel), this.detector.alCambiar(() => this.alCambiarDeEntrada()), onCameraHeight(() => this.ponerSubida()), document.addEventListener(`visibilitychange`, () => this.tactil.reiniciar()), this.ensayos = new Ke({
        app: t,
        manifest: e.manifest,
        escena: n,
        ctx: this.ctx,
        conEnsayo: this.conEnsayo,
        calentarLaPrimera: e.calentarLaPrimera
      }), this.telemetria = new Ye({
        renderer: t.renderer,
        ctx: this.ctx,
        fx: n.fx,
        mapa: () => g(n.mapa),
        zoom: () => Math.round(this.mundo.zoom) - 1,
        actorLocal: () => this.actorLocal(),
        entrada: () => Fe(this.detector.modo),
        etapaGuia: () => this.guia.etapaActual()
      }), this.tactil.gestos.oyenteDeGestos = e => this.telemetria.gesto(e), this.alCambiarDeEntrada(), this.cssScale = this.ajustar(), window.addEventListener(`resize`, () => {
        // The room for the names of the moves changes with the window
        this.activa && (this.cssScale = this.ajustar(), this.hud.sucio = !0)
      }), t.ticker.add(e => {
        this.tRaf = performance.now();
        try {
          this.cuadro(e.deltaTime)
        } catch (e) {
          this.fallosDeCuadro++ % lt === 0 && window.PR_CONSOLA.error(`errorCuadroArena`, null, e), this.input.endFrame()
        }
      }), t.ticker.add(() => this.prMarca()), t.ticker.add(e => this.telemetria.cuadro(e, this.combate)), t.ticker.stop(), this.exponerEnDev()
    }
    async iniciar(e, t, n, r = {}) {
      this.telemetria.marcarInicio();
      {
        let v = !!r.entrenamiento?.ver;
        v !== this.localEsBot && this.hud.limpiar(), this.localEsBot = v
      }
      this.controles = r.controles && typeof r.controles == `object` ? r.controles : null;
      // NETWORK BATTLE: the room (pantalla-online.js) leaves the connection ready in __PR_RED_PARTIDA
      // (a replay of one has no connection: it is played like any other replay)
      this.red = r.red && window.__PR_RED_PARTIDA?.red && !window.__PR_RED_PARTIDA.repeticion ? armarRed(r.red, !1) : null;
      this.mundo.rivalId = this.red ? this.red.V.bot : null;
      // Every fight starts with the camera in the middle (not where the last one was left), at its distance
      this.mundo.camX = 0, this.mundo.mira = null, this.mundo.salieron = this.mundo.acabo = !1;
      // Draws made while setting up the fight come from its seed (network: the same on both PCs; any fight: a replay)
      window.__PR_AZAR_RED = r.historia ? r.historia?.lados?.semilla ?? null : null;
      // Replay (against the CPU or a network one; replay-files.js, online-screen.js): known before the Pokémon enter
      // (combat-log.js does not keep it as your last battle)
      window.__PR_REPRO_ACTIVA = !!r.historia && !this.red && (window.__PR_REPRO?.tipo === `local` || window.__PR_REPRO?.tipo === `red`) && window.__PR_REPRO.semilla === r.historia?.lados?.semilla;
      {
        // A replay is watched like a spectator: no moves, no reserve Pokémon, no switch panel
        let esp = !!this.red?.espectador || window.__PR_REPRO_ACTIVA;
        esp !== !!this.hudEsp && this.hud.limpiar(), this.hudEsp = esp
      }
      // Whose the gamepad is changes with the fight (local multiplayer), and in a replay or WATCH BATTLE nobody plays
      // here: the touch buttons follow it
      this.alCambiarDeEntrada();
      let o = ++this.tanda;
      a(`pelea`), i([...e, ...t].map(e => typeof e == `string` ? e : e.key)), this.soltarLoAnterior();
      // A phone's screen stays on in every battle, also one that is only watched (nobody touches it); not in the menus
      window.__PR_KEEP_AWAKE?.(`battle`, !0);
      let s = await this.armarLaPartida(e, t, r);
      if (o !== this.tanda) X(s, this.escena, this.mundo);
      else {
        // The small HP bar over the head turns yellow and red for whoever plays on this PC and their side, not for their rivals
        for (let [id, side] of s.lados)
          for (let e of s.actoresDe(id)) e.vidaConAlarma = this.sidesHere(s).includes(side);
        {
          let hu = id => this.esHumano(id);
          r.entrenamiento?.ia === `moverse` ? (!hu(`bot`) && s.ponerEvasivo(`bot`), !hu(`bot2`) && s.ponerEvasivo(`bot2`), !hu(`aliado2`) && s.ponerEvasivo(`aliado2`)) : r.entrenamiento?.ia === `ninguna` && (!hu(`bot`) && s.ponerQuieto?.(`bot`), !hu(`bot2`) && s.ponerQuieto?.(`bot2`), !hu(`aliado2`) && s.ponerQuieto?.(`aliado2`))
        }
        // 2v2: the ally's and the second rival's moves are rehearsed too (otherwise their first use stutters)
        let prMas = l => (l ?? []).flatMap(x => x?.equipo ?? []);
        this.ctx.clima = null, this.ctx.terreno = null, this.ctx.sala = null, this.combate = s, // Every fight runs on the tick clock; one that does not come from the server (the tutorial) has no time limit
        this.historia = new RelojDeTicks(r.historia ? r.historia.ticks : 1 / 0), this.redIniciar(r), this.contarEficaces(s), await this.ensayarYPrecargar([...e, ...prMas(r.historia?.lados?.aliados)], [...t, ...prMas(r.historia?.lados?.extra)], s, r.progreso);
        if (o === this.tanda && this.combate === s) {
          // With music enabled, wait until the theme can play.
          await esperarMusicaDePelea(), await this.redEsperarRival(o, s, r);
          if (o === this.tanda && this.combate === s) {
            this.asentar(s, r), await se(at);
            if (o === this.tanda && this.combate === s) {
              // Not in the tutorial: its guide does the talking
              r.guia === void 0 && (s.speech = new TrainerSpeech(s, this.ctx, this.manifest, this.escena.speechLayer, s.lados.get(this.red?.yo ?? L) ?? 0, this.app.renderer));
              this.alTerminar = n, this.activa = !0, this.telemetria.empezar(s, r.nivel, r.historia ? `historia` : `bot`), this.input.endFrame(), this.app.ticker.start(), (this.red || window.__PR_PAUSA_FUERA_FOCO === !1) && this.redLatido(!0), this.pantallaDelEstadio(s, r.nombres)
            }
          }
        }
      }
    }
    // The big screen of the stadium (stadium-art.js LucesVivas): the start with how many Pokémon each side has, and
    // each KO with the name, how many its side has left and the score. My side first (a network battle's guest
    // sees its own; a spectator, the host's)
    // nombres (local-fight.js): { propio, rival } of each side ({ texto, n }) and, in a network battle, lados (by side
    // id), for the winner of the last KO. How many won (WINS! / WIN!) is counted from the side's trainers in the fight,
    // the same in every mode (allies, CPU partners, network)
    pantallaDelEstadio(s, nombres) {
      let pantalla = this.escena.arena?.lucesVivas?.prVivas;
      if (!pantalla) return;
      let mio = s.lados.get(this.red?.yo ?? L) ?? 0,
        vivos = id => (s.reglas.partida.lados.find(l => l.id === id)?.jugadores ?? []).reduce((a, j) => a + j.equipo.filter(p => !p.ko).length, 0),
        otro = s.reglas.partida.lados.find(l => l.id !== mio)?.id;
      pantalla.empezar(vivos(mio), vivos(otro));
      // Its live view of the field: those out now on each side (not one inside its ball, underground or invisible)
      let enCampo = lado => [...s.lados.keys()].filter(id => s.lados.get(id) === lado).map(id => s.actorDe(id)).filter(a => a?.isAlive && a.sprite.visible && a.container.visible).map(a => {
        return { cuadro: a.currentTexture, pies: -a.feetOffset.y, altura: a.altura }
      });
      pantalla.campo = () => [enCampo(mio), enCampo(otro)];
      let nombreDe = lado => {
          let red = nombres?.lados?.[lado],
            uno = red ? { texto: red } : nombres ? lado === mio ? nombres.propio : nombres.rival : null,
            n = s.reglas.partida.lados.find(l => l.id === lado)?.jugadores?.length;
          return uno ? { texto: uno.texto, n: n || uno.n || 1 } : null
        };
      s.alKoPantalla = id => {
        let a = s.actorDe(id);
        if (!a) return;
        let lado = s.lados.get(id),
          nombre = a.data?.dex >= 7e3 ? m(a.data.clave) : m(a.key),
          contrario = lado === mio ? otro : mio;
        // The side that fainted has nobody left: the battle is over (the other side wins, if it has anyone left)
        if (vivos(lado) === 0) return pantalla.fin(nombre, vivos(contrario) > 0 ? nombreDe(contrario) : null);
        pantalla.ko(nombre, vivos(lado), vivos(mio), vivos(otro))
      };
      // A super effective hit with damage: who landed it, on the screen. Released with the other listeners of the fight
      let c = busPelea(this.ctx).escuchar(n => {
          if (n.tipo !== `impacto` || !(n.efectividad > 1) || !(n.dano > 0) || !n.quien) return;
          for (let id of s.lados.keys()) {
            let a = s.actoresDe(id).find(a => a === n.quien || re(a) === n.quien);
            if (a) return pantalla.superEficaz(a.data?.dex >= 7e3 ? m(a.data.clave) : m(a.key))
          }
        }),
        antes = this.soltarEficaces;
      this.soltarEficaces = () => { antes?.(), c() }
    }
    contarEficaces(e) {
      this.soltarEficaces?.(), this.soltarEficaces = null;
      let t = this.historia;
      if (!t) return;
      let a = busPelea(this.ctx).escuchar(n => {
          n.tipo === `impacto` && n.efectividad > 1 && n.dano > 0 && e.actoresDe(`local`).some(e => e === n.quien || re(e) === n.quien) && t.eficaces++
        }),
        // EV (Effort Training): each move used counts once (not per target or per hit), a status one for Speed; each hit
        // received with damage counts (also each hit of a multi-hit move); returned damage does not
        mov = this.manifest?.movimientos ?? {},
        mio = x => x ? e.actoresDe(`local`).find(e => e === x || re(e) === x) : void 0,
        b = busPelea(this.ctx).escuchar(n => {
          let x;
          n.tipo === `lanzo` ? (x = mio(n.quien)) && (n.move?.clase === `fisico` ? esfuerzoDe(x).f++ : n.move?.clase === `especial` ? esfuerzoDe(x).e++ : n.move?.clase === `estado` && esfuerzoDe(x).status++)
            : n.tipo === `impacto` ? !n.devolucion && n.dano > 0 && (x = mio(n.a)) && ((n.clase ?? mov[n.movimiento]?.clase) === `fisico` ? esfuerzoDe(x).df++ : (n.clase ?? mov[n.movimiento]?.clase) === `especial` && esfuerzoDe(x).de++)
            : n.tipo === `salto` ? (x = mio(n.quien)) && esfuerzoDe(x).sal++
            : n.tipo === `esquiva` && (x = mio(n.quien)) && esfuerzoDe(x).esq++
        });
      this.soltarEficaces = () => { a(), b() }
    }
    salir() {
      window.__PR_KEEP_AWAKE?.(`battle`, !1), this.redSoltar(), this.soltarEficaces?.(), this.soltarEficaces = null, this.tanda++, window.dispatchEvent(new Event(`blur`)), this.activa = !1, this.alTerminar = null, this.historia = null, this.app.ticker.stop(), this.telemetria.cerrar(`abandono`, this.combate, `saltar`), this.control.picker.hide(), this.control.pickerP2?.hide(), this.hideAims(), this.descartar(), this.soltarGuia(), this.hud.limpiar(), this.tactil.reiniciar(), this.capaTactil.girar(!1), this.pausadaPorGiro = !1
    }
    soltarLoAnterior() {
      this.soltarEficaces?.(), this.soltarEficaces = null, this.activa = !1, this.alTerminar = null, this.historia = null, this.telemetria.cerrar(`abandono`, this.combate, `saltar`), this.app.ticker.stop(), this.control.picker.hide(), this.control.pickerP2?.hide(), this.hideAims(), this.descartar(), this.soltarGuia(), this.tactil.reiniciar(), this.pausadaPorGiro = !1
    }
    armarLaPartida(e, t, n) {
      let r = n.mapa ?? this.primera ?? this.forzada ?? b(C(this.ctx));
      this.primera = null, n.alSortearArena?.(h(r)), this.hud.ponerArena(h(r));
      // NETWORK BATTLE: both sides are human (the other one arrives over the network)
      // (a replay of one has no connection: its start-up says who they were)
      let humanos = n.red ? this.red?.humanos ?? (Array.isArray(n.red.humanos) && n.red.humanos.length ? n.red.humanos : [L, `bot`]) : window.__PR_MULTIJUGADOR?.humanosDe?.(n.controles ?? this.controles) ?? null;
      let i = this.armandoPartida.then(async () => (await this.ensayos.preparar(r, {
        publico: n.publico,
        semilla: n.historia?.lados?.semilla,
        cartel: textoDelCartel(n.cartel, n.red),
        hora: n.hora
      }), B(this.escena.roster, this.ctx, this.escena.actors, null, e, t, n.nivel ?? n.entrenamiento?.perfilVer, {
        localEsBot: this.localEsBot,
        retenerBot: n.guia !== void 0,
        skinBot: n.skin ?? (n.historia?.lados ? void 0 : skinDelBot(this.ctx)),
        humanos,
        ...n.historia ? {
          historia: n.historia.lados
        } : {}
      })));
      return this.armandoPartida = i.catch(() => void 0), i
    }
    esHumano(id) {
      let c = this.controles;
      return !!(c && window.__PR_MULTIJUGADOR?.esDispositivo?.(c[id]))
    }
    dispositivoDe(id) {
      let c = this.controles;
      return c && window.__PR_MULTIJUGADOR?.esDispositivo?.(c[id]) ? c[id] : null
    }
    async ensayarYPrecargar(e, t, n, r) {
      // The trainers' sheets go first and are waited for on their own (not inside the Pokémon's time limit): otherwise,
      // with many sheets to load, the fight starts with the stand-in and the trainer changes after its first throw
      let hojas = Promise.race([n.cargarHojas?.(), new Promise(e => setTimeout(e, 1e4))]);
      let i = await this.ensayos.ensayarEnFila(e, t, r).catch(e => (window.PR_CONSOLA.warn(`noEnsayoEfectos`, null, e), {
          hojasPorEspecie: new Map,
          movimientos: 0,
          sinLanzar: [],
          ms: 0
        })),
        a = Promise.all([...[...n.lados.keys()].flatMap(e => n.actoresDe(e)).map(e => this.escena.roster.pedirHojas(e, [...i.hojasPorEspecie.get(e.key) ?? [], st, `Hop`])), Le([...e, ...t].map(e => typeof e == `string` ? {
          key: e,
          shiny: !1
        } : {
          key: e.key,
          shiny: e.shiny === !0
        }))]);
      await Promise.race([a, new Promise(e => setTimeout(e, ot))]), await hojas, await this.escena.roster.subirHojas(ue, ct)
    }
    asentar(e, t) {
      this.escena.gesto.reiniciar(), this.asegurarGestoP2(), this.gestoP2.reiniciar(), this.mundo.camX = 0, t.guia && this.guia.poner(t.guia), t.alArrancar?.(), this.cssScale = this.ajustar();
      let n = e.jugador(L),
        r = e.actorVisibleDe(`local`) ?? e.actoresDe(`local`)[0],
        yo = this.red?.yo ?? L,
        mio = e.actorVisibleDe(yo) ?? e.actoresDe(yo)[0];
      // This still picture is already the usual view (desdeLejos)
      mio && (this.mundo.camara(mio, void 0, 0, e), this.mundo.acercar(mio, 0, 0, !0));
      n && r && this.prHud(q(e, n, r, e.actorVisibleDe(`bot`), this.manifest, this.escena.gesto, this.controles, this.gestoP2), 0), this.app.renderer.render(this.app.stage)
    }
    prHud(p, s) {
      // A network-battle spectator sees the "watch only" HUD (like WATCH in Training)
      if (!this.localEsBot && !this.red?.espectador && !window.__PR_REPRO_ACTIVA) return this.hud.render(p, s);
      let e = p.propio,
        al = p.aliado,
        ra = p.rivalAliado,
        fichaPct = (m, vida) => m ? {
          key: m.key,
          shiny: m.shiny,
          nombre: m.nombre,
          seconds: m.seconds,
          nivel: m.nivel,
          tipos: m.tipos,
          tipoTera: m.tipoTera,
          estados: m.estados,
          vida: vida
        } : null;
      this.hud.renderEspectador({
        izquierda: fichaPct(e, e.hp / Math.max(1, e.maxHp)),
        // Strip of 6 in one row (own + ally), as before
        bancoIzquierda: p.equipo.map(e => ({
          ko: e.ko,
          activo: e.activo
        })),
        izquierdaAliado: al ? fichaPct(al.propio, al.propio.hp / Math.max(1, al.propio.maxHp)) : null,
        derecha: p.rival,
        bancoDerecha: p.bancoRival,
        derechaAliado: ra ? ra.rival : null
      }, s)
    }
    lento = 1;
    lentoDesde = null;
    // A human's slow-motion reason: switch (TAB) or aiming a ready attack.
    motivoLento(e, t, n, jugId = L) {
      let r = e.apuntando ? n?.moves[e.apuntando.slot ?? n.selected] : null,
        i = localStorage.getItem(`pr.camaraLenta`) === `1` && !!n?.isAlive,
        a = i && !!r && n.recursos.alcanza(r) && !n.menores.estaAnulado(r.id) && !n.menores.enamorado,
        o = i && !!e.tira?.tabApretado && !!t?.equipo?.some((mon, idx) => !mon.ko && idx !== t.activo) && this.combate?.esperaDeCambio(jugId) === 0 && !window.__PR_PASIVAS_COMBATE?.bloqueaCambio?.(this.combate?.reglas, n);
      return o ? `cambio` : a ? `apuntar` : null
    }
    // Applies the strongest among several humans (switch > aim). Same for P1/P2.
    aplicarLento(motivos) {
      let s = performance.now(),
        lista = (motivos || []).filter(Boolean),
        hayCambio = lista.indexOf(`cambio`) >= 0,
        hayApuntar = lista.indexOf(`apuntar`) >= 0;
      if (hayCambio) return this.lentoDesde = null, this.cambioDesde ??= s, void (this.lento = s - this.cambioDesde < 5000 ? 0.25 : 1);
      if (this.cambioDesde = null, !hayApuntar) this.lentoDesde = null, this.lento = 1;
      else this.lentoDesde ??= s, this.lento = Math.min(1, .25 + .75 * (s - this.lentoDesde) / 3e3)
    }
    // THE battle frame, the same for every fight: against the CPU, local multiplayer, NETWORK BATTLE, spectator, replays
    // and the tutorial. Two questions decide the differences: where each tick's intentions come from (this PC's humans,
    // a recording or the network: this.fuente, battle-loop.js) and who is watching (a player or a spectator: the HUD).
    // Once the fight is over (historia is null) the world keeps moving on its own until the arena closes.
    cuadro(e) {
      let combate = this.combate;
      if (!combate) return void this.input.endFrame();
      let reloj = this.historia,
        red = this.red,
        yo = red?.yo ?? L,
        vivo = id => combate.actorVisibleDe(id) ?? combate.actoresDe(id)[0],
        jug = combate.jugador(yo),
        act = vivo(yo);
      if (!jug || !act) return void this.input.endFrame();
      let paso = Math.min(e, 6),
        dt = paso / 60,
        // SPEED (SETTINGS › RULES): slows the whole battle evenly
        velocidad = window.__PR_REGLAS_JUEGO?.factorVelocidad?.() ?? 1;
      // NETWORK BATTLE: the other one left, I win. A spectator runs a little behind: first it sees what it has left (the
      // fight may have ended there)
      if (reloj && red?.cortada && !red.terminada && !(red.espectador && hasNextTick(red))) return void this.redAbandonada(combate, jug, reloj);
      // NETWORK BATTLE: heartbeat and drops (a notice while the other one is missing)
      red && this.redAviso(reloj ? vigilarRed(red) : null);
      // Paused (menu, phone held upright, the tutorial's guide). A live network battle never pauses: it would stall the
      // other player
      let dtLento = paso * this.lento * velocidad / 60,
        parado = reloj && red ? !1 : this.pausarPorGiro(this.guia.pausaDelCuadro(combate, dtLento)),
        crudoP1 = null;
      // (paused, or with the battle over, the phone's screen turns off as always)
      window.__PR_KEEP_AWAKE?.(`battle`, !!reloj && !this.pausadaPorGiro);
      if (reloj && !parado) {
        // What this PC's humans want to do (nobody, for a spectator or a replay)
        let leido = this.leerHumanos(combate, dt);
        crudoP1 = leido.crudoP1;
        // VIEW BATTLE: the CPU plays your side
        this.localEsBot && (leido.ints = leido.ints.filter(x => x.id !== L), this.cola.anotar(L, intencionNeutra(G(0))));
        window.__PR_REPRO_ACTIVA && this.cola.anotar(L, intencionNeutra(G(0)));
        for (let x of leido.ints) this.cola.anotar(x.id, x.intencion);
        red && !red.espectador && !red.terminada && this.redEnviar(red)
      } else if (reloj && this.guia.guia) {
        // Tutorial with the guide holding the fight: only what the guide allows (turn the wheel, switch)
        crudoP1 = this.leerEntrada(null, jug, act), this.aplicarLento([this.motivoLento(crudoP1, jug, act)]), this.entradaCongelada(combate, jug, act, crudoP1, dt)
      }
      let u, lanzo = !1;
      if (reloj) {
        let listo = !red || red.rivalListo && !red.terminada,
          cuantos = parado || !listo ? (reloj.pausar(), 0) : Math.min(reloj.pasos(e * this.lento * velocidad) + this.ponerseAlDia(red), reloj.tope - reloj.ticks),
          hecho = correrTicks({
            reloj,
            combate,
            ctx: this.ctx,
            cuantos,
            fuente: this.fuente,
            grabacion: this.grabacion,
            avanzar: () => {
              u = this.mundo.avanzar(combate, vivo(yo) ?? act, {
                dtTicks: 1,
                dtSeconds: PASO,
                congelada: !1
              })
            },
            terminado: () => this.avisarFinDeHistoria(combate, reloj) ? (red && (red.terminada = !0), !0) : !1
          });
        lanzo = hecho.lanzo, hecho.hechos === 0 && (u = this.mundoQuieto(combate, act, paso, dt))
      } else {
        let t = paso * this.lento * velocidad;
        parado || (climaTick(this.ctx, this.escena.actors, t / 60), combate.update(t / 60, !0)), u = this.mundo.avanzar(combate, act, {
          dtTicks: t,
          dtSeconds: t / 60,
          congelada: parado
        })
      }
      // Fights that cannot be replayed (the tutorial) and the world after the end load a move's module the first time it
      // shows up (a copied move, for instance); the others have them all loaded beforehand
      (!reloj || this.prSemilla == null) && Ne(this.escena.actors);
      this.guia.guia && crudoP1 && this.guia.paso(combate, jug, act, {
        lanzo: lanzo,
        rueda: crudoP1.rueda !== 0,
        congelada: parado,
        dt: dtLento,
        mando: crudoP1
      });
      this.marcasDeClima(), this.pintarHud(combate, jug, act, u, dt)
    }
    // Weather / terrain / room: the HUD's labels and the size the overlays are drawn with (only reads: the simulation
    // keeps its own copy of the ids up to date, weather.js espejo)
    marcasDeClima() {
      let m = climaMarcas(this.ctx),
        fx = this.escena.fx,
        mapa = this.ctx.mapa;
      fx.climaId = m.clima.id, fx.terrenoId = m.terreno.id, fx.salaId = m.sala.id;
      // The game area, without the visual margin of the canvas (canvas-scale.js)
      fx.climaAncho = c.width, fx.climaAlto = c.height;
      // Real floor (the dojo is narrower than the stadium): terrains/rooms do not use the base size
      fx.arenaHalfWidth = mapa?.halfWidth ?? 380, fx.arenaDepth = mapa?.depth ?? 480;
      this.hud.ponerCampo?.(m)
    }
    // HUD: this PC's player as their own side (NETWORK BATTLE: mine, also after the end; with «local» the one who joined
    // saw the host's team as their own), the others as rivals / allies
    pintarHud(combate, jug, act, u, dt) {
      let red = this.red,
        yo = red?.yo ?? L,
        jugHud = combate.jugador(yo) ?? jug,
        actHud = combate.actorVisibleDe(yo) ?? combate.actoresDe(yo)[0] ?? act,
        ficha = red ? q(combate, jugHud, actHud, u, this.manifest, red.espejo ? this.gestoP2 : this.escena.gesto, red.controlesVista, this.gestoP2, red.V) : q(combate, jugHud, actHud, u, this.manifest, this.escena.gesto, this.controles, this.gestoP2);
      red?.espejoHud && (ficha.espejo = !0), ficha = this.fichaEnNiebla.ajustar(ficha, u !== void 0 && u.veloDeNiebla !== `nitido`, prKeyHud(u));
      let second = ficha.rivalAliado;
      second && (ficha.rivalAliado = this.secondRivalCard.ajustar(second, second.actor.veloDeNiebla !== `nitido`, prKeyHud(second.actor))), this.prHud(ficha, dt), red?.espectador || window.__PR_REPRO_ACTIVA || this.pintarTactil(ficha, jugHud, combate)
    }
    // ---- NETWORK BATTLE: battle between two PCs ----
    // Both PCs run the SAME simulation (same seed, same teams) and pass each other, tick by tick,
    // what each player did (lockstep). The host is `local` (left) and the one who joins is
    // `bot` (right). Each one fights with their own controls; the other is seen as an AI (no buttons).
    // The connection is left ready by pantalla-online.js in window.__PR_RED_PARTIDA.
    redIniciar(opc) {
      // Randomness of passives and other simulation things: seeded in every fight that comes with a seed, so the other
      // PC of a network battle and any replay draw the same
      let semilla = opc?.historia?.lados?.semilla;
      window.__PR_AZAR_SIM = this.historia && semilla != null ? azarSembrado(semilla) : null;
      this.prReproArmar(opc);
      let red = this.red,
        trans = window.__PR_RED_PARTIDA?.red;
      if (!red) return void this.elegirFuente();
      if (!trans || !this.historia) {
        this.red = null, this.mundo.rivalId = null;
        return void this.elegirFuente()
      }
      // REPLAY: the room keeps the recording when the fight ends if it asked for it
      let grabar = window.__PR_RED_GRABAR;
      window.__PR_RED_GRABAR = null, red.alGrabar = grabar?.fin ?? null;
      let cola = window.__PR_RED_PARTIDA.cola ?? [];
      window.__PR_RED_PARTIDA.cola = null;
      // The fight's seed identifies it when a guest comes back after a drop
      red.clave = semilla, abrirRed(red, trans, cola);
      window.__PR_RED_ESTADO = red, this.elegirFuente()
    }
    // Where each tick's intentions come from (battle-loop.js): the network, a recording or this PC's humans
    elegirFuente() {
      let red = this.red;
      this.fuente = red ? fuenteDeRed(red, () => this.combate) : this.lector ? fuenteGrabada(this.lector, this.cola) : fuenteLocal(this.cola)
    }
    // REPLAYS (replay-files.js, online-screen.js). Recording: every fight that comes with a seed, except a replay.
    // Playing: window.__PR_REPRO = { tipo: `local` | `red`, semilla, ints } with this fight's seed; the recorded
    // intentions replace the keyboard/gamepad (or the network).
    prReproArmar(opc) {
      let sem = opc?.historia?.lados?.semilla ?? null,
        rep = window.__PR_REPRO,
        repro = sem !== null && !this.red && (rep?.tipo === `local` || rep?.tipo === `red`) && rep.semilla === sem && !!rep.ints;
      window.__PR_ULTIMA_GRABACION = null, this.prSemilla = sem, this.cola = new ColaDeIntenciones;
      this.lector = repro ? new LectorDeGrabacion(rep.ints, opc?.red?.humanos) : null;
      this.grabacion = sem !== null && !repro ? new Grabacion : null
    }
    // End of the fight: the recording is left for the end screen (SAVE REPLAY, replay-files.js) and, in a network
    // battle, handed to the room that asked for it (online-screen.js keeps it in its list)
    entregarGrabacion(n) {
      let g = this.grabacion,
        red = this.red;
      if (this.grabacion = null, window.__PR_ULTIMA_GRABACION = g ? {
          tipo: red ? `red` : `local`,
          semilla: this.prSemilla,
          ticks: n?.ticks ?? 0,
          ints: g.copia()
        } : null, g && red?.alGrabar) try {
        red.alGrabar({
          ints: g.copia(),
          ticks: n?.ticks ?? red.tick,
          ganador: n?.ganador ?? null,
          motivo: n?.motivo ?? `ko`
        })
      } catch {}
    }
    // With everything loaded, the loading screen stays until the other PC has also finished loading
    async redEsperarRival(tanda, combate, opc) {
      await esperarRival(this.red, () => tanda === this.tanda && this.combate === combate, opc?.alEsperarRival)
    }
    // A spectator runs behind the players (it starts later and every wait adds up): with ticks to spare it runs a few
    // more per frame until it catches up
    ponerseAlDia(red) {
      if (!red?.espectador || red.terminada) return 0;
      let hay = 1 / 0;
      for (let id of red.humanos) {
        let k = red.tick;
        for (; red.buf[id][k];) k++;
        hay = Math.min(hay, k - red.tick)
      }
      let sobra = hay === 1 / 0 ? 0 : hay - 2 * red.D;
      return sobra > 0 ? Math.ceil(sobra / 15) : 0
    }
    // What this PC's humans want to do goes out for the next ticks (D ahead of the simulation)
    redEnviar(red) {
      enviarIntenciones(red, this.cola)
    }
    // Notice while the other PC is missing (vigilarRed): who is waiting and how long is left
    // (the HUD's usual notice, like "no hay a quién cambiar": renewed every frame, it fades soon after they are back)
    redAviso(estado) {
      if (!estado) return;
      let t = PRtextos().contraLaCpu;
      this.hud.avisar(estado.esHost ? t.esperandoQueVuelva(estado.resta) : t.reconectando(estado.resta), .3)
    }
    // The other one left: I win. For a spectator, whoever stayed (leftBy: who left, network-lockstep.js)
    redAbandonada(combate, jug, reloj) {
      let red = this.red,
        { leftBy, asientos } = red.arranque,
        seats = red.espectador && leftBy && asientos ? asientos : null,
        side = seats ? combate.jugador(seats[leftBy === `host` ? `guest` : `host`][0])?.ladoId ?? jug.ladoId : jug.ladoId;
      red.terminada = !0;
      // Combat log: who disconnected (the humans not on this PC) and who wins (combat-log.js); nobody if it was this PC's
      // own connection
      window.__PR_REGISTRO?.desconexion?.(side, red.humanos.filter(id => seats ? seats[leftBy].includes(id) : !red.espectador && !red.arranque.sinRed && !red.mios.includes(id)));
      let fin = reloj.fin(combate, side, red.yo, red.aliadoId);
      this.avisarFin({
        ganador: side
      }, jug, fin), this.historia = null, this.input.endFrame()
    }
    // NETWORK BATTLE with the tab/window in the background: the browser throttles requestAnimationFrame and the
    // fight would freeze (the other player would see it stuck). A clock in a Worker (which the browser does not
    // throttle) keeps producing frames while the ticker is stalled (>200 ms without a frame). With the page
    // in view the ticker is in charge and this clock does nothing. Also against the CPU with PAUSE WHEN UNFOCUSED off
    // (settings-tabs.js).
    redLatido(on) {
      if (!on) {
        if (this.latido) {
          try { this.latido.terminate() } catch {}
          this.latido = null
        }
        this.latidoId && (clearInterval(this.latidoId), this.latidoId = 0);
        return
      }
      if (this.latido || this.latidoId) return;
      this.tRaf = performance.now();
      let ult = this.tRaf,
        paso = () => {
          let ahora = performance.now(),
            dt = Math.min((ahora - ult) * 60 / 1000, 6);
          ult = ahora;
          if (!this.activa || !this.red && window.__PR_PAUSA_FUERA_FOCO !== !1) return void this.redLatido(!1);
          // If the ticker keeps producing frames (page in view) it is not needed: it only kicks in when stalled
          if (ahora - this.tRaf < 200) return;
          try {
            this.cuadro(dt)
          } catch (e) {
            this.fallosDeCuadro++ % lt === 0 && window.PR_CONSOLA.error(`errorCuadroArenaFondo`, null, e), this.input.endFrame()
          }
        };
      try {
        let url = URL.createObjectURL(new Blob([`setInterval(function(){postMessage(0)},16)`], { type: `text/javascript` }));
        this.latido = new Worker(url);
        URL.revokeObjectURL(url);
        this.latido.onmessage = paso;
        this.latido.onerror = () => {
          this.redLatido(!1);
          this.latidoId = setInterval(paso, 16)
        }
      } catch {
        this.latidoId = setInterval(paso, 16)
      }
    }
    redSoltar() {
      let red = this.red;
      this.redLatido(!1);
      window.__PR_AZAR_SIM = null, window.__PR_AZAR_RED = null;
      // A network replay (no connection): its marker goes with it
      !red && window.__PR_RED_PARTIDA?.repeticion && (window.__PR_RED_PARTIDA = null);
      if (!red) return;
      window.__PR_REGLAS_JUEGO?.sobreescribir?.(null);
      this.red = null, this.mundo.rivalId = null, cerrarRed(red);
      window.__PR_RED_PARTIDA = null
    }
    // This PC's human players and their device (null = whichever is in use: keyboard, gamepad or touch). p2: their
    // switch strip is P2's (on the right, mirrored). Nobody for a spectator, a replay or once a network battle is over.
    humanosDeEstaPc() {
      let red = this.red;
      if (red) {
        if (red.espectador || red.terminada) return [];
        let dos = !!red.yo2;
        // With a single human on the right, their switch strip goes on the right (mirrored)
        return [{
          id: red.yo,
          disp: dos ? red.disp[red.yo] || `teclado` : null,
          p2: red.espejo
        }, ...dos ? [{
          id: red.yo2,
          disp: red.disp[red.yo2] || `mando`,
          p2: !0
        }] : []]
      }
      if (window.__PR_REPRO_ACTIVA) return [];
      let c = this.controles;
      // Local multiplayer: the start-up's `controles` map says who plays with which device (P1 does not share the
      // detector: uses their fixed device)
      return c ? [{
        id: L,
        disp: this.dispositivoDe(L) || `teclado`,
        p2: !1
      }, ...Object.keys(c).filter(id => id !== L && this.esHumano(id)).map(id => ({
        id,
        disp: c[id],
        p2: !0
      }))] : [{
        id: L,
        disp: null,
        p2: !1
      }]
    }
    // Reads each human of this PC once per frame and turns it into their intention. Slow motion: the strongest reason
    // among them (switch > aim); never in a network battle (it would stall the other player). Each one draws their aim.
    leerHumanos(combate, dt) {
      let lista = this.humanosDeEstaPc(),
        red = this.red,
        ints = [],
        motivos = [],
        crudoP1 = null;
      this.asegurarGestoP2();
      for (let h of lista) {
        let jug = combate.jugador(h.id),
          act = combate.actorVisibleDe(h.id) ?? combate.actoresDe(h.id)[0];
        if (!jug || !act) continue;
        let crudo = this.leerEntrada(h.disp, jug, act);
        h === lista[0] && (crudoP1 = crudo), motivos.push(this.motivoLento(crudo, jug, act, h.id)), ints.push({
          id: h.id,
          intencion: intencionDe(this.control, combate, jug, act, crudo, dt, {
            jugId: h.id,
            sinPicker: h.p2,
            gesto: h.p2 ? this.gestoP2 : void 0
          })
        }), je(this.control.aims[+!!h.p2], act, crudo.apuntando, dt)
      }
      return red || lista.length === 0 ? this.lento = 1 : this.aplicarLento(motivos), {
        ints,
        crudoP1
      }
    }
    hideAims() {
      for (let marks of this.control.aims) marks.aimIndicator.hide(), marks.aimAura.hide()
    }
    asegurarGestoP2() {
      this.gestoP2 || (this.gestoP2 = new this.escena.gesto.constructor)
    }
    // Who the camera frames (null: just your fighter), always someone with Pokémon left: whoever plays on this PC; with
    // their teams out, the other real player (first your ally) or, if there is none, everyone left. And everyone when
    // nobody here plays: spectator, replay (watched like a spectator) and WATCH BATTLE of the training (localEsBot).
    // aLaVista: only those who can be seen count
    sujetosCamara(combate) {
      if (!combate) return null;
      let red = this.red,
        yo = red?.yo ?? L,
        sigue = id => combate.jugador(id)?.equipo.some(e => !e.ko),
        actores = ids => ids.map(id => combate.actorVisibleDe(id) ?? combate.actoresDe(id)[0]).filter(Boolean);
      if (red?.yo2 || !(red?.espectador || window.__PR_REPRO_ACTIVA || this.localEsBot)) {
        let humanos = (red?.humanos ?? window.__PR_MULTIJUGADOR?.humanosDe?.(this.controles) ?? [yo]).filter(sigue),
          mios = red ? humanos.filter(id => red.mios.includes(id)) : humanos,
          aliados = humanos.filter(id => combate.lados.get(id) === combate.lados.get(yo)),
          otros = aliados.length ? aliados : humanos;
        if (mios.length === 1 && mios[0] === yo) return null;
        if (mios.length || otros.length === 1) return {
          lista: actores(mios.length ? mios : otros)
        }
      }
      let lista = actores([...combate.lados.keys()].filter(sigue));
      return lista.length ? {
        lista,
        aLaVista: !0
      } : null
    }
    mundoQuieto(e, t, n, r) {
      let i = this.reglas.pausadas;
      this.reglas.pausadas = !0;
      try {
        return this.mundo.avanzar(e, t, {
          dtTicks: n,
          dtSeconds: r,
          congelada: !0
        })
      } finally {
        this.reglas.pausadas = i
      }
    }
    // Where a held move aims now (battle-loop.js punteriaViva)
    punteriaViva(e) {
      return punteriaViva(this.historia, this.combate, this.ctx, e)
    }
    avisarFinDeHistoria(e, t) {
      let n = t.fin(e, void 0, this.red?.yo, this.red?.aliadoId);
      if (!n) return !1;
      this.entregarGrabacion(n);
      let r = e.jugador(this.red?.yo ?? L);
      return r && this.avisarFin(e.resultado() ?? {
        empate: !0
      }, r, n), this.historia = null, !0
    }
    avisarFin(e, t, n) {
      // The log always marks the end, also when the time runs out (no KO, verFin never ends it)
      e && window.__PR_REGISTRO?.fin?.(e);
      if (!e || !this.alTerminar) return;
      this.mundo.acabo = !0;
      // Nobody reads the controls from here on: the aim that was being held is taken off the floor
      this.hideAims();
      // Without a last KO (time out, the other one left) the trainers still have their last word
      this.combate?.speech?.onEnd(e.ganador);
      let r = this.alTerminar;
      this.alTerminar = null, window.dispatchEvent(new Event(`blur`)), this.activa = !1, this.soltarGuia(), a(n ? `silencio` : `resultado`);
      let i = `empate` in e ? `empate` : e.ganador === t.ladoId ? `ganaste` : `perdiste`;
      i === `ganaste` && ee(), r({
        resultado: i,
        ...n ? {
          historia: n
        } : {}
      })
    }
    // The end screen (and its music) waits for this, while the trainers have their last word: the Pokémon back in their
    // balls or, when the fight was cut without a last KO (time out, the other one left), a moment. Never too long, whatever
    // happens (ms). With nothing said (the dialogs are off), at once
    afterTheEnd(f) {
      if (!this.combate?.speech?.lastWord) return f();
      let combate = this.combate,
        since = performance.now(),
        clock = setInterval(() => {
          let t = performance.now() - since;
          t < 6e3 && this.combate === combate && combate && !(combate.termino ? combate.allBack() : t > 1500) || (clearInterval(clock), f())
        }, 50)
    }
    // Tutorial with the guide holding the fight: the wheel or the switch strip, if the guide allows it
    entradaCongelada(combate, jug, act, crudo, dt) {
      let o = this.guia.dirigido?.permite;
      o === `rueda` && crudo.rueda !== 0 ? act.selected = ke(act.selected, crudo.rueda, act.moves.length) : o === `cambio` && V(this.control, combate, jug, crudo, dt)
    }
    enTactil() {
      return this.detector.modo === `tactil`
    }
    enMando() {
      return this.detector.modo === `mando` && this.mando !== null
    }
    // A human's device this frame: `mando` / `teclado` (keyboard + mouse: the gamepad detector does not steal it), or
    // null for whichever is in use (keyboard, gamepad or touch)
    leerEntrada(disp, e, t) {
      let conMando = () => this.combate?.termino ? xe(this.mando.cursor()) : this.mando.leer(this.contextoTactil(e, t));
      if (disp === `mando`) return this.input.takeWheelSteps(), this.mando ? conMando() : this.teclado.leer();
      // P1 with the keyboard while another player has the gamepad: on a touch screen they play by touch
      if (disp) return disp === `teclado` && this.interfazTactil ? (this.input.takeWheelSteps(), this.tactil.leer(this.contextoTactil(e, t))) : this.teclado.leer();
      return !this.enTactil() && !this.enMando() ? this.teclado.leer() : (this.input.takeWheelSteps(), this.mando && this.enMando() ? conMando() : this.tactil.leer(this.contextoTactil(e, t)))
    }
    contextoTactil(e, t) {
      return {
        actor: t.isAlive ? {
          pos: t.pos,
          mirando: E(t),
          moves: t.moves,
          tomado: t.isLocked,
          elegido: t.selected
        } : null,
        // Auto aim: where the rivals you can see are on the field (never invisible ones: substitute, sunk in the
        // shadow, hidden by the fog, or on their way back to the bench)
        rivales: () => {
          let r = this.combate?.reglas;
          return r?.arena ? r.arena.filter(a => a.isAlive && !a.isRetired && !a.isInvisible && a.veloDeNiebla !== `oculto` && a.container?.visible !== !1 && (r.ladoDeActor?.get(a) ?? e.ladoId) !== e.ladoId).map(a => a.pos) : []
        },
        banco: U(e),
        alMundo: e => this.mundo.alMundo(e.x, e.y)
      }
    }
    pintarTactil(e, t, n) {
      this.botonesTactiles && (this.capaTactil.pintar(e, U(t), eligeOtro(n, L) ? n.esperaTrasKo(L) : void 0))
    }
    pausarPorGiro(e) {
      let g = this.interfazTactil && window.innerHeight > window.innerWidth,
        t = g || !!window.__PR_PAUSA?.activa;
      return this.capaTactil.girar(g), t ? this.reglas.pausadas = !0 : this.pausadaPorGiro && (this.reglas.pausadas = e), this.pausadaPorGiro = t, e || t
    }
    // The gamepad is P1's unless P1 has the keyboard (local multiplayer, or two humans on this PC in a network battle)
    mandoEsDeP1() {
      return this.humanosDeEstaPc()[0]?.disp !== `teclado`
    }
    alCambiarDeEntrada() {
      // The touch interface (lift, layout, rotate notice) never changes with the gamepad: it does not say which device
      // it is used on. Only touch puts it and only the keyboard or the mouse take it away. The touch buttons hide while
      // P1 plays with the gamepad; when the gamepad is another player's (ally or rival), they stay.
      let e = this.interfazTactil = this.enTactil() || this.enMando() && this.interfazTactil === !0;
      // (P1 with a fixed gamepad, local multiplayer: touch is never read, no buttons). Only for someone playing here
      let mira = this.soloMira;
      this.botonesTactiles = e && !mira && !(this.enMando() && this.mandoEsDeP1()) && this.humanosDeEstaPc()[0]?.disp !== `mando`;
      this.tactil.reiniciar(), this.mando?.reiniciar(), this.capaTactil.mostrar(this.botonesTactiles), this.hud.el.classList.toggle(`tactil`, e), document.getElementById(`arena`)?.classList.toggle(`tactil`, e), document.getElementById(`arena`)?.classList.toggle(`solo-mira`, mira), this.ponerSubida(), this.control.picker.tactil = this.botonesTactiles, this.control.picker.mira = mira, this.control.pickerP2 && (this.control.pickerP2.mira = mira), this.activa && (this.cssScale = this.ajustar())
    }
    // Nobody plays here: a replay, a spectator or WATCH BATTLE
    get soloMira() {
      return !!(this.red?.espectador || this.red?.repeticion || window.__PR_REPRO_ACTIVA || this.localEsBot)
    }
    // How much the scene goes up (camera-height.js). Without anyone playing there are no buttons to make room for: always
    // the usual view, which shows the whole field and what is behind it
    ponerSubida() {
      this.mundo.subida = this.soloMira ? 0 : cameraLift(this.interfazTactil)
    }
    soltarGuia() {
      this.guia.soltar()
    }
    descartar() {
      // X → fx.vaciar clears particles, lens/heat screen filters, and clima Graphics.
      // climaQuitar turns off the three marks and the fog flag (like Clear).
      this.combate && X(this.combate, this.escena, this.mundo), climaQuitar(this.ctx), this.combate = null
    }
    // Whoever plays on this PC, its first player first (nobody plays, only watches: the one it follows)
    playersHere() {
      return [...new Set([this.red?.yo ?? L, ...this.red ? this.red.mios : this.humanosDeEstaPc().map(h => h.id)])]
    }
    // Their sides (two players of opposite sides may share the PC), also while their Pokémon is out
    sidesHere(e) {
      return this.playersHere().map(id => e?.jugador(id)?.ladoId)
    }
    actorLocal() {
      return this.combate?.actorDe(this.red?.yo ?? L)
    }
    // The Pokémon of whoever holds the gamepad: with two players on this PC, the one who does not have the keyboard
    padActor() {
      let id = this.humanosDeEstaPc().find(h => h.disp !== `teclado`)?.id;
      return id ? this.combate?.actorDe(id) : this.actorLocal()
    }
    prMarca() {
      try {
        let f = this.escena.fx,
          g = this.prG;
        if (!g || g.destroyed) g = this.prG = new f.flashRect.constructor, g.label = `marca-mouse`;
        g.parent !== f.floor && f.floor.addChild(g);
        // Only for someone playing here
        let ver = window.__PR_MARCA_MOUSE !== !1 && !this.soloMira && this.activa && !!this.combate && !this.enMando() && !this.enTactil();
        if (g.visible = ver, !ver) return;
        let m = o(this.ctx),
          c = this.cursorWorld(),
          x = Math.min(m.halfWidth, Math.max(-m.halfWidth, c.x)),
          z = Math.min(m.depth, Math.max(0, c.z)),
          q = prProy(x, z, f.camX),
          r = 12 * q.scale,
          a = .6 + .35 * Math.sin(performance.now() / 150);
        g.clear().ellipse(0, 0, r, r * .36).stroke({
          width: Math.max(1, 2 * q.scale),
          color: 16777215,
          alpha: a
        }).ellipse(0, 0, r * .45, r * .16).fill({
          color: 16777215,
          alpha: a * .45
        });
        g.position.set(toSceneGrid(q.sx), toSceneGrid(q.sy))
      } catch {
        this.prG && (this.prG.visible = !1)
      }
    }
    cursorWorld() {
      return this.mundo.cursor(this.cssScale)
    }
    quietaAhora() {
      return Be({
        actores: this.escena.actors,
        proyectiles: this.escena.fx.projectiles.size,
        reglasVivas: this.reglas.deAtaque
      })
    }
    ajustar() {
      let e = M(this.app);
      return v(this.hud.el, this.app.canvas), this.capaTactil.el.hidden || v(this.capaTactil.el, this.app.canvas), this.guia.guia && v(this.guia.guia.el, this.app.canvas), e
    }
    empezarMedicion() {}
    exponerEnDev() {
      // Debug / multiplayer hook: controls map + players of the active fight
      window.__PR_ARENA_DEV = this
    }
  };
async function dt(t, n, r) {
  e.defaultOptions.scaleMode = `nearest`;
  let i = new oe;
  await i.init({
    width: c.width,
    height: c.height,
    background: `#1b2a49`,
    antialias: !0,
    roundPixels: !0,
    resolution: 1,
    autoDensity: !1
  });
  let a = new H;
  y(null);
  let o = b(ne),
    s;
  try {
    s = await j(i.renderer, () => A(i, n, _(o ?? `estadio`)))
  } catch (e) {
    throw i.destroy({
      removeView: !0
    }, {
      children: !0
    }), e
  }
  return t.appendChild(i.canvas), r.appendChild(a.el), new ut({
    app: i,
    hud: a,
    escena: s.valor,
    manifest: n,
    capaHud: r,
    primera: o,
    forzada: null,
    calentarLaPrimera: s.calentar
  })
}
export {
  dt as crearSesionDeArena
};
