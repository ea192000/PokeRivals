import {
  $a as e,
  $r as t,
  Oa as n,
  Pi as r,
  Ua as i,
  Ui as a,
  Xi as o,
  Ya as s,
  ja as c,
  kn as l,
  uo as u
} from "/js/rules/regions.js";
import {
  $ as d,
  J as f,
  gt as p,
  hn as m,
  ht as h,
  l as g,
  o as _,
  t as v,
  v as y,
  vt as b,
  yt as x
} from "/js/game/curves.js";
import {
  f as S,
  h as C,
  p as w,
  t as T
} from "/js/game/textures.js";
import {
  o as E
} from "/js/game/release.js";
import {
  m as D
} from "/js/game/index.js";
import {
  o as O,
  s as k
} from "/js/game/indicator-shapes.js";
import {
  n as A
} from "/js/game/visual-random.js";
import {
  t as j
} from "/js/effects/shot-particles.js";
import {
  t as M
} from "/js/effects/energy-orb.js";
import {
  zoneScale
} from "/js/effects/range.js";
var N = {
  carga: r.corto,
  disparos: 3,
  cada: .09,
  factor: 1 / 3,
  radio: 9,
  altura: 22,
  abre: .07,
  empuje: 14,
  defensaContra: `fisica`
};

function P(e, t) {
  let r = (t - (N.disparos - 1) / 2) * N.abre,
    i = n.cos(r),
    a = n.sin(r);
  return {
    x: e.x * i - e.z * a,
    z: e.x * a + e.z * i
  }
}

function F(e) {
  return e * N.cada
}
var I = {
    core: 16770810,
    body: 16728016,
    halo: 10505471,
    veins: .7
  },
  L = {
    sparks: [16748518, 16728016, 10505471, 16770810],
    flash: 16765172
  },
  R = {
    radio: 15,
    estira: 2.1,
    estalla: .3,
    junta: 150,
    cadaAnillo: .07
  },
  z = class {
    ctx;
    regla;
    caster;
    esquirlas;
    acc = {
      junta: 0,
      anillo: 0
    };
    soltarOyente;
    time = 0;
    ahogada = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.esquirlas = t.esquirlas.map(t => {
        let n = new M(I);
        return e.fx.world.addChild(n.mesh), {
          mesh: n,
          rs: t,
          estado: `espera`,
          vida: 0
        }
      }), this.soltarOyente = b(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.nombre === `ahogo` && (this.ahogada = !0)
      })
    }
    update(e) {
      if (this.time += e, this.ahogada) return !0;
      let t = this.regla;
      if (t.fase === `carga`) return this.emitGather(e, g(t.t, 0, N.carga)), !1;
      for (let t of this.esquirlas) this.updateEsquirla(t, e);
      return t.fase === `fin` && this.esquirlas.every(e => e.estado === `fin`)
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.esquirlas) e.mesh.destroy()
    }
    updateEsquirla(e, t) {
      let n = e.rs;
      if (e.estado === `espera`) {
        if (n.estado === `espera`) return;
        e.estado = `vuela`, n.i === 0 && this.soltar()
      }
      if (e.estado === `vuela`) {
        if (n.vida > 0 && (this.drawEsquirla(e, Math.min(1, n.vida * 25), Math.min(1, n.vida * 10), 0, 1), this.estela(e)), n.estado !== `fin`) return;
        n.choco && (this.ctx.fx.shake(n.pego ? 3.6 : 2.2, .12), this.emitHit(e, n.pego ? 1 : .4)), e.estado = `estalla`, e.vida = 0
      } else if (e.estado === `estalla`) {
        e.vida += t;
        let r = v(e.vida / R.estalla);
        this.drawEsquirla(e, 1, 0, Math.max(.02, _(r)), n.pego ? 1.6 : .9), r >= 1 && (e.mesh.hide(), e.estado = `fin`)
      }
    }
    screenOf(e) {
      let t = c(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - N.altura * t.scale,
        scale: t.scale
      }
    }
    drawEsquirla(e, t, n, r, i) {
      let {
        pos: a,
        dir: o,
        sale: s
      } = e.rs, l = this.screenOf(a), u = this.ctx.fx.camX, d = c(a.x, a.z, u), f = c(a.x - o.x * 10, a.z - o.z * 10, u), p = Math.hypot(f.sx - d.sx, f.sy - d.sy) || 1, m = Math.min(1, p / (10 * d.scale));
      e.mesh.draw({
        x: l.x,
        y: l.y,
        radius: R.radio * this.regla.zone * l.scale * i,
        power: t,
        trail: n,
        backX: (f.sx - d.sx) / p,
        backY: (f.sy - d.sy) / p,
        burst: r,
        stretch: r > 0 ? 0 : R.estira * m,
        squash: 1,
        time: this.time + s * 7
      }), e.mesh.mesh.zIndex = -a.z + .01
    }
    soltar() {
      if (this.ctx.fx.flash(L.flash, .1, .08), !this.caster.isAlive) return;
      let e = this.caster.spriteScreenCenter,
        t = this.caster.depthScale;
      j(this.ctx.fx, e.x, e.y, t, {
        tinte: I.halo,
        desde: .4,
        hasta: 2,
        vida: .3,
        alfa: .85
      }), j(this.ctx.fx, e.x, e.y, t, {
        tinte: I.body,
        desde: .3,
        hasta: 1.4,
        vida: .24,
        alfa: .9,
        normal: !0
      })
    }
    estela(e) {
      let t = T(),
        n = this.screenOf(e.rs.pos),
        r = n.scale,
        size = r * this.regla.zone;
      this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: n.x,
        y: n.y,
        life: .08,
        scaleFrom: .42 * size,
        scaleTo: .3 * size,
        alphaFrom: .45,
        alphaTo: 0,
        tint: I.halo,
        blend: `add`,
        depthScale: r
      });
      for (let i = 0; i < 2; i++) this.ctx.fx.particles.spawn({
        texture: t.streak,
        x: n.x + (Math.random() - .5) * 10 * size,
        y: n.y + (Math.random() - .5) * 10 * size,
        vx: -e.rs.dir.x * 60 * r,
        vy: (Math.random() - .5) * 40 * r,
        drag: 3,
        life: .16 + Math.random() * .1,
        scaleFrom: .2 * r,
        scaleTo: .04 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: A(L.sparks),
        blend: `add`,
        faceVelocity: !0,
        stretch: 2,
        depthScale: r
      })
    }
    emitGather(e, t) {
      if (!this.caster.isAlive) return;
      let n = T(),
        r = this.caster.spriteScreenCenter,
        i = this.caster.depthScale;
      for (this.acc.anillo += e; this.acc.anillo >= R.cadaAnillo;) this.acc.anillo -= R.cadaAnillo, j(this.ctx.fx, r.x, r.y, i, {
        tinte: A([I.halo, I.body]),
        desde: 1.8,
        hasta: .4,
        vida: .16,
        alfa: .25 + .5 * t
      });
      for (this.acc.junta += e * R.junta * (.4 + t); this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = Math.random() * Math.PI * 2,
          t = (30 + Math.random() * 18) * i,
          a = .16 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t / a,
          vy: -Math.sin(e) * t * .8 / a,
          drag: .4,
          life: a,
          scaleFrom: .22 * i,
          scaleTo: .06 * i,
          alphaFrom: .3,
          alphaTo: 1,
          tint: A(L.sparks),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
    emitHit(e, t) {
      let n = T(),
        r = this.screenOf(e.rs.pos),
        i = r.scale,
        zone = this.regla.zone;
      j(this.ctx.fx, r.x, r.y, i, {
        tinte: I.halo,
        desde: .3 * zone,
        hasta: 1.7 * t * zone,
        vida: .3,
        alfa: .85
      }), j(this.ctx.fx, r.x, r.y, i, {
        tinte: I.body,
        desde: .2 * zone,
        hasta: 1.1 * t * zone,
        vida: .24,
        alfa: .9,
        normal: !0
      }), this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: r.x,
        y: r.y,
        life: .16,
        scaleFrom: .6 * i * t * zone,
        scaleTo: .9 * i * t * zone,
        alphaFrom: .8,
        alphaTo: 0,
        tint: I.core,
        blend: `add`,
        depthScale: i
      }), t >= 1 && this.ctx.fx.flash(L.flash, .08, .06), this.ctx.fx.particles.burst(Math.round(28 * t), () => {
        let e = Math.random() * Math.PI * 2,
          t = (160 + Math.random() * 220) * i;
        return {
          texture: n.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .8,
          drag: 5,
          life: .18 + Math.random() * .14,
          scaleFrom: .34 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: A(L.sparks),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        }
      })
    }
  },
  B = class {
    caster;
    move;
    id = h();
    esquirlas;
    fase = `carga`;
    t = 0;
    ctx;
    alcance;
    speed;
    hitsAtStart;
    dir;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.alcance = S(n) || 220, this.speed = n.velocidad ?? 760, this.dir = w(t.pos, r, o(t.direction)), this.hitsAtStart = t.hitsTaken, this.esquirlas = Array.from({
        length: N.disparos
      }, (e, r) => {
        let i = t.pos;
        return {
          i: r,
          info: {
            owner: t,
            move: n,
            pos: i,
            vel: {
              x: 0,
              z: 0
            },
            radio: N.radio * this.zone
          },
          dir: this.dir,
          origin: i,
          pos: i,
          estado: `espera`,
          sale: F(r),
          vida: 0,
          choco: !1,
          pego: !1
        }
      }), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`)
    }
    update(e) {
      if (this.t += e, this.fase === `carga`) return !this.caster.isAlive || D(this.caster, this.hitsAtStart, this.t - e, N.carga) ? (this.release(), this.emitirFase(`ahogo`), this.fase = `fin`, !0) : (this.t >= N.carga && (this.fase = `rafaga`, this.t = 0, this.emitirFase(`rafaga`)), !1);
      if (this.fase === `fin`) return !0;
      for (let t of this.esquirlas) this.updateEsquirla(t, e);
      let t = this.esquirlas[this.esquirlas.length - 1];
      return t && t.estado !== `espera` && this.release(), this.esquirlas.every(e => e.estado === `fin`) ? (this.fase = `fin`, !0) : !1
    }
    destroy() {
      this.release();
      for (let e of this.esquirlas) E(this.ctx).delete(e.info)
    }
    updateEsquirla(e, t) {
      e.estado === `espera` ? this.t >= e.sale && this.launch(e) : e.estado === `vuela` && this.fly(e, t)
    }
    launch(e) {
      e.dir = P(this.dir, e.i), e.origin = {
        x: this.caster.x + e.dir.x * 16,
        z: this.caster.z + e.dir.z * 16
      }, e.pos = e.origin, e.estado = `vuela`, e.vida = 0, E(this.ctx).add(e.info)
    }
    fly(n, r) {
      n.vida += r;
      let o = {
          x: n.pos.x + n.dir.x * this.speed * r,
          z: n.pos.z + n.dir.z * this.speed * r
        },
        c = C(n.origin, n.pos, o, this.alcance),
        l = i(e(this.ctx), c.pos),
        p = s(e(this.ctx), n.pos, l),
        h = p.pos,
        g = l.x !== c.pos.x || l.z !== c.pos.z || p.choco;
      p.choco && m(`proyectilesEnMuro`);
      let _ = d(this.ctx, this.caster).filter(e => a(`proyectil`, e.estado) > 0 && !e.isInvulnerable).map(f),
        v = t(n.pos, h, _, N.radio * this.zone + u.bodyRadius);
      if (n.pos = v ? v.at : h, n.info.pos = n.pos, n.info.vel = {
          x: n.dir.x * this.speed,
          z: n.dir.z * this.speed
        }, v) {
        let e = y(this.ctx, this.caster, v.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          factor: N.factor,
          knockback: N.empuje,
          defensaContra: N.defensaContra
        }, n.pos);
        n.choco = !0, n.pego = e !== null, this.emitirFase(`golpe`, v.id, n.pos)
      }(v || c.agotado || g) && (n.estado = `fin`, E(this.ctx).delete(n.info), v || this.emitirFase(`agota`, void 0, n.pos))
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      x(this.ctx, {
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

function V(e, t, n, r, i) {
  let a = new B(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var H = {
  ...l,
  cast: (e, t, n, r) => V(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= S(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => V(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = S(n),
        a = Math.sin(N.abre) * i;
      e.arrow(t.pos, r, i, O(N.radio * zoneScale(t)) + a * .5)
    },
    wouldHit(e) {
      let t = S(e.move);
      return [0, 1, 2].some(n => k(e, `proyectil`, e.caster.pos, P(e.toCursor, n), t, () => N.radio * zoneScale(e.caster) + u.bodyRadius))
    }
  }
};
export {
  H as
  default
};
