import { a as e, o as t, t as n } from "/js/game/curves.js";
import { s as r } from "/js/engine/filter.js";
import { c as i, o as a, t as o, u as s } from "/js/game/textures.js";
import { n as c, t as l } from "/js/game/visual-random.js";
import { i as u, n as d, r as f } from "/js/game/shader-mesh.js";
import { i as p } from "/js/effects/beam-shared.js";
import { t as m } from "/js/effects/target-center.js";
import { t as h } from "/js/rules/rule-visual.js";
import { n as g, o as _ } from "/js/effects/shot-particles.js";
import { i as v, r as y } from "/js/effects/orb-shared.js";
import { n as b, t as x } from "/js/effects/power-light.js";
var S = 2.4,
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uGather;
uniform float uTrail;
uniform vec2 uBack;
uniform vec4 uColor;
`,
  w = C + `
${s}
${a}

// hondo magenta, rosa y rosa claro; el violeta queda en las crestas
const vec3 HONDO = vec3(0.29, 0.05, 0.32);
const vec3 VIOLETA = vec3(0.91, 0.36, 0.78);
const vec3 LILA = vec3(1.00, 0.68, 0.90);
const vec3 BLANCO = vec3(1.00, 0.95, 0.98);
const vec3 CRESTA = vec3(0.62, 0.32, 0.96);

void main() {
  vec2 p = vUV * ${S.toFixed(2)};
  float r = length(p);
  float ang = atan(p.y, p.x);
  // remolino: ruido polar que gira hacia adentro, más rápido mientras junta
  float giro = uTime * (3.0 + 3.0 * uGather);
  float remo = fbm(vec2(ang * 1.7 + r * 3.2 - giro, r * 2.2 - uTime * 1.3) + uSeed);
  float esfera = 1.0 - smoothstep(0.86, 1.02, r + (remo - 0.5) * 0.14);
  // descargas que desbordan: crestas del ruido polar que salen del borde y se apagan
  float cresta = 1.0 - smoothstep(0.0, 0.07, abs(fbm(vec2(ang * 2.6 + uSeed, r * 1.4 - uTime * 4.0)) - 0.5));
  float desborda = cresta * smoothstep(0.88, 1.08, r) * (1.0 - smoothstep(1.15, 1.9, r)) * (0.5 + 0.5 * uGather + 0.4 * uTrail);
  // la estela: la presión que queda atrás, angosta y corta
  vec2 b = normalize(uBack + vec2(1e-5));
  float atras = dot(p, b);
  float lado = dot(p, vec2(-b.y, b.x));
  float estela = uTrail * smoothstep(0.2, 0.9, atras) * exp(-lado * lado * 2.4) * exp(-max(atras - 0.9, 0.0) * 1.2) * (0.6 + 0.5 * remo);
  float halo = exp(-max(r - 1.0, 0.0) * 3.2) * (1.0 - esfera) * 0.32;
  vec3 col = mix(HONDO, VIOLETA, smoothstep(0.25, 0.75, remo));
  col = mix(col, LILA, smoothstep(0.6, 0.92, remo) * (1.0 - r) * 1.4);
  col = mix(col, BLANCO, (1.0 - smoothstep(0.0, 0.26, r)) * 0.85);
  float aE = esfera * (0.86 + 0.14 * remo);
  float aF = clamp(desborda * 0.85 + halo + estela * 0.55, 0.0, 1.0);
  vec3 rgb = col * aE + mix(CRESTA, LILA, cresta) * aF * (1.0 - aE);
  float a = aE + aF * (1.0 - aE);
  float edge = 1.0 - smoothstep(0.8, 0.98, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb, a) * uPower * edge * uColor;
}
`,
  T = C + `
${s}
${i}

const vec3 BRUMA = vec3(0.94, 0.92, 1.00);
const vec3 LILA = vec3(0.78, 0.70, 0.99);
const vec3 SOMBRA = vec3(0.56, 0.44, 0.90);

void main() {
  vec2 p = vUV * ${S.toFixed(2)};
  vec2 b = normalize(uBack + vec2(1e-5));
  float atras = dot(p, b);
  float lado = dot(p, vec2(-b.y, b.x));
  // la bruma se arremolina en sí misma: ruido con el dominio torcido que gira lento
  float c = cos(uTime * 1.6);
  float s = sin(uTime * 1.6);
  vec2 q = mat2(c, -s, s, c) * p;
  vec2 w = vec2(fbm(q * 1.4 + uSeed), fbm(q * 1.4 - uSeed + 3.1));
  float n = fbm(q * 1.9 + w * 1.6 + vec2(0.0, uTime * 0.7));
  float r = length(p) + (n - 0.5) * 0.55;
  float bola = 1.0 - smoothstep(0.6, 1.25, r);
  // jirones como plumón detrás: el ruido estirado a lo largo del vuelo
  float jiron = fbm(vec2(atras * 1.2 - uTime * 2.5, lado * 3.4) + uSeed);
  float estela = uTrail * smoothstep(0.1, 0.8, atras) * exp(-lado * lado * (1.4 + atras)) * smoothstep(0.45, 0.75, jiron) * (1.0 - smoothstep(1.2, 2.2, atras));
  float dens = clamp(bola * (0.75 + 0.6 * n), 0.0, 1.0) * (0.65 + 0.35 * uGather);
  vec3 col = mix(SOMBRA, LILA, smoothstep(0.2, 0.7, n));
  col = mix(col, BRUMA, smoothstep(0.55, 0.9, n) * (0.6 + 0.4 * bola));
  float aB = dens * 0.95;
  float aE = clamp(estela * 0.6, 0.0, 1.0);
  vec3 rgb = col * aB + mix(LILA, BRUMA, jiron) * aE * (1.0 - aB);
  float a = aB + aE * (1.0 - aB);
  float edge = 1.0 - smoothstep(0.8, 0.98, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb, a) * uPower * edge * uColor;
}
`,
  E = class extends d {
    constructor(e, t, n) {
      super(u({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])
      }), {
        fragment: e,
        name: t,
        grupo: `orbeUniforms`,
        uniforms: {
          uTime: f(0),
          uSeed: f(n),
          uPower: f(0),
          uGather: f(0),
          uTrail: f(0),
          uBack: {
            value: new Float32Array([-1, 0]),
            type: `vec2<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.power > .003 && e.radio > 0;
      if (this.mesh.visible = t, !t) return;
      this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radio * S);
      let n = Math.hypot(e.backX, e.backY) || 1;
      this.u.uBack = new Float32Array([e.backX / n, e.backY / n]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uGather = e.gather, this.u.uTrail = e.trail
    }
  },
  D = class extends E {
    constructor(e = Math.random() * 50) {
      super(w, `psycho-boost-orb`, e)
    }
  },
  O = class extends E {
    constructor(e = Math.random() * 50) {
      super(T, `mist-ball-orb`, e)
    }
  },
  k = {
    golpe: .75,
    disipa: .35,
    ahogo: .25
  },
  A = class extends h {
    final = null;
    altura;
    constructor(e, t) {
      super(e, t), this.altura = p(t.caster) * 1.05
    }
    alFase(e) {
      if (e.nombre === `golpe` || e.nombre === `disipa` || e.nombre === `ahogo`) {
        let t = e.nombre === `golpe` && e.a ? m(e.a) : null;
        this.final = {
          tipo: e.nombre,
          t: this.time,
          en: t?.en ?? e.en ?? this.regla.pos,
          centro: t
        };
        let n = this.puntoFinal(this.final);
        e.nombre === `golpe` && e.a ? this.alGolpe(n, e.a) : e.nombre === `disipa` ? this.alDisipar(n) : this.alAhogarse(n)
      } else e.nombre === `baja` && this.alBajar()
    }
    dibujar(r) {
      let i = this.regla,
        a = v(this.ctx.fx.camX, i.pos, i.perfil.radio);
      if (this.final) {
        let e = this.time - this.final.t,
          t = n(e / .12),
          i = this.puntoFinal(this.final);
        return this.cuerpo.draw({
          x: i.x,
          y: i.y,
          radio: a * (1 + .5 * t),
          power: 1 - t,
          gather: 0,
          trail: 1 - t,
          backX: -1,
          backY: 0,
          time: this.time
        }), this.despuesDelFinal(r, e, i), e >= k[this.final.tipo]
      }
      let o = this.pantalla(i.pos);
      if (i.fase === `carga`) {
        let s = n(i.t / Math.max(.01, i.perfil.carga));
        return this.cuerpo.draw({
          x: o.x,
          y: o.y,
          radio: a * (.35 + .65 * e(s)),
          power: t(n(s * 3)),
          gather: 1,
          trail: 0,
          backX: -i.dir.x,
          backY: -i.dir.z * .55,
          time: this.time
        }), this.cargando(r, o, s), !1
      }
      let s = this.pantalla({
        x: i.pos.x - i.dir.x * 20,
        z: i.pos.z - i.dir.z * 20
      });
      return this.cuerpo.draw({
        x: o.x,
        y: o.y,
        radio: a,
        power: 1,
        gather: 0,
        trail: 1,
        backX: s.x - o.x,
        backY: s.y - o.y,
        time: this.time
      }), this.volando(r, o, s), !1
    }
    pantalla(e) {
      return y(this.ctx.fx.camX, e, this.altura)
    }
    puntoFinal(e) {
      return e.centro ? y(this.ctx.fx.camX, e.centro.en, e.centro.altura) : this.pantalla(e.en)
    }
    alDisipar(e) {
      this.motas(e, 10, 80, .4)
    }
    alAhogarse(e) {
      this.motas(e, 8, 60, .3)
    }
    alBajar() {}
  },
  j = {
    hondo: 4853330,
    rosa: 15228104,
    claro: 16754912,
    blanco: 16773370,
    casterTint: 14973140,
    violeta: 10112240,
    motas: [15228104, 16747224, 16759018, 10112240]
  },
  M = {
    periodoOnda: .32,
    ondasGolpe: 3,
    escalonOnda: .07,
    duraOnda: .45,
    radioOnda: 96,
    orbita: 60,
    distorsion: 2.6
  };

function N() {
  let e = new r(o().ring);
  return e.anchor.set(.5), e.visible = !1, e
}

function P(e, t, n, r, i, a) {
  e.visible = r > 1 && i > .01, e.visible && (e.position.set(t, n), e.scale.set(r / 64, r / 64 * .8), e.alpha = i, e.tint = a)
}
var F = class extends A {
    cuerpo = this.pieza(new D);
    flash = this.pieza(g(j.claro, !1));
    acc = {
      motas: 0,
      estela: 0,
      orbita: 0
    };
    luz;
    ondas = [];
    solto = !1;
    constructor(e, t) {
      super(e, t);
      for (let e = 0; e < M.ondasGolpe; e++) this.ondas.push(this.pieza(N()));
      e.fx.world.addChild(...this.ondas, this.cuerpo.mesh, this.flash), this.luz = this.pieza(new b(e, t.caster, {
        halo: j.rosa,
        nucleo: j.claro,
        sombra: 1180698
      }, x.casi)), this.caster.flashTint(j.casterTint, t.perfil.carga + .1)
    }
    destroy() {
      this.ctx.fx.heat.set(this, null), super.destroy()
    }
    dibujar(e) {
      let t = this.regla;
      t.fase === `carga` && !this.final ? this.luz.cargar(n(t.t / Math.max(.01, t.perfil.carga))) : this.solto || (this.solto = !0, this.final?.tipo === `ahogo` ? this.luz.cortar() : this.luz.soltar());
      let r = this.luz.update(e),
        i = super.dibujar(e);
      return this.distorsion(), i && !r
    }
    distorsion() {
      let e = this.regla;
      if (this.final) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let t = this.pantalla(e.pos),
        r = this.pantalla({
          x: e.pos.x - e.dir.x * 26,
          z: e.pos.z - e.dir.z * 26
        }),
        i = this.ctx.fx.world,
        a = i.toGlobal({
          x: t.x,
          y: t.y
        }),
        o = i.toGlobal({
          x: r.x,
          y: r.y
        }),
        s = i.toGlobal({
          x: t.x + 100,
          y: t.y
        }),
        c = Math.hypot(s.x - a.x, s.y - a.y) / 100 || 1,
        l = e.fase === `carga` ? n(e.t / Math.max(.01, e.perfil.carga)) : 1,
        u = e.perfil.radio * M.distorsion * t.scale * c * (.4 + .6 * l);
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: u,
        rb: u * .6,
        strength: .35 * l
      })
    }
    cargando(e, t, n) {
      this.acc.motas += e * (40 + 90 * n);
      let r = t.scale;
      for (; this.acc.motas >= 1;) {
        --this.acc.motas;
        let e = l(0, Math.PI * 2),
          n = l(40, 70) * r * this.regla.zone,
          i = l(.18, .3);
        this.ctx.fx.particles.spawn({
          texture: o().glow,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .8,
          vx: -Math.cos(e) * n / i,
          vy: -Math.sin(e) * n * .8 / i,
          life: i,
          scaleFrom: .05 * r,
          scaleTo: .1 * r,
          alphaFrom: .2,
          alphaTo: .95,
          tint: c(j.motas),
          blend: `normal`,
          depthScale: r
        })
      }
      Math.random() < e * 10 * n && this.ctx.fx.shake(.8 + 1.2 * n, .05);
      for (let [e, i] of this.ondas.entries()) {
        let a = (this.time / M.periodoOnda * (1 + n) + e / this.ondas.length) % 1;
        P(i, t.x, t.y, (70 - 52 * a) * r * this.regla.zone, .55 * n * Math.sin(Math.PI * a), e % 2 ? j.rosa : j.violeta)
      }
    }
    volando(e, t, n) {
      for (let e of this.ondas) e.visible = !1;
      this.acc.orbita += e * M.orbita;
      let r = t.scale;
      for (; this.acc.orbita >= 1;) {
        --this.acc.orbita;
        let e = l(0, Math.PI * 2),
          n = l(14, 22) * r * this.regla.zone,
          i = l(120, 200) * r;
        this.ctx.fx.particles.spawn({
          texture: o().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .8,
          vx: -Math.sin(e) * i,
          vy: Math.cos(e) * i * .8,
          drag: 4,
          life: l(.14, .24),
          scaleFrom: .1 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: c(j.motas),
          blend: `normal`,
          depthScale: r
        })
      }
      this.acc.estela += e * 70;
      let i = t.scale;
      for (; this.acc.estela >= 1;) --this.acc.estela, this.ctx.fx.particles.spawn({
        texture: o().glow,
        x: t.x + l(-6, 6) * i * this.regla.zone,
        y: t.y + l(-6, 6) * i * this.regla.zone,
        vx: (n.x - t.x) * l(1, 3),
        vy: (n.y - t.y) * l(1, 3) + l(-15, 15) * i,
        drag: 2.5,
        life: l(.2, .35),
        scaleFrom: .08 * i,
        scaleTo: .02 * i,
        alphaFrom: .85,
        alphaTo: 0,
        tint: c(j.motas),
        blend: `normal`,
        depthScale: i
      })
    }
    alGolpe(e, t) {
      t.flashTint(j.claro, .28), this.luz.impactar(t.pos, this.final?.centro?.altura ?? p(t) * .6, !0), this.ctx.fx.shake(10, .32), this.motas(e, 50, 320, .55);
      let n = e.scale;
      this.ctx.fx.particles.burst(18, () => {
        let t = l(0, Math.PI * 2),
          r = l(220, 420) * n;
        return {
          texture: o().streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r * .7,
          drag: 4,
          life: l(.18, .3),
          scaleFrom: .26 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: c(j.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        }
      })
    }
    despuesDelFinal(e, r, i) {
      if (this.final?.tipo !== `golpe`) {
        this.flash.visible = !1;
        return
      }
      let a = n(r / .06),
        o = n((r - .06) / .4),
        s = (30 * (1 - .5 * a) + 80 * t(o)) * i.scale * this.regla.zone;
      _(this.flash, i.x, i.y, s, .7 * (1 - o));
      for (let [e, a] of this.ondas.entries()) {
        let o = n((r - .04 - e * M.escalonOnda) / M.duraOnda),
          s = M.radioOnda * (.2 + .8 * t(o)) * (1 - .15 * e) * i.scale * this.regla.zone;
        P(a, i.x, i.y, s, o > 0 ? .7 * (1 - o) * (1 - o) : 0, e === 1 ? j.violeta : j.rosa)
      }
    }
    alBajar() {
      this.caster.flashTint(j.hondo, .35)
    }
    alDisipar(e) {
      for (let e of this.ondas) e.visible = !1;
      super.alDisipar(e)
    }
    motas(e, t, n, r) {
      let i = e.scale;
      this.ctx.fx.particles.burst(t, () => {
        let t = l(0, Math.PI * 2),
          a = l(.4, 1) * n * i;
        return {
          texture: o().glow,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .7,
          drag: 2.2,
          life: l(r * .6, r),
          scaleFrom: .1 * i,
          scaleTo: .02 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: c(j.motas),
          blend: `normal`,
          depthScale: i
        }
      })
    }
  },
  I = {
    bruma: 15723263,
    lila: 13153530,
    sombra: 9401574,
    casterTint: 14076159,
    blanco: 16513535,
    humo: [15723263, 14208251, 13153530],
    destellos: [16513535, 15129855, 13153530]
  },
  L = .7,
  R = {
    junta: 70,
    juntaCarga: 110,
    juntaLejos: 64,
    periodoOnda: .28,
    ondas: 3,
    escalonOnda: .08,
    duraOnda: .5,
    radioOnda: 104,
    estela: 70,
    plumon: 40,
    destellos: 30,
    nube: 26,
    motas: 44,
    chispas: 22,
    flash: .1,
    sacudida: 7,
    envuelve: 70
  },
  z = class extends A {
    cuerpo = this.pieza(new O);
    halo = this.pieza(g(I.lila, !1));
    flash = this.pieza(g(I.lila, !1));
    acc = {
      junta: 0,
      estela: 0,
      plumon: 0,
      destellos: 0,
      envuelve: 0
    };
    luz;
    ondas = [];
    envuelto = null;
    solto = !1;
    constructor(e, t) {
      super(e, t);
      for (let e = 0; e < R.ondas; e++) this.ondas.push(this.pieza(N()));
      e.fx.world.addChild(this.halo, ...this.ondas, this.cuerpo.mesh, this.flash), this.luz = this.pieza(new b(e, t.caster, {
        halo: I.sombra,
        nucleo: I.lila,
        sombra: 920092
      }, x.casi)), this.caster.flashTint(I.casterTint, t.perfil.carga + .08)
    }
    dibujar(e) {
      let t = this.regla;
      t.fase === `carga` && !this.final ? this.luz.cargar(n(t.t / Math.max(.01, t.perfil.carga))) : this.solto || (this.solto = !0, this.final?.tipo === `ahogo` ? this.luz.cortar() : this.luz.soltar());
      let r = this.luz.update(e);
      return super.dibujar(e) && !r
    }
    cargando(e, t, n) {
      let r = R;
      this.acc.junta += e * (r.junta + r.juntaCarga * n);
      let i = t.scale;
      for (; this.acc.junta >= 1;) {
        --this.acc.junta;
        let e = l(0, Math.PI * 2),
          n = l(r.juntaLejos * .45, r.juntaLejos) * i * this.regla.zone,
          a = l(.18, .28);
        this.ctx.fx.smoke.spawn({
          texture: o().puff,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .7,
          vx: -Math.cos(e) * n / a,
          vy: -Math.sin(e) * n * .7 / a,
          life: a,
          scaleFrom: .22 * i,
          scaleTo: .07 * i,
          alphaFrom: .15,
          alphaTo: .75,
          tint: c(I.humo),
          rotation: l(0, 6.28),
          depthScale: i
        })
      }
      _(this.halo, t.x, t.y, (26 + 22 * n) * i * this.regla.zone, .25 + .35 * n);
      for (let [e, a] of this.ondas.entries()) {
        let o = (this.time / r.periodoOnda * (1 + n) + e / this.ondas.length) % 1;
        P(a, t.x, t.y, (76 - 56 * o) * i * this.regla.zone, .5 * n * Math.sin(Math.PI * o), e % 2 ? I.lila : I.bruma)
      }
      Math.random() < e * 8 * n && this.ctx.fx.shake(.5 + 1 * n, .05)
    }
    volando(e, t, n) {
      let r = R;
      for (let e of this.ondas) e.visible = !1;
      let i = t.scale;
      for (_(this.halo, t.x, t.y, 40 * i * this.regla.zone, .5 + .1 * Math.sin(this.time * 14)), this.acc.estela += e * r.estela; this.acc.estela >= 1;) --this.acc.estela, this.ctx.fx.smoke.spawn({
        texture: o().puff,
        x: t.x + (n.x - t.x) * l(.3, 1),
        y: t.y + (n.y - t.y) * l(.3, 1) + l(-6, 6) * i * this.regla.zone,
        vx: l(-14, 14) * i,
        vy: -l(5, 22) * i,
        drag: 1.5,
        life: l(.45, .7),
        scaleFrom: .2 * i,
        scaleTo: .48 * i,
        alphaFrom: .6,
        alphaTo: 0,
        tint: c(I.humo),
        rotation: l(0, 6.28),
        depthScale: i
      });
      for (this.acc.plumon += e * r.plumon; this.acc.plumon >= 1;) {
        --this.acc.plumon;
        let e = l(0, Math.PI * 2),
          n = l(16, 26) * i * this.regla.zone,
          r = l(90, 150) * i;
        this.ctx.fx.smoke.spawn({
          texture: o().puff,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .7,
          vx: -Math.sin(e) * r,
          vy: Math.cos(e) * r * .7,
          drag: 3,
          life: l(.25, .4),
          scaleFrom: .12 * i,
          scaleTo: .22 * i,
          alphaFrom: .7,
          alphaTo: 0,
          tint: c(I.humo),
          rotation: l(0, 6.28),
          depthScale: i
        })
      }
      for (this.acc.destellos += e * r.destellos; this.acc.destellos >= 1;) --this.acc.destellos, this.ctx.fx.particles.spawn({
        texture: o().spark,
        x: t.x + l(-14, 14) * i * this.regla.zone,
        y: t.y + l(-12, 12) * i * this.regla.zone,
        vx: (n.x - t.x) * l(1, 2.5),
        vy: (n.y - t.y) * l(1, 2.5) - l(10, 30) * i,
        drag: 2.5,
        life: l(.2, .35),
        scaleFrom: .1 * i,
        scaleTo: .02 * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: c(I.destellos),
        blend: `normal`,
        depthScale: i
      })
    }
    alGolpe(e, t) {
      let n = R;
      this.envuelto = t, this.halo.visible = !1, t.flashTint(I.lila, .34), this.luz.impactar(t.pos, this.final?.centro?.altura ?? p(t) * .6, !1), this.ctx.fx.flash(I.bruma, n.flash, .16), this.ctx.fx.shake(n.sacudida, .26), this.motas(e, n.motas, 240, .65);
      let r = e.scale;
      this.ctx.fx.smoke.burst(n.nube, () => {
        let t = l(0, Math.PI * 2),
          n = l(60, 150) * r;
        return {
          texture: o().puff,
          x: e.x + Math.cos(t) * 6 * r,
          y: e.y + Math.sin(t) * 4 * r,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .55 - 10 * r,
          drag: 2.2,
          life: l(.6, .95),
          scaleFrom: .3 * r,
          scaleTo: l(.8, 1.1) * r,
          alphaFrom: .7,
          alphaTo: 0,
          tint: c(I.humo),
          rotation: l(0, 6.28),
          rotationSpeed: l(-1.5, 1.5),
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(n.chispas, () => {
        let t = l(0, Math.PI * 2),
          n = l(200, 380) * r;
        return {
          texture: o().streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .7,
          drag: 4,
          life: l(.18, .3),
          scaleFrom: .24 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: c(I.destellos),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        }
      })
    }
    despuesDelFinal(e, t, n) {
      this.dibujarReventon(t, n);
      let r = this.envuelto;
      if (!r || t > L) return;
      this.acc.envuelve += e * R.envuelve * (1 - t / L);
      let i = r.spriteScreenCenter,
        a = r.depthScale,
        s = p(r) * 1.1 * a;
      for (; this.acc.envuelve >= 1;) {
        --this.acc.envuelve;
        let e = l(0, Math.PI * 2),
          t = Math.sin(e) < 0;
        this.ctx.fx.smoke.spawn({
          texture: o().puff,
          x: i.x + Math.cos(e) * s,
          y: i.y + Math.sin(e) * s * .45,
          vx: -Math.sin(e) * s * 2.4,
          vy: Math.cos(e) * s * 1.1 - 6 * a,
          drag: 1.8,
          life: l(.35, .55),
          scaleFrom: .2 * a,
          scaleTo: .48 * a,
          alphaFrom: t ? .6 : .25,
          alphaTo: 0,
          tint: c(I.humo),
          rotation: l(0, 6.28),
          depthScale: a
        })
      }
    }
    dibujarReventon(e, r) {
      if (this.final?.tipo !== `golpe`) {
        this.flash.visible = !1, this.halo.visible = !1;
        for (let e of this.ondas) e.visible = !1;
        return
      }
      let i = R,
        a = n(e / .4);
      _(this.flash, r.x, r.y, (24 + 46 * t(a)) * r.scale * this.regla.zone, .35 * (1 - a));
      for (let [a, o] of this.ondas.entries()) {
        let s = n((e - .02 - a * i.escalonOnda) / i.duraOnda),
          c = i.radioOnda * (.2 + .8 * t(s)) * (1 - .15 * a) * r.scale * this.regla.zone;
        P(o, r.x, r.y, c, s > 0 ? .65 * (1 - s) * (1 - s) : 0, a === 1 ? I.lila : I.bruma)
      }
    }
    motas(e, t, n, r) {
      let i = e.scale;
      this.ctx.fx.smoke.burst(t, () => {
        let t = l(0, Math.PI * 2),
          a = l(.4, 1) * n * i;
        return {
          texture: o().puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .6,
          drag: 2.6,
          life: l(r * .6, r),
          scaleFrom: .2 * i,
          scaleTo: .5 * i,
          alphaFrom: .6,
          alphaTo: 0,
          tint: c(I.humo),
          rotation: l(0, 6.28),
          depthScale: i
        }
      })
    }
  };
export {
  F as n, z as t
};