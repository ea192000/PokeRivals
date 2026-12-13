import {
  $a as e,
  Oa as t,
  Ta as n,
  Xi as r,
  no as i,
  uo as a
} from "/js/rules/regions.js";
import {
  $ as o,
  Gt as s,
  S as c,
  ht as l,
  v as u,
  yt as d
} from "/js/game/curves.js";
import {
  et as f
} from "/js/rules/rules.js";
import {
  a as p,
  c as m,
  i as h,
  l as g,
  n as _,
  o as v,
  r as y,
  s as b,
  t as x,
  u as S
} from "/js/game/psychic-shared.js";
var C = 1.25,
  w = .35,
  T = .25,
  E = class {
    caster;
    move;
    target;
    radio;
    id = l();
    fase = `aviso`;
    t = 0;
    sinceEnd = 0;
    grabAt = -1;
    held = null;
    launch = !0;
    lifted = !1;
    impact = {
      x: 0,
      z: 0
    };
    flingDir = {
      x: 1,
      z: 0
    };
    liftMax = y.alturaMax;
    baseDir = 0;
    alza;
    ctx;
    agarreDelServidor = void 0;
    casterHits;
    casterLocked = !0;
    finished = !1;
    constructor(e, t, n, r, i = {}) {
      this.ctx = e, this.alza = i.alza ?? !0, this.caster = t, this.move = n, this.target = r, this.radio = n.radio ?? 30, this.casterHits = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    update(e) {
      switch (this.t += e * (this.fase === `aviso` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase) {
        case `aviso`:
          return this.updateAviso();
        case `sosten`:
          return this.updateHold();
        case `parada`:
          return this.updateFling(e);
        case `golpe`:
        case `vacio`:
        case `suelto`:
          return this.updateAfter(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.letGo(), this.unlockCaster()
    }
    updateAviso() {
      return this.caster.isAlive ? this.caster.hitsTaken > this.casterHits ? (this.fase = `suelto`, this.unlockCaster(), !1) : (this.t >= x && this.grab(), !1) : this.terminar()
    }
    alFaseDelServidor(e, t) {
      if (e !== `agarre` && e !== `cierre-en-falso`) return;
      let n = e === `agarre` ? t ?? null : null;
      this.agarreDelServidor = n, this.fase !== `aviso` && this.held !== n && (this.fase === `sosten` && this.release(), n && (this.fase === `vacio` || this.fase === `suelto`) && n.isAlive && this.agarrarTarde(n))
    }
    agarrarTarde(e) {
      this.t = x, this.casterLocked = !0, this.caster.lockControl(!0), this.agarrar(e)
    }
    elegido() {
      if (this.agarreDelServidor !== void 0) return this.agarreDelServidor ?? void 0;
      let e = o(this.ctx, this.caster);
      return e[m(this.target, this.radio, e.map(e => ({
        pos: e.pos,
        estado: e.estado,
        invulnerable: e.isInvulnerable
      })))]
    }
    grab() {
      let e = this.elegido();
      e ? this.agarrar(e) : (this.grabAt = this.t, this.fase = `vacio`, this.sinceEnd = 0, this.unlockCaster(), this.emitirFase(`cierre-en-falso`))
    }
    agarrar(e) {
      this.grabAt = this.t, this.fase = `sosten`, this.held = e, this.launch = e.canBeLaunched, this.lifted = this.launch && e.estado === `suelo`, this.baseDir = e.direction, this.alza ? this.launch ? (e.startLaunchGrace(h + _), e.immobilize(.15), e.cortarPorAgarre(), e.play(`Hurt`, !1), this.caster.playOnce(`Shoot`, `Attack`), this.emitirFase(`agarre`, e)) : (this.emitirFase(`agarre`, e), this.slam(e)) : (this.launch = !1, this.lifted = !1, e.immobilize(.3), e.play(`Hurt`, !1), this.caster.playOnce(`Shoot`, `Attack`), this.emitirFase(`agarre`, e))
    }
    updateHold() {
      let e = this.held,
        n = this.t - x,
        r = !this.caster.isAlive || this.caster.hitsTaken > this.casterHits;
      if (!e || r || !e.isAlive || e.isRetired) return this.release(), !1;
      if (n >= (this.alza ? h : .25)) return this.slam(e), !1;
      if (e.immobilize(.15), !this.alza) return !1;
      let i = S(n),
        a = t.sin(this.t * 61) * 5 * i;
      return this.lifted && e.estado === `suelo` && (e.altura = Math.max(0, (p(n) * this.liftMax + a) / (e.sizeFactor || 1))), e.isFrozen || e.face((this.baseDir + g(n)) % 8), !1
    }
    slam(e) {
      this.lifted && (e.altura = 0), this.unlockCaster(), this.fase = `parada`, this.sinceEnd = 0, this.impact = e.pos, this.flingDir = b(this.caster.pos, e.pos, r(this.caster.direction));
      let t = this.launch ? y.aturdimiento : this.alza ? a.hitStun : f(n(this.move.amedrentar ?? 0, s(this.ctx).siguiente), a.hitStun),
        i = u(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: this.launch ? 0 : this.alza ? void 0 : 10,
          stun: t,
          lanza: this.launch ? `levanta` : void 0
        }, this.caster.pos),
        o = this.move.bajar;
      i && i.dano > 0 && o && n(o.prob, s(this.ctx).siguiente) && c(this.ctx, e, o.stat, o.etapas, o.segundos), this.emitirFase(`azote`, e, i?.dano ?? 0)
    }
    updateFling(t) {
      this.sinceEnd += t;
      let n = this.sinceEnd,
        r = this.held;
      if (r && !r.isRetired && this.launch) {
        r.immobilize(.15);
        let t = v(n),
          o = i(e(this.ctx), r.pos, {
            x: this.impact.x + this.flingDir.x * y.empuje * t,
            z: this.impact.z + this.flingDir.z * y.empuje * t
          }, a.bodyRadius);
        r.x = o.x, r.z = o.z
      }
      return n >= _ && (this.launch && r && !r.isRetired && r.startLaunchGrace(), this.letGo(), this.fase = `golpe`), !1
    }
    release() {
      let e = this.held;
      this.letGo(), this.unlockCaster(), this.fase = `suelto`, this.sinceEnd = 0, e && this.emitirFase(`perdida`, e)
    }
    updateAfter(e) {
      this.sinceEnd += e;
      let t = this.fase === `golpe` ? C : w;
      return this.sinceEnd >= t && this.terminar()
    }
    letGo() {
      let e = this.held;
      e && (this.held = null, this.lifted && (e.altura = 0), this.emitirFase(`suelta`, e))
    }
    unlockCaster() {
      this.casterLocked && (this.casterLocked = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar() {
      return this.finished || (this.finished = !0, this.letGo(), this.unlockCaster()), this.fase = `fin`, !0
    }
    emitirFase(e, t, n) {
      d(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n
      })
    }
  };
export {
  w as i, C as n, T as r, E as t
};
