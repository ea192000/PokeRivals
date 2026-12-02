import {
  t as e
} from "/js/game/textures.js";
import {
  t
} from "/js/game/visual-random.js";
import {
  n
} from "/js/game/paralysis.js";
import {
  c as r
} from "/js/effects/beam-shared.js";
import {
  n as i
} from "/js/effects/status.js";
var a = .3,
  o = .3,
  s = class extends i {
    estilo;
    nucleo;
    aros = [];
    acc = 0;
    ultimo = null;
    cierre = null;
    constructor(t, n, i) {
      super(t, n), this.estilo = i;
      let a = e();
      this.nucleo = r(a.glow, i.nucleo), i.nucleoNormal && (this.nucleo.blendMode = `normal`), this.host.addChild(this.nucleo), i.aros.forEach(e => {
        let t = r(a.ring, e);
        i.arosNormal && (t.blendMode = `normal`), this.aros.push(t), this.host.addChild(t)
      })
    }
    destroy() {
      super.destroy();
      for (let e of [this.nucleo, ...this.aros]) e.destroy()
    }
    cruiseHeight() {
      return this.estilo.altura
    }
    onWindup(e, t) {
      let n = this.mouthScreen();
      this.estela(e, this.estilo.estelaCarga, n), this.dibujar(n.x, n.y, n.scale, .3 + .7 * t, t, 1), this.ordenar(-this.caster.z + .003)
    }
    onFlight(e, t) {
      this.ultimo = t, this.estela(e, this.estilo.estelaVuelo, t), this.dibujar(t.x, t.y, t.scale, 1, 1, 1), this.ordenar(this.zOf(this.pos))
    }
    onImpact(e, t) {
      let r = this.target;
      if (r && !this.cierre) {
        let e = n(r);
        this.cierre = {
          x: e.x,
          y: e.y - e.hh * .6,
          s: r.depthScale
        }, this.estilo.impacto(this.ctx.fx, this.cierre.x, this.cierre.y, e.hw, this.cierre.s, this.affected), this.ordenar(-r.z + .003)
      }
      let i = this.cierre ?? this.alUltimo(),
        o = Math.min(1, t / a);
      return !i || o >= 1 ? this.apagar() : (this.dibujar(i.x, i.y, i.s, 1.6 - 1.3 * o, 1, 1 - o * o), !1)
    }
    onFizzle(e, t) {
      let n = this.cierre ?? this.alUltimo();
      n && !this.cierre && this.estilo.disipa(this.ctx.fx, n.x, n.y, n.s), this.cierre = n;
      let r = Math.min(1, t / o);
      return !n || r >= 1 ? this.apagar() : (this.dibujar(n.x, n.y, n.s, 1 + .8 * r, 1 - r, 1 - r), !1)
    }
    alUltimo() {
      return this.ultimo ? {
        x: this.ultimo.x,
        y: this.ultimo.y,
        s: this.ultimo.scale
      } : null
    }
    dibujar(e, t, n, r, i, a) {
      let o = this.estilo,
        s = this.radio * n * r;
      this.nucleo.visible = !0, this.nucleo.position.set(e, t), this.nucleo.scale.set(s / 64 * o.tamNucleo * (.9 + .1 * Math.sin(this.time * 20))), this.nucleo.alpha = .8 * i * a, this.aros.forEach((n, r) => {
        let i = (this.time * o.latido + r / this.aros.length) % 1,
          c = s / 64 * (o.abre[0] + (o.abre[1] - o.abre[0]) * i) * 1.4;
        n.visible = !0, n.position.set(e, t), n.scale.set(c, c * o.achata), n.alpha = a * (1 - i) * .9
      })
    }
    ordenar(e) {
      for (let t of [this.nucleo, ...this.aros]) t.zIndex = e
    }
    apagar() {
      for (let e of [this.nucleo, ...this.aros]) e.visible = !1;
      return !0
    }
    estela(e, t, n) {
      for (this.acc += e * t; this.acc >= 1;) --this.acc, this.estilo.estela(this.ctx.fx, n.x, n.y, n.scale, n)
    }
  };

function c(e) {
  return class extends s {
    constructor(t, n) {
      super(t, n, e)
    }
  }
}

function l(t, n, r, i, a) {
  t.particles.spawn({
    texture: e().ring,
    x: n,
    y: r,
    life: a.vida,
    scaleFrom: .08 * i,
    scaleTo: a.hasta * i,
    alphaFrom: .7,
    alphaTo: 0,
    tint: a.tinte,
    blend: a.blend ?? `add`,
    depthScale: i,
    stretch: 1 / Math.max(.2, a.achata ?? 1)
  })
}

function u(n, r, i, a, o) {
  let {
    tintes: s,
    n: c,
    r: l,
    vel: u,
    vida: d
  } = o, f = e();
  for (let e = 0; e < c; e++) {
    let o = t(0, Math.PI * 2);
    n.particles.spawn({
      texture: f.spark,
      x: r + Math.cos(o) * l * a,
      y: i + Math.sin(o) * l * a,
      vx: -Math.sin(o) * u * a,
      vy: Math.cos(o) * u * a - 10 * a,
      drag: 2,
      life: d * t(.8, 1.2),
      scaleFrom: .16 * a,
      scaleTo: .02 * a,
      alphaFrom: 1,
      alphaTo: 0,
      tint: s[e % s.length] ?? 16777215,
      blend: `add`,
      rotation: t(0, 6.28),
      rotationSpeed: t(-8, 8),
      depthScale: a
    })
  }
}

function d(n, r, i, a, o) {
  let {
    tintes: s,
    n: c,
    abre: l,
    vel: u,
    desde: d,
    hasta: f,
    alfa: p
  } = o, m = e();
  for (let e = 0; e < c; e++) {
    let o = t(0, Math.PI * 2);
    n.smoke.spawn({
      texture: m.puff,
      x: r + Math.cos(o) * l * a,
      y: i + Math.sin(o) * l * .6 * a,
      vx: Math.cos(o) * u * a,
      vy: Math.sin(o) * u * .5 * a - 12 * a,
      drag: 1.6,
      life: t(.6, 1),
      scaleFrom: d * a,
      scaleTo: f * a,
      alphaFrom: p,
      alphaTo: 0,
      tint: s[e % s.length] ?? 0,
      rotation: t(0, 6.28),
      rotationSpeed: t(-1, 1),
      depthScale: a
    })
  }
}
var f = {
    nucleo: 15268863,
    tamNucleo: .9,
    aros: [12579071, 16777215, 9427199],
    latido: 3.2,
    abre: [.6, 1.9],
    achata: .55,
    altura: 20,
    estelaCarga: 10,
    estelaVuelo: 14,
    estela(e, n, r, i) {
      l(e, n, r, i, {
        tinte: t(0, 1) < .5 ? 12579071 : 16777215,
        hasta: .8,
        vida: t(.3, .42),
        blend: `add`,
        achata: .55
      })
    },
    impacto(e, t, n, r, i, a) {
      for (let r = 0; r < 3; r++) l(e, t, n, i, {
        tinte: 12579071,
        hasta: 1 + r * .4,
        vida: .25 + r * .08,
        blend: `add`,
        achata: .6
      });
      a && u(e, t, n - 6 * i, i, {
        tintes: [16774816, 12579071, 16777215],
        n: 10,
        r: r * .06 + 10,
        vel: 90,
        vida: .6
      })
    },
    disipa(e, t, n, r) {
      l(e, t, n, r, {
        tinte: 12579071,
        hasta: 1.2,
        vida: .3,
        blend: `add`,
        achata: .55
      })
    }
  },
  p = {
    nucleo: 16774320,
    tamNucleo: 1.3,
    aros: [8010722, 11558888, 5909168],
    arosNormal: !0,
    latido: 2.6,
    abre: [.5, 1.5],
    achata: 1,
    altura: 24,
    estelaCarga: 12,
    estelaVuelo: 22,
    estela(e, n, r, i) {
      u(e, n, r, i, {
        tintes: [16774320, 14262527, 16777215],
        n: 1,
        r: 10,
        vel: 120,
        vida: .4
      }), t(0, 1) < .35 && l(e, n, r, i, {
        tinte: 8010722,
        hasta: .6,
        vida: .4,
        blend: `normal`
      })
    },
    impacto(t, n, r, i, a, o) {
      l(t, n, r, a, {
        tinte: 8010722,
        hasta: 1.4,
        vida: .32,
        blend: `normal`
      }), t.particles.spawn({
        texture: e().glow,
        x: n,
        y: r,
        life: .3,
        scaleFrom: .4 * a,
        scaleTo: 1.1 * a,
        alphaFrom: .6,
        alphaTo: 0,
        tint: 14262527,
        blend: `add`,
        depthScale: a
      }), o && u(t, n, r - 4 * a, a, {
        tintes: [16774320, 14262527, 11558888],
        n: 14,
        r: i * .05 + 12,
        vel: 140,
        vida: .7
      })
    },
    disipa(e, t, n, r) {
      u(e, t, n, r, {
        tintes: [16774320, 14262527],
        n: 8,
        r: 6,
        vel: 60,
        vida: .4
      })
    }
  },
  m = {
    nucleo: 14674175,
    tamNucleo: 1,
    aros: [9083592, 13161712],
    arosNormal: !0,
    latido: 4,
    abre: [.4, 1.3],
    achata: 1,
    altura: 22,
    estelaCarga: 8,
    estelaVuelo: 30,
    estela(n, r, i, a) {
      n.particles.spawn({
        texture: e().streak,
        x: r,
        y: i,
        vx: t(-30, 30) * a,
        vy: t(-30, 30) * a,
        drag: 3,
        life: .2,
        scaleFrom: .16 * a,
        scaleTo: .02 * a,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 13161712,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2,
        depthScale: a
      })
    },
    impacto(n, r, i, a, o, s) {
      if (n.particles.spawn({
          texture: e().ring,
          x: r,
          y: i,
          life: .32,
          scaleFrom: 1.4 * o,
          scaleTo: .2 * o,
          alphaFrom: .9,
          alphaTo: 0,
          tint: 9083592,
          blend: `normal`,
          depthScale: o
        }), !s) return;
      let c = e();
      for (let e = 0; e < 10; e++) n.particles.spawn({
        texture: c.spark,
        x: r + t(-a, a) * .8,
        y: i + t(-4, 4) * o,
        vx: t(-20, 20) * o,
        vy: t(-40, 0) * o,
        gravity: 260 * o,
        drag: 1,
        life: t(.5, .8),
        scaleFrom: .14 * o,
        scaleTo: .03 * o,
        alphaFrom: 1,
        alphaTo: 0,
        tint: e % 2 ? 10134712 : 14674175,
        blend: `add`,
        depthScale: o
      })
    },
    disipa(e, t, n, r) {
      l(e, t, n, r, {
        tinte: 9083592,
        hasta: 1,
        vida: .3,
        blend: `normal`
      })
    }
  },
  h = {
    nucleo: 4860506,
    tamNucleo: 1.6,
    nucleoNormal: !0,
    aros: [],
    latido: 1,
    abre: [1, 1],
    achata: 1,
    altura: 18,
    estelaCarga: 14,
    estelaVuelo: 30,
    estela(e, t, n, r) {
      d(e, t, n, r, {
        tintes: [5913200, 6978128, 4860506],
        n: 1,
        abre: 10,
        vel: 18,
        desde: .22,
        hasta: .6,
        alfa: .55
      })
    },
    impacto(n, r, i, a, o, s) {
      if (d(n, r, i + 8 * o, o, {
          tintes: [5913200, 6978128, 4860506],
          n: 14,
          abre: a * .08 + 6,
          vel: 50,
          desde: .3,
          hasta: .8,
          alfa: .6
        }), !s) return;
      let c = e();
      for (let e = 0; e < 8; e++) n.particles.spawn({
        texture: c.ring,
        x: r + t(-a, a) * .7,
        y: i + t(0, 16) * o,
        vy: -t(30, 60) * o,
        drag: 1,
        life: t(.5, .8),
        scaleFrom: .05 * o,
        scaleTo: .12 * o,
        alphaFrom: .9,
        alphaTo: 0,
        tint: e % 2 ? 11565800 : 10149738,
        blend: `normal`,
        depthScale: o
      })
    },
    disipa(e, t, n, r) {
      d(e, t, n, r, {
        tintes: [5913200, 6978128],
        n: 6,
        abre: 8,
        vel: 30,
        desde: .26,
        hasta: .7,
        alfa: .5
      })
    }
  };
export {
  c as a, m as i, f as n, p as r, h as t
};
