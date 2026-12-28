import {
  G as e,
  Y as s,
  _ as l,
  d as u,
  p as ee
} from "/js/game/trainers.js";
import {
  n as ne
} from "/js/game/language.js";
import {
  Pa as re,
  _o as f
} from "/js/rules/regions.js";
import {
  i as ie
} from "/js/game/names.js";
import {
  IDS as IDS_DE_ARENAS,
  mapa as mapaDeArena
} from "/js/arenas/index.js";
import {
  a as oe,
  c as se,
  i as ce,
  l as le,
  n as ue,
  r as de
} from "/js/game/life.js";
// The arenas live one per file in js/arenas/ (index.js: list, order and lookup). `Oe` is the list in game order
// (selectors and the random pick); `je` gives the fight data of an id (the default arena if it does not exist).
var Oe = [...IDS_DE_ARENAS];

function w(e) {
  return mapaDeArena(e) !== null
}

function je(e) {
  return mapaDeArena(e) ?? re
}

function Me(e) {
  return w(e.id) ? e.id : `estadio`
}

function Ne(e) {
  return e.elegir(Oe) ?? `estadio`
}
var T = window.PR_IDIOMA.dicc("match"),
  // Arena names: section "arenas" of the language files
  Pe = e => window.PR_IDIOMA.t(`arenas.${e}`) ?? void 0,
  Fe = e => T().nivelDeBot.nombres[e],
  Ie = window.PR_IDIOMA.dicc("gamepad"),
  E = {
    A: 0,
    B: 1,
    X: 2,
    Y: 3,
    LB: 4,
    RB: 5,
    LT: 6,
    RT: 7,
    BACK: 8,
    START: 9,
    L3: 10,
    R3: 11,
    ARRIBA: 12,
    ABAJO: 13,
    IZQUIERDA: 14,
    DERECHA: 15,
    GUIA: 16
  },
  Le = [E.ARRIBA, E.ABAJO, E.IZQUIERDA, E.DERECHA],
  Re = 16,
  D = [`lanzar`, `mov1`, `mov2`, `mov3`, `mov4`, `esquivar`, `saltar`, `cancelar`, `sacar`, `bancoIzq`, `bancoDer`, `movAnterior`, `movSiguiente`, `pausa`, `salir`],
  // sumar / restar: one more / one less in a number field (amounts), menus only
  O = [`confirmar`, `volver`, `sumar`, `restar`],
  ze = [...D, ...O],
  Be = [`mov1`, `mov2`, `mov3`, `mov4`],
  Ve = {
    baja: .1,
    media: .18,
    alta: .28
  },
  He = [`baja`, `media`, `alta`],
  k = e => ({
    t: `b`,
    i: e
  }),
  Ue = {
    lanzar: [k(E.L3)],
    mov1: [k(E.A)],
    mov2: [k(E.B)],
    mov3: [k(E.X)],
    mov4: [k(E.Y)],
    esquivar: [k(E.RT)],
    saltar: [k(E.LT)],
    cancelar: [k(E.LB)],
    sacar: [k(E.RB)],
    bancoIzq: [k(E.IZQUIERDA)],
    bancoDer: [k(E.DERECHA)],
    movAnterior: [k(E.ABAJO)],
    movSiguiente: [k(E.ARRIBA)],
    pausa: [k(E.START)],
    salir: [k(E.BACK)],
    confirmar: [k(E.A)],
    volver: [k(E.B)],
    sumar: [k(E.Y)],
    restar: [k(E.X)]
  },
  A = {
    mapeo: Ue,
    zona: `media`,
    invertirY: !1,
    vibracion: !0,
    sticksCruzados: !1,
    autoapuntado: !0
  };

function We(e) {
  return O.includes(e) ? O : D
}

function j(e, t) {
  return e.t === t.t && e.i === t.i && (e.t === `b` || t.t === `e` && e.s === t.s)
}

function Ge(e, t) {
  return t.t === `b` && (t.i < 0 || t.i >= 16) || t.t === `e` && (t.i < 4 || t.i >= Re) ? `reservado` : We(e) === O && t.t === `b` && Le.includes(t.i) ? `cruzEnMenu` : null
}

function Ke(e, t, n) {
  let r = Ge(t, n);
  if (r) return {
    ok: !1,
    motivo: r
  };
  let i = e.mapeo[t],
    a = i[0];
  if (a && j(a, n)) return {
    ok: !0,
    config: e,
    intercambio: null
  };
  let o = {
      ...e.mapeo
    },
    s = i.filter(e => !j(e, n));
  if (s.length !== i.length) return o[t] = [n, ...s], {
    ok: !0,
    config: {
      ...e,
      mapeo: o
    },
    intercambio: null
  };
  o[t] = [n, ...i.slice(1)];
  let c = We(t).find(r => r !== t && e.mapeo[r].some(e => j(e, n))) ?? null;
  return c && a && (o[c] = e.mapeo[c].map(e => j(e, n) ? a : e)), {
    ok: !0,
    config: {
      ...e,
      mapeo: o
    },
    intercambio: c
  }
}

function qe() {
  return A
}

function Je(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Number.isInteger(t.i) ? t.t === `b` || t.t === `e` && (t.s === 1 || t.s === -1) : !1
}

function Ye(e, t) {
  if (!Array.isArray(t)) return [];
  let n = [];
  for (let r of t) {
    if (!Je(r)) continue;
    let t = r.t === `b` ? {
      t: `b`,
      i: r.i
    } : {
      t: `e`,
      i: r.i,
      s: r.s
    };
    Ge(e, t) === null && !n.some(e => j(e, t)) && n.push(t)
  }
  return n.slice(0, 2)
}

function Xe(e, t) {
  // An action the saved mapping does not have yet (added in a later version) takes its default
  let n = e.map(e => [e, Ye(e, t[e] === void 0 ? Ue[e] : t[e])]),
    r = n.flatMap(([, e]) => e),
    i = r.some((e, t) => r.findIndex(t => j(t, e)) !== t),
    a = n.some(([, e]) => e.length === 0),
    o = i || a ? e.map(e => [e, Ue[e]]) : n;
  return Object.fromEntries(o)
}

function Ze(e) {
  let t = typeof e == `object` && e ? e : {};
  return {
    ...Xe(D, t),
    ...Xe(O, t)
  }
}

function Qe(e) {
  if (typeof e != `object` || !e) return A;
  let t = e,
    n = He.find(e => e === t.zona) ?? A.zona,
    r = (e, t) => typeof e == `boolean` ? e : t;
  return {
    mapeo: Ze(t.mapeo),
    zona: n,
    invertirY: r(t.invertirY, A.invertirY),
    vibracion: r(t.vibracion, A.vibracion),
    sticksCruzados: r(t.sticksCruzados, A.sticksCruzados),
    autoapuntado: r(t.autoapuntado, A.autoapuntado)
  }
}
var M = {
    apretar: .55,
    soltar: .35
  },
  $e = 1.5;

function et(e) {
  return {
    botones: Array.from(e.buttons, e => typeof e == `number` ? e : Math.max(e.value, +!!e.pressed)),
    ejes: Array.from(e.axes, e => Number.isFinite(e) ? e : 0)
  }
}

function N(e, t) {
  return t.t === `b` ? e.botones[t.i] ?? 0 : Math.max(0, (e.ejes[t.i] ?? 0) * t.s)
}

function tt(e, t) {
  return t ? e >= M.soltar : e >= M.apretar
}

function nt(e, t, n, r = $e) {
  let i = Math.hypot(e, t);
  if (i <= n || i === 0) return {
    x: 0,
    y: 0
  };
  let a = Math.min(1, (i - n) / (1 - n)) ** r / i;
  return {
    x: e * a,
    y: t * a
  }
}

function rt(e, t) {
  let n = Ve[t.zona],
    [r, i] = t.sticksCruzados ? [2, 0] : [0, 2],
    a = nt(e.ejes[r] ?? 0, e.ejes[r + 1] ?? 0, n),
    o = nt(e.ejes[i] ?? 0, e.ejes[i + 1] ?? 0, n, 1);
  return {
    mover: a,
    apuntar: t.invertirY ? {
      x: o.x,
      y: -o.y
    } : o
  }
}

function it(e) {
  return Math.hypot(e.x, e.y)
}

function at(e, t) {
  for (let n = 0; n < Math.min(16, t.botones.length); n++)
    if ((t.botones[n] ?? 0) >= M.apretar && (e?.botones[n] ?? 0) < M.apretar) return {
      t: `b`,
      i: n
    };
  for (let n = 4; n < t.ejes.length; n++)
    for (let r of [1, -1]) {
      let i = {
        t: `e`,
        i: n,
        s: r
      };
      if (N(t, i) >= M.apretar && (e ? N(e, i) : 0) < M.apretar) return i
    }
  return null
}

function ot(e, t) {
  if (t.botones.some((t, n) => n !== E.GUIA && t >= M.apretar && (e?.botones[n] ?? 0) < M.apretar)) return !0;
  let n = (e, t) => Math.hypot(e?.ejes[t] ?? 0, e?.ejes[t + 1] ?? 0) > .5;
  return [0, 2].some(r => n(t, r) && !n(e, r))
}

function st(e) {
  return !/xbox|xinput/i.test(e) && /054c|playstation|dualshock|dualsense|sony|wireless controller/i.test(e) ? `ps` : `xbox`
}
var ct = {
  xbox: [`A`, `B`, `X`, `Y`, `LB`, `RB`, `LT`, `RT`, `VIEW`, `MENU`, `LS`, `RS`, `↑`, `↓`, `←`, `→`],
  ps: [`✕`, `○`, `□`, `△`, `L1`, `R1`, `L2`, `R2`, `SHARE`, `OPTIONS`, `L3`, `R3`, `↑`, `↓`, `←`, `→`]
};

function lt(e, t, n = `EJE`) {
  return e.t === `e` ? `${n} ${e.i}${e.s>0?`+`:`−`}` : ct[t][e.i] ?? `B${e.i}`
}

function ut(e, t, n) {
  let r = e === `mover` !== n;
  return ct[t][r ? E.L3 : E.R3] ?? ``
}

function dt(e) {
  return e && e.t === `b` && e.i <= E.Y ? e.i : null
}
var ft = `poketournament.mando`;

function P() {
  try {
    return typeof window > `u` ? void 0 : window.localStorage
  } catch {
    return
  }
}

function pt(e = P()) {
  try {
    let t = e?.getItem(ft);
    return t ? Qe(JSON.parse(t)) : A
  } catch {
    return A
  }
}

function mt(e, t = P()) {
  try {
    t?.setItem(ft, JSON.stringify(e))
  } catch {}
}
var ht = 250,
  gt = class {
    entorno;
    cfg;
    activo = null;
    tipoActual = `xbox`;
    anteriores = new Map;
    corriendo = !1;
    ultimaDeCombate = -1 / 0;
    capturando = !1;
    oyentes = {
      actividad: new Set,
      conexion: new Set,
      cuadro: new Set,
      config: new Set
    };
    constructor(e, t = pt()) {
      this.entorno = e, this.cfg = t, e.escuchar(`gamepadconnected`, () => this.alConectar()), e.escuchar(`gamepaddisconnected`, () => this.alDesconectar()), this.conectados().length > 0 && this.arrancar()
    }
    config() {
      return this.cfg
    }
    get tipo() {
      return this.tipoActual
    }
    get hayMando() {
      return this.conectados().length > 0
    }
    ponerConfig(e) {
      this.cfg = e, mt(e);
      for (let e of [...this.oyentes.config]) e()
    }
    alActividad(e) {
      return this.escucha(this.oyentes.actividad, e)
    }
    alConexion(e) {
      return this.escucha(this.oyentes.conexion, e)
    }
    alCuadro(e) {
      return this.escucha(this.oyentes.cuadro, e)
    }
    alCambiarConfig(e) {
      return this.escucha(this.oyentes.config, e)
    }
    padActivo() {
      if (this.activo === null) return null;
      try {
        let e = this.entorno.getGamepads()[this.activo];
        return e?.connected ? e : null
      } catch {
        return null
      }
    }
    get nombre() {
      return this.padActivo()?.id ?? ``
    }
    leer() {
      let e = this.padActivo();
      return e ? et(e) : null
    }
    leerParaCombate() {
      return this.ultimaDeCombate = this.entorno.ahora(), this.capturando ? null : this.leer()
    }
    combateTieneElMando() {
      return this.entorno.ahora() - this.ultimaDeCombate < ht
    }
    sondear() {
      let e = this.conectados();
      for (let t of e) {
        let e = et(t);
        ot(this.anteriores.get(t.index) ?? null, e) && this.usar(t, !0)
      }
      this.activo === null && e[0] && this.usar(e[0], !1);
      let t = this.activo === null ? null : this.anteriores.get(this.activo) ?? null;
      this.anteriores = new Map(e.map(e => [e.index, et(e)]));
      let n = this.activo === null ? null : this.anteriores.get(this.activo) ?? null;
      for (let e of [...this.oyentes.cuadro]) try {
        e(n, t)
      } catch (e) {
        window.PR_CONSOLA.error(`pantallaMando`, null, e)
      }
    }
    usar(e, t) {
      let n = e.index !== this.activo;
      if (this.activo = e.index, this.tipoActual = st(e.id), n)
        for (let e of [...this.oyentes.config]) e();
      if (t)
        for (let e of [...this.oyentes.actividad]) e()
    }
    conectados() {
      try {
        return this.entorno.getGamepads().filter(e => e !== null && e.connected)
      } catch {
        return []
      }
    }
    arrancar() {
      if (this.corriendo) return;
      this.corriendo = !0;
      let e = () => {
        if (this.hayMando) try {
          this.sondear()
        } finally {
          this.entorno.pedirCuadro(e)
        } else {
          this.corriendo = !1, this.activo = null, this.anteriores = new Map;
          for (let e of [...this.oyentes.cuadro]) e(null, null)
        }
      };
      this.entorno.pedirCuadro(e)
    }
    alConectar() {
      this.arrancar();
      for (let e of [...this.oyentes.conexion]) e({
        tipo: `conectado`,
        cuantos: this.conectados().length
      })
    }
    alDesconectar() {
      let e = this.conectados();
      this.activo !== null && !e.some(e => e.index === this.activo) && (this.activo = e[0]?.index ?? null);
      for (let t of [...this.oyentes.conexion]) t({
        tipo: `desconectado`,
        cuantos: e.length
      })
    }
    escucha(e, t) {
      return e.add(t), () => e.delete(t)
    }
  },
  F = null;

function I() {
  return F || (typeof window > `u` || typeof navigator > `u` || typeof navigator.getGamepads != `function` ? null : (F = new gt({
    getGamepads: () => navigator.getGamepads(),
    ahora: () => performance.now(),
    pedirCuadro: e => void requestAnimationFrame(e),
    escuchar: (e, t) => window.addEventListener(e, t)
  }), F))
}
var _t = {
  ENTER: `confirmar`,
  ESC: `volver`,
  SHIFT: `esquivar`,
  TAB: `sacar`
};

function vt(e) {
  return _t[e.toUpperCase()] ?? null
}

function yt(e, t, n, r = `EJE`) {
  if (e === `mover` || e === `apuntar`) return ut(e, n, t.sticksCruzados);
  let i = t.mapeo[e][0];
  return i ? lt(i, n, r) : ``
}

function bt(e) {
  let t = I();
  return yt(e, t?.config() ?? A, t?.tipo ?? `xbox`, Ie().eje)
}

function xt(e) {
  return e === `mover` || e === `apuntar` || ze.includes(e ?? ``)
}

function St(e, t) {
  e.dataset.accionMando = t;
  let n = e.querySelector(`:scope > .rotulo-mando`);
  n || (n = document.createElement(`span`), n.className = `rotulo-mando`, n.setAttribute(`aria-hidden`, `true`), e.append(n)), n.dataset.mando = bt(t);
  let r = I(),
    i = t === `mover` || t === `apuntar` ? null : dt((r?.config() ?? A).mapeo[t][0]);
  i === null ? delete e.dataset.cara : e.dataset.cara = String(i)
}

function Ct(e = document) {
  for (let t of e.querySelectorAll(`[data-accion-mando]`)) {
    let e = t.dataset.accionMando;
    xt(e) && St(t, e)
  }
}
var wt = `.con-tecla[data-forma]`,
  L = [`1`, `2`];

function Tt(e) {
  if (!e(null)) return null;
  for (let t of L)
    if (!e(t)) return t;
  return L[L.length - 1] ?? null
}

function Et(e, t) {
  let n = t => {
    t ? e.dataset.encaje = t : delete e.dataset.encaje
  };
  n(Tt(e => (n(e), t.scrollWidth > t.clientWidth + .5)))
}

// Fits each keyed button's text (smaller steps if it does not fit). Done again only when something that changes the
// room changes: the text, the width, touch mode or gamepad mode (the key shown is ENTER or A, of different widths)
function Dt(e) {
  let t = e instanceof HTMLElement && e.matches(wt) ? [e] : [],
    h = document.documentElement.classList,
    n = `${h.contains(`modo-tactil`)}|${h.contains(`modo-mando`)}`;
  for (let r of [...t, ...e.querySelectorAll(wt)]) {
    let e = r.querySelector(`:scope > .texto-btn`);
    if (!e) continue;
    let t = `${e.textContent}|${r.offsetWidth}|${n}|${document.fonts.status}`;
    r.dataset.encajeHecho !== t && (Et(r, e), r.dataset.encajeHecho = t)
  }
}

// How far in a side starts on row t of n. Sides: / and \ (slanted, whole or only some px: /12), < (a point), | (straight)
function Ot(e, t, n) {
  let r = e[0],
    i = e.length > 1 ? Math.min(n, Number(e.slice(1)) || n) : n;
  return r === `<` ? Math.floor(Math.abs(2 * t - n + 1) / 2) : r === `/` ? t < i ? Math.floor((i - 1 - t) / 2) : 0 : r === `\\` && t >= n - i ? Math.floor((t - (n - i)) / 2) : 0
}

function kt(e, t, n, r, i = 0) {
  let a = ({ "/": `\\`, "\\": `/`, ">": `<` }[r[0]] ?? `|`) + r.slice(1),
    o = [];
  for (let r = i; r < t - i; r++) o.push([r, i + Ot(n, r, t), e - i - Ot(a, r, t)]);
  let s = o.flatMap(([e, t]) => [
      [t, e],
      [t, e + 1]
    ]),
    c = [...o].reverse().flatMap(([e, , t]) => [
      [t, e + 1],
      [t, e]
    ]);
  return [...s, ...c]
}

function At(e) {
  return Math.floor((e - 1) / 2)
}
var jt = e => `polygon(${e.map(([e,t])=>`${e}px ${t}px`).join(`,`)})`,
  R = e => `M${e.map(([e,t])=>`${e} ${t}`).join(` L`)} Z`;


// Shapes already computed by size and form: many buttons share the same ones
var zFormas = new Map;

function z(e) {
  Dt(e);
  let t = e instanceof HTMLElement && e.dataset.forma !== void 0 ? [e] : [];
  // First all the sizes are read and then written: alternating reads and writes forces
  // the page to be recalculated once per element
  let L = [...t, ...e.querySelectorAll(`[data-forma]`)].map(n => [n, n.offsetWidth, n.offsetHeight]);
  for (let [n, e, t] of L) {
    let r = `${e}x${t}:${n.dataset.forma}`;
    if (n.dataset.formaHecha === r) continue;
    if (e > 0 && t > 0) {
      let c = zFormas.get(r);
      if (!c) {
        let [i = `|`, a = `|`] = (n.dataset.forma ?? ``).split(` `),
          [A, O, S] = [0, 1, 2].map(x => kt(e, t, i, a, x));
        c = {
          clip: jt(A),
          ext: `path(evenodd, "${R(A)} ${R(O)}")`,
          int: `path(evenodd, "${R(O)} ${R(S)}")`
        }, zFormas.size > 3e3 && zFormas.clear(), zFormas.set(r, c)
      }
      n.style.clipPath = c.clip, n.style.setProperty(`--anillo-ext`, c.ext), n.style.setProperty(`--anillo-int`, c.int)
    }
    n.dataset.formaHecha = r
  }
}

// A key chip is hidden while its main button is disabled, so it was shaped with no size: when code enables the
// button again, its shapes are made again
new MutationObserver(e => {
  for (let t of e) {
    let n = t.target;
    n.isConnected && !n.disabled && n.getAttribute(`aria-disabled`) !== `true` && n.querySelector(`[data-forma]`) && z(n)
  }
}).observe(document.documentElement, {
  subtree: !0,
  attributes: !0,
  attributeFilter: [`disabled`, `aria-disabled`]
});

function B(e, t = {}, ...n) {
  let r = document.createElement(e);
  for (let [e, n] of Object.entries(t)) n !== void 0 && (e === `class` ? r.className = n : r.setAttribute(e, n));
  for (let e of n.flat()) e != null && e !== !1 && r.append(e);
  return r
}
var V = e => ie(e).toUpperCase();

// Key label. e: an interface action of ui-keys.js ("volver", "hub.ruta"; shows its real key and follows a change)
// or the text to show (combat keys)
function H(e, t = ``, n) {
  let r = window.__PR_KEYS;
  if (r?.existe(e)) {
    let i = H(r.rotulo(e), t, r.mando(e) ?? null);
    return i.dataset.tecla = e, i
  }
  n === void 0 && (n = vt(e));
  return n ? U(B(`span`, {
    class: `kbd ${t}`.trim(),
    "data-forma": `/8 /8`
  }), e, n) : B(`span`, {
    class: `kbd ${t}`.trim(),
    "data-forma": `/8 /8`
  }, e)
}

function U(e, t, n) {
  return n ? (e.append(B(`span`, {
    class: `rotulo-tecla`
  }, t)), St(e, n), e) : (e.append(t), e)
}

function Nt(e) {
  return B(`span`, {
    class: `chip-tipo`,
    "data-tipo": e,
    "data-forma": `/ /`
  }, V(e))
}
var Pt = {
    get quemadura() {
      return T().estados.quemadura
    },
    get gmax() {
      return T().estados.gmax
    },
    get veneno() {
      return T().estados.veneno
    },
    get venenoGrave() {
      return T().estados.venenoGrave
    },
    get paralisis() {
      return T().estados.paralisis
    },
    get sueno() {
      return T().estados.sueno
    },
    get congelado() {
      return T().estados.congelado
    },
    get confusion() {
      return T().estados.confusion
    },
    get atadura() {
      return T().estados.atadura
    },
    get aturdido() {
      return T().estados.aturdido
    },
    get ceguera() {
      return T().estados.ceguera
    },
    get bloqueo() {
      return T().estados.bloqueo
    },
    get enamorado() {
      return T().estados.enamorado
    },
    get lento() {
      return T().estados.lento
    },
    get furia() {
      return T().estados.furia
    },
    get foco() {
      return T().estados.foco
    },
    get revelado() {
      return T().estados.revelado
    },
    get invisible() {
      return T().estados.invisible
    }
  },
  Ft = [`...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `.X..X..X.`, `.X..X..X.`, `.XXXXXXX.`, `..XXXXX..`, `..X.X.X..`, `.........`],
  It = {
    quemadura: [`....X....`, `...XX....`, `...XXX...`, `..XXXX.X.`, `.XXXXXXX.`, `.XXX.XXX.`, `XXX...XXX`, `XXX...XXX`, `.XXXXXXX.`],
    // G-Max: a star
    gmax: [`....X....`, `....X....`, `...XXX...`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `..XX.XX..`, `.XX...XX.`, `.X.....X.`],
    veneno: Ft,
    venenoGrave: Ft,
    paralisis: [`....XXX..`, `...XXX...`, `..XXX....`, `.XXXXXXX.`, `....XXX..`, `...XXX...`, `..XXX....`, `.XX......`, `X........`],
    sueno: [`XXXXX....`, `...X.....`, `..X......`, `.X.......`, `XXXXXXXX.`, `.....XXXX`, `......X..`, `.....X...`, `....XXXX.`],
    congelado: [`....X....`, `.X..X..X.`, `..X.X.X..`, `...XXX...`, `XXXXXXXXX`, `...XXX...`, `..X.X.X..`, `.X..X..X.`, `....X....`],
    confusion: [`..XXXXX..`, `.X.....X.`, `X..XXX..X`, `X.X...X.X`, `X.X.X.X.X`, `X.X..XX.X`, `X..X....X`, `.X..XXXX.`, `..X......`],
    atadura: [`X...X...X`, `.X..X..X.`, `..XXXXX..`, `.XX.X.XX.`, `XXXXXXXXX`, `.XX.X.XX.`, `..XXXXX..`, `.X..X..X.`, `X...X...X`],
    aturdido: [`....X....`, `.X..X..X.`, `..X...X..`, `.........`, `XX.....XX`, `.........`, `..X...X..`, `.X..X..X.`, `....X....`],
    ceguera: [`X........`, `.XXXXXX..`, `.XX....X.`, `X..XXX..X`, `X..XXX..X`, `.X....XX.`, `..XXXXXX.`, `........X`, `.........`],
    bloqueo: [`XXX......`, `X.X......`, `XXXXX....`, `..X.X....`, `..XXXXX..`, `....X.X..`, `....XXXXX`, `......X.X`, `......XXX`],
    enamorado: [`.........`, `.XX...XX.`, `XXXX.XXXX`, `XXXXXXXXX`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `...XXX...`, `....X....`],
    lento: [`.X.X.X...`, `.........`, `..XXXX...`, `.XXXXXX..`, `.XXXXXX..`, `..XXXXX..`, `...XXXX..`, `...XXX...`, `.........`],
    furia: [`.........`, `.XXXXXX..`, `XX.X.X.X.`, `XXXXXXXX.`, `XXXXXXXX.`, `X.XXXXXX.`, `.XXXXXX..`, `..XXXXX..`, `..XXXXX..`],
    foco: [`....X....`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `...XXX...`, `...XXX...`, `...XXX...`, `.........`],
    revelado: [`.........`, `..XXXXX..`, `.X.....X.`, `X..XXX..X`, `X..XXX..X`, `.X.....X.`, `..XXXXX..`, `.........`, `.........`],
    invisible: [`..XXXXX..`, `.XXXXXXX.`, `XX..X..XX`, `XX..X..XX`, `XXXXXXXXX`, `XXXXXXXXX`, `XXXXXXXXX`, `XX.XXX.XX`, `X...X...X`]
  };

function Lt(e) {
  return B(`span`, {
    class: `estado`,
    "data-estado": e,
    "data-forma": `/ /`
  }, W(It[e], {
    X: `currentColor`
  }, 1, `icono`), Pt[e])
}

function Rt(e) {
  return `${e.txt} ${e.n>0?`+`:`−`}${Math.abs(e.n)}`
}

function zt(e) {
  return e.filter(e => e.n !== 0).map(e => B(`span`, {
    class: `etapa ${e.n>0?`sube`:`baja`}`
  }, Rt(e)))
}
var Bt = `http://www.w3.org/2000/svg`;

function W(e, t, n = 1, r = ``) {
  let i = e.length,
    a = e[0]?.length ?? 0,
    o = document.createElementNS(Bt, `svg`);
  o.setAttribute(`width`, String(a * n)), o.setAttribute(`height`, String(i * n)), o.setAttribute(`viewBox`, `0 0 ${a} ${i}`), o.setAttribute(`shape-rendering`, `crispEdges`), e.forEach((e, n) => {
    [...e].forEach((e, r) => {
      let i = t[e];
      if (e === `.` || !i) return;
      let a = document.createElementNS(Bt, `rect`);
      a.setAttribute(`x`, String(r)), a.setAttribute(`y`, String(n)), a.setAttribute(`width`, `1`), a.setAttribute(`height`, `1`), a.setAttribute(`fill`, i), o.append(a)
    })
  });
  let s = B(`span`, {
    class: `px ${r}`.trim()
  });
  return s.append(o), s
}
var Vt = [`....XXXX....`, `..XXRRRRXX..`, `.XRRRRRRHRX.`, `.XRRRRRRRHX.`, `XRRRRXXRRRRX`, `XXXXXWWXXXXX`, `XXXXXWWXXXXX`, `XWWWWXXWWWWX`, `.XWWWWWWWWX.`, `.XWWWWWWWWX.`, `..XXWWWWXX..`, `....XXXX....`],
  Ht = [`..XXX..`, `.XRRHX.`, `XRRRRRX`, `XXXWXXX`, `XWWWWWX`, `.XWWWX.`, `..XXX..`],
  Ut = {
    X: `#0b0d12`,
    R: `#ff2d95`,
    H: `#ff9fcd`,
    W: `#f2f4f8`
  },
  Wt = {
    X: `#0b0d12`,
    R: `#3a3f4d`,
    H: `#4a5060`,
    W: `#5d6474`
  },
  Gt = {
    X: `#0b0d12`,
    R: `#e3350d`,
    H: `#ff8a6e`,
    W: `#f2f4f8`
  };

function Kt({
  ko: e = !1,
  activo: t = !1
} = {}, n = 1) {
  let r = B(`span`, {
    class: `bola${e?` ko`:``}${t?` activo`:``}`
  });
  return r.append(W(Vt, e ? Wt : Ut, n)), r
}

function Yt(e, t, n, r, i, a) {
  let o = B(`i`, {
    class: e
  });
  return o.style.left = `${t}px`, o.style.width = `${n}px`, o.style.height = `${r}px`, o.style.clipPath = jt(kt(n, r, i, a)), o
}

function Xt(e, t, n = 2, r = 10) {
  return r * e + (r - 1) * n + At(t)
}

function Zt(e, t, n, segs = 10) {
  let r = At(n),
    i = Xt(t, n, 2, segs),
    a = e ? [`\\`, `\\`] : [`/`, `/`],
    o = B(`div`, {
      class: `vida ${e?`rival`:`propio`}`
    });
  o.style.width = `${i}px`, o.style.height = `${n}px`;
  let s = Array.from({
      length: segs
    }, (s, c) => {
      let l = e ? i - (c + 1) * t - c * 2 - r : c * (t + 2),
        u = B(`span`, {
          class: `tramo`
        });
      return u.style.left = `${l}px`, u.style.width = `${t+r}px`, u.style.height = `${n}px`, u.append(Yt(`hueco`, 0, t + r, n, ...a)), o.append(u), {
        t: u,
        lleno: null,
        tick: null,
        wLleno: -1,
        wTick: -1
      }
    }),
    c = {
      valor: -1,
      espera: 0
    },
    l = ``,
    u = (i, o, s) => {
      if ((o === `lleno` ? i.wLleno : i.wTick) === s) return;
      (o === `lleno` ? i.lleno : i.tick)?.remove();
      let c = s > 0 ? Yt(o, e ? t - s : 0, s + r, n, ...a) : null;
      c && (o === `tick` && i.lleno ? i.t.insertBefore(c, i.lleno) : i.t.append(c)), o === `lleno` ? (i.lleno = c, i.wLleno = s) : (i.tick = c, i.wTick = s)
    };
  return {
    el: o,
    pintar(n, r) {
      c = c.valor < 0 ? {
        valor: n,
        espera: ue.espera
      } : oe(c, n, r);
      let i = se(n, !e);
      i !== l && (o.classList.remove(`media`, `baja`), i !== `normal` && o.classList.add(i), l = i);
      let a = ce(n, segs),
        ee = ce(c.valor, segs);
      s.forEach((e, n) => {
        let r = Math.round((a[n] ?? 0) * t),
          i = Math.round((ee[n] ?? 0) * t);
        u(e, `tick`, i > r ? i : 0), u(e, `lleno`, r)
      })
    }
  }
}

function Qt(e, t) {
  let n = B(`span`, {
    class: `mini`
  }, B(`i`, {}));
  return $t(n, e, t), n
}

function $t(e, t, n) {
  let r = e.firstElementChild;
  if (!r) return;
  let i = de(t, n);
  r.className = `t-${le(i)}`, r.style.width = `${Math.round(i*100)}%`
}

function G(e) {
  return T().segundos(window.PR_IDIOMA.decimal((Math.ceil(e*10)/10).toFixed(1)))
}

function en(e, t) {
  let n = B(`span`, {
    class: `velo`
  });
  n.style.height = `0%`;
  let r = B(`span`, {
      class: `cd-seg`,
      "data-forma": `/ /`
    }, B(`span`, {})),
    i = Array.from({
      length: (e.cargas ?? 1) > 1 ? e.cargas ?? 1 : 0
    }, () => B(`i`, {
      class: `punto lleno`
    })),
    a = B(`div`, {
      class: `hueco-mov${t?` sel`:``}${e.boosted?` boosted`:``}`,
      "data-tipo": e.tipo
    }, t ? U(B(`span`, {
      class: `pestana`,
      "data-forma": `/ /`
    }), e.tecla, e.accion) : null, B(`div`, {
      class: `mov`,
      "data-forma": `/ /`
    }, B(`div`, {
      class: `mov-in`
    }, t ? null : U(B(`span`, {
      class: `tecla-mov`
    }), e.tecla, e.accion), B(`span`, {
      class: `mov-txt`
    }, B(`b`, {}, e.nombre), t && e.special ? B(`small`, {
      class: `special`
    }, e.special) : null, B(`small`, {}, V(e.tipo))), i.length > 0 ? B(`span`, {
      class: `cargas`
    }, ...i) : null, n)), r);
  return {
    el: a,
    enfriar: nn(a, n, r),
    cargar: tn(i)
  }
}

function tn(e) {
  let t = e.length * 10;
  return n => {
    let r = Math.max(0, Math.min(e.length * 10, Math.floor(n * 10)));
    if (r === t) return !1;
    t = r;
    let i = Math.floor(r / 10);
    return e.forEach((e, t) => {
      e.classList.toggle(`lleno`, t < i);
      let n = t === i && r % 10 > 0;
      e.classList.toggle(`recarga`, n), n && e.style.setProperty(`--carga`, `${r%10*10}%`)
    }), !0
  }
}

function nn(e, t, n, r) {
  let i = ``,
    a = null;
  return (o, s) => {
    let c = o > 0 ? Math.min(1, o) : 0,
      l = c > 0 ? `${Math.round(c*100)}|${G(s)}` : `0`;
    return l !== i && (a !== c > 0 && (a = c > 0, r?.(a)), i = l, e.classList.toggle(`cd`, c > 0), t.style.height = `${Math.round(c*100)}%`, n.firstChild.textContent = c > 0 ? G(s) : ``, !0)
  }
}

function rn(e, k = 1) {
  let t = B(`span`, {
    class: `velo`
  });
  let pc = Array.from({
    length: k > 1 ? k : 0
  }, () => B(`i`, {
    class: `punto lleno`
  }));
  t.style.height = `0%`;
  let n = B(`span`, {
      class: `cd-seg`,
      "data-forma": `/ /`
    }, B(`span`, {})),
    r = B(`small`, {}, T().esquiva.lista),
    i = B(`div`, {
      class: `hueco-mov esquiva`
    }, B(`div`, {
      class: `mov`,
      "data-forma": `/ /`
    }, B(`div`, {
      class: `mov-in`
    }, H(e, `cian`, `esquivar`), B(`span`, {
      class: `mov-txt`
    }, B(`b`, {}, T().esquiva.nombre), r), pc.length > 0 ? B(`span`, {
      class: `cargas`
    }, ...pc) : null, t)), n);
  return {
    el: i,
    enfriar: nn(i, t, n, e => {
      r.textContent = e ? `` : T().esquiva.lista
    }),
    cargar: pc.length > 0 ? tn(pc) : () => !1
  }
}
var an = {
  primario: `btn-principal`,
  secundario: `btn`,
  peligro: `btn peligro`,
  fantasma: `btn fantasma`
};

function on(e = {}) {
  return [an[e.rol ?? `secundario`], e.chico ? `chico` : ``, e.grande && !e.chico ? `grande` : ``, e.tecla ? `con-tecla` : ``, e.clase ?? ``].filter(Boolean).join(` `)
}

function K(e, t, n = {}) {
  let r = n.rol === `fantasma` ? void 0 : `/ /`,
    i = n.tecla ? [B(`span`, {
      class: `texto-btn`
    }, e), H(n.tecla)] : [e],
    a = B(`button`, {
      class: on(n),
      type: `button`,
      "data-forma": r,
      "aria-label": n.etiqueta
    }, ...i);
  return a.addEventListener(`click`, t), a
}

function sn(e, t, n = ``) {
  return K(e, t, {
    rol: `primario`,
    clase: n
  })
}

function cn(e, t, n = ``) {
  return K(e, t, {
    rol: `secundario`,
    clase: n
  })
}
var ln = 0;

function un(e, t = null, n = !1) {
  let r = `motivo-${++ln}`,
    i = B(`span`, {
      class: `motivo`,
      id: r
    }),
    a = B(`span`, {
      class: `con-motivo${n?` abajo`:``}`
    }, e, i);
  e.addEventListener(`click`, t => {
    e.getAttribute(`aria-disabled`) === `true` && (t.stopImmediatePropagation(), t.preventDefault())
  }, {
    capture: !0
  });
  let o = t => {
    i.textContent = t ?? ``, t === null ? (e.removeAttribute(`aria-disabled`), e.removeAttribute(`aria-describedby`)) : (e.setAttribute(`aria-disabled`, `true`), e.setAttribute(`aria-describedby`, r))
  };
  return o(t), {
    el: a,
    boton: e,
    motivo: o
  }
}

function dn(e, t, n, r = !1) {
  let i = B(`span`, {
      class: `segmentos`,
      role: `radiogroup`
    }),
    a = t => {
      i.replaceChildren(...e.map((e, k) => {
        let o = B(`button`, {
          class: `seg${e.valor===t?` sel`:``}${r?` rival`:``}`,
          type: `button`,
          role: `radio`,
          "aria-checked": String(e.valor === t),
          "data-forma": `/ /`
        }, e.texto);
        return o.addEventListener(`click`, () => {
          // The repaint takes away the focus: back to the chosen button (gamepad)
          let f = document.activeElement === o;
          n(e.valor), a(e.valor), z(i), f && i.children[k]?.focus({
            preventScroll: !0
          })
        }), o
      }))
    };
  return a(t), i
}
var fn = window.PR_IDIOMA.dicc("ui"),
  q = {
    toleranciaAbajo: .04,
    toleranciaArriba: .02,
    topeFisico: 4
  };

function pn(e, t, n) {
  return Math.min(e * n / f.width, t * n / f.height)
}

function mn(e, t, n, r) {
  let i = n > 0 && Number.isFinite(n) ? n : 1,
    a = pn(e, t, i),
    o = e => ({
      fisica: e,
      css: e / i,
      entera: !0
    });
  if (!(a > 1)) return o(1);
  if (r === `exacto`) return o(Math.floor(a));
  let s = Math.floor(a);
  if (a - s <= s * q.toleranciaAbajo) return o(s);
  let c = s + 1;
  return c - a <= c * q.toleranciaArriba ? o(c) : s >= q.topeFisico ? {
    fisica: s,
    css: a / i,
    entera: !1
  } : {
    fisica: c,
    css: a / i,
    entera: !1
  }
}
var hn = null;

function gn(e, t) {
  hn = {
    modo: e,
    escala: t
  }
}

function _n() {
  return hn
}
var vn = `poketournament.pixelExacto`;

function yn() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function bn() {
  try {
    return yn()?.getItem(`poketournament.pixelExacto`) === `1` ? `exacto` : `maximo`
  } catch {
    return `maximo`
  }
}

function xn(e) {
  try {
    yn()?.setItem(vn, e ? `1` : `0`)
  } catch {}
  Sn = e ? `exacto` : `maximo`, wn()
}
var Sn = null;

function Cn() {
  return Sn ?? bn()
}

function wn() {
  window.dispatchEvent(new Event(`resize`))
}

function Tn() {
  return document.fullscreenEnabled === !0 && typeof document.documentElement.requestFullscreen == `function`
}

function J() {
  return document.fullscreenElement !== null && document.fullscreenElement !== void 0
}

function En() {
  if (Tn()) {
    if (J()) return void document.exitFullscreen().catch(() => void 0);
    document.documentElement.requestFullscreen({
      navigationUI: `hide`
    }).then(Dn).catch(() => void 0)
  }
}

// FULLSCREEN key (ui-keys.js). The exe has its own (desktop.js, the window's full screen); in the browser its F11 is
// left alone: it already switches the browser's full screen
addEventListener(`keydown`, e => {
  let t = window.__PR_KEYS;
  if (window.__PR_ESCRITORIO || e.repeat || !t?.es(e, `global.pantallaCompleta`) || t.escribiendo(e) || e.key === `F11`) return;
  e.preventDefault(), En()
}, !0);

function Dn() {
  if (!window.matchMedia(`(pointer: coarse)`).matches) return;
  let e = screen.orientation;
  typeof e?.lock == `function` && e.lock(`landscape`).catch(() => void 0)
}
var On = {
    get entrar() {
      return T().pantalla.arenaEntrar
    },
    get salir() {
      return T().pantalla.arenaSalir
    }
  },
  kn = {
    get entrar() {
      return T().pantalla.entrar
    },
    get salir() {
      return T().pantalla.salir
    }
  };

function An(e, t = kn) {
  let n = () => J() ? t.salir : t.entrar,
    r = e(n(), () => {
      En(), r.blur()
    });
  Tn() || (r.style.display = `none`);
  let i = () => {
    r.isConnected ? (r.textContent = n(), r.dataset.forma && r.parentElement && z(r.parentElement)) : (document.removeEventListener(`fullscreenchange`, i), a())
  };
  document.addEventListener(`fullscreenchange`, i);
  let a = ne(i);
  return r
}
// FULL SCREEN as a YES / NO switch (Settings): «hacer(on, cambiar)» builds it; when the screen changes it is made
// again with the new value. Hidden where full screen is not available
function PRpantallaSiNo(hacer) {
  let e = () => {
      let t = hacer(J(), t => {
        t !== J() && En()
      });
      return Tn() || (t.style.display = `none`), t
    },
    t = e(),
    n = () => {
      if (!t.isConnected) return void document.removeEventListener(`fullscreenchange`, n);
      let r = e();
      t.replaceWith(r), t = r, r.parentElement && z(r.parentElement)
    };
  return document.addEventListener(`fullscreenchange`, n), t
}
typeof document < `u` && document.addEventListener(`fullscreenchange`, wn);

function jn() {
  return mn(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1, Cn())
}

function Mn(e, t) {
  return t > e * (1 + q.toleranciaArriba) + .5 ? 0 : Math.round((e - t) / 2)
}

function Nn(e) {
  let t = jn().css,
    n = Mn(window.innerWidth, f.width * t),
    r = Mn(window.innerHeight, f.height * t),
    // The leftover black bars (game px) on screens that are not 16:9: the screen shows that much more of what it draws
    // past its edges (index.css .escenario). Pixel exact: none
    x = Cn() === `exacto` ? 0 : Math.max(0, Math.ceil((window.innerWidth / t - f.width) / 2)),
    y = Cn() === `exacto` ? 0 : Math.max(0, Math.ceil((window.innerHeight / t - f.height) / 2));
  return e.style.setProperty(`--visual-margin`, `${Math.max(x, y)}px`), e.style.setProperty(`--visual-margin-x`, `${x}px`), e.style.setProperty(`--visual-margin-y`, `${y}px`), e.style.transform = `translate(${n}px, ${r}px) scale(${t})`, t
}

function Pn(e, t) {
  let n = t.getBoundingClientRect(),
    r = e.offsetParent?.getBoundingClientRect() ?? {
      left: 0,
      top: 0
    },
    m = t.__visualMargin;
  // The fight canvas may be wider than the game by a visual margin (canvas-scale.js): align to the game area inside it
  m && (n = { left: n.left + m.x, top: n.top + m.y, width: n.width - 2 * m.x });
  let i = n.width / f.width,
    // The same margin in game px, for what reaches the canvas edges (index.css: .escenario, .velo-cuadro)
    x = m ? Math.ceil(m.x / i) : 0,
    y = m ? Math.ceil(m.y / i) : 0;
  e.style.setProperty(`--visual-margin`, `${Math.max(x, y)}px`), e.style.setProperty(`--visual-margin-x`, `${x}px`), e.style.setProperty(`--visual-margin-y`, `${y}px`);
  e.style.transform = `translate(${Math.round(n.left-r.left)}px, ${Math.round(n.top-r.top)}px) scale(${i})`
}
var Y = window.PR_IDIOMA.dicc("friends"),
  X = window.PR_IDIOMA.dicc("onlineRoom");

var Bn = new Set([`sinCuenta`, `sesionVencida`, `cuentasNoDisponibles`, `sinApodo`, `apodoTomado`, `apodoInvalido`, `cambioDeApodo`, `noEncontrado`, `limiteAmigos`, `limiteSolicitudes`, `demasiadasSolicitudes`, `loBloqueaste`, `amigoNoDisponible`, `limiteInvitaciones`]);

function Vn(e) {
  return e >= 3600 ? T().horas(Math.ceil(e/3600)) : e >= 60 ? T().minutos(Math.ceil(e/60)) : T().segundos(Math.max(1,Math.ceil(e)))
}






function Zn(t) {
  let n = t.trim().replace(/\s+/g, ` `).normalize(`NFC`);
  return n.length < 3 ? {
    ok: !1,
    error: Y().apodo.corto
  } : n.length > 16 ? {
    ok: !1,
    error: Y().apodo.largo
  } : e.safeParse(n).success ? {
    ok: !0,
    apodo: n
  } : {
    ok: !1,
    error: Y().apodo.caracteres
  }
}

var er = `https://pokemon-arena-servidor.fly.dev`;

function tr(e) {
  let t = e => {
    try {
      let t = new URL(e);
      return t.protocol === `https:` ? t.protocol = `wss:` : t.protocol === `http:` && (t.protocol = `ws:`), t.protocol !== `ws:` && t.protocol !== `wss:` ? null : t.toString().replace(/\/$/, ``)
    } catch {
      return null
    }
  };
  return t(e.VITE_SERVIDOR_URL?.trim() || e.defecto) ?? t(e.defecto) ?? e.defecto
}


var ir = new Set([`version`, `malformado`, `flood`, `echado`, `inactivo`, `limiteConexiones`, `reanudacion`, `reemplazado`, `token`]);

function ar(e) {
  let t = e.trim().replace(/\s+/g, ` `);
  return t.length < 3 ? {
    ok: !1,
    error: X().apodoCorto
  } : t.length > 16 ? {
    ok: !1,
    error: X().apodoLargo
  } : s.safeParse(t).success ? {
    ok: !0,
    apodo: t
  } : {
    ok: !1,
    error: X().apodoLetras
  }
}



var 
  lr = new Set([`cuenta`, `amigos`, `presencia`, `invitacion`, `hecho`, `cuentaBorrada`]),
  ur = new Set([`social`, `ya lo invitaste`, `sin sala`, `ya está en tu sala`, `ese código es el tuyo`, `sal de la sala para cambiar el apodo`]);





var 
  
  
  br = {
    rombo: [`....X....`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `...XXX...`, `....X....`],
    destello: [`....X....`, `....X....`, `...XXX...`, `..XXXXX..`, `XXXXXXXXX`, `..XXXXX..`, `...XXX...`, `....X....`, `....X....`],
    moneda: [`..XXXXX..`, `.XX...XX.`, `XX..X..XX`, `X..XXX..X`, `X..XX...X`, `X...XX..X`, `XX.XXX.XX`, `.XX.X.XX.`, `..XXXXX..`],
    mision: [`XXXXXXXXX`, `X.......X`, `X...X...X`, `X..XXX..X`, `X...X...X`, `X...X...X`, `X.......X`, `X...X...X`, `XXXXXXXXX`],
    estrella: [`....X....`, `...XXX...`, `...XXX...`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `..XXXXX..`, `.XX...XX.`, `.X.....X.`],
    calavera: [`..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `X..XXX..X`, `X..XXX..X`, `XXXX.XXXX`, `.XXXXXXX.`, `..X.X.X..`, `..XXXXX..`],
    mas: [`...XXX...`, `...XXX...`, `...XXX...`, `XXXXXXXXX`, `XXXXXXXXX`, `XXXXXXXXX`, `...XXX...`, `...XXX...`, `...XXX...`],
    persona: [`...XXX...`, `..XXXXX..`, `..XXXXX..`, `...XXX...`, `.........`, `.XXXXXXX.`, `XXXXXXXXX`, `XXXXXXXXX`, `XXXXXXXXX`],
    red: [`XX.....XX`, `.XX...XX.`, `..XX.XX..`, `...XXX...`, `....X....`, `.........`, `....X....`, `...XXX...`, `....X....`],
    engranaje: [`.....XX.....`, `.XX..XX..XX.`, `.XXXXXXXXXX.`, `..XXXXXXXX..`, `..XXX..XXX..`, `XXXX....XXXX`, `XXXX....XXXX`, `..XXX..XXX..`, `..XXXXXXXX..`, `.XXXXXXXXXX.`, `.XX..XX..XX.`, `.....XX.....`],
    muneco: [`...XXX...`, `..XXXXX..`, `...XXX...`, `XXXXXXXXX`, `X..XXX..X`, `...XXX...`, `....X....`, `....X....`, `..XXXXX..`],
    matraz: [`..XXXXX..`, `...XXX...`, `...XXX...`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `XXXXXXXXX`, `.XXXXXXX.`],
    caramelo: [`.........`, `w.......w`, `ww.ddd.ww`, `wwdlbbdww`, `.wdlbbdw.`, `.wdbbbdw.`, `wwdbbbdww`, `ww.ddd.ww`, `w.......w`],
    medalla: [`XX.....XX`, `.XX...XX.`, `..XX.XX..`, `...XXX...`, `..XXXXX..`, `.XXX.XXX.`, `.XX...XX.`, `.XXX.XXX.`, `..XXXXX..`],
    boleto: [`.........`, `XXXXXXXXX`, `XX.XXXXXX`, `.XXXXXXX.`, `.X.XXXXX.`, `XXXXXXXXX`, `XX.XXXXXX`, `XXXXXXXXX`, `.........`],
    // Chat ACTIONS (friends-screen.js): HOST GAME, SEND GIFT, REMOVE FRIEND, BLOCK, ADD TO FRIENDS, UNBLOCK
    monitor: [`XXXXXXXXX`, `X.......X`, `X.......X`, `X.......X`, `X.......X`, `XXXXXXXXX`, `....X....`, `...XXX...`, `.XXXXXXX.`],
    regalo: [`.XX...XX.`, `X..XXX..X`, `XXXXXXXXX`, `XXXX.XXXX`, `.........`, `.XXX.XXX.`, `.XXX.XXX.`, `.XXX.XXX.`, `.XXX.XXX.`],
    basura: [`...XXX...`, `XXXXXXXXX`, `.........`, `.XXXXXXX.`, `.X.X.X.X.`, `.X.X.X.X.`, `.X.X.X.X.`, `.X.X.X.X.`, `.XXXXXXX.`],
    prohibido: [`..XXXXX..`, `.XX....X.`, `X.XX....X`, `X..XX...X`, `X...XX..X`, `X....XX.X`, `X.....XXX`, `.X.....X.`, `..XXXXX..`],
    manos: [`.........`, `XX.....XX`, `XXXX.XXXX`, `.XXXXXXX.`, `..XXXXX..`, `..X.X.X..`, `...X.X...`, `.........`, `.........`],
    candadoAbierto: [`..XXXXX..`, `.XX...XX.`, `.X.....X.`, `.X.......`, `XXXXXXXXX`, `XXXX.XXXX`, `XXX...XXX`, `XXXX.XXXX`, `XXXXXXXXX`],
    candado: [`..XXXXX..`, `.XX...XX.`, `.X.....X.`, `.X.....X.`, `XXXXXXXXX`, `XXXX.XXXX`, `XXX...XXX`, `XXXX.XXXX`, `XXXXXXXXX`],
    flecha: [`..X......`, `..XX.....`, `..XXX....`, `..XXXX...`, `..XXXXX..`, `..XXXX...`, `..XXX....`, `..XX.....`, `..X......`],
    tilde: [`.........`, `........X`, `.......XX`, `......XX.`, `X....XX..`, `XX..XX...`, `.XXXX....`, `..XX.....`, `.........`],
    shiny: [`....l....`, `...lbb...`, `...bbd...`, `llbbbbbdd`, `.bbbbbbd.`, `..bbbbd..`, `..bbbdd..`, `.bd...dd.`, `.d.....d.`],
    // The same star, only its edge: a shiny turned off in the Pokédex
    shinyContorno: [`....X....`, `...X.X...`, `...X.X...`, `XXX...XXX`, `.X.....X.`, `..X...X..`, `..XXXXX..`, `.XX...XX.`, `.X.....X.`]
  },
  xr = {
    caramelo: {
      w: `#d8e8ff`,
      d: `#2c4f9e`,
      b: `#6f9cf0`,
      l: `#ffffff`
    },
    shinyContorno: {
      X: `#8a93a6`
    },
    shiny: {
      l: `#d6ecff`,
      b: `#3f8cff`,
      d: `#1c49b8`
    }
  };

function Sr(e, t = 3) {
  return W(br[e], xr[e] ?? {
    X: `currentColor`
  }, t, `icono`)
}
// Each language's donation page is in src/languages/languages.json ("donar"); the rest use the international one
var wr = `https://ko-fi.com/ea192000`,
  Tr = e => window.PR_IDIOMA.datos(e)?.donar || wr,
  $ = {
    victoriasMinimas: 3,
    diasEntreTarjetas: 2,
    primeraMedalla: 1,
    topeDeVictorias: 1e6
  },
  Dr = {
    victorias: 0,
    ultimaTarjeta: null,
    noMostrarMas: !1,
    invito: !1,
    campeonVisto: !1
  };

function Or(e) {
  let t = e.etapa ?? 0;
  return e.historia && e.campeon ? {
    tipo: `campeon`
  } : e.historia && e.nueva && t > $.primeraMedalla ? {
    tipo: `medalla`,
    etapa: t
  } : {
    tipo: `victoria`
  }
}

function kr() {
  return !1
}
var Ar = e => ({
    ...e,
    victorias: Math.min(e.victorias + 1, $.topeDeVictorias)
  }),
  jr = (e, t, n) => ({
    ...e,
    ultimaTarjeta: n,
    campeonVisto: e.campeonVisto || t.tipo === `campeon`
  }),
  Mr = (e, t) => ({
    ...e,
    [t]: !0
  }),
  Nr = e => e === `sinConexion` || e === `sinRespuesta` || e === `cuentasNoDisponibles`,
  Pr = e => typeof e == `number` && Number.isFinite(e) && e >= 0 ? e : null;

function Fr(e) {
  if (!e) return Dr;
  let t;
  try {
    t = JSON.parse(e)
  } catch {
    return Dr
  }
  if (!t || typeof t != `object`) return Dr;
  let n = t,
    r = Pr(n.victorias);
  return {
    victorias: r === null ? 0 : Math.min(Math.floor(r), $.topeDeVictorias),
    ultimaTarjeta: Pr(n.ultimaTarjeta),
    noMostrarMas: n.noMostrarMas === !0,
    invito: n.invito === !0,
    campeonVisto: n.campeonVisto === !0
  }
}
var Ir = e => JSON.stringify(e),
  Lr = () => Fr(l(u.cafecito)),
  Rr = e => ee(u.cafecito, Ir(e(Lr()))),
  zr = () => Rr(Ar);

function Br(e) {
  let t = Lr(),
    n = Date.now();
  return kr(t, e, n) ? (ee(u.cafecito, Ir(jr(t, e, n))), !0) : !1
}
var Vr = e => Rr(t => Mr(t, e)),
  Hr = [16.7, 20, 33.4, 50],
  Ur = [1, 5, 10, 20],
  
  Gr = [`tarea`, `hoja`, `codigo`, `oculta`, `pausa`];

function Jr(e, t) {
  return e.globalPrivacyControl === !0 || e.doNotTrack === `1` || e.doNotTrack === `yes` || t?.doNotTrack === `1`
}




function Qr() {
  return Jr(navigator, window)
}

function $r() {
  return !1
}

var ti = null,
  ni = (() => {
    let e = new Uint8Array(8);
    return crypto.getRandomValues(e), Array.from(e, e => e.toString(16).padStart(2, `0`)).join(``)
  })(),
  ri = 0;

function ii() {
  return ni
}

function ai() {
  return ri = Math.min(1e4, ri + 1), {
    sesion: ni,
    n: ri
  }
}

function oi(e, t = ti) {
  try {
    let n = JSON.stringify(e);
    if (!t || !$r()) return !1;
    let r = new Blob([n], {
      type: `text/plain;charset=UTF-8`
    });
    return r.size > 8192 ? !1 : (typeof navigator.sendBeacon == `function` && navigator.sendBeacon(t, r) || fetch(t, {
      method: `POST`,
      body: n,
      keepalive: !0,
      mode: `no-cors`,
      credentials: `omit`,
      headers: {
        "content-type": `text/plain;charset=UTF-8`
      }
    }).catch(() => void 0), !0)
  } catch {
    return !1
  }
}
var si = [`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`];

function ci(e) {
  return si.map(t => ({
    txt: T().etapas[t],
    n: e.stageOf(t)
  })).filter(e => e.n !== 0)
}
export {
  PRpantallaSiNo,
  Zt as $, rt as At, jn as B, Pe as Bt, yt as Ct, tr as D, at as Dt, tt as Et, Vn as F, E as Ft, J as G, Me as Gt, On as H, T as Ht, Zn as I, He as It, gn as J, Cn as K, je as Kt, Ke as Lt, D as Mt, O as Nt, ar as O, dt as Ot, Be as Pt, Ht as Q, qe as Rt, bt as St, P as Tt, An as U, Pn as V, Fe as Vt, xn as W, w as Wt, fn as Y, Gt as Z, Or as _, H as _t, ai as a, un as at, z as bt, Hr as c, $t as dt, K as et, W as ft, Nr as g, en as gt, Br as h, rn as ht, oi as i, on as it, N as jt, it as kt, Ur as l, Lt as lt, zr as m, dn as mt, Qr as n, cn as nt, ii as o, B as ot, Vr as p, Kt as pt, _n as q, Ne as qt, Nt as rt, zt as st, ci as t, sn as tt, Gr as u, V as ut, Tr as v, G as vt, I as wt, er as x, Ct as xt, Sr as y, Qt as yt, Nn as z, Ie as zt
};
