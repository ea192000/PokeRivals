// Touch input: fingers to moves, aim and switching
import { J } from "/js/game/touch-buttons.js";
import { Aa as d, bo as oe, ka as v } from "/js/rules/regions.js";
import { f as jt } from "/js/game/textures.js";

var lo = {
    tabApretado: !1,
    tabRecienApretado: !1,
    tabSoltado: !1,
    digito: null,
    click: !1,
    elegir: 0
  };

// Portrait e of a bench of t, centered at the top (touch-buttons.js J.retratos)
function _o(e, t) {
  let {
    centro: n,
    y: r,
    lado: i,
    paso: a
  } = J.retratos;
  return {
    x: n - ((t - 1) * a + i) / 2 + e * a,
    y: r,
    w: i,
    h: i
  }
}

function vo(e, t) {
  return e.x >= t.x && e.x <= t.x + t.w && e.y >= t.y && e.y <= t.y + t.h
}

function yo(e, t, n = 6) {
  return Math.hypot(e.x - t.x, e.y - t.y) <= t.r + n
}

function bo(e) {
  return Math.hypot(e.x, e.y)
}

function xo(e, t) {
  let {
    radioJoystick: n,
    zonaMuerta: r
  } = J, i = {
    x: (t.x - e.x) / n,
    y: (t.y - e.y) / n
  }, a = bo(i);
  return a < r ? {
    x: 0,
    y: 0
  } : a > 1 ? {
    x: i.x / a,
    y: i.y / a
  } : i
}

function So(e, t) {
  let n = t.x - e.x,
    r = t.y - e.y,
    i = Math.hypot(n, r);
  return i <= J.umbralDeArrastre ? null : {
    dx: n / i,
    dy: r / i,
    fraccion: Math.min(1, i / J.radioDePunteria)
  }
}

var Co = class {
    oyenteDeGestos = null;
    dedos = new Map;
    elegidos = [];
    lanzado = null;
    cancelo = !1;
    reactivo = !1;
    esquivo = !1;
    salto = !1;
    cambioPedido = null;
    ultimoLanzado = null;
    estado = {
      movimientos: 4,
      tomado: !1,
      banco: []
    };
    ponerEstado(e) {
      this.estado = e
    }
    abajo(e, t) {
      this.dedos.set(e, this.queToca(t));
      let n = this.dedos.get(e);
      n?.tipo === `movimiento` && !n.enVivo && this.elegidos.push(n.slot)
    }
    mover(e, t) {
      let n = this.dedos.get(e);
      n && n.tipo !== `nada` && (n.actual = t, (n.tipo === `movimiento` || n.tipo === `retrato`) && So(n.origen, t) && (n.arrastro = !0))
    }
    arriba(e, t) {
      this.mover(e, t);
      let n = this.dedos.get(e);
      this.dedos.delete(e), n?.tipo === `movimiento` ? this.soltarMovimiento(n) : n?.tipo === `retrato` && this.soltarRetrato(n)
    }
    perdido(e) {
      let t = this.dedos.get(e);
      this.dedos.delete(e), t?.tipo === `movimiento` && !t.enVivo && (this.cancelo = !0, this.oyenteDeGestos?.(`cancelacion`))
    }
    reiniciar() {
      this.dedos.clear(), this.vaciar(), this.ultimoLanzado = null
    }
    tomar() {
      let e = {
        mover: this.joystick(),
        elegir: this.elegidos,
        apuntando: this.apunte(),
        lanzar: this.lanzado,
        cancelar: this.cancelo,
        reactivar: this.reactivo,
        esquivar: this.esquivo,
        saltar: this.salto,
        cambio: this.cambioPedido
      };
      return this.vaciar(), e
    }
    vista() {
      let e = this.dedoDe(`joystick`),
        t = this.dedoDe(`retrato`),
        {
          radioJoystick: n
        } = J,
        r = e ? xo(e.origen, e.actual) : null,
        i = e ? {
          x: e.actual.x - e.origen.x,
          y: e.actual.y - e.origen.y
        } : null,
        a = i ? Math.max(1, bo(i)) : 1,
        o = i ? Math.min(1, n / a) : 1;
      return {
        joystick: e && r && i ? {
          origen: e.origen,
          perilla: {
            x: e.origen.x + i.x * o,
            y: e.origen.y + i.y * o
          }
        } : null,
        apuntando: this.apunte(),
        retrato: t?.arrastro ? {
          slot: t.slot,
          en: t.actual,
          cancela: vo(t.actual, J.cancelar)
        } : null
      }
    }
    vaciar() {
      this.elegidos = [], this.lanzado = null, this.cancelo = !1, this.reactivo = !1, this.esquivo = !1, this.salto = !1, this.cambioPedido = null
    }
    queToca(e) {
      let {
        movimientos: t,
        esquivar: n,
        saltar: r,
        zonaJoystick: i
      } = J, a = t.findIndex((t, n) => n < this.estado.movimientos && yo(e, t));
      if (a >= 0) return this.tocaMovimiento(a, e);
      if (yo(e, n)) return this.esquivo = !0, {
        tipo: `nada`
      };
      if (yo(e, r)) return this.salto = !0, {
        tipo: `nada`
      };
      let o = this.estado.banco.findIndex((t, n) => vo(e, _o(n, this.estado.banco.length))),
        s = this.estado.banco[o];
      return s === void 0 ? vo(e, i) && !this.dedoDe(`joystick`) ? {
        tipo: `joystick`,
        origen: e,
        actual: e
      } : {
        tipo: `nada`
      } : {
        tipo: `retrato`,
        slot: s,
        origen: e,
        actual: e,
        arrastro: !1
      }
    }
    tocaMovimiento(e, t) {
      if (this.dedoDe(`movimiento`)) return {
        tipo: `nada`
      };
      let n = this.estado.tomado && e === this.ultimoLanzado;
      return this.estado.tomado && !n ? {
        tipo: `nada`
      } : {
        tipo: `movimiento`,
        slot: e,
        origen: t,
        actual: t,
        arrastro: !1,
        enVivo: n
      }
    }
    soltarMovimiento(e) {
      let t = So(e.origen, e.actual);
      e.enVivo ? e.arrastro || (this.reactivo = !0) : vo(e.actual, J.cancelar) || e.arrastro && !t ? (this.cancelo = !0, this.oyenteDeGestos?.(`cancelacion`)) : (this.lanzado = {
        slot: e.slot,
        arrastre: e.arrastro ? t : null
      }, this.ultimoLanzado = e.slot, this.oyenteDeGestos?.(e.arrastro ? `arrastre` : `toque`))
    }
    soltarRetrato(e) {
      e.arrastro ? this.noSale(e.actual) || (this.cambioPedido = {
        slot: e.slot,
        caida: e.actual
      }) : this.cambioPedido = {
        slot: e.slot,
        caida: null
      }
    }
    // Releasing a dragged portrait here does not switch: over the bench, the moves or the cancel zone
    noSale(e) {
      return vo(e, J.cancelar) || this.estado.banco.some((t, n) => vo(e, _o(n, this.estado.banco.length))) || J.movimientos.some(t => yo(e, t))
    }
    // Where the dragged portrait would come out (the finger), or null when releasing there would not switch
    retratoEnVuelo() {
      let e = this.dedoDe(`retrato`);
      return !e?.arrastro || this.noSale(e.actual) ? null : e.actual
    }
    joystick() {
      let e = this.dedoDe(`joystick`);
      return e ? xo(e.origen, e.actual) : {
        x: 0,
        y: 0
      }
    }
    apunte() {
      let e = this.dedoDe(`movimiento`);
      if (!e) return null;
      let t = e.arrastro ? So(e.origen, e.actual) : null;
      return {
        slot: e.slot,
        arrastre: t,
        cancela: vo(e.actual, J.cancelar) || e.arrastro && !t,
        enVivo: e.enVivo
      }
    }
    dedoDe(e) {
      for (let t of this.dedos.values())
        if (t.tipo === e) return t
    }
  };

function ko(e, t) {
  let n = Math.min(oe.depth - 1, Math.max(0, t)),
    r = v(n),
    i = d(n + 1) - d(n),
    a = e.x / r,
    o = i === 0 ? -e.y : e.y / i,
    s = Math.hypot(a, o);
  return s > 0 ? {
    x: a / s,
    z: o / s
  } : null
}

function Ao(e) {
  return e.objetivo === `propio` ? `propio` : `mirando`
}

function jo(e) {
  return jt(e) || 120
}

function Mo(e, t, n, r) {
  let i = jo(e);
  if (!r) return Ao(e) === `propio` ? {
    x: t.x,
    z: t.z
  } : {
    x: t.x + n.x * i,
    z: t.z + n.z * i
  };
  let a = ko({
      x: r.dx,
      y: r.dy
    }, t.z) ?? n,
    o = r.fraccion * i;
  return {
    x: t.x + a.x * o,
    z: t.z + a.z * o
  }
}

var No = 60;

function Y(e, t, n) {
  let r = e.moves[t];
  return r ? {
    slot: t,
    punto: Mo(r, e.pos, e.mirando, n)
  } : null
}

function Po(e) {
  return {
    x: e.pos.x + e.mirando.x * No,
    z: e.pos.z + e.mirando.z * No
  }
}

var Io = class {
  gestos = new Co;
  enVivo = {
    x: 0,
    z: 0
  };
  ultimo = null;
  leer(e) {
    let {
      actor: t
    } = e;
    this.gestos.ponerEstado({
      movimientos: t?.moves.length ?? 0,
      tomado: t?.tomado ?? !1,
      banco: e.banco
    });
    let n = this.gestos.tomar(),
      {
        apuntando: r,
        lanzar: i
      } = this.alMundo(t, n);
    return {
      mover: (t ? ko(n.mover, t.pos.z) : null) ?? {
        x: 0,
        z: 0
      },
      elegir: n.elegir,
      rueda: 0,
      apuntando: r && !n.apuntando?.enVivo ? r : null,
      lanzar: i,
      cancelar: n.cancelar,
      reactivar: n.reactivar,
      esquivar: n.esquivar,
      saltar: n.saltar,
      descansar: !1,
      tira: lo,
      cambio: n.cambio ? {
        slot: n.cambio.slot,
        caida: n.cambio.caida ? e.alMundo(n.cambio.caida) : null
      } : null,
      caidaRetrato: (p => p ? e.alMundo(p) : null)(this.gestos.retratoEnVuelo()),
      cursor: this.enVivo
    }
  }
  cursor() {
    return this.enVivo
  }
  reiniciar() {
    this.gestos.reiniciar(), this.ultimo = null
  }
  alMundo(e, t) {
    let n = e && t.apuntando ? this.apunteDe(e, t.apuntando) : null,
      r = e && t.lanzar ? Y(e, t.lanzar.slot, t.lanzar.arrastre) : null;
    return t.lanzar && (this.ultimo = {
      slot: t.lanzar.slot,
      arrastre: t.lanzar.arrastre
    }), t.apuntando?.enVivo && (this.ultimo = {
      slot: t.apuntando.slot,
      arrastre: t.apuntando.arrastre ?? this.ultimo?.arrastre ?? null
    }), this.enVivo = this.cursorDe(e, t.apuntando, n, r), {
      apuntando: n,
      lanzar: r
    }
  }
  apunteDe(e, t) {
    return t.cancela ? null : Y(e, t.slot, t.arrastre)
  }
  cursorDe(e, t, n, r) {
    if (!e) return this.enVivo;
    if (n) return n.punto;
    if (r) return r.punto;
    if (t?.cancela) return this.enVivo;
    let i = this.ultimo ? Y(e, this.ultimo.slot, this.ultimo.arrastre) : null;
    return i ? i.punto : Po(e)
  }
};

export { lo, ko, Y, Po, Io };
