import { yt as e, ht as t } from "./curvas-BnplgdOw.js";
import { r as n } from "./soltar-C-BGb-xG.js";
import { r } from "./definitivas-Bdn-p9Bx.js";
import { t as i } from "./orbeAlPuntoRegla-C79ACkJ8.js";
import { n as a } from "./hydroCannon-D8wrRxOI.js";
var o = class {
  caster;
  move;
  id = t();
  bala;
  fase = `carga`;
  t = 0;
  salioEn = -1;
  centro = null;
  ctx;
  balaViva = !0;
  suelto = !1;
  constructor(e, t, n, r, o = a) {
    this.ctx = e, this.caster = t, this.move = n, this.bala = new i(e, t, n, r, o)
  }
  update(e) {
    return this.t += e, this.balaViva && this.avanzarBala(e), this.fase === `fin` ? !0 : this.salioEn < 0 ? !1 : !this.caster.isAlive || !this.balaViva && r(this.t, this.salioEn) ? this.terminar(`listo`) : !1
  }
  destroy() {
    this.balaViva && (this.balaViva = !1, this.bala.destroy()), this.soltar()
  }
  avanzarBala(e) {
    let t = this.bala.update(e * (this.salioEn < 0 ? (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1) : 1));
    this.salioEn < 0 && this.bala.fase === `vuelo` && (this.salioEn = this.t, this.fase = `vuelo`, this.caster.isAlive && this.caster.lockControl(!0), this.emitirFase(`suelta`)), t && (this.balaViva = !1, this.bala.destroy(), this.salioEn < 0 ? this.terminar(`ahogo`) : (this.fase = `recarga`, this.caster.isAlive ? (this.centro = this.bala.at(this.bala.recorrido), this.emitirFase(`estalla`, this.bala.golpeados[0], this.centro)) : this.emitirFase(`apaga`)))
  }
  emitirFase(t, n, r) {
    e(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: t,
      t: this.t,
      a: n,
      en: r
    })
  }
  soltar() {
    this.suelto || (this.suelto = !0, this.salioEn >= 0 && n(this.caster))
  }
  terminar(e) {
    return this.fase = `fin`, this.emitirFase(e), this.soltar(), !0
  }
};
export {
  o as t
};