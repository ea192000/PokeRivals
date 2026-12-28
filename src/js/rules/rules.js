import {
  fraccionCura,
  efectivo as climaEfectivo
} from "/js/effects/weather.js";
import {
  $a as e,
  $r as t,
  Ci as n,
  Ei as r,
  Ir as i,
  Jr as a,
  Mi as o,
  Mr as s,
  Nr as c,
  Oa as l,
  Pi as u,
  Pr as d,
  Qr as f,
  Si as p,
  Ta as m,
  Ua as h,
  Ui as ee,
  Vi as te,
  Xi as g,
  Yr as ne,
  Zr as _,
  ea as re,
  jr as v,
  no as y,
  qi as ie,
  uo as b,
  zi as x
} from "/js/rules/regions.js";
import {
  $ as ae,
  A as oe,
  B as se,
  C as ce,
  Ct as le,
  Dt as ue,
  E as de,
  Et as fe,
  F as pe,
  Ft as me,
  G as he,
  Gt as S,
  H as C,
  Ht as ge,
  I as _e,
  It as ve,
  J as ye,
  K as be,
  Lt as xe,
  M as Se,
  O as Ce,
  On as we,
  P as Te,
  Q as Ee,
  Rt as De,
  S as Oe,
  St as ke,
  T as Ae,
  Tt as je,
  U as Me,
  Ut as Ne,
  V as Pe,
  Vt as Fe,
  W as Ie,
  Y as Le,
  at as ze,
  b as Be,
  bt as Ve,
  c as He,
  ct as Ue,
  d as We,
  dn as Ge,
  f as Ke,
  g as qe,
  gt as w,
  ht as T,
  it as E,
  j as Je,
  k as Ye,
  l as D,
  h as curaMitad,
  ln as Xe,
  m as Ze,
  o as Qe,
  ot as $e,
  p as et,
  q as tt,
  sn as nt,
  t as O,
  un as rt,
  v as k,
  wn as it,
  wt as at,
  x as ot,
  xn as A,
  xt as st,
  y as ct,
  yt as j,
  zt as lt,
  hitLands,
  streakHit
} from "/js/game/curves.js";
import {
  f as M,
  h as ut,
  p as N
} from "/js/game/textures.js";
import {
  i as dt,
  o as P,
  r as ft
} from "/js/game/release.js";
import {
  B as pt,
  C as mt,
  D as ht,
  F as gt,
  I as _t,
  L as vt,
  M as yt,
  O as bt,
  P as xt,
  Q as St,
  R as Ct,
  S as wt,
  T as Tt,
  V as Et,
  W as Dt,
  Y as Ot,
  k as kt,
  nt as F,
  p as At,
  w as jt,
  x as Mt,
  z as Nt
} from "/js/game/index.js";
import {
  a as Pt
} from "/js/game/stream.js";
import {
  fanScale,
  zoneScale,
  chargeReach
} from "/js/effects/range.js";
var Ft = {
    "swords-dance": {
      aviso: .62,
      total: .82
    },
    "bulk-up": {
      aviso: .5,
      total: .72
    },
    "calm-mind": {
      aviso: .64,
      total: .86
    },
    agility: {
      aviso: .2,
      total: .32
    },
    harden: {
      aviso: .34,
      total: .5
    },
    withdraw: {
      aviso: .34,
      total: .5
    },
    "defense-curl": {
      aviso: .34,
      total: .5
    },
    growth: {
      aviso: .5,
      total: .72
    },
    "focus-energy": {
      aviso: .6,
      total: .82
    },
    "rock-polish": {
      aviso: .43,
      total: .8
    },
    "work-up": {
      aviso: .5,
      total: .72
    },
    sharpen: {
      aviso: .53,
      total: .78
    },
    meditate: {
      aviso: .64,
      total: .86
    },
    amnesia: {
      aviso: .6,
      total: .95
    },
    "acid-armor": {
      aviso: .6,
      total: .85
    },
    barrier: {
      aviso: .2,
      total: .7
    },
    "dragon-dance": {
      aviso: .53,
      total: .82
    },
    "nasty-plot": {
      aviso: .5,
      total: .9
    },
    // spins: turns in place until it gets the control back, not just once
    "quiver-dance": {
      aviso: .7,
      total: .98,
      spins: !0
    },
    "shell-smash": {
      aviso: .33,
      total: .78
    }
  },
  It = {
    aviso: .5,
    total: .7
  };

function Lt(e) {
  return Ft[e] ?? It
}

function Rt(e, t) {
  let n = Number.isFinite(e) ? Math.trunc(e) : 0,
    r = Number.isFinite(t) ? Math.trunc(t) : 0,
    i = r > 0 ? Math.min(re.max, Math.max(re.techo, n)) : re.max;
  return Math.max(-re.max, Math.min(i, n + r)) - n
}

function zt(e, t) {
  return t.some(t => Rt(e(t.stat), t.etapas) !== 0)
}
var Bt = {
  distanciaMinima: 90,
  etapasSuficientes: 2
};

function Vt(e, t, n) {
  let r = n[0];
  return r ? e >= Bt.distanciaMinima && zt(t, n) && t(r.stat) < Bt.etapasSuficientes : !1
}

function Ht(e, t, n = 1, r = ve.segundos) {
  if (!t.isAlive || ze(t)) return 0;
  // Clear Body, Miracle Skin, Illuminate and the fog slow it down (pasivas-combate.js)
  if (window.__PR_PASIVAS_COMBATE?.bloqueaCeguera?.(e, t)) return 0;
  let i = t.menores.cegar(n, r);
  return i > 0 && (j(e, {
    tipo: `cartel`,
    a: t,
    cual: `cegado`
  }), window.__PR_PASIVAS_COMBATE?.alBajarStat?.(e, t, `precision`)), i
}

function Ut(e, t, n = De.segundos) {
  t.isAlive && (t.menores.enfocar(n), j(e, {
    tipo: `cartel`,
    a: t,
    cual: `enfocado`
  }))
}

function Wt(e, t, n = lt.segundos) {
  t.isAlive && (t.menores.enfurecer(n), j(e, {
    tipo: `cartel`,
    a: t,
    cual: `enfurecido`
  }))
}

function Gt(e, t, n = me.segundos) {
  if (!t.isAlive || ze(t)) return null;
  let r = t.menores.anular(n);
  return r && j(e, {
    tipo: `cartel`,
    a: t,
    cual: `anulado`
  }), r
}
var Kt = new WeakMap;

function qt(e, t) {
  let n = e.reloj?.() ?? performance.now() / 1e3;
  tt(n, Kt.get(t), me.avisoCada) && (Kt.set(t, n), j(e, {
    tipo: `cartel`,
    a: t,
    cual: `anulado`
  }))
}
var Jt = {
    "swords-dance": [`Rotate`, `Pose`],
    "bulk-up": [`Pose`, `Charge`],
    "calm-mind": [`DeepBreath`, `Charge`],
    agility: [`Charge`],
    harden: [`Charge`, `Pose`],
    withdraw: [`Charge`, `Pose`],
    "defense-curl": [`Charge`, `Pose`],
    growth: [`Pose`, `Charge`],
    "focus-energy": [`Charge`, `Pose`],
    "rock-polish": [`Charge`, `Pose`],
    "work-up": [`Pose`, `Charge`],
    sharpen: [`Charge`, `Pose`],
    meditate: [`DeepBreath`, `Charge`],
    amnesia: [`DeepBreath`, `Charge`],
    "acid-armor": [`Charge`],
    barrier: [`Charge`, `Pose`],
    "dragon-dance": [`Rotate`, `Pose`],
    "nasty-plot": [`Charge`, `Pose`],
    "quiver-dance": [`Rotate`, `Pose`],
    "shell-smash": [`Charge`, `Pose`]
  },
  Yt = [`Rotate`, `Pose`],
  Xt = class {
    id = T();
    caster;
    move;
    baile;
    t = 0;
    applied = !1;
    aborted = !1;
    released = !1;
    subieron = [];
    enfoco = !1;
    ctx;
    hitsAtStart;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.baile = Lt(n.id), this.hitsAtStart = t.hitsTaken, t.lockControl(!0), this.baile.spins && t.play(`Rotate`, !0) || t.playOnce(...Jt[n.id] ?? Yt, `Charge`, `Attack`)
    }
    update(e) {
      return this.t += e, this.caster.isRetired ? !0 : (!this.applied && !this.aborted && (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.aborted = !0, this.soltar(), this.avisar(`corta`)) : this.t >= this.baile.aviso && (this.applied = !0, this.subieron = this.subirStats(), this.enfoco = !!this.move.enfocar && this.caster.isAlive, this.enfoco && Ut(this.ctx, this.caster), this.avisar(`sube`))), this.applied && this.t >= this.baile.total && this.soltar(), this.released)
    }
    destroy() {
      this.soltar()
    }
    subirStats() {
      if (!this.caster.isAlive) return [];
      let e = [],
        doble = this.move.dobleConSol && climaEfectivo(this.ctx) === `sol` ? 2 : 1;
      // Through Ji (Oe): White/Mirror Herb and Defiant/Competitive see these boosts
      for (let t of this.move.subir ?? []) {
        let n = Oe(this.ctx, this.caster, t.stat, t.etapas * doble, t.segundos, void 0, !0);
        n > 0 && e.push({
          stat: t.stat,
          etapas: n
        })
      }
      // Defense Curl adds 1 to the streak and Minimize shrinks (curves.js)
      return this.move.streakUp && this.caster.menores.setStreak(this.caster.menores.streak + this.move.streakUp), this.move.encoge && window.__PR_SECRETOS?.encoger?.(this.ctx, this.caster, this.move.encoge), e
    }
    soltar() {
      let e = this.caster;
      this.released || (this.released = !0, !e.isRetired && e.isAlive && (e.lockControl(!1), this.baile.spins && (e.isTurning || e.currentAnim === `Rotate`) && e.play(`Idle`, !0)))
    }
    avisar(e) {
      j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      })
    }
  },
  I = {
    carga: u.corto,
    giroMax: 3,
    choque: _.choque,
    empuje: 84,
    rebote: 22,
    parada: .09,
    recuperaGolpe: .26,
    recuperaFallo: .55
  };

function Zt(e, n, r, i, a, o, s, c) {
  let l = {
      x: n.x + r.x * i * a,
      z: n.z + r.z * i * a
    },
    u = ut(e, n, l, o),
    d = t(n, u.pos, s, c);
  return d ? {
    pos: d.at,
    choque: d,
    agotado: !1
  } : {
    pos: u.pos,
    choque: null,
    agotado: u.agotado
  }
}

function Qt(e, t, n = I.rebote) {
  return {
    x: e.x - t.x * n,
    z: e.z - t.z * n
  }
}

function $t(e, t) {
  return f(e, t)
}
var L = {
  carga: u.corto,
  choque: _.choque,
  altura: 20,
  despegue: .15,
  empuje: 80,
  rebote: 20,
  parada: .09,
  recuperaGolpe: .26,
  recuperaFallo: .52,
  contacto: `melee`
};

function en(e, t = L.altura, n = L.despegue) {
  let r = Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0,
    i = n > 0 ? Math.min(1, r / n) : 1;
  return t * (1 - (1 - i) * (1 - i)) * (1 - .35 * r)
}

function tn(e, t) {
  return $t(e, t)
}

function nn(e, t, n, r, i) {
  let a = e.aimOf?.(t) ?? r,
    o = Pt(n, N(t.pos, a, n), i);
  return t.faceTowardWorld({
    x: t.x + o.x * 50,
    z: t.z + o.z * 50
  }), {
    dir: o,
    aim: a
  }
}
var rn = class {
  caster;
  move;
  perfil;
  alcance;
  velocidad;
  dir;
  origen;
  pos;
  fase = `aviso`;
  tFase = 0;
  tiempo = 0;
  golpe = null;
  chocado = null;
  recuperaPor = 0;
  id = T();
  ctx;
  hitsAtStart;
  info;
  lastAim;
  reboundFrom = {
    x: 0,
    z: 0
  };
  reboundTo = {
    x: 0,
    z: 0
  };
  alturaAlChocar = 0;
  retrocesoPendiente = 0;
  released = !1;
  constructor(e, t, n, r, i) {
    this.ctx = e, this.caster = t, this.move = n, this.perfil = i, this.alcance = M(n) || i.alcancePorDefecto, this.velocidad = n.velocidad ?? i.velocidadPorDefecto, this.dir = N(t.pos, r, g(t.direction)), this.lastAim = r, this.origen = t.pos, this.pos = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
      owner: t,
      move: n,
      pos: t.pos,
      vel: {
        x: 0,
        z: 0
      },
      radio: b.bodyRadius * zoneScale(t),
      contacto: i.contacto
    }, this.touch = chargeReach(t, i.choque), t.lockControl(!0);
    let a = i.miraA;
    t.faceTowardWorld(a === void 0 ? r : {
      x: t.x + this.dir.x * a,
      z: t.z + this.dir.z * a
    }), i.animarAviso(t), this.emitirFase(`aviso`)
  }
  get nombreDeFase() {
    return this.perfil.nombres[this.fase]
  }
  update(e) {
    if (this.perfil.terminaSiSeRetira && this.caster.isRetired) return this.released = !0, this.fase = `fin`, !0;
    switch (this.released || this.caster.setArmored(this.caster.isAlive && A(this.move.id, this.nombreDeFase)), this.tFase += e * (this.fase === `aviso` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
      case `aviso`:
        if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.fase = `fin`, this.emitirFase(`ahogo`), !0;
        this.perfil.giroMax > 0 && this.steer(e), an(this.tFase, this.perfil.aviso) >= 1 && this.startCarrera();
        break;
      case `carrera`:
        this.updateCarrera(e);
        break;
      case `impacto`:
        this.updateImpacto();
        break;
      case `recupera`:
        this.retrocesoPendiente > 0 && this.applyRecoil(), an(this.tFase, this.recuperaPor) >= 1 && this.finish()
    }
    return this.fase === `fin`
  }
  destroy() {
    this.release(), P(this.ctx).delete(this.info)
  }
  startCarrera() {
    this.fase = `carrera`, this.tFase = 0, this.origen = this.caster.pos, this.pos = this.caster.pos, this.perfil.vuelo && (this.caster.estado = `aire`), this.perfil.animarCarrera(this.caster), P(this.ctx).add(this.info), this.emitirFase(`carrera`)
  }
  updateCarrera(n) {
    let r = this.perfil;
    if (!this.caster.isAlive) {
      r.caeEnCarrera === `fallo` ? this.miss() : this.cae();
      return
    }
    let i = ae(this.ctx, this.caster).filter(e => ee(r.contacto, e.estado) > 0 && !e.isInvulnerable).map(ye),
      a = this.touch,
      o, s;
    if (r.paso === `carril`) {
      let r = {
          x: this.pos.x + this.dir.x * this.velocidad * n,
          z: this.pos.z + this.dir.z * this.velocidad * n
        },
        c = ut(this.origen, this.pos, r, this.alcance),
        l = y(e(this.ctx), this.pos, c.pos, b.bodyRadius),
        u = l.x !== c.pos.x || l.z !== c.pos.z,
        d = t(this.pos, l, i, a);
      this.moveCaster(d ? d.at : l), o = d ? d.id : null, s = c.agotado || u
    } else {
      let t = Zt(this.origen, this.pos, this.dir, this.velocidad, n, this.alcance, i, a),
        c = y(e(this.ctx), this.pos, t.pos, b.bodyRadius),
        l = !t.choque && (c.x !== t.pos.x || c.z !== t.pos.z),
        u = t.choque ? t.pos : c;
      if (r.vuelo) {
        this.pos = u;
        let e = Math.hypot(u.x - this.origen.x, u.z - this.origen.z) / Math.max(1, this.alcance);
        this.caster.altura = r.vuelo.altura(e)
      }
      this.moveCaster(u), o = t.choque ? t.choque.id : null, s = t.agotado || l
    }
    o ? this.impact(o) : s && this.miss()
  }
  impact(t) {
    let n = this.perfil;
    this.endRun(), this.fase = `impacto`, this.tFase = 0, this.chocado = t;
    let r = n.factor?.(this.caster) ?? 1,
      i = k(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: n.contacto,
        knockback: n.empuje,
        ...this.move.critico ? {
          critico: this.move.critico
        } : {},
        ...r === 1 ? {} : {
          factor: r
        }
      }, this.pos);
    this.golpe = i;
    let a = n.retroceso && i && i.dano > 0 ? n.retroceso.cuanto(i.dano, this.move.retroceso ?? 0) : 0;
    this.emitirFase(`golpe`, {
      a: t,
      en: this.pos,
      dano: i?.dano ?? 0
    }), n.retroceso?.cuando === `alPegar` ? a > 0 && this.recoil(a) : this.retrocesoPendiente = a, n.alPegar?.(this.ctx, this.caster, this.move, t, i), n.vuelo && (this.alturaAlChocar = this.caster.altura), this.reboundFrom = this.pos;
    let o = n.puntoDeRebote(this.pos, this.dir);
    this.reboundTo = y(e(this.ctx), this.pos, o, b.bodyRadius)
  }
  updateImpacto() {
    let e = this.perfil;
    if (this.tFase < e.parada) return;
    let t = e.retroceso?.cuando,
      n = typeof t == `number` && t <= e.parada;
    n && this.retrocesoPendiente > 0 && this.applyRecoil();
    let r = e.progresoDelRebote ? e.progresoDelRebote(this.tFase) : D(this.tFase, e.parada, e.parada + e.rebote),
      i = Qe(r);
    e.vuelo ? (this.pos = {
      x: this.reboundFrom.x + (this.reboundTo.x - this.reboundFrom.x) * i,
      z: this.reboundFrom.z + (this.reboundTo.z - this.reboundFrom.z) * i
    }, this.caster.altura = this.alturaAlChocar * (1 - i) + e.vuelo.arco * l.sin(Math.PI * i), this.moveCaster(this.pos)) : this.moveCaster({
      x: He(this.reboundFrom.x, this.reboundTo.x, i),
      z: He(this.reboundFrom.z, this.reboundTo.z, i)
    }), !n && this.retrocesoPendiente > 0 && typeof t == `number` && this.tFase >= t && this.applyRecoil(), !(r < 1) && (e.recuperaGolpe === null ? (this.ground(), this.finish()) : this.enterRecupera(e.recuperaGolpe))
  }
  miss() {
    this.endRun(), this.emitirFase(`fallo`), this.perfil.trasErrar?.(this.caster), this.perfil.alErrar === `derrapa` ? (this.fase = `recupera`, this.tFase = 0, this.recuperaPor = this.perfil.recuperaFallo, this.emitirFase(`recupera`)) : (this.ground(), this.enterRecupera(this.perfil.recuperaFallo))
  }
  cae() {
    this.endRun(), this.emitirFase(`cae`), this.perfil.caeEnCarrera === `fin` ? this.finish() : (this.ground(), this.enterRecupera(this.perfil.recuperaFallo))
  }
  enterRecupera(e) {
    this.fase = `recupera`, this.tFase = 0, this.recuperaPor = e, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0), this.emitirFase(`recupera`)
  }
  finish() {
    this.fase = `fin`, this.release(), this.emitirFase(`fin`)
  }
  endRun() {
    P(this.ctx).delete(this.info)
  }
  ground() {
    this.perfil.vuelo && (this.caster.altura = 0, this.caster.estado === `aire` && (this.caster.estado = `suelo`))
  }
  applyRecoil() {
    let e = this.retrocesoPendiente;
    this.retrocesoPendiente = 0, this.caster.isAlive && this.recoil(e)
  }
  recoil(e) {
    // Rock Head: the attack's own recoil does not take its HP
    if (window.__PR_PASIVAS_COMBATE?.sinRetroceso?.(this.caster)) return;
    let t = this.perfil.retroceso?.tinte,
      n = t === void 0 ? this.caster.takeStatusDamage(e) : this.caster.takeStatusDamage(e, t);
    n > 0 && this.emitirFase(`retroceso`, {
      a: this.caster,
      dano: n
    })
  }
  release() {
    this.released || (this.released = !0, !(this.perfil.terminaSiSeRetira && this.caster.isRetired) && (this.endRun(), this.ground(), this.caster.setArmored(!1), this.caster.releaseHold(), this.caster.isAlive && (this.caster.lockControl(!1), this.perfil.idleAlSoltar && this.caster.play(`Idle`, !0))))
  }
  steer(e) {
    let t = nn(this.ctx, this.caster, this.dir, this.lastAim, this.perfil.giroMax * e);
    this.dir = t.dir, this.lastAim = t.aim
  }
  moveCaster(e) {
    this.pos = e, this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z, this.info.pos = e, this.info.vel = {
      x: this.dir.x * this.velocidad,
      z: this.dir.z * this.velocidad
    })
  }
  emitirFase(e, t = {}) {
    j(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.tiempo,
      ...t
    })
  }
};

function an(e, t) {
  return D(e, 0, t)
}
var R = {
    carga: u.corto,
    impacto: .34,
    recuperaPego: .2,
    recuperaErro: .4
  },
  z = {
    carga: u.corto,
    salto: .52,
    cima: .62,
    altura: 74,
    radio: 46,
    distanciaMinima: 30,
    empuje: 52,
    aturdimiento: .42,
    estrellon: {
      fraccion: 1 / 8,
      aturdimiento: .7
    }
  },
  on = {
    carga: u.corto,
    radio: 80,
    frente: .12,
    empuje: 30,
    aturdimiento: .28
  };

function sn(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? i / o : r.x,
    c = o > 1e-6 ? a / o : r.z,
    l = Math.min(n, Math.max(z.distanciaMinima, o));
  return {
    x: e.x + s * l,
    z: e.z + c * l
  }
}

function cn(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = r * r * (3 - 2 * r),
    a = {
      x: e.x + (t.x - e.x) * i,
      z: e.z + (t.z - e.z) * i
    },
    o = z.cima,
    s = r <= o ? z.altura * l.sin(r / o * (Math.PI / 2)) : z.altura * (1 - ((r - o) / (1 - o)) ** 2);
  return {
    pos: a,
    altura: Math.max(0, s)
  }
}

function ln(e, t, n, zone = 1) {
  return n === `suelo` && x(e, t) <= z.radio * zone
}

function un(e) {
  return Math.max(1, Math.floor(e * z.estrellon.fraccion))
}

function dn(e, t, n, r = on.radio) {
  return n !== `subsuelo` && x(e, t) <= r
}

function fn(e, r = on.radio) {
  let t = Math.min(1, Math.max(0, e / on.frente));
  return r * (1 - (1 - t) * (1 - t))
}
var B = {
  aviso: u.corto,
  impacto: .3,
  recuperaGolpe: .16,
  recuperaFallo: .32,
  subida: {
    stat: `velocidad`,
    etapas: 1
  },
  estela: .9
};

function pn(e) {
  return e > 0
}
var V = {
    aviso: u.corto,
    impacto: .36,
    recuperaGolpe: .22,
    recuperaFallo: .42
  },
  mn = {
    embestida: .35,
    rapido: .4,
    aveCarga: .15,
    aveVuelo: .6
  },
  hn = {
    rayo: 16769354,
    dobleFilo: 16762010,
    pajaro: 12113151
  },
  gn = (e, t) => ({
    x: e.x - t.x * _.rebote,
    z: e.z - t.z * _.rebote
  });

function _n(e) {
  e.play(`Charge`, !0)
}

function vn(e) {
  e.playHold(`Attack`, mn.embestida)
}
var yn = {
    nombres: {
      aviso: `ignite`,
      carrera: `rush`,
      impacto: `impact`,
      recupera: `recover`,
      fin: `linger`
    },
    aviso: V.aviso,
    giroMax: _.giroMax,
    alcancePorDefecto: 170,
    velocidadPorDefecto: 640,
    contacto: `melee`,
    choque: _.choque,
    paso: `carril`,
    empuje: _.empuje,
    parada: 0,
    rebote: V.impacto,
    puntoDeRebote: gn,
    recuperaGolpe: V.recuperaGolpe,
    recuperaFallo: V.recuperaFallo,
    retroceso: {
      cuanto: f,
      cuando: `alPegar`
    },
    alPegar(e, t, n, r, i) {
      i && i.dano > 0 && m(n.quemar ?? 0, S(e).siguiente) && Ke(e, r)
    },
    animarAviso: _n,
    animarCarrera: vn,
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  },
  bn = {
    nombres: {
      aviso: `carga`,
      carrera: `carrera`,
      impacto: `choque`,
      recupera: `recupera`,
      fin: `fin`
    },
    aviso: R.carga,
    giroMax: _.giroMax,
    alcancePorDefecto: 160,
    velocidadPorDefecto: 660,
    contacto: `melee`,
    choque: _.choque,
    paso: `carril`,
    empuje: _.empuje,
    parada: 0,
    rebote: R.impacto,
    puntoDeRebote: gn,
    recuperaGolpe: R.recuperaPego,
    recuperaFallo: R.recuperaErro,
    retroceso: {
      cuanto: f,
      cuando: .1,
      tinte: hn.rayo
    },
    animarAviso(e) {
      e.tipos.includes(`electric`) && e.play(`Shock`, !0) || e.play(`Charge`, !0)
    },
    animarCarrera: vn,
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  },
  xn = {
    nombres: {
      aviso: `ignite`,
      carrera: `rush`,
      impacto: `impact`,
      recupera: `recover`,
      fin: `linger`
    },
    aviso: B.aviso,
    giroMax: _.giroMax,
    alcancePorDefecto: 130,
    velocidadPorDefecto: 600,
    contacto: `melee`,
    choque: _.choque,
    paso: `carril`,
    empuje: _.empuje * .8,
    parada: 0,
    rebote: B.impacto,
    puntoDeRebote: gn,
    recuperaGolpe: B.recuperaGolpe,
    recuperaFallo: B.recuperaFallo,
    alPegar(e, t, n, r, i) {
      // Stage rebalance: Flame Charge's Speed raise lasts the standard medium duration (it was 10 s)
      i && pn(i.dano) && Oe(e, t, B.subida.stat, B.subida.etapas, re.media)
    },
    animarAviso: _n,
    animarCarrera: vn,
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  },
  Sn = {
    nombres: {
      aviso: `charge`,
      carrera: `rush`,
      impacto: `impact`,
      recupera: `recover`,
      fin: `linger`
    },
    aviso: I.carga,
    giroMax: I.giroMax,
    alcancePorDefecto: 210,
    velocidadPorDefecto: 720,
    contacto: `melee`,
    choque: I.choque,
    paso: `dobleFilo`,
    empuje: I.empuje,
    parada: I.parada,
    rebote: I.recuperaGolpe,
    puntoDeRebote: (e, t) => Qt(e, t),
    recuperaGolpe: null,
    recuperaFallo: I.recuperaFallo,
    retroceso: {
      cuanto: $t,
      cuando: I.parada,
      tinte: hn.dobleFilo
    },
    animarAviso: _n,
    animarCarrera: vn,
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  };

function Cn(e) {
  return {
    nombres: {
      aviso: `aviso`,
      carrera: `carrera`,
      impacto: `impacto`,
      recupera: `recupera`,
      fin: `fin`
    },
    aviso: e.aviso,
    giroMax: 0,
    alcancePorDefecto: e.alcance,
    velocidadPorDefecto: e.velocidad,
    contacto: `melee`,
    choque: e.choque,
    paso: `dobleFilo`,
    empuje: e.empuje,
    parada: e.parada,
    rebote: e.recuperaGolpe,
    puntoDeRebote: (t, n) => Qt(t, n, e.rebote),
    recuperaGolpe: null,
    recuperaFallo: e.recuperaFallo,
    animarAviso(e) {
      e.playHold(`Attack`, mn.rapido)
    },
    animarCarrera() {},
    miraA: 10,
    caeEnCarrera: `fin`,
    alErrar: `derrapa`,
    idleAlSoltar: !0,
    terminaSiSeRetira: !0
  }
}
var wn = Cn(a),
  Tn = Cn(ne),
  En = {
    nombres: {
      aviso: `carga`,
      carrera: `vuelo`,
      impacto: `impacto`,
      recupera: `recupera`,
      fin: `fin`
    },
    aviso: L.carga,
    giroMax: 0,
    alcancePorDefecto: 190,
    velocidadPorDefecto: 700,
    contacto: L.contacto,
    choque: L.choque,
    paso: `dobleFilo`,
    empuje: L.empuje,
    parada: L.parada,
    rebote: L.recuperaGolpe,
    puntoDeRebote: (e, t) => Qt(e, t, L.rebote),
    progresoDelRebote: e => O((e - L.parada) / L.recuperaGolpe),
    recuperaGolpe: null,
    recuperaFallo: L.recuperaFallo,
    retroceso: {
      cuanto: tn,
      cuando: L.parada,
      tinte: hn.pajaro
    },
    animarAviso(e) {
      e.playHold(`Attack`, mn.aveCarga)
    },
    animarCarrera(e) {
      !e.playHold(`Hover`, .5) && !e.playHold(`Walk`, .5) && e.playHold(`Attack`, mn.aveVuelo)
    },
    miraA: 50,
    caeEnCarrera: `aterriza`,
    alErrar: `suelta`,
    vuelo: {
      altura: e => en(e),
      arco: 10
    }
  },
  Dn = {
    ...Sn,
    alcancePorDefecto: 180,
    velocidadPorDefecto: 680,
    empuje: 64
  },
  On = {
    aviso: u.corto,
    impacto: .22,
    recuperaGolpe: .14,
    recuperaFallo: .32
  },
  kn = {
    nombres: {
      aviso: `aviso`,
      carrera: `rueda`,
      impacto: `choque`,
      recupera: `recupera`,
      fin: `fin`
    },
    aviso: On.aviso,
    giroMax: _.giroMax,
    alcancePorDefecto: 150,
    velocidadPorDefecto: 560,
    contacto: `melee`,
    choque: _.choque,
    paso: `carril`,
    empuje: _.empuje * .7,
    parada: .05,
    rebote: On.impacto,
    puntoDeRebote: gn,
    recuperaGolpe: On.recuperaGolpe,
    recuperaFallo: On.recuperaFallo,
    factor: e => ge(e.menores.streak),
    alPegar(e, t, n, r, i) {
      streakHit(e, t, hitLands(i))
    },
    trasErrar(e) {
      e.menores.setStreak(0)
    },
    animarAviso: _n,
    animarCarrera: vn,
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  },
  An = {
    ...xn,
    alPegar(e, t, n, r, i) {
      i && i.dano > 0 && m(n.quemar ?? 0, S(e).siguiente) && Ke(e, r)
    }
  },
  {
    retroceso: jn,
    ...Mn
  } = bn,
  Nn = {
    "flare-blitz": yn,
    "wild-charge": bn,
    "volt-tackle": {
      ...bn,
      velocidadPorDefecto: 900,
      alPegar(e, t, n, r, i) {
        i && i.dano > 0 && m(n.paralizar ?? 0, S(e).siguiente) && ct(e, r, t)
      }
    },
    "flame-charge": xn,
    "double-edge": Sn,
    // Raging Bull and High Horsepower launch the foe whenever they hit, like Strength (alzar 40 back, 34 high):
    // Raging Bull higher and shorter, High Horsepower lower and farther
    "raging-bull": { ...Sn, retroceso: null, empuje: 0, alPegar: lanzarAlPegar(26, 50) },
    // High Horsepower: Ground rush like Raging Bull (140) but with less reach (110), a little slower; no recoil.
    "high-horsepower": {
      ...Sn,
      alcancePorDefecto: 110,
      velocidadPorDefecto: 680,
      empuje: 0,
      retroceso: null,
      alPegar: lanzarAlPegar(60, 22)
    },
    // Last Resort: shorter charge than Double-Edge / Take Down; no recoil; gate is in the attack module.
    "last-resort": {
      ...Sn,
      alcancePorDefecto: 130,
      velocidadPorDefecto: 640,
      empuje: 70,
      retroceso: null
    },
    // Giga Impact: shorter than Double-Edge (150), no recoil; 1.5 s recover = Hyper Beam recharge.
    "giga-impact": {
      ...Sn,
      alcancePorDefecto: 150,
      velocidadPorDefecto: 700,
      empuje: 78,
      retroceso: null,
      recuperaGolpe: 1.5,
      recuperaFallo: 1.5
    },
    // Return, Frustration and Veevee Volley: no recoil
    "return": { ...Sn, alcancePorDefecto: 145, velocidadPorDefecto: 650, empuje: 60, retroceso: null },
    frustration: { ...Sn, alcancePorDefecto: 125, velocidadPorDefecto: 710, empuje: 74, retroceso: null },
    "veevee-volley": { ...Sn, alcancePorDefecto: 175, velocidadPorDefecto: 690, empuje: 66, retroceso: null },
    "quick-attack": wn,
    "extreme-speed": Tn,
    "brave-bird": En,
    "take-down": Dn,
    "sky-attack": {
      ...En,
      aviso: .5,
      alcancePorDefecto: 300,
      alPegar(e, t, n, r, i) {
        i && i.dano > 0 && n.alzarProb && m(n.alzarProb, S(e).siguiente) && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(t, { moveId: n.id }, r) && alzar(e, t, r, 40)
      }
    },
    "meteor-assault": {
      ...Dn,
      alcancePorDefecto: 220,
      alPegar(e, t, n, r, i) {
        t.isAlive && (t.immobilize?.(.5), et(e, t, 2))
      }
    },
    rollout: kn,
    "flame-wheel": An,
    spark: {
      ...Mn,
      alcancePorDefecto: 140,
      alPegar(e, t, n, r, i) {
        i && i.dano > 0 && m(n.paralizar ?? 0, S(e).siguiente) && ct(e, r, t)
      }
    }
  };

function Pn(e) {
  return Nn[e] ?? null
}

function Fn(e, t, n, r) {
  let i = Pn(n.id);
  if (!i) throw Error(window.PR_CONSOLA.texto(`noEsCarga`, [n.id]));
  return new rn(e, t, n, r, i)
}
var In = [`Attack`, `Strike`, `Shoot`, `Idle`],
  Ln = [`Charge`, `Attack`, `Strike`, `Shoot`],
  Rn = class {
    id = T();
    clase;
    caster;
    move;
    tipo;
    fase = `pose`;
    t = 0;
    recibido = 0;
    origen;
    dir;
    e = -1;
    ctx;
    pasados = new Set;
    liberada = !1;
    // With its Z crystal it hits with power (0: its usual cast) towards the aim, without waiting to receive a hit
    zPower;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.tipo = n.id === `mirror-coat` ? `mirror-coat` : `counter`, this.clase = se[this.tipo], this.radio = Pe[this.tipo].radio * fanScale(t, n), this.origen = t.pos, this.dir = g(t.direction), t.lockControl(!0), t.playOnce(`Charge`, `Idle`), this.zPower = window.__PR_Z?.fixedPower?.(t, n.id) ?? 0, this.zPower ? (this.dir = N(t.pos, r, this.dir), t.faceTowardWorld(r)) : Ue(t, this)
    }
    get terminada() {
      return this.fase === `fin`
    }
    update(e) {
      this.t += e;
      let t = this.caster;
      switch (this.liberada || t.setArmored(t.isAlive && !t.isRetired && A(this.move.id, this.fase)), this.fase !== `roto` && this.fase !== `fin` && (!t.isAlive || t.isRetired) && (E(t, this), this.soltar(), this.ir(`fin`)), this.fase) {
        case `pose`:
          D(this.t, 0, C.pose) >= 1 && (this.zPower ? (this.origen = this.caster.pos, this.ir(`devuelve`)) : this.ir(`postura`));
          break;
        case `postura`:
          this.t >= C.postura && (E(t, this), this.ir(`expuesto`));
          break;
        case `devuelve`:
          this.updateDevuelve(e);
          break;
        case `recupera`:
          D(this.t, 0, C.recupera) >= 1 && (this.soltar(), this.ir(`fin`));
          break;
        case `expuesto`:
          D(this.t, 0, C.expuesto) >= 1 && (this.soltar(), this.ir(`fin`));
          break;
        case `roto`:
          D(this.t, 0, C.rotura) >= 1 && this.ir(`fin`)
      }
      return this.terminada
    }
    destroy() {
      E(this.caster, this), this.soltar()
    }
    recibir(e, t, n) {
      if (this.fase !== `postura`) return;
      E(this.caster, this), this.recibido = t, this.origen = this.caster.pos;
      let r = {
          x: e.pos.x - this.origen.x,
          z: e.pos.z - this.origen.z
        },
        i = {
          x: n.x - this.origen.x,
          z: n.z - this.origen.z
        },
        a = Math.hypot(r.x, r.z) > 1 ? r : Math.hypot(i.x, i.z) > 1 ? i : this.dir,
        o = Math.hypot(a.x, a.z) || 1;
      this.dir = {
        x: a.x / o,
        z: a.z / o
      }, this.caster.faceTowardWorld({
        x: this.origen.x + this.dir.x,
        z: this.origen.z + this.dir.z
      }), this.ir(`devuelve`)
    }
    romper() {
      (this.fase === `postura` || this.fase === `pose`) && (E(this.caster, this), this.caster.setArmored(!1), this.soltar(), this.ir(`roto`))
    }
    frente() {
      let e = Me[this.tipo],
        t = O(this.e / e);
      return 14 + (this.radio - 14) * (1 - (1 - t) * (1 - t))
    }
    updateDevuelve(e) {
      this.t >= C.reaccion && (this.e < 0 && (this.e = 0, this.caster.playOnce(...In), this.avisar(`suelta`)), this.e += e, this.golpearCono(this.frente())), this.t >= C.reaccion + C.devuelve && this.ir(`recupera`)
    }
    golpearCono(e) {
      let t = Pe[this.tipo],
        n = Ie(this.recibido, 1);
      for (let r of ae(this.ctx, this.caster)) {
        if (this.pasados.has(r) || ee(t.contacto, r.estado) === 0 || Math.hypot(r.x - this.origen.x, r.z - this.origen.z) > e || !he(this.tipo, this.origen, this.dir, r.pos, this.radio)) continue;
        this.pasados.add(r);
        let o = {
            moveId: this.move.id,
            tipo: this.move.tipo,
            contacto: t.contacto,
            knockback: C.empuje,
            stun: C.aturdimiento
          },
          i = this.zPower ? k(this.ctx, this.caster, r, {
            ...o,
            poder: this.zPower,
            clase: this.move.clase
          }, this.origen) : Ze(this.ctx, this.caster, r, n, o, this.origen);
        i && !i.bloqueado && i.dano > 0 && this.avisar(`golpe`, r, r.pos, i.dano)
      }
    }
    ir(e) {
      this.fase = e, this.t = 0, this.avisar(e)
    }
    soltar() {
      if (this.liberada) return;
      this.liberada = !0;
      let e = this.caster;
      e.setArmored(!1), e.isAlive && !e.isRetired && (e.lockControl(!1), Ln.some(t => t === e.currentAnim) && e.play(`Idle`, !0))
    }
    avisar(e, t, n, r) {
      j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n,
        dano: r
      })
    }
  },
  zn = .15,
  Bn = class {
    id = T();
    caster;
    move;
    t = 0;
    curada = !1;
    ctx;
    liberada = !1;
    fin = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, t.lockControl(!0)
    }
    get terminada() {
      return this.fin
    }
    update(e) {
      return this.t += e, this.caster.isAlive ? (!this.curada && this.t >= it.cura && this.curar(), this.t >= it.quieto && this.liberar(), this.t >= it.quieto + .15 && this.terminar()) : (this.liberar(), this.terminar())
    }
    destroy() {
      this.liberar()
    }
    curar() {
      this.curada = !0;
      let e = this.caster.heal(we(this.caster.maxHp, fraccionCura(this.ctx, this.move, this.move.curar)));
      j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `cura`,
        t: this.t,
        dano: e
      })
    }
    liberar() {
      this.liberada || (this.liberada = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar() {
      return this.fin = !0, !0
    }
  },
  H = {
    aviso: u.instantaneo,
    giroMax: 4,
    velocidad: 1100,
    empuje: 40,
    aturdimiento: .15,
    parada: .06,
    rebote: 14,
    recuperaGolpe: .1,
    recuperaFallo: .24
  };

function Vn(e, t, n, r) {
  return o(e, t, n, r)
}
var U = {
  carga: u.instantaneo,
  giroMax: 5,
  empuje: 26,
  parada: .06,
  radioCurva: 28,
  retorno: 100,
  vuelta: .36,
  vueltaFallo: .44,
  invulnerableVuelta: .11,
  recuperaGolpe: .1,
  recuperaFallo: .3,
  pasos: 24
};

function Hn(e, t, n, r) {
  return o(e, t, n, r)
}

function Un(e, n, r, i, a, o) {
  let s = {
      x: e.x + n.x * r,
      z: e.z + n.z * r
    },
    c = {
      x: e.x + n.x * i,
      z: e.z + n.z * i
    },
    l = a.filter(t => F(e, n, t.pos)),
    u = t(s, c, l, o);
  if (!u) return null;
  let d = (u.at.x - e.x) * n.x + (u.at.z - e.z) * n.z;
  return {
    id: u.id,
    cuerpo: u.at,
    recorrido: Math.max(r, Math.min(i, d))
  }
}

function Wn(e, t) {
  return {
    x: -e.z * t,
    z: e.x * t
  }
}

function Gn(e, t) {
  return Math.min(t.halfWidth - e.x, t.halfWidth + e.x, e.z, t.depth - e.z)
}

function Kn(e, t, n) {
  let r = Wn(t, n),
    i = U.radioCurva * 2;
  return {
    x: e.x + r.x * i - t.x * U.retorno,
    z: e.z + r.z * i - t.z * U.retorno
  }
}

function qn(e, t, n) {
  let r = Gn(Kn(e, t, 1), n);
  return Gn(Kn(e, t, -1), n) > r + 1e-9 ? -1 : 1
}

function Jn(e, t) {
  return {
    x: Math.min(t.halfWidth, Math.max(-t.halfWidth, e.x)),
    z: Math.min(t.depth, Math.max(0, e.z))
  }
}

function Yn(e, t, n, r, i = U.pasos) {
  let a = U.radioCurva,
    o = Wn(t, n),
    s = {
      x: e.x + o.x * a,
      z: e.z + o.z * a
    },
    c = Math.PI * a,
    u = c + U.retorno,
    d = Math.max(1, Math.floor(i)),
    f = [];
  for (let n = 0; n <= d; n++) {
    let i = u * n / d,
      p;
    if (i <= c) {
      let e = i / a;
      p = {
        x: s.x - o.x * a * l.cos(e) + t.x * a * l.sin(e),
        z: s.z - o.z * a * l.cos(e) + t.z * a * l.sin(e)
      }
    } else {
      let n = i - c;
      p = {
        x: e.x + o.x * 2 * a - t.x * n,
        z: e.z + o.z * 2 * a - t.z * n
      }
    }
    f.push(Jn(p, r))
  }
  return f
}

function Xn(e, t, n = {
  x: 1,
  z: 0
}) {
  let r = e[0];
  if (!r) return {
    p: {
      x: 0,
      z: 0
    },
    tangente: n
  };
  let i = [],
    a = 0;
  for (let t = 1; t < e.length; t++) {
    let n = e[t - 1],
      r = e[t],
      o = Math.hypot(r.x - n.x, r.z - n.z);
    i.push(o), a += o
  }
  let o = n;
  if (a <= 1e-9) return {
    p: r,
    tangente: o
  };
  let s = Math.min(1, Math.max(0, Number.isFinite(t) ? t : 0)) * a;
  for (let t = 1; t < e.length; t++) {
    let n = e[t - 1],
      r = e[t],
      a = i[t - 1];
    if (a > 1e-9 && (o = {
        x: (r.x - n.x) / a,
        z: (r.z - n.z) / a
      }), s <= a || t === e.length - 1) {
      let e = a > 1e-9 ? Math.min(1, s / a) : 1;
      return {
        p: {
          x: n.x + (r.x - n.x) * e,
          z: n.z + (r.z - n.z) * e
        },
        tangente: o
      }
    }
    s -= a
  }
  return {
    p: e[e.length - 1],
    tangente: o
  }
}

function Zn(e, t) {
  if (!(t > 0)) return 1;
  let n = Math.min(1, Math.max(0, e / t));
  return 1 - (1 - n) * (1 - n)
}

function Qn(e) {
  return e ? U.vuelta : U.vueltaFallo
}

function $n(e) {
  return e ? U.invulnerableVuelta : 0
}
var er = {
  carga: .05,
  ida: .35
};

function tr(e) {
  return e.familia === `ida-vuelta` ? {
    vuelta: !0,
    aviso: U.carga,
    giroMax: U.giroMax,
    velocidad: e.velocidad ?? 620,
    alcance: M(e) || 110,
    radio: e.radio ?? 16,
    empuje: U.empuje,
    aturdimiento: 0,
    parada: U.parada,
    rebote: 0,
    recuperaGolpe: U.recuperaGolpe,
    recuperaFallo: U.recuperaFallo,
    largo: e.id === `u-turn` ? Hn : Vn,
    armadura: e.id !== `u-turn`
  } : {
    vuelta: !1,
    aviso: H.aviso,
    giroMax: H.giroMax,
    velocidad: e.velocidad ?? H.velocidad,
    alcance: M(e) || 140,
    radio: e.radio ?? 16,
    empuje: H.empuje,
    aturdimiento: H.aturdimiento,
    parada: H.parada,
    rebote: H.rebote,
    recuperaGolpe: H.recuperaGolpe,
    recuperaFallo: H.recuperaFallo,
    largo: Vn,
    armadura: !0
  }
}
var nr = class {
    caster;
    move;
    perfil;
    dir;
    heading;
    origen;
    largo = 0;
    recorrido = 0;
    fase = `charge`;
    tFase = 0;
    tiempo = 0;
    pego = !1;
    golpe = null;
    alPegar = null;
    id = T();
    ctx;
    info;
    hitsRef;
    lastAim;
    camino = [];
    backFor = 0;
    stopFrom = null;
    recuperaPor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.perfil = tr(n), this.dir = N(t.pos, r, g(t.direction)), this.heading = this.dir, this.lastAim = r, this.origen = t.pos, this.hitsRef = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.perfil.radio,
        contacto: `melee`
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, er.carga), this.emitirFase(`charge`)
    }
    update(e) {
      switch (this.perfil.armadura && !this.released && this.caster.setArmored(A(this.move.id, this.fase)), this.tFase += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsRef) return this.release(), this.fase = `linger`, this.emitirFase(`ahogo`), !0;
          this.steer(e), D(this.tFase, 0, this.perfil.aviso) >= 1 && this.startOut();
          break;
        case `out`:
          this.updateOut(e);
          break;
        case `stop`:
          this.updateStop();
          break;
        case `back`:
          this.updateBack();
          break;
        case `recover`:
          this.tFase >= this.recuperaPor && (this.release(), this.fase = `linger`, this.emitirFase(`fin`))
      }
      return this.fase === `linger`
    }
    destroy() {
      this.release(), P(this.ctx).delete(this.info)
    }
    startOut() {
      this.fase = `out`, this.tFase = 0, this.origen = this.caster.pos, this.largo = this.perfil.largo(this.origen, this.dir, this.perfil.alcance, e(this.ctx)), this.recorrido = 0, this.heading = this.dir, this.caster.playHold(`Attack`, er.ida), P(this.ctx).add(this.info), this.emitirFase(`out`)
    }
    updateOut(e) {
      if (this.interrupted()) return;
      let t = this.perfil,
        n = this.recorrido,
        r = Math.min(this.largo, n + t.velocidad * e),
        i = Le(this.ctx, this.caster),
        a = Un(this.origen, this.dir, n, r, i, t.radio + b.bodyRadius),
        o = a ? a.recorrido : r;
      this.moveCaster({
        x: this.origen.x + this.dir.x * o,
        z: this.origen.z + this.dir.z * o
      }), this.recorrido = o, this.info.pos = this.caster.pos, this.info.vel = {
        x: this.dir.x * t.velocidad,
        z: this.dir.z * t.velocidad
      }, a ? this.strike(a.id) : r >= this.largo && (t.vuelta ? this.startBack() : (this.emitirFase(`fallo`), this.enterRecover(t.recuperaFallo)))
    }
    strike(e) {
      let t = this.perfil;
      this.pego = !0, this.fase = `stop`, this.tFase = 0, this.stopFrom = this.caster.pos, P(this.ctx).delete(this.info), this.golpe = k(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: t.empuje,
        ...t.aturdimiento > 0 ? {
          stun: t.aturdimiento
        } : {}
      }, this.caster.pos), this.alPegar?.(e, this.golpe), this.emitirFase(`golpe`, {
        a: e,
        dano: this.golpe?.dano ?? 0
      })
    }
    updateStop() {
      if (this.interrupted()) return;
      let e = this.perfil;
      if (!e.vuelta && this.stopFrom && e.rebote > 0) {
        let t = Qe(D(this.tFase, 0, e.parada));
        this.moveCaster({
          x: this.stopFrom.x - this.dir.x * e.rebote * t,
          z: this.stopFrom.z - this.dir.z * e.rebote * t
        })
      }
      this.tFase < e.parada || (e.vuelta ? this.startBack() : this.enterRecover(e.recuperaGolpe))
    }
    startBack() {
      this.fase = `back`, this.tFase = 0, P(this.ctx).delete(this.info);
      let t = this.caster.pos;
      this.camino = Yn(t, this.dir, qn(t, this.dir, e(this.ctx)), e(this.ctx)), this.backFor = Qn(this.pego), this.caster.setInvulnerable($n(this.pego)), this.hitsRef = this.caster.hitsTaken, this.emitirFase(`back`)
    }
    updateBack() {
      if (this.interrupted()) return;
      let e = Zn(this.tFase, this.backFor),
        {
          p: t,
          tangente: n
        } = Xn(this.camino, e, this.heading);
      this.heading = n, this.moveCaster(t), this.caster.faceTowardWorld({
        x: t.x + n.x * 50,
        z: t.z + n.z * 50
      }), this.tFase >= this.backFor && (this.emitirFase(`aterriza`), this.enterRecover(this.pego ? this.perfil.recuperaGolpe : this.perfil.recuperaFallo))
    }
    interrupted() {
      return this.caster.isAlive && (this.caster.hitsTaken <= this.hitsRef || A(this.move.id, this.fase)) ? !1 : (P(this.ctx).delete(this.info), this.emitirFase(`corta`), this.enterRecover(0), !0)
    }
    enterRecover(e) {
      this.fase = `recover`, this.tFase = 0, this.recuperaPor = e, P(this.ctx).delete(this.info), this.caster.releaseHold(), this.caster.isAlive && this.caster.hitsTaken <= this.hitsRef && this.caster.play(`Idle`, !0), this.emitirFase(`recover`)
    }
    release() {
      this.released || (this.released = !0, this.perfil.armadura && this.caster.setArmored(!1), ft(this.caster))
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = Pt(this.dir, N(this.caster.pos, t, this.dir), this.perfil.giroMax * e), this.heading = this.dir, this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    moveCaster(e) {
      this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z)
    }
    emitirFase(e, t = {}) {
      j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  },
  rr = {
    desvanece: .3,
    rompe: .38
  },
  ir = class {
    id = T();
    caster;
    tipo;
    radio;
    center;
    barrera;
    t = 0;
    fadeFrom = -1;
    brokeAt = -1;
    released = !1;
    acabada = !1;
    ctx;
    moveId;
    look;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.moveId = n.id, this.look = n.look, this.tipo = r, this.radio = n.radio ?? 52, this.center = t.pos, this.barrera = {
        tipo: r,
        centro: this.center,
        radio: this.radio,
        dueno: t,
        alAbsorber: e => this.avisar(`absorbe`, e),
        alRomper: () => {
          this.brokeAt >= 0 || (this.brokeAt = this.t, this.avisar(`rompe`))
        }
      }, Je(this.barrera), t.playOnce(`Charge`, `Special`, `Attack`), t.lockControl(!0)
    }
    update(e) {
      this.t += e, !this.released && this.t >= Ce.levanta && this.soltar();
      let t = Se(this.t);
      this.fadeFrom < 0 && this.brokeAt < 0 && (t.fin || !Te(this.barrera) || !this.caster.isAlive) && (this.fadeFrom = this.t, Ye(this.barrera));
      let n = this.fadeFrom >= 0 ? 1 - O((this.t - this.fadeFrom) / rr.desvanece) : 1,
        r = this.brokeAt >= 0 ? O((this.t - this.brokeAt) / rr.rompe) : 0;
      return n <= 0 || r >= 1 ? (this.acabada = !0, !0) : !1
    }
    destroy() {
      this.soltar(), Ye(this.barrera)
    }
    soltar() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    avisar(e, t) {
      let n = {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.moveId,
        proceso: this.id,
        nombre: e,
        t: this.t
      };
      j(this.ctx, t ? {
        ...n,
        en: t
      } : n)
    }
  },
  W = {
    carga: u.corto,
    giroMax: 6,
    estocada: .14,
    paso: 52,
    extensionInicial: .35,
    empuje: 36,
    clavada: .1,
    recuperaGolpe: .16,
    recuperaFallo: .3
  };

function ar(e, t, n, r) {
  let i = Xe(r),
    a = W.paso * i,
    o = n * (W.extensionInicial + (1 - W.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    punta: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    },
    largo: o
  }
}

function or(e) {
  return W.paso + e
}

function sr(e, n, r, i, a, o, s) {
  let c = ar(e, n, r, i),
    l = ar(e, n, r, a),
    u = i <= 0 ? e : c.punta,
    d = o.filter(t => F(e, n, t.pos)),
    f = t(u, l.punta, d, s);
  if (!f) return null;
  let p = x(u, l.punta),
    m = p > 1e-6 ? x(u, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: ar(e, n, r, h).cuerpo,
    k: h
  }
}

function cr(e, t, n, r, i) {
  if (!F(e, t, i)) return !1;
  let a = or(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}

function lr(e, t, by, n = Fe.segundos) {
  return !t.isAlive || !Ne(t.tipos) || ze(t) ? !1 : (t.menores.trabar(n, `moves.${by}`), j(e, {
    tipo: `cartel`,
    a: t,
    cual: `trabado`
  }), !0)
}
var ur = {
    toxic: [`Shoot`, `Attack`, `Charge`],
    "thunder-wave": [`Shock`, `Shoot`, `Attack`],
    "will-o-wisp": [`Charge`, `Shoot`, `Attack`],
    taunt: [`Attack`, `Shoot`, `Charge`],
    hypnosis: [`Charge`, `Shoot`, `Attack`],
    yawn: [`Charge`, `Shoot`, `Attack`],
    supersonic: [`Shoot`, `Attack`, `Charge`],
    "confuse-ray": [`Charge`, `Shoot`, `Attack`],
    disable: [`Attack`, `Shoot`, `Charge`],
    "poison-gas": [`Shoot`, `Attack`, `Charge`],
    "sweet-kiss": [`Charge`, `Attack`, `Shoot`],
    "mean-look": [`Charge`, `Attack`, `Shoot`],
    "spider-web": [`Shoot`, `Attack`, `Charge`],
    "lovely-kiss": [`Charge`, `Attack`, `Shoot`],
    attract: [`Charge`, `Attack`, `Shoot`],
    smokescreen: [`Shoot`, `Attack`, `Charge`]
  },
  dr = class {
    id = T();
    caster;
    move;
    movimiento;
    radio;
    velocidad;
    alcance;
    dir;
    origen;
    fase = `windup`;
    t = 0;
    pos;
    maximo = 1;
    target = null;
    affected = !1;
    fin = null;
    ctx;
    info;
    hitsAtStart;
    liberado = !1;
    constructor(e, t, n, r, i) {
      this.ctx = e, this.caster = t, this.move = n, this.movimiento = i, this.radio = n.radio ?? 16, this.velocidad = n.velocidad ?? 300, this.alcance = M(n), this.dir = N(t.pos, r, g(t.direction)), this.origen = t.pos, this.pos = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(r);
      let [a, ...o] = ur[i];
      a && t.playOnce(a, ...o)
    }
    update(e) {
      return this.t += e, this.fase === `windup` ? this.updateCarga() : this.fase === `flight` && this.updateVuelo(), this.fase === `done`
    }
    destroy() {
      P(this.ctx).delete(this.info), this.liberar()
    }
    updateCarga() {
      !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.liberar(), this.terminar(`ahogo`)) : this.t >= Ve[this.movimiento] && this.lanzar()
    }
    lanzar() {
      this.fase = `flight`, this.t = 0, this.origen = this.caster.pos, this.pos = this.origen, this.maximo = Math.max(1, o(this.origen, this.dir, this.alcance, e(this.ctx))), P(this.ctx).add(this.info), this.liberar(), this.emitirFase(`lanzo`)
    }
    updateVuelo() {
      let e = this.pos,
        t = ue(this.origen, this.dir, this.velocidad, this.t, this.maximo),
        n = ae(this.ctx, this.caster).filter(e => !e.isInvulnerable && ke(this.movimiento, e.estado)).map(ye),
        r = at(e, t, n, this.radio, b.bodyRadius);
      this.pos = r ? r.at : t, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      };
      let i = Math.hypot(this.pos.x - this.origen.x, this.pos.z - this.origen.z);
      r ? this.golpear(r.id) : i >= this.maximo - 1e-6 && (P(this.ctx).delete(this.info), this.terminar(`disipa`))
    }
    golpear(e) {
      P(this.ctx).delete(this.info), this.target = e, e.__statusFrom = this.caster, this.affected = st(this.movimiento, e.tipos, e.estado) && this.aplicar(e), e.__statusFrom = null, st(this.movimiento, e.tipos, e.estado) || de(this.ctx, e), this.terminar(`golpe`, e)
    }
    aplicar(e) {
      switch (this.movimiento) {
        case `taunt`:
          return ce(this.ctx, e);
        case `toxic`:
          return We(this.ctx, e);
        case `thunder-wave`:
          return ct(this.ctx, e);
        case `will-o-wisp`:
          return Ke(this.ctx, e);
        case `hypnosis`:
        case `yawn`:
          return ot(this.ctx, e, void 0, this.caster);
        case `supersonic`:
          return et(this.ctx, e);
        case `confuse-ray`:
          return et(this.ctx, e, 5);
        case `disable`:
          return Gt(this.ctx, e) !== null;
        case `poison-gas`:
          return Be(this.ctx, e);
        case `sweet-kiss`:
          return et(this.ctx, e, 10);
        case `mean-look`:
          return lr(this.ctx, e, this.movimiento, Fe.malDeOjo);
        case `spider-web`:
          return lr(this.ctx, e, this.movimiento);
        case `lovely-kiss`:
          return ot(this.ctx, e, void 0, this.caster);
        // Attract: infatuates by sex, like Cute Charm (battle-passives.js)
        case `attract`:
          {
            let r = window.__PR_PASIVAS_COMBATE?.infatuateByMove?.(this.ctx, this.caster, e);
            return r === null && de(this.ctx, e), !!r
          }
        case `smokescreen`:
          return Ht(this.ctx, e, 1) > 0
      }
    }
    terminar(e, t) {
      this.fin = e, this.fase = `done`, this.emitirFase(e, t)
    }
    liberar() {
      this.liberado || (this.liberado = !0, ft(this.caster))
    }
    emitirFase(e, t) {
      j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.pos
      })
    }
  },
  fr = {
    factor: .55
  },
  pr = [`puño`, `puya`, `tijera`, `mordida`, `lengua`];

function mr(e) {
  return pr.includes(e)
}
var hr = {
  camina: !1,
  factor: 1
};

function gr(e, t) {
  return t !== `carga` || !mr(e) ? hr : {
    camina: !0,
    factor: fr.factor
  }
}

function _r(e, t, n) {
  let r = gr(t, n);
  e.allowMoveWhileLocked = r.camina, e.speedFactor = r.factor
}
var vr = [`Punch`, `Strike`, `Slap`, `Attack`],
  yr = .5;

function br(e, t, n, r) {
  r && r.dano > 0 && r.efectividad > 0 && (m(t.quemar ?? 0, S(e).siguiente) && Ke(e, n), m(t.paralizar ?? 0, S(e).siguiente) && ct(e, n), m(t.confundir ?? 0, S(e).siguiente) && et(e, n))
}
var xr = class {
    caster;
    move;
    alcance;
    radioPuno;
    tiempos;
    paso;
    dir;
    origen;
    fase = `charge`;
    tFase = 0;
    tiempo = 0;
    k = 0;
    fin = null;
    id = T();
    ctx;
    anim;
    hitsAtStart;
    lastAim;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, r, i = {}) {
      this.ctx = e, this.caster = t, this.move = n, this.tiempos = i.tiempos ?? nt, this.paso = this.tiempos.paso ?? nt.paso, this.alcance = M(n) || 30, this.radioPuno = n.radio ?? 14, this.dir = N(t.pos, r, g(t.direction)), this.lastAim = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, this.anim = vr.find(e => t.animNames.includes(e)) ?? `Attack`;
      let a = i.animCarga && t.animNames.includes(i.animCarga) ? i.animCarga : null;
      t.lockControl(!0), _r(t, n.familia, `carga`), t.faceTowardWorld(r), a ? t.playOnce(a) : t.playHold(this.anim, 0), j(e, {
        tipo: `fase`,
        quien: t,
        movimiento: n.id,
        proceso: this.id,
        nombre: `charge`,
        t: 0
      })
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && A(this.move.id, this.fase)), this.tFase += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive) {
            this.terminarSin(`ahogo`);
            break
          }
          if (this.caster.hitsTaken > this.hitsAtStart) {
            this.terminarSin(`ahogo`), this.release();
            break
          }
          this.updateCharge(e);
          break;
        case `lunge`:
          this.updateLunge();
          break;
        case `recover`:
          this.tFase >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done`
    }
    destroy() {
      this.release()
    }
    updateCharge(e) {
      let t = Math.min(1, this.tFase / this.tiempos.carga);
      this.origen = this.caster.pos, this.steer(e), t >= 1 && this.startLunge()
    }
    startLunge() {
      this.fase = `lunge`, this.tFase = 0, this.k = 0, _r(this.caster, this.move.familia, `golpe`), this.origen = this.caster.pos, this.caster.playHold(this.anim, yr), j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `lunge`,
        t: this.tiempo
      })
    }
    updateLunge() {
      if (!this.caster.isAlive) {
        this.terminarSin(`ahogo`);
        return
      }
      let e = this.k;
      this.k = Math.min(1, this.tFase / this.tiempos.zancada);
      let t = Le(this.ctx, this.caster),
        n = Ge(this.origen, this.dir, this.alcance, e, this.k, t, this.radioPuno + b.bodyRadius, this.paso);
      if (this.moveCaster(n ? n.cuerpo : rt(this.origen, this.dir, this.alcance, this.k, this.paso).cuerpo), n) {
        let e = k(this.ctx, this.caster, n.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: this.tiempos.empuje
        }, this.caster.pos);
        this.fin = {
          tipo: `golpe`,
          t: this.tiempo,
          golpe: {
            a: n.id,
            en: n.at,
            out: e
          }
        }, j(this.ctx, {
          tipo: `fase`,
          quien: this.caster,
          movimiento: this.move.id,
          proceso: this.id,
          nombre: `golpe`,
          t: this.tiempo,
          a: n.id,
          en: n.at,
          dano: e?.dano ?? 0
        }), br(this.ctx, this.move, n.id, e), this.enterRecover(this.tiempos.recuperaGolpe)
      } else this.k >= 1 && (this.fin = {
        tipo: `fallo`,
        t: this.tiempo
      }, j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `fallo`,
        t: this.tiempo
      }), this.enterRecover(this.tiempos.recuperaFallo))
    }
    terminarSin(e) {
      this.fin = {
        tipo: e,
        t: this.tiempo
      }, this.fase = `done`, j(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
    enterRecover(e) {
      this.fase = `recover`, this.tFase = 0, this.recoverFor = e, this.caster.releaseHold()
    }
    release() {
      this.released || (this.released = !0, ft(this.caster, !0))
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = Pt(this.dir, N(this.caster.pos, t, this.dir), nt.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    moveCaster(t) {
      let n = y(e(this.ctx), this.caster.pos, t, b.bodyRadius);
      this.caster.x = n.x, this.caster.z = n.z
    }
  },
  Sr = {
    tiempo: .22,
    alto: .2
  },
  Cr = class {
    actor;
    l;
    alturaVuelo;
    alCaer;
    t = 0;
    cayo = !1;
    terminado = !1;
    constructor(e, t, n, r) {
      this.actor = e, this.l = t, this.alturaVuelo = n, this.alCaer = r
    }
    get hecho() {
      return this.terminado
    }
    get tiempo() {
      return this.t
    }
    get enElAire() {
      return !this.terminado && this.t < this.l.vuelo
    }
    update(e) {
      if (this.terminado) return !0;
      let t = this.actor;
      if (t.isRetired || !t.isAlive) return this.terminar(), !0;
      this.t += e;
      let {
        l: i
      } = this, a = t.sizeFactor || 1;
      if (this.t < i.vuelo) {
        let e = r(i, this.t);
        return t.x = e.x, t.z = e.z, t.altura = n(this.t, i.vuelo) * this.alturaVuelo / a, t.immobilize(.12), !1
      }
      this.cayo || this.caer();
      let o = this.t - i.vuelo,
        s = O(o / Sr.tiempo);
      return t.altura = o < Sr.tiempo ? this.alturaVuelo * Sr.alto * 4 * s * (1 - s) / a : 0, this.t >= i.vuelo + i.tumbado && this.terminar(), this.terminado
    }
    terminar() {
      if (this.terminado) return;
      this.terminado = !0;
      let e = this.actor;
      e.isRetired || (e.altura = 0, e.startLaunchGrace())
    }
    caer() {
      this.cayo = !0;
      let e = this.actor;
      e.x = this.l.destino.x, e.z = this.l.destino.z, e.altura = 0, this.alCaer?.(e, this.l)
    }
  },
  wr = class {
    id = T();
    caster;
    move;
    origen;
    dir;
    radio;
    vuelos = [];
    fase = `aviso`;
    t = 0;
    e = -1;
    released = !1;
    cortado = !1;
    acabada = !1;
    ctx;
    hitsAtStart;
    pasados = new Set;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.dir = N(t.pos, r, g(t.direction)), this.radio = n.radio ?? v.radio, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Idle`)
    }
    update(e) {
      if (this.t += e, this.cortado) return this.acabada = !0, !0;
      this.fase === `aviso` ? this.updateAviso() : this.updateOnda(e);
      for (let t of this.vuelos) t.update(e);
      return this.fase === `fin` && this.e >= 1.2 && this.vuelos.every(e => e.hecho) ? (this.acabada = !0, !0) : !1
    }
    destroy() {
      this.soltar();
      for (let e of this.vuelos) e.terminar()
    }
    updateAviso() {
      let e = this.caster;
      !e.isAlive || e.isRetired || e.hitsTaken > this.hitsAtStart ? this.fizzle() : D(this.t, 0, v.aviso) >= 1 && this.salir()
    }
    salir() {
      this.fase = `onda`, this.e = 0, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.avisar(`sale`)
    }
    updateOnda(e) {
      this.e += e, this.fase === `onda` && this.e >= v.expansion && (this.fase = `recupera`), this.fase === `recupera` && this.t >= s && (this.soltar(), this.fase = `fin`), this.updateHits(this.e)
    }
    updateHits(e) {
      if (e > v.expansion + .04) return;
      let t = i(e, this.radio);
      for (let e of ae(this.ctx, this.caster)) {
        if (this.pasados.has(e) || $e(e) || !c(this.origen, this.dir, e.pos, e.estado, t)) continue;
        this.pasados.add(e);
        let n = e.canBeLaunched && !e.isArmored,
          r = qe(this.ctx, this.caster, e, {
            moveId: this.move.id,
            contacto: v.contacto,
            knockback: n ? 0 : v.empujeSinVuelo,
            stun: n ? p.fueraDeJuego : void 0,
            lanza: n ? `despide` : void 0
          }, this.origen);
        r && !r.bloqueado && (this.avisar(`empuja`, e), n && e.isAlive && this.despedir(e))
      }
    }
    despedir(t) {
      let n = d(this.origen, t.pos, this.dir, e(this.ctx));
      this.vuelos.push(new Cr(t, n, 34, (e, t) => {
        j(this.ctx, {
          tipo: `fase`,
          quien: this.caster,
          movimiento: this.move.id,
          proceso: this.id,
          nombre: t.contraPared ? `cae-contra-pared` : `cae`,
          t: this.t,
          a: e,
          en: t.destino
        })
      }))
    }
    fizzle() {
      this.soltar(), this.fase = `fin`, this.cortado = !0, this.avisar(`cortado`)
    }
    soltar() {
      if (this.released) return;
      this.released = !0;
      let e = this.caster;
      e.isAlive && !e.isRetired && (e.lockControl(!1), (e.currentAnim === `Charge` || e.currentAnim === `Shoot`) && e.play(`Idle`, !0))
    }
    avisar(e, t) {
      let n = {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      };
      j(this.ctx, t ? {
        ...n,
        a: t
      } : n)
    }
  },
  G = {
    carga: u.corto,
    giroMax: 6,
    embestida: .11,
    paso: 34,
    extensionInicial: .4,
    empuje: 30,
    parada: .07,
    retroceso: .35,
    recuperaGolpe: .14,
    recuperaFallo: .3
  };

function Tr(e, t, n, r) {
  let i = Xe(r),
    a = G.paso * i,
    o = n * (G.extensionInicial + (1 - G.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    cabeza: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    }
  }
}

function Er(e) {
  return G.paso + e
}

function Dr(e, n, r, i, a, o, s) {
  let c = Tr(e, n, r, i),
    l = Tr(e, n, r, a),
    u = i <= 0 ? e : c.cabeza,
    d = o.filter(t => F(e, n, t.pos)),
    f = t(u, l.cabeza, d, s);
  if (!f) return null;
  let p = x(u, l.cabeza),
    m = p > 1e-6 ? x(u, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: Tr(e, n, r, h).cuerpo,
    k: h
  }
}

function Or(e, t, n, r, i) {
  if (!F(e, t, i)) return !1;
  let a = Er(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}

function kr(e, t) {
  return e ? Math.max(t, G.retroceso) : t
}
var K = {
    carga: u.corto,
    giroMax: 6,
    latigazo: .14,
    paso: 52,
    extensionInicial: .3,
    empuje: 8,
    apoyo: .08,
    barrido: .26,
    sacudida: .08,
    aturdimiento: .44,
    recuperaGolpe: .12,
    recuperaFallo: .3
  },
  Ar = K.apoyo + K.barrido + K.sacudida,
  q = {
    toque: .55,
    abajo: .1,
    arriba: 1.3,
    sacudida: 1.65
  };

function jr(e) {
  let {
    apoyo: t,
    barrido: n,
    sacudida: r
  } = K;
  if (!(e > 0)) return {
    altura: q.toque,
    presion: 0,
    barriendo: !1,
    fase: `apoyo`
  };
  if (e < t) {
    let n = e / t,
      r = 1 - (1 - n) * (1 - n);
    return {
      altura: q.toque + (q.abajo - q.toque) * r,
      presion: 0,
      barriendo: !1,
      fase: `apoyo`
    }
  }
  if (e < t + n) {
    let r = (e - t) / n,
      i = r * r * (3 - 2 * r);
    return {
      altura: q.abajo + (q.arriba - q.abajo) * i,
      presion: l.sin(Math.PI * r),
      barriendo: !0,
      fase: `barrido`
    }
  }
  let i = Math.min(1, (e - t - n) / r),
    a = 1 - (1 - i) * (1 - i) * (1 - i);
  return {
    altura: q.arriba + (q.sacudida - q.arriba) * a,
    presion: 0,
    barriendo: !1,
    fase: i < 1 ? `sacudida` : `fin`
  }
}

function Mr(e) {
  return 1 - (1 - Math.min(1, Math.max(0, e))) ** 4
}

function Nr(e, t, n, r) {
  let i = Mr(r),
    a = K.paso * i,
    o = n * (K.extensionInicial + (1 - K.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    punta: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    },
    largo: o
  }
}

function Pr(e) {
  return K.paso + e
}

function Fr(e, n, r, i, a, o, s) {
  let c = Nr(e, n, r, i),
    l = Nr(e, n, r, a),
    u = i <= 0 ? e : c.punta,
    d = o.filter(t => F(e, n, t.pos)),
    f = t(u, l.punta, d, s);
  if (!f) return null;
  let p = x(u, l.punta),
    m = p > 1e-6 ? x(u, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: Nr(e, n, r, h).cuerpo,
    k: h
  }
}

function Ir(e, t, n, r, i) {
  if (!F(e, t, i)) return !1;
  let a = Pr(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}
var J = {
  carga: u.corto,
  giroMax: 6,
  tajo: .13,
  paso: 36,
  extensionInicial: .3,
  empuje: 44,
  parada: .08,
  recuperaGolpe: .16,
  recuperaFallo: .29
};

function Lr(e, t, n, r) {
  let i = Xe(r),
    a = J.paso * i,
    o = n * (J.extensionInicial + (1 - J.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    cruce: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    },
    largo: o
  }
}

function Rr(e) {
  return J.paso + e
}

function zr(e, n, r, i, a, o, s) {
  let c = Lr(e, n, r, i),
    l = Lr(e, n, r, a),
    u = i <= 0 ? e : c.cruce,
    d = o.filter(t => F(e, n, t.pos)),
    f = t(u, l.cruce, d, s);
  if (!f) return null;
  let p = x(u, l.cruce),
    m = p > 1e-6 ? x(u, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: Lr(e, n, r, h).cuerpo,
    k: h
  }
}

function Br(e, t, n, r, i) {
  if (!F(e, t, i)) return !1;
  let a = Rr(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}
var Vr = class {
  caster;
  move;
  perfil;
  alcance;
  radio;
  dir;
  origen;
  fase = `charge`;
  tFase = 0;
  tiempo = 0;
  k = 0;
  fin = null;
  id = T();
  ctx;
  hitsAtStart;
  lastAim;
  recoverFor = 0;
  released = !1;
  constructor(e, t, n, r, i, a, o) {
    this.ctx = e, this.caster = t, this.move = n, this.perfil = i, this.alcance = a, this.radio = o, this.dir = N(t.pos, r, g(t.direction)), this.lastAim = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), i.caminaAlCargar && _r(t, n.familia, `carga`), t.faceTowardWorld(r), t.playHold(`Attack`, i.poseCarga), this.emitirFase(`charge`)
  }
  update(e) {
    if (this.perfil.terminaSiSeRetira && this.caster.isRetired) return this.tFase += e, this.tiempo += e, this.fase = `done`, !0;
    switch (this.perfil.armadura && !this.released && this.caster.setArmored(this.caster.isAlive && A(this.move.id, this.fase)), this.tFase += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
      case `charge`:
        if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.fin = {
          tipo: `ahogo`,
          t: this.tiempo
        }, this.fase = `done`, this.emitirFase(`ahogo`), !0;
        this.updateCharge(e);
        break;
      case `lunge`:
        this.updateLunge();
        break;
      case `stuck`:
        if (this.tFase >= this.perfil.tiempos.parada) {
          let e = this.fin?.tipo === `golpe` ? this.fin.golpe ?? null : null,
            t = this.perfil.recuperaTrasParada ? this.perfil.recuperaTrasParada(e) : this.perfil.tiempos.recuperaGolpe;
          this.enterRecover(t)
        }
        break;
      case `recover`:
        this.tFase >= this.recoverFor && (this.release(), this.fase = `done`)
    }
    return this.fase === `done`
  }
  destroy() {
    this.release()
  }
  updateCharge(e) {
    let t = Hr(this.tFase, this.perfil.tiempos.carga);
    this.steer(e), t >= 1 && this.startLunge()
  }
  startLunge() {
    this.fase = `lunge`, this.perfil.caminaAlCargar && _r(this.caster, this.move.familia, `golpe`), this.tFase = 0, this.k = 0, this.origen = this.caster.pos, this.caster.playHold(`Attack`, this.perfil.poseZancada), this.emitirFase(`lunge`)
  }
  updateLunge() {
    if (!this.caster.isAlive) {
      this.fin = {
        tipo: `cae`,
        t: this.tiempo
      }, this.emitirFase(`cae`), this.enterRecover(this.perfil.tiempos.recuperaFallo);
      return
    }
    let t = this.perfil,
      n = this.k,
      r = Math.min(1, this.tFase / t.tiempos.zancada),
      i = Le(this.ctx, this.caster),
      a = t.tramo(this.origen, this.dir, this.alcance, n, r, i, this.radio + b.bodyRadius),
      o = !1;
    if (t.pared === `frena`) {
      let i = a ? a.k : r,
        s = t.postura(this.origen, this.dir, this.alcance, i).cuerpo,
        c = y(e(this.ctx), this.caster.pos, s, b.bodyRadius);
      o = c.x !== s.x || c.z !== s.z, this.k = o ? n : i, this.moveCaster(o ? this.caster.pos : s)
    } else {
      this.k = a ? a.k : r;
      let n = a ? a.cuerpo : t.postura(this.origen, this.dir, this.alcance, this.k).cuerpo;
      this.moveCaster(y(e(this.ctx), this.caster.pos, n, b.bodyRadius))
    }
    a ? this.strike(a.id, a.at) : (o || r >= 1) && this.miss()
  }
  strike(e, t) {
    this.fase = `stuck`, this.tFase = 0;
    let n = this.perfil.golpear(this.ctx, this.caster, this.move, e);
    this.fin = {
      tipo: `golpe`,
      t: this.tiempo,
      golpe: {
        a: e,
        en: t,
        ...n
      }
    }, this.emitirFase(`golpe`, {
      a: e,
      en: t,
      dano: n.out?.dano ?? 0
    })
  }
  miss() {
    this.fin = {
      tipo: `fallo`,
      t: this.tiempo
    }, this.emitirFase(`fallo`), this.perfil.paradaAlFallar ? (this.fase = `stuck`, this.tFase = 0) : this.enterRecover(this.perfil.tiempos.recuperaFallo)
  }
  enterRecover(e) {
    this.fase = `recover`, this.tFase = 0, this.recoverFor = e, dt(this.caster), this.emitirFase(`recover`)
  }
  release() {
    this.released || (this.released = !0, !(this.perfil.terminaSiSeRetira && this.caster.isRetired) && (this.perfil.armadura && this.caster.setArmored(!1), ft(this.caster)))
  }
  steer(e) {
    let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
    this.lastAim = t, this.dir = Pt(this.dir, N(this.caster.pos, t, this.dir), this.perfil.tiempos.giroMax * e), this.caster.faceTowardWorld({
      x: this.caster.x + this.dir.x * 50,
      z: this.caster.z + this.dir.z * 50
    })
  }
  moveCaster(e) {
    this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z)
  }
  emitirFase(e, t = {}) {
    j(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.tiempo,
      ...t
    })
  }
};

function Hr(e, t) {
  return t <= 0 ? +(e >= t) : Math.min(1, Math.max(0, e / t))
}

function alzar(ctx, caster, target, distancia, alto = 34) {
  if (!target || !target.isAlive || target.isRetired || !target.canBeLaunched || target.isArmored) return;
  let vuelo = new Cr(target, d(caster.pos, target.pos, N(caster.pos, target.pos, g(caster.direction)), e(ctx), distancia), alto);
  w(ctx).add({
    update: e => vuelo.update(e),
    destroy: () => vuelo.terminar()
  })
}
typeof window < `u` && (window.__PR_ALZAR = alzar);

// A charge's alPegar (rn.impact) that launches the foe it hurt: how far back and how high
function lanzarAlPegar(distancia, alto) {
  return (ctx, caster, move, target, out) => out && out.dano > 0 && alzar(ctx, caster, target, distancia, alto)
}
var Y = {
  aviso: u.corto,
  primero: 26,
  entre: 21,
  velocidad: 560,
  recupera: .22,
  empuje: 30,
  aturdimiento: .3,
  critico: 1.5,
  espalda: .35,
  contacto: `picado`
};

function Ur(e, t, n, r, i = Y.velocidad) {
  let a = [];
  if (!(n > 0) || !(i > 0)) return a;
  let o = -t.z,
    s = t.x,
    c = 0;
  for (let l = Y.primero; l <= n + 1e-6; l += Y.entre, c++) {
    let n = (c % 2 == 0 ? 1 : -1) * (.15 + r() * .35),
      u = n * 13 * .4;
    a.push({
      d: l,
      pos: {
        x: e.x + t.x * l + o * u,
        z: e.z + t.z * l + s * u
      },
      brota: l / i,
      lado: n
    })
  }
  return a
}

function Wr(e, t, n = Y.velocidad) {
  return !(e > 0) || !(t > 0) ? 0 : Math.min(t, e * n)
}

function Gr(e, t = Y.velocidad) {
  return e > 0 && t > 0 ? e / t : 0
}

function Kr(e, t, n, r, i) {
  let a = i.x - e.x,
    o = i.z - e.z,
    s = a * t.x + o * t.z;
  if (s < 0 || s > n + r) return !1;
  let c = Math.abs(-a * t.z + o * t.x);
  return Math.hypot(s - Math.min(n, s), c) <= r
}

function qr(e, t) {
  let n = Math.hypot(t.x, t.z),
    r = Math.hypot(e.x, e.z);
  return !(n > 0) || !(r > 0) ? !1 : (t.x * e.x + t.z * e.z) / (n * r) >= Y.espalda
}

function Jr(e) {
  return e ? Y.critico : 1
}

function Yr(e, t, n, r, i) {
  if (!n.isAlive || n.isInvulnerable || ze(n)) return 0;
  // One after another, each root lasts 1 s less (4 → 3 → 2 → 1 s; 4 → 2.4 felt odd), instead of the
  // general factors of the other controls. Counts the roots of the last 4 s, the same window they use.
  let c = (n.retornos?.aplicaciones ?? []).filter(e => e.familia === `raiz` && e.fin > n.clock - 4).length,
    a = {
      duracion: Math.max(1, r - c)
    };
  // «Trapped!» banner and combat log line (the root was not noticed). A shorter root (one after
  // another) no longer says «Resisted!»: in the log that read as «Endured the hit»
  return a.duracion > 0 ? (n.enraizar(a.duracion), n.registerControl(`raiz`, a.duracion, t, i), j(e, {
    tipo: `cartel`,
    a: n,
    cual: `atrapado`
  }), a.duracion) : 0
}

function Xr(e, t, n, r, i) {
  let a = n.controlFor(`arrastre`, 1, t, r.moveId),
    o = Math.max(0, x(t.pos, n.pos) - b.bodyRadius * 2),
    s = Math.min(o, i * a.duracion / 1),
    c = k(e, t, n, {
      ...r,
      knockback: s
    }, Dt(t.pos, n.pos));
  return c && !c.bloqueado && c.efectividad > 0 && s > 0 && (n.registerControl(`arrastre`, a.duracion, t, r.moveId), a.reducido && Ae(e, n)), c
}
var X = e => ({
  moveId: e.id,
  poder: e.poder,
  clase: e.clase,
  tipo: e.tipo,
  contacto: `melee`
});

function Z(e, t, n = {}) {
  return {
    tiempos: {
      carga: e.carga,
      giroMax: e.giroMax,
      zancada: e.zancada,
      parada: e.parada,
      recuperaGolpe: e.recuperaGolpe,
      recuperaFallo: e.recuperaFallo
    },
    postura: (t, n, r, i) => Ot(e, t, n, r, i),
    tramo: (t, n, r, i, a, o, s) => St(e, t, n, r, i, a, o, s),
    golpear: t,
    pared: `frena`,
    poseCarga: .1,
    poseZancada: .5,
    caminaAlCargar: !1,
    armadura: !1,
    ...n
  }
}
var Q = e => (t, n, r, i) => ({
    out: k(t, n, i, {
      ...X(r),
      knockback: e.empuje
    }, n.pos)
  }),
  Zr = Z(Et, Q(Et), {
    pared: `recorta`
  }),
  Qr = Z(Nt, Q(Nt), {
    poseZancada: .6
  }),
  $r = Z(wt, Q(wt), {
    poseZancada: .6
  }),
  ei = Z(xt, (e, t, n, r) => ({
    out: k(e, t, r, {
      ...X(n),
      knockback: xt.empuje,
      critico: xe.alto
    }, t.pos)
  }), {
    poseZancada: .6
  }),
  ti = e => (t, n, r, i) => {
    let a = m(r.amedrentar ?? 0, S(t).siguiente);
    return {
      out: k(t, n, i, {
        ...X(r),
        knockback: e.empuje,
        stun: kr(a, b.hitStun)
      }, n.pos),
      retrocede: a
    }
  },
  ni = Z(gt, ti(gt)),
  ri = Z(kt, Q(kt)),
  ii = Z(pt, ti(pt), {
    pared: `recorta`,
    poseZancada: .6
  }),
  ai = Z(mt, Q(mt), {
    pared: `recorta`,
    poseCarga: .2,
    poseZancada: .65
  }),
  oi = Z(bt, Q(bt), {
    poseZancada: .6
  }),
  si = Z(yt, Q(yt)),
  ci = Z(Ct, (e, t, n, r) => {
    let i = qr(N(t.pos, r.pos, g(t.direction)), g(r.direction));
    return {
      out: k(e, t, r, {
        ...X(n),
        knockback: Ct.empuje,
        ...i ? {
          factor: 2
        } : {}
      }, t.pos)
    }
  }, {
    poseZancada: .6
  }),
  li = Z(jt, (e, t, n, r) => {
    let i = r.menores.golpeadoHace(Tt.ventana);
    return {
      out: k(e, t, r, {
        ...X(n),
        knockback: jt.empuje,
        ...i ? {
          factor: Tt.factor
        } : {}
      }, t.pos)
    }
  }, {
    poseZancada: .6
  }),
  ui = Z(_t, (e, t, n, r) => ({
    out: Xr(e, t, r, X(n), ht.arrastre)
  }), {
    paradaAlFallar: !0,
    recuperaTrasParada: e => e?.out && e.out.dano > 0 ? _t.recuperaGolpe : _t.recuperaFallo
  }),
  di = Z(Mt, (e, t, n, r) => {
    let i = k(e, t, r, {
      ...X(n),
      knockback: Mt.empuje
    }, t.pos);
    return i && i.dano > 0 && Yr(e, t, r, ht.raiz, n.id), {
      out: i
    }
  }),
  $ = e => vt[e] ?? {
    alcance: 20,
    radio: 12
  },
  fi = {
    tackle: {
      perfil: Zr,
      ...$(`tackle`)
    },
    strength: {
      perfil: Z(Et, (e, t, n, r) => {
        let i = k(e, t, r, {
          ...X(n),
          knockback: 0
        }, t.pos);
        return i && i.dano > 0 && alzar(e, t, r, 40), {
          out: i
        }
      }, {
        pared: `recorta`
      }),
      alcance: 40,
      radio: 16
    },
    "leech-life": {
      perfil: Z(Et, (e, t, n, r) => {
        let i = k(e, t, r, {
          ...X(n),
          knockback: Et.empuje
        }, t.pos);
        return i && i.dano > 0 && curaMitad(e, t, i.dano, n.drenar || .5, r), {
          out: i
        }
      }, {
        pared: `recorta`
      }),
      alcance: 40,
      radio: 16
    },
    covet: {
      perfil: Zr,
      ...$(`tackle`)
    },
    peck: {
      perfil: Qr,
      ...$(`peck`)
    },
    "vine-whip": {
      perfil: ui,
      ...$(`vine-whip`)
    },
    bind: {
      perfil: di,
      ...$(`bind`)
    },
    "wing-attack": {
      perfil: $r,
      ...$(`wing-attack`)
    },
    "karate-chop": {
      perfil: ei,
      ...$(`karate-chop`)
    },
    astonish: {
      perfil: ni,
      ...$(`astonish`)
    },
    pursuit: {
      perfil: ci,
      ...$(`pursuit`)
    },
    pound: {
      perfil: ri,
      ...$(`pound`)
    },
    stomp: {
      perfil: ii,
      ...$(`stomp`)
    },
    slam: {
      perfil: ai,
      ...$(`slam`)
    },
    "horn-attack": {
      perfil: oi,
      ...$(`horn-attack`)
    },
    rage: {
      perfil: si,
      ...$(`rage`)
    },
    assurance: {
      perfil: li,
      ...$(`assurance`)
    }
  },
  pi = {
    tiempos: {
      carga: W.carga,
      giroMax: W.giroMax,
      zancada: W.estocada,
      parada: W.clavada,
      recuperaGolpe: W.recuperaGolpe,
      recuperaFallo: W.recuperaFallo
    },
    postura: ar,
    tramo: sr,
    golpear(e, t, n, r) {
      let i = k(e, t, r, {
        moveId: n.id,
        poder: n.poder,
        clase: n.clase,
        tipo: n.tipo,
        contacto: `melee`,
        knockback: W.empuje
      }, t.pos);
      return i && i.dano > 0 && m(n.envenenar ?? 0, S(e).siguiente) && Be(e, r), {
        out: i
      }
    },
    pared: `frena`,
    poseCarga: .05,
    poseZancada: .45,
    caminaAlCargar: !0,
    armadura: !0
  },
  mi = {
    tiempos: {
      carga: J.carga,
      giroMax: J.giroMax,
      zancada: J.tajo,
      parada: J.parada,
      recuperaGolpe: J.recuperaGolpe,
      recuperaFallo: J.recuperaFallo
    },
    postura: Lr,
    tramo: zr,
    golpear(e, t, n, r) {
      return {
        out: k(e, t, r, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `melee`,
          knockback: J.empuje
        }, t.pos)
      }
    },
    pared: `frena`,
    poseCarga: .05,
    poseZancada: .5,
    caminaAlCargar: !0,
    armadura: !0
  },
  hi = {
    tiempos: {
      carga: G.carga,
      giroMax: G.giroMax,
      zancada: G.embestida,
      parada: G.parada,
      recuperaGolpe: G.recuperaGolpe,
      recuperaFallo: G.recuperaFallo
    },
    postura: Tr,
    tramo: Dr,
    golpear(e, t, n, r) {
      let i = m(n.amedrentar ?? 0, S(e).siguiente);
      return {
        out: k(e, t, r, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `melee`,
          knockback: G.empuje,
          stun: kr(i, b.hitStun)
        }, t.pos),
        retrocede: i
      }
    },
    pared: `recorta`,
    poseCarga: .15,
    poseZancada: .55,
    caminaAlCargar: !1,
    armadura: !1
  },
  gi = {
    tiempos: {
      carga: K.carga,
      giroMax: K.giroMax,
      zancada: K.latigazo,
      parada: Ar,
      recuperaGolpe: K.recuperaGolpe,
      recuperaFallo: K.recuperaFallo
    },
    postura: Nr,
    tramo: Fr,
    golpear(e, t, n, r) {
      let i = k(e, t, r, {
        moveId: n.id,
        poder: n.poder,
        clase: n.clase,
        tipo: n.tipo,
        contacto: `melee`,
        knockback: K.empuje,
        stun: K.aturdimiento
      }, t.pos);
      i && !i.fallo && !i.bloqueado && i.efectividad !== 0 && window.__PR_PASIVAS_COMBATE?.robarPorAtaque?.(e, t, r, n.id);
      return i && i.dano > 0 && m(n.paralizar ?? 0, S(e).siguiente) && ct(e, r), {
        out: i
      }
    },
    pared: `frena`,
    poseCarga: .05,
    poseZancada: .5,
    caminaAlCargar: !0,
    armadura: !1,
    paradaAlFallar: !0,
    recuperaTrasParada: e => e?.out && e.out.dano > 0 ? K.recuperaGolpe : K.recuperaFallo,
    terminaSiSeRetira: !0
  },
  _i = {
    "poison-jab": {
      perfil: pi,
      alcance: 58,
      radio: 16
    },
    "x-scissor": {
      perfil: mi,
      alcance: 44,
      radio: 26
    },
    headbutt: {
      perfil: hi,
      alcance: 20,
      radio: 16
    },
    "zen-headbutt": {
      perfil: hi,
      alcance: 20,
      radio: 16
    },
    lick: {
      perfil: gi,
      alcance: 58,
      radio: 16
    },
    ...fi
  };

function vi(e, t, n, r) {
  let i = _i[n.id];
  if (!i) throw Error(window.PR_CONSOLA.texto(`noEsEstocadaRegla`, [n.id]));
  return new Vr(e, t, n, r, i.perfil, n.alcance ?? i.alcance, n.radio ?? i.radio)
}
var yi = .28;

function bi(t, n, r, i) {
  if (!r.velocidad) return i;
  let a = b.aimAssistRadius,
    o = Ee(t, n).find(e => x(i, e.pos) <= a);
  if (!o) return i;
  let s = {
      x: o.x + o.vel.x * yi,
      z: o.z + o.vel.z * yi
    },
    c = ie(n.pos, s, o.vel, r.velocidad);
  return h(e(t), c)
}

function xi(e, t) {
  return N(e.caster.pos, bi(e.ctx, e.caster, e.move, e.cursor), t)
}

function Si(e, t) {
  return Ee(e, t).map(e => e.pos)
}

function Ci(t, n, r, i) {
  return At(e(t), n.pos, r, Si(t, n), i, b.aimAssistRadius)
}

function wi(e, t, n) {
  return e + n / Math.max(1, t)
}
var Ti = (e, t) => t.alcance ?? e.alcancePorDefecto;

function Ei(e) {
  return {
    wants: (t, {
      d: n,
      player: r
    }) => n <= e.frente(Ti(e, t)) * (e.margenBot ?? 1) + b.bodyRadius + te(r)
  }
}
var Di = {
    alcancePorDefecto: 58,
    radioPorDefecto: 16,
    frente: or,
    paso: W.paso,
    alcanza: cr
  },
  Oi = (e, t, n, r, i) => {
    let a = Fn(e, t, n, r);
    return i?.(a), w(e).add(a), !0
  },
  ki = (e, t, n, r, i) => {
    let a = new nr(e, t, n, r);
    return i?.(a), w(e).add(a), !0
  },
  Ai = (e, t, n, r, i) => {
    let a = vi(e, t, n, r);
    return i?.(a), w(e).add(a), !0
  };

function ji(e = {}) {
  return (t, n, r, i, a) => {
    let o = new xr(t, n, r, i, e);
    return a?.(o), w(t).add(o), !0
  }
}

function Mi(e) {
  return (t, n, r, i, a) => {
    let o = new dr(t, n, r, bi(t, n, r, i), e);
    return a?.(o), w(t).add(o), !0
  }
}
var Ni = (e, t) => t.encoge ? !window.__PR_SECRETOS?.minimizado?.(null, e) : t.enfocar ? !e.menores.enfocado : zt(t => e.stageOf(t), t.subir ?? []);

function Pi(e, t, n, r) {
  if (!Ni(t, n)) return r?.enElTope(), !1;
  let i = new Xt(e, t, n);
  return r?.ver(i), w(e).add(i), !0
}
var Fi = (e, t, n, r, i) => {
    let a = new Rn(e, t, n, r);
    return i?.(a), w(e).add(a), !0
  },
  Ii = (e, t, n, r, i) => {
    let a = new Bn(e, t, n);
    return i?.(a), w(e).add(a), !0
  },
  Li = (e, t, n, r, i) => {
    let a = new wr(e, t, n, r);
    return i?.(a), w(e).add(a), !0
  },
  Ri = (e, t, n, r, i) => {
    let a = new ir(e, t, n, _e(n.id));
    return i?.(a), w(e).add(a), !0
  };

function zi(e, t) {
  return {
    cast: (e, t, n, r) => Oi(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= M(e) * .85,
      lead: (n, r) => wi(e, n.velocidad ?? t, r)
    }
  }
}
var Bi = {
  wants: (e, {
    d: t,
    player: n
  }) => t <= M(e) + b.bodyRadius * 2 + te(n)
};

function Vi(e = {}) {
  let t = ji(e);
  return {
    cast: (e, n, r, i) => t(e, n, r, i),
    bot: Bi
  }
}
var Hi = {
  wants: (e, {
    d: t,
    self: n,
    player: r
  }) => t <= M(e) * .75 && !le(e.clase, n.isTaunted) && je(e.id) && fe(e.id, {
    isBadlyPoisoned: r.isBadlyPoisoned,
    isParalyzed: r.isParalyzed,
    isBurned: r.isBurned,
    isTaunted: r.isTaunted,
    isAsleep: r.isAsleep,
    tipos: r.tipos,
    estado: r.estado,
    usaEstados: r.moves.some(e => e.clase === `estado`),
    isConfused: r.isConfused,
    isPoisoned: r.isPoisoned,
    ultimoUsado: r.menores.ultimoUsado,
    anulado: r.menores.anulado !== null,
    ceguera: r.menores.ceguera
  })
};

function Ui(e) {
  let t = Mi(e);
  return {
    cast: (e, n, r, i) => t(e, n, r, i),
    bot: Hi
  }
}
var Wi = {
    cast: (e, t, n) => Pi(e, t, n),
    bot: {
      wants: (e, {
        d: t,
        self: n
      }) => e.encoge ? t >= Bt.distanciaMinima && !window.__PR_SECRETOS?.minimizado?.(null, n) : e.enfocar ? t >= Bt.distanciaMinima && !n.menores.enfocado : Vt(t, e => n.stageOf(e), e.subir ?? [])
    }
  },
  Gi = {
    cast: (e, t, n, r) => Fi(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        self: r,
        player: n
      }) => n.isAttacking && be(e.id) && t <= Pe[e.id].radio * fanScale(r, e) * .85
    }
  },
  Ki = {
    cast: (e, t, n, r) => Ii(e, t, n, r)
  },
  qi = {
    cast: (e, t, n, r) => Li(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= (e.radio ?? v.radio) * .8
    }
  },
  Ji = {
    cast: (e, t, n, r) => Ri(e, t, n, r),
    bot: {
      // Already aiming it (aiming), it casts it even if its ally has just put one: it would stay there waiting
      wants: (e, {
        ctx,
        d: t,
        self: n,
        rango: r,
        aiming
      }) => t <= r * 1.3 && !pe(oe(), n, _e(e.id), aiming ? void 0 : ctx)
    }
  };
export {
  Er as $, vi as A, nn as At, J as B, qi as C, ln as Ct, yi as D, fn as Dt, Ei as E, sn as Et, Wt as Ft, Ar as G, Lr as H, Wr as I, qt as It, Pr as J, K, Ur as L, qr as M, I as Mt, Gr as N, Zt as Nt, xi as O, cn as Ot, Kr as P, Ht as Pt, G as Q, Vr as R, Si as S, R as St, Ni as T, un as Tt, Br as U, Rr as V, zr as W, Nr as X, Ir as Y, jr as Z, Li as _, V as _t, zi as a, _r as at, Ji as b, on as bt, Ui as c, sr as ct, Fi as d, Yn as dt, kr as et, Ii as f, qn as ft, ji as g, zn as gt, Ri as h, H as ht, Ti as i, Cr as it, Y as j, L as jt, bi as k, rn as kt, Ci as l, rr as lt, ki as m, Un as mt, Di as n, Tr as nt, Gi as o, W as ot, Mi as p, Hn as pt, q, wi as r, Dr as rt, Ki as s, ar as st, Bi as t, Or as tt, Oi as u, U as ut, Pi as v, On as vt, Wi as w, dn as wt, Vi as x, z as xt, Ai as y, B as yt, Hr as z, alzar, Xt as prSubida, Bt as prSubidaBot, zt as prAlgoSube, fr as prCaminaCargando
};
