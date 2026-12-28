import { t as texturas } from "/js/game/textures.js";
import { ja as pantalla, bo as arenaMundo, Wa as isOverVoid } from "/js/rules/regions.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { changesWith, typeUnder } from "/js/effects/field-moves.js";

// Size of the current battle floor (dojo narrower than the stadium, etc.).
// If it has not yet arrived from arena-*.js, uses the ctx map or the standard one (380×480).
// Do not call arenaDe: that name is already the actor list for the room AI.
function pisoDe(fx) {
  var m = ultimoCtx && ultimoCtx.mapa;
  var hw = fx && fx.arenaHalfWidth;
  var d = fx && fx.arenaDepth;
  if (!(typeof hw === "number" && hw > 0)) hw = m && m.halfWidth;
  if (!(typeof d === "number" && d > 0)) d = m && m.depth;
  return {
    halfWidth: typeof hw === "number" && hw > 0 ? hw : arenaMundo.halfWidth,
    depth: typeof d === "number" && d > 0 ? d : arenaMundo.depth
  };
}

// Arenas you can fall from (mapa.abismo: Nido, Derrumbe): the terrains are drawn only on the floor you step on, never
// over the void. The fight map (ctx.mapa) already holds the holes that opened during the fight. Other arenas: the whole floor
function overVoid(x, z) {
  var m = ultimoCtx && ultimoCtx.mapa;
  return !!(m && m.obstaculos && isOverVoid(m, { x: x, z: z }));
}

// A floor point for a terrain drawing, out of the void (null if none came up)
function pointOffVoid(sortear) {
  for (var i = 0; i < 12; i++) {
    var p = sortear();
    if (!overVoid(p.x, p.z)) return p;
  }
  return null;
}

// A shape of the map on screen (circle, capsule or rectangle), as a polygon
function shapePolygon(f, cam) {
  var pts = [], i, a, p;
  function put(x, z) { p = pantalla(x, z, cam); pts.push(p.sx, p.sy); }
  if (f.forma === "circulo") {
    for (i = 0; i < 40; i++) { a = (i / 40) * 6.2832; put(f.x + Math.cos(a) * f.radio, f.z + Math.sin(a) * f.radio); }
  } else if (f.forma === "capsula") {
    var ang = Math.atan2(f.z2 - f.z1, f.x2 - f.x1);
    for (i = 0; i <= 20; i++) { a = ang + Math.PI / 2 + (i / 20) * Math.PI; put(f.x1 + Math.cos(a) * f.radio, f.z1 + Math.sin(a) * f.radio); }
    for (i = 0; i <= 20; i++) { a = ang - Math.PI / 2 + (i / 20) * Math.PI; put(f.x2 + Math.cos(a) * f.radio, f.z2 + Math.sin(a) * f.radio); }
  } else if (f.forma === "rect") {
    put(f.xMin, f.zMin); put(f.xMax, f.zMin); put(f.xMax, f.zMax); put(f.xMin, f.zMax);
  }
  return pts;
}

// Mask with the floor you step on, for a terrain drawn as a whole (tint, rings): each floor circle of the "afuera"
// hole, minus the holes inside it. Without void (other arenas) the drawing has no mask. Goes away with the drawing.
function maskToFloor(fx, drawing) {
  var m = ultimoCtx && ultimoCtx.mapa;
  if (!m || m.abismo !== true || !m.obstaculos) {
    if (drawing.mask) { drawing.mask.destroy(); drawing.mask = null; }
    return;
  }
  var mask = drawing.mask;
  if (!mask) {
    mask = new drawing.constructor();
    fx.floor.addChild(mask);
    drawing.mask = mask;
    drawing.once("destroyed", function () { if (!mask.destroyed) mask.destroy(); });
  }
  mask.clear();
  var cam = fx.camX || 0;
  var holes = m.obstaculos.filter(function (o) { return o.tipo === "hoyo"; });
  holes.forEach(function (o) {
    if (o.forma.forma !== "afuera") return;
    o.forma.circulos.forEach(function (c) {
      mask.poly(shapePolygon({ forma: "circulo", x: c.x, z: c.z, radio: c.radio }, cam)).fill({ color: 16777215 });
      holes.forEach(function (h) {
        var f = h.forma;
        if (f.forma === "afuera") return;
        var cx = f.forma === "circulo" ? f.x : f.forma === "capsula" ? (f.x1 + f.x2) / 2 : (f.xMin + f.xMax) / 2;
        var cz = f.forma === "circulo" ? f.z : f.forma === "capsula" ? (f.z1 + f.z2) / 2 : (f.zMin + f.zMax) / 2;
        if (Math.hypot(cx - c.x, cz - c.z) < c.radio) mask.poly(shapePolygon(f, cam)).cut();
      });
    });
  });
}

// Three independent marks: weather, terrain and room (1 of each). Set by attacks and passives.
var DURA = 60;
// Rooms / gravity: half (they are not official weathers; we model them the same way).
var DURA_SALA = 30;
var DURA_DE = {
  raro: DURA_SALA, extrana: DURA_SALA, magica: DURA_SALA, gravedad: DURA_SALA
};
// niebla = Misty Terrain (it used to go under weather; now it is the 4th terrain)
var IDS_TERRENO = { electrico: 1, templado: 1, psiquico: 1, niebla: 1 };
var IDS_SALA = { raro: 1, extrana: 1, magica: 1, gravedad: 1 };
function categoriaDe(id) {
  if (IDS_TERRENO[id]) return "terreno";
  if (IDS_SALA[id]) return "sala";
  return "clima";
}
// Movement speed (hr in regions): 150 * (0.7 + 0.6 * stat / 130).
// Dex cap = 150 (Electrode / Mega-Alakazam…); floor = 5 (Munchlax).
var VEL_STAT_MAX = 150;
var VEL_STAT_MIN = 5;
function velMov(stat) {
  return 150 * (0.7 + 0.6 * (stat || 0) / 130);
}
var VEL_MAX = velMov(VEL_STAT_MAX);
var VEL_MIN = velMov(VEL_STAT_MIN);
// Drip: every damage or heal over time (sandstorm, weather passives) is 1 per
// GOTEO_POR of max HP (minimum 1) every GOTEO_CADA seconds. Changed here for everyone.
var GOTEO_CADA = 2;
var GOTEO_POR = 100;
function goteo(maxHp) {
  return Math.max(1, Math.floor((maxHp || 0) / GOTEO_POR));
}
var CURAS = { synthesis: 1, "morning-sun": 1, moonlight: 1 };
var CONGELA = { "ice-beam": 0.1, "ice-punch": 0.1, "ice-fang": 0.1, blizzard: 0.1, "powder-snow": 0.1 };
var ARENA_TONOS = [15255962, 12887412, 9132587, 10516552, 15786176];

function slotKey(cat) {
  return cat === "terreno" ? "terreno" : cat === "sala" ? "sala" : "clima";
}

function marcaDe(ctx, cat) {
  if (!ctx) return null;
  var m = ctx[slotKey(cat)];
  return m && m.id ? m : null;
}

function idDe(ctx, cat) {
  var m = marcaDe(ctx, cat);
  return m ? m.id : null;
}

// Weather id. For terrain/room: actualTerreno / actualSala.
function actual(ctx) {
  return idDe(ctx || ultimoCtx, "clima");
}
function actualTerreno(ctx) {
  return idDe(ctx || ultimoCtx, "terreno");
}
function actualSala(ctx) {
  return idDe(ctx || ultimoCtx, "sala");
}

// Snapshot of the 3 marks (HUD / arena). ids are null if there are none; remaining is in seconds.
export function marcas(ctx) {
  ctx = ctx || ultimoCtx;
  function fila(cat) {
    var m = marcaDe(ctx, cat);
    return { id: m ? m.id : null, queda: m ? m.queda : 0 };
  }
  return { clima: fila("clima"), terreno: fila("terreno"), sala: fila("sala") };
}

// Is this id active? Cloud Nine cancels weather and terrain (not rooms).
function hay(id, ctx) {
  ctx = ctx || ultimoCtx;
  if (!id || !ctx) return false;
  var cat = categoriaDe(id);
  if (ctx.__aclimatado && cat !== "sala") return false;
  return idDe(ctx, cat) === id;
}

// Compat: id of the effective weather. Terrain/room → hay(...).
// With Cloud Nine: null even though the banner/drawing remain.
export function efectivo(ctx) {
  ctx = ctx || ultimoCtx;
  if (!ctx || ctx.__aclimatado) return null;
  return idDe(ctx, "clima");
}

// Weather passives also apply in that weather's arena (only them: not the rest of the weather)
var ultimoCtx = null;

function idMapa(ctx, actor) {
  var m = (ctx && ctx.mapa) || (actor && actor.mapa);
  return m && m.id ? m.id : null;
}

// The fight data of an arena id (js/arenas/<id>.js), or null
function datosDeArena(id) {
  return (typeof window !== "undefined" && window.__PR_ARENAS && window.__PR_ARENAS.mapa(id)) || null;
}

// The weather a passive sees (only weather / arena→weather). Terrains do not count here.
function dePasiva(ctx, actor) {
  ctx = ctx || ultimoCtx;
  if (!ctx || ctx.__aclimatado) return null;
  var c = idDe(ctx, "clima");
  if (c) return c;
  // the arena's own weather ("clima" in its fight data: rain in Agua, sun in Planta…)
  var d = datosDeArena(idMapa(ctx, actor));
  return (d && d.clima) || null;
}

// The arenas with "abismo" (void with holes: the nest and Derrumbe): no Gravity there (the AI would kill itself).
function esNidoDeAbismo(id) {
  var d = datosDeArena(id);
  return !!(d && d.abismo === true);
}

function mapaDe(ctx, actor) {
  return idMapa(ctx || ultimoCtx, actor);
}

// Misty Terrain (terrain) does not change the map: this flag is read by visibility, aiming,
// the AI and the haze (curvas-*, seguimiento-*, ensayo-*), as well as the graveyard's mapa.niebla.
function marcarNiebla(si) {
  if (typeof window !== "undefined") window.__PR_NIEBLA_CLIMA = !!si;
}

function espejo(ctx) {
  if (!ctx) return;
  if (ctx.fx) {
    ctx.fx.climaId = idDe(ctx, "clima");
    ctx.fx.terrenoId = idDe(ctx, "terreno");
    ctx.fx.salaId = idDe(ctx, "sala");
    var cl = marcaDe(ctx, "clima");
    ctx.fx.climaDir = cl && cl.dir ? cl.dir : 1;
  }
  marcarNiebla(idDe(ctx, "terreno") === "niebla");
}

export function rayoAlInstante(ctx) {
  return hay("lluvia", ctx);
}

function poner(ctx, id, autor) {
  if (!ctx || !id) return;
  var cat = categoriaDe(id);
  var marca = { id: id, queda: DURA_DE[id] || DURA, arena: 0 };
  // Sandstorm: it blows toward where the caster's side faces (left side → right, right side → left)
  if (id === "arena") marca.dir = ladoDeActor(ctx, autor) === 1 ? -1 : 1;
  ctx[slotKey(cat)] = marca;
  espejo(ctx);
  if (!ctx.ensayo) sonidoAlPoner(id);
}

// Weather sound. Rain, sand and snow play in the background while they last (fading in and
// out); sun and Misty Terrain, once when set. Engine and volume: window.__PR_SFX_FONDO
var FONDO_VOL = 0.5;
var FONDO_FUNDIDO = 2;
var fondo = null;
var ultimoTick = 0;
var vigia = null;

function audio() {
  var S = typeof window !== "undefined" && window.__PR_SFX_FONDO;
  var motor = S && S.motor(), ac = S && S.ctx(), salida = S && S.efectos();
  return motor && ac && salida ? { motor: motor, ac: ac, salida: salida } : null;
}

function azar(a, b) { return a + Math.random() * (b - a); }
function unoDe(lista) { return lista[(Math.random() * lista.length) | 0]; }

function tocarEn(au, id, cuando, destino, vol, pan) {
  var g = au.ac.createGain();
  g.gain.value = vol;
  if (pan && au.ac.createStereoPanner) {
    var p = au.ac.createStereoPanner();
    p.pan.value = pan;
    g.connect(p);
    p.connect(destino);
  } else g.connect(destino);
  var s = au.motor.tocar(id, Math.max(0, cuando - au.ac.currentTime), g);
  if (s) s.addEventListener("ended", function () { g.disconnect(); });
  else g.disconnect();
}

var GOTAS = ["lluvia-gota-1", "lluvia-gota-2", "lluvia-gota-3", "lluvia-gota-4", "lluvia-gota-5"];
var RAFAGAS = ["arena-rafaga-1", "arena-rafaga-2", "arena-rafaga-3"];
var COPOS = ["nieve-copo-1", "nieve-copo-2", "nieve-copo-3", "nieve-copo-4", "nieve-copo-5", "nieve-copo-6"];
var CHISPAS = ["electro-chispa-1", "electro-chispa-2", "electro-chispa-3", "electro-chispa-4", "electro-chispa-5", "electro-chispa-6"];
var PLANES = {
  // Continuous hiss and random drops: single or in pairs, with uneven pauses (not a clock)
  lluvia: function (au, f, hasta) {
    while (f.cama < hasta) { tocarEn(au, "lluvia-cama", f.cama, f.salida, 0.6); f.cama += 2; }
    while (f.prox < hasta) {
      tocarEn(au, unoDe(GOTAS), f.prox, f.salida, azar(0.35, 1));
      if (Math.random() < 0.4) tocarEn(au, unoDe(GOTAS), f.prox + azar(0.07, 0.17), f.salida, azar(0.3, 0.8));
      f.prox += Math.random() < 0.15 ? azar(1.3, 2.2) : azar(0.25, 1.0);
    }
  },
  // Scattered chimes: each at a different distance (far ones much quieter) and at a point
  // from left to right; sometimes two in a row, and if a long gap remains, a distant one in the middle
  nieve: function (au, f, hasta) {
    while (f.prox < hasta) {
      var lejos = Math.random();
      tocarEn(au, unoDe(COPOS), f.prox, f.salida, 0.1 + 0.9 * (1 - lejos) * (1 - lejos), azar(-0.7, 0.7));
      if (Math.random() < 0.25) {
        var otro = Math.random();
        tocarEn(au, unoDe(COPOS), f.prox + azar(0.18, 0.35), f.salida, 0.08 + 0.6 * (1 - otro) * (1 - otro), azar(-0.7, 0.7));
      }
      var hueco = azar(0.45, 1.4);
      if (hueco > 0.9) tocarEn(au, unoDe(COPOS), f.prox + hueco * azar(0.4, 0.6), f.salida, azar(0.06, 0.2), azar(-0.7, 0.7));
      f.prox += hueco;
    }
  },
  // Soft random gusts and, now and then, a whistle
  arena: function (au, f, hasta) {
    while (f.prox < hasta) {
      tocarEn(au, unoDe(RAFAGAS), f.prox, f.salida, azar(0.15, 0.35));
      if (Math.random() < 0.12) tocarEn(au, "arena-silbido", f.prox + azar(0.5, 1.5), f.salida, azar(0.1, 0.2));
      f.prox += azar(2.2, 3.6);
    }
  },
  // Electric field: each little bolt on the floor sounds when it appears (rayoDeCampo). Here only, very
  // occasionally, a distant one off-screen, so it is not mute between bolts
  electrico: function (au, f, hasta) {
    while (f.prox < hasta) {
      tocarEn(au, unoDe(CHISPAS), f.prox, f.salida, azar(0.04, 0.09), azar(-0.9, 0.9));
      f.prox += azar(2.5, 5);
    }
  }
};

function encenderFondo(au, nombre) {
  var ahora = au.ac.currentTime;
  var salida = au.ac.createGain();
  salida.gain.setValueAtTime(0, ahora);
  salida.gain.linearRampToValueAtTime(FONDO_VOL, ahora + FONDO_FUNDIDO);
  var f = { nombre: nombre, ac: au.ac, salida: salida, filtro: null, cama: ahora + 0.05, prox: ahora + azar(0.3, 0.8) };
  // Sand, without highs (what makes it annoying)
  if (nombre === "arena") {
    f.filtro = au.ac.createBiquadFilter();
    f.filtro.type = "lowpass";
    f.filtro.frequency.value = 700;
    salida.connect(f.filtro);
    f.filtro.connect(au.salida);
  } else salida.connect(au.salida);
  var planear = function () { PLANES[nombre](au, f, au.ac.currentTime + 1.5); };
  planear();
  f.reloj = setInterval(planear, 300);
  fondo = f;
  if (!vigia) vigia = setInterval(vigilar, 300);
}

function apagarFondo() {
  if (!fondo) return;
  var f = fondo;
  fondo = null;
  clearInterval(f.reloj);
  var ahora = f.ac.currentTime;
  f.salida.gain.cancelScheduledValues(ahora);
  f.salida.gain.setValueAtTime(f.salida.gain.value, ahora);
  f.salida.gain.linearRampToValueAtTime(0, ahora + FONDO_FUNDIDO);
  setTimeout(function () {
    f.salida.disconnect();
    if (f.filtro) f.filtro.disconnect();
  }, (FONDO_FUNDIDO + 2) * 1000);
}

// If the battle stops advancing (pause, end, quit), the background fades out
function vigilar() {
  if (fondo && performance.now() - ultimoTick > 500) apagarFondo();
  if (!fondo && vigia) { clearInterval(vigia); vigia = null; }
}

function sonidoDeFondo(ctx) {
  ultimoTick = performance.now();
  // Continuous background: only weather (rain/sand/snow). Terrain/room have a one-shot when set.
  var id = idDe(ctx, "clima");
  var quiero = id && PLANES[id] ? id : null;
  if (fondo && fondo.nombre !== quiero) apagarFondo();
  if (quiero && !fondo) {
    var au = audio();
    if (au) encenderFondo(au, quiero);
  }
}

function sonidoAlPoner(id) {
  var au = audio();
  if (!au) return;
  if (id === "sol") au.motor.tocar("clima-sol", 0);
  else if (id === "templado") au.motor.tocar("clima-templado", 0);
  else if (id === "psiquico" || id === "raro" || id === "extrana" || id === "magica" || id === "gravedad")
    au.motor.tocar("clima-psiquico", 0);
  else if (id === "niebla") {
    // Escaping gas: no lows, and the volume fades to zero before it ends
    var t0 = au.ac.currentTime;
    var filtro = au.ac.createBiquadFilter();
    filtro.type = "highpass";
    filtro.frequency.value = 2500;
    var g = au.ac.createGain();
    g.gain.setValueAtTime(0.5, t0);
    g.gain.setValueAtTime(0.5, t0 + 1.0);
    g.gain.exponentialRampToValueAtTime(0.002, t0 + 2.55);
    g.gain.linearRampToValueAtTime(0, t0 + 2.6);
    filtro.connect(g);
    g.connect(au.salida);
    var s = au.motor.tocar("clima-niebla", 0, filtro);
    if (s) s.addEventListener("ended", function () { filtro.disconnect(); g.disconnect(); });
    else { filtro.disconnect(); g.disconnect(); }
  }
}

// Clear: turns off weather, terrain and room.
export function quitar(ctx) {
  if (!ctx) return;
  ctx.clima = null;
  ctx.terreno = null;
  ctx.sala = null;
  espejo(ctx);
}

function enCampo(a) {
  return a && a.isAlive && !a.fainted && !a.isRetired && a.hp > 0;
}

function pasivaDe(a) {
  var P = typeof window !== "undefined" && window.__PR_PASIVAS_COMBATE;
  return P ? (P.efectiva ? P.efectiva(a) : P.de(a)) : null;
}

// Sand Rush, Sand Force, Sand Veil, Overcoat and Magic Guard
var SIN_TORMENTA = { "sand-rush": 1, "sand-force": 1, "sand-veil": 1, overcoat: 1, "magic-guard": 1 };

// Who the sandstorm does not hurt (and does not push): Rock, Ground and Steel types and the passives above.
function inmuneATormenta(a) {
  var tipos = (a && a.tipos) || [];
  return tipos.indexOf("rock") >= 0 || tipos.indexOf("ground") >= 0 || tipos.indexOf("steel") >= 0 ||
    !!SIN_TORMENTA[pasivaDe(a)];
}

// Sandstorm wind: it pushes everyone it would hurt, along the floor, toward where the side of whoever
// set it faces. Speed in px/s while it lasts (the map's gusts reach 60 at full strength).
// It returns a velocity {x, z} for curvas-*.js (soplarArena), or null.
var EMPUJE_ARENA = 20;
// They move under the ground: no wind pushes them (same list as dynamax.js BAJO_TIERRA)
var BAJO_TIERRA = { diglett: 1, dugtrio: 1, "diglett-alola": 1, "dugtrio-alola": 1, wiglett: 1, wugtrio: 1 };
function bajoTierra(a) {
  return !!a && !!BAJO_TIERRA[String(a.__transformado || a.key || "").replace(/-(gmax|mega(-[xy])?)$/, "")];
}
// By their shape the underground movers cannot jump (the Diglett family can dodge: they are the fastest). The cocoons
// and Magikarp cannot dodge (the cocoons do jump: they already hop when they walk). Gravity / No Guard banners are not
// shown for what they cannot do anyway
var CAPULLOS = { metapod: 1, kakuna: 1 };
var SIN_ESQUIVA = { metapod: 1, kakuna: 1, magikarp: 1 };
// MissingNo. counts as the form it shows (megas.js __spriteMissing: missingno-ghost / -flying / -rock)
function especieBase(a) {
  return String((a && (a.__transformado || a.__spriteMissing || a.key)) || "").replace(/-(gmax|mega(-[xy])?)$/, "");
}
function sinSalto(a) {
  return !!a && bajoTierra(a);
}
function sinEsquiva(a) {
  return !!a && !!SIN_ESQUIVA[especieBase(a)];
}
// Ghosts: the Gastly family (its Mega and Gigantamax too, also Dynamaxed) and MissingNo.'s ghost go through walls, fences, planters and the
// other solid props of every arena. Not the arena's border, holes or the void, nor what lies on the floor
// (regions.js no, option atraviesa). If it stops inside one, it drifts out on its own (curves.js salirDelMuro)
var ATRAVIESA_MUROS = { gastly: 1, haunter: 1, gengar: 1, "missingno-ghost": 1 };
function atraviesaMuros(a) {
  return !!a && !!ATRAVIESA_MUROS[especieBase(a)];
}
// Void arenas (Nest, Collapse): walking against the edge of a platform they reach the next one in that direction
// (curves.js empujarBorde). The Diglett family and MissingNo.'s Rock form dig under it; Kadabra and Alakazam teleport
var CRUZA_BORDES = { kadabra: "teletransporte", alakazam: "teletransporte", "missingno-rock": "excavar" };
function cruzaBordes(a) {
  if (!a) return null;
  return bajoTierra(a) ? "excavar" : CRUZA_BORDES[especieBase(a)] || null;
}
// The crossing uses the real Dig and Teleport (their drawing and sound), with the destination already chosen and
// without damage. Loaded ahead so the first crossing does not wait; without them curves.js does a plain crossing
var ATAQUES_CRUCE = {};
import("/js/attacks/teleport.js").then(function (m) { ATAQUES_CRUCE.teletransporte = m.default; }).catch(function () {});
import("/js/attacks/dig.js").then(function (m) { ATAQUES_CRUCE.excavar = m.default; }).catch(function () {});
function sonarCruce(nombre) {
  var S = typeof window !== "undefined" && window.__PR_SFX_FONDO;
  var motor = S && S.motor && S.motor();
  if (motor && motor.tocar) motor.tocar(nombre, 0);
}
function cruzar(actor, destino, modo) {
  var ctx = ultimoCtx, A = ATAQUES_CRUCE[modo];
  if (!ctx || !A || !A.cast || !actor) return false;
  if (modo === "teletransporte") {
    // No range limit: it goes to the platform found, whatever the distance
    var tp = { id: "teleport", tipo: "psychic", clase: "estado", familia: "teletransporte", alcance: 1e5 };
    if (!A.cast(ctx, actor, tp, destino)) return false;
    sonarCruce("psiquico");
    return true;
  }
  var dig = { id: "dig", tipo: "ground", clase: "fisico", familia: "excavar", poder: 0, radio: 0 };
  if (!A.cast(ctx, actor, dig, destino)) return false;
  sonarCruce("temblor");
  var p = actor.salidaEnCurso;
  if (!p || !p.update || !p.pedirSalida) return true;
  // Underground: straight to the destination and out; coming out hits no one
  p.golpear = function () { this.emergido = true; this.pegoA = 0; };
  var paso = p.update.bind(p);
  p.update = function (dt) {
    if (this.fase === "under" && !this.__enDestino) {
      this.__enDestino = true;
      actor.x = destino.x; actor.z = destino.z; actor.prev = destino;
      this.pedirSalida();
    }
    return paso(dt);
  };
  return true;
}
// No wind moves them: underground movers, the cocoons and Dynamax / Gigantamax (dynamax.js __dinamax)
function sinViento(a) {
  return !!a && (bajoTierra(a) || !!CAPULLOS[especieBase(a)] || !!a.__dinamax);
}
// Who the sandstorm wind does not push (the Pokédex says so too)
function sinEmpujeArena(a) {
  return inmuneATormenta(a) || sinViento(a);
}
function empujeArena(a) {
  if (!a || !ultimoCtx || !hay("arena")) return null;
  if (sinEmpujeArena(a)) return null;
  var m = marcaDe(ultimoCtx, "clima");
  return { x: (m && m.dir ? m.dir : 1) * EMPUJE_ARENA * (!a.jumping && pisa(a) ? 1 : 1.5), z: 0 };
}
// Earthquake / Bulldoze (there is no Magnitude in the game): halved under TEMPERATE
var PISO_TEMPLADO = { earthquake: 1, bulldoze: 1 };

// On the ground: not Flying, not Levitating, not in the air / underground (like the official grounded).
// With Gravity: Flying/Levitating count (they can fall into the void in the nest; Ground hits them).
// Under Gravity, whoever is "in the air" (Fly/Bounce…) also counts as grounded for damage:
// those attacks are not blocked; they receive Ground and floor hits (estadoParaGolpe).
// types: the ones to look at, if not its own.
function enSuelo(a, types) {
  if (!a) return false;
  if (a.estado === "subsuelo") return false;
  if (hay("gravedad")) return true;
  if ((types || a.tipos || []).indexOf("flying") >= 0) return false;
  if (pasivaDe(a) === "levitate") return false;
  if (a.estado === "aire") return false;
  return true;
}
// Who Spikes and Toxic Spikes reach: whoever is on the ground, by the types it defends with (a terastallized
// Flying type may no longer be one)
function spikesReach(a) {
  var P = window.__PR_PASIVAS_COMBATE;
  return enSuelo(a, P && P.tiposDefensa ? P.tiposDefensa(a) : null);
}

// Their sprite hovers when idle and walks when moving (Abra and their megas are in the always-floating list)
var FLOTA_QUIETO = { kadabra: 1, alakazam: 1, pidgey: 1, pidgeotto: 1, pidgeot: 1 };

// Floats over the arena floor: Levitate or a sprite that hovers (regions.js __PR_NO_PISA); Flying types that walk
// (Scyther, Doduo…) do touch it. Gravity, Roost and being asleep ground it. Ground moves and Arena Trap keep the official enSuelo.
function flota(a) {
  if (!a || hay("gravedad") || a.__roostGrounded || a.isAsleep) return false;
  if (pasivaDe(a) === "levitate") return true;
  // Mega / Gigantamax: the actor keeps its base key, the form is in __mega / __gmax (megas.js)
  var mega = a.__mega && a.__mega.data && a.data && a.data.dex === a.__mega.data.dex ? a.__mega.key : null;
  var gmax = a.__gmax && a.__antesDeGigamax ? a.__gmax.key : null;
  // MissingNo. goes by the form it shows (megas.js __spriteMissing): its Rock one walks
  var clave = String(a.__transformado || gmax || mega || a.__spriteMissing || a.key || "");
  var noPisa = typeof globalThis !== "undefined" && globalThis.__PR_NO_PISA;
  // Forms that walk although their base floats
  if (clave === "charizard-mega-x") return false;
  // They walk on the floor but float while standing still (or attacking without moving)
  if (FLOTA_QUIETO[clave]) return !a.isWalking;
  // A listed form floats even if its base walks (Mega / Gigantamax Gengar); otherwise it follows the base
  return !!(noPisa && (noPisa(clave) || noPisa(clave.replace(/-(gmax|mega(-[xy])?)$/, ""))));
}
// Touches the arena floor (ice, lava, webs, conveyors, whirlpools, cracks, void, water, terrains)
function pisa(a) {
  if (!a || a.estado === "subsuelo") return false;
  if (hay("gravedad")) return true;
  if (a.estado === "aire") return false;
  return !flota(a);
}

// Ice: whoever does not touch the floor does not slide, and neither does Light Metal or Heavy-Duty Boots.
function resbala(a) {
  if (!pisa(a)) return false;
  if (a.objetos && a.objetos.lleva && a.objetos.lleva("botas")) return false;
  return pasivaDe(a) !== "light-metal";
}

// State for the contact layer (_r): under Gravity, "air" counts as "ground"
// so Earthquake / melee / etc. connect (without cancelling Fly/Bounce).
function estadoParaGolpe(a) {
  if (!a) return "suelo";
  if (a.estado === "aire" && hay("gravedad")) return "suelo";
  return a.estado || "suelo";
}

// Trick Room: inverts movement speed within the game's real range
// (spd' = maxSpd + minSpd − spd). This way the fastest becomes the slowest and vice versa.
// Since the stats rework the getter speed no longer uses this: server/logic/stats-calc.js inverts the
// movement computed from the current Speed stat (max × min / v). Kept only as a fallback.
function factorVelocidad(actor) {
  if (!hay("raro") || !actor || !actor.stats) return 1;
  var v = velMov(actor.stats.velocidad);
  if (!(v > 0)) return 1;
  var want = VEL_MAX + VEL_MIN - v;
  if (want < VEL_MIN) want = VEL_MIN;
  if (want > VEL_MAX) want = VEL_MAX;
  return want / v;
}

// Gravity blocks the dodge and the jump for everyone, except Light Metal (it always can).
function bloqueaEsquivaYSalto(actor) {
  if (actor && pasivaDe(actor) === "light-metal") return false;
  return hay("gravedad");
}

// Gravity also blocks the moves that leave the ground, like the jump (Light Metal keeps them too). The official list
// has Flying Press, Magnet Rise and Telekinesis as well: they are not in the game
var NO_CON_GRAVEDAD = { fly: 1, bounce: 1, "high-jump-kick": 1, "jump-kick": 1, splash: 1, "sky-drop": 1 };
function bloqueaMovimiento(actor, move) {
  return !!move && !!NO_CON_GRAVEDAD[move.id] && bloqueaEsquivaYSalto(actor);
}

// Banner when the player tries to dodge or jump under Gravity (once every 1.5 s per actor, like No Guard).
var COLOR_GRAVEDAD = 16275600;
function avisoGravedad(ctx, actor) {
  if (!ctx || !actor || !bloqueaEsquivaYSalto(actor)) return;
  var ahora = performance.now();
  if (ahora - (actor.__avisoGravedad || 0) < 1500) return;
  actor.__avisoGravedad = ahora;
  cartelPendiente(ctx, actor, window.PR_IDIOMA.t(`battle.cartelGravedad`) || ``, COLOR_GRAVEDAD);
}

function ignoraObjetos() {
  return hay("magica");
}

function tickMarca(ctx, cat, dt) {
  var key = slotKey(cat);
  var c = ctx[key];
  if (!c) return;
  c.queda -= dt;
  if (c.queda <= 0) {
    ctx[key] = null;
    espejo(ctx);
  }
}

function goteoCampo(ctx, actores, dt) {
  if (ctx.__aclimatado) return;
  var clima = ctx.clima;
  var terreno = ctx.terreno;
  // Sandstorm (weather) and Grassy Terrain healing (terrain) can be active at the same time.
  if (clima && clima.id === "arena") {
    clima.arena = (clima.arena || 0) + dt;
    if (clima.arena >= GOTEO_CADA) {
      clima.arena -= GOTEO_CADA;
      for (var a of actores || []) {
        if (!a || !a.isAlive || a.fainted || a.isRetired || a.peleaTerminada || a.hp <= 0) continue;
        if (inmuneATormenta(a)) continue;
        // "No damage" training: the sandstorm does not take HP either
        if (window.__PR_SIN_DANO) continue;
        a.hp = Math.max(0, a.hp - goteo(a.maxHp));
        a.drawBars && a.drawBars();
        if (a.hp <= 0 && a.faint) a.faint();
      }
    }
  }
  if (terreno && terreno.id === "templado") {
    terreno.arena = (terreno.arena || 0) + dt;
    if (terreno.arena >= GOTEO_CADA) {
      terreno.arena -= GOTEO_CADA;
      for (var b of actores || []) {
        if (!b || !b.isAlive || b.fainted || b.isRetired || b.hp <= 0) continue;
        if (!pisa(b) || b.hp >= b.maxHp) continue;
        if (b.heal) b.heal(goteo(b.maxHp));
        else {
          b.hp = Math.min(b.maxHp, b.hp + goteo(b.maxHp));
          b.drawBars && b.drawBars();
        }
      }
    }
  }
}

export function tick(ctx, actores, dt) {
  if (ctx) {
    ultimoCtx = ctx;
    ctx.__aclimatado = (actores || []).some(function (a) { return enCampo(a) && pasivaDe(a) === "cloud-nine"; });
  }
  if (ctx && ctx.climaPendiente && dt > 0) prenderPendiente(ctx);
  if (ctx && ctx.cartelesPendientes && dt > 0) mostrarCarteles(ctx);
  var P = typeof window !== "undefined" && window.__PR_PASIVAS_COMBATE;
  if (ctx && dt > 0 && P && P.tick) P.tick(ctx, actores, dt);
  if (ctx && dt > 0 && !ctx.ensayo) sonidoDeFondo(ctx);
  // Fight without Misty Terrain: turn off the flag that may have been left over from the previous one
  if (ctx && idDe(ctx, "terreno") !== "niebla" && typeof window !== "undefined" && window.__PR_NIEBLA_CLIMA) {
    if (!(ctx.mapa && ctx.mapa.niebla)) marcarNiebla(false);
  }
  if (!ctx || !(dt > 0)) return;
  tickMarca(ctx, "clima", dt);
  tickMarca(ctx, "terreno", dt);
  tickMarca(ctx, "sala", dt);
  goteoCampo(ctx, actores, dt);
}

// optional attacker: Electric/Grassy/Psychic Terrains only boost if grounded; Misty halves Dragon on a grounded defender
export function factorDano(ctx, golpe, atacante, defensor) {
  var f = 1;
  var tipo = golpe && golpe.tipo;
  var mid = golpe && golpe.moveId;
  if (hay("sol", ctx)) {
    if (tipo === "fire") f *= 1.5;
    if (tipo === "water") f *= 0.5;
    if (mid === "solar-beam") f *= 1.5;
  } else if (hay("lluvia", ctx)) {
    if (tipo === "water") f *= 1.5;
    if (tipo === "fire") f *= 0.5;
    if (mid === "solar-beam") f *= 0.5;
  }
  if (hay("electrico", ctx)) {
    if (tipo === "electric" && (!atacante || pisa(atacante))) f *= 1.3;
  }
  if (hay("templado", ctx)) {
    if (tipo === "grass" && (!atacante || pisa(atacante))) f *= 1.3;
    if (mid && PISO_TEMPLADO[mid]) f *= 0.5;
  }
  if (hay("psiquico", ctx)) {
    if (tipo === "psychic" && (!atacante || pisa(atacante))) f *= 1.3;
  }
  if (hay("niebla", ctx)) {
    if (tipo === "dragon" && (!defensor || pisa(defensor))) f *= 0.5;
  }
  return f;
}

export function statsDefensor(ctx, mon, stats) {
  var tipos = (mon && mon.tipos) || [];
  if (hay("extrana", ctx) && stats)
    stats = Object.assign({}, stats, { defensa: stats.defensaEspecial, defensaEspecial: stats.defensa });
  if (hay("arena", ctx) && tipos.indexOf("rock") >= 0)
    stats = Object.assign({}, stats, { defensaEspecial: stats.defensaEspecial * 1.5 });
  if (hay("nieve", ctx) && tipos.indexOf("ice") >= 0)
    stats = Object.assign({}, stats, { defensa: stats.defensa * 1.5 });
  return stats;
}

// Hours (of the battle: the host's in a network battle, the recorded one in a replay) when each one heals as with sun
var HORA_CURA = { "morning-sun": [6, 12], synthesis: [12, 18], moonlight: [18, 6] };

function esSuHora(ctx, id) {
  var h = ctx && ctx.mapa && ctx.mapa.hora;
  var r = HORA_CURA[id];
  if (typeof h !== "number" || !isFinite(h) || !r) return false;
  h = ((h % 24) + 24) % 24;
  return r[0] < r[1] ? h >= r[0] && h < r[1] : h >= r[0] || h < r[1];
}

export function fraccionCura(ctx, move, fraccion) {
  if (!move || !CURAS[move.id]) return fraccion;
  // Base 50%: sun or its hour of the day → 75%, bad weather → 25%, bad weather at its hour → 50%.
  var hora = esSuHora(ctx, move.id);
  if (hay("sol", ctx)) return fraccion * 1.5;
  if (hay("lluvia", ctx) || hay("arena", ctx) || hay("nieve", ctx)) return hora ? fraccion : fraccion * 0.5;
  return hora ? fraccion * 1.5 : fraccion;
}

export function chanceCongelar(ctx, move) {
  var idMov = move && (move.id || move.moveId);
  var base = move && move.congelar > 0 ? move.congelar : (CONGELA[idMov] || 0);
  if (!(base > 0)) return 0;
  if (hay("sol", ctx)) return 0;
  if (hay("nieve", ctx)) return 1;
  return base;
}

// Sunny Day: a strong sun off-screen (top left), rays descending
// and opening in perspective and lens prisms along the sun-center line. Everything pulses out of sync,
// fades in and out, and the sun shifts a little with the camera. Goes in fx.overlay (screen).
var SOL = {
  fundido: 1.5,
  rayos: 9,
  prismas: [
    { t: 0.32, r: 16, lados: 6, color: 11206655 },
    { t: 0.5, r: 30, lados: 0, color: 16768409 },
    { t: 0.66, r: 12, lados: 6, color: 13148415 },
    { t: 0.86, r: 44, lados: 0, color: 10092441 },
    { t: 1.12, r: 22, lados: 6, color: 16752800 }
  ]
};

function armarSol(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  if (!Grafico || !fx.overlay) return null;
  var g = new Grafico();
  g.blendMode = "add";
  fx.overlay.addChildAt(g, 0);
  var rayos = [];
  for (var i = 0; i < SOL.rayos; i++) {
    rayos.push({
      angulo: 0.32 + (i / (SOL.rayos - 1)) * 0.95 + (Math.random() - 0.5) * 0.06,
      ancho: 0.025 + Math.random() * 0.045,
      brillo: 0.5 + Math.random() * 0.5,
      vel: 0.35 + Math.random() * 0.55,
      fase: Math.random() * 6.28,
      vaiven: 0.15 + Math.random() * 0.25
    });
  }
  var prismas = SOL.prismas.map(function (p) {
    return { t: p.t, r: p.r, lados: p.lados, color: p.color, vel: 0.5 + Math.random() * 0.7, fase: Math.random() * 6.28 };
  });
  return { g: g, rayos: rayos, prismas: prismas, fuerza: 0, t: 0, ultimo: performance.now() };
}

function poligono(cx, cy, r, lados, giro) {
  var pts = [];
  for (var i = 0; i < lados; i++) {
    var a = giro + (i / lados) * 6.283;
    pts.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  return pts;
}

function solRayos(fx, dt) {
  var hay = fx.climaId === "sol"; // weather slot
  var S = fx._sol;
  // fx is reused between battles: if the drawing was stalled (left the battle) and there is no
  // sun anymore, it is cleared at once instead of fading into the next battle
  var ahora = performance.now();
  if (S && !hay && ahora - S.ultimo > 500) {
    S.g.destroy();
    S = fx._sol = null;
  }
  if (S) S.ultimo = ahora;
  if (!S) {
    if (!hay) return;
    S = fx._sol = armarSol(fx);
    if (!S) return;
  }
  var paso = (dt || 0) / SOL.fundido;
  S.fuerza = hay ? Math.min(1, S.fuerza + paso) : Math.max(0, S.fuerza - paso);
  S.t += dt || 0;
  var g = S.g;
  g.clear();
  if (S.fuerza <= 0) {
    if (!hay) { g.destroy(); fx._sol = null; }
    return;
  }
  var w = fx.climaAncho || 960;
  var h = fx.climaAlto || 540;
  var f = S.fuerza * S.fuerza * (3 - 2 * S.fuerza);
  // The sun, out of frame; shifts a little with the camera
  var sx = w * 0.1 - (fx.camX || 0) * 0.04;
  var sy = -h * 0.28;
  var largo = Math.hypot(w, h) * 1.35;
  // Halo peeking out at the corner
  for (var k = 0; k < 5; k++) {
    g.circle(sx, sy, h * (0.3 + k * 0.05)).fill({ color: 16774368, alpha: 0.055 * f });
  }
  // Rays: three layers, brighter near the sun, fading in the distance
  for (var i = 0; i < S.rayos.length; i++) {
    var r = S.rayos[i];
    var pulso = Math.sin(S.t * r.vel + r.fase);
    var a = r.brillo * (0.25 + 0.75 * Math.max(0, pulso) * Math.max(0, pulso)) * f;
    if (a < 0.01) continue;
    var ang = r.angulo + Math.sin(S.t * 0.2 + r.fase) * r.vaiven * 0.05;
    for (var c = 0; c < 3; c++) {
      var L = largo * (1 - c * 0.3);
      var an = r.ancho * (1 - c * 0.25);
      var x1 = sx + Math.cos(ang - an) * L, y1 = sy + Math.sin(ang - an) * L;
      var x2 = sx + Math.cos(ang + an) * L, y2 = sy + Math.sin(ang + an) * L;
      g.poly([sx, sy, x1, y1, x2, y2]).fill({ color: c === 2 ? 16777198 : 16775360, alpha: a * 0.07 });
    }
  }
  // Prisms along the sun's line to the center of the screen
  var dx = w * 0.5 - sx, dy = h * 0.5 - sy;
  for (var j = 0; j < S.prismas.length; j++) {
    var p = S.prismas[j];
    var pp = Math.sin(S.t * p.vel + p.fase);
    var pa = (0.3 + 0.7 * Math.max(0, pp)) * f;
    if (pa < 0.02) continue;
    var px = sx + dx * p.t, py = sy + dy * p.t;
    if (p.lados) g.poly(poligono(px, py, p.r, p.lados, 0.3)).fill({ color: p.color, alpha: 0.09 * pa });
    else g.circle(px, py, p.r).fill({ color: p.color, alpha: 0.07 * pa });
    g.circle(px, py, p.r * 0.45).fill({ color: 16777215, alpha: 0.04 * pa });
  }
}

// Electric field (Electric Terrain): short little bolts that jump at random points on the arena
// floor. Two shapes: an arc hugging the ground between two points, or a small zap that rises. Each one
// flickers and changes shape a few times in its life, leaves a glow on the floor, throws off little sparks and
// sounds at that moment (panned by where it lands, louder the closer it is). Goes in fx.floor
// (under the Pokémon), in projected world coordinates, and fades in and out.
var ELECTRO = {
  fundido: 1.2,
  hueco: [0.08, 0.3],
  doble: 0.45,
  vertical: 0.35,
  vida: [0.3, 0.5],
  rehacer: 0.05,
  largo: [30, 62],
  alto: [26, 46],
  halo: 16764699,
  medio: 16772938,
  celeste: 9168895
};

// Normal blend: on light floors (rock, stadium) additive mode gets lost
function armarElectro(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  if (!Grafico || !fx.floor) return null;
  var g = new Grafico();
  fx.floor.addChild(g);
  return { g: g, rayos: [], fuerza: 0, prox: 0.3, ultimo: performance.now() };
}

function rayoDeCampo(fx, E, cerca) {
  var A = pisoDe(fx);
  var punto = pointOffVoid(function () {
    return cerca
      ? { x: cerca.x + azar(-40, 40), z: Math.max(20, Math.min(A.depth - 20, cerca.z + azar(-30, 30))) }
      : { x: azar(-A.halfWidth + 30, A.halfWidth - 30), z: azar(25, A.depth - 25) };
  });
  if (!punto) return null;
  var x = punto.x, z = punto.z;
  var ang = Math.random() * 6.283;
  var largo = azar(ELECTRO.largo[0], ELECTRO.largo[1]);
  var x2 = x + Math.cos(ang) * largo, z2 = z + Math.sin(ang) * largo * 0.6;
  var r = {
    x: x, z: z,
    x2: x2,
    z2: z2,
    // An arc whose other end falls in the void rises instead
    vertical: Math.random() < ELECTRO.vertical || overVoid(x2, z2),
    alto: azar(ELECTRO.alto[0], ELECTRO.alto[1]),
    inclina: azar(-0.4, 0.4),
    arco: azar(4, 9),
    vida: azar(ELECTRO.vida[0], ELECTRO.vida[1]),
    t: 0,
    rehacer: 0,
    titila: 1,
    jit: [],
    rama: Math.random() < 0.4,
    celeste: Math.random() < 0.25
  };
  sacudir(r);
  E.rayos.push(r);
  var p = pantalla(x, z, fx.camX || 0);
  chispasDeRayo(fx, p);
  sonidoDeRayo(p, fx.climaAncho || 960);
  return r;
}

function sacudir(r) {
  r.jit = [];
  for (var i = 0; i < 8; i++) r.jit.push(Math.random() * 2 - 1);
  r.titila = 0.55 + Math.random() * 0.45;
}

function chispasDeRayo(fx, p) {
  if (!fx.particles) return;
  var tex = texturas();
  var s = p.scale || 1;
  var n = 3 + ((Math.random() * 3) | 0);
  for (var i = 0; i < n; i++) {
    fx.particles.spawn({
      texture: tex.glow,
      x: p.sx + azar(-3, 3) * s,
      y: p.sy - azar(0, 4) * s,
      vx: azar(-90, 90) * s,
      vy: -azar(40, 120) * s,
      gravity: 420 * s,
      drag: 0.5,
      life: azar(0.22, 0.42),
      scaleFrom: 0.045 * s,
      scaleTo: 0.015 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: Math.random() < 0.6 ? ELECTRO.medio : 16777215,
      blend: "add",
      depthScale: s
    });
  }
}

function sonidoDeRayo(p, ancho) {
  if (!fondo || fondo.nombre !== "electrico") return;
  var au = audio();
  if (!au) return;
  var pan = Math.max(-0.85, Math.min(0.85, (p.sx / ancho) * 2 - 1));
  var cerca = Math.max(0, Math.min(1, (p.scale || 1) - 1));
  tocarEn(au, unoDe(CHISPAS), au.ac.currentTime, fondo.salida, 0.16 + 0.34 * cerca, pan);
}

// Bolt points on screen, with the current zigzag
function trazoDeRayo(r, cam) {
  var a = pantalla(r.x, r.z, cam);
  var s = a.scale || 1;
  var pts = [];
  var n = 6, i, k, x, y;
  if (r.vertical) {
    for (i = 0; i <= n; i++) {
      k = i / n;
      x = a.sx + r.inclina * r.alto * s * k + (i > 0 && i < n ? r.jit[i] * 4.5 * s : 0);
      y = a.sy - r.alto * s * k;
      pts.push(x, y);
    }
  } else {
    var b = pantalla(r.x2, r.z2, cam);
    var dx = b.sx - a.sx, dy = b.sy - a.sy;
    var d = Math.hypot(dx, dy) || 1;
    var nx = -dy / d, ny = dx / d;
    for (i = 0; i <= n; i++) {
      k = i / n;
      var j = i > 0 && i < n ? r.jit[i] * 4.5 * s : 0;
      x = a.sx + dx * k + nx * j;
      y = a.sy + dy * k + ny * j - Math.sin(Math.PI * k) * r.arco * s;
      pts.push(x, y);
    }
  }
  return { pts: pts, s: s, a: a, b: r.vertical ? null : pantalla(r.x2, r.z2, cam) };
}

function linea(g, pts, desde, hasta) {
  g.moveTo(pts[desde * 2], pts[desde * 2 + 1]);
  for (var i = desde + 1; i <= hasta; i++) g.lineTo(pts[i * 2], pts[i * 2 + 1]);
}

function dibujarRayo(g, r, cam, fuerza) {
  var k = r.t / r.vida;
  var alfa = Math.pow(1 - k, 0.7) * r.titila * fuerza;
  // A flicker at the start, like an arc that lights up twice
  if (r.t > 0.05 && r.t < 0.08) alfa *= 0.15;
  if (alfa < 0.02) return;
  var T = trazoDeRayo(r, cam);
  var pts = T.pts, s = T.s;
  var ultimo = pts.length / 2 - 1;
  var color = r.celeste ? ELECTRO.celeste : ELECTRO.halo;
  // Glow on the floor where it touches
  g.ellipse(T.a.sx, T.a.sy, 12 * s, 3.8 * s).fill({ color: color, alpha: 0.4 * alfa });
  if (T.b) g.ellipse(T.b.sx, T.b.sy, 10 * s, 3.2 * s).fill({ color: color, alpha: 0.32 * alfa });
  linea(g, pts, 0, ultimo);
  g.stroke({ width: 6 * s, color: color, alpha: 0.35 * alfa, cap: "round", join: "round" });
  linea(g, pts, 0, ultimo);
  g.stroke({ width: 3 * s, color: ELECTRO.medio, alpha: 0.9 * alfa, cap: "round", join: "round" });
  linea(g, pts, 0, ultimo);
  g.stroke({ width: 1.3 * s, color: 16777215, alpha: alfa, cap: "round", join: "round" });
  if (r.rama) {
    var m = 3;
    var bx = pts[m * 2], by = pts[m * 2 + 1];
    var ex = bx + r.jit[6] * 14 * s, ey = by - (8 + Math.abs(r.jit[7]) * 9) * s;
    g.moveTo(bx, by).lineTo((bx + ex) / 2 + r.jit[5] * 3.5 * s, (by + ey) / 2).lineTo(ex, ey);
    g.stroke({ width: 2 * s, color: ELECTRO.medio, alpha: 0.75 * alfa, cap: "round", join: "round" });
  }
}

function campoElectrico(fx, dt) {
  var hay = (fx.terrenoId || fx.climaId) === "electrico";
  var E = fx._electro;
  var ahora = performance.now();
  // fx is reused between battles: if it was stalled and there is no field anymore, it is cleared at once
  if (E && !hay && ahora - E.ultimo > 500) {
    E.g.destroy();
    E = fx._electro = null;
  }
  if (E) E.ultimo = ahora;
  if (!E) {
    if (!hay) return;
    E = fx._electro = armarElectro(fx);
    if (!E) return;
  }
  dt = dt || 0;
  var paso = dt / ELECTRO.fundido;
  E.fuerza = hay ? Math.min(1, E.fuerza + paso) : Math.max(0, E.fuerza - paso);
  if (hay && E.fuerza > 0.15) {
    E.prox -= dt;
    while (E.prox <= 0) {
      var r = rayoDeCampo(fx, E, null);
      if (r && Math.random() < ELECTRO.doble) {
        var r2 = rayoDeCampo(fx, E, r);
        if (r2) r2.t = -azar(0.04, 0.12);
      }
      E.prox += azar(ELECTRO.hueco[0], ELECTRO.hueco[1]) / Math.max(0.4, E.fuerza);
    }
  }
  var g = E.g;
  g.clear();
  var cam = fx.camX || 0;
  for (var i = E.rayos.length - 1; i >= 0; i--) {
    var ry = E.rayos[i];
    ry.t += dt;
    if (ry.t >= ry.vida) { E.rayos.splice(i, 1); continue; }
    if (ry.t < 0) continue;
    ry.rehacer += dt;
    if (ry.rehacer >= ELECTRO.rehacer) { ry.rehacer = 0; sacudir(ry); }
    dibujarRayo(g, ry, cam, Math.max(0.35, E.fuerza));
  }
  if (!hay && E.fuerza <= 0 && !E.rayos.length) {
    g.destroy();
    fx._electro = null;
  }
}

// Psychic terrain: concentric rings (pink / light blue) on a regular honeycomb of spots that covers
// the whole floor and turns slowly clockwise; the rings of neighbouring spots melt where they touch. Every spot emits rings non-stop, in a wave that goes out from the center of the
// field, so there are no gaps and the pattern is symmetric. Each ring tints the floor pink under it.
// Drawing only; the sound plays when it is set.
var PSI = {
  fundido: 1.2,
  paso: 170,       // distance between neighbouring spots (world units)
  anillos: 4,      // rings alive at the same time in each spot
  hueco: 0.65,     // seconds between the rings of a spot (a ring lives hueco * anillos)
  onda: 260,       // speed of the wave that goes out from the center (world units per second)
  giro: 0.07,      // radians per second the whole pattern turns clockwise around the center
  lados: 36,       // segments per ring
  // Light blue and pink (the same colors the strings had); pink for the tinted circles
  purpura: 13434879,
  rosa: 16720827,    // #FF1F3B
  relleno: 12720239  // #C2186F pink of the circles on the floor
};

function armarPsiquico(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  if (!Grafico || !fx.floor) return null;
  var g = new Grafico();
  g.blendMode = "normal";
  fx.floor.addChild(g);
  return { g: g, fx: fx, fuerza: 0, t: 0, ultimo: performance.now(), clave: "", focos: [] };
}

// Spots in honeycomb rows, centered in the floor. An odd number of rows, so that it is
// symmetric both ways. A spot's delay = its distance to the center: the wave goes out from there.
function focosPsiquico(A) {
  var S = PSI.paso, dz = S * 0.866;
  // The honeycomb turns, so it covers the circle that holds the whole floor (no empty corners)
  var R = Math.hypot(A.halfWidth, A.depth / 2) + S * 0.6;
  var filas = 2 * Math.ceil(R / dz) + 1;
  var largas = 2 * Math.ceil(R / S) + 3;
  var focos = [];
  for (var j = 0; j < filas; j++) {
    var z = (j - (filas - 1) / 2) * dz;
    var k = j % 2 ? largas - 1 : largas;
    for (var i = 0; i < k; i++) {
      // Half a step to the side: two spots share the center instead of one that would not move
      var x = (i - (k - 1) / 2) * S + S / 2;
      if (Math.hypot(x, z) > R) continue;
      focos.push({ x0: x, z0: z, x: x, z: A.depth / 2 + z, fila: j, demora: Math.hypot(x, z) / PSI.onda });
    }
  }
  // Rings reach a little over half the step: only the spots next to each other (one step away) can touch. The
  // honeycomb turns whole, so these neighbours never change
  focos.forEach(function (a) {
    a.cerca = focos.filter(function (b) { return b !== a && Math.hypot(b.x0 - a.x0, b.z0 - a.z0) < S * 1.2; });
  });
  return focos;
}

// Points of a ring in screen coordinates, in pieces: what is off the floor or inside a touching ring is left out
function puntosAnillo(f, radio, A, cam, P, otros) {
  var lx = A.halfWidth - 8, z0 = 12, z1 = A.depth - 12;
  var trozos = [], trozo = null;
  for (var i = 0; i <= PSI.lados; i++) {
    var a = (i / PSI.lados) * Math.PI * 2;
    var r = radio * (1 + 0.03 * Math.sin(a * 3 + P.t * 2.2));
    var x = f.x + Math.cos(a) * r;
    var z = f.z + Math.sin(a) * r;
    if (Math.abs(x) > lx || z < z0 || z > z1 || dentroDeOtro(x, z, otros)) { trozo = null; continue; }
    if (!trozo) { trozo = []; trozos.push(trozo); }
    var p = pantalla(x, z, cam);
    trozo.push(p.sx, p.sy);
  }
  return trozos;
}

// Rings of the neighbouring spots that touch this one (radius scaled by k), as {x, z, r}
function vecinos(a, k) {
  var out = [], cerca = a.foco.cerca;
  for (var c = 0; c < cerca.length; c++) {
    var suyos = cerca[c].anillos;
    if (!suyos) continue;
    for (var i = 0; i < suyos.length; i++) {
      var b = suyos[i];
      if (b.alfa < 0.01) continue;
      var d = Math.hypot(b.foco.x - a.foco.x, b.foco.z - a.foco.z);
      if (d < (a.radio + b.radio) * k) out.push({ x: b.foco.x, z: b.foco.z, r: b.radio * k });
    }
  }
  return out;
}

function dentroDeOtro(x, z, otros) {
  if (!otros) return false;
  for (var i = 0; i < otros.length; i++) if (Math.hypot(x - otros[i].x, z - otros[i].z) < otros[i].r) return true;
  return false;
}

// Filled circle cut by the edge of the floor (only the part inside it), in screen coordinates
function discoRecortado(f, radio, A, cam, P) {
  var lx = A.halfWidth - 8, z0 = 12, z1 = A.depth - 12;
  var pts = [];
  for (var i = 0; i < PSI.lados; i++) {
    var a = (i / PSI.lados) * Math.PI * 2;
    var r = radio * (1 + 0.03 * Math.sin(a * 3 + P.t * 2.2));
    pts.push([f.x + Math.cos(a) * r, f.z + Math.sin(a) * r]);
  }
  // Cut by each side of the floor (the circle and the floor are convex)
  var lados = [[0, -lx, 1], [0, lx, -1], [1, z0, 1], [1, z1, -1]];
  for (var l = 0; l < lados.length && pts.length; l++) {
    var eje = lados[l][0], valor = lados[l][1], signo = lados[l][2], sale = [];
    for (var k = 0; k < pts.length; k++) {
      var p1 = pts[k], p2 = pts[(k + 1) % pts.length];
      var d1 = (p1[eje] - valor) * signo, d2 = (p2[eje] - valor) * signo;
      if (d1 >= 0) sale.push(p1);
      if ((d1 >= 0) !== (d2 >= 0)) {
        var t = d1 / (d1 - d2);
        sale.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
      }
    }
    pts = sale;
  }
  var out = [];
  for (var m = 0; m < pts.length; m++) {
    var q = pantalla(pts[m][0], pts[m][1], cam);
    out.push(q.sx, q.sy);
  }
  return out;
}

function pintarTrozos(g, trozos, ancho, color, alfa) {
  for (var t = 0; t < trozos.length; t++) {
    var pts = trozos[t];
    if (pts.length < 4) continue;
    g.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.stroke({ width: ancho, color: color, alpha: alfa, cap: "butt", join: "miter" });
  }
}

function campoPsiquico(fx, dt) {
  var hay = (fx.terrenoId || fx.climaId) === "psiquico";
  var P = fx._psiquico;
  var ahora = performance.now();
  if (P && !hay && ahora - P.ultimo > 500) {
    P.g.destroy();
    P = fx._psiquico = null;
  }
  if (P) P.ultimo = ahora;
  if (!P) {
    if (!hay) return;
    P = fx._psiquico = armarPsiquico(fx);
    if (!P) return;
  }
  dt = dt || 0;
  var paso = dt / PSI.fundido;
  P.fuerza = hay ? Math.min(1, P.fuerza + paso) : Math.max(0, P.fuerza - paso);
  P.t += dt;
  // Drawn again every other frame (it moves slowly: it does not show) — building it is the heavy part
  P.cuadro = (P.cuadro || 0) + 1;
  if (P.cuadro % 2 && P.fuerza > 0) return;
  var g = P.g;
  g.clear();
  if (P.fuerza <= 0) {
    if (!hay) { g.destroy(); fx._psiquico = null; }
    return;
  }
  var f = P.fuerza * P.fuerza * (3 - 2 * P.fuerza);
  var A = pisoDe(fx);
  var cam = fx.camX || 0;
  maskToFloor(fx, g);
  var clave = A.halfWidth + "x" + A.depth;
  if (P.clave !== clave) { P.clave = clave; P.focos = focosPsiquico(A); }
  // Turns slowly clockwise (seen from above) around the center of the floor
  var giro = P.t * PSI.giro, cg = Math.cos(giro), sg = Math.sin(giro);
  for (var q = 0; q < P.focos.length; q++) {
    var fq = P.focos[q];
    fq.x = fq.x0 * cg + fq.z0 * sg;
    fq.z = A.depth / 2 - fq.x0 * sg + fq.z0 * cg;
  }
  var vida = PSI.anillos * PSI.hueco;
  // Rings just reach the neighbouring spots' rings; where they touch they melt into one outline
  var rmax = PSI.paso * 0.54;
  var anillos = [];
  // A spot whose biggest ring falls whole off the floor draws nothing (and cuts nothing that is drawn): left out
  var lx = A.halfWidth - 8, z0 = 12, z1 = A.depth - 12, alcance = rmax * 1.03;
  for (var s = 0; s < P.focos.length; s++) {
    var foco = P.focos[s];
    foco.anillos = null;
    if (foco.x + alcance < -lx || foco.x - alcance > lx || foco.z + alcance < z0 || foco.z - alcance > z1) continue;
    foco.anillos = [];
    for (var n = 0; n < PSI.anillos; n++) {
      var edad = P.t - foco.demora - n * PSI.hueco;
      if (edad < 0) continue;
      var k = (edad % vida) / vida;
      // Grows fast at first and slows down; it lights up at once and fades out
      var anillo = {
        foco: foco, k: k,
        radio: rmax * (1 - (1 - k) * (1 - k)),
        alfa: Math.pow(1 - k, 1.1) * Math.min(1, k * 7) * f,
        c1: (n + foco.fila) % 2 ? PSI.rosa : PSI.purpura,
        n: n
      };
      anillos.push(anillo);
      foco.anillos.push(anillo);
    }
  }
  // First the pink circles on the floor, then the rings on top
  var i, a;
  for (i = 0; i < anillos.length; i++) {
    a = anillos[i];
    if (a.alfa < 0.01) continue;
    var disco = discoRecortado(a.foco, a.radio, A, cam, P);
    if (disco && disco.length >= 6) g.poly(disco).fill({ color: PSI.relleno, alpha: 0.3 * a.alfa });
  }
  for (i = 0; i < anillos.length; i++) {
    a = anillos[i];
    if (a.alfa < 0.01) continue;
    // The part of a ring inside a touching ring of a neighbour is not drawn: both become one outline
    var otros = vecinos(a, 1), otrosDentro = vecinos(a, 0.84);
    var trozos = puntosAnillo(a.foco, a.radio, A, cam, P, otros);
    var c2 = a.c1 === PSI.rosa ? PSI.purpura : PSI.rosa;
    pintarTrozos(g, trozos, 7, a.c1, 0.2 * a.alfa);
    pintarTrozos(g, trozos, 2.8, a.c1, 0.95 * a.alfa);
    // Second thin ring inside, of the other color
    if (a.k > 0.12) pintarTrozos(g, puntosAnillo(a.foco, a.radio * 0.84, A, cam, P, otrosDentro), 1.8, c2, 0.75 * a.alfa);
  }
}

// Rooms / gravity: same family (mesh in overlay), differing by color + wave + detail.
var SALA = {
  fundido: 0.9,
  ids: { raro: 1, extrana: 1, magica: 1, gravedad: 1 },
  // raro: cold violet; fixed columns, rows with a constant sound wave
  // extrana: purple ↔ cyan (Def / Sp. Def)
  // magica: faint magenta + sparks that travel along the lines
  // gravedad: dense, dark, sunken; a light goes down the rows (no scroll: the wrap looked like a reset)
  estilo: {
    raro: { color: 12452095, color2: 10420223, cols: 10, filas: 7, amp: 11, vel: 1.55, ancho: 1.5, alfa: 0.28 },
    extrana: { color: 16275600, color2: 5636095, cols: 10, filas: 7, amp: 5, vel: 1.05, ancho: 1.4, alfa: 0.26 },
    magica: { color: 16711935, color2: 16275600, cols: 9, filas: 6, amp: 3.5, vel: 0.85, ancho: 1.15, alfa: 0.16, chispas: 1 },
    gravedad: { color: 6897919, color2: 4460860, cols: 14, filas: 10, amp: 4, vel: 0.55, ancho: 1.8, alfa: 0.32, peso: 1 }
  }
};

// Room cage: wall height (world units) and extra opacity (the walls are seen at an angle).
var ALTO_JAULA = 120;
var ALPHA_JAULA = 2.3;

function armarSala(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  // The cage goes in the "behind" layer: over the arena floor and the stands, under the Pokémon.
  var capa = fx.behind || fx.floor;
  if (!Grafico || !capa) return null;
  var g = new Grafico();
  g.blendMode = "add";
  capa.addChild(g);
  return { g: g, fuerza: 0, t: 0, ultimo: performance.now(), id: null };
}

function campoSala(fx, dt) {
  var id = fx.salaId || (SALA.ids[fx.climaId] ? fx.climaId : null);
  var hay = !!(id && SALA.ids[id]);
  var S = fx._sala;
  var ahora = performance.now();
  if (S && !hay && ahora - S.ultimo > 500) {
    S.g.destroy();
    S = fx._sala = null;
  }
  if (S) S.ultimo = ahora;
  if (!S) {
    if (!hay) return;
    S = fx._sala = armarSala(fx);
    if (!S) return;
  }
  if (hay) S.id = id;
  dt = dt || 0;
  var paso = dt / SALA.fundido;
  S.fuerza = hay ? Math.min(1, S.fuerza + paso) : Math.max(0, S.fuerza - paso);
  S.t += dt;
  var g = S.g;
  g.clear();
  if (S.fuerza <= 0) {
    if (!hay) { g.destroy(); fx._sala = null; }
    return;
  }
  var est = SALA.estilo[S.id] || SALA.estilo.raro;
  var f = S.fuerza * S.fuerza * (3 - 2 * S.fuerza);
  var A = pisoDe(fx);
  var cam = fx.camX || 0;
  var hw = A.halfWidth, depth = A.depth;
  // Room = cage: three walls (back + one per side) with the stadium's perspective; the front stays open.
  var anchoFondo = hw * 2;
  var colsLado = Math.max(3, Math.round(est.cols * depth / anchoFondo));
  var filas = Math.max(4, Math.round(est.filas * 0.75));
  var paredes = [
    { ancho: anchoFondo, cols: est.cols, filas: filas, fase: 0, salto: 0, post0: true, post1: true,
      punto: function (u, v) { var p = pantalla(-hw + u * anchoFondo, depth, cam); return { sx: p.sx, sy: p.sy - v * ALTO_JAULA * p.scale, s: p.scale }; } },
    { ancho: depth, cols: colsLado, filas: filas, fase: 2.1, salto: 2, post0: true, post1: false,
      punto: function (u, v) { var p = pantalla(-hw, u * depth, cam); return { sx: p.sx, sy: p.sy - v * ALTO_JAULA * p.scale, s: p.scale }; } },
    { ancho: depth, cols: colsLado, filas: filas, fase: 4.3, salto: 5, post0: true, post1: false,
      punto: function (u, v) { var p = pantalla(hw, u * depth, cam); return { sx: p.sx, sy: p.sy - v * ALTO_JAULA * p.scale, s: p.scale }; } }
  ];
  for (var w = 0; w < paredes.length; w++) pintarPared(g, S, est, paredes[w], f);
}

// Space Room: speed and wavelength factor of each row. Irregular on purpose: no ascending or alternating
// order, so there is no pattern between rows.
var VEL_RARO = [1.07, 0.86, 1.19, 0.93, 1.13, 0.81, 1.02, 1.22, 0.89, 1.16, 0.97, 0.84];
var LARGO_RARO = [0.96, 1.1, 0.91, 1.04, 0.99, 1.08, 0.93, 1.02, 1.12, 0.94, 1.06, 0.98];

// One wall of the cage. The wall is a (u, v) plane: u = 0..1 along it, v = 0..1 in height.
// pared.punto(u, v) → screen point; the waves are in screen px (scaled by the depth scale).
function pintarPared(g, S, est, pared, f) {
  var cols = pared.cols, filas = pared.filas, id = S.id, fase = pared.fase;
  var i, j, k, u, v, p, onda, alfa, col, taper, peso;
  var K = ALPHA_JAULA;
  // Faint tinted panel so the wall reads as a surface and not as loose lines
  var c0 = pared.punto(0, 0), c1 = pared.punto(1, 0), c2 = pared.punto(1, 1), c3 = pared.punto(0, 1);
  g.moveTo(c0.sx, c0.sy);
  g.lineTo(c1.sx, c1.sy);
  g.lineTo(c2.sx, c2.sy);
  g.lineTo(c3.sx, c3.sy);
  g.closePath();
  g.fill({ color: est.color, alpha: 0.07 * f });
  var pasosH = id === "raro" ? cols * 8 : cols * 2, pasosV = filas * 2;
  // Wonder Room: diagonals (clipped to the wall's rectangle)
  if (id === "extrana") {
    var s = ALTO_JAULA / pared.ancho;
    var nLin = Math.max(cols, filas) + 2;
    var dir, c, b0, b1, b, t, respir;
    for (dir = 0; dir < 2; dir++) {
      for (k = 0; k <= nLin * 2; k++) {
        c = -s + (k / (nLin * 2)) * (1 + s);
        // dir 0: u = c + s·v ; dir 1: u = (1 − c) − s·v
        b0 = Math.max(0, -c / s);
        b1 = Math.min(1, (1 - c) / s);
        if (b1 - b0 < 0.02) continue;
        respir = Math.sin(S.t * est.vel * (dir ? 0.9 : 1) + k * 0.35 + fase) * est.amp;
        for (t = 0; t <= 10; t++) {
          b = b0 + (b1 - b0) * (t / 10);
          u = dir ? 1 - (c + s * b) : c + s * b;
          p = pared.punto(Math.max(0, Math.min(1, u)), b);
          taper = Math.max(0, Math.min(1, u * 6, (1 - u) * 6, b * 6));
          var sy = p.sy + respir * 0.35 * p.s * 0.7 * taper;
          if (t === 0) g.moveTo(p.sx, sy); else g.lineTo(p.sx, sy);
        }
        alfa = (est.alfa * (dir ? 0.85 : 1) + 0.1 * Math.sin(S.t * 0.8 + k * 0.3 + fase)) * f * K;
        col = (k + dir) % 2 ? est.color2 : est.color;
        g.stroke({ width: est.ancho * (dir ? 0.85 : 1), color: col, alpha: alfa, cap: "round", join: "round" });
      }
    }
    pintarMarco(g, est, pared, f, K);
    return;
  }
  // Points of the lines: used to draw them and to make the sparks travel along them.
  // Row j at u (0..1 along the wall); column i at v (0..1 in height).
  function ptFila(j, u) {
    var v = j / filas, ic = u * cols, pesoF = est.peso ? 1 - v : 0, o;
    var tp = Math.min(1, Math.min(u, 1 - u) * 6) * (j === 0 || j === filas ? 0.35 : 1);
    if (id === "raro") {
      // Like an AC spectrum: fixed amplitude and fast frequency, the same in every row.
      // The top row (cage rail) and the bottom one (under the floor) stay straight.
      // Each row has its own speed and wavelength, taken from tables with no pattern (no row repeats)
      var kk = (j + Math.round(fase)) % VEL_RARO.length;
      o = Math.sin(S.t * est.vel * 6 * VEL_RARO[kk] + u * Math.PI * 12 * LARGO_RARO[kk] + j * 1.7) * est.amp;
      if (j === filas || j === 0) tp = 0;
    } else if (est.peso) {
      o = 0; // the gravity grid is fixed: only the light moves
    } else {
      o = Math.sin(S.t * est.vel + ic * 0.4 + j * 0.35 + fase) * est.amp;
    }
    var q = pared.punto(u, v);
    return { sx: q.sx, sy: q.sy + o * tp * q.s * 0.7, s: q.s };
  }
  function ptCol(i, v) {
    var jc = v * filas, pesoC = est.peso ? 1 - v : 0, o = 0;
    var tp = i === 0 || i === cols ? 0 : 1;
    if (id === "raro") {
      o = 0; // the vertical lines stay still
    } else if (est.peso) {
      o = 0;
    } else {
      o = Math.sin(S.t * est.vel + jc * 0.45 + i * 0.3 + fase) * est.amp;
    }
    var q = pared.punto(i / cols, v);
    return { sx: q.sx + o * tp * Math.min(1, v * 6) * q.s * 0.7, sy: q.sy, s: q.s };
  }
  function trazarFila(j) {
    for (var kk = 0; kk <= pasosH; kk++) {
      var q = ptFila(j, kk / pasosH);
      if (kk === 0) g.moveTo(q.sx, q.sy); else g.lineTo(q.sx, q.sy);
    }
  }
  var brillo;
  // Rows (constant v). Wave in screen Y; the corners stay firm so the walls meet.
  for (j = 0; j <= filas; j++) {
    v = j / filas;
    peso = est.peso ? 1 - v : 0;
    var ancho = est.ancho + (est.peso ? peso * 0.6 : 0);
    if (id === "raro") {
      alfa = est.alfa * f * K;
    } else if (id === "gravedad") {
      // The rows are invisible; a light goes down the cage: each row lights up as it passes
      // and goes out quickly behind it
      brillo = brilloCamino(S.t, 1 - v, filas);
      if (brillo < 0.02) continue;
      // Without K: the alpha has to stay under 1, otherwise it saturates and the fade is not seen
      alfa = brillo * 0.95 * f;
      ancho += brillo * 1.1;
      trazarFila(j);
      g.stroke({ width: ancho + 5, color: est.color2, alpha: brillo * 0.3 * f, cap: "round", join: "round" });
    } else {
      alfa = (est.alfa + 0.1 * Math.sin(S.t * 0.8 + j * 0.3 + fase)) * f * K;
    }
    trazarFila(j);
    g.stroke({ width: ancho, color: est.color, alpha: alfa, cap: "round", join: "round" });
  }
  // Columns (constant u). Wave in screen X, zero at the posts (u = 0 / 1) and at the base.
  for (i = 0; i <= cols; i++) {
    for (k = 0; k <= pasosV; k++) {
      p = ptCol(i, k / pasosV);
      if (k === 0) g.moveTo(p.sx, p.sy); else g.lineTo(p.sx, p.sy);
    }
    alfa = (id === "raro" ? est.alfa * 0.85 : est.alfa * 0.85 + 0.08 * Math.sin(S.t * 0.9 + i * 0.25 + fase)) * f * K;
    col = i % 2 ? est.color2 : est.color;
    g.stroke({ width: est.ancho * 0.85, color: col, alpha: alfa, cap: "round", join: "round" });
  }
  pintarMarco(g, est, pared, f, K);
  // Magic Room: sparks that travel along the lines (columns from the top to the floor, rows from
  // one end to the other). Each line has its own time offset so that they do not go out as a block.
  if (est.chispas) {
    // All the sparks go at the same speed (world units per second), so the short vertical
    // path takes less time than the long horizontal one. Every line has a slot in the
    // cycle (evenly spaced), but the slots are handed out in a scrambled order.
    var VEL_CHISPA = 140, TRAZA = 14;
    var viajero = function (pt, largo, ciclo, desfase) {
      var dur = largo / VEL_CHISPA;
      var fase = (S.t + desfase) % ciclo;
      if (fase >= dur) return;
      var s = fase / dur;
      var borde = Math.min(1, s / 0.05, (1 - s) / 0.05);
      for (var tr = 0; tr < 5; tr++) {
        var st = s - tr * TRAZA / largo;
        if (st < 0) break;
        var q = pt(st);
        var a = (tr === 0 ? 1 : 0.55 * (1 - tr / 5)) * borde * f;
        var r = Math.min(1.5, q.s) * (tr === 0 ? 2 : 1.6 - tr * 0.2);
        g.circle(q.sx, q.sy, r * 2);
        g.fill({ color: est.color, alpha: a * 0.3 });
        g.circle(q.sx, q.sy, r);
        g.fill({ color: 16777215, alpha: a * 0.9 });
      }
    };
    var porCol = function (ii) { return function (s) { return ptCol(ii, 1 - s); }; };
    var porFila = function (jj) { return function (s) { return ptFila(jj, s); }; };
    var nV = Math.max(1, cols - 1), nH = (filas + 1) * 2;
    var cicloV = 1.3, cicloH = pared.ancho / VEL_CHISPA + 0.6;
    for (i = 1; i < cols; i++) viajero(porCol(i), ALTO_JAULA, cicloV, ranuraChispa(i - 1, nV, pared.salto) / nV * cicloV);
    for (j = 0; j <= filas; j++) {
      for (k = 0; k < 2; k++) viajero(porFila(j), pared.ancho, cicloH, ranuraChispa(j * 2 + k, nH, pared.salto) / nH * cicloH);
    }
  }
}

// Slot (0..n-1) of the line k: steps of about 0.618 of the cycle, so that consecutive lines
// are never consecutive in time (there is a timing, but not an order from one end to the other).
function ranuraChispa(k, n, sal) {
  var paso = Math.max(1, Math.round(n * 0.618));
  var mcd = function (a, b) { return b ? mcd(b, a % b) : a; };
  while (mcd(paso, n) !== 1) paso++;
  return (k * paso + (sal || 0)) % n;
}
// Gravity: brightness (0..1) of the row at q (0 = top, 1 = floor). The light goes down and each
// row fades out behind it, so it reads as a path going down.
// Gravity: each row lights up when the light reaches it and then fades out evenly, and it is completely
// out when the light reaches the 4th row below it. The next light starts at the top half a row later,
// so two rows never light up at the same moment and a row never lights up again while it is still
// fading. q = 0 at the top, 1 at the floor; filas = rows of the wall.
var CAMINO = { vel: 0.6, filasCola: 4 };
function brilloCamino(t, q, filas) {
  var cola = CAMINO.filasCola / filas;
  var sep = (CAMINO.filasCola + 0.5) / filas;
  var x = t * CAMINO.vel - q;
  if (x < 0) return 0;
  var d = x % sep;
  if (d >= cola) return 0;
  // Lights up almost at once (a short soft rise) and then fades out evenly until it is transparent
  var subida = Math.min(1, d / 0.03);
  return subida * subida * (3 - 2 * subida) * (1 - d / cola);
}

// Cage frame: rail on top + posts at the corners (fixed, brighter than the mesh).
function pintarMarco(g, est, pared, f, K) {
  var k, p;
  var n = pared.cols * 2;
  for (k = 0; k <= n; k++) {
    p = pared.punto(k / n, 1);
    if (k === 0) g.moveTo(p.sx, p.sy); else g.lineTo(p.sx, p.sy);
  }
  g.stroke({ width: est.ancho * 1.5, color: est.color2, alpha: Math.min(1, est.alfa * 2.2) * f * K, cap: "round", join: "round" });
  [[pared.post0, 0], [pared.post1, 1]].forEach(function (q) {
    if (!q[0]) return;
    var a = pared.punto(q[1], 0), b = pared.punto(q[1], 1);
    g.moveTo(a.sx, a.sy);
    g.lineTo(b.sx, b.sy);
    g.stroke({ width: est.ancho * 1.8, color: est.color2, alpha: Math.min(1, est.alfa * 2.4) * f * K, cap: "round", join: "round" });
  });
}

// When the fight ends (fx.vaciar): the sun / terrain / room Graphics do not go
// to the particle pool. Without this, when the next arena starts the previous field's fade is
// visible (e.g. grass) until dibujar() turns them off.
export function limpiarFx(fx) {
  if (!fx) return;
  ["_sol", "_electro", "_psiquico", "_hierba", "_sala", "_lluvia"].forEach(function (k) {
    var H = fx[k];
    if (!H) return;
    try {
      if (H.g && !H.g.destroyed) H.g.destroy();
    } catch (e) {}
    fx[k] = null;
  });
  fx.climaId = null;
  fx.terrenoId = null;
  fx.salaId = null;
  fx._climaAcc = 0;
}

export function dibujar(fx, dt) {
  if (fx) solRayos(fx, dt);
  if (fx) campoElectrico(fx, dt);
  if (fx) campoPsiquico(fx, dt);
  if (fx) campoHierba(fx, dt);
  if (fx) campoSala(fx, dt);
  if (fx) campoLluvia(fx, dt);
  // Particles for weather only (sun/rain/snow/sand). Terrain and room have their own drawing.
  var id = fx && fx.climaId;
  if (!id || id === "niebla" || !fx.particles) return;
  fx._climaAcc = (fx._climaAcc || 0) + dt;
  if (id === "arena") {
    var n = 0;
    while (fx._climaAcc >= 0.025 && n < 3) {
      fx._climaAcc -= 0.025;
      n++;
      rafagaArena(fx);
    }
    if (fx._climaAcc > 0.2) fx._climaAcc = 0.2;
    return;
  }
  var cada = id === "sol" ? 0.55 : id === "nieve" ? 0.09 : 0.03;
  var k = 0;
  while (fx._climaAcc >= cada && k < 8) {
    fx._climaAcc -= cada;
    k++;
    particula(fx, id);
  }
}

function rafagaArena(fx) {
  var tex = texturas();
  var w = fx.climaAncho || 960;
  var h = fx.climaAlto || 540;
  // Blowing toward the right (dir 1) or the left (dir -1): positions are mirrored and the speed changes sign
  var dir = fx.climaDir === -1 ? -1 : 1;
  // Also over the visual margin of the canvas (canvas-scale.js)
  var mg = currentVisualMargin();
  var i;
  for (i = 0; i < 5; i++) {
    var vel = 380 + Math.random() * 340;
    var px = -24 - mg.x + Math.random() * (w + 48 + 2 * mg.x);
    fx.particles.spawn({
      texture: Math.random() < 0.7 ? tex.puff : tex.rock,
      x: dir === 1 ? px : w - px,
      y: 16 - mg.y + Math.random() * (h * 0.86 + 2 * mg.y),
      vx: vel * dir,
      vy: (Math.random() - 0.4) * 80,
      drag: 0.35,
      life: 0.5 + Math.random() * 0.55,
      scaleFrom: 0.18 + Math.random() * 0.16,
      scaleTo: 0.04,
      alphaFrom: 0.82,
      alphaTo: 0,
      tint: ARENA_TONOS[(Math.random() * ARENA_TONOS.length) | 0],
      blend: "normal",
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - 0.5) * 10,
      stretch: 0.55 + Math.random() * 0.25,
      depthScale: 1
    });
  }
  for (i = 0; i < 2; i++) {
    var sx = -40 - mg.x + Math.random() * (w * 0.75 + mg.x);
    fx.particles.spawn({
      texture: tex.streak,
      x: dir === 1 ? sx : w - sx,
      y: 24 - mg.y + Math.random() * (h * 0.8 + 2 * mg.y),
      vx: (700 + Math.random() * 380) * dir,
      vy: (Math.random() - 0.5) * 36,
      life: 0.22 + Math.random() * 0.16,
      scaleFrom: 0.2,
      scaleTo: 0.06,
      alphaFrom: 0.72,
      alphaTo: 0,
      tint: Math.random() < 0.5 ? 15255962 : 12887412,
      blend: "normal",
      faceVelocity: true,
      stretch: 2.4,
      depthScale: 1
    });
  }
}

// Grassy Terrain: short tufts of grass + small flowers anchored to the floor (they grow and sway).
var HIERBA = {
  fundido: 1.1,
  verdes: [2919968, 4486976, 5875264, 7913552, 10079232],
  // White, red, yellow, light blue, violet, pink, orange
  flores: [16053488, 15216186, 15914570, 9357552, 10975200, 16747200, 16751164],
  amarilla: 15914570,  // its center is brown so it does not blend in
  nPasto: 150,
  nFlores: 40,
  tint: 7913552
};

// One or two leaves at random heights of the stem, on either side
function hojasDeFlor() {
  var lado = Math.random() < 0.5 ? -1 : 1;
  var out = [{ u: 0.15 + Math.random() * 0.35, lado: lado, largo: 0.7 + Math.random() * 0.5 }];
  if (Math.random() < 0.6) out.push({ u: 0.1 + Math.random() * 0.45, lado: -lado, largo: 0.6 + Math.random() * 0.5 });
  return out;
}

function armarHierba(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  if (!Grafico || !fx.floor) return null;
  var g = new Grafico();
  g.blendMode = "normal";
  fx.floor.addChild(g);
  var A = pisoDe(fx);
  var plantas = [];
  var i, x, z, tipo, cx, cz;
  // Tufts: several stems close together (looks like a clump that sprouted)
  for (i = 0; i < HIERBA.nPasto; i++) {
    var spot = pointOffVoid(function () {
      return { x: -A.halfWidth + 16 + Math.random() * (A.halfWidth * 2 - 32), z: 14 + Math.random() * (A.depth - 28) };
    });
    if (!spot) continue;
    cx = spot.x;
    cz = spot.z;
    plantas.push({
      x: cx + (Math.random() - 0.5) * 10,
      z: cz + (Math.random() - 0.5) * 8,
      tipo: "pasto",
      hojas: 3 + ((Math.random() * 3) | 0),
      alto: 4 + Math.random() * 5,
      ancho: 1.4 + Math.random() * 1.2,
      verde: HIERBA.verdes[(Math.random() * HIERBA.verdes.length) | 0],
      flor: 0,
      petalos: 0,
      fase: Math.random() * Math.PI * 2,
      delay: Math.random() * 0.9,
      inclina: (Math.random() - 0.5) * 0.7
    });
  }
  for (i = 0; i < HIERBA.nFlores; i++) {
    var place = pointOffVoid(function () {
      return { x: -A.halfWidth + 20 + Math.random() * (A.halfWidth * 2 - 40), z: 20 + Math.random() * (A.depth - 40) };
    });
    if (!place) continue;
    x = place.x;
    z = place.z;
    plantas.push({
      x: x,
      z: z,
      tipo: "flor",
      hojas: 1,
      hojasFlor: hojasDeFlor(),
      alto: 4 + Math.random() * 2.5,
      ancho: 1.6 + Math.random() * 1.2,
      verde: HIERBA.verdes[1 + ((Math.random() * 3) | 0)],
      flor: HIERBA.flores[(Math.random() * HIERBA.flores.length) | 0],
      petalos: 4 + ((Math.random() * 2) | 0),
      fase: Math.random() * Math.PI * 2,
      delay: 0.25 + Math.random() * 0.85,
      inclina: (Math.random() - 0.5) * 0.45
    });
  }
  // From back to front (high z first) so the drawing respects depth
  plantas.sort(function (a, b) { return b.z - a.z; });
  return { g: g, fuerza: 0, t: 0, plantas: plantas, ultimo: performance.now() };
}

function campoHierba(fx, dt) {
  var hay = (fx.terrenoId || fx.climaId) === "templado";
  var H = fx._hierba;
  var ahora = performance.now();
  if (H && !hay && ahora - H.ultimo > 500) {
    H.g.destroy();
    H = fx._hierba = null;
  }
  if (H) H.ultimo = ahora;
  if (!H) {
    if (!hay) return;
    H = fx._hierba = armarHierba(fx);
    if (!H) return;
  }
  dt = dt || 0;
  var paso = dt / HIERBA.fundido;
  H.fuerza = hay ? Math.min(1, H.fuerza + paso) : Math.max(0, H.fuerza - paso);
  H.t += dt;
  // Drawn again every other frame (it sways slowly: it does not show) — building it is the heavy part
  H.cuadro = (H.cuadro || 0) + 1;
  if (H.cuadro % 2 && H.fuerza > 0) return;
  var g = H.g;
  g.clear();
  if (H.tint) H.tint.clear();
  if (H.fuerza <= 0) {
    if (!hay) { g.destroy(); fx._hierba = null; }
    return;
  }
  var f = H.fuerza * H.fuerza * (3 - 2 * H.fuerza);
  var cam = fx.camX || 0;
  // The tint goes in its own drawing, cut to the floor you step on; the plants are not cut (they stand up)
  if (!H.tint) {
    var tint = H.tint = new g.constructor();
    fx.floor.addChildAt(tint, fx.floor.getChildIndex(g));
    g.once("destroyed", function () { if (!tint.destroyed) tint.destroy(); });
  }
  H.tint.clear();
  maskToFloor(fx, H.tint);
  dibujarTinteHierba(H.tint, cam, f, pisoDe(fx));
  // A plant left over a hole that opened during the fight is not drawn
  for (var i = 0; i < H.plantas.length; i++) if (!overVoid(H.plantas[i].x, H.plantas[i].z)) dibujarPlanta(g, H.plantas[i], cam, f, H.t);
}

function dibujarTinteHierba(g, cam, f, A) {
  A = A || arenaMundo;
  var pts = [];
  var i, p;
  var corners = [
    [-A.halfWidth + 8, 12], [A.halfWidth - 8, 12],
    [A.halfWidth - 8, A.depth - 12], [-A.halfWidth + 8, A.depth - 12]
  ];
  for (i = 0; i < corners.length; i++) {
    p = pantalla(corners[i][0], corners[i][1], cam);
    pts.push(p.sx, p.sy);
  }
  g.poly(pts).fill({ color: HIERBA.tint, alpha: 0.12 * f });
}

// Color between two colors (k 0..1)
function mezclaColor(a, b, k) {
  var r = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * k;
  var v = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * k;
  var z = (a & 255) + ((b & 255) - (a & 255)) * k;
  return ((r & 255) << 16) | ((v & 255) << 8) | (z & 255);
}

// Light comes from the top left: the left side of blades and petals is lit, the shadow falls to the right
function dibujarPlanta(g, pl, cam, f, t) {
  var creceT = Math.max(0, Math.min(1, (t - pl.delay) / 0.6));
  if (creceT <= 0) return;
  var crece = creceT * creceT * (3 - 2 * creceT) * f;
  var p = pantalla(pl.x, pl.z, cam);
  var s = p.scale || 1;
  var mecer = Math.sin(t * 2.6 + pl.fase) * 1.2 * s * crece;
  var alto = pl.alto * s * crece;
  var baseX = p.sx, baseY = p.sy;
  var h, tipX, tipY, lado, midX, midY, w;
  // Shadows on the floor: each blade casts a thin one, lying to the right
  var sombra = { color: 4007184, alpha: 0.16 * f };
  // One shape per plant, so where blades meet the shadow does not get darker
  if (pl.tipo === "pasto") {
    var puntas = [];
    for (h = 0; h < pl.hojas; h++) {
      lado = (h - (pl.hojas - 1) / 2) * pl.ancho * s;
      var largoSombra = alto * (0.75 + ((h * 7) % 5) * 0.07);
      puntas.push({ x: baseX + lado * 0.8 + largoSombra * 0.6 + mecer * 0.3, y: baseY - largoSombra * 0.14 });
    }
    // From the topmost tip to the lowest one, with a notch between two tips
    puntas.sort(function (m, n) { return Math.atan2(baseY - n.y, n.x - baseX) - Math.atan2(baseY - m.y, m.x - baseX); });
    var ancho0 = pl.hojas * pl.ancho * s * 0.35 + 0.8 * s;
    var forma = [baseX - ancho0, baseY - 0.4 * s];
    for (h = 0; h < puntas.length; h++) {
      forma.push(puntas[h].x, puntas[h].y);
      if (h + 1 < puntas.length) forma.push(baseX + ((puntas[h].x + puntas[h + 1].x) / 2 - baseX) * 0.45, baseY + ((puntas[h].y + puntas[h + 1].y) / 2 - baseY) * 0.45);
    }
    forma.push(baseX + ancho0 * 0.4, baseY + 0.5 * s);
    g.poly(forma).fill(sombra);
  }
  if (pl.tipo === "pasto") {
    for (h = 0; h < pl.hojas; h++) {
      lado = (h - (pl.hojas - 1) / 2) * pl.ancho * s;
      tipX = baseX + lado * 1.3 + mecer * (0.7 + h * 0.12) + pl.inclina * alto * 0.4;
      tipY = baseY - alto * (0.75 + ((h * 7) % 5) * 0.07);
      midX = baseX + lado * 0.7 + mecer * 0.35;
      midY = baseY - alto * 0.5;
      w = 0.95 * s;
      // One shape per blade, lit and dark blades in turn
      var tono = (h % 2) ? mezclaColor(pl.verde, 16777164, 0.2) : mezclaColor(pl.verde, 0, 0.25);
      g.poly([baseX + lado * 0.3 - w, baseY, midX - w, midY, tipX, tipY, midX + w, midY, baseX + lado * 0.3 + w, baseY])
        .fill({ color: tono, alpha: f });
    }
    return;
  }
  // Flower: a stem with its leaves (they sway with it) and a head seen a bit from above
  tipX = baseX + mecer * 0.65 + pl.inclina * alto * 0.25;
  tipY = baseY - alto;
  var ctrlX = baseX + mecer * 0.2, ctrlY = baseY - alto * 0.5;
  var rCab = (2.3 + pl.ancho * 0.4) * s * crece;
  // Soft shadow of the stem and the head, lying to the right like the grass's
  var finX = baseX + alto * 0.6 + mecer * 0.3, finY = baseY - alto * 0.14;
  var gw = Math.max(0.5, 0.45 * s), erx = rCab * 0.8, ery = rCab * 0.3;
  var delta = Math.asin(Math.min(1, gw / Math.max(ery, 0.01)));
  var silueta = [baseX, baseY - gw];
  for (var th = Math.PI + delta; th <= 3 * Math.PI - delta + 1e-6; th += (2 * Math.PI - 2 * delta) / 8) silueta.push(finX + Math.cos(th) * erx, finY + Math.sin(th) * ery);
  silueta.push(baseX, baseY + gw);
  g.poly(silueta).fill(sombra);
  g.moveTo(baseX, baseY).quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
  g.stroke({ width: Math.max(1, 1.1 * s), color: mezclaColor(pl.verde, 0, 0.15), alpha: f });
  for (var q = 0; q < pl.hojasFlor.length; q++) {
    var hf = pl.hojasFlor[q], u = hf.u, iu = 1 - u;
    // Point of the stem at u (same curve as the stem)
    var hx = iu * iu * baseX + 2 * iu * u * ctrlX + u * u * tipX;
    var hy = iu * iu * baseY + 2 * iu * u * ctrlY + u * u * tipY;
    var lh = 3.2 * hf.largo * s * crece;
    var px2 = hx + hf.lado * lh * 1.3 + mecer * 0.4, py2 = hy - lh * 0.75;
    var mx = (hx + px2) / 2, my = (hy + py2) / 2;
    var ax = -(py2 - hy), ay = px2 - hx, al = Math.hypot(ax, ay) || 1;
    ax = ax / al * lh * 0.32; ay = ay / al * lh * 0.32;
    g.poly([hx, hy, mx + ax, my + ay, px2, py2, mx - ax, my - ay]).fill({ color: pl.verde, alpha: f });
  }
  var r = rCab;
  var sombraFlor = mezclaColor(pl.flor, 0, 0.14);
  var luzFlor = mezclaColor(pl.flor, 16777215, 0.14);
  var k, ang, dx, dy, px, py;
  // Back petals (upper half) darker, front ones lit
  var orden = [];
  for (k = 0; k < pl.petalos; k++) orden.push((Math.PI * 2 * k) / pl.petalos + pl.fase * 0.15);
  orden.sort(function (a, b) { return Math.sin(a) - Math.sin(b); });
  for (k = 0; k < orden.length; k++) {
    ang = orden[k];
    dx = Math.cos(ang); dy = Math.sin(ang) * 0.6;
    var largo = r * 1.25, ancho = r * 0.55;
    var ex = tipX + dx * largo, ey = tipY + dy * largo;
    var nx = -dy * ancho, ny = dx * ancho * 0.6;
    var color = dy < 0 ? sombraFlor : (dx < 0.3 ? luzFlor : pl.flor);
    g.poly([
      tipX, tipY,
      tipX + dx * largo * 0.45 + nx, tipY + dy * largo * 0.45 + ny,
      tipX + dx * largo * 0.85 + nx * 0.8, tipY + dy * largo * 0.85 + ny * 0.8,
      ex, ey,
      tipX + dx * largo * 0.85 - nx * 0.8, tipY + dy * largo * 0.85 - ny * 0.8,
      tipX + dx * largo * 0.45 - nx, tipY + dy * largo * 0.45 - ny
    ]).fill({ color: color, alpha: f });
  }
  // Center: yellow disc and a white glint
  px = tipX; py = tipY;
  var marron = pl.flor === HIERBA.amarilla;
  g.ellipse(px, py, r * 0.44, r * 0.31).fill({ color: marron ? 9067051 : 16766720, alpha: f });
  g.circle(px - r * 0.16, py - r * 0.12, Math.max(0.5, r * 0.11)).fill({ color: 16777215, alpha: 0.9 * f });
}

// Random point on the battle floor (rain/snow do not fall outside the field).
function puntoPisoAzar(fx) {
  var A = pisoDe(fx);
  var margen = 18;
  return {
    x: -A.halfWidth + margen + Math.random() * (A.halfWidth * 2 - margen * 2),
    z: margen + Math.random() * (A.depth - margen * 2)
  };
}

function particula(fx, id) {
  var tex = texturas();
  var w = fx.climaAncho || 960;
  var h = fx.climaAlto || 540;
  // Also over the visual margin of the canvas (canvas-scale.js)
  var mg = currentVisualMargin();
  var x = -mg.x + Math.random() * (w + 2 * mg.x);
  var y = 36 - mg.y + Math.random() * (h * 0.72 + mg.y);
  if (id === "sol") {
    fx.particles.spawn({
      texture: tex.glow,
      x: x, y: y,
      vx: 6 + Math.random() * 10,
      vy: 4 + Math.random() * 8,
      life: 1.4 + Math.random() * 1.2,
      scaleFrom: 0.05 + Math.random() * 0.06,
      scaleTo: 0.02,
      alphaFrom: 0.45,
      alphaTo: 0,
      tint: Math.random() < 0.5 ? 16774880 : 16777164,
      blend: "add",
      depthScale: 1
    });
    return;
  }
  if (id === "lluvia") {
    particulaLluvia(fx, tex);
    return;
  }
  if (id === "nieve") {
    particulaNieve(fx, tex);
    return;
  }
  fx.particles.spawn({
    texture: tex.glow,
    x: x, y: y - 20,
    vx: (Math.random() - 0.5) * 18,
    vy: 28 + Math.random() * 22,
    life: 1.6 + Math.random() * 0.8,
    scaleFrom: 0.08 + Math.random() * 0.06,
    scaleTo: 0.03,
    alphaFrom: 0.85,
    alphaTo: 0,
    tint: 15728639,
    blend: "normal",
    depthScale: 1
  });
}

function particulaLluvia(fx, tex) {
  var cam = fx.camX || 0;
  var pt = puntoPisoAzar(fx);
  var suelo = pantalla(pt.x, pt.z, cam);
  var vx = -28 - Math.random() * 18;
  var vy = 480 + Math.random() * 160;
  // From the top of the screen (or a bit higher) down to the floor
  var y0 = -20 - Math.random() * 40;
  var life = Math.max(0.25, (suelo.sy - y0) / vy);
  fx.particles.spawn({
    texture: tex.streak,
    x: suelo.sx - vx * life,
    y: y0,
    vx: vx,
    vy: vy,
    life: life,
    scaleFrom: 0.28 + Math.random() * 0.12,
    scaleTo: 0.16,
    alphaFrom: 0.72,
    alphaTo: 0.12,
    tint: 8908799,
    blend: "normal",
    faceVelocity: true,
    stretch: 2.2 + Math.random() * 0.5,
    depthScale: 1
  });
  // Stain + splash on touching the floor
  programarImpactoLluvia(fx, pt.x, pt.z, life);
}

function particulaNieve(fx, tex) {
  var cam = fx.camX || 0;
  var pt = puntoPisoAzar(fx);
  var suelo = pantalla(pt.x, pt.z, cam);
  var vx = (Math.random() - 0.5) * 22;
  var vy = 32 + Math.random() * 28;
  // From the top (or higher) to near the floor
  var y0 = -16 - Math.random() * 36;
  var life = Math.max(1.1, (suelo.sy - y0) / Math.max(18, vy));
  fx.particles.spawn({
    texture: tex.glow,
    x: suelo.sx - vx * life,
    y: y0,
    vx: vx,
    vy: vy,
    life: life,
    scaleFrom: 0.07 + Math.random() * 0.06,
    scaleTo: 0.03,
    alphaFrom: 0.88,
    alphaTo: 0,
    tint: 15728639,
    blend: "normal",
    depthScale: 1
  });
}

// Rain on the floor: dark stains that dry quickly + splash on impact.
var LLUVIA = {
  fundido: 0.45,
  maxManchas: 36,
  vida: [0.28, 0.55],
  radio: [3, 6.5],
  tint: 1710618, // #1A1A2A damp dark
  splash: 3,
  // Ripple on water: lasts longer than a stain (life ×), opens up to 0.4 + opens times its radius
  ripple: { life: 1.6, opens: 1.6, alpha: 0.7, color: 14544639 }
};

function armarLluvia(fx) {
  var Grafico = fx.flashRect && fx.flashRect.constructor;
  if (!Grafico || !fx.floor) return null;
  var g = new Grafico();
  g.blendMode = "normal";
  fx.floor.addChild(g);
  return { g: g, fuerza: 0, manchas: [], impactos: [], ultimo: performance.now() };
}

function programarImpactoLluvia(fx, x, z, delay) {
  var L = fx._lluvia;
  if (!L) {
    L = fx._lluvia = armarLluvia(fx);
    if (!L) return;
  }
  if (L.impactos.length > 80) L.impactos.shift();
  L.impactos.push({ x: x, z: z, t: -Math.max(0.05, delay || 0) });
}

function salpicaduraLluvia(fx, x, z) {
  if (!fx.particles) return;
  var tex = texturas();
  var cam = fx.camX || 0;
  var p = pantalla(x, z, cam);
  var s = (p.scale || 1) * 0.9;
  var i, ang, vel;
  for (i = 0; i < LLUVIA.splash; i++) {
    ang = Math.random() * Math.PI * 2;
    vel = 28 + Math.random() * 42;
    fx.particles.spawn({
      texture: Math.random() < 0.55 ? tex.drop : tex.glow,
      x: p.sx,
      y: p.sy - 1,
      vx: Math.cos(ang) * vel,
      vy: -18 - Math.random() * 36,
      gravity: 220,
      life: 0.18 + Math.random() * 0.16,
      scaleFrom: 0.06 * s + Math.random() * 0.05,
      scaleTo: 0.02,
      alphaFrom: 0.75,
      alphaTo: 0,
      tint: Math.random() < 0.5 ? 10079487 : 8908799,
      blend: "normal",
      depthScale: 1
    });
  }
}

function campoLluvia(fx, dt) {
  var hay = fx.climaId === "lluvia";
  var L = fx._lluvia;
  var ahora = performance.now();
  if (L && !hay && ahora - L.ultimo > 600 && !L.manchas.length && !L.impactos.length) {
    L.g.destroy();
    L = fx._lluvia = null;
  }
  if (L) L.ultimo = ahora;
  if (!L) {
    if (!hay) return;
    L = fx._lluvia = armarLluvia(fx);
    if (!L) return;
  }
  dt = dt || 0;
  var paso = dt / LLUVIA.fundido;
  L.fuerza = hay ? Math.min(1, L.fuerza + paso) : Math.max(0, L.fuerza - paso);
  // Scheduled impacts → stain + splash
  var i, imp, vida, radio;
  for (i = L.impactos.length - 1; i >= 0; i--) {
    imp = L.impactos[i];
    imp.t += dt;
    if (imp.t < 0) continue;
    L.impactos.splice(i, 1);
    if (!hay && L.fuerza < 0.15) continue;
    // A drop over the void (Nido, Derrumbe) falls on: no stain nor splash
    if (overVoid(imp.x, imp.z)) continue;
    // On a water arena (superficie "agua": Agua, Remolinos) it leaves a small ripple instead of the dark stain
    var ripple = !!(ultimoCtx && ultimoCtx.mapa && ultimoCtx.mapa.superficie === "agua");
    vida = (LLUVIA.vida[0] + Math.random() * (LLUVIA.vida[1] - LLUVIA.vida[0])) * (ripple ? LLUVIA.ripple.life : 1);
    radio = LLUVIA.radio[0] + Math.random() * (LLUVIA.radio[1] - LLUVIA.radio[0]);
    if (L.manchas.length >= LLUVIA.maxManchas) L.manchas.shift();
    L.manchas.push({ x: imp.x, z: imp.z, t: 0, vida: vida, radio: radio, ripple: ripple });
    salpicaduraLluvia(fx, imp.x, imp.z);
  }
  // Drying
  for (i = L.manchas.length - 1; i >= 0; i--) {
    L.manchas[i].t += dt;
    if (L.manchas[i].t >= L.manchas[i].vida) L.manchas.splice(i, 1);
  }
  var g = L.g;
  g.clear();
  if (L.fuerza <= 0 && !L.manchas.length) {
    if (!hay) { g.destroy(); fx._lluvia = null; }
    return;
  }
  var cam = fx.camX || 0;
  var f = L.fuerza * L.fuerza * (3 - 2 * L.fuerza);
  var m, p, prog, alfa, rx, ry, esc;
  for (i = 0; i < L.manchas.length; i++) {
    m = L.manchas[i];
    prog = m.t / m.vida;
    // A stain appears strong and dries quickly (curve at the end); a ripple fades evenly
    alfa = m.ripple ? (1 - prog) * LLUVIA.ripple.alpha * f : (1 - prog) * (1 - prog * prog) * 0.42 * f;
    if (alfa < 0.02) continue;
    p = pantalla(m.x, m.z, cam);
    esc = p.scale || 1;
    if (m.ripple) {
      // Ripple: a thin ring that opens and fades, and a second smaller one behind it
      rx = m.radio * esc * (0.4 + LLUVIA.ripple.opens * prog);
      ry = rx * 0.32;
      g.ellipse(p.sx, p.sy, rx, ry).stroke({ width: 1.1 * esc, color: LLUVIA.ripple.color, alpha: alfa });
      if (prog > 0.25) g.ellipse(p.sx, p.sy, rx * 0.55, ry * 0.55).stroke({ width: 0.9 * esc, color: LLUVIA.ripple.color, alpha: alfa * 0.6 });
      continue;
    }
    rx = m.radio * esc * (0.85 + 0.35 * prog);
    ry = rx * 0.32;
    g.ellipse(p.sx, p.sy, rx, ry).fill({ color: LLUVIA.tint, alpha: alfa });
    g.ellipse(p.sx, p.sy - ry * 0.15, rx * 0.55, ry * 0.55).fill({ color: 3368601, alpha: alfa * 0.45 });
  }
}

var POR_CLIMA = {
  "sunny-day": "sol", "rain-dance": "lluvia", sandstorm: "arena", snowscape: "nieve",
  "electric-terrain": "electrico", "grassy-terrain": "templado", "psychic-terrain": "psiquico",
  mist: "niebla",
  "trick-room": "raro", "wonder-room": "extrana", "magic-room": "magica", gravity: "gravedad"
};
var MOV_HIELO = { "ice-beam": 1, "ice-punch": 1, "ice-fang": 1, blizzard: 1, "powder-snow": 1 };
var MOV_RAYO = { thunder: 1, thunderbolt: 1, "pika-papow": 1 };

function vivos(lista) {
  var out = [];
  for (var i = 0; i < lista.length; i++) {
    var m = lista[i];
    if (m && !m.fainted && m.hp > 0) out.push(m);
  }
  return out;
}

function aliados(ctx, self) {
  var lista = ctx && ctx.equipoDe ? ctx.equipoDe(self) : null;
  return vivos(lista && lista.length ? lista : [self]);
}

function tieneTipo(mon, tipo) {
  return ((mon && mon.tipos) || []).indexOf(tipo) >= 0;
}

function inmuneArena(mon) {
  return tieneTipo(mon, "rock") || tieneTipo(mon, "ground") || tieneTipo(mon, "steel");
}

function contar(mons, filtro) {
  var n = 0;
  for (var i = 0; i < mons.length; i++) {
    var moves = mons[i].moves || [];
    for (var j = 0; j < moves.length; j++) if (filtro(moves[j])) n++;
  }
  return n;
}

function velDe(mon) {
  // Fighters: the current Speed stat. Team data without stages: the base.
  if (mon && mon.stageOf && window.__PR_STATS) return window.__PR_STATS.stat(mon, "velocidad");
  return mon && mon.stats && mon.stats.velocidad > 0 ? mon.stats.velocidad : 0;
}


function rivalVuela(rival) {
  if (!rival) return false;
  if (tieneTipo(rival, "flying")) return true;
  return pasivaDe(rival) === "levitate";
}

function listaRivales(rival) {
  if (!rival) return [];
  return Array.isArray(rival) ? rival : [rival];
}

function rivalPrincipal(rival) {
  var lista = listaRivales(rival);
  return lista.length ? lista[0] : null;
}

// Any Flying / Levitate rival? (singles or doubles)
function algunoVuela(rival) {
  var lista = listaRivales(rival), i;
  for (i = 0; i < lista.length; i++) if (rivalVuela(lista[i])) return true;
  return false;
}

// Pokémon to score per room category (same criterion in conviene and in comparisons).
function campoParaSala(cual, ctx, self, rival, lado) {
  var campo, nosotros, ellos;
  if (cual === "raro") {
    return { nosotros: vivos([self]), ellos: rivalPrincipal(rival) || rival };
  }
  if (cual === "magica" || cual === "gravedad" || cual === "extrana") {
    campo = enCampoMagica(ctx, self, rival);
    nosotros = campo.nosotros.length ? campo.nosotros : (cual === "magica" ? vivos([self]) : (lado || vivos([self])));
    ellos = campo.ellos.length ? campo.ellos : rival;
    return { nosotros: nosotros, ellos: ellos };
  }
  return { nosotros: lado || vivos([self]), ellos: rival };
}


// Effects that Magic Room can still cancel (real advantage). Does not count:
// - berries / band / sash already used up
// - mega or dynamax already activated (the room does not revert them)
// - items with no effect on that mon (Choice without 1 attack, other species' exclusives,
//   Tera Orb on a mono-type, etc.)
function transformacionYaHecha(mon, k) {
  if (k === "mega") return !!(mon && (mon.__megaUsada || mon.__antesDeMega));
  if (k === "dinamax") return !!(mon && (mon.__dinamaxUsada || mon.__dinamax));
  return false;
}

// What a slot holds is used up in this fight (hueco: "equipable" or "baya")
function objetoGastado(mon, hueco) {
  var o = mon.objetos, k = o[hueco] && o[hueco].efecto && o[hueco].efecto.k;
  if (hueco === "baya" ? o.bayaGastada : o.equipableGastado) return true;
  return !!((k === "banda" && o.bandaGastada) || (k === "seguro" && o.seguroGastado) || (k === "seguroFallo" && o.seguroFalloGastado));
}

// Does the item contribute anything now? If not, cancelling it does not change the fight.
function efectoEquipableAporta(mon, eq) {
  var k, esp, dex, moves;
  if (!mon || !eq || !eq.efecto) return false;
  k = eq.efecto.k;
  if (!k) return false;
  if ((k === "mega" || k === "dinamax") && transformacionYaHecha(mon, k)) return false;
  // Tera Orb: dual (2nd type) or mono-type (invents a 2nd one from the attacks)
  if (k === "teraAstral") return true;
  // Choice: only with a single attack
  if (k === "cintaEleccion" || k === "gafasEleccion" || k === "panuelo") {
    moves = mon.moves || [];
    return moves.length === 1;
  }
  // Species exclusives (Thick Club, Light Ball, powders, Leek, Lucky Punch…)
  esp = eq.efecto.especies;
  if (esp && esp.length) {
    dex = mon.data && mon.data.dex;
    if (esp.indexOf(dex) < 0) return false;
    if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.transformado &&
        window.__PR_PASIVAS_COMBATE.transformado(mon)) return false;
  }
  return true;
}

// Item weight for the Magic Room balance (benefit − cost).
// Life Orb: raises damage and costs HP → neither purely harmful nor purely good.
function pesoEquipableMagica(mon, eq) {
  if (!efectoEquipableAporta(mon, eq)) return 0;
  var k = eq.efecto && eq.efecto.k;
  if (k === "vidasfera") return 0.5;
  return 1;
}

// Both slots: a held item by its weight, the rest (berries, herbs, crystals, policies) count one while unspent
function efectosAnulablesMagica(mon) {
  var n = 0;
  if (!mon || !mon.objetos) return 0;
  ["equipable", "baya"].forEach(function (hueco) {
    var cosa = mon.objetos[hueco];
    if (!cosa || objetoGastado(mon, hueco)) return;
    n += cosa.clase === "equipable" ? pesoEquipableMagica(mon, cosa) : 1;
  });
  return n;
}

// How much it hurts to lose our items (includes Life Orb at half: it also loses the damage).
function efectosPropiosMagica(mon) {
  return efectosAnulablesMagica(mon);
}

function sumaAnulablesMagica(mons) {
  var n = 0, i;
  for (i = 0; i < (mons || []).length; i++) n += efectosAnulablesMagica(mons[i]);
  return n;
}

function sumaPropiosMagica(mons) {
  var n = 0, i;
  for (i = 0; i < (mons || []).length; i++) n += efectosPropiosMagica(mons[i]);
  return n;
}

// Relevant Pokémon on the field (singles or doubles). If there is no arena, falls back to self/rival.
function arenaDe(ctx) {
  if (!ctx) return null;
  if (ctx.actors && ctx.actors.length) return ctx.actors;
  if (ctx.arena && ctx.arena.length) return ctx.arena;
  if (ctx.__sim && ctx.__sim.arena && ctx.__sim.arena.length) return ctx.__sim.arena;
  return null;
}

// Same mechanism as the battle: ctx.ladoDe / sim.ladoDeActor (not owner/lado on the actor).
function ladoDeActor(ctx, a) {
  if (!a || !ctx) return null;
  try {
    if (typeof ctx.ladoDe === "function") return ctx.ladoDe(a);
  } catch (e) {}
  if (ctx.__sim && ctx.__sim.ladoDeActor && ctx.__sim.ladoDeActor.get) {
    return ctx.__sim.ladoDeActor.get(a);
  }
  return null;
}

function mismoBando(ctx, a, b) {
  var la, lb;
  if (!a || !b) return false;
  la = ladoDeActor(ctx, a);
  lb = ladoDeActor(ctx, b);
  if (la != null && lb != null) return la === lb;
  return a === b;
}

function enCampoMagica(ctx, self, rival) {
  var arena = arenaDe(ctx), i, a, nosotros = [], ellos = [];
  if (arena) {
    for (i = 0; i < arena.length; i++) {
      a = arena[i];
      if (!enCampo(a)) continue;
      if (mismoBando(ctx, a, self)) nosotros.push(a);
      else ellos.push(a);
    }
  }
  if (!nosotros.length) nosotros = vivos([self]);
  if (!ellos.length && rival) ellos = vivos([rival]);
  return { nosotros: nosotros, ellos: ellos };
}

// Optional ctx: Gravity looks at the map (never in the nest).
function puntaje(cual, mons, rival, ctx) {
  // Weather Ball and Terrain Pulse count with the type they would have (field-moves.js)
  var propios = contar(mons, function (m) { return changesWith(m, cual); });
  var fuego = contar(mons, function (m) { return m.poder > 0 && typeUnder(m, cual) === "fire"; });
  var agua = contar(mons, function (m) { return m.poder > 0 && typeUnder(m, cual) === "water"; });
  var cura = contar(mons, function (m) { return CURAS[m.id]; });
  var solar = contar(mons, function (m) { return m.id === "solar-beam"; });
  var rayo = contar(mons, function (m) { return MOV_RAYO[m.id]; });
  var hielo = contar(mons, function (m) { return MOV_HIELO[m.id]; });
  var esHielo = mons.some(function (m) { return tieneTipo(m, "ice"); });
  var esRoca = mons.some(function (m) { return tieneTipo(m, "rock"); });
  var fisicos, especiales, def, sdef, tierra, ellos, nosotros;
  if (cual === "sol") return fuego + cura * 2 + solar - agua;
  if (cual === "lluvia") return agua + rayo * 2 - fuego - solar;
  if (cual === "nieve") return (esHielo ? 2 : 0) + hielo * 2 + propios - (esHielo || hielo ? 0 : cura);
  if (cual === "electrico") return contar(mons, function (m) { return m.poder > 0 && typeUnder(m, cual) === "electric"; });
  if (cual === "templado") return contar(mons, function (m) { return m.poder > 0 && typeUnder(m, cual) === "grass"; });
  if (cual === "psiquico") return contar(mons, function (m) { return m.poder > 0 && typeUnder(m, cual) === "psychic"; });
  // Trick Room: caster vs rival (if there are several, the main one).
  if (cual === "raro") {
    var rp = rivalPrincipal(rival);
    if (!rp || !rp.stats || !mons.length) return 0;
    return velDe(mons[0]) < velDe(rp) ? 2 : 0;
  }
  // Wonder Room: Def ↔ Sp. Def. With several rivals, the best matchup after the swap.
  if (cual === "extrana") {
    ellos = listaRivales(rival);
    if (!ellos.length) return 0;
    fisicos = contar(mons, function (m) { return m.poder > 0 && m.clase === "fisico"; });
    especiales = contar(mons, function (m) { return m.poder > 0 && m.clase === "especial"; });
    var mejorEx = 0, ex;
    for (ex = 0; ex < ellos.length; ex++) {
      if (!ellos[ex] || !ellos[ex].stats) continue;
      def = ellos[ex].stats.defensa || 0;
      sdef = ellos[ex].stats.defensaEspecial || 0;
      if (fisicos > especiales && def > sdef) mejorEx = Math.max(mejorEx, 2);
      else if (especiales > fisicos && sdef > def) mejorEx = Math.max(mejorEx, 2);
      else if (fisicos && def > sdef + 15) mejorEx = Math.max(mejorEx, 1);
      else if (especiales && sdef > def + 15) mejorEx = Math.max(mejorEx, 1);
    }
    return mejorEx;
  }
  // Magic Room: only if cancelling what the rival still contributes outweighs what we lose.
  // Field (singles/doubles): `mons` = our side in play; `rival` = a mon or a list of rivals.
  if (cual === "magica") {
    ellos = sumaAnulablesMagica(listaRivales(rival));
    if (ellos <= 0) return 0;
    nosotros = sumaPropiosMagica(mons);
    if (ellos <= nosotros) return 0;
    return nosotros <= 0 ? 2 : 1;
  }
  // Gravity: never in the nest. Looks at all rivals (doubles); r=0 if it contributes nothing or hurts.
  if (cual === "gravedad") {
    var tierraRival, aliadoVulnerable, r, vuelaAlg;
    if (esNidoDeAbismo(mapaDe(ctx))) return 0;
    ellos = listaRivales(rival);
    tierra = contar(mons, function (m) { return m.poder > 0 && m.tipo === "ground"; });
    vuelaAlg = algunoVuela(ellos);
    if (vuelaAlg && tierra) r = 2;
    else if (vuelaAlg) r = 1;
    else if (tierra) r = 1;
    else r = 0;
    tierraRival = contar(ellos, function (m) { return m && m.poder > 0 && m.tipo === "ground"; });
    if (tierraRival > 0) {
      aliadoVulnerable = (mons || []).some(function (m) {
        return m && rivalVuela(m);
      });
      if (aliadoVulnerable) r -= 2;
    }
    return r > 0 ? r : 0;
  }
  if (cual === "niebla") return 1 + propios;
  if (cual === "arena") {
    if (!mons.length) return 0;
    var sufre = mons.some(function (m) { return !inmuneArena(m); });
    var rivArena = listaRivales(rival);
    var rivalSufre = !rivArena.length || rivArena.some(function (m) { return !inmuneArena(m); });
    var todosASalvo = mons.every(inmuneArena);
    if (sufre && !esRoca) return propios + (rivalSufre ? 0 : -1);
    if ((todosASalvo && (esRoca || rivalSufre)) || (esRoca && rivalSufre)) return 2 + propios;
    return propios;
  }
  return 0;
}

function idsActivos(ctx) {
  var out = [];
  var c = idDe(ctx, "clima");
  var t = idDe(ctx, "terreno");
  var s = idDe(ctx, "sala");
  if (c) out.push(c);
  if (t) out.push(t);
  if (s) out.push(s);
  return out;
}

function conviene(id, args) {
  if (!args || !args.self) return false;
  var ctx = args.ctx;
  var self = args.self;
  var rival = args.player;
  var lado = aliados(ctx, self);
  var i, puesto, ellos, mioPuesto, ellosPuesto;
  // Gravity in the nest: never (even if the score failed)
  if (id === "gravity" && esNidoDeAbismo(mapaDe(ctx))) return false;
  if (id === "defog") {
    var activos = idsActivos(ctx);
    var valorQuitar = 0, campoDef, ellosLado;
    if (!activos.length) return false;
    campoDef = enCampoMagica(ctx, self, rival);
    ellosLado = campoDef.ellos.length ? campoDef.ellos : (rival ? [rival] : []);
    // Clear erases weather + terrain + room: balance of the whole set.
    // Arena: the score already checks whether it hurts us/the rival; no automatic urgency.
    for (i = 0; i < activos.length; i++) {
      puesto = activos[i];
      mioPuesto = puntaje(puesto, campoDef.nosotros.length ? campoDef.nosotros : lado, rival, ctx);
      ellosPuesto = ellosLado.length ? puntaje(puesto, ellosLado, self, ctx) : 0;
      if (mioPuesto > 0) valorQuitar -= mioPuesto;
      if (ellosPuesto > 0) valorQuitar += ellosPuesto;
      if (mioPuesto < 0) valorQuitar += -mioPuesto;
      if (puesto === "gravedad" && esNidoDeAbismo(mapaDe(ctx))) valorQuitar += 5;
    }
    return valorQuitar > 0;
  }
  var cual = POR_CLIMA[id];
  if (!cual) return false;
  // That mark is already in its slot → do not repeat it
  if (idDe(ctx, categoriaDe(cual)) === cual) return false;
  // Rooms: same field (allies/rivals in play) when scoring and when comparing against each other.
  var campoSala = campoParaSala(cual, ctx, self, rival, lado);
  var paraPuntaje = campoSala.nosotros;
  var rivalPara = campoSala.ellos;
  var mio = puntaje(cual, paraPuntaje, rivalPara, ctx);
  if (!(mio > 0)) return false;
  var moves = self.moves || [];
  var cat = categoriaDe(cual);
  for (i = 0; i < moves.length; i++) {
    var otro = POR_CLIMA[moves[i].id];
    var campoOtro, puntOtro;
    if (!otro || otro === cual) continue;
    // Only compare against others of the same category (weather vs weather, room vs room, etc.)
    if (categoriaDe(otro) !== cat) continue;
    if (idDe(ctx, cat) === otro) continue;
    campoOtro = campoParaSala(otro, ctx, self, rival, lado);
    puntOtro = puntaje(otro, campoOtro.nosotros, campoOtro.ellos, ctx);
    // Do not discard a useful room in favor of one the AI itself would not want (score ≤ 0).
    if (puntOtro > mio) return false;
  }
  return true;
}

// Banner for each weather (the same as its attack's), in its type's color: Water, Fire,
// Ice, Rock, Fairy and Electric (the --t-* ones in the CSS)
// Colors = --t-* from the CSS (Grass / Psychic like the other weathers)
// Banner texts: src/languages, section "fields" ("empieza"); here, only the color
function textoCampo(cual) {
  return window.PR_IDIOMA.t("fields." + cual + ".empieza") || "";
}
var CARTEL = {
  lluvia: 6852848,
  sol: 15761456,
  nieve: 10016984,
  arena: 12099640,
  // Colors = --t-electric / --t-grass / --t-psychic / --t-fairy
  electrico: 16306224,
  templado: 7913552,
  psiquico: 16275600,
  niebla: 15636908,
  // Rooms / gravity (psychic color). Same banner whether set by an attack, Max or a passive.
  raro: 16275600,
  extrana: 16275600,
  magica: 16275600,
  gravedad: 16275600
};


function cartel(ctx, actor, texto, color) {
  try {
    var p = actor.bodyScreenPoint || actor.feetScreenPoint || { x: 0, y: 0 };
    var s = actor.depthScale || 1;
    ctx.fx.floatingText({ ...p, y: p.y - 28 * s }, texto, color, s * 0.9);
  } catch (e) {}
}

// Passives that set the weather on entry (Drizzle, Drought, Snow Warning): the same mark as the
// attack, 60 s. They are called by pasivas-combate.js (window.__PR_CLIMA). The one that comes out first enters
// while the fight is being set up, when nothing can be drawn yet: it stays pending and is set
// on the first tick of the battle.
function porPasiva(ctx, actor, cual) {
  // In the graveyard too: the fog protects; the drawing and the view are the same as the arena's
  if (!ctx || !CARTEL[cual] || !actor) return false;
  ctx.climaPendiente = { cual: cual, actor: actor };
  return true;
}

function prenderPendiente(ctx) {
  var p = ctx.climaPendiente;
  ctx.climaPendiente = null;
  if (!p.actor.isAlive || p.actor.isRetired) return;
  poner(ctx, p.cual, p.actor);
  cartel(ctx, p.actor, textoCampo(p.cual), CARTEL[p.cual]);
}

// Passive banners (Imposter, Trace…): like the weather, shown on the first tick, in
// case the Pokémon entered while the fight was being set up
function cartelPendiente(ctx, actor, texto, color) {
  if (!ctx || !actor || !texto) return;
  (ctx.cartelesPendientes || (ctx.cartelesPendientes = [])).push({ actor: actor, texto: texto, color: color });
}

function mostrarCarteles(ctx) {
  var lista = ctx.cartelesPendientes;
  ctx.cartelesPendientes = null;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].actor.isAlive) cartel(ctx, lista[i].actor, lista[i].texto, lista[i].color);
  }
}

// Floating weather notice (same text/color as the attack). Dynamax uses it when setting Max weather.
function avisarClima(ctx, actor, id) {
  if (!ctx || !actor || !CARTEL[id]) return;
  cartel(ctx, actor, textoCampo(id), CARTEL[id]);
}

if (typeof window !== "undefined") window.__PR_CLIMA = {
  porPasiva: porPasiva, cartel: cartelPendiente, poner: poner, quitar: quitar,
  avisarClima: avisarClima,
  actual: actual, actualTerreno: actualTerreno, actualSala: actualSala,
  marcas: marcas, hay: hay,
  efectivo: efectivo, dePasiva: dePasiva, mapaDe: mapaDe,
  enSuelo: enSuelo, spikesReach: spikesReach, pisa: pisa, flota: flota, bajoTierra: bajoTierra, sinViento: sinViento, resbala: resbala, estadoParaGolpe: estadoParaGolpe,
  goteo: goteo, goteoCada: function () { return GOTEO_CADA; },
  factorVelocidad: factorVelocidad,
  bloqueaEsquivaYSalto: bloqueaEsquivaYSalto, bloqueaMovimiento: bloqueaMovimiento, sinSalto: sinSalto, sinEsquiva: sinEsquiva, atraviesaMuros: atraviesaMuros, cruzaBordes: cruzaBordes, cruzar: cruzar, avisoGravedad: avisoGravedad,
  ignoraObjetos: ignoraObjetos,
  empujeArena: empujeArena, sinEmpujeArena: sinEmpujeArena,
  factorDano: factorDano,
  efectosAnulablesMagica: efectosAnulablesMagica,
  // Current battle (set by tick); useful for tests / tools
  ctx: function () { return ultimoCtx; },
  tick: tick
};

// The banner is the field's ("empieza"); without a field (Defog), opts.texto is its key in the language files
export function ataque(id, cual, color, opts) {
  opts = opts || {};
  var texto = function () { return cual ? textoCampo(cual) : window.PR_IDIOMA.t(opts.texto) || ""; };
  function cast(ctx, caster) {
    if (!caster.isAlive || caster.isRetired) return false;
    if (cual) poner(ctx, cual, caster);
    else quitar(ctx);
    try {
      var p = caster.bodyScreenPoint || caster.feetScreenPoint || { x: 0, y: 0 };
      var s = caster.depthScale || 1;
      var msg = texto();
      ctx.fx.floatingText({ ...p, y: p.y - 28 * s }, msg, color, s * 0.9);
    } catch (e) {}
    try { caster.playOnce && caster.playOnce("Charge", "Pose", "Attack"); } catch (e) {}
    return true;
  }
  return {
    id: id,
    cast: cast,
    bot: {
      wants: function (_move, args) { return conviene(id, args); },
      soloApoyo: true
    }
  };
}

// Grass Knot draws a patch of this grass (attacks/grass-knot.js)
export { HIERBA as grassyFieldLook, dibujarPlanta as drawGrassPlant };
