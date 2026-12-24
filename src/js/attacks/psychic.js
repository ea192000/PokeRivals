import { azarConSemilla as s } from "/js/arenas/common/pixels.js";
import { coverCanvas } from "/js/game/visual-margin.js";
import {
  Io as e,
  _o as t,
  ja as n,
  uo as r
} from "/js/rules/regions.js";
import {
  gt as i,
  n as a,
  o,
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
  n as p
} from "/js/engine/canvas-renderer.js";
import {
  n as m,
  t as h
} from "/js/game/floor-shapes.js";
import {
  l as g
} from "/js/rules/rules.js";
import {
  t as _
} from "/js/game/psychic-aura.js";
import {
  n as v
} from "/js/game/visual-random.js";
import "/js/game/lightning-path.js";
import {
  r as y,
  t as b,
  u as x
} from "/js/game/psychic-shared.js";
import {
  n as S,
  t as C
} from "/js/effects/psychic-parts.js";
import {
  n as w
} from "/js/effects/landing.js";
import {
  i as T,
  n as E,
  t as D
} from "/js/rules/psychic-rule.js";

function O(e, t, n = 7) {
  let r = [];
  for (let i = 0; i < n; i++) {
    let a = i / n * Math.PI * 2 + (e() - .5) * (Math.PI / n),
      o = t * (.55 + .45 * e()),
      s = [{
        x: 0,
        z: 0
      }],
      c = a;
    for (let t = 1; t <= 4; t++) {
      c = a + (e() - .5) * .7;
      let n = o * t / 4;
      s.push({
        x: Math.cos(c) * n,
        z: Math.sin(c) * n
      })
    }
    if (r.push(s), e() < .5) {
      let n = s[2] ?? s[0],
        i = c + (e() < .5 ? -1 : 1) * (.5 + .4 * e()),
        a = Math.hypot(n.x, n.z),
        l = Math.min(t - a, o * .35);
      l > 0 && r.push([n, {
        x: n.x + Math.cos(i) * l,
        z: n.z + Math.sin(i) * l
      }])
    }
  }
  return r
}

function k(e, t, n, r, i, a = 28) {
  let o = Math.cos(i),
    s = Math.sin(i),
    c = [];
  for (let i = 0; i < a; i++) {
    let l = i / a * Math.PI * 2,
      u = Math.cos(l) * n,
      d = Math.sin(l) * r;
    c.push(e + u * o - d * s, t + u * s + d * o)
  }
  return c
}

function A(e, t, n, r, i, a) {
  let o = Math.cos(a) * n,
    s = Math.sin(a) * r;
  return {
    x: e + o * Math.cos(i) - s * Math.sin(i),
    y: t + o * Math.sin(i) + s * Math.cos(i)
  }
}
var j = {
    magenta: 16728016,
    pink: 16748518,
    violet: 10505471,
    cyan: 8382719,
    core: 16770810,
    flash: 16765172,
    vignette: 9055487,
    dust: 6970992,
    pebble: 14268111,
    crackHot: 16759024,
    crackCold: 3808563
  },
  M = {
    ondaCada: .055,
    ondaCadaSosten: .1,
    ondaVida: .42,
    ondaRadio: 42,
    ojos: .2,
    destello: 1.4,
    anillos: 4,
    anilloDesde: 3.4,
    cierre: .16,
    orbitas: 3,
    orbita: .8,
    cromatico: 2.5,
    cromaticoSacudida: 5,
    retorcido: .2,
    frecRetorcido: 46,
    piedras: 30,
    piedrasArranque: 12,
    vinetaAviso: .22,
    vinetaSosten: .42,
    vinetaGolpe: .6,
    anilloGolpe: .22,
    grietas: 7,
    grietasAbren: .08
  },
  N = 128,
  P = 96,
  F = class {
    ctx;
    regla;
    casterAura = new _(7);
    targetAura = new _(10);
    ghosts;
    floorG = new p;
    worldG = new p;
    eyeGlow;
    eyeFlare;
    heldGlow;
    vignette;
    ripples = [];
    soltarOyente;
    lastRipple = -1;
    pebbleAcc = 0;
    cracks = [];
    constructor(e, n) {
      this.ctx = e, this.regla = n;
      let r = f();
      this.eyeGlow = new u(r.glow), this.heldGlow = new u(r.glow), this.eyeFlare = [new u(r.streak), new u(r.streak)];
      for (let e of [this.eyeGlow, this.heldGlow, ...this.eyeFlare]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.eyeGlow.tint = j.pink, this.heldGlow.tint = j.magenta, this.eyeFlare[0].tint = j.core, this.eyeFlare[1].tint = j.pink, this.eyeFlare[1].rotation = Math.PI / 2, this.vignette = new u(S()), coverCanvas(this.vignette, t), this.vignette.tint = j.vignette, this.vignette.alpha = 0, this.ghosts = new C(e.fx.behind, [j.magenta, j.cyan]), e.fx.floor.addChild(this.floorG), e.fx.behind.addChild(this.heldGlow), e.fx.world.addChild(this.casterAura.mesh, this.targetAura.mesh, this.worldG, this.eyeGlow, ...this.eyeFlare), e.fx.overlay.addChildAt(this.vignette, 0), this.soltarOyente = l(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === n.id && this.onFase(e.nombre, e.a, e.dano ?? 0)
      })
    }
    update(e) {
      let t = this.regla;
      switch (this.floorG.clear(), this.worldG.clear(), t.fase) {
        case `aviso`:
          return this.drawAviso(), !1;
        case `sosten`:
          return this.drawHold(e), !1;
        case `parada`:
          return this.drawFling(e), !1;
        case `golpe`:
        case `vacio`:
        case `suelto`:
          return this.drawAfter(t.sinceEnd), !1;
        case `fin`:
          return this.hideAll(), !0
      }
    }
    destroy() {
      this.soltarOyente(), this.casterAura.destroy(), this.targetAura.destroy(), this.ghosts.destroy(), this.floorG.destroy(), this.worldG.destroy(), this.eyeGlow.destroy(), this.heldGlow.destroy();
      for (let e of this.eyeFlare) e.destroy();
      this.vignette.destroy()
    }
    get t() {
      return this.regla.t
    }
    onFase(e, t, n) {
      switch (e) {
        case `agarre`:
          t && this.agarre(t);
          break;
        case `cierre-en-falso`: {
          let e = this.screenOf(this.regla.target);
          this.burst(e, 14, .7, e.scale);
          break
        }
        case `azote`:
          t && this.azote(t, n);
          break;
        case `suelta`:
          this.targetAura.hide(), this.ghosts.hide(), this.heldGlow.visible = !1, t && (t.setSquash(1), t.reproject());
          break;
        case `perdida`:
          t && this.burst(t.spriteScreenCenter, 8, .5, t.depthScale)
      }
    }
    agarre(e) {
      this.ctx.fx.flash(j.flash, .18, .1), this.regla.launch && this.ctx.fx.shake(3, .12), this.burst(e.spriteScreenCenter, 16, .9, e.depthScale), this.regla.launch && this.pebbles(e, M.piedrasArranque)
    }
    azote(e, t) {
      this.targetAura.hide(), this.ghosts.hide(), this.heldGlow.visible = !1, this.cracks = O(s(Math.floor(Math.random() * 1e9)), this.regla.radio, M.grietas);
      let n = t > 0;
      this.ctx.fx.flash(j.flash, .5, .14), this.ctx.fx.shake(n ? 14 : 9, .42), this.vignette.alpha = M.vinetaGolpe;
      let r = this.screenOf(this.regla.impact);
      this.burst({
        x: r.x,
        y: r.y - 6 * r.scale
      }, 20, 1.4, r.scale, 16), this.streaks(r, 14), this.dust(r, 16), e.setSquash(.6, 1.45), e.reproject()
    }
    drawAviso() {
      this.drawCaster(1, M.ondaCada), this.drawTelegraph(), this.vignette.alpha = M.vinetaAviso * c(this.t / b)
    }
    drawHold(e) {
      let t = this.regla.held;
      if (!t) return;
      let n = this.t - b,
        r = x(n);
      t.setSquash(...this.holdSquash(n, r)), t.reproject(), this.pebbleAcc += e * M.piedras * +(n < y.elevacion + y.sostener);
      let i = Math.floor(this.pebbleAcc);
      i > 0 && (this.pebbleAcc -= i, this.pebbles(t, i)), this.vignette.alpha = M.vinetaSosten * (.85 + .15 * Math.sin(this.t * 20)), this.drawCaster(1, M.ondaCadaSosten), this.drawLock(t), this.drawHeld(t, n, r)
    }
    drawFling(e) {
      let t = this.regla,
        n = t.sinceEnd,
        r = t.held;
      if (r && !r.isRetired) {
        let i = n <= y.parada ? 0 : c((n - y.parada) / y.despedida);
        r.setSquash(.6 + .4 * o(i), 1.45 - .45 * o(i)), r.reproject(), t.launch && n > y.parada && this.trail(r, e)
      }
      this.drawAfter(n)
    }
    holdSquash(e, t) {
      let {
        elevacion: n,
        sostener: r
      } = y;
      if (e < .04) return [.72, 1.25];
      if (e < n) {
        let t = 1 - e / n;
        return [1 + .3 * t, 1 - .18 * t]
      }
      if (e < n + r) {
        let e = Math.sin(this.t * M.frecRetorcido) * M.retorcido * t;
        return [1 - e * .7, 1 + e]
      }
      return [1.3, .8]
    }
    drawAfter(e) {
      let t = this.regla.fase === `golpe` || this.regla.fase === `parada`,
        n = t ? E : T,
        r = 1 - c(e / Math.min(n, .4));
      this.drawCaster(r, 1 / 0), this.vignette.alpha = (t ? M.vinetaGolpe : M.vinetaAviso) * (1 - c(e / .45)), t && this.drawImpact(e, n), this.regla.fase === `vacio` && this.drawFizzle(e, 1 - c(e / n))
    }
    hideAll() {
      this.casterAura.hide(), this.targetAura.hide(), this.ghosts.hide(), this.heldGlow.visible = !1, this.eyeGlow.visible = !1;
      for (let e of this.eyeFlare) e.visible = !1;
      this.vignette.visible = !1
    }
    drawCaster(e, t) {
      let n = this.caster(),
        r = n.spriteScreenCenter,
        i = n.renderScale,
        a = .75 + .25 * Math.sin(this.t * 18),
        s = c(this.t / .08) * e;
      this.casterAura.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: n.currentTexture,
        time: this.t,
        power: .9 * a,
        alpha: s
      });
      let l = this.headOf(n),
        u = n.depthScale,
        d = this.regla.grabAt,
        f = d >= 0 ? 1 - c((this.t - d) / M.ojos) : 0;
      if (this.eyeGlow.visible = s > .01, this.eyeGlow.position.set(l.x, l.y), this.eyeGlow.scale.set((.16 + .05 * a + .4 * f) * u), this.eyeGlow.alpha = Math.min(1, .8 * s + f), this.eyeFlare.forEach((e, t) => {
          e.visible = f > .01, e.position.set(l.x, l.y);
          let n = M.destello * (t === 0 ? 1 : .6) * (.5 + f) * u * (40 / P);
          e.scale.set(n, .3 * u * f), e.alpha = f
        }), this.t - this.lastRipple >= t && e > .5) {
        this.lastRipple = this.t;
        let e = [j.magenta, j.cyan, j.violet];
        this.ripples.push({
          born: this.t,
          color: e[this.ripples.length % e.length] ?? j.magenta
        })
      }
      let p = this.worldG;
      for (let t = this.ripples.length - 1; t >= 0; t--) {
        let n = this.ripples[t];
        if (!n) continue;
        let r = (this.t - n.born) / M.ondaVida;
        if (r >= 1) {
          this.ripples.splice(t, 1);
          continue
        }
        let i = (4 + M.ondaRadio * o(r)) * u,
          a = (1 - r) * e;
        p.ellipse(l.x, l.y, i, i * .78).stroke({
          width: Math.max(.8, 3.4 * (1 - r)) * u,
          color: n.color,
          alpha: .9 * a
        }), p.ellipse(l.x, l.y, i * .94, i * .73).stroke({
          width: Math.max(.5, 1.2 * (1 - r)) * u,
          color: j.core,
          alpha: .6 * a
        })
      }
    }
    drawTelegraph() {
      let e = this.ctx.fx.camX,
        t = this.floorG,
        n = c((this.t - y.concentracion) / y.convergencia),
        r = c(this.t / y.concentracion);
      h(t, this.regla.target, this.regla.radio, e, j.magenta, (.08 + .16 * n) * r), m(t, this.regla.target, this.regla.radio, e, {
        width: 2 + 1.5 * n,
        color: j.pink,
        alpha: (.45 + .5 * n) * r
      });
      let i = [j.magenta, j.cyan, j.violet, j.core];
      for (let o = 0; o < M.anillos; o++) {
        let s = o * .12,
          l = c((n - s) / (1 - s));
        if (l >= 1) continue;
        let u = this.regla.radio * (1 + (M.anilloDesde - 1) * (1 - a(l)));
        m(t, this.regla.target, u, e, {
          width: 2 + 3 * l,
          color: i[o] ?? j.magenta,
          alpha: (.3 + .7 * l) * r
        })
      }
    }
    drawLock(e) {
      let t = c((this.t - this.regla.grabAt) / M.cierre);
      if (t >= 1) return;
      let n = e.spriteScreenCenter,
        r = e.depthScale,
        i = (12 + 46 * o(t)) * r;
      this.worldG.ellipse(n.x, n.y, i, i * .85).stroke({
        width: (5 * (1 - t) + .6) * r,
        color: j.core,
        alpha: 1 - t
      }), this.worldG.ellipse(n.x, n.y, i * .8, i * .68).stroke({
        width: 2 * r,
        color: j.magenta,
        alpha: .8 * (1 - t)
      }), h(this.floorG, this.regla.target, this.regla.radio, this.ctx.fx.camX, j.core, .45 * (1 - t))
    }
    drawHeld(e, t, n) {
      let i = e.spriteScreenCenter,
        a = e.renderScale,
        o = c(t / .06),
        s = .85 + .15 * Math.sin(this.t * 24);
      this.targetAura.draw({
        cx: i.x,
        cy: i.y,
        scaleX: a.x,
        scaleY: a.y,
        texture: e.currentTexture,
        time: this.t,
        power: s,
        alpha: o
      });
      let l = e.depthScale,
        u = (M.cromatico + M.cromaticoSacudida * n) * l,
        d = Math.sin(this.t * 37) * 1.5 * l * n;
      this.ghosts.draw(e.currentTexture, i.x, i.y, a.x, a.y, {
        x: u,
        y: d
      }, .6 * o);
      let f = Math.max(10 * l, (i.y - e.barScreenAnchor.y) * 1.3);
      this.heldGlow.visible = !0, this.heldGlow.position.set(i.x, i.y), this.heldGlow.scale.set(f * 1.8 / N), this.heldGlow.alpha = .5 * o * s;
      let p = this.worldG,
        g = [j.cyan, j.magenta, j.violet];
      for (let e = 0; e < M.orbitas; e++) {
        let t = f * M.orbita * (1 + .12 * e),
          n = t * .28,
          r = e * Math.PI / M.orbitas + this.t * 1.6;
        p.poly(k(i.x, i.y, t, n, r), !0).stroke({
          width: 1.6 * l,
          color: g[e] ?? j.cyan,
          alpha: .75 * o
        });
        let a = A(i.x, i.y, t, n, r, this.t * 9 + e * 2.1);
        p.circle(a.x, a.y, 2.2 * l).fill({
          color: j.core,
          alpha: o
        })
      }
      let _ = this.ctx.fx.camX,
        v = r.bodyRadius * (1.2 + .15 * Math.sin(this.t * 9));
      h(this.floorG, e.pos, v, _, j.magenta, .22 * o), m(this.floorG, e.pos, v, _, {
        width: 2,
        color: j.cyan,
        alpha: .8 * o
      })
    }
    drawImpact(e, t) {
      let r = this.ctx.fx.camX,
        i = this.floorG,
        a = this.regla.impact,
        s = Math.max(0, e - y.parada),
        l = o(c(s / M.anilloGolpe)),
        u = 1 - c(s / .5);
      if (u > 0) {
        let e = this.regla.radio * (.2 + .8 * l);
        h(i, a, e, r, j.magenta, .3 * u * (1 - .6 * l)), m(i, a, e, r, {
          width: 6 * u + .8,
          color: j.core,
          alpha: u
        }), m(i, a, e * .8, r, {
          width: 2.5 * u + .5,
          color: j.cyan,
          alpha: .8 * u
        })
      }
      let d = c(e / M.grietasAbren),
        f = Math.exp(-e / .25),
        p = 1 - c((e - (t - .45)) / .45);
      if (!(p <= 0))
        for (let e of this.cracks) {
          let t = [],
            o = Math.max(2, Math.ceil(e.length * d));
          for (let i = 0; i < o && i < e.length; i++) {
            let o = e[i];
            if (!o) continue;
            let s = n(a.x + o.x, a.z + o.z, r);
            t.push(s.sx, s.sy)
          }
          t.length < 4 || (i.poly(t, !1).stroke({
            width: 2.4,
            color: j.crackCold,
            alpha: .7 * p,
            join: `round`,
            cap: `round`
          }), f > .02 && i.poly(t, !1).stroke({
            width: 1.4 + 1.6 * f,
            color: j.crackHot,
            alpha: f * p,
            join: `round`,
            cap: `round`
          }))
        }
    }
    drawFizzle(e, t) {
      let n = this.ctx.fx.camX,
        r = o(c(e / T));
      m(this.floorG, this.regla.target, this.regla.radio * (1 - .85 * r), n, {
        width: 2,
        color: j.pink,
        alpha: .8 * t
      })
    }
    caster() {
      return this.regla.caster
    }
    headOf(e) {
      let t = e.spriteScreenCenter,
        n = e.barScreenAnchor;
      return {
        x: t.x,
        y: n.y + (t.y - n.y) * .3
      }
    }
    screenOf(e) {
      let t = n(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy,
        scale: t.scale
      }
    }
    burst(e, t, n, r, i = 0) {
      let a = f(),
        o = [j.pink, j.cyan, j.core, j.violet];
      this.ctx.fx.particles.burst(t, () => {
        let t = Math.random() * Math.PI * 2,
          s = (60 + Math.random() * 110) * n * r;
        return {
          texture: a.spark,
          x: e.x + Math.cos(t) * i * r,
          y: e.y + Math.sin(t) * i * r * .5,
          vx: Math.cos(t) * s,
          vy: Math.sin(t) * s * .7,
          drag: 3.2,
          life: .28 + Math.random() * .25,
          scaleFrom: (.22 + Math.random() * .18) * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(o),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8
        }
      })
    }
    streaks(e, t) {
      let n = f(),
        r = e.scale;
      this.ctx.fx.particles.burst(t, () => {
        let t = Math.random() * Math.PI * 2,
          i = (180 + Math.random() * 160) * r;
        return {
          texture: n.streak,
          x: e.x + Math.cos(t) * 14 * r,
          y: e.y - 3 * r + Math.sin(t) * 5 * r,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i * .35,
          drag: 5,
          life: .22 + Math.random() * .12,
          scaleFrom: .35 * r,
          scaleTo: .1 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.core : j.pink,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4
        }
      })
    }
    pebbles(e, t) {
      let i = f(),
        a = this.ctx.fx.camX;
      this.ctx.fx.particles.burst(t, () => {
        let t = Math.random() * Math.PI * 2,
          o = r.bodyRadius * (.4 + 1.3 * Math.random()),
          s = n(e.x + Math.cos(t) * o, e.z + Math.sin(t) * o, a),
          c = s.scale;
        return {
          texture: i.rock,
          x: s.sx,
          y: s.sy,
          vx: (Math.random() - .5) * 14 * c,
          vy: -(45 + Math.random() * 70) * c,
          gravity: -30 * c,
          drag: 1.2,
          life: .45 + Math.random() * .4,
          scaleFrom: (.16 + Math.random() * .16) * c,
          scaleTo: .08 * c,
          alphaFrom: 1,
          alphaTo: 0,
          tint: j.pebble,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 9,
          depthScale: c
        }
      })
    }
    dust(e, t) {
      let n = f(),
        r = e.scale;
      this.ctx.fx.smoke.burst(t, () => {
        let t = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * r;
        return {
          texture: n.puff,
          x: e.x + Math.cos(t) * this.regla.radio * .25 * r,
          y: e.y - 2 * r,
          vx: Math.cos(t) * i,
          vy: -(10 + Math.random() * 26) * r,
          drag: 1.4,
          life: .7 + Math.random() * .5,
          scaleFrom: .25 * r,
          scaleTo: .8 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: j.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2
        }
      })
    }
    trail(e, t) {
      if (Math.random() > t * 40) return;
      let n = e.feetScreenPoint,
        r = e.depthScale,
        i = f();
      this.ctx.fx.smoke.burst(1, () => ({
        texture: i.puff,
        x: n.x,
        y: n.y - 2 * r,
        vx: 0,
        vy: -10 * r,
        drag: 1.5,
        life: .45,
        scaleFrom: .2 * r,
        scaleTo: .45 * r,
        alphaFrom: .45,
        alphaTo: 0,
        tint: j.dust,
        rotation: Math.random() * 6.28
      }))
    }
  };

function I(e, t, n, r, a) {
  let o = new D(e, t, n, g(e, t, r, d(n)));
  return a?.(o), i(e).add(o), !0
}
var L = {
  ...e,
  cast: (e, t, n, r) => I(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e),
    lead: () => b
  },
  cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new F(e, t))),
  indicator: w(`proyectil`, 26, d)
};
export {
  L as
  default
};
