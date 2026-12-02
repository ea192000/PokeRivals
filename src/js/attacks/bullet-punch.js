import {
  I as e,
  Vi as t,
  uo as n
} from "/js/rules/regions.js";
import {
  a as r,
  cn as i,
  o as a,
  t as o
} from "/js/game/curves.js";
import {
  f as s,
  t as c,
  u as l
} from "/js/game/textures.js";
import {
  x as u
} from "/js/rules/rules.js";
import {
  t as d
} from "/js/game/afterimage.js";
import {
  r as f
} from "/js/effects/superpower-shapes.js";
import {
  i as p,
  n as m,
  r as h,
  t as g
} from "/js/effects/fist-shared.js";
import {
  s as _
} from "/js/effects/johto-fight.js";
import {
  t as v
} from "/js/effects/elemental-punch.js";
import {
  n as y,
  t as b
} from "/js/effects/steel-diamond.js";
import {
  t as x
} from "/js/effects/punch.js";
var S = `${m}
${l}

${h}
${p}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float back = p.x < 0.0 ? 1.0 + uSmear * ${f.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.5);
  q /= mix(0.55, 1.0, uPower);

  float n = noise(q * 4.0 + vec2(t * 3.0, 0.0) + uSeed) * 0.6 + noise(q * 9.0 - vec2(t * 2.0, 0.0) + uSeed) * 0.4;
  float d = sdMix(q);
  // el antebrazo se pierde antes que en los puños de energía: el metal es el puño
  float fade = smoothstep(-0.55, -1.6, q.x) * (1.0 - uFacing * 0.6);
  float dd = d + fade * 0.35 + (n - 0.5) * (0.03 + uBurst * 0.9 + fade * 0.4) + (1.0 - uPower) * 0.3 + uBurst * 0.4;
  float body = 1.0 - smoothstep(-0.04, 0.03, dd);

  // facetas: la normal del campo, cuantizada en caras planas, con la luz fija arriba a la izquierda de la pantalla
  vec2 e = vec2(0.02, 0.0);
  vec2 g = vec2(sdMix(q + e.xy) - sdMix(q - e.xy), sdMix(q + e.yx) - sdMix(q - e.yx));
  vec2 nrm = normalize(g + 1e-5);
  float depth = clamp(-d * 2.2, 0.0, 1.0);
  float ang = atan(nrm.y, nrm.x);
  float faceta = floor(ang / 0.7854 + 0.5) * 0.7854;
  vec2 nf = vec2(cos(faceta), sin(faceta));
  vec3 n3 = normalize(vec3(nf * (1.0 - depth), 0.55 + depth));
  vec3 luz = normalize(vec3(uUp * 0.8 - vec2(0.35, 0.0), 0.7));
  float dif = clamp(dot(n3, luz), 0.0, 1.0);
  vec3 hondo = vec3(0.16, 0.19, 0.25);
  vec3 cuerpo = vec3(0.36, 0.42, 0.52);
  vec3 claro = vec3(0.7, 0.78, 0.88);
  vec3 col = mix(hondo, cuerpo, smoothstep(0.1, 0.55, dif));
  col = mix(col, claro, smoothstep(0.62, 0.95, dif));
  // el brillo especular que barre el puño de atrás hacia adelante, y un destello frío arriba
  float barre = fract(t * 2.6 + uSeed * 0.1);
  float sweep = (1.0 - smoothstep(0.0, 0.16, abs(q.x - mix(-0.8, 1.1, barre) + q.y * 0.35))) * depth;
  float spec = pow(clamp(dot(reflect(-luz, n3), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);
  col += vec3(0.75, 0.86, 1.0) * (spec * 0.7 + sweep * 0.45 + uHeat * 0.18);
  // los nudillos (la punta que pega) al blanco
  float punta = smoothstep(0.35, 0.8, q.x) * smoothstep(0.04, -0.1, d) * (1.0 - uFacing * 0.4);
  col = mix(col, vec3(0.96, 0.98, 1.0), punta * 0.7);
  // un filo de luz del lado de arriba (sin contorno de color: la arista misma se enciende)
  float rim = smoothstep(-0.1, -0.02, d) * (1.0 - smoothstep(-0.02, 0.025, dd));
  col = mix(col, vec3(0.95, 0.97, 1.0), clamp(rim * pow(max(0.0, dot(nrm, uUp)), 1.6) * 0.8, 0.0, 0.8));
  col *= 1.0 - fade * 0.5;

  // el cono de choque: una parábola de aire comprimido abierta hacia atrás, delante de los nudillos
  float sx = 1.18 - 0.62 * q.y * q.y;
  float bow = (1.0 - smoothstep(0.0, 0.16, abs(q.x - sx))) * (1.0 - smoothstep(0.9, 1.45, abs(q.y))) * smoothstep(-0.2, 0.4, q.x);
  bow *= uSmear * (0.55 + 0.45 * smoothstep(0.3, 0.7, n)) * (1.0 - uFacing * 0.7) * (1.0 - uBurst);
  // la estela: recta y fina, desde la muñeca hacia atrás (nunca sobre el puño), núcleo blanco y halo celeste
  float tramo = smoothstep(-0.7, -1.0, q.x) * (1.0 - smoothstep(-1.6, -3.4, q.x));
  float hilo = (1.0 - smoothstep(0.0, 0.07, abs(q.y))) + 0.5 * (1.0 - smoothstep(0.0, 0.22, abs(q.y)));
  float trail = hilo * tramo * uSmear * (1.0 - uFacing * 0.6) * (0.7 + 0.3 * n);
  vec3 aire = mix(vec3(0.62, 0.78, 0.95), vec3(1.0), clamp(bow * 0.6 + (1.0 - smoothstep(0.0, 0.07, abs(q.y))) * tramo, 0.0, 1.0));

  float gg = 1.0 + uBurst * 0.5;
  float ex = p.x >= 0.0 ? p.x / (1.7 * gg) : -p.x / (3.2 * gg * back);
  float edge = 1.0 - smoothstep(0.72, 0.97, max(ex, abs(p.y) / (1.8 * gg)));
  vec3 c = mix(aire, col, body);
  float a = max(body, max(bow * 0.7, trail * 0.6)) * edge * uAlpha;
  finalColor = vec4(c * a, a) * uColor;
}
`,
  C = class extends g {
    constructor(e = Math.random() * 50) {
      super(S, `bullet-fist`, e)
    }
  },
  w = {
    stop: .045,
    vanish: .13,
    clangRadius: 22,
    clangTime: .16,
    sparks: 30,
    glints: 7,
    copiaCada: .012,
    copiaVida: .24
  },
  T = class extends v {
    fist = new C;
    copias;
    end = null;
    impact = null;
    lastDs = 1;
    constructor(e, t) {
      super(e, t, 14082802), this.copias = new d(e, t.caster, {
        every: w.copiaCada,
        life: w.copiaVida,
        alpha: .75,
        maxGhosts: 8,
        tint: e => e % 2 ? b.upper : b.lit,
        streak: b.lit,
        blend: `normal`
      }), this.host.addChild(this.fist.mesh), this.start()
    }
    onCharge(e, t, n) {
      this.drawFist(t, r(n, 2), 0, 0, .8 * (1 - n), 1)
    }
    onLunge(e, t, n) {
      let r = Math.sin(Math.min(1, n * 2) * Math.PI * .5);
      this.drawFist(t, 1, r, 0, .2, 1)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(15397631, .12), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.ctx.fx.shake(4, .08)
    }
    onMiss(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `miss`
      }
    }
    onChoke(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `choke`
      }
    }
    updateAfter(e) {
      this.copias.update(e, this.regla.fase === `lunge`);
      let t = this.updateEnd(),
        n = this.updateImpact();
      return t || n || !this.copias.empty
    }
    dispose() {
      this.copias.destroy(), this.fist.destroy()
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = w,
        n = this.time - e.at,
        r = e.o;
      if (e.kind === `hit` && n < t.stop) return this.drawFist(r, 1, 0, 0, 1, 1), !0;
      e.kind === `hit` && !this.impact && this.clang(r);
      let i = o((n - (e.kind === `hit` ? t.stop : 0)) / t.vanish);
      if (i >= 1) return this.fist.hide(), !1;
      let s = (e.kind === `hit` ? .35 : 0) * a(i) * r.r;
      return this.drawFist({
        ...r,
        x: r.x - r.dx * s,
        y: r.y - r.dy * s
      }, 1, 0, .3 * i, .4 * (1 - i), 1 - i), !0
    }
    clang(e) {
      this.impact = {
        at: this.time,
        x: e.x,
        y: e.y,
        s: e.s,
        dx: e.dx,
        dy: e.dy
      };
      let t = c(),
        n = this.ds,
        r = w;
      this.ctx.fx.flash(b.glint, .07, .04);
      for (let i = 0; i < r.sparks; i++) {
        let r = Math.atan2(e.dy, e.dx) + Math.PI + (Math.random() - .5) * 3.4,
          i = (220 + Math.random() * 320) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * n,
          gravity: 420 * n,
          drag: 2,
          life: .16 + Math.random() * .18,
          scaleFrom: .12 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? b.lit : Math.random() < .6 ? b.upper : 16773832,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: n
        })
      }
      let i = y();
      for (let t = 0; t < r.glints; t++) {
        let t = Math.random() * Math.PI * 2,
          r = (90 + Math.random() * 140) * n;
        this.ctx.fx.particles.spawn({
          texture: i,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r - 60 * n,
          gravity: 300 * n,
          drag: 1.5,
          life: .35 + Math.random() * .2,
          scaleFrom: .22 * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: t,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: n
        })
      }
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = w,
        n = (this.time - e.at) / t.clangTime;
      if (n >= 1) return !1;
      if (n < .05) {
        let n = c(),
          r = e.s,
          i = t.clangRadius * r;
        this.ctx.fx.particles.spawn({
          texture: n.glow,
          x: e.x,
          y: e.y,
          life: t.clangTime,
          scaleFrom: i * 2.2 / 128,
          scaleTo: i * .8 / 128,
          alphaFrom: .9,
          alphaTo: 0,
          tint: b.glint,
          blend: `add`,
          depthScale: r
        }), this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: e.x,
          y: e.y,
          life: t.clangTime * .8,
          scaleFrom: i * 2.4 / 64,
          scaleTo: i * .4 / 64,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          rotation: Math.atan2(e.dy, e.dx),
          depthScale: r
        }), this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: e.x,
          y: e.y,
          life: t.clangTime * .7,
          scaleFrom: i * 1.6 / 64,
          scaleTo: i * .3 / 64,
          alphaFrom: .9,
          alphaTo: 0,
          tint: b.upper,
          blend: `add`,
          rotation: Math.atan2(e.dy, e.dx) + Math.PI / 2,
          depthScale: r
        })
      }
      return !0
    }
    drawFist(e, t, n, r, i, a) {
      this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: e.ejes,
        mirror: this.mirror,
        power: t,
        smear: n,
        burst: r,
        heat: i,
        time: this.time,
        alpha: a
      }), this.sortFist(this.fist.mesh, e)
    }
  },
  E = {
    ...e,
    ...u({
      tiempos: _
    }),
    bot: {
      wants: (e, {
        d: r,
        player: a
      }) => r <= i(s(e), _.paso) + (e.radio ?? 15) + n.bodyRadius + t(a)
    },
    ...x(T, {
      tiempos: _
    })
  };
export {
  E as
  default
};
