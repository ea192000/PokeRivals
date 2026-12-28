// Boomburst / Estruendo (boomburst): Normal special sound attack, power 140.
// A full-circle (360°) shout around the caster: rings of sound waves expand across the whole radius
// (the Hyper Voice family of walls, but closed into a ring). It hits EVERYONE inside the circle except
// the caster: rivals AND the ally in 2v2 (the original hits all adjacent Pokémon). No recoil / self-KO.
// It is a sound move: Soundproof stops it (SONIDO in battle-passives.js). A longer wind-up than Hyper Voice
// (if the caster is hit while charging, the shout is cut off).
import {
  prBoomburst as reglas,
  ja as proyectar,
  Vi as radioDe
} from "/js/rules/regions.js";
import {
  gt as lista,
  ht as nuevoId,
  yt as emitir,
  v as golpear,
  $ as rivales
} from "/js/game/curves.js";
import {
  _ as Geometria,
  o as libFbm,
  t as texturas,
  u as libRuido
} from "/js/game/textures.js";
import {
  r as hayAlcance
} from "/js/game/indicator-shapes.js";
import {
  n as elegir,
  t as azar
} from "/js/game/visual-random.js";
import {
  n as MallaShader,
  r as uniforme
} from "/js/game/shader-mesh.js";
import "/js/effects/beam-shared.js";
import {
  t as VisualRegla
} from "/js/rules/rule-visual.js";
import {
  i as polvoDeGolpe
} from "/js/effects/shot-particles.js";
import {
  r as proyectarPunto
} from "/js/effects/orb-shared.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  n as trazoAnillo
} from "/js/game/floor-shapes.js";
import { paintShader } from "/js/effects/shader-palette.js";

// Timing and numbers of the move (the radius comes from the rule: `radio`).
var T = {
  carga: .32,
  expansion: .45,
  recupera: .16,
  inicio: 14,
  empuje: 34,
  aturdimiento: .3,
  contacto: `proyectil`
};
var LIBERA = T.carga + T.expansion + T.recupera;

// radius of the wave front `t` seconds after the shout starts (fast at first, slows down at the edge)
function frenteDe(t, radio) {
  if (!(t > 0)) return 0;
  let n = Math.min(1, t / T.expansion);
  return T.inicio + (radio - T.inicio) * (1 - (1 - n) * (1 - n));
}

function limitar(x) {
  return Math.max(0, Math.min(1, x));
}

function suavizar(x) {
  x = limitar(x);
  return x * x * (3 - 2 * x);
}

// ---------------------------------------------------------------- the process (damage)

class Estruendo {
  constructor(ctx, caster, move) {
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.origen = { x: caster.pos.x, z: caster.pos.z };
    this.radio = move.radio ?? 105;
    this.id = nuevoId();
    this.fase = `carga`;
    this.t = 0;
    this.liberado = !1;
    this.cortado = !1;
    this.hitsAtStart = caster.hitsTaken;
    this.pasaron = new Set;
    caster.lockControl(!0);
    caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  update(dt) {
    this.t += dt;
    return this.fase === `carga` ? this.actualizarCarga() : this.fase !== `onda` || this.actualizarOnda();
  }
  destroy() {
    this.soltar();
  }
  actualizarCarga() {
    if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
      this.cortado = !0;
      this.emitirFase(`ahogo`);
      return this.terminar();
    }
    if (this.t >= T.carga) {
      this.fase = `onda`;
      this.caster.playOnce(`Shoot`, `Attack`, `Special`);
      this.emitirFase(`onda`);
    }
    return !1;
  }
  actualizarOnda() {
    let e = this.t - T.carga;
    !this.liberado && this.t >= LIBERA && this.soltar();
    this.golpear(e);
    return e >= 1.35 && this.terminar();
  }
  // Everyone but the caster: the rivals and, in 2v2, the ally (a different actor on the caster's own side).
  objetivos() {
    let ctx = this.ctx, caster = this.caster, lista_ = new Set(rivales(ctx, caster)), lado = ctx.ladoDe?.(caster);
    if (lado !== void 0)
      for (let a of ctx.actors)
        if (a !== caster && a.isAlive && !a.isRetired && ctx.ladoDe?.(a) === lado) lista_.add(a);
    lista_.delete(caster);
    return lista_;
  }
  golpear(e) {
    if (e > T.expansion + .05) return;
    let frente = frenteDe(e, this.radio);
    for (let obj of this.objetivos()) {
      if (this.pasaron.has(obj) || !obj.isAlive) continue;
      let dist = Math.hypot(obj.pos.x - this.origen.x, obj.pos.z - this.origen.z);
      if (dist - radioDe(obj) > frente) continue;
      this.pasaron.add(obj);
      let r = golpear(this.ctx, this.caster, obj, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: T.contacto,
        knockback: T.empuje,
        stun: T.aturdimiento
      }, this.origen);
      if (r) this.emitirFase(`golpe`, obj, r.dano);
    }
  }
  soltar() {
    this.liberado || (this.liberado = !0, this.caster.isAlive && this.caster.lockControl(!1));
  }
  emitirFase(nombre, a, dano) {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre,
      t: this.t,
      a,
      dano
    });
  }
  terminar() {
    this.fase = `fin`;
    return !0;
  }
}

// ---------------------------------------------------------------- the drawing (rings of sound)

var COLS = 72,
  FILAS = 6;

// A closed ring wall: the noise runs around the circle (no seam), the bands are whole turns of the angle.
var SHADER = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uRasgo;
uniform vec4 uColor;
${libRuido}
${libFbm}

const vec3 WHITE = vec3(1.0, 0.98, 0.99);
const vec3 CREAM = vec3(1.0, 0.86, 0.92);
const vec3 GOLD = vec3(0.97, 0.62, 0.76);
const vec3 OCHRE = vec3(0.7, 0.3, 0.42);

void main() {
  float ang = vUV.x * 6.2831853;
  float v = vUV.y;
  vec2 ring = vec2(cos(ang), sin(ang));
  float perfil = smoothstep(0.0, 0.18, v) * (1.0 - smoothstep(0.42, 1.0, v));
  float n = fbm(ring * 2.6 + vec2(uSeed, v * 2.4 - uTime * 2.6));
  float jirones = fbm(ring * 5.5 + vec2(-uSeed, v * 5.0 + uTime * 4.0));
  // it tears apart at the end: the noise eats bigger and bigger holes
  // (no angular stripes: they read as vertical sticks; same soft noise wall as Hyper Voice)
  float d = perfil * (0.5 + 0.75 * n) * (1.0 - uRasgo * smoothstep(0.35, 0.75, jirones + uRasgo * 0.3));
  d = clamp(d, 0.0, 1.0);
  float espeso = smoothstep(0.55, 0.95, d);
  vec3 col = mix(OCHRE, CREAM, smoothstep(0.05, 0.6, v));
  col = mix(mix(OCHRE, GOLD, 0.4), col, smoothstep(0.12, 0.5, d));
  col = mix(col, WHITE, espeso * 0.8);
  float a = d * 0.78 * uPower;
  finalColor = vec4(col * a, a) * uColor;
}
`;

function geometriaAnillo() {
  let n = COLS + 1,
    uvs = new Float32Array(n * (FILAS + 1) * 2);
  for (let f = 0; f <= FILAS; f++)
    for (let c = 0; c <= COLS; c++) {
      let i = (f * n + c) * 2;
      uvs[i] = c / COLS;
      uvs[i + 1] = f / FILAS;
    }
  let indices = new Uint32Array(COLS * FILAS * 6),
    k = 0;
  for (let f = 0; f < FILAS; f++)
    for (let c = 0; c < COLS; c++) {
      let i = f * n + c;
      indices.set([i, i + 1, i + n + 1, i, i + n + 1, i + n], k);
      k += 6;
    }
  return {
    positions: new Float32Array(n * (FILAS + 1) * 2),
    uvs,
    indices
  };
}

class AnilloSonoro extends MallaShader {
  // colors: another palette for the shader (Terrain Pulse)
  constructor(semilla = Math.random() * 50, colors = null) {
    let g = geometriaAnillo();
    super(new Geometria({
      positions: g.positions,
      uvs: g.uvs,
      indices: g.indices
    }), {
      fragment: colors ? paintShader(SHADER, colors) : SHADER,
      name: `boomburst-ring`,
      grupo: `shoutUniforms`,
      uniforms: {
        uTime: uniforme(0),
        uSeed: uniforme(semilla),
        uPower: uniforme(0),
        uRasgo: uniforme(0)
      }
    });
  }
  draw(e) {
    let visible = e.power > .004 && e.radio > 1;
    if (this.mesh.visible = visible, !visible) return;
    let pos = this.geometry.positions,
      n = COLS + 1;
    for (let c = 0; c <= COLS; c++) {
      let a = c / COLS * Math.PI * 2,
        p = proyectar(e.origen.x + Math.cos(a) * e.radio, e.origen.z + Math.sin(a) * e.radio, e.camX);
      for (let f = 0; f <= FILAS; f++) {
        let i = (f * n + c) * 2;
        pos[i] = p.sx;
        pos[i + 1] = p.sy - f / FILAS * e.alto * p.scale;
      }
    }
    this.geometry.getBuffer(`aPosition`).update();
    this.u.uTime = e.time;
    this.u.uPower = e.power;
    this.u.uRasgo = e.rasgo;
  }
}

var COL = {
    crema: 0xFFE3EE,
    golpe: 0xFFB8D0,
    polvo: [0xF0C0D4, 0xE0A0BC, 0xFFD8E6],
    piso: 0xFFD0E4,
    pisoEco: 0xE8A0BC
  },
  K = {
    eco: .09,
    ecoFuerza: .42,
    espesor: 8,
    // Lower walls: the readable look is the concentric floor rings, not tall smoke sticks
    alto: 10,
    altoPorRadio: .08,
    apaga: .22,
    soplos: 20,
    temblor: 6.4,
    temblorDur: .3,
    aplasta: .14,
    estira: .18,
    rebote: .34,
    // Floor ripples: several rings trailing the wave front on the ground
    anillosPiso: 4,
    pasoPiso: 14,
    grosorPiso: 3.2
  };

class VisualEstruendo extends VisualRegla {
  capas = [this.pieza(new AnilloSonoro), this.pieza(new AnilloSonoro)];
  eco = this.pieza(new AnilloSonoro);
  piso = new Lienzo;
  soltado = !1;
  accPolvo = 0;
  constructor(ctx, regla) {
    super(ctx, regla);
    ctx.fx.world.addChild(this.eco.mesh, ...this.capas.map(c => c.mesh));
    ctx.fx.floor.addChild(this.piso);
    this.caster.flashTint(COL.crema, T.carga);
  }
  destroy() {
    this.caster.setSquash(1, 1);
    this.piso.destroy();
    super.destroy();
  }
  alFase(e) {
    e.nombre === `onda` ? this.gritar() : e.nombre === `golpe` && e.a ? this.tocado(e.a.pos, e.a) : e.nombre === `ahogo` && (this.caster.setSquash(1, 1), this.soltado = !0);
  }
  dibujar(dt) {
    let r = this.regla;
    if (r.cortado) return !0;
    if (r.fase === `carga`) {
      // it inhales: squashes down before the shout
      let e = suavizar(r.t / T.carga);
      return this.caster.setSquash(1 - K.aplasta * e, 1 + K.aplasta * .7 * e), !1;
    }
    let i = r.t - T.carga;
    return this.cuerpo(i), this.frentes(i, dt), i > T.expansion + K.eco + K.apaga + .05 && this.soltado;
  }
  // the burst: a soft ring of puffs leaves the caster in every direction (no streaks / sticks: the
  // look comes from the wave walls, like Hyper Voice, but closed into a full circle)
  gritar() {
    let r = this.regla,
      camX = this.ctx.fx.camX,
      tex = texturas();
    this.ctx.fx.shake(K.temblor, K.temblorDur);
    for (let i = 0; i < K.soplos; i++) {
      let a = i / K.soplos * Math.PI * 2 + azar(-.1, .1),
        p = proyectarPunto(camX, { x: r.origen.x + Math.cos(a) * 12, z: r.origen.z + Math.sin(a) * 12 }, 0),
        q = proyectarPunto(camX, { x: r.origen.x + Math.cos(a) * 40, z: r.origen.z + Math.sin(a) * 40 }, 0);
      this.ctx.fx.smoke.spawn({
        texture: tex.puff,
        x: p.x,
        y: p.y - 4 * p.scale,
        vx: (q.x - p.x) * 5,
        vy: (q.y - p.y) * 5,
        drag: 2.6,
        life: azar(.3, .5),
        scaleFrom: .14 * p.scale,
        scaleTo: .4 * p.scale,
        alphaFrom: .5,
        alphaTo: 0,
        tint: elegir(COL.polvo),
        rotation: azar(0, 6.28),
        rotationSpeed: azar(-1, 1),
        depthScale: p.scale
      });
    }
  }
  cuerpo(e) {
    if (this.soltado) return;
    let t = limitar(e / K.rebote);
    if (t >= 1 || this.regla.liberado) {
      this.caster.setSquash(1, 1);
      this.soltado = !0;
      return;
    }
    let n = K.estira * Math.cos(t * Math.PI * 2.5) * (1 - t);
    this.caster.setSquash(1 + n, 1 - n * .6);
  }
  frentes(e, dt) {
    let r = this.regla,
      camX = this.ctx.fx.camX,
      capa = (malla, t, fuerza, desfase) => {
        let rad = frenteDe(t, r.radio) - desfase,
          c = t - T.expansion,
          apaga = limitar(c / K.apaga),
          p = t > 0 ? fuerza * (1 - apaga) : 0;
        return malla.draw({
          origen: r.origen,
          radio: rad,
          alto: K.alto + rad * K.altoPorRadio,
          power: p,
          rasgo: apaga,
          camX,
          time: this.time
        }), p > 0 ? rad : -1;
      },
      frente = capa(this.capas[0], e, 1, 0);
    capa(this.capas[1], e, .75, K.espesor);
    capa(this.eco, e - K.eco, K.ecoFuerza, 0);
    this.anillosSuelo(e, camX);
    this.accPolvo += dt;
    frente > 18 && this.accPolvo > .02 && (this.accPolvo = 0, this.polvo(r.origen, frente));
  }
  // Concentric ripples on the floor expanding from the caster (the main readable shape of the shout)
  anillosSuelo(e, camX) {
    let g = this.piso;
    g.clear();
    if (!(e > 0)) return;
    let origen = this.regla.origen,
      radio = this.regla.radio,
      apaga = limitar((e - T.expansion) / K.apaga);
    for (let i = 0; i < K.anillosPiso; i++) {
      let desfase = i * K.pasoPiso,
        // each ring lags behind the front a bit so they read as concentric circles racing outward
        tAnillo = e - i * .07,
        rad = frenteDe(tAnillo, radio) - desfase * .15;
      if (!(rad > 8) || tAnillo <= 0) continue;
      let viva = 1 - apaga,
        alfa = viva * (.55 - i * .1);
      if (!(alfa > .02)) continue;
      trazoAnillo(g, origen, rad, camX, {
        width: K.grosorPiso * (1.15 - i * .12),
        color: i === 0 ? COL.piso : COL.pisoEco,
        alpha: alfa
      });
    }
  }
  // dust kicked up along the whole rim of the wave
  polvo(origen, radio) {
    let camX = this.ctx.fx.camX,
      tex = texturas();
    for (let i = 0; i < 3; i++) {
      let a = azar(0, Math.PI * 2),
        p = proyectarPunto(camX, { x: origen.x + Math.cos(a) * radio, z: origen.z + Math.sin(a) * radio }, 0),
        q = proyectarPunto(camX, { x: origen.x + Math.cos(a) * (radio + 20), z: origen.z + Math.sin(a) * (radio + 20) }, 0);
      this.ctx.fx.smoke.spawn({
        texture: tex.puff,
        x: p.x,
        y: p.y - 2 * p.scale,
        vx: (q.x - p.x) * 4,
        vy: (q.y - p.y) * 4 - azar(10, 30) * p.scale,
        drag: 2.4,
        life: azar(.35, .6),
        scaleFrom: .12 * p.scale,
        scaleTo: .32 * p.scale,
        alphaFrom: .4,
        alphaTo: 0,
        tint: elegir(COL.polvo),
        rotation: azar(0, 6.28),
        rotationSpeed: azar(-1, 1),
        depthScale: p.scale
      });
    }
  }
  tocado(pos, quien) {
    quien.flashTint(COL.golpe, .16);
    let p = proyectarPunto(this.ctx.fx.camX, pos, 0);
    polvoDeGolpe(this.ctx.fx, p.x, p.y, p.scale, {
      n: 6,
      tinte: elegir(COL.polvo),
      alfa: .45,
      tam: .3,
      vel: 64,
      vida: .5
    });
    this.ctx.fx.shake(4.6, .2);
  }
}

// ---------------------------------------------------------------- module

var o = {
  ...reglas,
  cast(ctx, caster, move) {
    let proceso = new Estruendo(ctx, caster, move);
    return lista(ctx).add(proceso), ctx.fx.add(new VisualEstruendo(ctx, proceso)), !0;
  },
  bot: {
    wants: (move, {
      d: t
    }) => t <= (move.radio ?? 105) * .85
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 105, {
        gap: 0,
        fill: .2
      });
    },
    wouldHit: e => hayAlcance(e, T.contacto, e.caster.pos, e.move.radio ?? 105, !0)
  }
};
export { o as default, AnilloSonoro as SoundRing };
