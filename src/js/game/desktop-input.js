// Mouse and keyboard input: gestures to moves, aim and switching
import { Mt as Bt } from "/js/game/index.js";
import { Pt as Ee, kt as Re, Mt as Te, At as ve } from "/js/game/hud-stages.js";
import { Po, Y, ko, lo } from "/js/game/touch-input.js";

var Bo = {
    mover: {
      x: 0,
      y: 0
    },
    apuntar: {
      x: 0,
      y: 0
    },
    elegir: [],
    apuntando: null,
    lanzar: null,
    cancelar: !1,
    reactivar: !1,
    esquivar: !1,
    saltar: !1,
    tira: lo,
    pausa: !1
  };

var Vo = {
    ...lo,
    tabRecienApretado: !0,
    tabSoltado: !0
  };

var Ho = .85;

function Uo(e) {
  let t = Re(e);
  return t > 0 ? {
    dx: e.x,
    dy: e.y,
    fraccion: Math.min(1, t / Ho)
  } : null
}

var Wo = class {
    botones = new Bt(Te);
    apuntado = null;
    ahora = null;
    bloqueado = !1;
    historial = [];
    fijo = null;
    reiniciar() {
      this.botones.soltarTodo(), this.apuntado = null, this.ahora = null, this.bloqueado = !1, this.historial = [], this.fijo = null
    }
    tomar(e, t, n) {
      if (!e) return this.reiniciar(), Bo;
      this.botones.leer(e, t);
      let {
        mover: r,
        apuntar: i
      } = ve(e, t), a = this.apretar(n), o = this.soltar(n, Uo(i)), s = this.botones, c = s.recien(`sacar`) || !n.conActor && s.recien(`esquivar`);
      return {
        mover: n.conActor ? r : {
          x: 0,
          y: 0
        },
        apuntar: i,
        ...a,
        ...o,
        esquivar: n.conActor && s.recien(`esquivar`),
        saltar: n.conActor && s.recien(`saltar`),
        tira: c ? {
          ...Vo,
          elegir: this.elegirDelBanco()
        } : {
          ...lo,
          elegir: this.elegirDelBanco()
        },
        pausa: s.recien(`pausa`)
      }
    }
    elegirDelBanco() {
      return +!!this.botones.recien(`bancoDer`) - !!this.botones.recien(`bancoIzq`)
    }
    seguirElStick(e) {
      return e ? (this.historial = [...this.historial, e].slice(-4), this.fijo = null, e) : (this.historial.length > 0 && (this.fijo = this.historial[0] ?? null, this.historial = []), this.fijo)
    }
    // The move buttons only choose the move. The right stick only aims with the chosen one: when it goes back to the
    // center the aim stays where it was (the direction of a few frames before, not the spring-back). THROW (L3 by
    // default) throws the chosen move there, or where you face if nothing was aimed. CANCEL drops the aim: the stick
    // has to go back to the center before aiming again
    apretar(e) {
      let t = [],
        n = !1;
      this.ahora = null, Ee.forEach((r, i) => {
        !this.botones.recien(r) || i >= e.movimientos || (e.tomado ? n = !0 : (this.ahora = i, this.apuntado !== null && (this.apuntado = i), t.push(i)))
      });
      // Previous / next move: chooses the one beside the chosen one, wrapping around (4 → 1, 1 → 4), on its own (not the mouse wheel)
      let d = +!!this.botones.recien(`movSiguiente`) - !!this.botones.recien(`movAnterior`);
      if (d && !e.tomado && e.movimientos > 0) {
        let r = (((this.ahora ?? e.elegido) + d) % e.movimientos + e.movimientos) % e.movimientos;
        this.ahora = r, this.apuntado !== null && (this.apuntado = r), t.push(r)
      }
      return e.tomado && this.botones.recien(`lanzar`) && (n = !0), {
        elegir: t,
        reactivar: n
      }
    }
    soltar(e, t) {
      let n = this.botones,
        sel = this.ahora ?? e.elegido,
        puede = e.conActor && !e.tomado && sel < e.movimientos;
      puede || (this.apuntado = null, this.fijo = null, this.historial = []);
      let r = this.apuntado !== null && n.recien(`cancelar`);
      r && (this.apuntado = null, this.fijo = null, this.historial = [], this.bloqueado = !0), t || (this.bloqueado = !1);
      let i = this.bloqueado ? null : this.seguirElStick(t);
      if ((puede && t && !this.bloqueado || this.apuntado !== null) && (this.apuntado = sel), puede && n.recien(`lanzar`)) {
        let e = {
          slot: sel,
          arrastre: i
        };
        return this.apuntado = null, this.fijo = null, this.historial = [], {
          apuntando: null,
          lanzar: e,
          cancelar: r
        }
      }
      return {
        apuntando: this.apuntado === null ? null : {
          slot: this.apuntado,
          arrastre: i
        },
        lanzar: null,
        cancelar: r
      }
    }
  };

// Auto aim (gamepad option): the aim goes to the rival closest to the direction of the stick (or where you face, if
// nothing was aimed), up to 35°, at its distance and within the move's reach. Moves on oneself and aims with no
// rival in that cone stay as they are
var prConoAuto = Math.cos(35 * Math.PI / 180);

function prAutoapuntar(e, t, n, r) {
  if (!t || !r?.length) return t;
  let i = e.pos,
    a = t.punto.x - i.x,
    o = t.punto.z - i.z,
    s = Math.hypot(a, o);
  let f = n ? n.fraccion : 1;
  if (s < 1 || f <= 0) return t;
  let c = s / Math.min(1, f),
    l = null,
    u = prConoAuto;
  for (let e of r) {
    let t = e.x - i.x,
      n = e.z - i.z,
      r = Math.hypot(t, n);
    if (r < 1) continue;
    let d = (t * a + n * o) / (r * s);
    d >= u && (u = d, l = {
      x: t / r,
      z: n / r,
      d: Math.min(r, c)
    })
  }
  return l ? {
    ...t,
    punto: {
      x: i.x + l.x * l.d,
      z: i.z + l.z * l.d
    }
  } : t
}

var Xo = class {
  gestos = new Wo;
  lector;
  enVivo = {
    x: 0,
    z: 0
  };
  ultimo = null;
  conActor = !1;
  alCaer;
  constructor(e, t = () => void 0) {
    this.lector = e, this.alCaer = t
  }
  leer(e) {
    let {
      actor: t
    } = e;
    this.lector.combateTieneElMando() || this.reiniciar(), this.conActor && !t && this.alCaer(), this.conActor = t !== null;
    let n = this.gestos.tomar(this.lector.leerParaCombate(), this.lector.config(), {
        movimientos: t?.moves.length ?? 0,
        tomado: t?.tomado ?? !1,
        elegido: t?.elegido ?? 0,
        conActor: t !== null
      }),
      auto = this.lector.config().autoapuntado !== !1 && e.rivales ? e.rivales() : null,
      r = t && n.apuntando ? prAutoapuntar(t, Y(t, n.apuntando.slot, n.apuntando.arrastre), n.apuntando.arrastre, auto) : null,
      i = t && n.lanzar ? prAutoapuntar(t, Y(t, n.lanzar.slot, n.lanzar.arrastre), n.lanzar.arrastre, auto) : null;
    return n.lanzar && (this.ultimo = n.lanzar), this.enVivo = this.cursorDe(t, r ?? i, Uo(n.apuntar), auto), {
      mover: (t && ko(n.mover, t.pos.z)) ?? {
        x: 0,
        z: 0
      },
      elegir: n.elegir,
      rueda: 0,
      apuntando: r,
      lanzar: i,
      cancelar: n.cancelar,
      reactivar: n.reactivar,
      esquivar: n.esquivar,
      saltar: n.saltar,
      descansar: !1,
      tira: n.tira,
      cambio: null,
      cursor: this.enVivo
    }
  }
  cursor() {
    return this.enVivo
  }
  reiniciar() {
    this.gestos.reiniciar(), this.ultimo = null, this.conActor = !1
  }
  // auto: the rivals for auto aim, also here: moves steered while charging or flying read this cursor after the throw
  cursorDe(e, t, n, auto) {
    if (!e) return this.enVivo;
    if (t) return t.punto;
    let a = n ?? this.ultimo?.arrastre ?? null,
      r = prAutoapuntar(e, Y(e, e.elegido ?? this.ultimo?.slot ?? 0, a), a, auto);
    return r ? r.punto : Po(e)
  }
};

export { Xo };
