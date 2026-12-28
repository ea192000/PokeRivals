// Battle HUD: life bars, portraits, team and messages
import { ft as pixelArt, lt as Be, Pt as Ee, gt as Fe, ht as Ie, dt as Pe, vt as S, rt as Ue, pt as Ve, st as We, $ as _e, Ht as b, bt as je, _t as ke, yt as qe, ot as x } from "/js/game/hud-stages.js";
import { fitPortrait, Ot as Ht, c as Kt, St as Ut, ct as qt } from "/js/game/index.js";
import { o as Je, s as Xe, r as Ye } from "/js/game/life.js";
import { o as fe } from "/js/game/catalog.js";
import { r as he } from "/js/game/names.js";

// What a Pokémon of the team strip may take of its 50 × 34 box (tracking.css .miembro): the bar is at the bottom and the
// slanted sides may cut its corners
var MINI_FIT = [46, 28];

// The arrow of the one chosen for the switch: its first two rows cover the edge of the card, the rest has a black edge like the speech bubbles
var ARROW = [`.XXXXXXX.`, `.XXXXXXX.`, `.KXXXXXK.`, `..KXXXK..`, `...KXK...`, `....K....`],
  chosenArrow = color => pixelArt(ARROW, {
    K: `#000000`,
    X: color
  }, 1, `flecha`);

function Ha(e, t) {
  e.hidden = t === null, e.replaceChildren(...t ? [x(`span`, {
    class: `apodo contorno-txt`
  }, t.apodo), t.bot ? x(`span`, {
    class: `chip-bot`
  }, t.bot) : ``] : [])
}

var Ua = 1.4;

var Wa = 2;

function Ga(e, t) {
  let n = b().hud;
  return t ? e.cambiando ? {
    texto: n.cambiando,
    listo: !1
  } : e.espera > 0 ? {
    texto: `${e.enCombate?n.enCombate:n.cambioEn}${S(e.espera)}`,
    listo: !1
  } : {
    texto: n.listo,
    listo: !0
  } : {
    texto: n.sinCambios,
    listo: !1
  }
}

function Ka(e) {
  return e.map(e => `${e.key}:${Math.round(40*Ye(e.hp,e.maxHp))}:${+!!e.ko}:${+!!e.activo}:${+!!e.elegido}`).join(`,`)
}

var qa = e => e.map(e => `${e.key}:${+!!e.shiny}:${+!!e.ko}:${+!!e.activo}:${+!!e.elegido}`).join(`,`);

var Ja = e => e ? `${e.key}|${+!!e.shiny}|${e.nombre}|${e.estados.join(`.`)}|${e.objeto??``}|${e.maxHp??``}|${e.tipoTera??``}|${(e.tipos||[]).join(`.`)}` : ``;

// An attack's card is drawn again when any of this changes: its type too (some change it in the middle of the battle)
var cardKey = e => `${e.id}:${e.cargasMax??1}:${e.tipo}:${+!!e.boosted}:${e.special||``}`;

function Ya(e) {
  let t = Ht[e];
  return t ? Ut(t) : String(e + 1)
}

var Xa = class {
  el;
  propio = null;
  rival = null;
  aliado = null;
  rivalAliado = null;
  equipoEl = x(`div`, {
    class: `equipo`
  });
  equipoAliadoEl = x(`div`, {
    class: `equipo aliado`
  });
  bancoEl = x(`div`, {
    class: `equipo`
  });
  bancoAliadoEl = x(`div`, {
    class: `equipo aliado`
  });
  bancoIzqEl = x(`div`, {
    class: `equipo`
  });
  movsEl = x(`div`, {
    class: `movs`
  });
  movsP2El = x(`div`, {
    class: `movs movs-p2`,
    hidden: ``
  });
  cambioEl = x(`div`, {
    class: `zona-cambio`
  });
  avisoEl = x(`div`, {
    class: `aviso-hud`,
    hidden: ``
  });
  objetoEl = x(`div`, {
    class: `objeto-activado`,
    hidden: ``
  });
  objetoHasta = 0;
  chipsCampoEl = x(`div`, {
    class: `chips-campo`
  });
  arenaEl = x(`div`, {
    class: `chip-arena`,
    "data-forma": `< >`,
    hidden: ``
  });
  climaEl = x(`div`, {
    class: `chip-clima`,
    "data-forma": `< >`,
    hidden: ``
  });
  terrenoEl = x(`div`, {
    class: `chip-terreno`,
    "data-forma": `< >`,
    hidden: ``
  });
  salaEl = x(`div`, {
    class: `chip-sala`,
    "data-forma": `< >`,
    hidden: ``
  });
  duenoIzqEl = x(`div`, {
    class: `dueno-lado propio`,
    hidden: ``
  });
  duenoDerEl = x(`div`, {
    class: `dueno-lado rival`,
    hidden: ``
  });
  tarjetas = [];
  tarjetasP2 = [];
  esquiva = null;
  esquivaP2 = null;
  claves = {
    equipo: ``,
    estructura: ``,
    banco: ``,
    bancoEstructura: ``,
    bancoIzq: ``,
    equipoAliado: ``,
    estructuraAliado: ``,
    bancoAliado: ``,
    movs: ``,
    movsP2: ``,
    cambio: ``,
    cambioEstructura: ``
  };
  minis = [];
  minisAliado = [];
  minisRival = [];
  cambioVivo = null;
  avisoHasta = 0;
  sucio = !1;
  constructor() {
    this.el = x(`div`, {
      class: `escenario hud-a`,
      "aria-hidden": `true`
    }, this.movsEl, this.movsP2El, this.cambioEl, this.avisoEl, this.objetoEl, this.chipsCampoEl, this.duenoIzqEl, this.duenoDerEl)
  }
  ponerDuenos(e, t) {
    Ha(this.duenoIzqEl, e), Ha(this.duenoDerEl, t)
  }
  anunciarObjeto(e) {
    let t = fe(e);
    t && (this.objetoHasta = performance.now() + Wa * 1e3, this.objetoEl.replaceChildren(Kt(e, 2) ?? ``, x(`span`, {}, b().hud.objetoActivado(he(t).toUpperCase()))), this.objetoEl.hidden = !1)
  }
  ponerArena(e) {
    this._ensureChips(), this.arenaEl.hidden = e === null, this.arenaEl.textContent = e === null ? `` : b().hud.arena(e), this.sucio = !0
  }
  ponerClima(e, s) {
    this.ponerCampo({
      clima: {
        id: e || null,
        queda: s || 0
      },
      terreno: {
        id: null,
        queda: 0
      },
      sala: {
        id: null,
        queda: 0
      }
    })
  }
  ponerCampo(m) {
    this._ensureChips();
    let h = b().hud;
    let chip = (el, fn, fila) => {
      if (!fila || !fila.id || !fn) {
        el.hidden = !0, el.textContent = ``;
        return
      }
      // The field's name: section "fields"
      let n = fn(window.PR_IDIOMA.t(`fields.${fila.id}.nombre`) ?? fila.id) + (fila.queda > 0 ? ` · ${Math.ceil(fila.queda)}` : ``);
      el.hidden = !1, el.textContent !== n && (el.textContent = n, this.sucio = !0)
    };
    chip(this.climaEl, h.clima, m && m.clima);
    chip(this.terrenoEl, h.terreno, m && m.terreno);
    chip(this.salaEl, h.sala, m && m.sala)
  }
  _ensureChips() {
    if (this._chipsOk) return;
    this._chipsOk = !0;
    this.chipsCampoEl.append(this.arenaEl, this.climaEl, this.terrenoEl, this.salaEl)
  }
  avisar(e, t = Ua, n = `normal`) {
    this.avisoHasta = performance.now() + t * 1e3, this.avisoEl.textContent = e, this.avisoEl.classList.toggle(`fuerte`, n === `fuerte`), this.avisoEl.hidden = !1
  }
  limpiar() {
    this.propio?.raiz.remove(), this.rival?.raiz.remove(), this.aliado?.raiz.remove(), this.rivalAliado?.raiz.remove(), this.propio = null, this.rival = null, this.aliado = null, this.rivalAliado = null, this.tarjetas = [], this.esquiva = null, this.movsEl.replaceChildren(), this.cambioEl.replaceChildren(), this.claves = {
      equipo: ``,
      estructura: ``,
      banco: ``,
      bancoIzq: ``,
      equipoAliado: ``,
      estructuraAliado: ``,
      bancoAliado: ``,
      movs: ``,
      cambio: ``,
      cambioEstructura: ``
    }, this.minis = [], this.minisAliado = [], this.cambioVivo = null, this.avisoEl.hidden = !0, this.objetoEl.hidden = !0, this.climaEl.hidden = !0
  }
  render(e, t) {
    if (e.espejo) return this.renderEspejo(e, t);
    e = {
      ...e,
      propio: e.propioVista ?? e.propio,
      aliado: e.aliadoVista ?? e.aliado,
      equipo: e.equipoVista ?? e.equipo
    };
    this.renderPropio(e, t), this.renderRival(e, t), this.renderAliados(e, t), this.renderMovimientos(e), this.renderCambio(e), this.cerrarCuadro()
  }
  renderEspejo(e, t) {
    e = {
      ...e,
      equipo: e.equipoVista ?? e.equipo
    };
    this.propio = this.fichaEnPorcentaje(this.propio, e.rival, e.bancoRival, !1, this.bancoIzqEl, `bancoIzq`, t);
    this.bancoEl.classList.add(`con-minis`);
    this.rival = this.fichaConMinisRival(this.rival, e.propio, e.equipo, this.bancoEl, `banco`, t);
    this.renderAliadosEspejo(e, t), this.renderMovimientos(e), this.renderCambio(e), this.cerrarCuadro()
  }
  renderAliadosEspejo(e, t) {
    let hay = !!(e.aliado && e.aliado.propio),
      hayR = !!(e.rivalAliado && e.rivalAliado.rival);
    this.rival?.raiz.classList.toggle(`con-aliado`, hay), this.propio?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let f = e.aliado.propio,
        n = Ja(f);
      (!this.aliado || this.aliado.clave !== n || !this.aliado.raiz.classList.contains(`rival`)) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(f, !0, n, !1, !0), this.rival?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.aliado.raiz);
      let r = this.aliado;
      this.drawSeconds(r, f), r.barra.pintar(Ye(f.hp, f.maxHp), t);
      let i = String(Je(f.hp));
      r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
      let m = `/${Je(f.maxHp)}`;
      r.numero.lastChild && r.numero.lastChild.textContent !== m && (r.numero.lastChild.textContent = m)
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let f = e.rivalAliado.rival,
        n = Ja(f);
      (!this.rivalAliado || this.rivalAliado.clave !== n || !this.rivalAliado.raiz.classList.contains(`propio`)) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(f, !1, n, !0, !0), this.propio?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.rivalAliado.raiz);
      let r = this.rivalAliado;
      r.raiz.classList.toggle(`en-niebla`, e.rivalAliado.rival.enNiebla === !0);
      this.drawSeconds(r, f), r.barra.pintar(f.vida, t);
      let i = Xe(f.vida);
      r.numero.textContent !== i && (r.numero.textContent = i)
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
  }
  renderEspectador(e, t) {
    this.propio = this.fichaEnPorcentaje(this.propio, e.izquierda, e.bancoIzquierda, !1, this.bancoIzqEl, `bancoIzq`, t), this.rival = this.fichaEnPorcentaje(this.rival, e.derecha, e.bancoDerecha, !0, this.bancoEl, `banco`, t);
    let hay = !!e.izquierdaAliado,
      hayR = !!e.derechaAliado;
    this.propio?.raiz.classList.toggle(`con-aliado`, hay), this.rival?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let n = Ja(e.izquierdaAliado);
      (!this.aliado || this.aliado.clave !== n) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(e.izquierdaAliado, !1, n, !0, !0), this.propio?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.aliado.raiz);
      this.drawSeconds(this.aliado, e.izquierdaAliado), this.aliado.barra.pintar(e.izquierdaAliado.vida, t);
      let i = Xe(e.izquierdaAliado.vida);
      this.aliado.numero.textContent !== i && (this.aliado.numero.textContent = i)
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let n = Ja(e.derechaAliado);
      (!this.rivalAliado || this.rivalAliado.clave !== n) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(e.derechaAliado, !0, n, !0, !0), this.rival?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.rivalAliado.raiz);
      this.rivalAliado.raiz.classList.toggle(`en-niebla`, e.derechaAliado.enNiebla === !0), this.drawSeconds(this.rivalAliado, e.derechaAliado), this.rivalAliado.barra.pintar(e.derechaAliado.vida, t);
      let i = Xe(e.derechaAliado.vida);
      this.rivalAliado.numero.textContent !== i && (this.rivalAliado.numero.textContent = i)
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
    this.cerrarCuadro()
  }
  // Dynamax: the time left, in a tag like the attacks'. Only the tag changes: the card is not drawn again
  drawSeconds(card, e) {
    let t = e.seconds > 0 ? S(e.seconds) : ``,
      n = card.seconds;
    n.firstChild.textContent !== t && (n.firstChild.textContent = t, n.hidden = !t, this.sucio = !0)
  }
  cerrarCuadro() {
    !this.avisoEl.hidden && performance.now() >= this.avisoHasta && (this.avisoEl.hidden = !0), !this.objetoEl.hidden && performance.now() >= this.objetoHasta && (this.objetoEl.hidden = !0), this.sucio && (this.sucio = !1, this.fitMoves(), je(this.el))
  }
  renderPropio(e, t) {
    e = {
      ...e,
      equipo: e.equipoVista ?? e.equipo
    };
    let n = Ja(e.propio);
    (!this.propio || this.propio.clave !== n) && (this.propio?.raiz.remove(), this.propio = this.lado(e.propio, !1, n), this.propio.raiz.append(this.equipoEl), this.el.prepend(this.propio.raiz), this.claves.equipo = ``, this.claves.estructura = ``);
    let r = this.propio;
    this.drawSeconds(r, e.propio), r.barra.pintar(Ye(e.propio.hp, e.propio.maxHp), t);
    let i = String(Je(e.propio.hp));
    r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
    let maxTxt = `/${Je(e.propio.maxHp)}`;
    r.numero.lastChild && r.numero.lastChild.textContent !== maxTxt && (r.numero.lastChild.textContent = maxTxt);
    let a = e.propio.etapas.map(e => `${e.txt}${e.n}`).join(`,`);
    a !== r.etapasClave && r.etapasEl && (r.etapasClave = a, r.etapasEl.replaceChildren(...We(e.propio.etapas)));
    let o = Ka(e.equipo);
    if (o !== this.claves.equipo) {
      this.claves.equipo = o;
      let t = qa(e.equipo);
      t === this.claves.estructura ? e.equipo.forEach((e, t) => {
        let n = this.minis[t];
        n && Pe(n, e.hp, e.maxHp)
      }) : (this.claves.estructura = t, this.minis = e.equipo.map(e => e.ko ? null : qe(e.hp, e.maxHp)), this.equipoEl.replaceChildren(...e.equipo.map((e, t) => x(`div`, {
        class: `hueco-miembro`
      }, x(`div`, {
        class: `miembro${e.activo?` activo`:``}${e.elegido?` elegido`:``}${e.ko?` ko`:``}`,
        "data-forma": `/ /`
      }, fitPortrait(e.key, `propio`, ...MINI_FIT, e.shiny === !0), this.minis[t] ?? x(`span`, {
        class: `x`
      }, `×`)), e.elegido && !e.activo ? x(`span`, {
        class: `sobre${e.lower ? ` lower` : ``}`
      }, chosenArrow(`#19e6ff`)) : null))), this.sucio = !0)
    }
  }
  renderRival(e, t) {
    e.bancoRivalMinis ? (this.bancoEl.classList.add(`con-minis`), this.rival = this.fichaConMinisRival(this.rival, e.rival, e.bancoRival, this.bancoEl, `banco`, t)) : (this.bancoEl.classList.remove(`con-minis`), this.claves.bancoEstructura = ``, this.rival = this.fichaEnPorcentaje(this.rival, e.rival, e.bancoRival, !0, this.bancoEl, `banco`, t))
  }
  fichaConMinisRival(e, t, n, i, a, o) {
    let num = t != null && t.hp != null && t.maxHp != null,
      s = Ja(t),
      c = e;
    if ((!c || c.clave !== s) && (c?.raiz.remove(), c = t ? this.lado(t, !0, s, !num) : null, c && (c.raiz.append(i), this.el.prepend(c.raiz)), this.claves[a] = ``, this.claves.bancoEstructura = ``), !c || !t) return c;
    c.raiz.classList.toggle(`en-niebla`, t.enNiebla === !0), this.drawSeconds(c, t);
    if (num) {
      c.barra.pintar(Ye(t.hp, t.maxHp), o);
      let hpTxt = String(Je(t.hp));
      c.numero.firstChild?.textContent !== hpTxt && (c.numero.firstChild.textContent = hpTxt);
      let maxTxt = `/${Je(t.maxHp)}`;
      c.numero.lastChild && c.numero.lastChild.textContent !== maxTxt && (c.numero.lastChild.textContent = maxTxt)
    } else {
      c.barra.pintar(t.vida, o);
      let l = Xe(t.vida);
      c.numero.textContent !== l && (c.numero.textContent = l)
    }
    let u = Ka(n);
    if (u !== this.claves[a]) {
      this.claves[a] = u;
      let est = qa(n);
      est === this.claves.bancoEstructura ? n.forEach((mon, idx) => {
        let m = this.minisRival[idx];
        m && Pe(m, mon.hp, mon.maxHp)
      }) : (this.claves.bancoEstructura = est, this.minisRival = n.map(mon => mon.ko ? null : qe(mon.hp, mon.maxHp)), i.replaceChildren(...n.map((mon, idx) => x(`div`, {
        class: `hueco-miembro`
      }, x(`div`, {
        class: `miembro${mon.activo?` activo`:``}${mon.elegido?` elegido`:``}${mon.ko?` ko`:``}`,
        "data-forma": `\\ \\`
      }, fitPortrait(mon.key, `rival`, ...MINI_FIT, mon.shiny === !0), this.minisRival[idx] ?? x(`span`, {
        class: `x`
      }, `×`)), mon.elegido && !mon.activo ? x(`span`, {
        class: `sobre${mon.lower ? ` lower` : ``}`
      }, chosenArrow(`#ff2d95`)) : null))), this.sucio = !0)
    }
    return c
  }
  fichaEnPorcentaje(e, t, n, r, i, a, o, al = !1) {
    let s = Ja(t),
      c = e;
    if ((!c || c.clave !== s) && (c?.raiz.remove(), c = t ? this.lado(t, r, s, !0, al) : null, c && (c.raiz.append(i), al || this.el.prepend(c.raiz)), this.claves[a] = ``), !c || !t) return c;
    c.raiz.classList.toggle(`en-niebla`, t.enNiebla === !0), this.drawSeconds(c, t), c.barra.pintar(t.vida, o);
    let l = Xe(t.vida);
    c.numero.textContent !== l && (c.numero.textContent = l);
    let u = n.map(e => `${+!!e.ko}${+!!e.activo}`).join(`,`);
    return u !== this.claves[a] && (this.claves[a] = u, i.replaceChildren(...n.map(e => Ve(e, 1)))), c
  }
  lado(e, t, n, r = t, al = !1) {
    // The inner end of the card (the ally's leans the other way) and the tags of its types and states: on side 2, mirrored
    let slant = al === t ? `/` : `\\`,
      i = t ? `${slant} |` : `| ${slant}`,
      tag = n => (t && (n.dataset.forma = `\\ \\`), n),
      a = _e(t, 12, 10, 10),
      o = r ? x(`span`, {
        class: `ps dato10`
      }, ``) : x(`span`, {
        class: `ps dato10`
      }, ``, x(`small`, {}, ``)),
      s = t ? null : x(`span`, {
        class: `etapas`
      }),
      seconds = x(`span`, {
        class: `cd-seg`,
        "data-forma": `${slant} ${slant}`,
        hidden: ``
      }, x(`span`, {})),
      c = x(`div`, {
        class: al ? `panel-aliado ${t?`rival`:`propio`}` : `lado ${t?`rival`:`propio`}`
      }, x(`div`, {
        class: `ficha${al?` aliado`:``}`,
        "data-forma": i
      }, x(`div`, {
        class: `placa`
      }, x(`span`, {
        class: `nombre`
      }, e.nombre), x(`span`, {
        class: `nivel`
      }, x(`small`, {}, b().hud.nivel), x(`b`, {
        class: `dato10`
      }, String(e.nivel))), e.objeto ? x(`span`, {
        class: `objeto-hud`
      }, Kt(e.objeto, 2)) : null), x(`div`, {
        class: `fila-vida`
      }, a.el, o), x(`div`, {
        class: `abajo`
      }, ...e.tipos.map(t => {
        let n = tag(Ue(t));
        return e.tipoTera && t !== e.tipoTera && n.classList.add(`tera-tenue`), n
      }), ...e.estados.map(e => tag(Be(e))), s)), x(`span`, {
        class: `sprite-lado`
      }, qt(e.key, t ? `rival` : `propio`, 2, e.shiny === !0)), seconds);
    return !r && `maxHp` in e && (o.lastChild.textContent = `/${Je(e.maxHp)}`), this.sucio = !0, {
      raiz: c,
      barra: a,
      numero: o,
      seconds,
      clave: n,
      etapasEl: s,
      etapasClave: ``
    }
  }
  renderAliados(e, t) {
    let hay = !!(e.aliado && e.aliado.propio),
      hayR = !!(e.rivalAliado && e.rivalAliado.rival);
    this.propio?.raiz.classList.toggle(`con-aliado`, hay), this.rival?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let n = Ja(e.aliado.propio);
      (!this.aliado || this.aliado.clave !== n) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(e.aliado.propio, !1, n, !1, !0), this.propio?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.aliado.raiz);
      let r = this.aliado;
      this.drawSeconds(r, e.aliado.propio), r.barra.pintar(Ye(e.aliado.propio.hp, e.aliado.propio.maxHp), t);
      let i = String(Je(e.aliado.propio.hp));
      r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
      let a = e.aliado.propio.etapas.map(e => `${e.txt}${e.n}`).join(`,`);
      a !== r.etapasClave && r.etapasEl && (r.etapasClave = a, r.etapasEl.replaceChildren(...We(e.aliado.propio.etapas)))
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let riv = e.rivalAliado.rival,
        num = riv.hp != null && riv.maxHp != null,
        n = Ja(riv);
      (!this.rivalAliado || this.rivalAliado.clave !== n) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(riv, !0, n, !num, !0), this.rival?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.rivalAliado.raiz);
      let r = this.rivalAliado;
      r.raiz.classList.toggle(`en-niebla`, e.rivalAliado.rival.enNiebla === !0), this.drawSeconds(r, riv);
      if (num) {
        r.barra.pintar(Ye(riv.hp, riv.maxHp), t);
        let hpTxt = String(Je(riv.hp));
        r.numero.firstChild?.textContent !== hpTxt && (r.numero.firstChild.textContent = hpTxt);
        let maxTxt = `/${Je(riv.maxHp)}`;
        r.numero.lastChild && r.numero.lastChild.textContent !== maxTxt && (r.numero.lastChild.textContent = maxTxt)
      } else {
        r.barra.pintar(riv.vida, t);
        let i = Xe(riv.vida);
        r.numero.textContent !== i && (r.numero.textContent = i)
      }
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
  }
  renderMovimientos(e) {
    this.el.classList.toggle(`multi`, !!e.multi);
    this.fijarDisp(this.movsEl, e.multi ? e.dispP1 : null);
    let t = `${e.movimientos.map(cardKey).join(`,`)}|${e.seleccionado}|${e.esquiva?e.esquiva.cooldownTotal+`:`+(e.esquiva.cargasMax??1):``}`;
    t !== this.claves.movs && (this.claves.movs = t, this.tarjetas = e.movimientos.map((t, n) => Fe({
      tecla: Ya(n),
      accion: Ee[n],
      nombre: t.nombre,
      tipo: t.tipo,
      boosted: t.boosted,
      special: t.special,
      cargas: t.cargasMax ?? 1
    }, n === e.seleccionado)), this.esquiva = e.esquiva ? Ie(Ut(`esquivar`).toUpperCase(), e.esquiva.cargasMax ?? 1) : null, this.movsEl.replaceChildren(...this.tarjetas.map(e => e.el), ...this.esquiva ? [this.esquiva.el] : []), this.movsEl.fittedTo = null, this.sucio = !0), e.movimientos.forEach((e, t) => {
      let n = this.tarjetas[t];
      n?.enfriar(e.cooldownTotal > 0 ? e.cooldown / e.cooldownTotal : 0, e.cooldown) && (this.sucio = !0), n?.cargar(e.cargas ?? 0)
    });
    let n = e.esquiva;
    n && this.esquiva?.enfriar(n.cooldownTotal > 0 ? n.cooldown / n.cooldownTotal : 0, n.cooldown) && (this.sucio = !0), n && this.esquiva?.cargar(n.cargas ?? 0) && (this.sucio = !0), this.renderMovimientosP2(e)
  }
  // Room of each move bar: with one player, up to the CAMBIO box; with two, each has its half of the screen. Only when a bar does
  // not fit, its longest names are cut, and only by what is missing: the ones shorter than the cut stay whole
  fitMoves() {
    let {
      movsEl: p1,
      movsP2El: p2
    } = this, box = this.cambioEl.querySelector(`.cambio`), half = this.el.offsetWidth / 2;
    if (this.el.classList.contains(`multi`)) {
      // The others only show their key: the chosen one's texts are the ones that can be too long
      this.cutNames(p1, half - p1.offsetLeft, `.sel`), this.cutNames(p2, p2.offsetLeft + p2.offsetWidth - half, `.sel`)
    } else if (box?.offsetWidth) {
      // Both sides are slanted alike: at the top of the dodge, 30 px up, the box's is 15 px further right
      this.cutNames(p1, box.offsetLeft + 15 - 4 - p1.offsetLeft, `:not(.sel, .esquiva)`)
    }
  }
  cutNames(bar, room, which) {
    if (!bar.offsetWidth || bar.fittedTo === room) return;
    bar.fittedTo = room;
    let texts = [...bar.querySelectorAll(`.hueco-mov${which} .mov-txt`)];
    texts.forEach(t => (t.classList.remove(`cut`), t.style.maxWidth = ``));
    let over = bar.offsetWidth - room;
    if (over <= 0) return;
    let widths = texts.map(t => t.offsetWidth),
      cap = Math.max(...widths);
    for (; cap > 0 && widths.reduce((sum, w) => sum + Math.max(0, w - cap), 0) < over;) cap--;
    texts.forEach((t, i) => widths[i] > cap && (t.classList.add(`cut`), t.style.maxWidth = `${cap}px`))
  }
  fijarDisp(el, d) {
    let v = d === `teclado` || d === `mando` ? d : ``;
    if ((el.dataset.disp || ``) === v) return;
    v ? el.dataset.disp = v : delete el.dataset.disp;
    this.sucio = !0
  }
  renderMovimientosP2(e) {
    let p = e.p2;
    if (!p) {
      this.movsP2El.hidden = !0, (this.movsP2El.childNodes.length || this.claves.movsP2) && (this.movsP2El.replaceChildren(), this.claves.movsP2 = ``, this.tarjetasP2 = [], this.esquivaP2 = null, this.sucio = !0);
      return
    }
    // On the rival's side its cyan is side 2's colour
    this.movsP2El.hidden = !1, this.movsP2El.classList.toggle(`side-2`, p.id !== `aliado2`), this.fijarDisp(this.movsP2El, p.disp);
    let t = `${p.movimientos.map(cardKey).join(`,`)}|${p.seleccionado}|${p.esquiva?p.esquiva.cooldownTotal+`:`+(p.esquiva.cargasMax??1):``}`;
    t !== this.claves.movsP2 && (this.claves.movsP2 = t, this.tarjetasP2 = p.movimientos.map((mv, n) => Fe({
      tecla: Ya(n),
      accion: Ee[n],
      nombre: mv.nombre,
      tipo: mv.tipo,
      boosted: mv.boosted,
      special: mv.special,
      cargas: mv.cargasMax ?? 1
    }, n === p.seleccionado)), this.esquivaP2 = p.esquiva ? Ie(Ut(`esquivar`).toUpperCase(), p.esquiva.cargasMax ?? 1) : null, this.movsP2El.replaceChildren(...this.tarjetasP2.map(tr => tr.el), ...this.esquivaP2 ? [this.esquivaP2.el] : []), this.movsP2El.fittedTo = null, this.sucio = !0), p.movimientos.forEach((mv, idx) => {
      let n = this.tarjetasP2[idx];
      n?.enfriar(mv.cooldownTotal > 0 ? mv.cooldown / mv.cooldownTotal : 0, mv.cooldown) && (this.sucio = !0), n?.cargar(mv.cargas ?? 0)
    });
    let esq = p.esquiva;
    esq && this.esquivaP2?.enfriar(esq.cooldownTotal > 0 ? esq.cooldown / esq.cooldownTotal : 0, esq.cooldown) && (this.sucio = !0), esq && this.esquivaP2?.cargar(esq.cargas ?? 0) && (this.sucio = !0)
  }
  renderCambio(e) {
    if (e.multi) {
      (this.cambioEl.childNodes.length || this.claves.cambio) && (this.cambioEl.replaceChildren(), this.claves.cambio = ``, this.claves.cambioEstructura = ``, this.cambioVivo = null, this.sucio = !0);
      return
    }
    let t = e.equipo.find(e => e.elegido && !e.activo && !e.ko) ?? null,
      n = Ga(e.cambio, t !== null),
      r = t ? `${t.key}:${Math.round(40*Ye(t.hp,t.maxHp))}|${n.texto}` : n.texto;
    if (r === this.claves.cambio) return;
    this.claves.cambio = r;
    let i = t?.key ?? ``,
      a = this.cambioVivo;
    if (a && i === this.claves.cambioEstructura) {
      t && a.mini && Pe(a.mini, t.hp, t.maxHp), a.pie.className = n.listo ? `listo` : `espera`, a.pie.textContent = n.texto, this.sucio = !0;
      return
    }
    this.claves.cambioEstructura = i;
    let o = t ? qe(t.hp, t.maxHp) : null,
      s = x(`span`, {
        class: n.listo ? `listo` : `espera`
      }, n.texto);
    this.cambioVivo = {
      mini: o,
      pie: s
    };
    let c = [x(`div`, {
      class: `cambio propio`,
      "data-forma": `/ |`
    }, x(`span`, {
      class: `titulo`
    }, t ? b().hud.cambioA : b().hud.cambio), x(`span`, {
      class: `teclas`
    }, ke(Ut(`bancoIzq`).toUpperCase(), ``, `bancoIzq`), ke(Ut(`bancoDer`).toUpperCase(), ``, `bancoDer`)), x(`span`, {
      class: `nom contorno-txt`
    }, t?.nombre ?? `—`), o, x(`span`, {
      class: `pie`
    }, ke(Ut(`sacar`).toUpperCase(), `cian`, `sacar`), s))];
    t && c.push(x(`span`, {
      class: `cambio-sprite`
    }, qt(t.key, `propio`, 1, t.shiny === !0))), this.cambioEl.replaceChildren(...c), this.sucio = !0
  }
};

export { Xa };
