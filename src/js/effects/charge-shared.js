import {
  ja as e
} from "/js/rules/regions.js";
import {
  c as t,
  vt as n
} from "/js/game/curves.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  n as i
} from "/js/game/visual-random.js";
import "/js/effects/beam-shared.js";
var a = class {
    ctx;
    regla;
    caster;
    pendientes = [];
    soltarOyente;
    ahogado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.soltarOyente = n(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          a: e.a,
          dano: e.dano
        })
      })
    }
    get t() {
      return this.regla.tFase
    }
    get dir() {
      return this.regla.dir
    }
    get origin() {
      return this.regla.origen
    }
  },
  o = class extends a {
    get pos() {
      return this.regla.pos
    }
  };

function s(t, n, r) {
  let i = e(t.x, t.z, r),
    a = e(t.x + n.x * 10, t.z + n.z * 10, r),
    o = a.sx - i.sx,
    s = a.sy - i.sy,
    c = Math.hypot(o, s);
  return c < 1e-6 ? {
    x: 1,
    y: 0,
    foreshorten: 1,
    scale: i.scale
  } : {
    x: o / c,
    y: s / c,
    foreshorten: c / (10 * i.scale),
    scale: i.scale
  }
}

function c(e, n, r, i) {
  let a = r * .15 * i,
    o = r * t(.3, .18, i);
  return {
    cx: e.x + n.x * a,
    cy: e.y + n.y * a - o
  }
}

function l(e, t) {
  let n = e.currentTexture.frame,
    r = e.renderScale;
  return t * Math.max(n.width * Math.abs(r.x), n.height * Math.abs(r.y))
}

function u(t, n) {
  let r = e(t.x, t.z, n).scale;
  return Math.max(8, (t.feetScreenPoint.y - t.spriteScreenCenter.y) / r)
}

function d(t, n, r, i) {
  let a = e(t.x, t.z, r),
    o = e(t.x + n.x * 10, t.z + n.z * 10, r),
    s = Math.hypot(o.sx - a.sx, o.sy - a.sy) || 1;
  return {
    x: -(o.sx - a.sx) / s * i,
    y: -(o.sy - a.sy) / s * i * .5 - 6
  }
}

function f(e, t, n, r, i, a) {
  if (!t.isAlive) {
    e.hide();
    return
  }
  let o = t.spriteScreenCenter,
    s = t.renderScale;
  e.draw({
    cx: o.x,
    cy: o.y,
    scaleX: s.x,
    scaleY: s.y,
    texture: t.currentTexture,
    time: n,
    power: r,
    windX: a.x,
    windY: a.y,
    alpha: i
  })
}

function p(e, t, n, a, o, s) {
  let c = r(),
    l = t.feetScreenPoint,
    u = t.depthScale;
  for (n.ignite += s * a; n.ignite >= 1;) {
    --n.ignite;
    let t = Math.random() * Math.PI * 2,
      r = (12 + Math.random() * 10) * u;
    e.fx.particles.spawn({
      texture: c.disc,
      x: l.x + Math.cos(t) * r,
      y: l.y + Math.sin(t) * r * .45,
      vx: -Math.cos(t) * 20 * u,
      vy: -(60 + Math.random() * 60) * u,
      gravity: -60 * u,
      drag: 1.2,
      life: .4 + Math.random() * .3,
      scaleFrom: .05 * u,
      scaleTo: .015 * u,
      alphaFrom: 1,
      alphaTo: 0,
      tint: i(o),
      blend: `add`,
      depthScale: u
    })
  }
}

function m(e, t, n, i, a) {
  let o = r(),
    s = t.depthScale,
    c = t.feetScreenPoint;
  e.fx.smoke.burst(n, () => {
    let e = Math.PI + (Math.random() - .5) * Math.PI,
      t = (i * .5 + Math.random() * i) * s;
    return {
      texture: o.puff,
      x: c.x,
      y: c.y - 3 * s,
      vx: Math.cos(e) * t * (Math.random() < .5 ? -1 : 1),
      vy: -Math.abs(Math.sin(e)) * t * .3,
      drag: 3,
      life: .4 + Math.random() * .2,
      scaleFrom: .2 * s,
      scaleTo: .45 * s,
      alphaFrom: .5,
      alphaTo: 0,
      tint: a,
      rotation: Math.random() * 6.28,
      depthScale: s
    }
  })
}

function h(t, n, r) {
  let i = e(r.x, r.z, n),
    a = e(t.x, t.z, n),
    o = t.isAlive ? t.spriteScreenCenter.y - t.feetScreenPoint.y : -18 * a.scale;
  return {
    x: i.sx,
    y: i.sy + o * (i.scale / a.scale),
    scale: i.scale
  }
}

function g(t, n, r) {
  let i = e(n.x, n.z, t),
    a = e(n.x + r.x, n.z + r.z, t),
    o = Math.hypot(a.sx - i.sx, a.sy - i.sy) || 1;
  return {
    x: (a.sx - i.sx) / o,
    y: (a.sy - i.sy) / o
  }
}
export {
  c as a, m as c, s as d, d as f, l as i, p as l, o as n, g as o, u as r, f as s, a as t, h as u
};
