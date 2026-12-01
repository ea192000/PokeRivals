import { no as e, $a as t, Pi as n } from "./regiones-Cx0SmwiM.js";
import { K as r } from "./index-BQ8Az2p1.js";
import { Lt as i } from "./curvas-BnplgdOw.js";
import { Ta as a, uo as o, Xi as s, Vi as c } from "./regiones-Cx0SmwiM.js";
import { Gt as l } from "./curvas-BnplgdOw.js";
import { gt as u } from "./curvas-BnplgdOw.js";
import { Y as d, v as f, f as p } from "./curvas-BnplgdOw.js";
import { n as m } from "./range-DC-rMSFh.js";
import { u as h } from "./indicatorShapes-JI5Tpk-x.js";
import { r as g } from "./soltar-C-BGb-xG.js";
import { t as _ } from "./reglaPorFases-ZUVsn6_W.js";
var v = {
    carga: n.corto,
    alcance: 50,
    arco: Math.PI * .5,
    paso: 16,
    empuje: 26,
    aturdimiento: .22,
    recupera: .2,
    recuperaFallo: .38,
    critico: i.alto
  },
  y = {
    carga: n.corto,
    alcance: 46,
    arco: Math.PI * .68,
    paso: 10,
    empuje: 20,
    aturdimiento: .2,
    recupera: .18,
    recuperaFallo: .34
  },
  b = {
    "blaze-kick": v,
    "dragon-claw": y
  };

function x(e) {
  return b[e] ?? y
}

function S(e) {
  return e.alcance + e.paso
}

function C(e, t, n) {
  return {
    x: e.x + t.x * n.paso,
    z: e.z + t.z * n.paso
  }
}
var w = class extends _ {
    perfil;
    fase = `carga`;
    dir;
    toco = null;
    recuperaHasta = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.perfil = x(n.id), this.dir = m(t.pos, r, s(t.direction)), t.lockControl(!0), t.faceTowardWorld(r), t.playHold(n.id === `blaze-kick` ? `Kick` : `Attack`, .12) || t.playHold(`Attack`, .12)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.cortar() : (this.t >= this.perfil.carga && this.golpear(), !1);
        case `golpe`:
        case `recupera`:
          return this.t >= this.recuperaHasta && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      g(this.caster)
    }
    cortar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    golpear() {
      if (!this.caster.isAlive) {
        this.cortar();
        return
      }
      let n = this.perfil,
        i = C(this.caster.pos, this.dir, n),
        s = e(t(this.ctx), this.caster.pos, i, o.bodyRadius);
      this.caster.x = s.x, this.caster.z = s.z, this.caster.playHold(this.move.id === `blaze-kick` ? `Kick` : `Attack`, .62) || this.caster.playHold(`Attack`, .62), this.fase = `golpe`, this.emitirFase(`sale`);
      let u = this.caster.pos,
        m = !1;
      for (let e of d(this.ctx, this.caster)) {
        if (!r(u, this.dir, n.alcance, n.arco, o.bodyRadius + c(e), e.pos)) continue;
        let t = f(this.ctx, this.caster, e.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: n.empuje,
          stun: n.aturdimiento,
          ...n.critico ? {
            critico: n.critico
          } : {}
        }, u);
        t && (m = !0), t && t.dano > 0 && a(this.move.quemar ?? 0, l(this.ctx).siguiente) && p(this.ctx, e.id), this.emitirFase(`golpe`, {
          a: e.id,
          en: e.pos,
          dano: t?.dano ?? 0
        })
      }
      this.toco = m, m || this.emitirFase(`fallo`, {
        en: {
          x: u.x + this.dir.x * n.alcance * .7,
          z: u.z + this.dir.z * n.alcance * .7
        }
      }), this.fase = `recupera`, this.recuperaHasta = this.t + (m ? n.recupera : n.recuperaFallo)
    }
  },
  T = (e, t, n, r, i) => {
    let a = new w(e, t, n, r);
    return i?.(a), u(e).add(a), !0
  },
  E = {
    cast: (e, t, n, r) => T(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        player: n
      }) => t <= S(x(e.id)) * .85 + o.bodyRadius + c(n)
    }
  },
  D = {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = x(n.id);
      e.ring(C(t.pos, r, i), r, i.alcance + o.bodyRadius, {
        gap: 0,
        fill: .22,
        sector: i.arco / 2
      })
    },
    wouldHit(e) {
      let t = x(e.move.id),
        n = C(e.caster.pos, e.toCursor, t);
      return h(e, `melee`).some(i => r(n, e.toCursor, t.alcance, t.arco, o.bodyRadius + c(i), i.pos))
    }
  };

function O(e) {
  return {
    cast: (t, n, r, i) => T(t, n, r, i, n => t.fx.add(new e(t, n))),
    indicator: D
  }
}
export {
  E as n, O as t
};