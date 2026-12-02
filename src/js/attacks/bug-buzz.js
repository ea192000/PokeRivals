import {
  ja as e
} from "/js/rules/regions.js";
import {
  l as t,
  o as n,
  vt as r
} from "/js/game/curves.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  l as a
} from "/js/game/indicator-shapes.js";
import {
  n as o
} from "/js/game/visual-random.js";
import {
  t as s
} from "/js/engine/tinted-sprite.js";
import {
  i as c,
  n as l
} from "/js/effects/bug-buzz-shared.js";
import {
  a as u,
  n as d,
  t as f
} from "/js/effects/bug-buzz-shapes.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  t as v
} from "/js/effects/wave-wall-shared.js";
import {
  n as y,
  t as b
} from "/js/rules/voice-rule.js";
var x = `
${m}
const vec3 DEEP = vec3(0.16, 0.42, 0.05);
const vec3 LIME = vec3(0.62, 0.95, 0.14);
const vec3 YEL = vec3(0.86, 1.0, 0.36);
const vec3 CORE = vec3(0.97, 1.0, 0.84);
`,
  S = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
${p}
${x}

void main() {
  vec2 q = vUV;
  float n = fbm(vec2(q.x * 2.6 + uSeed, q.y * 2.6 - uTime * 2.2));
  // distancia al centro del casquete (un poco más ancha que alta), deformada por ruido
  float r = length(q * vec2(0.94, 1.0)) + (n - 0.5) * 0.26;
  // el borde se disuelve, nunca una línea
  float body = 1.0 - smoothstep(0.78, 1.0, r);
  // aro de compresión: lo más denso de la onda, cerca del borde
  float rim = exp(-pow((r - 0.76) / 0.09, 2.0));
  // ondas finas que corren hacia afuera dentro del casquete: el aire vibrando
  float ph = r * 15.0 - uTime * 30.0 + n * 2.6;
  float ripple = pow(0.5 + 0.5 * sin(ph), 5.0) * smoothstep(0.1, 0.6, r);
  // refracción: una franja clara y una oscura pegadas, cortadas en vetas que corren
  float streak = noise(vec2(q.x * 2.4 + uSeed * 1.3, q.y * 9.0 - uTime * 9.0));
  float bright = exp(-pow((r - 0.7) / 0.06, 2.0)) * smoothstep(0.35, 0.75, streak);
  float dark = exp(-pow((r - 0.9) / 0.05, 2.0)) * smoothstep(0.3, 0.7, 1.0 - streak);
  // jirones a lo largo del frente
  float broken = 0.5 + 0.5 * fbm(vec2(atan(q.y, q.x) * 2.2 + uSeed, r * 2.0 - uTime * 3.4));
  // los costados del cono se apagan un poco: de costado no queda una cortina larga hacia la cámara
  float k = uForce * uAlpha * (1.0 - 0.45 * smoothstep(0.35, 0.95, abs(q.x)));
  float dens = (0.035 + 0.42 * rim + 0.24 * ripple) * broken * body;
  float a = clamp(dens * k, 0.0, 0.6);
  vec3 col = mix(DEEP, LIME, smoothstep(0.04, 0.3, dens));
  col = mix(col, YEL, smoothstep(0.3, 0.55, dens + uLead * 0.06) * 0.7);
  // luz que se suma (alfa 0): la cresta del aro y la franja clara
  float add = (pow(rim, 4.0) * 0.3 * broken + bright * 0.4) * body * k * (0.6 + 0.4 * uLead);
  // sombra fina de la refracción: cubre sin color
  float shade = dark * 0.2 * body * k;
  vec3 outc = (col * a + CORE * add) * (1.0 - shade);
  finalColor = vec4(outc, clamp(a + shade, 0.0, 1.0)) * uColor;
}
`,
  C = class extends g {
    constructor(e = Math.random() * 50) {
      super(S, `bug-buzz-wall`, e)
    }
  },
  w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
${h}
uniform vec4 uFronts;    // radio de cada frente (mundo); < 0: apagado
uniform vec4 uForce;     // cuánto se ve cada frente
uniform float uStain;    // 0..1 la arena que vibró

${x}

void main() {${v}
  // aviso: el cono tiembla (ondas finas y rápidas que salen) y late al ritmo del zumbido
  float buzz = 0.5 + 0.5 * sin(uTime * 60.0);
  float fine = pow(0.5 + 0.5 * sin(d * 0.55 - uTime * 38.0 + nz * 3.0), 3.0);
  float warn = uCharge * (0.1 + 0.1 * buzz + 0.28 * fine * (0.45 + 0.55 * k));

  // frentes: bandas rotas en jirones con una estela que vibra detrás
  float wave = 0.0;
  float core = 0.0;
  for (int i = 0; i < 4; i++) {
    float f = uFronts[i];
    float s = uForce[i];
    if (f < 0.0 || s <= 0.0) continue;
    float shimmer = 0.35 + 0.65 * fbm(vec2(ang * 5.0 + uSeed + float(i) * 2.3, d * 0.05 - uTime * 6.0));
    float w = 5.0 + f * 0.05;
    float x = (d - f + (shimmer - 0.5) * 6.0) / w;
    float band = exp(-x * x);
    float trail = x < 0.0 ? exp(x * 0.5) * 0.35 * (0.5 + 0.5 * sin(x * 3.0 + uTime * 30.0)) : 0.0;
    wave += s * (band * 0.75 + trail) * shimmer;
    core += s * pow(band, 3.0) * smoothstep(0.5, 0.9, shimmer);
  }

  // la arena que vibró: ondulitas concéntricas finas, más marcadas cerca del lanzador
  float ridges = pow(0.5 + 0.5 * sin(d * 0.9 + nz * 4.0), 6.0) * uStain * (0.35 + 0.65 * (1.0 - k));

  float I = (warn + wave * 0.9) * mask * uAlpha;
  float W = core * 0.55 * mask * uAlpha;
  float S = ridges * 0.26 * mask * uAlpha;
  vec3 col = mix(LIME, YEL, clamp(wave * 0.8, 0.0, 1.0)) * I * 0.9 + CORE * W + vec3(0.33, 0.24, 0.1) * S;
  finalColor = vec4(col, clamp(I * 0.78 + S, 0.0, 0.85)) * uColor;
}
`;

function T(e) {
  return e * 1.18 + 10
}
var E = class extends _ {
    constructor(e = Math.random() * 50) {
      super(w, `bug-buzz-floor`, e, {
        uFronts: {
          value: new Float32Array([-1, -1, -1, -1]),
          type: `vec4<f32>`
        },
        uForce: {
          value: new Float32Array([0, 0, 0, 0]),
          type: `vec4<f32>`
        },
        uStain: {
          value: 0,
          type: `f32`
        }
      })
    }
    draw(e) {
      if (!this.placeCone(e, T(e.radio))) return;
      let t = this.u;
      t.uFronts.set(e.fronts), t.uForce.set(e.force), t.uStain = e.stain
    }
  },
  D = {
    specks: [10350628, 13172570, 7328026, 15138714],
    halo: 9429790,
    core: 16056274,
    casterTint: 15400908,
    hitTint: 14221178,
    exposure: 15269808,
    dust: [13215082, 11766866, 14467210]
  },
  O = {
    stainFrom: .45,
    stainFade: .85,
    pulseEvery: .07,
    hazeMouth: 10,
    hazeFront: .45
  },
  k = {
    wings: 70,
    dust: 90
  },
  A = class {
    ctx;
    regla;
    caster;
    floor = new E;
    walls;
    halo;
    core;
    acc = {
      wings: 0,
      dust: 0,
      pulse: 0
    };
    soltarOyente;
    soltado = !1;
    pecho = 18;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.walls = f.ondas.map(() => new C);
      let n = i();
      this.halo = s(n.glow, D.halo, `normal`), this.core = s(n.disc, D.core, `add`), this.halo.visible = !1, this.core.visible = !1, e.fx.floor.addChild(this.floor.mesh);
      for (let t of [...this.walls].reverse()) e.fx.world.addChildAt(t.mesh, 0);
      e.fx.world.addChild(this.halo, this.core), this.locatePecho(), this.caster.flashTint(D.casterTint, l.carga), this.soltarOyente = r(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `onda` ? this.flash() : e.nombre === `golpe` && e.a ? this.rattle(e.a) : e.nombre === `ahogo` && this.fizzle())
      })
    }
    update(e) {
      let r = this.regla;
      if (r.liberado && !this.soltado && (this.soltado = !0, this.caster.setSquash(1)), r.fase === `fin`) return !0;
      if (r.fase === `carga`) {
        let i = t(r.t, 0, l.carga);
        return this.vibrate(.4 + .6 * n(i), r.t), this.drawFloor({
          charge: n(Math.min(1, i * 1.5)),
          fronts: j(),
          stain: 0
        }, r.t), this.drawChest(.35 + .65 * i, .25 * i, r.t), this.emitWings(e, .5 + .5 * i), this.emitPulses(e, i), !1
      }
      let i = r.t - l.carga;
      r.liberado || this.vibrate(1 - .6 * t(i, 0, l.expansion + l.recupera), r.t);
      let a = d(i, this.regla.radio);
      return this.drawWave(i, a), this.emitDust(e, a), r.liberado || this.emitWings(e, .6), !1
    }
    destroy() {
      this.soltarOyente(), this.soltado || this.caster.setSquash(1), this.regla.cortado && this.caster.flashTint(D.casterTint, 0), this.ctx.fx.heat.set(this, null), this.floor.destroy();
      for (let e of this.walls) e.destroy();
      this.halo.destroy(), this.core.destroy()
    }
    flash() {
      this.ctx.fx.flash(D.exposure, .08, .16), this.ctx.fx.shake(3.5, .22), this.burstAtChest()
    }
    drawWave(e, n) {
      let r = Math.min(1, e / .2) * (1 - t(e, O.stainFrom, O.stainFrom + O.stainFade));
      this.drawFloor({
        charge: Math.max(0, 1 - e / .08),
        fronts: n,
        stain: r
      }, this.regla.t), n.forEach((e, t) => {
        this.walls[t]?.draw({
          origen: this.regla.origen,
          dir: this.regla.dir,
          frente: e.radio,
          arco: l.arco,
          pecho: this.pecho,
          camX: this.ctx.fx.camX,
          time: this.regla.t + t * .37,
          force: e.fuerza,
          lead: t === 0,
          alpha: 1
        })
      });
      let i = Math.exp(-Math.max(0, e) / .14);
      this.drawChest(i, i, this.regla.t), this.publishHaze(n[0])
    }
    drawFloor(e, t) {
      let n = e.fronts.map(e => e.radio),
        r = e.fronts.map(e => e.fuerza);
      this.floor.draw({
        origen: this.regla.origen,
        dir: this.regla.dir,
        arco: l.arco,
        radio: this.regla.radio,
        camX: this.ctx.fx.camX,
        time: t,
        charge: e.charge,
        fronts: [n[0] ?? -1, n[1] ?? -1, n[2] ?? -1, n[3] ?? -1],
        force: [r[0] ?? 0, r[1] ?? 0, r[2] ?? 0, r[3] ?? 0],
        stain: e.stain,
        alpha: 1
      })
    }
    drawChest(e, t, n) {
      let r = this.chest(),
        i = e + t > .01;
      if (this.halo.visible = i, this.core.visible = i, !i) return;
      let a = 1 + .12 * Math.sin(n * Math.PI * 2 * f.zumbidoHz);
      this.halo.position.set(r.x, r.y), this.halo.scale.set(.5 * r.s * e * a), this.halo.alpha = Math.min(.55, .5 * e), this.core.position.set(r.x, r.y), this.core.scale.set(.1 * r.s * Math.max(t, .3 * e) * a), this.core.alpha = Math.min(1, .7 * t + .25 * e)
    }
    vibrate(e, t) {
      let n = u(t, e);
      this.caster.setSquash(n.y, n.x)
    }
    publishHaze(t) {
      if (!t || t.radio <= 0 || t.fuerza <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let n = this.chest(),
        r = this.regla.origen,
        i = this.regla.dir,
        a = e(r.x + i.x * t.radio, r.z + i.z * t.radio, this.ctx.fx.camX),
        o = this.halo,
        s = o.parent ? o.parent.toGlobal({
          x: n.x,
          y: n.y
        }) : {
          x: n.x,
          y: n.y
        },
        c = o.parent ? o.parent.toGlobal({
          x: a.sx,
          y: a.sy - this.pecho * a.scale
        }) : {
          x: a.sx,
          y: a.sy
        },
        u = o.parent ? o.parent.toGlobal({
          x: 0,
          y: 0
        }) : {
          x: 0,
          y: 0
        },
        d = o.parent ? o.parent.toGlobal({
          x: 100,
          y: 0
        }) : {
          x: 100,
          y: 0
        },
        f = Math.hypot(d.x - u.x, d.y - u.y) / 100 || 1,
        p = t.radio * Math.sin(l.arco / 2) * O.hazeFront * a.scale;
      this.ctx.fx.heat.set(this, {
        ax: s.x,
        ay: s.y,
        bx: c.x,
        by: c.y,
        ra: O.hazeMouth * n.s * f,
        rb: Math.max(8, p) * f,
        strength: t.fuerza
      })
    }
    chest() {
      let e = this.caster.bodyScreenPoint;
      return {
        x: e.x,
        y: e.y,
        s: this.caster.depthScale
      }
    }
    locatePecho() {
      let e = this.caster.depthScale || 1,
        t = (this.caster.feetScreenPoint.y - this.caster.bodyScreenPoint.y) / e;
      this.pecho = Math.max(8, Math.min(40, t))
    }
    emitWings(e, t) {
      let n = i(),
        r = this.chest();
      for (this.acc.wings += e * k.wings * t; this.acc.wings >= 1;) {
        --this.acc.wings;
        let e = ((Math.random() < .5 ? -1 : 1) < 0 ? Math.PI : 0) + (Math.random() - .5) * 1.6,
          t = (10 + Math.random() * 10) * r.s,
          i = (60 + Math.random() * 80) * r.s;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .7 - 4 * r.s,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .7,
          drag: 4,
          life: .1 + Math.random() * .08,
          scaleFrom: .16 * r.s,
          scaleTo: .04 * r.s,
          alphaFrom: .85,
          alphaTo: 0,
          tint: o(D.specks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: r.s
        })
      }
    }
    emitPulses(e, t) {
      let n = i(),
        r = this.chest();
      for (this.acc.pulse += e; this.acc.pulse >= O.pulseEvery;) this.acc.pulse -= O.pulseEvery, this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: r.x,
        y: r.y,
        life: .16,
        scaleFrom: .08 * r.s,
        scaleTo: (.3 + .2 * t) * r.s,
        alphaFrom: .35 + .35 * t,
        alphaTo: 0,
        tint: D.halo,
        blend: `normal`,
        depthScale: r.s
      })
    }
    burstAtChest() {
      let t = i(),
        n = this.chest();
      this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: n.x,
        y: n.y,
        life: .22,
        scaleFrom: .15 * n.s,
        scaleTo: .8 * n.s,
        alphaFrom: .8,
        alphaTo: 0,
        tint: D.specks[1],
        blend: `normal`,
        depthScale: n.s
      });
      let r = this.regla.origen,
        a = e(r.x, r.z, this.ctx.fx.camX),
        s = e(r.x + this.regla.dir.x * 10, r.z + this.regla.dir.z * 10, this.ctx.fx.camX),
        c = {
          x: (s.sx - a.sx) / 10,
          y: (s.sy - a.sy) / 10
        },
        u = Math.hypot(c.x, c.y) || 1,
        d = {
          x: c.x / u,
          y: c.y / u
        };
      this.ctx.fx.particles.burst(26, () => {
        let e = (Math.random() - .5) * l.arco,
          r = (160 + Math.random() * 260) * n.s,
          i = (d.x * Math.cos(e) - d.y * Math.sin(e)) * r,
          a = (d.y * Math.cos(e) + d.x * Math.sin(e)) * r * .75 - Math.random() * 60 * n.s;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: i,
          vy: a,
          drag: 3.4,
          life: .25 + Math.random() * .2,
          scaleFrom: .28 * n.s,
          scaleTo: .04 * n.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(D.specks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n.s
        }
      })
    }
    emitDust(t, n) {
      let r = i(),
        a = this.regla.origen,
        s = this.regla.dir;
      for (let i of n)
        if (!(i.radio <= 0 || i.fuerza <= .05))
          for (this.acc.dust += t * k.dust * i.fuerza; this.acc.dust >= 1;) {
            --this.acc.dust;
            let t = Math.atan2(s.z, s.x) + (Math.random() - .5) * l.arco * .95,
              n = i.radio - Math.random() * 8,
              c = e(a.x + Math.cos(t) * n, a.z + Math.sin(t) * n, this.ctx.fx.camX),
              u = c.scale;
            Math.random() < .7 ? this.ctx.fx.particles.spawn({
              texture: r.disc,
              x: c.sx,
              y: c.sy,
              vx: (Math.random() - .5) * 30 * u,
              vy: -(40 + Math.random() * 70) * u,
              gravity: 320 * u,
              life: .28 + Math.random() * .2,
              scaleFrom: .035 * u,
              scaleTo: .025 * u,
              alphaFrom: .9,
              alphaTo: 0,
              tint: o(D.dust),
              blend: `normal`,
              depthScale: u
            }) : this.ctx.fx.smoke.spawn({
              texture: r.puff,
              x: c.sx,
              y: c.sy - 3 * u,
              vx: Math.cos(t) * 30 * u,
              vy: -8 * u,
              drag: 1.5,
              life: .5 + Math.random() * .3,
              scaleFrom: .12 * u,
              scaleTo: .3 * u,
              alphaFrom: .32,
              alphaTo: 0,
              rotation: Math.random() * 6,
              tint: o(D.dust),
              blend: `normal`,
              depthScale: u
            })
          }
    }
    rattle(e) {
      e.reproject();
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = i();
      e.flashTint(D.hitTint, .2), this.ctx.fx.shake(4, .16);
      for (let e = 0; e < 3; e++) this.ctx.fx.particles.spawn({
        texture: r.ring,
        x: t.x,
        y: t.y,
        life: .2 + e * .07,
        scaleFrom: .1 * n,
        scaleTo: (.45 + e * .15) * n,
        alphaFrom: .75 - e * .15,
        alphaTo: 0,
        tint: D.specks[e % D.specks.length] ?? D.halo,
        blend: `normal`,
        depthScale: n
      });
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .26,
        scaleFrom: .2 * n,
        scaleTo: .45 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: D.halo,
        blend: `normal`,
        depthScale: n
      }), this.ctx.fx.particles.burst(16, () => {
        let e = Math.random() * Math.PI * 2,
          i = (80 + Math.random() * 150) * n;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .8 - 20 * n,
          drag: 3.5,
          life: .2 + Math.random() * .2,
          scaleFrom: .18 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(D.specks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: n
        }
      })
    }
    fizzle() {
      let e = i(),
        t = this.chest();
      this.ctx.fx.particles.burst(12, () => {
        let n = Math.random() * Math.PI * 2,
          r = (30 + Math.random() * 50) * t.s;
        return {
          texture: e.disc,
          x: t.x,
          y: t.y,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r,
          gravity: 90 * t.s,
          drag: 2,
          life: .35,
          scaleFrom: .05 * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: o(D.specks),
          blend: `normal`,
          depthScale: t.s
        }
      })
    }
  };

function j() {
  return f.ondas.map(() => ({
    radio: -1,
    fuerza: 0
  }))
}
var M = {
  ...y,
  cast: (e, t, n, r) => b(e, t, n, r, t => e.fx.add(new A(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 118, {
        gap: 0,
        fill: .2,
        sector: l.arco / 2
      })
    },
    wouldHit: e => a(e, l.contacto).some(t => c(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 118))
  }
};
export {
  M as
  default
};
