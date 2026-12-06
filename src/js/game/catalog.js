import {
  a as e,
  c as t,
  uo as n
} from "/js/rules/regions.js";
var r = {
  escala: .4,
  cooldown: 1.2
};

function i() {
  return r
}

function a(e, t = r) {
  // REDUCE DAMAGE (server/logic/game-rules.js)
  let k = t === r ? window.__PR_REGLAS_JUEGO?.escala?.() ?? t.escala : t.escala;
  return e > 0 ? Math.max(1, Math.round(e * k)) : 0
}
var o = Object.fromEntries(t.map(e => [e.id, e.rules])),
  s = {
    ditto: [`transform`, `tackle`],
    dragonite: [`outrage`, `extreme-speed`, `fly`, `scale-shot`],
    mewtwo: [`psystrike`, `shadow-ball`, `aura-sphere`, `barrier`],
    arcanine: [`flare-blitz`, `extreme-speed`, `crunch`, `flamethrower`],
    gyarados: [`waterfall`, `dragon-dance`, `earthquake`, `dragon-tail`],
    pinsir: [`x-scissor`, `brick-break`, `earthquake`, `aerial-ace`],
    poliwrath: [`waterfall`, `dive`, `circle-throw`, `superpower`],
    hitmonchan: [`mach-punch`, `fire-punch`, `ice-punch`, `sky-uppercut`],
    persian: [`pay-day`, `night-slash`, `u-turn`, `hyper-beam`],
    tauros: [`double-edge`, `earthquake`, `hyper-beam`, `thrash`],
    snorlax: [`body-slam`, `earthquake`, `hyper-beam`, `rest`],
    dodrio: [`drill-peck`, `tri-attack`, `hyper-beam`, `fly`],
    chansey: [`egg-bomb`, `soft-boiled`, `sing`, `tri-attack`],
    butterfree: [`psychic`, `air-slash`, `gust`, `quiver-dance`],
    articuno: [`blizzard`, `ice-beam`, `fly`, `mist`],
    starmie: [`surf`, `psychic`, `thunderbolt`, `recover`],
    porygon: [`tri-attack`, `thunderbolt`, `sharpen`, `recover`],
    pidgeot: [`fly`, `air-slash`, `sky-attack`, `roost`],
    zapdos: [`thunderbolt`, `drill-peck`, `thunder`, `roost`],
    vaporeon: [`surf`, `acid-armor`, `ice-beam`, `protect`],
    gengar: [`shadow-ball`, `phantom-force`, `lick`, `shadow-claw`],
    victreebel: [`power-whip`, `leaf-blade`, `sludge-bomb`, `sucker-punch`],
    lickitung: [`lick`, `body-slam`, `earthquake`, `hyper-beam`],
    scyther: [`x-scissor`, `aerial-ace`, `night-slash`, `swords-dance`],
    kabutops: [`waterfall`, `rock-slide`, `night-slash`, `swords-dance`],
    farfetchd: [`air-slash`, `fly`, `leaf-blade`, `swords-dance`],
    machamp: [`close-combat`, `double-edge`, `scary-face`, `stone-edge`],
    hitmonlee: [`high-jump-kick`, `rolling-kick`, `blaze-kick`, `earthquake`],
    alakazam: [`psychic`, `shadow-ball`, `teleport`, `calm-mind`],
    abra: [`psychic`, `teleport`, `shadow-ball`, `iron-tail`],
    kadabra: [`kinesis`, `psychic`, `psybeam`, `teleport`],
    clefable: [`moonblast`, `dazzling-gleam`, `meteor-mash`, `calm-mind`],
    rapidash: [`flare-blitz`, `flamethrower`, `iron-tail`, `flame-charge`],
    jolteon: [`thunderbolt`, `thunder`, `electro-ball`, `agility`],
    venusaur: [`leaf-storm`, `frenzy-plant`, `sleep-powder`, `leech-seed`],
    exeggutor: [`psychic`, `egg-bomb`, `sleep-powder`, `leaf-storm`],
    weezing: [`sludge-bomb`, `smokescreen`, `explosion`, `haze`],
    tentacruel: [`scald`, `barrier`, `sludge-bomb`, `reflect-type`],
    muk: [`sludge-bomb`, `poison-jab`, `acid-armor`, `toxic`],
    arbok: [`poison-jab`, `sludge-bomb`, `glare`, `toxic`],
    electrode: [`thunderbolt`, `sonic-boom`, `thunder-wave`, `explosion`],
    magneton: [`thunderbolt`, `thunder-wave`, `flash-cannon`, `gyro-ball`],
    ninetales: [`flamethrower`, `fire-blast`, `will-o-wisp`, `flame-charge`],
    haunter: [`shadow-ball`, `sludge-bomb`, `will-o-wisp`, `lick`],
    primeape: [`brick-break`, `thrash`, `earthquake`, `taunt`],
    onix: [`earthquake`, `rock-slide`, `rock-throw`, `rock-polish`],
    rhydon: [`earthquake`, `rock-slide`, `supercell-slam`, `dig`],
    voltorb: [`thunderbolt`, `sonic-boom`, `thunder-wave`, `self-destruct`],
    "voltorb-hisui": [`energy-ball`, `volt-switch`, `stun-spore`, `self-destruct`],
    cubone: [`bone-club`, `earthquake`, `dig`, `swords-dance`],
    marowak: [`bonemerang`, `earthquake`, `dig`, `swords-dance`],
    "marowak-alola": [`shadow-bone`, `bonemerang`, `flare-blitz`, `swords-dance`],
    meowth: [`pay-day`, `thief`, `night-slash`, `play-rough`],
    "meowth-alola": [`pay-day`, `thief`, `dark-pulse`, `nasty-plot`],
    "persian-alola": [`pay-day`, `dark-pulse`, `nasty-plot`, `taunt`],
    "meowth-galar": [`pay-day`, `iron-head`, `night-slash`, `swords-dance`],
    magikarp: [`splash`, `tackle`, `flail`, `bounce`],
    geodude: [`stone-edge`, `dig`, `rock-polish`, `self-destruct`],
    graveler: [`stone-edge`, `dig`, `rock-polish`, `self-destruct`],
    golem: [`stone-edge`, `dig`, `rock-slide`, `explosion`],
    "geodude-alola": [`thunder-punch`, `supercell-slam`, `rock-polish`, `self-destruct`],
    "graveler-alola": [`thunder-punch`, `supercell-slam`, `rock-polish`, `self-destruct`],
    "golem-alola": [`thunder-punch`, `supercell-slam`, `rock-polish`, `explosion`],
    koffing: [`sludge-bomb`, `smokescreen`, `self-destruct`, `toxic`],
    "weezing-galar": [`play-rough`, `toxic`, `flamethrower`, `smokescreen`],
    jynx: [`lovely-kiss`, `ice-beam`, `psychic`, `dream-eater`],
    smoochum: [`lovely-kiss`, `powder-snow`, `psychic`, `dream-eater`],
    ekans: [`poison-jab`, `glare`, `toxic`, `crunch`],
    pikachu: [`volt-tackle`, `quick-attack`, `thunder-wave`, `surf`],
    raticate: [`hyper-fang`, `super-fang`, `quick-attack`, `swords-dance`],
    "raticate-alola": [`crunch`, `super-fang`, `quick-attack`, `swords-dance`],
    kangaskhan: [`comet-punch`, `dizzy-punch`, `mega-kick`, `double-edge`],
    hitmontop: [`close-combat`, `high-jump-kick`, `bulk-up`, `rolling-kick`],
    exeggcute: [`energy-ball`, `barrage`, `sleep-powder`, `dream-eater`],
    "exeggutor-alola": [`wood-hammer`, `draco-meteor`, `egg-bomb`, `stun-spore`],
    blissey: [`egg-bomb`, `soft-boiled`, `sing`, `hyper-voice`],
    beedrill: [`twineedle`, `pin-missile`, `x-scissor`, `swords-dance`],
    cloyster: [`icicle-spear`, `spike-cannon`, `shell-smash`, `surf`],
    shellder: [`waterfall`, `icicle-spear`, `shell-smash`, `ice-shard`],
    omastar: [`scald`, `spike-cannon`, `rock-slide`, `ice-beam`],
    omanyte: [`scald`, `shell-smash`, `rock-slide`, `ice-beam`],
    slowpoke: [`waterfall`, `slack-off`, `amnesia`, `flamethrower`],
    slowbro: [`psychic`, `dive`, `slack-off`, `flamethrower`],
    slowking: [`psychic`, `dive`, `slack-off`, `nasty-plot`],
    "slowpoke-galar": [`future-sight`, `slack-off`, `amnesia`, `flamethrower`],
    "slowbro-galar": [`sludge-bomb`, `surf`, `calm-mind`, `slack-off`],
    "slowking-galar": [`sludge-bomb`, `dive`, `psychic`, `slack-off`],
    psyduck: [`scald`, `amnesia`, `rain-dance`, `ice-beam`],
    golduck: [`surf`, `amnesia`, `rain-dance`, `ice-beam`],
    mankey: [`focus-punch`, `thrash`, `bulk-up`, `ice-punch`],
    vileplume: [`petal-dance`, `sleep-powder`, `sludge-bomb`, `stun-spore`],
    bellossom: [`petal-dance`, `quiver-dance`, `sleep-powder`, `sludge-bomb`],
    venomoth: [`sludge-bomb`, `psybeam`, `quiver-dance`, `leech-life`],
    kingdra: [`hydro-pump`, `smokescreen`, `dragon-dance`, `draco-meteor`],
    horsea: [`scald`, `smokescreen`, `rain-dance`, `ice-beam`],
    seadra: [`scald`, `smokescreen`, `rain-dance`, `ice-beam`],
    lapras: [`ice-beam`, `surf`, `sing`, `perish-song`],
    politoed: [`hydro-pump`, `perish-song`, `whirlpool`, `earth-power`],
    moltres: [`flamethrower`, `fly`, `will-o-wisp`, `sky-attack`],
    "mr-mime": [`psychic`, `barrier`, `light-screen`, `reflect`],
    "mime-jr": [`psychic`, `barrier`, `light-screen`, `reflect`],
    tentacool: [`sludge-bomb`, `dive`, `barrier`, `ice-beam`],
    scizor: [`x-scissor`, `bullet-punch`, `swords-dance`, `close-combat`],
    magnemite: [`thunderbolt`, `sonic-boom`, `thunder-wave`, `flash-cannon`],
    zubat: [`leech-life`, `brave-bird`, `crunch`, `u-turn`],
    golbat: [`leech-life`, `brave-bird`, `crunch`, `u-turn`],
    paras: [`x-scissor`, `leech-life`, `swords-dance`, `brick-break`],
    parasect: [`x-scissor`, `leech-life`, `swords-dance`, `brick-break`],
    drowzee: [`dream-eater`, `teleport`, `psychic`, `hypnosis`],
    hypno: [`dream-eater`, `teleport`, `psychic`, `hypnosis`],
    gastly: [`shadow-ball`, `destiny-bond`, `hypnosis`, `dream-eater`],
    rhyperior: [`stone-edge`, `rock-wrecker`, `rock-polish`, `rock-blast`],
    "sandslash-alola": [`ice-punch`, `icicle-spear`, `agility`, `rock-slide`],
    clefairy: [`moonblast`, `sing`, `thunder-wave`, `meteor-mash`],
    wigglytuff: [`tri-attack`, `sing`, `teleport`, `alluring-voice`],
    caterpie: [`tackle`, `string-shot`, `bug-bite`, `electroweb`],
    metapod: [`tackle`, `string-shot`, `harden`, `bug-bite`],
    weedle: [`poison-sting`, `string-shot`, `bug-bite`, `electroweb`],
    kakuna: [`poison-sting`, `string-shot`, `harden`, `bug-bite`],
    eevee: [`headbutt`, `quick-attack`, `work-up`, `last-resort`],
    munchlax: [`mega-kick`, `double-edge`, `belly-drum`, `last-resort`],
    mew: [`psychic`, `transform`, `aura-sphere`, `calm-mind`],
    magmar: [`flamethrower`, `flare-blitz`, `will-o-wisp`, `smokescreen`],
    "venusaur-mega": [`leaf-storm`, `frenzy-plant`, `sleep-powder`, `leech-seed`],
    "charizard-mega-x": [`flamethrower`, `fly`, `will-o-wisp`, `blast-burn`],
    "charizard-mega-y": [`flamethrower`, `fly`, `will-o-wisp`, `blast-burn`],
    "blastoise-mega": [`water-spout`, `surf`, `rain-dance`, `hydro-cannon`],
    "beedrill-mega": [`twineedle`, `pin-missile`, `x-scissor`, `swords-dance`],
    "pidgeot-mega": [`fly`, `air-slash`, `sky-attack`, `roost`],
    "alakazam-mega": [`psychic`, `shadow-ball`, `teleport`, `calm-mind`],
    "slowbro-mega": [`psychic`, `dive`, `slack-off`, `flamethrower`],
    "gengar-mega": [`shadow-ball`, `phantom-force`, `lick`, `shadow-punch`],
    "kangaskhan-mega": [`comet-punch`, `dizzy-punch`, `mega-kick`, `double-edge`],
    "pinsir-mega": [`x-scissor`, `brick-break`, `earthquake`, `aerial-ace`],
    "gyarados-mega": [`waterfall`, `dragon-dance`, `earthquake`, `dragon-tail`],
    "aerodactyl-mega": [`stone-edge`, `sky-attack`, `rock-polish`, `earthquake`],
    "mewtwo-mega-x": [`psystrike`, `shadow-ball`, `aura-sphere`, `barrier`],
    "mewtwo-mega-y": [`psystrike`, `shadow-ball`, `aura-sphere`, `barrier`],
    "scizor-mega": [`x-scissor`, `bullet-punch`, `swords-dance`, `close-combat`],
    "starmie-mega": [`surf`, `psychic`, `thunderbolt`, `recover`],
    "victreebel-mega": [`power-whip`, `leaf-blade`, `sludge-bomb`, `sucker-punch`],
    "clefable-mega": [`moonblast`, `dazzling-gleam`, `meteor-mash`, `calm-mind`],
    "dragonite-mega": [`outrage`, `extreme-speed`, `fly`, `scale-shot`],
    blastoise: [`water-spout`, `surf`, `rain-dance`, `hydro-cannon`],
    charizard: [`flamethrower`, `fly`, `will-o-wisp`, `blast-burn`],
    annihilape: [`focus-punch`, `phantom-force`, `bulk-up`, `shadow-punch`],
    bulbasaur: [`razor-leaf`, `leech-seed`, `sleep-powder`, `mega-drain`],
    ivysaur: [`energy-ball`, `sludge-bomb`, `synthesis`, `petal-dance`],
    charmander: [`flame-charge`, `dragon-pulse`, `scary-face`, `crunch`],
    charmeleon: [`flare-blitz`, `dragon-dance`, `fire-blast`, `brick-break`],
    squirtle: [`aqua-jet`, `icy-wind`, `shell-smash`, `waterfall`],
    wartortle: [`scald`, `ice-beam`, `aura-sphere`, `mirror-coat`],
    pidgey: [`gust`, `quick-attack`, `whirlwind`, `air-cutter`],
    pidgeotto: [`aerial-ace`, `steel-wing`, `u-turn`, `defog`],
    rattata: [`quick-attack`, `hyper-fang`, `final-gambit`, `taunt`],
    spearow: [`quick-attack`, `aerial-ace`, `whirlwind`, `steel-wing`],
    fearow: [`drill-peck`, `sky-attack`, `agility`, `hyper-beam`],
    raichu: [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
    sandshrew: [`dig`, `bulldoze`, `poison-sting`, `rock-tomb`],
    sandslash: [`earthquake`, `swords-dance`, `night-slash`, `stone-edge`],
    "nidoran-f": [`poison-sting`, `poison-tail`, `crunch`, `body-slam`],
    nidorina: [`poison-jab`, `earth-power`, `super-fang`, `double-edge`],
    nidoqueen: [`earthquake`, `poison-jab`, `superpower`, `ice-punch`],
    "nidoran-m": [`poison-sting`, `leer`, `peck`, `focus-energy`],
    nidorino: [`horn-drill`, `poison-jab`, `thrash`, `sucker-punch`],
    nidoking: [`earthquake`, `earth-power`, `smart-strike`, `poison-jab`],
    vulpix: [`healing-wish`, `will-o-wisp`, `dark-pulse`, `nasty-plot`],
    jigglypuff: [`play-rough`, `body-slam`, `thunder-wave`, `rest`],
    oddish: [`acid`, `razor-leaf`, `leech-seed`, `synthesis`],
    gloom: [`energy-ball`, `moonblast`, `swords-dance`, `grassy-terrain`],
    venonat: [`struggle-bug`, `stun-spore`, `signal-beam`, `pounce`],
    diglett: [`dig`, `bulldoze`, `sucker-punch`, `rock-blast`],
    dugtrio: [`fissure`, `earthquake`, `night-slash`, `tri-attack`],
    growlithe: [`roar`, `flame-charge`, `will-o-wisp`, `bite`],
    poliwag: [`mind-reader`, `icy-wind`, `muddy-water`, `amnesia`],
    poliwhirl: [`waterfall`, `ice-punch`, `seismic-toss`, `body-slam`],
    machop: [`karate-chop`, `meditate`, `mach-punch`, `low-kick`],
    machoke: [`superpower`, `brick-break`, `earthquake`, `focus-punch`],
    bellsprout: [`acid`, `razor-leaf`, `stun-spore`, `pounce`],
    weepinbell: [`poison-jab`, `sleep-powder`, `knock-off`, `energy-ball`],
    ponyta: [`will-o-wisp`, `agility`, `bounce`, `double-edge`],
    doduo: [`quick-attack`, `jump-kick`, `agility`, `thrash`],
    seel: [`ice-shard`, `aqua-jet`, `headbutt`, `icy-wind`],
    dewgong: [`sheer-cold`, `ice-beam`, `aqua-tail`, `megahorn`],
    grimer: [`memento`, `lick`, `mega-drain`, `shadow-punch`],
    krabby: [`bubble`, `leer`, `metal-claw`, `mud-shot`],
    kingler: [`guillotine`, `crabhammer`, `x-scissor`, `night-slash`],
    rhyhorn: [`horn-drill`, `rock-throw`, `take-down`, `scary-face`],
    tangela: [`mega-drain`, `leech-seed`, `stun-spore`, `energy-ball`],
    goldeen: [`peck`, `supersonic`, `psybeam`, `quick-attack`],
    seaking: [`horn-drill`, `megahorn`, `waterfall`, `smart-strike`],
    staryu: [`swift`, `harden`, `thunder-wave`, `psybeam`],
    electabuzz: [`thunder-punch`, `thunderbolt`, `light-screen`, `thunder-wave`],
    flareon: [`flare-blitz`, `superpower`, `quick-attack`, `will-o-wisp`],
    kabuto: [`aqua-jet`, `mega-drain`, `rock-throw`, `leech-life`],
    aerodactyl: [`stone-edge`, `sky-attack`, `rock-polish`, `earthquake`],
    dratini: [`thunder-wave`, `agility`, `dragon-pulse`, `aqua-jet`],
    dragonair: [`dragon-pulse`, `aqua-tail`, `dragon-dance`, `ice-beam`],
    crobat: [`cross-poison`, `air-slash`, `mean-look`, `taunt`],
    pichu: [`sweet-kiss`, `nasty-plot`, `thunder-wave`, `charm`],
    cleffa: [`sweet-kiss`, `present`, `charm`, `soft-boiled`],
    igglybuff: [`sweet-kiss`, `present`, `charm`, `hyper-voice`],
    espeon: [`future-sight`, `morning-sun`, `psychic`, `dazzling-gleam`],
    umbreon: [`moonlight`, `mean-look`, `dark-pulse`, `taunt`],
    steelix: [`iron-head`, `earthquake`, `crunch`, `gyro-ball`],
    porygon2: [`ice-beam`, `discharge`, `psychic`, `thunder-wave`],
    tyrogue: [`mach-punch`, `counter`, `bulk-up`, `high-jump-kick`],
    elekid: [`thunder-punch`, `quick-attack`, `thunder-wave`, `low-kick`],
    magby: [`ember`, `leer`, `fire-punch`, `mach-punch`],
    happiny: [`sweet-kiss`, `present`, `charm`, `covet`],
    magnezone: [`lock-on`, `zap-cannon`, `flash-cannon`, `gyro-ball`],
    lickilicky: [`power-whip`, `swords-dance`, `knock-off`, `ice-punch`],
    tangrowth: [`power-whip`, `ancient-power`, `focus-blast`, `stun-spore`],
    electivire: [`wild-charge`, `cross-chop`, `ice-punch`, `bulk-up`],
    magmortar: [`fire-blast`, `focus-blast`, `thunder-punch`, `will-o-wisp`],
    leafeon: [`leaf-blade`, `swords-dance`, `synthesis`, `x-scissor`],
    glaceon: [`ice-beam`, `barrier`, `yawn`, `blizzard`],
    "porygon-z": [`lock-on`, `nasty-plot`, `zap-cannon`, `shadow-ball`],
    sylveon: [`hyper-voice`, `draining-kiss`, `wish`, `alluring-voice`],
    perrserker: [`close-combat`, `crunch`, `u-turn`, `taunt`],
    sirfetchd: [`final-gambit`, `meteor-assault`, `close-combat`, `leaf-blade`],
    "mr-rime": [`ice-beam`, `rapid-spin`, `future-sight`, `dazzling-gleam`],
    kleavor: [`stone-edge`, `x-scissor`, `close-combat`, `stealth-rock`],
    "rattata-alola": [`sucker-punch`, `final-gambit`, `quick-attack`, `dark-pulse`],
    "raichu-alola": [`psychic`, `thunderbolt`, `volt-switch`, `psyshock`],
    "sandshrew-alola": [`powder-snow`, `metal-claw`, `ice-shard`, `rapid-spin`],
    "vulpix-alola": [`powder-snow`, `aurora-beam`, `icy-wind`, `confuse-ray`],
    "ninetales-alola": [`sheer-cold`, `moonblast`, `dazzling-gleam`, `nasty-plot`],
    "diglett-alola": [`metal-claw`, `bulldoze`, `iron-head`, `sucker-punch`],
    "dugtrio-alola": [`fissure`, `earthquake`, `stone-edge`, `flash-cannon`],
    "grimer-alola": [`memento`, `bite`, `assurance`, `mega-drain`],
    "muk-alola": [`crunch`, `poison-jab`, `dark-pulse`, `stone-edge`],
    "ponyta-galar": [`confusion`, `fairy-wind`, `psybeam`, `agility`],
    "rapidash-galar": [`healing-wish`, `megahorn`, `zen-headbutt`, `play-rough`],
    "farfetchd-galar": [`brick-break`, `night-slash`, `fury-cutter`, `counter`],
    "mr-mime-galar": [`icy-wind`, `psybeam`, `ice-shard`, `screech`],
    "articuno-galar": [`mind-reader`, `psychic`, `hurricane`, `future-sight`],
    "zapdos-galar": [`close-combat`, `brave-bird`, `blaze-kick`, `bulk-up`],
    "moltres-galar": [`nasty-plot`, `dark-pulse`, `hurricane`, `memento`],
    "growlithe-hisui": [`flame-charge`, `rock-tomb`, `roar`, `crunch`],
    "arcanine-hisui": [`flare-blitz`, `stone-edge`, `extreme-speed`, `power-gem`],
    "electrode-hisui": [`leaf-storm`, `thunder`, `explosion`, `giga-drain`],
    "tauros-paldea-combat": [`raging-bull`, `close-combat`, `bulk-up`, `iron-head`],
    "tauros-paldea-blaze": [`raging-bull`, `flare-blitz`, `will-o-wisp`, `close-combat`],
    "tauros-paldea-aqua": [`raging-bull`, `liquidation`, `aqua-jet`, `close-combat`],
    wiglett: [`liquidation`, `aqua-jet`, `dig`, `sucker-punch`],
    wugtrio: [`liquidation`, `aqua-jet`, `triple-dive`, `sucker-punch`],
    toedscool: [`giga-drain`, `earth-power`, `sleep-powder`, `stun-spore`],
    toedscruel: [`giga-drain`, `earth-power`, `sleep-powder`, `reflect-type`],
    "scream-tail": [`boomburst`, `play-rough`, `wish`, `crunch`],
    "sandy-shocks": [`electro-ball`, `earth-power`, `scorching-sands`, `discharge`],
    "raichu-mega-x": [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
    "steelix-mega": [`iron-head`, `earthquake`, `crunch`, `double-edge`],
    "raichu-mega-y": [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
  };

// wrap (Wrap) = alias of bind (Bind): same arena rule
var sAlias = {
  wrap: `bind`
};

function c(e, t) {
  return t.map(t => {
    let n = e[t],
      r = o[t] || o[sAlias[t]];
    if (!n) throw Error(`El manifest no trae la ficha del movimiento '${t}'`);
    if (!r) throw Error(`No hay reglas de arena para '${t}'`);
    let a = i().cooldown;
    return {
      id: t,
      ...n,
      ...r,
      cooldown: r.cooldown * a,
      ...r.recargaS === void 0 ? {} : {
        recargaS: r.recargaS * a
      }
    }
  })
}
var l = {
  contacto: .4,
  distancia: .25
};

function u(t) {
  return e(t) ? l.contacto : l.distancia
}

function d(e, t, n) {
  return !(e > 0) || !(t > 0) || !(n > 0) ? 0 : Math.min(e, t * n)
}
var f = class {
    abiertas = new Set;
    lanzar(e) {
      this.abiertas.add(e)
    }
    devolver(e, t, n, r) {
      return this.abiertas.delete(e) ? d(t, n, r) : 0
    }
    limpiar() {
      this.abiertas.clear()
    }
  },
  // Shared short wait between moves of the same bucket (seconds, then × cooldown factor).
  // `familiaCd` may be a string or an array of buckets.
  // `carga` is only via familiaCd. Other buckets also match by `familia`, so a
  // dash-kick (familiaCd carga + familia patada) or dual familiaCd [carga, puño]
  // blocks every listed group.
  // Three tiers: fast (punches/claws/kicks), medium (tails/bites/…), slow (dashes).
  p = {
    carga: 2,
    puño: .5,
    patada: .5,
    cola: 1,
    mordida: 1,
    zarpazo: .5,
    cabezazo: 1,
    tijera: 1
  };

function cdsDe(e) {
  let cd = e?.familiaCd;
  if (cd == null) return [];
  return Array.isArray(cd) ? cd : [cd]
}

function tieneFamiliaCd(e, bucket) {
  return cdsDe(e).includes(bucket)
}

function enBucket(e, bucket) {
  if (tieneFamiliaCd(e, bucket)) return !0;
  // Contact groups also match by familia; carga is familiaCd-only.
  return bucket !== `carga` && e.familia === bucket
}

function m(e, t, n, r = i().cooldown) {
  let a = new Map;

  function put(bucket) {
    let s = (p[bucket] ?? 0) * r;
    if (!(s > 0)) return;
    for (let mov of t) {
      if (mov.id === e.id || !enBucket(mov, bucket)) continue;
      let cur = n(mov.id);
      if (cur < s) a.set(mov.id, Math.max(a.get(mov.id) ?? 0, s))
    }
  }
  for (let bucket of cdsDe(e)) if (p[bucket] != null) put(bucket);
  // Contact groups: share by familia. `carga` stays familiaCd-only.
  if (e.familia && e.familia !== `carga` && p[e.familia] != null) put(e.familia);
  return a
}
var h = {
  factorDano: 1.25
};

function g() {
  return n.limitesDeUso && n.pp
}

function ee(e, t) {
  return !t || !(e > 0) ? e : Math.round(e * h.factorDano)
}

function _(e, t) {
  return e && t > 0
}
var v = 1e-9;

function y(e) {
  let t = Math.floor(e.cargas ?? 1);
  // Magic Room: only removes the charge that Choice managed to add (__cargaEleccion > 0)
  if (e.__cargaEleccion > 0 && (e.__eleccionPerdida || typeof window < `u` && window.__PR_CLIMA?.ignoraObjetos?.())) t = Math.max(1, t - e.__cargaEleccion);
  return !(t > 1) || !(e.recargaS !== void 0 && e.recargaS > 0) ? 1 : Math.min(3, t)
}

// Effective CD: under Magic Room, Choice Band/Specs do not shorten the wait
function cooldownEleccion(e) {
  if (e && e.__eleccionCorta && e.__eleccionBaseCooldown != null && (e.__eleccionPerdida || typeof window < `u` && window.__PR_CLIMA?.ignoraObjetos?.())) return e.__eleccionBaseCooldown;
  return e ? e.cooldown : 0
}

function b(e) {
  let t = cooldownEleccion(e);
  return y(e) > 1 ? Math.max(t, e.recargaS ?? t) : t
}

function x(e) {
  return Math.floor(e + v)
}

function S(e, t) {
  return !t || x(t.n) >= 1 ? e : Math.max(e, (1 - t.n) * t.recargaS)
}

function C(e, t, n) {
  let r = y(e),
    a = cooldownEleccion(e),
    i = r > 1 && n < 1 ? e.recargaS ?? a : a;
  return {
    cooldown: Math.max(0, t),
    cooldownTotal: i,
    cargas: Math.max(0, Math.min(r, n)),
    cargasMax: r
  }
}

function w(e, t) {
  return !(t > 0) || e.n >= e.max ? e.n : Math.min(e.max, e.n + t / e.recargaS)
}
var te = class {
    pp = new Map;
    cooldowns = new Map;
    cargas = new Map;
    perfiles = new Map;
    // Excess capped when the max drops (e.g. entering Magic Room): it is restored when the max rises
    // again if it is still "full" relative to the previous cap, without recreating spent charges.
    aparcadas = new Map;
    devoluciones = new f;
    constructor(e) {
      this.armarCargas(e);
      for (let t of e) this.pp.set(t.id, t.ppArena)
    }
    ppOf(e) {
      return this.pp.get(e) ?? 0
    }
    cooldownOf(e) {
      return this.cooldowns.get(e) ?? 0
    }
    cargasDe(e) {
      let t = this.cargas.get(e);
      return t === void 0 ? 1 : x(t)
    }
    cargasGuardadas(e) {
      let t = this.perfiles.get(e);
      return t ? {
        n: this.cargas.get(e) ?? t.max,
        ...t
      } : void 0
    }
    esperaDe(e) {
      return S(this.cooldownOf(e), this.cargasGuardadas(e))
    }
    reiniciar(e) {
      this.pp.clear(), this.cooldowns.clear(), this.devoluciones.limpiar(), this.armarCargas(e);
      for (let t of e) this.pp.set(t.id, t.ppArena)
    }
    rearmar(e) {
      for (let t of e) this.pp.set(t.id, t.ppArena), this.cooldowns.set(t.id, 0);
      for (let [e, t] of this.perfiles) this.cargas.set(e, t.max)
    }
    restaurar(e, t) {
      for (let n of e) this.pp.set(n.id, t.pp[n.id] ?? n.ppArena), this.cooldowns.set(n.id, t.cooldowns[n.id] ?? 0);
      for (let [e, n] of this.perfiles) this.cargas.set(e, Math.min(n.max, Math.max(0, t.cargas?.[e]?.n ?? n.max)))
    }
    limpiarDevoluciones() {
      this.devoluciones.limpiar()
    }
    alcanza(e) {
      return !n.limitesDeUso || (!g() || this.ppOf(e.id) > 0) && this.cooldownOf(e.id) <= 0 && this.cargasDe(e.id) >= 1
    }
    gastar(e, t) {
      if (!n.limitesDeUso) return;
      g() && this.pp.set(e.id, Math.max(0, this.ppOf(e.id) - 1));
      let r = this.cargas.get(e.id);
      // Magic Room: without Choice's short wait (uses the base CD)
      r !== void 0 && this.cargas.set(e.id, Math.max(0, r - 1)), this.cooldowns.set(e.id, cooldownEleccion(e)), this.devoluciones.lanzar(e.id);
      for (let [n, r] of m(e, t, e => this.cooldownOf(e))) this.cooldowns.set(n, r)
    }
    // Adjusts max when entering/leaving Magic Room. If the max drops, the excess is parked; if it
    // rises, the parked amount is restored (e.g. 2/2 → 1/1 → 2/2). Spending under the lowered cap does not
    // regenerate the parked amount: 2→1→spend→0 ends at 1, not 2.
    sincronizarEleccion(e) {
      for (let t of e || []) {
        if (!(t.__cargaEleccion > 0 || t.__eleccionCorta)) continue;
        let n = y(t),
          r = this.perfiles.get(t.id),
          a = this.cargas.has(t.id) ? this.cargas.get(t.id) : (r ? r.max : n),
          oldMax = r ? r.max : n,
          parked = this.aparcadas.get(t.id) || 0,
          maxN = Math.max(1, n),
          take;
        if (t.recargaS === void 0) {
          r && (this.perfiles.delete(t.id), this.cargas.delete(t.id));
          this.aparcadas.delete(t.id);
          continue
        }
        if (a > maxN) {
          parked += a - maxN, a = maxN
        } else if (maxN > oldMax && parked > 0) {
          take = Math.min(parked, maxN - a), a += take, parked -= take
        }
        this.perfiles.set(t.id, {
          max: maxN,
          recargaS: t.recargaS
        }), this.cargas.set(t.id, Math.max(0, Math.min(maxN, a)));
        parked > 0 ? this.aparcadas.set(t.id, parked) : this.aparcadas.delete(t.id)
      }
    }
    acortar(e, t) {
      let n = this.cooldownOf(e),
        r = Math.min(n, Math.max(0, t));
      return r > 0 && this.cooldowns.set(e, n - r), r
    }
    devolver(e, t) {
      let n = this.cooldownOf(e.id),
        r = this.devoluciones.devolver(e.id, n, e.cooldown, t);
      return r > 0 && this.cooldowns.set(e.id, n - r), r
    }
    tick(e) {
      for (let [t, n] of this.cooldowns) n > 0 && this.cooldowns.set(t, Math.max(0, n - e));
      for (let [t, n] of this.perfiles) {
        let r = this.cargas.get(t) ?? n.max;
        r < n.max && this.cargas.set(t, w({
          n: r,
          ...n
        }, e))
      }
    }
    recuperarPp(e) {
      for (let t of e) this.pp.set(t.id, Math.min(t.ppArena, this.ppOf(t.id) + 1))
    }
    armarCargas(e) {
      this.cargas.clear(), this.perfiles.clear(), this.aparcadas.clear();
      for (let t of e) {
        let e = y(t);
        e <= 1 || t.recargaS === void 0 || (this.perfiles.set(t.id, {
          max: e,
          recargaS: t.recargaS
        }), this.cargas.set(t.id, e))
      }
    }
  },
  T = {
    generadoPor: `tools/juego/exportar_sprites_web.py --progresion`,
    evoluciona: {
      1: [{
        a: 2,
        nivel: 16
      }],
      2: [{
        a: 3,
        nivel: 32
      }],
      4: [{
        a: 5,
        nivel: 16
      }],
      5: [{
        a: 6,
        nivel: 36
      }],
      7: [{
        a: 8,
        nivel: 16
      }],
      8: [{
        a: 9,
        nivel: 36
      }],
      10: [{
        a: 11,
        nivel: 7
      }],
      11: [{
        a: 12,
        nivel: 10
      }],
      13: [{
        a: 14,
        nivel: 7
      }],
      14: [{
        a: 15,
        nivel: 10
      }],
      16: [{
        a: 17,
        nivel: 18
      }],
      17: [{
        a: 18,
        nivel: 36
      }],
      19: [{
        a: 20,
        nivel: 20
      }],
      21: [{
        a: 22,
        nivel: 20
      }],
      23: [{
        a: 24,
        nivel: 22
      }],
      25: [{
        a: 26,
        piedra: `trueno`
      }],
      27: [{
        a: 28,
        nivel: 22
      }],
      29: [{
        a: 30,
        nivel: 16
      }],
      30: [{
        a: 31,
        piedra: `luna`
      }],
      32: [{
        a: 33,
        nivel: 16
      }],
      33: [{
        a: 34,
        piedra: `luna`
      }],
      35: [{
        a: 36,
        piedra: `luna`
      }],
      37: [{
        a: 38,
        piedra: `fuego`
      }],
      39: [{
        a: 40,
        piedra: `luna`
      }],
      41: [{
        a: 42,
        nivel: 22
      }],
      43: [{
        a: 44,
        nivel: 21
      }],
      44: [{
        a: 45,
        piedra: `hoja`
      }, {
        a: 182,
        piedra: `sol`
      }],
      46: [{
        a: 47,
        nivel: 24
      }],
      48: [{
        a: 49,
        nivel: 31
      }],
      50: [{
        a: 51,
        nivel: 26
      }],
      52: [{
        a: 53,
        nivel: 28
      }],
      54: [{
        a: 55,
        nivel: 33
      }],
      56: [{
        a: 57,
        nivel: 28
      }],
      58: [{
        a: 59,
        piedra: `fuego`
      }],
      60: [{
        a: 61,
        nivel: 25
      }],
      61: [{
        a: 62,
        piedra: `agua`
      }, {
        a: 186,
        piedra: `rey`
      }],
      63: [{
        a: 64,
        nivel: 16
      }],
      64: [{
        a: 65,
        intercambio: !0
      }],
      66: [{
        a: 67,
        nivel: 28
      }],
      67: [{
        a: 68,
        intercambio: !0
      }],
      69: [{
        a: 70,
        nivel: 21
      }],
      70: [{
        a: 71,
        piedra: `hoja`
      }],
      72: [{
        a: 73,
        nivel: 30
      }],
      74: [{
        a: 75,
        nivel: 25
      }],
      75: [{
        a: 76,
        intercambio: !0
      }],
      77: [{
        a: 78,
        nivel: 40
      }],
      79: [{
        a: 80,
        nivel: 37
      }, {
        a: 199,
        piedra: `rey`
      }],
      81: [{
        a: 82,
        nivel: 30
      }],
      84: [{
        a: 85,
        nivel: 31
      }],
      86: [{
        a: 87,
        nivel: 34
      }],
      88: [{
        a: 89,
        nivel: 38
      }],
      90: [{
        a: 91,
        piedra: `agua`
      }],
      92: [{
        a: 93,
        nivel: 25
      }],
      93: [{
        a: 94,
        intercambio: !0
      }],
      96: [{
        a: 97,
        nivel: 26
      }],
      98: [{
        a: 99,
        nivel: 28
      }],
      100: [{
        a: 101,
        nivel: 30
      }],
      102: [{
        a: 103,
        piedra: `hoja`
      }],
      104: [{
        a: 105,
        nivel: 28
      }],
      109: [{
        a: 110,
        nivel: 35
      }],
      111: [{
        a: 112,
        nivel: 42
      }],
      116: [{
        a: 117,
        nivel: 32
      }],
      118: [{
        a: 119,
        nivel: 33
      }],
      120: [{
        a: 121,
        piedra: `agua`
      }],
      129: [{
        a: 130,
        nivel: 20
      }],
      133: [{
        a: 134,
        piedra: `agua`
      }, {
        a: 135,
        piedra: `trueno`
      }, {
        a: 136,
        piedra: `fuego`
      }, {
        a: 196,
        piedra: `sol`
      }, {
        a: 197,
        piedra: `luna`
      }, {
        a: 470,
        piedra: `hoja`
      }, {
        a: 471,
        piedra: `hielo`
      }, {
        a: 700,
        piedra: `alba`
      }],
      138: [{
        a: 139,
        nivel: 40
      }],
      140: [{
        a: 141,
        nivel: 40
      }],
      147: [{
        a: 148,
        nivel: 30
      }],
      148: [{
        a: 149,
        nivel: 55
      }],
      152: [{
        a: 153,
        nivel: 16
      }],
      153: [{
        a: 154,
        nivel: 32
      }],
      155: [{
        a: 156,
        nivel: 14
      }],
      156: [{
        a: 157,
        nivel: 36
      }],
      158: [{
        a: 159,
        nivel: 18
      }],
      159: [{
        a: 160,
        nivel: 30
      }],
      161: [{
        a: 162,
        nivel: 15
      }],
      163: [{
        a: 164,
        nivel: 20
      }],
      165: [{
        a: 166,
        nivel: 18
      }],
      167: [{
        a: 168,
        nivel: 22
      }],
      170: [{
        a: 171,
        nivel: 27
      }],
      177: [{
        a: 178,
        nivel: 25
      }],
      179: [{
        a: 180,
        nivel: 15
      }],
      180: [{
        a: 181,
        nivel: 30
      }],
      183: [{
        a: 184,
        nivel: 18
      }],
      187: [{
        a: 188,
        nivel: 18
      }],
      188: [{
        a: 189,
        nivel: 27
      }],
      194: [{
        a: 195,
        nivel: 20
      }],
      204: [{
        a: 205,
        nivel: 31
      }],
      209: [{
        a: 210,
        nivel: 23
      }],
      216: [{
        a: 217,
        nivel: 30
      }],
      218: [{
        a: 219,
        nivel: 38
      }],
      220: [{
        a: 221,
        nivel: 33
      }],
      223: [{
        a: 224,
        nivel: 25
      }],
      228: [{
        a: 229,
        nivel: 24
      }],
      231: [{
        a: 232,
        nivel: 25
      }],
      236: [{
        a: 106,
        nivel: 20
      }, {
        a: 107,
        nivel: 20
      }, {
        a: 237,
        nivel: 20
      }],
      238: [{
        a: 124,
        nivel: 30
      }],
      239: [{
        a: 125,
        nivel: 30
      }],
      240: [{
        a: 126,
        nivel: 30
      }],
      246: [{
        a: 247,
        nivel: 30
      }],
      247: [{
        a: 248,
        nivel: 55
      }],
      42: [{
        a: 169,
        piedra: `cascabel`
      }],
      57: [{
        a: 979,
        nivel: 40
      }],
      82: [{
        a: 462,
        piedra: `trueno`
      }],
      95: [{
        a: 208,
        piedra: `metal`
      }],
      108: [{
        a: 463,
        nivel: 40
      }],
      112: [{
        a: 464,
        piedra: `protector`
      }],
      113: [{
        a: 242,
        piedra: `cascabel`
      }],
      114: [{
        a: 465,
        nivel: 40
      }],
      117: [{
        a: 230,
        piedra: `escama`
      }],
      123: [{
        a: 212,
        piedra: `metal`
      }, {
        a: 900,
        piedra: `negro`
      }],
      125: [{
        a: 466,
        piedra: `electrizador`
      }],
      126: [{
        a: 467,
        piedra: `magmatizador`
      }],
      137: [{
        a: 233,
        piedra: `mejora`
      }],
      233: [{
        a: 474,
        piedra: `disco`
      }],
      172: [{
        a: 25,
        nivel: 15
      }],
      173: [{
        a: 35,
        nivel: 15
      }],
      174: [{
        a: 39,
        nivel: 15
      }],
      439: [{
        a: 122,
        nivel: 15
      }],
      440: [{
        a: 113,
        nivel: 15
      }],
      446: [{
        a: 143,
        nivel: 15
      }],
      1019: [{
        a: 1020,
        nivel: 20
      }],
      1027: [{
        a: 1028,
        piedra: `hielo`
      }],
      1037: [{
        a: 1038,
        piedra: `hielo`
      }],
      1050: [{
        a: 1051,
        nivel: 26
      }],
      1052: [{
        a: 1053,
        nivel: 28
      }],
      1074: [{
        a: 1075,
        nivel: 25
      }],
      1075: [{
        a: 1076,
        intercambio: !0
      }],
      1088: [{
        a: 1089,
        nivel: 38
      }],
      2052: [{
        a: 863,
        nivel: 28
      }],
      2077: [{
        a: 2078,
        nivel: 40
      }],
      2079: [{
        a: 2080,
        nivel: 37
      }, {
        a: 2199,
        piedra: `rey`
      }],
      3058: [{
        a: 3059,
        piedra: `fuego`
      }],
      3100: [{
        a: 3101,
        piedra: `hoja`
      }],
      2083: [{
        a: 865,
        nivel: 40
      }]
    ,2122:[{a:866,nivel:42}],960:[{a:961,nivel:26}],948:[{a:949,nivel:30}]},
    nivelMin: JSON.parse(`{"1":{"outrage":44,"mega-drain":10,"sludge-bomb":36,"double-edge":38,"headbutt":26,"protect":20,"sub\
stitute":20,"reflect":20,"light-screen":20,"razor-leaf":12,"power-whip":38,"solar-beam":38,"swords-d\
ance":20,"sleep-powder":13,"leech-seed":7,"toxic":20,"body-slam":36,"string-shot":20,"energy-ball":3\
6,"tackle":1,"vine-whip":3,"growl":1,"bind":10,"poison-powder":13,"mud-slap":10,"charm":20,"defense-\
curl":20,"growth":6,"take-down":30,"rage":10,"sludge":18,"giga-drain":26,"flash":20,"sunny-day":20,"\
work-up":20,"amnesia":20,"cut":20,"strength":20,"double-team":20,"rest":20,"bide":20,"petal-dance":2\
0,"endure":20,"grassy-terrain":20,"seed-bomb":18,"synthesis":27,"venoshock":20},"2":{"outrage":44,"m\
ega-drain":16,"sludge-bomb":36,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"reflect"\
:20,"light-screen":20,"razor-leaf":16,"power-whip":38,"solar-beam":38,"swords-dance":20,"sleep-powde\
r":16,"leech-seed":16,"toxic":20,"body-slam":36,"roar":20,"string-shot":20,"energy-ball":36,"tackle"\
:16,"vine-whip":16,"growl":16,"bind":16,"poison-powder":16,"mud-slap":16,"charm":20,"defense-curl":2\
0,"growth":16,"take-down":30,"rage":16,"sludge":18,"giga-drain":26,"flash":20,"sunny-day":20,"work-u\
p":20,"amnesia":20,"cut":20,"strength":20,"double-team":20,"rest":20,"bide":20,"petal-dance":20,"end\
ure":20,"grassy-terrain":20,"seed-bomb":20,"synthesis":35,"venoshock":20},"3":{"outrage":44,"earthqu\
ake":44,"mega-drain":32,"sludge-bomb":36,"poison-jab":32,"hyper-beam":44,"double-edge":38,"headbutt"\
:32,"protect":32,"substitute":32,"reflect":32,"light-screen":32,"razor-leaf":32,"power-whip":38,"sol\
ar-beam":38,"swords-dance":32,"sleep-powder":32,"leech-seed":32,"toxic":32,"body-slam":36,"bulldoze"\
:32,"roar":32,"scary-face":32,"string-shot":32,"energy-ball":36,"earth-power":36,"tackle":32,"vine-w\
hip":32,"growl":32,"bind":32,"poison-powder":32,"mud-slap":32,"charm":32,"defense-curl":32,"growth":\
32,"take-down":32,"rage":32,"sludge":32,"giga-drain":32,"flash":20,"sunny-day":20,"work-up":20,"amne\
sia":1,"cut":20,"strength":20,"double-team":20,"rest":20,"petal-dance":1,"bide":20,"endure":20,"mean\
-look":20,"grassy-terrain":20,"seed-bomb":20,"synthesis":37,"giga-impact":32,"venoshock":32},"4":{"o\
utrage":44,"dig":26,"iron-tail":44,"flamethrower":30,"flare-blitz":40,"fire-punch":26,"thunder-punch\
":26,"fire-blast":44,"rock-slide":26,"dragon-tail":18,"crunch":26,"brick-break":26,"double-edge":44,\
"headbutt":26,"protect":20,"substitute":20,"reflect":20,"dragon-pulse":36,"swords-dance":20,"will-o-\
wisp":20,"toxic":20,"body-slam":36,"flame-charge":10,"aerial-ace":18,"rock-tomb":18,"roar":20,"count\
er":20,"scary-face":19,"heat-wave":36,"focus-blast":44,"scratch":1,"ember":4,"fury-swipes":18,"growl\
":1,"bite":18,"leer":15,"swift":18,"wing-attack":18,"mud-slap":10,"metal-claw":13,"defense-curl":20,\
"take-down":36,"slash":20,"rage":19,"fire-fang":17,"fire-spin":27,"ancient-power":18,"dragon-rage":1\
6,"dragon-breath":12,"incinerate":18,"sunny-day":20,"work-up":20,"dragon-dance":20,"cut":20,"strengt\
h":20,"mega-punch":20,"mega-kick":20,"smokescreen":8,"double-team":20,"rest":20,"seismic-toss":20,"f\
ocus-punch":20,"bide":20,"endure":20,"shadow-claw":20},"5":{"outrage":44,"dig":26,"iron-tail":44,"fl\
amethrower":30,"flare-blitz":40,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"\
dragon-tail":18,"crunch":26,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute\
":20,"reflect":20,"dragon-pulse":36,"swords-dance":20,"will-o-wisp":20,"toxic":20,"body-slam":36,"fl\
ame-charge":16,"aerial-ace":18,"rock-tomb":18,"roar":20,"counter":20,"scary-face":19,"heat-wave":36,\
"focus-blast":44,"scratch":16,"ember":16,"fury-swipes":18,"growl":16,"bite":18,"leer":16,"swift":18,\
"wing-attack":18,"mud-slap":16,"metal-claw":16,"defense-curl":20,"take-down":36,"slash":20,"rage":19\
,"fire-fang":17,"fire-spin":27,"ancient-power":18,"dragon-rage":16,"dragon-breath":16,"incinerate":1\
8,"sunny-day":20,"work-up":20,"dragon-dance":20,"cut":20,"strength":20,"mega-punch":20,"mega-kick":2\
0,"smokescreen":1,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"bide":20,"endure":2\
0,"shadow-claw":20},"6":{"outrage":44,"fly":36,"dig":36,"earthquake":44,"iron-tail":44,"flamethrower\
":36,"flare-blitz":38,"fire-punch":36,"thunder-punch":36,"fire-blast":44,"rock-slide":36,"dragon-tai\
l":36,"crunch":36,"air-slash":36,"brick-break":36,"hyper-beam":44,"double-edge":44,"headbutt":36,"pr\
otect":36,"substitute":36,"roost":36,"reflect":36,"dragon-pulse":36,"solar-beam":44,"swords-dance":3\
6,"will-o-wisp":36,"toxic":36,"body-slam":36,"flame-charge":36,"aerial-ace":36,"bulldoze":36,"rock-t\
omb":36,"roar":36,"counter":36,"scary-face":36,"hurricane":44,"heat-wave":36,"focus-blast":44,"scrat\
ch":36,"ember":36,"fury-swipes":36,"growl":36,"bite":36,"leer":36,"swift":36,"wing-attack":36,"mud-s\
lap":36,"twister":36,"metal-claw":36,"defense-curl":36,"take-down":36,"slash":36,"rage":36,"fire-fan\
g":36,"fire-spin":36,"ancient-power":36,"dragon-rage":36,"dragon-breath":36,"incinerate":36,"mystica\
l-fire":36,"sunny-day":20,"sandstorm":20,"defog":20,"work-up":20,"dragon-dance":20,"cut":20,"strengt\
h":20,"mega-punch":20,"mega-kick":20,"smokescreen":1,"double-team":20,"rest":20,"seismic-toss":20,"f\
ocus-punch":20,"bide":20,"endure":20,"steel-wing":20,"shadow-claw":20,"scale-shot":20,"giga-impact":\
36,"scorching-sands":36},"7":{"outrage":44,"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice\
-punch":26,"rock-slide":26,"surf":36,"scald":26,"brick-break":26,"double-edge":44,"headbutt":36,"pro\
tect":18,"substitute":20,"blizzard":44,"reflect":20,"dragon-pulse":36,"haze":20,"toxic":20,"body-sla\
m":36,"aqua-jet":10,"dive":26,"flip-turn":18,"icy-wind":18,"rock-tomb":18,"counter":20,"mirror-coat"\
:20,"aura-sphere":26,"tackle":1,"water-gun":3,"bubble":7,"tail-whip":1,"bite":12,"confusion":10,"bub\
ble-beam":27,"mud-slap":10,"withdraw":6,"defense-curl":20,"take-down":36,"rollout":10,"rage":10,"wat\
er-pulse":15,"zen-headbutt":26,"mud-shot":18,"rain-dance":21,"snowscape":20,"work-up":20,"shell-smas\
h":27,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"foc\
us-punch":20,"bide":20,"mist":20,"flail":20,"endure":20,"liquidation":20,"wave-crash":36,"gyro-ball"\
:20},"8":{"outrage":44,"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"rock-sli\
de":26,"surf":36,"scald":26,"brick-break":26,"double-edge":44,"headbutt":36,"protect":18,"substitute\
":20,"blizzard":44,"reflect":20,"dragon-pulse":36,"haze":20,"toxic":20,"body-slam":36,"aqua-jet":16,\
"dive":26,"flip-turn":18,"icy-wind":18,"rock-tomb":18,"counter":20,"mirror-coat":20,"aura-sphere":26\
,"tackle":16,"water-gun":16,"bubble":16,"tail-whip":16,"bite":16,"confusion":16,"bubble-beam":27,"mu\
d-slap":16,"withdraw":16,"defense-curl":20,"take-down":36,"rollout":16,"rage":16,"water-pulse":16,"z\
en-headbutt":26,"mud-shot":18,"rain-dance":25,"snowscape":20,"work-up":20,"shell-smash":35,"strength\
":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"b\
ide":20,"mist":20,"flail":20,"endure":20,"liquidation":20,"wave-crash":50,"gyro-ball":20},"9":{"outr\
age":44,"dig":36,"earthquake":44,"iron-tail":44,"waterfall":36,"ice-beam":36,"ice-punch":36,"rock-sl\
ide":36,"flash-cannon":36,"surf":36,"scald":36,"dragon-tail":36,"crunch":36,"brick-break":36,"hyper-\
beam":44,"double-edge":44,"headbutt":36,"protect":36,"substitute":36,"blizzard":44,"reflect":36,"dar\
k-pulse":36,"dragon-pulse":36,"haze":36,"toxic":36,"body-slam":36,"aqua-jet":36,"dive":36,"flip-turn\
":36,"icy-wind":36,"bulldoze":36,"rock-tomb":36,"roar":36,"counter":36,"mirror-coat":36,"scary-face"\
:36,"focus-blast":44,"aura-sphere":36,"tackle":36,"water-gun":36,"bubble":36,"tail-whip":36,"bite":3\
6,"confusion":36,"bubble-beam":36,"mud-slap":36,"withdraw":36,"defense-curl":36,"take-down":36,"roll\
out":36,"rage":36,"water-pulse":36,"zen-headbutt":36,"mud-shot":36,"rain-dance":25,"snowscape":20,"w\
ork-up":20,"shell-smash":35,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,\
"seismic-toss":20,"focus-punch":20,"bide":20,"mist":20,"flail":20,"endure":20,"liquidation":20,"wave\
-crash":56,"gyro-ball":20,"giga-impact":36},"10":{"electroweb":18,"string-shot":1,"tackle":1,"bug-bi\
te":9},"11":{"electroweb":18,"string-shot":7,"tackle":7,"bug-bite":9,"harden":7},"12":{"shadow-ball"\
:26,"psychic":36,"mega-drain":10,"u-turn":26,"air-slash":24,"teleport":20,"hyper-beam":44,"double-ed\
ge":44,"headbutt":26,"gust":10,"protect":20,"substitute":20,"roost":20,"reflect":20,"psybeam":16,"so\
lar-beam":44,"bug-buzz":31,"sleep-powder":12,"toxic":20,"aerial-ace":18,"whirlwind":20,"electroweb":\
18,"string-shot":10,"stun-spore":12,"hurricane":44,"energy-ball":36,"tackle":10,"confusion":10,"swif\
t":18,"poison-powder":12,"twister":10,"bug-bite":10,"supersonic":10,"harden":10,"take-down":36,"rage\
":10,"silver-wind":19,"giga-drain":26,"flash":20,"sunny-day":20,"rain-dance":20,"defog":20,"thief":3\
6,"quiver-dance":22,"double-team":20,"rest":20,"psywave":20,"dream-eater":20,"bide":20,"nightmare":2\
0,"endure":20,"morning-sun":20,"giga-impact":20,"venoshock":20},"13":{"poison-sting":1,"electroweb":\
18,"string-shot":1,"bug-bite":9},"14":{"poison-sting":7,"electroweb":18,"string-shot":7,"bug-bite":9\
,"harden":7},"15":{"outrage":38,"mega-drain":10,"sludge-bomb":36,"poison-jab":22,"x-scissor":26,"u-t\
urn":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20\
,"roost":20,"reflect":20,"poison-sting":10,"solar-beam":44,"bug-buzz":36,"swords-dance":20,"agility"\
:25,"toxic":20,"aerial-ace":18,"electroweb":18,"string-shot":10,"peck":10,"swift":18,"pursuit":17,"b\
ug-bite":10,"screech":20,"harden":10,"focus-energy":13,"take-down":36,"fury-attack":10,"rage":13,"as\
surance":26,"silver-wind":18,"giga-drain":26,"flash":20,"sunny-day":20,"defog":20,"thief":36,"cut":2\
0,"twineedle":1,"pin-missile":28,"double-team":20,"rest":20,"bide":20,"endure":20,"cross-poison":20,\
"giga-impact":20,"toxic-spikes":25,"venoshock":23},"16":{"fly":36,"u-turn":26,"air-slash":27,"double\
-edge":44,"headbutt":26,"gust":1,"protect":20,"substitute":20,"roost":17,"reflect":20,"agility":23,"\
toxic":20,"quick-attack":11,"aerial-ace":45,"whirlwind":17,"brave-bird":44,"hurricane":53,"heat-wave\
":36,"tackle":1,"swift":18,"wing-attack":15,"mud-slap":10,"twister":21,"pursuit":10,"sand-attack":3,\
"take-down":36,"rage":10,"sunny-day":20,"rain-dance":20,"defog":20,"thief":36,"work-up":20,"double-t\
eam":20,"rest":20,"sky-attack":20,"bide":20,"endure":20,"steel-wing":20},"17":{"fly":36,"u-turn":26,\
"air-slash":27,"double-edge":44,"headbutt":26,"gust":18,"protect":20,"substitute":20,"roost":18,"ref\
lect":20,"agility":23,"toxic":20,"quick-attack":18,"aerial-ace":45,"whirlwind":18,"brave-bird":44,"h\
urricane":53,"heat-wave":36,"tackle":18,"swift":18,"wing-attack":18,"mud-slap":18,"twister":21,"purs\
uit":18,"sand-attack":18,"take-down":36,"rage":18,"sunny-day":20,"rain-dance":20,"defog":20,"thief":\
36,"work-up":20,"double-team":20,"rest":20,"sky-attack":20,"bide":20,"endure":20,"steel-wing":20},"1\
8":{"fly":36,"u-turn":36,"air-slash":36,"hyper-beam":44,"double-edge":44,"headbutt":36,"gust":36,"pr\
otect":36,"substitute":36,"roost":36,"reflect":36,"agility":36,"toxic":36,"quick-attack":36,"aerial-\
ace":45,"whirlwind":36,"brave-bird":44,"hurricane":38,"heat-wave":36,"tackle":36,"swift":36,"wing-at\
tack":36,"mud-slap":36,"twister":36,"pursuit":36,"sand-attack":36,"take-down":36,"rage":36,"sunny-da\
y":20,"rain-dance":20,"defog":20,"thief":36,"work-up":20,"double-team":20,"rest":20,"sky-attack":1,"\
bide":20,"endure":20,"steel-wing":20,"giga-impact":36},"19":{"shadow-ball":26,"dig":26,"iron-tail":4\
4,"ice-beam":36,"thunderbolt":36,"thunder":44,"sludge-bomb":36,"sucker-punch":19,"crunch":18,"u-turn\
":26,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"thunder-wave":20,"ta\
unt":20,"toxic":20,"body-slam":36,"quick-attack":4,"wild-charge":36,"icy-wind":18,"counter":20,"tack\
le":1,"water-gun":10,"fury-swipes":10,"tail-whip":1,"bite":10,"swift":18,"bubble-beam":18,"mud-slap"\
:10,"pursuit":13,"screech":20,"defense-curl":20,"focus-energy":7,"take-down":30,"rage":10,"flame-whe\
el":18,"zen-headbutt":26,"assurance":19,"charge-beam":10,"sunny-day":20,"rain-dance":20,"thief":36,"\
work-up":20,"cut":20,"hyper-fang":13,"double-team":20,"rest":20,"super-fang":15,"bide":20,"endure":2\
0,"last-resort":20},"20":{"shadow-ball":26,"dig":26,"iron-tail":44,"ice-beam":36,"thunderbolt":36,"t\
hunder":44,"sludge-bomb":36,"sucker-punch":20,"crunch":20,"u-turn":26,"hyper-beam":44,"double-edge":\
38,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"swords-dance":20,"thunder-wave":20,"tau\
nt":20,"toxic":20,"body-slam":36,"quick-attack":20,"wild-charge":36,"icy-wind":20,"roar":20,"counter\
":20,"scary-face":20,"tackle":20,"water-gun":20,"fury-swipes":20,"tail-whip":20,"bite":20,"swift":20\
,"bubble-beam":20,"mud-slap":20,"pursuit":20,"screech":20,"defense-curl":20,"focus-energy":20,"take-\
down":30,"rage":20,"flame-wheel":20,"zen-headbutt":26,"assurance":20,"charge-beam":20,"sunny-day":20\
,"rain-dance":20,"thief":36,"work-up":20,"cut":20,"strength":20,"hyper-fang":13,"double-team":20,"re\
st":20,"super-fang":15,"bide":20,"endure":20,"last-resort":20,"giga-impact":20},"21":{"fly":36,"dril\
l-peck":29,"u-turn":26,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"\
roost":24,"agility":25,"toxic":20,"quick-attack":10,"aerial-ace":15,"whirlwind":20,"scary-face":20,"\
heat-wave":36,"peck":1,"growl":1,"leer":4,"swift":18,"wing-attack":18,"astonish":10,"mud-slap":10,"t\
wister":10,"pursuit":8,"focus-energy":11,"take-down":30,"fury-attack":9,"rage":10,"assurance":8,"sun\
ny-day":20,"rain-dance":20,"defog":20,"thief":36,"work-up":20,"double-team":20,"rest":20,"sky-attack\
":20,"bide":20,"endure":20,"steel-wing":20},"22":{"fly":36,"drill-peck":29,"u-turn":26,"hyper-beam":\
44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"roost":24,"agility":\
25,"toxic":20,"quick-attack":20,"aerial-ace":20,"whirlwind":20,"scary-face":20,"heat-wave":36,"peck"\
:20,"growl":20,"leer":20,"swift":20,"wing-attack":20,"astonish":20,"mud-slap":20,"twister":20,"pursu\
it":20,"focus-energy":20,"take-down":30,"fury-attack":20,"rage":20,"assurance":20,"sunny-day":20,"ra\
in-dance":20,"defog":20,"thief":36,"work-up":20,"double-team":20,"rest":20,"sky-attack":1,"bide":20,\
"endure":20,"steel-wing":20,"giga-impact":20},"23":{"dig":26,"earthquake":44,"iron-tail":44,"rock-sl\
ide":26,"mega-drain":10,"sludge-bomb":33,"poison-jab":24,"sucker-punch":26,"crunch":26,"double-edge"\
:44,"headbutt":26,"protect":20,"substitute":20,"poison-sting":1,"acid":8,"dark-pulse":26,"haze":16,"\
toxic":36,"body-slam":36,"bulldoze":18,"rock-tomb":18,"scary-face":20,"bind":10,"bite":9,"leer":1,"m\
ud-slap":10,"pursuit":10,"screech":17,"disable":20,"take-down":36,"slam":28,"rage":10,"fire-fang":18\
,"giga-drain":26,"mud-shot":18,"sunny-day":20,"rain-dance":20,"thief":36,"strength":20,"leech-life":\
20,"glare":12,"double-team":20,"rest":20,"bide":20,"endure":20,"seed-bomb":20,"scale-shot":20,"toxic\
-spikes":20,"venoshock":20},"24":{"dig":26,"earthquake":44,"iron-tail":44,"rock-slide":26,"mega-drai\
n":22,"sludge-bomb":33,"poison-jab":24,"dragon-tail":22,"sucker-punch":22,"crunch":22,"hyper-beam":4\
4,"double-edge":44,"headbutt":26,"protect":22,"substitute":22,"poison-sting":22,"acid":22,"dark-puls\
e":26,"haze":22,"toxic":36,"body-slam":36,"bulldoze":22,"rock-tomb":22,"scary-face":22,"bind":22,"bi\
te":22,"leer":22,"mud-slap":22,"pursuit":22,"screech":22,"disable":22,"take-down":36,"slam":28,"rage\
":22,"fire-fang":22,"ice-fang":22,"thunder-fang":22,"giga-drain":26,"mud-shot":22,"sunny-day":20,"ra\
in-dance":20,"thief":36,"strength":20,"leech-life":20,"glare":12,"double-team":20,"rest":20,"bide":2\
0,"endure":20,"seed-bomb":20,"pain-split":20,"scale-shot":20,"giga-impact":22,"toxic-spikes":22,"ven\
oshock":22},"25":{"alluring-voice":20,"dig":26,"iron-tail":30,"thunder-punch":26,"thunderbolt":30,"t\
hunder":38,"surf":36,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"r\
eflect":20,"light-screen":18,"play-rough":36,"calm-mind":20,"agility":24,"thunder-wave":4,"toxic":20\
,"body-slam":36,"quick-attack":1,"wild-charge":50,"discharge":32,"counter":20,"electroweb":18,"thund\
er-shock":1,"growl":1,"tail-whip":1,"swift":15,"double-kick":9,"mud-slap":10,"charm":1,"defense-curl\
":20,"take-down":36,"rollout":10,"slam":20,"rage":10,"spark":20,"charge-beam":10,"flash":20,"rain-da\
nce":20,"thief":36,"nasty-plot":1,"strength":20,"mega-punch":20,"mega-kick":20,"volt-tackle":20,"dou\
ble-team":8,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20,"bide":20,"flail":20,"endure":\
20,"electric-terrain":20,"fairy-wind":20,"electro-ball":20},"26":{"alluring-voice":20,"dig":26,"iron\
-tail":30,"thunder-punch":1,"thunderbolt":30,"thunder":38,"surf":36,"dazzling-gleam":26,"brick-break\
":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light\
-screen":1,"play-rough":36,"calm-mind":20,"agility":1,"thunder-wave":1,"toxic":20,"body-slam":36,"qu\
ick-attack":1,"wild-charge":50,"discharge":1,"counter":20,"electroweb":18,"focus-blast":44,"thunder-\
shock":1,"growl":1,"tail-whip":1,"swift":15,"double-kick":9,"mud-slap":10,"charm":1,"defense-curl":2\
0,"take-down":36,"rollout":10,"slam":1,"rage":10,"spark":1,"charge-beam":10,"flash":20,"rain-dance":\
20,"thief":36,"nasty-plot":1,"strength":20,"mega-punch":20,"mega-kick":20,"volt-tackle":20,"double-t\
eam":1,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20,"bide":20,"flail":20,"endure":20,"e\
lectric-terrain":20,"fairy-wind":20,"giga-impact":20,"electro-ball":20},"27":{"dig":20,"earthquake":\
36,"iron-tail":44,"rock-slide":26,"poison-jab":26,"x-scissor":26,"brick-break":26,"double-edge":44,"\
headbutt":26,"protect":24,"substitute":20,"stealth-rock":20,"poison-sting":3,"swords-dance":28,"agil\
ity":27,"toxic":20,"body-slam":36,"aerial-ace":18,"bulldoze":18,"rock-tomb":18,"counter":20,"stone-e\
dge":44,"earth-power":36,"scratch":1,"fury-swipes":16,"swift":11,"low-kick":10,"mud-slap":10,"metal-\
claw":10,"sand-attack":3,"defense-curl":1,"take-down":36,"rollout":7,"slash":17,"rage":10,"mud-shot"\
:18,"sunny-day":20,"sandstorm":37,"thief":36,"work-up":20,"amnesia":20,"cut":20,"strength":20,"night\
-slash":20,"leech-life":20,"double-team":20,"rest":20,"seismic-toss":20,"super-fang":20,"focus-punch\
":20,"bide":20,"flail":20,"endure":20,"gyro-ball":20,"shadow-claw":20,"scorching-sands":20,"high-hor\
sepower":20},"28":{"dig":22,"earthquake":36,"iron-tail":44,"rock-slide":26,"poison-jab":26,"x-scisso\
r":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":24,"substitute":22,"\
stealth-rock":22,"poison-sting":22,"swords-dance":28,"agility":22,"toxic":22,"body-slam":36,"aerial-\
ace":22,"bulldoze":22,"rock-tomb":22,"counter":22,"stone-edge":44,"focus-blast":44,"earth-power":36,\
"scratch":22,"fury-swipes":22,"swift":22,"low-kick":22,"mud-slap":22,"metal-claw":22,"sand-attack":2\
2,"defense-curl":22,"take-down":36,"rollout":22,"slash":22,"rage":22,"mud-shot":22,"sunny-day":20,"s\
andstorm":42,"thief":36,"work-up":20,"amnesia":20,"cut":20,"strength":20,"night-slash":20,"leech-lif\
e":20,"pin-missile":20,"double-team":20,"rest":20,"seismic-toss":20,"super-fang":20,"focus-punch":20\
,"bide":20,"flail":20,"endure":20,"gyro-ball":20,"shadow-claw":20,"giga-impact":22,"scorching-sands"\
:22,"high-horsepower":22},"29":{"dig":26,"iron-tail":44,"ice-beam":36,"thunderbolt":36,"thunder":44,\
"sludge-bomb":36,"poison-jab":26,"crunch":24,"double-edge":44,"headbutt":26,"protect":20,"substitute\
":20,"blizzard":44,"reflect":20,"poison-sting":1,"toxic":18,"body-slam":36,"aerial-ace":18,"counter"\
:20,"earth-power":55,"tackle":1,"scratch":1,"fury-swipes":15,"growl":1,"tail-whip":3,"bite":12,"doub\
le-kick":9,"mud-slap":10,"pursuit":10,"charm":20,"supersonic":20,"disable":20,"defense-curl":20,"foc\
us-energy":20,"take-down":36,"rage":10,"water-pulse":18,"sunny-day":20,"rain-dance":20,"thief":36,"c\
ut":20,"strength":20,"double-team":20,"rest":20,"super-fang":27,"bide":20,"endure":20,"shadow-claw":\
20,"toxic-spikes":20,"venoshock":20},"30":{"dig":26,"iron-tail":44,"ice-beam":36,"thunderbolt":36,"t\
hunder":44,"sludge-bomb":36,"poison-jab":26,"crunch":24,"double-edge":44,"headbutt":26,"protect":20,\
"substitute":20,"blizzard":44,"reflect":20,"poison-sting":16,"toxic":18,"body-slam":36,"aerial-ace":\
18,"counter":20,"earth-power":55,"tackle":16,"scratch":16,"water-gun":16,"fury-swipes":16,"growl":16\
,"tail-whip":16,"bite":16,"double-kick":16,"bubble-beam":18,"mud-slap":16,"pursuit":16,"charm":20,"s\
upersonic":20,"disable":20,"defense-curl":20,"focus-energy":20,"take-down":36,"rage":16,"water-pulse\
":18,"sunny-day":20,"rain-dance":20,"thief":36,"cut":20,"strength":20,"double-team":20,"rest":20,"su\
per-fang":47,"bide":20,"endure":20,"shadow-claw":20,"toxic-spikes":22,"venoshock":20},"31":{"shadow-\
ball":26,"outrage":44,"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-p\
unch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunde\
r":44,"surf":36,"sludge-bomb":36,"poison-jab":26,"dragon-tail":18,"crunch":1,"brick-break":26,"hyper\
-beam":44,"superpower":38,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,\
"stealth-rock":20,"reflect":20,"poison-sting":1,"dragon-pulse":36,"taunt":20,"toxic":1,"body-slam":1\
,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"roar":20,"counter":1,"stone-edge":44,"f\
ocus-blast":44,"earth-power":30,"tackle":1,"scratch":1,"water-gun":10,"fury-swipes":1,"growl":1,"tai\
l-whip":1,"bite":1,"double-kick":1,"bubble-beam":18,"mud-slap":10,"pursuit":10,"charm":20,"supersoni\
c":1,"disable":20,"defense-curl":20,"focus-energy":20,"take-down":36,"rage":10,"water-pulse":18,"hex\
":18,"mud-shot":18,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"thief":36,"cut":20\
,"strength":20,"mega-punch":20,"mega-kick":20,"rock-blast":20,"double-team":20,"rest":20,"seismic-to\
ss":20,"super-fang":20,"pay-day":20,"focus-punch":20,"bide":20,"endure":20,"shadow-claw":20,"giga-im\
pact":20,"scorching-sands":20,"high-horsepower":20,"toxic-spikes":20,"venoshock":20},"32":{"dig":26,\
"iron-tail":44,"ice-beam":36,"thunderbolt":36,"thunder":44,"sludge-bomb":36,"poison-jab":24,"sucker-\
punch":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"reflect":20,"po\
ison-sting":1,"toxic":18,"body-slam":36,"counter":20,"earth-power":55,"tackle":1,"peck":1,"confusion\
":10,"leer":1,"double-kick":9,"mud-slap":10,"supersonic":20,"disable":20,"defense-curl":20,"focus-en\
ergy":3,"take-down":36,"horn-attack":8,"fury-attack":15,"rage":10,"water-pulse":18,"sunny-day":20,"r\
ain-dance":20,"thief":36,"amnesia":20,"cut":20,"strength":20,"double-team":20,"rest":20,"super-fang"\
:20,"bide":20,"thrash":20,"endure":20,"smart-strike":20,"shadow-claw":20,"toxic-spikes":20,"venoshoc\
k":20},"33":{"dig":26,"iron-tail":44,"ice-beam":36,"thunderbolt":36,"thunder":44,"sludge-bomb":36,"p\
oison-jab":24,"sucker-punch":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzar\
d":44,"reflect":20,"poison-sting":16,"toxic":18,"body-slam":36,"counter":20,"earth-power":55,"tackle\
":16,"water-gun":16,"peck":16,"confusion":16,"leer":16,"double-kick":16,"bubble-beam":18,"mud-slap":\
16,"supersonic":20,"disable":20,"defense-curl":20,"focus-energy":16,"take-down":36,"horn-attack":16,\
"fury-attack":16,"rage":16,"water-pulse":18,"sunny-day":20,"rain-dance":20,"thief":36,"amnesia":20,"\
cut":20,"strength":20,"double-team":20,"rest":20,"super-fang":20,"bide":20,"endure":20,"smart-strike\
":20,"shadow-claw":20,"toxic-spikes":22,"venoshock":20},"34":{"shadow-ball":26,"outrage":44,"dig":26\
,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thun\
der-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf":36,"sludge-bomb":\
36,"poison-jab":1,"dragon-tail":18,"sucker-punch":26,"brick-break":26,"hyper-beam":44,"superpower":4\
4,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"stealth-rock":20,"refle\
ct":20,"poison-sting":1,"dragon-pulse":36,"taunt":20,"toxic":1,"body-slam":36,"icy-wind":18,"bulldoz\
e":18,"rock-tomb":18,"roar":20,"counter":1,"stone-edge":44,"megahorn":38,"focus-blast":44,"earth-pow\
er":30,"tackle":1,"water-gun":10,"peck":1,"confusion":10,"leer":1,"double-kick":1,"bubble-beam":18,"\
mud-slap":10,"supersonic":1,"disable":20,"defense-curl":20,"focus-energy":1,"take-down":36,"horn-att\
ack":1,"fury-attack":1,"rage":10,"water-pulse":18,"hex":18,"mud-shot":18,"incinerate":18,"sunny-day"\
:20,"rain-dance":20,"sandstorm":20,"thief":36,"amnesia":20,"cut":20,"strength":20,"mega-punch":20,"m\
ega-kick":20,"rock-blast":20,"double-team":20,"rest":20,"seismic-toss":20,"super-fang":20,"pay-day":\
20,"thrash":1,"focus-punch":20,"bide":20,"endure":20,"smart-strike":20,"shadow-claw":20,"giga-impact\
":20,"scorching-sands":20,"high-horsepower":20,"toxic-spikes":20,"venoshock":20},"35":{"alluring-voi\
ce":20,"shadow-ball":26,"dig":26,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire\
-punch":26,"thunder-punch":26,"fire-blast":44,"thunderbolt":36,"thunder":44,"psychic":30,"dazzling-g\
leam":26,"teleport":20,"brick-break":26,"double-edge":47,"headbutt":26,"tri-attack":26,"protect":20,\
"substitute":20,"blizzard":44,"stealth-rock":20,"reflect":20,"light-screen":40,"psybeam":18,"moonbla\
st":30,"play-rough":36,"solar-beam":44,"calm-mind":21,"thunder-wave":20,"toxic":20,"body-slam":24,"b\
ounce":36,"icy-wind":18,"counter":20,"psyshock":26,"tackle":1,"water-gun":10,"growl":1,"swift":18,"b\
ubble-beam":18,"mud-slap":10,"charm":1,"defense-curl":1,"take-down":36,"rollout":10,"pound":1,"doubl\
e-slap":10,"rage":10,"water-pulse":18,"zen-headbutt":26,"night-shade":18,"fairy-wind":5,"charge-beam\
":10,"incinerate":18,"mystical-fire":26,"soft-boiled":20,"flash":20,"sunny-day":20,"rain-dance":20,"\
thief":36,"work-up":20,"amnesia":16,"splash":1,"strength":20,"mega-punch":20,"mega-kick":20,"sing":1\
,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":\
20,"nightmare":20,"endure":20,"mist":20,"wonder-room":20,"gravity":28,"moonlight":24,"last-resort":2\
0},"36":{"alluring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"flamethrower":36,"ice-beam":3\
6,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"thunderbolt":36,"thunder":44,"p\
sychic":30,"dazzling-gleam":26,"air-slash":26,"teleport":20,"brick-break":26,"hyper-beam":44,"double\
-edge":47,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"blizzard":44,"stealth-rock":20\
,"reflect":20,"light-screen":40,"psybeam":18,"moonblast":30,"play-rough":36,"solar-beam":44,"calm-mi\
nd":21,"thunder-wave":20,"toxic":20,"body-slam":24,"bounce":36,"icy-wind":18,"counter":20,"psyshock"\
:26,"focus-blast":44,"tackle":1,"water-gun":10,"growl":1,"swift":18,"bubble-beam":18,"mud-slap":10,"\
charm":1,"defense-curl":1,"take-down":36,"rollout":10,"pound":1,"double-slap":1,"rage":10,"water-pul\
se":18,"zen-headbutt":26,"night-shade":18,"fairy-wind":5,"charge-beam":10,"incinerate":18,"mystical-\
fire":26,"soft-boiled":20,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"amnesia\
":20,"splash":1,"strength":20,"mega-punch":20,"mega-kick":20,"sing":1,"double-team":20,"rest":20,"se\
ismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"\
mist":20,"wonder-room":20,"gravity":1,"moonlight":1,"last-resort":20,"giga-impact":20},"37":{"dig":2\
6,"iron-tail":44,"flamethrower":30,"flare-blitz":44,"fire-blast":38,"double-edge":44,"headbutt":26,"\
protect":20,"substitute":20,"reflect":20,"dark-pulse":26,"agility":20,"will-o-wisp":14,"toxic":20,"b\
ody-slam":36,"quick-attack":5,"flame-charge":10,"roar":7,"heat-wave":36,"energy-ball":36,"tackle":1,\
"ember":1,"tail-whip":1,"hypnosis":20,"swift":18,"charm":20,"confuse-ray":12,"disable":4,"take-down"\
:36,"rage":10,"flame-wheel":15,"zen-headbutt":26,"fire-spin":12,"hex":21,"extrasensory":28,"incinera\
te":16,"mystical-fire":26,"sunny-day":20,"nasty-plot":9,"double-team":20,"rest":20,"bide":20,"flail"\
:20,"endure":20,"pain-split":20},"38":{"shadow-ball":26,"dig":26,"iron-tail":44,"flamethrower":30,"f\
lare-blitz":44,"fire-blast":38,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitu\
te":20,"reflect":20,"dark-pulse":26,"solar-beam":44,"calm-mind":20,"agility":20,"will-o-wisp":1,"tox\
ic":20,"body-slam":36,"quick-attack":1,"flame-charge":10,"roar":1,"heat-wave":36,"energy-ball":36,"p\
syshock":26,"tackle":1,"ember":1,"tail-whip":1,"hypnosis":1,"swift":18,"charm":20,"confuse-ray":1,"d\
isable":1,"take-down":36,"rage":10,"flame-wheel":15,"zen-headbutt":26,"fire-spin":1,"night-shade":18\
,"hex":21,"extrasensory":1,"incinerate":1,"mystical-fire":26,"sunny-day":20,"nasty-plot":1,"double-t\
eam":20,"rest":20,"dream-eater":20,"bide":20,"flail":20,"endure":20,"pain-split":20,"giga-impact":20\
,"scorching-sands":20},"39":{"alluring-voice":20,"shadow-ball":26,"dig":26,"flamethrower":36,"ice-be\
am":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"thunderbolt":36,"thunder":\
44,"psychic":36,"dazzling-gleam":26,"teleport":20,"brick-break":26,"double-edge":38,"headbutt":26,"t\
ri-attack":26,"protect":20,"substitute":20,"blizzard":44,"stealth-rock":20,"reflect":20,"light-scree\
n":20,"dark-pulse":26,"play-rough":40,"solar-beam":44,"calm-mind":20,"thunder-wave":20,"taunt":20,"t\
oxic":20,"body-slam":22,"wild-charge":36,"bounce":36,"icy-wind":18,"counter":20,"energy-ball":36,"ps\
yshock":26,"water-gun":10,"swift":18,"bubble-beam":18,"mud-slap":10,"screech":20,"charm":1,"disable"\
:1,"defense-curl":1,"take-down":36,"rollout":17,"pound":1,"double-slap":12,"rage":10,"water-pulse":1\
8,"zen-headbutt":26,"charge-beam":10,"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":20,"sand\
storm":20,"self-destruct":36,"thief":36,"covet":8,"work-up":20,"amnesia":20,"nasty-plot":20,"strengt\
h":20,"mega-punch":20,"mega-kick":20,"sing":1,"double-team":20,"rest":18,"seismic-toss":20,"psywave"\
:20,"dream-eater":20,"focus-punch":20,"bide":10,"nightmare":20,"endure":20,"mist":20,"fairy-wind":1,\
"gravity":20,"gyro-ball":20,"last-resort":20},"40":{"alluring-voice":20,"shadow-ball":26,"dig":26,"f\
lamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"thu\
nderbolt":36,"thunder":44,"psychic":36,"dazzling-gleam":26,"teleport":20,"brick-break":26,"hyper-bea\
m":44,"double-edge":38,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"blizzard":44,"ste\
alth-rock":20,"reflect":20,"light-screen":20,"dark-pulse":26,"play-rough":30,"solar-beam":44,"calm-m\
ind":20,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":1,"wild-charge":36,"bounce":36,"icy-wind\
":18,"counter":20,"energy-ball":36,"psyshock":26,"focus-blast":44,"water-gun":10,"swift":18,"bubble-\
beam":18,"mud-slap":10,"screech":20,"charm":1,"disable":1,"defense-curl":1,"take-down":36,"rollout":\
17,"pound":1,"double-slap":1,"rage":10,"water-pulse":18,"zen-headbutt":26,"charge-beam":10,"incinera\
te":18,"flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":36,"thief":36,"covet\
":1,"work-up":20,"amnesia":20,"nasty-plot":20,"strength":20,"mega-punch":20,"mega-kick":20,"sing":1,\
"double-team":20,"rest":1,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":1,\
"nightmare":20,"endure":20,"mist":20,"fairy-wind":1,"magic-room":20,"gravity":20,"gyro-ball":20,"las\
t-resort":20,"giga-impact":20},"41":{"shadow-ball":26,"fly":36,"mega-drain":10,"sludge-bomb":36,"cru\
nch":26,"u-turn":26,"air-slash":33,"double-edge":44,"headbutt":26,"gust":1,"protect":20,"substitute"\
:20,"roost":20,"agility":20,"haze":20,"taunt":20,"toxic":28,"quick-attack":10,"aerial-ace":18,"whirl\
wind":20,"brave-bird":44,"heat-wave":36,"bite":9,"hypnosis":6,"swift":12,"wing-attack":4,"astonish":\
5,"absorb":1,"twister":10,"pursuit":10,"supersonic":1,"confuse-ray":17,"take-down":36,"rage":10,"zen\
-headbutt":26,"assurance":18,"giga-drain":26,"sunny-day":20,"rain-dance":20,"defog":20,"thief":36,"n\
asty-plot":20,"leech-life":1,"double-team":20,"rest":20,"super-fang":20,"bide":20,"endure":20,"steel\
-wing":20,"venoshock":37},"42":{"shadow-ball":26,"fly":36,"mega-drain":22,"sludge-bomb":36,"crunch":\
22,"u-turn":26,"air-slash":33,"hyper-beam":44,"double-edge":44,"headbutt":26,"gust":22,"protect":22,\
"substitute":22,"roost":22,"agility":22,"haze":22,"taunt":22,"toxic":28,"quick-attack":22,"aerial-ac\
e":22,"whirlwind":22,"brave-bird":44,"heat-wave":36,"bite":22,"hypnosis":22,"swift":22,"wing-attack"\
:22,"astonish":22,"absorb":22,"twister":22,"pursuit":22,"screech":22,"supersonic":22,"confuse-ray":2\
2,"take-down":36,"rage":22,"zen-headbutt":26,"assurance":22,"giga-drain":26,"sunny-day":20,"rain-dan\
ce":20,"defog":20,"thief":36,"nasty-plot":20,"leech-life":1,"double-team":20,"rest":20,"super-fang":\
20,"bide":20,"endure":20,"steel-wing":20,"giga-impact":22,"venoshock":43},"43":{"mega-drain":12,"slu\
dge-bomb":36,"dazzling-gleam":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflec\
t":20,"acid":4,"razor-leaf":18,"moonblast":30,"solar-beam":46,"swords-dance":20,"sleep-powder":14,"l\
eech-seed":20,"toxic":24,"stun-spore":13,"energy-ball":36,"poison-powder":12,"absorb":1,"charm":20,"\
growth":1,"take-down":36,"rage":10,"giga-drain":20,"flash":20,"sunny-day":20,"cut":20,"double-team":\
20,"rest":20,"petal-dance":33,"bide":20,"flail":20,"endure":20,"grassy-terrain":32,"seed-bomb":20,"s\
ynthesis":20,"moonlight":27,"venoshock":20},"44":{"mega-drain":21,"sludge-bomb":36,"dazzling-gleam":\
26,"double-edge":44,"headbutt":26,"protect":21,"substitute":21,"reflect":21,"acid":21,"razor-leaf":2\
1,"moonblast":30,"solar-beam":46,"swords-dance":21,"sleep-powder":21,"leech-seed":21,"toxic":24,"stu\
n-spore":21,"energy-ball":36,"poison-powder":21,"absorb":21,"charm":21,"growth":21,"take-down":36,"r\
age":21,"giga-drain":21,"flash":20,"sunny-day":20,"cut":20,"double-team":20,"rest":20,"petal-dance":\
38,"bide":20,"flail":20,"endure":20,"grassy-terrain":38,"seed-bomb":20,"synthesis":20,"moonlight":29\
,"venoshock":21},"45":{"mega-drain":1,"sludge-bomb":36,"dazzling-gleam":26,"hyper-beam":44,"double-e\
dge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"acid":1,"razor-leaf":18,"moonblast"\
:30,"solar-beam":38,"swords-dance":20,"sleep-powder":1,"leech-seed":20,"toxic":1,"body-slam":36,"stu\
n-spore":1,"energy-ball":36,"poison-powder":1,"absorb":1,"charm":20,"growth":1,"take-down":36,"rage"\
:10,"giga-drain":1,"flash":20,"sunny-day":20,"cut":20,"double-team":20,"rest":20,"petal-dance":1,"bi\
de":20,"flail":20,"endure":20,"grassy-terrain":1,"seed-bomb":20,"synthesis":20,"moonlight":1,"giga-i\
mpact":20,"venoshock":20},"46":{"dig":26,"mega-drain":10,"sludge-bomb":36,"x-scissor":31,"brick-brea\
k":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"ps\
ybeam":18,"solar-beam":44,"swords-dance":20,"agility":20,"sleep-powder":2,"leech-seed":20,"toxic":20\
,"body-slam":36,"aerial-ace":18,"counter":20,"string-shot":20,"stun-spore":4,"energy-ball":47,"scrat\
ch":1,"fury-swipes":15,"poison-powder":6,"absorb":1,"pursuit":10,"bug-bite":18,"metal-claw":10,"scre\
ech":20,"growth":12,"take-down":36,"slash":19,"rage":10,"giga-drain":33,"flash":20,"sunny-day":20,"t\
hief":36,"cut":20,"leech-life":11,"double-team":20,"rest":20,"bide":20,"flail":20,"endure":20,"grass\
y-terrain":20,"seed-bomb":20,"synthesis":20,"venoshock":15},"47":{"dig":26,"mega-drain":24,"sludge-b\
omb":36,"x-scissor":31,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":24,\
"substitute":24,"reflect":24,"light-screen":24,"psybeam":24,"solar-beam":44,"swords-dance":24,"agili\
ty":24,"sleep-powder":24,"leech-seed":24,"toxic":24,"body-slam":36,"aerial-ace":24,"counter":24,"str\
ing-shot":24,"stun-spore":24,"energy-ball":47,"scratch":24,"fury-swipes":24,"poison-powder":24,"abso\
rb":24,"pursuit":24,"bug-bite":24,"metal-claw":24,"screech":24,"growth":24,"take-down":36,"slash":24\
,"rage":24,"giga-drain":33,"flash":20,"sunny-day":20,"thief":36,"cut":20,"leech-life":1,"double-team\
":20,"rest":20,"bide":20,"endure":20,"seed-bomb":20,"synthesis":20,"giga-impact":24,"venoshock":24},\
"48":{"psychic":32,"mega-drain":25,"sludge-bomb":36,"double-edge":44,"headbutt":26,"protect":20,"sub\
stitute":20,"reflect":20,"psybeam":17,"solar-beam":44,"bug-buzz":30,"agility":20,"sleep-powder":24,"\
toxic":20,"string-shot":20,"stun-spore":16,"energy-ball":36,"tackle":1,"confusion":11,"swift":18,"po\
ison-powder":13,"bug-bite":18,"screech":20,"supersonic":5,"confuse-ray":20,"disable":1,"take-down":3\
6,"rage":10,"zen-headbutt":37,"night-shade":18,"giga-drain":26,"flash":20,"sunny-day":20,"thief":36,\
"leech-life":17,"double-team":20,"rest":20,"psywave":20,"bide":20,"endure":20,"morning-sun":20,"toxi\
c-spikes":20,"venoshock":20},"49":{"psychic":32,"mega-drain":31,"sludge-bomb":36,"u-turn":31,"air-sl\
ash":31,"teleport":31,"hyper-beam":44,"double-edge":44,"headbutt":31,"gust":31,"protect":31,"substit\
ute":31,"roost":31,"reflect":31,"psybeam":31,"solar-beam":44,"bug-buzz":31,"agility":31,"sleep-powde\
r":31,"toxic":31,"aerial-ace":31,"whirlwind":31,"string-shot":31,"stun-spore":31,"energy-ball":36,"t\
ackle":31,"confusion":31,"swift":31,"poison-powder":31,"twister":31,"bug-bite":31,"screech":31,"supe\
rsonic":31,"confuse-ray":31,"disable":31,"take-down":36,"rage":31,"zen-headbutt":37,"night-shade":31\
,"silver-wind":31,"giga-drain":31,"flash":20,"sunny-day":20,"defog":20,"thief":36,"quiver-dance":1,"\
leech-life":1,"double-team":20,"rest":20,"psywave":20,"dream-eater":20,"bide":20,"endure":20,"mornin\
g-sun":20,"giga-impact":31,"toxic-spikes":31,"venoshock":31},"50":{"dig":17,"earthquake":30,"rock-sl\
ide":26,"sludge-bomb":36,"sucker-punch":20,"double-edge":44,"headbutt":26,"protect":20,"substitute":\
20,"stealth-rock":20,"swords-dance":20,"agility":12,"toxic":20,"body-slam":36,"aerial-ace":18,"bulld\
oze":16,"rock-tomb":18,"stone-edge":44,"earth-power":30,"scratch":1,"fury-swipes":15,"growl":4,"asto\
nish":7,"mud-slap":10,"pursuit":10,"screech":20,"charm":20,"sand-attack":1,"take-down":36,"slash":21\
,"rage":10,"assurance":18,"ancient-power":18,"mud-shot":18,"sunny-day":20,"sandstorm":28,"thief":36,\
"work-up":20,"cut":20,"rock-blast":20,"double-team":20,"rest":20,"bide":20,"endure":20,"shadow-claw"\
:20,"scorching-sands":20},"51":{"dig":26,"earthquake":30,"rock-slide":26,"sludge-bomb":36,"sucker-pu\
nch":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":26,"substitute":26,\
"stealth-rock":26,"swords-dance":26,"agility":26,"toxic":26,"body-slam":36,"aerial-ace":26,"bulldoze\
":26,"rock-tomb":26,"stone-edge":44,"earth-power":30,"scratch":26,"fury-swipes":26,"growl":26,"aston\
ish":26,"mud-slap":26,"pursuit":26,"screech":26,"charm":26,"sand-attack":26,"take-down":36,"slash":2\
6,"rage":26,"assurance":26,"ancient-power":26,"mud-shot":26,"sunny-day":20,"sandstorm":30,"thief":36\
,"work-up":20,"cut":20,"night-slash":1,"rock-blast":20,"double-team":20,"rest":20,"bide":20,"endure"\
:20,"shadow-claw":20,"giga-impact":26,"scorching-sands":26,"high-horsepower":26},"52":{"shadow-ball"\
:26,"dig":26,"iron-tail":44,"thunderbolt":36,"thunder":44,"u-turn":26,"double-edge":44,"headbutt":26\
,"protect":20,"substitute":20,"dark-pulse":26,"play-rough":35,"agility":20,"thunder-wave":20,"taunt"\
:9,"toxic":20,"body-slam":36,"aerial-ace":18,"icy-wind":18,"scratch":1,"water-gun":10,"fury-swipes":\
14,"growl":1,"tail-whip":20,"bite":1,"hypnosis":20,"swift":18,"bubble-beam":18,"mud-slap":10,"metal-\
claw":10,"screech":17,"charm":20,"defense-curl":20,"take-down":36,"slash":27,"rage":10,"water-pulse"\
:18,"assurance":24,"power-gem":26,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,\
"amnesia":20,"nasty-plot":31,"cut":20,"night-slash":49,"double-team":20,"rest":20,"pay-day":12,"drea\
m-eater":20,"bide":20,"sing":20,"flail":20,"nightmare":20,"endure":20,"seed-bomb":20,"pain-split":20\
,"shadow-claw":20,"last-resort":20},"53":{"shadow-ball":28,"dig":28,"iron-tail":44,"thunderbolt":36,\
"thunder":44,"u-turn":28,"hyper-beam":44,"double-edge":44,"headbutt":28,"protect":28,"substitute":28\
,"dark-pulse":28,"play-rough":30,"agility":28,"thunder-wave":28,"taunt":28,"toxic":28,"body-slam":36\
,"aerial-ace":28,"icy-wind":28,"roar":28,"scratch":28,"water-gun":28,"fury-swipes":28,"growl":28,"ta\
il-whip":28,"bite":28,"hypnosis":28,"swift":28,"bubble-beam":28,"mud-slap":28,"metal-claw":28,"scree\
ch":28,"charm":28,"defense-curl":28,"take-down":36,"slash":28,"rage":28,"water-pulse":28,"assurance"\
:28,"power-gem":28,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"amnesia":1,"na\
sty-plot":37,"cut":20,"night-slash":61,"double-team":20,"rest":20,"pay-day":12,"dream-eater":20,"bid\
e":20,"nightmare":20,"endure":20,"seed-bomb":20,"pain-split":20,"shadow-claw":20,"last-resort":28,"g\
iga-impact":28},"54":{"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"surf":36,\
"scald":26,"psychic":36,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20\
,"blizzard":44,"light-screen":20,"psybeam":27,"calm-mind":20,"haze":20,"taunt":20,"toxic":20,"body-s\
lam":36,"dive":26,"flip-turn":18,"aerial-ace":18,"icy-wind":18,"counter":20,"psyshock":26,"scratch":\
1,"water-gun":3,"fury-swipes":9,"bubble":1,"tail-whip":1,"confusion":6,"hypnosis":18,"swift":18,"bub\
ble-beam":18,"low-kick":10,"mud-slap":10,"screech":21,"confuse-ray":20,"disable":10,"take-down":36,"\
rage":10,"water-pulse":11,"zen-headbutt":18,"vacuum-wave":10,"mud-shot":18,"flash":20,"rain-dance":2\
0,"snowscape":20,"thief":36,"amnesia":34,"nasty-plot":20,"strength":20,"mega-punch":20,"mega-kick":2\
0,"double-team":20,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20,"bide":20,"endure":20,"\
wonder-room":39,"liquidation":20,"shadow-claw":20},"55":{"dig":33,"iron-tail":44,"waterfall":33,"ice\
-beam":36,"ice-punch":33,"surf":36,"scald":33,"psychic":36,"brick-break":33,"hyper-beam":44,"double-\
edge":44,"headbutt":33,"protect":33,"substitute":33,"blizzard":44,"light-screen":33,"psybeam":33,"ca\
lm-mind":33,"haze":33,"taunt":33,"toxic":33,"body-slam":36,"aqua-jet":33,"dive":33,"flip-turn":33,"a\
erial-ace":33,"icy-wind":33,"counter":33,"psyshock":33,"focus-blast":44,"scratch":33,"water-gun":33,\
"fury-swipes":33,"bubble":33,"tail-whip":33,"confusion":33,"hypnosis":33,"swift":33,"bubble-beam":33\
,"low-kick":33,"mud-slap":33,"screech":33,"charm":33,"confuse-ray":33,"disable":33,"take-down":36,"r\
age":33,"water-pulse":33,"zen-headbutt":33,"power-gem":33,"vacuum-wave":33,"mud-shot":33,"flash":20,\
"rain-dance":20,"snowscape":20,"thief":36,"amnesia":36,"nasty-plot":20,"strength":20,"mega-punch":20\
,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20,"bide":20\
,"endure":20,"wonder-room":45,"liquidation":20,"shadow-claw":20,"giga-impact":33},"56":{"outrage":40\
,"dig":26,"earthquake":44,"iron-tail":44,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"rock-sli\
de":26,"thunderbolt":36,"thunder":44,"poison-jab":26,"u-turn":29,"brick-break":26,"double-edge":44,"\
headbutt":26,"protect":20,"substitute":20,"bulk-up":20,"taunt":8,"toxic":20,"body-slam":36,"aerial-a\
ce":18,"bulldoze":18,"rock-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"close-combat":38,"\
focus-blast":44,"scratch":1,"fury-swipes":5,"leer":1,"swift":18,"karate-chop":8,"low-kick":1,"mud-sl\
ap":8,"pursuit":12,"screech":21,"defense-curl":20,"focus-energy":1,"take-down":36,"rage":10,"assuran\
ce":25,"vacuum-wave":10,"sunny-day":20,"rain-dance":20,"thief":36,"covet":1,"work-up":20,"meditate":\
20,"strength":20,"mega-punch":20,"night-slash":20,"mega-kick":20,"double-team":20,"rest":20,"seismic\
-toss":12,"pay-day":20,"thrash":29,"focus-punch":20,"bide":20,"endure":20,"seed-bomb":20,"shadow-cla\
w":20},"57":{"outrage":40,"dig":28,"earthquake":44,"iron-tail":44,"ice-punch":28,"fire-punch":28,"th\
under-punch":28,"rock-slide":28,"thunderbolt":36,"thunder":44,"poison-jab":28,"u-turn":29,"brick-bre\
ak":28,"hyper-beam":44,"double-edge":44,"headbutt":28,"protect":28,"substitute":28,"stealth-rock":28\
,"bulk-up":28,"taunt":28,"toxic":28,"body-slam":36,"aerial-ace":28,"bulldoze":28,"rock-tomb":28,"cou\
nter":28,"scary-face":28,"stone-edge":44,"close-combat":38,"focus-blast":44,"scratch":28,"fury-swipe\
s":28,"leer":28,"swift":28,"karate-chop":28,"low-kick":28,"mud-slap":28,"pursuit":28,"screech":28,"d\
efense-curl":28,"focus-energy":28,"take-down":36,"rage":28,"assurance":28,"vacuum-wave":28,"sunny-da\
y":20,"rain-dance":20,"thief":36,"covet":1,"work-up":20,"strength":20,"mega-punch":20,"mega-kick":20\
,"double-team":20,"rest":20,"seismic-toss":12,"pay-day":20,"thrash":30,"focus-punch":20,"bide":20,"e\
ndure":20,"seed-bomb":20,"shadow-claw":20,"giga-impact":28},"58":{"outrage":38,"dig":26,"iron-tail":\
44,"flamethrower":30,"flare-blitz":38,"fire-blast":44,"crunch":28,"double-edge":44,"headbutt":26,"pr\
otect":20,"substitute":20,"reflect":20,"play-rough":35,"agility":20,"will-o-wisp":20,"toxic":20,"bod\
y-slam":36,"wild-charge":36,"flame-charge":10,"aerial-ace":18,"roar":1,"scary-face":20,"close-combat\
":44,"heat-wave":30,"ember":1,"bite":1,"leer":1,"swift":18,"double-kick":10,"mud-slap":10,"charm":20\
,"take-down":30,"rage":10,"flame-wheel":12,"fire-fang":21,"thunder-fang":18,"fire-spin":10,"dragon-r\
age":10,"dragon-breath":18,"incinerate":18,"sunny-day":20,"thief":36,"strength":20,"double-team":20,\
"rest":20,"bide":20,"thrash":20,"endure":20,"morning-sun":20},"59":{"outrage":38,"dig":26,"iron-tail\
":44,"flamethrower":30,"flare-blitz":38,"fire-blast":44,"crunch":1,"teleport":20,"hyper-beam":44,"su\
perpower":44,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"dragon-pulse"\
:36,"play-rough":30,"solar-beam":44,"agility":1,"will-o-wisp":20,"toxic":20,"body-slam":36,"extreme-\
speed":1,"wild-charge":36,"flame-charge":10,"aerial-ace":18,"bulldoze":18,"roar":1,"scary-face":20,"\
close-combat":44,"heat-wave":30,"ember":1,"bite":1,"leer":1,"swift":18,"double-kick":10,"mud-slap":1\
0,"charm":20,"take-down":30,"rage":10,"flame-wheel":1,"fire-fang":1,"thunder-fang":1,"fire-spin":10,\
"dragon-rage":10,"dragon-breath":18,"incinerate":18,"sunny-day":20,"thief":36,"strength":20,"double-\
team":20,"rest":20,"bide":20,"thrash":20,"endure":20,"morning-sun":20,"giga-impact":20,"scorching-sa\
nds":20},"60":{"dig":26,"waterfall":26,"ice-beam":36,"surf":36,"scald":26,"psychic":36,"double-edge"\
:54,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"haze":20,"toxic":20,"body-slam":21,"di\
ve":26,"icy-wind":18,"bulldoze":18,"earth-power":36,"water-gun":1,"bubble":1,"hypnosis":1,"swift":18\
,"bubble-beam":18,"low-kick":26,"mud-slap":10,"defense-curl":20,"take-down":36,"pound":4,"double-sla\
p":15,"rage":10,"water-pulse":18,"mud-shot":12,"rain-dance":18,"snowscape":20,"thief":36,"amnesia":3\
8,"splash":20,"double-team":20,"rest":20,"psywave":20,"focus-punch":20,"bide":20,"mist":20,"endure":\
20,"liquidation":20},"61":{"dig":26,"earthquake":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"sur\
f":36,"scald":26,"psychic":36,"brick-break":26,"double-edge":54,"headbutt":26,"protect":25,"substitu\
te":25,"blizzard":44,"haze":25,"toxic":25,"body-slam":25,"dive":26,"icy-wind":25,"bulldoze":25,"coun\
ter":25,"earth-power":36,"water-gun":25,"bubble":25,"hypnosis":25,"swift":25,"bubble-beam":25,"low-k\
ick":26,"mud-slap":25,"defense-curl":25,"take-down":36,"pound":25,"double-slap":25,"rage":25,"water-\
pulse":25,"mud-shot":25,"rain-dance":18,"snowscape":20,"thief":36,"amnesia":41,"splash":20,"strength\
":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"focus\
-punch":20,"bide":20,"mist":20,"endure":20,"liquidation":20},"62":{"dig":26,"earthquake":44,"waterfa\
ll":26,"ice-beam":36,"ice-punch":26,"rock-slide":26,"surf":36,"scald":26,"psychic":36,"poison-jab":2\
6,"brick-break":26,"hyper-beam":44,"superpower":57,"double-edge":38,"headbutt":26,"protect":20,"subs\
titute":20,"blizzard":44,"bulk-up":1,"haze":1,"taunt":20,"toxic":20,"body-slam":1,"dive":26,"icy-win\
d":18,"bulldoze":18,"rock-tomb":18,"circle-throw":1,"counter":20,"scary-face":20,"close-combat":44,"\
focus-blast":44,"earth-power":30,"water-gun":1,"bubble":1,"hypnosis":1,"swift":18,"bubble-beam":1,"l\
ow-kick":26,"mud-slap":10,"defense-curl":20,"take-down":36,"pound":1,"double-slap":1,"rage":10,"wate\
r-pulse":18,"vacuum-wave":10,"mud-shot":1,"rain-dance":1,"snowscape":20,"thief":36,"work-up":20,"amn\
esia":20,"splash":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismi\
c-toss":20,"psywave":20,"focus-punch":20,"bide":20,"mist":1,"endure":20,"liquidation":20,"giga-impac\
t":20,"high-horsepower":20},"63":{"shadow-ball":26,"iron-tail":44,"ice-punch":26,"fire-punch":26,"th\
under-punch":26,"psychic":36,"dazzling-gleam":26,"teleport":1,"double-edge":44,"headbutt":26,"tri-at\
tack":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"calm-mind":20,"thunder-wave":2\
0,"taunt":20,"toxic":20,"body-slam":36,"counter":20,"energy-ball":36,"psyshock":26,"confusion":10,"s\
wift":18,"take-down":36,"rage":10,"zen-headbutt":26,"charge-beam":10,"flash":20,"sunny-day":20,"rain\
-dance":20,"thief":36,"barrier":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismi\
c-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"psyc\
hic-terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"gravity":20},"64":{"shadow-ball":2\
6,"dig":26,"iron-tail":44,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"psychic":35,"dazzling-g\
leam":26,"teleport":16,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"substitute":26,"\
recover":25,"reflect":16,"light-screen":20,"psybeam":16,"calm-mind":16,"thunder-wave":20,"taunt":20,\
"toxic":20,"body-slam":36,"counter":20,"energy-ball":36,"psyshock":30,"confusion":16,"hypnosis":16,"\
swift":18,"disable":16,"take-down":36,"rage":16,"zen-headbutt":25,"night-shade":19,"charge-beam":16,\
"flash":1,"sunny-day":20,"rain-dance":20,"thief":36,"mega-punch":20,"mega-kick":20,"kinesis":1,"doub\
le-team":20,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"ni\
ghtmare":20,"endure":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"gravi\
ty":20},"65":{"shadow-ball":26,"dig":26,"iron-tail":44,"ice-punch":26,"fire-punch":26,"thunder-punch\
":26,"psychic":35,"dazzling-gleam":26,"teleport":1,"hyper-beam":44,"double-edge":44,"headbutt":26,"t\
ri-attack":26,"protect":20,"substitute":26,"recover":25,"reflect":10,"light-screen":20,"psybeam":1,"\
calm-mind":1,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"counter":20,"energy-ball":36,"p\
syshock":30,"focus-blast":44,"confusion":1,"hypnosis":6,"swift":18,"disable":1,"take-down":36,"rage"\
:10,"zen-headbutt":25,"night-shade":19,"charge-beam":10,"flash":1,"sunny-day":20,"rain-dance":20,"th\
ief":36,"barrier":1,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"kinesis":1,"double-team":20,"res\
t":20,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"nightmare":20,"end\
ure":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"gravity":20,"giga-imp\
act":20},"66":{"dig":26,"earthquake":44,"flamethrower":36,"ice-punch":26,"fire-punch":26,"thunder-pu\
nch":26,"fire-blast":44,"rock-slide":26,"poison-jab":26,"brick-break":21,"superpower":38,"double-edg\
e":38,"headbutt":26,"protect":20,"substitute":20,"light-screen":20,"bulk-up":25,"toxic":20,"body-sla\
m":36,"mach-punch":22,"bulldoze":18,"rock-tomb":18,"counter":20,"scary-face":20,"close-combat":43,"f\
ocus-blast":44,"tackle":1,"leer":1,"karate-chop":1,"low-kick":1,"mud-slap":10,"focus-energy":3,"take\
-down":36,"rage":10,"vacuum-wave":10,"incinerate":18,"sunny-day":20,"rain-dance":20,"thief":36,"work\
-up":20,"meditate":20,"strength":29,"mega-punch":20,"mega-kick":20,"rolling-kick":20,"double-team":2\
0,"rest":20,"seismic-toss":12,"focus-punch":20,"bide":8,"endure":20},"67":{"dig":28,"earthquake":44,\
"flamethrower":36,"ice-punch":28,"fire-punch":28,"thunder-punch":28,"fire-blast":44,"rock-slide":28,\
"poison-jab":28,"brick-break":28,"superpower":38,"double-edge":38,"headbutt":28,"protect":28,"substi\
tute":28,"light-screen":28,"bulk-up":28,"toxic":28,"body-slam":36,"mach-punch":28,"bulldoze":28,"roc\
k-tomb":28,"counter":28,"scary-face":28,"close-combat":43,"focus-blast":44,"tackle":28,"leer":28,"ka\
rate-chop":28,"low-kick":28,"mud-slap":28,"focus-energy":28,"take-down":36,"rage":28,"vacuum-wave":2\
8,"incinerate":28,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"strength":31,"mega-punch":\
20,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":12,"focus-punch":20,"bide":1,"endure":20\
},"68":{"dig":26,"earthquake":44,"flamethrower":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26\
,"fire-blast":44,"rock-slide":26,"poison-jab":26,"brick-break":21,"hyper-beam":44,"superpower":38,"d\
ouble-edge":38,"headbutt":26,"protect":20,"substitute":20,"light-screen":20,"bulk-up":25,"toxic":20,\
"body-slam":36,"mach-punch":22,"bulldoze":18,"rock-tomb":18,"counter":1,"scary-face":20,"stone-edge"\
:44,"close-combat":43,"focus-blast":44,"tackle":1,"leer":1,"karate-chop":1,"low-kick":1,"mud-slap":1\
0,"focus-energy":1,"take-down":36,"rage":10,"assurance":18,"vacuum-wave":10,"incinerate":18,"sunny-d\
ay":20,"rain-dance":20,"thief":36,"work-up":20,"strength":1,"mega-punch":20,"mega-kick":20,"rock-bla\
st":20,"double-team":20,"rest":20,"seismic-toss":12,"focus-punch":20,"bide":1,"endure":20,"giga-impa\
ct":20,"high-horsepower":20},"69":{"mega-drain":10,"sludge-bomb":36,"poison-jab":26,"sucker-punch":2\
6,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"acid":12,"razor-leaf":22\
,"power-whip":52,"solar-beam":44,"swords-dance":20,"sleep-powder":13,"toxic":20,"stun-spore":17,"ene\
rgy-ball":36,"vine-whip":1,"bind":10,"poison-powder":15,"growth":1,"take-down":36,"slam":30,"rage":1\
0,"giga-drain":26,"flash":20,"sunny-day":20,"thief":36,"cut":20,"leech-life":20,"double-team":20,"re\
st":20,"bide":20,"endure":20,"grassy-terrain":20,"seed-bomb":20,"synthesis":20,"toxic-spikes":26,"ve\
noshock":20},"70":{"mega-drain":21,"sludge-bomb":36,"poison-jab":26,"sucker-punch":26,"double-edge":\
44,"headbutt":26,"protect":21,"substitute":21,"reflect":21,"acid":21,"razor-leaf":22,"power-whip":52\
,"solar-beam":44,"swords-dance":21,"sleep-powder":21,"toxic":21,"body-slam":36,"stun-spore":21,"ener\
gy-ball":36,"vine-whip":21,"bind":21,"swift":21,"poison-powder":21,"bug-bite":21,"growth":21,"take-d\
own":36,"slam":30,"rage":21,"giga-drain":26,"flash":20,"sunny-day":20,"thief":36,"cut":20,"leech-lif\
e":20,"double-team":20,"rest":20,"bide":20,"endure":20,"grassy-terrain":20,"seed-bomb":20,"synthesis\
":20,"morning-sun":21,"toxic-spikes":26,"venoshock":21},"71":{"mega-drain":10,"sludge-bomb":36,"pois\
on-jab":1,"sucker-punch":1,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":\
20,"reflect":20,"acid":1,"razor-leaf":1,"power-whip":38,"solar-beam":44,"swords-dance":1,"sleep-powd\
er":1,"toxic":20,"body-slam":36,"scary-face":20,"stun-spore":1,"energy-ball":36,"vine-whip":1,"bind"\
:10,"swift":18,"poison-powder":1,"bug-bite":18,"growth":1,"take-down":36,"slam":1,"rage":10,"giga-dr\
ain":26,"flash":20,"sunny-day":20,"thief":36,"cut":20,"leaf-blade":44,"leech-life":1,"double-team":2\
0,"rest":20,"bide":20,"endure":20,"grassy-terrain":20,"seed-bomb":20,"synthesis":20,"morning-sun":20\
,"giga-impact":20,"toxic-spikes":26,"venoshock":20},"72":{"waterfall":26,"ice-beam":36,"surf":30,"sc\
ald":26,"mega-drain":10,"sludge-bomb":36,"poison-jab":25,"dazzling-gleam":26,"double-edge":44,"headb\
utt":26,"protect":20,"substitute":20,"blizzard":44,"reflect":20,"poison-sting":1,"acid":1,"swords-da\
nce":20,"haze":20,"toxic":20,"dive":26,"flip-turn":18,"icy-wind":18,"mirror-coat":20,"water-gun":1,"\
bubble":6,"bind":10,"swift":18,"bubble-beam":18,"aurora-beam":18,"screech":20,"supersonic":4,"confus\
e-ray":20,"take-down":36,"rage":10,"water-pulse":11,"hex":18,"giga-drain":26,"mud-shot":18,"rain-dan\
ce":20,"snowscape":20,"thief":36,"acid-armor":32,"barrier":26,"cut":20,"double-team":20,"rest":20,"b\
ide":20,"endure":20,"liquidation":20,"toxic-spikes":13,"venoshock":20},"73":{"waterfall":30,"ice-bea\
m":36,"surf":30,"scald":30,"mega-drain":30,"sludge-bomb":36,"poison-jab":30,"dazzling-gleam":30,"hyp\
er-beam":44,"double-edge":44,"headbutt":30,"protect":30,"substitute":30,"blizzard":44,"reflect":30,"\
poison-sting":30,"acid":30,"swords-dance":30,"haze":30,"toxic":30,"dive":30,"flip-turn":30,"icy-wind\
":30,"mirror-coat":30,"scary-face":30,"water-gun":30,"bubble":30,"bind":30,"swift":30,"bubble-beam":\
30,"aurora-beam":30,"screech":30,"supersonic":30,"confuse-ray":30,"take-down":36,"rage":30,"water-pu\
lse":30,"hex":30,"giga-drain":30,"mud-shot":30,"rain-dance":20,"snowscape":20,"thief":36,"acid-armor\
":34,"barrier":26,"cut":20,"double-team":20,"rest":20,"bide":20,"endure":20,"liquidation":20,"giga-i\
mpact":30,"reflect-type":30,"toxic-spikes":30,"venoshock":30},"74":{"dig":26,"earthquake":30,"flamet\
hrower":36,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":21,"sucker-punch":26,"bri\
ck-break":26,"superpower":44,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"rock-throw\
":9,"stealth-rock":12,"toxic":20,"body-slam":36,"bulldoze":12,"rock-tomb":18,"counter":20,"scary-fac\
e":20,"stone-edge":39,"earth-power":36,"tackle":1,"mud-slap":9,"sand-attack":3,"harden":12,"defense-\
curl":1,"take-down":30,"rollout":1,"rage":10,"ancient-power":18,"mud-shot":18,"incinerate":18,"sunny\
-day":20,"sandstorm":4,"self-destruct":21,"explosion":41,"rock-polish":6,"strength":20,"mega-punch":\
20,"rock-blast":22,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"bide":6,"flail":20\
,"endure":20,"mean-look":20,"gyro-ball":20,"high-horsepower":20},"75":{"dig":26,"earthquake":30,"fla\
methrower":36,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":25,"sucker-punch":26,"\
brick-break":26,"superpower":44,"double-edge":38,"headbutt":26,"protect":25,"substitute":25,"rock-th\
row":25,"stealth-rock":25,"toxic":25,"body-slam":36,"bulldoze":25,"rock-tomb":25,"counter":25,"scary\
-face":25,"stone-edge":39,"focus-blast":44,"earth-power":36,"tackle":25,"mud-slap":25,"sand-attack":\
25,"harden":25,"defense-curl":25,"take-down":30,"rollout":25,"rage":25,"ancient-power":25,"mud-shot"\
:25,"incinerate":25,"sunny-day":20,"sandstorm":4,"self-destruct":21,"explosion":53,"rock-polish":1,"\
strength":20,"mega-punch":20,"rock-blast":22,"double-team":20,"rest":20,"seismic-toss":20,"focus-pun\
ch":20,"bide":1,"flail":20,"endure":20,"mean-look":20,"gyro-ball":20,"high-horsepower":25},"76":{"di\
g":26,"earthquake":30,"flamethrower":36,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-sli\
de":21,"sucker-punch":26,"brick-break":26,"hyper-beam":44,"superpower":44,"double-edge":38,"headbutt\
":26,"protect":20,"substitute":20,"rock-throw":1,"stealth-rock":12,"toxic":20,"body-slam":36,"bulldo\
ze":12,"rock-tomb":18,"roar":20,"counter":20,"scary-face":20,"stone-edge":39,"focus-blast":44,"earth\
-power":36,"tackle":1,"mud-slap":9,"sand-attack":1,"harden":12,"defense-curl":1,"take-down":30,"roll\
out":1,"rage":10,"ancient-power":18,"mud-shot":18,"incinerate":18,"sunny-day":20,"sandstorm":4,"self\
-destruct":21,"explosion":53,"rock-polish":1,"strength":20,"mega-punch":1,"mega-kick":20,"rock-blast\
":22,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"bide":1,"flail":20,"endure":20,"\
mean-look":20,"gyro-ball":20,"giga-impact":20,"high-horsepower":20},"77":{"iron-tail":44,"flamethrow\
er":36,"flare-blitz":46,"fire-blast":38,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,\
"reflect":20,"play-rough":36,"solar-beam":44,"agility":20,"will-o-wisp":20,"toxic":20,"body-slam":36\
,"quick-attack":1,"wild-charge":36,"flame-charge":15,"bounce":42,"heat-wave":36,"tackle":1,"ember":1\
,"growl":1,"tail-whip":1,"hypnosis":21,"swift":18,"double-kick":15,"low-kick":10,"charm":20,"take-do\
wn":30,"stomp":17,"rage":10,"flame-wheel":13,"fire-spin":24,"incinerate":18,"mystical-fire":26,"sunn\
y-day":20,"strength":20,"double-team":20,"rest":20,"bide":20,"thrash":20,"endure":20,"morning-sun":2\
0,"high-horsepower":20},"78":{"iron-tail":44,"flamethrower":40,"flare-blitz":46,"fire-blast":40,"poi\
son-jab":40,"hyper-beam":44,"double-edge":40,"headbutt":40,"protect":40,"substitute":40,"reflect":40\
,"play-rough":40,"solar-beam":44,"swords-dance":40,"agility":40,"will-o-wisp":40,"toxic":40,"body-sl\
am":40,"quick-attack":40,"wild-charge":40,"flame-charge":40,"bounce":42,"megahorn":40,"heat-wave":40\
,"tackle":40,"ember":40,"growl":40,"tail-whip":40,"hypnosis":40,"swift":40,"double-kick":40,"low-kic\
k":40,"charm":40,"take-down":40,"stomp":40,"fury-attack":40,"rage":40,"flame-wheel":40,"fire-spin":4\
0,"incinerate":40,"mystical-fire":40,"sunny-day":20,"strength":20,"double-team":20,"rest":20,"pay-da\
y":20,"bide":20,"endure":20,"morning-sun":20,"smart-strike":20,"giga-impact":40,"scorching-sands":40\
,"high-horsepower":40},"79":{"shadow-ball":26,"dig":26,"earthquake":44,"iron-tail":44,"waterfall":26\
,"flamethrower":36,"ice-beam":36,"fire-blast":44,"surf":30,"scald":26,"psychic":36,"teleport":20,"do\
uble-edge":44,"headbutt":21,"tri-attack":26,"protect":20,"substitute":20,"blizzard":44,"reflect":20,\
"light-screen":20,"psybeam":18,"calm-mind":20,"thunder-wave":20,"toxic":20,"body-slam":36,"dive":26,\
"icy-wind":18,"bulldoze":18,"psyshock":26,"tackle":1,"water-gun":6,"growl":3,"confusion":1,"swift":1\
8,"bubble-beam":18,"mud-slap":10,"disable":15,"take-down":36,"stomp":18,"rage":10,"water-pulse":18,"\
zen-headbutt":24,"mud-shot":18,"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":42,"snowscape"\
:20,"amnesia":27,"strength":20,"slack-off":33,"double-team":20,"rest":30,"psywave":20,"pay-day":20,"\
dream-eater":20,"bide":20,"nightmare":20,"endure":20,"mean-look":20,"psychic-terrain":20,"trick-room\
":20,"wonder-room":20,"liquidation":20},"80":{"shadow-ball":37,"dig":37,"earthquake":44,"iron-tail":\
44,"waterfall":37,"flamethrower":37,"ice-beam":37,"ice-punch":37,"fire-blast":44,"surf":37,"scald":3\
7,"psychic":37,"teleport":37,"brick-break":37,"hyper-beam":44,"double-edge":44,"headbutt":37,"tri-at\
tack":37,"protect":37,"substitute":37,"blizzard":44,"reflect":37,"light-screen":37,"psybeam":37,"cal\
m-mind":37,"thunder-wave":37,"toxic":37,"body-slam":37,"dive":37,"aerial-ace":37,"icy-wind":37,"bull\
doze":37,"counter":37,"psyshock":37,"focus-blast":44,"tackle":37,"water-gun":37,"growl":37,"confusio\
n":37,"swift":37,"bubble-beam":37,"mud-slap":37,"disable":37,"withdraw":37,"take-down":37,"stomp":37\
,"rage":37,"water-pulse":37,"zen-headbutt":37,"mud-shot":37,"incinerate":37,"flash":20,"sunny-day":2\
0,"rain-dance":46,"snowscape":20,"amnesia":27,"nasty-plot":20,"strength":20,"mega-punch":20,"mega-ki\
ck":20,"slack-off":33,"double-team":20,"rest":30,"seismic-toss":20,"psywave":20,"pay-day":20,"dream-\
eater":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"mean-look":20,"psychic-terrain":20,\
"trick-room":20,"wonder-room":20,"liquidation":20,"giga-impact":37},"81":{"thunderbolt":30,"thunder"\
:43,"flash-cannon":25,"teleport":20,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"ref\
lect":20,"light-screen":13,"thunder-wave":7,"toxic":20,"wild-charge":36,"discharge":36,"electroweb":\
18,"tackle":1,"thunder-shock":1,"swift":33,"screech":24,"supersonic":1,"confuse-ray":20,"take-down":\
36,"rollout":10,"rage":10,"spark":18,"charge-beam":10,"flash":20,"sunny-day":20,"rain-dance":20,"san\
dstorm":20,"explosion":44,"sonic-boom":11,"double-team":20,"rest":20,"bide":20,"endure":20,"electric\
-terrain":20,"gravity":20,"volt-switch":20,"gyro-ball":20,"electro-ball":12},"82":{"thunderbolt":30,\
"thunder":43,"flash-cannon":30,"teleport":30,"hyper-beam":44,"double-edge":44,"headbutt":30,"tri-att\
ack":30,"protect":30,"substitute":30,"reflect":30,"light-screen":30,"thunder-wave":30,"toxic":30,"wi\
ld-charge":36,"discharge":36,"electroweb":30,"tackle":30,"thunder-shock":30,"swift":33,"screech":30,\
"supersonic":30,"confuse-ray":30,"take-down":36,"rollout":30,"rage":30,"spark":30,"charge-beam":30,"\
flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"explosion":44,"sonic-boom":1,"double-team":\
20,"rest":20,"bide":20,"endure":20,"electric-terrain":20,"gravity":20,"volt-switch":20,"gyro-ball":2\
0,"giga-impact":30,"electro-ball":30},"83":{"fly":36,"iron-tail":44,"poison-jab":1,"u-turn":26,"air-\
slash":31,"double-edge":44,"headbutt":26,"gust":10,"protect":20,"substitute":20,"roost":20,"reflect"\
:20,"razor-leaf":13,"swords-dance":23,"agility":22,"toxic":20,"body-slam":36,"quick-attack":1,"aeria\
l-ace":9,"whirlwind":20,"close-combat":44,"brave-bird":38,"heat-wave":36,"peck":1,"leer":1,"swift":1\
8,"mud-slap":10,"twister":10,"sand-attack":1,"focus-energy":4,"take-down":36,"slash":19,"fury-attack\
":7,"rage":10,"sunny-day":20,"defog":20,"thief":36,"work-up":20,"cut":9,"leaf-blade":55,"night-slash\
":33,"double-team":20,"rest":20,"sky-attack":40,"bide":20,"flail":20,"endure":20,"steel-wing":20,"la\
st-resort":20},"84":{"fly":36,"drill-peck":27,"double-edge":44,"headbutt":26,"tri-attack":21,"protec\
t":20,"substitute":20,"roost":20,"reflect":20,"swords-dance":32,"agility":22,"haze":20,"toxic":20,"b\
ody-slam":36,"quick-attack":5,"aerial-ace":18,"whirlwind":20,"brave-bird":44,"peck":1,"growl":1,"lee\
r":8,"swift":18,"wing-attack":15,"low-kick":10,"mud-slap":10,"pursuit":9,"supersonic":20,"take-down"\
:36,"fury-attack":9,"rage":8,"assurance":18,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"\
jump-kick":38,"double-team":20,"rest":20,"thrash":43,"sky-attack":20,"bide":20,"flail":20,"endure":2\
0,"steel-wing":20},"85":{"fly":36,"drill-peck":31,"hyper-beam":44,"double-edge":44,"headbutt":31,"tr\
i-attack":31,"protect":31,"substitute":31,"roost":31,"reflect":31,"swords-dance":32,"agility":31,"ha\
ze":31,"taunt":31,"toxic":31,"body-slam":36,"quick-attack":31,"aerial-ace":31,"whirlwind":31,"scary-\
face":31,"brave-bird":44,"peck":31,"growl":31,"leer":31,"swift":31,"wing-attack":31,"low-kick":31,"m\
ud-slap":31,"pursuit":31,"supersonic":31,"take-down":36,"fury-attack":31,"rage":31,"assurance":31,"s\
unny-day":20,"rain-dance":20,"thief":36,"work-up":20,"jump-kick":43,"double-team":20,"rest":20,"thra\
sh":50,"sky-attack":20,"bide":20,"flail":20,"endure":20,"steel-wing":20,"giga-impact":31},"86":{"iro\
n-tail":44,"waterfall":32,"ice-beam":37,"surf":36,"double-edge":50,"headbutt":1,"protect":20,"substi\
tute":20,"ice-shard":16,"blizzard":44,"lick":10,"haze":20,"toxic":20,"body-slam":36,"aqua-jet":12,"d\
ive":41,"flip-turn":18,"icy-wind":11,"megahorn":44,"water-gun":7,"peck":10,"growl":3,"bubble-beam":1\
8,"aurora-beam":16,"charm":7,"disable":20,"take-down":32,"slam":26,"rage":10,"water-pulse":18,"rain-\
dance":20,"snowscape":53,"thief":36,"strength":20,"icicle-spear":20,"double-team":20,"rest":20,"pay-\
day":20,"bide":20,"perish-song":20,"endure":20,"smart-strike":20},"87":{"alluring-voice":20,"iron-ta\
il":44,"waterfall":34,"ice-beam":37,"surf":36,"hyper-beam":44,"double-edge":50,"headbutt":34,"protec\
t":34,"substitute":34,"ice-shard":34,"blizzard":44,"lick":34,"play-rough":36,"haze":34,"toxic":34,"b\
ody-slam":36,"aqua-jet":34,"dive":41,"flip-turn":34,"icy-wind":34,"megahorn":44,"water-gun":34,"peck\
":34,"growl":34,"bubble-beam":34,"aurora-beam":34,"charm":34,"disable":34,"take-down":34,"slam":34,"\
rage":34,"water-pulse":34,"rain-dance":20,"snowscape":65,"thief":36,"strength":20,"icicle-spear":20,\
"double-team":20,"rest":20,"pay-day":20,"bide":20,"perish-song":20,"endure":20,"liquidation":20,"sma\
rt-strike":20,"giga-impact":34},"88":{"shadow-ball":26,"dig":26,"flamethrower":36,"ice-punch":26,"fi\
re-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"mega-\
drain":10,"sludge-bomb":30,"poison-jab":26,"headbutt":26,"protect":20,"substitute":20,"lick":10,"haz\
e":20,"taunt":20,"toxic":26,"body-slam":36,"rock-tomb":18,"scary-face":20,"mud-slap":7,"smog":18,"sc\
reech":26,"confuse-ray":20,"disable":1,"poison-gas":1,"harden":4,"take-down":36,"pound":1,"rage":10,\
"zen-headbutt":26,"sludge":13,"hex":18,"giga-drain":26,"mud-shot":18,"incinerate":18,"sunny-day":20,\
"rain-dance":20,"sandstorm":20,"self-destruct":36,"explosion":44,"thief":36,"acid-armor":34,"strengt\
h":20,"double-team":20,"rest":20,"bide":20,"endure":20,"pain-split":20,"venoshock":20},"89":{"shadow\
-ball":38,"dig":38,"flamethrower":38,"ice-punch":38,"fire-punch":38,"thunder-punch":38,"fire-blast":\
44,"rock-slide":38,"thunderbolt":38,"thunder":44,"mega-drain":38,"sludge-bomb":38,"poison-jab":38,"b\
rick-break":38,"hyper-beam":44,"headbutt":38,"protect":38,"substitute":38,"lick":38,"dark-pulse":38,\
"moonblast":38,"haze":38,"taunt":38,"toxic":38,"body-slam":38,"rock-tomb":38,"scary-face":38,"focus-\
blast":44,"swift":38,"mud-slap":38,"smog":38,"screech":38,"confuse-ray":38,"disable":38,"poison-gas"\
:38,"harden":38,"take-down":38,"pound":38,"rage":38,"zen-headbutt":38,"sludge":38,"hex":38,"giga-dra\
in":38,"mud-shot":38,"incinerate":38,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":3\
6,"explosion":44,"thief":36,"acid-armor":34,"strength":20,"double-team":20,"rest":20,"focus-punch":2\
0,"bide":20,"endure":20,"mean-look":20,"pain-split":20,"giga-impact":38,"toxic-spikes":38,"venoshock\
":38},"90":{"waterfall":26,"ice-beam":36,"surf":36,"teleport":20,"double-edge":44,"headbutt":26,"tri\
-attack":26,"protect":16,"substitute":20,"ice-shard":8,"blizzard":44,"reflect":20,"toxic":20,"dive":\
26,"icy-wind":18,"tackle":1,"water-gun":1,"leer":9,"swift":18,"bubble-beam":18,"aurora-beam":17,"scr\
eech":20,"supersonic":8,"withdraw":1,"take-down":36,"rage":10,"water-pulse":18,"mud-shot":18,"rain-d\
ance":20,"snowscape":20,"self-destruct":36,"explosion":44,"barrier":20,"shell-smash":40,"twineedle":\
20,"icicle-spear":8,"rock-blast":20,"double-team":20,"rest":20,"bide":20,"endure":20,"liquidation":2\
0,"toxic-spikes":20},"91":{"waterfall":26,"ice-beam":30,"surf":36,"poison-jab":26,"teleport":20,"hyp\
er-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":1,"substitute":20,"ice-shard":1\
,"blizzard":44,"reflect":20,"light-screen":20,"toxic":20,"body-slam":36,"dive":26,"icy-wind":18,"sca\
ry-face":20,"tackle":1,"water-gun":1,"leer":1,"swift":18,"bubble-beam":18,"aurora-beam":1,"screech":\
20,"supersonic":1,"withdraw":1,"take-down":36,"rage":10,"water-pulse":18,"mud-shot":18,"rain-dance":\
20,"snowscape":20,"self-destruct":36,"explosion":44,"barrier":1,"shell-smash":1,"twineedle":1,"pin-m\
issile":20,"icicle-spear":1,"spike-cannon":1,"rock-blast":20,"double-team":20,"rest":20,"bide":20,"e\
ndure":20,"icicle-crash":1,"liquidation":20,"smart-strike":20,"giga-impact":20,"toxic-spikes":20},"9\
2":{"shadow-ball":26,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder":44\
,"psychic":36,"mega-drain":10,"sludge-bomb":36,"poison-jab":26,"sucker-punch":19,"dazzling-gleam":26\
,"headbutt":26,"protect":20,"substitute":20,"lick":1,"dark-pulse":28,"haze":20,"will-o-wisp":14,"tau\
nt":20,"toxic":21,"icy-wind":18,"scary-face":20,"energy-ball":36,"hypnosis":1,"astonish":1,"smog":1,\
"confuse-ray":1,"disable":20,"poison-gas":6,"rage":10,"night-shade":1,"hex":11,"giga-drain":26,"sunn\
y-day":20,"rain-dance":20,"self-destruct":36,"explosion":44,"thief":36,"nasty-plot":20,"double-team"\
:20,"rest":20,"psywave":20,"dream-eater":28,"bide":20,"perish-song":20,"nightmare":41,"endure":20,"t\
rick-room":20,"wonder-room":20,"pain-split":20,"reflect-type":20,"venoshock":18},"93":{"shadow-ball"\
:26,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder":44,"psychic":36,"me\
ga-drain":25,"sludge-bomb":36,"poison-jab":26,"sucker-punch":25,"dazzling-gleam":26,"headbutt":26,"p\
rotect":25,"substitute":25,"lick":25,"dark-pulse":28,"haze":25,"will-o-wisp":25,"taunt":25,"toxic":2\
5,"phantom-force":36,"icy-wind":25,"scary-face":25,"energy-ball":36,"focus-blast":44,"hypnosis":25,"\
astonish":25,"smog":25,"confuse-ray":25,"disable":25,"poison-gas":25,"rage":25,"night-shade":25,"hex\
":25,"giga-drain":26,"sunny-day":20,"rain-dance":20,"self-destruct":36,"explosion":44,"thief":36,"na\
sty-plot":20,"double-team":20,"rest":20,"psywave":20,"dream-eater":31,"bide":20,"nightmare":53,"endu\
re":20,"trick-room":20,"wonder-room":20,"pain-split":20,"shadow-claw":20,"reflect-type":25,"toxic-sp\
ikes":25,"venoshock":25},"94":{"shadow-ball":26,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"t\
hunderbolt":36,"thunder":44,"psychic":36,"mega-drain":10,"sludge-bomb":36,"poison-jab":26,"sucker-pu\
nch":19,"dazzling-gleam":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect\
":20,"substitute":20,"lick":1,"dark-pulse":28,"haze":1,"thunder-wave":20,"will-o-wisp":14,"taunt":20\
,"toxic":21,"body-slam":36,"phantom-force":36,"icy-wind":18,"counter":20,"scary-face":20,"energy-bal\
l":36,"focus-blast":44,"hypnosis":1,"astonish":1,"smog":1,"confuse-ray":1,"disable":1,"poison-gas":6\
,"take-down":36,"rage":10,"night-shade":1,"hex":11,"giga-drain":26,"sunny-day":20,"rain-dance":20,"s\
elf-destruct":36,"explosion":44,"thief":36,"nasty-plot":20,"strength":20,"mega-punch":20,"mega-kick"\
:20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":31,"focus-punch":20,"bid\
e":20,"perish-song":1,"nightmare":53,"endure":20,"trick-room":20,"wonder-room":20,"pain-split":20,"s\
hadow-claw":20,"giga-impact":20,"reflect-type":20,"toxic-spikes":20,"venoshock":20},"95":{"dig":20,"\
earthquake":35,"iron-tail":38,"rock-slide":18,"flash-cannon":26,"dragon-tail":18,"double-edge":45,"h\
eadbutt":26,"protect":20,"substitute":20,"rock-throw":1,"stealth-rock":5,"dragon-pulse":36,"taunt":2\
0,"toxic":20,"body-slam":36,"bulldoze":11,"rock-tomb":10,"roar":20,"scary-face":20,"stone-edge":46,"\
earth-power":36,"tackle":1,"bind":1,"mud-slap":10,"twister":10,"screech":1,"harden":1,"defense-curl"\
:20,"take-down":36,"rollout":1,"slam":25,"rage":10,"ancient-power":18,"dragon-breath":12,"sunny-day"\
:20,"sandstorm":22,"self-destruct":36,"explosion":44,"rock-polish":8,"dragon-dance":20,"strength":20\
,"rock-blast":20,"double-team":20,"rest":20,"bide":20,"flail":20,"endure":20,"mean-look":20,"gyro-ba\
ll":20,"scorching-sands":20,"high-horsepower":34},"96":{"shadow-ball":26,"ice-punch":26,"fire-punch"\
:26,"thunder-punch":26,"psychic":31,"dazzling-gleam":26,"teleport":20,"brick-break":26,"double-edge"\
:44,"headbutt":13,"tri-attack":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"psybe\
am":21,"calm-mind":20,"haze":20,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"counter":20,\
"psyshock":45,"focus-blast":44,"confusion":9,"hypnosis":1,"swift":18,"low-kick":10,"disable":4,"pois\
on-gas":13,"take-down":36,"pound":1,"rage":10,"zen-headbutt":29,"night-shade":18,"flash":20,"sunny-d\
ay":20,"rain-dance":20,"thief":36,"meditate":18,"barrier":20,"nasty-plot":36,"mega-punch":20,"mega-k\
ick":20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":40,"focus-punch":20,\
"bide":20,"nightmare":20,"endure":20,"psychic-terrain":20,"trick-room":20,"magic-room":20},"97":{"sh\
adow-ball":26,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"psychic":31,"dazzling-gleam":26,"te\
leport":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect"\
:26,"substitute":26,"reflect":26,"light-screen":26,"psybeam":26,"calm-mind":26,"haze":26,"thunder-wa\
ve":26,"taunt":26,"toxic":26,"body-slam":36,"counter":26,"scary-face":26,"psyshock":45,"focus-blast"\
:44,"confusion":26,"hypnosis":26,"swift":26,"low-kick":26,"confuse-ray":26,"disable":26,"poison-gas"\
:26,"take-down":36,"pound":26,"rage":26,"zen-headbutt":29,"night-shade":26,"hex":26,"flash":20,"sunn\
y-day":20,"rain-dance":20,"thief":36,"meditate":18,"barrier":1,"nasty-plot":1,"mega-punch":20,"mega-\
kick":20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":55,"focus-punch":20\
,"bide":20,"nightmare":1,"endure":20,"psychic-terrain":20,"trick-room":20,"magic-room":20,"giga-impa\
ct":26},"98":{"dig":26,"ice-beam":36,"rock-slide":26,"surf":36,"scald":26,"x-scissor":26,"brick-brea\
k":26,"superpower":44,"double-edge":44,"headbutt":26,"protect":16,"substitute":20,"crabhammer":35,"b\
lizzard":44,"swords-dance":40,"agility":20,"haze":20,"toxic":20,"body-slam":36,"dive":26,"icy-wind":\
18,"rock-tomb":18,"water-gun":1,"bubble":1,"leer":1,"bubble-beam":15,"mud-slap":10,"metal-claw":8,"h\
arden":4,"take-down":36,"stomp":23,"slam":32,"slash":26,"rage":10,"water-pulse":18,"ancient-power":1\
8,"mud-shot":12,"rain-dance":20,"snowscape":20,"thief":36,"amnesia":20,"cut":20,"strength":20,"night\
-slash":20,"double-team":20,"rest":20,"flail":29,"bide":20,"endure":20,"liquidation":20},"99":{"dig"\
:28,"ice-beam":36,"rock-slide":28,"surf":36,"scald":28,"x-scissor":28,"brick-break":28,"hyper-beam":\
44,"superpower":44,"double-edge":44,"headbutt":28,"protect":28,"substitute":28,"crabhammer":35,"bliz\
zard":44,"swords-dance":40,"agility":28,"haze":28,"toxic":28,"body-slam":36,"dive":28,"icy-wind":28,\
"rock-tomb":28,"water-gun":28,"bubble":28,"leer":28,"bubble-beam":28,"mud-slap":28,"metal-claw":28,"\
harden":28,"take-down":36,"stomp":28,"slam":32,"slash":28,"rage":28,"water-pulse":28,"ancient-power"\
:28,"mud-shot":28,"rain-dance":20,"snowscape":20,"thief":36,"amnesia":1,"cut":20,"strength":20,"doub\
le-team":20,"rest":20,"flail":31,"bide":20,"endure":20,"liquidation":20,"giga-impact":28,"high-horse\
power":28},"100":{"thunderbolt":31,"thunder":44,"sucker-punch":26,"teleport":20,"double-edge":44,"he\
adbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":3,"agility":20,"thunder-wave":20\
,"taunt":20,"toxic":20,"wild-charge":36,"discharge":37,"mirror-coat":38,"electroweb":18,"tackle":1,"\
thunder-shock":4,"swift":14,"screech":1,"take-down":36,"rollout":11,"rage":10,"spark":9,"charge-beam\
":16,"flash":20,"rain-dance":20,"self-destruct":27,"explosion":46,"thief":36,"sonic-boom":4,"double-\
team":20,"rest":20,"bide":20,"endure":20,"electric-terrain":20,"volt-switch":20,"gyro-ball":20,"elec\
tro-ball":22},"101":{"thunderbolt":31,"thunder":44,"sucker-punch":30,"teleport":30,"hyper-beam":44,"\
double-edge":44,"headbutt":30,"protect":30,"substitute":30,"reflect":30,"light-screen":30,"agility":\
30,"thunder-wave":30,"taunt":30,"toxic":30,"wild-charge":36,"supercell-slam":44,"discharge":37,"mirr\
or-coat":38,"scary-face":30,"electroweb":30,"tackle":30,"thunder-shock":30,"swift":30,"screech":30,"\
take-down":36,"rollout":30,"rage":30,"spark":30,"charge-beam":30,"flash":20,"rain-dance":20,"self-de\
struct":27,"explosion":54,"thief":36,"sonic-boom":1,"double-team":20,"rest":20,"bide":20,"endure":20\
,"electric-terrain":20,"volt-switch":20,"gyro-ball":20,"giga-impact":30,"electro-ball":30},"102":{"p\
sychic":47,"mega-drain":15,"sludge-bomb":36,"teleport":20,"double-edge":44,"headbutt":26,"protect":2\
0,"substitute":20,"reflect":5,"light-screen":20,"psybeam":27,"solar-beam":42,"swords-dance":20,"slee\
p-powder":20,"leech-seed":10,"toxic":20,"stun-spore":16,"energy-ball":36,"psyshock":26,"confusion":1\
4,"hypnosis":1,"poison-powder":18,"absorb":1,"take-down":36,"rollout":10,"rage":10,"zen-headbutt":26\
,"ancient-power":18,"extrasensory":40,"giga-drain":35,"flash":20,"sunny-day":20,"self-destruct":36,"\
explosion":44,"thief":36,"strength":20,"egg-bomb":20,"barrage":1,"double-team":20,"rest":20,"psywave\
":20,"dream-eater":20,"bide":20,"nightmare":20,"endure":20,"mean-look":20,"grassy-terrain":20,"trick\
-room":20,"gravity":20,"seed-bomb":20,"synthesis":25,"moonlight":20},"103":{"earthquake":44,"psychic\
":47,"mega-drain":1,"sludge-bomb":36,"teleport":20,"hyper-beam":44,"double-edge":44,"headbutt":26,"p\
rotect":20,"substitute":20,"reflect":1,"light-screen":20,"psybeam":27,"power-whip":38,"solar-beam":3\
8,"swords-dance":20,"calm-mind":20,"sleep-powder":20,"leech-seed":1,"toxic":20,"body-slam":36,"bulld\
oze":18,"stun-spore":1,"energy-ball":36,"psyshock":1,"confusion":1,"hypnosis":1,"poison-powder":18,"\
low-kick":10,"absorb":1,"take-down":36,"rollout":10,"stomp":1,"rage":10,"zen-headbutt":26,"ancient-p\
ower":18,"extrasensory":1,"giga-drain":1,"flash":20,"sunny-day":20,"self-destruct":36,"explosion":44\
,"thief":36,"strength":20,"egg-bomb":1,"barrage":1,"double-team":20,"rest":20,"psywave":20,"dream-ea\
ter":20,"bide":20,"nightmare":20,"endure":20,"mean-look":20,"grassy-terrain":20,"psychic-terrain":20\
,"trick-room":20,"gravity":20,"seed-bomb":1,"synthesis":1,"moonlight":20,"growth":20,"giga-impact":2\
0},"104":{"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"fire-punch":26,"t\
hunder-punch":26,"fire-blast":44,"rock-slide":26,"brick-break":26,"double-edge":38,"headbutt":11,"pr\
otect":20,"substitute":20,"blizzard":44,"stealth-rock":20,"swords-dance":20,"toxic":20,"body-slam":3\
6,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"counter":20,"earth-power":36,"water-gu\
n":10,"growl":1,"tail-whip":2,"leer":6,"swift":18,"double-kick":10,"bubble-beam":18,"low-kick":10,"m\
ud-slap":1,"screech":20,"focus-energy":17,"take-down":36,"rage":18,"ancient-power":18,"incinerate":1\
8,"sunny-day":20,"sandstorm":20,"thief":36,"strength":20,"mega-punch":20,"mega-kick":20,"bone-club":\
1,"bonemerang":21,"double-team":20,"rest":20,"seismic-toss":20,"thrash":30,"focus-punch":20,"bide":2\
0,"perish-song":20,"bone-rush":29,"endure":20,"scorching-sands":20},"105":{"outrage":44,"dig":28,"ea\
rthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"fire-punch":28,"thunder-punch":28,"fire\
-blast":44,"rock-slide":28,"brick-break":28,"hyper-beam":44,"double-edge":38,"headbutt":28,"protect"\
:28,"substitute":28,"blizzard":44,"stealth-rock":28,"swords-dance":28,"toxic":28,"body-slam":36,"aer\
ial-ace":28,"icy-wind":28,"bulldoze":28,"rock-tomb":28,"counter":28,"stone-edge":44,"focus-blast":44\
,"earth-power":36,"water-gun":28,"growl":28,"tail-whip":28,"leer":28,"swift":28,"double-kick":28,"bu\
bble-beam":28,"low-kick":28,"mud-slap":28,"screech":28,"focus-energy":28,"take-down":36,"rage":28,"a\
ncient-power":28,"incinerate":28,"sunny-day":20,"sandstorm":20,"thief":36,"strength":20,"mega-punch"\
:20,"mega-kick":20,"bone-club":1,"bonemerang":21,"double-team":20,"rest":20,"seismic-toss":20,"thras\
h":33,"focus-punch":20,"bide":20,"sing":20,"bone-rush":31,"endure":20,"giga-impact":28,"scorching-sa\
nds":28},"106":{"earthquake":44,"rock-slide":26,"poison-jab":26,"sucker-punch":16,"brick-break":1,"s\
uperpower":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"swords-dance":20,"bulk-up\
":20,"taunt":20,"toxic":20,"body-slam":36,"mach-punch":10,"high-jump-kick":38,"bounce":36,"bulldoze"\
:18,"rock-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"close-combat":38,"focus-blast":44,"\
aura-sphere":26,"tackle":1,"swift":18,"double-kick":1,"low-kick":8,"mud-slap":10,"focus-energy":1,"t\
ake-down":36,"rage":10,"vacuum-wave":10,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"medi\
tate":1,"strength":20,"mega-punch":20,"mega-kick":1,"jump-kick":1,"rolling-kick":1,"double-team":20,\
"rest":20,"seismic-toss":20,"focus-punch":20,"bide":20,"endure":12,"giga-impact":20},"107":{"earthqu\
ake":44,"ice-punch":24,"fire-punch":24,"thunder-punch":24,"rock-slide":26,"poison-jab":26,"brick-bre\
ak":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"swords-dance":20,"bulk-up":20,"a\
gility":1,"taunt":20,"toxic":20,"body-slam":36,"mach-punch":1,"high-jump-kick":44,"bulldoze":18,"roc\
k-tomb":18,"counter":1,"scary-face":20,"stone-edge":44,"close-combat":38,"focus-blast":44,"aura-sphe\
re":26,"tackle":1,"leer":5,"swift":20,"low-kick":10,"mud-slap":10,"pursuit":1,"focus-energy":1,"take\
-down":36,"rage":10,"vacuum-wave":1,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"strength\
":20,"mega-punch":32,"mega-kick":20,"dizzy-punch":25,"comet-punch":1,"double-team":20,"rest":20,"sei\
smic-toss":20,"focus-punch":1,"bide":20,"endure":20,"giga-impact":20},"108":{"shadow-ball":26,"dig":\
26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"th\
under-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf":36,"dragon-tail\
":18,"brick-break":26,"hyper-beam":44,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"b\
lizzard":44,"lick":1,"acid":10,"power-whip":45,"solar-beam":44,"swords-dance":20,"toxic":20,"body-sl\
am":36,"icy-wind":18,"bulldoze":11,"rock-tomb":18,"counter":20,"tackle":1,"water-gun":10,"bind":25,"\
bubble-beam":18,"mud-slap":10,"screech":35,"supersonic":1,"disable":15,"defense-curl":1,"take-down":\
36,"rollout":6,"stomp":7,"slam":29,"rage":10,"water-pulse":18,"zen-headbutt":18,"incinerate":18,"sun\
ny-day":20,"rain-dance":20,"sandstorm":20,"thief":36,"work-up":20,"amnesia":20,"cut":20,"strength":2\
0,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":6,"seismic-toss":20,"thrash":40,"dream-eate\
r":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"giga-impact":43},"109":{"shadow-ball":2\
6,"flamethrower":36,"fire-blast":44,"thunderbolt":36,"thunder":44,"sludge-bomb":32,"headbutt":26,"pr\
otect":20,"substitute":20,"psybeam":18,"dark-pulse":26,"haze":24,"will-o-wisp":20,"taunt":20,"toxic"\
:30,"body-slam":36,"scary-face":20,"tackle":1,"smog":1,"screech":20,"poison-gas":1,"take-down":36,"r\
ollout":10,"rage":10,"assurance":12,"sludge":18,"incinerate":18,"flash":20,"sunny-day":20,"rain-danc\
e":20,"self-destruct":17,"explosion":41,"thief":36,"smokescreen":7,"double-team":20,"rest":20,"bide"\
:20,"psywave":20,"endure":20,"pain-split":20,"gyro-ball":20,"toxic-spikes":20,"venoshock":20},"110":\
{"shadow-ball":35,"flamethrower":36,"fire-blast":44,"thunderbolt":36,"thunder":44,"sludge-bomb":35,"\
hyper-beam":44,"headbutt":35,"protect":35,"substitute":35,"psybeam":35,"dark-pulse":35,"haze":35,"wi\
ll-o-wisp":35,"taunt":35,"toxic":35,"body-slam":36,"scary-face":35,"heat-wave":35,"tackle":35,"smog"\
:35,"screech":35,"poison-gas":35,"take-down":36,"rollout":35,"rage":35,"assurance":35,"sludge":35,"i\
ncinerate":35,"flash":20,"sunny-day":20,"rain-dance":20,"self-destruct":1,"explosion":44,"thief":36,\
"smokescreen":1,"double-team":20,"rest":20,"bide":20,"endure":20,"pain-split":20,"gyro-ball":20,"gig\
a-impact":35,"toxic-spikes":35,"venoshock":35},"111":{"dig":26,"earthquake":45,"iron-tail":44,"flame\
thrower":36,"ice-beam":36,"fire-blast":44,"rock-slide":25,"thunderbolt":36,"thunder":44,"poison-jab"\
:26,"crunch":26,"superpower":44,"double-edge":43,"headbutt":26,"protect":20,"substitute":20,"blizzar\
d":44,"rock-throw":19,"stealth-rock":18,"dragon-pulse":36,"swords-dance":20,"toxic":20,"body-slam":3\
6,"supercell-slam":44,"icy-wind":18,"bulldoze":6,"rock-tomb":18,"roar":20,"counter":20,"scary-face":\
9,"stone-edge":41,"megahorn":38,"earth-power":36,"tackle":1,"tail-whip":1,"leer":50,"mud-slap":10,"p\
ursuit":10,"sand-attack":1,"take-down":31,"rollout":10,"stomp":8,"horn-attack":1,"fury-attack":5,"ra\
ge":10,"fire-fang":18,"ice-fang":18,"thunder-fang":18,"ancient-power":18,"mud-shot":18,"incinerate":\
18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"thief":36,"rock-polish":20,"strength":20,"rock-bla\
st":23,"double-team":20,"rest":20,"bide":20,"thrash":20,"endure":20,"smart-strike":20,"giga-impact":\
52,"scorching-sands":20,"high-horsepower":34},"112":{"outrage":44,"dig":42,"earthquake":45,"iron-tai\
l":44,"flamethrower":42,"ice-beam":42,"ice-punch":42,"fire-punch":42,"thunder-punch":42,"fire-blast"\
:44,"rock-slide":42,"thunderbolt":42,"thunder":44,"surf":42,"poison-jab":42,"dragon-tail":42,"crunch\
":42,"brick-break":42,"hyper-beam":44,"superpower":44,"double-edge":43,"headbutt":42,"protect":42,"s\
ubstitute":42,"blizzard":44,"rock-throw":42,"stealth-rock":42,"dragon-pulse":42,"swords-dance":42,"t\
oxic":42,"body-slam":42,"supercell-slam":44,"icy-wind":42,"bulldoze":42,"rock-tomb":42,"roar":42,"co\
unter":42,"scary-face":42,"stone-edge":42,"megahorn":42,"focus-blast":44,"earth-power":42,"tackle":4\
2,"water-gun":42,"tail-whip":42,"leer":50,"bubble-beam":42,"mud-slap":42,"pursuit":42,"sand-attack":\
42,"take-down":42,"rollout":42,"stomp":42,"horn-attack":42,"fury-attack":42,"rage":42,"fire-fang":42\
,"ice-fang":42,"thunder-fang":42,"ancient-power":42,"mud-shot":42,"incinerate":42,"sunny-day":20,"ra\
in-dance":20,"sandstorm":20,"thief":36,"rock-polish":20,"cut":20,"strength":20,"mega-punch":20,"mega\
-kick":20,"rock-blast":23,"double-team":20,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20\
,"bide":20,"endure":20,"mean-look":20,"smart-strike":20,"shadow-claw":20,"giga-impact":52,"scorching\
-sands":42,"high-horsepower":42},"113":{"shadow-ball":26,"earthquake":44,"iron-tail":44,"flamethrowe\
r":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":2\
6,"thunderbolt":36,"thunder":44,"psychic":36,"dazzling-gleam":26,"teleport":20,"brick-break":26,"hyp\
er-beam":44,"double-edge":38,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"blizzard":4\
4,"stealth-rock":20,"reflect":20,"light-screen":34,"solar-beam":44,"calm-mind":25,"thunder-wave":20,\
"toxic":20,"body-slam":36,"wild-charge":36,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"counter":20,"\
focus-blast":44,"tackle":1,"water-gun":10,"growl":1,"tail-whip":1,"swift":18,"bubble-beam":18,"mud-s\
lap":10,"charm":1,"defense-curl":1,"take-down":30,"rollout":10,"pound":1,"double-slap":1,"rage":10,"\
water-pulse":18,"zen-headbutt":26,"fairy-wind":6,"charge-beam":10,"incinerate":18,"soft-boiled":12,"\
flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20,"thief":36,"covet":1,"work-up\
":20,"strength":20,"mega-punch":20,"egg-bomb":35,"mega-kick":20,"sing":16,"double-team":20,"rest":20\
,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"endure":20,"electric-te\
rrain":20,"gravity":20,"last-resort":48,"giga-impact":20},"114":{"mega-drain":12,"sludge-bomb":36,"h\
yper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"power-whip":\
48,"solar-beam":44,"swords-dance":20,"sleep-powder":4,"leech-seed":39,"toxic":20,"body-slam":36,"stu\
n-spore":4,"energy-ball":30,"vine-whip":7,"bind":1,"confusion":10,"poison-powder":11,"absorb":1,"gro\
wth":8,"take-down":36,"slam":40,"rage":10,"ancient-power":24,"giga-drain":32,"flash":20,"sunny-day":\
20,"thief":36,"amnesia":49,"cut":20,"double-team":20,"rest":20,"bide":20,"flail":20,"endure":20,"gra\
ssy-terrain":48,"seed-bomb":20,"synthesis":20,"pain-split":20,"morning-sun":20,"giga-impact":20},"11\
5":{"shadow-ball":26,"outrage":38,"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-bea\
m":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt\
":36,"thunder":44,"surf":36,"sucker-punch":28,"crunch":31,"brick-break":26,"hyper-beam":44,"double-e\
dge":44,"headbutt":24,"protect":20,"substitute":20,"blizzard":44,"solar-beam":44,"toxic":20,"body-sl\
am":36,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"roar":20,"circle-throw":18,"count\
er":20,"focus-blast":44,"water-gun":10,"growl":4,"tail-whip":1,"bite":7,"leer":1,"bubble-beam":18,"l\
ow-kick":10,"mud-slap":10,"disable":20,"focus-energy":20,"take-down":36,"pound":1,"stomp":16,"rage":\
1,"water-pulse":18,"assurance":18,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"sno\
wscape":20,"thief":36,"work-up":20,"cut":20,"strength":20,"mega-punch":19,"mega-kick":20,"dizzy-punc\
h":25,"comet-punch":1,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"bide":20,"sing"\
:20,"endure":34,"shadow-claw":20,"last-resort":52,"giga-impact":20},"116":{"outrage":44,"waterfall":\
27,"ice-beam":36,"flash-cannon":26,"surf":36,"scald":26,"double-edge":44,"headbutt":26,"protect":20,\
"substitute":20,"blizzard":44,"dragon-pulse":36,"agility":23,"toxic":20,"dive":26,"flip-turn":18,"bo\
unce":36,"icy-wind":18,"water-gun":1,"bubble":1,"leer":1,"swift":18,"bubble-beam":18,"aurora-beam":1\
8,"twister":10,"disable":20,"focus-energy":14,"take-down":36,"rage":10,"water-pulse":35,"dragon-rage\
":10,"dragon-breath":20,"rain-dance":55,"snowscape":20,"dragon-dance":38,"splash":20,"smokescreen":4\
,"double-team":20,"rest":20,"bide":20,"flail":20,"endure":20,"liquidation":20,"scale-shot":20},"117"\
:{"outrage":44,"waterfall":32,"ice-beam":36,"flash-cannon":32,"surf":36,"scald":32,"hyper-beam":44,"\
double-edge":44,"headbutt":32,"protect":32,"substitute":32,"blizzard":44,"dragon-pulse":36,"agility"\
:32,"toxic":32,"dive":32,"flip-turn":32,"bounce":36,"icy-wind":32,"scary-face":32,"water-gun":32,"bu\
bble":32,"leer":32,"swift":32,"bubble-beam":32,"aurora-beam":32,"twister":32,"disable":32,"focus-ene\
rgy":32,"take-down":36,"rage":32,"water-pulse":35,"dragon-rage":32,"dragon-breath":32,"rain-dance":6\
5,"snowscape":20,"dragon-dance":48,"splash":20,"smokescreen":1,"double-team":20,"rest":20,"bide":20,\
"flail":20,"endure":20,"liquidation":20,"scale-shot":20,"giga-impact":32},"118":{"waterfall":24,"ice\
-beam":36,"surf":36,"scald":26,"poison-jab":26,"double-edge":44,"headbutt":26,"protect":20,"substitu\
te":20,"blizzard":44,"psybeam":18,"swords-dance":20,"agility":20,"haze":20,"toxic":20,"body-slam":36\
,"quick-attack":10,"dive":26,"flip-turn":18,"bounce":36,"icy-wind":18,"megahorn":40,"water-gun":10,"\
peck":1,"tail-whip":1,"swift":18,"bubble-beam":18,"mud-slap":10,"supersonic":4,"take-down":36,"horn-\
attack":8,"fury-attack":20,"rage":10,"water-pulse":10,"mud-shot":18,"rain-dance":20,"snowscape":20,"\
double-team":20,"rest":20,"flail":13,"bide":20,"endure":20,"smart-strike":20,"scale-shot":20},"119":\
{"waterfall":33,"ice-beam":36,"surf":36,"scald":33,"poison-jab":33,"hyper-beam":44,"double-edge":44,\
"headbutt":33,"protect":33,"substitute":33,"blizzard":44,"psybeam":33,"swords-dance":33,"agility":33\
,"haze":33,"toxic":33,"body-slam":36,"quick-attack":33,"dive":33,"flip-turn":33,"bounce":36,"icy-win\
d":33,"megahorn":38,"water-gun":33,"peck":33,"tail-whip":33,"swift":33,"bubble-beam":33,"mud-slap":3\
3,"supersonic":33,"take-down":36,"horn-attack":33,"fury-attack":33,"rage":33,"water-pulse":33,"mud-s\
hot":33,"rain-dance":20,"snowscape":20,"double-team":20,"rest":20,"flail":13,"bide":20,"endure":20,"\
smart-strike":20,"scale-shot":20,"giga-impact":33},"120":{"waterfall":26,"ice-beam":36,"thunderbolt"\
:36,"thunder":44,"flash-cannon":26,"surf":44,"scald":26,"psychic":36,"dazzling-gleam":26,"teleport":\
20,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"recover":10,"blizzar\
d":44,"reflect":20,"light-screen":31,"psybeam":24,"thunder-wave":20,"toxic":20,"dive":26,"flip-turn"\
:18,"icy-wind":18,"tackle":1,"water-gun":4,"swift":13,"bubble-beam":18,"aurora-beam":18,"twister":10\
,"supersonic":20,"confuse-ray":8,"harden":1,"take-down":36,"rollout":10,"rage":10,"water-pulse":18,"\
power-gem":36,"flash":20,"rain-dance":20,"snowscape":20,"barrier":20,"double-team":20,"rest":20,"psy\
wave":4,"bide":20,"endure":20,"gravity":20,"pain-split":20,"gyro-ball":20,"reflect-type":35},"121":{\
"waterfall":26,"ice-beam":36,"thunderbolt":36,"thunder":44,"flash-cannon":26,"surf":30,"scald":26,"p\
sychic":30,"dazzling-gleam":26,"teleport":20,"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-att\
ack":26,"protect":20,"substitute":20,"recover":1,"blizzard":44,"reflect":20,"light-screen":1,"psybea\
m":1,"bulk-up":20,"agility":20,"thunder-wave":20,"toxic":20,"aqua-jet":10,"dive":26,"flip-turn":18,"\
icy-wind":18,"psyshock":26,"tackle":1,"water-gun":1,"swift":1,"bubble-beam":1,"aurora-beam":18,"twis\
ter":10,"supersonic":20,"confuse-ray":1,"harden":1,"take-down":36,"rollout":10,"rage":10,"water-puls\
e":18,"zen-headbutt":26,"ancient-power":18,"power-gem":1,"charge-beam":10,"flash":20,"rain-dance":20\
,"snowscape":20,"self-destruct":36,"double-team":20,"rest":20,"psywave":1,"dream-eater":20,"bide":20\
,"nightmare":20,"endure":20,"trick-room":20,"wonder-room":20,"gravity":20,"pain-split":20,"liquidati\
on":20,"gyro-ball":20,"giga-impact":20,"reflect-type":35},"122":{"shadow-ball":26,"ice-punch":26,"fi\
re-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder":44,"psychic":34,"sucker-punch":40,"dazzli\
ng-gleam":44,"teleport":20,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect"\
:20,"substitute":8,"reflect":19,"light-screen":19,"psybeam":25,"solar-beam":44,"calm-mind":43,"thund\
er-wave":20,"taunt":20,"toxic":20,"body-slam":36,"aerial-ace":18,"icy-wind":18,"counter":20,"energy-\
ball":36,"psyshock":26,"focus-blast":44,"confusion":1,"hypnosis":6,"mud-slap":10,"charm":20,"confuse\
-ray":20,"take-down":36,"pound":1,"double-slap":10,"rage":10,"zen-headbutt":18,"charge-beam":10,"mys\
tical-fire":26,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"meditate":6,"barrier":1,"nasty-\
plot":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":15,"d\
ream-eater":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"mist":20,"psychic-terrain":20,\
"trick-room":20,"wonder-room":20,"magic-room":20,"haze":20,"smokescreen":20,"giga-impact":20},"123":\
{"x-scissor":34,"u-turn":26,"air-slash":18,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbu\
tt":26,"protect":20,"substitute":20,"roost":20,"light-screen":20,"bug-buzz":36,"swords-dance":25,"ag\
ility":17,"toxic":20,"quick-attack":1,"aerial-ace":11,"counter":20,"scary-face":20,"close-combat":43\
,"leer":1,"swift":18,"wing-attack":12,"pursuit":9,"bug-bite":18,"focus-energy":4,"take-down":36,"sla\
sh":24,"rage":10,"assurance":18,"silver-wind":6,"vacuum-wave":1,"sunny-day":20,"rain-dance":20,"defo\
g":20,"thief":36,"cut":20,"night-slash":45,"double-team":8,"rest":20,"bide":20,"endure":20,"steel-wi\
ng":20,"morning-sun":20,"giga-impact":20},"124":{"shadow-ball":26,"ice-beam":36,"ice-punch":18,"psyc\
hic":34,"teleport":20,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"\
substitute":20,"blizzard":45,"reflect":20,"light-screen":20,"lick":1,"calm-mind":20,"taunt":20,"toxi\
c":20,"body-slam":30,"icy-wind":18,"counter":20,"energy-ball":36,"psyshock":26,"focus-blast":44,"wat\
er-gun":10,"confusion":12,"bubble-beam":18,"mud-slap":10,"screech":18,"charm":20,"take-down":36,"pou\
nd":1,"double-slap":15,"rage":10,"water-pulse":18,"zen-headbutt":26,"flash":20,"rain-dance":20,"snow\
scape":20,"thief":36,"covet":16,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"icicle-spear":20,"si\
ng":20,"lovely-kiss":1,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"thrash":47,"dream-\
eater":20,"focus-punch":20,"bide":20,"perish-song":1,"nightmare":20,"endure":20,"psychic-terrain":20\
,"trick-room":20,"wonder-room":20,"magic-room":20,"giga-impact":30},"125":{"iron-tail":44,"ice-punch\
":26,"fire-punch":26,"thunder-punch":1,"thunderbolt":34,"thunder":43,"psychic":36,"teleport":20,"bri\
ck-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":2\
0,"light-screen":17,"bulk-up":20,"thunder-wave":11,"taunt":20,"toxic":20,"body-slam":36,"quick-attac\
k":1,"wild-charge":36,"supercell-slam":44,"discharge":34,"counter":20,"electroweb":18,"focus-blast":\
44,"thunder-shock":1,"leer":1,"swift":12,"low-kick":8,"mud-slap":10,"screech":24,"take-down":36,"rag\
e":10,"spark":11,"charge-beam":10,"flash":20,"rain-dance":20,"thief":36,"strength":20,"mega-punch":2\
0,"mega-kick":20,"double-team":20,"rest":20,"seismic-toss":20,"psywave":20,"focus-punch":20,"bide":2\
0,"endure":20,"electric-terrain":20,"giga-impact":64,"electro-ball":30},"126":{"iron-tail":44,"flame\
thrower":34,"flare-blitz":44,"fire-punch":1,"thunder-punch":26,"fire-blast":43,"psychic":36,"poison-\
jab":26,"teleport":20,"brick-break":26,"hyper-beam":64,"double-edge":44,"headbutt":26,"protect":20,"\
substitute":20,"will-o-wisp":20,"taunt":20,"toxic":20,"body-slam":36,"mach-punch":10,"flame-charge":\
10,"roar":20,"counter":20,"scary-face":24,"heat-wave":36,"focus-blast":44,"tackle":6,"ember":1,"leer\
":1,"low-kick":22,"mud-slap":10,"smog":1,"screech":20,"confuse-ray":20,"poison-gas":18,"focus-energy\
":20,"take-down":36,"rage":10,"flame-wheel":11,"fire-spin":15,"incinerate":18,"sunny-day":33,"thief"\
:36,"strength":20,"mega-punch":20,"mega-kick":20,"smokescreen":1,"double-team":20,"rest":20,"seismic\
-toss":20,"psywave":20,"focus-punch":20,"bide":20,"endure":20,"giga-impact":30,"scorching-sands":30}\
,"127":{"outrage":44,"dig":26,"earthquake":44,"rock-slide":26,"x-scissor":20,"brick-break":16,"hyper\
-beam":44,"superpower":43,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"stealth-rock"\
:20,"swords-dance":32,"bulk-up":20,"toxic":20,"body-slam":36,"quick-attack":10,"aerial-ace":18,"bull\
doze":18,"rock-tomb":18,"circle-throw":18,"string-shot":20,"stone-edge":44,"close-combat":44,"focus-\
blast":44,"bind":4,"bug-bite":16,"harden":1,"focus-energy":1,"take-down":36,"slash":49,"fury-attack"\
:10,"rage":10,"sunny-day":20,"rain-dance":20,"thief":36,"cut":20,"strength":36,"double-team":20,"res\
t":20,"seismic-toss":8,"thrash":35,"focus-punch":20,"bide":20,"flail":20,"endure":20,"giga-impact":2\
0,"high-horsepower":20},"128":{"shadow-ball":26,"outrage":50,"dig":26,"earthquake":44,"iron-tail":44\
,"flamethrower":36,"ice-beam":36,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf\
":36,"hyper-beam":44,"double-edge":46,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"sola\
r-beam":44,"toxic":20,"body-slam":36,"wild-charge":36,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"sc\
ary-face":11,"stone-edge":44,"close-combat":44,"megahorn":44,"tackle":1,"tail-whip":1,"leer":24,"pur\
suit":15,"focus-energy":38,"take-down":34,"stomp":21,"horn-attack":8,"rage":4,"water-pulse":18,"zen-\
headbutt":29,"assurance":15,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"thief":36\
,"work-up":5,"strength":20,"double-team":20,"rest":19,"thrash":42,"bide":20,"endure":20,"raging-bull\
":35,"smart-strike":20,"giga-impact":55,"high-horsepower":20},"129":{"bounce":36,"tackle":15,"splash\
":1,"flail":25},"130":{"outrage":41,"earthquake":44,"iron-tail":44,"waterfall":21,"flamethrower":36,\
"ice-beam":36,"fire-blast":44,"thunderbolt":36,"thunder":44,"surf":36,"scald":26,"dragon-tail":26,"c\
runch":21,"hyper-beam":47,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,\
"reflect":20,"dark-pulse":26,"dragon-pulse":36,"power-whip":44,"thunder-wave":20,"taunt":20,"toxic":\
20,"body-slam":36,"dive":26,"bounce":36,"icy-wind":20,"bulldoze":20,"roar":20,"scary-face":20,"stone\
-edge":44,"hurricane":38,"tackle":20,"water-gun":20,"bind":20,"bite":20,"leer":20,"bubble-beam":20,"\
twister":20,"focus-energy":20,"take-down":36,"rage":21,"water-pulse":20,"ice-fang":20,"dragon-rage":\
20,"dragon-breath":20,"incinerate":20,"sunny-day":20,"rain-dance":28,"sandstorm":20,"snowscape":20,"\
dragon-dance":36,"splash":1,"strength":20,"double-team":20,"rest":20,"flail":1,"thrash":1,"bide":20,\
"endure":20,"scale-shot":20,"giga-impact":20},"131":{"alluring-voice":20,"outrage":44,"earthquake":4\
4,"iron-tail":44,"waterfall":26,"ice-beam":31,"thunderbolt":36,"thunder":44,"surf":45,"psychic":36,"\
hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"ice-shard":10,"blizzard"\
:58,"reflect":20,"dragon-pulse":52,"solar-beam":44,"haze":20,"toxic":20,"body-slam":13,"dive":26,"ic\
y-wind":18,"bulldoze":18,"roar":20,"megahorn":44,"water-gun":1,"growl":1,"bubble-beam":18,"aurora-be\
am":18,"charm":20,"confuse-ray":7,"take-down":36,"rage":10,"water-pulse":14,"zen-headbutt":26,"ancie\
nt-power":18,"dragon-rage":10,"dragon-breath":18,"rain-dance":22,"snowscape":20,"dragon-dance":20,"s\
trength":20,"icicle-spear":20,"sing":1,"double-team":20,"rest":20,"psywave":20,"dream-eater":20,"bid\
e":20,"perish-song":25,"mist":4,"nightmare":20,"endure":20,"mean-look":22,"fairy-wind":22,"liquidati\
on":20,"smart-strike":20,"giga-impact":20},"132":{"transform":1,"tackle":1},"133":{"alluring-voice":\
20,"shadow-ball":26,"dig":26,"iron-tail":44,"double-edge":38,"headbutt":26,"protect":20,"substitute"\
:20,"reflect":20,"calm-mind":34,"toxic":20,"body-slam":36,"quick-attack":6,"roar":20,"tackle":1,"gro\
wl":1,"tail-whip":1,"bite":17,"swift":10,"double-kick":10,"mud-slap":10,"charm":29,"sand-attack":1,"\
focus-energy":36,"take-down":30,"rage":10,"sunny-day":20,"rain-dance":20,"covet":1,"work-up":20,"dou\
ble-team":20,"rest":20,"pay-day":20,"bide":20,"flail":20,"endure":20,"last-resort":41},"134":{"allur\
ing-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"surf":36,"scald\
":26,"hyper-beam":44,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"refl\
ect":20,"calm-mind":34,"haze":20,"toxic":20,"body-slam":36,"quick-attack":1,"dive":26,"flip-turn":18\
,"icy-wind":18,"roar":20,"tackle":1,"water-gun":1,"bubble":1,"growl":1,"tail-whip":1,"bite":1,"swift\
":1,"double-kick":10,"bubble-beam":18,"aurora-beam":17,"mud-slap":10,"charm":1,"sand-attack":1,"focu\
s-energy":36,"take-down":30,"rage":10,"water-pulse":17,"sunny-day":20,"rain-dance":20,"snowscape":20\
,"covet":1,"work-up":20,"acid-armor":24,"strength":20,"double-team":20,"rest":20,"pay-day":20,"bide"\
:20,"mist":42,"flail":20,"endure":20,"liquidation":20,"last-resort":41,"giga-impact":20},"135":{"all\
uring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"thunderbolt":30,"thunder":38,"hyper-beam":\
44,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"calm-\
mind":34,"agility":24,"thunder-wave":20,"toxic":20,"body-slam":36,"quick-attack":1,"wild-charge":36,\
"discharge":37,"roar":20,"electroweb":18,"tackle":1,"thunder-shock":1,"growl":1,"tail-whip":1,"bite"\
:1,"swift":1,"double-kick":10,"mud-slap":10,"charm":1,"sand-attack":1,"focus-energy":36,"take-down":\
30,"rage":10,"thunder-fang":20,"charge-beam":10,"flash":20,"sunny-day":20,"rain-dance":20,"covet":1,\
"work-up":20,"strength":20,"pin-missile":17,"double-team":20,"rest":20,"pay-day":20,"bide":20,"flail\
":20,"endure":20,"electric-terrain":20,"volt-switch":20,"last-resort":41,"giga-impact":20,"electro-b\
all":20},"136":{"alluring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"flamethrower":30,"flar\
e-blitz":38,"fire-blast":45,"hyper-beam":44,"superpower":44,"double-edge":38,"headbutt":26,"protect"\
:20,"substitute":20,"reflect":20,"calm-mind":34,"will-o-wisp":20,"toxic":20,"body-slam":36,"quick-at\
tack":1,"flame-charge":10,"roar":20,"scary-face":29,"heat-wave":36,"tackle":1,"ember":1,"growl":1,"t\
ail-whip":1,"bite":17,"leer":42,"swift":1,"double-kick":10,"mud-slap":10,"smog":20,"charm":1,"sand-a\
ttack":1,"focus-energy":24,"take-down":30,"rage":48,"fire-fang":20,"fire-spin":17,"incinerate":18,"m\
ystical-fire":26,"sunny-day":20,"rain-dance":20,"covet":1,"work-up":20,"strength":20,"double-team":2\
0,"rest":20,"pay-day":20,"bide":20,"flail":20,"endure":20,"last-resort":41,"giga-impact":20,"scorchi\
ng-sands":20},"137":{"shadow-ball":26,"iron-tail":44,"ice-beam":36,"thunderbolt":30,"thunder":44,"ps\
ychic":36,"teleport":20,"hyper-beam":40,"double-edge":50,"headbutt":26,"tri-attack":21,"protect":20,\
"substitute":20,"recover":18,"blizzard":44,"reflect":20,"psybeam":7,"solar-beam":44,"agility":9,"thu\
nder-wave":9,"toxic":20,"discharge":40,"aerial-ace":18,"icy-wind":18,"electroweb":18,"psyshock":26,"\
tackle":1,"thunder-shock":5,"swift":18,"take-down":36,"rage":10,"spark":15,"zen-headbutt":26,"charge\
-beam":10,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"sharpen":1,"barrier":18,"double-team\
":20,"rest":20,"psywave":20,"dream-eater":20,"bide":20,"nightmare":20,"endure":20,"trick-room":20,"w\
onder-room":20,"gravity":20,"pain-split":20,"last-resort":20,"giga-impact":20},"138":{"waterfall":26\
,"ice-beam":36,"rock-slide":37,"surf":50,"scald":26,"double-edge":44,"headbutt":26,"protect":33,"sub\
stitute":20,"blizzard":44,"rock-throw":26,"stealth-rock":20,"reflect":20,"haze":20,"toxic":20,"body-\
slam":36,"dive":26,"icy-wind":18,"rock-tomb":18,"earth-power":36,"water-gun":1,"bind":1,"bite":7,"le\
er":11,"bubble-beam":18,"aurora-beam":18,"sand-attack":10,"supersonic":20,"withdraw":1,"take-down":3\
6,"rollout":5,"slam":26,"horn-attack":34,"rage":10,"water-pulse":18,"ancient-power":30,"mud-shot":25\
,"rain-dance":20,"sandstorm":20,"snowscape":20,"thief":36,"rock-polish":20,"shell-smash":48,"spike-c\
annon":46,"rock-blast":45,"double-team":20,"rest":20,"bide":20,"endure":20,"gyro-ball":20,"reflect-t\
ype":20,"toxic-spikes":20},"139":{"waterfall":40,"ice-beam":40,"rock-slide":40,"surf":50,"scald":40,\
"crunch":40,"hyper-beam":44,"double-edge":44,"headbutt":40,"protect":40,"substitute":40,"blizzard":4\
4,"rock-throw":40,"stealth-rock":40,"reflect":40,"haze":40,"toxic":40,"body-slam":40,"dive":40,"icy-\
wind":40,"rock-tomb":40,"stone-edge":44,"earth-power":40,"water-gun":40,"bind":40,"bite":40,"leer":4\
0,"bubble-beam":40,"aurora-beam":40,"sand-attack":40,"supersonic":40,"withdraw":40,"take-down":40,"r\
ollout":40,"slam":40,"horn-attack":40,"rage":40,"water-pulse":40,"ancient-power":40,"mud-shot":40,"r\
ain-dance":20,"sandstorm":20,"snowscape":20,"thief":36,"rock-polish":20,"shell-smash":60,"pin-missil\
e":20,"spike-cannon":1,"rock-blast":49,"double-team":20,"rest":20,"seismic-toss":20,"bide":1,"endure\
":20,"liquidation":20,"gyro-ball":20,"giga-impact":40,"reflect-type":40,"toxic-spikes":40},"140":{"d\
ig":26,"waterfall":26,"ice-beam":36,"rock-slide":42,"surf":36,"scald":26,"mega-drain":36,"double-edg\
e":44,"headbutt":26,"protect":41,"substitute":20,"blizzard":44,"rock-throw":30,"stealth-rock":20,"re\
flect":20,"toxic":20,"body-slam":36,"aqua-jet":15,"aerial-ace":18,"icy-wind":18,"rock-tomb":18,"ston\
e-edge":60,"earth-power":36,"scratch":1,"water-gun":10,"leer":11,"bubble-beam":18,"aurora-beam":18,"\
absorb":1,"mud-slap":10,"screech":20,"sand-attack":10,"confuse-ray":20,"harden":1,"take-down":36,"ro\
llout":10,"slash":39,"rage":10,"water-pulse":18,"ancient-power":30,"giga-drain":26,"mud-shot":16,"ra\
in-dance":20,"sandstorm":20,"snowscape":20,"thief":36,"rock-polish":20,"leech-life":45,"rock-blast":\
20,"double-team":20,"rest":20,"bide":20,"flail":20,"endure":26,"liquidation":50},"141":{"dig":40,"wa\
terfall":40,"ice-beam":40,"rock-slide":42,"surf":40,"scald":40,"mega-drain":40,"x-scissor":40,"brick\
-break":40,"hyper-beam":44,"superpower":44,"double-edge":44,"headbutt":40,"protect":41,"substitute":\
40,"blizzard":44,"rock-throw":40,"stealth-rock":40,"reflect":40,"swords-dance":63,"toxic":40,"body-s\
lam":40,"aqua-jet":40,"dive":40,"flip-turn":40,"aerial-ace":40,"icy-wind":40,"rock-tomb":40,"stone-e\
dge":60,"earth-power":40,"scratch":40,"water-gun":40,"leer":40,"bubble-beam":40,"aurora-beam":40,"lo\
w-kick":40,"absorb":40,"mud-slap":40,"screech":40,"sand-attack":40,"confuse-ray":40,"harden":40,"tak\
e-down":40,"rollout":40,"slash":40,"rage":40,"water-pulse":40,"ancient-power":40,"giga-drain":40,"mu\
d-shot":40,"rain-dance":20,"sandstorm":20,"snowscape":20,"thief":36,"rock-polish":20,"cut":20,"night\
-slash":1,"mega-kick":20,"leech-life":49,"rock-blast":20,"double-team":20,"rest":20,"seismic-toss":2\
0,"bide":20,"endure":26,"liquidation":56,"giga-impact":40},"142":{"fly":49,"earthquake":44,"iron-tai\
l":44,"flamethrower":36,"fire-blast":44,"rock-slide":20,"crunch":30,"hyper-beam":50,"double-edge":44\
,"headbutt":26,"protect":20,"substitute":20,"roost":20,"rock-throw":21,"stealth-rock":20,"reflect":2\
0,"dragon-pulse":36,"agility":1,"taunt":20,"toxic":20,"aerial-ace":18,"bulldoze":18,"rock-tomb":18,"\
roar":7,"whirlwind":20,"scary-face":1,"stone-edge":45,"hurricane":44,"heat-wave":36,"earth-power":36\
,"bite":1,"swift":18,"wing-attack":1,"twister":10,"pursuit":10,"supersonic":1,"take-down":40,"rage":\
10,"fire-fang":1,"ice-fang":1,"thunder-fang":1,"assurance":18,"ancient-power":1,"dragon-rage":10,"dr\
agon-breath":18,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"defog":20,"thief":36,\
"rock-polish":20,"dragon-dance":20,"strength":20,"rock-blast":20,"double-team":20,"rest":20,"sky-att\
ack":20,"bide":20,"endure":20,"steel-wing":20,"giga-impact":60},"143":{"shadow-ball":26,"outrage":44\
,"dig":26,"earthquake":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-pu\
nch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf":36,"psychic":36,"crunch\
":24,"brick-break":26,"hyper-beam":51,"superpower":65,"double-edge":46,"headbutt":1,"protect":20,"su\
bstitute":20,"blizzard":44,"reflect":20,"lick":1,"solar-beam":44,"toxic":20,"body-slam":25,"wild-cha\
rge":36,"supercell-slam":44,"icy-wind":18,"bulldoze":15,"rock-tomb":18,"whirlwind":20,"counter":20,"\
focus-blast":44,"tackle":1,"water-gun":10,"bite":16,"bubble-beam":18,"mud-slap":10,"pursuit":10,"scr\
eech":1,"charm":20,"harden":41,"defense-curl":1,"take-down":36,"rollout":1,"rage":10,"water-pulse":1\
8,"zen-headbutt":29,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":36\
,"covet":1,"work-up":20,"amnesia":1,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"r\
est":1,"seismic-toss":20,"psywave":20,"flail":1,"pay-day":20,"focus-punch":20,"bide":20,"endure":20,\
"mean-look":1,"last-resort":20,"giga-impact":35,"high-horsepower":37},"144":{"fly":36,"ice-beam":30,\
"u-turn":26,"air-slash":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"gust":1,"protect":20,"sub\
stitute":20,"roost":1,"ice-shard":1,"blizzard":51,"reflect":10,"light-screen":20,"agility":20,"haze"\
:60,"toxic":20,"aerial-ace":18,"icy-wind":18,"roar":20,"whirlwind":20,"mirror-coat":24,"brave-bird":\
44,"hurricane":38,"water-gun":10,"peck":1,"leer":16,"swift":18,"bubble-beam":18,"mud-slap":10,"twist\
er":10,"take-down":36,"rage":10,"water-pulse":18,"ancient-power":25,"extrasensory":26,"sunny-day":20\
,"rain-dance":20,"sandstorm":20,"snowscape":50,"defog":20,"icicle-spear":20,"double-team":20,"rest":\
20,"sky-attack":72,"bide":20,"mist":1,"endure":20,"steel-wing":20,"giga-impact":20},"145":{"fly":36,\
"drill-peck":1,"thunderbolt":32,"thunder":51,"u-turn":26,"hyper-beam":44,"double-edge":44,"headbutt"\
:26,"protect":20,"substitute":20,"roost":1,"reflect":20,"light-screen":10,"agility":20,"thunder-wave\
":1,"toxic":20,"wild-charge":36,"supercell-slam":44,"discharge":45,"aerial-ace":18,"roar":20,"whirlw\
ind":20,"brave-bird":44,"hurricane":44,"heat-wave":36,"thunder-shock":1,"peck":1,"leer":16,"swift":1\
8,"mud-slap":10,"twister":10,"take-down":36,"rage":10,"ancient-power":25,"extrasensory":26,"charge-b\
eam":10,"flash":20,"sunny-day":20,"rain-dance":50,"sandstorm":20,"snowscape":20,"defog":20,"double-t\
eam":20,"rest":20,"sky-attack":72,"bide":20,"endure":20,"electric-terrain":20,"steel-wing":20,"volt-\
switch":20,"giga-impact":20,"electro-ball":20},"146":{"fly":36,"flamethrower":32,"flare-blitz":44,"f\
ire-blast":44,"u-turn":26,"air-slash":24,"hyper-beam":44,"double-edge":44,"headbutt":26,"gust":1,"pr\
otect":20,"substitute":20,"roost":1,"reflect":20,"solar-beam":64,"agility":15,"will-o-wisp":20,"toxi\
c":20,"flame-charge":10,"aerial-ace":18,"roar":20,"whirlwind":20,"brave-bird":44,"hurricane":38,"hea\
t-wave":30,"ember":1,"peck":1,"leer":1,"swift":18,"wing-attack":1,"mud-slap":10,"twister":10,"take-d\
own":36,"rage":10,"fire-spin":1,"ancient-power":25,"extrasensory":26,"incinerate":30,"mystical-fire"\
:26,"sunny-day":50,"rain-dance":20,"sandstorm":20,"defog":20,"double-team":20,"rest":20,"sky-attack"\
:1,"bide":20,"endure":22,"morning-sun":20,"steel-wing":20,"giga-impact":20,"scorching-sands":20},"14\
7":{"outrage":42,"iron-tail":44,"waterfall":26,"flamethrower":36,"ice-beam":36,"fire-blast":44,"thun\
derbolt":36,"thunder":44,"surf":36,"dragon-tail":15,"hyper-beam":49,"double-edge":44,"headbutt":26,"\
protect":20,"substitute":20,"blizzard":44,"reflect":20,"light-screen":20,"dragon-pulse":36,"agility"\
:20,"haze":20,"thunder-wave":5,"toxic":20,"body-slam":36,"extreme-speed":26,"aqua-jet":10,"icy-wind"\
:18,"water-gun":10,"bind":10,"leer":1,"swift":18,"bubble-beam":18,"twister":5,"supersonic":20,"take-\
down":36,"slam":21,"rage":10,"water-pulse":18,"fire-spin":10,"dragon-rage":14,"dragon-breath":18,"in\
cinerate":18,"sunny-day":20,"rain-dance":45,"snowscape":20,"dragon-dance":45,"double-team":20,"rest"\
:20,"bide":20,"mist":20,"endure":20,"scale-shot":20,"giga-impact":20},"148":{"outrage":42,"iron-tail\
":44,"waterfall":30,"flamethrower":36,"ice-beam":36,"fire-blast":44,"thunderbolt":36,"thunder":44,"s\
urf":36,"dragon-tail":30,"hyper-beam":49,"double-edge":44,"headbutt":30,"protect":30,"substitute":30\
,"blizzard":44,"reflect":30,"light-screen":30,"dragon-pulse":36,"agility":30,"haze":30,"thunder-wave\
":30,"toxic":30,"body-slam":36,"extreme-speed":30,"aqua-jet":30,"icy-wind":30,"water-gun":30,"bind":\
30,"leer":30,"swift":30,"bubble-beam":30,"twister":30,"supersonic":30,"take-down":36,"slam":30,"rage\
":30,"water-pulse":30,"fire-spin":30,"dragon-rage":30,"dragon-breath":30,"incinerate":30,"sunny-day"\
:20,"rain-dance":53,"snowscape":20,"dragon-dance":53,"double-team":20,"rest":20,"bide":20,"endure":2\
0,"scale-shot":20,"giga-impact":30},"149":{"outrage":55,"fly":55,"earthquake":55,"iron-tail":55,"wat\
erfall":55,"flamethrower":55,"ice-beam":55,"ice-punch":55,"fire-punch":55,"thunder-punch":55,"fire-b\
last":55,"rock-slide":55,"thunderbolt":55,"thunder":55,"surf":55,"dragon-tail":55,"air-slash":55,"br\
ick-break":55,"hyper-beam":55,"superpower":55,"double-edge":55,"headbutt":55,"protect":55,"substitut\
e":55,"roost":55,"blizzard":55,"reflect":55,"light-screen":55,"dragon-pulse":55,"agility":55,"haze":\
55,"thunder-wave":55,"toxic":55,"body-slam":55,"extreme-speed":55,"aqua-jet":55,"dive":55,"aerial-ac\
e":55,"icy-wind":55,"bulldoze":55,"rock-tomb":55,"roar":55,"whirlwind":55,"scary-face":55,"stone-edg\
e":55,"hurricane":55,"heat-wave":55,"focus-blast":55,"water-gun":55,"bind":55,"leer":55,"swift":55,"\
wing-attack":55,"bubble-beam":55,"low-kick":55,"mud-slap":55,"twister":55,"supersonic":55,"take-down\
":55,"slam":55,"rage":55,"water-pulse":55,"fire-spin":55,"dragon-rage":55,"dragon-breath":55,"incine\
rate":55,"sunny-day":20,"rain-dance":53,"sandstorm":20,"snowscape":20,"defog":20,"dragon-dance":53,"\
cut":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"focus-punch":20,"bi\
de":20,"mist":1,"endure":20,"steel-wing":20,"scale-shot":20,"giga-impact":55},"150":{"shadow-ball":2\
6,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thu\
nder-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"psychic":30,"poison-ja\
b":26,"teleport":1,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"\
protect":20,"substitute":20,"recover":44,"blizzard":44,"reflect":20,"light-screen":20,"psybeam":22,"\
dark-pulse":26,"solar-beam":44,"bulk-up":20,"calm-mind":99,"agility":88,"thunder-wave":20,"will-o-wi\
sp":20,"taunt":20,"toxic":20,"body-slam":36,"dive":26,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"r\
ock-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"hurricane":44,"energy-ball":36,"psyshock"\
:26,"focus-blast":44,"earth-power":36,"aura-sphere":40,"water-gun":10,"confusion":1,"swift":1,"bubbl\
e-beam":18,"low-kick":10,"mud-slap":10,"confuse-ray":1,"disable":1,"take-down":36,"rage":10,"water-p\
ulse":18,"zen-headbutt":26,"night-shade":18,"ancient-power":8,"power-gem":26,"hex":18,"charge-beam":\
10,"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20,"self-des\
truct":36,"amnesia":32,"barrier":1,"nasty-plot":20,"strength":20,"mega-punch":20,"mega-kick":20,"dou\
ble-team":20,"rest":20,"seismic-toss":20,"psywave":1,"pay-day":20,"dream-eater":20,"psystrike":72,"f\
ocus-punch":20,"bide":20,"mist":11,"nightmare":20,"endure":20,"psychic-terrain":20,"trick-room":20,"\
wonder-room":20,"magic-room":20,"gravity":20,"giga-impact":20,"electro-ball":20},"151":{"alluring-vo\
ice":20,"shadow-ball":26,"outrage":44,"fly":36,"dig":26,"earthquake":44,"iron-tail":44,"waterfall":2\
6,"flamethrower":36,"flare-blitz":44,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26\
,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"flash-cannon":26,"surf":36,"scald":2\
6,"psychic":30,"mega-drain":10,"sludge-bomb":36,"poison-jab":26,"dragon-tail":18,"sucker-punch":26,"\
crunch":26,"x-scissor":26,"dazzling-gleam":26,"u-turn":26,"air-slash":26,"teleport":20,"brick-break"\
:26,"hyper-beam":44,"superpower":44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"sub\
stitute":20,"roost":20,"blizzard":44,"stealth-rock":20,"reflect":20,"light-screen":20,"psybeam":18,"\
dark-pulse":26,"dragon-pulse":36,"play-rough":36,"power-whip":44,"solar-beam":44,"bug-buzz":36,"swor\
ds-dance":20,"bulk-up":20,"calm-mind":20,"agility":20,"haze":20,"thunder-wave":20,"will-o-wisp":20,"\
taunt":20,"toxic":20,"body-slam":36,"phantom-force":36,"wild-charge":36,"supercell-slam":44,"dive":2\
6,"flip-turn":18,"flame-charge":10,"aerial-ace":18,"bounce":36,"icy-wind":18,"bulldoze":18,"rock-tom\
b":18,"roar":20,"whirlwind":20,"counter":20,"scary-face":20,"electroweb":18,"string-shot":20,"stone-\
edge":44,"close-combat":44,"megahorn":44,"brave-bird":44,"hurricane":44,"heat-wave":36,"energy-ball"\
:36,"psyshock":26,"focus-blast":44,"earth-power":36,"aura-sphere":90,"water-gun":10,"bind":10,"confu\
sion":1,"hypnosis":20,"swift":11,"bubble-beam":18,"low-kick":10,"mud-slap":10,"twister":10,"bug-bite\
":18,"metal-claw":10,"screech":20,"charm":20,"confuse-ray":20,"defense-curl":20,"focus-energy":20,"t\
ake-down":36,"rollout":10,"pound":1,"rage":10,"water-pulse":18,"fire-fang":18,"ice-fang":18,"thunder\
-fang":18,"zen-headbutt":26,"assurance":18,"fire-spin":10,"night-shade":18,"ancient-power":30,"power\
-gem":26,"silver-wind":18,"dragon-rage":10,"dragon-breath":18,"vacuum-wave":10,"hex":18,"giga-drain"\
:26,"charge-beam":10,"mud-shot":18,"incinerate":18,"mystical-fire":26,"soft-boiled":20,"flash":20,"s\
unny-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20,"defog":20,"synthesis":20,"self-destruct"\
:36,"explosion":44,"transform":10,"thief":36,"rock-polish":20,"work-up":20,"amnesia":10,"barrier":40\
,"dragon-dance":20,"nasty-plot":50,"cut":20,"strength":20,"mega-punch":10,"leaf-blade":20,"egg-bomb"\
:20,"mega-kick":20,"leech-life":20,"pin-missile":20,"icicle-spear":20,"rock-blast":20,"double-team":\
20,"rest":20,"seismic-toss":20,"psywave":33,"super-fang":20,"pay-day":20,"dream-eater":20,"sky-attac\
k":20,"focus-punch":20,"bide":20,"nightmare":20,"endure":20,"electric-terrain":20,"mist":20,"mean-lo\
ok":20,"fairy-wind":20,"grassy-terrain":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"ma\
gic-room":20,"gravity":20,"seed-bomb":20,"pain-split":20,"steel-wing":20,"volt-switch":20,"liquidati\
on":20,"scale-shot":20,"gyro-ball":20,"smart-strike":20,"shadow-claw":20,"last-resort":20,"giga-impa\
ct":20,"reflect-type":1,"electro-ball":20,"scorching-sands":20,"high-horsepower":20,"toxic-spikes":2\
0,"venoshock":20},"152":{"iron-tail":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,\
"reflect":17,"light-screen":31,"razor-leaf":6,"solar-beam":45,"swords-dance":20,"leech-seed":20,"tox\
ic":20,"body-slam":34,"counter":20,"energy-ball":36,"fury-cutter":10,"hidden-power":18,"synthesis":1\
2,"seed-bomb":26,"tackle":1,"vine-whip":10,"growl":1,"poison-powder":9,"mud-slap":10,"charm":20,"tak\
e-down":36,"ancient-power":18,"giga-drain":26},"153":{"iron-tail":44,"double-edge":44,"headbutt":26,\
"protect":20,"substitute":20,"reflect":17,"light-screen":31,"razor-leaf":16,"solar-beam":45,"swords-\
dance":20,"leech-seed":20,"toxic":20,"body-slam":34,"counter":20,"energy-ball":36,"rock-smash":16,"f\
ury-cutter":16,"hidden-power":18,"synthesis":16,"seed-bomb":26,"tackle":16,"vine-whip":16,"growl":16\
,"poison-powder":16,"mud-slap":16,"charm":20,"take-down":36,"ancient-power":18,"giga-drain":26},"154\
":{"outrage":44,"earthquake":44,"iron-tail":44,"dragon-tail":32,"dazzling-gleam":32,"hyper-beam":44,\
"double-edge":44,"headbutt":32,"protect":32,"substitute":32,"reflect":32,"light-screen":32,"razor-le\
af":32,"solar-beam":45,"swords-dance":32,"leech-seed":32,"toxic":32,"body-slam":34,"bulldoze":32,"co\
unter":32,"energy-ball":36,"earth-power":36,"rock-smash":32,"fury-cutter":32,"hidden-power":32,"synt\
hesis":32,"seed-bomb":32,"tackle":32,"vine-whip":32,"growl":32,"poison-powder":32,"mud-slap":32,"cha\
rm":32,"take-down":36,"zen-headbutt":32,"ancient-power":32,"giga-drain":32},"155":{"dig":26,"iron-ta\
il":44,"flamethrower":40,"flare-blitz":44,"fire-blast":44,"double-edge":55,"headbutt":26,"protect":2\
0,"substitute":20,"play-rough":36,"will-o-wisp":20,"toxic":20,"body-slam":36,"quick-attack":13,"wild\
-charge":36,"flame-charge":28,"aerial-ace":18,"roar":20,"heat-wave":36,"reversal":26,"hidden-power":\
18,"iron-head":26,"tackle":1,"ember":10,"fury-swipes":10,"leer":1,"swift":31,"double-kick":10,"mud-s\
lap":10,"defense-curl":22,"take-down":36,"rollout":49,"flame-wheel":19,"fire-fang":18,"zen-headbutt"\
:26,"fire-spin":10,"extrasensory":26,"incinerate":18},"156":{"dig":26,"iron-tail":44,"flamethrower":\
40,"flare-blitz":44,"fire-blast":44,"brick-break":26,"double-edge":55,"headbutt":26,"protect":20,"su\
bstitute":20,"play-rough":36,"will-o-wisp":20,"toxic":20,"body-slam":36,"quick-attack":14,"wild-char\
ge":36,"flame-charge":28,"aerial-ace":18,"roar":20,"heat-wave":36,"rock-smash":14,"reversal":26,"fur\
y-cutter":14,"hidden-power":18,"iron-head":26,"tackle":14,"ember":14,"fury-swipes":14,"leer":14,"swi\
ft":31,"double-kick":14,"mud-slap":14,"defense-curl":22,"take-down":36,"rollout":49,"flame-wheel":19\
,"fire-fang":18,"zen-headbutt":26,"fire-spin":14,"extrasensory":26,"incinerate":18},"157":{"shadow-b\
all":36,"dig":36,"earthquake":44,"iron-tail":44,"flamethrower":40,"flare-blitz":44,"fire-punch":36,"\
thunder-punch":36,"fire-blast":44,"rock-slide":36,"brick-break":36,"hyper-beam":44,"double-edge":38,\
"headbutt":36,"protect":36,"substitute":36,"play-rough":36,"solar-beam":44,"calm-mind":36,"will-o-wi\
sp":36,"toxic":36,"body-slam":36,"quick-attack":36,"wild-charge":36,"flame-charge":36,"aerial-ace":3\
6,"bulldoze":36,"rock-tomb":36,"roar":36,"counter":36,"heat-wave":36,"focus-blast":44,"rock-smash":3\
6,"dynamic-punch":44,"reversal":36,"fury-cutter":36,"hidden-power":36,"iron-head":36,"tackle":36,"em\
ber":36,"fury-swipes":36,"leer":36,"swift":36,"double-kick":36,"low-kick":36,"mud-slap":36,"confuse-\
ray":36,"defense-curl":36,"take-down":36,"rollout":49,"flame-wheel":36,"fire-fang":36,"zen-headbutt"\
:36,"fire-spin":36,"night-shade":36,"hex":36,"extrasensory":36,"incinerate":36},"158":{"dig":26,"iro\
n-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"rock-slide":26,"surf":36,"scald":26,"crunch"\
:27,"brick-break":26,"superpower":48,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"bl\
izzard":44,"swords-dance":20,"toxic":20,"body-slam":36,"aqua-jet":10,"dive":26,"flip-turn":18,"aeria\
l-ace":18,"icy-wind":18,"rock-tomb":18,"counter":20,"scary-face":15,"dynamic-punch":44,"hidden-power\
":18,"whirlpool":10,"hydro-pump":50,"scratch":1,"water-gun":6,"bite":13,"leer":1,"low-kick":10,"mud-\
slap":10,"metal-claw":10,"screech":36,"take-down":36,"slash":34,"rage":8,"water-pulse":18,"ice-fang"\
:20,"ancient-power":18},"159":{"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"\
rock-slide":26,"surf":36,"scald":26,"crunch":27,"brick-break":26,"superpower":48,"double-edge":44,"h\
eadbutt":26,"protect":20,"substitute":20,"blizzard":44,"swords-dance":20,"toxic":20,"body-slam":36,"\
aqua-jet":18,"dive":26,"flip-turn":18,"aerial-ace":18,"icy-wind":18,"rock-tomb":18,"roar":20,"counte\
r":20,"scary-face":18,"rock-smash":18,"dynamic-punch":44,"fury-cutter":18,"hidden-power":18,"whirlpo\
ol":18,"hydro-pump":50,"scratch":18,"water-gun":18,"bite":18,"leer":18,"low-kick":18,"mud-slap":18,"\
metal-claw":18,"screech":36,"take-down":36,"slash":34,"rage":18,"water-pulse":18,"ice-fang":20,"anci\
ent-power":18},"160":{"outrage":44,"dig":30,"earthquake":44,"iron-tail":44,"waterfall":30,"ice-beam"\
:36,"ice-punch":30,"rock-slide":30,"surf":36,"scald":30,"dragon-tail":30,"crunch":30,"brick-break":3\
0,"hyper-beam":44,"superpower":48,"double-edge":44,"headbutt":30,"protect":30,"substitute":30,"blizz\
ard":44,"dragon-pulse":36,"swords-dance":30,"agility":30,"toxic":30,"body-slam":36,"aqua-jet":30,"di\
ve":30,"flip-turn":30,"aerial-ace":30,"icy-wind":30,"bulldoze":30,"rock-tomb":30,"roar":30,"counter"\
:30,"scary-face":30,"focus-blast":44,"rock-smash":30,"dynamic-punch":44,"fury-cutter":30,"hidden-pow\
er":30,"whirlpool":30,"hydro-pump":50,"scratch":30,"water-gun":30,"bite":30,"leer":30,"low-kick":30,\
"mud-slap":30,"metal-claw":30,"screech":36,"take-down":36,"slash":34,"rage":30,"water-pulse":30,"ice\
-fang":30,"ancient-power":30,"mud-shot":30},"161":{"shadow-ball":26,"dig":26,"iron-tail":44,"flameth\
rower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder"\
:44,"surf":36,"sucker-punch":31,"u-turn":26,"brick-break":26,"double-edge":44,"headbutt":26,"protect\
":20,"substitute":20,"blizzard":44,"play-rough":36,"solar-beam":44,"toxic":20,"body-slam":36,"quick-\
attack":7,"dynamic-punch":44,"reversal":26,"fury-cutter":10,"hidden-power":18,"whirlpool":10,"seed-b\
omb":26,"hyper-voice":47,"tackle":10,"scratch":1,"fury-swipes":13,"growl":20,"swift":18,"mud-slap":1\
0,"pursuit":10,"charm":20,"defense-curl":4,"focus-energy":20,"take-down":36,"rollout":10,"slam":25,"\
slash":26,"water-pulse":18,"charge-beam":10},"162":{"shadow-ball":26,"dig":26,"iron-tail":44,"flamet\
hrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder\
":44,"surf":36,"sucker-punch":31,"u-turn":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"head\
butt":26,"protect":20,"substitute":20,"blizzard":44,"play-rough":36,"solar-beam":44,"agility":15,"to\
xic":20,"body-slam":36,"quick-attack":15,"focus-blast":44,"rock-smash":15,"dynamic-punch":44,"revers\
al":26,"fury-cutter":15,"hidden-power":18,"whirlpool":15,"seed-bomb":26,"hyper-voice":47,"tackle":15\
,"scratch":15,"fury-swipes":15,"growl":20,"swift":18,"mud-slap":15,"pursuit":15,"charm":20,"defense-\
curl":15,"focus-energy":20,"take-down":36,"rollout":15,"slam":25,"slash":26,"water-pulse":18,"zen-he\
adbutt":26,"charge-beam":15},"163":{"shadow-ball":26,"fly":36,"psychic":36,"air-slash":18,"double-ed\
ge":44,"protect":20,"substitute":20,"roost":30,"reflect":12,"psybeam":18,"moonblast":33,"calm-mind":\
20,"agility":20,"haze":20,"toxic":20,"aerial-ace":18,"whirlwind":20,"brave-bird":44,"hurricane":44,"\
heat-wave":36,"steel-wing":26,"feint-attack":18,"hidden-power":18,"mean-look":20,"hyper-voice":36,"t\
ackle":3,"peck":1,"growl":1,"confusion":9,"hypnosis":36,"swift":18,"wing-attack":18,"mud-slap":10,"t\
wister":10,"screech":20,"supersonic":20,"confuse-ray":20,"take-down":30,"zen-headbutt":26,"night-sha\
de":18,"silver-wind":18,"extrasensory":21},"164":{"shadow-ball":26,"fly":36,"psychic":36,"air-slash"\
:20,"hyper-beam":44,"double-edge":44,"protect":20,"substitute":20,"roost":30,"reflect":20,"psybeam":\
20,"moonblast":33,"calm-mind":20,"agility":20,"haze":20,"toxic":20,"body-slam":36,"aerial-ace":20,"w\
hirlwind":20,"scary-face":20,"brave-bird":44,"hurricane":44,"heat-wave":36,"steel-wing":26,"feint-at\
tack":20,"hidden-power":20,"future-sight":44,"mean-look":20,"hyper-voice":36,"tackle":20,"peck":20,"\
growl":20,"confusion":20,"hypnosis":36,"swift":20,"wing-attack":20,"mud-slap":20,"twister":20,"scree\
ch":20,"supersonic":20,"confuse-ray":20,"take-down":30,"zen-headbutt":26,"night-shade":20,"silver-wi\
nd":20,"extrasensory":21},"165":{"dig":26,"ice-punch":26,"thunder-punch":26,"u-turn":26,"air-slash":\
36,"brick-break":26,"double-edge":40,"headbutt":26,"protect":20,"substitute":20,"roost":20,"reflect"\
:12,"light-screen":12,"psybeam":18,"solar-beam":44,"bug-buzz":33,"swords-dance":20,"agility":29,"tox\
ic":20,"mach-punch":15,"aerial-ace":18,"counter":20,"string-shot":20,"dynamic-punch":44,"hidden-powe\
r":18,"tackle":1,"swift":8,"bug-bite":18,"screech":20,"supersonic":5,"rollout":10,"silver-wind":19,"\
giga-drain":26},"166":{"dig":26,"ice-punch":26,"thunder-punch":26,"u-turn":26,"air-slash":36,"brick-\
break":26,"hyper-beam":44,"double-edge":40,"headbutt":26,"protect":20,"substitute":20,"roost":20,"re\
flect":18,"light-screen":18,"psybeam":18,"solar-beam":44,"bug-buzz":33,"swords-dance":20,"agility":2\
9,"toxic":20,"mach-punch":18,"aerial-ace":18,"counter":20,"string-shot":20,"focus-blast":44,"rock-sm\
ash":18,"dynamic-punch":44,"hidden-power":18,"tackle":18,"swift":18,"bug-bite":18,"screech":20,"supe\
rsonic":18,"rollout":18,"silver-wind":19,"giga-drain":26},"167":{"dig":26,"psychic":40,"sludge-bomb"\
:36,"poison-jab":43,"sucker-punch":26,"x-scissor":26,"double-edge":44,"protect":20,"substitute":20,"\
psybeam":18,"poison-sting":1,"solar-beam":44,"bug-buzz":36,"agility":33,"toxic":20,"body-slam":36,"b\
ounce":36,"scary-face":12,"electroweb":18,"string-shot":1,"megahorn":44,"hidden-power":18,"spider-we\
b":29,"cross-poison":47,"lunge":26,"fury-swipes":22,"absorb":5,"pursuit":10,"bug-bite":18,"screech":\
20,"disable":20,"night-shade":15,"hex":18,"giga-drain":26},"168":{"dig":26,"psychic":40,"sludge-bomb\
":36,"poison-jab":43,"sucker-punch":26,"x-scissor":26,"hyper-beam":44,"double-edge":44,"protect":22,\
"substitute":22,"psybeam":22,"poison-sting":22,"solar-beam":44,"bug-buzz":36,"swords-dance":22,"agil\
ity":33,"toxic":22,"body-slam":36,"bounce":36,"scary-face":22,"electroweb":22,"string-shot":22,"mega\
horn":44,"hidden-power":22,"spider-web":29,"cross-poison":47,"lunge":26,"fury-swipes":22,"absorb":22\
,"pursuit":22,"bug-bite":22,"screech":22,"disable":22,"focus-energy":22,"assurance":22,"night-shade"\
:22,"hex":22,"giga-drain":26},"169":{"shadow-ball":26,"fly":36,"mega-drain":10,"sludge-bomb":36,"cru\
nch":22,"x-scissor":26,"u-turn":26,"air-slash":33,"hyper-beam":44,"double-edge":44,"headbutt":26,"gu\
st":1,"protect":20,"substitute":20,"roost":20,"dark-pulse":26,"agility":20,"haze":20,"taunt":20,"tox\
ic":1,"quick-attack":22,"aerial-ace":18,"whirlwind":22,"brave-bird":44,"hurricane":44,"heat-wave":36\
,"steel-wing":26,"feint-attack":18,"hidden-power":18,"mean-look":1,"cross-poison":1,"bite":8,"hypnos\
is":6,"swift":12,"wing-attack":4,"astonish":1,"absorb":1,"twister":10,"pursuit":10,"screech":1,"supe\
rsonic":1,"confuse-ray":17,"take-down":36,"rage":10,"zen-headbutt":26,"assurance":18,"hex":18,"giga-\
drain":26,"sunny-day":20,"rain-dance":20,"defog":20,"thief":36,"nasty-plot":20,"leech-life":1,"doubl\
e-team":20,"rest":20,"super-fang":20,"sky-attack":20,"endure":20,"giga-impact":20,"venoshock":43},"1\
70":{"waterfall":26,"ice-beam":36,"thunderbolt":36,"thunder":44,"surf":36,"scald":26,"sucker-punch":\
26,"dazzling-gleam":26,"double-edge":44,"protect":20,"substitute":20,"blizzard":44,"psybeam":18,"agi\
lity":20,"thunder-wave":8,"toxic":20,"wild-charge":36,"discharge":28,"dive":26,"flip-turn":18,"bounc\
e":36,"icy-wind":18,"electroweb":18,"zap-cannon":44,"hidden-power":18,"whirlpool":10,"hydro-pump":44\
,"volt-switch":26,"water-gun":1,"bubble":10,"bubble-beam":12,"screech":20,"supersonic":1,"confuse-ra\
y":16,"take-down":40,"water-pulse":18,"spark":20,"charge-beam":10},"171":{"waterfall":27,"ice-beam":\
36,"thunderbolt":36,"thunder":44,"surf":36,"scald":27,"sucker-punch":27,"dazzling-gleam":27,"hyper-b\
eam":44,"double-edge":44,"protect":27,"substitute":27,"blizzard":44,"psybeam":27,"agility":27,"thund\
er-wave":27,"toxic":27,"wild-charge":36,"discharge":28,"dive":27,"flip-turn":27,"bounce":36,"icy-win\
d":27,"electroweb":27,"zap-cannon":44,"hidden-power":27,"whirlpool":27,"hydro-pump":44,"volt-switch"\
:27,"water-gun":27,"bubble":27,"bubble-beam":27,"screech":27,"supersonic":27,"confuse-ray":27,"take-\
down":40,"water-pulse":27,"spark":27,"charge-beam":27},"172":{"iron-tail":44,"thunder-punch":26,"thu\
nderbolt":36,"thunder":44,"surf":36,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"ref\
lect":20,"light-screen":20,"play-rough":36,"thunder-wave":20,"toxic":20,"body-slam":36,"quick-attack\
":10,"wild-charge":36,"counter":20,"electroweb":18,"reversal":26,"zap-cannon":44,"hidden-power":18,"\
sweet-kiss":8,"present":26,"volt-switch":26,"thunder-shock":1,"tail-whip":1,"swift":18,"mud-slap":10\
,"charm":20,"defense-curl":20,"take-down":36,"rollout":10,"double-slap":10,"spark":18,"charge-beam":\
10,"flash":20,"rain-dance":20,"nasty-plot":13,"mega-punch":20,"mega-kick":20,"volt-tackle":20,"doubl\
e-team":20,"rest":20,"seismic-toss":20,"bide":20,"flail":20,"endure":20,"electric-terrain":20,"fairy\
-wind":20,"electro-ball":20},"173":{"alluring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"fl\
amethrower":36,"fire-blast":44,"psychic":36,"dazzling-gleam":26,"double-edge":44,"headbutt":26,"prot\
ect":20,"substitute":20,"reflect":20,"light-screen":20,"psybeam":18,"moonblast":36,"play-rough":36,"\
solar-beam":44,"calm-mind":20,"thunder-wave":20,"toxic":20,"body-slam":36,"icy-wind":18,"counter":20\
,"psyshock":26,"zap-cannon":44,"hidden-power":18,"belly-drum":20,"sweet-kiss":8,"present":26,"hyper-\
voice":36,"tackle":10,"swift":18,"mud-slap":10,"charm":20,"defense-curl":20,"rollout":10,"pound":1,"\
water-pulse":18,"zen-headbutt":26,"fairy-wind":10,"incinerate":18,"soft-boiled":20,"flash":20,"sunny\
-day":20,"rain-dance":20,"work-up":20,"amnesia":20,"splash":1,"mega-punch":20,"mega-kick":20,"sing":\
4,"double-team":20,"rest":20,"seismic-toss":20,"dream-eater":20,"nightmare":20,"endure":20,"mist":20\
,"wonder-room":20,"gravity":20,"last-resort":20},"174":{"alluring-voice":20,"shadow-ball":26,"dig":2\
6,"flamethrower":36,"fire-blast":44,"psychic":36,"dazzling-gleam":26,"double-edge":44,"headbutt":26,\
"protect":20,"substitute":20,"reflect":20,"light-screen":20,"play-rough":36,"solar-beam":44,"thunder\
-wave":20,"toxic":20,"body-slam":36,"wild-charge":36,"bounce":36,"icy-wind":18,"counter":20,"feint-a\
ttack":18,"zap-cannon":44,"hidden-power":18,"pain-split":20,"sweet-kiss":8,"present":26,"hyper-voice\
":36,"swift":18,"mud-slap":10,"screech":20,"charm":20,"disable":16,"defense-curl":4,"take-down":36,"\
rollout":10,"pound":1,"water-pulse":18,"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":20,"wo\
rk-up":20,"mega-punch":20,"mega-kick":20,"sing":1,"double-team":20,"rest":20,"seismic-toss":20,"drea\
m-eater":20,"perish-song":20,"nightmare":20,"endure":20,"mist":20,"fairy-wind":12,"gravity":20,"last\
-resort":20},"175":{"shadow-ball":26,"flamethrower":36,"fire-blast":44,"psychic":36,"dazzling-gleam"\
:26,"double-edge":38,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"reflect":20,"light-\
screen":20,"moonblast":36,"play-rough":36,"solar-beam":44,"calm-mind":20,"thunder-wave":20,"toxic":2\
0,"body-slam":36,"aerial-ace":18,"counter":20,"psyshock":26,"rock-smash":10,"zap-cannon":44,"hidden-\
power":18,"future-sight":44,"morning-sun":20,"sweet-kiss":4,"present":26,"hyper-voice":36,"tackle":1\
0,"peck":10,"growl":1,"swift":18,"mud-slap":10,"charm":12,"defense-curl":20,"rollout":10,"pound":1,"\
water-pulse":18,"zen-headbutt":26,"ancient-power":16,"fairy-wind":10,"extrasensory":26,"incinerate":\
18,"mystical-fire":26},"176":{"shadow-ball":26,"fly":36,"flamethrower":36,"fire-blast":44,"psychic":\
36,"dazzling-gleam":26,"air-slash":26,"brick-break":26,"hyper-beam":44,"double-edge":38,"headbutt":2\
6,"tri-attack":26,"protect":20,"substitute":20,"roost":20,"reflect":20,"light-screen":20,"moonblast"\
:36,"play-rough":36,"solar-beam":44,"calm-mind":20,"thunder-wave":20,"toxic":20,"body-slam":36,"aeri\
al-ace":18,"counter":20,"heat-wave":36,"psyshock":26,"rock-smash":10,"steel-wing":26,"zap-cannon":44\
,"hidden-power":18,"future-sight":44,"morning-sun":20,"sweet-kiss":1,"present":26,"hyper-voice":36,"\
tackle":10,"peck":10,"growl":1,"swift":18,"mud-slap":10,"twister":10,"charm":12,"defense-curl":20,"r\
ollout":10,"pound":1,"water-pulse":18,"zen-headbutt":26,"ancient-power":16,"silver-wind":18,"fairy-w\
ind":1,"extrasensory":26,"incinerate":18,"mystical-fire":26},"177":{"shadow-ball":26,"drill-peck":26\
,"psychic":35,"sucker-punch":26,"dazzling-gleam":26,"u-turn":26,"air-slash":26,"teleport":10,"double\
-edge":44,"protect":20,"substitute":20,"roost":20,"reflect":20,"light-screen":20,"solar-beam":44,"ca\
lm-mind":20,"haze":20,"thunder-wave":20,"toxic":20,"quick-attack":10,"aerial-ace":18,"heat-wave":36,\
"psyshock":26,"steel-wing":26,"feint-attack":18,"hidden-power":18,"future-sight":45,"pain-split":20,\
"peck":1,"leer":1,"swift":18,"twister":10,"confuse-ray":15,"zen-headbutt":26,"night-shade":20,"silve\
r-wind":18,"giga-drain":26},"178":{"shadow-ball":26,"fly":36,"drill-peck":26,"psychic":35,"sucker-pu\
nch":26,"dazzling-gleam":26,"u-turn":26,"air-slash":25,"teleport":25,"hyper-beam":44,"double-edge":4\
4,"protect":25,"substitute":25,"roost":25,"reflect":25,"light-screen":25,"solar-beam":44,"calm-mind"\
:25,"haze":25,"thunder-wave":25,"toxic":25,"quick-attack":25,"aerial-ace":25,"heat-wave":36,"psyshoc\
k":26,"steel-wing":26,"feint-attack":25,"hidden-power":25,"future-sight":45,"pain-split":25,"peck":2\
5,"leer":25,"swift":25,"twister":25,"confuse-ray":25,"zen-headbutt":26,"night-shade":25,"silver-wind\
":25,"giga-drain":26},"179":{"dig":26,"iron-tail":44,"thunderbolt":36,"thunder":46,"dazzling-gleam":\
26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":43,"agili\
ty":20,"thunder-wave":4,"toxic":20,"body-slam":36,"wild-charge":36,"discharge":32,"electroweb":18,"z\
ap-cannon":44,"hidden-power":18,"cotton-spore":11,"volt-switch":26,"tackle":1,"thunder-shock":8,"gro\
wl":1,"swift":18,"screech":20,"sand-attack":20,"confuse-ray":25,"defense-curl":20,"take-down":30,"po\
wer-gem":29,"charge-beam":10},"180":{"dig":26,"iron-tail":44,"ice-punch":26,"fire-punch":26,"thunder\
-punch":26,"thunderbolt":36,"thunder":46,"dazzling-gleam":26,"brick-break":26,"double-edge":44,"head\
butt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":43,"agility":20,"thunder-wave":15,\
"toxic":20,"body-slam":36,"wild-charge":36,"discharge":32,"roar":20,"counter":20,"electroweb":18,"ro\
ck-smash":15,"dynamic-punch":44,"zap-cannon":44,"hidden-power":18,"cotton-spore":15,"volt-switch":26\
,"tackle":15,"thunder-shock":15,"growl":15,"swift":18,"low-kick":15,"screech":20,"sand-attack":20,"c\
onfuse-ray":25,"defense-curl":20,"take-down":30,"power-gem":29,"charge-beam":15},"181":{"outrage":44\
,"dig":30,"iron-tail":44,"ice-punch":30,"fire-punch":30,"thunder-punch":30,"thunderbolt":36,"thunder\
":46,"dragon-tail":30,"dazzling-gleam":30,"brick-break":30,"hyper-beam":44,"double-edge":44,"headbut\
t":30,"protect":30,"substitute":30,"reflect":30,"light-screen":43,"dragon-pulse":30,"agility":30,"th\
under-wave":30,"toxic":30,"body-slam":36,"wild-charge":36,"supercell-slam":44,"discharge":32,"bulldo\
ze":30,"roar":30,"counter":30,"electroweb":30,"focus-blast":44,"rock-smash":30,"dynamic-punch":44,"z\
ap-cannon":38,"hidden-power":30,"cotton-spore":30,"volt-switch":30,"tackle":30,"thunder-shock":30,"g\
rowl":30,"swift":30,"low-kick":30,"screech":30,"sand-attack":30,"confuse-ray":30,"defense-curl":30,"\
take-down":30,"power-gem":30,"charge-beam":30},"182":{"mega-drain":1,"sludge-bomb":36,"dazzling-glea\
m":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"acid\
":1,"razor-leaf":18,"moonblast":30,"play-rough":36,"solar-beam":46,"swords-dance":20,"sleep-powder":\
1,"leech-seed":20,"toxic":1,"stun-spore":1,"energy-ball":36,"hidden-power":18,"synthesis":20,"moonli\
ght":1,"seed-bomb":26,"poison-powder":1,"absorb":1,"charm":20,"growth":1,"take-down":36,"rage":10,"g\
iga-drain":1,"flash":20,"sunny-day":1,"quiver-dance":1,"cut":20,"leaf-blade":1,"double-team":20,"res\
t":20,"petal-dance":1,"flail":20,"endure":20,"grassy-terrain":1,"giga-impact":20,"venoshock":20},"18\
3":{"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"surf":36,"scald":26,"brick-\
break":26,"superpower":38,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,\
"light-screen":20,"play-rough":30,"toxic":20,"body-slam":36,"aqua-jet":10,"dive":26,"bounce":15,"icy\
-wind":18,"bulldoze":18,"rock-smash":10,"dynamic-punch":44,"hidden-power":18,"whirlpool":10,"future-\
sight":44,"belly-drum":20,"present":26,"hydro-pump":38,"hyper-voice":36,"tackle":1,"water-gun":1,"bu\
bble":10,"tail-whip":1,"swift":18,"bubble-beam":6,"mud-slap":10,"charm":9,"supersonic":20,"defense-c\
url":1,"take-down":36,"rollout":1,"slam":12,"water-pulse":18,"mud-shot":18},"184":{"dig":26,"iron-ta\
il":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"surf":36,"scald":26,"brick-break":26,"hyper-beam\
":44,"superpower":38,"double-edge":38,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"ligh\
t-screen":20,"play-rough":30,"toxic":20,"body-slam":36,"aqua-jet":18,"dive":26,"bounce":18,"icy-wind\
":18,"bulldoze":18,"focus-blast":44,"rock-smash":18,"dynamic-punch":44,"hidden-power":18,"whirlpool"\
:18,"future-sight":44,"belly-drum":20,"present":26,"hydro-pump":38,"hyper-voice":36,"tackle":18,"wat\
er-gun":18,"bubble":18,"tail-whip":18,"swift":18,"bubble-beam":18,"mud-slap":18,"charm":18,"superson\
ic":20,"defense-curl":18,"take-down":36,"rollout":18,"slam":18,"water-pulse":18,"mud-shot":18},"185"\
:{"dig":26,"earthquake":44,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"rock-slide":32,"sucker\
-punch":28,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute"\
:20,"rock-throw":1,"stealth-rock":20,"calm-mind":20,"taunt":20,"toxic":20,"body-slam":36,"bulldoze":\
18,"rock-tomb":20,"counter":40,"stone-edge":30,"earth-power":36,"rock-smash":10,"dynamic-punch":44,"\
feint-attack":18,"hidden-power":18,"spikes":20,"smack-down":10,"tackle":10,"low-kick":36,"mud-slap":\
10,"harden":20,"defense-curl":20,"take-down":36,"rollout":10,"slam":1,"power-gem":26,"mud-shot":18},\
"186":{"dig":26,"earthquake":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"surf":36,"scald":26,"ps\
ychic":36,"brick-break":26,"hyper-beam":44,"double-edge":38,"headbutt":26,"protect":20,"substitute":\
20,"blizzard":44,"haze":20,"toxic":20,"body-slam":1,"dive":26,"bounce":1,"icy-wind":18,"bulldoze":18\
,"counter":20,"focus-blast":44,"earth-power":30,"rock-smash":10,"dynamic-punch":44,"hidden-power":18\
,"whirlpool":10,"belly-drum":1,"hydro-pump":38,"hyper-voice":30,"water-gun":1,"bubble":1,"hypnosis":\
1,"swift":18,"bubble-beam":1,"low-kick":26,"mud-slap":10,"screech":20,"defense-curl":20,"take-down":\
36,"pound":1,"double-slap":15,"rage":10,"water-pulse":18,"mud-shot":1,"rain-dance":1,"snowscape":20,\
"thief":36,"amnesia":20,"splash":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"r\
est":20,"seismic-toss":20,"focus-punch":20,"perish-song":1,"mist":20,"endure":20,"liquidation":20,"g\
iga-impact":20},"187":{"mega-drain":25,"dazzling-gleam":26,"u-turn":37,"double-edge":44,"headbutt":2\
6,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"solar-beam":44,"swords-dance":20,"sle\
ep-powder":16,"leech-seed":22,"toxic":20,"aerial-ace":18,"bounce":46,"stun-spore":14,"energy-ball":3\
6,"hidden-power":18,"synthesis":4,"cotton-spore":34,"lunge":26,"seed-bomb":26,"tackle":8,"growl":20,\
"tail-whip":6,"confusion":10,"poison-powder":12,"absorb":1,"charm":20,"defense-curl":20,"take-down":\
36,"silver-wind":18,"fairy-wind":10,"giga-drain":43},"188":{"mega-drain":25,"dazzling-gleam":26,"u-t\
urn":37,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"\
solar-beam":44,"swords-dance":20,"sleep-powder":18,"leech-seed":22,"toxic":20,"aerial-ace":18,"bounc\
e":46,"stun-spore":18,"energy-ball":36,"hidden-power":18,"synthesis":18,"cotton-spore":34,"lunge":26\
,"seed-bomb":26,"tackle":18,"growl":20,"tail-whip":18,"confusion":18,"poison-powder":18,"absorb":18,\
"charm":20,"defense-curl":20,"take-down":36,"silver-wind":18,"fairy-wind":18,"giga-drain":43},"189":\
{"mega-drain":27,"dazzling-gleam":27,"u-turn":37,"hyper-beam":44,"double-edge":44,"headbutt":27,"pro\
tect":27,"substitute":27,"reflect":27,"light-screen":27,"solar-beam":44,"swords-dance":27,"sleep-pow\
der":27,"leech-seed":27,"toxic":27,"aerial-ace":27,"bounce":46,"stun-spore":27,"energy-ball":36,"hid\
den-power":27,"synthesis":27,"cotton-spore":34,"lunge":27,"seed-bomb":27,"tackle":27,"growl":27,"tai\
l-whip":27,"confusion":27,"poison-powder":27,"absorb":27,"charm":27,"defense-curl":27,"take-down":36\
,"silver-wind":27,"fairy-wind":27,"giga-drain":43},"190":{"shadow-ball":26,"dig":26,"iron-tail":44,"\
ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder":44,"u-turn":26,"brick-br\
eak":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"solar-beam":44,"agility":29,"th\
under-wave":20,"taunt":20,"toxic":20,"body-slam":36,"quick-attack":10,"aerial-ace":18,"bounce":36,"c\
ounter":20,"rock-smash":10,"dynamic-punch":44,"fury-cutter":10,"zap-cannon":44,"hidden-power":18,"sm\
ack-down":10,"seed-bomb":26,"scratch":1,"fury-swipes":18,"tail-whip":1,"swift":22,"low-kick":10,"ast\
onish":8,"mud-slap":10,"pursuit":10,"screech":25,"sand-attack":4,"defense-curl":20,"take-down":36,"s\
lam":26,"double-slap":10,"water-pulse":18,"mud-shot":18},"191":{"mega-drain":10,"sludge-bomb":36,"do\
uble-edge":38,"protect":20,"substitute":20,"light-screen":20,"razor-leaf":16,"solar-beam":38,"swords\
-dance":20,"leech-seed":13,"toxic":20,"energy-ball":36,"earth-power":36,"hidden-power":18,"synthesis\
":28,"morning-sun":20,"seed-bomb":43,"tackle":10,"absorb":1,"growth":1,"take-down":36,"giga-drain":2\
2},"192":{"mega-drain":10,"sludge-bomb":36,"dazzling-gleam":26,"hyper-beam":44,"double-edge":38,"pro\
tect":20,"substitute":20,"light-screen":20,"razor-leaf":16,"solar-beam":38,"swords-dance":20,"leech-\
seed":13,"toxic":20,"energy-ball":36,"earth-power":36,"hidden-power":18,"synthesis":28,"morning-sun"\
:20,"seed-bomb":43,"tackle":10,"absorb":1,"growth":1,"take-down":36,"pound":1,"giga-drain":22},"193"\
:{"shadow-ball":26,"psychic":36,"u-turn":49,"air-slash":54,"double-edge":44,"headbutt":26,"gust":10,\
"protect":20,"substitute":20,"roost":20,"solar-beam":44,"bug-buzz":57,"swords-dance":20,"toxic":20,"\
quick-attack":6,"aerial-ace":18,"whirlwind":20,"string-shot":20,"reversal":26,"steel-wing":26,"feint\
-attack":18,"hidden-power":18,"lunge":26,"tackle":1,"hypnosis":38,"swift":18,"wing-attack":43,"pursu\
it":30,"bug-bite":18,"screech":46,"supersonic":22,"take-down":36,"ancient-power":33,"silver-wind":18\
,"giga-drain":26},"194":{"dig":26,"earthquake":40,"iron-tail":44,"waterfall":26,"ice-beam":36,"ice-p\
unch":26,"rock-slide":26,"surf":36,"scald":26,"sludge-bomb":36,"double-edge":44,"headbutt":26,"prote\
ct":20,"substitute":20,"recover":20,"blizzard":44,"stealth-rock":20,"haze":12,"toxic":36,"body-slam"\
:36,"dive":26,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"counter":20,"stone-edge":44,"earth-power":\
36,"rock-smash":10,"dynamic-punch":44,"hidden-power":18,"whirlpool":10,"spikes":20,"hydro-pump":44,"\
water-gun":1,"tail-whip":1,"double-kick":10,"mud-slap":10,"defense-curl":20,"take-down":36,"rollout"\
:10,"slam":16,"water-pulse":18,"ancient-power":18,"mud-shot":8},"195":{"dig":26,"earthquake":40,"iro\
n-tail":44,"waterfall":26,"ice-beam":36,"ice-punch":26,"rock-slide":26,"surf":36,"scald":26,"sludge-\
bomb":36,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":2\
0,"recover":20,"blizzard":44,"stealth-rock":20,"haze":20,"toxic":36,"body-slam":36,"dive":26,"icy-wi\
nd":20,"bulldoze":20,"rock-tomb":20,"counter":20,"stone-edge":44,"focus-blast":44,"earth-power":36,"\
rock-smash":20,"dynamic-punch":44,"hidden-power":20,"whirlpool":20,"spikes":20,"hydro-pump":44,"wate\
r-gun":20,"tail-whip":20,"double-kick":20,"mud-slap":20,"defense-curl":20,"take-down":36,"rollout":2\
0,"slam":20,"water-pulse":20,"ancient-power":20,"mud-shot":20},"196":{"alluring-voice":20,"shadow-ba\
ll":26,"dig":26,"iron-tail":44,"psychic":40,"dazzling-gleam":26,"hyper-beam":44,"double-edge":38,"he\
adbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"psybeam":25,"calm-mind":34,"\
thunder-wave":20,"toxic":20,"body-slam":36,"quick-attack":6,"roar":20,"psyshock":26,"zap-cannon":44,\
"hidden-power":18,"future-sight":50,"morning-sun":30,"hyper-voice":36,"tackle":1,"growl":1,"tail-whi\
p":1,"bite":1,"confusion":1,"swift":10,"double-kick":10,"mud-slap":10,"charm":1,"sand-attack":1,"con\
fuse-ray":20,"focus-energy":36,"take-down":30,"rage":10,"zen-headbutt":26,"power-gem":26,"flash":20,\
"sunny-day":20,"rain-dance":20,"covet":1,"work-up":20,"cut":20,"double-team":20,"rest":20,"pay-day":\
20,"dream-eater":20,"flail":20,"nightmare":20,"endure":20,"psychic-terrain":20,"trick-room":20,"magi\
c-room":20,"gravity":20,"last-resort":41,"giga-impact":20},"197":{"alluring-voice":20,"shadow-ball":\
26,"dig":26,"iron-tail":44,"psychic":36,"sucker-punch":26,"crunch":26,"hyper-beam":44,"double-edge":\
38,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":20,"dark-pulse":40,"calm-m\
ind":34,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"quick-attack":6,"roar":20,"scary-fac\
e":20,"feint-attack":18,"zap-cannon":44,"hidden-power":18,"moonlight":30,"mean-look":50,"hyper-voice\
":36,"tackle":1,"growl":1,"tail-whip":1,"bite":1,"swift":1,"double-kick":10,"mud-slap":10,"pursuit":\
10,"screech":45,"charm":1,"sand-attack":1,"confuse-ray":20,"focus-energy":36,"take-down":30,"rage":1\
0,"assurance":25,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"covet":1,"work-up":20,"cut":2\
0,"double-team":20,"rest":20,"pay-day":20,"dream-eater":20,"flail":20,"nightmare":20,"endure":20,"wo\
nder-room":20,"last-resort":41,"giga-impact":20},"198":{"shadow-ball":26,"fly":36,"drill-peck":26,"p\
sychic":36,"sucker-punch":55,"u-turn":26,"air-slash":26,"hyper-beam":44,"double-edge":44,"gust":10,"\
protect":20,"substitute":20,"roost":20,"dark-pulse":26,"calm-mind":20,"haze":11,"thunder-wave":20,"t\
aunt":31,"toxic":20,"quick-attack":10,"aerial-ace":18,"icy-wind":18,"whirlwind":20,"scary-face":20,"\
brave-bird":44,"hurricane":44,"heat-wave":36,"steel-wing":26,"feint-attack":35,"hidden-power":18,"me\
an-look":41,"peck":1,"swift":18,"wing-attack":15,"astonish":1,"mud-slap":10,"twister":10,"pursuit":5\
,"screech":20,"confuse-ray":20,"take-down":36,"assurance":25,"night-shade":21,"hex":18},"199":{"shad\
ow-ball":26,"dig":26,"earthquake":44,"iron-tail":44,"waterfall":26,"flamethrower":36,"ice-beam":36,"\
ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"surf":30,"scald":2\
6,"psychic":36,"dragon-tail":18,"teleport":20,"brick-break":26,"hyper-beam":44,"double-edge":44,"hea\
dbutt":21,"tri-attack":26,"protect":20,"substitute":20,"blizzard":44,"reflect":20,"light-screen":20,\
"psybeam":18,"calm-mind":20,"thunder-wave":20,"toxic":20,"body-slam":36,"dive":26,"icy-wind":18,"bul\
ldoze":18,"rock-tomb":18,"counter":20,"psyshock":26,"focus-blast":44,"rock-smash":10,"dynamic-punch"\
:44,"fury-cutter":10,"zap-cannon":44,"hidden-power":18,"whirlpool":10,"future-sight":44,"belly-drum"\
:20,"hydro-pump":44,"tackle":1,"water-gun":1,"growl":1,"confusion":1,"swift":18,"bubble-beam":18,"mu\
d-slap":10,"disable":15,"take-down":36,"stomp":18,"rage":10,"water-pulse":18,"zen-headbutt":24,"powe\
r-gem":1,"mud-shot":18,"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":42,"snowscape":20,"amn\
esia":27,"nasty-plot":1,"strength":20,"mega-punch":20,"mega-kick":20,"slack-off":33,"double-team":20\
,"rest":20,"seismic-toss":20,"pay-day":20,"dream-eater":20,"focus-punch":20,"nightmare":20,"endure":\
20,"mean-look":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"liquidation":20,"giga-impac\
t":20},"200":{"shadow-ball":41,"thunderbolt":36,"thunder":44,"psychic":36,"sucker-punch":26,"dazzlin\
g-gleam":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"psybeam":28\
,"dark-pulse":26,"calm-mind":20,"thunder-wave":20,"will-o-wisp":20,"taunt":20,"toxic":20,"phantom-fo\
rce":36,"aerial-ace":18,"icy-wind":18,"scary-face":20,"energy-ball":36,"psyshock":26,"zap-cannon":44\
,"hidden-power":18,"future-sight":44,"pain-split":32,"mean-look":19,"hyper-voice":36,"growl":1,"conf\
usion":10,"hypnosis":20,"swift":18,"astonish":10,"screech":20,"charm":20,"confuse-ray":14,"defense-c\
url":20,"night-shade":18,"power-gem":55,"hex":23,"extrasensory":26,"charge-beam":10},"201":{"hidden-\
power":1},"202":{"counter":1,"mirror-coat":1,"charm":1},"203":{"shadow-ball":26,"earthquake":44,"iro\
n-tail":44,"thunderbolt":36,"thunder":44,"psychic":50,"sucker-punch":26,"crunch":37,"dazzling-gleam"\
:26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"light-\
screen":20,"psybeam":19,"calm-mind":20,"agility":23,"thunder-wave":20,"toxic":20,"body-slam":36,"bul\
ldoze":18,"mirror-coat":20,"energy-ball":36,"psyshock":26,"rock-smash":10,"zap-cannon":44,"hidden-po\
wer":18,"future-sight":44,"mean-look":20,"hyper-voice":36,"tackle":1,"growl":1,"confusion":1,"swift"\
:18,"double-kick":10,"low-kick":10,"astonish":1,"mud-slap":10,"confuse-ray":20,"take-down":36,"stomp\
":14,"zen-headbutt":32,"assurance":10,"charge-beam":10},"204":{"dig":26,"earthquake":44,"rock-slide"\
:26,"poison-jab":26,"double-edge":45,"headbutt":26,"protect":1,"substitute":20,"stealth-rock":20,"re\
flect":20,"light-screen":20,"solar-beam":44,"bug-buzz":36,"toxic":20,"body-slam":36,"bulldoze":18,"r\
ock-tomb":18,"counter":20,"string-shot":20,"rock-smash":10,"reversal":26,"rapid-spin":17,"hidden-pow\
er":18,"pain-split":20,"spikes":28,"lunge":26,"seed-bomb":26,"tackle":1,"swift":18,"bug-bite":9,"def\
ense-curl":20,"take-down":30,"rollout":10,"giga-drain":26},"205":{"dig":31,"earthquake":44,"rock-sli\
de":31,"flash-cannon":31,"poison-jab":31,"hyper-beam":44,"double-edge":45,"headbutt":31,"protect":31\
,"substitute":31,"stealth-rock":31,"reflect":31,"light-screen":31,"solar-beam":44,"bug-buzz":36,"thu\
nder-wave":31,"toxic":31,"body-slam":36,"bulldoze":31,"rock-tomb":31,"counter":31,"string-shot":31,"\
stone-edge":44,"earth-power":36,"rock-smash":31,"reversal":31,"rapid-spin":31,"zap-cannon":38,"hidde\
n-power":31,"pain-split":31,"spikes":31,"iron-head":31,"lunge":31,"seed-bomb":31,"volt-switch":31,"t\
ackle":31,"swift":31,"bug-bite":31,"defense-curl":31,"take-down":31,"rollout":31,"giga-drain":31},"2\
06":{"shadow-ball":26,"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"fire-\
blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"poison-jab":26,"air-slash":26,"hyper-beam":\
44,"double-edge":52,"headbutt":26,"protect":20,"substitute":20,"roost":40,"blizzard":44,"stealth-roc\
k":20,"solar-beam":44,"calm-mind":20,"agility":20,"thunder-wave":20,"toxic":20,"body-slam":32,"wild-\
charge":36,"bulldoze":18,"rock-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"earth-power":3\
6,"rock-smash":10,"zap-cannon":44,"hidden-power":18,"pain-split":20,"lunge":26,"hyper-voice":36,"bin\
d":10,"bite":18,"astonish":10,"mud-slap":4,"pursuit":10,"screech":16,"defense-curl":1,"take-down":36\
,"rollout":8,"rage":10,"water-pulse":18,"zen-headbutt":26,"ancient-power":20,"hex":18,"charge-beam":\
10,"mud-shot":18,"incinerate":18},"207":{"dig":26,"earthquake":44,"iron-tail":44,"rock-slide":26,"sl\
udge-bomb":36,"poison-jab":26,"crunch":26,"x-scissor":40,"u-turn":30,"brick-break":26,"double-edge":\
44,"headbutt":26,"protect":20,"substitute":20,"roost":20,"crabhammer":44,"stealth-rock":20,"poison-s\
ting":1,"dark-pulse":26,"swords-dance":50,"agility":20,"taunt":20,"toxic":20,"quick-attack":13,"aeri\
al-ace":18,"bulldoze":18,"rock-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"earth-power":3\
6,"rock-smash":10,"steel-wing":26,"feint-attack":19,"fury-cutter":16,"hidden-power":18,"spikes":20,"\
cross-poison":26,"lunge":26,"swift":18,"wing-attack":18,"mud-slap":10,"bug-bite":18,"metal-claw":10,\
"screech":35,"sand-attack":4,"harden":7,"take-down":36,"slash":27,"fire-fang":18,"ice-fang":18,"thun\
der-fang":18,"mud-shot":18},"208":{"dig":20,"earthquake":35,"iron-tail":38,"rock-slide":18,"flash-ca\
nnon":26,"dragon-tail":18,"crunch":1,"hyper-beam":44,"double-edge":45,"headbutt":26,"protect":20,"su\
bstitute":20,"rock-throw":1,"stealth-rock":5,"dark-pulse":26,"dragon-pulse":36,"taunt":20,"toxic":20\
,"body-slam":36,"bulldoze":11,"rock-tomb":10,"roar":20,"scary-face":20,"stone-edge":46,"earth-power"\
:36,"rock-smash":10,"hidden-power":18,"iron-head":26,"smack-down":4,"tackle":1,"bind":1,"mud-slap":1\
0,"twister":10,"screech":1,"harden":1,"defense-curl":20,"take-down":36,"rollout":1,"slam":25,"rage":\
10,"fire-fang":1,"ice-fang":1,"thunder-fang":1,"ancient-power":18,"dragon-breath":12,"sunny-day":20,\
"sandstorm":22,"self-destruct":36,"explosion":44,"rock-polish":1,"dragon-dance":20,"cut":20,"strengt\
h":20,"rock-blast":20,"double-team":20,"rest":20,"flail":20,"endure":20,"mean-look":20,"gyro-ball":2\
0,"giga-impact":20,"scorching-sands":20,"high-horsepower":34},"209":{"shadow-ball":26,"dig":26,"eart\
hquake":44,"flamethrower":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"thun\
derbolt":36,"thunder":44,"sludge-bomb":36,"crunch":49,"dazzling-gleam":26,"brick-break":26,"superpow\
er":44,"double-edge":44,"headbutt":19,"protect":20,"substitute":20,"reflect":20,"lick":13,"play-roug\
h":37,"solar-beam":44,"bulk-up":20,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"wild-char\
ge":36,"bulldoze":18,"roar":25,"counter":20,"scary-face":1,"close-combat":44,"rock-smash":10,"dynami\
c-punch":44,"reversal":26,"feint-attack":18,"zap-cannon":44,"hidden-power":18,"present":26,"hyper-vo\
ice":36,"tackle":1,"growl":20,"tail-whip":1,"bite":7,"leer":20,"low-kick":10,"mud-slap":10,"charm":1\
,"defense-curl":20,"take-down":36,"rage":31,"water-pulse":18,"fire-fang":1,"ice-fang":1,"thunder-fan\
g":1,"incinerate":18},"210":{"shadow-ball":26,"outrage":38,"dig":26,"earthquake":44,"iron-tail":44,"\
flamethrower":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"\
thunderbolt":36,"thunder":44,"sludge-bomb":36,"crunch":49,"dazzling-gleam":26,"brick-break":26,"hype\
r-beam":44,"superpower":44,"double-edge":44,"headbutt":23,"protect":23,"substitute":23,"reflect":23,\
"lick":23,"play-rough":37,"solar-beam":44,"bulk-up":23,"thunder-wave":23,"taunt":23,"toxic":23,"body\
-slam":36,"wild-charge":36,"bulldoze":23,"rock-tomb":23,"roar":25,"counter":23,"scary-face":23,"ston\
e-edge":44,"close-combat":44,"focus-blast":44,"rock-smash":23,"dynamic-punch":44,"reversal":26,"fein\
t-attack":23,"zap-cannon":44,"hidden-power":23,"present":26,"hyper-voice":36,"tackle":23,"growl":23,\
"tail-whip":23,"bite":23,"leer":23,"low-kick":23,"mud-slap":23,"charm":23,"defense-curl":23,"take-do\
wn":36,"rage":31,"water-pulse":23,"fire-fang":23,"ice-fang":23,"thunder-fang":23,"incinerate":23},"2\
11":{"shadow-ball":26,"waterfall":26,"ice-beam":36,"surf":36,"scald":26,"sludge-bomb":36,"poison-jab\
":40,"crunch":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"blizzard":44,"poison-s\
ting":1,"swords-dance":20,"agility":20,"haze":20,"thunder-wave":20,"taunt":20,"toxic":52,"aqua-jet":\
10,"dive":26,"flip-turn":18,"bounce":36,"icy-wind":18,"scary-face":20,"reversal":26,"hidden-power":1\
8,"whirlpool":10,"pain-split":20,"spikes":20,"hydro-pump":44,"tackle":1,"water-gun":8,"bubble":10,"s\
wift":18,"bubble-beam":18,"astonish":10,"supersonic":20,"harden":4,"defense-curl":20,"take-down":48,\
"rollout":10,"water-pulse":18,"assurance":18,"hex":18,"mud-shot":18},"212":{"flash-cannon":26,"x-sci\
ssor":34,"u-turn":26,"air-slash":1,"brick-break":26,"hyper-beam":44,"superpower":44,"double-edge":44\
,"headbutt":26,"protect":20,"substitute":20,"roost":20,"light-screen":20,"bug-buzz":36,"swords-dance\
":25,"agility":1,"toxic":20,"quick-attack":1,"aerial-ace":11,"counter":20,"scary-face":20,"close-com\
bat":43,"rock-smash":10,"reversal":26,"steel-wing":26,"fury-cutter":1,"hidden-power":18,"iron-head":\
36,"cross-poison":26,"lunge":26,"bullet-punch":1,"leer":1,"swift":18,"wing-attack":1,"pursuit":9,"bu\
g-bite":18,"metal-claw":12,"focus-energy":4,"take-down":36,"slash":24,"rage":10,"assurance":18,"silv\
er-wind":6,"vacuum-wave":1,"sunny-day":20,"rain-dance":20,"sandstorm":20,"defog":20,"thief":36,"cut"\
:20,"strength":20,"night-slash":45,"double-team":16,"rest":20,"endure":20,"morning-sun":20,"giga-imp\
act":20,"venoshock":20},"213":{"dig":26,"earthquake":44,"rock-slide":40,"sludge-bomb":36,"double-edg\
e":44,"headbutt":26,"protect":20,"substitute":20,"rock-throw":15,"stealth-rock":20,"acid":10,"toxic"\
:20,"body-slam":36,"bulldoze":18,"rock-tomb":18,"string-shot":20,"stone-edge":60,"earth-power":36,"r\
ock-smash":10,"reversal":26,"hidden-power":18,"smack-down":10,"bind":10,"mud-slap":10,"bug-bite":30,\
"withdraw":1,"defense-curl":20,"rollout":5,"ancient-power":18,"mud-shot":18},"214":{"dig":26,"earthq\
uake":44,"rock-slide":26,"brick-break":30,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":2\
0,"substitute":20,"bug-buzz":36,"swords-dance":50,"bulk-up":20,"toxic":20,"body-slam":36,"aerial-ace\
":15,"bulldoze":18,"rock-tomb":18,"circle-throw":18,"counter":25,"stone-edge":44,"close-combat":60,"\
megahorn":55,"focus-blast":44,"rock-smash":10,"reversal":26,"fury-cutter":10,"hidden-power":18,"spik\
es":20,"lunge":26,"smack-down":10,"tackle":1,"leer":1,"low-kick":10,"pursuit":10,"bug-bite":18,"hard\
en":20,"take-down":36,"horn-attack":20,"slash":26,"fury-attack":5,"assurance":18,"vacuum-wave":10},"\
215":{"shadow-ball":26,"dig":26,"iron-tail":44,"ice-beam":36,"ice-punch":26,"surf":36,"poison-jab":2\
6,"x-scissor":26,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"ice-s\
hard":10,"blizzard":44,"reflect":20,"dark-pulse":26,"swords-dance":20,"calm-mind":20,"agility":48,"t\
aunt":6,"toxic":20,"quick-attack":12,"aerial-ace":18,"icy-wind":24,"counter":20,"scary-face":20,"roc\
k-smash":10,"dynamic-punch":44,"reversal":26,"feint-attack":18,"fury-cutter":10,"hidden-power":18,"w\
hirlpool":10,"icicle-crash":36,"scratch":1,"fury-swipes":30,"bite":18,"leer":1,"swift":18,"low-kick"\
:10,"mud-slap":10,"pursuit":10,"metal-claw":18,"screech":54,"defense-curl":20,"take-down":36,"slash"\
:60,"water-pulse":18},"216":{"dig":26,"earthquake":44,"ice-punch":26,"fire-punch":26,"thunder-punch"\
:26,"rock-slide":26,"crunch":26,"brick-break":26,"superpower":44,"double-edge":44,"headbutt":26,"pro\
tect":20,"substitute":20,"lick":1,"play-rough":36,"swords-dance":20,"bulk-up":20,"taunt":20,"toxic":\
20,"body-slam":36,"aerial-ace":18,"bulldoze":18,"rock-tomb":18,"roar":20,"counter":20,"close-combat"\
:44,"rock-smash":10,"dynamic-punch":44,"cross-chop":44,"feint-attack":15,"fury-cutter":10,"zap-canno\
n":44,"hidden-power":18,"belly-drum":20,"smack-down":10,"seed-bomb":26,"hyper-voice":36,"tackle":10,\
"scratch":1,"fury-swipes":8,"leer":20,"swift":18,"low-kick":10,"mud-slap":10,"metal-claw":10,"charm"\
:36,"defense-curl":20,"focus-energy":20,"take-down":36,"rollout":10,"slash":29},"217":{"dig":30,"ear\
thquake":44,"ice-punch":30,"fire-punch":30,"thunder-punch":30,"rock-slide":30,"crunch":30,"brick-bre\
ak":30,"hyper-beam":44,"superpower":44,"double-edge":44,"headbutt":30,"protect":30,"substitute":30,"\
lick":30,"play-rough":36,"swords-dance":30,"bulk-up":30,"taunt":30,"toxic":30,"body-slam":36,"aerial\
-ace":30,"bulldoze":30,"rock-tomb":30,"roar":30,"counter":30,"scary-face":38,"stone-edge":44,"close-\
combat":44,"focus-blast":44,"rock-smash":30,"dynamic-punch":44,"cross-chop":44,"feint-attack":30,"fu\
ry-cutter":30,"zap-cannon":44,"hidden-power":30,"belly-drum":30,"smack-down":30,"seed-bomb":30,"hype\
r-voice":36,"tackle":30,"scratch":30,"fury-swipes":30,"leer":30,"swift":30,"low-kick":30,"mud-slap":\
30,"metal-claw":30,"charm":36,"defense-curl":30,"focus-energy":30,"take-down":36,"rollout":30,"slash\
":30},"218":{"earthquake":44,"flamethrower":48,"fire-blast":44,"rock-slide":29,"double-edge":44,"pro\
tect":20,"substitute":20,"recover":43,"rock-throw":8,"stealth-rock":20,"reflect":20,"light-screen":2\
0,"will-o-wisp":20,"toxic":20,"body-slam":41,"flame-charge":10,"bulldoze":18,"rock-tomb":18,"stone-e\
dge":44,"heat-wave":36,"earth-power":50,"rock-smash":10,"hidden-power":18,"pain-split":20,"smack-dow\
n":10,"ember":6,"mud-slap":10,"smog":1,"harden":13,"defense-curl":20,"take-down":36,"rollout":10,"fi\
re-spin":10,"ancient-power":22,"power-gem":26,"mud-shot":18,"incinerate":15},"219":{"earthquake":44,\
"flamethrower":48,"flare-blitz":44,"fire-blast":44,"rock-slide":38,"hyper-beam":44,"double-edge":44,\
"protect":38,"substitute":38,"recover":43,"rock-throw":38,"stealth-rock":38,"reflect":38,"light-scre\
en":38,"solar-beam":44,"will-o-wisp":38,"toxic":38,"body-slam":41,"flame-charge":38,"bulldoze":38,"r\
ock-tomb":38,"stone-edge":44,"heat-wave":38,"earth-power":38,"rock-smash":38,"hidden-power":38,"pain\
-split":38,"smack-down":38,"ember":38,"mud-slap":38,"smog":38,"harden":38,"defense-curl":38,"take-do\
wn":38,"rollout":38,"fire-spin":38,"ancient-power":38,"power-gem":38,"mud-shot":38,"incinerate":38},\
"220":{"dig":26,"earthquake":45,"ice-beam":36,"rock-slide":26,"superpower":44,"double-edge":44,"head\
butt":26,"protect":20,"substitute":20,"ice-shard":15,"blizzard":50,"stealth-rock":20,"reflect":20,"l\
ight-screen":20,"haze":20,"toxic":20,"body-slam":36,"icy-wind":30,"bulldoze":18,"rock-tomb":18,"roar\
":20,"scary-face":20,"stone-edge":44,"earth-power":36,"rock-smash":10,"reversal":26,"hidden-power":1\
8,"powder-snow":5,"icicle-crash":36,"smack-down":10,"tackle":1,"bite":18,"mud-slap":1,"charm":20,"de\
fense-curl":20,"take-down":40,"ice-fang":18,"ancient-power":18,"mud-shot":18},"221":{"dig":33,"earth\
quake":45,"ice-beam":36,"rock-slide":33,"hyper-beam":44,"superpower":44,"double-edge":44,"headbutt":\
33,"protect":33,"substitute":33,"ice-shard":33,"blizzard":50,"stealth-rock":33,"reflect":33,"light-s\
creen":33,"haze":33,"toxic":33,"body-slam":36,"icy-wind":33,"bulldoze":33,"rock-tomb":33,"roar":33,"\
scary-face":33,"stone-edge":44,"earth-power":36,"rock-smash":33,"reversal":33,"hidden-power":33,"pow\
der-snow":33,"icicle-crash":36,"smack-down":33,"tackle":33,"peck":33,"bite":33,"mud-slap":33,"charm"\
:33,"defense-curl":33,"take-down":40,"horn-attack":33,"fury-attack":33,"ice-fang":33,"ancient-power"\
:33,"mud-shot":33},"222":{"shadow-ball":26,"dig":26,"earthquake":44,"ice-beam":36,"rock-slide":26,"s\
urf":36,"scald":26,"psychic":36,"sucker-punch":26,"double-edge":44,"headbutt":26,"protect":20,"subst\
itute":20,"recover":50,"blizzard":44,"stealth-rock":20,"reflect":20,"light-screen":20,"calm-mind":20\
,"toxic":20,"body-slam":36,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"mirror-coat":55,"stone-edge":\
44,"earth-power":45,"rock-smash":10,"hidden-power":18,"whirlpool":10,"hydro-pump":44,"tackle":1,"wat\
er-gun":5,"bubble":10,"bubble-beam":25,"mud-slap":10,"screech":20,"confuse-ray":20,"harden":1,"defen\
se-curl":20,"rollout":10,"water-pulse":18,"ancient-power":20,"power-gem":40},"223":{"waterfall":26,"\
flamethrower":36,"ice-beam":32,"fire-blast":44,"surf":36,"scald":26,"psychic":36,"hyper-beam":44,"do\
uble-edge":44,"protect":20,"substitute":20,"blizzard":44,"psybeam":12,"haze":20,"thunder-wave":20,"t\
oxic":20,"dive":26,"bounce":36,"icy-wind":18,"string-shot":20,"octazooka":18,"hidden-power":18,"whir\
lpool":10,"hydro-pump":38,"smack-down":10,"seed-bomb":26,"water-gun":1,"bubble":10,"swift":18,"bubbl\
e-beam":20,"aurora-beam":16,"mud-slap":10,"screech":20,"supersonic":20,"defense-curl":20,"focus-ener\
gy":8,"water-pulse":4,"assurance":18,"charge-beam":10,"mud-shot":18,"incinerate":18},"224":{"waterfa\
ll":26,"flamethrower":36,"ice-beam":32,"fire-blast":44,"flash-cannon":26,"surf":36,"scald":26,"psych\
ic":36,"sludge-bomb":36,"hyper-beam":44,"double-edge":44,"protect":25,"substitute":25,"blizzard":44,\
"psybeam":25,"haze":25,"thunder-wave":25,"toxic":25,"dive":26,"bounce":36,"icy-wind":25,"string-shot\
":25,"energy-ball":36,"octazooka":25,"hidden-power":25,"whirlpool":25,"hydro-pump":38,"smack-down":2\
5,"seed-bomb":26,"water-gun":25,"bubble":25,"bind":25,"swift":25,"bubble-beam":25,"aurora-beam":25,"\
mud-slap":25,"screech":25,"supersonic":25,"defense-curl":25,"focus-energy":25,"water-pulse":25,"assu\
rance":25,"charge-beam":25,"mud-shot":25,"incinerate":25},"225":{"fly":36,"ice-beam":36,"ice-punch":\
26,"drill-peck":25,"air-slash":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"p\
rotect":20,"substitute":20,"ice-shard":10,"blizzard":44,"agility":20,"haze":20,"toxic":20,"body-slam\
":36,"quick-attack":10,"aerial-ace":18,"bounce":36,"icy-wind":18,"counter":20,"brave-bird":44,"rever\
sal":26,"steel-wing":26,"rapid-spin":10,"hidden-power":18,"future-sight":44,"spikes":20,"present":1,\
"seed-bomb":26,"swift":18,"aurora-beam":18,"mud-slap":10,"take-down":36,"rollout":10,"water-pulse":1\
8,"assurance":18},"226":{"earthquake":44,"waterfall":26,"ice-beam":36,"rock-slide":26,"surf":36,"sca\
ld":26,"air-slash":32,"hyper-beam":44,"double-edge":44,"headbutt":28,"protect":20,"substitute":20,"r\
oost":1,"blizzard":44,"psybeam":1,"agility":20,"haze":20,"toxic":20,"body-slam":36,"dive":26,"aerial\
-ace":18,"bounce":40,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"mirror-coat":20,"string-shot":20,"h\
urricane":44,"hidden-power":18,"whirlpool":10,"iron-head":26,"hydro-pump":48,"seed-bomb":26,"tackle"\
:1,"water-gun":1,"bubble":10,"swift":18,"wing-attack":1,"bubble-beam":24,"mud-slap":10,"twister":10,\
"supersonic":1,"confuse-ray":20,"take-down":44,"slam":26,"water-pulse":12,"assurance":18},"227":{"fl\
y":36,"rock-slide":26,"drill-peck":36,"flash-cannon":26,"x-scissor":26,"air-slash":26,"hyper-beam":4\
4,"double-edge":44,"protect":20,"substitute":20,"roost":20,"stealth-rock":20,"dark-pulse":26,"swords\
-dance":20,"agility":16,"taunt":20,"toxic":20,"aerial-ace":18,"icy-wind":18,"rock-tomb":18,"roar":20\
,"whirlwind":20,"counter":20,"brave-bird":52,"hurricane":44,"rock-smash":10,"reversal":26,"steel-win\
g":28,"fury-cutter":10,"hidden-power":18,"spikes":44,"iron-head":26,"peck":1,"leer":1,"swift":18,"wi\
ng-attack":20,"mud-slap":10,"twister":10,"pursuit":10,"metal-claw":12,"sand-attack":4,"take-down":36\
,"slash":24,"fury-attack":8,"assurance":18},"228":{"shadow-ball":26,"iron-tail":44,"flamethrower":44\
,"flare-blitz":44,"fire-blast":44,"sludge-bomb":36,"sucker-punch":26,"crunch":49,"double-edge":44,"h\
eadbutt":26,"protect":20,"substitute":20,"dark-pulse":26,"solar-beam":44,"will-o-wisp":20,"taunt":20\
,"toxic":20,"body-slam":36,"flame-charge":10,"roar":13,"counter":20,"scary-face":20,"heat-wave":36,"\
rock-smash":10,"reversal":26,"feint-attack":32,"hidden-power":18,"pain-split":20,"hyper-voice":36,"e\
mber":1,"bite":16,"leer":1,"swift":18,"mud-slap":10,"smog":8,"pursuit":10,"charm":20,"take-down":36,\
"rage":10,"fire-fang":28,"thunder-fang":18,"fire-spin":10,"mud-shot":18,"incinerate":18},"229":{"sha\
dow-ball":26,"iron-tail":44,"flamethrower":44,"flare-blitz":44,"fire-blast":44,"sludge-bomb":36,"suc\
ker-punch":26,"crunch":49,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":24,"substitute":2\
4,"dark-pulse":26,"solar-beam":44,"will-o-wisp":24,"taunt":24,"toxic":24,"body-slam":36,"flame-charg\
e":24,"roar":24,"counter":24,"scary-face":24,"heat-wave":36,"rock-smash":24,"reversal":26,"feint-att\
ack":32,"hidden-power":24,"pain-split":24,"hyper-voice":36,"ember":24,"bite":24,"leer":24,"swift":24\
,"mud-slap":24,"smog":24,"pursuit":24,"charm":24,"take-down":36,"rage":24,"fire-fang":28,"thunder-fa\
ng":24,"fire-spin":24,"mud-shot":24,"incinerate":24},"230":{"outrage":44,"waterfall":27,"ice-beam":3\
6,"flash-cannon":26,"surf":36,"scald":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20\
,"substitute":20,"blizzard":44,"dragon-pulse":36,"agility":23,"toxic":20,"body-slam":36,"dive":26,"f\
lip-turn":18,"bounce":36,"icy-wind":18,"scary-face":20,"hurricane":44,"octazooka":18,"hidden-power":\
18,"whirlpool":1,"iron-head":26,"hydro-pump":38,"water-gun":1,"bubble":1,"leer":1,"swift":18,"bubble\
-beam":18,"aurora-beam":18,"twister":1,"disable":32,"focus-energy":14,"take-down":36,"rage":10,"wate\
r-pulse":35,"dragon-rage":10,"dragon-breath":20,"rain-dance":65,"snowscape":20,"dragon-dance":48,"sp\
lash":20,"smokescreen":1,"double-team":20,"rest":20,"flail":20,"endure":20,"liquidation":20,"wave-cr\
ash":72,"scale-shot":20,"giga-impact":20},"231":{"dig":26,"earthquake":44,"iron-tail":44,"rock-slide\
":26,"superpower":44,"double-edge":42,"headbutt":26,"protect":20,"substitute":20,"ice-shard":10,"ste\
alth-rock":20,"play-rough":36,"toxic":20,"body-slam":36,"bulldoze":18,"rock-tomb":18,"roar":20,"coun\
ter":20,"stone-edge":44,"earth-power":36,"rock-smash":10,"hidden-power":18,"iron-head":26,"smack-dow\
n":10,"seed-bomb":26,"hyper-voice":36,"tackle":1,"water-gun":10,"growl":1,"mud-slap":10,"charm":33,"\
defense-curl":1,"focus-energy":20,"take-down":30,"rollout":10,"slam":24,"ancient-power":18,"mud-shot\
":18},"232":{"dig":26,"earthquake":43,"iron-tail":44,"rock-slide":26,"poison-jab":26,"hyper-beam":44\
,"superpower":44,"double-edge":42,"headbutt":26,"protect":25,"substitute":25,"ice-shard":25,"stealth\
-rock":25,"play-rough":36,"toxic":25,"body-slam":36,"bounce":36,"bulldoze":25,"rock-tomb":25,"roar":\
25,"counter":25,"scary-face":37,"stone-edge":44,"earth-power":36,"rock-smash":25,"rapid-spin":25,"hi\
dden-power":25,"iron-head":26,"smack-down":25,"seed-bomb":26,"hyper-voice":36,"tackle":25,"water-gun\
":25,"growl":25,"mud-slap":25,"charm":33,"defense-curl":25,"focus-energy":25,"take-down":30,"rollout\
":25,"slam":25,"horn-attack":25,"fury-attack":25,"fire-fang":25,"ice-fang":25,"thunder-fang":25,"ass\
urance":25,"ancient-power":25,"mud-shot":25},"233":{"shadow-ball":26,"iron-tail":44,"ice-beam":36,"t\
hunderbolt":30,"thunder":44,"psychic":36,"teleport":20,"hyper-beam":40,"double-edge":50,"headbutt":2\
6,"tri-attack":21,"protect":20,"substitute":20,"recover":18,"blizzard":44,"reflect":20,"psybeam":7,"\
solar-beam":44,"agility":9,"thunder-wave":9,"toxic":20,"discharge":40,"aerial-ace":18,"icy-wind":18,\
"electroweb":18,"psyshock":26,"zap-cannon":44,"hidden-power":18,"pain-split":20,"tackle":1,"thunder-\
shock":5,"swift":18,"defense-curl":1,"take-down":36,"rage":10,"spark":15,"zen-headbutt":26,"charge-b\
eam":10,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"double-team":20,"rest":20,"dream-eater\
":20,"nightmare":20,"endure":20,"trick-room":20,"wonder-room":20,"gravity":20,"last-resort":20,"giga\
-impact":20},"234":{"shadow-ball":26,"dig":26,"earthquake":44,"iron-tail":44,"thunderbolt":36,"thund\
er":44,"psychic":36,"sucker-punch":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"s\
ubstitute":20,"reflect":20,"light-screen":20,"psybeam":18,"solar-beam":44,"calm-mind":27,"agility":2\
0,"thunder-wave":20,"toxic":20,"body-slam":36,"wild-charge":36,"bounce":36,"bulldoze":18,"roar":20,"\
scary-face":20,"megahorn":44,"energy-ball":36,"psyshock":26,"earth-power":36,"hidden-power":18,"futu\
re-sight":44,"lunge":26,"tackle":1,"bite":18,"confusion":10,"hypnosis":10,"leer":3,"swift":18,"doubl\
e-kick":10,"astonish":7,"mud-slap":10,"sand-attack":16,"confuse-ray":23,"disable":20,"take-down":30,\
"stomp":13,"rage":10,"zen-headbutt":38,"extrasensory":26,"charge-beam":10},"235":{},"236":{"earthqua\
ke":44,"rock-slide":26,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,\
"bulk-up":20,"toxic":20,"body-slam":36,"mach-punch":10,"high-jump-kick":44,"bulldoze":18,"counter":2\
0,"rock-smash":10,"rapid-spin":10,"hidden-power":18,"bullet-punch":10,"tackle":1,"swift":18,"low-kic\
k":10,"mud-slap":10,"pursuit":10,"focus-energy":1,"take-down":36,"vacuum-wave":10,"sunny-day":20,"ra\
in-dance":20,"thief":36,"work-up":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"\
rest":20,"seismic-toss":20,"endure":20},"237":{"dig":32,"earthquake":44,"rock-slide":26,"sucker-punc\
h":24,"brick-break":26,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"bulk-up":20,"agi\
lity":28,"toxic":20,"body-slam":36,"quick-attack":20,"mach-punch":20,"high-jump-kick":44,"aerial-ace\
":20,"bulldoze":20,"counter":40,"stone-edge":44,"close-combat":38,"focus-blast":44,"triple-kick":20,\
"rock-smash":20,"reversal":26,"rapid-spin":20,"hidden-power":20,"bullet-punch":20,"tackle":20,"swift\
":20,"low-kick":20,"mud-slap":20,"twister":20,"pursuit":20,"focus-energy":20,"take-down":36,"rollout\
":20,"vacuum-wave":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"thief":36,"work-up":20,"strengt\
h":20,"mega-punch":20,"mega-kick":20,"rolling-kick":1,"double-team":20,"rest":20,"seismic-toss":20,"\
endure":20,"gyro-ball":20,"giga-impact":20},"238":{"shadow-ball":26,"ice-beam":36,"ice-punch":28,"ps\
ychic":32,"double-edge":44,"protect":20,"substitute":20,"blizzard":48,"reflect":20,"light-screen":20\
,"lick":1,"calm-mind":20,"toxic":20,"body-slam":36,"icy-wind":18,"counter":20,"psyshock":26,"dynamic\
-punch":44,"hidden-power":18,"powder-snow":4,"sweet-kiss":36,"mean-look":40,"confusion":12,"mud-slap\
":10,"charm":20,"pound":1,"water-pulse":18,"zen-headbutt":26,"flash":20,"rain-dance":20,"snowscape":\
20,"thief":36,"covet":16,"meditate":20,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"sing":18,"dou\
ble-team":20,"rest":20,"seismic-toss":20,"dream-eater":20,"perish-song":41,"lovely-kiss":20,"nightma\
re":20,"endure":20,"trick-room":20,"wonder-room":20,"magic-room":20},"239":{"ice-punch":26,"fire-pun\
ch":26,"thunder-punch":28,"thunderbolt":40,"thunder":48,"psychic":36,"brick-break":26,"double-edge":\
44,"headbutt":26,"protect":20,"substitute":20,"light-screen":44,"thunder-wave":20,"taunt":20,"toxic"\
:20,"body-slam":36,"quick-attack":1,"wild-charge":36,"supercell-slam":44,"discharge":32,"counter":20\
,"electroweb":18,"focus-blast":44,"rock-smash":10,"dynamic-punch":44,"cross-chop":44,"zap-cannon":44\
,"hidden-power":18,"volt-switch":26,"thunder-shock":4,"leer":1,"swift":12,"karate-chop":10,"low-kick\
":36,"mud-slap":10,"screech":24,"take-down":36,"spark":18,"charge-beam":10,"flash":20,"rain-dance":2\
0,"thief":36,"meditate":20,"barrier":20,"mega-punch":20,"mega-kick":20,"rolling-kick":20,"double-tea\
m":20,"rest":20,"seismic-toss":20,"focus-punch":20,"endure":20,"electric-terrain":20,"electro-ball":\
22},"240":{"iron-tail":44,"flamethrower":40,"flare-blitz":44,"fire-punch":28,"thunder-punch":26,"fir\
e-blast":48,"psychic":36,"poison-jab":26,"brick-break":26,"double-edge":44,"headbutt":26,"protect":2\
0,"substitute":20,"will-o-wisp":20,"toxic":20,"body-slam":36,"mach-punch":10,"flame-charge":10,"coun\
ter":20,"scary-face":24,"heat-wave":36,"rock-smash":10,"dynamic-punch":44,"cross-chop":44,"feint-att\
ack":18,"hidden-power":18,"belly-drum":20,"tackle":10,"ember":4,"leer":1,"karate-chop":10,"low-kick"\
:36,"mud-slap":10,"smog":1,"screech":20,"confuse-ray":20,"poison-gas":20,"focus-energy":20,"take-dow\
n":36,"flame-wheel":16,"fire-spin":10,"incinerate":18,"sunny-day":31,"thief":36,"barrier":20,"mega-p\
unch":20,"mega-kick":20,"smokescreen":8,"double-team":20,"rest":20,"seismic-toss":20,"focus-punch":2\
0,"endure":20},"241":{"shadow-ball":26,"earthquake":44,"iron-tail":44,"ice-beam":36,"ice-punch":26,"\
fire-punch":26,"thunder-punch":26,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf":36,"brick-bre\
ak":26,"hyper-beam":44,"double-edge":44,"headbutt":25,"protect":20,"substitute":20,"blizzard":44,"st\
ealth-rock":20,"play-rough":45,"solar-beam":44,"thunder-wave":20,"toxic":20,"body-slam":40,"icy-wind\
":18,"bulldoze":18,"rock-tomb":18,"counter":20,"focus-blast":44,"rock-smash":10,"dynamic-punch":44,"\
reversal":26,"zap-cannon":44,"hidden-power":18,"whirlpool":10,"milk-drink":35,"present":26,"iron-hea\
d":26,"tackle":1,"growl":1,"mud-slap":10,"charm":50,"defense-curl":10,"rollout":5,"stomp":15,"water-\
pulse":18,"zen-headbutt":30},"242":{"alluring-voice":20,"shadow-ball":26,"earthquake":44,"iron-tail"\
:44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":4\
4,"rock-slide":26,"thunderbolt":36,"thunder":44,"psychic":36,"dazzling-gleam":26,"teleport":20,"bric\
k-break":26,"hyper-beam":44,"double-edge":38,"headbutt":26,"tri-attack":26,"protect":20,"substitute"\
:20,"blizzard":44,"stealth-rock":20,"reflect":20,"light-screen":34,"solar-beam":44,"calm-mind":25,"t\
hunder-wave":20,"toxic":20,"body-slam":36,"wild-charge":36,"icy-wind":18,"bulldoze":18,"rock-tomb":1\
8,"counter":20,"focus-blast":44,"rock-smash":10,"dynamic-punch":44,"zap-cannon":44,"hidden-power":18\
,"sweet-kiss":1,"present":26,"hyper-voice":36,"tackle":1,"water-gun":10,"growl":1,"tail-whip":1,"swi\
ft":18,"bubble-beam":18,"mud-slap":10,"charm":1,"defense-curl":1,"take-down":30,"rollout":10,"pound"\
:1,"double-slap":1,"rage":10,"water-pulse":18,"zen-headbutt":26,"fairy-wind":6,"charge-beam":10,"inc\
inerate":18,"soft-boiled":10,"flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20\
,"thief":36,"covet":1,"work-up":20,"strength":20,"mega-punch":20,"egg-bomb":28,"mega-kick":20,"sing"\
:16,"double-team":20,"rest":20,"seismic-toss":20,"dream-eater":20,"focus-punch":20,"endure":20,"elec\
tric-terrain":20,"mean-look":20,"gravity":20,"last-resort":48,"giga-impact":20},"243":{"shadow-ball"\
:26,"dig":26,"iron-tail":44,"thunderbolt":36,"thunder":72,"scald":26,"crunch":42,"hyper-beam":44,"do\
uble-edge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":60,"light-screen":20,"calm-mind":\
18,"agility":20,"thunder-wave":20,"toxic":20,"body-slam":36,"quick-attack":1,"extreme-speed":1,"wild\
-charge":36,"supercell-slam":44,"discharge":54,"bulldoze":18,"roar":24,"scary-face":20,"electroweb":\
18,"aura-sphere":26,"rock-smash":10,"zap-cannon":78,"hidden-power":18,"iron-head":26,"volt-switch":2\
6,"thunder-shock":1,"bite":12,"leer":1,"swift":18,"mud-slap":10,"take-down":36,"spark":6,"thunder-fa\
ng":30,"extrasensory":48,"charge-beam":10},"244":{"shadow-ball":26,"dig":26,"iron-tail":44,"flamethr\
ower":36,"flare-blitz":44,"fire-blast":72,"crunch":42,"hyper-beam":44,"double-edge":44,"headbutt":26\
,"protect":20,"substitute":20,"reflect":20,"solar-beam":44,"calm-mind":18,"agility":20,"will-o-wisp"\
:20,"toxic":20,"body-slam":36,"extreme-speed":1,"flame-charge":10,"bulldoze":18,"roar":24,"scary-fac\
e":36,"stone-edge":44,"heat-wave":36,"rock-smash":10,"reversal":26,"sacred-fire":30,"hidden-power":1\
8,"iron-head":26,"ember":1,"bite":12,"leer":1,"swift":18,"mud-slap":10,"take-down":36,"stomp":1,"fla\
me-wheel":6,"fire-fang":30,"fire-spin":10,"extrasensory":48,"incinerate":18},"245":{"shadow-ball":26\
,"dig":26,"iron-tail":44,"waterfall":26,"ice-beam":36,"surf":54,"scald":26,"crunch":42,"air-slash":2\
6,"hyper-beam":44,"double-edge":44,"headbutt":26,"gust":1,"protect":20,"substitute":20,"blizzard":78\
,"reflect":20,"calm-mind":18,"agility":20,"toxic":20,"body-slam":36,"extreme-speed":1,"dive":26,"icy\
-wind":18,"bulldoze":18,"roar":24,"mirror-coat":60,"rock-smash":10,"hidden-power":18,"whirlpool":10,\
"iron-head":26,"hydro-pump":72,"water-gun":1,"bite":12,"leer":1,"swift":18,"bubble-beam":18,"aurora-\
beam":18,"mud-slap":10,"take-down":36,"water-pulse":6,"ice-fang":30,"extrasensory":48},"246":{"outra\
ge":44,"dig":26,"earthquake":31,"iron-tail":44,"rock-slide":15,"crunch":27,"brick-break":26,"hyper-b\
eam":42,"superpower":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"rock-throw":3,"\
stealth-rock":20,"dark-pulse":24,"taunt":20,"toxic":20,"body-slam":36,"bulldoze":18,"rock-tomb":18,"\
scary-face":12,"stone-edge":33,"earth-power":36,"rock-smash":10,"hidden-power":18,"iron-head":26,"sm\
ack-down":10,"tackle":1,"bite":9,"leer":1,"mud-slap":10,"pursuit":10,"screech":21,"focus-energy":20,\
"take-down":36,"stomp":18,"assurance":18,"ancient-power":18,"mud-shot":18},"247":{"outrage":44,"dig"\
:30,"earthquake":31,"iron-tail":44,"rock-slide":30,"crunch":30,"brick-break":30,"hyper-beam":42,"sup\
erpower":44,"double-edge":44,"headbutt":30,"protect":30,"substitute":30,"rock-throw":30,"stealth-roc\
k":30,"dark-pulse":30,"taunt":30,"toxic":30,"body-slam":36,"aerial-ace":30,"bulldoze":30,"rock-tomb"\
:30,"scary-face":30,"stone-edge":33,"earth-power":36,"rock-smash":30,"hidden-power":30,"iron-head":3\
0,"smack-down":30,"tackle":30,"bite":30,"leer":30,"mud-slap":30,"pursuit":30,"screech":30,"focus-ene\
rgy":30,"take-down":36,"stomp":30,"assurance":30,"ancient-power":30,"mud-shot":30},"248":{"outrage":\
55,"dig":55,"earthquake":55,"iron-tail":55,"flamethrower":55,"ice-beam":55,"ice-punch":55,"fire-punc\
h":55,"thunder-punch":55,"fire-blast":55,"rock-slide":55,"thunderbolt":55,"thunder":55,"surf":55,"dr\
agon-tail":55,"crunch":55,"brick-break":55,"hyper-beam":55,"superpower":55,"double-edge":55,"headbut\
t":55,"protect":55,"substitute":55,"blizzard":55,"rock-throw":55,"stealth-rock":55,"dark-pulse":55,"\
dragon-pulse":55,"thunder-wave":55,"taunt":55,"toxic":55,"body-slam":55,"aerial-ace":55,"icy-wind":5\
5,"bulldoze":55,"rock-tomb":55,"roar":55,"counter":55,"scary-face":55,"stone-edge":55,"focus-blast":\
55,"earth-power":55,"rock-smash":55,"dynamic-punch":55,"fury-cutter":55,"hidden-power":55,"whirlpool\
":55,"iron-head":55,"hydro-pump":55,"smack-down":55,"tackle":55,"bite":55,"leer":55,"low-kick":55,"m\
ud-slap":55,"pursuit":55,"screech":55,"focus-energy":55,"take-down":55,"stomp":55,"water-pulse":55,"\
fire-fang":55,"ice-fang":55,"thunder-fang":55,"assurance":55,"ancient-power":55,"power-gem":55,"drag\
on-breath":55,"mud-shot":55,"incinerate":55},"249":{"shadow-ball":26,"fly":36,"earthquake":44,"iron-\
tail":44,"waterfall":26,"ice-beam":36,"thunderbolt":36,"thunder":44,"surf":36,"psychic":36,"dragon-t\
ail":18,"air-slash":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"gust":1,"protect":20,"substit\
ute":20,"roost":20,"recover":45,"blizzard":44,"reflect":20,"light-screen":20,"dragon-pulse":36,"calm\
-mind":27,"thunder-wave":20,"toxic":20,"body-slam":36,"dive":26,"aerial-ace":18,"icy-wind":18,"bulld\
oze":18,"roar":20,"whirlwind":1,"scary-face":20,"brave-bird":44,"hurricane":44,"psyshock":26,"earth-\
power":36,"rock-smash":10,"steel-wing":26,"aeroblast":54,"zap-cannon":44,"hidden-power":18,"whirlpoo\
l":10,"future-sight":81,"iron-head":26,"hydro-pump":72,"hyper-voice":36,"swift":18,"mud-slap":10,"tw\
ister":10,"take-down":36,"water-pulse":18,"zen-headbutt":26,"ancient-power":1,"dragon-breath":18,"ex\
trasensory":36,"giga-drain":26,"charge-beam":10},"250":{"shadow-ball":26,"fly":36,"earthquake":44,"f\
lamethrower":36,"flare-blitz":44,"fire-blast":72,"thunderbolt":36,"thunder":44,"psychic":36,"air-sla\
sh":26,"hyper-beam":44,"double-edge":44,"gust":1,"protect":20,"substitute":20,"roost":20,"recover":4\
5,"reflect":20,"light-screen":20,"solar-beam":44,"calm-mind":27,"thunder-wave":20,"will-o-wisp":20,"\
toxic":20,"body-slam":36,"flame-charge":10,"aerial-ace":18,"bulldoze":18,"roar":20,"whirlwind":1,"br\
ave-bird":44,"hurricane":44,"heat-wave":36,"earth-power":36,"rock-smash":10,"steel-wing":26,"sacred-\
fire":54,"zap-cannon":44,"hidden-power":18,"future-sight":81,"iron-head":26,"hyper-voice":36,"swift"\
:18,"mud-slap":10,"twister":10,"take-down":36,"zen-headbutt":26,"fire-spin":10,"ancient-power":1,"dr\
agon-breath":18,"extrasensory":36,"giga-drain":26,"charge-beam":10,"incinerate":18,"mystical-fire":2\
6},"251":{"shadow-ball":26,"psychic":36,"sucker-punch":26,"dazzling-gleam":26,"u-turn":26,"hyper-bea\
m":44,"double-edge":44,"protect":20,"substitute":20,"recover":60,"stealth-rock":20,"reflect":20,"lig\
ht-screen":20,"solar-beam":44,"swords-dance":20,"calm-mind":20,"leech-seed":50,"thunder-wave":20,"to\
xic":20,"aerial-ace":18,"energy-ball":36,"earth-power":36,"aura-sphere":26,"hidden-power":18,"future\
-sight":70,"synthesis":20,"seed-bomb":26,"confusion":1,"swift":18,"mud-slap":10,"defense-curl":20,"w\
ater-pulse":18,"zen-headbutt":26,"ancient-power":30,"silver-wind":18,"giga-drain":26,"charge-beam":1\
0},"462":{"thunderbolt":34,"thunder":43,"flash-cannon":25,"teleport":30,"hyper-beam":44,"double-edge\
":44,"headbutt":30,"tri-attack":1,"protect":30,"substitute":30,"reflect":30,"light-screen":13,"thund\
er-wave":1,"toxic":30,"wild-charge":36,"discharge":40,"electroweb":30,"body-slam":36,"hidden-power":\
18,"iron-head":26,"mirror-coat":1,"supercell-slam":44,"volt-switch":26,"zap-cannon":1,"tackle":1,"th\
under-shock":1,"swift":33,"screech":24,"supersonic":1,"confuse-ray":30,"take-down":36,"rollout":30,"\
rage":30,"spark":18,"charge-beam":30,"flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-\
destruct":36,"explosion":44,"barrier":1,"sonic-boom":1,"double-team":20,"rest":20,"endure":20,"elect\
ric-terrain":20,"gravity":20,"gyro-ball":20,"giga-impact":20,"electro-ball":20},"463":{"shadow-ball"\
:26,"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-pun\
ch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"surf":36,"d\
ragon-tail":18,"brick-break":26,"hyper-beam":44,"double-edge":25,"headbutt":26,"protect":20,"substit\
ute":20,"blizzard":44,"lick":1,"acid":10,"power-whip":1,"solar-beam":44,"swords-dance":20,"toxic":20\
,"body-slam":36,"icy-wind":18,"bulldoze":11,"rock-tomb":18,"counter":20,"belly-drum":60,"focus-blast\
":44,"hidden-power":18,"hydro-pump":44,"rock-smash":10,"whirlpool":10,"tackle":1,"water-gun":10,"bin\
d":25,"wrap":17,"bubble-beam":18,"mud-slap":10,"screech":42,"supersonic":1,"disable":24,"defense-cur\
l":1,"take-down":36,"rollout":1,"stomp":21,"slam":29,"rage":10,"water-pulse":18,"zen-headbutt":18,"i\
ncinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":36,"explosion":44,"thief\
":36,"work-up":20,"amnesia":20,"cut":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":2\
0,"rest":6,"dream-eater":20,"focus-punch":20,"endure":20,"mean-look":20,"gyro-ball":20,"giga-impact"\
:43},"464":{"outrage":44,"dig":42,"earthquake":47,"iron-tail":44,"flamethrower":42,"ice-beam":42,"ic\
e-punch":42,"fire-punch":42,"thunder-punch":42,"fire-blast":44,"rock-slide":25,"thunderbolt":42,"thu\
nder":44,"surf":42,"poison-jab":1,"dragon-tail":42,"crunch":42,"brick-break":42,"hyper-beam":44,"sup\
erpower":44,"double-edge":43,"headbutt":42,"protect":42,"substitute":42,"blizzard":44,"stealth-rock"\
:18,"dragon-pulse":42,"swords-dance":42,"toxic":42,"body-slam":42,"supercell-slam":44,"icy-wind":42,\
"bulldoze":1,"rock-tomb":42,"roar":42,"counter":42,"scary-face":1,"stone-edge":41,"megahorn":1,"focu\
s-blast":44,"earth-power":42,"flash-cannon":26,"fury-cutter":10,"hidden-power":18,"hydro-pump":44,"i\
ron-head":26,"metal-claw":10,"reversal":26,"rock-smash":11,"smack-down":1,"whirlpool":10,"tackle":1,\
"water-gun":42,"tail-whip":1,"leer":50,"bubble-beam":42,"mud-slap":42,"pursuit":42,"sand-attack":42,\
"take-down":33,"rollout":42,"stomp":1,"horn-attack":1,"fury-attack":1,"rage":42,"fire-fang":42,"ice-\
fang":42,"thunder-fang":42,"ancient-power":42,"mud-shot":42,"incinerate":42,"sunny-day":20,"rain-dan\
ce":20,"sandstorm":20,"thief":36,"rock-polish":20,"cut":20,"strength":20,"mega-punch":20,"mega-kick"\
:20,"rock-blast":23,"double-team":20,"rest":20,"pay-day":20,"focus-punch":20,"endure":20,"mean-look"\
:20,"smart-strike":20,"shadow-claw":20,"giga-impact":52,"scorching-sands":20,"high-horsepower":34},"\
465":{"mega-drain":12,"sludge-bomb":52,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"\
substitute":20,"reflect":20,"power-whip":48,"solar-beam":44,"swords-dance":20,"sleep-powder":4,"leec\
h-seed":39,"toxic":20,"body-slam":36,"stun-spore":1,"energy-ball":25,"aerial-ace":18,"brick-break":2\
6,"bulldoze":18,"earthquake":44,"focus-blast":44,"hidden-power":18,"mud-slap":10,"pain-split":20,"po\
ison-jab":26,"rock-slide":26,"rock-smash":10,"rock-tomb":18,"seed-bomb":26,"synthesis":20,"vine-whip\
":7,"bind":1,"confusion":10,"poison-powder":11,"absorb":1,"growth":1,"take-down":36,"slam":40,"rage"\
:10,"ancient-power":24,"giga-drain":32,"flash":20,"sunny-day":20,"thief":36,"amnesia":20,"cut":20,"s\
trength":20,"double-team":20,"rest":20,"endure":20,"mean-look":1,"grassy-terrain":50,"morning-sun":4\
0,"giga-impact":40},"466":{"iron-tail":44,"ice-punch":26,"fire-punch":1,"thunder-punch":25,"thunderb\
olt":34,"thunder":43,"psychic":36,"teleport":20,"brick-break":26,"hyper-beam":44,"double-edge":44,"h\
eadbutt":26,"protect":20,"substitute":20,"reflect":20,"light-screen":25,"bulk-up":20,"thunder-wave":\
18,"taunt":20,"toxic":20,"body-slam":36,"quick-attack":1,"wild-charge":1,"supercell-slam":44,"discha\
rge":34,"counter":20,"electroweb":18,"focus-blast":44,"bulldoze":18,"cross-chop":44,"dig":26,"dynami\
c-punch":44,"earthquake":44,"flamethrower":36,"hidden-power":18,"rock-slide":26,"rock-smash":10,"roc\
k-tomb":18,"volt-switch":26,"thunder-shock":1,"leer":1,"swift":12,"low-kick":1,"mud-slap":10,"screec\
h":24,"take-down":36,"rage":10,"spark":11,"charge-beam":10,"flash":20,"rain-dance":20,"thief":36,"st\
rength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"rest":20,"focus-punch":20,"endure":20,"e\
lectric-terrain":20,"giga-impact":62,"electro-ball":22},"467":{"iron-tail":44,"flamethrower":34,"fla\
re-blitz":44,"fire-punch":25,"thunder-punch":1,"fire-blast":43,"psychic":36,"poison-jab":26,"telepor\
t":20,"brick-break":26,"hyper-beam":62,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"\
will-o-wisp":20,"taunt":20,"toxic":20,"body-slam":36,"mach-punch":10,"flame-charge":10,"roar":20,"co\
unter":20,"scary-face":24,"heat-wave":36,"focus-blast":44,"belly-drum":20,"bulldoze":18,"cross-chop"\
:44,"dynamic-punch":44,"earthquake":44,"feint-attack":12,"hidden-power":18,"hyper-voice":36,"mystica\
l-fire":26,"rock-slide":26,"rock-smash":10,"rock-tomb":18,"solar-beam":44,"thunderbolt":36,"tackle":\
6,"ember":1,"leer":1,"low-kick":40,"mud-slap":10,"smog":1,"screech":20,"confuse-ray":20,"poison-gas"\
:18,"focus-energy":20,"take-down":36,"rage":10,"flame-wheel":11,"fire-spin":15,"incinerate":18,"sunn\
y-day":42,"thief":36,"strength":20,"mega-punch":20,"mega-kick":20,"smokescreen":1,"double-team":20,"\
rest":20,"focus-punch":20,"endure":20,"giga-impact":20,"scorching-sands":20},"470":{"alluring-voice"\
:20,"shadow-ball":26,"dig":26,"iron-tail":44,"double-edge":1,"headbutt":26,"protect":20,"substitute"\
:20,"reflect":20,"calm-mind":34,"toxic":20,"body-slam":36,"quick-attack":6,"roar":20,"aerial-ace":18\
,"energy-ball":36,"fury-cutter":10,"giga-drain":25,"hidden-power":18,"hyper-beam":44,"hyper-voice":3\
6,"leech-seed":20,"mud-shot":18,"razor-leaf":1,"rock-smash":10,"seed-bomb":26,"solar-beam":44,"sword\
s-dance":29,"synthesis":29,"x-scissor":26,"tackle":1,"growl":1,"tail-whip":1,"bite":1,"swift":1,"dou\
ble-kick":10,"mud-slap":10,"charm":1,"sand-attack":5,"focus-energy":36,"take-down":1,"rage":10,"flas\
h":20,"sunny-day":35,"rain-dance":20,"covet":1,"work-up":20,"strength":20,"leaf-blade":25,"double-te\
am":20,"rest":20,"pay-day":20,"flail":20,"endure":20,"sleep-powder":17,"last-resort":41,"giga-impact\
":20},"471":{"alluring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"double-edge":1,"headbutt"\
:26,"protect":20,"substitute":20,"reflect":20,"calm-mind":34,"toxic":20,"body-slam":36,"quick-attack\
":6,"roar":20,"blizzard":45,"haze":20,"hidden-power":18,"hyper-beam":44,"hyper-voice":36,"ice-beam":\
25,"ice-fang":20,"ice-shard":20,"icy-wind":1,"mirror-coat":33,"mud-shot":18,"powder-snow":1,"rock-sm\
ash":10,"water-pulse":18,"tackle":1,"growl":1,"tail-whip":1,"bite":17,"swift":1,"double-kick":10,"mu\
d-slap":10,"charm":1,"sand-attack":5,"focus-energy":36,"take-down":1,"rage":10,"sunny-day":20,"rain-\
dance":20,"snowscape":35,"covet":1,"work-up":20,"barrier":29,"strength":20,"icicle-spear":20,"double\
-team":20,"rest":20,"pay-day":20,"flail":20,"endure":20,"gravity":20,"last-resort":41,"giga-impact":\
20},"474":{"shadow-ball":26,"iron-tail":44,"ice-beam":36,"thunderbolt":29,"thunder":44,"psychic":36,\
"teleport":20,"hyper-beam":47,"double-edge":50,"headbutt":26,"tri-attack":21,"protect":20,"substitut\
e":20,"recover":18,"blizzard":44,"reflect":20,"psybeam":7,"solar-beam":44,"agility":12,"thunder-wave\
":9,"toxic":20,"discharge":40,"aerial-ace":18,"icy-wind":18,"electroweb":18,"psyshock":26,"zap-canno\
n":1,"hidden-power":18,"pain-split":20,"dark-pulse":26,"tackle":1,"thunder-shock":5,"swift":18,"defe\
nse-curl":1,"take-down":36,"rage":10,"spark":15,"zen-headbutt":26,"charge-beam":10,"flash":20,"sunny\
-day":20,"rain-dance":20,"thief":36,"nasty-plot":1,"double-team":20,"rest":20,"dream-eater":20,"endu\
re":20,"trick-room":1,"wonder-room":20,"gravity":20,"last-resort":20,"giga-impact":20},"700":{"allur\
ing-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"double-edge":1,"headbutt":26,"protect":20,"s\
ubstitute":20,"reflect":20,"calm-mind":34,"toxic":20,"body-slam":36,"quick-attack":6,"roar":20,"dazz\
ling-gleam":26,"fairy-wind":1,"hidden-power":18,"hyper-beam":44,"hyper-voice":36,"light-screen":25,"\
moonblast":37,"mystical-fire":26,"play-rough":25,"psychic":36,"psyshock":26,"tackle":1,"growl":1,"ta\
il-whip":1,"bite":1,"swift":11,"double-kick":10,"mud-slap":10,"charm":1,"sand-attack":5,"focus-energ\
y":36,"take-down":1,"rage":10,"flash":20,"sunny-day":20,"rain-dance":20,"covet":1,"work-up":20,"cut"\
:20,"double-team":20,"rest":20,"pay-day":20,"flail":20,"endure":20,"mist":20,"last-resort":41,"giga-\
impact":20},"900":{"x-scissor":34,"u-turn":26,"air-slash":18,"brick-break":26,"hyper-beam":44,"doubl\
e-edge":44,"headbutt":26,"protect":20,"substitute":20,"roost":20,"light-screen":20,"bug-buzz":36,"sw\
ords-dance":25,"agility":32,"toxic":20,"quick-attack":1,"aerial-ace":11,"counter":20,"scary-face":20\
,"close-combat":43,"ancient-power":18,"fury-cutter":4,"lunge":26,"reversal":26,"rock-slide":36,"rock\
-tomb":18,"smack-down":12,"stealth-rock":14,"stone-edge":44,"leer":1,"swift":18,"wing-attack":12,"pu\
rsuit":9,"bug-bite":18,"focus-energy":28,"take-down":36,"slash":24,"rage":10,"assurance":18,"silver-\
wind":6,"vacuum-wave":1,"sunny-day":20,"rain-dance":20,"sandstorm":20,"defog":20,"thief":36,"night-s\
lash":20,"rock-blast":20,"double-team":16,"rest":20,"endure":20,"steel-wing":20,"morning-sun":20,"gi\
ga-impact":20},"979":{"outrage":53,"dig":28,"earthquake":44,"iron-tail":44,"ice-punch":28,"fire-punc\
h":28,"thunder-punch":28,"rock-slide":28,"thunderbolt":36,"thunder":44,"poison-jab":28,"u-turn":29,"\
brick-break":28,"hyper-beam":44,"double-edge":44,"headbutt":28,"protect":28,"substitute":28,"stealth\
-rock":28,"bulk-up":28,"taunt":28,"toxic":28,"body-slam":36,"aerial-ace":28,"bulldoze":28,"rock-tomb\
":28,"counter":1,"scary-face":28,"stone-edge":44,"close-combat":39,"focus-blast":44,"cross-chop":22,\
"dynamic-punch":44,"night-shade":18,"phantom-force":36,"reversal":26,"seed-bomb":26,"shadow-ball":26\
,"smack-down":10,"scratch":1,"fury-swipes":5,"leer":1,"swift":28,"karate-chop":28,"low-kick":8,"mud-\
slap":28,"pursuit":28,"screech":44,"defense-curl":28,"focus-energy":1,"take-down":36,"rage":28,"assu\
rance":26,"vacuum-wave":28,"sunny-day":20,"rain-dance":20,"thief":36,"night-slash":20,"rest":20,"sei\
smic-toss":12,"thrash":30,"focus-punch":20,"endure":20,"shadow-claw":20,"giga-impact":40},"439":{"pr\
otect":20,"thunder":44,"future-sight":44,"solar-beam":44,"dazzling-gleam":44,"hidden-power":18,"shad\
ow-ball":26,"icy-wind":18,"sucker-punch":40,"psyshock":26,"substitute":29,"brick-break":26,"toxic":2\
0,"reflect":22,"psychic":34,"thunder-wave":20,"thunderbolt":36,"taunt":20,"psybeam":25,"light-screen\
":22,"calm-mind":43,"headbutt":26,"confusion":1,"hypnosis":6,"mud-slap":10,"charm":20,"confuse-ray":\
20,"pound":1,"double-slap":11,"zen-headbutt":18,"charge-beam":10,"flash":20,"sunny-day":20,"rain-dan\
ce":20,"thief":36,"meditate":8,"barrier":1,"nasty-plot":20,"double-team":20,"rest":20,"dream-eater":\
20,"focus-punch":20,"endure":20,"mist":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"mag\
ic-room":20,"haze":20,"smokescreen":20},"440":{"protect":20,"counter":20,"present":26,"solar-beam":4\
4,"sweet-kiss":8,"psychic":36,"thunder-wave":20,"hyper-voice":36,"fire-blast":44,"hidden-power":18,"\
shadow-ball":26,"icy-wind":18,"double-edge":43,"light-screen":20,"calm-mind":25,"flamethrower":36,"s\
ubstitute":20,"toxic":20,"headbutt":26,"tackle":1,"mud-slap":10,"charm":1,"defense-curl":4,"take-dow\
n":36,"rollout":10,"pound":1,"water-pulse":18,"zen-headbutt":26,"fairy-wind":6,"incinerate":18,"soft\
-boiled":34,"flash":20,"sunny-day":20,"rain-dance":20,"snowscape":20,"covet":16,"work-up":20,"double\
-team":20,"rest":20,"dream-eater":20,"seismic-toss":20,"endure":20,"gravity":20,"last-resort":20},"4\
46":{"protect":20,"thunder":44,"earthquake":44,"crunch":26,"thunder-punch":26,"rock-smash":10,"solar\
-beam":44,"whirlpool":10,"ice-beam":36,"blizzard":44,"bulldoze":15,"fire-blast":44,"hidden-power":18\
,"shadow-ball":26,"icy-wind":18,"rock-tomb":18,"flamethrower":36,"substitute":20,"brick-break":26,"t\
oxic":20,"rock-slide":26,"counter":20,"whirlwind":20,"hydro-pump":44,"psychic":36,"surf":36,"hyper-v\
oice":36,"fire-punch":26,"thunderbolt":36,"belly-drum":44,"lick":1,"body-slam":25,"superpower":44,"d\
ig":26,"double-edge":46,"seed-bomb":26,"ice-punch":26,"headbutt":26,"tackle":1,"bite":16,"mud-slap":\
10,"pursuit":10,"screech":20,"charm":20,"defense-curl":4,"take-down":36,"rollout":1,"water-pulse":18\
,"zen-headbutt":29,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":36,\
"covet":12,"work-up":20,"amnesia":9,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,"r\
est":9,"flail":44,"pay-day":20,"focus-punch":20,"endure":20,"last-resort":1,"giga-impact":57,"high-h\
orsepower":37},"1019":{"blizzard":44,"counter":20,"crunch":18,"dark-pulse":26,"dig":26,"double-edge"\
:27,"headbutt":26,"hidden-power":18,"ice-beam":36,"icy-wind":18,"iron-tail":44,"protect":20,"quick-a\
ttack":4,"reversal":26,"shadow-ball":26,"sludge-bomb":36,"substitute":20,"sucker-punch":24,"taunt":2\
0,"toxic":20,"u-turn":26,"tackle":1,"fury-swipes":15,"tail-whip":1,"bite":10,"pursuit":13,"focus-ene\
rgy":7,"zen-headbutt":26,"assurance":19,"sunny-day":20,"rain-dance":20,"thief":36,"hyper-fang":16,"d\
ouble-team":20,"rest":20,"super-fang":15,"shadow-claw":20,"last-resort":20},"1020":{"blizzard":44,"b\
ulk-up":20,"counter":1,"crunch":18,"dark-pulse":26,"dig":26,"double-edge":39,"headbutt":26,"hidden-p\
ower":18,"hyper-beam":44,"ice-beam":36,"icy-wind":18,"iron-tail":44,"protect":20,"quick-attack":1,"r\
oar":20,"scary-face":1,"shadow-ball":26,"sludge-bomb":36,"substitute":20,"sucker-punch":29,"swords-d\
ance":1,"taunt":20,"toxic":20,"u-turn":26,"tackle":1,"fury-swipes":1,"tail-whip":1,"bite":10,"pursui\
t":13,"focus-energy":1,"zen-headbutt":26,"assurance":19,"sunny-day":20,"rain-dance":20,"thief":36,"h\
yper-fang":16,"double-team":20,"rest":20,"super-fang":15,"shadow-claw":20,"last-resort":20,"giga-imp\
act":20,"venoshock":20},"1026":{"alluring-voice":20,"agility":1,"body-slam":36,"brick-break":26,"cal\
m-mind":20,"dazzling-gleam":26,"dig":26,"discharge":1,"electroweb":18,"focus-blast":44,"future-sight\
":44,"headbutt":26,"hidden-power":18,"hyper-beam":44,"iron-tail":1,"light-screen":1,"play-rough":36,\
"protect":20,"psychic":1,"psyshock":26,"quick-attack":1,"reflect":20,"reversal":26,"substitute":20,"\
surf":36,"sweet-kiss":1,"teleport":20,"thunder":1,"thunder-punch":26,"thunder-wave":1,"thunderbolt":\
1,"toxic":20,"volt-switch":26,"wild-charge":36,"zap-cannon":44,"thunder-shock":1,"growl":1,"tail-whi\
p":1,"swift":18,"charm":1,"take-down":36,"slam":1,"spark":1,"charge-beam":10,"rain-dance":20,"thief"\
:36,"nasty-plot":1,"mega-punch":20,"mega-kick":20,"volt-tackle":20,"double-team":1,"rest":20,"seismi\
c-toss":20,"pay-day":20,"focus-punch":20,"flail":20,"endure":20,"electric-terrain":20,"psychic-terra\
in":20,"magic-room":20,"giga-impact":20,"electro-ball":1},"1027":{"aerial-ace":18,"blizzard":36,"bod\
y-slam":36,"brick-break":26,"bulldoze":18,"counter":20,"dig":26,"double-edge":44,"earthquake":44,"fl\
ash-cannon":26,"fury-cutter":11,"headbutt":26,"hidden-power":18,"ice-beam":36,"ice-punch":24,"ice-sh\
ard":8,"icicle-crash":36,"icy-wind":18,"iron-head":30,"iron-tail":44,"mirror-coat":16,"poison-jab":2\
6,"powder-snow":5,"protect":20,"rapid-spin":9,"rock-slide":26,"rock-tomb":18,"stealth-rock":20,"subs\
titute":20,"swords-dance":28,"toxic":20,"x-scissor":26,"scratch":1,"fury-swipes":20,"swift":12,"low-\
kick":10,"metal-claw":14,"defense-curl":1,"take-down":36,"rollout":9,"slash":26,"sunny-day":20,"snow\
scape":42,"thief":36,"work-up":20,"amnesia":20,"night-slash":20,"leech-life":20,"icicle-spear":20,"d\
ouble-team":20,"rest":20,"seismic-toss":20,"super-fang":20,"focus-punch":20,"bide":3,"mist":3,"flail\
":20,"endure":20,"gyro-ball":20,"shadow-claw":20},"1028":{"aerial-ace":18,"agility":20,"blizzard":1,\
"body-slam":36,"brick-break":26,"bulldoze":18,"counter":1,"dig":26,"double-edge":44,"earthquake":44,\
"flash-cannon":26,"focus-blast":44,"fury-cutter":1,"headbutt":26,"hidden-power":18,"hyper-beam":44,"\
ice-beam":36,"ice-punch":26,"ice-shard":1,"icicle-crash":1,"icy-wind":18,"iron-head":1,"iron-tail":4\
4,"mirror-coat":20,"poison-jab":26,"powder-snow":1,"protect":20,"rapid-spin":1,"rock-slide":26,"rock\
-tomb":18,"spikes":20,"stealth-rock":20,"substitute":20,"swords-dance":1,"toxic":20,"x-scissor":26,"\
scratch":1,"fury-swipes":1,"swift":1,"low-kick":10,"metal-claw":1,"defense-curl":1,"take-down":36,"r\
ollout":1,"slash":1,"sunny-day":20,"snowscape":1,"thief":36,"work-up":20,"amnesia":20,"night-slash":\
20,"leech-life":20,"pin-missile":20,"icicle-spear":1,"double-team":20,"rest":20,"seismic-toss":20,"s\
uper-fang":20,"focus-punch":20,"bide":1,"mist":1,"flail":20,"endure":20,"gyro-ball":20,"shadow-claw"\
:20,"giga-impact":20},"1037":{"agility":20,"aurora-beam":17,"blizzard":31,"body-slam":36,"dark-pulse\
":26,"dazzling-gleam":21,"dig":26,"double-edge":44,"energy-ball":36,"feint-attack":23,"headbutt":26,\
"hidden-power":18,"ice-beam":24,"ice-fang":18,"ice-shard":8,"icy-wind":15,"iron-tail":44,"moonblast"\
:30,"pain-split":20,"play-rough":36,"powder-snow":1,"protect":20,"reflect":20,"roar":7,"substitute":\
20,"toxic":20,"tackle":1,"tail-whip":1,"hypnosis":1,"swift":18,"charm":20,"confuse-ray":12,"disable"\
:4,"take-down":36,"zen-headbutt":26,"hex":26,"extrasensory":28,"rain-dance":20,"snowscape":20,"nasty\
-plot":20,"icicle-spear":20,"double-team":20,"rest":20,"mist":7,"flail":20,"endure":20,"fairy-wind":\
20},"1038":{"agility":20,"aurora-beam":1,"blizzard":1,"body-slam":36,"calm-mind":20,"dark-pulse":26,\
"dazzling-gleam":1,"dig":26,"double-edge":44,"energy-ball":36,"headbutt":26,"hidden-power":18,"hyper\
-beam":44,"ice-beam":1,"ice-fang":18,"ice-shard":1,"icy-wind":1,"iron-tail":44,"moonblast":30,"pain-\
split":20,"play-rough":36,"powder-snow":1,"protect":20,"psyshock":26,"reflect":20,"roar":20,"solar-b\
eam":44,"substitute":20,"toxic":20,"tackle":1,"tail-whip":1,"hypnosis":1,"swift":18,"charm":20,"conf\
use-ray":1,"disable":1,"take-down":36,"zen-headbutt":26,"hex":18,"extrasensory":1,"rain-dance":20,"s\
nowscape":20,"nasty-plot":1,"icicle-spear":20,"double-team":20,"rest":20,"dream-eater":20,"mist":1,"\
flail":20,"endure":20,"fairy-wind":20,"wonder-room":20,"giga-impact":20},"1050":{"aerial-ace":18,"ag\
ility":12,"body-slam":36,"bulldoze":16,"dig":18,"earth-power":28,"earthquake":29,"feint-attack":18,"\
flash-cannon":26,"headbutt":26,"hidden-power":18,"iron-head":24,"metal-claw":1,"protect":20,"reversa\
l":26,"rock-slide":26,"rock-tomb":18,"scary-face":20,"sludge-bomb":36,"smack-down":10,"stealth-rock"\
:20,"stone-edge":44,"substitute":20,"sucker-punch":20,"swords-dance":20,"toxic":20,"scratch":1,"fury\
-swipes":15,"growl":4,"astonish":7,"mud-slap":10,"pursuit":10,"screech":20,"charm":20,"sand-attack":\
1,"take-down":36,"slash":21,"assurance":18,"ancient-power":18,"mud-shot":18,"sunny-day":20,"sandstor\
m":28,"thief":36,"work-up":20,"rock-blast":20,"double-team":20,"rest":20,"thrash":20,"endure":20,"sh\
adow-claw":20,"scorching-sands":20},"1051":{"aerial-ace":18,"agility":1,"body-slam":36,"bulldoze":16\
,"dig":18,"double-edge":44,"earth-power":30,"earthquake":35,"flash-cannon":26,"headbutt":26,"hidden-\
power":18,"hyper-beam":44,"iron-head":24,"metal-claw":1,"protect":20,"reversal":26,"rock-slide":26,"\
rock-tomb":18,"scary-face":20,"sludge-bomb":36,"smack-down":10,"stealth-rock":20,"stone-edge":44,"su\
bstitute":20,"sucker-punch":20,"swords-dance":20,"toxic":20,"tri-attack":1,"scratch":1,"fury-swipes"\
:15,"growl":1,"astonish":1,"mud-slap":10,"screech":1,"charm":20,"sand-attack":1,"take-down":36,"slas\
h":21,"assurance":18,"mud-shot":18,"sunny-day":20,"sandstorm":30,"thief":36,"work-up":20,"night-slas\
h":1,"rock-blast":20,"double-team":20,"rest":20,"endure":20,"shadow-claw":20,"giga-impact":26,"scorc\
hing-sands":26,"high-horsepower":26},"1052":{"aerial-ace":18,"agility":20,"body-slam":36,"confuse-ra\
y":20,"dark-pulse":55,"dig":26,"double-edge":44,"feint-attack":22,"headbutt":26,"hidden-power":18,"h\
yper-voice":36,"icy-wind":18,"iron-tail":44,"play-rough":35,"protect":20,"seed-bomb":26,"shadow-ball\
":26,"substitute":20,"taunt":9,"thunder":44,"thunder-wave":20,"thunderbolt":36,"toxic":20,"u-turn":2\
6,"scratch":1,"fury-swipes":14,"growl":1,"bite":1,"hypnosis":1,"swift":18,"metal-claw":10,"screech":\
17,"charm":20,"take-down":36,"slash":27,"water-pulse":18,"assurance":24,"power-gem":26,"sunny-day":2\
0,"rain-dance":20,"thief":36,"work-up":20,"amnesia":20,"nasty-plot":31,"night-slash":36,"double-team\
":20,"rest":20,"pay-day":12,"dream-eater":20,"flail":20,"endure":20,"shadow-claw":20,"last-resort":2\
0},"1053":{"aerial-ace":18,"agility":20,"body-slam":36,"confuse-ray":20,"dark-pulse":69,"dig":26,"do\
uble-edge":44,"feint-attack":22,"headbutt":26,"hidden-power":18,"hyper-beam":44,"hyper-voice":36,"ic\
y-wind":18,"iron-tail":44,"play-rough":1,"protect":20,"roar":20,"seed-bomb":26,"shadow-ball":26,"sma\
ck-down":10,"substitute":20,"taunt":9,"thunder":44,"thunder-wave":20,"thunderbolt":36,"toxic":20,"u-\
turn":26,"scratch":1,"fury-swipes":14,"growl":1,"bite":1,"hypnosis":1,"swift":1,"metal-claw":10,"scr\
eech":17,"charm":20,"take-down":36,"slash":27,"water-pulse":18,"assurance":24,"power-gem":1,"sunny-d\
ay":20,"rain-dance":20,"thief":36,"work-up":20,"amnesia":1,"nasty-plot":37,"night-slash":42,"double-\
team":20,"rest":20,"pay-day":12,"dream-eater":20,"endure":20,"shadow-claw":20,"last-resort":28,"giga\
-impact":28,"toxic-spikes":28},"1074":{"body-slam":36,"brick-break":26,"bulldoze":18,"charge-beam":1\
0,"counter":20,"dig":26,"discharge":34,"double-edge":31,"earth-power":36,"earthquake":44,"electroweb\
":18,"fire-blast":44,"fire-punch":26,"flamethrower":36,"headbutt":26,"hidden-power":18,"protect":20,\
"rock-slide":23,"rock-throw":9,"rock-tomb":18,"screech":20,"smack-down":18,"spark":12,"stealth-rock"\
:12,"stone-edge":42,"substitute":20,"supercell-slam":44,"superpower":44,"thunder":44,"thunder-punch"\
:22,"thunder-shock":3,"thunder-wave":20,"thunderbolt":36,"toxic":20,"volt-switch":26,"wild-charge":3\
6,"zap-cannon":44,"tackle":1,"mud-slap":10,"defense-curl":1,"take-down":15,"rollout":10,"mud-shot":1\
8,"sunny-day":20,"sandstorm":20,"self-destruct":19,"explosion":35,"rock-polish":6,"rock-blast":30,"d\
ouble-team":20,"rest":20,"seismic-toss":20,"focus-punch":20,"bide":6,"flail":20,"endure":20,"mean-lo\
ok":20,"gyro-ball":20,"high-horsepower":20},"1075":{"body-slam":36,"brick-break":26,"bulldoze":18,"c\
harge-beam":10,"counter":20,"dig":26,"discharge":40,"double-edge":39,"earth-power":36,"earthquake":4\
4,"electroweb":18,"fire-blast":44,"fire-punch":26,"flamethrower":36,"focus-blast":44,"headbutt":26,"\
hidden-power":18,"protect":20,"rock-slide":23,"rock-throw":9,"rock-tomb":18,"scary-face":20,"screech\
":20,"smack-down":18,"spark":12,"stealth-rock":12,"stone-edge":54,"substitute":20,"supercell-slam":4\
4,"superpower":44,"thunder":44,"thunder-punch":22,"thunder-shock":1,"thunder-wave":20,"thunderbolt":\
36,"toxic":20,"volt-switch":26,"wild-charge":36,"zap-cannon":44,"tackle":1,"mud-slap":10,"defense-cu\
rl":1,"take-down":15,"rollout":10,"mud-shot":18,"sunny-day":20,"sandstorm":20,"self-destruct":19,"ex\
plosion":44,"rock-polish":1,"rock-blast":34,"double-team":20,"rest":20,"seismic-toss":20,"focus-punc\
h":20,"bide":1,"flail":20,"endure":20,"electric-terrain":20,"mean-look":20,"gyro-ball":20,"high-hors\
epower":25},"1076":{"body-slam":36,"brick-break":26,"bulldoze":18,"charge-beam":10,"counter":20,"dig\
":26,"discharge":40,"double-edge":39,"earth-power":36,"earthquake":44,"electroweb":18,"fire-blast":4\
4,"fire-punch":26,"flamethrower":36,"focus-blast":44,"headbutt":26,"hidden-power":18,"hyper-beam":44\
,"iron-head":26,"protect":20,"roar":20,"rock-slide":23,"rock-throw":9,"rock-tomb":18,"scary-face":20\
,"screech":20,"smack-down":18,"spark":12,"stealth-rock":12,"stone-edge":54,"substitute":20,"supercel\
l-slam":44,"superpower":44,"thunder":44,"thunder-punch":22,"thunder-shock":1,"thunder-wave":20,"thun\
derbolt":36,"toxic":20,"volt-switch":26,"wild-charge":36,"zap-cannon":44,"tackle":1,"mud-slap":10,"d\
efense-curl":1,"take-down":15,"mud-shot":18,"sunny-day":20,"sandstorm":20,"self-destruct":19,"explos\
ion":44,"rock-polish":1,"mega-punch":1,"rock-blast":34,"double-team":20,"rest":20,"seismic-toss":20,\
"focus-punch":20,"bide":1,"flail":20,"endure":20,"electric-terrain":20,"mean-look":20,"gyro-ball":20\
,"giga-impact":20,"high-horsepower":20},"1088":{"assurance":18,"bite":7,"body-slam":36,"brick-break"\
:26,"crunch":32,"dark-pulse":26,"dig":26,"fire-blast":44,"fire-punch":26,"flamethrower":36,"headbutt\
":26,"hidden-power":18,"hyper-beam":44,"ice-punch":26,"mean-look":20,"mega-drain":10,"pain-split":20\
,"poison-jab":26,"protect":20,"pursuit":10,"rock-slide":26,"rock-tomb":18,"scary-face":20,"shadow-ba\
ll":26,"sludge-bomb":48,"stone-edge":44,"substitute":20,"swift":18,"taunt":20,"thunder":44,"thunder-\
punch":26,"thunderbolt":36,"toxic":26,"mud-slap":10,"screech":30,"disable":12,"poison-gas":1,"harden\
":4,"take-down":36,"pound":1,"zen-headbutt":26,"hex":18,"giga-drain":26,"mud-shot":18,"sunny-day":20\
,"rain-dance":20,"sandstorm":20,"self-destruct":36,"explosion":44,"thief":36,"rock-polish":20,"acid-\
armor":42,"double-team":20,"rest":20,"endure":20,"giga-impact":20,"venoshock":20},"1089":{"bite":1,"\
body-slam":36,"brick-break":26,"crunch":32,"dark-pulse":26,"dig":26,"fire-blast":44,"fire-punch":26,\
"flamethrower":36,"focus-blast":44,"haze":1,"headbutt":26,"hidden-power":18,"hyper-beam":44,"ice-pun\
ch":26,"mega-drain":10,"moonblast":1,"pain-split":20,"poison-jab":26,"protect":20,"rock-slide":26,"r\
ock-tomb":18,"scary-face":20,"shadow-ball":26,"sludge-bomb":60,"stone-edge":44,"substitute":20,"taun\
t":20,"thunder":44,"thunder-punch":26,"thunderbolt":36,"toxic":26,"swift":18,"mud-slap":10,"screech"\
:30,"disable":12,"poison-gas":1,"harden":1,"take-down":36,"pound":1,"zen-headbutt":26,"hex":18,"giga\
-drain":26,"mud-shot":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"self-destruct":36,"explosion\
":44,"thief":36,"rock-polish":20,"acid-armor":46,"double-team":20,"rest":20,"focus-punch":20,"endure\
":20,"mean-look":20,"giga-impact":38,"venoshock":38},"1103":{"body-slam":36,"brick-break":26,"bulldo\
ze":18,"calm-mind":20,"double-edge":44,"dragon-pulse":1,"dragon-tail":18,"earthquake":44,"energy-bal\
l":36,"flamethrower":36,"headbutt":26,"hidden-power":18,"hyper-beam":44,"iron-head":26,"iron-tail":4\
4,"leech-seed":1,"light-screen":20,"mega-drain":1,"outrage":44,"power-whip":1,"protect":20,"psybeam"\
:18,"psychic":36,"psyshock":1,"reflect":1,"seed-bomb":1,"sludge-bomb":36,"solar-beam":1,"stun-spore"\
:1,"substitute":20,"superpower":44,"swords-dance":20,"synthesis":1,"teleport":20,"toxic":20,"confusi\
on":1,"hypnosis":1,"low-kick":10,"absorb":1,"take-down":36,"zen-headbutt":26,"extrasensory":1,"giga-\
drain":1,"sunny-day":20,"self-destruct":36,"explosion":44,"thief":36,"egg-bomb":1,"barrage":1,"doubl\
e-team":20,"rest":20,"dream-eater":20,"endure":20,"mean-look":20,"grassy-terrain":20,"psychic-terrai\
n":20,"trick-room":20,"gravity":20,"growth":20,"giga-impact":20},"1105":{"aerial-ace":18,"blizzard":\
44,"body-slam":36,"brick-break":26,"bulldoze":18,"dark-pulse":26,"dig":26,"double-edge":1,"earth-pow\
er":36,"earthquake":44,"fire-blast":44,"fire-punch":26,"fire-spin":1,"flame-charge":10,"flame-wheel"\
:1,"flamethrower":36,"flare-blitz":48,"focus-blast":44,"headbutt":1,"heat-wave":36,"hex":16,"hidden-\
power":18,"hyper-beam":44,"ice-beam":36,"icy-wind":18,"iron-head":26,"iron-tail":44,"outrage":44,"pa\
in-split":20,"protect":20,"rock-slide":26,"rock-tomb":18,"shadow-ball":26,"smack-down":10,"stealth-r\
ock":20,"stone-edge":44,"substitute":20,"swords-dance":1,"thunder":44,"thunder-punch":26,"thunderbol\
t":36,"toxic":20,"will-o-wisp":23,"growl":1,"tail-whip":1,"leer":1,"swift":18,"low-kick":10,"mud-sla\
p":1,"screech":1,"focus-energy":1,"rage":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"thief":36\
,"mega-punch":20,"mega-kick":20,"bone-club":1,"bonemerang":21,"shadow-bone":27,"double-team":20,"res\
t":20,"seismic-toss":20,"thrash":33,"dream-eater":20,"focus-punch":20,"bone-rush":31,"endure":20,"gi\
ga-impact":20,"scorching-sands":20},"2052":{"gyro-ball":20,"shadow-claw":20,"aerial-ace":18,"body-sl\
am":36,"brick-break":26,"crunch":26,"dark-pulse":26,"dig":26,"double-edge":44,"flash-cannon":26,"hyp\
er-voice":36,"iron-head":26,"iron-tail":44,"play-rough":36,"protect":20,"seed-bomb":26,"shadow-ball"\
:26,"stealth-rock":20,"substitute":20,"swords-dance":20,"taunt":20,"thunder":44,"thunderbolt":36,"u-\
turn":26,"x-scissor":26,"scratch":8,"fury-swipes":29,"growl":1,"metal-claw":16,"screech":32,"charm":\
20,"take-down":36,"slash":36,"assurance":18,"sunny-day":20,"rain-dance":20,"thief":36,"work-up":20,"\
amnesia":20,"nasty-plot":20,"night-slash":20,"rest":20,"pay-day":12,"thrash":44,"flail":20,"endure":\
20},"2077":{"agility":20,"body-slam":36,"bounce":36,"calm-mind":20,"confusion":10,"dazzling-gleam":4\
5,"double-edge":44,"fairy-wind":15,"future-sight":44,"iron-tail":44,"morning-sun":20,"play-rough":36\
,"protect":20,"psybeam":25,"psychic":50,"substitute":20,"wild-charge":36,"zen-headbutt":26,"tackle":\
1,"growl":1,"tail-whip":5,"hypnosis":1,"swift":18,"double-kick":10,"low-kick":10,"charm":20,"take-do\
wn":41,"stomp":30,"mystical-fire":26,"rest":20,"thrash":20,"endure":20,"high-horsepower":20},"2078":\
{"smart-strike":20,"agility":20,"body-slam":36,"bounce":36,"calm-mind":20,"confusion":1,"dazzling-gl\
eam":49,"fairy-wind":15,"future-sight":44,"hyper-beam":44,"iron-tail":44,"megahorn":1,"play-rough":3\
6,"protect":20,"psybeam":25,"psychic":56,"quick-attack":1,"substitute":20,"swords-dance":20,"wild-ch\
arge":36,"zen-headbutt":26,"tackle":1,"growl":1,"tail-whip":1,"swift":18,"low-kick":10,"charm":20,"t\
ake-down":43,"stomp":30,"mystical-fire":26,"rest":20,"pay-day":20,"endure":20,"mist":20,"psychic-ter\
rain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"giga-impact":40,"high-horsepower":40},"20\
79":{"acid":6,"belly-drum":20,"blizzard":44,"body-slam":36,"bulldoze":18,"calm-mind":20,"dig":26,"di\
ve":26,"earthquake":44,"fire-blast":44,"flamethrower":36,"future-sight":44,"headbutt":21,"hydro-pump\
":44,"ice-beam":36,"icy-wind":18,"iron-tail":44,"light-screen":20,"protect":20,"psybeam":18,"psychic\
":36,"psyshock":26,"scald":26,"shadow-ball":26,"substitute":20,"surf":30,"thunder-wave":20,"tri-atta\
ck":26,"waterfall":26,"whirlpool":10,"tackle":1,"growl":3,"confusion":12,"swift":18,"disable":15,"ta\
ke-down":36,"stomp":18,"water-pulse":18,"zen-headbutt":24,"mud-shot":18,"sunny-day":20,"rain-dance":\
42,"snowscape":20,"amnesia":27,"slack-off":33,"rest":20,"pay-day":20,"endure":20,"mean-look":20,"psy\
chic-terrain":20,"trick-room":20,"wonder-room":20,"liquidation":20},"2080":{"acid":1,"belly-drum":20\
,"blizzard":44,"body-slam":36,"brick-break":26,"bulldoze":18,"calm-mind":20,"dig":26,"dive":26,"doub\
le-edge":44,"earthquake":44,"fire-blast":44,"flamethrower":36,"focus-blast":44,"future-sight":44,"ha\
ze":20,"headbutt":21,"hydro-pump":44,"hyper-beam":44,"ice-beam":36,"ice-fang":18,"ice-punch":26,"icy\
-wind":18,"iron-tail":44,"light-screen":20,"poison-jab":26,"power-gem":26,"protect":20,"psybeam":18,\
"psychic":36,"psyshock":26,"scald":26,"scary-face":20,"shadow-ball":26,"sludge-bomb":36,"smack-down"\
:10,"substitute":20,"surf":30,"thunder-wave":20,"toxic":20,"tri-attack":26,"waterfall":26,"whirlpool\
":10,"tackle":1,"growl":1,"confusion":12,"swift":18,"disable":15,"withdraw":1,"take-down":36,"water-\
pulse":18,"zen-headbutt":24,"mud-shot":18,"sunny-day":20,"rain-dance":42,"sandstorm":20,"snowscape":\
20,"amnesia":27,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"rock-blast":20,"slack-off":33,"rest"\
:20,"pay-day":20,"endure":20,"mean-look":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"l\
iquidation":20,"giga-impact":37,"toxic-spikes":37,"venoshock":37},"2083":{"assurance":18,"body-slam"\
:36,"brave-bird":65,"brick-break":40,"close-combat":44,"counter":20,"double-edge":44,"fury-cutter":1\
0,"poison-jab":26,"protect":20,"quick-attack":1,"rock-smash":15,"slam":50,"steel-wing":26,"substitut\
e":20,"superpower":44,"swords-dance":45,"peck":1,"leer":5,"sand-attack":1,"focus-energy":20,"sunny-d\
ay":20,"defog":35,"work-up":20,"leaf-blade":55,"night-slash":20,"rest":20,"sky-attack":20,"flail":20\
,"endure":20},"2110":{"gyro-ball":20,"body-slam":36,"dark-pulse":26,"dazzling-gleam":26,"double-edge\
":44,"fairy-wind":1,"fire-blast":44,"flamethrower":36,"haze":1,"heat-wave":1,"hyper-beam":44,"pain-s\
plit":20,"play-rough":36,"protect":20,"psybeam":18,"scary-face":20,"shadow-ball":26,"sludge-bomb":32\
,"substitute":20,"taunt":20,"thunder":44,"thunderbolt":36,"toxic":38,"will-o-wisp":20,"tackle":1,"sm\
og":1,"screech":20,"poison-gas":1,"take-down":36,"assurance":16,"sludge":20,"sunny-day":20,"rain-dan\
ce":20,"defog":1,"self-destruct":28,"explosion":50,"thief":36,"smokescreen":1,"rest":20,"endure":20,\
"mist":20,"wonder-room":20,"giga-impact":20,"toxic-spikes":20,"venoshock":20},"2122":{"blizzard":44,\
"body-slam":36,"brick-break":26,"calm-mind":20,"dazzling-gleam":1,"double-kick":24,"energy-ball":36,\
"focus-blast":44,"future-sight":44,"hyper-beam":44,"ice-beam":36,"ice-punch":26,"ice-shard":1,"icy-w\
ind":20,"light-screen":1,"mirror-coat":36,"protect":1,"psybeam":28,"psychic":48,"psyshock":26,"rapid\
-spin":1,"reflect":1,"screech":20,"shadow-ball":26,"solar-beam":44,"substitute":20,"sucker-punch":40\
,"taunt":20,"thunder":44,"thunder-wave":20,"thunderbolt":36,"confusion":12,"hypnosis":32,"charm":20,\
"confuse-ray":20,"pound":1,"zen-headbutt":26,"sunny-day":20,"rain-dance":20,"snowscape":20,"thief":3\
6,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"icicle-spear":20,"rest":20,"endure":20,"mist":20,"\
psychic-terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"haze":20,"smokescreen":20,"gig\
a-impact":20},"2144":{"agility":20,"air-slash":26,"brave-bird":44,"calm-mind":20,"confusion":5,"fly"\
:36,"future-sight":65,"gust":1,"hurricane":55,"hyper-beam":44,"hyper-voice":36,"hypnosis":15,"light-\
screen":20,"protect":20,"psybeam":18,"psychic":36,"psyshock":26,"recover":40,"reflect":10,"scary-fac\
e":20,"shadow-ball":26,"steel-wing":26,"substitute":20,"u-turn":26,"swift":18,"take-down":36,"ancien\
t-power":25,"sunny-day":20,"rain-dance":20,"snowscape":20,"double-team":60,"rest":20,"dream-eater":5\
0,"endure":20,"trick-room":70,"giga-impact":20},"2145":{"aerial-ace":18,"agility":20,"assurance":18,\
"bounce":36,"brave-bird":44,"brick-break":30,"bulk-up":50,"close-combat":65,"counter":55,"double-edg\
e":44,"drill-peck":35,"fly":36,"focus-energy":1,"hurricane":44,"hyper-beam":44,"light-screen":10,"lo\
w-kick":10,"protect":20,"reversal":70,"rock-smash":5,"scary-face":20,"screech":20,"steel-wing":26,"s\
ubstitute":20,"superpower":44,"taunt":20,"u-turn":26,"peck":1,"swift":18,"take-down":36,"ancient-pow\
er":25,"sunny-day":20,"rain-dance":20,"sandstorm":20,"mega-kick":20,"rest":20,"endure":20,"giga-impa\
ct":20},"2146":{"aerial-ace":18,"agility":20,"air-slash":35,"assurance":18,"brave-bird":44,"dark-pul\
se":26,"fly":36,"gust":1,"hex":18,"hurricane":55,"hyper-beam":44,"hyper-voice":36,"pain-split":20,"p\
rotect":20,"scary-face":20,"shadow-ball":26,"steel-wing":26,"substitute":20,"sucker-punch":30,"taunt\
":20,"u-turn":26,"leer":1,"swift":18,"wing-attack":15,"take-down":36,"ancient-power":25,"sunny-day":\
20,"rain-dance":20,"sandstorm":20,"thief":36,"nasty-plot":50,"rest":20,"sky-attack":70,"endure":60,"\
giga-impact":20},"3058":{"aerial-ace":18,"agility":20,"body-slam":36,"close-combat":44,"crunch":29,"\
dig":26,"double-edge":37,"fire-blast":44,"flame-charge":10,"flamethrower":40,"flare-blitz":47,"heat-\
wave":36,"iron-tail":44,"morning-sun":20,"outrage":44,"play-rough":36,"power-gem":26,"protect":20,"r\
eversal":52,"roar":44,"rock-slide":21,"rock-smash":10,"rock-tomb":18,"scary-face":20,"smack-down":10\
,"stealth-rock":20,"stone-edge":44,"substitute":20,"tackle":1,"wild-charge":36,"will-o-wisp":20,"emb\
er":1,"bite":8,"leer":1,"swift":18,"double-kick":10,"take-down":36,"flame-wheel":12,"fire-fang":15,"\
thunder-fang":18,"fire-spin":10,"sunny-day":20,"sandstorm":20,"rock-blast":20,"rest":20,"thrash":20,\
"endure":20,"smart-strike":20,"scorching-sands":20},"3059":{"aerial-ace":18,"agility":1,"body-slam":\
36,"bulldoze":18,"close-combat":44,"crunch":1,"dig":26,"double-edge":37,"dragon-pulse":36,"extreme-s\
peed":1,"fire-blast":44,"flame-charge":10,"flamethrower":5,"flare-blitz":1,"heat-wave":36,"hyper-bea\
m":44,"hyper-voice":36,"iron-head":26,"iron-tail":44,"morning-sun":20,"outrage":44,"play-rough":36,"\
power-gem":26,"protect":20,"reversal":1,"roar":1,"rock-slide":1,"rock-smash":10,"rock-throw":1,"rock\
-tomb":18,"scary-face":20,"smack-down":10,"solar-beam":44,"stealth-rock":20,"stone-edge":44,"substit\
ute":20,"tackle":1,"wild-charge":36,"will-o-wisp":20,"ember":1,"bite":1,"leer":1,"swift":18,"take-do\
wn":1,"flame-wheel":1,"fire-fang":1,"thunder-fang":18,"fire-spin":10,"sunny-day":20,"sandstorm":20,"\
thief":36,"rock-blast":20,"rest":20,"thrash":20,"endure":20,"smart-strike":20,"giga-impact":20,"scor\
ching-sands":20},"3100":{"agility":20,"discharge":34,"double-edge":44,"electroweb":18,"energy-ball":\
21,"giga-drain":26,"leech-seed":20,"protect":20,"reflect":20,"seed-bomb":34,"solar-beam":44,"stun-sp\
ore":6,"substitute":20,"taunt":20,"thunder":37,"thunder-wave":9,"thunderbolt":29,"volt-switch":26,"w\
ild-charge":36,"tackle":1,"thunder-shock":1,"swift":20,"screech":13,"take-down":36,"rollout":11,"spa\
rk":15,"charge-beam":16,"rain-dance":20,"self-destruct":26,"explosion":41,"thief":36,"rest":20,"endu\
re":20,"electric-terrain":20,"grassy-terrain":50,"gyro-ball":20,"electro-ball":22},"3101":{"agility"\
:20,"discharge":34,"double-edge":44,"electroweb":18,"energy-ball":21,"giga-drain":26,"hyper-beam":44\
,"protect":20,"reflect":20,"scary-face":20,"seed-bomb":34,"solar-beam":44,"stun-spore":6,"substitute\
":20,"supercell-slam":44,"taunt":20,"thunder":37,"thunder-wave":9,"thunderbolt":29,"volt-switch":26,\
"wild-charge":36,"tackle":1,"thunder-shock":1,"swift":20,"screech":13,"take-down":36,"rollout":11,"s\
park":15,"charge-beam":16,"rain-dance":20,"self-destruct":26,"explosion":41,"thief":36,"rest":20,"en\
dure":20,"electric-terrain":20,"grassy-terrain":50,"gyro-ball":20,"giga-impact":20,"electro-ball":22\
},"4128":{"body-slam":36,"bulk-up":20,"bulldoze":18,"close-combat":60,"dig":26,"double-edge":55,"dou\
ble-kick":10,"earthquake":44,"headbutt":20,"hyper-beam":44,"iron-head":26,"iron-tail":44,"megahorn":\
44,"outrage":44,"protect":20,"reversal":26,"rock-slide":26,"rock-tomb":18,"scary-face":25,"stone-edg\
e":44,"substitute":20,"surf":36,"wild-charge":36,"tackle":1,"tail-whip":1,"take-down":36,"zen-headbu\
tt":30,"assurance":15,"thief":36,"rest":40,"thrash":50,"work-up":5,"endure":20,"raging-bull":35,"gig\
a-impact":20,"high-horsepower":20},"5128":{"body-slam":36,"bulk-up":20,"bulldoze":18,"close-combat":\
60,"dig":26,"double-edge":44,"double-kick":10,"earthquake":44,"fire-blast":44,"fire-spin":10,"flame-\
charge":15,"flamethrower":36,"flare-blitz":55,"headbutt":20,"hyper-beam":44,"iron-head":26,"iron-tai\
l":44,"megahorn":44,"outrage":44,"protect":20,"reversal":26,"rock-slide":26,"rock-tomb":18,"scary-fa\
ce":25,"stone-edge":44,"substitute":20,"wild-charge":36,"will-o-wisp":20,"tackle":1,"tail-whip":1,"t\
ake-down":36,"zen-headbutt":30,"thief":36,"rest":40,"thrash":50,"work-up":5,"endure":20,"raging-bull\
":35,"giga-impact":20,"high-horsepower":20},"6128":{"aqua-jet":15,"body-slam":36,"bulk-up":20,"bulld\
oze":18,"close-combat":60,"dig":26,"double-edge":44,"double-kick":10,"earthquake":44,"headbutt":20,"\
hydro-pump":44,"hyper-beam":44,"iron-head":26,"iron-tail":44,"megahorn":44,"outrage":44,"protect":20\
,"reversal":26,"rock-slide":26,"rock-tomb":18,"scary-face":25,"stone-edge":44,"substitute":20,"surf"\
:36,"whirlpool":10,"wild-charge":36,"tackle":1,"tail-whip":1,"take-down":36,"water-pulse":18,"zen-he\
adbutt":30,"thief":36,"rest":40,"thrash":50,"work-up":5,"endure":20,"liquidation":20,"wave-crash":55\
,"raging-bull":35,"giga-impact":20,"high-horsepower":20},"863":{"aerial-ace":18,"body-slam":36,"bric\
k-break":26,"crunch":26,"dark-pulse":26,"dig":26,"double-edge":44,"flash-cannon":26,"hyper-voice":36\
,"iron-head":1,"iron-tail":44,"play-rough":36,"protect":20,"seed-bomb":26,"shadow-ball":26,"stealth-\
rock":20,"substitute":20,"swords-dance":20,"taunt":20,"thunder":44,"thunderbolt":36,"u-turn":26,"x-s\
cissor":26,"close-combat":44,"hyper-beam":44,"scratch":1,"fury-swipes":31,"growl":1,"metal-claw":16,\
"screech":36,"charm":20,"take-down":36,"slash":42,"assurance":18,"sunny-day":20,"rain-dance":20,"thi\
ef":36,"work-up":20,"amnesia":20,"nasty-plot":20,"rest":20,"pay-day":12,"thrash":54,"endure":20,"liq\
uidation":20,"gyro-ball":20,"shadow-claw":20,"giga-impact":28},"7003":{"outrage":44,"earthquake":44,\
"mega-drain":32,"sludge-bomb":36,"poison-jab":32,"hyper-beam":44,"double-edge":38,"headbutt":32,"pro\
tect":32,"substitute":32,"reflect":32,"light-screen":32,"razor-leaf":32,"power-whip":38,"solar-beam"\
:38,"swords-dance":32,"sleep-powder":32,"leech-seed":32,"toxic":32,"body-slam":36,"bulldoze":32,"roa\
r":32,"scary-face":32,"string-shot":32,"energy-ball":36,"earth-power":36,"tackle":32,"vine-whip":32,\
"growl":32,"bind":32,"poison-powder":32,"mud-slap":32,"charm":32,"defense-curl":32,"growth":32,"take\
-down":32,"rage":32,"sludge":32,"giga-drain":32,"flash":20,"sunny-day":20,"mean-look":20,"grassy-ter\
rain":20,"seed-bomb":20,"synthesis":37,"giga-impact":32,"venoshock":32},"7006":{"outrage":44,"fly":3\
6,"dig":36,"earthquake":44,"iron-tail":44,"flamethrower":36,"flare-blitz":38,"fire-punch":36,"thunde\
r-punch":36,"fire-blast":44,"rock-slide":36,"dragon-tail":36,"crunch":36,"air-slash":36,"brick-break\
":36,"hyper-beam":44,"double-edge":44,"headbutt":36,"protect":36,"substitute":36,"roost":36,"reflect\
":36,"dragon-pulse":36,"solar-beam":44,"swords-dance":36,"will-o-wisp":36,"toxic":36,"body-slam":36,\
"flame-charge":36,"aerial-ace":36,"bulldoze":36,"rock-tomb":36,"roar":36,"counter":36,"scary-face":3\
6,"hurricane":44,"heat-wave":36,"focus-blast":44,"scratch":36,"ember":36,"fury-swipes":36,"growl":36\
,"bite":36,"leer":36,"swift":36,"wing-attack":36,"mud-slap":36,"twister":36,"metal-claw":36,"defense\
-curl":36,"take-down":36,"slash":36,"rage":36,"fire-fang":36,"fire-spin":36,"ancient-power":36,"drag\
on-rage":36,"dragon-breath":36,"incinerate":36,"mystical-fire":36,"sunny-day":20,"sandstorm":20,"def\
og":20,"steel-wing":20,"shadow-claw":20,"scale-shot":20,"giga-impact":36,"scorching-sands":36},"8006\
":{"outrage":44,"fly":36,"dig":36,"earthquake":44,"iron-tail":44,"flamethrower":36,"flare-blitz":38,\
"fire-punch":36,"thunder-punch":36,"fire-blast":44,"rock-slide":36,"dragon-tail":36,"crunch":36,"air\
-slash":36,"brick-break":36,"hyper-beam":44,"double-edge":44,"headbutt":36,"protect":36,"substitute"\
:36,"roost":36,"reflect":36,"dragon-pulse":36,"solar-beam":44,"swords-dance":36,"will-o-wisp":36,"to\
xic":36,"body-slam":36,"flame-charge":36,"aerial-ace":36,"bulldoze":36,"rock-tomb":36,"roar":36,"cou\
nter":36,"scary-face":36,"hurricane":44,"heat-wave":36,"focus-blast":44,"scratch":36,"ember":36,"fur\
y-swipes":36,"growl":36,"bite":36,"leer":36,"swift":36,"wing-attack":36,"mud-slap":36,"twister":36,"\
metal-claw":36,"defense-curl":36,"take-down":36,"slash":36,"rage":36,"fire-fang":36,"fire-spin":36,"\
ancient-power":36,"dragon-rage":36,"dragon-breath":36,"incinerate":36,"mystical-fire":36,"sunny-day"\
:20,"sandstorm":20,"defog":20,"steel-wing":20,"shadow-claw":20,"scale-shot":20,"giga-impact":36,"sco\
rching-sands":36},"7009":{"outrage":44,"dig":36,"earthquake":44,"iron-tail":44,"waterfall":36,"ice-b\
eam":36,"ice-punch":36,"rock-slide":36,"flash-cannon":36,"surf":36,"scald":36,"dragon-tail":36,"crun\
ch":36,"brick-break":36,"hyper-beam":44,"double-edge":44,"headbutt":36,"protect":36,"substitute":36,\
"blizzard":44,"reflect":36,"dark-pulse":36,"dragon-pulse":36,"haze":36,"toxic":36,"body-slam":36,"aq\
ua-jet":36,"dive":36,"flip-turn":36,"icy-wind":36,"bulldoze":36,"rock-tomb":36,"roar":36,"counter":3\
6,"mirror-coat":36,"scary-face":36,"focus-blast":44,"aura-sphere":36,"tackle":36,"water-gun":36,"bub\
ble":36,"tail-whip":36,"bite":36,"confusion":36,"bubble-beam":36,"mud-slap":36,"withdraw":36,"defens\
e-curl":36,"take-down":36,"rollout":36,"rage":36,"water-pulse":36,"zen-headbutt":36,"mud-shot":36,"r\
ain-dance":53,"snowscape":20,"liquidation":20,"wave-crash":56,"gyro-ball":20,"giga-impact":36},"7015\
":{"outrage":38,"mega-drain":10,"sludge-bomb":36,"poison-jab":22,"x-scissor":26,"u-turn":26,"brick-b\
reak":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"roost":20,"ref\
lect":20,"poison-sting":10,"solar-beam":44,"bug-buzz":36,"swords-dance":20,"agility":25,"toxic":20,"\
aerial-ace":18,"electroweb":18,"string-shot":10,"peck":10,"swift":18,"pursuit":17,"bug-bite":10,"scr\
eech":20,"harden":10,"focus-energy":13,"take-down":36,"fury-attack":10,"rage":13,"assurance":26,"sil\
ver-wind":18,"giga-drain":26,"flash":20,"sunny-day":20,"defog":20,"cross-poison":20,"giga-impact":20\
,"toxic-spikes":25,"venoshock":23},"7018":{"fly":36,"u-turn":36,"air-slash":36,"hyper-beam":44,"doub\
le-edge":44,"headbutt":36,"gust":36,"protect":36,"substitute":36,"roost":36,"reflect":36,"agility":3\
6,"toxic":36,"quick-attack":36,"aerial-ace":45,"whirlwind":36,"brave-bird":44,"hurricane":38,"heat-w\
ave":36,"tackle":36,"swift":36,"wing-attack":36,"mud-slap":36,"twister":36,"pursuit":36,"sand-attack\
":36,"take-down":36,"rage":36,"sunny-day":20,"rain-dance":20,"defog":20,"steel-wing":20,"giga-impact\
":36},"7065":{"shadow-ball":26,"dig":26,"iron-tail":44,"ice-punch":26,"fire-punch":26,"thunder-punch\
":26,"psychic":35,"dazzling-gleam":26,"teleport":1,"hyper-beam":44,"double-edge":44,"headbutt":26,"t\
ri-attack":26,"protect":20,"substitute":26,"recover":25,"reflect":10,"light-screen":20,"psybeam":1,"\
calm-mind":1,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"counter":20,"energy-ball":36,"p\
syshock":30,"focus-blast":44,"confusion":1,"hypnosis":6,"swift":18,"disable":1,"take-down":36,"rage"\
:10,"zen-headbutt":25,"night-shade":19,"charge-beam":10,"flash":1,"sunny-day":20,"rain-dance":20,"ps\
ychic-terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"gravity":20,"giga-impact":20},"7\
080":{"shadow-ball":37,"dig":37,"earthquake":44,"iron-tail":44,"waterfall":37,"flamethrower":37,"ice\
-beam":37,"ice-punch":37,"fire-blast":44,"surf":37,"scald":37,"psychic":37,"teleport":37,"brick-brea\
k":37,"hyper-beam":44,"double-edge":44,"headbutt":37,"tri-attack":37,"protect":37,"substitute":37,"b\
lizzard":44,"reflect":37,"light-screen":37,"psybeam":37,"calm-mind":37,"thunder-wave":37,"toxic":37,\
"body-slam":37,"dive":37,"aerial-ace":37,"icy-wind":37,"bulldoze":37,"counter":37,"psyshock":37,"foc\
us-blast":44,"tackle":37,"water-gun":37,"growl":37,"confusion":37,"swift":37,"bubble-beam":37,"mud-s\
lap":37,"disable":37,"withdraw":37,"take-down":37,"stomp":37,"rage":37,"water-pulse":37,"zen-headbut\
t":37,"mud-shot":37,"incinerate":37,"flash":20,"sunny-day":20,"rain-dance":55,"snowscape":20,"mean-l\
ook":20,"psychic-terrain":20,"trick-room":20,"wonder-room":20,"liquidation":20,"giga-impact":37},"70\
94":{"shadow-ball":26,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"thunderbolt":36,"thunder":4\
4,"psychic":36,"mega-drain":10,"sludge-bomb":36,"poison-jab":26,"sucker-punch":19,"dazzling-gleam":2\
6,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"lick\
":1,"dark-pulse":28,"haze":1,"thunder-wave":20,"will-o-wisp":14,"taunt":20,"toxic":21,"body-slam":36\
,"phantom-force":36,"icy-wind":18,"counter":20,"scary-face":20,"energy-ball":36,"focus-blast":44,"hy\
pnosis":1,"astonish":1,"smog":1,"confuse-ray":1,"disable":1,"poison-gas":6,"take-down":36,"rage":10,\
"night-shade":1,"hex":11,"giga-drain":26,"sunny-day":20,"rain-dance":20,"trick-room":20,"wonder-room\
":20,"pain-split":20,"shadow-claw":20,"giga-impact":20,"reflect-type":20,"toxic-spikes":20,"venoshoc\
k":20},"7115":{"shadow-ball":26,"outrage":38,"dig":26,"earthquake":44,"iron-tail":44,"flamethrower":\
36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock-slide":26,"\
thunderbolt":36,"thunder":44,"surf":36,"sucker-punch":28,"crunch":31,"brick-break":26,"hyper-beam":4\
4,"double-edge":44,"headbutt":24,"protect":20,"substitute":20,"blizzard":44,"solar-beam":44,"toxic":\
20,"body-slam":36,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"roar":20,"circle-throw\
":18,"counter":20,"focus-blast":44,"water-gun":10,"growl":4,"tail-whip":1,"bite":7,"leer":1,"bubble-\
beam":18,"low-kick":10,"mud-slap":10,"disable":20,"focus-energy":20,"take-down":36,"pound":1,"stomp"\
:16,"rage":1,"water-pulse":18,"assurance":18,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandsto\
rm":20,"snowscape":20,"shadow-claw":20,"last-resort":52,"giga-impact":20},"7127":{"outrage":44,"dig"\
:26,"earthquake":44,"rock-slide":26,"x-scissor":20,"brick-break":16,"hyper-beam":44,"superpower":43,\
"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"stealth-rock":20,"swords-dance":32,"bul\
k-up":20,"toxic":20,"body-slam":36,"quick-attack":10,"aerial-ace":18,"bulldoze":18,"rock-tomb":18,"c\
ircle-throw":18,"string-shot":20,"stone-edge":44,"close-combat":44,"focus-blast":44,"bind":4,"bug-bi\
te":16,"harden":1,"focus-energy":1,"take-down":36,"slash":49,"fury-attack":10,"rage":10,"sunny-day":\
20,"rain-dance":20,"giga-impact":20,"high-horsepower":20},"7130":{"outrage":41,"earthquake":44,"iron\
-tail":44,"waterfall":21,"flamethrower":36,"ice-beam":36,"fire-blast":44,"thunderbolt":36,"thunder":\
44,"surf":36,"scald":26,"dragon-tail":26,"crunch":21,"hyper-beam":47,"double-edge":44,"headbutt":26,\
"protect":20,"substitute":20,"blizzard":44,"reflect":20,"dark-pulse":26,"dragon-pulse":36,"power-whi\
p":44,"thunder-wave":20,"taunt":20,"toxic":20,"body-slam":36,"dive":26,"bounce":36,"icy-wind":20,"bu\
lldoze":20,"roar":20,"scary-face":20,"stone-edge":44,"hurricane":38,"tackle":20,"water-gun":20,"bind\
":20,"bite":20,"leer":20,"bubble-beam":20,"twister":20,"focus-energy":20,"take-down":36,"rage":21,"w\
ater-pulse":20,"ice-fang":20,"dragon-rage":20,"dragon-breath":20,"incinerate":20,"sunny-day":20,"rai\
n-dance":38,"sandstorm":20,"snowscape":20,"scale-shot":20,"giga-impact":20},"7142":{"fly":49,"earthq\
uake":44,"iron-tail":44,"flamethrower":36,"fire-blast":44,"rock-slide":20,"crunch":30,"hyper-beam":5\
0,"double-edge":44,"headbutt":26,"protect":20,"substitute":20,"roost":20,"rock-throw":21,"stealth-ro\
ck":20,"reflect":20,"dragon-pulse":36,"agility":1,"taunt":20,"toxic":20,"aerial-ace":18,"bulldoze":1\
8,"rock-tomb":18,"roar":7,"whirlwind":20,"scary-face":1,"stone-edge":45,"hurricane":44,"heat-wave":3\
6,"earth-power":36,"bite":1,"swift":18,"wing-attack":1,"twister":10,"pursuit":10,"supersonic":1,"tak\
e-down":40,"rage":10,"fire-fang":1,"ice-fang":1,"thunder-fang":1,"assurance":18,"ancient-power":1,"d\
ragon-rage":10,"dragon-breath":18,"incinerate":18,"sunny-day":20,"rain-dance":20,"sandstorm":20,"def\
og":20,"steel-wing":20,"giga-impact":60},"7150":{"shadow-ball":26,"earthquake":44,"iron-tail":44,"fl\
amethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"rock\
-slide":26,"thunderbolt":36,"thunder":44,"psychic":30,"poison-jab":26,"teleport":1,"brick-break":26,\
"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"recover\
":44,"blizzard":44,"reflect":20,"light-screen":20,"psybeam":22,"dark-pulse":26,"solar-beam":44,"bulk\
-up":20,"calm-mind":99,"agility":88,"thunder-wave":20,"will-o-wisp":20,"taunt":20,"toxic":20,"body-s\
lam":36,"dive":26,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock-tomb":18,"counter":20,"scary-fac\
e":20,"stone-edge":44,"hurricane":44,"energy-ball":36,"psyshock":26,"focus-blast":44,"earth-power":3\
6,"aura-sphere":40,"water-gun":10,"confusion":1,"swift":1,"bubble-beam":18,"low-kick":10,"mud-slap":\
10,"confuse-ray":1,"disable":1,"take-down":36,"rage":10,"water-pulse":18,"zen-headbutt":26,"night-sh\
ade":18,"ancient-power":8,"power-gem":26,"hex":18,"charge-beam":10,"incinerate":18,"flash":20,"sunny\
-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20,"psychic-terrain":20,"trick-room":20,"wonder-\
room":20,"magic-room":20,"gravity":20,"giga-impact":20,"electro-ball":20},"8150":{"shadow-ball":26,"\
earthquake":44,"iron-tail":44,"flamethrower":36,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunde\
r-punch":26,"fire-blast":44,"rock-slide":26,"thunderbolt":36,"thunder":44,"psychic":30,"poison-jab":\
26,"teleport":1,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"tri-attack":26,"pro\
tect":20,"substitute":20,"recover":44,"blizzard":44,"reflect":20,"light-screen":20,"psybeam":22,"dar\
k-pulse":26,"solar-beam":44,"bulk-up":20,"calm-mind":99,"agility":88,"thunder-wave":20,"will-o-wisp"\
:20,"taunt":20,"toxic":20,"body-slam":36,"dive":26,"aerial-ace":18,"icy-wind":18,"bulldoze":18,"rock\
-tomb":18,"counter":20,"scary-face":20,"stone-edge":44,"hurricane":44,"energy-ball":36,"psyshock":26\
,"focus-blast":44,"earth-power":36,"aura-sphere":40,"water-gun":10,"confusion":1,"swift":1,"bubble-b\
eam":18,"low-kick":10,"mud-slap":10,"confuse-ray":1,"disable":1,"take-down":36,"rage":10,"water-puls\
e":18,"zen-headbutt":26,"night-shade":18,"ancient-power":8,"power-gem":26,"hex":18,"charge-beam":10,\
"incinerate":18,"flash":20,"sunny-day":20,"rain-dance":20,"sandstorm":20,"snowscape":20,"psychic-ter\
rain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"gravity":20,"giga-impact":20,"electro-bal\
l":20},"865":{"assurance":18,"body-slam":36,"brave-bird":65,"brick-break":40,"close-combat":44,"coun\
ter":20,"double-edge":44,"fury-cutter":1,"poison-jab":26,"protect":20,"quick-attack":1,"rock-smash":\
15,"slam":50,"steel-wing":26,"substitute":20,"superpower":44,"swords-dance":45,"peck":1,"leer":1,"sa\
nd-attack":1,"focus-energy":20,"sunny-day":20,"defog":35,"work-up":20,"leaf-blade":55,"rest":20,"met\
eor-assault":70,"endure":20,"last-resort":40},"2199":{"acid":1,"belly-drum":20,"blizzard":44,"body-s\
lam":36,"brick-break":26,"bulldoze":18,"calm-mind":20,"dig":26,"dive":26,"earthquake":44,"fire-blast\
":44,"fire-punch":26,"flamethrower":36,"focus-blast":44,"future-sight":44,"headbutt":21,"hex":18,"hy\
dro-pump":44,"hyper-beam":44,"ice-beam":36,"ice-punch":26,"icy-wind":18,"iron-tail":44,"light-screen\
":20,"poison-jab":26,"protect":20,"psybeam":18,"psychic":36,"psyshock":26,"scald":26,"scary-face":20\
,"shadow-ball":26,"sludge-bomb":36,"substitute":20,"surf":30,"taunt":20,"thunder-punch":26,"thunder-\
wave":20,"toxic":20,"tri-attack":26,"waterfall":26,"whirlpool":10,"tackle":1,"growl":1,"confusion":1\
2,"swift":18,"disable":15,"take-down":36,"water-pulse":18,"zen-headbutt":24,"power-gem":1,"mud-shot"\
:18,"sunny-day":20,"rain-dance":42,"snowscape":20,"amnesia":27,"nasty-plot":1,"mega-punch":20,"mega-\
kick":20,"slack-off":33,"rest":20,"pay-day":20,"endure":20,"mean-look":20,"psychic-terrain":20,"tric\
k-room":20,"wonder-room":20,"liquidation":20,"giga-impact":20,"toxic-spikes":20,"venoshock":20},"720\
8":{"dig":20,"earthquake":35,"iron-tail":38,"rock-slide":18,"flash-cannon":26,"dragon-tail":18,"crun\
ch":1,"hyper-beam":44,"double-edge":45,"headbutt":26,"protect":20,"substitute":20,"rock-throw":1,"st\
ealth-rock":5,"dark-pulse":26,"dragon-pulse":36,"taunt":20,"toxic":20,"body-slam":36,"bulldoze":11,"\
rock-tomb":10,"roar":20,"scary-face":20,"stone-edge":46,"earth-power":36,"rock-smash":10,"hidden-pow\
er":18,"iron-head":26,"smack-down":4,"tackle":1,"bind":1,"mud-slap":10,"twister":10,"screech":1,"har\
den":1,"defense-curl":20,"take-down":36,"rollout":1,"slam":25,"rage":10,"fire-fang":1,"ice-fang":1,"\
thunder-fang":1,"ancient-power":18,"dragon-breath":12,"sunny-day":20,"sandstorm":22,"self-destruct":\
36,"explosion":44,"rock-polish":1,"dragon-dance":20,"cut":20,"strength":20,"rock-blast":20,"double-t\
eam":20,"rest":20,"flail":20,"endure":20,"mean-look":20,"gyro-ball":20,"giga-impact":20,"scorching-s\
ands":20,"high-horsepower":34},"7212":{"flash-cannon":26,"x-scissor":34,"u-turn":26,"air-slash":1,"b\
rick-break":26,"hyper-beam":44,"superpower":44,"double-edge":44,"headbutt":26,"protect":20,"substitu\
te":20,"roost":20,"light-screen":20,"bug-buzz":36,"swords-dance":25,"agility":1,"toxic":20,"quick-at\
tack":1,"aerial-ace":11,"counter":20,"scary-face":20,"close-combat":43,"rock-smash":10,"reversal":26\
,"steel-wing":26,"fury-cutter":1,"hidden-power":18,"iron-head":36,"cross-poison":26,"lunge":26,"bull\
et-punch":1,"leer":1,"swift":18,"wing-attack":1,"pursuit":9,"bug-bite":18,"metal-claw":12,"focus-ene\
rgy":4,"take-down":36,"slash":24,"rage":10,"assurance":18,"silver-wind":6,"vacuum-wave":1,"sunny-day\
":20,"rain-dance":20,"sandstorm":20,"defog":20,"thief":36,"cut":20,"strength":20,"night-slash":45,"d\
ouble-team":16,"rest":20,"endure":20,"morning-sun":20,"giga-impact":20,"venoshock":20},"7026":{"allu\
ring-voice":20,"dig":26,"iron-tail":30,"thunder-punch":1,"thunderbolt":30,"thunder":38,"surf":36,"da\
zzling-gleam":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"protect":20,"subst\
itute":20,"reflect":20,"light-screen":1,"play-rough":36,"calm-mind":20,"agility":1,"thunder-wave":1,\
"toxic":20,"body-slam":36,"quick-attack":1,"wild-charge":50,"discharge":1,"counter":20,"electroweb":\
18,"focus-blast":44,"thunder-shock":1,"growl":1,"tail-whip":1,"swift":15,"double-kick":9,"mud-slap":\
10,"charm":1,"defense-curl":20,"take-down":36,"rollout":10,"slam":1,"rage":10,"spark":1,"charge-beam\
":10,"flash":20,"rain-dance":20,"thief":36,"nasty-plot":1,"strength":20,"mega-punch":20,"mega-kick":\
20,"volt-tackle":20,"double-team":1,"rest":20,"seismic-toss":20,"pay-day":20,"focus-punch":20,"bide"\
:20,"flail":20,"endure":20,"electric-terrain":20,"fairy-wind":20,"giga-impact":20,"electro-ball":20}\
,"8026":{"alluring-voice":20,"dig":26,"iron-tail":30,"thunder-punch":1,"thunderbolt":30,"thunder":38\
,"surf":36,"dazzling-gleam":26,"brick-break":26,"hyper-beam":44,"double-edge":44,"headbutt":26,"prot\
ect":20,"substitute":20,"reflect":20,"light-screen":1,"play-rough":36,"calm-mind":20,"agility":1,"th\
under-wave":1,"toxic":20,"body-slam":36,"quick-attack":1,"wild-charge":50,"discharge":1,"counter":20\
,"electroweb":18,"focus-blast":44,"thunder-shock":1,"growl":1,"tail-whip":1,"swift":15,"double-kick"\
:9,"mud-slap":10,"charm":1,"defense-curl":20,"take-down":36,"rollout":10,"slam":1,"rage":10,"spark":\
1,"charge-beam":10,"flash":20,"rain-dance":20,"thief":36,"nasty-plot":1,"strength":20,"mega-punch":2\
0,"mega-kick":20,"volt-tackle":20,"double-team":1,"rest":20,"seismic-toss":20,"pay-day":20,"focus-pu\
nch":20,"bide":20,"flail":20,"endure":20,"electric-terrain":20,"fairy-wind":20,"giga-impact":20,"ele\
ctro-ball":20},"7036":{"alluring-voice":20,"shadow-ball":26,"dig":26,"iron-tail":44,"flamethrower":3\
6,"ice-beam":36,"ice-punch":26,"fire-punch":26,"thunder-punch":26,"fire-blast":44,"thunderbolt":36,"\
thunder":44,"psychic":30,"dazzling-gleam":26,"air-slash":26,"teleport":20,"brick-break":26,"hyper-be\
am":44,"double-edge":47,"headbutt":26,"tri-attack":26,"protect":20,"substitute":20,"blizzard":44,"st\
ealth-rock":20,"reflect":20,"light-screen":40,"psybeam":18,"moonblast":30,"play-rough":36,"solar-bea\
m":44,"calm-mind":21,"thunder-wave":20,"toxic":20,"body-slam":24,"bounce":36,"icy-wind":18,"counter"\
:20,"psyshock":26,"focus-blast":44,"tackle":1,"water-gun":10,"growl":1,"swift":18,"bubble-beam":18,"\
mud-slap":10,"charm":1,"defense-curl":1,"take-down":36,"rollout":10,"pound":1,"double-slap":1,"rage"\
:10,"water-pulse":18,"zen-headbutt":26,"night-shade":18,"fairy-wind":5,"charge-beam":10,"incinerate"\
:18,"mystical-fire":26,"soft-boiled":20,"flash":20,"sunny-day":20,"rain-dance":20,"thief":36,"work-u\
p":20,"amnesia":20,"splash":1,"strength":20,"mega-punch":20,"mega-kick":20,"sing":1,"double-team":20\
,"rest":20,"seismic-toss":20,"psywave":20,"dream-eater":20,"focus-punch":20,"bide":20,"nightmare":20\
,"endure":20,"mist":20,"wonder-room":20,"gravity":1,"moonlight":1,"last-resort":20,"giga-impact":20}\
,"7071":{"mega-drain":10,"sludge-bomb":36,"poison-jab":1,"sucker-punch":1,"hyper-beam":44,"double-ed\
ge":44,"headbutt":26,"protect":20,"substitute":20,"reflect":20,"acid":1,"razor-leaf":1,"power-whip":\
38,"solar-beam":44,"swords-dance":1,"sleep-powder":1,"toxic":20,"body-slam":36,"scary-face":20,"stun\
-spore":1,"energy-ball":36,"vine-whip":1,"bind":10,"swift":18,"poison-powder":1,"bug-bite":18,"growt\
h":1,"take-down":36,"slam":1,"rage":10,"giga-drain":26,"flash":20,"sunny-day":20,"thief":36,"cut":20\
,"leaf-blade":44,"leech-life":1,"double-team":20,"rest":20,"bide":20,"endure":20,"grassy-terrain":20\
,"seed-bomb":20,"synthesis":20,"morning-sun":20,"giga-impact":20,"toxic-spikes":26,"venoshock":20},"\
7121":{"waterfall":26,"ice-beam":36,"thunderbolt":36,"thunder":44,"flash-cannon":26,"surf":30,"scald\
":26,"psychic":30,"dazzling-gleam":26,"teleport":20,"hyper-beam":44,"double-edge":44,"headbutt":26,"\
tri-attack":26,"protect":20,"substitute":20,"recover":1,"blizzard":44,"reflect":20,"light-screen":1,\
"psybeam":1,"bulk-up":20,"agility":20,"thunder-wave":20,"toxic":20,"aqua-jet":10,"dive":26,"flip-tur\
n":18,"icy-wind":18,"psyshock":26,"tackle":1,"water-gun":1,"swift":1,"bubble-beam":1,"aurora-beam":1\
8,"twister":10,"supersonic":20,"confuse-ray":1,"harden":1,"take-down":36,"rollout":10,"rage":10,"wat\
er-pulse":18,"zen-headbutt":26,"ancient-power":18,"power-gem":1,"charge-beam":10,"flash":20,"rain-da\
nce":20,"snowscape":20,"self-destruct":36,"double-team":20,"rest":20,"psywave":1,"dream-eater":20,"b\
ide":20,"nightmare":20,"endure":20,"trick-room":20,"wonder-room":20,"gravity":20,"pain-split":20,"li\
quidation":20,"gyro-ball":20,"giga-impact":20,"reflect-type":35},"7149":{"outrage":55,"fly":55,"eart\
hquake":55,"iron-tail":55,"waterfall":55,"flamethrower":55,"ice-beam":55,"ice-punch":55,"fire-punch"\
:55,"thunder-punch":55,"fire-blast":55,"rock-slide":55,"thunderbolt":55,"thunder":55,"surf":55,"drag\
on-tail":55,"air-slash":55,"brick-break":55,"hyper-beam":55,"superpower":55,"double-edge":55,"headbu\
tt":55,"protect":55,"substitute":55,"roost":55,"blizzard":55,"reflect":55,"light-screen":55,"dragon-\
pulse":55,"agility":55,"haze":55,"thunder-wave":55,"toxic":55,"body-slam":55,"extreme-speed":55,"aqu\
a-jet":55,"dive":55,"aerial-ace":55,"icy-wind":55,"bulldoze":55,"rock-tomb":55,"roar":55,"whirlwind"\
:55,"scary-face":55,"stone-edge":55,"hurricane":55,"heat-wave":55,"focus-blast":55,"water-gun":55,"b\
ind":55,"leer":55,"swift":55,"wing-attack":55,"bubble-beam":55,"low-kick":55,"mud-slap":55,"twister"\
:55,"supersonic":55,"take-down":55,"slam":55,"rage":55,"water-pulse":55,"fire-spin":55,"dragon-rage"\
:55,"dragon-breath":55,"incinerate":55,"sunny-day":20,"rain-dance":53,"sandstorm":20,"snowscape":20,\
"defog":20,"dragon-dance":53,"cut":20,"strength":20,"mega-punch":20,"mega-kick":20,"double-team":20,\
"rest":20,"focus-punch":20,"bide":20,"mist":1,"endure":20,"steel-wing":20,"scale-shot":20,"giga-impa\
ct":55},"866":{"blizzard":44,"body-slam":36,"brick-break":26,"calm-mind":20,"dazzling-gleam":1,"doub\
le-kick":24,"energy-ball":36,"focus-blast":44,"future-sight":44,"hyper-beam":44,"ice-beam":36,"ice-p\
unch":26,"ice-shard":1,"icy-wind":20,"light-screen":1,"mirror-coat":36,"protect":1,"psybeam":28,"psy\
chic":48,"psyshock":26,"rapid-spin":1,"reflect":1,"screech":20,"shadow-ball":26,"solar-beam":44,"sub\
stitute":20,"sucker-punch":40,"taunt":20,"thunder":44,"thunder-wave":20,"thunderbolt":36,"sunny-day"\
:20,"rain-dance":20,"snowscape":20,"thief":36,"nasty-plot":20,"mega-punch":20,"mega-kick":20,"icicle\
-spear":20,"rest":20,"endure":20,"charge-beam":10,"comet-punch":1,"dream-eater":15,"haze":20,"headbu\
tt":26,"mist":20,"slack-off":1,"smokescreen":1,"stealth-rock":24,"tackle":1,"thunder-punch":26,"conf\
usion":12,"hypnosis":1,"charm":8,"confuse-ray":1,"pound":1,"zen-headbutt":26,"mean-look":1,"psychic-\
terrain":20,"trick-room":20,"wonder-room":20,"magic-room":20,"giga-impact":42},"1000":{},"960":{"agi\
lity":20,"aqua-jet":12,"blizzard":44,"bulldoze":18,"dig":28,"earth-power":36,"endure":20,"facade":20\
,"final-gambit":20,"headbutt":24,"hydro-pump":20,"ice-beam":36,"liquidation":40,"memento":20,"mud-sh\
ot":18,"mud-slap":4,"muddy-water":20,"protect":20,"rain-dance":20,"rest":20,"sand-attack":1,"sandsto\
rm":20,"slam":20,"substitute":20,"sucker-punch":32,"surf":36,"swift":18,"take-down":36,"water-gun":1\
,"water-pulse":20,"whirlpool":20,"wrap":8},"961":{"sand-attack":26,"water-gun":26,"mud-slap":26,"wra\
p":26,"aqua-jet":26,"slam":26,"water-pulse":26,"headbutt":26,"dig":36,"sucker-punch":42,"liquidation\
":54,"agility":26,"blizzard":44,"bulldoze":26,"earth-power":36,"endure":26,"facade":26,"final-gambit\
":26,"hydro-pump":26,"ice-beam":36,"memento":26,"mud-shot":26,"muddy-water":26,"protect":26,"rain-da\
nce":26,"rest":26,"sandstorm":26,"substitute":26,"surf":36,"swift":26,"take-down":36,"whirlpool":26,\
"hyper-beam":44,"pain-split":20,"giga-impact":26,"triple-dive":30},"948":{"absorb":4,"bullet-seed":2\
0,"confuse-ray":20,"dazzling-gleam":26,"earth-power":48,"endure":20,"energy-ball":36,"flash-cannon":\
26,"giga-drain":44,"grassy-terrain":20,"growth":40,"hex":28,"knock-off":20,"leaf-storm":20,"leech-se\
ed":20,"light-screen":20,"lunge":26,"magical-leaf":20,"mega-drain":16,"mirror-coat":20,"mud-shot":24\
,"mud-slap":1,"pain-split":20,"poison-powder":8,"power-whip":52,"protect":20,"rain-dance":20,"rapid-\
spin":20,"reflect":20,"rest":20,"scary-face":20,"screech":20,"seed-bomb":32,"sleep-powder":36,"sludg\
e-bomb":36,"solar-beam":44,"spikes":20,"stun-spore":8,"substitute":20,"supersonic":12,"swift":18,"ta\
ckle":15,"taunt":20,"toxic":20,"trick-room":20,"wrap":1,"toxic-spikes":20,"venoshock":20},"949":{"mu\
d-slap":30,"wrap":30,"absorb":30,"poison-powder":30,"stun-spore":30,"supersonic":30,"tackle":30,"meg\
a-drain":30,"screech":30,"mud-shot":30,"hex":30,"seed-bomb":34,"sleep-powder":40,"growth":44,"giga-d\
rain":48,"earth-power":54,"power-whip":58,"bullet-seed":30,"confuse-ray":30,"dazzling-gleam":30,"end\
ure":30,"energy-ball":36,"flash-cannon":30,"grassy-terrain":30,"knock-off":30,"leaf-storm":30,"leech\
-seed":30,"light-screen":30,"lunge":30,"magical-leaf":30,"mirror-coat":30,"pain-split":30,"protect":\
30,"rain-dance":30,"rapid-spin":30,"reflect":30,"rest":30,"scary-face":30,"sludge-bomb":36,"solar-be\
am":44,"spikes":30,"substitute":30,"swift":30,"taunt":30,"toxic":30,"trick-room":30,"hyper-beam":44,\
"giga-impact":30,"reflect-type":30,"toxic-spikes":30,"venoshock":30},"985":{"disable":1,"pound":1,"s\
ing":1,"bite":21,"body-slam":28,"rest":35,"play-rough":42,"hyper-voice":49,"crunch":63,"wish":70,"gy\
ro-ball":77,"perish-song":84,"amnesia":20,"blizzard":44,"bulk-up":20,"calm-mind":20,"dazzling-gleam"\
:26,"dig":26,"double-edge":44,"endure":20,"facade":20,"fire-blast":44,"fire-fang":20,"fire-punch":26\
,"flamethrower":36,"focus-blast":44,"hyper-beam":44,"ice-beam":36,"ice-fang":20,"ice-punch":26,"ligh\
t-screen":20,"mist":20,"protect":20,"psybeam":18,"psychic":36,"psychic-terrain":20,"psyshock":26,"ra\
in-dance":20,"reflect":20,"roar":20,"rock-tomb":18,"sandstorm":20,"scary-face":20,"snowscape":20,"st\
ealth-rock":20,"substitute":20,"sunny-day":20,"take-down":36,"thunder":44,"thunder-fang":18,"thunder\
-punch":26,"thunder-wave":20,"thunderbolt":36,"trick-room":20,"water-pulse":18,"zen-headbutt":26,"gi\
ga-impact":20,"boomburst":91},"989":{"electric-terrain":1,"supersonic":1,"thunder-shock":1,"thunder-\
wave":1,"spark":7,"bulldoze":14,"charge-beam":21,"tri-attack":28,"screech":35,"discharge":56,"earth-\
power":63,"mirror-coat":70,"gravity":77,"zap-cannon":84,"body-slam":36,"charge":20,"earthquake":44,"\
electroweb":18,"endure":20,"facade":20,"flash-cannon":26,"hyper-beam":44,"iron-defense":20,"light-sc\
reen":20,"mud-shot":18,"power-gem":26,"protect":20,"reflect":20,"rest":20,"sandstorm":20,"spikes":20\
,"stealth-rock":20,"substitute":20,"sunny-day":20,"supercell-slam":44,"swift":18,"take-down":36,"thu\
nder":44,"thunderbolt":36,"volt-switch":26,"wild-charge":36,"giga-impact":20,"electro-ball":20,"scor\
ching-sands":20,"high-horsepower":20},"9133":{"last-resort":41},"9052":{"last-resort":20},"9143":{"l\
ast-resort":20,"giga-impact":35,"high-horsepower":37},"9009":{"giga-impact":36},"9012":{"giga-impact\
":20,"venoshock":20},"9006":{"giga-impact":36,"scorching-sands":36},"9094":{"giga-impact":20,"reflec\
t-type":20,"toxic-spikes":20,"venoshock":20},"9099":{"giga-impact":28,"high-horsepower":28},"9131":{\
"giga-impact":20},"9068":{"giga-impact":20,"high-horsepower":20},"9003":{"giga-impact":32,"venoshock\
":32},"9025":{"electro-ball":20}}`)
  },
  E = [];

function D(e) {
  let t = String(e);
  return Object.hasOwn(T.evoluciona, t) ? T.evoluciona[t] ?? E : E
}

function O(e, t) {
  let i = window.__PR_NIVELMIN || T.nivelMin,
    n = String(e),
    r = Object.hasOwn(i, n) ? i[n] : void 0;
  return r && Object.hasOwn(r, t) ? r[t] : r && Object.keys(r).length ? 1 / 0 : void 0
}
var k = 151,
  A = null;

function j(e) {
  if (!A) {
    A = new Map;
    for (let e = 1; e <= k; e++)
      for (let t of D(e)) A.set(t.a, {
        de: e,
        evolucion: t
      })
  }
  return A.get(e)
}
var M = `modulepreload`,
  N = function(e) {
    return `/` + e
  },
  P = {},
  F = function(e) {
    return e.pathname.endsWith(`.css`)
  },
  I = function(e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return
    }
    let i = r.then(() => {
      e[t] = void 0
    }, n => {
      throw e[t] = void 0, n
    });
    return e[t] = i, i
  },
  L = function(e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e, i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);

      function o(e) {
        return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
          status: `fulfilled`,
          value: e
        }), e => ({
          status: `rejected`,
          reason: e
        }))))
      }

      function s(e) {
        return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url)
      }
      r = o(t.map(t => {
        t = N(t, n);
        let r = s(t),
          i = F(r);
        return I(P, r.href, () => {
          if (e === void 0) {
            e = {
              all: new Set,
              styles: new Set
            };
            let t = document.getElementsByTagName(`link`);
            for (let n = t.length - 1; n >= 0; n--) {
              let r = t[n];
              e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href)
            }
          }
          if ((i ? e.styles : e.all).has(r.href)) return;
          let t = document.createElement(`link`);
          if (t.rel = i ? `stylesheet` : M, i || (t.as = `script`), t.crossOrigin = ``, t.href = r.href, a && t.setAttribute(`nonce`, a), document.head.appendChild(t), i) return new Promise((e, n) => {
            t.addEventListener(`load`, e), t.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${r}`)))
          })
        })
      }).filter(e => e !== void 0))
    }

    function i(e) {
      let t = new Event(`vite:preloadError`, {
        cancelable: !0
      });
      if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e
    }
    return r.then(t => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i)
    })
  },
  R = 1,
  z = 2,
  ne = 3,
  B = 4,
  V = 5,
  H = 6,
  U = 7,
  W = {
    zidra: 60,
    ziuela: 60,
    lichi: 80,
    aranja: 50,
    gonlan: 70,
    aslac: 70,
    resiste: 50,
    mineral: 200,
    cinta: 250,
    restos: 300,
    casco: 300,
    tipo: 250,
    banda: 350,
    experto: 350,
    vidasfera: 450,
    jaboca: 70,
    rocaRey: 300,
    periscopio: 300,
    lupa: 300,
    cascabel: 350,
    seguro: 250,
    botas: 200,
    eleccion: 450,
    exclusivo: 500,
    piedra: 400,
    // Z crystals: type 150, exclusive 200; stock 1; after the League. Exhaust in battle, return after.
    cristalTipo: 150,
    cristalEx: 200,
    hierba: 60,
    semilla: 50,
    gema: 80
  },
  G = (e, t, n, r) => ({
    id: e,
    nombre: t,
    clase: `baya`,
    efecto: n,
    precio: r,
    desde: 0,
    max: 99
  }),
  // Herb / seed / gem (shop tab CONSUMIBLES). Herbs from badge 2, seeds from 4, gems from 6.
  // Herbs and seeds are cultivable.
  prConsumible = (e, t, efecto, precio, desde, cultivable = !1) => ({
    id: e,
    nombre: t,
    clase: `consumible`,
    efecto,
    precio,
    desde,
    max: 99,
    ...cultivable ? {
      cultivable: !0
    } : {}
  }),
  // Z crystal (shop tab CRISTALES). `desde: 13` = after League. One of each; exhausts in battle, not destroyed.
  prCristalTipo = (e, t, tipo, zEs, zEn) => ({
    id: e,
    nombre: t,
    clase: `cristal`,
    efecto: {
      k: `zTipo`,
      tipo,
      zEs,
      zEn
    },
    precio: W.cristalTipo,
    desde: 13,
    max: 1,
    exclusivo: !0
  }),
  prCristalEx = (e, t, efecto) => ({
    id: e,
    nombre: t,
    clase: `cristal`,
    efecto: {
      k: `zExclusivo`,
      ...efecto
    },
    precio: W.cristalEx,
    desde: 13,
    max: 1,
    exclusivo: !0
  }),
  // Policies share the ÚNICOS tab and the consumable slot. Price 250, cap 20,
  // equipable price step. desde 5 = Soul Badge. Boots are 200, same badge.
  prSeguro = (e, t, k) => ({
    id: e,
    nombre: t,
    clase: `cristal`,
    efecto: {
      k
    },
    precio: W.seguro,
    desde: V
  }),
  K = (e, t, n, r, i) => ({
    id: e,
    nombre: t,
    clase: `equipable`,
    efecto: n,
    precio: r,
    desde: i
  }),
  q = (e, t, n, r) => ({
    id: e,
    nombre: t,
    clase: `evolucion`,
    efecto: n,
    precio: W.piedra,
    desde: r
  }),
  J = [
    [`fire`, `Baya Caoca`],
    [`water`, `Baya Pasio`],
    [`electric`, `Baya Gualot`],
    [`grass`, `Baya Tamar`],
    [`ice`, `Baya Rimoya`],
    [`fighting`, `Baya Pomaro`],
    [`poison`, `Baya Kebia`],
    [`ground`, `Baya Acardo`],
    [`flying`, `Baya Kouba`],
    [`psychic`, `Baya Payapa`],
    [`bug`, `Baya Yecana`],
    [`rock`, `Baya Alcho`],
    [`ghost`, `Baya Drasi`],
    [`dragon`, `Baya Anjiro`],
    [`dark`, `Baya Dillo`],
    [`steel`, `Baya Baribá`],
    [`fairy`, `Baya Hibis`]
  ],
  Y = [
    [`normal`, `Pañuelo Seda`],
    [`fire`, `Carbón`],
    [`water`, `Agua Mística`],
    [`electric`, `Imán`],
    [`grass`, `Semilla Milagro`],
    [`ice`, `Antiderretir`],
    [`fighting`, `Cinturón Negro`],
    [`poison`, `Flecha Venenosa`],
    [`ground`, `Arena Fina`],
    [`flying`, `Pico Afilado`],
    [`psychic`, `Cuchara Torcida`],
    [`bug`, `Polvo Plata`],
    [`rock`, `Piedra Dura`],
    [`ghost`, `Hechizo`],
    [`dragon`, `Colmillo Dragón`],
    [`dark`, `Gafas de Sol`],
    [`steel`, `Revestimiento Metálico`],
    [`fairy`, `Pluma Feérica`]
  ],
  X = 4,
  Z = 50,
  Q = [G(1, `Baya Zidra`, {
    k: `zidra`
  }, W.zidra), G(2, `Baya Ziuela`, {
    k: `ziuela`
  }, W.ziuela), G(3, `Baya Lichi`, {
    k: `lichi`
  }, W.lichi), G(21, `Baya Aranja`, {
    k: `aranja`
  }, W.aranja), G(22, `Baya Gonlan`, {
    k: `gonlan`
  }, W.gonlan), G(23, `Baya Aslac`, {
    k: `aslac`
  }, W.aslac), G(25, `Baya Jaboca`, {
    k: `jaboca`
  }, W.jaboca), G(26, `Baya Rowap`, {
    k: `rowap`
  }, W.jaboca), G(24, `Baya Chilan`, {
    k: `resiste`,
    tipo: `normal`
  }, W.resiste), ...J.map(([e, t], n) => G(X + n, t, {
    k: `resiste`,
    tipo: e
  }, W.resiste)), K(40, `Mineral Evolutivo`, {
    k: `mineral`
  }, W.mineral, R), K(41, `Cinta Fuerte`, {
    k: `cintaFuerte`
  }, W.cinta, z), K(42, `Gafas Especiales`, {
    k: `gafas`
  }, W.cinta, z), K(43, `Restos`, {
    k: `restos`
  }, W.restos, z), K(44, `Casco Dentado`, {
    k: `casco`
  }, W.casco, ne), K(45, `Banda Focus`, {
    k: `banda`
  }, W.banda, V), K(46, `Cinta Experto`, {
    k: `experto`
  }, W.experto, H), K(47, `Vidasfera`, {
    k: `vidasfera`
  }, W.vidasfera, U), K(48, `Roca del Rey`, {
    k: `rocaRey`
  }, W.rocaRey, ne), K(49, `Periscopio`, {
    k: `periscopio`
  }, W.periscopio, ne), K(69, `Lupa`, {
    k: `lupa`
  }, W.lupa, ne), K(68, `Cascabel Concha`, {
    k: `cascabel`
  }, W.cascabel, V), K(70, `Botas Gruesas`, {
    k: `botas`
  }, W.botas, V), K(71, `Pañuelo Elección`, {
    k: `panuelo`
  }, W.eleccion, U), K(72, `Cinta Elección`, {
    k: `cintaEleccion`
  }, W.eleccion, U), K(73, `Gafas Elección`, {
    k: `gafasEleccion`
  }, W.eleccion, U), ...Y.map(([e, t], n) => K(Z + n, t, {
    k: `tipo`,
    tipo: e
  }, W.tipo, B)), q(80, `Piedra Fuego`, {
    k: `piedra`,
    piedra: `fuego`
  }, B), q(81, `Piedra Agua`, {
    k: `piedra`,
    piedra: `agua`
  }, B), q(82, `Piedra Trueno`, {
    k: `piedra`,
    piedra: `trueno`
  }, B), q(83, `Piedra Hoja`, {
    k: `piedra`,
    piedra: `hoja`
  }, B), q(84, `Piedra Lunar`, {
    k: `piedra`,
    piedra: `luna`
  }, z), q(86, `Piedra Solar`, {
    k: `piedra`,
    piedra: `sol`
  }, B), q(87, `Piedra Alba`, {
    k: `piedra`,
    piedra: `alba`
  }, B), q(88, `Piedra Hielo`, {
    k: `piedra`,
    piedra: `hielo`
  }, B), q(85, `Cable Link`, {
    k: `cable`
  }, B), q(89, `Roca del Rey`, {
    k: `piedra`,
    piedra: `rey`
  }, B), q(90, `Revestimiento Metálico`, {
    k: `piedra`,
    piedra: `metal`
  }, B), q(91, `Escama Dragón`, {
    k: `piedra`,
    piedra: `escama`
  }, B), q(92, `Mejora`, {
    k: `piedra`,
    piedra: `mejora`
  }, B), q(93, `Cascabel Alivio`, {
    k: `piedra`,
    piedra: `cascabel`
  }, B), q(94, `Protector`, {
    k: `piedra`,
    piedra: `protector`
  }, B), q(95, `Electrizador`, {
    k: `piedra`,
    piedra: `electrizador`
  }, B), q(96, `Magmatizador`, {
    k: `piedra`,
    piedra: `magmatizador`
  }, B), q(97, `Disco Extraño`, {
    k: `piedra`,
    piedra: `disco`
  }, B), q(98, `Mineral Negro`, {
    k: `piedra`,
    piedra: `negro`
  }, B), {
    id: 99,
    nombre: `Poción`,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 25
    },
    precio: 25,
    desde: 0
  }, {
    id: 100,
    nombre: `Superpoción`,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 50
    },
    precio: 50,
    desde: 0
  }, {
    id: 101,
    nombre: `Hiperpoción`,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 75
    },
    precio: 75,
    desde: 0
  }, {
    id: 102,
    nombre: `Poción Máxima`,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 100
    },
    precio: 100,
    desde: 0
  }, {
    ...K(118, `Hueso Grueso`, {
      k: `hueso`,
      especies: [104, 105, 1105]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(119, `Bola Luminosa`, {
      k: `bolaLuminosa`,
      especies: [25]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(120, `Puerro`, {
      k: `puerro`,
      especies: [83, 2083, 865]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(121, `Puño Suerte`, {
      k: `punoSuerte`,
      especies: [113]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(122, `Polvo Veloz`, {
      k: `polvoVeloz`,
      especies: [132]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(123, `Polvo Metálico`, {
      k: `polvoMetal`,
      especies: [132]
    }, W.exclusivo, B),
    max: 1
  }, {
    id: 103,
    nombre: `Venusaurita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 3,
      mega: `venusaur-mega`,
      nombreMega: `Mega-Venusaur`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 104,
    nombre: `Charizardita X`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 6,
      mega: `charizard-mega-x`,
      nombreMega: `Mega-Charizard X`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 105,
    nombre: `Charizardita Y`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 6,
      mega: `charizard-mega-y`,
      nombreMega: `Mega-Charizard Y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 106,
    nombre: `Blastoisita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 9,
      mega: `blastoise-mega`,
      nombreMega: `Mega-Blastoise`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 107,
    nombre: `Beedrillita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 15,
      mega: `beedrill-mega`,
      nombreMega: `Mega-Beedrill`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 108,
    nombre: `Pidgeotita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 18,
      mega: `pidgeot-mega`,
      nombreMega: `Mega-Pidgeot`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 109,
    nombre: `Alakazamita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 65,
      mega: `alakazam-mega`,
      nombreMega: `Mega-Alakazam`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 110,
    nombre: `Slowbronita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 80,
      mega: `slowbro-mega`,
      nombreMega: `Mega-Slowbro`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 111,
    nombre: `Gengarita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 94,
      mega: `gengar-mega`,
      nombreMega: `Mega-Gengar`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 112,
    nombre: `Kangaskhanita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 115,
      mega: `kangaskhan-mega`,
      nombreMega: `Mega-Kangaskhan`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 113,
    nombre: `Pinsirita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 127,
      mega: `pinsir-mega`,
      nombreMega: `Mega-Pinsir`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 114,
    nombre: `Gyaradosita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 130,
      mega: `gyarados-mega`,
      nombreMega: `Mega-Gyarados`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 115,
    nombre: `Aerodactylita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 142,
      mega: `aerodactyl-mega`,
      nombreMega: `Mega-Aerodactyl`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 116,
    nombre: `Mewtwoita X`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 150,
      mega: `mewtwo-mega-x`,
      nombreMega: `Mega-Mewtwo X`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 117,
    nombre: `Mewtwoita Y`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 150,
      mega: `mewtwo-mega-y`,
      nombreMega: `Mega-Mewtwo Y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 126,
    nombre: `Steelixita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 208,
      mega: `steelix-mega`,
      nombreMega: `Mega-Steelix`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 127,
    nombre: `Scizorita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 212,
      mega: `scizor-mega`,
      nombreMega: `Mega-Scizor`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 128,
    nombre: `Raichunita X`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 26,
      mega: `raichu-mega-x`,
      nombreMega: `Mega-Raichu X`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 129,
    nombre: `Raichunita Y`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 26,
      mega: `raichu-mega-y`,
      nombreMega: `Mega-Raichu Y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 130,
    nombre: `Clefablita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 36,
      mega: `clefable-mega`,
      nombreMega: `Mega-Clefable`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 131,
    nombre: `Victreebelita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 71,
      mega: `victreebel-mega`,
      nombreMega: `Mega-Victreebel`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 132,
    nombre: `Starmita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 121,
      mega: `starmie-mega`,
      nombreMega: `Mega-Starmie`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 133,
    nombre: `Dragonitita`,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 149,
      mega: `dragonite-mega`,
      nombreMega: `Mega-Dragonite`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 134,
    nombre: `Banda Dinamax`,
    clase: `equipable`,
    efecto: {
      k: `dinamax`
    },
    precio: 2000,
    desde: 13,
    max: 1
  }, {
    id: 135,
    nombre: `Teralito Astral`,
    clase: `equipable`,
    efecto: {
      k: `teraNatural`
    },
    precio: 2000,
    desde: 13,
    max: 1
  }, {
    id: 136,
    nombre: `Orbe Terastal`,
    clase: `equipable`,
    efecto: {
      k: `teraAstral`
    },
    precio: 2000,
    desde: 13,
    max: 1
  },
  // Consumibles 161–186: herbs/seeds (big) + type gems (compact). Icons: 161…186.png
  prConsumible(161, `Hierba Mental`, {
    k: `hierbaMental`
  }, W.hierba, 2, !0), prConsumible(162, `Hierba Blanca`, {
    k: `hierbaBlanca`
  }, W.hierba, 2, !0), prConsumible(163, `Hierba Poder`, {
    k: `hierbaPoder`
  }, W.hierba, 2, !0), prConsumible(164, `Hierba Espejo`, {
    k: `hierbaEspejo`
  }, W.hierba, 2, !0), prConsumible(165, `Semilla Electro`, {
    k: `semillaElectro`
  }, W.semilla, 4, !0), prConsumible(166, `Semilla Hierba`, {
    k: `semillaHierba`
  }, W.semilla, 4, !0), prConsumible(167, `Semilla Niebla`, {
    k: `semillaNiebla`
  }, W.semilla, 4, !0), prConsumible(168, `Semilla Psique`, {
    k: `semillaPsique`
  }, W.semilla, 4, !0), ...[[`normal`, `Gema Normal`], [`fire`, `Gema Fuego`], [`water`, `Gema Agua`], [`electric`, `Gema Eléctrica`], [`grass`, `Gema Planta`], [`ice`, `Gema Hielo`], [`fighting`, `Gema Lucha`], [`poison`, `Gema Veneno`], [`ground`, `Gema Tierra`], [`flying`, `Gema Voladora`], [`psychic`, `Gema Psíquica`], [`bug`, `Gema Bicho`], [`rock`, `Gema Roca`], [`ghost`, `Gema Fantasma`], [`dragon`, `Gema Dragón`], [`dark`, `Gema Siniestra`], [`steel`, `Gema Acero`], [`fairy`, `Gema Hada`]].map(([tipo, nom], i) => prConsumible(169 + i, nom, {
    k: `gema`,
    tipo
  }, W.gema, 6)),
  // Z crystals 137–160 (do not reuse lower ids). Icons: src/items/137.png…160.png
  prCristalTipo(137, `Normastal Z`, `normal`, `Carrera arrolladora`, `Breakneck Blitz`),
  prCristalTipo(138, `Pirostal Z`, `fire`, `Hecatombe pírica`, `Inferno Overdrive`),
  prCristalTipo(139, `Hidrostal Z`, `water`, `Hidrovórtice abisal`, `Hydro Vortex`),
  prCristalTipo(140, `Fitostal Z`, `grass`, `Megatón floral`, `Bloom Doom`),
  prCristalTipo(141, `Electrostal Z`, `electric`, `Gigavoltio destructor`, `Gigavolt Havoc`),
  prCristalTipo(142, `Criostal Z`, `ice`, `Crioaliento despiadado`, `Subzero Slammer`),
  prCristalTipo(143, `Lizastal Z`, `fighting`, `Ráfaga demoledora`, `All-Out Pummeling`),
  prCristalTipo(144, `Toxistal Z`, `poison`, `Diluvio corrosivo`, `Acid Downpour`),
  prCristalTipo(145, `Geostal Z`, `ground`, `Barrena telúrica`, `Tectonic Rage`),
  prCristalTipo(146, `Aerostal Z`, `flying`, `Picado supersónico`, `Supersonic Skystrike`),
  prCristalTipo(147, `Psicostal Z`, `psychic`, `Disruptor psíquico`, `Shattered Psyche`),
  prCristalTipo(148, `Insectostal Z`, `bug`, `Guadaña sedosa`, `Savage Spin-Out`),
  prCristalTipo(149, `Litostal Z`, `rock`, `Aplastamiento gigalítico`, `Continental Crush`),
  prCristalTipo(150, `Espectrostal Z`, `ghost`, `Presa espectral`, `Never-Ending Nightmare`),
  prCristalTipo(151, `Dracostal Z`, `dragon`, `Dracoaliento devastador`, `Devastating Drake`),
  prCristalTipo(152, `Nictostal Z`, `dark`, `Agujero negro aniquilador`, `Black Hole Eclipse`),
  prCristalTipo(153, `Metalostal Z`, `steel`, `Hélice trepanadora`, `Corkscrew Crash`),
  prCristalTipo(154, `Feeristal Z`, `fairy`, `Arrumaco sideral`, `Twinkle Tackle`),
  prCristalEx(155, `Pikastal Z`, {
    especie: `pikachu`,
    dex: 25,
    move: `volt-tackle`,
    potencia: 210,
    quienEs: `Pikachu`,
    quienEn: `Pikachu`,
    ataqueEs: `Placaje Eléctrico`,
    ataqueEn: `Volt Tackle`,
    zEs: `Pikavoltio letal`,
    zEn: `Catastropika`
  }),
  prCristalEx(156, `Ash-Pikastal Z`, {
    especie: `pikachu`,
    dex: 25,
    move: `thunderbolt`,
    potencia: 195,
    quienEs: `Pikachu`,
    quienEn: `Pikachu`,
    ataqueEs: `Rayo`,
    ataqueEn: `Thunderbolt`,
    zEs: `Gigarrayo fulminante`,
    zEn: `10,000,000 Volt Thunderbolt`
  }),
  prCristalEx(157, `Alo-Raistal Z`, {
    especie: `raichu-alola`,
    dex: 1026,
    move: `thunderbolt`,
    potencia: 175,
    quienEs: `Raichu de Alola`,
    quienEn: `Alolan Raichu`,
    ataqueEs: `Rayo`,
    ataqueEn: `Thunderbolt`,
    zEs: `Surfeo galvánico`,
    zEn: `Stoked Sparksurfer`
  }),
  prCristalEx(158, `Mewstal Z`, {
    especie: `mew`,
    dex: 151,
    move: `psychic`,
    potencia: 185,
    quienEs: `Mew`,
    quienEn: `Mew`,
    ataqueEs: `Psíquico`,
    ataqueEn: `Psychic`,
    zEs: `Supernova original`,
    zEn: `Genesis Supernova`
  }),
  prCristalEx(159, `Eeveestal Z`, {
    especie: `eevee`,
    dex: 133,
    move: `last-resort`,
    boost: 2,
    quienEs: `Eevee`,
    quienEn: `Eevee`,
    ataqueEs: `Último Recurso`,
    ataqueEn: `Last Resort`,
    zEs: `Novena potencia`,
    zEn: `Extreme Evoboost`
  }),
  prCristalEx(160, `Snorlastal Z`, {
    especie: `snorlax`,
    dex: 143,
    move: `giga-impact`,
    potencia: 210,
    quienEs: `Snorlax`,
    quienEn: `Snorlax`,
    ataqueEs: `Gigaimpacto`,
    ataqueEn: `Giga Impact`,
    zEs: `Arrojo intempestivo`,
    zEn: `Pulverizing Pancake`
  }),
  // Policies 187–188. Icons: src/items/187.png (Weakness Policy), 188.png (Blunder Policy).
  prSeguro(187, `Seguro Debilidad`, `seguro`),
  prSeguro(188, `Seguro Fallo`, `seguroFallo`)],
  $ = new Map(Q.map(e => [e.id, e]));

function re(e) {
  return $.get(e)
}

function ie(e) {
  let t = e ? $.get(e) : void 0;
  // Berry slot: berries + consumables (herbs / seeds / gems) + Z crystals
  return t?.clase === `baya` || t?.clase === `consumible` || t?.clase === `cristal` ? t : void 0
}

function ae(e) {
  let t = e ? $.get(e) : void 0;
  return t?.clase === `equipable` ? t : void 0
}

function oe(e) {
  return Q.find(t => t.clase === `evolucion` && (t.efecto.k === `cable` ? e.intercambio === !0 : t.efecto.piedra === e.piedra))
}
var se = {
  porObjeto: 20
};
export {
  a as C, c as S, _, oe as a, o as b, j as c, te as d, b as f, ee as g, C as h, ae as i, D as l, w as m, se as n, re as o, y as p, ie as r, L as s, Q as t, O as u, g as v, i as w, s as x, u as y,
  tieneFamiliaCd
};
