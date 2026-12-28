// Picker to switch Pokemon (strip opened with Tab or forced)
import { ID_LOCAL as O } from "/js/game/battle-sides.js";
import { vt as S } from "/js/game/hud-stages.js";
import { w as ln, L as nn } from "/js/game/layers.js";
import { i as s } from "/js/game/trainers.js";
import { t as un } from "/js/game/battle-events.js";

var _r = {
  tipo: `nada`
};

function vr(e, t) {
  let n = e.equipo[t];
  return !!n && !n.ko && t !== e.activo
}

function yr(e, t) {
  if (t !== null) return vr(e, t) ? t : nn(e, t, 1);
  let n = e.anterior;
  if (n !== null && vr(e, n)) return n;
  let r = e.equipo.findIndex((t, n) => vr(e, n));
  return r >= 0 ? r : null
}

var br = class {
  marcado = null;
  recienElegido = null;
  eleccion = null;
  tabDesde = null;
  eligio = !1;
  abierta(e) {
    return e.tabApretado || e.tiraForzada
  }
  elegido(e) {
    return yr(e, this.eleccion)
  }
  reiniciar() {
    this.marcado = null, this.recienElegido = null, this.eleccion = null, this.tabDesde = null, this.eligio = !1
  }
  paso(e, t) {
    if (this.eleccion !== null && (this.eleccion = yr(t, this.eleccion)), this.recienElegido = null, e.elegir !== 0) {
      let n = this.elegido(t);
      n !== null && (this.eleccion = nn(t, n, Math.sign(e.elegir))), this.recienElegido = this.elegido(t)
    }
    e.tabRecienApretado && (this.tabDesde = e.ahora, this.eligio = !1, this.marcado = this.elegido(t));
    let n = _r;
    if (this.abierta(e) && (e.rueda !== 0 && (this.recienElegido = this.marcado = nn(t, this.marcado, -Math.sign(e.rueda))), e.digito !== null && vr(t, e.digito) ? n = {
        tipo: `lanzar`,
        slot: e.digito
      } : e.click && this.marcado !== null && vr(t, this.marcado) && (n = {
        tipo: `lanzar`,
        slot: this.marcado
      }), n.tipo === `lanzar` && (this.eligio = !0)), e.tabSoltado) {
      let r = this.tabDesde !== null && !this.eligio && e.ahora - this.tabDesde < ln.toque;
      this.tabDesde = null, this.marcado = null, r && n.tipo === `nada` && (n = {
        tipo: `rapido`,
        slot: this.elegido(t)
      })
    }
    return n
  }
};

// What keeps the active Pokémon out there (battle-scene.js whyNoSwitch), each with its own text
var HELD = {
  dynamax: e => e.dinamax,
  bound: e => e.atado,
  held: (e, t) => e.por(window.PR_IDIOMA.t(t.by))
};

function xr(e, t, n) {
  let r = un().sinCambio,
    held = n !== null && e.no ? HELD[e.no.cause] : null;
  return e.cambiando ? r.yaCambia : n !== null && !t.equipo[n] ? r.nadieAhi : n !== null && t.equipo[n]?.ko ? r.estaKo : n !== null && n === t.activo ? r.yaEnArena : held ? held(r, e.no) : e.espera > 0 ? e.enCombate ? r.enCombate(S(e.espera)) : r.cambioEn(S(e.espera)) : n === null ? r.nadieParaCambiar : r.terminaElMovimiento
}

function Or(e, t, n) {
  return xr({
    espera: e.esperaDeCambio(t.id),
    cambiando: !!e.cambioDe(t.id),
    enCombate: e.enCombate(t.id),
    no: e.whyNoSwitch(t.id)
  }, t, n)
}

function $a(e, t) {
  e.recienElegido !== null && s(t.equipo[e.recienElegido]?.key)
}

function eo(e, t, n, r, i) {
  let {
    gesto: a,
    picker: o,
    hud: s
  } = e, c = r.cursor, l = {
    ahora: t.reloj,
    ...r.tira,
    rueda: 0,
    tiraForzada: t.debeElegir(O)
  }, u = a.abierta(l), d = a.paso({
    ...l,
    rueda: u ? r.rueda : 0
  }, n);
  $a(a, n), d.tipo === `lanzar` && !t.pedirCambio(`local`, d.slot, c) && s.avisar(Or(t, n, d.slot)), d.tipo === `rapido` && (d.slot === null || !t.pedirCambio(`local`, d.slot, t.salidaDe(`local`))) && s.avisar(Or(t, n, d.slot)), r.cambio && !t.pedirCambio(`local`, r.cambio.slot, r.cambio.caida ?? t.salidaDe(`local`)) && s.avisar(Or(t, n, r.cambio.slot)), l.tabApretado && t.apuntarCaida(O, c);
  let f = t.entrenadorDe(O),
    p = t.jugador(`local`) ?? n;
  return u && f ? o.draw({
    jugador: p,
    actores: t.actoresDe(O),
    entrenador: f.pos,
    marcado: a.marcado,
    espera: t.esperaDeCambio(O),
    eligeEn: l.tiraForzada ? t.esperaTrasKo(O) : null,
    caida: c,
    camX: e.camX()
  }, i) : o.hide(), u
}

function Fo(e) {
  return e.equipo.flatMap((t, n) => n === e.activo ? [] : [n])
}

export { br, Or, $a, eo, Fo };
