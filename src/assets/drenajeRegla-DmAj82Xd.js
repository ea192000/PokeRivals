import { Oa as e, Ui as t } from "./regiones-Cx0SmwiM.js";
import { l as n, yt as r, ht as i } from "./curvas-BnplgdOw.js";
import { Nn as a, v as o, h as s, $ as c, Pn as l } from "./curvas-BnplgdOw.js";
import { r as u } from "./soltar-C-BGb-xG.js";

function d(e) {
  return e.isAlive && !e.isInvulnerable && t(`proyectil`, e.estado) > 0
}
var f = e => e.radio ?? 22;

function p(e, t, n, r) {
  return l(r, c(e, t).filter(d), f(n))
}
var m = class {
  caster;
  punto;
  target;
  move;
  id = i();
  fase = `carga`;
  t = 0;
  d = 0;
  dano = 0;
  ctx;
  hitsAtStart;
  released = !1;
  constructor(e, t, n, r) {
    this.ctx = e, this.caster = t, this.move = n, this.punto = {
      ...r
    }, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(this.punto), t.playOnce(`Charge`, `Shoot`)
  }
  update(e) {
    if (this.caster.isRetired) return !0;
    switch (this.t += e, this.fase) {
      case `carga`:
        return this.updateCarga();
      case `drenaje`:
        return this.updateDrenaje(e);
      case `falla`:
        return !0
    }
  }
  destroy() {
    this.unlock()
  }
  updateCarga() {
    return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? this.falla() : (this.caster.faceTowardWorld(this.punto), n(this.t, 0, a.carga) >= 1 && this.connect())
  }
  connect() {
    let t = p(this.ctx, this.caster, this.move, this.punto);
    if (!t) return this.falla();
    let n = t.x - this.caster.x,
      r = t.z - this.caster.z,
      i = e.hypot(n, r) || 1,
      s = {
        x: t.x + n / i,
        z: t.z + r / i
      },
      c = o(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: a.empuje
      }, s);
    return !c || c.dano <= 0 ? this.falla() : (this.target = t, this.dano = c.dano, this.fase = `drenaje`, this.d = 0, this.emitirFase(`prende`, t, c.dano), !1)
  }
  updateDrenaje(e) {
    if (this.d += e, !this.released && this.d >= .1 && this.unlock(), this.d < a.viaje) return !1;
    let t = s(this.ctx, this.caster, this.dano, this.move.drenar ?? a.fraccion, this.target);
    return this.emitirFase(`absorbe`, void 0, t), !0
  }
  falla() {
    return this.fase = `falla`, this.unlock(), this.emitirFase(`falla`), !0
  }
  unlock() {
    this.released || (this.released = !0, u(this.caster))
  }
  emitirFase(e, t, n) {
    r(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      a: t,
      dano: n
    })
  }
};
export {
  p as n, f as r, m as t
};