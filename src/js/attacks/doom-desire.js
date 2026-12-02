/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prDoomDesire as e } from "/js/rules/regions.js";
import { gt as t, n, o as r, t as i } from "/js/game/curves.js";
import { s as a } from "/js/engine/filter.js";
import { o, t as s, u as c } from "/js/game/textures.js";
import { $ as l } from "/js/game/curves.js";
import { t as u } from "/js/effects/range.js";
import { l as d } from "/js/rules/rules.js";
import { n as f, t as p } from "/js/game/visual-random.js";
import { r as m } from "/js/game/shader-mesh.js";
import { i as h } from "/js/effects/beam-shared.js";
import { t as g } from "/js/rules/rule-visual.js";
import { n as _, o as v } from "/js/effects/shot-particles.js";
import { r as y } from "/js/effects/orb-shared.js";
import { n as b, t as x } from "/js/effects/power-light.js";
import { n as S } from "/js/effects/landing.js";
import { t as C } from "/js/effects/floor-disc.js";
import { n as w, t as T } from "/js/effects/future-sight-shared.js";
var E = 1.1,
  D = {
    hondo: 3820134,
    acero: 9084090,
    plata: 13227754,
    blanco: 16185855,
    oro: 16773560,
    casterTint: 14082804,
    motas: [13227754, 15660287, 9084090]
  },
  O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uCarga;
uniform float uEstalla;
uniform float uFade;
uniform vec4 uColor;
${c}
${o}

const vec3 HONDO = vec3(0.23, 0.29, 0.40);
const vec3 ACERO = vec3(0.54, 0.61, 0.73);
const vec3 PLATA = vec3(0.79, 0.84, 0.92);
const vec3 BLANCO = vec3(0.97, 0.98, 1.0);

float franja(float r, float c, float w) {
  float d = (r - c) / w;
  return exp(-d * d);
}

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float ang = atan(d.y, d.x);
  float n = fbm(d * 3.0 + uSeed);
  float dentro = 1.0 - smoothstep(0.92, 1.01, r);
  // la placa: metal cepillado en anillos finos, más denso hacia el borde
  float cepillo = 0.5 + 0.5 * sin(r * 70.0 + n * 3.0);
  float placa = dentro * (0.16 + 0.18 * uCarga) * (0.7 + 0.3 * cepillo);
  // el brillo especular que barre la placa (una banda que gira)
  float barre = uTime * (1.2 + 2.4 * uCarga);
  float esp = pow(max(0.0, cos(ang - barre)), 18.0) * dentro * (0.35 + 0.65 * r) * (0.4 + 0.6 * uCarga);
  // el borde real: franja plateada que respira, apenas rota por el ruido (no cambia de radio)
  float borde = franja(r, 1.0, 0.065 + 0.012 * sin(uTime * 5.0)) * (0.7 + 0.4 * n);
  // seis destellos en el borde: se encienden uno a uno con la espera
  float sector = floor((ang + 3.14159265) / 6.2831853 * 6.0);
  float centroS = (sector + 0.5) / 6.0 * 6.2831853 - 3.14159265;
  vec2 pS = vec2(cos(centroS), sin(centroS));
  float dS = length(d - pS);
  float encendido = step(sector + 0.5, uCarga * 6.0 + 0.5);
  float destello = exp(-dS * dS * 260.0) * encendido * (0.8 + 0.2 * sin(uTime * 14.0 + sector));
  // el estallido: la placa se enciende y una onda sale hasta el radio
  float onda = franja(r, uEstalla * 1.02, 0.09) * (1.0 - uEstalla) * step(0.001, uEstalla);
  float enciende = dentro * (1.0 - uEstalla) * step(0.001, uEstalla) * 0.6;
  vec3 col = mix(HONDO, ACERO, cepillo * 0.6 + n * 0.3);
  float a = placa;
  vec3 rgb = col * placa;
  float aE = clamp(esp * 0.7, 0.0, 1.0);
  rgb = PLATA * aE + rgb * (1.0 - aE);
  a = aE + a * (1.0 - aE);
  float aB = clamp(borde * 0.8, 0.0, 1.0);
  rgb = mix(ACERO, PLATA, n) * aB + rgb * (1.0 - aB);
  a = aB + a * (1.0 - aB);
  float aD = clamp(destello + onda * 0.9 + enciende, 0.0, 1.0);
  rgb = mix(PLATA, BLANCO, clamp(destello + onda, 0.0, 1.0)) * aD + rgb * (1.0 - aD);
  a = aD + a * (1.0 - aD);
  float seVa = smoothstep(uFade - 0.15, uFade + 0.15, n);
  float edge = 1.0 - smoothstep(0.88, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = uPower * seVa * edge * step(uFade, 0.999);
  finalColor = vec4(rgb * k, a * k) * uColor;
}
`,
  k = class extends C {
    constructor(e = Math.random() * 50) {
      super({
        fragment: O,
        name: `doom-desire-mine`,
        uniforms: {
          uHalf: m(1),
          uRadio: m(1),
          uTime: m(0),
          uSeed: m(e),
          uPower: m(0),
          uCarga: m(0),
          uEstalla: m(0),
          uFade: m(0)
        }
      })
    }
    draw(e) {
      if (!this.colocar(e.centro, e.radio, e.camX, e.fade < 1 && e.power > 0)) return;
      let t = this.u;
      t.uTime = e.time, t.uPower = e.power, t.uCarga = e.carga, t.uEstalla = e.estalla, t.uFade = e.fade
    }
  },
  A = {
    cielo: 150,
    aparece: .3,
    pilar: .42,
    estallido: .3,
    seVa: .55,
    alto: 150,
    apagado: .25
  },
  j = class extends g {
    mina = this.pieza(new k);
    pilar;
    estrella = this.pieza(_(D.plata, !1));
    nucleo = this.pieza(_(D.blanco, !1));
    rayoH;
    rayoV;
    cabeza = this.pieza(_(D.plata, !0));
    estallo = null;
    apagado = null;
    accMotas = 0;
    luz;
    constructor(e, t) {
      super(e, t), this.luz = this.pieza(new b(e, t.caster, {
        halo: D.plata,
        nucleo: D.blanco,
        sombra: 658968
      }, x.casi));
      let n = s();
      this.pilar = this.pieza(new a(n.glow)), this.pilar.anchor.set(.5, .92), this.pilar.tint = D.plata, this.pilar.visible = !1, this.rayoH = this.pieza(new a(n.streak)), this.rayoV = this.pieza(new a(n.streak));
      for (let e of [this.rayoH, this.rayoV]) e.anchor.set(.5), e.tint = D.blanco, e.blendMode = `add`, e.visible = !1;
      this.rayoV.rotation = Math.PI / 2, e.fx.floor.addChild(this.mina.mesh), e.fx.world.addChild(this.pilar, this.estrella, this.rayoH, this.rayoV, this.nucleo, this.cabeza), this.caster.flashTint(D.casterTint, w.carga + .1)
    }
    alFase(e) {
      e.nombre === `estalla` ? this.estallar() : e.nombre === `ahogo` && (this.apagado = this.time, this.luz.cortar())
    }
    dibujar(e) {
      let t = this.luz.update(e);
      return this.dibujarMina(e) && !t
    }
    dibujarMina(e) {
      let t = this.regla;
      if (this.estallo !== null) return this.despues();
      if (this.apagado !== null) return this.apagar();
      if (t.fase === `carga`) return this.cargando(), !1;
      this.luz.soltar(), this.cabeza.visible = !1;
      let n = i(t.tMina / t.espera);
      return this.mina.draw({
        centro: t.target,
        radio: t.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        power: r(i(t.tMina / .15)),
        carga: n,
        estalla: 0,
        fade: 0
      }), this.estrellaQueBaja(n), this.motasDeMetal(e, n), !1
    }
    cargando() {
      let e = i(this.regla.t / w.carga);
      this.luz.cargar(.35 + .65 * e);
      let t = h(this.caster) * 1.4 + A.cielo * n(e) * .6,
        r = y(this.ctx.fx.camX, this.caster.pos, t);
      v(this.cabeza, r.x, r.y, 14 * r.scale * (.6 + .4 * e), .7 * e), this.mota(r.x, r.y, r.scale, p(-8, 8) * r.scale, p(10, 40) * r.scale, .3)
    }
    estrellaQueBaja(e) {
      let t = this.regla,
        a = A,
        o = r(i(t.tMina / a.aparece)),
        s = a.cielo * (1 - .7 * n(e)),
        c = y(this.ctx.fx.camX, t.target, s),
        l = c.scale,
        u = .85 + .15 * Math.sin(this.time * (8 + 22 * e)),
        d = (10 + 14 * e) * l * u;
      v(this.estrella, c.x, c.y, d * 2.2, .5 * o), v(this.nucleo, c.x, c.y, d * .7, .95 * o);
      let f = d * 4.5 / 96;
      for (let [e, t] of [this.rayoH, this.rayoV].entries()) t.visible = o > .01, t.position.set(c.x, c.y), t.scale.set(f * (e === 0 ? 1 : .8), f * .45), t.alpha = .85 * o
    }
    motasDeMetal(e, t) {
      this.accMotas += e * (10 + 30 * t);
      let n = this.regla;
      for (; this.accMotas >= 1;) {
        --this.accMotas;
        let e = p(0, Math.PI * 2),
          r = Math.sqrt(Math.random()) * n.radio * .95,
          i = y(this.ctx.fx.camX, {
            x: n.target.x + Math.cos(e) * r,
            z: n.target.z + Math.sin(e) * r
          }, 0);
        this.mota(i.x, i.y, i.scale, p(-5, 5) * i.scale, -p(20, 60) * i.scale * (1 + t), p(.4, .8))
      }
    }
    estallar() {
      this.estallo = this.time;
      for (let e of [this.estrella, this.nucleo, this.rayoH, this.rayoV]) e.visible = !1;
      let e = this.regla,
        t = y(this.ctx.fx.camX, e.target, 8),
        n = t.scale;
      this.luz.impactar(e.target, 14, e.pego), this.ctx.fx.shake(e.pego ? 9 : 6, .32);
      for (let e of this.golpeados()) e.flashTint(D.plata, .26);
      this.ctx.fx.particles.burst(24, () => {
        let e = p(0, Math.PI * 2),
          r = p(120, 300) * n;
        return {
          texture: s().spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .5 - p(60, 200) * n,
          gravity: 520 * n,
          drag: 1.2,
          life: p(.35, .6),
          scaleFrom: .14 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(D.motas),
          blend: `normal`,
          stretch: 2,
          faceVelocity: !0,
          depthScale: n
        }
      })
    }
    golpeados() {
      if (!this.regla.pego) return [];
      let e = this.regla;
      return l(this.ctx, this.caster).filter(t => Math.hypot(t.x - e.target.x, t.z - e.target.z) <= e.radio)
    }
    despues() {
      let e = this.regla,
        t = A,
        a = this.time - (this.estallo ?? 0),
        o = this.ctx.fx.camX,
        s = i(a / t.estallido),
        c = i((a - t.estallido) / t.seVa);
      this.mina.draw({
        centro: e.target,
        radio: e.radio,
        camX: o,
        time: this.time,
        power: 1,
        carga: 1,
        estalla: Math.max(.001, r(s)),
        fade: c
      });
      let l = i(a / t.pilar),
        u = y(o, e.target, 0),
        d = e.radio * 1.25 * u.scale / 64;
      this.pilar.visible = l < 1, this.pilar.position.set(u.x, u.y), this.pilar.scale.set(d * (1 - .65 * l), t.alto * u.scale / 64), this.pilar.alpha = .8 * (1 - n(l)) * r(i(a / .05));
      let f = y(o, e.target, 12);
      return v(this.cabeza, f.x, f.y, e.radio * .6 * f.scale * (1 - .5 * s), .7 * (1 - s)), c >= 1 && l >= 1
    }
    apagar() {
      let e = i((this.time - (this.apagado ?? 0)) / A.apagado);
      this.cabeza.visible = !1;
      for (let t of [this.estrella, this.nucleo, this.rayoH, this.rayoV]) t.alpha *= 1 - e;
      let t = this.regla;
      return this.mina.draw({
        centro: t.target,
        radio: t.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        power: +(t.tMina > 0),
        carga: i(t.tMina / t.espera),
        estalla: 0,
        fade: e
      }), e >= 1
    }
    mota(e, t, n, r, i, a) {
      this.ctx.fx.particles.spawn({
        texture: s().glow,
        x: e,
        y: t,
        vx: r,
        vy: i,
        drag: 1.2,
        life: a,
        scaleFrom: .08 * n,
        scaleTo: .02 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: f(D.motas),
        blend: `normal`,
        depthScale: n
      })
    }
  };

function M(e, n, r, i, a) {
  let o = new T(e, n, r, d(e, n, i, u(r)), E);
  return a?.(o), t(e).add(o), !0
}
var N = {
  ...e,
  cast: (e, t, n, r) => M(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= u(e)
  },
  cast: (e, t, n, r) => M(e, t, n, r, t => e.fx.add(new j(e, t))),
  indicator: S(`proyectil`, 52, u)
};
export {
  N as
  default
};
