import {
  Vo as e,
  ja as t
} from "/js/rules/regions.js";
import {
  a as n,
  c as r,
  gt as i,
  l as a,
  o,
  t as s
} from "/js/game/curves.js";
import {
  l as c,
  s as l
} from "/js/engine/filter.js";
import {
  f as u,
  t as d,
  u as f
} from "/js/game/textures.js";
import {
  i as p
} from "/js/game/indicator-shapes.js";
import {
  n as m
} from "/js/game/visual-random.js";
import {
  r as h
} from "/js/game/shader-mesh.js";
import {
  n as g
} from "/js/engine/color-mix.js";
import {
  n as _,
  t as v
} from "/js/effects/ice-beam-shader.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as C
} from "/js/effects/beam-shared.js";
import {
  t as w
} from "/js/rules/beam-rule.js";
import {
  t as E
} from "/js/effects/beam-profiles.js";
import {
  n as D,
  t as O
} from "/js/effects/steel-diamond.js";
var k = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola
uniform float uR;      // medio ancho del haz (mundo): el borde blanco
uniform float uExt;
uniform float uFade;   // 0 encendido, 1 apagado
uniform float uSeed;
uniform float uAlpha;
uniform float uBoost;  // destello del golpe (0..1): el haz entero se enciende un instante
uniform vec4 uColor;

const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 EDGE = vec3(0.74, 0.83, 1.00);
const vec3 RIM = vec3(0.48, 0.60, 0.84);
const vec3 HALO = vec3(0.60, 0.74, 1.00);

${f}

void main() {
  float a = vUV.x / uR;           // a lo largo, en radios del haz
  float r = abs(vUV.y);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float thin = 1.0 - 0.85 * fade;

  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(r, over));

  // pulsos que corren hacia el frente: engordan el borde un poco y aclaran el filo
  float pulse = pow(0.5 + 0.5 * cos((a * 0.16 - t * 8.0) * 6.2831853), 6.0) * step(over, 0.0);
  float radius = thin * (0.94 + 0.06 * pulse) ;
  float body = radius - rr;
  float mask = cut(0.0, body);
  float px = fwidth(body) + 1e-4;
  float inner = cut(0.0, body - px * 1.3);

  // capas: blanco puro hasta el 60 %, un blanco frío hacia el borde y un filo acero de un píxel
  float y = rr / max(radius, 0.05);
  vec3 col = mix(EDGE, CORE, cut(0.0, 0.55 - y + 0.2 * pulse));
  col = mix(RIM, col, inner);

  // halo: cae exponencial desde el borde y llega a cero antes del borde de la tira
  float outside = max(-body, 0.0);
  float halo = (1.0 - mask) * exp(-outside * 2.6) * (1.0 - smoothstep(1.0 + uExt * 0.35, 1.0 + uExt * 0.85, rr));
  halo *= (0.26 + 0.12 * pulse + 0.3 * uBoost) * (1.0 - fade * 0.9) * uAlpha;
  // motas de luz en el halo, que corren con el haz y destellan
  vec2 cell = floor(vec2(a * 1.4 - t * 16.0, vUV.y * 2.2) + uSeed);
  float mote = step(0.94, hash(cell)) * (1.0 - smoothstep(1.0, 1.0 + uExt * 0.6, rr)) * (1.0 - mask) * (1.0 - fade);

  float alpha = mask * uAlpha;
  vec3 rgb = col * (1.0 + 0.35 * uBoost);
  // el núcleo tapa poco (suma luz); el filo tapa un poco más, para que se lea el contorno
  float cover = mix(0.55, 0.8, 1.0 - inner) * alpha;
  finalColor = vec4(rgb * alpha + HALO * (halo + mote * 0.6 * uAlpha), cover) * uColor;
}
`,
  A = class extends _ {
    constructor(e = Math.random() * 50, fragment = k) {
      super(fragment, `flash-cannon`, `cannonUniforms`, {
        uTime: h(0),
        uHead: h(1),
        uTail: h(0),
        uR: h(1),
        uExt: h(v),
        uFade: h(0),
        uSeed: h(e),
        uAlpha: h(1),
        uBoost: h(0)
      })
    }
    draw(e, t, n, r, i, a = 0) {
      let o = n > t && i < 1 && e.radio > 0;
      if (!this.armarTira(e, t, n, o, e.radio, e.radio * 2.6)) return;
      let s = this.u;
      s.uTime = r, s.uHead = n, s.uTail = t, s.uR = e.radio, s.uFade = i, s.uBoost = a
    }
  },
  j = {
    cantidad: 22,
    carga: 6,
    flujo: 1.1,
    vueltas: 2.6,
    enrosque: 3.2,
    radioHelice: 1.5,
    giro: 11,
    estela: .5,
    apertura: 1.9,
    entrada: .06,
    cargaDesde: 34,
    cargaHasta: 5
  };

function M(e) {
  let t = Math.sin(e * 12.9898 + 78.233) * 43758.5453;
  return t - Math.floor(t)
}
var N = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r)
  },
  P = e => e - Math.floor(e);

function F(e, t, n, r = -1, i = j.cantidad) {
  let a = Math.max(0, Math.floor(i)),
    o = Number.isFinite(e) && Number.isFinite(t) && t > 0 && n > 0,
    s = Number.isFinite(r) && r >= 0,
    c = s ? Math.min(r, j.estela) : 0,
    l = s ? c / j.estela : 0,
    u = s ? e - r + c * .25 : e,
    d = 1 + (j.apertura - 1) * (1 - (1 - l) * (1 - l)),
    f = s ? Math.max(0, 1 - l) : 1,
    p = N(0, j.entrada, e);
  return Array.from({
    length: a
  }, (r, i) => {
    let s = M(i),
      c = P(i / a + s * .5 / a + u * j.flujo),
      l = i % 2,
      m = N(0, .08, c) * (1 - N(.88, 1, c));
    return {
      d: o ? c * t : 0,
      ang: c * j.vueltas * Math.PI * 2 + l * Math.PI + e * j.enrosque,
      radio: n * j.radioHelice * (1 + .1 * Math.sin(e * 9 + i)) * d,
      giro: s * Math.PI * 2 + e * j.giro * (.7 + .6 * s),
      escala: .8 + .45 * s,
      alpha: o ? m * f * p : 0
    }
  })
}

function I(e, t, n = j.carga) {
  let r = Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1,
    i = Math.max(0, Math.floor(n)),
    a = r ** 1.6,
    o = N(0, .2, r) * (1 - N(.9, 1, r));
  return Array.from({
    length: i
  }, (e, n) => ({
    ang: n / Math.max(1, i) * Math.PI * 2 + t * (3 + 7 * r),
    dist: j.cargaDesde + (j.cargaHasta - j.cargaDesde) * a,
    giro: M(n) * Math.PI * 2 + t * j.giro,
    escala: .55 + .45 * r,
    alpha: o
  }))
}

function L(e) {
  let t = Math.sin(e);
  return {
    lado: Math.cos(e),
    alto: -t * .32,
    delante: t > 0,
    profundidad: t
  }
}
var R = {
    glints: [16777215, 15660287, 13227754],
    shade: 8227491,
    ring: 13030636,
    flash: 16777215
  },
  z = {
    alturaFin: 15,
    apagado: .12,
    largoRombo: 17,
    luzCarga: 10,
    luzHaz: 11,
    golpe: .36,
    radioGolpe: 34,
    boost: .14
  },
  B = {
    charge: 55,
    beam: 50
  },
  V = class {
    ctx;
    regla;
    geo;
    node = new c;
    beam;
    diamonds = [];
    glints = [];
    mouthGlow;
    mouthCore;
    headGlow;
    hitGlow;
    hitRing;
    acc = {
      charge: 0,
      beam: 0
    };
    fases;
    phase = `carga`;
    t = 0;
    tsOff = 0;
    impact = null;
    offAt = -1;
    constructor(e, t, look = LOOK) {
      this.look = look, this.beam = new A(void 0, look.shader), this.ctx = e, this.regla = t, this.geo = new C(e, t, z.alturaFin), this.geo.locateMouth();
      let n = d();
      this.node.sortableChildren = !0, this.beam.mesh.zIndex = 0, this.node.addChild(this.beam.mesh);
      let r = D();
      for (let e = 0; e < j.cantidad; e++) {
        let e = new l(r);
        e.anchor.set(.5), e.visible = !1;
        let t = S(n.spark, O.glint);
        t.visible = !1, this.diamonds.push(e), this.glints.push(t), this.node.addChild(e, t)
      }
      this.mouthGlow = this.addGlow(n.glow, 15134463, 4), this.mouthCore = this.addGlow(n.disc, 16777215, 5), this.headGlow = this.addGlow(n.glow, 15922943, 4), this.hitGlow = this.addGlow(n.glow, 16777215, 6), this.hitRing = this.addGlow(n.ring, R.ring, 6), e.fx.world.addChildAt(this.node, 0), this.fases = new x(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: e => this.turnOff(e)
      })
    }
    update(e) {
      if (this.fases.ahogada) return !0;
      switch (this.t += e, this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `haz`:
          return this.updateBeam(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.node.removeChild(this.beam.mesh), this.beam.destroy(), this.node.destroy({
        children: !0
      })
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let t = a(this.t, 0, this.look.profile.carga),
        r = this.geo.screenAt(0),
        i = .85 + .15 * Math.sin(this.t * 40);
      this.drawMouth(r, z.luzCarga * (.25 + .75 * n(t)) * i, .45 + .4 * t), this.drawChargeRing(r, t), this.emitCharge(e, r), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `haz`, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(R.flash, .08, .1), this.ctx.fx.shake(2, .14)
    }
    updateBeam(e) {
      let t = this.look.profile.sostiene - this.regla.ts,
        n = s(1 - t / z.apagado),
        r = this.impact ? Math.max(0, 1 - (this.t - this.impact.t) / z.boost) : 0;
      this.beam.draw(this.geo.beamFrame(), 0, this.geo.frente, this.t, n, r);
      let i = this.geo.screenAt(0),
        a = this.geo.screenAt(this.geo.frente),
        o = .92 + .08 * Math.sin(this.t * 50);
      this.drawMouth(i, z.luzHaz * o * (1 - .7 * n), 1 - n), this.drawHead(a, (this.regla.blanco ? 1.25 : .85) * (1 - n)), this.drawHelix(this.regla.ts, -1), this.drawImpact(), this.emitBeam(e, i, a), this.ctx.fx.shake(1.4, .08)
    }
    onHit() {
      let e = this.regla.toque,
        t = this.regla.resultado;
      e && t && (this.geo.aimHeightAt(e), this.impact = {
        at: e.id.pos,
        altura: b(e.id),
        t: this.regla.t
      }, this.ctx.fx.flash(R.flash, .14, .12), this.ctx.fx.shake(t.efectividad > 1 ? 4.5 : 3, .16), this.burstOn(e.id))
    }
    turnOff(e) {
      this.phase = `resto`, this.offAt = e, this.tsOff = this.regla.ts, this.beam.hide(), this.mouthGlow.visible = !1, this.mouthCore.visible = !1, this.headGlow.visible = !1
    }
    updateRest() {
      let e = this.t - this.offAt;
      this.drawHelix(this.tsOff + e, e);
      let t = this.drawImpact();
      return e >= j.estela && t
    }
    addGlow(e, t, n) {
      let r = S(e, t);
      return r.zIndex = n, r.visible = !1, this.node.addChild(r), r
    }
    drawMouth(e, t, n) {
      let r = t > 0 && n > 0;
      this.mouthGlow.visible = r, this.mouthCore.visible = r, r && (this.mouthGlow.position.set(e.x, e.y), this.mouthGlow.scale.set(t * 2.2 * 2 * e.scale / 128), this.mouthGlow.alpha = .5 * n, this.mouthCore.position.set(e.x, e.y), this.mouthCore.scale.set(t * 2 * e.scale / 128), this.mouthCore.alpha = Math.min(1, .6 + .5 * n))
    }
    drawHead(e, t) {
      this.headGlow.visible = t > 0 && this.geo.frente > 0, this.headGlow.visible && (this.headGlow.position.set(e.x, e.y), this.headGlow.scale.set(this.geo.radio * 2 * 2 * e.scale * t / 128), this.headGlow.alpha = .6)
    }
    drawChargeRing(e, t) {
      let n = I(t, this.t);
      this.diamonds.forEach((t, r) => {
        let i = n[r],
          a = this.glints[r];
        if (!i || i.alpha <= 0) {
          t.visible = !1, a && (a.visible = !1);
          return
        }
        let o = e.scale,
          s = e.x + Math.cos(i.ang) * i.dist * o,
          c = e.y + Math.sin(i.ang) * i.dist * o * .55,
          l = Math.atan2(e.y - c, e.x - s);
        this.placeDiamond(r, s, c, l, o * i.escala, i.giro, i.alpha, Math.sin(i.ang) > 0)
      })
    }
    drawHelix(e, t) {
      let n = F(e, this.geo.frente, this.geo.radio, t),
        r = this.geo.screenAxis(),
        i = -r.ty,
        a = r.tx;
      this.diamonds.forEach((e, t) => {
        let o = n[t];
        if (!o || o.alpha <= 0) {
          this.hideDiamond(t);
          return
        }
        let s = this.geo.screenAt(o.d),
          c = L(o.ang),
          l = o.radio * s.scale,
          u = s.x + i * c.lado * l,
          d = s.y + a * c.lado * l + c.alto * l;
        this.placeDiamond(t, u, d, r.angle, s.scale * o.escala * (1 + .15 * c.profundidad), o.giro, o.alpha, c.delante)
      })
    }
    placeDiamond(e, t, n, r, i, a, o, c) {
      let l = this.diamonds[e],
        u = this.glints[e];
      if (!l || !u) return;
      let d = Math.abs(Math.cos(a)),
        f = z.largoRombo * i / 58.88;
      l.visible = !0, l.position.set(t, n), l.rotation = r, l.scale.set(f, f * Math.max(.3, d)), l.zIndex = c ? 2 : -2, l.tint = g(R.shade, 16777215, s((c ? .55 : .1) + .5 * d)), l.alpha = o;
      let p = d ** 14 * (c ? 1 : .45) * o;
      u.visible = p > .02, u.visible && (u.position.set(t - Math.cos(r) * 2 * i, n - 1.5 * i), u.rotation = r + Math.PI / 4, u.scale.set(.22 * i), u.alpha = p, u.zIndex = c ? 3 : -1)
    }
    hideDiamond(e) {
      let t = this.diamonds[e],
        n = this.glints[e];
      t && (t.visible = !1), n && (n.visible = !1)
    }
    drawImpact() {
      let e = this.impact;
      if (!e) return !0;
      let n = this.t - e.t,
        r = s(n / z.golpe),
        i = r >= 1;
      if (this.hitGlow.visible = !i, this.hitRing.visible = !i, i) return !0;
      let a = t(e.at.x, e.at.z, this.ctx.fx.camX),
        c = a.sx,
        l = a.sy - e.altura * a.scale,
        u = n < .06 ? o(n / .06) : 1;
      this.hitGlow.position.set(c, l), this.hitGlow.scale.set(z.radioGolpe * 1.1 * a.scale * u * (1 - .4 * r) / 64), this.hitGlow.alpha = .85 * (1 - r * r);
      let d = z.radioGolpe * o(r) * a.scale;
      return this.hitRing.position.set(c, l), this.hitRing.scale.set(d * 2 / 55.04, d * 2 * .7 / 55.04), this.hitRing.alpha = .9 * (1 - r), !1
    }
    emitCharge(e, t) {
      let n = d(),
        r = t.scale;
      for (this.acc.charge += e * B.charge; this.acc.charge >= 1;) {
        --this.acc.charge;
        let e = Math.random() * Math.PI * 2,
          i = (22 + Math.random() * 18) * r,
          a = .18 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i / a,
          life: a,
          scaleFrom: .16 * r,
          scaleTo: .05 * r,
          alphaFrom: .95,
          alphaTo: .3,
          tint: m(R.glints),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: r
        })
      }
    }
    emitBeam(e, t, n) {
      let i = d();
      this.acc.beam += e * B.beam;
      let a = Math.hypot(n.x - t.x, n.y - t.y) || 1,
        o = -(n.y - t.y) / a,
        s = (n.x - t.x) / a;
      for (; this.acc.beam >= 1;) {
        --this.acc.beam;
        let e = Math.random(),
          a = r(t.scale, n.scale, e),
          c = (Math.random() - .5) * 2 * this.geo.radio * 1.3 * a;
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: r(t.x, n.x, e) + o * c,
          y: r(t.y, n.y, e) + s * c,
          vx: o * c * 3,
          vy: s * c * 3,
          drag: 3,
          life: .2 + Math.random() * .18,
          scaleFrom: (.1 + Math.random() * .08) * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(R.glints),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: a
        })
      }
    }
    burstOn(e) {
      let t = d(),
        n = D(),
        r = e.depthScale,
        i = e.bodyScreenPoint,
        a = this.geo.screenAxis();
      this.ctx.fx.particles.burst(12, () => {
        let e = Math.atan2(-a.ty, -a.tx) * .4 + -Math.PI / 2 * .6 + (Math.random() - .5) * 2.8,
          t = (120 + Math.random() * 180) * r,
          o = (.12 + Math.random() * .12) * r;
        return {
          texture: n,
          x: i.x + (Math.random() - .5) * 8 * r,
          y: i.y + (Math.random() - .5) * 8 * r,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 480 * r,
          drag: .9,
          life: .45 + Math.random() * .3,
          scaleFrom: o,
          scaleTo: o * .6,
          alphaFrom: 1,
          alphaTo: .1,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 18,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(14, () => {
        let e = Math.random() * Math.PI * 2,
          n = (90 + Math.random() * 160) * r;
        return {
          texture: t.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          drag: 4,
          life: .22 + Math.random() * .14,
          scaleFrom: .3 * r,
          scaleTo: .06 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: m(R.glints),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: r
        }
      })
    }
    fizzle() {
      y(this.ctx, this.geo.screenAt(0), R.glints)
    }
  };

// How the beam looks and behaves: the shader of the beam and the profile of the rule (see beam-profiles.js).
// The profile may have alSoltar({ ctx, caster }), called when the beam is released.
var LOOK = {
  shader: k,
  profile: E
};

function H(e, t, n, r, a, profile = E) {
  let o = new w(e, t, n, r, profile);
  return a?.(o), i(e).add(o), !0
}

function createFlashBeam(reglas, look = LOOK) {
  return {
    ...reglas,
    cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new V(e, t, look)), look.profile),
    bot: {
      wants: (e, {
        d: t
      }) => t <= u(e) * .9
    },
    indicator: p(10)
  }
}
var U = createFlashBeam(e);
export {
  createFlashBeam,
  k as flashBeamShader,
  E as flashBeamProfile,
  U as
  default
};
