import {
  i as e
} from "/js/game/language.js";
import {
  Bi as t,
  n,
  o as r
} from "/js/rules/regions.js";
import {
  b as i,
  f as a
} from "/js/game/catalog.js";
var o = .4;

function s(e, t = o) {
  let r = Object.values(e).filter(e => e.dex === void 0 || n(e.dex, `kanto`) && e.dex !== 1e3),
    i = new Map;
  for (let e of r)
    for (let t of new Set(e.movimientosArena ?? [])) i.set(t, (i.get(t) ?? 0) + 1);
  return new Set([...i].filter(([, e]) => e >= t * r.length).map(([e]) => e))
}

function c(e) {
  return e.arquetipo === `melee` || e.arquetipo === `bruiser` ? `cerca` : e.arquetipo === `rango` || e.arquetipo === `controlador` ? `lejos` : l(e.stats) === `fisico` ? `cerca` : `lejos`
}

function l(e) {
  return e.ataque > e.ataqueEspecial ? `fisico` : `especial`
}
var u = [`control`, `zona`, `sosten`, `potenciador`, `peel`],
  d = [`control`, `peel`, `sosten`],
  f = {
    melee: [`potenciador`, `peel`, `control`, `sosten`, `zona`],
    bruiser: [`control`, `peel`, `potenciador`, `sosten`, `zona`],
    rango: [`control`, `sosten`, `zona`, `potenciador`, `peel`],
    controlador: [`control`, `zona`, `sosten`, `peel`, `potenciador`],
    tanque: [`sosten`, `control`, `peel`, `zona`, `potenciador`],
    speedster: [`potenciador`, `control`, `peel`, `sosten`, `zona`]
  },
  p = new Set([`melee`, `tanque`]),
  m = 110,
  h = 3,
  g = .6,
  _ = .6,
  v = .85,
  y = 1.1,
  b = .6,
  x = .6,
  S = .5,
  C = .5,
  w = [`proyectil`, `rayo`, `area`],
  T = {
    normal: `Normal`,
    fire: `Fuego`,
    water: `Agua`,
    electric: `Eléctrico`,
    grass: `Planta`,
    ice: `Hielo`,
    fighting: `Lucha`,
    poison: `Veneno`,
    ground: `Tierra`,
    flying: `Volador`,
    psychic: `Psíquico`,
    bug: `Bicho`,
    rock: `Roca`,
    ghost: `Fantasma`,
    dragon: `Dragón`,
    dark: `Siniestro`,
    steel: `Acero`,
    fairy: `Hada`
  },
  E = e => T[e] ?? e,
  D = {
    sosten: `sostén`
  },
  O = e => e ? D[e] ?? e : `utilidad`,
  k = class {
    aprende;
    elegidos = [];
    estilo;
    clase;
    especie;
    tablas;
    constructor(e, t) {
      this.especie = e, this.tablas = t, this.aprende = [...new Set(e.movimientosArena ?? [])].filter(e => Object.hasOwn(i, e) && Object.hasOwn(t.fichas, e)), this.estilo = c(e), this.clase = l(e.stats)
    }
    poder(e) {
      return this.tablas.fichas[e]?.poder ?? 0
    }
    tipo(e) {
      return this.tablas.fichas[e]?.tipo ?? ``
    }
    esPropio(e) {
      return this.especie.tipos.includes(this.tipo(e))
    }
    esUniversal(e) {
      return this.tablas.universales.has(e)
    }
    yaTieneUniversalPropio() {
      return this.elegidos.some(e => this.esPropio(e.id) && this.esUniversal(e.id) && this.poder(e.id) > 0)
    }
    cuentaComoPropio(e) {
      return this.esPropio(e) && !(this.esUniversal(e) && this.poder(e) > 0 && this.yaTieneUniversalPropio())
    }
    nivel(e) {
      return (this.cuentaComoPropio(e) ? 0 : 2) + +!!this.esUniversal(e)
    }
    potenciaLaOtraClase(e) {
      let t = (i[e]?.subir ?? []).map(e => e.stat),
        n = this.clase === `fisico` ? `ataque` : `ataqueEspecial`,
        r = this.clase === `fisico` ? `ataqueEspecial` : `ataque`;
      return t.includes(r) && !t.includes(n)
    }
    esCargaLarga(e) {
      let t = i[e]?.familia;
      return t === `hiperrayo` || t === `solar`
    }
    rinde(e) {
      let t = i[e],
        n = t ? a(t) : h;
      return this.poder(e) * (h / n) ** g * (this.esCargaLarga(e) ? _ : 1)
    }
    esMovilidad(e, t) {
      return r(e).includes(t)
    }
    libres() {
      return this.aprende.filter(e => !this.elegidos.some(t => t.id === e))
    }
    elegir(e, t, n) {
      this.elegidos.push({
        id: e,
        hueco: t,
        porque: n
      })
    }
    de(e) {
      return this.esPropio(e) && !this.cuentaComoPropio(e) ? `universal de su tipo (ya lleva uno): no tiene otro` : this.esPropio(e) ? this.esUniversal(e) ? `de su tipo (universal)` : `de su tipo` : this.esUniversal(e) ? `universal: no tiene uno propio` : `de otro tipo (${E(this.tipo(e))})`
    }
  },
  A = (e, t) => [...e].sort((e, n) => {
    let r = t(e),
      i = t(n);
    for (let e = 0; e < r.length; e++)
      if ((r[e] ?? 0) !== (i[e] ?? 0)) return (r[e] ?? 0) - (i[e] ?? 0);
    return 0
  });

function j(e) {
  let t = e.libres().filter(t => e.poder(t) > 0),
    n = t => {
      let n = r(t),
        i = w.some(e => n.includes(e)),
        a = e.estilo === `lejos` ? i : !i,
        o = n.includes(`carga`) || n.includes(`escape`);
      return e.rinde(t) * (o ? v : 1) * (a ? y : 1) * (e.esUniversal(t) ? b : 1)
    },
    [i] = A(t, t => [+!e.esPropio(t), +!!e.esCargaLarga(t), e.tablas.fichas[t]?.clase === e.clase ? 0 : 1, -n(t)]);
  if (!i) return;
  let a = e.clase === `fisico` ? `físico (Ataque)` : `especial (At. Esp.)`,
    o = e.tablas.fichas[i]?.clase === e.clase,
    s = e.esPropio(i) ? o ? `STAB ${a} que más rinde` : `STAB de la otra clase: no tiene STAB ${a}` : `sin STAB con daño: el mejor ${o?a:`que tiene`}`,
    c = e.esMovilidad(i, M(e));
  e.elegir(i, `principal`, c ? `${s}; también es su movilidad` : s)
}
var M = e => e.estilo === `cerca` ? `carga` : `escape`,
  N = {
    carga: `gap closer`,
    escape: `escape`
  };

function P(e) {
  let t = M(e),
    n = t === `carga` ? `escape` : `carga`;
  if (e.elegidos.some(n => e.esMovilidad(n.id, t))) return;
  let r = r => e.esMovilidad(r, t) || e.esMovilidad(r, n) && (t === `carga` || e.esPropio(r)),
    i = n => +(t === `carga` && e.poder(n) > 0 && e.tablas.fichas[n]?.clase !== e.clase),
    [a] = A(e.libres().filter(r), n => [+!e.esMovilidad(n, t), e.nivel(n), i(n), -e.poder(n)]);
  if (!a) return;
  let o = e.esMovilidad(a, t) ? N[t] : `${N[n]} (no tiene ${N[t]})`;
  e.elegir(a, `movilidad`, `${o} ${e.de(a)}; pelea ${e.estilo}`)
}

function F(e, t = `utilidad`) {
  let n = f[e.especie.arquetipo],
    i = t => e.poder(t) >= m || e.esCargaLarga(t) || e.esMovilidad(t, `carga`) ? [] : r(t).filter(n => (e.poder(t) === 0 ? u : d).includes(n)),
    a = e => {
      let t = i(e),
        r = n.findIndex(e => t.includes(e));
      return r < 0 ? n.length : r
    },
    o = t => p.has(e.especie.arquetipo) && a(t) === 0 && e.nivel(t) < 3 ? 0 : 1,
    [s] = A(e.libres().filter(t => i(t).length > 0 && !e.potenciaLaOtraClase(t)), t => [o(t), e.nivel(t), a(t), +(e.poder(t) > 0)]);
  s && e.elegir(s, t, `${t===`extra`?`segunda utilidad: `:``}${O(n[a(s)])} ${e.de(s)}; el ${e.especie.arquetipo} busca primero ${O(n[0])}`)
}

function I(e, n = `libre`) {
  let r = e.tablas.efectividad,
    i = Object.keys(r).filter(n => t(r, n, e.especie.tipos) >= 2),
    a = new Set(e.elegidos.filter(t => e.poder(t.id) > 0).map(t => e.tipo(t.id))),
    o = n => i.filter(i => t(r, e.tipo(n), [i]) >= 2),
    s = t => e.rinde(t) * (e.tablas.fichas[t]?.clase === e.clase ? 1 : x) * (a.has(e.tipo(t)) ? S : 1) * (1 + C * o(t).length),
    [c] = A(e.libres().filter(t => e.poder(t) > 0), t => [+!!e.esUniversal(t), o(t).length > 0 ? 0 : 1, -s(t)]);
  if (!c) return;
  let l = o(c).map(E),
    u = l.length > 0 ? `cobertura: ${E(e.tipo(c))} pega ×2 a ${l.join(`, `)}, que le pegan ×2` : `${E(e.tipo(c))}, el que más rinde: no tiene cobertura contra lo que le pega`,
    d = `${n===`extra`?`otro daño: `:``}${u}`;
  e.elegir(c, n, e.esUniversal(c) ? `${d}; universal: no tiene uno propio` : d)
}
var L = new Set([`controlador`, `tanque`]);

function R(e, t) {
  let n = L.has(e.especie.arquetipo) ? [F, I] : [I, F];
  for (let t of n) e.elegidos.length < 4 && t(e, `extra`);
  for (let t of A(e.libres(), t => [+!!e.esUniversal(t), e.poder(t) > 0 ? 0 : 1, -e.poder(t)])) {
    if (e.elegidos.length >= 4) return;
    e.elegir(t, `extra`, `le sobra de lo que aprende (${e.poder(t)>0?`daño`:`apoyo`}): no tenía de otro hueco`)
  }
  for (let n of t) {
    if (e.elegidos.length >= 4) return;
    e.elegidos.some(e => e.id === n) || e.elegir(n, `relleno`, `relleno: aprende menos de cuatro de la arena`)
  }
}

function z(e, t, n = []) {
  let r = new k(e, t);
  for (let e of [j, P, F, I]) r.elegidos.length < 4 && e(r);
  return R(r, n), r.elegidos.slice(0, 4)
}

function B(e, n, i) {
  let a = new k(e, n),
    o = r(i),
    s = [];
  if (a.poder(i) > 0) {
    let r = n.efectividad,
      o = Object.keys(r).filter(n => t(r, n, e.tipos) >= 2 && t(r, a.tipo(i), [n]) >= 2),
      c = n.fichas[i]?.clase === a.clase ? `` : ` (de la otra clase)`;
    a.esPropio(i) ? s.push(`STAB${c}`) : s.push(o.length > 0 ? `cobertura ${E(a.tipo(i))} vs ${o.map(E).join(`, `)}${c}` : `daño ${E(a.tipo(i))}${c}`)
  }
  o.includes(`carga`) && s.push(`gap closer`), o.includes(`escape`) && s.push(`escape`);
  let c = o.filter(e => (a.poder(i) === 0 ? u : d).includes(e));
  return c.length > 0 && s.push(c.map(O).join(`/`)), a.esUniversal(i) && s.push(`universal`), a.aprende.includes(i) || s.push(`no lo aprende`), s.join(`, `)
}
var V = {
  missingno: `MissingNo.`,
  "double-edge": `Double-Edge`,
  "self-destruct": `Self-Destruct`,
  "soft-boiled": `Soft-Boiled`,
  "roar-of-time": `Roar of Time`,
  "u-turn": `U-turn`,
  "will-o-wisp": `Will-O-Wisp`,
  "x-scissor": `X-Scissor`,
  "mud-slap": `Mud-Slap`,
  "nidoran-f": `Nidoran♀`,
  "nidoran-m": `Nidoran♂`,
  "mr-mime": `Mr. Mime`,
  farfetchd: `Farfetch’d`,
  "ho-oh": `Ho-Oh`,
  "porygon-z": `Porygon-Z`,
  "mime-jr": `Mime Jr.`,
  "rattata-alola": `Rattata (Alola)`,
  "raticate-alola": `Raticate (Alola)`,
  "raichu-alola": `Raichu (Alola)`,
  "sandshrew-alola": `Sandshrew (Alola)`,
  "sandslash-alola": `Sandslash (Alola)`,
  "vulpix-alola": `Vulpix (Alola)`,
  "ninetales-alola": `Ninetales (Alola)`,
  "diglett-alola": `Diglett (Alola)`,
  "dugtrio-alola": `Dugtrio (Alola)`,
  "meowth-alola": `Meowth (Alola)`,
  "persian-alola": `Persian (Alola)`,
  "geodude-alola": `Geodude (Alola)`,
  "graveler-alola": `Graveler (Alola)`,
  "golem-alola": `Golem (Alola)`,
  "grimer-alola": `Grimer (Alola)`,
  "muk-alola": `Muk (Alola)`,
  "exeggutor-alola": `Exeggutor (Alola)`,
  "marowak-alola": `Marowak (Alola)`,
  "meowth-galar": `Meowth (Galar)`,
  "ponyta-galar": `Ponyta (Galar)`,
  "rapidash-galar": `Rapidash (Galar)`,
  "slowpoke-galar": `Slowpoke (Galar)`,
  "slowbro-galar": `Slowbro (Galar)`,
  "farfetchd-galar": `Farfetch’d (Galar)`,
  "weezing-galar": `Weezing (Galar)`,
  "mr-mime-galar": `Mr. Mime (Galar)`,
  "articuno-galar": `Articuno (Galar)`,
  "zapdos-galar": `Zapdos (Galar)`,
  "moltres-galar": `Moltres (Galar)`,
  "growlithe-hisui": `Growlithe (Hisui)`,
  "arcanine-hisui": `Arcanine (Hisui)`,
  "voltorb-hisui": `Voltorb (Hisui)`,
  "electrode-hisui": `Electrode (Hisui)`,
  "tauros-paldea-combat": `Tauros (Paldea)`,
  "tauros-paldea-blaze": `Tauros (Paldea)`,
  "tauros-paldea-aqua": `Tauros (Paldea)`,
  "venusaur-mega": `Mega Venusaur`,
  "charizard-mega-x": `Mega Charizard X`,
  "charizard-mega-y": `Mega Charizard Y`,
  "blastoise-mega": `Mega Blastoise`,
  "beedrill-mega": `Mega Beedrill`,
  "pidgeot-mega": `Mega Pidgeot`,
  "alakazam-mega": `Mega Alakazam`,
  "slowbro-mega": `Mega Slowbro`,
  "gengar-mega": `Mega Gengar`,
  "kangaskhan-mega": `Mega Kangaskhan`,
  "pinsir-mega": `Mega Pinsir`,
  "gyarados-mega": `Mega Gyarados`,
  "aerodactyl-mega": `Mega Aerodactyl`,
  "mewtwo-mega-x": `Mega Mewtwo X`,
  "mewtwo-mega-y": `Mega Mewtwo Y`,
  "steelix-mega": `Mega Steelix`,
  "scizor-mega": `Mega Scizor`,
  "raichu-mega-x": `Mega Raichu X`,
  "raichu-mega-y": `Mega Raichu Y`,
  "clefable-mega": `Mega Clefable`,
  "victreebel-mega": `Mega Victreebel`,
  "starmie-mega": `Mega Starmie`,
  "dragonite-mega": `Mega Dragonite`,
  "sirfetchd": `Sirfetch’d`,
  "mr-rime": `Mr. Rime`,
  // Mist attack (mist): in the game it is called Misty Terrain (Nov 20)
  "mist": `Misty Terrain`,
  // Fairy Wind (fairy-wind): in the game it is called Disarming Voice (Nov 20)
  "fairy-wind": `Disarming Voice`,
  "alluring-voice": `Alluring Voice`,
  "scale-shot": `Scale Shot`,
  "gyro-ball": `Gyro Ball`,
  "smart-strike": `Smart Strike`,
  "shadow-claw": `Shadow Claw`,
  "last-resort": `Last Resort`,
  "giga-impact": `Giga Impact`,
  "electro-ball": `Electro Ball`,
  "scorching-sands": `Scorching Sands`,
  "high-horsepower": `High Horsepower`,
  "toxic-spikes": `Toxic Spikes`,
  "venoshock": `Venoshock`,
  "slowking-galar": `Slowking (Galar)`
};

function sinReg(e) {
  return String(e).replace(/ \((?:Alola|Galar|Hisui|Paldea)\)/g, "")
}

function H(e) {
  return sinReg(V[e] ?? e.split(`-`).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(` `))
}

function U(t, n) {
  return e() === `en` ? H(t) : sinReg(n ?? H(t))
}

function W(t, n) {
  return e() === `en` ? H(t) : sinReg(n ?? H(t))
}

function regionDe(e) {
  if (e === `perrserker` || e === `sirfetchd` || e === `mr-rime`) return `galar`;
  if (e === `kleavor`) return `hisui`;
  if (e === `wiglett` || e === `wugtrio` || e === `toedscool` || e === `toedscruel`) return `paldea`;
  let t = String(e || ``).split(`-`);
  return t.includes(`alola`) ? `alola` : t.includes(`galar`) ? `galar` : t.includes(`hisui`) ? `hisui` : t.includes(`paldea`) ? `paldea` : ``
}
var G = {
  1: `Sitrus Berry`,
  2: `Lum Berry`,
  3: `Liechi Berry`,
  21: `Oran Berry`,
  22: `Ganlon Berry`,
  23: `Salac Berry`,
  24: `Chilan Berry`,
  4: `Occa Berry`,
  5: `Passho Berry`,
  6: `Wacan Berry`,
  7: `Rindo Berry`,
  8: `Yache Berry`,
  9: `Chople Berry`,
  10: `Kebia Berry`,
  11: `Shuca Berry`,
  12: `Coba Berry`,
  13: `Payapa Berry`,
  14: `Tanga Berry`,
  15: `Charti Berry`,
  16: `Kasib Berry`,
  17: `Haban Berry`,
  18: `Colbur Berry`,
  19: `Babiri Berry`,
  20: `Roseli Berry`,
  40: `Eviolite`,
  41: `Muscle Band`,
  42: `Wise Glasses`,
  43: `Leftovers`,
  44: `Rocky Helmet`,
  45: `Focus Sash`,
  46: `Expert Belt`,
  47: `Life Orb`,
  50: `Silk Scarf`,
  51: `Charcoal`,
  52: `Mystic Water`,
  53: `Magnet`,
  54: `Miracle Seed`,
  55: `Never-Melt Ice`,
  56: `Black Belt`,
  57: `Poison Barb`,
  58: `Soft Sand`,
  59: `Sharp Beak`,
  60: `Twisted Spoon`,
  61: `Silver Powder`,
  62: `Hard Stone`,
  63: `Spell Tag`,
  64: `Dragon Fang`,
  65: `Black Glasses`,
  66: `Metal Coat`,
  67: `Fairy Feather`,
  80: `Fire Stone`,
  81: `Water Stone`,
  82: `Thunder Stone`,
  83: `Leaf Stone`,
  84: `Moon Stone`,
  85: `Link Cable`,
  86: `Sun Stone`,
  87: `Dawn Stone`,
  88: `Ice Stone`,
  89: `King's Rock`,
  90: `Metal Coat`,
  91: `Dragon Scale`,
  92: `Upgrade`,
  93: `Soothe Bell`,
  94: `Protector`,
  95: `Electirizer`,
  96: `Magmarizer`,
  97: `Dubious Disc`,
  98: `Black Augurite`,
  99: `Potion`,
  100: `Super Potion`,
  101: `Hyper Potion`,
  102: `Max Potion`,
  103: `Venusaurite`,
  104: `Charizardite X`,
  105: `Charizardite Y`,
  106: `Blastoisinite`,
  107: `Beedrillite`,
  108: `Pidgeotite`,
  109: `Alakazite`,
  110: `Slowbronite`,
  111: `Gengarite`,
  112: `Kangaskhanite`,
  113: `Pinsirite`,
  114: `Gyaradosite`,
  115: `Aerodactylite`,
  116: `Mewtwonite X`,
  117: `Mewtwonite Y`,
  126: `Steelixite`,
  127: `Scizorite`,
  128: `Raichunite X`,
  129: `Raichunite Y`,
  130: `Clefablite`,
  131: `Victreebelite`,
  132: `Starminite`,
  133: `Dragoninite`,
  134: `Dynamax Band`,
  135: `Astral Tera Shard`,
  136: `Tera Orb`,
  25: `Jaboca Berry`,
  26: `Rowap Berry`,
  48: `King's Rock`,
  49: `Scope Lens`,
  68: `Shell Bell`,
  69: `Wide Lens`,
  70: `Heavy-Duty Boots`,
  71: `Choice Scarf`,
  72: `Choice Band`,
  73: `Choice Specs`,
  118: `Thick Club`,
  119: `Light Ball`,
  120: `Leek`,
  121: `Lucky Punch`,
  122: `Quick Powder`,
  123: `Metal Powder`,
  187: `Weakness Policy`,
  188: `Blunder Policy`,
  137: `Normalium Z`,
  138: `Firium Z`,
  139: `Waterium Z`,
  140: `Grassium Z`,
  141: `Electrium Z`,
  142: `Icium Z`,
  143: `Fightinium Z`,
  144: `Poisonium Z`,
  145: `Groundium Z`,
  146: `Flyinium Z`,
  147: `Psychium Z`,
  148: `Buginium Z`,
  149: `Rockium Z`,
  150: `Ghostium Z`,
  151: `Dragonium Z`,
  152: `Darkinium Z`,
  153: `Steelium Z`,
  154: `Fairium Z`,
  155: `Pikanium Z`,
  156: `Pikashunium Z`,
  157: `Aloraichium Z`,
  158: `Mewnium Z`,
  159: `Eevium Z`,
  160: `Snorlium Z`,
  161: `Mental Herb`,
  162: `White Herb`,
  163: `Power Herb`,
  164: `Mirror Herb`,
  165: `Electric Seed`,
  166: `Grassy Seed`,
  167: `Misty Seed`,
  168: `Psychic Seed`,
  169: `Normal Gem`,
  170: `Fire Gem`,
  171: `Water Gem`,
  172: `Electric Gem`,
  173: `Grass Gem`,
  174: `Ice Gem`,
  175: `Fighting Gem`,
  176: `Poison Gem`,
  177: `Ground Gem`,
  178: `Flying Gem`,
  179: `Psychic Gem`,
  180: `Bug Gem`,
  181: `Rock Gem`,
  182: `Ghost Gem`,
  183: `Dragon Gem`,
  184: `Dark Gem`,
  185: `Steel Gem`,
  186: `Fairy Gem`
};

function K(t) {
  return e() === `en` ? G[t.id] ?? t.nombre : t.nombre
}

function q(t) {
  return e() === `en` ? H(t) : T[t] ?? t
}
export {
  z as a, q as i, U as n, B as o, K as r, regionDe as g, s, W as t
};
