import { vt as e } from "./curvas-BnplgdOw.js";
import { D as t } from "./curvas-BnplgdOw.js";
import { t as n } from "./combateEventos-BQBeQY6p.js";
import { n as r } from "./statBoost-D-0GSAE6.js";
var i = 10485680,
  a = 12174032;

function o(e, r) {
  e.fx.floatingText(t(r), n().noPuedeSubir, a, r.depthScale * .85)
}

function s(e, a, s) {
  if (!a.isAlive) return;
  if (s.length === 0) {
    o(e, a);
    return
  }
  a.reproject();
  let c = s.map(e => ({
      nombre: n().stats[e.stat],
      etapas: e.etapas
    })),
    l = c.length === 1 && (c[0]?.etapas ?? 0) >= 2,
    u = n().subida(c.map(e => e.nombre), l);
  e.fx.floatingText(t(a), u, i, a.depthScale * .85), r(e, a)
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
      e.tipo === `fase` && e.proceso === i.id && (e.nombre === `sube` ? (i.enfoco || s(t, n, i.subieron), this.onApply()) : e.nombre === `corta` && this.onAbort())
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