import { prWaterSpout as e } from "/js/rules/regions.js";
import { gt as t, n, o as r, t as i } from "/js/game/curves.js";
import { o as a, s as o, t as s, u as c } from "/js/game/textures.js";
import { t as l } from "/js/effects/range.js";
import { l as u } from "/js/rules/rules.js";
import { n as d, t as f } from "/js/game/visual-random.js";
import { t as p } from "/js/game/water-puddle.js";
import { r as m } from "/js/game/shader-mesh.js";
import { i as h } from "/js/effects/beam-shared.js";
import { t as g } from "/js/rules/rule-visual.js";
import { r as _ } from "/js/effects/orb-shared.js";
import { n as v } from "/js/effects/power-light.js";
import { t as y } from "/js/effects/snow-column.js";
import { n as b } from "/js/effects/landing.js";
import { t as x } from "/js/effects/floor-disc.js";
import { i as S, n as C, r as w, t as T } from "/js/rules/area-by-life-rule.js";
import { mojarPantalla } from "/js/effects/water-lens.js";
var E = {
    carga: .74,
    viaje: .17,
    recupera: .15,
    empuje: 44,
    aturdimiento: .3,
    contacto: `emerger`,
    radio: 66
  },
  D = E.radio,
  O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uH;
uniform float uFront;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGrow;
uniform float uFall;
uniform vec4 uColor;

const vec3 HONDO = vec3(0.10, 0.33, 0.70);
const vec3 AGUA = vec3(0.24, 0.60, 0.92);
const vec3 CIELO = vec3(0.58, 0.86, 1.00);
const vec3 ESPUMA = vec3(0.92, 0.97, 1.00);

${c}
${o}

void main() {
  float X = vUV.x;
  float Y = vUV.y;
  float t = uTime;
  float side = uFront > 0.5 ? 1.0 : -1.0;
  float z0 = side * sqrt(max(0.0, 1.0 - min(1.0, X * X)));
  float h0 = (z0 * uK - Y) / uH;
  // la silueta: base que se abre en espuma, cintura que sube recta y corona que se abre arriba; los costados laten
  float wob = (fbm(vec2(h0 * 3.2 - t * 3.6, uSeed)) - 0.5) * 0.32;
  float r = 0.82 + 0.75 * (1.0 - smoothstep(0.0, 0.14, h0)) + 0.85 * smoothstep(0.66, 1.0, h0) + wob;
  r *= 1.0 - 0.35 * uFall * (1.0 - smoothstep(0.0, 0.2, h0));
  float xs = X / r;
  float inside = 1.0 - abs(xs);
  float z = side * sqrt(max(0.0, 1.0 - min(1.0, xs * xs)));
  float h = (z * uK * r - Y) / uH;
  float th = atan(xs, z);
  // el agua sube: relieve que corre hacia arriba a dos velocidades, vetas finas y burbujas de espuma
  float flujo = fbm(vec2(th * 1.5 + uSeed, h * 4.2 - t * 7.0));
  float veta = fbm(vec2(th * 5.5 - uSeed, h * 1.3 - t * 10.0));
  float burb = fbm(vec2(th * 3.2 + uSeed * 1.7, h * 7.5 - t * 9.0));
  float borde = smoothstep(0.0, 0.32, inside + (flujo - 0.5) * 0.38);
  float base = smoothstep(-0.04, 0.04, h);
  float tope = mix(1.0, 0.3, uFall);
  float corona = 1.0 - smoothstep(tope - 0.24, tope + 0.04, h + (burb - 0.5) * 0.45);
  float sube = 1.0 - smoothstep(uGrow - 0.1, uGrow, h);
  float a0 = borde * base * corona * sube * (0.8 + 0.28 * flujo) * step(-0.2, inside);
  // luz de volumen: la normal sale del cilindro más el relieve; Fresnel celeste en los costados
  float nx = xs + (veta - 0.5) * 0.55;
  float luz = clamp(0.55 - nx * 0.4 + z * 0.35, 0.0, 1.0);
  float brillo = pow(clamp(1.0 - abs(nx + 0.4 - (veta - 0.5) * 0.3), 0.0, 1.0), 16.0) * (0.55 + 0.45 * flujo);
  float fresnel = pow(1.0 - clamp(inside, 0.0, 1.0), 2.4);
  vec3 col = mix(HONDO, AGUA, luz);
  col = mix(col, CIELO, fresnel * 0.55);
  float espuma = clamp(smoothstep(0.58, 0.95, h) * 0.85 + (1.0 - smoothstep(0.0, 0.12, h)) * 0.75 + smoothstep(0.64, 0.82, burb) * 0.45, 0.0, 1.0);
  col = mix(col, ESPUMA, espuma);
  col += ESPUMA * brillo * 0.7 * (1.0 - espuma);
  if (uFront < 0.5) col *= 0.84;
  float alpha = clamp(a0 * (uFront > 0.5 ? 0.8 : 0.94), 0.0, 1.0);
  finalColor = vec4(col * alpha, alpha) * uAlpha * uColor;
}
`,
  k = {
    wide: 2.4,
    top: 1.2,
    bottom: 1.9
  },
  A = class extends y {
    constructor(e, t) {
      super({
        fragment: O,
        name: `water-spout-geyser`,
        uniforms: {
          uK: m(.5),
          uH: m(4),
          uFront: m(+!!e),
          uTime: m(0),
          uSeed: m(t),
          uAlpha: m(1),
          uGrow: m(0),
          uFall: m(0)
        }
      })
    }
    draw(e) {
      let t = this.placeColumn(e, k);
      if (!t) return;
      let n = this.u;
      n.uK = t.ry / t.rx, n.uH = t.hs / t.rx, n.uTime = e.time, n.uAlpha = e.alpha, n.uGrow = e.grow, n.uFall = e.fall
    }
  },
  j = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uCarga;
uniform float uPower;
uniform float uFade;
uniform vec4 uColor;
${c}
${a}

const vec3 HONDO = vec3(0.08, 0.26, 0.55);
const vec3 AGUA = vec3(0.22, 0.56, 0.88);
const vec3 ESPUMA = vec3(0.90, 0.97, 1.00);

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float n = fbm(d * 2.3 + vec2(uSeed, uTime * 0.35));
  // la arena mojada desde abajo: el borde se mueve con el ruido pero no cambia de radio
  float mojado = 1.0 - smoothstep(0.9, 1.02, r + (n - 0.5) * 0.08);
  float franja = exp(-pow((r - 1.0) / (0.075 + 0.02 * sin(uTime * 7.0)), 2.0)) * (0.55 + 0.5 * n);
  // borbotones: celdas que revientan cada vez más seguido a medida que se acerca el golpe
  vec2 g = d * 4.6 + uSeed;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5 - (hash2(id) - 0.5) * 0.5;
  float h = hash(id);
  float ritmo = 1.4 + 3.2 * uCarga + h * 1.5;
  float fase = fract(uTime * ritmo + h * 7.0);
  float burbuja = (1.0 - smoothstep(0.02, 0.06 + 0.16 * fase, length(f))) * step(0.5 - 0.3 * uCarga, h) * (1.0 - fase) * mojado;
  float anillo = exp(-pow((length(f) - 0.2 * fase) / 0.035, 2.0)) * step(0.5 - 0.3 * uCarga, h) * (1.0 - fase) * mojado * 0.6;
  float aMoj = mojado * (0.18 + 0.24 * uCarga) * (0.7 + 0.5 * n) * (0.7 + 0.3 * uPower);
  float aFr = franja * (0.35 + 0.45 * uCarga);
  float aBu = clamp(burbuja + anillo, 0.0, 1.0) * (0.5 + 0.5 * uCarga);
  vec3 col = mix(HONDO, AGUA, n) * aMoj;
  float a = aMoj;
  col = mix(AGUA, ESPUMA, 0.6 + 0.4 * n) * aFr + col * (1.0 - aFr);
  a = aFr + a * (1.0 - aFr);
  col = ESPUMA * aBu + col * (1.0 - aBu);
  a = aBu + a * (1.0 - aBu);
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = (1.0 - uFade) * edge;
  finalColor = vec4(col * k, a * k) * uColor;
}
`,
  M = class extends x {
    constructor(e = Math.random() * 50) {
      super({
        fragment: j,
        name: `water-spout-floor`,
        uniforms: {
          uHalf: m(1),
          uRadio: m(1),
          uTime: m(0),
          uSeed: m(e),
          uCarga: m(0),
          uPower: m(1),
          uFade: m(0)
        }
      })
    }
    draw(e) {
      this.colocar(e.centro, e.radio, e.camX, e.fade < 1) && (this.u.uTime = e.time, this.u.uCarga = e.carga, this.u.uPower = e.power, this.u.uFade = e.fade)
    }
  },
  N = {
    hondo: 2060226,
    agua: 4169704,
    celeste: 10475775,
    espuma: 15399167,
    bruma: 13231871,
    casterTint: 8373503,
    gotas: [4169704, 8374527, 15399167]
  },
  P = {
    sube: .12,
    sostiene: .34,
    cae: .42,
    altoMin: 62,
    altoMax: 118,
    chorro: 74,
    radioChorro: 7,
    charco: 1.6,
    seca: 1.9
  },
  F = [{
    d: 0,
    a: 0,
    r: .4,
    alto: 1,
    retraso: 0
  }, ...[0, 1, 2, 3, 4].map(e => ({
    d: .63,
    a: e / 5 * Math.PI * 2 + .4,
    r: .3,
    alto: .68 + e % 2 * .08,
    retraso: .025 * (1 + e % 3)
  }))],
  I = class extends g {
    piso = this.pieza(new M);
    charco = this.pieza(new p);
    chorro;
    geiseres;
    golpeEn = null;
    apagadoEn = null;
    soltoEn = null;
    fuerza = 1;
    acc = {
      gotas: 0,
      vena: 0
    };
    luz;
    constructor(e, t) {
      super(e, t);
      let n = t.caster.container.parent ?? e.fx.world,
        r = Math.random() * 40;
      this.chorro = [this.pieza(new A(!1, r + 3)), this.pieza(new A(!0, r + 3))], this.geiseres = F.map((e, n) => {
        let i = {
          x: t.centro.x + Math.cos(e.a) * e.d * t.radio,
          z: t.centro.z + Math.sin(e.a) * e.d * t.radio
        };
        return {
          atras: this.pieza(new A(!1, r + n * 7)),
          frente: this.pieza(new A(!0, r + n * 7)),
          at: i,
          r: e.r * t.radio,
          alto: e.alto,
          retraso: e.retraso
        }
      });
      for (let e of this.geiseres) n.addChild(e.atras.mesh, e.frente.mesh);
      n.addChild(this.chorro[0].mesh, this.chorro[1].mesh), e.fx.floor.addChild(this.charco.mesh, this.piso.mesh), this.luz = this.pieza(new v(e, t.caster, {
        halo: N.agua,
        nucleo: N.espuma,
        sombra: 264726
      })), this.caster.flashTint(N.casterTint, E.carga + .1)
    }
    alFase(e) {
      e.nombre === `suelta` ? this.soltar() : e.nombre === `golpe` ? this.reventar() : e.nombre === `ahogo` && (this.apagadoEn = this.time, this.luz.cortar())
    }
    dibujar(e) {
      let t = this.luz.update(e);
      return this.dibujarAgua(e) && !t
    }
    dibujarAgua(e) {
      if (this.golpeEn !== null) return this.despues();
      let t = this.regla,
        n = this.ctx.fx.camX;
      if (this.apagadoEn !== null) {
        let e = i((this.time - this.apagadoEn) / .3);
        return this.piso.draw({
          centro: t.centro,
          radio: t.radio,
          camX: n,
          time: this.time,
          carga: .3,
          power: this.fuerza,
          fade: e
        }), this.dibujarChorro(1 - e, e), e >= 1
      }
      this.fuerza = w(t.poderAhora);
      let a = i(t.t / (E.carga + E.viaje));
      this.piso.draw({
        centro: t.centro,
        radio: t.radio,
        camX: n,
        time: this.time,
        carga: r(a),
        power: this.fuerza,
        fade: 0
      });
      let o = i(t.t / E.carga);
      return this.luz.cargar(o * (.7 + .3 * this.fuerza)), this.dibujarChorro(r(o), 0), this.gotasDelChorro(e, o), this.soltoEn !== null && this.vena(e), !1
    }
    soltar() {
      this.soltoEn = this.time, this.luz.soltar(), this.fuerza = w(this.regla.poder), this.ctx.fx.shake(1.5 + 2 * this.fuerza, .12)
    }
    reventar() {
      this.golpeEn = this.time;
      let e = this.regla,
        t = e.golpeados.length > 0;
      for (let t of e.golpeados) t.flashTint(N.celeste, .2);
      // the geysers burst: the screen gets wet (more if it hit someone)
      this.ctx.fx.lens && mojarPantalla(this.ctx, this.caster.feetScreenPoint, t ? 8 : 5);
      this.luz.impactar(e.centro, P.altoMax * .3, t), this.ctx.fx.shake((t ? 6 : 4) + 6 * this.fuerza * (e.fuerte ? 1.2 : 1), .34), this.estallido()
    }
    dibujarChorro(e, t) {
      let r = this.caster,
        a = this.soltoEn === null ? 0 : i((this.time - this.soltoEn) / .35),
        o = Math.max(t, n(a)),
        s = {
          center: r.pos,
          radio: P.radioChorro * (.8 + .4 * this.fuerza),
          alto: P.chorro * (.5 + .5 * this.fuerza) + h(r),
          camX: this.ctx.fx.camX,
          time: this.time,
          alpha: 1 - i((o - .7) / .3),
          grow: Math.max(.02, e),
          fall: o
        };
      this.chorro[0].draw(s), this.chorro[1].draw(s), this.chorro[0].mesh.zIndex = -r.z - 2, this.chorro[1].mesh.zIndex = -r.z - 1
    }
    despues() {
      let e = this.regla,
        t = this.ctx.fx.camX,
        a = this.time - (this.golpeEn ?? 0),
        o = P,
        s = !1;
      for (let e of this.geiseres) {
        let c = a - e.retraso,
          l = r(i(c / o.sube)),
          u = i((c - o.sube - o.sostiene) / o.cae),
          d = {
            center: e.at,
            radio: e.r,
            alto: (o.altoMin + (o.altoMax - o.altoMin) * this.fuerza) * e.alto,
            camX: t,
            time: this.time,
            alpha: 1 - i((u - .65) / .35),
            grow: c > 0 ? Math.max(.02, l) : 0,
            fall: n(u)
          };
        e.atras.draw(d), e.frente.draw(d), e.atras.mesh.zIndex = -e.at.z - e.r, e.frente.mesh.zIndex = -e.at.z + e.r, s ||= u < 1
      }
      this.dibujarChorro(0, 1), this.piso.draw({
        centro: e.centro,
        radio: e.radio,
        camX: t,
        time: this.time,
        carga: 1,
        power: this.fuerza,
        fade: i(a / .25)
      });
      let c = i((a - o.charco) / o.seca);
      if (this.charco.draw({
          center: e.centro,
          radio: e.radio * 1.15,
          camX: t,
          time: this.time,
          spread: r(i(a / .5)),
          dry: c,
          foam: 1 - i(a / .8),
          alpha: 1
        }), s && a > o.sube + o.sostiene)
        for (let e = 0; e < 2; e++) this.lluvia();
      return !s && c >= 1
    }
    gotasDelChorro(e, t) {
      if (this.soltoEn !== null) return;
      this.acc.gotas += e * (30 + 50 * t);
      let n = this.caster;
      for (; this.acc.gotas >= 1;) {
        --this.acc.gotas;
        let e = _(this.ctx.fx.camX, n.pos, h(n) * f(.6, 1.4)),
          t = e.scale;
        this.ctx.fx.particles.spawn({
          texture: s().drop,
          x: e.x + f(-8, 8) * t,
          y: e.y,
          vx: f(-20, 20) * t,
          vy: -f(120, 220) * t * (.6 + .6 * this.fuerza),
          gravity: 520 * t,
          life: f(.35, .55),
          scaleFrom: .16 * t,
          scaleTo: .1 * t,
          alphaFrom: .95,
          alphaTo: .2,
          tint: 16777215,
          blend: `normal`,
          faceVelocity: !0,
          depthScale: t
        })
      }
    }
    vena(e) {
      let t = i((this.time - (this.soltoEn ?? 0)) / E.viaje);
      if (t >= 1) return;
      this.acc.vena += e * 120;
      let n = this.regla.caster.pos,
        r = this.regla.centro;
      for (; this.acc.vena >= 1;) {
        --this.acc.vena;
        let e = Math.max(0, t - Math.random() * .15),
          i = _(this.ctx.fx.camX, {
            x: n.x + (r.x - n.x) * e,
            z: n.z + (r.z - n.z) * e
          }, 0),
          a = i.scale;
        this.ctx.fx.particles.spawn({
          texture: s().drop,
          x: i.x + f(-6, 6) * a,
          y: i.y,
          vx: f(-30, 30) * a,
          vy: -f(60, 140) * a,
          gravity: 520 * a,
          life: f(.25, .4),
          scaleFrom: .13 * a,
          scaleTo: .08 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: 16777215,
          blend: `normal`,
          faceVelocity: !0,
          depthScale: a
        })
      }
    }
    estallido() {
      let e = s(),
        t = .7 + .5 * this.fuerza;
      for (let n of this.geiseres) {
        let r = _(this.ctx.fx.camX, n.at, 0),
          i = r.scale;
        this.ctx.fx.particles.burst(Math.round(14 * t * (n.r / (this.regla.radio * .3))), () => {
          let a = f(0, Math.PI * 2);
          return {
            texture: e.drop,
            x: r.x + Math.cos(a) * n.r * .6 * i,
            y: r.y - f(10, 60) * i,
            vx: Math.cos(a) * f(30, 120) * i,
            vy: -f(220, 420) * i * t,
            gravity: 820 * i,
            drag: .3,
            life: f(.6, .95),
            scaleFrom: f(.16, .26) * i,
            scaleTo: .1 * i,
            alphaFrom: 1,
            alphaTo: .3,
            tint: 16777215,
            blend: `normal`,
            faceVelocity: !0,
            depthScale: i
          }
        })
      }
      let n = _(this.ctx.fx.camX, this.regla.centro, 0),
        r = n.scale,
        i = this.regla.radio * r;
      this.ctx.fx.smoke.burst(Math.round(16 * t), () => {
        let t = f(0, Math.PI * 2),
          a = i * f(1.6, 2.6);
        return {
          texture: e.puff,
          x: n.x + Math.cos(t) * i * .3,
          y: n.y + Math.sin(t) * i * .15,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .42 - 10 * r,
          drag: 3.2,
          life: f(.6, .9),
          scaleFrom: .3 * r,
          scaleTo: .85 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: d([N.bruma, N.espuma]),
          rotation: f(0, 6.28),
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(Math.round(10 * t), () => ({
        texture: e.puff,
        x: n.x + f(-1, 1) * i * .6,
        y: n.y - f(30, 90) * r,
        vx: f(-30, 30) * r,
        vy: -f(40, 90) * r,
        drag: 1.4,
        life: f(.8, 1.2),
        scaleFrom: .35 * r,
        scaleTo: .9 * r,
        alphaFrom: .35,
        alphaTo: 0,
        tint: N.bruma,
        rotation: f(0, 6.28),
        depthScale: r
      }))
    }
    lluvia() {
      let e = this.regla,
        t = f(0, Math.PI * 2),
        n = Math.sqrt(Math.random()) * e.radio,
        r = _(this.ctx.fx.camX, {
          x: e.centro.x + Math.cos(t) * n,
          z: e.centro.z + Math.sin(t) * n
        }, f(50, 90)),
        i = r.scale;
      this.ctx.fx.particles.spawn({
        texture: s().drop,
        x: r.x,
        y: r.y,
        vx: 0,
        vy: 80 * i,
        gravity: 700 * i,
        life: .3,
        scaleFrom: .14 * i,
        scaleTo: .12 * i,
        alphaFrom: .8,
        alphaTo: .4,
        tint: d(N.gotas),
        blend: `normal`,
        faceVelocity: !0,
        depthScale: i
      })
    }
  };

function L(e, n, r, i, a) {
  let o = new T(e, n, r, u(e, n, i, l(r)), E);
  return a?.(o), t(e).add(o), !0
}
var R = {
  ...e,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= l(e) * .95 && S(n.hp, n.maxHp) >= 100,
    lead: () => C(E) * .6
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: b(`emerger`, D, l)
};
export {
  R as
  default
};