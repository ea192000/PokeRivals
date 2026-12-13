import {
  Pi as e,
  Ta as t
} from "/js/rules/regions.js";
import {
  Gt as n,
  Lt as r,
  S as i,
  v as a
} from "/js/game/curves.js";
import {
  Q as o,
  Y as s
} from "/js/game/index.js";
var c = e => ({
  moveId: e.id,
  poder: e.poder,
  clase: e.clase,
  tipo: e.tipo,
  contacto: `melee`
});

function l(e, t, n = {}) {
  return {
    tiempos: {
      carga: e.carga,
      giroMax: e.giroMax,
      zancada: e.zancada,
      parada: e.parada,
      recuperaGolpe: e.recuperaGolpe,
      recuperaFallo: e.recuperaFallo
    },
    postura: (t, n, r, i) => s(e, t, n, r, i),
    tramo: (t, n, r, i, a, s, c) => o(e, t, n, r, i, a, s, c),
    golpear: t,
    pared: `frena`,
    poseCarga: .1,
    poseZancada: .55,
    caminaAlCargar: !1,
    armadura: !1,
    ...n
  }
}
var u = {
    carga: e.corto,
    giroMax: 7,
    zancada: .12,
    paso: 36,
    extensionInicial: .5,
    empuje: 22,
    parada: .06,
    recuperaGolpe: .12,
    recuperaFallo: .28
  },
  d = {
    alcance: 20,
    radio: 14
  },
  f = {
    stat: `defensa`,
    etapas: -1,
    prob: .5
  },
  p = l(u, (e, r, o, s) => {
    let l = a(e, r, s, {
        ...c(o),
        knockback: u.empuje
      }, r.pos),
      d = o.bajar ?? f;
    return l && l.dano > 0 && t(d.prob, n(e).siguiente) && i(e, s, d.stat, d.etapas, d.segundos), {
      out: l
    }
  }),
  m = {
    carga: e.largo,
    giroMax: 6,
    zancada: .14,
    paso: 40,
    extensionInicial: .45,
    empuje: 34,
    parada: .1,
    recuperaGolpe: .2,
    recuperaFallo: .42
  },
  h = {
    alcance: 30,
    radio: 22
  },
  g = l(m, (e, t, n, i) => ({
    out: a(e, t, i, {
      ...c(n),
      knockback: m.empuje,
      critico: r.alto,
      stun: .3
    }, t.pos)
  }), {
    poseCarga: .05,
    poseZancada: .6,
    armadura: !0
  }),
  _ = {
    carga: e.corto,
    giroMax: 7,
    zancada: .13,
    paso: 50,
    extensionInicial: .45,
    empuje: 20,
    parada: .08,
    recuperaGolpe: .16,
    recuperaFallo: .32
  },
  v = {
    alcance: 24,
    radio: 16
  },
  y = [{
    hasta: .1,
    poder: 120
  }, {
    hasta: .2,
    poder: 100
  }, {
    hasta: 1 / 3,
    poder: 80
  }, {
    hasta: 2 / 3,
    poder: 60
  }, {
    hasta: 1,
    poder: 40
  }];

function b(e, t) {
  let n = t > 0 ? Math.max(0, e) / t : 1,
    r = y.findIndex(e => n <= e.hasta);
  return y.length - 1 - (r < 0 ? y.length - 1 : r)
}

function x(e, t) {
  let n = b(e, t);
  return y[y.length - 1 - n]?.poder ?? 40
}
var S = y.length,
  C = e => Math.min(1, Math.max(0, e / (y.length - 1))),
  w = l(_, (e, t, n, r) => {
    let i = x(t.hp, t.maxHp),
      o = C(b(t.hp, t.maxHp));
    return {
      out: a(e, t, r, {
        ...c(n),
        poder: i,
        knockback: _.empuje + 30 * o,
        stun: .22 + .16 * o
      }, t.pos)
    }
  }, {
    poseZancada: .6
  }),
  T = {
    carga: e.largo,
    zancada: .18,
    empuje: 40,
    recuperaGolpe: .24,
    recuperaFallo: .5
  },
  E = {
    carga: e.instantaneo,
    zancada: .07,
    // Bullet Punch only: its lunge was most of its reach (100 + 58)
    paso: 50,
    empuje: 14,
    recuperaGolpe: .1,
    recuperaFallo: .24
  },
  D = {
    carga: e.corto,
    giroMax: 7,
    intervalo: .17,
    arco: Math.PI * .6,
    paso: 9,
    aturdimiento: .2,
    recupera: .22,
    patadas: [{
      poder: 10,
      alcance: 34,
      empuje: 6
    }, {
      poder: 20,
      alcance: 42,
      empuje: 8
    }, {
      poder: 30,
      alcance: 52,
      empuje: 30
    }]
  };

function O(e) {
  let t = D.patadas;
  return t[Math.min(t.length - 1, Math.max(0, e))] ?? t[0]
}
var k = () => Math.max(...D.patadas.map(e => e.alcance));

function A(e, t, n, r, i) {
  return s(e, t, n, r, i).punta
}

function j(e, t, n, r) {
  let i = {
    x: n.x - t.x * r,
    z: n.z - t.z * r
  };
  return (i.x - e.x) * t.x + (i.z - e.z) * t.z > 0 ? i : e
}
var M = e => x(e.hp, e.maxHp) >= 80;
export {
  C as _, v as a, A as b, T as c, p as d, w as f, b as g, j as h, d as i, m as l, k as m, u as n, h as o, g as p, _ as r, E as s, S as t, D as u, M as v, O as y
};
