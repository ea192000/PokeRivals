import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n
} from "/js/rules/regions.js";
import {
  D as r,
  H as i,
  U as a,
  V as o,
  l as s,
  o as c,
  t as l,
  vt as u
} from "/js/game/curves.js";
import {
  _ as d,
  d as f,
  g as p,
  i as m,
  t as h,
  u as g
} from "/js/game/textures.js";
import {
  u as _
} from "/js/game/indicator-shapes.js";
import {
  d as v
} from "/js/rules/rules.js";
import {
  t as y
} from "/js/game/psychic-aura.js";
import {
  t as b
} from "/js/game/battle-events.js";
import {
  n as x
} from "/js/game/visual-random.js";
import {
  n as S
} from "/js/game/water-puddle.js";
import {
  s as C
} from "/js/effects/superpower-shapes.js";
import {
  a as w,
  i as T,
  r as E
} from "/js/effects/superpower-art.js";
import {
  t as D
} from "/js/effects/ki-chop.js";
import {
  i as O,
  r as k
} from "/js/effects/bug-buzz-shapes.js";
import {
  n as A
} from "/js/effects/visual-clock.js";
var j = `
${g}
${m}
// película fina: rosa, celeste, violeta y oro según la fase
vec3 thinFilm(float ph) {
  return 0.55 + 0.45 * cos(6.2831 * (ph + vec3(0.0, 0.33, 0.67)));
}
// celdas (facetas): distancia al borde de la celda más cercana
float facets(vec2 p, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(noise(i + g + seed), noise(i + g + seed + 17.3));
      float d = length(g + o - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}
const vec3 MIRROR_PINK = vec3(1.0, 0.56, 0.9);
const vec3 MIRROR_CORE = vec3(1.0, 0.95, 1.0);
const vec3 KI_RED = vec3(0.78, 0.19, 0.10);
const vec3 KI_ORANGE = vec3(1.0, 0.42, 0.12);
const vec3 KI_AMBER = vec3(1.0, 0.68, 0.26);
const vec3 KI_CORE = vec3(1.0, 0.96, 0.86);
`,
  M = new Uint32Array([0, 1, 2, 0, 2, 3]),
  N = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;   // 0..1 se forma
uniform float uFlare;   // 0..1 se dispara (todo se enciende)
uniform float uShatter; // 0..1 se rompe (grietas que se abren y pedazos que se apagan)
uniform vec2 uCrack;    // de dónde se rompe (dirección en el quad)
uniform float uAlpha;
uniform vec4 uColor;

${j}

void main() {
  vec2 uv = vUV;
  float r = length(uv);
  float n = fbm(uv * 2.2 + vec2(uSeed, uTime * 0.6));
  float rr = r + (n - 0.5) * 0.08;
  // el casco: casi invisible al medio, denso hacia el borde, que se disuelve sin línea
  float shell = smoothstep(0.35, 0.96, rr) * (1.0 - smoothstep(0.96, 1.12, rr));
  float inside = 1.0 - smoothstep(0.9, 1.08, rr);
  // facetas que titilan (el vidrio)
  float fc = facets(uv * 4.2 + vec2(0.0, uTime * 0.25), uSeed);
  float edges = 1.0 - smoothstep(0.0, 0.09, fc);
  float tw = 0.5 + 0.5 * sin(uTime * 9.0 + noise(floor(uv * 4.2) + uSeed) * 40.0);
  // película fina que corre según el ángulo y el tiempo
  float ph = atan(uv.y, uv.x) / 6.2831 + rr * 0.6 - uTime * 0.35 + n * 0.3;
  vec3 film = thinFilm(ph);
  // brillo especular: una banda diagonal que cruza el velo
  float sweep = fract(uTime * 0.55 + uSeed * 0.1) * 3.2 - 1.6;
  float spec = exp(-pow((uv.x * 0.7 - uv.y * 0.7 - sweep) / 0.12, 2.0)) * inside;
  // grietas: desde uCrack, se abren con uShatter
  float crackD = length(uv - uCrack * 0.9);
  float crackFront = uShatter * 2.4;
  float crack = edges * smoothstep(crackFront, crackFront - 0.4, crackD) * step(0.001, uShatter);
  float lost = smoothstep(0.25, 1.0, uShatter) * (0.6 + 0.4 * noise(floor(uv * 4.2) + 3.1));
  float k = uPower * (1.0 - lost) * uAlpha;
  float body = (shell * 0.55 + edges * 0.35 * tw * inside + spec * 0.5) * k;
  vec3 col = mix(film * MIRROR_PINK, film, 0.55) * body;
  vec3 add = MIRROR_CORE * (spec * 0.45 + edges * tw * 0.12 * inside) * k;
  // al dispararse: el velo entero se enciende
  float flare = uFlare * inside * (0.5 + 0.5 * shell) * uAlpha;
  add += mix(MIRROR_PINK, MIRROR_CORE, 0.6) * flare * 0.8;
  // grietas brillantes
  add += MIRROR_CORE * crack * (1.0 - lost) * uAlpha * 0.9;
  float a = clamp(body * 0.7 + flare * 0.35 + crack * 0.3 * uAlpha, 0.0, 0.85);
  finalColor = vec4(col * 0.8 + add, a) * uColor;
}
`,
  P = 1.2,
  F = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = P;
      this.geometry = new d({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1.2, -1.2, r, -1.2, r, r, -1.2, r]),
        indices: M.slice()
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: N,
          name: `mirror-veil`
        },
        resources: {
          mirrorVeilUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uPower: {
              value: 0,
              type: `f32`
            },
            uFlare: {
              value: 0,
              type: `f32`
            },
            uShatter: {
              value: 0,
              type: `f32`
            },
            uCrack: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.mirrorVeilUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && (e.power > .002 || e.flare > .002);
      if (this.mesh.visible = t, !t) return;
      let n = P,
        r = e.cx - e.rx * n,
        i = e.cx + e.rx * n,
        a = e.cy - e.ry * n,
        o = e.cy + e.ry * n;
      this.geometry.positions = new Float32Array([r, a, i, a, i, o, r, o]);
      let s = this.u;
      s.uTime = e.time, s.uPower = e.power, s.uFlare = e.flare, s.uShatter = e.shatter, s.uCrack[0] = e.crackX, s.uCrack[1] = e.crackY, s.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  I = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uGrid;
uniform vec2 uDir;
uniform float uArco;
uniform float uR;
uniform float uFront;   // radio del frente (mundo)
uniform float uFade;    // 0..1 se apaga
uniform float uMode;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${j}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(uDir.x * wp.y - uDir.y * wp.x, dot(uDir, wp));
  float da = abs(ang) - uArco * 0.5;
  float sd = max(d * sin(clamp(da, -1.5707, 1.5707)), d - uR);
  float nz = fbm(wp * 0.08 + uSeed + vec2(uTime * 0.7, -uTime * 0.4));
  float mask = 1.0 - smoothstep(-10.0, 3.0, sd + (nz - 0.5) * 9.0);
  mask *= smoothstep(0.0, 10.0, d + 2.0);
  mask *= 1.0 - smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y)));
  float x = (d - uFront) / (6.0 + uFront * 0.05);
  float band = exp(-x * x);
  float behind = x < 0.0 ? exp(x * 0.4) : 0.0;
  // vetas que corren hacia afuera dentro del cono
  float streak = smoothstep(0.55, 0.9, noise(vec2(ang * 14.0 + uSeed, d * 0.06 - uTime * 9.0)));
  float lit = (band * 0.9 + behind * (0.25 + 0.5 * streak)) * (1.0 - uFade) * mask * uAlpha;
  float core = pow(band, 3.0) * (1.0 - uFade) * mask * uAlpha;
  vec3 col;
  if (uMode < 0.5) {
    col = mix(KI_RED, KI_ORANGE, clamp(band + streak * 0.5, 0.0, 1.0));
    col = mix(col, KI_AMBER, streak * band);
    col = col * lit + KI_CORE * core * 0.7;
  } else {
    vec3 film = thinFilm(ang * 0.6 + d * 0.012 - uTime * 0.8);
    float fc = facets(wp * 0.09 + vec2(uTime * 0.3, 0.0), uSeed);
    float edges = 1.0 - smoothstep(0.0, 0.1, fc);
    col = mix(film * MIRROR_PINK, film, 0.5) * lit * (0.7 + 0.5 * edges) + MIRROR_CORE * core * 0.8;
  }
  finalColor = vec4(col, clamp(lit * 0.7, 0.0, 0.8)) * uColor;
}
`,
  L = 26,
  R = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n, r = Math.random() * 50) {
      let i = S({
        x: 0,
        z: 0
      }, 1, 0, L);
      this.geometry = new d({
        positions: i.positions,
        uvs: i.uvs,
        indices: i.indices
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: I,
          name: `return-cone`
        },
        resources: {
          returnConeUniforms: {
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
            uFront: {
              value: 0,
              type: `f32`
            },
            uFade: {
              value: 0,
              type: `f32`
            },
            uMode: {
              value: n,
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
      }), this.u = this.shader.resources.returnConeUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.fade < 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * 1.15 + 12;
      this.geometry.positions = S(e.origen, n, e.camX, L).positions;
      let r = this.u;
      r.uTime = e.time, r.uGrid = n, r.uDir[0] = e.dir.x, r.uDir[1] = e.dir.z, r.uArco = e.arco, r.uR = e.radio, r.uFront = e.front, r.uFade = e.fade, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  z = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uForce;
uniform float uAlpha;
uniform vec4 uColor;

${j}

void main() {
  vec2 q = vUV;
  float n = fbm(vec2(q.x * 2.6 + uSeed, q.y * 2.6 - uTime * 2.4));
  float r = length(q * vec2(0.9, 1.0)) + (n - 0.5) * 0.2;
  float body = 1.0 - smoothstep(0.72, 1.0, r);
  float rim = exp(-pow((r - 0.66) / 0.12, 2.0));
  float fc = facets(q * 3.4 + vec2(uTime * 0.8, 0.0), uSeed);
  float edges = 1.0 - smoothstep(0.0, 0.1, fc);
  vec3 film = thinFilm(q.x * 0.5 + q.y * 0.3 - uTime * 1.2 + n * 0.4);
  float k = uForce * uAlpha * (1.0 - 0.35 * smoothstep(0.4, 0.95, abs(q.x)));
  float dens = (0.08 + 0.55 * rim + 0.3 * edges * (0.4 + 0.6 * rim)) * body;
  float a = clamp(dens * k, 0.0, 0.7);
  vec3 col = mix(film * MIRROR_PINK, film, 0.55);
  vec3 add = MIRROR_CORE * (pow(rim, 3.0) * 0.6 + edges * 0.15) * body * k;
  finalColor = vec4(col * a + add, a) * uColor;
}
`,
  B = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = O({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 1, 0, 0);
      this.geometry = new d({
        positions: r.positions,
        uvs: r.uvs,
        indices: k()
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: z,
          name: `mirror-wave`
        },
        resources: {
          mirrorWaveUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uForce: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.mirrorWaveUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.frente > 0 && e.force * e.alpha > .002;
      this.mesh.visible = t, t && (this.geometry.positions = O(e.origen, e.dir, e.frente, e.arco, e.pecho, e.camX).positions, this.u.uTime = e.time, this.u.uForce = e.force, this.u.uAlpha = e.alpha)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  V = {
    viaje: a,
    inicio: 14,
    puno: 22,
    domo: 48,
    domoT: .3,
    veloAncho: .75,
    veloAlto: .78,
    conoApaga: .22,
    cartelArriba: 22
  },
  H = {
    counter: {
      motas: [D.orange, D.amber, D.red, D.hot],
      tinte: 16766640,
      destello: 16754784,
      cartel: 16756848
    },
    "mirror-coat": {
      motas: [16748518, 8382719, 13214463, 16773288],
      tinte: 16769275,
      destello: 16765172,
      cartel: 16751852
    }
  },
  U = 9279398,
  W = class {
    ctx;
    regla;
    caster;
    id;
    pal;
    kiAura;
    psyAura;
    veil;
    fist;
    dome;
    wave;
    cone;
    acc = {
      brasas: 0,
      latido: 0
    };
    soltarOyente;
    time = 0;
    e = -1;
    flare = 0;
    absorbe = 0;
    hitsVistos;
    crack = {
      x: 1,
      y: 0
    };
    impacto = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.id = t.tipo, this.pal = H[this.id];
      let n = this.id === `mirror-coat`;
      this.kiAura = n ? null : new E, this.psyAura = n ? new y : null, this.veil = n ? new F : null, this.fist = n ? null : new w, this.dome = n ? null : new T, this.wave = n ? new B : null, this.cone = new R(+!!n), e.fx.floor.addChild(this.cone.mesh);
      for (let t of [this.psyAura?.mesh, this.kiAura?.mesh, this.veil?.mesh, this.wave?.mesh, this.fist?.mesh, this.dome?.mesh]) t && e.fx.world.addChild(t);
      this.hitsVistos = this.caster.hitsTaken, this.soltarOyente = u(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      switch (this.time += e, this.regla.e >= 0 && (this.e = A(this.e < 0 ? this.regla.e : this.e, this.regla.e, this.regla.fase !== `devuelve`, e)), this.flare = Math.max(0, this.flare - e / .3), this.regla.fase) {
        case `pose`:
          this.updatePose(e);
          break;
        case `postura`:
          this.updatePostura(e);
          break;
        case `devuelve`:
          this.updateDevuelve(e);
          break;
        case `recupera`:
          this.updateRecupera();
          break;
        case `expuesto`:
          this.updateExpuesto();
          break;
        case `roto`:
          this.updateRoto()
      }
      this.drawConeAndWave(), this.drawDome();
      let t = !this.impacto || this.time - this.impacto.start >= V.domoT,
        n = this.e < 0 || this.e >= V.viaje[this.id] + V.conoApaga;
      return this.regla.terminada && t && n
    }
    destroy() {
      this.soltarOyente(), this.soltarVista(), this.kiAura?.destroy(), this.psyAura?.destroy(), this.veil?.destroy(), this.fist?.destroy(), this.dome?.destroy(), this.wave?.destroy(), this.cone.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase` || e.proceso !== this.regla.id) return;
      let t = this.caster;
      switch (e.nombre) {
        case `postura`:
          this.hitsVistos = t.hitsTaken;
          return;
        case `devuelve`:
          t.flashTint(16777215, i.reaccion + .06), this.ctx.fx.flash(this.pal.destello, .1, .12), this.ctx.fx.shake(4, .12);
          {
            let e = r(t);
            this.ctx.fx.floatingText({
              x: e.x,
              y: e.y - V.cartelArriba * t.depthScale
            }, b()[this.id === `mirror-coat` ? `mantoEspejo` : `contraataque`], this.pal.cartel, t.depthScale)
          }
          this.flare = 1;
          return;
        case `suelta`:
          t.setSquash(.88, 1.1), this.ctx.fx.shake(this.id === `counter` ? 8 : 6, .22);
          return;
        case `golpe`:
          if (!e.a || !e.en) return;
          this.impacto = {
            at: e.en,
            start: this.time
          }, this.burstAt(e.a, 1), this.ctx.fx.shake(10, .26);
          return;
        case `expuesto`:
          t.flashTint(U, i.expuesto);
          return;
        case `roto`:
          this.crack = this.screenDir(), this.burstAtBody(.6), this.soltarVista();
          return;
        case `fin`:
          this.soltarVista();
          return
      }
    }
    updatePose(e) {
      let t = s(this.regla.t, 0, i.pose);
      this.caster.setSquash(1 + .06 * t, 1 - .05 * t), this.drawGuard(.5 * t, 0, 0, e)
    }
    updatePostura(e) {
      let t = this.caster;
      t.hitsTaken > this.hitsVistos && (this.hitsVistos = t.hitsTaken, this.absorbe = 1, this.burstAtBody(.3)), this.absorbe = Math.max(0, this.absorbe - e / .2);
      let n = .5 + .5 * Math.sin(this.time * 14);
      t.setSquash(1.06 + .015 * n, .95 - .01 * n), this.drawGuard(1, .25 + .35 * n + .6 * this.absorbe, 0, e)
    }
    updateDevuelve(e) {
      let t = this.caster,
        n = this.regla;
      if (n.t < i.reaccion) {
        let r = n.t / i.reaccion;
        t.setSquash(1.1 - .04 * r, .92), this.drawGuard(1, 1, 0, e), this.fist && this.drawFist(0, 1, 0, .4 + .6 * r)
      } else {
        let r = V.viaje[this.id],
          i = l(n.e / r);
        this.fist && this.drawFist(i, 1 - l((n.e - r) / .12), l((n.e - r) / .12), 1);
        let a = c(l(n.e / .2));
        t.setSquash(.88 + .12 * a, 1.1 - .1 * a), this.drawGuard(1 - .5 * i, .6, 0, e)
      }
    }
    updateRecupera() {
      let e = s(this.regla.t, 0, i.recupera);
      this.drawGuard(.5 * (1 - e), 0, e, 0), this.fist?.hide()
    }
    updateExpuesto() {
      let e = this.caster,
        t = s(this.regla.t, 0, i.expuesto),
        n = c(t);
      e.setSquash(1.04 - .08 * Math.sin(Math.PI * n), .96 + .02 * n), this.drawGuard(1 - t, 0, Math.min(1, .4 + t), 0)
    }
    updateRoto() {
      let e = s(this.regla.t, 0, i.rotura);
      this.drawGuard(1 - e * .5, 0, .5 + .5 * e, 0, e)
    }
    soltarVista() {
      this.kiAura?.hide(), this.psyAura && (this.psyAura.mesh.visible = !1), this.veil?.hide(), this.fist?.hide(), this.caster.isAlive && !this.caster.isRetired && this.caster.setSquash(1)
    }
    drawGuard(e, t, n, r, i = 0) {
      let a = this.caster;
      if (!a.isAlive || a.isRetired) return;
      let o = a.spriteScreenCenter,
        s = a.renderScale;
      if (this.kiAura && (this.kiAura.draw({
          cx: o.x,
          cy: o.y,
          scaleX: s.x,
          scaleY: s.y,
          texture: a.currentTexture,
          time: this.time,
          power: Math.max(0, e),
          pulse: l(t + this.flare),
          sputter: Math.max(n, i),
          windX: 0,
          windY: 0,
          alpha: 1
        }), this.kiAura.mesh.zIndex = a.container.zIndex + .001, r > 0 && e > .3 && n < .5 && this.emitBrasas(r, e)), this.psyAura && (this.psyAura.draw({
          cx: o.x,
          cy: o.y,
          scaleX: s.x,
          scaleY: s.y,
          texture: a.currentTexture,
          time: this.time,
          power: .5 * e * (1 - n),
          alpha: 1 - i
        }), this.psyAura.mesh.zIndex = a.container.zIndex - .001), this.veil) {
        let r = a.currentTexture,
          o = r.frame.width * Math.abs(s.x),
          c = r.frame.height * Math.abs(s.y),
          u = a.bodyScreenPoint;
        this.veil.draw({
          cx: u.x,
          cy: u.y,
          rx: Math.max(18 * a.depthScale, o * V.veloAncho),
          ry: Math.max(18 * a.depthScale, c * V.veloAlto),
          time: this.time,
          power: Math.max(0, e) * (1 - .7 * n),
          flare: l(this.flare + t * .25),
          shatter: i,
          crackX: this.crack.x,
          crackY: this.crack.y,
          alpha: 1
        }), this.veil.mesh.zIndex = a.container.zIndex + .002
      }
    }
    drawFist(e, t, r, i) {
      if (!this.fist) return;
      let a = this.ctx.fx.camX,
        {
          origen: s,
          dir: l
        } = this.regla,
        u = V.inicio + (o.counter.radio * .8 - V.inicio) * c(e),
        d = {
          x: s.x + l.x * u,
          z: s.z + l.z * u
        },
        f = n(d.x, d.z, a),
        p = n(d.x + l.x, d.z + l.z, a),
        m = this.caster.isAlive ? this.caster.bodyScreenPoint.y - this.caster.container.y : -18 * f.scale,
        h = n(this.caster.x, this.caster.z, a).scale || 1;
      this.fist.draw({
        x: f.sx,
        y: f.sy + m * (f.scale / h),
        radius: V.puno * f.scale,
        ejes: C(p.sx - f.sx, p.sy - f.sy, f.scale, l.z),
        mirror: l.x >= 0 ? 1 : -1,
        power: Math.max(0, t),
        smear: e < 1 ? .8 * (1 - e) + .2 : 0,
        burst: r,
        heat: i,
        time: this.time,
        alpha: 1 - r
      }), this.fist.mesh.zIndex = Math.max(this.caster.container.zIndex, -d.z) + .002
    }
    drawConeAndWave() {
      let e = this.regla;
      if (this.e < 0) {
        this.cone.hide(), this.wave?.hide();
        return
      }
      let t = V.viaje[this.id],
        n = o[this.id],
        r = l((this.e - t) / V.conoApaga),
        i = e.frente();
      if (this.cone.draw({
          origen: e.origen,
          dir: e.dir,
          arco: n.arco,
          radio: n.radio,
          camX: this.ctx.fx.camX,
          time: this.time,
          front: i,
          fade: r,
          alpha: 1
        }), this.wave) {
        let t = this.caster.isAlive ? Math.max(8, Math.min(40, (this.caster.feetScreenPoint.y - this.caster.bodyScreenPoint.y) / (this.caster.depthScale || 1))) : 18;
        this.wave.draw({
          origen: e.origen,
          dir: e.dir,
          frente: i,
          arco: n.arco,
          pecho: t,
          camX: this.ctx.fx.camX,
          time: this.time,
          force: 1 - r,
          alpha: 1
        })
      }
    }
    drawDome() {
      if (!this.dome || !this.impacto) return;
      let e = this.time - this.impacto.start;
      if (e >= V.domoT) {
        this.dome.hide();
        return
      }
      let t = this.impacto.at,
        r = n(t.x, t.z, this.ctx.fx.camX),
        i = this.caster.isAlive ? this.caster.bodyScreenPoint.y - this.caster.container.y : -18 * r.scale,
        a = this.screenDir();
      this.dome.draw({
        x: r.sx,
        y: r.sy + i,
        radius: V.domo * r.scale,
        dirX: a.x,
        dirY: a.y,
        stretch: 1 + .5 * Math.abs(a.x),
        k: e / V.domoT,
        time: this.time,
        alpha: 1
      })
    }
    screenDir() {
      let e = this.ctx.fx.camX,
        {
          origen: t,
          dir: r
        } = this.regla,
        i = n(t.x, t.z, e),
        a = n(t.x + r.x * 10, t.z + r.z * 10, e),
        o = Math.hypot(a.sx - i.sx, a.sy - i.sy) || 1;
      return {
        x: (a.sx - i.sx) / o,
        y: (a.sy - i.sy) / o
      }
    }
    emitBrasas(e, t) {
      let n = h(),
        r = this.caster,
        i = r.depthScale,
        a = r.feetScreenPoint;
      for (this.acc.brasas += e * 40 * t; this.acc.brasas >= 1;) --this.acc.brasas, this.ctx.fx.particles.spawn({
        texture: n.spark,
        x: a.x + (Math.random() - .5) * 30 * i,
        y: a.y - Math.random() * 10 * i,
        vx: (Math.random() - .5) * 20 * i,
        vy: -(60 + Math.random() * 70) * i,
        drag: 1,
        life: .4 + Math.random() * .3,
        scaleFrom: .16 * i,
        scaleTo: .03 * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: x(this.pal.motas),
        blend: `add`,
        depthScale: i
      });
      this.acc.latido += e, this.acc.latido >= .18 && (this.acc.latido = 0, this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: a.x,
        y: a.y,
        life: .26,
        scaleFrom: .2 * i,
        scaleTo: .9 * i,
        alphaFrom: .55,
        alphaTo: 0,
        tint: D.orange,
        blend: `add`,
        stretch: 2.2,
        depthScale: i
      }))
    }
    burstAtBody(e) {
      this.caster.isAlive && !this.caster.isRetired && this.burstAt(this.caster, e)
    }
    burstAt(e, t) {
      let n = h(),
        r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.ctx.fx.particles,
        o = this.pal.motas[0];
      a.spawn({
        texture: n.glow,
        x: r.x,
        y: r.y,
        life: .28,
        scaleFrom: .4 * i * t,
        scaleTo: 1.7 * i * t,
        alphaFrom: .85,
        alphaTo: 0,
        tint: o,
        blend: `add`,
        depthScale: i
      }), a.spawn({
        texture: n.ring,
        x: r.x,
        y: r.y,
        life: .24,
        scaleFrom: .2 * i,
        scaleTo: 1.5 * i * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: this.pal.motas[1],
        blend: `add`,
        depthScale: i
      });
      let s = this.id === `mirror-coat`;
      a.burst(Math.round(26 * t), () => {
        let e = Math.random() * Math.PI * 2,
          a = (160 + Math.random() * 240) * i * t;
        return {
          texture: s && Math.random() < .5 ? n.spark : n.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .75,
          drag: 3.2,
          life: .22 + Math.random() * .16,
          scaleFrom: .3 * i,
          scaleTo: .05 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: x(this.pal.motas),
          blend: `add`,
          faceVelocity: !0,
          stretch: s ? 1.4 : 2.4,
          rotation: Math.random() * 6,
          depthScale: i
        }
      })
    }
  },
  G = {
    cast: (e, t, n, r) => v(e, t, n, r, t => e.fx.add(new W(e, t))),
    indicator: _(2, () => !0)
  };
export {
  G as t
};
