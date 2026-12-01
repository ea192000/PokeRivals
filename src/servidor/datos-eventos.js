// Story events (TODO point 10). Each event appears on having `medallas` badges and
// locks the next gym until all its missions are won. Each mission is a battle.
// Teams: [species, level, attacks]. The attacks are hand-written, of the Pokémon's type
// and with the event's personality. Without the list, the server builds them by level (Ditto).
// Texts without place names. Prize: tickets the first time.
// rival.musica: the battle's music (musica.js); without it, the trainer's or the arena's.
window.__PR_EVENTOS_DATOS = {
  boletos: 5,
  eventos: [
    {
      id: "ladrones", medallas: 2,
      titulo: { es: "Detén a los ladrones", en: "Stop the thieves" },
      descripcion: {
        es: "Dos ladrones escaparon con un botín. Nadie sigue viaje hasta atraparlos.",
        en: "Two thieves ran off with their loot. Nobody moves on until they're caught.",
      },
      misiones: [
        {
          id: "ladrones-jessie",
          titulo: { es: "Derrota a Jessie", en: "Defeat Jessie" },
          descripcion: { es: "La ladrona no piensa devolver nada sin combatir.", en: "The thief won't give anything back without a fight." },
          rival: { entrenador: "jessie", nombre: { es: "Jessie", en: "Jessie" }, habilidad: 2, personalidad: "agresivo", mapa: "torre",
            equipo: [
              ["meowth", 23, ["scratch", "bite", "pay-day", "aerial-ace"], "unnerve"],
              ["ekans", 25, ["glare", "acid", "bite", "poison-jab"], "intimidate"],
              ["lickitung", 24, ["lick", "stomp", "rollout", "disable"], "oblivious"],
            ] },
        },
        {
          id: "ladrones-james",
          titulo: { es: "Derrota a James", en: "Defeat James" },
          descripcion: { es: "Su compañero cubre la huida con sus Pokémon.", en: "Her partner covers the escape with his Pokémon." },
          rival: { entrenador: "james", nombre: { es: "James", en: "James" }, habilidad: 2, personalidad: "balanceado", mapa: "torre",
            equipo: [
              ["weepinbell", 24, ["vine-whip", "razor-leaf", "acid", "sleep-powder"], "gluttony"],
              ["meowth", 23, ["scratch", "bite", "pay-day", "aerial-ace"], "technician"],
              ["koffing", 25, ["smog", "sludge", "haze", "will-o-wisp"], "neutralizing-gas"],
            ] },
        },
      ],
    },
    {
      id: "oponentes", medallas: 3,
      titulo: { es: "Nuevos oponentes", en: "New opponents" },
      descripcion: {
        es: "Dos entrenadores se cruzan en tu camino y no te dejan pasar sin medirse contigo.",
        en: "Two trainers cross your path and won't let you through without a battle.",
      },
      misiones: [
        {
          id: "oponentes-rival",
          titulo: { es: "Un rival conocido", en: "A familiar rival" },
          descripcion: { es: "Un viejo conocido quiere ver cuánto creciste desde que empezaste.", en: "An old acquaintance wants to see how much you've grown since you started." },
          rival: { entrenador: "azul", nombre: { es: "Blue", en: "Blue" }, habilidad: 3, personalidad: "balanceado", mapa: "jardin", musica: "rival",
            equipo: [
              ["raticate", 29, ["quick-attack", "hyper-fang", "crunch", "dig"], "hustle"],
              ["abra", 28, ["teleport", "confusion", "psyshock", "light-screen"], "magic-guard"],
              ["pidgeotto", 30, ["gust", "wing-attack", "quick-attack", "air-slash"], "big-pecks"],
            ] },
        },
        {
          id: "oponentes-guarida",
          titulo: { es: "La guarida secreta", en: "The secret hideout" },
          descripcion: { es: "Descubriste la guarida de una banda de ladrones de Pokémon. Su jefe te espera adentro.", en: "You found the hideout of a gang of Pokémon thieves. Their boss is waiting inside." },
          rival: { entrenador: "giovanni", nombre: { es: "Giovanni", en: "Giovanni" }, habilidad: 3, personalidad: "defensivo", mapa: "penumbra", musica: "misterioso",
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
      titulo: { es: "Pokémon bloquean el paso", en: "Pokémon block the way" },
      descripcion: {
        es: "Dos Pokémon poderosos cortan el camino. Hay que vencerlos para seguir.",
        en: "Two powerful Pokémon block the road. You have to beat them to move on.",
      },
      misiones: [
        {
          id: "bloqueo-fantasma",
          titulo: { es: "El fantasma de la torre", en: "The tower ghost" },
          descripcion: { es: "Una presencia espectral asusta a todos los que se acercan.", en: "A ghostly presence scares everyone who comes close." },
          rival: { pokemon: true, nombre: { es: "Marowak de Alola", en: "Alolan Marowak" }, habilidad: 4, personalidad: "agresivo", mapa: "velas",
            equipo: [["marowak-alola", 40, ["bone-club", "bonemerang", "shadow-bone", "will-o-wisp"], "cursed-body", 118, 1]] },
        },
        {
          id: "bloqueo-gigante",
          titulo: { es: "El gigante del camino", en: "The giant on the road" },
          descripcion: { es: "Un Pokémon enorme duerme en medio del camino y no se mueve.", en: "A huge Pokémon sleeps in the middle of the road and won't move." },
          rival: { pokemon: true, nombre: { es: "Snorlax", en: "Snorlax" }, habilidad: 4, personalidad: "defensivo", mapa: "bosque",
            equipo: [["snorlax", 40, ["body-slam", "earthquake", "hyper-beam", "rest"], "thick-fat", 134, 1]] },
        },
      ],
    },
    {
      id: "camino", medallas: 5,
      titulo: { es: "Despeja el camino", en: "Clear the way" },
      descripcion: {
        es: "El camino está tomado. Solo pasa quien venza a los que lo bloquean.",
        en: "The way is taken. Only those who beat the ones blocking it get through.",
      },
      misiones: [
        {
          id: "camino-rival",
          titulo: { es: "La revancha", en: "The rematch" },
          descripcion: { es: "Tu rival volvió más fuerte y esta vez no piensa perder.", en: "Your rival is back, stronger, and won't lose this time." },
          rival: { entrenador: "azul", nombre: { es: "Blue", en: "Blue" }, habilidad: 4, personalidad: "agresivo", mapa: "geiseres", musica: "rival",
            equipo: [
              ["sandslash", 39, ["dig", "earthquake", "bulldoze", "slash"], "sand-rush"],
              ["kadabra", 41, ["psychic", "psyshock", "teleport", "reflect"], "inner-focus"],
              ["gyarados", 41, ["waterfall", "bite", "dragon-pulse", "crunch"], "intimidate"],
              ["pidgeot", 40, ["fly", "air-slash", "wing-attack", "u-turn"], "keen-eye"],
            ] },
        },
        {
          id: "camino-jefe",
          titulo: { es: "El jefe de la banda", en: "The gang boss" },
          descripcion: { es: "La banda tomó una empresa entera. Su jefe no piensa entregarla sin combatir.", en: "The gang took over a whole company. Their boss won't give it up without a fight." },
          rival: { entrenador: "giovanni", nombre: { es: "Giovanni", en: "Giovanni" }, habilidad: 4, personalidad: "defensivo", mapa: "faro", musica: "misterioso",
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
      titulo: { es: "El entrenamiento más difícil", en: "The toughest training" },
      descripcion: {
        es: "Dos combates que ponen a prueba todo lo que aprendiste.",
        en: "Two battles that test everything you've learned.",
      },
      misiones: [
        {
          id: "entrenamiento-dojo",
          titulo: { es: "El honor del Dojo", en: "The Dojo's honor" },
          descripcion: { es: "El maestro de lucha no deja seguir a nadie sin medirse con él.", en: "The fighting master won't let anyone pass without facing him." },
          rival: { entrenador: "karateka", nombre: { es: "Maestro Karate", en: "Karate Master" }, habilidad: 5, personalidad: "agresivo", mapa: "salas",
            equipo: [
              ["hitmonlee", 46, ["high-jump-kick", "close-combat", "brick-break", "bulk-up"], "reckless"],
              ["hitmonchan", 46, ["mach-punch", "fire-punch", "ice-punch", "thunder-punch"], "iron-fist"],
              ["primeape", 44, ["thrash", "close-combat", "brick-break", "bulk-up"], "defiant"],
              ["hitmontop", 44, ["rolling-kick", "triple-kick", "rapid-spin", "close-combat"], "steadfast"],
              ["machamp", 45, ["karate-chop", "close-combat", "superpower", "mach-punch"], "guts"],
            ] },
        },
        {
          id: "entrenamiento-emboscada",
          titulo: { es: "Una emboscada del Equipo Rocket", en: "A Team Rocket ambush" },
          descripcion: { es: "Te cortan el paso de golpe. No hay forma de esquivarlos.", en: "They suddenly block your way. There's no getting around them." },
          rival: { entrenador: "jessie", nombre: { es: "Jessie y James", en: "Jessie & James" }, habilidad: 5, personalidad: "agresivo", mapa: "emboscada",
            equipo: [
              ["meowth", 44, ["thief", "play-rough", "body-slam", "iron-tail"], "pickup"],
              ["lickitung", 45, ["body-slam", "thrash", "power-whip", "lick"], "oblivious"],
              ["arbok", 46, ["sludge-bomb", "poison-jab", "crunch", "toxic"], "intimidate"],
            ],
            extra: [{ entrenador: "james", habilidad: 5, personalidad: "balanceado", equipo: [
              ["victreebel", 45, ["leaf-blade", "sludge-bomb", "power-whip", "sleep-powder"], "gluttony"],
              ["weezing", 46, ["sludge-bomb", "flamethrower", "toxic", "haze"], "neutralizing-gas"],
            ] }] },
        },
      ],
    },
    {
      id: "misteriosos", medallas: 7,
      titulo: { es: "Pokémon misteriosos", en: "Mysterious Pokémon" },
      descripcion: {
        es: "Pokémon extraños aparecen en el camino y no dejan pasar a nadie.",
        en: "Strange Pokémon appear on the road and won't let anyone through.",
      },
      misiones: [
        {
          id: "misteriosos-faro",
          titulo: { es: "La luz del faro", en: "The lighthouse light" },
          descripcion: { es: "Un Dragonite enorme ronda la costa y espanta a todo el que se acerca.", en: "A huge Dragonite roams the coast and scares off anyone who comes close." },
          rival: { pokemon: true, nombre: { es: "Dragonite", en: "Dragonite" }, habilidad: 5, personalidad: "agresivo", mapa: "derrumbe",
            equipo: [["dragonite", 55, ["dragon-pulse", "outrage", "fly", "rest"], "inner-focus", 133, 8]] },
        },
        {
          id: "misteriosos-copias",
          titulo: { es: "Copias extrañas aparecen", en: "Strange copies appear" },
          descripcion: { es: "Pokémon que toman la forma de los tuyos te rodean y no te dejan ir.", en: "Pokémon that take the shape of yours surround you and won't let you leave." },
          rival: { pokemon: true, nombre: { es: "Ditto", en: "Ditto" }, habilidad: 5, personalidad: "balanceado", mapa: "mina",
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
