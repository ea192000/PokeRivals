import { Ya as e, $a as t, Ia as n, Fa as r } from "/js/rules/regions.js";
import { Ta as i, Ui as a, uo as o, Xi as s, zi as c, Vi as l } from "/js/rules/regions.js";
import { Gt as u } from "/js/game/curves.js";
import { v as d, S as f, $ as p } from "/js/game/curves.js";
import { n as m, t as h } from "/js/effects/projectiles.js";
import { i as g, n as _, t as v, zoneScale } from "/js/effects/range.js";
import { a as y } from "/js/game/stream.js";
import { t as b } from "/js/rules/phase-rule.js";
import { a as x } from "/js/effects/superpower-shared.js";

function S(e) {
  return x(e) && e !== null && !e.bloqueado && !e.fallo
}
var C = class extends b {
  perfil;
  alcance;
  speed;
  fase = `carga`;
  dir;
  pos;
  origen = {
    x: 0,
    z: 0
  };
  blanco = null;
  tGolpe = 0;
  pendientes = [];
  lastAim;
  info;
  // perfil.radio already has this attacker's size (zoneScale); zone is for the fixed pieces of its drawing
  constructor(e, t, n, r, i) {
    super(e, t, n), this.zone = zoneScale(t), this.perfil = {
      ...i,
      radio: i.radio * this.zone
    }, this.alcance = v(n) || i.alcance, this.speed = n.velocidad ?? i.velocidad, this.dir = _(t.pos, r, s(t.direction)), this.lastAim = r, this.pos = this.mano(), this.info = {
      owner: t,
      move: n,
      pos: this.pos,
      vel: {
        x: 0,
        z: 0
      },
      radio: this.perfil.radio
    }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(...i.poses?.junta ?? [`Charge`, `Special`, `Shoot`])
  }
  // Quick Draw: only the windup clock runs faster
  update(e) {
    switch (this.t += e * (this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase) {
      case `carga`:
        return this.updateCarga(e);
      case `vuelo`:
        return this.updateVuelo(e);
      case `golpe`:
        return this.updateBajas(e);
      default:
        return !0
    }
  }
  destroy() {
    m(this.ctx).delete(this.info), super.destroy()
  }
  mano() {
    return {
      x: this.caster.x + this.dir.x * this.perfil.mano,
      z: this.caster.z + this.dir.z * this.perfil.mano
    }
  }
  updateCarga(e) {
    if (this.cortadoEnElAviso || this.caster.isRetired) return this.fase = `ahogo`, this.emitirFase(`ahogo`, {
      en: this.pos
    }), this.liberar(), !0;
    let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
    return this.dir = y(this.dir, _(this.caster.pos, t, this.dir), this.perfil.giroMax * e), this.lastAim = t, this.caster.faceTowardWorld({
      x: this.caster.x + this.dir.x * 50,
      z: this.caster.z + this.dir.z * 50
    }), this.pos = this.mano(), this.t < this.perfil.carga || (this.fase = `vuelo`, this.t = 0, this.origen = {
      ...this.caster.pos
    }, this.info.vel = {
      x: this.dir.x * this.speed,
      z: this.dir.z * this.speed
    }, m(this.ctx).add(this.info), this.caster.playOnce(...this.perfil.poses?.suelta ?? [`Shoot`, `Special`, `Attack`]), this.liberar(), this.emitirFase(`vuelo`, {
      en: this.pos
    })), !1
  }
  updateVuelo(i) {
    if (!this.caster.isAlive) return this.disipar();
    let a = {
        x: this.pos.x + this.dir.x * this.speed * i,
        z: this.pos.z + this.dir.z * this.speed * i
      },
      o = g(this.origen, this.pos, a, this.alcance),
      s = e(t(this.ctx), this.pos, o.pos),
      c = this.primerChoque(this.pos, s.pos);
    return this.pos = c ? c.at : s.pos, this.info.pos = this.pos, c ? this.golpear(c.r) : o.agotado || s.choco || n(t(this.ctx), this.pos, r.cuerpo) ? this.disipar() : !1
  }
  golpear(e) {
    m(this.ctx).delete(this.info), this.fase = `golpe`, this.blanco = e;
    let t = d(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: this.perfil.empuje,
        stun: this.perfil.aturdimiento,
        ...this.perfil.critico ? {
          critico: this.perfil.critico
        } : {}
      }, this.pos),
      n = this.move.bajar;
    return t && t.dano > 0 && n && i(n.prob, u(this.ctx).siguiente) && f(this.ctx, e, n.stat, n.etapas, n.segundos), S(t) && (this.pendientes = [...this.perfil.bajasPropias]), this.emitirFase(`golpe`, {
      a: e,
      en: this.pos
    }), this.updateBajas(0)
  }
  updateBajas(e) {
    this.tGolpe += e;
    let t = this.pendientes.filter(e => this.tGolpe >= e.en);
    this.pendientes = this.pendientes.filter(e => this.tGolpe < e.en);
    for (let e of t) f(this.ctx, this.caster, e.stat, e.etapas, e.segundos) !== 0 && this.emitirFase(`baja`, {
      a: this.caster
    });
    return this.pendientes.length === 0
  }
  disipar() {
    return m(this.ctx).delete(this.info), this.fase = `disipa`, this.emitirFase(`disipa`, {
      en: this.pos
    }), !0
  }
  primerChoque(e, t) {
    let n = null;
    for (let r of p(this.ctx, this.caster)) {
      if (r.isInvulnerable || a(`proyectil`, r.estado) === 0) continue;
      let i = h(e, t, r.pos),
        s = {
          x: e.x + (t.x - e.x) * i,
          z: e.z + (t.z - e.z) * i
        };
      c(s, r.pos) <= this.perfil.radio + o.bodyRadius + l(r) && (!n || i < n.k) && (n = {
        r,
        at: s,
        k: i
      })
    }
    return n
  }
};
export {
  C as t
};