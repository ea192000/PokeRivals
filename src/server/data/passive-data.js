// Passives: which ones exist (their names and texts are in src/languages, section "passives"),
// especies: dex -> slot (1 common, 2 second common, 3 hidden) -> passive id.
// Marks the Pokédex reads for ADDITIONAL DETAILS: bayas (eat Berries), roba (take the rival's item), apuros
// (stronger moves of its type when in a pinch), refleja (copies the rival or an ally: its form, ability or moves),
// entorno (sets the weather or the terrain, gets faster with them or takes advantage of the snow, the rain or the sun), absorbe
// (some attacks heal or power it up instead of hurting it), vista (longer reach or wider area for its moves), intimida
// (Intimidate), cara (No Guard), insomnio (never falls asleep), encanto (Cute Charm), suerte (Illuminate: doubles the prize), alejado (Aftermath, Innards Out), arrepentir (punishes a contact hit: Static, Flame Body, Poison Point,
// Effect Spore, Cursed Body, Tangling Hair), golpes (its own close hits: Poison Touch, Tough Claws, Iron Fist,
// Sharpness), ineludible (its moves ignore the rival's ability or barriers: Mold Breaker, Mycelium Might,
// Infiltrator), resiste (no crits or less damage: Shell Armor, Battle Armor, Sturdy, Multiscale, Thick Fat,
// Marvel Scale, Filter, Solid Rock, Fur Coat, Magic Guard), aclimata (Cloud Nine: clears the weather and the
// terrain), fantasmas (Scrappy: its Normal and Fighting moves hit Ghost types), enojo (Anger Point, Defiant: a crit
// or a drop raises its Attack), agallas (Guts: stronger with a status), piel (Aerilate, Pixilate, Galvanize: its
// Normal moves change type), sinEstados (Shield Dust, Wonder Skin: blocks statuses; Shed Skin: cures
// them), punteria (Sniper: every damaging hit can crit;
// Serene Grace: triple chance of the extra effects), hogar (Run Away: it can always go
// back to its Poké Ball; Regenerator: going back heals it, so it says the Poké Ball is its second home, whatever its height), esquiva (its dodge comes back sooner:
// Tangled Feet, Sand Veil, Snow Cloak; it says it can dodge anything unless it is very slow), clima (the weather or
// terrain it sets on entering, as battle-passives.js CLIMA_AL_ENTRAR: a form whose other form sets another one says
// it has adapted to the weather of its region), atrapa (does not let its rivals switch out: Arena Trap, Magnet Pull,
// Shadow Tag).
window.__PR_PASIVAS_DATOS = {
 "pasivas": {
  "adaptability": {},
  "aerilate": { "piel": 1 },
  "aftermath": { "alejado": 1 },
  "analytic": {},
  "anger-point": { "enojo": 1 },
  "anticipation": { "refleja": 1 },
  "arena-trap": { "atrapa": 1 },
  "battle-armor": { "resiste": 1 },
  "berserk": {},
  "big-pecks": {},
  "blaze": { "apuros": 1 },
  "chlorophyll": { "entorno": 1 },
  "clear-body": {},
  "cloud-nine": { "aclimata": 1 },
  "competitive": {},
  "compound-eyes": { "vista": 1 },
  "cud-chew": { "bayas": 1 },
  "curious-medicine": {},
  "cursed-body": { "arrepentir": 1 },
  "cute-charm": { "encanto": 1 },
  "damp": {},
  "defiant": { "enojo": 1 },
  "download": { "refleja": 1 },
  "drizzle": { "entorno": 1, "clima": "lluvia" },
  "drought": { "entorno": 1, "clima": "sol" },
  "dry-skin": { "absorbe": 1 },
  "early-bird": {},
  "effect-spore": { "arrepentir": 1 },
  "electric-surge": { "entorno": 1, "clima": "electrico" },
  "error": {},
  "filter": { "resiste": 1 },
  "flame-body": { "arrepentir": 1 },
  "flash-fire": { "absorbe": 1 },
  "forewarn": { "refleja": 1 },
  "friend-guard": {},
  "frisk": { "roba": 1 },
  "fur-coat": { "resiste": 1 },
  "galvanize": { "piel": 1 },
  "gluttony": { "bayas": 1 },
  "guts": { "agallas": 1 },
  "harvest": { "bayas": 1 },
  "healer": {},
  "huge-power": {},
  "hustle": {},
  "hydration": { "entorno": 1 },
  "hyper-cutter": {},
  "ice-body": { "entorno": 1 },
  "illuminate": { "suerte": 1 },
  "immunity": {},
  "imposter": { "refleja": 1 },
  "infiltrator": { "ineludible": 1 },
  "innards-out": { "alejado": 1 },
  "inner-focus": {},
  "insomnia": { "insomnio": 1 },
  "intimidate": { "intimida": 1 },
  "iron-fist": { "golpes": 1 },
  "justified": {},
  "keen-eye": { "vista": 1 },
  "leaf-guard": {},
  "levitate": {},
  "light-metal": {},
  "lightning-rod": { "absorbe": 1 },
  "limber": {},
  "liquid-ooze": {},
  "magic-bounce": {},
  "magic-guard": { "resiste": 1 },
  "magnet-pull": { "atrapa": 1 },
  "marvel-scale": { "resiste": 1 },
  "mega-launcher": {},
  "misty-surge": { "entorno": 1, "clima": "niebla" },
  "mold-breaker": { "ineludible": 1 },
  "motor-drive": { "absorbe": 1 },
  "moxie": {},
  "multiscale": { "resiste": 1 },
  "mycelium-might": { "ineludible": 1 },
  "natural-cure": {},
  "neutralizing-gas": {},
  "no-guard": { "cara": 1 },
  "oblivious": {},
  "overcoat": {},
  "overgrow": { "apuros": 1 },
  "own-tempo": {},
  "parental-bond": {},
  "pastel-veil": {},
  "pickup": { "roba": 1 },
  "pixilate": { "piel": 1 },
  "poison-point": { "arrepentir": 1 },
  "poison-touch": { "golpes": 1 },
  "power-of-alchemy": { "refleja": 1 },
  "pressure": {},
  "protosynthesis": {},
  "quark-drive": {},
  "quick-draw": {},
  "quick-feet": {},
  "rain-dish": { "entorno": 1 },
  "rattled": {},
  "reckless": {},
  "regenerator": { "hogar": 1 },
  "rivalry": {},
  "rock-head": {},
  "run-away": { "hogar": 1 },
  "sand-force": {},
  "sand-rush": { "entorno": 1 },
  "sand-veil": { "esquiva": 1 },
  "scrappy": { "fantasmas": 1 },
  "screen-cleaner": {},
  "serene-grace": { "punteria": 1 },
  "shadow-tag": { "atrapa": 1 },
  "sharpness": { "golpes": 1 },
  "shed-skin": { "sinEstados": 1 },
  "sheer-force": {},
  "shell-armor": { "resiste": 1 },
  "shield-dust": { "sinEstados": 1 },
  "skill-link": {},
  "slush-rush": { "entorno": 1 },
  "sniper": { "punteria": 1 },
  "snow-cloak": { "entorno": 1, "esquiva": 1 },
  "snow-warning": { "entorno": 1, "clima": "nieve" },
  "solar-power": { "entorno": 1 },
  "solid-rock": { "resiste": 1 },
  "soundproof": {},
  "static": { "arrepentir": 1 },
  "steadfast": {},
  "steely-spirit": {},
  "stench": {},
  "sticky-hold": {},
  "sturdy": { "resiste": 1 },
  "surge-surfer": { "entorno": 1 },
  "swarm": { "apuros": 1 },
  "swift-swim": { "entorno": 1 },
  "synchronize": {},
  "tangled-feet": { "esquiva": 1 },
  "tangling-hair": { "arrepentir": 1 },
  "technician": {},
  "thick-fat": { "resiste": 1 },
  "tinted-lens": {},
  "torrent": { "apuros": 1 },
  "tough-claws": { "golpes": 1 },
  "trace": { "refleja": 1 },
  "unaware": {},
  "unburden": {},
  "unnerve": {},
  "vital-spirit": { "insomnio": 1 },
  "volt-absorb": { "absorbe": 1 },
  "water-absorb": { "absorbe": 1 },
  "water-veil": {},
  "weak-armor": {},
  "wonder-skin": { "sinEstados": 1 }
 },
 "especies": {
  "1": {
   "1": "overgrow",
   "3": "chlorophyll"
  },
  "2": {
   "1": "overgrow",
   "3": "chlorophyll"
  },
  "3": {
   "1": "overgrow",
   "3": "chlorophyll"
  },
  "4": {
   "1": "blaze",
   "3": "solar-power"
  },
  "5": {
   "1": "blaze",
   "3": "solar-power"
  },
  "6": {
   "1": "blaze",
   "3": "solar-power"
  },
  "7": {
   "1": "torrent",
   "3": "rain-dish"
  },
  "8": {
   "1": "torrent",
   "3": "rain-dish"
  },
  "9": {
   "1": "torrent",
   "3": "rain-dish"
  },
  "10": {
   "1": "shield-dust",
   "3": "run-away"
  },
  "11": {
   "1": "shed-skin"
  },
  "12": {
   "1": "compound-eyes",
   "3": "tinted-lens"
  },
  "13": {
   "1": "shield-dust",
   "3": "run-away"
  },
  "14": {
   "1": "shed-skin"
  },
  "15": {
   "1": "swarm",
   "3": "sniper"
  },
  "16": {
   "1": "keen-eye",
   "2": "tangled-feet",
   "3": "big-pecks"
  },
  "17": {
   "1": "keen-eye",
   "2": "tangled-feet",
   "3": "big-pecks"
  },
  "18": {
   "1": "keen-eye",
   "2": "tangled-feet",
   "3": "big-pecks"
  },
  "19": {
   "1": "run-away",
   "2": "guts",
   "3": "hustle"
  },
  "20": {
   "1": "run-away",
   "2": "guts",
   "3": "hustle"
  },
  "21": {
   "1": "keen-eye",
   "3": "sniper"
  },
  "22": {
   "1": "keen-eye",
   "3": "sniper"
  },
  "23": {
   "1": "intimidate",
   "2": "shed-skin",
   "3": "unnerve"
  },
  "24": {
   "1": "intimidate",
   "2": "shed-skin",
   "3": "unnerve"
  },
  "25": {
   "1": "static",
   "3": "lightning-rod"
  },
  "26": {
   "1": "static",
   "3": "lightning-rod"
  },
  "27": {
   "1": "sand-veil",
   "3": "sand-rush"
  },
  "28": {
   "1": "sand-veil",
   "3": "sand-rush"
  },
  "29": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "hustle"
  },
  "30": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "hustle"
  },
  "31": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "sheer-force"
  },
  "32": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "hustle"
  },
  "33": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "hustle"
  },
  "34": {
   "1": "poison-point",
   "2": "rivalry",
   "3": "sheer-force"
  },
  "35": {
   "1": "cute-charm",
   "2": "magic-guard",
   "3": "friend-guard"
  },
  "36": {
   "1": "cute-charm",
   "2": "magic-guard",
   "3": "unaware"
  },
  "37": {
   "1": "flash-fire",
   "3": "drought"
  },
  "38": {
   "1": "flash-fire",
   "3": "drought"
  },
  "39": {
   "1": "cute-charm",
   "2": "competitive",
   "3": "friend-guard"
  },
  "40": {
   "1": "cute-charm",
   "2": "competitive",
   "3": "frisk"
  },
  "41": {
   "1": "inner-focus",
   "3": "infiltrator"
  },
  "42": {
   "1": "inner-focus",
   "3": "infiltrator"
  },
  "43": {
   "1": "chlorophyll",
   "3": "run-away"
  },
  "44": {
   "1": "chlorophyll",
   "3": "stench"
  },
  "45": {
   "1": "chlorophyll",
   "3": "effect-spore"
  },
  "46": {
   "1": "effect-spore",
   "2": "dry-skin",
   "3": "damp"
  },
  "47": {
   "1": "effect-spore",
   "2": "dry-skin",
   "3": "damp"
  },
  "48": {
   "1": "compound-eyes",
   "2": "tinted-lens",
   "3": "run-away"
  },
  "49": {
   "1": "shield-dust",
   "2": "tinted-lens",
   "3": "wonder-skin"
  },
  "50": {
   "1": "sand-veil",
   "2": "arena-trap",
   "3": "sand-force"
  },
  "51": {
   "1": "sand-veil",
   "2": "arena-trap",
   "3": "sand-force"
  },
  "52": {
   "1": "pickup",
   "2": "technician",
   "3": "unnerve"
  },
  "53": {
   "1": "limber",
   "2": "technician",
   "3": "unnerve"
  },
  "54": {
   "1": "damp",
   "2": "cloud-nine",
   "3": "swift-swim"
  },
  "55": {
   "1": "damp",
   "2": "cloud-nine",
   "3": "swift-swim"
  },
  "56": {
   "1": "vital-spirit",
   "2": "anger-point",
   "3": "defiant"
  },
  "57": {
   "1": "vital-spirit",
   "2": "anger-point",
   "3": "defiant"
  },
  "58": {
   "1": "intimidate",
   "2": "flash-fire",
   "3": "justified"
  },
  "59": {
   "1": "intimidate",
   "2": "flash-fire",
   "3": "justified"
  },
  "60": {
   "1": "water-absorb",
   "2": "damp",
   "3": "swift-swim"
  },
  "61": {
   "1": "water-absorb",
   "2": "damp",
   "3": "swift-swim"
  },
  "62": {
   "1": "water-absorb",
   "2": "damp",
   "3": "swift-swim"
  },
  "63": {
   "1": "synchronize",
   "2": "inner-focus",
   "3": "magic-guard"
  },
  "64": {
   "1": "synchronize",
   "2": "inner-focus",
   "3": "magic-guard"
  },
  "65": {
   "1": "synchronize",
   "2": "inner-focus",
   "3": "magic-guard"
  },
  "66": {
   "1": "guts",
   "2": "no-guard",
   "3": "steadfast"
  },
  "67": {
   "1": "guts",
   "2": "no-guard",
   "3": "steadfast"
  },
  "68": {
   "1": "guts",
   "2": "no-guard",
   "3": "steadfast"
  },
  "69": {
   "1": "chlorophyll",
   "3": "gluttony"
  },
  "70": {
   "1": "chlorophyll",
   "3": "gluttony"
  },
  "71": {
   "1": "chlorophyll",
   "3": "gluttony"
  },
  "72": {
   "1": "clear-body",
   "2": "liquid-ooze",
   "3": "rain-dish"
  },
  "73": {
   "1": "clear-body",
   "2": "liquid-ooze",
   "3": "rain-dish"
  },
  "74": {
   "1": "rock-head",
   "2": "sturdy",
   "3": "sand-veil"
  },
  "75": {
   "1": "rock-head",
   "2": "sturdy",
   "3": "sand-veil"
  },
  "76": {
   "1": "rock-head",
   "2": "sturdy",
   "3": "sand-veil"
  },
  "77": {
   "1": "run-away",
   "2": "flash-fire",
   "3": "flame-body"
  },
  "78": {
   "1": "run-away",
   "2": "flash-fire",
   "3": "flame-body"
  },
  "79": {
   "1": "oblivious",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "80": {
   "1": "oblivious",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "81": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "analytic"
  },
  "82": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "analytic"
  },
  "83": {
   "1": "keen-eye",
   "2": "inner-focus",
   "3": "defiant"
  },
  "84": {
   "1": "run-away",
   "2": "early-bird",
   "3": "tangled-feet"
  },
  "85": {
   "1": "run-away",
   "2": "early-bird",
   "3": "tangled-feet"
  },
  "86": {
   "1": "thick-fat",
   "2": "hydration",
   "3": "ice-body"
  },
  "87": {
   "1": "thick-fat",
   "2": "hydration",
   "3": "ice-body"
  },
  "88": {
   "1": "stench",
   "2": "sticky-hold",
   "3": "poison-touch"
  },
  "89": {
   "1": "stench",
   "2": "sticky-hold",
   "3": "poison-touch"
  },
  "90": {
   "1": "shell-armor",
   "2": "skill-link",
   "3": "overcoat"
  },
  "91": {
   "1": "shell-armor",
   "2": "skill-link",
   "3": "overcoat"
  },
  "92": {
   "1": "levitate"
  },
  "93": {
   "1": "levitate"
  },
  "94": {
   "1": "cursed-body"
  },
  "95": {
   "1": "rock-head",
   "2": "sturdy",
   "3": "weak-armor"
  },
  "96": {
   "1": "insomnia",
   "2": "forewarn",
   "3": "inner-focus"
  },
  "97": {
   "1": "insomnia",
   "2": "forewarn",
   "3": "inner-focus"
  },
  "98": {
   "1": "hyper-cutter",
   "2": "shell-armor",
   "3": "sheer-force"
  },
  "99": {
   "1": "hyper-cutter",
   "2": "shell-armor",
   "3": "sheer-force"
  },
  "100": {
   "1": "soundproof",
   "2": "static",
   "3": "aftermath"
  },
  "101": {
   "1": "soundproof",
   "2": "static",
   "3": "aftermath"
  },
  "102": {
   "1": "chlorophyll",
   "3": "harvest"
  },
  "103": {
   "1": "chlorophyll",
   "3": "harvest"
  },
  "104": {
   "1": "rock-head",
   "2": "lightning-rod",
   "3": "battle-armor"
  },
  "105": {
   "1": "rock-head",
   "2": "lightning-rod",
   "3": "battle-armor"
  },
  "106": {
   "1": "limber",
   "2": "reckless",
   "3": "unburden"
  },
  "107": {
   "1": "keen-eye",
   "2": "iron-fist",
   "3": "inner-focus"
  },
  "108": {
   "1": "own-tempo",
   "2": "oblivious",
   "3": "cloud-nine"
  },
  "109": {
   "1": "levitate",
   "2": "neutralizing-gas",
   "3": "stench"
  },
  "110": {
   "1": "levitate",
   "2": "neutralizing-gas",
   "3": "stench"
  },
  "111": {
   "1": "lightning-rod",
   "2": "rock-head",
   "3": "reckless"
  },
  "112": {
   "1": "lightning-rod",
   "2": "rock-head",
   "3": "reckless"
  },
  "113": {
   "1": "natural-cure",
   "2": "serene-grace",
   "3": "healer"
  },
  "114": {
   "1": "chlorophyll",
   "2": "leaf-guard",
   "3": "regenerator"
  },
  "115": {
   "1": "early-bird",
   "2": "scrappy",
   "3": "inner-focus"
  },
  "116": {
   "1": "swift-swim",
   "2": "sniper",
   "3": "damp"
  },
  "117": {
   "1": "poison-point",
   "2": "sniper",
   "3": "damp"
  },
  "118": {
   "1": "swift-swim",
   "2": "water-veil",
   "3": "lightning-rod"
  },
  "119": {
   "1": "swift-swim",
   "2": "water-veil",
   "3": "lightning-rod"
  },
  "120": {
   "1": "illuminate",
   "2": "natural-cure",
   "3": "analytic"
  },
  "121": {
   "1": "illuminate",
   "2": "natural-cure",
   "3": "analytic"
  },
  "122": {
   "1": "soundproof",
   "2": "filter",
   "3": "technician"
  },
  "123": {
   "1": "swarm",
   "2": "technician",
   "3": "steadfast"
  },
  "124": {
   "1": "oblivious",
   "2": "forewarn",
   "3": "dry-skin"
  },
  "125": {
   "1": "static",
   "3": "vital-spirit"
  },
  "126": {
   "1": "flame-body",
   "3": "vital-spirit"
  },
  "127": {
   "1": "hyper-cutter",
   "2": "mold-breaker",
   "3": "moxie"
  },
  "128": {
   "1": "intimidate",
   "2": "anger-point",
   "3": "sheer-force"
  },
  "129": {
   "1": "swift-swim",
   "3": "rattled"
  },
  "130": {
   "1": "intimidate",
   "3": "moxie"
  },
  "131": {
   "1": "water-absorb",
   "2": "shell-armor",
   "3": "hydration"
  },
  "132": {
   "1": "limber",
   "3": "imposter"
  },
  "133": {
   "1": "run-away",
   "2": "adaptability",
   "3": "anticipation"
  },
  "134": {
   "1": "water-absorb",
   "3": "hydration"
  },
  "135": {
   "1": "volt-absorb",
   "3": "quick-feet"
  },
  "136": {
   "1": "flash-fire",
   "3": "guts"
  },
  "137": {
   "1": "trace",
   "2": "download",
   "3": "analytic"
  },
  "138": {
   "1": "swift-swim",
   "2": "shell-armor",
   "3": "weak-armor"
  },
  "139": {
   "1": "swift-swim",
   "2": "shell-armor",
   "3": "weak-armor"
  },
  "140": {
   "1": "swift-swim",
   "2": "battle-armor",
   "3": "weak-armor"
  },
  "141": {
   "1": "swift-swim",
   "2": "battle-armor",
   "3": "weak-armor"
  },
  "142": {
   "1": "rock-head",
   "2": "pressure",
   "3": "unnerve"
  },
  "143": {
   "1": "immunity",
   "2": "thick-fat",
   "3": "gluttony"
  },
  "144": {
   "1": "pressure",
   "3": "snow-cloak"
  },
  "145": {
   "1": "pressure",
   "3": "static"
  },
  "146": {
   "1": "pressure",
   "3": "flame-body"
  },
  "147": {
   "1": "shed-skin",
   "3": "marvel-scale"
  },
  "148": {
   "1": "shed-skin",
   "3": "marvel-scale"
  },
  "149": {
   "1": "inner-focus",
   "3": "multiscale"
  },
  "150": {
   "1": "pressure",
   "3": "unnerve"
  },
  "151": {
   "1": "synchronize"
  },
  "169": {
   "1": "inner-focus",
   "3": "infiltrator"
  },
  "172": {
   "1": "static",
   "3": "lightning-rod"
  },
  "173": {
   "1": "cute-charm",
   "2": "magic-guard",
   "3": "friend-guard"
  },
  "174": {
   "1": "cute-charm",
   "2": "competitive",
   "3": "friend-guard"
  },
  "182": {
   "1": "chlorophyll",
   "3": "healer"
  },
  "186": {
   "1": "water-absorb",
   "2": "damp",
   "3": "drizzle"
  },
  "196": {
   "1": "synchronize",
   "3": "magic-bounce"
  },
  "197": {
   "1": "synchronize",
   "3": "inner-focus"
  },
  "199": {
   "1": "oblivious",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "208": {
   "1": "rock-head",
   "2": "sturdy",
   "3": "sheer-force"
  },
  "212": {
   "1": "swarm",
   "2": "technician",
   "3": "light-metal"
  },
  "230": {
   "1": "swift-swim",
   "2": "sniper",
   "3": "damp"
  },
  "233": {
   "1": "trace",
   "2": "download",
   "3": "analytic"
  },
  "236": {
   "1": "guts",
   "2": "steadfast",
   "3": "vital-spirit"
  },
  "237": {
   "1": "intimidate",
   "2": "technician",
   "3": "steadfast"
  },
  "238": {
   "1": "oblivious",
   "2": "forewarn",
   "3": "hydration"
  },
  "239": {
   "1": "static",
   "3": "vital-spirit"
  },
  "240": {
   "1": "flame-body",
   "3": "vital-spirit"
  },
  "242": {
   "1": "natural-cure",
   "2": "serene-grace",
   "3": "healer"
  },
  "439": {
   "1": "soundproof",
   "2": "filter",
   "3": "technician"
  },
  "440": {
   "1": "natural-cure",
   "2": "serene-grace",
   "3": "friend-guard"
  },
  "446": {
   "1": "pickup",
   "2": "thick-fat",
   "3": "gluttony"
  },
  "462": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "analytic"
  },
  "463": {
   "1": "own-tempo",
   "2": "oblivious",
   "3": "cloud-nine"
  },
  "464": {
   "1": "lightning-rod",
   "2": "solid-rock",
   "3": "reckless"
  },
  "465": {
   "1": "chlorophyll",
   "2": "leaf-guard",
   "3": "regenerator"
  },
  "466": {
   "1": "motor-drive",
   "3": "vital-spirit"
  },
  "467": {
   "1": "flame-body",
   "3": "vital-spirit"
  },
  "470": {
   "1": "leaf-guard",
   "3": "chlorophyll"
  },
  "471": {
   "1": "snow-cloak",
   "3": "ice-body"
  },
  "474": {
   "1": "adaptability",
   "2": "download",
   "3": "analytic"
  },
  "700": {
   "1": "cute-charm",
   "3": "pixilate"
  },
  "863": {
   "1": "battle-armor",
   "2": "tough-claws",
   "3": "steely-spirit"
  },
  "865": {
   "1": "steadfast",
   "3": "scrappy"
  },
  "866": {
   "1": "tangled-feet",
   "2": "screen-cleaner",
   "3": "ice-body"
  },
  "900": {
   "1": "swarm",
   "2": "sheer-force",
   "3": "sharpness"
  },
  "979": {
   "1": "vital-spirit",
   "2": "inner-focus",
   "3": "defiant"
  },
  "1019": {
   "1": "gluttony",
   "2": "hustle",
   "3": "thick-fat"
  },
  "1020": {
   "1": "gluttony",
   "2": "hustle",
   "3": "thick-fat"
  },
  "1026": {
   "1": "surge-surfer"
  },
  "1027": {
   "1": "snow-cloak",
   "3": "slush-rush"
  },
  "1028": {
   "1": "snow-cloak",
   "3": "slush-rush"
  },
  "1037": {
   "1": "snow-cloak",
   "3": "snow-warning"
  },
  "1038": {
   "1": "snow-cloak",
   "3": "snow-warning"
  },
  "1050": {
   "1": "sand-veil",
   "2": "tangling-hair",
   "3": "sand-force"
  },
  "1051": {
   "1": "sand-veil",
   "2": "tangling-hair",
   "3": "sand-force"
  },
  "1052": {
   "1": "pickup",
   "2": "technician",
   "3": "rattled"
  },
  "1053": {
   "1": "fur-coat",
   "2": "technician",
   "3": "rattled"
  },
  "1074": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "galvanize"
  },
  "1075": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "galvanize"
  },
  "1076": {
   "1": "magnet-pull",
   "2": "sturdy",
   "3": "galvanize"
  },
  "1088": {
   "1": "poison-touch",
   "2": "gluttony",
   "3": "power-of-alchemy"
  },
  "1089": {
   "1": "poison-touch",
   "2": "gluttony",
   "3": "power-of-alchemy"
  },
  "1103": {
   "1": "frisk",
   "3": "harvest"
  },
  "1105": {
   "1": "cursed-body",
   "2": "lightning-rod",
   "3": "rock-head"
  },
  "2052": {
   "1": "pickup",
   "2": "tough-claws",
   "3": "unnerve"
  },
  "2077": {
   "1": "run-away",
   "2": "pastel-veil",
   "3": "anticipation"
  },
  "2078": {
   "1": "run-away",
   "2": "pastel-veil",
   "3": "anticipation"
  },
  "2079": {
   "1": "gluttony",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "2080": {
   "1": "quick-draw",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "2083": {
   "1": "steadfast",
   "3": "scrappy"
  },
  "2110": {
   "1": "levitate",
   "2": "neutralizing-gas",
   "3": "misty-surge"
  },
  "2122": {
   "1": "vital-spirit",
   "2": "screen-cleaner",
   "3": "ice-body"
  },
  "2144": {
   "1": "competitive"
  },
  "2145": {
   "1": "defiant"
  },
  "2146": {
   "1": "berserk"
  },
  "2199": {
   "1": "curious-medicine",
   "2": "own-tempo",
   "3": "regenerator"
  },
  "3058": {
   "1": "intimidate",
   "2": "flash-fire",
   "3": "rock-head"
  },
  "3059": {
   "1": "intimidate",
   "2": "flash-fire",
   "3": "rock-head"
  },
  "3100": {
   "1": "soundproof",
   "2": "static",
   "3": "aftermath"
  },
  "3101": {
   "1": "soundproof",
   "2": "static",
   "3": "aftermath"
  },
  "4128": {
   "1": "intimidate",
   "2": "anger-point",
   "3": "cud-chew"
  },
  "960": {
   "1": "tangling-hair",
   "2": "rattled",
   "3": "sand-veil"
  },
  "961": {
   "1": "tangling-hair",
   "2": "rattled",
   "3": "sand-veil"
  },
  "948": {
   "1": "mycelium-might"
  },
  "949": {
   "1": "mycelium-might"
  },
  "985": {
   "1": "protosynthesis",
   "2": "quark-drive"
  },
  "989": {
   "1": "quark-drive",
   "2": "protosynthesis"
  },
  "5128": {
   "1": "intimidate",
   "2": "anger-point",
   "3": "cud-chew"
  },
  "6128": {
   "1": "intimidate",
   "2": "anger-point",
   "3": "cud-chew"
  }
 },
 "megas": {
  "7003": "thick-fat",
  "7006": "tough-claws",
  "7009": "mega-launcher",
  "7015": "adaptability",
  "7018": "no-guard",
  "7026": "electric-surge",
  "7036": "magic-bounce",
  "7065": "trace",
  "7071": "innards-out",
  "7080": "shell-armor",
  "7094": "shadow-tag",
  "7115": "parental-bond",
  "7121": "huge-power",
  "7127": "aerilate",
  "7130": "mold-breaker",
  "7142": "tough-claws",
  "7149": "multiscale",
  "7150": "steadfast",
  "7208": "sand-force",
  "7212": "technician",
  "8006": "drought",
  "8026": "no-guard",
  "8150": "insomnia"
 }
};
