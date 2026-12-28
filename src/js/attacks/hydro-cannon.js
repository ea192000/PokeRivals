import { prHydroCannon as e, Mi as t } from "/js/rules/regions.js";
import { ja as n, uo as r, zi as i } from "/js/rules/regions.js";
import { gt as a, o, t as s } from "/js/game/curves.js";
import { _ as c, o as l, t as u, u as d } from "/js/game/textures.js";
import { n as f, t as p } from "/js/effects/range.js";
import { s as m, r as h, o as g } from "/js/game/indicator-shapes.js";
import { n as _ } from "/js/game/visual-random.js";
import { t as v } from "/js/game/water-puddle.js";
import { n as y, r as b } from "/js/game/shader-mesh.js";
import { i as x } from "/js/effects/beam-shared.js";
import { t as S } from "/js/effects/target-center.js";
import { t as C } from "/js/rules/rule-visual.js";
import { t as w } from "/js/effects/splash-crown.js";
import { n as T } from "/js/effects/ultimates.js";
import { t as E } from "/js/effects/ultimates-visual.js";
import { n as D } from "/js/effects/power-light.js";
import { t as O } from "/js/effects/recharge.js";
import { t as k } from "/js/effects/visual-clock.js";
import { a as A } from "/js/rules/orb-to-point-rule.js";
import { t as j } from "/js/effects/hydro-cannon-shared.js";
import { t as M } from "/js/rules/hydro-cannon-rule.js";
var N = 8;

function P(e) {
  let t = e.radius * 1.25,
    n = -(e.radius * e.stretch + e.tail + N),
    r = e.radius * e.stretch * 1.15 + N,
    i = -(t + N),
    a = t + N,
    o = Math.cos(e.angle),
    s = Math.sin(e.angle),
    c = (t, n) => [e.x + t * o - n * s, e.y + t * s + n * o];
  return {
    positions: new Float32Array([...c(n, i), ...c(r, i), ...c(r, a), ...c(n, a)]),
    uvs: new Float32Array([n, i, r, i, r, a, n, a])
  }
}
var F = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;
uniform float uTail;
uniform float uStretch;
uniform float uSpin;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DEEP  = vec3(0.04, 0.22, 0.50);
const vec3 WATER = vec3(0.18, 0.55, 0.92);
const vec3 CYAN  = vec3(0.45, 0.85, 1.00);
const vec3 FOAM  = vec3(0.92, 0.97, 1.00);

${d}
${l}

void main() {
  // marco de la bala: x hacia adelante, y de costado (en pantalla, y hacia abajo)
  vec2 p = vec2(vUV.x / uStretch, vUV.y) / uR;
  float t = uTime;
  float d = length(p);
  vec3 pc = vec3(0.0);
  float a = 0.0;
  // ---- la esfera ----
  float edgeN = fbm(vec2(atan(p.y, p.x) * 3.0 + uSeed, t * 2.5));
  float rim = 1.0 + (edgeN - 0.5) * 0.16;
  if (d < rim * 1.08) {
    float dd = min(d / rim, 0.999);
    vec3 n = vec3(p / rim, sqrt(1.0 - dd * dd));
    // la superficie gira alrededor del eje de vuelo y corre hacia atrás
    float ang = atan(n.y, n.z);
    float w = fbm(vec2(ang * 1.6 + t * uSpin + uSeed, n.x * 2.2 + t * 1.5));
    float w2 = fbm(vec2(ang * 3.4 - t * uSpin * 1.3, n.x * 4.5 + w * 2.0 + t * 2.4));
    vec3 L = normalize(vec3(-0.45, -0.6, 0.66));
    vec3 nn = normalize(n + vec3(0.0, (w - 0.5) * 0.5, (w2 - 0.5) * 0.4));
    float dif = clamp(dot(nn, L), 0.0, 1.0);
    float fres = pow(1.0 - nn.z, 2.4);
    float spec = pow(max(dot(reflect(-L, nn), vec3(0.0, 0.0, 1.0)), 0.0), 34.0);
    vec3 col = mix(DEEP, WATER, 0.25 + 0.6 * dif + 0.2 * w);
    // cáusticas: crestas de luz cian que se retuercen dentro del agua
    float caus = smoothstep(0.62, 0.8, w2) * (0.4 + 0.6 * dif);
    col = mix(col, CYAN, caus * 0.55 + fres * 0.45);
    // espuma en la cara que empuja y en el borde
    float push = smoothstep(0.35, 0.95, n.x) * smoothstep(0.45, 0.7, w + (w2 - 0.5) * 0.4);
    col = mix(col, FOAM, clamp(push * 0.8 + fres * fres * 0.3, 0.0, 1.0));
    col += vec3(1.0) * spec * 0.85;
    float body = 1.0 - smoothstep(0.88, 1.0, d / rim);
    pc = min(col, vec3(1.0)) * body;
    a = body;
  }
  // ---- la estela: rocío que se abre detrás y se deshace ----
  if (vUV.x < 0.0 && uTail > 1.0) {
    float along = clamp(-vUV.x / (uTail + uR * uStretch), 0.0, 1.0);
    float ancho = uR * (0.95 - 0.35 * along) * (1.0 + 0.5 * along);
    float across = abs(vUV.y) / max(ancho, 1.0);
    float n = fbm(vec2(vUV.x * 0.06 + t * 9.0 + uSeed, vUV.y * 0.09));
    float n2 = noise(vec2(vUV.x * 0.15 + t * 14.0, vUV.y * 0.22 - uSeed));
    float dens = (1.0 - smoothstep(0.35, 1.0, across + (n - 0.5) * 0.6)) * pow(1.0 - along, 1.5) * smoothstep(0.25, 0.75, n + n2 * 0.4);
    vec3 col = mix(CYAN, FOAM, 0.5 + 0.5 * n2);
    float ta = dens * 0.7 * (1.0 - a);
    pc += col * ta;
    a += ta;
  }
  finalColor = vec4(pc, clamp(a, 0.0, 1.0)) * uAlpha * uColor;
}
`,
  I = class extends y {
    constructor(e = Math.random() * 50) {
      let t = P({
        x: 0,
        y: 0,
        radius: 1,
        angle: 0,
        tail: 0,
        stretch: 1
      });
      super(new c({
        positions: t.positions,
        uvs: t.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: F,
        name: `hydro-cannon-ball`,
        grupo: `cannonballUniforms`,
        uniforms: {
          uR: b(1),
          uTail: b(0),
          uStretch: b(1),
          uSpin: b(1),
          uTime: b(0),
          uSeed: b(e),
          uAlpha: b(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = P(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uR = e.radius, r.uTail = e.tail, r.uStretch = e.stretch, r.uSpin = e.spin, r.uTime = e.time, r.uAlpha = e.alpha
    }
  },
  L = {
    drops: [15398655, 10475775, 4892912, 2783440],
    mist: [15398655, 13625855, 11918591],
    glow: 4892912
  },
  R = {
    sube: .14,
    rompe: .16,
    rota: .55,
    apaga: .42,
    fin: .8,
    radioDesde: .6,
    radioHasta: 1.2,
    alto: 2.3,
    abre: .5
  },
  z = {
    abre: .22,
    quieto: 1.5,
    filtra: 1.5
  },
  B = {
    alto: .55,
    bala: 1.15
  },
  V = class extends C {
    bala = this.pieza(new I);
    coronaAtras = this.pieza(new w(-1));
    coronaAdelante = this.pieza(new w(1));
    charco = this.pieza(new v);
    luz;
    recarga;
    reloj = new k;
    acc = {
      junta: 0,
      vuelo: 0
    };
    estallido = null;
    salio = !1;
    ahogada = !1;
    ultimo = null;
    constructor(e, t) {
      super(e, t), this.luz = this.pieza(new D(e, t.caster, {
        halo: L.glow,
        nucleo: 13625855,
        sombra: 264726
      })), (this.caster.container.parent ?? e.fx.world).addChild(this.coronaAtras.mesh, this.coronaAdelante.mesh), e.fx.world.addChild(this.bala.mesh), e.fx.floor.addChild(this.charco.mesh), this.recarga = this.pieza(new O(e, this.caster))
    }
    alFase(e) {
      e.nombre === `ahogo` ? this.fizzle() : e.nombre === `suelta` ? this.disparo() : e.nombre === `estalla` && e.en ? this.reventar(e.en, e.a) : e.nombre === `apaga` ? this.bala.hide() : e.nombre === `listo` && this.recarga.end()
    }
    dibujar(e) {
      if (this.reloj.avanzar(this.regla, e), this.ahogada) return !0;
      let t = this.regla;
      t.fase === `carga` && this.dibujarCarga(e), this.luz.update(e), t.fase === `vuelo` && this.dibujarVuelo(e), t.fase === `recarga` && this.recarga.update(e, T(t.t, t.salioEn));
      let n = this.dibujarEstallido(e);
      return t.fase === `fin` && n
    }
    boca() {
      let e = this.caster,
        t = this.regla.bala.dir,
        i = r.bodyRadius + j.radioBala * .6,
        a = n(e.x + t.x * i, e.z + t.z * i, this.ctx.fx.camX);
      return {
        x: a.sx,
        y: a.sy - x(e) * B.alto * a.scale,
        s: a.scale
      }
    }
    anguloEnPantalla(e) {
      let t = this.regla.bala.dir,
        r = n(e.x, e.z, this.ctx.fx.camX),
        i = n(e.x + t.x * 40, e.z + t.z * 40, this.ctx.fx.camX);
      return Math.atan2(i.sy - r.sy, i.sx - r.sx)
    }
    dibujarCarga(e) {
      let t = s(this.reloj.t / j.carga),
        n = this.boca(),
        r = j.radioBala * B.bala * n.s * (.2 + .8 * o(t)) * (.95 + .05 * Math.sin(this.time * 31));
      this.bala.draw({
        x: n.x,
        y: n.y,
        radius: r,
        angle: this.anguloEnPantalla(this.caster.pos),
        tail: 0,
        stretch: 1,
        spin: 4 + 6 * t,
        time: this.time,
        alpha: 1
      }), this.ultimo = {
        x: n.x,
        y: n.y,
        r
      }, this.luz.cargar(t);
      let i = u();
      for (this.acc.junta += e * (80 + 120 * t); this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = Math.random() * Math.PI * 2,
          t = (40 + Math.random() * 40) * n.s,
          r = .22 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .5 ? i.drop : i.streak,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t / r,
          vy: -Math.sin(e) * t * .8 / r,
          life: r,
          scaleFrom: .2 * n.s,
          scaleTo: .08 * n.s,
          alphaFrom: .5,
          alphaTo: 1,
          tint: _(L.drops),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: n.s
        })
      }
      this.ctx.fx.shake(.4 + 1.6 * t * t, .05)
    }
    dibujarVuelo(e) {
      let t = this.regla.bala,
        r = t.at(t.recorrido),
        i = n(r.x, r.z, this.ctx.fx.camX),
        a = i.sy - x(this.caster) * B.alto * i.scale,
        o = j.radioBala * B.bala * i.scale,
        s = Math.min(t.recorrido * i.scale, o * 3.2);
      this.bala.draw({
        x: i.sx,
        y: a,
        radius: o,
        angle: this.anguloEnPantalla(r),
        tail: s,
        stretch: 1.18,
        spin: 3,
        time: this.time,
        alpha: 1
      }), this.ultimo = {
        x: i.sx,
        y: a,
        r: o
      };
      let c = u();
      for (this.acc.vuelo += e * 140; this.acc.vuelo >= 1;) {
        --this.acc.vuelo;
        let e = i.scale;
        this.ctx.fx.particles.spawn({
          texture: c.drop,
          x: i.sx + (Math.random() - .5) * o,
          y: a + (Math.random() - .5) * o,
          vx: (Math.random() - .5) * 60 * e,
          vy: -(20 + Math.random() * 50) * e,
          gravity: 520 * e,
          life: .35 + Math.random() * .2,
          scaleFrom: (.14 + Math.random() * .1) * e,
          scaleTo: .05 * e,
          alphaFrom: .9,
          alphaTo: 0,
          tint: _(L.drops),
          faceVelocity: !0,
          depthScale: e
        })
      }
    }
    disparo() {
      this.salio = !0, this.luz.soltar();
      let e = this.boca();
      this.ctx.fx.shake(6, .2);
      let t = u(),
        n = this.anguloEnPantalla(this.caster.pos);
      this.ctx.fx.particles.burst(20, () => {
        let r = n + Math.PI + (Math.random() - .5) * 2.4,
          i = (90 + Math.random() * 140) * e.s,
          a = (.25 + Math.random() * .2) * e.s;
        return {
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .7,
          drag: 3,
          life: .4 + Math.random() * .2,
          scaleFrom: a,
          scaleTo: a * 2.2,
          alphaFrom: .6,
          alphaTo: 0,
          tint: _(L.mist),
          rotation: Math.random() * 6.28,
          depthScale: e.s
        }
      })
    }
    reventar(e, t) {
      let r = t ? S(t) : null,
        i = r?.en ?? e;
      this.estallido = {
        at: i,
        e: 0
      }, this.bala.hide();
      let a = this.regla.bala.fuerte;
      this.ctx.fx.shake(a ? 12 : 10, .34), this.luz.impactar(i, r?.altura ?? 18, a);
      let o = E(i, this.regla.bala.radio, this.ctx.fx.camX),
        s = o.scale,
        c = u(),
        l = r ? {
          x: r.pantalla.x,
          y: r.pantalla.y,
          r: 10 * s
        } : this.ultimo ?? {
          x: o.x,
          y: o.y - 20 * s,
          r: 10
        };
      this.ctx.fx.particles.burst(52, () => {
        let e = Math.random() * Math.PI * 2,
          t = (120 + Math.random() * 260) * s;
        return {
          texture: c.drop,
          x: l.x + (Math.random() - .5) * l.r,
          y: l.y + (Math.random() - .5) * l.r,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6 - 140 * s,
          gravity: 620 * s,
          life: .55 + Math.random() * .35,
          scaleFrom: (.2 + Math.random() * .16) * s,
          scaleTo: .06 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(L.drops),
          faceVelocity: !0,
          depthScale: s
        }
      }), this.ctx.fx.smoke.burst(22, () => {
        let e = Math.random() * Math.PI * 2,
          t = n(i.x + Math.cos(e) * o.rx / s, i.z + Math.sin(e) * o.rx / s, this.ctx.fx.camX),
          r = (.4 + Math.random() * .3) * s;
        return {
          texture: c.puff,
          x: o.x,
          y: o.y - 6 * s,
          vx: (t.sx - o.x) * 2.4,
          vy: (t.sy - o.y) * 2.4 - 30 * s,
          drag: 2.4,
          life: .7 + Math.random() * .4,
          scaleFrom: r,
          scaleTo: r * 2.4,
          alphaFrom: .55,
          alphaTo: 0,
          tint: _(L.mist),
          rotation: Math.random() * 6.28,
          depthScale: s
        }
      });
      for (let e = 0; e < 4; e++) this.ctx.fx.lens.add({
        x: o.x + (Math.random() - .5) * 420,
        y: 40 + Math.random() * Math.max(60, o.y - 40),
        r: 12 + Math.random() * 18,
        slide: Math.random() < .4 ? 14 + Math.random() * 24 : 0,
        life: 1 + Math.random() * 1
      })
    }
    dibujarEstallido(e) {
      let t = this.estallido;
      if (!t) return !this.salio || this.regla.fase === `fin`;
      t.e += e;
      let n = t.e,
        r = this.regla.bala.radio,
        i = E(t.at, r, this.ctx.fx.camX);
      if (n < R.fin) {
        let e = R,
          a = 1 - (1 - s(n / e.sube)) ** 3,
          o = e.radioDesde + (e.radioHasta - e.radioDesde) * (1 - (1 - s(n / e.fin)) ** 2),
          c = {
            x: i.x,
            y: i.y,
            radius: i.rx * o,
            squash: i.squash,
            height: i.rx * e.alto * a * (1 - .3 * s((n - e.rompe) / (e.fin - e.rompe))),
            flare: e.abre,
            breakup: s((n - e.rompe) / (e.rota - e.rompe)),
            time: this.time,
            alpha: 1 - s((n - e.apaga) / (e.fin - e.apaga))
          };
        this.coronaAtras.draw(c), this.coronaAdelante.draw(c), this.coronaAtras.mesh.zIndex = -t.at.z - r * .6, this.coronaAdelante.mesh.zIndex = -t.at.z + r * .6
      } else this.coronaAtras.hide(), this.coronaAdelante.hide();
      let a = s((n - z.quieto) / z.filtra);
      return this.charco.draw({
        center: t.at,
        radio: r * 1.3,
        camX: this.ctx.fx.camX,
        time: this.time,
        spread: o(s(n / z.abre)),
        dry: a,
        foam: Math.max(0, 1 - n / .6),
        alpha: 1
      }), n >= R.fin && a >= 1
    }
    fizzle() {
      this.ahogada = !0, this.luz.cortar(), this.bala.hide();
      let e = this.ultimo ?? this.boca(),
        t = this.caster.depthScale,
        n = u();
      this.ctx.fx.particles.burst(18, () => {
        let r = Math.random() * Math.PI * 2,
          i = (60 + Math.random() * 100) * t;
        return {
          texture: n.drop,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * t,
          gravity: 500 * t,
          life: .4,
          scaleFrom: .16 * t,
          scaleTo: .05 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: _(L.drops),
          faceVelocity: !0,
          depthScale: t
        }
      })
    }
  };

function H(e, t, n, r, i) {
  let o = new M(e, t, n, r);
  return i?.(o), a(e).add(o), !0
}
var U = {
  ...e,
  cast: (e, t, n, r) => H(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= j.minimo && t <= p(e) * .85
  }
};

function W(e, n, r, a) {
  let o = p(n) || 250,
    s = A(e.pos, r, o, a, j.minimo),
    c = f(e.pos, s, a),
    l = Math.min(i(e.pos, s), t(e.pos, c, o, e.mapa));
  return {
    dir: c,
    largo: l,
    centro: {
      x: e.pos.x + c.x * l,
      z: e.pos.z + c.z * l
    }
  }
}
var G = {
  ...U,
  cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new V(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = W(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, g(j.radioBala)), e.target(a.centro, a.dir, n.radio ?? 40, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = W(e.caster, e.move, e.cursor, e.toCursor);
      return m(e, j.contacto, e.caster.pos, t.dir, t.largo, () => j.radioBala + r.bodyRadius) || h(e, j.contacto, t.centro, e.move.radio ?? 40)
    }
  }
};
export {
  G as
  default, I as WaterBall
};