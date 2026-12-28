// On-screen joystick and buttons for touch screens
import { U as De, vt as S, H as Se, Ht as b, G as be, ot as x } from "/js/game/hud-stages.js";
import { lt as Yt, s as Zt } from "/js/game/index.js";
import { _o as g } from "/js/rules/regions.js";
import { n as l } from "/js/game/language.js";
import { loadTouchLayout, fitTouchLayout, onTouchLayoutChange, benchGeometry, stickRest, setOpacityVars } from "/js/game/touch-layout.js";

var J = {
    zonaJoystick: {
      x: 0,
      y: 136,
      w: 480,
      h: 404
    },
    // Where the idle joystick is drawn (touch-layout.js stickRest: inside its area)
    reposo: {
      x: 120,
      y: 430
    },
    radioJoystick: 56,
    zonaMuerta: .18,
    movimientos: [{
      x: 858,
      y: 464,
      r: 40
    }, {
      x: 748,
      y: 484,
      r: 35
    }, {
      x: 774,
      y: 376,
      r: 35
    }, {
      x: 874,
      y: 344,
      r: 35
    }],
    esquivar: {
      x: 654,
      y: 484,
      r: 34
    },
    saltar: {
      x: 670,
      y: 398,
      r: 30
    },
    // Centered on the screen (960 wide)
    cancelar: {
      x: 360,
      y: 92,
      w: 240,
      h: 44
    },
    radioDePunteria: 120,
    umbralDeArrastre: 14,
    // The bench: at the top, between the HP bars (the only place that never changes), centered however many there are
    // (5 fit between the bars)
    retratos: {
      centro: 480,
      y: 8,
      lado: 64,
      paso: 66
    }
  };

var wo = {
    w: 60,
    h: 60,
    piso: 0,
    escala: Zt.mini.escala,
    centrar: !0
  };

function To(e) {
  let t = x(`b`, {}),
    n = x(`span`, {
      class: `velo-t`
    }),
    r = x(`span`, {
      class: `seg-t`
    });
  return {
    raiz: x(`div`, {
      class: `boton-t mov-t mov-${e}`
    }, t, n, r),
    nombre: t,
    velo: n,
    seg: r,
    clave: `-`,
    enfriado: ``
  }
}

function Eo(e) {
  let t = Math.max(0, ...e.split(/\s+/).map(e => e.length));
  return t <= 6 ? `corto` : t <= 8 ? `medio` : `largo`
}

function Do(e, t, n, r, i, a) {
  let o = i > 0 && r > 0 ? Math.min(1, r / i) : 0,
    s = o > 0 ? `${Math.round(o*100)}|${S(r)}` : `0`;
  return s === a ? a : (n.classList.toggle(`cd`, o > 0), e.style.setProperty(`--falta`, String(o)), t.textContent = o > 0 ? S(r) : ``, s)
}

var Oo = class {
  el;
  cartel;
  fuente;
  joyBase = x(`span`, {
    class: `joy-base`
  });
  joyPerilla = x(`span`, {
    class: `joy-perilla`
  });
  botones = [0, 1, 2, 3].map(To);
  rotulos = {
    esquiva: x(`b`, {}),
    cancelar: x(`b`, {}),
    salto: x(`b`, {}),
    girar: x(`b`, {}),
    horizontal: x(`span`, {})
  };
  esquiva = {
    raiz: x(`div`, {
      class: `boton-t esq-t`
    }),
    velo: x(`span`, {
      class: `velo-t`
    }),
    seg: x(`span`, {
      class: `seg-t`
    }),
    clave: ``
  };
  cancelar = x(`div`, {
    class: `cancelar-t`
  });
  pantallaCompleta = De((e, t) => {
    let n = x(`button`, {
      type: `button`,
      class: `pantalla-girar`
    }, e);
    return n.addEventListener(`click`, t), n
  }, Se);
  banco = x(`div`, {
    class: `banco-t`
  });
  elige = x(`div`, {
    class: `elige-t`
  });
  textoDeElige = ``;
  fantasma = x(`div`, {
    class: `fantasma-t`
  });
  claveDeBanco = ``;
  esperaDeBanco = ``;
  enRed;
  dejarElIdioma;
  dejarElAcomodo;
  claveDeAcomodo = ``;
  constructor(e, t = {}) {
    this.fuente = e, this.enRed = t.enRed === !0, this.esquiva.raiz.append(this.rotulos.esquiva, this.esquiva.velo, this.esquiva.seg), this.cancelar.append(this.rotulos.cancelar), this.el = x(`div`, {
      class: `escenario capa-tactil`,
      "aria-hidden": `true`
    }, this.joyBase, this.joyPerilla, this.cancelar, this.banco, this.elige, this.fantasma, ...this.botones.map(e => e.raiz), this.esquiva.raiz, x(`div`, {
      class: `boton-t salto-t`
    }, this.rotulos.salto)), this.el.hidden = !0, this.cartel = x(`div`, {
      class: `cartel-girar`
    }, this.rotulos.girar, this.rotulos.horizontal, this.pantallaCompleta), this.cartel.hidden = !0, this.elige.hidden = !0, this.ponerTextos(), this.dejarElIdioma = l(() => this.ponerTextos()), this.dejarElAcomodo = onTouchLayoutChange(() => this.acomodar(!0)), this.acomodar(!0), this.escuchar()
  }
  soltar() {
    this.dejarElIdioma(), this.dejarElAcomodo(), this.el.remove(), this.cartel.remove()
  }
  // Where the player put each control (touch-layout.js): the touch areas (J) and the drawing follow it, kept inside the
  // screen. Again when the margin changes (another window size) or the layout is saved
  acomodar(forzar) {
    let s = this.el.style,
      mx = s.getPropertyValue(`--visual-margin-x`),
      my = s.getPropertyValue(`--visual-margin-y`),
      clave = `${mx}|${my}`;
    if (!forzar && clave === this.claveDeAcomodo) return;
    this.claveDeAcomodo = clave;
    let a = fitTouchLayout(loadTouchLayout(), {
        x: parseFloat(mx) || 0,
        y: parseFloat(my) || 0
      }),
      b = benchGeometry(a.bench),
      // A button keeps its drawing (text included) and grows or shrinks around its centre
      boton = (e, c, base) => {
        e.style.left = `${c.x-base}px`, e.style.top = `${c.y-base}px`, e.style.transform = `scale(${c.r/base})`
      };
    a.moves.forEach((c, i) => {
      J.movimientos[i] = c, boton(this.botones[i].raiz, c, i === 0 ? 40 : 35)
    }), J.esquivar = a.dodge, boton(this.esquiva.raiz, a.dodge, 34), J.saltar = a.jump, boton(this.el.querySelector(`.salto-t`), a.jump, 30), J.cancelar = a.cancel, Object.assign(this.cancelar.style, {
      left: `${a.cancel.x}px`,
      top: `${a.cancel.y}px`,
      width: `${a.cancel.w}px`,
      height: `${a.cancel.h}px`
    }), J.zonaJoystick = a.stick, J.reposo = stickRest(a.stick), J.retratos = {
      centro: a.bench.x,
      y: a.bench.y,
      lado: b.side,
      paso: b.step
    }, Object.assign(this.banco.style, {
      left: `${a.bench.x-480}px`,
      right: `${480-a.bench.x}px`,
      top: `${a.bench.y}px`,
      transform: `scale(${b.scale})`
    }), Object.assign(this.elige.style, {
      left: `${a.bench.x}px`,
      top: `${a.bench.y+b.side+6}px`
    }), setOpacityVars(this.el, a.opacity)
  }
  ponerTextos() {
    let e = b();
    this.rotulos.esquiva.textContent = e.esquiva.nombre, this.rotulos.cancelar.textContent = e.tactil.cancelar, this.rotulos.salto.textContent = e.tactil.salto, this.rotulos.girar.textContent = e.tactil.girar, this.rotulos.horizontal.textContent = this.enRed ? e.tactil.horizontalEnRed : e.tactil.horizontal, this.pantallaCompleta.textContent = be() ? Se.salir : Se.entrar
  }
  mostrar(e) {
    this.el.hidden = !e, e || (this.cartel.hidden = !0)
  }
  girar(e) {
    this.cartel.hidden = !e
  }
  pintar(e, t, n) {
    this.acomodar();
    let r = this.fuente.gestos.vista();
    this.botones.forEach((t, n) => this.pintarBoton(t, e.movimientos[n], r.apuntando?.slot === n && !r.apuntando.enVivo));
    let i = e.esquiva;
    this.esquiva.clave = Do(this.esquiva.velo, this.esquiva.seg, this.esquiva.raiz, i?.cooldown ?? 0, i?.cooldownTotal ?? 0, this.esquiva.clave), this.pintarBanco(t.map(t => e.equipo[t]).filter(e => e !== void 0), e.cambio.espera), this.pintarEleccion(n);
    // The cancel zone also while dragging a portrait: releasing it there does not switch
    let a = r.apuntando !== null && !r.apuntando.enVivo,
      c = a || r.retrato !== null;
    this.cancelar.classList.toggle(`visible`, c), this.cancelar.classList.toggle(`activa`, c && (r.apuntando?.cancela === !0 || r.retrato?.cancela === !0)), this.el.classList.toggle(`apuntando`, a), this.el.classList.toggle(`arrastra-retrato`, r.retrato !== null), this.pintarJoystick(r.joystick), this.pintarFantasma(r.retrato, t, e)
  }
  pintarBoton(e, t, n) {
    let r = t ? `${t.id}|${t.tipo}` : ``;
    r !== e.clave && (e.clave = r, e.raiz.hidden = !t, t && (e.raiz.dataset.tipo = t.tipo, e.raiz.dataset.largo = Eo(t.nombre), e.nombre.textContent = t.nombre)), e.raiz.classList.toggle(`apuntado`, n), e.raiz.classList.toggle(`boosted`, !!t?.boosted), t && (e.enfriado = Do(e.velo, e.seg, e.raiz, t.cooldown, t.cooldownTotal, e.enfriado))
  }
  pintarBanco(e, t) {
    let n = e.map(e => `${e.forma}${e.ko?`x`:``}${e.formaShiny?`*`:``}`).join(`,`);
    n !== this.claveDeBanco && (this.claveDeBanco = n, this.banco.replaceChildren(...e.map(e => x(`div`, {
      class: `ret-t${e.ko?` ko`:``}`
    }, Yt(e.forma, `frente`, wo, e.formaShiny === !0), x(`span`, {
      class: `seg-t`
    })))));
    let r = t > 0 ? S(t) : ``;
    if (r !== this.esperaDeBanco) {
      this.esperaDeBanco = r, this.banco.classList.toggle(`espera`, t > 0);
      for (let e of this.banco.querySelectorAll(`.seg-t`)) e.textContent = r
    }
  }
  pintarEleccion(e) {
    let t = e === void 0 ? `` : e === null || e <= 0 ? b().tactil.eligeOtro : `${b().tactil.eligeOtro} · ${S(e)}`;
    t !== this.textoDeElige && (this.textoDeElige = t, this.elige.textContent = t, this.elige.hidden = t === ``, this.banco.classList.toggle(`elige`, t !== ``))
  }
  pintarJoystick(e) {
    this.el.classList.toggle(`joy-activo`, e !== null);
    let t = e?.origen ?? J.reposo,
      n = e?.perilla ?? t,
      r = J.radioJoystick;
    this.joyBase.style.transform = `translate(${Math.round(t.x-r)}px, ${Math.round(t.y-r)}px)`, this.joyPerilla.style.transform = `translate(${Math.round(n.x-26)}px, ${Math.round(n.y-26)}px)`
  }
  pintarFantasma(e, t, n) {
    // The portrait being brought out stays marked (stronger) while you aim where to release it
    let tomado = e ? t.indexOf(e.slot) : -1;
    [...this.banco.children].forEach((r, i) => r.classList.toggle(`tomado`, i === tomado));
    if (this.fantasma.hidden = !e, !e) return;
    let r = n.equipo[e.slot]?.forma ?? ``;
    this.fantasma.dataset.key !== r && (this.fantasma.dataset.key = r, this.fantasma.replaceChildren(Yt(r, `frente`, wo, n.equipo[e.slot]?.formaShiny === !0))), this.fantasma.style.transform = `translate(${Math.round(e.en.x-32)}px, ${Math.round(e.en.y-32)}px)`, t.includes(e.slot) || (this.fantasma.hidden = !0)
  }
  escuchar() {
    let {
      gestos: e
    } = this.fuente, t = e => {
      let t = this.el.getBoundingClientRect(),
        n = t.width > 0 ? g.width / t.width : 1;
      return {
        x: (e.clientX - t.left) * n,
        y: (e.clientY - t.top) * n
      }
    };
    this.el.addEventListener(`pointerdown`, n => {
      n.preventDefault(), n.target instanceof Element && n.target.setPointerCapture(n.pointerId), e.abajo(n.pointerId, t(n))
    }), this.el.addEventListener(`pointermove`, n => e.mover(n.pointerId, t(n))), this.el.addEventListener(`pointerup`, n => e.arriba(n.pointerId, t(n))), this.el.addEventListener(`pointercancel`, t => e.perdido(t.pointerId)), this.el.addEventListener(`contextmenu`, e => e.preventDefault())
  }
};

export { J, Oo };
