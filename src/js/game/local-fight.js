import {
  o as pedirMusica
} from "/js/game/trainers.js";
import {
  B as PRnom,
  C as t,
  U as n,
  i as r,
  l as i,
  pt as a,
  r as o,
  w as s,
  x as c
} from "/js/game/end-summary.js";
import {
  t as l
} from "/js/game/names.js";
import {
  Ht as u,
  V as d,
  bt as f,
  et as p,
  ot as m
} from "/js/game/hud-stages.js";
import {
  At as h,
  Ut as g,
  jt as _,
  o as v,
  dt as PRarte
} from "/js/game/index.js";
import {
  t as y
} from "/js/game/ai-profile.js";
import {
  n as b,
  r as x
} from "/js/game/network-arena-pieces.js";
var S = 8e3,
  C = 5e3;

function w(e) {
  return {
    ...e,
    movimientos: [...e.movimientos]
  }
}

function T(e, t) {
  let n = {
      semilla: t.semilla,
      perfil: y(t.rival.ia),
      // NETWORK BATTLE: the host's trainer (local side)
      ...t.red?.skinLocal ? {
        skinLocal: t.red.skinLocal
      } : {}
    },
    x = Array.isArray(t.rival.extra) && t.rival.extra.length ? {
      extra: t.rival.extra.map(e => ({
        skin: e.entrenador,
        equipo: e.equipo,
        perfil: y(e.ia ?? t.rival.ia)
      }))
    } : {};
  // Allies of your side's CPU (training with a double TEAM)
  Array.isArray(t.aliados) && t.aliados.length && (x.aliados = t.aliados.map(e => ({
    skin: e.entrenador,
    equipo: e.equipo,
    perfil: y(e.ia ?? t.rival.ia)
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

function E(e, t) {
  return e.t === `historiaLegendario` ? l(e.legendario, n[e.legendario].nombre) : t.rival.sinEntrenador ? t.rival.nombre : Array.isArray(t.rival.extra) && t.rival.extra.length ? [t.rival.entrenador, ...t.rival.extra.map(e => e.entrenador)].map(e => PRnom(e)).join(document.documentElement.lang === `en` ? ` & ` : ` y `) : PRnom(t.rival.entrenador) || t.rival.nombre
}

function D(e, t, n) {
  return t.ganador !== e.ganador || t.motivo === `abandono` ? null : {
    propios: e.ko.propios,
    rivales: e.ko.rivales,
    linea: `vs ${n} · ${o(e.ticks/60)}`
  }
}

// Spectator's final banner (network battle): side 0 (host) or side 1 wins, a draw, or it was cut
function PRfinEspectador(red, fin) {
  let en = document.documentElement.lang === `en`,
    nombres = Array.isArray(red.nombresLados) ? red.nombresLados : [],
    lado = fin.ganador === 0 || fin.ganador === 1 ? String(nombres[fin.ganador] || (fin.ganador === 0 ? (en ? `HOST` : `ANFITRIÓN`) : (en ? `RIVAL` : `RIVAL`))).toUpperCase() : null;
  if (fin.motivo === `abandono`) return {
    titulo: en ? `MATCH CUT SHORT` : `SE CORTÓ EL COMBATE`,
    texto: en ? `A player left.` : `Alguien se fue.`
  };
  if (lado) return {
    titulo: en ? `${lado} WINS` : `GANA ${lado}`,
    texto: ``
  };
  return {
    titulo: en ? `DRAW` : `EMPATE`,
    texto: ``
  }
}

function O(e) {
  return new Promise(t => new k(e, t).empezar())
}
var k = class {
  o;
  listo;
  estado = `cargando`;
  vence;
  carga = g(u().contraLaCpu.preparandoLaArena);
  salir = t();
  relojDeSalir;
  continuar = null;
  relojDelAviso;
  soltarEspera = null;
  soltarTeclas = null;
  constructor(e, t) {
    this.o = e, this.listo = t, this.vence = Date.now() + e.arranque.plazoS * 1e3 - C
  }
  empezar() {
    let {
      o: e,
      carga: t
    } = this, n = e.arranque;
    try {
      let l = T(e.pedido, n);
      [l.skin, ...(l.extra ?? []).map(x => x.skin), ...(l.aliados ?? []).map(x => x.skin)].forEach(x => x && PRarte(x))
    } catch {}
    e.pedido.t === `historiaRuta` && v(`ruta`), N(), e.arena.el.hidden = !0, e.arena.app.hidden = !1, e.arena.montar(t.el), this.ponerSalir(), window.addEventListener(`pagehide`, this.alCerrarLaPagina), !n.entrenamiento && e.historia.entregas.marcarEnCurso(n.pelea, this.vence, {
      rival: E(e.pedido, n)
    }), e.alMontar?.(() => this.abandonar(null)), n.entrenamiento?.ver && (n.entrenamiento.perfilVer = y({
      habilidad: 6,
      personalidad: `balanceado`
    })),     pedirMusica(`pelea`), e.sesion.iniciar(n.propio.map(w), n.rival.equipo.map(w), e => this.alTerminar(e), {
      mapa: n.mapa,
      // false = empty stands (route / training / events / legendaries)
      publico: n.publico,
      entrenamiento: n.entrenamiento,
      // Controls per player (keyboard/gamepad): generic for training and tournament
      controles: n.controles,
      // NETWORK BATTLE: which side I am on (local = host, bot = the one who joins)
      red: n.red,
      historia: {
        lados: T(e.pedido, n),
        ticks: n.ticks
      },
      progreso: e => t.estado(u().contraLaCpu.preparandoLosEfectos(Math.round(e * 100)), null),
      alSortearArena: e => t.detalle(u().contraLaCpu.arena(e.toUpperCase())),
      // NETWORK BATTLE: I have loaded, the other PC is still pending
      alEsperarRival: () => t.estado(document.documentElement.lang === `en` ? `Waiting for the opponent…` : `Esperando al rival…`, null),
      alArrancar: () => {
        this.estado === `cargando` && (this.estado = `jugando`, e.arena.app.hidden = !0, e.arena.el.hidden = !1)
      }
    }).catch(e => {
      console.error(`No se pudo armar la pelea local de la historia`, e), this.falloDeCarga(s().carga.noArena)
    })
  }
  ponerSalir() {
    let e = r().barra;
    _({
      texto: e.salir,
      titulo: e.consecuencia,
      accion: () => this.tocarSalir()
    }), window.__PR_PAUSA?.enCombate(() => this.estado === `jugando`, () => this.abandonar(this.esEspectador() ? null : b()), this.esEspectador() ? `libre` : void 0)
  }
  // Someone only watching a network battle: leaving is not abandoning (it does not count as a loss nor touch anything)
  esEspectador() {
    return this.o.arranque.red?.espectador === !0
  }
  tocarSalir() {
    if (this.estado === `final`) return this.continuar?.();
    if (this.estado === `pendiente`) return this.volverSinRespuesta();
    if (this.estado !== `jugando` && this.estado !== `cargando`) return;
    if (this.estado === `jugando` && window.__PR_PAUSA) return window.__PR_PAUSA.abrir();
    let e = r().barra;
    if (clearTimeout(this.relojDeSalir), this.salir.tocar(performance.now()) === `confirmado`) return this.abandonar(this.esEspectador() ? null : b());
    h(e.pregunta, e.consecuencia), this.relojDeSalir = setTimeout(() => {
      this.salir.desarmar(), h(e.salir, e.consecuencia)
    }, c)
  }
  // HP of your Pokémon (local + own ally) for hardcore on abandoning.
  snapshotVida() {
    try {
      let a = this.o.arena,
        f = a?.historia && a?.combate ? a.historia.fin(a.combate) : null;
      return Array.isArray(f?.vida) ? f.vida : void 0
    } catch {
      return
    }
  }
  alCerrarLaPagina = () => {
    (this.estado === `cargando` || this.estado === `jugando`) && !this.o.arranque.entrenamiento && this.o.historia.entregas.cerrarLaPagina(this.o.arranque.pelea), this.alIrse(this.snapshotVida())
  };
  alIrse = (vida) => {
    if (!(this.estado === `cargando` || this.estado === `jugando`)) return;
    let msg = {
      t: `historiaAbandono`,
      pelea: this.o.arranque.pelea
    };
    // Spectator: only the start-up is cleaned; no batch is cut and fainted Pokémon are not touched
    this.esEspectador() ? msg.sinCortarRun = !0 : Array.isArray(vida) && (msg.vida = vida), this.o.historia.socket?.canalDeHistoria().mandar(msg)
  };
  // The arena never got to start: the start-up is cleaned on the server without cutting the run
  // (otherwise an error halfway through the loading screen counted as abandoning the tournament/gym).
  falloDeCarga(e) {
    this.estado === `cargando` && this.o.historia.socket?.canalDeHistoria().mandar({
      t: `historiaAbandono`,
      pelea: this.o.arranque.pelea,
      sinCortarRun: !0
    }), this.cerrar({
      tipo: `noSeAbrio`,
      texto: e || s().carga.noArena,
      motivo: `carga`,
      rival: this.o.arranque.rival.entrenador
    })
  }
  abandonar(e) {
    this.alIrse(this.snapshotVida()), this.cerrar({
      tipo: `jugado`,
      ...e ? {
        aviso: e
      } : {},
      rival: this.o.arranque.rival.entrenador
    })
  }
  alTerminar(e) {
    let t = e.historia;
    if (this.estado !== `jugando` || !t) return;
    this.estado = `guardando`, clearTimeout(this.relojDeSalir), h(r().barra.salir, ``);
    let {
      o: n
    } = this, i = n.arranque.pelea;
    n.historia.entregas.terminarEnCurso(i), M(A()), this.soltarEspera = n.historia.entregas.esperar(i, e => this.alResponder(t, e));
    let a = n.arranque.firma,
      o = {
        ticks: t.ticks,
        registro: t.registro,
        ganador: t.ganador,
        motivo: t.motivo,
        vista: t.vista,
        eficaces: t.eficaces,
        vida: t.vida,
        bayas: t.bayas,
        usos: t.usos,
        esfuerzo: t.esfuerzo,
        iluminacion: !!t.iluminacion,
        ...a === void 0 ? {} : {
          firma: a
        }
      };
    n.historia.entregas.entregar(i, this.vence, o, {
      rival: E(n.pedido, n.arranque),
      ko: t.ko
    }), this.estado === `guardando` && (n.historia.socket?.abierto ? this.relojDelAviso = setTimeout(() => this.mostrarPendiente(t), S) : this.mostrarPendiente(t))
  }
  alResponder(e, t) {
    if (this.soltarEspera = null, this.estado !== `guardando` && this.estado !== `pendiente`) return;
    clearTimeout(this.relojDelAviso);
    let n = t.tipo === `verificada` ? t.msg.fin : void 0;
    if (!n) return this.cerrar({
      tipo: `jugado`,
      aviso: s().carga.noSeGuardo,
      rival: this.o.arranque.rival.entrenador
    });
    if (n.noVerificada) return this.cerrar({
      tipo: `jugado`,
      aviso: s().carga.noVerificada,
      rival: this.o.arranque.rival.entrenador
    });
    this.mostrarFinal(e, n, t.tipo === `verificada` ? t.msg.historia ?? void 0 : void 0)
  }
  mostrarPendiente(e) {
    if (this.estado !== `guardando`) return;
    this.estado = `pendiente`, h(s().entrega.volverAlMenu, ``);
    let {
      el: t,
      soltar: n
    } = j(e, E(this.o.pedido, this.o.arranque), () => this.volverSinRespuesta());
    this.soltarTeclas = n, M(t), t.querySelector(`[data-foco=primario]`)?.focus({
      preventScroll: !0
    })
  }
  volverSinRespuesta() {
    this.cerrar({
      tipo: `jugado`,
      aviso: s().carga.sinConexion,
      rival: this.o.arranque.rival.entrenador,
      pendiente: !0
    })
  }
  mostrarFinal(e, t, n) {
    let r = i(t.ganador, 0),
      a = this.o.arranque.rival.entrenador;
    this.estado = `final`, this.soltarElEsc(), this.continuar = () => this.cerrar({
      tipo: `jugado`,
      resultado: r,
      rival: a,
      extra: (this.o.arranque.rival.extra ?? []).map(e => e.entrenador)
    });
    let o = x({
      resultado: r,
      // SPECTATOR of a network battle: not "you won/lost", but who won. Same in a replay against the CPU (user
      // 13/12/2026): whoever watches it may not be who played it (apodoLocal: the name saved with the replay)
      mirado: this.o.arranque.red?.espectador ? PRfinEspectador(this.o.arranque.red, t) : window.__PR_REPRO_ACTIVA ? PRfinEspectador({
        nombresLados: [window.__PR_REPRO?.arranque?.apodoLocal || (document.documentElement.lang === `en` ? `PLAYER` : `JUGADOR`), E(this.o.pedido, this.o.arranque)]
      }, t) : null,
      motivo: t.motivo,
      historia: n ?? void 0
    }, {
      otra: null,
      salir: this.continuar,
      historia: !0
    }, D(e, t, E(this.o.pedido, this.o.arranque)));
    // SAVE REPLAY next to CONTINUE (replay-files.js), won or lost
    try {
      window.__PR_REPETICION?.botonFinal?.(o, this.o.arranque)
    } catch (e) {
      console.warn(`[REPETICION] botón del final`, e)
    }
    M(o), o.querySelector(`[data-foco=primario]`)?.focus({
      preventScroll: !0
    })
  }
  soltarElEsc() {
    this.soltarTeclas?.(), this.soltarTeclas = null
  }
  cerrar(t) {
    this.estado !== `cerrada` && (this.estado = `cerrada`, window.__PR_PAUSA?.fuera(), window.removeEventListener(`pagehide`, this.alCerrarLaPagina), clearTimeout(this.relojDeSalir), clearTimeout(this.relojDelAviso), this.soltarEspera?.(), this.soltarElEsc(), this.o.historia.entregas.terminarEnCurso(this.o.arranque.pelea), this.carga.soltar(), this.o.sesion.salir(), pedirMusica(`resultado`), N(), this.o.arena.el.hidden = !0, this.o.arena.app.hidden = !1, this.listo(t))
  }
};

function A() {
  return m(`div`, {
    class: `escenario fin-red guardando-pelea`
  }, a({
    titulo: s().carga.guardando,
    clase: `cartel-red`,
    attrs: {
      role: `status`,
      "aria-live": `polite`
    }
  }))
}

function j(e, t, n) {
  let r = i(e.ganador, 0),
    c = s().entrega,
    l = p(c.volverAlMenu, n, {
      rol: `primario`,
      tecla: `ESC`
    });
  l.dataset.foco = `primario`;
  let d = m(`div`, {
      class: `escenario fin-red pendiente-pelea`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-labelledby": `titulo-pendiente`
    }, a({
      acento: r === `ganaste` ? `propio` : r === `perdiste` ? `rival` : `linea`,
      clase: `cartel-red cartel-fin`
    }, m(`h2`, {
      class: `fin-${r} px24 txt-duro`,
      id: `titulo-pendiente`
    }, u().resultado[r]), m(`div`, {
      class: `resumen-fin`
    }, m(`span`, {
      class: `linea-fin`
    }, `vs ${t} · ${o(e.ticks/60)}`)), m(`div`, {
      class: `porque-fin`,
      role: `status`,
      "aria-live": `polite`
    }, c.seGuarda), m(`div`, {
      class: `porque-fin`
    }, c.teEspera), m(`div`, {
      class: `acciones sombra-chica`
    }, l))),
    f = e => {
      e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), n())
    };
  return document.addEventListener(`keydown`, f), {
    el: d,
    soltar: () => document.removeEventListener(`keydown`, f)
  }
}

function M(e) {
  let t = document.getElementById(`arena-fin`);
  if (!t) return;
  t.replaceChildren(e), t.hidden = !1;
  let n = document.querySelector(`#juego canvas`);
  n && d(e, n), f(e)
}

function N() {
  let e = document.getElementById(`arena-fin`);
  e && (e.hidden = !0, e.replaceChildren())
}
export {
  O as jugarPeleaLocal, T as ladosDeLaPelea, E as nombreDelRival, w as pedidoDeMiembro, D as resumenDeLaPelea
};
