// Wind with leaves and dust (windy arenas)
import { At as $e, Mt as et, Pt as tt } from "/js/game/curves.js";
import { PR_ens_yl as F, PR_ens_vl as P, Vi } from "/js/arenas/common/art-base.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, _o as g, ka as v } from "/js/rules/regions.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { k } from "/js/arenas/common/piece-texture.js";

var Hi = {
    aviso: {
      hojas: 14,
      polvo: 18
    },
    rafaga: {
      hojas: 34,
      polvo: 60
    }
  };

var Ui = {
    hoja: 230,
    polvo: 330
  };

var Wi = {
    color: 14208950,
    alfa: .6
  };

var Gi = {
    hoja: 4.6,
    polvo: 3.2
  };

var Ki = class {
    fx;
    hoja;
    mapa;
    bruma;
    relojPropio = 0;
    hojas = 0;
    polvo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, this.hoja = k(t, `hoja`);
      let i = t.piezas.bruma,
        a = t.texturas.bruma;
      if (i?.x0 !== void 0 && i.zMax !== void 0 && a) {
        let e = Vi(a),
          t = new P(a, [F(i.x0, i.x0 + a.width, i.zMax - a.height, i.zMax)], e.shader);
        n.addChild(t.mesh), this.bruma = {
          malla: t,
          shader: e
        }
      } else this.bruma = null
    }
    update(e, t, n, r) {
      this.relojPropio += t;
      let i = this.mapa.viento ? tt(r ?? this.relojPropio, et(this.mapa)) : null,
        a = i ? $e(i).x : 0;
      if (this.bruma && (this.bruma.shader.avanzar(t, a, i?.fuerza ?? 0), this.bruma.malla.update(e)), !i || i.fase === `calma`) return;
      let o = i.fase === `aviso` ? Hi.aviso : Hi.rafaga,
        s = i.fase === `aviso` ? .4 + .6 * i.progreso : Math.max(.35, i.fuerza);
      for (this.hojas += t * o.hojas * s, this.polvo += t * o.polvo * s; this.hojas >= 1; this.hojas--) this.soltarHoja(i.lado, e, Math.random() < .7 ? 0 : Math.random());
      for (; this.polvo >= 1; this.polvo--) this.soltarPolvo(i.lado, e, Math.random() < .7 ? 0 : Math.random())
    }
    nacer(e, t, n) {
      let r = Math.random() * this.mapa.depth,
        i = v(r),
        a = _(0, r, t);
      return {
        // Born past the visual margin of the canvas too (canvas-scale.js): it comes in from the real edge of the screen
      x: (e >= 0 ? -16 - currentVisualMargin().x : g.width + 16 + currentVisualMargin().x) + e * n * g.width,
        y: a.sy,
        s: i
      }
    }
    soltarHoja(e, t, n) {
      let r = this.nacer(e, t, n);
      this.fx.particles.spawn({
        texture: this.hoja,
        x: r.x,
        y: r.y - (6 + Math.random() * 34) * r.s,
        vx: e * Ui.hoja * (.8 + Math.random() * .4) * r.s,
        vy: (Math.random() - .5) * 30 * r.s,
        life: Gi.hoja,
        scaleFrom: r.s,
        scaleTo: r.s,
        alphaFrom: 1,
        alphaTo: 1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - .5) * 12,
        depthScale: r.s
      })
    }
    soltarPolvo(e, t, n) {
      let r = this.nacer(e, t, n);
      this.fx.particles.spawn({
        texture: T().streak,
        x: r.x,
        y: r.y - Math.random() * 10 * r.s,
        vx: e * Ui.polvo * (.85 + Math.random() * .3) * r.s,
        life: Gi.polvo,
        scaleFrom: .22 * r.s,
        scaleTo: .3 * r.s,
        alphaFrom: Wi.alfa,
        alphaTo: 0,
        tint: Wi.color,
        stretch: 2.4,
        faceVelocity: !0,
        depthScale: r.s
      })
    }
  };

export { Ki };
