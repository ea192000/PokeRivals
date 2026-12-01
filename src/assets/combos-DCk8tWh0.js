var e = `kitear`,
  t = {
    horizonte: 1.5,
    kitear: 2
  };

function n(e, t) {
  switch (e.tipo) {
    case `rivalConEstado`:
      return t.rival[e.estado];
    case `rivalEnRango`:
      return t.d <= e.max && t.d >= (e.min ?? 0);
    case `propioConEtapa`:
      return t.etapa(e.stat) >= e.min;
    case `cooldownListo`:
      return t.listo(e.movimiento);
    case `rivalAturdido`:
      return t.rival.aturdido
  }
}
var r = (e, t) => e.precondicion.every(e => n(e, t));

function i(e, n, i, a) {
  if (!n) {
    for (let n of e) {
      let e = n.pasos[0];
      if (e && e.movimiento !== `kitear` && r(e, i) && i.puede(e.movimiento)) return {
        plan: {
          combo: n,
          paso: 0,
          hasta: a + t.horizonte
        },
        accion: {
          tipo: `tirar`,
          movimiento: e.movimiento,
          repuesto: !1
        }
      }
    }
    return {
      plan: null,
      accion: null
    }
  }
  let o = n.combo.pasos[n.paso];
  return !o || a > n.hasta ? {
    plan: null,
    accion: null
  } : o.movimiento === `kitear` ? {
    plan: n,
    accion: {
      tipo: `kitear`
    }
  } : r(o, i) ? i.puede(o.movimiento) ? {
    plan: n,
    accion: {
      tipo: `tirar`,
      movimiento: o.movimiento,
      repuesto: !1
    }
  } : o.repuesto && i.puede(o.repuesto) ? {
    plan: n,
    accion: {
      tipo: `tirar`,
      movimiento: o.repuesto,
      repuesto: !0
    }
  } : {
    plan: null,
    accion: null
  } : {
    plan: n,
    accion: {
      tipo: `esperar`
    }
  }
}

function a(e, n) {
  let r = e.paso + 1,
    i = e.combo.pasos[r];
  return i ? {
    combo: e.combo,
    paso: r,
    hasta: n + (i.movimiento === `kitear` ? t.kitear : t.horizonte)
  } : null
}
var o = {
    erika: {
      nombre: `Somnífero → Rayo Solar`,
      pasos: [{
        movimiento: `sleep-powder`,
        precondicion: []
      }, {
        movimiento: `solar-beam`,
        precondicion: [{
          tipo: `rivalConEstado`,
          estado: `dormido`
        }],
        repuesto: `razor-leaf`
      }]
    },
    koga: {
      nombre: `Tóxico → Protección → kitear`,
      pasos: [{
        movimiento: `toxic`,
        precondicion: []
      }, {
        movimiento: `protect`,
        precondicion: [{
          tipo: `rivalConEstado`,
          estado: `envenenado`
        }]
      }, {
        movimiento: e,
        precondicion: []
      }]
    },
    sabrina: {
      nombre: `Reflejo → Psíquico → Bola Sombra`,
      pasos: [{
        movimiento: `reflect`,
        precondicion: [{
          tipo: `rivalEnRango`,
          max: 260
        }]
      }, {
        movimiento: `psychic`,
        precondicion: [],
        repuesto: `psybeam`
      }, {
        movimiento: `shadow-ball`,
        precondicion: [],
        repuesto: `psybeam`
      }]
    },
    blaine: {
      nombre: `Nitrocarga → Llamarada`,
      pasos: [{
        movimiento: `flame-charge`,
        precondicion: []
      }, {
        movimiento: `fire-blast`,
        precondicion: [{
          tipo: `propioConEtapa`,
          stat: `velocidad`,
          min: 1
        }],
        repuesto: `flamethrower`
      }]
    }
  },
  s = class {
    plan = null;
    cuenta = {
      empezados: 0,
      completos: 0,
      abandonados: 0,
      repuestos: 0
    };
    get metrica() {
      return {
        ...this.cuenta
      }
    }
    kitea(e) {
      let t = this.plan;
      return t !== null && t.combo.pasos[t.paso]?.movimiento === `kitear` && e <= t.hasta
    }
    comprometido(e) {
      let t = this.plan;
      return t !== null && t.combo.pasos[t.paso]?.movimiento !== `kitear` && e <= t.hasta
    }
    decidir(e, t, n) {
      let r = this.plan,
        {
          plan: a,
          accion: o
        } = i(e, r, t, n);
      return r && !a && this.soltar(), this.plan = a, !r && a && this.cuenta.empezados++, o?.tipo === `tirar` && o.repuesto && this.cuenta.repuestos++, o
    }
    avanzar(e) {
      this.plan && (this.plan = a(this.plan, e), this.plan || this.cuenta.completos++)
    }
    soltar() {
      let e = this.plan;
      e && (e.combo.pasos[e.paso]?.movimiento === `kitear` ? this.cuenta.completos++ : this.cuenta.abandonados++, this.plan = null)
    }
  };
export {
  s as n, o as t
};
