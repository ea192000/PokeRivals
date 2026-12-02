import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  D as r,
  Pi as i,
  Ui as a,
  Xi as o,
  ja as s,
  uo as c,
  zi as l
} from "/js/rules/regions.js";
import {
  $ as u,
  Q as d,
  gt as f,
  l as p,
  o as m,
  v as h
} from "/js/game/curves.js";
import {
  _ as g,
  d as _,
  f as v,
  g as y,
  n as ee,
  t as b,
  u as x
} from "/js/game/textures.js";
import {
  n as S
} from "/js/engine/canvas-renderer.js";
import {
  t as C
} from "/js/game/floor-shapes.js";
import {
  n as w,
  t as T
} from "/js/game/visual-random.js";
import {
  t as E
} from "/js/rules/rule-visual.js";
import {
  i as D,
  r as O
} from "/js/effects/shot-particles.js";
import {
  t as k
} from "/js/effects/rock-art.js";
import {
  n as A,
  t as j
} from "/js/effects/grass-palette.js";
import {
  t as M
} from "/js/effects/ground-break-art.js";
import {
  d as N,
  m as P,
  t as F
} from "/js/rules/arc-rule.js";
import {
  t as I
} from "/js/effects/thrown.js";
var L = {
  carga: i.corto,
  velocidad: 440,
  vueloMin: .28,
  alturaBoca: 16,
  alturaArco: 24,
  alturaPorDistancia: .2,
  empuje: 22,
  alcance: 220,
  contacto: `picado`
};

function R(e) {
  return Math.max(L.vueloMin, Math.max(0, e) / L.velocidad)
}

function z(e) {
  return L.carga + R(e)
}

function B(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = {
      x: e.x + (t.x - e.x) * r,
      z: e.z + (t.z - e.z) * r
    },
    a = L.alturaArco + l(e, t) * L.alturaPorDistancia;
  return {
    pos: i,
    altura: Math.max(0, L.alturaBoca * (1 - r) + 4 * r * (1 - r) * a)
  }
}

function V(e, t, n, r) {
  return a(L.contacto, r) > 0 && l(e, n) <= t
}

function H(e, t, r, i) {
  let a = d(e, t).map(e => e.pos);
  return N(n(e), t.pos, i, a, v(r) || L.alcance, c.aimAssistRadius, o(t.direction))
}
var U = {
    carga: L.carga,
    salida: P,
    vuelo: R,
    anim: [`Shoot`, `Attack`, `Charge`],
    animAlSoltar: [`Shoot`, `Attack`]
  },
  W = class extends F {
    golpes = 0;
    constructor(e, t, n, r) {
      super(e, t, n, r, n.radio ?? 36, U)
    }
    caer() {
      for (let e of u(this.ctx, this.caster)) {
        if (e.isInvulnerable || !V(this.target, this.radio, e.pos, e.estado)) continue;
        let t = h(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: L.contacto,
          knockback: L.empuje
        }, this.target);
        t && !t.bloqueado && this.golpes++
      }
    }
  },
  G = {
    semilla: 12,
    giro: 7,
    crece: .16,
    brotes: 1.5,
    tierra: 1.5,
    tierraFade: .5,
    maxBrotes: 8
  },
  K = [3107366, 4164144, 5929516, 8022586],
  q = [9071172, 7033400, 11045474],
  J = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uSpin;
uniform float uCrack;   // 0..1 la cáscara se abre (cerca de caer)
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;

${x}
${ee}
${j}

void main() {
  vec2 p = vUV;
  float c = cos(uSpin), s = sin(uSpin);
  // el eje largo de la semilla gira; la luz queda fija (arriba a la izquierda)
  vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
  float ang = atan(q.y, q.x);
  // gota: más ancha atrás, con punta adelante, y la cáscara un poco despareja (nunca un óvalo perfecto)
  float rad = 0.78 + 0.16 * cos(ang) + 0.05 * (noise(vec2(ang * 1.6 + uSeed, uSeed)) - 0.5);
  vec2 e = vec2(q.x * 0.82, q.y * 1.18);
  float d = length(e) - rad;
  float aa = fwidth(d) * 1.2 + 1e-3;
  float a = 1.0 - smoothstep(-aa, aa, d);
  if (a <= 0.0) { finalColor = vec4(0.0); return; }
  // normal de una cáscara redonda para la luz
  float h = clamp(-d / rad, 0.0, 1.0);
  vec3 n = normalize(vec3(p / max(rad, 0.3), sqrt(max(0.0, 1.0 - dot(p, p) / (rad * rad))) + 0.15));
  float luz = clamp(dot(n, normalize(vec3(-0.55, -0.7, 0.6))), 0.0, 1.0);
  // vetas a lo largo de la cáscara y grano
  float veta = smoothstep(0.55, 0.95, abs(sin(q.y * 9.0 + fbm(q * 3.0 + uSeed) * 2.4)));
  float grano = fbm(q * 7.0 + uSeed * 1.7);
  vec3 sombra = vec3(0.13, 0.26, 0.10);
  vec3 cuerpo = mix(vec3(0.24, 0.45, 0.17), vec3(0.42, 0.42, 0.20), smoothstep(0.3, 0.8, grano));
  vec3 brillo = vec3(0.62, 0.78, 0.36);
  vec3 col = mix(sombra, cuerpo, smoothstep(0.05, 0.55, luz));
  col = mix(col, brillo, smoothstep(0.62, 0.95, luz) * 0.8);
  col *= 1.0 - veta * 0.18;
  // la costura a lo largo: un pliegue en sombra que se abre en una grieta con el verde vivo de adentro
  float costura = abs(q.y + 0.06 * sin(q.x * 6.0 + uSeed));
  col *= 1.0 - (1.0 - smoothstep(0.0, 0.08, costura)) * 0.35;
  float grieta = (1.0 - smoothstep(0.0, 0.03 + 0.07 * uCrack, costura)) * step(0.02, uCrack) * smoothstep(0.95, 0.4, abs(q.x));
  col = mix(col, mix(G_LIME, G_PALE, 0.5 + 0.5 * sin(uTime * 30.0)), grieta);
  // filo de luz en el borde iluminado (sin contorno: es la cáscara que brilla donde mira a la luz)
  col += vec3(0.5, 0.6, 0.3) * pow(1.0 - h, 6.0) * luz * 0.5;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  Y = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      let r = 1.3;
      this.geometry = new g({
        positions: new Float32Array([-1.3, -1.3, r, -1.3, r, r, -1.3, r]),
        uvs: new Float32Array([-1.3, -1.3, r, -1.3, r, r, -1.3, r]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: _,
          fragment: J,
          name: `seed-bomb-seed`
        },
        resources: {
          seedUniforms: {
            uSpin: {
              value: 0,
              type: `f32`
            },
            uCrack: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.seedUniforms.uniforms, this.mesh = new y({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r, i, a) {
      this.mesh.visible = n > 0, this.mesh.position.set(e, t), this.mesh.scale.set(n), this.u.uSpin = r, this.u.uCrack = i, this.u.uTime = a
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  X = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform vec4 uSprout[${G.maxBrotes}]; // base x, base y (px del quad), alto, curva
uniform float uCount;
uniform float uGrow;
uniform float uWilt;
uniform float uScale;
uniform float uSeed;
uniform vec4 uColor;

${x}
${j}

void main() {
  vec2 p = vUV;
  vec3 col = vec3(0.0);
  float a = 0.0;
  for (int i = 0; i < ${G.maxBrotes}; i++) {
    if (float(i) >= uCount) break;
    vec4 b = uSprout[i];
    float alto = b.z * uGrow;
    float t = (b.y - p.y) / max(alto, 1e-3);           // 0 en la tierra, 1 en la punta
    if (t < -0.05 || t > 1.35) continue;
    float tc = clamp(t, 0.0, 1.0);
    float cx = b.x + b.w * tc * tc;                     // el tallo se curva hacia un lado
    float ancho = mix(2.4, 0.9, tc) * uScale;
    float dTallo = abs(p.x - cx) - ancho;
    float tallo = (1.0 - smoothstep(-0.6, 0.6, dTallo)) * step(t, 1.0) * step(0.0, t);
    // dos hojas en la punta, abiertas en V: elipses inclinadas con nervio claro
    vec2 punta = vec2(b.x + b.w, b.y - alto);
    float hoja = 0.0;
    float nervio = 0.0;
    for (int k = 0; k < 2; k++) {
      float sgn = k == 0 ? -1.0 : 1.0;
      float ang = sgn * 0.85 + b.w * 0.02;
      vec2 v = p - punta;
      vec2 r = vec2(cos(ang) * v.x + sin(ang) * v.y, -sin(ang) * v.x + cos(ang) * v.y);
      vec2 c = r - vec2(sgn * 5.0 * uScale * uGrow, -1.0 * uScale);
      float dh = length(c / vec2(5.5 * uScale * uGrow + 1e-3, 2.3 * uScale * uGrow + 1e-3)) - 1.0;
      hoja = max(hoja, 1.0 - smoothstep(-0.12, 0.12, dh));
      nervio = max(nervio, (1.0 - smoothstep(0.0, 0.5 * uScale, abs(c.y))) * (1.0 - smoothstep(-0.2, 0.2, dh)));
    }
    float m = max(tallo, hoja);
    if (m <= 0.0) continue;
    // luz: el lado izquierdo del tallo y la cara de arriba de la hoja, más claros
    float lado = clamp((p.x - cx) / max(ancho, 1e-3) * 0.5 + 0.5, 0.0, 1.0);
    vec3 cTallo = mix(G_LEAF, G_DEEP, lado * 0.8);
    vec3 cHoja = mix(G_LEAF, G_LIME, 0.45) ;
    cHoja = mix(cHoja, G_PALE, nervio * 0.5);
    vec3 c2 = hoja > tallo ? cHoja : cTallo;
    // se marchita en manchas, de la punta a la tierra
    float mancha = noise(p * 0.18 / uScale + uSeed + float(i) * 3.1);
    float vive = smoothstep(uWilt * 1.3 - 0.1, uWilt * 1.3 + 0.1, mancha * 0.7 + (1.0 - tc) * 0.4);
    m *= vive;
    col = col * (1.0 - m) + c2 * m;
    a = a + m * (1.0 - a);
  }
  finalColor = vec4(col, a) * uColor;
}
`,
  Z = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      this.geometry = new g({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: _,
          fragment: X,
          name: `seed-bomb-sprouts`
        },
        resources: {
          sproutUniforms: {
            uSprout: {
              value: new Float32Array(G.maxBrotes * 4),
              type: `vec4<f32>`,
              size: G.maxBrotes
            },
            uCount: {
              value: 0,
              type: `f32`
            },
            uGrow: {
              value: 0,
              type: `f32`
            },
            uWilt: {
              value: 0,
              type: `f32`
            },
            uScale: {
              value: 1,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.sproutUniforms.uniforms, this.mesh = new y({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r) {
      let i = e.length > 0 && n > 0 && r < 1;
      if (this.mesh.visible = i, !i) return;
      let a = 1 / 0,
        o = -1 / 0,
        s = 1 / 0,
        c = -1 / 0;
      for (let [t, n, r, i] of e) a = Math.min(a, t + Math.min(0, i)), o = Math.max(o, t + Math.max(0, i)), s = Math.min(s, n - r), c = Math.max(c, n);
      let l = 12 * t;
      a -= l, o += l, s -= l, c += 4 * t, this.geometry.positions = new Float32Array([a, s, o, s, o, c, a, c]), this.geometry.uvs = new Float32Array([a, s, o, s, o, c, a, c]);
      let u = this.u;
      u.uSprout.fill(0), e.slice(0, G.maxBrotes).forEach((e, t) => u.uSprout.set(e, t * 4)), u.uCount = Math.min(e.length, G.maxBrotes), u.uGrow = n, u.uWilt = r, u.uScale = t
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  Q = class extends E {
    seed = Math.random() * 40;
    floorG = new S;
    ground;
    semilla;
    brotes;
    plan;
    spin = Math.random() * 6.28;
    cayoEn = -1;
    ahogada = !1;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.ground = this.pieza(new M), this.semilla = this.pieza(new Y(this.seed)), this.brotes = this.pieza(new Z(this.seed)), this.pieza(this.floorG), this.plan = te(t.target, t.radio), e.fx.floor.addChild(this.floorG, this.ground.mesh), e.fx.world.addChild(this.brotes.mesh, this.semilla.mesh)
    }
    alFase(e) {
      if (e.nombre === `ahogo`) {
        this.ahogada = !0;
        let e = this.boca();
        O(this.ctx.fx, e.x, e.y, e.s, {
          n: 6,
          ang: -Math.PI / 2,
          abre: 1.4,
          vel: [30, 90],
          tam: .22,
          tintes: K,
          vida: .4
        })
      } else e.nombre === `cae` && (this.cayoEn = this.time, this.reventar())
    }
    dibujar(e) {
      let t = this.ctx.fx.camX;
      if (this.floorG.clear(), this.ahogada) return this.semilla.hide(), !0;
      if (this.cayoEn < 0) return this.dibujarVuelo(e, t), !1;
      this.semilla.hide();
      let n = this.time - this.cayoEn,
        r = m(p(n, 0, .1)),
        i = 1 - p(n, G.tierra - G.tierraFade, G.tierra);
      this.ground.draw([{
        at: this.regla.target,
        radius: this.regla.radio * .8,
        open: r,
        crater: .6 * r,
        heave: r,
        glow: 0,
        seed: this.seed,
        fade: i
      }], t);
      let a = m(p(n, .03, .03 + G.crece)),
        o = p(n, G.brotes * .5, G.brotes),
        c = this.plan.map(e => {
          let n = s(e.en.x, e.en.z, t);
          return [n.sx, n.sy, e.alto * n.scale, e.curva * n.scale]
        }),
        l = s(this.regla.target.x, this.regla.target.z, t).scale;
      return this.brotes.draw(c, l, a, o), n >= Math.max(G.brotes, G.tierra)
    }
    dibujarVuelo(e, t) {
      let n = this.regla;
      if (n.fase === `carga`) {
        let t = this.boca(),
          n = m(Math.min(1, this.time / L.carga));
        this.spin += G.giro * .3 * e, this.semilla.draw(t.x, t.y, G.semilla * t.s * n, this.spin, 0, this.time);
        return
      }
      let r = n.progreso(),
        {
          pos: i,
          altura: a
        } = B(n.origin, n.target, r);
      this.spin += G.giro * e;
      let o = s(i.x, i.z, t),
        c = o.scale,
        l = o.sy - a * c;
      this.semilla.draw(o.sx, l, G.semilla * c, this.spin, p(r, .55, 1), this.time);
      let u = 1 - Math.min(1, a / 60);
      C(this.floorG, i, G.semilla * (.8 + .3 * u), t, 1911314, .1 + .12 * u), C(this.floorG, n.target, n.radio * (.45 + .55 * r), t, 1911314, .08 + .14 * r), C(this.floorG, n.target, n.radio * (.25 + .4 * r), t, 1911314, .08 + .14 * r), this.esporas(e, o.sx, l, c)
    }
    esporas(e, t, n, r) {
      let i = b();
      for (this.acc += e * 34; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: i.disc,
        x: t + T(-6, 6) * r,
        y: n + T(-6, 6) * r,
        vx: T(-15, 15) * r,
        vy: T(5, 25) * r,
        drag: 2.5,
        life: T(.3, .55),
        scaleFrom: T(.04, .07) * r,
        scaleTo: .01,
        alphaFrom: .9,
        alphaTo: 0,
        tint: w([A.lime, A.leaf, A.pale]),
        blend: `normal`,
        depthScale: r
      })
    }
    reventar() {
      let e = this.ctx.fx,
        t = s(this.regla.target.x, this.regla.target.z, e.camX),
        n = t.scale,
        r = t.sy - 6 * n;
      e.shake(this.regla.golpes > 0 ? 4.5 : 3, .16), O(e, t.sx, r, n, {
        n: 12,
        ang: -Math.PI / 2,
        abre: 1.5,
        vel: [90, 230],
        tam: .3,
        tintes: K,
        roca: !0,
        vida: .6
      }), O(e, t.sx, t.sy, n, {
        n: 14,
        ang: -Math.PI / 2,
        abre: 1.3,
        vel: [70, 200],
        tam: .32,
        tintes: q,
        roca: !0,
        vida: .65
      }), D(e, t.sx, t.sy - 4 * n, n, {
        n: 7,
        tinte: k.dust,
        alfa: .55,
        tam: .5,
        vel: 55,
        vida: .7
      });
      let i = b();
      for (let t = 0; t < 16; t++) {
        let r = t / 16 * Math.PI * 2 + T(0, .4),
          a = s(this.regla.target.x + Math.cos(r) * this.regla.radio * .3, this.regla.target.z + Math.sin(r) * this.regla.radio * .3, e.camX),
          o = s(this.regla.target.x + Math.cos(r) * this.regla.radio, this.regla.target.z + Math.sin(r) * this.regla.radio, e.camX),
          c = T(2.2, 3),
          l = Math.sin(r) < -.2;
        (l ? e.particles : e.smoke).spawn({
          texture: i.puff,
          x: a.sx,
          y: a.sy - 3 * n,
          vx: (o.sx - a.sx) * c,
          vy: (o.sy - a.sy) * c - 8 * n,
          drag: 3.4,
          life: T(.45, .7),
          scaleFrom: .15 * n,
          scaleTo: T(.38, .5) * n,
          alphaFrom: l ? .5 : .7,
          alphaTo: 0,
          tint: Math.random() < .35 ? k.dustDark : k.dust,
          rotation: T(0, 6.28),
          rotationSpeed: T(-1.4, 1.4),
          depthScale: n
        })
      }
      for (let a = 0; a < 10; a++) {
        let a = -Math.PI / 2 + T(-1.2, 1.2),
          o = T(80, 170) * n;
        e.particles.spawn({
          texture: i.disc,
          x: t.sx,
          y: r,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          gravity: 260 * n,
          drag: 2,
          life: T(.45, .8),
          scaleFrom: T(.08, .12) * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: w([A.leaf, A.lime, A.deep]),
          blend: `normal`,
          rotation: T(0, 6.28),
          rotationSpeed: T(-10, 10),
          depthScale: n
        })
      }
    }
    boca() {
      let e = s(this.regla.origin.x, this.regla.origin.z, this.ctx.fx.camX);
      return {
        x: e.sx,
        y: e.sy - L.alturaBoca * e.scale,
        s: e.scale
      }
    }
  };

function te(e, t) {
  let n = [{
      en: e,
      alto: 34,
      curva: T(-6, 6)
    }],
    r = G.maxBrotes - 1;
  for (let i = 0; i < r; i++) {
    let a = i / r * Math.PI * 2 + T(-.3, .3),
      o = t * T(.4, .85);
    n.push({
      en: {
        x: e.x + Math.cos(a) * o,
        z: e.z + Math.sin(a) * o
      },
      alto: T(16, 26),
      curva: Math.cos(a) * T(4, 9)
    })
  }
  return n.sort((e, t) => t.en.z - e.en.z)
}

function $(e, t, n, r, i) {
  let a = new W(e, t, n, H(e, t, n, r));
  return i?.(a), f(e).add(a), !0
}
var ne = {
  ...r,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= v(e) + (e.radio ?? 36) * .5,
    lead: (e, t) => z(t)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Q(e, t))),
  indicator: I(H, e => e.radio ?? 36, .24, L.contacto)
};
export {
  ne as
  default
};
