import {
  Fi as e
} from "/js/rules/regions.js";
import {
  b as t
} from "/js/game/catalog.js";
import "/js/game/curves.js";
import {
  l as n
} from "/js/engine/filter.js";
import {
  t as r
} from "/js/game/psychic-aura.js";
var i = {
    normal: 11053176,
    fire: 15761456,
    water: 6852848,
    electric: 16306224,
    grass: 7915600,
    ice: 10016984,
    fighting: 12595240,
    poison: 10502304,
    ground: 14729320,
    flying: 11047152,
    psychic: 16275592,
    bug: 11057184,
    rock: 12099640,
    ghost: 7362712,
    dragon: 7354616,
    dark: 7362632,
    steel: 12105936,
    fairy: 15636908
  },
  a = 14722909,
  o = {
    electric: 16773692,
    fire: 16730640,
    ground: 10511914,
    rock: 9206332,
    normal: 15526104,
    bug: 13624090,
    steel: 14212344,
    fairy: 16216730
  },
  s = {
    rimBlanco: .3,
    umbraOscura: .75,
    umbraMax: .8,
    umbraMin: .4,
    rimAncho: .06
  },
  c = [1, 1, 1];

function l(e) {
  return [(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255]
}

function u(e, t, n) {
  return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n]
}

function d(e) {
  return o[e] ?? i[e] ?? 12434877
}

function f(e) {
  let t = d(e),
    n = l(t),
    r = p(t)[0] - p(a)[0],
    i = Math.max(0, Math.min(1, (r + .25) / .35));
  return {
    rim: u(n, c, s.rimBlanco),
    haloNear: n,
    haloFar: u(n, [0, 0, 0], .45),
    veil: u(n, c, .4),
    umbra: u(n, [0, 0, 0], s.umbraOscura),
    umbraFuerza: s.umbraMin + (s.umbraMax - s.umbraMin) * i,
    rimAncho: s.rimAncho
  }
}

function p(e) {
  let [t, n, r] = l(e).map(e => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4), i = Math.cbrt(.4122214708 * t + .5363325363 * n + .0514459929 * r), a = Math.cbrt(.2119034982 * t + .6806995451 * n + .1073969566 * r), o = Math.cbrt(.0883024619 * t + .2817188376 * n + .6299787005 * r);
  return [.2104542553 * i + .793617785 * a - .0040720468 * o, 1.9779984951 * i - 2.428592205 * a + .4505937099 * o, .0259040371 * i + .7827717662 * a - .808675766 * o]
}
var m = {
  pulso: .14,
  corte: .1,
  alcance: 9,
  apuntando: {
    power: .5,
    alpha: .85
  }
};

function h(e, t, n, r = m.pulso, i = m.corte) {
  if (n !== null) {
    let t = i > 0 ? (e - n) / i : 1;
    return {
      power: .2,
      alpha: Math.max(0, 1 - t) * .8,
      done: t >= 1
    }
  }
  if (e < t) {
    let n = Math.max(0, e / t) ** .7;
    return {
      power: n,
      alpha: Math.min(1, e / .05) * (.55 + .45 * n),
      done: !1
    }
  }
  let a = r > 0 ? (e - t) / r : 1;
  return {
    power: 1,
    alpha: Math.max(0, 1 - a),
    done: a >= 1
  }
}

function g(e, t, n, r, i) {
  let a = t.spriteScreenCenter,
    o = t.renderScale;
  e.draw({
    cx: a.x,
    cy: a.y,
    scaleX: o.x,
    scaleY: o.y,
    texture: t.currentTexture,
    time: n,
    power: r,
    alpha: i
  })
}
var _ = class {
    aura;
    caster;
    hits0;
    dur;
    t = 0;
    cortadoEn = null;
    constructor(n, i, a) {
      this.caster = i, this.dur = e(t[a.id]), this.aura = new r(m.alcance, f(a.tipo)), this.hits0 = i.hitsTaken, n.fx.world.addChild(this.aura.mesh)
    }
    update(e) {
      this.t += e;
      let t = this.caster;
      if (t.isRetired) return !0;
      this.cortadoEn === null && (t.hitsTaken !== this.hits0 || !t.isAlive ? this.cortadoEn = this.t : this.t < this.dur && !t.isAttacking && (this.dur = this.t));
      let n = h(this.t, this.dur, this.cortadoEn);
      return n.done ? !0 : (g(this.aura, t, this.t, n.power, n.alpha), !1)
    }
    destroy() {
      this.aura.destroy()
    }
  },
  v = class {
    container = new n;
    aura = null;
    tipo = ``;
    t = 0;
    draw(e, t, n) {
      (t.tipo !== this.tipo || !this.aura) && (this.aura?.destroy(), this.aura = new r(m.alcance, f(t.tipo)), this.container.addChild(this.aura.mesh), this.tipo = t.tipo, this.t = 0), this.t += n;
      let i = Math.min(1, this.t / .12);
      g(this.aura, e, this.t, m.apuntando.power, m.apuntando.alpha * i)
    }
    hide() {
      this.aura?.hide(), this.t = 0
    }
    destroy() {
      this.aura?.destroy(), this.aura = null, this.container.destroy()
    }
  };
export {
  i as c,
  _ as n, v as t
};
