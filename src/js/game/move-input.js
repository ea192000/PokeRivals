// Player input to actions: move, choose, aim and throw
import { Ot as Ht, kt as Jt, Et as Rt } from "/js/game/index.js";
import { lo } from "/js/game/touch-input.js";
import { Ii as p, uo as y } from "/js/rules/regions.js";

function Za(e, t, n) {
  if (n <= 0) return e;
  let r = n - 1,
    i = Math.min(Math.max(e, 0), r);
  return t === 0 ? i : Math.min(Math.max(i - Math.sign(t), 0), r)
}

function to(e, t, n) {
  if (!n) {
    for (let n of e.elegir) n < t.moves.length && (t.selected = n);
    e.rueda !== 0 && (t.selected = Za(t.selected, e.rueda, t.moves.length))
  }
}

function no(e, t) {
  return t.slot === null ? e.selectedMove : e.moves[t.slot]
}

// Draws where a player is aiming, with their own marks (e: { ctx, aimIndicator, aimAura }); nothing while they do not aim
function ro(e, t, n, r) {
  let i = n ? no(t, n) : void 0;
  n && i && t.isAlive && !t.isLocked ? (e.aimIndicator.draw(e.ctx, t, i, n.punto, r), p(i, y.auraDeCarga) ? e.aimAura.draw(t, i, r) : e.aimAura.hide()) : (e.aimIndicator.hide(), e.aimAura.hide())
}

function uo(e) {
  return {
    mover: {
      x: 0,
      z: 0
    },
    elegir: [],
    rueda: 0,
    apuntando: null,
    lanzar: null,
    cancelar: !1,
    reactivar: !1,
    esquivar: !1,
    saltar: !1,
    descansar: !1,
    tira: lo,
    cambio: null,
    cursor: e
  }
}

function fo(e, t) {
  return t.flatMap((t, n) => e.justPressed(t) ? [n] : [])
}

function po(e, t) {
  let n = Rt(),
    {
      dx: r,
      dz: i
    } = e.axis({
      up: n.arriba,
      down: n.abajo,
      left: n.izquierda,
      right: n.derecha
    }),
    a = Jt(n).findIndex(t => e.justPressed(t));
  return {
    mover: {
      x: r,
      z: i
    },
    elegir: fo(e, Ht.map(e => n[e])),
    rueda: e.takeWheelSteps() * (window.__PR_INVERTIR_ELECCION ? -1 : 1),
    apuntando: e.isAiming ? {
      slot: null,
      punto: t
    } : null,
    lanzar: e.justReleasedAim() ? {
      slot: null,
      punto: t
    } : null,
    cancelar: e.justCancelledAim(),
    reactivar: !1,
    esquivar: e.justPressed(n.esquivar),
    saltar: e.justPressed(n.saltar),
    descansar: e.justPressed(n.descansar),
    tira: {
      tabApretado: e.isDown(n.sacar),
      tabRecienApretado: e.justPressed(n.sacar),
      tabSoltado: e.justReleased(n.sacar),
      digito: a >= 0 ? a : null,
      click: e.justClicked(),
      elegir: +!!e.justPressed(n.bancoDer) - !!e.justPressed(n.bancoIzq)
    },
    cambio: null,
    cursor: t
  }
}

var mo = class {
  input;
  alMundo;
  constructor(e, t) {
    this.input = e, this.alMundo = t
  }
  leer() {
    return po(this.input, this.alMundo())
  }
};

export { Za, to, ro, uo, mo };
