import {
  ja as e
} from "/js/rules/regions.js";
import {
  un as t,
  vt as n
} from "/js/game/curves.js";
import {
  n as r
} from "/js/game/pixels.js";
import {
  s as i
} from "/js/game/ice-shapes.js";
import {
  s as a
} from "/js/effects/superpower-shapes.js";
var o = class {
  ctx;
  regla;
  caster;
  move;
  radioPuno;
  host;
  time = 0;
  mirror = 1;
  tint;
  armCache = {
    tex: null,
    dy: null
  };
  soltarOyente;
  constructor(e, t, r) {
    this.ctx = e, this.regla = t, this.caster = t.caster, this.move = t.move, this.radioPuno = t.radioPuno, this.host = t.caster.container.parent ?? e.fx.world, this.tint = r, this.soltarOyente = n(e).escuchar(e => {
      e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.en)
    })
  }
  start() {
    this.caster.flashTint(this.tint, this.regla.tiempos.carga + this.regla.tiempos.zancada)
  }
  update(e) {
    this.time += e;
    let t = this.regla;
    t.fase === `charge` ? (this.caster.reproject(), this.onCharge(e, this.fistAt(0), Math.min(1, t.tFase / t.tiempos.carga))) : t.fase === `lunge` && (this.caster.reproject(), this.onLunge(e, this.fistAt(t.k), t.k));
    let n = this.updateAfter(e);
    return t.fase === `done` && this.soltarOyente(), t.fase === `done` && !n
  }
  destroy() {
    this.soltarOyente(), this.dispose()
  }
  alFase(e, t, n) {
    let r = this.regla;
    this.caster.reproject(), e === `golpe` && t && n ? this.onStrike(t, r.fin?.golpe?.out ?? null, n, this.fistAt(r.k)) : e === `fallo` ? this.onMiss(this.fistAt(r.k)) : e === `ahogo` && this.onChoke(this.fistAt(r.k))
  }
  fistAt(n) {
    let r = this.ctx.fx.camX,
      i = this.regla,
      o = t(i.origen, i.dir, i.alcance, n, i.paso).punta,
      s = e(o.x, o.z, r),
      c = e(o.x + i.dir.x, o.z + i.dir.z, r),
      l = e(o.x + 10, o.z, r),
      u = Math.abs(l.sx - s.sx) / 10,
      d = c.sx - s.sx,
      f = c.sy - s.sy,
      p = Math.hypot(d, f) || 1;
    return this.mirror = d < 0 ? -1 : 1, {
      x: s.sx,
      y: s.sy - this.armHeight() * (s.scale / Math.max(1e-6, this.caster.depthScale)),
      r: this.radioPuno * u,
      s: u,
      ejes: a(d, f, s.scale, i.dir.z),
      dx: d / p,
      dy: f / p,
      z: o.z
    }
  }
  sortFist(e, t) {
    e.zIndex = Math.max(this.caster.container.zIndex, -t.z) + .002
  }
  armHeight() {
    let e = this.caster.spriteScreenCenter,
      t = this.caster.feetScreenPoint,
      n = this.caster.renderScale,
      a = this.caster.currentTexture;
    if (a !== this.armCache.tex) {
      let e = r(a),
        t = e ? i(e, 1, 0) : null;
      this.armCache = {
        tex: a,
        dy: t ? t.dy : null
      }
    }
    let o = this.armCache.dy === null ? this.caster.bodyScreenPoint.y : e.y + this.armCache.dy * n.y;
    return Math.max(6 * this.caster.depthScale, t.y - o)
  }
  publishHaze(e, t, n, r, i, a, o, s) {
    if (s <= 0) {
      this.ctx.fx.heat.set(this, null);
      return
    }
    let c = e.toGlobal({
        x: t,
        y: n
      }),
      l = e.toGlobal({
        x: r,
        y: i
      }),
      u = e.toGlobal({
        x: t + 100,
        y: n
      }),
      d = Math.hypot(u.x - c.x, u.y - c.y) / 100 || 1;
    this.ctx.fx.heat.set(this, {
      ax: c.x,
      ay: c.y,
      bx: l.x,
      by: l.y,
      ra: a * d,
      rb: o * d,
      strength: s
    })
  }
};
export {
  o as t
};
