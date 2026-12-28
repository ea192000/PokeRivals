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
    persian: [`pay-day`, `slash`, `u-turn`, `hyper-beam`],
    tauros: [`double-edge`, `earthquake`, `hyper-beam`, `thrash`],
    snorlax: [`body-slam`, `earthquake`, `hyper-beam`, `rest`],
    dodrio: [`drill-peck`, `tri-attack`, `hyper-beam`, `fly`],
    chansey: [`egg-bomb`, `soft-boiled`, `double-slap`, `tri-attack`],
    butterfree: [`psychic`, `air-slash`, `sleep-powder`, `quiver-dance`],
    articuno: [`blizzard`, `ice-beam`, `fly`, `mist`],
    starmie: [`surf`, `psychic`, `thunderbolt`, `recover`],
    porygon: [`tri-attack`, `thunderbolt`, `sharpen`, `recover`],
    pidgeot: [`fly`, `air-slash`, `sky-attack`, `roost`],
    zapdos: [`thunderbolt`, `drill-peck`, `thunder`, `roost`],
    vaporeon: [`surf`, `acid-armor`, `ice-beam`, `protect`],
    gengar: [`shadow-ball`, `phantom-force`, `sludge-bomb`, `shadow-claw`],
    victreebel: [`power-whip`, `leaf-blade`, `sludge-bomb`, `sucker-punch`],
    lickitung: [`lick`, `body-slam`, `supersonic`, `hyper-beam`],
    scyther: [`x-scissor`, `aerial-ace`, `brutal-swing`, `swords-dance`],
    kabutops: [`waterfall`, `rock-slide`, `slash`, `swords-dance`],
    farfetchd: [`air-slash`, `fly`, `leaf-blade`, `swords-dance`],
    machamp: [`close-combat`, `double-edge`, `scary-face`, `stone-edge`],
    hitmonlee: [`high-jump-kick`, `rolling-kick`, `blaze-kick`, `earthquake`],
    alakazam: [`psychic`, `shadow-ball`, `focus-blast`, `calm-mind`],
    abra: [`confusion`, `teleport`, `shadow-ball`, `signal-beam`],
    kadabra: [`kinesis`, `psychic`, `psybeam`, `recover`],
    clefable: [`moonblast`, `dazzling-gleam`, `meteor-mash`, `calm-mind`],
    rapidash: [`flare-blitz`, `flamethrower`, `iron-tail`, `flame-charge`],
    jolteon: [`thunderbolt`, `thunder`, `electro-ball`, `agility`],
    venusaur: [`leaf-storm`, `frenzy-plant`, `sleep-powder`, `leech-seed`],
    exeggutor: [`psychic`, `egg-bomb`, `sleep-powder`, `leaf-storm`],
    weezing: [`sludge-bomb`, `smokescreen`, `explosion`, `haze`],
    tentacruel: [`scald`, `barrier`, `sludge-bomb`, `toxic-spikes`],
    muk: [`sludge-bomb`, `poison-jab`, `acid-armor`, `toxic`],
    arbok: [`poison-jab`, `sludge-bomb`, `glare`, `crunch`],
    electrode: [`thunderbolt`, `discharge`, `thunder-wave`, `explosion`],
    magneton: [`thunderbolt`, `thunder-wave`, `flash-cannon`, `gyro-ball`],
    ninetales: [`flamethrower`, `fire-blast`, `will-o-wisp`, `flame-charge`],
    haunter: [`shadow-ball`, `sludge-bomb`, `will-o-wisp`, `hypnosis`],
    primeape: [`brick-break`, `thrash`, `earthquake`, `taunt`],
    onix: [`earthquake`, `rock-slide`, `rock-throw`, `rock-polish`],
    rhydon: [`earthquake`, `rock-slide`, `supercell-slam`, `dig`],
    voltorb: [`electro-ball`, `sonic-boom`, `thunder-wave`, `self-destruct`],
    "voltorb-hisui": [`energy-ball`, `volt-switch`, `stun-spore`, `self-destruct`],
    cubone: [`bone-club`, `bonemerang`, `dig`, `headbutt`],
    marowak: [`bonemerang`, `earthquake`, `dig`, `swords-dance`],
    "marowak-alola": [`shadow-bone`, `bonemerang`, `flare-blitz`, `swords-dance`],
    meowth: [`pay-day`, `thief`, `slash`, `play-rough`],
    "meowth-alola": [`pay-day`, `thief`, `night-slash`, `nasty-plot`],
    "persian-alola": [`pay-day`, `dark-pulse`, `nasty-plot`, `taunt`],
    "meowth-galar": [`pay-day`, `iron-head`, `slash`, `night-slash`],
    magikarp: [`splash`, `tackle`, `flail`, `bounce`],
    geodude: [`rock-slide`, `dig`, `rollout`, `self-destruct`],
    graveler: [`stone-edge`, `dig`, `rock-polish`, `self-destruct`],
    golem: [`stone-edge`, `dig`, `rock-slide`, `explosion`],
    "geodude-alola": [`thunder-punch`, `rock-slide`, `rock-polish`, `self-destruct`],
    "graveler-alola": [`thunder-punch`, `wild-charge`, `rock-blast`, `self-destruct`],
    "golem-alola": [`thunder-punch`, `supercell-slam`, `rock-polish`, `explosion`],
    koffing: [`sludge-bomb`, `smokescreen`, `self-destruct`, `toxic`],
    "weezing-galar": [`misty-explosion`, `toxic`, `flamethrower`, `smokescreen`],
    jynx: [`lovely-kiss`, `ice-beam`, `psychic`, `dream-eater`],
    smoochum: [`lovely-kiss`, `powder-snow`, `psychic`, `ice-punch`],
    ekans: [`poison-jab`, `glare`, `acid`, `bite`],
    pikachu: [`volt-tackle`, `quick-attack`, `thunder-wave`, `surf`],
    raticate: [`hyper-fang`, `super-fang`, `quick-attack`, `swords-dance`],
    "raticate-alola": [`crunch`, `super-fang`, `quick-attack`, `sucker-punch`],
    kangaskhan: [`comet-punch`, `dizzy-punch`, `mega-kick`, `double-edge`],
    hitmontop: [`close-combat`, `high-jump-kick`, `bulk-up`, `rolling-kick`],
    exeggcute: [`energy-ball`, `barrage`, `sleep-powder`, `dream-eater`],
    "exeggutor-alola": [`wood-hammer`, `draco-meteor`, `egg-bomb`, `stun-spore`],
    blissey: [`egg-bomb`, `soft-boiled`, `sing`, `hyper-voice`],
    beedrill: [`twineedle`, `pin-missile`, `x-scissor`, `swords-dance`],
    cloyster: [`icicle-spear`, `spike-cannon`, `shell-smash`, `surf`],
    shellder: [`waterfall`, `icicle-spear`, `shell-smash`, `ice-shard`],
    omastar: [`scald`, `spike-cannon`, `rock-slide`, `ice-beam`],
    omanyte: [`scald`, `ancient-power`, `withdraw`, `ice-beam`],
    slowpoke: [`waterfall`, `slack-off`, `amnesia`, `flamethrower`],
    slowbro: [`psychic`, `dive`, `slack-off`, `flamethrower`],
    slowking: [`psychic`, `power-gem`, `slack-off`, `nasty-plot`],
    "slowpoke-galar": [`psychic`, `slack-off`, `yawn`, `zen-headbutt`],
    "slowbro-galar": [`sludge-bomb`, `surf`, `calm-mind`, `slack-off`],
    "slowking-galar": [`sludge-bomb`, `toxic-spikes`, `psychic`, `slack-off`],
    psyduck: [`scald`, `amnesia`, `disable`, `ice-beam`],
    golduck: [`surf`, `amnesia`, `rain-dance`, `ice-beam`],
    mankey: [`cross-chop`, `thrash`, `fury-swipes`, `ice-punch`],
    vileplume: [`petal-dance`, `sleep-powder`, `sludge-bomb`, `stun-spore`],
    bellossom: [`petal-dance`, `quiver-dance`, `sleep-powder`, `moonblast`],
    venomoth: [`sludge-bomb`, `psybeam`, `quiver-dance`, `leech-life`],
    kingdra: [`hydro-pump`, `outrage`, `dragon-dance`, `draco-meteor`],
    horsea: [`scald`, `smokescreen`, `dragon-breath`, `bubble-beam`],
    seadra: [`scald`, `dragon-pulse`, `rain-dance`, `ice-beam`],
    lapras: [`ice-beam`, `surf`, `sing`, `perish-song`],
    politoed: [`hydro-pump`, `perish-song`, `whirlpool`, `earth-power`],
    moltres: [`flamethrower`, `fly`, `hurricane`, `sky-attack`],
    "mr-mime": [`psychic`, `barrier`, `light-screen`, `reflect`],
    "mime-jr": [`confusion`, `barrier`, `light-screen`, `double-slap`],
    tentacool: [`sludge-bomb`, `dive`, `barrier`, `ice-beam`],
    scizor: [`x-scissor`, `bullet-punch`, `swords-dance`, `close-combat`],
    magnemite: [`spark`, `sonic-boom`, `thunder-wave`, `flash-cannon`],
    zubat: [`leech-life`, `wing-attack`, `supersonic`, `u-turn`],
    golbat: [`leech-life`, `brave-bird`, `crunch`, `u-turn`],
    paras: [`seed-bomb`, `leech-life`, `stun-spore`, `brick-break`],
    parasect: [`x-scissor`, `leech-life`, `swords-dance`, `brick-break`],
    drowzee: [`psybeam`, `headbutt`, `disable`, `hypnosis`],
    hypno: [`dream-eater`, `future-sight`, `psychic`, `hypnosis`],
    gastly: [`shadow-ball`, `destiny-bond`, `hypnosis`, `dream-eater`],
    rhyperior: [`stone-edge`, `rock-wrecker`, `rock-polish`, `rock-blast`],
    "sandslash-alola": [`ice-punch`, `icicle-spear`, `agility`, `rock-slide`],
    clefairy: [`moonblast`, `sing`, `thunder-wave`, `meteor-mash`],
    wigglytuff: [`tri-attack`, `sing`, `hyper-voice`, `alluring-voice`],
    caterpie: [`tackle`, `string-shot`, `bug-bite`, `electroweb`],
    metapod: [`tackle`, `iron-defense`, `harden`, `bug-bite`],
    weedle: [`poison-sting`, `string-shot`, `bug-bite`, `electroweb`],
    kakuna: [`poison-sting`, `string-shot`, `harden`, `bug-bite`],
    eevee: [`headbutt`, `quick-attack`, `work-up`, `last-resort`],
    munchlax: [`covet`, `rest`, `amnesia`, `last-resort`],
    mew: [`psychic`, `teleport`, `aura-sphere`, `calm-mind`],
    magmar: [`flamethrower`, `flare-blitz`, `will-o-wisp`, `thunder-punch`],
    "venusaur-mega": [`leaf-storm`, `frenzy-plant`, `sleep-powder`, `leech-seed`],
    "charizard-mega-x": [`flamethrower`, `fly`, `will-o-wisp`, `blast-burn`],
    "charizard-mega-y": [`flamethrower`, `fly`, `will-o-wisp`, `blast-burn`],
    "blastoise-mega": [`water-spout`, `surf`, `rain-dance`, `hydro-cannon`],
    "beedrill-mega": [`twineedle`, `pin-missile`, `x-scissor`, `swords-dance`],
    "pidgeot-mega": [`fly`, `air-slash`, `sky-attack`, `roost`],
    "alakazam-mega": [`psychic`, `shadow-ball`, `focus-blast`, `calm-mind`],
    "slowbro-mega": [`psychic`, `dive`, `slack-off`, `flamethrower`],
    "gengar-mega": [`shadow-ball`, `phantom-force`, `sludge-bomb`, `shadow-claw`],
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
    ivysaur: [`energy-ball`, `sludge-bomb`, `synthesis`, `magical-leaf`],
    charmander: [`flame-charge`, `dragon-breath`, `scary-face`, `crunch`],
    charmeleon: [`flare-blitz`, `dragon-dance`, `fire-blast`, `brick-break`],
    squirtle: [`aqua-jet`, `icy-wind`, `rapid-spin`, `waterfall`],
    wartortle: [`scald`, `ice-beam`, `aura-sphere`, `mirror-coat`],
    pidgey: [`gust`, `quick-attack`, `whirlwind`, `air-cutter`],
    pidgeotto: [`aerial-ace`, `steel-wing`, `u-turn`, `defog`],
    rattata: [`quick-attack`, `hyper-fang`, `final-gambit`, `bite`],
    spearow: [`quick-attack`, `aerial-ace`, `fury-attack`, `steel-wing`],
    fearow: [`drill-peck`, `sky-attack`, `agility`, `hyper-beam`],
    raichu: [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
    sandshrew: [`dig`, `bulldoze`, `poison-sting`, `rock-tomb`],
    sandslash: [`earthquake`, `swords-dance`, `slash`, `stone-edge`],
    "nidoran-f": [`poison-sting`, `poison-tail`, `crunch`, `double-kick`],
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
    dugtrio: [`fissure`, `earthquake`, `slash`, `tri-attack`],
    growlithe: [`roar`, `flame-charge`, `will-o-wisp`, `bite`],
    poliwag: [`mind-reader`, `icy-wind`, `muddy-water`, `hypnosis`],
    poliwhirl: [`waterfall`, `ice-punch`, `seismic-toss`, `body-slam`],
    machop: [`karate-chop`, `meditate`, `mach-punch`, `low-kick`],
    machoke: [`superpower`, `brick-break`, `earthquake`, `focus-punch`],
    bellsprout: [`acid`, `razor-leaf`, `stun-spore`, `pounce`],
    weepinbell: [`poison-jab`, `sleep-powder`, `knock-off`, `energy-ball`],
    ponyta: [`will-o-wisp`, `agility`, `bounce`, `double-edge`],
    doduo: [`pluck`, `quick-attack`, `agility`, `fury-attack`],
    seel: [`ice-shard`, `aqua-jet`, `headbutt`, `icy-wind`],
    dewgong: [`sheer-cold`, `ice-beam`, `aqua-tail`, `megahorn`],
    grimer: [`memento`, `lick`, `mega-drain`, `shadow-punch`],
    krabby: [`bubble`, `leer`, `metal-claw`, `mud-shot`],
    kingler: [`guillotine`, `crabhammer`, `x-scissor`, `brutal-swing`],
    rhyhorn: [`horn-drill`, `rock-throw`, `take-down`, `scary-face`],
    tangela: [`mega-drain`, `leech-seed`, `stun-spore`, `energy-ball`],
    goldeen: [`peck`, `supersonic`, `psybeam`, `quick-attack`],
    seaking: [`horn-drill`, `megahorn`, `waterfall`, `smart-strike`],
    staryu: [`swift`, `water-pulse`, `thunder-wave`, `psybeam`],
    electabuzz: [`thunder-punch`, `thunderbolt`, `light-screen`, `thunder-wave`],
    flareon: [`flare-blitz`, `superpower`, `quick-attack`, `will-o-wisp`],
    kabuto: [`aqua-jet`, `mega-drain`, `rock-throw`, `leech-life`],
    aerodactyl: [`stone-edge`, `sky-attack`, `rock-polish`, `earthquake`],
    dratini: [`thunder-wave`, `agility`, `dragon-pulse`, `aqua-jet`],
    dragonair: [`dragon-pulse`, `aqua-tail`, `dragon-dance`, `ice-beam`],
    crobat: [`cross-poison`, `air-slash`, `mean-look`, `taunt`],
    pichu: [`sweet-kiss`, `nasty-plot`, `thunder-wave`, `thunder-shock`],
    cleffa: [`sweet-kiss`, `disarming-voice`, `charm`, `soft-boiled`],
    igglybuff: [`covet`, `sing`, `charm`, `disarming-voice`],
    espeon: [`future-sight`, `morning-sun`, `psychic`, `dazzling-gleam`],
    umbreon: [`moonlight`, `mean-look`, `dark-pulse`, `taunt`],
    steelix: [`iron-head`, `earthquake`, `crunch`, `gyro-ball`],
    porygon2: [`ice-beam`, `discharge`, `psychic`, `thunder-wave`],
    tyrogue: [`mach-punch`, `counter`, `rapid-spin`, `vacuum-wave`],
    elekid: [`thunder-punch`, `quick-attack`, `thunder-wave`, `low-kick`],
    magby: [`ember`, `leer`, `fire-punch`, `mach-punch`],
    happiny: [`sweet-kiss`, `seismic-toss`, `charm`, `covet`],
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
    "mr-rime": [`ice-beam`, `psyshock`, `future-sight`, `dazzling-gleam`],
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
    "ponyta-galar": [`confusion`, `disarming-voice`, `psybeam`, `agility`],
    "rapidash-galar": [`healing-wish`, `megahorn`, `zen-headbutt`, `play-rough`],
    "farfetchd-galar": [`brick-break`, `brutal-swing`, `fury-cutter`, `counter`],
    "mr-mime-galar": [`icy-wind`, `psybeam`, `ice-shard`, `screech`],
    "articuno-galar": [`calm-mind`, `psychic`, `hurricane`, `future-sight`],
    "zapdos-galar": [`close-combat`, `brave-bird`, `blaze-kick`, `bulk-up`],
    "moltres-galar": [`nasty-plot`, `dark-pulse`, `hurricane`, `memento`],
    "growlithe-hisui": [`flame-charge`, `rock-tomb`, `roar`, `crunch`],
    "arcanine-hisui": [`flare-blitz`, `stone-edge`, `extreme-speed`, `power-gem`],
    "electrode-hisui": [`leaf-storm`, `thunder`, `explosion`, `giga-drain`],
    "tauros-paldea-combat": [`raging-bull`, `close-combat`, `bulk-up`, `iron-head`],
    "tauros-paldea-blaze": [`raging-bull`, `flare-blitz`, `will-o-wisp`, `close-combat`],
    "tauros-paldea-aqua": [`raging-bull`, `liquidation`, `aqua-jet`, `close-combat`],
    wiglett: [`mud-shot`, `aqua-jet`, `dig`, `sucker-punch`],
    wugtrio: [`liquidation`, `aqua-jet`, `triple-dive`, `sucker-punch`],
    toedscool: [`mega-drain`, `mud-shot`, `sleep-powder`, `stun-spore`],
    toedscruel: [`giga-drain`, `earth-power`, `sleep-powder`, `leaf-storm`],
    "scream-tail": [`boomburst`, `play-rough`, `wish`, `crunch`],
    "sandy-shocks": [`electro-ball`, `earth-power`, `scorching-sands`, `discharge`],
    "raichu-mega-x": [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
    "steelix-mega": [`iron-head`, `earthquake`, `crunch`, `gyro-ball`],
    "raichu-mega-y": [`thunder-punch`, `wild-charge`, `mega-kick`, `thunderbolt`],
  };

function c(e, t) {
  return t.map(t => {
    let n = e[t],
      r = o[t];
    if (!n) throw Error(window.PR_CONSOLA.texto(`manifestSinFichaMovimiento`, [t]));
    if (!r) throw Error(window.PR_CONSOLA.texto(`sinReglasArena`, [t]));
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

// Choice Band / Specs that still work for this move: none under Magic Room, and not the ones lost in the fight
function eleccionActiva(e) {
  return typeof window < `u` && window.__PR_CLIMA?.ignoraObjetos?.() ? 0 : (e.__eleccionObjetos || 0) - (e.__eleccionPerdida || 0)
}

function y(e) {
  let t = Math.floor(e.cargas ?? 1);
  // Only the charges Choice managed to add (__cargaEleccion > 0) go away
  if (e.__cargaEleccion > 0) t = Math.max(1, Math.min(t, e.__eleccionBaseCargas + eleccionActiva(e)));
  return !(t > 1) || !(e.recargaS !== void 0 && e.recargaS > 0) ? 1 : Math.min(3, t)
}

// Effective CD: under Magic Room, Choice Band/Specs do not shorten the wait
function cooldownEleccion(e) {
  if (e && e.__eleccionCorta && e.__eleccionBaseCooldown != null && eleccionActiva(e) < 1) return e.__eleccionBaseCooldown;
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
    nivelMin: JSON.parse(`{"1":{"growl":1,"tackle":1,"vine-whip":3,"growth":6,"leech-seed":7,"razor-leaf":12,"poison-powder":1\
3,"sleep-powder":13,"bind":15,"string-shot":15,"seed-bomb":18,"sludge":18,"bullet-seed":20,"defense-\
curl":20,"flash":20,"fury-cutter":20,"mega-drain":20,"mud-slap":20,"rage":20,"rock-smash":20,"bide":\
25,"charm":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"rest":25,"venoshock":25,"giga-d\
rain":26,"headbutt":26,"synthesis":27,"magical-leaf":30,"protect":30,"strength":30,"take-down":30,"a\
mnesia":35,"grassy-terrain":35,"light-screen":35,"reflect":35,"work-up":35,"body-slam":36,"energy-ba\
ll":36,"sludge-bomb":36,"double-edge":38,"power-whip":38,"solar-beam":38,"double-team":40,"endure":4\
0,"substitute":40,"toxic":40,"outrage":44,"leaf-storm":45,"petal-dance":45,"sunny-day":50,"swords-da\
nce":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"2":{"growl":1,"tackle":1,"vine-whip":3,"growth":6,"leech-seed":7,"razor-leaf":12,"poison-p\
owder":13,"sleep-powder":13,"bind":15,"string-shot":15,"seed-bomb":18,"sludge":18,"bullet-seed":20,"\
defense-curl":20,"flash":20,"fury-cutter":20,"mega-drain":20,"mud-slap":20,"rage":20,"roar":20,"rock\
-smash":20,"bide":25,"charm":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"rest":25,"ven\
oshock":25,"giga-drain":26,"headbutt":26,"synthesis":27,"magical-leaf":30,"protect":30,"strength":30\
,"take-down":30,"amnesia":35,"grassy-terrain":35,"light-screen":35,"reflect":35,"work-up":35,"body-s\
lam":36,"energy-ball":36,"sludge-bomb":36,"double-edge":38,"power-whip":38,"solar-beam":38,"double-t\
eam":40,"endure":40,"substitute":40,"toxic":40,"outrage":44,"leaf-storm":45,"petal-dance":45,"sunny-\
day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"3":{"growl":1,"tackle":1,"vine-whip":3,"growth":6,"leech-seed":7,"razor-\
leaf":12,"poison-powder":13,"sleep-powder":13,"bind":15,"string-shot":15,"seed-bomb":18,"sludge":18,\
"bullet-seed":20,"defense-curl":20,"flash":20,"fury-cutter":20,"mega-drain":20,"mud-slap":20,"rage":\
20,"roar":20,"rock-smash":20,"bide":25,"charm":25,"cut":25,"facade":25,"hidden-power":25,"knock-off"\
:25,"rest":25,"venoshock":25,"giga-drain":26,"headbutt":26,"synthesis":27,"magical-leaf":30,"protect\
":30,"strength":30,"take-down":30,"bulldoze":32,"frenzy-plant":32,"giga-impact":32,"mean-look":32,"p\
oison-jab":32,"scary-face":32,"amnesia":35,"grassy-terrain":35,"light-screen":35,"reflect":35,"work-\
up":35,"body-slam":36,"earth-power":36,"energy-ball":36,"sludge-bomb":36,"double-edge":38,"power-whi\
p":38,"solar-beam":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"earthquake":44,"hyper\
-beam":44,"outrage":44,"leaf-storm":45,"petal-dance":45,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"4":{"bell\
y-drum":1,"growl":1,"scratch":1,"tackle":1,"ember":4,"smokescreen":8,"air-cutter":10,"dragon-breath"\
:12,"metal-claw":13,"leer":15,"dragon-rage":16,"fire-fang":17,"aerial-ace":18,"ancient-power":18,"bi\
te":18,"dragon-tail":18,"fury-swipes":18,"incinerate":18,"rock-tomb":18,"swift":18,"wing-attack":18,\
"rage":19,"scary-face":19,"defense-curl":20,"fury-cutter":20,"mud-slap":20,"roar":20,"rock-smash":20\
,"slash":20,"bide":25,"cut":25,"facade":25,"flame-charge":25,"hidden-power":25,"rest":25,"shadow-cla\
w":25,"brick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headbutt":26,"rock-slide":26,"thunder-p\
unch":26,"fire-spin":27,"flame-burst":28,"dragon-claw":30,"flamethrower":30,"mega-punch":30,"protect\
":30,"seismic-toss":30,"strength":30,"counter":35,"dragon-dance":35,"dynamic-punch":35,"reflect":35,\
"work-up":35,"body-slam":36,"dragon-pulse":36,"heat-wave":36,"take-down":36,"double-team":40,"endure\
":40,"flare-blitz":40,"substitute":40,"toxic":40,"will-o-wisp":40,"double-edge":44,"fire-blast":44,"\
focus-blast":44,"iron-tail":44,"outrage":44,"focus-punch":45,"mega-kick":45,"overheat":45,"sunny-day\
":50,"swords-dance":50,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"5":{"belly-drum":1,"growl":1,"scratch":1,"tackle":1,"ember":4,"smokescreen"\
:8,"air-cutter":10,"dragon-breath":12,"metal-claw":13,"leer":15,"dragon-rage":16,"fire-fang":17,"aer\
ial-ace":18,"ancient-power":18,"bite":18,"dragon-tail":18,"fury-swipes":18,"incinerate":18,"rock-tom\
b":18,"swift":18,"wing-attack":18,"rage":19,"scary-face":19,"defense-curl":20,"fury-cutter":20,"mud-\
slap":20,"roar":20,"rock-smash":20,"slash":20,"bide":25,"cut":25,"facade":25,"flame-charge":25,"hidd\
en-power":25,"rest":25,"shadow-claw":25,"brick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headb\
utt":26,"rock-slide":26,"thunder-punch":26,"fire-spin":27,"flame-burst":28,"dragon-claw":30,"flameth\
rower":30,"mega-punch":30,"protect":30,"seismic-toss":30,"strength":30,"counter":35,"dragon-dance":3\
5,"dynamic-punch":35,"reflect":35,"work-up":35,"body-slam":36,"dragon-pulse":36,"heat-wave":36,"take\
-down":36,"double-team":40,"endure":40,"flare-blitz":40,"substitute":40,"toxic":40,"will-o-wisp":40,\
"double-edge":44,"fire-blast":44,"focus-blast":44,"iron-tail":44,"outrage":44,"focus-punch":45,"mega\
-kick":45,"overheat":45,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"6":{"belly-drum":1,"growl":1,"scratch":1,\
"tackle":1,"ember":4,"smokescreen":8,"air-cutter":10,"dragon-breath":12,"metal-claw":13,"leer":15,"d\
ragon-rage":16,"fire-fang":17,"aerial-ace":18,"ancient-power":18,"bite":18,"dragon-tail":18,"fury-sw\
ipes":18,"incinerate":18,"rock-tomb":18,"swift":18,"wing-attack":18,"rage":19,"scary-face":19,"defen\
se-curl":20,"fury-cutter":20,"mud-slap":20,"roar":20,"rock-smash":20,"slash":20,"bide":25,"cut":25,"\
facade":25,"flame-charge":25,"hidden-power":25,"rest":25,"shadow-claw":25,"brick-break":26,"crunch":\
26,"dig":26,"fire-punch":26,"headbutt":26,"rock-slide":26,"thunder-punch":26,"fire-spin":27,"flame-b\
urst":28,"dragon-claw":30,"flamethrower":30,"mega-punch":30,"protect":30,"seismic-toss":30,"strength\
":30,"counter":35,"dragon-dance":35,"dynamic-punch":35,"reflect":35,"work-up":35,"air-slash":36,"bla\
st-burn":36,"blaze-kick":36,"body-slam":36,"bulldoze":36,"dragon-pulse":36,"fly":36,"giga-impact":36\
,"heat-wave":36,"mystical-fire":36,"scale-shot":36,"scorching-sands":36,"steel-wing":36,"take-down":\
36,"twister":36,"defog":40,"double-team":40,"endure":40,"flare-blitz":40,"roost":40,"substitute":40,\
"toxic":40,"will-o-wisp":40,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"hurri\
cane":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"solar-beam":44,"focus-punch":45,"mega-kick":45\
,"overheat":45,"fissure":50,"sandstorm":50,"sunny-day":50,"swords-dance":50,"brutal-swing":36,"attract":20,"captivate":20,"heat-crash":25,"sky-drop":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7":{\
"tackle":1,"tail-whip":1,"water-gun":3,"withdraw":6,"bubble":7,"rapid-spin":9,"aqua-jet":10,"confusi\
on":10,"flail":10,"mirror-coat":10,"mist":10,"water-spout":10,"yawn":10,"bite":12,"water-pulse":15,"\
flip-turn":18,"icy-wind":18,"mud-shot":18,"protect":18,"rock-tomb":18,"defense-curl":20,"mud-slap":2\
0,"rage":20,"rock-smash":20,"rollout":20,"whirlpool":20,"rain-dance":21,"aqua-tail":24,"bide":25,"fa\
cade":25,"hidden-power":25,"rest":25,"aura-sphere":26,"brick-break":26,"dig":26,"dive":26,"ice-punch\
":26,"rock-slide":26,"scald":26,"waterfall":26,"zen-headbutt":26,"bubble-beam":27,"shell-smash":27,"\
iron-defense":30,"iron-head":30,"mega-punch":30,"muddy-water":30,"seismic-toss":30,"strength":30,"hy\
dro-pump":33,"counter":35,"dynamic-punch":35,"haze":35,"reflect":35,"work-up":35,"body-slam":36,"dra\
gon-pulse":36,"headbutt":36,"ice-beam":36,"surf":36,"take-down":36,"wave-crash":36,"double-team":40,\
"endure":40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"iron-tail":44,"outrage":44,"f\
ocus-punch":45,"gyro-ball":45,"liquidation":45,"mega-kick":45,"snowscape":50,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"8":{"tackle":1,"tail-\
whip":1,"water-gun":3,"withdraw":6,"bubble":7,"rapid-spin":9,"aqua-jet":10,"confusion":10,"flail":10\
,"mirror-coat":10,"mist":10,"water-spout":10,"yawn":10,"bite":12,"water-pulse":15,"flip-turn":18,"ic\
y-wind":18,"mud-shot":18,"protect":18,"rock-tomb":18,"defense-curl":20,"mud-slap":20,"rage":20,"rock\
-smash":20,"rollout":20,"whirlpool":20,"rain-dance":21,"aqua-tail":24,"bide":25,"facade":25,"hidden-\
power":25,"rest":25,"aura-sphere":26,"brick-break":26,"dig":26,"dive":26,"ice-punch":26,"rock-slide"\
:26,"scald":26,"waterfall":26,"zen-headbutt":26,"bubble-beam":27,"shell-smash":27,"iron-defense":30,\
"iron-head":30,"mega-punch":30,"muddy-water":30,"seismic-toss":30,"strength":30,"hydro-pump":33,"cou\
nter":35,"dynamic-punch":35,"haze":35,"reflect":35,"work-up":35,"body-slam":36,"dragon-pulse":36,"he\
adbutt":36,"ice-beam":36,"surf":36,"take-down":36,"wave-crash":36,"double-team":40,"endure":40,"subs\
titute":40,"toxic":40,"blizzard":44,"double-edge":44,"iron-tail":44,"outrage":44,"focus-punch":45,"g\
yro-ball":45,"liquidation":45,"mega-kick":45,"snowscape":50,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"9":{"tackle":1,"tail-whip":1,"water-gu\
n":3,"withdraw":6,"bubble":7,"rapid-spin":9,"aqua-jet":10,"confusion":10,"flail":10,"mirror-coat":10\
,"mist":10,"water-spout":10,"yawn":10,"bite":12,"water-pulse":15,"flip-turn":18,"icy-wind":18,"mud-s\
hot":18,"protect":18,"rock-tomb":18,"defense-curl":20,"mud-slap":20,"rage":20,"rock-smash":20,"rollo\
ut":20,"whirlpool":20,"rain-dance":21,"aqua-tail":24,"bide":25,"facade":25,"hidden-power":25,"rest":\
25,"aura-sphere":26,"brick-break":26,"dig":26,"dive":26,"ice-punch":26,"rock-slide":26,"scald":26,"w\
aterfall":26,"zen-headbutt":26,"bubble-beam":27,"shell-smash":27,"iron-defense":30,"iron-head":30,"m\
ega-punch":30,"muddy-water":30,"seismic-toss":30,"strength":30,"hydro-pump":33,"counter":35,"dynamic\
-punch":35,"haze":35,"reflect":35,"work-up":35,"body-slam":36,"bulldoze":36,"crunch":36,"dark-pulse"\
:36,"dragon-pulse":36,"dragon-tail":36,"flash-cannon":36,"giga-impact":36,"headbutt":36,"hydro-canno\
n":36,"ice-beam":36,"roar":36,"scary-face":36,"signal-beam":36,"smack-down":36,"surf":36,"take-down"\
:36,"wave-crash":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"double-ed\
ge":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"focus-punch":45\
,"gyro-ball":45,"liquidation":45,"mega-kick":45,"fissure":50,"snowscape":50,"attract":20,"captivate":20,"weather-ball":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"10":{"string-shot":1,"\
tackle":1,"bug-bite":9,"electroweb":18},"11":{"string-shot":1,"tackle":1,"harden":7,"iron-defense":7\
,"bug-bite":9,"electroweb":18},"12":{"string-shot":1,"tackle":1,"harden":7,"iron-defense":7,"bug-bit\
e":9,"aerial-ace":10,"air-cutter":10,"bide":10,"confusion":10,"defog":10,"double-team":10,"draining-\
kiss":10,"dream-eater":10,"endure":10,"facade":10,"flash":10,"giga-impact":10,"gust":10,"hidden-powe\
r":10,"mega-drain":10,"morning-sun":10,"nightmare":10,"poison-powder":10,"protect":10,"psybeam":10,"\
psywave":10,"rage":10,"rain-dance":10,"reflect":10,"rest":10,"roost":10,"signal-beam":10,"silver-win\
d":10,"sleep-powder":10,"struggle-bug":10,"stun-spore":10,"substitute":10,"sunny-day":10,"supersonic\
":10,"swift":10,"teleport":10,"toxic":10,"twister":10,"venoshock":10,"whirlwind":10,"electroweb":18,\
"quiver-dance":22,"air-slash":24,"giga-drain":26,"headbutt":26,"shadow-ball":26,"u-turn":26,"bug-buz\
z":31,"energy-ball":36,"psychic":36,"take-down":36,"thief":36,"double-edge":44,"hurricane":44,"hyper\
-beam":44,"solar-beam":44,"attract":20,"captivate":36,"return":35,"frustration":35,"natural-gift":25},"13":{"poison-sting":1,"string-shot":1,"bug-bite":9,"electroweb":18,"faca\
de":25},"14":{"poison-sting":1,"string-shot":1,"harden":7,"iron-defense":7,"bug-bite":9,"electroweb"\
:18,"facade":25},"15":{"poison-sting":1,"string-shot":1,"harden":7,"iron-defense":7,"bug-bite":9,"fu\
ry-attack":10,"peck":10,"twineedle":10,"fury-cutter":11,"focus-energy":13,"rage":13,"air-cutter":15,\
"cross-poison":15,"knock-off":15,"pounce":15,"screech":15,"pursuit":17,"electroweb":18,"flash":20,"m\
ega-drain":20,"rock-smash":20,"poison-jab":22,"venoshock":23,"aerial-ace":25,"agility":25,"bide":25,\
"cut":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"silver-wind":25,"struggle-bug":25,"sw\
ift":25,"toxic-spikes":25,"assurance":26,"brick-break":26,"giga-drain":26,"headbutt":26,"u-turn":26,\
"x-scissor":26,"pin-missile":28,"protect":30,"lunge":33,"reflect":35,"bug-buzz":36,"sludge-bomb":36,\
"take-down":36,"thief":36,"outrage":38,"defog":40,"double-team":40,"endure":40,"roost":40,"substitut\
e":40,"toxic":40,"double-edge":44,"hyper-beam":44,"solar-beam":44,"giga-impact":45,"sunny-day":50,"s\
words-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"16":{"feint-attack":1,"growl":1,"gust":1,"tackle":1,"sand-attack\
":3,"air-cutter":10,"pursuit":10,"quick-attack":11,"wing-attack":15,"roost":17,"whirlwind":17,"swift\
":18,"mud-slap":20,"rage":20,"twister":21,"agility":23,"bide":25,"facade":25,"hidden-power":25,"rest\
":25,"steel-wing":25,"headbutt":26,"u-turn":26,"air-slash":27,"protect":30,"reflect":35,"work-up":35\
,"fly":36,"heat-wave":36,"take-down":36,"thief":36,"defog":40,"double-team":40,"endure":40,"substitu\
te":40,"toxic":40,"brave-bird":44,"double-edge":44,"aerial-ace":45,"sky-attack":45,"rain-dance":50,"\
sunny-day":50,"hurricane":53,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"17":{"feint-attack":1,"growl":1,"gust":1,"tackle":1,"sand-attack":3,"\
air-cutter":10,"pursuit":10,"quick-attack":11,"wing-attack":15,"roost":17,"whirlwind":17,"swift":18,\
"mud-slap":20,"rage":20,"twister":21,"agility":23,"bide":25,"facade":25,"hidden-power":25,"rest":25,\
"steel-wing":25,"headbutt":26,"u-turn":26,"air-slash":27,"protect":30,"reflect":35,"work-up":35,"fly\
":36,"heat-wave":36,"take-down":36,"thief":36,"defog":40,"double-team":40,"endure":40,"substitute":4\
0,"toxic":40,"brave-bird":44,"double-edge":44,"aerial-ace":45,"sky-attack":45,"rain-dance":50,"sunny\
-day":50,"hurricane":53,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"18":{"feint-attack":1,"growl":1,"gust":1,"tackle":1,"sand-attack":3,"air-c\
utter":10,"pursuit":10,"quick-attack":11,"wing-attack":15,"roost":17,"whirlwind":17,"swift":18,"mud-\
slap":20,"rage":20,"twister":21,"agility":23,"bide":25,"facade":25,"hidden-power":25,"rest":25,"stee\
l-wing":25,"headbutt":26,"u-turn":26,"air-slash":27,"protect":30,"reflect":35,"work-up":35,"fly":36,\
"giga-impact":36,"heat-wave":36,"take-down":36,"thief":36,"defog":40,"double-team":40,"endure":40,"s\
ubstitute":40,"toxic":40,"brave-bird":44,"double-edge":44,"hyper-beam":44,"aerial-ace":45,"sky-attac\
k":45,"rain-dance":50,"sunny-day":50,"hurricane":53,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"19":{"reversal":1,"tackle":1,"tail-whip":1,"qu\
ick-attack":4,"focus-energy":7,"bite":10,"counter":10,"final-gambit":10,"fury-swipes":10,"last-resor\
t":10,"screech":10,"hyper-fang":13,"pursuit":13,"covet":15,"super-fang":15,"bubble-beam":18,"crunch"\
:18,"flame-wheel":18,"icy-wind":18,"swift":18,"assurance":19,"sucker-punch":19,"defense-curl":20,"mu\
d-slap":20,"rage":20,"rock-smash":20,"water-gun":20,"bide":25,"charge-beam":25,"cut":25,"facade":25,\
"hidden-power":25,"rest":25,"shock-wave":25,"dig":26,"headbutt":26,"shadow-ball":26,"u-turn":26,"zen\
-headbutt":26,"protect":30,"take-down":30,"taunt":35,"thunder-wave":35,"work-up":35,"body-slam":36,"\
ice-beam":36,"sludge-bomb":36,"thief":36,"thunderbolt":36,"wild-charge":36,"double-edge":38,"double-\
team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"iron-tail":44,"thunder":44,"rain-danc\
e":50,"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"20":{"reversal":1,"tackle":1,"tail-whip":1,"quick-attack":4,"focus-energy":7,\
"bite":10,"counter":10,"final-gambit":10,"fury-swipes":10,"last-resort":10,"screech":10,"hyper-fang"\
:13,"pursuit":13,"covet":15,"super-fang":15,"bubble-beam":18,"crunch":18,"flame-wheel":18,"icy-wind"\
:18,"swift":18,"assurance":19,"sucker-punch":19,"defense-curl":20,"mud-slap":20,"rage":20,"roar":20,\
"rock-smash":20,"scary-face":20,"swords-dance":20,"water-gun":20,"bide":25,"charge-beam":25,"cut":25\
,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"dig":26,"headbutt":26,"shadow-ball":26,"u-\
turn":26,"zen-headbutt":26,"protect":30,"strength":30,"take-down":30,"taunt":35,"thunder-wave":35,"w\
ork-up":35,"body-slam":36,"ice-beam":36,"sludge-bomb":36,"thief":36,"thunderbolt":36,"wild-charge":3\
6,"double-edge":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"hyper-beam\
":44,"iron-tail":44,"thunder":44,"giga-impact":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"21":{"feint-attac\
k":1,"growl":1,"peck":1,"leer":4,"assurance":8,"pursuit":8,"fury-attack":9,"astonish":10,"quick-atta\
ck":10,"scary-face":10,"focus-energy":11,"aerial-ace":15,"air-cutter":15,"twister":15,"swift":18,"wi\
ng-attack":18,"mud-slap":20,"rage":20,"roost":24,"agility":25,"bide":25,"facade":25,"hidden-power":2\
5,"rest":25,"steel-wing":25,"headbutt":26,"tri-attack":26,"u-turn":26,"drill-peck":29,"protect":30,"\
take-down":30,"whirlwind":35,"work-up":35,"fly":36,"heat-wave":36,"thief":36,"defog":40,"double-team\
":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"sky-attack":45,"rain-dance":50,"sunny-\
day":50,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"22":{"feint-attack":1,"growl":1,"peck":1,"leer":4,"assurance":8,"pursuit":8,"fury-attack":\
9,"astonish":10,"quick-attack":10,"scary-face":10,"focus-energy":11,"aerial-ace":15,"air-cutter":15,\
"twister":15,"swift":18,"wing-attack":18,"mud-slap":20,"rage":20,"roost":24,"agility":25,"bide":25,"\
facade":25,"hidden-power":25,"rest":25,"steel-wing":25,"headbutt":26,"tri-attack":26,"u-turn":26,"dr\
ill-peck":29,"protect":30,"take-down":30,"whirlwind":35,"work-up":35,"fly":36,"heat-wave":36,"thief"\
:36,"defog":40,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam"\
:44,"giga-impact":45,"sky-attack":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"23":{"leer":1,"poison-sting":1\
,"tackle":1,"acid":8,"bite":9,"disable":10,"pursuit":10,"glare":12,"aqua-tail":15,"bind":1,"haze":16\
,"screech":17,"bulldoze":18,"fire-fang":18,"mud-shot":18,"rock-tomb":18,"mega-drain":20,"mud-slap":2\
0,"rage":20,"scale-shot":20,"poison-jab":24,"bide":25,"facade":25,"hidden-power":25,"ice-fang":25,"k\
nock-off":25,"payback":25,"poison-tail":25,"rest":25,"scary-face":25,"thunder-fang":25,"venoshock":2\
5,"crunch":26,"dark-pulse":26,"dig":26,"giga-drain":26,"headbutt":26,"rock-slide":26,"sucker-punch":\
26,"slam":28,"protect":30,"seed-bomb":30,"strength":30,"leech-life":33,"sludge-bomb":33,"toxic-spike\
s":35,"body-slam":36,"take-down":36,"thief":36,"toxic":36,"double-team":40,"endure":40,"substitute":\
40,"double-edge":44,"earthquake":44,"iron-tail":44,"fissure":50,"rain-dance":50,"sunny-day":50,"brut\
al-swing":15,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"24":{"leer":1,"poison-sting":1,"tackle":1,"acid":8,"bite":9,"disable":10,"pursuit":10\
,"glare":12,"aqua-tail":15,"bind":1,"haze":16,"screech":17,"bulldoze":18,"fire-fang":18,"mud-shot":1\
8,"rock-tomb":18,"mega-drain":20,"mud-slap":20,"rage":20,"scale-shot":20,"dragon-tail":22,"giga-impa\
ct":22,"pain-split":22,"poison-jab":24,"bide":25,"facade":25,"hidden-power":25,"ice-fang":25,"knock-\
off":25,"payback":25,"poison-tail":25,"rest":25,"scary-face":25,"thunder-fang":25,"venoshock":25,"cr\
unch":26,"dark-pulse":26,"dig":26,"giga-drain":26,"headbutt":26,"rock-slide":26,"sucker-punch":26,"s\
lam":28,"protect":30,"seed-bomb":30,"strength":30,"leech-life":33,"sludge-bomb":33,"toxic-spikes":35\
,"body-slam":36,"take-down":36,"thief":36,"toxic":36,"double-team":40,"endure":40,"substitute":40,"d\
ouble-edge":44,"earthquake":44,"hyper-beam":44,"iron-tail":44,"fissure":50,"rain-dance":50,"sunny-da\
y":50,"brutal-swing":15,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"25":{"charm":1,"growl":1,"tail-whip":1,"thunder-shock":1,"quick-attack":5,\
"sweet-kiss":8,"thunder-wave":8,"bide":10,"double-slap":10,"flail":10,"volt-tackle":10,"wish":10,"na\
sty-plot":13,"counter":15,"covet":15,"double-kick":15,"seismic-toss":15,"signal-beam":15,"electroweb\
":18,"hidden-power":18,"spark":18,"swift":18,"defense-curl":20,"disarming-voice":20,"flash":20,"mud-\
slap":20,"pay-day":20,"rage":20,"rock-smash":20,"rollout":20,"slam":20,"agility":24,"charge-beam":25\
,"draining-kiss":25,"facade":25,"knock-off":25,"rest":25,"shock-wave":25,"headbutt":26,"present":26,\
"reversal":26,"thunder-punch":26,"volt-switch":26,"alluring-voice":30,"brick-break":30,"dig":30,"dis\
charge":30,"mega-punch":30,"protect":30,"strength":30,"charge":35,"dynamic-punch":35,"electric-terra\
in":35,"light-screen":35,"reflect":35,"body-slam":36,"play-rough":36,"surf":36,"take-down":36,"thief\
":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"doub\
le-edge":44,"iron-tail":44,"thunder":44,"zap-cannon":44,"calm-mind":45,"electro-ball":45,"focus-punc\
h":45,"mega-kick":45,"rain-dance":50,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"pika-papow":35,"natural-gift":25},"26":{"charm":1,"growl":1,"tail-whip":1,"thunder-shock":1,"qui\
ck-attack":5,"sweet-kiss":8,"thunder-wave":8,"bide":10,"double-slap":10,"flail":10,"volt-tackle":10,\
"wish":10,"nasty-plot":13,"counter":15,"covet":15,"double-kick":15,"seismic-toss":15,"signal-beam":1\
5,"electroweb":18,"hidden-power":18,"spark":18,"swift":18,"defense-curl":20,"disarming-voice":20,"fl\
ash":20,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"rollout":20,"slam":20,"agility":24,"ch\
arge-beam":25,"draining-kiss":25,"facade":25,"knock-off":25,"rest":25,"shock-wave":25,"dazzling-glea\
m":26,"headbutt":26,"present":26,"reversal":26,"thunder-punch":26,"volt-switch":26,"alluring-voice":\
30,"brick-break":30,"dig":30,"discharge":30,"mega-punch":30,"protect":30,"strength":30,"charge":35,"\
dynamic-punch":35,"electric-terrain":35,"light-screen":35,"reflect":35,"body-slam":36,"play-rough":3\
6,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"endure":40\
,"substitute":40,"toxic":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"thunde\
r":44,"zap-cannon":44,"calm-mind":45,"electro-ball":45,"focus-punch":45,"giga-impact":45,"mega-kick"\
:45,"rain-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"pika-papow":35,"natural-gift":25},"27":{"defense-curl":1,"rapid-spin":1,"scratch":1,"poison-sti\
ng":3,"sand-attack":3,"rollout":7,"counter":10,"crush-claw":10,"flail":10,"fury-cutter":11,"swift":1\
1,"covet":15,"fury-swipes":16,"slash":17,"aerial-ace":18,"bulldoze":18,"mud-shot":18,"rock-tomb":18,\
"dig":20,"mud-slap":20,"rage":20,"rock-smash":20,"protect":24,"bide":25,"cut":25,"facade":25,"hidden\
-power":25,"knock-off":25,"low-kick":25,"metal-claw":25,"rest":25,"scorching-sands":25,"shadow-claw"\
:25,"smack-down":25,"brick-break":26,"headbutt":26,"poison-jab":26,"rock-slide":26,"x-scissor":26,"a\
gility":27,"swords-dance":28,"leech-life":30,"seismic-toss":30,"strength":30,"gyro-ball":33,"amnesia\
":35,"dynamic-punch":35,"high-horsepower":35,"spikes":35,"super-fang":35,"work-up":35,"body-slam":36\
,"earth-power":36,"earthquake":36,"take-down":36,"thief":36,"sandstorm":37,"double-team":40,"endure"\
:40,"substitute":40,"toxic":40,"double-edge":44,"iron-tail":44,"stone-edge":44,"focus-punch":45,"ste\
alth-rock":45,"fissure":50,"sunny-day":50,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"28":{"defense-curl":1,"rapid-spin":1,"s\
cratch":1,"poison-sting":3,"sand-attack":3,"rollout":7,"counter":10,"crush-claw":10,"flail":10,"fury\
-cutter":11,"swift":11,"covet":15,"fury-swipes":16,"slash":17,"aerial-ace":18,"bulldoze":18,"mud-sho\
t":18,"rock-tomb":18,"dig":20,"mud-slap":20,"rage":20,"rock-smash":20,"giga-impact":22,"pin-missile"\
:22,"protect":24,"bide":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"low-kick":25,"meta\
l-claw":25,"rest":25,"scorching-sands":25,"shadow-claw":25,"smack-down":25,"brick-break":26,"headbut\
t":26,"poison-jab":26,"rock-slide":26,"x-scissor":26,"agility":27,"swords-dance":28,"leech-life":30,\
"seismic-toss":30,"strength":30,"gyro-ball":33,"amnesia":35,"dynamic-punch":35,"high-horsepower":35,\
"spikes":35,"super-fang":35,"work-up":35,"body-slam":36,"earth-power":36,"earthquake":36,"take-down"\
:36,"thief":36,"sandstorm":37,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":\
44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"stone-edge":44,"focus-punch":45,"stealth-rock":4\
5,"fissure":50,"sunny-day":50,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"29":{"growl":1,"poison-sting":1,"scratch":1,"tackle":1,"tail-whip":3\
,"double-kick":9,"counter":10,"disable":10,"poison-tail":10,"pursuit":10,"supersonic":10,"bite":12,"\
fury-swipes":15,"aerial-ace":18,"toxic":18,"water-pulse":18,"defense-curl":20,"mud-slap":20,"rage":2\
0,"rock-smash":20,"toxic-spikes":20,"crunch":24,"bide":25,"charm":25,"cut":25,"facade":25,"hidden-po\
wer":25,"rest":25,"shadow-claw":25,"shock-wave":25,"venoshock":25,"dig":26,"headbutt":26,"poison-jab\
":26,"super-fang":27,"protect":30,"strength":30,"focus-energy":35,"reflect":35,"body-slam":36,"ice-b\
eam":36,"sludge-bomb":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"su\
bstitute":40,"blizzard":44,"double-edge":44,"iron-tail":44,"thunder":44,"rain-dance":50,"sunny-day":\
50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"30":{"growl":1,"poison-sting":1,"scratch":1,"tackle":1,"tail-whip":3,"double-k\
ick":9,"counter":10,"disable":10,"poison-tail":10,"pursuit":10,"supersonic":10,"bite":12,"fury-swipe\
s":15,"bubble-beam":16,"water-gun":16,"aerial-ace":18,"toxic":18,"water-pulse":18,"defense-curl":20,\
"mud-slap":20,"rage":20,"rock-smash":20,"toxic-spikes":20,"crunch":24,"bide":25,"charm":25,"cut":25,\
"facade":25,"hidden-power":25,"rest":25,"shadow-claw":25,"shock-wave":25,"venoshock":25,"dig":26,"he\
adbutt":26,"poison-jab":26,"super-fang":27,"protect":30,"strength":30,"focus-energy":35,"reflect":35\
,"body-slam":36,"ice-beam":36,"sludge-bomb":36,"take-down":36,"thief":36,"thunderbolt":36,"double-te\
am":40,"endure":40,"substitute":40,"blizzard":44,"double-edge":44,"iron-tail":44,"thunder":44,"horn-\
drill":50,"rain-dance":50,"sunny-day":50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"31":{"growl":1,"poison-sting":1,"scratch\
":1,"tackle":1,"tail-whip":3,"double-kick":9,"counter":10,"disable":10,"poison-tail":10,"pursuit":10\
,"supersonic":10,"bite":12,"aqua-tail":15,"fury-swipes":15,"scorching-sands":15,"bubble-beam":16,"wa\
ter-gun":16,"aerial-ace":18,"toxic":18,"water-pulse":18,"defense-curl":20,"fury-cutter":20,"mud-slap\
":20,"pay-day":20,"rage":20,"roar":20,"rock-blast":20,"rock-smash":20,"toxic-spikes":20,"whirlpool":\
20,"crunch":24,"bide":25,"bulldoze":25,"charm":25,"cut":25,"dragon-tail":25,"facade":25,"hex":25,"hi\
dden-power":25,"icy-wind":25,"incinerate":25,"mud-shot":25,"rest":25,"rock-tomb":25,"shadow-claw":25\
,"shock-wave":25,"smack-down":25,"venoshock":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt"\
:26,"ice-punch":26,"poison-jab":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"super-fang":\
27,"mega-punch":30,"protect":30,"seismic-toss":30,"strength":30,"dynamic-punch":35,"focus-energy":35\
,"high-horsepower":35,"reflect":35,"taunt":35,"body-slam":36,"dragon-pulse":36,"flamethrower":36,"ic\
e-beam":36,"sludge-bomb":36,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"superpower":38,"do\
uble-team":40,"endure":40,"substitute":40,"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast\
":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"stone-edge":44,"thunder":44,"focu\
s-punch":45,"giga-impact":45,"mega-kick":45,"stealth-rock":45,"fissure":50,"horn-drill":50,"rain-dan\
ce":50,"sandstorm":50,"sunny-day":50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"32":{"leer":1,"peck":1,"poison-sting":1,"tac\
kle":1,"focus-energy":3,"horn-attack":8,"double-kick":9,"confusion":10,"counter":10,"disable":10,"po\
ison-tail":10,"supersonic":10,"thrash":10,"fury-attack":15,"super-fang":15,"toxic":18,"water-pulse":\
18,"defense-curl":20,"mud-slap":20,"rage":20,"rock-smash":20,"toxic-spikes":20,"poison-jab":24,"bide\
":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"shadow-claw":25,"shock-wave":25,"smart-strike\
":25,"venoshock":25,"dig":26,"headbutt":26,"sucker-punch":26,"horn-drill":27,"protect":30,"strength"\
:30,"amnesia":35,"reflect":35,"body-slam":36,"ice-beam":36,"sludge-bomb":36,"take-down":36,"thief":3\
6,"thunderbolt":36,"double-team":40,"endure":40,"substitute":40,"blizzard":44,"double-edge":44,"iron\
-tail":44,"thunder":44,"rain-dance":50,"sunny-day":50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"33":{"leer":1,"peck":1,"poi\
son-sting":1,"tackle":1,"focus-energy":3,"horn-attack":8,"double-kick":9,"confusion":10,"counter":10\
,"disable":10,"poison-tail":10,"supersonic":10,"thrash":10,"fury-attack":15,"super-fang":15,"bubble-\
beam":16,"water-gun":16,"toxic":18,"water-pulse":18,"defense-curl":20,"mud-slap":20,"rage":20,"rock-\
smash":20,"toxic-spikes":20,"poison-jab":24,"bide":25,"cut":25,"facade":25,"hidden-power":25,"rest":\
25,"shadow-claw":25,"shock-wave":25,"smart-strike":25,"venoshock":25,"dig":26,"headbutt":26,"sucker-\
punch":26,"horn-drill":27,"protect":30,"strength":30,"amnesia":35,"reflect":35,"body-slam":36,"ice-b\
eam":36,"sludge-bomb":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"su\
bstitute":40,"blizzard":44,"double-edge":44,"iron-tail":44,"thunder":44,"rain-dance":50,"sunny-day":\
50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"34":{"leer":1,"peck":1,"poison-sting":1,"tackle":1,"focus-energy":3,"horn-atta\
ck":8,"double-kick":9,"confusion":10,"counter":10,"disable":10,"poison-tail":10,"supersonic":10,"thr\
ash":10,"aqua-tail":15,"fury-attack":15,"scorching-sands":15,"super-fang":15,"bubble-beam":16,"water\
-gun":16,"toxic":18,"water-pulse":18,"defense-curl":20,"fury-cutter":20,"mud-slap":20,"pay-day":20,"\
rage":20,"roar":20,"rock-blast":20,"rock-smash":20,"toxic-spikes":20,"whirlpool":20,"poison-jab":24,\
"bide":25,"bulldoze":25,"cut":25,"dragon-tail":25,"facade":25,"hex":25,"hidden-power":25,"icy-wind":\
25,"incinerate":25,"mud-shot":25,"rest":25,"rock-tomb":25,"shadow-claw":25,"shock-wave":25,"smack-do\
wn":25,"smart-strike":25,"venoshock":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice\
-punch":26,"rock-slide":26,"shadow-ball":26,"sucker-punch":26,"thunder-punch":26,"horn-drill":27,"me\
ga-punch":30,"protect":30,"seismic-toss":30,"strength":30,"amnesia":35,"dynamic-punch":35,"high-hors\
epower":35,"reflect":35,"taunt":35,"body-slam":36,"dragon-pulse":36,"flamethrower":36,"ice-beam":36,\
"sludge-bomb":36,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"megahorn":38,"double-team":40\
,"endure":40,"substitute":40,"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-b\
last":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"stone-edge":44,"superpower":44,"thunder":44,"f\
ocus-punch":45,"giga-impact":45,"mega-kick":45,"stealth-rock":45,"fissure":50,"rain-dance":50,"sands\
torm":50,"sunny-day":50,"earth-power":55,"attract":20,"captivate":43,"return":35,"frustration":35,"natural-gift":25},"35":{"charm":1,"covet":1,"pound":1,"splash":1,"tackle":1,\
"sing":4,"disarming-voice":5,"sweet-kiss":8,"belly-drum":10,"wish":10,"counter":15,"double-slap":15,\
"draining-kiss":15,"growl":15,"last-resort":15,"seismic-toss":15,"signal-beam":15,"soft-boiled":15,"\
magical-leaf":16,"hidden-power":18,"icy-wind":18,"incinerate":18,"psybeam":18,"swift":18,"water-puls\
e":18,"defense-curl":20,"flash":20,"mist":20,"mud-slap":20,"rage":20,"rock-smash":20,"rollout":20,"t\
eleport":20,"water-gun":20,"calm-mind":21,"bubble-beam":22,"moonlight":24,"bide":25,"charge-beam":25\
,"facade":25,"knock-off":25,"night-shade":25,"rest":25,"shock-wave":25,"brick-break":26,"dazzling-gl\
eam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"present":26,"psyshock":26,"shadow-bal\
l":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"alluring-voice":30,"ice-beam":30,"mega-p\
unch":30,"protect":30,"psywave":30,"strength":30,"thunderbolt":30,"meteor-mash":32,"amnesia":35,"bli\
zzard":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"misty-explosion":35,"reflect":35,"thunder":35,"thunder-w\
ave":35,"work-up":35,"body-slam":36,"bounce":36,"flamethrower":36,"hyper-voice":36,"moonblast":36,"p\
lay-rough":36,"psychic":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"nightmare":40,"su\
bstitute":40,"toxic":40,"mystical-fire":42,"double-edge":44,"fire-blast":44,"iron-tail":44,"solar-be\
am":44,"zap-cannon":44,"focus-punch":45,"mega-kick":45,"stealth-rock":45,"healing-wish":46,"gravity"\
:50,"rain-dance":50,"sunny-day":50,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"minimize":8,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"36":{"charm":1,"covet":1,"pound":1,"splash":1,\
"tackle":1,"sing":4,"disarming-voice":5,"sweet-kiss":8,"belly-drum":10,"wish":10,"counter":15,"doubl\
e-slap":15,"draining-kiss":15,"growl":15,"last-resort":15,"seismic-toss":15,"signal-beam":15,"soft-b\
oiled":15,"magical-leaf":16,"hidden-power":18,"icy-wind":18,"incinerate":18,"psybeam":18,"swift":18,\
"water-pulse":18,"defense-curl":20,"flash":20,"mist":20,"mud-slap":20,"rage":20,"rock-smash":20,"rol\
lout":20,"teleport":20,"water-gun":20,"calm-mind":21,"bubble-beam":22,"moonlight":24,"bide":25,"char\
ge-beam":25,"facade":25,"knock-off":25,"night-shade":25,"rest":25,"shock-wave":25,"air-slash":26,"br\
ick-break":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"present":26\
,"psyshock":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"alluring-voice\
":30,"ice-beam":30,"mega-punch":30,"protect":30,"psywave":30,"strength":30,"thunderbolt":30,"meteor-\
mash":32,"amnesia":35,"blizzard":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"misty-explosion":35,"reflect":\
35,"thunder":35,"thunder-wave":35,"work-up":35,"body-slam":36,"bounce":36,"flamethrower":36,"hyper-v\
oice":36,"moonblast":36,"play-rough":36,"psychic":36,"take-down":36,"thief":36,"double-team":40,"end\
ure":40,"nightmare":40,"substitute":40,"toxic":40,"mystical-fire":42,"double-edge":44,"fire-blast":4\
4,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"zap-cannon":44,"focus-punch":45,"\
future-sight":45,"giga-impact":45,"mega-kick":45,"stealth-rock":45,"healing-wish":46,"gravity":50,"r\
ain-dance":50,"sunny-day":50,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"minimize":8,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"37":{"ember":1,"feint-attack":1,"tackle":1,"tail-whi\
p":1,"disable":4,"quick-attack":5,"roar":7,"nasty-plot":9,"flail":10,"healing-wish":10,"hypnosis":10\
,"memento":10,"confuse-ray":12,"fire-spin":12,"will-o-wisp":14,"covet":15,"flame-wheel":15,"incinera\
te":16,"payback":18,"swift":18,"rage":20,"hex":21,"flame-burst":23,"bide":25,"charm":25,"facade":25,\
"flame-charge":25,"hidden-power":25,"rest":25,"dark-pulse":26,"dig":26,"headbutt":26,"mystical-fire"\
:26,"zen-headbutt":26,"extrasensory":28,"flamethrower":30,"protect":30,"agility":35,"reflect":35,"bo\
dy-slam":36,"energy-ball":36,"heat-wave":36,"take-down":36,"fire-blast":38,"double-team":40,"endure"\
:40,"pain-split":40,"substitute":40,"toxic":40,"double-edge":44,"flare-blitz":44,"iron-tail":44,"ove\
rheat":45,"sunny-day":50,"attract":20,"captivate":37,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"38":{"ember":1,"feint-attack":1,"tackle":1,"tail-whip":1,"disable":4,"qui\
ck-attack":5,"roar":7,"nasty-plot":9,"flail":10,"healing-wish":10,"hypnosis":10,"memento":10,"confus\
e-ray":12,"fire-spin":12,"will-o-wisp":14,"covet":15,"flame-wheel":15,"incinerate":16,"payback":18,"\
swift":18,"rage":20,"hex":21,"flame-burst":23,"bide":25,"charm":25,"facade":25,"flame-charge":25,"hi\
dden-power":25,"night-shade":25,"rest":25,"scorching-sands":25,"dark-pulse":26,"dig":26,"headbutt":2\
6,"mystical-fire":26,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"extrasensory":28,"flamethrowe\
r":30,"protect":30,"agility":35,"dream-eater":35,"reflect":35,"body-slam":36,"energy-ball":36,"heat-\
wave":36,"take-down":36,"fire-blast":38,"double-team":40,"endure":40,"pain-split":40,"substitute":40\
,"toxic":40,"double-edge":44,"flare-blitz":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"calm-m\
ind":45,"giga-impact":45,"overheat":45,"sunny-day":50,"attract":20,"captivate":37,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"39":{"charm":1,"covet":1,"pound":1,"sing":1,\
"tackle":1,"defense-curl":4,"sweet-kiss":8,"last-resort":10,"perish-song":10,"wish":10,"draining-kis\
s":12,"disarming-voice":12,"bide":15,"counter":15,"double-slap":15,"seismic-toss":15,"confusion":16,\
"disable":16,"facade":18,"feint-attack":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"swift":1\
8,"water-pulse":18,"flash":20,"mist":20,"mud-slap":20,"rage":20,"rollout":20,"teleport":20,"water-gu\
n":20,"bubble-beam":25,"charge-beam":25,"knock-off":25,"magical-leaf":25,"rest":25,"screech":25,"sho\
ck-wave":25,"dark-pulse":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":2\
6,"present":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"alluring-voice":30,"brick-break"\
:30,"energy-ball":30,"mega-punch":30,"protect":30,"psyshock":30,"psywave":30,"strength":30,"zen-head\
butt":30,"gyro-ball":32,"amnesia":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"misty-explosion":35,"reflect"\
:35,"taunt":35,"thunder-wave":35,"work-up":35,"body-slam":36,"bounce":36,"flamethrower":36,"hyper-vo\
ice":36,"ice-beam":36,"play-rough":36,"psychic":36,"self-destruct":36,"take-down":36,"thief":36,"thu\
nderbolt":36,"wild-charge":36,"double-team":40,"endure":40,"nightmare":40,"pain-split":40,"substitut\
e":40,"toxic":40,"blizzard":44,"double-edge":44,"fire-blast":44,"solar-beam":44,"thunder":44,"zap-ca\
nnon":44,"calm-mind":45,"focus-punch":45,"mega-kick":45,"nasty-plot":45,"stealth-rock":45,"gravity":\
50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"moonblast":53,"attract":20,"captivate":10,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"40":{"charm":1,"covet":1,"pound":1\
,"sing":1,"tackle":1,"defense-curl":4,"sweet-kiss":8,"last-resort":10,"perish-song":10,"wish":10,"dr\
aining-kiss":12,"disarming-voice":12,"bide":15,"counter":15,"double-slap":15,"seismic-toss":15,"conf\
usion":16,"disable":16,"facade":18,"feint-attack":18,"hidden-power":18,"icy-wind":18,"incinerate":18\
,"swift":18,"water-pulse":18,"flash":20,"mist":20,"mud-slap":20,"rage":20,"rollout":20,"teleport":20\
,"water-gun":20,"bubble-beam":25,"charge-beam":25,"knock-off":25,"magical-leaf":25,"rest":25,"screec\
h":25,"shock-wave":25,"dark-pulse":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ic\
e-punch":26,"present":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"alluring-voice":30,"br\
ick-break":30,"energy-ball":30,"mega-punch":30,"protect":30,"psyshock":30,"psywave":30,"strength":30\
,"zen-headbutt":30,"gyro-ball":32,"amnesia":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35\
,"misty-explosion":35,"reflect":35,"taunt":35,"thunder-wave":35,"work-up":35,"body-slam":36,"bounce":36,"flamethrower":36\
,"hyper-voice":36,"ice-beam":36,"play-rough":36,"psychic":36,"self-destruct":36,"take-down":36,"thie\
f":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"endure":40,"nightmare":40,"pain-split":40,\
"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"fire-blast":44,"focus-blast":44,"hyper-be\
am":44,"solar-beam":44,"thunder":44,"zap-cannon":44,"calm-mind":45,"focus-punch":45,"giga-impact":45\
,"mega-kick":45,"nasty-plot":45,"stealth-rock":45,"gravity":50,"rain-dance":50,"sandstorm":50,"sunny\
-day":50,"moonblast":53,"magic-room":55,"attract":20,"captivate":10,"grass-knot":25,"minimize":1,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"41":{"absorb":1,"feint-attack":1,"gust":1,"leech-life":1,"\
supersonic":1,"wing-attack":4,"astonish":5,"hypnosis":6,"bite":9,"mean-look":10,"pursuit":10,"quick-\
attack":10,"swift":12,"super-fang":15,"twister":15,"confuse-ray":17,"aerial-ace":18,"air-cutter":18,\
"assurance":18,"haze":20,"mega-drain":20,"rage":20,"bide":25,"cross-poison":25,"facade":25,"hidden-p\
ower":25,"payback":25,"rest":25,"steel-wing":25,"crunch":26,"giga-drain":26,"headbutt":26,"shadow-ba\
ll":26,"u-turn":26,"zen-headbutt":26,"toxic":28,"protect":30,"air-slash":33,"agility":35,"taunt":35,\
"whirlwind":35,"fly":36,"heat-wave":36,"sludge-bomb":36,"take-down":36,"thief":36,"venoshock":37,"de\
fog":40,"double-team":40,"endure":40,"roost":40,"substitute":40,"brave-bird":44,"double-edge":44,"na\
sty-plot":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"42":{"absorb":1,"feint-attack":1,"gust":1,"leech-life"\
:1,"supersonic":1,"wing-attack":4,"astonish":5,"hypnosis":6,"bite":9,"mean-look":10,"pursuit":10,"qu\
ick-attack":10,"swift":12,"super-fang":15,"twister":15,"confuse-ray":17,"aerial-ace":18,"air-cutter"\
:18,"assurance":18,"haze":20,"mega-drain":20,"rage":20,"giga-impact":22,"screech":22,"sky-attack":22\
,"x-scissor":22,"bide":25,"cross-poison":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"st\
eel-wing":25,"crunch":26,"giga-drain":26,"headbutt":26,"shadow-ball":26,"u-turn":26,"zen-headbutt":2\
6,"toxic":28,"protect":30,"air-slash":33,"agility":35,"taunt":35,"whirlwind":35,"fly":36,"heat-wave"\
:36,"sludge-bomb":36,"take-down":36,"thief":36,"venoshock":37,"defog":40,"double-team":40,"endure":4\
0,"roost":40,"substitute":40,"brave-bird":44,"double-edge":44,"hyper-beam":44,"nasty-plot":45,"rain-\
dance":50,"sunny-day":50,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"43":{"absorb":1,"growth":1,"acid":4,"flail":10,"leech-seed":10,"synthesis\
":10,"mega-drain":12,"poison-powder":12,"stun-spore":13,"sleep-powder":14,"razor-leaf":18,"bullet-se\
ed":20,"flash":20,"giga-drain":20,"rage":20,"toxic":24,"bide":25,"charm":25,"cut":25,"facade":25,"hi\
dden-power":25,"magical-leaf":25,"rest":25,"venoshock":25,"dazzling-gleam":26,"headbutt":26,"moonlig\
ht":27,"moonblast":30,"protect":30,"seed-bomb":30,"grassy-terrain":32,"petal-dance":33,"reflect":35,\
"energy-ball":36,"sludge-bomb":36,"take-down":36,"double-team":40,"endure":40,"substitute":40,"doubl\
e-edge":44,"leaf-storm":45,"solar-beam":46,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":29},"44":{"absorb":1,"growt\
h":1,"acid":4,"flail":10,"leech-seed":10,"synthesis":10,"mega-drain":12,"poison-powder":12,"stun-spo\
re":13,"sleep-powder":14,"razor-leaf":18,"bullet-seed":20,"flash":20,"giga-drain":20,"rage":20,"toxi\
c":24,"bide":25,"charm":25,"cut":25,"facade":25,"hidden-power":25,"magical-leaf":25,"rest":25,"venos\
hock":25,"dazzling-gleam":26,"headbutt":26,"moonlight":27,"moonblast":30,"protect":30,"seed-bomb":30\
,"grassy-terrain":32,"petal-dance":33,"reflect":35,"energy-ball":36,"sludge-bomb":36,"take-down":36,\
"double-team":40,"endure":40,"substitute":40,"double-edge":44,"leaf-storm":45,"solar-beam":46,"sunny\
-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":35},"45":{"absorb":1,"growth":1,"acid":4,"flail":10,"leech-seed":10,"synthes\
is":10,"mega-drain":12,"poison-powder":12,"stun-spore":13,"sleep-powder":14,"razor-leaf":18,"bullet-\
seed":20,"flash":20,"giga-drain":20,"rage":20,"toxic":24,"bide":25,"charm":25,"cut":25,"facade":25,"\
hidden-power":25,"magical-leaf":25,"rest":25,"venoshock":25,"dazzling-gleam":26,"headbutt":26,"moonl\
ight":27,"moonblast":30,"protect":30,"seed-bomb":30,"grassy-terrain":32,"petal-dance":33,"reflect":3\
5,"body-slam":36,"energy-ball":36,"sludge-bomb":36,"take-down":36,"double-team":40,"endure":40,"subs\
titute":40,"double-edge":44,"hyper-beam":44,"giga-impact":45,"leaf-storm":45,"solar-beam":46,"sunny-\
day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"46":{"absorb":1,"cross-poison":1,"scratch":1,"sleep-powder":2,"stun-spor\
e":4,"poison-powder":6,"agility":10,"counter":10,"flail":10,"grassy-terrain":10,"leech-seed":10,"met\
al-claw":10,"pursuit":10,"screech":10,"leech-life":11,"growth":12,"fury-swipes":15,"knock-off":15,"s\
eed-bomb":15,"string-shot":15,"synthesis":15,"venoshock":15,"fury-cutter":17,"aerial-ace":18,"bug-bi\
te":18,"psybeam":18,"slash":19,"bullet-seed":20,"flash":20,"mega-drain":20,"rage":20,"rock-smash":20\
,"bide":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"struggle-bug":25,"brick-break":26,"dig"\
:26,"headbutt":26,"protect":30,"x-scissor":31,"giga-drain":33,"light-screen":35,"reflect":35,"body-s\
lam":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"tox\
ic":40,"double-edge":44,"solar-beam":44,"energy-ball":47,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":15},"47":{"ab\
sorb":1,"cross-poison":1,"scratch":1,"sleep-powder":2,"stun-spore":4,"poison-powder":6,"agility":10,\
"counter":10,"flail":10,"grassy-terrain":10,"leech-seed":10,"metal-claw":10,"pursuit":10,"screech":1\
0,"leech-life":11,"growth":12,"fury-swipes":15,"knock-off":15,"seed-bomb":15,"string-shot":15,"synth\
esis":15,"venoshock":15,"fury-cutter":17,"aerial-ace":18,"bug-bite":18,"psybeam":18,"slash":19,"bull\
et-seed":20,"flash":20,"mega-drain":20,"rage":20,"rock-smash":20,"giga-impact":24,"bide":25,"cut":25\
,"facade":25,"hidden-power":25,"rest":25,"struggle-bug":25,"brick-break":26,"dig":26,"headbutt":26,"\
protect":30,"x-scissor":31,"giga-drain":33,"light-screen":35,"reflect":35,"body-slam":36,"sludge-bom\
b":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge\
":44,"hyper-beam":44,"solar-beam":44,"energy-ball":47,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":15},"48":{"disab\
le":1,"struggle-bug":1,"tackle":1,"supersonic":5,"morning-sun":10,"screech":10,"confusion":11,"poiso\
n-powder":13,"string-shot":15,"stun-spore":16,"leech-life":17,"psybeam":17,"bug-bite":18,"night-shad\
e":18,"swift":18,"flash":20,"rage":20,"sleep-powder":24,"bide":25,"facade":25,"hidden-power":25,"meg\
a-drain":25,"pounce":25,"rest":25,"signal-beam":25,"venoshock":25,"giga-drain":26,"headbutt":26,"bug\
-buzz":30,"lunge":30,"protect":30,"psywave":30,"psychic":32,"agility":35,"confuse-ray":35,"reflect":\
35,"toxic-spikes":35,"energy-ball":36,"sludge-bomb":36,"take-down":36,"thief":36,"zen-headbutt":37,"\
double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"solar-beam":44,"sunny-day":\
50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"49":{"disable":1,"struggle-bug":1,"tackle":1,"supersonic":5,"morning-sun":10,"screech":10,"conf\
usion":11,"poison-powder":13,"string-shot":15,"stun-spore":16,"leech-life":17,"psybeam":17,"bug-bite\
":18,"night-shade":18,"swift":18,"flash":20,"rage":20,"sleep-powder":24,"bide":25,"facade":25,"hidde\
n-power":25,"mega-drain":25,"pounce":25,"rest":25,"signal-beam":25,"venoshock":25,"giga-drain":26,"h\
eadbutt":26,"bug-buzz":30,"lunge":30,"protect":30,"psywave":30,"aerial-ace":31,"air-cutter":31,"air-\
slash":31,"defog":31,"dream-eater":31,"giga-impact":31,"gust":31,"quiver-dance":31,"roost":31,"silve\
r-wind":31,"teleport":31,"twister":31,"u-turn":31,"whirlwind":31,"psychic":32,"agility":35,"confuse-\
ray":35,"reflect":35,"toxic-spikes":35,"energy-ball":36,"sludge-bomb":36,"take-down":36,"thief":36,"\
zen-headbutt":37,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-bea\
m":44,"solar-beam":44,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"50":{"feint-attack":1,"reversal":1,"sand-attack":1,"scratch":\
1,"growl":4,"astonish":7,"final-gambit":10,"memento":10,"mud-slap":10,"pursuit":10,"agility":12,"fur\
y-swipes":15,"bulldoze":16,"dig":17,"aerial-ace":18,"ancient-power":18,"assurance":18,"mud-shot":18,\
"rock-tomb":18,"rage":20,"rock-blast":20,"rock-smash":20,"sucker-punch":20,"slash":21,"bide":25,"cha\
rm":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"scorching-sands":25,"screech":25,"shadow-cl\
aw":25,"smack-down":25,"headbutt":26,"rock-slide":26,"sandstorm":28,"earth-power":30,"earthquake":30\
,"protect":30,"fissure":33,"work-up":35,"body-slam":36,"sludge-bomb":36,"take-down":36,"thief":36,"d\
ouble-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"stone-edge":44,"stealth-rock\
":45,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"51":{"feint-attack":1,"reversal":1,"sand-attack":1,"scratch"\
:1,"growl":4,"astonish":7,"final-gambit":10,"memento":10,"mud-slap":10,"pursuit":10,"agility":12,"fu\
ry-swipes":15,"bulldoze":16,"dig":17,"aerial-ace":18,"ancient-power":18,"assurance":18,"mud-shot":18\
,"rock-tomb":18,"rage":20,"rock-blast":20,"rock-smash":20,"sucker-punch":20,"slash":21,"bide":25,"ch\
arm":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"scorching-sands":25,"screech":25,"shadow-c\
law":25,"smack-down":25,"giga-impact":26,"headbutt":26,"high-horsepower":26,"rock-slide":26,"tri-att\
ack":26,"sandstorm":28,"earth-power":30,"earthquake":30,"protect":30,"fissure":33,"work-up":35,"body\
-slam":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"t\
oxic":40,"double-edge":44,"hyper-beam":44,"stone-edge":44,"stealth-rock":45,"sunny-day":50,"swords-d\
ance":50,"night-slash":26,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"52":{"bite":1,"covet":1,"growl":1,"scratch":1,"taunt":9,"flail":10,"hypn\
osis":10,"last-resort":10,"tail-whip":10,"pay-day":12,"fury-swipes":14,"screech":17,"aerial-ace":18,\
"bubble-beam":18,"icy-wind":18,"swift":18,"water-pulse":18,"defense-curl":20,"flash":20,"mud-slap":2\
0,"rage":20,"sing":20,"water-gun":20,"feint-attack":22,"assurance":24,"bide":25,"charm":25,"cut":25,\
"facade":25,"hidden-power":25,"knock-off":25,"metal-claw":25,"payback":25,"rest":25,"shadow-claw":25\
,"shock-wave":25,"dark-pulse":26,"dig":26,"headbutt":26,"power-gem":26,"shadow-ball":26,"u-turn":26,\
"slash":27,"hyper-voice":30,"protect":30,"seed-bomb":30,"nasty-plot":31,"agility":35,"amnesia":35,"d\
ream-eater":35,"play-rough":35,"spikes":35,"thunder-wave":35,"work-up":35,"body-slam":36,"take-down"\
:36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"nightmare":40,"pain-split":40,"substit\
ute":40,"toxic":40,"double-edge":44,"iron-tail":44,"thunder":44,"zap-cannon":45,"rain-dance":50,"sun\
ny-day":50,"night-slash":49,"attract":20,"captivate":46,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"53":{"bite":1,"covet":1,"growl":1,"scratch":1,"taunt":9,"flail":10,"hy\
pnosis":10,"last-resort":10,"tail-whip":10,"pay-day":12,"fury-swipes":14,"screech":17,"aerial-ace":1\
8,"bubble-beam":18,"icy-wind":18,"swift":18,"water-pulse":18,"defense-curl":20,"flash":20,"mud-slap"\
:20,"rage":20,"sing":20,"water-gun":20,"feint-attack":22,"assurance":24,"bide":25,"charm":25,"cut":2\
5,"facade":25,"hidden-power":25,"knock-off":25,"metal-claw":25,"payback":25,"rest":25,"shadow-claw":\
25,"shock-wave":25,"dark-pulse":26,"dig":26,"headbutt":26,"power-gem":26,"shadow-ball":26,"u-turn":2\
6,"slash":27,"giga-impact":28,"roar":28,"hyper-voice":30,"protect":30,"seed-bomb":30,"nasty-plot":31\
,"agility":35,"amnesia":35,"dream-eater":35,"play-rough":35,"spikes":35,"thunder-wave":35,"work-up":\
35,"body-slam":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"nightmare\
":40,"pain-split":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"iron-tail":44,"thu\
nder":44,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"night-slash":61,"attract":20,"captivate":46,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"54":{"bubble":1,"cross-ch\
op":1,"future-sight":1,"scratch":1,"tail-whip":1,"water-gun":3,"confusion":6,"fury-swipes":9,"disabl\
e":10,"yawn":10,"water-pulse":11,"signal-beam":15,"tri-attack":15,"aerial-ace":18,"bubble-beam":18,"\
flip-turn":18,"hypnosis":18,"icy-wind":18,"mud-shot":18,"swift":18,"zen-headbutt":18,"flash":20,"mud\
-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"vacuum-wave":20,"whirlpool":20,"screech":21,"aqua-\
tail":24,"bide":25,"facade":25,"hidden-power":25,"knock-off":25,"low-kick":25,"rest":25,"shadow-claw\
":25,"brick-break":26,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"psyshock":26,"scald":26,"wate\
rfall":26,"psybeam":27,"liquidation":30,"mega-punch":30,"muddy-water":30,"protect":30,"seismic-toss"\
:30,"strength":30,"amnesia":34,"confuse-ray":35,"counter":35,"dynamic-punch":35,"haze":35,"light-scr\
een":35,"taunt":35,"body-slam":36,"hydro-pump":36,"ice-beam":36,"psychic":36,"surf":36,"take-down":3\
6,"thief":36,"wonder-room":39,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,\
"double-edge":44,"iron-tail":44,"calm-mind":45,"focus-punch":45,"mega-kick":45,"nasty-plot":45,"rain\
-dance":50,"snowscape":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"55":{"bubble":1,"cross-chop":1,"future-sight":1,"scratch":1,"tail-whip":\
1,"water-gun":3,"confusion":6,"fury-swipes":9,"disable":10,"yawn":10,"water-pulse":11,"signal-beam":\
15,"tri-attack":15,"aerial-ace":18,"bubble-beam":18,"flip-turn":18,"hypnosis":18,"icy-wind":18,"mud-\
shot":18,"swift":18,"zen-headbutt":18,"flash":20,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":2\
0,"vacuum-wave":20,"whirlpool":20,"screech":21,"aqua-tail":24,"bide":25,"facade":25,"hidden-power":2\
5,"knock-off":25,"low-kick":25,"rest":25,"shadow-claw":25,"brick-break":26,"dig":26,"dive":26,"headb\
utt":26,"ice-punch":26,"psyshock":26,"scald":26,"waterfall":26,"psybeam":27,"liquidation":30,"mega-p\
unch":30,"muddy-water":30,"protect":30,"seismic-toss":30,"strength":30,"aqua-jet":33,"charm":33,"fur\
y-cutter":33,"giga-impact":33,"power-gem":33,"amnesia":34,"confuse-ray":35,"counter":35,"dynamic-pun\
ch":35,"haze":35,"light-screen":35,"taunt":35,"body-slam":36,"hydro-pump":36,"ice-beam":36,"psychic"\
:36,"surf":36,"take-down":36,"thief":36,"wonder-room":39,"double-team":40,"endure":40,"substitute":4\
0,"toxic":40,"blizzard":44,"double-edge":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"calm-mi\
nd":45,"focus-punch":45,"mega-kick":45,"nasty-plot":45,"rain-dance":50,"snowscape":50,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"56":{"covet"\
:1,"focus-energy":1,"leer":1,"low-kick":1,"reversal":1,"scratch":1,"tackle":1,"fury-swipes":5,"karat\
e-chop":8,"mud-slap":8,"rock-throw":8,"taunt":8,"meditate":10,"pursuit":12,"seismic-toss":12,"vacuum\
-wave":15,"aerial-ace":18,"bulldoze":18,"knock-off":18,"rock-tomb":18,"swift":18,"comet-punch":20,"d\
efense-curl":20,"pay-day":20,"rage":20,"roar":20,"rock-smash":20,"screech":21,"cross-chop":22,"assur\
ance":25,"bide":25,"circle-throw":25,"hidden-power":25,"payback":25,"rest":25,"scary-face":25,"shado\
w-claw":25,"smack-down":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"p\
oison-jab":26,"rock-slide":26,"thunder-punch":26,"facade":28,"thrash":29,"u-turn":29,"mega-punch":30\
,"protect":30,"seed-bomb":30,"strength":30,"counter":35,"work-up":35,"body-slam":36,"take-down":36,"\
thief":36,"thunderbolt":36,"close-combat":38,"double-team":40,"endure":40,"outrage":40,"substitute":\
40,"toxic":40,"double-edge":44,"earthquake":44,"focus-blast":44,"iron-tail":44,"stone-edge":44,"thun\
der":44,"focus-punch":45,"mega-kick":45,"overheat":45,"final-gambit":48,"bulk-up":50,"rain-dance":50\
,"sunny-day":50,"dynamic-punch":54,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"57":{"covet":1,"focus-energy":1,"leer":1,"low-\
kick":1,"reversal":1,"scratch":1,"tackle":1,"fury-swipes":5,"karate-chop":8,"mud-slap":8,"rock-throw\
":8,"taunt":8,"meditate":10,"pursuit":12,"seismic-toss":12,"vacuum-wave":15,"aerial-ace":18,"bulldoz\
e":18,"knock-off":18,"rock-tomb":18,"swift":18,"comet-punch":20,"defense-curl":20,"pay-day":20,"rage\
":20,"roar":20,"rock-smash":20,"screech":21,"cross-chop":22,"assurance":25,"bide":25,"circle-throw":\
25,"hidden-power":25,"payback":25,"rest":25,"scary-face":25,"shadow-claw":25,"smack-down":25,"brick-\
break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"rock-slide":26,"thu\
nder-punch":26,"facade":28,"giga-impact":28,"thrash":29,"u-turn":29,"mega-punch":30,"protect":30,"se\
ed-bomb":30,"strength":30,"counter":35,"work-up":35,"body-slam":36,"take-down":36,"thief":36,"thunde\
rbolt":36,"close-combat":38,"double-team":40,"endure":40,"outrage":40,"substitute":40,"toxic":40,"do\
uble-edge":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"stone-edge":44,"thund\
er":44,"focus-punch":45,"mega-kick":45,"overheat":45,"stealth-rock":45,"final-gambit":48,"bulk-up":5\
0,"rain-dance":50,"sunny-day":50,"dynamic-punch":54,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"58":{"bite":1,"covet":1,"embe\
r":1,"leer":1,"roar":1,"double-kick":10,"morning-sun":10,"thrash":10,"flame-wheel":12,"mud-slap":15,\
"aerial-ace":18,"dragon-breath":18,"incinerate":18,"swift":18,"thunder-fang":18,"reversal":19,"agili\
ty":20,"dragon-rage":20,"fire-spin":20,"rage":20,"rock-smash":20,"fire-fang":21,"bide":25,"charm":25\
,"facade":25,"flame-charge":25,"hidden-power":25,"rest":25,"scary-face":25,"dig":26,"headbutt":26,"c\
runch":28,"flame-burst":28,"flamethrower":30,"heat-wave":30,"protect":30,"strength":30,"take-down":3\
0,"play-rough":35,"reflect":35,"body-slam":36,"thief":36,"wild-charge":36,"flare-blitz":38,"outrage"\
:38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"will-o-wisp":40,"close-combat":44,"doub\
le-edge":44,"fire-blast":44,"iron-tail":44,"overheat":45,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"59":{"bite":1,"covet":1,"e\
mber":1,"extreme-speed":1,"leer":1,"roar":1,"double-kick":10,"morning-sun":10,"thrash":10,"flame-whe\
el":12,"mud-slap":15,"aerial-ace":18,"dragon-breath":18,"incinerate":18,"swift":18,"thunder-fang":18\
,"reversal":19,"agility":20,"dragon-rage":20,"fire-spin":20,"rage":20,"rock-smash":20,"teleport":20,\
"fire-fang":21,"bide":25,"bulldoze":25,"charm":25,"facade":25,"flame-charge":25,"hidden-power":25,"r\
est":25,"scary-face":25,"scorching-sands":25,"dig":26,"headbutt":26,"crunch":28,"flame-burst":28,"fl\
amethrower":30,"heat-wave":30,"hyper-voice":30,"iron-head":30,"protect":30,"strength":30,"take-down"\
:30,"play-rough":35,"reflect":35,"body-slam":36,"dragon-pulse":36,"thief":36,"wild-charge":36,"flare\
-blitz":38,"outrage":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"will-o-wisp":40,"cl\
ose-combat":44,"double-edge":44,"fire-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"supe\
rpower":44,"giga-impact":45,"overheat":45,"sunny-day":50,"attract":20,"captivate":20,"heat-crash":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"60":{"bubble":1,"hypnosis":1,"water-gun":\
1,"pound":4,"mind-reader":10,"mist":10,"splash":10,"mud-shot":12,"double-slap":15,"bubble-beam":18,"\
bulldoze":18,"icy-wind":18,"rain-dance":18,"swift":18,"water-pulse":18,"defense-curl":20,"mud-slap":\
20,"rage":20,"whirlpool":20,"body-slam":21,"bide":25,"facade":25,"hidden-power":25,"rest":25,"dig":2\
6,"dive":26,"headbutt":26,"low-kick":26,"scald":26,"waterfall":26,"liquidation":30,"muddy-water":30,\
"protect":30,"psywave":30,"belly-drum":31,"haze":35,"earth-power":36,"hydro-pump":36,"ice-beam":36,"\
psychic":36,"surf":36,"take-down":36,"thief":36,"amnesia":38,"double-team":40,"endure":40,"substitut\
e":40,"toxic":40,"blizzard":44,"focus-punch":45,"snowscape":50,"double-edge":54,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"61":{"bubble":1,"h\
ypnosis":1,"water-gun":1,"pound":4,"mind-reader":10,"mist":10,"splash":10,"mud-shot":12,"double-slap\
":15,"bubble-beam":18,"bulldoze":18,"icy-wind":18,"rain-dance":18,"swift":18,"water-pulse":18,"defen\
se-curl":20,"mud-slap":20,"rage":20,"whirlpool":20,"body-slam":21,"bide":25,"counter":25,"facade":25\
,"fissure":25,"hidden-power":25,"mega-kick":25,"mega-punch":25,"rest":25,"rock-smash":25,"seismic-to\
ss":25,"strength":25,"brick-break":26,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"low-kick":26,\
"scald":26,"waterfall":26,"liquidation":30,"muddy-water":30,"protect":30,"psywave":30,"belly-drum":3\
1,"haze":35,"earth-power":36,"hydro-pump":36,"ice-beam":36,"psychic":36,"surf":36,"take-down":36,"th\
ief":36,"amnesia":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"earthqua\
ke":44,"focus-punch":45,"snowscape":50,"double-edge":54,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"62":{"bubble":1,"circle-throw":1,"dynamic-\
punch":1,"hypnosis":1,"water-gun":1,"pound":4,"mind-reader":10,"mist":10,"splash":10,"mud-shot":12,"\
double-slap":15,"bubble-beam":18,"bulldoze":18,"icy-wind":18,"rain-dance":18,"swift":18,"water-pulse\
":18,"defense-curl":20,"mud-slap":20,"rage":20,"vacuum-wave":20,"whirlpool":20,"body-slam":21,"bide"\
:25,"counter":25,"facade":25,"fissure":25,"hidden-power":25,"knock-off":25,"mega-kick":25,"mega-punc\
h":25,"payback":25,"rest":25,"rock-smash":25,"rock-tomb":25,"seismic-toss":25,"strength":25,"brick-b\
reak":26,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"low-kick":26,"poison-jab":26,"rock-slide":\
26,"scald":26,"waterfall":26,"liquidation":30,"muddy-water":30,"protect":30,"psywave":30,"reversal":\
30,"belly-drum":31,"haze":35,"high-horsepower":35,"scary-face":35,"taunt":35,"work-up":35,"earth-pow\
er":36,"hydro-pump":36,"ice-beam":36,"psychic":36,"surf":36,"take-down":36,"thief":36,"amnesia":38,"\
double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"close-combat":44,"earthquake":\
44,"focus-blast":44,"hyper-beam":44,"focus-punch":45,"giga-impact":45,"bulk-up":50,"snowscape":50,"d\
ouble-edge":54,"superpower":57,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"63":{"teleport":1,"confusion":5,"barrier":10,"knock-off":10,"gravit\
y":15,"signal-beam":15,"swift":18,"flash":20,"rage":20,"bide":25,"charge-beam":25,"facade":25,"hidde\
n-power":25,"rest":25,"shock-wave":25,"dazzling-gleam":26,"fire-punch":26,"headbutt":26,"ice-punch":\
26,"psyshock":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"mega-punch":\
30,"protect":30,"psywave":30,"seismic-toss":30,"counter":35,"dream-eater":35,"dynamic-punch":35,"lig\
ht-screen":35,"psychic-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"energy-\
ball":36,"psychic":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"nightmare":40,"substit\
ute":40,"toxic":40,"double-edge":44,"iron-tail":44,"calm-mind":45,"focus-punch":45,"mega-kick":45,"z\
ap-cannon":45,"rain-dance":50,"sunny-day":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"64":\
{"teleport":1,"confusion":5,"barrier":10,"knock-off":10,"gravity":15,"signal-beam":15,"disable":16,"\
future-sight":16,"hypnosis":16,"kinesis":16,"night-shade":16,"psybeam":16,"psycho-cut":16,"swift":18\
,"flash":20,"rage":20,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"recover":25,"rest":2\
5,"shock-wave":25,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"psyshoc\
k":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"mega-punch":30,"protect\
":30,"psywave":30,"seismic-toss":30,"counter":35,"dream-eater":35,"dynamic-punch":35,"light-screen":\
35,"psychic-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"energy-ball":36,"p\
sychic":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"to\
xic":40,"double-edge":44,"iron-tail":44,"calm-mind":45,"focus-punch":45,"mega-kick":45,"zap-cannon":\
45,"rain-dance":50,"sunny-day":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"65":{"teleport"\
:1,"confusion":5,"barrier":10,"knock-off":10,"gravity":15,"signal-beam":15,"disable":16,"future-sigh\
t":16,"hypnosis":16,"kinesis":16,"night-shade":16,"psybeam":16,"psycho-cut":16,"swift":18,"flash":20\
,"rage":20,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"recover":25,"rest":25,"shock-wa\
ve":25,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"psyshock":26,"shad\
ow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"mega-punch":30,"protect":30,"psywa\
ve":30,"seismic-toss":30,"counter":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"psychic\
-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"energy-ball":36,"psychic":36,\
"take-down":36,"thief":36,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"do\
uble-edge":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"calm-mind":45,"focus-punch":45,"giga-\
impact":45,"mega-kick":45,"nasty-plot":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"magic-room\
":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"66":{"bullet-punch":1,"karate-chop":1,"leer":1,"low-kick":1,\
"rock-smash":1,"tackle":1,"focus-energy":3,"bide":8,"meditate":10,"rolling-kick":10,"seismic-toss":1\
2,"vacuum-wave":15,"knock-off":16,"bulldoze":18,"incinerate":18,"rock-tomb":18,"comet-punch":20,"mud\
-slap":20,"rage":20,"scary-face":20,"brick-break":21,"mach-punch":22,"bulk-up":25,"facade":25,"hidde\
n-power":25,"payback":25,"rest":25,"smack-down":25,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch\
":26,"poison-jab":26,"rock-slide":26,"thunder-punch":26,"strength":29,"mega-punch":30,"protect":30,"\
reversal":30,"counter":35,"light-screen":35,"work-up":35,"body-slam":36,"flamethrower":36,"take-down\
":36,"thief":36,"cross-chop":37,"double-edge":38,"superpower":38,"double-team":40,"endure":40,"subst\
itute":40,"toxic":40,"close-combat":43,"dynamic-punch":44,"earthquake":44,"fire-blast":44,"focus-bla\
st":44,"focus-punch":45,"mega-kick":45,"fissure":50,"rain-dance":50,"sunny-day":50,"brutal-swing":14\
,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"67":{"bullet-punch":1,"karate-chop":1,"leer":1,"low-kick":1,"rock-smash":1,"tackle":1,"focus-ener\
gy":3,"bide":8,"meditate":10,"rolling-kick":10,"seismic-toss":12,"vacuum-wave":15,"knock-off":16,"bu\
lldoze":18,"incinerate":18,"rock-tomb":18,"comet-punch":20,"mud-slap":20,"rage":20,"scary-face":20,"\
brick-break":21,"mach-punch":22,"bulk-up":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"s\
mack-down":25,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"rock-slide":26,\
"thunder-punch":26,"strength":29,"mega-punch":30,"protect":30,"reversal":30,"counter":35,"light-scre\
en":35,"work-up":35,"body-slam":36,"flamethrower":36,"take-down":36,"thief":36,"cross-chop":37,"doub\
le-edge":38,"superpower":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"close-combat":4\
3,"dynamic-punch":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"focus-punch":45,"mega-kick":4\
5,"fissure":50,"rain-dance":50,"sunny-day":50,"brutal-swing":14,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"68":{"bullet-punch":1,"karate-chop\
":1,"leer":1,"low-kick":1,"rock-smash":1,"tackle":1,"focus-energy":3,"bide":8,"meditate":10,"rolling\
-kick":10,"seismic-toss":12,"vacuum-wave":15,"knock-off":16,"bulldoze":18,"incinerate":18,"rock-tomb\
":18,"comet-punch":20,"mud-slap":20,"rage":20,"rock-blast":20,"scary-face":20,"brick-break":21,"mach\
-punch":22,"assurance":25,"bulk-up":25,"cross-poison":25,"facade":25,"hidden-power":25,"payback":25,\
"rest":25,"smack-down":25,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"roc\
k-slide":26,"thunder-punch":26,"strength":29,"mega-punch":30,"protect":30,"reversal":30,"counter":35\
,"high-horsepower":35,"light-screen":35,"work-up":35,"body-slam":36,"flamethrower":36,"take-down":36\
,"thief":36,"cross-chop":37,"double-edge":38,"superpower":38,"double-team":40,"endure":40,"substitut\
e":40,"toxic":40,"close-combat":43,"dynamic-punch":44,"earthquake":44,"fire-blast":44,"focus-blast":\
44,"hyper-beam":44,"stone-edge":44,"focus-punch":45,"giga-impact":45,"mega-kick":45,"fissure":50,"ra\
in-dance":50,"sunny-day":50,"brutal-swing":14,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"69":{"growth":1,"vine-whip":1,"synthesis":10,"acid":\
12,"sleep-powder":13,"bind":8,"poison-powder":15,"stun-spore":17,"bullet-seed":20,"flash":20,"mega-d\
rain":20,"rage":20,"razor-leaf":22,"magical-leaf":23,"bide":25,"cut":25,"facade":25,"hidden-power":2\
5,"pounce":25,"rest":25,"venoshock":25,"giga-drain":26,"headbutt":26,"poison-jab":26,"sucker-punch":\
26,"toxic-spikes":26,"knock-off":27,"lunge":30,"protect":30,"seed-bomb":30,"slam":30,"leech-life":33\
,"grassy-terrain":35,"reflect":35,"energy-ball":36,"sludge-bomb":36,"take-down":36,"thief":36,"doubl\
e-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"solar-beam":44,"leaf-storm":48,"\
sunny-day":50,"swords-dance":50,"power-whip":52,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":15,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"70":{"growth":1,"vine-whip":1,"synthesis":10,"acid\
":12,"sleep-powder":13,"bind":8,"poison-powder":15,"stun-spore":17,"bullet-seed":20,"flash":20,"mega\
-drain":20,"rage":20,"bug-bite":21,"morning-sun":21,"swift":21,"razor-leaf":22,"magical-leaf":23,"bi\
de":25,"cut":25,"facade":25,"hidden-power":25,"pounce":25,"rest":25,"venoshock":25,"giga-drain":26,"\
headbutt":26,"poison-jab":26,"sucker-punch":26,"toxic-spikes":26,"knock-off":27,"lunge":30,"protect"\
:30,"seed-bomb":30,"slam":30,"leech-life":33,"grassy-terrain":35,"reflect":35,"body-slam":36,"energy\
-ball":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"t\
oxic":40,"double-edge":44,"solar-beam":44,"leaf-storm":48,"sunny-day":50,"swords-dance":50,"power-wh\
ip":52,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":15,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"71":{"growth":1,"vine-whip":1,"synthesis":10,"acid":12,"sleep-powder":13,"bind":8,"poison-p\
owder":15,"stun-spore":17,"bullet-seed":20,"flash":20,"mega-drain":20,"rage":20,"bug-bite":21,"morni\
ng-sun":21,"swift":21,"razor-leaf":22,"magical-leaf":23,"bide":25,"cut":25,"facade":25,"hidden-power\
":25,"pounce":25,"rest":25,"scary-face":25,"venoshock":25,"giga-drain":26,"headbutt":26,"poison-jab"\
:26,"sucker-punch":26,"toxic-spikes":26,"knock-off":27,"lunge":30,"protect":30,"seed-bomb":30,"slam"\
:30,"leech-life":33,"grassy-terrain":35,"reflect":35,"body-slam":36,"energy-ball":36,"sludge-bomb":3\
6,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44\
,"hyper-beam":44,"leaf-blade":44,"solar-beam":44,"giga-impact":45,"leaf-storm":48,"sunny-day":50,"sw\
ords-dance":50,"power-whip":52,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":15,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"72":{"acid":1,"poison-sting":1,"rapid-spin":1,"water-gun":1,"supers\
onic":4,"bubble":6,"mirror-coat":10,"water-pulse":11,"toxic-spikes":13,"bind":8,"aurora-beam":18,"bu\
bble-beam":18,"flip-turn":18,"hex":18,"icy-wind":18,"mud-shot":18,"swift":18,"mega-drain":20,"rage":\
20,"screech":20,"whirlpool":20,"bide":25,"cross-poison":25,"cut":25,"facade":25,"hidden-power":25,"k\
nock-off":25,"payback":25,"poison-jab":25,"pounce":25,"rest":25,"venoshock":25,"barrier":26,"dazzlin\
g-gleam":26,"dive":26,"giga-drain":26,"headbutt":26,"scald":26,"waterfall":26,"liquidation":30,"mudd\
y-water":30,"protect":30,"surf":30,"acid-armor":32,"confuse-ray":35,"haze":35,"reflect":35,"ice-beam\
":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"hydro-pump":40,"substi\
tute":40,"toxic":40,"blizzard":44,"double-edge":44,"rain-dance":50,"snowscape":50,"swords-dance":50,\
"brutal-swing":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"73":{"acid":1,"poison-sting":1,"rapid-spin":1,"water-gun":1,"supersonic":4,"bubb\
le":6,"mirror-coat":10,"water-pulse":11,"toxic-spikes":13,"bind":8,"aurora-beam":18,"bubble-beam":18\
,"flip-turn":18,"hex":18,"icy-wind":18,"mud-shot":18,"swift":18,"mega-drain":20,"rage":20,"screech":\
20,"whirlpool":20,"bide":25,"cross-poison":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,\
"payback":25,"poison-jab":25,"pounce":25,"rest":25,"venoshock":25,"barrier":26,"dazzling-gleam":26,"\
dive":26,"giga-drain":26,"headbutt":26,"scald":26,"waterfall":26,"giga-impact":30,"liquidation":30,"\
muddy-water":30,"protect":30,"reflect-type":30,"scary-face":30,"surf":30,"acid-armor":32,"confuse-ra\
y":35,"haze":35,"reflect":35,"ice-beam":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":\
40,"endure":40,"hydro-pump":40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"hyper-beam\
":44,"rain-dance":50,"snowscape":50,"swords-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"74":{"defense-curl":1,"dyn\
amic-punch":1,"rollout":1,"tackle":1,"sand-attack":3,"sandstorm":4,"bide":6,"rock-polish":6,"mud-sla\
p":9,"rock-throw":9,"flail":10,"bulldoze":12,"harden":12,"stealth-rock":12,"iron-defense":15,"ancien\
t-power":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"smack-down":18,"mean-look":20,"rage":20,"r\
ock-smash":20,"rock-slide":21,"self-destruct":21,"rock-blast":22,"facade":25,"hidden-power":25,"rest\
":25,"scary-face":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"sucker-punch":26,"thun\
der-punch":26,"earthquake":30,"mega-punch":30,"protect":30,"seismic-toss":30,"strength":30,"take-dow\
n":30,"counter":35,"high-horsepower":35,"body-slam":36,"earth-power":36,"flamethrower":36,"double-ed\
ge":38,"stone-edge":39,"double-team":40,"endure":40,"substitute":40,"toxic":40,"explosion":41,"fire-\
blast":44,"superpower":44,"focus-punch":45,"gyro-ball":45,"fissure":50,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"75":{"defens\
e-curl":1,"dynamic-punch":1,"rollout":1,"tackle":1,"sand-attack":3,"sandstorm":4,"bide":6,"rock-poli\
sh":6,"mud-slap":9,"rock-throw":9,"flail":10,"bulldoze":12,"harden":12,"stealth-rock":12,"iron-defen\
se":15,"ancient-power":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"smack-down":18,"mean-look":2\
0,"rage":20,"rock-smash":20,"rock-slide":21,"self-destruct":21,"rock-blast":22,"facade":25,"hidden-p\
ower":25,"iron-head":25,"rest":25,"scary-face":25,"brick-break":26,"dig":26,"fire-punch":26,"headbut\
t":26,"sucker-punch":26,"thunder-punch":26,"earthquake":30,"mega-punch":30,"protect":30,"seismic-tos\
s":30,"strength":30,"take-down":30,"counter":35,"high-horsepower":35,"body-slam":36,"earth-power":36\
,"flamethrower":36,"double-edge":38,"stone-edge":39,"double-team":40,"endure":40,"substitute":40,"to\
xic":40,"explosion":41,"fire-blast":44,"focus-blast":44,"superpower":44,"focus-punch":45,"gyro-ball"\
:45,"fissure":50,"sunny-day":50,"attract":20,"captivate":20,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"76":{"defense-curl":1,"dynamic-punch":1,"rollout":1,"tackle":1,"sa\
nd-attack":3,"sandstorm":4,"bide":6,"rock-polish":6,"mud-slap":9,"rock-throw":9,"flail":10,"bulldoze\
":12,"harden":12,"stealth-rock":12,"iron-defense":15,"ancient-power":18,"incinerate":18,"mud-shot":1\
8,"rock-tomb":18,"smack-down":18,"fury-cutter":20,"mean-look":20,"rage":20,"roar":20,"rock-smash":20\
,"rock-slide":21,"self-destruct":21,"rock-blast":22,"facade":25,"hidden-power":25,"iron-head":25,"re\
st":25,"scary-face":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"sucker-punch":26,"th\
under-punch":26,"earthquake":30,"mega-punch":30,"protect":30,"seismic-toss":30,"strength":30,"take-d\
own":30,"counter":35,"high-horsepower":35,"body-slam":36,"earth-power":36,"flamethrower":36,"double-\
edge":38,"stone-edge":39,"double-team":40,"endure":40,"substitute":40,"toxic":40,"explosion":41,"fir\
e-blast":44,"focus-blast":44,"hyper-beam":44,"superpower":44,"focus-punch":45,"giga-impact":45,"gyro\
-ball":45,"mega-kick":45,"fissure":50,"sunny-day":50,"attract":20,"captivate":20,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"77":{"ember":1,"growl":1,"quick-attack":1,"ta\
ckle":1,"tail-whip":1,"morning-sun":10,"thrash":10,"flame-wheel":13,"double-kick":15,"flame-charge":\
15,"stomp":17,"incinerate":18,"swift":18,"agility":20,"rage":20,"hypnosis":21,"fire-spin":24,"bide":\
25,"charm":25,"facade":25,"hidden-power":25,"low-kick":10,"rest":25,"headbutt":26,"mystical-fire":26\
,"protect":30,"strength":30,"take-down":30,"high-horsepower":35,"reflect":35,"body-slam":36,"flameth\
rower":36,"heat-wave":36,"play-rough":36,"wild-charge":36,"double-edge":38,"fire-blast":38,"double-t\
eam":40,"endure":40,"substitute":40,"toxic":40,"will-o-wisp":40,"bounce":42,"iron-tail":44,"solar-be\
am":44,"overheat":45,"flare-blitz":46,"horn-drill":50,"sunny-day":50,"attract":20,"captivate":10,"return":35,"frustration":35,"natural-gift":25},"78":{"ember":1,"growl":1,"qui\
ck-attack":1,"tackle":1,"tail-whip":1,"morning-sun":10,"thrash":10,"flame-wheel":13,"double-kick":15\
,"flame-charge":15,"stomp":17,"incinerate":18,"swift":18,"agility":20,"rage":20,"hypnosis":21,"fire-\
spin":24,"bide":25,"charm":25,"facade":25,"hidden-power":25,"low-kick":10,"rest":25,"headbutt":26,"m\
ystical-fire":26,"protect":30,"strength":30,"take-down":30,"high-horsepower":35,"reflect":35,"body-s\
lam":36,"flamethrower":36,"heat-wave":36,"play-rough":36,"wild-charge":36,"double-edge":38,"fire-bla\
st":38,"double-team":40,"endure":40,"fury-attack":40,"giga-impact":40,"megahorn":40,"pay-day":40,"po\
ison-jab":40,"scorching-sands":40,"smart-strike":40,"substitute":40,"swords-dance":40,"toxic":40,"wi\
ll-o-wisp":40,"bounce":42,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"overheat":45,"flare-blitz"\
:46,"horn-drill":50,"sunny-day":50,"attract":20,"captivate":10,"return":35,"frustration":35,"natural-gift":25},"79":{"belly-drum":1,"confusion":1,"future-sight":1,"tackle":1,"\
yawn":1,"growl":3,"water-gun":6,"aqua-tail":15,"disable":15,"signal-beam":15,"bubble-beam":18,"bulld\
oze":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"psybeam":18,"stomp":18,"swift":18,"water-pulse"\
:18,"flash":20,"mean-look":20,"mud-slap":20,"pay-day":20,"rage":20,"teleport":20,"whirlpool":20,"hea\
dbutt":21,"zen-headbutt":24,"bide":25,"facade":25,"hidden-power":25,"dig":26,"dive":26,"psyshock":26\
,"scald":26,"shadow-ball":26,"tri-attack":26,"waterfall":26,"amnesia":27,"liquidation":30,"protect":\
30,"psywave":30,"rest":30,"strength":30,"surf":30,"slack-off":33,"dream-eater":35,"hydro-pump":35,"l\
ight-screen":35,"psychic-terrain":35,"reflect":35,"thunder-wave":35,"body-slam":36,"flamethrower":36\
,"ice-beam":36,"psychic":36,"take-down":36,"double-team":40,"endure":40,"nightmare":40,"substitute":\
40,"toxic":40,"rain-dance":42,"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"iron-t\
ail":44,"calm-mind":45,"zap-cannon":45,"fissure":50,"snowscape":50,"sunny-day":50,"trick-room":55,"w\
onder-room":55,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"80":{"belly-drum":1,"confusion":1,"future-sight":1,"tackle":1,"yawn":1,"growl":3,"w\
ater-gun":6,"aqua-tail":15,"disable":15,"signal-beam":15,"bubble-beam":18,"bulldoze":18,"icy-wind":1\
8,"incinerate":18,"mud-shot":18,"psybeam":18,"stomp":18,"swift":18,"water-pulse":18,"flash":20,"mean\
-look":20,"mud-slap":20,"pay-day":20,"rage":20,"teleport":20,"whirlpool":20,"headbutt":21,"zen-headb\
utt":24,"bide":25,"facade":25,"hidden-power":25,"dig":26,"dive":26,"psyshock":26,"scald":26,"shadow-\
ball":26,"tri-attack":26,"waterfall":26,"amnesia":27,"liquidation":30,"protect":30,"psywave":30,"res\
t":30,"strength":30,"surf":30,"slack-off":33,"dream-eater":35,"hydro-pump":35,"light-screen":35,"psy\
chic-terrain":35,"reflect":35,"thunder-wave":35,"body-slam":36,"flamethrower":36,"ice-beam":36,"psyc\
hic":36,"take-down":36,"aerial-ace":37,"ancient-power":37,"brick-break":37,"counter":37,"dynamic-pun\
ch":37,"focus-punch":37,"fury-cutter":37,"giga-impact":37,"ice-punch":37,"iron-defense":37,"mega-kic\
k":37,"mega-punch":37,"muddy-water":37,"power-gem":37,"rock-smash":37,"seismic-toss":37,"withdraw":3\
7,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"rain-dance":42,"blizzard":\
44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,\
"calm-mind":45,"nasty-plot":45,"zap-cannon":45,"fissure":50,"snowscape":50,"sunny-day":50,"trick-roo\
m":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"81":{"supersonic":1,"tackle":1,"thunder-shock":1,"thunder-wave":7,"sonic-bo\
om":11,"electro-ball":12,"light-screen":13,"signal-beam":15,"gyro-ball":16,"electroweb":18,"spark":1\
8,"flash":20,"rage":20,"rollout":20,"teleport":20,"screech":24,"bide":25,"charge-beam":25,"facade":2\
5,"flash-cannon":25,"hidden-power":25,"rest":25,"shock-wave":25,"volt-switch":25,"headbutt":26,"lock\
-on":27,"iron-head":30,"protect":30,"thunderbolt":30,"swift":33,"charge":35,"confuse-ray":35,"electr\
ic-terrain":35,"iron-defense":35,"reflect":35,"discharge":36,"take-down":36,"wild-charge":36,"double\
-team":40,"endure":40,"substitute":40,"toxic":40,"thunder":43,"double-edge":44,"explosion":44,"steel\
-beam":45,"zap-cannon":45,"gravity":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"82":{"superso\
nic":1,"tackle":1,"thunder-shock":1,"thunder-wave":7,"sonic-boom":11,"electro-ball":12,"light-screen\
":13,"signal-beam":15,"gyro-ball":16,"electroweb":18,"spark":18,"flash":20,"rage":20,"rollout":20,"t\
eleport":20,"screech":24,"bide":25,"charge-beam":25,"facade":25,"flash-cannon":25,"hidden-power":25,\
"rest":25,"shock-wave":25,"volt-switch":25,"headbutt":26,"lock-on":27,"giga-impact":30,"iron-head":3\
0,"protect":30,"thunderbolt":30,"tri-attack":30,"swift":33,"charge":35,"confuse-ray":35,"electric-te\
rrain":35,"iron-defense":35,"reflect":35,"discharge":36,"take-down":36,"wild-charge":36,"double-team\
":40,"endure":40,"substitute":40,"toxic":40,"thunder":43,"double-edge":44,"explosion":44,"hyper-beam\
":44,"steel-beam":45,"zap-cannon":45,"gravity":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"83\
":{"covet":1,"fury-cutter":1,"leer":1,"peck":1,"poison-jab":1,"quick-attack":1,"sand-attack":1,"focu\
s-energy":4,"fury-attack":7,"aerial-ace":9,"cut":9,"knock-off":9,"final-gambit":10,"flail":10,"gust"\
:10,"steel-wing":12,"razor-leaf":13,"last-resort":15,"twister":15,"swift":18,"slash":19,"mud-slap":2\
0,"rage":20,"air-cutter":21,"agility":22,"swords-dance":23,"bide":25,"facade":25,"hidden-power":25,"\
rest":25,"headbutt":26,"u-turn":26,"protect":30,"air-slash":31,"brutal-swing":24,"reflect":35,"whirl\
wind":35,"work-up":35,"body-slam":36,"fly":36,"heat-wave":36,"take-down":36,"thief":36,"brave-bird":\
38,"defog":40,"double-team":40,"endure":40,"roost":40,"substitute":40,"toxic":40,"close-combat":44,"\
double-edge":44,"iron-tail":44,"sky-attack":45,"sunny-day":50,"leaf-blade":55,"night-slash":33,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"84"\
:{"feint-attack":1,"growl":1,"peck":1,"quick-attack":5,"leer":8,"rage":8,"fury-attack":9,"pursuit":9\
,"flail":10,"haze":10,"supersonic":10,"air-cutter":15,"wing-attack":15,"aerial-ace":18,"assurance":1\
8,"swift":18,"mud-slap":20,"tri-attack":21,"agility":22,"bide":25,"facade":25,"hidden-power":25,"kno\
ck-off":25,"low-kick":25,"rest":25,"steel-wing":25,"headbutt":26,"drill-peck":27,"protect":30,"sword\
s-dance":32,"reflect":35,"whirlwind":35,"work-up":35,"body-slam":36,"fly":36,"take-down":36,"thief":\
36,"jump-kick":38,"double-team":40,"endure":40,"lunge":40,"roost":40,"substitute":40,"toxic":40,"thr\
ash":43,"brave-bird":44,"double-edge":44,"sky-attack":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"pluck":14,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"85":{"fein\
t-attack":1,"growl":1,"peck":1,"quick-attack":5,"leer":8,"rage":8,"fury-attack":9,"pursuit":9,"flail\
":10,"haze":10,"supersonic":10,"air-cutter":15,"wing-attack":15,"aerial-ace":18,"assurance":18,"swif\
t":18,"mud-slap":20,"tri-attack":21,"agility":22,"bide":25,"facade":25,"hidden-power":25,"knock-off"\
:25,"low-kick":25,"rest":25,"steel-wing":25,"headbutt":26,"drill-peck":27,"protect":30,"giga-impact"\
:31,"payback":31,"pounce":31,"scary-face":31,"taunt":31,"swords-dance":32,"reflect":35,"whirlwind":3\
5,"work-up":35,"body-slam":36,"fly":36,"take-down":36,"thief":36,"jump-kick":38,"double-team":40,"en\
dure":40,"lunge":40,"roost":40,"substitute":40,"toxic":40,"thrash":43,"brave-bird":44,"double-edge":\
44,"hyper-beam":44,"sky-attack":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"pluck":14,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"86":{"headbutt":1,"growl":3,"cha\
rm":7,"water-gun":7,"disable":10,"lick":10,"peck":10,"perish-song":10,"signal-beam":10,"icy-wind":11\
,"aqua-jet":12,"aurora-beam":16,"ice-shard":16,"bubble-beam":18,"flip-turn":18,"water-pulse":18,"ici\
cle-spear":20,"pay-day":20,"rage":20,"rest":20,"whirlpool":20,"bide":25,"facade":25,"hidden-power":2\
5,"smart-strike":25,"slam":26,"muddy-water":30,"protect":30,"strength":30,"take-down":32,"waterfall"\
:32,"haze":35,"hydro-pump":35,"body-slam":36,"surf":36,"thief":36,"ice-beam":37,"double-team":40,"en\
dure":40,"substitute":40,"toxic":40,"dive":41,"aqua-tail":43,"blizzard":44,"iron-tail":44,"megahorn"\
:44,"double-edge":50,"horn-drill":50,"rain-dance":50,"snowscape":53,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"87":{"headbutt":1,"growl":3,"c\
harm":7,"water-gun":7,"disable":10,"lick":10,"peck":10,"perish-song":10,"signal-beam":10,"icy-wind":\
11,"aqua-jet":12,"aurora-beam":16,"ice-shard":16,"bubble-beam":18,"flip-turn":18,"water-pulse":18,"i\
cicle-spear":20,"pay-day":20,"rage":20,"rest":20,"whirlpool":20,"bide":25,"facade":25,"hidden-power"\
:25,"smart-strike":25,"slam":26,"muddy-water":30,"protect":30,"strength":30,"take-down":32,"waterfal\
l":32,"alluring-voice":34,"giga-impact":34,"knock-off":34,"liquidation":34,"sheer-cold":34,"haze":35\
,"hydro-pump":35,"body-slam":36,"play-rough":36,"surf":36,"thief":36,"ice-beam":37,"double-team":40,\
"endure":40,"substitute":40,"toxic":40,"dive":41,"aqua-tail":43,"blizzard":44,"hyper-beam":44,"iron-\
tail":44,"megahorn":44,"double-edge":50,"horn-drill":50,"rain-dance":50,"snowscape":53,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"88":{"disab\
le":1,"mean-look":1,"poison-gas":1,"pound":1,"harden":4,"mud-slap":7,"lick":10,"shadow-punch":10,"sl\
udge":13,"hex":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"smog":18,"mega-drain":20,"rage":20,"\
bide":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"scary-face":25,"shock-wave":25,"venos\
hock":25,"dig":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"rock\
-slide":26,"screech":26,"shadow-ball":26,"thunder-punch":26,"toxic":26,"zen-headbutt":26,"protect":3\
0,"sludge-bomb":30,"strength":30,"acid-armor":34,"confuse-ray":35,"dynamic-punch":35,"haze":35,"taun\
t":35,"body-slam":36,"flamethrower":36,"self-destruct":36,"take-down":36,"thief":36,"thunderbolt":36\
,"double-team":40,"endure":40,"pain-split":40,"substitute":40,"explosion":44,"fire-blast":44,"thunde\
r":44,"zap-cannon":45,"memento":48,"rain-dance":50,"sandstorm":50,"sunny-day":50,"attract":20,"captivate":20,"minimize":12,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"89":{"disable":1,\
"mean-look":1,"poison-gas":1,"pound":1,"harden":4,"mud-slap":7,"lick":10,"shadow-punch":10,"sludge":\
13,"hex":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"smog":18,"mega-drain":20,"rage":20,"bide":\
25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"scary-face":25,"shock-wave":25,"venoshock":\
25,"dig":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"rock-slide\
":26,"screech":26,"shadow-ball":26,"thunder-punch":26,"toxic":26,"zen-headbutt":26,"protect":30,"slu\
dge-bomb":30,"strength":30,"acid-armor":34,"confuse-ray":35,"dynamic-punch":35,"haze":35,"taunt":35,\
"body-slam":36,"flamethrower":36,"self-destruct":36,"take-down":36,"thief":36,"thunderbolt":36,"bric\
k-break":38,"dark-pulse":38,"focus-punch":38,"giga-impact":38,"knock-off":38,"lunge":38,"moonblast":\
38,"rock-smash":38,"swift":38,"toxic-spikes":38,"double-team":40,"endure":40,"pain-split":40,"substi\
tute":40,"explosion":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"thunder":44,"zap-cannon":4\
5,"memento":48,"rain-dance":50,"sandstorm":50,"sunny-day":50,"attract":20,"captivate":20,"minimize":12,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"90":{"rapid-spin":1,"tackle":1,"water\
-gun":1,"withdraw":1,"ice-shard":8,"icicle-spear":8,"supersonic":8,"leer":9,"barrier":10,"twineedle"\
:10,"protect":16,"whirlpool":16,"aurora-beam":17,"bubble-beam":18,"icy-wind":18,"mud-shot":18,"swift\
":18,"water-pulse":18,"rage":20,"rock-blast":20,"teleport":20,"bide":25,"facade":25,"hidden-power":2\
5,"payback":25,"rest":25,"screech":25,"dive":26,"headbutt":26,"tri-attack":26,"waterfall":26,"liquid\
ation":30,"reflect":35,"spikes":35,"toxic-spikes":35,"ice-beam":36,"iron-defense":36,"self-destruct"\
:36,"surf":36,"take-down":36,"double-team":40,"endure":40,"shell-smash":40,"substitute":40,"toxic":4\
0,"blizzard":44,"double-edge":44,"explosion":44,"hydro-pump":45,"rain-dance":50,"snowscape":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"91"\
:{"icicle-crash":1,"rapid-spin":1,"tackle":1,"water-gun":1,"withdraw":1,"ice-shard":8,"icicle-spear"\
:8,"supersonic":8,"leer":9,"barrier":10,"twineedle":10,"spike-cannon":13,"signal-beam":15,"protect":\
16,"whirlpool":16,"aurora-beam":17,"bubble-beam":18,"icy-wind":18,"mud-shot":18,"swift":18,"water-pu\
lse":18,"pin-missile":20,"rage":20,"rock-blast":20,"teleport":20,"bide":25,"facade":25,"hidden-power\
":25,"payback":25,"rest":25,"scary-face":25,"screech":25,"smart-strike":25,"dive":26,"headbutt":26,"\
poison-jab":26,"tri-attack":26,"waterfall":26,"liquidation":30,"light-screen":35,"reflect":35,"spike\
s":35,"toxic-spikes":35,"body-slam":36,"ice-beam":36,"iron-defense":36,"self-destruct":36,"surf":36,\
"take-down":36,"double-team":40,"endure":40,"shell-smash":40,"substitute":40,"toxic":40,"blizzard":4\
4,"double-edge":44,"explosion":44,"hyper-beam":44,"giga-impact":45,"hydro-pump":45,"rain-dance":50,"\
snowscape":50,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"92":{"astonish":1,"confuse-ray":1,"hypnosis":1,"lick":1,"night-shade":1,"smog":1,"po\
ison-gas":6,"confusion":8,"mean-look":8,"disable":10,"perish-song":10,"reflect-type":10,"hex":11,"pa\
yback":12,"will-o-wisp":14,"knock-off":15,"icy-wind":18,"venoshock":18,"sucker-punch":19,"mega-drain\
":20,"rage":20,"toxic":21,"bide":25,"facade":25,"hidden-power":25,"rest":25,"scary-face":25,"dazzlin\
g-gleam":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"shadow-bal\
l":26,"thunder-punch":26,"dark-pulse":28,"dream-eater":28,"protect":30,"psywave":30,"destiny-bond":3\
3,"haze":35,"taunt":35,"energy-ball":36,"psychic":36,"self-destruct":36,"sludge-bomb":36,"thief":36,\
"thunderbolt":36,"double-team":40,"endure":40,"pain-split":40,"substitute":40,"nightmare":41,"explos\
ion":44,"thunder":44,"nasty-plot":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"trick-room":55,\
"wonder-room":55,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"93":{"astonish":1,"confuse-ray":1,"hypnosis":1,"lick":1,"night-shade":1,"smog":1,\
"poison-gas":6,"confusion":8,"mean-look":8,"disable":10,"perish-song":10,"reflect-type":10,"hex":11,\
"payback":12,"will-o-wisp":14,"knock-off":15,"icy-wind":18,"venoshock":18,"sucker-punch":19,"mega-dr\
ain":20,"rage":20,"toxic":21,"bide":25,"facade":25,"hidden-power":25,"rest":25,"scary-face":25,"shad\
ow-claw":25,"shadow-punch":25,"toxic-spikes":25,"dazzling-gleam":26,"fire-punch":26,"giga-drain":26,\
"headbutt":26,"ice-punch":26,"poison-jab":26,"shadow-ball":26,"thunder-punch":26,"dark-pulse":28,"dr\
eam-eater":28,"protect":30,"psywave":30,"destiny-bond":33,"haze":35,"taunt":35,"energy-ball":36,"pha\
ntom-force":36,"psychic":36,"self-destruct":36,"sludge-bomb":36,"thief":36,"thunderbolt":36,"double-\
team":40,"endure":40,"pain-split":40,"substitute":40,"nightmare":41,"explosion":44,"focus-blast":44,\
"thunder":44,"nasty-plot":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"trick-room":55,"wonder-\
room":55,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"94":{"astonish":1,"confuse-ray":1,"hypnosis":1,"lick":1,"night-shade":1,"smog":1,"poison-\
gas":6,"confusion":8,"mean-look":8,"disable":10,"perish-song":10,"reflect-type":10,"hex":11,"payback\
":12,"will-o-wisp":14,"knock-off":15,"icy-wind":18,"venoshock":18,"sucker-punch":19,"mega-drain":20,\
"rage":20,"rock-smash":20,"toxic":21,"bide":25,"facade":25,"hidden-power":25,"rest":25,"scary-face":\
25,"shadow-claw":25,"shadow-punch":25,"toxic-spikes":25,"brick-break":26,"dazzling-gleam":26,"fire-p\
unch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"shadow-ball":26,"thunder-punc\
h":26,"dark-pulse":28,"dream-eater":28,"mega-punch":30,"protect":30,"psywave":30,"seismic-toss":30,"\
strength":30,"destiny-bond":33,"counter":35,"dynamic-punch":35,"haze":35,"taunt":35,"thunder-wave":3\
5,"body-slam":36,"energy-ball":36,"phantom-force":36,"psychic":36,"self-destruct":36,"sludge-bomb":3\
6,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"pain-split":40,"substitut\
e":40,"nightmare":41,"double-edge":44,"explosion":44,"focus-blast":44,"hyper-beam":44,"thunder":44,"\
focus-punch":45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"zap-cannon":45,"rain-dance":50,"sun\
ny-day":50,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"95":{"bind":1,"harden":1,"rock-throw":1,"rollout":1,"s\
creech":1,"tackle":1,"smack-down":4,"stealth-rock":5,"rock-polish":8,"defense-curl":10,"flail":10,"r\
age":10,"rock-tomb":10,"bulldoze":11,"dragon-breath":12,"twister":15,"ancient-power":18,"dragon-tail\
":18,"rock-slide":18,"dig":20,"gyro-ball":20,"mean-look":20,"mud-slap":20,"roar":20,"rock-blast":20,\
"rock-smash":20,"sandstorm":22,"bide":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"scary\
-face":25,"scorching-sands":25,"slam":25,"flash-cannon":26,"headbutt":26,"iron-head":30,"protect":30\
,"strength":30,"high-horsepower":34,"dragon-dance":35,"earthquake":35,"taunt":35,"body-slam":36,"dra\
gon-pulse":36,"earth-power":36,"self-destruct":36,"take-down":36,"iron-tail":38,"double-team":40,"en\
dure":40,"substitute":40,"toxic":40,"explosion":44,"double-edge":45,"stone-edge":46,"fissure":50,"su\
nny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"96":{"hypnosis":1,"pound":1,"disable":4,"confusion":9,"barrier":10,"\
psycho-cut":10,"headbutt":13,"poison-gas":13,"magic-room":15,"signal-beam":15,"meditate":18,"night-s\
hade":18,"swift":18,"flash":20,"rage":20,"teleport":20,"psybeam":21,"bide":25,"draining-kiss":25,"fa\
cade":25,"hidden-power":25,"knock-off":25,"low-kick":25,"rest":25,"brick-break":26,"dazzling-gleam":\
26,"fire-punch":26,"ice-punch":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"mind-reader":\
29,"zen-headbutt":29,"mega-punch":30,"protect":30,"psywave":30,"seismic-toss":30,"psychic":31,"count\
er":35,"dynamic-punch":35,"haze":35,"light-screen":35,"psychic-terrain":35,"reflect":35,"taunt":35,"\
thunder-wave":35,"body-slam":36,"nasty-plot":36,"take-down":36,"thief":36,"double-team":40,"dream-ea\
ter":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"double-edge":44,"focus-blast":44,"cal\
m-mind":45,"focus-punch":45,"future-sight":45,"mega-kick":45,"psyshock":45,"zap-cannon":45,"rain-dan\
ce":50,"sunny-day":50,"trick-room":55,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"97":{"hypnosis":1,"pound":1,"disable":4,"confusion":9,"barri\
er":10,"psycho-cut":10,"headbutt":13,"poison-gas":13,"magic-room":15,"signal-beam":15,"meditate":18,\
"night-shade":18,"swift":18,"flash":20,"rage":20,"teleport":20,"psybeam":21,"bide":25,"draining-kiss\
":25,"facade":25,"hidden-power":25,"knock-off":25,"low-kick":25,"rest":25,"brick-break":26,"confuse-\
ray":26,"dazzling-gleam":26,"fire-punch":26,"giga-impact":26,"hex":26,"ice-punch":26,"scary-face":26\
,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"mind-reader":29,"zen-headbutt":29,"mega-punch"\
:30,"protect":30,"psywave":30,"seismic-toss":30,"psychic":31,"counter":35,"dynamic-punch":35,"haze":\
35,"light-screen":35,"psychic-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"\
nasty-plot":36,"take-down":36,"thief":36,"double-team":40,"dream-eater":40,"endure":40,"nightmare":4\
0,"substitute":40,"toxic":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"calm-mind":45,"focus\
-punch":45,"future-sight":45,"mega-kick":45,"psyshock":45,"zap-cannon":45,"rain-dance":50,"sunny-day\
":50,"trick-room":55,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"98":{"bubble":1,"leer":1,"water-gun":1,"harden":4,"metal-claw":8,"haze":10,"k\
nock-off":10,"mud-shot":12,"bubble-beam":15,"protect":16,"ancient-power":18,"icy-wind":18,"rock-tomb\
":18,"water-pulse":18,"fury-cutter":20,"mud-slap":20,"rage":20,"rock-smash":20,"whirlpool":20,"stomp\
":23,"bide":25,"cut":25,"facade":25,"guillotine":25,"hidden-power":25,"rest":25,"brick-break":26,"di\
g":26,"dive":26,"headbutt":26,"rock-slide":26,"scald":26,"slash":26,"x-scissor":26,"flail":29,"liqui\
dation":30,"strength":30,"slam":32,"agility":35,"amnesia":35,"crabhammer":35,"iron-defense":35,"body\
-slam":36,"ice-beam":36,"surf":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute\
":40,"swords-dance":40,"toxic":40,"blizzard":44,"double-edge":44,"superpower":44,"rain-dance":50,"sn\
owscape":50,"night-slash":20,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"99":{"bubble":1,"leer":1,"water-gun":1,"harden":4,"metal-claw":8,"haz\
e":10,"knock-off":10,"brutal-swing":28,"mud-shot":12,"bubble-beam":15,"protect":16,"ancient-power":1\
8,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"fury-cutter":20,"mud-slap":20,"rage":20,"rock-smash\
":20,"whirlpool":20,"stomp":23,"bide":25,"cut":25,"facade":25,"guillotine":25,"hidden-power":25,"res\
t":25,"brick-break":26,"dig":26,"dive":26,"headbutt":26,"rock-slide":26,"scald":26,"slash":26,"x-sci\
ssor":26,"giga-impact":28,"high-horsepower":28,"hydro-pump":28,"flail":29,"liquidation":30,"strength\
":30,"slam":32,"agility":35,"amnesia":35,"crabhammer":35,"iron-defense":35,"body-slam":36,"ice-beam"\
:36,"surf":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"swords-dance":\
40,"toxic":40,"blizzard":44,"double-edge":44,"hyper-beam":44,"superpower":44,"rain-dance":50,"snowsc\
ape":50,"night-slash":20,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"100":{"charge":1,"screech":1,"tackle":1,"light-screen":3,"sonic-boom":4,"thunder-shock":4,\
"spark":9,"rollout":11,"swift":14,"signal-beam":15,"charge-beam":16,"electroweb":18,"flash":20,"rage\
":20,"teleport":20,"electro-ball":22,"bide":25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":\
25,"volt-switch":25,"headbutt":26,"sucker-punch":26,"self-destruct":27,"protect":30,"thunderbolt":31\
,"agility":35,"electric-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"take-down":36,"thief"\
:36,"wild-charge":36,"discharge":37,"mirror-coat":38,"double-team":40,"endure":40,"gyro-ball":40,"su\
bstitute":40,"toxic":40,"double-edge":44,"thunder":44,"zap-cannon":45,"explosion":46,"rain-dance":50\
,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"101":{"charge":1,"screech":1,"tackle":1,"light-screen":3,"sonic-boom":4,"thunder-shock":4,"spark"\
:9,"rollout":11,"swift":14,"signal-beam":15,"charge-beam":16,"electroweb":18,"flash":20,"rage":20,"t\
eleport":20,"electro-ball":22,"bide":25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"vol\
t-switch":25,"headbutt":26,"sucker-punch":26,"self-destruct":27,"giga-impact":30,"protect":30,"scary\
-face":30,"thunderbolt":31,"agility":35,"electric-terrain":35,"reflect":35,"taunt":35,"thunder-wave"\
:35,"take-down":36,"thief":36,"wild-charge":36,"discharge":37,"mirror-coat":38,"double-team":40,"end\
ure":40,"gyro-ball":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"supercell-slam":\
44,"thunder":44,"zap-cannon":45,"explosion":46,"rain-dance":50,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"102":{"absorb":1,"barrage":1,"hypno\
sis":1,"reflect":5,"leech-seed":10,"moonlight":10,"confusion":14,"gravity":15,"mega-drain":15,"stun-\
spore":16,"bullet-seed":17,"ancient-power":18,"poison-powder":18,"flash":20,"mean-look":20,"rage":20\
,"rollout":20,"sleep-powder":20,"teleport":20,"bide":25,"facade":25,"hidden-power":25,"rest":25,"syn\
thesis":25,"headbutt":26,"psyshock":26,"zen-headbutt":26,"psybeam":27,"protect":30,"psywave":30,"see\
d-bomb":30,"strength":30,"dream-eater":35,"egg-bomb":35,"giga-drain":35,"grassy-terrain":35,"light-s\
creen":35,"energy-ball":36,"self-destruct":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-tea\
m":40,"endure":40,"extrasensory":40,"nightmare":40,"substitute":40,"toxic":40,"solar-beam":42,"doubl\
e-edge":44,"explosion":44,"leaf-storm":45,"psychic":47,"sunny-day":50,"swords-dance":50,"trick-room"\
:55,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":37},"103":{"absorb":1,"barrage":1,"growth":1,"hypnosis":1,"stomp":1,"wood-hammer":1,"reflect":5,"le\
ech-seed":10,"moonlight":10,"confusion":14,"gravity":15,"mega-drain":15,"stun-spore":16,"bullet-seed\
":17,"ancient-power":18,"poison-powder":18,"flash":20,"mean-look":20,"rage":20,"rollout":20,"sleep-p\
owder":20,"teleport":20,"bide":25,"bulldoze":25,"facade":25,"hidden-power":25,"low-kick":25,"magical\
-leaf":25,"psycho-cut":25,"rest":25,"synthesis":25,"headbutt":26,"psyshock":26,"zen-headbutt":26,"ps\
ybeam":27,"protect":30,"psywave":30,"seed-bomb":30,"strength":30,"dream-eater":35,"egg-bomb":35,"gig\
a-drain":35,"grassy-terrain":35,"light-screen":35,"psychic-terrain":35,"body-slam":36,"energy-ball":\
36,"self-destruct":36,"sludge-bomb":36,"take-down":36,"thief":36,"power-whip":38,"double-team":40,"e\
ndure":40,"extrasensory":40,"nightmare":40,"substitute":40,"toxic":40,"solar-beam":42,"double-edge":\
44,"earthquake":44,"explosion":44,"hyper-beam":44,"calm-mind":45,"future-sight":45,"giga-impact":45,\
"leaf-storm":45,"psychic":47,"sunny-day":50,"swords-dance":50,"trick-room":55,"attract":20,"captivate":20,"grass-knot":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"104":{"belly-drum":1\
,"bone-club":1,"growl":1,"iron-head":1,"mud-slap":1,"tackle":1,"tail-whip":2,"leer":6,"double-kick":\
10,"perish-song":10,"headbutt":11,"fury-cutter":15,"knock-off":15,"focus-energy":17,"aerial-ace":18,\
"ancient-power":18,"bubble-beam":18,"bulldoze":18,"icy-wind":18,"incinerate":18,"rage":18,"rock-tomb\
":18,"swift":18,"rock-smash":20,"water-gun":20,"bonemerang":21,"bide":25,"facade":25,"hidden-power":\
25,"low-kick":25,"rest":25,"scorching-sands":25,"screech":25,"smack-down":25,"brick-break":26,"dig":\
26,"fire-punch":26,"rock-slide":26,"thunder-punch":26,"bone-rush":29,"mega-punch":30,"protect":30,"s\
eismic-toss":30,"strength":30,"thrash":30,"counter":35,"dynamic-punch":35,"iron-defense":35,"body-sl\
am":36,"earth-power":36,"flamethrower":36,"ice-beam":36,"take-down":36,"thief":36,"double-edge":38,"\
double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"earthquake":44,"fire-blast":44\
,"iron-tail":44,"focus-punch":45,"mega-kick":45,"stealth-rock":45,"fissure":50,"sandstorm":50,"sunny\
-day":50,"swords-dance":50,"brutal-swing":29,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"105":{"belly-drum":1,"bone-club":1,"growl":1,"iron-he\
ad":1,"mud-slap":1,"tackle":1,"tail-whip":2,"leer":6,"double-kick":10,"perish-song":10,"headbutt":11\
,"fury-cutter":15,"knock-off":15,"focus-energy":17,"aerial-ace":18,"ancient-power":18,"bubble-beam":\
18,"bulldoze":18,"icy-wind":18,"incinerate":18,"rage":18,"rock-tomb":18,"swift":18,"rock-smash":20,"\
water-gun":20,"bonemerang":21,"bide":25,"facade":25,"hidden-power":25,"low-kick":25,"rest":25,"scorc\
hing-sands":25,"screech":25,"smack-down":25,"brick-break":26,"dig":26,"fire-punch":26,"rock-slide":2\
6,"thunder-punch":26,"giga-impact":28,"sing":28,"bone-rush":29,"mega-punch":30,"protect":30,"seismic\
-toss":30,"strength":30,"thrash":30,"counter":35,"dynamic-punch":35,"iron-defense":35,"body-slam":36\
,"earth-power":36,"flamethrower":36,"ice-beam":36,"take-down":36,"thief":36,"double-edge":38,"double\
-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"earthquake":44,"fire-blast":44,"focu\
s-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"stone-edge":44,"focus-punch":45,"mega-kick"\
:45,"stealth-rock":45,"fissure":50,"sandstorm":50,"sunny-day":50,"swords-dance":50,"brutal-swing":29\
,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"106":{"focus-energy":1,"tackle":1,"bullet-punch":10,"counter":10,"mach-punch":10,"mind-reader":10\
,"pursuit":10,"rapid-spin":10,"covet":15,"seismic-toss":15,"bulldoze":18,"hidden-power":18,"swift":1\
8,"double-kick":20,"jump-kick":20,"meditate":20,"mud-slap":20,"rage":20,"reversal":20,"rock-smash":2\
0,"rolling-kick":20,"sucker-punch":20,"vacuum-wave":20,"blaze-kick":24,"bide":25,"facade":25,"knock-\
off":25,"low-kick":25,"rest":25,"rock-tomb":25,"scary-face":25,"aura-sphere":26,"brick-break":26,"he\
adbutt":26,"poison-jab":26,"rock-slide":26,"lunge":30,"mega-punch":30,"protect":30,"strength":30,"dy\
namic-punch":35,"taunt":35,"work-up":35,"body-slam":36,"bounce":36,"take-down":36,"thief":36,"close-\
combat":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"earthquake":44,\
"focus-blast":44,"high-jump-kick":44,"stone-edge":44,"superpower":44,"focus-punch":45,"giga-impact":\
45,"mega-kick":45,"bulk-up":50,"rain-dance":50,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"107":{"focus-energ\
y":1,"tackle":1,"bullet-punch":10,"counter":10,"mach-punch":10,"mind-reader":10,"pursuit":10,"rapid-\
spin":10,"covet":15,"seismic-toss":15,"bulldoze":18,"hidden-power":18,"swift":18,"agility":20,"comet\
-punch":20,"focus-punch":20,"leer":20,"mud-slap":20,"rage":20,"rock-smash":20,"vacuum-wave":20,"fire\
-punch":24,"ice-punch":24,"thunder-punch":24,"bide":25,"dizzy-punch":25,"facade":25,"knock-off":25,"\
low-kick":25,"rest":25,"rock-tomb":25,"scary-face":25,"aura-sphere":26,"brick-break":26,"headbutt":2\
6,"poison-jab":26,"rock-slide":26,"mega-punch":30,"protect":30,"reversal":30,"strength":30,"sky-uppe\
rcut":32,"dynamic-punch":35,"taunt":35,"work-up":35,"body-slam":36,"take-down":36,"thief":36,"close-\
combat":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"earthquake":44,\
"focus-blast":44,"high-jump-kick":44,"stone-edge":44,"giga-impact":45,"mega-kick":45,"bulk-up":50,"r\
ain-dance":50,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"108":{"belly-drum":1,"defense-curl":1,"lick":1,"sup\
ersonic":1,"tackle":1,"rest":6,"rollout":6,"stomp":7,"acid":10,"bulldoze":11,"knock-off":13,"aqua-ta\
il":15,"disable":15,"bubble-beam":18,"dragon-tail":18,"icy-wind":18,"incinerate":18,"rock-tomb":18,"\
water-pulse":18,"zen-headbutt":18,"mud-slap":20,"rage":20,"rock-smash":20,"water-gun":20,"whirlpool"\
:20,"bide":25,"bind":1,"cut":25,"facade":25,"hidden-power":25,"shock-wave":25,"brick-break":26,"dig"\
:26,"fire-punch":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26\
,"slam":29,"mega-punch":30,"muddy-water":30,"protect":30,"seismic-toss":30,"strength":30,"amnesia":3\
5,"counter":35,"dream-eater":35,"dynamic-punch":35,"hydro-pump":35,"screech":35,"work-up":35,"body-s\
lam":36,"flamethrower":36,"ice-beam":36,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"double\
-edge":38,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"thrash":40,"toxic":40,"giga-i\
mpact":43,"blizzard":44,"earthquake":44,"fire-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam":\
44,"thunder":44,"focus-punch":45,"mega-kick":45,"power-whip":45,"fissure":50,"rain-dance":50,"sandst\
orm":50,"sunny-day":50,"swords-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"terrain-pulse":25,"return":35,"frustration":35,"natural-gift":25},"109":{"poison-gas":1,"smog":1,"tackle":\
1,"smokescreen":7,"psywave":10,"assurance":12,"self-destruct":17,"incinerate":18,"psybeam":18,"sludg\
e":18,"flash":20,"rage":20,"rollout":20,"haze":24,"bide":25,"facade":25,"hidden-power":25,"payback":\
25,"rest":25,"scary-face":25,"screech":25,"shock-wave":25,"venoshock":25,"dark-pulse":26,"headbutt":\
26,"shadow-ball":26,"gyro-ball":29,"protect":30,"toxic":30,"sludge-bomb":32,"taunt":35,"toxic-spikes\
":35,"body-slam":36,"flamethrower":36,"take-down":36,"thief":36,"thunderbolt":36,"destiny-bond":40,"\
double-team":40,"endure":40,"pain-split":40,"substitute":40,"will-o-wisp":40,"explosion":41,"fire-bl\
ast":44,"thunder":44,"memento":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"110":{"poison-gas\
":1,"smog":1,"tackle":1,"smokescreen":7,"psywave":10,"assurance":12,"self-destruct":17,"incinerate":\
18,"psybeam":18,"sludge":18,"flash":20,"rage":20,"rollout":20,"haze":24,"bide":25,"facade":25,"hidde\
n-power":25,"payback":25,"rest":25,"scary-face":25,"screech":25,"shock-wave":25,"venoshock":25,"dark\
-pulse":26,"headbutt":26,"shadow-ball":26,"gyro-ball":29,"protect":30,"toxic":30,"sludge-bomb":32,"g\
iga-impact":35,"heat-wave":35,"taunt":35,"toxic-spikes":35,"body-slam":36,"flamethrower":36,"take-do\
wn":36,"thief":36,"thunderbolt":36,"destiny-bond":40,"double-team":40,"endure":40,"pain-split":40,"s\
ubstitute":40,"will-o-wisp":40,"explosion":41,"fire-blast":44,"hyper-beam":44,"thunder":44,"memento"\
:45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"111":{"horn-attack":1,"reversal":1,"sand-attack\
":1,"tackle":1,"tail-whip":1,"fury-attack":5,"smack-down":5,"bulldoze":6,"stomp":8,"scary-face":9,"c\
ounter":10,"crush-claw":10,"pursuit":10,"thrash":10,"rock-smash":11,"aqua-tail":15,"ancient-power":1\
8,"fire-fang":18,"ice-fang":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"stealth-r\
ock":18,"thunder-fang":18,"rock-throw":19,"mud-slap":20,"rage":20,"roar":20,"rollout":20,"rock-blast\
":23,"bide":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"rock-slide":25,"scorching-sands\
":25,"shock-wave":25,"smart-strike":25,"crunch":26,"dig":26,"headbutt":26,"poison-jab":26,"protect":\
30,"strength":30,"take-down":31,"high-horsepower":34,"rock-polish":35,"body-slam":36,"dragon-pulse":\
36,"earth-power":36,"flamethrower":36,"ice-beam":36,"thief":36,"thunderbolt":36,"horn-drill":37,"meg\
ahorn":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"stone-edge":41,"double-edge":43,"\
blizzard":44,"fire-blast":44,"iron-tail":44,"supercell-slam":44,"superpower":44,"thunder":44,"earthq\
uake":45,"zap-cannon":45,"fissure":50,"leer":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"sword\
s-dance":50,"giga-impact":52,"attract":20,"captivate":20,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"112":{"horn-attack":1,"reversal":1,"sand-attack":1,"tackle":1,"tail-w\
hip":1,"fury-attack":5,"smack-down":5,"bulldoze":6,"stomp":8,"scary-face":9,"counter":10,"crush-claw\
":10,"pursuit":10,"thrash":10,"rock-smash":11,"aqua-tail":15,"ancient-power":18,"fire-fang":18,"ice-\
fang":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"stealth-rock":18,"thunder-fang"\
:18,"rock-throw":19,"mud-slap":20,"rage":20,"roar":20,"rollout":20,"rock-blast":23,"bide":25,"facade\
":25,"hidden-power":25,"payback":25,"rest":25,"rock-slide":25,"scorching-sands":25,"shock-wave":25,"\
smart-strike":25,"crunch":26,"dig":26,"headbutt":26,"poison-jab":26,"protect":30,"strength":30,"take\
-down":31,"high-horsepower":34,"rock-polish":35,"body-slam":36,"dragon-pulse":36,"earth-power":36,"f\
lamethrower":36,"ice-beam":36,"thief":36,"thunderbolt":36,"horn-drill":37,"megahorn":38,"double-team\
":40,"endure":40,"substitute":40,"toxic":40,"stone-edge":41,"brick-break":42,"bubble-beam":42,"cut":\
42,"dragon-tail":42,"dynamic-punch":42,"fire-punch":42,"focus-punch":42,"fury-cutter":42,"hydro-pump\
":42,"ice-punch":42,"iron-defense":42,"mean-look":42,"mega-kick":42,"mega-punch":42,"pay-day":42,"se\
ismic-toss":42,"shadow-claw":42,"surf":42,"thunder-punch":42,"water-gun":42,"whirlpool":42,"double-e\
dge":43,"blizzard":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"\
supercell-slam":44,"superpower":44,"thunder":44,"earthquake":45,"zap-cannon":45,"fissure":50,"leer":\
50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"swords-dance":50,"giga-impact":52,"brutal-swing":4\
2,"attract":20,"captivate":20,"heavy-slam":25,"heat-crash":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"113":{"charm":1,"pound":1,"tackle":1,"defense-curl":4,"disarming-voice":6,"sweet-kiss":8,"counte\
r":10,"last-resort":10,"seismic-toss":10,"double-slap":15,"growl":15,"mud-slap":15,"rollout":15,"tai\
l-whip":15,"covet":16,"sing":16,"draining-kiss":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"\
water-pulse":18,"flash":20,"rage":20,"rock-smash":20,"teleport":20,"water-gun":20,"bide":25,"bubble-\
beam":25,"bulldoze":25,"calm-mind":25,"charge-beam":25,"facade":25,"rest":25,"rock-tomb":25,"shock-w\
ave":25,"swift":25,"brick-break":26,"dazzling-gleam":26,"fire-punch":26,"headbutt":26,"ice-punch":26\
,"present":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,\
"mega-punch":30,"protect":30,"psywave":30,"strength":30,"soft-boiled":34,"dream-eater":35,"dynamic-p\
unch":35,"egg-bomb":35,"electric-terrain":35,"light-screen":35,"reflect":35,"thunder-wave":35,"work-\
up":35,"body-slam":36,"flamethrower":36,"hyper-voice":36,"ice-beam":36,"psychic":36,"take-down":36,"\
thief":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,\
"healing-wish":42,"double-edge":43,"blizzard":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"h\
yper-beam":44,"iron-tail":44,"solar-beam":44,"thunder":44,"focus-punch":45,"giga-impact":45,"mega-ki\
ck":45,"stealth-rock":45,"zap-cannon":45,"gravity":50,"rain-dance":50,"sandstorm":50,"snowscape":50,\
"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"minimize":1,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"114":{"absorb":1,"bind":1,"sleep-powder":4,"stun-spore":4,"vine-whip":7,"growth":8,\
"confusion":10,"flail":10,"poison-powder":11,"mega-drain":12,"pain-split":15,"synthesis":15,"bullet-\
seed":20,"flash":20,"morning-sun":20,"rage":20,"rock-smash":20,"ancient-power":24,"bide":25,"cut":25\
,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"headbutt":26,"knock-off":27,"energy-ball":\
30,"protect":30,"seed-bomb":30,"giga-drain":32,"reflect":35,"body-slam":36,"sludge-bomb":36,"take-do\
wn":36,"thief":36,"leech-seed":39,"double-team":40,"endure":40,"slam":40,"substitute":40,"toxic":40,\
"double-edge":44,"hyper-beam":44,"solar-beam":44,"giga-impact":45,"leaf-storm":45,"grassy-terrain":4\
8,"power-whip":48,"amnesia":49,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":33},"115":{"comet-punch":1,"leer":1,"po\
und":1,"rage":1,"tackle":1,"tail-whip":1,"growl":4,"bite":7,"crush-claw":10,"disable":10,"aqua-tail"\
:15,"covet":15,"stomp":16,"aerial-ace":18,"assurance":18,"bubble-beam":18,"bulldoze":18,"circle-thro\
w":18,"icy-wind":18,"incinerate":18,"rock-tomb":18,"water-pulse":18,"mega-punch":19,"focus-energy":2\
0,"fury-cutter":20,"mud-slap":20,"roar":20,"rock-smash":20,"sing":20,"water-gun":20,"whirlpool":20,"\
headbutt":24,"bide":25,"cut":25,"dizzy-punch":25,"facade":25,"hidden-power":25,"low-kick":25,"rest":\
25,"shadow-claw":25,"shock-wave":25,"brick-break":26,"dig":26,"fire-punch":26,"ice-punch":26,"rock-s\
lide":26,"shadow-ball":26,"thunder-punch":26,"sucker-punch":28,"protect":30,"seismic-toss":30,"stren\
gth":30,"crunch":31,"endure":34,"counter":35,"hydro-pump":35,"work-up":35,"body-slam":36,"flamethrow\
er":36,"ice-beam":36,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"outrage":38,"double-team"\
:40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus\
-blast":44,"hyper-beam":44,"iron-tail":44,"reversal":44,"solar-beam":44,"thunder":44,"focus-punch":4\
5,"giga-impact":45,"mega-kick":45,"zap-cannon":45,"fissure":50,"rain-dance":50,"sandstorm":50,"snows\
cape":50,"sunny-day":50,"last-resort":52,"dynamic-punch":54,"attract":20,"captivate":20,"terrain-pulse":25,"return":35,"frustration":35,"natural-gift":25},"116":{"bubble":1,"leer":1,"octazooka":\
1,"water-gun":1,"smokescreen":4,"disable":10,"dragon-rage":10,"flail":10,"signal-beam":10,"splash":1\
0,"twister":10,"focus-energy":14,"aurora-beam":18,"bubble-beam":18,"flip-turn":18,"icy-wind":18,"swi\
ft":18,"dragon-breath":20,"rage":20,"scale-shot":20,"whirlpool":20,"agility":23,"bide":25,"facade":2\
5,"hidden-power":25,"rest":25,"dive":26,"flash-cannon":26,"headbutt":26,"scald":26,"waterfall":27,"l\
iquidation":30,"muddy-water":30,"protect":30,"hydro-pump":35,"water-pulse":35,"bounce":36,"dragon-pu\
lse":36,"ice-beam":36,"surf":36,"take-down":36,"dragon-dance":38,"double-team":40,"endure":40,"subst\
itute":40,"toxic":40,"blizzard":44,"double-edge":44,"outrage":44,"snowscape":50,"rain-dance":55,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"11\
7":{"bubble":1,"leer":1,"octazooka":1,"water-gun":1,"smokescreen":4,"disable":10,"dragon-rage":10,"f\
lail":10,"signal-beam":10,"splash":10,"twister":10,"focus-energy":14,"aurora-beam":18,"bubble-beam":\
18,"flip-turn":18,"icy-wind":18,"swift":18,"dragon-breath":20,"rage":20,"scale-shot":20,"whirlpool":\
20,"agility":23,"bide":25,"facade":25,"hidden-power":25,"rest":25,"dive":26,"flash-cannon":26,"headb\
utt":26,"scald":26,"waterfall":27,"liquidation":30,"muddy-water":30,"protect":30,"giga-impact":32,"s\
cary-face":32,"hydro-pump":35,"water-pulse":35,"bounce":36,"dragon-pulse":36,"ice-beam":36,"surf":36\
,"take-down":36,"dragon-dance":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard"\
:44,"double-edge":44,"hyper-beam":44,"outrage":44,"snowscape":50,"rain-dance":55,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"118":{"hydro-pump\
":1,"peck":1,"tail-whip":1,"supersonic":4,"horn-attack":8,"aqua-tail":10,"haze":10,"mud-slap":10,"qu\
ick-attack":10,"signal-beam":10,"water-pulse":10,"flail":13,"fury-cutter":15,"knock-off":15,"scale-s\
hot":15,"bubble-beam":18,"flip-turn":18,"icy-wind":18,"mud-shot":18,"psybeam":18,"swift":18,"agility\
":20,"fury-attack":20,"rage":20,"water-gun":20,"whirlpool":20,"waterfall":24,"bide":25,"facade":25,"\
hidden-power":25,"rest":25,"smart-strike":25,"dive":26,"headbutt":26,"poison-jab":26,"scald":26,"mud\
dy-water":30,"protect":30,"horn-drill":34,"body-slam":36,"bounce":36,"ice-beam":36,"surf":36,"take-d\
own":36,"double-team":40,"endure":40,"megahorn":40,"substitute":40,"toxic":40,"blizzard":44,"double-\
edge":44,"rain-dance":50,"snowscape":50,"swords-dance":50,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"119":{"hydro-pump":1,"peck":1,"tail-whip\
":1,"supersonic":4,"horn-attack":8,"aqua-tail":10,"haze":10,"mud-slap":10,"quick-attack":10,"signal-\
beam":10,"water-pulse":10,"flail":13,"fury-cutter":15,"knock-off":15,"scale-shot":15,"bubble-beam":1\
8,"flip-turn":18,"icy-wind":18,"mud-shot":18,"psybeam":18,"swift":18,"agility":20,"fury-attack":20,"\
rage":20,"water-gun":20,"whirlpool":20,"waterfall":24,"bide":25,"facade":25,"hidden-power":25,"rest"\
:25,"smart-strike":25,"dive":26,"headbutt":26,"poison-jab":26,"scald":26,"muddy-water":30,"protect":\
30,"giga-impact":33,"horn-drill":34,"body-slam":36,"bounce":36,"ice-beam":36,"surf":36,"take-down":3\
6,"double-team":40,"endure":40,"megahorn":40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":\
44,"hyper-beam":44,"rain-dance":50,"snowscape":50,"swords-dance":50,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"120":{"harden":1,"tackle":1,"p\
sywave":4,"water-gun":4,"rapid-spin":7,"confuse-ray":8,"barrier":10,"recover":10,"supersonic":10,"aq\
ua-jet":12,"swift":13,"gravity":15,"pain-split":15,"rollout":15,"signal-beam":15,"twister":15,"auror\
a-beam":18,"bubble-beam":18,"flip-turn":18,"icy-wind":18,"water-pulse":18,"flash":20,"rage":20,"tele\
port":20,"whirlpool":20,"gyro-ball":24,"psybeam":24,"bide":25,"facade":25,"hidden-power":25,"rest":2\
5,"dazzling-gleam":26,"dive":26,"flash-cannon":26,"headbutt":26,"scald":26,"tri-attack":26,"waterfal\
l":26,"protect":30,"light-screen":31,"reflect":35,"reflect-type":35,"thunder-wave":35,"ice-beam":36,\
"power-gem":36,"psychic":36,"take-down":36,"thunderbolt":36,"double-team":40,"endure":40,"substitute\
":40,"toxic":40,"blizzard":44,"double-edge":44,"surf":44,"thunder":44,"hydro-pump":45,"self-destruct\
":45,"zap-cannon":45,"rain-dance":50,"snowscape":50,"attract":20,"minimize":16,"return":35,"frustration":35,"natural-gift":25},"121":{"harden":1,"tackle":1,"psywave":4,"water\
-gun":4,"rapid-spin":7,"confuse-ray":8,"barrier":10,"recover":10,"supersonic":10,"aqua-jet":12,"swif\
t":13,"gravity":15,"pain-split":15,"rollout":15,"signal-beam":15,"twister":15,"aurora-beam":18,"bubb\
le-beam":18,"flip-turn":18,"icy-wind":18,"water-pulse":18,"flash":20,"rage":20,"teleport":20,"whirlp\
ool":20,"gyro-ball":24,"psybeam":24,"ancient-power":25,"bide":25,"charge-beam":25,"facade":25,"hidde\
n-power":25,"psycho-cut":25,"rest":25,"dazzling-gleam":26,"dive":26,"flash-cannon":26,"headbutt":26,\
"psyshock":26,"scald":26,"tri-attack":26,"waterfall":26,"zen-headbutt":26,"liquidation":30,"protect"\
:30,"light-screen":31,"agility":35,"dream-eater":35,"reflect":35,"reflect-type":35,"thunder-wave":35\
,"ice-beam":36,"power-gem":36,"psychic":36,"take-down":36,"thunderbolt":36,"double-team":40,"endure"\
:40,"nightmare":40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"hyper-beam":44,"surf":\
44,"thunder":44,"giga-impact":45,"hydro-pump":45,"self-destruct":45,"zap-cannon":45,"bulk-up":50,"ra\
in-dance":50,"snowscape":50,"trick-room":55,"wonder-room":55,"attract":20,"grass-knot":25,"minimize":16,"return":35,"frustration":35,"natural-gift":25},"122":{"barrier":1,"confusion":1,"poun\
d":1,"tackle":1,"hypnosis":6,"meditate":8,"confuse-ray":10,"healing-wish":10,"double-slap":11,"iron-\
defense":11,"covet":15,"magical-leaf":15,"mud-slap":15,"psywave":15,"signal-beam":15,"hidden-power":\
18,"icy-wind":18,"zen-headbutt":18,"comet-punch":20,"flash":20,"haze":20,"mist":20,"protect":20,"rag\
e":20,"smokescreen":20,"teleport":20,"light-screen":22,"reflect":22,"aerial-ace":25,"bide":25,"charg\
e-beam":25,"charm":25,"facade":25,"payback":25,"psybeam":25,"rest":25,"shock-wave":25,"brick-break":\
26,"fire-punch":26,"headbutt":26,"ice-punch":26,"mystical-fire":26,"psyshock":26,"shadow-ball":26,"t\
hunder-punch":26,"substitute":29,"energy-ball":30,"mega-punch":30,"play-rough":30,"seismic-toss":30,\
"psychic":34,"counter":35,"dream-eater":35,"dynamic-punch":35,"psychic-terrain":35,"taunt":35,"thund\
er-wave":35,"body-slam":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"\
nightmare":40,"sucker-punch":40,"toxic":40,"calm-mind":43,"dazzling-gleam":44,"double-edge":44,"focu\
s-blast":44,"future-sight":44,"hyper-beam":44,"solar-beam":44,"thunder":44,"focus-punch":45,"giga-im\
pact":45,"mega-kick":45,"nasty-plot":45,"stealth-rock":45,"zap-cannon":45,"rain-dance":50,"sunny-day\
":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"123":{"leer":1,"quick-attack":1,"reversal":1\
,"vacuum-wave":1,"focus-energy":4,"fury-cutter":4,"silver-wind":6,"double-team":8,"pursuit":9,"count\
er":10,"aerial-ace":11,"wing-attack":12,"calm-mind":15,"agility":17,"air-slash":18,"assurance":18,"b\
ug-bite":18,"swift":18,"morning-sun":20,"rage":20,"rock-smash":20,"slash":24,"air-cutter":25,"bide":\
25,"cross-poison":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"pounce":25,"psycho-cut":\
25,"rest":25,"scary-face":25,"steel-wing":25,"struggle-bug":25,"swords-dance":25,"brick-break":26,"h\
eadbutt":26,"u-turn":26,"protect":30,"x-scissor":34,"light-screen":35,"bug-buzz":36,"take-down":36,"\
thief":36,"defog":40,"endure":40,"roost":40,"substitute":40,"toxic":40,"close-combat":43,"double-edg\
e":44,"hyper-beam":44,"giga-impact":45,"brutal-swing":20,"lunge":46,"rain-dance":50,"sunny-day":50,"\
night-slash":45,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"124":{"lick":1,"pound":1,"powder-snow":4,"lovely-kiss":10,"meditate":10,"wish":10,\
"confusion":12,"counter":15,"seismic-toss":15,"signal-beam":15,"covet":16,"hidden-power":18,"icy-win\
d":18,"sing":18,"water-pulse":18,"flash":20,"mud-slap":20,"charm":25,"draining-kiss":25,"facade":25,\
"payback":25,"rest":25,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"ice-punch":28,"bide":30,"br\
ick-break":30,"bubble-beam":30,"double-slap":30,"focus-punch":30,"future-sight":30,"giga-impact":30,\
"headbutt":30,"hyper-voice":30,"icicle-spear":30,"mega-punch":30,"protect":30,"psychic-terrain":30,"\
psycho-cut":30,"psywave":30,"rage":30,"screech":30,"taunt":30,"teleport":30,"water-gun":30,"psychic"\
:32,"dream-eater":35,"light-screen":35,"reflect":35,"body-slam":36,"energy-ball":36,"ice-beam":36,"s\
weet-kiss":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"mean-look":40,"nightmare":40,"\
substitute":40,"toxic":40,"perish-song":41,"double-edge":44,"dynamic-punch":44,"focus-blast":44,"hyp\
er-beam":44,"calm-mind":45,"mega-kick":45,"nasty-plot":45,"thrash":47,"blizzard":48,"rain-dance":50,\
"snowscape":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":10,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"125":{"leer":1,"quick-attack":1,"t\
hunder-shock":4,"charge":8,"barrier":10,"karate-chop":10,"meditate":10,"rolling-kick":10,"swift":12,\
"counter":15,"covet":15,"seismic-toss":15,"shock-wave":15,"signal-beam":15,"electroweb":18,"hidden-p\
ower":18,"spark":18,"thunder-wave":18,"flash":20,"mud-slap":20,"rock-smash":20,"electro-ball":22,"sc\
reech":24,"charge-beam":25,"facade":25,"knock-off":25,"rest":25,"brick-break":26,"fire-punch":26,"he\
adbutt":26,"ice-punch":26,"volt-switch":26,"thunder-punch":28,"bide":30,"bulk-up":30,"mega-punch":30\
,"protect":30,"psywave":30,"rage":30,"reflect":30,"strength":30,"teleport":30,"discharge":32,"electr\
ic-terrain":35,"taunt":35,"body-slam":36,"low-kick":36,"psychic":36,"take-down":36,"thief":36,"wild-\
charge":36,"double-team":40,"endure":40,"substitute":40,"thunderbolt":40,"toxic":40,"cross-chop":44,\
"double-edge":44,"dynamic-punch":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"light-screen":4\
4,"supercell-slam":44,"zap-cannon":44,"focus-punch":45,"mega-kick":45,"thunder":48,"rain-dance":50,"\
giga-impact":64,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"126":{"leer":1,"smog":1,"ember":4,"tackle":6,"smokescreen":8,"barrier":10,"belly-d\
rum":10,"karate-chop":10,"mach-punch":10,"counter":15,"covet":15,"fire-spin":15,"seismic-toss":15,"f\
lame-wheel":16,"feint-attack":18,"hidden-power":18,"incinerate":18,"poison-gas":18,"confuse-ray":20,\
"mud-slap":20,"rock-smash":20,"flame-burst":22,"scary-face":24,"facade":25,"flame-charge":25,"rest":\
25,"screech":25,"brick-break":26,"headbutt":26,"poison-jab":26,"thunder-punch":26,"fire-punch":28,"b\
ide":30,"giga-impact":30,"knock-off":30,"mega-punch":30,"protect":30,"psywave":30,"rage":30,"roar":3\
0,"scorching-sands":30,"strength":30,"taunt":30,"teleport":30,"sunny-day":31,"focus-energy":35,"body\
-slam":36,"heat-wave":36,"low-kick":36,"psychic":36,"take-down":36,"thief":36,"double-team":40,"endu\
re":40,"flamethrower":40,"substitute":40,"toxic":40,"will-o-wisp":40,"cross-chop":44,"double-edge":4\
4,"dynamic-punch":44,"flare-blitz":44,"focus-blast":44,"iron-tail":44,"focus-punch":45,"mega-kick":4\
5,"overheat":45,"fire-blast":48,"hyper-beam":64,"attract":20,"captivate":20,"heat-crash":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"127":{"feint-attack":1,"focus-energy":1,"harden":1\
,"tackle":1,"bind":4,"rock-smash":8,"seismic-toss":8,"flail":10,"fury-attack":10,"quick-attack":10,"\
knock-off":15,"pounce":15,"string-shot":15,"brick-break":16,"bug-bite":16,"aerial-ace":18,"bulldoze"\
:18,"circle-throw":18,"rock-tomb":18,"fury-cutter":20,"rage":20,"x-scissor":20,"bide":25,"cut":25,"f\
acade":25,"hidden-power":25,"rest":25,"smack-down":25,"struggle-bug":25,"dig":26,"headbutt":26,"rock\
-slide":26,"guillotine":30,"protect":30,"reversal":30,"swords-dance":32,"high-horsepower":35,"iron-d\
efense":35,"thrash":35,"body-slam":36,"lunge":36,"strength":36,"take-down":36,"thief":36,"double-tea\
m":40,"endure":40,"substitute":40,"toxic":40,"superpower":43,"close-combat":44,"double-edge":44,"ear\
thquake":44,"focus-blast":44,"hyper-beam":44,"outrage":44,"stone-edge":44,"focus-punch":45,"giga-imp\
act":45,"stealth-rock":45,"slash":49,"bulk-up":50,"rain-dance":50,"sunny-day":50,"brutal-swing":16,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},\
"128":{"tackle":1,"tail-whip":1,"rage":4,"work-up":5,"horn-attack":8,"payback":10,"scary-face":11,"a\
ssurance":15,"pursuit":15,"bulldoze":18,"icy-wind":18,"incinerate":18,"rock-tomb":18,"water-pulse":1\
8,"rest":19,"rock-smash":20,"whirlpool":20,"stomp":21,"leer":24,"bide":25,"facade":25,"hidden-power"\
:25,"shock-wave":25,"smart-strike":25,"dig":26,"headbutt":26,"rock-slide":26,"shadow-ball":26,"zen-h\
eadbutt":29,"iron-head":30,"protect":30,"reversal":30,"strength":30,"take-down":34,"high-horsepower"\
:35,"raging-bull":35,"body-slam":36,"flamethrower":36,"ice-beam":36,"surf":36,"thief":36,"thunderbol\
t":36,"wild-charge":36,"focus-energy":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"th\
rash":42,"blizzard":44,"close-combat":44,"earthquake":44,"fire-blast":44,"hyper-beam":44,"iron-tail"\
:44,"megahorn":44,"solar-beam":44,"stone-edge":44,"thunder":44,"zap-cannon":45,"double-edge":46,"fis\
sure":50,"horn-drill":50,"outrage":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"giga-impact":55\
,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"129":{"splash":1,"tackle":5,"facade":25,"flail":25,"hydro-pump":35,"bounce":36},"130":{"splash":1\
,"tackle":5,"bind":20,"bite":20,"dragon-rage":20,"focus-energy":20,"ice-fang":20,"leer":20,"roar":20\
,"rock-smash":20,"scale-shot":20,"scary-face":20,"thrash":20,"twister":20,"water-gun":20,"whirlpool"\
:20,"crunch":21,"rage":21,"waterfall":21,"bide":25,"bubble-beam":25,"bulldoze":25,"dragon-breath":25\
,"facade":25,"flail":25,"hidden-power":25,"icy-wind":25,"incinerate":25,"payback":25,"rest":25,"wate\
r-pulse":25,"dark-pulse":26,"dive":26,"dragon-tail":26,"headbutt":26,"scald":26,"rain-dance":28,"aqu\
a-tail":29,"muddy-water":30,"protect":30,"strength":30,"iron-head":33,"hydro-pump":35,"reflect":35,"\
taunt":35,"thunder-wave":35,"body-slam":36,"bounce":36,"dragon-dance":36,"dragon-pulse":36,"flamethr\
ower":36,"ice-beam":36,"surf":36,"take-down":36,"thunderbolt":36,"hurricane":38,"double-team":40,"en\
dure":40,"substitute":40,"toxic":40,"outrage":41,"blizzard":44,"double-edge":44,"earthquake":44,"fir\
e-blast":44,"iron-tail":44,"power-whip":44,"stone-edge":44,"thunder":44,"giga-impact":45,"zap-cannon\
":45,"hyper-beam":47,"sandstorm":50,"snowscape":50,"sunny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"131":{"future-\
sight":1,"growl":1,"sing":1,"water-gun":1,"whirlpool":1,"mist":4,"confuse-ray":7,"fissure":10,"ice-s\
hard":10,"body-slam":13,"water-pulse":14,"aqua-tail":15,"signal-beam":15,"ancient-power":18,"aurora-\
beam":18,"bubble-beam":18,"bulldoze":18,"dragon-breath":18,"icy-wind":18,"dragon-rage":20,"icicle-sp\
ear":20,"rage":20,"roar":20,"rock-smash":20,"disarming-voice":22,"mean-look":22,"rain-dance":22,"bid\
e":25,"charm":25,"facade":25,"hidden-power":25,"perish-song":25,"rest":25,"shock-wave":25,"smart-str\
ike":25,"dive":26,"headbutt":26,"waterfall":26,"zen-headbutt":26,"alluring-voice":30,"hyper-voice":3\
0,"iron-head":30,"liquidation":30,"muddy-water":30,"protect":30,"psywave":30,"strength":30,"ice-beam\
":31,"dragon-dance":35,"dream-eater":35,"haze":35,"reflect":35,"psychic":36,"take-down":36,"thunderb\
olt":36,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"double-edge":44,"ear\
thquake":44,"hyper-beam":44,"iron-tail":44,"megahorn":44,"outrage":44,"solar-beam":44,"thunder":44,"\
giga-impact":45,"surf":45,"zap-cannon":45,"hydro-pump":46,"horn-drill":50,"sheer-cold":50,"snowscape\
":50,"dragon-pulse":52,"blizzard":58,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"132":{"tackle":1,"transform":1},"133":{"covet":1,"growl":1,"s\
and-attack":1,"tackle":1,"tail-whip":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"wish\
":10,"yawn":10,"bite":17,"mud-slap":20,"pay-day":20,"rage":20,"roar":20,"bide":25,"facade":25,"hidde\
n-power":25,"rest":25,"dig":26,"headbutt":26,"shadow-ball":26,"charm":29,"alluring-voice":30,"hyper-\
voice":30,"protect":30,"take-down":30,"calm-mind":34,"reflect":35,"work-up":35,"body-slam":36,"focus\
-energy":36,"double-edge":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"last-resort":4\
1,"iron-tail":44,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"134":{"bubble":1,"covet":1,"growl":1,"sand-attack"\
:1,"tackle":1,"tail-whip":1,"water-gun":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"w\
ish":10,"yawn":10,"signal-beam":15,"bite":17,"water-pulse":17,"aurora-beam":20,"haze":20,"mud-slap":\
20,"pay-day":20,"rage":20,"roar":20,"rock-smash":20,"whirlpool":20,"acid-armor":24,"aqua-tail":25,"b\
ide":25,"bubble-beam":25,"facade":25,"flip-turn":25,"hidden-power":25,"icy-wind":25,"rest":25,"dig":\
26,"dive":26,"headbutt":26,"scald":26,"shadow-ball":26,"waterfall":26,"charm":29,"alluring-voice":30\
,"hyper-voice":30,"liquidation":30,"protect":30,"strength":30,"take-down":30,"calm-mind":34,"reflect\
":35,"taunt":35,"work-up":35,"body-slam":36,"focus-energy":36,"ice-beam":36,"surf":36,"muddy-water":\
37,"double-edge":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"last-resort":41,"mist":\
42,"blizzard":44,"hyper-beam":44,"iron-tail":44,"giga-impact":45,"hydro-pump":45,"rain-dance":50,"sn\
owscape":50,"sunny-day":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"135":{"covet":1,"growl":1,"sand-attack":1,"tackle":1,"tail-whip":1,"thu\
nder-shock":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"wish":10,"yawn":10,"signal-be\
am":15,"bite":17,"flash":20,"mud-slap":20,"pay-day":20,"rage":20,"roar":20,"rock-smash":20,"thunder-\
fang":20,"thunder-wave":20,"agility":24,"bide":25,"charge-beam":25,"electroweb":25,"facade":25,"hidd\
en-power":25,"pin-missile":25,"rest":25,"shock-wave":25,"volt-switch":25,"dig":26,"headbutt":26,"sha\
dow-ball":26,"charm":29,"alluring-voice":30,"hyper-voice":30,"protect":30,"strength":30,"take-down":\
30,"thunderbolt":30,"calm-mind":34,"charge":35,"electric-terrain":35,"light-screen":35,"reflect":35,\
"work-up":35,"body-slam":36,"focus-energy":36,"wild-charge":36,"discharge":37,"double-edge":38,"thun\
der":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"last-resort":41,"hyper-beam":44,"ir\
on-tail":44,"electro-ball":45,"giga-impact":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"136"\
:{"covet":1,"ember":1,"growl":1,"sand-attack":1,"smokescreen":1,"tackle":1,"tail-whip":1,"quick-atta\
ck":6,"double-kick":10,"flail":10,"swift":10,"wish":10,"yawn":10,"bite":17,"fire-fang":20,"mud-slap"\
:20,"pay-day":20,"rage":20,"roar":20,"rock-smash":20,"smog":20,"bide":25,"facade":25,"fire-spin":25,\
"flame-charge":25,"flame-wheel":25,"hidden-power":25,"incinerate":25,"rest":25,"scorching-sands":25,\
"dig":26,"headbutt":26,"mystical-fire":26,"shadow-ball":26,"charm":29,"scary-face":29,"alluring-voic\
e":30,"flamethrower":30,"hyper-voice":30,"protect":30,"strength":30,"take-down":30,"calm-mind":34,"r\
eflect":35,"taunt":35,"work-up":35,"body-slam":36,"focus-energy":36,"heat-wave":36,"double-edge":38,\
"flare-blitz":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"will-o-wisp":40,"last-reso\
rt":41,"leer":42,"hyper-beam":44,"iron-tail":44,"superpower":44,"fire-blast":45,"giga-impact":45,"ov\
erheat":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"137":{"confuse-ray":1,\
"sharpen":1,"tackle":1,"thunder-shock":5,"psybeam":7,"agility":9,"thunder-wave":9,"last-resort":15,"\
pain-split":15,"spark":15,"aerial-ace":18,"barrier":18,"electroweb":18,"icy-wind":18,"recover":18,"s\
wift":18,"flash":20,"rage":20,"teleport":20,"tri-attack":21,"bide":25,"charge-beam":25,"facade":25,"\
hidden-power":25,"rest":25,"shock-wave":25,"volt-switch":25,"headbutt":26,"psyshock":26,"shadow-ball\
":26,"zen-headbutt":26,"signal-beam":29,"flash-cannon":30,"protect":30,"psywave":30,"thunderbolt":30\
,"lock-on":32,"charge":35,"dream-eater":35,"reflect":35,"ice-beam":36,"psychic":36,"take-down":36,"t\
hief":36,"discharge":40,"double-team":40,"endure":40,"hyper-beam":40,"nightmare":40,"substitute":40,\
"toxic":40,"blizzard":44,"iron-tail":44,"solar-beam":44,"thunder":44,"zap-cannon":44,"giga-impact":4\
5,"double-edge":50,"gravity":50,"rain-dance":50,"self-destruct":50,"sunny-day":50,"trick-room":55,"w\
onder-room":55,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"138":{"bind":1,"spikes":1,"water-gun":1,"whirlpool":1,"withdraw":1,"rollout":5,"bit\
e":7,"haze":10,"knock-off":10,"reflect-type":10,"sand-attack":10,"supersonic":10,"leer":11,"aurora-b\
eam":18,"bubble-beam":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"rage":20,"rock-smash":20,"bi\
de":25,"facade":25,"hidden-power":25,"mud-shot":25,"rest":25,"smack-down":25,"dive":26,"headbutt":26\
,"rock-throw":26,"scald":26,"slam":26,"waterfall":26,"ancient-power":30,"muddy-water":30,"protect":3\
3,"horn-attack":34,"iron-defense":35,"reflect":35,"rock-polish":35,"toxic-spikes":35,"body-slam":36,\
"earth-power":36,"ice-beam":36,"take-down":36,"thief":36,"rock-slide":37,"double-team":40,"endure":4\
0,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"hydro-pump":44,"gyro-ball":45,"rock-bla\
st":45,"stealth-rock":45,"spike-cannon":46,"shell-smash":48,"rain-dance":50,"sandstorm":50,"snowscap\
e":50,"surf":50,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"139":{"bind":1,"spikes":1,"water-gun":1,"whirlpool":1,"withdraw":1,"rollout":5,"bi\
te":7,"haze":10,"knock-off":10,"reflect-type":10,"sand-attack":10,"supersonic":10,"leer":11,"aurora-\
beam":18,"bubble-beam":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"rage":20,"rock-smash":20,"b\
ide":25,"facade":25,"hidden-power":25,"mud-shot":25,"rest":25,"smack-down":25,"dive":26,"headbutt":2\
6,"rock-throw":26,"scald":26,"slam":26,"waterfall":26,"ancient-power":30,"muddy-water":30,"protect":\
33,"horn-attack":34,"iron-defense":35,"reflect":35,"rock-polish":35,"toxic-spikes":35,"body-slam":36\
,"earth-power":36,"ice-beam":36,"take-down":36,"thief":36,"rock-slide":37,"crunch":40,"double-team":\
40,"endure":40,"liquidation":40,"pin-missile":40,"seismic-toss":40,"substitute":40,"toxic":40,"blizz\
ard":44,"double-edge":44,"hydro-pump":44,"hyper-beam":44,"stone-edge":44,"giga-impact":45,"gyro-ball\
":45,"rock-blast":45,"stealth-rock":45,"spike-cannon":46,"shell-smash":48,"horn-drill":50,"rain-danc\
e":50,"sandstorm":50,"snowscape":50,"surf":50,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"140":{"absorb":1,"harden":1,"rapid-spin":1,"scratch"\
:1,"confuse-ray":10,"flail":10,"knock-off":10,"sand-attack":10,"leer":11,"aqua-jet":15,"mud-slap":15\
,"mud-shot":16,"aerial-ace":18,"aurora-beam":18,"bubble-beam":18,"icy-wind":18,"rock-tomb":18,"water\
-pulse":18,"rage":20,"rock-blast":20,"rock-smash":20,"rollout":20,"water-gun":20,"whirlpool":20,"bid\
e":25,"facade":25,"hidden-power":25,"rest":25,"screech":25,"smack-down":25,"dig":26,"endure":26,"gig\
a-drain":26,"headbutt":26,"scald":26,"waterfall":26,"ancient-power":30,"rock-throw":30,"iron-defense\
":35,"reflect":35,"rock-polish":35,"body-slam":36,"earth-power":36,"ice-beam":36,"mega-drain":36,"su\
rf":36,"take-down":36,"thief":36,"slash":39,"double-team":40,"substitute":40,"toxic":40,"protect":41\
,"rock-slide":42,"blizzard":44,"double-edge":44,"leech-life":45,"stealth-rock":45,"hydro-pump":49,"l\
iquidation":50,"rain-dance":50,"sandstorm":50,"snowscape":50,"stone-edge":60,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"141":{"absorb":1,"har\
den":1,"rapid-spin":1,"scratch":1,"confuse-ray":10,"flail":10,"knock-off":10,"sand-attack":10,"leer"\
:11,"aqua-jet":15,"mud-slap":15,"mud-shot":16,"aerial-ace":18,"aurora-beam":18,"bubble-beam":18,"icy\
-wind":18,"rock-tomb":18,"water-pulse":18,"rage":20,"rock-blast":20,"rock-smash":20,"rollout":20,"wa\
ter-gun":20,"whirlpool":20,"bide":25,"facade":25,"hidden-power":25,"rest":25,"screech":25,"smack-dow\
n":25,"dig":26,"endure":26,"giga-drain":26,"headbutt":26,"scald":26,"waterfall":26,"ancient-power":3\
0,"rock-throw":30,"iron-defense":35,"reflect":35,"rock-polish":35,"body-slam":36,"earth-power":36,"i\
ce-beam":36,"mega-drain":36,"surf":36,"take-down":36,"thief":36,"slash":39,"aqua-tail":40,"brick-bre\
ak":40,"cross-poison":40,"cut":40,"dive":40,"double-team":40,"flip-turn":40,"fury-cutter":40,"giga-i\
mpact":40,"low-kick":40,"mega-kick":40,"psycho-cut":40,"seismic-toss":40,"substitute":40,"toxic":40,\
"x-scissor":40,"protect":41,"rock-slide":42,"blizzard":44,"double-edge":44,"hyper-beam":44,"superpow\
er":44,"leech-life":45,"stealth-rock":45,"hydro-pump":49,"liquidation":50,"rain-dance":50,"sandstorm\
":50,"snowscape":50,"stone-edge":60,"swords-dance":63,"night-slash":40,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"142":{"agility":1,"ancient-\
power":1,"bite":1,"fire-fang":1,"ice-fang":1,"iron-head":1,"scary-face":1,"steel-wing":1,"supersonic\
":1,"thunder-fang":1,"wing-attack":1,"roar":7,"pursuit":10,"air-cutter":15,"aqua-tail":15,"twister":\
15,"aerial-ace":18,"assurance":18,"bulldoze":18,"dragon-breath":18,"incinerate":18,"rock-tomb":18,"s\
wift":18,"dragon-rage":20,"rage":20,"rock-blast":20,"rock-slide":20,"rock-smash":20,"rock-throw":21,\
"bide":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"smack-down":25,"headbutt":26,"crunch\
":30,"dragon-claw":30,"protect":30,"strength":30,"dragon-dance":35,"reflect":35,"rock-polish":35,"ta\
unt":35,"whirlwind":35,"dragon-pulse":36,"earth-power":36,"flamethrower":36,"heat-wave":36,"thief":3\
6,"defog":40,"double-team":40,"endure":40,"roost":40,"substitute":40,"take-down":40,"toxic":40,"doub\
le-edge":44,"earthquake":44,"fire-blast":44,"hurricane":44,"iron-tail":44,"sky-attack":45,"stealth-r\
ock":45,"stone-edge":45,"fly":49,"hyper-beam":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"giga\
-impact":60,"brutal-swing":20,"attract":20,"captivate":20,"sky-drop":49,"return":35,"frustration":35,"natural-gift":25},"143":{"last-resort":1,"lick":1,"rollout":1,"tackle":1,"defense-curl"\
:4,"amnesia":9,"rest":9,"counter":10,"fissure":10,"pursuit":10,"whirlwind":10,"covet":12,"bulldoze":\
15,"mean-look":15,"yawn":15,"bite":16,"hidden-power":18,"icy-wind":18,"incinerate":18,"rock-tomb":18\
,"water-pulse":18,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"screech":20,"water-gun":20,"\
whirlpool":20,"bide":25,"body-slam":25,"bubble-beam":25,"charm":25,"facade":25,"shock-wave":25,"smac\
k-down":25,"brick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"rock-\
slide":26,"seed-bomb":26,"shadow-ball":26,"thunder-punch":26,"zen-headbutt":29,"iron-head":30,"mega-\
punch":30,"protect":30,"psywave":30,"seismic-toss":30,"strength":30,"dynamic-punch":35,"reflect":35,\
"work-up":35,"flamethrower":36,"hyper-voice":36,"ice-beam":36,"psychic":36,"self-destruct":36,"surf"\
:36,"take-down":36,"thunderbolt":36,"wild-charge":36,"high-horsepower":37,"double-team":40,"endure":\
40,"substitute":40,"toxic":40,"harden":41,"belly-drum":44,"blizzard":44,"earthquake":44,"fire-blast"\
:44,"flail":44,"focus-blast":44,"hydro-pump":44,"outrage":44,"solar-beam":44,"supercell-slam":44,"su\
perpower":44,"thunder":44,"focus-punch":45,"mega-kick":45,"zap-cannon":45,"double-edge":46,"rain-dan\
ce":50,"sandstorm":50,"sunny-day":50,"hyper-beam":51,"giga-impact":57,"attract":20,"captivate":20,"heavy-slam":32,"heat-crash":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"144":{"gust":1,"ice-shard":1\
,"mist":1,"peck":1,"powder-snow":1,"roost":1,"reflect":10,"signal-beam":15,"twister":15,"leer":16,"a\
erial-ace":18,"bubble-beam":18,"icy-wind":18,"swift":18,"water-pulse":18,"agility":20,"icicle-spear"\
:20,"mud-slap":20,"rage":20,"roar":20,"rock-smash":20,"water-gun":20,"mind-reader":22,"mirror-coat":\
24,"air-cutter":25,"ancient-power":25,"bide":25,"facade":25,"hidden-power":25,"rest":25,"steel-wing"\
:25,"air-slash":26,"extrasensory":26,"headbutt":26,"u-turn":26,"ice-beam":30,"protect":30,"light-scr\
een":35,"whirlwind":35,"fly":36,"take-down":36,"hurricane":38,"defog":40,"double-team":40,"endure":4\
0,"substitute":40,"toxic":40,"brave-bird":44,"double-edge":44,"hyper-beam":44,"giga-impact":45,"rain\
-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"blizzard":51,"haze":60,"sheer-cold":70,"sky\
-attack":72,"sky-drop":25,"pluck":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"145":{"drill-peck":1,"peck":1,"roost":1,"thunder-shock":1,"thunder-wave":1,"zap-cannon\
":1,"light-screen":10,"signal-beam":15,"twister":15,"leer":16,"aerial-ace":18,"swift":18,"agility":2\
0,"flash":20,"mud-slap":20,"rage":20,"roar":20,"rock-smash":20,"air-cutter":25,"ancient-power":25,"b\
ide":25,"charge-beam":25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"steel-wing":25,"vo\
lt-switch":25,"extrasensory":26,"headbutt":26,"u-turn":26,"charge":30,"protect":30,"thunderbolt":32,\
"electric-terrain":35,"reflect":35,"whirlwind":35,"fly":36,"heat-wave":36,"take-down":36,"wild-charg\
e":36,"defog":40,"double-team":40,"endure":40,"substitute":40,"toxic":40,"brave-bird":44,"double-edg\
e":44,"hurricane":44,"hyper-beam":44,"supercell-slam":44,"discharge":45,"electro-ball":45,"giga-impa\
ct":45,"rain-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"thunder":51,"sky-attack":72,"sky-drop":25,"pluck":15,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"1\
46":{"ember":1,"fire-spin":1,"gust":1,"leer":1,"peck":1,"roost":1,"sky-attack":1,"wing-attack":1,"ag\
ility":15,"twister":15,"aerial-ace":18,"swift":18,"morning-sun":20,"mud-slap":20,"rage":20,"roar":20\
,"rock-smash":20,"endure":22,"air-slash":24,"air-cutter":25,"ancient-power":25,"bide":25,"facade":25\
,"flame-charge":25,"hidden-power":25,"rest":25,"scorching-sands":25,"steel-wing":25,"extrasensory":2\
6,"headbutt":26,"mystical-fire":26,"u-turn":26,"heat-wave":30,"incinerate":30,"protect":30,"flamethr\
ower":32,"reflect":35,"whirlwind":35,"fly":36,"take-down":36,"hurricane":38,"defog":40,"double-team"\
:40,"substitute":40,"toxic":40,"will-o-wisp":40,"brave-bird":44,"double-edge":44,"fire-blast":44,"fl\
are-blitz":44,"hyper-beam":44,"giga-impact":45,"rain-dance":50,"sandstorm":50,"sunny-day":50,"solar-\
beam":64,"overheat":65,"sky-drop":25,"pluck":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"147":{"leer":1,"tackle":1,"thunder-wave":5,"twister":5,"aqua-jet":10,"mist"\
:10,"supersonic":10,"dragon-rage":14,"bind":1,"dragon-tail":15,"bubble-beam":18,"dragon-breath":18,"\
icy-wind":18,"incinerate":18,"swift":18,"water-pulse":18,"agility":20,"fire-spin":20,"rage":20,"scal\
e-shot":20,"water-gun":20,"whirlpool":20,"slam":21,"bide":25,"facade":25,"hidden-power":25,"rest":25\
,"shock-wave":25,"extreme-speed":26,"headbutt":26,"waterfall":26,"iron-head":30,"protect":30,"aqua-t\
ail":31,"haze":35,"hydro-pump":35,"light-screen":35,"reflect":35,"body-slam":36,"dragon-pulse":36,"f\
lamethrower":36,"ice-beam":36,"surf":36,"take-down":36,"thunderbolt":36,"double-team":40,"endure":40\
,"substitute":40,"toxic":40,"outrage":42,"blizzard":44,"double-edge":44,"fire-blast":44,"iron-tail":\
44,"thunder":44,"draco-meteor":45,"dragon-dance":45,"giga-impact":45,"rain-dance":45,"zap-cannon":45\
,"hyper-beam":49,"snowscape":50,"sunny-day":50,"brutal-swing":25,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"148":{"leer":1,"tackle":1,"thunde\
r-wave":5,"twister":5,"aqua-jet":10,"mist":10,"supersonic":10,"dragon-rage":14,"bind":1,"dragon-tail\
":15,"bubble-beam":18,"dragon-breath":18,"icy-wind":18,"incinerate":18,"swift":18,"water-pulse":18,"\
agility":20,"fire-spin":20,"rage":20,"scale-shot":20,"water-gun":20,"whirlpool":20,"slam":21,"bide":\
25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"extreme-speed":26,"headbutt":26,"waterfa\
ll":26,"horn-drill":30,"iron-head":30,"protect":30,"aqua-tail":31,"haze":35,"hydro-pump":35,"light-s\
creen":35,"reflect":35,"body-slam":36,"dragon-pulse":36,"flamethrower":36,"ice-beam":36,"surf":36,"t\
ake-down":36,"thunderbolt":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"outrage":42,"\
blizzard":44,"double-edge":44,"fire-blast":44,"iron-tail":44,"thunder":44,"draco-meteor":45,"dragon-\
dance":45,"giga-impact":45,"rain-dance":45,"zap-cannon":45,"hyper-beam":49,"snowscape":50,"sunny-day\
":50,"brutal-swing":25,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"149":{"leer":1,"tackle":1,"thunder-wave":5,"twister":5,"aqua-jet":10,"mist"\
:10,"supersonic":10,"dragon-rage":14,"bind":1,"dragon-tail":15,"bubble-beam":18,"dragon-breath":18,"\
icy-wind":18,"incinerate":18,"swift":18,"water-pulse":18,"agility":20,"fire-spin":20,"rage":20,"scal\
e-shot":20,"water-gun":20,"whirlpool":20,"slam":21,"bide":25,"facade":25,"hidden-power":25,"rest":25\
,"shock-wave":25,"extreme-speed":26,"headbutt":26,"waterfall":26,"horn-drill":30,"iron-head":30,"pro\
tect":30,"aqua-tail":31,"haze":35,"hydro-pump":35,"light-screen":35,"reflect":35,"body-slam":36,"dra\
gon-pulse":36,"flamethrower":36,"ice-beam":36,"surf":36,"take-down":36,"thunderbolt":36,"double-team\
":40,"endure":40,"substitute":40,"toxic":40,"outrage":42,"blizzard":44,"double-edge":44,"fire-blast"\
:44,"iron-tail":44,"thunder":44,"draco-meteor":45,"dragon-dance":45,"giga-impact":45,"rain-dance":45\
,"zap-cannon":45,"hyper-beam":49,"snowscape":50,"sunny-day":50,"aerial-ace":55,"air-cutter":55,"air-\
slash":55,"brick-break":55,"bulldoze":55,"cut":55,"defog":55,"dive":55,"dragon-claw":55,"dynamic-pun\
ch":55,"earthquake":55,"fire-punch":55,"fly":55,"focus-blast":55,"focus-punch":55,"fury-cutter":55,"\
heat-wave":55,"hurricane":55,"ice-punch":55,"low-kick":55,"mega-kick":55,"mega-punch":55,"mud-slap":\
55,"roar":55,"rock-slide":55,"rock-smash":55,"rock-tomb":55,"roost":55,"sandstorm":55,"scary-face":5\
5,"steel-wing":55,"stone-edge":55,"strength":55,"superpower":55,"thunder-punch":55,"vacuum-wave":55,\
"whirlwind":55,"wing-attack":55,"brutal-swing":25,"attract":20,"captivate":20,"sky-drop":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"150":{"barrier":1,"confuse-ray":1,"confusion":1,\
"disable":1,"psywave":1,"swift":1,"teleport":1,"ancient-power":8,"mist":11,"aqua-tail":15,"future-si\
ght":15,"signal-beam":15,"psycho-cut":16,"aerial-ace":18,"bubble-beam":18,"bulldoze":18,"hex":18,"ic\
y-wind":18,"incinerate":18,"night-shade":18,"rock-tomb":18,"water-pulse":18,"comet-punch":20,"flash"\
:20,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"vacuum-wave":20,"water-gun":20,"psybeam":2\
2,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"knock-off":25,"low-kick":25,"rest":25,"s\
cary-face":25,"shock-wave":25,"brick-break":26,"dark-pulse":26,"dive":26,"fire-punch":26,"headbutt":\
26,"ice-punch":26,"poison-jab":26,"power-gem":26,"psyshock":26,"rock-slide":26,"shadow-ball":26,"thu\
nder-punch":26,"tri-attack":26,"zen-headbutt":26,"discharge":30,"mega-punch":30,"protect":30,"psychi\
c":30,"reversal":30,"seismic-toss":30,"strength":30,"amnesia":32,"counter":35,"dream-eater":35,"dyna\
mic-punch":35,"light-screen":35,"psychic-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body\
-slam":36,"earth-power":36,"energy-ball":36,"flamethrower":36,"ice-beam":36,"self-destruct":36,"take\
-down":36,"thunderbolt":36,"aura-sphere":40,"double-team":40,"endure":40,"nightmare":40,"substitute"\
:40,"toxic":40,"will-o-wisp":40,"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focu\
s-blast":44,"hurricane":44,"hyper-beam":44,"iron-tail":44,"recover":44,"solar-beam":44,"stone-edge":\
44,"thunder":44,"electro-ball":45,"focus-punch":45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"\
zap-cannon":45,"bulk-up":50,"gravity":50,"rain-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":5\
0,"magic-room":55,"trick-room":55,"wonder-room":55,"psystrike":72,"agility":88,"calm-mind":99,"bruta\
l-swing":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"151":{"confusion":1,"pound":1,"reflect-type":1,"transform":1,"amnesia":10,"mega-punch"\
:10,"swift":11,"aqua-tail":15,"bind":15,"covet":15,"feint-attack":15,"hypnosis":15,"last-resort":15,\
"signal-beam":15,"string-shot":15,"synthesis":15,"twister":15,"aerial-ace":18,"assurance":18,"bubble\
-beam":18,"bug-bite":18,"bulldoze":18,"dragon-breath":18,"dragon-tail":18,"electroweb":18,"fire-fang\
":18,"flip-turn":18,"hex":18,"ice-fang":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"night-shade"\
:18,"psybeam":18,"rock-tomb":18,"silver-wind":18,"thunder-fang":18,"water-pulse":18,"bullet-seed":20\
,"defense-curl":20,"dragon-rage":20,"disarming-voice":20,"fire-spin":20,"flash":20,"fury-cutter":20,\
"icicle-spear":20,"mean-look":20,"mega-drain":20,"mist":20,"mud-slap":20,"pay-day":20,"pin-missile":\
20,"rage":20,"roar":20,"rock-blast":20,"rock-smash":20,"rollout":20,"scale-shot":20,"teleport":20,"v\
acuum-wave":20,"water-gun":20,"whirlpool":20,"air-cutter":25,"bide":25,"charge-beam":25,"charm":25,"\
cross-poison":25,"cut":25,"draining-kiss":25,"facade":25,"flame-charge":25,"hidden-power":25,"knock-\
off":25,"low-kick":25,"magical-leaf":25,"metal-claw":25,"payback":25,"poison-tail":25,"pounce":25,"p\
sycho-cut":25,"rest":25,"scary-face":25,"scorching-sands":25,"screech":25,"shadow-claw":25,"shock-wa\
ve":25,"smack-down":25,"smart-strike":25,"steel-wing":25,"struggle-bug":25,"venoshock":25,"volt-swit\
ch":25,"air-slash":26,"brick-break":26,"crunch":26,"dark-pulse":26,"dazzling-gleam":26,"dig":26,"div\
e":26,"fire-punch":26,"flash-cannon":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"mystical-fire"\
:26,"poison-jab":26,"power-gem":26,"psyshock":26,"rock-slide":26,"scald":26,"shadow-ball":26,"sucker\
-punch":26,"thunder-punch":26,"tri-attack":26,"u-turn":26,"waterfall":26,"x-scissor":26,"zen-headbut\
t":26,"alluring-voice":30,"ancient-power":30,"blaze-kick":30,"dragon-claw":30,"hyper-voice":30,"iron\
-head":30,"leaf-blade":30,"leech-life":30,"liquidation":30,"lunge":30,"muddy-water":30,"protect":30,\
"psychic":30,"reversal":30,"seed-bomb":30,"seismic-toss":30,"strength":30,"psywave":33,"agility":35,\
"charge":35,"confuse-ray":35,"counter":35,"dragon-dance":35,"dream-eater":35,"dynamic-punch":35,"egg\
-bomb":35,"electric-terrain":35,"focus-energy":35,"grassy-terrain":35,"haze":35,"high-horsepower":35\
,"hydro-pump":35,"iron-defense":35,"light-screen":35,"misty-explosion":35,"psychic-terrain":35,"reflect":35,"rock-polish"\
:35,"soft-boiled":35,"spikes":35,"super-fang":35,"taunt":35,"thunder-wave":35,"toxic-spikes":35,"whi\
rlwind":35,"work-up":35,"body-slam":36,"bounce":36,"bug-buzz":36,"dragon-pulse":36,"earth-power":36,\
"energy-ball":36,"flamethrower":36,"fly":36,"heat-wave":36,"ice-beam":36,"phantom-force":36,"play-ro\
ugh":36,"self-destruct":36,"sludge-bomb":36,"surf":36,"take-down":36,"thief":36,"thunderbolt":36,"wi\
ld-charge":36,"barrier":40,"defog":40,"double-team":40,"endure":40,"nightmare":40,"pain-split":40,"r\
oost":40,"substitute":40,"toxic":40,"will-o-wisp":40,"blizzard":44,"brave-bird":44,"close-combat":44\
,"double-edge":44,"earthquake":44,"explosion":44,"fire-blast":44,"flare-blitz":44,"focus-blast":44,"\
hurricane":44,"hyper-beam":44,"iron-tail":44,"megahorn":44,"outrage":44,"power-whip":44,"solar-beam"\
:44,"stone-edge":44,"supercell-slam":44,"superpower":44,"thunder":44,"blast-burn":45,"calm-mind":45,\
"draco-meteor":45,"electro-ball":45,"focus-punch":45,"frenzy-plant":45,"future-sight":45,"giga-impac\
t":45,"gyro-ball":45,"hydro-cannon":45,"leaf-storm":45,"mega-kick":45,"overheat":45,"sky-attack":45,\
"stealth-rock":45,"steel-beam":45,"zap-cannon":45,"bulk-up":50,"fissure":50,"gravity":50,"horn-drill\
":50,"nasty-plot":50,"rain-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"swords-dance":50,\
"magic-room":55,"trick-room":55,"wonder-room":55,"aura-sphere":90,"brutal-swing":20,"attract":20,"captivate":20,"grass-knot":25,"heavy-slam":25,"heat-crash":25,"sky-drop":25,"pluck":25,"weather-ball":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"152":{"growl":\
1,"tackle":1,"razor-leaf":6,"poison-powder":9,"fury-cutter":10,"mud-slap":10,"vine-whip":10,"synthes\
is":12,"reflect":17,"ancient-power":18,"hidden-power":18,"charm":20,"counter":20,"leech-seed":20,"pr\
otect":20,"substitute":20,"swords-dance":20,"toxic":20,"giga-drain":26,"headbutt":26,"seed-bomb":26,\
"light-screen":31,"body-slam":34,"energy-ball":36,"take-down":36,"double-edge":44,"iron-tail":44,"so\
lar-beam":45},"153":{"growl":1,"tackle":1,"razor-leaf":6,"poison-powder":9,"fury-cutter":10,"mud-sla\
p":10,"vine-whip":10,"synthesis":12,"rock-smash":16,"reflect":17,"ancient-power":18,"hidden-power":1\
8,"charm":20,"counter":20,"leech-seed":20,"protect":20,"substitute":20,"swords-dance":20,"toxic":20,\
"giga-drain":26,"headbutt":26,"seed-bomb":26,"light-screen":31,"body-slam":34,"energy-ball":36,"take\
-down":36,"double-edge":44,"iron-tail":44,"solar-beam":45},"154":{"growl":1,"tackle":1,"razor-leaf":\
6,"poison-powder":9,"fury-cutter":10,"mud-slap":10,"vine-whip":10,"synthesis":12,"rock-smash":16,"re\
flect":17,"ancient-power":18,"hidden-power":18,"charm":20,"counter":20,"leech-seed":20,"protect":20,\
"substitute":20,"swords-dance":20,"toxic":20,"giga-drain":26,"headbutt":26,"seed-bomb":26,"light-scr\
een":31,"bulldoze":32,"dazzling-gleam":32,"dragon-tail":32,"zen-headbutt":32,"body-slam":34,"earth-p\
ower":36,"energy-ball":36,"take-down":36,"double-edge":44,"earthquake":44,"hyper-beam":44,"iron-tail\
":44,"outrage":44,"solar-beam":45},"155":{"leer":1,"tackle":1,"double-kick":10,"ember":10,"fire-spin\
":10,"fury-swipes":10,"mud-slap":10,"quick-attack":13,"aerial-ace":18,"fire-fang":18,"hidden-power":\
18,"incinerate":18,"flame-wheel":19,"protect":20,"roar":20,"substitute":20,"toxic":20,"will-o-wisp":\
20,"defense-curl":22,"dig":26,"extrasensory":26,"headbutt":26,"iron-head":26,"reversal":26,"zen-head\
butt":26,"flame-charge":28,"swift":31,"body-slam":36,"heat-wave":36,"play-rough":36,"take-down":36,"\
wild-charge":36,"flamethrower":40,"fire-blast":44,"flare-blitz":44,"iron-tail":44,"rollout":49,"doub\
le-edge":55},"156":{"leer":1,"tackle":1,"double-kick":10,"ember":10,"fire-spin":10,"fury-swipes":10,\
"mud-slap":10,"quick-attack":13,"fury-cutter":14,"rock-smash":14,"aerial-ace":18,"fire-fang":18,"hid\
den-power":18,"incinerate":18,"flame-wheel":19,"protect":20,"roar":20,"substitute":20,"toxic":20,"wi\
ll-o-wisp":20,"defense-curl":22,"brick-break":26,"dig":26,"extrasensory":26,"headbutt":26,"iron-head\
":26,"reversal":26,"zen-headbutt":26,"flame-charge":28,"swift":31,"body-slam":36,"heat-wave":36,"pla\
y-rough":36,"take-down":36,"wild-charge":36,"flamethrower":40,"fire-blast":44,"flare-blitz":44,"iron\
-tail":44,"rollout":49,"double-edge":55},"157":{"leer":1,"tackle":1,"double-kick":10,"ember":10,"fir\
e-spin":10,"fury-swipes":10,"mud-slap":10,"quick-attack":13,"fury-cutter":14,"rock-smash":14,"aerial\
-ace":18,"fire-fang":18,"hidden-power":18,"incinerate":18,"flame-wheel":19,"protect":20,"roar":20,"s\
ubstitute":20,"toxic":20,"will-o-wisp":20,"defense-curl":22,"brick-break":26,"dig":26,"extrasensory"\
:26,"headbutt":26,"iron-head":26,"reversal":26,"zen-headbutt":26,"flame-charge":28,"swift":31,"body-\
slam":36,"bulldoze":36,"calm-mind":36,"confuse-ray":36,"counter":36,"fire-punch":36,"heat-wave":36,"\
hex":36,"low-kick":36,"night-shade":36,"play-rough":36,"rock-slide":36,"rock-tomb":36,"shadow-ball":\
36,"take-down":36,"thunder-punch":36,"wild-charge":36,"flamethrower":40,"dynamic-punch":44,"earthqua\
ke":44,"fire-blast":44,"flare-blitz":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam"\
:44,"rollout":49,"double-edge":55},"158":{"leer":1,"scratch":1,"water-gun":6,"rage":8,"aqua-jet":10,\
"low-kick":10,"metal-claw":10,"mud-slap":10,"whirlpool":10,"bite":13,"scary-face":15,"aerial-ace":18\
,"ancient-power":18,"flip-turn":18,"hidden-power":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"\
counter":20,"ice-fang":20,"protect":20,"substitute":20,"swords-dance":20,"toxic":20,"brick-break":26\
,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"scald":26,"waterfall":26,"crunch":\
27,"slash":34,"body-slam":36,"ice-beam":36,"screech":36,"surf":36,"take-down":36,"blizzard":44,"doub\
le-edge":44,"dynamic-punch":44,"iron-tail":44,"superpower":48,"hydro-pump":50},"159":{"leer":1,"scra\
tch":1,"water-gun":6,"rage":8,"aqua-jet":10,"low-kick":10,"metal-claw":10,"mud-slap":10,"whirlpool":\
10,"bite":13,"scary-face":15,"aerial-ace":18,"ancient-power":18,"flip-turn":18,"fury-cutter":18,"hid\
den-power":18,"icy-wind":18,"roar":18,"rock-smash":18,"rock-tomb":18,"water-pulse":18,"counter":20,"\
ice-fang":20,"protect":20,"substitute":20,"swords-dance":20,"toxic":20,"brick-break":26,"dig":26,"di\
ve":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"scald":26,"waterfall":26,"crunch":27,"slash":34\
,"body-slam":36,"ice-beam":36,"screech":36,"surf":36,"take-down":36,"blizzard":44,"double-edge":44,"\
dynamic-punch":44,"iron-tail":44,"superpower":48,"hydro-pump":50},"160":{"leer":1,"scratch":1,"water\
-gun":6,"rage":8,"aqua-jet":10,"low-kick":10,"metal-claw":10,"mud-slap":10,"whirlpool":10,"bite":13,\
"scary-face":15,"aerial-ace":18,"ancient-power":18,"flip-turn":18,"fury-cutter":18,"hidden-power":18\
,"icy-wind":18,"roar":18,"rock-smash":18,"rock-tomb":18,"water-pulse":18,"counter":20,"ice-fang":20,\
"protect":20,"substitute":20,"swords-dance":20,"toxic":20,"brick-break":26,"dig":26,"dive":26,"headb\
utt":26,"ice-punch":26,"rock-slide":26,"scald":26,"waterfall":26,"crunch":27,"agility":30,"bulldoze"\
:30,"dragon-tail":30,"mud-shot":30,"slash":34,"body-slam":36,"dragon-pulse":36,"ice-beam":36,"screec\
h":36,"surf":36,"take-down":36,"blizzard":44,"double-edge":44,"dynamic-punch":44,"earthquake":44,"fo\
cus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"superpower":48,"hydro-pump":50},"161":{"s\
cratch":1,"defense-curl":4,"quick-attack":7,"charge-beam":10,"fury-cutter":10,"mud-slap":10,"pursuit\
":10,"rollout":10,"tackle":10,"whirlpool":10,"fury-swipes":13,"hidden-power":18,"swift":18,"water-pu\
lse":18,"charm":20,"focus-energy":20,"growl":20,"protect":20,"substitute":20,"toxic":20,"slam":25,"b\
rick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"reversal":26,"seed-bomb":26,"s\
hadow-ball":26,"slash":26,"thunder-punch":26,"u-turn":26,"sucker-punch":31,"body-slam":36,"flamethro\
wer":36,"ice-beam":36,"play-rough":36,"surf":36,"take-down":36,"thunderbolt":36,"blizzard":44,"doubl\
e-edge":44,"dynamic-punch":44,"iron-tail":44,"solar-beam":44,"thunder":44,"hyper-voice":47},"162":{"\
scratch":1,"defense-curl":4,"quick-attack":7,"charge-beam":10,"fury-cutter":10,"mud-slap":10,"pursui\
t":10,"rollout":10,"tackle":10,"whirlpool":10,"fury-swipes":13,"agility":15,"rock-smash":15,"hidden-\
power":18,"swift":18,"water-pulse":18,"charm":20,"focus-energy":20,"growl":20,"protect":20,"substitu\
te":20,"toxic":20,"slam":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"\
reversal":26,"seed-bomb":26,"shadow-ball":26,"slash":26,"thunder-punch":26,"u-turn":26,"zen-headbutt\
":26,"sucker-punch":31,"body-slam":36,"flamethrower":36,"ice-beam":36,"play-rough":36,"surf":36,"tak\
e-down":36,"thunderbolt":36,"blizzard":44,"double-edge":44,"dynamic-punch":44,"focus-blast":44,"hype\
r-beam":44,"iron-tail":44,"solar-beam":44,"thunder":44,"hyper-voice":47},"163":{"growl":1,"peck":1,"\
tackle":3,"confusion":9,"mud-slap":10,"twister":10,"reflect":12,"aerial-ace":18,"air-slash":18,"fein\
t-attack":18,"hidden-power":18,"night-shade":18,"psybeam":18,"silver-wind":18,"swift":18,"wing-attac\
k":18,"agility":20,"calm-mind":20,"confuse-ray":20,"haze":20,"mean-look":20,"protect":20,"screech":2\
0,"substitute":20,"supersonic":20,"toxic":20,"whirlwind":20,"extrasensory":21,"shadow-ball":26,"stee\
l-wing":26,"zen-headbutt":26,"roost":30,"take-down":30,"moonblast":33,"fly":36,"heat-wave":36,"hyper\
-voice":36,"hypnosis":36,"psychic":36,"brave-bird":44,"double-edge":44,"hurricane":44},"164":{"growl\
":1,"peck":1,"tackle":3,"confusion":9,"mud-slap":10,"twister":10,"reflect":12,"aerial-ace":18,"air-s\
lash":18,"feint-attack":18,"hidden-power":18,"night-shade":18,"psybeam":18,"silver-wind":18,"swift":\
18,"wing-attack":18,"agility":20,"calm-mind":20,"confuse-ray":20,"haze":20,"mean-look":20,"protect":\
20,"scary-face":20,"screech":20,"substitute":20,"supersonic":20,"toxic":20,"whirlwind":20,"extrasens\
ory":21,"shadow-ball":26,"steel-wing":26,"zen-headbutt":26,"roost":30,"take-down":30,"moonblast":33,\
"body-slam":36,"fly":36,"heat-wave":36,"hyper-voice":36,"hypnosis":36,"psychic":36,"brave-bird":44,"\
double-edge":44,"future-sight":44,"hurricane":44,"hyper-beam":44},"165":{"tackle":1,"supersonic":5,"\
swift":8,"rollout":10,"light-screen":12,"reflect":12,"mach-punch":15,"aerial-ace":18,"bug-bite":18,"\
hidden-power":18,"psybeam":18,"silver-wind":19,"counter":20,"protect":20,"roost":20,"screech":20,"st\
ring-shot":20,"substitute":20,"swords-dance":20,"toxic":20,"brick-break":26,"dig":26,"giga-drain":26\
,"headbutt":26,"ice-punch":26,"thunder-punch":26,"u-turn":26,"agility":29,"bug-buzz":33,"air-slash":\
36,"double-edge":40,"dynamic-punch":44,"solar-beam":44},"166":{"tackle":1,"supersonic":5,"swift":8,"\
rollout":10,"light-screen":12,"reflect":12,"mach-punch":15,"aerial-ace":18,"bug-bite":18,"hidden-pow\
er":18,"psybeam":18,"rock-smash":18,"silver-wind":19,"counter":20,"protect":20,"roost":20,"screech":\
20,"string-shot":20,"substitute":20,"swords-dance":20,"toxic":20,"brick-break":26,"dig":26,"giga-dra\
in":26,"headbutt":26,"ice-punch":26,"thunder-punch":26,"u-turn":26,"agility":29,"bug-buzz":33,"air-s\
lash":36,"double-edge":40,"dynamic-punch":44,"focus-blast":44,"hyper-beam":44,"solar-beam":44},"167"\
:{"poison-sting":1,"string-shot":1,"absorb":5,"pursuit":10,"scary-face":12,"night-shade":15,"bug-bit\
e":18,"electroweb":18,"hex":18,"hidden-power":18,"psybeam":18,"disable":20,"protect":20,"screech":20\
,"substitute":20,"toxic":20,"fury-swipes":22,"dig":26,"giga-drain":26,"lunge":26,"sucker-punch":26,"\
x-scissor":26,"spider-web":29,"agility":33,"body-slam":36,"bounce":36,"bug-buzz":36,"sludge-bomb":36\
,"psychic":40,"poison-jab":43,"double-edge":44,"megahorn":44,"solar-beam":44,"cross-poison":47},"168\
":{"poison-sting":1,"string-shot":1,"absorb":5,"pursuit":10,"scary-face":12,"night-shade":15,"bug-bi\
te":18,"electroweb":18,"hex":18,"hidden-power":18,"psybeam":18,"disable":20,"protect":20,"screech":2\
0,"substitute":20,"toxic":20,"assurance":22,"focus-energy":22,"fury-swipes":22,"swords-dance":22,"di\
g":26,"giga-drain":26,"lunge":26,"sucker-punch":26,"x-scissor":26,"spider-web":29,"agility":33,"body\
-slam":36,"bounce":36,"bug-buzz":36,"sludge-bomb":36,"psychic":40,"poison-jab":43,"double-edge":44,"\
hyper-beam":44,"megahorn":44,"solar-beam":44,"cross-poison":47},"169":{"absorb":1,"feint-attack":1,"\
gust":1,"leech-life":1,"supersonic":1,"wing-attack":4,"astonish":5,"hypnosis":6,"bite":9,"mean-look"\
:10,"pursuit":10,"quick-attack":10,"swift":12,"super-fang":15,"twister":15,"confuse-ray":17,"aerial-\
ace":18,"air-cutter":18,"assurance":18,"haze":20,"mega-drain":20,"rage":20,"giga-impact":22,"screech\
":22,"sky-attack":22,"x-scissor":22,"bide":25,"cross-poison":25,"facade":25,"hex":25,"hidden-power":\
25,"knock-off":25,"payback":25,"rest":25,"steel-wing":25,"crunch":26,"dark-pulse":26,"giga-drain":26\
,"headbutt":26,"shadow-ball":26,"u-turn":26,"zen-headbutt":26,"toxic":28,"protect":30,"air-slash":33\
,"agility":35,"taunt":35,"whirlwind":35,"fly":36,"heat-wave":36,"sludge-bomb":36,"take-down":36,"thi\
ef":36,"venoshock":37,"defog":40,"double-team":40,"endure":40,"roost":40,"substitute":40,"brave-bird\
":44,"double-edge":44,"hurricane":44,"hyper-beam":44,"nasty-plot":45,"rain-dance":50,"sunny-day":50,\
"night-slash":20,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"170":{"supersonic":1,"water-gun":1,"thunder-wave":8,"bubble":10,"charge-beam":10,\
"whirlpool":10,"bubble-beam":12,"confuse-ray":16,"electroweb":18,"flip-turn":18,"hidden-power":18,"i\
cy-wind":18,"psybeam":18,"water-pulse":18,"agility":20,"protect":20,"screech":20,"spark":20,"substit\
ute":20,"toxic":20,"dazzling-gleam":26,"dive":26,"scald":26,"sucker-punch":26,"volt-switch":26,"wate\
rfall":26,"discharge":28,"bounce":36,"ice-beam":36,"surf":36,"thunderbolt":36,"wild-charge":36,"take\
-down":40,"blizzard":44,"double-edge":44,"hydro-pump":44,"thunder":44,"zap-cannon":44},"171":{"super\
sonic":1,"water-gun":1,"thunder-wave":8,"bubble":10,"charge-beam":10,"whirlpool":10,"bubble-beam":12\
,"confuse-ray":16,"electroweb":18,"flip-turn":18,"hidden-power":18,"icy-wind":18,"psybeam":18,"water\
-pulse":18,"agility":20,"protect":20,"screech":20,"spark":20,"substitute":20,"toxic":20,"dazzling-gl\
eam":26,"dive":26,"scald":26,"sucker-punch":26,"volt-switch":26,"waterfall":26,"discharge":28,"bounc\
e":36,"ice-beam":36,"surf":36,"thunderbolt":36,"wild-charge":36,"take-down":40,"blizzard":44,"double\
-edge":44,"hydro-pump":44,"hyper-beam":44,"thunder":44,"zap-cannon":44},"172":{"charm":1,"growl":1,"\
tail-whip":1,"thunder-shock":1,"quick-attack":5,"sweet-kiss":8,"thunder-wave":8,"bide":10,"double-sl\
ap":10,"flail":10,"volt-tackle":10,"wish":10,"nasty-plot":13,"counter":15,"covet":15,"seismic-toss":\
15,"signal-beam":15,"electroweb":18,"hidden-power":18,"spark":18,"swift":18,"defense-curl":20,"disar\
ming-voice":20,"flash":20,"mud-slap":20,"rollout":20,"charge-beam":25,"facade":25,"rest":25,"shock-w\
ave":25,"headbutt":26,"present":26,"reversal":26,"thunder-punch":26,"volt-switch":26,"brick-break":3\
0,"dig":30,"discharge":30,"mega-punch":30,"protect":30,"charge":35,"electric-terrain":35,"light-scre\
en":35,"reflect":35,"body-slam":36,"play-rough":36,"surf":36,"take-down":36,"thunderbolt":36,"wild-c\
harge":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"iron-tail":44,"t\
hunder":44,"zap-cannon":44,"electro-ball":45,"mega-kick":45,"rain-dance":50,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"173":{"charm":1,"covet\
":1,"pound":1,"splash":1,"tackle":1,"sing":4,"disarming-voice":5,"sweet-kiss":8,"belly-drum":10,"wis\
h":10,"counter":15,"draining-kiss":15,"last-resort":15,"seismic-toss":15,"signal-beam":15,"soft-boil\
ed":15,"magical-leaf":16,"hidden-power":18,"icy-wind":18,"incinerate":18,"psybeam":18,"swift":18,"wa\
ter-pulse":18,"defense-curl":20,"flash":20,"mist":20,"mud-slap":20,"rollout":20,"calm-mind":21,"bubb\
le-beam":22,"moonlight":24,"facade":25,"rest":25,"shock-wave":25,"dazzling-gleam":26,"dig":26,"headb\
utt":26,"present":26,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"alluring-voice":30,"ice-beam"\
:30,"mega-punch":30,"protect":30,"thunderbolt":30,"amnesia":35,"blizzard":35,"dream-eater":35,"light\
-screen":35,"reflect":35,"thunder":35,"thunder-wave":35,"work-up":35,"body-slam":36,"flamethrower":3\
6,"hyper-voice":36,"moonblast":36,"play-rough":36,"psychic":36,"double-team":40,"endure":40,"nightma\
re":40,"substitute":40,"toxic":40,"mystical-fire":42,"double-edge":44,"fire-blast":44,"iron-tail":44\
,"solar-beam":44,"zap-cannon":44,"mega-kick":45,"stealth-rock":45,"gravity":50,"rain-dance":50,"sunn\
y-day":50,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"174":{"charm":1,"covet":1,"pound":1,"sing":1,"tackle":1,"defense-curl":\
4,"sweet-kiss":8,"last-resort":10,"perish-song":10,"wish":10,"draining-kiss":12,"disarming-voice":12\
,"counter":15,"seismic-toss":15,"confusion":16,"disable":16,"facade":18,"feint-attack":18,"hidden-po\
wer":18,"icy-wind":18,"incinerate":18,"swift":18,"water-pulse":18,"flash":20,"mist":20,"mud-slap":20\
,"rollout":20,"rest":25,"screech":25,"shock-wave":25,"dazzling-gleam":26,"dig":26,"headbutt":26,"pre\
sent":26,"shadow-ball":26,"alluring-voice":30,"brick-break":30,"energy-ball":30,"mega-punch":30,"pro\
tect":30,"psyshock":30,"zen-headbutt":30,"dream-eater":35,"light-screen":35,"reflect":35,"taunt":35,\
"thunder-wave":35,"work-up":35,"body-slam":36,"bounce":36,"flamethrower":36,"hyper-voice":36,"play-r\
ough":36,"psychic":36,"take-down":36,"wild-charge":36,"double-team":40,"endure":40,"nightmare":40,"p\
ain-split":40,"substitute":40,"toxic":40,"double-edge":44,"fire-blast":44,"solar-beam":44,"zap-canno\
n":44,"calm-mind":45,"mega-kick":45,"nasty-plot":45,"stealth-rock":45,"gravity":50,"rain-dance":50,"\
sunny-day":50,"attract":20,"captivate":10,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"175":{"growl":1,"pound":1,"sweet-kiss":4,"disarming-voice":10,"mud-slap":10,"peck":1\
0,"rock-smash":10,"rollout":10,"tackle":10,"charm":12,"ancient-power":16,"aerial-ace":18,"hidden-pow\
er":18,"incinerate":18,"swift":18,"water-pulse":18,"calm-mind":20,"counter":20,"defense-curl":20,"li\
ght-screen":20,"morning-sun":20,"protect":20,"reflect":20,"substitute":20,"thunder-wave":20,"toxic":\
20,"dazzling-gleam":26,"extrasensory":26,"headbutt":26,"mystical-fire":26,"present":26,"psyshock":26\
,"shadow-ball":26,"tri-attack":26,"zen-headbutt":26,"body-slam":36,"flamethrower":36,"hyper-voice":3\
6,"moonblast":36,"play-rough":36,"psychic":36,"double-edge":38,"fire-blast":44,"future-sight":44,"so\
lar-beam":44,"zap-cannon":44},"176":{"disarming-voice":1,"growl":1,"pound":1,"sweet-kiss":1,"mud-sla\
p":10,"peck":10,"rock-smash":10,"rollout":10,"tackle":10,"twister":10,"charm":12,"ancient-power":16,\
"aerial-ace":18,"hidden-power":18,"incinerate":18,"silver-wind":18,"swift":18,"water-pulse":18,"calm\
-mind":20,"counter":20,"defense-curl":20,"light-screen":20,"morning-sun":20,"protect":20,"reflect":2\
0,"roost":20,"substitute":20,"thunder-wave":20,"toxic":20,"air-slash":26,"brick-break":26,"dazzling-\
gleam":26,"extrasensory":26,"headbutt":26,"mystical-fire":26,"present":26,"psyshock":26,"shadow-ball\
":26,"steel-wing":26,"tri-attack":26,"zen-headbutt":26,"body-slam":36,"flamethrower":36,"fly":36,"he\
at-wave":36,"hyper-voice":36,"moonblast":36,"play-rough":36,"psychic":36,"double-edge":38,"fire-blas\
t":44,"future-sight":44,"hyper-beam":44,"solar-beam":44,"zap-cannon":44},"177":{"leer":1,"peck":1,"q\
uick-attack":10,"teleport":10,"twister":10,"confuse-ray":15,"aerial-ace":18,"feint-attack":18,"hidde\
n-power":18,"silver-wind":18,"swift":18,"calm-mind":20,"haze":20,"light-screen":20,"night-shade":20,\
"pain-split":20,"protect":20,"reflect":20,"roost":20,"substitute":20,"thunder-wave":20,"toxic":20,"a\
ir-slash":26,"dazzling-gleam":26,"drill-peck":26,"giga-drain":26,"psyshock":26,"shadow-ball":26,"ste\
el-wing":26,"sucker-punch":26,"u-turn":26,"zen-headbutt":26,"psychic":35,"heat-wave":36,"double-edge\
":44,"solar-beam":44,"future-sight":45},"178":{"leer":1,"peck":1,"quick-attack":10,"teleport":10,"tw\
ister":10,"confuse-ray":15,"aerial-ace":18,"feint-attack":18,"hidden-power":18,"silver-wind":18,"swi\
ft":18,"calm-mind":20,"haze":20,"light-screen":20,"night-shade":20,"pain-split":20,"protect":20,"ref\
lect":20,"roost":20,"substitute":20,"thunder-wave":20,"toxic":20,"air-slash":26,"dazzling-gleam":26,\
"drill-peck":26,"giga-drain":26,"psyshock":26,"shadow-ball":26,"steel-wing":26,"sucker-punch":26,"u-\
turn":26,"zen-headbutt":26,"psychic":35,"fly":36,"heat-wave":36,"double-edge":44,"hyper-beam":44,"so\
lar-beam":44,"future-sight":45},"179":{"growl":1,"tackle":1,"thunder-wave":4,"thunder-shock":8,"char\
ge-beam":10,"cotton-spore":11,"electroweb":18,"hidden-power":18,"swift":18,"agility":20,"defense-cur\
l":20,"protect":20,"reflect":20,"sand-attack":20,"screech":20,"substitute":20,"toxic":20,"confuse-ra\
y":25,"dazzling-gleam":26,"dig":26,"headbutt":26,"volt-switch":26,"power-gem":29,"take-down":30,"dis\
charge":32,"body-slam":36,"thunderbolt":36,"wild-charge":36,"light-screen":43,"double-edge":44,"iron\
-tail":44,"zap-cannon":44,"thunder":46},"180":{"growl":1,"tackle":1,"thunder-wave":4,"thunder-shock"\
:8,"charge-beam":10,"cotton-spore":11,"counter":15,"low-kick":15,"roar":15,"rock-smash":15,"electrow\
eb":18,"hidden-power":18,"swift":18,"agility":20,"defense-curl":20,"protect":20,"reflect":20,"sand-a\
ttack":20,"screech":20,"substitute":20,"toxic":20,"confuse-ray":25,"brick-break":26,"dazzling-gleam"\
:26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"thunder-punch":26,"volt-switch":26,"power\
-gem":29,"take-down":30,"discharge":32,"body-slam":36,"thunderbolt":36,"wild-charge":36,"light-scree\
n":43,"double-edge":44,"dynamic-punch":44,"iron-tail":44,"zap-cannon":44,"thunder":46},"181":{"growl\
":1,"tackle":1,"thunder-wave":4,"thunder-shock":8,"charge-beam":10,"cotton-spore":11,"counter":15,"l\
ow-kick":15,"roar":15,"rock-smash":15,"electroweb":18,"hidden-power":18,"swift":18,"agility":20,"def\
ense-curl":20,"protect":20,"reflect":20,"sand-attack":20,"screech":20,"substitute":20,"toxic":20,"co\
nfuse-ray":25,"brick-break":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch\
":26,"thunder-punch":26,"volt-switch":26,"power-gem":29,"bulldoze":30,"dragon-pulse":30,"dragon-tail\
":30,"take-down":30,"discharge":32,"body-slam":36,"thunderbolt":36,"wild-charge":36,"light-screen":4\
3,"double-edge":44,"dynamic-punch":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"\
supercell-slam":44,"zap-cannon":44,"thunder":46},"182":{"absorb":1,"growth":1,"leaf-blade":1,"quiver\
-dance":1,"acid":4,"flail":10,"leech-seed":10,"synthesis":10,"mega-drain":12,"poison-powder":12,"stu\
n-spore":13,"sleep-powder":14,"razor-leaf":18,"bullet-seed":20,"flash":20,"giga-drain":20,"rage":20,\
"toxic":24,"bide":25,"charm":25,"cut":25,"facade":25,"hidden-power":25,"magical-leaf":25,"rest":25,"\
venoshock":25,"dazzling-gleam":26,"headbutt":26,"moonlight":27,"moonblast":30,"protect":30,"seed-bom\
b":30,"grassy-terrain":32,"petal-dance":33,"reflect":35,"energy-ball":36,"play-rough":36,"sludge-bom\
b":36,"take-down":36,"double-team":40,"endure":40,"substitute":40,"double-edge":44,"hyper-beam":44,"\
giga-impact":45,"leaf-storm":45,"solar-beam":46,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"183":{"defense-cu\
rl":1,"rollout":1,"tackle":1,"tail-whip":1,"water-gun":1,"bubble-beam":6,"charm":9,"aqua-jet":10,"bu\
bble":10,"mud-slap":10,"rock-smash":10,"whirlpool":10,"slam":12,"bounce":15,"bulldoze":18,"hidden-po\
wer":18,"icy-wind":18,"mud-shot":18,"swift":18,"water-pulse":18,"belly-drum":20,"light-screen":20,"p\
rotect":20,"substitute":20,"supersonic":20,"toxic":20,"brick-break":26,"dig":26,"dive":26,"headbutt"\
:26,"ice-punch":26,"present":26,"scald":26,"waterfall":26,"play-rough":30,"body-slam":36,"hyper-voic\
e":36,"ice-beam":36,"surf":36,"take-down":36,"double-edge":38,"hydro-pump":38,"superpower":38,"blizz\
ard":44,"dynamic-punch":44,"future-sight":44,"iron-tail":44},"184":{"defense-curl":1,"rollout":1,"ta\
ckle":1,"tail-whip":1,"water-gun":1,"bubble-beam":6,"charm":9,"aqua-jet":10,"bubble":10,"mud-slap":1\
0,"rock-smash":10,"whirlpool":10,"slam":12,"bounce":15,"bulldoze":18,"hidden-power":18,"icy-wind":18\
,"mud-shot":18,"swift":18,"water-pulse":18,"belly-drum":20,"light-screen":20,"protect":20,"substitut\
e":20,"supersonic":20,"toxic":20,"brick-break":26,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"p\
resent":26,"scald":26,"waterfall":26,"play-rough":30,"body-slam":36,"hyper-voice":36,"ice-beam":36,"\
surf":36,"take-down":36,"double-edge":38,"hydro-pump":38,"superpower":38,"blizzard":44,"dynamic-punc\
h":44,"focus-blast":44,"future-sight":44,"hyper-beam":44,"iron-tail":44},"185":{"rock-throw":1,"slam\
":1,"mud-slap":10,"rock-smash":10,"rollout":10,"smack-down":10,"tackle":10,"bulldoze":18,"feint-atta\
ck":18,"hidden-power":18,"mud-shot":18,"calm-mind":20,"defense-curl":20,"harden":20,"protect":20,"ro\
ck-tomb":20,"spikes":20,"stealth-rock":20,"substitute":20,"taunt":20,"toxic":20,"brick-break":26,"di\
g":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"power-gem":26,"thunder-punch":26,"sucker-punch":\
28,"stone-edge":30,"rock-slide":32,"body-slam":36,"earth-power":36,"low-kick":36,"take-down":36,"cou\
nter":40,"double-edge":44,"dynamic-punch":44,"earthquake":44,"hyper-beam":44},"186":{"bounce":1,"bub\
ble":1,"hypnosis":1,"perish-song":1,"water-gun":1,"pound":4,"mind-reader":10,"mist":10,"splash":10,"\
mud-shot":12,"double-slap":15,"bubble-beam":18,"bulldoze":18,"icy-wind":18,"rain-dance":18,"swift":1\
8,"water-pulse":18,"defense-curl":20,"mud-slap":20,"rage":20,"whirlpool":20,"body-slam":21,"bide":25\
,"counter":25,"facade":25,"fissure":25,"hidden-power":25,"mega-kick":25,"mega-punch":25,"payback":25\
,"rest":25,"rock-smash":25,"seismic-toss":25,"strength":25,"brick-break":26,"dig":26,"dive":26,"head\
butt":26,"ice-punch":26,"low-kick":26,"scald":26,"waterfall":26,"hyper-voice":30,"liquidation":30,"m\
uddy-water":30,"protect":30,"psywave":30,"belly-drum":31,"haze":35,"screech":35,"earth-power":36,"hy\
dro-pump":36,"ice-beam":36,"psychic":36,"surf":36,"take-down":36,"thief":36,"amnesia":38,"double-tea\
m":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"dynamic-punch":44,"earthquake":44,"focus\
-blast":44,"hyper-beam":44,"focus-punch":45,"giga-impact":45,"snowscape":50,"double-edge":54,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"187":\
{"absorb":1,"synthesis":4,"tail-whip":6,"tackle":8,"confusion":10,"disarming-voice":10,"poison-powde\
r":12,"stun-spore":14,"sleep-powder":16,"aerial-ace":18,"hidden-power":18,"silver-wind":18,"charm":2\
0,"defense-curl":20,"growl":20,"light-screen":20,"protect":20,"reflect":20,"substitute":20,"swords-d\
ance":20,"toxic":20,"leech-seed":22,"mega-drain":25,"dazzling-gleam":26,"headbutt":26,"lunge":26,"se\
ed-bomb":26,"cotton-spore":34,"energy-ball":36,"take-down":36,"u-turn":37,"giga-drain":43,"double-ed\
ge":44,"solar-beam":44,"bounce":46},"188":{"absorb":1,"synthesis":4,"tail-whip":6,"tackle":8,"confus\
ion":10,"disarming-voice":10,"poison-powder":12,"stun-spore":14,"sleep-powder":16,"aerial-ace":18,"h\
idden-power":18,"silver-wind":18,"charm":20,"defense-curl":20,"growl":20,"light-screen":20,"protect"\
:20,"reflect":20,"substitute":20,"swords-dance":20,"toxic":20,"leech-seed":22,"mega-drain":25,"dazzl\
ing-gleam":26,"headbutt":26,"lunge":26,"seed-bomb":26,"cotton-spore":34,"energy-ball":36,"take-down"\
:36,"u-turn":37,"giga-drain":43,"double-edge":44,"solar-beam":44,"bounce":46},"189":{"absorb":1,"syn\
thesis":4,"tail-whip":6,"tackle":8,"confusion":10,"disarming-voice":10,"poison-powder":12,"stun-spor\
e":14,"sleep-powder":16,"aerial-ace":18,"hidden-power":18,"silver-wind":18,"charm":20,"defense-curl"\
:20,"growl":20,"light-screen":20,"protect":20,"reflect":20,"substitute":20,"swords-dance":20,"toxic"\
:20,"leech-seed":22,"mega-drain":25,"dazzling-gleam":26,"headbutt":26,"lunge":26,"seed-bomb":26,"cot\
ton-spore":34,"energy-ball":36,"take-down":36,"u-turn":37,"giga-drain":43,"double-edge":44,"hyper-be\
am":44,"solar-beam":44,"bounce":46},"190":{"scratch":1,"tail-whip":1,"sand-attack":4,"astonish":8,"d\
ouble-slap":10,"fury-cutter":10,"low-kick":10,"mud-slap":10,"pursuit":10,"quick-attack":10,"rock-sma\
sh":10,"smack-down":10,"aerial-ace":18,"fury-swipes":18,"hidden-power":18,"mud-shot":18,"water-pulse\
":18,"counter":20,"defense-curl":20,"protect":20,"substitute":20,"taunt":20,"thunder-wave":20,"toxic\
":20,"swift":22,"screech":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,\
"seed-bomb":26,"shadow-ball":26,"slam":26,"thunder-punch":26,"u-turn":26,"agility":29,"body-slam":36\
,"bounce":36,"take-down":36,"thunderbolt":36,"double-edge":44,"dynamic-punch":44,"iron-tail":44,"sol\
ar-beam":44,"thunder":44,"zap-cannon":44},"191":{"absorb":1,"growth":1,"mega-drain":10,"tackle":10,"\
leech-seed":13,"razor-leaf":16,"hidden-power":18,"light-screen":20,"morning-sun":20,"protect":20,"su\
bstitute":20,"swords-dance":20,"toxic":20,"giga-drain":22,"synthesis":28,"earth-power":36,"energy-ba\
ll":36,"sludge-bomb":36,"take-down":36,"double-edge":38,"solar-beam":38,"seed-bomb":43},"192":{"abso\
rb":1,"growth":1,"pound":1,"mega-drain":10,"tackle":10,"leech-seed":13,"razor-leaf":16,"hidden-power\
":18,"light-screen":20,"morning-sun":20,"protect":20,"substitute":20,"swords-dance":20,"toxic":20,"g\
iga-drain":22,"dazzling-gleam":26,"synthesis":28,"earth-power":36,"energy-ball":36,"sludge-bomb":36,\
"take-down":36,"double-edge":38,"solar-beam":38,"seed-bomb":43,"hyper-beam":44},"193":{"tackle":1,"q\
uick-attack":6,"gust":10,"aerial-ace":18,"bug-bite":18,"feint-attack":18,"hidden-power":18,"silver-w\
ind":18,"swift":18,"protect":20,"roost":20,"string-shot":20,"substitute":20,"swords-dance":20,"toxic\
":20,"whirlwind":20,"supersonic":22,"giga-drain":26,"headbutt":26,"lunge":26,"reversal":26,"shadow-b\
all":26,"steel-wing":26,"pursuit":30,"ancient-power":33,"psychic":36,"take-down":36,"hypnosis":38,"w\
ing-attack":43,"double-edge":44,"solar-beam":44,"screech":46,"u-turn":49,"air-slash":54,"bug-buzz":5\
7},"194":{"tail-whip":1,"water-gun":1,"mud-shot":8,"double-kick":10,"mud-slap":10,"rock-smash":10,"r\
ollout":10,"whirlpool":10,"haze":12,"slam":16,"ancient-power":18,"bulldoze":18,"hidden-power":18,"ic\
y-wind":18,"rock-tomb":18,"water-pulse":18,"counter":20,"defense-curl":20,"protect":20,"recover":20,\
"spikes":20,"stealth-rock":20,"substitute":20,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"rock-\
slide":26,"scald":26,"waterfall":26,"body-slam":36,"earth-power":36,"ice-beam":36,"sludge-bomb":36,"\
surf":36,"take-down":36,"toxic":36,"earthquake":40,"blizzard":44,"double-edge":44,"dynamic-punch":44\
,"hydro-pump":44,"iron-tail":44,"stone-edge":44},"195":{"tail-whip":1,"water-gun":1,"mud-shot":8,"do\
uble-kick":10,"mud-slap":10,"rock-smash":10,"rollout":10,"whirlpool":10,"haze":12,"slam":16,"ancient\
-power":18,"bulldoze":18,"hidden-power":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"counter":2\
0,"defense-curl":20,"protect":20,"recover":20,"spikes":20,"stealth-rock":20,"substitute":20,"brick-b\
reak":26,"dig":26,"dive":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"scald":26,"waterfall":26,"\
body-slam":36,"earth-power":36,"ice-beam":36,"sludge-bomb":36,"surf":36,"take-down":36,"toxic":36,"e\
arthquake":40,"blizzard":44,"double-edge":44,"dynamic-punch":44,"focus-blast":44,"hydro-pump":44,"hy\
per-beam":44,"iron-tail":44,"stone-edge":44},"196":{"confusion":1,"covet":1,"growl":1,"sand-attack":\
1,"tackle":1,"tail-whip":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"wish":10,"yawn":\
10,"rock-smash":15,"signal-beam":15,"bite":17,"flash":20,"mud-slap":20,"pay-day":20,"rage":20,"roar"\
:20,"bide":25,"cut":25,"draining-kiss":25,"facade":25,"hidden-power":25,"magical-leaf":25,"psybeam":\
25,"rest":25,"dazzling-gleam":26,"dig":26,"headbutt":26,"power-gem":26,"psyshock":26,"shadow-ball":2\
6,"zen-headbutt":26,"charm":29,"alluring-voice":30,"hyper-voice":30,"morning-sun":30,"protect":30,"t\
ake-down":30,"calm-mind":34,"confuse-ray":35,"dream-eater":35,"light-screen":35,"psychic-terrain":35\
,"reflect":35,"thunder-wave":35,"work-up":35,"body-slam":36,"focus-energy":36,"double-edge":38,"doub\
le-team":40,"endure":40,"nightmare":40,"psychic":40,"substitute":40,"toxic":40,"last-resort":41,"hyp\
er-beam":44,"iron-tail":44,"zap-cannon":44,"giga-impact":45,"future-sight":50,"gravity":50,"rain-dan\
ce":50,"sunny-day":50,"magic-room":55,"trick-room":55,"attract":20,"captivate":10,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"197":{"covet":1,"growl":1,"pursuit":1,"sand-\
attack":1,"tackle":1,"tail-whip":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"wish":10\
,"yawn":10,"rock-smash":15,"bite":17,"confuse-ray":17,"feint-attack":20,"flash":20,"mud-slap":20,"pa\
y-day":20,"rage":20,"roar":20,"assurance":25,"bide":25,"cut":25,"facade":25,"hidden-power":25,"knock\
-off":25,"payback":25,"rest":25,"scary-face":25,"crunch":26,"dig":26,"headbutt":26,"shadow-ball":26,\
"sucker-punch":26,"charm":29,"alluring-voice":30,"hyper-voice":30,"moonlight":30,"protect":30,"take-\
down":30,"calm-mind":34,"dream-eater":35,"light-screen":35,"reflect":35,"taunt":35,"thunder-wave":35\
,"work-up":35,"body-slam":36,"focus-energy":36,"psychic":36,"thief":36,"double-edge":38,"dark-pulse"\
:40,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"last-resort":41,"hyper-b\
eam":44,"iron-tail":44,"zap-cannon":44,"giga-impact":45,"screech":45,"mean-look":50,"rain-dance":50,\
"sunny-day":50,"wonder-room":55,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"198":{"astonish":1,"peck":1,"pursuit":5,"gust":10,"mud-slap":10,"q\
uick-attack":10,"twister":10,"haze":11,"wing-attack":15,"aerial-ace":18,"hex":18,"hidden-power":18,"\
icy-wind":18,"swift":18,"calm-mind":20,"confuse-ray":20,"protect":20,"roost":20,"scary-face":20,"scr\
eech":20,"substitute":20,"thunder-wave":20,"toxic":20,"whirlwind":20,"night-shade":21,"assurance":25\
,"air-slash":26,"dark-pulse":26,"drill-peck":26,"shadow-ball":26,"steel-wing":26,"u-turn":26,"taunt"\
:31,"feint-attack":35,"fly":36,"heat-wave":36,"psychic":36,"take-down":36,"mean-look":41,"brave-bird\
":44,"double-edge":44,"hurricane":44,"hyper-beam":44,"sucker-punch":55},"199":{"belly-drum":1,"confu\
sion":1,"future-sight":1,"nasty-plot":1,"power-gem":1,"tackle":1,"yawn":1,"growl":3,"water-gun":6,"a\
qua-tail":15,"counter":15,"disable":15,"seismic-toss":15,"signal-beam":15,"bubble-beam":18,"bulldoze\
":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"psybeam":18,"stomp":18,"swift":18,"water-pulse":18\
,"flash":20,"fury-cutter":20,"mean-look":20,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"te\
leport":20,"whirlpool":20,"headbutt":21,"zen-headbutt":24,"ancient-power":25,"bide":25,"dragon-tail"\
:25,"facade":25,"hidden-power":25,"rock-tomb":25,"brick-break":26,"dig":26,"dive":26,"fire-punch":26\
,"ice-punch":26,"psyshock":26,"rock-slide":26,"scald":26,"shadow-ball":26,"thunder-punch":26,"tri-at\
tack":26,"waterfall":26,"amnesia":27,"liquidation":30,"mega-punch":30,"muddy-water":30,"protect":30,\
"psywave":30,"rest":30,"strength":30,"surf":30,"slack-off":33,"dream-eater":35,"hydro-pump":35,"iron\
-defense":35,"light-screen":35,"psychic-terrain":35,"reflect":35,"thunder-wave":35,"body-slam":36,"f\
lamethrower":36,"ice-beam":36,"psychic":36,"take-down":36,"double-team":40,"endure":40,"nightmare":4\
0,"substitute":40,"toxic":40,"rain-dance":42,"blizzard":44,"double-edge":44,"dynamic-punch":44,"eart\
hquake":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"calm-mind":45,"focus-pun\
ch":45,"giga-impact":45,"mega-kick":45,"zap-cannon":45,"fissure":50,"snowscape":50,"sunny-day":50,"t\
rick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"200":{"growl":1,"astonish":10,"charge-beam":10,"confusion":10,"conf\
use-ray":14,"aerial-ace":18,"hidden-power":18,"icy-wind":18,"night-shade":18,"swift":18,"mean-look":\
19,"calm-mind":20,"charm":20,"defense-curl":20,"hypnosis":20,"protect":20,"scary-face":20,"screech":\
20,"substitute":20,"taunt":20,"thunder-wave":20,"toxic":20,"will-o-wisp":20,"hex":23,"dark-pulse":26\
,"dazzling-gleam":26,"extrasensory":26,"headbutt":26,"psyshock":26,"sucker-punch":26,"psybeam":28,"p\
ain-split":32,"energy-ball":36,"hyper-voice":36,"phantom-force":36,"psychic":36,"thunderbolt":36,"sh\
adow-ball":41,"double-edge":44,"future-sight":44,"hyper-beam":44,"thunder":44,"zap-cannon":44,"power\
-gem":55},"201":{"hidden-power":1},"202":{"charm":1,"counter":1,"mirror-coat":1},"203":{"astonish":1\
,"confusion":1,"growl":1,"tackle":1,"assurance":10,"charge-beam":10,"double-kick":10,"low-kick":10,"\
mud-slap":10,"rock-smash":10,"stomp":14,"bulldoze":18,"hidden-power":18,"swift":18,"psybeam":19,"cal\
m-mind":20,"confuse-ray":20,"light-screen":20,"mean-look":20,"mirror-coat":20,"protect":20,"reflect"\
:20,"substitute":20,"thunder-wave":20,"toxic":20,"agility":23,"dazzling-gleam":26,"headbutt":26,"psy\
shock":26,"shadow-ball":26,"sucker-punch":26,"zen-headbutt":32,"body-slam":36,"energy-ball":36,"hype\
r-voice":36,"take-down":36,"thunderbolt":36,"crunch":37,"double-edge":44,"earthquake":44,"future-sig\
ht":44,"hyper-beam":44,"iron-tail":44,"thunder":44,"zap-cannon":44,"psychic":50},"204":{"protect":1,\
"tackle":1,"bug-bite":9,"rock-smash":10,"rollout":10,"rapid-spin":17,"bulldoze":18,"hidden-power":18\
,"rock-tomb":18,"swift":18,"counter":20,"defense-curl":20,"light-screen":20,"pain-split":20,"reflect\
":20,"stealth-rock":20,"string-shot":20,"substitute":20,"toxic":20,"dig":26,"giga-drain":26,"headbut\
t":26,"lunge":26,"poison-jab":26,"reversal":26,"rock-slide":26,"seed-bomb":26,"spikes":28,"take-down\
":30,"body-slam":36,"bug-buzz":36,"earthquake":44,"solar-beam":44,"double-edge":45},"205":{"protect"\
:1,"tackle":1,"bug-bite":9,"rock-smash":10,"rollout":10,"rapid-spin":17,"bulldoze":18,"hidden-power"\
:18,"rock-tomb":18,"swift":18,"counter":20,"defense-curl":20,"light-screen":20,"pain-split":20,"refl\
ect":20,"stealth-rock":20,"string-shot":20,"substitute":20,"toxic":20,"dig":26,"giga-drain":26,"head\
butt":26,"lunge":26,"poison-jab":26,"reversal":26,"rock-slide":26,"seed-bomb":26,"spikes":28,"take-d\
own":30,"flash-cannon":31,"iron-head":31,"thunder-wave":31,"volt-switch":31,"body-slam":36,"bug-buzz\
":36,"earth-power":36,"zap-cannon":38,"earthquake":44,"hyper-beam":44,"solar-beam":44,"stone-edge":4\
4,"double-edge":45},"206":{"defense-curl":1,"mud-slap":4,"rollout":8,"astonish":10,"bind":10,"charge\
-beam":10,"pursuit":10,"rage":10,"rock-smash":10,"screech":16,"bite":18,"bulldoze":18,"hex":18,"hidd\
en-power":18,"incinerate":18,"mud-shot":18,"rock-tomb":18,"water-pulse":18,"agility":20,"ancient-pow\
er":20,"calm-mind":20,"counter":20,"pain-split":20,"protect":20,"scary-face":20,"stealth-rock":20,"s\
ubstitute":20,"thunder-wave":20,"toxic":20,"air-slash":26,"dig":26,"headbutt":26,"lunge":26,"poison-\
jab":26,"rock-slide":26,"shadow-ball":26,"zen-headbutt":26,"body-slam":32,"earth-power":36,"flamethr\
ower":36,"hyper-voice":36,"ice-beam":36,"take-down":36,"thunderbolt":36,"wild-charge":36,"roost":40,\
"blizzard":44,"earthquake":44,"fire-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"stone-\
edge":44,"thunder":44,"zap-cannon":44,"double-edge":52},"207":{"poison-sting":1,"sand-attack":4,"har\
den":7,"metal-claw":10,"mud-slap":10,"rock-smash":10,"quick-attack":13,"fury-cutter":16,"aerial-ace"\
:18,"bug-bite":18,"bulldoze":18,"fire-fang":18,"hidden-power":18,"ice-fang":18,"mud-shot":18,"rock-t\
omb":18,"swift":18,"thunder-fang":18,"wing-attack":18,"feint-attack":19,"agility":20,"counter":20,"p\
rotect":20,"roost":20,"scary-face":20,"spikes":20,"stealth-rock":20,"substitute":20,"taunt":20,"toxi\
c":20,"brick-break":26,"cross-poison":26,"crunch":26,"dark-pulse":26,"dig":26,"headbutt":26,"lunge":\
26,"poison-jab":26,"rock-slide":26,"steel-wing":26,"slash":27,"u-turn":30,"screech":35,"earth-power"\
:36,"sludge-bomb":36,"take-down":36,"x-scissor":40,"crabhammer":44,"double-edge":44,"earthquake":44,\
"iron-tail":44,"stone-edge":44,"swords-dance":50},"208":{"bind":1,"crunch":1,"fire-fang":1,"harden":\
1,"ice-fang":1,"rock-throw":1,"rollout":1,"screech":1,"tackle":1,"thunder-fang":1,"smack-down":4,"st\
ealth-rock":5,"rock-polish":8,"defense-curl":10,"flail":10,"rage":10,"rock-tomb":10,"bulldoze":11,"d\
ragon-breath":12,"aqua-tail":15,"twister":15,"ancient-power":18,"dragon-tail":18,"rock-slide":18,"di\
g":20,"gyro-ball":20,"mean-look":20,"mud-slap":20,"roar":20,"rock-blast":20,"rock-smash":20,"sandsto\
rm":22,"bide":25,"cut":25,"facade":25,"hidden-power":25,"payback":25,"rest":25,"scary-face":25,"scor\
ching-sands":25,"slam":25,"dark-pulse":26,"flash-cannon":26,"headbutt":26,"iron-head":30,"protect":3\
0,"strength":30,"high-horsepower":34,"dragon-dance":35,"earthquake":35,"iron-defense":35,"taunt":35,\
"body-slam":36,"dragon-pulse":36,"earth-power":36,"self-destruct":36,"take-down":36,"iron-tail":38,"\
double-team":40,"endure":40,"substitute":40,"toxic":40,"explosion":44,"hyper-beam":44,"double-edge":\
45,"giga-impact":45,"steel-beam":45,"stone-edge":46,"fissure":50,"sunny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"\
209":{"charm":1,"fire-fang":1,"ice-fang":1,"scary-face":1,"tackle":1,"tail-whip":1,"thunder-fang":1,\
"bite":7,"low-kick":10,"mud-slap":10,"rock-smash":10,"lick":13,"bulldoze":18,"feint-attack":18,"hidd\
en-power":18,"incinerate":18,"water-pulse":18,"headbutt":19,"bulk-up":20,"counter":20,"defense-curl"\
:20,"growl":20,"leer":20,"protect":20,"reflect":20,"substitute":20,"taunt":20,"thunder-wave":20,"tox\
ic":20,"roar":25,"brick-break":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"ice-punch":26,"prese\
nt":26,"reversal":26,"shadow-ball":26,"thunder-punch":26,"rage":31,"body-slam":36,"flamethrower":36,\
"hyper-voice":36,"sludge-bomb":36,"take-down":36,"thunderbolt":36,"wild-charge":36,"play-rough":37,"\
close-combat":44,"double-edge":44,"dynamic-punch":44,"earthquake":44,"fire-blast":44,"solar-beam":44\
,"superpower":44,"thunder":44,"zap-cannon":44,"crunch":49},"210":{"charm":1,"fire-fang":1,"ice-fang"\
:1,"scary-face":1,"tackle":1,"tail-whip":1,"thunder-fang":1,"bite":7,"low-kick":10,"mud-slap":10,"ro\
ck-smash":10,"lick":13,"bulldoze":18,"feint-attack":18,"hidden-power":18,"incinerate":18,"water-puls\
e":18,"headbutt":19,"bulk-up":20,"counter":20,"defense-curl":20,"growl":20,"leer":20,"protect":20,"r\
eflect":20,"substitute":20,"taunt":20,"thunder-wave":20,"toxic":20,"rock-tomb":23,"roar":25,"brick-b\
reak":26,"dazzling-gleam":26,"dig":26,"fire-punch":26,"ice-punch":26,"present":26,"reversal":26,"roc\
k-slide":26,"shadow-ball":26,"thunder-punch":26,"rage":31,"body-slam":36,"flamethrower":36,"hyper-vo\
ice":36,"sludge-bomb":36,"take-down":36,"thunderbolt":36,"wild-charge":36,"play-rough":37,"outrage":\
38,"close-combat":44,"double-edge":44,"dynamic-punch":44,"earthquake":44,"fire-blast":44,"focus-blas\
t":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"stone-edge":44,"superpower":44,"thunder":44,"z\
ap-cannon":44,"crunch":49},"211":{"poison-sting":1,"tackle":1,"harden":4,"water-gun":8,"aqua-jet":10\
,"astonish":10,"bubble":10,"rollout":10,"whirlpool":10,"assurance":18,"bubble-beam":18,"flip-turn":1\
8,"hex":18,"hidden-power":18,"icy-wind":18,"mud-shot":18,"swift":18,"water-pulse":18,"agility":20,"d\
efense-curl":20,"haze":20,"pain-split":20,"protect":20,"scary-face":20,"spikes":20,"substitute":20,"\
supersonic":20,"swords-dance":20,"taunt":20,"thunder-wave":20,"crunch":26,"dive":26,"headbutt":26,"r\
eversal":26,"scald":26,"shadow-ball":26,"waterfall":26,"bounce":36,"ice-beam":36,"sludge-bomb":36,"s\
urf":36,"poison-jab":40,"blizzard":44,"double-edge":44,"hydro-pump":44,"take-down":48,"toxic":52},"2\
12":{"bullet-punch":1,"leer":1,"quick-attack":1,"reversal":1,"vacuum-wave":1,"focus-energy":4,"fury-\
cutter":4,"silver-wind":6,"double-team":8,"pursuit":9,"counter":10,"aerial-ace":11,"metal-claw":12,"\
wing-attack":12,"calm-mind":15,"agility":17,"air-slash":18,"assurance":18,"bug-bite":18,"swift":18,"\
morning-sun":20,"rage":20,"rock-smash":20,"slash":24,"air-cutter":25,"bide":25,"cross-poison":25,"cu\
t":25,"facade":25,"hidden-power":25,"knock-off":25,"pounce":25,"psycho-cut":25,"rest":25,"scary-face\
":25,"steel-wing":25,"struggle-bug":25,"swords-dance":25,"venoshock":25,"brick-break":26,"flash-cann\
on":26,"headbutt":26,"u-turn":26,"protect":30,"strength":30,"iron-defense":32,"x-scissor":34,"light-\
screen":35,"bug-buzz":36,"iron-head":36,"take-down":36,"thief":36,"defog":40,"endure":40,"roost":40,\
"substitute":40,"toxic":40,"close-combat":43,"double-edge":44,"hyper-beam":44,"superpower":44,"giga-\
impact":45,"brutal-swing":20,"steel-beam":45,"lunge":46,"rain-dance":50,"sandstorm":50,"sunny-day":5\
0,"night-slash":45,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"213":{"withdraw":1,"rollout":5,"acid":10,"bind":10,"mud-slap":10,"rock-smash":1\
0,"smack-down":10,"rock-throw":15,"ancient-power":18,"bulldoze":18,"hidden-power":18,"mud-shot":18,"\
rock-tomb":18,"defense-curl":20,"protect":20,"stealth-rock":20,"string-shot":20,"substitute":20,"tox\
ic":20,"dig":26,"headbutt":26,"reversal":26,"bug-bite":30,"body-slam":36,"earth-power":36,"sludge-bo\
mb":36,"rock-slide":40,"double-edge":44,"earthquake":44,"stone-edge":60},"214":{"leer":1,"tackle":1,\
"fury-attack":5,"fury-cutter":10,"low-kick":10,"pursuit":10,"rock-smash":10,"smack-down":10,"vacuum-\
wave":10,"aerial-ace":15,"assurance":18,"bug-bite":18,"bulldoze":18,"circle-throw":18,"hidden-power"\
:18,"rock-tomb":18,"bulk-up":20,"harden":20,"horn-attack":20,"protect":20,"spikes":20,"substitute":2\
0,"toxic":20,"counter":25,"dig":26,"headbutt":26,"lunge":26,"reversal":26,"rock-slide":26,"slash":26\
,"brick-break":30,"body-slam":36,"bug-buzz":36,"take-down":36,"double-edge":44,"earthquake":44,"focu\
s-blast":44,"hyper-beam":44,"stone-edge":44,"swords-dance":50,"megahorn":55,"close-combat":60},"215"\
:{"leer":1,"scratch":1,"taunt":6,"fury-cutter":10,"ice-shard":10,"low-kick":10,"mud-slap":10,"pursui\
t":10,"rock-smash":10,"whirlpool":10,"quick-attack":12,"aerial-ace":18,"bite":18,"feint-attack":18,"\
hidden-power":18,"metal-claw":18,"swift":18,"water-pulse":18,"calm-mind":20,"counter":20,"defense-cu\
rl":20,"protect":20,"reflect":20,"scary-face":20,"substitute":20,"swords-dance":20,"toxic":20,"icy-w\
ind":24,"brick-break":26,"dark-pulse":26,"dig":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"reve\
rsal":26,"shadow-ball":26,"x-scissor":26,"fury-swipes":30,"ice-beam":36,"icicle-crash":36,"surf":36,\
"take-down":36,"blizzard":44,"double-edge":44,"dynamic-punch":44,"iron-tail":44,"agility":48,"screec\
h":54,"slash":60},"216":{"lick":1,"scratch":1,"fury-swipes":8,"fury-cutter":10,"low-kick":10,"metal-\
claw":10,"mud-slap":10,"rock-smash":10,"rollout":10,"smack-down":10,"tackle":10,"feint-attack":15,"a\
erial-ace":18,"bulldoze":18,"hidden-power":18,"rock-tomb":18,"swift":18,"belly-drum":20,"bulk-up":20\
,"counter":20,"defense-curl":20,"focus-energy":20,"leer":20,"protect":20,"roar":20,"substitute":20,"\
swords-dance":20,"taunt":20,"toxic":20,"brick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headbu\
tt":26,"ice-punch":26,"rock-slide":26,"seed-bomb":26,"thunder-punch":26,"slash":29,"body-slam":36,"c\
harm":36,"hyper-voice":36,"play-rough":36,"take-down":36,"close-combat":44,"cross-chop":44,"double-e\
dge":44,"dynamic-punch":44,"earthquake":44,"superpower":44,"zap-cannon":44},"217":{"lick":1,"scratch\
":1,"fury-swipes":8,"fury-cutter":10,"low-kick":10,"metal-claw":10,"mud-slap":10,"rock-smash":10,"ro\
llout":10,"smack-down":10,"tackle":10,"feint-attack":15,"aerial-ace":18,"bulldoze":18,"hidden-power"\
:18,"rock-tomb":18,"swift":18,"belly-drum":20,"bulk-up":20,"counter":20,"defense-curl":20,"focus-ene\
rgy":20,"leer":20,"protect":20,"roar":20,"substitute":20,"swords-dance":20,"taunt":20,"toxic":20,"br\
ick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"see\
d-bomb":26,"thunder-punch":26,"slash":29,"body-slam":36,"charm":36,"hyper-voice":36,"play-rough":36,\
"take-down":36,"scary-face":38,"close-combat":44,"cross-chop":44,"double-edge":44,"dynamic-punch":44\
,"earthquake":44,"focus-blast":44,"hyper-beam":44,"stone-edge":44,"superpower":44,"zap-cannon":44},"\
218":{"smog":1,"ember":6,"rock-throw":8,"fire-spin":10,"flame-charge":10,"mud-slap":10,"rock-smash":\
10,"rollout":10,"smack-down":10,"harden":13,"incinerate":15,"bulldoze":18,"hidden-power":18,"mud-sho\
t":18,"rock-tomb":18,"defense-curl":20,"light-screen":20,"pain-split":20,"protect":20,"reflect":20,"\
stealth-rock":20,"substitute":20,"toxic":20,"will-o-wisp":20,"ancient-power":22,"power-gem":26,"rock\
-slide":29,"heat-wave":36,"take-down":36,"body-slam":41,"recover":43,"double-edge":44,"earthquake":4\
4,"fire-blast":44,"stone-edge":44,"flamethrower":48,"earth-power":50},"219":{"smog":1,"ember":6,"roc\
k-throw":8,"fire-spin":10,"flame-charge":10,"mud-slap":10,"rock-smash":10,"rollout":10,"smack-down":\
10,"harden":13,"incinerate":15,"bulldoze":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"defense\
-curl":20,"light-screen":20,"pain-split":20,"protect":20,"reflect":20,"stealth-rock":20,"substitute"\
:20,"toxic":20,"will-o-wisp":20,"ancient-power":22,"power-gem":26,"rock-slide":29,"heat-wave":36,"ta\
ke-down":36,"body-slam":41,"recover":43,"double-edge":44,"earthquake":44,"fire-blast":44,"flare-blit\
z":44,"hyper-beam":44,"solar-beam":44,"stone-edge":44,"flamethrower":48,"earth-power":50},"220":{"mu\
d-slap":1,"tackle":1,"powder-snow":5,"rock-smash":10,"smack-down":10,"ice-shard":15,"ancient-power":\
18,"bite":18,"bulldoze":18,"hidden-power":18,"ice-fang":18,"mud-shot":18,"rock-tomb":18,"charm":20,"\
defense-curl":20,"haze":20,"light-screen":20,"protect":20,"reflect":20,"roar":20,"scary-face":20,"st\
ealth-rock":20,"substitute":20,"toxic":20,"dig":26,"headbutt":26,"reversal":26,"rock-slide":26,"icy-\
wind":30,"body-slam":36,"earth-power":36,"ice-beam":36,"icicle-crash":36,"take-down":40,"double-edge\
":44,"stone-edge":44,"superpower":44,"earthquake":45,"blizzard":50},"221":{"mud-slap":1,"tackle":1,"\
powder-snow":5,"rock-smash":10,"smack-down":10,"ice-shard":15,"ancient-power":18,"bite":18,"bulldoze\
":18,"hidden-power":18,"ice-fang":18,"mud-shot":18,"rock-tomb":18,"charm":20,"defense-curl":20,"haze\
":20,"light-screen":20,"protect":20,"reflect":20,"roar":20,"scary-face":20,"stealth-rock":20,"substi\
tute":20,"toxic":20,"dig":26,"headbutt":26,"reversal":26,"rock-slide":26,"icy-wind":30,"fury-attack"\
:33,"horn-attack":33,"peck":33,"body-slam":36,"earth-power":36,"ice-beam":36,"icicle-crash":36,"take\
-down":40,"double-edge":44,"hyper-beam":44,"stone-edge":44,"superpower":44,"earthquake":45,"blizzard\
":50},"222":{"harden":1,"tackle":1,"water-gun":5,"bubble":10,"mud-slap":10,"rock-smash":10,"rollout"\
:10,"whirlpool":10,"bulldoze":18,"hidden-power":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"an\
cient-power":20,"calm-mind":20,"confuse-ray":20,"defense-curl":20,"light-screen":20,"protect":20,"re\
flect":20,"screech":20,"stealth-rock":20,"substitute":20,"toxic":20,"bubble-beam":25,"dig":26,"headb\
utt":26,"rock-slide":26,"scald":26,"shadow-ball":26,"sucker-punch":26,"body-slam":36,"ice-beam":36,"\
psychic":36,"surf":36,"power-gem":40,"blizzard":44,"double-edge":44,"earthquake":44,"hydro-pump":44,\
"stone-edge":44,"earth-power":45,"recover":50,"mirror-coat":55},"223":{"water-gun":1,"water-pulse":4\
,"focus-energy":8,"bubble":10,"charge-beam":10,"mud-slap":10,"smack-down":10,"whirlpool":10,"psybeam\
":12,"aurora-beam":16,"assurance":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"mud-shot":18,"\
octazooka":18,"swift":18,"bubble-beam":20,"defense-curl":20,"haze":20,"protect":20,"screech":20,"str\
ing-shot":20,"substitute":20,"supersonic":20,"thunder-wave":20,"toxic":20,"dive":26,"scald":26,"seed\
-bomb":26,"waterfall":26,"ice-beam":32,"bounce":36,"flamethrower":36,"psychic":36,"surf":36,"hydro-p\
ump":38,"blizzard":44,"double-edge":44,"fire-blast":44,"hyper-beam":44},"224":{"water-gun":1,"water-\
pulse":4,"focus-energy":8,"bubble":10,"charge-beam":10,"mud-slap":10,"smack-down":10,"whirlpool":10,\
"psybeam":12,"aurora-beam":16,"assurance":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"mud-sh\
ot":18,"octazooka":18,"swift":18,"bubble-beam":20,"defense-curl":20,"haze":20,"protect":20,"screech"\
:20,"string-shot":20,"substitute":20,"supersonic":20,"thunder-wave":20,"toxic":20,"bind":25,"dive":2\
6,"flash-cannon":26,"scald":26,"seed-bomb":26,"waterfall":26,"ice-beam":32,"bounce":36,"energy-ball"\
:36,"flamethrower":36,"psychic":36,"sludge-bomb":36,"surf":36,"hydro-pump":38,"blizzard":44,"double-\
edge":44,"fire-blast":44,"hyper-beam":44},"225":{"present":1,"ice-shard":10,"mud-slap":10,"quick-att\
ack":10,"rapid-spin":10,"rollout":10,"aerial-ace":18,"assurance":18,"aurora-beam":18,"hidden-power":\
18,"icy-wind":18,"swift":18,"water-pulse":18,"agility":20,"counter":20,"haze":20,"protect":20,"spike\
s":20,"substitute":20,"toxic":20,"drill-peck":25,"air-slash":26,"brick-break":26,"headbutt":26,"ice-\
punch":26,"reversal":26,"seed-bomb":26,"steel-wing":26,"body-slam":36,"bounce":36,"fly":36,"ice-beam\
":36,"take-down":36,"blizzard":44,"brave-bird":44,"double-edge":44,"future-sight":44,"hyper-beam":44\
},"226":{"psybeam":1,"roost":1,"supersonic":1,"tackle":1,"water-gun":1,"wing-attack":1,"bubble":10,"\
mud-slap":10,"twister":10,"whirlpool":10,"water-pulse":12,"aerial-ace":18,"assurance":18,"bulldoze":\
18,"hidden-power":18,"icy-wind":18,"rock-tomb":18,"swift":18,"agility":20,"confuse-ray":20,"haze":20\
,"mirror-coat":20,"protect":20,"string-shot":20,"substitute":20,"toxic":20,"bubble-beam":24,"dive":2\
6,"iron-head":26,"rock-slide":26,"scald":26,"seed-bomb":26,"slam":26,"waterfall":26,"headbutt":28,"a\
ir-slash":32,"body-slam":36,"ice-beam":36,"surf":36,"bounce":40,"blizzard":44,"double-edge":44,"eart\
hquake":44,"hurricane":44,"hyper-beam":44,"take-down":44,"hydro-pump":48},"227":{"leer":1,"peck":1,"\
sand-attack":4,"fury-attack":8,"fury-cutter":10,"mud-slap":10,"pursuit":10,"rock-smash":10,"twister"\
:10,"metal-claw":12,"agility":16,"aerial-ace":18,"assurance":18,"hidden-power":18,"icy-wind":18,"roc\
k-tomb":18,"swift":18,"counter":20,"protect":20,"roar":20,"roost":20,"stealth-rock":20,"substitute":\
20,"swords-dance":20,"taunt":20,"toxic":20,"whirlwind":20,"wing-attack":20,"slash":24,"air-slash":26\
,"dark-pulse":26,"flash-cannon":26,"iron-head":26,"reversal":26,"rock-slide":26,"x-scissor":26,"stee\
l-wing":28,"drill-peck":36,"fly":36,"take-down":36,"double-edge":44,"hurricane":44,"hyper-beam":44,"\
spikes":44,"brave-bird":52},"228":{"ember":1,"leer":1,"smog":8,"fire-spin":10,"flame-charge":10,"mud\
-slap":10,"pursuit":10,"rage":10,"rock-smash":10,"roar":13,"bite":16,"hidden-power":18,"incinerate":\
18,"mud-shot":18,"swift":18,"thunder-fang":18,"charm":20,"counter":20,"pain-split":20,"protect":20,"\
scary-face":20,"substitute":20,"taunt":20,"toxic":20,"will-o-wisp":20,"dark-pulse":26,"headbutt":26,\
"reversal":26,"shadow-ball":26,"sucker-punch":26,"fire-fang":28,"feint-attack":32,"body-slam":36,"he\
at-wave":36,"hyper-voice":36,"sludge-bomb":36,"take-down":36,"double-edge":44,"fire-blast":44,"flame\
thrower":44,"flare-blitz":44,"iron-tail":44,"solar-beam":44,"crunch":49},"229":{"ember":1,"leer":1,"\
smog":8,"fire-spin":10,"flame-charge":10,"mud-slap":10,"pursuit":10,"rage":10,"rock-smash":10,"roar"\
:13,"bite":16,"hidden-power":18,"incinerate":18,"mud-shot":18,"swift":18,"thunder-fang":18,"charm":2\
0,"counter":20,"pain-split":20,"protect":20,"scary-face":20,"substitute":20,"taunt":20,"toxic":20,"w\
ill-o-wisp":20,"dark-pulse":26,"headbutt":26,"reversal":26,"shadow-ball":26,"sucker-punch":26,"fire-\
fang":28,"feint-attack":32,"body-slam":36,"heat-wave":36,"hyper-voice":36,"sludge-bomb":36,"take-dow\
n":36,"double-edge":44,"fire-blast":44,"flamethrower":44,"flare-blitz":44,"hyper-beam":44,"iron-tail\
":44,"solar-beam":44,"crunch":49},"230":{"bubble":1,"leer":1,"octazooka":1,"water-gun":1,"yawn":1,"s\
mokescreen":4,"disable":10,"dragon-rage":10,"flail":10,"signal-beam":10,"splash":10,"twister":10,"fo\
cus-energy":14,"aurora-beam":18,"bubble-beam":18,"flip-turn":18,"icy-wind":18,"swift":18,"dragon-bre\
ath":20,"rage":20,"scale-shot":20,"whirlpool":20,"agility":23,"bide":25,"facade":25,"hidden-power":2\
5,"rest":25,"dive":26,"flash-cannon":26,"headbutt":26,"iron-head":26,"scald":26,"waterfall":27,"liqu\
idation":30,"muddy-water":30,"protect":30,"giga-impact":32,"scary-face":32,"hydro-pump":35,"water-pu\
lse":35,"body-slam":36,"bounce":36,"dragon-pulse":36,"ice-beam":36,"surf":36,"take-down":36,"dragon-\
dance":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"double-edge":44,"hu\
rricane":44,"hyper-beam":44,"outrage":44,"draco-meteor":45,"snowscape":50,"rain-dance":55,"wave-cras\
h":72,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"231":{"defense-curl":1,"growl":1,"tackle":1,"ice-shard":10,"mud-slap":10,"rock-smash":10,"ro\
llout":10,"smack-down":10,"water-gun":10,"ancient-power":18,"bulldoze":18,"hidden-power":18,"mud-sho\
t":18,"rock-tomb":18,"counter":20,"focus-energy":20,"protect":20,"roar":20,"stealth-rock":20,"substi\
tute":20,"toxic":20,"slam":24,"dig":26,"headbutt":26,"iron-head":26,"rock-slide":26,"seed-bomb":26,"\
take-down":30,"charm":33,"body-slam":36,"earth-power":36,"hyper-voice":36,"play-rough":36,"double-ed\
ge":42,"earthquake":44,"iron-tail":44,"stone-edge":44,"superpower":44},"232":{"defense-curl":1,"grow\
l":1,"tackle":1,"ice-shard":10,"mud-slap":10,"rock-smash":10,"rollout":10,"smack-down":10,"water-gun\
":10,"ancient-power":18,"bulldoze":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"counter":20,"f\
ocus-energy":20,"protect":20,"roar":20,"stealth-rock":20,"substitute":20,"toxic":20,"slam":24,"assur\
ance":25,"fire-fang":25,"fury-attack":25,"horn-attack":25,"ice-fang":25,"rapid-spin":25,"thunder-fan\
g":25,"dig":26,"headbutt":26,"iron-head":26,"poison-jab":26,"rock-slide":26,"seed-bomb":26,"take-dow\
n":30,"charm":33,"body-slam":36,"bounce":36,"earth-power":36,"hyper-voice":36,"play-rough":36,"scary\
-face":37,"double-edge":42,"earthquake":44,"hyper-beam":44,"iron-tail":44,"stone-edge":44,"superpowe\
r":44},"233":{"confuse-ray":1,"defense-curl":1,"sharpen":1,"tackle":1,"thunder-shock":5,"psybeam":7,\
"agility":9,"thunder-wave":9,"last-resort":15,"pain-split":15,"spark":15,"aerial-ace":18,"barrier":1\
8,"electroweb":18,"icy-wind":18,"recover":18,"swift":18,"flash":20,"rage":20,"teleport":20,"tri-atta\
ck":21,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"volt-swit\
ch":25,"headbutt":26,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"signal-beam":29,"flash-cannon\
":30,"protect":30,"psywave":30,"thunderbolt":30,"lock-on":32,"charge":35,"dream-eater":35,"reflect":\
35,"ice-beam":36,"psychic":36,"take-down":36,"thief":36,"discharge":40,"double-team":40,"endure":40,\
"hyper-beam":40,"nightmare":40,"substitute":40,"toxic":40,"blizzard":44,"iron-tail":44,"solar-beam":\
44,"thunder":44,"zap-cannon":44,"giga-impact":45,"double-edge":50,"gravity":50,"rain-dance":50,"self\
-destruct":50,"sunny-day":50,"trick-room":55,"wonder-room":55,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"234":{"tackle":1,"leer":3,"astonish"\
:7,"charge-beam":10,"confusion":10,"double-kick":10,"hypnosis":10,"mud-slap":10,"rage":10,"stomp":13\
,"sand-attack":16,"bite":18,"bulldoze":18,"hidden-power":18,"psybeam":18,"swift":18,"agility":20,"di\
sable":20,"light-screen":20,"protect":20,"reflect":20,"roar":20,"scary-face":20,"substitute":20,"thu\
nder-wave":20,"toxic":20,"confuse-ray":23,"dig":26,"extrasensory":26,"headbutt":26,"lunge":26,"psysh\
ock":26,"shadow-ball":26,"sucker-punch":26,"calm-mind":27,"take-down":30,"body-slam":36,"bounce":36,\
"earth-power":36,"energy-ball":36,"psychic":36,"thunderbolt":36,"wild-charge":36,"zen-headbutt":38,"\
double-edge":44,"earthquake":44,"future-sight":44,"hyper-beam":44,"iron-tail":44,"megahorn":44,"sola\
r-beam":44,"thunder":44},"235":{},"236":{"focus-energy":1,"tackle":1,"bullet-punch":10,"counter":10,\
"mach-punch":10,"mind-reader":10,"pursuit":10,"rapid-spin":10,"covet":15,"seismic-toss":15,"bulldoze\
":18,"hidden-power":18,"swift":18,"mud-slap":20,"rock-smash":20,"vacuum-wave":20,"facade":25,"low-ki\
ck":25,"rest":25,"brick-break":26,"headbutt":26,"rock-slide":26,"mega-punch":30,"protect":30,"streng\
th":30,"work-up":35,"body-slam":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitut\
e":40,"toxic":40,"double-edge":44,"earthquake":44,"high-jump-kick":44,"mega-kick":45,"bulk-up":50,"r\
ain-dance":50,"sunny-day":50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"237":{"focus-energy":1,"tackle":1,"bullet-punch":10,"counter":10,"mac\
h-punch":10,"mind-reader":10,"pursuit":10,"rapid-spin":10,"covet":15,"seismic-toss":15,"bulldoze":18\
,"hidden-power":18,"swift":18,"gyro-ball":20,"mud-slap":20,"quick-attack":20,"rock-smash":20,"rollin\
g-kick":20,"rollout":20,"triple-kick":20,"twister":20,"vacuum-wave":20,"sucker-punch":24,"aerial-ace\
":25,"facade":25,"low-kick":25,"rest":25,"brick-break":26,"headbutt":26,"reversal":26,"rock-slide":2\
6,"agility":28,"mega-punch":30,"protect":30,"strength":30,"dig":32,"work-up":35,"body-slam":36,"take\
-down":36,"thief":36,"close-combat":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"doub\
le-edge":44,"earthquake":44,"focus-blast":44,"high-jump-kick":44,"stone-edge":44,"giga-impact":45,"m\
ega-kick":45,"bulk-up":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"238":{"l\
ick":1,"pound":1,"powder-snow":4,"lovely-kiss":10,"meditate":10,"wish":10,"confusion":12,"counter":1\
5,"seismic-toss":15,"signal-beam":15,"covet":16,"hidden-power":18,"icy-wind":18,"sing":18,"water-pul\
se":18,"flash":20,"mud-slap":20,"charm":25,"draining-kiss":25,"facade":25,"payback":25,"rest":25,"ps\
yshock":26,"shadow-ball":26,"zen-headbutt":26,"ice-punch":28,"mega-punch":30,"protect":30,"psychic":\
32,"dream-eater":35,"light-screen":35,"reflect":35,"body-slam":36,"ice-beam":36,"sweet-kiss":36,"thi\
ef":36,"double-team":40,"endure":40,"mean-look":40,"nightmare":40,"substitute":40,"toxic":40,"perish\
-song":41,"double-edge":44,"dynamic-punch":44,"calm-mind":45,"mega-kick":45,"nasty-plot":45,"blizzar\
d":48,"rain-dance":50,"snowscape":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":10,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"239":{"leer"\
:1,"quick-attack":1,"thunder-shock":4,"charge":8,"barrier":10,"karate-chop":10,"meditate":10,"rollin\
g-kick":10,"swift":12,"counter":15,"covet":15,"seismic-toss":15,"shock-wave":15,"signal-beam":15,"el\
ectroweb":18,"hidden-power":18,"spark":18,"thunder-wave":18,"flash":20,"mud-slap":20,"rock-smash":20\
,"electro-ball":22,"screech":24,"charge-beam":25,"facade":25,"knock-off":25,"rest":25,"brick-break":\
26,"fire-punch":26,"headbutt":26,"ice-punch":26,"volt-switch":26,"thunder-punch":28,"mega-punch":30,\
"protect":30,"discharge":32,"electric-terrain":35,"taunt":35,"body-slam":36,"low-kick":36,"psychic":\
36,"take-down":36,"thief":36,"wild-charge":36,"double-team":40,"endure":40,"substitute":40,"thunderb\
olt":40,"toxic":40,"cross-chop":44,"double-edge":44,"dynamic-punch":44,"focus-blast":44,"light-scree\
n":44,"supercell-slam":44,"zap-cannon":44,"focus-punch":45,"mega-kick":45,"thunder":48,"rain-dance":\
50,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"240":{"leer":1,"smog":1,"ember":4,"tackle":6,"smokescreen":8,"barrier":10,"belly-drum":10,"kara\
te-chop":10,"mach-punch":10,"counter":15,"covet":15,"fire-spin":15,"seismic-toss":15,"flame-wheel":1\
6,"feint-attack":18,"hidden-power":18,"incinerate":18,"poison-gas":18,"confuse-ray":20,"mud-slap":20\
,"rock-smash":20,"flame-burst":22,"scary-face":24,"facade":25,"flame-charge":25,"rest":25,"screech":\
25,"brick-break":26,"headbutt":26,"poison-jab":26,"thunder-punch":26,"fire-punch":28,"mega-punch":30\
,"protect":30,"sunny-day":31,"focus-energy":35,"body-slam":36,"heat-wave":36,"low-kick":36,"psychic"\
:36,"take-down":36,"thief":36,"double-team":40,"endure":40,"flamethrower":40,"substitute":40,"toxic"\
:40,"will-o-wisp":40,"cross-chop":44,"double-edge":44,"dynamic-punch":44,"flare-blitz":44,"iron-tail\
":44,"focus-punch":45,"mega-kick":45,"overheat":45,"fire-blast":48,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"241":{"growl":1,"tackle":1,"rol\
lout":5,"defense-curl":10,"mud-slap":10,"rock-smash":10,"whirlpool":10,"stomp":15,"bulldoze":18,"hid\
den-power":18,"icy-wind":18,"rock-tomb":18,"water-pulse":18,"counter":20,"protect":20,"stealth-rock"\
:20,"substitute":20,"thunder-wave":20,"toxic":20,"headbutt":25,"brick-break":26,"fire-punch":26,"ice\
-punch":26,"iron-head":26,"present":26,"reversal":26,"rock-slide":26,"shadow-ball":26,"thunder-punch\
":26,"zen-headbutt":30,"milk-drink":35,"ice-beam":36,"surf":36,"thunderbolt":36,"body-slam":40,"bliz\
zard":44,"double-edge":44,"dynamic-punch":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-\
tail":44,"solar-beam":44,"thunder":44,"zap-cannon":44,"play-rough":45,"charm":50},"242":{"charm":1,"\
mean-look":1,"pound":1,"tackle":1,"defense-curl":4,"disarming-voice":6,"sweet-kiss":8,"counter":10,"\
last-resort":10,"seismic-toss":10,"double-slap":15,"growl":15,"mud-slap":15,"rollout":15,"tail-whip"\
:15,"covet":16,"sing":16,"draining-kiss":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"water-p\
ulse":18,"flash":20,"rage":20,"rock-smash":20,"teleport":20,"water-gun":20,"bide":25,"bubble-beam":2\
5,"bulldoze":25,"calm-mind":25,"charge-beam":25,"facade":25,"rest":25,"rock-tomb":25,"shock-wave":25\
,"swift":25,"brick-break":26,"dazzling-gleam":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"prese\
nt":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"alluri\
ng-voice":30,"mega-punch":30,"protect":30,"psywave":30,"strength":30,"soft-boiled":34,"dream-eater":\
35,"dynamic-punch":35,"egg-bomb":35,"electric-terrain":35,"light-screen":35,"reflect":35,"thunder-wa\
ve":35,"work-up":35,"body-slam":36,"flamethrower":36,"hyper-voice":36,"ice-beam":36,"psychic":36,"ta\
ke-down":36,"thief":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"endure":40,"substitute":4\
0,"toxic":40,"healing-wish":42,"double-edge":43,"blizzard":44,"earthquake":44,"fire-blast":44,"focus\
-blast":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"thunder":44,"focus-punch":45,"giga-impact\
":45,"mega-kick":45,"stealth-rock":45,"zap-cannon":45,"gravity":50,"rain-dance":50,"sandstorm":50,"s\
nowscape":50,"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"minimize":1,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"243":{"extreme-speed":1,"leer":1,"quick-attack":1,"thunder-shock":1,"s\
park":6,"charge-beam":10,"mud-slap":10,"rock-smash":10,"bite":12,"bulldoze":18,"calm-mind":18,"elect\
roweb":18,"hidden-power":18,"swift":18,"agility":20,"light-screen":20,"protect":20,"scary-face":20,"\
substitute":20,"thunder-wave":20,"toxic":20,"roar":24,"aura-sphere":26,"dig":26,"headbutt":26,"iron-\
head":26,"scald":26,"shadow-ball":26,"volt-switch":26,"thunder-fang":30,"body-slam":36,"take-down":3\
6,"thunderbolt":36,"wild-charge":36,"crunch":42,"double-edge":44,"hyper-beam":44,"iron-tail":44,"sup\
ercell-slam":44,"extrasensory":48,"discharge":54,"reflect":60,"thunder":72,"zap-cannon":78},"244":{"\
ember":1,"extreme-speed":1,"leer":1,"stomp":1,"flame-wheel":6,"fire-spin":10,"flame-charge":10,"mud-\
slap":10,"rock-smash":10,"bite":12,"bulldoze":18,"calm-mind":18,"hidden-power":18,"incinerate":18,"s\
wift":18,"agility":20,"protect":20,"reflect":20,"substitute":20,"toxic":20,"will-o-wisp":20,"roar":2\
4,"dig":26,"headbutt":26,"iron-head":26,"reversal":26,"shadow-ball":26,"fire-fang":30,"sacred-fire":\
30,"body-slam":36,"flamethrower":36,"heat-wave":36,"scary-face":36,"take-down":36,"crunch":42,"doubl\
e-edge":44,"flare-blitz":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"stone-edge":44,"extrasen\
sory":48,"fire-blast":72},"245":{"extreme-speed":1,"gust":1,"leer":1,"water-gun":1,"water-pulse":6,"\
mud-slap":10,"rock-smash":10,"whirlpool":10,"bite":12,"aurora-beam":18,"bubble-beam":18,"bulldoze":1\
8,"calm-mind":18,"hidden-power":18,"icy-wind":18,"swift":18,"agility":20,"protect":20,"reflect":20,"\
substitute":20,"toxic":20,"roar":24,"air-slash":26,"dig":26,"dive":26,"headbutt":26,"iron-head":26,"\
scald":26,"shadow-ball":26,"waterfall":26,"ice-fang":30,"body-slam":36,"ice-beam":36,"take-down":36,\
"crunch":42,"double-edge":44,"hyper-beam":44,"iron-tail":44,"extrasensory":48,"surf":54,"mirror-coat\
":60,"hydro-pump":72,"blizzard":78},"246":{"leer":1,"tackle":1,"rock-throw":3,"bite":9,"mud-slap":10\
,"pursuit":10,"rock-smash":10,"smack-down":10,"scary-face":12,"rock-slide":15,"ancient-power":18,"as\
surance":18,"bulldoze":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"stomp":18,"focus-energy":2\
0,"protect":20,"stealth-rock":20,"substitute":20,"taunt":20,"toxic":20,"screech":21,"dark-pulse":24,\
"brick-break":26,"dig":26,"headbutt":26,"iron-head":26,"crunch":27,"earthquake":31,"stone-edge":33,"\
body-slam":36,"earth-power":36,"take-down":36,"hyper-beam":42,"double-edge":44,"iron-tail":44,"outra\
ge":44,"superpower":44},"247":{"leer":1,"tackle":1,"rock-throw":3,"bite":9,"mud-slap":10,"pursuit":1\
0,"rock-smash":10,"smack-down":10,"scary-face":12,"rock-slide":15,"ancient-power":18,"assurance":18,\
"bulldoze":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"stomp":18,"focus-energy":20,"protect":\
20,"stealth-rock":20,"substitute":20,"taunt":20,"toxic":20,"screech":21,"dark-pulse":24,"brick-break\
":26,"dig":26,"headbutt":26,"iron-head":26,"crunch":27,"aerial-ace":30,"earthquake":31,"stone-edge":\
33,"body-slam":36,"earth-power":36,"take-down":36,"hyper-beam":42,"double-edge":44,"iron-tail":44,"o\
utrage":44,"superpower":44},"248":{"leer":1,"tackle":1,"rock-throw":3,"bite":9,"mud-slap":10,"pursui\
t":10,"rock-smash":10,"smack-down":10,"scary-face":12,"rock-slide":15,"ancient-power":18,"assurance"\
:18,"bulldoze":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"stomp":18,"focus-energy":20,"prote\
ct":20,"stealth-rock":20,"substitute":20,"taunt":20,"toxic":20,"screech":21,"dark-pulse":24,"brick-b\
reak":26,"dig":26,"headbutt":26,"iron-head":26,"crunch":27,"aerial-ace":30,"earthquake":31,"stone-ed\
ge":33,"body-slam":36,"earth-power":36,"take-down":36,"hyper-beam":42,"double-edge":44,"iron-tail":4\
4,"outrage":44,"superpower":44,"blizzard":55,"counter":55,"dragon-breath":55,"dragon-pulse":55,"drag\
on-tail":55,"dynamic-punch":55,"fire-blast":55,"fire-fang":55,"fire-punch":55,"flamethrower":55,"foc\
us-blast":55,"fury-cutter":55,"hydro-pump":55,"ice-beam":55,"ice-fang":55,"ice-punch":55,"icy-wind":\
55,"incinerate":55,"low-kick":55,"power-gem":55,"roar":55,"surf":55,"thunder":55,"thunder-fang":55,"\
thunder-punch":55,"thunder-wave":55,"thunderbolt":55,"water-pulse":55,"whirlpool":55},"249":{"ancien\
t-power":1,"gust":1,"whirlwind":1,"charge-beam":10,"mud-slap":10,"rock-smash":10,"twister":10,"whirl\
pool":10,"aerial-ace":18,"bulldoze":18,"dragon-breath":18,"dragon-tail":18,"hidden-power":18,"icy-wi\
nd":18,"swift":18,"water-pulse":18,"light-screen":20,"protect":20,"reflect":20,"roar":20,"roost":20,\
"scary-face":20,"substitute":20,"thunder-wave":20,"toxic":20,"air-slash":26,"dive":26,"giga-drain":2\
6,"headbutt":26,"iron-head":26,"psyshock":26,"shadow-ball":26,"steel-wing":26,"waterfall":26,"zen-he\
adbutt":26,"calm-mind":27,"body-slam":36,"dragon-pulse":36,"earth-power":36,"extrasensory":36,"fly":\
36,"hyper-voice":36,"ice-beam":36,"psychic":36,"surf":36,"take-down":36,"thunderbolt":36,"blizzard":\
44,"brave-bird":44,"double-edge":44,"earthquake":44,"hurricane":44,"hyper-beam":44,"iron-tail":44,"t\
hunder":44,"zap-cannon":44,"recover":45,"aeroblast":54,"hydro-pump":72,"future-sight":81},"250":{"an\
cient-power":1,"gust":1,"whirlwind":1,"charge-beam":10,"fire-spin":10,"flame-charge":10,"mud-slap":1\
0,"rock-smash":10,"twister":10,"aerial-ace":18,"bulldoze":18,"dragon-breath":18,"hidden-power":18,"i\
ncinerate":18,"swift":18,"light-screen":20,"protect":20,"reflect":20,"roar":20,"roost":20,"substitut\
e":20,"thunder-wave":20,"toxic":20,"will-o-wisp":20,"air-slash":26,"giga-drain":26,"iron-head":26,"m\
ystical-fire":26,"shadow-ball":26,"steel-wing":26,"zen-headbutt":26,"calm-mind":27,"body-slam":36,"e\
arth-power":36,"extrasensory":36,"flamethrower":36,"fly":36,"heat-wave":36,"hyper-voice":36,"psychic\
":36,"take-down":36,"thunderbolt":36,"brave-bird":44,"double-edge":44,"earthquake":44,"flare-blitz":\
44,"hurricane":44,"hyper-beam":44,"solar-beam":44,"thunder":44,"zap-cannon":44,"recover":45,"sacred-\
fire":54,"fire-blast":72,"future-sight":81},"251":{"confusion":1,"charge-beam":10,"mud-slap":10,"aer\
ial-ace":18,"hidden-power":18,"silver-wind":18,"swift":18,"water-pulse":18,"calm-mind":20,"defense-c\
url":20,"light-screen":20,"protect":20,"reflect":20,"stealth-rock":20,"substitute":20,"swords-dance"\
:20,"synthesis":20,"thunder-wave":20,"toxic":20,"aura-sphere":26,"dazzling-gleam":26,"giga-drain":26\
,"seed-bomb":26,"shadow-ball":26,"sucker-punch":26,"u-turn":26,"zen-headbutt":26,"ancient-power":30,\
"earth-power":36,"energy-ball":36,"psychic":36,"double-edge":44,"hyper-beam":44,"solar-beam":44,"lee\
ch-seed":50,"recover":60,"future-sight":70},"439":{"barrier":1,"confusion":1,"pound":1,"tackle":1,"h\
ypnosis":6,"meditate":8,"confuse-ray":10,"healing-wish":10,"double-slap":11,"iron-defense":11,"covet\
":15,"mud-slap":15,"signal-beam":15,"hidden-power":18,"icy-wind":18,"zen-headbutt":18,"flash":20,"ha\
ze":20,"mist":20,"protect":20,"smokescreen":20,"light-screen":22,"reflect":22,"charge-beam":25,"char\
m":25,"facade":25,"psybeam":25,"rest":25,"shock-wave":25,"brick-break":26,"headbutt":26,"psyshock":2\
6,"shadow-ball":26,"substitute":29,"energy-ball":30,"psychic":34,"dream-eater":35,"psychic-terrain":\
35,"taunt":35,"thunder-wave":35,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"sucker-pun\
ch":40,"toxic":40,"calm-mind":43,"dazzling-gleam":44,"future-sight":44,"solar-beam":44,"thunder":44,\
"focus-punch":45,"nasty-plot":45,"stealth-rock":45,"rain-dance":50,"sunny-day":50,"magic-room":55,"t\
rick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"440":{"charm":1,"pound":1,"tackle":1,"defense-curl":4,"disarming-vo\
ice":6,"sweet-kiss":8,"counter":10,"last-resort":10,"seismic-toss":10,"mud-slap":15,"rollout":15,"co\
vet":16,"draining-kiss":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"water-pulse":18,"flash":\
20,"calm-mind":25,"facade":25,"rest":25,"shock-wave":25,"headbutt":26,"present":26,"shadow-ball":26,\
"zen-headbutt":26,"protect":30,"soft-boiled":34,"dream-eater":35,"light-screen":35,"thunder-wave":35\
,"work-up":35,"flamethrower":36,"hyper-voice":36,"psychic":36,"take-down":36,"double-team":40,"endur\
e":40,"substitute":40,"toxic":40,"double-edge":43,"fire-blast":44,"solar-beam":44,"gravity":50,"rain\
-dance":50,"snowscape":50,"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"minimize":1,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"446":{"last-resort":1,"lick":1,"rollout":1,"tackle":1,"de\
fense-curl":4,"amnesia":9,"rest":9,"counter":10,"fissure":10,"pursuit":10,"whirlwind":10,"covet":12,\
"bulldoze":15,"bite":16,"hidden-power":18,"icy-wind":18,"incinerate":18,"rock-tomb":18,"water-pulse"\
:18,"mud-slap":20,"pay-day":20,"rock-smash":20,"screech":20,"whirlpool":20,"body-slam":25,"charm":25\
,"facade":25,"shock-wave":25,"brick-break":26,"crunch":26,"dig":26,"fire-punch":26,"headbutt":26,"ic\
e-punch":26,"rock-slide":26,"seed-bomb":26,"shadow-ball":26,"thunder-punch":26,"zen-headbutt":29,"me\
ga-punch":30,"protect":30,"strength":30,"work-up":35,"flamethrower":36,"hyper-voice":36,"ice-beam":3\
6,"psychic":36,"self-destruct":36,"surf":36,"take-down":36,"thunderbolt":36,"high-horsepower":37,"do\
uble-team":40,"endure":40,"substitute":40,"toxic":40,"belly-drum":44,"blizzard":44,"earthquake":44,"\
fire-blast":44,"flail":44,"hydro-pump":44,"solar-beam":44,"superpower":44,"thunder":44,"focus-punch"\
:45,"mega-kick":45,"double-edge":46,"rain-dance":50,"sandstorm":50,"sunny-day":50,"giga-impact":57,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":44},\
"462":{"barrier":1,"mirror-coat":1,"supersonic":1,"tackle":1,"thunder-shock":1,"thunder-wave":7,"son\
ic-boom":11,"electro-ball":12,"light-screen":13,"signal-beam":15,"gyro-ball":16,"electroweb":18,"spa\
rk":18,"flash":20,"rage":20,"rollout":20,"teleport":20,"screech":24,"bide":25,"charge-beam":25,"faca\
de":25,"flash-cannon":25,"hidden-power":25,"rest":25,"shock-wave":25,"volt-switch":25,"headbutt":26,\
"lock-on":27,"giga-impact":30,"iron-head":30,"protect":30,"thunderbolt":30,"tri-attack":30,"swift":3\
3,"charge":35,"confuse-ray":35,"electric-terrain":35,"iron-defense":35,"reflect":35,"body-slam":36,"\
discharge":36,"self-destruct":36,"take-down":36,"wild-charge":36,"double-team":40,"endure":40,"subst\
itute":40,"toxic":40,"thunder":43,"double-edge":44,"explosion":44,"hyper-beam":44,"supercell-slam":4\
4,"steel-beam":45,"zap-cannon":45,"gravity":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"heavy-slam":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"463":\
{"belly-drum":1,"defense-curl":1,"lick":1,"supersonic":1,"tackle":1,"rest":6,"rollout":6,"stomp":7,"\
acid":10,"bulldoze":11,"knock-off":13,"aqua-tail":15,"disable":15,"bubble-beam":18,"dragon-tail":18,\
"icy-wind":18,"incinerate":18,"rock-tomb":18,"water-pulse":18,"zen-headbutt":18,"mud-slap":20,"rage"\
:20,"rock-smash":20,"water-gun":20,"whirlpool":20,"bide":25,"bind":1,"cut":25,"facade":25,"hidden-po\
wer":25,"shock-wave":25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"rock\
-slide":26,"shadow-ball":26,"thunder-punch":26,"slam":29,"mega-punch":30,"muddy-water":30,"protect":\
30,"seismic-toss":30,"strength":30,"amnesia":35,"counter":35,"dream-eater":35,"dynamic-punch":35,"hy\
dro-pump":35,"screech":35,"work-up":35,"body-slam":36,"flamethrower":36,"ice-beam":36,"surf":36,"tak\
e-down":36,"thief":36,"thunderbolt":36,"double-edge":38,"double-team":40,"endure":40,"gyro-ball":40,\
"mean-look":40,"nightmare":40,"self-destruct":40,"substitute":40,"thrash":40,"toxic":40,"giga-impact\
":43,"blizzard":44,"earthquake":44,"explosion":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"\
iron-tail":44,"solar-beam":44,"thunder":44,"focus-punch":45,"mega-kick":45,"power-whip":45,"fissure"\
:50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"swords-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"terrain-pulse":25,"return":35,"frustration":35,"natural-gift":25},"464":{"horn-\
attack":1,"reversal":1,"rock-wrecker":1,"sand-attack":1,"tackle":1,"tail-whip":1,"fury-attack":5,"sm\
ack-down":5,"bulldoze":6,"stomp":8,"scary-face":9,"counter":10,"crush-claw":10,"pursuit":10,"thrash"\
:10,"rock-smash":11,"aqua-tail":15,"ancient-power":18,"fire-fang":18,"ice-fang":18,"icy-wind":18,"in\
cinerate":18,"mud-shot":18,"rock-tomb":18,"stealth-rock":18,"thunder-fang":18,"rock-throw":19,"mud-s\
lap":20,"rage":20,"roar":20,"rollout":20,"rock-blast":23,"bide":25,"facade":25,"hidden-power":25,"me\
tal-claw":25,"payback":25,"rest":25,"rock-slide":25,"scorching-sands":25,"shock-wave":25,"smart-stri\
ke":25,"crunch":26,"dig":26,"flash-cannon":26,"headbutt":26,"iron-head":26,"poison-jab":26,"protect"\
:30,"strength":30,"take-down":31,"high-horsepower":34,"rock-polish":35,"body-slam":36,"dragon-pulse"\
:36,"earth-power":36,"flamethrower":36,"ice-beam":36,"thief":36,"thunderbolt":36,"horn-drill":37,"me\
gahorn":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"stone-edge":41,"brick-break":42,\
"bubble-beam":42,"cut":42,"dragon-tail":42,"dynamic-punch":42,"fire-punch":42,"focus-punch":42,"fury\
-cutter":42,"hydro-pump":42,"ice-punch":42,"iron-defense":42,"mean-look":42,"mega-kick":42,"mega-pun\
ch":42,"pay-day":42,"seismic-toss":42,"shadow-claw":42,"surf":42,"thunder-punch":42,"water-gun":42,"\
whirlpool":42,"double-edge":43,"blizzard":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-\
tail":44,"outrage":44,"supercell-slam":44,"superpower":44,"thunder":44,"earthquake":45,"zap-cannon":\
45,"fissure":50,"leer":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"swords-dance":50,"giga-impa\
ct":52,"brutal-swing":20,"attract":20,"captivate":20,"heavy-slam":25,"heat-crash":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"465":{"absorb":1,"bind":1,"sleep-powder":4,"stun-spore":4,"vine-whip":7,"\
growth":8,"confusion":10,"flail":10,"poison-powder":11,"mega-drain":12,"pain-split":15,"synthesis":1\
5,"bullet-seed":20,"flash":20,"morning-sun":20,"rage":20,"rock-smash":20,"ancient-power":24,"bide":2\
5,"cut":25,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"headbutt":26,"knock-off":27,"ene\
rgy-ball":30,"protect":30,"seed-bomb":30,"giga-drain":32,"reflect":35,"body-slam":36,"sludge-bomb":3\
6,"take-down":36,"thief":36,"leech-seed":39,"aerial-ace":40,"brick-break":40,"bulldoze":40,"double-t\
eam":40,"endure":40,"mean-look":40,"mud-slap":40,"payback":40,"poison-jab":40,"rock-slide":40,"rock-\
tomb":40,"slam":40,"strength":40,"substitute":40,"toxic":40,"double-edge":44,"earthquake":44,"focus-\
blast":44,"hyper-beam":44,"solar-beam":44,"giga-impact":45,"leaf-storm":45,"grassy-terrain":48,"powe\
r-whip":48,"amnesia":49,"sunny-day":50,"swords-dance":50,"brutal-swing":40,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":33},"466":{"leer":1,"quick-a\
ttack":1,"thunder-shock":4,"charge":8,"barrier":10,"karate-chop":10,"meditate":10,"rolling-kick":10,\
"swift":12,"counter":15,"covet":15,"seismic-toss":15,"shock-wave":15,"signal-beam":15,"electroweb":1\
8,"hidden-power":18,"spark":18,"thunder-wave":18,"flash":20,"mud-slap":20,"rock-smash":20,"electro-b\
all":22,"screech":24,"bulldoze":25,"charge-beam":25,"facade":25,"knock-off":25,"rest":25,"rock-tomb"\
:25,"brick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"rock-slide":26,"volt-swi\
tch":26,"thunder-punch":28,"bide":30,"bulk-up":30,"mega-punch":30,"protect":30,"psywave":30,"rage":3\
0,"reflect":30,"strength":30,"teleport":30,"discharge":32,"electric-terrain":35,"taunt":35,"body-sla\
m":36,"flamethrower":36,"low-kick":36,"psychic":36,"take-down":36,"thief":36,"wild-charge":36,"doubl\
e-team":40,"endure":40,"substitute":40,"thunderbolt":40,"toxic":40,"cross-chop":44,"double-edge":44,\
"dynamic-punch":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"light-screen":44\
,"supercell-slam":44,"zap-cannon":44,"focus-punch":45,"mega-kick":45,"thunder":48,"rain-dance":50,"g\
iga-impact":64,"attract":20,"captivate":20,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"467":{"leer":1,"smog":1,"ember":4,"tackle":6,"smokescreen":8,"barrier":10,"belly-dr\
um":10,"karate-chop":10,"mach-punch":10,"counter":15,"covet":15,"fire-spin":15,"seismic-toss":15,"fl\
ame-wheel":16,"feint-attack":18,"hidden-power":18,"incinerate":18,"poison-gas":18,"confuse-ray":20,"\
mud-slap":20,"rock-smash":20,"flame-burst":22,"scary-face":24,"bulldoze":25,"facade":25,"flame-charg\
e":25,"rest":25,"rock-tomb":25,"screech":25,"brick-break":26,"headbutt":26,"mystical-fire":26,"poiso\
n-jab":26,"rock-slide":26,"thunder-punch":26,"fire-punch":28,"bide":30,"giga-impact":30,"knock-off":\
30,"mega-punch":30,"protect":30,"psywave":30,"rage":30,"roar":30,"scorching-sands":30,"strength":30,\
"taunt":30,"teleport":30,"sunny-day":31,"focus-energy":35,"body-slam":36,"heat-wave":36,"hyper-voice\
":36,"low-kick":36,"psychic":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure"\
:40,"flamethrower":40,"substitute":40,"toxic":40,"will-o-wisp":40,"cross-chop":44,"double-edge":44,"\
dynamic-punch":44,"earthquake":44,"flare-blitz":44,"focus-blast":44,"iron-tail":44,"solar-beam":44,"\
focus-punch":45,"mega-kick":45,"overheat":45,"fire-blast":48,"hyper-beam":64,"attract":20,"captivate":20,"heat-crash":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"470":{"covet":1,"grow\
l":1,"razor-leaf":1,"sand-attack":1,"sleep-powder":1,"tackle":1,"tail-whip":1,"quick-attack":6,"doub\
le-kick":10,"flail":10,"swift":10,"wish":10,"yawn":10,"fury-cutter":15,"bite":17,"bullet-seed":20,"f\
lash":20,"leech-seed":20,"magical-leaf":20,"mud-slap":20,"pay-day":20,"rage":20,"roar":20,"rock-smas\
h":20,"aerial-ace":25,"bide":25,"facade":25,"giga-drain":25,"hidden-power":25,"knock-off":25,"leaf-b\
lade":25,"mud-shot":25,"rest":25,"dig":26,"headbutt":26,"seed-bomb":26,"shadow-ball":26,"x-scissor":\
26,"charm":29,"swords-dance":29,"synthesis":29,"alluring-voice":30,"hyper-voice":30,"protect":30,"st\
rength":30,"take-down":30,"calm-mind":34,"reflect":35,"taunt":35,"work-up":35,"body-slam":36,"energy\
-ball":36,"focus-energy":36,"double-edge":38,"double-team":40,"endure":40,"substitute":40,"toxic":40\
,"last-resort":41,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"giga-impact":45,"petal-dance":45,"\
leaf-storm":50,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":10,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"471":{"covet":1,"growl":1,"icy-wind":1,"mist":1,"pow\
der-snow":1,"sand-attack":1,"tackle":1,"tail-whip":1,"quick-attack":6,"double-kick":10,"flail":10,"s\
wift":10,"wish":10,"yawn":10,"aqua-tail":15,"signal-beam":15,"bite":17,"ice-fang":20,"ice-shard":20,\
"icicle-spear":20,"mud-slap":20,"pay-day":20,"rage":20,"roar":20,"rock-smash":20,"bide":25,"facade":\
25,"hidden-power":25,"ice-beam":25,"mud-shot":25,"rest":25,"water-pulse":25,"dig":26,"headbutt":26,"\
shadow-ball":26,"barrier":29,"charm":29,"alluring-voice":30,"hyper-voice":30,"protect":30,"strength"\
:30,"take-down":30,"mirror-coat":33,"calm-mind":34,"haze":35,"reflect":35,"snowscape":35,"taunt":35,\
"work-up":35,"body-slam":36,"focus-energy":36,"double-edge":38,"double-team":40,"endure":40,"substit\
ute":40,"toxic":40,"last-resort":41,"hyper-beam":44,"iron-tail":44,"blizzard":45,"giga-impact":45,"g\
ravity":50,"rain-dance":50,"sheer-cold":50,"sunny-day":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"disarming-voice":15,"natural-gift":15},"474":{"confuse-ray":1,"defense-curl":1,"\
nasty-plot":1,"sharpen":1,"tackle":1,"thunder-shock":5,"psybeam":7,"agility":9,"thunder-wave":9,"las\
t-resort":15,"pain-split":15,"spark":15,"aerial-ace":18,"barrier":18,"electroweb":18,"icy-wind":18,"\
recover":18,"swift":18,"flash":20,"rage":20,"teleport":20,"tri-attack":21,"bide":25,"charge-beam":25\
,"facade":25,"hidden-power":25,"rest":25,"shock-wave":25,"volt-switch":25,"dark-pulse":26,"headbutt"\
:26,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"signal-beam":29,"flash-cannon":30,"protect":30\
,"psywave":30,"thunderbolt":30,"lock-on":32,"charge":35,"dream-eater":35,"reflect":35,"ice-beam":36,\
"psychic":36,"take-down":36,"thief":36,"discharge":40,"double-team":40,"endure":40,"hyper-beam":40,"\
nightmare":40,"substitute":40,"toxic":40,"blizzard":44,"iron-tail":44,"solar-beam":44,"thunder":44,"\
zap-cannon":44,"giga-impact":45,"double-edge":50,"gravity":50,"rain-dance":50,"self-destruct":50,"su\
nny-day":50,"trick-room":55,"wonder-room":55,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"700":{"covet":1,"disarming-voice":1,"growl":1,"mist":\
1,"sand-attack":1,"tackle":1,"tail-whip":1,"quick-attack":6,"double-kick":10,"flail":10,"swift":10,"\
wish":10,"yawn":10,"rock-smash":15,"bite":17,"draining-kiss":20,"flash":20,"mud-slap":20,"pay-day":2\
0,"rage":20,"roar":20,"bide":25,"cut":25,"facade":25,"hidden-power":25,"light-screen":25,"magical-le\
af":25,"play-rough":25,"rest":25,"dazzling-gleam":26,"dig":26,"headbutt":26,"mystical-fire":26,"psys\
hock":26,"shadow-ball":26,"charm":29,"alluring-voice":30,"hyper-voice":30,"protect":30,"take-down":3\
0,"calm-mind":34,"misty-explosion":35,"reflect":35,"taunt":35,"work-up":35,"body-slam":36,"focus-energy":36,"psychic":36,\
"moonblast":37,"double-edge":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"last-resort\
":41,"hyper-beam":44,"iron-tail":44,"giga-impact":45,"rain-dance":50,"sunny-day":50,"attract":20,"captivate":10,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"veevee-volley":35,"natural-gift":15},"863":{"covet":\
1,"growl":1,"tail-whip":6,"scratch":8,"bite":10,"flail":10,"pay-day":12,"metal-claw":16,"aerial-ace"\
:18,"assurance":18,"taunt":20,"charm":25,"facade":25,"headbutt":25,"icy-wind":25,"knock-off":25,"pay\
back":25,"rest":25,"shadow-claw":25,"swift":25,"water-pulse":25,"brick-break":26,"crunch":26,"dark-p\
ulse":26,"dig":26,"flash-cannon":26,"iron-head":26,"seed-bomb":26,"shadow-ball":26,"u-turn":26,"x-sc\
issor":26,"giga-impact":28,"liquidation":28,"fury-swipes":29,"hypnosis":30,"protect":30,"screech":32\
,"amnesia":35,"iron-defense":35,"spikes":35,"thunder-wave":35,"work-up":35,"body-slam":36,"hyper-voi\
ce":36,"play-rough":36,"slash":36,"take-down":36,"thief":36,"thunderbolt":36,"endure":40,"substitute\
":40,"double-edge":44,"hyper-beam":44,"iron-tail":44,"thrash":44,"thunder":44,"close-combat":45,"gyr\
o-ball":45,"nasty-plot":45,"stealth-rock":45,"steel-beam":45,"outrage":48,"bulk-up":50,"rain-dance":\
50,"sunny-day":50,"swords-dance":50,"night-slash":20,"attract":20,"heavy-slam":25,"tera-blast":30},"865":{"covet":1,"peck":1,"quick-attack":1,"sa\
nd-attack":1,"leer":5,"counter":10,"flail":10,"fury-cutter":10,"rock-smash":15,"aerial-ace":16,"assu\
rance":18,"vacuum-wave":20,"facade":25,"brutal-swing":20,"rest":25,"swift":25,"u-turn":25,"poison-ja\
b":26,"steel-wing":26,"fly":30,"knock-off":30,"protect":30,"slash":30,"agility":35,"defog":35,"focus\
-energy":35,"iron-tail":35,"work-up":35,"body-slam":36,"brick-break":40,"endure":40,"iron-defense":4\
0,"last-resort":40,"substitute":40,"close-combat":44,"double-edge":44,"superpower":44,"sky-attack":4\
5,"swords-dance":45,"slam":50,"sunny-day":50,"leaf-blade":55,"final-gambit":60,"brave-bird":65,"mete\
or-assault":70,"night-slash":20,"attract":20},"866":{"dazzling-gleam":1,"ice-shard":1,"light-screen":1,"pound":1,\
"protect":1,"rapid-spin":1,"reflect":1,"tackle":1,"confuse-ray":10,"confusion":12,"comet-punch":20,"\
haze":20,"icicle-spear":20,"icy-wind":20,"mist":20,"smokescreen":20,"double-kick":24,"charge-beam":2\
5,"charm":25,"facade":25,"headbutt":25,"payback":25,"rest":25,"screech":25,"brick-break":26,"ice-pun\
ch":26,"psyshock":26,"shadow-ball":26,"zen-headbutt":26,"psybeam":28,"mega-punch":30,"thunder-punch"\
:30,"hypnosis":32,"dream-eater":35,"iron-defense":35,"psychic-terrain":35,"taunt":35,"thunder-wave":\
35,"body-slam":36,"energy-ball":36,"ice-beam":36,"mirror-coat":36,"thief":36,"thunderbolt":36,"endur\
e":40,"substitute":40,"sucker-punch":40,"mean-look":42,"slack-off":42,"blizzard":44,"focus-blast":44\
,"future-sight":44,"hyper-beam":44,"solar-beam":44,"thunder":44,"calm-mind":45,"giga-impact":45,"meg\
a-kick":45,"nasty-plot":45,"stealth-rock":45,"psychic":48,"rain-dance":50,"sheer-cold":50,"snowscape\
":50,"sunny-day":50,"magic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"grass-knot":25},"900":{"leer":1,"quick-attack"\
:1,"reversal":1,"vacuum-wave":1,"focus-energy":4,"fury-cutter":4,"silver-wind":6,"double-team":8,"pu\
rsuit":9,"counter":10,"aerial-ace":11,"smack-down":12,"wing-attack":12,"stealth-rock":14,"calm-mind"\
:15,"agility":17,"air-slash":18,"assurance":18,"bug-bite":18,"swift":18,"morning-sun":20,"rage":20,"\
rock-blast":20,"rock-smash":20,"slash":24,"air-cutter":25,"ancient-power":25,"bide":25,"cross-poison\
":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"pounce":25,"psycho-cut":25,"rest":25,"ro\
ck-tomb":25,"scary-face":25,"steel-wing":25,"struggle-bug":25,"swords-dance":25,"brick-break":26,"he\
adbutt":26,"u-turn":26,"protect":30,"x-scissor":34,"light-screen":35,"bug-buzz":36,"rock-slide":36,"\
take-down":36,"thief":36,"defog":40,"endure":40,"roost":40,"substitute":40,"toxic":40,"close-combat"\
:43,"double-edge":44,"hyper-beam":44,"stone-edge":44,"giga-impact":45,"brutal-swing":20,"lunge":46,"\
rain-dance":50,"sandstorm":50,"sunny-day":50,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"948":{"mud-slap":1,"absorb":4,"poiso\
n-powder":8,"stun-spore":8,"leech-seed":10,"mirror-coat":10,"rapid-spin":10,"supersonic":12,"tackle"\
:15,"mega-drain":16,"swift":18,"bullet-seed":20,"screech":20,"mud-shot":24,"knock-off":25,"magical-l\
eaf":25,"rest":25,"scary-face":25,"venoshock":25,"dazzling-gleam":26,"flash-cannon":26,"lunge":26,"h\
ex":28,"protect":30,"seed-bomb":32,"confuse-ray":35,"grassy-terrain":35,"light-screen":35,"reflect":\
35,"spikes":35,"taunt":35,"toxic-spikes":35,"energy-ball":36,"sleep-powder":36,"sludge-bomb":36,"end\
ure":40,"growth":40,"pain-split":40,"substitute":40,"toxic":40,"giga-drain":44,"solar-beam":44,"leaf\
-storm":45,"earth-power":48,"rain-dance":50,"power-whip":52,"trick-room":55,"bind":1,"grass-knot":25,"tera-blast":30},"949":{"mud-sl\
ap":1,"absorb":4,"poison-powder":8,"stun-spore":8,"leech-seed":10,"mirror-coat":10,"rapid-spin":10,"\
supersonic":12,"tackle":15,"mega-drain":16,"swift":18,"bullet-seed":20,"screech":20,"mud-shot":24,"k\
nock-off":25,"magical-leaf":25,"rest":25,"scary-face":25,"venoshock":25,"dazzling-gleam":26,"flash-c\
annon":26,"lunge":26,"hex":28,"giga-impact":30,"protect":30,"reflect-type":30,"seed-bomb":32,"confus\
e-ray":35,"grassy-terrain":35,"light-screen":35,"reflect":35,"spikes":35,"taunt":35,"toxic-spikes":3\
5,"energy-ball":36,"sleep-powder":36,"sludge-bomb":36,"endure":40,"growth":40,"pain-split":40,"subst\
itute":40,"toxic":40,"giga-drain":44,"hyper-beam":44,"solar-beam":44,"leaf-storm":45,"earth-power":4\
8,"rain-dance":50,"power-whip":52,"trick-room":55,"bind":1,"grass-knot":25,"tera-blast":30},"960":{"sand-attack":1,"water-gun":1,"mu\
d-slap":4,"final-gambit":10,"memento":10,"aqua-jet":12,"bulldoze":18,"mud-shot":18,"swift":18,"slam"\
:20,"water-pulse":20,"whirlpool":20,"headbutt":24,"facade":25,"rest":25,"dig":28,"muddy-water":30,"p\
rotect":30,"sucker-punch":32,"agility":35,"hydro-pump":35,"earth-power":36,"ice-beam":36,"surf":36,"\
take-down":36,"endure":40,"liquidation":40,"substitute":40,"blizzard":44,"rain-dance":50,"sandstorm"\
:50,"bind":8,"tera-blast":30},"961":{"sand-attack":1,"water-gun":1,"mud-slap":4,"final-gambit":10,"memento":10,"aqua\
-jet":12,"bulldoze":18,"mud-shot":18,"swift":18,"slam":20,"water-pulse":20,"whirlpool":20,"headbutt"\
:24,"facade":25,"rest":25,"giga-impact":26,"pain-split":26,"dig":28,"muddy-water":30,"protect":30,"t\
riple-dive":30,"sucker-punch":32,"agility":35,"hydro-pump":35,"earth-power":36,"ice-beam":36,"surf":\
36,"take-down":36,"endure":40,"liquidation":40,"substitute":40,"blizzard":44,"hyper-beam":44,"rain-d\
ance":50,"sandstorm":50,"bind":8,"tera-blast":30},"979":{"covet":1,"focus-energy":1,"leer":1,"low-kick":1,"reversal"\
:1,"scratch":1,"tackle":1,"fury-swipes":5,"karate-chop":8,"mud-slap":8,"rock-throw":8,"taunt":8,"med\
itate":10,"pursuit":12,"seismic-toss":12,"vacuum-wave":15,"aerial-ace":18,"bulldoze":18,"knock-off":\
18,"rock-tomb":18,"swift":18,"comet-punch":20,"defense-curl":20,"pay-day":20,"rage":20,"roar":20,"ro\
ck-smash":20,"screech":21,"cross-chop":22,"assurance":25,"bide":25,"circle-throw":25,"hidden-power":\
25,"payback":25,"rest":25,"scary-face":25,"shadow-claw":25,"smack-down":25,"brick-break":26,"dig":26\
,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"rock-slide":26,"thunder-punch":26,"fa\
cade":28,"giga-impact":28,"thrash":29,"u-turn":29,"mega-punch":30,"protect":30,"seed-bomb":30,"stren\
gth":30,"counter":35,"work-up":35,"body-slam":36,"take-down":36,"thief":36,"thunderbolt":36,"close-c\
ombat":38,"double-team":40,"endure":40,"night-shade":40,"outrage":40,"phantom-force":40,"shadow-ball\
":40,"shadow-punch":40,"substitute":40,"toxic":40,"double-edge":44,"earthquake":44,"focus-blast":44,\
"hyper-beam":44,"iron-tail":44,"stone-edge":44,"thunder":44,"focus-punch":45,"mega-kick":45,"overhea\
t":45,"stealth-rock":45,"final-gambit":48,"bulk-up":50,"rain-dance":50,"sunny-day":50,"dynamic-punch\
":54,"night-slash":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"985":{"disable":1,"pound":1,"sing":1,"psybeam":18,"rock-tomb":18,"thunder-fa\
ng":18,"water-pulse":18,"mist":20,"roar":20,"bite":21,"facade":25,"fire-fang":25,"ice-fang":25,"scar\
y-face":25,"dazzling-gleam":26,"dig":26,"fire-punch":26,"ice-punch":26,"psyshock":26,"thunder-punch"\
:26,"zen-headbutt":26,"body-slam":28,"protect":30,"amnesia":35,"light-screen":35,"misty-explosion":35,"psychic-terrain":3\
5,"reflect":35,"rest":35,"thunder-wave":35,"flamethrower":36,"ice-beam":36,"psychic":36,"take-down":\
36,"thunderbolt":36,"endure":40,"substitute":40,"play-rough":42,"blizzard":44,"double-edge":44,"fire\
-blast":44,"focus-blast":44,"hyper-beam":44,"thunder":44,"calm-mind":45,"giga-impact":45,"stealth-ro\
ck":45,"hyper-voice":49,"bulk-up":50,"rain-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"t\
rick-room":55,"crunch":63,"wish":70,"gyro-ball":77,"perish-song":84,"boomburst":91,"grass-knot":25,"tera-blast":30},"989":{"electric\
-terrain":1,"supersonic":1,"thunder-shock":1,"thunder-wave":1,"spark":7,"bulldoze":14,"electroweb":1\
8,"mud-shot":18,"swift":18,"charge-beam":21,"facade":25,"rest":25,"scorching-sands":25,"flash-cannon\
":26,"power-gem":26,"volt-switch":26,"tri-attack":28,"protect":30,"charge":35,"high-horsepower":35,"\
iron-defense":35,"light-screen":35,"reflect":35,"screech":35,"spikes":35,"body-slam":36,"take-down":\
36,"thunderbolt":36,"wild-charge":36,"endure":40,"substitute":40,"earthquake":44,"hyper-beam":44,"su\
percell-slam":44,"thunder":44,"electro-ball":45,"giga-impact":45,"stealth-rock":45,"sandstorm":50,"s\
unny-day":50,"discharge":56,"earth-power":63,"mirror-coat":70,"gravity":77,"zap-cannon":84,"heavy-slam":42,"tera-blast":30},"1000":{\
},"1019":{"tackle":1,"tail-whip":1,"quick-attack":4,"focus-energy":7,"bite":10,"counter":10,"final-g\
ambit":10,"fury-swipes":10,"pursuit":13,"covet":15,"last-resort":15,"shock-wave":15,"super-fang":15,\
"hyper-fang":16,"crunch":18,"hidden-power":18,"icy-wind":18,"assurance":19,"sucker-punch":24,"facade\
":25,"rest":25,"shadow-claw":25,"dark-pulse":26,"dig":26,"headbutt":26,"reversal":26,"shadow-ball":2\
6,"u-turn":26,"zen-headbutt":26,"double-edge":27,"protect":30,"taunt":35,"ice-beam":36,"sludge-bomb"\
:36,"thief":36,"double-team":40,"substitute":40,"toxic":40,"blizzard":44,"iron-tail":44,"rain-dance"\
:50,"sunny-day":50,"attract":20,"grass-knot":25,"return":35,"frustration":35},"1020":{"tackle":1,"tail-whip":1,"quick-attack":4,"focus-energy":7,"bite":10,"co\
unter":10,"final-gambit":10,"fury-swipes":10,"pursuit":13,"covet":15,"last-resort":15,"shock-wave":1\
5,"super-fang":15,"hyper-fang":16,"crunch":18,"hidden-power":18,"icy-wind":18,"assurance":19,"knock-\
off":20,"roar":20,"scary-face":20,"swords-dance":20,"sucker-punch":24,"facade":25,"rest":25,"shadow-\
claw":25,"venoshock":25,"dark-pulse":26,"dig":26,"headbutt":26,"reversal":26,"shadow-ball":26,"u-tur\
n":26,"zen-headbutt":26,"double-edge":27,"protect":30,"taunt":35,"ice-beam":36,"sludge-bomb":36,"thi\
ef":36,"double-team":40,"substitute":40,"toxic":40,"blizzard":44,"hyper-beam":44,"iron-tail":44,"gig\
a-impact":45,"bulk-up":50,"rain-dance":50,"sunny-day":50,"attract":20,"grass-knot":25,"return":35,"frustration":35},"1026":{"agility":1,"charm":1,"discharge":\
1,"double-team":1,"electro-ball":1,"growl":1,"iron-tail":1,"light-screen":1,"nasty-plot":1,"psychic"\
:1,"quick-attack":1,"slam":1,"spark":1,"sweet-kiss":1,"tail-whip":1,"thunder":1,"thunder-shock":1,"t\
hunder-wave":1,"thunderbolt":1,"covet":15,"flail":15,"shock-wave":15,"signal-beam":15,"volt-tackle":\
15,"wish":15,"electroweb":18,"hidden-power":18,"swift":18,"pay-day":20,"teleport":20,"charge-beam":2\
5,"draining-kiss":25,"facade":25,"knock-off":25,"rest":25,"brick-break":26,"dazzling-gleam":26,"dig"\
:26,"headbutt":26,"psyshock":26,"reversal":26,"thunder-punch":26,"volt-switch":26,"alluring-voice":3\
0,"mega-punch":30,"protect":30,"seismic-toss":30,"charge":35,"electric-terrain":35,"psychic-terrain"\
:35,"reflect":35,"body-slam":36,"play-rough":36,"surf":36,"take-down":36,"thief":36,"wild-charge":36\
,"endure":40,"substitute":40,"toxic":40,"focus-blast":44,"future-sight":44,"hyper-beam":44,"zap-cann\
on":44,"calm-mind":45,"focus-punch":45,"giga-impact":45,"mega-kick":45,"rain-dance":50,"magic-room":\
55,"attract":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35},"1027":{"defense-curl":1,"scratch":1,"bide":3,"mist":3,"powder-snow":5,"ice-shard":8,"rapid-spin\
":9,"rollout":9,"counter":10,"crush-claw":10,"flail":10,"fury-cutter":11,"swift":12,"metal-claw":14,\
"aqua-tail":15,"covet":15,"mirror-coat":16,"aerial-ace":18,"bulldoze":18,"hidden-power":18,"icy-wind\
":18,"rock-tomb":18,"fury-swipes":20,"icicle-spear":20,"iron-defense":23,"ice-punch":24,"facade":25,\
"knock-off":25,"low-kick":25,"rest":25,"shadow-claw":25,"brick-break":26,"dig":26,"flash-cannon":26,\
"headbutt":26,"poison-jab":26,"rock-slide":26,"slash":26,"x-scissor":26,"swords-dance":28,"iron-head\
":30,"leech-life":30,"protect":30,"seismic-toss":30,"gyro-ball":34,"amnesia":35,"super-fang":35,"wor\
k-up":35,"blizzard":36,"body-slam":36,"ice-beam":36,"icicle-crash":36,"take-down":36,"thief":36,"dou\
ble-team":40,"endure":40,"substitute":40,"toxic":40,"snowscape":42,"double-edge":44,"earthquake":44,\
"iron-tail":44,"focus-punch":45,"stealth-rock":45,"steel-beam":45,"sunny-day":50,"night-slash":20,"attract":20,"tera-blast":30,"return":35,"frustration":35},"\
1028":{"defense-curl":1,"scratch":1,"bide":3,"mist":3,"powder-snow":5,"ice-shard":8,"rapid-spin":9,"\
rollout":9,"counter":10,"crush-claw":10,"flail":10,"fury-cutter":11,"swift":12,"metal-claw":14,"aqua\
-tail":15,"covet":15,"mirror-coat":16,"aerial-ace":18,"bulldoze":18,"hidden-power":18,"icy-wind":18,\
"rock-tomb":18,"fury-swipes":20,"icicle-spear":20,"pin-missile":20,"iron-defense":23,"ice-punch":24,\
"facade":25,"knock-off":25,"low-kick":25,"rest":25,"shadow-claw":25,"brick-break":26,"dig":26,"flash\
-cannon":26,"headbutt":26,"poison-jab":26,"rock-slide":26,"slash":26,"x-scissor":26,"swords-dance":2\
8,"iron-head":30,"leech-life":30,"protect":30,"seismic-toss":30,"gyro-ball":34,"agility":35,"amnesia\
":35,"spikes":35,"super-fang":35,"work-up":35,"blizzard":36,"body-slam":36,"ice-beam":36,"icicle-cra\
sh":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"snowscape"\
:42,"double-edge":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"focus-punch":4\
5,"giga-impact":45,"stealth-rock":45,"steel-beam":45,"sunny-day":50,"night-slash":20,"attract":20,"tera-blast":30,"return":35,"frustration":35},"1037":{"hypnosis":1,"powder-sn\
ow":1,"tackle":1,"tail-whip":1,"disable":4,"quick-attack":5,"mist":7,"roar":7,"ice-shard":8,"nasty-p\
lot":9,"flail":10,"confuse-ray":12,"aqua-tail":15,"covet":15,"draining-kiss":15,"icy-wind":15,"auror\
a-beam":17,"hidden-power":18,"ice-fang":18,"payback":18,"swift":18,"disarming-voice":20,"icicle-spea\
r":20,"dazzling-gleam":21,"feint-attack":23,"ice-beam":24,"charm":25,"facade":25,"rest":25,"dark-pul\
se":26,"dig":26,"headbutt":26,"hex":26,"zen-headbutt":26,"extrasensory":28,"moonblast":30,"protect":\
30,"blizzard":31,"agility":35,"reflect":35,"body-slam":36,"energy-ball":36,"play-rough":36,"take-dow\
n":36,"double-team":40,"endure":40,"pain-split":40,"substitute":40,"toxic":40,"double-edge":44,"iron\
-tail":44,"sheer-cold":48,"rain-dance":50,"snowscape":50,"attract":20,"captivate":47,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35},"1038":{"hypnosis":1,"powder-snow":1,"tack\
le":1,"tail-whip":1,"disable":4,"quick-attack":5,"mist":7,"roar":7,"ice-shard":8,"nasty-plot":9,"fla\
il":10,"confuse-ray":12,"aqua-tail":15,"covet":15,"draining-kiss":15,"icy-wind":15,"aurora-beam":17,\
"hidden-power":18,"ice-fang":18,"payback":18,"swift":18,"disarming-voice":20,"icicle-spear":20,"dazz\
ling-gleam":21,"feint-attack":23,"ice-beam":24,"charm":25,"facade":25,"rest":25,"dark-pulse":26,"dig\
":26,"headbutt":26,"hex":26,"psyshock":26,"zen-headbutt":26,"extrasensory":28,"moonblast":30,"protec\
t":30,"blizzard":31,"agility":35,"dream-eater":35,"reflect":35,"body-slam":36,"energy-ball":36,"play\
-rough":36,"take-down":36,"double-team":40,"endure":40,"pain-split":40,"substitute":40,"toxic":40,"d\
ouble-edge":44,"hyper-beam":44,"iron-tail":44,"solar-beam":44,"calm-mind":45,"giga-impact":45,"sheer\
-cold":48,"rain-dance":50,"snowscape":50,"wonder-room":55,"attract":20,"captivate":47,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35},"1050":{"final-gambit":1,"memento":1,"met\
al-claw":1,"sand-attack":1,"scratch":1,"growl":4,"astonish":7,"mud-slap":10,"pursuit":10,"thrash":10\
,"agility":12,"fury-swipes":15,"bulldoze":16,"aerial-ace":18,"ancient-power":18,"assurance":18,"dig"\
:18,"feint-attack":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"rock-blast":20,"sucker-punch":\
20,"slash":21,"iron-head":24,"charm":25,"facade":25,"rest":25,"scary-face":25,"scorching-sands":25,"\
screech":25,"shadow-claw":25,"smack-down":25,"flash-cannon":26,"headbutt":26,"reversal":26,"rock-sli\
de":26,"earth-power":28,"sandstorm":28,"earthquake":29,"protect":30,"fissure":33,"iron-defense":35,"\
work-up":35,"body-slam":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"\
substitute":40,"toxic":40,"stone-edge":44,"stealth-rock":45,"steel-beam":45,"sunny-day":50,"swords-d\
ance":50,"attract":20,"tera-blast":30,"return":35,"frustration":35},"1051":{"final-gambit":1,"memento":1,"metal-claw":1,"sand-attack":1,"scratch":1,"growl":4,\
"astonish":7,"mud-slap":10,"pursuit":10,"thrash":10,"agility":12,"fury-swipes":15,"bulldoze":16,"aer\
ial-ace":18,"ancient-power":18,"assurance":18,"dig":18,"feint-attack":18,"hidden-power":18,"mud-shot\
":18,"rock-tomb":18,"rock-blast":20,"sucker-punch":20,"slash":21,"iron-head":24,"charm":25,"facade":\
25,"rest":25,"scary-face":25,"scorching-sands":25,"screech":25,"shadow-claw":25,"smack-down":25,"fla\
sh-cannon":26,"giga-impact":26,"headbutt":26,"high-horsepower":26,"reversal":26,"rock-slide":26,"tri\
-attack":26,"earth-power":28,"sandstorm":28,"earthquake":29,"protect":30,"fissure":33,"iron-defense"\
:35,"work-up":35,"body-slam":36,"sludge-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure"\
:40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"stone-edge":44,"stealth-rock":45,"s\
teel-beam":45,"sunny-day":50,"swords-dance":50,"night-slash":26,"attract":20,"tera-blast":30,"return":35,"frustration":35},"1052":{"bite":1,"covet":1,"growl":\
1,"hypnosis":1,"scratch":1,"tail-whip":1,"taunt":9,"flail":10,"pay-day":12,"fury-swipes":14,"last-re\
sort":15,"shock-wave":15,"screech":17,"aerial-ace":18,"hidden-power":18,"icy-wind":18,"swift":18,"wa\
ter-pulse":18,"feint-attack":22,"assurance":24,"charm":25,"facade":25,"knock-off":25,"metal-claw":25\
,"payback":25,"rest":25,"shadow-claw":25,"dig":26,"headbutt":26,"power-gem":26,"seed-bomb":26,"shado\
w-ball":26,"u-turn":26,"slash":27,"protect":30,"nasty-plot":31,"agility":35,"amnesia":35,"confuse-ra\
y":35,"dream-eater":35,"play-rough":35,"spikes":35,"thunder-wave":35,"work-up":35,"body-slam":36,"hy\
per-voice":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"substitute":4\
0,"toxic":40,"double-edge":44,"iron-tail":44,"thunder":44,"rain-dance":50,"sunny-day":50,"dark-pulse\
":55,"night-slash":22,"attract":20,"captivate":46,"tera-blast":30,"return":35,"frustration":35},"1053":{"bite":1,"covet":1,"growl":1,"hypnosis":1,"scratch":1,"tail-whip":1,"\
taunt":9,"flail":10,"pay-day":12,"fury-swipes":14,"last-resort":15,"shock-wave":15,"screech":17,"aer\
ial-ace":18,"hidden-power":18,"icy-wind":18,"swift":18,"water-pulse":18,"feint-attack":22,"assurance\
":24,"charm":25,"facade":25,"knock-off":25,"metal-claw":25,"payback":25,"rest":25,"shadow-claw":25,"\
dig":26,"headbutt":26,"power-gem":26,"seed-bomb":26,"shadow-ball":26,"u-turn":26,"slash":27,"giga-im\
pact":28,"roar":28,"smack-down":28,"toxic-spikes":28,"protect":30,"nasty-plot":31,"agility":35,"amne\
sia":35,"confuse-ray":35,"dream-eater":35,"play-rough":35,"spikes":35,"thunder-wave":35,"work-up":35\
,"body-slam":36,"hyper-voice":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure\
":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"iron-tail":44,"thunder":44,"rain-d\
ance":50,"sunny-day":50,"dark-pulse":55,"night-slash":22,"attract":20,"captivate":46,"tera-blast":30,"return":35,"frustration":35},"1074":{"defense-curl":1,"tackle":1,"thund\
er-shock":3,"charge":4,"bide":6,"rock-polish":6,"rock-throw":9,"counter":10,"flail":10,"rollout":10,\
"screech":10,"spark":12,"stealth-rock":12,"take-down":15,"bulldoze":18,"electroweb":18,"hidden-power\
":18,"mud-shot":18,"rock-tomb":18,"smack-down":18,"self-destruct":19,"mean-look":20,"mud-slap":20,"t\
hunder-punch":22,"rock-slide":23,"charge-beam":25,"facade":25,"rest":25,"brick-break":26,"dig":26,"f\
ire-punch":26,"headbutt":26,"volt-switch":26,"protect":30,"rock-blast":30,"seismic-toss":30,"double-\
edge":31,"discharge":34,"explosion":35,"high-horsepower":35,"iron-defense":35,"thunder-wave":35,"bod\
y-slam":36,"earth-power":36,"flamethrower":36,"thunderbolt":36,"wild-charge":36,"double-team":40,"en\
dure":40,"substitute":40,"toxic":40,"stone-edge":42,"earthquake":44,"fire-blast":44,"supercell-slam"\
:44,"superpower":44,"thunder":44,"zap-cannon":44,"focus-punch":45,"gyro-ball":45,"sandstorm":50,"sun\
ny-day":50,"brutal-swing":20,"attract":20,"tera-blast":30,"return":35,"frustration":35},"1075":{"defense-curl":1,"tackle":1,"thunder-shock":3,"charge":4,"bide\
":6,"rock-polish":6,"rock-throw":9,"counter":10,"flail":10,"rollout":10,"screech":10,"spark":12,"ste\
alth-rock":12,"take-down":15,"bulldoze":18,"electroweb":18,"hidden-power":18,"mud-shot":18,"rock-tom\
b":18,"smack-down":18,"self-destruct":19,"mean-look":20,"mud-slap":20,"thunder-punch":22,"rock-slide\
":23,"charge-beam":25,"electric-terrain":25,"facade":25,"rest":25,"scary-face":25,"shock-wave":25,"b\
rick-break":26,"dig":26,"fire-punch":26,"headbutt":26,"volt-switch":26,"protect":30,"rock-blast":30,\
"seismic-toss":30,"double-edge":31,"discharge":34,"explosion":35,"high-horsepower":35,"iron-defense"\
:35,"thunder-wave":35,"body-slam":36,"earth-power":36,"flamethrower":36,"thunderbolt":36,"wild-charg\
e":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"stone-edge":42,"earthquake":44,"fire-\
blast":44,"focus-blast":44,"supercell-slam":44,"superpower":44,"thunder":44,"zap-cannon":44,"focus-p\
unch":45,"gyro-ball":45,"sandstorm":50,"sunny-day":50,"brutal-swing":20,"attract":20,"tera-blast":30,"return":35,"frustration":35},"1076":{"defense-curl":1,"t\
ackle":1,"thunder-shock":3,"charge":4,"bide":6,"rock-polish":6,"rock-throw":9,"counter":10,"flail":1\
0,"rollout":10,"screech":10,"spark":12,"stealth-rock":12,"take-down":15,"bulldoze":18,"electroweb":1\
8,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"smack-down":18,"self-destruct":19,"mean-look":20,"\
mud-slap":20,"roar":20,"thunder-punch":22,"rock-slide":23,"charge-beam":25,"electric-terrain":25,"fa\
cade":25,"rest":25,"scary-face":25,"shock-wave":25,"brick-break":26,"dig":26,"fire-punch":26,"headbu\
tt":26,"iron-head":26,"volt-switch":26,"mega-punch":30,"protect":30,"rock-blast":30,"seismic-toss":3\
0,"double-edge":31,"discharge":34,"explosion":35,"high-horsepower":35,"iron-defense":35,"thunder-wav\
e":35,"body-slam":36,"earth-power":36,"flamethrower":36,"thunderbolt":36,"wild-charge":36,"double-te\
am":40,"endure":40,"substitute":40,"toxic":40,"stone-edge":42,"earthquake":44,"fire-blast":44,"focus\
-blast":44,"hyper-beam":44,"supercell-slam":44,"superpower":44,"thunder":44,"zap-cannon":44,"focus-p\
unch":45,"giga-impact":45,"gyro-ball":45,"sandstorm":50,"sunny-day":50,"brutal-swing":20,"attract":20,"heavy-slam":1,"tera-blast":30,"return":35,"frustration":35},"1088":{"p\
oison-gas":1,"pound":1,"harden":4,"bite":7,"mean-look":10,"pursuit":10,"disable":12,"shock-wave":15,\
"assurance":18,"hex":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,"swift":18,"mega-drain":20,"m\
ud-slap":20,"facade":25,"payback":25,"rest":25,"scary-face":25,"venoshock":25,"brick-break":26,"dark\
-pulse":26,"dig":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"ro\
ck-slide":26,"shadow-ball":26,"thunder-punch":26,"toxic":26,"zen-headbutt":26,"knock-off":29,"protec\
t":30,"screech":30,"crunch":32,"rock-polish":35,"taunt":35,"body-slam":36,"flamethrower":36,"self-de\
struct":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"pain-split":40,"\
substitute":40,"acid-armor":42,"explosion":44,"fire-blast":44,"hyper-beam":44,"stone-edge":44,"thund\
er":44,"giga-impact":45,"memento":48,"sludge-bomb":48,"rain-dance":50,"sandstorm":50,"sunny-day":50,\
"brutal-swing":20,"attract":20,"minimize":12,"tera-blast":30,"return":35,"frustration":35},"1089":{"poison-gas":1,"pound":1,"harden":4,"bite":7,"mean-look":10,"pursuit":10,\
"disable":12,"shock-wave":15,"assurance":18,"hex":18,"hidden-power":18,"mud-shot":18,"rock-tomb":18,\
"swift":18,"mega-drain":20,"mud-slap":20,"facade":25,"payback":25,"rest":25,"scary-face":25,"venosho\
ck":25,"brick-break":26,"dark-pulse":26,"dig":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-\
punch":26,"poison-jab":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"toxic":26,"zen-headbu\
tt":26,"knock-off":29,"protect":30,"screech":30,"crunch":32,"rock-polish":35,"taunt":35,"body-slam":\
36,"flamethrower":36,"self-destruct":36,"take-down":36,"thief":36,"thunderbolt":36,"focus-punch":38,\
"haze":38,"moonblast":38,"double-team":40,"endure":40,"pain-split":40,"substitute":40,"acid-armor":4\
2,"explosion":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"stone-edge":44,"thunder":44,"giga\
-impact":45,"memento":48,"sludge-bomb":48,"rain-dance":50,"sandstorm":50,"sunny-day":50,"brutal-swin\
g":20,"attract":20,"minimize":12,"tera-blast":30,"return":35,"frustration":35},"1103":{"absorb":1,"barrage":1,"bullet-seed":1,"confusion":1,"dragon-pulse":1,"egg-bomb":1,"e\
xtrasensory":1,"giga-drain":1,"hypnosis":1,"leech-seed":1,"mega-drain":1,"power-whip":1,"psyshock":1\
,"reflect":1,"seed-bomb":1,"solar-beam":1,"stun-spore":1,"synthesis":1,"wood-hammer":1,"bulldoze":18\
,"dragon-tail":18,"hidden-power":18,"psybeam":18,"growth":20,"mean-look":20,"teleport":20,"facade":2\
5,"knock-off":25,"low-kick":25,"magical-leaf":25,"rest":25,"brick-break":26,"headbutt":26,"iron-head\
":26,"zen-headbutt":26,"protect":30,"dream-eater":35,"grassy-terrain":35,"light-screen":35,"psychic-\
terrain":35,"body-slam":36,"energy-ball":36,"flamethrower":36,"psychic":36,"self-destruct":36,"sludg\
e-bomb":36,"take-down":36,"thief":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"double\
-edge":44,"earthquake":44,"explosion":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"superpower":44\
,"calm-mind":45,"draco-meteor":45,"giga-impact":45,"leaf-storm":47,"gravity":50,"sunny-day":50,"swor\
ds-dance":50,"trick-room":55,"brutal-swing":20,"attract":20,"grass-knot":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35},"1105":{"bone-club":1,"double-edge":1,"fire-spin":1,\
"flame-wheel":1,"focus-energy":1,"growl":1,"headbutt":1,"leer":1,"mud-slap":1,"screech":1,"swords-da\
nce":1,"tackle":1,"tail-whip":1,"focus-punch":15,"knock-off":15,"pain-split":15,"hex":16,"aerial-ace\
":18,"bulldoze":18,"hidden-power":18,"icy-wind":18,"rage":18,"rock-tomb":18,"swift":18,"bonemerang":\
21,"will-o-wisp":23,"ancient-power":25,"facade":25,"flame-charge":25,"low-kick":25,"rest":25,"scorch\
ing-sands":25,"smack-down":25,"brick-break":26,"dark-pulse":26,"dig":26,"fire-punch":26,"iron-head":\
26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"shadow-bone":27,"mega-punch":30,"protect":30\
,"seismic-toss":30,"bone-rush":31,"thrash":33,"dream-eater":35,"iron-defense":35,"body-slam":36,"ear\
th-power":36,"flamethrower":36,"heat-wave":36,"ice-beam":36,"thief":36,"thunderbolt":36,"double-team\
":40,"endure":40,"substitute":40,"toxic":40,"blizzard":44,"earthquake":44,"fire-blast":44,"focus-bla\
st":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"stone-edge":44,"thunder":44,"giga-impact":45,"me\
ga-kick":45,"stealth-rock":45,"flare-blitz":48,"fissure":50,"rain-dance":50,"sandstorm":50,"sunny-da\
y":50,"perish-song":55,"brutal-swing":29,"attract":20,"return":35,"frustration":35},"2052":{"covet":1,"growl":1,"tail-whip":6,"scratch":8,"bit\
e":10,"flail":10,"pay-day":12,"metal-claw":16,"aerial-ace":18,"assurance":18,"taunt":20,"charm":25,"\
facade":25,"headbutt":25,"icy-wind":25,"knock-off":25,"payback":25,"rest":25,"shadow-claw":25,"swift\
":25,"water-pulse":25,"brick-break":26,"crunch":26,"dark-pulse":26,"dig":26,"flash-cannon":26,"iron-\
head":26,"seed-bomb":26,"shadow-ball":26,"u-turn":26,"x-scissor":26,"fury-swipes":29,"hypnosis":30,"\
protect":30,"screech":32,"amnesia":35,"iron-defense":35,"spikes":35,"thunder-wave":35,"work-up":35,"\
body-slam":36,"hyper-voice":36,"play-rough":36,"slash":36,"take-down":36,"thief":36,"thunderbolt":36\
,"endure":40,"substitute":40,"double-edge":44,"iron-tail":44,"thrash":44,"thunder":44,"close-combat"\
:45,"gyro-ball":45,"nasty-plot":45,"stealth-rock":45,"steel-beam":45,"outrage":48,"bulk-up":50,"rain\
-dance":50,"sunny-day":50,"swords-dance":50,"night-slash":20,"attract":20,"tera-blast":30},"2077":{"growl":1,"horn-drill":1,"hypn\
osis":1,"tackle":1,"tail-whip":5,"confusion":10,"double-kick":10,"morning-sun":10,"thrash":10,"disar\
ming-voice":15,"swift":18,"agility":20,"charm":25,"facade":25,"low-kick":25,"psybeam":25,"rest":25,"\
mystical-fire":26,"zen-headbutt":26,"protect":30,"stomp":30,"high-horsepower":35,"body-slam":36,"bou\
nce":36,"play-rough":36,"wild-charge":36,"endure":40,"substitute":40,"take-down":41,"double-edge":44\
,"future-sight":44,"iron-tail":44,"calm-mind":45,"dazzling-gleam":45,"psychic":50,"healing-wish":55,"attract":20}\
,"2078":{"growl":1,"horn-drill":1,"hypnosis":1,"tackle":1,"tail-whip":5,"confusion":10,"double-kick"\
:10,"morning-sun":10,"thrash":10,"disarming-voice":15,"swift":18,"agility":20,"charm":25,"facade":25\
,"low-kick":25,"psybeam":25,"rest":25,"mystical-fire":26,"zen-headbutt":26,"protect":30,"stomp":30,"\
high-horsepower":35,"body-slam":36,"bounce":36,"play-rough":36,"wild-charge":36,"endure":40,"giga-im\
pact":40,"magic-room":40,"megahorn":40,"mist":40,"pay-day":40,"psychic-terrain":40,"psycho-cut":40,"\
quick-attack":40,"smart-strike":40,"substitute":40,"swords-dance":40,"trick-room":40,"wonder-room":4\
0,"take-down":41,"double-edge":44,"future-sight":44,"hyper-beam":44,"iron-tail":44,"calm-mind":45,"d\
azzling-gleam":45,"psychic":50,"healing-wish":55,"attract":20},"2079":{"tackle":1,"growl":3,"acid":6,"water-gun":\
6,"yawn":9,"belly-drum":10,"confusion":12,"disable":15,"bulldoze":18,"icy-wind":18,"mud-shot":18,"ps\
ybeam":18,"stomp":18,"swift":18,"water-pulse":18,"mean-look":20,"pay-day":20,"whirlpool":20,"headbut\
t":21,"zen-headbutt":24,"facade":25,"rest":25,"dig":26,"dive":26,"psyshock":26,"scald":26,"shadow-ba\
ll":26,"tri-attack":26,"waterfall":26,"amnesia":27,"liquidation":30,"protect":30,"surf":30,"slack-of\
f":33,"dream-eater":35,"light-screen":35,"psychic-terrain":35,"thunder-wave":35,"body-slam":36,"flam\
ethrower":36,"ice-beam":36,"psychic":36,"take-down":36,"endure":40,"substitute":40,"rain-dance":42,"\
blizzard":44,"earthquake":44,"fire-blast":44,"future-sight":44,"hydro-pump":44,"iron-tail":44,"calm-\
mind":45,"snowscape":50,"sunny-day":50,"trick-room":55,"wonder-room":55,"attract":20,"grass-knot":25,"weather-ball":25,"tera-blast":30},"2080":{"tackle":1,"growl":\
3,"acid":6,"water-gun":6,"yawn":9,"belly-drum":10,"confusion":12,"disable":15,"bulldoze":18,"icy-win\
d":18,"mud-shot":18,"psybeam":18,"stomp":18,"swift":18,"water-pulse":18,"mean-look":20,"pay-day":20,\
"whirlpool":20,"headbutt":21,"zen-headbutt":24,"facade":25,"rest":25,"dig":26,"dive":26,"psyshock":2\
6,"scald":26,"shadow-ball":26,"tri-attack":26,"waterfall":26,"amnesia":27,"liquidation":30,"protect"\
:30,"surf":30,"slack-off":33,"dream-eater":35,"light-screen":35,"psychic-terrain":35,"thunder-wave":\
35,"body-slam":36,"flamethrower":36,"ice-beam":36,"psychic":36,"take-down":36,"ancient-power":37,"br\
ick-break":37,"fire-punch":37,"giga-impact":37,"haze":37,"ice-fang":37,"ice-punch":37,"iron-defense"\
:37,"mega-kick":37,"mega-punch":37,"muddy-water":37,"nasty-plot":37,"poison-jab":37,"power-gem":37,"\
rock-blast":37,"sandstorm":37,"scary-face":37,"sludge-bomb":37,"smack-down":37,"thunder-punch":37,"t\
oxic":37,"toxic-spikes":37,"venoshock":37,"withdraw":37,"endure":40,"substitute":40,"rain-dance":42,\
"blizzard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"future-sight":44,"h\
ydro-pump":44,"hyper-beam":44,"iron-tail":44,"calm-mind":45,"snowscape":50,"sunny-day":50,"trick-roo\
m":55,"wonder-room":55,"brutal-swing":37,"attract":20,"grass-knot":25,"weather-ball":25,"tera-blast":30},"2083":{"covet":1,"peck":1,"quick-attack":1,"sand-attack":\
1,"leer":5,"counter":10,"flail":10,"fury-cutter":10,"rock-smash":15,"aerial-ace":16,"assurance":18,"\
vacuum-wave":20,"facade":25,"brutal-swing":20,"rest":25,"swift":25,"u-turn":25,"poison-jab":26,"stee\
l-wing":26,"fly":30,"knock-off":30,"protect":30,"slash":30,"agility":35,"defog":35,"focus-energy":35\
,"iron-tail":35,"work-up":35,"body-slam":36,"brick-break":40,"endure":40,"substitute":40,"close-comb\
at":44,"double-edge":44,"superpower":44,"sky-attack":45,"swords-dance":45,"slam":50,"sunny-day":50,"\
leaf-blade":55,"final-gambit":60,"brave-bird":65,"night-slash":20,"attract":20},"2110":{"defog":1,"disarming-voic\
e":1,"haze":1,"heat-wave":1,"poison-gas":1,"smog":1,"smokescreen":1,"tackle":1,"assurance":16,"psybe\
am":18,"mist":20,"sludge":20,"facade":25,"payback":25,"rest":25,"scary-face":25,"screech":25,"venosh\
ock":25,"dark-pulse":26,"dazzling-gleam":26,"shadow-ball":26,"self-destruct":28,"protect":30,"sludge\
-bomb":32,"misty-explosion":35,"taunt":35,"toxic-spikes":35,"body-slam":36,"flamethrower":36,"play-rough":36,"take-down":\
36,"thief":36,"thunderbolt":36,"toxic":38,"endure":40,"pain-split":40,"substitute":40,"will-o-wisp":\
40,"double-edge":44,"fire-blast":44,"hyper-beam":44,"thunder":44,"giga-impact":45,"gyro-ball":45,"ov\
erheat":45,"explosion":50,"rain-dance":50,"sunny-day":50,"wonder-room":55,"memento":56,"destiny-bond\
":62,"brutal-swing":20,"attract":20,"tera-blast":30},"2122":{"dazzling-gleam":1,"ice-shard":1,"light-screen":1,"pound":1,"protect\
":1,"rapid-spin":1,"reflect":1,"tackle":1,"confuse-ray":10,"confusion":12,"comet-punch":20,"haze":20\
,"icicle-spear":20,"icy-wind":20,"mist":20,"smokescreen":20,"double-kick":24,"charge-beam":25,"charm\
":25,"facade":25,"headbutt":25,"payback":25,"rest":25,"screech":25,"brick-break":26,"ice-punch":26,"\
psyshock":26,"shadow-ball":26,"zen-headbutt":26,"psybeam":28,"mega-punch":30,"thunder-punch":30,"hyp\
nosis":32,"dream-eater":35,"iron-defense":35,"psychic-terrain":35,"taunt":35,"thunder-wave":35,"body\
-slam":36,"energy-ball":36,"ice-beam":36,"mirror-coat":36,"thief":36,"thunderbolt":36,"endure":40,"s\
ubstitute":40,"sucker-punch":40,"blizzard":44,"focus-blast":44,"future-sight":44,"hyper-beam":44,"so\
lar-beam":44,"thunder":44,"calm-mind":45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"stealth-ro\
ck":45,"psychic":48,"rain-dance":50,"sheer-cold":50,"snowscape":50,"sunny-day":50,"magic-room":55,"t\
rick-room":55,"wonder-room":55,"attract":20,"grass-knot":25},"2144":{"gust":1,"confusion":5,"reflect":10,"hypnosis":15,"psybeam":\
18,"swift":18,"agility":20,"air-cutter":25,"ancient-power":25,"facade":25,"rest":25,"scary-face":25,\
"air-slash":26,"psyshock":26,"shadow-ball":26,"steel-wing":26,"u-turn":26,"protect":30,"light-screen\
":35,"psycho-cut":35,"fly":36,"hyper-voice":36,"psychic":36,"take-down":36,"endure":40,"recover":40,\
"substitute":40,"brave-bird":44,"hyper-beam":44,"calm-mind":45,"giga-impact":45,"dream-eater":50,"ra\
in-dance":50,"snowscape":50,"sunny-day":50,"hurricane":55,"double-team":60,"mind-reader":60,"future-\
sight":65,"trick-room":70,"tera-blast":30},"2145":{"focus-energy":1,"peck":1,"rock-smash":5,"light-screen":10,"aeria\
l-ace":18,"assurance":18,"swift":18,"agility":20,"ancient-power":25,"facade":25,"knock-off":25,"low-\
kick":25,"payback":25,"rest":25,"scary-face":25,"screech":25,"steel-wing":26,"u-turn":26,"blaze-kick\
":30,"brick-break":30,"protect":30,"drill-peck":35,"taunt":35,"bounce":36,"fly":36,"take-down":36,"e\
ndure":40,"substitute":40,"brave-bird":44,"double-edge":44,"hurricane":44,"hyper-beam":44,"superpowe\
r":44,"giga-impact":45,"mega-kick":45,"bulk-up":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"co\
unter":55,"close-combat":65,"reversal":70,"pluck":15,"tera-blast":30},"2146":{"gust":1,"leer":1,"payback":5,"wing-attack":15,"a\
erial-ace":18,"assurance":18,"hex":18,"swift":18,"agility":20,"ancient-power":25,"facade":25,"rest":\
25,"scary-face":25,"dark-pulse":26,"shadow-ball":26,"steel-wing":26,"u-turn":26,"protect":30,"sucker\
-punch":30,"air-slash":35,"taunt":35,"fly":36,"hyper-voice":36,"take-down":36,"thief":36,"pain-split\
":40,"substitute":40,"brave-bird":44,"hyper-beam":44,"giga-impact":45,"nasty-plot":50,"rain-dance":5\
0,"sandstorm":50,"sunny-day":50,"hurricane":55,"endure":60,"memento":65,"sky-attack":70,"tera-blast":30},"2199":{"na\
sty-plot":1,"power-gem":1,"tackle":1,"growl":3,"acid":6,"water-gun":6,"yawn":9,"belly-drum":10,"conf\
usion":12,"disable":15,"bulldoze":18,"icy-wind":18,"mud-shot":18,"psybeam":18,"stomp":18,"swift":18,\
"water-pulse":18,"mean-look":20,"pay-day":20,"whirlpool":20,"headbutt":21,"zen-headbutt":24,"ancient\
-power":25,"facade":25,"hex":25,"rest":25,"scary-face":25,"venoshock":25,"brick-break":26,"dig":26,"\
dive":26,"fire-punch":26,"ice-punch":26,"poison-jab":26,"psyshock":26,"scald":26,"shadow-ball":26,"t\
hunder-punch":26,"tri-attack":26,"waterfall":26,"amnesia":27,"liquidation":30,"mega-punch":30,"muddy\
-water":30,"protect":30,"surf":30,"slack-off":33,"dream-eater":35,"iron-defense":35,"light-screen":3\
5,"psychic-terrain":35,"taunt":35,"thunder-wave":35,"toxic-spikes":35,"body-slam":36,"flamethrower":\
36,"ice-beam":36,"psychic":36,"sludge-bomb":36,"take-down":36,"endure":40,"substitute":40,"toxic":40\
,"rain-dance":42,"blizzard":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"future-sight":44,"h\
ydro-pump":44,"hyper-beam":44,"iron-tail":44,"calm-mind":45,"giga-impact":45,"mega-kick":45,"snowsca\
pe":50,"sunny-day":50,"trick-room":55,"wonder-room":55,"attract":20,"grass-knot":25,"weather-ball":25,"tera-blast":30},"3058":{"covet":1,"ember":1,"leer":1,"tackle\
":1,"bite":8,"double-kick":10,"morning-sun":10,"thrash":10,"flame-wheel":12,"fire-fang":15,"rock-sma\
sh":15,"aerial-ace":18,"rock-tomb":18,"swift":18,"thunder-fang":18,"fire-spin":20,"rock-blast":20,"r\
ock-slide":21,"facade":25,"flame-charge":25,"rest":25,"scary-face":25,"scorching-sands":25,"smack-do\
wn":25,"smart-strike":25,"dig":26,"power-gem":26,"crunch":29,"protect":30,"agility":35,"body-slam":3\
6,"heat-wave":36,"play-rough":36,"take-down":36,"wild-charge":36,"double-edge":37,"endure":40,"flame\
thrower":40,"substitute":40,"will-o-wisp":40,"close-combat":44,"fire-blast":44,"iron-tail":44,"outra\
ge":44,"roar":44,"stone-edge":44,"overheat":45,"stealth-rock":45,"flare-blitz":47,"sandstorm":50,"su\
nny-day":50,"reversal":52,"tera-blast":30},"3059":{"covet":1,"ember":1,"leer":1,"rock-throw":1,"tackle":1,"bite":8,"\
double-kick":10,"morning-sun":10,"thrash":10,"flame-wheel":12,"extreme-speed":15,"fire-fang":15,"roc\
k-smash":15,"aerial-ace":18,"rock-tomb":18,"swift":18,"thunder-fang":18,"fire-spin":20,"rock-blast":\
20,"rock-slide":21,"bulldoze":25,"facade":25,"flame-charge":25,"rest":25,"scary-face":25,"scorching-\
sands":25,"smack-down":25,"smart-strike":25,"dig":26,"iron-head":26,"power-gem":26,"crunch":29,"prot\
ect":30,"agility":35,"body-slam":36,"dragon-pulse":36,"heat-wave":36,"hyper-voice":36,"play-rough":3\
6,"take-down":36,"thief":36,"wild-charge":36,"double-edge":37,"endure":40,"flamethrower":40,"substit\
ute":40,"will-o-wisp":40,"close-combat":44,"fire-blast":44,"hyper-beam":44,"iron-tail":44,"outrage":\
44,"roar":44,"solar-beam":44,"stone-edge":44,"giga-impact":45,"overheat":45,"stealth-rock":45,"flare\
-blitz":47,"sandstorm":50,"sunny-day":50,"reversal":52,"heat-crash":25,"tera-blast":30},"3100":{"charge":1,"tackle":1,"thunder-shock\
":1,"stun-spore":6,"bullet-seed":9,"thunder-wave":9,"leech-seed":10,"rollout":11,"screech":13,"magic\
al-leaf":15,"spark":15,"charge-beam":16,"electroweb":18,"swift":20,"energy-ball":21,"electro-ball":2\
2,"facade":25,"rest":25,"giga-drain":26,"self-destruct":26,"volt-switch":26,"thunderbolt":29,"protec\
t":30,"discharge":34,"seed-bomb":34,"agility":35,"electric-terrain":35,"reflect":35,"taunt":35,"take\
-down":36,"thief":36,"wild-charge":36,"thunder":37,"endure":40,"substitute":40,"explosion":41,"doubl\
e-edge":44,"solar-beam":44,"leaf-storm":45,"gyro-ball":46,"grassy-terrain":50,"rain-dance":50,"grass-knot":25,"tera-blast":30},"3101\
":{"charge":1,"tackle":1,"thunder-shock":1,"stun-spore":6,"bullet-seed":9,"thunder-wave":9,"leech-se\
ed":10,"rollout":11,"screech":13,"magical-leaf":15,"spark":15,"charge-beam":16,"electroweb":18,"swif\
t":20,"energy-ball":21,"electro-ball":22,"facade":25,"rest":25,"scary-face":25,"giga-drain":26,"self\
-destruct":26,"volt-switch":26,"thunderbolt":29,"protect":30,"discharge":34,"seed-bomb":34,"agility"\
:35,"electric-terrain":35,"reflect":35,"taunt":35,"take-down":36,"thief":36,"wild-charge":36,"thunde\
r":37,"endure":40,"substitute":40,"explosion":41,"double-edge":44,"hyper-beam":44,"solar-beam":44,"s\
upercell-slam":44,"giga-impact":45,"leaf-storm":45,"gyro-ball":46,"grassy-terrain":50,"rain-dance":5\
0,"grass-knot":25,"tera-blast":30},"4128":{"tackle":1,"tail-whip":1,"work-up":5,"double-kick":10,"assurance":15,"bulldoze":18,"rock-\
tomb":18,"headbutt":20,"facade":25,"scary-face":25,"dig":26,"iron-head":26,"reversal":26,"rock-slide\
":26,"protect":30,"zen-headbutt":30,"high-horsepower":35,"raging-bull":35,"body-slam":36,"surf":36,"\
take-down":36,"thief":36,"wild-charge":36,"endure":40,"rest":40,"substitute":40,"earthquake":44,"hyp\
er-beam":44,"iron-tail":44,"megahorn":44,"outrage":44,"stone-edge":44,"giga-impact":45,"bulk-up":50,\
"rain-dance":50,"sandstorm":50,"sunny-day":50,"thrash":50,"double-edge":55,"close-combat":60,"tera-blast":30,"smart-strike":25},"5128"\
:{"tackle":1,"tail-whip":1,"work-up":5,"double-kick":10,"flame-charge":15,"bulldoze":18,"rock-tomb":\
18,"fire-spin":20,"headbutt":20,"facade":25,"scary-face":25,"dig":26,"iron-head":26,"reversal":26,"r\
ock-slide":26,"protect":30,"zen-headbutt":30,"high-horsepower":35,"raging-bull":35,"body-slam":36,"f\
lamethrower":36,"take-down":36,"thief":36,"wild-charge":36,"endure":40,"rest":40,"substitute":40,"wi\
ll-o-wisp":40,"double-edge":44,"earthquake":44,"fire-blast":44,"hyper-beam":44,"iron-tail":44,"megah\
orn":44,"outrage":44,"stone-edge":44,"giga-impact":45,"overheat":45,"bulk-up":50,"rain-dance":50,"sa\
ndstorm":50,"sunny-day":50,"thrash":50,"flare-blitz":55,"close-combat":60,"tera-blast":30,"smart-strike":25},"6128":{"tackle":1,"tail-\
whip":1,"work-up":5,"double-kick":10,"aqua-jet":15,"bulldoze":18,"rock-tomb":18,"water-pulse":18,"he\
adbutt":20,"whirlpool":20,"facade":25,"scary-face":25,"dig":26,"iron-head":26,"reversal":26,"rock-sl\
ide":26,"liquidation":30,"protect":30,"zen-headbutt":30,"high-horsepower":35,"raging-bull":35,"body-\
slam":36,"surf":36,"take-down":36,"thief":36,"wild-charge":36,"endure":40,"rest":40,"substitute":40,\
"double-edge":44,"earthquake":44,"hydro-pump":44,"hyper-beam":44,"iron-tail":44,"megahorn":44,"outra\
ge":44,"stone-edge":44,"giga-impact":45,"bulk-up":50,"rain-dance":50,"sandstorm":50,"thrash":50,"wav\
e-crash":55,"close-combat":60,"tera-blast":30,"smart-strike":25},"7003":{"amnesia":1,"petal-dance":1,"bullet-seed":20,"defense-curl":2\
0,"flash":20,"fury-cutter":20,"mean-look":20,"roar":20,"rock-smash":20,"seed-bomb":20,"bide":25,"cha\
rm":25,"cut":25,"facade":25,"hidden-power":25,"knock-off":25,"rest":25,"scary-face":25,"magical-leaf\
":30,"protect":30,"strength":30,"bind":32,"bulldoze":32,"giga-drain":32,"giga-impact":32,"growl":32,\
"growth":32,"headbutt":32,"leech-seed":32,"mega-drain":32,"mud-slap":32,"poison-jab":32,"poison-powd\
er":32,"rage":32,"razor-leaf":32,"sleep-powder":32,"sludge":32,"string-shot":32,"tackle":32,"take-do\
wn":32,"venoshock":32,"vine-whip":32,"grassy-terrain":35,"light-screen":35,"reflect":35,"work-up":35\
,"body-slam":36,"earth-power":36,"energy-ball":36,"sludge-bomb":36,"synthesis":37,"double-edge":38,"\
power-whip":38,"solar-beam":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"earthquake":\
44,"hyper-beam":44,"outrage":44,"frenzy-plant":45,"leaf-storm":45,"sunny-day":50,"swords-dance":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},\
"7006":{"dragon-claw":1,"shadow-claw":1,"smokescreen":1,"tackle":1,"defense-curl":20,"fury-cutter":2\
0,"roar":20,"rock-smash":20,"scale-shot":20,"air-cutter":25,"bide":25,"cut":25,"facade":25,"hidden-p\
ower":25,"rest":25,"steel-wing":25,"blaze-kick":30,"mega-punch":30,"protect":30,"seismic-toss":30,"s\
trength":30,"flame-burst":32,"dragon-dance":35,"dynamic-punch":35,"reflect":35,"work-up":35,"aerial-\
ace":36,"air-slash":36,"ancient-power":36,"belly-drum":36,"bite":36,"body-slam":36,"brick-break":36,\
"bulldoze":36,"counter":36,"crunch":36,"dig":36,"dragon-breath":36,"dragon-pulse":36,"dragon-rage":3\
6,"dragon-tail":36,"ember":36,"fire-fang":36,"fire-punch":36,"fire-spin":36,"flame-charge":36,"flame\
thrower":36,"fly":36,"fury-swipes":36,"giga-impact":36,"growl":36,"headbutt":36,"heat-wave":36,"inci\
nerate":36,"leer":36,"metal-claw":36,"mud-slap":36,"mystical-fire":36,"rage":36,"rock-slide":36,"roc\
k-tomb":36,"scary-face":36,"scorching-sands":36,"scratch":36,"slash":36,"swift":36,"take-down":36,"t\
hunder-punch":36,"twister":36,"wing-attack":36,"flare-blitz":38,"defog":40,"double-team":40,"endure"\
:40,"roost":40,"substitute":40,"toxic":40,"will-o-wisp":40,"double-edge":44,"earthquake":44,"fire-bl\
ast":44,"focus-blast":44,"hurricane":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"solar-beam":44,\
"blast-burn":45,"focus-punch":45,"mega-kick":45,"overheat":45,"fissure":50,"sandstorm":50,"sunny-day\
":50,"swords-dance":50,"brutal-swing":36,"attract":20,"captivate":20,"heat-crash":25,"sky-drop":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7009":{"hydro-pump":1,"rapid-spin":9,"flail":15,"signal-b\
eam":15,"water-spout":15,"yawn":15,"defense-curl":20,"mist":20,"roar":20,"rock-smash":20,"whirlpool"\
:20,"bide":25,"facade":25,"hidden-power":25,"rest":25,"scary-face":25,"smack-down":25,"aqua-tail":30\
,"iron-head":30,"mega-punch":30,"muddy-water":30,"seismic-toss":30,"strength":30,"counter":35,"dynam\
ic-punch":35,"haze":35,"reflect":35,"shell-smash":35,"work-up":35,"aqua-jet":36,"aura-sphere":36,"bi\
te":36,"body-slam":36,"brick-break":36,"bubble":36,"bubble-beam":36,"bulldoze":36,"confusion":36,"cr\
unch":36,"dark-pulse":36,"dig":36,"dive":36,"dragon-pulse":36,"dragon-tail":36,"flash-cannon":36,"fl\
ip-turn":36,"giga-impact":36,"headbutt":36,"ice-beam":36,"ice-punch":36,"icy-wind":36,"mirror-coat":\
36,"mud-shot":36,"mud-slap":36,"protect":36,"rage":36,"rock-slide":36,"rock-tomb":36,"rollout":36,"s\
cald":36,"surf":36,"tackle":36,"tail-whip":36,"take-down":36,"water-gun":36,"water-pulse":36,"waterf\
all":36,"withdraw":36,"zen-headbutt":36,"double-team":40,"endure":40,"substitute":40,"toxic":40,"bli\
zzard":44,"double-edge":44,"earthquake":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"outrage"\
:44,"focus-punch":45,"gyro-ball":45,"hydro-cannon":45,"liquidation":45,"mega-kick":45,"iron-defense"\
:46,"fissure":50,"snowscape":50,"rain-dance":53,"wave-crash":56,"attract":20,"captivate":20,"weather-ball":25,"terrain-pulse":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7015":{"bug-bite":1,"fury-attack":\
1,"harden":1,"peck":1,"pin-missile":1,"poison-sting":1,"string-shot":1,"twineedle":1,"fury-cutter":1\
1,"focus-energy":13,"rage":13,"air-cutter":15,"cross-poison":15,"knock-off":15,"pounce":15,"screech"\
:15,"pursuit":17,"aerial-ace":18,"electroweb":18,"silver-wind":18,"swift":18,"flash":20,"mega-drain"\
:20,"rock-smash":20,"poison-jab":22,"venoshock":23,"agility":25,"bide":25,"cut":25,"facade":25,"hidd\
en-power":25,"payback":25,"rest":25,"struggle-bug":25,"thief":25,"toxic-spikes":25,"assurance":26,"b\
rick-break":26,"giga-drain":26,"headbutt":26,"u-turn":26,"x-scissor":26,"protect":30,"lunge":33,"iro\
n-defense":35,"reflect":35,"bug-buzz":36,"sludge-bomb":36,"take-down":36,"outrage":38,"defog":40,"do\
uble-team":40,"endure":40,"roost":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"so\
lar-beam":44,"giga-impact":45,"sunny-day":50,"swords-dance":50,"brutal-swing":20,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"7018":{"growl":1,\
"sky-attack":1,"air-cutter":15,"bide":25,"facade":25,"hidden-power":25,"rest":25,"steel-wing":25,"th\
ief":25,"protect":30,"reflect":35,"work-up":35,"agility":36,"air-slash":36,"feint-attack":36,"fly":3\
6,"giga-impact":36,"gust":36,"headbutt":36,"heat-wave":36,"mud-slap":36,"pursuit":36,"quick-attack":\
36,"rage":36,"roost":36,"sand-attack":36,"swift":36,"tackle":36,"take-down":36,"twister":36,"u-turn"\
:36,"whirlwind":36,"wing-attack":36,"hurricane":38,"defog":40,"double-team":40,"endure":40,"substitu\
te":40,"toxic":40,"brave-bird":44,"double-edge":44,"hyper-beam":44,"aerial-ace":45,"rain-dance":50,"\
sunny-day":50,"attract":20,"captivate":20,"pluck":25,"return":35,"frustration":35,"natural-gift":25},"7026":{"agility":1,"charm":1,"discharge":1,"double-team":1,"electro-ball":1,"growl":\
1,"light-screen":1,"nasty-plot":1,"quick-attack":1,"slam":1,"spark":1,"sweet-kiss":1,"tail-whip":1,"\
thunder-punch":1,"thunder-shock":1,"thunder-wave":1,"double-kick":9,"double-slap":10,"counter":15,"c\
ovet":15,"flail":15,"signal-beam":15,"swift":15,"volt-tackle":15,"wish":15,"electroweb":18,"hidden-p\
ower":18,"defense-curl":20,"disarming-voice":20,"flash":20,"mud-slap":20,"pay-day":20,"rage":20,"roc\
k-smash":20,"rollout":20,"bide":25,"charge-beam":25,"draining-kiss":25,"facade":25,"knock-off":25,"r\
est":25,"shock-wave":25,"brick-break":26,"dazzling-gleam":26,"dig":26,"headbutt":26,"present":26,"re\
versal":26,"volt-switch":26,"alluring-voice":30,"iron-tail":30,"mega-punch":30,"protect":30,"seismic\
-toss":30,"strength":30,"thunderbolt":30,"charge":35,"dynamic-punch":35,"electric-terrain":35,"refle\
ct":35,"body-slam":36,"play-rough":36,"surf":36,"take-down":36,"thief":36,"thunder":38,"endure":40,"\
substitute":40,"toxic":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"zap-cannon":44,"calm-mi\
nd":45,"focus-punch":45,"giga-impact":45,"mega-kick":45,"rain-dance":50,"wild-charge":50,"brutal-swi\
ng":20,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"pika-papow":35,"natural-gift":25},"7036":{"charm":1,"defense-curl":1,"double-slap":1,"gravity":1,"growl":1,"healing-wish":1,"m\
eteor-mash":1,"moonlight":1,"pound":1,"sing":1,"splash":1,"sweet-kiss":1,"tackle":1,"disarming-voice\
":5,"covet":15,"draining-kiss":15,"last-resort":15,"signal-beam":15,"soft-boiled":15,"wish":15,"bubb\
le-beam":18,"hidden-power":18,"icy-wind":18,"incinerate":18,"magical-leaf":18,"night-shade":18,"psyb\
eam":18,"swift":18,"water-pulse":18,"belly-drum":20,"flash":20,"mist":20,"mud-slap":20,"rage":20,"ro\
ck-smash":20,"rollout":20,"teleport":20,"water-gun":20,"calm-mind":21,"body-slam":24,"bide":25,"char\
ge-beam":25,"facade":25,"knock-off":25,"rest":25,"shock-wave":25,"air-slash":26,"brick-break":26,"da\
zzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"mystical-fire":26,"present":\
26,"psyshock":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"alluring-voi\
ce":30,"mega-punch":30,"moonblast":30,"protect":30,"psychic":30,"psywave":30,"seismic-toss":30,"stre\
ngth":30,"amnesia":35,"counter":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"misty-explosion":35,"reflect":3\
5,"thunder-wave":35,"work-up":35,"bounce":36,"flamethrower":36,"hyper-voice":36,"ice-beam":36,"play-\
rough":36,"take-down":36,"thief":36,"thunderbolt":36,"double-team":40,"endure":40,"nightmare":40,"su\
bstitute":40,"toxic":40,"blizzard":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail":4\
4,"solar-beam":44,"thunder":44,"zap-cannon":44,"focus-punch":45,"future-sight":45,"giga-impact":45,"\
mega-kick":45,"stealth-rock":45,"double-edge":47,"rain-dance":50,"sunny-day":50,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"minimize":8,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7\
065":{"barrier":1,"calm-mind":1,"confusion":1,"disable":1,"flash":1,"kinesis":1,"psybeam":1,"telepor\
t":1,"hypnosis":6,"reflect":10,"gravity":15,"knock-off":15,"signal-beam":15,"swift":18,"night-shade"\
:19,"rage":20,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"recover":25,"rest":25,"shock\
-wave":25,"thief":25,"zen-headbutt":25,"dazzling-gleam":26,"dig":26,"fire-punch":26,"headbutt":26,"i\
ce-punch":26,"shadow-ball":26,"substitute":26,"thunder-punch":26,"tri-attack":26,"psycho-cut":28,"fu\
ture-sight":30,"mega-punch":30,"protect":30,"psyshock":30,"psywave":30,"seismic-toss":30,"counter":3\
5,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"psychic":35,"psychic-terrain":35,"taunt":35\
,"thunder-wave":35,"body-slam":36,"energy-ball":36,"take-down":36,"double-team":40,"endure":40,"nigh\
tmare":40,"toxic":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"focus-punch":\
45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"zap-cannon":45,"rain-dance":50,"sunny-day":50,"m\
agic-room":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"return":35,"frustration":35,"natural-gift":25},"7071":{"acid":1,"growth":1,"knock-off":1,"leech-lif\
e":1,"lunge":1,"poison-jab":1,"poison-powder":1,"razor-leaf":1,"slam":1,"sleep-powder":1,"stun-spore\
":1,"sucker-punch":1,"swords-dance":1,"vine-whip":1,"bind":1,"synthesis":15,"bug-bite":18,"swift":18\
,"bullet-seed":20,"flash":20,"mega-drain":20,"morning-sun":20,"rage":20,"magical-leaf":23,"bide":25,\
"cut":25,"facade":25,"hidden-power":25,"pounce":25,"rest":25,"scary-face":25,"venoshock":25,"giga-dr\
ain":26,"headbutt":26,"toxic-spikes":26,"protect":30,"seed-bomb":30,"grassy-terrain":35,"reflect":35\
,"body-slam":36,"energy-ball":36,"sludge-bomb":36,"take-down":36,"thief":36,"power-whip":38,"double-\
team":40,"endure":40,"substitute":40,"toxic":40,"double-edge":44,"hyper-beam":44,"leaf-blade":44,"so\
lar-beam":44,"giga-impact":45,"leaf-storm":48,"sunny-day":50,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":15,"tera-blast":30,"return":35,"frustration":35,"natural-gift":15},"7080":{"yawn":1,"aqua-tail":15,"signa\
l-beam":15,"flash":20,"fury-cutter":20,"mean-look":20,"pay-day":20,"rock-smash":20,"teleport":20,"wh\
irlpool":20,"ancient-power":25,"bide":25,"facade":25,"hidden-power":25,"amnesia":27,"liquidation":30\
,"mega-punch":30,"muddy-water":30,"power-gem":30,"protect":30,"psywave":30,"rest":30,"seismic-toss":\
30,"strength":30,"counter":35,"dream-eater":35,"dynamic-punch":35,"hydro-pump":35,"iron-defense":35,\
"light-screen":35,"psychic-terrain":35,"reflect":35,"thunder-wave":35,"slack-off":36,"aerial-ace":37\
,"belly-drum":37,"body-slam":37,"brick-break":37,"bubble-beam":37,"bulldoze":37,"confusion":37,"dig"\
:37,"disable":37,"dive":37,"flamethrower":37,"giga-impact":37,"growl":37,"headbutt":37,"ice-beam":37\
,"ice-punch":37,"icy-wind":37,"incinerate":37,"mud-shot":37,"mud-slap":37,"psybeam":37,"psychic":37,\
"psyshock":37,"rage":37,"scald":37,"shadow-ball":37,"stomp":37,"surf":37,"swift":37,"tackle":37,"tak\
e-down":37,"tri-attack":37,"water-gun":37,"water-pulse":37,"waterfall":37,"withdraw":37,"zen-headbut\
t":37,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"blizzard":44,"double-e\
dge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail":44,"calm-mind":\
45,"focus-punch":45,"future-sight":45,"mega-kick":45,"nasty-plot":45,"zap-cannon":45,"fissure":50,"s\
nowscape":50,"sunny-day":50,"rain-dance":55,"trick-room":55,"wonder-room":55,"attract":20,"captivate":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7094":{"astonish":1,"\
confuse-ray":1,"disable":1,"haze":1,"hypnosis":1,"lick":1,"night-shade":1,"reflect-type":1,"shadow-p\
unch":1,"smog":1,"poison-gas":6,"confusion":8,"mean-look":8,"hex":11,"will-o-wisp":14,"shadow-claw":\
16,"icy-wind":18,"venoshock":18,"sucker-punch":19,"mega-drain":20,"rage":20,"rock-smash":20,"toxic":\
21,"bide":25,"facade":25,"hidden-power":25,"knock-off":25,"rest":25,"scary-face":25,"thief":25,"bric\
k-break":26,"dazzling-gleam":26,"fire-punch":26,"giga-drain":26,"headbutt":26,"ice-punch":26,"poison\
-jab":26,"shadow-ball":26,"thunder-punch":26,"dark-pulse":28,"payback":28,"mega-punch":30,"protect":\
30,"psywave":30,"seismic-toss":30,"strength":30,"dream-eater":31,"counter":35,"dynamic-punch":35,"ta\
unt":35,"thunder-wave":35,"toxic-spikes":35,"body-slam":36,"energy-ball":36,"phantom-force":36,"psyc\
hic":36,"sludge-bomb":36,"take-down":36,"thunderbolt":36,"destiny-bond":39,"double-team":40,"endure"\
:40,"pain-split":40,"substitute":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"thunder":44,"\
explosion":45,"focus-punch":45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"self-destruct":45,"z\
ap-cannon":45,"perish-song":50,"rain-dance":50,"sunny-day":50,"trick-room":55,"wonder-room":55,"nigh\
tmare":61,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7115":{"comet-punch":1,"focus-punch":1,"leer":1,"pound":1,"rage":1,"tackle":1,"tail-whip\
":1,"growl":4,"bite":7,"crush-claw":10,"disable":10,"aqua-tail":15,"covet":15,"stomp":16,"aerial-ace\
":18,"assurance":18,"bubble-beam":18,"bulldoze":18,"circle-throw":18,"icy-wind":18,"incinerate":18,"\
rock-tomb":18,"water-pulse":18,"focus-energy":20,"fury-cutter":20,"mud-slap":20,"roar":20,"rock-smas\
h":20,"sing":20,"water-gun":20,"whirlpool":20,"headbutt":24,"bide":25,"cut":25,"facade":25,"hidden-p\
ower":25,"low-kick":25,"mega-punch":25,"rest":25,"shadow-claw":25,"shock-wave":25,"thief":25,"brick-\
break":26,"dig":26,"fire-punch":26,"ice-punch":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":2\
6,"sucker-punch":28,"protect":30,"seismic-toss":30,"strength":30,"crunch":31,"dizzy-punch":33,"endur\
e":34,"counter":35,"hydro-pump":35,"work-up":35,"body-slam":36,"flamethrower":36,"ice-beam":36,"surf\
":36,"take-down":36,"thunderbolt":36,"outrage":38,"double-team":40,"substitute":40,"toxic":40,"blizz\
ard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"hyper-beam":44,"iron-tail\
":44,"solar-beam":44,"thunder":44,"giga-impact":45,"mega-kick":45,"zap-cannon":45,"fissure":50,"rain\
-dance":50,"reversal":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"last-resort":52,"dynamic-punc\
h":54,"attract":20,"captivate":20,"terrain-pulse":25,"return":35,"frustration":35,"natural-gift":25},"7121":{"bubble-beam":1,"confuse-ray":1,"harden":1,"hydro-pump":1,"light-screen":1,"power-gem\
":1,"psybeam":1,"psywave":1,"rapid-spin":1,"recover":1,"swift":1,"tackle":1,"water-gun":1,"aqua-jet"\
:15,"gravity":15,"pain-split":15,"rollout":15,"signal-beam":15,"twister":15,"ancient-power":18,"auro\
ra-beam":18,"flip-turn":18,"icy-wind":18,"water-pulse":18,"barrier":20,"flash":20,"rage":20,"superso\
nic":20,"teleport":20,"whirlpool":20,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"psych\
o-cut":25,"rest":25,"dazzling-gleam":26,"dive":26,"flash-cannon":26,"headbutt":26,"psyshock":26,"sca\
ld":26,"tri-attack":26,"waterfall":26,"zen-headbutt":26,"protect":30,"psychic":30,"surf":30,"agility\
":35,"dream-eater":35,"reflect":35,"reflect-type":35,"thunder-wave":35,"ice-beam":36,"self-destruct"\
:36,"take-down":36,"thunderbolt":36,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"tox\
ic":40,"liquidation":42,"blizzard":44,"double-edge":44,"hyper-beam":44,"thunder":44,"giga-impact":45\
,"gyro-ball":45,"zap-cannon":45,"bulk-up":50,"rain-dance":50,"snowscape":50,"trick-room":55,"wonder-\
room":55,"attract":20,"grass-knot":25,"minimize":16,"return":35,"frustration":35,"natural-gift":25},"7127":{"feint-attack":1,"flail":1,"focus-energy":1,"harden":1,"tackle":1,"bind":4,"rock-s\
mash":8,"seismic-toss":8,"fury-attack":10,"quick-attack":10,"knock-off":15,"pounce":15,"string-shot"\
:15,"brick-break":16,"bug-bite":16,"aerial-ace":18,"bulldoze":18,"circle-throw":18,"rock-tomb":18,"f\
ury-cutter":20,"rage":20,"x-scissor":20,"bide":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"\
smack-down":25,"struggle-bug":25,"thief":25,"dig":26,"headbutt":26,"rock-slide":26,"guillotine":30,"\
protect":30,"reversal":30,"swords-dance":32,"high-horsepower":35,"iron-defense":35,"body-slam":36,"l\
unge":36,"strength":36,"take-down":36,"thrash":36,"double-team":40,"endure":40,"substitute":40,"toxi\
c":40,"superpower":43,"close-combat":44,"double-edge":44,"earthquake":44,"focus-blast":44,"hyper-bea\
m":44,"outrage":44,"stone-edge":44,"focus-punch":45,"giga-impact":45,"stealth-rock":45,"slash":49,"b\
ulk-up":50,"rain-dance":50,"sunny-day":50,"brutal-swing":16,"attract":20,"captivate":20,"return":35,"frustration":35,"natural-gift":25},"7130":{"bind":1,"bite":1,"dragon-rage"\
:1,"flail":1,"hydro-pump":1,"leer":1,"splash":1,"tackle":1,"thrash":1,"twister":1,"whirlpool":4,"ice\
-fang":8,"focus-energy":15,"scary-face":16,"roar":20,"rock-smash":20,"scale-shot":20,"water-gun":20,\
"crunch":21,"rage":21,"waterfall":21,"bide":25,"bubble-beam":25,"bulldoze":25,"dragon-breath":25,"fa\
cade":25,"hidden-power":25,"icy-wind":25,"incinerate":25,"payback":25,"rest":25,"water-pulse":25,"da\
rk-pulse":26,"dive":26,"dragon-tail":26,"headbutt":26,"scald":26,"aqua-tail":29,"muddy-water":30,"pr\
otect":30,"strength":30,"iron-head":33,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"bou\
nce":36,"dragon-pulse":36,"flamethrower":36,"ice-beam":36,"surf":36,"take-down":36,"thunderbolt":36,\
"hurricane":38,"rain-dance":38,"double-team":40,"endure":40,"substitute":40,"toxic":40,"outrage":41,\
"blizzard":44,"double-edge":44,"dragon-dance":44,"earthquake":44,"fire-blast":44,"iron-tail":44,"pow\
er-whip":44,"stone-edge":44,"thunder":44,"giga-impact":45,"zap-cannon":45,"hyper-beam":47,"sandstorm\
":50,"snowscape":50,"sunny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7142":{"agility":1,"ancient-power":1,"bite":1\
,"fire-fang":1,"ice-fang":1,"iron-head":1,"scary-face":1,"steel-wing":1,"supersonic":1,"thunder-fang\
":1,"wing-attack":1,"roar":7,"pursuit":10,"air-cutter":15,"aqua-tail":15,"twister":15,"aerial-ace":1\
8,"assurance":18,"bulldoze":18,"dragon-breath":18,"incinerate":18,"rock-tomb":18,"swift":18,"dragon-\
rage":20,"rage":20,"rock-blast":20,"rock-slide":20,"rock-smash":20,"rock-throw":21,"bide":25,"facade\
":25,"hidden-power":25,"payback":25,"rest":25,"smack-down":25,"thief":25,"headbutt":26,"crunch":30,"\
dragon-claw":30,"protect":30,"strength":30,"dragon-dance":35,"reflect":35,"rock-polish":35,"taunt":3\
5,"whirlwind":35,"dragon-pulse":36,"earth-power":36,"flamethrower":36,"heat-wave":36,"defog":40,"dou\
ble-team":40,"endure":40,"roost":40,"substitute":40,"take-down":40,"toxic":40,"double-edge":44,"eart\
hquake":44,"fire-blast":44,"hurricane":44,"iron-tail":44,"sky-attack":45,"stealth-rock":45,"stone-ed\
ge":45,"fly":49,"hyper-beam":50,"rain-dance":50,"sandstorm":50,"sunny-day":50,"giga-impact":60,"brut\
al-swing":20,"attract":20,"captivate":20,"sky-drop":49,"return":35,"frustration":35,"natural-gift":25},"7149":{"mist":1,"tackle":1,"fury-cutter":20,"roar":20,"rock-smash":20,"scale-shot":20\
,"vacuum-wave":20,"whirlpool":20,"air-cutter":25,"bide":25,"cut":25,"facade":25,"hidden-power":25,"r\
est":25,"scary-face":25,"shock-wave":25,"steel-wing":25,"dragon-claw":30,"iron-head":30,"mega-punch"\
:30,"protect":30,"strength":30,"aqua-tail":33,"dynamic-punch":35,"haze":35,"hydro-pump":35,"light-sc\
reen":35,"reflect":35,"defog":40,"double-team":40,"endure":40,"substitute":40,"toxic":40,"draco-mete\
or":45,"focus-punch":45,"mega-kick":45,"zap-cannon":45,"horn-drill":50,"sandstorm":50,"snowscape":50\
,"sunny-day":50,"dragon-dance":53,"rain-dance":53,"aerial-ace":55,"agility":55,"air-slash":55,"aqua-\
jet":55,"bind":1,"blizzard":55,"body-slam":55,"brick-break":55,"bubble-beam":55,"bulldoze":55,"dive"\
:55,"double-edge":55,"dragon-breath":55,"dragon-pulse":55,"dragon-rage":55,"dragon-tail":55,"earthqu\
ake":55,"extreme-speed":55,"fire-blast":55,"fire-punch":55,"fire-spin":55,"flamethrower":55,"fly":55\
,"focus-blast":55,"giga-impact":55,"headbutt":55,"heat-wave":55,"hurricane":55,"hyper-beam":55,"ice-\
beam":55,"ice-punch":55,"icy-wind":55,"incinerate":55,"iron-tail":55,"leer":55,"low-kick":55,"mud-sl\
ap":55,"outrage":55,"rage":55,"rock-slide":55,"rock-tomb":55,"roost":55,"slam":55,"stone-edge":55,"s\
uperpower":55,"supersonic":55,"surf":55,"swift":55,"take-down":55,"thunder":55,"thunder-punch":55,"t\
hunder-wave":55,"thunderbolt":55,"twister":55,"water-gun":55,"water-pulse":55,"waterfall":55,"whirlw\
ind":55,"wing-attack":55,"brutal-swing":25,"attract":20,"captivate":20,"sky-drop":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7150":{"confuse-ray":1,"confusion":1,"disable":1,"psywa\
ve":1,"swift":1,"teleport":1,"ancient-power":8,"mist":11,"aqua-tail":15,"future-sight":15,"signal-be\
am":15,"aerial-ace":18,"bubble-beam":18,"bulldoze":18,"hex":18,"icy-wind":18,"incinerate":18,"night-\
shade":18,"rock-tomb":18,"water-pulse":18,"comet-punch":20,"flash":20,"mud-slap":20,"pay-day":20,"ra\
ge":20,"rock-smash":20,"vacuum-wave":20,"water-gun":20,"psybeam":22,"bide":25,"charge-beam":25,"faca\
de":25,"hidden-power":25,"knock-off":25,"low-kick":25,"rest":25,"scary-face":25,"shock-wave":25,"bri\
ck-break":26,"dark-pulse":26,"dive":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,\
"power-gem":26,"psyshock":26,"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"ze\
n-headbutt":26,"discharge":30,"mega-punch":30,"protect":30,"psychic":30,"reversal":30,"seismic-toss"\
:30,"strength":30,"amnesia":32,"counter":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"p\
sychic-terrain":35,"reflect":35,"taunt":35,"thunder-wave":35,"body-slam":36,"earth-power":36,"energy\
-ball":36,"flamethrower":36,"ice-beam":36,"psycho-cut":36,"take-down":36,"thunderbolt":36,"aura-sphe\
re":40,"double-team":40,"endure":40,"nightmare":40,"substitute":40,"toxic":40,"will-o-wisp":40,"bliz\
zard":44,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast":44,"hurricane":44,"hyper-bea\
m":44,"iron-tail":44,"recover":44,"solar-beam":44,"stone-edge":44,"thunder":44,"electro-ball":45,"fo\
cus-punch":45,"giga-impact":45,"mega-kick":45,"nasty-plot":45,"self-destruct":45,"zap-cannon":45,"bu\
lk-up":50,"gravity":50,"rain-dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"magic-room":55,\
"trick-room":55,"wonder-room":55,"barrier":64,"psystrike":72,"agility":88,"calm-mind":99,"brutal-swi\
ng":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"7208":{"bind":1,"crunch":1,"fire-fang":1,"harden":1,"ice-fang":1,"rock-polish":1,"rock-thro\
w":1,"rollout":1,"screech":1,"tackle":1,"thunder-fang":1,"smack-down":4,"stealth-rock":5,"rage":10,"\
rock-tomb":10,"bulldoze":11,"dragon-breath":12,"aqua-tail":15,"flail":15,"twister":15,"ancient-power\
":18,"dragon-tail":18,"hidden-power":18,"rock-slide":18,"bide":20,"defense-curl":20,"gyro-ball":20,"\
mean-look":20,"mud-slap":20,"roar":20,"rock-blast":20,"rock-smash":20,"sandstorm":22,"cut":25,"facad\
e":25,"payback":25,"rest":25,"scary-face":25,"scorching-sands":25,"slam":25,"dark-pulse":26,"flash-c\
annon":26,"headbutt":26,"iron-head":26,"protect":30,"strength":30,"high-horsepower":34,"dragon-dance\
":35,"earthquake":35,"iron-defense":35,"taunt":35,"body-slam":36,"dragon-pulse":36,"earth-power":36,\
"self-destruct":36,"take-down":36,"iron-tail":38,"double-team":40,"endure":40,"substitute":40,"toxic\
":40,"dig":43,"explosion":44,"hyper-beam":44,"double-edge":45,"giga-impact":45,"steel-beam":45,"ston\
e-edge":46,"fissure":50,"sunny-day":50,"brutal-swing":20,"attract":20,"captivate":20,"heavy-slam":10,"return":35,"frustration":35,"natural-gift":25},"7212":{"agility":1,"air-slash":1,"bullet-\
punch":1,"fury-cutter":1,"leer":1,"quick-attack":1,"vacuum-wave":1,"wing-attack":1,"focus-energy":4,\
"silver-wind":6,"pursuit":9,"rage":10,"aerial-ace":11,"metal-claw":12,"calm-mind":15,"counter":15,"d\
ouble-team":16,"assurance":18,"bug-bite":18,"hidden-power":18,"swift":18,"bide":20,"morning-sun":20,\
"rock-smash":20,"slash":24,"air-cutter":25,"cut":25,"facade":25,"knock-off":25,"pounce":25,"psycho-c\
ut":25,"rest":25,"scary-face":25,"struggle-bug":25,"swords-dance":25,"venoshock":25,"brick-break":26\
,"cross-poison":26,"flash-cannon":26,"headbutt":26,"lunge":26,"reversal":26,"steel-wing":26,"u-turn"\
:26,"protect":30,"strength":30,"iron-defense":32,"x-scissor":34,"light-screen":35,"bug-buzz":36,"iro\
n-head":36,"take-down":36,"thief":36,"defog":40,"endure":40,"roost":40,"substitute":40,"toxic":40,"c\
lose-combat":43,"double-edge":44,"hyper-beam":44,"superpower":44,"giga-impact":45,"brutal-swing":20,\
"steel-beam":45,"rain-dance":50,"sandstorm":50,"sunny-day":50,"night-slash":45,"attract":20,"captivate":20,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"8006":{"dragon-claw\
":1,"shadow-claw":1,"smokescreen":1,"tackle":1,"defense-curl":20,"fury-cutter":20,"roar":20,"rock-sm\
ash":20,"scale-shot":20,"air-cutter":25,"bide":25,"cut":25,"facade":25,"hidden-power":25,"rest":25,"\
steel-wing":25,"blaze-kick":30,"mega-punch":30,"protect":30,"seismic-toss":30,"strength":30,"flame-b\
urst":32,"dragon-dance":35,"dynamic-punch":35,"reflect":35,"work-up":35,"aerial-ace":36,"air-slash":\
36,"ancient-power":36,"belly-drum":36,"bite":36,"body-slam":36,"brick-break":36,"bulldoze":36,"count\
er":36,"crunch":36,"dig":36,"dragon-breath":36,"dragon-pulse":36,"dragon-rage":36,"dragon-tail":36,"\
ember":36,"fire-fang":36,"fire-punch":36,"fire-spin":36,"flame-charge":36,"flamethrower":36,"fly":36\
,"fury-swipes":36,"giga-impact":36,"growl":36,"headbutt":36,"heat-wave":36,"incinerate":36,"leer":36\
,"metal-claw":36,"mud-slap":36,"mystical-fire":36,"rage":36,"rock-slide":36,"rock-tomb":36,"scary-fa\
ce":36,"scorching-sands":36,"scratch":36,"slash":36,"swift":36,"take-down":36,"thunder-punch":36,"tw\
ister":36,"wing-attack":36,"flare-blitz":38,"defog":40,"double-team":40,"endure":40,"roost":40,"subs\
titute":40,"toxic":40,"will-o-wisp":40,"double-edge":44,"earthquake":44,"fire-blast":44,"focus-blast\
":44,"hurricane":44,"hyper-beam":44,"iron-tail":44,"outrage":44,"solar-beam":44,"blast-burn":45,"foc\
us-punch":45,"mega-kick":45,"overheat":45,"fissure":50,"sandstorm":50,"sunny-day":50,"swords-dance":\
50,"brutal-swing":36,"attract":20,"captivate":20,"heat-crash":25,"sky-drop":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25},"8026":{"agility":1,"charm":1,"discharge":1,"double-team":1,"electro-ball":1,"\
growl":1,"light-screen":1,"nasty-plot":1,"quick-attack":1,"slam":1,"spark":1,"sweet-kiss":1,"tail-wh\
ip":1,"thunder-punch":1,"thunder-shock":1,"thunder-wave":1,"double-kick":9,"double-slap":10,"counter\
":15,"covet":15,"flail":15,"signal-beam":15,"swift":15,"volt-tackle":15,"wish":15,"electroweb":18,"h\
idden-power":18,"defense-curl":20,"disarming-voice":20,"flash":20,"mud-slap":20,"pay-day":20,"rage":\
20,"rock-smash":20,"rollout":20,"bide":25,"charge-beam":25,"draining-kiss":25,"facade":25,"knock-off\
":25,"rest":25,"shock-wave":25,"brick-break":26,"dazzling-gleam":26,"dig":26,"headbutt":26,"present"\
:26,"reversal":26,"volt-switch":26,"alluring-voice":30,"iron-tail":30,"mega-punch":30,"protect":30,"\
seismic-toss":30,"strength":30,"thunderbolt":30,"charge":35,"dynamic-punch":35,"electric-terrain":35\
,"reflect":35,"body-slam":36,"play-rough":36,"surf":36,"take-down":36,"thief":36,"thunder":38,"endur\
e":40,"substitute":40,"toxic":40,"double-edge":44,"focus-blast":44,"hyper-beam":44,"zap-cannon":44,"\
calm-mind":45,"focus-punch":45,"giga-impact":45,"mega-kick":45,"rain-dance":50,"wild-charge":50,"bru\
tal-swing":20,"attract":20,"captivate":20,"grass-knot":25,"tera-blast":30,"return":35,"frustration":35,"pika-papow":35,"natural-gift":25},"8150":{"confuse-ray":1,"confusion":1,"disable":1,"psywave":1,"swift":1,"teleport":1,\
"ancient-power":8,"mist":11,"aqua-tail":15,"future-sight":15,"signal-beam":15,"aerial-ace":18,"bubbl\
e-beam":18,"bulldoze":18,"hex":18,"icy-wind":18,"incinerate":18,"night-shade":18,"rock-tomb":18,"wat\
er-pulse":18,"comet-punch":20,"flash":20,"mud-slap":20,"pay-day":20,"rage":20,"rock-smash":20,"vacuu\
m-wave":20,"water-gun":20,"psybeam":22,"bide":25,"charge-beam":25,"facade":25,"hidden-power":25,"kno\
ck-off":25,"low-kick":25,"rest":25,"scary-face":25,"shock-wave":25,"brick-break":26,"dark-pulse":26,\
"dive":26,"fire-punch":26,"headbutt":26,"ice-punch":26,"poison-jab":26,"power-gem":26,"psyshock":26,\
"rock-slide":26,"shadow-ball":26,"thunder-punch":26,"tri-attack":26,"zen-headbutt":26,"discharge":30\
,"mega-punch":30,"protect":30,"psychic":30,"reversal":30,"seismic-toss":30,"strength":30,"amnesia":3\
2,"counter":35,"dream-eater":35,"dynamic-punch":35,"light-screen":35,"psychic-terrain":35,"reflect":\
35,"taunt":35,"thunder-wave":35,"body-slam":36,"earth-power":36,"energy-ball":36,"flamethrower":36,"\
ice-beam":36,"psycho-cut":36,"take-down":36,"thunderbolt":36,"aura-sphere":40,"double-team":40,"endu\
re":40,"nightmare":40,"substitute":40,"toxic":40,"will-o-wisp":40,"blizzard":44,"double-edge":44,"ea\
rthquake":44,"fire-blast":44,"focus-blast":44,"hurricane":44,"hyper-beam":44,"iron-tail":44,"recover\
":44,"solar-beam":44,"stone-edge":44,"thunder":44,"electro-ball":45,"focus-punch":45,"giga-impact":4\
5,"mega-kick":45,"nasty-plot":45,"self-destruct":45,"zap-cannon":45,"bulk-up":50,"gravity":50,"rain-\
dance":50,"sandstorm":50,"snowscape":50,"sunny-day":50,"magic-room":55,"trick-room":55,"wonder-room"\
:55,"barrier":64,"psystrike":72,"agility":88,"calm-mind":99,"brutal-swing":20,"grass-knot":25,"weather-ball":25,"tera-blast":30,"return":35,"frustration":35,"natural-gift":25}}`)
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
  // Price review: non-type berries 75, type berries 50, herbs 50, gems 75, Eviolite 300,
  // Z crystals 200 (type) / 250 (exclusive). Same values as OBJETOS in local-server.js.
  W = {
    zidra: 75,
    ziuela: 75,
    lichi: 75,
    aranja: 75,
    gonlan: 75,
    aslac: 75,
    resiste: 50,
    mineral: 300,
    cinta: 250,
    restos: 300,
    casco: 300,
    tipo: 250,
    banda: 350,
    experto: 300, // 350 → 300
    vidasfera: 450,
    jaboca: 75,
    rocaRey: 300,
    periscopio: 300,
    lupa: 300,
    cascabel: 350,
    seguro: 250,
    botas: 200,
    eleccion: 450,
    exclusivo: 500,
    piedra: 400,
    // Z crystals: type 200, exclusive 250; stock 1; after the League. Exhaust in battle, return after.
    cristalTipo: 200,
    cristalEx: 250,
    hierba: 50,
    semilla: 50,
    gema: 75
  },
  // Item names: src/languages, section "items" (by id), in the current language
  prConNombre = e => (e.forEach(t => Object.defineProperty(t, `nombre`, {
    get: () => window.PR_IDIOMA.seccion(`items`)[t.id] ?? ``,
    enumerable: !0
  })), e),
  G = (e, n, r) => ({
    id: e,
    clase: `baya`,
    efecto: n,
    precio: r,
    desde: 0,
    max: 99
  }),
  // Herb / seed / gem (shop tab CONSUMIBLES). Herbs from badge 2, seeds from 4, gems from 6.
  // Herbs and seeds are cultivable.
  prConsumible = (e, efecto, precio, desde, cultivable = !1) => ({
    id: e,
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
  // Z-Move names: src/languages, section "zMoves" (by type, or by item id for the exclusive ones)
  prCristalTipo = (e, tipo) => ({
    id: e,
    clase: `cristal`,
    efecto: {
      k: `zTipo`,
      tipo
    },
    precio: W.cristalTipo,
    desde: 13,
    max: 1,
    exclusivo: !0
  }),
  prCristalEx = (e, efecto) => ({
    id: e,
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
  prSeguro = (e, k) => ({
    id: e,
    clase: `cristal`,
    efecto: {
      k
    },
    precio: W.seguro,
    desde: V
  }),
  K = (e, n, r, i) => ({
    id: e,
    clase: `equipable`,
    efecto: n,
    precio: r,
    desde: i
  }),
  q = (e, n, r) => ({
    id: e,
    clase: `evolucion`,
    efecto: n,
    precio: W.piedra,
    desde: r
  }),
  J = [
    `fire`,
    `water`,
    `electric`,
    `grass`,
    `ice`,
    `fighting`,
    `poison`,
    `ground`,
    `flying`,
    `psychic`,
    `bug`,
    `rock`,
    `ghost`,
    `dragon`,
    `dark`,
    `steel`,
    `fairy`
  ],
  Y = [
    `normal`,
    `fire`,
    `water`,
    `electric`,
    `grass`,
    `ice`,
    `fighting`,
    `poison`,
    `ground`,
    `flying`,
    `psychic`,
    `bug`,
    `rock`,
    `ghost`,
    `dragon`,
    `dark`,
    `steel`,
    `fairy`
  ],
  X = 4,
  Z = 50,
  Q = prConNombre([G(1, {
    k: `zidra`
  }, W.zidra), G(2, {
    k: `ziuela`
  }, W.ziuela), G(3, {
    k: `lichi`
  }, W.lichi), G(21, {
    k: `aranja`
  }, W.aranja), G(22, {
    k: `gonlan`
  }, W.gonlan), G(23, {
    k: `aslac`
  }, W.aslac), G(25, {
    k: `jaboca`
  }, W.jaboca), G(26, {
    k: `rowap`
  }, W.jaboca), G(24, {
    k: `resiste`,
    tipo: `normal`
  }, W.resiste), ...J.map((e, n) => G(X + n, {
    k: `resiste`,
    tipo: e
  }, W.resiste)), K(40, {
    k: `mineral`
  }, W.mineral, R), K(41, {
    k: `cintaFuerte`
  }, W.cinta, z), K(42, {
    k: `gafas`
  }, W.cinta, z), K(43, {
    k: `restos`
  }, W.restos, z), K(44, {
    k: `casco`
  }, W.casco, ne), K(45, {
    k: `banda`
  }, W.banda, V), K(46, {
    k: `experto`
  }, W.experto, H), K(47, {
    k: `vidasfera`
  }, W.vidasfera, U), K(48, {
    k: `rocaRey`
  }, W.rocaRey, ne), K(49, {
    k: `periscopio`
  }, W.periscopio, ne), K(69, {
    k: `lupa`
  }, W.lupa, ne), K(68, {
    k: `cascabel`
  }, W.cascabel, V), K(70, {
    k: `botas`
  }, W.botas, V), K(71, {
    k: `panuelo`
  }, W.eleccion, U), K(72, {
    k: `cintaEleccion`
  }, W.eleccion, U), K(73, {
    k: `gafasEleccion`
  }, W.eleccion, U), ...Y.map((e, n) => K(Z + n, {
    k: `tipo`,
    tipo: e
  }, W.tipo, B)), q(80, {
    k: `piedra`,
    piedra: `fuego`
  }, B), q(81, {
    k: `piedra`,
    piedra: `agua`
  }, B), q(82, {
    k: `piedra`,
    piedra: `trueno`
  }, B), q(83, {
    k: `piedra`,
    piedra: `hoja`
  }, B), q(84, {
    k: `piedra`,
    piedra: `luna`
  }, z), q(86, {
    k: `piedra`,
    piedra: `sol`
  }, B), q(87, {
    k: `piedra`,
    piedra: `alba`
  }, B), q(88, {
    k: `piedra`,
    piedra: `hielo`
  }, B), q(85, {
    k: `cable`
  }, B), q(89, {
    k: `piedra`,
    piedra: `rey`
  }, B), q(90, {
    k: `piedra`,
    piedra: `metal`
  }, B), q(91, {
    k: `piedra`,
    piedra: `escama`
  }, B), q(92, {
    k: `piedra`,
    piedra: `mejora`
  }, B), q(93, {
    k: `piedra`,
    piedra: `cascabel`
  }, B), q(94, {
    k: `piedra`,
    piedra: `protector`
  }, B), q(95, {
    k: `piedra`,
    piedra: `electrizador`
  }, B), q(96, {
    k: `piedra`,
    piedra: `magmatizador`
  }, B), q(97, {
    k: `piedra`,
    piedra: `disco`
  }, B), q(98, {
    k: `piedra`,
    piedra: `negro`
  }, B), {
    id: 99,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 50
    },
    precio: 50,
    desde: 0
  }, {
    id: 100,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 75
    },
    precio: 75,
    desde: 0
  }, {
    id: 101,
    clase: `pocion`,
    efecto: {
      k: `pocion`,
      cura: 100
    },
    precio: 100,
    desde: 0
  }, {
    ...K(118, {
      k: `hueso`,
      especies: [104, 105, 1105]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(119, {
      k: `bolaLuminosa`,
      especies: [25]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(120, {
      k: `puerro`,
      especies: [83, 2083, 865]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(121, {
      k: `punoSuerte`,
      especies: [113]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(122, {
      k: `polvoVeloz`,
      especies: [132]
    }, W.exclusivo, B),
    max: 1
  }, {
    ...K(123, {
      k: `polvoMetal`,
      especies: [132]
    }, W.exclusivo, B),
    max: 1
  }, {
    id: 103,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 3,
      mega: `venusaur-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 104,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 6,
      mega: `charizard-mega-x`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 105,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 6,
      mega: `charizard-mega-y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 106,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 9,
      mega: `blastoise-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 107,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 15,
      mega: `beedrill-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 108,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 18,
      mega: `pidgeot-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 109,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 65,
      mega: `alakazam-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 110,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 80,
      mega: `slowbro-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 111,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 94,
      mega: `gengar-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 112,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 115,
      mega: `kangaskhan-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 113,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 127,
      mega: `pinsir-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 114,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 130,
      mega: `gyarados-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 115,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 142,
      mega: `aerodactyl-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 116,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 150,
      mega: `mewtwo-mega-x`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 117,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 150,
      mega: `mewtwo-mega-y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 126,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 208,
      mega: `steelix-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 127,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 212,
      mega: `scizor-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 128,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 26,
      mega: `raichu-mega-x`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 129,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 26,
      mega: `raichu-mega-y`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 130,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 36,
      mega: `clefable-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 131,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 71,
      mega: `victreebel-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 132,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 121,
      mega: `starmie-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 133,
    clase: `equipable`,
    efecto: {
      k: `mega`,
      base: 149,
      mega: `dragonite-mega`
    },
    precio: 1000,
    desde: 13,
    max: 1
  }, {
    id: 134,
    clase: `equipable`,
    efecto: {
      k: `dinamax`
    },
    precio: 2000,
    desde: 13,
    max: 1
  }, {
    id: 135,
    clase: `equipable`,
    efecto: {
      k: `teraNatural`
    },
    precio: 2000,
    desde: 13,
    max: 1
  }, {
    id: 136,
    clase: `equipable`,
    efecto: {
      k: `teraAstral`
    },
    precio: 2000,
    desde: 13,
    max: 1
  },
  // Consumibles 161–186: herbs/seeds (big) + type gems (compact). Icons: 161…186.png
  prConsumible(161, {
    k: `hierbaMental`
  }, W.hierba, 2, !0), prConsumible(162, {
    k: `hierbaBlanca`
  }, W.hierba, 2, !0), prConsumible(163, {
    k: `hierbaPoder`
  }, W.hierba, 2, !0), prConsumible(164, {
    k: `hierbaEspejo`
  }, W.hierba, 2, !0), prConsumible(165, {
    k: `semillaElectro`
  }, W.semilla, 4, !0), prConsumible(166, {
    k: `semillaHierba`
  }, W.semilla, 4, !0), prConsumible(167, {
    k: `semillaNiebla`
  }, W.semilla, 4, !0), prConsumible(168, {
    k: `semillaPsique`
  }, W.semilla, 4, !0), ...[`normal`, `fire`, `water`, `electric`, `grass`, `ice`, `fighting`, `poison`, `ground`, `flying`, `psychic`, `bug`, `rock`, `ghost`, `dragon`, `dark`, `steel`, `fairy`].map((tipo, i) => prConsumible(169 + i, {
    k: `gema`,
    tipo
  }, W.gema, 6)),
  // Z crystals 137–160 (do not reuse lower ids). Icons: src/items/137.png…160.png
  prCristalTipo(137, `normal`),
  prCristalTipo(138, `fire`),
  prCristalTipo(139, `water`),
  prCristalTipo(140, `grass`),
  prCristalTipo(141, `electric`),
  prCristalTipo(142, `ice`),
  prCristalTipo(143, `fighting`),
  prCristalTipo(144, `poison`),
  prCristalTipo(145, `ground`),
  prCristalTipo(146, `flying`),
  prCristalTipo(147, `psychic`),
  prCristalTipo(148, `bug`),
  prCristalTipo(149, `rock`),
  prCristalTipo(150, `ghost`),
  prCristalTipo(151, `dragon`),
  prCristalTipo(152, `dark`),
  prCristalTipo(153, `steel`),
  prCristalTipo(154, `fairy`),
  prCristalEx(155, {
    especie: `pikachu`,
    dex: 25,
    move: `volt-tackle`,
    potencia: 210
  }),
  prCristalEx(156, {
    especie: `pikachu`,
    dex: 25,
    move: `thunderbolt`,
    potencia: 195
  }),
  prCristalEx(157, {
    especie: `raichu-alola`,
    dex: 1026,
    move: `thunderbolt`,
    potencia: 175
  }),
  prCristalEx(158, {
    especie: `mew`,
    dex: 151,
    move: `psychic`,
    potencia: 185
  }),
  prCristalEx(159, {
    especie: `eevee`,
    dex: 133,
    move: `last-resort`,
    boost: 2
  }),
  prCristalEx(160, {
    especie: `snorlax`,
    dex: 143,
    move: `giga-impact`,
    potencia: 210
  }),
  // Policies 187–188. Icons: src/items/187.png (Weakness Policy), 188.png (Blunder Policy).
  prSeguro(187, `seguro`),
  prSeguro(188, `seguroFallo`)]),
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
  // Item slot: held items, and Z crystals / policies (they fit both slots)
  return t?.clase === `equipable` || t?.clase === `cristal` ? t : void 0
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
