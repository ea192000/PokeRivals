import {
  Pi as e,
  Ta as t,
  uo as n
} from "/js/rules/regions.js";
import {
  Gt as r,
  Lt as i,
  b as a,
  gt as o,
  v as s
} from "/js/game/curves.js";
import {
  H as c,
  R as l,
  W as u,
  et as d,
  nt as f,
  rt as p
} from "/js/rules/rules.js";
import {
  t as m
} from "/js/effects/rise-on-hit.js";
var h = {
    carga: e.corto,
    giroMax: 6,
    tajo: .12,
    empuje: 40,
    parada: .07,
    recuperaGolpe: .15,
    recuperaFallo: .3,
    alcance: 40,
    radio: 25
  },
  g = {
    carga: e.corto,
    giroMax: 6,
    embestida: .12,
    empuje: 40,
    parada: .09,
    recuperaGolpe: .16,
    recuperaFallo: .32,
    alcance: 22,
    radio: 19
  },
  _ = {
    carga: e.corto,
    giroMax: 6,
    tajo: .13,
    empuje: 36,
    parada: .08,
    recuperaGolpe: .16,
    recuperaFallo: .29,
    alcance: 38,
    radio: 22
  };

function v(e, t, n, r, i, a = {}) {
  return s(e, t, r, {
    moveId: n.id,
    poder: n.poder,
    clase: n.clase,
    tipo: n.tipo,
    contacto: `melee`,
    knockback: i,
    ...a
  }, t.pos)
}
var y = {
    tiempos: {
      carga: h.carga,
      giroMax: h.giroMax,
      zancada: h.tajo,
      parada: h.parada,
      recuperaGolpe: h.recuperaGolpe,
      recuperaFallo: h.recuperaFallo
    },
    postura: c,
    tramo: u,
    golpear(e, t, n, r) {
      let i = v(e, t, n, r, h.empuje);
      return i && i.dano > 0 && m(e, t, n), {
        out: i
      }
    },
    pared: `frena`,
    poseCarga: .1,
    poseZancada: .55,
    caminaAlCargar: !0,
    armadura: !0
  },
  b = {
    tiempos: {
      carga: g.carga,
      giroMax: g.giroMax,
      zancada: g.embestida,
      parada: g.parada,
      recuperaGolpe: g.recuperaGolpe,
      recuperaFallo: g.recuperaFallo
    },
    postura: f,
    tramo: p,
    golpear(e, i, a, o) {
      let s = t(a.amedrentar ?? 0, r(e).siguiente);
      return {
        out: v(e, i, a, o, g.empuje, {
          stun: d(s, n.hitStun)
        }),
        retrocede: s
      }
    },
    pared: `recorta`,
    poseCarga: .15,
    poseZancada: .55,
    caminaAlCargar: !1,
    armadura: !1
  },
  x = {
    tiempos: {
      carga: _.carga,
      giroMax: _.giroMax,
      zancada: _.tajo,
      parada: _.parada,
      recuperaGolpe: _.recuperaGolpe,
      recuperaFallo: _.recuperaFallo
    },
    postura: c,
    tramo: u,
    golpear(e, n, o, s) {
      let c = v(e, n, o, s, _.empuje, {
        critico: i.alto
      });
      return c && c.dano > 0 && t(o.envenenar ?? 0, r(e).siguiente) && a(e, s), {
        out: c
      }
    },
    pared: `frena`,
    poseCarga: .05,
    poseZancada: .5,
    caminaAlCargar: !0,
    armadura: !0
  },
  S = {
    "steel-wing": {
      perfil: y,
      alcance: h.alcance,
      radio: h.radio
    },
    "iron-head": {
      perfil: b,
      alcance: g.alcance,
      radio: g.radio
    },
    "cross-poison": {
      perfil: x,
      alcance: _.alcance,
      radio: _.radio
    }
  };

function C(e, t, n, r) {
  let i = S[n.id];
  if (!i) throw Error(window.PR_CONSOLA.texto(`noEsEstocada`, [n.id]));
  return new l(e, t, n, r, i.perfil, n.alcance ?? i.alcance, n.radio ?? i.radio)
}
var w = (e, t, n, r, i) => {
  let a = C(e, t, n, r);
  return i?.(a), o(e).add(a), !0
};
export {
  _ as i, h as n, g as r, w as t
};
