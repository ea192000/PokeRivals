import { $a as e } from "./regiones-Cx0SmwiM.js";
import { Ta as t, Ui as n, uo as r, Xi as i, zi as a, Vi as o, Ri as s } from "./regiones-Cx0SmwiM.js";
import { Gt as c } from "./curvas-BnplgdOw.js";
import { yt as l, ht as u } from "./curvas-BnplgdOw.js";
import { J as d, Q as f, v as p, $ as m } from "./curvas-BnplgdOw.js";
import { y as h, v as g } from "./index-BQ8Az2p1.js";
import { t as _ } from "./range-DC-rMSFh.js";
import { a as v, i as y, n as b, o as x, r as S, t as C } from "./rockSlide-BJv89b1F.js";

function w(t, n, a, o) {
  let s = f(t, n).map(e => e.pos);
  return b(e(t), n.pos, o, s, _(a) || 210, r.aimAssistRadius, i(n.direction))
}
var T = class {
  caster;
  move;
  centro;
  rocas;
  end;
  id = u();
  t = 0;
  fin = null;
  ctx;
  hitsAtStart;
  golpeados = new Set;
  released = !1;
  constructor(t, n, r, i) {
    this.ctx = t, this.caster = n, this.move = r, this.centro = i, this.rocas = v(e(t), i, r.radio ?? 60, c(t).siguiente).map(e => ({
      roca: e,
      landed: !1
    })), this.end = S(this.rocas.map(e => e.roca)), this.hitsAtStart = n.hitsTaken, n.faceTowardWorld(i), n.playOnce(`Charge`, `Shoot`, `Attack`), n.lockControl(!0), h(t).add(this)
  }
  amenazaPara(e, t = 0) {
    if (this.fin || this.t < C.avisoDesde || this.golpeados.has(e) || !m(this.ctx, this.caster).includes(e)) return null;
    let n = r.bodyRadius + o(e) + t,
      i = 1 / 0;
    for (let t of this.rocas) !t.landed && x(t.roca, e.pos, n) && (i = Math.min(i, t.roca.cae - this.t));
    if (i === 1 / 0) return null;
    let c = this.rocas.reduce((e, t) => Math.max(e, a(this.centro, t.roca.pos) + t.roca.radio), 0),
      l = g(this.centro, c + n, e.pos, s(this.caster.pos, this.centro));
    return l ? {
      salidas: l,
      falta: Math.max(0, i)
    } : null
  }
  update(e) {
    if (this.t += e, !this.released) {
      if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.fin = {
        tipo: `ahogo`,
        t: this.t
      }, this.avisar(`ahogo`), this.release(), !0;
      this.t >= C.invocacion && this.release()
    }
    for (let e of this.rocas) !e.landed && this.t >= e.roca.cae && this.caer(e);
    return this.rocas.every(e => e.landed)
  }
  destroy() {
    h(this.ctx).delete(this), this.release()
  }
  caer(e) {
    e.landed = !0;
    let i = e.roca,
      a = m(this.ctx, this.caster).filter(e => !e.isInvulnerable && n(`proyectil`, e.estado) > 0).map(d);
    for (let e of y(i, a, r.bodyRadius, this.golpeados)) {
      this.golpeados.add(e);
      let n = t(this.move.amedrentar ?? 0, c(this.ctx).siguiente),
        r = p(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: C.empuje,
          stun: n ? C.aturdimiento : void 0
        }, i.pos);
      r && r.dano > 0 && n && this.avisar(`retrocede`, {
        en: i.pos,
        a: e
      })
    }
    this.avisar(`caida`, {
      en: i.pos
    })
  }
  avisar(e, t = {}) {
    l(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      ...t
    })
  }
  release() {
    this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
  }
};
export {
  w as n, T as t
};