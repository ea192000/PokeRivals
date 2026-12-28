import { Qr as e, $a as t, prWoodHammer as n, eo as r, Pi as i } from "/js/rules/regions.js";
import { Oa as a, ja as o, Ui as s, uo as c, Xi as l, zi as u, Vi as d } from "/js/rules/regions.js";
import { c as f, gt as p, l as m, n as h, o as g, t as _ } from "/js/game/curves.js";
import { n as v, t as y, u as b } from "/js/game/textures.js";
import { xn as x, v as S, $ as C } from "/js/game/curves.js";
import { n as w, t as T, zoneScale } from "/js/effects/range.js";
import { r as ee } from "/js/game/indicator-shapes.js";
import { prCaminaCargando as E, l as D } from "/js/rules/rules.js";
import { n as O, t as k } from "/js/game/visual-random.js";
import { i as A, n as j, r as M } from "/js/game/shader-mesh.js";
import { t as N } from "/js/game/earthquake-palette.js";
import { t as P } from "/js/rules/rule-visual.js";
import { t as F } from "/js/rules/phase-rule.js";
import { a as I, i as L } from "/js/effects/hoenn-grass-bug.js";
import { t as R } from "/js/effects/body-slam-art.js";
var z = {
  aviso: i.largo,
  camina: E.factor,
  salto: .3,
  cima: .34,
  altura: 64,
  distanciaMinima: 20,
  radio: 2 * c.bodyRadius + 14,
  parada: .13,
  empuje: 58,
  aturdimiento: .32,
  recuperaGolpe: .24,
  recuperaFallo: .6,
  retrocesoEn: .22,
  tinteRetroceso: 8367676
};

function B(e, t, n, r) {
  let i = t.x - e.x,
    o = t.z - e.z,
    s = a.hypot(i, o),
    c = s > 1e-6 ? i / s : r.x,
    l = s > 1e-6 ? o / s : r.z,
    u = z.distanciaMinima,
    d = Math.min(Math.max(n, u), Math.max(u, s));
  return {
    x: e.x + c * d,
    z: e.z + l * d
  }
}

function V(e, t, n) {
  let r = Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0)),
    i = 1 - (1 - r) * (1 - r),
    o = {
      x: e.x + (t.x - e.x) * i,
      z: e.z + (t.z - e.z) * i
    },
    s = z.cima,
    c = r <= s ? z.altura * a.sin(r / s * (Math.PI / 2)) : z.altura * (1 - a.pow((r - s) / (1 - s), 2));
  return {
    pos: o,
    altura: Math.max(0, c)
  }
}

function H(e, t, n, r = 0, zone = 1) {
  return n === `suelo` && u(e, t) <= z.radio * zone + r
}
var U = `
const vec3 M_HONDA = vec3(0.13, 0.08, 0.04);
const vec3 M_CORTEZA = vec3(0.33, 0.21, 0.11);
const vec3 M_TIBIA = vec3(0.52, 0.36, 0.19);
const vec3 M_MUSGO = vec3(0.22, 0.38, 0.12);
const vec3 S_HOJA = vec3(0.18, 0.60, 0.23);
const vec3 S_CLARO = vec3(0.44, 0.82, 0.29);
const vec3 S_HILO = vec3(0.82, 0.95, 0.48);
vec3 cortezaRamp(float h, float musgo) {
  vec3 c = mix(M_HONDA, M_CORTEZA, smoothstep(0.05, 0.45, h));
  c = mix(c, M_TIBIA, smoothstep(0.55, 0.95, h));
  return mix(c, M_MUSGO, musgo);
}
vec3 savia(float h) {
  vec3 c = mix(S_HOJA, S_CLARO, smoothstep(0.2, 0.6, h));
  return mix(c, S_HILO, smoothstep(0.65, 1.0, h));
}
`,
  W = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uSavia;
uniform float uRompe;
uniform float uAlpha;
uniform vec4 uColor;

${b}
${v}
${U}

void main() {
  // u: de la base (0) a la cabeza (1); v: de costado (−1..1)
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  // el perfil: tronco que se ensancha en la cabeza (el mazo), con nudos que lo deforman
  float nudo = noise(vec2(u * 5.0 + uSeed, 3.1)) - 0.5;
  float ancho = mix(0.5, 0.95, smoothstep(0.55, 0.9, u)) * (1.0 + nudo * 0.18) * (1.0 - smoothstep(0.93, 1.0, u) * 0.35);
  float borde = noise(vec2(u * 9.0 - t * 0.6, v * 3.0 + uSeed)) - 0.5;
  float d = abs(v) / max(ancho, 0.05) + borde * 0.22;
  float cuerpo = 1.0 - smoothstep(0.72, 1.0, d);
  // base y punta que se disuelven
  cuerpo *= smoothstep(0.0, 0.12, u + (noise(vec2(v * 4.0, t)) - 0.5) * 0.08);
  cuerpo *= 1.0 - smoothstep(0.96, 1.04, u + (noise(vec2(v * 5.0 + 2.0, t)) - 0.5) * 0.06);
  // la corteza: estrías a lo largo (ruido estirado) y vetas que curvan alrededor de los nudos
  float veta = fbm(vec2(u * 2.2 + nudo * 0.6, v * 7.5 + uSeed));
  float estria = smoothstep(0.35, 0.75, fbm(vec2(u * 1.3, v * 15.0 + uSeed * 1.7)));
  // redondeo del tronco: luz de costado, sombra del otro lado
  float redondo = sqrt(max(0.0, 1.0 - min(1.0, d) * min(1.0, d)));
  float luz = clamp(0.35 + 0.65 * redondo * (0.6 - 0.4 * v), 0.0, 1.0);
  float musgo = smoothstep(0.62, 0.85, noise(vec2(u * 6.0, v * 4.0 + uSeed))) * 0.55;
  vec3 col = cortezaRamp(clamp(veta * 0.6 + estria * 0.25 + luz * 0.35, 0.0, 1.0), musgo) * (0.55 + 0.6 * luz);
  // la savia de luz por las grietas de la corteza: hilos finos a lo largo que laten y suben hacia la cabeza
  float grieta = 1.0 - smoothstep(0.0, 0.07 + 0.05 * uRompe, abs(fbm(vec2(u * 3.0 - t * 1.4, v * 6.0 + uSeed)) - 0.5));
  float corre = 0.55 + 0.45 * sin(u * 18.0 - t * 14.0);
  float s = grieta * (0.35 + 0.65 * smoothstep(0.3, 0.95, u)) * corre * uSavia;
  s += grieta * uRompe * 1.2;
  col = mix(col, savia(clamp(0.4 + 0.6 * s, 0.0, 1.0)), clamp(s, 0.0, 0.9));
  // el filo de la cabeza, apenas más claro (el blanco solo en lo más denso de la savia, R18)
  col = mix(col, vec3(0.94, 1.0, 0.86), smoothstep(0.85, 1.2, s) * 0.35);
  // al final se astilla: la madera se come en jirones a lo largo, desde las grietas
  float jiron = fbm(vec2(u * 3.0, v * 9.0 + uSeed * 2.3) + vec2(-t * 0.8, 0.0));
  cuerpo *= 1.0 - smoothstep(jiron - 0.12, jiron + 0.05, uRompe * 1.15);
  // el aura de savia alrededor de la madera: energía Planta que respira con ruido (mezcla normal, R19), más viva en la
  // cabeza; se va con la madera al astillarse
  float fuera = max(d - 0.85, 0.0);
  float halo = exp(-fuera * 3.2) * (1.0 - smoothstep(0.6, 1.0, cuerpo)) * smoothstep(0.02, 0.2, u) * (1.0 - smoothstep(0.9, 1.08, u));
  halo *= (0.55 + 0.45 * noise(vec2(u * 6.0 - t * 3.0, v * 2.0 + uSeed))) * (0.35 + 0.65 * smoothstep(0.35, 0.9, u)) * uSavia * (1.0 - uRompe);
  float aHalo = halo * 0.55;
  vec3 colHalo = savia(0.35 + 0.4 * halo);
  float aCuerpo = clamp(cuerpo, 0.0, 1.0);
  vec3 rgb = col * aCuerpo + colHalo * aHalo * (1.0 - aCuerpo);
  float aTot = aCuerpo + aHalo * (1.0 - aCuerpo);
  float k = uPower * uAlpha;
  finalColor = vec4(rgb * k, aTot * k) * uColor;
}
`,
  G = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uK;
uniform float uSavia;
uniform float uAlpha;
uniform vec3 uSombra;
uniform vec3 uGrieta;
uniform vec4 uColor;

${b}
${v}
${U}

void main() {
  // uv en radios del golpe (ya en el plano del piso: el quad es la elipse)
  vec2 p = vUV;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float k = clamp(uK, 0.0, 1.0);
  float n = fbm(vec2(ang * 1.6 + uSeed, r * 3.0));
  // el hundido: lobulado, más oscuro al centro (nada perfectamente redondo, R14)
  float lob = r + (n - 0.5) * 0.35;
  float hundido = (1.0 - smoothstep(0.55, 0.95, lob)) * (0.55 + 0.45 * (1.0 - r));
  // las grietas que salen del centro: quebradas por ruido, más cerca del centro más anchas
  float ramas = noise(vec2(ang * 3.2 + uSeed, r * 1.3)) * 6.2832;
  float g = abs(sin(ang * 4.0 + ramas * 0.5 + fbm(vec2(r * 4.0, ang * 2.0 + uSeed)) * 1.6));
  float grieta = (1.0 - smoothstep(0.0, 0.12 * (1.0 - r * 0.6), g)) * (1.0 - smoothstep(0.75, 1.05, lob)) * smoothstep(0.08, 0.2, r);
  // se borra por manchas: el ruido decide qué se va primero
  float borra = smoothstep(n - 0.15, n + 0.1, k * 1.2);
  float a1 = hundido * 0.55 * (1.0 - borra);
  float a2 = grieta * 0.85 * (1.0 - borra);
  vec3 sav = savia(0.5 + 0.5 * (1.0 - r)) * uSavia;
  vec3 colG = mix(uGrieta, sav, clamp(uSavia, 0.0, 1.0));
  vec3 rgb = uSombra * a1 * (1.0 - a2) + colG * a2;
  float a = clamp(a1 + a2 - a1 * a2, 0.0, 1.0) * (1.0 - smoothstep(0.92, 1.0, r)) * uAlpha;
  finalColor = vec4(rgb * uAlpha, a) * uColor;
}
`,
  K = 1.6,
  q = class extends j {
    constructor(e = Math.random() * 50) {
      super(A({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: W,
        name: `wood-hammer-trunk`,
        grupo: `mazazoTroncoUniforms`,
        uniforms: {
          uTime: M(0),
          uSeed: M(e),
          uPower: M(0),
          uSavia: M(0),
          uRompe: M(0),
          uAlpha: M(1)
        }
      })
    }
    draw(e) {
      let t = Math.hypot(e.ejeX, e.ejeY),
        n = e.alpha > 0 && e.power > 0 && t > 1 && e.ancho > 0;
      if (this.mesh.visible = n, !n) return;
      let r = -e.ejeY / t * e.ancho * K,
        i = e.ejeX / t * e.ancho * K,
        a = e.x,
        o = e.y,
        s = e.x + e.ejeX,
        c = e.y + e.ejeY;
      this.geometry.positions = new Float32Array([a - r, o - i, s - r, c - i, s + r, c + i, a + r, o + i]), this.geometry.uvs = new Float32Array([0, -1.6, 1, -1.6, 1, K, 0, K]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uSavia = e.savia, this.u.uRompe = e.rompe, this.u.uAlpha = e.alpha
    }
  },
  J = e => new Float32Array([(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255]),
  Y = class extends j {
    constructor(e, t, n = Math.random() * 50) {
      super(A({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: G,
        name: `wood-hammer-mark`,
        grupo: `mazazoHuellaUniforms`,
        uniforms: {
          uTime: M(0),
          uSeed: M(n),
          uK: M(0),
          uSavia: M(0),
          uAlpha: M(1),
          uSombra: {
            value: J(e),
            type: `vec3<f32>`
          },
          uGrieta: {
            value: J(t),
            type: `vec3<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.rx > 0;
      this.mesh.visible = t, t && (this.geometry.positions = new Float32Array([e.cx - e.rx, e.cy - e.ry, e.cx + e.rx, e.cy - e.ry, e.cx + e.rx, e.cy + e.ry, e.cx - e.rx, e.cy + e.ry]), this.geometry.uvs = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), this.u.uTime = e.time, this.u.uK = e.k, this.u.uSavia = e.savia, this.u.uAlpha = e.alpha)
    }
  },
  X = {
    largo: 1.4,
    ancho: .27,
    atras: .22,
    tendido: .1,
    astilla: .4,
    huella: 2.4,
    saviaHuella: .45,
    hojasAlza: 34,
    hojasCae: 90,
    astillas: 30,
    hojasGolpe: 22,
    polvo: 20,
    sacudida: 9,
    destello: .08
  },
  Z = {
    corteza: 5913118,
    tibia: 9068084,
    adentro: 14200954,
    honda: 3021838
  },
  te = class extends P {
    mark = this.pieza(new R);
    tronco = this.pieza(new q);
    huella;
    polvo;
    golpeAt = -1;
    caida = null;
    acc = 0;
    constructor(e, n) {
      super(e, n);
      let r = N(t(e));
      this.polvo = {
        claro: r.dust,
        oscuro: r.dustDark
      }, this.huella = this.pieza(new Y(r.shadow, r.fissure)), e.fx.floor.addChild(this.mark.mesh, this.huella.mesh), (n.caster.container.parent ?? e.fx.world).addChild(this.tronco.mesh), this.caster.flashTint(L.claro, z.aviso + .05)
    }
    destroy() {
      this.caster.isRetired || this.caster.setSquash(1, 1), super.destroy()
    }
    alFase(e) {
      e.nombre === `golpe` || e.nombre === `fallo` ? this.alCaer(e.nombre === `golpe`) : e.nombre === `retroceso` && this.alRetroceso()
    }
    dibujar(e) {
      let t = this.regla;
      if (this.caster.isRetired) return !0;
      t.fase === `alza` ? this.dibujarAlza(e) : t.fase === `salto` ? this.dibujarSalto(e) : this.golpeAt < 0 && this.tronco.hide(), this.golpeAt >= 0 && (this.recuperarCuerpo(), this.dibujarTendido()), this.dibujarMarca();
      let n = this.dibujarHuella(),
        r = t.fase === `fin` && !n && (this.golpeAt < 0 || this.time - this.golpeAt > X.tendido + X.astilla);
      return r && this.caster.setSquash(1, 1), r
    }
    haciaEnPantalla(e, t) {
      let n = this.ctx.fx.camX,
        r = o(e.x, e.z, n),
        i = o(e.x + t.x * 10, e.z + t.z * 10, n),
        a = Math.max(1e-6, r.scale * 10),
        s = {
          x: (i.sx - r.sx) / a,
          y: (i.sy - r.sy) / a
        },
        c = Math.hypot(s.x, s.y);
      return c < .5 ? c < 1e-6 ? {
        x: 0,
        y: .5
      } : {
        x: s.x / c * .5,
        y: s.y / c * .5
      } : s
    }
    dirDelSalto() {
      let e = this.regla,
        t = e.fase === `alza` ? this.caster.pos : e.origin,
        n = e.destino.x - t.x,
        r = e.destino.z - t.z,
        i = Math.hypot(n, r);
      return i > .001 ? {
        x: n / i,
        z: r / i
      } : l(this.caster.direction)
    }
    ponerTronco(e, t, n, r, i, a) {
      let o = Math.max(1e-6, this.caster.depthScale),
        s = z.radio * X.largo * o * (.3 + .7 * i),
        c = this.haciaEnPantalla(n, t),
        l = c.x * Math.sin(r) * s,
        u = -Math.cos(r) * s + c.y * Math.sin(r) * s;
      this.tronco.draw({
        x: e.x,
        y: e.y,
        ejeX: l,
        ejeY: u,
        ancho: s * X.ancho,
        power: a.power,
        savia: a.savia,
        rompe: a.rompe,
        time: this.time,
        alpha: 1
      });
      let d = Math.sin(r) * c.y > .15;
      return this.tronco.mesh.zIndex = this.caster.container.zIndex + (d ? .004 : -.004), {
        x: e.x + l,
        y: e.y + u
      }
    }
    dibujarAlza(e) {
      let t = g(m(this.regla.t, 0, z.aviso));
      this.caster.setSquash(1 + .16 * t, 1 - .1 * t);
      let n = this.caster.feetScreenPoint,
        r = -X.atras * h(m(this.regla.t, z.aviso * .55, z.aviso));
      this.ponerTronco(n, this.dirDelSalto(), this.caster.pos, r, t, {
        savia: .4 + .6 * t,
        rompe: 0,
        power: Math.min(1, t * 2.2)
      }), this.hojasQueSuben(e, t)
    }
    dibujarSalto(e) {
      let t = this.regla,
        n = m(t.t, 0, z.salto);
      if (n < z.cima) this.caster.setSquash(f(1.18, 1.06, n / z.cima), f(.88, .96, n / z.cima));
      else {
        let e = h((n - z.cima) / (1 - z.cima));
        this.caster.setSquash(f(1.04, 1.16, e), f(.98, .9, e))
      }
      this.caster.reproject();
      let r = f(-X.atras, Math.PI / 2, h(n)),
        i = this.ponerTronco(this.caster.feetScreenPoint, this.dirDelSalto(), this.caster.pos, r, 1, {
          savia: 1,
          rompe: 0,
          power: 1
        });
      this.hojasDeLaCabeza(e, i)
    }
    hojasDeLaCabeza(e, t) {
      let n = this.caster.depthScale,
        r = I();
      for (this.acc += e * X.hojasCae; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: r,
        x: t.x + k(-10, 10) * n,
        y: t.y + k(-8, 8) * n,
        vx: k(-50, 50) * n,
        vy: k(-40, 10) * n,
        gravity: 120 * n,
        drag: 2,
        life: k(.4, .7),
        scaleFrom: .5 * n,
        scaleTo: .3 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: O([L.hoja, L.claro, L.hilo]),
        rotation: k(0, 6.28),
        rotationSpeed: k(-10, 10),
        blend: `normal`,
        depthScale: n
      })
    }
    dibujarTendido() {
      let e = this.caida;
      if (!e) return;
      let t = this.time - this.golpeAt,
        n = m(t, X.tendido, X.tendido + X.astilla);
      if (n >= 1) {
        this.tronco.hide();
        return
      }
      let r = o(e.base.x, e.base.z, this.ctx.fx.camX);
      this.ponerTronco({
        x: r.sx,
        y: r.sy
      }, e.dir, e.base, Math.PI / 2, 1, {
        savia: 1 - .5 * n,
        rompe: n,
        power: 1
      })
    }
    alCaer(e) {
      this.golpeAt = this.time;
      let t = this.regla;
      this.caida = {
        base: t.destino,
        dir: this.dirDelSalto()
      }, this.caster.reproject();
      let n = X;
      this.ctx.fx.shake(e ? n.sacudida : n.sacudida * .6, e ? .24 : .16), e && this.ctx.fx.flash(L.hilo, n.destello, .06), this.estallido(e)
    }
    recuperarCuerpo() {
      let e = m(this.time - this.golpeAt, 0, .32);
      if (e >= 1) return;
      let t = Math.sin(e * Math.PI * 2.2) * (1 - e) * .2;
      this.caster.setSquash(f(.62, 1, e) + t, f(1.34, 1, e) - t * .6)
    }
    elipse(e) {
      let t = this.ctx.fx.camX,
        n = this.regla.destino,
        r = o(n.x, n.z, t),
        i = o(n.x, n.z - e, t),
        a = o(n.x, n.z + e, t);
      return {
        cx: r.sx,
        cy: (i.sy + a.sy) / 2,
        rx: e * r.scale,
        ry: Math.max(.5, (i.sy - a.sy) / 2)
      }
    }
    dibujarMarca() {
      let {
        fase: e,
        t
      } = this.regla;
      if (e === `alza` && t < z.aviso * .2) {
        this.mark.hide();
        return
      }
      let n = 0,
        r = 0,
        i = 1;
      e === `alza` ? i = m(t, z.aviso * .2, z.aviso * .6) : e === `salto` ? n = h(m(t, 0, z.salto)) : this.golpeAt >= 0 ? (n = 1, r = m(this.time - this.golpeAt, 0, .3), i = 1 - r) : i = 0, i <= 0 ? this.mark.hide() : this.mark.draw({
        ...this.elipse(z.radio * this.regla.zone),
        time: this.time,
        fall: n,
        burst: r,
        alpha: i
      })
    }
    dibujarHuella() {
      if (this.golpeAt < 0) return !1;
      let e = this.time - this.golpeAt,
        t = e / X.huella;
      return this.huella.draw({
        ...this.elipse(z.radio * this.regla.zone),
        k: t,
        savia: 1 - _(e / X.saviaHuella),
        time: this.time,
        alpha: 1
      }), t < 1
    }
    hojasQueSuben(e, t) {
      let n = this.caster.depthScale,
        r = this.caster.feetScreenPoint,
        i = I();
      for (this.acc += e * X.hojasAlza * (.4 + t); this.acc >= 1;) {
        --this.acc;
        let e = k(0, Math.PI * 2),
          t = k(26, 44) * n,
          a = r.x + Math.cos(e) * t,
          o = r.y + Math.sin(e) * t * .5,
          s = k(.32, .5);
        this.ctx.fx.particles.spawn({
          texture: i,
          x: a,
          y: o,
          vx: (r.x - a) / s,
          vy: (r.y - o) / s - k(60, 120) * n,
          drag: .6,
          life: s,
          scaleFrom: .42 * n,
          scaleTo: .2 * n,
          alphaFrom: 0,
          alphaTo: .95,
          tint: O([L.hoja, L.claro, L.hilo]),
          rotation: k(0, 6.28),
          rotationSpeed: k(-9, 9),
          blend: `normal`,
          depthScale: n
        })
      }
    }
    estallido(e) {
      let t = X,
        n = y(),
        r = I(),
        i = this.elipse(z.radio * this.regla.zone),
        a = Math.max(1e-6, this.caster.depthScale),
        o = i.ry / Math.max(1e-6, i.rx),
        s = e ? t.astillas : Math.round(t.astillas * .5);
      for (let e = 0; e < s; e++) {
        let e = k(0, Math.PI * 2),
          t = k(140, 330) * a;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: i.cx + Math.cos(e) * i.rx * .3,
          y: i.cy + Math.sin(e) * i.ry * .3,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * o - k(120, 260) * a,
          gravity: 620 * a,
          drag: 1.2,
          life: k(.4, .7),
          scaleFrom: k(.12, .2) * a,
          scaleTo: .06 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O([Z.corteza, Z.tibia, Z.adentro, Z.adentro]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: a
        })
      }
      for (let e = 0; e < t.hojasGolpe; e++) {
        let e = k(0, Math.PI * 2),
          t = k(80, 200) * a;
        this.ctx.fx.particles.spawn({
          texture: r,
          x: i.cx,
          y: i.cy - 6 * a,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * o - k(100, 200) * a,
          gravity: 160 * a,
          drag: 2.2,
          life: k(.7, 1.1),
          scaleFrom: .5 * a,
          scaleTo: .3 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O([L.hoja, L.claro, L.hondo]),
          rotation: k(0, 6.28),
          rotationSpeed: k(-8, 8),
          blend: `normal`,
          depthScale: a
        })
      }
      this.ctx.fx.smoke.burst(t.polvo, e => {
        let r = e / t.polvo * Math.PI * 2 + k(0, .3),
          s = Math.cos(r),
          c = Math.sin(r),
          l = k(110, 190) * a;
        return {
          texture: n.puff,
          x: i.cx + s * i.rx * .6,
          y: i.cy + c * i.ry * .6,
          vx: s * l,
          vy: c * l * o - k(14, 34) * a,
          drag: 3,
          life: k(.5, .85),
          scaleFrom: .2 * a,
          scaleTo: .6 * a,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .6 ? this.polvo.claro : this.polvo.oscuro,
          rotation: k(0, 6.28),
          rotationSpeed: k(-1.5, 1.5),
          depthScale: a
        }
      })
    }
    alRetroceso() {
      let e = y(),
        t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (let r = 0; r < 12; r++) {
        let r = k(-Math.PI, 0),
          i = k(90, 180) * n;
        this.ctx.fx.particles.spawn({
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 500 * n,
          drag: 1.5,
          life: k(.3, .5),
          scaleFrom: .12 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O([Z.tibia, Z.adentro, Z.honda]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        })
      }
    }
  },
  ne = .5,
  re = class extends F {
    fase = `alza`;
    destino;
    origin;
    pego = !1;
    recoverFor = 0;
    destinar;
    lastAim;
    retrocesoPendiente = 0;
    constructor(e, t, n, r, i) {
      super(e, t, n), this.zone = zoneScale(t), this.destinar = i, this.lastAim = r, this.origin = t.pos, this.destino = i(t.pos, r), t.lockControl(!0), t.allowMoveWhileLocked = !0, t.speedFactor = z.camina, t.faceTowardWorld(this.destino), t.play(`Charge`, !0)
    }
    update(e) {
      if (this.caster.isRetired) return this.fase = `fin`, this.liberar(), !0;
      // Quick Draw: only the windup (raise) clock runs faster
      switch (this.liberada || this.caster.setArmored(this.caster.isAlive && x(this.move.id, this.fase)), this.t += e * (this.fase === `alza` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase) {
        case `alza`:
          return this.updateAlza();
        case `salto`:
          this.updateSalto();
          break;
        case `golpe`:
        case `recupera`:
          this.fase === `golpe` && this.t >= Math.min(this.recoverFor, z.parada) && (this.fase = `recupera`), this.retrocesoPendiente > 0 && this.t >= z.retrocesoEn && this.aplicarRetroceso(), this.t >= this.recoverFor && this.terminar()
      }
      return this.fase === `fin`
    }
    updateAlza() {
      if (this.cortadoEnElAviso) return this.fase = `fin`, this.liberar(), !0;
      let e = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      return this.lastAim = e, this.destino = this.destinar(this.caster.pos, e), this.caster.faceTowardWorld(this.destino), this.t >= z.aviso && this.startSalto(), !1
    }
    startSalto() {
      this.fase = `salto`, this.t = 0, this.origin = this.caster.pos, this.destino = this.destinar(this.origin, this.lastAim), this.caster.allowMoveWhileLocked = !1, this.caster.speedFactor = 1, this.caster.estado = `aire`, this.caster.playHold(`Attack`, ne), this.emitirFase(`salto`, {
        en: this.destino
      })
    }
    updateSalto() {
      if (!this.caster.isAlive) {
        this.aterrizar(), this.terminar();
        return
      }
      let e = m(this.t, 0, z.salto),
        t = V(this.origin, this.destino, e);
      this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura, e >= 1 && this.golpear()
    }
    golpear() {
      this.aterrizar(), this.fase = `golpe`, this.t = 0;
      let t = C(this.ctx, this.caster).filter(e => !e.isInvulnerable && s(`melee`, e.estado) > 0 && H(this.destino, e.pos, e.estado, d(e), this.zone)),
        n = 0;
      for (let e of t) {
        let t = S(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: z.empuje,
          stun: z.aturdimiento
        }, this.destino);
        t && t.dano > 0 && (n += t.dano)
      }
      this.pego = n > 0, this.retrocesoPendiente = e(n, this.move.retroceso ?? 0), this.recoverFor = this.pego ? z.parada + z.recuperaGolpe : z.recuperaFallo, this.recoverFor = Math.max(this.recoverFor, this.retrocesoPendiente > 0 ? z.retrocesoEn : 0), this.emitirFase(this.pego ? `golpe` : `fallo`, {
        en: this.destino
      })
    }
    aplicarRetroceso() {
      let e = this.retrocesoPendiente;
      if (this.retrocesoPendiente = 0, !this.caster.isAlive || window.__PR_PASIVAS_COMBATE?.sinRetroceso?.(this.caster)) return;
      let t = this.caster.takeStatusDamage(e, z.tinteRetroceso);
      t > 0 && this.emitirFase(`retroceso`, {
        a: this.caster,
        dano: t
      })
    }
    aterrizar() {
      this.caster.altura = 0, this.caster.estado === `aire` && (this.caster.estado = `suelo`)
    }
    terminar() {
      this.retrocesoPendiente > 0 && this.aplicarRetroceso(), this.fase = `fin`, this.liberar()
    }
    alSoltar() {
      this.caster.isRetired || (this.aterrizar(), this.caster.setArmored(!1), this.caster.isAlive && (this.caster.releaseHold(), this.caster.lockControl(!1), this.caster.play(`Idle`, !0)))
    }
  };

function Q(e, n, i, a, o) {
  let s = B(i, D(e, n, a, o), o, w(i, a, l(n.direction)));
  return r(t(e), s, c.bodyRadius)
}

function $(e, t, n, r, i) {
  let a = T(n),
    o = new re(e, t, n, r, (n, r) => Q(e, t, n, r, a));
  return i?.(o), p(e).add(o), !0
}
var ie = {
  ...n,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n,
      self: r
    }) => t <= T(e) + z.radio * zoneScale(r) * .5 + d(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new te(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = T(r);
      e.rangeCircle(n.pos, o), e.target(Q(t, n, n.pos, i, o), a, z.radio * zoneScale(n), {
        gap: 0,
        fill: .22
      }), e.feetRing(n, a)
    },
    wouldHit: e => ee(e, `melee`, Q(e.ctx, e.caster, e.caster.pos, e.cursor, T(e.move)), z.radio * zoneScale(e.caster), !0)
  }
};
export {
  ie as
  default
};