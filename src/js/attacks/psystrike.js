import { e5_pstrike as reglas, Mi as hastaPared, ja as aPantalla, uo as medidas, zi as distancia } from "/js/rules/regions.js";
import { c as mezclar, gt as procesos, l as avance, vt as eventos } from "/js/game/curves.js";
import { f as alcanceDe, p as direccion, t as texturas } from "/js/game/textures.js";
import { o as flechaAncho, r as tocaZona, s as tocaRecorrido } from "/js/game/indicator-shapes.js";
import { n as fraccion, r as enPantalla } from "/js/effects/orb-shared.js";
import { a as apuntar, o as bola, r as perfilCertera, t as OrbeAlPunto } from "/js/rules/orb-to-point-rule.js";
import { s as Sprite } from "/js/engine/filter.js";
import { n as Nube, t as cortes } from "/js/effects/blotch-dissolve.js";
import { a as fatuo, i as humo, n as brillo, o as poner, t as aro } from "/js/effects/shot-particles.js";
import { n as unoDe, t as azar } from "/js/game/visual-random.js";

// Psystrike: a black hole that advances towards the aimed point and, on arrival or on hitting
// someone, contracts and bursts in an area (the rule of Aura Sphere, orbeAlPuntoRegla-*.js, with
// Psystrike's speed and reach). Same drawing as before: dissolving cloud, halo, tilted
// accretion rings, waves closing towards the center, orbiting lights and an almost black core
// with a pink border.
var C = {
    nucleo: 1180700,
    sombra: 2757440,
    halo: 9055202,
    anillo: 11553535,
    borde: 16738005,
    luz: 16766709,
    humo: 2228275,
    chispas: [16738005, 12946687, 16777215]
  },
  T = {
    radio: 13,
    orbitantes: 5,
    orbita: 1.9,
    giro: 4.2,
    cadaOnda: .5,
    motas: 40,
    jirones: 10,
    contrae: .22,
    cola: .75,
    delante: 18,
    alturaEstallido: 18
  },
  PERFIL = { ...perfilCertera, radioOrbe: T.radio, empuje: 40, cortaAlRetirarse: !0 };

class VistaAgujero {
  piezas = [];
  time = 0;
  t = 0;
  tg = 0;
  fase = `concentra`;
  alturaSalida = 30;
  acc = { mota: 0, jiron: 0 };
  ultima = { x: 0, y: 0, r: 0 };
  vel = { x: 0, y: 0 };
  golpe = null;
  constructor(c, r) {
    this.ctx = c, this.regla = r, this.caster = r.caster;
    let tx = texturas();
    let sprite = (tex, tinte, modo) => {
      let s = this.pieza(new Sprite(tex));
      return s.anchor.set(.5), s.tint = tinte, s.blendMode = modo, s.visible = !1, s;
    };
    this.nube = this.pieza(new Nube());
    this.halo = this.pieza(brillo(C.halo, !1));
    this.nucleo = sprite(tx.disc, C.nucleo, `normal`);
    this.sombra = sprite(tx.disc, C.sombra, `normal`);
    this.horizonte = sprite(tx.ring, C.borde, `add`);
    this.anillos = [sprite(tx.ring, C.anillo, `add`), sprite(tx.ring, C.borde, `add`)];
    this.ondas = [sprite(tx.ring, C.anillo, `add`), sprite(tx.ring, C.anillo, `add`)];
    this.orbitantes = Array.from({ length: T.orbitantes }, () => ({
      cuerpo: this.pieza(brillo(C.anillo, !1)),
      luz: this.pieza(brillo(C.luz, !1))
    }));
    c.fx.world.addChild(this.halo, ...this.ondas, this.nube.mesh, this.sombra, this.nucleo, this.horizonte, ...this.anillos,
      ...this.orbitantes.flatMap(o => [o.cuerpo, o.luz]));
    this.soltarOyente = eventos(c).escuchar(e => {
      e.tipo === `fase` && e.proceso === r.id && this.alFase(e.nombre, e.en);
    });
  }
  pieza(o) {
    return this.piezas.push(o), o;
  }
  update(dt) {
    this.time += dt, this.t += dt;
    switch (this.fase) {
      case `concentra`:
        return this.agujero(this.enManos(), .3 + .7 * avance(this.t, 0, bola.carga), dt), !1;
      case `vuelo`:
        return this.agujero(this.enVuelo(), 1, dt), !1;
      case `golpe`:
        return this.tg += dt, this.despues(this.tg), this.tg >= T.cola;
      default:
        return this.esconder(), !0;
    }
  }
  destroy() {
    this.soltarOyente?.();
    for (let o of this.piezas) o.destroy ? o.destroy() : o.mesh?.destroy();
  }
  alFase(nombre, en) {
    if (nombre === `vuelo`) {
      let e = this.enManos(),
        o = this.regla.origen;
      this.alturaSalida = (e.y - aPantalla(o.x, o.z, this.ctx.fx.camX).sy) / -e.s, this.fase = `vuelo`;
    } else if (nombre === `estalla`) this.alEstallar(en ?? this.regla.at(this.regla.recorrido));
    else if (nombre === `ahogo` || nombre === `apaga`) this.fase = `fin`, this.esconder();
  }
  // In front of the caster while it forms
  enManos() {
    let d = this.regla.dir,
      s = this.caster.depthScale || 1,
      b = this.caster.bodyScreenPoint,
      a = aPantalla(this.caster.x, this.caster.z, this.ctx.fx.camX),
      z = aPantalla(this.caster.x + d.x * 10, this.caster.z + d.z * 10, this.ctx.fx.camX),
      ox = z.sx - a.sx,
      oy = z.sy - a.sy,
      l = Math.hypot(ox, oy) || 1;
    return { x: b.x + ox / l * T.delante * s, y: b.y + oy / l * T.delante * s * .6 - 4 * s, s, ax: ox / l, ay: oy / l };
  }
  enVuelo() {
    let r = this.regla,
      q = enPantalla(this.ctx.fx.camX, r.at(r.recorrido), mezclar(this.alturaSalida, T.alturaEstallido, fraccion(r.recorrido, r.largo))),
      v = Math.hypot(this.vel.x, this.vel.y) || 1;
    return { x: q.x, y: q.y, s: q.scale, ax: this.vel.x / v, ay: this.vel.y / v };
  }
  agujero(p, tam, dt) {
    let r = T.radio * p.s * tam,
      lat = 1 + .07 * Math.sin(this.time * 9);
    dt > 0 && this.ultima.r > 0 && (this.vel = { x: (p.x - this.ultima.x) / dt, y: (p.y - this.ultima.y) / dt });
    this.ultima = { x: p.x, y: p.y, r: r };
    this.cuerpo(p.x, p.y, r, lat, 1);
    this.alrededor(p.x, p.y, r, 1);
    this.tragar(p.x, p.y, r, p.s, dt, 1);
    this.fase === `vuelo` && this.estela(p, dt);
  }
  // Cloud, halo and the black core with its border
  cuerpo(x, y, r, lat, alfa) {
    this.nube.mesh.position.set(x, y), this.nube.draw(r * 1.6, this.time, cortes.start, alfa);
    poner(this.halo, x, y, r * 3.4 * lat, .38 * alfa);
    poner(this.sombra, x, y, r * 1.25, .55 * alfa);
    poner(this.nucleo, x, y, r * .95, .95 * alfa);
    let b = this.horizonte;
    b.visible = alfa > 0 && r > .5, b.position.set(x, y), b.scale.set(r * 1.05 / 27.5), b.alpha = (.75 + .25 * Math.sin(this.time * 14)) * alfa;
  }
  // Tilted accretion rings, waves closing towards the center and orbiting lights
  alrededor(x, y, r, alfa) {
    let a = 27.5;
    this.anillos.forEach((o, i) => {
      o.visible = alfa > .01 && r > .5, o.position.set(x, y), o.rotation = (i ? -1 : 1) * (.35 + .12 * Math.sin(this.time * 2 + i)) + this.time * (i ? -.8 : 1.1);
      let c = r * (1.7 + .35 * i);
      o.scale.set(c / a, c * (.26 + .08 * Math.sin(this.time * 3 + i * 2)) / a), o.alpha = (.6 + .3 * Math.sin(this.time * 6 + i)) * alfa;
    });
    this.ondas.forEach((o, i) => {
      let s = (this.time / T.cadaOnda + i / this.ondas.length) % 1;
      o.visible = alfa > .01 && r > .5, o.position.set(x, y), o.rotation = 0, o.scale.set(r * (3.2 - 2.2 * s) / a), o.alpha = .5 * s * alfa;
    });
    let n = this.orbitantes.length;
    this.orbitantes.forEach((o, i) => {
      let ang = this.time * T.giro + i * Math.PI * 2 / n,
        atras = Math.sin(ang) < 0,
        ox = x + Math.cos(ang) * r * T.orbita,
        oy = y + Math.sin(ang) * r * T.orbita * .35,
        t = r * .3 * (atras ? .7 : 1);
      poner(o.cuerpo, ox, oy, t, (atras ? .35 : .85) * alfa), o.cuerpo.scale.set(t / 64, t * 1.5 / 64);
      poner(o.luz, ox, oy, t * .5, (atras ? .3 : .9) * alfa);
    });
  }
  // Specks of light falling towards the center, as if swallowed
  tragar(x, y, r, s, dt, alfa) {
    this.acc.mota += dt * T.motas * alfa;
    let tx = texturas();
    for (; this.acc.mota >= 1;) {
      --this.acc.mota;
      let ang = azar(0, Math.PI * 2),
        lejos = r * azar(2.6, 3.8),
        vida = azar(.25, .38);
      this.ctx.fx.particles.spawn({
        texture: tx.glow,
        x: x + Math.cos(ang) * lejos,
        y: y + Math.sin(ang) * lejos * .6,
        vx: this.vel.x - Math.cos(ang + .5) * lejos / vida,
        vy: this.vel.y - Math.sin(ang + .5) * lejos * .6 / vida,
        life: vida,
        scaleFrom: .06 * s,
        scaleTo: .012 * s,
        alphaFrom: .2,
        alphaTo: 1,
        tint: unoDe([C.luz, C.borde, C.anillo]),
        blend: `add`,
        depthScale: s
      });
    }
  }
  // Dark wisps behind
  estela(p, dt) {
    this.acc.jiron += dt * T.jirones;
    let tx = texturas();
    for (; this.acc.jiron >= 1;) {
      --this.acc.jiron;
      this.ctx.fx.smoke.spawn({
        texture: tx.puff,
        x: p.x - (p.ax || 0) * T.radio * p.s + azar(-4, 4) * p.s,
        y: p.y - (p.ay || 0) * T.radio * p.s + azar(-4, 4) * p.s,
        vx: azar(-12, 12) * p.s,
        vy: -azar(4, 14) * p.s,
        drag: 1.6,
        life: azar(.4, .6),
        scaleFrom: .22 * p.s,
        scaleTo: .5 * p.s,
        alphaFrom: .45,
        alphaTo: 0,
        tint: azar(0, 1) < .6 ? C.humo : C.sombra,
        rotation: azar(0, 6.28),
        rotationSpeed: azar(-2, 2),
        depthScale: p.s
      });
    }
  }
  // On arrival or impact: it contracts swallowing the light and then bursts in the area
  alEstallar(en) {
    let q = enPantalla(this.ctx.fx.camX, en, T.alturaEstallido),
      s = q.scale,
      area = this.regla.radio / 30;
    this.fase = `golpe`, this.tg = 0;
    this.golpe = { x: q.x, y: q.y, s, area, r: Math.max(this.ultima.r, T.radio * s), estallo: !1, pego: this.regla.golpeados.length > 0 };
    for (let b of this.regla.golpeados) b.flashTint?.(C.borde, .2);
    let tx = texturas();
    for (let i = 0; i < 16; i++) {
      let ang = i / 16 * Math.PI * 2,
        lejos = 46 * s * area;
      this.ctx.fx.particles.spawn({
        texture: tx.glow,
        x: q.x + Math.cos(ang) * lejos,
        y: q.y + Math.sin(ang) * lejos * .6,
        vx: -Math.cos(ang) * lejos / T.contrae,
        vy: -Math.sin(ang) * lejos * .6 / T.contrae,
        life: T.contrae,
        scaleFrom: .09 * s,
        scaleTo: .02 * s,
        alphaFrom: .4,
        alphaTo: 1,
        tint: unoDe(C.chispas),
        blend: `add`,
        depthScale: s
      });
    }
    aro(this.ctx.fx, q.x, q.y, s, { tinte: C.anillo, desde: 1.4 * area, hasta: .2, vida: T.contrae, alfa: .9 });
  }
  despues(t) {
    let g = this.golpe;
    if (!g) return this.esconder();
    if (t < T.contrae) {
      let k = 1 - t / T.contrae,
        r = g.r * (.35 + .65 * k);
      this.cuerpo(g.x, g.y, r, 1, 1);
      this.alrededor(g.x, g.y, r, k);
      return;
    }
    if (!g.estallo) g.estallo = !0, this.esconder(), this.estallar(g);
    let k = Math.min(1, (t - T.contrae) / (T.cola - T.contrae));
    this.nube.mesh.position.set(g.x, g.y), this.nube.draw(g.r * 1.8 * g.area, this.time, cortes.start + (cortes.end - cortes.start) * k, 1 - k);
  }
  estallar(g) {
    let fx = this.ctx.fx,
      s = g.s,
      a = g.area,
      tx = texturas();
    aro(fx, g.x, g.y, s, { tinte: C.borde, desde: .2, hasta: 1.6 * a, vida: .35, alfa: .9 });
    aro(fx, g.x, g.y, s, { tinte: C.anillo, desde: .3, hasta: 2.3 * a, vida: .45, alfa: .6 });
    aro(fx, g.x, g.y, s, { tinte: C.nucleo, desde: .5, hasta: 1.2 * a, vida: .3, alfa: .7, normal: !0 });
    humo(fx, g.x, g.y, s, { n: 10, tinte: C.humo, alfa: .55, tam: .6 * a, vel: 70 * a, vida: .6 });
    for (let i = 0; i < 10; i++) fatuo(fx, g.x + azar(-14, 14) * s * a, g.y + azar(-8, 8) * s * a, s, { tinte: C.anillo, luz: C.luz, tam: .2, vida: .5, sube: 1.2, abre: 30 * a });
    for (let i = 0; i < 18; i++) {
      let ang = azar(0, Math.PI * 2),
        v = azar(60, 150) * s * a;
      fx.particles.spawn({
        texture: tx.spark,
        x: g.x,
        y: g.y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v * .6,
        drag: 3,
        life: .4,
        scaleFrom: .13 * s,
        scaleTo: .02 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: unoDe(C.chispas),
        blend: `add`,
        depthScale: s
      });
    }
    fx.flash(C.anillo, g.pego ? .16 : .1, .14), fx.shake(g.pego ? 5 : 3, .18);
  }
  esconder() {
    this.nube.mesh.visible = !1;
    for (let o of [this.halo, this.nucleo, this.sombra, this.horizonte, ...this.anillos, ...this.ondas, ...this.orbitantes.flatMap(o => [o.cuerpo, o.luz])]) o.visible = !1;
  }
}

function lanzar(e, t, n, r, i) {
  let a = new OrbeAlPunto(e, t, n, r, PERFIL);
  return i?.(a), procesos(e).add(a), !0;
}

// Arrow to the point and the area circle, like Aura Sphere
function apuntado(t, n, r, a) {
  let o = alcanceDe(n) || 300,
    s = apuntar(t.pos, r, o, a, bola.minimo),
    c = direccion(t.pos, s, a),
    l = Math.min(distancia(t.pos, s), hastaPared(t.pos, c, o, t.mapa));
  return { dir: c, largo: l, centro: { x: t.pos.x + c.x * l, z: t.pos.z + c.z * l } };
}

var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, a => e.fx.add(new VistaAgujero(e, a))),
  bot: {
    wants: (e, { d: t }) => t >= 70 && t <= alcanceDe(e) * .85,
    alcanzaAire: !0
  },
  indicator: {
    draw(e, { caster: t, move: n, cursor: r, toCursor: i }) {
      let a = apuntado(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, flechaAncho(bola.radioBola)), e.target(a.centro, a.dir, n.radio ?? 50, { gap: 0, fill: .24 });
    },
    wouldHit(e) {
      let t = apuntado(e.caster, e.move, e.cursor, e.toCursor);
      return tocaRecorrido(e, bola.contacto, e.caster.pos, t.dir, t.largo, () => bola.radioBola + medidas.bodyRadius) || tocaZona(e, bola.contacto, t.centro, e.move.radio ?? 50);
    }
  }
};
export { d as default };
