import {
  $a as e,
  Pi as t,
  ja as n,
  zi as r
} from "/js/rules/regions.js";
import {
  ht as i,
  l as a,
  o,
  u as s,
  vt as c,
  yt as l
} from "/js/game/curves.js";
import {
  t as u
} from "/js/game/textures.js";
import {
  n as d
} from "/js/engine/canvas-renderer.js";
import {
  m as f
} from "/js/game/index.js";
import {
  n as p
} from "/js/game/floor-shapes.js";
import {
  t as m
} from "/js/game/earthquake-palette.js";
var h = {
    telegraph: t.largo,
    quake: .9,
    settle: .5
  },
  g = class {
    caster;
    move;
    centro;
    radio;
    id = i();
    fase = `aviso`;
    t = 0;
    golpeados = 0;
    ctx;
    hitsAtStart;
    soltado = !1;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.move = n, this.centro = t.pos, this.radio = n.radio ?? 100, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.playOnce(`HitGround`, `Emit`, `Attack`)
    }
    update(e) {
      if (!this.caster.isAlive) return !0;
      if (this.t += e * (this.fase === `aviso` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase === `aviso`) {
        if (f(this.caster, this.hitsAtStart, this.t - e, h.telegraph)) return this.terminar();
        if (this.t < h.telegraph) return !1;
        this.fase = `golpe`, this.golpear()
      }
      return a(this.t, h.telegraph + h.quake, h.telegraph + h.quake + h.settle) >= 1 && this.terminar()
    }
    destroy() {
      this.soltar()
    }
    golpear() {
      let e = s(this.ctx, this.caster, this.centro, this.radio, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `terremoto`,
        knockback: 30,
        ...this.move.danoFijo === `nivel` ? { danoFijo: (this.caster.nivel ?? 50) * 2.5 } : {}
      });
      this.golpeados = e.length, this.emitirFase(`golpe`)
    }
    emitirFase(e) {
      l(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      })
    }
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  _ = {
    ...h,
    maxLift: 14
  };

function v(e, t, n, i, a, o) {
  let s = 8 + Math.floor(i() * 7),
    c = n / s,
    l = [e],
    u = i() < .5 ? -1 : 1,
    d = e;
  for (let e = 0; e < s; e++) {
    let e = t + u * (.25 + i() * .55) + (i() - .5) * .2;
    u = -u;
    let n = c * (.5 + i());
    if (d = {
        x: d.x + Math.cos(e) * n,
        z: d.z + Math.sin(e) * n
      }, r(a, d) > o) break;
    l.push(d)
  }
  return l
}

function y(e, t, n = Math.random) {
  let r = [],
    i = 12 + Math.floor(n() * 5);
  for (let a = 0; a < i; a++) {
    let o = a / i * Math.PI * 2 + (n() - .5) * .4,
      s = v(e, o, t * (.7 + .35 * n()), n, e, t);
    if (s.length < 3) continue;
    r.push({
      points: s,
      width: 1,
      depth: 0
    });
    let c = 1 + Math.floor(n() * 2);
    for (let i = 0; i < c; i++) {
      let i = s[2 + Math.floor(n() * Math.max(1, s.length - 3))];
      if (!i) continue;
      let a = n() < .5 ? -1 : 1,
        c = v(i, o + a * (.6 + n() * .6), t * (.2 + .25 * n()), n, e, t);
      if (!(c.length < 3) && (r.push({
          points: c,
          width: .55,
          depth: 1
        }), n() < .5)) {
        let i = c[1 + Math.floor(n() * Math.max(1, c.length - 2))];
        if (!i) continue;
        let s = v(i, o + a * (1.1 + n() * .5), t * (.1 + .15 * n()), n, e, t);
        s.length >= 3 && r.push({
          points: s,
          width: .35,
          depth: 2
        })
      }
    }
  }
  let a = 4 + Math.floor(n() * 3);
  for (let i = 0; i < a; i++) {
    let i = t * (.3 + .6 * n()),
      a = n() * Math.PI * 2,
      o = (.25 + n() * .35) * Math.PI,
      s = 9 + Math.floor(n() * 7),
      c = [],
      l = n() < .5 ? -1 : 1;
    for (let t = 0; t <= s; t++) {
      let r = a + o * t / s + (n() - .5) * (o / s) * .6,
        u = i * (1 + l * (.04 + n() * .08));
      l = -l, c.push({
        x: e.x + Math.cos(r) * u,
        z: e.z + Math.sin(r) * u
      })
    }
    r.push({
      points: c,
      width: .45,
      depth: 3
    })
  }
  return r
}

function b(e, t, n = Math.random) {
  let i = [];
  for (let a of e) {
    if (a.depth !== 0) continue;
    let e = 2 + Math.floor(n() * 2),
      o = new Set;
    for (let s = 0; s < e; s++) {
      let e = 1 + Math.floor(n() * (a.points.length - 2));
      if (o.has(e)) continue;
      o.add(e);
      let s = a.points[e],
        c = a.points[Math.min(a.points.length - 1, e + 1 + Math.floor(n() * 2))];
      if (!s || !c || s === c) continue;
      let l = c.x - s.x,
        u = c.z - s.z,
        d = Math.hypot(l, u) || 1,
        f = n() < .5 ? -1 : 1,
        p = (10 + n() * 10) * f,
        m = -u / d * p,
        h = l / d * p,
        g = [{
          x: s.x + m,
          z: s.z + h
        }, {
          x: c.x + m,
          z: c.z + h
        }],
        _ = (s.x + c.x) / 2 + m / 2,
        v = (s.z + c.z) / 2 + h / 2;
      i.push({
        edge: [s, c],
        hinge: g,
        dist: r(t, {
          x: _,
          z: v
        }),
        debrisDone: !1
      })
    }
  }
  return i
}
var x = class {
  ctx;
  regla;
  gfx = new d;
  cracks;
  slabs;
  colors;
  dustAcc = 0;
  quitarOyente;
  constructor(t, n) {
    this.ctx = t, this.regla = n, this.cracks = y(n.centro, n.radio), this.slabs = b(this.cracks, n.centro), this.colors = m(e(t)), this.ctx.fx.floor.addChild(this.gfx), this.quitarOyente = c(t).escuchar(e => {
      e.tipo === `fase` && e.proceso === n.id && e.nombre === `golpe` && this.strike()
    })
  }
  get caster() {
    return this.regla.caster
  }
  get center() {
    return this.regla.centro
  }
  get radio() {
    return this.regla.radio
  }
  get t() {
    return this.regla.t
  }
  update(e) {
    if (this.regla.fase === `fin` || !this.caster.isAlive) return !0;
    let t = this.gfx,
      n = this.ctx.fx.camX;
    if (t.clear(), this.regla.fase === `aviso`) return this.drawTelegraph(t, n), this.ctx.fx.shake(1.5, .1), !1;
    let r = a(this.t, _.telegraph, _.telegraph + _.quake),
      i = a(this.t, _.telegraph + _.quake, _.telegraph + _.quake + _.settle),
      s = this.radio * o(Math.min(1, r * 1.05)),
      c = 1 - i;
    return this.drawCracks(t, n, s, c), this.drawSlabs(t, n, s, i), this.emitDust(e, s, r), !1
  }
  destroy() {
    this.quitarOyente(), this.gfx.destroy()
  }
  drawTelegraph(e, t) {
    let n = this.t / _.telegraph,
      r = .45 + .4 * Math.abs(Math.sin(this.t * 18));
    p(e, this.center, this.radio, t, {
      width: 2,
      color: this.colors.warn,
      alpha: r
    }), p(e, this.center, this.radio * n, t, {
      width: 1.5,
      color: this.colors.warn,
      alpha: .35
    })
  }
  liftAt(e, t, n) {
    let r = t - e;
    if (r < 0) return 0;
    let i = this.radio * .6;
    return Math.min(1, r / (this.radio * .08)) * Math.exp(-r / i) * (1 - n)
  }
  drawSlabs(e, t, r, i) {
    for (let a of this.slabs) {
      let o = this.liftAt(a.dist, r, i);
      if (o <= .03) continue;
      let s = n(a.edge[0].x, a.edge[0].z, t),
        c = n(a.edge[1].x, a.edge[1].z, t),
        l = n(a.hinge[0].x, a.hinge[0].z, t),
        u = n(a.hinge[1].x, a.hinge[1].z, t),
        d = _.maxLift * o * s.scale;
      e.poly([s.sx, s.sy, c.sx, c.sy, u.sx, u.sy, l.sx, l.sy], !0).fill({
        color: this.colors.shadow,
        alpha: .35 * o
      }), e.poly([s.sx, s.sy, c.sx, c.sy, c.sx, c.sy - d, s.sx, s.sy - d], !0).fill({
        color: this.colors.slabSide,
        alpha: .95
      }), e.poly([s.sx, s.sy, c.sx, c.sy, c.sx, c.sy - d * .4, s.sx, s.sy - d * .4], !0).fill({
        color: this.colors.slabSideDark,
        alpha: .7
      });
      let f = {
          x: (a.edge[0].x + a.hinge[0].x) / 2,
          z: (a.edge[0].z + a.hinge[0].z) / 2
        },
        p = [s.sx, s.sy - d, c.sx, c.sy - d, u.sx, u.sy, l.sx, l.sy];
      e.poly(p, !0).fill({
        color: this.colors.caraEn(f),
        alpha: 1
      }), e.poly(p, !0).fill({
        color: 16777215,
        alpha: .05 * o
      }), e.poly([s.sx, s.sy - d, c.sx, c.sy - d], !1).stroke({
        width: 1,
        color: this.colors.lip,
        alpha: .7 * o
      }), !a.debrisDone && o > .5 && (a.debrisDone = !0, this.spawnDebris((s.sx + c.sx) / 2, (s.sy + c.sy) / 2 - d, s.scale))
    }
  }
  drawCracks(e, t, i, a) {
    for (let o of this.cracks) {
      let s = [],
        c = o.points.length;
      for (let e = 0; e < c; e++) {
        let l = o.points[e];
        if (!l || e > 0 && r(this.center, l) > i) break;
        let u = n(l.x, l.z, t),
          d = o.depth === 3 ? .8 : 1 - .75 * e / c;
        s.push({
          sx: u.sx,
          sy: u.sy,
          w: (.9 + 2.4 * o.width * d) * u.scale * a
        })
      }
      if (s.length < 2) continue;
      let l = [],
        u = [];
      for (let e = 0; e < s.length; e++) {
        let t = s[e],
          n = s[Math.max(0, e - 1)],
          r = s[Math.min(s.length - 1, e + 1)],
          i = r.sx - n.sx,
          a = r.sy - n.sy,
          o = Math.hypot(i, a) || 1,
          c = -a / o * t.w * .5,
          d = i / o * t.w * .5;
        l.push(t.sx + c, t.sy + d), u.unshift(t.sx - c, t.sy - d)
      }
      e.poly([...l, ...u], !0).fill({
        color: this.colors.fissure,
        alpha: .92 * a
      });
      let d = [];
      for (let e of s) d.push(e.sx, e.sy);
      let f = s[0]?.w ?? 1;
      f > 1.6 && e.poly(d, !1).stroke({
        width: Math.max(.5, f * .3),
        color: this.colors.fissureDeep,
        alpha: .85 * a,
        join: `miter`
      });
      let p = [];
      for (let e of s) p.push(e.sx, e.sy - e.w * .5 - .5);
      e.poly(p, !1).stroke({
        width: 1,
        color: this.colors.lip,
        alpha: .5 * a,
        join: `miter`
      })
    }
  }
  strike() {
    this.ctx.fx.shake(this.regla.golpeados ? 12 : 9, .7), this.ctx.fx.flash(this.colors.flash, .1, .1);
    let e = u(),
      t = this.caster.feetScreenPoint,
      n = this.caster.depthScale;
    this.ctx.fx.smoke.burst(14, () => {
      let r = Math.random() * Math.PI * 2,
        i = (60 + Math.random() * 100) * n;
      return {
        texture: e.puff,
        x: t.x,
        y: t.y,
        vx: Math.cos(r) * i,
        vy: -Math.abs(Math.sin(r)) * i - 30 * n,
        gravity: 200 * n,
        drag: 1.5,
        life: .5 + Math.random() * .3,
        scaleFrom: .3 * n,
        scaleTo: .7 * n,
        alphaFrom: .85,
        alphaTo: 0,
        tint: Math.random() < .5 ? this.colors.dust : this.colors.dustDark,
        rotation: Math.random() * 6.28
      }
    }), this.spawnDebris(t.x, t.y, n, 8)
  }
  spawnDebris(e, t, n, r = 3) {
    let i = u(),
      {
        brasa: a
      } = this.colors;
    this.ctx.fx.particles.burst(r, () => {
      let r = -Math.PI / 2 + (Math.random() - .5) * 1.6,
        o = (90 + Math.random() * 110) * n;
      return {
        texture: i.rock,
        x: e,
        y: t,
        vx: Math.cos(r) * o,
        vy: Math.sin(r) * o,
        gravity: 420 * n,
        drag: .4,
        life: .45 + Math.random() * .25,
        scaleFrom: (.16 + Math.random() * .12) * n,
        scaleTo: (.12 + Math.random() * .08) * n,
        alphaFrom: 1,
        alphaTo: .6,
        tint: a !== void 0 && Math.random() < .35 ? a : this.colors.rock,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 12
      }
    }), this.ctx.fx.smoke.spawn({
      texture: i.puff,
      x: e,
      y: t - 2 * n,
      vy: -30 * n,
      drag: 2,
      life: .4,
      scaleFrom: .2 * n,
      scaleTo: .5 * n,
      alphaFrom: .7,
      alphaTo: 0,
      tint: this.colors.dust,
      rotation: Math.random() * 6.28
    })
  }
  emitDust(e, t, r) {
    if (r >= 1) return;
    let i = u();
    for (this.dustAcc += e * 80; this.dustAcc >= 1;) {
      --this.dustAcc;
      let e = Math.random() * Math.PI * 2,
        r = t * (.85 + Math.random() * .15),
        a = n(this.center.x + Math.cos(e) * r, this.center.z + Math.sin(e) * r, this.ctx.fx.camX);
      this.ctx.fx.smoke.spawn({
        texture: i.puff,
        x: a.sx,
        y: a.sy,
        vx: (Math.random() - .5) * 20 * a.scale,
        vy: -(70 + Math.random() * 90) * a.scale,
        gravity: 120 * a.scale,
        drag: 1.2,
        life: .45 + Math.random() * .3,
        scaleFrom: .15 * a.scale,
        scaleTo: .5 * a.scale,
        alphaFrom: .8,
        alphaTo: 0,
        tint: Math.random() < .6 ? this.colors.dust : this.colors.dustDark,
        rotation: Math.random() * 6.28
      })
    }
  }
};
export {
  v as n, g as r, x as t
};
