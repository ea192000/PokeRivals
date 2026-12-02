import {
  Fr as e,
  Ir as t,
  ja as n,
  jr as r
} from "/js/rules/regions.js";
import {
  l as i,
  o as a,
  t as o,
  vt as s
} from "/js/game/curves.js";
import {
  s as c
} from "/js/engine/filter.js";
import {
  t as l
} from "/js/game/textures.js";
import {
  l as u
} from "/js/game/indicator-shapes.js";
import {
  _ as d
} from "/js/rules/rules.js";
import {
  n as f
} from "/js/game/visual-random.js";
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
  r as b,
  t as x
} from "/js/effects/launch-flight.js";
var S = `
${m}
// Rugido: rojo sangre, rojo, rojo anaranjado, blanco caliente
const vec3 R_DEEP = vec3(0.34, 0.02, 0.03);
const vec3 R_RED = vec3(0.92, 0.10, 0.09);
const vec3 R_ORANGE = vec3(1.00, 0.36, 0.20);
const vec3 R_HOT = vec3(1.00, 0.86, 0.74);
// Remolino: gris azulado, blanco aire, crema
const vec3 W_SHADE = vec3(0.58, 0.64, 0.72);
const vec3 W_PALE = vec3(0.86, 0.90, 0.95);
const vec3 W_WHITE = vec3(1.00, 1.00, 1.00);
const vec3 W_CREAM = vec3(0.98, 0.95, 0.88);
`,
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
${p}
uniform float uMode;

${S}

void main() {
  vec2 q = vUV;
  float n = fbm(vec2(q.x * 2.4 + uSeed, q.y * 2.4 - uTime * 2.0));
  float r = length(q * vec2(0.92, 1.0)) + (n - 0.5) * 0.26;
  float body = 1.0 - smoothstep(0.74, 1.0, r);
  float broken = 0.5 + 0.5 * fbm(vec2(atan(q.y, q.x) * 2.1 + uSeed, r * 2.0 - uTime * 3.2));
  // los costados del cono se apagan un poco (de costado no queda una cortina larga hacia la cámara)
  float k = uForce * uAlpha * (1.0 - 0.42 * smoothstep(0.38, 0.95, abs(q.x)));
  vec3 col;
  float a;
  vec3 add;
  if (uMode < 0.5) {
    // RUGIDO: cáscara gruesa de aire comprimido; las ondas corren hacia afuera adentro
    float rim = exp(-pow((r - 0.72) / 0.09, 2.0));
    float ph = r * 14.0 - uTime * 34.0 + n * 3.0;
    float ripple = pow(0.5 + 0.5 * sin(ph), 5.0) * smoothstep(0.1, 0.6, r);
    float b2 = 0.6 + 0.4 * broken;
    float dens = (0.02 + 0.8 * rim + 0.35 * ripple) * b2 * body;
    a = clamp(dens * k, 0.0, 0.85);
    col = mix(R_DEEP, R_RED, smoothstep(0.02, 0.22, dens));
    col = mix(col, R_ORANGE, smoothstep(0.3, 0.6, dens + uLead * 0.1) * 0.85);
    add = R_HOT * (pow(rim, 2.0) * 0.75 * b2 + ripple * 0.15) * body * k * (0.55 + 0.45 * uLead);
  } else {
    // REMOLINO: cortina de viento; vetas que giran sobre un dominio deformado
    vec2 w = q + 0.28 * vec2(fbm(q * 2.0 + vec2(uTime * 1.6, uSeed)), fbm(q * 2.0 + vec2(uSeed + 4.0, -uTime * 1.4)));
    float rw = length(w);
    float ang = atan(w.y, w.x);
    float streak = smoothstep(0.52, 0.9, noise(vec2(ang * 5.0 + rw * 4.0 - uTime * 9.0 + uSeed, rw * 13.0)));
    float sheet = exp(-pow((r - 0.68) / 0.2, 2.0));
    float dens = (0.05 + 0.32 * sheet + 0.55 * streak * smoothstep(0.15, 0.75, r)) * broken * body;
    a = clamp(dens * k, 0.0, 0.62);
    col = mix(W_SHADE, W_PALE, smoothstep(0.05, 0.3, dens));
    col = mix(col, W_CREAM, 0.25 * uLead);
    add = W_WHITE * (streak * 0.35 * sheet + pow(sheet, 4.0) * 0.12) * body * k;
  }
  finalColor = vec4(col * a + add, a) * uColor;
}
`,
  w = class extends g {
    constructor(e, t = Math.random() * 50) {
      super(C, `roar-wall`, t, {
        uMode: {
          value: e,
          type: `f32`
        }
      }, e === 0 ? .85 : .72)
    }
  },
  T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
${h}
uniform float uFront;    // radio del frente (mundo); < 0 apagado
uniform float uForce;    // cuánto se ve el frente
uniform float uSwept;    // 0..1 la arena barrida (queda y se borra)
uniform float uMode;

${S}

void main() {${v}  // coordenadas a lo largo (radio) y a lo ancho (ángulo) del cono
  float along = d;
  float across = ang / max(uArco * 0.5, 0.01);

  vec3 col;
  float I;
  float S;
  if (uMode < 0.5) {
    // RUGIDO: el cono late rojo en el aviso; el frente es una banda gruesa que arrastra arena
    float beat = 0.5 + 0.5 * sin(uTime * 26.0);
    float fine = pow(0.5 + 0.5 * sin(d * 0.42 - uTime * 30.0 + nz * 3.0), 3.0);
    float warn = uCharge * (0.12 + 0.1 * beat + 0.3 * fine * (0.4 + 0.6 * k));
    float wave = 0.0;
    float core = 0.0;
    if (uFront > 0.0 && uForce > 0.0) {
      float shim = 0.4 + 0.6 * fbm(vec2(ang * 4.0 + uSeed, d * 0.05 - uTime * 6.0));
      float x = (d - uFront + (shim - 0.5) * 7.0) / (7.0 + uFront * 0.06);
      float band = exp(-x * x);
      float trail = x < 0.0 ? exp(x * 0.45) * 0.4 * (0.6 + 0.4 * sin(x * 2.4 + uTime * 26.0)) : 0.0;
      wave = uForce * (band * 0.8 + trail) * shim;
      core = uForce * pow(band, 3.0) * smoothstep(0.45, 0.9, shim);
    }
    // la arena barrida: surcos que salen del lanzador hacia afuera
    float furrows = pow(0.5 + 0.5 * sin(across * 9.0 + nz * 5.0), 5.0) * smoothstep(0.1, 0.6, k);
    S = (furrows * 0.6 + 0.25) * uSwept * (0.4 + 0.6 * k);
    I = (warn + wave * 0.95) * mask * uAlpha;
    float W = core * 0.6 * mask * uAlpha;
    col = mix(R_RED, R_ORANGE, clamp(wave * 0.7, 0.0, 1.0)) * I * 0.9 + R_HOT * W;
    col += vec3(0.30, 0.20, 0.10) * S * 0.3 * mask * uAlpha;
  } else {
    // REMOLINO: vetas de viento que corren a lo largo del cono y remolinos que giran
    vec2 w = wp * 0.05 + 0.4 * vec2(fbm(wp * 0.03 + uTime * 0.8 + uSeed), fbm(wp * 0.03 - uTime * 0.7 + uSeed + 3.0));
    float flow = smoothstep(0.55, 0.92, noise(vec2(across * 4.0 + w.x * 2.0, along * 0.05 - uTime * 7.0 + w.y * 3.0)));
    float eddy = pow(0.5 + 0.5 * sin(length(fract(w * 0.7) - 0.5) * 18.0 - uTime * 10.0), 6.0) * 0.6;
    float warn = uCharge * (0.08 + 0.32 * flow * (0.3 + 0.7 * k));
    float wave = 0.0;
    if (uFront > 0.0 && uForce > 0.0) {
      float x = (d - uFront) / (9.0 + uFront * 0.08);
      float band = exp(-x * x);
      float behind = x < 0.0 ? exp(x * 0.35) : 0.0;
      wave = uForce * (band * 0.55 + behind * (0.25 + 0.75 * flow + eddy * 0.5));
    }
    S = (flow * 0.6 + eddy * 0.3) * uSwept * (0.3 + 0.7 * k);
    I = (warn + wave) * mask * uAlpha;
    col = mix(W_SHADE, W_PALE, clamp(flow + wave * 0.4, 0.0, 1.0)) * I * 0.85 + W_WHITE * flow * wave * 0.35 * mask * uAlpha;
    col += W_PALE * S * 0.25 * mask * uAlpha;
  }
  finalColor = vec4(col, clamp(I * 0.75 + S * 0.22 * mask * uAlpha, 0.0, 0.82)) * uColor;
}
`;

function E(e) {
  return e * 1.2 + 12
}
var D = class extends _ {
    constructor(e, t = Math.random() * 50) {
      super(T, `roar-floor`, t, {
        uFront: {
          value: -1,
          type: `f32`
        },
        uForce: {
          value: 0,
          type: `f32`
        },
        uSwept: {
          value: 0,
          type: `f32`
        },
        uMode: {
          value: e,
          type: `f32`
        }
      })
    }
    draw(e) {
      if (!this.placeCone(e, E(e.radio))) return;
      let t = this.u;
      t.uFront = e.front, t.uForce = e.force, t.uSwept = e.swept
    }
  },
  O = {
    0: {
      motas: [16726570, 16738874, 14161944, 16758170],
      halo: 16722462,
      core: 16769748,
      tinte: 16761008,
      destello: 16734784
    },
    1: {
      motas: [16777215, 15134198, 13226975, 16774882],
      halo: 14674164,
      core: 16777215,
      tinte: 15660287,
      destello: 15922943
    }
  },
  k = [13215082, 11766866, 14467210],
  A = {
    ondas: [0, .05, .1, .15, .2],
    fuerzas: [1, .8, .62, .46, .32],
    apaga: .16,
    barridoDesde: .35,
    barridoBorra: .8,
    infla: .1,
    bate: .07,
    hazeBoca: 12,
    hazeFrente: .5
  },
  j = {
    aspira: 70,
    remolino: 60,
    polvo: 110,
    rastro: 60
  },
  M = class {
    ctx;
    caster;
    regla;
    modo;
    pal;
    origen;
    dir;
    floor;
    walls;
    halo;
    core;
    cerrados = new Set;
    acc = {
      aspira: 0,
      remolino: 0,
      polvo: 0,
      rastro: 0
    };
    soltarOyente;
    soltado = !1;
    pecho = 18;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.modo = +(t.move.id === `whirlwind`), this.pal = O[this.modo], this.origen = t.origen, this.dir = t.dir, this.floor = new D(this.modo), this.walls = A.ondas.map(() => new w(this.modo));
      let n = l();
      this.halo = N(n.glow, this.pal.halo, `normal`), this.core = N(n.disc, this.pal.core, `add`), e.fx.floor.addChild(this.floor.mesh);
      for (let t of [...this.walls].reverse()) e.fx.world.addChildAt(t.mesh, 0);
      e.fx.world.addChild(this.halo, this.core), this.locatePecho(), this.caster.flashTint(this.pal.tinte, r.aviso), this.soltarOyente = s(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `sale` ? this.alSalir() : e.nombre === `cortado` ? this.alCortar() : e.nombre === `empuja` && e.a ? this.sacudon(e.a) : (e.nombre === `cae` || e.nombre === `cae-contra-pared`) && e.a && this.alCaer(e.a, e.nombre === `cae-contra-pared`))
      })
    }
    get t() {
      return this.regla.t
    }
    update(e) {
      let t = this.regla;
      return t.released && !this.soltado && this.soltarPose(), t.cortado || (t.e <= 0 ? this.drawAviso(e) : this.drawOnda(e), this.drawVuelos(e)), t.acabada
    }
    destroy() {
      this.soltarOyente(), this.soltado || this.soltarPose(), this.ctx.fx.heat.set(this, null), this.floor.destroy();
      for (let e of this.walls) e.destroy();
      this.halo.destroy(), this.core.destroy()
    }
    drawAviso(e) {
      let t = this.caster,
        n = i(this.t, 0, r.aviso),
        o = a(n);
      this.regla.e < 0 && (this.modo === 0 ? t.setSquash(1 + A.infla * o, 1 + A.infla * .7 * o) : t.setSquash(1 + A.bate * Math.sin(this.t * 48), 1 - A.bate * .6 * Math.sin(this.t * 48))), this.drawFloor(Math.min(1, n * 1.4), -1, 0, 0), this.drawMouth(.3 + .7 * n, .2 * n), this.modo === 0 ? this.emitAspira(e, n) : this.emitRemolinoAlPie(e, n)
    }
    alSalir() {
      this.caster.setSquash(this.modo === 0 ? .9 : 1, this.modo === 0 ? 1.12 : 1), this.ctx.fx.flash(this.pal.destello, this.modo === 0 ? .12 : .07, .14), this.ctx.fx.shake(this.modo === 0 ? 8 : 5, .3), this.burstAtMouth()
    }
    alCortar() {
      let e = l();
      if (this.caster.isAlive && !this.caster.isRetired) {
        let t = this.mouth();
        this.ctx.fx.particles.burst(12, () => {
          let n = Math.random() * Math.PI * 2,
            r = (30 + Math.random() * 60) * t.s;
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
            tint: f(this.pal.motas),
            blend: `normal`,
            depthScale: t.s
          }
        })
      }
      this.halo.visible = !1, this.core.visible = !1, this.floor.mesh.visible = !1
    }
    soltarPose() {
      this.soltado = !0;
      let e = this.caster;
      e.isAlive && !e.isRetired && (e.setSquash(1), e.flashTint(0, 0))
    }
    drawOnda(e) {
      let t = this.regla,
        n = t.e;
      if (!t.released) {
        let e = o(n / .12),
          t = this.caster;
        if (t.isAlive && !t.isRetired) {
          let n = this.modo === 0 ? .04 * Math.sin(this.t * 70) : .05 * Math.sin(this.t * 40);
          t.setSquash(1 + n + (this.modo === 0 ? -.1 * (1 - e) : 0), 1 - n * .7 + (this.modo === 0 ? .12 * (1 - e) : 0))
        }
      }
      let a = this.frentes(n),
        s = a[0] ?? {
          radio: -1,
          fuerza: 0
        },
        c = Math.min(1, n / .2) * (1 - i(n, A.barridoDesde, A.barridoDesde + A.barridoBorra));
      this.drawFloor(Math.max(0, 1 - n / .08), s.radio, s.fuerza, c), a.forEach((e, t) => {
        this.walls[t]?.draw({
          origen: this.origen,
          dir: this.dir,
          frente: e.radio,
          arco: r.arco,
          pecho: this.pecho,
          camX: this.ctx.fx.camX,
          time: this.t + t * .41,
          force: e.fuerza,
          lead: t === 0,
          alpha: 1
        })
      });
      let l = Math.exp(-Math.max(0, n) / .16);
      this.drawMouth(l, l), this.publishHaze(s), this.emitPolvo(e, a), this.modo === 1 && !t.released && this.emitRemolinoAlPie(e, .6)
    }
    frentes(e) {
      return A.ondas.map((n, i) => {
        let a = e - n;
        if (!(a > 0)) return {
          radio: -1,
          fuerza: 0
        };
        let s = a - r.expansion,
          c = (A.fuerzas[i] ?? 0) * (s <= 0 ? 1 : 1 - o(s / A.apaga));
        return c <= 0 ? {
          radio: -1,
          fuerza: 0
        } : {
          radio: t(a, this.regla.radio),
          fuerza: c
        }
      })
    }
    drawVuelos(e) {
      for (let t of this.regla.vuelos) {
        let n = t.actor;
        if (t.hecho) {
          if (this.cerrados.has(t)) continue;
          this.cerrados.add(t), y(n)
        } else b(t), t.enElAire && this.emitRastro(n, e)
      }
    }
    drawFloor(e, t, n, i) {
      this.floor.draw({
        origen: this.origen,
        dir: this.dir,
        arco: r.arco,
        radio: this.regla.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        charge: e,
        front: t,
        force: n,
        swept: i,
        alpha: 1
      })
    }
    drawMouth(e, t) {
      let n = this.mouth(),
        r = e + t > .01 && this.caster.isAlive;
      if (this.halo.visible = r, this.core.visible = r, !r) return;
      let i = 1 + .1 * Math.sin(this.t * 40);
      this.halo.position.set(n.x, n.y), this.halo.scale.set((this.modo === 0 ? .6 : .5) * n.s * e * i), this.halo.alpha = Math.min(.6, .55 * e), this.core.position.set(n.x, n.y), this.core.scale.set(.12 * n.s * Math.max(t, .3 * e) * i), this.core.alpha = Math.min(1, .7 * t + .25 * e)
    }
    publishHaze(e) {
      if (e.radio <= 0 || e.fuerza <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let t = this.mouth(),
        i = n(this.origen.x + this.dir.x * e.radio, this.origen.z + this.dir.z * e.radio, this.ctx.fx.camX),
        a = this.halo,
        o = (e, t) => a.parent ? a.parent.toGlobal({
          x: e,
          y: t
        }) : {
          x: e,
          y: t
        },
        s = o(t.x, t.y),
        c = o(i.sx, i.sy - this.pecho * i.scale),
        l = o(0, 0),
        u = o(100, 0),
        d = Math.hypot(u.x - l.x, u.y - l.y) / 100 || 1,
        f = e.radio * Math.sin(r.arco / 2) * A.hazeFrente * i.scale;
      this.ctx.fx.heat.set(this, {
        ax: s.x,
        ay: s.y,
        bx: c.x,
        by: c.y,
        ra: A.hazeBoca * t.s * d,
        rb: Math.max(8, f) * d,
        strength: e.fuerza * (this.modo === 0 ? 1 : .6)
      })
    }
    mouth() {
      let e = this.caster.bodyScreenPoint,
        t = this.caster.depthScale,
        n = this.screenDir();
      return {
        x: e.x + n.x * 8 * t,
        y: e.y + n.y * 5 * t - 3 * t,
        s: t
      }
    }
    screenDir() {
      let e = this.ctx.fx.camX,
        t = n(this.origen.x, this.origen.z, e),
        r = n(this.origen.x + this.dir.x * 10, this.origen.z + this.dir.z * 10, e),
        i = Math.hypot(r.sx - t.sx, r.sy - t.sy) || 1;
      return {
        x: (r.sx - t.sx) / i,
        y: (r.sy - t.sy) / i
      }
    }
    locatePecho() {
      let e = this.caster.depthScale || 1,
        t = (this.caster.feetScreenPoint.y - this.caster.bodyScreenPoint.y) / e;
      this.pecho = Math.max(8, Math.min(40, t))
    }
    emitAspira(e, t) {
      let n = l(),
        i = this.mouth(),
        a = this.screenDir();
      for (this.acc.aspira += e * j.aspira * (.4 + .6 * t); this.acc.aspira >= 1;) {
        --this.acc.aspira;
        let e = Math.atan2(a.y, a.x) + (Math.random() - .5) * r.arco,
          t = (34 + Math.random() * 30) * i.s,
          o = .16 + Math.random() * .08,
          s = i.x + Math.cos(e) * t,
          c = i.y + Math.sin(e) * t * .7;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: s,
          y: c,
          vx: (i.x - s) / o,
          vy: (i.y - c) / o,
          life: o,
          scaleFrom: .2 * i.s,
          scaleTo: .05 * i.s,
          alphaFrom: .2,
          alphaTo: .9,
          tint: f(this.pal.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i.s
        })
      }
    }
    emitRemolinoAlPie(e, t) {
      let n = l(),
        r = this.caster.feetScreenPoint,
        i = this.caster.depthScale;
      for (this.acc.remolino += e * j.remolino * (.4 + .6 * t); this.acc.remolino >= 1;) {
        --this.acc.remolino;
        let e = Math.random() * Math.PI * 2,
          t = (14 + Math.random() * 14) * i,
          a = (90 + Math.random() * 60) * i,
          o = Math.random() < .5;
        this.ctx.fx.particles.spawn({
          texture: o ? n.puff : n.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .4 - 4 * i,
          vx: -Math.sin(e) * a,
          vy: Math.cos(e) * a * .4 - 30 * i,
          drag: 2.4,
          life: .3 + Math.random() * .15,
          scaleFrom: (o ? .12 : .16) * i,
          scaleTo: (o ? .24 : .04) * i,
          alphaFrom: o ? .4 : .8,
          alphaTo: 0,
          tint: f(o ? k : this.pal.motas),
          blend: `normal`,
          faceVelocity: !o,
          stretch: 1.6,
          depthScale: i
        })
      }
    }
    burstAtMouth() {
      let e = l(),
        t = this.mouth(),
        n = this.screenDir();
      for (let n = 0; n < 2; n++) this.ctx.fx.particles.spawn({
        texture: e.ring,
        x: t.x,
        y: t.y,
        life: .2 + n * .08,
        scaleFrom: .15 * t.s,
        scaleTo: (.9 + n * .4) * t.s,
        alphaFrom: .85 - n * .3,
        alphaTo: 0,
        tint: this.pal.motas[n] ?? this.pal.halo,
        blend: `normal`,
        depthScale: t.s
      });
      this.ctx.fx.particles.burst(34, () => {
        let i = Math.atan2(n.y, n.x) + (Math.random() - .5) * r.arco,
          a = (220 + Math.random() * 320) * t.s;
        return {
          texture: e.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .75 - Math.random() * 40 * t.s,
          drag: 3.2,
          life: .22 + Math.random() * .2,
          scaleFrom: .32 * t.s,
          scaleTo: .05 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(this.pal.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: t.s
        }
      })
    }
    emitPolvo(e, t) {
      let i = l(),
        a = Math.atan2(this.dir.z, this.dir.x);
      for (let o of t)
        if (!(o.radio <= 0 || o.fuerza <= .05))
          for (this.acc.polvo += e * j.polvo * o.fuerza; this.acc.polvo >= 1;) {
            --this.acc.polvo;
            let e = a + (Math.random() - .5) * r.arco * .95,
              t = o.radio - Math.random() * 8,
              s = this.origen.x + Math.cos(e) * t,
              c = this.origen.z + Math.sin(e) * t,
              l = n(s, c, this.ctx.fx.camX),
              u = n(s + Math.cos(e) * 10, c + Math.sin(e) * 10, this.ctx.fx.camX),
              d = l.scale,
              p = (u.sx - l.sx) / 10,
              m = (u.sy - l.sy) / 10,
              h = Math.random();
            if (h < .5) this.ctx.fx.particles.spawn({
              texture: i.disc,
              x: l.sx,
              y: l.sy,
              vx: p * (120 + Math.random() * 120),
              vy: m * 120 - (50 + Math.random() * 70) * d,
              gravity: 340 * d,
              life: .3 + Math.random() * .2,
              scaleFrom: .04 * d,
              scaleTo: .025 * d,
              alphaFrom: .9,
              alphaTo: 0,
              tint: f(k),
              blend: `normal`,
              depthScale: d
            });
            else if (h < .85 || this.modo === 0) this.ctx.fx.smoke.spawn({
              texture: i.puff,
              x: l.sx,
              y: l.sy - 3 * d,
              vx: p * 60,
              vy: m * 60 - 10 * d,
              drag: 1.4,
              life: .5 + Math.random() * .3,
              scaleFrom: .12 * d,
              scaleTo: .34 * d,
              alphaFrom: .34,
              alphaTo: 0,
              rotation: Math.random() * 6,
              tint: f(k),
              blend: `normal`,
              depthScale: d
            });
            else {
              let e = Math.random() < .5 ? -1 : 1;
              this.ctx.fx.particles.spawn({
                texture: i.streak,
                x: l.sx,
                y: l.sy - (6 + Math.random() * 16) * d,
                vx: p * 160 - m * 80 * e,
                vy: m * 160 + p * 80 * e,
                drag: 2.6,
                life: .28 + Math.random() * .14,
                scaleFrom: .28 * d,
                scaleTo: .05 * d,
                alphaFrom: .9,
                alphaTo: 0,
                tint: f(this.pal.motas),
                blend: `normal`,
                faceVelocity: !0,
                stretch: 2.4,
                depthScale: d
              })
            }
          }
    }
    sacudon(e) {
      e.reproject();
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = l();
      e.flashTint(this.pal.tinte, .2), this.ctx.fx.shake(this.modo === 0 ? 7 : 5, .2);
      for (let e = 0; e < 3; e++) this.ctx.fx.particles.spawn({
        texture: r.ring,
        x: t.x,
        y: t.y,
        life: .22 + e * .07,
        scaleFrom: .12 * n,
        scaleTo: (.55 + e * .2) * n,
        alphaFrom: .8 - e * .18,
        alphaTo: 0,
        tint: this.pal.motas[e % this.pal.motas.length] ?? this.pal.halo,
        blend: `normal`,
        depthScale: n
      });
      let i = this.screenDir();
      this.ctx.fx.particles.burst(18, () => {
        let e = Math.atan2(i.y, i.x) + (Math.random() - .5) * 1.6,
          a = (140 + Math.random() * 200) * n;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .8 - 20 * n,
          drag: 3.2,
          life: .22 + Math.random() * .18,
          scaleFrom: .24 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(this.pal.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      })
    }
    emitRastro(e, t) {
      let n = l(),
        r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.screenDir();
      for (this.acc.rastro += t * j.rastro; this.acc.rastro >= 1;) {
        if (--this.acc.rastro, this.modo === 0 && Math.random() < .25) {
          this.ctx.fx.particles.spawn({
            texture: n.ring,
            x: r.x - a.x * 10 * i,
            y: r.y - a.y * 6 * i,
            life: .2,
            scaleFrom: .15 * i,
            scaleTo: .6 * i,
            alphaFrom: .6,
            alphaTo: 0,
            tint: f(this.pal.motas),
            blend: `normal`,
            depthScale: i
          });
          continue
        }
        let e = Math.random() * Math.PI * 2,
          t = (10 + Math.random() * 12) * i,
          o = this.modo === 1 ? 150 * i : 0;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .8,
          vx: -a.x * 120 * i - Math.sin(e) * o,
          vy: -a.y * 90 * i + Math.cos(e) * o * .8,
          drag: 3,
          life: .2 + Math.random() * .12,
          scaleFrom: .22 * i,
          scaleTo: .04 * i,
          alphaFrom: .85,
          alphaTo: 0,
          tint: f(this.pal.motas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
    alCaer(e, t) {
      x(this.ctx, e, t);
      let n = l(),
        r = e.depthScale,
        i = {
          x: e.container.x,
          y: e.container.y
        };
      if (this.ctx.fx.particles.spawn({
          texture: n.ring,
          x: i.x,
          y: i.y,
          life: .3,
          scaleFrom: .2 * r,
          scaleTo: 1.1 * r,
          alphaFrom: .7,
          alphaTo: 0,
          tint: this.pal.motas[0],
          blend: `normal`,
          stretch: 1.8,
          depthScale: r
        }), !t) return;
      let a = e.bodyScreenPoint;
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: a.x,
        y: a.y,
        life: .26,
        scaleFrom: .3 * r,
        scaleTo: 1.2 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: this.pal.halo,
        blend: `normal`,
        depthScale: r
      })
    }
  };

function N(e, t, n) {
  let r = new c(e);
  return r.anchor.set(.5), r.tint = t, r.blendMode = n, r.visible = !1, r
}
var P = {
  cast: (e, t, n, r) => d(e, t, n, r, t => e.fx.add(new M(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: i
    }) {
      e.ring(t.pos, i, n.radio ?? r.radio, {
        gap: 0,
        fill: .2,
        sector: r.arco / 2
      })
    },
    wouldHit(t) {
      return u(t, r.contacto).some(n => e(t.caster.pos, t.toCursor, n.pos, t.move.radio ?? r.radio))
    }
  }
};
export {
  P as t
};
