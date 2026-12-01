import { e2_leaf as e, prEstocada as t, Pi as n } from "./regiones-Cx0SmwiM.js";
import { Q as r } from "./index-BQ8Az2p1.js";
import { ja as a, uo as o } from "./regiones-Cx0SmwiM.js";
import { a as s, o as c, t as l } from "./curvas-BnplgdOw.js";
import { n as u, t as d, u as f } from "./textures-B2S6_JIH.js";
import { v as p } from "./curvas-BnplgdOw.js";
import { i as m, n as h, r as g } from "./shaderMesh-IfYWiGQI.js";
import { i as _ } from "./beamShared-CI3QPuen.js";
import { t as v } from "./vistaDeRegla-DL6Iibsz.js";
import { a as y, i as b, r as x } from "./plantaBichoHoenn-l_4zJCQ4.js";
import { h as S } from "./luchaJohto-B0-qjauI.js";
import { n as C, t as w } from "./zancadaPropia-hU2WpK4W.js";
// Leaf Blade crit chance: 1 in 2 (what its text says). It goes through the common crit roll
// (curvas-*.js, Oi), so Scope Lens, Leek, Sniper, Battle Armor, Shell Armor and Anger Point apply.
var i = {
  alto: .5
};
var T = {
    carga: n.corto,
    giroMax: 6,
    zancada: .13,
    paso: 38,
    extensionInicial: .4,
    empuje: 36,
    parada: .09,
    recuperaGolpe: .18,
    recuperaFallo: .36
  },
  E = {
    alcance: 40,
    radio: 26
  },
  D = .26,
  O = {
    tiempos: {
      carga: T.carga,
      giroMax: T.giroMax,
      zancada: T.zancada,
      parada: T.parada,
      recuperaGolpe: T.recuperaGolpe,
      recuperaFallo: T.recuperaFallo
    },
    postura: (e, n, r, i) => t(T, e, n, r, i),
    tramo: (e, t, n, i, a, o, s) => r(T, e, t, n, i, a, o, s),
    golpear: (e, t, n, r) => ({
      out: p(e, t, r, {
        moveId: n.id,
        poder: n.poder,
        clase: n.clase,
        tipo: n.tipo,
        contacto: `melee`,
        knockback: T.empuje,
        stun: D,
        critico: i.alto
      }, t.pos)
    }),
    pared: `frena`,
    poseCarga: .08,
    poseZancada: .6,
    // Still during the wind-up (the online one walks at 55%; ours never did)
    caminaAlCargar: !1,
    armadura: !0
  },
  k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uAng;
uniform float uAng0;
uniform float uLen;
uniform float uSweep;
uniform float uArde;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;

${f}
${u}
${x}

// la hoja a lo largo de uAng: (cuerpo, nervadura, filo)
vec3 hoja(vec2 p) {
  float largo = max(uLen, 0.05);
  vec2 d = vec2(cos(uAng), sin(uAng));
  vec2 nrm = vec2(-d.y, d.x);
  float s = dot(p, d) / largo;
  float c = dot(p, nrm) / largo;
  if (s < -0.08 || s > 1.1) return vec3(0.0);
  float t = clamp(s, 0.0, 1.0);
  // nace angosta en el brazo, se ensancha a un tercio y termina en punta aguda
  float ancho = 0.1 * smoothstep(0.0, 0.3, t) * pow(1.0 - t, 0.6) * (0.75 + 0.35 * smoothstep(0.05, 0.35, t));
  float n = fbm(vec2(t * 7.0 - uTime * 3.0, c * 18.0 + uSeed));
  float borde = ancho * (0.82 + 0.36 * n) + 0.004;
  float cuerpo = (1.0 - smoothstep(borde * 0.5, borde, abs(c))) * smoothstep(-0.06, 0.03, s) * (1.0 - smoothstep(0.98, 1.08, s));
  // nervadura central (hilo) y oblicuas que suben hacia la punta
  float central = exp(-pow(c / (0.008 + 0.012 * (1.0 - t)), 2.0)) * cuerpo;
  float oblicuas = smoothstep(0.7, 1.0, sin((t - abs(c) * 2.4) * 64.0 + uSeed)) * smoothstep(borde * 0.15, borde * 0.6, abs(c)) * cuerpo * 0.55;
  // el filo de adelante del corte: del lado hacia donde barre (ángulo que baja: el lado -nrm)
  float filo = exp(-pow((c + borde * 0.72) / (borde * 0.2 + 0.003), 2.0)) * smoothstep(0.18, 0.45, t) * (1.0 - smoothstep(0.9, 1.0, t));
  return vec3(cuerpo, max(central, oblicuas), filo);
}

// la media luna que deja detrás (entre la hoja y donde arrancó), más fuerte cerca de la punta
float rastro(vec2 p, out float n) {
  float largo = max(uLen, 0.05);
  float r = length(p) / largo;
  float th = atan(p.y, p.x);
  float atras = th - uAng;
  n = fbm(vec2(atras * 3.4 + uTime * 1.5, r * 6.0 - uTime * 2.0 + uSeed));
  if (atras < -0.04 || th > uAng0 + 0.12) return 0.0;
  float banda = smoothstep(0.3, 0.72, r + (n - 0.5) * 0.18) * (1.0 - smoothstep(0.9, 1.06, r + (n - 0.5) * 0.1));
  float cola = exp(-max(atras, 0.0) / 0.95) * smoothstep(-0.04, 0.06, atras);
  // el filo exterior del rastro, un poco más claro (la punta que pasó)
  return banda * cola * (0.55 + 0.6 * n) * uSweep;
}

void main() {
  vec2 p = vUV;
  vec3 h = hoja(p);
  float nr;
  float tr = rastro(p, nr);
  float n = fbm(p * 5.0 + vec2(uTime * 1.3, -uTime) + uSeed);
  // deshacerse: el rastro se come en jirones, la hoja se apaga primero
  float come = smoothstep(uArde * 1.05 - 0.14, uArde * 1.05 + 0.04, n * 0.7 + 0.3 * noise(p * 13.0 + uSeed));
  float vivo = mix(1.0, come, step(0.001, uArde));
  float hb = h.x * (1.0 - smoothstep(0.0, 0.45, uArde));
  float tono = clamp(0.3 + 0.38 * hb + 0.3 * h.y * hb + 0.42 * tr * (0.4 + nr), 0.0, 1.0);
  vec3 col = plantaRamp(tono);
  col = mix(col, P_HILO, clamp(h.y * hb * 0.85, 0.0, 1.0));
  col = mix(col, P_FILO, clamp(h.z * hb * 0.8, 0.0, 0.8));
  // el borde del rastro se hunde en verde hondo: peso, no neón
  col = mix(col, P_HONDO, (1.0 - hb) * (1.0 - smoothstep(0.15, 0.6, tr)) * 0.5);
  float alpha = clamp(hb * 0.96 + tr * 0.8, 0.0, 1.0) * vivo;
  float ext = max(abs(p.x), abs(p.y));
  alpha *= (1.0 - smoothstep(1.12, 1.22, ext)) * uAlpha;
  finalColor = vec4(col * alpha, alpha);
}
`,
  A = 1.24,
  j = class extends h {
    constructor(e = Math.random() * 50) {
      super(m({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: k,
        name: `leaf-blade`,
        grupo: `leafBladeUniforms`,
        uniforms: {
          uAng: g(0),
          uAng0: g(0),
          uLen: g(1),
          uSweep: g(0),
          uArde: g(0),
          uTime: g(0),
          uSeed: g(e),
          uAlpha: g(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .003 && e.largo > .5;
      if (this.mesh.visible = t, !t) return;
      let n = A,
        r = e.ux * e.acorte * e.largo,
        i = e.uy * e.acorte * e.largo,
        a = (t, n) => [e.x + r * t, e.y + i * t - e.largo * n];
      this.geometry.positions = new Float32Array([...a(-1.24, n), ...a(n, n), ...a(n, -1.24), ...a(-1.24, -1.24)]), this.geometry.uvs = new Float32Array([-1.24, n, n, n, n, -1.24, -1.24, -1.24]);
      let o = this.u;
      o.uAng = e.ang, o.uAng0 = e.ang0, o.uLen = Math.max(.05, e.crece), o.uSweep = e.rastro, o.uArde = e.arde, o.uTime = e.time, o.uAlpha = e.alpha
    }
  },
  M = {
    altura: .58,
    adelante: .35,
    largoRadio: .85,
    ang0: 2.2,
    ang1: -.78,
    acorteMin: .5,
    arde: .42,
    ardeFallo: .3,
    hojitas: 14,
    chispas: 26
  },
  N = class extends v {
    hoja = new j;
    fin = null;
    finEn = null;
    altoCuerpo = 0;
    constructor(e, t) {
      super(e, t), this.pieza(this.hoja), (t.caster.container.parent ?? e.fx.world).addChild(this.hoja.mesh), this.caster.flashTint(12120202, T.carga + T.zancada)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.cerrar(!0, e.a, (e.dano ?? 0) > 0) : e.nombre === `fallo` ? this.cerrar(!1, null, !1) : (e.nombre === `ahogo` || e.nombre === `cae`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      this.caster.isRetired || this.caster.reproject();
      let n = M;
      if (t.fase === `charge`) {
        let e = l(t.tFase / Math.max(.001, t.perfil.tiempos.carga)),
          r = e > .4 ? Math.sin(this.time * 70) * .04 : 0;
        this.dibujarHoja(this.pivote(0), n.ang0 + r, .25 + .75 * s(e, 1.6), 0, 0, 1), this.emitirSavia(e)
      } else if (t.fase === `lunge` && !this.fin) {
        let e = n.ang0 + (n.ang1 - n.ang0) * c(t.k);
        this.dibujarHoja(this.pivote(t.k), e, 1, 1, 0, 1)
      }
      let r = this.dibujarFin();
      return !r && this.fin === null && t.fase !== `charge` && t.fase !== `lunge` && this.hoja.hide(), this.finEn === null && t.fase === `done` && (this.finEn = this.time), this.finEn !== null && !r
    }
    pivote(e) {
      let n = this.regla,
        r = t(T, n.origen, n.dir, n.alcance, e).cuerpo,
        i = o.bodyRadius * M.adelante;
      return {
        x: r.x + n.dir.x * i,
        z: r.z + n.dir.z * i
      }
    }
    get largoMundo() {
      return this.regla.alcance + this.regla.radio * M.largoRadio
    }
    enPantalla(e) {
      let t = this.regla,
        n = this.ctx.fx.camX,
        r = a(e.x, e.z, n),
        i = a(e.x + t.dir.x * 10, e.z + t.dir.z * 10, n),
        o = Math.abs(a(e.x + 10, e.z, n).sx - r.sx),
        s = i.sx - r.sx,
        c = i.sy - r.sy,
        l = Math.hypot(s, c) || 1,
        u = Math.max(M.acorteMin, Math.min(1, l / Math.max(1e-6, o))),
        d = Math.abs(s / l) < .35,
        f = d ? t.dir.x >= 0 ? 1 : -1 : s / l,
        p = d ? 0 : c / l;
      return this.caster.isRetired || (this.altoCuerpo = _(this.caster)), {
        x: r.sx,
        y: r.sy - this.altoCuerpo * M.altura * r.scale,
        s: r.scale,
        ux: f,
        uy: p,
        acorte: u
      }
    }
    dibujarHoja(e, t, n, r, i, a) {
      let o = this.enPantalla(e);
      this.hoja.draw({
        x: o.x,
        y: o.y,
        largo: this.largoMundo * o.s,
        ux: o.ux,
        uy: o.uy,
        acorte: o.acorte,
        ang: t,
        ang0: M.ang0,
        crece: n,
        rastro: r,
        arde: i,
        time: this.time,
        alpha: a
      }), this.hoja.mesh.zIndex = this.caster.container.zIndex + .002
    }
    emitirSavia(e) {
      if (Math.random() > .55) return;
      let t = this.enPantalla(this.pivote(0)),
        n = t.s,
        r = Math.random() * Math.PI * 2,
        i = (16 + Math.random() * 10) * n,
        a = .16 + Math.random() * .06;
      this.ctx.fx.particles.spawn({
        texture: d().glow,
        x: t.x + Math.cos(r) * i,
        y: t.y + Math.sin(r) * i * .8,
        vx: -Math.cos(r) * i / a,
        vy: -Math.sin(r) * i * .8 / a,
        life: a,
        scaleFrom: .09 * n,
        scaleTo: .03 * n,
        alphaFrom: .5 + .4 * e,
        alphaTo: .2,
        tint: Math.random() < .5 ? b.claro : b.hilo,
        depthScale: n
      })
    }
    cerrar(e, n, r) {
      if (this.fin) return;
      let i = this.regla,
        s = M,
        l = s.ang0 + (s.ang1 - s.ang0) * c(i.k),
        u = t(T, i.origen, i.dir, i.alcance, i.k).punta,
        f = n ? S(u, i.dir, n.pos, o.bodyRadius * .5) : u,
        p = this.pivote(i.k);
      if (this.fin = {
          at: this.time,
          golpe: e,
          en: f,
          ang: l,
          pivote: p
        }, this.soltarHojitas(p, l, e), !e) return;
      let m = this.ctx.fx.camX,
        h = a(f.x, f.z, m),
        g = h.scale,
        _ = h.sy - this.altoCuerpo * s.altura * g,
        v = d(),
        y = this.enPantalla(p).ux >= 0 ? 1 : -1;
      for (let e = 0; e < s.chispas; e++) {
        let t = Math.atan2(.85, .9 * y) + (Math.random() < .5 ? 0 : Math.PI) + (Math.random() - .5) * .7,
          n = (220 + Math.random() * 360) * g;
        this.ctx.fx.particles.spawn({
          texture: v.streak,
          x: h.sx,
          y: _,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          drag: 5,
          life: .16 + Math.random() * .12,
          scaleFrom: .36 * g,
          scaleTo: .05 * g,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? b.filo : e % 3 == 1 ? b.hilo : b.claro,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: g
        })
      }
      this.ctx.fx.particles.spawn({
        texture: v.glow,
        x: h.sx,
        y: _,
        life: .26,
        scaleFrom: .8 * g,
        scaleTo: 1.5 * g,
        alphaFrom: .75,
        alphaTo: 0,
        tint: b.hoja,
        depthScale: g
      }), this.ctx.fx.particles.spawn({
        texture: v.glow,
        x: h.sx,
        y: _,
        life: .12,
        scaleFrom: .35 * g,
        scaleTo: .6 * g,
        alphaFrom: .9,
        alphaTo: 0,
        tint: b.filo,
        blend: `add`,
        depthScale: g
      }), r && n?.flashTint(14221232, .18), this.ctx.fx.shake(8, .18), this.ctx.fx.flash(b.hilo, .06, .05)
    }
    soltarHojitas(e, t, n) {
      let r = M,
        i = this.enPantalla(e),
        a = this.largoMundo * i.s,
        o = y(),
        s = n ? r.hojitas : Math.round(r.hojitas * .6);
      for (let e = 0; e < s; e++) {
        let n = t + Math.random() * (r.ang0 - t) * .7,
          s = a * (.55 + Math.random() * .45),
          c = Math.cos(n) * s,
          l = Math.sin(n) * s,
          u = i.x + i.ux * i.acorte * c,
          d = i.y + i.uy * i.acorte * c - l;
        this.ctx.fx.particles.spawn({
          texture: o,
          x: u,
          y: d,
          vx: (Math.random() - .5) * 80 * i.s + i.ux * 50 * i.s,
          vy: (-30 - Math.random() * 50) * i.s,
          gravity: 260 * i.s,
          drag: 1.6,
          life: .55 + Math.random() * .35,
          scaleFrom: (.45 + Math.random() * .25) * i.s,
          scaleTo: .25 * i.s,
          alphaFrom: .95,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          tint: e % 3 == 0 ? b.claro : e % 3 == 1 ? b.hoja : b.hilo,
          depthScale: i.s
        })
      }
    }
    dibujarFin() {
      let e = this.fin;
      if (!e) return !1;
      let t = M,
        n = e.golpe ? t.arde : t.ardeFallo,
        r = this.time - e.at;
      if (r >= n) return this.hoja.hide(), !1;
      let i = l(r / n);
      return this.dibujarHoja(e.pivote, e.ang, 1, 1, i, 1 - i * i), !0
    }
  },
  P = w(T, E, O),
  F = {
    ...e,
    cast: (e, t, n, r) => P.lanzar(e, t, n, r),
    bot: P.bot,
    cast: (e, t, n, r) => P.lanzar(e, t, n, r, t => e.fx.add(new N(e, t))),
    indicator: C(T, E)
  };
export {
  F as
  default
};