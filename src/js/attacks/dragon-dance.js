import {
  e1_drag as reglas
} from "/js/rules/regions.js";
import {
  w as subida
} from "/js/rules/rules.js";
import {
  n as armar
} from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import "/js/rules/regions.js";
import {
  l as avance
} from "/js/game/curves.js";
import {
  s as Sprite
} from "/js/engine/filter.js";
import {
  w as Textura
} from "/js/engine/canvas-pool.js";

// The pieces are drawn in white and gray with a dark outline: the tint gives each dragon its color
var BORDE = `#262626`;

function lienzo(ancho, alto, dibujar) {
  let e = document.createElement(`canvas`);
  e.width = ancho, e.height = alto;
  let t = e.getContext(`2d`);
  t.lineJoin = `round`, t.lineCap = `round`, dibujar(t);
  return Textura.from(e)
}

// Head in profile facing right: horns, long snout, jaw, eye and whisker
function texturaCabeza() {
  return texturaCabeza.lista ??= lienzo(64, 44, t => {
    t.strokeStyle = BORDE, t.lineWidth = 2.4;
    for (let [x, y, cx, cy, fx, fy] of [
        [24, 14, 14, 4, 2, 6],
        [30, 13, 22, 2, 12, 1]
      ]) t.beginPath(), t.moveTo(x, y), t.quadraticCurveTo(cx, cy, fx, fy), t.lineWidth = 5, t.strokeStyle = BORDE, t.stroke(), t.lineWidth = 2.6, t.strokeStyle = `#e8e8e8`, t.stroke();
    t.strokeStyle = BORDE, t.lineWidth = 2.4, t.fillStyle = `#d0d0d0`;
    for (let [x, y] of [
        [12, 22],
        [8, 28],
        [12, 33]
      ]) t.beginPath(), t.moveTo(x + 8, y - 4), t.lineTo(x - 6, y), t.lineTo(x + 8, y + 4), t.closePath(), t.fill(), t.stroke();
    t.fillStyle = `#fff`, t.beginPath(), t.moveTo(14, 24), t.quadraticCurveTo(20, 10, 36, 12), t.lineTo(54, 17), t.quadraticCurveTo(62, 19, 59, 24), t.lineTo(40, 25), t.lineTo(55, 30), t.quadraticCurveTo(42, 37, 24, 34), t.quadraticCurveTo(12, 31, 14, 24), t.closePath(), t.fill(), t.stroke();
    t.fillStyle = `#d6d6d6`, t.beginPath(), t.moveTo(40, 25), t.lineTo(55, 30), t.quadraticCurveTo(42, 37, 26, 33), t.closePath(), t.fill();
    t.lineWidth = 1.8, t.beginPath(), t.moveTo(58, 24), t.lineTo(37, 25), t.stroke();
    t.fillStyle = `#fff`, t.beginPath(), t.moveTo(44, 25), t.lineTo(46, 28), t.lineTo(48, 25), t.closePath(), t.fill();
    t.fillStyle = BORDE, t.beginPath(), t.arc(55, 19, 1.3, 0, Math.PI * 2), t.fill();
    t.fillStyle = `#fff`, t.beginPath(), t.ellipse(33, 18, 4.6, 3.4, -.2, 0, Math.PI * 2), t.fill(), t.lineWidth = 1.8, t.stroke();
    t.fillStyle = BORDE, t.beginPath(), t.ellipse(34, 18, 1.4, 2.8, 0, 0, Math.PI * 2), t.fill();
    t.strokeStyle = BORDE, t.lineWidth = 1.6, t.beginPath(), t.moveTo(52, 27), t.quadraticCurveTo(40, 42, 22, 41), t.stroke()
  })
}

// Body segment: round scale with a lighter belly; with or without a spike on the back
function texturaSegmento(conPua) {
  let k = conPua ? `listaPua` : `lista`;
  return texturaSegmento[k] ??= lienzo(32, 32, t => {
    t.strokeStyle = BORDE, t.lineWidth = 2.2;
    conPua && (t.fillStyle = `#e0e0e0`, t.beginPath(), t.moveTo(9, 12), t.lineTo(13, 1), t.lineTo(21, 11), t.closePath(), t.fill(), t.stroke());
    t.fillStyle = `#fff`, t.beginPath(), t.arc(16, 18, 10.5, 0, Math.PI * 2), t.fill(), t.stroke();
    t.fillStyle = `#d2d2d2`, t.beginPath(), t.ellipse(16, 23, 8, 4, 0, 0, Math.PI * 2), t.fill()
  })
}

// Tail tip: an arrow-shaped fin (points backwards, to the left)
function texturaCola() {
  return texturaCola.lista ??= lienzo(32, 32, t => {
    t.strokeStyle = BORDE, t.lineWidth = 2.2, t.fillStyle = `#e6e6e6`;
    t.beginPath(), t.moveTo(28, 16), t.lineTo(12, 5), t.lineTo(2, 4), t.lineTo(8, 16), t.lineTo(2, 28), t.lineTo(12, 27), t.closePath(), t.fill(), t.stroke()
  })
}

function piezaSolida(textura, color, ax = .5, ay = .5) {
  let e = new Sprite(textura);
  return e.anchor.set(ax, ay), e.blendMode = `normal`, e.tint = color, e.visible = !1, e
}

var SEGMENTOS = 13;

function crearDragon(host, color) {
  let cabeza = piezaSolida(texturaCabeza(), color, .4, .55),
    cola = piezaSolida(texturaCola(), color),
    cuerpo = [];
  for (let e = 0; e < SEGMENTOS; e++) cuerpo.push(piezaSolida(texturaSegmento(e % 2 === 0), color, .5, .56));
  return host.addChild(cola, ...cuerpo.slice().reverse(), cabeza), {
    cabeza,
    cola,
    cuerpo
  }
}

// Orients a piece according to its direction without it ending up upside down when going left
function orientar(p, ang, sx, sy) {
  let vuelta = Math.cos(ang) < 0;
  p.rotation = ang, p.scale.set(sx, vuelta ? -sy : sy)
}

var Dragones = class extends Base {
  dragones;
  corto = -1;
  // Where the ring goes: the middle of the drawn body over the feet, and its radius
  sobrePies = null;
  radio = 0;
  constructor(e, t, n, r) {
    super(e, t, n, r);
    let i = t.container.parent ?? e.fx.world;
    this.dragones = [crearDragon(i, 3067840), crearDragon(i, 11071610), crearDragon(i, 16765514)]
  }
  // The poses have their body at different heights and widths: the ring follows them slowly, without jumps
  centrar(dt) {
    let e = this.caster,
      pies = e.feetScreenPoint,
      medio = e.bodyCenter ?? e.spriteScreenCenter,
      x = medio.x - pies.x,
      y = medio.y - pies.y,
      radio = Math.max(22 * e.depthScale, (e.bodyHalfWidth ?? 0) * 1.1),
      k = this.sobrePies ? Math.min(1, dt * 6) : 1;
    this.sobrePies ??= { x, y };
    this.sobrePies.x += (x - this.sobrePies.x) * k, this.sobrePies.y += (y - this.sobrePies.y) * k;
    this.radio = this.radio ? this.radio + (radio - this.radio) * k : radio;
    return { x: pies.x + this.sobrePies.x, y: pies.y + this.sobrePies.y }
  }
  draw(dt) {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let e = this.caster,
      t = this.centrar(dt),
      o = e.depthScale,
      r = this.radio,
      i = this.t * (1.15 + this.windup * 1.5),
      a = this.apagado() * (this.applied ? 1 - avance(this.sinceApply, 0, .28) : 1);
    this.dragones.forEach((dr, s) => {
      let c = i + s * (Math.PI * 2 / 3),
        l = this.ondear(t, c, r, o),
        u = this.ondear(t, c + .1, r, o),
        d = Math.atan2(u.y - l.y, u.x - l.x),
        vivo = a > .02 && e.isAlive,
        // The far half of the turn goes behind the Pokémon
        z = ang => e.container.zIndex + (Math.sin(ang) < 0 ? -.031 : .019);
      dr.cabeza.visible = vivo, dr.cabeza.position.set(l.x, l.y), orientar(dr.cabeza, d, 15 * o / 64, 15 * o / 64), dr.cabeza.alpha = a, dr.cabeza.zIndex = z(c) + .011;
      let paso = .082,
        ultimo = null;
      dr.cuerpo.forEach((pieza, f) => {
        let p = c - (f + 1) * paso,
          m = this.ondear(t, p, r, o),
          q = this.ondear(t, p + .03, r, o),
          tam = (7.4 - f * .34) * o / 22;
        pieza.visible = vivo, pieza.position.set(m.x, m.y), orientar(pieza, Math.atan2(q.y - m.y, q.x - m.x), tam, tam), pieza.alpha = a, pieza.zIndex = z(p) + .001 + (SEGMENTOS - f) * 1e-4, ultimo = p
      });
      let mc = this.ondear(t, ultimo - paso * .9, r, o),
        qc = this.ondear(t, ultimo - paso * .6, r, o),
        tc = 7 * o / 32;
      dr.cola.visible = vivo, dr.cola.position.set(mc.x, mc.y), orientar(dr.cola, Math.atan2(qc.y - mc.y, qc.x - mc.x), tc, tc), dr.cola.alpha = a, dr.cola.zIndex = z(ultimo - paso * .9)
    })
  }
  ondear(e, t, n, o) {
    let s = this.sitio(e, t, n),
      x = Math.cos(t) * .42,
      y = Math.sin(t),
      l = Math.hypot(x, y) || 1,
      h = Math.sin(t * 7 + this.t * 8) * 3.4 * o;
    return {
      x: s.x + x / l * h,
      y: s.y + y / l * h
    }
  }
  sitio(e, t, n) {
    return {
      x: e.x + Math.cos(t) * n,
      y: e.y + Math.sin(t) * n * .42
    }
  }
  cabezaVisible(e, t) {
    return e > .02 && t.isAlive
  }
  onApply() {
    this.ctx.fx.flash(16766720, .08, .1), this.caster.flashTint(16777215, .1)
  }
  onAbort() {}
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= .32
  }
  dispose() {
    for (let e of this.dragones) e.cabeza.destroy(), e.cola.destroy(), e.cuerpo.forEach(e => e.destroy())
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : 1
  }
};

function dragones(e, t, n, r) {
  return new Dragones(e, t, n, r)
}

var r = {
  ...reglas,
  ...subida,
  ...armar((a, b, c, d) => dragones(a, b, c, d))
};
export {
  r as
  default
};
