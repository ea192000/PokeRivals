import { azarConSemilla as m } from "/js/arenas/common/pixels.js";
import {
  Pi as e,
  Ui as t,
  Vi as n,
  Xi as r,
  ga as i,
  ja as a,
  sr as o,
  uo as s
} from "/js/rules/regions.js";
import {
  $ as c,
  D as l,
  gt as u,
  h as d,
  ht as f,
  l as p,
  vt as h,
  yt as g
} from "/js/game/curves.js";
import {
  l as _
} from "/js/engine/filter.js";
import {
  f as v,
  m as y,
  p as b,
  t as x
} from "/js/game/textures.js";
import {
  l as S,
  o as C
} from "/js/game/indicator-shapes.js";
import {
  O as w,
  k as T
} from "/js/rules/rules.js";
import {
  t as E
} from "/js/game/battle-events.js";
import {
  n as D
} from "/js/game/visual-random.js";
import "/js/game/lightning-path.js";
import {
  t as O
} from "/js/engine/tinted-sprite.js";
import {
  a as k,
  i as A,
  n as j,
  t as M
} from "/js/effects/drain-art.js";
var N = {
  carga: e.corto,
  duracion: 4,
  cada: 1,
  // 5% of the rival's max HP (it was 1/16)
  fraccionPs: .05,
  viaje: .4
};

function P(e) {
  return e.includes(`grass`)
}

function F(e) {
  return e > 0 ? Math.max(1, Math.floor(e * N.fraccionPs)) : 0
}

function I(e, t) {
  return i(e, t, N.cada, N.duracion)
}
var L = new WeakMap;

function R(e) {
  return L.has(e)
}

function z(e, t) {
  t ? L.set(e, t) : L.delete(e)
}

function B(e) {
  let t = L.get(e);
  return t ? (t.renovar(), !0) : !1
}
var V = 10354538,
  H = class {
    id = f();
    caster;
    move;
    dir;
    origen;
    alcance;
    velocidad;
    radio;
    fase = `carga`;
    t = 0;
    recorrido = 0;
    pos;
    target = null;
    cortado = !1;
    prendida = 0;
    ctx;
    hitsAtStart;
    curas = [];
    liberado = !1;
    constructor(e, t, n, i) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.pos = t.pos, this.dir = b(t.pos, i, r(t.direction)), this.alcance = n.alcance ?? 190, this.velocidad = n.velocidad ?? 600, this.radio = n.radio ?? 10, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(i), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    get curasEnCamino() {
      return this.curas.length
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          this.updateCarga();
          break;
        case `vuelo`:
          this.updateVuelo(e);
          break;
        case `prendida`:
          this.updatePrendida(e);
          break;
        case `fin`:
          this.resolverCuras()
      }
      return this.cortado || this.fase === `fin` && this.curas.length === 0
    }
    destroy() {
      this.liberar(), this.target && z(this.target, null)
    }
    updateCarga() {
      !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.liberar(), this.cortado = !0) : Math.min(1, Math.max(0, this.t / N.carga)) >= 1 && (this.fase = `vuelo`, this.liberar(), this.caster.playOnce(`Shoot`, `Attack`, `Idle`))
    }
    updateVuelo(e) {
      this.recorrido = Math.min(this.alcance, this.recorrido + this.velocidad * e), this.pos = {
        x: this.origen.x + this.dir.x * this.recorrido,
        z: this.origen.z + this.dir.z * this.recorrido
      };
      let n = c(this.ctx, this.caster).find(e => t(`proyectil`, e.estado) > 0 && !e.isInvulnerable && Math.hypot(e.x - this.pos.x, e.z - this.pos.z) <= this.radio + e.radioDeGolpe);
      n ? this.aterrizar(n) : this.recorrido >= this.alcance && this.marchitar()
    }
    aterrizar(e) {
      P(e.tipos) ? (this.fase = `fin`, this.emitirFase(`no-afecta`, e)) : B(e) ? (this.fase = `fin`, this.emitirFase(`renovada`, e)) : (this.target = e, this.fase = `prendida`, this.prendida = 0, z(e, {
        renovar: () => this.prendida = 0
      }), this.emitirFase(`sembrada`, e))
    }
    updatePrendida(e) {
      let t = this.target;
      if (!t || !t.isAlive || !this.caster.isAlive) {
        this.secar();
        return
      }
      let n = this.prendida;
      this.prendida += e;
      let r = I(n, this.prendida);
      for (let e = 0; e < r; e++) this.chupar(t);
      this.resolverCuras(), this.prendida >= N.duracion && this.secar()
    }
    chupar(e) {
      let t = e.takeStatusDamage(F(e.maxHp), V);
      t <= 0 || (this.curas.push({
        at: this.t + N.viaje,
        amount: t
      }), this.emitirFase(`chupa`, e, t))
    }
    resolverCuras() {
      for (let e = this.curas.length - 1; e >= 0; e--) {
        let t = this.curas[e];
        !t || this.t < t.at || (this.curas.splice(e, 1), d(this.ctx, this.caster, t.amount, 1, this.target), this.emitirFase(`curado`, this.caster))
      }
    }
    secar() {
      this.target && (z(this.target, null), this.emitirFase(`se-seca`, this.target)), this.fase = `fin`
    }
    marchitar() {
      this.fase = `fin`, this.emitirFase(`marchita`)
    }
    liberar() {
      this.liberado || (this.liberado = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      g(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.pos,
        dano: n
      })
    }
  },
  U = {
    seed: 8050234,
    core: 15925200,
    halo: 5232222,
    leaves: [4181839, 10354522, 1937212],
    number: 11992986
  },
  W = {
    arco: 40,
    hebra: 17,
    hebras: 5,
    seed: .19,
    leafEvery: .07
  },
  G = .2,
  K = class {
    ctx;
    regla;
    caster;
    node = new _;
    halo;
    aura;
    seed;
    core;
    strands;
    finHebras;
    soltarOyente;
    t = 0;
    pulso = 99;
    leafAcc = 0;
    trailAcc = 0;
    endT = 0;
    ultimo = {
      x: 0,
      y: 0,
      s: 1
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let n = x();
      this.halo = O(n.glow, U.halo, `normal`), this.aura = O(n.glow, U.halo, `normal`), this.aura.visible = !1, this.seed = O(n.disc, U.seed, `normal`), this.core = O(n.disc, U.core, `add`), this.node.addChild(this.halo, this.seed, this.core);
      let r = k(m(Math.floor(Math.random() * 1e9)), W.hebras);
      this.strands = new M(r), this.finHebras = A(r.length, N.viaje), e.fx.world.addChildAt(this.aura, 0), e.fx.world.addChild(this.strands.mesh, this.node), this.soltarOyente = h(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.dano)
      })
    }
    update(e) {
      this.t += e;
      let t = this.regla;
      if (t.cortado) return !0;
      switch (t.fase) {
        case `carga`:
          return this.drawCharge(), !1;
        case `vuelo`:
          return this.drawFlight(e), !1;
        case `prendida`:
          return this.drawAttached(e), !1;
        default:
          return this.updateEnd(e)
      }
    }
    destroy() {
      this.soltarOyente(), this.strands.destroy(), this.aura.destroy(), this.node.destroy({
        children: !0
      })
    }
    alFase(e, t, n) {
      switch (e) {
        case `sembrada`: {
          if (!t) return;
          t.flashTint(V, .2), this.ctx.fx.floatingText(l(t), E().sembrado, U.number, t.depthScale);
          let e = t.bodyScreenPoint;
          this.burstLeaves(e.x, e.y, t.depthScale, 12);
          return
        }
        case `no-afecta`:
        case `renovada`: {
          if (!t) return;
          let n = e === `no-afecta` ? E().sinEfecto : E().semillaRenovada;
          this.ctx.fx.floatingText(l(t), n, e === `no-afecta` ? 12303291 : U.number, t.depthScale * .85);
          let r = t.bodyScreenPoint;
          this.burstLeaves(r.x, r.y, t.depthScale, 6);
          return
        }
        case `marchita`:
          this.burstLeaves(this.ultimo.x, this.ultimo.y, this.ultimo.s, 6);
          return;
        case `se-seca`: {
          if (!t) return;
          let e = t.bodyScreenPoint;
          this.burstLeaves(e.x, e.y, t.depthScale, 8), this.aura.visible = !1;
          return
        }
        case `chupa`:
          if (!t || n === void 0) return;
          t.reproject(), this.ctx.fx.floatingText(t.bodyScreenPoint, `${n}`, U.number, t.depthScale * .9), this.pulso = 0;
          return;
        case `curado`: {
          let e = this.caster.bodyScreenPoint;
          this.burstLeaves(e.x, e.y, this.caster.depthScale, 5);
          return
        }
      }
    }
    drawCharge() {
      let e = p(this.t, 0, N.carga),
        t = this.caster.bodyScreenPoint;
      this.drawSeed(t.x, t.y, this.caster.depthScale, .4 + .6 * e, 0)
    }
    drawFlight(e) {
      let t = this.regla,
        n = t.recorrido / t.alcance,
        r = a(t.pos.x, t.pos.z, this.ctx.fx.camX),
        i = (16 + W.arco * 4 * n * (1 - n)) * r.scale;
      this.drawSeed(r.sx, r.sy - i, r.scale, 1, this.t * 9), this.emitTrail(e, r.sx, r.sy - i, r.scale), this.ultimo = {
        x: r.sx,
        y: r.sy - i,
        s: r.scale
      }
    }
    drawAttached(e) {
      let t = this.regla.target;
      if (!t) return;
      this.pulso += e;
      let n = Math.exp(-this.pulso / .18),
        r = t.bodyScreenPoint,
        i = t.depthScale,
        a = r.x + 5 * i,
        o = r.y - 2 * i;
      this.drawSeed(a, o, i, 1 + .6 * n, this.t * 1.5), this.aura.visible = !0, this.aura.position.set(r.x, r.y), this.aura.scale.set((.42 + .12 * n + .03 * Math.sin(this.t * 6)) * i), this.aura.alpha = .32 + .4 * n, this.drawStrands(t), this.leafAcc += e, this.leafAcc >= W.leafEvery && (this.leafAcc -= W.leafEvery, this.orbitLeaf(a, o, i))
    }
    updateEnd(e) {
      this.endT += e;
      let t = Math.max(0, 1 - this.endT / G);
      return this.node.alpha = t, this.strands.draw({
        desde: {
          x: 0,
          y: 0
        },
        hasta: {
          x: 0,
          y: 0
        },
        cuerpo: {
          x: 0,
          y: 0
        },
        escalaDesde: 1,
        escalaHasta: 1,
        medio: 0,
        t: 0,
        time: this.t,
        viaje: N.viaje,
        alpha: 0
      }), this.endT >= G && this.regla.curasEnCamino === 0
    }
    drawStrands(e) {
      let t = e.bodyScreenPoint,
        n = this.caster.bodyScreenPoint,
        r = e.depthScale,
        i = this.pulso < this.finHebras;
      this.strands.draw({
        desde: t,
        hasta: n,
        cuerpo: {
          x: 8 * r,
          y: 8 * r
        },
        escalaDesde: r,
        escalaHasta: this.caster.depthScale,
        medio: W.hebra,
        t: i ? this.pulso : 0,
        time: this.t,
        viaje: N.viaje,
        alpha: +!!i
      })
    }
    drawSeed(e, t, n, r, i) {
      let a = W.seed * n;
      this.halo.position.set(e, t), this.halo.scale.set(a * 2.4 * r), this.halo.alpha = .45 * Math.min(1, r), this.seed.position.set(e, t), this.seed.rotation = i, this.seed.scale.set(a * r * 1.15, a * r * .8), this.seed.alpha = 1, this.core.position.set(e - 1.5 * n, t - 1.5 * n), this.core.scale.set(a * .45 * r), this.core.alpha = .8
    }
    emitTrail(e, t, n, r) {
      let i = x();
      for (this.trailAcc += e * 50; this.trailAcc >= 1;) --this.trailAcc, this.ctx.fx.particles.spawn({
        texture: i.disc,
        x: t + (Math.random() - .5) * 4 * r,
        y: n + (Math.random() - .5) * 4 * r,
        vx: 0,
        vy: 6 * r,
        life: .3,
        scaleFrom: .035 * r,
        scaleTo: .01 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: D(U.leaves),
        blend: `normal`,
        depthScale: r
      })
    }
    orbitLeaf(e, t, n) {
      let r = j().leaf,
        i = Math.random() * Math.PI * 2,
        a = (20 + Math.random() * 20) * n;
      this.ctx.fx.particles.spawn({
        texture: r,
        x: e + Math.cos(i) * 4 * n,
        y: t + Math.sin(i) * 3 * n,
        vx: Math.cos(i) * a,
        vy: Math.sin(i) * a * .6 - 10 * n,
        drag: 2.5,
        life: .6,
        scaleFrom: .3 * n,
        scaleTo: .1 * n,
        alphaFrom: 1,
        alphaTo: 0,
        rotation: i,
        rotationSpeed: 6,
        tint: D(U.leaves),
        blend: `normal`,
        depthScale: n
      })
    }
    burstLeaves(e, t, n, r) {
      let i = j().leaf;
      this.ctx.fx.particles.burst(r, () => {
        let r = Math.random() * Math.PI * 2,
          a = (40 + Math.random() * 70) * n;
        return {
          texture: i,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a * .7 - 20 * n,
          gravity: 60 * n,
          drag: 1.8,
          life: .5 + Math.random() * .3,
          scaleFrom: .24 * n,
          scaleTo: .1 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: r,
          rotationSpeed: (Math.random() - .5) * 10,
          tint: D(U.leaves),
          blend: `normal`,
          depthScale: n
        }
      })
    }
  };

function q(e, t, n, r, i) {
  let a = new H(e, t, n, T(e, t, n, r));
  return i?.(a), u(e).add(a), !0
}
var J = {
  ...o,
  cast: (e, t, n, r) => q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= v(e) * .8 && !R(n) && !P(n.tipos)
  },
  cast: (e, t, n, r) => q(e, t, n, r, t => e.fx.add(new K(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, w(t, t.facing), v(t.move), C(t.move.radio ?? 10))
    },
    wouldHit(e) {
      let t = w(e, e.toCursor),
        r = (e.move.radio ?? 10) + s.bodyRadius;
      return S(e, `proyectil`).some(i => !P(i.tipos) && y(e.caster.pos, t, v(e.move), () => r + n(i), i.pos))
    }
  }
};
export {
  J as
  default
};
