import { prMagicalLeaf as e, Pi as t } from "./regiones-Cx0SmwiM.js";
import { Oa as n, uo as r, Xi as i, zi as a } from "./regiones-Cx0SmwiM.js";
import { a as o, gt as s, t as c } from "./curvas-BnplgdOw.js";
import { n as l, t as u, u as d } from "./textures-B2S6_JIH.js";
import { Q as f, v as p } from "./curvas-BnplgdOw.js";
import { n as m } from "./proyectiles-Cg0ABgps.js";
import { n as h, t as g } from "./range-DC-rMSFh.js";
import { a as _ } from "./stream-697BeKah.js";
import { r as v } from "./soltar-C-BGb-xG.js";
import { n as y } from "./aerialAce-Ce__u40v.js";
import { n as b, r as x, t as S } from "./piezaOrientada-2uHDhOOU.js";
import { t as C } from "./vistaDeRegla-DL6Iibsz.js";
import { t as w } from "./reglaPorFases-ZUVsn6_W.js";
import { a as T, i as E, r as D } from "./plantaBichoHoenn-l_4zJCQ4.js";
var O = {
  carga: t.corto,
  giroMax: 5,
  cono: .75,
  velocidad: 560,
  viajeMin: .16,
  espera: .22,
  empuje: 16,
  aturdimiento: .2,
  radio: 12
};

function k(e, t, n, r) {
  let i = null,
    o = 1 / 0;
  for (let s of n) {
    if (s.estado === `subsuelo`) continue;
    let n = a(e, s.pos);
    if (n > r) continue;
    let c = y(e, t, s.pos);
    if (c > O.cono) continue;
    let l = c * r + n * .5;
    l < o && (i = s, o = l)
  }
  return i
}

function A(e) {
  return Math.max(O.viajeMin, e / O.velocidad)
}

function j(e, t) {
  return e === `suelo` && !t
}

function M(e, t, r, i, a, o) {
  let s = t.x - e.x,
    c = t.z - e.z,
    l = n.hypot(s, c) || 1,
    u = -c / l,
    d = s / l,
    f = i <= 1 ? 0 : r / (i - 1) * 2 - 1,
    p = {
      x: e.x + s * .35 + u * o * f,
      z: e.z + c * .35 + d * o * f
    },
    m = Math.min(1, Math.max(0, a)),
    h = 1 - m;
  return {
    x: h * h * e.x + 2 * h * m * p.x + m * m * t.x,
    z: h * h * e.z + 2 * h * m * p.z + m * m * t.z
  }
}
var N = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGiro;
uniform float uCola;

${d}
${l}
${D}
const vec3 AGUA = vec3(0.55, 0.95, 0.80);

void main() {
  // la hoja ocupa x en [-0.55, 0.55]; la cola va hacia -x
  vec2 p = vUV;
  float giro = max(0.25, abs(uGiro));
  float x = p.x / 0.55;
  float ancho = 0.3 * giro * (1.0 - x * x);
  float c = p.y;
  float d = abs(c) - max(ancho, 0.0);
  float hoja = (1.0 - smoothstep(-0.02, 0.025, d)) * step(abs(x), 1.0);
  float nerv = exp(-pow(c / 0.02, 2.0)) * hoja * (1.0 - smoothstep(0.7, 1.0, abs(x)));
  float borde = exp(-pow(d / 0.03, 2.0)) * step(abs(x), 1.05);
  // el tornasol que recorre el borde
  float corre = 0.5 + 0.5 * sin(x * 5.0 - uTime * 11.0 + uSeed);
  // halo que late
  float r = length(vec2(p.x * 0.8, p.y * 1.4));
  float halo = exp(-r * r * 5.0) * (0.55 + 0.45 * sin(uTime * 14.0 + uSeed * 3.0));
  // la cola: detrás de la hoja, se afina y se deshace
  float n = fbm(vec2(p.x * 6.0 + uTime * 6.0, p.y * 9.0 + uSeed));
  float atras = -p.x - 0.4;
  float cola = step(0.0, atras) * exp(-atras / max(0.05, 0.45 * uCola)) * exp(-pow(p.y / (0.07 + 0.1 * atras), 2.0)) * smoothstep(0.3, 0.7, n) * uCola;
  vec3 col = plantaRamp(0.45 + 0.35 * hoja - 0.2 * abs(c) / max(ancho, 0.05));
  col = mix(col, P_HILO, clamp(nerv * 0.9, 0.0, 1.0));
  col = mix(col, mix(P_HILO, AGUA, corre), clamp(borde * 0.85, 0.0, 1.0));
  col = mix(col, P_FILO, clamp(borde * corre * 0.4, 0.0, 0.4));
  vec3 colHalo = mix(P_CLARO, P_HILO, 0.4);
  float aHoja = clamp(hoja * 0.95 + borde * 0.8, 0.0, 1.0);
  float aResto = clamp(halo * 0.35 + cola * 0.7, 0.0, 1.0) * (1.0 - aHoja);
  vec3 outc = col * aHoja + mix(colHalo, P_CLARO, cola) * aResto;
  float a = aHoja + aResto;
  float marco = 1.0 - smoothstep(1.05, 1.18, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(outc, a) * marco * uAlpha;
}
`,
  P = class extends S {
    constructor() {
      super(N, `magical-leaf`, {
        uGiro: 1,
        uCola: 0
      })
    }
  },
  F = {
    hojas: 5,
    abre: 46,
    largo: 26,
    uv: 1.15,
    ronda: 26,
    rondaEspera: 22,
    apaga: .22,
    estallido: 18,
    atraso: .22,
    chispas: .45
  },
  I = class extends C {
    hojas = [];
    finEn = null;
    fallo = !1;
    esperaDesde = null;
    constructor(e, t) {
      super(e, t);
      let n = t.caster.container.parent ?? e.fx.world;
      for (let e = 0; e < F.hojas; e++) {
        let e = this.pieza(new P);
        n.addChild(e.mesh), this.hojas.push({
          mesh: e,
          x: 0,
          y: 0
        })
      }
      this.caster.flashTint(12644520, O.carga)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.estallar(e.a, (e.dano ?? 0) > 0) : e.nombre === `fallo` ? (this.fallo = !0, this.finEn = this.time) : e.nombre === `espera` ? this.esperaDesde = this.time : e.nombre === `ahogo` && (this.finEn = this.time - F.apaga)
    }
    dibujar(e) {
      let t = this.regla;
      if (t.fase === `carga`) this.dibujarRonda(c(t.t / O.carga));
      else if (t.fase === `vuelo`) this.dibujarVuelo(t.k, 1);
      else if (t.fase === `espera`) this.dibujarEspera();
      else if (this.fallo && this.finEn !== null) {
        let e = c((this.time - this.finEn) / F.apaga);
        this.dibujarVuelo(1 + e * .35, (1 - e) * (1 - e))
      } else
        for (let e of this.hojas) e.mesh.hide();
      return this.finEn === null && t.fase === `fin` && (this.finEn = this.time), this.finEn !== null && this.time - this.finEn >= F.apaga
    }
    dibujarRonda(e) {
      let t = F,
        n = o(c(e * 1.6), 1.4),
        r = b(this.caster) * .85;
      for (let e = 0; e < this.hojas.length; e++) {
        let i = this.time * 7 + e / this.hojas.length * Math.PI * 2,
          a = {
            x: this.caster.x + Math.cos(i) * t.ronda,
            z: this.caster.z + Math.sin(i) * t.ronda * .55
          },
          o = {
            x: -Math.sin(i),
            z: Math.cos(i) * .55
          };
        this.ponerHoja(e, a, r, o, n, .2, 1, Math.sin(this.time * 9 + e))
      }
    }
    dibujarVuelo(e, t) {
      let n = this.regla,
        r = F,
        i = b(this.caster) * .85,
        a = n.blanco?.isAlive ? b(n.blanco) * .7 : i,
        o = Math.min(e, 1),
        s = Math.max(0, e - 1),
        c = this.hojas.length;
      for (let e = 0; e < c; e++) {
        let l = c <= 1 ? 0 : Math.abs(e / (c - 1) * 2 - 1),
          u = Math.max(0, o - r.atraso * l * (1 - o)),
          d = M(n.desde, n.destino, e, c, u, r.abre),
          f = M(n.desde, n.destino, e, c, Math.max(0, u - .04), r.abre),
          p = {
            x: d.x - f.x || n.dir.x,
            z: d.z - f.z || n.dir.z
          },
          m = Math.hypot(p.x, p.z) || 1,
          h = {
            x: p.x / m,
            z: p.z / m
          },
          g = s * Math.hypot(n.destino.x - n.desde.x, n.destino.z - n.desde.z),
          _ = {
            x: d.x + h.x * g,
            z: d.z + h.z * g
          };
        this.ponerHoja(e, _, i + (a - i) * u, h, 1, 1, t, Math.sin(this.time * 16 + e * 1.7)), this.chispita(e, t)
      }
    }
    chispita(e, t) {
      let n = this.hojas[e];
      if (!n || t < .3 || Math.random() > F.chispas) return;
      let r = this.caster.depthScale;
      this.ctx.fx.particles.spawn({
        texture: u().spark,
        x: n.x + (Math.random() - .5) * 6 * r,
        y: n.y + (Math.random() - .5) * 6 * r,
        vy: -20 * r,
        drag: 2,
        life: .18 + Math.random() * .14,
        scaleFrom: .12 * r,
        scaleTo: .02 * r,
        alphaFrom: .9 * t,
        alphaTo: 0,
        tint: Math.random() < .5 ? E.hilo : E.claro,
        depthScale: r
      })
    }
    dibujarEspera() {
      let e = this.regla.blanco;
      if (!e) return;
      let t = F,
        n = this.esperaDesde === null ? 0 : this.time - this.esperaDesde,
        i = t.rondaEspera * (1 - .4 * c(n / O.espera)) + r.bodyRadius * .3,
        a = b(e) * .7;
      for (let t = 0; t < this.hojas.length; t++) {
        let n = this.time * 12 + t / this.hojas.length * Math.PI * 2,
          r = {
            x: e.x + Math.cos(n) * i,
            z: e.z + Math.sin(n) * i * .55
          };
        this.ponerHoja(t, r, a, {
          x: -Math.sin(n),
          z: Math.cos(n) * .55
        }, 1, .8, 1, Math.sin(this.time * 16 + t))
      }
    }
    ponerHoja(e, t, n, r, i, a, o, s) {
      let c = this.hojas[e];
      if (!c) return;
      let l = F,
        u = this.ctx.fx.camX,
        d = x(t, n, u),
        f = x({
          x: t.x + r.x,
          z: t.z + r.z
        }, n, u),
        p = f.x - d.x,
        m = f.y - d.y,
        h = Math.hypot(p, m) || 1,
        g = l.largo / 2 * d.s * i / .55;
      c.mesh.dibujar({
        cx: d.x,
        cy: d.y,
        ax: p / h,
        ay: m / h,
        halfAlong: g,
        halfAcross: g * .6,
        uv: l.uv
      }, this.time, o), c.mesh.uni.uGiro = s, c.mesh.uni.uCola = a, c.mesh.mesh.zIndex = -t.z + .002, c.x = d.x, c.y = d.y
    }
    estallar(e, t) {
      this.finEn = this.time;
      for (let e of this.hojas) e.mesh.hide();
      let n = e.spriteScreenCenter,
        r = e.depthScale,
        i = u(),
        a = T();
      for (let e = 0; e < F.estallido; e++) {
        let t = e / F.estallido * Math.PI * 2 + Math.random() * .4,
          i = (110 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: a,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i * .7 - 40 * r,
          gravity: 260 * r,
          drag: 2.5,
          life: .35 + Math.random() * .2,
          scaleFrom: .5 * r,
          scaleTo: .2 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? E.hilo : E.claro,
          rotation: t,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: r
        })
      }
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .22,
        scaleFrom: .5 * r,
        scaleTo: 1.2 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: E.claro,
        depthScale: r
      }), this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .12,
        scaleFrom: .25 * r,
        scaleTo: .5 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: E.filo,
        depthScale: r
      }), t && e.flashTint(14221240, .14), this.ctx.fx.shake(3, .1)
    }
  },
  L = class extends w {
    fase = `carga`;
    dir;
    desde;
    destino;
    blanco = null;
    alcance;
    k = 0;
    viaje = 0;
    tVuelo = 0;
    esperado = 0;
    conecto = !1;
    info;
    lastAim;
    constructor(e, t, n, r) {
      super(e, t, n), this.alcance = n.alcance ?? 150, this.dir = h(t.pos, r, i(t.direction)), this.desde = t.pos, this.destino = t.pos, this.lastAim = r, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: O.radio,
        contacto: `melee`
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Charge`, .3)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.apuntar(e), this.t >= O.carga && this.soltar(), !1);
        case `vuelo`:
          return this.volar(e), !1;
        case `espera`:
          return this.esperar(e), !1;
        case `fin`:
          return !0
      }
    }
    destroy() {
      m(this.ctx).delete(this.info), super.destroy()
    }
    alSoltar() {
      v(this.caster)
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = _(this.dir, h(this.caster.pos, t, this.dir), O.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    soltar() {
      this.fase = `vuelo`, this.desde = this.caster.pos;
      let e = f(this.ctx, this.caster).map(e => ({
        id: e,
        pos: e.pos,
        estado: e.estado
      }));
      this.blanco = k(this.desde, this.dir, e, this.alcance)?.id ?? null, this.destino = this.blanco ? this.blanco.pos : {
        x: this.desde.x + this.dir.x * this.alcance,
        z: this.desde.z + this.dir.z * this.alcance
      }, this.viaje = A(a(this.desde, this.destino)), this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.liberar(), this.info.pos = this.desde, m(this.ctx).add(this.info), this.emitirFase(`suelta`, {
        ...this.blanco ? {
          a: this.blanco
        } : {},
        en: this.destino
      })
    }
    volar(e) {
      this.tVuelo += e, this.blanco?.isAlive && (this.destino = this.blanco.pos);
      let t = this.info.pos;
      this.k = Math.min(1, this.tVuelo / Math.max(.001, this.viaje));
      let n = {
        x: this.desde.x + (this.destino.x - this.desde.x) * this.k,
        z: this.desde.z + (this.destino.z - this.desde.z) * this.k
      };
      if (this.info.pos = n, this.info.vel = {
          x: (n.x - t.x) / Math.max(e, .001),
          z: (n.z - t.z) / Math.max(e, .001)
        }, this.k < 1) return;
      let r = this.blanco;
      !r?.isAlive || r.estado !== `suelo` ? this.fallar() : j(r.estado, r.isInvulnerable) ? this.pegar(r) : (this.fase = `espera`, this.esperado = 0, this.emitirFase(`espera`, {
        a: r,
        en: r.pos
      }))
    }
    esperar(e) {
      let t = this.blanco;
      this.esperado += e, t?.isAlive ? (this.destino = t.pos, this.info.pos = t.pos, j(t.estado, t.isInvulnerable) ? this.pegar(t) : (this.esperado >= O.espera || t.estado !== `suelo`) && this.fallar()) : this.fallar()
    }
    pegar(e) {
      m(this.ctx).delete(this.info);
      let t = a(this.desde, e.pos) || 1,
        n = {
          x: e.pos.x - (e.pos.x - this.desde.x) / t * r.bodyRadius,
          z: e.pos.z - (e.pos.z - this.desde.z) / t * r.bodyRadius
        },
        i = p(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: O.empuje,
          stun: O.aturdimiento
        }, n);
      this.conecto = i !== null && !i.bloqueado && !i.fallo, this.fase = `fin`, this.emitirFase(`golpe`, {
        a: e,
        en: e.pos,
        dano: i?.dano ?? 0
      })
    }
    fallar() {
      m(this.ctx).delete(this.info), this.fase = `fin`, this.emitirFase(`fallo`, {
        en: this.destino
      })
    }
  };

function R(e, t, n, r, i) {
  let a = new L(e, t, n, r);
  return i?.(a), s(e).add(a), !0
}
var z = {
    ...e,
    cast: (e, t, n, r) => R(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        player: n
      }) => t <= g(e) * .92 && n.estado === `suelo`
    }
  },
  B = e => e.alcance ?? 150;

function V(e, t, n, r) {
  let i = f(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return k(t.pos, n, i, r)?.id ?? null
}
var H = {
  ...z,
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: i,
      toCursor: a
    }) {
      let o = B(i);
      e.ring(n.pos, a, o, {
        gap: 0,
        fill: .16,
        sector: O.cono
      });
      let s = V(t, n, a, o);
      s && e.target(s.pos, a, r.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let t = V(e.ctx, e.caster, e.toCursor, B(e.move));
      return t !== null && t.estado === `suelo`
    }
  }
};
export {
  H as
  default
};