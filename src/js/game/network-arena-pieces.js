import {
  _ as e,
  g as t,
  i as n,
  pt as r,
  v as i,
  y as a
} from "/js/game/end-summary.js";
import {
  Zi as o
} from "/js/rules/regions.js";
import {
  S as s
} from "/js/game/catalog.js";
import {
  t as c
} from "/js/game/names.js";
import {
  Ht as l,
  _ as u,
  et as d,
  ot as f,
  pt as p
} from "/js/game/hud-stages.js";
import {
  n as m,
  r as h,
  t as g
} from "/js/game/network-quality.js";

function _(e, t) {
  return Object.hasOwn(e.pokemon, t) ? e.pokemon[t] : void 0
}

function v(e, t) {
  let n = e.map(e => e.key);
  if (t) {
    for (let e of [t.propio, ...t.aliados]) n.push(...e.equipo.map(e => e.key));
    for (let e of t.rivales) {
      for (let t of e.slots) t.visto && n.push(t.key);
      e.actor && n.push(e.actor.key)
    }
  }
  return [...new Set(n)]
}

function y(e, t) {
  let n = t ?? NaN;
  return Number.isFinite(n) && n > 0 ? () => n : t => o(_(e, t)?.stats.velocidad ?? 80)
}

function b(e) {
  let t = new Map;
  return {
    nombre: t => c(t, _(e, t)?.nombreEs),
    tipos: t => _(e, t)?.tipos ?? [`normal`],
    movimientos: n => {
      let r = n.join(`,`),
        i = t.get(r);
      return i || (i = n.flatMap(t => {
        try {
          return s(e.movimientos, [t])
        } catch {
          return []
        }
      }), t.set(r, i)), i
    }
  }
}
var x = class {
    el = f(`div`, {
      class: `red-calidad`,
      "data-calidad": `regular`
    }, f(`span`, {}, h(null)), f(`span`, {
      class: `barras`
    }, f(`i`), f(`i`), f(`i`)));
    snapVisto = null;
    snapVistoMs = performance.now();
    pintado = ``;
    pintar(e) {
      let t = performance.now();
      e.ultimoSnapshot !== this.snapVisto && (this.snapVisto = e.ultimoSnapshot, this.snapVistoMs = t);
      let n = m({
          rttMs: e.rttMediano,
          retardoTicks: e.retardo,
          msSinSnapshot: t - this.snapVistoMs
        }),
        r = h(e.rttMediano);
      `${n}${r}` !== this.pintado && (this.pintado = `${n}${r}`, this.el.dataset.calidad = n, this.el.firstElementChild.textContent = r, this.el.querySelectorAll(`.barras i`).forEach((e, t) => e.classList.toggle(`on`, t < g(n))))
    }
  },
  S = () => n().fin.abandonoPropio;

function C(e, t) {
  if (e.length === 0) return null;
  let r = e.filter(e => !e).length;
  return f(`span`, {
    class: `bolas-fin ${t}`,
    role: `img`,
    "aria-label": `${t===`propio`?n().fin.tuLado:n().fin.elRival}: ${n().fin.enPie(r,e.length)}`
  }, ...e.map(e => p({
    ko: e
  }, 2)))
}

function w(e) {
  if (e.mirado) return {
    titulo: e.mirado.titulo,
    porque: e.mirado.texto
  };
  let t = l().resultado[e.resultado],
    r = n().fin;
  return e.motivo === `tiempo` ? {
    titulo: t,
    porque: r.seTermino
  } : {
    titulo: t,
    porque: e.motivo === `abandono` ? e.resultado === `ganaste` ? r.rivalDejo : r.dejaste : ``
  }
}

function T(e, t) {
  let r = n().fin;
  return t.historia ? [d(r.continuar, t.salir, {
    rol: `primario`,
    tecla: `ENTER`
  })] : [t.otra ? d(e ? r.alaSala : r.revancha, t.otra, {
    rol: `primario`,
    tecla: `ENTER`
  }) : null, d(r.salir, t.salir, {
    tecla: `ESC`
  })]
}

function E(e) {
  return e.mirado ? `linea` : e.resultado === `ganaste` ? `propio` : e.resultado === `perdiste` ? `rival` : `linea`
}

function D(n, o, s) {
  let {
    titulo: c,
    porque: l
  } = w(n), d = f(`h2`, {
    class: `fin-${n.mirado?`mirado`:n.resultado} px24 txt-duro`,
    id: `titulo-fin-red`
  }, c), p = o.historia && n.historia && !(window.__PR_REPRO_ACTIVA || window.__PR_RED_PARTIDA?.repeticion) ? f(`div`, {
    class: `premio-red`
  }, a(n.historia)) : null, m = s && !n.mirado ? f(`div`, {
    class: `resumen-fin`
  }, C(s.propios, `propio`), f(`span`, {
    class: `linea-fin`
  }, s.linea), C(s.rivales, `rival`)) : null, h = T(n.mirado !== null, o);
  h[0] && (h[0].dataset.foco = `primario`);
  let g = !n.mirado && n.resultado === `ganaste` && !o.historia,
    _ = g ? e(u({
      historia: !1,
      campeon: !1,
      nueva: !1
    })) : null,
    v = f(`div`, {
      class: `escenario fin-red`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-labelledby": `titulo-fin-red`
    }, r({
      acento: E(n),
      clase: `cartel-red cartel-fin`
    }, d, l ? f(`div`, {
      class: `porque-fin`
    }, l) : null, m, p, f(`div`, {
      class: `acciones sombra-chica`
    }, ...h), g ? t(`victoria`) : null), _?.el ?? null),
    y = h[0] ?? null,
    b = e => {
      if (!v.isConnected) return document.removeEventListener(`keydown`, b);
      if (i(_, e)) return;
      let t = document.activeElement instanceof HTMLButtonElement && v.contains(document.activeElement);
      if (e.key === `Escape`) o.salir();
      else if (e.key === `Enter` && !t && y) y.click();
      else return;
      e.preventDefault(), e.stopPropagation()
    };
  return document.addEventListener(`keydown`, b), v
}

function O(e) {
  let t = e.replace(/^[^·]*·\s*/, ``);
  return t === e ? e : n().reconexion.quedan(t)
}

function k(e) {
  return f(`div`, {
    class: `escenario reconectando-red`
  }, r({
    titulo: n().reconexion.titulo,
    clase: `cartel-red reconectando`,
    attrs: {
      role: `status`,
      "aria-live": `polite`
    }
  }, f(`div`, {
    class: `texto-reconexion`
  }, O(e))))
}
export {
  b as a, y as c, k as i, S as n, _ as o, D as r, v as s, x as t
};
