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
import {
  t as a
} from "/js/engine/tinted-sprite.js";
import {
  n as o
} from "/js/effects/flamethrower-shared.js";
var s = (e, t) => a(e, t);

function c(e, t) {
  let n = s(e, t);
  return n.visible = !1, n
}

function l(e) {
  let t = e.depthScale || 1;
  return Math.max(6, (e.feetScreenPoint.y - e.bodyScreenPoint.y) / t)
}
var u = class {
    soltando = !1;
    ahogada = !1;
    soltar;
    constructor(e, t, r) {
      this.soltar = n(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `ahogo` ? (this.ahogada = !0, r.ahogo()) : e.nombre === `suelta` ? this.soltando = !0 : e.nombre === `golpe` ? r.golpe() : e.nombre === `apaga` ? r.apaga(e.t) : e.nombre === `listo` && r.listo?.())
      })
    }
    destroy() {
      this.soltar()
    }
  },
  d = class {
    mouthOffset = {
      x: 0,
      z: 0
    };
    alturaBoca = 18;
    alturaFin;
    dFin;
    ctx;
    regla;
    constructor(e, t, n) {
      this.ctx = e, this.regla = t, this.alturaFin = n, this.dFin = t.alcance
    }
    get dir() {
      return this.regla.dir
    }
    get boca() {
      return this.regla.boca
    }
    get frente() {
      return this.regla.frente
    }
    get largo() {
      return this.regla.largo
    }
    get alcance() {
      return this.regla.alcance
    }
    get radio() {
      return this.regla.radio
    }
    locateMouth() {
      let e = o(this.regla.caster, this.dir, this.ctx.fx.camX);
      this.mouthOffset = {
        x: e.boca.x - this.boca.x,
        z: e.boca.z - this.boca.z
      }, this.alturaBoca = e.altura
    }
    aimHeightAt(e) {
      this.alturaFin = l(e.id), this.dFin = Math.max(1, e.d)
    }
    beamFrame(e = this.radio) {
      return {
        boca: this.boca,
        dir: this.dir,
        offset: this.mouthOffset,
        alcance: this.alcance,
        radio: e,
        alturaBoca: this.alturaBoca,
        alturaFin: this.alturaFin,
        dFin: this.dFin,
        camX: this.ctx.fx.camX
      }
    }
    screenAt(n) {
      let r = this.alcance > 0 ? Math.max(0, 1 - n / this.alcance) : 0,
        i = {
          x: this.boca.x + this.dir.x * n + this.mouthOffset.x * r,
          z: this.boca.z + this.dir.z * n + this.mouthOffset.z * r
        },
        a = e(i.x, i.z, this.ctx.fx.camX),
        o = t(this.alturaBoca, this.alturaFin, this.dFin > 0 ? Math.min(1, n / this.dFin) : 1);
      return {
        x: a.sx,
        y: a.sy - o * a.scale,
        scale: a.scale
      }
    }
    screenAxis() {
      let e = this.screenAt(0),
        t = this.screenAt(Math.max(1, this.frente, this.largo * .25)),
        n = Math.hypot(t.x - e.x, t.y - e.y),
        r = n > 1e-6 ? (t.x - e.x) / n : 1,
        i = n > 1e-6 ? (t.y - e.y) / n : 0;
      return {
        tx: r,
        ty: i,
        angle: Math.atan2(i, r)
      }
    }
  };

function f(e, t) {
  let n = Math.hypot(t.x - e.x, t.y - e.y) || 1,
    r = (t.x - e.x) / n,
    i = (t.y - e.y) / n;
  return {
    len: n,
    tx: r,
    ty: i,
    nx: -i,
    ny: r
  }
}

function p(e, t) {
  let n = e.toque,
    r = e.resultado;
  return !n || !r || (t.aimHeightAt(n), n.id.reproject(), r.efectividad === 0) ? null : {
    toque: n,
    efectividad: r.efectividad
  }
}

function m(e, t, n) {
  let a = r(),
    o = t.scale;
  e.fx.particles.burst(8, () => {
    let e = Math.random() * Math.PI * 2,
      r = (40 + Math.random() * 60) * o;
    return {
      texture: a.spark,
      x: t.x,
      y: t.y,
      vx: Math.cos(e) * r,
      vy: Math.sin(e) * r,
      drag: 3,
      life: .25,
      scaleFrom: .14 * o,
      scaleTo: .02 * o,
      alphaFrom: 1,
      alphaTo: 0,
      tint: i(n),
      blend: `add`,
      depthScale: o
    }
  })
}
export {
  m as a, c, l as i, u as n, f as o, s as r, p as s, d as t
};
