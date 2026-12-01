import {
  D as e,
  vt as t
} from "curvas-BnplgdOw.js";
import {
  t as n
} from "combateEventos-BQBeQY6p.js";
import {
  n as r
} from "statBoost-D-0GSAE6.js";
/* audio-rise Nov 14 */
var a = 12174032;

function o(t, r) {
  t.fx.floatingText(e(r), n().noPuedeSubir, a, r.depthScale * .85)
}

function s(t, a, s) {
  if (!a.isAlive) return;
  if (s.length === 0) {
    o(t, a);
    return
  }
  a.reproject(), r(t, a)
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
  constructor(e, n, r, i) {
    this.ctx = e, this.caster = n, this.move = r, this.regla = i, this.baile = i.baile, this.soltarOyente = t(e).escuchar(t => {
      t.tipo === `fase` && t.proceso === i.id && (t.nombre === `sube` ? (i.enfoco || s(e, n, i.subieron), this.onApply()) : t.nombre === `corta` && this.onAbort())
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
