import {
  ht as e,
  ja as t
} from "/js/rules/regions.js";
import {
  o as n
} from "/js/game/curves.js";
import {
  t as r
} from "/js/game/visual-random.js";
import {
  a as i,
  c as a,
  l as o,
  o as s,
  s as c,
  t as l
} from "/js/game/toxic-fx.js";
import {
  t as u
} from "/js/effects/body-shot.js";
import {
  n as d,
  o as f
} from "/js/effects/shot-particles.js";
import {
  n as p,
  s as m
} from "/js/effects/basics.js";
import {
  a as h,
  c as g,
  n as _,
  t as v
} from "/js/effects/sludge-shapes.js";
import {
  t as y
} from "/js/effects/sludge-trail.js";
var b = {
    cuerpo: 10,
    estela: .16,
    corona: 15,
    gasPorSegundo: 26,
    gotasPorSegundo: 14
  },
  x = class extends u {
    cola = v;
    glob = this.pieza(new g(!1));
    estela = this.pieza(new y);
    semilla = Math.random() * 50;
    coronaAtras = this.pieza(new h(!1, this.semilla));
    coronaFrente = this.pieza(new h(!0, this.semilla));
    luz = this.pieza(d(l.glow, !1));
    muestras = [];
    acc = {
      gas: 0,
      gota: 0
    };
    golpe = null;
    constructor(e, t) {
      super(e, t), e.fx.behind.addChild(this.coronaAtras.mesh), e.fx.world.addChild(this.luz, this.estela.mesh, this.coronaFrente.mesh, this.glob.mesh)
    }
    enCarga(e, t, i) {
      let a = b.cuerpo * e.s * n(t);
      for (this.glob.draw({
          x: e.x,
          y: e.y,
          radius: a,
          time: this.time,
          dirX: 1,
          dirY: 0,
          stretch: 1,
          bubble: 1,
          alpha: 1
        }), f(this.luz, e.x, e.y, a * 2.2, .3 * t), this.acc.gas += i * 40; this.acc.gas >= 1;) {
        --this.acc.gas;
        let t = r(0, Math.PI * 2),
          n = r(22, 34) * e.s;
        o(this.ctx.fx, {
          x: e.x + Math.cos(t) * n,
          y: e.y + Math.sin(t) * n * .7,
          vx: -Math.cos(t) * n * 4,
          vy: -Math.sin(t) * n * 2.8,
          from: .22 * e.s,
          to: .07 * e.s,
          life: .22,
          alpha: .55,
          depth: e.s,
          drag: .5,
          front: !0,
          tint: l.light
        })
      }
    }
    enVuelo(e, t) {
      let n = b.cuerpo * e.s;
      for (this.glob.draw({
          x: e.x,
          y: e.y,
          radius: n,
          time: this.time,
          dirX: e.ax,
          dirY: e.ay,
          stretch: 1.22,
          bubble: .9,
          alpha: 1
        }), f(this.luz, e.x, e.y, n * 2.2, .35), this.muestras.unshift({
          t: this.time,
          x: e.x,
          y: e.y,
          s: e.s
        }); this.muestras.length > 2 && (this.muestras[this.muestras.length - 1]?.t ?? this.time) < this.time - b.estela;) this.muestras.pop();
      this.dibujarEstela(1);
      let a = this.ctx.fx;
      for (this.acc.gas += t * b.gasPorSegundo; this.acc.gas >= 1;) --this.acc.gas, o(a, {
        x: e.x - e.ax * n * 1.4 + r(-5, 5) * e.s,
        y: e.y - e.ay * n * 1.4 + r(-5, 5) * e.s,
        vx: -e.ax * 25 * e.s,
        vy: -e.ay * 25 * e.s - 14 * e.s,
        from: .16 * e.s,
        to: r(.35, .6) * e.s,
        life: r(.5, .8),
        alpha: .45,
        depth: e.s,
        drag: 1.8,
        front: Math.random() < .4
      });
      for (this.acc.gota += t * b.gotasPorSegundo; this.acc.gota >= 1;) --this.acc.gota, s(a, e.x - e.ax * n * .6, e.y + n * .5, e.s, {
        count: 1,
        angle: Math.PI / 2,
        spread: .8,
        speedMin: 10,
        speedMax: 40,
        sizeMin: .12,
        sizeMax: .22,
        life: .45,
        stretch: 1.8
      }), Math.random() < .4 && i(a, e.x, e.y, e.s, 1, n / e.s, .22)
    }
    alGolpear(e) {
      this.golpe = e, this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(11685375, .2)
    }
    alDisipar(e) {
      this.golpe = e, this.reventar(e, .6)
    }
    esconder() {
      this.glob.hide(), this.estela.hide(), this.luz.visible = !1
    }
    despues(e, n) {
      let r = this.golpe;
      if (!r) return;
      if (n > v) {
        this.coronaAtras.hide(), this.coronaFrente.hide();
        return
      }
      let i = _(n),
        a = this.ctx.fx.camX,
        o = this.pisoDelGolpe(r),
        s = t(o.x, o.z, a),
        c = t(o.x, o.z + b.corona, a),
        l = t(o.x, o.z - b.corona, a),
        u = b.corona * 1.6 * s.scale,
        d = {
          x: s.sx,
          y: s.sy,
          rx: b.corona * s.scale,
          ry: Math.max(2, (l.sy - c.sy) / 2),
          h: u * i.alto,
          hMax: u,
          rotura: i.rotura,
          time: this.time,
          alpha: i.alpha
        };
      this.coronaAtras.draw(d), this.coronaFrente.draw(d)
    }
    pisoDelGolpe(e) {
      return e.blanco ? e.blanco.pos : e.en
    }
    dibujarEstela(e) {
      let t = this.muestras.length,
        n = this.muestras.map((e, n) => ({
          x: e.x,
          y: e.y,
          hw: b.cuerpo * .95 * e.s * (1 - .6 * n / Math.max(1, t - 1))
        }));
      this.estela.draw(n, this.time, e)
    }
    reventar(e, n) {
      let o = this.ctx.fx;
      s(o, e.x, e.y, e.s, {
        count: Math.round(16 * n),
        angle: e.ang + Math.PI,
        spread: 3.2,
        speedMin: 60,
        speedMax: 210,
        sizeMin: .18,
        sizeMax: .4,
        lift: 90,
        life: .6,
        stretch: 2
      }), i(o, e.x, e.y, e.s, Math.round(8 * n), 14, .3);
      let l = this.pisoDelGolpe(e),
        u = t(l.x, l.z, o.camX);
      c(o, {
        x: u.sx,
        y: u.sy,
        radius: 30 * n * u.scale,
        depth: u.scale,
        count: Math.round(10 * n),
        life: 1.1,
        alpha: .5
      });
      for (let t = 0; t < 3; t++) a(o, {
        x: e.x + r(-10, 10) * e.s,
        y: e.y + r(-8, 8) * e.s,
        tamano: .5 * e.s,
        vida: r(.5, .8),
        alfa: .25,
        profundidad: e.s,
        vy: -20 * e.s
      })
    }
  },
  S = {
    ...e,
    ...m,
    ...p(x)
  };
export {
  S as
  default
};
