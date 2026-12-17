import {
  L as e
} from "/js/engine/canvas-pool.js";
import "/js/game/public-version.js";
import {
  a as Ae,
  c as Me,
  i as Le,
  l as ze,
  q as He,
  u as Ge
} from "/js/game/hud-stages.js";
import {
  vt as ct
} from "/js/game/curves.js";
import {
  bt as Gt
} from "/js/game/index.js";


var Qo = new WeakMap;

function $o(e, t) {
  if (typeof e != `object` || !e) return null;
  let n = Qo.get(e);
  if (n) return n;
  let r = e,
    i = r[t];
  if (typeof i != `function`) return null;
  let a = {
    n: 0
  };
  return r[t] = function(...e) {
    return a.n++, i.apply(this, e)
  }, Qo.set(e, a), a
}

function es(e) {
  try {
    let t = e.name === `webgl`,
      n = t ? $o(e.shader, `_createProgramData`) : null,
      r = t ? $o(e.texture, `_initSource`) : null;
    return {
      shaders: n ? () => n.n : () => -1,
      texturas: r ? () => r.n : () => -1
    }
  } catch {
    return {
      shaders: () => -1,
      texturas: () => -1
    }
  }
}

function ts(e) {
  let t = t => Math.min(999, Number(t.exec(e)?.[1] ?? 0) || 0),
    n = `otro`,
    r = 0;
  /Edg(?:e|A|iOS)?\//.test(e) ? [n, r] = [`edge`, t(/Edg(?:e|A|iOS)?\/(\d+)/)] : /OPR\/|Opera/.test(e) ? [n, r] = [`opera`, t(/(?:OPR|Opera)\/(\d+)/)] : /Firefox\/|FxiOS\//.test(e) ? [n, r] = [`firefox`, t(/(?:Firefox|FxiOS)\/(\d+)/)] : /Chrome\/|CriOS\//.test(e) ? [n, r] = [`chrome`, t(/(?:Chrome|CriOS)\/(\d+)/)] : /Safari\//.test(e) && /Version\//.test(e) && ([n, r] = [`safari`, t(/Version\/(\d+)/)]);
  let i = /Windows/.test(e) ? `windows` : /Android/.test(e) ? `android` : /iPhone|iPad|iPod/.test(e) ? `ios` : /CrOS/.test(e) ? `chromeos` : /Mac OS X|Macintosh/.test(e) ? `mac` : /Linux/.test(e) ? `linux` : `otro`;
  return {
    navegador: n,
    version: r,
    so: i
  }
}

function ns(e) {
  if (!e) return null;
  let t = e.replace(/\(0x[0-9a-f]+\)/gi, ``).replace(/-\d+(?:\.\d+){2,}/g, ``).replace(/[^A-Za-z0-9 ,.()_/+:@-]/g, ``).replace(/\s+/g, ` `).replace(/\s+([,)])/g, `$1`).trim().slice(0, 96);
  return t.length > 0 ? t : null
}

function rs(e) {
  let t = e.gl;
  if (!t) return null;
  try {
    let e = t.getParameter(t.RENDERER);
    if (typeof e == `string` && !/^(WebKit WebGL|Mozilla)$/.test(e)) return ns(e);
    let n = t.getExtension(`WEBGL_debug_renderer_info`),
      r = n ? t.getParameter(n.UNMASKED_RENDERER_WEBGL) : null;
    return ns(typeof r == `string` ? r : null)
  } catch {
    return null
  }
}

function is() {
  let e = He();
  return e ? {
    modo: e.modo,
    fisica: Math.min(8, e.escala.fisica),
    css: Math.min(16, Math.round(e.escala.css * 100) / 100)
  } : null
}

function as(e) {
  let t = ts(navigator.userAgent),
    n = navigator.deviceMemory,
    r = e => Math.min(1e4, Math.max(0, Math.round(e / 100) * 100));
  return {
    ancho: r(window.innerWidth),
    alto: r(window.innerHeight),
    dpr: Math.min(8, Math.max(0, Math.round((window.devicePixelRatio || 1) * 100) / 100)),
    renderer: e.name === `webgl` ? `webgl` : e.name === `webgpu` ? `webgpu` : `otro`,
    gpu: rs(e),
    navegador: t.navegador,
    version: t.version,
    so: t.so,
    nucleos: typeof navigator.hardwareConcurrency == `number` ? Math.min(256, Math.max(0, Math.round(navigator.hardwareConcurrency))) : null,
    memoriaGb: typeof n == `number` && Number.isFinite(n) ? Math.min(8, Math.max(0, n)) : null,
    escala: is(),
    orientacion: os(),
    pantallaCompleta: ss()
  }
}

function os(e = typeof window > `u` ? void 0 : window) {
  try {
    return typeof e?.matchMedia == `function` ? e.matchMedia(`(orientation: landscape)`).matches ? `horizontal` : e.matchMedia(`(orientation: portrait)`).matches ? `vertical` : null : null
  } catch {
    return null
  }
}

function ss(e = typeof document > `u` ? void 0 : document) {
  try {
    return !e || !(`fullscreenElement` in e) ? null : e.fullscreenElement !== null && e.fullscreenElement !== void 0
  } catch {
    return null
  }
}
var cs = e => e === `fisico` ? 0 : e === `especial` ? 1 : 2,
  ls = 1e6,
  X = 1e5,
  Z = (e, t) => Math.min(t, Math.max(0, Number.isFinite(e) ? Math.round(e) : 0)),
  us = class {
    aciertos = new Uint32Array(3);
    abiertos = new Map;
    hecho = 0;
    recibido = 0;
    esquivas = 0;
    toques = 0;
    arrastres = 0;
    cancelaciones = 0;
    lanzo(e, t) {
      t !== null && this.abiertos.set(t, {
        clase: cs(e),
        pego: !1
      })
    }
    golpe(e, t, n, r) {
      if (n) {
        this.hecho += Math.max(0, t);
        let n = e === null ? void 0 : this.abiertos.get(e);
        n && !n.pego && (n.pego = !0, this.aciertos[n.clase]++)
      } else r && (this.recibido += Math.max(0, t))
    }
    esquiva() {
      this.esquivas++
    }
    gesto(e) {
      e === `toque` ? this.toques++ : e === `arrastre` ? this.arrastres++ : this.cancelaciones++
    }
    resumen() {
      let [e = 0, t = 0, n = 0] = this.aciertos;
      return {
        aciertos: {
          fisico: Z(e, X),
          especial: Z(t, X),
          estado: Z(n, X)
        },
        danoHecho: Z(this.hecho, ls),
        danoRecibido: Z(this.recibido, ls),
        esquivas: Z(this.esquivas, X),
        toques: Z(this.toques, X),
        arrastres: Z(this.arrastres, X),
        cancelaciones: Z(this.cancelaciones, X)
      }
    }
  },
  ds = 1 << Ge.indexOf(`tarea`),
  fs = 1 << Ge.indexOf(`hoja`),
  ps = 1 << Ge.indexOf(`codigo`),
  ms = 1 << Ge.indexOf(`oculta`),
  hs = 1 << Ge.indexOf(`pausa`);

function gs(e) {
  let t = e.split(/[?#]/, 1)[0] ?? ``;
  return /\.(png|webp|json)$/i.test(t) ? `hoja` : /\.m?js$/i.test(t) ? `codigo` : null
}
var _s = class {
    ms = new Float64Array(5);
    fin = new Float64Array(5);
    efectos = new Uint16Array(5);
    shaders = new Int16Array(5);
    texturas = new Int16Array(5);
    marcas = new Uint8Array(5);
    mov = [, , , , , ].fill(null);
    n = 0;
    menor = 0;
    inicio = null;
    tareaDesde = -1 / 0;
    tareaHasta = -1 / 0;
    hojaEn = -1 / 0;
    codigoEn = -1 / 0;
    visibilidadEn = -1 / 0;
    cuadro(e, t, n) {
      if (this.inicio === null && (this.inicio = t - e), e < 20) return;
      let r;
      if (this.n < 5) r = this.n++;
      else if (e > this.ms[this.menor]) r = this.menor;
      else return;
      this.ms[r] = e, this.fin[r] = t, this.efectos[r] = Math.min(65535, Math.max(0, n.efectos)), this.shaders[r] = Math.min(1e3, Math.max(-1, n.shaders)), this.texturas[r] = Math.min(1e3, Math.max(-1, n.texturas)), this.mov[r] = n.mov, this.marcas[r] = this.marcasDe(r) | (n.pausa ? hs : 0) | (t - this.visibilidadEn <= 1e3 ? ms : 0), this.n === 5 && this.buscarMenor()
    }
    tareaLarga(e, t) {
      this.tareaDesde = e, this.tareaHasta = e + t;
      for (let e = 0; e < this.n; e++) this.pisaTarea(e) && (this.marcas[e] |= ds)
    }
    recurso(e, t) {
      e === `hoja` ? this.hojaEn = t : this.codigoEn = t;
      let n = e === `hoja` ? fs : ps;
      for (let e = 0; e < this.n; e++) this.cerca(e, t) && (this.marcas[e] |= n)
    }
    visibilidad(e) {
      this.visibilidadEn = e
    }
    lista() {
      let e = Array.from({
          length: this.n
        }, (e, t) => t).sort((e, t) => this.ms[t] - this.ms[e]),
        t = this.inicio ?? 0;
      return e.map(e => ({
        ms: Math.min(6e4, Math.round(this.ms[e])),
        s: Math.min(3600, Math.max(0, Math.floor((this.fin[e] - t) / 1e3))),
        efectos: Math.min(1e5, this.efectos[e]),
        mov: this.mov[e] ?? null,
        shaders: this.shaders[e] < 0 ? null : this.shaders[e],
        texturas: this.texturas[e] < 0 ? null : this.texturas[e],
        marcas: Ge.filter((t, n) => !!(this.marcas[e] & 1 << n))
      }))
    }
    marcasDe(e) {
      return (this.pisaTarea(e) ? ds : 0) | (this.cerca(e, this.hojaEn) ? fs : 0) | (this.cerca(e, this.codigoEn) ? ps : 0)
    }
    pisaTarea(e) {
      return this.tareaDesde < this.fin[e] && this.tareaHasta > this.fin[e] - this.ms[e]
    }
    cerca(e, t) {
      return t <= this.fin[e] && t >= this.fin[e] - this.ms[e] - 250
    }
    buscarMenor() {
      let e = 0;
      for (let t = 1; t < 5; t++) this.ms[t] < this.ms[e] && (e = t);
      this.menor = e
    }
  },
  vs = 1200,
  ys = 3,
  bs = [`buena`, `regular`, `mala`],
  xs = (e, t) => {
    let n = 0;
    for (; n < t.length && e >= t[n];) n++;
    return n
  },
  Ss = e => e === `fisico` ? 0 : e === `especial` ? 1 : 2;

function Cs(e, t) {
  return e.length === 0 ? null : e[Math.min(e.length - 1, Math.ceil(t / 100 * e.length) - 1)] ?? null
}
var ws = class {
  hist = new Uint32Array(Me.length + 1);
  lentosPorEfectos = new Uint32Array(ze.length + 1);
  lentosTrasLanzar = new Uint32Array(4);
  porZoom = new Uint32Array(8);
  lanzados = new Uint32Array(3);
  pausas = 0;
  peorMs = 0;
  ultimoLanzoMs = -1 / 0;
  ultimaClase = ys;
  ultimoMov = null;
  peores = new _s;
  shadersVistos = -1;
  texturasVistas = -1;
  detalle = {
    efectos: 0,
    mov: null,
    shaders: -1,
    texturas: -1,
    pausa: !1
  };
  cambios = 0;
  ocultaVeces = 0;
  saltarProximo = !1;
  hayRed = !1;
  pings = new Uint16Array(vs);
  nPings = 0;
  pongsVistos = 0;
  jitterSuma = 0;
  jitterN = 0;
  pingAnterior = null;
  snapVisto = null;
  snapVistoMs = 0;
  tarde = 0;
  retardo = new Uint32Array(3);
  retardo1 = 0;
  calidad = new Uint32Array(3);
  reconexionDesde = null;
  reconexiones = 0;
  reconexionMs = [];
  perdida = !1;
  ultimaRed = null;
  primerSnapshot = null;
  snapshotsAlEmpezar = null;
  redSaltarLlegada = !1;
  medidaCalidad = {
    rttMs: null,
    retardoTicks: 2,
    msSinSnapshot: 0
  };
  cuadro(e, t, n, r, i = -1, a = -1) {
    let o = i < 0 || this.shadersVistos < 0 ? -1 : i - this.shadersVistos,
      s = a < 0 || this.texturasVistas < 0 ? -1 : a - this.texturasVistas;
    if (this.shadersVistos = i, this.texturasVistas = a, this.saltarProximo) {
      this.saltarProximo = !1;
      return
    }
    let c = r - this.ultimoLanzoMs <= 250;
    if (e >= 1e3) {
      this.pausas++, this.peor(e, r, t, c, o, s, !0);
      return
    }
    let l = xs(e, Me);
    this.hist[l]++, this.porZoom[n & 7]++, e > this.peorMs && (this.peorMs = e), e < 20 ? this.peores.cuadro(e, r, this.detalle) : (this.lentosPorEfectos[xs(t, ze)]++, this.lentosTrasLanzar[c ? this.ultimaClase : ys]++, this.peor(e, r, t, c, o, s, !1))
  }
  peor(e, t, n, r, i, a, o) {
    let s = this.detalle;
    s.efectos = n, s.mov = r ? this.ultimoMov : null, s.shaders = i, s.texturas = a, s.pausa = o, this.peores.cuadro(e, t, s)
  }
  tareaLarga(e, t) {
    this.peores.tareaLarga(e, t)
  }
  recurso(e, t) {
    this.peores.recurso(e, t)
  }
  visibilidad(e, t = -1 / 0) {
    e && this.ocultaVeces++, this.peores.visibilidad(t), this.saltarProximo = !0, this.redSaltarLlegada = !0
  }
  lanzo(e, t, n, r = null) {
    let i = Ss(e);
    this.ultimoLanzoMs = n, this.ultimaClase = i, this.ultimoMov = r, t && this.lanzados[i]++
  }
  cambio() {
    this.cambios++
  }
  red(e, t, n) {
    this.hayRed = !0, this.ultimaRed = e, e.pongs !== this.pongsVistos && (this.pongsVistos = e.pongs, e.rttUltimo !== null && this.ping(e.rttUltimo)), e.ultimoSnapshot !== this.snapVisto && (this.snapVisto !== null && !this.redSaltarLlegada && n - this.snapVistoMs > 100 && this.tarde++, this.redSaltarLlegada = !1, this.primerSnapshot === null && e.ultimoSnapshot !== null && (this.primerSnapshot = e.ultimoSnapshot, this.snapshotsAlEmpezar = e.snapshots - 1), this.snapVisto = e.ultimoSnapshot, this.snapVistoMs = n), e.retardo <= 1 ? this.retardo1++ : this.retardo[Math.min(2, e.retardo - 2)]++;
    let r = this.medidaCalidad;
    r.rttMs = e.rttMediano, r.retardoTicks = e.retardo, r.msSinSnapshot = this.snapVisto === null ? 0 : n - this.snapVistoMs, this.calidad[bs.indexOf(Rn(r))]++, this.reconexion(t, n)
  }
  ping(e) {
    let t = Math.min(65535, Math.max(0, Math.round(e)));
    this.pingAnterior !== null && (this.jitterSuma += Math.abs(t - this.pingAnterior), this.jitterN++), this.pingAnterior = t, this.nPings < vs && (this.pings[this.nPings++] = t)
  }
  reconexion(e, t) {
    e.fase === `reconectando` ? this.reconexionDesde === null && (this.reconexionDesde = e.desde) : e.fase === `perdida` ? (this.perdida = !0, this.reconexionDesde = null) : this.reconexionDesde !== null && (this.reconexiones++, this.reconexionMs.length < 8 && this.reconexionMs.push(Math.max(0, Math.round(t - this.reconexionDesde))), this.reconexionDesde = null)
  }
  resumen(e) {
    let [t = 0, n = 0, r = 0] = this.lanzados, i = this.lentosTrasLanzar;
    return {
      partida: {
        duracionS: Q(Math.round(e.duracionS), 3600),
        resultado: e.resultado,
        motivo: e.motivo,
        lanzados: {
          fisico: t,
          especial: n,
          estado: r
        },
        cambios: Q(this.cambios, 1e3),
        koPropios: Q(e.koPropios, 12),
        koRivales: Q(e.koRivales, 12)
      },
      cuadros: {
        h: Es(this.hist),
        pausas: Q(this.pausas, 1e5),
        peorMs: Q(Math.round(this.peorMs), 6e4),
        lentosPorEfectos: Es(this.lentosPorEfectos),
        lentosTrasLanzar: {
          fisico: i[0],
          especial: i[1],
          estado: i[2],
          ninguno: i[3]
        },
        texturas: null,
        programas: null,
        peores: this.peores.lista()
      },
      red: this.hayRed ? this.resumenDeRed() : null,
      zoom: this.zoomMasUsado(),
      oculta: Q(this.ocultaVeces, 1e3)
    }
  }
  zoomMasUsado() {
    let e = 0;
    for (let t = 1; t < this.porZoom.length; t++) this.porZoom[t] > this.porZoom[e] && (e = t);
    return e + 1
  }
  resumenDeRed() {
    let e = this.ultimaRed,
      t = this.pings.slice(0, this.nPings).sort(),
      n = e => e === null ? null : Q(Math.round(e), 6e4),
      r = e ? e.snapshots - (this.snapshotsAlEmpezar ?? e.snapshots) : 0,
      i = e?.ultimoSnapshot != null && this.primerSnapshot !== null ? Math.floor((e.ultimoSnapshot - this.primerSnapshot) / 2) + 1 : 0,
      a = e?.correcciones ?? {
        directas: 0,
        suaves: 0,
        saltos: 0,
        errorMaximo: 0
      };
    return {
      pongs: Q(this.pongsVistos, 1e5),
      pingMediana: n(Cs(t, 50)),
      pingP95: n(Cs(t, 95)),
      jitter: this.jitterN === 0 ? null : n(this.jitterSuma / this.jitterN),
      snapshots: Q(r, 1e5),
      perdidos: Q(Math.max(0, i - r), 1e5),
      tarde: Q(this.tarde, 1e5),
      correcciones: {
        directas: Q(a.directas, 1e5),
        suaves: Q(a.suaves, 1e5),
        saltos: Q(a.saltos, 1e5),
        errorMaximo: Q(Math.round(a.errorMaximo), 1e4)
      },
      retardo: [this.retardo[0], this.retardo[1], this.retardo[2]],
      calidad: [this.calidad[0], this.calidad[1], this.calidad[2]],
      reconexiones: Q(this.reconexiones, 1e3),
      reconexionMs: this.reconexionMs.map(e => Q(e, 6e4)),
      perdida: this.perdida,
      latencia: {
        golpeRecibido: Ts(e?.golpes?.recibido),
        golpeDado: Ts(e?.golpes?.dado),
        retardo1: Q(this.retardo1, 1e6)
      }
    }
  }
};

function Ts(e) {
  let t = t => Q(e?.[t] ?? 0, 1e5);
  return [t(0), t(1), t(2), t(3), t(4), t(5)]
}

function Q(e, t) {
  return Number.isFinite(e) ? Math.min(t, Math.max(0, e)) : 0
}

function Es(e) {
  return [Q(e[0], 1e6), Q(e[1], 1e6), Q(e[2], 1e6), Q(e[3], 1e6), Q(e[4], 1e6)]
}

function Ds(e, t) {
  return n => ct(e).escuchar(e => {
    e.tipo === `lanzo` && n(e.move.clase, t(e.quien), e.move.id)
  })
}

function Os(e, t) {
  return n => ct(e).escuchar(e => {
    e.tipo === `impacto` ? n({
      tipo: `golpe`,
      propio: t(e.quien),
      recibido: t(e.a),
      movimiento: e.movimiento ?? null,
      dano: e.dano
    }) : e.tipo === `esquiva` && n({
      tipo: `esquiva`,
      propio: t(e.quien)
    })
  })
}

function ks(e) {
  try {
    let t = e.shader?._programDataHash;
    return t ? Object.keys(t).length : null
  } catch {
    return null
  }
}
var As = () => e(`textureSource`),
  js = class {
    recolector = new ws;
    op;
    ahora;
    inicioMs;
    texturasAlEmpezar = null;
    programasAlEmpezar = null;
    gpu;
    equipo;
    id = Ae();
    jugada = new us;
    cargaMs = null;
    soltar = [];
    parcialEnviado = !1;
    terminado = !1;
    constructor(e) {
      this.op = e, this.ahora = e.ahora ?? (() => performance.now()), this.inicioMs = this.ahora(), this.gpu = es(e.renderer), this.equipo = as(e.renderer), this.soltar.push(e.lanzamientos((e, t, n) => $(() => {
        let r = Gt(n) === void 0 ? null : n;
        this.recolector.lanzo(e, t, this.ahora(), r), t && this.jugada.lanzo(e, r)
      }))), e.eventos && this.soltar.push(e.eventos(e => $(() => this.evento(e))));
      let t = () => $(() => {
          this.recolector.visibilidad(document.hidden, this.ahora()), document.hidden && this.mandarParcial(`oculta`)
        }),
        n = () => this.mandarParcial(`cierre`);
      document.addEventListener(`visibilitychange`, t), window.addEventListener(`pagehide`, n), this.soltar.push(() => document.removeEventListener(`visibilitychange`, t), () => window.removeEventListener(`pagehide`, n)), this.observar()
    }
    evento(e) {
      e.tipo === `esquiva` ? e.propio && this.jugada.esquiva() : this.jugada.golpe(e.movimiento, e.dano, e.propio, e.recibido)
    }
    observar() {
      if (typeof PerformanceObserver > `u`) return;
      let e = PerformanceObserver.supportedEntryTypes ?? [],
        t = this.recolector,
        n = [];
      try {
        if (e.includes(`longtask`)) {
          let e = new PerformanceObserver(e => $(() => {
            for (let n of e.getEntries()) t.tareaLarga(n.startTime, n.duration)
          }));
          e.observe({
            type: `longtask`,
            buffered: !1
          }), n.push(e)
        }
        if (e.includes(`resource`)) {
          let e = new PerformanceObserver(e => $(() => {
            for (let n of e.getEntries()) {
              let e = gs(n.name);
              e && t.recurso(e, n.responseEnd)
            }
          }));
          e.observe({
            type: `resource`,
            buffered: !1
          }), n.push(e)
        }
      } catch {}
      this.soltar.push(() => {
        for (let e of n) e.disconnect()
      })
    }
    cuadro(e, t, n, r) {
      try {
        this.texturasAlEmpezar === null && (this.texturasAlEmpezar = As(), this.programasAlEmpezar = ks(this.op.renderer), this.op.inicioCargaMs !== void 0 && (this.cargaMs = Math.min(6e4, Math.max(0, Math.round(this.ahora() - this.op.inicioCargaMs))))), this.recolector.cuadro(e, n, r, t + e, this.gpu.shaders(), this.gpu.texturas())
      } catch {}
    }
    red(e, t) {
      try {
        this.recolector.red(e, t, this.ahora())
      } catch {}
    }
    cambio() {
      this.recolector.cambio()
    }
    gesto(e) {
      $(() => this.jugada.gesto(e))
    }
    terminar(e) {
      if (this.terminado) return null;
      this.terminado = !0;
      for (let e of this.soltar.splice(0)) $(e);
      try {
        let t = this.armar(!1, {
          ...e,
          motivo: e.motivo ?? null
        });
        return (this.op.enviar ?? Le)(t), t
      } catch {
        return null
      }
    }
    mandarParcial(e) {
      if (!(this.terminado || this.parcialEnviado)) {
        this.parcialEnviado = !0;
        try {
          (this.op.enviar ?? Le)(this.armar(!0, {
            ...this.op.estado(),
            resultado: `enCurso`,
            motivo: null,
            salida: e
          }))
        } catch {}
      }
    }
    armar(e, t) {
      let n = t.duracionS ?? (this.ahora() - this.inicioMs) / 1e3,
        r = this.recolector.resumen({
          ...t,
          duracionS: n
        }),
        i = ks(this.op.renderer),
        a = (e, t) => e === null || t === null ? null : Math.min(1e5, Math.max(0, e - t));
      return {
        v: 1,
        sesion: this.id.sesion,
        n: this.id.n,
        parcial: e,
        version: Ms(),
        partida: {
          modo: this.op.modo,
          nivel: this.op.nivel,
          formato: Math.min(6, Math.max(1, Math.round(this.op.formato))),
          ...r.partida,
          ...this.op.mapa ? {
            mapa: this.op.mapa
          } : {},
          salida: t.salida ?? null,
          etapaGuia: this.op.etapaGuia?.() ?? null,
          cargaMs: this.cargaMs,
          ...this.jugada.resumen()
        },
        cuadros: {
          ...r.cuadros,
          texturas: this.texturasAlEmpezar === null ? 0 : a(As() - 1, this.texturasAlEmpezar),
          programas: this.texturasAlEmpezar === null ? i === null ? null : 0 : a(i, this.programasAlEmpezar)
        },
        equipo: {
          ...this.equipo,
          zoom: r.zoom,
          oculta: r.oculta,
          entrada: this.op.entrada?.() ?? null
        },
        red: r.red
      }
    }
  };

function $(e) {
  try {
    e()
  } catch {}
}

function Ms() {
  let e = `0.0.0`;
  return /^[0-9A-Za-z.+-]{1,16}$/.test(e) ? e : `0`
}
// Connection quality for the telemetry
function Rn(e) {
  return e.msSinSnapshot > 400 || e.rttMs !== null && e.rttMs > 220 ? `mala` : e.rttMs === null || e.rttMs > 120 || e.retardoTicks > 3 ? `regular` : `buena`
}


// Fire: walkways over the lava (after the ground layer) and lava bubbles


// Ice: frost under everything and sparkles


export { Os as n, Ds as r, js as t };

