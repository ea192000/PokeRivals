import { prBulletSeed as e } from "./regiones-Cx0SmwiM.js";
import { ja as t } from "./regiones-Cx0SmwiM.js";

import { m as n, n as r, t as i, u as a } from "./textures-B2S6_JIH.js";
import { n as o, t as s } from "./azarDeVista-fzsAg90c.js";
import { n as c, r as l } from "./shaderMesh-IfYWiGQI.js";
import { i as u, r as d } from "./particulasDeDisparo-CsrVZRlD.js";
import { n as f, t as p } from "./grassPalette-MfUOMR1S.js";
import { n as m, r as h, t as g } from "./rafagaDeProyectiles-tfsJZe-3.js";
var _ = {
    semilla: 7,
    separacion: 6.5,
    adelante: 9,
    rayas: 70,
    hojitas: 9,
    cola: .6
  },
  v = [3107366, 4164144, 5929516, 7299635],
  y = [f.lime, f.sap, f.leaf, f.pale],
  b = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uForma;
uniform float uEmpuje;
uniform float uAlpha;
uniform float uRot;
uniform vec4 uColor;
${a}
${r}
${p}

void main() {
  // x hacia adelante del tiro, y a lo ancho; la semilla se angosta hacia la punta (nunca un óvalo parejo)
  vec2 p = vUV / max(uForma, 0.05);
  float ancho = 0.66 - 0.22 * smoothstep(-0.4, 1.1, p.x) + 0.04 * (noise(vec2(p.x * 3.0 + uSeed, uSeed)) - 0.5);
  vec2 e = vec2(p.x * 0.82, p.y / max(ancho, 0.2) * 0.72);
  float d = length(e) - 0.74;
  float aa = fwidth(d) * 1.3 + 1e-3;
  float cuerpo = 1.0 - smoothstep(-aa, aa, d);
  // luz fija arriba a la izquierda en pantalla: se lleva al marco de la semilla con su giro
  vec2 L2 = vec2(cos(-uRot) * -0.6 - sin(-uRot) * -0.75, sin(-uRot) * -0.6 + cos(-uRot) * -0.75);
  vec3 n = normalize(vec3(e / 0.74, sqrt(max(0.0, 1.0 - dot(e, e) / 0.55)) + 0.2));
  float luz = clamp(dot(n, normalize(vec3(L2, 0.65))), 0.0, 1.0);
  float veta = smoothstep(0.6, 0.95, abs(sin(p.y * 10.0 + fbm(p * 3.0 + uSeed) * 2.2)));
  float grano = fbm(p * 6.0 + uSeed * 1.3);
  vec3 sombra = vec3(0.12, 0.22, 0.09);
  vec3 cascara = mix(vec3(0.22, 0.42, 0.15), vec3(0.4, 0.38, 0.18), smoothstep(0.35, 0.8, grano));
  vec3 col = mix(sombra, cascara, smoothstep(0.05, 0.6, luz));
  col = mix(col, G_PALE, smoothstep(0.7, 0.98, luz) * 0.55);
  col *= 1.0 - veta * 0.16;
  // la costura de atrás deja ver el verde vivo que la empuja
  float costura = (1.0 - smoothstep(0.0, 0.07, abs(p.y + 0.04 * sin(p.x * 7.0)))) * smoothstep(0.1, -0.6, p.x);
  col = mix(col, G_LIME, costura * (0.4 + 0.6 * uEmpuje));
  // el empuje: savia de luz detrás de la semilla, blanda y con ruido que corre hacia atrás (no es un anillo)
  vec2 q = p - vec2(-0.75, 0.0);
  float n2 = noise(vec2(q.x * 4.0 + uTime * 18.0, q.y * 5.0 + uSeed));
  float soplo = exp(-dot(q * vec2(0.9, 2.4), q * vec2(0.9, 2.4)) * 2.2) * smoothstep(0.3, -0.4, p.x) * (0.55 + 0.45 * n2) * uEmpuje;
  float aSoplo = soplo * (1.0 - cuerpo) * 0.85;
  vec3 colSoplo = mix(G_LEAF, G_PALE, smoothstep(0.35, 0.9, soplo));
  float a = cuerpo + aSoplo;
  vec3 c = col * cuerpo + colSoplo * aSoplo;
  finalColor = vec4(c, a) * uAlpha * uColor;
}
`,
  x = class extends c {
    constructor(e) {
      let t = 1.6;
      super(new n({
        positions: new Float32Array([-1.6, -1.6, t, -1.6, t, t, -1.6, t]),
        uvs: new Float32Array([-1.6, -1.6, t, -1.6, t, t, -1.6, t]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: b,
        name: `semilladora-semilla`,
        uniforms: {
          uTime: l(0),
          uSeed: l(e),
          uForma: l(1),
          uEmpuje: l(0),
          uAlpha: l(1),
          uRot: l(0)
        }
      })
    }
    draw(e, t, n, r, i, a, o, s) {
      let c = a > .02 && n > .2;
      this.mesh.visible = c, c && (this.mesh.position.set(e, t), this.mesh.rotation = r, this.mesh.scale.set(n * Math.max(.55, i), n), Object.assign(this.u, {
        uTime: s,
        uForma: a,
        uEmpuje: o,
        uAlpha: 1,
        uRot: r
      }))
    }
  },
  S = class extends h {
    cola = _.cola;
    semillas;
    acc;
    constructor(e, t) {
      super(e, t), this.semillas = t.proyectiles.map(() => this.pieza(new x(s(0, 40)))), this.acc = t.proyectiles.map(() => ({
        rayas: 0,
        hojitas: 0
      }));
      for (let t of this.semillas) e.fx.world.addChild(t.mesh);
      this.caster.flashTint(14286768, .1)
    }
    lugarEnTanda(e, t) {
      let n = this.enPantalla(this.boca),
        r = (e - (t - 1) / 2) * _.separacion * n.s,
        i = Math.abs(e - (t - 1) / 2) * 1.6 * n.s;
      return {
        ...n,
        x: n.x + n.ax * (_.adelante * n.s - i) + n.nx * r,
        y: n.y + n.ay * (_.adelante * n.s - i) + n.ny * r
      }
    }
    dibujarEnTanda(e, t, n) {
      let r = this.semillas[e.i];
      if (!r) return;
      let a = _.semilla * t.s;
      if (r.draw(t.x, t.y, a, t.ang, t.acorte, t.forma, .35 + .25 * Math.sin(this.time * 30 + e.i), this.time), r.mesh.zIndex = this.caster.container.zIndex + .01, t.forma < .98 && Math.random() < n * 30) {
        let e = s(0, Math.PI * 2),
          n = s(14, 22) * t.s;
        this.ctx.fx.particles.spawn({
          texture: i().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n * 6,
          vy: -Math.sin(e) * n * 6,
          drag: 3,
          life: .14,
          scaleFrom: .1 * t.s,
          scaleTo: .03 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: o(y),
          depthScale: t.s
        })
      }
    }
    dibujarEnVuelo(e, n, r) {
      let i = this.semillas[e.i],
        a = this.acc[e.i];
      if (!i || !a) return;
      let o = _.semilla * n.s;
      i.draw(n.x, n.y, o, n.ang, n.acorte, 1, 1, this.time), i.mesh.zIndex = t(e.pos.x, e.pos.z, this.ctx.fx.camX).sy, this.estela(n, o, a, r)
    }
    alSalir(e, t) {
      let n = this.ctx.fx,
        r = i();
      n.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .1,
        scaleFrom: .32 * t.s,
        scaleTo: .12 * t.s,
        alphaFrom: .85,
        alphaTo: 0,
        tint: f.lime,
        depthScale: t.s
      }), n.particles.spawn({
        texture: r.spark,
        x: t.x,
        y: t.y,
        life: .08,
        scaleFrom: .22 * t.s,
        scaleTo: .05 * t.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: t.s
      });
      for (let e = 0; e < 4; e++) {
        let e = t.ang + s(-.5, .5),
          i = s(120, 200) * t.s;
        n.particles.spawn({
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          drag: 8,
          life: .12,
          scaleFrom: .18 * t.s,
          scaleTo: .04 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: o(y),
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: t.s
        })
      }
      this.caster.flashTint(14745536, .05)
    }
    alGolpear(e, t) {
      let n = this.ctx.fx,
        r = t.ang + Math.PI;
      d(n, t.x, t.y, t.s, {
        n: 7,
        ang: r,
        abre: 1.4,
        vel: [70, 170],
        tam: .13,
        tintes: v,
        roca: !0,
        vida: .45
      }), d(n, t.x, t.y, t.s, {
        n: 8,
        ang: r,
        abre: 1.9,
        vel: [60, 150],
        tam: .09,
        tintes: y,
        vida: .4
      }), n.particles.spawn({
        texture: i().glow,
        x: t.x,
        y: t.y,
        life: .14,
        scaleFrom: .2 * t.s,
        scaleTo: .5 * t.s,
        alphaFrom: .75,
        alphaTo: 0,
        tint: f.lime,
        depthScale: t.s
      }), n.particles.spawn({
        texture: i().spark,
        x: t.x,
        y: t.y,
        life: .07,
        scaleFrom: .34 * t.s,
        scaleTo: .08 * t.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: t.s
      }), this.hojitas(t.x, t.y, t.s, 3), t.blanco && t.dano && t.blanco.flashTint(13172640, .08), n.shake(1.1, .05)
    }
    alDisipar(e, n) {
      let r = t(n.en.x, n.en.z, this.ctx.fx.camX);
      d(this.ctx.fx, r.sx, r.sy - 2 * r.scale, r.scale, {
        n: 5,
        ang: -Math.PI / 2,
        abre: 1.2,
        vel: [40, 90],
        tam: .11,
        tintes: v,
        roca: !0,
        vida: .4
      }), u(this.ctx.fx, r.sx, r.sy - 2 * r.scale, r.scale, {
        n: 2,
        tinte: 14271392,
        alfa: .4,
        tam: .24,
        vel: 18,
        vida: .4
      })
    }
    esconder(e) {
      this.semillas[e.i]?.hide()
    }
    estela(e, t, n, r) {
      let a = this.ctx.fx,
        c = i(),
        l = {
          x: e.x - e.ax * t * 1.1,
          y: e.y - e.ay * t * 1.1
        };
      for (n.rayas += r * _.rayas; n.rayas >= 1;) {
        --n.rayas;
        let r = s(-.5, .5) * t,
          i = s(50, 110) * e.s,
          u = Math.random() < .2;
        a.particles.spawn({
          texture: c.streak,
          x: l.x + e.nx * r,
          y: l.y + e.ny * r,
          vx: -e.ax * i,
          vy: -e.ay * i,
          drag: 5,
          life: s(.1, .18),
          scaleFrom: (u ? .16 : .22) * e.s,
          scaleTo: .04 * e.s,
          alphaFrom: u ? .8 : .7,
          alphaTo: 0,
          tint: u ? 16777215 : o([f.lime, f.leaf, f.sap]),
          blend: u ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: e.s
        })
      }
      for (n.hojitas += r * _.hojitas; n.hojitas >= 1;) --n.hojitas, this.hojitas(l.x, l.y, e.s, 1)
    }
    hojitas(e, t, n, r) {
      let a = i();
      for (let i = 0; i < r; i++) this.ctx.fx.particles.spawn({
        texture: a.disc,
        x: e,
        y: t,
        vx: s(-40, 40) * n,
        vy: s(-50, -10) * n,
        gravity: 90 * n,
        drag: 2.2,
        life: s(.4, .65),
        scaleFrom: .07 * n,
        scaleTo: .05 * n,
        stretch: 2,
        alphaFrom: .95,
        alphaTo: 0,
        tint: o([f.leaf, f.deep, f.lime]),
        rotation: s(0, 6.28),
        rotationSpeed: s(-9, 9),
        depthScale: n
      })
    }
  },
  C = {
    ...e,
    ...m,
    ...g(S)
  };
export {
  C as
  default
};