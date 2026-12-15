import {
  t as e
} from "/js/game/public-version.js";
var t = 44100,
  n = t / 64,
  r = t / 128,
  i = 2047,
  a = [
    [0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 0]
  ],
  o = (e, t, n) => Math.min(n, Math.max(t, e));

function s(e) {
  return o(Math.round(2048 - 131072 / e), 0, i)
}

function c(e) {
  return o(Math.round(2048 - 65536 / e), 0, i)
}

function l(e, t, n) {
  let r = e.length;
  if (n <= 0) return {
    promedio: e[Math.floor(t) % r] ?? 0,
    fase: t
  };
  let i = t,
    a = n,
    o = 0;
  for (; a > 0;) {
    let t = Math.floor(i),
      n = t + 1 - i,
      s = Math.min(n, a);
    o += (e[t % r] ?? 0) * s, i = s === n ? t + 1 : i + s, a -= s, i >= r && (i -= r)
  }
  return {
    promedio: o / n,
    fase: i
  }
}
var u = class {
    nivel = 0;
    paso = 0;
    cuenta = 0;
    disparar(e, t) {
      this.nivel = o(Math.round(e), 0, 15), this.paso = o(Math.round(t), -7, 7), this.cuenta = 0
    }
    avanzar() {
      if (this.paso === 0) return;
      this.cuenta += 1;
      let e = Math.abs(this.paso) * n;
      this.cuenta < e || (this.cuenta -= e, this.nivel = o(this.nivel + Math.sign(this.paso), 0, 15))
    }
  },
  ee = class {
    registro = 0;
    ciclo = 2;
    fase = 0;
    activo = !1;
    barrido = null;
    cuentaBarrido = 0;
    envolvente = new u;
    disparar(e) {
      this.registro = o(e.registro, 0, i), this.ciclo = e.ciclo, this.fase = 0, this.barrido = e.barrido ?? null, this.cuentaBarrido = 0, this.envolvente.disparar(e.volumen, e.envolvente), this.activo = !0
    }
    ajustarRegistro(e) {
      this.registro = o(e, 0, i)
    }
    ajustarCiclo(e) {
      this.ciclo = e
    }
    apagar() {
      this.activo = !1
    }
    get sonando() {
      return this.activo
    }
    muestra() {
      if (!this.activo) return 0;
      let e = 131072 / (2048 - this.registro),
        {
          promedio: n,
          fase: r
        } = l(a[this.ciclo] ?? [], this.fase, 8 * e / t);
      this.fase = r;
      let i = n * this.envolvente.nivel;
      return this.envolvente.avanzar(), this.avanzarBarrido(), i
    }
    avanzarBarrido() {
      let e = this.barrido;
      if (!e || e.shift === 0 || e.periodo === 0) return;
      this.cuentaBarrido += 1;
      let t = e.periodo * r;
      if (this.cuentaBarrido < t) return;
      this.cuentaBarrido -= t;
      let n = this.registro >> e.shift,
        a = e.sube ? this.registro + n : this.registro - n;
      a > i ? this.activo = !1 : this.registro = Math.max(0, a)
    }
  },
  te = class {
    registro = 0;
    original = [];
    tabla = [];
    nivel = 0;
    fase = 0;
    activo = !1;
    disparar(e) {
      if (e.tabla.length !== 32) throw Error(window.PR_CONSOLA.texto(`tablaOnda`, [e.tabla.length]));
      this.registro = o(e.registro, 0, i), this.original = e.tabla.map(e => o(Math.round(e), 0, 15)), this.ajustarNivel(e.nivel), this.fase = 0, this.activo = !0
    }
    ajustarNivel(e) {
      this.nivel = e, this.tabla = this.original.map(t => t >> (e === 0 ? 0 : e - 1))
    }
    ajustarRegistro(e) {
      this.registro = o(e, 0, i)
    }
    apagar() {
      this.activo = !1
    }
    muestra() {
      if (!this.activo || this.nivel === 0) return 0;
      let e = 65536 / (2048 - this.registro),
        {
          promedio: n,
          fase: r
        } = l(this.tabla, this.fase, 32 * e / t);
      return this.fase = r, n
    }
  };

function ne(e, t) {
  let n = (e ^ e >> 1) & 1,
    r = e >> 1 | n << 14;
  return t === 7 && (r = r & -65 | n << 6), r & 32767
}

function re(e, t) {
  return 262144 / ((t === 0 ? .5 : t) * 2 ** e)
}
var d = class {
    lfsr = 32767;
    ancho = 15;
    avance = 0;
    fase = 0;
    activo = !1;
    envolvente = new u;
    disparar(e) {
      this.lfsr = 32767, this.fase = 0, this.ajustarReloj(e.s, e.r, e.ancho), this.envolvente.disparar(e.volumen, e.envolvente), this.activo = !0
    }
    ajustarReloj(e, n, r) {
      this.ancho = r, this.avance = re(o(Math.round(e), 0, 13), o(Math.round(n), 0, 7)) / t
    }
    apagar() {
      this.activo = !1
    }
    muestra() {
      if (!this.activo) return 0;
      let e = this.avance,
        t = 0;
      for (; e > 0;) {
        let n = 1 - this.fase,
          r = ~this.lfsr & 1;
        if (e < n) {
          t += r * e, this.fase += e;
          break
        }
        t += r * n, e -= n, this.fase = 0, this.lfsr = ne(this.lfsr, this.ancho)
      }
      let n = t / this.avance * this.envolvente.nivel;
      return this.envolvente.avanzar(), n
    }
  },
  ie = .996,
  f = .28,
  p = class {
    pulso1 = new ee;
    pulso2 = new ee;
    onda = new te;
    ruido = new d;
    capacitor = 0;
    ganancia;
    constructor(e = 7) {
      this.ganancia = f * (e + 1) / 8
    }
    renderizar(e, t, n) {
      let r = Math.min(e.length, t + n);
      for (let n = t; n < r; n++) e[n] = this.siguiente()
    }
    siguiente() {
      let e = (this.pulso1.muestra() + this.pulso2.muestra() + this.onda.muestra() + this.ruido.muestra()) / 15 * this.ganancia,
        t = e - this.capacitor;
      return this.capacitor = e - t * ie, t
    }
  },
  ae = Array.from({
    length: 32
  }, (e, t) => t < 16 ? t : 31 - t),
  oe = [0, 3, 6, 9, 12, 14, 15, 15, 15, 15, 15, 15, 15, 15, 14, 13, 12, 9, 6, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  m = [8, 9, 11, 12, 13, 14, 15, 15, 15, 15, 15, 14, 13, 12, 11, 9, 8, 6, 4, 3, 2, 1, 0, 0, 0, 0, 0, 1, 2, 3, 4, 6];

function se(e) {
  let t = e - Math.floor(e);
  return t < .25 ? 4 * t : t < .75 ? 2 - 4 * t : 4 * t - 4
}

function ce(e, t) {
  return !e || t < e.retardo ? 1 : 1 + e.profundidad * se((t - e.retardo) / e.periodo)
}
var le = 3,
  h = e => ({
    cuadros: e,
    hz: 0,
    volumen: 0,
    nivel: 0,
    s: 0,
    r: 0
  });

function ue(e, t, n, r) {
  return t === void 0 || r <= 1 ? e : e * (t / e) ** (n / r)
}
var g = class {
  i = 0;
  t = 0;
  pasos;
  constructor(e) {
    this.pasos = e ?? []
  }
  siguiente() {
    let e = this.pasos[this.i];
    for (; e && this.t >= e.cuadros;) this.i += 1, this.t = 0, e = this.pasos[this.i];
    if (!e) return;
    let t = this.t;
    return this.t += 1, {
      paso: e,
      t
    }
  }
};

function de(e, t) {
  if (!t || t.paso.hz <= 0 || t.paso.volumen <= 0) {
    e.apagar();
    return
  }
  let {
    paso: n,
    t: r
  } = t, i = ue(n.hz, n.hastaHz, r, n.cuadros) * ce(n.vibrato, r);
  r === 0 && !n.sigue ? e.disparar({
    registro: s(i),
    ciclo: n.ciclo ?? 2,
    volumen: n.volumen,
    envolvente: n.envolvente ?? 0,
    barrido: n.barrido
  }) : (n.barrido || e.ajustarRegistro(s(i)), r === 0 && n.ciclo !== void 0 && e.ajustarCiclo(n.ciclo))
}

function fe(e, t) {
  if (!t || t.paso.hz <= 0 || t.paso.nivel === 0) {
    e.apagar();
    return
  }
  let {
    paso: n,
    t: r
  } = t, i = ue(n.hz, n.hastaHz, r, n.cuadros) * ce(n.vibrato, r);
  r === 0 && !n.sigue ? e.disparar({
    registro: c(i),
    tabla: n.tabla ?? ae,
    nivel: n.nivel
  }) : (e.ajustarRegistro(c(i)), r === 0 && e.ajustarNivel(n.nivel))
}

function pe(e, t) {
  if (!t || t.paso.volumen <= 0) {
    e.apagar();
    return
  }
  let {
    paso: n,
    t: r
  } = t, i = n.hastaS === void 0 ? n.s : Math.round(n.s + (n.hastaS - n.s) * r / n.cuadros), a = n.ancho ?? 15;
  r === 0 && !n.sigue ? e.disparar({
    s: i,
    r: n.r,
    ancho: a,
    volumen: n.volumen,
    envolvente: n.envolvente ?? 0
  }) : e.ajustarReloj(i, n.r, a)
}
var me = e => (e ?? []).reduce((e, t) => e + t.cuadros, 0);

function he(e) {
  return Math.max(me(e.pulso1), me(e.pulso2), me(e.onda), me(e.ruido))
}

function ge(e) {
  let t = he(e) + le,
    n = new Float32Array(t * 735),
    r = new p,
    i = {
      p1: new g(e.pulso1),
      p2: new g(e.pulso2),
      onda: new g(e.onda),
      ruido: new g(e.ruido)
    };
  for (let e = 0; e < t; e++) de(r.pulso1, i.p1.siguiente()), de(r.pulso2, i.p2.siguiente()), fe(r.onda, i.onda.siguiente()), pe(r.ruido, i.ruido.siguiente()), r.renderizar(n, e * 735, 735);
  return n
}

function _(e, t, n) {
  return e.map(e => ({
    ...n,
    cuadros: t,
    hz: e
  }))
}

function v(e, t, n) {
  return [h(t), ...e.map(e => ({
    ...e,
    volumen: e.volumen > 0 ? n : 0,
    barrido: void 0
  }))]
}
var _e = {
    nombre: `golpe`,
    ruido: [{
      cuadros: 2,
      s: 1,
      r: 0,
      volumen: 15,
      envolvente: -1
    }, {
      cuadros: 10,
      s: 4,
      r: 2,
      hastaS: 6,
      volumen: 12,
      envolvente: -1
    }],
    pulso1: [{
      cuadros: 12,
      hz: 180,
      hastaHz: 60,
      ciclo: 2,
      volumen: 12,
      envolvente: -1
    }]
  },
  ve = {
    nombre: `golpe-fuerte`,
    ruido: [{
      cuadros: 2,
      s: 0,
      r: 0,
      volumen: 15
    }, {
      cuadros: 4,
      s: 2,
      r: 1,
      volumen: 15,
      envolvente: -1
    }, {
      cuadros: 20,
      s: 5,
      r: 3,
      hastaS: 7,
      volumen: 15,
      envolvente: -2
    }],
    pulso1: [{
      cuadros: 3,
      hz: 400,
      hastaHz: 200,
      ciclo: 3,
      volumen: 15
    }, {
      cuadros: 23,
      hz: 150,
      hastaHz: 45,
      ciclo: 2,
      volumen: 15,
      envolvente: -2
    }]
  },
  ye = {
    nombre: `proyectil`,
    pulso1: [{
      cuadros: 16,
      hz: 300,
      ciclo: 1,
      volumen: 12,
      envolvente: -2,
      barrido: {
        periodo: 2,
        sube: !0,
        shift: 5
      }
    }],
    pulso2: [h(3), {
      cuadros: 12,
      hz: 300,
      hastaHz: 2400,
      ciclo: 0,
      volumen: 6,
      envolvente: -1
    }],
    ruido: [{
      cuadros: 14,
      s: 1,
      r: 1,
      hastaS: 0,
      volumen: 6,
      envolvente: -1
    }]
  },
  be = {
    nombre: `super-eficaz`,
    ruido: [{
      cuadros: 2,
      s: 0,
      r: 0,
      volumen: 15
    }, {
      cuadros: 14,
      s: 4,
      r: 2,
      hastaS: 7,
      volumen: 15,
      envolvente: -2
    }, {
      cuadros: 2,
      s: 0,
      r: 0,
      volumen: 15
    }, {
      cuadros: 18,
      s: 5,
      r: 3,
      hastaS: 7,
      volumen: 15,
      envolvente: -2
    }],
    pulso1: [{
      cuadros: 16,
      hz: 220,
      hastaHz: 55,
      ciclo: 2,
      volumen: 15,
      envolvente: -2
    }, {
      cuadros: 20,
      hz: 260,
      hastaHz: 50,
      ciclo: 2,
      volumen: 15,
      envolvente: -2
    }],
    pulso2: [{
      cuadros: 5,
      hz: 1760,
      ciclo: 0,
      volumen: 10,
      envolvente: -1
    }, h(11), {
      cuadros: 5,
      hz: 1976,
      ciclo: 0,
      volumen: 9,
      envolvente: -1
    }]
  },
  xe = {
    nombre: `poco-eficaz`,
    ruido: [{
      cuadros: 12,
      s: 6,
      r: 4,
      volumen: 14,
      envolvente: -1
    }],
    pulso1: [{
      cuadros: 14,
      hz: 110,
      hastaHz: 80,
      ciclo: 0,
      volumen: 13,
      envolvente: -1
    }],
    pulso2: [h(3), {
      cuadros: 10,
      hz: 220,
      hastaHz: 196,
      ciclo: 3,
      volumen: 9,
      envolvente: -1
    }]
  },
  Se = {
    nombre: `fuego`,
    ruido: [{
      cuadros: 16,
      s: 4,
      r: 1,
      volumen: 6,
      envolvente: 1
    }, {
      cuadros: 32,
      s: 3,
      r: 2,
      hastaS: 6,
      volumen: 14,
      envolvente: -2
    }],
    pulso1: [{
      cuadros: 46,
      hz: 95,
      hastaHz: 70,
      ciclo: 0,
      volumen: 9,
      envolvente: -5
    }],
    pulso2: [1300, 900, 1700, 1100, 1500, 800, 1900, 1200].flatMap((e, t) => [{
      cuadros: 2,
      hz: e,
      ciclo: 0,
      volumen: 9 - (t >> 1),
      envolvente: -1
    }, h(2 + t % 3 * 2)])
  },
  Ce = {
    nombre: `agua`,
    pulso1: [
      [300, 800],
      [400, 1e3],
      [350, 900],
      [450, 1100],
      [380, 950]
    ].flatMap(([e, t]) => [{
      cuadros: 4,
      hz: e ?? 0,
      hastaHz: t,
      ciclo: 1,
      volumen: 10,
      envolvente: -1
    }, h(2)]),
    pulso2: [h(3), {
      cuadros: 4,
      hz: 250,
      hastaHz: 600,
      ciclo: 2,
      volumen: 6,
      envolvente: -1
    }, h(5), {
      cuadros: 4,
      hz: 280,
      hastaHz: 700,
      ciclo: 2,
      volumen: 6,
      envolvente: -1
    }, h(5), {
      cuadros: 4,
      hz: 230,
      hastaHz: 650,
      ciclo: 2,
      volumen: 5,
      envolvente: -1
    }],
    ruido: [{
      cuadros: 26,
      s: 1,
      r: 0,
      hastaS: 3,
      volumen: 8,
      envolvente: -2
    }]
  },
  we = {
    nombre: `electrico`,
    ruido: Array.from({
      length: 12
    }, (e, t) => ({
      cuadros: 3,
      s: t % 2 == 0 ? 2 : 1,
      r: t % 2 == 0 ? 1 : 2,
      ancho: 7,
      volumen: 13,
      envolvente: -3,
      sigue: t > 0
    })),
    pulso1: [{
      cuadros: 1,
      hz: 1500,
      ciclo: 0,
      volumen: 10,
      envolvente: -2
    }, ...Array.from({
      length: 29
    }, (e, t) => ({
      cuadros: 1,
      hz: t % 2 == 0 ? 620 : 1500,
      volumen: 10,
      sigue: !0
    }))],
    pulso2: [{
      cuadros: 30,
      hz: 120,
      ciclo: 0,
      volumen: 6,
      envolvente: -2,
      vibrato: {
        retardo: 0,
        profundidad: .05,
        periodo: 2
      }
    }]
  },
  Te = {
    nombre: `planta`,
    ruido: [9, 8, 7].flatMap(e => [{
      cuadros: 8,
      s: 3,
      r: 0,
      hastaS: 0,
      volumen: e,
      envolvente: -2
    }, h(2)]),
    pulso1: [6, 6, 5].flatMap((e, t) => [{
      cuadros: 8,
      hz: 700 + t * 100,
      hastaHz: 1300 + t * 150,
      ciclo: 0,
      volumen: e,
      envolvente: -2
    }, h(2)])
  },
  Ee = [..._([2637, 1976, 1568, 1319, 988], 5, {
    ciclo: 0,
    volumen: 11,
    envolvente: -1
  }), {
    cuadros: 14,
    hz: 2637,
    ciclo: 0,
    volumen: 6,
    envolvente: -1
  }],
  De = {
    nombre: `hielo`,
    pulso1: Ee,
    pulso2: v(Ee, 3, 6).map(e => e.volumen > 0 ? {
      ...e,
      ciclo: 1
    } : e),
    ruido: [{
      cuadros: 4,
      s: 0,
      r: 0,
      ancho: 7,
      volumen: 8,
      envolvente: -1
    }, h(10), {
      cuadros: 4,
      s: 0,
      r: 1,
      ancho: 7,
      volumen: 6,
      envolvente: -1
    }, h(10), {
      cuadros: 4,
      s: 0,
      r: 0,
      ancho: 7,
      volumen: 4,
      envolvente: -1
    }]
  },
  Oe = {
    nombre: `psiquico`,
    onda: [{
      cuadros: 30,
      hz: 300,
      hastaHz: 700,
      tabla: m,
      nivel: 1,
      vibrato: {
        retardo: 0,
        profundidad: .06,
        periodo: 6
      }
    }, {
      cuadros: 10,
      hz: 700,
      hastaHz: 850,
      nivel: 2,
      vibrato: {
        retardo: 0,
        profundidad: .06,
        periodo: 6
      },
      sigue: !0
    }, {
      cuadros: 8,
      hz: 850,
      hastaHz: 950,
      nivel: 3,
      vibrato: {
        retardo: 0,
        profundidad: .06,
        periodo: 6
      },
      sigue: !0
    }],
    pulso2: [{
      cuadros: 48,
      hz: 450,
      hastaHz: 1350,
      ciclo: 0,
      volumen: 5,
      envolvente: -5,
      vibrato: {
        retardo: 0,
        profundidad: .05,
        periodo: 7
      }
    }]
  },
  ke = {
    nombre: `fantasma`,
    onda: [{
      cuadros: 32,
      hz: 330,
      hastaHz: 180,
      nivel: 1,
      vibrato: {
        retardo: 0,
        profundidad: .04,
        periodo: 12
      }
    }, {
      cuadros: 10,
      hz: 180,
      hastaHz: 150,
      nivel: 2,
      vibrato: {
        retardo: 0,
        profundidad: .04,
        periodo: 12
      },
      sigue: !0
    }, {
      cuadros: 6,
      hz: 150,
      hastaHz: 140,
      nivel: 3,
      sigue: !0
    }],
    pulso1: [{
      cuadros: 48,
      hz: 466,
      hastaHz: 196,
      ciclo: 0,
      volumen: 7,
      envolvente: -6,
      vibrato: {
        retardo: 0,
        profundidad: .03,
        periodo: 9
      }
    }],
    ruido: [{
      cuadros: 40,
      s: 5,
      r: 6,
      volumen: 6,
      envolvente: -6
    }]
  },
  Ae = {
    nombre: `temblor`,
    ruido: [15, 12, 14, 10, 12, 8, 10, 6, 8, 4, 5, 2].map((e, t) => ({
      cuadros: 4,
      s: 6 + t % 2,
      r: 5,
      volumen: e,
      envolvente: -1
    })),
    pulso1: [{
      cuadros: 50,
      hz: 70,
      hastaHz: 64,
      ciclo: 2,
      volumen: 10,
      envolvente: -5
    }],
    onda: [{
      cuadros: 30,
      hz: 45,
      hastaHz: 40,
      tabla: oe,
      nivel: 1
    }, {
      cuadros: 12,
      hz: 40,
      hastaHz: 38,
      nivel: 2,
      sigue: !0
    }, {
      cuadros: 8,
      hz: 38,
      nivel: 3,
      sigue: !0
    }]
  },
  je = {
    nombre: `veneno`,
    pulso1: [480, 420, 520, 400].flatMap(e => [{
      cuadros: 6,
      hz: e,
      hastaHz: e * .45,
      ciclo: 2,
      volumen: 11,
      envolvente: -1
    }, h(2)]),
    onda: [{
      cuadros: 24,
      hz: 120,
      hastaHz: 90,
      tabla: m,
      nivel: 2,
      vibrato: {
        retardo: 0,
        profundidad: .12,
        periodo: 4
      }
    }, {
      cuadros: 8,
      hz: 90,
      nivel: 3,
      sigue: !0
    }],
    ruido: [{
      cuadros: 30,
      s: 2,
      r: 4,
      volumen: 4,
      envolvente: -3
    }]
  },
  Me = {
    nombre: `viento`,
    ruido: [{
      cuadros: 20,
      s: 5,
      r: 2,
      hastaS: 1,
      volumen: 5,
      envolvente: 1
    }, {
      cuadros: 22,
      s: 1,
      r: 2,
      hastaS: 4,
      volumen: 12,
      envolvente: -2
    }],
    pulso2: [{
      cuadros: 20,
      hz: 600,
      hastaHz: 1e3,
      ciclo: 0,
      volumen: 2,
      envolvente: 1
    }, {
      cuadros: 20,
      hz: 1e3,
      hastaHz: 700,
      ciclo: 0,
      volumen: 6,
      envolvente: -2
    }]
  },
  Ne = [..._([523, 659, 784, 1047, 1319, 1568], 3, {
    ciclo: 1,
    volumen: 12
  }), {
    cuadros: 12,
    hz: 2093,
    ciclo: 1,
    volumen: 12,
    envolvente: -1
  }],
  Pe = {
    nombre: `subida`,
    pulso1: Ne,
    pulso2: v(Ne, 2, 6).map(e => ({
      ...e,
      ciclo: 2
    }))
  },
  Fe = [..._([784, 622, 523, 415, 349, 294, 262], 3, {
    ciclo: 2,
    volumen: 12
  }), {
    cuadros: 14,
    hz: 247,
    hastaHz: 185,
    ciclo: 2,
    volumen: 12,
    envolvente: -1
  }],
  Ie = {
    nombre: `bajada`,
    pulso1: Fe,
    pulso2: v(Fe, 2, 6).map(e => ({
      ...e,
      ciclo: 1
    }))
  },
  Le = [..._([784, 1047, 1319, 1568, 1319, 1568, 2093], 6, {
    ciclo: 2,
    volumen: 9,
    envolvente: -1
  }), {
    cuadros: 12,
    hz: 2093,
    ciclo: 2,
    volumen: 6,
    envolvente: -1
  }],
  Re = {
    nombre: `curacion`,
    pulso1: Le,
    pulso2: v(Le, 3, 5).map(e => ({
      ...e,
      ciclo: 0
    })),
    onda: [{
      cuadros: 44,
      hz: 523,
      tabla: m,
      nivel: 2,
      vibrato: {
        retardo: 6,
        profundidad: .01,
        periodo: 10
      }
    }, {
      cuadros: 10,
      hz: 523,
      nivel: 3,
      sigue: !0
    }]
  },
  ze = {
    nombre: `debilitado`,
    pulso1: [{
      cuadros: 50,
      hz: 880,
      ciclo: 2,
      volumen: 13,
      envolvente: -4,
      barrido: {
        periodo: 3,
        sube: !1,
        shift: 4
      }
    }],
    pulso2: [{
      cuadros: 50,
      hz: 1320,
      hastaHz: 90,
      ciclo: 0,
      volumen: 6,
      envolvente: -4
    }],
    ruido: [h(44), {
      cuadros: 13,
      s: 5,
      r: 4,
      hastaS: 7,
      volumen: 12,
      envolvente: -1
    }]
  },
  Be = {
    nombre: `esquiva`,
    ruido: [{
      cuadros: 14,
      s: 3,
      r: 1,
      hastaS: 0,
      volumen: 9,
      envolvente: -1
    }],
    pulso1: [{
      cuadros: 10,
      hz: 400,
      hastaHz: 1200,
      ciclo: 0,
      volumen: 6,
      envolvente: -1
    }]
  },
  Ve = {
    nombre: `pokebola`,
    pulso1: [{
      cuadros: 6,
      hz: 400,
      hastaHz: 1800,
      ciclo: 1,
      volumen: 12
    }, h(2), ..._([2093, 2637], 6, {
      ciclo: 0,
      volumen: 10,
      envolvente: -1
    }), {
      cuadros: 12,
      hz: 3136,
      ciclo: 0,
      volumen: 7,
      envolvente: -1
    }],
    pulso2: [h(8), ..._([1568, 1976], 6, {
      ciclo: 2,
      volumen: 5,
      envolvente: -1
    }), {
      cuadros: 12,
      hz: 2349,
      ciclo: 2,
      volumen: 5,
      envolvente: -1
    }],
    ruido: [h(6), {
      cuadros: 8,
      s: 1,
      r: 0,
      volumen: 14,
      envolvente: -1
    }]
  },
  He = {
    nombre: `bicho`,
    pulso1: [{
      cuadros: 36,
      hz: 220,
      ciclo: 0,
      volumen: 10,
      envolvente: -3,
      vibrato: {
        retardo: 0,
        profundidad: .04,
        periodo: 2
      }
    }],
    pulso2: [{
      cuadros: 36,
      hz: 233,
      ciclo: 0,
      volumen: 8,
      envolvente: -3
    }],
    ruido: [{
      cuadros: 36,
      s: 4,
      r: 6,
      ancho: 7,
      volumen: 4,
      envolvente: -5
    }]
  },
  Ue = {
    nombre: `dragon`,
    pulso1: [{
      cuadros: 48,
      hz: 130,
      hastaHz: 90,
      ciclo: 0,
      volumen: 13,
      envolvente: -5,
      vibrato: {
        retardo: 0,
        profundidad: .08,
        periodo: 3
      }
    }],
    ruido: [{
      cuadros: 48,
      s: 5,
      r: 3,
      hastaS: 6,
      volumen: 10,
      envolvente: -4
    }],
    onda: [{
      cuadros: 30,
      hz: 65,
      hastaHz: 55,
      tabla: oe,
      nivel: 1
    }, {
      cuadros: 10,
      hz: 55,
      hastaHz: 52,
      nivel: 2,
      sigue: !0
    }, {
      cuadros: 8,
      hz: 52,
      hastaHz: 50,
      nivel: 3,
      sigue: !0
    }]
  },
  We = _([2349, 2637, 3136, 3520, 3136, 3520, 4186], 4, {
    ciclo: 1,
    volumen: 9,
    envolvente: -1
  }),
  Ge = [_e, ve, ye, be, xe, Se, Ce, we, Te, De, Oe, ke, Ae, je, Me, Pe, Ie, Re, ze, Be, Ve, He, Ue, {
      nombre: `hada`,
      pulso1: [...We, {
        cuadros: 12,
        hz: 4186,
        ciclo: 1,
        volumen: 6,
        envolvente: -1
      }],
      pulso2: v(We, 3, 5),
      onda: [{
        cuadros: 30,
        hz: 1047,
        tabla: m,
        nivel: 3
      }]
    }, {
      nombre: `acero`,
      ruido: [{
        cuadros: 30,
        s: 1,
        r: 1,
        ancho: 7,
        volumen: 15,
        envolvente: -3
      }],
      pulso1: [{
        cuadros: 30,
        hz: 1245,
        ciclo: 1,
        volumen: 11,
        envolvente: -3
      }],
      pulso2: [{
        cuadros: 30,
        hz: 1867,
        ciclo: 0,
        volumen: 8,
        envolvente: -3
      }]
    }, {
      nombre: `growl`,
      pulso1: [{
        cuadros: 30,
        hz: 150,
        hastaHz: 75,
        ciclo: 0,
        volumen: 13,
        envolvente: -3,
        vibrato: {
          retardo: 0,
          profundidad: .12,
          periodo: 2
        }
      }],
      pulso2: [{
        cuadros: 30,
        hz: 110,
        hastaHz: 55,
        ciclo: 2,
        volumen: 9,
        envolvente: -3
      }],
      ruido: [{
        cuadros: 30,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 11,
        envolvente: -3
      }]
    }, {
      nombre: `tail-whip`,
      pulso1: [{
        cuadros: 5,
        hz: 520,
        hastaHz: 280,
        ciclo: 1,
        volumen: 11,
        envolvente: -1
      }, h(4), {
        cuadros: 5,
        hz: 520,
        hastaHz: 280,
        ciclo: 1,
        volumen: 11,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 5,
        s: 3,
        r: 1,
        hastaS: 1,
        volumen: 6,
        envolvente: -1
      }, h(4), {
        cuadros: 5,
        s: 3,
        r: 1,
        hastaS: 1,
        volumen: 6,
        envolvente: -1
      }]
    }, {
      // Continuous deep evil laugh (a single block; vibrato = "ha ha" without cuts).
      nombre: `leer`,
      pulso1: [{
        cuadros: 42,
        hz: 180,
        hastaHz: 85,
        ciclo: 0,
        volumen: 13,
        envolvente: -4,
        vibrato: {
          retardo: 0,
          profundidad: .14,
          periodo: 3
        }
      }],
      pulso2: [{
        cuadros: 42,
        hz: 95,
        hastaHz: 48,
        ciclo: 2,
        volumen: 9,
        envolvente: -4,
        vibrato: {
          retardo: 0,
          profundidad: .1,
          periodo: 3
        }
      }],
      ruido: [{
        cuadros: 42,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 10,
        envolvente: -4
      }],
      onda: [{
        cuadros: 28,
        hz: 55,
        hastaHz: 40,
        tabla: oe,
        nivel: 1
      }, {
        cuadros: 10,
        hz: 40,
        hastaHz: 34,
        nivel: 2,
        sigue: !0
      }, {
        cuadros: 8,
        hz: 34,
        hastaHz: 30,
        nivel: 3,
        sigue: !0
      }]
    }, {
      // Bat/bug screech: high flapping + fine noise.
      nombre: `screech`,
      pulso1: [{
        cuadros: 2,
        hz: 2800,
        ciclo: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 2100,
        ciclo: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 3200,
        ciclo: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 1900,
        ciclo: 0,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 3000,
        ciclo: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 1700,
        ciclo: 0,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 12,
        hz: 2400,
        hastaHz: 3600,
        ciclo: 0,
        volumen: 12,
        envolvente: -2,
        vibrato: {
          retardo: 0,
          profundidad: .16,
          periodo: 1
        }
      }],
      pulso2: [{
        cuadros: 2,
        hz: 1900,
        ciclo: 0,
        volumen: 7,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 2600,
        ciclo: 0,
        volumen: 7,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 1800,
        ciclo: 0,
        volumen: 7,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 2900,
        ciclo: 0,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 1600,
        ciclo: 0,
        volumen: 7,
        envolvente: -1
      }, {
        cuadros: 2,
        hz: 2700,
        ciclo: 0,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 12,
        hz: 1800,
        hastaHz: 2800,
        ciclo: 0,
        volumen: 6,
        envolvente: -2,
        vibrato: {
          retardo: 0,
          profundidad: .12,
          periodo: 1
        }
      }],
      ruido: [{
        cuadros: 8,
        s: 1,
        r: 0,
        ancho: 7,
        volumen: 11,
        envolvente: -1
      }, {
        cuadros: 16,
        s: 2,
        r: 1,
        hastaS: 0,
        ancho: 7,
        volumen: 9,
        envolvente: -2
      }]
    }, {
      // Charm: sweet fall + sparkles + soft aura (more layers).
      nombre: `charm`,
      pulso1: [..._([784, 659, 523, 440], 4, {
        ciclo: 1,
        volumen: 11,
        envolvente: -1
      }), {
        cuadros: 10,
        hz: 392,
        ciclo: 1,
        volumen: 10,
        envolvente: -2,
        vibrato: {
          retardo: 2,
          profundidad: .03,
          periodo: 4
        }
      }, h(2), {
        cuadros: 4,
        hz: 784,
        ciclo: 0,
        volumen: 5,
        envolvente: -1
      }, {
        cuadros: 6,
        hz: 1047,
        ciclo: 0,
        volumen: 4,
        envolvente: -1
      }],
      pulso2: [...v(_([784, 659, 523, 440], 4, {
        ciclo: 2,
        volumen: 7,
        envolvente: -1
      }), 2, 4), {
        cuadros: 10,
        hz: 523,
        ciclo: 2,
        volumen: 6,
        envolvente: -2
      }, h(2), {
        cuadros: 4,
        hz: 1175,
        ciclo: 0,
        volumen: 3,
        envolvente: -1
      }, {
        cuadros: 6,
        hz: 1568,
        ciclo: 0,
        volumen: 3,
        envolvente: -1
      }],
      onda: [{
        cuadros: 36,
        hz: 392,
        hastaHz: 330,
        tabla: m,
        nivel: 2
      }, {
        cuadros: 10,
        hz: 330,
        nivel: 3,
        sigue: !0
      }],
      ruido: [h(12), {
        cuadros: 4,
        s: 0,
        r: 0,
        volumen: 4,
        envolvente: -1
      }, h(8), {
        cuadros: 4,
        s: 0,
        r: 0,
        volumen: 3,
        envolvente: -1
      }]
    }, {
      // Thrown earth: short, fast gust.
      nombre: `sand-attack`,
      ruido: [{
        cuadros: 4,
        s: 4,
        r: 2,
        hastaS: 5,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 8,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 10,
        envolvente: -2
      }],
      pulso1: [{
        cuadros: 6,
        hz: 220,
        hastaHz: 120,
        ciclo: 2,
        volumen: 6,
        envolvente: -1
      }]
    }, {
      // Ghost coming out from behind: same family as Malicious (read).
      nombre: `scary-face`,
      pulso1: [{
        cuadros: 10,
        hz: 95,
        hastaHz: 160,
        ciclo: 0,
        volumen: 8,
        envolvente: 0
      }, {
        cuadros: 32,
        hz: 160,
        hastaHz: 70,
        ciclo: 0,
        volumen: 13,
        envolvente: -4,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .16,
          periodo: 2
        }
      }],
      pulso2: [{
        cuadros: 10,
        hz: 140,
        hastaHz: 220,
        ciclo: 2,
        volumen: 5,
        envolvente: 0
      }, {
        cuadros: 32,
        hz: 220,
        hastaHz: 90,
        ciclo: 2,
        volumen: 8,
        envolvente: -4,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .12,
          periodo: 2
        }
      }],
      ruido: [{
        cuadros: 10,
        s: 5,
        r: 4,
        volumen: 6,
        envolvente: 0
      }, {
        cuadros: 32,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 11,
        envolvente: -4,
        sigue: !0
      }],
      onda: [{
        cuadros: 12,
        hz: 40,
        hastaHz: 55,
        tabla: oe,
        nivel: 2
      }, {
        cuadros: 28,
        hz: 55,
        hastaHz: 32,
        nivel: 1,
        sigue: !0
      }, {
        cuadros: 8,
        hz: 32,
        hastaHz: 28,
        nivel: 3,
        sigue: !0
      }]
    }, {
      // Swords spinning around → two clashes at the end.
      nombre: `swords-dance`,
      ruido: [{
        cuadros: 6,
        s: 2,
        r: 1,
        hastaS: 0,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 6,
        s: 1,
        r: 0,
        hastaS: 2,
        volumen: 5,
        envolvente: -2
      }, {
        cuadros: 6,
        s: 2,
        r: 1,
        hastaS: 0,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 6,
        s: 1,
        r: 0,
        volumen: 5,
        envolvente: -2
      }, h(2), {
        cuadros: 2,
        s: 1,
        r: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 4,
        s: 3,
        r: 1,
        volumen: 8,
        envolvente: -2
      }, h(6), {
        cuadros: 2,
        s: 1,
        r: 0,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 5,
        s: 3,
        r: 1,
        volumen: 7,
        envolvente: -2
      }],
      pulso1: [{
        cuadros: 5,
        hz: 1400,
        hastaHz: 900,
        ciclo: 0,
        volumen: 7,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 1100,
        hastaHz: 1600,
        ciclo: 0,
        volumen: 7,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 1500,
        hastaHz: 850,
        ciclo: 0,
        volumen: 7,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 1000,
        hastaHz: 1700,
        ciclo: 0,
        volumen: 7,
        envolvente: -2
      }, h(2), {
        cuadros: 3,
        hz: 980,
        hastaHz: 420,
        ciclo: 0,
        volumen: 12,
        envolvente: -1
      }, h(6), {
        cuadros: 3,
        hz: 1180,
        hastaHz: 480,
        ciclo: 0,
        volumen: 11,
        envolvente: -1
      }],
      pulso2: [{
        cuadros: 5,
        hz: 1900,
        hastaHz: 1200,
        ciclo: 0,
        volumen: 4,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 1600,
        hastaHz: 2100,
        ciclo: 0,
        volumen: 4,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 2000,
        hastaHz: 1100,
        ciclo: 0,
        volumen: 4,
        envolvente: -2
      }, {
        cuadros: 5,
        hz: 1500,
        hastaHz: 2200,
        ciclo: 0,
        volumen: 4,
        envolvente: -2
      }, h(2), {
        cuadros: 2,
        hz: 1480,
        hastaHz: 700,
        ciclo: 0,
        volumen: 6,
        envolvente: -1
      }, h(7), {
        cuadros: 2,
        hz: 1680,
        hastaHz: 750,
        ciclo: 0,
        volumen: 5,
        envolvente: -1
      }]
    }, {
      // Deep drum-like: three chest hits (not an arpeggio).
      nombre: `bulk-up`,
      ruido: [{
        cuadros: 5,
        s: 6,
        r: 5,
        volumen: 14,
        envolvente: -1
      }, h(4), {
        cuadros: 5,
        s: 6,
        r: 5,
        volumen: 14,
        envolvente: -1
      }, h(4), {
        cuadros: 8,
        s: 6,
        r: 5,
        volumen: 15,
        envolvente: -1
      }],
      pulso1: [{
        cuadros: 5,
        hz: 85,
        hastaHz: 48,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }, h(4), {
        cuadros: 5,
        hz: 95,
        hastaHz: 52,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }, h(4), {
        cuadros: 8,
        hz: 110,
        hastaHz: 45,
        ciclo: 2,
        volumen: 14,
        envolvente: -2
      }],
      onda: [{
        cuadros: 5,
        hz: 42,
        hastaHz: 30,
        tabla: oe,
        nivel: 1
      }, h(4), {
        cuadros: 5,
        hz: 45,
        hastaHz: 32,
        tabla: oe,
        nivel: 1
      }, h(4), {
        cuadros: 8,
        hz: 50,
        hastaHz: 28,
        tabla: oe,
        nivel: 1
      }]
    }, {
      // Background aura only (no slot-machine-like arpeggio).
      nombre: `calm-mind`,
      onda: [{
        cuadros: 40,
        hz: 220,
        hastaHz: 380,
        tabla: m,
        nivel: 1
      }, {
        cuadros: 12,
        hz: 380,
        hastaHz: 300,
        nivel: 2,
        sigue: !0
      }],
      pulso2: [{
        cuadros: 48,
        hz: 660,
        hastaHz: 880,
        ciclo: 1,
        volumen: 4,
        envolvente: -5,
        vibrato: {
          retardo: 0,
          profundidad: .03,
          periodo: 6
        }
      }]
    }, {
      nombre: `agility`,
      ruido: [{
        cuadros: 12,
        s: 3,
        r: 1,
        hastaS: 0,
        volumen: 10,
        envolvente: -1
      }],
      pulso1: [..._([784, 1047, 1319, 1760, 2093], 2, {
        ciclo: 0,
        volumen: 11,
        envolvente: -1
      }), {
        cuadros: 8,
        hz: 2349,
        ciclo: 0,
        volumen: 9,
        envolvente: -1
      }]
    }, {
      // Branches / foliage moving (plant).
      nombre: `growth`,
      ruido: [{
        cuadros: 8,
        s: 3,
        r: 1,
        hastaS: 0,
        volumen: 8,
        envolvente: -2
      }, {
        cuadros: 10,
        s: 4,
        r: 2,
        hastaS: 1,
        volumen: 9,
        envolvente: -2
      }, {
        cuadros: 12,
        s: 3,
        r: 1,
        hastaS: 0,
        volumen: 7,
        envolvente: -3
      }],
      pulso1: [{
        cuadros: 8,
        hz: 340,
        hastaHz: 280,
        ciclo: 2,
        volumen: 5,
        envolvente: -2
      }, {
        cuadros: 10,
        hz: 400,
        hastaHz: 320,
        ciclo: 2,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 12,
        hz: 360,
        hastaHz: 260,
        ciclo: 2,
        volumen: 4,
        envolvente: -3
      }],
      pulso2: [{
        cuadros: 10,
        hz: 520,
        hastaHz: 420,
        ciclo: 0,
        volumen: 3,
        envolvente: -2
      }, h(4), {
        cuadros: 12,
        hz: 480,
        hastaHz: 360,
        ciclo: 0,
        volumen: 3,
        envolvente: -3
      }]
    }, {
      // Layered charge: sweeps + sparks + background hum.
      nombre: `focus-energy`,
      pulso1: [{
        cuadros: 6,
        hz: 220,
        hastaHz: 520,
        ciclo: 0,
        volumen: 10,
        envolvente: -1
      }, {
        cuadros: 3,
        hz: 900,
        ciclo: 1,
        volumen: 11,
        envolvente: -1
      }, {
        cuadros: 6,
        hz: 400,
        hastaHz: 900,
        ciclo: 0,
        volumen: 11,
        envolvente: -1
      }, {
        cuadros: 3,
        hz: 1400,
        ciclo: 1,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 10,
        hz: 700,
        hastaHz: 1600,
        ciclo: 0,
        volumen: 13,
        envolvente: -2,
        vibrato: {
          retardo: 0,
          profundidad: .05,
          periodo: 2
        }
      }, {
        cuadros: 4,
        hz: 2100,
        ciclo: 0,
        volumen: 11,
        envolvente: -1
      }],
      pulso2: [{
        cuadros: 6,
        hz: 330,
        hastaHz: 700,
        ciclo: 2,
        volumen: 6,
        envolvente: -1
      }, h(3), {
        cuadros: 6,
        hz: 550,
        hastaHz: 1100,
        ciclo: 2,
        volumen: 7,
        envolvente: -1
      }, h(3), {
        cuadros: 10,
        hz: 900,
        hastaHz: 1900,
        ciclo: 2,
        volumen: 8,
        envolvente: -2
      }, {
        cuadros: 4,
        hz: 2400,
        ciclo: 0,
        volumen: 6,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 6,
        s: 4,
        r: 2,
        volumen: 5,
        envolvente: -2
      }, {
        cuadros: 3,
        s: 1,
        r: 0,
        volumen: 8,
        envolvente: -1
      }, {
        cuadros: 6,
        s: 3,
        r: 1,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 3,
        s: 0,
        r: 0,
        volumen: 9,
        envolvente: -1
      }, {
        cuadros: 14,
        s: 2,
        r: 1,
        hastaS: 0,
        volumen: 7,
        envolvente: -3
      }],
      onda: [{
        cuadros: 28,
        hz: 110,
        hastaHz: 180,
        tabla: m,
        nivel: 2
      }, {
        cuadros: 8,
        hz: 180,
        hastaHz: 220,
        nivel: 3,
        sigue: !0
      }]
    }, {
      // 6 hits timed to the animation (0.08/.30/.48/.62/.72 + boost .80).
      nombre: `belly-drum`,
      ruido: [h(5), {
        cuadros: 4,
        s: 6,
        r: 5,
        volumen: 13,
        envolvente: -1
      }, h(9), {
        cuadros: 4,
        s: 6,
        r: 5,
        volumen: 13,
        envolvente: -1
      }, h(7), {
        cuadros: 4,
        s: 6,
        r: 5,
        volumen: 14,
        envolvente: -1
      }, h(4), {
        cuadros: 4,
        s: 6,
        r: 5,
        volumen: 14,
        envolvente: -1
      }, h(2), {
        cuadros: 4,
        s: 6,
        r: 5,
        volumen: 15,
        envolvente: -1
      }, h(1), {
        cuadros: 8,
        s: 6,
        r: 5,
        hastaS: 4,
        volumen: 15,
        envolvente: -2
      }],
      pulso1: [h(5), {
        cuadros: 4,
        hz: 88,
        hastaHz: 48,
        ciclo: 2,
        volumen: 11,
        envolvente: -1
      }, h(9), {
        cuadros: 4,
        hz: 92,
        hastaHz: 50,
        ciclo: 2,
        volumen: 11,
        envolvente: -1
      }, h(7), {
        cuadros: 4,
        hz: 98,
        hastaHz: 50,
        ciclo: 2,
        volumen: 12,
        envolvente: -1
      }, h(4), {
        cuadros: 4,
        hz: 104,
        hastaHz: 48,
        ciclo: 2,
        volumen: 12,
        envolvente: -1
      }, h(2), {
        cuadros: 4,
        hz: 110,
        hastaHz: 46,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }, h(1), {
        cuadros: 8,
        hz: 120,
        hastaHz: 40,
        ciclo: 2,
        volumen: 14,
        envolvente: -2
      }]
    }, {
      // Rough hardening: rock/shell that locks up.
      nombre: `harden`,
      ruido: [{
        cuadros: 5,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 10,
        s: 4,
        r: 4,
        hastaS: 5,
        volumen: 10,
        envolvente: -2
      }],
      pulso1: [{
        cuadros: 5,
        hz: 180,
        hastaHz: 110,
        ciclo: 2,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 10,
        hz: 140,
        hastaHz: 90,
        ciclo: 2,
        volumen: 10,
        envolvente: -2
      }],
      onda: [{
        cuadros: 12,
        hz: 55,
        hastaHz: 40,
        tabla: oe,
        nivel: 1
      }, {
        cuadros: 6,
        hz: 40,
        nivel: 2,
        sigue: !0
      }]
    }, {
      nombre: `withdraw`,
      pulso1: [{
        cuadros: 8,
        hz: 700,
        hastaHz: 280,
        ciclo: 1,
        volumen: 11,
        envolvente: -1
      }, {
        cuadros: 12,
        hz: 320,
        hastaHz: 140,
        ciclo: 2,
        volumen: 9,
        envolvente: -2
      }],
      ruido: [{
        cuadros: 10,
        s: 4,
        r: 2,
        hastaS: 5,
        volumen: 6,
        envolvente: -2
      }]
    }, {
      // Short, rough buff (not a hit): rises a little and plants itself.
      nombre: `defense-curl`,
      pulso1: [{
        cuadros: 4,
        hz: 220,
        hastaHz: 320,
        ciclo: 2,
        volumen: 11,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 320,
        hastaHz: 380,
        ciclo: 2,
        volumen: 12,
        envolvente: -2
      }],
      pulso2: [{
        cuadros: 4,
        hz: 330,
        hastaHz: 440,
        ciclo: 1,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 440,
        hastaHz: 500,
        ciclo: 1,
        volumen: 7,
        envolvente: -2
      }],
      ruido: [{
        cuadros: 10,
        s: 4,
        r: 3,
        volumen: 5,
        envolvente: -3
      }]
    }, {
      // Energy ball around: sustained hum (not an arpeggio/beep).
      nombre: `protect`,
      pulso1: [{
        cuadros: 8,
        hz: 420,
        hastaHz: 560,
        ciclo: 1,
        volumen: 11,
        envolvente: 0
      }, {
        cuadros: 28,
        hz: 560,
        hastaHz: 480,
        ciclo: 1,
        volumen: 12,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .04,
          periodo: 3
        }
      }],
      pulso2: [{
        cuadros: 8,
        hz: 630,
        hastaHz: 840,
        ciclo: 2,
        volumen: 6,
        envolvente: 0
      }, {
        cuadros: 28,
        hz: 840,
        hastaHz: 700,
        ciclo: 2,
        volumen: 7,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .03,
          periodo: 3
        }
      }],
      onda: [{
        cuadros: 30,
        hz: 140,
        hastaHz: 120,
        tabla: m,
        nivel: 2
      }, {
        cuadros: 10,
        hz: 120,
        hastaHz: 100,
        nivel: 3,
        sigue: !0
      }],
      ruido: [{
        cuadros: 36,
        s: 1,
        r: 0,
        ancho: 7,
        volumen: 4,
        envolvente: -5
      }]
    }, {
      // Xenon-flash-like burst: white discharge + fine hum + echo.
      nombre: `flash`,
      ruido: [{
        cuadros: 2,
        s: 0,
        r: 0,
        volumen: 15,
        envolvente: -1
      }, {
        cuadros: 6,
        s: 0,
        r: 1,
        hastaS: 2,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 8,
        s: 1,
        r: 1,
        hastaS: 3,
        volumen: 6,
        envolvente: -2
      }, h(4), {
        cuadros: 3,
        s: 0,
        r: 0,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 6,
        s: 1,
        r: 1,
        volumen: 3,
        envolvente: -2
      }, h(5), {
        cuadros: 2,
        s: 0,
        r: 0,
        volumen: 3,
        envolvente: -1
      }, {
        cuadros: 5,
        s: 1,
        r: 1,
        volumen: 2,
        envolvente: -2
      }],
      pulso1: [{
        cuadros: 2,
        hz: 2800,
        hastaHz: 4200,
        ciclo: 0,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 3600,
        hastaHz: 2400,
        ciclo: 0,
        volumen: 8,
        envolvente: -2
      }, h(6), {
        cuadros: 2,
        hz: 3200,
        ciclo: 0,
        volumen: 4,
        envolvente: -1
      }, h(7), {
        cuadros: 2,
        hz: 3000,
        ciclo: 0,
        volumen: 2,
        envolvente: -1
      }],
      pulso2: [{
        cuadros: 3,
        hz: 1800,
        hastaHz: 3200,
        ciclo: 1,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 10,
        hz: 2600,
        hastaHz: 1600,
        ciclo: 1,
        volumen: 4,
        envolvente: -3
      }]
    }, {
      // Disable = the light travel that used to be Pain Split.
      nombre: `disable`,
      pulso1: [{
        cuadros: 6,
        hz: 320,
        hastaHz: 640,
        ciclo: 1,
        volumen: 11,
        envolvente: 0
      }, {
        cuadros: 18,
        hz: 640,
        hastaHz: 820,
        ciclo: 1,
        volumen: 10,
        envolvente: -2,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .04,
          periodo: 4
        }
      }, {
        cuadros: 12,
        hz: 760,
        hastaHz: 420,
        ciclo: 1,
        volumen: 6,
        envolvente: -3,
        sigue: !0
      }],
      pulso2: [{
        cuadros: 6,
        hz: 450,
        hastaHz: 880,
        ciclo: 2,
        volumen: 5,
        envolvente: 0
      }, {
        cuadros: 18,
        hz: 880,
        hastaHz: 1100,
        ciclo: 2,
        volumen: 4,
        envolvente: -2,
        sigue: !0
      }, {
        cuadros: 12,
        hz: 1000,
        hastaHz: 560,
        ciclo: 2,
        volumen: 3,
        envolvente: -3,
        sigue: !0
      }],
      onda: [{
        cuadros: 28,
        hz: 140,
        hastaHz: 200,
        tabla: m,
        nivel: 1
      }, {
        cuadros: 12,
        hz: 200,
        hastaHz: 120,
        nivel: 2,
        sigue: !0
      }],
      ruido: [{
        cuadros: 8,
        s: 1,
        r: 1,
        volumen: 3,
        envolvente: -2
      }, {
        cuadros: 16,
        s: 2,
        r: 1,
        ancho: 7,
        volumen: 3,
        envolvente: -3,
        sigue: !0
      }, {
        cuadros: 10,
        s: 1,
        r: 1,
        volumen: 2,
        envolvente: -2,
        sigue: !0
      }]
    }, {
      // Traveling sound projectile: a wave that goes out, passes through and fades away.
      nombre: `supersonic`,
      pulso1: [{
        cuadros: 8,
        hz: 900,
        hastaHz: 1600,
        ciclo: 0,
        volumen: 12,
        envolvente: 0,
        vibrato: {
          retardo: 0,
          profundidad: .12,
          periodo: 2
        }
      }, {
        cuadros: 18,
        hz: 1600,
        hastaHz: 2200,
        ciclo: 0,
        volumen: 11,
        envolvente: -2,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .14,
          periodo: 1
        }
      }, {
        cuadros: 12,
        hz: 2000,
        hastaHz: 1100,
        ciclo: 0,
        volumen: 7,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .1,
          periodo: 2
        }
      }],
      pulso2: [{
        cuadros: 8,
        hz: 600,
        hastaHz: 1100,
        ciclo: 1,
        volumen: 6,
        envolvente: 0
      }, {
        cuadros: 18,
        hz: 1100,
        hastaHz: 1500,
        ciclo: 1,
        volumen: 5,
        envolvente: -2,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .08,
          periodo: 2
        }
      }, {
        cuadros: 12,
        hz: 1400,
        hastaHz: 700,
        ciclo: 1,
        volumen: 3,
        envolvente: -3,
        sigue: !0
      }],
      ruido: [{
        cuadros: 10,
        s: 2,
        r: 1,
        hastaS: 0,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 20,
        s: 1,
        r: 0,
        ancho: 7,
        volumen: 5,
        envolvente: -3,
        sigue: !0
      }, {
        cuadros: 10,
        s: 2,
        r: 1,
        volumen: 3,
        envolvente: -3,
        sigue: !0
      }]
    }, {
      nombre: `mean-look`,
      pulso1: [{
        cuadros: 36,
        hz: 130,
        hastaHz: 90,
        ciclo: 0,
        volumen: 13,
        envolvente: -4,
        vibrato: {
          retardo: 0,
          profundidad: .05,
          periodo: 4
        }
      }],
      pulso2: [{
        cuadros: 36,
        hz: 195,
        hastaHz: 120,
        ciclo: 2,
        volumen: 7,
        envolvente: -4
      }]
    }, {
      // Fast, deep light that flies (short, like the animation).
      nombre: `pain-split`,
      pulso1: [{
        cuadros: 4,
        hz: 220,
        hastaHz: 400,
        ciclo: 1,
        volumen: 11,
        envolvente: 0
      }, {
        cuadros: 10,
        hz: 400,
        hastaHz: 480,
        ciclo: 1,
        volumen: 10,
        envolvente: -2,
        sigue: !0
      }, {
        cuadros: 6,
        hz: 440,
        hastaHz: 260,
        ciclo: 1,
        volumen: 6,
        envolvente: -2,
        sigue: !0
      }],
      pulso2: [{
        cuadros: 4,
        hz: 300,
        hastaHz: 520,
        ciclo: 2,
        volumen: 5,
        envolvente: 0
      }, {
        cuadros: 10,
        hz: 520,
        hastaHz: 600,
        ciclo: 2,
        volumen: 4,
        envolvente: -2,
        sigue: !0
      }, {
        cuadros: 6,
        hz: 560,
        hastaHz: 320,
        ciclo: 2,
        volumen: 3,
        envolvente: -2,
        sigue: !0
      }],
      onda: [{
        cuadros: 14,
        hz: 90,
        hastaHz: 130,
        tabla: m,
        nivel: 1
      }, {
        cuadros: 6,
        hz: 130,
        hastaHz: 85,
        nivel: 2,
        sigue: !0
      }],
      ruido: [{
        cuadros: 6,
        s: 2,
        r: 1,
        volumen: 3,
        envolvente: -2
      }, {
        cuadros: 10,
        s: 2,
        r: 1,
        volumen: 2,
        envolvente: -3,
        sigue: !0
      }]
    }, {
      nombre: `roar`,
      pulso1: [{
        cuadros: 36,
        hz: 160,
        hastaHz: 70,
        ciclo: 0,
        volumen: 14,
        envolvente: -4,
        vibrato: {
          retardo: 0,
          profundidad: .1,
          periodo: 2
        }
      }],
      ruido: [{
        cuadros: 36,
        s: 5,
        r: 3,
        hastaS: 6,
        volumen: 12,
        envolvente: -3
      }]
    }, {
      // A single gust of wind (rises and goes away).
      nombre: `whirlwind`,
      ruido: [{
        cuadros: 10,
        s: 5,
        r: 2,
        hastaS: 1,
        volumen: 6,
        envolvente: 1
      }, {
        cuadros: 28,
        s: 1,
        r: 2,
        hastaS: 4,
        volumen: 13,
        envolvente: -3,
        sigue: !0
      }],
      pulso2: [{
        cuadros: 10,
        hz: 500,
        hastaHz: 950,
        ciclo: 0,
        volumen: 3,
        envolvente: 1
      }, {
        cuadros: 28,
        hz: 950,
        hastaHz: 420,
        ciclo: 0,
        volumen: 6,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: .05,
          periodo: 3
        }
      }]
    }, {
      // Rock Polish: three stone passes and a metallic shine that remains.
      nombre: `rock-polish`,
      pulso1: [{
          cuadros: 6,
          hz: 280,
          hastaHz: 220,
          ciclo: 2,
          volumen: 8,
          envolvente: -1
        },
        h(3), {
          cuadros: 6,
          hz: 350,
          hastaHz: 290,
          ciclo: 2,
          volumen: 8,
          envolvente: -1
        },
        h(3), {
          cuadros: 6,
          hz: 420,
          hastaHz: 360,
          ciclo: 2,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 20,
          hz: 1480,
          hastaHz: 980,
          ciclo: 0,
          volumen: 11,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.02,
            periodo: 4
          }
        }
      ],
      pulso2: [
        h(26), {
          cuadros: 20,
          hz: 1980,
          hastaHz: 1400,
          ciclo: 1,
          volumen: 6,
          envolvente: -3
        }
      ],
      ruido: [{
          cuadros: 6,
          volumen: 9,
          envolvente: -1,
          s: 4,
          r: 3,
          hastaS: 1
        },
        h(3), {
          cuadros: 6,
          volumen: 8,
          envolvente: -1,
          s: 4,
          r: 3,
          hastaS: 1
        },
        h(3), {
          cuadros: 6,
          volumen: 7,
          envolvente: -1,
          s: 4,
          r: 3,
          hastaS: 1
        },
        h(2), {
          cuadros: 2,
          volumen: 13,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        }, {
          cuadros: 16,
          volumen: 7,
          envolvente: -3,
          s: 1,
          r: 1,
          hastaS: 3,
          ancho: 7
        }
      ],
      onda: [
        h(26), {
          cuadros: 16,
          hz: 740,
          hastaHz: 520,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      // Sharpen: two short, deep scrapes. The high register hurt.
      nombre: `sharpen`,
      ruido: [{
          cuadros: 6,
          volumen: 8,
          envolvente: -1,
          s: 6,
          r: 2,
          hastaS: 5
        }, {
          cuadros: 5,
          volumen: 5,
          envolvente: -2,
          s: 5,
          r: 3,
          hastaS: 7,
          sigue: !0
        },
        h(10), {
          cuadros: 6,
          volumen: 8,
          envolvente: -1,
          s: 6,
          r: 2,
          hastaS: 4
        }, {
          cuadros: 5,
          volumen: 5,
          envolvente: -2,
          s: 5,
          r: 3,
          hastaS: 7,
          sigue: !0
        }
      ],
      pulso1: [{
          cuadros: 8,
          hz: 160,
          hastaHz: 90,
          ciclo: 2,
          volumen: 4,
          envolvente: -1
        },
        h(13), {
          cuadros: 8,
          hz: 150,
          hastaHz: 80,
          ciclo: 2,
          volumen: 4,
          envolvente: -1
        }
      ]
    }, {
      // Amnesia: Calm Mind's aura, and at the end the tone rises like a question.
      nombre: `amnesia`,
      pulso2: [{
        cuadros: 28,
        hz: 660,
        hastaHz: 760,
        ciclo: 1,
        volumen: 4,
        envolvente: -5,
        vibrato: {
          retardo: 0,
          profundidad: 0.03,
          periodo: 6
        }
      }, {
        cuadros: 8,
        hz: 760,
        hastaHz: 620,
        ciclo: 1,
        volumen: 4,
        envolvente: -4,
        sigue: !0
      }, {
        cuadros: 12,
        hz: 620,
        hastaHz: 1200,
        ciclo: 1,
        volumen: 6,
        envolvente: -2,
        sigue: !0
      }],
      onda: [{
        cuadros: 28,
        hz: 220,
        hastaHz: 340,
        nivel: 1,
        tabla: m
      }, {
        cuadros: 8,
        hz: 340,
        hastaHz: 260,
        nivel: 2,
        tabla: m,
        sigue: !0
      }, {
        cuadros: 12,
        hz: 260,
        hastaHz: 520,
        nivel: 1,
        tabla: m,
        sigue: !0
      }]
    }, {
      // Acid Armor: something melting, with bubbles.
      nombre: `acid-armor`,
      pulso1: [{
        cuadros: 36,
        hz: 280,
        hastaHz: 80,
        ciclo: 2,
        volumen: 8,
        envolvente: -3,
        vibrato: {
          retardo: 0,
          profundidad: 0.04,
          periodo: 5
        }
      }],
      pulso2: [{
          cuadros: 2,
          hz: 480,
          hastaHz: 260,
          ciclo: 2,
          volumen: 6,
          envolvente: -1
        },
        h(3), {
          cuadros: 2,
          hz: 620,
          hastaHz: 300,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        },
        h(4), {
          cuadros: 2,
          hz: 400,
          hastaHz: 200,
          ciclo: 2,
          volumen: 6,
          envolvente: -1
        },
        h(3), {
          cuadros: 2,
          hz: 700,
          hastaHz: 340,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        },
        h(5), {
          cuadros: 2,
          hz: 360,
          hastaHz: 180,
          ciclo: 2,
          volumen: 6,
          envolvente: -1
        },
        h(3), {
          cuadros: 2,
          hz: 520,
          hastaHz: 240,
          ciclo: 2,
          volumen: 4,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 2,
          volumen: 10,
          envolvente: -1,
          s: 1,
          r: 0,
          hastaS: 3
        },
        h(3), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 2,
          r: 0,
          hastaS: 4
        },
        h(4), {
          cuadros: 2,
          volumen: 11,
          envolvente: -1,
          s: 1,
          r: 0,
          hastaS: 3
        },
        h(3), {
          cuadros: 2,
          volumen: 7,
          envolvente: -1,
          s: 2,
          r: 0,
          hastaS: 4
        },
        h(5), {
          cuadros: 2,
          volumen: 9,
          envolvente: -1,
          s: 1,
          r: 0,
          hastaS: 4
        },
        h(3), {
          cuadros: 2,
          volumen: 6,
          envolvente: -1,
          s: 2,
          r: 0,
          hastaS: 5
        }
      ],
      onda: [{
        cuadros: 36,
        hz: 90,
        hastaHz: 40,
        nivel: 1,
        tabla: m
      }]
    }, {
      // Barrier: it assembles all at once, like glass, and the wall stays humming.
      nombre: `barrier`,
      pulso1: [{
        cuadros: 8,
        hz: 280,
        hastaHz: 700,
        ciclo: 1,
        volumen: 8,
        envolvente: 0
      }, {
        cuadros: 4,
        hz: 1800,
        hastaHz: 900,
        ciclo: 0,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 26,
        hz: 640,
        hastaHz: 520,
        ciclo: 1,
        volumen: 11,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: 0.035,
          periodo: 3
        }
      }],
      pulso2: [{
        cuadros: 8,
        hz: 420,
        hastaHz: 1000,
        ciclo: 0,
        volumen: 4,
        envolvente: 0
      }, {
        cuadros: 4,
        hz: 2400,
        hastaHz: 1200,
        ciclo: 0,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 26,
        hz: 960,
        hastaHz: 780,
        ciclo: 2,
        volumen: 6,
        envolvente: -3,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: 0.03,
          periodo: 3
        }
      }],
      ruido: [{
        cuadros: 8,
        volumen: 6,
        envolvente: 1,
        s: 3,
        r: 1,
        hastaS: 0
      }, {
        cuadros: 3,
        volumen: 15,
        envolvente: -1,
        s: 0,
        r: 0,
        ancho: 7
      }, {
        cuadros: 8,
        volumen: 8,
        envolvente: -2,
        s: 1,
        r: 1,
        hastaS: 3,
        ancho: 7
      }, {
        cuadros: 18,
        volumen: 3,
        envolvente: -4,
        s: 1,
        r: 0,
        ancho: 7,
        sigue: !0
      }],
      onda: [
        h(8), {
          cuadros: 24,
          hz: 160,
          hastaHz: 110,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      // Dragon Dance: Swords Dance's rhythm, with dragons floating instead of swords.
      nombre: `dragon-dance`,
      pulso1: [{
          cuadros: 5,
          hz: 420,
          hastaHz: 280,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.05,
            periodo: 3
          }
        }, {
          cuadros: 5,
          hz: 300,
          hastaHz: 520,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.05,
            periodo: 3
          }
        }, {
          cuadros: 5,
          hz: 480,
          hastaHz: 260,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.05,
            periodo: 3
          }
        }, {
          cuadros: 5,
          hz: 280,
          hastaHz: 560,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.05,
            periodo: 3
          }
        },
        h(2), {
          cuadros: 3,
          hz: 500,
          hastaHz: 220,
          ciclo: 1,
          volumen: 12,
          envolvente: -1,
          vibrato: {
            retardo: 0,
            profundidad: 0.06,
            periodo: 2
          }
        },
        h(6), {
          cuadros: 3,
          hz: 620,
          hastaHz: 260,
          ciclo: 1,
          volumen: 11,
          envolvente: -1,
          vibrato: {
            retardo: 0,
            profundidad: 0.06,
            periodo: 2
          }
        }
      ],
      pulso2: [{
          cuadros: 5,
          hz: 560,
          hastaHz: 380,
          ciclo: 0,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 5,
          hz: 400,
          hastaHz: 680,
          ciclo: 0,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 5,
          hz: 640,
          hastaHz: 360,
          ciclo: 0,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 5,
          hz: 380,
          hastaHz: 720,
          ciclo: 0,
          volumen: 4,
          envolvente: -2
        },
        h(2), {
          cuadros: 2,
          hz: 700,
          hastaHz: 320,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(7), {
          cuadros: 2,
          hz: 820,
          hastaHz: 360,
          ciclo: 0,
          volumen: 4,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 6,
          volumen: 6,
          envolvente: -2,
          s: 3,
          r: 1,
          hastaS: 1
        }, {
          cuadros: 6,
          volumen: 5,
          envolvente: -2,
          s: 2,
          r: 1,
          hastaS: 0
        }, {
          cuadros: 6,
          volumen: 6,
          envolvente: -2,
          s: 3,
          r: 1,
          hastaS: 1
        }, {
          cuadros: 6,
          volumen: 5,
          envolvente: -2,
          s: 2,
          r: 1
        },
        h(2), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 3,
          r: 1
        }, {
          cuadros: 4,
          volumen: 6,
          envolvente: -2,
          s: 4,
          r: 2
        },
        h(6), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 3,
          r: 1
        }, {
          cuadros: 5,
          volumen: 5,
          envolvente: -2,
          s: 4,
          r: 2
        }
      ],
      onda: [{
          cuadros: 20,
          hz: 90,
          hastaHz: 70,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 3,
          hz: 110,
          hastaHz: 70,
          nivel: 1,
          tabla: oe
        },
        h(6), {
          cuadros: 3,
          hz: 120,
          hastaHz: 74,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Nasty Plot: an even clock over the head, and then the rise.
      nombre: `nasty-plot`,
      pulso1: [{
          cuadros: 2,
          hz: 1600,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        },
        h(6), {
          cuadros: 2,
          hz: 1600,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        },
        h(6), {
          cuadros: 2,
          hz: 1600,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        },
        h(6), {
          cuadros: 2,
          hz: 1600,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(4), {
          cuadros: 3,
          hz: 523,
          ciclo: 1,
          volumen: 11,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 659,
          ciclo: 1,
          volumen: 11,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 784,
          ciclo: 1,
          volumen: 12,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 1047,
          ciclo: 1,
          volumen: 12,
          envolvente: -1
        }, {
          cuadros: 10,
          hz: 1319,
          ciclo: 1,
          volumen: 12,
          envolvente: -2
        }
      ],
      pulso2: [
        h(30), {
          cuadros: 3,
          hz: 784,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 988,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 1175,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 1568,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 10,
          hz: 1976,
          ciclo: 2,
          volumen: 5,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        },
        h(6), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        },
        h(6), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        },
        h(6), {
          cuadros: 2,
          volumen: 9,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        }
      ],
      onda: [
        h(30), {
          cuadros: 22,
          hz: 262,
          hastaHz: 392,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      // Quiver Dance: the wings go from slow to fast.
      nombre: `quiver-dance`,
      pulso1: [{
          cuadros: 4,
          hz: 480,
          hastaHz: 700,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        },
        h(4), {
          cuadros: 4,
          hz: 620,
          hastaHz: 860,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        },
        h(2), {
          cuadros: 3,
          hz: 760,
          hastaHz: 1020,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 3,
          hz: 900,
          hastaHz: 1180,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(1), {
          cuadros: 2,
          hz: 1040,
          hastaHz: 1340,
          ciclo: 0,
          volumen: 9,
          envolvente: -1
        },
        h(1), {
          cuadros: 2,
          hz: 1180,
          hastaHz: 1500,
          ciclo: 0,
          volumen: 9,
          envolvente: -1
        }, {
          cuadros: 14,
          hz: 1400,
          hastaHz: 1900,
          ciclo: 0,
          volumen: 9,
          envolvente: -2
        }
      ],
      pulso2: [{
          cuadros: 2,
          hz: 900,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        },
        h(6), {
          cuadros: 2,
          hz: 1080,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        },
        h(4), {
          cuadros: 2,
          hz: 1260,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        },
        h(3), {
          cuadros: 2,
          hz: 1440,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        },
        h(2), {
          cuadros: 2,
          hz: 1620,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        },
        h(1), {
          cuadros: 2,
          hz: 1800,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        }, {
          cuadros: 12,
          hz: 1900,
          hastaHz: 2400,
          ciclo: 0,
          volumen: 4,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 4,
          volumen: 6,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(4), {
          cuadros: 4,
          volumen: 7,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(2), {
          cuadros: 3,
          volumen: 8,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(2), {
          cuadros: 3,
          volumen: 9,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(1), {
          cuadros: 2,
          volumen: 10,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(1), {
          cuadros: 2,
          volumen: 11,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        }, {
          cuadros: 12,
          volumen: 8,
          envolvente: -2,
          s: 1,
          r: 1,
          hastaS: 0
        }
      ]
    }, {
      // Shell Smash: the shell opens all at once.
      nombre: `shell-smash`,
      pulso1: [{
          cuadros: 8,
          hz: 200,
          hastaHz: 120,
          ciclo: 2,
          volumen: 11,
          envolvente: -1
        }, {
          cuadros: 8,
          hz: 160,
          hastaHz: 520,
          ciclo: 2,
          volumen: 10,
          envolvente: 0,
          sigue: !0
        }, {
          cuadros: 4,
          hz: 700,
          hastaHz: 180,
          ciclo: 0,
          volumen: 13,
          envolvente: -1
        },
        h(13), {
          cuadros: 12,
          hz: 280,
          hastaHz: 640,
          ciclo: 1,
          volumen: 12,
          envolvente: -2
        }
      ],
      pulso2: [
        h(21), {
          cuadros: 2,
          hz: 1600,
          hastaHz: 800,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(2), {
          cuadros: 2,
          hz: 1300,
          hastaHz: 800,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(2), {
          cuadros: 2,
          hz: 1000,
          hastaHz: 800,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(2), {
          cuadros: 12,
          hz: 420,
          hastaHz: 900,
          ciclo: 0,
          volumen: 6,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 8,
          volumen: 11,
          envolvente: -1,
          s: 5,
          r: 3,
          hastaS: 6
        }, {
          cuadros: 8,
          volumen: 8,
          envolvente: 1,
          s: 4,
          r: 2,
          hastaS: 1,
          sigue: !0
        }, {
          cuadros: 3,
          volumen: 15,
          envolvente: -1,
          s: 1,
          r: 0,
          ancho: 7
        },
        h(2), {
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 1,
          r: 1,
          ancho: 7
        },
        h(2), {
          cuadros: 2,
          volumen: 6,
          envolvente: -1,
          s: 1,
          r: 1,
          ancho: 7
        },
        h(2), {
          cuadros: 2,
          volumen: 4,
          envolvente: -1,
          s: 1,
          r: 1,
          ancho: 7
        },
        h(2), {
          cuadros: 10,
          volumen: 7,
          envolvente: -2,
          s: 3,
          r: 1,
          hastaS: 0
        }
      ],
      onda: [{
          cuadros: 8,
          hz: 55,
          hastaHz: 42,
          nivel: 1,
          tabla: oe
        },
        h(8), {
          cuadros: 6,
          hz: 90,
          hastaHz: 40,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `splash`,
      pulso1: [{
          cuadros: 5,
          hz: 300,
          hastaHz: 700,
          ciclo: 1,
          volumen: 8,
          envolvente: -1
        },
        h(3), {
          cuadros: 5,
          hz: 420,
          hastaHz: 160,
          ciclo: 2,
          volumen: 9,
          envolvente: -1
        },
        h(2), {
          cuadros: 3,
          hz: 300,
          hastaHz: 180,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }
      ],
      pulso2: [{
        cuadros: 4,
        hz: 500,
        hastaHz: 900,
        ciclo: 0,
        volumen: 3,
        envolvente: -1
      }],
      ruido: [{
          cuadros: 5,
          volumen: 6,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(3), {
          cuadros: 4,
          volumen: 10,
          envolvente: -1,
          s: 3,
          r: 2,
          hastaS: 5
        },
        h(3), {
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 4
        }
      ],
      onda: [
        h(8), {
          cuadros: 5,
          hz: 80,
          hastaHz: 50,
          nivel: 2,
          tabla: oe
        }
      ]
    }, {
      nombre: `strength`,
      pulso1: [{
          cuadros: 5,
          hz: 140,
          hastaHz: 60,
          ciclo: 2,
          volumen: 14,
          envolvente: -1
        },
        h(1), {
          cuadros: 8,
          hz: 90,
          hastaHz: 240,
          ciclo: 2,
          volumen: 12,
          envolvente: -1
        }, {
          cuadros: 18,
          hz: 240,
          hastaHz: 70,
          ciclo: 1,
          volumen: 10,
          envolvente: -3
        }
      ],
      pulso2: [
        h(6), {
          cuadros: 8,
          hz: 140,
          hastaHz: 360,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 14,
          hz: 360,
          hastaHz: 120,
          ciclo: 0,
          volumen: 4,
          envolvente: -3
        }
      ],
      ruido: [{
          cuadros: 4,
          volumen: 15,
          envolvente: -1,
          s: 4,
          r: 2,
          hastaS: 6
        },
        h(2), {
          cuadros: 8,
          volumen: 8,
          envolvente: 1,
          s: 3,
          r: 1,
          hastaS: 1
        }, {
          cuadros: 18,
          volumen: 11,
          envolvente: -2,
          s: 2,
          r: 1,
          hastaS: 5
        }
      ],
      onda: [{
          cuadros: 6,
          hz: 50,
          hastaHz: 36,
          nivel: 1,
          tabla: oe
        },
        h(8), {
          cuadros: 12,
          hz: 70,
          hastaHz: 40,
          nivel: 2,
          tabla: oe
        }
      ]
    }, {
      nombre: `mega-punch`,
      pulso1: [{
          cuadros: 28,
          hz: 70,
          hastaHz: 160,
          ciclo: 2,
          volumen: 8,
          envolvente: 0
        },
        h(2), {
          cuadros: 3,
          hz: 400,
          hastaHz: 180,
          ciclo: 2,
          volumen: 15,
          envolvente: -1
        }, {
          cuadros: 20,
          hz: 150,
          hastaHz: 45,
          ciclo: 2,
          volumen: 15,
          envolvente: -2,
          sigue: !0
        }
      ],
      ruido: [{
          cuadros: 28,
          volumen: 5,
          envolvente: 1,
          s: 5,
          r: 2,
          hastaS: 3
        },
        h(2), {
          cuadros: 2,
          volumen: 14,
          envolvente: -1,
          s: 1,
          r: 0
        }, {
          cuadros: 4,
          volumen: 15,
          envolvente: -1,
          s: 2,
          r: 1
        }, {
          cuadros: 16,
          volumen: 14,
          envolvente: -2,
          s: 5,
          r: 3,
          hastaS: 7
        }
      ],
      onda: [{
          cuadros: 28,
          hz: 42,
          hastaHz: 58,
          nivel: 2,
          tabla: oe
        },
        h(2), {
          cuadros: 16,
          hz: 55,
          hastaHz: 32,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `leaf-blade`,
      pulso1: [{
        cuadros: 6,
        hz: 180,
        hastaHz: 420,
        ciclo: 2,
        volumen: 9,
        envolvente: 0
      }, {
        cuadros: 12,
        hz: 520,
        hastaHz: 160,
        ciclo: 1,
        volumen: 13,
        envolvente: -1
      }],
      pulso2: [
        h(6), {
          cuadros: 10,
          hz: 340,
          hastaHz: 120,
          ciclo: 2,
          volumen: 6,
          envolvente: -1
        }
      ],
      ruido: [{
        cuadros: 6,
        volumen: 6,
        envolvente: 1,
        s: 4,
        r: 1,
        hastaS: 2
      }, {
        cuadros: 4,
        volumen: 12,
        envolvente: -1,
        s: 3,
        r: 1
      }, {
        cuadros: 8,
        volumen: 9,
        envolvente: -2,
        s: 5,
        r: 3,
        hastaS: 7
      }],
      onda: [
        h(6), {
          cuadros: 12,
          hz: 100,
          hastaHz: 48,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `brutal-swing`,
      pulso1: [{
        cuadros: 30,
        hz: 220,
        hastaHz: 120,
        ciclo: 2,
        volumen: 7,
        envolvente: 0,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 3
        }
      }, {
        cuadros: 10,
        hz: 120,
        hastaHz: 90,
        ciclo: 2,
        volumen: 6,
        envolvente: -1
      }],
      pulso2: [{
        cuadros: 30,
        hz: 160,
        hastaHz: 90,
        ciclo: 2,
        volumen: 3,
        envolvente: 0
      }, {
        cuadros: 10,
        hz: 90,
        hastaHz: 70,
        ciclo: 2,
        volumen: 3,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 8,
        volumen: 7,
        envolvente: 1,
        s: 4,
        r: 2,
        hastaS: 2
      }, {
        cuadros: 22,
        volumen: 10,
        envolvente: 0,
        s: 3,
        r: 2,
        hastaS: 3,
        sigue: !0
      }, {
        cuadros: 10,
        volumen: 9,
        envolvente: -1,
        s: 3,
        r: 2,
        hastaS: 5,
        sigue: !0
      }],
      onda: [{
        cuadros: 32,
        hz: 70,
        hastaHz: 52,
        nivel: 2,
        tabla: m
      }, {
        cuadros: 8,
        hz: 52,
        hastaHz: 45,
        nivel: 3,
        tabla: m
      }]
    }, {
      nombre: `egg-bomb`,
      pulso1: [{
        cuadros: 8,
        hz: 180,
        hastaHz: 70,
        ciclo: 2,
        volumen: 15,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 240,
        hastaHz: 90,
        ciclo: 1,
        volumen: 10,
        envolvente: -2
      }],
      ruido: [{
        cuadros: 3,
        volumen: 15,
        envolvente: -1,
        s: 2,
        r: 1,
        hastaS: 5
      }, {
        cuadros: 8,
        volumen: 8,
        envolvente: -2,
        s: 3,
        r: 2
      }],
      onda: [
        h(16), {
          cuadros: 8,
          hz: 70,
          hastaHz: 40,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `mega-kick`,
      pulso1: [{
          cuadros: 28,
          hz: 70,
          hastaHz: 160,
          ciclo: 2,
          volumen: 8,
          envolvente: 0
        },
        h(2), {
          cuadros: 16,
          hz: 90,
          hastaHz: 36,
          ciclo: 2,
          volumen: 15,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 28,
          volumen: 5,
          envolvente: 1,
          s: 5,
          r: 2,
          hastaS: 3
        },
        h(2), {
          cuadros: 6,
          volumen: 14,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 12,
          volumen: 12,
          envolvente: -2,
          s: 7,
          r: 5,
          hastaS: 8
        }
      ],
      onda: [{
          cuadros: 28,
          hz: 42,
          hastaHz: 58,
          nivel: 2,
          tabla: oe
        },
        h(2), {
          cuadros: 16,
          hz: 36,
          hastaHz: 24,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Rolling Kick: three spins in place.
      nombre: `rolling-kick`,
      pulso1: [{
          cuadros: 5,
          hz: 220,
          hastaHz: 480,
          ciclo: 1,
          volumen: 9,
          envolvente: -1
        }, {
          cuadros: 4,
          hz: 420,
          hastaHz: 140,
          ciclo: 2,
          volumen: 11,
          envolvente: -1
        },
        h(3), {
          cuadros: 5,
          hz: 250,
          hastaHz: 520,
          ciclo: 1,
          volumen: 9,
          envolvente: -1
        }, {
          cuadros: 4,
          hz: 420,
          hastaHz: 140,
          ciclo: 2,
          volumen: 11,
          envolvente: -1
        },
        h(3), {
          cuadros: 5,
          hz: 280,
          hastaHz: 560,
          ciclo: 1,
          volumen: 9,
          envolvente: -1
        }, {
          cuadros: 4,
          hz: 420,
          hastaHz: 140,
          ciclo: 2,
          volumen: 11,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 5,
          volumen: 8,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        }, {
          cuadros: 4,
          volumen: 11,
          envolvente: -1,
          s: 3,
          r: 2
        },
        h(3), {
          cuadros: 5,
          volumen: 8,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        }, {
          cuadros: 4,
          volumen: 11,
          envolvente: -1,
          s: 3,
          r: 2
        },
        h(3), {
          cuadros: 5,
          volumen: 8,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        }, {
          cuadros: 4,
          volumen: 11,
          envolvente: -1,
          s: 3,
          r: 2
        }
      ],
      onda: [
        h(5), {
          cuadros: 4,
          hz: 70,
          hastaHz: 48,
          nivel: 2,
          tabla: oe
        },
        h(8), {
          cuadros: 4,
          hz: 70,
          hastaHz: 48,
          nivel: 2,
          tabla: oe
        },
        h(8), {
          cuadros: 4,
          hz: 70,
          hastaHz: 48,
          nivel: 2,
          tabla: oe
        }
      ]
    }, {
      // Hyper Fang: the mouth opens and bites.
      nombre: `hyper-fang`,
      pulso1: [{
          cuadros: 16,
          hz: 160,
          hastaHz: 460,
          ciclo: 2,
          volumen: 8,
          envolvente: 0
        },
        h(5), {
          cuadros: 8,
          hz: 200,
          hastaHz: 55,
          ciclo: 2,
          volumen: 14,
          envolvente: -1
        }
      ],
      pulso2: [
        h(4), {
          cuadros: 12,
          hz: 240,
          hastaHz: 500,
          ciclo: 2,
          volumen: 4,
          envolvente: 0
        }
      ],
      ruido: [{
          cuadros: 16,
          volumen: 5,
          envolvente: 1,
          s: 4,
          r: 2,
          hastaS: 1
        },
        h(2), {
          cuadros: 3,
          volumen: 15,
          envolvente: -1,
          s: 2,
          r: 1
        }, {
          cuadros: 7,
          volumen: 13,
          envolvente: -2,
          s: 5,
          r: 4,
          hastaS: 6
        }
      ],
      onda: [{
          cuadros: 14,
          hz: 50,
          hastaHz: 70,
          nivel: 2,
          tabla: oe
        },
        h(7), {
          cuadros: 8,
          hz: 60,
          hastaHz: 36,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Sonic Boom: a cone of sound that opens up.
      nombre: `sonic-boom`,
      pulso1: [{
        cuadros: 8,
        hz: 900,
        hastaHz: 1700,
        ciclo: 0,
        volumen: 12,
        envolvente: 0,
        vibrato: {
          retardo: 0,
          profundidad: 0.12,
          periodo: 2
        }
      }, {
        cuadros: 16,
        hz: 1700,
        hastaHz: 700,
        ciclo: 0,
        volumen: 11,
        envolvente: -2,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: 0.08,
          periodo: 2
        }
      }],
      pulso2: [{
        cuadros: 8,
        hz: 600,
        hastaHz: 1100,
        ciclo: 1,
        volumen: 6,
        envolvente: 0
      }, {
        cuadros: 16,
        hz: 1100,
        hastaHz: 400,
        ciclo: 1,
        volumen: 6,
        envolvente: -2,
        sigue: !0
      }],
      ruido: [{
        cuadros: 8,
        volumen: 6,
        envolvente: 1,
        s: 1,
        r: 0,
        hastaS: 0,
        ancho: 7
      }, {
        cuadros: 18,
        volumen: 12,
        envolvente: -2,
        s: 2,
        r: 1,
        hastaS: 4,
        sigue: !0
      }],
      onda: [
        h(6), {
          cuadros: 16,
          hz: 140,
          hastaHz: 80,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      nombre: `bone-club`,
      pulso1: [{
        cuadros: 8,
        hz: 260,
        hastaHz: 140,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 8,
        volumen: 9,
        envolvente: -1,
        s: 5,
        r: 2,
        hastaS: 3
      }]
    }, {
      nombre: `bone-rush`,
      pulso1: [{
        cuadros: 8,
        hz: 260,
        hastaHz: 140,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 8,
        volumen: 9,
        envolvente: -1,
        s: 5,
        r: 2,
        hastaS: 3
      }]
    }, {
      nombre: `twineedle`,
      pulso1: [{
        cuadros: 5,
        hz: 640,
        hastaHz: 380,
        ciclo: 1,
        volumen: 10,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 5,
        volumen: 10,
        envolvente: -1,
        s: 3,
        r: 1,
        hastaS: 4
      }]
    }, {
      nombre: `bonemerang`,
      pulso1: [{
        cuadros: 8,
        hz: 260,
        hastaHz: 140,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 8,
        volumen: 9,
        envolvente: -1,
        s: 5,
        r: 2,
        hastaS: 3
      }]
    }, {
      nombre: `pin-missile`,
      pulso1: [{
        cuadros: 5,
        hz: 640,
        hastaHz: 380,
        ciclo: 1,
        volumen: 10,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 5,
        volumen: 10,
        envolvente: -1,
        s: 3,
        r: 1,
        hastaS: 4
      }]
    }, {
      nombre: `icicle-spear`,
      pulso1: [{
        cuadros: 5,
        hz: 420,
        hastaHz: 240,
        ciclo: 1,
        volumen: 10,
        envolvente: -1
      }, {
        cuadros: 10,
        hz: 240,
        hastaHz: 130,
        ciclo: 1,
        volumen: 6,
        envolvente: -2,
        sigue: !0
      }],
      ruido: [{
        cuadros: 5,
        volumen: 10,
        envolvente: -1,
        s: 5,
        r: 1,
        hastaS: 6
      }, {
        cuadros: 10,
        volumen: 5,
        envolvente: -3,
        s: 6,
        r: 1,
        hastaS: 7,
        sigue: !0
      }]
    }, {
      nombre: `spike-cannon`,
      pulso1: [{
        cuadros: 5,
        hz: 540,
        hastaHz: 320,
        ciclo: 1,
        volumen: 10,
        envolvente: -1
      }, {
        cuadros: 10,
        hz: 320,
        hastaHz: 180,
        ciclo: 1,
        volumen: 6,
        envolvente: -2,
        sigue: !0
      }],
      ruido: [{
        cuadros: 5,
        volumen: 10,
        envolvente: -1,
        s: 4,
        r: 1,
        hastaS: 5
      }, {
        cuadros: 10,
        volumen: 5,
        envolvente: -3,
        s: 5,
        r: 1,
        hastaS: 6,
        sigue: !0
      }]
    }, {
      nombre: `rock-blast`,
      pulso1: [{
          cuadros: 8,
          hz: 200,
          hastaHz: 420,
          ciclo: 2,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 8,
          hz: 90,
          hastaHz: 40,
          ciclo: 2,
          volumen: 13,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 8,
          volumen: 7,
          envolvente: -1,
          s: 4,
          r: 1
        },
        h(2), {
          cuadros: 10,
          volumen: 13,
          envolvente: -2,
          s: 6,
          r: 5
        }
      ],
      onda: [{
          cuadros: 8,
          hz: 70,
          hastaHz: 50,
          nivel: 2,
          tabla: oe
        },
        h(2), {
          cuadros: 10,
          hz: 48,
          hastaHz: 32,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `barrage`,
      pulso1: [{
          cuadros: 8,
          hz: 780,
          hastaHz: 280,
          ciclo: 1,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 8,
          hz: 200,
          hastaHz: 70,
          ciclo: 2,
          volumen: 12,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 8,
          volumen: 4,
          envolvente: -2,
          s: 2,
          r: 1,
          hastaS: 4
        },
        h(2), {
          cuadros: 6,
          volumen: 13,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 5
        }
      ],
      onda: [h(10), {
        cuadros: 8,
        hz: 80,
        hastaHz: 45,
        nivel: 1,
        tabla: oe
      }]
    }, {
      nombre: `shadow-bone`,
      pulso1: [{
        cuadros: 8,
        hz: 190,
        hastaHz: 100,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }],
      ruido: [{
        cuadros: 8,
        volumen: 9,
        envolvente: -1,
        s: 6,
        r: 2,
        hastaS: 4
      }]
    }, {
      nombre: `glare`,
      pulso1: [{
          cuadros: 4,
          hz: 280,
          hastaHz: 700,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 4,
          hz: 360,
          hastaHz: 900,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(2), {
          cuadros: 20,
          hz: 640,
          ciclo: 0,
          volumen: 8,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.05,
            periodo: 2
          }
        }
      ],
      pulso2: [
        h(12), {
          cuadros: 20,
          hz: 720,
          ciclo: 0,
          volumen: 6,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.04,
            periodo: 2
          }
        }
      ],
      ruido: [{
          cuadros: 4,
          volumen: 6,
          envolvente: -1,
          s: 3,
          r: 1,
          hastaS: 1
        },
        h(2), {
          cuadros: 4,
          volumen: 6,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(2), {
          cuadros: 20,
          volumen: 4,
          envolvente: -4,
          s: 2,
          r: 6,
          ancho: 7
        }
      ]
    }, {
      nombre: `sing`,
      // Whale song: a smooth sine voice with long rising/falling glides, a low body an octave below,
      // a quieter delayed echo and a soft sea wash
      ...(() => {
        let seno = Array.from({
            length: 32
          }, (e, t) => Math.round(7.5 + 7.5 * Math.sin(t / 32 * Math.PI * 2))),
          // [from Hz, to Hz, frames, wave level (1 loud, 3 soft)]
          tramos = [[170, 180, 6, 3], [180, 300, 28, 1], [300, 290, 16, 1], [290, 210, 22, 1], [210, 380, 30, 1], [380, 300, 14, 1], [300, 250, 12, 2], [250, 240, 6, 3]],
          ondula = {
            retardo: 4,
            profundidad: .012,
            periodo: 11
          },
          // Retriggered once near the end so the fade-out envelope takes effect
          canal = (div, volumen, ciclo) => tramos.map(([hz, hasta, cuadros], i) => ({
            cuadros,
            hz: hz / div,
            hastaHz: hasta / div,
            ciclo,
            volumen,
            envolvente: i === tramos.length - 2 ? -3 : 0,
            vibrato: ondula,
            ...i > 0 && i !== tramos.length - 2 ? {
              sigue: !0
            } : {}
          }));
        return {
          onda: tramos.map(([hz, hasta, cuadros, nivel], i) => ({
            cuadros,
            hz,
            hastaHz: hasta,
            nivel,
            tabla: seno,
            vibrato: ondula,
            ...i > 0 ? {
              sigue: !0
            } : {}
          })),
          pulso1: [h(10), ...canal(1, 2, 2)],
          pulso2: canal(2, 3, 2),
          ruido: [{
            cuadros: 36,
            volumen: 1,
            envolvente: 7,
            s: 11,
            r: 5
          }, {
            cuadros: 100,
            volumen: 5,
            envolvente: -6,
            s: 11,
            r: 5
          }]
        }
      })()
    }, {
      nombre: `alluring-voice`,
      // Short fairy "aah": the voice leaps up an arpeggio to a high note with vibrato, over a sparkle
      ...(() => {
        let ooh = Array.from({
          length: 32
        }, (e, t) => {
          let a = t / 32 * Math.PI * 2;
          return Math.round(7.5 + 6.2 * (Math.sin(a) + .28 * Math.sin(2 * a) + .08 * Math.sin(3 * a)) / 1.2)
        });
        return {
          onda: [{
            cuadros: 4,
            hz: 523,
            hastaHz: 659,
            nivel: 2,
            tabla: ooh
          }, {
            cuadros: 4,
            hz: 659,
            hastaHz: 784,
            nivel: 1,
            tabla: ooh,
            sigue: !0
          }, {
            cuadros: 5,
            hz: 784,
            hastaHz: 1047,
            nivel: 1,
            tabla: ooh,
            sigue: !0
          }, {
            cuadros: 14,
            hz: 1047,
            nivel: 1,
            tabla: ooh,
            sigue: !0,
            vibrato: {
              retardo: 2,
              profundidad: .02,
              periodo: 6
            }
          }, {
            cuadros: 6,
            hz: 1047,
            hastaHz: 988,
            nivel: 2,
            tabla: ooh,
            sigue: !0
          }],
          pulso1: [h(6), {
              cuadros: 3,
              hz: 2093,
              ciclo: 1,
              volumen: 5,
              envolvente: -1
            },
            h(2), {
              cuadros: 3,
              hz: 2637,
              ciclo: 1,
              volumen: 5,
              envolvente: -1
            },
            h(2), {
              cuadros: 4,
              hz: 3136,
              ciclo: 1,
              volumen: 4,
              envolvente: -1
            },
            h(3), {
              cuadros: 8,
              hz: 4186,
              ciclo: 1,
              volumen: 3,
              envolvente: -1
            }
          ],
          pulso2: [{
            cuadros: 30,
            hz: 523,
            ciclo: 2,
            volumen: 3,
            envolvente: -2,
            vibrato: {
              retardo: 6,
              profundidad: .01,
              periodo: 7
            }
          }]
        }
      })()
    }, {
      nombre: `lovely-kiss`,
      pulso1: [{
          cuadros: 2,
          hz: 1800,
          hastaHz: 2600,
          ciclo: 1,
          volumen: 9,
          envolvente: -3
        },
        h(1), {
          cuadros: 5,
          hz: 620,
          hastaHz: 1050,
          ciclo: 2,
          volumen: 8,
          envolvente: -1
        }, {
          cuadros: 12,
          hz: 1050,
          hastaHz: 880,
          ciclo: 2,
          volumen: 6,
          envolvente: -2,
          vibrato: {
            retardo: 2,
            profundidad: 0.03,
            periodo: 4
          }
        }
      ],
      ruido: [{
          cuadros: 2,
          volumen: 10,
          envolvente: -4,
          s: 1,
          r: 1
        },
        h(1), {
          cuadros: 3,
          volumen: 4,
          envolvente: -2,
          s: 2,
          r: 1
        }
      ],
      onda: [h(3), {
        cuadros: 15,
        hz: 523,
        hastaHz: 698,
        nivel: 2,
        tabla: m
      }]
    }, {
      nombre: `lovely-kiss-cae`,
      pulso1: [{
        cuadros: 3,
        hz: 480,
        hastaHz: 900,
        ciclo: 2,
        volumen: 12,
        envolvente: -1
      }, {
        cuadros: 11,
        hz: 900,
        hastaHz: 680,
        ciclo: 2,
        volumen: 11,
        envolvente: -2,
        vibrato: {
          retardo: 2,
          profundidad: 0.04,
          periodo: 4
        }
      }],
      ruido: [{
          cuadros: 2,
          volumen: 13,
          envolvente: -4,
          s: 1,
          r: 1
        },
        h(12), {
          cuadros: 3,
          volumen: 10,
          envolvente: -4,
          s: 1,
          r: 1
        }
      ],
      onda: [h(2), {
        cuadros: 13,
        hz: 440,
        hastaHz: 587,
        nivel: 1,
        tabla: m
      }]
    }, {
      nombre: `slack-off`,
      pulso1: [{
        cuadros: 16,
        hz: 360,
        hastaHz: 90,
        ciclo: 2,
        volumen: 8,
        envolvente: -3,
        vibrato: {
          retardo: 0,
          profundidad: 0.04,
          periodo: 5
        }
      }],
      ruido: [{
        cuadros: 16,
        volumen: 6,
        envolvente: -2,
        s: 3,
        r: 2,
        hastaS: 6
      }],
      onda: [{
        cuadros: 14,
        hz: 120,
        hastaHz: 55,
        nivel: 2,
        tabla: m
      }]
    }, {
      nombre: `smokescreen`,
      pulso1: [{
          cuadros: 6,
          hz: 480,
          hastaHz: 260,
          ciclo: 1,
          volumen: 4,
          envolvente: -1
        },
        h(2), {
          cuadros: 24,
          hz: 240,
          hastaHz: 100,
          ciclo: 2,
          volumen: 3,
          envolvente: -4
        }
      ],
      ruido: [{
        cuadros: 6,
        volumen: 4,
        envolvente: -1,
        s: 2,
        r: 1,
        hastaS: 1
      }, {
        cuadros: 10,
        volumen: 3,
        envolvente: 1,
        s: 4,
        r: 2,
        hastaS: 5
      }, {
        cuadros: 20,
        volumen: 5,
        envolvente: -3,
        s: 5,
        r: 3,
        hastaS: 6,
        sigue: !0
      }],
      onda: [h(10), {
        cuadros: 22,
        hz: 80,
        hastaHz: 48,
        nivel: 2,
        tabla: m
      }]
    }, {
      nombre: `smokescreen-cae`,
      pulso1: [{
        cuadros: 28,
        hz: 230,
        hastaHz: 90,
        ciclo: 2,
        volumen: 3,
        envolvente: -4
      }],
      ruido: [{
        cuadros: 6,
        volumen: 5,
        envolvente: 1,
        s: 4,
        r: 2,
        hastaS: 5
      }, {
        cuadros: 30,
        volumen: 5,
        envolvente: -4,
        s: 5,
        r: 3,
        hastaS: 7,
        sigue: !0
      }],
      onda: [{
        cuadros: 28,
        hz: 76,
        hastaHz: 42,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Seismic Toss: grabs, lifts and shakes.
      nombre: `seismic-toss`,
      pulso1: [{
          cuadros: 8,
          hz: 70,
          hastaHz: 60,
          ciclo: 2,
          volumen: 9,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 80,
          hastaHz: 180,
          ciclo: 2,
          volumen: 11,
          envolvente: -1
        }, {
          cuadros: 5,
          hz: 120,
          hastaHz: 48,
          ciclo: 2,
          volumen: 14,
          envolvente: -1
        },
        h(1), {
          cuadros: 28,
          hz: 64,
          hastaHz: 48,
          ciclo: 2,
          volumen: 10,
          envolvente: -4
        }
      ],
      pulso2: [
        h(8), {
          cuadros: 8,
          hz: 120,
          hastaHz: 240,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 8,
          volumen: 10,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 6,
          volumen: 8,
          envolvente: 1,
          s: 4,
          r: 2,
          hastaS: 1
        },
        h(2), {
          cuadros: 4,
          volumen: 15,
          envolvente: -1,
          s: 5,
          r: 4,
          hastaS: 6
        },
        h(2), {
          cuadros: 3,
          volumen: 13,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 3,
          volumen: 13,
          envolvente: -1,
          s: 7,
          r: 5
        }, {
          cuadros: 3,
          volumen: 12,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 3,
          volumen: 12,
          envolvente: -1,
          s: 7,
          r: 5
        }, {
          cuadros: 3,
          volumen: 11,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 3,
          volumen: 11,
          envolvente: -1,
          s: 7,
          r: 5
        }, {
          cuadros: 3,
          volumen: 10,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 3,
          volumen: 10,
          envolvente: -1,
          s: 7,
          r: 5
        }, {
          cuadros: 3,
          volumen: 9,
          envolvente: -1,
          s: 6,
          r: 5
        }, {
          cuadros: 3,
          volumen: 9,
          envolvente: -1,
          s: 7,
          r: 5
        }
      ],
      onda: [{
          cuadros: 8,
          hz: 40,
          hastaHz: 36,
          nivel: 1,
          tabla: oe
        },
        h(8), {
          cuadros: 6,
          hz: 55,
          hastaHz: 34,
          nivel: 1,
          tabla: oe
        }, {
          cuadros: 20,
          hz: 40,
          hastaHz: 32,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Psywave: five quick waves.
      nombre: `psywave`,
      pulso1: [{
          cuadros: 3,
          hz: 380,
          hastaHz: 980,
          ciclo: 1,
          volumen: 10,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 980,
          hastaHz: 420,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        },
        h(1), {
          cuadros: 3,
          hz: 380,
          hastaHz: 980,
          ciclo: 1,
          volumen: 10,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 980,
          hastaHz: 420,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        },
        h(1), {
          cuadros: 3,
          hz: 380,
          hastaHz: 980,
          ciclo: 1,
          volumen: 10,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 980,
          hastaHz: 420,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        },
        h(1), {
          cuadros: 3,
          hz: 380,
          hastaHz: 980,
          ciclo: 1,
          volumen: 10,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 980,
          hastaHz: 420,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        },
        h(1), {
          cuadros: 3,
          hz: 380,
          hastaHz: 980,
          ciclo: 1,
          volumen: 10,
          envolvente: -1
        }, {
          cuadros: 3,
          hz: 980,
          hastaHz: 420,
          ciclo: 1,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        }
      ],
      pulso2: [{
          cuadros: 6,
          hz: 240,
          hastaHz: 560,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        },
        h(1), {
          cuadros: 6,
          hz: 240,
          hastaHz: 560,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        },
        h(1), {
          cuadros: 6,
          hz: 240,
          hastaHz: 560,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        },
        h(1), {
          cuadros: 6,
          hz: 240,
          hastaHz: 560,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        },
        h(1), {
          cuadros: 6,
          hz: 240,
          hastaHz: 560,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 0,
          ancho: 7
        },
        h(4), {
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 0,
          ancho: 7
        },
        h(4), {
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 0,
          ancho: 7
        },
        h(4), {
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 0,
          ancho: 7
        },
        h(4), {
          cuadros: 3,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 0,
          ancho: 7
        }
      ],
      onda: [{
          cuadros: 5,
          hz: 160,
          hastaHz: 260,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 5,
          hz: 160,
          hastaHz: 260,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 5,
          hz: 160,
          hastaHz: 260,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 5,
          hz: 160,
          hastaHz: 260,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 5,
          hz: 160,
          hastaHz: 260,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      nombre: `super-fang`,
      pulso1: [{
          cuadros: 50,
          hz: 110,
          hastaHz: 380,
          ciclo: 2,
          volumen: 8,
          envolvente: 0,
          vibrato: {
            retardo: 0,
            profundidad: 0.03,
            periodo: 6
          }
        },
        h(2), {
          cuadros: 10,
          hz: 180,
          hastaHz: 42,
          ciclo: 2,
          volumen: 15,
          envolvente: -1
        }
      ],
      pulso2: [
        h(6), {
          cuadros: 42,
          hz: 160,
          hastaHz: 420,
          ciclo: 2,
          volumen: 4,
          envolvente: 0
        },
        h(4), {
          cuadros: 5,
          hz: 240,
          hastaHz: 70,
          ciclo: 2,
          volumen: 6,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 50,
          volumen: 4,
          envolvente: 1,
          s: 5,
          r: 2,
          hastaS: 1
        },
        h(2), {
          cuadros: 4,
          volumen: 15,
          envolvente: -1,
          s: 2,
          r: 1
        }, {
          cuadros: 8,
          volumen: 14,
          envolvente: -2,
          s: 6,
          r: 5,
          hastaS: 6
        }
      ],
      onda: [{
          cuadros: 46,
          hz: 42,
          hastaHz: 64,
          nivel: 2,
          tabla: oe
        },
        h(6), {
          cuadros: 10,
          hz: 70,
          hastaHz: 32,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      nombre: `flail`,
      pulso1: [{
        cuadros: 8,
        hz: 100,
        ciclo: 2,
        volumen: 1,
        envolvente: -1
      }]
    }, {
      // Pay Day: two notes going up, like Mario's coin. It does not spin.
      nombre: `pay-day`,
      pulso1: [{
        cuadros: 3,
        hz: 988,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 1319,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }],
      pulso2: [{
        cuadros: 3,
        hz: 1976,
        ciclo: 2,
        volumen: 5,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 2638,
        ciclo: 2,
        volumen: 5,
        envolvente: -1
      }]
    }, {
      nombre: `pay-day-cae`,
      pulso1: [{
        cuadros: 4,
        hz: 988,
        ciclo: 2,
        volumen: 13,
        envolvente: -1
      }, {
        cuadros: 26,
        hz: 1319,
        ciclo: 2,
        volumen: 13,
        envolvente: -2
      }],
      pulso2: [
        h(8), {
          cuadros: 4,
          hz: 988,
          ciclo: 2,
          volumen: 5,
          envolvente: -1
        }, {
          cuadros: 22,
          hz: 1319,
          ciclo: 2,
          volumen: 5,
          envolvente: -2
        }
      ]
    }, {
      // Thrash: a single normal hit. The code repeats it for each hit.
      nombre: `thrash`,
      ruido: [{
        cuadros: 2,
        s: 1,
        r: 0,
        volumen: 15,
        envolvente: -1
      }, {
        cuadros: 10,
        s: 4,
        r: 2,
        hastaS: 6,
        volumen: 12,
        envolvente: -1
      }],
      pulso1: [{
        cuadros: 12,
        hz: 180,
        hastaHz: 60,
        ciclo: 2,
        volumen: 12,
        envolvente: -1
      }]
    }, {
      // Petal Dance: three passes of leaves and, at the end, the dizziness.
      nombre: `petal-dance`,
      pulso1: [{
          cuadros: 5,
          hz: 520,
          hastaHz: 800,
          ciclo: 0,
          volumen: 7,
          envolvente: -2
        },
        h(3), {
          cuadros: 5,
          hz: 560,
          hastaHz: 830,
          ciclo: 0,
          volumen: 7,
          envolvente: -2
        },
        h(3), {
          cuadros: 5,
          hz: 600,
          hastaHz: 860,
          ciclo: 0,
          volumen: 7,
          envolvente: -2
        },
        h(5), {
          cuadros: 14,
          hz: 640,
          hastaHz: 240,
          ciclo: 1,
          volumen: 6,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.1,
            periodo: 4
          }
        }
      ],
      pulso2: [{
          cuadros: 4,
          hz: 760,
          hastaHz: 500,
          ciclo: 0,
          volumen: 3,
          envolvente: -2
        },
        h(4), {
          cuadros: 4,
          hz: 760,
          hastaHz: 500,
          ciclo: 0,
          volumen: 3,
          envolvente: -2
        },
        h(4), {
          cuadros: 4,
          hz: 760,
          hastaHz: 500,
          ciclo: 0,
          volumen: 3,
          envolvente: -2
        },
        h(6), {
          cuadros: 12,
          hz: 480,
          hastaHz: 200,
          ciclo: 0,
          volumen: 3,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.08,
            periodo: 4
          }
        }
      ],
      ruido: [{
          cuadros: 5,
          volumen: 7,
          envolvente: -1,
          s: 3,
          r: 0,
          hastaS: 1
        },
        h(3), {
          cuadros: 5,
          volumen: 7,
          envolvente: -1,
          s: 3,
          r: 0,
          hastaS: 1
        },
        h(3), {
          cuadros: 5,
          volumen: 7,
          envolvente: -1,
          s: 3,
          r: 0,
          hastaS: 1
        },
        h(5), {
          cuadros: 10,
          volumen: 3,
          envolvente: -3,
          s: 3,
          r: 1
        }
      ]
    }, {
      // Dream Eater: the shadow goes out, reaches the other and comes back. The heal is separate.
      nombre: `dream-eater`,
      pulso1: [{
          cuadros: 20,
          hz: 280,
          hastaHz: 70,
          ciclo: 0,
          volumen: 7,
          envolvente: -3,
          vibrato: {
            retardo: 0,
            profundidad: 0.04,
            periodo: 8
          }
        },
        h(8), {
          cuadros: 20,
          hz: 80,
          hastaHz: 300,
          ciclo: 0,
          volumen: 7,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.04,
            periodo: 7
          }
        }
      ],
      pulso2: [
        h(22), {
          cuadros: 6,
          hz: 140,
          hastaHz: 90,
          ciclo: 0,
          volumen: 3,
          envolvente: -2
        },
        h(4), {
          cuadros: 16,
          hz: 120,
          hastaHz: 260,
          ciclo: 0,
          volumen: 3,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 20,
          volumen: 4,
          envolvente: -3,
          s: 5,
          r: 6
        },
        h(8), {
          cuadros: 18,
          volumen: 4,
          envolvente: -2,
          s: 5,
          r: 4
        }
      ],
      onda: [{
          cuadros: 20,
          hz: 140,
          hastaHz: 60,
          nivel: 1,
          tabla: m
        },
        h(8), {
          cuadros: 20,
          hz: 60,
          hastaHz: 150,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      nombre: `sky-attack`,
      ruido: [{
        cuadros: 5,
        volumen: 7,
        envolvente: -2,
        s: 4,
        r: 2,
        hastaS: 2
      }, h(3), {
        cuadros: 5,
        volumen: 8,
        envolvente: -2,
        s: 4,
        r: 2,
        hastaS: 2
      }, h(3), {
        cuadros: 5,
        volumen: 9,
        envolvente: -2,
        s: 3,
        r: 2,
        hastaS: 1
      }, h(2), {
        cuadros: 5,
        volumen: 10,
        envolvente: -2,
        s: 3,
        r: 2,
        hastaS: 1
      }],
      pulso1: [{
        cuadros: 28,
        hz: 220,
        hastaHz: 440,
        ciclo: 2,
        volumen: 4,
        envolvente: 1
      }]
    }, {
      // Meteor Assault: runs with an aura and leaves stars behind. On impact, the hit.
      nombre: `meteor-assault`,
      pulso1: [{
        cuadros: 28,
        hz: 180,
        hastaHz: 720,
        ciclo: 1,
        volumen: 8,
        envolvente: 0,
        vibrato: {
          retardo: 0,
          profundidad: 0.03,
          periodo: 4
        }
      }, {
        cuadros: 6,
        hz: 140,
        hastaHz: 45,
        ciclo: 2,
        volumen: 14,
        envolvente: -1
      }],
      pulso2: [{
          cuadros: 4,
          hz: 1400,
          hastaHz: 900,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(4), {
          cuadros: 4,
          hz: 1600,
          hastaHz: 1000,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(4), {
          cuadros: 4,
          hz: 1800,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 5,
          envolvente: -1
        },
        h(4), {
          cuadros: 4,
          hz: 2000,
          hastaHz: 1200,
          ciclo: 0,
          volumen: 4,
          envolvente: -1
        }
      ],
      ruido: [{
        cuadros: 28,
        volumen: 4,
        envolvente: -4,
        s: 3,
        r: 1,
        hastaS: 1
      }, {
        cuadros: 6,
        volumen: 13,
        envolvente: -1,
        s: 3,
        r: 1,
        hastaS: 6
      }],
      onda: [{
        cuadros: 28,
        hz: 90,
        hastaHz: 200,
        nivel: 2,
        tabla: m
      }, {
        cuadros: 6,
        hz: 55,
        hastaHz: 34,
        nivel: 1,
        tabla: oe
      }]
    }, {
      nombre: `psystrike`,
      pulso1: [{
        cuadros: 10,
        hz: 220,
        hastaHz: 120,
        ciclo: 2,
        volumen: 5,
        envolvente: 0
      }, {
        cuadros: 60,
        hz: 120,
        hastaHz: 70,
        ciclo: 2,
        volumen: 4,
        envolvente: -6,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 9
        }
      }],
      ruido: [{
        cuadros: 70,
        volumen: 3,
        envolvente: -6,
        s: 6,
        r: 3,
        hastaS: 7
      }],
      onda: [{
        cuadros: 72,
        hz: 55,
        hastaHz: 40,
        nivel: 1,
        tabla: m,
        vibrato: {
          retardo: 0,
          profundidad: 0.05,
          periodo: 12
        }
      }]
    }, {
      // Weather · Sunny Day: an arpeggio that rises and shines, with a warm bed underneath
      nombre: `clima-sol`,
      pulso1: [{
        cuadros: 6,
        hz: 523,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }, {
        cuadros: 6,
        hz: 659,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }, {
        cuadros: 6,
        hz: 784,
        ciclo: 2,
        volumen: 8,
        envolvente: -1
      }, {
        cuadros: 24,
        hz: 1047,
        ciclo: 2,
        volumen: 9,
        envolvente: -2,
        vibrato: {
          retardo: 6,
          profundidad: 0.015,
          periodo: 6
        }
      }],
      pulso2: [
        h(3), {
          cuadros: 6,
          hz: 659,
          ciclo: 1,
          volumen: 4,
          envolvente: -1
        }, {
          cuadros: 6,
          hz: 784,
          ciclo: 1,
          volumen: 4,
          envolvente: -1
        }, {
          cuadros: 6,
          hz: 1047,
          ciclo: 1,
          volumen: 4,
          envolvente: -1
        }, {
          cuadros: 20,
          hz: 1319,
          ciclo: 1,
          volumen: 4,
          envolvente: -2
        }
      ],
      onda: [{
        cuadros: 42,
        hz: 262,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Weather · Snowscape: high little bells falling over a soft wind
      nombre: `clima-nieve`,
      pulso1: [{
        cuadros: 16,
        hz: 2093,
        ciclo: 2,
        volumen: 4,
        envolvente: -5
      }, h(4), {
        cuadros: 16,
        hz: 1760,
        ciclo: 2,
        volumen: 3,
        envolvente: -5
      }, h(6), {
        cuadros: 16,
        hz: 2349,
        ciclo: 2,
        volumen: 3,
        envolvente: -5
      }, h(8), {
        cuadros: 24,
        hz: 1568,
        ciclo: 2,
        volumen: 2,
        envolvente: -6
      }],
      pulso2: [
        h(10), {
          cuadros: 16,
          hz: 2637,
          ciclo: 1,
          volumen: 1,
          envolvente: -5
        },
        h(10), {
          cuadros: 24,
          hz: 2093,
          ciclo: 1,
          volumen: 1,
          envolvente: -6
        }
      ]
    }, {
      // Weather · Fog when set: escaping gas, very subtle
      nombre: `clima-niebla`,
      ruido: [{
        cuadros: 14,
        volumen: 1,
        envolvente: 3,
        s: 0,
        r: 1,
        hastaS: 0
      }, {
        cuadros: 50,
        volumen: 5,
        envolvente: 0,
        s: 0,
        r: 1,
        hastaS: 1,
        sigue: !0
      }, {
        cuadros: 95,
        volumen: 5,
        envolvente: 0,
        s: 1,
        r: 1,
        hastaS: 3,
        sigue: !0
      }]
    }, {
      // Weather · TEMPERATE when set: soft grass / petals arpeggio (only once)
      nombre: `clima-templado`,
      pulso1: [{
        cuadros: 8,
        hz: 392,
        ciclo: 2,
        volumen: 5,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 494,
        ciclo: 2,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 8,
        hz: 587,
        ciclo: 2,
        volumen: 6,
        envolvente: -1
      }, {
        cuadros: 28,
        hz: 784,
        ciclo: 2,
        volumen: 5,
        envolvente: -3,
        vibrato: {
          retardo: 4,
          profundidad: 0.02,
          periodo: 8
        }
      }],
      pulso2: [
        h(6), {
          cuadros: 8,
          hz: 523,
          ciclo: 1,
          volumen: 3,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 659,
          ciclo: 1,
          volumen: 3,
          envolvente: -2
        }, {
          cuadros: 24,
          hz: 880,
          ciclo: 1,
          volumen: 2,
          envolvente: -4
        }
      ],
      onda: [{
        cuadros: 48,
        hz: 196,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Weather · PSYCHIC TERRAIN when set: strange sweep that opens hyperspace (only once)
      nombre: `clima-psiquico`,
      pulso1: [{
        cuadros: 18,
        hz: 220,
        hastaHz: 660,
        ciclo: 2,
        volumen: 6,
        envolvente: 0
      }, {
        cuadros: 10,
        hz: 660,
        hastaHz: 880,
        ciclo: 2,
        volumen: 7,
        envolvente: -1
      }, {
        cuadros: 36,
        hz: 880,
        hastaHz: 440,
        ciclo: 2,
        volumen: 5,
        envolvente: -3,
        vibrato: {
          retardo: 0,
          profundidad: 0.08,
          periodo: 5
        }
      }],
      pulso2: [
        h(8), {
          cuadros: 40,
          hz: 1320,
          hastaHz: 330,
          ciclo: 1,
          volumen: 3,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.12,
            periodo: 4
          }
        }
      ],
      ruido: [{
        cuadros: 12,
        volumen: 1,
        envolvente: 2,
        s: 2,
        r: 4,
        hastaS: 3
      }, {
        cuadros: 40,
        volumen: 3,
        envolvente: -3,
        s: 3,
        r: 5,
        hastaS: 6
      }],
      onda: [{
        cuadros: 56,
        hz: 110,
        hastaHz: 55,
        nivel: 1,
        tabla: m
      }]
    }, {
      // Mega Evolution on entry: rising sweep, arpeggio and a high shine that keeps flickering
      nombre: `megaevolucion`,
      pulso1: [{
        cuadros: 14,
        hz: 262,
        hastaHz: 1047,
        ciclo: 2,
        volumen: 7,
        envolvente: 0
      }, {
        cuadros: 4,
        hz: 1047,
        ciclo: 2,
        volumen: 9,
        envolvente: -1
      }, {
        cuadros: 4,
        hz: 1319,
        ciclo: 2,
        volumen: 9,
        envolvente: -1
      }, {
        cuadros: 4,
        hz: 1568,
        ciclo: 2,
        volumen: 9,
        envolvente: -1
      }, {
        cuadros: 36,
        hz: 2093,
        ciclo: 2,
        volumen: 10,
        envolvente: -2,
        vibrato: {
          retardo: 4,
          profundidad: 0.02,
          periodo: 4
        }
      }],
      pulso2: [
        h(18), {
          cuadros: 3,
          hz: 2637,
          ciclo: 1,
          volumen: 5,
          envolvente: -7
        },
        h(2), {
          cuadros: 3,
          hz: 3136,
          ciclo: 1,
          volumen: 5,
          envolvente: -7
        },
        h(3), {
          cuadros: 3,
          hz: 2637,
          ciclo: 1,
          volumen: 4,
          envolvente: -7
        },
        h(4), {
          cuadros: 3,
          hz: 3520,
          ciclo: 1,
          volumen: 4,
          envolvente: -7
        },
        h(5), {
          cuadros: 3,
          hz: 3136,
          ciclo: 1,
          volumen: 3,
          envolvente: -7
        },
        h(6), {
          cuadros: 3,
          hz: 4186,
          ciclo: 1,
          volumen: 2,
          envolvente: -7
        }
      ],
      ruido: [{
        cuadros: 14,
        volumen: 1,
        envolvente: 4,
        s: 0,
        r: 1,
        hastaS: 0
      }, {
        cuadros: 40,
        volumen: 4,
        envolvente: -3,
        s: 0,
        r: 0,
        hastaS: 2
      }],
      onda: [{
        cuadros: 14,
        hz: 131,
        hastaHz: 262,
        nivel: 2,
        tabla: m
      }, {
        cuadros: 40,
        hz: 262,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Yawn: a lazy yawn that rises a little and slides down, with breath
      nombre: `yawn`,
      pulso1: [{
        cuadros: 8,
        hz: 300,
        hastaHz: 420,
        ciclo: 2,
        volumen: 5,
        envolvente: 0
      }, {
        cuadros: 34,
        hz: 420,
        hastaHz: 200,
        ciclo: 2,
        volumen: 6,
        envolvente: -6,
        vibrato: {
          retardo: 4,
          profundidad: 0.025,
          periodo: 9
        }
      }],
      ruido: [{
        cuadros: 10,
        volumen: 1,
        envolvente: 2,
        s: 5,
        r: 3
      }, {
        cuadros: 32,
        volumen: 4,
        envolvente: -6,
        s: 5,
        r: 3,
        hastaS: 7
      }],
      onda: [{
        cuadros: 42,
        hz: 150,
        hastaHz: 100,
        nivel: 2,
        tabla: m,
        vibrato: {
          retardo: 4,
          profundidad: 0.02,
          periodo: 9
        }
      }]
    }, {
      // Iron Defense: two metal plates that lock (clink, CLANG) and ring
      nombre: `iron-defense`,
      pulso1: [{
          cuadros: 3,
          hz: 2093,
          ciclo: 1,
          volumen: 9,
          envolvente: -1
        },
        h(5), {
          cuadros: 3,
          hz: 1568,
          ciclo: 1,
          volumen: 13,
          envolvente: -1
        }, {
          cuadros: 26,
          hz: 1175,
          ciclo: 1,
          volumen: 10,
          envolvente: -4,
          vibrato: {
            retardo: 2,
            profundidad: 0.015,
            periodo: 3
          }
        }
      ],
      pulso2: [
        h(8), {
          cuadros: 28,
          hz: 1661,
          ciclo: 0,
          volumen: 6,
          envolvente: -4,
          vibrato: {
            retardo: 2,
            profundidad: 0.02,
            periodo: 3
          }
        }
      ],
      ruido: [{
          cuadros: 2,
          volumen: 8,
          envolvente: -1,
          s: 0,
          r: 0
        },
        h(6), {
          cuadros: 2,
          volumen: 12,
          envolvente: -1,
          s: 0,
          r: 0
        }, {
          cuadros: 6,
          volumen: 5,
          envolvente: -1,
          s: 2,
          r: 1
        }
      ],
      onda: [h(8), {
        cuadros: 26,
        hz: 233,
        hastaHz: 220,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Charge: an electric hum that rises with sparks and ends in a bright zing
      nombre: `charge`,
      pulso1: [{
        cuadros: 30,
        hz: 110,
        hastaHz: 880,
        ciclo: 2,
        volumen: 8,
        envolvente: 0,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 2
        }
      }, {
        cuadros: 12,
        hz: 1760,
        ciclo: 1,
        volumen: 10,
        envolvente: -2
      }],
      pulso2: [{
          cuadros: 30,
          hz: 116,
          hastaHz: 930,
          ciclo: 0,
          volumen: 4,
          envolvente: 0,
          vibrato: {
            retardo: 0,
            profundidad: 0.08,
            periodo: 3
          }
        },
        h(2), {
          cuadros: 10,
          hz: 2637,
          ciclo: 0,
          volumen: 5,
          envolvente: -2
        }
      ],
      ruido: [{
        cuadros: 2,
        volumen: 9,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(3), {
        cuadros: 2,
        volumen: 7,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(5), {
        cuadros: 2,
        volumen: 10,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(2), {
        cuadros: 2,
        volumen: 8,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(4), {
        cuadros: 2,
        volumen: 11,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(3), {
        cuadros: 2,
        volumen: 9,
        envolvente: -1,
        s: 0,
        r: 0
      }, h(2), {
        cuadros: 8,
        volumen: 10,
        envolvente: -1,
        s: 0,
        r: 0
      }],
      onda: [{
        cuadros: 40,
        hz: 55,
        hastaHz: 110,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Judgment: light gathers for 0.45 s (rising sweep + sparkles) and at 0.78 s the first column falls
      nombre: `judgment`,
      pulso1: [{
          cuadros: 27,
          hz: 392,
          hastaHz: 1568,
          ciclo: 2,
          volumen: 7,
          envolvente: 0,
          vibrato: {
            retardo: 0,
            profundidad: 0.02,
            periodo: 3
          }
        },
        h(20), {
          cuadros: 6,
          hz: 3136,
          hastaHz: 1047,
          ciclo: 1,
          volumen: 11,
          envolvente: -1
        }, {
          cuadros: 18,
          hz: 1047,
          ciclo: 2,
          volumen: 9,
          envolvente: -3,
          vibrato: {
            retardo: 2,
            profundidad: 0.02,
            periodo: 4
          }
        }
      ],
      pulso2: [{
          cuadros: 3,
          hz: 1047,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 1319,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 1568,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 2093,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 1568,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 2093,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        }, h(1), {
          cuadros: 3,
          hz: 2637,
          ciclo: 1,
          volumen: 5,
          envolvente: -1
        },
        h(20), {
          cuadros: 20,
          hz: 1319,
          ciclo: 0,
          volumen: 6,
          envolvente: -3
        }
      ],
      ruido: [{
          cuadros: 27,
          volumen: 1,
          envolvente: 3,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(20), {
          cuadros: 2,
          volumen: 13,
          envolvente: -1,
          s: 0,
          r: 0
        }, {
          cuadros: 14,
          volumen: 7,
          envolvente: -2,
          s: 3,
          r: 2,
          hastaS: 6
        }
      ],
      onda: [{
          cuadros: 27,
          hz: 131,
          hastaHz: 262,
          nivel: 2,
          tabla: m
        },
        h(20), {
          cuadros: 24,
          hz: 262,
          hastaHz: 196,
          nivel: 2,
          tabla: m
        }
      ]
    }, {
      nombre: `lluvia-gota-1`,
      pulso1: [{
        cuadros: 2,
        hz: 2300,
        hastaHz: 1300,
        ciclo: 1,
        volumen: 4,
        envolvente: -7
      }]
    }, {
      nombre: `lluvia-gota-2`,
      pulso1: [{
        cuadros: 2,
        hz: 1900,
        hastaHz: 1050,
        ciclo: 1,
        volumen: 4,
        envolvente: -7
      }]
    }, {
      nombre: `lluvia-gota-3`,
      pulso1: [{
        cuadros: 2,
        hz: 1600,
        hastaHz: 900,
        ciclo: 1,
        volumen: 3,
        envolvente: -7
      }]
    }, {
      nombre: `lluvia-gota-4`,
      pulso1: [{
        cuadros: 2,
        hz: 2600,
        hastaHz: 1500,
        ciclo: 1,
        volumen: 3,
        envolvente: -7
      }]
    }, {
      nombre: `lluvia-gota-5`,
      pulso1: [{
        cuadros: 2,
        hz: 1400,
        hastaHz: 800,
        ciclo: 1,
        volumen: 3,
        envolvente: -7
      }]
    }, {
      // Rain: soft hiss bed, 2 s, chains with no gap
      nombre: `lluvia-cama`,
      ruido: [{
        cuadros: 120,
        volumen: 2,
        envolvente: 0,
        s: 1,
        r: 1,
        hastaS: 1
      }]
    }, {
      // Sand: gusts that rise and fall (randomly overlapping)
      nombre: `arena-rafaga-1`,
      ruido: [{
        cuadros: 90,
        volumen: 1,
        envolvente: 1,
        s: 7,
        r: 4,
        hastaS: 6
      }, {
        cuadros: 120,
        volumen: 3,
        envolvente: -1,
        s: 6,
        r: 4,
        hastaS: 7,
        sigue: !0
      }]
    }, {
      nombre: `arena-rafaga-2`,
      ruido: [{
        cuadros: 70,
        volumen: 1,
        envolvente: 1,
        s: 7,
        r: 3,
        hastaS: 5
      }, {
        cuadros: 100,
        volumen: 3,
        envolvente: -1,
        s: 5,
        r: 3,
        hastaS: 7,
        sigue: !0
      }]
    }, {
      nombre: `arena-rafaga-3`,
      ruido: [{
        cuadros: 110,
        volumen: 1,
        envolvente: 1,
        s: 8,
        r: 4,
        hastaS: 6
      }, {
        cuadros: 130,
        volumen: 2,
        envolvente: -1,
        s: 6,
        r: 4,
        hastaS: 8,
        sigue: !0
      }]
    }, {
      nombre: `arena-silbido`,
      pulso1: [{
        cuadros: 50,
        hz: 360,
        hastaHz: 520,
        ciclo: 0,
        volumen: 1,
        envolvente: 1,
        vibrato: {
          retardo: 0,
          profundidad: 0.05,
          periodo: 9
        }
      }, {
        cuadros: 60,
        hz: 520,
        hastaHz: 330,
        ciclo: 0,
        volumen: 3,
        envolvente: -2,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: 0.05,
          periodo: 9
        }
      }]
    }, {
      nombre: `nieve-copo-1`,
      pulso1: [{
        cuadros: 22,
        hz: 1568,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 1568,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    }, {
      nombre: `nieve-copo-2`,
      pulso1: [{
        cuadros: 22,
        hz: 1760,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 1760,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    }, {
      nombre: `nieve-copo-3`,
      pulso1: [{
        cuadros: 22,
        hz: 2093,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 2093,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    }, {
      nombre: `nieve-copo-4`,
      pulso1: [{
        cuadros: 22,
        hz: 2349,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 2349,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    }, {
      nombre: `nieve-copo-5`,
      pulso1: [{
        cuadros: 22,
        hz: 2637,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 2637,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    }, {
      nombre: `nieve-copo-6`,
      pulso1: [{
        cuadros: 22,
        hz: 3136,
        ciclo: 2,
        volumen: 3,
        envolvente: -6
      }],
      pulso2: [h(5), {
        cuadros: 18,
        hz: 3136,
        ciclo: 1,
        volumen: 1,
        envolvente: -6
      }]
    },
    // Electric field: one little bolt each. Short crackle of metallic noise (width 7) that
    // alternates in pitch frame by frame, like the electric sand's (`electrico`), with a high
    // click at the start. They last 3 to 8 frames; clima.js sets their volume by distance.
    {
      nombre: `electro-chispa-1`,
      ruido: Array.from({
        length: 5
      }, (e, t) => ({
        cuadros: 1,
        s: t % 2 == 0 ? 1 : 2,
        r: t % 2 == 0 ? 1 : 2,
        ancho: 7,
        volumen: 9,
        envolvente: -2,
        sigue: t > 0
      })),
      pulso1: [{
        cuadros: 1,
        hz: 1500,
        ciclo: 0,
        volumen: 6,
        envolvente: -2
      }, {
        cuadros: 1,
        hz: 620,
        volumen: 6,
        sigue: !0
      }, {
        cuadros: 1,
        hz: 1500,
        volumen: 6,
        sigue: !0
      }]
    }, {
      nombre: `electro-chispa-2`,
      ruido: Array.from({
        length: 4
      }, (e, t) => ({
        cuadros: 1,
        s: t % 2 == 0 ? 2 : 1,
        r: t % 2 == 0 ? 0 : 1,
        ancho: 7,
        volumen: 9,
        envolvente: -2,
        sigue: t > 0
      })),
      pulso1: [{
        cuadros: 2,
        hz: 2400,
        hastaHz: 900,
        ciclo: 0,
        volumen: 5,
        envolvente: -2
      }]
    }, {
      nombre: `electro-chispa-3`,
      ruido: Array.from({
        length: 6
      }, (e, t) => ({
        cuadros: 1,
        s: t % 2 == 0 ? 1 : 3,
        r: 1,
        ancho: 7,
        volumen: 8,
        envolvente: -1,
        sigue: t > 0
      }))
    }, {
      nombre: `electro-chispa-4`,
      ruido: Array.from({
        length: 8
      }, (e, t) => ({
        cuadros: 1,
        s: t % 2 == 0 ? 2 : 1,
        r: t % 2 == 0 ? 1 : 2,
        ancho: 7,
        volumen: 8,
        envolvente: -1,
        sigue: t > 0
      })),
      pulso1: [{
        cuadros: 4,
        hz: 3000,
        hastaHz: 700,
        ciclo: 0,
        volumen: 5,
        envolvente: -2
      }]
    }, {
      nombre: `electro-chispa-5`,
      ruido: [{
        cuadros: 1,
        s: 0,
        r: 0,
        ancho: 7,
        volumen: 9,
        envolvente: -3
      }, {
        cuadros: 2,
        s: 2,
        r: 1,
        ancho: 7,
        volumen: 6,
        envolvente: -3,
        sigue: !0
      }],
      pulso1: [{
        cuadros: 1,
        hz: 3200,
        ciclo: 0,
        volumen: 5,
        envolvente: -3
      }]
    }, {
      nombre: `electro-chispa-6`,
      ruido: [{
          cuadros: 1,
          s: 0,
          r: 1,
          ancho: 15,
          volumen: 8,
          envolvente: -2
        },
        ...Array.from({
          length: 4
        }, (e, t) => ({
          cuadros: 1,
          s: t % 2 == 0 ? 2 : 1,
          r: 1,
          ancho: 7,
          volumen: 8,
          envolvente: -2,
          sigue: !0
        }))
      ],
      pulso1: [{
        cuadros: 1,
        hz: 620,
        ciclo: 0,
        volumen: 5,
        envolvente: -2
      }, {
        cuadros: 1,
        hz: 1500,
        volumen: 5,
        sigue: !0
      }]
    }, {
      nombre: `focus-punch`,
      pulso1: [{
        cuadros: 52,
        hz: 110,
        hastaHz: 420,
        ciclo: 2,
        volumen: 6,
        envolvente: 1,
        vibrato: {
          retardo: 0,
          profundidad: 0.03,
          periodo: 5
        }
      }],
      ruido: [{
        cuadros: 52,
        volumen: 2,
        envolvente: 2,
        s: 6,
        r: 3,
        hastaS: 3
      }],
      onda: [{
        cuadros: 52,
        hz: 55,
        hastaHz: 110,
        nivel: 2,
        tabla: m
      }]
    }, {
      // Bide: a deep sphere that pulses, and then returns a straight hit.
      nombre: `bide`,
      pulso1: [{
          cuadros: 6,
          hz: 160,
          hastaHz: 120,
          ciclo: 2,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.03,
            periodo: 3
          }
        },
        h(4), {
          cuadros: 6,
          hz: 150,
          hastaHz: 120,
          ciclo: 2,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.03,
            periodo: 3
          }
        },
        h(4), {
          cuadros: 6,
          hz: 140,
          hastaHz: 120,
          ciclo: 2,
          volumen: 8,
          envolvente: -2,
          vibrato: {
            retardo: 0,
            profundidad: 0.03,
            periodo: 3
          }
        },
        h(4), {
          cuadros: 8,
          hz: 200,
          hastaHz: 50,
          ciclo: 2,
          volumen: 14,
          envolvente: -1
        }
      ],
      pulso2: [{
          cuadros: 6,
          hz: 240,
          hastaHz: 180,
          ciclo: 1,
          volumen: 4,
          envolvente: -2
        },
        h(4), {
          cuadros: 6,
          hz: 230,
          hastaHz: 180,
          ciclo: 1,
          volumen: 4,
          envolvente: -2
        },
        h(4), {
          cuadros: 6,
          hz: 220,
          hastaHz: 180,
          ciclo: 1,
          volumen: 4,
          envolvente: -2
        },
        h(4), {
          cuadros: 8,
          hz: 300,
          hastaHz: 90,
          ciclo: 0,
          volumen: 6,
          envolvente: -2
        }
      ],
      ruido: [{
          cuadros: 5,
          volumen: 4,
          envolvente: -2,
          s: 2,
          r: 1,
          ancho: 7
        },
        h(5), {
          cuadros: 5,
          volumen: 4,
          envolvente: -2,
          s: 2,
          r: 1,
          ancho: 7
        },
        h(5), {
          cuadros: 5,
          volumen: 4,
          envolvente: -2,
          s: 2,
          r: 1,
          ancho: 7
        },
        h(5), {
          cuadros: 4,
          volumen: 15,
          envolvente: -1,
          s: 3,
          r: 1,
          hastaS: 5
        }, {
          cuadros: 10,
          volumen: 8,
          envolvente: -2,
          s: 2,
          r: 1,
          hastaS: 4
        }
      ],
      onda: [{
          cuadros: 6,
          hz: 70,
          hastaHz: 50,
          nivel: 2,
          tabla: m
        },
        h(4), {
          cuadros: 6,
          hz: 70,
          hastaHz: 50,
          nivel: 2,
          tabla: m
        },
        h(4), {
          cuadros: 6,
          hz: 70,
          hastaHz: 50,
          nivel: 2,
          tabla: m
        },
        h(4), {
          cuadros: 8,
          hz: 60,
          hastaHz: 34,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Perish Song: a deep melody, a tick and the bell that starts the count.
      nombre: `perish-song`,
      pulso1: [{
          cuadros: 8,
          hz: 392,
          ciclo: 1,
          volumen: 9,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 349,
          ciclo: 1,
          volumen: 9,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 330,
          ciclo: 1,
          volumen: 9,
          envolvente: -2
        }, {
          cuadros: 12,
          hz: 262,
          ciclo: 1,
          volumen: 9,
          envolvente: -2
        },
        h(2), {
          cuadros: 2,
          hz: 1200,
          hastaHz: 700,
          ciclo: 0,
          volumen: 8,
          envolvente: -1
        },
        h(4), {
          cuadros: 20,
          hz: 110,
          hastaHz: 55,
          ciclo: 2,
          volumen: 13,
          envolvente: -4,
          vibrato: {
            retardo: 0,
            profundidad: 0.02,
            periodo: 6
          }
        }
      ],
      pulso2: [{
          cuadros: 8,
          hz: 470,
          ciclo: 2,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 418,
          ciclo: 2,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 8,
          hz: 396,
          ciclo: 2,
          volumen: 4,
          envolvente: -2
        }, {
          cuadros: 12,
          hz: 314,
          ciclo: 2,
          volumen: 4,
          envolvente: -2
        },
        h(8), {
          cuadros: 14,
          hz: 165,
          hastaHz: 80,
          ciclo: 2,
          volumen: 5,
          envolvente: -4
        }
      ],
      ruido: [
        h(38), {
          cuadros: 2,
          volumen: 12,
          envolvente: -1,
          s: 0,
          r: 0,
          ancho: 7
        },
        h(4), {
          cuadros: 18,
          volumen: 8,
          envolvente: -3,
          s: 6,
          r: 5
        }
      ],
      onda: [{
          cuadros: 8,
          hz: 196,
          nivel: 2,
          tabla: m
        }, {
          cuadros: 8,
          hz: 174,
          nivel: 2,
          tabla: m
        }, {
          cuadros: 8,
          hz: 165,
          nivel: 2,
          tabla: m
        }, {
          cuadros: 12,
          hz: 131,
          nivel: 2,
          tabla: m
        },
        h(8), {
          cuadros: 18,
          hz: 55,
          hastaHz: 36,
          nivel: 1,
          tabla: oe
        }
      ]
    }, {
      // Mist: the veil enters and stays. There is no hit.
      nombre: `mist`,
      pulso1: [{
        cuadros: 16,
        hz: 220,
        hastaHz: 140,
        ciclo: 1,
        volumen: 4,
        envolvente: -2
      }, {
        cuadros: 28,
        hz: 140,
        hastaHz: 100,
        ciclo: 2,
        volumen: 4,
        envolvente: -4,
        sigue: !0,
        vibrato: {
          retardo: 0,
          profundidad: 0.02,
          periodo: 8
        }
      }],
      pulso2: [
        h(16), {
          cuadros: 24,
          hz: 210,
          hastaHz: 150,
          ciclo: 1,
          volumen: 2,
          envolvente: -4,
          sigue: !0
        }
      ],
      ruido: [{
        cuadros: 16,
        volumen: 3,
        envolvente: 1,
        s: 4,
        r: 2,
        hastaS: 5
      }, {
        cuadros: 28,
        volumen: 6,
        envolvente: -4,
        s: 5,
        r: 3,
        hastaS: 6,
        sigue: !0
      }],
      onda: [{
        cuadros: 16,
        hz: 90,
        hastaHz: 60,
        nivel: 3,
        tabla: m
      }, {
        cuadros: 24,
        hz: 60,
        hastaHz: 42,
        nivel: 2,
        tabla: m,
        sigue: !0
      }]
    }, {
      nombre: `kinesis`,
      onda: [{
        cuadros: 30,
        hz: 240,
        hastaHz: 620,
        nivel: 1,
        tabla: m,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 6
        }
      }, {
        cuadros: 10,
        hz: 620,
        hastaHz: 760,
        nivel: 2,
        tabla: m,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 6
        },
        sigue: !0
      }, {
        cuadros: 8,
        hz: 760,
        hastaHz: 860,
        nivel: 3,
        tabla: m,
        vibrato: {
          retardo: 0,
          profundidad: 0.06,
          periodo: 6
        },
        sigue: !0
      }],
      pulso2: [{
        cuadros: 48,
        hz: 360,
        hastaHz: 1100,
        ciclo: 0,
        volumen: 5,
        envolvente: -5,
        vibrato: {
          retardo: 0,
          profundidad: 0.05,
          periodo: 7
        }
      }]
    }, {
      nombre: `double-team`,
      pulso1: [{
          cuadros: 6,
          hz: 420,
          hastaHz: 1100,
          ciclo: 0,
          volumen: 11,
          envolvente: -1
        },
        h(1), {
          cuadros: 5,
          hz: 700,
          hastaHz: 1500,
          ciclo: 0,
          volumen: 7,
          envolvente: -1
        }
      ],
      pulso2: [{
          cuadros: 5,
          hz: 600,
          hastaHz: 1400,
          ciclo: 0,
          volumen: 4,
          envolvente: -1
        },
        h(2), {
          cuadros: 4,
          hz: 1000,
          hastaHz: 1800,
          ciclo: 0,
          volumen: 3,
          envolvente: -1
        }
      ],
      ruido: [{
          cuadros: 6,
          volumen: 11,
          envolvente: -1,
          s: 2,
          r: 1,
          hastaS: 0
        },
        h(1), {
          cuadros: 5,
          volumen: 7,
          envolvente: -1,
          s: 1,
          r: 1,
          hastaS: 0
        }
      ]
    }, {
      nombre: `rest`,
      pulso1: [{
          cuadros: 8,
          hz: 500,
          hastaHz: 180,
          ciclo: 1,
          volumen: 5,
          envolvente: -2
        },
        h(4), {
          cuadros: 10,
          hz: 90,
          hastaHz: 130,
          ciclo: 2,
          volumen: 6,
          envolvente: -2
        },
        h(2), {
          cuadros: 12,
          hz: 130,
          hastaHz: 85,
          ciclo: 2,
          volumen: 5,
          envolvente: -3
        }
      ],
      ruido: [{
          cuadros: 8,
          volumen: 5,
          envolvente: -2,
          s: 2,
          r: 1,
          hastaS: 5
        },
        h(4), {
          cuadros: 10,
          volumen: 3,
          envolvente: -3,
          s: 5,
          r: 3
        },
        h(2), {
          cuadros: 12,
          volumen: 4,
          envolvente: -3,
          s: 5,
          r: 3
        }
      ],
      onda: [
        h(12), {
          cuadros: 10,
          hz: 45,
          hastaHz: 60,
          nivel: 2,
          tabla: m
        },
        h(2), {
          cuadros: 12,
          hz: 60,
          hastaHz: 42,
          nivel: 3,
          tabla: m,
          sigue: !0
        }
      ]
    }
  ],
  Ke = 1.0594630943592953,
  qe = 69,
  Je = 128;

function Ye() {
  let e = Array(Je).fill(0);
  e[qe] = 440;
  for (let t = 70; t < Je; t++) e[t] = (e[t - 1] ?? 0) * Ke;
  for (let t = 68; t >= 0; t--) e[t] = (e[t + 1] ?? 0) / Ke;
  return e
}
var Xe = Ye();

function Ze(e) {
  let t = Xe[Math.round(e)];
  if (t === void 0) throw Error(window.PR_CONSOLA.texto(`notaFueraRango`, [e]));
  return t
}
var Qe = {
  c: 0,
  d: 2,
  e: 4,
  f: 5,
  g: 7,
  a: 9,
  b: 11
};

function $e(e) {
  return Qe[e]
}
var y = e => e.tempoEnMuestras ?? e.cuadrosPorFila * 735,
  et = e => e.filas * y(e),
  tt = {
    1: 16,
    2: 8,
    4: 4,
    8: 2,
    16: 1
  };

function b(e, t, n, r) {
  let i = e ? tt[Number(e)] : r;
  if (i === void 0) throw Error(window.PR_CONSOLA.texto(`figuraInvalida`, [e]));
  let a = t ? i * 1.5 : i;
  for (let e of (n ?? ``).split(`&`).filter(Boolean)) a += b(e.replace(`.`, ``), e.endsWith(`.`) ? `.` : ``, ``, r);
  if (!Number.isInteger(a)) throw Error(window.PR_CONSOLA.texto(`figuraNoEntera`, [e, t]));
  return a
}
var nt = String.raw`(\d+)?(\.)?((?:&\d+\.?)*)`,
  rt = new RegExp(String.raw`\s+|\||o(\d)|([<>])|l(\d+)(\.)?|@(\d+)|r${nt}|([a-z])([+#-]?)${nt}`, `y`);

function it(e, t, n, r) {
  e.eventos.push({
    fila: e.fila,
    filas: t,
    nota: n,
    ...r ? {
      golpe: r
    } : {},
    instrumento: e.instrumento
  }), e.fila += t
}

function at(e, t, n) {
  if (e[1] !== void 0) t.octava = Number(e[1]);
  else if (e[2] !== void 0) t.octava += e[2] === `>` ? 1 : -1;
  else if (e[3] !== void 0) t.largo = b(e[3], e[4], ``, t.largo);
  else if (e[5] !== void 0) t.instrumento = Number(e[5]);
  else if (e[0].startsWith(`r`)) it(t, b(e[6], e[7], e[8], t.largo), null);
  else if (e[9] !== void 0) {
    let r = b(e[11], e[12], e[13], t.largo);
    if (n) {
      if (e[10]) return !1;
      it(t, r, null, e[9])
    } else {
      let n = $e(e[9]);
      if (n === void 0) return !1;
      let i = e[10] === `-` ? -1 : +!!e[10];
      it(t, r, 12 * (t.octava + 1) + n + i)
    }
  }
  return !0
}

function x(e, t = !1) {
  let n = {
      octava: 4,
      largo: 2,
      instrumento: 0,
      fila: 0,
      eventos: []
    },
    r = 0;
  for (; r < e.length;) {
    rt.lastIndex = r;
    let i = rt.exec(e);
    if (!i || !at(i, n, t)) throw Error(window.PR_CONSOLA.texto(`mmlInvalido`, [r, e.slice(r,r+12)]));
    r = rt.lastIndex
  }
  return n.eventos
}

function ot(e) {
  let t = e.at(-1);
  return t ? t.fila + t.filas : 0
}

function st(e) {
  let t = y(e);
  if (!Number.isInteger(t) || t <= 0) throw Error(window.PR_CONSOLA.texto(`filaNoEntera`, [e.nombre, t]));
  for (let [t, n] of [
      [`melodia`, e.melodia],
      [`armonia`, e.armonia],
      [`bajo`, e.bajo],
      [`bateria`, e.bateria]
    ]) {
    let r = ot(n);
    if (r !== e.filas) throw Error(window.PR_CONSOLA.texto(`duracionLoop`, [e.nombre, t, r, e.filas]))
  }
}

function S(e, t) {
  let n = /^([a-g][+-]?)(\d)$/.exec(e);
  if (!n) throw Error(window.PR_CONSOLA.texto(`notaInvalida`, [e]));
  return `o${n[2]} ${n[1]}${t}`
}

function ct(e, t) {
  return t.map(([t, n]) => S(e[t] ?? ``, n)).join(` `)
}
var lt = [`c`, `c+`, `d`, `d+`, `e`, `f`, `f+`, `g`, `g+`, `a`, `a+`, `b`];

function ut(e, t) {
  if (!Number.isInteger(e) || e < 12 || e > 119) throw Error(window.PR_CONSOLA.texto(`notaMidiInvalida`, [e]));
  return `o${Math.floor(e/12)-1} ${lt[e%12]??`c`}${t}`
}

function C(e, t) {
  return t + ((e - t) % 12 + 12) % 12
}

function dt(e, t) {
  return t.map(t => typeof t == `string` ? t : ut(e + t[0], t[1])).join(` `)
}

function ft(e, t, n) {
  let r = e => n.map(t => t[e]).join(` | `);
  return {
    nombre: e,
    cuadrosPorFila: t / 735,
    tempoEnMuestras: t,
    filas: n.length * 16,
    melodia: x(r(`melodia`)),
    armonia: x(r(`armonia`)),
    bajo: x(r(`bajo`)),
    bateria: x(r(`bateria`), !0)
  }
}

function w(e, t) {
  return t.replace(/\bn(\d+\.?)/g, (t, n) => ut(e, n))
}

function T(e, t, n, r, i = `r1`) {
  let a = t => typeof t == `string` ? t : t(e);
  return {
    bajo: t(e),
    armonia: a(n),
    melodia: a(i),
    bateria: r
  }
}
var E = 35,
  D = 31,
  O = 42,
  pt = 40,
  k = 36,
  mt = 34,
  A = (e, t, n) => [
    [e, `8`],
    [t, `16`],
    [n, `16`]
  ],
  j = [...A(0, 0, 12), ...A(0, 0, 12), ...A(0, 0, 12), ...A(0, -1, 0)],
  M = [...A(0, 0, 12), ...A(0, 7, 12), ...A(6, 7, 6), ...A(1, 0, -1)],
  ht = [...A(12, 0, 0), ...A(12, 0, 0), ...A(12, 0, 0), ...A(12, 7, 0)],
  N = e => t => `@0 ${dt(t,e)}`,
  P = `r1`,
  gt = `r4 r8 n16 n16 r4 r8 n8`,
  F = e => t => `@0 ${w(C(t+e,60),gt)}`,
  I = e => t => `@1 ${w(C(t+e,52),`n1`)}`,
  L = e => `@0 ${w(C(e+1,72),gt)}`,
  _t = e => {
    let t = C(e + 7, 72);
    return `@1 r2 ${w(t,`n8`)} ${w(t+1,`n8`)} ${w(t+4,`n4`)}`
  },
  R = `k8 c16 c16 s8 c16 k16 k8 c16 c16 s8 a8`,
  vt = `x8 c16 c16 s8 c16 k16 k8 c16 c16 s8 a8`,
  z = `k8 c16 c16 s8 c16 k16 s16 s16 t16 t16 t8 s8`,
  B = `k8 c16 c16 h8 c16 k16 s8 c16 c16 h8 a8`,
  yt = `x8 c16 c16 h8 c16 k16 s8 c16 c16 h8 a8`,
  bt = `k8 t16 t16 k8 t16 t16 k8 t16 t16 s8 s8`,
  xt = `k16 s16 s16 s16 k16 s16 s16 s16 k16 s16 s16 s16 s16 s16 s16 s16`,
  St = ft(`arena`, 4200, [T(E, N(j), P, vt), T(E, N(j), P, R), T(D, N(j), F(4), R), T(O, N(M), F(4), z, L), T(E, N(j), F(3), R), T(E, N(j), F(3), R), T(k, N(j), F(4), R), T(O, N(M), F(4), z, L), T(pt, N(j), I(3), yt), T(pt, N(j), I(3), B), T(E, N(j), I(3), B, _t), T(E, N(j), I(3), B), T(D, N(j), I(4), B), T(D, N(j), I(4), B, _t), T(O, N(j), I(4), B), T(mt, N(M), F(3), z, L), T(E, N(j), P, bt), T(E, N(j), P, bt), T(k, N(j), P, bt), T(O, N(M), F(4), z, L), T(E, N(j), F(3), vt), T(D, N(j), F(4), R), T(k, N(j), F(4), R, L), T(O, N(M), F(4), z), T(E, N(j), F(3), vt), T(D, N(j), F(4), R), T(pt, N(j), F(3), R), T(k, N(j), F(4), xt), T(E, N(ht), I(3), xt), T(D, N(ht), I(4), xt, L), T(O, N(ht), F(4), xt, L), T(O, N(M), F(4), `s16 s16 g16 s16 s16 g16 s16 s16 t16 t16 t8 s16 s16 s16 s16`, L)]),
  Ct = {
    Cm: {
      arpegio: [`c4`, `e-4`, `g4`, `c5`],
      bajo: [`c2`, `g2`, `c3`, `b-1`]
    },
    Ab: {
      arpegio: [`c4`, `e-4`, `a-4`, `c5`],
      bajo: [`a-1`, `e-2`, `a-2`, `g-1`]
    },
    Bb: {
      arpegio: [`d4`, `f4`, `b-4`, `d5`],
      bajo: [`b-1`, `f2`, `b-2`, `a-1`]
    },
    Fm: {
      arpegio: [`c4`, `f4`, `a-4`, `c5`],
      bajo: [`f1`, `c2`, `f2`, `e-1`]
    },
    Db: {
      arpegio: [`d-4`, `f4`, `a-4`, `d-5`],
      bajo: [`d-2`, `a-2`, `d-3`, `c-2`]
    },
    G: {
      arpegio: [`d4`, `g4`, `b4`, `d5`],
      bajo: [`g1`, `d2`, `g2`, `f1`]
    }
  },
  V = [
    [0, `8`], `r16`, [0, `16`],
    [2, `8`],
    [0, `8`], `r16`, [3, `8`],
    [0, `16`],
    [1, `8`],
    [2, `8`]
  ],
  H = [
    [0, `16`],
    [0, `16`], `r16`, [0, `16`],
    [2, `8`],
    [0, `8`], `r16`, [3, `8`],
    [0, `16`],
    [1, `16`],
    [1, `16`],
    [2, `8`]
  ],
  wt = [
    [0, `8`], `r8`, `r16`, [0, `16`], `r8`, `r4`, `r8`, [0, `16`],
    [0, `16`]
  ],
  Tt = [
    [0, `8`], `r16`, [0, `16`],
    [2, `8`],
    [1, `8`],
    [2, `16`],
    [2, `16`],
    [1, `16`],
    [1, `16`],
    [0, `16`],
    [0, `16`],
    [3, `8`]
  ],
  Et = (e, t) => t.map(t => typeof t == `string` ? t : ct(e.bajo, [t])).join(` `),
  Dt = e => e.replace(/o(\d)/g, (e, t) => `o${Number(t)+1}`),
  U = e => t => `@0 ${Et(t,e)}`,
  Ot = e => t => `@0 ${Dt(Et(t,e))}`,
  W = `r1`,
  G = e => {
    let t = `r8 ${S(e.arpegio[2]??``,`8`)} r16 ${S(e.arpegio[1]??``,`16`)} r8`;
    return `@0 ${t} ${t}`
  },
  K = e => {
    let [t, n, r] = [1, 2, 3].map(t => S(e.arpegio[t] ?? ``, `16`));
    return `@1 r16 ${n} r8 r16 ${t} r8 r16 ${n} r8 ${r} r16 ${n} r16`
  };

function q(e, t, n, r, i = W) {
  let a = Ct[e];
  if (!a) throw Error(window.PR_CONSOLA.texto(`acordeSinVoces`, [e]));
  return {
    melodia: i,
    armonia: typeof n == `string` ? n : n(a),
    bajo: t(a),
    bateria: r
  }
}
var kt = `k8 h8 h8 h16 k16 r16 k16 h8 h8 h8`,
  At = `x8 h8 h8 h16 k16 r16 k16 h8 h8 h8`,
  jt = `k8 h16 k16 s8 h8 r16 k16 k8 s8 a8`,
  J = `k8 h16 k16 s8 k8 r16 k16 h16 k16 s8 h8`,
  Mt = `x8 h16 k16 s8 k8 r16 k16 h16 k16 s8 h8`,
  Y = `k8 h8 h8 k8 s8 h8 h8 a8`,
  Nt = `x8 h8 h8 k8 s8 h8 h8 a8`,
  Pt = `k8 h8 s8 h8 s16 s16 t16 t16 t8 t8`,
  Ft = `k8 t16 t16 s8 t8 k8 t16 t16 s8 t8`,
  It = `x8 r8 r16 k16 r8 r4 r8 s16 s16`,
  Lt = `s16 g16 s16 g16 s16 s16 t16 t16 t8 t8 t16 t16 t16 t16`,
  Rt = `@0 r2 r8 o5 b16 r16 r8 o6 d16 r16`,
  zt = ft(`lobby`, 5145, [q(`Cm`, U(V), W, At), q(`Cm`, U(V), W, kt), q(`Cm`, U(V), G, jt), q(`G`, U(V), G, Pt), q(`Cm`, U(V), G, Mt), q(`Cm`, U(V), G, J), q(`Ab`, U(V), G, J), q(`Bb`, U(H), G, J, `@0 r2 r8 o5 f16 r16 r8 b-16 r16`), q(`Cm`, U(V), G, J), q(`Cm`, U(V), G, J), q(`Fm`, U(V), G, J), q(`G`, U(Tt), G, Pt, Rt), q(`Ab`, Ot(V), K, Nt), q(`Ab`, Ot(H), K, Y), q(`Bb`, U(V), K, Y), q(`Bb`, U(H), K, Y), q(`Cm`, U(V), K, Y), q(`Cm`, U(H), K, Y), q(`Db`, U(V), K, Y), q(`G`, U(Tt), K, Pt, Rt), q(`Cm`, U(H), W, Ft), q(`Cm`, U(H), W, Ft), q(`Ab`, U(H), W, Ft), q(`G`, U(Tt), G, Pt), q(`Cm`, U(wt), W, It), q(`Cm`, U(wt), W, It, `@0 r4 r8 o6 c16 r16 r4 o5 g16 r16 r8`), q(`Cm`, U(V), G, jt), q(`G`, U(H), G, Lt)]),
  Bt = {
    armonicos: [1, .5, .28, .16, .08],
    ataque: .025,
    caida: .35,
    sosten: .65,
    relevo: .1,
    volumen: .24,
    octava: -1,
    vibrato: {
      retardo: .2,
      profundidad: .005,
      hz: 6
    },
    eco: .2,
    reverb: .25
  },
  Vt = {
    ...Bt,
    armonicos: [1, .4, .18, .08],
    caida: .06,
    sosten: .15,
    relevo: .05,
    volumen: .2
  },
  Ht = {
    armonicos: [1, .25, .08],
    ataque: .003,
    caida: .09,
    sosten: 0,
    relevo: .06,
    volumen: .12,
    reverb: .2
  },
  Ut = {
    armonicos: [1, .35, .18, .08],
    ataque: .18,
    caida: 1.2,
    sosten: .8,
    relevo: .25,
    volumen: .075,
    vibrato: {
      retardo: .15,
      profundidad: .004,
      hz: 5
    },
    reverb: .4
  },
  Wt = {
    armonicos: [1, .45, .2, .08],
    ataque: .008,
    caida: .15,
    sosten: .5,
    relevo: .06,
    volumen: .14,
    reverb: .15
  },
  Gt = {
    armonicos: [1, .45, .2, .08],
    ataque: .006,
    caida: .18,
    sosten: .6,
    relevo: .05,
    volumen: .34
  },
  Kt = {
    ...Gt,
    ataque: .004,
    caida: .07,
    sosten: .35,
    relevo: .03
  },
  qt = {
    melodia: [Vt, Bt],
    armonia: [Wt, Ut],
    bajo: [Kt],
    bateria: {
      k: {
        tipo: `bombo`,
        volumen: .66
      },
      s: {
        tipo: `caja`,
        volumen: .18
      },
      g: {
        tipo: `caja`,
        volumen: .07
      },
      h: {
        tipo: `cerrado`,
        volumen: .048
      },
      c: {
        tipo: `cerrado`,
        volumen: .027
      },
      a: {
        tipo: `abierto`,
        volumen: .048
      },
      t: {
        tipo: `tom`,
        volumen: .42
      },
      x: {
        tipo: `choque`,
        volumen: .078
      }
    },
    eco: {
      filas: 3,
      realimentacion: .2,
      mezcla: .15
    },
    reverb: .35,
    volumen: .7
  },
  Jt = {
    melodia: [Vt],
    armonia: [Wt, Ht],
    bajo: [Gt],
    bateria: {
      k: {
        tipo: `bombo`,
        volumen: .55
      },
      s: {
        tipo: `caja`,
        volumen: .18
      },
      g: {
        tipo: `caja`,
        volumen: .07
      },
      h: {
        tipo: `cerrado`,
        volumen: .08
      },
      a: {
        tipo: `abierto`,
        volumen: .08
      },
      t: {
        tipo: `tom`,
        volumen: .38
      },
      x: {
        tipo: `choque`,
        volumen: .12
      }
    },
    eco: {
      filas: 3,
      realimentacion: .2,
      mezcla: .12
    },
    reverb: .25,
    volumen: .93
  },
  Yt = 4096,
  Xt = Float64Array.from({
    length: 4097
  }, (e, t) => Math.sin(2 * Math.PI * t / Yt)),
  Zt = 14e3,
  Qt = 3e-4;

function $t(e) {
  let t = (e - Math.floor(e)) * Yt,
    n = Math.floor(t),
    r = Xt[n] ?? 0;
  return r + ((Xt[n + 1] ?? 0) - r) * (t - n)
}
var en = 2048,
  tn = new Map;

function nn(e) {
  let t = e.join(`,`),
    n = tn.get(t);
  return n || (n = Float64Array.from({
    length: 2049
  }, (t, n) => e.reduce((e, t, r) => e + t * Math.sin(2 * Math.PI * (r + 1) * n / en), 0)), tn.set(t, n)), n
}

function rn(e, t) {
  let n = (t - Math.floor(t)) * en,
    r = Math.floor(n),
    i = e[r] ?? 0;
  return i + ((e[r + 1] ?? 0) - i) * (n - r)
}
var X = e => 1 - Math.exp(-2 * Math.PI * e / t),
  an = class {
    i = 0;
    caida = 1;
    nivelAlSoltar = 0;
    subida;
    factorCaida;
    factorRelevo;
    v;
    largo;
    constructor(e, n) {
      this.v = e, this.largo = n, this.subida = Math.max(1, Math.round(e.ataque * t)), this.factorCaida = Math.exp(-1 / (e.caida * t)), this.factorRelevo = Math.exp(-1 / (e.relevo * t))
    }
    siguiente() {
      let e = this.i++;
      if (e >= this.largo) return this.nivelAlSoltar *= this.factorRelevo, this.nivelAlSoltar;
      let t;
      return e < this.subida ? t = e / this.subida : (t = this.v.sosten + (1 - this.v.sosten) * this.caida, this.caida *= this.factorCaida), this.nivelAlSoltar = t, t
    }
  },
  on = class {
    i = 0;
    fase = 0;
    retardo;
    env;
    tabla;
    norma;
    paso;
    fin;
    largo;
    v;
    constructor(e, n, r, i) {
      this.v = r, this.largo = n, this.retardo = i, this.tabla = nn(r.armonicos.filter((t, n) => (n + 1) * e < Zt)), this.norma = r.volumen / r.armonicos.reduce((e, t) => e + t, 0), this.paso = e / t, this.fin = n + Math.ceil(r.relevo * 9 * t), this.env = new an(r, n)
    }
    sumar(e, n) {
      let {
        v: r,
        tabla: i,
        norma: a,
        env: o,
        paso: s,
        fin: c,
        largo: l
      } = this, {
        seco: u,
        eco: ee,
        reverb: te
      } = e, ne = r.eco ?? 0, re = r.reverb ?? 0, d = r.vibrato, ie = d ? Math.ceil(d.retardo * t) : 1 / 0, f = this.i, p = this.fase, ae = !0;
      for (let e = this.retardo; e < n; e++, f++) {
        let n = o.siguiente();
        if (f >= c || f >= l && n < Qt) {
          ae = !1;
          break
        }
        p += d && f >= ie ? s * (1 + d.profundidad * $t(d.hz * (f - ie) / t)) : s;
        let r = rn(i, p) * n * a;
        u[e] = (u[e] ?? 0) + r, ne && (ee[e] = (ee[e] ?? 0) + r * ne), re && (te[e] = (te[e] ?? 0) + r * re)
      }
      return this.i = f, this.fase = p, this.retardo = 0, ae
    }
  };

function sn(e) {
  let t = e | 0 || 2654435769;
  return () => (t ^= t << 13, t ^= t >>> 17, t ^= t << 5, (t >>> 0) / 2147483648 - 1)
}

function cn(e, t, n) {
  return e.rapido += n * (e.r() - e.rapido), e.lento += t * (e.rapido - e.lento), e.rapido - e.lento
}

function ln(e, n) {
  return e.fase += n / t, $t(e.fase)
}
var Z = {
    c300: X(300),
    c1500: X(1500),
    c2500: X(2500),
    c3500: X(3500),
    c6000: X(6e3),
    c7000: X(7e3)
  },
  un = {
    bombo: {
      dura: .45,
      caidas: [.035, .22, .002],
      muestra: (e, t) => ln(e, 45 + 110 * (t[0] ?? 0)) * (t[1] ?? 0) + e.r() * .25 * (t[2] ?? 0)
    },
    caja: {
      dura: .35,
      caidas: [.05, .1],
      muestra: (e, t, n) => .45 * $t(185 * n) * (t[0] ?? 0) + .9 * cn(e, Z.c300, Z.c3500) * (t[1] ?? 0)
    },
    cerrado: {
      dura: .12,
      caidas: [.025],
      muestra: (e, t) => .8 * cn(e, Z.c2500, Z.c7000) * (t[0] ?? 0)
    },
    abierto: {
      dura: .4,
      caidas: [.12],
      muestra: (e, t) => .7 * cn(e, Z.c2500, Z.c7000) * (t[0] ?? 0)
    },
    tom: {
      dura: .4,
      caidas: [.08, .2],
      muestra: (e, t) => ln(e, 90 + 60 * (t[0] ?? 0)) * (t[1] ?? 0)
    },
    choque: {
      dura: 1.2,
      caidas: [.45],
      muestra: (e, t) => .6 * cn(e, Z.c1500, Z.c6000) * (t[0] ?? 0)
    }
  },
  dn = class {
    i = 0;
    retardo;
    e;
    g;
    fin;
    d;
    factores;
    constructor(e, n, r) {
      let i = un[e.tipo];
      this.g = e, this.retardo = r, this.e = {
        r: sn(n + 1),
        lento: 0,
        rapido: 0,
        fase: 0
      }, this.fin = Math.ceil(i.dura * t), this.d = new Float64Array(i.caidas.length).fill(1), this.factores = Float64Array.from(i.caidas, e => Math.exp(-1 / (e * t)))
    }
    sumar(e, n) {
      let r = un[this.g.tipo],
        i = this.g.tipo === `bombo` ? 0 : .25;
      for (let a = this.retardo; a < n; a++, this.i++) {
        if (this.i >= this.fin) return !1;
        let n = r.muestra(this.e, this.d, this.i / t) * this.g.volumen;
        for (let e = 0; e < this.d.length; e++) this.d[e] = (this.d[e] ?? 0) * (this.factores[e] ?? 0);
        e.seco[a] = (e.seco[a] ?? 0) + n, e.reverb[a] = (e.reverb[a] ?? 0) + n * i
      }
      return this.retardo = 0, !0
    }
  },
  fn = 4096,
  pn = class {
    linea;
    i = 0;
    realimentacion;
    constructor(e, t) {
      this.linea = new Float32Array(Math.max(1, e)), this.realimentacion = t
    }
    paso(e) {
      let t = this.linea[this.i] ?? 0;
      return this.linea[this.i] = e + this.realimentacion * t, this.i = (this.i + 1) % this.linea.length, t
    }
  },
  mn = class {
    peines = [29.7, 37.1, 41.1, 43.7].map(e => ({
      linea: new Float32Array(Math.round(e / 1e3 * t)),
      i: 0,
      filtro: 0
    }));
    pasaTodo = [5, 1.7].map(e => ({
      linea: new Float32Array(Math.round(e / 1e3 * t)),
      i: 0
    }));
    paso(e) {
      let t = 0;
      for (let n of this.peines) {
        let r = n.linea[n.i] ?? 0;
        n.filtro = r * .7 + n.filtro * .3, n.linea[n.i] = e + n.filtro * .78, n.i = (n.i + 1) % n.linea.length, t += r / 4
      }
      for (let e of this.pasaTodo) {
        let n = e.linea[e.i] ?? 0,
          r = t + n * .7;
        e.linea[e.i] = r, e.i = (e.i + 1) % e.linea.length, t = n - r * .7
      }
      return t
    }
  };

function hn(e, t) {
  let n = y(e),
    r = (t, r, i) => t.flatMap(t => {
      if (t.nota === null) return [];
      let a = r[t.instrumento];
      if (!a) throw Error(window.PR_CONSOLA.texto(`sinInstrumento`, [e.nombre, i, t.instrumento, t.fila]));
      let o = Ze(t.nota + 12 * (a.octava ?? 0));
      return [{
        inicio: t.fila * n,
        golpe: !1,
        crear: e => new on(o, t.filas * n, a, e)
      }]
    }),
    i = e.bateria.flatMap(r => {
      if (!r.golpe) return [];
      let i = t.bateria[r.golpe];
      if (!i) throw Error(window.PR_CONSOLA.texto(`sinGolpe`, [e.nombre, r.golpe, r.fila]));
      return [{
        inicio: r.fila * n,
        golpe: !0,
        crear: e => new dn(i, r.fila, e)
      }]
    });
  return [...r(e.melodia, t.melodia, `melodia`), ...r(e.armonia, t.armonia, `armonia`), ...r(e.bajo, t.bajo, `bajo`), ...i].map((e, t) => ({
    e,
    i: t
  })).sort((e, t) => e.e.inicio - t.e.inicio || e.i - t.i).map(({
    e
  }) => e)
}
var gn = class {
    entradas;
    largoDelLoop;
    notas = [];
    golpes = [];
    siguiente = 0;
    pos = 0;
    eco;
    reverb = new mn;
    bajo = 0;
    corteDeContinua = X(20);
    o;
    buses = {
      seco: new Float32Array(fn),
      eco: new Float32Array(fn),
      reverb: new Float32Array(fn)
    };
    constructor(e, t) {
      st(e), this.o = t, this.entradas = hn(e, t), this.largoDelLoop = et(e), this.eco = new pn(t.eco.filas * y(e), t.eco.realimentacion)
    }
    renderizar(e, t, n) {
      let r = 0;
      for (; r < n;) {
        let i = Math.min(n - r, this.largoDelLoop - this.pos, fn);
        this.bloque(e, t + r, i), r += i
      }
    }
    bloque(e, t, n) {
      let r = this.buses;
      r.seco.fill(0, 0, n), r.eco.fill(0, 0, n), r.reverb.fill(0, 0, n);
      for (let e = this.entradas[this.siguiente]; e && e.inicio < this.pos + n; e = this.entradas[++this.siguiente])(e.golpe ? this.golpes : this.notas).push(e.crear(e.inicio - this.pos));
      this.notas = this.notas.filter(e => e.sumar(r, n)), this.golpes = this.golpes.filter(e => e.sumar(r, n));
      let {
        eco: i,
        reverb: a,
        volumen: o
      } = this.o;
      for (let s = 0; s < n; s++) {
        let n = (r.seco[s] ?? 0) + i.mezcla * this.eco.paso(r.eco[s] ?? 0) + a * this.reverb.paso(r.reverb[s] ?? 0);
        this.bajo += this.corteDeContinua * (n - this.bajo), e[t + s] = (n - this.bajo) * o
      }
      this.pos += n, !(this.pos < this.largoDelLoop) && (this.pos = 0, this.siguiente = 0)
    }
  },
  Q = t / 2,
  _n = 1024,
  vn = .5,
  yn = .08,
  bn = 250,
  xn = 200,
  Sn = {
    lobby: () => new gn(zt, Jt),
    arena: () => new gn(St, qt)
  };

function Cn(e, n) {
  return e >= n + .005 ? {
    inicio: e,
    hueco: !1
  } : {
    inicio: Math.ceil((n + yn) * t) / t,
    hueco: !0
  }
}

function wn(e, t, n) {
  return e >= 2 ? 0 : n || e < 1 ? Math.max(t, 4) : t
}
var Tn = class {
  cancion;
  ganancia;
  encoladoHasta = 0;
  sint;
  pendiente = new Float32Array(Q);
  lleno = 0;
  arranco = !1;
  inicio = 0;
  fuentes = new Set;
  ctx;
  constructor(e, t, n) {
    this.ctx = e, this.cancion = n, this.sint = Sn[n](), this.ganancia = e.createGain(), this.ganancia.connect(t), this.ganancia.gain.value = 0
  }
  generar() {
    let e = Math.min(_n, Q - this.lleno);
    return this.sint.renderizar(this.pendiente, this.lleno, e), this.lleno += e, this.lleno === Q && this.encolar()
  }
  encolar() {
    let {
      inicio: e,
      hueco: n
    } = Cn(this.encoladoHasta, this.ctx.currentTime), r = !this.arranco;
    r && (this.inicio = e, this.arranco = !0, this.ganancia.gain.setValueAtTime(0, e), this.ganancia.gain.linearRampToValueAtTime(1, e + vn));
    let i = this.ctx.createBuffer(1, Q, t);
    i.copyToChannel(this.pendiente, 0);
    let a = this.ctx.createBufferSource();
    return a.buffer = i, a.connect(this.ganancia), a.start(e), this.fuentes.add(a), a.addEventListener(`ended`, () => {
      a.disconnect(), this.fuentes.delete(a)
    }), this.encoladoHasta = e + Q / t, this.lleno = 0, n && !r
  }
  margen(e) {
    return this.arranco ? this.encoladoHasta - e : 0
  }
  soltar() {
    let e = this.ctx.currentTime;
    this.ganancia.gain.cancelScheduledValues(e), this.ganancia.gain.setValueAtTime(this.ganancia.gain.value, e), this.ganancia.gain.linearRampToValueAtTime(0, e + vn);
    for (let t of this.fuentes) t.stop(e + vn + .02);
    setTimeout(() => this.ganancia.disconnect(), 700)
  }
};

function En(e, t) {
  e ? setTimeout(() => t(0, !0), 0) : typeof requestIdleCallback == `function` ? requestIdleCallback(e => t(e.timeRemaining(), e.didTimeout), {
    timeout: xn
  }) : setTimeout(() => t(0, !1), 16)
}
var Dn = class {
    pista = null;
    activa = !0;
    bombeando = !1;
    huecos = 0;
    ctx;
    salida;
    constructor(e, t) {
      this.ctx = e, this.salida = t
    }
    tocar(e) {
      this.pista?.cancion === e || !this.pista && e === null || (this.pista?.soltar(), this.pista = e ? new Tn(this.ctx, this.salida, e) : null, this.bombear())
    }
    fijarActiva(e) {
      this.activa = e, e && this.bombear()
    }
    bombear(e = !1) {
      !this.bombeando && this.activa && this.pista && (this.bombeando = !0, En(e, (e, t) => this.vuelta(e, t)))
    }
    vuelta(e, t) {
      this.bombeando = !1;
      let n = this.pista;
      if (!n || !this.activa) return;
      let r = n.margen(this.ctx.currentTime),
        i = performance.now() + wn(r, e, t);
      for (; r < 2 && performance.now() < i;) n.generar() && (this.huecos += 1), r = n.margen(this.ctx.currentTime);
      if (r < 2) return this.bombear(r < 1);
      this.bombeando = !0, setTimeout(() => {
        this.bombeando = !1, this.bombear()
      }, bn)
    }
  },
  On = .45,
  $ = {
    velocidad: .8,
    dura: .6,
    apagado: .15
  },
  kn = .02;

function An(e, n) {
  let r = e.createBuffer(1, n.length, t);
  return r.copyToChannel(n, 0), r
}
async function jn(t, n, r) {
  let i;
  try {
    let t = await fetch(e(`/cries/${n}.ogg`));
    if (!t.ok) throw Error(`HTTP ${t.status}`);
    i = await t.arrayBuffer()
  } catch (e) {
    return r(`grito ${n}: ${e instanceof Error?e.message:String(e)}`), {
      buffer: null,
      redCaida: !0
    }
  }
  try {
    return {
      buffer: await t.decodeAudioData(i),
      redCaida: !1
    }
  } catch (e) {
    return r(`grito ${n} (no se decodifica): ${e instanceof Error?e.message:String(e)}`), {
      buffer: null,
      redCaida: !1
    }
  }
}

function Mn(e, t, n, r) {
  let i = new Map(Ge.map(t => [t.nombre, An(e, ge(t))])),
    a = new Map,
    o = (n, r, i = t) => {
      let a = e.createBufferSource();
      return a.buffer = n, a.connect(i), a.start(e.currentTime + Math.max(0, r)), a.addEventListener(`ended`, () => a.disconnect()), a
    };
  return {
    musica: new Dn(e, n),
    duracion: e => i.get(e)?.duration ?? 0,
    tocar: (e, n, r) => {
      let a = i.get(e);
      return a ? o(a, n, r || t) : null
    },
    cargarGrito: t => {
      let n = a.get(t);
      if (n) return n;
      let i = jn(e, t, r).then(e => (e.redCaida && a.delete(t), e.buffer));
      return a.set(t, i), i
    },
    tocarGrito: (n, r, i) => {
      let a = e.createGain();
      a.gain.value = On, a.connect(t);
      let s = o(n, i, a);
      s.addEventListener(`ended`, () => a.disconnect());
      let c = () => {
        let t = e.currentTime;
        a.gain.cancelScheduledValues(t), a.gain.setValueAtTime(a.gain.value, t), a.gain.linearRampToValueAtTime(0, t + kn);
        try {
          s.stop(t + kn)
        } catch {}
      };
      if (!r) return {
        duracion: n.duration,
        cortar: c
      };
      s.playbackRate.value = $.velocidad;
      let l = e.currentTime + Math.max(0, i),
        u = l + Math.min($.dura, n.duration / $.velocidad);
      return a.gain.setValueAtTime(On, u - $.apagado), a.gain.linearRampToValueAtTime(0, u), s.stop(u), {
        duracion: u - l,
        cortar: c
      }
    }
  }
}
export {
  Mn as crearMotor
};
