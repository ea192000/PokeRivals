# PokeRivals (local version)

PokeRivals is a fan-made Pokémon game with real-time battles in arenas. This
repository is a local, offline version of it: it runs entirely on your own
computer, with no server, no accounts and no internet connection needed to play
alone. You can play it in a browser or as a program for Windows, Linux or
Android, alone, with a friend on the same computer, against other players on the
same network, or online with friends.

The original game was played online at [pokerivals.xyz](https://pokerivals.xyz/).
At the time of writing its server is offline and may not come back, which is one
more reason this local version exists. This project is not affiliated with it;
see [Credits](#credits).

### Why this version exists

The creator of the online game shut it down. As I see it, it was run to make
money rather than out of care for the game itself. I liked the game, so I am
keeping it alive here and will keep developing it, for free, for anyone who
enjoys it as much as I do.

The name may change at some point, since "PokeRivals" is also the name of an
unrelated Minecraft mod. For now it stays.

## What this project is

The original PokeRivals is a browser game that needs its own server, accounts
and an internet connection. This project takes a copy of that game and turns it
into a version that works without any of that:

- **No server.** The logic the official server used to run is reimplemented in
  JavaScript and runs inside the game (`src/server/logic/local-server.js`). Each
  profile has its own progress, saved on your computer: in the browser's local
  storage, or in the `save` folder next to the program (on Android, inside the app).
- **Two ways to run it.** In a browser, through a small local file server
  (`serve.bat`), or as a program for Windows, Linux or Android built with Tauri;
  the game itself goes apart, in `data.pkr`, the same for all three.
- **More features.** On top of the original battles and content, this version
  adds local multiplayer, network and online battles, friends, missions and achievements,
  replays, and other systems described below.

The goal was to keep everything that made the original fun to play, make it
work offline, and turn it into a complete game that can be played alone or with
friends.

### How it differs from the original

| | Original ([pokerivals.xyz](https://pokerivals.xyz/)) | This version |
|---|---|---|
| Where it runs | Online, on the author's server | On your computer, offline |
| Accounts and saves | Online accounts | Local profiles, saved on your computer |
| Playing with others | Online | Local multiplayer on one computer, network battles over a local network, and online battles and chat with friends |
| Content | The original game's content | Adds more arenas, moves, passives, items, Mega Evolutions, Gigantamax forms, new evolutions and regional forms, weather/terrain/room mechanics, Dynamax, Terastallization and Z-Moves, tournaments, a laboratory, a berry garden, training and replays (see the tables below) |
| Market, rankings, matchmaking | Shared with other players | None: everything is local |

### What this version changes

This is not an exact copy of the original: it takes the original's idea and
adapts it, going its own way. In general terms:

**Teams and progression**

- **Teams of up to 6 Pokémon** (the original used 3 fixed ones). As you earn
  badges, the number of Pokémon grows, both for you and for the gym leaders.
- **Every gym rebalanced**, plus **story events** that block a gym until you
  complete them.
- **New modes after the League:** Last Stand, defending your title, and
  **2 vs 2 tournaments** that you can play with a local partner or with the AI.
- **Natures and Effort Points:** every Pokémon has a nature and earns Effort
  Points in battles against the CPU.

**Battles**

- **New battle formats** (1 vs 2 and 2 vs 2), which the original did not have, and
  **Training** that can also be played by two people on the same computer.
- **Abilities adapted to this game**, and moves that are better adapted or new
  and more balanced, with effects that fit the game (for example, stealing
  items).
- **Weather, terrains and rooms**.
- **Many new items**, including **Mega Evolution, Dynamax, Terastallization and Z-Moves**,
  with their mechanics adapted to real-time battles.
- **A somewhat smarter AI**, which knows what to do in each situation instead of
  being mostly random.

**Presentation and quality of life**

- **New music** for every arena, important characters and events.
- **Many visual and text improvements**, so every screen looks right (the
  original was somewhat neglected in this regard), and many more options.
- **Quality of life:** pausing during battles, a combat log, icons for the effects
  on each Pokémon, slowdown while holding an attack or about to switch, a mark on
  the ground that shows the cursor clearly, and more.

### Scope and goals

**What the game includes.** This is a Kanto game. Everything in it belongs to
the Kanto Pokémon and their families:

- **The 151 Kanto Pokémon**, plus the Pokémon that are part of their evolution
  lines even though they come from later generations: the **baby Pokémon** (10),
  the **new evolutions** of Kanto Pokémon (27) and the **regional forms** of
  Kanto Pokémon (37), plus the **Mega Evolutions** (23) and the **Gigantamax
  forms** (12). The only exceptions are the four **convergent species** (Wiglett,
  Wugtrio, Toedscool and Toedscruel), which are obtained like regional forms of
  Dugtrio and Tentacruel, and the two **paradox Pokémon** (Scream Tail and Sandy
  Shocks), which are the reward of a special challenge. MissingNo. is a special
  extra. Any other Pokémon that is not part of a Kanto family is not in the game.
- **Passives (abilities).** Every Pokémon has up to three passives, and some are
  hidden. There are 148, and each one has its own effect in battle.
- **The items that matter for battle:** the held items, the berries, the herbs,
  seeds and type gems, the Z-Crystals and policies, the Mega Stones, the
  evolution items and the potions, plus the Dynamax and Terastallization items
  that go with those two mechanics.
- **The moves that matter:** the moves each Pokémon needs to play its role, its
  signature moves, and the moves that set weather, terrains and rooms. Moves
  that no Pokémon in the game can use are not counted or worked on.
- **30 arenas**, each with its own look and, in many of them, its own hazards
  (timed obstacles, geysers, whirlpools, falling rocks, and so on). The rooms
  (Trick, Wonder and Magic Room) and Gravity are drawn as a cage around the
  field.
- **Kanto's world:** the eight gyms, the Elite Four and the Champion, the
  tournaments and the Champion's challenges. Route battles bring one extra
  trainer type per badge, and Professor Oak appears in the first-account
  tutorial and as a trainer you can pick in Training and network battles.

**What the goal is.** The game's mechanics are in place and the game is in a much
better state than when this project started. From here on, the aim is:

- **More languages.** The game is in six languages; Japanese may come later.
- **Fixing bugs** as they show up, so everything that already exists works
  correctly.
- New content or mechanics are not planned.

## What is in the game

| Content | Amount |
|---|---|
| Pokémon species | 231 (151 from Kanto, 27 new evolutions, 10 baby Pokémon, 37 regional forms, 4 convergent species, 2 paradox Pokémon), plus MissingNo. |
| Mega Evolutions | 23 |
| Gigantamax forms | 12 |
| Pokédex entries | 266 |
| Moves | 388 |
| Abilities | 148, each with its own effect |
| Types | 18 |
| Items | 166: 26 berries, 4 herbs, 4 seeds, 18 type gems, 24 Z-Crystals, 2 policies, 23 Mega Stones, 40 held items, 19 evolution items, 3 potions, 3 Dynamax and Terastallization items |
| Missions and achievements | 70 missions and 45 achievements |
| Arenas | 30, plus a random option |
| Gyms | The eight Kanto gyms, with their leaders and trainers |

Resources such as gold, tickets, candy and dust are used to buy and unlock
things; they are not counted as items above.

## Mechanics

- **Real-time battles** in an arena: move, attack, dodge and switch Pokémon as
  the fight goes on. Similar moves (punches, kicks, charges...) share a
  cooldown.
- **1 vs 1 and 2 vs 2** battles. In 2 vs 2 your ally is a CPU in Training, the
  story and the tournaments; in local multiplayer and network battles the ally
  or rival can be another player.
- **Mega Evolution, Dynamax, Terastallization and Z-Moves**, each with its own
  items. Twelve Pokémon (Venusaur, Charizard, Blastoise, Butterfree, Pikachu,
  Meowth, Machamp, Gengar, Kingler, Lapras, Eevee and Snorlax) take their
  **Gigantamax form** when they Dynamax with the Dynamax Band, and add a G-Max
  effect to the usual Max one when they hit with an attack of their G-Max type.
  A Z-Crystal turns one move of its type into a Z-Move, once per battle.
- **Held items, berries, consumables and abilities.** Each species has up to three abilities,
  and some abilities are hidden.
- **Natures and Effort Points**, as in the original games.
- **Sex, weight and height** for each Pokémon, which affect how it moves in battle.
- **Friendship**, a hidden value that grows as a Pokémon fights in your team. A few
  moves take their power from it.
- **Weather** (sun, rain, sandstorm, snow, fog and storms) and **terrains**
  (electric, grassy, psychic and misty).
- **Start modes** (chosen when a profile is created): Classic (1 starter, 2 team
  slots), Quick (2 starters, 3 slots) or Direct (3 starters, all 6 slots).
- **Hardcore mode** (chosen when a profile is created): at the end of a battle
  (except in Training), Pokémon that fainted are removed from the collection and
  the teams.
- **Shiny Pokémon** and a Pokédex that tracks what you have seen and caught, with a
  description of each Pokémon. Its
  **Atlas** lists every move and ability in the game, plus the Gigantamax
  effects, the Dynamax Max moves and the Z-Moves, with filters, details and
  which Pokémon you have seen learn them; it can be searched by name or by
  Pokémon number.
- **Safari zone**, the **market**, the **laboratory** (trades, a day-care with
  eggs) and a **berry garden** where you grow berries, herbs and seeds.
- **Gyms, tournaments and the Champion's challenges**, including defending your
  title.
- **Training** against a configurable AI, or watching a battle between AI teams.
- **Missions and achievements** with gold and ticket rewards, and a **Hall of Fame**
  with your winning teams.

Added in this version:

- **Local multiplayer:** two players on the same computer, as allies or rivals.
- **Network battles:** one player hosts and others join by IP address and port;
  up to two more players can spectate, and battles can be saved as replays.
  See [Network battle](#network-battle).
- **Friends:** add players by their user code, see who is online, chat, send
  gifts and battle them over the internet. See [Friends](#friends).
- **Profile transfer:** copy a profile to another device, or bring its progress
  back from one (ACCOUNT EXPORT in the account menu).
- **Replays** of network battles, stored on your computer. Any battle can also be
  saved as a replay file and watched again from the account menu.
- Profiles, training, pause menu, controller support, regional forms, new
  evolutions, Mega Evolutions, potions, berries and the berry garden.
- The program checks GitHub for a new version and can update itself (on Android,
  it opens the installer).
- Natures and Effort Points.
- A **How to Play** guide with cards for the main mechanics (route, gyms,
  safari, shop and laboratory).

Controls can be used with the keyboard and mouse, with a controller or on a
touch screen (on Android, the Back button opens the pause menu); keys and
mouse buttons can be remapped. The
game is available in English, Spanish, German, French, Italian and Portuguese.

## Status

What has been built and played during development:

- The single-player game: story, gyms, tournaments, Safari, market, laboratory,
  missions and achievements, in the browser.
- Local multiplayer (two players on one computer) and network battles (1 vs 1,
  2 vs 2 as allies or rivals, and spectators), tested between browser windows
  and the Windows executable on one computer.
- Replays of network battles, saved on your computer.
- Friends, chat, gifts and online battles, and profile transfer, tested between
  two browsers on one computer.

What is still open:

- Network and online battles still need testing between two different computers,
  including the firewall prompt. Every computer must
  run the same version of the game, and a replay only plays back in the version
  that recorded it.
- Balance is still being tuned: moves, abilities and items may change in future
  versions.
- Some Pokémon, mostly Mega Evolutions, still use an incomplete animation sheet.
  They can be played. The list, and a note for anyone who has those sheets, is
  in [Missing sprites](#missing-sprites), which also lists the sprites we are
  looking for to add more content (Gigantamax forms and a few newer species).
- Battles joined by IP address are not encrypted and only work on the same
  network or computer. To play over the internet, add the other player as a
  friend.
- There are no accounts, no shared market and no central server, so there is
  no matchmaking and no leaderboard.

## Download

Each [release](https://github.com/ea192000/PokeRivals/releases) has four files:

- `PokeRivals-Windows.zip`: the Windows program (`PokeRivals.exe`).
- `PokeRivals-Linux.zip`: the Linux program (`PokeRivals.AppImage`).
- `PokeRivals-Android.zip`: the Android app (`PokeRivals.apk`).
- `PokeRivals-Data.zip`: the game itself (`data.pkr`), the same for all three.

The game goes apart from the program to save space. On Windows and Linux,
extract the program and `data.pkr` into the same folder; if `data.pkr` is
missing, the program downloads it the first time it opens. On Android, install
the APK: the app downloads `data.pkr` by itself. If the download fails, download
`PokeRivals-Data.zip` by hand and press CHOOSE FILE on the loading screen: the
program copies the game to its own folder. The program checks for a new
version when it opens and updates both files (on Android it downloads the new
APK and opens the installer).

## Play in a browser

Python 3.7 or later, including its standard library, and a modern browser are
required. On Windows:

1. Run `serve.bat` from the project folder.
2. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).
3. Keep the server window open while playing. To stop it, press **Ctrl+C** in
   that window.

The game server listens only on the local computer and does not require
additional libraries. `serve.bat` also starts the relay for network battles
(port 47800; see [Network battle](#network-battle)), which is the only part
reachable from other computers on your network. To use another port, for
example, run `serve.bat 8001` and open `http://127.0.0.1:8001/`; to serve the
game without the relay, run `serve.bat --no-network`. You can also start it
directly with `python -B tauri\serve.py`.

Profiles and preferences are saved in the browser's local storage. They are
independent for each browser and address, including the port. Clearing site
data also deletes those profiles.

## Network battle

Network battles work over a local network or on the same computer, with no
central server. One player hosts (**HOST** in the ONLINE screen), and
the others join with the host's IP address and port (47800 by default).
Everyone must run the same version of the game; the browser (with `serve.bat`)
and the programs for Windows, Linux and Android can play together.

- **Program:** the relay that connects the players is built in.
  The host only needs to click HOST. The first time, Windows Firewall may ask
  for permission: allow access on private networks.
- **Browser:** the browser cannot open a port, so `serve.bat` also starts the
  relay that connects the players (port 47800 by default). Run `serve.bat`
  and keep the window open; it prints the IP addresses to share. Then everyone,
  host included, opens the game and uses the ONLINE screen. The first
  time, Windows Firewall may ask for permission: allow access on private
  networks. To serve the game without the relay, run
  `python -B tauri\serve.py --no-network` (or `serve.bat --no-network`); to change the ports,
  `python -B tauri\serve.py [web port] --network-port [relay port]`.
  The relay only passes messages along; each computer runs the battle itself.

## Friends

In the ONLINE screen, **FRIENDS** lists your friends and whether they are
online, in a room or in a battle. Add a friend with their user code, shown in
the account menu. Double-click a friend to open a chat; its ACTIONS menu hosts a
battle, or joins theirs if they are already hosting (as a spectator when the
rival's place is taken), sends a gift, removes or blocks them.

Friends are found and messages passed through public Nostr relays, encrypted;
this project has no server of its own. Battles with friends use a direct WebRTC
connection, which some networks block. It can be turned off in Settings >
Multiplayer.

## Build for Windows

The `tauri` folder in this repository already contains the project that wraps the
game in an executable for Windows, Linux and Android (the Rust code and its
configuration). Nothing else has to be downloaded or created by hand: the build
scripts do the rest.

Install these once (all free):

1. **Python 3.8 or later** from [python.org](https://www.python.org/downloads/),
   with "Add python.exe to PATH" ticked. The `py` launcher also works.
2. **Rust** from [rustup.rs](https://rustup.rs/) (installs `cargo` and `rustc`).
   On Windows it asks for the C++ build tools in the next step.
3. **Microsoft C++ Build Tools** ([download](https://visualstudio.microsoft.com/visual-cpp-build-tools/)):
   in the installer, tick **Desktop development with C++**.
4. **WebView2 runtime.** It already comes with Windows 11 and up-to-date Windows
   10; otherwise get it from [Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/).

You do not need Node.js or the Tauri command-line tool.

Then run `build-windows.bat` from the project root (double-click it). The first time it
needs an internet connection: it installs `jsbeautifier` and `rcssmin` with pip
if they are missing, and Cargo downloads and compiles the Rust dependencies. That
first build takes several minutes and leaves a few GB in `tauri\target`; later
builds are much faster. If Python or Rust is missing, the script says so; if the
build itself fails, check that the C++ build tools are installed.

The executable is created at `tauri\dist\PokeRivals.exe`, and next to it
`data.pkr` (the game, which the executable needs next to it) and the release
files: `PokeRivals-Windows.zip` with only the executable inside and
`PokeRivals-Data.zip` with only `data.pkr` (`--no-zip` skips them). To create
an unminified copy, run `build-windows.bat --no-minify`; the result goes to
`tauri\dist\unminified`.

The build scripts only redo what changed: the executable is built again only if
its own sources changed (the Rust code, `tauri.conf.json`, the version,
`tauri\loader` or the icons), and `data.pkr` only if `src` changed. The three
scripts share the same `data.pkr`. `--force` makes everything again, and
`--verbose` shows every step of the build, to find out why it fails. `--binary-only` builds
only the program, without checking or packing the game, and `--data-only` makes
only `data.pkr` and its zip. Only one build runs at a time: if another one is
still running in another window, the script says so and stops.

Before building, `build-windows.bat` runs `tauri\check.py`, which checks the source
(JSON files, JS syntax, that every import points to an existing module and name,
and that every referenced file exists) and stops the build if something fails.
It runs the same checks again on `tauri\prebuild` after preparing the copy,
except for the source line-length check. The build stops if this check fails or
the syntax checker is unavailable.
`build-windows.bat` installs the Python libraries it needs if they are missing (the
minifier, `tree-sitter` for the syntax check and, with `--browser`, Playwright).
You can run the check on its own with `python tauri\check.py`; without
`tree-sitter` the source syntax check is skipped and marked WARN. Use
`python tauri\check.py --prebuild` to check the prepared copy. With `--browser`
(also accepted by `build-windows.bat`) it starts the game in Edge or Chrome and imports
every module in both checks.

The build never modifies `src`: it works on a copy in `tauri\prebuild`. The
folders `tauri\target`, `tauri\dist`, `tauri\prebuild` and `tauri\gen` are
generated and are not in Git.

You can always play and develop in the browser with `serve.bat`, without any of
the above.

The executable saves its data in the `save` folder next to the `.exe` file.
Its profiles are independent of browser profiles: keep that folder to preserve
saved games when moving or backing up the game.

## Build for Linux

Run `bash build-linux.sh` from the project root on Ubuntu 22.04 or later (or
Debian 12 or later: older versions lack WebKitGTK 4.1). It installs
what is missing (system packages with apt, which asks for the sudo password,
Rust, and the Python libraries in `tauri/.venv-linux`), runs the same checks as
`build-windows.bat` and builds an AppImage, a single file that runs on most
Linux systems.

The Linux program carries its own WebRTC, compiled into it (`tauri/src/rtc.rs`):
the WebKitGTK of most distributions, Ubuntu's included, comes without it, and
without WebRTC the friends, battles online and profile transfer do not work.
Nothing extra needs to be installed for it. If it cannot be built, the script
stops and no AppImage is made.

The result is `tauri/dist/PokeRivals.AppImage`, and next to it `data.pkr` and
the release files `PokeRivals-Linux.zip` and `PokeRivals-Data.zip`. It accepts
the same options as `build-windows.bat` (`--no-minify`, `--browser`, `--no-zip`,
`--force`, `--verbose`, `--binary-only`, `--data-only`). `data.pkr` has to stay next to the AppImage, and saved games go in
the `save` folder next to it.

## Build for Android

Run `build-android.bat` on Windows (or `bash build-android.sh` on Linux). Besides
Python and Rust, it needs nothing installed: the first time it downloads Java 17,
the Android SDK and NDK into `tauri\android-tools` (or uses Android Studio's, if
it is installed). That first build takes a long time and needs several GB.

The result is `tauri\dist\PokeRivals.apk`, for phones (64 and 32 bit) and
emulators, and next to it `data.pkr` and the release files
`PokeRivals-Android.zip` and `PokeRivals-Data.zip`. It accepts the same options
as `build-windows.bat`. The app downloads `data.pkr` the first time it opens,
and saved games are stored inside the app.

The APK is signed with a key created on the first build in
`tauri\android-tools\key`. Keep a copy of that folder: an update only installs
over an APK signed with the same key. `tauri\android-tools` is not in Git.

## Structure

```text
pokerivals/
├── src/                 Game served in the browser
│   ├── js/              Game code
│   │   ├── arenas/      One module per arena
│   │   ├── attacks/     One module per attack (named after the attack id)
│   │   ├── effects/     Shared visual pieces for the attacks
│   │   ├── rules/       Attack rules and tables
│   │   ├── engine/      PixiJS and rendering utilities
│   │   ├── game/        Main game modules (battle, HUD, catalog, screens...)
│   │   └── vendor/      Third-party code (noble-secp256k1)
│   ├── css/             Styles of the game modules
│   ├── server/          Local game server logic, screens and their styles
│   │   ├── data/        Game data (moves, trainers, events, missions...)
│   │   ├── logic/       Local server, passives, stats, Dynamax, music, rules...
│   │   ├── network/     Network client, multiplayer, friends and profile transfer
│   │   └── screens/     Screens and their styles
│   ├── sprites/         Pokémon sprites and data
│   ├── trainers/        Trainer images
│   ├── items/           Item and berry images
│   ├── music/           Music
│   ├── cries/           Pokémon sounds
│   ├── fonts/           Fonts
│   ├── languages/       Game texts, one file per language
│   ├── static/          Legal notice and privacy policy pages, one per language
│   ├── index.html       Game entry point
│   ├── favicon.svg, favicon-32.png   Browser icon
│   └── catalog.json     Catalog text and data
├── serve.bat            Start the server on Windows
├── build-windows.bat    Build the Windows executable, data.pkr and their zips (runs tauri/check.py first)
├── build-linux.sh       Build the Linux AppImage, data.pkr and their zips
├── build-android.bat    Build the Android APK, data.pkr and their zips (build-android.sh on Linux)
├── tauri/               Executable project (Rust + config; loader/ the page that downloads data.pkr; android/ the Kotlin part for Android: update, Back button and hidden system bars) and the scripts: build (check.py, prepare-build.py) and browser server (serve.py, local file server + relay for network battles); build output is not in Git
├── README.md
└── LICENSE
```

## Missing sprites

These Pokémon can be used, but they do not have a complete, official animation
sheet. The missing actions reuse the ones they do have, mostly walking, so
they can look off when they attack. If you have the missing sheets
and want to contribute them, that would be appreciated, especially if
someone starts working on this project.

A sheet needs to match the ones already in the game: eight directions, in the
[SpriteCollab](https://sprites.pmdcollab.org/) style, under
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) or terms that
allow the same use. A pull request with the sheets is the simplest way to
send them.

- **Mr. Rime.** Only walking, and an idle made from it. Every other action uses
  those.
- **Sirfetch'd.** Only walking, idle, swing, double and rotate. Attack, hurt,
  shoot, charge and strike borrow those.
- **Mega Evolutions with only a walking animation:** Mega Venusaur, Mega
  Charizard Y, Mega Blastoise, Mega Beedrill, Mega Pidgeot, Mega Raichu X, Mega
  Raichu Y, Mega Clefable, Mega Victreebel, Mega Starmie, Mega Pinsir, Mega
  Gyarados, Mega Dragonite, Mega Mewtwo X and Mega Scizor.
- **Mega Slowbro.** Has most of its own sheets, but not hurt, sleep or shoot.
- **Gigantamax forms** (from PokéSurvivor). Venusaur and Butterfree have walking,
  idle, attack, shoot, charge and hurt. The other ten (Charizard, Blastoise,
  Pikachu, Meowth, Machamp, Gengar, Kingler, Lapras, Eevee and Snorlax) only have
  a walking animation; every other action uses it. Their cries come from
  PokéAPI.

A few shinies are recolors made for this version. An official shiny sheet
would replace them: Galarian Meowth and Mega Scizor.

### Sprites we are looking for

These are not in the game yet. If their sheets appear, they would let us add
more content, so if you make them, or you know someone who does, please let us
know (an issue or a pull request is fine). The same format and license as above
apply.

- **Complete sheets for the Gigantamax forms** (all but Venusaur and Butterfree
  only have walking). When last checked (December 2026), SpriteCollab
  only had portraits for them.
- **Complete sheets for Toedscool and Toedscruel**, which are in the game with
  partial ones: Toedscool lacks Idle, Attack, Hurt, Hop and Charge, and Toedscruel
  only has walking.
- **An animated sheet for Pikachu wearing Ash's cap.** Holding Pikashunium Z it
  already wears the cap in its portraits; a complete set of battle animations in
  eight directions would let it wear it in battle too.
- **Sheets drawn for the child of Mega Kangaskhan.** It fights next to its mother
  with a smaller recolour of her sprites, made for this game; sheets of its own
  would look better.
- **Newer forms of Pokémon we already have** (new evolutions or Megas), if the
  next generation adds them.

## Credits

PokeRivals was created as a fan project. The original game is
[PokeRivals](https://pokerivals.xyz/), which was free and ad-free and, at the
time of writing, is offline. This version is an adaptation, made and
maintained by ea192000, who is not the author of the original game. If you
enjoy this version, you can support it on
[Ko-fi](https://ko-fi.com/ea192000) or
[Cafecito](https://cafecito.app/ea192000).

- **Sprites:** the animated Pokémon sprites come from
  [SpriteCollab](https://sprites.pmdcollab.org/) (PMDCollab), under
  [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The original
  Pokémon Mystery Dungeon sprites are by Spike Chunsoft. Some Mega Evolutions
  and other forms that SpriteCollab does not have yet use sprites from
  [PokéSurvivor](https://pokesurvivor.com/), which uses SpriteCollab and
  material from Pokémon Reloaded (F3R and other artists). The child of Mega
  Kangaskhan is a recolour of its mother's sprites, made for this game. The
  per-species
  credits are in the legal notice (`src/static/legal-notice-en.html`). Trainer
  sprites come from [Pokémon Showdown](https://play.pokemonshowdown.com/sprites/trainers/).
- **Game data:** types, stats and moves come from
  [PokéAPI](https://pokeapi.co/).
- **Fonts:** Press Start 2P, Oxanium and Atkinson Hyperlegible Next, under the
  SIL Open Font License 1.1.
- **Code:** [noble-secp256k1](https://github.com/paulmillr/noble-secp256k1)
  by Paul Miller, under the MIT License (`src/js/vendor/`).
- **Trademarks:** Pokémon and its characters belong to Nintendo, Creatures Inc.,
  GAME FREAK inc. and The Pokémon Company. This fan project is not affiliated
  with or endorsed by them.

Sprites, fonts and other assets keep their own credits and terms, which are in
the [legal notice](src/static/legal-notice-en.html) and the
[privacy policy](src/static/privacy-en.html).

## License

Original code is offered under the
[PolyForm Noncommercial License 1.0.0](LICENSE): it permits noncommercial use,
but is not an open-source license under the OSI definition. It grants no rights
to third-party code, trademarks, or assets.
