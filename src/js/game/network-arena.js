import {
  D as e
} from "/js/engine/canvas-pool.js";
import {
  H as t,
  W as n,
  Z as r,
  c as i,
  mt as esperarMusicaDePelea,
  o as a,
  z as o
} from "/js/game/trainers.js";
import {
  Ct as s,
  S as c,
  a as l,
  c as u,
  d,
  f,
  i as p,
  l as m,
  n as h,
  o as g,
  p as _,
  s as ee,
  t as te,
  u as ne,
  wt as re
} from "/js/game/end-summary.js";
import {
  $a as ie,
  Bi as ae,
  Ii as v,
  Ja as oe,
  Na as se,
  Qa as ce,
  Ua as y,
  _o as b,
  ea as le,
  no as ue,
  oo as de,
  so as fe,
  ta as pe,
  uo as x,
  xo as S
} from "/js/rules/regions.js";
import {
  v as me
} from "/js/game/catalog.js";
import {
  r as he
} from "/js/game/manifest.js";
import {
  $ as ge,
  Bt as _e,
  Gt as ve,
  H as ye,
  Ht as be,
  Kt as xe,
  U as Se,
  V as C,
  Vt as Ce,
  bt as w,
  et as we,
  m as Te,
  ot as T,
  z as Ee
} from "/js/game/hud-stages.js";
import {
  n as De
} from "/js/game/team.js";
import {
  o as Oe,
  s as ke
} from "/js/game/life.js";
import {
  $t as Ae,
  Ct as je,
  Mt as Me,
  Pt as Ne,
  Qt as Pe,
  Xt as Fe,
  Yt as Ie,
  Zt as Le,
  _t as Re,
  jt as ze,
  vt as Be,
  yt as E
} from "/js/game/curves.js";
import {
  l as Ve,
  s as D
} from "/js/engine/filter.js";
import {
  C as He,
  E as Ue,
  S as We,
  T as Ge,
  b as Ke,
  d as qe,
  f as Je,
  h as Ye,
  i as O,
  l as Xe,
  m as Ze,
  p as Qe,
  s as $e,
  u as et,
  v as k,
  w as tt,
  x as nt
} from "/js/game/battle-scene.js";
import {
  t as rt
} from "/js/game/textures.js";
import {
  A as it,
  B as at,
  C as ot,
  E as st,
  F as ct,
  G as lt,
  H as ut,
  K as dt,
  N as ft,
  R as pt,
  T as mt,
  U as ht,
  V as gt,
  W as _t,
  a as vt,
  d as yt,
  g as bt,
  i as xt,
  j as St,
  k as Ct,
  l as wt,
  m as Tt,
  n as Et,
  o as Dt,
  r as Ot,
  s as kt,
  t as At,
  w as jt,
  x as Mt,
  z as Nt
} from "/js/game/tracking.js";
import {
  Dt as Pt,
  Ft,
  It,
  Pt as Lt,
  Rt,
  at as zt,
  ot as Bt,
  st as Vt,
  t as Ht,
  ut as Ut,
  vt as Wt,
  yt as Gt,
  zt as Kt
} from "/js/game/index.js";
import {
  t as qt
} from "/js/game/charge-aura.js";
import {
  a as Jt,
  c as Yt,
  i as Xt,
  n as Zt,
  o as Qt,
  r as $t,
  s as en,
  t as tn
} from "/js/game/network-arena-pieces.js";
import {
  t as nn
} from "/js/game/psychic-shared.js";
import {
  t as rn
} from "/js/game/network-battle-scene.js";
var an = .12,
  on = 4;

function sn(e, t, n) {
  let r = t - e;
  for (; r > Math.PI;) r -= 2 * Math.PI;
  for (; r < -Math.PI;) r += 2 * Math.PI;
  return e + r * n
}
var cn = (e, t) => e.slot === t.slot && e.key === t.key,
  ln = class {
    cuadros = [];
    get ultimo() {
      return this.cuadros[this.cuadros.length - 1]
    }
    get cantidad() {
      return this.cuadros.length
    }
    sumar(e) {
      let t = this.ultimo;
      t && e.tick <= t.tick || (this.cuadros = [...this.cuadros.slice(-59), e])
    }
    vaciar() {
      this.cuadros = []
    }
    jugadores() {
      let e = new Set;
      for (let t of this.cuadros)
        for (let n of t.actores.keys()) e.add(n);
      return [...e]
    }
    en(e, t) {
      let n = this.cuadros;
      if (n.length === 0) return {
        actor: null,
        extrapolado: !1
      };
      let r = n[0];
      if (t <= r.tick) return {
        actor: r.actores.get(e) ?? null,
        extrapolado: !1
      };
      let i = 0,
        a = n.length - 1;
      for (; i < a;) {
        let e = i + a + 1 >> 1;
        n[e].tick <= t ? i = e : a = e - 1
      }
      let o = n[i],
        s = n[i + 1],
        c = o.actores.get(e) ?? null;
      if (s) {
        let n = s.actores.get(e) ?? null;
        return !c || !n || !cn(c, n) ? {
          actor: c,
          extrapolado: !1
        } : {
          actor: un(c, n, (t - o.tick) / (s.tick - o.tick)),
          extrapolado: !1
        }
      }
      let l = n[i - 1],
        u = l?.actores.get(e) ?? null;
      return !c || !u || !l || !cn(c, u) ? {
        actor: c,
        extrapolado: !1
      } : {
        actor: {
          ...un(u, c, 1 + Math.min(t - o.tick, 15) / (o.tick - l.tick)),
          mira: c.mira
        },
        extrapolado: t > o.tick
      }
    }
  };

function un(e, t, n) {
  return {
    ...t,
    pos: {
      x: e.pos.x + (t.pos.x - e.pos.x) * n,
      z: e.pos.z + (t.pos.z - e.pos.z) * n
    },
    mira: sn(e.mira, t.mira, Math.min(1, n)),
    estados: n < .5 ? e.estados : t.estados,
    vida: n < .5 ? e.vida : t.vida,
    altura: e.altura === void 0 || t.altura === void 0 ? t.altura : e.altura + (t.altura - e.altura) * Math.min(1, n),
    plano: n < .5 ? e.plano : t.plano,
    etapas: n < .5 ? e.etapas : t.etapas,
    mofa: n < .5 ? e.mofa : t.mofa
  }
}
var dn = class {
  previo = new Map;
  aplicar(e, t, n, r) {
    let i = this.previo.get(e),
      a = i !== void 0 && i.slot === t.slot && i.key === t.key,
      o = a ? i.desvio : {
        x: 0,
        z: 0
      };
    if (a && i.extrapolado && !n) {
      let e = {
          x: i.pos.x + i.paso.x + i.desvio.x - t.pos.x,
          z: i.pos.z + i.paso.z + i.desvio.z - t.pos.z
        },
        n = Math.hypot(e.x, e.z);
      o = n > 120 || n < on ? {
        x: 0,
        z: 0
      } : e
    }
    let s = Math.exp(-Math.max(0, r) / an * 3);
    o = Math.hypot(o.x, o.z) < .05 ? {
      x: 0,
      z: 0
    } : {
      x: o.x * s,
      z: o.z * s
    };
    let c = a ? {
      x: t.pos.x - i.pos.x,
      z: t.pos.z - i.pos.z
    } : {
      x: 0,
      z: 0
    };
    return this.previo.set(e, {
      pos: t.pos,
      paso: c,
      slot: t.slot,
      key: t.key,
      extrapolado: n,
      desvio: o
    }), {
      x: t.pos.x + o.x,
      z: t.pos.z + o.z
    }
  }
  olvidar(e) {
    this.previo.delete(e)
  }
};

function fn(e, t) {
  let n = t != null && t.slot === e.slot && t.key === e.key;
  return {
    slot: e.slot,
    key: e.key,
    pos: {
      x: e.pos.x,
      z: e.pos.z
    },
    mira: n ? t.mira : 0,
    estados: [],
    vida: n ? t.vida : 1,
    silueta: !0
  }
}

function A(e, t) {
  return {
    slot: e.slot,
    key: e.key,
    pos: {
      x: e.pos.x,
      z: e.pos.z
    },
    mira: e.mira,
    estados: e.estados,
    vida: t,
    ...e.altura === void 0 ? {} : {
      altura: e.altura
    },
    ...e.plano ? {
      plano: e.plano
    } : {},
    ...e.etapas ? {
      etapas: e.etapas
    } : {},
    ...e.mofa ? {
      mofa: e.mofa
    } : {},
    ...e.apunta ? {
      apunta: e.apunta
    } : {}
  }
}

function pn(e) {
  let t = Math.hypot(e.x, e.z);
  return t > 1 ? {
    x: e.x / t,
    z: e.z / t
  } : {
    x: e.x,
    z: e.z
  }
}
var j = {
    x: 0,
    z: 0
  },
  M = {
    vel: j,
    cerco: 0,
    baldosa: Ie,
    cinta: !1
  };

function mn(e) {
  return {
    id: `estadio`,
    halfWidth: e.halfWidth,
    depth: e.depth,
    superficie: `normal`,
    obstaculos: []
  }
}
var hn = {
    umbral: 1.5,
    salto: 96,
    ritmo: 10,
    topePorSegundo: 240
  },
  gn = .02,
  _n = 120,
  vn = class {
    pos;
    anterior;
    arrastre = M;
    arrastreConfirmado = M;
    ultimoTick;
    ultimaFraccion = 1;
    pendientes = [];
    correccion = {
      x: 0,
      z: 0
    };
    op;
    mapa;
    clave;
    constructor(e, t, n, r = ``) {
      this.op = e, this.mapa = e.mapa ?? mn(e.cancha), this.clave = r, this.pos = y(this.mapa, t), this.anterior = this.pos, this.ultimoTick = n
    }
    // Same floor rule as the battle (clima.js flota: hovering sprite, Gravity), so the prediction does not get corrected
    get porArriba() {
      let C = window.__PR_CLIMA;
      return C?.flota ? (this.mapa.abismo === !0 || this.mapa.volantesSobreHoyos === !0) && C.flota({
        key: this.clave,
        tipos: [],
        pasiva: null
      }) : fe(this.mapa, this.clave)
    }
    get tick() {
      return this.ultimoTick
    }
    get posicion() {
      return this.pos
    }
    get pendientesCount() {
      return this.pendientes.length
    }
    reiniciar(e, t) {
      this.pos = y(this.mapa, e), this.anterior = this.pos, this.arrastre = M, this.arrastreConfirmado = M, this.ultimoTick = t, this.pendientes = [], this.correccion = {
        x: 0,
        z: 0
      }
    }
    pasoDe(e, t, n, r) {
      let i = 1 / this.op.hz,
        a = pn(n.mover),
        o = (a.x !== 0 || a.z !== 0) && n.velocidad > 0 && !t.cinta,
        s = this.mapa.obstaculos.length > 0,
        c = o && s ? n.velocidad * oe(this.mapa, e) : n.velocidad,
        l = this.caminar(e, t.vel, o ? {
          x: a.x * c,
          z: a.z * c
        } : null, !!n.empuje, i),
        u = l.pos,
        d = l.vel;
      this.mapa.viento && (u = ze(this.mapa, Ne(r / this.op.hz, Me(this.mapa)), u, x.bodyRadius, i, this.porArriba));
      let f = t.cerco,
        p = t.baldosa,
        m = !1;
      if (s) {
        let e = !n.empuje,
          t = Le(this.mapa, f, u, x.bodyRadius, i, e);
        f = t.gracia, t.empuje && (u = t.empuje);
        let r = Fe(this.mapa, p, u, x.bodyRadius, i, e && n.velocidad > 0);
        p = r.estado, r.destino && (u = r.destino);
        let a = Pe(this.mapa, u, x.bodyRadius, i, !0);
        m = a !== null, a && (u = a)
      }
      return n.empuje && (u = y(this.mapa, {
        x: u.x + n.empuje.x,
        z: u.z + n.empuje.z
      })), {
        pos: u,
        arrastre: {
          vel: d,
          cerco: f,
          baldosa: p,
          cinta: m
        }
      }
    }
    caminar(e, t, n, r, i) {
      let a = {
        sobreHoyos: this.porArriba
      };
      if (this.mapa.superficie !== `hielo`) return n ? {
        pos: ue(this.mapa, e, {
          x: e.x + n.x * i,
          z: e.z + n.z * i
        }, x.bodyRadius, a),
        vel: t
      } : {
        pos: e,
        vel: t
      };
      if (r && !n) return {
        pos: e,
        vel: j
      };
      let o = Ae(t, n ?? j, (n ? x.hielo.aceleracion : x.hielo.frenado) * i);
      if (o.x === 0 && o.z === 0) return {
        pos: e,
        vel: o
      };
      let s = ue(this.mapa, e, {
        x: e.x + o.x * i,
        z: e.z + o.z * i
      }, x.bodyRadius, a);
      return {
        pos: s,
        vel: {
          x: (s.x - e.x) / i,
          z: (s.z - e.z) / i
        }
      }
    }
    caminado(e, t) {
      return this.pasoDe(this.pos, this.arrastre, {
        mover: e,
        velocidad: t
      }, this.ultimoTick + 1).pos
    }
    paso(e, t, n, r) {
      if (e <= this.ultimoTick) return;
      this.anterior = this.pos;
      let i = r ? {
          mover: t,
          velocidad: n,
          empuje: r
        } : {
          mover: t,
          velocidad: n
        },
        a = this.pasoDe(this.pos, this.arrastre, i, e);
      this.pos = a.pos, this.arrastre = a.arrastre, this.ultimoTick = e, this.pendientes.push({
        ...i,
        tick: e,
        arrastre: a.arrastre
      }), this.pendientes.length > _n && (this.pendientes = this.pendientes.slice(-120))
    }
    reconciliar(e, t) {
      let n = this.dibujo(this.ultimaFraccion);
      this.arrastreConfirmado = this.pendientes.filter(t => t.tick <= e).at(-1)?.arrastre ?? this.arrastreConfirmado;
      let r = y(this.mapa, t),
        i = this.arrastreConfirmado,
        a = r;
      this.pendientes = this.pendientes.filter(t => t.tick > e).map(e => {
        a = r;
        let t = this.pasoDe(r, i, e, e.tick);
        return r = t.pos, i = t.arrastre, {
          ...e,
          arrastre: t.arrastre
        }
      }), this.pos = r, this.arrastre = i, this.anterior = a, e > this.ultimoTick && (this.ultimoTick = e), this.correccion = {
        x: 0,
        z: 0
      };
      let o = this.dibujo(this.ultimaFraccion),
        s = Math.hypot(n.x - o.x, n.z - o.z);
      return s <= this.op.umbral || s > this.op.salto ? {
        error: s,
        tipo: s > this.op.salto ? `salto` : s > gn ? `directa` : `nada`
      } : (this.correccion = {
        x: n.x - o.x,
        z: n.z - o.z
      }, {
        error: s,
        tipo: `suave`
      })
    }
    decaer(e) {
      let t = Math.hypot(this.correccion.x, this.correccion.z);
      if (t < 1e-4) {
        this.correccion = {
          x: 0,
          z: 0
        };
        return
      }
      let n = (t - Math.min(t * (1 - Math.exp(-this.op.ritmo * e)), this.op.topePorSegundo * e)) / t;
      this.correccion = {
        x: this.correccion.x * n,
        z: this.correccion.z * n
      }
    }
    dibujo(e) {
      return {
        x: this.anterior.x + (this.pos.x - this.anterior.x) * e + this.correccion.x,
        z: this.anterior.z + (this.pos.z - this.anterior.z) * e + this.correccion.z
      }
    }
    vista(e) {
      this.ultimaFraccion = Math.max(0, Math.min(1, e));
      let t = this.dibujo(this.ultimaFraccion);
      return y(this.mapa, t)
    }
  },
  yn = [25, 50, 75, 100, 150],
  bn = 128;

function xn(e, t) {
  return e.e === `pego` ? e.a === t ? `recibido` : e.jugadorId === t ? `dado` : `ajeno` : null
}

function N(e, t) {
  if (e.length === 0) return null;
  let n = [...e].sort((e, t) => e - t);
  return n[Math.min(n.length - 1, Math.floor((n.length - 1) * t))]
}
var Sn = class {
  hist = {
    recibido: new Uint32Array(6),
    dado: new Uint32Array(6),
    ajeno: new Uint32Array(6)
  };
  porTick = {
    recibido: [],
    dado: [],
    ajeno: []
  };
  porLlegada = {
    recibido: [],
    dado: [],
    ajeno: []
  };
  cuenta = {
    recibido: 0,
    dado: 0,
    ajeno: 0
  };
  anotar(e, t, n) {
    if (this.cuenta[e]++, Cn(this.porLlegada[e], Math.max(0, t)), n === null || !Number.isFinite(n)) return;
    let r = Math.max(0, n),
      i = 0;
    for (; i < yn.length && r >= yn[i];) i++;
    this.hist[e][i]++, Cn(this.porTick[e], r)
  }
  histograma(e) {
    return this.hist[e]
  }
  resumen(e) {
    let t = this.porTick[e],
      n = this.porLlegada[e];
    return {
      n: this.cuenta[e],
      tickMediana: P(N(t, .5)),
      tickP95: P(N(t, .95)),
      llegadaMediana: P(N(n, .5)),
      llegadaMaxima: n.length === 0 ? null : Math.round(Math.max(...n))
    }
  }
};

function Cn(e, t) {
  e.length >= bn && e.shift(), e.push(t)
}
var P = e => e === null ? null : Math.round(e),
  F = (e, t) => e * t / 1e3,
  wn = class {
    v = null;
    ultimoMs = 0;
    hz;
    warp;
    salto;
    soloAdelante;
    constructor(e, t = .05, n = 10, r = !1) {
      this.hz = e, this.warp = t, this.salto = n, this.soloAdelante = r
    }
    get valor() {
      return this.v
    }
    avanzar(e, t) {
      if (this.v === null) return this.v = t, this.ultimoMs = e, t;
      let n = Math.max(0, F(e - this.ultimoMs, this.hz));
      this.ultimoMs = e;
      let r = this.v + n,
        i = t - r;
      return this.v = i > this.salto || i < -this.salto && !this.soloAdelante ? t : r + Math.max(-this.warp * n, Math.min(this.warp * n, i)), this.v
    }
    reiniciar() {
      this.v = null
    }
  },
  Tn = 16,
  En = 1e6,
  Dn = class {
    corrimiento = null;
    muestras = [];
    enVuelo = new Map;
    proximoN = 0;
    ultimoPing = -1 / 0;
    rttSuave = null;
    rttDelUltimo = null;
    pongsRecibidos = 0;
    hz;
    pingCadaMs;
    constructor(e, t = 1e3) {
      this.hz = e, this.pingCadaMs = t
    }
    anclar(e, t) {
      this.corrimiento === null && (this.corrimiento = e - F(t, this.hz))
    }
    pingQueToca(e) {
      if (e - this.ultimoPing < this.pingCadaMs) return null;
      this.ultimoPing = e;
      let t = this.proximoN;
      if (this.proximoN = (this.proximoN + 1) % En, this.enVuelo.set(t, e), this.enVuelo.size > Tn) {
        let e = this.enVuelo.keys().next().value;
        e !== void 0 && this.enVuelo.delete(e)
      }
      return t
    }
    alPong(e, t, n) {
      let r = this.enVuelo.get(e);
      if (r === void 0) return;
      this.enVuelo.delete(e);
      let i = Math.max(0, n - r);
      this.rttDelUltimo = i, this.pongsRecibidos++;
      let a = t + .5 + F(i / 2, this.hz) - F(n, this.hz);
      this.muestras = [...this.muestras.slice(-7), {
        rtt: i,
        corrimiento: a
      }], this.rttSuave = this.rttSuave === null ? i : this.rttSuave + (i - this.rttSuave) * .25;
      let o = this.muestras.reduce((e, t) => t.rtt < e.rtt ? t : e);
      this.corrimiento = o.corrimiento
    }
    alSnapshot(e, t) {
      let n = e - F(t, this.hz);
      (this.corrimiento === null || this.corrimiento < n) && (this.corrimiento = n)
    }
    tick(e) {
      return this.corrimiento === null ? null : F(e, this.hz) + this.corrimiento
    }
    get rtt() {
      return this.rttSuave
    }
    get rttMediano() {
      if (this.muestras.length === 0) return null;
      let e = this.muestras.map(e => e.rtt).sort((e, t) => e - t);
      return e[Math.floor((e.length - 1) / 2)]
    }
    get rttUltimo() {
      return this.rttDelUltimo
    }
    get pongs() {
      return this.pongsRecibidos
    }
    get rttMinimo() {
      return this.muestras.length === 0 ? null : Math.min(...this.muestras.map(e => e.rtt))
    }
  };

function On(e) {
  let t = e.cooldown ?? x.dash.cooldown;
  return e.pedidaSinMandar ? t : e.mandadaEn !== null && (e.snap === null || e.snap.ack < e.mandadaEn) ? Math.max(0, t - Math.max(0, e.ahora - (e.mandadaEn ?? e.ahora)) / e.hz) : e.snap ? Math.max(0, e.snap.decimas / 10 - Math.max(0, e.ahora - e.snap.tick) / e.hz) : 0
}
var kn = new Set([`aviso`, `lanzo`, `fase`]),
  I = 256,
  An = class {
    colaPropia = [];
    colaAjena = [];
    vida = [];
    get vidaAdelantada() {
      return this.vida
    }
    adelantarVida(e, t) {
      this.vida = [...this.vida.slice(-31), {
        tick: e,
        cambio: t
      }]
    }
    alLlegarSnapshot(e) {
      this.vida.length > 0 && (this.vida = this.vida.filter(t => t.tick > e))
    }
    olvidarVida() {
      this.vida = []
    }
    encolar(e, t, n) {
      e.e === `fin` ? this.colaPropia.push({
        e,
        ms: t
      }) : (e.jugadorId === n || e.e === `pego` && e.a === n || kn.has(e.e) ? this.colaPropia.push({
        e,
        ms: t
      }) : (this.colaAjena.push({
        e,
        ms: t
      }), this.colaAjena.length > I && this.colaPropia.push(...this.colaAjena.splice(0, this.colaAjena.length - I))), this.colaPropia.length > I && (this.colaPropia = this.colaPropia.slice(-256)))
    }
    alVolverDeLaPestana() {
      this.colaPropia = this.colaPropia.filter(e => e.e.e === `fin`), this.colaAjena = []
    }
    tomar(e) {
      let t = this.colaPropia;
      this.colaPropia = [];
      let n = this.colaAjena.filter(t => t.e.tick <= e);
      return n.length > 0 && (this.colaAjena = this.colaAjena.filter(t => t.e.tick > e)), [...t, ...n]
    }
  },
  jn = e => Math.max(1, Math.round(x.dash.duration * e)),
  Mn = class {
    hz;
    pedida = null;
    zancada = null;
    mandadaEn = null;
    constructor(e) {
      this.hz = e
    }
    get mandada() {
      return this.mandadaEn
    }
    pedir(e, t) {
      this.pedida = t ? e : null
    }
    olvidar() {
      this.pedida = null, this.zancada = null, this.mandadaEn = null
    }
    mandar(e, t) {
      t && (this.mandadaEn = e)
    }
    empezar(e, t) {
      let n = this.pedida;
      if (this.pedida = null, !n) return;
      let r = t(n);
      r && (this.zancada = {
        inicio: e,
        vector: r
      })
    }
    tramo(e, t) {
      let n = this.zancada;
      if (!n) return {
        velocidad: t
      };
      let r = e - n.inicio,
        i = jn(this.hz);
      if (r < 0 || r >= i) return r >= i && (this.zancada = null), {
        velocidad: t
      };
      let a = We((r + 1) / i) - We(r / i);
      return {
        velocidad: r === 0 ? t : 0,
        empuje: {
          x: n.vector.x * a,
          z: n.vector.z * a
        }
      }
    }
  },
  Nn = 250,
  Pn = 2e3,
  Fn = .05,
  In = 5e3,
  Ln = 1e4,
  Rn = 4e4,
  zn = 10,
  Bn = class {
    ticks;
    faltas = [];
    ultimaFalta;
    ultimaBajada = -1 / 0;
    ultimoCambio;
    calmaQueBaja = In;
    cadencia = 1 / 0;
    holguras = [];
    constructor(e, t) {
      this.ticks = e, this.ultimaFalta = t, this.ultimoCambio = t
    }
    get valor() {
      return this.ticks
    }
    alSnapshot(e) {
      this.cadencia = Math.min(this.cadencia, e)
    }
    cuadro(e, t) {
      let n = t < -.5;
      n && (this.ultimaFalta = e), this.anotarHolgura(e, t), this.faltas = [...this.faltas.filter(t => e - t.ms <= Pn), {
        ms: e,
        falta: n
      }], this.faltas.filter(e => e.falta).length / this.faltas.length > Fn && this.faltas.length >= zn && this.ticks < 4 ? this.subir(e) : this.puedeBajar(e) && this.bajar(e)
    }
    subir(e) {
      this.ticks++, this.faltas = [], this.holguras = [], this.calmaQueBaja = e - this.ultimaBajada < Ln ? Math.min(Rn, this.calmaQueBaja * 2) : In, this.ultimoCambio = e
    }
    bajar(e) {
      this.ticks--, this.holguras = [], this.ultimaFalta = e, this.ultimaBajada = e, this.ultimoCambio = e
    }
    puedeBajar(e) {
      if (this.ticks <= Math.max(1, Math.min(this.cadencia, 2))) return !1;
      let t = this.calmaQueBaja;
      return e - this.ultimaFalta < t || e - this.ultimoCambio < t ? !1 : this.ticks > 2 || this.holguras.reduce((e, t) => Math.min(e, t.min), 1 / 0) >= .75
    }
    anotarHolgura(e, t) {
      let n = e - this.calmaQueBaja,
        r = this.holguras[0] && this.holguras[0].ms < n ? this.holguras.filter(e => e.ms >= n) : this.holguras,
        i = r[r.length - 1];
      this.holguras = i && e - i.ms < Nn ? [...r.slice(0, -1), {
        ms: i.ms,
        min: Math.min(i.min, t)
      }] : [...r, {
        ms: e,
        min: t
      }]
    }
  },
  Vn = `#doble`,
  L = e => `${e}${Vn}`,
  R = e => e.endsWith(`#doble`) ? e.slice(0, -6) : e,
  Hn = 2,
  Un = 6,
  Wn = 2e3,
  Gn = 1,
  z = 400;

function Kn(e) {
  return {
    ...xe(e.mapa),
    halfWidth: e.arena.halfWidth,
    depth: e.arena.depth
  }
}

function qn(e, t) {
  let n = t !== null && (Math.abs(t.x) > 1e-6 || Math.abs(t.z) > 1e-6);
  return e ? n ? {
    x: e.x + t.x,
    z: e.z + t.z
  } : e : n ? t : void 0
}
var B = (e, t) => Math.max(-t, Math.min(t, Number.isFinite(e) ? e : 0)),
  Jn = class {
    inicio;
    canal;
    reloj;
    velocidadDe;
    tiposDe;
    hz;
    adaptativo;
    retardoDeInterpolacion;
    esquiva;
    cola = new An;
    adelanto;
    opPrediccion;
    mapa;
    servidor;
    pingCadaMs;
    relojIntencion;
    relojDibujo;
    linea = new ln;
    suavizado = new dn;
    ultimoAjenosMs = null;
    llegadas = [];
    prediccion = null;
    prediccionDe = ``;
    enviadas = [];
    ultimoMandado = null;
    acciones = [];
    mover = {
      x: 0,
      z: 0
    };
    apuntaCaida = !1;
    velocidadLocal = null;
    empujeLocal = {
      x: 0,
      z: 0
    };
    fraccion = 0;
    ultimoMs;
    tickDibujo = null;
    snap = null;
    snapConVida = null;
    mirada = null;
    latencia = new Sn;
    finDePartida = null;
    cuenta = {
      intenciones: 0,
      snapshots: 0,
      directas: 0,
      suaves: 0,
      saltos: 0,
      errorMaximo: 0,
      extrapolaciones: 0
    };
    constructor(e, t, n) {
      this.inicio = t.inicio, this.canal = e, this.reloj = n, this.velocidadDe = t.velocidadDe, this.tiposDe = t.tiposDe ?? (() => []), this.hz = t.hz ?? t.inicio.tickHz ?? 60, this.esquiva = new Mn(this.hz), this.adaptativo = t.retardoTicks === void 0, this.adelanto = t.adelantoTicks ?? Hn;
      let r = t.inicio.arena;
      this.mapa = Kn(t.inicio), this.opPrediccion = {
        ...hn,
        ...t.prediccion,
        cancha: r,
        mapa: this.mapa,
        hz: this.hz
      }, this.pingCadaMs = t.pingCadaMs ?? 1e3, this.servidor = new Dn(this.hz, this.pingCadaMs), this.relojIntencion = new wn(this.hz, .05, 10, !0), this.relojDibujo = new wn(this.hz), this.ultimoMs = n(), this.retardoDeInterpolacion = new Bn(t.retardoTicks ?? 2, this.ultimoMs), this.servidor.anclar(t.inicio.tick, this.ultimoMs)
    }
    get jugadorId() {
      return this.inicio.jugadorId
    }
    get ladoId() {
      return this.inicio.ladoId
    }
    get espectador() {
      return this.inicio.espectador === !0
    }
    get ultimaMirada() {
      return this.mirada
    }
    get ultimo() {
      let e = this.snap,
        t = e?.propio.actor;
      if (!e || !t || this.cola.vidaAdelantada.length === 0) return e;
      let n = this.snapConVida;
      if (n && n.de === e && n.con === this.cola.vidaAdelantada) return n.vista;
      let r = Math.max(0, Math.min(t.maxHp, t.hp + this.cola.vidaAdelantada.reduce((e, t) => e + t.cambio, 0))),
        i = e.propio.equipo.map((t, n) => n === e.propio.activo ? {
          ...t,
          hp: r
        } : t),
        a = {
          ...e,
          propio: {
            ...e.propio,
            equipo: i,
            actor: {
              ...t,
              hp: r
            }
          }
        };
      return this.snapConVida = {
        de: e,
        con: this.cola.vidaAdelantada,
        vista: a
      }, a
    }
    get fin() {
      return this.finDePartida
    }
    reanclar() {
      let e = this.reloj();
      this.servidor = new Dn(this.hz, this.pingCadaMs), this.servidor.anclar(this.inicio.tick, e);
      for (let e of this.llegadas) this.servidor.alSnapshot(e.v + F(e.ms, this.hz), e.ms);
      this.relojIntencion.reiniciar(), this.relojDibujo.reiniciar(), this.tickDibujo = null, this.ultimoMandado = null, this.ultimoMs = e
    }
    recibir(e) {
      let t = this.reloj();
      if (e.t === `pong`) this.servidor.alPong(e.n, e.tick, t);
      else if (e.t === `snapshot` && !this.espectador) this.alSnapshot(e, t);
      else if (e.t === `vistaEspectador` && this.espectador) this.alMirada(e, t);
      else if (e.t === `eventos`)
        for (let n of e.eventos) this.alEvento(n, t);
      else e.t === `inicio` && e.jugadorId === this.jugadorId && this.alReanudar()
    }
    alReanudar() {
      this.acciones = [], this.enviadas = [], this.ultimoMandado = null, this.prediccion = null, this.prediccionDe = ``, this.esquiva.olvidar(), this.empujeLocal = {
        x: 0,
        z: 0
      }, this.cola.olvidarVida()
    }
    alSnapshot(e, t) {
      if (this.snap && e.tick <= this.snap.tick) return;
      this.snap && this.retardoDeInterpolacion.alSnapshot(e.tick - this.snap.tick), this.snap = e, this.cola.alLlegarSnapshot(e.tick), this.cuenta.snapshots++, this.servidor.alSnapshot(e.tick, t), this.llegadas = [...this.llegadas.filter(e => t - e.ms <= Wn), {
        ms: t,
        v: e.tick - F(t, this.hz)
      }];
      let n = new Map;
      for (let t of e.aliados) n.set(t.jugadorId, t.actor ? A(t.actor, t.actor.hp / Math.max(1, t.actor.maxHp)) : null);
      for (let t of e.rivales) n.set(t.jugadorId, this.cuerpoRival(t, !1));
      for (let t of [e.propio, ...e.aliados]) n.set(L(t.jugadorId), t.doble ? A(t.doble, t.doble.vida) : null);
      for (let t of e.rivales) n.set(L(t.jugadorId), this.cuerpoRival(t, !0));
      this.linea.sumar({
        tick: e.tick,
        actores: n
      }), this.reconciliar(e)
    }
    alMirada(e, t) {
      if (this.mirada && e.tick <= this.mirada.tick) return;
      this.mirada = e, this.cuenta.snapshots++, this.servidor.alSnapshot(e.tick, t), this.llegadas = [...this.llegadas.filter(e => t - e.ms <= Wn), {
        ms: t,
        v: e.tick - F(t, this.hz)
      }];
      let n = new Map;
      for (let t of e.jugadores) n.set(t.jugadorId, this.cuerpoRival(t, !1)), n.set(L(t.jugadorId), this.cuerpoRival(t, !0));
      this.linea.sumar({
        tick: e.tick,
        actores: n
      })
    }
    cuerpoRival(e, t) {
      let n = t ? e.doble : e.actor;
      if (n) return A(n, n.vida);
      let r = e.siluetas?.find(e => e.doble === !0 === t);
      return r ? fn(r, this.linea.ultimo?.actores.get(t ? L(e.jugadorId) : e.jugadorId)) : null
    }
    reconciliar(e) {
      let t = e.propio.actor;
      if (!t) {
        this.prediccion = null, this.prediccionDe = ``;
        return
      }
      let n = `${t.slot}:${t.key}`;
      if (!this.prediccion || this.prediccionDe !== n) {
        this.prediccion = new vn(this.opPrediccion, t.pos, e.tick, t.key), this.prediccionDe = n, this.empujeLocal = {
          x: 0,
          z: 0
        };
        let r = this.velocidadPropia();
        for (let t of this.enviadas) t.tick > e.tick && this.prediccion.paso(t.tick, t.mover, t.empuje || t.local ? t.velocidad : r, t.empuje);
        return
      }
      let r = this.prediccion.reconciliar(e.tick, t.pos);
      r.tipo === `directa` ? this.cuenta.directas++ : r.tipo === `suave` ? this.cuenta.suaves++ : r.tipo === `salto` && this.cuenta.saltos++, this.cuenta.errorMaximo = Math.max(this.cuenta.errorMaximo, r.error)
    }
    adelantarVida(e) {
      if (this.snap && e.tick <= this.snap.tick) return;
      let t = 0;
      e.e === `pego` && e.a === this.jugadorId && !e.alDoble ? t = -(e.dano ?? 0) : (e.e === `danoEstado` || e.e === `cura`) && e.jugadorId === this.jugadorId && !e.alDoble && (t = e.e === `cura` ? e.cuanto : -e.dano), t !== 0 && this.cola.adelantarVida(e.tick, t)
    }
    alEvento(e, t) {
      this.adelantarVida(e), e.e === `fin` && (this.finDePartida = e), this.cola.encolar(e, t, this.jugadorId)
    }
    pedir(e) {
      let n = e.a === `cambiar` && e.caida ? {
        ...e,
        caida: {
          x: B(e.caida.x, r.coordenada),
          z: B(e.caida.z, r.coordenada)
        }
      } : e;
      t.safeParse(n).success && this.acciones.length < r.accionesPorIntencion && (this.acciones = [...this.acciones, n])
    }
    avanzar(e) {
      let t = this.reloj(),
        n = Math.max(0, (t - this.ultimoMs) / 1e3);
      this.ultimoMs = t, n > Gn && this.cola.alVolverDeLaPestana();
      let i = this.servidor.pingQueToca(t);
      i !== null && this.canal.mandar({
        t: `ping`,
        n: i
      }), this.mover = pn({
        x: B(e.mover.x, 1),
        z: B(e.mover.z, 1)
      }), this.apuntaCaida = e.apuntaCaida === !0, this.velocidadLocal = e.velocidadLocal !== void 0 && Number.isFinite(e.velocidadLocal) ? Math.max(0, e.velocidadLocal) : null, e.empujeLocal && (this.empujeLocal = {
        x: B(this.empujeLocal.x + B(e.empujeLocal.x, z), z),
        z: B(this.empujeLocal.z + B(e.empujeLocal.z, z), z)
      });
      let a = {
          x: B(e.apuntar.x, r.coordenada),
          z: B(e.apuntar.z, r.coordenada)
        },
        o = this.servidor.tick(t);
      o !== null && !this.finDePartida && !this.espectador && this.mandarIntenciones(t, o, a), this.prediccion?.decaer(n);
      let s = this.llegadas.length > 0 ? Math.max(...this.llegadas.map(e => e.v)) : null;
      s !== null && (this.tickDibujo = this.relojDibujo.avanzar(t, F(t, this.hz) + s - this.retardoDeInterpolacion.valor)), this.adaptativo && this.ajustarRetardo(t)
    }
    ajustarRetardo(e) {
      let t = this.linea.ultimo;
      this.tickDibujo !== null && t && this.retardoDeInterpolacion.cuadro(e, t.tick - this.tickDibujo)
    }
    mandarIntenciones(e, t, i) {
      let a = F((this.servidor.rttMinimo ?? 0) / 2, this.hz),
        o = this.relojIntencion.avanzar(e, t + a + this.adelanto),
        s = Math.min(r.tick, Math.floor(o));
      this.fraccion = o - s;
      let c = (this.ultimoMandado ?? s - 1) + 1;
      s - c + 1 > Un && (c = s);
      let l = this.velocidadLocal !== null,
        u = this.velocidadLocal ?? this.velocidadPropia(),
        d = s - Math.max(0, c) + 1,
        f = d > 0 ? {
          x: this.empujeLocal.x / d,
          z: this.empujeLocal.z / d
        } : null;
      for (let e = Math.max(0, c); e <= s; e++) {
        let t = this.acciones;
        this.acciones = [];
        let a = n.safeParse({
          t: `intencion`,
          tick: e,
          mover: this.mover,
          apuntar: i,
          acciones: t,
          ...this.apuntaCaida ? {
            apuntaCaida: !0
          } : {}
        });
        if (!a.success) continue;
        if (!this.canal.mandar(a.data)) {
          this.acciones = [...t, ...this.acciones].slice(0, r.accionesPorIntencion);
          break
        }
        this.cuenta.intenciones++, this.ultimoMandado = e;
        let o = t.some(e => e.a === `esquivar`);
        this.esquiva.mandar(e, o), o && this.esquiva.empezar(e, e => this.vectorDeEsquiva(e, u));
        let s = this.esquiva.tramo(e, u),
          c = s.velocidad,
          d = qn(s.empuje, f);
        f && (this.empujeLocal = {
          x: this.empujeLocal.x - f.x,
          z: this.empujeLocal.z - f.z
        }), this.enviadas = [...this.enviadas.slice(-119), {
          tick: e,
          mover: this.mover,
          velocidad: c,
          ...d ? {
            empuje: d
          } : {},
          ...l ? {
            local: l
          } : {}
        }], this.prediccion?.paso(e, this.mover, c, d)
      }
    }
    esquivar(e, t) {
      return this.esquivaLista() ? (this.pedir({
        a: `esquivar`
      }), this.esquiva.pedir(e, t), !0) : !1
    }
    esquivaRestante() {
      let e = this.snap;
      return On({
        ahora: this.ultimoMandado ?? e?.tick ?? 0,
        hz: this.hz,
        pedidaSinMandar: this.acciones.some(e => e.a === `esquivar`),
        mandadaEn: this.esquiva.mandada,
        snap: e ? {
          tick: e.tick,
          ack: e.ack,
          decimas: e.propio.actor?.esquiva ?? 0
        } : null
      })
    }
    esquivaLista() {
      return !this.espectador && this.esquivaRestante() <= 0
    }
    velocidadPropia() {
      let e = this.snap?.propio.actor;
      return e?.velocidad === void 0 ? !e || e.estados.includes(`sueno`) || e.estados.includes(`congelado`) ? 0 : this.velocidadDe(e.key) * (e.estados.includes(`paralisis`) ? pe.factorVelocidad : 1) * de(this.mapa, {
        key: e.key,
        tipos: this.tiposDe(e.key)
      }) : e.velocidad
    }
    vectorDeEsquiva(e, t) {
      if (!this.prediccion) return null;
      let n = this.mover.x !== 0 || this.mover.z !== 0 ? this.mover : e,
        r = this.prediccion.caminado(this.mover, t),
        i = He(this.mapa, r, n, this.flotadorPropio());
      return {
        x: i.x - r.x,
        z: i.z - r.z
      }
    }
    flotadorPropio() {
      let e = this.snap?.propio.actor;
      return e != null && ce(this.mapa, {
        key: e.key,
        tipos: this.tiposDe(e.key)
      })
    }
    soltar(e) {
      this.avanzar({
        mover: {
          x: 0,
          z: 0
        },
        apuntar: e
      })
    }
    propio() {
      let e = this.ultimo?.propio.actor;
      if (!e || !this.prediccion) return null;
      let t = this.prediccion.vista(this.fraccion);
      return {
        ...A(e, e.hp / Math.max(1, e.maxHp)),
        pos: t,
        jugadorId: this.jugadorId,
        ladoId: this.ladoId,
        propio: !0,
        aliado: !1,
        extrapolado: !1
      }
    }
    ajenos() {
      let e = this.tickDibujo;
      if (e === null) return [];
      let t = this.reloj(),
        n = this.ultimoAjenosMs === null ? 0 : Math.max(0, (t - this.ultimoAjenosMs) / 1e3);
      this.ultimoAjenosMs = t;
      let r = [];
      for (let t of this.inicio.jugadores)
        for (let i of t.jugadorId === this.jugadorId ? [L(t.jugadorId)] : [t.jugadorId, L(t.jugadorId)]) {
          let a = this.linea.en(i, e);
          if (!a.actor) {
            this.suavizado.olvidar(i);
            continue
          }
          a.extrapolado && this.cuenta.extrapolaciones++;
          let o = this.suavizado.aplicar(i, a.actor, a.extrapolado, n);
          r.push({
            ...a.actor,
            pos: o,
            jugadorId: i,
            ladoId: t.ladoId,
            propio: !1,
            aliado: t.ladoId === this.ladoId,
            extrapolado: a.extrapolado
          })
        }
      return r
    }
    alDia(e) {
      return this.linea.ultimo?.actores.get(e) ?? null
    }
    tomarEventos() {
      let e = this.cola.tomar(this.tickDibujo ?? 1 / 0);
      return this.medirGolpes(e), e.map(e => e.e)
    }
    medirGolpes(e) {
      let t = this.reloj(),
        n = this.servidor.tick(t);
      for (let r of e) {
        let e = xn(r.e, this.jugadorId);
        e && this.latencia.anotar(e, t - r.ms, n === null ? null : (n - r.e.tick) * 1e3 / this.hz)
      }
    }
    latenciaDeGolpes() {
      return {
        recibido: this.latencia.resumen(`recibido`),
        dado: this.latencia.resumen(`dado`),
        ajeno: this.latencia.resumen(`ajeno`)
      }
    }
    segundosDelServidor() {
      let e = this.servidor.tick(this.reloj());
      return e === null ? null : e / this.hz
    }
    medidas() {
      let e = this.cuenta;
      return {
        rtt: this.servidor.rtt,
        rttMediano: this.servidor.rttMediano,
        rttUltimo: this.servidor.rttUltimo,
        pongs: this.servidor.pongs,
        tickServidor: this.servidor.tick(this.reloj()),
        tickDibujo: this.tickDibujo,
        ultimoSnapshot: this.snap?.tick ?? this.mirada?.tick ?? null,
        ultimaIntencion: this.ultimoMandado,
        intenciones: e.intenciones,
        snapshots: e.snapshots,
        correcciones: {
          directas: e.directas,
          suaves: e.suaves,
          saltos: e.saltos,
          errorMaximo: e.errorMaximo
        },
        extrapolaciones: e.extrapolaciones,
        retardo: this.retardoDeInterpolacion.valor,
        golpes: {
          recibido: this.latencia.histograma(`recibido`),
          dado: this.latencia.histograma(`dado`)
        }
      }
    }
  };

function Yn(e) {
  return e ? `BOT · ${Ce(e)}` : `BOT`
}

function V(e, t) {
  return e ? {
    apodo: e.apodo,
    bot: e.bot ? Yn(t) : null
  } : null
}

function Xn(e, t, n) {
  let r = t => e.filter(e => e.ladoId === t);
  return r(0).length > 1 || r(1).length > 1 ? {
    izquierda: null,
    derecha: null
  } : t === null ? {
    izquierda: V(r(0)[0], n),
    derecha: V(r(1)[0], n)
  } : {
    izquierda: null,
    derecha: V(e.find(e => e.ladoId !== t), n)
  }
}

function Zn(e) {
  let t = e.espectador === !0;
  return {
    espectador: t,
    controles: !t,
    telemetria: !t,
    hud: t ? `espectador` : `propio`,
    camara: t ? `ambos` : `jugador`
  }
}
var Qn = (e, t) => e.jugadores.find(e => e.ladoId === t)?.jugadorId;

function $n(e, t) {
  let n = n => {
      for (let r of e.jugadores) {
        if (r.ladoId !== n) continue;
        let e = t(r.jugadorId) ?? t(L(r.jugadorId));
        if (e !== void 0) return e
      }
    },
    r = n(0),
    i = n(1);
  return r === void 0 ? {
    foco: i,
    otro: void 0
  } : {
    foco: r,
    otro: i
  }
}

function er(e) {
  // Trainer thumbnails: one per player (allies and every rival in 2v2), not only the first of each side
  let ids = e.espectador ? [Qn(e, 0), Qn(e, 1), ...e.jugadores.map(t => t.jugadorId)] : [e.jugadorId, ...e.jugadores.map(t => t.jugadorId)];
  return [...new Set(ids)].filter(e => e !== void 0)
}

function tr(e, t, n) {
  let r = p();
  if (t === null) return {
    titulo: r.fin.empate,
    texto: n === `tiempo` ? r.fin.seTermino : ``
  };
  let i = e.jugadores.filter(e => e.ladoId === t).map(e => e.apodo).join(` ${r.yMayus} `),
    a = n === `abandono` ? r.fin.otroLadoDejo : n === `tiempo` ? r.fin.seTermino : ``;
  return {
    titulo: i ? r.fin.gano(i.toUpperCase()) : r.fin.ganoElLado(t + 1),
    texto: a
  }
}
var nr = {
    aliado: 1697535,
    rival: 16723349
  },
  H = {
    ancho: 40,
    aplastado: .4,
    alfaTinte: .55,
    alfaBrillo: .9,
    alfaVelo: .14
  };

function rr(e, t, n) {
  return g(t) ? e.filter(e => e.rol !== `propio` && e.jugadorId !== n).map(e => ({
    pista: e.pista,
    actor: e.actor,
    color: e.rol === `aliado` ? `aliado` : `rival`,
    apodo: t.find(t => t.jugadorId === e.jugadorId)?.apodo ?? ``
  })) : []
}

function ir(e, t, n = b.width) {
  let r = t / 2 + 2;
  return Math.min(n - r, Math.max(r, e))
}
var ar = 3;

function or(e, t = 10) {
  let n = e.map(e => e.y),
    r = [],
    i = e.map((e, t) => t).sort((t, n) => (e[n]?.y ?? 0) - (e[t]?.y ?? 0));
  for (let a of i) {
    let i = e[a];
    if (!i) continue;
    let o = i.y;
    for (let e = 0; e <= r.length; e++) {
      let e = r.find(e => i.x < e.x + e.ancho && e.x < i.x + i.ancho && o > e.y - t && o - t < e.y);
      if (!e) break;
      o = e.y - t
    }
    n[a] = o, r.push({
      x: i.x,
      ancho: i.ancho,
      y: o
    })
  }
  return n
}

function sr(e, t = b.width, n = b.height) {
  return e.x >= 0 && e.x <= t && e.y >= 0 && e.y <= n
}
var cr = class {
  el;
  piso;
  piezas = new Map;
  constructor(e) {
    this.piso = e, this.el = T(`div`, {
      class: `escenario marcas-equipo`,
      "aria-hidden": `true`
    })
  }
  dibujar(e, t) {
    let n = new Set,
      r = [];
    for (let i of e) {
      n.add(i.pista);
      let e = this.piezas.get(i.pista) ?? this.nueva(i.pista),
        a = this.pintar(e, i, t);
      a && r.push({
        p: e,
        r: a
      })
    }
    for (let [e, t] of this.piezas) n.has(e) || this.soltar(e, t);
    let i = or(r.map(e => e.r));
    r.forEach(({
      p: e,
      r: t
    }, n) => {
      let r = `translate(${Math.round(t.x)}px, ${Math.round(i[n]??t.y)}px) translateY(-100%)`;
      r !== e.transform && (e.transform = r, e.apodo.style.transform = r)
    })
  }
  nueva(e) {
    let t = rt(),
      n = new D(t.glow),
      r = new D(t.ring),
      i = new D(t.ring);
    for (let e of [n, r, i]) e.anchor.set(.5), e.blendMode = e === r ? `normal` : `add`, this.piso.addChild(e);
    let a = T(`span`, {
      class: `apodo-equipo contorno-txt`
    });
    this.el.append(a);
    let o = {
      tinte: r,
      anillo: i,
      base: n,
      apodo: a,
      color: null,
      texto: ``,
      ancho: 0,
      transform: ``
    };
    return this.piezas.set(e, o), o
  }
  pintar(e, t, n) {
    let r = t.actor,
      i = r.container.visible && r.estado !== `subsuelo` && r.isAlive;
    for (let t of [e.tinte, e.anillo, e.base]) t.visible = i;
    if (t.color !== e.color) {
      e.color = t.color;
      for (let n of [e.tinte, e.anillo, e.base]) n.tint = nr[t.color];
      e.apodo.className = `apodo-equipo contorno-txt ${t.color===`aliado`?`propio`:`rival`}`
    }
    t.apodo !== e.texto && (e.texto = t.apodo, e.apodo.textContent = t.apodo, e.ancho = 0);
    let a = r.barScreenAnchor;
    if (e.apodo.hidden = !i || !a.visible || t.apodo === ``, !i) return null;
    let o = r.feetScreenPoint,
      s = H.ancho * r.depthScale;
    for (let [t, n, r] of [
        [e.tinte, 1, H.alfaTinte],
        [e.anillo, 1, H.alfaBrillo],
        [e.base, .8, H.alfaVelo]
      ]) t.position.set(o.x, o.y), t.width = s * n, t.height = s * n * H.aplastado, t.alpha = r;
    if (e.apodo.hidden) return null;
    let c = n({
      x: o.x,
      y: a.y
    });
    return sr(c) ? (e.ancho === 0 && (e.ancho = e.apodo.offsetWidth), {
      x: ir(c.x, e.ancho) - e.ancho / 2,
      y: c.y - ar,
      ancho: e.ancho
    }) : (e.apodo.hidden = !0, null)
  }
  soltar(e, t) {
    for (let e of [t.tinte, t.anillo, t.base]) e.destroy();
    t.apodo.remove(), this.piezas.delete(e)
  }
  cerrar() {
    for (let [e, t] of this.piezas) this.soltar(e, t);
    this.el.remove()
  }
};

function lr(e) {
  let t = () => !0,
    n = e => void 0,
    r = new tn,
    i = Se((e, t) => we(e, t, {
      chico: !0,
      clase: `pantalla-red`
    }), ye),
    a;
  if (e) a = we(p().barra.dejarDeMirar, () => n(!1), {
    chico: !0,
    clase: `salir-red`
  });
  else {
    let e = c(p().barra.salir, () => n(!0), {
      pregunta: p().barra.pregunta,
      consecuencia: p().barra.consecuencia,
      chico: !0,
      lado: `abajo`,
      clase: `salir-red`
    });
    e.boton.addEventListener(`click`, r => {
      t() && (r.stopImmediatePropagation(), e.desarmar(), n(!1))
    }, {
      capture: !0
    }), a = e.el
  }
  let o = T(`div`, {
    class: `arriba-red`
  }, a, i, r.el);
  return {
    el: T(`div`, {
      class: `escenario barra-red`
    }, o, e ? T(`div`, {
      class: `espectador-red`
    }, p().barra.espectador) : null),
    calidad: r,
    alSalir: (e, r) => {
      t = e, n = r
    }
  }
}
var ur = {
  arena: [0, .1],
  efectos: [.1, .8],
  equipo: [.8, .88],
  calentar: [.88, .94],
  esperando: [.94, 1]
};

function dr(e, t = 0) {
  let [n, r] = ur[e];
  return n + (r - n) * Math.min(1, Math.max(0, t))
}

function fr(e) {
  let t = e.jugadores.filter(t => !t.bot && t.jugadorId !== e.jugadorId).map(e => e.apodo),
    n = p();
  return t.length > 0 ? n.carga.esperandoA(t.join(` ${n.y} `)) : n.carga.yaCasi
}

function pr(e) {
  return `${e.jugadores.filter(t=>t.ladoId===e.ladoId).map(e=>e.apodo).join(` ${p().y} `)} vs ${h(e)}`
}
var mr = e => {
  let t = p().carga;
  return {
    arena: t.arena,
    efectos: t.efectos,
    equipo: t.equipo,
    calentar: t.calentar,
    esperando: t.esperando
  } [e]
};

function hr(e) {
  let t = e.espectador ? 0 : e.ladoId;
  return {
    propios: e.jugadores.filter(e => e.ladoId === t),
    rivales: e.jugadores.filter(e => e.ladoId !== t)
  }
}

function gr(e, t) {
  let n = e.map(e => zt(e.skin ?? `rojo`, 2, t === `rival`));
  return T(`div`, {
    class: `lado-carga ${t}`
  }, T(`div`, {
    class: `figuras-carga`,
    "aria-hidden": `true`
  }, ...n), T(`div`, {
    class: `apodos-carga dato10 txt-duro`
  }, e.map(e => e.apodo.toUpperCase()).join(` ${p().yMayus} `)))
}

function _r(e, t) {
  let n = T(`progress`, {
      class: `barra-carga`,
      max: `100`,
      value: `0`,
      "aria-label": p().carga.barraAria
    }),
    r = T(`div`, {
      class: `texto-carga`,
      role: `status`,
      "aria-live": `polite`
    }, mr(`arena`)),
    {
      propios: i,
      rivales: a
    } = hr(e),
    o = s(`banda-carga`);
  Gt(o);
  let c = T(`div`, {
      class: `escenario carga-red`,
      role: `group`,
      "aria-label": p().carga.tituloAria(e.espectador ? pr({
        ...e,
        ladoId: 0
      }) : pr(e))
    }, re({
      modo: `apagado`
    }), o, T(`div`, {
      class: `cabeza-carga`
    }, T(`h2`, {
      class: `px16 txt-duro`
    }, p().carga.titulo), T(`span`, {
      class: `arena-de-la-partida`
    }, p().carga.nombreDeArena(t))), gr(i, `propio`), T(`span`, {
      class: `vs-carga px32 txt-duro`,
      "aria-hidden": `true`
    }, `VS`), gr(a, `rival`), T(`div`, {
      class: `pie-carga`
    }, n, r)),
    l = Ht[e.mapa];
  Wt(c, l);
  let u = (e, t, i) => {
    n.value = Math.round(dr(e, t) * 100), r.textContent !== i && (r.textContent = i)
  };
  return {
    el: c,
    paso: (e, t = 0) => u(e, t, mr(e)),
    esperando: () => u(`esperando`, .5, fr(e))
  }
}
var U = {
    ventanaMs: 15e3,
    esperasMs: [500, 1e3, 2e3]
  },
  vr = {
    fase: `conectado`
  };

function yr(e) {
  let t = U.esperasMs,
    n = 0;
  for (let r = 0; r < e; r++) n += t[Math.min(r, t.length - 1)] ?? 0;
  return n
}

function br(e, t) {
  return e.fase === `conectado` ? {
    fase: `reconectando`,
    desde: t,
    intentos: 0
  } : e
}

function xr(e) {
  return e.fase === `reconectando` ? vr : e
}

function W(e, t = `rechazo`) {
  return e.fase === `perdida` ? e : {
    fase: `perdida`,
    motivo: t
  }
}

function Sr(e, t) {
  if (e.fase !== `reconectando`) return {
    estado: e,
    intentar: !1
  };
  let n = t - e.desde;
  return n >= U.ventanaMs ? {
    estado: {
      fase: `perdida`,
      motivo: `tiempo`
    },
    intentar: !1
  } : n >= yr(e.intentos) ? {
    estado: {
      ...e,
      intentos: e.intentos + 1
    },
    intentar: !0
  } : {
    estado: e,
    intentar: !1
  }
}

function Cr(e, t) {
  return e.fase === `reconectando` ? Math.max(0, Math.ceil((U.ventanaMs - (t - e.desde)) / 1e3)) : 0
}
var wr = {
    maximoMs: 2e3,
    huecoMs: 750
  },
  G = {
    armado: !1,
    ultimo: 0,
    revisado: 0
  };

function Tr(e, t, n) {
  return e.armado ? {
    ...e,
    ultimo: t
  } : n ? {
    armado: !0,
    ultimo: t,
    revisado: t
  } : e
}

function Er(e, t) {
  return e.armado ? t - e.revisado > wr.huecoMs ? {
    silencio: {
      ...e,
      ultimo: Math.max(e.ultimo, t),
      revisado: t
    },
    trabada: !1
  } : t - e.ultimo >= wr.maximoMs ? {
    silencio: G,
    trabada: !0
  } : {
    silencio: {
      ...e,
      revisado: t
    },
    trabada: !1
  } : {
    silencio: e,
    trabada: !1
  }
}

function Dr(e) {
  return p().vigia.perdida[e]
}
var Or = 2,
  kr = 4,
  Ar = 250,
  jr = class {
    estado = vr;
    termino = !1;
    volvio = !1;
    avisos = [];
    desconectados = new Map;
    silencio = G;
    quitar;
    temporizador;
    conexion;
    inicio;
    reloj;
    constructor(e, t, n, r = Ar) {
      this.conexion = e, this.inicio = t, this.reloj = n, this.quitar = [e.alCambiar(e => this.alCambiar(e)), e.alMensaje(e => this.alMensaje(e)), e.sostener()], this.alCambiar(e.actual), this.temporizador = r === null ? null : setInterval(() => this.reintentarSiToca(), r)
    }
    get reconexion() {
      return this.estado
    }
    alCambiar(e) {
      this.termino || ((e.fase === `cerrado` || e.fase === `desconectado`) && this.inicio.espectador ? this.estado = {
        fase: `perdida`,
        motivo: `mirando`
      } : e.fase === `cerrado` || e.fase === `desconectado` ? (this.estado = br(this.estado, this.reloj()), this.silencio = G) : e.fase === `jugando` && this.estado.fase === `reconectando` && (this.estado = xr(this.estado), this.volvio = !0))
    }
    alMensaje(e) {
      if (!this.termino && !this.inicio.espectador && (this.silencio = Tr(this.silencio, this.reloj(), e.t === `snapshot` && this.estado.fase === `conectado`)), e.t === `eventos` && e.eventos.some(e => e.e === `fin`)) this.termino = !0;
      else if (this.termino) return;
      else e.t === `error` && e.codigo === `reemplazado` ? this.estado = W(this.estado, `reemplazado`) : e.t === `error` && (e.codigo === `reanudacion` || e.codigo === `flood` && this.estado.fase === `reconectando`) ? this.estado = W(this.estado) : e.t === `aviso` && e.jugadorId !== this.inicio.jugadorId && this.alAviso(e)
    }
    alAviso(e) {
      this.avisos = [...this.avisos, Mr(e, this.inicio)], e.aviso === `desconectado` && (e.segundos ?? 0) > 0 ? this.desconectados.set(e.jugadorId, {
        hasta: this.reloj() + (e.segundos ?? 0) * 1e3,
        mostrado: e.segundos ?? 0
      }) : this.desconectados.delete(e.jugadorId)
    }
    cuentaRegresiva() {
      let e = this.reloj();
      for (let [t, n] of this.desconectados) {
        let r = Math.max(0, Math.ceil((n.hasta - e) / 1e3));
        if (r === 0 && this.desconectados.delete(t), r !== 0 && r !== n.mostrado) return this.desconectados.set(t, {
          ...n,
          mostrado: r
        }), Mr({
          t: `aviso`,
          aviso: `desconectado`,
          jugadorId: t,
          segundos: r
        }, this.inicio)
      }
      return null
    }
    reintentarSiToca() {
      if (this.termino) return;
      if (this.conexion.saludando && this.estado.fase === `reconectando` && this.estado.intentos > 0) {
        this.reloj() - this.estado.desde >= U.ventanaMs && (this.estado = {
          fase: `perdida`,
          motivo: `tiempo`
        });
        return
      }
      let e = Sr(this.estado, this.reloj());
      this.estado = e.estado, e.intentar && !this.conexion.reanudar() && (this.estado = W(this.estado))
    }
    revisarTraba() {
      if (this.termino || this.estado.fase !== `conectado`) return;
      let e = Er(this.silencio, this.reloj());
      this.silencio = e.silencio, e.trabada && this.conexion.darPorCaida()
    }
    paso() {
      this.revisarTraba(), this.reintentarSiToca();
      let e = this.avisos[0] ?? this.cuentaRegresiva();
      this.avisos = this.avisos.slice(1);
      let t = this.volvio;
      return this.volvio = !1, this.estado.fase === `perdida` ? {
        cartel: null,
        volvio: !1,
        perdida: Dr(this.estado.motivo),
        aviso: null
      } : this.termino ? {
        cartel: null,
        volvio: !1,
        perdida: null,
        aviso: e
      } : this.estado.fase === `conectado` ? {
        cartel: null,
        volvio: t,
        perdida: null,
        aviso: e
      } : {
        cartel: p().vigia.cartel(Cr(this.estado, this.reloj())),
        volvio: !1,
        perdida: null,
        aviso: e
      }
    }
    cerrar() {
      this.temporizador !== null && clearInterval(this.temporizador);
      for (let e of this.quitar) e()
    }
  };

function Mr(e, t) {
  let n = t.jugadores.find(t => t.jugadorId === e.jugadorId),
    r = n?.ladoId,
    i = p().vigia,
    a = n?.apodo ? n.apodo.toUpperCase() : t.espectador ? i.lado((r ?? 0) + 1) : r === t.ladoId ? i.aliado : i.rival;
  if (e.aviso === `volvio`) return {
    texto: i.volvio(a),
    segundos: Or
  };
  if (e.aviso === `bot`) return {
    texto: i.juegaUnBot(a),
    segundos: kr
  };
  let o = e.segundos ?? 0;
  return {
    texto: o > 0 ? i.seDesconectoEspera(a, o) : i.seDesconecto(a),
    segundos: o > 0 ? 1.2 : Or
  }
}
var Nr = 200;

function Pr(e) {
  return Math.max(400, 2 * (e ?? Nr) + 300)
}
var Fr = class {
    jugadorId;
    abiertas = [];
    ecos = [];
    canceladasTotal = 0;
    constructor(e) {
      this.jugadorId = e
    }
    get pendientes() {
      return this.abiertas
    }
    predecir(e, t, n) {
      let r = {
        tipo: e,
        enMs: t,
        avisado: !1,
        ...n === void 0 ? {} : {
          movimiento: n
        }
      };
      this.abiertas = [...this.abiertas, r].slice(-16)
    }
    eco(e, t) {
      if (!(`jugadorId` in e) || e.jugadorId !== this.jugadorId || `alDoble` in e && e.alDoble) return !1;
      switch (e.e) {
        case `aviso`: {
          let t = this.abiertas.findIndex(t => t.tipo === `lanzar` && t.movimiento === e.movimiento && !t.avisado);
          return t < 0 ? !1 : (this.abiertas = this.abiertas.map((e, n) => n === t ? {
            ...e,
            avisado: !0
          } : e), !0)
        }
        case `lanzo`:
          return this.cerrar(t => t.tipo === `lanzar` && t.movimiento === e.movimiento, t);
        case `esquiva`:
          return this.cerrar(e => e.tipo === `esquivar`, t);
        case `salto`:
          return this.cerrar(e => e.tipo === `saltar`, t);
        default:
          return !1
      }
    }
    vencidas(e, t) {
      let n = Pr(t),
        r = this.abiertas.filter(t => e - t.enMs > n);
      return r.length === 0 ? [] : (this.abiertas = this.abiertas.filter(t => e - t.enMs <= n), this.canceladasTotal += r.length, r)
    }
    olvidar() {
      this.abiertas = []
    }
    medidas() {
      let e = this.ecos.length;
      return {
        confirmadas: e,
        canceladas: this.canceladasTotal,
        ecoMedioMs: e > 0 ? Math.round(this.ecos.reduce((e, t) => e + t, 0) / e) : null,
        ecoMaximoMs: e > 0 ? Math.round(Math.max(...this.ecos)) : null
      }
    }
    cerrar(e, t) {
      let n = this.abiertas.findIndex(e);
      if (n < 0) return !1;
      let r = this.abiertas[n];
      return this.abiertas = this.abiertas.filter((e, t) => t !== n), this.ecos = [...this.ecos.slice(-63), t - r.enMs], !0
    }
  },
  Ir = new Set([`substitute`]);

function Lr(e) {
  return e?.apunta
}

function Rr(e, t) {
  return t ? {
    ...e,
    pos: {
      x: t.pos.x,
      z: t.pos.z
    }
  } : e
}
var zr = .5,
  Br = new Set([`dive`, `emerge`]),
  K = new Map([
    [`psychic`, nn],
    [`extrasensory`, nn]
  ]),
  Vr = new Set([`agarre`, `cierre-en-falso`]),
  Hr = `perdida`;

function Ur(e, t, n) {
  return Math.max(0, Math.min(n, t - 1e-4 - e))
}
var Wr = e => typeof e.alFaseDelServidor == `function`,
  Gr = class {
    op;
    ctxEspejo;
    lanzamientos = [];
    actual = null;
    esperando = [];
    constructor(e) {
      this.op = e;
      let t = {
        add: t => e.ctx.fx.add(this.seguir(t))
      };
      this.ctxEspejo = {
        ...e.ctx,
        fx: this.capaQueSigue(e.ctx.fx),
        eventos: new Re,
        procesos: t,
        proyectiles: new Set,
        aimOf: t => e.apuntarDe(t)
      }
    }
    lanzar(e, t, n, r = 0, i = !1) {
      if (Ir.has(t.id) || !e.isAlive) return !1;
      let a = this.op.modulo(t.id);
      return a ? this.correr(e, t.id, r => a.cast(r, e, t, n), i) : (this.esperando = [...this.esperando.filter(t => t.quien !== e), {
        quien: e,
        move: t,
        hacia: n,
        hasta: r + zr,
        predicho: i
      }], !1)
    }
    correr(e, t, n, r = !1) {
      let i = {
        quien: e,
        movimiento: t,
        vivos: 0,
        procesos: [],
        cancelado: !1,
        predicho: r,
        confirmado: !1,
        cortado: !1,
        retenido: 0
      };
      this.actual = i;
      let a = !1;
      try {
        a = n(this.ctxEspejo)
      } catch (e) {
        this.op.alError(e)
      } finally {
        this.actual = null
      }
      return i.vivos > 0 && (this.lanzamientos = [...this.podados(), i]), a
    }
    cancelar(e, t) {
      this.esperando = this.esperando.filter(n => !(n.predicho && n.quien === e && n.move.id === t));
      let n = this.podados().filter(n => n.quien === e && n.movimiento === t && n.predicho && !n.cancelado).pop();
      n && (n.cancelado = !0)
    }
    reintentar(e) {
      if (this.esperando.length === 0) return;
      let t = this.esperando;
      this.esperando = [];
      for (let n of t) e > n.hasta || !n.quien.isAlive || (this.op.modulo(n.move.id) ? this.lanzar(n.quien, n.move, n.hacia, e, n.predicho) : this.esperando.push(n))
    }
    alFase(e, t, n, r) {
      Br.has(n) && this.tieneVivo(e, t) && e.pedirSalida(), n === Hr && K.has(t) && this.op.alCortado?.(e, t);
      for (let i of this.podados())
        if (!(i.quien !== e || i.movimiento !== t || i.cancelado)) {
          Vr.has(n) && (i.confirmado = !0);
          for (let e of i.procesos) Wr(e) && e.alFaseDelServidor(n, r)
        }
    }
    pasoDeAgarre(e, t, n) {
      let r = K.get(e.movimiento),
        i = t;
      if (r === void 0 || e.confirmado || i.fase !== `aviso` || typeof i.t != `number`) return n;
      let a = Ur(i.t, r, n);
      return a >= n ? n : (e.retenido += n - a, e.retenido > .35 && !e.cancelado && (e.cancelado = !0, this.avisarCorte(e)), a)
    }
    notarCorte(e, t, n) {
      K.has(e.movimiento) && !e.confirmado && t === `aviso` && n.fase === `suelto` && this.avisarCorte(e)
    }
    avisarCorte(e) {
      e.cortado || (e.cortado = !0, this.op.alCortado?.(e.quien, e.movimiento))
    }
    pedirSalida(e) {
      this.podados().some(t => t.quien === e) && e.pedirSalida()
    }
    corriendoPredicho(e) {
      return this.podados().some(t => t.quien === e && t.predicho && !t.cancelado)
    }
    lanzadores() {
      return this.lanzamientos = this.podados(), new Set(this.lanzamientos.map(e => e.quien))
    }
    tieneVivo(e, t) {
      return this.podados().some(n => n.quien === e && n.movimiento === t)
    }
    podados() {
      return this.lanzamientos.filter(e => e.vivos > 0 && e.quien.isAlive)
    }
    capaQueSigue(e) {
      let t = t => e.add(this.seguirVista(t)),
        n = new Map;
      return new Proxy(e, {
        get(e, r) {
          if (r === `add`) return t;
          let i = Reflect.get(e, r, e);
          if (typeof i != `function`) return i;
          let a = n.get(r);
          return a || (a = i.bind(e), n.set(r, a)), a
        },
        set: (e, t, n) => Reflect.set(e, t, n, e)
      })
    }
    seguirVista(e) {
      let t = this.actual;
      if (!t) return e;
      let n = n => t.cancelado || e.update(n),
        r = new Map;
      return new Proxy(e, {
        get(e, t) {
          if (t === `update`) return n;
          let i = Reflect.get(e, t, e);
          if (typeof i != `function`) return i;
          let a = r.get(t);
          return a || (a = i.bind(e), r.set(t, a)), a
        }
      })
    }
    seguir(e) {
      let t = this.actual;
      if (!t) return e;
      t.vivos++, t.procesos.push(e);
      let n = !0,
        r = () => {
          n && (n = !1, t.vivos--)
        },
        i = n => this.pasoDeAgarre(t, e, n),
        a = n => this.notarCorte(t, n, e);
      return {
        update(n) {
          let o = e.fase,
            s = t.cancelado || e.update(i(n));
          return a(o), s && r(), s
        },
        destroy() {
          r(), e.destroy()
        }
      }
    }
  };

function Kr(e, t, n = 4) {
  let r = [...e],
    i = !1,
    a = () => {
      if (i) return;
      let e = r.shift();
      e !== void 0 && t(e).catch(() => void 0).finally(a)
    };
  for (let e = 0; e < n; e++) a();
  return () => {
    i = !0
  }
}
var qr = .5;

function Jr(e, t, n) {
  return !e.isAlive || e.isBusy || Ir.has(t.id) || je(t.clase, e.isTaunted) || x.limitesDeUso && (n?.cooldowns[t.id] ?? 0) > 0 ? !1 : !me() || (n?.pp[t.id] ?? 1) > 0
}

function Yr(e, t) {
  return e.ultimoSnapshot === null || e.ultimaIntencion === null ? 0 : Math.max(0, e.ultimaIntencion - e.ultimoSnapshot) / t
}

function Xr(e, t) {
  return !e || !(t > 0) ? e : {
    ...e,
    cooldowns: Object.fromEntries(Object.entries(e.cooldowns).map(([e, n]) => [e, Math.max(0, n - t)]))
  }
}

function Zr(e) {
  return (e ?? 200) + 150
}
var Qr = class {
    predichas;
    respuesta = {
      mismoCuadro: 0,
      esperaron: 0
    };
    ctx;
    espejo;
    ahora;
    finDeLoPredicho = -1 / 0;
    empujeDeLaRegla = null;
    constructor(e, t, n, r = () => performance.now()) {
      this.ctx = e, this.espejo = t, this.ahora = r, this.predichas = new Fr(n)
    }
    soltarAtaque(e, t, n, r) {
      e?.isLocked ? this.espejo.pedirSalida(e) : e && this.lanzar(e, t, n, r) ? this.respuesta.mismoCuadro++ : this.respuesta.esperaron++
    }
    lanzar(e, t, n, r) {
      return !Jr(e, t, n) || x.limitesDeUso && this.predichas.pendientes.some(e => e.tipo === `lanzar` && e.movimiento === t.id) ? !1 : (e.faceTowardWorld(r), this.espejo.lanzar(e, t, r, this.ahora() / 1e3, !0) ? (E(this.ctx, {
        tipo: `lanzo`,
        quien: e,
        move: t,
        destino: r,
        aura: v(t, x.auraDeCarga)
      }), this.predichas.predecir(`lanzar`, this.ahora(), t.id), !0) : (this.espejo.cancelar(e, t.id), !1))
    }
    esquivar(e, t) {
      if (!e.canDash) return !1;
      let n = t.x === 0 && t.z === 0 ? k(e) : t;
      return this.espejo.correr(e, `esquiva`, t => Ke(t, e, n), !0) ? (E(this.ctx, {
        tipo: `esquiva`,
        quien: e,
        desde: e.pos,
        hasta: He(ie(this.ctx), e.pos, n, ce(ie(this.ctx), e))
      }), this.predichas.predecir(`esquivar`, this.ahora()), !0) : !1
    }
    saltar(e) {
      return !e.canJump || !this.espejo.correr(e, `salto`, t => nt(t, e), !0) ? !1 : (E(this.ctx, {
        tipo: `salto`,
        quien: e
      }), this.predichas.predecir(`saltar`, this.ahora()), !0)
    }
    paraAvanzar(e) {
      let t = e && this.espejo.corriendoPredicho(e) ? e.canMove ? e.speed : 0 : void 0,
        n = this.empujeDeLaRegla;
      return this.empujeDeLaRegla = null, {
        ...t === void 0 ? {} : {
          velocidadLocal: t
        },
        ...n ? {
          empujeLocal: n
        } : {}
      }
    }
    eco(e, t) {
      return this.predichas.eco(e, t)
    }
    cancelarVencidas(e, t, n) {
      for (let r of this.predichas.vencidas(t, n)) e && (r.tipo === `lanzar` && r.movimiento ? this.espejo.cancelar(e, r.movimiento) : r.tipo === `esquivar` ? this.espejo.cancelar(e, `esquiva`) : r.tipo === `saltar` && this.espejo.cancelar(e, `salto`))
    }
    seguirEmpuje(e, t) {
      if (!e || !t || !this.espejo.corriendoPredicho(e)) return;
      let n = {
        x: e.x - t.x,
        z: e.z - t.z
      };
      Math.hypot(n.x, n.z) > qr && (this.empujeDeLaRegla = n)
    }
    lanzadores(e, t) {
      let n = this.espejo.lanzadores();
      if (!e) return n;
      let r = this.ahora();
      return this.espejo.corriendoPredicho(e) && (this.finDeLoPredicho = r), r - this.finDeLoPredicho > Zr(t) ? n : new Set([...n, e])
    }
  },
  $r = class {
    gesto = new pt;
    d;
    tickHz;
    seleccionadoEn = 0;
    equipoAnterior = null;
    activoVisto = null;
    apuntaVivo = !1;
    constructor(e) {
      this.d = e, this.tickHz = e.inicio.tickHz ?? 60
    }
    get seleccionado() {
      return this.seleccionadoEn
    }
    get liveAim() {
      return this.apuntaVivo
    }
    jugadorDe(e) {
      return u(e.propio, this.equipoAnterior)
    }
    leer(e, t, n, r) {
      let {
        partida: i,
        prediccion: a
      } = this.d, o = this.cambio(e, n, r), s = t?.moves ?? [];
      if (!o)
        for (let e of n.elegir) e < s.length && (this.seleccionadoEn = e);
      !o && n.rueda !== 0 && (this.seleccionadoEn = jt(this.seleccionadoEn, n.rueda, s.length));
      let {
        x: c,
        z: l
      } = n.mover;
      if (t?.fijarCooldownDeEsquiva(i.esquivaRestante()), n.esquivar && i.esquivaLista()) {
        let n = t !== void 0 && e !== null && a.esquivar(t, {
          x: c,
          z: l
        });
        i.esquivar(t ? k(t) : {
          x: 1,
          z: 0
        }, n)
      }
      return n.saltar && (t && e && a.saltar(t), i.pedir({
        a: `saltar`
      })), me() && n.descansar && i.pedir({
        a: `descansar`
      }), this.lanzar(e, t, n, r), {
        x: c,
        z: l
      }
    }
    cambio(e, t, n) {
      let {
        partida: r,
        hud: i,
        actores: a,
        propioId: o,
        entrenadores: s,
        picker: c
      } = this.d, l = t.cursor, d = r.ultimo;
      if (!d) return !1;
      d.propio.activo !== this.activoVisto && (this.activoVisto !== null && d.propio.activo !== null && (this.equipoAnterior = this.activoVisto), this.activoVisto = d.propio.activo);
      let f = u(d.propio, this.equipoAnterior),
        p = {
          ahora: performance.now() / 1e3,
          ...t.tira,
          rueda: 0,
          tiraForzada: !e && f.equipo.some((e, t) => !e.ko && t !== f.activo)
        },
        m = this.gesto.abierta(p),
        h = this.gesto.paso({
          ...p,
          rueda: m ? t.rueda : 0
        }, f);
      Mt(this.gesto, f);
      let g = {
        espera: d.propio.esperaCambio,
        cambiando: d.propio.cambiando ?? !1,
        enCombate: d.propio.enCombate ?? !1
      };
      (h.tipo === `lanzar` || h.tipo === `rapido`) && (Nt(g, f, h.slot) ? i.avisar(at(g, f, h.slot)) : h.slot !== null && r.pedir({
        a: `cambiar`,
        slot: h.slot,
        ...h.tipo === `lanzar` ? {
          caida: l
        } : {}
      })), t.cambio && (Nt(g, f, t.cambio.slot) ? i.avisar(at(g, f, t.cambio.slot)) : r.pedir({
        a: `cambiar`,
        slot: t.cambio.slot,
        ...t.cambio.caida ? {
          caida: t.cambio.caida
        } : {}
      }));
      let _ = s.get(o);
      return m && _ ? c.draw({
        jugador: f,
        actores: a.retratosDe(o, f.equipo.map(e => e.key)),
        entrenador: _.pos,
        marcado: this.gesto.marcado,
        espera: g.espera,
        eligeEn: null,
        caida: l,
        camX: this.d.camX()
      }, n) : c.hide(), m
    }
    lanzar(e, t, n, r) {
      let {
        partida: i,
        prediccion: a,
        marcar: o
      } = this.d, s = i.ultimo, c = n.lanzar ?? (n.reactivar ? {
        slot: null,
        punto: n.cursor
      } : null), l = (t?.moves ?? [])[c?.slot ?? this.seleccionadoEn], u = s && s.propio.activo !== null ? s.propio.equipo[s.propio.activo] : void 0, d = l && u ? ee(u).indexOf(l.id) : -1;
      c && l && e && d >= 0 && (i.pedir({
        a: `lanzar`,
        slot: d
      }), a.soltarAtaque(t, l, this.alDia(u), c.punto), o(`ataque propio ${l.id}`), this.apuntaVivo = l.apuntaEnVivo === !0 || x.apuntaDuranteCarga), this.dibujarPunteria(t, n, r)
    }
    dibujarPunteria(e, t, n) {
      let {
        ctx: r,
        aimIndicator: i,
        aimAura: a
      } = this.d, o = t.apuntando ? (e?.moves ?? [])[t.apuntando.slot ?? this.seleccionadoEn] : void 0;
      t.apuntando && o && e?.isAlive && !e.isLocked ? (i.draw(r, e, o, t.apuntando.punto, n), v(o, x.auraDeCarga) ? a.draw(e, o, n) : a.hide()) : (i.hide(), a.hide())
    }
    alDia(e) {
      return Xr(e, Yr(this.d.partida.medidas(), this.tickHz))
    }
  },
  ei = .5,
  ti = class {
    vida = new Map;
    pendientes = new Map;
    alPego(e, t, n, r) {
      let i = (this.pendientes.get(e) ?? []).filter(e => r - e.en <= 1);
      this.pendientes.set(e, [...i, {
        quien: t,
        move: n,
        en: r
      }])
    }
    alVida(e, t, n, r, i) {
      let a = this.vida.get(e);
      if (this.vida.set(e, {
          slot: t,
          hp: n
        }), !a || a.slot !== t) return [];
      let o = n - a.hp;
      if (Math.abs(o) < ei) return [];
      if (o > 0) return [{
        tipo: `cura`,
        victima: e,
        cuanto: Math.round(o)
      }];
      let s = Math.round(-o),
        c = (this.pendientes.get(e) ?? []).filter(e => i - e.en <= 1),
        l = c[0];
      return l ? (this.pendientes.set(e, c.slice(1)), [{
        tipo: `golpe`,
        victima: e,
        dano: s,
        quien: l.quien,
        move: l.move,
        conPego: !0
      }]) : (this.pendientes.set(e, c), r.includes(`quemadura`) ? [{
        tipo: `estado`,
        victima: e,
        dano: s,
        cual: `quemadura`
      }] : r.includes(`veneno`) || r.includes(`venenoGrave`) ? [{
        tipo: `estado`,
        victima: e,
        dano: s,
        cual: `veneno`
      }] : [{
        tipo: `golpe`,
        victima: e,
        dano: s,
        quien: void 0,
        move: void 0,
        conPego: !1
      }])
    }
    olvidar(e) {
      this.vida.delete(e), this.pendientes.delete(e)
    }
  };

function ni(e, t) {
  switch (e.e) {
    case `aviso`: {
      let n = t.actorDe(q(e)),
        r = t.movimiento(e.movimiento);
      return !n || !r ? [] : [{
        tipo: `bus`,
        evento: {
          tipo: `lanzo`,
          quien: n,
          move: r,
          destino: e.hacia,
          aura: t.conAura(r)
        }
      }]
    }
    case `lanzo`: {
      let n = t.actorDe(q(e));
      return n ? [{
        tipo: `ataque`,
        quien: n,
        move: t.movimiento(e.movimiento),
        desde: e.desde,
        hacia: e.hacia
      }] : []
    }
    case `pego`: {
      let n = e.alDoble ? L(e.a) : e.a,
        r = t.actorDe(n);
      if (!r) return [];
      let i = e.dano === void 0 ? {} : {
        dano: e.dano,
        efectividad: e.efectividad ?? 1,
        ...e.devolucion ? {
          devolucion: !0
        } : {}
      };
      return [{
        tipo: `golpe`,
        a: r,
        victima: n,
        quien: t.actorDe(e.jugadorId),
        move: t.movimiento(e.movimiento),
        ...i
      }]
    }
    case `esquiva`:
    case `salto`: {
      let n = t.actorDe(q(e));
      return n ? [{
        tipo: `bus`,
        evento: e.e === `esquiva` ? {
          tipo: `esquiva`,
          quien: n,
          desde: e.desde,
          hasta: e.hasta
        } : {
          tipo: `salto`,
          quien: n
        }
      }] : []
    }
    case `baldosa`: {
      let n = t.actorDe(q(e));
      return n ? [{
        tipo: `bus`,
        evento: {
          tipo: `baldosa`,
          a: n,
          desde: e.desde,
          hasta: e.hasta
        }
      }] : []
    }
    case `estado`: {
      let n = t.actorDe(e.jugadorId);
      return n ? [{
        tipo: `estado`,
        a: n,
        jugadorId: e.jugadorId,
        cual: e.cual,
        accion: e.accion
      }] : []
    }
    case `etapa`:
    case `cura`:
    case `danoEstado`:
    case `marca`:
    case `objeto`: {
      let n = t.actorDe(q(e));
      return n ? [{
        tipo: `bus`,
        evento: ri(e, n)
      }] : []
    }
    case `cambio`: {
      let n = e.de === null ? void 0 : t.actorDe(e.jugadorId);
      return [...n ? [{
        tipo: `retirar`,
        jugadorId: e.jugadorId,
        actor: n
      }] : [], {
        tipo: `tirar`,
        jugadorId: e.jugadorId,
        caida: e.caida,
        key: e.key
      }]
    }
    case `ko`: {
      let n = q(e);
      return [{
        tipo: `ko`,
        jugadorId: e.jugadorId,
        pista: n,
        actor: t.actorDe(n)
      }]
    }
    case `fin`:
      return [{
        tipo: `fin`,
        ganador: e.ganador,
        motivo: e.motivo
      }];
    case `fase`: {
      let n = t.actorDe(q(e)),
        r = e.a === void 0 ? void 0 : t.actorDe(e.a);
      return n ? [{
        tipo: `fase`,
        quien: n,
        movimiento: e.movimiento,
        nombre: e.nombre,
        ...r ? {
          a: r
        } : {}
      }] : []
    }
  }
}

function q(e) {
  return e.alDoble ? L(e.jugadorId) : e.jugadorId
}

function ri(e, t) {
  switch (e.e) {
    case `objeto`:
      return {
        tipo: `objeto`, a: t, objeto: e.objeto
      };
    case `etapa`:
      return {
        tipo: `etapa`, a: t, stat: e.stat, cambio: e.cambio
      };
    case `cura`:
      return {
        tipo: `cura`, a: t, cuanto: e.cuanto
      };
    case `danoEstado`:
      return e.cual === `lava` || e.cual === `cerco` ? {
        tipo: e.cual,
        a: t,
        dano: e.dano
      } : {
        tipo: `dano-de-estado`,
        a: t,
        cual: e.cual,
        dano: e.dano,
        n: e.n
      };
    case `marca`:
      switch (e.cual) {
        case `impulso`:
          return {
            tipo: `impulso`, quien: t
          };
        case `mofaBloquea`:
          return {
            tipo: `mofa-bloquea`, a: t
          };
        case `sinEfecto`:
          return {
            tipo: `sin-efecto`, a: t
          };
        default:
          return {
            tipo: e.cual, a: t
          }
      }
  }
}
var ii = {
  quemadura: `quemadura`,
  veneno: `veneno`,
  venenoGrave: `veneno-grave`,
  paralisis: `paralisis`,
  sueno: `sueno`,
  congelado: `congelado`,
  confusion: `confusion`
};

function ai(e, t) {
  return {
    entran: t.filter(t => !e.includes(t)),
    salen: e.filter(e => !t.includes(e))
  }
}

function oi(e) {
  return e?.clase === `especial` ? [`Shoot`, `Charge`, `Attack`] : e?.clase === `estado` ? [`Charge`, `Attack`, `Shoot`] : [`Attack`, `Strike`, `Shoot`]
}
var si = class {
  registro = {
    lanzamientos: [],
    d2: []
  };
  marcador = new ti;
  d;
  constructor(e) {
    this.d = e
  }
  aplicar(e) {
    let {
      ctx: t,
      actores: n,
      espejo: r,
      entrenadores: i
    } = this.d;
    switch (e.tipo) {
      case `bus`:
        E(t, e.evento);
        return;
      case `ataque`:
        return this.ataque(e);
      case `fase`:
        return r.alFase(e.quien, e.movimiento, e.nombre, e.a);
      case `golpe`:
        return this.golpe(e);
      case `estado`:
        for (let t of [e.jugadorId, L(e.jugadorId)]) n.estadoPorEvento(t, e.cual, e.accion);
        return;
      case `retirar`: {
        let t = e.actor.pos;
        i.get(e.jugadorId)?.retirar(() => t, () => {});
        return
      }
      case `tirar`:
        return this.tirar(e);
      case `ko`:
        return this.ko(e.pista, e.jugadorId);
      case `fin`:
        return n.retirarAlFinal?.(i), this.d.alFin(e.ganador, e.motivo)
    }
  }
  marcarVida(e) {
    let {
      ctx: t,
      actores: n,
      manifest: r
    } = this.d, i = this.d.conEventosD2(), a = performance.now() / 1e3;
    for (let o of e) {
      let e = n.actorDe(o.jugadorId);
      if (e) {
        for (let n of this.marcador.alVida(o.jugadorId, o.slot, o.vida * e.maxHp, o.estados, a))
          if (!i || n.tipo === `golpe` && n.conPego) {
            if (n.tipo === `cura`) E(t, {
              tipo: `cura`,
              a: e,
              cuanto: n.cuanto
            });
            else if (n.tipo === `estado`) E(t, {
              tipo: `dano-de-estado`,
              a: e,
              cual: n.cual,
              dano: n.dano,
              n: 0
            });
            else {
              let i = n.quien ?? e,
                a = n.move ? ae(r.efectividad, n.move.tipo, r.pokemon[e.key]?.tipos ?? []) : 1;
              E(t, {
                tipo: `impacto`,
                quien: i,
                a: e,
                dano: n.dano,
                efectividad: a,
                movimiento: n.move?.id,
                desde: i.pos
              })
            }
          }
      }
    }
  }
  ataque(e) {
    let {
      actores: t,
      espejo: n,
      inicio: r
    } = this.d, i = e.quien === t.actorDe(r.jugadorId);
    this.d.marcar(`ataque ${i?`propio`:`ajeno`} ${e.move?.id??`?`}`), i || (e.quien.x = e.desde.x, e.quien.z = e.desde.z), e.quien.faceTowardWorld(e.hacia);
    let a = e.move !== void 0 && n.lanzar(e.quien, e.move, e.hacia, performance.now() / 1e3);
    e.move && Qe(this.d.ctx, e.quien, e.move), a || e.quien.playOnce(...oi(e.move))
  }
  tirar(e) {
    let {
      ctx: t,
      manifest: n,
      entrenadores: r,
      yaAparecieron: i
    } = this.d;
    i.add(e.jugadorId);
    let a = Qt(n, e.key)?.dex,
      o = a === void 0 ? void 0 : {
        data: {
          dex: a
        }
      };
    o && et(t, [o]);
    let s = r.get(e.jugadorId);
    if (s) return void s.tirar(e.caida, () => {}, () => Ze(t, o));
    o && qe(t, o)
  }
  golpe(e) {
    if (e.a.flashTint(16777215, .12), e.dano === void 0) return this.marcador.alPego(e.victima, e.quien, e.move, performance.now() / 1e3);
    let t = e.quien ?? e.a;
    E(this.d.ctx, {
      tipo: `impacto`,
      quien: t,
      a: e.a,
      dano: e.dano,
      efectividad: e.efectividad ?? 1,
      movimiento: e.move?.id,
      desde: t.pos,
      ...e.devolucion ? {
        devolucion: !0
      } : {}
    })
  }
  ko(e, t) {
    let {
      actores: n,
      inicio: r,
      entrenadores: i
    } = this.d, a = n.debilitar(e);
    a && Je(this.d.ctx, a), this.marcador.olvidar(t);
    let {
      jugadores: o
    } = r, s = o.find(e => e.jugadorId === t)?.ladoId;
    i.get(t)?.lamentar();
    for (let e of o) e.ladoId !== s && i.get(e.jugadorId)?.festejar()
  }
};

function ci(e) {
  let t = [];
  return e.isBurned && t.push(`quemadura`), e.isGmax && t.push(`gmax`), e.isPoisoned && t.push(e.isBadlyPoisoned ? `venenoGrave` : `veneno`), e.isParalyzed && t.push(`paralisis`), e.isAsleep && t.push(`sueno`), e.isFrozen && t.push(`congelado`), e.isConfused && t.push(`confusion`), t
}
var li = 1.2,
  J = 3600,
  ui = .05,
  di = .15,
  fi = .3,
  pi = o.options,
  mi = e => e.propio ? `propio` : e.aliado ? `aliado` : `rival`,
  hi = class {
    entradas = new Map;
    reserva = new Map;
    fallidos = new Set;
    bajados = new Map;
    banco = new Map;
    entradaDe = new WeakMap;
    op;
    cerrado = !1;
    constructor(e) {
      this.op = e
    }
    actorDe(e) {
      let t = this.entradas.get(e);
      return t?.actor && t.muriendo === null ? t.actor : void 0
    }
    pistaDe(e) {
      for (let [t, n] of this.entradas)
        if (n.actor === e && n.muriendo === null) return t
    }
    cuerpos() {
      let e = [];
      for (let [t, n] of this.entradas) n.actor && n.muriendo === null && e.push({
        pista: t,
        jugadorId: R(t),
        actor: n.actor,
        rol: n.rol
      });
      return e
    }
    actorVisibleDe(e) {
      return this.entradas.get(e)?.actor ?? void 0
    }
    sincronizar(e, t, n) {
      let r = new Set(e.map(e => e.jugadorId));
      this.reubicar(e, r);
      for (let r of e) {
        let e = this.entradas.get(r.jugadorId);
        e && (e.slot !== r.slot || e.key !== r.key) && e.muriendo === null && (this.quitar(r.jugadorId), e = void 0), (!e || e.muriendo !== null && (e.slot !== r.slot || e.key !== r.key)) && (e && this.quitar(r.jugadorId), e = {
          slot: r.slot,
          key: r.key,
          actor: null,
          cargando: !1,
          fallo: !1,
          estados: [],
          muriendo: null,
          nuevo: !0,
          gracia: 0,
          rol: mi(r),
          sinPaso: di
        }, this.entradas.set(r.jugadorId, e)), e.rol = mi(r), e.actor ? e.muriendo === null && this.seguir(e, e.actor, r, t, n) : this.cargar(r.jugadorId, e, r)
      }
      for (let [e, t] of this.entradas) t.muriendo === null ? !r.has(e) && !t.cargando && this.quitar(e) : (t.muriendo -= n, t.muriendo <= 0 && this.quitar(e))
    }
    seguir(e, t, n, r, i) {
      e.gracia = Math.max(0, e.gracia - i), this.mover(e, t, n, n.propio ? r : null, i), t.velarEnNiebla(n.silueta ? `silueta` : `nitido`), !n.silueta && (this.espejarEstados(e, n.estados), t.hp = Math.max(0, Math.min(t.maxHp, n.vida * t.maxHp)))
    }
    precargar(e, t) {
      let n = `${e}:${t}`;
      if (this.cerrado || this.reserva.has(n) || this.banco.has(n) || this.fallidos.has(n)) return;
      let r = this.op.roster.crearActor(t, this.op.movimientosDe(e, t), void 0, this.op.shinyDe(e, t));
      r.then(e => {
        e.container.visible = !1, this.cerrado || this.bajados.set(n, e)
      }, e => {
        this.reserva.delete(n), this.fallidos.add(n), this.op.alError(e)
      }), this.reserva.set(n, r)
    }
    async prepararEquipo(e, t, n) {
      for (let n of t) this.precargar(e, n);
      await Promise.allSettled(t.map(async t => {
        let r = await this.reserva.get(`${e}:${t}`);
        r && !this.cerrado && await this.op.roster.pedirHojas(r, n(t))
      }))
    }
    estadoPorEvento(e, t, n) {
      let r = this.entradas.get(e),
        i = r?.actor;
      if (r && i && r.muriendo === null) {
        if (r.gracia = fi, t === `mofa`) n === `quita` ? i.curarEstado(`mofa`) : i.taunt(J);
        else {
          let e = yi[t];
          n === `quita` ? (r.estados = r.estados.filter(t => t !== e), X(i, e)) : (r.estados = [...r.estados.filter(t => t !== e && (e !== `venenoGrave` || t !== `veneno`)), e], Z(i, e))
        }
        n !== `quita` && E(this.op.ctx, {
          tipo: `estado`,
          a: i,
          cual: t,
          nuevo: n === `pone`
        })
      }
    }
    retratosDe(e, t) {
      let n = this.entradas.get(e);
      return t.map(t => {
        let r = `${e}:${t}`;
        return n?.actor && n.key === t ? n.actor : this.banco.get(r) ?? (this.reserva.has(r) ? this.bajados.get(r) : void 0)
      })
    }
    debilitar(e) {
      let t = this.entradas.get(e);
      if (t?.actor && t.muriendo === null) return t.muriendo = li, t.actor.hp = 0, t.actor.faint(), t.actor
    }
    cargar(e, t, n) {
      if (t.cargando || t.fallo) return;
      let r = `${e}:${n.key}`,
        i = this.banco.get(r);
      if (i) {
        this.banco.delete(r), i.entrarDesdeBanco({
          hp: n.vida * i.maxHp,
          pp: {},
          cooldowns: {},
          estados: De,
          energia: 1
        }, n.pos.x, n.pos.z, 0), this.colocar(e, t, n, i);
        return
      }
      t.cargando = !0;
      let a = this.reserva.get(r);
      this.reserva.delete(r), this.bajados.delete(r), (a ?? this.op.roster.crearActor(n.key, this.op.movimientosDe(e, n.key), void 0, this.op.shinyDe(e, n.key, n.slot))).then(r => {
        t.cargando = !1, this.cerrado || this.entradas.get(e) !== t ? (this.op.roster.descartar(r), this.cerrado && this.op.roster.flush()) : (gi(r, () => this.entradaDe.get(r)?.muriendo != null), r.respawn(n.pos.x, n.pos.z, 0), this.colocar(e, t, n, r))
      }).catch(e => {
        t.cargando = !1, t.fallo = !0, this.op.alError(e)
      })
    }
    colocar(e, t, n, r) {
      r.container.visible = !0, r.velarEnNiebla(n.silueta ? `silueta` : `nitido`), r.faceTowardWorld({
        x: n.pos.x + Math.cos(n.mira),
        z: n.pos.z + Math.sin(n.mira)
      }), t.actor = r, this.entradaDe.set(r, t), this.op.actores.push(r), t.nuevo && this.op.alAparecer(e, r), t.nuevo = !1
    }
    mover(e, t, n, r, i) {
      let a = n.pos.x - t.x,
        o = n.pos.z - t.z,
        s = Math.hypot(a, o) > ui;
      t.x = n.pos.x, t.z = n.pos.z;
      let c = r && (r.x !== 0 || r.z !== 0) ? r : s ? {
        x: a,
        z: o
      } : null;
      c ? t.faceTowardWorld({
        x: t.x + c.x,
        z: t.z + c.z
      }) : t.isLocked || t.faceTowardWorld({
        x: t.x + Math.cos(n.mira),
        z: t.z + Math.sin(n.mira)
      }), e.sinPaso = s ? 0 : e.sinPaso + i, (!t.isLocked || t.currentAnim === `Idle` || t.isWalking) && (s || !n.propio && e.sinPaso < di ? t.isWalking || t.play(t.walkAnim, !0) : t.isWalking && t.play(`Idle`, !0))
    }
    espejarEstados(e, t) {
      let n = e.actor;
      if (!n || e.gracia > 0) return;
      let {
        entran: r,
        salen: i
      } = ai(e.estados, t);
      if (r.length === 0 && i.length === 0) return;
      e.estados = [...t];
      for (let e of i) t.includes(e) || X(n, e);
      let a = !this.op.estadosPorEvento();
      for (let e of r) Z(n, e), a && E(this.op.ctx, {
        tipo: `estado`,
        a: n,
        cual: ii[e],
        nuevo: !0
      })
    }
    reubicar(e, t) {
      for (let [n, r] of [...this.entradas]) {
        let i = r.actor;
        if (t.has(n) || !i || r.muriendo !== null || r.cargando) continue;
        let a = _i(n),
          o = e.find(e => e.jugadorId === a);
        if (!o || o.key !== r.key || o.slot !== r.slot) continue;
        let s = this.entradas.get(a);
        s ? s.actor && s.muriendo === null && Y(o.pos, i) < Y(o.pos, s.actor) && (this.entradas.set(a, r), this.entradas.set(n, s)) : (this.entradas.delete(n), this.entradas.set(a, r))
      }
      this.emparejarCuerpos(e, t)
    }
    emparejarCuerpos(e, t) {
      for (let n of e) {
        let r = _i(n.jugadorId);
        if (n.jugadorId.endsWith(`#doble`) || !t.has(r)) continue;
        let i = e.find(e => e.jugadorId === r),
          a = this.entradas.get(n.jugadorId),
          o = this.entradas.get(r),
          s = e => e !== void 0 && e.actor !== null && e.muriendo === null && !e.cargando && e.slot === n.slot && e.key === n.key;
        s(a) && !o && Y(i.pos, a.actor) < Y(n.pos, a.actor) ? (this.entradas.delete(n.jugadorId), this.entradas.set(r, a)) : !a && s(o) && Y(n.pos, o.actor) < Y(i.pos, o.actor) ? (this.entradas.delete(r), this.entradas.set(n.jugadorId, o)) : s(a) && s(o) && Y(n.pos, o.actor) + Y(i.pos, a.actor) < Y(n.pos, a.actor) + Y(i.pos, o.actor) && (this.entradas.set(n.jugadorId, o), this.entradas.set(r, a))
      }
    }
    reafirmar(e, t) {
      for (let n of e) {
        let e = this.entradas.get(n.jugadorId),
          r = e?.actor;
        if (!e || !r || e.muriendo !== null || e.slot !== n.slot || e.key !== n.key) continue;
        if (n.silueta) {
          t.has(r) || (r.x = n.pos.x, r.z = n.pos.z);
          continue
        }
        r.hp = Math.max(0, Math.min(r.maxHp, n.vida * r.maxHp));
        let i = ci(r);
        for (let t of i) e.estados.includes(t) || X(r, t);
        for (let t of e.estados) i.includes(t) || Z(r, t);
        let a = this.op.estadosPorEvento(),
          o = n.mofa ?? (!a && void 0);
        o !== void 0 && e.gracia <= 0 && o !== r.isTaunted && (o ? r.taunt(J) : r.curarEstado(`mofa`)), vi(r, n.etapas ?? (a ? {} : void 0)), !t.has(r) && (r.x = n.pos.x, r.z = n.pos.z, (a || n.altura !== void 0 || n.plano !== void 0) && (r.altura = n.altura ?? 0, r.estado = n.plano ?? `suelo`))
      }
    }
    // Battle over (user 13/12/2026): 1 s after the last KO each trainer withdraws its Pokémon, standing or fainted,
    // with the recall beam, so nobody is left on the field (same as battle-scene.js retirarAlFinal, offline)
    retirarAlFinal(e) {
      this.finRetiro || (this.finRetiro = !0, setTimeout(() => {
        if (!this.cerrado)
          for (let [t, n] of [...this.entradas]) {
            // Fainted ones are still there for a moment (muriendo counts down): they get the beam too
            if (!n.actor || n.muriendo === 1 / 0) continue;
            let r = n.actor,
              i = e?.get(R(t)),
              a = () => this.entradas.get(t) === n && this.quitar(t);
            // Infinity: no longer follows the snapshots and is never re-created; quitar takes it out
            n.muriendo === null && r.play?.(`Idle`, !0), n.muriendo = 1 / 0, i ? i.retirar(() => r.pos, a, r) : a()
          }
      }, 1e3))
    }
    quitar(e) {
      let t = this.entradas.get(e);
      if (this.entradas.delete(e), !t?.actor) return;
      let n = this.op.actores.indexOf(t.actor);
      n >= 0 && this.op.actores.splice(n, 1), t.actor.guardarEnBanco(), t.actor.container.visible = !1;
      let r = `${e}:${t.key}`,
        i = this.banco.get(r);
      i && i !== t.actor && this.op.roster.descartar(i), this.banco.set(r, t.actor)
    }
    cerrar() {
      this.cerrado = !0;
      for (let e of [...this.entradas.keys()]) this.quitar(e);
      for (let e of this.banco.values()) this.op.roster.descartar(e);
      this.banco.clear();
      for (let e of this.reserva.values()) e.then(e => {
        this.op.roster.descartar(e), this.op.roster.flush()
      }, () => void 0);
      this.reserva.clear(), this.bajados.clear()
    }
  };

function gi(e, t) {
  let n = e.faint.bind(e);
  e.faint = () => {
    t() && n()
  }
}

function _i(e) {
  return e.endsWith(`#doble`) ? R(e) : L(e)
}

function Y(e, t) {
  return Math.hypot(e.x - t.x, e.z - t.z)
}

function vi(e, t) {
  if (t)
    for (let n of pi) {
      let r = (t[n] ?? 0) - e.stageOf(n);
      r !== 0 && e.changeStat(n, r, J, le.max)
    }
}
var yi = {
  quemadura: `quemadura`,
  veneno: `veneno`,
  "veneno-grave": `venenoGrave`,
  paralisis: `paralisis`,
  sueno: `sueno`,
  congelado: `congelado`,
  confusion: `confusion`
};

function X(e, t) {
  e.curarEstado(t === `venenoGrave` ? `veneno` : t)
}

function Z(e, t) {
  switch (t) {
    case `quemadura`:
      e.burn(J);
      return;
    case `veneno`:
      e.poison(!1);
      return;
    case `venenoGrave`:
      e.poison(!0);
      return;
    case `paralisis`:
      e.paralyze(J);
      return;
    case `sueno`:
      e.sleep(J);
      return;
    case `congelado`:
      e.freeze(J);
      return;
    case `confusion`:
      e.confuse(0, J);
      return
  }
}

function bi(e, t, n) {
  let r = {
      koPropios: 0,
      koRivales: 0
    },
    i = new Map(t.jugadores.map(e => [e.jugadorId, e.ladoId])),
    a = !1;
  return {
    cuenta: r,
    soltar: e(e => {
      if (!(e.t !== `eventos` || a)) {
        for (let o of e.eventos)
          if (o.e === `ko`) i.get(o.jugadorId) === t.ladoId ? r.koPropios++ : r.koRivales++;
          else if (o.e === `cambio` && o.jugadorId === t.jugadorId && o.de !== null) n.alCambio();
        else if (o.e === `fin`) {
          a = !0, n.alFin(o, r);
          return
        }
      }
    })
  }
}
var xi = 3e3,
  Q = 1200,
  Si = 3e3,
  Ci = 1500,
  wi = 1e3,
  Ti = 2,
  Ei = 1500;
async function Di(e, t) {
  let n = await rn({
    renderer: e.app.renderer,
    manifest: e.manifest,
    propios: e.c.equipo,
    topeMs: t,
    cancelado: () => e.cerrado() || e.partida.fin !== null,
    progreso: t => e.carga.paso(`efectos`, t)
  }).catch(e => (console.warn(`No se pudo ensayar los efectos`, e), null));
  return n ? n.hojasPorEspecie : new Map
}
async function Oi(e, t) {
  e.carga.esperando();
  let n = e.c.inicioEn + t + Si,
    r = -1 / 0;
  for (; !e.cerrado() && !e.partida.fin && (e.partida.ultimo?.tick ?? -1) <= e.c.inicio.tick && performance.now() < n;) performance.now() - r >= wi && (e.c.cliente.listo(!0), r = performance.now()), await O()
}
async function ki(e, t, n) {
  let r = e.partida.ultimo?.propio.equipo.filter(e => !e.ko).map(e => e.key) ?? e.c.equipo.map(e => e.key),
    i = Math.min(Ci, n - performance.now());
  if (r.length === 0 || i <= 0) return;
  let a = Vt(en(e.c.equipo, e.partida.ultimo).map(e => ({
    key: e,
    shiny: !1
  })));
  await Promise.race([Promise.all([e.actores.prepararEquipo(e.c.inicio.jugadorId, r, e => t.get(e) ?? []), a]), new Promise(e => setTimeout(e, i))])
}
async function Ai(e) {
  e.partida.reanclar(), e.velo.hidden = !0, e.velo.classList.remove(`cargando`), e.ajustar(), e.app.renderer.render(e.app.stage);
  for (let e = 0; e < Ti; e++) await O()
}
async function ji(e) {
  i(en(e.c.equipo, e.partida.ultimo));
  let t = e.c.inicio.esperaCargaMs,
    n = t === void 0 ? xi : Math.max(0, t - (performance.now() - e.c.inicioEn) - Q),
    r = n > 0 ? await Di(e, n) : new Map;
  if (e.cerrado() || (e.carga.paso(`equipo`), await ki(e, r, t === void 0 ? performance.now() + Ci : e.c.inicioEn + t - Q / 2), e.cerrado()) || (e.carga.paso(`calentar`), await e.armada.calentar(e.app.stage), e.cerrado())) return;
  let a = t === void 0 ? Ei : Math.min(Ei, e.c.inicioEn + t - Q / 2 - performance.now());
  await e.roster.subirHojas(O, a, () => !e.cerrado()), !e.cerrado() && (t !== void 0 && await Oi(e, t), !e.cerrado() && (await esperarMusicaDePelea(), !e.cerrado() && (await Ai(e), !e.cerrado() && (e.input.endFrame(), e.app.ticker.start()))))
}
var Mi = new Set([`aviso`, `lanzo`, `fase`]),
  Ni = 400,
  Pi = 300,
  Fi = 4e3,
  Ii = 1.6,
  Li = class {
    p;
    c;
    partida;
    datos;
    input;
    ctx;
    ladoDe = new Map;
    entrenadores;
    rivalPrincipal;
    retratos;
    yaAparecieron = new Set;
    fichaEnNiebla = new yt;
    actores;
    espejo;
    prediccion;
    reintentosAjenos = [];
    frenarPrecarga = () => {};
    demoraDePrecarga;
    controles;
    tactil;
    mando = xt();
    subida = 0;
    dibujo;
    modoCamara = _t(new URLSearchParams(location.search).get(`camara`));
    dependencias;
    vigia;
    seguimiento;
    eventosDeRed;
    carga;
    medir = null;
    proximasMedidas = 0;
    camX = 0;
    zoom = 1;
    zoomIndex = S.initialIndex;
    dioramaBase = {
      x: 0,
      y: 0
    };
    filtersKey = ``;
    activa = !0;
    termino = !1;
    cerrado = !1;
    constructor(e) {
      this.p = e, this.c = e.c, this.partida = e.partida, this.datos = Jt(e.manifest), this.input = new bt(ot(() => this.activa)), e.modo.controles && this.input.attachPointer(e.app.canvas), this.ctx = this.crearContexto(), $e(this.ctx), Xe(this.ctx), vt(this.ctx, () => this.actores.actorDe(this.propioId)), Be(this.ctx).escuchar(t => {
        t.tipo === `objeto` && t.a === this.actores.actorDe(this.propioId) && e.hud.anunciarObjeto(t.objeto)
      }), this.entrenadores = this.crearEntrenadores(), this.rivalPrincipal = this.c.inicio.jugadores.find(e => e.ladoId !== this.c.inicio.ladoId)?.jugadorId, this.retratos = er(this.c.inicio).filter(e => this.entrenadores.has(e)).map(e => ({
        id: e,
        inset: new gt
      })), e.app.stage.addChild(e.escena.diorama, e.escena.fx.overlay, ...this.retratos.map(e => e.inset.container)), e.app.stage.filterArea = e.app.screen, this.actores = this.crearActores(), this.espejo = this.crearEspejo(), this.prediccion = new Qr(this.ctx, this.espejo, this.c.inicio.jugadorId), this.controles = new $r({
        partida: this.partida,
        prediccion: this.prediccion,
        ctx: this.ctx,
        actores: this.actores,
        entrenadores: this.entrenadores,
        picker: e.escena.picker,
        aimIndicator: e.escena.aimIndicator,
        aimAura: e.escena.aimAura,
        hud: e.hud,
        propioId: this.propioId,
        inicio: this.c.inicio,
        camX: () => this.camX,
        marcar: e => {}
      }), this.tactil = this.crearTactil(), this.tactil.fuente.gestos.oyenteDeGestos = e => this.seguimiento?.gesto(e), this.dibujo = new si({
        ctx: this.ctx,
        actores: this.actores,
        espejo: this.espejo,
        entrenadores: this.entrenadores,
        yaAparecieron: this.yaAparecieron,
        inicio: this.c.inicio,
        manifest: e.manifest,
        conEventosD2: () => this.conEventosD2(),
        alFin: (e, t) => this.mostrarFin(e, t),
        marcar: e => {}
      }), this.demoraDePrecarga = setTimeout(() => this.precargar(), Fi), this.dependencias = {
        actorDe: e => this.actores.actorDe(e),
        movimiento: e => this.datos.movimientos([e])[0],
        conAura: e => v(e, x.auraDeCarga)
      }, this.vigia = new jr(this.c.cliente, this.c.inicio, () => performance.now()), this.seguimiento = this.crearSeguimiento(), this.eventosDeRed = this.contarEventos(), document.addEventListener(`visibilitychange`, this.alOcultar), e.dom.barra.alSalir(() => this.termino || e.modo.espectador || e.dom.velo.classList.contains(`cargando`), e => {
        this.termino || this.c.cliente.salirDeLaSala(), this.terminar({
          tipo: `home`,
          ...e ? {
            aviso: Zt()
          } : {}
        })
      }), e.app.ticker.add(e => this.frame(e.deltaTime)), e.app.ticker.add(t => this.seguimiento?.cuadro(t.elapsedMS, t.lastTime, e.escena.fx.activeEffects, this.zoomIndex)), this.carga = ji({
        c: this.c,
        app: e.app,
        manifest: e.manifest,
        partida: this.partida,
        actores: this.actores,
        roster: e.escena.roster,
        ctx: this.ctx,
        input: this.input,
        armada: e.escena.armada,
        velo: e.dom.velo,
        carga: e.carga,
        cerrado: () => this.cerrado,
        ajustar: e.encaje.ajustar,
        alMedidor: e => {
          this.medir = e
        }
      }).catch(e => console.error(`No se pudo arrancar la partida en red`, e))
    }
    get propioId() {
      return this.c.inicio.jugadorId
    }
    cursorWorld() {
      let {
        mouse: e
      } = this.input, t = this.p.encaje.cssScale;
      return this.alMundo(e.x / t, e.y / t)
    }
    alMundo(e, t) {
      return se((e - this.dioramaBase.x) / this.zoom, (t - this.dioramaBase.y) / this.zoom, this.camX)
    }
    cursorPropio() {
      return this.mando && this.tactil.modo === `mando` ? this.mando.cursor() : this.tactil.activo ? this.tactil.fuente.cursor() : this.cursorWorld()
    }
    crearContexto() {
      let {
        escena: e
      } = this.p;
      return {
        fx: e.fx,
        actors: e.actors,
        matriz: this.p.manifest.efectividad,
        mapa: this.partida.mapa,
        aimOf: e => this.controles.liveAim && e === this.actores.actorDe(this.propioId) ? this.cursorPropio() : void 0,
        viewer: () => this.actores.actorDe(this.propioId),
        ladoDe: e => this.ladoDe.get(e)
      }
    }
    crearEntrenadores() {
      let e = new Map,
        {
          jugadores: t
        } = this.c.inicio;
      for (let n of t) {
        let r = t.filter(e => e.ladoId === n.ladoId);
        e.set(n.jugadorId, new Ye(this.ctx, String(n.ladoId), n.jugadorId, n.ladoId === 0 ? `izquierda` : `derecha`, {
          indice: r.indexOf(n),
          de: r.length,
          skin: n.skin
        }))
      }
      return e
    }
    conEventosD2() {
      return this.p.modo.espectador || this.partida.ultimo?.propio.enCombate !== void 0
    }
    crearActores() {
      let {
        c: e,
        partida: t
      } = this;
      return new hi({
        roster: this.p.escena.roster,
        ctx: this.ctx,
        actores: this.p.escena.actors,
        movimientosDe: (n, r) => n === e.inicio.jugadorId ? t.ultimo ? Object.keys(t.ultimo.propio.equipo.find(e => e.key === r)?.pp ?? {}) : e.equipo.find(e => e.key === r)?.movimientos ?? [] : [],
        shinyDe: (n, r, i) => {
          let a = R(n),
            o = a === e.inicio.jugadorId ? t.ultimo ? t.ultimo.propio.equipo.findIndex(e => e.key === r) : e.equipo.findIndex(e => e.key === r) : -1;
          return _(e.inicio.jugadores.find(e => e.jugadorId === a)?.shiny, o >= 0 ? o : i)
        },
        alAparecer: (t, n) => {
          let r = R(t);
          this.ladoDe.set(n, e.inicio.jugadores.find(e => e.jugadorId === r)?.ladoId ?? 0), t === r && (this.yaAparecieron.has(r) || this.entrenadores.get(r)?.tirar(n.pos, () => {}, () => {}), this.yaAparecieron.add(r))
        },
        estadosPorEvento: () => this.conEventosD2(),
        alError: e => console.error(`No se pudo cargar un Pokémon de la partida`, e)
      })
    }
    crearEspejo() {
      return new Gr({
        ctx: this.ctx,
        modulo: Kt,
        apuntarDe: e => {
          if (e === this.actores.actorDe(this.propioId)) return this.controles.liveAim ? this.cursorPropio() : void 0;
          let t = this.actores.pistaDe(e);
          return t === void 0 ? void 0 : Lr(this.partida.alDia(t))
        },
        alError: e => console.error(`No se pudo dibujar un movimiento de la partida`, e),
        alCortado: e => {
          e === this.actores.actorDe(this.propioId) && this.p.hud.avisar(be().hud.concentracionRota, Ii, `fuerte`)
        }
      })
    }
    crearTactil() {
      let {
        dom: e,
        hud: t,
        escena: n,
        encaje: r,
        modo: i
      } = this.p;
      return new Dt({
        capaHud: e.capaHud,
        marcados: [t.el, e.raiz],
        picker: n.picker,
        conControles: i.controles,
        bancoBajo: g(this.c.inicio.jugadores),
        alCambiar: (t, n) => {
          this.subida = t ? 28 : 0, r.capaTactil = n, r.ajustar(), w(e.raiz)
        }
      })
    }
    contextoTactil(e) {
      let t = this.partida.ultimo;
      return {
        actor: e?.isAlive ? {
          pos: e.pos,
          mirando: k(e),
          moves: e.moves,
          tomado: e.isLocked
        } : null,
        banco: t ? wt(this.controles.jugadorDe(t)) : [],
        alMundo: e => this.alMundo(e.x, e.y)
      }
    }
    precargar() {
      let e = e => new Promise(e => {
        typeof requestIdleCallback == `function` ? requestIdleCallback(() => e(), {
          timeout: Pi
        }) : setTimeout(e, Pi)
      }).then(() => Rt(e));
      this.frenarPrecarga = Kr(Object.keys(It), e, 2)
    }
    crearSeguimiento() {
      let {
        c: e
      } = this;
      if (!this.p.modo.telemetria) return null;
      let t = e.cliente.actual.sala;
      return new At({
        renderer: this.p.app.renderer,
        lanzamientos: Ot(this.ctx, e => e === this.actores.actorDe(this.propioId)),
        modo: t?.modo ?? (e.inicio.jugadores.length > 2 ? `2v2` : `1v1`),
        nivel: e.inicio.jugadores.some(e => e.bot) ? t?.nivelBot ?? null : null,
        formato: t?.titulares ?? 3,
        mapa: e.inicio.mapa ?? null,
        estado: () => this.eventosDeRed.cuenta,
        eventos: Et(this.ctx, e => e === this.actores.actorDe(this.propioId)),
        entrada: () => Lt(this.tactil.modo)
      })
    }
    contarEventos() {
      let {
        c: e
      } = this;
      return bi(t => e.cliente.alMensaje(t), e.inicio, {
        alCambio: () => this.seguimiento?.cambio(),
        alFin: (t, n) => this.seguimiento?.terminar({
          ...n,
          resultado: m(t.ganador, e.inicio.ladoId),
          motivo: t.motivo,
          duracionS: Math.max(0, t.tick - e.inicio.tick) / (e.inicio.tickHz ?? 60)
        })
      })
    }
    terminar(e) {
      this.cerrado || (this.cerrar(), this.c.alSalir(e))
    }
    mostrarFin(e, t) {
      if (this.termino) return;
      this.termino = !0, this.tactil.apagar(), a(`resultado`);
      let {
        c: n
      } = this, r = this.p.modo.espectador ? tr(n.inicio, e, t) : null, i = m(e, n.inicio.ladoId);
      !this.p.modo.espectador && i === `ganaste` && Te();
      let o = r ? {} : {
          resultado: i
        },
        s = $t({
          resultado: i,
          mirado: r,
          motivo: t
        }, {
          otra: n.cliente.abierto ? () => this.terminar({
            tipo: `sala`,
            revancha: !r,
            ...o
          }) : null,
          salir: () => this.terminar({
            tipo: `home`,
            resultado: i
          }),
          historia: !1
        }, te(n.inicio, this.partida.ultimo));
      Gi(this.p.dom, s, this.p.app.canvas), (s.querySelector(`[data-foco=primario]`) ?? s.querySelector(`button`))?.focus({
        preventScroll: !0
      })
    }
    pasoDeReconexion() {
      let e = this.vigia.paso(),
        {
          velo: t
        } = this.p.dom;
      if (e.perdida) return this.terminar({
        tipo: `home`,
        aviso: e.perdida
      });
      e.aviso && this.p.hud.avisar(e.aviso.texto, e.aviso.segundos), e.volvio && (t.hidden = !0, this.tactil.fuente.reiniciar(), this.prediccion.predichas.olvidar()), e.cartel && Gi(this.p.dom, Xt(e.cartel), this.p.app.canvas)
    }
    alOcultar = () => {
      document.hidden && this.partida.soltar(this.cursorPropio())
    };
    frame(e) {
      let t = Math.min(e, 6),
        n = t / 60,
        r = this.actores.actorDe(this.propioId),
        i = this.entrada(r, n),
        a = performance.now(),
        o = this.partida.medidas();
      this.seguimiento?.red(o, this.vigia.reconexion), this.eventos(a), this.prediccion.cancelarVencidas(r, a, o.rtt);
      let s = this.partida.propio(),
        c = this.vistas(s);
      if (this.actores.sincronizar(c, i, n), this.alinearSet(this.actores.actorDe(this.propioId)), this.dibujo.marcarVida(c), this.pasoDeReconexion(), this.cerrado) return;
      let l = this.mundo(t, n, () => {
        this.prediccion.seguirEmpuje(s ? this.actores.actorDe(this.propioId) : void 0, s?.pos), this.actores.reafirmar(c, this.prediccion.lanzadores(r, o.rttMediano))
      });
      this.encuadrar(l, n), this.pintarHud(n), this.p.dom.barra.calidad.pintar(o), this.pintarMedidas(a, o)
    }
    alinearSet(e) {
      let t = this.partida.ultimo,
        n = t && t.propio.activo !== null ? t.propio.equipo[t.propio.activo] : void 0,
        r = e ? ne(e.key, e.moves, n, this.datos) : null;
      e && r && e.setMoves(r)
    }
    entrada(e, t) {
      let n = this.cursorPropio(),
        r = this.partida.propio(),
        i = this.prediccion.paraAvanzar(e),
        a = this.leerMando(e, n),
        o = a ? this.controles.leer(r, e, a, t) : {
          x: 0,
          z: 0
        };
      this.partida.avanzar({
        mover: o,
        apuntar: a?.cursor ?? n,
        apuntaCaida: a?.tira.tabApretado ?? !1,
        ...i
      });
      let s = this.partida.ultimo;
      return s && s.propio.equipo.forEach((e, t) => {
        t !== s.propio.activo && !e.ko && this.actores.precargar(this.propioId, e.key)
      }), this.espejo.reintentar(performance.now() / 1e3), o
    }
    leerMando(e, t) {
      let n = this.tactil.girar(),
        r = this.mando !== null && this.tactil.modo === `mando`,
        i = kt({
          juega: !this.termino && this.p.modo.controles,
          tactil: this.tactil.activo,
          vertical: n,
          mando: r
        });
      return i === `teclado` ? Tt(this.input, t) : i === null ? null : (this.input.takeWheelSteps(), i === `mando` && this.mando ? this.mando.leer(this.contextoTactil(e)) : this.tactil.leer(this.contextoTactil(e)))
    }
    eventos(e) {
      let t = [...this.reintentosAjenos.splice(0).filter(t => e <= t.hasta).map(e => e.e), ...this.partida.tomarEventos()];
      for (let n of t) {
        if (this.prediccion.eco(n, e)) continue;
        let t = ni(n, this.dependencias);
        t.length === 0 && Mi.has(n.e) && `jugadorId` in n && n.jugadorId !== this.propioId && this.reintentosAjenos.push({
          e: n,
          hasta: e + Ni
        });
        for (let e of t) this.dibujo.aplicar(e)
      }
    }
    vistas(e) {
      let t = this.espejo.lanzadores();
      return [...e ? [e] : [], ...this.partida.ajenos().map(e => {
        let n = this.actores.actorDe(e.jugadorId);
        return n && t.has(n) ? Rr(e, this.partida.alDia(e.jugadorId)) : e
      })]
    }
    mundo(e, t, n) {
      let {
        escena: r
      } = this.p, {
        actors: i,
        fx: a
      } = r, o = this.seguirConLaCamara(e);
      r.arena.update(this.camX, t);
      for (let e of this.entrenadores.values()) e.update(t);
      for (let t of i) t.update(e);
      a.camX = this.camX, a.update(t), n();
      let s = `${+!!a.heat.active}${+!!a.lens.active}`;
      s !== this.filtersKey && (this.filtersKey = s, this.p.app.stage.filters = a.screenFilters);
      for (let e of i) e.applyProjection(this.camX);
      return r.escenario?.update(this.camX, t, i, this.actores.actorDe(this.propioId), this.partida.segundosDelServidor() ?? void 0), o
    }
    seguirConLaCamara(e) {
      let {
        modo: t
      } = this.p, n = this.rivalPrincipal ? this.actores.actorDe(this.rivalPrincipal) ?? this.actores.actorDe(L(this.rivalPrincipal)) : void 0, r = t.espectador ? $n(this.c.inicio, e => this.actores.actorDe(e)) : null, i = r ? r.foco : this.actores.actorDe(this.propioId) ?? n, a = r ? r.otro : n;
      return i && (this.camX = lt(this.camX, ut(t.camara === `ambos` ? `ambos` : this.modoCamara, i, a && a !== i ? a : void 0, ht(this.partida.mapa.halfWidth)), e)), i
    }
    encuadrar(e, t) {
      let {
        escena: n,
        encaje: r
      } = this.p, {
        diorama: i,
        fx: a
      } = n, {
        input: o
      } = this, s = +!!o.justPressed(Pt(`acercar`)) - !!o.justPressed(Pt(`alejar`));
      this.zoomIndex = Math.min(S.levels.length - 1, Math.max(0, this.zoomIndex + s)), this.zoom = S.levels[this.zoomIndex] ?? 1, ft(i, this.zoom, e?.bodyScreenPoint ?? {
        x: b.width / 2,
        y: b.height / 2
      }), i.y -= this.subida, this.dioramaBase.x = i.x, this.dioramaBase.y = i.y;
      for (let e of this.retratos) e.inset.draw(this.entrenadores.get(e.id), this.dioramaBase, this.zoom, t);
      let c = a.shakeOffset(),
        {
          x: l,
          y: u
        } = this.dioramaBase;
      r.marcas?.dibujar(rr(this.actores.cuerpos(), this.c.inicio.jugadores, this.propioId), e => ({
        x: l + c.x + e.x * this.zoom,
        y: u + c.y + e.y * this.zoom
      })), i.position.set(i.x + c.x, i.y + c.y), o.endFrame(), n.roster.subirUnaHoja(), n.roster.flush()
    }
    pintarHud(e) {
      let t = this.partida.ultimo,
        {
          hud: n,
          hudEquipos: r
        } = this.p,
        i = this.conObjetoPropio(t ? f({
          snap: t,
          datos: this.datos,
          seleccionado: this.controles.seleccionado,
          elegido: this.controles.gesto.elegido(this.controles.jugadorDe(t)),
          jugadores: this.c.inicio.jugadores,
          esquiva: this.partida.esquivaRestante()
        }) : null),
        a = t?.rivales.find(e => e.jugadorId === this.rivalPrincipal) ?? t?.rivales[0],
        o = a?.slots.find(e => e.visto && e.activo),
        s = i && a ? this.fichaEnNiebla.ajustar(i, !!this.partida.mapa.niebla && !a.actor && !a.doble, o?.visto ? o.key : void 0) : i,
        c = this.partida.ultimaMirada;
      if (s && t) {
        n.render(s, e);
        let r = !t.propio.actor && t.propio.equipo.some((e, n) => !e.ko && n !== t.propio.activo);
        this.tactil.pintar(s, wt(this.controles.jugadorDe(t)), r)
      } else c && n.renderEspectador(d(c, this.datos), e);
      r.render(t ? l(t, this.c.inicio.jugadores, this.datos) : null, e)
    }
    conObjetoPropio(e) {
      let t = this.partida.ultimo?.propio,
        n = t?.activo ?? null,
        r = n === null ? void 0 : this.c.equipo[n];
      return !e || !r?.equipable || r.key !== t?.equipo[n ?? -1]?.key ? e : {
        ...e,
        propio: {
          ...e.propio,
          objeto: r.equipable
        }
      }
    }
    pintarMedidas(e, t) {
      let {
        medidasEl: n
      } = this.p.dom;
      if (!n || e < this.proximasMedidas) return;
      this.proximasMedidas = e + 1e3;
      let r = this.partida.latenciaDeGolpes().recibido;
      n.textContent = `RTT ${t.rtt===null?`—`:Math.round(t.rtt)} ms · tick ${t.ultimoSnapshot??`—`} · retardo ${t.retardo} · correcciones ${t.correcciones.suaves+t.correcciones.saltos} · golpe recibido ${r.tickMediana??`—`} ms (p95 ${r.tickP95??`—`}, n ${r.n})`
    }
    instalarDev() {}
    cerrar() {
      if (this.cerrado) return;
      this.cerrado = !0, this.activa = !1, a(`resultado`);
      let {
        app: e,
        encaje: t,
        hud: n,
        hudEquipos: r,
        dom: i,
        escena: o
      } = this.p;
      window.dispatchEvent(new Event(`blur`)), this.input.destruir(), this.tactil.soltar(), t.capaTactil = null, this.eventosDeRed.soltar(), this.seguimiento?.terminar({
        ...this.eventosDeRed.cuenta,
        resultado: this.vigia.reconexion.fase === `perdida` ? `perdida` : `abandono`
      }), this.vigia.cerrar(), this.p.quitarMensajes(), document.removeEventListener(`visibilitychange`, this.alOcultar), window.removeEventListener(`resize`, t.ajustar), e.ticker.stop(), clearTimeout(this.demoraDePrecarga), this.frenarPrecarga(), this.actores.cerrar(), o.roster.flush(), n.limpiar(), r.limpiar(), t.marcas?.cerrar(), i.raiz.remove(), this.carga.finally(() => e.destroy({
        removeView: !0
      }, {
        children: !0
      }))
    }
  };

function Ri(e) {
  return {
    key: e.key,
    texto: e.key === null ? `?` : null,
    ko: e.ko,
    activo: e.activo
  }
}

function zi(e) {
  let t = e.activo;
  return t ? t.ps ? `${Oe(t.ps.hp)}/${Oe(t.ps.maxHp)}` : ke(t.vida) : ``
}

function Bi(e, t) {
  let n = e.huecos.map(e => `${e.key??`?`}:${+!!e.ko}:${+!!e.activo}:${+!!e.shiny}`).join(`,`);
  return `${e.jugadorId}|${e.apodo}|${+!!e.bot}|${e.skin??``}|${t&&e.activo?e.activo.key:``}|${n}`
}
var Vi = {
    ancho: 26,
    alto: 24
  },
  Hi = class {
    el = T(`div`, {
      class: `hud-equipos`
    });
    bloques = [null, null, null];
    sucio = !1;
    render(e, t) {
      [
        [e?.companero, `companero`, !0],
        [e?.rivales[0], `principal`, !1],
        [e?.rivales[1], `segundo`, !0]
      ].forEach(([e, n, r], i) => this.renderBloque(i, e ?? null, n, r, t)), this.sucio && (this.sucio = !1, w(this.el))
    }
    limpiar() {
      this.el.replaceChildren(), this.bloques = [null, null, null]
    }
    renderBloque(e, t, n, r, i) {
      let a = this.bloques[e] ?? null,
        o = t ? Bi(t, r) : ``,
        s = a;
      if ((a?.estructura ?? ``) !== o && (a?.raiz.remove(), s = t ? this.armar(t, n, r, o) : null, s && (this.el.append(s.raiz), this.sucio = !0), this.bloques[e] = s), !s || !t?.activo) return;
      s.barra?.pintar(t.activo.vida, i);
      let c = zi(t);
      s.numero && s.numero.textContent !== c && (s.numero.textContent = c)
    }
    armar(e, t, n, r) {
      let i = e.lado === `rival`,
        a = e.skin ?? (i ? `azul` : `rojo`),
        o = n ? e.activo : null,
        s = o ? ge(i, 6, 5) : null,
        c = o ? T(`span`, {
          class: `num-activo`
        }) : null,
        l = T(`div`, {
          class: `datos`
        }, T(`span`, {
          class: `fila-apodo`
        }, T(`span`, {
          class: `apodo contorno-txt`
        }, e.apodo), e.bot ? T(`span`, {
          class: `chip-bot`
        }, `BOT`) : null), o ? T(`div`, {
          class: `fila-activo`
        }, T(`span`, {
          class: `nom contorno-txt`
        }, o.nombre), c) : null, s?.el ?? null);
      return {
        raiz: T(`div`, {
          class: `bloque-equipo ${i?`rival`:`propio`} ${t}`,
          "data-forma": i ? `\\ |` : `| /`
        }, Bt(a, e.lado), l, T(`div`, {
          class: `huecos`
        }, ...e.huecos.map(e => Ui(e, i)))),
        estructura: r,
        barra: s,
        numero: c
      }
    }
  };

function Ui(e, t) {
  let n = Ri(e),
    r = `hueco-equipo${n.activo?` activo`:``}${n.ko?` ko`:``}${n.key===null?` oculto`:``}`;
  return T(`span`, {
    class: r,
    "data-forma": `/ /`
  }, n.key === null ? T(`span`, {
    class: `incognita`
  }, n.texto ?? `?`) : Ut(n.key, t ? `rival` : `propio`, 1, Vi.ancho, Vi.alto, void 0, e.shiny === !0), n.ko ? T(`span`, {
    class: `x`
  }, `×`) : null)
}
var Wi = class {
  cssScale = 1;
  marcas = null;
  capaTactil = null;
  app;
  hud;
  dom;
  constructor(e, t, n) {
    this.app = e, this.hud = t, this.dom = n
  }
  ajustar = () => {
    this.cssScale = ct(this.app), C(this.hud.el, this.app.canvas), this.marcas && C(this.marcas.el, this.app.canvas), this.capaTactil && C(this.capaTactil, this.app.canvas), $(this.dom, this.app.canvas)
  }
};

function $(e, t) {
  let n = t?.isConnected ? e => C(e, t) : e => void Ee(e);
  n(e.barra.el);
  for (let t of e.velo.querySelectorAll(`:scope > .escenario`)) n(t)
}

function Gi(e, t, n) {
  e.velo.replaceChildren(t), e.velo.hidden = !1, $(e, n), w(e.velo)
}
async function Ki(e) {
  a(`pelea`);
  let t = () => e.velocidadFija ?? 150,
    n = () => [],
    r = new Jn(e.cliente.canalDePartida(), {
      inicio: e.inicio,
      velocidadDe: e => t(e),
      tiposDe: e => n(e)
    }, () => performance.now());
  for (let t of e.previos) r.recibir(t);
  let i = e.cliente.alMensaje(e => r.recibir(e)),
    o = () => {
      i()
    },
    s = () => void 0;
  try {
    return await qi(e, r, o, (e, r) => {
      t = e, n = r
    }, e => {
      s = e
    })
  } catch (e) {
    throw s(), o(), e
  }
}
async function qi(e, t, n, r, i) {
  let a = await he();
  r(Yt(a, e.velocidadFija), e => Qt(a, e)?.tipos ?? []);
  let o = Zn(e.inicio),
    s = Ji(o),
    {
      app: c,
      recursos: l,
      carga: u,
      nombreDeArena: d
    } = await Xi(e, t.mapa, s),
    f = new mt;
  f.ponerArena(d);
  let p = Xn(e.inicio.jugadores, e.inicio.espectador ? null : e.inicio.ladoId, e.cliente.actual.sala?.nivelBot ?? null);
  f.ponerDuenos(p.izquierda, p.derecha);
  let m = new Hi;
  f.el.append(m.el), s.capaHud.appendChild(f.el);
  let h = new Wi(c, f, s);
  h.ajustar(), window.addEventListener(`resize`, h.ajustar), i(() => {
    window.removeEventListener(`resize`, h.ajustar), c.destroy({
      removeView: !0
    }, {
      children: !0
    }), s.raiz.remove()
  });
  let g = await Zi(c, a, t.mapa, l);
  h.marcas = new cr(g.fx.floor), s.capaHud.insertBefore(h.marcas.el, f.el), h.ajustar();
  let _ = new Li({
    c: e,
    partida: t,
    quitarMensajes: n,
    manifest: a,
    modo: o,
    dom: s,
    app: c,
    encaje: h,
    hud: f,
    hudEquipos: m,
    escena: g,
    carga: u
  });
  return {
    cerrar: () => _.cerrar()
  }
}

function Ji(e) {
  let t = T(`section`, {
    class: `arena-red`
  });
  t.classList.toggle(`mirando`, e.espectador);
  let n = T(`div`, {
      class: `lienzo-red`
    }),
    r = T(`div`, {
      class: `hud-red`
    }),
    i = T(`div`, {
      class: `velo-red`,
      hidden: ``
    }),
    a = lr(e.espectador);
  return t.append(n, r, i, a.el), document.body.appendChild(t), w(a.el), {
    raiz: t,
    lienzo: n,
    capaHud: r,
    velo: i,
    barra: a,
    medidasEl: null
  }
}

function Yi(e) {
  let t = () => $(e, null);
  return window.addEventListener(`resize`, t), () => window.removeEventListener(`resize`, t)
}
async function Xi(t, n, r) {
  let {
    raiz: i,
    velo: a
  } = r, o = !1, s = Yi(r);
  r.barra.alSalir(() => !0, () => {
    o = !0, s(), t.cliente.salirDeLaSala(), i.remove(), t.alSalir({
      tipo: `home`
    })
  }), e.defaultOptions.scaleMode = `nearest`;
  let c = new Ue,
    l = _e(ve(n)),
    u = _r(t.inicio, l);
  a.classList.add(`cargando`), Gi(r, u.el, null);
  try {
    await c.init({
      width: b.width,
      height: b.height,
      background: `#1b2a49`,
      antialias: !0,
      roundPixels: !0,
      resolution: 1,
      autoDensity: !1
    }), c.ticker.stop();
    let e = await it(n);
    if (o) throw Error(`se dejó la partida mientras cargaba`);
    return r.lienzo.appendChild(c.canvas), s(), u.paso(`efectos`), {
      app: c,
      recursos: e,
      carga: u,
      nombreDeArena: l
    }
  } catch (e) {
    s(), i.remove();
    try {
      c.destroy({
        removeView: !0
      }, {
        children: !0
      })
    } catch {}
    throw e
  }
}
async function Zi(e, t, n, r) {
  let i = new Ve;
  i.sortableChildren = !0;
  let a = new Ft(t, i, new St(e.renderer)),
    o = [];
  rt();
  let s = new tt,
    c = await st(e.renderer, () => Ct(n, r, i, s)),
    {
      arena: l,
      escenario: u
    } = c.valor,
    d = new Ve;
  d.addChild(l.back, l.floor, s.floor, s.behind, i, s.world, l.front);
  let f = new Ge;
  s.floor.addChild(f.container);
  let p = new qt;
  s.world.addChild(p.container);
  let m = new dt;
  return s.floor.addChild(m.piso), s.world.addChild(m.tira), {
    roster: a,
    actors: o,
    fx: s,
    arena: l,
    escenario: u,
    diorama: d,
    aimIndicator: f,
    aimAura: p,
    picker: m,
    armada: c
  }
}
export {
  Ki as montarArenaRed
};
