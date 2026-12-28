import { ti as e, ri as t, $a as n, ii as r, eo as i, ai as a, ni as o } from "/js/rules/regions.js";
import { Ta as s, Ui as c, uo as l, Xi as u, Vi as d } from "/js/rules/regions.js";
import { Gt as f } from "/js/game/curves.js";
import { gt as p, l as m, yt as h, ht as g } from "/js/game/curves.js";
import { xn as _, v, $ as y, y as b } from "/js/game/curves.js";
import { n as x, t as S, zoneScale } from "/js/effects/range.js";
import { l as C } from "/js/rules/rules.js";
var w = .45,
  T = class {
    caster;
    move;
    id = g();
    destino;
    origin;
    fase = `aviso`;
    t = 0;
    pego = !1;
    recoverFor = 0;
    ctx;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.destino = r, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.play(`Charge`, !0)
    }
    update(e) {
      if (this.caster.isRetired) return this.released = !0, this.fase = `fin`, !0;
      switch (this.released || this.caster.setArmored(this.caster.isAlive && _(this.move.id, this.fase)), this.t += e, this.fase) {
        case `aviso`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.fase = `fin`, !0;
          this.t >= o.aviso && this.startSalto();
          break;
        case `salto`:
          this.updateSalto();
          break;
        case `aplaston`:
        case `recupera`:
          this.fase === `aplaston` && this.t >= Math.min(this.recoverFor, o.parada) && (this.fase = `recupera`), this.t >= this.recoverFor && this.finish()
      }
      return this.fase === `fin`
    }
    destroy() {
      this.release()
    }
    startSalto() {
      this.fase = `salto`, this.t = 0, this.origin = this.caster.pos, this.caster.estado = `aire`, this.caster.playHold(`Attack`, w), this.emitirFase(`salto`)
    }
    updateSalto() {
      if (!this.caster.isAlive) {
        this.land(), this.finish();
        return
      }
      let e = m(this.t, 0, o.salto),
        t = a(this.origin, this.destino, e);
      this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura, e >= 1 && this.slam()
    }
    slam() {
      this.land(), this.fase = `aplaston`, this.t = 0;
      let e = y(this.ctx, this.caster).filter(e => !e.isInvulnerable && c(`melee`, e.estado) > 0 && t(this.destino, e.pos, e.estado, d(e), this.zone));
      this.pego = !1;
      for (let t of e) {
        let e = v(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: o.empuje
        }, this.destino);
        e && (e.dano > 0 && (this.pego = !0), e.dano > 0 && e.efectividad > 0 && s(this.move.paralizar ?? 0, f(this.ctx).siguiente) && b(this.ctx, t))
      }
      this.recoverFor = this.pego ? o.parada + o.recuperaGolpe : o.recuperaFallo, this.emitirFase(`aplaston`, {
        en: this.destino
      })
    }
    land() {
      this.caster.altura = 0, this.caster.estado === `aire` && (this.caster.estado = `suelo`)
    }
    finish() {
      this.fase = `fin`, this.release()
    }
    release() {
      this.released || (this.released = !0, !this.caster.isRetired && (this.land(), this.caster.setArmored(!1), this.caster.isAlive && (this.caster.releaseHold(), this.caster.lockControl(!1), this.caster.play(`Idle`, !0))))
    }
    emitirFase(e, t = {}) {
      h(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  };

function E(e, t, a, o, s) {
  let c = C(e, t, a, o),
    u = r(t.pos, c, o, s);
  return i(n(e), u, l.bodyRadius)
}

function D(e, t, n, r, i) {
  let a = x(t.pos, r, u(t.direction)),
    o = new T(e, t, n, E(e, t, r, S(n), a));
  return i?.(o), p(e).add(o), !0
}
var O = {
  ...e,
  cast: (e, t, n, r) => D(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= S(e) + o.radio * .6 + d(n)
  }
};
export {
  T as i, E as t
};