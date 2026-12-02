import {
  tt as e
} from "/js/rules/regions.js";
import {
  n as t,
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  n as a,
  t as o
} from "/js/game/visual-random.js";
import {
  t as s
} from "/js/effects/body-shot.js";
import {
  a as c,
  i as l,
  n as u,
  o as d,
  t as f
} from "/js/effects/shot-particles.js";
import {
  n as p,
  s as m
} from "/js/effects/basics.js";
import {
  t as h
} from "/js/effects/energy-orb.js";
import {
  n as g
} from "/js/effects/fire-blast-art.js";
import {
  t as _
} from "/js/effects/fire-burst.js";
var v = {
    nucleo: 16773312,
    cuerpo: 16742938,
    halo: 12595354,
    lengua: 16734736,
    luz: 16765024,
    fatuo: 10111231,
    fatuoFrio: 5941503,
    luzFatuo: 15784191,
    ojo: 14713087,
    humo: 2756138,
    resplandor: 16747066,
    chispas: [16765024, 16751146, 16759028, 16777215]
  },
  y = {
    segmentos: 16,
    cabeza: 20,
    achica: .045,
    paso: .02,
    amplitud: 16,
    velocidad: 13,
    desfase: .55,
    fatuos: 7,
    orbita: 1.7,
    giro: 9,
    enrosca: .3,
    vuelta: 34,
    erupcion: .6,
    circulo: 150,
    radioCirculo: 42
  },
  b = class extends s {
    cola = y.enrosca + y.erupcion + .1;
    cabeza = this.pieza(new g);
    cuerpo;
    estallido = this.pieza(new _);
    resplandor = this.pieza(u(v.resplandor, !0));
    ojos;
    fatuos;
    huellas = [];
    ultimos = [];
    acc = {
      llama: 0,
      fatuo: 0,
      columna: 0
    };
    final = null;
    constructor(e, t) {
      super(e, t);
      let n = {
        core: v.nucleo,
        body: v.cuerpo,
        halo: v.halo,
        veins: .55
      };
      this.cuerpo = Array.from({
        length: y.segmentos
      }, () => this.pieza(new h(n))), this.ojos = [this.pieza(u(v.ojo, !1)), this.pieza(u(v.ojo, !1))], this.fatuos = Array.from({
        length: y.fatuos
      }, (e, t) => ({
        cuerpo: this.pieza(u(t % 3 == 2 ? v.fatuoFrio : v.fatuo, !0)),
        luz: this.pieza(u(v.luzFatuo, !1))
      })), e.fx.world.addChild(this.resplandor);
      for (let t = this.cuerpo.length - 1; t >= 0; t--) e.fx.world.addChild(this.cuerpo[t].mesh);
      e.fx.world.addChild(this.cabeza.mesh, ...this.ojos, ...this.fatuos.flatMap(e => [e.cuerpo, e.luz]), this.estallido.mesh)
    }
    enCarga(e, t, r) {
      this.dibujarCabeza(e, y.cabeza * e.s * (.4 + .6 * n(t)), .5 + .5 * t, .2), d(this.resplandor, e.x, e.y, 60 * e.s * t, .45 * t);
      let i = this.caster.feetScreenPoint,
        s = this.caster.depthScale;
      for (this.acc.llama += r * y.circulo * t; this.acc.llama >= 1;) {
        --this.acc.llama;
        let e = o(0, Math.PI * 2),
          t = y.radioCirculo * s * o(.85, 1.1),
          n = o(0, 1) < .3;
        c(this.ctx.fx, i.x + Math.cos(e) * t, i.y + Math.sin(e) * t * .4, s, {
          tinte: a(n ? [v.fatuo, v.fatuoFrio] : [v.lengua, v.cuerpo]),
          luz: n ? v.luzFatuo : v.luz,
          tam: n ? .22 : .32,
          vida: .45,
          sube: 1.8
        })
      }
      this.dibujarFatuos([{
        x: e.x,
        y: e.y,
        r: y.cabeza * e.s * t
      }], t)
    }
    enVuelo(e, t) {
      this.huellas.unshift({
        ...e,
        t: this.time
      });
      let n = y.paso * y.segmentos + .05;
      for (; this.huellas.length > 2 && (this.huellas[this.huellas.length - 1]?.t ?? this.time) < this.time - n;) this.huellas.pop();
      this.ultimos = [];
      for (let e = 0; e < y.segmentos; e++) {
        let t = this.huellaA(this.time - (e + 1) * y.paso);
        if (!t) break;
        let n = y.amplitud * t.s * Math.min(1, .3 + e * .14),
          r = Math.sin(this.time * y.velocidad - (e + 1) * y.desfase) * n,
          i = y.cabeza * t.s * .85 * (1 - e * y.achica),
          a = t.x + t.nx * r,
          o = t.y + t.ny * r;
        this.dibujarSegmento(e, a, o, i, t, 1), this.ultimos.push({
          x: a,
          y: o,
          r: i
        })
      }
      for (let e of this.cuerpo.slice(this.ultimos.length)) e.mesh.visible = !1;
      let r = Math.sin(this.time * y.velocidad) * y.amplitud * .2 * e.s,
        i = {
          ...e,
          x: e.x + e.nx * r,
          y: e.y + e.ny * r
        };
      this.dibujarCabeza(i, y.cabeza * e.s, 1, 1), d(this.resplandor, i.x, i.y, 80 * e.s * (.9 + .1 * Math.sin(this.time * 20)), .55), this.dibujarFatuos([{
        x: i.x,
        y: i.y,
        r: y.cabeza * e.s
      }, ...this.ultimos], 1), this.soltarLlamas(t, e.s)
    }
    alGolpear(e) {
      this.final = {
        f: e,
        fuerza: 1,
        erupto: !1
      }, this.morder(e, 1), e.blanco && e.dano && e.blanco.flashTint(v.cuerpo, .4)
    }
    alDisipar(e) {
      this.final = {
        f: e,
        fuerza: .5,
        erupto: !0
      }, this.morder(e, .5), this.erupcion(e, .5)
    }
    esconder() {
      for (let e of this.cuerpo) e.mesh.visible = !1;
      this.cabeza.mesh.visible = !1;
      for (let e of this.ojos) e.visible = !1;
      for (let e of this.fatuos) e.cuerpo.visible = !1, e.luz.visible = !1;
      this.resplandor.visible = !1, this.estallido.hide()
    }
    despues(e, t) {
      let n = this.final;
      if (!n) return;
      let {
        f: i
      } = n;
      n.fuerza >= 1 && this.enroscar(i, t), !n.erupto && t >= y.enrosca && (n.erupto = !0, this.erupcion(i, 1));
      let a = n.fuerza >= 1 ? y.enrosca : 0,
        o = r((t - a) / y.erupcion);
      t < a || (this.estallido.draw(i.x, i.y - 10 * i.s, 64 * i.s * n.fuerza, o, 1), d(this.resplandor, i.x, i.y - 16 * i.s, 120 * i.s * n.fuerza * (1 - .5 * o), .65 * (1 - o)), n.fuerza >= 1 && o < .8 && this.columna(i, e, 1 - o))
    }
    enroscar(e, i) {
      let a = t(r(i / y.enrosca)),
        o = [];
      this.ultimos.forEach((t, s) => {
        let c = n(r((i - s * .008) / (y.enrosca * .55))),
          l = i * 16 + s * .62,
          u = y.vuelta * e.s * (1 - .55 * a),
          d = e.x + Math.cos(l) * u,
          f = e.y - (6 + s * 2.6) * e.s + Math.sin(l) * u * .4,
          p = t.x + (d - t.x) * c,
          m = t.y + (f - t.y) * c,
          h = t.r * (1 - .3 * a),
          g = +(i < y.enrosca);
        this.dibujarSegmento(s, p, m, h, e, g), o.push({
          x: p,
          y: m,
          r: h
        })
      }), this.dibujarFatuos(i < y.enrosca ? o : [], 1)
    }
    huellaA(e) {
      let t = this.huellas;
      for (let n = 0; n < t.length - 1; n++) {
        let r = t[n],
          i = t[n + 1];
        if (i.t <= e) {
          let t = r.t > i.t ? (e - i.t) / (r.t - i.t) : 0;
          return {
            ...r,
            x: i.x + (r.x - i.x) * t,
            y: i.y + (r.y - i.y) * t,
            s: i.s + (r.s - i.s) * t,
            t: e
          }
        }
      }
      return e >= (t[0]?.t ?? 1 / 0) ? t[0] ?? null : null
    }
    dibujarCabeza(e, t, n, r) {
      this.cabeza.draw({
        x: e.x,
        y: e.y,
        radius: t,
        dirX: e.ax,
        dirY: e.ay,
        acorte: e.acorte,
        power: n,
        tail: r,
        swell: 1,
        time: this.time,
        alpha: 1
      });
      let i = .85 + .15 * Math.sin(this.time * 16);
      this.ojos.forEach((r, a) => {
        let o = a ? 1 : -1,
          s = e.x + e.ax * t * .35 + e.nx * o * t * .32,
          c = e.y + e.ay * t * .35 + e.ny * o * t * .32 - t * .2;
        d(r, s, c, t * .22 * i, n), r.scale.set(t * .3 / 64, t * .14 / 64), r.rotation = Math.atan2(e.ay, e.ax) + o * .4
      })
    }
    dibujarSegmento(e, t, n, r, i, a) {
      this.cuerpo[e]?.draw({
        x: t,
        y: n,
        radius: r,
        power: a,
        trail: .8,
        backX: -i.ax,
        backY: -i.ay,
        burst: 0,
        stretch: .4,
        squash: 1,
        time: this.time + e * .7
      })
    }
    dibujarFatuos(e, t) {
      let n = this.fatuos.length;
      this.fatuos.forEach((r, i) => {
        let a = e[Math.min(e.length - 1, Math.round(i / n * (e.length - 1)))];
        if (!a || t <= .01) {
          r.cuerpo.visible = !1, r.luz.visible = !1;
          return
        }
        let s = this.time * y.giro + i * Math.PI * 2 / n,
          l = Math.max(8, a.r * y.orbita),
          u = a.x + Math.cos(s) * l,
          f = a.y + Math.sin(s) * l * .45 - a.r * .2,
          p = .85 + .15 * Math.sin(this.time * 22 + i),
          m = Math.max(5, a.r * .42) * p;
        d(r.cuerpo, u, f, m, .85 * t), r.cuerpo.scale.set(m / 64, m * 1.6 / 64), d(r.luz, u, f + m * .2, m * .45, .9 * t), o(0, 1) < .5 && c(this.ctx.fx, u, f, Math.max(.6, a.r / y.cabeza), {
          tinte: i % 3 == 2 ? v.fatuoFrio : v.fatuo,
          luz: v.luzFatuo,
          tam: .14,
          vida: .3,
          sube: 1.2
        })
      })
    }
    soltarLlamas(e, t) {
      let n = this.ctx.fx;
      for (this.acc.llama += e * 220; this.acc.llama >= 1 && this.ultimos.length > 0;) {
        --this.acc.llama;
        let e = a(this.ultimos);
        c(n, e.x + o(-.4, .4) * e.r, e.y - e.r * .4, t, {
          tinte: a([v.lengua, v.cuerpo, v.luz]),
          luz: v.nucleo,
          tam: .34 * (e.r / (y.cabeza * t)),
          vida: .4,
          sube: 1.4
        })
      }
      for (this.acc.fatuo += e * 30; this.acc.fatuo >= 1 && this.ultimos.length > 0;) {
        --this.acc.fatuo;
        let e = a(this.ultimos);
        l(n, e.x, e.y, t, {
          n: 1,
          tinte: v.humo,
          alfa: .4,
          tam: .5,
          vel: 20,
          vida: .6
        }), this.chispas(e.x, e.y, t, 2, 120)
      }
    }
    morder(e, t) {
      f(this.ctx.fx, e.x, e.y, e.s, {
        tinte: v.luz,
        desde: .1,
        hasta: .9 * t,
        vida: .24,
        alfa: .8
      }), this.chispas(e.x, e.y, e.s, Math.round(14 * t), 220), this.ctx.fx.shake(3 * t, .12)
    }
    erupcion(e, t) {
      let n = this.ctx.fx;
      f(n, e.x, e.y, e.s, {
        tinte: v.halo,
        desde: .3,
        hasta: 2.2 * t,
        vida: .45,
        alfa: .85,
        normal: !0,
        aplasta: .45
      }), f(n, e.x, e.y - 10 * e.s, e.s, {
        tinte: v.luz,
        desde: .2,
        hasta: 1.6 * t,
        vida: .32,
        alfa: .9
      });
      for (let r = 0; r < 26 * t; r++) {
        let i = r / (26 * t) * Math.PI * 2,
          o = 44 * e.s * t;
        c(n, e.x + Math.cos(i) * o, e.y + Math.sin(i) * o * .4, e.s, {
          tinte: a([v.lengua, v.cuerpo]),
          luz: v.luz,
          tam: .36,
          vida: .6,
          sube: 1.6
        })
      }
      for (let r = 0; r < 40 * t; r++) c(n, e.x + o(-16, 16) * e.s, e.y + o(-6, 8) * e.s, e.s, {
        tinte: a([v.lengua, v.cuerpo, v.luz]),
        luz: v.nucleo,
        tam: .42,
        vida: .7,
        sube: 3.2
      });
      for (let r = 0; r < 18 * t; r++) c(n, e.x, e.y - 14 * e.s, e.s, {
        tinte: a([v.fatuo, v.fatuoFrio]),
        luz: v.luzFatuo,
        tam: .26,
        vida: .75,
        abre: 220,
        sube: 1.6
      });
      this.chispas(e.x, e.y - 10 * e.s, e.s, Math.round(30 * t), 320), l(n, e.x, e.y, e.s, {
        n: Math.round(10 * t),
        tinte: v.humo,
        alfa: .55,
        tam: 1,
        vel: 90,
        vida: .9
      }), n.shake(8 * t, .28), t >= 1 && n.flash(16756848, .14, .14)
    }
    columna(e, t, n) {
      for (this.acc.columna += t * 160 * n; this.acc.columna >= 1;) {
        --this.acc.columna;
        let t = o(0, 1) < .22;
        c(this.ctx.fx, e.x + o(-14, 14) * e.s, e.y - o(0, 20) * e.s, e.s, {
          tinte: a(t ? [v.fatuo, v.fatuoFrio] : [v.lengua, v.cuerpo, v.luz]),
          luz: t ? v.luzFatuo : v.nucleo,
          tam: t ? .24 : .4,
          vida: .6,
          sube: 3.6
        })
      }
    }
    chispas(e, t, n, r, s) {
      let c = i();
      for (let i = 0; i < r; i++) {
        let r = o(0, Math.PI * 2),
          i = o(.35, 1) * s * n;
        this.ctx.fx.particles.spawn({
          texture: c.spark,
          x: e,
          y: t,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * n,
          drag: 2.5,
          life: o(.3, .6),
          scaleFrom: .14 * n,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(v.chispas),
          blend: `add`,
          rotationSpeed: o(-8, 8),
          depthScale: n
        })
      }
    }
  },
  x = {
    ...e,
    ...m,
    ...p(b)
  };
export {
  x as
  default
};
