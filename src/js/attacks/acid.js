import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  Br as t,
  Oa as n,
  Pi as r,
  Ta as i,
  Ui as a,
  Xi as o,
  di as s,
  ja as c
} from "/js/rules/regions.js";
import {
  $ as l,
  Gt as u,
  S as d,
  a as f,
  gt as p,
  ht as m,
  l as h,
  o as g,
  v as _,
  vt as v,
  yt as y
} from "/js/game/curves.js";
import {
  l as b,
  s as x
} from "/js/engine/filter.js";
import {
  f as S,
  p as C,
  t as w
} from "/js/game/textures.js";
import {
  r as T
} from "/js/game/release.js";
import {
  a as E
} from "/js/game/stream.js";
import {
  l as D
} from "/js/game/indicator-shapes.js";
import {
  a as O,
  i as k,
  o as A
} from "/js/game/toxic-fx.js";
import {
  n as j
} from "/js/effects/flamethrower-shared.js";
var M = {
    carga: r.corto,
    giroMax: 4,
    rocio: .1,
    vuelo: .16,
    arco: .9,
    gotas: 12,
    desde: .3,
    empuje: 8,
    contacto: `chorro`
  },
  N = M.carga + M.vuelo;

function P(e, t, r, i = M.gotas, a = M.arco) {
  let o = Math.hypot(t.x, t.z);
  if (!(o > 0) || !(r > 0) || !(i > 0)) return [];
  let s = n.atan2(t.z / o, t.x / o);
  return Array.from({
    length: Math.floor(i)
  }, (t, o) => {
    let c = (o * .6180339887 + .5) % 1,
      l = (o + .5) / i,
      u = s + (c - .5) * a * .92,
      d = r * (M.desde + (1 - M.desde) * Math.sqrt(l)) * .96;
    return {
      punto: {
        x: e.x + n.cos(u) * d,
        z: e.z + n.sin(u) * d
      },
      salida: o / Math.max(1, i - 1) * M.rocio
    }
  })
}

function F(e, n, r, i, a = M.arco) {
  return t(e, n, i, r, a)
}
var I = {
    deep: 2754104,
    body: 8002728,
    magenta: 14699775,
    sick: 12120138,
    pale: 15269808,
    scorch: 1706018
  },
  L = null;

function R() {
  return L ||= {
    glob: z(64, q),
    splat: z(128, J)
  }, L
}

function z(t, n) {
  let r = document.createElement(`canvas`);
  r.width = t, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) throw Error(`Sin contexto 2D para las texturas del ácido`);
  let a = i.createImageData(t, t);
  for (let e = 0; e < t; e++)
    for (let r = 0; r < t; r++) {
      let [i, o, s, c] = n((r + .5) / t * 2 - 1, (e + .5) / t * 2 - 1), l = (e * t + r) * 4;
      a.data[l] = Math.round(i * 255), a.data[l + 1] = Math.round(o * 255), a.data[l + 2] = Math.round(s * 255), a.data[l + 3] = Math.round(Math.max(0, Math.min(1, c)) * 255)
    }
  i.putImageData(a, 0, 0);
  let o = e.from(r);
  return o.source.scaleMode = `linear`, o
}

function B(e) {
  return [(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255]
}

function V(e, t, n) {
  let r = Math.max(0, Math.min(1, n));
  return [e[0] + (t[0] - e[0]) * r, e[1] + (t[1] - e[1]) * r, e[2] + (t[2] - e[2]) * r]
}

function H(e, t, n) {
  let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
  return r * r * (3 - 2 * r)
}

function U(e, t) {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
  return n - Math.floor(n)
}

function W(e, t) {
  let n = Math.floor(e),
    r = Math.floor(t),
    i = e - n,
    a = t - r,
    o = i * i * (3 - 2 * i),
    s = a * a * (3 - 2 * a),
    c = U(n, r),
    l = U(n + 1, r),
    u = U(n, r + 1),
    d = U(n + 1, r + 1);
  return c + (l - c) * o + (u - c) * s + (c - l - u + d) * o * s
}

function G(e, t) {
  return W(e, t) * .55 + W(e * 2.1 + 3.1, t * 2.1 + 1.7) * .3 + W(e * 4.3 + 7.7, t * 4.3 + 2.9) * .15
}
var K = {
  deep: B(I.deep),
  body: B(I.body),
  magenta: B(I.magenta),
  sick: B(I.sick),
  pale: B(I.pale),
  scorch: B(I.scorch)
};

function q(e, t) {
  let n = Math.hypot(e, t),
    r = 1 - H(.55, .95, n + (G(e * 3 + 4, t * 3) - .5) * .18),
    i = 1 - H(0, .5, Math.hypot(e + .08, t + .05)),
    a = V(K.body, K.magenta, H(.75, .35, n));
  a = V(a, K.sick, i * .85), a = V(a, K.pale, i ** 3 * .6);
  let o = 1 - H(0, .2, Math.hypot(e + .32, t + .36));
  return a = V(a, [1, 1, 1], o * .9), [a[0], a[1], a[2], r * (.85 + .15 * i)]
}

function J(e, t) {
  let n = Math.atan2(t, e),
    r = .62 + (G(Math.cos(n) * 1.6 + 5, Math.sin(n) * 1.6 + 2) - .5) * .45,
    i = Math.hypot(e, t) / r,
    a = G(e * 5 + 1.3, t * 5 + 8.1),
    o = i + (a - .5) * .25,
    s = (1 - H(.85, 1.35, o)) * H(.4, .9, o),
    c = 1 - H(.55, .95, o),
    l = V(K.scorch, K.deep, .4);
  l = V(l, K.body, c);
  let u = H(.58, .78, G(e * 3.2 + 9, t * 3.2 + 3));
  l = V(l, K.sick, u * c * .55), l = V(l, K.magenta, H(.6, .85, a) * c * .35);
  let d = H(.7, .8, W(e * 9 + 2.2, t * 9 + 6.4));
  l = V(l, K.deep, d * c * .6);
  let f = Math.max(s * .6, c * .8);
  return [l[0], l[1], l[2], f]
}
var Y = {
    glob: .2,
    stretch: 1.5,
    arco: 16,
    mouthGlob: .5,
    splatRadio: 6,
    splatIn: .08,
    sizzle: 1.1,
    splatEnd: 1.9
  },
  X = {
    mouthBubbles: 40,
    mouthFumes: 22,
    globDrops: 14,
    splatFumes: 2.6,
    splatBubbles: 3.5
  },
  Z = class {
    ctx;
    regla;
    caster;
    node = new b;
    mouth;
    mouthGlow;
    soltarOyente;
    acc = {
      mouthBubbles: 0,
      mouthFumes: 0,
      globDrops: 0
    };
    globs = [];
    splats = [];
    boca = {
      x: 0,
      z: 0
    };
    alturaBoca = 16;
    time = 0;
    ahogado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.mouth = new x(R().glob), this.mouth.anchor.set(.5), this.mouthGlow = new x(w().glow), this.mouthGlow.anchor.set(.5), this.mouthGlow.blendMode = `add`, this.mouthGlow.tint = I.magenta, this.node.addChild(this.mouthGlow, this.mouth), e.fx.world.addChild(this.node), this.locateMouth(), this.soltarOyente = v(e).escuchar(e => {
        if (e.tipo === `fase` && e.proceso === t.id) switch (e.nombre) {
          case `ahogo`:
            this.ahogado = !0, this.node.visible = !1;
            break;
          case `escupe`:
            this.spit();
            break;
          case `caida`:
            e.en && this.land(e.en, e.t);
            break;
          case `golpe`:
            e.a && (e.a.flashTint(11566591, .22), this.splashOn(e.a));
            break;
          case `pega`:
            this.ctx.fx.shake(2.5, .12)
        }
      })
    }
    update(e) {
      return this.time += e, this.ahogado ? !0 : (this.regla.fase === `carga` ? this.updateCharge(e) : this.node.visible = !1, this.updateGlobs(e), this.updateSplats(e), this.regla.fase === `fin` && this.splats.every(e => this.time - e.start >= Y.splatEnd))
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.globs) e.sprite.destroy();
      for (let e of this.splats) e.sprite.destroy();
      this.node.destroy({
        children: !0
      })
    }
    updateCharge(e) {
      let t = h(this.time, 0, M.carga);
      this.locateMouth();
      let n = this.mouthScreen(),
        r = 1 + .08 * Math.sin(this.time * 55),
        i = Y.mouthGlob * n.s * f(t, 2.2);
      for (this.node.visible = !0, this.mouth.position.set(n.x, n.y), this.mouth.scale.set(i * r, i / r), this.mouthGlow.position.set(n.x, n.y), this.mouthGlow.scale.set(i * .45), this.mouthGlow.alpha = .25 + .2 * t, this.acc.mouthBubbles += e * X.mouthBubbles; this.acc.mouthBubbles >= 1;) --this.acc.mouthBubbles, O(this.ctx.fx, n.x, n.y, n.s, 1, 9, .26);
      for (this.acc.mouthFumes += e * X.mouthFumes; this.acc.mouthFumes >= 1;) --this.acc.mouthFumes, k(this.ctx.fx, n.x, n.y - 2 * n.s, n.s, {
        count: 1,
        spread: 8,
        rise: 44,
        sizeFrom: .12,
        sizeTo: .38,
        life: .5,
        alpha: .55,
        front: .4
      })
    }
    spit() {
      let e = R().glob;
      for (let t of this.regla.gotas) {
        let n = new x(e);
        n.anchor.set(.5), n.visible = !1, this.ctx.fx.world.addChild(n), this.globs.push({
          gota: t.gota,
          sprite: n,
          last: null
        })
      }
      let t = this.mouthScreen(),
        n = this.screenAngle();
      k(this.ctx.fx, t.x, t.y, t.s, {
        count: 4,
        spread: 8,
        rise: 20,
        vx: Math.cos(n) * 60,
        vy: Math.sin(n) * 60,
        sizeFrom: .18,
        sizeTo: .5,
        life: .5,
        alpha: .5
      }), A(this.ctx.fx, t.x, t.y, t.s, {
        count: 8,
        angle: n,
        spread: 1,
        speedMin: 120,
        speedMax: 260,
        sizeMin: .1,
        sizeMax: .2,
        gravity: 640,
        life: .35,
        stretch: 2
      }), this.ctx.fx.shake(1.5, .1)
    }
    updateGlobs(e) {
      let t = this.ctx.fx.camX,
        n = this.time - M.carga;
      for (let r of this.globs) {
        let i = (n - r.gota.salida) / M.vuelo;
        if (i < 0 || i >= 1) {
          r.sprite.visible = !1;
          continue
        }
        let a = {
            x: this.boca.x + (r.gota.punto.x - this.boca.x) * i,
            z: this.boca.z + (r.gota.punto.z - this.boca.z) * i
          },
          o = c(a.x, a.z, t),
          s = this.alturaBoca * (1 - i) + Y.arco * 4 * i * (1 - i),
          l = o.sx,
          u = o.sy - s * o.scale,
          d = r.last ?? this.mouthScreen(),
          f = Math.atan2(u - d.y, l - d.x);
        r.last = {
          x: l,
          y: u
        }, r.sprite.visible = !0, r.sprite.position.set(l, u), r.sprite.rotation = f;
        let p = Y.glob * o.scale * (.85 + .3 * Math.sin(i * Math.PI));
        r.sprite.scale.set(p * Y.stretch, p / Math.sqrt(Y.stretch)), this.acc.globDrops += e * X.globDrops, this.acc.globDrops >= 1 && (--this.acc.globDrops, A(this.ctx.fx, l, u, o.scale, {
          count: 1,
          angle: Math.PI / 2,
          spread: .6,
          speedMin: 10,
          speedMax: 40,
          sizeMin: .07,
          sizeMax: .12,
          gravity: 600,
          life: .3,
          stretch: 1.6
        }))
      }
    }
    land(e, t) {
      let n = new x(R().splat);
      n.anchor.set(.5), n.rotation = 0, this.ctx.fx.floor.addChild(n), this.splats.push({
        at: e,
        sprite: n,
        start: t,
        acc: {
          fumes: Math.random(),
          bubbles: Math.random()
        }
      });
      let r = c(e.x, e.z, this.ctx.fx.camX);
      A(this.ctx.fx, r.sx, r.sy, r.scale, {
        count: 4,
        angle: -Math.PI / 2,
        spread: 2.4,
        speedMin: 30,
        speedMax: 90,
        sizeMin: .07,
        sizeMax: .13,
        gravity: 600,
        lift: 40,
        life: .35,
        stretch: 1.4
      }), k(this.ctx.fx, r.sx, r.sy - 2 * r.scale, r.scale, {
        count: 2,
        spread: 6,
        rise: 36,
        sizeFrom: .1,
        sizeTo: .34,
        life: .6,
        alpha: .5
      })
    }
    locateMouth() {
      let e = j(this.caster, this.regla.dir, this.ctx.fx.camX);
      this.boca = e.boca, this.alturaBoca = e.altura
    }
    mouthScreen() {
      let e = c(this.boca.x, this.boca.z, this.ctx.fx.camX);
      return {
        x: e.sx,
        y: e.sy - this.alturaBoca * e.scale,
        s: e.scale
      }
    }
    screenAngle() {
      let e = this.ctx.fx.camX,
        t = this.regla.dir,
        n = c(this.boca.x, this.boca.z, e),
        r = c(this.boca.x + t.x * 40, this.boca.z + t.z * 40, e);
      return Math.atan2(r.sy - n.sy, r.sx - n.sx)
    }
    updateSplats(e) {
      let t = this.ctx.fx.camX,
        n = Y;
      for (let r of this.splats) {
        let i = this.time - r.start;
        if (i >= n.splatEnd) {
          r.sprite.visible = !1;
          continue
        }
        let a = g(h(i, 0, n.splatIn)),
          o = 1 - h(i, n.sizzle, n.splatEnd),
          s = c(r.at.x, r.at.z, t),
          l = n.splatRadio * s.scale,
          u = c(r.at.x, r.at.z + n.splatRadio, t),
          d = Math.max(l * .3, Math.abs(s.sy - u.sy));
        if (r.sprite.position.set(s.sx, s.sy), r.sprite.scale.set(l * 2 * a / 128 / .62, d * 2 * a / 128 / .62), r.sprite.alpha = .75 * o, r.sprite.visible = !0, !(i > n.sizzle)) {
          for (r.acc.fumes += e * X.splatFumes; r.acc.fumes >= 1;) --r.acc.fumes, k(this.ctx.fx, s.sx + (Math.random() - .5) * l, s.sy - 2 * s.scale, s.scale, {
            count: 1,
            spread: 4,
            rise: 30,
            sizeFrom: .08,
            sizeTo: .3,
            life: .7,
            alpha: .4,
            front: .3
          });
          for (r.acc.bubbles += e * X.splatBubbles; r.acc.bubbles >= 1;) --r.acc.bubbles, O(this.ctx.fx, s.sx, s.sy - 1 * s.scale, s.scale, 1, l / Math.max(s.scale, .01), .2)
        }
      }
    }
    splashOn(e) {
      let t = e.spriteScreenCenter,
        n = e.depthScale;
      A(this.ctx.fx, t.x, t.y, n, {
        count: 10,
        angle: -Math.PI / 2,
        spread: 2.6,
        speedMin: 50,
        speedMax: 150,
        sizeMin: .1,
        sizeMax: .22,
        gravity: 620,
        lift: 40,
        life: .55,
        stretch: 1.6
      }), k(this.ctx.fx, t.x, t.y, n, {
        count: 6,
        spread: 14,
        rise: 40,
        sizeFrom: .15,
        sizeTo: .5,
        life: .8,
        alpha: .5,
        front: .4
      }), O(this.ctx.fx, t.x, t.y, n, 5, 12, .26)
    }
  },
  Q = class {
    caster;
    move;
    alcance;
    id = m();
    fase = `carga`;
    t = 0;
    dir;
    origen;
    gotas = [];
    pego = !1;
    ctx;
    hitsAtStart;
    lastAim;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? 120, this.dir = C(t.pos, r, o(t.direction)), this.lastAim = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`)
    }
    update(e) {
      return this.t += e, this.fase === `carga` ? !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `fin`, this.release(), this.emitirFase(`ahogo`), !0) : (this.updateCarga(e), !1) : this.fase !== `rocio` || (this.updateGotas(), !this.pego && this.t >= N && this.golpear(), this.t >= M.carga + M.rocio + .12 && this.release(), this.pego && this.gotas.every(e => e.landed) && this.released ? (this.fase = `fin`, !0) : !1)
    }
    destroy() {
      this.release()
    }
    updateCarga(e) {
      let t = h(this.t, 0, M.carga),
        n = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = n, this.dir = E(this.dir, C(this.caster.pos, n, this.dir), M.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      }), t >= 1 && this.escupir()
    }
    escupir() {
      this.fase = `rocio`, this.origen = this.caster.pos, this.caster.playHold(`Shoot`), this.gotas = P(this.origen, this.dir, this.alcance).map(e => ({
        gota: e,
        landed: !1
      })), this.emitirFase(`escupe`, {
        en: this.origen
      })
    }
    updateGotas() {
      let e = this.t - M.carga;
      for (let t of this.gotas) {
        if (t.landed) continue;
        let n = (e - t.gota.salida) / M.vuelo;
        n < 0 || n >= 1 && (t.landed = !0, this.emitirFase(`caida`, {
          en: t.gota.punto
        }))
      }
    }
    golpear() {
      this.pego = !0;
      let e = l(this.ctx, this.caster).filter(e => a(M.contacto, e.estado) > 0 && !e.isInvulnerable && F(this.origen, this.dir, this.alcance, e.pos));
      for (let t of e) {
        let e = _(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: M.contacto,
          knockback: M.empuje
        }, this.origen);
        if (!e || e.dano <= 0) continue;
        this.emitirFase(`golpe`, {
          a: t,
          dano: e.dano
        });
        let n = this.move.bajar;
        n && i(n.prob, u(this.ctx).siguiente) && d(this.ctx, t, n.stat, n.etapas, n.segundos)
      }
      e.length > 0 && this.emitirFase(`pega`)
    }
    emitirFase(e, t = {}) {
      y(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
    release() {
      this.released || (this.released = !0, T(this.caster))
    }
  };

function $(e, t, n, r, i) {
  let a = new Q(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var ee = {
  ...s,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= S(e) * .8
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Z(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, S(n) || 120, {
        gap: 0,
        fill: .2,
        sector: M.arco / 2
      })
    },
    wouldHit: e => D(e, M.contacto).some(t => F(e.caster.pos, e.toCursor, S(e.move) || 120, t.pos))
  }
};
export {
  ee as
  default
};
