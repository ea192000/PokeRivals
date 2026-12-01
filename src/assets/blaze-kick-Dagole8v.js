import { prBlazeKick as e } from "./regiones-Cx0SmwiM.js";
import { ja as t } from "./regiones-Cx0SmwiM.js";
import { o as n, t as r } from "./curvas-BnplgdOw.js";
import { o as i, t as a, u as o } from "./textures-B2S6_JIH.js";
import { n as s, t as c } from "./azarDeVista-fzsAg90c.js";
import { i as l, n as u, r as d } from "./shaderMesh-IfYWiGQI.js";
import { t as f } from "./stripIndices-DGnaN6Nm.js";
import { r as p } from "./flameStream-DXvb-5K5.js";
import { i as m } from "./beamShared-CI3QPuen.js";
import { t as h } from "./vistaDeRegla-DL6Iibsz.js";
import { n as g, r as _, t as v } from "./arcoEnPlano-fBRj3bwU.js";
import { t as y } from "./fireBurst-XHQNi9BY.js";
import { n as b, t as x } from "./abanico-La-HO3NQ.js";
var S = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uAspect;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.12, 0.09, 0.08);
const vec3 HALO = vec3(1.00, 0.42, 0.08);

${o}
${i}
${p}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float r = abs(v);
  float t = uTime;
  // fuera del tramo (las puntas): distancia en medios anchos, así se redondean
  float over = (max(0.0, u - 1.0) + max(0.0, -u)) * uAspect;
  float rr = length(vec2(r, over));
  float n1 = fbm(vec2(u * uAspect * 0.45 + t * 9.0, v * 1.4 + uSeed));
  float n2 = fbm(vec2(u * uAspect * 1.05 + t * 15.0 + 5.0, v * 2.6 - uSeed));
  float n = n1 * 0.6 + n2 * 0.4;
  float cola = smoothstep(0.0, 0.65, u);
  float shape = 1.0 - rr + (n - 0.5) * mix(1.25, 0.6, cola);
  float mask = smoothstep(0.0, 0.14, shape) * smoothstep(-0.02, 0.22, u);
  float grueso = sqrt(max(0.0, 1.0 - min(1.0, rr * rr)));
  // el pie: masa caliente en la cabeza de la medialuna
  float pie = exp(-pow(max(0.0, 1.0 - u) * uAspect * 0.32, 2.0));
  float heat = grueso * 0.7 + pie * 0.42 + cola * 0.16 + (n - 0.5) * 0.5 - (1.0 - cola) * 0.28 - uFade * 0.45;
  vec3 col = fireRamp(clamp(heat, 0.0, 0.9));
  float hilo = exp(-pow(r / 0.16, 2.0)) * pie * (1.0 - uFade);
  col = mix(col, vec3(1.0, 0.95, 0.8), hilo * 0.45);
  // la cola fría se vuelve hollín que tapa
  float hollin = (1.0 - smoothstep(0.08, 0.32, heat)) * (1.0 - 0.7 * cola);
  col = mix(col, SOOT, hollin);
  float a = mask * (0.5 + 0.5 * grueso + 0.3 * hollin) * uAlpha;
  float halo = exp(-max(rr - 0.75, 0.0) * 2.4) * (1.0 - smoothstep(1.1, 1.75, rr)) * 0.3 * (1.0 - hollin) * uAlpha * (1.0 - uFade);
  finalColor = vec4(col * a + HALO * halo, a * 0.92) * uColor;
}
`,
  C = 1.8,
  w = class extends u {
    constructor(e = Math.random() * 50) {
      super(l({
        positions: new Float32Array(88),
        uvs: new Float32Array(88),
        indices: f(21)
      }), {
        fragment: S,
        name: `patada-ignea-medialuna`,
        grupo: `medialunaUniforms`,
        uniforms: {
          uTime: d(0),
          uAspect: d(6),
          uFade: d(0),
          uSeed: d(e),
          uAlpha: d(1)
        }
      })
    }
    draw(e, t, n, r, i) {
      let a = i > .003 && e.positions.length === 88;
      if (this.mesh.visible = a, !a) return;
      this.geometry.positions = e.positions, this.geometry.uvs = e.uvs;
      let o = this.u;
      o.uTime = n, o.uAspect = Math.max(1, t), o.uFade = r, o.uAlpha = i
    }
  },
  T = {
    desde: -165 * Math.PI / 180,
    hasta: 32 * Math.PI / 180,
    cola: 150 * Math.PI / 180,
    inclina: .42
  },
  E = {
    antes: .07,
    barre: .11,
    apaga: .3
  },
  D = {
    radio: 44,
    pie: 17,
    colaAncho: 5,
    cadera: .42
  },
  O = [16777215, 16765803, 16752938, 16734738],
  k = 2762276,
  A = class extends h {
    host;
    medialuna;
    barridaEn = -1;
    finEn = -1;
    acc = 0;
    lastPlano = null;
    constructor(e, t) {
      super(e, t), this.host = t.caster.container.parent ?? e.fx.world, this.medialuna = this.pieza(new w), this.host.addChild(this.medialuna.mesh), this.caster.flashTint(16756848, t.perfil.carga + .08)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a && (e.dano ?? 0) > 0 ? this.ctx.fx.add(new M(this.ctx, e.a, this.regla.dir)) : e.nombre === `fallo` && e.en ? this.soplo(e.en) : e.nombre === `ahogo` && this.apagarPierna()
    }
    dibujar(e) {
      let t = this.regla,
        n = t.perfil.carga;
      if (t.fase === `carga` ? (this.piernaEncendida(e, r(t.t / n)), t.t >= n - E.antes && this.barridaEn < 0 && (this.barridaEn = this.time)) : this.barridaEn < 0 && t.fase !== `fin` && (this.barridaEn = this.time), t.fase === `fin` && this.finEn < 0 && (this.finEn = this.time), this.barridaEn < 0) return this.medialuna.hide(), this.finEn >= 0;
      let i = this.time - this.barridaEn,
        a = this.dibujarMedialuna(i, e);
      return this.finEn >= 0 && !a
    }
    plano() {
      if (this.caster.isRetired && this.lastPlano) return this.lastPlano;
      let e = m(this.caster) * D.cadera * 2,
        t = v(this.caster.pos, this.regla.dir, e, this.ctx.fx.camX),
        n = this.caster.spriteScreenCenter;
      return this.lastPlano = {
        ...t,
        x: n.x
      }, this.lastPlano
    }
    dibujarMedialuna(e, t) {
      if (e >= E.barre + E.apaga) return this.medialuna.hide(), !1;
      let i = n(r(e / E.barre)),
        a = r((e - E.barre) / E.apaga),
        o = T.desde + (T.hasta - T.desde) * i,
        s = o - Math.max(.12, Math.min(T.cola, o - T.desde) * (1 - a * .85)),
        c = this.plano(),
        l = [];
      for (let e = 0; e < 22; e++) {
        let t = s + (o - s) * e / 21,
          n = D.radio;
        l.push(g(c, n * Math.cos(t), n * Math.sin(t) * Math.cos(T.inclina), -n * Math.sin(t) * Math.sin(T.inclina)))
      }
      let u = c.escala,
        d = _(l, e => {
          let t = e / 21;
          return (D.colaAncho + (D.pie - D.colaAncho) * t ** 1.3) * u * (1 + C) * (1 - .35 * a)
        }, 1 + C, -.04, 1.06),
        f = 0;
      for (let e = 1; e < 22; e++) f += Math.hypot((l[e]?.x ?? 0) - (l[e - 1]?.x ?? 0), (l[e]?.y ?? 0) - (l[e - 1]?.y ?? 0));
      this.medialuna.draw(d, f / Math.max(1, D.pie * u), this.time, a, 1 - a * a);
      let p = this.caster.container.zIndex;
      this.medialuna.mesh.zIndex = this.regla.dir.z < -.35 ? p - .001 : p + .002;
      let m = l[21];
      return m && a < .6 && this.brasasDelPie(m, u, t), !0
    }
    piernaEncendida(e, t) {
      let n = this.caster;
      if (!n.isAlive) return;
      let r = n.depthScale,
        i = n.feetScreenPoint,
        o = m(n) * r,
        l = a();
      for (this.acc += e * (90 + 220 * t); this.acc >= 1;) {
        --this.acc;
        let e = Math.random() < .35;
        this.ctx.fx.particles.spawn({
          texture: e ? l.streak : l.glow,
          x: i.x + c(-9, 9) * r,
          y: i.y - c(0, .45) * o,
          vx: c(-10, 10) * r,
          vy: -c(60, 140) * r,
          drag: 1,
          life: c(.14, .26),
          scaleFrom: c(.1, .18) * r * (.7 + .7 * t),
          scaleTo: .02 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: s([16742954, 16752938, 16734738, 16765803]),
          blend: `add`,
          faceVelocity: e,
          stretch: e ? 2.2 : 1,
          depthScale: r
        })
      }
      Math.random() < e * 8 * t && this.ctx.fx.shake(.8 + 1.4 * t, .05)
    }
    brasasDelPie(e, t, n) {
      this.acc += n * 280;
      let r = a();
      for (; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: e.x + c(-4, 4) * t,
        y: e.y + c(-4, 4) * t,
        vx: c(-60, 60) * t,
        vy: -c(30, 120) * t,
        gravity: 240 * t,
        drag: 1.5,
        life: c(.2, .36),
        scaleFrom: c(.1, .17) * t,
        scaleTo: .02 * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s(O),
        blend: `add`,
        faceVelocity: !0,
        stretch: 1.6,
        depthScale: t
      })
    }
    soplo(e) {
      let n = t(e.x, e.z, this.ctx.fx.camX),
        r = n.scale,
        i = n.sy - m(this.caster) * .6 * r,
        o = a();
      this.ctx.fx.particles.spawn({
        texture: o.glow,
        x: n.sx,
        y: i,
        life: .16,
        scaleFrom: .45 * r,
        scaleTo: .12 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 16742954,
        blend: `normal`,
        depthScale: r
      });
      for (let e = 0; e < 4; e++) this.ctx.fx.smoke.spawn({
        texture: o.puff,
        x: n.sx + c(-10, 10) * r,
        y: i + c(-6, 6) * r,
        vx: c(-20, 20) * r,
        vy: -c(20, 40) * r,
        drag: 1.5,
        life: c(.4, .6),
        scaleFrom: .14 * r,
        scaleTo: .38 * r,
        alphaFrom: .38,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-2, 2),
        depthScale: r
      })
    }
    apagarPierna() {
      let e = this.caster;
      if (e.isRetired) return;
      let t = e.depthScale,
        n = e.feetScreenPoint;
      for (let e = 0; e < 5; e++) this.ctx.fx.smoke.spawn({
        texture: a().puff,
        x: n.x + c(-10, 10) * t,
        y: n.y - c(0, 12) * t,
        vx: c(-15, 15) * t,
        vy: -c(20, 45) * t,
        drag: 1.4,
        life: c(.4, .6),
        scaleFrom: .12 * t,
        scaleTo: .32 * t,
        alphaFrom: .4,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-2, 2),
        depthScale: t
      })
    }
  },
  j = {
    dura: .42,
    radio: 26,
    segundo: .06,
    radioSegundo: 40,
    duraSegundo: .5
  },
  M = class {
    ctx;
    burst = new y;
    anillo = new y;
    en;
    alto;
    t = 0;
    constructor(e, n, r) {
      this.ctx = e, this.en = {
        x: n.pos.x,
        z: n.pos.z
      }, this.alto = m(n), (n.container.parent ?? e.fx.world).addChild(this.anillo.mesh, this.burst.mesh), this.burst.mesh.zIndex = n.container.zIndex + .003, this.anillo.mesh.zIndex = n.container.zIndex + .0025;
      let i = t(this.en.x, this.en.z, e.fx.camX),
        o = i.scale,
        l = i.sy - this.alto * .6 * o,
        u = t(this.en.x + r.x * 30, this.en.z + r.z * 30, e.fx.camX),
        d = Math.atan2(u.sy - i.sy - 10 * o, u.sx - i.sx),
        f = a();
      for (let t = 0; t < 40; t++) {
        let t = d + c(-1.1, 1.1),
          n = c(180, 420) * o;
        e.fx.particles.spawn({
          texture: f.streak,
          x: i.sx,
          y: l,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n - 40 * o,
          gravity: 300 * o,
          drag: 2,
          life: c(.25, .45),
          scaleFrom: c(.14, .24) * o,
          scaleTo: .03 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: s(O),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: o
        })
      }
      e.fx.particles.spawn({
        texture: f.spark,
        x: i.sx,
        y: l,
        life: .12,
        scaleFrom: 1.5 * o,
        scaleTo: .3 * o,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16769696,
        blend: `add`,
        rotation: d,
        depthScale: o
      }), e.fx.particles.spawn({
        texture: f.glow,
        x: i.sx,
        y: l,
        life: .2,
        scaleFrom: 1.2 * o,
        scaleTo: .4 * o,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 16742954,
        blend: `add`,
        depthScale: o
      });
      for (let t = 0; t < 14; t++) e.fx.particles.spawn({
        texture: f.streak,
        x: i.sx + c(-14, 14) * o,
        y: l + c(-6, 10) * o,
        vx: c(-30, 30) * o,
        vy: -c(160, 300) * o,
        drag: 2.5,
        life: c(.25, .4),
        scaleFrom: c(.2, .32) * o,
        scaleTo: .04 * o,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s(O),
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: o
      });
      for (let t = 0; t < 9; t++) e.fx.smoke.spawn({
        texture: f.puff,
        x: i.sx + c(-12, 12) * o,
        y: l + c(-8, 8) * o,
        vx: c(-25, 25) * o,
        vy: -c(25, 55) * o,
        drag: 1,
        life: c(.55, .85),
        scaleFrom: .2 * o,
        scaleTo: .55 * o,
        alphaFrom: .38,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-1.5, 1.5),
        depthScale: o
      });
      n.flashTint(16756864, .22), e.fx.flash(16747066, .14, .1), e.fx.shake(9, .22)
    }
    update(e) {
      this.t += e;
      let n = r(this.t / j.dura),
        i = t(this.en.x, this.en.z, this.ctx.fx.camX),
        a = i.sy - this.alto * .6 * i.scale;
      this.burst.draw(i.sx, a, j.radio * i.scale, n);
      let o = r((this.t - j.segundo) / j.duraSegundo);
      return this.t >= j.segundo && this.anillo.draw(i.sx, a, j.radioSegundo * i.scale, o), n >= 1 && o >= 1
    }
    destroy() {
      this.burst.destroy(), this.anillo.destroy()
    }
  },
  N = {
    ...e,
    ...b,
    ...x(A)
  };
export {
  N as
  default
};