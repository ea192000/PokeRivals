import {
  _ as e,
  g as t,
  i as n,
  pt as r,
  v as i,
  y as a
} from "/js/game/end-summary.js";
import {
  Ht as l,
  _ as u,
  et as d,
  ot as f,
  pt as p
} from "/js/game/hud-stages.js";

var S = () => n().fin.abandonoPropio;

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

export {
  S as n, D as r
};
