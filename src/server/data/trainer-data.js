// Kanto trainers (the user's list). Leaders (6) and trainers (3) leave the full
// roster; cuantosSaca takes only the first N according to the player's cap.
window.__PR_ENTRENADORES = {
  camper: {
    "mapa": "roca",
    "etapa": 1,
    "habilidad": 1,
    "personalidad": "defensivo",
    "equipo": [{
      "especie": "diglett",
      "nivel": 11,
      "movimientos": ["scratch", "growl", "mud-slap", "bulldoze"],
      "pasiva": "arena-trap"
    }, {
      "especie": "sandshrew",
      "nivel": 12,
      "movimientos": ["scratch", "poison-sting", "defense-curl", "rollout"],
      "pasiva": "sand-veil"
    }, {
      "especie": "nidoran-m",
      "nivel": 10,
      "movimientos": ["poison-sting", "mud-slap", "double-kick", "leer"],
      "pasiva": "poison-point"
    }]
  },
  hiker: {
    "mapa": "roca",
    "etapa": 1,
    "habilidad": 1,
    "personalidad": "defensivo",
    "equipo": [{
      "especie": "machop",
      "nivel": 12,
      "movimientos": ["tackle", "karate-chop", "leer", "low-kick"],
      "pasiva": "no-guard"
    }, {
      "especie": "cubone",
      "nivel": 13,
      "movimientos": ["mud-slap", "headbutt", "leer", "rock-tomb"],
      "pasiva": "lightning-rod"
    }, {
      "especie": "nidoran-f",
      "nivel": 11,
      "movimientos": ["poison-sting", "mud-slap", "pursuit", "growl"],
      "pasiva": "rivalry"
    }]
  },
  brock: {
    "mapa": "roca",
    "etapa": 1,
    "habilidad": 1.25,
    "personalidad": "defensivo",
    "firmas": {
      "geodude": ["tackle"],
      "onix": ["rock-tomb", "bind"]
    },
    "equipo": [{
      "especie": "geodude",
      "nivel": 13,
      "movimientos": ["tackle", "rock-throw", "stealth-rock", "defense-curl"],
      "pasiva": "sturdy"
    }, {
      "especie": "onix",
      "nivel": 14,
      "movimientos": ["rock-throw", "rock-tomb", "bind", "harden"],
      "baya": 5,
      "pasiva": "weak-armor"
    }, {
      "especie": "machop",
      "nivel": 13,
      "movimientos": ["karate-chop", "low-kick", "leer", "rock-tomb"],
      "pasiva": "steadfast"
    }, {
      "especie": "kabuto",
      "nivel": 12,
      "movimientos": ["scratch", "water-gun", "leer", "absorb"],
      "pasiva": "battle-armor"
    }, {
      "especie": "omanyte",
      "nivel": 12,
      "movimientos": ["rollout", "water-gun", "bind", "leer"],
      "pasiva": "weak-armor"
    }, {
      "especie": "rhyhorn",
      "nivel": 14,
      "movimientos": ["horn-attack", "bulldoze", "pursuit", "scary-face"],
      "pasiva": "lightning-rod"
    }]
  },
  swimmer: {
    "mapa": "agua",
    "etapa": 2,
    "habilidad": 1.5,
    "personalidad": "balanceado",
    "equipo": [{
      "especie": "shellder",
      "nivel": 18,
      "movimientos": ["ice-shard", "water-gun", "aurora-beam", "tackle"],
      "pasiva": "shell-armor"
    }, {
      "especie": "tentacool",
      "nivel": 19,
      "movimientos": ["acid", "water-gun", "mud-shot", "mega-drain"],
      "pasiva": "rain-dish"
    }, {
      "especie": "magikarp",
      "nivel": 17,
      "movimientos": ["tackle", "bounce", "flail", "splash"],
      "pasiva": "swift-swim"
    }]
  },
  picnicker: {
    "mapa": "agua",
    "etapa": 2,
    "habilidad": 1.5,
    "personalidad": "balanceado",
    "equipo": [{
      "especie": "goldeen",
      "nivel": 19,
      "movimientos": ["bubble-beam", "flip-turn", "tail-whip", "psybeam"],
      "pasiva": "swift-swim"
    }, {
      "especie": "poliwag",
      "nivel": 20,
      "movimientos": ["bulldoze", "bubble-beam", "water-gun", "icy-wind"],
      "pasiva": "water-absorb"
    }, {
      "especie": "krabby",
      "nivel": 18,
      "movimientos": ["bubble-beam", "mud-shot", "icy-wind", "harden"],
      "pasiva": "hyper-cutter"
    }]
  },
  misty: {
    "mapa": "agua",
    "etapa": 2,
    "habilidad": 1.75,
    "personalidad": "agresivo",
    "firmas": {
      "staryu": ["bubble-beam", "tackle"],
      "shellder": ["bubble-beam", "tackle"],
      "starmie": ["recover", "bubble-beam"]
    },
    "equipo": [{
      "especie": "psyduck",
      "nivel": 19,
      "movimientos": ["bubble-beam", "flip-turn", "confusion", "icy-wind"],
      "pasiva": "swift-swim"
    }, {
      "especie": "horsea",
      "nivel": 20,
      "movimientos": ["bubble-beam", "twister", "toxic", "water-gun"],
      "pasiva": "sniper"
    }, {
      "especie": "starmie",
      "nivel": 21,
      "movimientos": ["scald", "recover", "ice-beam", "light-screen"],
      "equipable": 52,
      "baya": 6,
      "pasiva": "analytic"
    }, {
      "especie": "seaking",
      "nivel": 20,
      "movimientos": ["bubble-beam", "horn-attack", "flip-turn", "agility"],
      "pasiva": "lightning-rod"
    }, {
      "especie": "slowpoke",
      "nivel": 19,
      "movimientos": ["water-pulse", "confusion", "headbutt", "disable"],
      "pasiva": "regenerator"
    }, {
      "especie": "lapras",
      "nivel": 21,
      "movimientos": ["bubble-beam", "aurora-beam", "body-slam", "haze"],
      "pasiva": "hydration"
    }]
  },
  sailor: {
    "mapa": "electrica",
    "etapa": 3,
    "habilidad": 2,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "dratini",
      "nivel": 22,
      "movimientos": ["dragon-breath", "thunder-wave", "aqua-jet", "slam"],
      "pasiva": "shed-skin"
    }, {
      "especie": "magnemite",
      "nivel": 23,
      "movimientos": ["spark", "thunder-shock", "electroweb", "teleport"],
      "pasiva": "sturdy"
    }, {
      "especie": "staryu",
      "nivel": 24,
      "movimientos": ["water-pulse", "swift", "thunder-wave", "recover"],
      "pasiva": "analytic"
    }]
  },
  rocker: {
    "mapa": "electrica",
    "etapa": 3,
    "habilidad": 2,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "jolteon",
      "nivel": 23,
      "movimientos": ["thunder-fang", "quick-attack", "double-kick", "thunder-wave"],
      "pasiva": "quick-feet"
    }, {
      "especie": "pikachu",
      "nivel": 24,
      "movimientos": ["quick-attack", "thunder-shock", "electroweb", "tail-whip"],
      "pasiva": "static"
    }, {
      "especie": "meowth",
      "nivel": 25,
      "movimientos": ["bite", "swift", "assurance", "thunder-wave"],
      "pasiva": "pickup"
    }]
  },
  ltsurge: {
    "mapa": "electrica",
    "etapa": 3,
    "habilidad": 2.5,
    "personalidad": "defensivo",
    "firmas": {
      "voltorb": ["thunder-wave"],
      "pikachu": ["thunder-wave"],
      "raichu": ["thunder-wave"]
    },
    "equipo": [{
      "especie": "voltorb",
      "nivel": 24,
      "movimientos": ["tackle", "thunder-wave", "electroweb", "thunder-shock"],
      "pasiva": "aftermath"
    }, {
      "especie": "electabuzz",
      "nivel": 25,
      "movimientos": ["thunder-punch", "spark", "low-kick", "quick-attack"],
      "baya": 11,
      "pasiva": "static"
    }, {
      "especie": "raichu",
      "nivel": 26,
      "movimientos": ["quick-attack", "thunder-wave", "thunderbolt", "double-kick"],
      "equipable": 53,
      "baya": 11,
      "pasiva": "lightning-rod"
    }, {
      "especie": "magnemite",
      "nivel": 25,
      "movimientos": ["spark", "electroweb", "flash-cannon", "thunder-wave"],
      "pasiva": "analytic"
    }, {
      "especie": "jolteon",
      "nivel": 26,
      "movimientos": ["thunder-fang", "double-kick", "quick-attack", "thunder-wave"],
      "pasiva": "volt-absorb"
    }, {
      "especie": "pikachu",
      "nivel": 24,
      "movimientos": ["quick-attack", "thunder-wave", "electroweb", "thunder-shock"],
      "pasiva": "lightning-rod"
    }]
  },
  beauty: {
    "mapa": "planta",
    "etapa": 4,
    "habilidad": 3,
    "personalidad": "defensivo",
    "equipo": [{
      "especie": "oddish",
      "nivel": 27,
      "movimientos": ["sleep-powder", "stun-spore", "razor-leaf", "acid"],
      "pasiva": "run-away"
    }, {
      "especie": "bellsprout",
      "nivel": 28,
      "movimientos": ["sleep-powder", "sucker-punch", "razor-leaf", "headbutt"],
      "pasiva": "chlorophyll"
    }, {
      "especie": "exeggcute",
      "nivel": 29,
      "movimientos": ["ancient-power", "sleep-powder", "mega-drain", "psyshock"],
      "pasiva": "chlorophyll"
    }]
  },
  lass: {
    "mapa": "planta",
    "etapa": 4,
    "habilidad": 3,
    "personalidad": "balanceado",
    "equipo": [{
      "especie": "parasect",
      "nivel": 28,
      "movimientos": ["bug-bite", "mega-drain", "stun-spore", "slash"],
      "pasiva": "effect-spore"
    }, {
      "especie": "weepinbell",
      "nivel": 29,
      "movimientos": ["sleep-powder", "sucker-punch", "razor-leaf", "headbutt"],
      "pasiva": "chlorophyll"
    }, {
      "especie": "gloom",
      "nivel": 30,
      "movimientos": ["sleep-powder", "stun-spore", "razor-leaf", "acid"],
      "pasiva": "stench"
    }]
  },
  erika: {
    "mapa": "planta",
    "etapa": 4,
    "habilidad": 3.33,
    "personalidad": "defensivo",
    "firmas": {
      "victreebel": ["sleep-powder", "razor-leaf", "poison-jab", "acid"],
      "tangela": ["vine-whip", "headbutt", "mega-drain"],
      "vileplume": ["sleep-powder", "mega-drain", "acid"]
    },
    "equipo": [{
      "especie": "victreebel",
      "nivel": 29,
      "movimientos": ["razor-leaf", "poison-jab", "acid", "sleep-powder"],
      "baya": 4,
      "pasiva": "gluttony"
    }, {
      "especie": "tangela",
      "nivel": 30,
      "movimientos": ["vine-whip", "ancient-power", "stun-spore", "energy-ball"],
      "pasiva": "leaf-guard"
    }, {
      "especie": "exeggutor",
      "nivel": 29,
      "movimientos": ["giga-drain", "psybeam", "egg-bomb", "sleep-powder"],
      "baya": 14,
      "pasiva": "harvest"
    }, {
      "especie": "vileplume",
      "nivel": 31,
      "movimientos": ["magical-leaf", "acid", "poison-powder", "sleep-powder"],
      "equipable": 54,
      "baya": 4,
      "pasiva": "effect-spore"
    }, {
      "especie": "clefairy",
      "nivel": 31,
      "movimientos": ["draining-kiss", "soft-boiled", "body-slam", "light-screen"],
      "pasiva": "cute-charm"
    }, {
      "especie": "seel",
      "nivel": 30,
      "movimientos": ["aurora-beam", "headbutt", "aqua-jet", "icy-wind"],
      "pasiva": "thick-fat"
    }]
  },
  juggler: {
    "mapa": "veneno",
    "etapa": 5,
    "habilidad": 3.5,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "beedrill",
      "nivel": 33,
      "movimientos": ["poison-jab", "bug-bite", "u-turn", "agility"],
      "pasiva": "swarm"
    }, {
      "especie": "drowzee",
      "nivel": 34,
      "movimientos": ["confusion", "teleport", "light-screen", "fire-punch"],
      "pasiva": "inner-focus"
    }, {
      "especie": "koffing",
      "nivel": 35,
      "movimientos": ["sludge", "toxic", "shadow-ball", "headbutt"],
      "pasiva": "levitate"
    }]
  },
  tamer: {
    "mapa": "veneno",
    "etapa": 5,
    "habilidad": 3.5,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "zubat",
      "nivel": 34,
      "movimientos": ["bite", "aerial-ace", "toxic", "agility"],
      "pasiva": "infiltrator"
    }, {
      "especie": "arbok",
      "nivel": 35,
      "movimientos": ["poison-jab", "acid", "bite", "headbutt"],
      "pasiva": "unnerve"
    }, {
      "especie": "nidorina",
      "nivel": 36,
      "movimientos": ["poison-jab", "bite", "double-kick", "toxic"],
      "pasiva": "poison-point"
    }]
  },
  koga: {
    "mapa": "veneno",
    "etapa": 5,
    "habilidad": 3.67,
    "personalidad": "defensivo",
    "firmas": {
      "koffing": ["toxic"],
      "muk": ["toxic"],
      "weezing": ["toxic"]
    },
    "equipo": [{
      "especie": "muk",
      "nivel": 36,
      "movimientos": ["sludge-bomb", "poison-jab", "shadow-ball", "toxic"],
      "equipable": 57,
      "baya": 13,
      "pasiva": "poison-touch"
    }, {
      "especie": "weezing",
      "nivel": 37,
      "movimientos": ["sludge-bomb", "shadow-ball", "toxic", "heat-wave"],
      "equipable": 43,
      "pasiva": "stench"
    }, {
      "especie": "venomoth",
      "nivel": 35,
      "movimientos": ["sludge-bomb", "u-turn", "psybeam", "sleep-powder"],
      "baya": 13,
      "pasiva": "tinted-lens"
    }, {
      "especie": "golbat",
      "nivel": 37,
      "movimientos": ["sludge-bomb", "air-slash", "crunch", "toxic"],
      "baya": 6,
      "pasiva": "inner-focus"
    }, {
      "especie": "tentacruel",
      "nivel": 36,
      "movimientos": ["sludge-bomb", "scald", "toxic", "haze"],
      "pasiva": "clear-body"
    }, {
      "especie": "nidorino",
      "nivel": 35,
      "movimientos": ["poison-jab", "horn-attack", "double-kick", "toxic"],
      "pasiva": "hustle"
    }]
  },
  psychic: {
    "mapa": "psiquica",
    "etapa": 6,
    "habilidad": 3.833,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "slowpoke",
      "nivel": 39,
      "movimientos": ["psychic", "water-pulse", "headbutt", "light-screen"],
      "pasiva": "own-tempo"
    }, {
      "especie": "abra",
      "nivel": 38,
      "movimientos": ["psyshock", "teleport", "reflect", "dazzling-gleam"],
      "pasiva": "synchronize"
    }, {
      "especie": "gastly",
      "nivel": 40,
      "movimientos": ["shadow-ball", "lick", "energy-ball", "toxic"],
      "pasiva": "levitate"
    }]
  },
  channeler: {
    "mapa": "psiquica",
    "etapa": 6,
    "habilidad": 3.833,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "haunter",
      "nivel": 40,
      "movimientos": ["shadow-ball", "sludge-bomb", "will-o-wisp", "hex"],
      "pasiva": "levitate"
    }, {
      "especie": "kadabra",
      "nivel": 41,
      "movimientos": ["psychic", "teleport", "psybeam", "night-shade"],
      "pasiva": "magic-guard"
    }, {
      "especie": "marowak",
      "nivel": 39,
      "movimientos": ["dig", "swords-dance", "fire-punch", "bonemerang"],
      "pasiva": "lightning-rod"
    }]
  },
  sabrina: {
    "mapa": "psiquica",
    "etapa": 6,
    "habilidad": 4,
    "personalidad": "defensivo",
    "firmas": {
      "kadabra": ["psychic", "reflect"],
      "mr-mime": ["psybeam", "reflect"],
      "venomoth": ["psychic", "reflect"],
      "alakazam": ["psychic", "reflect"]
    },
    "equipo": [{
      "especie": "slowbro",
      "nivel": 40,
      "movimientos": ["psyshock", "dive", "light-screen", "flamethrower"],
      "baya": 1,
      "pasiva": "regenerator"
    }, {
      "especie": "hypno",
      "nivel": 40,
      "movimientos": ["psychic", "hypnosis", "headbutt", "light-screen"],
      "baya": 16,
      "pasiva": "inner-focus"
    }, {
      "especie": "mr-mime",
      "nivel": 41,
      "movimientos": ["psybeam", "teleport", "light-screen", "reflect"],
      "pasiva": "filter"
    }, {
      "especie": "jynx",
      "nivel": 41,
      "movimientos": ["psychic", "ice-beam", "charm", "reflect"],
      "baya": 4,
      "pasiva": "oblivious"
    }, {
      "especie": "alakazam",
      "nivel": 42,
      "movimientos": ["psychic", "shadow-ball", "teleport", "reflect"],
      "equipable": 60,
      "baya": 16,
      "pasiva": "magic-guard"
    }, {
      "especie": "wigglytuff",
      "nivel": 42,
      "movimientos": ["play-rough", "psychic", "body-slam", "light-screen"],
      "equipable": 43,
      "pasiva": "competitive"
    }]
  },
  supernerd: {
    "mapa": "fuego",
    "etapa": 7,
    "habilidad": 4.25,
    "personalidad": "balanceado",
    "equipo": [{
      "especie": "ponyta",
      "nivel": 43,
      "movimientos": ["agility", "wild-charge", "solar-beam", "fire-blast"],
      "pasiva": "run-away"
    }, {
      "especie": "charmander",
      "nivel": 44,
      "movimientos": ["flamethrower", "thunder-punch", "will-o-wisp", "brick-break"],
      "pasiva": "blaze"
    }, {
      "especie": "vulpix",
      "nivel": 45,
      "movimientos": ["flamethrower", "quick-attack", "will-o-wisp", "energy-ball"],
      "pasiva": "flash-fire"
    }]
  },
  burglar: {
    "mapa": "fuego",
    "etapa": 7,
    "habilidad": 4.25,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "chansey",
      "nivel": 44,
      "movimientos": ["flamethrower", "body-slam", "light-screen", "thunder-wave"],
      "pasiva": "natural-cure"
    }, {
      "especie": "growlithe",
      "nivel": 45,
      "movimientos": ["flamethrower", "thunder-fang", "will-o-wisp", "close-combat"],
      "pasiva": "flash-fire"
    }, {
      "especie": "charmeleon",
      "nivel": 46,
      "movimientos": ["flamethrower", "slash", "dragon-breath", "fire-fang"],
      "pasiva": "blaze"
    }]
  },
  blaine: {
    "mapa": "fuego",
    "etapa": 7,
    "habilidad": 4.5,
    "personalidad": "agresivo",
    "firmas": {
      "weezing": ["fire-blast"],
      "rapidash": ["fire-blast"],
      "magmar": ["fire-blast"],
      "arcanine": ["fire-blast", "extreme-speed"]
    },
    "equipo": [{
      "especie": "ninetales",
      "nivel": 45,
      "movimientos": ["flamethrower", "fire-blast", "will-o-wisp", "flame-charge"],
      "baya": 5,
      "pasiva": "drought"
    }, {
      "especie": "rapidash",
      "nivel": 45,
      "movimientos": ["flamethrower", "fire-blast", "heat-wave", "megahorn"],
      "baya": 11,
      "pasiva": "flash-fire"
    }, {
      "especie": "magmar",
      "nivel": 46,
      "movimientos": ["flamethrower", "thunder-punch", "psychic", "fire-blast"],
      "equipable": 42,
      "pasiva": "flame-body"
    }, {
      "especie": "flareon",
      "nivel": 46,
      "movimientos": ["flare-blitz", "fire-fang", "quick-attack", "will-o-wisp"],
      "equipable": 41,
      "pasiva": "guts"
    }, {
      "especie": "arcanine",
      "nivel": 47,
      "movimientos": ["flare-blitz", "extreme-speed", "crunch", "fire-blast"],
      "equipable": 51,
      "baya": 5,
      "pasiva": "intimidate"
    }, {
      "especie": "charizard",
      "nivel": 47,
      "movimientos": ["flamethrower", "fly", "dragon-pulse", "slash"],
      "pasiva": "blaze"
    }]
  },
  rocketgrunt: {
    "mapa": "tierra",
    "etapa": 8,
    "habilidad": 4.75,
    "personalidad": "agresivo",
    "equipo": [{
      "especie": "raticate",
      "nivel": 47,
      "movimientos": ["crunch", "quick-attack", "sludge-bomb", "double-edge"],
      "pasiva": "guts"
    }, {
      "especie": "koffing",
      "nivel": 46,
      "movimientos": ["sludge-bomb", "flamethrower", "toxic", "haze"],
      "pasiva": "stench"
    }, {
      "especie": "zubat",
      "nivel": 48,
      "movimientos": ["brave-bird", "agility", "crunch", "shadow-ball"],
      "pasiva": "inner-focus"
    }]
  },
  teamrocket: {
    "mapa": "tierra",
    "etapa": 8,
    "habilidad": 4.75,
    "personalidad": "balanceado",
    "equipo": [{
      "especie": "meowth",
      "nivel": 47,
      "movimientos": ["headbutt", "play-rough", "protect", "aerial-ace"],
      "pasiva": "technician"
    }, {
      "especie": "weezing",
      "nivel": 49,
      "movimientos": ["sludge-bomb", "shadow-ball", "fire-blast", "haze"],
      "pasiva": "neutralizing-gas"
    }, {
      "especie": "arbok",
      "nivel": 48,
      "movimientos": ["sludge-bomb", "poison-jab", "ice-fang", "toxic"],
      "pasiva": "intimidate"
    }]
  },
  giovanni: {
    "mapa": "tierra",
    "etapa": 8,
    "habilidad": 5,
    "personalidad": "defensivo",
    "firmas": {
      "machamp": ["earthquake"],
      "kangaskhan": ["earthquake"],
      "nidoqueen": ["earthquake"],
      "nidoking": ["earthquake"],
      "rhydon": ["earthquake"]
    },
    "equipo": [{
      "especie": "persian",
      "nivel": 50,
      "movimientos": ["slash", "dark-pulse", "dig", "play-rough"],
      "baya": 9,
      "pasiva": "unnerve"
    }, {
      "especie": "dugtrio",
      "nivel": 48,
      "movimientos": ["earthquake", "dig", "slash", "stone-edge"],
      "equipable": 45,
      "pasiva": "sand-force"
    }, {
      "especie": "kangaskhan",
      "nivel": 48,
      "movimientos": ["body-slam", "earthquake", "thunder-punch", "crunch"],
      "equipable": 41,
      "baya": 9,
      "pasiva": "inner-focus"
    }, {
      "especie": "nidoqueen",
      "nivel": 49,
      "movimientos": ["poison-jab", "dig", "ice-punch", "earthquake"],
      "equipable": 43,
      "baya": 5,
      "pasiva": "poison-point"
    }, {
      "especie": "nidoking",
      "nivel": 49,
      "movimientos": ["poison-jab", "dig", "megahorn", "earthquake"],
      "equipable": 46,
      "pasiva": "sheer-force"
    }, {
      "especie": "rhydon",
      "nivel": 50,
      "movimientos": ["earthquake", "rock-slide", "supercell-slam", "dig"],
      "equipable": 58,
      "baya": 5,
      "pasiva": "rock-head"
    }]
  },
  lorelei: {
    "mapa": "hielo",
    "etapa": 9,
    "habilidad": 5.2,
    "personalidad": "agresivo",
    "firmas": {
      "jynx": ["blizzard"]
    },
    "equipo": [{
      "especie": "omastar",
      "nivel": 54,
      "movimientos": ["ice-beam", "surf", "stone-edge", "protect"],
      "equipable": 45,
      "baya": 7,
      "pasiva": "weak-armor"
    }, {
      "especie": "dewgong",
      "nivel": 54,
      "movimientos": ["ice-beam", "surf", "haze", "megahorn"],
      "baya": 1,
      "pasiva": "ice-body"
    }, {
      "especie": "cloyster",
      "nivel": 54,
      "movimientos": ["ice-shard", "dive", "light-screen", "icicle-spear"],
      "equipable": 44,
      "baya": 6,
      "pasiva": "shell-armor"
    }, {
      "especie": "slowbro",
      "nivel": 54,
      "movimientos": ["psychic", "dive", "light-screen", "surf"],
      "equipable": 42,
      "baya": 6,
      "pasiva": "regenerator"
    }, {
      "especie": "jynx",
      "nivel": 54,
      "movimientos": ["ice-beam", "teleport", "psychic", "blizzard"],
      "equipable": 55,
      "baya": 4,
      "pasiva": "oblivious"
    }, {
      "especie": "lapras",
      "nivel": 54,
      "movimientos": ["ice-beam", "dive", "haze", "sing"],
      "equipable": 43,
      "pasiva": "water-absorb"
    }]
  },
  bruno: {
    "mapa": "dojo",
    "etapa": 10,
    "habilidad": 5.4,
    "personalidad": "agresivo",
    "firmas": {
      "hitmonlee": ["high-jump-kick"]
    },
    "equipo": [{
      "especie": "poliwrath",
      "nivel": 56,
      "movimientos": ["close-combat", "waterfall", "ice-punch", "circle-throw"],
      "equipable": 43,
      "baya": 13,
      "pasiva": "water-absorb"
    }, {
      "especie": "golem",
      "nivel": 56,
      "movimientos": ["earthquake", "stone-edge", "superpower", "rock-slide"],
      "equipable": 45,
      "pasiva": "sturdy"
    }, {
      "especie": "onix",
      "nivel": 56,
      "movimientos": ["earthquake", "rock-slide", "rock-throw", "taunt"],
      "baya": 5,
      "pasiva": "weak-armor"
    }, {
      "especie": "hitmonchan",
      "nivel": 56,
      "movimientos": ["mach-punch", "fire-punch", "ice-punch", "thunder-punch"],
      "equipable": 41,
      "baya": 13,
      "pasiva": "iron-fist"
    }, {
      "especie": "hitmonlee",
      "nivel": 56,
      "movimientos": ["brick-break", "high-jump-kick", "mach-punch", "earthquake"],
      "equipable": 46,
      "baya": 12,
      "pasiva": "unburden"
    }, {
      "especie": "machamp",
      "nivel": 56,
      "movimientos": ["close-combat", "double-edge", "scary-face", "stone-edge"],
      "equipable": 56,
      "baya": 162,
      "pasiva": "no-guard"
    }]
  },
  agatha: {
    "mapa": "cementerio",
    "etapa": 11,
    "habilidad": 5.6,
    "personalidad": "agresivo",
    "firmas": {
      "gengar": ["shadow-ball", "hypnosis"],
      "golbat": ["shadow-ball"],
      "haunter": ["shadow-ball"]
    },
    "equipo": [{
      "especie": "golbat",
      "nivel": 58,
      "movimientos": ["brave-bird", "agility", "crunch", "shadow-ball"],
      "equipable": 59,
      "baya": 6,
      "pasiva": "inner-focus"
    }, {
      "especie": "muk",
      "nivel": 58,
      "movimientos": ["sludge-bomb", "poison-jab", "shadow-ball", "toxic"],
      "equipable": 43,
      "baya": 11,
      "pasiva": "sticky-hold"
    }, {
      "especie": "weezing",
      "nivel": 58,
      "movimientos": ["sludge-bomb", "shadow-ball", "will-o-wisp", "haze"],
      "equipable": 48,
      "baya": 13,
      "pasiva": "stench"
    }, {
      "especie": "arbok",
      "nivel": 58,
      "movimientos": ["sludge-bomb", "poison-jab", "acid", "toxic"],
      "equipable": 57,
      "baya": 11,
      "pasiva": "unnerve"
    }, {
      "especie": "alakazam",
      "nivel": 58,
      "movimientos": ["psychic", "energy-ball", "shadow-ball", "focus-blast"],
      "equipable": 42,
      "baya": 16,
      "pasiva": "inner-focus"
    }, {
      "especie": "gengar",
      "nivel": 58,
      "movimientos": ["shadow-ball", "phantom-force", "hypnosis", "dream-eater"],
      "equipable": 63,
      "pasiva": "cursed-body"
    }]
  },
  lance: {
    "mapa": "nido",
    "etapa": 12,
    "habilidad": 5.8,
    "personalidad": "agresivo",
    "firmas": {
      "dragonite": ["outrage"]
    },
    "equipo": [{
      "especie": "seadra",
      "nivel": 60,
      "movimientos": ["dragon-pulse", "surf", "ice-beam", "agility"],
      "equipable": 49,
      "baya": 6,
      "pasiva": "sniper"
    }, {
      "especie": "dragonair",
      "nivel": 60,
      "movimientos": ["dragon-tail", "agility", "twister", "thunder-wave"],
      "baya": 8,
      "pasiva": "shed-skin"
    }, {
      "especie": "gyarados",
      "nivel": 60,
      "movimientos": ["waterfall", "bounce", "dragon-tail", "crunch"],
      "equipable": 41,
      "baya": 6,
      "pasiva": "intimidate"
    }, {
      "especie": "aerodactyl",
      "nivel": 60,
      "movimientos": ["rock-slide", "fly", "stone-edge", "bite"],
      "equipable": 45,
      "baya": 5,
      "pasiva": "pressure"
    }, {
      "especie": "charizard",
      "nivel": 60,
      "movimientos": ["dragon-pulse", "flamethrower", "fly", "outrage"],
      "equipable": 51,
      "baya": 15,
      "pasiva": "blaze"
    }, {
      "especie": "dragonite",
      "nivel": 60,
      "movimientos": ["outrage", "extreme-speed", "fly", "dragon-tail"],
      "equipable": 64,
      "baya": 8,
      "pasiva": "inner-focus"
    }]
  },
  azul: {
    "mapa": "futbol",
    "etapa": 13,
    "habilidad": 6,
    "personalidad": "balanceado",
    "firmas": {
      "charizard": ["flamethrower"],
      "arcanine": ["extreme-speed"]
    },
    "equipo": [{
      "especie": "pidgeot",
      "nivel": 63,
      "movimientos": ["fly", "air-slash", "hyper-beam", "u-turn"],
      "equipable": 59,
      "baya": 163,
      "pasiva": "keen-eye"
    }, {
      "especie": "alakazam",
      "nivel": 63,
      "movimientos": ["psychic", "shadow-ball", "focus-blast", "energy-ball"],
      "equipable": 47,
      "baya": 16,
      "pasiva": "magic-guard"
    }, {
      "especie": "rhydon",
      "nivel": 63,
      "movimientos": ["earthquake", "rock-slide", "supercell-slam", "flamethrower"],
      "equipable": 58,
      "baya": 5,
      "pasiva": "reckless"
    }, {
      "especie": "exeggutor",
      "nivel": 63,
      "movimientos": ["psychic", "egg-bomb", "sleep-powder", "leech-seed"],
      "equipable": 43,
      "baya": 14,
      "pasiva": "harvest"
    }, {
      "especie": "gyarados",
      "nivel": 63,
      "movimientos": ["waterfall", "bounce", "earthquake", "flamethrower"],
      "equipable": 41,
      "baya": 6,
      "pasiva": "moxie"
    }, {
      "especie": "arcanine",
      "nivel": 63,
      "movimientos": ["flare-blitz", "extreme-speed", "crunch", "flamethrower"],
      "equipable": 47,
      "baya": 5,
      "pasiva": "intimidate"
    }]
  },
};
