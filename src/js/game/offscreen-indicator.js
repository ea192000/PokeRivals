// Marker at the screen edge for a fighter out of view
import { l as C, s as w } from "/js/engine/filter.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { _o as g } from "/js/rules/regions.js";

var rr = {
  sigue: .45,
  desvanece: .15,
  margen: 4
};

function ir(e, t, n) {
  return t === `quieto` ? Math.max(0, e - n) : rr.sigue
}

function ar(e) {
  return Math.min(1, Math.max(0, e / rr.desvanece))
}

function or(e, t, n = g, r = rr.margen) {
  if (e.x >= 0 && e.x <= n.width) return null;
  let i = e.x < 0 ? -1 : 1,
    a = i < 0 ? r + t.ancho / 2 : n.width - r - t.ancho / 2,
    o = Math.min(n.height - r, Math.max(r + t.alto, e.y));
  return {
    x: Math.round(a),
    y: Math.round(o),
    lado: i
  }
}

var sr = 4;

var cr = .75;

var lr = 2;

var ur = class {
    container = new C;
    marco = new E;
    sprite = new w;
    resta = 0;
    claveMarco = ``;
    constructor() {
      this.container.label = `retrato-entrenador`, this.container.visible = !1, this.container.addChild(this.marco, this.sprite)
    }
    draw(e, t, n, r) {
      if (!e) {
        this.hide();
        return
      }
      let i = e.vista();
      this.resta = ir(this.resta, i.pose, r);
      let a = i.escala * n,
        o = Math.round(i.altura * a) + 8,
        s = Math.round(i.altura * cr * a) + 8,
        c = this.resta > 0 ? or({
          x: t.x + i.pie.x * n,
          y: t.y + i.pie.y * n
        }, {
          ancho: s,
          alto: o
        }) : null;
      c ? (this.dibujarMarco(c, s, o), this.sprite.texture = i.textura, this.sprite.anchor.set(i.ancla.x, i.ancla.y), this.sprite.scale.set(i.mira * a, a), this.sprite.position.set(c.x, c.y - sr), this.container.alpha = ar(this.resta), this.container.visible = !0) : this.container.visible = !1
    }
    hide() {
      this.resta = 0, this.container.visible = !1
    }
    dibujarMarco(e, t, n) {
      let r = Math.round(e.x - t / 2),
        i = e.y - n,
        a = `${r},${i},${t},${n}`;
      if (a === this.claveMarco) return;
      this.claveMarco = a;
      let o = this.marco.clear();
      o.rect(r, i, t, n).fill({
        color: 16777215,
        alpha: .5
      }), o.rect(r + lr, i + lr, t - 4, n - 4).fill({
        color: 725024,
        alpha: .6
      });
      let s = e.lado > 0 ? r + t - lr - 2 : r + lr + 2,
        c = i + Math.round(n * .3);
      for (let t = 0; t < 4; t++) {
        let n = 2 + 4 * t,
          r = s - e.lado * (t + 1) * 2 - (e.lado > 0 ? 0 : 2);
        o.rect(r, c - n / 2, 2, n).fill({
          color: 16777215,
          alpha: .9
        })
      }
    }
  };

export { ur };
