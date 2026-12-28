import { azarConSemilla as Sn } from "/js/arenas/common/pixels.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/engine/browser-all.js", "js/engine/canvas-pool.js", "js/engine/filter.js", "js/engine/init.js", "js/engine/canvas-utils.js", "js/engine/cache.js", "js/engine/init-2.js", "js/engine/get-po2-texture-from-source.js", "js/engine/default-filter.vert.js", "js/engine/webworker-all.js"]))) => i.map(i => d[i]);
import {
  G as e,
  K as t
} from "/js/engine/canvas-pool.js";
import {
  factorDano as factorClima,
  statsDefensor as statsClima,
  chanceCongelar,
  efectivo as climaAhora
} from "/js/effects/weather.js";
import {
  dibujarEstallido
} from "/js/effects/burst-visual.js";
import {
  bindMoveTypes
} from "/js/effects/move-types.js";
import {
  $i as n,
  $r as r,
  Ba as i,
  Bi as a,
  Br as o,
  Ca as s,
  Da as c,
  Ea as l,
  Ga as u,
  Hi as d,
  Ja as f,
  Ji as p,
  Ka as ee,
  Ki as te,
  La as ne,
  Li as re,
  Oa as ie,
  Pa as ae,
  Pi as oe,
  Qa as se,
  Qi as m,
  Ra as ce,
  Sa as le,
  Ta as h,
  Ui as g,
  Wa as ue,
  Wi as de,
  Yi as fe,
  Za as pe,
  Zi as me,
  _a as he,
  aa as ge,
  ba as _e,
  ca as ve,
  da as ye,
  ea as _,
  eo as be,
  fa as xe,
  ha as Ce,
  ia as we,
  io as Te,
  la as Ee,
  ma as De,
  mo as Oe,
  na as v,
  no as y,
  oa as ke,
  oo as Ae,
  pa as je,
  ra as Me,
  ro as Ne,
  s as Pe,
  sa as Fe,
  so as Ie,
  ta as b,
  ua as Le,
  uo as x,
  va as Re,
  wa as ze,
  xa as Be,
  ya as Ve,
  za as He,
  zi as S,
  prPuntoEnForma
} from "/js/rules/regions.js";
import {
  C as Ue,
  _ as We,
  b as Ge,
  d as Ke,
  g as qe,
  i as Je,
  l as Ye,
  r as Xe,
  s as Ze,
  v as Qe,
  y as $e,
  tieneFamiliaCd
} from "/js/game/catalog.js";
import {
  o as et
} from "/js/game/manifest.js";
import "/js/engine/init.js";
var tt = {
    extension: {
      type: e.Environment,
      name: `browser`,
      priority: -1
    },
    test: () => !0,
    load: async () => {
      await Ze(() => import(`/js/engine/browser-all.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]))
    }
  },
  nt = {
    extension: {
      type: e.Environment,
      name: `webworker`,
      priority: 0
    },
    test: () => typeof self < `u` && self.WorkerGlobalScope !== void 0,
    load: async () => {
      await Ze(() => import(`/js/engine/webworker-all.js`), __vite__mapDeps([9, 3, 1, 2, 4, 5, 6, 7, 8]))
    }
  };
t.add(tt, nt);
var rt = 5,
  C = 0;

function it(e, t) {
  C++, C <= rt && window.PR_CONSOLA.error(`fallaVista`, [window.PR_CONSOLA.texto(`vistas.${e}`)], t)
}

function at(e, t) {
  try {
    t()
  } catch (t) {
    it(e, t)
  }
}

function ot() {
  return C
}

function st() {
  C = 0
}
var ct = {
  fraccion: .5,
  carga: .3,
  viaje: .5,
  empuje: 6
};

function lt(e, t = ct.fraccion) {
  return !(e > 0) || !(t > 0) || !Number.isFinite(e) || !Number.isFinite(t) ? 0 : Math.max(1, Math.round(e * t))
}

function ut(e, t, n) {
  return !(e > 0) || !(t > 0) || !(n > 0) || !Number.isFinite(n) ? 0 : Math.max(0, Math.min(Math.floor(n), Math.floor(t - e)))
}

function dt(e, t, n) {
  let r, i = 1 / 0;
  for (let a of t) {
    let t = S(e, a.pos);
    !(t <= n) || t >= i || (i = t, r = a)
  }
  return r
}
var ft = {
    alza: .08,
    ventana: .5,
    cae: .2,
    cartelCada: .3
  },
  pt = {
    costo: .1,
    invisible: 4,
    carga: .35,
    duracion: 8,
    deshace: .4
  },
  mt = {
    fraccion: .4,
    quieto: .9,
    cura: .35
  };

function ht(e) {
  return Math.max(1, Math.floor(Math.max(0, e) * pt.costo))
}

function gt(e, t) {
  return e > ht(t)
}

function _t(e) {
  return e === `lanzar` || e === `golpe`
}

function vt(e, t, n) {
  return Math.max(0, e - t + Math.max(0, Math.min(t, n)))
}

function yt(e, t = mt.fraccion) {
  return Math.max(1, Math.round(Math.max(0, e) * t))
}

function bt(e) {
  return e >= 0 && e < ft.ventana
}
var xt = {
  propia: .45
};

function St(e, t) {
  return e ? t ? xt.propia : 0 : 1
}
var w = {
  hundirse: .4,
  revelaGolpe: 1,
  cerca: 60
};

function Ct(e) {
  return !e.seEsconde || !e.enSombra || !e.enElSuelo || e.revelado ? !1 : !Et(e.pos, e.rivales)
}

function wt(e, t, n) {
  return t ? Math.min(w.hundirse, e + n) : 0
}

function Tt(e) {
  return e >= w.hundirse
}

function Et(e, t) {
  let n = w.cerca * w.cerca;
  for (let r of t) {
    let t = r.x - e.x,
      i = r.z - e.z;
    if (t * t + i * i < n) return !0
  }
  return !1
}

function Dt(e, t) {
  return t ? {
    empuje: 0,
    aturdimiento: 0
  } : e
}
var Ot = {
  "flare-blitz": [`rush`, `impact`],
  "double-edge": [`rush`, `impact`],
  "raging-bull": [`rush`, `impact`],
  "wild-charge": [`carrera`, `choque`],
  "drill-peck": [`rush`, `grind`],
  "play-rough": [`carrera`, `nube`],
  "supercell-slam": [`salto`],
  "body-slam": [`salto`, `aplaston`],
  "heavy-slam": [`salto`, `aplaston`],
  "heat-crash": [`salto`, `aplaston`],
  "extreme-speed": [`carrera`, `impacto`],
  outrage: [`carrera`, `serie`],
  "aqua-jet": [`out`, `stop`],
  "liquidation": [`out`, `stop`],
  "wave-crash": [`out`, `stop`],
  "flame-charge": [`rush`, `impact`],
  "aerial-ace": [`dash`, `espera`, `tajo`],
  bounce: [`aire`, `aterriza`],
  "phantom-force": [`zarpazo`],
  "mach-punch": [`lunge`],
  "high-jump-kick": [`salto`, `patada`],
  "fire-punch": [`lunge`],
  "ice-punch": [`lunge`],
  "thunder-punch": [`lunge`],
  "poison-jab": [`lunge`, `stuck`],
  "x-scissor": [`lunge`, `stuck`],
  "brick-break": [`chop`, `stuck`],
  "close-combat": [`zancada`, `rafaga`],
  megahorn: [`carrera`, `cornada`],
  "brave-bird": [`vuelo`, `impacto`],
  "quick-attack": [`carrera`, `impacto`],
  "circle-throw": [`giro`],
  counter: [`postura`, `devuelve`],
  "mirror-coat": [`postura`, `devuelve`],
  "steel-wing": [`lunge`, `stuck`],
  "cross-poison": [`lunge`, `stuck`],
  "feint-attack": [`dash`, `espera`, `tajo`],
  lunge: [`carrera`, `impacto`],
  "bullet-punch": [`lunge`],
  "dynamic-punch": [`lunge`],
  "cross-chop": [`lunge`, `stuck`],
  pounce: [`aire`, `aterriza`],
  "meteor-mash": [`lunge`],
  // Online Leaf Blade and Focus Punch: armored while lunging
  "leaf-blade": [`lunge`, `stuck`],
  "focus-punch": [`lunge`],
  "sky-uppercut": [`zancada`, `sube`],
  facade: [`salto`, `aplaston`],
  "wood-hammer": [`salto`, `golpe`]
};

function kt(e, t) {
  return Ot[e]?.includes(t) ?? !1
}
var E = {
    duracion: .5,
    altura: 22,
    cooldown: .5,
    costo: 1 / 3,
    aterrizaje: .12,
    despegue: .08,
    estiron: {
      y: 1.18,
      x: .9
    },
    aplastada: {
      y: .8,
      x: 1.15
    }
  };

// Jump by weight (kg in battle: Light Metal and Dynamax count). The middle weight, halfway between the light and the
// heavy one, jumps like E; a straight line joins it to each end, and it keeps going past them, inside min / max.
var SALTO_PESO = {
  liviano: { kg: 0, duracion: .6, altura: 30 },
  pesado: { kg: 250, duracion: .35, altura: 12 },
  min: { duracion: .3, altura: 10 },
  max: { duracion: .6, altura: 30 }
};

// Who does not touch the floor (flies or floats; with Gravity it does) jumps with half its weight
var SALTO_VUELA_PESO = .5;

// The weight the jump uses (null when unknown)
function pesoSalto(actor) {
  let kg = window.__PR_PASIVAS_COMBATE?.pesoKg?.(actor);
  if (!(kg > 0)) return null;
  return window.__PR_CLIMA?.pisa && !window.__PR_CLIMA.pisa(actor) ? kg * SALTO_VUELA_PESO : kg
}

function saltoDe(actor, campo) {
  let kg = pesoSalto(actor);
  if (kg == null) return E[campo];
  let { liviano: l, pesado: p, min, max } = SALTO_PESO,
    medio = (l.kg + p.kg) / 2,
    punta = kg <= medio ? l : p,
    v = E[campo] + (kg - medio) * (punta[campo] - E[campo]) / (punta.kg - medio);
  return Math.min(max[campo], Math.max(min[campo], v))
}

function duracionSalto(actor) {
  return saltoDe(actor, `duracion`)
}

// Withdraw by height (official, m): up to bajo.m the body vanishes when it always did (battle-scene.js ocultoDe), at
// alto.m and above at alto.s, a straight line in between. The flight to the ball after that does not change.
var RETIRADA_ALTURA = {
  bajo: { m: .5 },
  alto: { m: 5, s: .4 }
};

// Pokédex (DETALLES ADICIONALES): the ends of these rules. A jump stands out from SALTO_POCO_KG of jump weight up, or
// within SALTO_DESTACA px of the light end; the withdraw, at or past either end of RETIRADA_ALTURA
var SALTO_DESTACA = .25,
  SALTO_POCO_KG = 160;
typeof window < `u` && (window.__PR_EXTREMOS = {
  salto(actor) {
    let alto = saltoDe(actor, `altura`);
    return pesoSalto(actor) >= SALTO_POCO_KG ? `poco` : alto >= SALTO_PESO.liviano.altura - SALTO_DESTACA ? `mucho` : null
  },
  retirada(actor) {
    let h = window.__PR_PASIVAS_COMBATE?.alturaM?.(actor) ?? 0;
    return h <= RETIRADA_ALTURA.bajo.m ? `rapida` : h >= RETIRADA_ALTURA.alto.m ? `lenta` : null
  }
});

function Pt(e) {
  return !e.bloqueado && !e.debilitado && !e.trabado && e.enElSuelo && e.cooldown <= 0 && e.energia >= e.costo
}

function Ft(e) {
  return e !== void 0 && g(e, `aire`) === 0
}
var It = class {
    actor;
    t = 0;
    aterrizo = !1;
    duracion;
    alto;
    constructor(e) {
      // Taken on takeoff: the whole jump keeps the weight it had then
      this.actor = e, this.duracion = duracionSalto(e), this.alto = saltoDe(e, `altura`), e.hopping = !1, e.startJump(), e.estado = `aire`, e.playJump(this.duracion)
    }
    update(e) {
      let t = this.actor;
      if (!t.isAlive) return !0;
      this.t += e;
      let k = Math.min(1, this.t / this.duracion);
      return t.estado = this.t < this.duracion ? `aire` : `suelo`, t.altura = 4 * this.alto * k * (1 - k), this.t >= this.duracion && this.aterrizar(), this.aterrizo
    }
    destroy() {
      this.aterrizar()
    }
    aterrizar() {
      if (this.aterrizo) return;
      this.aterrizo = !0;
      let e = this.actor;
      e.altura = 0, e.estado === `aire` && (e.estado = `suelo`), e.endJump();
      // At the heavy end of the jump (SALTO_PESO.pesado) landing shakes the screen, like a Dynamax step
      e.isAlive && window.__PR_PASIVAS_COMBATE?.pesoKg?.(e) >= SALTO_PESO.pesado.kg && window.__PR_DINAMAX?.temblorAlCaer?.(e)
    }
  },
  D = null,
  Lt = 0,
  O = () => Lt,
  Rt = new WeakMap,
  zt = new Map;

function k(e) {
  let t = Rt.get(e);
  if (!t) {
    let n = (zt.get(e.key) ?? 0) + 1;
    zt.set(e.key, n), t = n === 1 ? e.key : `${e.key}#${n}`, Rt.set(e, t)
  }
  return t
}

function Bt(e, t, n = 1) {
  D?.lanzar(k(e), t, O(), n)
}

function Vt(e, t, n, r) {
  D?.golpe(k(e), k(t), n, r, O(), t.maxHp)
}

function Ht(e, t, n) {
  D?.devolucion(k(e), t, n, O())
}

function Ut(e, t) {
  D?.danoDeEstado(k(e), t, O())
}

function Wt(e) {
  D?.muerte(k(e), O())
}

function Gt(e) {
  D?.aparecer(k(e), O())
}

function Kt() {
  D?.nuevaPartida(O())
}

function qt(e) {
  D?.cambio({
    ...e,
    tick: Math.round(O() * 60)
  }, O())
}

function Jt(e, t) {
  D?.entrada(k(e), t, e.key, O())
}

function A(e) {
  D?.accion(e)
}

function j(e, t = 1) {
  D?.contarMapa(e, t)
}
var Yt = {
  lanzamiento: 1.5
};

function Xt(e) {
  return !(e > 0)
}

function Zt() {
  return {
    cooldown: 0
  }
}
var M = {
  carga: oe.corto,
  zancada: .14,
  paso: 52,
  extensionInicial: .75,
  giroMax: 6,
  empuje: 26,
  recuperaGolpe: .18,
  recuperaFallo: .33
};

function Qt(e) {
  let t = Math.min(1, Math.max(0, e));
  return 1 - (1 - t) * (1 - t)
}

function N(e, t, n, r, i = M.paso) {
  let a = Qt(r),
    o = i * a,
    s = n * (M.extensionInicial + (1 - M.extensionInicial) * a);
  return {
    cuerpo: {
      x: e.x + t.x * o,
      z: e.z + t.z * o
    },
    punta: {
      x: e.x + t.x * (o + s),
      z: e.z + t.z * (o + s)
    }
  }
}

function $t(e, t = M.paso) {
  return t + e
}

function en(e, t, n, i, a, o, s, c = M.paso) {
  let l = N(e, t, n, i, c),
    u = N(e, t, n, a, c),
    d = i <= 0 ? e : l.punta,
    f = r(d, u.punta, o, s);
  if (!f) return null;
  let p = S(d, u.punta),
    ee = p > 1e-6 ? S(d, f.at) / p : 0,
    te = i <= 0 ? a * ee : i + (a - i) * ee;
  return {
    id: f.id,
    at: f.at,
    cuerpo: N(e, t, n, te, c).cuerpo
  }
}
var P = {
  carga: .07,
  zancada: .13,
  paso: 36,
  extensionInicial: .8,
  giroMax: 10,
  factorNormal: .6,
  factorCastigo: 1.5,
  empuje: 20,
  empujeCastigo: 46,
  aturdimiento: .22,
  aturdimientoCastigo: .5,
  parada: .05,
  paradaCastigo: .12,
  recuperaGolpe: .16,
  recuperaFallo: .38,
  ventanaSuelta: .3
};

function tn(e, t, n, r) {
  let i = Qt(r),
    a = P.paso * i,
    o = n * (P.extensionInicial + (1 - P.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    punta: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    }
  }
}

function nn(e) {
  return P.paso + e
}

function rn(e, t, n, i, a, o, s) {
  let c = tn(e, t, n, a),
    l = i <= 0 ? e : tn(e, t, n, i).punta,
    u = r(l, c.punta, o, s);
  if (!u) return null;
  let d = S(l, c.punta),
    f = d > 1e-6 ? S(l, u.at) / d : 0,
    p = i <= 0 ? a * f : i + (a - i) * f;
  return {
    id: u.id,
    at: u.at,
    cuerpo: tn(e, t, n, p).cuerpo
  }
}

function an(e) {
  return e ? {
    castigo: !0,
    factor: P.factorCastigo,
    empuje: P.empujeCastigo,
    aturdimiento: P.aturdimientoCastigo,
    parada: P.paradaCastigo
  } : {
    castigo: !1,
    factor: P.factorNormal,
    empuje: P.empuje,
    aturdimiento: P.aturdimiento,
    parada: P.parada
  }
}

function on(e) {
  return e.debilitado ? !1 : e.bloqueado && e.bloqueoDeAtaque || e.ataqueSuelto > 0
}

function sn(e, t) {
  if (e === 0 && t === 0) return null;
  let n = ie.atan2(t, e) * 180 / Math.PI;
  return (Math.round((90 - n) / 45) % 8 + 8) % 8
}

function cn(e, t) {
  return e.filas === 1 ? 0 : t
}

function F(e, t) {
  return {
    nombre: e,
    frame: 0,
    tick: 0,
    loop: t,
    done: !1
  }
}

// A form with no spin sheet of its own (alias Rotate / Twirl to another one) turns by going through the 8 directions of
// that sheet, at the pace of the real ones: 2 ticks each, one whole turn
var TURN_NAMES = [`Rotate`, `Twirl`],
  TURN_TICKS = 2;

function turnsByRows(data, asked, sheet) {
  return !!sheet && sheet !== asked && TURN_NAMES.includes(asked) && !TURN_NAMES.includes(sheet) && data.animaciones[sheet]?.filas === 8
}

function advanceTurn(anim, ticks) {
  let turn = anim.turn + ticks;
  return {
    ...anim,
    turn,
    done: !anim.loop && turn >= TURN_TICKS * 9
  }
}

function ln(e, t, n) {
  if (e.done || t.frames === 0) return e;
  let {
    frame: r,
    tick: i
  } = e, a = !1;
  i += n;
  let o = 0;
  for (; i >= I(t, r) && o++ < 1e3;)
    if (i -= I(t, r), r + 1 >= t.frames) {
      if (!e.loop) {
        a = !0, r = t.frames - 1, i = 0;
        break
      }
      r = 0
    } else r += 1;
  return {
    ...e,
    frame: r,
    tick: i,
    done: a
  }
}

function I(e, t) {
  let n = e.duraciones[t];
  return n && n > 0 ? n : 1
}

function un(e, t) {
  if (e.frames <= 0) return 0;
  let n = 0;
  for (let t = 0; t < e.frames; t++) n += I(e, t);
  let r = Math.min(1, Math.max(0, t)) * n,
    i = 0;
  for (let t = 0; t < e.frames; t++)
    if (i += I(e, t), i > r) return t;
  return e.frames - 1
}

function dn(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = Math.sqrt(r * r + i * i);
  return a <= n || !(a > 0) ? {
    x: t.x,
    z: t.z
  } : {
    x: e.x + r / a * n,
    z: e.z + i / a * n
  }
}

function fn(e) {
  return Math.max(x.lava.minimo, Math.floor(e * x.lava.fraccionPorSegundo * x.lava.tic))
}

function pn(e, t) {
  return e === null ? {
    tics: 1,
    acumulado: 0
  } : mn(e, t)
}

function mn(e, t) {
  let n = e + Math.max(0, t),
    r = 0;
  for (; n >= x.lava.tic;) n -= x.lava.tic, r += 1;
  return {
    tics: r,
    acumulado: n
  }
}

function hn(e) {
  return {
    x: 0,
    z: e.depth / 2
  }
}

function gn(e, t, n) {
  let r = t.forma.forma === `circulo` || t.forma.forma === `capsula`,
    i = r ? ce(t.forma) : hn(e),
    a = r ? n.x - i.x : i.x - n.x,
    o = r ? n.z - i.z : i.z - n.z,
    s = Math.sqrt(a * a + o * o);
  return s > 0 ? {
    x: a / s,
    z: o / s
  } : null
}

function _n(e, t, n, r, i, a) {
  let o = Math.max(0, t - Math.max(0, i)),
    s = a ? He(e, n, r) : null;
  if (!s) return {
    gracia: o,
    empuje: null,
    dano: !1
  };
  let c = gn(e, s, n),
    l = s.empuje ?? x.cerco.empuje,
    u = c ? {
      x: n.x + c.x * l,
      z: n.z + c.z * l
    } : n,
    d = y(e, n, u, r),
    f = o <= 0,
    p = {
      gracia: f ? x.cerco.gracia : o,
      empuje: d,
      dano: f
    };
  return s.dana === !1 ? {
    ...p,
    sinDano: !0
  } : p
}

function vn(e) {
  return Math.max(1, Math.floor(e * x.cerco.fraccion))
}
var yn = {
  en: null,
  aviso: 0,
  gracia: 0,
  llegada: null
};

function bn(e, t, n, r, i, a) {
  let o = Math.max(0, t.gracia - Math.max(0, i)),
    s = ne(e, n),
    c = s !== null && s === t.llegada ? t.llegada : null,
    l = s ? Te(e, s) : null;
  if (!a || !s || !l || c || o > 0) return {
    estado: {
      en: null,
      aviso: 0,
      gracia: o,
      llegada: c
    },
    destino: null
  };
  let u = s === t.en ? t.aviso + Math.max(0, i) : 0;
  if (u < x.baldosa.aviso) return {
    estado: {
      en: s,
      aviso: u,
      gracia: o,
      llegada: null
    },
    destino: null
  };
  let d = be(e, ce(l.forma), r);
  return {
    estado: {
      en: null,
      aviso: 0,
      gracia: x.baldosa.gracia,
      llegada: l
    },
    destino: d
  }
}

// Touches the floor (clima.js pisa): hovering sprites and Levitate do not (with Gravity they do)
function prEnSuelo(a) {
  return !(window.__PR_CLIMA?.pisa && !window.__PR_CLIMA.pisa(a))
}
// Hielo: volador, levitador y Metal Liviano no resbalan. Con Gravedad, volador y levitador sí.
// Botas Gruesas tampoco resbalan.
function prResbala(a) {
  if (prLlevaBotas(a)) return !1;
  return window.__PR_CLIMA?.resbala ? window.__PR_CLIMA.resbala(a) : !0
}
function prLlevaBotas(a) {
  return !!a?.objetos?.lleva?.(`botas`)
}
// Grietas del hielo: el volador pasa por encima (volantesSobreHoyos). Las botas también.
// El vacío del nido sigue tragándolos.
// Ghosts go through walls, fences and planters (weather.js atraviesaMuros)
function prAtraviesa(a) {
  return !!window.__PR_CLIMA?.atraviesaMuros?.(a)
}
// Speed (px/s) at which a ghost left inside a wall drifts out of it
var prSalidaDelMuro = 90;

function prSobreHoyos(a, extra) {
  return !!(extra || a.porArriba || (a.mapa?.volantesSobreHoyos && prLlevaBotas(a)))
}
// Telarañas del bosque: no frenan a quien no pisa, al tipo Bicho, las botas ni Metal Liviano.
function prFactorTelaraña(a, r) {
  if (!(a.mapa.obstaculos.length > 0)) return r;
  // The floor that slows (webs, grass, stone puddles) never slows who does not touch it (flies, levitates)
  if (!prEnSuelo(a)) return r;
  // "noFrenaAlTipo" in the arena's fight data: that type is not slowed there (Bosque: Bug; Planta: Grass)
  if (a.mapa.noFrenaAlTipo && ((a.tipos || []).includes(a.mapa.noFrenaAlTipo) || prLlevaBotas(a) || window.__PR_PASIVAS_COMBATE?.efectiva?.(a) === `light-metal`)) return r;
  return r * f(a.mapa, a.pos)
}

// Obstacles on rails (rail: { speed, min, max } in the arena's fight data): the one that a step walks against, by one of its
// ends and more along the rails than across them, which way, and the x where they touch. At the end of its rails, or for
// who goes through walls, is under the ground or in the air: none
function railPush(a, to) {
  let dx = to.x - a.x;
  if (!(Math.abs(dx) > Math.abs(to.z - a.z)) || a.estado !== `suelo` || prAtraviesa(a)) return null;
  for (let o of a.mapa.obstaculos) {
    if (!o.rail || !prPuntoEnForma(o.forma, to, x.bodyRadius)) continue;
    let f = o.forma,
      away = dx > 0 ? f.xMin - a.x : a.x - f.xMax,
      past = Math.max(0, f.zMin - a.z, a.z - f.zMax),
      room = dx > 0 ? o.rail.max - f.xMax : f.xMin - o.rail.min,
      touch = Math.sqrt(Math.max(0, x.bodyRadius * x.bodyRadius - past * past)) + .01;
    // Too far past a corner it slides around it, like with any wall
    if (room > 0 && away > past) return {
      rail: o.rail,
      way: dx > 0 ? 1 : -1,
      x: dx > 0 ? f.xMin - touch : f.xMax + touch
    }
  }
  return null
}

function xn(e, t, n, r, a) {
  let o = (a && r > 0 ? i(e, t) : null)?.direccion;
  if (!o) return null;
  let s = x.cinta.velocidad * r,
    c = y(e, t, {
      x: t.x + o.x * s,
      z: t.z + o.z * s
    }, n);
  return c.x === t.x && c.z === t.z ? null : c
}

// Remolino (regla del online): obstaculo de piso que arrastra hacia el centro al que esta en el suelo,
// con un giro lateral. Fuerza 1 dentro del ojo, baja linealmente hasta 0 en el borde (radio). Solo afecta al que
// camina en el suelo: volador o levitando (no esta en el suelo) no se mueve. Mismo patron que la cinta (xn).
function prFuerzaRemolino(o, d) {
  let R = o.forma.radio,
    r = Math.min(o.ojo ?? 0, R);
  return d < R ? d <= r ? 1 : (R - d) / (R - r) : 0
}

// Los remolinos chicos giran de a poco alrededor del central (mapa.orbitan). La posicion sale SOLO del reloj y de las
// posiciones originales (guardadas la primera vez por mapa): asi el piso, el dibujo y el arrastre coinciden aunque
// cada uno tenga su copia del mapa. Orbita elipitica para no salirse de la arena. 0.1 rad/s = una vuelta cada ~63 s.
// The whirlpools' position comes from the combat clock (window.__PR_RELOJ_MAPA, set by the fight each tick), so both
// PCs of a network battle see them in the same place and a paused fight freezes them. Outside a fight (map preview),
// the wall clock.
function prRelojMapa() {
  return window.__PR_RELOJ_MAPA ?? performance.now() / 1000
}
var prOrbitaBase = new Map();

function prOrbitarRemolinos(e) {
  if (!e || !e.orbitan) return;
  let t = [];
  for (let n of e.obstaculos) n.tipo === `remolino` && n.forma.forma === `circulo` && t.push(n);
  if (t.length < 2) return;
  let n = prOrbitaBase.get(e.id);
  n || (n = t.map(e => ({
    x: e.forma.x,
    z: e.forma.z
  })), prOrbitaBase.set(e.id, n));
  let r = n[0],
    a = prRelojMapa() * .1;
  for (let o = 1; o < t.length; o++) {
    let s = t[o],
      c = n[o],
      l = e.halfWidth - s.forma.radio - 30,
      u = Math.min(r.z, e.depth - r.z) - s.forma.radio - 5,
      d = (c.x - r.x) / l,
      f = (c.z - r.z) / u,
      p = Math.min(1, Math.hypot(d, f)),
      m = Math.atan2(f, d) + a;
    s.forma.x = r.x + l * p * Math.cos(m), s.forma.z = r.z + u * p * Math.sin(m)
  }
}
// Arenas movedizas: los remolinos chicos no giran. Cada uno aparece unos segundos en un punto al azar de su lado
// (izquierda o derecha), quieto, y despues se va y vuelve en otro punto. La posicion sale del reloj, asi el dibujo
// y el arrastre coinciden. El del centro se queda.
var prMovedizaBase = new Map();

function prAzarFijo(e) {
  e = Math.imul(e ^ e >>> 16, 2246822507) >>> 0, e = Math.imul(e ^ e >>> 13, 3266489909) >>> 0;
  return ((e ^ e >>> 16) >>> 0) / 4294967296
}

function prParpadearMovedizas(e) {
  if (!e || e.movediza !== !0) return;
  let t = [];
  for (let n of e.obstaculos) n.tipo === `remolino` && n.forma.forma === `circulo` && t.push(n);
  if (t.length < 2) return;
  let n = prMovedizaBase.get(e.id);
  n || (n = t.map(e => ({
    x: e.forma.x,
    z: e.forma.z,
    radio: e.forma.radio
  })), prMovedizaBase.set(e.id, n));
  // Dos pozos por lado, a media vuelta uno del otro: mientras uno esta, sale el otro y despues se va el primero.
  // Cada aparicion (numero k de ese lado) tiene un punto fijo durante toda su vida: solo depende de k y de lo que
  // no se mueve (centro, rocas, el punto de la aparicion anterior), asi no salta mientras crece o se achica.
  let r = prRelojMapa(),
    {
      crece: i,
      queda: a,
      achica: o,
      periodo: s
    } = PR_MOVEDIZA;
  for (let l = 1; l < t.length; l++) {
    let u = t[l],
      d = n[l],
      c = d.x < 0 ? -1 : 1,
      p = 0;
    for (let e = 1; e < l; e++)(n[e].x < 0) === (c < 0) && p++;
    let f = r + (c < 0 ? 0 : s * .27) - p * s / 2,
      g = Math.floor(f / s),
      m = f - g * s,
      h = 0;
    m < i ? h = m / i : m < i + a ? h = 1 : m < i + a + o && (h = 1 - (m - i - a) / o), h = h * h * (3 - 2 * h);
    u.forma.radioBase = d.radio, u.forma.radio = d.radio * h;
    if (!(h > 0)) continue;
    let _ = prPuntoMovediza(e, n, d.radio, c, 2 * g + p);
    u.forma.x = _.x, u.forma.z = _.z
  }
}
var PR_MOVEDIZA = {
    crece: 1.6,
    queda: 8,
    achica: 1.6,
    periodo: 13
  },
  prMovedizaPunto = new Map();

function prPuntoMovediza(e, n, d, c, k, sinAnterior) {
  let clave = e.id + `:` + c + `:` + k,
    p = prMovedizaPunto.get(clave);
  if (p) return p;
  let antes = sinAnterior ? prMovedizaPunto.get(e.id + `:` + c + `:` + (k - 1)) : prPuntoMovediza(e, n, d, c, k - 1, !0),
    v = e.halfWidth - d - 24,
    y = 90 + d,
    b = 40 + d,
    x = e.depth - b,
    S = null;
  for (let j = 0; j < 24 && !S; j++) {
    let h = (c < 0 ? 7919 : 15887) + k * 131 + j * 7,
      px = c * (y + prAzarFijo(h) * (v - y)),
      pz = b + prAzarFijo(h + 101) * (x - b),
      mal = Math.hypot(px - n[0].x, pz - n[0].z) < n[0].radio + d + 28 || antes && Math.hypot(px - antes.x, pz - antes.z) < 2 * d + 30;
    for (let o of e.obstaculos) o.tipo === `muro` && o.forma.forma === `circulo` && Math.hypot(px - o.forma.x, pz - o.forma.z) < o.forma.radio + d + 10 && (mal = !0);
    mal || (S = {
      x: px,
      z: pz
    })
  }
  S || (S = {
    x: c * (y + v) / 2,
    z: antes && antes.z < e.depth / 2 ? x : b
  });
  prMovedizaPunto.set(clave, S), prMovedizaPunto.delete(e.id + `:` + c + `:` + (k - 4));
  return S
}
window.__PR_REMOLINOS = {
  orbitar: prOrbitarRemolinos,
  parpadear: prParpadearMovedizas,
  reiniciar: () => prMovedizaPunto.clear()
};

function prArrastreRemolino(e, t, n, r, a) {
  prOrbitarRemolinos(e), prParpadearMovedizas(e);
  if (!a || !(r > 0)) return null;
  let o = null,
    s = 0;
  for (let c of e.obstaculos) {
    if (c.tipo !== `remolino` || c.forma.forma !== `circulo`) continue;
    let l = prFuerzaRemolino(c, Math.hypot(t.x - c.forma.x, t.z - c.forma.z));
    l > s && (s = l, o = c)
  }
  if (!o) return null;
  let i = t.x - o.forma.x,
    d = t.z - o.forma.z,
    f = Math.hypot(i, d);
  if (!(f > 0)) return null;
  let p = i / f,
    m = d / f,
    h = (o.tiron ?? 0) * s,
    g = (o.giro ?? 0) * s,
    v = -p * h - m * g,
    _ = -m * h + p * g;
  if (v === 0 && _ === 0) return null;
  let b = -(v * i + _ * d) / f,
    k = b * r > f ? f / (b * r) : 1;
  return y(e, t, {
    x: t.x + v * r * k,
    z: t.z + _ * r * k
  }, n)
}


function Cn(e, t) {
  return {
    semilla: e,
    siguiente: t,
    entre: (e, n) => e + t() * (n - e),
    chance: e => e > 0 && t() < e,
    elegir: e => e.length === 0 ? void 0 : e[Math.floor(t() * e.length)]
  }
}

function wn(e) {
  return Cn(e, Sn(e))
}

function Tn() {
  return Math.floor(Math.random() * 4294967296) >>> 0
}
var En = Cn(NaN, () => Math.random());

function L(e) {
  return e.azar ?? En
}
var Dn = class {
  key;
  data;
  sizeFactor;
  alcanceFactor;
  radioDeGolpe;
  stats;
  tipos;
  nivel;
  currentMoves;
  maxHp;
  refuerzoDeDano = 1;
  curasQueQuedan = 1 / 0;
  azar = En;
  mapa = ae;
  alPisarLava = null;
  alPisarGas = null;
  alTocarCerco = null;
  alCruzarBaldosa = null;
  x = 0;
  z = 0;
  direction = 0;
  hp;
  energia = 1;
  estadoPropio = `suelo`;
  alturaPropia = 0;
  derribadoLeft = 0;
  get estado() {
    // A Z move (battle-scene.js __PR_Z_LANZA) hits whoever jumps as if on the ground; not Fly, Bounce or digging
    if (this.jumping && window.__PR_Z_LANZA && window.__PR_Z_LANZA !== this) return `suelo`;
    return this.derribadoLeft > 0 && this.estadoPropio === `aire` ? `suelo` : this.estadoPropio
  }
  set estado(e) {
    this.estadoPropio = e
  }
  get altura() {
    return this.derribadoLeft > 0 ? 0 : this.alturaPropia
  }
  set altura(e) {
    this.alturaPropia = e
  }
  vel = {
    x: 0,
    z: 0
  };
  selected = 0;
  allowMoveWhileLocked = !1;
  hitsTaken = 0;
  speedFactor = 1;
  anim;
  names;
  recursos;
  retornos = new we;
  clock = 0;
  stunLeft = 0;
  holdFrame = null;
  holdName = ``;
  fainted = !1;
  retired = !1;
  idleName;
  constructor(e, t, n, r = 50) {
    this.key = e, n = bindMoveTypes(this, n), this.data = t, this.sizeFactor = de(t.alturaM, t.altoPx), this.alcanceFactor = d(t.altoPx, this.sizeFactor), this.radioDeGolpe = p(t.anchoPx, this.sizeFactor), this.currentMoves = n, this.stats = t.stats, this.tipos = t.tipos, this.nivel = te(r), this.maxHp = fe(t.stats.ps, this.nivel, !0), this.hp = this.maxHp, this.recursos = new Ke(n), this.names = On(t);
    let i = et(t, `Idle`),
      a = i ? t.animaciones[i] : void 0;
    if (!i || !a) throw Error(window.PR_CONSOLA.texto(`sinIdleNiAlias`, [t.nombre]));
    this.idleName = i, this.anim = F(this.idleName, !0)
  }
  reforzar(e, t, n) {
    this.maxHp = Math.max(1, Math.round(this.maxHp * e)), this.hp = this.maxHp, this.refuerzoDeDano = t, n !== void 0 && (this.curasQueQuedan = Math.max(0, n))
  }
  refreshTexture() {}
  drawBars() {}
  flashTint(e, t) {}
  setHidden(e, conBarra) {}
  setSquash(e, t = 1) {}
  alDebilitarse() {}
  alQuitarTinte() {}
  alMostrarse(e) {}
  velo = `nitido`;
  velarEnNiebla(e) {
    this.velo !== e && (this.velo = e, this.alVelarse(e))
  }
  get veloDeNiebla() {
    return this.velo
  }
  alVelarse(e) {}
  get currentAnim() {
    return this.anim.nombre
  }
  get pos() {
    return {
      x: this.x,
      z: this.z
    }
  }
  get isAlive() {
    return !this.fainted && !this.retired
  }
  get isFainted() {
    return this.fainted
  }
  get isRetired() {
    return this.retired
  }
  get moves() {
    return this.currentMoves
  }
  setMoves(e) {
    e = bindMoveTypes(this, e), this.currentMoves = e, this.recursos.reiniciar(e), this.selected >= e.length && (this.selected = 0)
  }
  get selectedMove() {
    return this.moves[this.selected]
  }
  get animNames() {
    return this.names
  }
  ppOf(e) {
    return this.recursos.ppOf(e)
  }
  cooldownOf(e) {
    return this.recursos.cooldownOf(e)
  }
  cargasDe(e) {
    return this.recursos.cargasDe(e)
  }
  cargasGuardadas(e) {
    return this.recursos.cargasGuardadas(e)
  }
  esperaDe(e) {
    return this.recursos.esperaDe(e)
  }
  controlFor(e, t, n, r) {
    return this.retornos.calcular(e, t, this.clock, n, r)
  }
  registerControl(e, t, n, r) {
    this.retornos.registrar(e, t, this.clock, n, r)
  }
  shortenCooldown(e, t) {
    return this.recursos.acortar(e, t)
  }
  refundCooldown(e, t) {
    let n = this.moves.find(t => t.id === e);
    return n ? this.recursos.devolver(n, t) : 0
  }
  get walkAnim() {
    if (this.estado === `aire` && this.animNames.includes(`Hover`)) return `Hover`;
    let e = Oe[this.key];
    return e && this.animNames.includes(e) ? e : `Walk`
  }
  get isWalking() {
    return this.currentAnim === this.walkAnim
  }
  play(e, t) {
    // In a jump nobody walks: its own animation plays once and waits for the floor (playJump)
    if ((this.jumping || this.playingJump) && t && (e === `Idle` || e === this.idleName || e === this.walkAnim)) return !0;
    let n = et(this.data, e);
    e === `Hurt` && n === this.idleName && !this.fainted && (t = !0);
    let turns = turnsByRows(this.data, e, n);
    // A new animation is not held: the frame another attack stopped at would freeze this one for good
    return n ? (this.anim.nombre === n && this.anim.loop === t && !this.anim.done && (this.anim.turn !== void 0) === turns || (this.holdFrame = null, this.anim = F(n, t), turns && (this.anim.turn = 0), this.refreshTexture()), !0) : !1
  }
  get isTurning() {
    return this.anim.turn !== void 0
  }
  // Has no spin sheet of its own but can turn by rows
  get canTurn() {
    return TURN_NAMES.some(e => turnsByRows(this.data, e, et(this.data, e)))
  }
  // The direction drawn: the one it faces, or the one the turn is going through
  get drawnDirection() {
    let turn = this.anim.turn;
    return turn === void 0 ? this.direction : (this.direction + 8 - Math.floor(turn / TURN_TICKS) % 8) % 8
  }
  playOnce(...e) {
    for (let t of e)
      if (this.play(t, !1)) return !0;
    return this.play(`Attack`, !1)
  }
  playHold(e, t = .7) {
    if (!this.play(e, !1)) return !1;
    let n = this.data.animaciones[this.anim.nombre];
    return this.holdFrame = n ? un(n, t) : null, this.holdName = this.anim.nombre, this.holdFrame !== null && (this.anim = {
      ...this.anim,
      frame: this.holdFrame,
      tick: 0
    }, this.refreshTexture()), !0
  }
  // Plays an animation once from a fraction of it to its end, fitted to a time in seconds, and holds the last frame
  playSpan(e, t, n) {
    let r = et(this.data, e),
      i = r && this.data.animaciones[r];
    if (!i || i.frames <= 0) return !1;
    let a = un(i, t),
      o = 0;
    for (let e = a; e < i.frames; e++) o += I(i, e);
    return this.anim = {
      ...F(r, !1),
      frame: a,
      ritmo: n > 0 ? o / (n * 60) : 1
    }, this.holdFrame = i.frames - 1, this.holdName = r, this.refreshTexture(), !0
  }
  releaseHold() {
    this.holdFrame = null
  }
  // The jump's animation, once, over the whole jump: Hop or, for the few without it, a single Walk. An attack or a hit on
  // the way cuts it
  playJump(e) {
    this.jumpSheet = et(this.data, `Hop`) ?? et(this.data, `Walk`), this.jumpSheet && this.playSpan(this.jumpSheet, 0, e)
  }
  // Those that cannot leave the ground (weather.js sinSalto): the same animation where they are, just for show. It costs
  // nothing and stops nothing
  playGroundHop() {
    if (this.isBusy || this.playingJump || !et(this.data, `Hop`)) return;
    this.jumpSheet = et(this.data, `Hop`), this.hopping = !0, this.anim = F(this.jumpSheet, !1), this.holdFrame = null, this.refreshTexture()
  }
  // Back on the floor: straight to walking if it is moving (a standing frame in between is seen as a flicker)
  landJump() {
    this.holdName === this.jumpSheet && (this.holdFrame = null), this.anim.nombre === this.jumpSheet && !this.anim.loop && !this.isLocked && !this.fainted && (this.anim = F(Math.hypot(this.vel.x, this.vel.z) > 20 && et(this.data, this.walkAnim) || this.idleName, !0), this.refreshTexture())
  }
  face(e) {
    this.direction = e
  }
  faceTowardWorld(e) {
    let t = sn(e.x - this.x, -(e.z - this.z));
    t !== null && (this.direction = t, this.refreshTexture())
  }
};

function On(e) {
  let t = Object.keys(e.animaciones),
    n = [`Idle`, `Walk`].filter(e => t.includes(e));
  return [...n, ...t.filter(e => !n.includes(e)).sort()]
}
var R = {
    segundos: 10,
    max: 4
  },
  // Critical hit, a single pair for all attacks and for Sniper.
  // factor: how hard the crit hits. alto: the chance (25%).
  kn = {
    factor: 1.5,
    alto: .25
  },
  // Focus Energy: 12 → 10 s (effect durations)
  An = {
    segundos: 10
  },
  // Disable and Cute Charm's default: 12 → 10 s
  jn = {
    segundos: 10,
    avisoCada: .8
  },
  Mn = {
    segundos: 8,
    // Official: +1 Attack per hit received, up to +6 (it was +2 until the stats rework)
    subidas: 6
  },
  // One streak for every attack that builds up (Rollout, Fury Cutter): seconds it waits for the next hit and its cap
  // (2 doublings, ×4)
  z = {
    ventana: 4,
    racha: 2
  },
  // Spider Web: 6 → 8 s, the same as Mean Look
  Nn = {
    segundos: 8,
    malDeOjo: 8
  };

function Pn(e) {
  return !e.includes(`ghost`)
}

function Fn(e) {
  return 2 ** Math.max(0, Math.min(z.racha, Math.trunc(e)))
}

// A hit that lands: it reaches the rival, nobody blocks it, it does not miss and it has some effect (whoever endures at
// 1 HP loses nothing and it still landed). The one rule of the attacks with a streak
function hitLands(e) {
  return !!e && !e.bloqueado && !e.fallo && e.efectividad > 0
}

// An attack with a streak finished: if it landed, the streak goes up and «On a roll!» shows; if not, it is cut.
// r: the level it was cast with
function streakHit(e, t, n, r = t.menores.streak) {
  t.menores.setStreak(n ? r + 1 : 0), n && V(e, {
    tipo: `cartel`,
    a: t,
    cual: `racha`
  })
}

function In(e) {
  let t = Math.max(0, Math.min(R.max, Math.trunc(e)));
  // Level 4 (the self-blindness of the instant-kill attacks) misses 75 %, set by hand
  return t === 0 ? 0 : t >= 4 ? .75 : 1 - 3 / (3 + t)
}

function Ln(e, t) {
  return h(In(e), t)
}

function Rn(e, t, n) {
  return e || h(t, n) ? kn.factor : 1
}
var zn = class {
    constructor(dueno) {
      this.dueno = dueno;
    }
    cegueraLeft = 0;
    cegueraN = 0;
    // Lock-On / Mind Reader: while it lasts, the attacks of that class cannot miss because of blindness
    fijadoLeft = {
      fisico: 0,
      especial: 0
    };
    focoLeft = 0;
    anuladoId = null;
    anuladoLeft = 0;
    enamoradoLeft = 0;
    ultimo = null;
    furiaLeft = 0;
    furiaSubidas = 0;
    streakN = 0;
    streakLeft = 0;
    desdeGolpe = 1 / 0;
    trabaLeft = 0;
    trabaPor = null;
    get ceguera() {
      return this.cegueraLeft > 0 ? this.cegueraN : 0
    }
    cegar(e, t = R.segundos) {
      let n = this.ceguera;
      return this.cegueraN = Math.min(R.max, n + Math.max(0, Math.trunc(e))), this.cegueraLeft = Math.max(0, t), this.cegueraN - n
    }
    get enfocado() {
      return this.focoLeft > 0
    }
    // Lock-On / Mind Reader: removes the blindness and, for `seg` seconds, attacks of that class do not miss because of it
    fijar(clase, seg = 10) {
      this.cegueraLeft = 0, this.cegueraN = 0, this.fijadoLeft[clase] = Math.max(0, seg)
    }
    fijadoDe(clase) {
      return (this.fijadoLeft[clase] ?? 0) > 0
    }
    enfocar(e = An.segundos) {
      this.focoLeft = Math.max(this.focoLeft, e)
    }
    gastarFoco() {
      let e = this.focoLeft > 0;
      return this.focoLeft = 0, e
    }
    usar(e) {
      this.ultimo = e
    }
    get ultimoUsado() {
      return this.ultimo
    }
    get anulado() {
      return this.anuladoLeft > 0 ? this.anuladoId : null
    }
    estaAnulado(e) {
      return this.anuladoLeft > 0 && this.anuladoId === e
    }
    anular(e = jn.segundos) {
      if (window.__PR_PASIVAS_COMBATE?.despiste?.(this.dueno)) return null;
      return this.ultimo ? (this.anuladoId = this.ultimo, this.anuladoLeft = Math.max(0, e), this.anuladoId) : null
    }
    // Cute Charm: like Disable, but it does not let any attack be used
    get enamorado() {
      return this.enamoradoLeft > 0
    }
    enamorarse(e = jn.segundos) {
      if (window.__PR_PASIVAS_COMBATE?.despiste?.(this.dueno)) return !1;
      return this.enamoradoLeft = Math.max(this.enamoradoLeft, e), !0
    }
    get enfurecido() {
      return this.furiaLeft > 0
    }
    enfurecer(e = Mn.segundos) {
      this.furiaLeft = Math.max(0, e), this.furiaSubidas = 0
    }
    subirPorFuria() {
      return this.furiaLeft <= 0 || this.furiaSubidas >= Mn.subidas ? !1 : (this.furiaSubidas++, !0)
    }
    // One streak for all the attacks that build up (Rollout, Fury Cutter): each hit in a row raises it (streakHit) and
    // Defense Curl adds to it. A miss of one of them cuts it, or z.ventana seconds without another
    get streak() {
      return this.streakLeft > 0 ? this.streakN : 0
    }
    setStreak(e) {
      this.streakN = Math.max(0, Math.min(z.racha, e)), this.streakLeft = this.streakN > 0 ? z.ventana : 0
    }
    // Its next hit is stronger («furia» chip and square, effect-icons.js): Rage, the streak, Charge waiting for its
    // Electric hit, or an attack that hits back (revengeWindow, regions.js) while it is ready
    get fury() {
      return this.enfurecido || this.streakReady || prCargas.has(this.dueno) || this.revengeReady
    }
    // Only with an attack that uses it (buildsUp, regions.js): Defense Curl alone gives nothing
    get streakReady() {
      return this.streak > 0 && this.dueno.moves.some(e => e.buildsUp)
    }
    get revengeReady() {
      return this.dueno.moves.some(e => e.revengeWindow > 0 && this.golpeadoHace(e.revengeWindow))
    }
    marcarGolpe() {
      this.desdeGolpe = 0
    }
    golpeadoHace(e) {
      return this.desdeGolpe <= e
    }
    get trabado() {
      return this.trabaLeft > 0
    }
    get trabaRestante() {
      return this.trabaLeft
    }
    // by: the name of what traps it, as a path of the language files
    trabar(e, by) {
      this.trabaLeft = Math.max(this.trabaLeft, Math.max(0, e)), this.trabaPor = by
    }
    tick(e) {
      this.trabaLeft > 0 && (this.trabaLeft = Math.max(0, this.trabaLeft - e)), this.desdeGolpe < 1 / 0 && (this.desdeGolpe += e), this.furiaLeft > 0 && (this.furiaLeft = Math.max(0, this.furiaLeft - e)), this.streakLeft > 0 && (this.streakLeft = Math.max(0, this.streakLeft - e)), this.cegueraLeft > 0 && (this.cegueraLeft = Math.max(0, this.cegueraLeft - e)), this.fijadoLeft.fisico > 0 && (this.fijadoLeft.fisico = Math.max(0, this.fijadoLeft.fisico - e)), this.fijadoLeft.especial > 0 && (this.fijadoLeft.especial = Math.max(0, this.fijadoLeft.especial - e)), this.focoLeft > 0 && (this.focoLeft = Math.max(0, this.focoLeft - e)), this.anuladoLeft > 0 && (this.anuladoLeft = Math.max(0, this.anuladoLeft - e)), this.enamoradoLeft > 0 && (this.enamoradoLeft = Math.max(0, this.enamoradoLeft - e))
    }
    limpiar() {
      this.cegueraLeft = 0, this.cegueraN = 0, this.fijadoLeft.fisico = 0, this.fijadoLeft.especial = 0, this.focoLeft = 0, this.anuladoId = null, this.anuladoLeft = 0, this.enamoradoLeft = 0, this.ultimo = null, this.furiaLeft = 0, this.furiaSubidas = 0, this.streakN = 0, this.streakLeft = 0, this.desdeGolpe = 1 / 0, this.trabaLeft = 0
    }
  },
  Bn = class extends Dn {
    burnTime = -1;
    burnPending = 0;
    // G-Max damage over time (Vine Lash / Wildfire / Cannonade): like the burn but its own status, shown as MAX
    gmaxTime = -1;
    gmaxPending = 0;
    poisonTime = -1;
    poisonPending = 0;
    poisonGrave = !1;
    toxicTicks = 0;
    tauntLeft = 0;
    freezeLeft = 0;
    meltedByFire = !1;
    paraTime = -1;
    paraJolts = 0;
    confuseTime = -1;
    confusePhase = 0;
    confuseDuration = m.duracion;
    confuseStumbles = 0;
    sleepLeft = 0;
    // How likely each hit is to wake it: 1 (the first one does) in every sleep but Rest's (attacks/rest.js)
    wakeChance = 1;
    raizLeft = 0;
    stages = new Map;
    menores = new zn(this);
    get combatStats() {
      if (this.stages.size === 0) return this.stats;
      let e = {};
      for (let [t, n] of this.stages) e[t] = n.etapas;
      return ve(this.stats, e)
    }
    stageOf(e) {
      return this.stages.get(e)?.etapas ?? 0
    }
    get stageCount() {
      return this.stages.size
    }
    get isParalyzed() {
      return this.paraTime >= 0
    }
    get isConfused() {
      return this.confuseTime >= 0
    }
    get confusionStumbles() {
      return this.confuseStumbles
    }
    get paralysisJolts() {
      return this.paraJolts
    }
    get isBurned() {
      return this.burnTime >= 0
    }
    get isGmax() {
      return this.gmaxTime >= 0
    }
    get isBadlyPoisoned() {
      return this.poisonTime >= 0 && this.poisonGrave
    }
    get poisonWasGrave() {
      return this.poisonGrave
    }
    get isTaunted() {
      return this.tauntLeft > 0
    }
    get isPoisoned() {
      return this.poisonTime >= 0
    }
    get isFrozen() {
      return this.freezeLeft > 0
    }
    get isRooted() {
      return this.raizLeft > 0
    }
    get raizRestante() {
      return this.raizLeft
    }
    enraizar(e) {
      if (this.fainted || this.retired || !(e > 0)) return !1;
      let t = this.raizLeft <= 0;
      return this.raizLeft = Math.max(this.raizLeft, e), t
    }
    desenraizar() {
      let e = this.raizLeft > 0;
      return this.raizLeft = 0, e
    }
    get isAsleep() {
      return this.sleepLeft > 0
    }
    get wasMeltedByFire() {
      return this.meltedByFire
    }
    burn(e = v.duracion) {
      if (this.fainted || this.retired) return !1;
      let t = this.burnTime < 0;
      return this.burnTime = Math.max(0, v.duracion - e), t && (this.burnPending = 0), this.drawBars(), t
    }
    gmaxMarcar(e = v.duracion) {
      if (this.fainted || this.retired) return !1;
      let t = this.gmaxTime < 0;
      return this.gmaxTime = Math.max(0, v.duracion - e), t && (this.gmaxPending = 0), this.drawBars(), t
    }
    freeze(e = n.duracion) {
      return this.fainted || this.retired || this.freezeLeft > 0 ? !1 : (this.freezeLeft = Math.max(0, e), this.meltedByFire = !1, this.drawBars(), this.freezeLeft > 0)
    }
    poison(e = !1) {
      if (this.fainted || this.retired || !e && this.poisonTime >= 0 && this.poisonGrave) return !1;
      let t = this.poisonTime < 0 || e && !this.poisonGrave;
      return this.poisonTime = 0, this.poisonGrave = e, e && (this.toxicTicks = 0), t && (this.poisonPending = 0), this.drawBars(), t
    }
    renovarVeneno() {
      this.poisonTime < 0 || this.poisonGrave || (this.poisonTime -= Math.floor(this.poisonTime / ke.cada) * ke.cada)
    }
    nextToxicTick() {
      return this.toxicTicks += 1, this.toxicTicks
    }
    taunt(e) {
      if (this.fainted || this.retired || !(e > 0) || window.__PR_PASIVAS_COMBATE?.despiste?.(this)) return !1;
      let t = this.tauntLeft <= 0;
      return this.tauntLeft = e, this.drawBars(), t
    }
    takePoisonTicks() {
      let e = this.poisonPending;
      return this.poisonPending = 0, e
    }
    confuse(e, t = m.duracion) {
      if (this.fainted || this.retired) return !1;
      let n = this.confuseTime < 0;
      return this.confuseDuration = je(n ? 0 : this.confuseDuration - this.confuseTime, t), this.confuseTime = 0, n && (this.confusePhase = Number.isFinite(e) ? e : 0), this.drawBars(), n && window.__PR_PASIVAS_COMBATE?.alConfundir?.(this), n
    }
    get paralysisLeft() {
      return this.paraTime < 0 ? 0 : Math.max(0, b.duracion - this.paraTime)
    }
    paralyze(e = b.duracion) {
      if (this.fainted || this.retired) return !1;
      let t = this.paraTime < 0,
        n = Math.max(0, b.duracion - Math.min(b.duracion, e));
      return this.paraTime = t ? n : Math.min(this.paraTime, n), this.drawBars(), t
    }
    changeStat(e, t, n = t > 0 ? _.subida : _.duracion, r = _.techo) {
      if (this.fainted || this.retired || !Number.isFinite(t)) return 0;
      let i = this.stageOf(e),
        a = t > 0 ? Math.min(_.max, Math.max(r, i)) : _.max,
        o = Math.max(-_.max, Math.min(a, i + Math.trunc(t)));
      return o === 0 ? this.stages.delete(e) : this.stages.set(e, {
        etapas: o,
        left: Math.max(0, n)
      }), this.drawBars(), o - i
    }
    sleep(e = ge.duracion, wakeChance = 1) {
      return this.fainted || this.retired || this.sleepLeft > 0 || !(e > 0) ? !1 : (this.sleepLeft = e, this.wakeChance = wakeChance, this.hitsTaken += 1, this.play(`Sleep`, !0) || this.play(`Idle`, !0), this.drawBars(), !0)
    }
    wake() {
      return this.sleepLeft <= 0 ? !1 : (this.sleepLeft = 0, this.retornos.terminar(`dormir`, this.clock), !this.fainted && this.anim.nombre === `Sleep` && this.play(`Idle`, !0), this.drawBars(), !0)
    }
    resetStages() {
      let e = this.stages.size;
      return e === 0 ? 0 : (this.stages.clear(), this.drawBars(), e)
    }
    curarEstado(e) {
      switch (e) {
        case `quemadura`:
          this.burnTime = -1, this.burnPending = 0;
          break;
        case `gmax`:
          this.gmaxTime = -1, this.gmaxPending = 0;
          break;
        case `veneno`:
          this.poisonTime = -1, this.poisonPending = 0, this.poisonGrave = !1, this.toxicTicks = 0;
          break;
        case `paralisis`:
          this.paraTime = -1;
          break;
        case `sueno`:
          this.wake();
          return;
        case `congelado`:
          this.freezeLeft = 0;
          break;
        case `confusion`:
          this.confuseTime = -1;
          break;
        case `mofa`:
          this.tauntLeft = 0
      }
      this.drawBars()
    }
    thaw() {
      this.freezeLeft <= 0 || (this.freezeLeft = 0, this.retornos.terminar(`congelar`, this.clock), this.meltedByFire = !0, this.drawBars())
    }
    takeBurnPinches() {
      let e = this.burnPending;
      return this.burnPending = 0, e
    }
    takeGmaxPinches() {
      let e = this.gmaxPending;
      return this.gmaxPending = 0, e
    }
    estadosCongelables() {
      return {
        quemadura: this.burnTime >= 0 ? {
          transcurrido: this.burnTime
        } : null,
        veneno: this.poisonTime >= 0 ? {
          transcurrido: this.poisonTime,
          grave: this.poisonGrave,
          pinchazos: this.toxicTicks
        } : null,
        paralisis: this.paraTime >= 0 ? {
          transcurrido: this.paraTime
        } : null,
        sueno: this.sleepLeft > 0 ? {
          restante: this.sleepLeft,
          wakeChance: this.wakeChance
        } : null,
        congelado: this.freezeLeft > 0 ? {
          restante: this.freezeLeft
        } : null
      }
    }
    tickConfusion(e) {
      if (this.confuseTime < 0 || this.fainted) return;
      let t = this.confuseTime;
      this.confuseTime += e;
      let n = l(t, this.confuseTime, this.confuseDuration);
      for (let e = 0; e < n; e++) h(m.probTropiezo, this.azar.siguiente) && (this.stunLeft = Math.max(this.stunLeft, m.tropiezo), this.confuseStumbles += 1);
      this.confuseTime >= this.confuseDuration && (this.confuseTime = -1, this.drawBars())
    }
    tickParalysis(e) {
      if (this.paraTime < 0 || this.fainted) return;
      let t = this.paraTime;
      this.paraTime += e;
      let n = c(t, this.paraTime);
      for (let e = 0; e < n; e++) h(b.probTrabado, this.azar.siguiente) && (this.stunLeft = Math.max(this.stunLeft, b.trabado), this.paraJolts += 1);
      this.paraTime >= b.duracion && (this.paraTime = -1, this.drawBars())
    }
    tickStages(e) {
      if (this.stages.size !== 0) {
        for (let [t, n] of this.stages) {
          let r = n.left - e;
          r <= 0 ? this.stages.delete(t) : this.stages.set(t, {
            ...n,
            left: r
          })
        }
        this.stages.size === 0 && this.drawBars()
      }
    }
    tickTaunt(e) {
      this.tauntLeft <= 0 || (this.tauntLeft = Math.max(0, this.tauntLeft - e), this.tauntLeft <= 0 && this.drawBars())
    }
    tickPoison(e) {
      if (this.poisonTime < 0 || this.fainted) return;
      let t = this.poisonTime;
      this.poisonTime += e, this.poisonPending += this.poisonGrave ? Ve(t, this.poisonTime) : Re(t, this.poisonTime), this.poisonTime >= (this.poisonGrave ? Fe.duracion : ke.duracion) && (this.poisonTime = -1, this.drawBars())
    }
    tickBurn(e) {
      if (this.burnTime < 0 || this.fainted) return;
      let t = this.burnTime;
      this.burnTime += e, this.burnPending += he(t, this.burnTime), this.burnTime >= v.duracion && (this.burnTime = -1, this.drawBars())
    }
    tickGmax(e) {
      if (this.gmaxTime < 0 || this.fainted) return;
      let t = this.gmaxTime;
      this.gmaxTime += e, this.gmaxPending += he(t, this.gmaxTime), this.gmaxTime >= v.duracion && (this.gmaxTime = -1, this.drawBars())
    }
    agrietarHielo() {
      this.freezeLeft > 0 && (this.freezeLeft = Math.max(0, this.freezeLeft - n.grietaPorGolpe), this.retornos.terminar(`congelar`, this.clock + this.freezeLeft))
    }
    limpiarAlterados() {
      this.burnTime = -1, this.burnPending = 0, this.gmaxTime = -1, this.gmaxPending = 0, this.poisonTime = -1, this.poisonPending = 0, this.poisonGrave = !1, this.toxicTicks = 0, this.tauntLeft = 0, this.freezeLeft = 0, this.meltedByFire = !1, this.paraTime = -1, this.confuseTime = -1, this.sleepLeft = 0, this.raizLeft = 0, this.stages.clear(), this.menores.limpiar()
    }
    restaurarAlterados(e) {
      e.quemadura && (this.burnTime = e.quemadura.transcurrido), e.veneno && (this.poisonTime = e.veneno.transcurrido, this.poisonGrave = e.veneno.grave, this.toxicTicks = e.veneno.pinchazos), e.paralisis && (this.paraTime = e.paralisis.transcurrido), this.freezeLeft = e.congelado?.restante ?? 0
    }
    dormirDelBanco(e) {
      e.sueno && (this.sleepLeft = e.sueno.restante, this.wakeChance = e.sueno.wakeChance ?? 1, this.play(`Sleep`, !0) || this.play(`Idle`, !0))
    }
    tickHielo(e) {
      this.freezeLeft > 0 && (this.freezeLeft = Math.max(0, this.freezeLeft - e), this.freezeLeft <= 0 && this.drawBars())
    }
    tickSueno(e) {
      this.sleepLeft > 0 && (this.sleepLeft = Math.max(1e-6, this.sleepLeft - e), this.sleepLeft <= 1e-6 && this.wake())
    }
    tickAlterados(e) {
      this.tickBurn(e), this.tickGmax(e), this.tickPoison(e), this.tickTaunt(e), this.tickParalysis(e), this.tickConfusion(e), this.tickStages(e), this.raizLeft > 0 && (this.raizLeft = Math.max(0, this.raizLeft - e));
      let PRamor = this.menores.enamorado;
      this.menores.tick(e), PRamor !== this.menores.enamorado && this.drawBars()
    }
  },
  B = 60,
  Vn = {
    fase: `calma`,
    lado: 0,
    fuerza: 0,
    progreso: 0
  };

function Hn(e, t) {
  let n = Math.imul(e ^ t, 2246822507);
  return n ^= n >>> 13, n = Math.imul(n, 3266489909), n ^= n >>> 16, n >>> 0
}

function Un(e) {
  let t = x.viento,
    n = Math.round(t.desfaseMin * B),
    r = Math.round((t.desfaseMax - t.desfaseMin) * B) + 1;
  return {
    inicio: n + Hn(e, 2654435769) % r,
    lado: Hn(e, 668265263) % 2 == 0 ? 1 : -1
  }
}

function Wn(e, t = x.viento.ventana) {
  let n = x.viento,
    r = Math.round(e * B),
    i = Math.round(t * B),
    a = Math.floor(r / i);
  if (a < 1) return Vn;
  let o = r - a * i,
    {
      inicio: s,
      lado: c
    } = Un(a),
    l = Math.round(n.aviso * B),
    u = Math.round(n.rafaga * B);
  if (o < s - l || o >= s + u) return Vn;
  if (o < s) return {
    fase: `aviso`,
    lado: c,
    fuerza: 0,
    progreso: (o - (s - l)) / l
  };
  let d = Math.round(n.rampa * B);
  return {
    fase: `rafaga`,
    lado: c,
    fuerza: Math.min(1, (o - s) / d, (s + u - o) / d),
    progreso: (o - s) / u
  }
}

function Gn(e) {
  return e.rafagasCada ?? x.viento.ventana
}

function Kn(e) {
  return e.viento ? Wn(e.reloj ?? 0, Gn(e)) : Vn
}

function qn(e) {
  return {
    x: e.lado * e.fuerza * x.viento.velocidad,
    z: 0
  }
}

function Jn(e, t, n, r, i, a) {
  let o = qn(t);
  return o.x === 0 && o.z === 0 || !(i > 0) ? n : y(e, n, {
    x: n.x + o.x * i,
    z: n.z + o.z * i
  }, r, {
    sobreHoyos: a || e.abismo === !0
  })
}
/* ARENAS NUEVAS (geiseres, meteoro): obstaculos con horario (aviso -> encendido -> apagado) y golpe de zona.
   Copia adaptada del online (context: xn, Cn, wn, Tn, En, Dn). */
var prApagado = {
  fase: `apagado`
};

function prFaseHorario(e, t) {
  let n = t - e.desde;
  if (e.periodo === void 0) return n >= 0 ? e.dura === void 0 || n < e.dura ? {
    fase: `encendido`,
    hace: n,
    ciclo: 0
  } : prApagado : -n <= e.aviso ? {
    fase: `aviso`,
    falta: -n
  } : prApagado;
  if (n < -e.aviso) return prApagado;
  let r = Math.floor(n / e.periodo),
    i = n - r * e.periodo;
  if (n >= 0 && i < (e.dura ?? e.periodo)) return {
    fase: `encendido`,
    hace: i,
    ciclo: r
  };
  let a = e.periodo - i;
  return a <= e.aviso ? {
    fase: `aviso`,
    falta: a
  } : prApagado
}

function prConHorario(e) {
  return e.obstaculos.some(e => e.horario !== void 0)
}

function prParedConHorario(e) {
  return e.horario !== void 0 && (e.tipo === `muro` || e.tipo === `hoyo` || e.tipo === `cantero`)
}

function prSacarDePared(e, n, r, i) {
  if (!e.avisos) return null;
  let a = e.reloj ?? 0;
  for (let o of e.obstaculos) {
    if (!prParedConHorario(o) || !o.horario || !prPuntoEnForma(o.forma, n, r)) continue;
    let s = prFaseHorario(o.horario, a);
    if (s.fase === `encendido` && s.hace < i) return be(e, n, r)
  }
  return null
}

function prGolpeAlcanza(e, n) {
  let r = e.golpe?.radio;
  if (r === void 0) return prPuntoEnForma(e.forma, n, 0);
  let i = ce(e.forma),
    a = n.x - i.x,
    o = n.z - i.z;
  return a * a + o * o < r * r
}

function prGolpesDeZona(e, t, n, r) {
  if (!e.avisos) return [];
  let i = e.base ?? e,
    a = e.reloj ?? 0,
    o = [];
  return i.obstaculos.forEach((e, i) => {
    if (!e.golpe || !e.horario) return;
    let s = prFaseHorario(e.horario, a);
    if (s.fase !== `encendido` || r.get(i) === s.ciclo) return;
    let c = e.golpe.dura ?? e.horario.dura ?? 0;
    (s.hace <= c || s.hace < n) && prGolpeAlcanza(e, t) && o.push({
      indice: i,
      ciclo: s.ciclo,
      fraccion: e.golpe.fraccion,
      tipo: e.tipo
    })
  }), o
}

function prDanoDeGolpe(e, t) {
  return Math.max(1, Math.floor(e * t))
}
var Yn = {
    avance: .3,
    segundos: 1
  },
  Xn = .5,
  Zn = class extends Bn {
    golpesVistos = new Map;
    alGolpeDeZona = null;
    locked = !1;
    jumping = !1;
    // A jump animation on the ground (playGroundHop)
    hopping = !1;
    caeAlAbismo = !1;
    prev = {
      x: 0,
      z: 0
    };
    deslizamiento = {
      x: 0,
      z: 0
    };
    pedidoEnHielo = {
      x: 0,
      z: 0
    };
    caminoEsteCuadro = !1;
    trabadoSegundos = 0;
    chocando = !1;
    // What it walked against in this tick, if it is on rails (railPush); the fight moves it (battle-scene.js pushRails)
    pushes = null;
    lavaAcumulada = null;
    graciaDeCerco = 0;
    baldosa = yn;
    enCinta = !1;
    venenoDelGas = !1;
    get conFlotador() {
      return se(this.mapa, this)
    }
    get avisoDeBaldosa() {
      let e = this.baldosa;
      return e.en ? {
        baldosa: e.en,
        progreso: Math.min(1, e.aviso / x.baldosa.aviso)
      } : null
    }
    pasoDelPiso(e) {
      this.__cruce && this.pasoCruce(e);
      let t = this.caminoEsteCuadro;
      this.caminoEsteCuadro = !1, t || (this.trabadoSegundos = 0, this.mapa.superficie === `hielo` && (prResbala(this) ? this.patinar(e) : (this.deslizamiento = {
        x: 0,
        z: 0
      }, this.pedidoEnHielo = {
        x: 0,
        z: 0
      })));
      // The fight is over: the arena does nothing else to anyone (wind, falls, lava, fences, conveyors, whirlpools...)
      if (this.peleaTerminada) return;
      this.mapa.viento && this.soplarViento(e), this.soplarArena(e), this.salirDelMuro(e, t), this.mapa.abismo && this.verSiCae(), this.mapa.avisos && this.pasoDeHorario(e), this.mapa.obstaculos.length > 0 && (this.pisarLava(e), this.pisarZonas(e))
    }
    // Ghost inside a wall, fence or planter and not walking (stopped, asleep, stunned…): it drifts out, as if it walked
    // out, toward where it was going (walking, dodging or pushed): the first free spot that way; if there is none, the
    // nearest one. Walking, it keeps going through. A flier left on the floor inside a flower bed drifts out the same way
    salirDelMuro(e, camina) {
      let u = this.__posAntMuro;
      if (this.__posAntMuro = { x: this.x, z: this.z }, u && !this.__salidaMuro) {
        let dx = this.x - u.x, dz = this.z - u.z, l = Math.hypot(dx, dz);
        l > .5 && (this.__dirMuro = { x: dx / l, z: dz / l })
      }
      if (!(e > 0) || this.fainted || this.retired || this.__cruce || this.jumping || this.estado !== `suelo` || !(this.mapa.obstaculos.length > 0)) return void(this.__salidaMuro = null);
      let o = Ne(this.mapa, this.pos, x.bodyRadius),
        fantasma = prAtraviesa(this),
        // One that flew over a flower bed and touches the floor again (asleep, Roost, Gravity…) also gets out of it,
        // even walking (it cannot walk inside it)
        cantero = !fantasma && o?.tipo === `cantero` && prEnSuelo(this);
      if (!o || o.tipo === `hoyo` || !(fantasma ? !camina : cantero)) return void(this.__salidaMuro = null);
      let d = this.__salidaMuro || (this.__salidaMuro = this.salidaDelMuro()),
        dx = d.x - this.x,
        dz = d.z - this.z,
        l = Math.hypot(dx, dz),
        p = prSalidaDelMuro * e;
      if (!(l > 0)) return void(this.__salidaMuro = null);
      l <= p ? (this.x = d.x, this.z = d.z) : (this.x += dx / l * p, this.z += dz / l * p), this.__posAntMuro = { x: this.x, z: this.z }
    }
    salidaDelMuro() {
      let m = this.mapa, d = this.__dirMuro;
      if (d) for (let s = 4; s <= 400; s += 4) {
        let q = { x: this.x + d.x * s, z: this.z + d.z * s };
        if (q.x < -m.halfWidth || q.x > m.halfWidth || q.z < 0 || q.z > m.depth) break;
        if (pe(m, q, x.bodyRadius)) return q
      }
      return be(m, this.pos, x.bodyRadius)
    }
    pasoDeHorario(e) {
      if (this.fainted || this.retired || this.estado !== `suelo`) return;
      let t = this.jumping ? null : prSacarDePared(this.mapa, this.pos, x.bodyRadius, e);
      t && (this.x = t.x, this.z = t.z, this.prev = t, j(`sacadosDeEncima`));
      for (let t of prGolpesDeZona(this.mapa, this.pos, e, this.golpesVistos)) {
        this.golpesVistos = new Map(this.golpesVistos).set(t.indice, t.ciclo);
        if (window.__PR_PASIVAS_COMBATE?.sinDanoDelPiso?.(this, t.tipo === `geiser` || t.tipo === `rayo` || t.tipo === `volcan` ? t.tipo : `roca`)) continue;
        let e = this.takeStatusDamage(prDanoDeGolpe(this.maxHp, t.fraccion));
        if (j(`golpesDeZona`), j(`danoDeGolpe`, e), this.alGolpeDeZona?.(e), this.fainted) return
      }
    }
    get llevadoPorCinta() {
      return this.enCinta
    }
    move(e, t, n, r = this.speed) {
      if (this.enCinta) return !1;
      this.confuseTime >= 0 && ({
        x: e,
        z: t
      } = Ce(e, t, xe(this.confuseTime, this.confusePhase)));
      let i = sn(e, -t);
      if (i === null) return !1;
      let a = Math.hypot(e, t);
      if (this.caminoEsteCuadro = !0, this.mapa.superficie === `hielo` && prResbala(this)) {
        let i = prFactorTelaraña(this, r);
        this.pedidoEnHielo = {
          x: e / a * i,
          z: t / a * i
        }, this.deslizamiento = dn(this.deslizamiento, this.pedidoEnHielo, x.hielo.aceleracion * n), this.deslizarse(n)
      } else {
        let i = prFactorTelaraña(this, r),
          o = {
            x: this.x + e / a * i * n,
            z: this.z + t / a * i * n
          },
          s = this.mapa.obstaculos.length > 0 ? this.moverMidiendo(o, n) : y(this.mapa, this.pos, o, x.bodyRadius);
        this.x = s.x, this.z = s.z
      }
      return this.direction = i, !0
    }
    moverMidiendo(e, t) {
      // Crossing to another platform (empujarBorde): it does not walk meanwhile
      if (this.__cruce) return this.pos;
      // Pushing something on rails: straight up to it, without sliding off
      this.pushes = railPush(this, e), this.pushes && (e = {
        x: this.pushes.x,
        z: this.z
      });
      let n = y(this.mapa, this.pos, e, x.bodyRadius, {
          sobreHoyos: prSobreHoyos(this, this.jumping),
          atraviesa: prAtraviesa(this),
          vuela: !prEnSuelo(this)
        }),
        r = Math.hypot(e.x - this.x, e.z - this.z),
        i = Math.hypot(n.x - this.x, n.z - this.z);
      if (this.contarChoque(e, r > 0 && i < Xn * r), this.empujarBorde(e, t, r > 0 && i < Xn * r), r > 0 && i < Yn.avance * r) {
        let e = this.trabadoSegundos;
        this.trabadoSegundos += t, e < Yn.segundos && this.trabadoSegundos >= Yn.segundos && j(`trabados`)
      } else this.trabadoSegundos = 0;
      return n
    }
    // Void arenas: the Diglett family, Kadabra and Alakazam (weather.js cruzaBordes) walking 0.1 s against the edge
    // of a hole reach the first platform in that direction, whatever the distance. A wall in between, or no platform
    // that way: nothing
    empujarBorde(e, t, choca) {
      let modo = this.mapa.abismo === !0 && choca && !this.jumping && this.estado === `suelo` && window.__PR_CLIMA?.cruzaBordes?.(this);
      if (!modo || Ne(this.mapa, e, x.bodyRadius)?.tipo !== `hoyo`) return void(this.__empujaBorde = 0);
      if ((this.__empujaBorde = (this.__empujaBorde || 0) + t) < .1) return;
      this.__empujaBorde = 0;
      let dx = e.x - this.x,
        dz = e.z - this.z,
        d = Math.hypot(dx, dz),
        m = this.mapa,
        paso = 6,
        cruzo = !1;
      if (!(d > 0)) return;
      dx /= d, dz /= d;
      for (let s = paso;; s += paso) {
        let p = {
          x: this.x + dx * s,
          z: this.z + dz * s
        };
        if (p.x < -m.halfWidth || p.x > m.halfWidth || p.z < 0 || p.z > m.depth) return;
        if (pe(m, p, x.bodyRadius)) {
          // The real Dig / Teleport (weather.js cruzar); if they are not loaded, the plain crossing (pasoCruce)
          if (cruzo) return void(window.__PR_CLIMA?.cruzar?.(this, p, modo) || (this.__cruce = {
            t: 0,
            a: p,
            modo,
            movido: !1
          }));
          continue
        }
        let o = Ne(m, p, x.bodyRadius);
        if (o && o.tipo !== `hoyo`) return;
        cruzo = !0
      }
    }
    // The crossing, 0.16 s out and 0.16 s in: digging sinks into the floor and comes out; teleporting vanishes
    // with a flash and reappears
    pasoCruce(e) {
      let c = this.__cruce,
        M = .16,
        excava = c.modo === `excavar`;
      if (this.fainted || this.retired) return this.terminarCruce();
      c.t === 0 && !c.movido && !excava && this.flashTint?.(16751103, M);
      c.t += e;
      let k = Math.min(1, c.t / M);
      if (!c.movido) {
        excava ? this.setSquash(1 - .92 * k, 1 + .25 * k) : this.setHidden?.(k >= .5);
        if (c.t < M) return;
        this.x = c.a.x, this.z = c.a.z, this.prev = c.a, c.movido = !0, c.t = 0;
        return
      }
      excava ? this.setSquash(.08 + .92 * k, 1.25 - .25 * k) : k >= .5 && !c.visto && (c.visto = !0, this.setHidden?.(!1), this.flashTint?.(16751103, .25));
      c.t >= M && this.terminarCruce()
    }
    terminarCruce() {
      this.__cruce = null, this.setSquash(1, 1), this.setHidden?.(!1)
    }
    contarChoque(e, t) {
      if (t && !this.chocando) {
        let t = Ne(this.mapa, e, x.bodyRadius);
        t && j(t.tipo === `hoyo` ? `choquesHoyo` : `choquesMuro`)
      }
      this.chocando = t
    }
    deslizarse(e) {
      if (!(e > 0)) return;
      let t = this.moverMidiendo({
        x: this.x + this.deslizamiento.x * e,
        z: this.z + this.deslizamiento.z * e
      }, e);
      this.deslizamiento = {
        x: (t.x - this.x) / e,
        z: (t.z - this.z) / e
      }, this.x = t.x, this.z = t.z
    }
    patinar(e) {
      this.locked || this.stunLeft > 0 || this.freezeLeft > 0 || this.fainted ? this.deslizamiento = {
        x: 0,
        z: 0
      } : (this.pedidoEnHielo = {
        x: 0,
        z: 0
      }, this.deslizamiento = dn(this.deslizamiento, {
        x: 0,
        z: 0
      }, x.hielo.frenado * e), (this.deslizamiento.x !== 0 || this.deslizamiento.z !== 0) && this.deslizarse(e))
    }
    get patinada() {
      return {
        vel: this.deslizamiento,
        pedido: this.pedidoEnHielo
      }
    }
    pisarLava(e) {
      if (this.fainted || this.retired || this.estado !== `suelo` || this.jumping || !ee(this.mapa, this.pos)) {
        this.lavaAcumulada = null;
        return
      }
      let t = pn(this.lavaAcumulada, e);
      this.lavaAcumulada = t.acumulado;
      for (let e = 0; e < t.tics && !this.fainted; e++) {
        let e = window.__PR_PASIVAS_COMBATE?.sinDanoDelPiso?.(this, `lava`) ? 0 : this.takeStatusDamage(fn(this.maxHp));
        // Immune to the floor (sinDanoDelPiso): no damage and no hit flash / number either
        j(`danoDeLava`, e), e > 0 && this.alPisarLava?.(e), this.fainted && j(`muertesPorLava`)
      }
    }
    pisarZonas(e) {
      if (this.fainted || this.retired) return;
      let t = this.estado === `suelo`;
      this.pisarGas(t && !this.jumping, e);
      let n = _n(this.mapa, this.graciaDeCerco, this.pos, x.bodyRadius, e, t && !prAtraviesa(this));
      if (this.graciaDeCerco = n.gracia, n.empuje && (this.x = n.empuje.x, this.z = n.empuje.z, n.dano)) {
        let e = n.sinDano || window.__PR_PASIVAS_COMBATE?.sinDanoDelPiso?.(this, `cerco`) ? 0 : this.takeStatusDamage(vn(this.maxHp));
        if (j(`contactosCerco`), j(`danoDeCerco`, e), this.alTocarCerco?.(e), this.fainted) return
      }
      let r = bn(this.mapa, this.baldosa, this.pos, x.bodyRadius, e, t && !this.jumping && this.canMove);
      if (this.baldosa = r.estado, r.destino) {
        let e = this.pos;
        this.x = r.destino.x, this.z = r.destino.z, this.prev = r.destino, j(`teletransportes`), this.alCruzarBaldosa?.(e, r.destino)
      }
      // Arenas with "cintasSoloAlPisar" (Faro, Tierra): the conveyor does not push who does not step on it (flying or
      // levitating; with Gravity it does)
      let cinta = t && !this.jumping && (!(this.mapa.cintasSoloAlPisar === !0 && !prEnSuelo(this)));
      this.pisarCinta(cinta, e);
      // remolinos: solo el que camina en el suelo (volador o levitando no; con Gravedad sí, como en el resto del piso)
      // Quicksand ("movediza" arenas: Desierto) does not catch who wears boots
      let a = t && !this.jumping && prEnSuelo(this);
      if (prLlevaBotas(this) && this.mapa.movediza === !0) a = !1;
      this.pisarRemolino(a, e)
    }
    pisarRemolino(e, t) {
      let n = prArrastreRemolino(this.mapa, this.pos, x.bodyRadius, t, e);
      this.enRemolino = n !== null, n && (this.x = n.x, this.z = n.z)
    }
    pisarCinta(e, t) {
      let n = xn(this.mapa, this.pos, x.bodyRadius, t, e);
      n && !this.enCinta && j(`cintasTomadas`), this.enCinta = n !== null, n && (this.x = n.x, this.z = n.z)
    }
    pisarGas(e, t) {
      this.isPoisoned || (this.venenoDelGas = !1), e && u(this.mapa, this.pos) && !window.__PR_PASIVAS_COMBATE?.sinGas?.(this) && (j(`segundosEnGas`, t), this.isPoisoned && !this.isBadlyPoisoned ? (this.renovarVeneno(), this.venenoDelGas = !0) : this.isPoisoned || this.alPisarGas?.() && (this.venenoDelGas = !0, j(`envenenadosPorGas`)))
    }
    soplarViento(e) {
      if (this.fainted || this.retired || this.estado === `subsuelo`) return;
      // Rock, Ground and Steel types, underground movers and Dynamax are not pushed by the map's wind
      if (this.tipos.some(t => t === `rock` || t === `ground` || t === `steel`) || window.__PR_CLIMA?.sinViento?.(this)) return;
      let t = Jn(this.mapa, Kn(this.mapa), this.pos, x.bodyRadius, e * (!this.jumping && window.__PR_CLIMA?.pisa?.(this) ? .5 : 1), prSobreHoyos(this, this.jumping || this.estado === `aire`));
      (t.x !== this.x || t.z !== this.z) && (this.caeAlAbismo = !0), this.x = t.x, this.z = t.z
    }
    // Sandstorm wind (clima.js empujeArena): same movement as the map's wind, toward where the caster's side faces
    soplarArena(e) {
      if (this.fainted || this.retired || this.estado === `subsuelo` || !(e > 0)) return;
      let v = window.__PR_CLIMA?.empujeArena?.(this);
      if (!v) return;
      let t = y(this.mapa, this.pos, {
        x: this.x + v.x * e,
        z: this.z + v.z * e
      }, x.bodyRadius, {
        sobreHoyos: prSobreHoyos(this, this.jumping || this.estado === `aire` || this.mapa.abismo === !0),
        atraviesa: prAtraviesa(this),
        vuela: !prEnSuelo(this)
      });
      (t.x !== this.x || t.z !== this.z) && (this.caeAlAbismo = !0), this.x = t.x, this.z = t.z
    }
    get porArriba() {
      // Light Metal: does not fall. Roost: loses Flying → can fall into the nest's void.
      if (window.__PR_PASIVAS_COMBATE?.noCae?.(this)) return !0;
      // Roost and sleep put it on the floor: over a hole, it falls
      if (this.__roostGrounded || this.isAsleep) return !1;
      // Gravity brings fliers down to the ground: they can fall into the void like the rest
      if (window.__PR_CLIMA?.hay?.(`gravedad`)) return !1;
      let C = window.__PR_CLIMA;
      return C?.flota ? (this.mapa.abismo === !0 || this.mapa.volantesSobreHoyos === !0) && C.flota(this) : Ie(this.mapa, this.key)
    }
    verSiCae() {
      let e = this.caeAlAbismo, arriba = this.porArriba;
      // It was floating over a hole and stops floating (starts walking, falls asleep, Gravity…): it falls, it is not
      // moved to the platform
      this.__arribaAntes && !arriba && (e = !0), this.__arribaAntes = arriba;
      if (this.caeAlAbismo = !1, !(this.fainted || this.retired || this.estado !== `suelo` || this.jumping || arriba || !ue(this.mapa, this.pos))) {
        if (e) j(`caidas`), Kn(this.mapa).fase === `rafaga` && j(`caidasConViento`), this.takeStatusDamage(this.hp, void 0, !0);
        else {
          let e = be(this.mapa, this.pos, x.bodyRadius);
          this.x = e.x, this.z = e.z
        }
      }
    }
    get envenenadoPorGas() {
      return this.venenoDelGas && this.isPoisoned
    }
  },
  Qn = 16752736,
  $n = 13208831,
  er = 16739179,
  tr = class extends Zn {
    salidaEnCurso = null;
    launchGraceLeft = 0;
    lockIsAttack = !1;
    looseAttackLeft = 0;
    invulnerableLeft = 0;
    dashCooldownLeft = 0;
    dashExtra = 0;
    dashExtraMax = 0;
    jumpCooldownLeft = 0;
    restTimer = 0;
    invisibleLeft = 0;
    reveladoLeft = 0;
    seEscondeEnSombras = !1;
    // The fight is over (battle-scene.js verFin): no damage and nothing from the arena reaches it
    peleaTerminada = !1;
    sombraConteo = 0;
    reveladoPorGolpeLeft = 0;
    shownHpExtra = 0;
    armored = !1;
    objetos = null;
    get speed() {
      let e = this.isParalyzed ? b.factorVelocidad : 1,
        n = Ae(this.mapa, this),
        PS = window.__PR_STATS;
      // Stats rework: movement from the current Speed stat (level, stages, abilities, items, paralysis)
      // with Trick Room; then the game's own movement layer: action speedFactor, water, Dynamax
      // (passives factorVelocidad) and the strongest slow-down of a move.
      if (PS) return PS.movimiento(this) * this.speedFactor * n * (window.__PR_PASIVAS_COMBATE?.factorVelocidad?.(this) ?? 1) * PS.factorFrenada(this);
      return me(this.stats.velocidad) * De(this.stageOf(`velocidad`)) * this.speedFactor * e * n * (window.__PR_PASIVAS_COMBATE?.factorVelocidad?.(this) ?? 1) * (window.__PR_CLIMA?.factorVelocidad?.(this) ?? 1) * (this.objetos?.lleva(`panuelo`) && this.moves?.length === 1 ? Y.eleccion : 1) * (prExclusivoSinTransformar(this, `polvoVeloz`) ? Y.polvoVeloz : 1)
    }
    get isResting() {
      return Qe() && !this.fainted && this.sleepLeft <= 0 && this.anim.nombre === `Sleep`
    }
    // A child (parental-child.js) is invisible while its mother is, or it would give her away
    get isInvisible() {
      return (this.invisibleLeft > 0 || this.hundido || !!this.__madre?.isInvisible) && !this.fainted && !this.retired
    }
    get invisiblePorSustituto() {
      return this.invisibleLeft > 0 && !this.fainted && !this.retired
    }
    get hundido() {
      return Tt(this.sombraConteo) && !this.reveladoPorSombra && !this.fainted && !this.retired
    }
    get reveladoPorSombra() {
      return this.reveladoLeft > 0 || this.reveladoPorGolpeLeft > 0
    }
    pasoDeSombra(e, t) {
      this.sombraConteo = wt(this.sombraConteo, t, e)
    }
    get isInvulnerable() {
      return this.invulnerableLeft > 0
    }
    get isBusy() {
      return this.locked || this.jumping || this.stunLeft > 0 || this.freezeLeft > 0 || this.sleepLeft > 0 || this.fainted || !this.playingJump && !this.anim.loop && !this.anim.done
    }
    get isAttacking() {
      return on({
        bloqueado: this.locked,
        bloqueoDeAtaque: this.lockIsAttack,
        ataqueSuelto: this.looseAttackLeft,
        debilitado: this.fainted
      })
    }
    tomarSalida(e) {
      this.salidaEnCurso = e
    }
    soltarSalida(e) {
      this.salidaEnCurso === e && (this.salidaEnCurso = null)
    }
    pedirSalida() {
      this.salidaEnCurso?.pedirSalida()
    }
    get isLocked() {
      return this.locked
    }
    // Its jump animation plays only once, but it does not stop it from moving
    get playingJump() {
      return !this.locked && (this.jumping || this.hopping) && !this.anim.loop && !this.anim.done && this.anim.nombre === this.jumpSheet
    }
    get canMove() {
      return this.enCinta || this.fainted || this.stunLeft > 0 || this.freezeLeft > 0 || this.sleepLeft > 0 || this.raizLeft > 0 ? !1 : this.locked ? this.allowMoveWhileLocked : this.playingJump || this.anim.loop || this.anim.done
    }
    get canDash() {
      // No Guard (global), Dynamax (this actor), Gravity or its shape (weather.js sinEsquiva): no dodge
      // Choice Scarf: the extra dodge does not count under Magic Room
      return !window.__PR_CLIMA?.sinEsquiva?.(this) && !window.__PR_PASIVAS_COMBATE?.bloqueaEsquiva?.(this) && !window.__PR_DINAMAX?.bloqueaEsquiva?.(this) && !window.__PR_CLIMA?.bloqueaEsquivaYSalto?.(this) && !this.locked && !this.jumping && !this.fainted && this.stunLeft <= 0 && this.freezeLeft <= 0 && this.sleepLeft <= 0 && this.raizLeft <= 0 && (this.dashCooldownLeft <= 0 || prDashExtraActiva(this)) && !this.menores.trabado
    }
    get dashCooldown() {
      return this.dashCooldownLeft
    }
    fijarCooldownDeEsquiva(e) {
      this.dashCooldownLeft = Number.isFinite(e) ? Math.max(0, e) : 0
    }
    canCast(e) {
      return !this.isBusy && this.recursos.alcanza(e) && !this.menores.estaAnulado(e.id) && !this.menores.enamorado && (e.familia !== `curacion` || this.curasQueQuedan > 0) && !window.__PR_CLIMA?.bloqueaMovimiento?.(this, e)
    }
    spend(e) {
      Bt(this, e.id), this.menores.usar(e.id), _t(`lanzar`) && this.reveal(), this.locked ? this.lockIsAttack = !0 : this.looseAttackLeft = P.ventanaSuelta, e.familia === `curacion` && this.curasQueQuedan--, this.recursos.gastar(e, this.moves), window.__PR_DINAMAX?.alLanzar?.(this, e), window.__PR_Z?.alLanzar?.(this, e, this.__zCast?.ctx)
    }
    get canBeLaunched() {
      return Xt(this.launchGraceLeft)
    }
    startLaunchGrace(e = 0) {
      this.fainted || this.retired || (this.launchGraceLeft = Math.max(this.launchGraceLeft, Math.max(0, e) + Yt.lanzamiento))
    }
    dashRestoredBy = null;
    restoreDash(e, t) {
      let n = this.dashRestoredBy;
      n && e && n.fuente === e && n.moveId === t && this.clock - n.t < Me.serie || (e && t && (this.dashRestoredBy = {
        fuente: e,
        moveId: t,
        t: this.clock
      }), A(`dashDevuelto`), this.dashCooldownLeft > 0 && A(`dashDevueltoEnCooldown`), this.dashCooldownLeft = Zt().cooldown)
    }
    rest() {
      return !Qe() || this.isBusy || !this.isAlive ? !1 : (this.play(`Sleep`, !0), this.isResting)
    }
    stopResting() {
      this.isResting && this.play(`Idle`, !0)
    }
    get canJump() {
      // No Guard (global), Dynamax (this actor), Gravity or its shape (weather.js sinSalto): no jump
      return !window.__PR_CLIMA?.sinSalto?.(this) && !window.__PR_PASIVAS_COMBATE?.bloqueaEsquiva?.(this) && !window.__PR_DINAMAX?.bloqueaEsquiva?.(this) && !window.__PR_CLIMA?.bloqueaEsquivaYSalto?.(this) && Pt({
        bloqueado: this.locked || this.jumping || this.derribadoLeft > 0,
        debilitado: this.fainted,
        trabado: this.stunLeft > 0 || this.freezeLeft > 0 || this.sleepLeft > 0,
        enElSuelo: this.estado === `suelo`,
        cooldown: this.jumpCooldownLeft,
        energia: this.energia,
        costo: this.costoSalto
      })
    }
    derribar(e) {
      this.derribadoLeft = Math.max(this.derribadoLeft, e)
    }
    get derribado() {
      return this.derribadoLeft > 0
    }
    get isJumping() {
      return this.jumping
    }
    // Share of the energy bar a jump takes: by max HP (nature-data.js costoSalto), set when the fight is built
    get costoSalto() {
      return this.__costoSalto ?? window.__PR_NATURALEZAS?.costoSalto(this.maxHp, this.nivel) ?? E.costo
    }
    startJump() {
      this.energia = Math.max(0, this.energia - this.costoSalto), this.jumpCooldownLeft = E.cooldown, this.jumping = !0, A(`saltos`), this.drawBars()
    }
    endJump() {
      this.landJump();
      if (this.jumping = !1, !this.porArriba) {
        if (ue(this.mapa, this.pos)) this.caeAlAbismo = !0;
        else if (this.mapa.volantesSobreHoyos && prLlevaBotas(this)) return;
        else if (this.mapa.obstaculos.length > 0 && !prAtraviesa(this) && !pe(this.mapa, this.pos, x.bodyRadius)) {
          let e = be(this.mapa, this.pos, x.bodyRadius);
          this.x = e.x, this.z = e.z
        }
      }
    }
    // Seconds the dodge takes to recharge: by Speed (nature-data.js esquivaSegundos), set when the fight is built
    get esquivaTotal() {
      return this.__esquivaTotal ?? x.dash.cooldown
    }
    startDash() {
      // Choice Scarf: if the dodge is on cooldown, the extra one is spent
      this.dashCooldownLeft > 0 && prDashExtraActiva(this) ? this.dashExtra-- : this.dashCooldownLeft = this.esquivaTotal, A(`esquivas`), this.drawBars()
    }
    takeHit(e, t, n = x.knockback, r = x.hitStun) {
      if (this.peleaTerminada || this.fainted || this.invulnerableLeft > 0) return 0;
      let i = this.isResting,
        a = qe(e, i);
      // Sturdy: at full HP, the hit that would kill it leaves it at 1
      window.__PR_PASIVAS_COMBATE?.resiste?.(this, a) && (a = this.hp - 1), this.hp = Math.max(0, this.hp - (window.__PR_SIN_DANO ? 0 : a));
      // Inner Focus: while casting, that hit does not count as an interruption
      let mente = this.isLocked && this.lockIsAttack && this.__zCast?.listo || window.__PR_PASIVAS_COMBATE?.sinInterrumpir?.(this);
      mente || (this.hitsTaken += 1), this.enCinta && j(`golpesEnCinta`), a > 0 && _t(`golpe`) && this.reveal(), a > 0 && (this.reveladoPorGolpeLeft = w.revelaGolpe);
      let o = Dt({
          empuje: n,
          aturdimiento: r
        }, this.armored || !!mente),
        s = Math.hypot(this.x - t.x, this.z - t.z) || 1,
        c = y(this.mapa, this.pos, {
          x: this.x + (this.x - t.x) / s * o.empuje,
          z: this.z + (this.z - t.z) / s * o.empuje
        }, x.bodyRadius, {
          sobreHoyos: prSobreHoyos(this, !1),
          atraviesa: prAtraviesa(this),
          vuela: !prEnSuelo(this)
        });
      this.x = c.x, this.z = c.z;
      // Steadfast: their cast was interrupted. Each hit's normal knockback does not count.
      this.hp > 0 && this.isLocked && !mente && window.__PR_PASIVAS_COMBATE?.alEmpujeOCorte?.(this);
      // Effect banners: only a stun of 1 s or more shows «¡Aturdido!» and the STN icon (stunLargoLeft).
      // The short hit stuns only cut the rival's cast, like the hit's own effect: nothing is shown
      return o.aturdimiento >= 1 && this.stunLeft < .5 && this.hp > 0 && window.__PR_EFECTOS?.cartel?.(null, this, `aturdido`), o.aturdimiento >= 1 && (this.stunLargoLeft = Math.max(this.stunLargoLeft || 0, o.aturdimiento)), this.stunLeft = Math.max(this.stunLeft, o.aturdimiento), this.flashTint(er, .1), this.agrietarHielo(), this.hp <= 0 ? this.faint() : i && !We(i, a) || (this.estado === `suelo` && this.freezeLeft <= 0 && !this.armored && !mente ? this.play(`Hurt`, !1) : i && this.play(`Idle`, !0)), this.drawBars(), a
    }
    // n: damage that no passive prevents (the fall into the void). Magic Guard: pasivas-combate.js
    takeStatusDamage(e, t = Qn, n = !1) {
      if (this.peleaTerminada || this.fainted || this.retired || !n && window.__PR_PASIVAS_COMBATE?.sinDanoIndirecto?.(this)) return 0;
      let r = this.hp;
      return Ut(this, e), this.hp = Math.max(0, this.hp - (window.__PR_SIN_DANO ? 0 : e)), window.__PR_PASIVAS_COMBATE?.alDano?.(null, this, r), this.flashTint(t, .12), this.hp <= 0 && this.faint(), this.drawBars(), e
    }
    heal(e) {
      if (this.fainted || this.retired) return 0;
      let t = ut(this.hp, this.maxHp, e);
      return t <= 0 ? 0 : (this.hp += t, this.drawBars(), t)
    }
    setArmored(e) {
      this.armored = e
    }
    get isArmored() {
      return this.armored
    }
    makeInvisible(e) {
      this.fainted || this.retired || !(e > 0) || (this.invisibleLeft = Math.max(this.invisibleLeft, e))
    }
    revelarEnNiebla(e) {
      this.reveladoLeft = Math.max(this.reveladoLeft, e)
    }
    get reveladoEnNiebla() {
      return this.reveladoLeft > 0
    }
    reveal() {
      this.invisibleLeft = 0
    }
    get shownHp() {
      return this.hp > 0 ? Math.min(this.maxHp, this.hp + this.shownHpExtra) : 0
    }
    disguiseHp(e) {
      this.shownHpExtra = Number.isFinite(e) ? Math.max(0, e) : 0, this.drawBars()
    }
    setInvulnerable(e) {
      this.invulnerableLeft = Math.max(this.invulnerableLeft, e)
    }
    immobilize(e) {
      !this.fainted && e > 0 && (this.stunLeft = Math.max(this.stunLeft, e))
    }
    cortarPorAgarre() {
      this.fainted || (this.hitsTaken += 1)
    }
    lockControl(e) {
      this.locked = e, this.lockIsAttack = !1, e || (this.allowMoveWhileLocked = !1, this.speedFactor = 1)
    }
    faint() {
      // Dynamax: on fainting it shrinks back to normal size with the same animation as when the time ends
      this.fainted || (Wt(this), this.fainted = !0, this.hp = 0, window.__PR_PASIVAS_COMBATE?.alCaer?.(this), window.__PR_DINAMAX?.alDebilitarse ? window.__PR_DINAMAX.alDebilitarse(this) : window.__PR_DINAMAX?.alSalir(this), this.resetCombatState(), this.alDebilitarse(), this.play(`Faint`, !1) || this.play(`Hurt`, !1))
    }
    retire() {
      this.retired = !0, this.hp = 0
    }
    guardarEnBanco() {
      window.__PR_MEGA_COMBATE?.alSalir(this), window.__PR_DINAMAX?.alSalir(this), this.retired = !0, this.alMostrarse(!1)
    }
    entrarDesdeBanco(e, t, n, r) {
      this.retired = !1, this.fainted = !1, this.resetCombatState(), this.alMostrarse(!0), this.hp = Math.max(1, Math.min(this.maxHp, Math.round(e.hp))), this.energia = e.energia, this.dashCooldownLeft = Math.max(0, e.esquiva ?? 0), this.x = t, this.z = n, this.prev = {
        x: t,
        z: n
      }, this.vel = {
        x: 0,
        z: 0
      }, this.direction = r, this.stunLeft = 0, this.invulnerableLeft = 0, this.recursos.restaurar(this.moves, e), this.recursos.limpiarDevoluciones(), this.restaurarAlterados(e.estados), this.alQuitarTinte(), this.anim = F(this.idleName, !0), this.dormirDelBanco(e.estados), this.refreshTexture(), this.drawBars()
    }
    respawn(e, t, n) {
      Gt(this), this.fainted = !1, this.resetCombatState(), this.hp = this.maxHp, this.energia = 1, this.x = e, this.z = t, this.prev = {
        x: e,
        z: t
      }, this.vel = {
        x: 0,
        z: 0
      }, this.direction = n, this.stunLeft = 0, this.invulnerableLeft = 1, this.recursos.rearmar(this.moves), this.dashCooldownLeft = 0, this.recursos.limpiarDevoluciones(), this.alQuitarTinte(), this.anim = F(this.idleName, !0), this.refreshTexture(), this.drawBars()
    }
    resetCombatState() {
      this.locked = !1, this.jumping = !1, this.allowMoveWhileLocked = !1, this.speedFactor = 1, this.salidaEnCurso = null, this.enCinta = !1, this.derribadoLeft = 0, this.altura = 0, this.estado = `suelo`, this.holdFrame = null, this.invisibleLeft = 0, this.reveladoLeft = 0, this.sombraConteo = 0, this.reveladoPorGolpeLeft = 0, this.armored = !1, this.retornos.limpiar(), this.launchGraceLeft = 0, this.dashRestoredBy = null, this.limpiarAlterados(), this.setHidden(!1), this.setSquash(1)
    }
    update(e) {
      let t = e / 60;
      if (this.pasoDelPiso(t), this.tickTimers(t), this.tickEnergy(t), this.tickRest(t), t > 0) {
        let e = {
            x: (this.x - this.prev.x) / t,
            z: (this.z - this.prev.z) / t
          },
          n = Math.hypot(e.x, e.z),
          r = this.speed * 1.3;
        this.vel = n > r ? {
          x: e.x / n * r,
          z: e.z / n * r
        } : e
      }
      this.prev = {
        x: this.x,
        z: this.z
      };
      let n = this.data.animaciones[this.anim.nombre];
      if (!n) return;
      let r = this.anim;
      !(this.holdFrame !== null && this.anim.nombre === this.holdName && this.anim.frame >= this.holdFrame && !this.anim.loop) && this.freezeLeft <= 0 && (this.anim = ln(this.anim, n, e * (this.anim.ritmo ?? 1)), this.anim.turn !== void 0 && (this.anim = advanceTurn(this.anim, e))), this.anim.done && !r.done && (this.anim = this.fainted ? {
        ...this.anim,
        done: !0
      } : F(r.nombre === this.jumpSheet && this.hopping && !this.locked && Math.hypot(this.vel.x, this.vel.z) > 20 && et(this.data, this.walkAnim) || this.idleName, !0));
      // Still asleep after a hit (Rest): back to lying down, not standing
      this.sleepLeft > 0 && this.anim.nombre === this.idleName && this.play(`Sleep`, !0), this.refreshTexture()
    }
    tickTimers(e) {
      this.invulnerableLeft = Math.max(0, this.invulnerableLeft - e), this.invisibleLeft = Math.max(0, this.invisibleLeft - e), this.reveladoLeft = Math.max(0, this.reveladoLeft - e), this.reveladoPorGolpeLeft = Math.max(0, this.reveladoPorGolpeLeft - e), this.stunLeft = Math.max(0, this.stunLeft - e), this.stunLargoLeft = Math.max(0, (this.stunLargoLeft || 0) - e), this.tickHielo(e), this.tickSueno(e), this.looseAttackLeft = Math.max(0, this.looseAttackLeft - e), this.dashCooldownLeft = Math.max(0, this.dashCooldownLeft - e * (window.__PR_NATURALEZAS?.ritmoEsquiva?.(this) ?? 1)), this.dashCooldownLeft <= 0 && (this.dashExtra = this.dashExtraMax), this.jumpCooldownLeft = Math.max(0, this.jumpCooldownLeft - e), this.derribadoLeft = Math.max(0, this.derribadoLeft - e), this.recursos.tick(e * (window.__PR_PASIVAS_COMBATE?.factorRecarga?.(this) || 1)), this.recursos.sincronizarEleccion?.(this.moves), this.clock += e, this.launchGraceLeft = Math.max(0, this.launchGraceLeft - e), this.tickAlterados(e)
    }
    tickEnergy(e) {
      // The bar does not refill in the air: only from the landing on
      this.jumping || (this.energia = Math.min(1, this.energia + x.energyRegen * e)), this.drawBars()
    }
    tickRest(e) {
      this.isResting ? (this.restTimer += e, !(this.restTimer < x.restPpEvery) && (this.restTimer -= x.restPpEvery, this.recursos.recuperarPp(this.moves))) : this.restTimer = 0
    }
  },
  nr = {
    toxic: .26,
    "thunder-wave": .2,
    "will-o-wisp": .3,
    taunt: .22,
    hypnosis: .3,
    yawn: .3,
    supersonic: .2,
    "confuse-ray": .26,
    disable: .22,
    "poison-gas": .26,
    "sweet-kiss": .24,
    attract: .24,
    "mean-look": .2,
    "spider-web": .22,
    "lovely-kiss": .26,
    smokescreen: .26
  },
  // Taunt: 5 → 8 s
  rr = {
    duracion: 8,
    avisoCada: .8
  };

function ir(e, t) {
  return t && e === `estado`
}

function ar(e) {
  return Object.hasOwn(nr, e)
}

function or(e) {
  return e === `thunder-wave` ? `melee` : `proyectil`
}

function sr(e, t, n) {
  if (g(or(e), n) === 0) return !1;
  switch (e) {
    case `toxic`:
    case `poison-gas`:
      return Be(t);
    case `thunder-wave`:
      return le(t) && !t.includes(`ground`);
    case `will-o-wisp`:
      return s(t);
    case `taunt`:
    case `hypnosis`:
    case `yawn`:
    case `supersonic`:
    case `confuse-ray`:
    case `disable`:
    case `sweet-kiss`:
    case `lovely-kiss`:
    case `smokescreen`:
    case `attract`:
      return !0;
    case `mean-look`:
    case `spider-web`:
      return Pn(t)
  }
}

function cr(e, t) {
  return g(or(e), t) > 0
}

function lr(e, t, n, r, i) {
  let a = Math.min(i, Math.max(0, n * r));
  return {
    x: e.x + t.x * a,
    z: e.z + t.z * a
  }
}

function ur(e, t, n, i, a) {
  return r(e, t, n, i + a)
}

function dr(e, t) {
  if (!sr(e, t.tipos, t.estado)) return !1;
  switch (e) {
    case `toxic`:
      return !t.isBadlyPoisoned;
    case `thunder-wave`:
      return !t.isParalyzed;
    case `will-o-wisp`:
      return !t.isBurned;
    case `taunt`:
      return t.usaEstados && !t.isTaunted;
    case `hypnosis`:
    case `lovely-kiss`:
    case `yawn`:
      return !t.isAsleep;
    case `smokescreen`:
      return (t.ceguera ?? 0) < R.max;
    case `supersonic`:
    case `confuse-ray`:
    case `sweet-kiss`:
      return !t.isConfused;
    case `attract`:
      return !t.menores?.enamorado;
    case `mean-look`:
    case `spider-web`:
      return !t.trabado;
    case `disable`:
      return !!t.ultimoUsado && !t.anulado;
    case `poison-gas`:
      return !t.isPoisoned && !t.isBadlyPoisoned
  }
}
var fr = class {
  oyentes = [];
  cola = null;
  escuchar(e) {
    return this.oyentes.push(e), () => {
      let t = this.oyentes.indexOf(e);
      t >= 0 && this.oyentes.splice(t, 1)
    }
  }
  juntar() {
    this.cola ??= []
  }
  emitir(e) {
    this.cola?.push(e);
    for (let t of this.oyentes) try {
      t(e)
    } catch (t) {
      it(`evento ${e.tipo}`, t)
    }
  }
  drenar() {
    if (!this.cola) return [];
    let e = this.cola;
    return this.cola = [], e
  }
  get oyendo() {
    return this.oyentes.length > 0 || this.cola !== null
  }
};

function pr(e) {
  return e.eventos ??= new fr, e.eventos
}

function V(e, t) {
  pr(e).emitir(t)
}

function prCerrarVidasfera(e) {
  let t = e?.__vidasferaLanzo,
    n = e?.caster?.objetos,
    r;
  t != null && n?.vidasferaAbiertos && (r = n.vidasferaAbiertos.get(t), r && !r.cobrado && n.vidasferaAbiertos.delete(t))
}

function H(e) {
  let t = e.procesos ?? e.fx;
  if (!t) throw Error(window.PR_CONSOLA.texto(`sinListaProcesos`));
  // When queueing an attack process, captures the cast's Life Orb id and, when
  // destroyed without charging, closes that id so no pending balance is left.
  if (!t.__vidasferaHook && typeof t.add == `function`) {
    t.__vidasferaHook = !0;
    let n = t.add.bind(t);
    t.add = function(e) {
      if (e && e.caster && e.caster.__vidasferaLanzo != null && e.__vidasferaLanzo == null) {
        e.__vidasferaLanzo = e.caster.__vidasferaLanzo;
        let t = e.destroy;
        e.destroy = function() {
          try {
            prCerrarVidasfera(this)
          } catch {}
          return t?.apply(this, arguments)
        }
      }
      return n(e)
    }
  }
  return t
}
var mr = 0;

function hr() {
  return mr += 1, mr
}

function gr(e, t) {
  if (!e.isAlive) return;
  let n = e.takeBurnPinches();
  for (let r = 0; r < n; r++) {
    let n = e.takeStatusDamage(Ee(e.maxHp));
    n > 0 && t?.(n)
  }
}

function _r(e, t) {
  if (!e.isAlive) return;
  let n = e.takePoisonTicks();
  for (let r = 0; r < n; r++) {
    let n = e.poisonWasGrave ? e.nextToxicTick() : 0,
      r = e.envenenadoPorGas,
      i = e.takeStatusDamage(n > 0 ? ye(e.maxHp, n) : Le(e.maxHp), $n);
    r && j(`danoDeGas`, i), i > 0 && t?.(i, n)
  }
}
var vr = class {
    ctx;
    target;
    constructor(e, t) {
      this.ctx = e, this.target = t
    }
    update() {
      let e = this.target;
      return !e.isAlive || (gr(e, t => V(this.ctx, {
        tipo: `dano-de-estado`,
        a: e,
        cual: `quemadura`,
        dano: t,
        n: 0
      })), !e.isBurned || !e.isAlive)
    }
    destroy() {}
  },
  yr = new WeakSet,
  br = class {
    ctx;
    target;
    duplicado;
    constructor(e, t) {
      this.ctx = e, this.target = t, this.duplicado = yr.has(t), this.duplicado || yr.add(t)
    }
    update() {
      let e = this.target;
      return this.duplicado || !e.isAlive ? !0 : (_r(e, (t, n) => V(this.ctx, {
        tipo: `dano-de-estado`,
        a: e,
        cual: `veneno`,
        dano: t,
        n
      })), !e.isPoisoned || !e.isAlive)
    }
    destroy() {
      this.duplicado || yr.delete(this.target)
    }
  },
  xr = {
    devolucion: 1
  },
  U = new Map,
  W = new Map,
  G = new Set,
  // mother -> child on the field (parental-child.js): hit like a decoy, but she is still there
  prChildren = new Map;

function prAddChild(e, t) {
  prChildren.set(e, t)
}

function prDropChild(e, t) {
  prChildren.get(e) === t && prChildren.delete(e)
}

function Sr(e, t) {
  U.set(e, t)
}

function Cr(e, t) {
  U.get(e) === t && U.delete(e)
}

function wr(e, t) {
  return t ? void 0 : U.get(e)
}
var Tr = new WeakSet;

function Er(e) {
  return Tr.has(e) ? 0 : (Tr.add(e), xr.devolucion)
}

function Dr(e, t) {
  let n = W.get(e);
  n && G.delete(n), W.set(e, t), G.add(t)
}

function Or(e, t) {
  W.get(e) === t && (W.delete(e), G.delete(t))
}

function kr(e) {
  return W.get(e)
}

function Ar(e) {
  return G.has(e) || e?.__madre !== void 0
}

function jr(e, t) {
  let n = [];
  for (let [r, i] of W) r !== t && e.includes(r) && i.isAlive && n.push(i);
  for (let [r, i] of prChildren) r !== t && e.includes(r) && i.isAlive && n.push(i);
  return n
}

function Mr(e) {
  return e.filter(e => e.isInvisible !== !0)
}

function K(e) {
  return U.has(e) || Ar(e)
}

// Statuses reach a child like any other Pokémon. Whoever is protected and a decoy, never
function statusProof(e) {
  return U.has(e) || G.has(e)
}
var q = new Map;

function Nr(e, t) {
  q.set(e, t)
}

function Pr(e, t) {
  q.get(e) === t && q.delete(e)
}

function Fr(e) {
  return q.get(e)
}

function Ir(e) {
  let t = e?.niebla || (window.__PR_NIEBLA_CLIMA ? !0 : void 0);
  return t ? t === !0 ? x.niebla : t : null
}

function Lr(e, t, n) {
  let r = Ir(e);
  if (!r || n.reveladoEnNiebla === !0) return `nitido`;
  // Next to one of the arena's lights (candelabra, lanterns: niebla.luces) the fog hides nobody, like Flash
  if (r.luces?.some(l => (l.x - n.pos.x) ** 2 + (l.z - n.pos.z) ** 2 <= (r.luz ?? 0) ** 2)) return `nitido`;
  let i = zr(t, n.pos),
    {
      nitido: a,
      silueta: o
    } = r;
  return i <= a * a ? `nitido` : i <= o * o ? `silueta` : `oculto`
}

function Rr(e) {
  return e !== `oculto`
}

function zr(e, t) {
  let n = 1 / 0;
  for (let r of e) {
    let e = r.x - t.x,
      i = r.z - t.z,
      a = e * e + i * i;
    a < n && (n = a)
  }
  return n
}

function J(e, t) {
  let n = e.ladoDe?.(t),
    r = r => r !== t && (n === void 0 || e.ladoDe?.(r) !== n);
  return [...e.actors.filter(e => r(e) && e.isAlive), ...jr(e.actors.filter(e => e === t || r(e)), t)]
}

function Br(e) {
  return {
    id: e,
    pos: e.pos,
    radioDeGolpe: e.radioDeGolpe
  }
}

function Vr(e, t) {
  return J(e, t).filter(e => g(`melee`, estadoGolpe(e)) > 0 && !e.isInvulnerable).map(Br)
}

function Hr(e, t) {
  let n = Mr(J(e, t));
  if (!(e.mapa?.niebla || window.__PR_NIEBLA_CLIMA) || !e.sufreNiebla?.(t)) return n;
  let r = Ur(e, t);
  return n.filter(t => Rr(Lr(e.mapa, r, t)))
}

function Ur(e, t) {
  let n = e.ladoDe?.(t);
  return e.actors.filter(r => r === t || r.isAlive && n !== void 0 && e.ladoDe?.(r) === n).map(e => e.pos)
}

function Wr(e, t, n = t.pos) {
  let r, i = 1 / 0;
  for (let a of Hr(e, t)) {
    let e = S(n, a.pos);
    e < i && (i = e, r = a)
  }
  return r
}

function Gr(e, t) {
  let n = e.actors.filter(e => e !== t);
  return n.length === 1 ? n[0] : void 0
}

function Kr(e, t, n) {
  return e === void 0 || t === void 0 || e < t || e - t >= n
}
var qr = {
    pose: .06,
    postura: .6,
    expuesto: .4,
    reaccion: .08,
    devuelve: .24,
    recupera: .16,
    multiplicador: 2,
    empuje: 64,
    aturdimiento: .4,
    rotura: .3
  },
  Jr = {
    counter: .07,
    "mirror-coat": .12
  },
  Yr = {
    counter: {
      radio: 100,
      arco: Math.PI * .55,
      contacto: `melee`
    },
    "mirror-coat": {
      radio: 220,
      arco: Math.PI * .28,
      contacto: `proyectil`
    }
  },
  Xr = {
    counter: `fisico`,
    "mirror-coat": `especial`
  };

function Zr(e) {
  return e === `counter` || e === `mirror-coat`
}

function Qr(e, t, n, r) {
  return !r && n > 0 && e === t
}

function $r(e, t) {
  return !(t > 0) || !(e > 0) ? 0 : Math.max(1, Math.round(e * qr.multiplicador))
}

function ei(e, t, n, r, a = Yr[e].radio) {
  return o(t, n, r, a, Yr[e].arco)
}
var Y = {
    zidra: {
      umbral: .5,
      cura: .25
    },
    lichi: {
      umbral: .25,
      etapas: 1,
      // Standard medium stage duration
      segundos: _.media
    },
    // Oran Berry: fixed 35 HP instead of 10 %. Strong at low levels; from about level 50
    // (max HP ~140) Sitrus' 25 % heals more. heal() caps it at the missing HP.
    aranja: {
      umbral: .5,
      ps: 35
    },
    gonlan: {
      umbral: .25,
      etapas: 1,
      // Standard medium stage duration
      segundos: _.media
    },
    aslac: {
      umbral: .25,
      etapas: 1,
      // Standard medium stage duration
      segundos: _.media
    },
    resiste: .5,
    gema: 1.5,
    gemaMedida: 1.5,
    semilla: {
      etapas: 1,
      // Standard medium stage duration
      segundos: _.media
    },
    mineral: 1.5,
    cinta: 1.1,
    restos: {
      espera: 4,
      porSegundo: .02
    },
    casco: .15,
    tipo: 1.2,
    experto: 1.2,
    vidasfera: {
      factor: 1.25,
      costo: .05
    },
    rocaRey: .5,
    periscopio: .15,
    cascabel: .15,
    seguro: {
      etapas: 2,
      // Stage rebalance: standard medium duration (it was 10 s)
      segundos: _.media
    },
    seguroFallo: {
      etapas: 2,
      // Stage rebalance: standard medium duration (it was 10 s)
      segundos: _.media
    },
    eleccion: 1.5,
    jaboca: .1,
    exclusivo: 2,
    // Quick Powder: Speed ×2 on the stat (official; it was 1.75 while it multiplied the final movement)
    polvoVeloz: 2,
    punoSuerte: .5
  },
  ti = class {
    equipable;
    baya;
    puedeEvolucionar;
    bayaGastada = !1;
    bandaGastada = !1;
    // What gets used up in the item slot (a Z crystal, or MissingNo.'s berry) is spent; in the berry slot it is bayaGastada
    equipableGastado = !1;
    // Life Orb: one charge per cast identity (not per mon or per stray hit).
    // Each damaging cast opens an id; the first damage of that id charges; when the process ends
    // without charging, the id is closed and leaves no balance for another attack.
    vidasferaSeq = 0;
    vidasferaAbiertos = new Map;
    seguroGastado = !1;
    seguroFalloGastado = !1;
    sinDano = 0;
    vidaVista = -1;
    restosAcumulado = 0;
    constructor(e, t) {
      // MissingNo. holds any item in either slot
      let any = t === 1e3 && (id => Je(id) ?? Xe(id));
      this.equipable = (any || Je)(e.equipable), this.baya = (any || Xe)(e.baya), this.puedeEvolucionar = t == null ? 0 : t === 1e3 ? 2 : pasosEvo(t)
    }
    get vacio() {
      return !this.equipable && !this.baya
    }
    // An item does the same in either slot (MissingNo. holds any item in both), so an effect is looked up in the two.
    // type: only the item of that type (gems, resist berries, type boosters).
    // item: the one with this effect, used up or not, Magic Room or not
    item(k, type) {
      return prEsEfecto(this.equipable, k, type) ? this.equipable : prEsEfecto(this.baya, k, type) ? this.baya : void 0
    }
    // unspent: the effect of what gets used up, while it was not used up yet
    unspent(k, type) {
      return !this.bayaGastada && prEsEfecto(this.baya, k, type) ? this.baya.efecto : !this.equipableGastado && prEsEfecto(this.equipable, k, type) ? this.equipable.efecto : void 0
    }
    // Magic Room: equipped items have no effect
    lleva(k, type) {
      return prIgnoraObjetos() ? void 0 : this.item(k, type)?.efecto
    }
    bayaSinGastar(k, type) {
      return prIgnoraObjetos() ? void 0 : this.unspent(k, type)
    }
  };

function prEsEfecto(item, k, type) {
  let f = item?.efecto;
  return f?.k === k && (type === void 0 || f.tipo === type)
}

// "Choice" items with a single attack: Band and Specs give that attack one more charge;
// the Scarf, one more dodge (canDash / startDash)
// Active species exclusive and, if it is Ditto, untransformed (dex is kept when transforming)
function prIgnoraObjetos() {
  return !!window.__PR_CLIMA?.ignoraObjetos?.()
}

function prExclusivoSinTransformar(e, k) {
  return !!e.objetos?.lleva(k)?.especies?.includes(e.data?.dex) && !window.__PR_PASIVAS_COMBATE?.transformado?.(e)
}

function prEleccion(e) {
  let o = e.objetos;
  if (!o || !e.moves || e.moves.length !== 1) return;
  let m = e.moves[0],
    // Band and Specs together: one charge each
    n = (o.item(`cintaEleccion`) ? 1 : 0) + (o.item(`gafasEleccion`) ? 1 : 0);
  if (m) m.__eleccionPerdida = 0;
  if (o.item(`panuelo`)) e.dashExtraMax = 1, e.dashExtra = 1;
  if (!n) return;
  // Bases only once: when leaving Magic Room charges are not duplicated
  if (m.__eleccionBaseCargas == null) m.__eleccionBaseCargas = Math.floor(m.cargas ?? 1);
  if (m.__eleccionBaseCooldown == null) m.__eleccionBaseCooldown = m.cooldown;
  if (m.__eleccionBaseRecarga === void 0) m.__eleccionBaseRecarga = m.recargaS;
  let c = m.__eleccionBaseCargas,
    yaMulti = c > 1 && m.__eleccionBaseRecarga != null && m.__eleccionBaseRecarga > 0;
  if (!yaMulti) {
    m.recargaS = m.__eleccionBaseCooldown, m.cooldown = Math.min(m.__eleccionBaseCooldown, .6), m.__eleccionCorta = !0
  } else m.__eleccionCorta = !1;
  // How many of them it started with (and which), and only the charges they could add (3 at most: natural 3 → 0)
  m.__eleccionObjetos = n, m.__eleccionSuyos = [`cintaEleccion`, `gafasEleccion`].filter(k => o.item(k));
  m.__cargaEleccion = Math.max(0, Math.min(3 - c, n)), m.cargas = Math.min(3, c + m.__cargaEleccion), e.setMoves?.(e.moves), e.recursos?.sincronizarEleccion?.(e.moves)
}

function prDashExtraActiva(e) {
  return e.dashExtra > 0 && !(prIgnoraObjetos() && e.objetos?.item(`panuelo`))
}

// The Choice item was lost in the fight (Knock Off, Thief…): the extra dodge (Scarf) or its extra charge go with it, and
// the short wait with the last one (Band / Specs). The charge is parked like in Magic Room (catalog.js reads how many
// were lost, __eleccionPerdida). One stolen in the fight never gave a charge: losing it takes nothing away.
function prEleccionPerdida(e, cosa) {
  let o = cosa?.efecto?.k;
  if (o === `panuelo`) return e.dashExtraMax = 0, void(e.dashExtra = 0);
  if (o !== `cintaEleccion` && o !== `gafasEleccion`) return;
  let m = e.moves && e.moves.length === 1 ? e.moves[0] : null;
  if (!m?.__eleccionSuyos?.includes(o)) return;
  m.__eleccionSuyos = m.__eleccionSuyos.filter(k => k !== o);
  m.__eleccionPerdida = (m.__eleccionPerdida || 0) + 1, e.recursos?.sincronizarEleccion?.(e.moves)
}
if (typeof window < `u`) window.__PR_ELECCION_PERDIDA = prEleccionPerdida;
if (typeof window < `u`) window.__PR_POLVO_VELOZ = e => prExclusivoSinTransformar(e, `polvoVeloz`) ? Y.polvoVeloz : 1;

// Held items that change a STAT, as in the originals (server/logic/stats-calc.js). Magic Room turns them off.
function prMultStatObjeto(e, k) {
  let n = e?.objetos;
  if (!n || prIgnoraObjetos()) return 1;
  let f = 1,
    uno = e.moves?.length === 1,
    dex = e.data?.dex;
  // Exclusives, only on their species: Thick Club (Attack ×2), Light Ball (Attack and Sp. Atk ×2)
  k === `ataque` && n.lleva(`hueso`)?.especies.includes(dex) && (f *= Y.exclusivo);
  (k === `ataque` || k === `ataqueEspecial`) && n.lleva(`bolaLuminosa`)?.especies.includes(dex) && (f *= Y.exclusivo);
  // Choice items: ×1.5 only with a single attack (the game's own condition)
  k === `ataque` && uno && n.lleva(`cintaEleccion`) && (f *= Y.eleccion);
  k === `ataqueEspecial` && uno && n.lleva(`gafasEleccion`) && (f *= Y.eleccion);
  k === `velocidad` && n.lleva(`panuelo`) && uno && (f *= Y.eleccion);
  // Untransformed Ditto: Quick Powder (Speed ×2) and Metal Powder (Defense ×2)
  k === `velocidad` && prExclusivoSinTransformar(e, `polvoVeloz`) && (f *= Y.polvoVeloz);
  k === `defensa` && prExclusivoSinTransformar(e, `polvoMetal`) && (f *= Y.exclusivo);
  // Eviolite: Defense and Sp. Def, scaled by the evolutions left (the game's own scaling)
  (k === `defensa` || k === `defensaEspecial`) && n.lleva(`mineral`) && n.puedeEvolucionar && (f *= 1 + (Y.mineral - 1) * n.puedeEvolucionar);
  return f
}
if (typeof window < `u`) window.__PR_STAT_OBJETO = prMultStatObjeto;

function ni(e, t, n) {
  let r = t ? new ti(t, n) : null;
  e.objetos = r && !r.vacio ? r : null;
  prEleccion(e);
  // To store a stolen or eaten berry without waiting for the end of the fight
  if (t && t.slot != null) e.slotColeccion = t.slot;
  if (t && t.bolsillo) e.bolsillo = t.bolsillo
}
var ri = new Set([`melee`, `picado`, `emerger`]);

// Spends the gem of a type its holder still has, on the hit that uses it. Fixed damage spends it too, but it does not hit
// harder, as in the originals
function useGem(ctx, e, type) {
  let n = e.objetos,
    g = n?.bayaSinGastar(`gema`, type);
  if (!g || window.__PR_PASIVAS_COMBATE?.bloqueaBaya?.(ctx, e)) return !1;
  return li(ctx, e, n, g), !0
}

function ii(ctx, e, t) {
  let n = e.objetos;
  if (!n) return 1;
  // Magic Room: no item bonus (also exclusives / Choice items that read the effect directly)
  if (prIgnoraObjetos()) return 1;
  let r = Y,
    f = 1;
  // Two held items multiply. Exclusives (Thick Club, Light Ball) and Choice Band / Specs change the stat: prMultStatObjeto
  t.clase === `fisico` && n.lleva(`cintaFuerte`) && (f *= r.cinta);
  t.clase === `especial` && n.lleva(`gafas`) && (f *= r.cinta);
  n.lleva(`vidasfera`) && (f *= r.vidasfera.factor);
  n.lleva(`tipo`, t.tipo) && (f *= r.tipo);
  // Type gem: first matching-type damaging move hits harder, then consumes
  t.poder > 0 && useGem(ctx, e, t.tipo) && (f *= r.gema);
  // Z crystal: damage × (Z power / base), once per cast (prepared in battle-scene before cast)
  f *= window.__PR_Z?.factorDano?.(e, t) ?? 1;
  return f
}

function pasosEvo(e, t) {
  if (e == null) return 0;
  t || (t = new Set);
  if (t.has(e)) return 0;
  let n = Ye(e);
  if (!n || !n.length) return 0;
  t.add(e);
  let r = 0;
  for (let i of n) {
    let a = 1 + pasosEvo(i.a, t);
    a > r && (r = a)
  }
  return t.delete(e), r
}

function ai(e, t) {
  let n = e.objetos,
    s = t;
  // Metal Powder: ×2 physical Defense, only untransformed Ditto
  if (prExclusivoSinTransformar(e, `polvoMetal`)) s = {
    ...s,
    defensa: s.defensa * Y.exclusivo
  };
  if (!n?.lleva(`mineral`) || !n.puedeEvolucionar) return s;
  let r = 1 + (Y.mineral - 1) * n.puedeEvolucionar;
  return {
    ...s,
    defensa: s.defensa * r,
    defensaEspecial: s.defensaEspecial * r
  }
}

function oi(e, t, n, r, i) {
  if (!t.objetos && !n.objetos) return 1;
  let a = i > 1 && t.objetos?.lleva(`experto`) ? Y.experto : 1,
    o = n.objetos?.bayaSinGastar(`resiste`, r.tipo);
  return o && (i > 1 || o.tipo === `normal`) && !window.__PR_PASIVAS_COMBATE?.bloqueaBaya?.(e, n) && (a *= Y.resiste, li(e, n, n.objetos, o)), a
}

// Focus Sash: the damage n that would make t faint leaves it at 1 HP and spends the sash
function si(e, t, n) {
  let r = t.objetos;
  return !r?.lleva(`banda`) || r.bandaGastada || n < t.hp || t.hp <= 1 || t.isInvulnerable ? n : (window.__PR_PASIVAS_COMBATE?.rumiaSalva?.(e, t, `bandaGastada`) || (r.bandaGastada = !0, window.__PR_PASIVAS_COMBATE?.trasGastarObjeto?.(e, t, `bandaGastada`)), V(e, {
    tipo: `objeto`,
    a: t,
    objeto: r.item(`banda`)?.id ?? 0
  }), t.hp - 1)
}

function prEsContacto(r) {
  // Physical hits that land "chopped" but are not contact (same list as pasivas-combate.js SIN_CONTACTO)
  if (r && (r.moveId === `egg-bomb` || r.moveId === `rock-blast` || r.moveId === `barrage` || r.moveId === `seed-bomb` || r.moveId === `sacred-fire`)) return !1;
  // Sky Uppercut's hitbox stays "proyectil" so it reaches targets in the air.
  // The punch is still contact for the helmet and the Shell Bell.
  return !!(r && (ri.has(r.contacto) || r.moveId === `sky-uppercut`));
}

function ci(e, t, n, r, i) {
  t.objetos && (t.objetos.sinDano = 0), n.objetos?.lleva(`casco`) && prEsContacto(r) && r.clase === `fisico` && t.isAlive && t.takeStatusDamage(Math.max(1, Math.round(i * Y.casco))) > 0 && V(e, {
    tipo: `objeto`,
    a: n,
    objeto: n.objetos.item(`casco`)?.id ?? 0
  });
  // Shell Bell: whoever hits on contact recovers part of the damage
  t.objetos?.lleva(`cascabel`) && prEsContacto(r) && t.isAlive && t.heal(Math.max(1, Math.round(i * Y.cascabel)));
  // Jaboca (physical) and Rowap (special): the attacker loses part of their max HP and the berry is consumed
  let PB = n.objetos,
    PJ = PB && t.isAlive && (r.clase === `fisico` ? PB.bayaSinGastar(`jaboca`) : r.clase === `especial` ? PB.bayaSinGastar(`rowap`) : void 0);
  PJ && !window.__PR_PASIVAS_COMBATE?.bloqueaBaya?.(e, n) && (li(e, n, PB, PJ), t.takeStatusDamage(Math.max(1, Math.round(t.maxHp * Y.jaboca))));
  let a = t.objetos;
  // Once per cast identity. Magic Room (carries null) neither charges nor leaves a
  // crossed balance: the id stays open until a hit with the item active or until
  // the process closes the id without charging.
  if (a?.lleva(`vidasfera`) && t.isAlive) {
    let id = prIdVidasfera(t, r),
      lanzo = id != null ? a.vidasferaAbiertos?.get(id) : null;
    lanzo && !lanzo.cobrado && (lanzo.cobrado = !0, t.takeStatusDamage(Math.max(1, Math.round(t.maxHp * Y.vidasfera.costo))))
  }
}

function prIdVidasfera(e, t) {
  if (t && t.__vidasferaLanzo != null) return t.__vidasferaLanzo;
  let n = e.objetos?.vidasferaAbiertos,
    r = t?.moveId,
    i = null;
  if (n && r != null)
    for (let [e, t] of n) !t.cobrado && t.moveId === r && (i == null || e < i) && (i = e);
  return i ?? e.__vidasferaLanzo
}

// used: the effect that fired (what bayaSinGastar gave), to spend the item of its slot; without it, the berry slot's
function li(e, t, n, used) {
  let flag = used && n.equipable?.efecto === used ? `equipableGastado` : `bayaGastada`,
    id = (flag === `bayaGastada` ? n.baya : n.equipable)?.id ?? 0,
    // Cud Chew: the first time the effect fires, but the berry remains
    r = window.__PR_PASIVAS_COMBATE?.alGastarBaya?.(e, t, n, flag);
  r || (n[flag] = !0, window.__PR_PASIVAS_COMBATE?.trasGastarBaya?.(e, t, n, flag)), V(e, {
    tipo: `objeto`,
    a: t,
    objeto: id
  })
}
typeof window < `u` && (window.__PR_GASTAR_BAYA = li);
var X = {
    duracion: 8,
    levanta: .3,
    aviso: 1.2,
    factor: .5
  },
  ui = {
    reflect: `fisico`,
    "light-screen": `especial`
  };

function di(e) {
  return e === `light-screen` ? `light-screen` : `reflect`
}

// Who a barrier covers: whoever put it and its ally (2 vs 2). When its owner leaves the field it goes away
function covers(ctx, owner, actor) {
  let side = ctx?.ladoDe?.(owner);
  return owner === actor || side !== void 0 && ctx.ladoDe(actor) === side
}

// Whether the CPU does not need another one: its own is up, or it is inside its ally's
function fi(e, t, n, ctx) {
  return e.some(e => e.tipo === n && (e.dueno === t || covers(ctx, e.dueno, t) && S(e.centro, t.pos) <= e.radio))
}

function pi(e, t, n, r, ctx) {
  return covers(ctx, e.dueno, t) && ui[e.tipo] === n && S(e.centro, r) <= e.radio
}

function mi(e, t, n, r, ctx) {
  let i = e.find(e => pi(e, t, n, r, ctx));
  return i ? {
    factor: X.factor,
    barrera: i
  } : {
    factor: 1
  }
}

function hi(e, t, n, r) {
  return e.filter(e => e.dueno !== t && S(e.centro, n) <= e.radio + r)
}

function gi(e) {
  let t = X.levanta + X.duracion;
  if (e >= t) return {
    crece: 1,
    titila: 0,
    fin: !0
  };
  let n = Math.min(1, Math.max(0, e / X.levanta)),
    r = t - e;
  return {
    crece: n,
    titila: r < X.aviso ? 1 - r / X.aviso : 0,
    fin: !1
  }
}
var Z = new Set;

function _i(e) {
  let t = [...Z].find(t => t.tipo === e.tipo && t.dueno === e.dueno);
  return t && Z.delete(t), Z.add(e), t
}

// Screen Cleaner (pasivas-combate.js): removes Reflect and Light Screen from the field
function prQuitarPantallas() {
  for (let e of [...Z])(e.tipo === `reflect` || e.tipo === `light-screen`) && Z.delete(e)
}

function prAvisoEtapa(e, t, n, r) {
  r !== 0 && V(e, {
    tipo: `etapa`,
    a: t,
    stat: n,
    cambio: r
  })
}
typeof window < `u` && (window.__PR_QUITAR_PANTALLAS = prQuitarPantallas, window.__PR_ETAPA = Ji, window.__PR_TRAS_ETAPA = prTrasEtapa, window.__PR_AVISO_ETAPA = prAvisoEtapa, window.__PR_ESTADO = {
  quemar: Ri,
  envenenar: Bi,
  paralizar: Ki,
  dormir: Xi,
  confundir: qi,
  gmax: prGmaxMarcar
}, window.__PR_ESTALLIDO = dibujarEstallido);

function vi(e) {
  Z.delete(e)
}

function yi() {
  return [...Z]
}

function bi(e) {
  return Z.has(e)
}

function xi(e, t, n, ctx) {
  return Z.size === 0 ? {
    factor: 1
  } : mi([...Z], e, t, n, ctx)
}

function Si(e, t, n, r) {
  let i = hi(r ? [...Z].filter(e => r.includes(e.dueno)) : [...Z], e, t, n);
  for (let e of i) Z.delete(e), e.alRomper?.();
  return i
}
// Charge: the next damaging Electric hit within 4 s does ×2 and spends it
var prCargaCfg = {
    segundos: 4,
    factor: 2
  },
  prCargaEstado = class {
    id = hr();
    caster;
    quedan = prCargaCfg.segundos;
    fin = null;
    ctx;
    constructor(e, t) {
      this.ctx = e, this.caster = t
    }
    update(e) {
      return this.fin ? !0 : !this.caster.isAlive || this.caster.isRetired ? this.terminar(`perdida`) : (this.quedan -= e, this.quedan <= 0 && this.terminar(`vencida`))
    }
    destroy() {
      this.fin || this.terminar(`perdida`)
    }
    gastar() {
      this.terminar(`gastada`)
    }
    terminar(e) {
      return this.fin = e, prCargas.get(this.caster) === this && prCargas.delete(this.caster), V(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: `charge`,
        proceso: this.id,
        nombre: e,
        t: prCargaCfg.segundos - this.quedan
      }), !0
    }
  },
  prCargas = new WeakMap;

function prCargaDe(e) {
  return prCargas.get(e)
}

function prCargar(e, t) {
  prCargas.get(t)?.gastar();
  let n = new prCargaEstado(e, t);
  return prCargas.set(t, n), H(e).add(n), V(e, {
    tipo: `cartel`,
    a: t,
    cual: `cargado`
  }), V(e, {
    tipo: `fase`,
    quien: t,
    movimiento: `charge`,
    proceso: n.id,
    nombre: `cargado`,
    t: 0
  }), n
}

function prFactorCarga(e, t, n, r) {
  let i = prCargas.get(t);
  return !i || r.tipo !== `electric` || r.poder <= 0 || r.danoFijo !== void 0 || a(e.matriz, r.tipo, n) === 0 ? 1 : (i.gastar(), prCargaCfg.factor)
}
var Ci = 28;

function wi(e) {
  let t = e.bodyScreenPoint;
  return {
    ...t,
    y: t.y - Ci * e.depthScale
  }
}

function prSeguroDe(actor, k) {
  if (!actor?.objetos || window.__PR_CLIMA?.ignoraObjetos?.()) return;
  // In either slot (a policy fits both)
  let b = actor.objetos.baya,
    q = actor.objetos.equipable;
  if (b && !actor.objetos.bayaGastada && b.efecto?.k === k) return b;
  if (q && q.efecto?.k === k) return q
}

function prSeguroFallo(e, actor) {
  let seg = prSeguroDe(actor, `seguroFallo`);
  if (!seg || actor.objetos.seguroFalloGastado) return;
  window.__PR_PASIVAS_COMBATE?.rumiaSalva?.(e, actor, `seguroFalloGastado`) || (actor.objetos.seguroFalloGastado = !0, window.__PR_PASIVAS_COMBATE?.trasGastarObjeto?.(e, actor, `seguroFalloGastado`)), V(e, {
    tipo: `objeto`,
    a: actor,
    objeto: seg.id
  }), Ji(e, actor, `velocidad`, Y.seguroFallo.etapas, Y.seguroFallo.segundos)
}

function Ti(e, t, n, r, i = t.pos) {
  // A fixed-damage attack thrown with its Z crystal hits with power, like any other (server/logic/z-moves.js)
  let zPower = r.danoFijo !== void 0 && window.__PR_Z?.fixedPower?.(t, r.moveId);
  zPower && (r = {
    ...r,
    poder: zPower,
    danoFijo: void 0,
    noMata: !1,
    instantKill: !1
  });
  // The child's hits (parental-child.js) are the mother's, at half the damage
  if (t.__madre) {
    let k = window.__PR_PASIVAS_COMBATE?.HIJO_DANO ?? .5;
    r = {
      ...r,
      __filial: !0,
      poder: r.poder * k
    }, r.danoFijo > 0 && (r.danoFijo *= k), t = t.__madre
  }
  if (n) n.__golpeador = t;
  try {
    // Life Orb: the hit inherits the cast's id (current process or cast)
    if (r && r.__vidasferaLanzo == null) {
      let e = t.__vidasferaLanzo;
      // If there are live processes of the same move, the ci FIFO resolves it; here we seal the
      // actor's current id for sync hits of the cast in progress.
      e != null && (r = Object.assign({}, r, {
        __vidasferaLanzo: e
      }))
    }
    // Aerilate / Pixilate / Galvanize: the Normal hit changes type before anything else
    r = window.__PR_PASIVAS_COMBATE?.tipoDelGolpe?.(t, r) ?? r;
    let a = Ei(n, r, i, e);
    if (!a || `defender` in a) return a;
    // Hustle: 1 point of self-blindness on its physical attacks. Instant-kill attacks with No Guard (sinFallo) and the
    // class of an active Lock-On / Mind Reader (fijadoDe) do not miss because of blindness.
    if ((r.poder > 0 || (r.danoFijo ?? 0) > 0) && !r.sinFallo && !a.seguro && !t.menores.fijadoDe(r.clase) && Ln(t.menores.ceguera + (window.__PR_PASIVAS_COMBATE?.cegueraPropia?.(t, r) || 0), L(e).siguiente)) {
      prSeguroFallo(e, t);
      return V(e, {
        tipo: `cartel`,
        a: t,
        cual: `falla`
      }), {
        defender: n,
        dano: 0,
        efectividad: 1,
        fallo: !0
      };
    }
    // Passives that absorb the attack (Dry Skin): it does not hit and, if it heals, pasivas-combate.js shows it
    // May bring a boost for the absorber (Lightning Rod, Motor Drive): { stat, etapas }
    let PRab;
    // Dynamax: the instant-kill attacks do nothing to it (effects/instant-kill.js)
    if (r.instantKill && n.__dinamax) return V(e, {
      tipo: `inmune`,
      a: n,
      quien: t,
      movimiento: r.moveId
    }), {
      defender: n,
      dano: 0,
      efectividad: 0
    };
    if ((r.poder > 0 || (r.danoFijo ?? 0) > 0) && (PRab = window.__PR_PASIVAS_COMBATE?.absorbe?.(e, n, r, t))) return PRab.stat && Ji(e, n, PRab.stat, PRab.etapas, PRab.segundos), V(e, {
      tipo: `inmune`,
      a: n,
      // Who hit and with what (combat log)
      quien: t,
      movimiento: r.moveId
    }), {
      defender: n,
      dano: 0,
      efectividad: 0
    };
    // Scrappy: the hit's type chart (Normal and Fighting hit Ghost), only for this calculation
    let PRm = window.__PR_PASIVAS_COMBATE?.matrizPara?.(e, t, r),
      PRmo = e.matriz,
      o;
    PRm && (e.matriz = PRm);
    try {
      // Raging Bull and Brick Break break the barriers that cover whoever they hit
      if ((r.moveId === `raging-bull` || r.moveId === `brick-break`) && aEfectividadFuria(e, n, r)) Si(t, n.pos, 0, yi().map(b => b.dueno).filter(owner => covers(e, owner, n)));
      o = Di(e, t, n, r, a.contacto)
    } finally {
      PRm && (e.matriz = PRmo)
    }
    if (o.r.efectividad === 0) return V(e, {
      tipo: `inmune`,
      a: n,
      quien: t,
      movimiento: r.moveId
    }), {
      defender: n,
      dano: 0,
      efectividad: 0
    };
    let s = ki(e, t, n, r, o.r.dano, i);
    // Shield Dust: what the hit brings as extras (statuses, freezing, stat drops) does not land on it in this frame
    s > 0 && window.__PR_PASIVAS_COMBATE?.alRecibirGolpe?.(e, t, n, r);
    // Weakness Policy: the first super effective hit raises Attack and Sp. Atk. Once per battle.
    // It sits in the consumable slot.
    let seg = prSeguroDe(n, `seguro`);
    if (s > 0 && o.r.efectividad > 1 && n.isAlive && seg && !n.objetos.seguroGastado) {
      window.__PR_PASIVAS_COMBATE?.rumiaSalva?.(e, n, `seguroGastado`) || (n.objetos.seguroGastado = !0, window.__PR_PASIVAS_COMBATE?.trasGastarObjeto?.(e, n, `seguroGastado`)), V(e, {
        tipo: `objeto`,
        a: n,
        objeto: seg.id
      });
      for (let st of [`ataque`, `ataqueEspecial`]) Ji(e, n, st, Y.seguro.etapas, Y.seguro.segundos)
    }
    s > 0 && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(t, r, n) && h(chanceCongelar(e, r), L(e).siguiente) && zi(e, n);
    // Parental Bond: the same hit again, at half power, an eighth of a second later.
    if (s > 0 && window.__PR_PASIVAS_COMBATE?.segundoGolpe?.(t, r)) {
      let golpe2 = Object.assign({}, r, {
        __filial: !0,
        poder: r.poder * window.__PR_PASIVAS_COMBATE.HIJO_DANO
      });
      // A simulation process instead of setTimeout: it follows the sim clock (pause, slow motion, lockstep).
      H(e).add({
        espera: 0,
        update(dt) {
          this.espera += dt;
          if (this.espera < .125) return !1;
          if (n.isAlive && !n.fainted && !n.retired && t.isAlive) Ti(e, t, n, golpe2, i);
          return !0
        },
        destroy() {}
      })
    }
    return Ai(e, t, n, r, s, a, i), ji(e, t, n, r, {
      dano: s,
      efectividad: o.r.efectividad,
      pantalla: o.pantalla
    }, i), {
      defender: n,
      dano: s,
      efectividad: o.r.efectividad
    };
  } finally {
    if (n) n.__golpeador = null;
  }
}

function estadoGolpe(e) {
  return window.__PR_CLIMA?.estadoParaGolpe?.(e) ?? e.estado
}

// Combat secrets of the originals: what hits someone diving, digging or in Sky Drop, and the bonus
// against Minimize. Gust and Twister already do ×2 to whoever is in the air.
var SECRET_VS_SKY_DROP = new Set([`gust`, `twister`, `thunder`, `hurricane`, `sky-uppercut`, `smack-down`]),
  SECRET_VS_DIVING = new Set([`surf`, `whirlpool`]),
  SECRET_VS_MINIMIZED = new Set([`stomp`, `body-slam`, `heavy-slam`, `heat-crash`]);

function prProcesoDe(ctx, actor, ids) {
  for (let p of ctx?.procesos?.vivas ?? []) if (p.caster === actor && !p.terminado && ids.includes(p.move?.id)) return p
}

function prEnCaidaLibre(ctx, actor) {
  for (let p of ctx?.procesos?.vivas ?? []) if (p.enElAire?.(actor)) return !0;
  return !1
}

// Hit multiplier by the secrets (null: the normal rules); pasa: it goes through the invulnerability of Sky Drop
function prSecretoGolpe(ctx, moveId, def) {
  if (prEnCaidaLibre(ctx, def)) return SECRET_VS_SKY_DROP.has(moveId) ? {
    k: 1,
    pasa: !0
  } : {
    k: 0
  };
  let estado = estadoGolpe(def);
  if (estado === `subsuelo` && prProcesoDe(ctx, def, [`dive`])) return {
    k: SECRET_VS_DIVING.has(moveId) ? 2 : 0
  };
  if (estado === `subsuelo` && moveId === `bulldoze`) return {
    k: 0
  };
  return null
}

function prMinimizado(ctx, actor) {
  return prReducidos.has(actor)
}

// Minimize: the sprite and the hit radius shrink (factor) for some seconds, then they come back;
// Dynamax or another size change cancels it
var prReducidos = new WeakMap,
  REDUCE_ANIM_S = .3,
  prReduccion = class {
    k = 1;
    t = 0;
    constructor(actor, cfg) {
      this.actor = actor, this.cfg = cfg, this.baseSize = actor.sizeFactor, this.baseRadio = actor.radioDeGolpe
    }
    aplicar(k) {
      let a = this.actor;
      this.k = k, a.sizeFactor = this.baseSize * k, a.radioDeGolpe = this.baseRadio * k, this.puesto = a.sizeFactor
    }
    update(dt) {
      let a = this.actor;
      if (prReducidos.get(a) !== this) return !0;
      if (a.__dinamax || this.puesto !== void 0 && a.sizeFactor !== this.puesto) return this.terminar(!1), !0;
      this.t += dt;
      let f = this.cfg.factor,
        s = this.cfg.segundos,
        u = this.t < REDUCE_ANIM_S ? this.t / REDUCE_ANIM_S : this.t > s - REDUCE_ANIM_S ? (s - this.t) / REDUCE_ANIM_S : 1;
      u = Math.min(1, Math.max(0, u));
      if (!a.isAlive || a.isRetired || this.t >= s) return this.terminar(!0), !0;
      return this.aplicar(1 + (f - 1) * u * u * (3 - 2 * u)), !1
    }
    destroy() {
      prReducidos.get(this.actor) === this && this.terminar(!0)
    }
    terminar(tam) {
      tam ? this.aplicar(1) : this.actor.radioDeGolpe = this.baseRadio, prReducidos.get(this.actor) === this && prReducidos.delete(this.actor)
    }
  };

function prEncoger(ctx, actor, cfg) {
  if (!actor.isAlive || prReducidos.has(actor) || actor.__dinamax) return;
  let p = new prReduccion(actor, cfg);
  prReducidos.set(actor, p), H(ctx).add(p)
}

window.__PR_SECRETOS = {
  golpe: prSecretoGolpe,
  minimizado: prMinimizado,
  encoger: prEncoger
};

function Ei(e, t, n, ctx) {
  let sec = prSecretoGolpe(ctx, t.moveId, e),
    r = sec ? sec.k : g(t.contacto, estadoGolpe(e));
  if (r === 0 || !e.isAlive || e.isInvulnerable && !sec?.pasa) return null;
  // Sky Drop renews its invulnerability every frame: the attacks that go through it take it off for this hit
  sec?.pasa && (e.invulnerableLeft = 0);
  let seguro = SECRET_VS_MINIMIZED.has(t.moveId) && prMinimizado(ctx, e);
  seguro && (r *= 2);
  let i = t.moveId !== void 0 && Pe(t.moveId, `agarre`);
  if (Ni(e, i, n)) return {
    defender: e,
    dano: 0,
    efectividad: 1,
    bloqueado: !0
  };
  let a = Fr(e);
  return a && i && a.romper(), {
    contacto: r,
    esAgarre: i,
    postura: a,
    seguro
  }
}

function aEfectividadFuria(ctx, defensor, golpe) {
  return a(ctx.matriz, golpe.tipo, tiposDefDe(defensor)) !== 0;
}

var DEFENSA_FISICA = new Set([`psystrike`, `psyshock`]);

function tiposDefDe(n) {
  return window.__PR_PASIVAS_COMBATE?.tiposDefensa?.(n) ?? n.tipos
}

function Di(e, t, n, r, i) {
  // Infiltrator: Reflect and Light Screen do not reduce its damage
  let o = window.__PR_PASIVAS_COMBATE?.sinPantalla?.(t) ? {
      factor: 1
    } : xi(n, r.clase, n.pos, e),
    tiposDef = tiposDefDe(n);
  if (r.danoFijo !== void 0) {
    // A status move that takes HP (Nightmare), as in the originals: no type is immune to it, Magic Guard stops it (it is
    // not a direct hit) and it does not spend a gem
    let status = r.clase === `estado`,
      immune = status ? !!window.__PR_PASIVAS_COMBATE?.sinDanoIndirecto?.(n) : a(e.matriz, r.tipo, tiposDef) === 0;
    immune || status || useGem(e, t, r.tipo);
    return {
      pantalla: o,
      r: {
        // Fixed damage: hits for what its text says through any REDUCE DAMAGE
        dano: immune ? 0 : r.danoFijo * (r.factor ?? 1) * i * (window.__PR_REGLAS_JUEGO?.compensaFijo?.() ?? 1),
        efectividad: +!immune
      }
    }
  }
  let s = Oi(e, t, n, r),
    PRst = prStatsGolpe(e, t, n, r, s > 1),
    PRdef = PRst ? PRst.d : statsClima(e, n, ai(n, window.__PR_PASIVAS_COMBATE?.statsDe?.(n, t) ?? n.combatStats));
  // Psystrike and Psyshock: special, but against the rival's physical Defense
  DEFENSA_FISICA.has(r.moveId) && (PRdef = {
    ...PRdef,
    defensaEspecial: PRdef.defensa
  });
  let c = re({
      // Stats already computed (level, stages, modifiers): pr does not apply the level formula again
      calc: !!PRst,
      poder: r.poder,
      clase: r.clase,
      tipoAtaque: r.tipo,
      atacante: {
        // Unaware: ignores the other's boosts and drops
        stats: PRst ? PRst.a : window.__PR_PASIVAS_COMBATE?.statsDe?.(t, n) ?? t.combatStats,
        tipos: t.tipos,
        // Guts: the burn does not halve its damage
        quemado: t.isBurned && !(PRst && window.__PR_PASIVAS_COMBATE?.anulaQuemadura?.(t)),
        nivel: t.nivel
      },
      defensor: {
        stats: PRdef,
        // Tera Orb: only the boosted type
        tipos: tiposDef,
        nivel: n.nivel
      },
      matriz: e.matriz,
      factor: (r.factor ?? 1) * i * o.factor * t.refuerzoDeDano * ii(e, t, r) * s * factorClima(e, r, t, n) * (window.__PR_PASIVAS_COMBATE?.factorDano?.(e, r, t, n, ri.has(r.contacto)) ?? 1) * prFactorCarga(e, t, tiposDef, r),
      defensaContra: r.defensaContra
    }),
    l = c.efectividad > 0 ? oi(e, t, n, r, c.efectividad) : 1;
  return {
    pantalla: o,
    r: l === 1 ? c : {
      ...c,
      dano: c.dano * l
    }
  }
}

// Stats used by one hit (stats rework), as in the originals: Unaware ignores the other's stages; a critical
// hit ignores the attacker's drops and the defender's boosts; Wonder Room swaps Defense and Sp. Def values (not their
// stages); hit-dependent ability modifiers (Blaze, Thick Fat, Fur Coat…) multiply the stat for this hit.
function prStatsGolpe(e, t, n, r, crit) {
  let S = window.__PR_STATS,
    PC = window.__PR_PASIVAS_COMBATE;
  if (!S) return null;
  let opA = {
      sinEtapas: !!PC?.ignoraEtapas?.(t, n),
      sinBajadas: crit
    },
    opD = {
      sinEtapas: !!PC?.ignoraEtapas?.(n, t),
      sinSubidas: crit
    },
    g = PC?.multStatGolpe?.(e, r, t, n) ?? {
      a: 1,
      d: 1
    },
    d = S.defensas(n, opD, !!window.__PR_CLIMA?.hay?.(`extrana`, e));
  return {
    a: {
      ataque: Math.max(1, Math.floor(S.stat(t, `ataque`, opA) * g.a)),
      ataqueEspecial: Math.max(1, Math.floor(S.stat(t, `ataqueEspecial`, opA) * g.a))
    },
    d: {
      defensa: Math.max(1, Math.floor(d.defensa * g.d)),
      defensaEspecial: Math.max(1, Math.floor(d.defensaEspecial * g.d))
    }
  }
}

function Oi(e, t, n, r) {
  if (r.poder <= 0 || a(e.matriz, r.tipo, tiposDefDe(n)) === 0) return 1;
  // Sniper: all its hits have a chance. Focus is spent as before.
  let PC = window.__PR_PASIVAS_COMBATE,
    c = r.critico ?? 0;
  if (PC?.chanceCritico?.(t)) c = Math.max(c, kn.alto);
  // Scope Lens / Leek / Lucky Punch: Magic Room turns them off
  let PO = t.objetos;
  c > 0 && PO?.lleva(`periscopio`) && (c = Math.min(1, c + Y.periscopio));
  c > 0 && PO?.lleva(`puerro`)?.especies.includes(t.data?.dex) && (c = Math.min(1, c * 2));
  // Lucky Punch: Chansey only; its damaging hits have a high crit chance (+2 stages → 50%)
  PO?.lleva(`punoSuerte`)?.especies.includes(t.data?.dex) && (c = Math.max(c, Y.punoSuerte));
  if (!t.menores.enfocado && !(c > 0)) return 1;
  let i = Rn(t.menores.gastarFoco(), c, L(e).siguiente);
  // Battle Armor / Shell Armor: never a crit (not even with focus)
  if (i > 1 && PC?.sinCritico?.(n, t)) return 1;
  // Anger Point: the one that receives the crit
  return i > 1 && (V(e, {
    tipo: `cartel`,
    a: n,
    cual: `critico`
  }), PC?.alCritico?.(e, t, n)), i
}

// Stench (passive) and King's Rock multiply
function prEmpuje(t, k, r) {
  let f = window.__PR_PASIVAS_COMBATE?.factorEmpuje?.(t) || 1;
  t.objetos?.lleva(`rocaRey`) && (f *= 1 + Y.rocaRey);
  return k > 0 ? k * f : k
}

function ki(e, t, n, r, i, a) {
  r.tipo === `fire` && n.isFrozen && n.thaw();
  let o = Mi(e, t, n, r),
    PRa = n.hp,
    PRdano = si(e, n, Ue(i));
  // Instant-kill attacks never faint who has Sturdy: they leave it at 1 HP
  r.noMata && window.__PR_PASIVAS_COMBATE?.esRobusto?.(n) && (PRdano = Math.min(PRdano, Math.max(0, n.hp - 1)));
  let s = n.takeHit(PRdano, a, prEmpuje(t, r.knockback, r), o);
  // Instant-kill hits report only what the target had left, so Rocky Helmet / Shell Bell do not scale with the overkill
  r.noMata && (s = Math.min(s, PRa));
  // Berserk (crossed half) and Moxie (fainted it)
  return window.__PR_PASIVAS_COMBATE?.alDano?.(e, n, PRa), !n.isAlive && window.__PR_PASIVAS_COMBATE?.alDebilitar?.(e, t, n, r), !n.isAlive && prDestino(e, t, n), Vt(t, n, r.moveId, s), s
}

// Destiny Bond (attacks/destiny-bond.js): if it faints from a hit while the mark lasts, whoever hit it faints too
// (Sturdy leaves it at 1 HP: these attacks cannot faint it)
function prDestino(e, t, n) {
  let marca = n.destinoLeft;
  if (n.destinoLeft = 0, !(marca > 0) || !t || t === n || !t.isAlive || t.isRetired) return;
  let robusto = window.__PR_PASIVAS_COMBATE?.esRobusto?.(t);
  t.takeStatusDamage(robusto ? Math.max(0, t.hp - 1) : t.hp, void 0, !0), V(e, {
    tipo: `fase`,
    quien: n,
    movimiento: `destiny-bond`,
    nombre: `arrastra`,
    t: 0,
    a: t
  })
}

function Ai(e, t, n, r, i, a, o) {
  if (a.postura && n.isAlive && Qr(a.postura.clase, r.clase, i, a.esAgarre) && a.postura.recibir(t, i, o), i > 0 && r.moveId) {
    let i = t.refundCooldown(r.moveId, $e(r.moveId));
    i > 0 && Ht(t, r.moveId, i), tieneFamiliaCd(Ge[r.moveId], `carga`) && n.restoreDash(t, r.moveId)
  }
  i > 0 && ci(e, t, n, r, i)
}

// A hit that takes HP wakes whoever sleeps: always, or with the chance its own sleep gives (Rest). That chance is rolled
// with the fight's seeded random, the same one on every device of a network battle and in the replay; the other sleeps
// roll nothing. sure: a hit that wakes no matter what (Nightmare)
function wakeByHit(e, t, n, sure) {
  n > 0 && t.isAsleep && ze(1, n) === 0 && (sure || t.wakeChance >= 1 || h(t.wakeChance, L(e).siguiente)) && t.wake() && V(e, {
    tipo: `desperto`,
    a: t
  })
}

function ji(e, t, n, r, i, a) {
  let {
    dano: o,
    efectividad: s,
    pantalla: c
  } = i;
  V(e, {
    tipo: `impacto`,
    quien: t,
    a: n,
    dano: o,
    efectividad: s,
    movimiento: r.moveId,
    clase: r.clase,
    desde: a
  }), c.barrera && o > 0 && c.barrera.alAbsorber?.(a), o > 0 && n.menores.marcarGolpe(), wakeByHit(e, n, o, r.wakes), o > 0 && n.isAlive && n.menores.subirPorFuria() && Ji(e, n, `ataque`, 1, _.baja, 6)
}

function Mi(e, t, n, r) {
  let i = r.stun ?? x.hitStun;
  if (r.lanza && n.startLaunchGrace(i), n.isArmored || !(i > x.hitStun)) return i;
  if (r.lanza) return n.registerControl(`aturdir`, i, t, r.moveId), i;
  let a = n.controlFor(`aturdir`, i, t, r.moveId);
  return n.registerControl(`aturdir`, a.duracion, t, r.moveId), a.reducido && Q(e, n), a.duracion
}

function Ni(e, t, n) {
  let r = wr(e, t);
  if (!r) return !1;
  r.bloquear(n);
  let i = Er(r);
  return i > 0 && r.moveId && e.shortenCooldown(r.moveId, i), !0
}

function Pi(e, t, n, r, i = t.pos) {
  if (g(r.contacto, estadoGolpe(n)) === 0 || !n.isAlive || n.isInvulnerable) return null;
  if (Ni(n, Pe(r.moveId, `agarre`), i)) return {
    defender: n,
    dano: 0,
    efectividad: 1,
    bloqueado: !0
  };
  let a = Mi(e, t, n, {
    poder: 0,
    clase: `estado`,
    tipo: `normal`,
    ...r
  });
  n.__golpeador = t;
  try {
    return n.takeHit(0, i, prEmpuje(t, r.knockback, r), a), {
      defender: n,
      dano: 0,
      efectividad: 1
    };
  } finally {
    n.__golpeador = null;
  }
}

function Fi(e, t, n, r, i, o = t.pos) {
  if (g(i.contacto, estadoGolpe(n)) === 0 || !n.isAlive || n.isInvulnerable) return null;
  if (Ni(n, !1, o)) return {
    defender: n,
    dano: 0,
    efectividad: 1,
    bloqueado: !0
  };
  if (a(e.matriz, i.tipo, tiposDefDe(n)) === 0 || !(r > 0)) return V(e, {
    tipo: `inmune`,
    a: n,
    quien: t,
    movimiento: i.moveId
  }), {
    defender: n,
    dano: 0,
    efectividad: 0
  };
  useGem(e, t, i.tipo);
  let s = Mi(e, t, n, {
      poder: 0,
      clase: `fisico`,
      ...i
    }),
    PRa = n.hp,
    c = (n.__golpeador = t, n.takeHit(r, o, prEmpuje(t, i.knockback), s));
  n.__golpeador = null;
  // Returned damage (Counter, Mirror Coat) counts as a normal hit for passives: Berserk, Moxie, Aftermath, Innards Out, Shield Dust, contact effects…
  let PRg = {
    poder: 0,
    clase: `fisico`,
    ...i
  };
  window.__PR_PASIVAS_COMBATE?.alDano?.(e, n, PRa);
  !n.isAlive && window.__PR_PASIVAS_COMBATE?.alDebilitar?.(e, t, n, PRg);
  c > 0 && window.__PR_PASIVAS_COMBATE?.alRecibirGolpe?.(e, t, n, PRg);
  return Vt(t, n, i.moveId, c), V(e, {
    tipo: `impacto`,
    quien: t,
    a: n,
    dano: c,
    efectividad: 1,
    movimiento: i.moveId,
    desde: o,
    devolucion: !0
  }), wakeByHit(e, n, c, i.wakes), {
    defender: n,
    dano: c,
    efectividad: 1
  }
}

function Q(e, t) {
  V(e, {
    tipo: `resiste`,
    a: t
  })
}

function Ii(e, t, n, r, i) {
  let a = i ?? Gr(e, t);
  return {
    ...t.controlFor(n, r, a),
    fuente: a
  }
}

function Li(e, t, n, r, i) {
  let a = [];
  for (let o of J(e, t))
    if (S(n, o.pos) <= r) {
      let r = Ti(e, t, o, i, n);
      r && a.push(r)
    } return a
}

// Passives that prevent a status (Leaf Guard…): pasivas-combate.js decides and a "no effect" notice is shown
function PRbloq(e, t, n) {
  return window.__PR_PASIVAS_COMBATE?.bloqueaEstado?.(e, t, n) ? (Gi(e, t), !0) : !1
}

// After a negative status lands (Synchronize, Magic Bounce, Healer…): pasivas-combate.js says whether it is
// cured instantly and to whom it is returned. PRdev: what was returned is not returned again.
var PRdev = !1;

function PRtras(e, t, n) {
  let r = window.__PR_PASIVAS_COMBATE?.trasEstado?.(e, t, n, PRdev);
  if (!r || PRdev) return;
  PRdev = !0;
  try {
    n === `quemadura` ? Ri(e, r) : n === `paralisis` ? Ki(e, r) : n === `veneno-grave` ? Vi(e, r) : n === `veneno` ? Bi(e, r) : n === `sueno` ? Xi(e, r) : n === `confusion` ? qi(e, r) : n === `congelado` && zi(e, r)
  } finally {
    PRdev = !1
  }
}

function Ri(e, t) {
  return !t.isAlive || !s(t.tipos) || statusProof(t) || PRbloq(e, t, `quemadura`) ? !1 : (t.burn(v.duracion) && (H(e).add(new vr(e, t)), V(e, {
    tipo: `estado`,
    a: t,
    cual: `quemadura`,
    nuevo: !0
  }), PRtras(e, t, `quemadura`)), !0)
}

// G-Max damage over time (gigamax.js): same damage and duration as the burn, its own status (MAX).
// n = type that is immune to it (the one of the G-Max move).
function prGmaxDano(e, t) {
  if (!e.isAlive) return;
  let n = e.takeGmaxPinches();
  for (let r = 0; r < n; r++) {
    let n = e.takeStatusDamage(Ee(e.maxHp));
    n > 0 && t?.(n)
  }
}
var prGmaxFx = class {
  ctx;
  target;
  constructor(e, t) {
    this.ctx = e, this.target = t
  }
  update() {
    let e = this.target;
    return !e.isAlive || (prGmaxDano(e, t => V(this.ctx, {
      tipo: `dano-de-estado`,
      a: e,
      cual: `quemadura`,
      dano: t,
      n: 0
    })), !e.isGmax || !e.isAlive)
  }
  destroy() {}
};

function prGmaxMarcar(e, t, n) {
  return !t.isAlive || (t.tipos || []).includes(n) || K(t) || PRbloq(e, t, `quemadura`) ? !1 : (t.gmaxMarcar(v.duracion) && (H(e).add(new prGmaxFx(e, t)), V(e, {
    tipo: `estado`,
    a: t,
    cual: `gmax`,
    nuevo: !0
  })), !0)
}

function zi(e, t, r) {
  if (climaAhora(e) === `sol` || !t.isAlive || !_e(t.tipos) || statusProof(t) || PRbloq(e, t, `congelado`)) return !1;
  let i = Ii(e, t, `congelar`, n.duracion, r);
  return t.freeze(i.duracion) && (t.registerControl(`congelar`, i.duracion, i.fuente), i.reducido && Q(e, t), V(e, {
    tipo: `estado`,
    a: t,
    cual: `congelado`,
    nuevo: !0
  }), PRtras(e, t, `congelado`)), t.isFrozen
}

function Bi(e, t) {
  return !t.isAlive || !Be(t.tipos) || statusProof(t) || PRbloq(e, t, `veneno`) ? !1 : (t.poison() && (H(e).add(new br(e, t)), V(e, {
    tipo: `estado`,
    a: t,
    cual: `veneno`,
    nuevo: !0
  }), PRtras(e, t, `veneno`)), t.isPoisoned)
}

function Vi(e, t) {
  if (!t.isAlive || !Be(t.tipos) || statusProof(t) || PRbloq(e, t, `veneno`)) return !1;
  let n = t.isPoisoned;
  return t.poison(!0), n || H(e).add(new br(e, t)), V(e, {
    tipo: `estado`,
    a: t,
    cual: `veneno-grave`,
    nuevo: !n
  }), n || PRtras(e, t, `veneno-grave`), t.isBadlyPoisoned
}

function Hi(e, t) {
  return !t.isAlive || K(t) ? !1 : (V(e, {
    tipo: `estado`,
    a: t,
    cual: `mofa`,
    nuevo: t.taunt(rr.duracion)
  }), t.isTaunted)
}
var Ui = new WeakMap;

function Wi(e, t) {
  let n = e.reloj?.() ?? performance.now() / 1e3;
  Kr(n, Ui.get(t), rr.avisoCada) && (Ui.set(t, n), V(e, {
    tipo: `mofa-bloquea`,
    a: t
  }))
}

function Gi(e, t) {
  V(e, {
    tipo: `sin-efecto`,
    a: t
  })
}

function Ki(e, t, n) {
  if (!t.isAlive || !le(t.tipos) || statusProof(t) || PRbloq(e, t, `paralisis`)) return !1;
  let r = Ii(e, t, `paralizar`, b.duracion, n),
    i = t.paralysisLeft,
    a = t.paralyze(r.duracion);
  return t.paralysisLeft > i + 1e-6 && (t.registerControl(`paralizar`, r.duracion, r.fuente), r.reducido && Q(e, t)), a && (V(e, {
    tipo: `estado`,
    a: t,
    cual: `paralisis`,
    nuevo: !0
  }), PRtras(e, t, `paralisis`)), t.isParalyzed
}

// own: the confusion a move leaves on its own user (Outrage): passives do not send it back
function qi(e, t, n, own) {
  return !t.isAlive || statusProof(t) || PRbloq(e, t, `confusion`) ? !1 : (t.confuse(L(e).siguiente(), n) && (V(e, {
    tipo: `estado`,
    a: t,
    cual: `confusion`,
    nuevo: !0
  }), own || PRtras(e, t, `confusion`)), t.isConfused)
}

// White Herb: clears drops for a short burst (Shell Smash / Close Combat do 2 drops)
var PR_BLANCA_VENTANA = .55;

function prHierbaBlanca(e, t) {
  let n = t.objetos;
  if (!n || window.__PR_PASIVAS_COMBATE?.bloqueaBaya?.(e, t)) return;
  if (!(n.__blancaVentana > 0) && !n.bayaSinGastar(`hierbaBlanca`)) return;
  let r = !1;
  for (let [i, a] of [...t.stages]) a.etapas < 0 && (t.stages.delete(i), r = !0);
  r && (n.__blancaVentana > 0 || (n.__blancaVentana = PR_BLANCA_VENTANA), t.drawBars())
}

function prHierbaEspejo(e, t, n, r, i) {
  if (!(r > 0)) return;
  let sim = e.__sim,
    actores = Array.isArray(e.actors) ? e.actors : Array.isArray(sim?.actors) ? sim.actors : null;
  if (!actores) return;
  let a = e.ladoDe?.(t) ?? sim?.ladoDeActor?.get?.(t);
  for (let o of actores) {
    if (o === t || !o.isAlive || !o.objetos) continue;
    let ladoO = e.ladoDe?.(o) ?? sim?.ladoDeActor?.get?.(o);
    if (a !== void 0 && ladoO === a) continue;
    let s = o.objetos;
    if (!s.__espejoActiva && !s.bayaSinGastar(`hierbaEspejo`)) continue;
    if (window.__PR_PASIVAS_COMBATE?.bloqueaBaya?.(e, o)) continue;
    // Stay active for the rest of this boost burst (Calm Mind = 2 stats), then bayas consumes
    s.__espejoActiva || (s.__espejoActiva = !0);
    // Ceiling 6 so copies of Belly Drum / Anger Point are not capped at +4
    let c = o.changeStat(n, r, i, 6);
    c !== 0 && V(e, {
      tipo: `etapa`,
      a: o,
      stat: n,
      cambio: c
    })
  }
}

// After a stage change that already ran (berries, Belly Drum, Anger Point): herbs + event
function prTrasEtapa(e, t, n, a, i) {
  return a < 0 && (window.__PR_PASIVAS_COMBATE?.alBajarStat?.(e, t, n), prHierbaBlanca(e, t)), a > 0 && prHierbaEspejo(e, t, n, a, i), a !== 0 && V(e, {
    tipo: `etapa`,
    a: t,
    stat: n,
    cambio: a
  }), a
}

// Stage change: i = seconds. Every move rule may carry `segundos` (one of the standard z.alta / z.media / z.baja of
// regions.js) and its handler passes it here; when it is missing, changeStat uses the standard default.
// own: its own status move changes it. The Max Guard, up while it casts one, only stops what comes from others.
function Ji(e, t, n, r, i, o, own) {
  if (!t.isAlive || (own ? Ar(t) : K(t)) || window.__PR_PASIVAS_COMBATE?.bloqueaCambioStat?.(e, t, n, r) || r < 0 && window.__PR_PASIVAS_COMBATE?.bloqueaBajada?.(e, t, n)) return 0;
  return prTrasEtapa(e, t, n, t.changeStat(n, r, i, o), i)
}

function Yi(e, t, n, r = ct.fraccion, o) {
  if (!t.isAlive) return 0;
  // Liquid Ooze: the one that drains life loses that life. o is whoever was drained.
  if (o && window.__PR_PASIVAS_COMBATE?.lodo?.(e, t, o, lt(n, r))) return 0;
  let i = t.heal(lt(n, r));
  return i > 0 && V(e, {
    tipo: `cura`,
    a: t,
    cuanto: i
  }), i
}

function Xi(e, t, n = ge.duracion, r) {
  if (!t.isAlive || statusProof(t) || PRbloq(e, t, `sueno`)) return !1;
  n = window.__PR_PASIVAS_COMBATE?.duracionEstado?.(e, t, `sueno`, n) ?? n;
  let i = Ii(e, t, `dormir`, n, r);
  return t.sleep(i.duracion) && (t.registerControl(`dormir`, i.duracion, i.fuente), i.reducido && Q(e, t), V(e, {
    tipo: `estado`,
    a: t,
    cual: `sueno`,
    nuevo: !0
  }), PRtras(e, t, `sueno`)), t.isAsleep
}
var $ = e => Math.min(1, Math.max(0, e)),
  Zi = (e, t, n) => e + (t - e) * n,
  Qi = e => 1 - (1 - $(e)) ** 3,
  $i = e => $(e) ** 3,
  ea = e => {
    let t = $(e);
    return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
  },
  ta = e => e <= 0 ? 0 : e >= 1 ? 1 : 2 ** (10 * e - 10),
  na = e => e >= 1 ? 1 : 1 - 2 ** (-10 * $(e)),
  ra = (e, t = 1.7) => {
    let n = $(e) - 1;
    return 1 + (t + 1) * n * n * n + t * n * n
  };

function ia(e, t, n) {
  return n <= t ? +(e >= n) : $((e - t) / (n - t))
}
export {
  prCargaDe,
  prCargar,
  hitLands,
  streakHit,
  useGem,
  prFaseHorario,
  prConHorario,
  prGolpeAlcanza,
  Vn as Vn,
  J as $,
  yi as A,
  bt as An,
  qn as At,
  Xr as B,
  z as Bt,
  Hi as C,
  Ct as Cn,
  ir as Ct,
  wi as D,
  ht as Dn,
  lr as Dt,
  Gi as E,
  pt as En,
  dr as Et,
  fi as F,
  ot as Fn,
  jn as Ft,
  ei as G,
  L as Gt,
  qr as H,
  Fn as Ht,
  di as I,
  st as In,
  R as It,
  Br as J,
  Tn as Jt,
  Zr as K,
  wn as Kt,
  Y as L,
  at as Ln,
  kn as Lt,
  gi as M,
  vt as Mn,
  Gn as Mt,
  Si as N,
  ct as Nn,
  Kn as Nt,
  X as O,
  yt as On,
  tr as Ot,
  bi as P,
  dt as Pn,
  Wn as Pt,
  Hr as Q,
  ni as R,
  An as Rt,
  Ji as S,
  w as Sn,
  cr as St,
  Q as T,
  ft as Tn,
  ar as Tt,
  Jr as U,
  Pn as Ut,
  Yr as V,
  Nn as Vt,
  $r as W,
  En as Wt,
  Wr as X,
  Vr as Y,
  Ur as Z,
  zi as _,
  E as _n,
  duracionSalto,
  RETIRADA_ALTURA,
  ra as a,
  tn as an,
  K as at,
  Bi as b,
  nr as bt,
  Zi as c,
  $t as cn,
  Nr as ct,
  Vi as d,
  en as dn,
  Or as dt,
  sn as en,
  Ir as et,
  Ri as f,
  A as fn,
  kr as ft,
  Pi as g,
  Kt as gn,
  H as gt,
  Yi as h,
  j as hn,
  hr as ht,
  ea as i,
  an as in,
  Pr as it,
  _i as j,
  gt as jn,
  vi as k,
  St as kn,
  $n as kt,
  ia as l,
  Qt as ln,
  Dr as lt,
  Fi as m,
  Jt as mn,
  br as mt,
  $i as n,
  P as nn,
  Lr as nt,
  Qi as o,
  rn as on,
  Ar as ot,
  qi as p,
  qt as pn,
  vr as pt,
  Kr as q,
  ta as r,
  nn as rn,
  Cr as rt,
  na as s,
  M as sn,
  Sr as st,
  $ as t,
  cn as tn,
  Rr as tt,
  Li as u,
  N as un,
  Fr as ut,
  prAddChild,
  prDropChild,
  statusProof,
  si as sashSaves,
  Ti as v,
  It as vn,
  pr as vt,
  Wi as w,
  mt as wn,
  ur as wt,
  Xi as x,
  kt as xn,
  sr as xt,
  Ki as y,
  Ft as yn,
  V as yt,
  li as z,
  Mn as zt
};
