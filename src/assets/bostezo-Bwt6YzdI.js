import { $a as e, Mi as t } from "./regiones-Cx0SmwiM.js";
import { Oa as n, Ui as r, uo as i, Xi as a } from "./regiones-Cx0SmwiM.js";
import { at as o, J as s, E as c, x as l, Dt as u, wt as d, $ as f } from "./curvas-BnplgdOw.js";
import { n as p } from "./proyectiles-Cg0ABgps.js";
import { n as m, t as h } from "./range-DC-rMSFh.js";
import { r as g } from "./soltar-C-BGb-xG.js";
import { t as _ } from "./reglaPorFases-ZUVsn6_W.js";
import { n as v } from "./disparoRegla-UR_8kbXE.js";
var y = {
  carga: .3,
  espera: 2
};

function b(e) {
  return e.isAlive && !v(e) && !o(e)
}

function x(e, t) {
  return t > e + 1e-6
}
var S = class extends _ {
  radio;
  velocidad;
  alcance;
  dir;
  fase = `carga`;
  fin = null;
  origen;
  pos;
  maximo = 1;
  tVuelo = 0;
  blanco = null;
  tSomnolencia = 0;
  info;
  cooldownDeEsquiva = 0;
  constructor(e, t, n, r) {
    super(e, t, n), this.radio = n.radio ?? 22, this.velocidad = n.velocidad ?? 250, this.alcance = h(n), this.dir = m(t.pos, r, a(t.direction)), this.origen = t.pos, this.pos = t.pos, this.info = {
      owner: t,
      move: n,
      pos: t.pos,
      vel: {
        x: 0,
        z: 0
      },
      radio: this.radio
    }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Attack`, `Shoot`)
  }
  get sueno() {
    return Math.min(1, this.tSomnolencia / y.espera)
  }
  update(e) {
    switch (this.t += e, this.fase) {
      case `carga`:
        return this.cortadoEnElAviso ? (this.liberar(), this.terminar(`ahogo`)) : (this.t >= y.carga && this.lanzar(), !1);
      case `vuela`:
        return this.tVuelo += e, this.volar(), this.termino();
      case `somnolencia`:
        return this.tSomnolencia += e, this.velar(), this.termino();
      case `fin`:
        return !0
    }
  }
  termino() {
    return this.fase === `fin`
  }
  destroy() {
    super.destroy(), p(this.ctx).delete(this.info)
  }
  alSoltar() {
    g(this.caster)
  }
  lanzar() {
    this.fase = `vuela`, this.tVuelo = 0, this.origen = this.caster.pos, this.pos = this.origen, this.maximo = Math.max(1, t(this.origen, this.dir, this.alcance, e(this.ctx))), this.info.vel = {
      x: this.dir.x * this.velocidad,
      z: this.dir.z * this.velocidad
    }, p(this.ctx).add(this.info), this.liberar(), this.emitirFase(`lanzo`, {
      en: this.origen
    })
  }
  volar() {
    let e = this.pos,
      t = u(this.origen, this.dir, this.velocidad, this.tVuelo, this.maximo),
      a = f(this.ctx, this.caster).filter(e => !e.isInvulnerable && r(`proyectil`, e.estado) > 0).map(s),
      o = d(e, t, a, this.radio, i.bodyRadius);
    this.pos = o ? o.at : t, this.info.pos = this.pos, o ? (p(this.ctx).delete(this.info), this.tocar(o.id)) : n.hypot(this.pos.x - this.origen.x, this.pos.z - this.origen.z) >= this.maximo - 1e-6 && (p(this.ctx).delete(this.info), this.terminar(`disipa`))
  }
  tocar(e) {
    this.blanco = e, b(e) ? (this.fase = `somnolencia`, this.tSomnolencia = 0, this.cooldownDeEsquiva = e.dashCooldown, this.emitirFase(`somnoliento`, {
      a: e,
      en: e.pos
    })) : (c(this.ctx, e), this.terminar(`sin-efecto`, e))
  }
  velar() {
    let e = this.blanco;
    e && (!e.isAlive || e.isRetired || x(this.cooldownDeEsquiva, e.dashCooldown) ? this.terminar(`despabila`, e) : (this.cooldownDeEsquiva = e.dashCooldown, !(this.tSomnolencia < y.espera) && (b(e) && l(this.ctx, e, void 0, this.caster), this.terminar(e.isAsleep ? `duerme` : `sin-efecto`, e))))
  }
  terminar(e, t) {
    return this.fin = e, this.fase = `fin`, this.emitirFase(e, {
      en: t?.pos ?? this.pos,
      ...t ? {
        a: t
      } : {}
    }), !0
  }
};
export {
  x as i, S as n, b as r, y as t
};