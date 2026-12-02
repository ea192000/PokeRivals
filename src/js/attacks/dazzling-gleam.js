import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Br as n,
  Lr as r,
  Oo as i,
  Rr as a,
  Vr as o,
  Xi as s,
  ja as c,
  zr as l
} from "/js/rules/regions.js";
import {
  $ as u,
  a as d,
  gt as f,
  ht as p,
  l as m,
  o as h,
  v as g,
  vt as _,
  yt as v
} from "/js/game/curves.js";
import {
  l as y
} from "/js/engine/filter.js";
import {
  _ as b,
  d as x,
  g as S,
  n as C,
  p as w,
  t as T,
  u as E
} from "/js/game/textures.js";
import {
  l as D
} from "/js/game/indicator-shapes.js";
import {
  n as O
} from "/js/game/visual-random.js";
import {
  n as k
} from "/js/game/water-puddle.js";
import {
  t as A
} from "/js/engine/tinted-sprite.js";
import {
  a as j,
  n as M,
  o as N,
  r as P,
  t as F
} from "/js/effects/gleam-shapes.js";
import {
  t as I
} from "/js/effects/gleam-textures.js";
var L = 1.5,
  R = class {
    caster;
    move;
    origen;
    dir;
    radio;
    id = p();
    fase = `carga`;
    t = 0;
    cortado = !1;
    ctx;
    hitsAtStart;
    passed = new Set;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.dir = w(t.pos, r, s(t.direction)), this.radio = n.radio ?? 170, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    update(e) {
      return this.t += e, this.fase === `carga` ? this.updateCarga() : this.fase !== `destello` || this.updateDestello()
    }
    destroy() {
      this.release()
    }
    updateCarga() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.cortado = !0, this.emitirFase(`ahogo`), this.terminar()) : (m(this.t, 0, r.carga) >= 1 && this.destello(), !1)
    }
    destello() {
      this.fase = `destello`, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.emitirFase(`destello`)
    }
    updateDestello() {
      let e = this.t - r.carga;
      return !this.released && this.t >= a && this.release(), this.updateHits(e), e >= 1.5 && this.terminar()
    }
    updateHits(e) {
      if (e > r.expansion + .05) return;
      let t = o(e, this.radio);
      for (let e of u(this.ctx, this.caster)) {
        if (this.passed.has(e) || !l(this.origen, this.dir, e.pos, e.estado, t)) continue;
        this.passed.add(e);
        let n = g(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: r.contacto,
          knockback: r.empuje,
          stun: r.aturdimiento
        }, this.origen);
        n && this.emitirFase(`golpe`, e, n.dano)
      }
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      v(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n
      })
    }
    terminar() {
      return this.fase = `fin`, !0
    }
  },
  z = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uGrid;     // medio lado de la grilla (mundo), centrada en el lanzador
uniform vec2 uDir;       // eje del abanico
uniform float uArco;
uniform float uR;        // radio del abanico (lo que pega)
uniform float uCharge;   // 0..1 aviso
uniform vec3 uFronts;    // distancia de cada frente (mundo); < 0: apagado
uniform float uWave;     // 0..1 fuerza de los frentes
uniform float uGlow;     // 0..1 piso iluminado
uniform float uSparkle;  // 0..1 destellitos
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${E}

${C}

// iridiscencia pastel: rosa, blanco, lila y apenas durazno según h
vec3 prism(float h) {
  vec3 c = vec3(0.92, 0.58, 0.88) + vec3(0.08, 0.18, 0.12) * cos(6.2831853 * (h + vec3(0.0, 0.33, 0.67)));
  return clamp(c, 0.0, 1.0);
}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(uDir.x * wp.y - uDir.y * wp.x, dot(uDir, wp));
  float half_ = uArco * 0.5;
  // distancia con signo al abanico (negativa adentro), en unidades de mundo
  float da = abs(ang) - half_;
  float sdA = d * sin(clamp(da, -1.5707, 1.5707));
  float sd = max(sdA, d - uR);
  float nz = fbm(wp * 0.07 + uSeed + vec2(uTime * 0.4, -uTime * 0.25));
  // borde blando: se disuelve en ~12 unidades, comido por el ruido; nunca una línea
  float mask = 1.0 - smoothstep(-12.0, 3.0, sd + (nz - 0.5) * 10.0);
  // pegado al cuerpo la luz nace blanda (no un vértice duro en el origen)
  mask *= smoothstep(0.0, 10.0, d + 3.0);
  mask *= 1.0 - smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y)));

  float h = d * 0.011 - ang * 0.22 + uTime * 0.45 + nz * 0.35 + uSeed;
  vec3 irid = prism(h);
  float k = clamp(d / uR, 0.0, 1.0);

  // aviso: relleno tenue que late y anillos que se cierran hacia el lanzador
  float pulse = 0.55 + 0.45 * sin(uTime * 22.0);
  float rc = uR * (1.0 - fract(uTime * 2.6));
  float rc2 = uR * (1.0 - fract(uTime * 2.6 + 0.5));
  float rings = exp(-pow((d - rc) / 7.0, 2.0)) + 0.6 * exp(-pow((d - rc2) / 7.0, 2.0));
  float warn = uCharge * (0.16 * pulse + 0.32 * rings * (0.4 + 0.6 * k));

  // frentes: bandas blandas que se abren; delante de cada una nada, detrás una estela que se apaga
  float wave = 0.0;
  float core = 0.0;
  for (int i = 0; i < 3; i++) {
    float f = uFronts[i];
    if (f < 0.0) continue;
    // el frente se rompe a lo largo (ruido por ángulo): jirones de luz de ancho variable, no un arco parejo
    float shimmer = 0.3 + 0.7 * fbm(vec2(ang * 6.0 + uSeed + float(i) * 3.1, d * 0.05 - uTime * 5.0));
    float w = (6.0 + f * 0.08) * (0.6 + 0.8 * shimmer);
    float x = (d - f + (shimmer - 0.5) * 8.0) / w;
    float band = exp(-x * x);
    float trail = x < 0.0 ? exp(x * 0.35) * 0.45 : 0.0;
    float amp = i == 0 ? 1.0 : (i == 1 ? 0.6 : 0.36);
    wave += amp * (band * 0.8 + trail) * shimmer;
    core += amp * pow(band, 3.0) * smoothstep(0.45, 0.9, shimmer);
  }
  wave *= uWave;
  core *= uWave;

  // piso iluminado: más fuerte cerca del lanzador, con vetas de luz que salen en abanico
  float rays = 0.65 + 0.35 * noise(vec2(ang * 14.0 + uSeed * 3.0, d * 0.02 - uTime * 1.5));
  float lit = uGlow * (0.12 + 0.36 * pow(1.0 - k, 1.6)) * rays;

  // destellitos en estrella: una celda de cada tanto tiene un brillo de cuatro puntas que titila
  float cellSize = 9.0;
  vec2 cell = floor(wp / cellSize);
  vec2 hh = hash2(cell + uSeed);
  vec2 at = (cell + 0.2 + 0.6 * hash2(cell + 5.1 + uSeed)) * cellSize;
  vec2 q = wp - at;
  float tw = max(0.0, sin(uTime * (7.0 + 9.0 * hh.y) + hh.x * 40.0));
  float star = exp(-dot(q, q) / 1.2) + exp(-abs(q.y) * 2.2 - q.x * q.x / 9.0) * 0.6 + exp(-abs(q.x) * 2.2 - q.y * q.y / 9.0) * 0.6;
  float sparkle = uSparkle * step(hh.x, 0.3) * star * tw * tw;

  // la luz de color CUBRE el piso (alfa alto: el rosa se lee sobre arena clara o pasto) y solo los
  // núcleos y destellitos blancos se SUMAN (alfa 0: aditivo puro), así no se quema todo a blanco
  float I = (warn + wave + lit) * mask * uAlpha;
  float W = (core * 0.7 + sparkle) * mask * uAlpha;
  vec3 col = irid * I * 0.95 + vec3(1.0, 0.96, 1.0) * W * 0.8;
  finalColor = vec4(col, clamp(I * 0.8, 0.0, 0.8)) * uColor;
}
`,
  B = 24;

function V(e) {
  return e * 1.18 + 10
}
var H = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      let r = k({
        x: 0,
        z: 0
      }, 1, 0, B);
      this.geometry = new b({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: x,
          fragment: z,
          name: `gleam-floor`
        },
        resources: {
          gleamFloorUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrid: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uArco: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 1,
              type: `f32`
            },
            uCharge: {
              value: 0,
              type: `f32`
            },
            uFronts: {
              value: new Float32Array([-1, -1, -1]),
              type: `vec3<f32>`
            },
            uWave: {
              value: 0,
              type: `f32`
            },
            uGlow: {
              value: 0,
              type: `f32`
            },
            uSparkle: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.gleamFloorUniforms.uniforms, this.mesh = new S({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      let n = V(e.radio);
      this.geometry.positions = k(e.origen, n, e.camX, B).positions;
      let r = this.uniforms;
      r.uTime = e.time, r.uGrid = n, r.uDir[0] = e.dir.x, r.uDir[1] = e.dir.z, r.uArco = e.arco, r.uR = e.radio, r.uCharge = e.charge, r.uFronts.set(e.fronts), r.uWave = e.wave, r.uGlow = e.glow, r.uSparkle = e.sparkle, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  U = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // 0..1: punta encendida (mientras barre)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${E}

vec3 prism(float h) {
  vec3 c = vec3(0.92, 0.56, 0.88) + vec3(0.08, 0.18, 0.12) * cos(6.2831853 * (h + vec3(0.0, 0.33, 0.67)));
  return clamp(c, 0.0, 1.0);
}

void main() {
  float id = floor((vUV.y + 2.0) / 4.0);
  float across = vUV.y - id * 4.0;
  float x = vUV.x;
  float ray = 0.55 + 0.45 * hash(vec2(id, uSeed));
  // a lo ancho: halo gaussiano que llega a 0 en el borde de la cinta, núcleo fino casi blanco
  float body = exp(-across * across * 3.2) * (1.0 - smoothstep(0.8, 1.0, abs(across)));
  float core = exp(-across * across * 26.0);
  // a lo largo: nace dentro del brillo del cuerpo, se afina y se apaga hacia la punta
  float born = smoothstep(0.0, 0.14, x);
  float tip = 1.0 - smoothstep(0.55, 1.0, x) * (1.0 - 0.75 * uHead);
  float head = uHead * exp(-pow((x - 0.93) / 0.09, 2.0));
  // brillo que corre hacia afuera por el rayo
  float shimmer = 0.55 + 0.45 * noise(vec2(x * 7.0 - uTime * 9.0, id * 3.1 + uSeed));
  float i = (body * shimmer * born * tip + head * body * 0.9) * ray * 0.6;
  float c = (core * born * tip * shimmer + head * core) * ray * 0.55;
  // el cuerpo rosa/lila cubre (alfa), el núcleo blanco se suma: luz con color, no un manchón blanco
  vec3 col = prism(x * 0.7 + id * 0.137 + uTime * 0.5 + uSeed) * i + vec3(1.0, 0.97, 1.0) * c;
  float a = clamp(i * 0.85, 0.0, 0.8) * uAlpha;
  finalColor = vec4(col * uAlpha, a) * uColor;
}
`,
  W = 2.5,
  G = class {
    mesh;
    geometry;
    shader;
    rayos;
    positions;
    uniforms;
    constructor(n, r = Math.random() * 50) {
      this.rayos = n;
      let i = n.length;
      this.positions = new Float32Array(i * 8);
      let a = new Float32Array(i * 8),
        o = new Uint32Array(i * 6);
      for (let e = 0; e < i; e++) {
        a.set([0, e * 4 + 1, 0, e * 4 - 1, 1, e * 4 - 1, 1, e * 4 + 1], e * 8);
        let t = e * 4;
        o.set([t, t + 1, t + 2, t, t + 2, t + 3], e * 6)
      }
      this.geometry = new b({
        positions: this.positions,
        uvs: a,
        indices: o
      }), this.shader = e.from({
        gl: {
          vertex: x,
          fragment: U,
          name: `gleam-rays`
        },
        resources: {
          gleamRayUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uHead: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: r,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.gleamRayUniforms.uniforms, this.mesh = new S({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.frente > 1;
      if (this.mesh.visible = t, !t) return;
      this.rayos.forEach((t, n) => {
        let r = Math.min(t.largo * e.radio, e.frente),
          i = P(e.dir, t.ang),
          a = c(e.origen.x + i.x * r, e.origen.z + i.z * r, e.camX),
          o = r / e.radio,
          s = a.sy - t.alto * a.scale * (.35 + .65 * o),
          l = (t.ancho * (.4 + .6 * o) + e.grow * 6) * a.scale,
          u = (W + e.grow * 2) * e.from.scale;
        this.positions.set(F(e.from, {
          x: a.sx,
          y: s
        }, u, l).positions, n * 8)
      }), this.geometry.positions = this.positions;
      let n = this.uniforms;
      n.uTime = e.time, n.uHead = e.head, n.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  K = {
    pastel: [16746188, 16756958, 13933823, 16761048, 16777215],
    halo: 16744392,
    lilac: 14066431,
    core: 16774139,
    exposure: 16762600,
    casterTint: 16762086,
    hitTint: 16765164
  },
  q = {
    rayos: 11,
    ondas: [0, .07, .14],
    rayFade: .42,
    waveFade: .3,
    glowDecay: .45,
    hitGlint: .42,
    exposure: .12,
    exposureFor: .22
  },
  J = {
    gather: 80,
    dust: 110
  },
  Y = class {
    ctx;
    regla;
    caster;
    floor = new H;
    rays;
    bodyNode = new y;
    halo;
    core;
    flare;
    flareCross;
    ghosts;
    hitGlints = [];
    acc = {
      gather: 0,
      dust: 0
    };
    soltarOyente;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.rays = new G(N(Math.random, q.rayos, r.arco));
      let n = T(),
        i = I();
      this.halo = A(n.glow, K.halo, `normal`), this.core = A(n.disc, K.core, `add`), this.flare = A(i, 16777215, `add`), this.flareCross = A(i, K.lilac, `normal`), this.ghosts = [K.pastel[0], K.lilac, K.pastel[3]].map(e => A(n.glow, e, `normal`)), this.bodyNode.addChild(this.halo, ...this.ghosts, this.core, this.flareCross, this.flare), this.bodyNode.visible = !1, e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChildAt(this.rays.mesh, 0), e.fx.world.addChild(this.bodyNode), this.caster.flashTint(K.casterTint, r.carga), this.soltarOyente = _(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `destello` ? this.flash() : e.nombre === `golpe` && e.a ? this.dazzle(e.a) : e.nombre === `ahogo` && this.fizzle())
      })
    }
    update(e) {
      if (this.regla.fase === `fin`) return !0;
      if (this.regla.fase === `carga`) return this.drawCarga(e), !1;
      let t = this.t - r.carga;
      return this.drawBurst(t), this.updateHitGlints(e), this.emitDust(e, t), !1
    }
    destroy() {
      this.soltarOyente(), this.floor.destroy(), this.rays.destroy();
      for (let e of this.hitGlints) e.sprite.destroy();
      this.hitGlints.length = 0, this.bodyNode.destroy({
        children: !0
      }), this.regla.cortado && this.caster.flashTint(K.casterTint, 0)
    }
    get t() {
      return this.regla.t
    }
    drawCarga(e) {
      let t = m(this.t, 0, r.carga),
        n = this.chest();
      this.drawFloor({
        charge: h(Math.min(1, t * 1.6)),
        fronts: [-1, -1, -1],
        wave: 0,
        glow: 0,
        sparkle: .25 * t
      }), this.drawBody(n, {
        halo: .25 + .55 * h(t),
        core: .3 * t,
        flare: 0,
        wobble: 1
      }), this.emitGather(e, n)
    }
    flash() {
      this.ctx.fx.flash(K.exposure, q.exposure, q.exposureFor), this.ctx.fx.shake(4, .16), this.burstAtChest(this.chest())
    }
    drawBurst(e) {
      let t = r.expansion,
        n = Math.max(0, e - t),
        i = q.ondas.map(t => e > t ? o(e - t, this.regla.radio) : -1),
        a = t + q.ondas[2],
        s = e < a ? 1 : Math.max(0, 1 - (e - a) / q.waveFade),
        c = e < .08 ? e / .08 : Math.exp(-(e - .08) / q.glowDecay),
        l = Math.min(1, e / .12) * Math.max(0, 1 - Math.max(0, e - .5) / .9),
        u = Math.max(0, 1 - Math.max(0, e - (L - .25)) / .25);
      this.drawFloor({
        charge: Math.max(0, 1 - e / .08),
        fronts: i,
        wave: s,
        glow: c * u,
        sparkle: l * u
      });
      let f = this.chest(),
        p = e < t ? 1 : Math.max(0, 1 - n / q.rayFade);
      this.rays.draw({
        from: f,
        origen: this.regla.origen,
        dir: this.regla.dir,
        radio: this.regla.radio,
        frente: o(e, this.regla.radio),
        camX: this.ctx.fx.camX,
        time: this.t,
        head: e < t ? 1 : Math.max(0, 1 - n / .1),
        grow: n * 2,
        alpha: p * p
      });
      let m = d(Math.min(1, e / .09), 2.2),
        h = Math.exp(-n / .22);
      this.drawBody(f, {
        halo: (.8 + .6 * m) * h,
        core: h,
        flare: m * h,
        wobble: 0
      })
    }
    drawFloor(e) {
      this.floor.draw({
        origen: this.regla.origen,
        dir: this.regla.dir,
        arco: r.arco,
        radio: this.regla.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        charge: e.charge,
        fronts: e.fronts,
        wave: e.wave,
        glow: e.glow,
        sparkle: e.sparkle,
        alpha: 1
      })
    }
    drawBody(e, t) {
      let n = e.scale,
        r = t.halo + t.core + t.flare > .01;
      if (this.bodyNode.visible = r, !r) return;
      this.bodyNode.position.set(e.x, e.y);
      let i = 1 + t.wobble * .08 * Math.sin(this.t * 40);
      this.halo.scale.set(.42 * n * t.halo * i), this.halo.alpha = Math.min(.75, .6 * t.halo), this.core.scale.set(.12 * n * Math.max(t.core, .3 * t.halo) * i), this.core.alpha = Math.min(1, .8 * t.core + .3 * t.halo);
      let a = M(this.regla.origen, this.regla.dir, this.ctx.fx.camX),
        o = Math.hypot(a.along.x, a.along.y) || n,
        s = Math.atan2(a.along.y, a.along.x),
        c = this.regla.radio * o * 1.2 / 64;
      this.flare.rotation = s, this.flare.scale.set(c * t.flare, .75 * n * t.flare), this.flare.alpha = Math.min(1, .9 * t.flare), this.flareCross.rotation = s + Math.PI / 4, this.flareCross.scale.set(.5 * n * t.flare), this.flareCross.alpha = .8 * Math.min(1, t.flare), this.ghosts.forEach((e, r) => {
        let i = this.regla.radio * (.3 + .24 * r);
        e.position.set(a.along.x * i, a.along.y * i), e.scale.set((.14 - r * .025) * n * t.flare), e.alpha = .35 * Math.min(1, t.flare)
      })
    }
    chest() {
      let e = this.caster.bodyScreenPoint;
      return {
        x: e.x,
        y: e.y,
        scale: this.caster.depthScale
      }
    }
    emitGather(e, t) {
      let n = I(),
        r = T(),
        i = t.scale;
      for (this.acc.gather += e * J.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          a = (26 + Math.random() * 26) * i,
          o = .2 + Math.random() * .1,
          s = Math.random() < .55;
        this.ctx.fx.particles.spawn({
          texture: s ? n : r.disc,
          x: t.x + Math.cos(e) * a,
          y: t.y + Math.sin(e) * a * .8,
          vx: -Math.cos(e) * a / o,
          vy: -Math.sin(e) * a * .8 / o,
          life: o,
          scaleFrom: (s ? .16 : .05) * i,
          scaleTo: (s ? .06 : .02) * i,
          alphaFrom: .3,
          alphaTo: 1,
          rotation: Math.random() * .8,
          ...Z(),
          depthScale: i
        })
      }
    }
    burstAtChest(e) {
      let t = I(),
        n = T(),
        i = e.scale,
        a = M(this.regla.origen, this.regla.dir, this.ctx.fx.camX);
      this.ctx.fx.particles.burst(34, () => {
        let o = (Math.random() - .5) * r.arco,
          s = 180 + Math.random() * 320,
          c = (a.along.x * Math.cos(o) + a.across.x * Math.sin(o)) * s,
          l = (a.along.y * Math.cos(o) + a.across.y * Math.sin(o)) * s - Math.random() * 120 * i,
          u = Math.random() < .5;
        return {
          texture: u ? t : n.streak,
          x: e.x,
          y: e.y,
          vx: c,
          vy: l,
          drag: 3.2,
          life: .35 + Math.random() * .3,
          scaleFrom: (u ? .3 : .32) * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(),
          faceVelocity: !u,
          stretch: u ? 1 : 1.6,
          depthScale: i
        }
      })
    }
    emitDust(e, t) {
      if (t > .6) return;
      let n = I(),
        i = T();
      for (this.acc.dust += e * J.dust * (t < r.expansion ? 1.4 : 1); this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = j(Math.random, this.regla.origen, this.regla.dir, Math.min(this.regla.radio, o(t, this.regla.radio) + 4), r.arco * .92),
          a = c(e.x, e.z, this.ctx.fx.camX),
          s = a.scale,
          l = (6 + Math.random() * 46) * s,
          u = Math.random() < .6;
        this.ctx.fx.particles.spawn({
          texture: u ? n : i.disc,
          x: a.sx,
          y: a.sy - l,
          vx: (Math.random() - .5) * 14 * s,
          vy: (6 + Math.random() * 16) * s,
          gravity: 10 * s,
          drag: .6,
          life: .8 + Math.random() * .9,
          scaleFrom: (u ? .14 + Math.random() * .12 : .04) * s,
          scaleTo: .02 * s,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * .6,
          rotationSpeed: (Math.random() - .5) * 2,
          ...Z(),
          depthScale: s
        })
      }
    }
    dazzle(e) {
      e.reproject();
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = this.chest(),
        i = Math.atan2(t.y - r.y, t.x - r.x),
        a = A(I(), 16777215, `add`);
      a.position.set(t.x, t.y), a.rotation = i, this.ctx.fx.world.addChild(a), this.hitGlints.push({
        sprite: a,
        age: 0,
        size: .8 * n
      }), e.flashTint(K.hitTint, .16), this.ctx.fx.shake(3.5, .14);
      let o = T();
      this.ctx.fx.particles.spawn({
        texture: o.glow,
        x: t.x,
        y: t.y,
        life: .3,
        scaleFrom: .25 * n,
        scaleTo: .55 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: K.halo,
        blend: `normal`,
        depthScale: n
      }), this.ctx.fx.particles.burst(14, () => {
        let e = i + (Math.random() - .5) * 2.4,
          r = (90 + Math.random() * 170) * n;
        return {
          texture: Math.random() < .5 ? I() : o.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r - 30 * n,
          drag: 3,
          life: .3 + Math.random() * .25,
          scaleFrom: .2 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          ...Z(),
          faceVelocity: !0,
          depthScale: n
        }
      })
    }
    updateHitGlints(e) {
      for (let t = this.hitGlints.length - 1; t >= 0; t--) {
        let n = this.hitGlints[t];
        n.age += e;
        let r = n.age / q.hitGlint;
        if (r >= 1) {
          n.sprite.destroy(), this.hitGlints.splice(t, 1);
          continue
        }
        let i = d(Math.min(1, r * 4), 2) * (1 - h(Math.max(0, (r - .3) / .7)));
        n.sprite.scale.set(n.size * i * 1.5, n.size * i * .8), n.sprite.alpha = Math.min(1, i * 1.2)
      }
    }
    fizzle() {
      let e = this.chest(),
        t = e.scale,
        n = I();
      this.ctx.fx.particles.burst(10, () => {
        let r = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 50) * t;
        return {
          texture: n,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 2,
          life: .35,
          scaleFrom: .12 * t,
          scaleTo: .02 * t,
          alphaFrom: .8,
          alphaTo: 0,
          ...Z(),
          depthScale: t
        }
      })
    }
  };

function X(e) {
  return e === 16777215 ? `add` : `normal`
}

function Z() {
  let e = O(K.pastel);
  return {
    tint: e,
    blend: X(e)
  }
}

function Q(e, t, n, r, i) {
  let a = new R(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
var $ = {
  ...i,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 96) * .8
  },
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new Y(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: i
    }) {
      e.ring(t.pos, i, n.radio ?? 170, {
        gap: 0,
        fill: .2,
        sector: r.arco / 2
      })
    },
    wouldHit: e => D(e, r.contacto).some(t => n(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 170))
  }
};
export {
  $ as
  default
};
