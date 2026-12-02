import {
  $a as e,
  Ua as t,
  Xi as n,
  no as r,
  uo as i
} from "/js/rules/regions.js";
import {
  Q as a,
  c as o,
  ht as s,
  l as c,
  o as l,
  t as u,
  v as d,
  xn as f,
  yt as p
} from "/js/game/curves.js";
import {
  f as m,
  p as h
} from "/js/game/textures.js";
import {
  o as g,
  r as _
} from "/js/game/release.js";
import {
  a as v,
  i as y,
  o as b,
  r as x,
  t as S
} from "/js/effects/aerial-ace-shared.js";
var C = class {
  caster;
  move;
  id = s();
  fase = `aviso`;
  t = 0;
  tiempo = 0;
  dir;
  from;
  target = null;
  cutPos = {
    x: 0,
    z: 0
  };
  cutDir = {
    x: 1,
    z: 0
  };
  conecto = !1;
  cancelada = !1;
  terminada = !1;
  info;
  ctx;
  alcance;
  hitsAtStart;
  waited = 0;
  recoverFor = 0;
  released = !1;
  constructor(e, t, r, a) {
    this.ctx = e, this.caster = t, this.move = r, this.alcance = m(r) || 110, this.dir = h(t.pos, a, n(t.direction)), this.from = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
      owner: t,
      move: r,
      pos: t.pos,
      vel: {
        x: 0,
        z: 0
      },
      radio: i.bodyRadius,
      contacto: `melee`
    }, t.lockControl(!0), t.faceTowardWorld(a), t.playHold(`Attack`, .15)
  }
  update(e) {
    switch (this.released || this.caster.setArmored(this.caster.isAlive && f(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
      case `aviso`:
        return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.cancelada = !0, this.release(), this.terminar()) : (c(this.t, 0, S.aviso) >= 1 && this.startDash(), !1);
      case `dash`:
        return this.updateDash(e), !1;
      case `espera`:
        return this.updateEspera(e), !1;
      case `tajo`:
        return this.t >= S.tajo && this.enterRecover(), !1;
      case `recover`:
        return this.t >= this.recoverFor && (this.fase = `linger`, this.release(), this.terminar());
      default:
        return !1
    }
  }
  destroy() {
    this.release(), g(this.ctx).delete(this.info)
  }
  terminar() {
    return this.terminada = !0, !0
  }
  startDash() {
    this.fase = `dash`, this.t = 0, this.from = this.caster.pos;
    let e = a(this.ctx, this.caster).map(e => ({
      id: e,
      pos: e.pos,
      estado: e.estado
    }));
    this.target = x(this.from, this.dir, e, this.alcance)?.id ?? null, this.caster.setInvulnerable(S.invulnerable), this.caster.playHold(`Attack`, .45), g(this.ctx).add(this.info), this.emitirFase(`dash`)
  }
  destino() {
    if (this.target?.isAlive) return y(this.from, this.target.pos);
    let n = S.dashSinBlanco;
    return t(e(this.ctx), {
      x: this.from.x + this.dir.x * n,
      z: this.from.z + this.dir.z * n
    })
  }
  updateDash(t) {
    if (!this.caster.isAlive) {
      this.cut(!1);
      return
    }
    let n = u(this.t / S.viaje),
      a = this.destino(),
      s = l(n),
      c = r(e(this.ctx), this.caster.pos, {
        x: o(this.from.x, a.x, s),
        z: o(this.from.z, a.z, s)
      }, i.bodyRadius);
    this.target?.isAlive && (this.dir = h(c, this.target.pos, this.dir)), this.moveCaster(c, t), !(n < 1) && (this.target?.isAlive ? v(this.target.estado, this.target.isInvulnerable) ? this.strike(this.target) : (this.fase = `espera`, this.waited = 0) : this.cut(!1))
  }
  updateEspera(t) {
    let n = this.target;
    if (!this.caster.isAlive || !n?.isAlive) {
      this.cut(!1);
      return
    }
    this.waited += t, this.from = this.caster.pos;
    let a = y(this.caster.pos, n.pos),
      o = r(e(this.ctx), this.caster.pos, a, i.bodyRadius);
    this.dir = h(o, n.pos, this.dir), this.moveCaster(o, t), v(n.estado, n.isInvulnerable) ? this.strike(n) : b(this.waited) || this.cut(!1)
  }
  strike(e) {
    let t = d(this.ctx, this.caster, e, {
      moveId: this.move.id,
      poder: this.move.poder,
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: `melee`,
      knockback: S.empuje,
      stun: S.aturdimiento
    }, this.caster.pos);
    this.cut(t !== null && !t.bloqueado, e)
  }
  cut(e, t) {
    this.fase = `tajo`, this.t = 0, this.conecto = e, g(this.ctx).delete(this.info);
    let n = e && t !== void 0;
    this.cutPos = n && t ? t.pos : {
      x: this.caster.x + this.dir.x * 18,
      z: this.caster.z + this.dir.z * 18
    }, this.cutDir = this.dir, this.caster.isAlive && this.caster.playOnce(`Attack`, `Strike`), this.emitirFase(`tajo`, n ? t : void 0, this.cutPos)
  }
  enterRecover() {
    this.fase = `recover`, this.t = 0, this.recoverFor = this.conecto ? S.recuperaGolpe : S.recuperaFallo, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0)
  }
  moveCaster(e, t) {
    let n = (e.x - this.caster.x) / Math.max(t, .001),
      r = (e.z - this.caster.z) / Math.max(t, .001);
    this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z, this.caster.faceTowardWorld({
      x: e.x + this.dir.x * 50,
      z: e.z + this.dir.z * 50
    }), this.info.pos = e, this.info.vel = {
      x: n,
      z: r
    })
  }
  emitirFase(e, t, n) {
    p(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.tiempo,
      a: t,
      en: n
    })
  }
  release() {
    this.released || (this.released = !0, _(this.caster, !0))
  }
};
export {
  C as t
};
