/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prNeedleArm as e, prEstocada as t, Pi as n } from "/js/rules/regions.js";
import { Oa as r, Ta as i, uo as a, Vi as o } from "/js/rules/regions.js";
import { Gt as s } from "/js/game/curves.js";
import { a as c, gt as l, t as u } from "/js/game/curves.js";
import { n as d, t as f, u as p } from "/js/game/textures.js";
import { v as m, D as h } from "/js/game/curves.js";
import { n as g } from "/js/effects/range.js";
import { l as _, v } from "/js/game/indicator-shapes.js";
import { R as y } from "/js/rules/rules.js";
import { t as b } from "/js/game/battle-events.js";
import { i as x, n as S, r as C, t as w } from "/js/effects/oriented-piece.js";
import { t as T } from "/js/rules/rule-visual.js";
import { d as E } from "/js/effects/charge-shared.js";
import { i as D, r as O } from "/js/effects/hoenn-grass-bug.js";
var k = {
    carga: n.corto,
    giroMax: 7,
    barrido: .15,
    golpeEn: .45,
    paso: 20,
    alcance: 46,
    arco: Math.PI * .72,
    empuje: 26,
    aturdimiento: .2,
    retroceso: v.retroceso,
    parada: .07,
    recuperaGolpe: .14,
    recuperaFallo: .3
  },
  A = {
    carga: k.carga,
    giroMax: k.giroMax,
    zancada: k.barrido,
    paso: k.paso,
    extensionInicial: 1,
    empuje: k.empuje,
    parada: k.parada,
    recuperaGolpe: k.recuperaGolpe,
    recuperaFallo: k.recuperaFallo
  };

function j(e, n, r) {
  return t(A, e, n, 0, r).cuerpo
}

function M(e, t) {
  return j(e, t, k.golpeEn)
}

function N(e, t, n, i, a) {
  let o = a.x - e.x,
    s = a.z - e.z,
    c = r.hypot(o, s);
  return c > n + i ? !1 : c <= i || (o * t.x + s * t.z) / c >= r.cos(k.arco / 2)
}

function P(e, t, n, i, a, o, s) {
  if (!(i < k.golpeEn && a >= k.golpeEn)) return null;
  let c = M(e, t),
    l = null,
    u = 1 / 0;
  for (let e of o) {
    if (!N(c, t, n, e.radioDeGolpe ?? s, e.pos)) continue;
    let i = r.hypot(e.pos.x - c.x, e.pos.z - c.z);
    i < u && (l = e, u = i)
  }
  return l ? {
    id: l.id,
    at: l.pos,
    cuerpo: c,
    k: k.golpeEn
  } : null
}
var F = {
    tiempos: {
      carga: k.carga,
      giroMax: k.giroMax,
      zancada: k.barrido,
      parada: k.parada,
      recuperaGolpe: k.recuperaGolpe,
      recuperaFallo: k.recuperaFallo
    },
    postura: (e, t, n, r) => ({
      cuerpo: j(e, t, r)
    }),
    tramo: (e, t, n, r, i, a, o) => P(e, t, n, r, i, a, o),
    golpear(e, t, n, r) {
      let a = i(n.amedrentar ?? .3, s(e).siguiente);
      return {
        out: m(e, t, r, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `melee`,
          knockback: k.empuje,
          stun: a ? Math.max(k.aturdimiento, k.retroceso) : k.aturdimiento
        }, t.pos),
        retrocede: a
      }
    },
    pared: `frena`,
    poseCarga: .1,
    poseZancada: .55,
    caminaAlCargar: !1,
    armadura: !1
  },
  I = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uAng;
uniform float uAng0;
uniform float uCrece;
uniform float uSweep;
uniform float uLado;

${p}
${d}
${O}

// (brazo, púas, puntas) del brazo a lo largo de ang
vec3 brazo(vec2 q, float ang, float crece) {
  vec2 d = vec2(cos(ang), sin(ang));
  vec2 nrm = vec2(-d.y, d.x);
  float s = dot(q, d);
  float c = dot(q, nrm);
  float largo = 0.95 * crece;
  if (s < -0.1 || s > largo + 0.2) return vec3(0.0);
  float t = clamp(s / max(largo, 0.05), 0.0, 1.0);
  float n = fbm(vec2(s * 9.0 - uTime * 3.0, c * 14.0 + uSeed));
  // el brazo: angosto, se afina hacia la mano
  float ancho = mix(0.06, 0.03, t) * (0.85 + 0.3 * n);
  float cuerpo = (1.0 - smoothstep(ancho * 0.45, ancho, abs(c))) * smoothstep(-0.08, 0.04, s) * (1.0 - smoothstep(largo - 0.02, largo + 0.05, s));
  // las púas: una por celda a lo largo, de un lado o del otro, inclinadas hacia afuera
  float pua = 0.0;
  float punta = 0.0;
  float cel = floor(s * 26.0);
  for (int k = -1; k <= 1; k++) {
    float id = cel + float(k);
    float h = hash(vec2(id, uSeed));
    float h2 = hash(vec2(id + 17.0, uSeed));
    float base = (id + 0.2 + 0.6 * h) / 26.0;
    if (base < 0.06 || base > largo) continue;
    float lado = h2 < 0.5 ? -1.0 : 1.0;
    float largoPua = (0.12 + 0.12 * hash(vec2(id, uSeed + 3.0))) * crece;
    // la púa sale del borde del brazo hacia afuera y un poco hacia la mano
    vec2 o = vec2(base, lado * mix(0.05, 0.025, base));
    vec2 dir = normalize(vec2(0.45, lado));
    vec2 w = vec2(s, c) - o;
    float a = dot(w, dir);
    float b = dot(w, vec2(-dir.y, dir.x));
    float en = step(0.0, a) * (1.0 - smoothstep(largoPua * 0.85, largoPua, a));
    float fina = exp(-pow(b / (0.012 * (1.0 - 0.7 * a / max(largoPua, 1e-3)) + 0.002), 2.0));
    pua = max(pua, fina * en);
    punta = max(punta, fina * exp(-pow((a - largoPua * 0.85) / (largoPua * 0.18 + 0.004), 2.0)));
  }
  return vec3(cuerpo, pua, punta);
}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uLado);
  vec3 b = brazo(q, uAng, uCrece);
  // el abanico que deja detrás (entre donde arrancó y el brazo), rayado por las estelas de las púas
  float r = length(q);
  float th = atan(q.y, q.x);
  float atras = (th - uAng) * sign(uAng0 - uAng + 1e-4);
  float n = fbm(vec2(th * 4.0 + uTime * 2.0, r * 7.0 + uSeed));
  float enRango = step(-0.03, atras) * (1.0 - smoothstep(abs(uAng0 - uAng), abs(uAng0 - uAng) + 0.1, atras));
  float banda = smoothstep(0.15, 0.5, r) * (1.0 - smoothstep(0.88, 1.02, r + (n - 0.5) * 0.12));
  float estelas = smoothstep(0.55, 0.95, noise(vec2(r * 60.0 + uSeed, 0.5))) * 0.8 + 0.2;
  float abanico = banda * enRango * exp(-max(atras, 0.0) / 0.7) * (0.45 + 0.55 * n) * estelas * uSweep;
  float alpha = clamp(b.x * 0.9 + b.y * 0.95 + abanico * 0.85, 0.0, 1.0);
  float tono = clamp(0.3 + 0.35 * b.x + 0.5 * b.y + 0.3 * abanico, 0.0, 1.0);
  vec3 col = plantaRamp(tono);
  col = mix(col, P_HILO, clamp(b.y * 0.9, 0.0, 1.0));
  col = mix(col, P_FILO, clamp(b.z * 0.85, 0.0, 0.85));
  col = mix(col, P_HONDO, (1.0 - b.x) * (1.0 - b.y) * 0.35);
  float border = 1.0 - smoothstep(1.05, 1.18, max(abs(vUV.x), abs(vUV.y)));
  alpha *= border * uAlpha;
  finalColor = vec4(col * alpha, alpha);
}
`,
  L = class extends w {
    constructor() {
      super(I, `needle-arm`, {
        uAng: 0,
        uAng0: 0,
        uCrece: 0,
        uSweep: 0,
        uLado: 1
      })
    }
  },
  R = {
    ang0: 1.1,
    ang1: -1,
    uv: 1.15,
    brazo: .95,
    apaga: .24,
    puas: 22,
    clavadas: 7,
    clavadasVida: .5
  },
  z = class extends T {
    brazo = new L;
    barridoFin = null;
    salio = !1;
    finEn = null;
    clavadas = null;
    lado = 1;
    constructor(e, t) {
      super(e, t), this.pieza(this.brazo), (t.caster.container.parent ?? e.fx.world).addChild(this.brazo.mesh), this.caster.flashTint(13168800, k.carga + k.barrido)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.pinchar(e.a, (e.dano ?? 0) > 0) : (e.nombre === `ahogo` || e.nombre === `cae`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla,
        n = R;
      if (t.fase === `charge`) {
        let e = u(t.tFase / Math.max(.001, t.perfil.tiempos.carga)),
          r = e > .4 ? Math.sin(this.time * 75) * .05 : 0;
        this.dibujarBrazo(0, n.ang0 + .25 + r, .35 + .65 * c(e, 1.8), 0, 1)
      } else if (t.fase === `lunge`) this.salio = !0, this.dibujarBrazo(t.k, n.ang0 + (n.ang1 - n.ang0) * t.k, 1, 1, 1);
      else {
        this.barridoFin ??= this.salio ? this.time : this.time - n.apaga;
        let e = u((this.time - this.barridoFin) / n.apaga);
        e < 1 ? this.dibujarBrazo(1, n.ang1, Math.max(0, 1 - e * 3), 1 - e * .5, 1 - e) : this.brazo.hide()
      }
      let r = this.dibujarClavadas();
      this.finEn === null && t.fase === `done` && (this.finEn = this.time);
      let i = this.barridoFin !== null && this.time - this.barridoFin >= n.apaga;
      return this.finEn !== null && i && !r
    }
    dibujarBrazo(e, t, n, r, i) {
      let o = this.regla,
        s = R,
        c = j(o.origen, o.dir, Math.min(e, 1)),
        l = C(c, S(this.caster) * .9, this.ctx.fx.camX),
        u = E(c, o.dir, this.ctx.fx.camX),
        d = (o.alcance + a.bodyRadius) * l.s / s.brazo * s.uv;
      this.lado = u.x >= 0 ? -1 : 1, this.brazo.dibujar({
        cx: l.x,
        cy: l.y,
        ax: u.x,
        ay: u.y,
        halfAlong: d * x(u.foreshorten),
        halfAcross: d,
        uv: s.uv
      }, this.time, i);
      let f = this.brazo.uni;
      f.uAng = t, f.uAng0 = s.ang0, f.uCrece = n, f.uSweep = r, f.uLado = this.lado, this.brazo.mesh.zIndex = Math.max(this.caster.container.zIndex, -c.z) + .002
    }
    pinchar(e, t) {
      let n = this.regla,
        r = R,
        i = e.spriteScreenCenter,
        a = e.depthScale,
        o = E(e.pos, n.dir, this.ctx.fx.camX),
        s = f();
      for (let e = 0; e < r.puas; e++) {
        let t = Math.atan2(o.y, o.x) + (Math.random() - .5) * 2.4,
          n = (200 + Math.random() * 320) * a;
        this.ctx.fx.particles.spawn({
          texture: s.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .8,
          drag: 4,
          life: .16 + Math.random() * .12,
          scaleFrom: .26 * a,
          scaleTo: .05 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e % 3 == 0 ? D.filo : D.hilo,
          faceVelocity: !0,
          stretch: 3.4,
          depthScale: a
        })
      }
      if (this.ctx.fx.particles.spawn({
          texture: s.glow,
          x: i.x,
          y: i.y,
          life: .2,
          scaleFrom: .5 * a,
          scaleTo: 1.05 * a,
          alphaFrom: .65,
          alphaTo: 0,
          tint: D.hoja,
          depthScale: a
        }), t) {
        e.flashTint(14745520, .16);
        let t = Math.atan2(o.y, o.x);
        this.clavadas = {
          a: e,
          t: this.time,
          puntas: Array.from({
            length: r.clavadas
          }, () => ({
            dx: (Math.random() - .5) * 18,
            dy: (Math.random() - .5) * 16,
            rot: t + (Math.random() - .5) * .9
          }))
        }, n.fin?.golpe?.retrocede && this.ctx.fx.floatingText(h(e), b().retrocede, D.filo, e.depthScale)
      }
      this.ctx.fx.shake(4, .12)
    }
    dibujarClavadas() {
      let e = this.clavadas;
      if (!e) return !1;
      let t = this.time - e.t;
      if (t >= R.clavadasVida || e.a.isRetired || !e.a.isAlive) return this.clavadas = null, !1;
      if (Math.random() < .5) {
        let n = e.a.spriteScreenCenter,
          r = e.a.depthScale,
          i = e.puntas[Math.floor(Math.random() * e.puntas.length)];
        i && this.ctx.fx.particles.spawn({
          texture: f().streak,
          x: n.x + i.dx * r,
          y: n.y + i.dy * r,
          life: .08,
          scaleFrom: .14 * r,
          scaleTo: .1 * r,
          alphaFrom: .9 * (1 - t / R.clavadasVida),
          alphaTo: 0,
          tint: D.hilo,
          rotation: i.rot,
          stretch: 2.4,
          depthScale: r
        })
      }
      return !0
    }
  },
  B = e => e.alcance ?? k.alcance;

function V(e, t, n, r, i) {
  let a = new y(e, t, n, r, F, B(n), n.radio ?? 0);
  return i?.(a), l(e).add(a), !0
}

function H(e, t, n, r) {
  return N(M(e, t), t, B(n), a.bodyRadius + o(r), r.pos)
}
var U = {
  ...e,
  cast: (e, t, n, r) => V(e, t, n, r),
  bot: {
    wants: (e, {
      self: t,
      player: n
    }) => H(t.pos, g(t.pos, n.pos, {
      x: 1,
      z: 0
    }), e, n)
  },
  cast: (e, t, n, r) => V(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(M(t.pos, r), r, B(n) + a.bodyRadius, {
        gap: 0,
        fill: .2,
        sector: k.arco / 2
      })
    },
    wouldHit(e) {
      return _(e, `melee`).some(t => H(e.caster.pos, e.toCursor, e.move, t))
    }
  }
};
export {
  U as
  default
};
