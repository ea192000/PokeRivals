import {
  Mi as e,
  Oa as t,
  Pi as n,
  Ui as r,
  Vi as i,
  Xi as a,
  uo as o,
  zi as s
} from "/js/rules/regions.js";
import {
  Q as c,
  en as l
} from "/js/game/curves.js";
import {
  l as u
} from "/js/engine/filter.js";
import {
  f as d,
  m as f
} from "/js/game/textures.js";
import {
  n as p
} from "/js/engine/canvas-renderer.js";
import {
  n as m
} from "/js/game/stream.js";
import {
  n as h,
  t as g
} from "/js/game/aim-arrow.js";
import {
  n as _
} from "/js/game/floor-shapes.js";
import "/js/rules/rules.js";
var v = {
  cuchillas: 5,
  paso: .15,
  carga: n.corto,
  entreCuchillas: .055,
  salida: 14,
  factor: 1 / 3,
  golpesMax: 3,
  empuje: 10,
  aturdimiento: .12,
  retroceso: .35
};

function y(e, n) {
  let r = t.cos(n),
    i = t.sin(n);
  return {
    x: e.x * r - e.z * i,
    z: e.x * i + e.z * r
  }
}

function b(e) {
  let t = [],
    n = Math.floor(e / 2);
  e % 2 == 1 && t.push(0);
  for (let r = 1; r <= n; r++) {
    let n = e % 2 == 1 ? r : r - .5;
    t.push(-n, n)
  }
  return t
}

function x(e, t, n, r = v) {
  return b(r.cuchillas).map((i, a) => {
    let o = y(t, i * r.paso);
    return {
      carril: i,
      dir: o,
      origen: {
        x: e.x + o.x * r.salida,
        z: e.z + o.z * r.salida
      },
      sale: r.carga + a * r.entreCuchillas,
      recorrido: Math.max(0, n - r.salida)
    }
  })
}

function S(e = v) {
  return e.carga + (e.cuchillas - 1) * e.entreCuchillas
}

function C(e, t, n) {
  let r = Math.min(e.recorrido, Math.max(0, (t - e.sale) * n));
  return {
    pos: {
      x: e.origen.x + e.dir.x * r,
      z: e.origen.z + e.dir.z * r
    },
    hecho: r,
    agotada: r >= e.recorrido
  }
}

function w(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = r * r + i * i;
  return a === 0 ? 0 : Math.max(0, Math.min(1, ((n.x - e.x) * r + (n.z - e.z) * i) / a))
}

function T(e, t, n, r, a, o = v.golpesMax) {
  let c = null;
  for (let l of n) {
    if ((a.get(l.id) ?? 0) >= o) continue;
    let n = w(e, t, l.pos),
      u = {
        x: e.x + (t.x - e.x) * n,
        z: e.z + (t.z - e.z) * n
      };
    s(u, l.pos) <= r + i(l) && (!c || n < c.k) && (c = {
      id: l.id,
      pos: u,
      k: n
    })
  }
  return c ? {
    id: c.id,
    pos: c.pos
  } : null
}

function E(e, t, n) {
  let r = {
      x: e.origen.x + e.dir.x * e.recorrido,
      z: e.origen.z + e.dir.z * e.recorrido
    },
    i = w(e.origen, r, t),
    a = {
      x: e.origen.x + (r.x - e.origen.x) * i,
      z: e.origen.z + (r.z - e.origen.z) * i
    };
  return s(a, t) <= n
}

function D(e, t, n, r = v.golpesMax) {
  return Math.min(r, e.filter(e => E(e, t, n)).length)
}
var O = .5,
  k = class {
    container = new u;
    lanes;
    style;
    constructor(e) {
      this.style = e, this.lanes = Array.from({
        length: e.lanes
      }, () => new g), this.container.addChild(...this.lanes.map(e => e.mesh))
    }
    draw(e, t, n, r, i, a) {
      let {
        head: o,
        laneAlpha: s,
        defaultRadius: c
      } = this.style, l = (t.radio ?? c) + n * O;
      this.lanes.forEach((t, n) => {
        let c = e[n];
        c ? (t.hit = a, t.draw({
          origin: c.origen,
          dir: c.dir,
          length: c.recorrido,
          half0: l,
          half1: l,
          pow: 1,
          head: Math.min(o, c.recorrido / 3),
          headHalf: l * 1.2
        }, r, i, s)) : t.hide()
      })
    }
    hide() {
      for (let e of this.lanes) e.hide()
    }
    destroy() {
      for (let e of this.lanes) e.destroy();
      this.container.destroy({
        children: !0
      })
    }
  },
  A = .62,
  j = 24;

function M(e, t, n) {
  return x(e, t, d(n) || 220)
}

function N(e, t, n, r) {
  return D(e, r, t + n) > 0
}
var P = class extends k {
    constructor() {
      super({
        lanes: v.cuchillas,
        laneAlpha: A,
        head: j,
        defaultRadius: 16
      })
    }
  },
  F = {
    cuchillas: 6,
    paso: .07,
    carga: n.corto,
    entreCuchillas: .04,
    salida: 14,
    factor: 1 / 3,
    golpesMax: 3,
    empuje: 8,
    aturdimiento: .1
  };

function I(e, t, n) {
  let r = F;
  return b(r.cuchillas).map((i, a) => {
    let o = y(t, i * r.paso);
    return {
      carril: i,
      dir: o,
      origen: {
        x: e.x + o.x * r.salida,
        z: e.z + o.z * r.salida
      },
      sale: r.carga + a * r.entreCuchillas,
      recorrido: Math.max(0, n - r.salida)
    }
  })
}

function L() {
  return F.carga + (F.cuchillas - 1) * F.entreCuchillas
}

function R(e, t, n) {
  return D(e, t, n, F.golpesMax)
}
var z = .5,
  B = 22;

function V(e, t, n) {
  return I(e, t, d(n) || 210)
}

function H(e, t, n, r) {
  return R(e, r, t + n) > 0
}
var U = class extends k {
    constructor() {
      super({
        lanes: F.cuchillas,
        laneAlpha: z,
        head: B,
        defaultRadius: 14
      })
    }
  },
  W = {
    bodyShare: .5,
    head: 34,
    headMinHalf: 13,
    headWidthFactor: 1.4,
    headExtra: 12,
    ring: 24,
    gap: .75,
    rangeEdge: 9434879,
    hitEdge: 16752704
  };

function G(e, t, n, r, i, a) {
  return {
    origin: e,
    dir: t,
    length: n,
    half0: r,
    half1: i,
    pow: a,
    head: Math.min(W.head, n / 3),
    headHalf: Math.max(W.headMinHalf, Math.min(i * W.headWidthFactor, i + W.headExtra))
  }
}
var K = class {
  container = new u;
  graphics = new p;
  laneMesh = new g;
  ringMesh = new h;
  targetMesh = new h;
  fan = new P;
  leafFan = new U;
  cam = 0;
  time = 0;
  hitK = 0;
  pega = !1;
  constructor() {
    this.container.addChild(this.graphics, this.targetMesh.mesh, this.laneMesh.mesh, this.fan.container, this.leafFan.container, this.ringMesh.mesh)
  }
  begin(e, t, n, r) {
    this.hide(), this.cam = e, this.time = t, this.hitK = n, this.pega = r, this.laneMesh.hit = n, this.ringMesh.hit = n, this.targetMesh.hit = n
  }
  hide() {
    this.graphics.clear(), this.laneMesh.hide(), this.ringMesh.hide(), this.targetMesh.hide(), this.fan.hide(), this.leafFan.hide()
  }
  lane(e) {
    this.laneMesh.draw(e, this.cam, this.time)
  }
  ring(e, t, n, r) {
    this.ringMesh.draw(e, t, n, this.cam, {
      ...r,
      time: this.time
    })
  }
  target(e, t, n, r) {
    this.targetMesh.draw(e, t, n, this.cam, {
      ...r,
      time: this.time
    })
  }
  arrow(e, t, n, r, i = e) {
    this.lane(G(e, t, n, r, r, 1)), this.feetRingAt(i, t)
  }
  flatLane(e, t, n, r) {
    this.lane({
      ...G(e, t, n, r, r, 1),
      head: 0,
      headHalf: 0
    })
  }
  feetRing(e, t) {
    this.feetRingAt(e.pos, t)
  }
  rangeCircle(e, t) {
    _(this.graphics, e, t, this.cam, {
      width: 1.5,
      color: W.rangeEdge,
      alpha: .45
    })
  }
  destroy() {
    this.laneMesh.destroy(), this.ringMesh.destroy(), this.targetMesh.destroy(), this.fan.destroy(), this.leafFan.destroy(), this.container.destroy({
      children: !0
    })
  }
  feetRingAt(e, t) {
    this.ringMesh.draw(e, t, W.ring, this.cam, {
      gap: W.gap,
      fill: 0,
      time: this.time
    })
  }
};

function q(e) {
  return e + o.bodyRadius * W.bodyShare
}

function J(e, t) {
  return c(e.ctx, e.caster).filter(e => !e.isInvulnerable && r(t, e.estado) > 0)
}

function Y(e, t, n, r, a, o) {
  return J(e, t).some(e => f(n, r, a, t => o(t) + i(e), e.pos))
}

function X(e, t, n, r, a = !1) {
  return J(e, t).some(e => s(n, e.pos) <= r + (a ? i(e) : 0))
}

function Z(e, t) {
  let n = l(t.x - e.x, -(t.z - e.z));
  return a(n ?? e.direction)
}

function Q(t, n, r) {
  return e(m(t.pos, r), r, d(n), t.mapa)
}

function $(e) {
  return {
    draw(t, {
      caster: n,
      move: r,
      toCursor: i
    }) {
      t.arrow(m(n.pos, i), i, Q(n, r, i), q(r.radio ?? e), n.pos)
    },
    wouldHit(t) {
      let {
        caster: n,
        move: r,
        toCursor: i
      } = t, a = (r.radio ?? e) + o.bodyRadius;
      return Y(t, `haz`, m(n.pos, i), i, Q(n, r, i), () => a)
    }
  }
}

function ee(e, t) {
  return {
    draw(t, {
      caster: n,
      toCursor: r
    }) {
      t.target(n.pos, r, o.bodyRadius * e, {
        gap: 0,
        fill: .22
      }), t.feetRing(n, r)
    },
    wouldHit: t
  }
}
export {
  b as C, y as S, T, N as _, Z as a, D as b, G as c, H as d, V as f, M as g, I as h, $ as i, J as l, L as m, W as n, q as o, F as p, X as r, Y as s, K as t, ee as u, v, x as w, S as x, C as y, Q as online_a };
