import {
  Gn as e,
  ja as t,
  uo as n
} from "/js/rules/regions.js";
import {
  Q as r,
  c as i,
  gt as a,
  l as o,
  o as s,
  t as c,
  vt as l
} from "/js/game/curves.js";
import {
  s as u
} from "/js/engine/filter.js";
import {
  f as d,
  t as f
} from "/js/game/textures.js";
import {
  t as p
} from "/js/game/afterimage.js";
import {
  r as m,
  t as h
} from "/js/effects/aerial-ace-shared.js";
import {
  i as g,
  o as _
} from "/js/effects/air-blade-shapes.js";
import {
  n as v,
  t as y
} from "/js/effects/air-blade.js";
import {
  t as b
} from "/js/rules/aerial-ace-rule.js";
var x = {
    sky: 12576511,
    skyDeep: 9424373,
    white: 16777215,
    flash: 15267583
  },
  S = {
    radioDash: 26,
    radioTajo: 52,
    radioFallo: 32,
    inclinacion: .55,
    corte: .32,
    rafaga: .45,
    radioRafaga: 46,
    copiaCada: .014,
    copiaVida: .24
  },
  C = class {
    ctx;
    regla;
    dashBlade = new y;
    cutBlade = new y;
    gust = new v;
    flare;
    ghosts;
    soltarOyente;
    acc = {
      streak: 0
    };
    time = 0;
    cutAt = -1;
    cutScreen = {
      x: 0,
      y: 0
    };
    cutRadio = S.radioTajo;
    tajoAhora = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.ghosts = new p(e, t.caster, {
        every: S.copiaCada,
        life: S.copiaVida,
        alpha: .7,
        maxGhosts: 14,
        tint: e => e % 2 ? x.sky : x.white,
        streak: x.sky,
        blend: `normal`
      }), this.flare = new u(f().glow), this.flare.anchor.set(.5), this.flare.blendMode = `add`, this.flare.tint = x.flash, this.flare.visible = !1, e.fx.floor.addChild(this.gust.mesh), e.fx.world.addChild(this.dashBlade.mesh, this.cutBlade.mesh, this.flare), this.soltarOyente = l(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `dash` ? this.ctx.fx.flash(x.flash, .06, .06) : e.nombre === `tajo` && this.cortar(e.a ?? null, e.en ?? t.cutPos))
      })
    }
    get caster() {
      return this.regla.caster
    }
    update(e) {
      let t = this.regla;
      if (t.cancelada) return !0;
      switch (this.time += e, this.tajoAhora &&= (this.cutAt = this.time, !1), t.fase) {
        case `aviso`:
          this.updateAviso(e);
          break;
        case `dash`:
          this.updateDash(e);
          break;
        case `espera`:
          this.updateEspera(e)
      }
      this.ghosts.update(e, t.fase === `dash` || t.fase === `espera`);
      let n = this.drawCut();
      return t.fase === `linger` && n && this.ghosts.empty
    }
    destroy() {
      this.soltarOyente(), this.ghosts.destroy(), this.dashBlade.destroy(), this.cutBlade.destroy(), this.gust.destroy(), this.flare.destroy()
    }
    cortar(e, n) {
      let r = this.regla.conecto;
      this.dashBlade.hide();
      let i = S,
        a = (r && e ? e : this.caster).spriteScreenCenter,
        o = t(n.x, n.z, this.ctx.fx.camX);
      this.cutScreen = {
        x: a.x,
        y: r ? a.y : o.sy - 22 * o.scale
      }, this.cutRadio = r ? i.radioTajo : i.radioFallo, this.tajoAhora = !0, r ? (this.ctx.fx.shake(9, .26), this.ctx.fx.flash(x.flash, .22, .12), this.emitCut(this.cutScreen.x, this.cutScreen.y, o.scale, 1)) : this.emitCut(this.cutScreen.x, this.cutScreen.y, o.scale, .4)
    }
    updateAviso(e) {
      let t = o(this.regla.t, 0, h.aviso);
      this.gust.draw(this.caster.pos, this.regla.dir, 26, this.ctx.fx.camX, 1 - t, this.time, .8), this.emitStreaks(e, .5)
    }
    updateDash(e) {
      let t = c(this.regla.t / h.viaje);
      this.caster.isAlive && this.caster.reproject(), this.drawDashBlade(1 - .3 * t), this.emitStreaks(e, 1)
    }
    updateEspera(e) {
      this.caster.isAlive && this.caster.reproject(), this.drawDashBlade(.7 + .2 * Math.sin(this.time * 40)), this.emitStreaks(e, .6)
    }
    drawDashBlade(e) {
      if (!this.caster.isAlive) {
        this.dashBlade.hide();
        return
      }
      let t = S,
        n = this.caster.spriteScreenCenter,
        r = g(this.caster.pos, this.regla.dir, t.radioDash, this.ctx.fx.camX),
        i = _(r),
        a = t.radioDash * this.caster.depthScale;
      this.dashBlade.draw({
        x: n.x + i.x * a * .5,
        y: n.y + i.y * a * .5,
        axes: r,
        power: e,
        burst: 0,
        fade: 0,
        trail: 1.4,
        time: this.time,
        alpha: .95
      }), this.dashBlade.mesh.zIndex = this.caster.container.zIndex + .002
    }
    drawCut() {
      if (this.cutAt < 0) return !0;
      let e = S,
        n = this.regla,
        r = this.time - this.cutAt,
        a = this.ctx.fx.camX,
        o = c(r / e.corte);
      if (o < 1) {
        let t = g(n.cutPos, n.cutDir, this.cutRadio, a, e.inclinacion);
        this.cutBlade.draw({
          x: this.cutScreen.x,
          y: this.cutScreen.y,
          axes: t,
          power: 1,
          burst: Math.max(.02, s(o)),
          fade: Math.max(0, o * 1.4 - .4),
          trail: i(1.2, .4, o),
          time: this.time,
          alpha: 1 - Math.max(0, (o - .7) / .3)
        }), this.cutBlade.mesh.zIndex = -n.cutPos.z + .01
      } else this.cutBlade.hide();
      let l = c(r / e.rafaga);
      this.gust.draw(n.cutPos, n.cutDir, e.radioRafaga * (n.conecto ? 1 : .6), a, l, this.time, n.conecto ? 1 : .6);
      let u = c(r / .14);
      if (this.flare.visible = u < 1, this.flare.visible) {
        let e = t(n.cutPos.x, n.cutPos.z, a).scale,
          r = this.cutRadio * 2.6 * e * (.6 + .4 * u) * (n.conecto ? 1 : .5);
        this.flare.position.set(this.cutScreen.x, this.cutScreen.y), this.flare.scale.set(r / 128, r * .55 / 128), this.flare.alpha = .9 * (1 - u), this.flare.zIndex = -n.cutPos.z + .02
      }
      return o >= 1 && l >= 1 && u >= 1
    }
    emitStreaks(e, t) {
      if (!this.caster.isAlive) return;
      let n = f(),
        r = this.caster.spriteScreenCenter,
        i = this.caster.depthScale,
        a = g(this.caster.pos, this.regla.dir, 10, this.ctx.fx.camX),
        o = _(a);
      for (this.acc.streak += e * 120 * t; this.acc.streak >= 1;) {
        --this.acc.streak;
        let e = (Math.random() - .5) * 34 * i;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x - o.y * e,
          y: r.y + o.x * e * .8,
          vx: -o.x * (260 + Math.random() * 160) * i,
          vy: -o.y * (260 + Math.random() * 160) * i,
          drag: 5,
          life: .14 + Math.random() * .1,
          scaleFrom: .32 * i,
          scaleTo: .08 * i,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .5 ? x.white : x.sky,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: i
        })
      }
    }
    emitCut(e, t, n, r) {
      let i = f(),
        a = Math.atan2(this.regla.cutDir.z, this.regla.cutDir.x) + S.inclinacion;
      this.ctx.fx.particles.burst(Math.round(34 * r), () => {
        let r = a + (Math.random() < .5 ? 0 : Math.PI) + (Math.random() - .5) * .9,
          o = (280 + Math.random() * 380) * n;
        return {
          texture: i.streak,
          x: e,
          y: t,
          vx: Math.cos(r) * o,
          vy: Math.sin(r) * o * .6,
          drag: 4.5,
          life: .22 + Math.random() * .18,
          scaleFrom: .5 * n,
          scaleTo: .1 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? x.white : x.sky,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(Math.round(20 * r), () => {
        let r = Math.random() * Math.PI * 2,
          a = (80 + Math.random() * 180) * n;
        return {
          texture: i.disc,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a * .7 - 30 * n,
          drag: 2.5,
          life: .3 + Math.random() * .3,
          scaleFrom: .05 * n,
          scaleTo: .015 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: x.skyDeep,
          blend: `add`,
          depthScale: n
        }
      })
    }
  };

function w(e, t, n, r, i) {
  let o = new b(e, t, n, r);
  return i?.(o), a(e).add(o), !0
}
var T = {
  ...e,
  cast: (e, t, n, r) => w(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .9
  }
};

function E(e, t, n, i) {
  let a = r(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return m(t.pos, n, a, i)?.id ?? null
}
var D = {
  ...T,
  cast: (e, t, n, r) => w(e, t, n, r, t => e.fx.add(new C(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let o = d(i);
      e.ring(r.pos, a, o, {
        gap: 0,
        fill: .16,
        sector: h.cono
      });
      let s = E(t, r, a, o);
      s && e.target(s.pos, a, n.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let t = E(e.ctx, e.caster, e.toCursor, d(e.move));
      return t !== null && (window.__PR_CLIMA?.estadoParaGolpe?.(t) ?? t.estado) === `suelo`
    }
  }
};
export {
  D as
  default
};
