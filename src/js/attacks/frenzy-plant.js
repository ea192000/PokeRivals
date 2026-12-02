import { a as e, w as t } from "/js/engine/canvas-pool.js";
import { $a as n, prFrenzyPlant as r } from "/js/rules/regions.js";
import { ja as i, uo as a } from "/js/rules/regions.js";
import { a as o, gt as s, o as c, t as l } from "/js/game/curves.js";
import { d as u, g as d, _ as f, o as p, t as m, u as h } from "/js/game/textures.js";
import { t as g } from "/js/effects/range.js";
import { n as _ } from "/js/game/stream.js";
import { online_a as v, s as y, o as b } from "/js/game/indicator-shapes.js";
import { n as x } from "/js/game/visual-random.js";
import { t as S } from "/js/game/earthquake-palette.js";
import { t as C } from "/js/engine/strip-indices.js";
import { i as w } from "/js/effects/beam-shared.js";
import { n as ee, t as te } from "/js/rules/beam-rule.js";
import { t as T } from "/js/rules/rule-visual.js";
import { n as E, t as D } from "/js/effects/grass-palette.js";
import { a as O } from "/js/effects/power-whip-shapes.js";
import { n as k, r as A, t as j } from "/js/effects/ultimates.js";
import { n as M } from "/js/effects/power-light.js";
import { t as N } from "/js/effects/recharge.js";
import { t as P } from "/js/effects/visual-clock.js";
import { t as F } from "/js/effects/ground-break-art.js";
import { t as I } from "/js/effects/hydro-cannon-shared.js";
var L = {
    carga: j.carga,
    giroMax: j.giroMax,
    sostiene: .5,
    empuje: 34,
    aturde: .5
  },
  R = {
    carga: L.carga,
    giroMax: L.giroMax,
    sostiene: L.sostiene,
    empuje: L.empuje,
    aturde: L.aturde,
    alcance: 240,
    radio: 14,
    velocidad: 950,
    sueltaAlSalir: !1,
    alPunto: I.minimo,
    recargaLista: (e, t) => A(e, t)
  },
  z = .9,
  B = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uAspect;
uniform float uSap;
uniform float uSoil;
uniform vec4 uColor;

${h}
${D}
${p}

const float EXT = ${1.9.toFixed(4)};
const vec3 BARK = vec3(0.20, 0.17, 0.08);
const vec3 SOIL = vec3(0.30, 0.22, 0.14);

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float r = abs(v);
  float along = u * uAspect;
  // espinas: púas desparejas en cada borde, más chicas hacia la punta, que no se repiten iguales
  float side = step(0.0, v);
  float ph = along * 1.35 + side * 1.7 + uSeed;
  float spikeN = noise(vec2(floor(ph) + uSeed, side * 3.0));
  float spike = pow(max(0.0, 1.0 - abs(fract(ph) - 0.5) * 2.0), 3.0) * step(0.35, spikeN) * (0.75 - 0.45 * u) * smoothstep(0.08, 0.2, u);
  float n = fbm(vec2(along * 1.4 + uSeed, v * 1.6 - t * 0.8));
  float n2 = fbm(vec2(along * 3.6 - t * 1.5, v * 3.2 + uSeed));
  // la punta se afina en aguja; el borde se come con ruido
  float tipCap = smoothstep(0.82, 1.0, u) * 2.4;
  float edge = r - spike * 0.95 + (n - 0.5) * 0.35 + (n2 - 0.5) * 0.15 + tipCap * (0.5 + r);
  float body = 1.0 - smoothstep(0.82, 1.02, edge);
  // la base sale del piso: arranca comida por la tierra
  body *= smoothstep(0.0, 0.07, u + (n - 0.5) * 0.05);
  float thick = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
  // corteza: vetas a lo largo, nudos que se abren y surcos hondos
  float grain = sin(v * 9.0 + n * 5.0 + along * 0.4) * 0.5 + 0.5;
  float knot = smoothstep(0.62, 0.8, fbm(vec2(along * 0.9 + uSeed * 2.0, v * 0.8)));
  float lit = smoothstep(0.5, -0.8, v) * thick;
  vec3 col = mix(BARK, G_DEEP, smoothstep(0.05, 0.55, u) * 0.85 + lit * 0.2);
  col = mix(col, G_LEAF, smoothstep(0.35, 1.0, u) * (0.55 + 0.35 * lit));
  col = mix(col, col * 0.55, (1.0 - grain) * 0.45 * thick + knot * 0.3);
  col = mix(col, G_LIME, lit * lit * 0.35);
  // las púas son más claras en la punta (verde pálido), oscuras en la base
  col = mix(col, mix(G_DEEP, G_PALE, 0.5), spike * smoothstep(0.2, 1.0, r) * 0.6);
  // savia: un hilo de luz lima que corre por el centro hacia la punta
  float pulse = 0.5 + 0.5 * sin(along * 2.2 - t * 14.0);
  float sap = exp(-pow(v / 0.22, 2.0)) * pulse * uSap * smoothstep(0.1, 0.4, u) * (1.0 - smoothstep(0.85, 1.0, u));
  col = mix(col, G_LIME, sap * 0.6);
  col += G_PALE * sap * 0.18;
  // tierra pegada en la base
  col = mix(col, SOIL, (1.0 - smoothstep(0.04, 0.22, u + (n2 - 0.5) * 0.1)) * uSoil);
  float a = body;
  vec3 pc = col * a;
  // halo verde suave fuera del borde (mezcla normal, poco)
  float halo = exp(-pow(max(r - 0.85, 0.0) / 0.5, 2.0)) * (1.0 - body) * smoothstep(0.15, 0.4, u) * uSap * 0.25;
  pc += G_LEAF * halo;
  a += halo * 0.5;
  float mask = 1.0 - smoothstep(EXT * 0.8, EXT * 0.98, r);
  float k = mask * uAlpha;
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  V = e => ({
    value: e,
    type: `f32`
  }),
  H = class {
    mesh;
    geometry;
    shader;
    u;
    n;
    constructor(n, r = Math.random() * 50) {
      this.n = n, this.geometry = new f({
        positions: new Float32Array(n * 4),
        uvs: new Float32Array(n * 4),
        indices: C(n - 1)
      }), this.shader = e.from({
        gl: {
          vertex: u,
          fragment: B,
          name: `frenzy-plant-root`
        },
        resources: {
          rootUniforms: {
            uTime: V(0),
            uSeed: V(r),
            uAlpha: V(1),
            uAspect: V(6),
            uSap: V(1),
            uSoil: V(1)
          }
        }
      }), this.u = this.shader.resources.rootUniforms.uniforms, this.mesh = new d({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let n = t.alpha > .002 && e.length === this.n;
      if (this.mesh.visible = n, !n) return;
      let r = O(e, z);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs;
      let i = this.u;
      i.uTime = t.time, i.uAlpha = t.alpha, i.uAspect = t.aspect, i.uSap = t.sap, i.uSoil = t.soil
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };

function U(e, t, n, r, i) {
  let a = 1 - e;
  return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i
}

function W(e, t) {
  let n = Math.sign(e.base.x - e.cima.x) || 1,
    r = {
      x: e.base.x + n * e.abomba,
      y: e.base.y - e.alto * .9
    },
    i = {
      x: e.cima.x + n * e.abomba * 1.2,
      y: e.cima.y - e.alto * .45
    },
    a = Math.max(.02, Math.min(1, e.crece)),
    o = [];
  for (let n = 0; n < t; n++) {
    let s = n / (t - 1),
      c = s * a,
      l = U(c, e.base.x, r.x, i.x, e.cima.x),
      u = U(c, e.base.y, r.y, i.y, e.cima.y),
      d = U(Math.min(1, c + .01), e.base.x, r.x, i.x, e.cima.x) - l,
      f = U(Math.min(1, c + .01), e.base.y, r.y, i.y, e.cima.y) - u,
      p = Math.hypot(d, f) || 1,
      m = Math.sin(c * 7 - e.time * 9 + e.fase) * e.serpentea * c;
    l += -f / p * m, u += d / p * m, o.push({
      x: l,
      y: u,
      hw: e.ancho + (e.punta - e.ancho) * s ** .85,
      u: s
    })
  }
  return o
}

function G(e, t, n, r, i, a) {
  let o = [],
    s = Math.max(.02, Math.min(1, i));
  for (let i = 0; i < a; i++) {
    let c = i / (a - 1),
      l = c * s;
    o.push({
      x: e.x + (t.x - e.x) * l,
      y: e.y + (t.y - e.y) * l - Math.sin(l * Math.PI) * n,
      hw: r * (1 - .75 * c ** 1.2),
      u: c
    })
  }
  return o
}
var K = 18,
  q = {
    brotan: 5,
    camino: 3,
    pies: 3
  },
  J = 8,
  Y = {
    rompe: 0,
    crece: .08,
    hunde: .3
  },
  X = {
    alto: 58,
    ancho: 6.5,
    punta: 1.1,
    abomba: 15
  },
  Z = {
    quieto: 1.2,
    borra: 1.2
  },
  ne = class extends T {
    piso = this.pieza(new F);
    brotan = [];
    camino = [];
    pies = [];
    luz;
    recarga;
    reloj = new P;
    polvo;
    acc = {
      carga: 0,
      frente: 0
    };
    tramos = Array(J).fill(-1);
    brote = null;
    golpeEn = -1;
    apagadoEn = -1;
    ahogada = !1;
    constructor(e, t) {
      super(e, t);
      let r = this.caster.container.parent ?? e.fx.world;
      for (let e = 0; e < q.brotan; e++) this.brotan.push(this.pieza(new H(K)));
      for (let e = 0; e < q.camino; e++) this.camino.push(this.pieza(new H(K)));
      for (let e = 0; e < q.pies; e++) this.pies.push(this.pieza(new H(K)));
      for (let e of [...this.brotan, ...this.camino, ...this.pies]) r.addChild(e.mesh);
      this.luz = this.pieza(new M(e, t.caster, {
        halo: E.leaf,
        nucleo: E.pale,
        sombra: 266250
      })), e.fx.floor.addChild(this.piso.mesh), this.recarga = this.pieza(new N(e, this.caster)), this.polvo = S(n(e)).dust
    }
    alFase(e) {
      e.nombre === `ahogo` ? this.fizzle() : e.nombre === `suelta` ? (this.ctx.fx.shake(4, .18), this.luz.soltar()) : e.nombre === `golpe` ? this.alGolpe() : e.nombre === `apaga` ? this.apagadoEn = this.reloj.t : e.nombre === `listo` && this.recarga.end()
    }
    dibujar(e) {
      if (this.reloj.avanzar(this.regla, e), this.ahogada) return !0;
      let t = this.regla,
        n = t.fase === `carga`;
      this.luz.update(e), this.dibujarPies(e, n), t.fase === `rayo` && this.avanzarFrente(e), this.dibujarCamino(), this.dibujarBrote(), t.fase === `recarga` && this.recarga.update(e, k(t.t, t.apagadoEn));
      let r = this.dibujarPiso();
      return t.fase === `fin` && r
    }
    dibujarPies(e, t) {
      let n = this.caster,
        r = t ? l(this.reloj.t / L.carga) : 0,
        a = t ? c(r) : Math.max(0, 1 - (this.reloj.t - L.carga) / .25),
        o = i(n.x, n.z, this.ctx.fx.camX),
        s = o.scale;
      if (this.pies.forEach((e, t) => {
          if (a <= .01) {
            e.hide();
            return
          }
          let c = Math.PI * (.15 + .7 * (t / (q.pies - 1))) + Math.PI,
            l = n.x + Math.cos(c) * 16,
            u = n.z + Math.sin(c) * 9,
            d = i(l, u, this.ctx.fx.camX),
            f = W({
              base: {
                x: d.sx,
                y: d.sy
              },
              cima: {
                x: d.sx + (d.sx - o.sx) * .6,
                y: d.sy - 18 * s
              },
              abomba: 4 * s,
              alto: 16 * s,
              ancho: 3 * s,
              punta: .6 * s,
              crece: a * (.85 + .15 * Math.sin(this.time * 9 + t)),
              serpentea: 2.2 * s,
              time: this.time,
              fase: t * 2.1
            }, K);
          e.draw(f, {
            time: this.time,
            alpha: 1,
            aspect: 4,
            sap: .6 + .4 * r,
            soil: 1
          }), e.mesh.zIndex = -u
        }), !t) return;
      this.luz.cargar(r);
      let u = m();
      for (this.acc.carga += e * (30 + 60 * r); this.acc.carga >= 1;) {
        --this.acc.carga;
        let e = Math.random() * this.regla.largo * (.3 + .7 * r),
          t = this.enCamino(e, (Math.random() - .5) * this.regla.radio * 1.6),
          n = (.14 + Math.random() * .12) * t.scale;
        this.ctx.fx.smoke.spawn({
          texture: u.puff,
          x: t.sx,
          y: t.sy,
          vx: (Math.random() - .5) * 14 * t.scale,
          vy: -(10 + Math.random() * 18) * t.scale,
          life: .4 + Math.random() * .2,
          scaleFrom: n,
          scaleTo: n * 1.6,
          alphaFrom: .35,
          alphaTo: 0,
          tint: this.polvo,
          rotation: Math.random() * 6.28,
          depthScale: t.scale
        })
      }
      this.ctx.fx.shake(.4 + 1.4 * r * r, .05)
    }
    enCamino(e, t = 0) {
      let n = this.regla;
      return i(n.boca.x + n.dir.x * e - n.dir.z * t, n.boca.z + n.dir.z * e + n.dir.x * t, this.ctx.fx.camX)
    }
    avanzarFrente(e) {
      let t = this.regla,
        n = t.largo / 9;
      for (let e = 0; e < J; e++) this.tramos[e] === -1 && t.frente >= n * (e + 1) && (this.tramos[e] = this.reloj.t);
      let r = t.blanco !== null || t.frente >= t.largo - .5;
      if (!this.brote && r && this.brotar(), this.brote) return;
      let i = this.enCamino(t.frente),
        a = m();
      for (this.acc.frente += e * 160; this.acc.frente >= 1;) {
        --this.acc.frente;
        let e = i.scale,
          t = (.2 + Math.random() * .2) * e;
        this.ctx.fx.smoke.spawn({
          texture: Math.random() < .3 ? a.rock : a.puff,
          x: i.sx + (Math.random() - .5) * 14 * e,
          y: i.sy - 2 * e,
          vx: (Math.random() - .5) * 70 * e,
          vy: -(60 + Math.random() * 90) * e,
          gravity: 380 * e,
          life: .45 + Math.random() * .2,
          scaleFrom: t,
          scaleTo: t * 1.4,
          alphaFrom: .7,
          alphaTo: 0,
          tint: this.polvo,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 8,
          depthScale: e
        })
      }
    }
    brotar() {
      let e = this.regla,
        t = e.blanco,
        n = e.mordida ?? {
          x: e.boca.x + e.dir.x * e.largo,
          z: e.boca.z + e.dir.z * e.largo
        };
      this.brote = {
        at: n,
        en: this.reloj.t,
        altura: t ? w(t) : 24,
        semillas: Array.from({
          length: q.brotan
        }, () => Math.random())
      };
      let r = i(n.x, n.z, this.ctx.fx.camX),
        a = r.scale,
        o = m();
      this.ctx.fx.shake(5, .2), this.ctx.fx.smoke.burst(26, () => {
        let e = Math.random() * Math.PI * 2,
          t = (70 + Math.random() * 120) * a,
          n = (.3 + Math.random() * .3) * a;
        return {
          texture: Math.random() < .35 ? o.rock : o.puff,
          x: r.sx,
          y: r.sy - 3 * a,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .45 - 90 * a,
          gravity: 300 * a,
          drag: .6,
          life: .7 + Math.random() * .4,
          scaleFrom: n,
          scaleTo: n * 1.8,
          alphaFrom: .6,
          alphaTo: 0,
          tint: this.polvo,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 8,
          depthScale: a
        }
      })
    }
    dibujarCamino() {
      let e = this.regla;
      this.camino.forEach((t, n) => {
        let r = e.largo * (.25 + .22 * n),
          i = Math.min(7, Math.floor(r / (e.largo / 9)) - 1),
          a = i >= 0 ? this.tramos[i] ?? -1 : -1;
        if (a < 0 || r > e.frente) {
          t.hide();
          return
        }
        let o = this.reloj.t - a,
          s = c(l(o / .12)) * (1 - (this.apagadoEn >= 0 ? l((this.reloj.t - this.apagadoEn) / Y.hunde) : 0));
        if (s <= .01) {
          t.hide();
          return
        }
        let u = (n % 2 == 0 ? 1 : -1) * e.radio * .4,
          d = this.enCamino(r, u),
          f = this.enCamino(r + 30, -u),
          p = G({
            x: d.sx,
            y: d.sy
          }, {
            x: f.sx,
            y: f.sy
          }, (14 + 4 * n) * d.scale, 4.5 * d.scale, s, K);
        t.draw(p, {
          time: this.time,
          alpha: 1,
          aspect: 5,
          sap: .7,
          soil: 1
        }), t.mesh.zIndex = -(e.boca.z + e.dir.z * (r + 15))
      })
    }
    dibujarBrote() {
      let e = this.brote;
      if (!e) {
        for (let e of this.brotan) e.hide();
        return
      }
      let t = this.reloj.t - e.en - Y.rompe,
        n = t <= 0 ? 0 : o(l(t / Y.crece)),
        r = this.apagadoEn >= 0 ? l((this.reloj.t - this.apagadoEn) / Y.hunde) : 0,
        a = n * (1 - r * r),
        s = i(e.at.x, e.at.z, this.ctx.fx.camX),
        c = s.scale,
        u = this.golpeEn >= 0 ? Math.exp(-(this.reloj.t - this.golpeEn) / .12) : 0,
        d = s.sy - (e.altura * .75 + 14 - 10 * u) * c,
        f = this.regla.radio + 12;
      this.brotan.forEach((t, n) => {
        if (a <= .01) {
          t.hide();
          return
        }
        let r = e.semillas[n] ?? .5,
          o = n / q.brotan * Math.PI * 2 + r * .8,
          l = {
            x: e.at.x + Math.cos(o) * f,
            z: e.at.z + Math.sin(o) * f * .9
          },
          p = i(l.x, l.z, this.ctx.fx.camX),
          m = (X.alto + 14 * r) * c,
          h = W({
            base: {
              x: p.sx,
              y: p.sy
            },
            cima: {
              x: s.sx + Math.cos(o) * 5 * c,
              y: d + Math.sin(o) * 3 * c
            },
            abomba: X.abomba * c,
            alto: m,
            ancho: X.ancho * c,
            punta: X.punta * c,
            crece: a,
            serpentea: (2.5 + 2 * u) * c,
            time: this.time,
            fase: r * 6.28
          }, K);
        t.draw(h, {
          time: this.time,
          alpha: 1,
          aspect: m * 1.6 / (X.ancho * 2 * c),
          sap: .6 + .4 * u,
          soil: 1
        }), t.mesh.zIndex = -l.z
      })
    }
    dibujarPiso() {
      let e = this.regla,
        t = this.reloj.t,
        n = this.apagadoEn >= 0 ? t - this.apagadoEn : -1,
        r = n < 0 ? 1 : 1 - l((n - Z.quieto) / Z.borra),
        i = [],
        a = e.fase === `carga` ? l(e.t / L.carga) : 1;
      i.push({
        at: this.caster.pos,
        radius: 18,
        open: .6 * a,
        crater: .15 * a,
        heave: .35 * a,
        glow: .3 * a,
        seed: 1.3,
        fade: r
      });
      let o = e.largo / 9;
      this.tramos.forEach((n, a) => {
        if (n < 0) return;
        let s = c(l((t - n) / .12)),
          u = o * (a + 1);
        i.push({
          at: {
            x: e.boca.x + e.dir.x * u,
            z: e.boca.z + e.dir.z * u
          },
          radius: e.radio + 8,
          open: s,
          crater: .25 * s,
          heave: .8 * s,
          glow: .2 * (1 - s),
          seed: a * 1.7,
          fade: r
        })
      });
      let s = this.brote;
      if (s) {
        let n = c(l((t - s.en) / .1));
        i.push({
          at: s.at,
          radius: e.radio + 26,
          open: n,
          crater: .7 * n,
          heave: n,
          glow: .4 * (1 - n),
          seed: 9.1,
          fade: r
        })
      }
      return this.piso.draw(i, this.ctx.fx.camX, 1, this.time), n >= Z.quieto + Z.borra || e.fase === `fin` && this.apagadoEn < 0
    }
    alGolpe() {
      this.golpeEn = this.reloj.t;
      let e = this.regla,
        t = e.blanco;
      if (!t) return;
      let n = !!e.resultado && e.resultado.efectividad > 1;
      this.ctx.fx.shake(n ? 11 : 9, .32), this.luz.impactar(t.pos, w(t) * .6, n || (e.resultado?.dano ?? 0) > 0);
      let r = t.bodyScreenPoint,
        i = t.depthScale,
        a = m();
      this.ctx.fx.particles.burst(26, () => {
        let e = Math.random() * Math.PI * 2,
          t = (90 + Math.random() * 180) * i;
        return {
          texture: a.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 60 * i,
          gravity: 260 * i,
          drag: 1.4,
          life: .45 + Math.random() * .3,
          scaleFrom: (.22 + Math.random() * .12) * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: x(E.sparks),
          faceVelocity: !0,
          stretch: 1.3,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: i
        }
      })
    }
    fizzle() {
      this.ahogada = !0, this.luz.cortar();
      for (let e of this.pies) e.hide();
      let e = this.caster,
        t = e.feetScreenPoint,
        n = e.depthScale,
        r = m();
      this.ctx.fx.smoke.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 60) * n,
          a = (.2 + Math.random() * .15) * n;
        return {
          texture: r.puff,
          x: t.x,
          y: t.y - 2 * n,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .4 - 20 * n,
          drag: 2,
          life: .5,
          scaleFrom: a,
          scaleTo: a * 1.8,
          alphaFrom: .5,
          alphaTo: 0,
          tint: this.polvo,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
  };

function Q(e, t, n, r, i) {
  let a = new te(e, t, n, r, R);
  return i?.(a), s(e).add(a), !0
}
var re = {
  ...r,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= g(e) * .75
  }
};

function $(e, t, n, r) {
  let i = _(e.pos, r);
  return ee(i, r, g(t), n, R.alPunto, v(e, t, r))
}
var ie = {
  ...re,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new ne(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = n.radio ?? 14,
        o = $(t, n, r, i),
        s = _(t.pos, i);
      e.arrow(s, i, o, b(a), t.pos), e.target({
        x: s.x + i.x * o,
        z: s.z + i.z * o
      }, i, a + 12, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 14) + a.bodyRadius;
      return y(e, `haz`, _(e.caster.pos, e.toCursor), e.toCursor, $(e.caster, e.move, e.cursor, e.toCursor), () => t)
    }
  }
};
export {
  ie as
  default
};