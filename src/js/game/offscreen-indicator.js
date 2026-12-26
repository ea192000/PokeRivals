// Marker at the screen edge for a fighter out of view
import { l as C, s as w } from "/js/engine/filter.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { _o as g } from "/js/rules/regions.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";

var rr = {
  sigue: .45,
  desvanece: .15,
  margen: 4,
  // Room for the blocks of the corners, which would cover it: the HP bars (one or two) above, the moves below
  arriba: 170,
  abajo: 70
};

function ir(e, t, n) {
  return t === `quieto` ? Math.max(0, e - n) : rr.sigue
}

function ar(e) {
  return Math.min(1, Math.max(0, e / rr.desvanece))
}

// e: the feet on the screen; alto: how tall it is seen there (with the camera closer it may also be above or below).
// The screen is the game area and the visual margin around it
function or(e, t, alto, n = g, r = rr.margen) {
  let m = currentVisualMargin(),
    i = e.x < n.width / 2 ? -1 : 1,
    a = i < 0 ? r - m.x + t.ancho / 2 : n.width + m.x - r - t.ancho / 2,
    o = Math.min(n.height + m.y - rr.abajo, Math.max(rr.arriba - m.y + t.alto, e.y));
  return {
    x: Math.round(a),
    y: Math.round(o),
    lado: i,
    fuera: e.x < -m.x || e.x > n.width + m.x || e.y < alto / 2 - m.y || e.y > n.height + m.y + alto / 2
  }
}

// The portraits of all the trainers. At each edge they keep the order of their trainers and never overlap: the one below
// stops under the other. A trainer without a portrait keeps its place too, so the others do not jump when it gets one
function drawPortraits(portraits, trainerOf, base, zoom, dt) {
  let boxes = portraits.map(e => e.inset.measure(trainerOf(e.id), base, zoom, dt)).filter(Boolean);
  for (let side of [-1, 1]) {
    let column = boxes.filter(e => e.lado === side).sort((e, t) => e.pies - t.pies),
      bottom = Math.round(g.height + currentVisualMargin().y - rr.abajo);
    column.forEach((e, t) => t && (e.y = Math.max(e.y, column[t - 1].y + rr.margen + e.alto)));
    for (let e of column.reverse()) e.y = Math.min(e.y, bottom), bottom = e.y - e.alto - rr.margen
  }
  for (let e of boxes) e.inset.draw(e)
}

var sr = 4;

var cr = .75;

var lr = 2;

var ur = class {
    container = new C;
    marco = new E;
    sprite = new w;
    resta = 0;
    // Where it is drawn now, null if it is not seen: what its trainer says goes next to it (trainer-speech.js)
    box = null;
    claveMarco = ``;
    constructor() {
      this.container.label = `retrato-entrenador`, this.container.visible = !1, this.container.addChild(this.marco, this.sprite)
    }
    // Its place at the edge, alone there; null without a trainer
    measure(e, t, n, r) {
      if (!e) {
        this.hide();
        return null
      }
      let i = e.vista();
      this.resta = i.speaking ? rr.sigue : ir(this.resta, i.pose, r);
      // The portrait keeps its size at any camera distance (n: its zoom)
      let a = i.escala,
        alto = Math.round(i.altura * a) + 8,
        ancho = Math.round(i.altura * cr * a) + 8,
        pies = t.y + i.pie.y * n;
      return {
        ...or({
          x: t.x + i.pie.x * n,
          y: pies
        }, {
          ancho,
          alto
        }, i.altura * a * n),
        ancho,
        alto,
        pies,
        vista: i,
        inset: this
      }
    }
    draw(e) {
      let {
        vista: t
      } = e;
      this.container.visible = e.fuera && this.resta > 0, this.box = this.container.visible ? e : null, this.container.visible && (this.dibujarMarco(e, e.ancho, e.alto), this.sprite.texture = t.textura, this.sprite.anchor.set(t.ancla.x, t.ancla.y), this.sprite.scale.set(t.mira * t.escala, t.escala), this.sprite.position.set(e.x, e.y - sr), this.container.alpha = ar(this.resta))
    }
    hide() {
      this.resta = 0, this.box = null, this.container.visible = !1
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

export { drawPortraits, ur };
