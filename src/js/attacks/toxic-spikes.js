// Púas Tóxicas (toxic-spikes): Poison status trap, no damage.
// Same structure as Stealth Rock (stealth-rock.js): the caster throws a ring of shards at a spot of the arena
// (240 reach, radius 100) and they stay on the floor for 10 s. Differences:
//  - instead of shards they are purple caltrops (small balls with spikes) and a toxic gas hangs over the zone;
//  - nobody loses HP: whoever STEPS on the zone is poisoned. Every actor has its own step counter on this hazard:
//    steps 1 and 2 apply normal poison, step 3 upgrades it to badly poison (and no later step resets it);
//  - one layer only (the recharge almost never allows placing a second one).
// A "step" is the same event Stealth Rock uses to hurt: entering the zone (at most once per 1.5 s per rival) or
// staying inside (one more step every 1 s). Poison / Steel are immune (same rule as the poison status), and so is whoever is
// off the ground: Flying type or Levitate (the official rule, spikesReach in weather.js).
import {
  $a as obtenerMapa,
  Ui as contacto,
  Xi as direccion,
  prToxicSpikes as reglaBase,
  eo as sujetar,
  ja as proyectar,
  uo as config,
  xa as puedeEnvenenarse,
  zi as distancia
} from "/js/rules/regions.js";
import {
  $ as rivalesDe,
  D as puntoDeCabeza,
  Q as objetivosDe,
  b as envenenar,
  d as envenenarGrave,
  gt as procesos,
  ht as nuevoId,
  l as escalon,
  o as suavizar,
  t as limitar,
  vt as bus,
  yt as emitir
} from "/js/game/curves.js";
import { s as Sprite } from "/js/engine/filter.js";
import { f as alcanceDe, t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { r as proyectarAlto, t as disco } from "/js/game/floor-shapes.js";
import { t as eventos } from "/js/game/battle-events.js";
import "/js/game/visual-random.js";
import { n as astillas } from "/js/effects/rock-art.js";
import { c as rueda, l as rotacion, r as aplicar } from "/js/effects/rock-shapes.js";
import { i as apuntar } from "/js/effects/rock-throw-shared.js";
import { t as indicador } from "/js/effects/thrown.js";
import { i as hayTrampa, n as registrar, r as soltar } from "/js/effects/floor-traps.js";

var L = {
  carga: .22,
  vuelo: .32,
  duracion: 10,
  porRival: 1.5,
  cada: 1,
  pasosGrave: 3,
  radio: 100,
  contacto: `picado`
};

// Purple palette: gas and chips use these colours.
var VENENO = {
  piedra: 0xb070f0,
  sombra: 0x2a0f3a,
  suelo: 0x3a1a55,
  gas: [0x9b4dca, 0xb36ad6, 0x7a35a8, 0xc58be8],
  gasOscuro: 0x5a2480,
  texto: 0xd9a3ff
};

function enZona(centro, radio, pos, estado) {
  return contacto(L.contacto, estado) > 0 && distancia(centro, pos) <= radio;
}

function entra(antes, ahora, ultimo, t) {
  return ahora && !antes && t - ultimo >= L.porRival;
}

function sigue(ahora, ultimo, t) {
  return ahora && t - ultimo >= L.cada;
}

function tinte() {
  return VENENO.gas[Math.floor(Math.random() * VENENO.gas.length)];
}

var ORO = Math.PI * (3 - Math.sqrt(5));

// Spiral of caltrop slots inside the radius (same layout as Stealth Rock, a bit fewer and thinner shards).
function repartir(radio, rnd, n = 48) {
  let lugares = [];
  for (let i = 0; i < n; i++) {
    let size = 2.2 + 1.8 * rnd(),
      ang = i * ORO + (rnd() - .5) * .5,
      d = Math.max(0, radio - size) * ((i + rnd()) / n) ** .7;
    lugares.push({
      off: { x: Math.cos(ang) * d, z: Math.sin(ang) * d },
      altura: 5 + 22 * rnd(),
      fase: rnd() * Math.PI * 2,
      size,
      giro: rnd() < .5 ? -1 : 1
    });
  }
  return lugares;
}

var Q = {
  bob: 2.2,
  spin: .6,
  turn: .35,
  orbit: .06,
  stab: 7,
  scrape: 2,
  stabTime: .09,
  regrow: 1.1,
  gasRate: 16,
  drop: .35,
  fadeOut: .5
};
var UNIDAD = .66;
// Caltrop: a ball with 8 spikes (towards the corners of a cube), turned in 3D with the same rotation the stones use
var PUAS = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)])));
var ABROJO = {
  bola: .75,
  largo: 1.75,
  ancho: .32,
  borde: 0x2a0f3a,
  cuerpo: 0xb070f0,
  sombra: 0x7a35a8,
  luz: 0xe2c2ff
};

function dibujarAbrojo(g, x, y, u, rot, alfa) {
  g.clear();
  let puas = PUAS.map(d => aplicar(rot, d)).sort((a, b) => a[2] - b[2]),
    trazo = { width: Math.max(.5, u * .07), color: ABROJO.borde, alpha: alfa },
    pua = d => {
      let px = -d[1], py = d[0], n = Math.hypot(px, py) || 1,
        bx = x + d[0] * u * ABROJO.bola * .7, by = y - d[1] * u * ABROJO.bola * .7,
        w = u * ABROJO.ancho;
      g.poly([bx + py / n * w, by + px / n * w, x + d[0] * u * ABROJO.largo, y - d[1] * u * ABROJO.largo, bx - py / n * w, by - px / n * w], !0).fill({ color: d[2] > 0 ? ABROJO.cuerpo : ABROJO.sombra, alpha: alfa }).stroke(trazo);
    };
  // Spikes behind the ball, the ball, then the spikes in front
  for (let d of puas) d[2] < 0 && pua(d);
  g.circle(x, y, u * ABROJO.bola).fill({ color: ABROJO.cuerpo, alpha: alfa }).stroke(trazo);
  g.circle(x - u * ABROJO.bola * .3, y - u * ABROJO.bola * .3, u * ABROJO.bola * .35).fill({ color: ABROJO.luz, alpha: alfa * .8 });
  for (let d of puas) d[2] >= 0 && pua(d);
}

var Vista = class {
  ctx;
  caster;
  regla;
  center;
  radio;
  stones;
  floorG = new Lienzo();
  soltarOyente;
  phase = `carga`;
  t = 0;
  armedAt = 0;
  endAt = 0;
  orbit = 0;
  gasAcc = 0;
  dt = 0;
  crumbled = !1;
  constructor(ctx, regla) {
    this.ctx = ctx, this.regla = regla, this.caster = regla.caster, this.center = regla.centro, this.radio = regla.radio, astillas();
    let disc = texturas().disc,
      padre = this.caster.container.parent ?? ctx.fx.world;
    ctx.fx.floor.addChild(this.floorG);
    this.stones = repartir(this.radio, Math.random).map((lugar, i) => {
      let rock = new Lienzo(),
        sombra = new Sprite(disc);
      sombra.anchor.set(.5), sombra.tint = VENENO.sombra, sombra.visible = !1;
      padre.addChild(rock), ctx.fx.floor.addChild(sombra);
      return {
        lugar,
        rock,
        yaw: Math.random() * 6.28,
        shadow: sombra,
        rot: (Math.random() - .5) * .6,
        stabAt: -1,
        stabTo: null
      };
    }), this.soltarOyente = bus(ctx).escuchar(e => this.alEmitir(e));
  }
  update(dt) {
    switch (this.t += dt, this.dt = dt, this.orbit += Q.orbit * dt, this.phase) {
      case `carga`:
        this.gatherGas(dt);
        break;
      case `armada`:
        this.floatGas(dt);
        break;
      case `cae`:
        if (!this.crumbled && this.t - this.endAt >= Q.drop && this.crumble(), this.t - this.endAt >= Q.drop + Q.fadeOut) return this.soltarOyente(), !0;
        break;
      case `cancelada`:
        return this.soltarOyente(), !0;
    }
    return this.draw(), !1;
  }
  destroy() {
    this.soltarOyente(), this.floorG.destroy();
    for (let s of this.stones) s.rock.destroy(), s.shadow.destroy();
  }
  alEmitir(e) {
    if (e.tipo === `fase` && e.proceso === this.regla.id) switch (e.nombre) {
      case `ahogo`:
        this.gasBurst(this.caster.pos, 6, .6), this.phase = `cancelada`;
        break;
      case `vuelo`:
        this.phase = `vuelo`;
        break;
      case `armada`:
        this.phase = `armada`, this.armedAt = e.t, this.ctx.fx.shake(2, .12), this.gasRing();
        break;
      case `cae`:
        this.phase = `cae`, this.endAt = e.t;
        break;
      case `cancelada`:
        this.phase = `cancelada`;
        break;
      case `entrada`:
      case `raspon`:
        e.a && this.pinchazo(e.a, e.nombre === `entrada`, e.inmune, e.grave);
    }
  }
  crumble() {
    this.crumbled = !0, this.stones.forEach((s, i) => {
      i % 4 == 0 && this.gasBurst(this.slotOf(s), 2, .5);
    }), this.ctx.fx.shake(1, .08);
  }
  // A shard stabs toward whoever stepped on the zone, a puff of gas leaves them; no damage number (it is a status).
  pinchazo(actor, entrada, inmune, grave) {
    let cerca = this.stones.filter(s => s.stabAt < 0 || this.t - s.stabAt > Q.regrow).map(s => {
      let p = this.slotOf(s);
      return { s, d: Math.hypot(p.x - actor.x, p.z - actor.z) };
    }).sort((a, b) => a.d - b.d).slice(0, entrada ? Q.stab : Q.scrape);
    for (let { s } of cerca) s.stabAt = this.t, s.stabTo = actor.pos;
    if (inmune) {
      entrada && this.ctx.fx.floatingText(actor.bodyScreenPoint, eventos().inmune, 12303291, actor.depthScale);
      return;
    }
    entrada && this.ctx.fx.floatingText(puntoDeCabeza(actor), eventos().puasToxicas, VENENO.texto, actor.depthScale);
    this.gasBurst(actor.pos, grave ? 12 : entrada ? 8 : 4, grave ? 1 : .7, actor.bodyScreenPoint);
    entrada && this.ctx.fx.shake(grave ? 3 : 1.5, .1);
  }
  // Sparse purple chips gathered around the caster while the throw charges.
  gatherGas(dt) {
    if (Math.random() > dt * 30) return;
    let tx = texturas(),
      pies = this.caster.feetScreenPoint,
      s = this.caster.depthScale,
      ang = Math.random() * Math.PI * 2,
      d = (14 + Math.random() * 12) * s,
      tam = (.1 + Math.random() * .07) * s;
    this.ctx.fx.smoke.spawn({
      texture: tx.puff,
      x: pies.x + Math.cos(ang) * d,
      y: pies.y + Math.sin(ang) * d * .45,
      vx: -Math.cos(ang) * 14 * s,
      vy: -(30 + Math.random() * 30) * s,
      drag: 1.2,
      life: .4,
      scaleFrom: tam,
      scaleTo: tam * 2,
      alphaFrom: .5,
      alphaTo: 0,
      tint: tinte(),
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 3,
      depthScale: s
    });
  }
  // Toxic gas rising slowly over the whole zone while it is armed (a few wisps and the odd bubble).
  floatGas(dt) {
    this.gasAcc += dt * Q.gasRate;
    let tx = texturas(),
      camX = this.ctx.fx.camX;
    for (; this.gasAcc >= 1;) {
      --this.gasAcc;
      let ang = Math.random() * Math.PI * 2,
        r = Math.random() ** .75 * this.radio * .95,
        p = proyectar(this.center.x + Math.cos(ang) * r, this.center.z + Math.sin(ang) * r, camX),
        s = p.scale,
        lado = ang + Math.PI / 2;
      this.ctx.fx.smoke.spawn({
        texture: tx.puff,
        x: p.sx,
        y: p.sy - 2 * s,
        vx: Math.cos(lado) * 8 * s,
        vy: -(10 + Math.random() * 12) * s,
        drag: .5,
        life: 1.6 + Math.random() * 1,
        scaleFrom: .16 * s,
        scaleTo: (.42 + Math.random() * .2) * s,
        alphaFrom: .36,
        alphaTo: 0,
        tint: Math.random() < .35 ? VENENO.gasOscuro : tinte(),
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * .8,
        depthScale: s
      });
      Math.random() < .22 && this.ctx.fx.particles.spawn({
        texture: tx.disc,
        x: p.sx + (Math.random() - .5) * 6 * s,
        y: p.sy - 3 * s,
        vx: (Math.random() - .5) * 8 * s,
        vy: -(26 + Math.random() * 22) * s,
        drag: .6,
        life: .8 + Math.random() * .5,
        scaleFrom: (.03 + Math.random() * .03) * s,
        scaleTo: .01 * s,
        alphaFrom: .8,
        alphaTo: 0,
        tint: VENENO.gas[3],
        depthScale: s
      });
    }
  }
  // Ring of gas that spreads out from the middle when the shards land.
  gasRing() {
    let tx = texturas(),
      camX = this.ctx.fx.camX;
    for (let i = 0; i < 30; i++) {
      let ang = i / 30 * Math.PI * 2 + Math.random() * .3,
        k = .2 + Math.random() * .4,
        a = proyectar(this.center.x + Math.cos(ang) * this.radio * k, this.center.z + Math.sin(ang) * this.radio * k, camX),
        b = proyectar(this.center.x + Math.cos(ang) * this.radio, this.center.z + Math.sin(ang) * this.radio, camX),
        s = a.scale,
        atras = Math.sin(ang) < -.2;
      (atras ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
        texture: tx.puff,
        x: a.sx,
        y: a.sy - 2 * s,
        vx: (b.sx - a.sx) * 2,
        vy: (b.sy - a.sy) * 2 - 8 * s,
        drag: 3,
        life: .6 + Math.random() * .35,
        scaleFrom: .2 * s,
        scaleTo: (.5 + Math.random() * .2) * s,
        alphaFrom: atras ? .45 : .6,
        alphaTo: 0,
        tint: Math.random() < .35 ? VENENO.gasOscuro : tinte(),
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.6,
        depthScale: s
      });
    }
  }
  // Purple shard chips plus a puff of gas (when something steps on the zone, or it breaks).
  gasBurst(pos, n, fuerza, pantalla) {
    let chips = astillas(),
      p = proyectar(pos.x, pos.z, this.ctx.fx.camX),
      s = p.scale,
      x = pantalla?.x ?? p.sx,
      y = pantalla?.y ?? p.sy - 8 * s;
    this.ctx.fx.particles.burst(n, i => {
      let ang = Math.random() * Math.PI * 2,
        v = (70 + Math.random() * 120) * fuerza * s,
        tam = (.07 + Math.random() * .07) * s;
      return {
        texture: chips[i % chips.length] ?? texturas().disc,
        x,
        y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v * .6 - 80 * fuerza * s,
        gravity: 700 * s,
        life: .45 + Math.random() * .25,
        scaleFrom: tam,
        scaleTo: tam * .8,
        alphaFrom: 1,
        alphaTo: .2,
        tint: VENENO.piedra,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 16,
        depthScale: s
      };
    });
    let puff = texturas().puff;
    this.ctx.fx.smoke.burst(3 + Math.round(n / 3), () => ({
      texture: puff,
      x: x + (Math.random() - .5) * 12 * s,
      y,
      vx: (Math.random() - .5) * 34 * s,
      vy: -(18 + Math.random() * 26) * s,
      drag: 1.2,
      life: .7 + Math.random() * .4,
      scaleFrom: .18 * s,
      scaleTo: .5 * s,
      alphaFrom: .55,
      alphaTo: 0,
      tint: tinte(),
      depthScale: s
    }));
  }
  slotOf(s) {
    let off = s.lugar.off,
      c = Math.cos(this.orbit),
      sn = Math.sin(this.orbit);
    return {
      x: this.center.x + off.x * c - off.z * sn,
      z: this.center.z + off.x * sn + off.z * c
    };
  }
  stoneAt(s, i) {
    let lugar = s.lugar,
      p = this.slotOf(s),
      bob = Math.sin(this.t * 2.1 + lugar.fase) * Q.bob;
    if (this.phase === `carga`) {
      let k = limitar(this.t / L.carga),
        ang = i / this.stones.length * Math.PI * 2 + this.t * 3,
        r = 12 + i % 3 * 6;
      return {
        pos: {
          x: this.caster.x + Math.cos(ang) * r,
          z: this.caster.z + Math.sin(ang) * r * .7
        },
        h: 6 + (16 + i % 4 * 5) * suavizar(k),
        k: .5 + .3 * k,
        alpha: 1
      };
    }
    if (this.phase === `vuelo`) {
      let k = limitar((this.t - L.carga) / L.vuelo),
        c = this.caster.pos;
      return {
        pos: {
          x: c.x + (p.x - c.x) * k,
          z: c.z + (p.z - c.z) * k
        },
        h: 28 * (1 - k) + lugar.altura * k + 4 * k * (1 - k) * 34,
        k: .8 + .2 * k,
        alpha: 1
      };
    }
    if (this.phase === `cae`) {
      let e = this.t - this.endAt,
        k = limitar(e / Q.drop),
        a = 1 - escalon(e, Q.drop, Q.drop + Q.fadeOut);
      return {
        pos: p,
        h: Math.max(0, lugar.altura * (1 - k * k)),
        k: 1,
        alpha: a
      };
    }
    if (this.phase !== `armada`) return null;
    if (s.stabAt >= 0 && s.stabTo) {
      let e = this.t - s.stabAt;
      if (e < Q.stabTime) {
        let k = e / Q.stabTime;
        return {
          pos: {
            x: p.x + (s.stabTo.x - p.x) * k,
            z: p.z + (s.stabTo.z - p.z) * k
          },
          h: lugar.altura * (1 - k) + 14 * k,
          k: 1,
          alpha: 1
        };
      }
      if (e < Q.regrow) {
        let k = escalon(e, Q.regrow * .55, Q.regrow);
        return k > 0 ? {
          pos: p,
          h: lugar.altura + bob,
          k: suavizar(k),
          alpha: 1
        } : null;
      }
    }
    let a = escalon(this.t - this.armedAt, 0, .25);
    return {
      pos: p,
      h: lugar.altura + bob + (1 - a) * 4 * Math.sin(a * 9),
      k: 1,
      alpha: 1
    };
  }
  draw() {
    let camX = this.ctx.fx.camX,
      g = this.floorG;
    g.clear();
    let visible = this.phase === `armada` ? suavizar(escalon(this.t - this.armedAt, 0, .3)) : this.phase === `cae` ? 1 - limitar((this.t - this.endAt) / (Q.drop + Q.fadeOut)) : 0;
    if (visible > 0) {
      // Slow "breathing" of the stain so the zone reads as something alive.
      let pulso = 1 + .12 * Math.sin(this.t * 2.4);
      for (let [r, a] of [
        [1.04, .04],
        [.9, .045],
        [.74, .05],
        [.55, .055],
        [.34, .055]
      ]) disco(g, this.center, this.radio * r, camX, VENENO.suelo, a * visible * pulso);
    }
    let volando = this.phase === `carga` || this.phase === `vuelo`;
    this.stones.forEach((s, i) => {
      let st = this.stoneAt(s, i);
      if (!st || st.alpha <= 0 || st.k <= 0) {
        s.rock.visible = !1, s.shadow.visible = !1;
        return;
      }
      s.rot += (volando ? 7 : Q.spin) * s.lugar.giro * this.dt;
      let p = proyectarAlto(st.pos, camX, st.h),
        tam = s.lugar.size * st.k * p.scale;
      s.yaw += Math.PI * 2 * Q.turn * s.lugar.giro * this.dt * (volando ? 4 : 1);
      let u = tam * UNIDAD,
        rot = rotacion({ yaw: s.yaw, rueda: rueda(s.rot) });
      s.rock.visible = !0, s.rock.zIndex = volando ? -this.caster.z + .5 : -st.pos.z, dibujarAbrojo(s.rock, p.x, p.y - tam * .8, u * 1.3, rot, st.alpha);
      let sombraK = 1 - Math.min(1, st.h / 40),
        q = proyectar(st.pos.x, st.pos.z, camX),
        sombra = s.shadow;
      sombra.visible = !0, sombra.position.set(q.sx, q.sy);
      let k = s.lugar.size * st.k * (1.1 + .4 * sombraK) * q.scale / 64;
      sombra.scale.set(k * 1.6, k * .7), sombra.alpha = (.12 + .2 * sombraK) * st.alpha;
    });
  }
};

function hayPuas(actor) {
  return hayTrampa(actor, `toxic-spikes`);
}

function donde(ctx, lanzador, regla, objetivo) {
  let posiciones = objetivosDe(ctx, lanzador).map(e => e.pos),
    mapa = obtenerMapa(ctx);
  return sujetar(mapa, apuntar(mapa, lanzador.pos, objetivo, posiciones, alcanceDe(regla) || 240, config.aimAssistRadius, direccion(lanzador.direction)), 0);
}

var Trampa = class {
  caster;
  move;
  centro;
  radio;
  id = nuevoId();
  fase = `carga`;
  t = 0;
  armedAt = 0;
  endAt = 0;
  ultimo = null;
  ctx;
  hitsAtStart;
  dentro = new Map;
  ultimoPaso = new Map;
  ultimoTick = new Map;
  pasos = new Map;
  released = !1;
  constructor(ctx, lanzador, mov, centro) {
    this.ctx = ctx, this.caster = lanzador, this.move = mov, this.centro = centro, this.radio = mov.radio ?? L.radio, this.hitsAtStart = lanzador.hitsTaken, registrar(this), lanzador.faceTowardWorld(centro), lanzador.playOnce(`Charge`, `Shoot`, `Attack`), lanzador.lockControl(!0);
  }
  get moveId() {
    return this.move.id;
  }
  get zonas() {
    return [{
      centro: this.centro,
      radio: this.radio
    }];
  }
  update(dt) {
    switch (this.t += dt, this.fase) {
      case `carga`:
        if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
          this.fase = `cancelada`, this.avisar(`ahogo`, { en: this.caster.pos }), this.release();
          break;
        }
        this.t >= L.carga && (this.release(), this.caster.playOnce(`Shoot`, `Attack`), this.fase = `vuelo`, this.avisar(`vuelo`));
        break;
      case `vuelo`:
        this.t >= L.carga + L.vuelo && this.armar();
        break;
      case `armada`:
        this.revisarPisadas(), this.t - this.armedAt >= L.duracion && this.collapse();
        break;
      case `cae`:
      case `cancelada`:
        return !0;
    }
    return !1;
  }
  destroy() {
    this.release(), soltar(this);
  }
  collapse() {
    this.fase !== `cae` && this.fase !== `cancelada` && (this.release(), this.fase === `armada` ? (this.fase = `cae`, this.endAt = this.t, soltar(this), this.avisar(`cae`)) : (this.fase = `cancelada`, this.avisar(`cancelada`)));
  }
  armar() {
    this.fase = `armada`, this.armedAt = this.t, this.avisar(`armada`);
  }
  // Same detection as Stealth Rock: entering (rate-limited per rival) or staying inside one more second.
  revisarPisadas() {
    for (let actor of rivalesDe(this.ctx, this.caster)) {
      let antes = this.dentro.get(actor) ?? !1,
        ahora = !actor.isInvulnerable && enZona(this.centro, this.radio, actor.pos, actor.estado);
      this.dentro.set(actor, ahora);
      if (entra(antes, ahora, this.ultimoPaso.get(actor) ?? -1 / 0, this.t)) this.ultimoPaso.set(actor, this.t), this.ultimoTick.set(actor, this.t), this.pisar(actor, !0);
      else if (antes && sigue(ahora, this.ultimoTick.get(actor) ?? this.t, this.t)) this.ultimoTick.set(actor, this.t), this.pisar(actor, !1);
      else ahora && !antes && this.ultimoTick.set(actor, this.t);
    }
  }
  // One step of `actor` on the zone: steps before the 3rd poison, the 3rd (and later ones while not yet badly
  // poisoned) upgrades to badly poison. Calling the badly-poison API again once it is already badly poisoned would
  // restart its escalating damage, so it is skipped.
  pisar(actor, entrada) {
    if (actor.objetos?.lleva?.(`botas`) || !window.__PR_CLIMA.spikesReach(actor)) {
      this.ultimo = { a: actor, inmune: !0, grave: !1, paso: this.pasos.get(actor) ?? 0, entrada };
      this.avisar(entrada ? `entrada` : `raspon`, {
        en: actor.pos,
        a: actor,
        inmune: !0,
        grave: !1,
        paso: this.pasos.get(actor) ?? 0
      });
      return
    }
    let n = (this.pasos.get(actor) ?? 0) + 1;
    this.pasos.set(actor, n);
    let inmune = !puedeEnvenenarse(actor.tipos),
      grave = !1;
    if (!inmune) {
      actor.__statusFrom = this.caster;
      if (n >= L.pasosGrave) actor.isBadlyPoisoned || (grave = envenenarGrave(this.ctx, actor));
      else envenenar(this.ctx, actor);
      actor.__statusFrom = null;
    }
    this.ultimo = { a: actor, inmune, grave, paso: n, entrada };
    this.avisar(entrada ? `entrada` : `raspon`, {
      en: actor.pos,
      a: actor,
      inmune,
      grave,
      paso: n
    });
  }
  avisar(nombre, extra = {}) {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre,
      t: this.t,
      ...extra
    });
  }
  release() {
    this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1));
  }
};

function lanzar(ctx, lanzador, mov, objetivo, alCrear) {
  let trampa = new Trampa(ctx, lanzador, mov, donde(ctx, lanzador, mov, objetivo));
  return alCrear?.(trampa), procesos(ctx).add(trampa), !0;
}

var toxicSpikes = {
  ...reglaBase,
  bot: {
    wants: (mov, { d, self, player }) => d <= alcanceDe(mov) + (mov.radio ?? L.radio) * .6 && !hayPuas(self) && window.__PR_CLIMA.spikesReach(player)
  },
  cast: (ctx, lanzador, mov, objetivo) => lanzar(ctx, lanzador, mov, objetivo, t => ctx.fx.add(new Vista(ctx, t))),
  indicator: indicador(donde, e => e.radio ?? L.radio, .2, L.contacto)
};
export { toxicSpikes as default };
