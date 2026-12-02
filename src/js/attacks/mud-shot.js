import {
  ja as e,
  rt as t
} from "/js/rules/regions.js";
import {
  a as n
} from "/js/game/curves.js";
import {
  n as r
} from "/js/engine/canvas-renderer.js";
import {
  t as i
} from "/js/game/floor-shapes.js";
import {
  t as a
} from "/js/game/visual-random.js";
import {
  t as o
} from "/js/effects/body-shot.js";
import {
  i as s,
  r as c
} from "/js/effects/shot-particles.js";
import {
  n as l,
  s as u
} from "/js/effects/basics.js";
import {
  a as d,
  c as f,
  n as p,
  o as m,
  t as h
} from "/js/effects/sludge-shapes.js";
var g = {
    hondo: 3810322,
    medio: 7029795,
    claro: 10120254,
    mancha: 4861462,
    polvo: 9071176
  },
  _ = [g.hondo, g.medio, g.claro, g.medio],
  v = {
    cuerpo: 14,
    cadaMancha: .045,
    radioMancha: [2.5, 5],
    secado: 1.1,
    corona: 17
  },
  y = class extends o {
    cola = v.secado + .2;
    bola = this.pieza(new f(!1, Math.random() * 50, m));
    semilla = Math.random() * 50;
    coronaAtras = this.pieza(new d(!1, this.semilla, m));
    coronaFrente = this.pieza(new d(!0, this.semilla, m));
    piso = this.pieza(new r);
    manchas = [];
    proxMancha = 0;
    acc = 0;
    golpe = null;
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.piso), e.fx.behind.addChild(this.coronaAtras.mesh), e.fx.world.addChild(this.coronaFrente.mesh, this.bola.mesh)
    }
    enCarga(e, t) {
      let r = v.cuerpo * e.s * n(t, 1.6);
      this.bola.draw({
        x: e.x,
        y: e.y,
        radius: r,
        time: this.time,
        dirX: 0,
        dirY: 1,
        stretch: 1 + .15 * (1 - t),
        bubble: .4,
        alpha: 1
      }), Math.random() < .3 && c(this.ctx.fx, e.x, e.y + r * .6, e.s, {
        n: 1,
        ang: Math.PI / 2,
        abre: .5,
        vel: [5, 20],
        tam: .04,
        tintes: _,
        vida: .3
      }), this.dibujarPiso()
    }
    enVuelo(e, t) {
      let n = v.cuerpo * e.s,
        r = Math.sin(this.time * 17),
        i = e.y + Math.sin(this.time * 9) * 1.5 * e.s;
      this.bola.draw({
        x: e.x,
        y: i,
        radius: n * (1 + .05 * r),
        time: this.time,
        dirX: e.ax,
        dirY: e.ay,
        stretch: 1.12 + .1 * r,
        bubble: .35,
        alpha: 1
      });
      let o = this.ctx.fx;
      for (this.acc += t * 22; this.acc >= 1;) --this.acc, c(o, e.x - e.ax * n * .7, i + a(-.4, .6) * n, e.s, {
        n: 1,
        ang: e.ang + Math.PI,
        abre: 1.1,
        vel: [20, 80],
        tam: a(.04, .08),
        tintes: _,
        vida: .4
      });
      if (this.time >= this.proxMancha) {
        this.proxMancha = this.time + v.cadaMancha;
        let e = this.regla.info.pos;
        this.manchas.push({
          en: {
            x: e.x - this.regla.dir.x * 6 + a(-4, 4),
            z: e.z - this.regla.dir.z * 6 + a(-4, 4)
          },
          r: a(...v.radioMancha),
          t: this.time
        })
      }
      this.dibujarPiso()
    }
    alGolpear(e) {
      this.golpe = e, this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(g.medio, .25)
    }
    alDisipar(e) {
      this.golpe = e, this.reventar(e, .6)
    }
    esconder() {
      this.bola.hide()
    }
    despues(t, n) {
      this.dibujarPiso();
      let r = this.golpe;
      if (!r || n > h) {
        this.coronaAtras.hide(), this.coronaFrente.hide();
        return
      }
      let i = p(n * 1.2),
        a = this.ctx.fx.camX,
        o = e(r.en.x, r.en.z, a),
        s = e(r.en.x, r.en.z + v.corona, a),
        c = e(r.en.x, r.en.z - v.corona, a),
        l = v.corona * 1.25 * o.scale,
        u = {
          x: o.sx,
          y: o.sy,
          rx: v.corona * o.scale,
          ry: Math.max(2, (c.sy - s.sy) / 2),
          h: l * i.alto,
          hMax: l,
          rotura: i.rotura,
          time: this.time,
          alpha: i.alpha
        };
      this.coronaAtras.draw(u), this.coronaFrente.draw(u)
    }
    dibujarPiso() {
      let e = this.piso;
      e.clear();
      let t = this.ctx.fx.camX;
      for (let n of this.manchas) {
        let r = (this.time - n.t) / v.secado;
        if (r >= 1) continue;
        let a = Math.min(1, (this.time - n.t) / .08);
        i(e, n.en, n.r * (.5 + .5 * a), t, g.mancha, .55 * (1 - r * r)), i(e, n.en, n.r * .55 * a, t, g.hondo, .4 * (1 - r))
      }
    }
    reventar(e, t) {
      let n = this.ctx.fx;
      c(n, e.x, e.y, e.s, {
        n: Math.round(18 * t),
        ang: e.ang + Math.PI,
        abre: 2.2,
        vel: [70, 240],
        tam: .09,
        tintes: _,
        vida: .6
      }), c(n, e.x, e.y, e.s, {
        n: Math.round(8 * t),
        ang: -Math.PI / 2,
        abre: 1,
        vel: [60, 160],
        tam: .14,
        tintes: [g.hondo, g.medio],
        vida: .55
      }), s(n, e.x, e.y + 6 * e.s, e.s, {
        n: Math.round(6 * t),
        tinte: g.polvo,
        alfa: .45,
        tam: .5,
        vel: 50,
        vida: .6
      });
      let r = this.time;
      for (let n = 0; n < 6; n++) {
        let n = a(0, Math.PI * 2),
          i = a(0, v.corona * .9 * t);
        this.manchas.push({
          en: {
            x: e.en.x + Math.cos(n) * i,
            z: e.en.z + Math.sin(n) * i
          },
          r: a(4, 9) * t,
          t: r
        })
      }
    }
  },
  b = {
    ...t,
    ...u,
    ...l(y)
  };
export {
  b as
  default
};
