import {
  A as e,
  Pi as t,
  Ri as n,
  Ta as r,
  Ui as i,
  ja as a,
  zi as o
} from "/js/rules/regions.js";
import {
  $ as s,
  Gt as c,
  gt as l,
  ht as u,
  l as d,
  n as f,
  o as p,
  v as m,
  yt as h
} from "/js/game/curves.js";
import {
  f as g,
  t as _
} from "/js/game/textures.js";
import {
  n as v
} from "/js/engine/canvas-renderer.js";
import {
  m as y,
  v as b,
  y as x
} from "/js/game/index.js";
import {
  t as S
} from "/js/game/floor-shapes.js";
import {
  l as C
} from "/js/rules/rules.js";
import {
  t as w
} from "/js/game/visual-random.js";
import {
  d as T,
  u as E
} from "/js/game/ice-shapes.js";
import {
  t as D
} from "/js/game/ice-block.js";
import {
  a as O,
  i as k,
  o as A,
  t as j
} from "/js/game/ice-shards.js";
import {
  t as M
} from "/js/rules/rule-visual.js";
import {
  n as N
} from "/js/effects/landing.js";
import {
  t as P
} from "/js/effects/ground-break-art.js";
import {
  n as F,
  t as I
} from "/js/effects/ice-crystals.js";
import {
  t as L
} from "/js/effects/rock-slide-shared.js";
var R = {
    carga: t.corto,
    caida: .25,
    alcance: 220,
    empuje: 26,
    aturdimiento: L.aturdimiento,
    contacto: `proyectil`
  },
  z = R.carga + R.caida;

function B(e, t, n, r) {
  return i(R.contacto, r) > 0 && o(e, n) <= t
}
var V = {
    ancho: .42,
    cielo: 250,
    clava: .07,
    quieto: .13,
    brote: 1.5,
    grieta: 1.6,
    grietaFade: .6
  },
  H = [{
    dx: 0,
    dz: 0,
    k: 1,
    antes: 0,
    semilla: 3
  }, {
    dx: -.52,
    dz: .18,
    k: .5,
    antes: .035,
    semilla: 17
  }, {
    dx: .46,
    dz: -.3,
    k: .44,
    antes: .06,
    semilla: 29
  }],
  U = class extends M {
    target;
    radio;
    floorG = new v;
    ground = new P;
    brote = new I(`brote`);
    carambanos;
    seed = Math.random() * 40;
    clavoEn = -1;
    cortada = !1;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.target = t.target, this.radio = t.radio, this.carambanos = H.map(e => ({
        def: e,
        block: this.pieza(new D(e.semilla + this.seed)),
        forma: W(e.semilla + this.seed),
        en: {
          x: this.target.x + e.dx * this.radio,
          z: this.target.z + e.dz * this.radio
        },
        estado: `forma`
      })), this.pieza(this.floorG), this.pieza(this.ground), this.pieza(this.brote), e.fx.floor.addChild(this.floorG, this.ground.mesh);
      let n = [...this.carambanos].sort((e, t) => t.en.z - e.en.z);
      e.fx.world.addChild(this.brote.mesh, ...n.map(e => e.block.mesh)), this.caster.flashTint(13627391, .16);
      let r = this.caster.bodyScreenPoint;
      A(e.fx.particles, r.x, r.y, 1, 8, 90)
    }
    alFase(e) {
      if (e.nombre === `ahogo`) {
        this.cortada = !0;
        for (let e of this.carambanos) this.romper(e, .4)
      } else e.nombre === `clava` ? (this.clavoEn = this.time, this.impacto()) : e.nombre === `retrocede` && e.a && e.a.flashTint(13627391, .25)
    }
    dibujar(e) {
      let t = this.ctx.fx.camX;
      if (this.floorG.clear(), this.cortada) return !0;
      let n = R.carga,
        r = R.carga + R.caida,
        i = this.time;
      for (let e of this.carambanos) this.dibujarCarambano(e, i, n, r, t);
      if (i < r && (this.sombra(Math.min(1, i / r), t), this.condensa(e, t)), this.clavoEn < 0) return !1;
      let a = i - this.clavoEn;
      return this.dibujarPiso(a, t), a >= Math.max(V.brote, V.grieta) && this.carambanos.every(e => e.estado === `roto`)
    }
    dibujarCarambano(e, t, n, r, i) {
      if (e.estado === `roto`) return;
      let o = a(e.en.x, e.en.z, i),
        s = o.scale,
        c = this.radio * V.ancho * e.def.k,
        l = 3.2 * c,
        u = r - e.def.antes,
        m = V.cielo,
        h = 1,
        g = 0,
        _ = 0;
      if (t < n) h = p(Math.min(1, t / n + .15)), m += Math.sin(t * 40 + e.def.semilla) * 1.5;
      else if (t < u) e.estado = `cae`, m *= 1 - f(d(t, n, u));
      else {
        e.estado !== `clavado` && this.clavar(e);
        let n = t - u;
        if (_ = p(d(n, 0, V.clava)) * .55 * c, g = 1 - d(n, 0, V.clava + V.quieto), m = 0, n >= V.clava + V.quieto) {
          this.romper(e, e.def.k);
          return
        }
      }
      e.block.setShape(e.forma.map(e => ({
        x: e.x * c,
        y: e.y * c
      })), E(e.forma.map(e => ({
        x: e.x * c,
        y: e.y * c
      }))), []), e.block.draw({
        cx: o.sx,
        cy: o.sy - (l + m - _) * s,
        scaleX: s,
        scaleY: s,
        solid: 1,
        frost: .35,
        time: this.time * 3 + e.def.semilla,
        grow: h,
        damage: 0,
        flash: g,
        alpha: 1
      }), e.estado === `cae` && e.def.k === 1 && this.estela(o.sx, o.sy - (l * .2 + m + c * 1.4) * s, s)
    }
    clavar(e) {
      e.estado = `clavado`;
      let t = a(e.en.x, e.en.z, this.ctx.fx.camX);
      k(this.ctx.fx.smoke, t.sx, t.sy, t.scale, Math.round(4 * e.def.k + 2), 10 * e.def.k)
    }
    romper(e, t) {
      if (e.estado === `roto`) return;
      let n = a(e.en.x, e.en.z, this.ctx.fx.camX),
        r = n.scale,
        i = this.radio * V.ancho * e.def.k,
        o = n.sy - i * 1.6 * r;
      O(this.ctx.fx.particles, {
        x: n.sx,
        y: o,
        s: r,
        count: Math.round(28 * t),
        dirX: 0,
        dirY: -1,
        bias: .3,
        speed: 260 * t,
        size: .5,
        spread: i
      }), A(this.ctx.fx.particles, n.sx, o, r, Math.round(14 * t), 150), k(this.ctx.fx.smoke, n.sx, n.sy - 6 * r, r, Math.round(5 * t), 14), e.block.hide(), e.estado = `roto`
    }
    sombra(e, t) {
      let n = this.floorG;
      S(n, this.target, this.radio * (.55 + .45 * e), t, 1323087, .1 + .12 * e), S(n, this.target, this.radio * (.25 + .4 * e), t, 1323087, .1 + .16 * e);
      for (let r of this.carambanos) r.def.k !== 1 && S(n, r.en, this.radio * .22 * r.def.k * (.5 + e), t, 1323087, .12 + .12 * e)
    }
    condensa(e, t) {
      if (this.time >= R.carga) return;
      let n = a(this.target.x, this.target.z, t),
        r = n.scale,
        i = n.sy - (V.cielo + this.radio * .6) * r;
      for (this.acc += e * 60; this.acc >= 1;) --this.acc, Math.random() < .6 ? k(this.ctx.fx.smoke, n.sx + w(-1, 1) * this.radio * r, i, r, 1, 12) : A(this.ctx.fx.particles, n.sx + w(-.8, .8) * this.radio * r, i + w(-10, 30) * r, r, 1, 30)
    }
    estela(e, t, n) {
      let r = _();
      for (let i = 0; i < 2; i++) this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: e + w(-6, 6) * n,
        y: t + w(-8, 8) * n,
        vx: 0,
        vy: -140 * n,
        drag: 5,
        life: w(.08, .14),
        scaleFrom: .3 * n,
        scaleTo: .06 * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: Math.random() < .5 ? 16777215 : j.light,
        blend: `add`,
        faceVelocity: !0,
        stretch: 3,
        depthScale: n
      })
    }
    impacto() {
      let e = this.ctx.fx;
      e.shake(6, .22), e.flash(j.light, .1, .08);
      let t = e.camX,
        n = _();
      for (let r = 0; r < 22; r++) {
        let i = r / 22 * Math.PI * 2 + w(0, .3),
          o = a(this.target.x + Math.cos(i) * this.radio * .3, this.target.z + Math.sin(i) * this.radio * .3, t),
          s = a(this.target.x + Math.cos(i) * this.radio, this.target.z + Math.sin(i) * this.radio, t),
          c = o.scale,
          l = w(2.4, 3.2),
          u = Math.sin(i) < -.2;
        (u ? e.particles : e.smoke).spawn({
          texture: n.puff,
          x: o.sx,
          y: o.sy - 3 * c,
          vx: (s.sx - o.sx) * l,
          vy: (s.sy - o.sy) * l - 8 * c,
          drag: 3.6,
          life: w(.45, .75),
          scaleFrom: .16 * c,
          scaleTo: w(.4, .55) * c,
          alphaFrom: u ? .55 : .75,
          alphaTo: 0,
          tint: Math.random() < .3 ? j.light : j.mist,
          rotation: w(0, 6.28),
          rotationSpeed: w(-1.2, 1.2),
          depthScale: c
        })
      }
    }
    dibujarPiso(e, t) {
      let n = p(d(e, 0, .1)),
        r = 1 - d(e, V.grieta - V.grietaFade, V.grieta);
      this.ground.draw([{
        at: this.target,
        radius: this.radio * .8,
        open: n,
        crater: .5 * n,
        heave: n,
        glow: 0,
        seed: this.seed,
        fade: r
      }], t);
      let i = a(this.target.x, this.target.z, t),
        o = F(d(e, V.clava + V.quieto, V.clava + V.quieto + .2)),
        s = d(e, V.brote * .55, V.brote);
      this.brote.draw({
        x: i.sx,
        y: i.sy - this.radio * .35 * i.scale,
        radius: this.radio * .75 * i.scale,
        grow: o,
        shatter: s,
        spin: 0,
        alpha: 1
      })
    }
  };

function W(e) {
  let t = Math.floor(e * 9301) % 233280,
    n = () => (t = (t * 9301 + 49297) % 233280, t / 233280),
    r = () => (n() - .5) * .14;
  return T([{
    x: -1 + r(),
    y: -1.2 + r()
  }, {
    x: -.35 + r(),
    y: -1.55 + r()
  }, {
    x: .4 + r(),
    y: -1.4 + r()
  }, {
    x: 1 + r(),
    y: -1.05 + r()
  }, {
    x: .8 + r(),
    y: .4 + r()
  }, {
    x: .05 + r(),
    y: 3.2
  }, {
    x: -.85 + r(),
    y: .2 + r()
  }])
}
var G = class {
  caster;
  move;
  target;
  radio;
  id = u();
  fase = `carga`;
  t = 0;
  cortada = !1;
  golpes = 0;
  ctx;
  hitsAtStart;
  soltado = !1;
  constructor(e, t, n, r) {
    this.ctx = e, this.caster = t, this.move = n, this.target = r, this.radio = n.radio ?? 45, this.hitsAtStart = t.hitsTaken, t.faceTowardWorld(r), t.playOnce(`Charge`, `Special`, `Attack`), t.lockControl(!0), x(e).add(this)
  }
  amenazaPara(e, t = 0) {
    if (this.fase === `fin` || !s(this.ctx, this.caster).includes(e)) return null;
    let r = b(this.target, this.radio + t, e.pos, n(this.caster.pos, this.target));
    return r ? {
      salidas: r,
      falta: Math.max(0, R.carga + R.caida - this.t)
    } : null
  }
  update(e) {
    return this.t += e, this.fase === `carga` ? !this.caster.isAlive || y(this.caster, this.hitsAtStart, this.t - e, R.carga) ? (this.cortada = !0, this.avisar(`ahogo`), this.terminar()) : (this.t >= R.carga && (this.fase = `caida`, this.soltar(), this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.avisar(`suelta`)), !1) : this.fase === `caida` && this.t >= R.carga + R.caida ? (this.clavar(), this.terminar()) : this.fase === `fin`
  }
  destroy() {
    x(this.ctx).delete(this), this.soltar()
  }
  clavar() {
    for (let e of s(this.ctx, this.caster)) {
      if (e.isInvulnerable || !B(this.target, this.radio, e.pos, e.estado)) continue;
      let t = r(this.move.amedrentar ?? 0, c(this.ctx).siguiente),
        n = m(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: R.contacto,
          knockback: R.empuje,
          stun: t ? R.aturdimiento : void 0
        }, this.target);
      n && (this.golpes++, n.dano > 0 && t && this.avisar(`retrocede`, {
        a: e,
        en: e.pos
      }))
    }
    this.avisar(`clava`, {
      en: this.target
    })
  }
  terminar() {
    return this.fase = `fin`, x(this.ctx).delete(this), this.soltar(), !0
  }
  soltar() {
    this.soltado || (this.soltado = !0, this.caster.isAlive && this.caster.lockControl(!1))
  }
  avisar(e, t = {}) {
    h(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      ...t
    })
  }
};

function K(e, t, n, r, i) {
  let a = new G(e, t, n, C(e, t, r, g(n) || R.alcance));
  return i?.(a), l(e).add(a), !0
}
var q = {
  ...e,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= g(e) + (e.radio ?? 45) * .5,
    lead: () => z
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new U(e, t))),
  indicator: N(R.contacto, 45, e => g(e) || R.alcance)
};
export {
  q as
  default
};
