import {
  marcas as climaMarcas,
  quitar as climaQuitar,
  tick as climaTick
} from "/js/effects/weather.js";
import {
  D as e
} from "/js/engine/canvas-pool.js";
import {
  I as t,
  L as n,
  Z as r,
  c as i,
  mt as esperarMusicaDePelea,
  o as a
} from "/js/game/trainers.js";
import {
  $a as o,
  Na as s,
  _o as c,
  uo as l,
  xo as u,
  ja as prProy
} from "/js/rules/regions.js";
import {
  h as d,
  v as f
} from "/js/game/catalog.js";
import {
  n as p,
  t as m
} from "/js/game/names.js";
import {
  Bt as h,
  Gt as g,
  Kt as _,
  V as v,
  Wt as y,
  m as ee,
  qt as b,
  t as x
} from "/js/game/hud-stages.js";
import "/js/game/team.js";
import {
  Fn as S,
  Gt as C,
  In as te,
  Ln as w,
  Wt as ne,
  ft as re,
  mt as ie,
  pt as ae,
  vt as busPelea
} from "/js/game/curves.js";
import {
  E as oe,
  a as se,
  b as ce,
  g as le,
  i as ue,
  l as de,
  t as T,
  v as E,
  x as D,
  y as O
} from "/js/game/battle-scene.js";
import {
  C as k,
  D as A,
  E as j,
  F as M,
  G as N,
  H as P,
  I as F,
  L as I,
  M as L,
  N as R,
  O as z,
  P as B,
  S as V,
  T as H,
  U as fe,
  W as pe,
  _ as me,
  a as he,
  b as ge,
  c as _e,
  d as ve,
  f as ye,
  g as be,
  h as xe,
  i as Se,
  l as U,
  n as Ce,
  p as we,
  r as Te,
  t as Ee,
  u as De,
  v as Oe,
  w as ke,
  x as Ae,
  y as je
} from "/js/game/tracking.js";
import {
  Dt as W,
  Ht as Me,
  Lt as Ne,
  Nt as Pe,
  Pt as Fe,
  o as Ie,
  st as Le
} from "/js/game/index.js";
import {
  I as G
} from "/js/game/layers.js";
import "/js/game/ai-profile.js";
var Re = class {
  camX = 0;
  zoom = 1;
  zoomIndex = u.initialIndex;
  // NETWORK BATTLE: which side I am on and who my opponent is (null = local / the usual bot)
  yoId = null;
  rivalId = null;
  subida = 0;
  filtersKey = ``;
  dioramaBase = {
    x: 0,
    y: 0
  };
  p;
  constructor(e) {
    this.p = e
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
  avanzar(e, t, n) {
    let {
      escena: r
    } = this.p, i = e.actorVisibleDe(this.rivalId ?? `bot`), a = n.congelada ? 0 : n.dtSeconds;
    if (w(`cámara y arena`, () => this.antesDeLosActores(t, i, n.dtTicks, a, e)), !n.congelada)
      for (let e of r.actors) e.update(n.dtTicks);
    return this.p.tramo?.(`actores`), r.fx.camX = this.camX, r.fx.update(n.dtSeconds), this.p.tramo?.(`fx`), w(`proyección y escenario`, () => this.despuesDeLosEfectos(e, t, n.dtSeconds, a)), this.p.input.endFrame(), w(`hojas`, () => r.roster.subirUnaHoja()), r.roster.flush(), i
  }
  antesDeLosActores(e, t, n, r, combate) {
    let {
      escena: i,
      ctx: a
    } = this.p;
    ye(a, e);
    let half = fe(o(a).halfWidth),
      // Local multiplayer: midpoint between the 2 humans (allies or rivals).
      multi = this.p.sujetosCamara?.(combate),
      a1 = multi?.a || e,
      cand = multi?.b || t,
      s = cand?.isAlive && !cand.isInvisible && cand.veloDeNiebla !== `oculto` ? cand : void 0,
      // negative margin => no bias towards P1; only the map clamp applies.
      alvo = multi && a1?.isAlive && s ? P(`ambos`, a1, s, half, -1e6) : P(this.p.modoCamara, e, s, half);
    this.camX = N(this.camX, alvo, n), i.arena.update(this.camX, r)
  }
  despuesDeLosEfectos(e, t, n, r) {
    let {
      escena: i
    } = this.p;
    this.filtros();
    for (let e of i.actors) e.applyProjection(this.camX);
    i.escenario?.update(this.camX, r, i.actors, e.actorDe(this.yoId ?? L), e.reloj), this.encuadrar(e, t, n)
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
  encuadrar(e, t, n) {
    let {
      escena: r,
      input: i
    } = this.p, {
      diorama: a
    } = r, o = +!!i.justPressed(W(`acercar`)) - !!i.justPressed(W(`alejar`));
    this.zoomIndex = Math.min(u.levels.length - 1, Math.max(0, this.zoomIndex + o)), this.zoom = u.levels[this.zoomIndex] ?? 1, R(a, this.zoom, t.bodyScreenPoint), a.y -= this.subida, this.dioramaBase.x = a.x, this.dioramaBase.y = a.y;
    for (let t of r.retratos) t.inset.draw(e.entrenadorDe(t.id), this.dioramaBase, this.zoom, n);
    let s = r.fx.shakeOffset();
    a.position.set(a.x + s.x, a.y + s.y)
  }
};

function K(e) {
  let t = [];
  return e.isBurned && t.push(`quemadura`), e.isGmax && t.push(`gmax`), e.isPoisoned && t.push(e.isBadlyPoisoned ? `venenoGrave` : `veneno`), e.isParalyzed && t.push(`paralisis`), e.isAsleep && t.push(`sueno`), e.isFrozen && t.push(`congelado`), e.isConfused && t.push(`confusion`), t.push(...(window.__PR_EFECTOS?.lista?.(e) ?? [])), t
}

// Same key as the portrait (prMK): the fogged token (seguimiento-*.js) compares against this one
function prKeyHud(e) {
  return e && (e.__transformado || (e.data?.dex >= 7e3 && (e.data.dex >= 9e3 ? e.__gmax?.key : e.__mega?.key)) || e.__spriteMissing || e.__gorra || e.key)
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
    s = e => m(e, o(e)?.nombreEs),
    c = e => o(e)?.tipos ?? [`normal`],
    prMN = e => e.data?.dex >= 7e3 ? document.documentElement.lang === `en` ? e.data.nombre : e.data.nombreEs : s(e.key),
    // Mega / transform / Orb / MissingNo. slot: the actor's live types; otherwise the dex ones.
    prMT = e => e.data?.dex >= 7e3 || e.__transformado || e.__teraExtra || e.__tiposDePuesto ? e.tipos : c(e.key),
    // Type boosted by Tera Shard/Orb (null if there is no tera or Magic Room cancels it).
    prTera = e => window.__PR_PASIVAS_COMBATE?.tipoTera?.(e) || null,
    // Big HUD portrait: if mega, the mega's key; if transformed (Imposter,
    // Transform), the opponent's. Team thumbnails keep using the base form.
    prMK = prKeyHud,
    u = {
      key: prMK(n),
      shiny: prShinyHud(n),
      nombre: prMN(n),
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
          nombre: s(mon.key),
          hp: enCampo ? act.hp : mon.hp,
          // Dynamax (or other HP buffs): the actor carries the live max; the roster stays at base
          maxHp: enCampo ? act.maxHp : mon.maxHp,
          ko: mon.ko,
          activo: n === jug.activo,
          elegido: n === el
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
      nivel: act.nivel,
      tipos: prMT(act),
      tipoTera: prTera(act),
      // INV only for whoever plays it: not in the panel of a rival that is not on this screen (pct) (user 13/12/2026)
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
      rival: prFicha(bot2Act, !0)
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
      rival: prFicha(bot2Act, !1)
    } : null
  }
  let prMovs = act => act.moves.map(mv => ({
      id: mv.id,
      nombre: p(mv.id, mv.nombreEs),
      tipo: mv.tipo,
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
      esquiva: prEsquiva(actP2, l.dash.cooldown)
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
    esquiva: prEsquiva(n, l.dash.cooldown),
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
var He = (e, t) => t && !e.congelada,
  Ue = [ae, ie, le],
  We = e => Ue.some(t => e instanceof t),
  Ge = class {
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
      We(e) || this.vivas.add(e), this.capa.add({
        update: t => !this.pausadas && e.update(t),
        destroy: () => {
          this.vivas.delete(e), e.destroy()
        }
      })
    }
  };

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
      // Copy: the ke map is shared; the public one cannot mutate it
      o.publico === !1 && (i = {
        ...i,
        publico: !1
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
      } = this.fuentes, o = this.calentando.then(() => T({
        renderer: r.renderer,
        manifest: i,
        local: e.map(Y),
        rival: t.map(Y),
        ensayados: a ? this.ensayados : new Set(Me),
        progreso: n
      }));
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
      } = r.mando.mover, l = a.elegido(t), u = e => m(e, o.pokemon[e]?.nombreEs), d = t.equipo.flatMap((e, n) => n === t.activo ? [] : [{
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

// fixed (network and local multiplayer): the switch strip always sits flush with its side's edge, right
// below the HP bars (the strip itself measures the height of 1 or 2 bars), the same for everyone.
function Xe(e, t, n, r, i, jugId = L, fijo = !1) {
  let {
    gesto: a,
    picker: o,
    hud: s
  } = e, c = r.cursor, l = {
    ahora: t.reloj,
    ...r.tira,
    rueda: 0,
    tiraForzada: t.debeElegir(jugId)
  }, u = a.abierta(l), d = a.paso({
    ...l,
    rueda: u ? r.rueda : 0
  }, n);
  Ae(a, n);
  let f = [],
    p = (e, r) => {
      if (e === null || !t.puedePedir(jugId, e)) return s.avisar(F(t, n, e));
      f.push({
        a: `cambiar`,
        slot: e,
        ...r ? {
          caida: r
        } : {}
      })
    };
  d.tipo === `lanzar` && p(d.slot, c), d.tipo === `rapido` && p(d.slot, null), r.cambio && p(r.cambio.slot, r.cambio.caida ?? null);
  let m = t.entrenadorDe(jugId);
  return u && m ? o.draw({
    jugador: n,
    actores: t.actoresDe(jugId),
    entrenador: m.pos,
    marcado: a.marcado,
    espera: t.esperaDeCambio(jugId),
    eligeEn: l.tiraForzada ? t.esperaTrasKo(jugId) : null,
    caida: c,
    camX: e.camX(),
    fijo: fijo === !0
  }, i) : o.hide(), {
    abierta: u,
    acciones: f,
    apuntaCaida: l.tabApretado
  }
}

// P2 switch: own gesture + pickerP2 (mirrored if on the rival side).
function XeP2(e, t, n, r, i, jugId, gesto, fijo = !1) {
  let {
    hud: s,
    pickerP2: o
  } = e, c = r.cursor, l = {
    ahora: t.reloj,
    ...r.tira,
    rueda: 0,
    tiraForzada: t.debeElegir(jugId)
  }, u = gesto.abierta(l), d = gesto.paso({
    ...l,
    rueda: u ? r.rueda : 0
  }, n);
  Ae(gesto, n);
  let f = [],
    p = (slot, caida) => {
      if (slot === null || !t.puedePedir(jugId, slot)) return s.avisar(F(t, n, slot));
      f.push({
        a: `cambiar`,
        slot: slot,
        ...caida ? {
          caida: caida
        } : {}
      })
    };
  d.tipo === `lanzar` && p(d.slot, c), d.tipo === `rapido` && p(d.slot, null), r.cambio && p(r.cambio.slot, r.cambio.caida ?? null);
  let m = t.entrenadorDe(jugId),
    // Same height as P1: in 2v2/1v2 P2's slot (ally or rival) is shifted in Z
    // and the banner used to rise above the bars. Anchor Y to the local trainer.
    m1 = t.entrenadorDe(L);
  return o && (u && m ? o.draw({
    jugador: n,
    actores: t.actoresDe(jugId),
    entrenador: m.pos,
    ancla: (m1 || m).pos,
    marcado: gesto.marcado ?? gesto.elegido(n),
    espera: t.esperaDeCambio(jugId),
    eligeEn: l.tiraForzada ? t.esperaTrasKo(jugId) : null,
    caida: c || m.pos,
    camX: e.camX(),
    // P2: always on the right (same margin as P1 on the left), mirrored.
    espejo: !0,
    ladoDerecho: !0,
    fijo: fijo === !0
  }, i) : o.hide()), {
    abierta: u,
    acciones: f,
    apuntaCaida: l.tabApretado
  }
}

function Ze(e, t, n, i, a, o, s) {
  // s.sinPicker: P2 — switches with their own gesture, no P1 strip/picker.
  // s.omitirAim: the aim is drawn later (merge P1+P2; a single aimIndicator).
  let c = s && s.sinPicker ? XeP2(e, t, n, a, o, s.jugId, s.gesto, s.fijo === !0) : Xe(e, t, n, a, o, s && s.jugId ? s.jugId : L, !!(s && s.fijo));
  ge(a, i, c.abierta);
  let l = [...c.acciones];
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
  }), !(s && s.omitirAim) && je(e, i, a.apuntando, o), {
    mover: a.mover,
    apuntar: a.lanzar?.punto ?? a.cursor,
    acciones: l.slice(0, r.accionesPorIntencion),
    apuntaCaida: c.apuntaCaida
  }
}
var Qe = (e, t) => ({
  mover: e.mover,
  apuntar: t,
  acciones: [],
  ...e.apuntaCaida ? {
    apuntaCaida: !0
  } : {}
});

function $e(e) {
  return {
    mover: {
      x: 0,
      z: 0
    },
    apuntar: e,
    acciones: [],
    apuntaEnVivo: !1,
    apuntaCaida: !1
  }
}

function et(e) {
  let t = Math.hypot(e.x, e.z);
  return t > 1 ? {
    x: e.x / t,
    z: e.z / t
  } : {
    x: e.x,
    z: e.z
  }
}

function tt(e, t, n, r) {
  e.mover = et(t.mover), e.apuntar = t.apuntar, e.apuntaCaida = t.apuntaCaida === !0;
  let i = !0;
  for (let a of t.acciones) a.a === `cambiar` && a.slot >= n || a.a === `lanzar` && a.slot >= r ? i = !1 : e.acciones.push(a);
  return i
}

function nt(e, t) {
  let n = e.acciones;
  e.acciones = [];
  for (let e of n) e.a === `cambiar` && t.partida.pedirCambio(t.id, e.slot, e.caida ?? t.partida.salidaDe(t.id));
  e.apuntaCaida && t.partida.apuntarCaida(t.id, e.apuntar);
  let r = t.activo();
  return !r || !t.ctx.actors.includes(r) ? null : (Q(r, e.mover, t.dt), rt(e, t, r, n))
}

function Q(e, t, n) {
  let r = t.x !== 0 || t.z !== 0;
  r && e.canMove ? (e.move(t.x, t.z, n), e.isLocked || e.play(e.walkAnim, !0)) : !r && e.isWalking && !e.isLocked && !e.caminoEsteCuadro && e.play(`Idle`, !0)
}

// Dodge for the HUD. With Choice Scarf there is an extra charge: while it lasts, the dodge is not shown while waiting
function prEsquiva(n, total) {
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

// 2 vs 2: ally's pokeballs (legacy; the player/spectator HUD takes them from q())
function prBancoAliado(c) {
  let j = c?.jugador?.(`aliado2`);
  return j ? j.equipo.map((e, n) => ({
    ko: e.ko,
    activo: n === j.activo
  })) : []
}

function rt(e, t, n, r) {
  let i = t.comoActor(n),
    // No Guard / Gravity banners only for what its shape allows (weather.js sinSalto / sinEsquiva): a Diglett that
    // presses jump, or a Metapod that presses either, gets no banner
    C = window.__PR_CLIMA,
    intenta = r.some(e => e.a === `esquivar` && !C?.sinEsquiva?.(i) || e.a === `saltar` && !C?.sinSalto?.(i));
  intenta && window.__PR_PASIVAS_COMBATE?.avisoIndefenso?.(t.ctx, n);
  intenta && window.__PR_CLIMA?.avisoGravedad?.(t.ctx, n);
  for (let n of r) n.a === `esquivar` ? ce(t.ctx, i, {
    x: e.mover.x,
    z: e.mover.z
  }) : n.a === `saltar` && D(t.ctx, i);
  let a = null;
  for (let o of r)
    if (o.a === `salida`) n.isLocked && n.pedirSalida();
    else if (o.a === `lanzar`) {
    let r = n.moves[o.slot];
    n.isLocked ? n.pedirSalida() : r && O(t.ctx, i, r, e.apuntar) && (e.apuntaEnVivo = r.apuntaEnVivo === !0 || l.apuntaDuranteCarga, a = r)
  }
  return f() && r.some(e => e.a === `descansar`) && n.rest(), a
}
// EV (Effort Training) counters of a fighter: physical / special moves used, physical / special hits received,
// jumps, dodges and HP lost (share of the max HP)
function esfuerzoDe(a) {
  return a.__esfuerzo ??= { f: 0, e: 0, df: 0, de: 0, sal: 0, esq: 0, perdido: 0, hpPrev: null, maxPrev: 0 }
}
var $ = 1 / 60,
  it = class {
    ticks = 0;
    eficaces = 0;
    tope;
    mano = $e(G(0));
    grabador = new t;
    acumulado = 0;
    leyo = !1;
    pendiente = null;
    pendienteExtras = null;
    ultima = {
      mover: {
        x: 0,
        z: 0
      },
      apuntar: G(0),
      acciones: []
    };
    constructor(e) {
      this.tope = e, te()
    }
    pasos(e) {
      this.acumulado += Math.min(Math.max(0, e), 6);
      let t = Math.floor(this.acumulado + 1e-6);
      return this.acumulado = Math.max(0, this.acumulado - t), Math.min(t, this.tope - this.ticks)
    }
    pausar() {
      this.acumulado = 0
    }
    anotar(e) {
      let t = this.pendiente?.acciones ?? [];
      this.pendiente = {
        ...e,
        acciones: [...t, ...e.acciones].slice(0, r.accionesPorIntencion)
      }
    }
    // Intentions from other local humans (P2, etc.): { id, intencion }[]
    anotarExtras(e) {
      this.pendienteExtras = Array.isArray(e) ? e : []
    }
    siguiente(e) {
      let t = this.pendiente;
      return this.pendiente = null, this.ultima = t ?? Qe(this.ultima, e), this.ultima
    }
    aimOf(e) {
      if (e && this.mano.apuntaEnVivo) return this.leyo = !0, this.mano.apuntar
    }
    paso(e, t, r, i) {
      let a = n(r),
        o = this.pendienteExtras || [];
      this.pendienteExtras = null, this.grabador.tick(this.ticks, a), this.leyo = !1;
      try {
        let n = () => e.actorVisibleDe(`local`) ?? e.actoresDe(`local`)[0];
        tt(this.mano, a, e.actoresDe(L).length, n()?.moves.length ?? 0), e.update($, !0), nt(this.mano, {
          ctx: t,
          partida: e,
          id: L,
          activo: n,
          comoActor: e => e,
          dt: $
        });
        for (let r of o) {
          let i = r && r.id,
            a = r && r.intencion;
          if (!i || !a || i === L || !e.jugador(i)) continue;
          let o = $e(G(0));
          tt(o, a, e.actoresDe(i).length, (e.actorVisibleDe(i) ?? e.actoresDe(i)[0])?.moves.length ?? 0), nt(o, {
            ctx: t,
            partida: e,
            id: i,
            activo: () => e.actorVisibleDe(i) ?? e.actoresDe(i)[0],
            comoActor: e => e,
            dt: $
          })
        }
        i()
      } finally {
        this.grabador.cerrar(this.leyo), this.ticks++, this.muestrearPs(e)
      }
    }
    // EV (Effort Training): HP your Pokémon really lost, as a share of their max HP, summed over the whole fight
    // (also what is lost after healing; healing itself adds nothing). If the max HP changes (Dynamax), the previous
    // sample is rescaled so growing or shrinking back does not count as damage.
    muestrearPs(e) {
      for (let a of e.actoresDe(L) ?? []) {
        if (!a) continue;
        let s = esfuerzoDe(a), max = a.maxHp || 1;
        s.hpPrev !== null && s.maxPrev > 0 && max !== s.maxPrev && (s.hpPrev = s.hpPrev * max / s.maxPrev);
        s.hpPrev !== null && a.hp < s.hpPrev && (s.perdido += (s.hpPrev - a.hp) / max), s.hpPrev = a.hp, s.maxPrev = max
      }
    }
    // forzado: the side that wins because the other abandoned (NETWORK BATTLE). yoId: which side I count for (network: mine).
    fin(e, forzado, yoId = L, aliadoParam) {
      let t = forzado !== void 0 ? {
        ganador: forzado
      } : e.resultado();
      if (!t && this.ticks < this.tope) return null;
      let aliadoId = aliadoParam ?? (yoId === L ? `aliado2` : `bot2`),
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
          vista: S(),
          eficaces: this.eficaces,
          bayas: e.actoresDe(yoId).map(e => !!e?.objetos?.bayaGastada),
          // EV (Effort Training): what each of your Pokémon did, by collection slot; the server decides (route only)
          esfuerzo: e.actoresDe(yoId).filter(a => a && a.slotColeccion != null).map(a => {
            let s = esfuerzoDe(a);
            return { slot: a.slotColeccion, f: s.f, e: s.e, df: s.df, de: s.de, vel: s.sal + s.esq, ps: Math.round(s.perdido * 100), ko: !!a.fainted }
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
          vida: (() => {
            let pct = (jug, key) => {
              if (!jug) return [];
              let n = e.actorVisibleDe?.(key);
              return jug.equipo.map((m, r) => m.ko ? 0 : Math.max(0, Math.min(1, (r === jug.activo && n?.isAlive ? n.hp : m.hp) / m.maxHp)))
            };
            return [...pct(e.jugador(yoId), yoId), ...pct(e.jugador(aliadoId), aliadoId)]
          })()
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
  },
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
    medir = null;
    localEsBot = !1;
    // Generic start-up map: { local|bot|aliado2|…: "teclado"|"mando" }
    controles = null;
    conEnsayo = !0;
    liveAim = !1;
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
      this.app = t, this.hud = e.hud, this.escena = n, this.manifest = e.manifest, this.primera = e.primera, this.forzada = e.forzada, this.reglas = new Ge(n.fx), this.ctx = {
        fx: n.fx,
        procesos: this.reglas,
        actors: n.actors,
        matriz: e.manifest.efectividad,
        mapa: n.mapa,
        aimOf: e => this.punteriaViva(e),
        viewer: () => this.actorLocal()
      }, de(this.ctx), he(this.ctx, () => this.actorLocal()), this.input = new be(k(() => this.activa)), this.input.attachPointer(t.canvas), this.teclado = new we(this.input, () => this.cursorWorld()), this.mundo = new Re({
        app: t,
        escena: n,
        ctx: this.ctx,
        input: this.input,
        modoCamara: pe(new URLSearchParams(location.search).get(`camara`)),
        sujetosCamara: e => this.sujetosCamara(e),
        tramo: e => this.medir?.tramo(e)
      }), this.control = {
        ctx: this.ctx,
        gesto: n.gesto,
        picker: n.picker,
        pickerP2: n.pickerP2,
        aimIndicator: n.aimIndicator,
        aimAura: n.aimAura,
        hud: this.hud,
        camX: () => this.mundo.camX
      }, this.guia = new qe({
        gesto: n.gesto,
        manifest: e.manifest,
        reglas: this.reglas,
        quieta: () => this.quietaAhora(),
        capaHud: e.capaHud
      }), this.capaTactil = new De(this.tactil), e.capaHud.append(this.capaTactil.el, this.capaTactil.cartel), this.detector.alCambiar(() => this.alCambiarDeEntrada()), document.addEventListener(`visibilitychange`, () => this.tactil.reiniciar()), this.ensayos = new Ke({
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
        zoom: () => this.mundo.zoomIndex,
        actorLocal: () => this.actorLocal(),
        entrada: () => Fe(this.detector.modo),
        etapaGuia: () => this.guia.etapaActual()
      }), this.tactil.gestos.oyenteDeGestos = e => this.telemetria.gesto(e), this.alCambiarDeEntrada(), this.cssScale = this.ajustar(), window.addEventListener(`resize`, () => {
        this.activa && (this.cssScale = this.ajustar())
      }), t.ticker.add(e => {
        this.tRaf = performance.now();
        try {
          this.cuadro(e.deltaTime)
        } catch (e) {
          this.fallosDeCuadro++ % lt === 0 && console.error(`Error en el cuadro de la arena`, e), this.input.endFrame()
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
      this.red = r.red && window.__PR_RED_PARTIDA?.red ? this.redArmar(r.red) : null;
      this.mundo.yoId = this.red ? this.red.yo : null;
      this.mundo.rivalId = this.red ? this.red.V.bot : null;
      // Draws made while setting up the fight come from its seed (network: the same on both PCs; any fight: a replay)
      window.__PR_AZAR_RED = r.historia ? r.historia?.lados?.semilla ?? null : null;
      // Replay of a fight against the CPU (replay-files.js): known before the Pokémon enter (combat-log.js does not
      // keep it as your last battle)
      window.__PR_REPRO_ACTIVA = !!r.historia && !this.red && window.__PR_REPRO?.tipo === `local` && window.__PR_REPRO.semilla === r.historia?.lados?.semilla;
      {
        // A replay is watched like a spectator (user 13/12/2026): no moves, no reserve Pokémon, no switch panel
        let esp = !!this.red?.espectador || window.__PR_REPRO_ACTIVA;
        esp !== !!this.hudEsp && this.hud.limpiar(), this.hudEsp = esp
      }
      let o = ++this.tanda;
      a(`pelea`), i([...e, ...t].map(e => typeof e == `string` ? e : e.key)), this.soltarLoAnterior();
      let s = await this.armarLaPartida(e, t, r);
      if (o !== this.tanda) X(s, this.escena, this.mundo);
      else {
        for (let e of s.actoresDe(`bot`)) e.vidaConAlarma = !1;
        if (r.entrenamiento) for (let e of s.actoresDe(`bot2`)) e.vidaConAlarma = !1;
        {
          let hu = id => this.esHumano(id);
          r.entrenamiento?.ia === `moverse` ? (!hu(`bot`) && s.ponerPasivo(`bot`, !0), !hu(`bot2`) && s.ponerPasivo(`bot2`, !0), !hu(`aliado2`) && s.ponerPasivo(`aliado2`, !0)) : r.entrenamiento?.ia === `ninguna` && (!hu(`bot`) && s.ponerQuieto?.(`bot`), !hu(`bot2`) && s.ponerQuieto?.(`bot2`), !hu(`aliado2`) && s.ponerQuieto?.(`aliado2`))
        }
        // 2v2: the ally's and the second rival's moves are rehearsed too (otherwise their first use stutters)
        let prMas = l => (l ?? []).flatMap(x => x?.equipo ?? []);
        this.ctx.clima = null, this.ctx.terreno = null, this.ctx.sala = null, this.combate = s, this.historia = r.historia ? new it(r.historia.ticks) : null, this.redIniciar(r), this.contarEficaces(s), await this.ensayarYPrecargar([...e, ...prMas(r.historia?.lados?.aliados)], [...t, ...prMas(r.historia?.lados?.extra)], s, r.progreso);
        if (o === this.tanda && this.combate === s) {
          // With music enabled, wait until the theme can play.
          await esperarMusicaDePelea(), await this.redEsperarRival(o, s, r);
          if (o === this.tanda && this.combate === s) {
            this.asentar(s, r), await se(at);
            if (o === this.tanda && this.combate === s) {
              this.alTerminar = n, this.activa = !0, this.telemetria.empezar(s, r.nivel, r.historia ? `historia` : `bot`), this.input.endFrame(), this.app.ticker.start(), this.red && this.redLatido(!0)
            }
          }
        }
      }
    }
    contarEficaces(e) {
      this.soltarEficaces?.(), this.soltarEficaces = null;
      let t = this.historia;
      if (!t) return;
      let a = busPelea(this.ctx).escuchar(n => {
          n.tipo === `impacto` && n.efectividad > 1 && n.dano > 0 && e.actoresDe(`local`).some(e => e === n.quien || re(e) === n.quien) && t.eficaces++
        }),
        // EV (Effort Training): each damaging move used counts once (not per target or per hit); each hit received
        // with damage counts (also each hit of a multi-hit move); returned damage does not
        mov = this.manifest?.movimientos ?? {},
        mio = x => x ? e.actoresDe(`local`).find(e => e === x || re(e) === x) : void 0,
        b = busPelea(this.ctx).escuchar(n => {
          let x;
          n.tipo === `lanzo` ? (x = mio(n.quien)) && (n.move?.clase === `fisico` ? esfuerzoDe(x).f++ : n.move?.clase === `especial` && esfuerzoDe(x).e++)
            : n.tipo === `impacto` ? !n.devolucion && n.dano > 0 && (x = mio(n.a)) && (mov[n.movimiento]?.clase === `fisico` ? esfuerzoDe(x).df++ : mov[n.movimiento]?.clase === `especial` && esfuerzoDe(x).de++)
            : n.tipo === `salto` ? (x = mio(n.quien)) && esfuerzoDe(x).sal++
            : n.tipo === `esquiva` && (x = mio(n.quien)) && esfuerzoDe(x).esq++
        });
      this.soltarEficaces = () => { a(), b() }
    }
    salir() {
      this.redSoltar(), this.soltarEficaces?.(), this.soltarEficaces = null, this.tanda++, window.dispatchEvent(new Event(`blur`)), this.activa = !1, this.alTerminar = null, this.historia = null, this.app.ticker.stop(), this.telemetria.cerrar(`abandono`, this.combate, `saltar`), this.control.picker.hide(), this.control.pickerP2?.hide(), this.descartar(), this.soltarGuia(), this.hud.limpiar(), this.tactil.reiniciar(), this.capaTactil.girar(!1), this.pausadaPorGiro = !1
    }
    soltarLoAnterior() {
      this.soltarEficaces?.(), this.soltarEficaces = null, this.activa = !1, this.alTerminar = null, this.historia = null, this.telemetria.cerrar(`abandono`, this.combate, `saltar`), this.app.ticker.stop(), this.control.picker.hide(), this.control.pickerP2?.hide(), this.descartar(), this.soltarGuia(), this.tactil.reiniciar(), this.pausadaPorGiro = !1
    }
    armarLaPartida(e, t, n) {
      let r = n.mapa ?? this.primera ?? this.forzada ?? b(C(this.ctx));
      this.primera = null, n.alSortearArena?.(h(r)), this.hud.ponerArena(h(r));
      // NETWORK BATTLE: both sides are human (the other one arrives over the network)
      let humanos = n.red ? this.red?.humanos ?? [L, `bot`] : window.__PR_MULTIJUGADOR?.humanosDe?.(n.controles ?? this.controles) ?? null;
      let i = this.armandoPartida.then(async () => (await this.ensayos.preparar(r, {
        publico: n.publico
      }), B(this.escena.roster, this.ctx, this.escena.actors, null, e, t, n.nivel ?? n.entrenamiento?.perfilVer, {
        localEsBot: this.localEsBot,
        retenerBot: n.guia !== void 0,
        skinBot: n.skin,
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
      let i = await this.ensayos.ensayarEnFila(e, t, r).catch(e => (console.warn(`No se pudo ensayar los efectos`, e), {
          hojasPorEspecie: new Map,
          movimientos: 0,
          sinLanzar: [],
          ms: 0
        })),
        a = Promise.all([...[...n.lados.keys()].flatMap(e => n.actoresDe(e)).map(e => this.escena.roster.pedirHojas(e, [...i.hojasPorEspecie.get(e.key) ?? [], st])), Le([...e, ...t].map(e => typeof e == `string` ? {
          key: e,
          shiny: !1
        } : {
          key: e.key,
          shiny: e.shiny === !0
        }))]);
      await Promise.race([a, new Promise(e => setTimeout(e, ot))]), await this.escena.roster.subirHojas(ue, ct)
    }
    asentar(e, t) {
      this.escena.gesto.reiniciar(), this.asegurarGestoP2(), this.gestoP2.reiniciar(), this.mundo.camX = 0, t.guia && this.guia.poner(t.guia), t.alArrancar?.(), this.cssScale = this.ajustar();
      let n = e.jugador(L),
        r = e.actorVisibleDe(`local`) ?? e.actoresDe(`local`)[0];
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
        i = localStorage.getItem(`pr.camaraLenta`) !== `0` && !!n?.isAlive,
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
    marcarLento(e, t, n, jugId = L) {
      return this.aplicarLento([this.motivoLento(e, t, n, jugId)]), e
    }
    cuadro(e) {
      if (this.historia) return this.red ? this.cuadroRed(e, this.historia) : this.cuadroDeHistoria(e, this.historia);
      // SPEED (SETTINGS › RULES): slows the whole battle evenly
      let t = Math.min(e, 6) * this.lento * (window.__PR_REGLAS_JUEGO?.factorVelocidad?.() ?? 1),
        n = t / 60,
        r = this.combate;
      if (!r) {
        this.input.endFrame();
        return
      }
      let i = this.pausarPorGiro(this.guia.pausaDelCuadro(r, n));
      i || (climaTick(this.ctx, this.escena.actors, n), r.update(n, !0));
      (() => {
        let m = climaMarcas(this.ctx), fx = this.escena.fx, mapa = this.ctx.mapa;
        fx.climaId = m.clima.id, fx.terrenoId = m.terreno.id, fx.salaId = m.sala.id;
        fx.climaAncho = this.app.screen.width, fx.climaAlto = this.app.screen.height;
        // Real floor (the dojo is narrower than the stadium): terrains/rooms do not use the base size
        fx.arenaHalfWidth = mapa?.halfWidth ?? 380, fx.arenaDepth = mapa?.depth ?? 480;
        this.hud.ponerCampo?.(m);
      })();
      let a = r.jugador(L),
        o = r.actorVisibleDe(`local`) ?? r.actoresDe(`local`)[0];
      if (!o || !a) throw Error(`El jugador local no tiene Pokémon`);
      Ne(this.escena.actors);
      // After a replay ends the keys still do nothing (no switch strip, no aim)
      let s = window.__PR_REPRO_ACTIVA ? this.leerMando(a, o) : this.marcarLento(this.leerMando(a, o), a, o),
        c = window.__PR_REPRO_ACTIVA ? null : this.entrada(r, a, o, i, s, n);
      c && (this.liveAim = me(c)), this.guia.paso(r, a, o, {
        lanzo: c !== null,
        rueda: s.rueda !== 0,
        congelada: i,
        dt: n,
        mando: s
      }), this.avisarFin(i ? null : r.resultado(), a);
      let l = this.mundo.avanzar(r, o, {
          dtTicks: t,
          dtSeconds: n,
          congelada: i
        }),
        // NETWORK BATTLE already over (historia is null): the HUD keeps showing this PC's player, as in cuadroRed.
        // With «local» the one who joined saw the host's team as their own (user 13/12/2026)
        red = this.red,
        yoHud = red?.yo ?? `local`,
        u = r.jugador(yoHud) ?? a,
        oHud = red ? r.actorVisibleDe(yoHud) ?? r.actoresDe(yoHud)[0] ?? o : o,
        fichaHud = red ? q(r, u, oHud, l, this.manifest, red.espejo ? this.gestoP2 : this.escena.gesto, red.controlesVista, this.gestoP2, red.V) : q(r, u, o, l, this.manifest, this.escena.gesto, this.controles, this.gestoP2);
      red?.espejoHud && (fichaHud.espejo = !0);
      let d = this.fichaEnNiebla.ajustar(fichaHud, l !== void 0 && l.veloDeNiebla !== `nitido`, prKeyHud(l));
      this.prHud(d, n), red?.espectador || window.__PR_REPRO_ACTIVA || this.pintarTactil(d, u, r)
    }
    // ---- NETWORK BATTLE: battle between two PCs ----
    // Both PCs run the SAME simulation (same seed, same teams) and pass each other, tick by tick,
    // what each player did (lockstep). The host is `local` (left) and the one who joins is
    // `bot` (right). Each one fights with their own controls; the other is seen as an AI (no buttons).
    // The connection is left ready by pantalla-online.js in window.__PR_RED_PARTIDA.
    redIniciar(opc) {
      // Randomness of passives and other simulation things: seeded in every fight with fixed ticks, so the other PC of a
      // network battle and any replay draw the same
      window.__PR_AZAR_SIM = this.historia ? this.prAzar(opc?.historia?.lados?.semilla) : null;
      this.prReproArmar(opc);
      let red = this.red,
        trans = window.__PR_RED_PARTIDA?.red;
      if (!red) return;
      if (!trans || !this.historia) {
        this.red = null, this.mundo.yoId = this.mundo.rivalId = null;
        return
      }
      let neutro = () => $e(G(0));
      Object.assign(red, {
        trans: trans,
        D: 4,
        tick: 0,
        enviado: 0,
        // For each human side (mine and the other's): their intentions per tick
        buf: {},
        pend: {},
        ultima: {},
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
      // REPLAY: if the room asked to save it, all humans' intentions are recorded (only when they change)
      let grabar = window.__PR_RED_GRABAR;
      window.__PR_RED_GRABAR = null, red.grab = grabar?.fin ? {
        ints: {},
        ult: {}
      } : null, red.alGrabar = grabar?.fin ?? null;
      // The first D ticks have no input from anyone (the delay that gives the network some margin)
      for (let id of red.humanos) {
        red.buf[id] = [], red.pend[id] = null, red.ultima[id] = neutro();
        for (let k = 0; k < red.D; k++) red.buf[id][k] = neutro()
      }
      red.enviado = red.D;
      let cola = window.__PR_RED_PARTIDA.cola ?? [];
      window.__PR_RED_PARTIDA.cola = null;
      trans.oyentes(m => this.redMensaje(m), () => this.redCortada());
      cola.forEach(m => this.redMensaje(m));
      window.__PR_RED_ESTADO = red
    }
    // Seeded stream for the simulation (same formula as before: network replays stay valid)
    prAzar(s) {
      let semilla = (s ?? 1) ^ 0x9e3779b9;
      return () => {
        semilla = semilla + 0x6D2B79F5 | 0;
        let z = Math.imul(semilla ^ semilla >>> 15, 1 | semilla);
        z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z;
        return ((z ^ z >>> 14) >>> 0) / 4294967296
      }
    }
    // REPLAYS of fights against the CPU (replay-files.js). Recording: what each human of this PC did per tick, only
    // when it changes ({ id: [[tick, intention or null]] }; null = no intention from that P2 in that tick).
    // Playing: window.__PR_REPRO = { tipo: `local`, semilla, ints } with this fight's seed; the recorded
    // intentions replace the keyboard/gamepad.
    prReproArmar(opc) {
      let sem = opc?.historia?.lados?.semilla ?? null,
        rep = window.__PR_REPRO,
        local = !!this.historia && !this.red;
      window.__PR_ULTIMA_GRABACION = null;
      this.prSemilla = sem;
      this.prRepro = local && rep?.tipo === `local` && rep.semilla === sem && rep.ints ? this.prLector(rep.ints) : null;
      this.prGrab = local && !this.prRepro ? {
        ints: {},
        ult: {}
      } : null
    }
    prLector(ints) {
      let pos = {},
        val = {},
        en = (id, k) => {
          let l = ints[id] || [],
            p = pos[id] ?? 0;
          for (; p < l.length && l[p][0] <= k; p++) val[id] = l[p][1];
          return pos[id] = p, val[id] ?? null
        },
        copia = v => v ? JSON.parse(JSON.stringify(v)) : null;
      return {
        valor: (id, k) => copia(en(id, k)),
        extras: k => Object.keys(ints).filter(id => id !== L).map(id => ({
          id: id,
          intencion: copia(en(id, k))
        })).filter(x => x.intencion)
      }
    }
    // The intention of this tick (local fights): the recorded one in a replay; otherwise the player's, recorded
    prIntencion(t) {
      let k = t.ticks,
        rep = this.prRepro;
      if (rep) {
        let v = rep.valor(L, k);
        return t.pendienteExtras = rep.extras(k), v ?? t.siguiente(this.cursorDelMando())
      }
      let v = t.siguiente(this.cursorDelMando());
      return this.prGrab && (this.prPend = {
        k: k,
        v: v,
        ex: [...t.pendienteExtras ?? []]
      }), v
    }
    // After the tick: what is recorded. Yours goes as the simulation uses it (n: trainers.js rounding; rounding it again
    // gives the same) and the aim only when the tick read it or there was an action, like the game's own recorder:
    // otherwise the camera moving changes it every frame and it changes nothing. P2s go as they are (used raw).
    prAnotar(t) {
      let g = this.prGrab,
        p = this.prPend;
      if (this.prPend = null, !g || !p) return;
      try {
        let q = n(p.v);
        t.leyo || q.acciones.length > 0 || q.apuntaCaida || !g.mira ? g.mira = q.apuntar : q.apuntar = g.mira;
        let ahora = {
          [L]: q
        };
        for (let x of p.ex) x?.id && x.intencion && (ahora[x.id] = x.intencion);
        for (let id of new Set([...Object.keys(ahora), ...Object.keys(g.ult)])) {
          let s = id in ahora ? JSON.stringify(ahora[id]) : `null`;
          g.ult[id] !== s && (g.ult[id] = s, (g.ints[id] ??= []).push([p.k, JSON.parse(s)]))
        }
      } catch (e) {
        console.warn(`[REPETICION] no se pudo grabar el tick`, p.k, e), this.prGrab = null
      }
    }
    // End of the fight: the recording is left for the end screen (GUARDAR REPETICIÓN, replay-files.js)
    prGuardarGrabacion(n) {
      let red = this.red,
        g = red ? red.grab : this.prGrab;
      window.__PR_ULTIMA_GRABACION = g ? {
        tipo: red ? `red` : `local`,
        semilla: this.prSemilla,
        ticks: n?.ticks ?? 0,
        ints: JSON.parse(JSON.stringify(g.ints))
      } : null, this.prGrab = null
    }
    redMensaje(m) {
      let red = this.red;
      if (!red || !m) return;
      // Anything coming from a spectator does not count (nor their join/leave notices)
      if (red.esHost && m.t === `salio` && red.espectadores.includes(m.id)) return void (red.espectadores = red.espectadores.filter(id => id !== m.id));
      if (red.esHost && red.espectadores.includes(m.de)) return;
      // Someone joining or leaving while the battle is running (another spectator, one coming back...) is not the rival:
      // they are ignored, and anyone trying to join is told so and disconnected (before: their leaving cut the fight)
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
      // The host passes the guest's data on to spectators (the host's own already reaches them by broadcast)
      if (red.esHost && m.t === `ints` && m.de && red.espectadores.length) {
        let { de, ...resto } = m;
        for (let id of red.espectadores) red.trans.enviar({ ...resto, para: id })
      }
      if (m.t === `ints` && m.s && typeof m.s == `object`) {
        for (let id in m.s) !red.mios.includes(id) && red.buf[id] && Array.isArray(m.s[id]) && m.s[id].forEach((x, k) => {
          red.buf[id][m.d + k] = x
        })
      }
      else if (m.t === `pronto`) red.rivalListo = !0;
      else if (m.t === `cargado`) red.rivalCargado = !0;
      else if (m.t === `salio` || m.t === `hostCayo`) this.redCortada();
      else if (m.t === `chk`) {
        (red.chk[m.k] ??= {}).otro = m.h, this.redComparar(m.k)
      }
    }
    // With everything loaded, the loading screen stays until the other PC has also finished loading
    async redEsperarRival(tanda, combate, opc) {
      let red = this.red;
      if (!red || red.espectador) return;
      red.yoCargado = !0, red.trans.enviar({ t: `cargado` }), opc?.alEsperarRival?.();
      for (; !red.rivalCargado && !red.cortada && tanda === this.tanda && this.combate === combate;) await new Promise(r => setTimeout(r, 100))
    }
    // Replay: what each human did in this tick (only stored when it changes from the previous one)
    redAnotar(red) {
      for (let id of red.humanos) {
        let x = red.buf[id][red.tick],
          s = JSON.stringify(x);
        red.grab.ult[id] !== s && (red.grab.ult[id] = s, (red.grab.ints[id] ??= []).push([red.tick, JSON.parse(s)]))
      }
    }
    // When the fight ends, what was recorded is handed to whoever asked for it (pantalla-online.js saves it)
    redEntregarGrabacion(fin) {
      let red = this.red,
        g = red?.grab;
      if (!g) return;
      red.grab = null;
      try {
        red.alGrabar?.({
          ints: g.ints,
          ticks: red.tick,
          ganador: fin?.ganador ?? null,
          motivo: fin?.motivo ?? `ko`
        })
      } catch {}
    }
    redCortada() {
      let red = this.red;
      red && !red.terminada && (red.cortada = !0)
    }
    // A "fingerprint" of the fight state: if the two PCs do not match, they have desynced
    redHash(c) {
      let ids = [...c.lados.keys()],
        partes = [];
      for (let id of ids)
        for (let a of c.actoresDe(id)) partes.push(`${id}:${Math.round(a.hp)}:${a.x.toFixed(1)}:${a.z.toFixed(1)}`);
      return partes.join(`|`)
    }
    redComparar(k) {
      let red = this.red,
        c = red?.chk[k];
      if (!c || c.yo === void 0 || c.otro === void 0) return;
      if (c.yo !== c.otro) red.desync++, console.warn(`[EN RED] desfase en el tick ${k}`, c.yo, c.otro);
      delete red.chk[k]
    }
    // NETWORK BATTLE with the tab/window in the background: the browser throttles requestAnimationFrame and the
    // fight would freeze (the other player would see it stuck). A clock in a Worker (which the browser does not
    // throttle) keeps producing frames while the ticker is stalled (>200 ms without a frame). With the page
    // in view the ticker is in charge and this clock does nothing.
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
          if (!this.activa || !this.red) return void this.redLatido(!1);
          // If the ticker keeps producing frames (page in view) it is not needed: it only kicks in when stalled
          if (ahora - this.tRaf < 200) return;
          try {
            this.cuadro(dt)
          } catch (e) {
            this.fallosDeCuadro++ % lt === 0 && console.error(`Error en el cuadro de la arena (segundo plano)`, e), this.input.endFrame()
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
      if (!red) return;
      window.__PR_REGLAS_JUEGO?.sobreescribir?.(null);
      this.red = null, this.mundo.yoId = this.mundo.rivalId = null;
      try {
        red.trans.cerrar()
      } catch {}
      window.__PR_RED_PARTIDA = null
    }
    // Builds who owns each role from my point of view. Team 0 = local + aliado2; team 1 = bot + bot2.
    // V: role (the usual ids) -> real side. This way the HUD is built the same for anyone.
    redArmar(c) {
      let equipo = id => id === L || id === `aliado2` ? 0 : 1,
        yo = c.yo === `bot` || c.yo === `aliado2` || c.yo === `bot2` ? c.yo : L,
        yo2 = c.yo2 && c.yo2 !== yo ? c.yo2 : null,
        mio = equipo(yo),
        companero = mio === 0 ? [L, `aliado2`] : [`bot`, `bot2`],
        rivales = mio === 0 ? [`bot`, `bot2`] : [L, `aliado2`],
        V = {
          local: yo,
          aliado2: companero.find(x => x !== yo),
          bot: rivales[0],
          bot2: rivales[1]
        },
        rol = yo2 ? Object.keys(V).find(k => V[k] === yo2) : null,
        disp = c.disp ?? {};
      return {
        yo: yo,
        yo2: yo2,
        // SPECTATOR (watch only): controls no side; the host (who === `host`) passes the guest's data to them
        espectador: c.espectador === !0,
        // REPLAY (online-screen.js marks it in __PR_RED_PARTIDA): nobody else waits for it, so it can be paused
        repeticion: !!window.__PR_RED_PARTIDA?.repeticion,
        esHost: c.quien === `host`,
        espectadores: Array.isArray(c.espectadores) ? c.espectadores : [],
        // Host: the id (from the relay) of the guest who plays. Only they can cut the battle.
        rivalId: typeof c.rivalId == `string` ? c.rivalId : null,
        mios: c.espectador === !0 ? [] : yo2 ? [yo, yo2] : [yo],
        humanos: Array.isArray(c.humanos) && c.humanos.length ? c.humanos : [L, `bot`],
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
    cuadroRed(e, t) {
      let red = this.red,
        yo = red.yo,
        yo2 = red.yo2,
        combate = this.combate,
        jug = combate?.jugador(yo),
        vivo = id => combate?.actorVisibleDe(id) ?? combate?.actoresDe(id)[0],
        actor = () => vivo(yo),
        act = actor();
      if (!combate || !jug || !act) return this.input.endFrame();
      let paso = Math.min(e, 6),
        dt = paso / 60;
      // No slow motion or pause: they would stall the other player
      this.lento = 1;
      if (red.cortada && !red.terminada) {
        // The other one left: I win
        red.terminada = !0;
        // Combat log: who disconnected (the humans not on this PC) and who wins (combat-log.js)
        window.__PR_REGISTRO?.desconexion?.(jug.ladoId, red.humanos.filter(id => !red.mios.includes(id)));
        let fin = t.fin(combate, jug.ladoId, yo, red.aliadoId);
        return this.avisarFin({
          ganador: jug.ladoId
        }, jug, fin), this.historia = null, this.input.endFrame()
      }
      if (!red.terminada && !red.espectador) {
        // 1. My device (or both if I have P2 on this PC), once per frame.
        // With a single human on the right, the switch strip goes on the right (mirrored).
        let dos = !!yo2,
          nuevas = {},
          aims = [];
        this.asegurarGestoP2();
        let crudo = dos ? this.leerDispositivo(red.disp[yo] || `teclado`, jug, act) : this.leerMando(jug, act),
          opc = red.espejo ? {
            sinPicker: !0,
            jugId: yo,
            gesto: this.gestoP2,
            fijo: !0
          } : {
            jugId: yo,
            omitirAim: dos,
            fijo: !0
          };
        dos && (opc.omitirAim = !0), nuevas[yo] = Ze(this.control, combate, jug, act, crudo, dt, opc), aims.push({
          act: act,
          apuntando: crudo.apuntando
        });
        if (dos) {
          let jug2 = combate.jugador(yo2),
            act2 = vivo(yo2);
          if (jug2 && act2) {
            let crudo2 = this.leerDispositivo(red.disp[yo2] || `mando`, jug2, act2);
            nuevas[yo2] = Ze(this.control, combate, jug2, act2, crudo2, dt, {
              sinPicker: !0,
              omitirAim: !0,
              jugId: yo2,
              gesto: this.gestoP2,
              fijo: !0
            }), aims.push({
              act: act2,
              apuntando: crudo2.apuntando
            })
          }
          let aimAct = act,
            aim = null;
          for (let x of aims) x.apuntando && (aimAct = x.act, aim = x.apuntando);
          je(this.control, aimAct, aim, dt)
        }
        for (let id of red.mios) {
          let n = nuevas[id];
          n && (red.pend[id] = {
            ...n,
            acciones: [...(red.pend[id]?.acciones ?? []), ...n.acciones].slice(0, r.accionesPorIntencion)
          })
        }
        // 2. My intentions for the next ticks (always D ahead of the simulation)
        let salida = {},
          desde = red.enviado,
          hubo = !1;
        for (; red.enviado < red.tick + red.D;) {
          for (let id of red.mios) {
            let actual = red.pend[id] ?? Qe(red.ultima[id], this.cursorDelMando());
            red.pend[id] = null;
            let copia = JSON.parse(JSON.stringify(actual));
            red.ultima[id] = copia, red.buf[id][red.enviado] = copia, (salida[id] ??= []).push(copia)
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
      // 3. Simulate: only if I have every human's data for that tick (otherwise I wait for the other).
      // A replay with the pause open does not advance (same freeze as against the CPU: pausarPorGiro)
      let pausaRep = red.repeticion && this.pausarPorGiro(!1);
      let pasos = !pausaRep && red.rivalListo && !red.terminada ? t.pasos(e * (window.__PR_REGLAS_JUEGO?.factorVelocidad?.() ?? 1)) : (t.pausar(), 0),
        hecho = 0,
        u;
      for (; hecho < pasos; hecho++) {
        if (!red.humanos.every(id => red.buf[id][red.tick])) {
          red.esperando++, t.pausar();
          break
        }
        red.esperando = 0, red.grab && this.redAnotar(red), t.pendienteExtras = red.humanos.filter(id => id !== L).map(id => ({
          id: id,
          intencion: red.buf[id][red.tick]
        })), climaTick(this.ctx, this.escena.actors, $), t.paso(combate, this.ctx, red.buf[L][red.tick], () => {
          u = this.mundo.avanzar(combate, actor() ?? act, {
            dtTicks: 1,
            dtSeconds: $,
            congelada: !1
          })
        });
        for (let id of red.humanos) delete red.buf[id][red.tick];
        red.tick++;
        if (red.tick % 60 === 0) {
          let h = this.redHash(combate);
          (red.chk[red.tick] ??= {}).yo = h, !red.espectador && red.trans.enviar({
            t: `chk`,
            k: red.tick,
            h
          }), this.redComparar(red.tick)
        }
        if (this.avisarFinDeHistoria(combate, t)) {
          red.terminada = !0;
          break
        }
      }
      hecho === 0 && (u = this.mundoQuieto(combate, act, paso, dt));
      // 4. HUD: mine as own (my side), the others as rivals / allies (same as against an AI)
      let jugHud = combate.jugador(yo) ?? jug,
        actHud = actor() ?? act,
        ficha = q(combate, jugHud, actHud, u, this.manifest, red.espejo ? this.gestoP2 : this.escena.gesto, red.controlesVista, this.gestoP2, red.V);
      red.espejoHud && (ficha.espejo = !0), ficha = this.fichaEnNiebla.ajustar(ficha, u !== void 0 && u.veloDeNiebla !== `nitido`, prKeyHud(u)), this.prHud(ficha, dt), red.espectador || this.pintarTactil(ficha, jugHud, combate)
    }
    cuadroDeHistoria(e, t) {
      let n = this.combate,
        r = n?.jugador(L),
        i = () => n?.actorVisibleDe(`local`) ?? n?.actoresDe(`local`)[0],
        a = i();
      if (!n || !r || !a) return this.input.endFrame();
      let o = Math.min(e, 6),
        s = o / 60,
        c = this.pausarPorGiro(!1);
      // Weather (and the passives' tick inside it) runs once per simulation tick below, like in a network battle: with
      // the frame's time it depended on the screen and a replay could not be repeated
      if (c) t.pausar();
      // Replay (user 13/12/2026): nothing of the keyboard or gamepad is read (TAB, aim, slow motion), like a network
      // spectator; every intention comes from the recording
      else if (window.__PR_REPRO_ACTIVA) t.anotar($e(G(0))), t.anotarExtras([]);
      else {
        let ints = this.intencionesHumanas(n, r, a, s);
        t.anotar(this.localEsBot ? $e(this.cursorDelMando()) : ints.propia), t.anotarExtras(ints.extras)
      }
      (() => {
        let m = climaMarcas(this.ctx), fx = this.escena.fx, mapa = this.ctx.mapa;
        fx.climaId = m.clima.id, fx.terrenoId = m.terreno.id, fx.salaId = m.sala.id;
        fx.climaAncho = this.app.screen.width, fx.climaAlto = this.app.screen.height;
        fx.arenaHalfWidth = mapa?.halfWidth ?? 380, fx.arenaDepth = mapa?.depth ?? 480;
        this.hud.ponerCampo?.(m);
      })();
      let l = c ? 0 : t.pasos(e * this.lento * (window.__PR_REGLAS_JUEGO?.factorVelocidad?.() ?? 1)),
        u;
      l === 0 && (u = this.mundoQuieto(n, a, o, s));
      for (let e = 0; e < l && (climaTick(this.ctx, this.escena.actors, $), t.paso(n, this.ctx, this.prIntencion(t), () => {
          let e = i() ?? a;
          u = this.mundo.avanzar(n, e, {
            dtTicks: 1,
            dtSeconds: $,
            congelada: !1
          })
        }), this.prAnotar(t), !this.avisarFinDeHistoria(n, t)); e++);
      let d = n.jugador(`local`) ?? r,
        f = i() ?? a,
        p = this.fichaEnNiebla.ajustar(q(n, d, f, u, this.manifest, this.escena.gesto, this.controles, this.gestoP2), u !== void 0 && u.veloDeNiebla !== `nitido`, prKeyHud(u));
      this.prHud(p, s), window.__PR_REPRO_ACTIVA || this.pintarTactil(p, d, n)
    }
    // Reads keyboard or gamepad according to the start-up `controles` map (P1 + P2 extras).
    intencionesHumanas(combate, jugLocal, actLocal, dt) {
      let extras = [],
        c = this.controles,
        propia;
      if (!c) {
        propia = Ze(this.control, combate, jugLocal, actLocal, this.marcarLento(this.leerMando(jugLocal, actLocal), jugLocal, actLocal), dt);
        return { propia, extras }
      }
      this.asegurarGestoP2();
      let aims = [],
        motivos = [],
        dLocal = this.dispositivoDe(L) || `teclado`,
        rawLocal = this.leerDispositivo(dLocal, jugLocal, actLocal);
      motivos.push(this.motivoLento(rawLocal, jugLocal, actLocal, L)), propia = Ze(this.control, combate, jugLocal, actLocal, rawLocal, dt, {
        omitirAim: !0,
        fijo: !0
      }), aims.push({
        act: actLocal,
        apuntando: rawLocal.apuntando
      });
      for (let id in c) {
        if (id === L || !this.esHumano(id)) continue;
        let jug = combate.jugador(id),
          act = combate.actorVisibleDe(id) ?? combate.actoresDe(id)[0];
        if (!jug || !act) continue;
        let raw = this.leerDispositivo(c[id], jug, act);
        motivos.push(this.motivoLento(raw, jug, act, id)), extras.push({
          id,
          intencion: Ze(this.control, combate, jug, act, raw, dt, {
            sinPicker: !0,
            omitirAim: !0,
            jugId: id,
            gesto: this.gestoP2,
            fijo: !0
          })
        }), aims.push({
          act: act,
          apuntando: raw.apuntando
        })
      }
      // Slow motion: P1 or P2 (aim / switch), same rule as in single player.
      this.aplicarLento(motivos);
      // A single aimIndicator: the last human who is charging an attack.
      let aimAct = actLocal,
        aim = null;
      for (let x of aims) x.apuntando && (aimAct = x.act, aim = x.apuntando);
      return je(this.control, aimAct, aim, dt), {
        propia,
        extras
      }
    }
    asegurarGestoP2() {
      this.gestoP2 || (this.gestoP2 = new this.escena.gesto.constructor)
    }
    // Local multiplayer: actors of the 2 humans to center the camera between them.
    sujetosCamara(combate) {
      // NETWORK BATTLE with two humans on this PC: the camera frames both of them
      // (the spectator frames the first two: local and bot)
      // A replay against the CPU too: it is watched like a spectator (user 13/12/2026)
      let y2 = this.red?.yo2 ?? (this.red?.espectador || window.__PR_REPRO_ACTIVA ? `bot` : null);
      if (y2 && combate) {
        let y1 = this.red?.yo ?? `local`,
          a = combate.actorVisibleDe(y1) ?? combate.actoresDe(y1)[0],
          b = combate.actorVisibleDe(y2) ?? combate.actoresDe(y2)[0];
        return a && b ? {
          a,
          b
        } : null
      }
      let c = this.controles;
      if (!c || !combate) return null;
      let ids = window.__PR_MULTIJUGADOR?.humanosDe?.(c);
      if (!ids || ids.length < 2) return null;
      let p2 = ids.find(id => id !== L);
      if (!p2) return null;
      let a = combate.actorVisibleDe(L) ?? combate.actoresDe(L)[0],
        b = combate.actorVisibleDe(p2) ?? combate.actoresDe(p2)[0];
      return a && b ? {
        a,
        b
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
    cursorDelMando() {
      return (this.enTactil() ? this.tactil : this.enMando() ? this.mando : this.teclado)?.cursor() ?? this.cursorWorld()
    }
    punteriaViva(e) {
      let r = this.historia ? this.historia.aimOf(this.combate?.actoresDe(`local`).some(t => t === e || re(t) === e) ?? !1) : this.liveAim && e === this.actorLocal() ? this.cursorDelMando() : void 0;
      return r ?? this.miraDelBot(e)
    }
    // The AI has no live aim: during wind-ups and channels (Focus Punch, beams, flames) it kept turning to the point
    // picked at cast time, often behind it once the rival walked past. It follows the closest rival instead.
    // Only CPU players (esBot): a remote human in a network battle keeps the aim it sends.
    miraDelBot(e) {
      let c = this.ctx;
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
    avisarFinDeHistoria(e, t) {
      let n = t.fin(e, void 0, this.red?.yo, this.red?.aliadoId);
      if (!n) return !1;
      this.prGuardarGrabacion(n);
      this.red?.grab && this.redEntregarGrabacion(n);
      let r = e.jugador(this.red?.yo ?? L);
      return r && this.avisarFin(e.resultado() ?? {
        empate: !0
      }, r, n), this.historia = null, !0
    }
    avisarFin(e, t, n) {
      if (!e || !this.alTerminar) return;
      let r = this.alTerminar;
      this.alTerminar = null, window.dispatchEvent(new Event(`blur`)), this.activa = !1, this.soltarGuia(), a(`resultado`);
      let i = `empate` in e ? `empate` : e.ganador === t.ladoId ? `ganaste` : `perdiste`;
      i === `ganaste` && ee(), r({
        resultado: i,
        ...n ? {
          historia: n
        } : {}
      })
    }
    entrada(e, t, n, r, i, a) {
      if (!r) {
        let r = !e.termino && V(this.control, e, t, i, a);
        return this.localEsBot ? null : Oe(this.control, n, i, r, a)
      }
      let o = this.guia.dirigido?.permite;
      return o === `rueda` && i.rueda !== 0 ? n.selected = ke(n.selected, i.rueda, n.moves.length) : o === `cambio` && V(this.control, e, t, i, a), null
    }
    enTactil() {
      return this.detector.modo === `tactil`
    }
    enMando() {
      return this.detector.modo === `mando` && this.mando !== null
    }
    leerMando(e, t) {
      // With a multi controls map, P1 does not share the detector: uses their fixed device
      let d = this.dispositivoDe(L);
      if (d) return this.leerDispositivo(d, e, t);
      return !this.enTactil() && !this.enMando() ? this.teclado.leer() : (this.input.takeWheelSteps(), this.mando && this.enMando() ? this.combate?.termino ? xe(this.mando.cursor()) : this.mando.leer(this.contextoTactil(e, t)) : this.tactil.leer(this.contextoTactil(e, t)))
    }
    leerDispositivo(dispositivo, jug, act) {
      if (dispositivo === `mando`) {
        this.input.takeWheelSteps();
        if (!this.mando) return this.teclado.leer();
        return this.combate?.termino ? xe(this.mando.cursor()) : this.mando.leer(this.contextoTactil(jug, act))
      }
      // keyboard (+ mouse): do not let the gamepad detector steal the input
      return this.teclado.leer()
    }
    contextoTactil(e, t) {
      return {
        actor: t.isAlive ? {
          pos: t.pos,
          mirando: E(t),
          moves: t.moves,
          tomado: t.isLocked
        } : null,
        banco: U(e),
        alMundo: e => this.mundo.alMundo(e.x, e.y)
      }
    }
    pintarTactil(e, t, n) {
      this.enTactil() && this.capaTactil.pintar(e, U(t), n.debeElegir(`local`) ? n.esperaTrasKo(L) : void 0)
    }
    pausarPorGiro(e) {
      let g = this.enTactil() && window.innerHeight > window.innerWidth,
        t = g || !!window.__PR_PAUSA?.activa;
      return this.capaTactil.girar(g), t ? this.reglas.pausadas = !0 : this.pausadaPorGiro && (this.reglas.pausadas = e), this.pausadaPorGiro = t, e || t
    }
    alCambiarDeEntrada() {
      let e = this.enTactil();
      this.tactil.reiniciar(), this.mando?.reiniciar(), this.capaTactil.mostrar(e), this.hud.el.classList.toggle(`tactil`, e), document.getElementById(`arena`)?.classList.toggle(`tactil`, e), this.mundo.subida = e ? 28 : 0, this.control.picker.tactil = e, this.control.pickerP2 && (this.control.pickerP2.tactil = e), this.activa && (this.cssScale = this.ajustar())
    }
    soltarGuia() {
      this.guia.soltar()
    }
    descartar() {
      // X → fx.vaciar clears particles, lens/heat screen filters, and clima Graphics.
      // climaQuitar turns off the three marks and the fog flag (like Clear).
      this.combate && X(this.combate, this.escena, this.mundo), climaQuitar(this.ctx), this.combate = null
    }
    actorLocal() {
      return this.combate?.actorDe(this.red?.yo ?? L)
    }
    prMarca() {
      try {
        let f = this.escena.fx,
          g = this.prG;
        if (!g || g.destroyed) g = this.prG = new f.flashRect.constructor, g.label = `marca-mouse`;
        g.parent !== f.floor && f.floor.addChild(g);
        let ver = window.__PR_MARCA_MOUSE !== !1 && this.activa && !!this.combate && !this.enMando() && !this.enTactil();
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
        g.position.set(Math.round(q.sx), Math.round(q.sy))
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
