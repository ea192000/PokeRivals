// Story events (TODO point 10). Each event appears on having `medallas` badges and
// locks the next gym until all its missions are won. Each mission is a battle.
// Teams: [species, level, attacks]. The attacks are hand-written, of the Pokémon's type
// and with the event's personality. Without the list, the server builds them by level (Ditto).
// Texts (title, description and rival's name of each event and mission): src/languages, section "events".
// Prize: tickets the first time.
// rival.musica: the battle's music (musica.js); without it, the trainer's or the arena's.
window.__PR_EVENTOS_DATOS = {
  boletos: 5,
  eventos: [
    {
      id: "ladrones", medallas: 2,
      misiones: [
        {
          id: "ladrones-jessie",
          rival: { entrenador: "jessie", habilidad: 2, personalidad: "agresivo", mapa: "torre",
            equipo: [
              ["meowth", 23, ["scratch", "bite", "pay-day", "aerial-ace"], "unnerve"],
              ["ekans", 25, ["glare", "acid", "bite", "poison-jab"], "intimidate"],
              ["lickitung", 24, ["lick", "stomp", "rollout", "disable"], "oblivious"],
            ] },
        },
        {
          id: "ladrones-james",
          rival: { entrenador: "james", habilidad: 2, personalidad: "balanceado", mapa: "torre",
            equipo: [
              ["weepinbell", 24, ["vine-whip", "razor-leaf", "acid", "sleep-powder"], "gluttony"],
              ["meowth", 23, ["scratch", "bite", "pay-day", "aerial-ace"], "technician"],
              ["koffing", 25, ["smog", "sludge", "haze", "venoshock"], "neutralizing-gas"],
            ] },
        },
      ],
    },
    {
      id: "oponentes", medallas: 3,
      misiones: [
        {
          id: "oponentes-rival",
          rival: { entrenador: "azul", habilidad: 3, personalidad: "balanceado", mapa: "jardin", musica: "rival",
            equipo: [
              ["raticate", 29, ["quick-attack", "hyper-fang", "crunch", "dig"], "hustle"],
              ["abra", 28, ["teleport", "confusion", "psyshock", "barrier"], "magic-guard"],
              ["pidgeotto", 30, ["gust", "wing-attack", "quick-attack", "air-slash"], "big-pecks"],
            ] },
        },
        {
          id: "oponentes-guarida",
          rival: { entrenador: "giovanni", habilidad: 3, personalidad: "defensivo", mapa: "penumbra", musica: "mysterious",
            equipo: [
              ["diglett", 28, ["dig", "bulldoze", "mud-shot", "slash"], "arena-trap"],
              ["nidorino", 29, ["poison-sting", "horn-attack", "poison-jab", "double-kick"], "poison-point"],
              ["onix", 30, ["rock-throw", "rock-slide", "bulldoze", "bind"], "sturdy"],
            ] },
        },
      ],
    },
    {
      id: "bloqueo", medallas: 4,
      misiones: [
        {
          id: "bloqueo-fantasma",
          rival: { pokemon: true, habilidad: 4, personalidad: "agresivo", mapa: "velas",
            equipo: [["marowak-alola", 40, ["bone-club", "bonemerang", "shadow-bone", "will-o-wisp"], "cursed-body", 118, 1]] },
        },
        {
          id: "bloqueo-gigante",
          rival: { pokemon: true, habilidad: 4, personalidad: "defensivo", mapa: "bosque",
            equipo: [["snorlax", 40, ["body-slam", "high-horsepower", "crunch", "rest"], "thick-fat", 134, 1]] },
        },
      ],
    },
    {
      id: "camino", medallas: 5,
      misiones: [
        {
          id: "camino-rival",
          rival: { entrenador: "azul", habilidad: 4, personalidad: "agresivo", mapa: "geiseres", musica: "rival",
            equipo: [
              ["sandslash", 39, ["dig", "earthquake", "bulldoze", "slash"], "sand-rush"],
              ["kadabra", 41, ["psychic", "psyshock", "teleport", "reflect"], "inner-focus"],
              ["gyarados", 41, ["waterfall", "bite", "dragon-pulse", "crunch"], "intimidate"],
              ["pidgeot", 40, ["fly", "air-slash", "wing-attack", "u-turn"], "keen-eye"],
            ] },
        },
        {
          id: "camino-jefe",
          rival: { entrenador: "giovanni", habilidad: 4, personalidad: "defensivo", mapa: "faro", musica: "mysterious",
            equipo: [
              ["nidoking", 39, ["poison-jab", "dig", "bulldoze", "megahorn"], "sheer-force"],
              ["kangaskhan", 40, ["body-slam", "crunch", "headbutt", "sucker-punch"], "scrappy"],
              ["tauros", 41, ["take-down", "body-slam", "horn-attack", "zen-headbutt"], "intimidate"],
              ["rhydon", 42, ["rock-slide", "dig", "bulldoze", "megahorn"], "lightning-rod"],
            ] },
        },
      ],
    },
    {
      id: "entrenamiento", medallas: 6,
      misiones: [
        {
          id: "entrenamiento-dojo",
          rival: { entrenador: "karateka", habilidad: 5, personalidad: "agresivo", mapa: "salas",
            equipo: [
              ["hitmonlee", 46, ["high-jump-kick", "close-combat", "brick-break", "meditate"], "reckless"],
              ["hitmonchan", 46, ["mach-punch", "fire-punch", "ice-punch", "thunder-punch"], "iron-fist"],
              ["primeape", 44, ["thrash", "close-combat", "brick-break", "counter"], "defiant"],
              ["hitmontop", 44, ["rolling-kick", "triple-kick", "rapid-spin", "close-combat"], "steadfast"],
              ["machamp", 45, ["karate-chop", "close-combat", "superpower", "mach-punch"], "guts"],
            ] },
        },
        {
          id: "entrenamiento-emboscada",
          rival: { entrenador: "jessie", habilidad: 5, personalidad: "agresivo", mapa: "emboscada",
            equipo: [
              ["arbok", 46, ["poison-jab", "crunch", "dig", "glare"], "intimidate"],
              ["meowth", 44, ["flash", "pay-day", "thief", "attract"], "pickup"],
              ["lickitung", 45, ["substitute", "body-slam", "thunder-punch", "lick"], "oblivious"],
            ],
            extra: [{ entrenador: "james", habilidad: 5, personalidad: "balanceado", equipo: [
              ["weezing", 46, ["sludge-bomb", "smokescreen", "shadow-ball", "explosion"], "neutralizing-gas"],
              ["victreebel", 45, ["leaf-blade", "sleep-powder", "leech-life", "sucker-punch"], "gluttony"],
              ["magikarp", 45, ["splash", "tackle", "flail", "bounce"], "swift-swim"],
            ] }] },
        },
      ],
    },
    {
      id: "misteriosos", medallas: 7,
      misiones: [
        {
          id: "misteriosos-faro",
          rival: { pokemon: true, habilidad: 5, personalidad: "agresivo", mapa: "derrumbe",
            equipo: [["dragonite", 55, ["dragon-pulse", "outrage", "fly", "rest"], "inner-focus", 133, 8]] },
        },
        {
          id: "misteriosos-copias",
          rival: { pokemon: true, habilidad: 5, personalidad: "balanceado", mapa: "mina",
            equipo: [
              ["ditto", 48, ["transform", "tackle"], "limber", 122, 1],
              ["ditto", 48, ["transform", "tackle"], "imposter", 135, 3],
              ["ditto", 48, ["transform", "tackle"], "limber", 123, 25],
              ["ditto", 48, ["transform", "tackle"], "imposter", 136, 1],
            ] },
        },
      ],
    },
  ],
};
