import {
  B as e,
  ja as t
} from "/js/rules/regions.js";
import {
  a as n,
  t as r
} from "/js/game/curves.js";
import {
  s as i
} from "/js/engine/filter.js";
import {
  t as a
} from "/js/game/textures.js";
import {
  i as o
} from "/js/effects/beam-shared.js";
import {
  t as s
} from "/js/effects/superpower-shapes.js";
import {
  t as c
} from "/js/rules/rule-visual.js";
import {
  n as l,
  t as u
} from "/js/effects/rock-art.js";
import {
  i as d,
  n as f,
  r as p
} from "/js/effects/rock-mesh.js";
import {
  b as m,
  d as h,
  i as g,
  n as _
} from "/js/effects/johto-fight.js";
import {
  n as v,
  t as y
} from "/js/effects/self-lunge.js";
var b = {
    escala: 1.7,
    fist: .62,
    adelante: .9,
    arm: .48,
    pieces: 4,
    pieceLife: .6,
    chips: 22,
    gravity: 900
  },
  x = class extends c {
    puno;
    brillo;
    pedazos = [];
    partida = null;
    finEn = null;
    chipAcc = 0;
    constructor(e, t) {
      super(e, t);
      let n = t.caster.container.parent ?? e.fx.world;
      this.puno = this.pieza(new f(p(`roca`, 3 + Math.floor(Math.random() * 40)))), this.brillo = this.pieza(new i(a().glow)), this.brillo.anchor.set(.5), this.brillo.tint = s.hot, this.brillo.visible = !1, n.addChild(this.brillo, this.puno.mesh)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.partir(!0, (e.dano ?? 0) > 0 ? e.a : null) : e.nombre === `fallo` ? this.partir(!1, null) : (e.nombre === `ahogo` || e.nombre === `cae`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      if (!this.partida && (t.fase === `charge` || t.fase === `lunge`)) {
        this.caster.reproject();
        let i = t.fase === `charge` ? r(t.tFase / Math.max(.001, t.perfil.tiempos.carga)) : 1;
        this.dibujarPuno(t.fase === `charge` ? 0 : t.k, n(i, 1.8), +(t.fase === `lunge`)), t.fase === `charge` && this.astillasQueEntran(e, i)
      } else this.partida || (this.puno.hide(), this.brillo.visible = !1);
      let i = this.dibujarPartida(),
        a = this.moverPedazos(e);
      return this.finEn === null && t.fase === `done` && (this.finEn = this.time), this.finEn !== null && !i && !a
    }
    punoEn(e) {
      let n = this.regla,
        r = m(_, n.origen, n.dir, n.alcance, e),
        i = n.radio * b.adelante,
        a = t(r.x + n.dir.x * i, r.z + n.dir.z * i, this.ctx.fx.camX),
        s = o(this.caster) * b.arm * a.scale;
      return {
        x: a.sx,
        piso: a.sy,
        y: a.sy - s,
        s: a.scale
      }
    }
    dibujarPuno(e, t, n, r = 0, i = .35) {
      let a = this.punoEn(e),
        o = this.regla.radio * b.fist * b.escala * a.s * Math.max(.05, t),
        s = this.regla.dir.x >= 0 ? 1 : -1,
        c = d(.6 * s + this.time * .8, -.25 * s + n * .4 * s);
      this.puno.draw({
        floorX: a.x,
        floorY: a.piso,
        unit: o,
        height: a.piso - a.y,
        rot: c,
        clip: !1,
        dust: .5,
        crack: i,
        flash: r
      }), this.puno.mesh.zIndex = this.caster.container.zIndex + .002, this.brillo.visible = !0, this.brillo.position.set(a.x - this.regla.dir.x * o * .6, a.y), this.brillo.scale.set(o * (2.4 + n * .6) / 128), this.brillo.alpha = .5 * t, this.brillo.zIndex = this.puno.mesh.zIndex - 5e-4
    }
    astillasQueEntran(e, t) {
      let n = this.punoEn(0),
        r = b.escala,
        i = l();
      for (this.chipAcc += e * 60; this.chipAcc >= 1;) {
        --this.chipAcc;
        let e = Math.random() * Math.PI * 2,
          o = (16 + Math.random() * 10) * r * n.s,
          s = n.x + Math.cos(e) * o,
          c = n.y + Math.sin(e) * o * .8;
        this.ctx.fx.particles.spawn({
          texture: i[Math.floor(Math.random() * i.length)] ?? a().rock,
          x: s,
          y: c,
          vx: (n.x - s) * 5,
          vy: (n.y - c) * 5,
          drag: 1,
          life: .18,
          scaleFrom: .28 * r * n.s,
          scaleTo: .12 * r * n.s,
          alphaFrom: .2 + .6 * t,
          alphaTo: 1,
          rotation: e,
          rotationSpeed: 8,
          blend: `normal`,
          depthScale: n.s
        })
      }
    }
    partir(e, t) {
      if (this.partida) return;
      this.partida = {
        at: this.time,
        grieta: e ? 1 : .6
      };
      let n = this.punoEn(this.regla.k),
        r = a(),
        i = n.s,
        o = b,
        c = o.escala,
        d = this.anguloEnPantalla();
      for (let t = 0; t < o.pieces; t++) {
        let r = this.pieza(new f(p(`esquirla`, 11 + t * 7 + Math.floor(Math.random() * 20))));
        (this.caster.container.parent ?? this.ctx.fx.world).addChild(r.mesh);
        let a = d + (Math.random() - .5) * (e ? 2.4 : 3.2) + (e ? 0 : Math.PI * .5),
          s = (e ? 150 + Math.random() * 130 : 40 + Math.random() * 50) * i * c * .8;
        this.pedazos.push({
          malla: r,
          x: n.x,
          y: n.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s * .6 - (e ? 190 : 50) * i,
          piso: n.piso + (Math.random() - .3) * 8 * i,
          s: i,
          giro: Math.random() * 6,
          vg: (Math.random() - .5) * 16,
          vida: o.pieceLife * (.8 + Math.random() * .4),
          rebotes: 0
        })
      }
      let m = l();
      for (let t = 0; t < (e ? o.chips : 7); t++) {
        let r = d + (Math.random() - .5) * 3,
          o = (e ? 120 + Math.random() * 220 : 30 + Math.random() * 60) * i * c * .8;
        this.ctx.fx.particles.spawn({
          texture: m[t % m.length] ?? a().rock,
          x: n.x,
          y: n.y,
          vx: Math.cos(r) * o,
          vy: Math.sin(r) * o - 90 * i,
          gravity: 700 * i,
          drag: 1.2,
          life: .35 + Math.random() * .25,
          scaleFrom: (.22 + Math.random() * .2) * c * i,
          scaleTo: .1 * c * i,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: r,
          rotationSpeed: (Math.random() - .5) * 20,
          depthScale: i
        })
      }
      for (let t = 0; t < (e ? 7 : 4); t++) this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: n.x + (Math.random() - .5) * 10 * c * i,
        y: n.y + (Math.random() - .5) * 8 * c * i,
        vx: Math.cos(d) * 50 * c * i + (Math.random() - .5) * 60 * c * i,
        vy: -(10 + Math.random() * 30) * i,
        drag: 2.2,
        life: .45 + Math.random() * .25,
        scaleFrom: .14 * c * i,
        scaleTo: .42 * c * i,
        alphaFrom: .5,
        alphaTo: 0,
        tint: t % 2 ? u.dust : u.dustDark,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: i
      });
      e && (this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .75 * c * i,
        scaleTo: .2 * c * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: s.body,
        blend: `normal`,
        depthScale: i
      }), this.ctx.fx.particles.spawn({
        texture: r.spark,
        x: n.x,
        y: n.y,
        life: .12,
        scaleFrom: .6 * c * i,
        scaleTo: .1 * c * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s.core,
        blend: `add`,
        rotation: d,
        depthScale: i
      }), t?.flashTint(16767408, .1), this.ctx.fx.shake(3.6, .1))
    }
    anguloEnPantalla() {
      let e = this.regla.origen,
        n = this.regla.dir,
        r = t(e.x, e.z, this.ctx.fx.camX),
        i = t(e.x + n.x * 40, e.z + n.z * 40, this.ctx.fx.camX);
      return Math.atan2(i.sy - r.sy, i.sx - r.sx)
    }
    dibujarPartida() {
      let e = this.partida;
      if (!e) return !1;
      let t = this.time - e.at,
        n = .06;
      return t >= n ? (this.puno.hide(), this.brillo.visible = !1, !1) : (this.dibujarPuno(this.regla.k, 1 + t / n * .15, 1, .6 * (1 - t / n), e.grieta), !0)
    }
    moverPedazos(e) {
      let t = b.gravity;
      for (let n = this.pedazos.length - 1; n >= 0; n--) {
        let i = this.pedazos[n];
        if (!i) continue;
        if (i.vida -= e, i.vida <= 0) {
          i.malla.hide(), this.pedazos.splice(n, 1);
          continue
        }
        i.vy += t * i.s * e, i.x += i.vx * e, i.y += i.vy * e, i.giro += i.vg * e, i.y > i.piso && (i.y = i.piso, i.vy = i.rebotes === 0 ? -Math.abs(i.vy) * .35 : 0, i.vx *= .5, i.vg *= .5, i.rebotes += 1);
        let a = this.regla.radio * .24 * b.escala * i.s;
        i.malla.draw({
          floorX: i.x,
          floorY: i.piso,
          unit: a,
          height: i.piso - i.y,
          rot: d(i.giro, i.giro * .7),
          clip: !1,
          alpha: r(i.vida / .18),
          dust: .4,
          crack: .5
        }), i.malla.mesh.zIndex = this.caster.container.zIndex + .003
      }
      return this.pedazos.length > 0
    }
  },
  S = y(_, g, h),
  C = {
    ...e,
    cast: (e, t, n, r) => S.lanzar(e, t, n, r),
    bot: S.bot,
    cast: (e, t, n, r) => S.lanzar(e, t, n, r, t => e.fx.add(new x(e, t))),
    indicator: v(_, g)
  };
export {
  C as
  default
};
