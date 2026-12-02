import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n,
  uo as r
} from "/js/rules/regions.js";
import {
  a as i,
  l as a,
  o,
  r as s,
  vt as c
} from "/js/game/curves.js";
import {
  s as l
} from "/js/engine/filter.js";
import {
  _ as u,
  d,
  g as f,
  t as p,
  u as m
} from "/js/game/textures.js";
import {
  t as h
} from "/js/game/visual-random.js";
import {
  i as g,
  n as _
} from "/js/rules/bite-rule.js";
var v = .42;

function y(e) {
  let t = Math.hypot(e.x, e.z),
    n = t > 1e-9 && Number.isFinite(t) ? e.x / t : 1,
    r = t > 1e-9 && Number.isFinite(t) ? e.z / t : 0,
    i = Math.abs(n);
  return {
    lado: n < 0 ? -1 : 1,
    perfil: i,
    haciaCamara: -r,
    escorzo: v + .5800000000000001 * i
  }
}
var b = 1.35,
  x = {
    back: 3.3,
    front: 3.5,
    down: 2.7,
    up: 4.2
  };

function S(e) {
  let {
    back: t,
    front: n,
    down: r,
    up: i
  } = x, a = [
    [-t, -r],
    [n, -r],
    [n, i],
    [-t, i]
  ], o = new Float32Array(8), s = new Float32Array(8);
  return a.forEach(([t, n], r) => {
    o[r * 2] = e.x + t * e.lado * e.r, o[r * 2 + 1] = e.y - n * e.r, s[r * 2] = t, s[r * 2 + 1] = n
  }), {
    positions: o,
    uvs: s
  }
}
var C = {
    smoke: [.018, .018, .024],
    smokeLight: [.3, .32, .37],
    boneDark: [.5, .52, .57],
    bone: [.94, .95, .97],
    glow: [.62, .68, .8]
  },
  w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uOpen;
uniform float uPerfil;
uniform float uToward;
uniform float uEscorzo;
uniform float uTime;
uniform float uSeed;
uniform float uFlash;
uniform float uDissolve;
uniform float uAlpha;
uniform float uMouthInk;
uniform vec3 uSmoke;
uniform vec3 uSmokeLight;
uniform vec3 uBoneDark;
uniform vec3 uBone;
uniform vec3 uGlow;
uniform vec4 uColor;

${m}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 1.7) * 0.27 + noise(p * 4.07 + 5.3) * 0.15 + noise(p * 8.1 + 2.9) * 0.08;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

// Una fila de colmillos: x a lo largo de la encía, y desde la encía hacia adentro de la boca. Cada
// colmillo es una cuña curva separada de la siguiente (entre medio queda el negro de la boca): solo
// se dibujan los que nacen entre x0 y x1, enteros. Devuelve la máscara (bordes blandos: soft los
// ensancha para el brillo) y en .y lo cerca de la punta.
vec2 teeth(float x, float y, float len, float count, float phase, float x0, float x1, float canine, float soft) {
  float k = x * count + phase;
  float id = floor(k);
  float xc = (id + 0.5 - phase) / count;
  if (xc < x0 || xc > x1) return vec2(0.0);
  float L = len * (0.65 + 0.35 * hash(vec2(id, uSeed)));
  float big = exp(-pow((xc - canine) * 2.4, 2.0));
  L *= 1.0 + 0.9 * big;
  float w0 = 0.085 + 0.05 * big;
  float yy = clamp(y / L, 0.0, 1.0);
  float hw = w0 * pow(1.0 - yy, 0.75);
  float dx = abs(x - xc);
  float m = smoothstep(-0.012 - soft, 0.012, hw - dx) * smoothstep(-0.05 - soft, 0.0, y) * smoothstep(0.02 + soft, -0.01, y - L);
  return vec2(m, yy);
}

void main() {
  vec2 P = vUV;
  float t = uTime;
  // el humo se arremolina y sube: un campo que tuerce a otro
  vec2 wv = vec2(fbm(P * 0.8 + vec2(0.0, -t * 0.7) + uSeed), fbm(P * 0.8 + vec2(4.3, -t * 0.55) - uSeed));
  vec2 Q = P + (wv - 0.5) * (0.55 + uDissolve * 1.6) + vec2(0.0, -uDissolve * 0.8);
  vec2 T = P + (wv - 0.5) * 0.09; // los colmillos tiemblan apenas: se leen sólidos dentro del humo
  float n = fbm(P * 1.5 + vec2(0.0, -t * 1.3) + wv * 1.6);
  float n2 = fbm(P * 3.2 + vec2(t * 0.3, -t * 2.0) + wv * 2.4);
  float gap = 0.17;

  // ---------- de perfil: bisagra atrás, punta hacia el rival ----------
  float a = uOpen * 0.62;
  float Lj = 2.75;
  vec2 H = vec2(-1.35, 0.05);
  vec2 S = vec2(Q.x / uEscorzo, Q.y);
  vec2 St = vec2(T.x / uEscorzo, T.y);
  vec2 qu = rot(-a) * (S - H);
  vec2 ql = rot(a) * (S - H);
  float tU = mix(1.45, 0.4, smoothstep(0.0, Lj, qu.x));
  float inU = min(min(qu.y - gap, gap + tU - qu.y), min(qu.x + 0.8, Lj - qu.x));
  float tL = mix(0.8, 0.3, smoothstep(0.0, Lj, ql.x));
  float inL = min(min(-ql.y - gap, gap + tL + ql.y), min(ql.x + 0.5, Lj * 0.93 - ql.x));
  float skull = 1.3 - length((S - H - vec2(-0.3, 0.6)) * vec2(0.85, 1.0));
  float sideBody = max(max(inU, inL), skull);
  vec2 dm = S - H;
  float ang = atan(dm.y, dm.x);
  float sideMouth = smoothstep(a + 0.03, max(a - 0.12, 0.0), abs(ang)) * smoothstep(Lj * 0.98, Lj * 0.75, length(dm))
    * smoothstep(0.1, 0.4, dm.x) * smoothstep(0.02, 0.12, uOpen);
  vec2 tu = rot(-a) * (St - H);
  vec2 tl = rot(a) * (St - H);
  vec2 sTop = teeth(tu.x, gap - tu.y, 0.52, 2.8, 0.0, 0.5, Lj - 0.15, Lj - 0.75, 0.0);
  vec2 sBot = teeth(tl.x, tl.y + gap, 0.44, 2.8, 0.5, 0.55, Lj * 0.93 - 0.15, Lj - 1.0, 0.0);
  float sGlow = teeth(tu.x, gap - tu.y, 0.52, 2.8, 0.0, 0.5, Lj - 0.15, Lj - 0.75, 0.07).x + teeth(tl.x, tl.y + gap, 0.44, 2.8, 0.5, 0.55, Lj * 0.93 - 0.15, Lj - 1.0, 0.07).x;
  float sEye = 1.0 - length((tu - vec2(0.55, gap + 0.95)) * vec2(3.4, 8.0));

  // ---------- de frente (hacia la cámara) o de nuca (hacia el fondo) ----------
  float Wm = 1.3;
  float Hm = 0.16 + uOpen * 1.0;
  float frontMouthSdf = 1.0 - length(Q / vec2(Wm, Hm));
  float frontBody = 1.0 - length((Q - vec2(0.0, 0.3 + uOpen * 0.3)) / vec2(2.05, 1.6 + uOpen * 0.55));
  float xr = clamp(T.x / Wm, -1.0, 1.0);
  float yTop = Hm * sqrt(max(0.0, 1.0 - xr * xr));
  float ax = abs(T.x);
  vec2 fTop = teeth(ax, yTop - T.y, 0.5, 2.6, 0.0, 0.0, Wm * 0.95, Wm * 0.6, 0.0);
  vec2 fBot = teeth(ax, T.y + yTop, 0.42, 2.6, 0.5, 0.0, Wm * 0.9, Wm * 0.38, 0.0);
  float fGlow = teeth(ax, yTop - T.y, 0.5, 2.6, 0.0, 0.0, Wm * 0.95, Wm * 0.6, 0.07).x + teeth(ax, T.y + yTop, 0.42, 2.6, 0.5, 0.0, Wm * 0.9, Wm * 0.38, 0.07).x;
  float fEye = 1.0 - length((vec2(ax, T.y) - vec2(0.62, Hm + 0.62)) * vec2(5.0, 9.0));
  // de nuca: la boca, los colmillos y los ojos quedan del otro lado
  float faceVis = smoothstep(-0.45, 0.25, uToward);
  float frontMouth = smoothstep(-0.02, 0.1, frontMouthSdf) * smoothstep(0.02, 0.12, uOpen) * faceVis;

  // ---------- mezcla de las vistas ----------
  float w = uPerfil;
  float body = mix(frontBody, sideBody, w);
  float mouth = mix(frontMouth, sideMouth, w);
  vec2 top = mix(fTop * faceVis, sTop, w);
  vec2 bot = mix(fBot * faceVis, sBot, w);
  // de nuca los colmillos casi no se ven, tampoco los del perfil que se mezcla
  float away = mix(1.0, 0.3, smoothstep(0.2, 0.9, -uToward));
  float fang = clamp(top.x + bot.x, 0.0, 1.0) * away;
  float tip = max(top.y * top.x, bot.y * bot.x) / max(fang, 1e-3);
  float glowT = clamp(mix(fGlow * faceVis, sGlow, w), 0.0, 1.0) * away;
  float eye = clamp(mix(fEye * faceVis, sEye, w), 0.0, 1.0);

  // humo: el cuerpo con el borde comido por el ruido, y jirones que se escapan alrededor
  float dens = smoothstep(-0.25, 0.4, body + (n - 0.5) * 1.1);
  float wisp = smoothstep(0.52, 0.82, fbm(P * 1.1 + vec2(0.0, -t * 1.0) + wv * 2.2)) * smoothstep(-1.5, -0.1, body) * 0.75;
  dens = max(dens, wisp);
  float vanish = smoothstep(0.0, 1.0, uDissolve * 1.4 - (n - 0.5) * 0.8);
  dens *= 1.0 - vanish;
  fang *= 1.0 - smoothstep(0.0, 0.6, uDissolve);
  mouth *= 1.0 - smoothstep(0.0, 0.5, uDissolve);
  eye *= 1.0 - smoothstep(0.0, 0.4, uDissolve);

  // se apaga antes del borde del quad
  float edge = min(min(P.x + ${x.back.toFixed(2)}, ${x.front.toFixed(2)} - P.x), min(P.y + ${x.down.toFixed(2)}, ${x.up.toFixed(2)} - P.y));
  float fall = smoothstep(0.0, 0.7, edge);
  dens *= fall;
  fang *= fall;

  // color: negro con grises fríos donde el humo se adelgaza y arriba (la luz viene de arriba)
  float hl = smoothstep(0.5, 0.85, n2) * (1.0 - dens * 0.55) * (0.6 + 0.4 * smoothstep(-1.0, 2.0, P.y));
  vec3 col = mix(uSmoke, uSmokeLight, hl * 0.75);
  float alpha = dens * 0.94;
  col = mix(col, vec3(0.0), mouth * uMouthInk);
  alpha = max(alpha, mouth * 0.97 * fall * uMouthInk);
  vec3 bone = mix(uBoneDark, uBone, smoothstep(0.1, 0.7, tip) * (0.75 + 0.25 * noise(T * 7.0)));
  col = mix(col, bone, fang);
  alpha = max(alpha, fang);

  // brillos (suman): halo frío de los colmillos, el ojo que titila y el destello del mordisco
  float flick = 0.7 + 0.3 * noise(vec2(t * 9.0, uSeed));
  vec3 add = uGlow * (glowT * (1.0 - fang) * 0.18 + max(eye, 0.0) * 1.3 * flick) * (1.0 - vanish) * fall;
  add += vec3(1.0) * uFlash * (fang * 0.75 + dens * hl * 0.3);
  finalColor = vec4(col * alpha + add, alpha) * uAlpha * uColor;
}
`,
  T = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = C, r = Math.random() * 50) {
      let i = S({
        x: 0,
        y: 0,
        r: 1,
        lado: 1
      });
      this.geometry = new u({
        positions: i.positions,
        uvs: i.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      let a = e => ({
        value: new Float32Array(e),
        type: `vec3<f32>`
      });
      this.shader = e.from({
        gl: {
          vertex: d,
          fragment: w,
          name: `ghost-maw`
        },
        resources: {
          mawUniforms: {
            uOpen: {
              value: 0,
              type: `f32`
            },
            uPerfil: {
              value: 1,
              type: `f32`
            },
            uToward: {
              value: 0,
              type: `f32`
            },
            uEscorzo: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: r,
              type: `f32`
            },
            uFlash: {
              value: 0,
              type: `f32`
            },
            uDissolve: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uMouthInk: {
              value: n.bocaNegra ?? 1,
              type: `f32`
            },
            uSmoke: a(n.smoke),
            uSmokeLight: a(n.smokeLight),
            uBoneDark: a(n.boneDark),
            uBone: a(n.bone),
            uGlow: a(n.glow)
          }
        }
      }), this.uniforms = this.shader.resources.mawUniforms.uniforms, this.mesh = new f({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.r > .5;
      if (this.mesh.visible = t, !t) return;
      let n = S({
        x: e.x,
        y: e.y,
        r: e.r,
        lado: e.orientation.lado
      });
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.uniforms;
      r.uOpen = Math.max(0, Math.min(1.2, e.open)), r.uPerfil = e.orientation.perfil, r.uToward = e.orientation.haciaCamara, r.uEscorzo = e.orientation.escorzo, r.uTime = e.time, r.uFlash = e.flash, r.uDissolve = e.dissolve, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  E = {
    openScale: 1.12,
    growFrom: .4,
    hitStop: .1,
    grind: .24,
    dissolve: .45,
    missHold: .08,
    breakOff: .25,
    shadowW: 4.2,
    shadowH: 1.7,
    shadowAlpha: .55,
    billow: 34,
    gather: 46,
    trail: 110,
    chewEvery: .05
  },
  D = {
    black: 526347,
    dark: 1315864,
    grey: 3421757,
    cold: 11187142
  },
  O = {
    palette: C,
    humo: D,
    lanzador: 6974072,
    mordido: 5592415,
    pantalla: 0
  },
  k = {
    tamano: .6,
    sombra: .2,
    destello: .3
  },
  A = {
    palette: {
      smoke: [.62, .2, .05],
      smokeLight: [1, .68, .24],
      boneDark: [.98, .5, .1],
      bone: [1, .95, .7],
      glow: [1, .62, .2]
    },
    humo: {
      black: 11023372,
      dark: 14704670,
      grey: 16751168,
      cold: 16769162
    },
    lanzador: 16747069,
    mordido: 16742970,
    pantalla: 16742948,
    ...k
  },
  j = {
    palette: {
      smoke: [.2, .44, .72],
      smokeLight: [.72, .92, 1],
      boneDark: [.5, .78, .98],
      bone: [.96, 1, 1],
      glow: [.66, .92, 1]
    },
    humo: {
      black: 3434656,
      dark: 5937880,
      grey: 10934527,
      cold: 15661823
    },
    lanzador: 10475775,
    mordido: 12577023,
    pantalla: 10935551,
    ...k
  },
  M = {
    palette: {
      smoke: [.02, .02, .03],
      smokeLight: [.22, .22, .27],
      boneDark: [.62, .62, .66],
      bone: [.97, .96, .92],
      glow: [.78, .8, .88]
    },
    humo: D,
    lanzador: 5921382,
    mordido: 4868692,
    pantalla: 0,
    ...k,
    sombra: .35
  },
  N = {
    palette: {
      smoke: [.6, .5, .08],
      smokeLight: [1, .94, .4],
      boneDark: [.98, .84, .22],
      bone: [1, 1, .88],
      glow: [1, .96, .46]
    },
    humo: {
      black: 10125840,
      dark: 13939748,
      grey: 16770138,
      cold: 16776128
    },
    lanzador: 16769354,
    mordido: 16773754,
    pantalla: 16773242,
    ...k
  },
  P = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    maw;
    shadow = new l(p().glow);
    acc = {
      billow: 0,
      gather: 0,
      trail: 0,
      chew: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    mawTime = 0;
    mode = `forming`;
    modeStart = 0;
    orientation;
    last = {
      x: 0,
      y: 0,
      r: 0,
      floor: {
        x: 0,
        z: 0
      }
    };
    closeAt = {
      x: 0,
      y: 0,
      r: 0,
      floor: {
        x: 0,
        z: 0
      }
    };
    bitePose = {
      x: 0,
      y: 0,
      r: 0,
      floor: {
        x: 0,
        z: 0
      }
    };
    fromOpen = 0;
    fromScale = 1;
    dissolveFor = E.dissolve;
    currentOpen = 0;
    currentScale = 1;
    shadowK = 0;
    humo;
    estilo;
    constructor(e, t, n = O) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio, this.orientation = y(t.dir), this.estilo = n, this.humo = n.humo, this.maw = new T(n.palette), this.shadow.anchor.set(.5), this.shadow.tint = 0, this.shadow.visible = !1, e.fx.floor.addChild(this.shadow), e.fx.world.addChild(this.maw.mesh), this.caster.flashTint(n.lanzador, _.carga + _.zancada), this.soltarOyente = c(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get dir() {
      return this.regla.dir
    }
    get origin() {
      return this.regla.origen
    }
    get k() {
      return this.regla.k
    }
    get t() {
      return this.regla.tFase
    }
    get target() {
      return this.regla.target
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      this.mode === `biting` && this.time - this.modeStart < E.hitStop || (this.mawTime += e), (t.fase === `charge` || t.fase === `lunge`) && this.caster.isAlive && this.caster.reproject();
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      return t.fase === `charge` ? (this.orientation = y(this.dir), this.emitGather(e, this.mawAt(0))) : t.fase === `lunge` && this.emitTrail(e, this.mawAt(this.k)), this.drawMaw(e), this.drawShadow(e), t.fase === `done` && this.soltarOyente(), t.fase === `done` && this.mode === `gone` && this.shadowK <= .01
    }
    destroy() {
      this.soltarOyente(), this.maw.destroy(), this.shadow.destroy()
    }
    alFase(e) {
      switch (e) {
        case `lunge`:
          this.setMode(`lunging`);
          break;
        case `cierra`:
          this.closeAt = {
            ...this.last
          }, this.setMode(`closing`);
          break;
        case `golpe`: {
          let e = this.regla.fin?.golpe;
          if (!e) break;
          e.out.dano > 0 && e.a.flashTint(this.estilo.mordido, .22), this.impact(e.a);
          break
        }
        case `fallo`:
          this.clack();
          break;
        case `ahogo`:
        case `cae`:
          this.dissolveMaw(E.breakOff)
      }
    }
    get escalaDelHumo() {
      return this.caster.depthScale * (this.estilo.tamano ?? 1)
    }
    drawRadius(e) {
      return (this.radio + r.bodyRadius * .5) / b * e * (this.estilo.tamano ?? 1)
    }
    mawAt(e) {
      let t = this.ctx.fx.camX,
        r = g(this.origin, this.dir, this.alcance, e).centro,
        i = n(r.x, r.z, t),
        a = n(r.x + 10, r.z, t),
        o = Math.abs(a.sx - i.sx) / 10,
        s = this.caster.feetScreenPoint.y - this.caster.bodyScreenPoint.y;
      return {
        x: i.sx,
        y: i.sy - Math.max(6 * this.caster.depthScale, s),
        r: this.drawRadius(o),
        floor: r
      }
    }
    onTarget(e) {
      let t = e.bodyScreenPoint,
        r = this.ctx.fx.camX,
        i = n(e.x, e.z, r),
        a = n(e.x + 10, e.z, r),
        o = Math.abs(a.sx - i.sx) / 10;
      return {
        x: t.x,
        y: t.y,
        r: this.drawRadius(o),
        floor: e.pos
      }
    }
    setMode(e) {
      this.mode = e, this.modeStart = this.time
    }
    dissolveMaw(e) {
      this.mode !== `gone` && this.mode !== `dissolving` && (this.fromOpen = this.currentOpen, this.fromScale = this.currentScale, this.dissolveFor = e, this.setMode(`dissolving`), this.puffAway(this.last, e < E.dissolve ? 10 : 18))
    }
    drawMaw(e) {
      let t = this.time - this.modeStart;
      switch (this.mode) {
        case `forming`:
          this.drawForming(e);
          return;
        case `lunging`: {
          let t = this.mawAt(this.k);
          this.emitBillow(e, t), this.put(t, 1.1, E.openScale, {});
          return
        }
        case `closing`:
          this.drawClosing(t);
          return;
        case `biting`:
          this.drawBiting(e, t);
          return;
        case `missed`:
          this.drawMissed(t);
          return;
        case `dissolving`:
          this.drawDissolving(t);
          return;
        case `gone`:
          this.maw.hide();
          return
      }
    }
    drawForming(e) {
      let t = this.mawAt(0),
        n = i(a(this.t, 0, _.carga * .85), 1.4),
        r = E.growFrom + (E.openScale - E.growFrom) * n,
        s = o(a(this.t, _.carga * .15, _.carga * .95)) + Math.sin(this.time * 26) * .025;
      this.emitBillow(e, t), this.put(t, s, r, {
        alpha: Math.min(1, this.t / .1),
        dissolve: .6 * (1 - Math.min(1, this.t / .18))
      })
    }
    drawClosing(e) {
      let t = Math.min(1, e / _.cierre),
        n = s(t),
        r = this.target ? this.onTarget(this.target) : this.closeAt;
      this.put(F(this.closeAt, r, o(t)), 1.1 * (1 - n), E.openScale + (1 - E.openScale) * n, {})
    }
    drawBiting(e, t) {
      let n = this.target,
        r = n && n.isAlive ? this.onTarget(n) : this.bitePose;
      if (this.bitePose = r, t < E.hitStop) {
        this.put(r, 0, 1.1, {
          flash: 1 - t / E.hitStop * .3
        });
        return
      }
      let i = t - E.hitStop;
      if (i >= E.grind) {
        this.dissolveMaw(E.dissolve), this.drawMaw(0);
        return
      }
      let a = Math.abs(Math.sin(i / E.grind * Math.PI * 3)),
        o = Math.sin(this.time * 70) * .06 * r.r;
      this.put({
        ...r,
        x: r.x + o
      }, a * .16, 1.04, {
        flash: Math.max(0, .6 - i * 5)
      }), this.emitChew(e, r)
    }
    drawMissed(e) {
      e >= E.missHold ? (this.dissolveMaw(E.dissolve), this.drawMaw(0)) : this.put(this.closeAt, 0, 1, {
        flash: Math.max(0, .4 - e * 6)
      })
    }
    drawDissolving(e) {
      let t = Math.min(1, e / this.dissolveFor);
      if (t >= 1) {
        this.maw.hide(), this.mode = `gone`;
        return
      }
      let n = this.target && this.target.isAlive ? this.onTarget(this.target) : this.last;
      this.put(n, this.fromOpen + .2 * t, this.fromScale * (1 + .12 * t), {
        dissolve: o(t),
        alpha: 1 - t * t
      })
    }
    put(e, t, n, r) {
      let i = .35 * e.r * Math.max(0, Math.min(1, t));
      this.maw.draw({
        x: e.x,
        y: e.y - i,
        r: e.r * n,
        orientation: this.orientation,
        open: t,
        flash: r.flash ?? 0,
        dissolve: r.dissolve ?? 0,
        time: this.mawTime,
        alpha: r.alpha ?? 1
      }), this.last = e, this.currentOpen = t, this.currentScale = n
    }
    drawShadow(e) {
      let t = +(this.mode !== `gone` && this.mode !== `dissolving`);
      this.shadowK += (t - this.shadowK) * Math.min(1, e * (t ? 10 : 4));
      let r = this.last;
      if (r.r <= 0 || this.shadowK <= .01) {
        this.shadow.visible = !1;
        return
      }
      let i = n(r.floor.x, r.floor.z, this.ctx.fx.camX),
        a = this.shadow.texture,
        o = this.mode === `biting` ? 1.25 : 1;
      this.shadow.visible = !0, this.shadow.position.set(i.sx, i.sy), this.shadow.scale.set(E.shadowW * 2 * r.r * o / a.width, E.shadowH * 2 * r.r * o / a.height), this.shadow.alpha = E.shadowAlpha * this.shadowK * (this.estilo.sombra ?? 1)
    }
    impact(e) {
      e.reproject();
      let t = this.onTarget(e);
      this.bitePose = t, this.setMode(`biting`), this.ctx.fx.shake(14 * (this.estilo.tamano ?? 1), .42 * (this.estilo.tamano ?? 1)), this.ctx.fx.flash(this.estilo.pantalla, .45 * (this.estilo.destello ?? 1), .24);
      let n = p(),
        r = this.escalaDelHumo,
        i = this.ctx.fx.particles;
      for (let e = 0; e < 28; e++) {
        let a = e / 28 * Math.PI * 2 + h(0, .3),
          o = h(220, 420) * r;
        (e % 3 == 0 ? this.ctx.fx.smoke : i).spawn({
          texture: n.puff,
          x: t.x + Math.cos(a) * t.r * .5,
          y: t.y + Math.sin(a) * t.r * .35,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .6 - 30 * r,
          drag: 4.5,
          life: h(.6, 1),
          scaleFrom: .45 * r,
          scaleTo: 1.25 * r,
          alphaFrom: .85,
          alphaTo: 0,
          tint: e % 2 ? this.humo.black : this.humo.dark,
          rotation: h(0, 6),
          rotationSpeed: h(-1.5, 1.5),
          depthScale: r
        })
      }
      for (let e = 0; e < 14; e++) {
        let e = h(0, Math.PI * 2),
          a = h(260, 500) * r;
        i.spawn({
          texture: n.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .7,
          drag: 6,
          life: .22,
          scaleFrom: .5 * r,
          scaleTo: .12 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: this.humo.cold,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: r
        })
      }
      i.spawn({
        texture: n.ring,
        x: t.x,
        y: t.y,
        life: .3,
        scaleFrom: .4 * r,
        scaleTo: t.r * 5 / 128,
        alphaFrom: .8,
        alphaTo: 0,
        tint: this.humo.cold,
        blend: `add`,
        depthScale: r
      }), i.spawn({
        texture: n.glow,
        x: t.x,
        y: t.y,
        life: .16,
        scaleFrom: t.r * 2.6 / 128,
        scaleTo: t.r * 1.2 / 128,
        alphaFrom: .9,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: r
      }), this.burstShards(t, 10, 300)
    }
    clack() {
      this.setMode(`missed`), this.closeAt = {
        ...this.last
      };
      let e = p(),
        t = this.escalaDelHumo;
      for (let n = 0; n < 8; n++) {
        let r = n / 8 * Math.PI * 2;
        this.ctx.fx.particles.spawn({
          texture: e.puff,
          x: this.closeAt.x,
          y: this.closeAt.y,
          vx: Math.cos(r) * 120 * t,
          vy: Math.sin(r) * 70 * t,
          drag: 5,
          life: .45,
          scaleFrom: .35 * t,
          scaleTo: .8 * t,
          alphaFrom: .7,
          alphaTo: 0,
          tint: this.humo.dark,
          depthScale: t
        })
      }
      this.ctx.fx.particles.spawn({
        texture: e.spark,
        x: this.closeAt.x,
        y: this.closeAt.y,
        life: .14,
        scaleFrom: .5 * t,
        scaleTo: .1 * t,
        tint: this.humo.cold,
        blend: `add`,
        depthScale: t
      }), this.ctx.fx.shake(3, .1)
    }
    burstShards(e, t, n) {
      let r = p(),
        i = this.escalaDelHumo;
      for (let a = 0; a < t; a++) {
        let t = h(0, Math.PI * 2),
          a = n * h(.5, 1.2) * i;
        this.ctx.fx.particles.spawn({
          texture: r.rock,
          x: e.x + Math.cos(t) * e.r * .5,
          y: e.y + Math.sin(t) * e.r * .3,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .6 - 90 * i,
          gravity: 700 * i,
          drag: 1.5,
          life: h(.4, .6),
          scaleFrom: h(.3, .6) * i,
          scaleTo: .1 * i,
          alphaFrom: 1,
          alphaTo: .5,
          rotation: h(0, 6),
          rotationSpeed: h(-9, 9),
          tint: this.humo.grey,
          depthScale: i
        })
      }
    }
    emitBillow(e, t) {
      let n = p(),
        r = this.escalaDelHumo;
      for (this.acc.billow += e * E.billow; this.acc.billow >= 1;) {
        --this.acc.billow;
        let e = h(0, Math.PI * 2),
          i = t.r * h(1.4, 2.6),
          a = h(0, 1) < .4;
        (a ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: n.puff,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i * .75,
          vx: Math.cos(e) * 25 * r,
          vy: -45 * r - h(0, 35) * r,
          drag: 1.2,
          life: h(.55, .9),
          scaleFrom: .4 * r,
          scaleTo: 1 * r,
          alphaFrom: a ? .5 : .75,
          alphaTo: 0,
          tint: h(0, 1) < .6 ? this.humo.black : this.humo.dark,
          rotation: h(0, 6),
          rotationSpeed: h(-.75, .75),
          depthScale: r
        })
      }
    }
    emitGather(e, t) {
      let n = p(),
        r = this.escalaDelHumo;
      for (this.acc.gather += e * E.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = h(0, Math.PI * 2),
          i = t.r * h(2.6, 4.2),
          a = h(.22, .32),
          o = t.x + Math.cos(e) * i,
          s = t.y + Math.sin(e) * i * .8;
        this.ctx.fx.particles.spawn({
          texture: n.puff,
          x: o,
          y: s,
          vx: (t.x - o) / a,
          vy: (t.y - s) / a,
          life: a,
          scaleFrom: .75 * r,
          scaleTo: .3 * r,
          alphaFrom: 0,
          alphaTo: .85,
          tint: this.humo.black,
          depthScale: r
        }), h(0, 1) < .25 && this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: o,
          y: s,
          vx: (t.x - o) / a,
          vy: (t.y - s) / a,
          life: a,
          scaleFrom: .35 * r,
          scaleTo: .1 * r,
          alphaFrom: .2,
          alphaTo: .8,
          tint: this.humo.grey,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: r
        })
      }
    }
    emitTrail(e, t) {
      let r = p(),
        i = this.escalaDelHumo,
        a = this.ctx.fx.camX,
        o = n(this.caster.x, this.caster.z, a),
        s = n(this.caster.x + this.dir.x * 20, this.caster.z + this.dir.z * 20, a),
        c = Math.hypot(s.sx - o.sx, s.sy - o.sy) || 1,
        l = -(s.sx - o.sx) / c,
        u = -(s.sy - o.sy) / c;
      for (this.acc.trail += e * E.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = t.r * h(.6, 2.2),
          n = h(-.5, .5) * t.r * 2.4;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: t.x + l * e - u * n,
          y: t.y + u * e + l * n,
          vx: l * 120 * i,
          vy: u * 120 * i - 20 * i,
          drag: 4,
          life: h(.5, .8),
          scaleFrom: .55 * i,
          scaleTo: 1 * i,
          alphaFrom: .8,
          alphaTo: 0,
          tint: h(0, 1) < .7 ? this.humo.black : this.humo.dark,
          rotation: h(0, 6),
          depthScale: i
        })
      }
    }
    emitChew(e, t) {
      if (this.acc.chew += e, this.acc.chew < E.chewEvery) return;
      this.acc.chew = 0;
      let n = p(),
        r = this.escalaDelHumo;
      for (let e of [-1, 1]) this.ctx.fx.particles.spawn({
        texture: n.puff,
        x: t.x + e * t.r * 1.2,
        y: t.y,
        vx: e * 140 * r,
        vy: -60 * r,
        drag: 4,
        life: .45,
        scaleFrom: .35 * r,
        scaleTo: .85 * r,
        alphaFrom: .75,
        alphaTo: 0,
        tint: this.humo.black,
        depthScale: r
      });
      this.burstShards(t, 2, 170)
    }
    puffAway(e, t) {
      let n = p(),
        r = this.escalaDelHumo;
      for (let i = 0; i < t; i++) {
        let t = h(0, Math.PI * 2),
          a = Math.sqrt(h(0, 1)) * 1.5;
        (i % 2 ? this.ctx.fx.smoke : this.ctx.fx.particles).spawn({
          texture: n.puff,
          x: e.x + Math.cos(t) * e.r * a,
          y: e.y + Math.sin(t) * e.r * a * .8 - e.r * .4,
          vx: Math.cos(t) * 30 * r,
          vy: -35 * r - h(0, 30) * r,
          drag: 1.5,
          life: h(.9, 1.5),
          scaleFrom: .5 * r,
          scaleTo: 1.2 * r,
          alphaFrom: .7,
          alphaTo: 0,
          rotation: h(0, 6),
          rotationSpeed: h(-.6, .6),
          tint: i % 3 ? this.humo.black : this.humo.dark,
          depthScale: r
        })
      }
    }
  };

function F(e, t, n) {
  return {
    x: e.x + (t.x - e.x) * n,
    y: e.y + (t.y - e.y) * n,
    r: e.r + (t.r - e.r) * n,
    floor: {
      x: e.floor.x + (t.floor.x - e.floor.x) * n,
      z: e.floor.z + (t.floor.z - e.floor.z) * n
    }
  }
}
export {
  N as a, M as i, A as n, j as r, P as t
};
