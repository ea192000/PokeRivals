import { $a as e, eo as t, Pi as n, Va as r } from "./regiones-Cx0SmwiM.js";
import { Oa as i, Ui as a, uo as o, Xi as s, zi as c } from "./regiones-Cx0SmwiM.js";
import { yt as l, t as u, ht as d } from "./curvas-BnplgdOw.js";
import { xn as f, v as p, $ as m } from "./curvas-BnplgdOw.js";
import { t as h } from "./range-DC-rMSFh.js";
var g = {
  aviso: n.corto,
  sombra: .6,
  zarpazo: .16,
  golpeEn: .06,
  detras: 30,
  distanciaMinima: 40,
  empuje: 36,
  aturdimiento: .32,
  recuperaGolpe: .2,
  recuperaFallo: .42
};

function _(e, t, n, r) {
  let a = t.x - e.x,
    o = t.z - e.z,
    s = i.hypot(a, o),
    c = s > 1e-6 ? a / s : r.x,
    l = s > 1e-6 ? o / s : r.z,
    u = Math.min(Math.max(0, n), Math.max(g.distanciaMinima, s));
  return {
    x: e.x + c * u,
    z: e.z + l * u
  }
}

function v(e, t, n) {
  let r = t.x - e.x,
    a = t.z - e.z,
    o = i.hypot(r, a),
    s = o > 1e-6 ? r / o : n.x,
    c = o > 1e-6 ? a / o : n.z;
  return {
    x: t.x + s * g.detras,
    z: t.z + c * g.detras
  }
}

function y(e, t, n, r) {
  return n === `suelo` && c(e, t) <= r
}

function b(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = r * r * (3 - 2 * r);
  return {
    x: e.x + (t.x - e.x) * i,
    z: e.z + (t.z - e.z) * i
  }
}
var x = {
    poolFade: .4,
    stop: .08,
    burst: .26,
    ringTime: .42,
    splashTime: .9
  },
  S = [`Strike`, `Attack`, `Punch`, `Slap`],
  C = class {
    caster;
    move;
    radio;
    id = d();
    fase = `aviso`;
    t = 0;
    tiempo = 0;
    origen;
    punto;
    llegada;
    dir;
    sombraEn;
    pego = !1;
    golpeo = !1;
    emergioT = -1;
    golpeT = -1;
    ctx;
    hitsAtStart;
    anim;
    recoverFor = 0;
    liberado = !1;
    T;
    grietaAbierta = !1;
    constructor(n, r, a, c, l = g) {
      this.ctx = n, this.T = l, this.caster = r, this.move = a, this.radio = a.radio ?? 40, this.origen = r.pos;
      let u = s(r.direction),
        d = _(this.origen, c, h(a) || 200, u);
      this.punto = t(e(n), d, o.bodyRadius);
      let f = v(this.origen, this.punto, u);
      this.llegada = t(e(n), f, o.bodyRadius);
      let p = this.punto.x - this.origen.x,
        m = this.punto.z - this.origen.z,
        y = i.hypot(p, m);
      this.dir = y > 1e-6 ? {
        x: p / y,
        z: m / y
      } : u, this.sombraEn = this.origen, this.hitsAtStart = r.hitsTaken, this.anim = S.find(e => r.animNames.includes(e)) ?? `Attack`, r.lockControl(!0), r.faceTowardWorld(this.punto), r.playHold(this.anim, 0)
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      switch (this.liberado || this.caster.setArmored(this.caster.isAlive && f(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
        case `aviso`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.avisar(`corta`), this.release(), this.fase = `done`;
            break
          }
          this.updateAviso();
          break;
        case `sombra`:
          this.updateSombra();
          break;
        case `zarpazo`:
          this.updateZarpazo();
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done` && this.terminoLaEstela()
    }
    destroy() {
      this.release()
    }
    terminoLaEstela() {
      let e = x;
      return this.golpeT < 0 ? this.emergioT < 0 || this.tiempo - this.emergioT >= e.poolFade : this.tiempo - this.golpeT >= Math.max(e.stop + e.burst, e.ringTime, e.splashTime) && this.tiempo - this.emergioT >= e.poolFade
    }
    updateAviso() {
      u(this.t / this.T.aviso) >= 1 && this.vanish()
    }
    vanish() {
      this.fase = `sombra`, this.t = 0;
      let e = this.caster;
      e.setInvulnerable(this.T.sombra), e.releaseHold(), this.avisar(`sombra`)
    }
    updateSombra() {
      let e = this.caster;
      if (!e.isAlive) {
        this.fase = `done`, this.avisar(`vuelve`);
        return
      }
      let t = u(this.t / this.T.sombra),
        n = this.T.oculto ?? 0;
      n > 0 ? (!this.grietaAbierta && this.t >= n && (this.grietaAbierta = !0, this.avisar(`grieta`)), this.sombraEn = this.grietaAbierta ? this.llegada : this.origen) : this.sombraEn = b(this.origen, this.llegada, t), e.x = this.sombraEn.x, e.z = this.sombraEn.z, t >= 1 && this.emerge()
    }
    emerge() {
      this.fase = `zarpazo`, this.t = 0, this.emergioT = this.tiempo;
      let e = this.caster;
      e.x = this.llegada.x, e.z = this.llegada.z, e.faceTowardWorld(this.punto), e.playHold(this.anim, .5), this.avisar(`zarpazo`)
    }
    updateZarpazo() {
      this.caster.isAlive ? (!this.golpeo && this.t >= this.T.golpeEn && this.golpear(), this.t >= this.T.zarpazo && (this.fase = `recover`, this.t = 0, this.recoverFor = this.pego ? this.T.recuperaGolpe : this.T.recuperaFallo, this.caster.releaseHold())) : this.fase = `done`
    }
    golpear() {
      this.golpeo = !0, this.golpeT = this.tiempo;
      for (let t of m(this.ctx, this.caster)) {
        if (t.isInvulnerable || a(`melee`, t.estado) === 0 || !y(this.punto, t.pos, t.estado, this.radio) || r(e(this.ctx), this.punto, t.pos)) continue;
        let n = p(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: this.T.empuje,
          stun: this.T.aturdimiento
        }, this.caster.pos);
        n && n.dano > 0 && (this.pego = !0, l(this.ctx, {
          tipo: `fase`,
          quien: this.caster,
          movimiento: this.move.id,
          proceso: this.id,
          nombre: `golpe`,
          t: this.tiempo,
          a: t,
          dano: n.dano
        }))
      }
      this.avisar(`estalla`)
    }
    release() {
      this.liberado || (this.liberado = !0, this.caster.setArmored(!1), this.caster.releaseHold(), this.avisar(`suelta`), this.caster.isAlive && this.caster.lockControl(!1))
    }
    avisar(e) {
      l(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  };
export {
  v as a, _ as i, x as n, g as r, C as t
};