import {
  $a as e,
  $r as t,
  An as n,
  Pi as r,
  Ta as i,
  Ua as a,
  Ui as o,
  Xi as s,
  Ya as c,
  ja as l,
  uo as u,
  zi as d
} from "/js/rules/regions.js";
import {
  $ as f,
  Gt as p,
  J as m,
  S as h,
  gt as g,
  hn as _,
  ht as v,
  l as y,
  o as b,
  t as x,
  v as S,
  vt as C,
  yt as w
} from "/js/game/curves.js";
import {
  f as T,
  h as E,
  p as D,
  t as O
} from "/js/game/textures.js";
import {
  o as k
} from "/js/game/release.js";
import {
  m as A
} from "/js/game/index.js";
import {
  o as j,
  s as M
} from "/js/game/indicator-shapes.js";
import {
  n as N
} from "/js/game/visual-random.js";
import {
  t as P
} from "/js/effects/energy-orb.js";
import {
  n as F
} from "/js/effects/gust-art.js";
import {
  zoneScale
} from "/js/effects/range.js";
var I = {
  carga: r.corto,
  radio: 12,
  explosion: 30,
  altura: 22,
  empuje: 40,
  aturdimiento: .3,
  contacto: `proyectil`
};

function L(e, t, n, zone) {
  return o(I.contacto, n) > 0 && d(e, t) <= I.explosion * zone
}
var R = {
    core: 15400880,
    body: 6541626,
    halo: 3119676,
    veins: .9
  },
  z = {
    motes: [13172618, 9429850, 6275647],
    leaves: [9424746, 7320918, 11918458],
    flash: 14221232
  },
  B = {
    radio: 20,
    estalla: .42,
    piso: .6,
    junta: 80,
    estela: 70
  },
  V = class {
    ctx;
    regla;
    orb = new P(R);
    floorLight = new P({
      ...R,
      veins: .4
    });
    acc = {
      junta: 0,
      estela: 0
    };
    soltarOyente;
    pos;
    te = null;
    time = 0;
    ahogada = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.pos = t.pos, e.fx.floor.addChild(this.floorLight.mesh), e.fx.world.addChild(this.orb.mesh), this.soltarOyente = C(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `ahogo` ? (this.ahogada = !0, this.orb.hide()) : e.nombre === `estalla` && this.alEstallar(e.a ?? null, e.en ?? t.pos))
      })
    }
    update(e) {
      if (this.time += e, this.ahogada) return !0;
      let t = this.regla;
      return this.te === null ? (this.pos = t.pos, t.fase === `carga` ? (this.drawOrb(b(y(t.t, 0, I.carga)), 0), this.emitGather(e)) : (this.drawOrb(1, Math.min(1, t.t * 6)), this.emitTrail(e)), !1) : (this.te += e, this.updateEstalla(this.te))
    }
    destroy() {
      this.soltarOyente(), this.orb.destroy(), this.floorLight.destroy()
    }
    alEstallar(e, t) {
      this.soltarOyente(), this.te = 0, this.pos = t;
      let n = this.screenOf(this.pos);
      this.ctx.fx.shake(e ? 6 : 3, .22), this.ctx.fx.flash(z.flash, e ? .16 : .08, .12), this.emitBurst(n.x, n.y, n.scale, e ? 1 : .6)
    }
    updateEstalla(e) {
      let t = B,
        n = x(e / t.estalla),
        r = this.screenOf(this.pos);
      this.orb.draw({
        x: r.x,
        y: r.y,
        radius: I.explosion * this.regla.zone * 1.1 * r.scale,
        power: 1,
        trail: 0,
        backX: -1,
        backY: 0,
        burst: Math.max(.02, b(n)),
        stretch: 0,
        squash: 1,
        time: this.time
      }), this.orb.mesh.zIndex = -this.pos.z + .01;
      let i = x(e / t.piso),
        a = l(this.pos.x, this.pos.z, this.ctx.fx.camX);
      return this.floorLight.draw({
        x: a.sx,
        y: a.sy,
        radius: I.explosion * this.regla.zone / .95 * a.scale,
        power: 1 - i,
        trail: 0,
        backX: -1,
        backY: 0,
        burst: 0,
        stretch: 0,
        squash: .42,
        time: this.time
      }), n >= 1 && i >= 1 && (this.orb.hide(), this.floorLight.hide(), !0)
    }
    screenOf(e) {
      let t = l(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - I.altura * t.scale,
        scale: t.scale
      }
    }
    drawOrb(e, t) {
      let n = this.regla.dir,
        r = this.screenOf(this.pos),
        i = this.ctx.fx.camX,
        a = l(this.pos.x, this.pos.z, i),
        o = l(this.pos.x - n.x * 10, this.pos.z - n.z * 10, i),
        s = Math.hypot(o.sx - a.sx, o.sy - a.sy) || 1;
      this.orb.draw({
        x: r.x,
        y: r.y,
        radius: B.radio * this.regla.zone * r.scale,
        power: e,
        trail: t,
        backX: (o.sx - a.sx) / s,
        backY: (o.sy - a.sy) / s,
        burst: 0,
        stretch: 0,
        squash: 1,
        time: this.time
      }), this.orb.mesh.zIndex = -this.pos.z + .01
    }
    emitGather(e) {
      let t = O(),
        n = this.screenOf(this.pos),
        r = n.scale;
      for (this.acc.junta += e * B.junta; this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = Math.random() * Math.PI * 2,
          i = (34 + Math.random() * 22) * r * this.regla.zone,
          a = .18 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: t.disc,
          x: n.x + Math.cos(e) * i,
          y: n.y + Math.sin(e) * i,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i / a,
          drag: .4,
          life: a,
          scaleFrom: .025 * r,
          scaleTo: .05 * r,
          alphaFrom: .4,
          alphaTo: 1,
          tint: N(z.motes),
          blend: `add`,
          depthScale: r
        })
      }
    }
    emitTrail(e) {
      let t = O(),
        n = this.screenOf(this.pos),
        r = n.scale;
      for (this.acc.estela += e * B.estela; this.acc.estela >= 1;) --this.acc.estela, this.ctx.fx.particles.spawn({
        texture: t.disc,
        x: n.x + (Math.random() - .5) * 16 * r * this.regla.zone,
        y: n.y + (Math.random() - .5) * 16 * r * this.regla.zone,
        vx: (Math.random() - .5) * 30 * r,
        vy: -(10 + Math.random() * 30) * r,
        drag: 1.2,
        life: .35 + Math.random() * .25,
        scaleFrom: .035 * r,
        scaleTo: .01 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: N(z.motes),
        blend: `add`,
        depthScale: r
      })
    }
    emitBurst(e, t, n, r) {
      let i = O();
      this.ctx.fx.particles.burst(Math.round(30 * r), () => {
        let r = Math.random() * Math.PI * 2,
          a = (160 + Math.random() * 240) * n;
        return {
          texture: i.streak,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a * .7,
          drag: 4,
          life: .25 + Math.random() * .2,
          scaleFrom: .42 * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: N(z.motes),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(Math.round(10 * r), () => {
        let r = Math.random() * Math.PI * 2,
          i = (80 + Math.random() * 140) * n,
          a = (.3 + Math.random() * .2) * n;
        return {
          texture: F(),
          x: e,
          y: t,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .6 - 70 * n,
          gravity: 110 * n,
          drag: 1.4,
          life: .7 + Math.random() * .4,
          scaleFrom: a,
          scaleTo: a * .85,
          alphaFrom: 1,
          alphaTo: 0,
          tint: N(z.leaves),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: n
        }
      })
    }
  },
  H = class {
    caster;
    move;
    id = v();
    alcance;
    speed;
    fase = `carga`;
    t = 0;
    dir;
    pos;
    origin;
    ctx;
    info;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.alcance = T(n) || 260, this.speed = n.velocidad ?? 620, this.dir = D(t.pos, r, s(t.direction)), this.origin = this.handPoint(), this.pos = this.origin, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: this.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: I.radio * this.zone
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return !this.caster.isAlive || A(this.caster, this.hitsAtStart, this.t - e, I.carga) ? (this.release(), this.emitirFase(`ahogo`), this.fase = `fin`, !0) : (this.updateCarga(), !1);
        case `vuelo`:
          return this.updateVuelo(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.release(), k(this.ctx).delete(this.info)
    }
    handPoint() {
      return {
        x: this.caster.x + this.dir.x * 18,
        z: this.caster.z + this.dir.z * 18
      }
    }
    updateCarga() {
      let e = y(this.t, 0, I.carga);
      this.origin = this.handPoint(), this.pos = this.origin, e >= 1 && (this.fase = `vuelo`, this.t = 0, this.release(), k(this.ctx).add(this.info), this.emitirFase(`vuelo`))
    }
    updateVuelo(n) {
      let r = {
          x: this.pos.x + this.dir.x * this.speed * n,
          z: this.pos.z + this.dir.z * this.speed * n
        },
        i = E(this.origin, this.pos, r, this.alcance),
        s = a(e(this.ctx), i.pos),
        l = c(e(this.ctx), this.pos, s),
        d = l.pos,
        p = s.x !== i.pos.x || s.z !== i.pos.z || l.choco;
      l.choco && _(`proyectilesEnMuro`);
      let h = f(this.ctx, this.caster).filter(e => o(I.contacto, e.estado) > 0 && !e.isInvulnerable).map(m),
        g = t(this.pos, d, h, I.radio * this.zone + u.bodyRadius);
      return this.pos = g ? g.at : d, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, g || i.agotado || p ? (this.explode(g?.id ?? null), !0) : !1
    }
    explode(e) {
      this.fase = `fin`, k(this.ctx).delete(this.info);
      let t = this.move.bajar;
      for (let n of f(this.ctx, this.caster)) {
        if (n !== e && !L(this.pos, n.pos, n.estado, this.zone)) continue;
        let r = S(this.ctx, this.caster, n, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: I.contacto,
          knockback: I.empuje,
          stun: I.aturdimiento
        }, this.pos);
        r && r.dano > 0 && t && i(t.prob, p(this.ctx).siguiente) && h(this.ctx, n, t.stat, t.etapas, t.segundos)
      }
      this.emitirFase(`estalla`, e ?? void 0)
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t) {
      w(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.pos
      })
    }
  };

function U(e, t, n, r, i) {
  let a = new H(e, t, n, r);
  return i?.(a), g(e).add(a), !0
}
var W = {
  ...n,
  cast: (e, t, n, r) => U(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= T(e) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => U(e, t, n, r, t => e.fx.add(new V(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = T(n);
      e.arrow(t.pos, r, i, j(I.radio * zoneScale(t))), e.target({
        x: t.x + r.x * i,
        z: t.z + r.z * i
      }, r, I.explosion * zoneScale(t), {
        gap: 0,
        fill: .16
      })
    },
    wouldHit: e => M(e, I.contacto, e.caster.pos, e.toCursor, T(e.move), () => I.radio * zoneScale(e.caster) + u.bodyRadius)
  }
};
export {
  W as
  default
};
