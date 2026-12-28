import {
  $a as e,
  Mi as t,
  Ni as n,
  Pi as r,
  Ta as i,
  Ui as a,
  Xi as o,
  uo as s,
  zi as c
} from "/js/rules/regions.js";
import {
  $ as l,
  Gt as u,
  J as d,
  S as f,
  ht as p,
  v as m,
  yt as h
} from "/js/game/curves.js";
import {
  f as g,
  p as _
} from "/js/game/textures.js";
import {
  o as v
} from "/js/game/release.js";
import {
  a as y
} from "/js/game/stream.js";
var b = {
  carga: r.corto,
  giroMax: 2.6,
  minimo: 56,
  radioBola: 15,
  empuje: 52,
  aturdimiento: .34,
  contacto: `proyectil`
};

function x(e, t, r, i, a) {
  return n(e, t, r, i, b.radioBola, a)
}
var S = {
  carga: r.corto,
  giroMax: 3.2,
  minimo: 50,
  radioOrbe: 10,
  empuje: 32,
  aturdimiento: .3,
  contacto: `proyectil`
};

function C(e, t, n, r, i = S.minimo) {
  let a = c(e, t),
    o = a < 1e-6 ? r : {
      x: (t.x - e.x) / a,
      z: (t.z - e.z) / a
    },
    s = Math.max(0, n),
    l = Math.min(s, Math.max(Math.min(i, s), Number.isFinite(a) ? a : s));
  return {
    x: e.x + o.x * l,
    z: e.z + o.z * l
  }
}

function w(e, t, n) {
  return !(e > 0) || !(t > 0) || !(n > 0) ? 0 : Math.min(n, e * t)
}

function T(e, t, r, i, a) {
  return n(e, t, r, i, S.radioOrbe, a)
}

function E(e, t, n) {
  return c(e, t) <= n
}
var D = {
    carga: b.carga,
    giroMax: b.giroMax,
    minimo: b.minimo,
    radioOrbe: b.radioBola,
    choque: x,
    contacto: b.contacto,
    empuje: b.empuje,
    aturdimiento: b.aturdimiento,
    alcance: 240,
    radio: 55,
    velocidad: 520,
    cortaAlRetirarse: !0
  },
  O = {
    carga: S.carga,
    giroMax: S.giroMax,
    minimo: S.minimo,
    radioOrbe: S.radioOrbe,
    choque: T,
    contacto: S.contacto,
    empuje: S.empuje,
    aturdimiento: S.aturdimiento,
    alcance: 230,
    radio: 34,
    velocidad: 640,
    cortaAlRetirarse: !1
  },
  k = class {
    caster;
    move;
    perfil;
    id = p();
    alcance;
    radio;
    speed;
    fase = `concentra`;
    t = 0;
    dir;
    origen = {
      x: 0,
      z: 0
    };
    destino = {
      x: 0,
      z: 0
    };
    largo = 0;
    recorrido = 0;
    golpeados = [];
    fuerte = !1;
    ctx;
    info;
    hitsAtStart;
    lastAim;
    finished = !1;
    constructor(e, t, n, r, i) {
      this.ctx = e, this.caster = t, this.move = n, this.perfil = i, this.alcance = g(n) || i.alcance, this.radio = n.radio ?? i.radio, this.speed = n.velocidad ?? i.velocidad, this.dir = _(t.pos, r, o(t.direction)), this.lastAim = r, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: i.radioOrbe
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `concentra`:
          return !this.caster.isAlive || this.perfil.cortaAlRetirarse && this.caster.isRetired || this.caster.hitsTaken > this.hitsAtStart ? (this.terminar(`ahogo`), !0) : (this.steer(e), this.t >= this.perfil.carga && this.release(), !1);
        case `vuelo`:
          return this.updateFlight();
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.unlock(), v(this.ctx).delete(this.info)
    }
    at(e) {
      return {
        x: this.origen.x + this.dir.x * e,
        z: this.origen.z + this.dir.z * e
      }
    }
    release() {
      this.fase = `vuelo`, this.origen = this.caster.pos;
      let n = C(this.origen, this.lastAim, this.alcance, this.dir, this.perfil.minimo);
      this.dir = _(this.origen, n, this.dir), this.largo = Math.min(c(this.origen, n), t(this.origen, this.dir, this.alcance, e(this.ctx))), this.destino = this.at(this.largo), this.info.pos = this.origen, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, v(this.ctx).add(this.info), this.caster.playOnce(`Shoot`), this.unlock(), this.emitirFase(`vuelo`)
    }
    updateFlight() {
      if (!this.caster.isAlive) return v(this.ctx).delete(this.info), this.terminar(`apaga`), !0;
      let e = this.t - this.perfil.carga,
        t = this.recorrido;
      this.recorrido = w(e, this.speed, this.largo);
      let n = this.perfil.choque(this.at(t), this.dir, this.recorrido - t, this.blancos(), s.bodyRadius),
        r = n ? {
          ...n,
          d: t + n.d
        } : null;
      r && (this.recorrido = r.d);
      let i = this.at(this.recorrido);
      return this.info.pos = i, r ? (this.explode(this.perfil.alCuerpo ? r.id.pos : r.at, r.id, r.at), !0) : this.recorrido >= this.largo && (this.explode(i, null), !0)
    }
    // ball: where it was when it touched `t`. With pushFromBall it pushes `t` from there (from the centre of its own body, where
    // alCuerpo opens the burst, it would not move)
    explode(e, t, ball) {
      v(this.ctx).delete(this.info);
      let touched = this.perfil.pushFromBall ? t : null;
      for (let t of this.blancos()) {
        if (!E(e, t.pos, this.radio)) continue;
        let n = m(this.ctx, this.caster, t.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: this.perfil.contacto,
          knockback: this.perfil.empuje,
          stun: this.perfil.aturdimiento
        }, t.id === touched ? ball : e);
        if (!n) continue;
        this.golpeados.push(t.id), this.fuerte ||= n.efectividad > 1;
        let r = this.move.bajar;
        n.dano > 0 && r && i(r.prob, u(this.ctx).siguiente) && f(this.ctx, t.id, r.stat, r.etapas)
      }
      this.terminar(`estalla`, t ?? void 0, e)
    }
    blancos() {
      return l(this.ctx, this.caster).filter(e => a(this.perfil.contacto, e.estado) > 0 && !e.isInvulnerable).map(d)
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim,
        n = _(this.caster.pos, t, this.dir);
      this.dir = y(this.dir, n, this.perfil.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      });
      let r = c(this.caster.pos, t);
      this.lastAim = {
        x: this.caster.x + this.dir.x * r,
        z: this.caster.z + this.dir.z * r
      }
    }
    unlock() {
      this.finished || (this.finished = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar(e, t, n) {
      this.fase = `fin`, this.emitirFase(e, t, n)
    }
    emitirFase(e, t, n) {
      h(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n
      })
    }
  };
export {
  C as a, S as i, O as n, b as o, D as r, k as t
};
