import {
  $a as e,
  Mi as t,
  Oa as n,
  Pi as r,
  Xi as i,
  ka as a,
  uo as o
} from "/js/rules/regions.js";
import {
  $ as s,
  gt as c,
  ht as l,
  i as u,
  l as d,
  n as f,
  o as p,
  t as m,
  v as h,
  yt as g
} from "/js/game/curves.js";
import {
  f as _,
  p as v
} from "/js/game/textures.js";
import {
  _ as y,
  d as b,
  y as x
} from "/js/game/index.js";
import {
  l as S,
  n as C
} from "/js/game/indicator-shapes.js";
import {
  n as w
} from "/js/rules/shot-rule.js";
var T = {
  carga: r.corto,
  inicio: 44,
  grosor: 50,
  arranque: .12,
  empuje: 30,
  rompe: .34,
  monta: .5,
  jinete: 20,
  bajada: .3,
  retroceso: 30
};

function E(e, t) {
  let r = Math.min(1, Math.abs(e));
  return (.5 + .5 * (1 - r * r) ** .5) * (1 + .06 * n.sin(e * 6.3 + t * 4.1) + .03 * n.sin(e * 13.7 - t * 6.3))
}

function D(e, n, r, i) {
  return Math.max(T.inicio, t(e, n, r, i))
}

function O(e, t) {
  let n = Math.max(0, e - T.inicio);
  if (!(t > 0)) return 0;
  let r = t * T.arranque / 2;
  return n <= r ? Math.sqrt(2 * n * T.arranque / t) : T.arranque + (n - r) / t
}

function k(e, t, n) {
  let r = Math.max(0, e),
    i = r <= T.arranque ? n * r * r / (2 * T.arranque) : n * T.arranque / 2 + n * (r - T.arranque);
  return Math.min(Math.max(T.inicio, t), T.inicio + i)
}

function A(e, t, n) {
  let r = n.x - e.x,
    i = n.z - e.z;
  return {
    a: r * t.x + i * t.z,
    c: r * -t.z + i * t.x
  }
}

function j(e, t, n, r, i, a, o) {
  if (![e.x, e.z, t.x, t.z, o.x, o.z, n, r].every(Number.isFinite)) return !1;
  let {
    a: s,
    c
  } = A(e, t, o), l = Math.min(n, r) - T.grosor - a, u = Math.max(n, r) + a;
  return s >= l && s <= u && Math.abs(c) <= i + a
}

function M(e, t, n, r, i, a) {
  return j(e, t, T.inicio, n, r, i, a)
}

function N(e, t) {
  return {
    x: e.x - t.x,
    z: e.z - t.z
  }
}

function P(e) {
  let t = Math.max(T.inicio, e);
  return T.inicio + (t - T.inicio) * T.monta
}

function F(e) {
  return Math.max(0, P(e) - T.jinete - T.retroceso)
}

function I(e, t, r) {
  let i = Math.max(0, T.inicio - T.jinete),
    a = Math.max(0, e);
  if (a < T.carga) {
    let e = a / T.carga;
    return {
      a: i * e * (2 - e),
      altura: e,
      fase: `sube`
    }
  }
  let o = a - T.carga,
    s = P(t),
    c = O(s, r);
  if (o < c) return {
    a: Math.max(i, k(o, t, r) - T.jinete),
    altura: 1,
    fase: `monta`
  };
  let l = Math.max(i, s - T.jinete),
    u = F(t),
    d = (o - c) / T.bajada;
  return d < 1 ? {
    a: l + (u - l) * d,
    altura: Math.max(0, 1 - d + .6 * n.sin(Math.PI * d)),
    fase: `baja`
  } : {
    a: u,
    altura: 0,
    fase: `libre`
  }
}

function L(e, t, n, r) {
  let i = e.x + t.x * n,
    a = e.z + t.z * n;
  return {
    x: Math.min(r.halfWidth, Math.max(-r.halfWidth, i)),
    z: Math.min(r.depth, Math.max(0, a))
  }
}
var R = {
    alto: 84,
    levanta: .72,
    crece: .22,
    jineteAlto: .78,
    charcos: [0, .5],
    charcoCamino: 1.15,
    charcoRompe: 1.5,
    espumaCamino: .35
  },
  z = {
    jinete: !0,
    contraEstado: 1
  },
  B = {
    jinete: !1,
    contraEstado: 2
  },
  V = class {
    caster;
    move;
    origin;
    dir;
    mitad;
    velocidad;
    largo;
    viaje;
    id = l();
    fase = `rise`;
    t = 0;
    tiempo = 0;
    front = T.inicio;
    alto = 0;
    curl = 0;
    progreso = 0;
    riding = !0;
    movio = !1;
    aterrizaje;
    golpeados = new Set;
    ctx;
    crashEn = 0;
    proximoCharco = 0;
    soltado = !1;
    opciones;
    constructor(t, n, r, a, o = z) {
      this.ctx = t, this.opciones = o, this.riding = o.jinete, this.caster = n, this.move = r, this.origin = {
        x: n.x,
        z: n.z
      }, this.dir = v(this.origin, a, i(n.direction)), this.mitad = r.radio ?? 46, this.velocidad = r.velocidad ?? 330, this.largo = D(this.origin, this.dir, _(r), e(this.ctx)), this.viaje = O(this.largo, this.velocidad), this.aterrizaje = this.origin, n.lockControl(!0), n.faceTowardWorld(a), n.playOnce(`Charge`, `Emit`, `Idle`), x(t).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `rise` && this.fase !== `roll` || this.golpeados.has(e) || !s(this.ctx, this.caster).includes(e)) return null;
      let n = e.radioDeGolpe + t,
        {
          a: r
        } = A(this.origin, this.dir, e.pos);
      if (r < this.front - T.grosor - n || r > this.largo + n) return null;
      let i = y(this.origin, this.dir, this.mitad + n, e.pos);
      if (!i) return null;
      let a = O(Math.min(this.largo, r - n), this.velocidad),
        o = this.fase === `rise` ? T.carga - this.t + a : a - this.t;
      return {
        salidas: i,
        falta: Math.max(0, o)
      }
    }
    update(e) {
      if (!this.caster.isAlive && this.fase === `rise`) return this.terminar();
      switch (this.t += e, this.tiempo += e, this.movio = !1, this.ride(), this.fase) {
        case `rise`:
          return this.updateRise(), !1;
        case `roll`:
          return this.updateRoll(), !1;
        case `crash`:
          return this.updateCrash(), !1;
        case `linger`:
          return this.tiempo - this.crashEn >= b && this.terminar();
        case `fin`:
          return !0
      }
    }
    destroy() {
      x(this.ctx).delete(this), this.soltar()
    }
    updateRise() {
      let e = d(this.t, 0, T.carga);
      this.marcar(R.alto * R.levanta * p(e), 0), e >= 1 && this.entrar(`roll`)
    }
    updateRoll() {
      let e = this.front;
      this.front = k(this.t, this.largo, this.velocidad);
      let t = this.viaje > 0 ? m(this.t / this.viaje) : 1,
        n = R.levanta + (1 - R.levanta) * p(this.t / R.crece);
      this.progreso = t, this.marcar(R.alto * n, .15 + .85 * u(t)), this.sweep(e, this.front), this.charcosDelCamino(t), this.t >= this.viaje && this.entrar(`crash`)
    }
    updateCrash() {
      let e = d(this.t, 0, T.rompe);
      this.marcar(R.alto * (1 - .85 * f(e)), 1), e >= 1 && this.entrar(`linger`)
    }
    marcar(e, t) {
      this.alto = e, this.curl = t
    }
    entrar(e) {
      this.fase = e, this.t = 0, e === `roll` && this.caster.isAlive && (this.caster.playOnce(`Shoot`, `Attack`), this.opciones.jinete || this.caster.lockControl(!1)), e === `crash` && this.romper()
    }
    romper() {
      this.crashEn = this.tiempo, this.emitirCharco(`charco-rompe`, this.largo - T.grosor * .3), this.emitirFase(`rompe`)
    }
    charcosDelCamino(e) {
      for (; this.proximoCharco < R.charcos.length && e >= (R.charcos[this.proximoCharco] ?? 1);) this.proximoCharco += 1, this.emitirCharco(`charco-camino`, this.front - T.grosor * .5)
    }
    sweep(e, t) {
      for (let n of s(this.ctx, this.caster)) {
        if (this.golpeados.has(n) || !j(this.origin, this.dir, e, t, this.mitad, n.radioDeGolpe, n.pos)) continue;
        let r = this.opciones.contraEstado !== 1 && w(n) ? this.opciones.contraEstado : 1;
        h(this.ctx, this.caster, n, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `chorro`,
          knockback: T.empuje,
          ...r === 1 ? {} : {
            factor: r
          }
        }, N(n.pos, this.dir)) && (this.golpeados.add(n), this.emitirFase(`golpe`, n))
      }
    }
    ride() {
      if (!this.riding) return;
      let t = this.caster;
      if (!t.isAlive) {
        this.riding = !1, t.altura = 0;
        return
      }
      let n = I(this.tiempo, this.largo, this.velocidad),
        r = L(this.origin, this.dir, n.a, e(this.ctx));
      t.x = r.x, t.z = r.z, t.faceTowardWorld({
        x: r.x + this.dir.x * 50,
        z: r.z + this.dir.z * 50
      }), this.movio = !0;
      let i = a(r.z),
        o = i > 0 ? i * t.sizeFactor / i : 1;
      t.altura = this.alto * E(0, this.tiempo) * R.jineteAlto * n.altura / (o || 1), n.fase === `libre` && this.aterrizar(r)
    }
    aterrizar(e) {
      this.riding = !1, this.caster.altura = 0, this.caster.lockControl(!1), this.aterrizaje = e, this.emitirFase(`bajada`, void 0, e)
    }
    emitirCharco(e, t) {
      let n = {
        x: this.origin.x + this.dir.x * t,
        z: this.origin.z + this.dir.z * t
      };
      this.emitirFase(e, void 0, n)
    }
    emitirFase(e, t, n) {
      g(this.ctx, {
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
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.riding && (this.caster.altura = 0), this.riding = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
  };

function H(e, t, n, r, i, a) {
  let o = new V(e, t, n, r, i);
  return a?.(o), c(e).add(o), !0
}

// arrow: ends in an arrow head, for a single thing that flies forward (Hex); the waves end straight
function U(t = z, { arrow = false } = {}) {
  return {
    draw(n, {
      ctx: r,
      caster: i,
      move: a,
      toCursor: s
    }) {
      let c = T.inicio - T.grosor,
        l = D(i.pos, s, _(a), e(r)) - c,
        u = (a.radio ?? 46) + o.bodyRadius * C.bodyShare;
      let start = {
        x: i.x + s.x * c,
        z: i.z + s.z * c
      };
      arrow ? n.arrow(start, s, l, u, i.pos) : n.flatLane(start, s, l, u), t.jinete && n.target(L(i.pos, s, F(l + c), e(r)), s, o.bodyRadius, {
        gap: 0,
        fill: .14
      }), arrow || n.feetRing(i, s)
    },
    wouldHit(t) {
      let n = D(t.caster.pos, t.toCursor, _(t.move), e(t.ctx));
      return S(t, `chorro`).some(e => M(t.caster.pos, t.toCursor, n, t.move.radio ?? 46, e.radioDeGolpe, e.pos))
    }
  }
}
export {
  R as a, z as i, H as n, T as o, B as r, E as s, U as t
};
