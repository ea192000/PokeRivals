import {
  $a as e,
  En as t,
  Fa as n,
  Ia as r,
  Mi as i,
  Oa as a,
  Pi as o,
  Ui as s,
  Vi as c,
  Xi as l,
  Ya as u,
  ja as d,
  uo as f,
  zi as p
} from "/js/rules/regions.js";
import {
  $ as m,
  Q as h,
  a as g,
  c as _,
  gt as v,
  hn as y,
  ht as b,
  l as x,
  o as S,
  t as C,
  v as w,
  vt as T,
  yt as E
} from "/js/game/curves.js";
import {
  f as D,
  h as O,
  p as k,
  t as A
} from "/js/game/textures.js";
import {
  a as j,
  o as M
} from "/js/game/release.js";
import {
  o as N,
  s as P
} from "/js/game/indicator-shapes.js";
import {
  n as F
} from "/js/effects/aerial-ace-shared.js";
import {
  i as I,
  t as L
} from "/js/effects/superpower-art.js";
import {
  t as R
} from "/js/effects/ki-orb-art.js";
import {
  zoneScale
} from "/js/effects/range.js";
var z = {
  carga: o.corto,
  cono: .35,
  giro: 1.7,
  presupuesto: 1,
  pasoDeLargo: Math.PI / 2,
  radio: 11,
  empuje: 36,
  aturdimiento: .24,
  contacto: `proyectil`
};

function B(e, t, n, r) {
  let i = null,
    a = 1 / 0;
  for (let o of n) {
    if (o.estado === `subsuelo`) continue;
    let n = p(e, o.pos);
    if (n > r) continue;
    let s = F(e, t, o.pos);
    if (s > z.cono) continue;
    let c = s * r + n * .5;
    c < a && (i = o, a = c)
  }
  return i
}

function V(e, t, n, r, i) {
  let o = Math.hypot(t.x, t.z) || 1,
    s = {
      x: t.x / o,
      z: t.z / o
    };
  if (!(r > 0) || !(i > 0)) return {
    dir: s,
    presupuesto: Math.max(0, r || 0),
    guiando: r > 0
  };
  let c = n.x - e.x,
    l = n.z - e.z;
  if (Math.hypot(c, l) < 1e-6) return {
    dir: s,
    presupuesto: r,
    guiando: !0
  };
  let u = a.atan2(s.z, s.x),
    d = a.atan2(l, c),
    f = a.atan2(a.sin(d - u), a.cos(d - u));
  if (Math.abs(f) > z.pasoDeLargo) return {
    dir: s,
    presupuesto: r,
    guiando: !1
  };
  let p = Math.min(Math.abs(f), z.giro * i, r),
    m = u + Math.sign(f) * p,
    h = r - p;
  return {
    dir: {
      x: a.cos(m),
      z: a.sin(m)
    },
    presupuesto: h,
    guiando: h > 1e-9
  }
}
var H = {
    core: 15399167,
    hot: 8377599,
    body: 3120368
  },
  U = {
    esfera: 23,
    delante: 18,
    altura: 18,
    impacto: .36,
    domo: 48,
    apagado: .2
  },
  W = {
    gather: 70,
    trail: 110,
    rings: 18
  },
  G = class {
    ctx;
    regla;
    caster;
    orb = new R({
      rough: .45,
      rings: 1,
      rampa: L
    });
    dome = new I(void 0, L);
    acc = {
      gather: 0,
      trail: 0,
      rings: 0
    };
    soltarOyente;
    phase = `junta`;
    pos = {
      x: 0,
      z: 0
    };
    alturaSalida = U.altura;
    impactAt = {
      x: 0,
      y: 0,
      s: 1,
      dx: 1,
      dy: 0
    };
    t = 0;
    te = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.orb.mesh, this.dome.mesh), this.caster.flashTint(H.hot, z.carga), this.soltarOyente = T(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a)
      })
    }
    update(e) {
      switch (this.t += e, this.phase) {
        case `junta`:
          return this.updateGather(e), !1;
        case `vuelo`:
          return this.updateFlight(e), !1;
        case `impacto`:
          return this.updateImpact(e);
        case `apaga`:
          return this.updateFade(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.orb.destroy(), this.dome.destroy()
    }
    alFase(e, t) {
      if (e === `vuelo`) {
        this.phase = `vuelo`, this.pos = this.regla.origen;
        let e = this.inHands();
        this.alturaSalida = (e.y - d(this.pos.x, this.pos.z, this.ctx.fx.camX).sy) / -e.scale, this.ctx.fx.flash(H.hot, .06, .08)
      } else e === `golpe` && t ? this.strike(t) : e === `apaga` ? (this.phase = `apaga`, this.te = 0, this.pos = this.regla.pos) : e === `ahogo` && (this.fizzle(), this.phase = `fin`)
    }
    updateGather(e) {
      let t = x(this.t, 0, z.carga),
        n = this.inHands();
      this.orb.draw({
        x: n.x,
        y: n.y,
        radius: U.esfera * n.scale * (.3 + .7 * g(t)),
        power: .35 + .65 * S(t),
        gather: 1,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), this.emitGather(e, n, t)
    }
    updateFlight(e) {
      let t = this.regla.dir,
        n = this.screenAt(this.pos);
      this.pos = this.regla.pos;
      let r = this.screenAt(this.pos),
        i = n.x - r.x,
        a = n.y - r.y;
      this.orb.draw({
        x: r.x,
        y: r.y,
        radius: U.esfera * this.regla.zone * r.scale * (.96 + .04 * Math.sin(this.t * 40)),
        power: 1,
        gather: 0,
        trail: 1,
        backX: Math.abs(i) + Math.abs(a) > .001 ? i : -t.x,
        backY: Math.abs(i) + Math.abs(a) > .001 ? a : t.z,
        time: this.t
      }), this.emitTrail(e, r, i, a)
    }
    strike(e) {
      let t = this.screenAt(this.pos);
      this.pos = this.regla.pos;
      let n = this.screenAt(this.pos),
        r = t.x - n.x,
        i = t.y - n.y;
      this.phase = `impacto`, this.te = 0, this.orb.hide();
      let a = this.regla.out,
        o = Math.hypot(r, i) || 1;
      this.impactAt = {
        x: n.x,
        y: n.y,
        s: n.scale,
        dx: -r / o,
        dy: -i / o
      }, a && e.flashTint(H.hot, .14), this.ctx.fx.flash(H.hot, a ? .14 : .08, .12), this.ctx.fx.shake(a && a.efectividad > 1 ? 7 : 5, .18), this.burstParticles(a ? 1 : .6)
    }
    updateImpact(e) {
      this.te += e;
      let t = C(this.te / U.impacto),
        n = this.impactAt;
      return this.dome.draw({
        x: n.x,
        y: n.y,
        radius: U.domo * this.regla.zone * n.s,
        dirX: n.dx,
        dirY: n.dy,
        stretch: 1.5,
        k: t,
        time: this.t,
        alpha: .85
      }), t >= 1
    }
    updateFade(e) {
      this.te += e;
      let t = C(this.te / U.apagado),
        n = this.screenAt(this.pos);
      return this.orb.draw({
        x: n.x,
        y: n.y,
        radius: U.esfera * this.regla.zone * n.scale * (1 + .6 * t),
        power: 1 - t,
        gather: 0,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), t >= 1
    }
    inHands() {
      let e = this.caster.depthScale || 1,
        t = this.caster.bodyScreenPoint,
        n = d(this.caster.x, this.caster.z, this.ctx.fx.camX),
        r = this.regla.dir,
        i = d(this.caster.x + r.x * 10, this.caster.z + r.z * 10, this.ctx.fx.camX),
        a = i.sx - n.sx,
        o = i.sy - n.sy,
        s = Math.hypot(a, o) || 1;
      return {
        x: t.x + a / s * U.delante * e,
        y: t.y + o / s * U.delante * e * .6 - 2 * e,
        scale: e
      }
    }
    screenAt(e) {
      let t = d(e.x, e.z, this.ctx.fx.camX),
        n = C(this.regla.recorrido / 60),
        r = _(this.alturaSalida, U.altura, n * n * (3 - 2 * n));
      return {
        x: t.sx,
        y: t.sy - r * t.scale,
        scale: t.scale
      }
    }
    emitGather(e, t, n) {
      let r = A(),
        i = t.scale;
      for (this.acc.gather += e * W.gather * (.6 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          n = (26 + Math.random() * 16) * i,
          a = .13 + Math.random() * .05;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .8,
          vx: -Math.cos(e) * n / a,
          vy: -Math.sin(e) * n * .8 / a,
          life: a,
          scaleFrom: .18 * i,
          scaleTo: .05 * i,
          alphaFrom: .5,
          alphaTo: .9,
          tint: Math.random() < .35 ? H.core : H.hot,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        })
      }
    }
    emitTrail(e, t, n, r) {
      let i = A(),
        a = t.scale,
        o = Math.hypot(n, r) || 1,
        s = n / o,
        c = r / o,
        size = a * this.regla.zone;
      for (this.acc.trail += e * W.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (6 + Math.random() * 14) * size,
          n = (Math.random() - .5) * 10 * size,
          r = Math.random() < .55;
        this.ctx.fx.particles.spawn({
          texture: r ? i.streak : i.spark,
          x: t.x + s * e - c * n,
          y: t.y + c * e + s * n,
          vx: s * (r ? 160 : 40) * a,
          vy: c * (r ? 160 : 40) * a - (r ? 0 : 10 * a),
          drag: 3,
          life: r ? .14 + Math.random() * .06 : .28 + Math.random() * .15,
          scaleFrom: (r ? .22 : .11) * a,
          scaleTo: .03 * a,
          alphaFrom: r ? .7 : 1,
          alphaTo: 0,
          tint: Math.random() < .3 ? H.core : Math.random() < .6 ? H.hot : H.body,
          blend: `normal`,
          faceVelocity: r,
          stretch: r ? 2.2 : 1,
          depthScale: a
        })
      }
      for (this.acc.rings += e * W.rings; this.acc.rings >= 1;) --this.acc.rings, this.ctx.fx.particles.spawn({
        texture: i.ring,
        x: t.x + s * 10 * size,
        y: t.y + c * 10 * size,
        vx: s * 20 * a,
        vy: c * 20 * a,
        drag: 2,
        life: .22,
        scaleFrom: .12 * size,
        scaleTo: .42 * size,
        alphaFrom: .75,
        alphaTo: 0,
        tint: H.hot,
        blend: `normal`,
        depthScale: a
      })
    }
    burstParticles(e) {
      let t = A(),
        n = this.impactAt,
        r = n.s;
      this.ctx.fx.particles.burst(Math.round(16 * e), () => {
        let e = Math.atan2(n.dy, n.dx) + (Math.random() - .5) * 2.4,
          i = (220 + Math.random() * 240) * r;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .8,
          drag: 6,
          life: .16 + Math.random() * .1,
          scaleFrom: .28 * r,
          scaleTo: .05 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .35 ? H.core : H.hot,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(Math.round(12 * e), () => {
        let e = Math.random() * Math.PI * 2,
          i = (80 + Math.random() * 140) * r;
        return {
          texture: t.spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .7 - 60 * r,
          gravity: 300 * r,
          drag: 1.5,
          life: .35 + Math.random() * .2,
          scaleFrom: .13 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? H.hot : H.body,
          blend: `normal`,
          depthScale: r
        }
      })
    }
    fizzle() {
      if (this.caster.isRetired) return;
      let e = A(),
        t = this.inHands(),
        n = t.scale;
      this.ctx.fx.particles.burst(10, () => {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n;
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 120 * n,
          drag: 2,
          life: .3,
          scaleFrom: .12 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: H.hot,
          blend: `normal`,
          depthScale: n
        }
      }), this.caster.flashTint(H.hot, 0)
    }
  },
  K = class {
    caster;
    move;
    id = b();
    fase = `junta`;
    t = 0;
    dir;
    pos = {
      x: 0,
      z: 0
    };
    origen = {
      x: 0,
      z: 0
    };
    recorrido = 0;
    blanco = null;
    out = null;
    ctx;
    speed;
    alcance;
    info;
    hitsAtStart;
    presupuesto = z.presupuesto;
    guiando = !0;
    finished = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.speed = n.velocidad ?? 600, this.alcance = D(n) || 280, this.dir = k(t.pos, r, l(t.direction)), this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: z.radio * this.zone
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `junta`:
          return !this.caster.isAlive || this.caster.isRetired || this.caster.hitsTaken > this.hitsAtStart ? (this.terminar(`ahogo`), !0) : (this.t >= z.carga && this.release(), !1);
        case `vuelo`:
          return this.updateFlight(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.unlock(), M(this.ctx).delete(this.info)
    }
    release() {
      this.fase = `vuelo`, this.origen = this.caster.pos, this.pos = this.origen;
      let e = h(this.ctx, this.caster).map(e => ({
        id: e,
        pos: e.pos,
        estado: e.estado
      }));
      this.blanco = B(this.origen, this.dir, e, this.alcance)?.id ?? null, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, M(this.ctx).add(this.info), this.caster.playOnce(`Shoot`), this.unlock(), this.emitirFase(`vuelo`)
    }
    updateFlight(t) {
      let i = this.blanco;
      if (this.guiando && i && i.isAlive && !i.isRetired && i.estado !== `subsuelo`) {
        let e = V(this.pos, this.dir, i.pos, this.presupuesto, t);
        this.dir = e.dir, this.presupuesto = e.presupuesto, this.guiando = e.guiando
      }
      let a = O(this.origen, this.pos, {
          x: this.pos.x + this.dir.x * this.speed * t,
          z: this.pos.z + this.dir.z * this.speed * t
        }, this.alcance),
        o = u(e(this.ctx), this.pos, a.pos),
        s = this.findHit(this.pos, o.pos);
      if (this.pos = s ? s.pos : o.pos, this.recorrido = p(this.origen, this.pos), this.info.pos = this.pos, this.info.vel = {
          x: this.dir.x * this.speed,
          z: this.dir.z * this.speed
        }, !this.caster.isAlive) return M(this.ctx).delete(this.info), this.terminar(`apaga`), !0;
      if (s) return this.strike(s.target), !0;
      let c = r(e(this.ctx), this.pos, n.cuerpo);
      return o.choco && y(`proyectilesEnMuro`), a.agotado || c || o.choco ? (M(this.ctx).delete(this.info), this.terminar(`apaga`), !0) : !1
    }
    strike(e) {
      M(this.ctx).delete(this.info), this.out = w(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: z.contacto,
        knockback: z.empuje,
        stun: z.aturdimiento
      }, this.pos), this.terminar(`golpe`, e, this.pos)
    }
    findHit(e, t) {
      let n = z.radio * this.zone + f.bodyRadius,
        r = null;
      for (let i of m(this.ctx, this.caster)) {
        if (s(z.contacto, i.estado) === 0 || i.isInvulnerable) continue;
        let a = j(e, t, i.pos),
          o = {
            x: e.x + (t.x - e.x) * a,
            z: e.z + (t.z - e.z) * a
          };
        p(o, i.pos) <= n + c(i) && (!r || a < r.k) && (r = {
          target: i,
          pos: o,
          k: a
        })
      }
      return r
    }
    unlock() {
      this.finished || (this.finished = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar(e, t, n) {
      this.fase = `fin`, this.emitirFase(e, t, n)
    }
    emitirFase(e, t, n) {
      E(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n
      })
    }
  };

function q(e, t, n, r, i) {
  let a = new K(e, t, n, r);
  return i?.(a), v(e).add(a), !0
}
var J = {
  ...t,
  cast: (e, t, n, r) => q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= D(e) * .9,
    alcanzaAire: !0
  }
};

function Y(e, t, n, r) {
  let i = h(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return B(t.pos, n, i, r)?.id ?? null
}
var X = {
  ...J,
  cast: (e, t, n, r) => q(e, t, n, r, t => e.fx.add(new G(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: a,
      toCursor: o
    }) {
      let s = D(a);
      t.arrow(r.pos, o, i(r.pos, o, s, e(n)), N(z.radio * zoneScale(r)));
      let c = Y(n, r, o, s);
      c && t.target(c.pos, o, f.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(t) {
      let n = D(t.move),
        r = Y(t.ctx, t.caster, t.toCursor, n);
      return r && !r.isInvulnerable ? !0 : P(t, z.contacto, t.caster.pos, t.toCursor, i(t.caster.pos, t.toCursor, n, e(t.ctx)), () => z.radio * zoneScale(t.caster) + f.bodyRadius)
    }
  }
};
export {
  X as
  default
};
