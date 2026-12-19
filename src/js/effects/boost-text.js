import { vt as e } from "/js/game/curves.js";
import { D as t } from "/js/game/curves.js";
import { t as n } from "/js/game/battle-events.js";
import { n as r } from "/js/game/stat-boost.js";
var a = 12174032;

function o(e, r) {
  e.fx.floatingText(t(r), n().noPuedeSubir, a, r.depthScale * .85)
}

// Minimize: "It shrank!" instead of the stat messages
function reducido(e, r) {
  r.isAlive && e.fx.floatingText(t(r), n().seRedujo, a, r.depthScale * .85)
}

// The engine already shows one message per stat that rises; this only adds "can't go higher" when none did
function s(e, a, s) {
  if (!a.isAlive) return;
  if (s.length === 0) {
    o(e, a);
    return
  }
  a.reproject(), r(e, a)
}
var c = class {
  ctx;
  caster;
  move;
  baile;
  regla;
  t = 0;
  soltado = !1;
  soltarOyente;
  constructor(t, n, r, i) {
    this.ctx = t, this.caster = n, this.move = r, this.regla = i, this.baile = i.baile, this.soltarOyente = e(t).escuchar(e => {
      e.tipo === `fase` && e.proceso === i.id && (e.nombre === `sube` ? (i.enfoco || (i.move.encoge ? reducido(t, n) : s(t, n, i.subieron)), this.onApply()) : e.nombre === `corta` && this.onAbort())
    })
  }
  get applied() {
    return this.regla.applied
  }
  get aborted() {
    return this.regla.aborted
  }
  update(e) {
    return this.t += e, this.caster.isRetired ? !0 : (this.regla.released && !this.soltado && this.soltarPose(), this.draw(e), this.regla.released && this.isQuiet())
  }
  destroy() {
    this.soltarOyente(), this.dispose(), this.soltado || this.soltarPose()
  }
  get windup() {
    return Math.min(1, this.t / Math.max(.001, this.baile.aviso))
  }
  get sinceApply() {
    return this.t - this.baile.aviso
  }
  soltarPose() {
    this.soltado = !0, this.caster.isRetired || this.caster.setSquash(1, 1)
  }
};
export {
  s as n, o as r, c as t
};