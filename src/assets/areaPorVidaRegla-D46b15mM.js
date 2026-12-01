import { Ui as e, Xi as t, zi as n } from "./regiones-Cx0SmwiM.js";
import { v as r, $ as i } from "./curvas-BnplgdOw.js";
import { y as a, v as o } from "./index-BQ8Az2p1.js";
import { n as s } from "./range-DC-rMSFh.js";
import { t as c } from "./reglaPorFases-ZUVsn6_W.js";
var l = {
  tope: 150,
  piso: 1
};

function u(e, t, n = l.tope) {
  if (!(t > 0) || !Number.isFinite(e)) return l.piso;
  let r = Math.min(1, Math.max(0, e / t));
  return Math.max(l.piso, Math.round(n * r))
}

function d(e, t = l.tope) {
  let n = t - l.piso;
  return n > 0 ? Math.min(1, Math.max(0, (e - l.piso) / n)) : 1
}
var f = e => e.carga + e.viaje;

function p(t, r, i, a, o) {
  return e(a, o) > 0 && n(t, i) <= r
}
var m = class extends c {
  centro;
  radio;
  perfil;
  dir;
  fase = `carga`;
  poder = 0;
  golpeados = [];
  fuerte = !1;
  constructor(e, r, i, o, c) {
    super(e, r, i), this.perfil = c, this.centro = o, this.radio = i.radio ?? c.radio, this.dir = s(r.pos, o, t(r.direction)), r.lockControl(!0), n(r.pos, o) > 1 && r.faceTowardWorld(o), r.playOnce(`Charge`, `Special`, `Attack`), a(e).add(this)
  }
  get poderAhora() {
    return this.fase === `carga` ? u(this.caster.hp, this.caster.maxHp) : this.poder
  }
  amenazaPara(e, t = 0) {
    if (this.fase !== `carga` && this.fase !== `viaje` || !i(this.ctx, this.caster).includes(e)) return null;
    let n = o(this.centro, this.radio + t, e.pos, this.dir);
    return n ? {
      salidas: n,
      falta: Math.max(0, f(this.perfil) - this.t)
    } : null
  }
  destroy() {
    a(this.ctx).delete(this), super.destroy()
  }
  update(e) {
    if (this.fase === `ahogo`) return !0;
    this.t += e * (this.fase === `carga` ? (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1) : 1);
    let t = this.perfil.carga + this.perfil.recupera;
    if (this.fase === `golpe`) return this.t >= t && this.liberar(), this.liberada;
    if (this.fase === `carga`) {
      if (this.cortadoEnElAviso || this.caster.isRetired) return this.ahogar();
      if (this.t < this.perfil.carga) return !1;
      this.soltar()
    }
    return !this.caster.isAlive || this.caster.isRetired ? this.ahogar() : (this.t >= t && this.liberar(), this.t < f(this.perfil) ? !1 : (this.golpear(), this.liberada))
  }
  soltar() {
    this.fase = `viaje`, this.poder = u(this.caster.hp, this.caster.maxHp), this.caster.playOnce(`Shoot`, `Special`, `Attack`), this.emitirFase(`suelta`, {
      en: this.centro,
      dano: this.poder
    })
  }
  golpear() {
    if (this.fase !== `golpe`) {
      this.fase = `golpe`, a(this.ctx).delete(this);
      for (let e of i(this.ctx, this.caster)) {
        if (e.isInvulnerable || !p(this.centro, this.radio, e.pos, this.perfil.contacto, e.estado)) continue;
        let t = r(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: this.perfil.contacto,
          knockback: this.perfil.empuje,
          stun: this.perfil.aturdimiento
        }, this.centro);
        t && (this.golpeados.push(e), this.fuerte ||= t.efectividad > 1)
      }
      this.emitirFase(`golpe`, {
        en: this.centro
      })
    }
  }
  ahogar() {
    return this.fase = `ahogo`, a(this.ctx).delete(this), this.emitirFase(`ahogo`, {
      en: this.centro
    }), this.liberar(), !0
  }
};
export {
  u as i, f as n, d as r, m as t
};