import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n,
  mi as r,
  uo as i
} from "/js/rules/regions.js";
import {
  a,
  l as o,
  n as s,
  o as c,
  vt as l
} from "/js/game/curves.js";
import {
  _ as u,
  d,
  g as f,
  t as p,
  u as m
} from "/js/game/textures.js";
import {
  E as h,
  G as g,
  J as _,
  K as v,
  X as y,
  Y as b,
  Z as x,
  q as S,
  y as C
} from "/js/rules/rules.js";
import {
  c as w
} from "/js/effects/beam-shared.js";
import {
  t as T
} from "/js/effects/psychic-parts.js";
import {
  t as E
} from "/js/effects/thrust.js";
import {
  t as D
} from "/js/effects/lunge-shared.js";
var O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform vec2 uHalf;     // medio quad en píxeles (x: a lo largo del eje, y: de costado)
uniform float uLen;     // de la base a la punta redonda, en píxeles
uniform float uWidth;   // radio de la punta (el que pega), en píxeles
uniform float uPad;     // del borde izquierdo del quad a la base, en píxeles
uniform float uGlow;    // margen del halo y de las mechas, en píxeles
uniform vec2 uUp;       // arriba de la pantalla en el marco del quad
uniform float uCurl;    // curva en S del látigo, en píxeles (0: recta)
uniform float uWave;    // amplitud de la onda que corre hacia la punta, en píxeles
uniform float uSag;     // cuánto cuelga con su peso hacia abajo de la pantalla, en píxeles
uniform float uTime;
uniform float uSeed;
uniform float uGlowK;   // 0..1: cuánto brilla el aura
uniform float uFlame;   // largo de las mechas fantasma, en píxeles
uniform float uAlpha;

const vec3 FLESH = vec3(0.95, 0.47, 0.66);
const vec3 FLESH_LIGHT = vec3(1.0, 0.7, 0.82);
const vec3 DEEP = vec3(0.5, 0.13, 0.4);
const vec3 GROOVE = vec3(0.42, 0.08, 0.3);
const vec3 GHOST_RIM = vec3(0.66, 0.26, 0.98);
const vec3 SHEEN = vec3(1.0, 0.93, 0.98);
const vec3 WISP = vec3(0.7, 0.24, 1.0);
const vec3 HALO = vec3(0.6, 0.16, 1.0);

${m}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.07 + 1.3) * 0.28 + noise(p * 4.13 + 4.7) * 0.15 + noise(p * 8.21 + 2.9) * 0.07;
}

// medio ancho del cuerpo a la distancia u de la base (sin la punta redonda): gruesa en la boca, apenas
// más angosta en el medio y ancha hasta el radio entero donde arranca la punta, sin escalón
float widthAt(float u) {
  float t = clamp(u / max(uLen - uWidth, 1.0), 0.0, 1.0);
  return uWidth * (0.6 - 0.06 * sin(3.14159265 * t) * (1.0 - t) + 0.4 * smoothstep(0.2, 1.0, t));
}

// desvío del eje: S que se endereza, onda que corre y el peso que la hace colgar; 0 en la base y en la punta
float centerAt(float u) {
  float t = clamp(u / max(uLen, 1.0), 0.0, 1.0);
  float s = sin(3.14159265 * t) * (1.0 - 0.35 * t);
  float w = sin(u * 0.08 - uTime * 18.0) * 4.0 * t * (1.0 - t);
  // colgar: abajo de la pantalla es -uUp; en el marco del quad solo cuenta lo que cae de costado
  float sag = -normalize(uUp).y * uSag * sin(3.14159265 * t);
  return uCurl * s + uWave * w + sag;
}

// medio ancho de la lengua a lo largo del eje, contando la punta y la raíz redondas
float halfAt(float u) {
  float tipC = uLen - uWidth;
  if (u > tipC) return sqrt(max(uWidth * uWidth - (u - tipC) * (u - tipC), 0.0));
  float w0 = widthAt(0.0);
  if (u < 0.0) return sqrt(max(w0 * w0 - u * u, 0.0));
  return widthAt(u);
}

// distancia con signo al borde de la lengua (negativa adentro), con el borde apenas ondulado (es carne)
float tongueSd(vec2 q, float n) {
  float yc = centerAt(q.x);
  float tipC = uLen - uWidth;
  float dy = q.y - yc;
  float sd;
  if (q.x > tipC) {
    // punta redonda: el círculo de las reglas
    sd = length(vec2(q.x - tipC, dy)) - uWidth;
  } else if (q.x < 0.0) {
    // raíz redonda dentro de la boca
    sd = length(vec2(q.x, dy)) - widthAt(0.0);
  } else {
    sd = abs(dy) - widthAt(q.x);
  }
  return sd + (n - 0.5) * uWidth * 0.08;
}

void main() {
  vec2 p = vUV * uHalf;
  vec2 q = vec2(p.x + uHalf.x - uPad, p.y);
  float t = clamp(q.x / max(uLen, 1.0), 0.0, 1.0);
  float tm = uTime;
  vec2 up = normalize(uUp);
  // cuánto mira hacia arriba de la pantalla el lado +y del quad (lengua vertical: los dos por igual)
  float upSide = up.y;

  float n = fbm(vec2(q.x * 0.05 - tm * 0.8, q.y * 0.08 + uSeed));
  float sd = tongueSd(q, n);
  float aa = fwidth(sd) * 0.8 + 1e-3;
  // borde blando: la carne se funde en el aura en una franja medida en distancia (nunca un filo)
  float soft = max(1.2, uWidth * 0.14);
  float mask = 1.0 - smoothstep(-soft, aa + soft * 0.4, sd);

  // de costado sobre la lengua: -1..1 de un borde al otro (+1 del lado del +y del quad)
  float h = max(halfAt(q.x), 1.0);
  float across = clamp((q.y - centerAt(q.x)) / h, -1.0, 1.0);
  // lengua chata: normal de un cilindro aplastado; la luz viene de arriba de la pantalla
  float flatN = sqrt(max(1.0 - pow(abs(across), 2.6), 0.0));
  float lit = clamp(0.62 + 0.38 * flatN + 0.22 * across * upSide, 0.0, 1.0);
  vec3 col = mix(DEEP, FLESH, smoothstep(0.25, 0.85, lit));
  col = mix(col, FLESH_LIGHT, smoothstep(0.82, 1.0, lit) * 0.6);
  // papilas: la superficie no es lisa
  float pap = fbm(q * 0.32 + vec2(uSeed, 0.0));
  col *= 0.9 + 0.18 * pap;
  // surco del medio: más hondo sobre el eje, desde la raíz hasta cerca de la punta
  float groove = (1.0 - smoothstep(0.0, 0.16, abs(across))) * smoothstep(0.04, 0.2, t) * (1.0 - smoothstep(0.8, 0.95, t));
  col = mix(col, GROOVE, groove * 0.6);
  // costados: la carne se vuelve translúcida y fantasma hacia el borde
  float edge = smoothstep(0.62, 1.0, abs(across));
  col = mix(col, GHOST_RIM, edge * 0.42);
  // mojada: franja de brillo del lado de arriba, cortada en vetas que corren, y destellos que titilan
  float side = upSide >= 0.0 ? 1.0 : -1.0;
  float band = exp(-pow((across * side - 0.42) / 0.17, 2.0)) * (0.55 + 0.45 * abs(upSide));
  float streak = smoothstep(0.38, 0.72, fbm(vec2(q.x * 0.045 - tm * 1.6, across * 2.5 + uSeed)));
  col += SHEEN * band * (0.12 + 0.38 * streak);
  float glint = pow(noise(q * 0.16 + vec2(-tm * 2.5, uSeed * 1.7)), 24.0) * 4.0 * flatN;
  col += SHEEN * glint;
  // la punta es lo que lame: un poco más mojada
  col += SHEEN * smoothstep(0.82, 1.0, t) * band * 0.15;

  // mechas fantasma: del borde de arriba suben lenguas de luz violeta que se apagan (el aura)
  float rise = fbm(vec2(dot(q, vec2(up.y, -up.x)) * 0.07 + uSeed, dot(q, up) * 0.05 - tm * 4.0));
  float lift = uFlame * smoothstep(0.4, 0.88, rise);
  float sdF = tongueSd(q - up * lift, n) + lift * 0.35;
  float wisp = (1.0 - smoothstep(-soft, aa + soft * 0.6, sdF)) * (1.0 - mask);
  float above = max(sd, 0.0) / max(uFlame, 1.0);
  float upper = step(0.0, across * side);
  wisp *= (1.0 - smoothstep(0.0, 1.0, above)) * mix(0.25, 1.0, upper);

  float frame = 1.0 - smoothstep(0.84, 0.98, max(abs(vUV.x), abs(vUV.y)));
  float a = mask * uAlpha * frame;
  float cover = mix(0.97, 0.8, edge);
  float wa = wisp * uAlpha * frame * (1.0 - above) * (0.22 + 0.22 * uGlowK);
  float hd = max(sd, 0.0) / max(uGlow * 0.65, 1.0);
  float halo = (1.0 - mask) * pow(1.0 - smoothstep(0.0, 1.0, hd), 2.0) * (0.1 + 0.16 * uGlowK) * uAlpha * frame;
  finalColor = vec4(col * a * cover + WISP * wa + HALO * halo, a * cover + wa * 0.2);
}
`,
  k = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
  A = new Uint32Array([0, 1, 2, 0, 2, 3]),
  j = {
    factor: 1.5,
    min: 10
  };

function M(e, t, n) {
  let r = Math.max(j.min, t * j.factor),
    i = t * .6;
  return {
    halfX: (i + e) / 2 + r,
    halfY: t * 1.2 + Math.abs(n) + t * .3 + r,
    pad: r + i,
    glow: r
  }
}

function N(e, t) {
  return {
    x: -t,
    y: -e
  }
}
var P = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      this.geometry = new u({
        positions: k.slice(),
        uvs: k.slice(),
        indices: A.slice()
      }), this.shader = e.from({
        gl: {
          vertex: d,
          fragment: O,
          name: `ghost-tongue`
        },
        resources: {
          tongueUniforms: {
            uHalf: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uLen: {
              value: 1,
              type: `f32`
            },
            uWidth: {
              value: 1,
              type: `f32`
            },
            uPad: {
              value: 1,
              type: `f32`
            },
            uGlow: {
              value: 1,
              type: `f32`
            },
            uUp: {
              value: new Float32Array([0, -1]),
              type: `vec2<f32>`
            },
            uCurl: {
              value: 0,
              type: `f32`
            },
            uWave: {
              value: 0,
              type: `f32`
            },
            uSag: {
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
            },
            uGlowK: {
              value: 1,
              type: `f32`
            },
            uFlame: {
              value: 1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.tongueUniforms.uniforms, this.mesh = new f({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.tipX - e.baseX,
        n = e.tipY - e.baseY,
        r = Math.hypot(t, n),
        i = r > .5 && e.width > .3 && e.alpha > 0;
      if (this.mesh.visible = i, !i) return;
      let a = t / r,
        o = n / r,
        s = Math.min(e.width, r * .5),
        c = Math.sign(e.curl) * Math.min(Math.abs(e.curl), r * .25),
        l = Math.min(e.wave, r * .08),
        u = Math.min(Math.max(0, e.sag ?? 0), r * .2),
        d = M(r, s, Math.abs(c) + l + u),
        f = d.halfX - d.pad;
      this.mesh.position.set(e.baseX + a * f, e.baseY + o * f), this.mesh.rotation = Math.atan2(o, a), this.mesh.scale.set(d.halfX, d.halfY);
      let p = this.uniforms,
        m = N(a, o);
      p.uHalf[0] = d.halfX, p.uHalf[1] = d.halfY, p.uLen = r, p.uWidth = s, p.uPad = d.pad, p.uGlow = d.glow, p.uUp[0] = m.x, p.uUp[1] = m.y, p.uCurl = c, p.uWave = l, p.uSag = u, p.uTime = e.time, p.uGlowK = e.glow, p.uFlame = s * .5, p.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  F = {
    void: 1180700,
    smoke: 2755130,
    purple: 11681023,
    magenta: 16731632,
    lilac: 14987519,
    deep: 6953983,
    haze: 4855408,
    drool: 16754908
  },
  I = {
    pose: .45,
    widthOfRadius: 1,
    minForeshorten: .6,
    baseAhead: .35,
    mouthUp: .3,
    radiusOfFrame: .32,
    awayLift: .8,
    curlOut: 1.4,
    curlLick: .6,
    verticalCurl: 3,
    overMouth: .6,
    lickWidth: .72,
    lickWiden: .3,
    sagOut: .5,
    sagLick: .3,
    squash: .12,
    stretch: .2,
    narrow: .1,
    flickDrops: 14,
    trailLife: .6,
    trailWidth: .8,
    drips: 26,
    dripAfter: .45,
    wave: .35,
    retract: .14,
    flashSize: .55,
    flashTime: .22,
    shiver: 4,
    shiverTime: .62
  },
  L = {
    mouthWisps: 30,
    tongueWisps: 26,
    motes: 30
  },
  R = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    host;
    tongue = new P;
    mouthGlow;
    floorGlow;
    flash;
    wetTip;
    shiver;
    acc = {
      mouthWisps: 0,
      tongueWisps: 0,
      motes: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    retractFrom = -1;
    flashAt = null;
    licked = null;
    lickOn = null;
    lastTip = null;
    squashed = null;
    lickAcc = {
      drips: 0
    };
    flicked = !1;
    trailAt = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio;
      let n = p().glow;
      this.mouthGlow = w(n, F.magenta), this.floorGlow = w(n, F.purple), this.flash = w(n, F.magenta), this.wetTip = w(n, F.lilac), this.host = this.caster.container.parent ?? e.fx.world, this.host.addChild(this.tongue.mesh, this.mouthGlow), e.fx.floor.addChild(this.floorGlow), e.fx.world.addChild(this.flash), this.host.addChild(this.wetTip), this.shiver = new T(e.fx.behind, [F.magenta, F.deep]), this.soltarOyente = l(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    get dir() {
      return this.regla.dir
    }
    get k() {
      return this.regla.k
    }
    get t() {
      return this.regla.tFase
    }
    update(e) {
      if (this.time += e, this.caster.isRetired) return !0;
      let t = this.regla;
      if (t.fin?.tipo === `ahogo`) return this.hideTongue(), this.soltarOyente(), !0;
      this.caster.isAlive && (t.fase === `charge` ? this.caster.reproject() : this.caster.applyProjection(this.ctx.fx.camX));
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      return this.dibujarFase(e), this.drawFlash(), this.drawShiver(), this.emitAfterDrips(e), t.fase === `done` && this.soltarOyente(), t.fase === `done` && !this.quedaAlgo()
    }
    dibujarFase(e) {
      switch (this.regla.fase) {
        case `charge`: {
          let t = o(this.regla.tFase, 0, v.carga);
          this.drawTongue(0, a(t, 2.2), t, this.curlSign() * I.curlOut * .6, Math.min(1, t * 3)), this.emitMouth(e, t);
          break
        }
        case `lunge`: {
          let t = c(this.k);
          this.drawTongue(this.k, 1, 1, this.curlSign() * I.curlOut * (1 - t), 1), this.emitTongueWisps(e, 1);
          break
        }
        case `stuck`:
          this.updateLick(e);
          break;
        case `recover`:
        case `done`:
          this.drawRetract(e)
      }
    }
    quedaAlgo() {
      let e = this.retractFrom >= 0 && this.time - this.retractFrom >= I.retract,
        t = !this.flashAt || this.time - this.flashAt.start >= I.flashTime,
        n = !this.licked || this.time - this.licked.start >= I.shiverTime,
        r = !this.lickOn || this.time - this.lickOn.start >= g + I.dripAfter;
      return !(e && t && n && r)
    }
    destroy() {
      this.soltarOyente(), this.tongue.destroy(), this.shiver.destroy(), this.mouthGlow.destroy(), this.floorGlow.destroy(), this.flash.destroy(), this.wetTip.destroy(), this.unsquash()
    }
    alFase(e) {
      e === `golpe` ? this.onLick() : e === `fallo` ? this.onMiss() : e === `recover` && this.onRecover()
    }
    onLick() {
      let e = this.regla.fin?.golpe;
      if (!e) return;
      let {
        a: t,
        en: r,
        out: i
      } = e, a = !!i && i.dano > 0;
      a && (t.flashTint(F.purple, .3), this.licked = {
        target: t,
        start: this.time
      }), this.startLick(t, a);
      let o = this.tongueOnScreen(this.k)?.tip,
        s = n(r.x, r.z, this.ctx.fx.camX);
      this.flashAt = {
        x: o?.x ?? s.sx,
        y: o?.y ?? s.sy,
        s: s.scale,
        start: this.time
      }, this.ctx.fx.shake(4, .16), this.ctx.fx.flash(2754112, .14, .14), this.emitLickBurst()
    }
    onMiss() {
      let e = this.tongueOnScreen(this.k);
      e && this.emitWisps(e.tip.x, e.tip.y, e.scale, 6, 16, 50), this.startLick(null, !1)
    }
    onRecover() {
      this.unsquash(), this.retractFrom = this.time, this.wetTip.visible = !1
    }
    startLick(e, t) {
      let n = this.tongueOnScreen(this.k),
        r = B(e ?? this.caster),
        i = n?.tip ?? this.caster.spriteScreenCenter;
      this.lickOn = e ? {
        target: e,
        x: e.spriteScreenCenter.x,
        feetY: e.feetScreenPoint.y,
        bodyH: r,
        s: e.depthScale,
        start: this.time,
        hit: t
      } : {
        target: null,
        x: i.x,
        feetY: i.y + r * S.toque,
        bodyH: r,
        s: n?.scale ?? this.caster.depthScale,
        start: this.time,
        hit: t
      }
    }
    lickBody() {
      let e = this.lickOn;
      if (!e) return null;
      let t = e.target;
      return t && t.isAlive && !t.isRetired && (e.x = t.spriteScreenCenter.x, e.feetY = t.feetScreenPoint.y, e.bodyH = B(t), e.s = t.depthScale), e
    }
    updateLick(e) {
      let t = this.lickBody(),
        n = this.tongueOnScreen(this.k);
      if (!t || !n) {
        this.hideTongue();
        return
      }
      let r = x(this.t),
        i = Math.max(0, Math.min(1, (r.altura - S.toque) / (S.arriba - S.toque))),
        a = n.base.y - I.overMouth * B(this.caster) * i,
        s = t.feetY - r.altura * t.bodyH,
        c = {
          x: t.x,
          y: s - Math.max(0, s - a) * i
        };
      this.lastTip = c;
      let l = this.radio * I.lickWidth * n.scale * (1 + I.lickWiden * r.presion),
        u = o(this.t, v.apoyo, v.apoyo + v.barrido),
        d = r.fase === `apoyo` ? .5 : r.fase === `barrido` ? .35 + .65 * u : 1.3,
        f = Math.hypot(c.x - n.base.x, c.y - n.base.y),
        p = f > .001 ? Math.abs(c.y - n.base.y) / f : 1,
        m = z(n.base, c) * I.curlLick * d * (1 + I.verticalCurl * p * p),
        h = r.barriendo ? .15 : .6;
      this.drawTongueScreen(n.base, c, {
        escala: n.scale,
        ancho: l,
        brillo: 1,
        rulo: m,
        alfa: 1,
        onda: h,
        caida: I.sagLick * h * 2
      });
      let g = t.target && !t.target.isRetired ? t.target.container.zIndex : this.caster.container.zIndex,
        _ = Math.max(this.caster.container.zIndex, g) + .002;
      this.tongue.mesh.zIndex = _, this.mouthGlow.zIndex = _ + 1e-4, this.wetTip.visible = !0, this.wetTip.zIndex = _ + 2e-4, this.wetTip.position.set(c.x, c.y), this.wetTip.scale.set(l * 2 / 128, l * 2.4 / 128), this.wetTip.alpha = .12 + .12 * r.presion, this.emitTongueWisps(e, .15), r.barriendo && (this.emitTrail(e, c, l, t.s), this.emitDrips(e, c, l, t.s, 1)), r.fase !== `apoyo` && r.fase !== `barrido` && !this.flicked && (this.flicked = !0, this.emitFlick(c, l, t.s)), t.hit && this.squashTarget(t.target)
    }
    curlSign() {
      let e = this.tongueOnScreen(this.k);
      return e ? z(e.base, e.tip) : 1
    }
    bodyRadiusOnScreen() {
      let e = this.caster.currentTexture.frame,
        t = this.caster.renderScale;
      return I.radiusOfFrame * Math.max(e.width * Math.abs(t.x), e.height * Math.abs(t.y))
    }
    tongueOnScreen(e, t = 1) {
      if (!this.caster.isAlive) return null;
      let r = this.ctx.fx.camX,
        a = this.caster.spriteScreenCenter,
        o = this.caster.feetScreenPoint,
        s = n(this.caster.x, this.caster.z, r),
        c = a.y - o.y,
        l = (y({
          x: 0,
          z: 0
        }, this.dir, this.alcance, e).largo + this.radio) * t,
        u = n(this.caster.x + this.dir.x * l, this.caster.z + this.dir.z * l, r),
        d = u.sx - a.x,
        f = u.sy + c * (u.scale / s.scale) - a.y,
        p = Math.hypot(d, f);
      p < .001 && (d = 0, f = 1, p = 1);
      let m = Math.max(p, l * s.scale * I.minForeshorten),
        h = d / p,
        g = f / p,
        _ = this.bodyRadiusOnScreen(),
        v = _ * I.baseAhead,
        b = _ * (I.mouthUp + I.awayLift * Math.max(0, this.dir.z));
      return {
        base: {
          x: a.x + h * v,
          y: a.y + g * v - b
        },
        tip: {
          x: a.x + h * m,
          y: a.y + g * m - b
        },
        scale: s.scale,
        tipZ: this.caster.z + this.dir.z * (l + this.radio + i.bodyRadius)
      }
    }
    drawTongue(e, t, n, r, i) {
      let a = this.tongueOnScreen(e, Math.max(0, t));
      if (!a) {
        this.hideTongue();
        return
      }
      let o = this.radio * I.widthOfRadius * a.scale * Math.min(1.1, Math.max(0, t));
      this.drawTongueScreen(a.base, a.tip, {
        escala: a.scale,
        ancho: o,
        brillo: n,
        rulo: r,
        alfa: i
      });
      let s = Math.max(this.caster.container.zIndex, -a.tipZ + 1) + .001;
      this.tongue.mesh.zIndex = s, this.mouthGlow.zIndex = s + 1e-4
    }
    drawTongueScreen(e, t, n) {
      let {
        escala: r,
        ancho: i,
        brillo: a,
        rulo: o,
        alfa: s,
        onda: c = 1,
        caida: l = I.sagOut
      } = n, u = {
        base: e,
        tip: t,
        scale: r
      };
      this.tongue.draw({
        baseX: e.x,
        baseY: e.y,
        tipX: t.x,
        tipY: t.y,
        width: i,
        curl: o * i,
        wave: I.wave * i * c,
        sag: l * i,
        time: this.time,
        glow: a,
        alpha: s
      });
      let d = .8 + .2 * Math.sin(this.time * 30);
      this.mouthGlow.visible = s > 0, this.mouthGlow.position.set(u.base.x, u.base.y), this.mouthGlow.scale.set((14 + 8 * a) * u.scale * d / 64), this.mouthGlow.alpha = .5 * s;
      let f = this.caster.feetScreenPoint,
        p = Math.hypot(u.tip.x - u.base.x, u.tip.y - u.base.y);
      this.floorGlow.visible = s > 0, this.floorGlow.position.set((u.base.x + u.tip.x) / 2, f.y + (u.tip.y - u.base.y) * .5), this.floorGlow.scale.set((p * 1.2 + 24 * u.scale) / 128, 18 * u.scale / 128), this.floorGlow.alpha = .4 * s * (.5 + .5 * a)
    }
    drawRetract(e) {
      if (this.retractFrom < 0) return;
      let t = o(this.time, this.retractFrom, this.retractFrom + I.retract);
      if (t >= 1) {
        this.hideTongue();
        return
      }
      let n = this.tongueOnScreen(this.k),
        r = this.lastTip;
      if (!n || !r) this.drawTongue(this.k, 1 - s(t) * .9, 1 - t, this.curlSign() * I.curlOut * t, 1 - t * t);
      else {
        let e = 1 - s(t) * .9,
          i = {
            x: n.base.x + (r.x - n.base.x) * e,
            y: n.base.y + (r.y - n.base.y) * e
          },
          a = this.radio * I.lickWidth * n.scale * Math.min(1, e * 1.4),
          o = z(n.base, i) * I.curlOut * t;
        this.drawTongueScreen(n.base, i, {
          escala: n.scale,
          ancho: a,
          brillo: 1 - t,
          rulo: o,
          alfa: 1 - t * t
        })
      }
      this.emitTongueWisps(e, 1 - t)
    }
    hideTongue() {
      this.tongue.hide(), this.mouthGlow.visible = !1, this.floorGlow.visible = !1, this.wetTip.visible = !1
    }
    drawFlash() {
      if (!this.flashAt) return;
      let e = (this.time - this.flashAt.start) / I.flashTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let {
        x: t,
        y: n,
        s: r
      } = this.flashAt;
      this.flash.position.set(t, n), this.flash.scale.set(I.flashSize * r * (.5 + .7 * c(e))), this.flash.alpha = .55 * (1 - e) * (1 - e)
    }
    drawShiver() {
      let e = this.licked;
      if (!e) return;
      let t = (this.time - e.start) / I.shiverTime;
      if (t >= 1 || !e.target.isAlive) {
        this.shiver.hide();
        return
      }
      let n = e.target.spriteScreenCenter,
        r = e.target.renderScale,
        i = e.target.depthScale,
        a = I.shiver * i * (1 - t),
        o = {
          x: a * Math.sin(this.time * 95),
          y: a * .4 * Math.sin(this.time * 61 + 1.3)
        };
      this.shiver.draw(e.target.currentTexture, n.x, n.y, r.x, r.y, o, .75 * (1 - t))
    }
    emitWisps(e, t, n, r, i, a) {
      let o = p();
      for (let s = 0; s < r; s++) {
        let r = (Math.random() - .5) * i * n,
          s = (Math.random() - .5) * i * .6 * n;
        this.ctx.fx.smoke.spawn({
          texture: o.puff,
          x: e + r,
          y: t + s,
          vx: (Math.random() - .5) * 30 * n,
          vy: -a * n * (.5 + Math.random() * .6),
          drag: 1.6,
          life: .35 + Math.random() * .2,
          scaleFrom: .14 * n,
          scaleTo: (.34 + Math.random() * .16) * n,
          alphaFrom: .34,
          alphaTo: 0,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - .5) * 3,
          tint: Math.random() < .3 ? F.smoke : F.haze,
          depthScale: n
        }), this.ctx.fx.particles.spawn({
          texture: o.glow,
          x: e + r,
          y: t + s,
          vx: (Math.random() - .5) * 20 * n,
          vy: -a * 1.2 * n * (.5 + Math.random() * .6),
          drag: 1.2,
          life: .35 + Math.random() * .25,
          scaleFrom: .12 * n,
          scaleTo: .02 * n,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .4 ? F.magenta : F.purple,
          blend: `add`,
          depthScale: n
        })
      }
    }
    emitMouth(e, t) {
      let n = this.tongueOnScreen(0);
      if (n)
        for (this.acc.mouthWisps += e * L.mouthWisps * (.4 + t); this.acc.mouthWisps >= 1;) --this.acc.mouthWisps, this.emitWisps(n.base.x, n.base.y, n.scale, 1, 10, 40)
    }
    emitTongueWisps(e, t) {
      let n = this.tongueOnScreen(this.k);
      if (!n) return;
      let r = p();
      for (this.acc.tongueWisps += e * L.tongueWisps * t; this.acc.tongueWisps >= 1;) {
        --this.acc.tongueWisps;
        let e = .2 + Math.random() * .8;
        this.emitWisps(n.base.x + (n.tip.x - n.base.x) * e, n.base.y + (n.tip.y - n.base.y) * e, n.scale, 1, 8, 34)
      }
      for (this.acc.motes += e * L.motes * t; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = Math.random(),
          t = n.scale;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: n.base.x + (n.tip.x - n.base.x) * e,
          y: n.base.y + (n.tip.y - n.base.y) * e,
          vx: (Math.random() - .5) * 40 * t,
          vy: -(30 + Math.random() * 50) * t,
          drag: 2,
          life: .3 + Math.random() * .2,
          scaleFrom: .14 * t,
          scaleTo: .02 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: F.lilac,
          blend: `add`,
          depthScale: t
        })
      }
    }
    emitLickBurst() {
      let e = this.flashAt;
      if (!e) return;
      let t = p(),
        n = e.s;
      this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: e.x,
        y: e.y,
        life: .28,
        scaleFrom: .2 * n,
        scaleTo: 1.2 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: F.magenta,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.particles.spawn({
        texture: t.ring,
        x: e.x,
        y: e.y,
        life: .36,
        scaleFrom: .15 * n,
        scaleTo: .8 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: F.purple,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.particles.burst(10, r => {
        let i = r / 10 * Math.PI * 2 + Math.random() * .4,
          a = (110 + Math.random() * 120) * n;
        return {
          texture: t.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .7 - 40 * n,
          drag: 5,
          life: .2 + Math.random() * .1,
          scaleFrom: .16 * n,
          scaleTo: .04 * n,
          alphaFrom: .7,
          alphaTo: 0,
          tint: r % 3 == 0 ? F.magenta : F.purple,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      }), this.emitWisps(e.x, e.y, n, 7, 26, 60);
      let r = this.licked;
      if (r) {
        let e = r.target.spriteScreenCenter;
        this.emitWisps(e.x, e.y + 8 * n, n, 5, 22, 90)
      }
    }
    squashTarget(e) {
      if (!e || !e.isAlive || e.isRetired) return;
      this.squashed = e;
      let {
        apoyo: t,
        barrido: n,
        sacudida: r
      } = v, i = 1 - I.squash, a = 1 + I.stretch, o;
      o = this.t < t ? 1 - I.squash * (this.t / t) : this.t < t + n ? i + (a - i) * c((this.t - t) / n) : a + (1 - a) * Math.min(1, (this.t - t - n) / r), e.setSquash(o, 1 - (o - 1) * (I.narrow / I.stretch))
    }
    emitFlick(e, t, n) {
      let r = p();
      this.ctx.fx.particles.burst(I.flickDrops, i => {
        let a = -Math.PI / 2 + (Math.random() - .5) * 1.9,
          o = (90 + Math.random() * 150) * n,
          s = i % 3 == 0 ? F.drool : i % 3 == 1 ? F.magenta : F.purple;
        return {
          texture: r.glow,
          x: e.x + (Math.random() - .5) * t * 2,
          y: e.y + (Math.random() - .5) * t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          gravity: 520 * n,
          drag: .6,
          life: .4 + Math.random() * .25,
          scaleFrom: (.05 + Math.random() * .04) * n,
          scaleTo: .02 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: s,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      });
      for (let i = 0; i < 3; i++) this.ctx.fx.particles.spawn({
        texture: r.spark,
        x: e.x + (Math.random() - .5) * t * 1.5,
        y: e.y - Math.random() * t,
        life: .3,
        scaleFrom: .16 * n,
        scaleTo: .02 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: n
      });
      this.emitWisps(e.x, e.y - t, n, 2, 24, 60)
    }
    unsquash() {
      let e = this.squashed;
      this.squashed = null, e && !e.isRetired && e.setSquash(1, 1)
    }
    emitTrail(e, t, n, r) {
      let i = p(),
        a = n * I.trailWidth,
        o = Math.max(2, a * .35),
        s = this.trailAt ?? t,
        c = Math.hypot(t.x - s.x, t.y - s.y),
        l = this.trailAt ? Math.floor(c / o) : 1;
      for (let e = 1; e <= l; e++) {
        let n = this.trailAt ? e * o / c : 1,
          l = s.x + (t.x - s.x) * n,
          u = s.y + (t.y - s.y) * n;
        this.ctx.fx.particles.spawn({
          texture: i.glow,
          x: l,
          y: u,
          life: I.trailLife,
          scaleFrom: a * 1.3 / 128,
          scaleTo: a * 1.1 / 128,
          alphaFrom: .12,
          alphaTo: 0,
          tint: F.drool,
          blend: `add`,
          depthScale: r
        }), this.ctx.fx.particles.spawn({
          texture: i.glow,
          x: l - a * .22,
          y: u,
          life: I.trailLife * .7,
          scaleFrom: a * .35 / 128,
          scaleTo: a * .25 / 128,
          alphaFrom: .16,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          depthScale: r
        }), Math.random() < .25 && this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: l + (Math.random() - .5) * a,
          y: u,
          life: .35,
          scaleFrom: .14 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          depthScale: r
        })
      }
      l > 0 && (this.trailAt = {
        x: s.x + (t.x - s.x) * (this.trailAt ? l * o / c : 1),
        y: s.y + (t.y - s.y) * (this.trailAt ? l * o / c : 1)
      })
    }
    emitDrips(e, t, n, r, i) {
      this.lickAcc.drips += e * I.drips * i;
      let a = p();
      for (; this.lickAcc.drips >= 1;) --this.lickAcc.drips, this.ctx.fx.particles.spawn({
        texture: a.glow,
        x: t.x + (Math.random() - .5) * n,
        y: t.y + Math.random() * n * .4,
        vx: (Math.random() - .5) * 20 * r,
        vy: (10 + Math.random() * 20) * r,
        gravity: 300 * r,
        drag: .4,
        life: .22 + Math.random() * .14,
        scaleFrom: (.07 + Math.random() * .05) * r,
        scaleTo: .03 * r,
        alphaFrom: .85,
        alphaTo: 0,
        tint: Math.random() < .45 ? F.drool : Math.random() < .5 ? F.purple : F.magenta,
        faceVelocity: !0,
        stretch: 1.7,
        depthScale: r
      })
    }
    emitAfterDrips(e) {
      let t = this.lickOn;
      if (!t || this.regla.fase === `stuck`) return;
      let n = this.time - t.start - g;
      if (n < 0 || n > I.dripAfter) return;
      let r = this.lickBody();
      if (!r) return;
      let i = r.feetY - r.bodyH * (.35 + .4 * Math.random());
      this.emitDrips(e, {
        x: r.x,
        y: i
      }, r.bodyH * .45, r.s, .5 * (1 - n / I.dripAfter))
    }
  };

function z(e, t) {
  return t.x - e.x >= 0 ? -1 : 1
}

function B(e) {
  return Math.max(18 * e.depthScale, (e.feetScreenPoint.y - e.spriteScreenCenter.y) * 2)
}
var V = {
    alcancePorDefecto: 58,
    radioPorDefecto: 16,
    frente: _,
    paso: v.paso,
    alcanza: b
  },
  H = {
    ...r,
    cast: (e, t, n, r) => C(e, t, n, r),
    bot: h(V),
    cast: D(R),
    indicator: E(V)
  };
export {
  H as
  default
};
