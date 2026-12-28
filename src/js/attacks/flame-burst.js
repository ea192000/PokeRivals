import { prFlameBurst as e, Ni as t, Pi as n, Mi as r } from "/js/rules/regions.js";
import { ja as i, uo as a, zi as o } from "/js/rules/regions.js";
import { a as s, c, gt as l, l as u, o as d, t as f } from "/js/game/curves.js";
import { _ as p, r as m, t as h, u as g } from "/js/game/textures.js";
import { n as _, t as v } from "/js/effects/range.js";
import { s as y, r as b, o as x } from "/js/game/indicator-shapes.js";
import { n as S, t as C } from "/js/game/visual-random.js";
import { n as w, r as T } from "/js/game/shader-mesh.js";
import { r as E } from "/js/effects/flame-stream.js";
import { n as D } from "/js/effects/flamethrower-shared.js";
import { t as O } from "/js/effects/target-center.js";
import { t as ee } from "/js/rules/rule-visual.js";
import { a as k, i as A, n as j, o as M } from "/js/effects/shot-particles.js";
import { i as N, n as P, r as F } from "/js/effects/orb-shared.js";
import { t as I } from "/js/effects/fire-floor.js";
import { n as L } from "/js/effects/fire-blast-art.js";
import { a as R, t as z } from "/js/rules/orb-to-point-rule.js";
var B = {
  carga: n.corto,
  giroMax: 4,
  minimo: 40,
  radioCohete: 8,
  empuje: 26,
  aturdimiento: .26,
  contacto: `proyectil`
};

function V(e, n, r, i, a) {
  return t(e, n, r, i, B.radioCohete, a)
}
var H = {
    carga: B.carga,
    giroMax: B.giroMax,
    minimo: B.minimo,
    radioOrbe: B.radioCohete,
    choque: V,
    contacto: B.contacto,
    empuje: B.empuje,
    aturdimiento: B.aturdimiento,
    alcance: 210,
    radio: 35,
    velocidad: 680,
    cortaAlRetirarse: !1,
    alCuerpo: !0,
    pushFromBall: !0
  },
  U = .3;

function W(e) {
  return .25 + .69 * (1 - (1 - Math.min(1, Math.max(0, e) / U)) ** 3)
}
var G = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uP;      // progreso 0..1
uniform float uReach;  // hasta dónde llegan las lenguas (alcanceDeLasLenguas)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.13, 0.09, 0.07);
const vec3 RING = vec3(1.00, 0.84, 0.50);
const float LENGUAS = ${11 .toFixed(1)};

${g}
${E}
${m}

void main() {
  vec2 p = vUV;
  float k = uP;
  float r = length(p);
  float ang = atan(p.y, p.x);
  // los lóbulos giran apenas y se tuercen con ruido por ángulo (continuo alrededor: se muestrea sobre el círculo)
  vec2 c = vec2(cos(ang), sin(ang));
  float tw = (noise(c * 1.9 + vec2(uSeed, uSeed * 0.7) + k * 0.6) - 0.5) * 1.1;
  float lob = pow(abs(sin((ang + tw) * LENGUAS * 0.5 + uSeed)), 1.5);
  // ruido radial que corre hacia afuera: rompe el borde y lo mueve
  float n = fbm(p * 2.6 + vec2(uSeed * 1.3, uSeed) + c * k * 2.2 - vec2(0.0, k * 1.4));
  float n2 = noise(p * 5.0 - vec2(k * 3.0, uSeed));
  // la raíz de las lenguas es un núcleo redondo que se vacía; las lenguas llegan a uReach y se afinan hacia la punta
  float nucleo = uReach * (0.42 - 0.22 * smoothstep(0.3, 1.0, k));
  float borde = max(nucleo, uReach * (0.38 + 0.62 * lob)) + (n - 0.5) * 0.3 * uReach;
  // al enfriarse las lenguas se comen desde adentro con el ruido (agujeros irregulares, nunca una estrella dibujada)
  float erosion = smoothstep(0.25, 0.9, k);
  float field = (borde - r) / max(uReach, 1e-3) - erosion * (0.55 + (0.55 - n2) * 1.3);
  // el borde de la forma llega a "nada" antes del borde del quad
  field = min(field, (0.98 - r) * 4.0);
  float body = cut(0.0, field);
  // temperatura: casi blanca en el núcleo al abrirse, rojiza en las puntas y al enfriarse
  float heat = (1.0 - r / max(uReach, 1e-3)) * 1.5 * (1.0 - 0.7 * k) + (1.0 - smoothstep(0.0, nucleo * 1.4, r)) * 0.9 * (1.0 - k) + (n2 - 0.5) * 0.35;
  heat = clamp(heat, 0.0, 1.0);
  vec3 col = fireRamp(heat);
  float soot = smoothstep(0.4, 0.9, k) * (1.0 - smoothstep(0.05, 0.42, heat));
  col = mix(col, SOOT, soot);
  float apaga = 1.0 - smoothstep(0.45, 0.85, k);
  float a = body * uAlpha * apaga;
  // luz blanda que corre por el borde mientras se abre (aditiva, ancha: un resplandor, no un aro de trazo)
  float ring = exp(-pow((r - uReach * 1.02) / 0.14, 2.0)) * (1.0 - smoothstep(0.0, APERTURA_GLSL, k)) * uAlpha;
  finalColor = vec4(col * a + RING * ring * 0.7, a * mix(0.55, 0.9, soot)) * uColor;
}
`.replace(`APERTURA_GLSL`, .35.toFixed(2)),
  K = {
    positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
    uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
    indices: new Uint32Array([0, 1, 2, 0, 2, 3])
  },
  q = class extends w {
    constructor(e = Math.random() * 50) {
      super(new p({
        positions: K.positions.slice(),
        uvs: K.uvs.slice(),
        indices: K.indices.slice()
      }), {
        fragment: G,
        name: `pirotecnia-burst`,
        grupo: `pirotecniaUniforms`,
        uniforms: {
          uP: T(0),
          uReach: T(.25),
          uSeed: T(e),
          uAlpha: T(1)
        }
      })
    }
    draw(e, t, n, r, i, a = 1) {
      let o = i < 1 && n > 0 && a > 0;
      this.mesh.visible = o, o && (this.mesh.position.set(e, t), this.mesh.scale.set(n, n * r), this.u.uP = i, this.u.uReach = W(i), this.u.uAlpha = a)
    }
  },
  J = {
    brasas: [16773296, 16765562, 16751162, 16738847],
    estrellas: [16774856, 16769162, 16756816],
    lengua: 16734740,
    luz: 16765562,
    resplandor: 16742954,
    hollin: 3023904,
    flash: 16760944,
    golpe: 16747072
  },
  Y = {
    cohete: 6,
    alturaLlegada: 14,
    estallido: .5,
    crepita: .6,
    anillo: .2,
    fogonazo: .45,
    chamuscadoQueda: 2.2,
    chamuscadoSeVa: 1.2,
    apagado: .2,
    mecha: 60,
    estela: 110
  },
  X = class extends ee {
    cohete = this.pieza(new L);
    estallido = this.pieza(new q);
    piso = this.pieza(new I);
    resplandor = this.pieza(j(J.resplandor, !0));
    luz = this.pieza(j(J.luz, !1));
    fogonazo = this.pieza(j(J.resplandor, !0));
    acc = {
      mecha: 0,
      estela: 0,
      crepita: 0
    };
    fase = `arma`;
    te = 0;
    alturaSalida = 16;
    centro = {
      x: 0,
      z: 0
    };
    alturaCentro = Y.alturaLlegada;
    apagadoEn = null;
    // Weather Ball uses this drawing in the sun, with a bigger ball
    constructor(e, t, size = Y.cohete) {
      super(e, t), this.size = size, e.fx.floor.addChild(this.piso.mesh), e.fx.world.addChild(this.fogonazo, this.resplandor, this.luz, this.cohete.mesh, this.estallido.mesh)
    }
    alFase(e) {
      e.nombre === `vuelo` ? this.alSalir() : e.nombre === `estalla` ? this.explotar(e.en ?? this.regla.at(this.regla.recorrido), e.a) : e.nombre === `apaga` ? (this.apagadoEn = this.enPantallaDelCohete(), this.fase = `apaga`, this.te = 0) : e.nombre === `ahogo` && (this.deshacer(), this.fase = `fin`)
    }
    dibujar(e) {
      switch (this.fase) {
        case `arma`:
          return this.dibujarArmado(e), !1;
        case `vuelo`:
          return this.dibujarVuelo(e), !1;
        case `estallido`:
          return this.te += e, this.dibujarEstallido(e);
        case `apaga`:
          return this.te += e, this.dibujarApagado();
        case `fin`:
          return !0
      }
    }
    dibujarArmado(e) {
      let t = s(u(this.regla.t, 0, B.carga), 1.3),
        n = this.boca(),
        r = this.size * n.scale * (.3 + .55 * t),
        i = this.direccionEnPantalla(this.regla.caster.pos),
        a = n.x + i.x * 3 * n.scale,
        o = n.y + i.y * 3 * n.scale;
      this.cohete.draw({
        x: a,
        y: o,
        radius: r,
        dirX: i.x,
        dirY: i.y,
        acorte: i.acorte,
        power: .8 + .2 * t,
        tail: .12,
        swell: .7 + .3 * t,
        time: this.time,
        alpha: 1
      }), this.cohete.mesh.zIndex = -this.regla.caster.z + .01, M(this.resplandor, a, o, r * 3.4 * t, .32 * t), M(this.luz, a, o, r * 1.6 * t, .5 * t), this.resplandor.zIndex = this.luz.zIndex = -this.regla.caster.z + .005, this.emitirMecha(e, {
        ...n,
        x: a,
        y: o
      }, r, .5 + t)
    }
    alSalir() {
      this.fase = `vuelo`;
      let e = this.boca();
      this.alturaSalida = e.altura, this.ctx.fx.flash(J.flash, .06, .1);
      let t = h(),
        n = e.scale;
      this.ctx.fx.particles.burst(10, () => {
        let r = C(0, Math.PI * 2),
          i = C(60, 140) * n;
        return {
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * n,
          gravity: 300 * n,
          drag: 2,
          life: C(.25, .4),
          scaleFrom: .1 * n,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: S(J.brasas),
          blend: `add`,
          depthScale: n
        }
      })
    }
    dibujarVuelo(e) {
      let t = this.enPantallaDelCohete(),
        n = this.direccionEnPantalla(this.regla.at(this.regla.recorrido)),
        r = this.size * t.scale,
        i = .55 + .25 * Math.sin(this.time * 31);
      this.cohete.draw({
        x: t.x,
        y: t.y,
        radius: r,
        dirX: n.x,
        dirY: n.y,
        acorte: n.acorte,
        power: 1,
        tail: .55,
        swell: i,
        time: this.time,
        alpha: 1
      });
      let a = this.regla.at(this.regla.recorrido).z;
      this.cohete.mesh.zIndex = -a + .01, M(this.resplandor, t.x, t.y + 3 * t.scale, r * 4, .4), M(this.luz, t.x, t.y, r * 1.8, .55 + .15 * Math.sin(this.time * 41)), this.resplandor.zIndex = this.luz.zIndex = -a + .005, this.emitirEstela(e, t, n, r)
    }
    explotar(e, t) {
      this.fase = `estallido`, this.te = 0;
      let n = t ? O(t) : null,
        r = n?.en ?? e;
      this.centro = r, this.alturaCentro = n?.altura ?? Y.alturaLlegada, this.cohete.hide(), this.resplandor.visible = !1, this.luz.visible = !1;
      let i = this.regla;
      for (let e of i.golpeados) e.flashTint(J.golpe, .18);
      let a = i.golpeados.length > 0;
      this.ctx.fx.flash(J.flash, a ? .14 : .08, .1), this.ctx.fx.shake(a ? i.fuerte ? 6 : 5 : 3, .18), this.piso.setShape({
        center: r,
        half: i.radio + 16,
        radio: i.radio
      }), this.crisantemo(a ? 1 : .7)
    }
    dibujarEstallido(e) {
      let t = Y,
        n = this.te,
        r = F(this.ctx.fx.camX, this.centro, this.alturaCentro),
        i = N(this.ctx.fx.camX, this.centro, this.regla.radio);
      this.estallido.draw(r.x, r.y, i * 1.12, .9, f(n / t.estallido)), this.estallido.mesh.zIndex = -this.centro.z + .02;
      let a = 1 - f(n / t.fogonazo),
        o = d(f(n / .08));
      M(this.fogonazo, r.x, r.y + 2 * r.scale, i * 2.6 * (.6 + .4 * o), .55 * a), M(this.luz, r.x, r.y, i * 1.1 * o, .8 * a * a), this.fogonazo.zIndex = this.luz.zIndex = -this.centro.z + .015, this.crepitar(e, r, i);
      let s = f((n - t.chamuscadoQueda) / t.chamuscadoSeVa);
      return this.piso.draw({
        open: d(f(n / .1)),
        heat: Math.exp(-n / .7),
        scorch: d(f(n / .18)),
        fade: s,
        ring: n / t.anillo,
        ringMax: this.regla.radio,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), s >= 1 && n >= Math.max(t.estallido, t.crepita)
    }
    dibujarApagado() {
      let e = f(this.te / Y.apagado),
        t = this.apagadoEn;
      if (!t) return !0;
      let n = this.size * t.scale * (1 - e);
      return this.cohete.draw({
        x: t.x,
        y: t.y,
        radius: n,
        dirX: 1,
        dirY: 0,
        acorte: 1,
        power: 1 - e,
        tail: .2,
        swell: 0,
        time: this.time,
        alpha: 1 - e
      }), M(this.resplandor, t.x, t.y, n * 3, .3 * (1 - e)), M(this.luz, t.x, t.y, n * 1.5, .5 * (1 - e)), e >= 1
    }
    deshacer() {
      this.cohete.hide(), this.resplandor.visible = !1, this.luz.visible = !1;
      let e = this.boca(),
        t = h(),
        n = e.scale;
      this.ctx.fx.particles.burst(12, () => ({
        texture: t.spark,
        x: e.x,
        y: e.y,
        vx: C(-50, 50) * n,
        vy: C(-70, 0) * n,
        gravity: 320 * n,
        drag: 1.5,
        life: C(.3, .5),
        scaleFrom: .08 * n,
        scaleTo: 0,
        alphaFrom: 1,
        alphaTo: 0,
        tint: S(J.brasas),
        blend: `add`,
        depthScale: n
      }))
    }
    boca() {
      let {
        boca: e,
        altura: t
      } = D(this.regla.caster, this.regla.dir, this.ctx.fx.camX);
      return {
        ...F(this.ctx.fx.camX, e, t),
        altura: t
      }
    }
    enPantallaDelCohete() {
      let e = this.regla,
        t = c(this.alturaSalida, Y.alturaLlegada, P(e.recorrido, e.largo));
      return F(this.ctx.fx.camX, e.at(e.recorrido), t)
    }
    direccionEnPantalla(e) {
      let t = this.ctx.fx.camX,
        n = this.regla.dir,
        r = i(e.x, e.z, t),
        a = i(e.x + n.x * 40, e.z + n.z * 40, t),
        o = Math.hypot(a.sx - r.sx, a.sy - r.sy) || 1;
      return {
        x: (a.sx - r.sx) / o,
        y: (a.sy - r.sy) / o,
        acorte: Math.max(.3, Math.min(1, o / (40 * r.scale)))
      }
    }
    emitirMecha(e, t, n, r) {
      let i = h(),
        a = t.scale;
      for (this.acc.mecha += e * Y.mecha * r; this.acc.mecha >= 1;) --this.acc.mecha, this.ctx.fx.particles.spawn({
        texture: i.spark,
        x: t.x + C(-n, n),
        y: t.y + C(-n, n) * .6,
        vx: C(-70, 70) * a,
        vy: C(-140, -40) * a,
        gravity: 420 * a,
        drag: 1.2,
        life: C(.2, .42),
        scaleFrom: C(.05, .09) * a,
        scaleTo: 0,
        alphaFrom: 1,
        alphaTo: 0,
        tint: S(J.brasas),
        blend: `add`,
        depthScale: a
      }), Math.random() < .3 && k(this.ctx.fx, t.x, t.y, a, {
        tinte: J.lengua,
        luz: J.luz,
        tam: .14,
        vida: .2
      })
    }
    emitirEstela(e, t, n, r) {
      let i = h(),
        a = t.scale;
      for (this.acc.estela += e * Y.estela; this.acc.estela >= 1;) {
        --this.acc.estela;
        let e = C(.5, 2.2) * r,
          o = C(-.6, .6) * r,
          s = t.x - n.x * e - n.y * o,
          c = t.y - n.y * e + n.x * o,
          l = Math.random() < .6;
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: s,
          y: c,
          vx: -n.x * C(10, 50) * a + C(-25, 25) * a,
          vy: l ? C(-120, -50) * a : C(-20, 20) * a,
          gravity: (l ? 260 : 380) * a,
          drag: 1.4,
          life: C(.3, .55),
          scaleFrom: C(.07, .13) * a,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: S(J.brasas),
          blend: `add`,
          depthScale: a
        }), Math.random() < .18 && k(this.ctx.fx, s, c, a, {
          tinte: J.lengua,
          luz: J.luz,
          tam: .16,
          vida: .2
        })
      }
    }
    crisantemo(e) {
      let t = h(),
        n = this.ctx.fx,
        r = F(n.camX, this.centro, this.alturaCentro),
        i = r.scale,
        a = N(n.camX, this.centro, this.regla.radio);
      n.particles.burst(Math.round(48 * e), () => {
        let e = C(0, Math.PI * 2),
          n = C(170, 360) * i;
        return {
          texture: t.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .8 - 50 * i,
          gravity: 360 * i,
          drag: 1.7,
          life: C(.45, .85),
          scaleFrom: C(.09, .15) * i,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: S(J.brasas),
          blend: `add`,
          depthScale: i
        }
      }), n.particles.burst(Math.round(14 * e), () => {
        let e = C(0, Math.PI * 2),
          n = C(120, 220) * i;
        return {
          texture: t.disc,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .75,
          gravity: 160 * i,
          drag: 2.4,
          life: C(.3, .5),
          scaleFrom: .14 * i,
          scaleTo: .03 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: S(J.estrellas),
          blend: `add`,
          depthScale: i
        }
      });
      for (let t = 0; t < Math.round(10 * e); t++) k(n, r.x, r.y, i, {
        tinte: J.lengua,
        luz: J.luz,
        tam: .3,
        vida: .32,
        abre: a * 1.6
      });
      A(n, r.x, r.y - 6 * i, i, {
        n: Math.round(5 * e),
        tinte: J.hollin,
        alfa: .4,
        tam: a / 60,
        vel: 50,
        vida: .8
      })
    }
    crepitar(e, t, n) {
      let r = this.te;
      if (r < .12 || r > Y.crepita) return;
      let i = h(),
        a = t.scale;
      for (this.acc.crepita += e * 34; this.acc.crepita >= 1;) {
        --this.acc.crepita;
        let e = C(0, Math.PI * 2),
          r = Math.sqrt(Math.random()) * n;
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: t.x + Math.cos(e) * r,
          y: t.y + Math.sin(e) * r * .7 - C(0, 14) * a,
          vx: 0,
          vy: -20 * a,
          life: C(.08, .14),
          scaleFrom: .16 * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: S(J.estrellas),
          blend: `add`,
          depthScale: a
        })
      }
    }
  };

function Z(e, t, n, r, i) {
  let a = new z(e, t, n, r, H);
  return i?.(a), l(e).add(a), !0
}
var Q = {
  ...e,
  cast: (e, t, n, r) => Z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= B.minimo && t <= v(e) * .9,
    alcanzaAire: !0
  }
};

function $(e, t, n, i) {
  let a = v(t) || 210,
    s = R(e.pos, n, a, i, B.minimo),
    c = _(e.pos, s, i),
    l = Math.min(o(e.pos, s), r(e.pos, c, a, e.mapa));
  return {
    dir: c,
    largo: l,
    centro: {
      x: e.pos.x + c.x * l,
      z: e.pos.z + c.z * l
    }
  }
}
var te = {
  ...Q,
  cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new X(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = $(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, x(B.radioCohete)), e.target(a.centro, a.dir, n.radio ?? 35, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = $(e.caster, e.move, e.cursor, e.toCursor);
      return y(e, B.contacto, e.caster.pos, t.dir, t.largo, () => B.radioCohete + a.bodyRadius) || b(e, B.contacto, t.centro, e.move.radio ?? 35)
    }
  }
};
export {
  te as
  default, X as FireOrbArt
};