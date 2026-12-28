import { azarConSemilla as Ir, lienzo as Qr } from "/js/arenas/common/pixels.js";
import { XT } from "/js/game/pixels-to-canvas.js";
import { dottedEllipse, shadowTexture } from "/js/game/dotted-shadow.js";
import { loadTouchLayout, saveTouchLayout, resetTouchLayout, fitTouchLayout, benchGeometry, stickRest, marginOf, setOpacityVars, BENCH_SLOTS, STICK_RADIUS } from "/js/game/touch-layout.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/attacks/shadow-ball.js", "js/rules/regions.js", "js/game/curves.js",
  "js/engine/canvas-pool.js", "js/game/catalog.js", "js/game/manifest.js", "js/game/public-version.js", "js/engine/init.js",
  "js/engine/filter.js", "js/engine/canvas-utils.js", "js/engine/cache.js", "js/game/textures.js", "js/engine/render-target-system.js",
  "js/engine/gc-managed-hash.js", "js/engine/canvas-renderer.js", "js/engine/graphics-context.js", "js/engine/get-texture-batch-bind-group.js",
  "js/game/release.js", "js/game/indicator-shapes.js", "js/game/stream.js", "js/game/aim-arrow.js", "js/game/floor-shapes.js",
  "js/rules/rules.js", "js/effects/easing.js", "js/engine/tinted-sprite.js", "js/effects/blotch-dissolve.js", "js/effects/lightning.js",
  "js/attacks/outrage.js", "js/effects/dragon-pulse-art.js", "js/engine/strip-indices.js", "js/effects/ice-beam-shader.js", "js/game/shader-mesh.js",
  "js/effects/fire-cloak.js", "js/effects/flame-stream.js", "js/attacks/fly.js", "js/game/afterimage.js", "js/effects/air-blade.js",
  "js/effects/air-blade-shapes.js", "js/effects/air-kit.js", "js/effects/fly-art.js", "js/effects/wake-ribbon.js", "js/attacks/dig.js",
  "js/game/visual-random.js", "js/effects/rock-art.js", "js/effects/rock-mesh.js", "js/effects/rock-shapes.js", "js/effects/ground-break-art.js",
  "js/game/water-puddle.js", "js/attacks/earthquake.js", "js/game/earthquake-shared.js", "js/game/earthquake-palette.js", "js/game/stadium-art.js",
  "js/game/ambush.js", "js/game/team.js", "js/game/layers.js", "js/engine/color-mix.js", "js/attacks/iron-tail.js",
  "js/game/pixels.js", "js/attacks/waterfall.js", "js/effects/landing.js", "js/rules/night-shade-rule.js", "js/effects/waterfall-shared.js",
  "js/effects/water-column.js", "js/effects/water-jet-shared.js", "js/attacks/flamethrower.js", "js/effects/flamethrower-shared.js",
  "js/attacks/flare-blitz.js", "js/effects/fire-torpedo.js", "js/effects/charge-shared.js", "js/effects/beam-shared.js", "js/effects/loading.js",
  "js/effects/charge-lane.js", "js/effects/fire-burst.js", "js/attacks/ice-beam.js", "js/game/ice-shards.js", "js/rules/beam-rule.js",
  "js/effects/beam-profiles.js", "js/effects/rise-on-hit.js", "js/effects/frost-trail.js", "js/effects/ice-crystals.js", "js/attacks/ice-punch.js",
  "js/game/ice-shapes.js", "js/game/ice-block.js", "js/effects/punch.js", "js/attacks/fire-punch.js", "js/effects/elemental-punch.js",
  "js/effects/superpower-shapes.js", "js/effects/fire-floor.js", "js/effects/element-fist.js", "js/effects/fist-shared.js", "js/effects/shadow-fist-shader.js",
  "js/attacks/thunder-punch.js", "js/game/paralysis.js", "js/game/lightning-path.js", "js/game/thunder-shaders.js",
  "js/game/electric-arcs.js", "js/effects/hyper-beam-shader.js", "js/attacks/fire-blast.js", "js/effects/fire-blast-shared.js", "js/effects/fire-blast-art.js",
  "js/attacks/thunderbolt.js?v=2", "js/rules/phase-rule.js", "js/effects/overhead-discharge.js", "js/effects/thunder-shared.js",
  "js/attacks/thunder.js?v=2", "js/attacks/flash-cannon.js", "js/effects/steel-diamond.js", "js/attacks/scald.js", "js/attacks/rock-slide.js",
  "js/game/battle-events.js", "js/game/language.js", "js/effects/rock-slide-shared.js", "js/effects/rock-debris.js", "js/attacks/drill-peck.js",
  "js/attacks/surf.js", "js/effects/wave-indicator.js", "js/rules/shot-rule.js", "js/effects/poison-sting-shared.js", "js/effects/slow-down.js",
  "js/attacks/psychic.js", "js/game/psychic-aura.js", "js/game/psychic-shared.js", "js/effects/psychic-parts.js", "js/rules/psychic-rule.js",
  "js/attacks/mega-drain.js", "js/effects/mega-drain-shared.js", "js/effects/drain-art.js", "js/attacks/sludge-bomb.js", "js/game/toxic-fx.js",
  "js/rules/arc-rule.js", "js/effects/rock-throw-shared.js", "js/effects/thrown.js", "js/effects/sludge-shapes.js", "js/effects/sludge-trail.js",
  "js/attacks/poison-jab.js", "js/effects/thrust.js", "js/effects/lunge-shared.js", "js/effects/venom-lance.js", "js/attacks/sucker-punch.js",
  "js/effects/dark-fist.js", "js/effects/shadow-floor.js", "js/attacks/dragon-tail.js", "js/effects/launch-flight.js", "js/effects/dragon-tail-art.js",
  "js/attacks/crunch.js", "js/rules/bite-rule.js", "js/effects/crunch-shared.js", "js/attacks/u-turn.js", "js/effects/round-trip.js",
  "js/attacks/dazzling-gleam.js", "js/effects/gleam-shapes.js", "js/effects/gleam-textures.js", "js/attacks/x-scissor.js", "js/attacks/air-slash.js",
  "js/attacks/teleport.js", "js/game/teleport-shared.js", "js/attacks/brick-break.js", "js/effects/chop-mesh-shared.js", "js/effects/ki-chop.js",
  "js/effects/ki-cracks.js", "js/attacks/hyper-beam.js", "js/engine/text.js", "js/engine/get-po2-texture-from-source.js", "js/engine/bitmap-font.js",
  "js/effects/visual-clock.js", "js/attacks/superpower.js", "js/effects/superpower-art.js", "js/effects/superpower-floor.js",
  "js/attacks/circle-throw.js", "js/attacks/lick.js", "js/attacks/psybeam.js", "js/attacks/poison-sting.js", "js/attacks/acid.js",
  "js/attacks/razor-leaf.js", "js/effects/grass-palette.js", "js/attacks/power-whip.js", "js/rules/rule-visual.js", "js/effects/power-whip-shapes.js",
  "js/effects/power-whip-art.js", "js/attacks/solar-beam.js", "js/attacks/double-edge.js", "js/effects/double-edge-shared.js", "js/attacks/headbutt.js",
  "js/rules/headbutt-rule.js", "js/effects/shot-particles.js", "js/effects/headbutt-art.js", "js/effects/headbutt-shapes.js",
  "js/attacks/body-slam.js", "js/attacks/quick-attack.js", "js/effects/speed-dash.js", "js/attacks/extreme-speed.js", "js/attacks/tri-attack.js",
  "js/attacks/gust.js", "js/effects/gust-shared.js", "js/effects/gust-art.js", "js/attacks/protect.js", "js/attacks/substitute.js",
  "js/game/substitute-art.js", "js/attacks/counter.js", "js/effects/counter-shared.js", "js/effects/bug-buzz-shapes.js", "js/effects/bug-buzz-shared.js",
  "js/attacks/mirror-coat.js", "js/attacks/roar.js", "js/effects/roar-shared.js", "js/effects/wave-wall-shared.js", "js/attacks/whirlwind.js",
  "js/attacks/roost.js", "js/effects/heal.js", "js/attacks/recover.js", "js/attacks/swords-dance.js", "js/effects/boost-aura.js",
  "js/game/stat-boost.js", "js/effects/boost-text.js", "js/attacks/bulk-up.js", "js/attacks/calm-mind.js", "js/attacks/agility.js",
  "js/attacks/crabhammer.js", "js/effects/crabhammer-shapes.js", "js/effects/splash-crown.js", "js/attacks/ice-shard.js", "js/attacks/blizzard.js",
  "js/effects/snow-column.js", "js/attacks/rock-throw.js", "js/attacks/dark-pulse.js", "js/effects/dark-pulse-art.js", "js/attacks/dragon-pulse.js",
  "js/effects/dragon-pulse-shared.js", "js/attacks/moonblast.js", "js/effects/orb-shared.js", "js/rules/orb-to-point-rule.js", "js/attacks/play-rough.js",
  "js/effects/play-rough-art.js", "js/attacks/bug-buzz.js", "js/rules/voice-rule.js", "js/attacks/stealth-rock.js", "js/effects/floor-traps.js",
  "js/attacks/reflect.js", "js/effects/screen.js", "js/attacks/light-screen.js", "js/attacks/sleep-powder.js", "js/rules/dust-cloud-rule.js",
  "js/effects/powder-cloud.js", "js/effects/mist-cloud.js", "js/attacks/leech-seed.js", "js/attacks/haze.js", "js/attacks/thunder-wave.js",
  "js/effects/status.js", "js/attacks/will-o-wisp.js", "js/attacks/taunt.js", "js/game/taunted.js", "js/attacks/toxic.js",
  "js/attacks/wild-charge.js", "js/effects/wild-charge-shared.js", "js/effects/electric-kit.js", "js/attacks/supercell-slam.js", "js/attacks/discharge.js",
  "js/attacks/aqua-jet.js", "js/effects/water-jet.js", "js/attacks/dive.js", "js/attacks/flip-turn.js", "js/attacks/icy-wind.js",
  "js/attacks/bulldoze.js", "js/attacks/rock-tomb.js", "js/attacks/flame-charge.js", "js/attacks/aerial-ace.js", "js/effects/aerial-ace-shared.js",
  "js/rules/aerial-ace-rule.js", "js/attacks/bounce.js", "js/attacks/phantom-force.js", "js/attacks/mach-punch.js", "js/attacks/high-jump-kick.js",
  "js/attacks/scary-face.js", "js/effects/scary-face-shared.js", "js/attacks/electroweb.js", "js/attacks/string-shot.js", "js/attacks/stun-spore.js",
  "js/effects/stun-spore-shared.js", "js/attacks/stone-edge.js", "js/attacks/close-combat.js", "js/attacks/megahorn.js", "js/effects/axis-quad.js",
  "js/effects/visible-body.js", "js/effects/megahorn-art.js", "js/attacks/brave-bird.js", "js/attacks/hurricane.js", "js/attacks/heat-wave.js",
  "js/attacks/energy-ball.js", "js/effects/energy-orb.js", "js/attacks/psyshock.js", "js/attacks/focus-blast.js", "js/effects/ki-orb-art.js",
  "js/attacks/earth-power.js", "js/attacks/aura-sphere.js", "js/attacks/tackle.js", "js/effects/basics.js", "js/effects/fire-spiral.js",
  "js/attacks/scratch.js", "js/attacks/water-gun.js", "js/attacks/ember.js", "js/attacks/thunder-shock.js", "js/effects/body-shot.js",
  "js/attacks/vine-whip.js", "js/attacks/fury-swipes.js", "js/attacks/peck.js", "js/attacks/bubble.js", "js/attacks/growl.js",
  "js/attacks/tail-whip.js", "js/attacks/bind.js", "js/attacks/bite.js", "js/rules/fang-rule.js", "js/attacks/confusion.js",
  "js/attacks/hypnosis.js", "js/attacks/leer.js", "js/attacks/swift.js", "js/attacks/poison-powder.js", "js/attacks/double-kick.js",
  "js/attacks/wing-attack.js", "js/attacks/bubble-beam.js", "js/effects/basic-beam.js", "js/effects/basic-beam-shader.js", "js/attacks/aurora-beam.js",
  "js/attacks/karate-chop.js", "js/attacks/low-kick.js", "js/attacks/astonish.js", "js/attacks/absorb.js", "js/attacks/mud-slap.js",
  "js/attacks/smog.js", "js/attacks/twister.js", "js/attacks/pursuit.js", "js/attacks/bug-bite.js", "js/attacks/metal-claw.js",
  "js/attacks/screech.js", "js/attacks/charm.js", "js/attacks/sand-attack.js", "js/attacks/supersonic.js", "js/effects/status-wave.js",
  "js/attacks/confuse-ray.js", "js/attacks/disable.js", "js/attacks/poison-gas.js", "js/attacks/harden.js", "js/effects/aura-rise.js",
  "js/attacks/withdraw.js", "js/attacks/defense-curl.js", "js/attacks/growth.js", "js/attacks/focus-energy.js", "js/attacks/take-down.js",
  "js/attacks/rollout.js", "js/attacks/pound.js", "js/attacks/stomp.js", "js/attacks/slam.js", "js/attacks/horn-attack.js",
  "js/attacks/slash.js", "js/attacks/fury-attack.js", "js/attacks/double-slap.js", "js/attacks/rage.js", "js/attacks/water-pulse.js",
  "js/attacks/flame-wheel.js", "js/attacks/spark.js", "js/attacks/fire-fang.js", "js/attacks/ice-fang.js", "js/attacks/thunder-fang.js",
  "js/attacks/zen-headbutt.js", "js/attacks/assurance.js", "js/attacks/fire-spin.js", "js/attacks/night-shade.js", "js/attacks/sludge.js",
  "js/attacks/ancient-power.js", "js/attacks/power-gem.js", "js/effects/beam-batch-6.js", "js/attacks/silver-wind.js", "js/effects/wind-batch-6.js",
  "js/attacks/disarming-voice.js", "js/attacks/dragon-rage.js", "js/attacks/dragon-breath.js", "js/attacks/vacuum-wave.js", "js/attacks/hex.js",
  "js/attacks/extrasensory.js", "js/attacks/giga-drain.js", "js/attacks/charge-beam.js", "js/attacks/mud-shot.js", "js/attacks/incinerate.js",
  "js/attacks/mystical-fire.js", "js/attacks/sweet-kiss.js", "js/effects/johto-meshes.js", "js/attacks/cotton-spore.js", "js/attacks/mean-look.js",
  "js/effects/lock.js", "js/attacks/spider-web.js", "js/attacks/spikes.js", "js/attacks/present.js", "js/attacks/steel-wing.js",
  "js/effects/johto-lunge.js", "js/effects/oriented-piece.js", "js/attacks/iron-head.js", "js/attacks/cross-poison.js", "js/attacks/feint-attack.js",
  "js/attacks/fury-cutter.js", "js/attacks/lunge.js", "js/attacks/rapid-spin.js", "js/attacks/triple-kick.js", "js/effects/johto-fight.js",
  "js/attacks/rock-smash.js", "js/effects/self-lunge.js", "js/attacks/dynamic-punch.js", "js/attacks/cross-chop.js", "js/attacks/reversal.js",
  "js/attacks/bullet-punch.js", "js/attacks/hydro-pump.js", "js/attacks/aeroblast.js", "js/attacks/octazooka.js", "js/attacks/whirlpool.js",
  "js/attacks/sacred-fire.js", "js/attacks/icicle-crash.js", "js/attacks/smack-down.js", "js/attacks/powder-snow.js", "js/attacks/seed-bomb.js",
  "js/attacks/zap-cannon.js", "js/effects/orb.js", "js/effects/plasma-orb.js", "js/attacks/volt-switch.js", "js/attacks/hidden-power.js",
  "js/game/names.js", "js/game/charge-aura.js", "js/attacks/hyper-voice.js", "js/attacks/future-sight.js", "js/attacks/milk-drink.js",
  "js/effects/self-heal.js", "js/attacks/synthesis.js", "js/attacks/morning-sun.js", "js/attacks/moonlight.js", "js/attacks/belly-drum.js",
  "js/attacks/pain-split.js", "js/game/local-fight.js", "js/game/trainers.js", "js/game/end-summary.js", "js/game/hud-stages.js",
  "js/game/life.js", "css/end-summary.css", "js/game/ai-profile.js", "js/game/combos.js", "js/game/network-arena-pieces.js",
  "css/network-arena-pieces.css", "css/local-fight.css", "js/game/battle-scene.js",
  "js/engine/default-filter.vert.js", "js/engine/get-texel-range-rects.js", "js/engine/web-gl-renderer.js", "js/engine/web-gpu-renderer.js",
  "js/game/tracking.js", "css/tracking.css", "js/game/arena.js", "js/attacks/alluring-voice.js", "js/attacks/scale-shot.js", "js/attacks/gyro-ball.js", "js/attacks/smart-strike.js", "js/effects/smart-strike-art.js", "js/attacks/shadow-claw.js", "js/effects/shadow-claw-art.js", "js/game/battle-sides.js"]))) => i.map(i => d[i]);
import {
  R as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $ as n,
  B as r,
  F as i,
  Q as a,
  R as o,
  V as s,
  _ as c,
  a as l,
  at as u,
  d,
  et as f,
  f as p,
  g as m,
  i as h,
  it as te,
  nt as re,
  o as ie,
  q as oe,
  r as se,
  rt as ce,
  t as le,
  tt as ue,
  y as de
} from "/js/game/trainers.js";
import {
  $ as fe,
  A as pe,
  B as me,
  C as he,
  Ct as ge,
  D as _e,
  E as ve,
  F as ye,
  G as g,
  H as be,
  I as xe,
  J as Se,
  K as Ce,
  L as we,
  M as Te,
  N as Ee,
  O as De,
  P as Oe,
  Q as ke,
  R as _,
  St as je,
  T as Me,
  U as Ne,
  V as Pe,
  W as Fe,
  X as Ie,
  Y as Le,
  _ as ze,
  _t as Be,
  at as Ve,
  b as He,
  bt as Ue,
  ct as We,
  dt as Ge,
  et as Ke,
  ft as qe,
  g as Je,
  gt as Ye,
  h as Xe,
  ht as Ze,
  i as Qe,
  it as $e,
  j as et,
  k as tt,
  l as nt,
  lt as rt,
  mt as at,
  nt as ot,
  ot as st,
  pt as ct,
  q as lt,
  r as ut,
  rt as dt,
  st as ft,
  tt as pt,
  ut as mt,
  v as ht,
  vt as gt,
  w as v,
  wt as _t,
  xt as vt,
  y as yt,
  yt as bt,
  z as xt
} from "/js/game/end-summary.js";
import {
  i as St,
  n as Ct,
  r as wt,
  t as Tt
} from "/js/game/language.js";
// ea as PRdur: standard stage durations (alta / media / baja)
import {
  $r as Et,
  Bi as Dt,
  Fi as Ot,
  Oa as kt,
  Pi as b,
  Ri as At,
  Ua as jt,
  _o as Mt,
  do as Nt,
  fo as x,
  go as Pt,
  ja as Ft,
  mo as It,
  n as Lt,
  vo as Bt,
  yo as Vt,
  zi as Ht,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  S as Ut,
  a as Wt,
  b as Gt,
  l as qt,
  n as Jt,
  o as Yt,
  p as Xt,
  s as S,
  t as Zt,
  v as Qt,
  w as $t,
  x as en
} from "/js/game/catalog.js";
import {
  a as tn,
  g as prReg,
  n as nn,
  r as an,
  s as on,
  t as sn
} from "/js/game/names.js";
import {
  t as cn
} from "/js/game/public-version.js";
import {
  i as ln,
  n as un,
  o as dn,
  r as fn,
  t as pn
} from "/js/game/manifest.js";
import {
  Bt as hn,
  Ct as _n,
  D as vn,
  Dt as yn,
  Et as xn,
  F as Sn,
  Ft as Cn,
  H as wn,
  Ht as C,
  I as Tn,
  It as En,
  K as Dn,
  Kt as On,
  Lt as An,
  Mt as Mn,
  Nt as Pn,
  O as Fn,
  Ot as In,
  Pt as Rn,
  Q as zn,
  Rt as Vn,
  St as Un,
  Tt as Gn,
  U as Kn,
  V as Jn,
  Vt as Yn,
  W as Xn,
  Y as w,
  Z as Zn,
  _ as Qn,
  _t as T,
  at as $n,
  bt as E,
  et as D,
  ft as tr,
  g as nr,
  i as rr,
  jt as ar,
  mt as sr,
  n as cr,
  nt as O,
  o as lr,
  ot as k,
  rt as dr,
  tt as pr,
  ut as mr,
  wt as gr,
  x as _r,
  xt as vr,
  y as A,
  yt as yr,
  z as br,
  zt as xr,
  pt as pokebolaPR,
  PRpantallaSiNo
} from "/js/game/hud-stages.js";
import { cameraDistance, onCameraDistance, setCameraDistance, toSceneGrid } from "/js/game/camera-distance.js";
import { cameraHeight, onCameraHeight, setCameraHeight } from "/js/game/camera-height.js";
import {
  t as Sr
} from "/js/game/team.js";
import {
  c as Cr,
  t as wr
} from "/js/game/life.js";
import {
  DEFAULT_FLOOR,
  arenaImage
} from "/js/game/arena-art.js";
import {
  $ as Er,
  L as Dr,
  Ln as Or,
  Lt as kr,
  Ot as Ar,
  en as Mr,
  ht as Nr,
  l as Pr,
  ln as Fr,
  tn as Lr,
  v as Rr,
  yt as zr
} from "/js/game/curves.js";
import {
  l as Br,
  s as Vr
} from "/js/engine/filter.js";
import {
  r as Hr
} from "/js/engine/canvas-utils.js";
import {
  S as Ur,
  g as Gr
} from "/js/game/ambush.js";
import {
  PISOS as PISOS_DE_ARENAS
} from "/js/arenas/index.js";
import {
  n as $r
} from "/js/engine/canvas-renderer.js";
import {
  PlayerMark
} from "/js/game/player-mark.js";
(function() {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver(e => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
  }).observe(document, {
    childList: !0,
    subtree: !0
  });

  function t(e) {
    let t = {};
    return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t
  }

  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n)
  }
})(), u({
  jitless: !0
});
var M = window.PR_IDIOMA.dicc("login"),
  ei = 4096;

function ti(e) {
  let t = e.length <= ei ? e.split(`.`)[1] : void 0;
  if (!t) return null;
  try {
    let e = t.replace(/-/g, `+`).replace(/_/g, `/`),
      n = JSON.parse(atob(e.padEnd(Math.ceil(e.length / 4) * 4, `=`))).sub;
    return typeof n == `string` && n.length > 0 && n.length <= 128 ? n.toLowerCase() : null
  } catch {
    return null
  }
}
var ni = /^sb-([a-z0-9]+)-auth-token(?:-code-verifier)?$/;

function ri(e, t) {
  try {
    if (!e) return;
    let n = new URL(t).hostname.split(`.`)[0]?.toLowerCase(),
      r = [];
    for (let t = 0; t < e.length; t++) {
      let i = e.key(t),
        a = i ? ni.exec(i)?.[1] : void 0;
      i && a && a !== n && r.push(i)
    }
    for (let t of r) e.removeItem(t)
  } catch {}
}
var ii = class {
    estado;
    oyentes = new Set;
    constructor(e) {
      this.estado = e
    }
    get actual() {
      return this.estado
    }
    token() {
      return this.estado.tipo === `conSesion` ? this.estado.token : null
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    poner(e, t) {
      this.estado = e;
      for (let n of this.oyentes) n(e, t)
    }
  },
  ai = class extends ii {
    constructor() {
      super(window.__PR_TOKEN ? {
        tipo: `conSesion`,
        token: window.__PR_TOKEN
      } : {
        tipo: `sinSesion`
      })
    }
    async entrar() {}
    async salir() {
      if (window.__PR_SALIR) window.__PR_SALIR()
    }
  };

function oi() {
  let e = new URL(location.href),
    t = e.searchParams.get(`error_description`) ?? e.searchParams.get(`error`);
  if (t) {
    for (let t of [`error`, `error_code`, `error_description`]) e.searchParams.delete(t);
    return history.replaceState(history.state, ``, e.toString()), M().noSePudoEntrar(t.slice(0, 80))
  }
}

function si() {
  try {
    return localStorage
  } catch {
    return
  }
}
var ci = class extends ii {
  auth;
  constructor(e, t, n) {
    super({
      tipo: `cargando`
    });
    let r = oi();
    ri(si(), e), this.auth = n().then(({
      createClient: n
    }) => {
      let i = n(e, t, {
        auth: {
          flowType: `pkce`,
          persistSession: !0,
          autoRefreshToken: !0,
          detectSessionInUrl: !0
        }
      }).auth;
      return i.onAuthStateChange((e, t) => {
        if (t) {
          let n = e === `TOKEN_REFRESHED` || this.actual.tipo === `conSesion` ? `renovo` : e === `SIGNED_IN` ? `entro` : `inicio`;
          this.poner({
            tipo: `conSesion`,
            token: t.access_token
          }, n)
        } else this.poner({
          tipo: `sinSesion`,
          ...r ? {
            error: r
          } : {}
        }, this.actual.tipo === `conSesion` ? `salio` : `inicio`)
      }), i
    }), this.auth.catch(e => {
      window.PR_CONSOLA.error(`noIngresoCuenta`, null, e), this.poner({
        tipo: `sinSesion`,
        error: M().noSePudoCargarIngreso
      }, `inicio`)
    })
  }
  async entrar(e) {
    let {
      error: t
    } = await (await this.auth).signInWithOAuth({
      provider: e,
      options: {
        redirectTo: `${location.origin}${location.pathname}`
      }
    });
    t && this.poner({
      tipo: `sinSesion`,
      error: M().noSePudoEntrar(t.message.slice(0, 80))
    }, `inicio`)
  }
  async salir() {
    await (await this.auth).signOut({
      scope: `local`
    }), this.poner({
      tipo: `sinSesion`
    }, `salio`)
  }
};

function li(e) {
  return e.supabase ? new ci(e.supabase.url, e.supabase.anonKey, e.supabase.cargar) : new ai
}
var ui = {
    id: `otros`,
    numero: 99,
    get titulo() {
      return C().otras.titulo
    },
    get frase() {
      return C().otras.frase
    }
  },
  di = e => !!e && typeof e == `object` && !Array.isArray(e),
  fi = (e, t = 400) => typeof e == `string` ? e.slice(0, t) : ``;
async function pi() {
  try {
    let e = await fetch(cn(`/catalog.json`));
    if (!e.ok) throw Error(`catalog.json: ${e.status}`);
    return mi(await e.json())
  } catch (e) {
    return window.PR_CONSOLA.warn(`sinCatalogoHabilidades`, null, e), {
      categorias: []
    }
  }
}

function mi(e) {
  let t = di(e) && Array.isArray(e.categorias) ? e.categorias : [],
    n = [];
  for (let e of t) {
    if (!di(e) || typeof e.id != `string` || !Array.isArray(e.movimientos)) continue;
    let t = e.movimientos.filter(e => di(e) && typeof e.id == `string`).map(e => ({
      id: e.id,
      que: fi(e.que),
      cuando: fi(e.cuando)
    }));
    n.push({
      id: e.id.slice(0, 32),
      numero: typeof e.numero == `number` ? e.numero : n.length + 1,
      titulo: fi(e.titulo, 120),
      frase: fi(e.frase),
      movimientos: t
    })
  }
  return {
    categorias: n
  }
}

function hi(e, t) {
  let n = new Set(e),
    r = new Set,
    i = [];
  for (let {
      movimientos: e,
      ...a
    }
    of t.categorias) {
    let t = e.filter(e => n.has(e.id) && !r.has(e.id));
    for (let e of t) r.add(e.id);
    t.length > 0 && i.push({
      categoria: a,
      movimientos: t
    })
  }
  let a = e.filter((t, n) => !r.has(t) && e.indexOf(t) === n);
  return a.length > 0 && i.push({
    categoria: ui,
    movimientos: a.map(e => ({
      id: e,
      que: ``,
      cuando: ``
    }))
  }), i
}

function gi(e) {
  let t = Gt[e];
  if (!t) return null;
  let n = Xt(t);
  return {
    cooldown: t.cooldown,
    pp: t.ppArena,
    aviso: Ot(t),
    cargas: n,
    recarga: n > 1 ? t.recargaS ?? null : null
  }
}
var _i = e => e === `error` ? `alert` : `status`;

function vi(e) {
  let t = k(`div`, {
    class: `aviso ${e.tipo}`,
    role: _i(e.tipo),
    "data-forma": `| /`
  }, k(`span`, {
    class: `marca-aviso`,
    "aria-hidden": `true`
  }), k(`span`, {
    class: `texto-aviso`
  }, e.texto), e.accion ? D(e.accion.texto, e.accion.alTocar, {
    rol: e.tipo === `error` ? `peligro` : `secundario`,
    chico: !0
  }) : null, e.alCerrar ? D(`×`, () => {
    let n = t.parentElement,
      r = t.contains(document.activeElement);
    t.remove(), r && n?.querySelector(`button:not([disabled]), [tabindex]:not([tabindex='-1'])`)?.focus({
      preventScroll: !0
    }), e.alCerrar?.()
  }, {
    rol: `fantasma`,
    etiqueta: w().aviso.cerrar,
    clase: `cerrar-aviso`
  }) : null);
  return t
}
var yi = {
  pendientes: 0,
  fallo: !1,
  alguno: !1
};

function bi(e, t) {
  switch (t) {
    case `envio`:
      return {
        ...e, pendientes: e.pendientes + 1, alguno: !0
      };
    case `ok`:
      return {
        ...e, pendientes: Math.max(0, e.pendientes - 1)
      };
    case `error`:
      return {
        ...e, pendientes: Math.max(0, e.pendientes - 1), fallo: !0
      };
    case `reintento`:
      return {
        ...e, fallo: !1
      }
  }
}

function xi(e) {
  return e.fallo ? `error` : e.pendientes > 0 ? `guardando` : e.alguno ? `guardado` : `nada`
}
var Si = {
  // Nothing saved yet: no text
  get nada() {
    return ``
  },
  get guardando() {
    return w().guardado.guardando
  },
  get guardado() {
    return w().guardado.guardado
  },
  get error() {
    return w().guardado.error
  }
};

function Ci(e, t = `nada`) {
  let n = k(`span`, {
      class: `texto-guardado`
    }),
    r = D(w().guardado.reintentar, e, {
      rol: `fantasma`,
      clase: `reintentar`
    }),
    i = k(`span`, {
      class: `vivo-guardado`,
      role: `status`,
      "aria-live": `polite`
    }, k(`i`, {
      class: `punto-guardado`,
      "aria-hidden": `true`
    }), n),
    a = k(`span`, {
      class: `chip-guardado`
    }, i, r),
    o = t,
    s = e => {
      o = e, a.dataset.estado = e, n.textContent = Si[e], r.hidden = e !== `error`, e === `guardado` ? window.__PR_MENSAJE?.mostrar(a) : window.__PR_MENSAJE?.quitar(a)
    };
  return s(t), {
    el: a,
    get estado() {
      return o
    },
    poner: s
  }
}
var wi = {
  grande: {
    k: 5,
    bola: 5
  },
  chico: {
    k: 2,
    bola: 2
  }
};

function Ti(e) {
  let {
    bola: t
  } = wi[e], n = e => k(`span`, {
    class: `letras`
  }, e), r = k(`span`, {
    class: `o`,
    "aria-hidden": `true`
  }, tr(zn, Zn, t)), i = k(`span`, {
    class: `linea`
  }, n(`P`), r, n(`KE`)), a = k(`span`, {
    class: `linea`
  }, n(`RIVALS`));
  return k(`div`, {
    class: `logo-pt ${e}`,
    role: `img`,
    "aria-label": `PokeRivals`
  }, i, a)
}
var Ei = 3e3,
  Di = () => w().carga.servidorDormido;

// A press that starts on a loading screen and ends after it is gone (the next screen already under the finger or the
// mouse) is not a click: only one that also ends on the loading screen counts (its buttons, like RETRY)
(() => {
  let desdeCarga = !1;
  document.addEventListener(`pointerdown`, e => {
    desdeCarga = e.target instanceof Element && !!e.target.closest(`.carga`)
  }, !0), document.addEventListener(`click`, e => {
    if (!desdeCarga || !e.isTrusted) return;
    desdeCarga = !1, e.target instanceof Element && e.target.closest(`.carga`) || (e.preventDefault(), e.stopPropagation())
  }, !0)
})();

function Oi(e, t = null) {
  let n = k(`p`, {
      class: `estado-carga`,
      role: `status`
    }),
    r = k(`p`, {
      class: `demora-carga`
    }),
    i = k(`p`, {
      class: `detalle-carga`
    }),
    a = k(`div`, {
      class: `pie-carga`
    }),
    o = k(`div`, {
      class: `escenario carga`
    }, _t(), k(`div`, {
      class: `caja-carga propio`,
      "data-forma": `/32 /32`
    }, Ti(`grande`), n, r, i, a)),
    s, c = (e, i = t) => {
      n.textContent = e, r.textContent = ``, clearTimeout(s), i && (s = setTimeout(() => {
        r.textContent = i
      }, Ei))
    };
  return c(e), {
    el: o,
    estado: c,
    detalle: e => {
      i.textContent = e
    },
    error: (e, t, i) => {
      clearTimeout(s), n.textContent = ``, r.textContent = ``;
      let c = D(w().carga.reintentar, t, {
        rol: `primario`,
        tecla: `principal`
      });
      o.prTeclas || (o.prTeclas = !0, o.addEventListener(`keydown`, e => {
        a.querySelector(`.acciones-carga`) && (PRk().principal(e, () => a.querySelector(`.acciones-carga .btn-principal, .acciones-carga button`)?.click()) || PRk().es(e, `volver`) && a.querySelectorAll(`.acciones-carga button`)[1]?.click())
      }));
      a.replaceChildren(vi({
        tipo: `error`,
        texto: e
      }), k(`div`, {
        class: `acciones-carga`
      }, c, i ? D(w().carga.volver, i, {
        tecla: `volver`
      }) : null)), o.isConnected && E(o), queueMicrotask(() => c.focus({
        preventScroll: !0
      }))
    },
    soltar: () => clearTimeout(s)
  }
}
var ki = Object.keys(Gt),
  Ai = ki.filter(e => !Gt[e]?.apoyo);

function ji(e, t, n) {
  // Gigamax: the same move set as its normal form (its manifest HP are doubled only for the Pokédex)
  e.endsWith(`-gmax`) && (e = e.slice(0, -5), t = t?.stats ? {
    ...t,
    stats: {
      ...t.stats,
      ps: t.stats.ps / 2
    }
  } : t);
  let r = en[e];
  return r ? r.map(e => ({
    id: e,
    hueco: `a-mano`
  })) : tn(t ?? {
    tipos: [],
    stats: {
      ps: 1,
      ataque: 1,
      defensa: 1,
      ataqueEspecial: 1,
      defensaEspecial: 1,
      velocidad: 1
    },
    arquetipo: `bruiser`
  }, n, Ai)
}

// From the middle of a frame to the middle of what is drawn in it, and the size of that (px of the sprite). Measured once
// per frame
var drawingOffsets = new WeakMap;

function drawingOffset(texture) {
  let found = drawingOffsets.get(texture);
  if (found) return found;
  found = { x: 0, y: 0, width: texture.frame.width, height: texture.frame.height };
  try {
    let { x: e, y: t, width: n, height: r } = texture.frame,
      canvas = document.createElement(`canvas`);
    canvas.width = n, canvas.height = r;
    let g = canvas.getContext(`2d`, { willReadFrequently: !0 });
    g.drawImage(texture.source.resource, e, t, n, r, 0, 0, n, r);
    let px = g.getImageData(0, 0, n, r).data,
      left = n, right = -1, top = r, bottom = -1;
    for (let y = 0; y < r; y++)
      for (let x = 0; x < n; x++) px[(y * n + x) * 4 + 3] > 100 && (left = Math.min(left, x), right = Math.max(right, x), top = Math.min(top, y), bottom = y);
    right >= 0 && (found = { x: (left + right + 1 - n) / 2, y: (top + bottom + 1 - r) / 2, width: right + 1 - left, height: bottom + 1 - top })
  } catch {}
  return drawingOffsets.set(texture, found), found
}

// HP bar just above the drawn sprite: top of the idle frame over the feet (unscaled px)
function altoDelSprite(data, anim) {
  let s = anim?.sombra?.[0]?.[0],
    pies = s && s.length === 2 ? s[1] ?? 0 : data.pies;
  return anim?.frameAlto ? anim.frameAlto / 2 + pies : data.altoPx ?? data.pies
}
function barraSobreElSprite(actor, data, anim) {
  actor.altoBarra = altoDelSprite(data, anim), actor.tamBarra = actor.sizeFactor || 1;
  return -Math.round(actor.altoBarra * actor.tamBarra) - 8
}
function Mi(e, t, n) {
  return ji(e, t, n).map(e => e.id)
}
var Fi = 16777215,
  Ii = 9079450,
  Li = 30,
  Ri = 16742938,
  zi = 10479871,
  Bi = 16765503,
  Vi = 12174032,
  Hi = 16748518,
  Ui = 11820287,
  Wi = 16766719,
  qi = 11056383,
  Ji = class extends Ar {
    container = new Br;
    sheets;
    sprite = new Vr;
    shadow = new Vr;
    // Its size on the ground, in px of the sprite
    shadowSize = [10, 4];
    bars = new $r;
    // Side mark over the bar when two of the same species are on the field (battle-scene.js marcarIguales)
    marca = new PlayerMark;
    barTop;
    // Bar height over the sprite and the size it was measured at: it follows the size while it grows (Dynamax)
    altoBarra;
    tamBarra;
    tintLeft = 0;
    lastCamX = 0;
    feetOffset = {
      x: 0,
      y: 0
    };
    squash = {
      x: 1,
      y: 1
    };
    cuadro = t.EMPTY;
    // How much its jump sheet already lifts the body in this frame (px of the sprite): the jump's height is altura, not both
    drawnRise = 0;
    sumergido = 0;
    recortes = new Map;
    barsKey = ``;
    vidaConAlarma = !0;
    constructor(e, t, n, r, i) {
      super(e, t, r, i), this.sheets = n;
      let a = t.animaciones[this.idleName];
      this.barTop = barraSobreElSprite(this, t, a);
      this.shadow.anchor.set(.5), this.measureShadow(), this.sprite.anchor.set(.5, .5), this.container.addChild(this.shadow, this.sprite, this.bars, this.marca.container), this.refreshTexture(), this.drawBars()
    }
    measureShadow() {
      let t = this.data;
      this.shadowSize = t.sombraPx && t.sombraPx.length === 2 && (t.sombraPx[0] ?? 0) > 0 ? t.sombraPx : [10 + t.sombra * 6, 4 + t.sombra * 2], this.drawShadow()
    }
    // Smaller the higher it is: another texture and not a scale, so its dots stay the size of the sprite's px
    drawShadow() {
      let n = Math.max(.35, 1 - this.altura / 120);
      this.shadow.texture = shadowTexture(this.shadowSize[0] * n, this.shadowSize[1] * n)
    }
    // The mark goes where the bar goes (which is a Graphics and cannot hold children in PixiJS 8): same place, size and visibility
    seguirBarra() {
      let b = this.bars;
      this.marca?.follow(b.x, b.y + this.barTop * b.scale.y, b.scale.x, b.visible)
    }
    // 1: your side (P1), 2: the rivals (P2), 0: none
    ponerMarca(n) {
      n !== this.marca.side && (this.marca.side = n, this.seguirBarra())
    }
    // Over the feet: unlike spriteScreenCenter, its x does not change with each frame of the animation. A shape drawn around the
    // body or in front of it (slashes, kicks) goes here, or it would jump back at the hit
    get bodyScreenPoint() {
      let p = {
          x: this.container.x,
          y: this.container.y + this.sprite.y * this.container.scale.y
        },
        d = this.__dinamax;
      // Dynamax: how many times bigger it is now and where its bar is, for the messages over it (floatingText, battle-scene.js)
      return d?.sizeBase > 0 && (p.growth = this.sizeFactor / d.sizeBase, p.top = this.barScreenAnchor.y), p
    }
    // The middle of its drawing. bodyScreenPoint is the middle of its frame, which has room above: in most of them it falls near
    // the feet
    get bodyCenter() {
      let e = this.spriteScreenCenter,
        t = drawingOffset(this.cuadro),
        n = this.renderScale;
      return {
        x: e.x + t.x * n.x,
        y: e.y + t.y * n.y
      }
    }
    // Half the width of its drawing, on screen
    get bodyHalfWidth() {
      return drawingOffset(this.cuadro).width * Math.abs(this.renderScale.x) / 2
    }
    get spriteScreenCenter() {
      return {
        x: this.container.x + this.sprite.x * this.container.scale.x,
        y: this.container.y + this.sprite.y * this.container.scale.y
      }
    }
    get barScreenAnchor() {
      let e = this.container,
        t = e.scale.x * this.bars.scale.x;
      return {
        x: e.x + Li / 2 * t,
        y: e.y + e.scale.y * (this.bars.y + this.bars.scale.y * this.barTop),
        scale: t,
        visible: e.visible && this.bars.visible
      }
    }
    get feetScreenPoint() {
      return {
        x: this.container.x,
        y: this.container.y
      }
    }
    get depthScale() {
      return this.container.scale.x
    }
    get renderScale() {
      return {
        x: this.container.scale.x * this.sprite.scale.x,
        y: this.container.scale.y * this.sprite.scale.y
      }
    }
    // Standing still: the first frame of the touch bench's and the HUD's portraits
    get stillTexture() {
      let e = this.sheets[this.idleName];
      return (e?.[(this.data.animaciones[this.idleName]?.filas ?? 1) > 1 ? hp.propio : 0] ?? e?.[0])?.[0] ?? this.cuadro
    }
    get currentTexture() {
      return this.cuadro
    }
    flashTint(e, t) {
      this.isFainted || Or(`tinte`, () => {
        this.sprite.tint = t > 0 ? e : Fi, this.tintLeft = Math.max(0, t)
      })
    }
    alVelarse(e) {
      Or(`niebla`, () => void(this.container.renderable = e === `nitido`))
    }
    // conBarra: the HP bar and the shadow go too (the recall beam; the frame update reads barraOculta); showing
    // again always brings them back
    setHidden(e, conBarra = !1) {
      Or(`ocultar`, () => void(this.sprite.visible = !e, (conBarra || !e) && (this.barraOculta = e)))
    }
    setSquash(e, t = 1) {
      Or(`aplastar`, () => {
        this.squash = {
          x: t,
          y: e
        }, this.sprite.scale.set(t, e), this.placeSprite()
      })
    }
    alDebilitarse() {
      Or(`debilitado`, () => {
        this.sprite.tint = Ii, this.tintLeft = 0
      })
    }
    alQuitarTinte() {
      Or(`tinte`, () => void(this.sprite.tint = Fi))
    }
    alMostrarse(e) {
      Or(`mostrar`, () => void(this.container.visible = e))
    }
    placeSprite() {
      this.sprite.x = this.feetOffset.x * this.squash.x, this.sprite.y = (this.feetOffset.y + this.drawnRise) * this.squash.y - this.altura, this.bars.y = -this.altura + this.barTop * (this.squash.y - 1) - (this.altoBarra ?? 0) * (1 - (this.tamBarra ?? 1) / (this.sizeFactor || 1)), this.seguirBarra()
    }
    sumergir(e) {
      let n = Math.min(1, Math.max(0, e));
      n !== this.sumergido && this.recortes.clear(), this.sumergido = n
    }
    get bajoElAgua() {
      return this.sumergido > 0 && this.estado === `suelo` && this.altura <= 0
    }
    get lineaDeFlotacion() {
      return Math.round(this.sumergido * (this.data.altoPx ?? this.data.pies * 2))
    }
    recorte(n) {
      let r = this.recortes.get(n);
      if (r) return r;
      let i = n.frame,
        a = i.height / 2 - this.feetOffset.y,
        o = Math.max(1, Math.min(i.height, Math.round(a - this.lineaDeFlotacion))),
        s = new t({
          source: n.source,
          frame: new e(i.x, i.y, i.width, o),
          orig: new e(0, 0, i.width, i.height),
          trim: new e(0, 0, i.width, o)
        });
      return this.recortes.set(n, s), s
    }
    aplicarAgua() {
      let e = this.bajoElAgua,
        t = e ? this.recorte(this.cuadro) : this.cuadro;
      this.sprite.texture !== t && (this.sprite.texture = t), this.shadow.alpha = this.estado === `subsuelo` || e || this.barraOculta ? 0 : 1
    }
    destroy() {
      for (let e of this.recortes.values()) e.destroy(!1);
      this.recortes.clear(), this.container.destroy({
        children: !0
      })
    }
    faceToward(e) {
      let t = this.bodyScreenPoint,
        n = Mr(e.x - t.x, e.y - t.y);
      n !== null && (this.direction = n, this.refreshTexture())
    }
    update(e) {
      this.tintLeft > 0 && (this.tintLeft -= e / 60, this.tintLeft <= 0 && !this.isFainted && this.alQuitarTinte()), super.update(e)
    }
    applyProjection(e) {
      this.lastCamX = e;
      let t = Ft(this.x, this.z, e);
      this.container.position.set(toSceneGrid(t.sx), toSceneGrid(t.sy)), this.container.scale.set(t.scale * this.sizeFactor), this.bars.scale.set(1 / this.sizeFactor), this.container.zIndex = -this.z, this.placeSprite(), this.bars.visible = this.estado !== `subsuelo` && !this.barraOculta, this.seguirBarra(), this.drawShadow(), this.aplicarAgua()
    }
    reproject() {
      this.applyProjection(this.lastCamX)
    }
    refreshTexture() {
      Or(`cuadroDeLaHoja`, () => this.cuadroDeLaHoja())
    }
    transformarEn(e) {
      let t = this.data,
        n = e.data;
      this.data = {
        ...n,
        nombre: t.nombre,
        clave: t.clave,
        dex: t.dex,
        stats: t.stats,
        tipos: t.tipos
      }, this.sheets = e.sheets, this.names = e.names, this.idleName = e.idleName, this.sizeFactor = e.sizeFactor, this.alcanceFactor = e.alcanceFactor, this.radioDeGolpe = e.radioDeGolpe, this.recortes.clear();
      let r = n.animaciones[this.idleName];
      this.barTop = barraSobreElSprite(this, n, r), this.measureShadow();
      // Cloning moves: slice() shared objects with the source (Imposter / Transform /
      // mega) and Sheer Force, Serene Grace or Gas also mutated the rival's.
      let PC = typeof window != `undefined` && window.__PR_PASIVAS_COMBATE, movesSrc = e.moves || [];
      this.setMoves(PC && PC.clonarMovimientos ? PC.clonarMovimientos(movesSrc) : movesSrc.slice()), this.anim = {
        ...this.anim,
        nombre: this.idleName,
        loop: !0,
        frame: 0,
        tick: 0,
        turn: void 0,
        done: !1
      }, this.barsKey = ``, this.refreshTexture(), this.drawBars()
    }
    cuadroDeLaHoja() {
      let e = this.data.animaciones[this.anim.nombre],
        t = this.sheets[this.anim.nombre];
      if (!e || !t) return;
      let n = Lr(e, this.drawnDirection),
        r = t[n]?.[this.anim.frame];
      r && (this.cuadro = r);
      this.drawnRise = r && this.playingJump ? riseOf(t[n][0], r, this.isJumping) : 0;
      let i = e.sombra?.[n]?.[this.anim.frame];
      this.feetOffset = i && i.length === 2 ? {
        x: -(i[0] ?? 0),
        y: -(i[1] ?? 0)
      } : {
        x: 0,
        y: -this.data.pies
      }, this.aplicarAgua(), this.placeSprite()
    }
    drawBars() {
      Or(`barras`, () => this.dibujarBarras())
    }
    dibujarBarras() {
      let e = this.shownHp / this.maxHp,
        t = this.poisonWasGrave,
        n = `${+!!this.vidaConAlarma}|${Math.round(e*60)}|${Math.round(this.energia*20)}|${+!!this.isBurned}|${+!!this.isGmax}|${this.isPoisoned?t?2:1:0}|${+!!this.isFrozen}|${+!!this.isParalyzed}|${+!!this.isConfused}|${+!!this.isAsleep}|${window.__PR_EFECTOS?.clave?.(this)??``}|${this.stageCount}`;
      if (n === this.barsKey) return;
      this.barsKey = n;
      let r = this.bars;
      r.clear(), r.rect(-16, this.barTop - 1, 32, 6).fill({
        color: 0,
        alpha: .7
      });
      let i = wr[Cr(e, this.vidaConAlarma)];
      r.rect(-15, this.barTop, Math.max(0, Math.round(Li * e)), 3).fill(i), r.rect(-15, this.barTop + 3, Math.max(0, Math.round(Li * this.energia)), 1).fill(8255999), [this.isBurned && Ri, this.isGmax && 14100991, this.isPoisoned && Ui, this.isFrozen && zi, this.isParalyzed && Bi, this.isConfused && Hi, this.isAsleep && qi, ...(window.__PR_EFECTOS?.cuadritos?.(this) ?? []), this.stageCount > 0 && Vi, /* Analytic: now in the fist chip (effect-icons.js) */].filter(e => typeof e == `number` || e && typeof e.color == `number`).forEach((e, n) => {
        // Other timed effects (effect-icons.js): { color, centro }; Taunt and Cute Charm are among them now
        let c = typeof e == `number` ? null : e;
        c && (e = c.color);
        let i = -21 - n * 5;
        r.rect(i, this.barTop - 1, 4, 4).fill(e);
        let a = e === Ui && t ? Wi : c?.centro ?? -1;
        a >= 0 && r.rect(i + 1, this.barTop, 2, 2).fill(a)
      })
    }
  },
  Yi = [`Idle`, `Walk`, `Hurt`, `Sleep`, `Attack`];

function Xi(e, t = []) {
  let n = [];
  for (let r of [...Yi, ...t]) {
    let t = dn(e, r);
    t && !n.includes(t) && n.push(t)
  }
  return n
}

function Zi(e) {
  let t = Object.assign(Object.create(null), e.eager),
    n = new Map,
    r = new Set,
    i = !1,
    a = a => {
      if (i || n.has(a) || r.has(a)) return;
      let o = e.load(a).then(n => {
        i ? e.discard(n) : t[a] = n
      }, t => {
        r.add(a), i || e.onError?.(a, t)
      });
      n.set(a, o)
    },
    o = {};
  for (let [t, n] of Object.entries(e.eager)) o[t] = n;
  for (let n of e.lazy) Object.hasOwn(o, n) || Object.defineProperty(o, n, {
    enumerable: !1,
    get() {
      let r = t[n];
      return r === void 0 ? (a(n), e.fallback(t)) : r
    }
  });
  return {
    frames: o,
    loaded: () => Object.keys(t),
    settle: async () => {
      await Promise.all(n.values())
    },
    close: () => {
      i = !0
    }
  }
}
var Qi = new Map;

function $i(e) {
  return Qi.get(e)
}
var ea = $i;

function ta(e) {
  ea = e
}

function na(e) {
  return ea(e)
}
var ra = {
  "shadow-ball": () => S(() => import(`/js/attacks/shadow-ball.js`).then(N), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26])),
  outrage: () => S(() => import(`/js/attacks/outrage.js`).then(N), __vite__mapDeps([27, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 28, 29, 30, 31, 32, 33])),
  fly: () => S(() => import(`/js/attacks/fly.js`).then(N), __vite__mapDeps([34, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 23, 35, 36, 37, 38, 39, 31, 40])),
  dig: () => S(() => import(`/js/attacks/dig.js`).then(N), __vite__mapDeps([41, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 43, 44, 45, 46, 47])),
  earthquake: () => S(() => import(`/js/attacks/earthquake.js`).then(N), __vite__mapDeps([48, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 18, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 17, 49, 50, 51, 52, 53, 54, 55])),
  "iron-tail": () => S(() => import(`/js/attacks/iron-tail.js`).then(N), __vite__mapDeps([56, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 57])),
  waterfall: () => S(() => import(`/js/attacks/waterfall.js`).then(N), __vite__mapDeps([58, 11, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 59, 18, 14, 15, 16, 19, 20, 21, 22, 17, 60, 61, 47, 62, 63, 26])),
  flamethrower: () => S(() => import(`/js/attacks/flamethrower.js`).then(N), __vite__mapDeps([64, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 19, 18, 14, 15, 16, 20, 21, 22, 17, 65, 42, 57, 47, 24, 33, 29])),
  "flare-blitz": () => S(() => import(`/js/attacks/flare-blitz.js`).then(N), __vite__mapDeps([66, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 65, 57, 47, 24, 33, 29, 67, 23, 31, 68, 69, 70, 71, 18, 20, 72, 32])),
  "ice-beam": () => S(() => import(`/js/attacks/ice-beam.js`).then(N), __vite__mapDeps([73, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 74, 30, 31, 29, 69, 24, 65, 57, 47, 33, 75, 76, 77, 78, 79])),
  "ice-punch": () => S(() => import(`/js/attacks/ice-punch.js`).then(N), __vite__mapDeps([80, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 22, 17, 19, 57, 81, 82, 74, 42, 83, 18, 20, 21])),
  "fire-punch": () => S(() => import(`/js/attacks/fire-punch.js`).then(N), __vite__mapDeps([84, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 85, 57, 81, 86, 83, 18, 14, 15, 16, 20, 21, 72, 33, 29, 87, 47, 88, 89, 31, 90, 32])),
  "thunder-punch": () => S(() => import(`/js/attacks/thunder-punch.js`).then(N), __vite__mapDeps([91, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 92, 14, 15, 16, 93, 94, 47, 31, 95, 85, 57, 81, 86, 83, 18, 20, 21, 96, 30, 29, 88, 33, 89, 90])),
  "fire-blast": () => S(() => import(`/js/attacks/fire-blast.js`).then(N), __vite__mapDeps([97, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 98, 99, 31, 33, 29, 72, 87, 47])),
  thunderbolt: () => S(() => import(`/js/attacks/thunderbolt.js`).then(N), __vite__mapDeps([100, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 93, 92, 94, 47, 31, 101, 59, 18, 20, 102, 103, 55])),
  thunder: () => S(() => import(`/js/attacks/thunder.js`).then(N), __vite__mapDeps([104, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 93, 92, 31, 94, 47, 59, 18, 20, 102, 103, 55])),
  "flash-cannon": () => S(() => import(`/js/attacks/flash-cannon.js`).then(N), __vite__mapDeps([105, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 55, 30, 29, 69, 24, 65, 57, 47, 33, 75, 76, 77, 106])),
  scald: () => S(() => import(`/js/attacks/scald.js`).then(N), __vite__mapDeps([107, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 47, 31, 30, 29, 69, 24, 65, 57, 33, 75, 76, 77])),
  "rock-slide": () => S(() => import(`/js/attacks/rock-slide.js`).then(N), __vite__mapDeps([108, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 109, 110, 43, 44, 45, 46, 47, 111, 112])),
  "drill-peck": () => S(() => import(`/js/attacks/drill-peck.js`).then(N), __vite__mapDeps([113, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 18, 14, 15, 16, 20, 21, 22, 23, 42, 45, 68, 69, 24, 65, 57, 47, 33, 29])),
  surf: () => S(() => import(`/js/attacks/surf.js`).then(N), __vite__mapDeps([114, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 47, 115, 18, 19, 20, 21, 22, 17, 116, 101, 117, 118, 77, 63, 26, 61, 62])),
  psychic: () => S(() => import(`/js/attacks/psychic.js`).then(N), __vite__mapDeps([119, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 120, 42, 93, 121, 122, 59, 18, 20, 123])),
  "mega-drain": () => S(() => import(`/js/attacks/mega-drain.js`).then(N), __vite__mapDeps([124, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 125, 14, 15, 16, 21, 42, 93, 92, 24, 126])),
  "sludge-bomb": () => S(() => import(`/js/attacks/sludge-bomb.js`).then(N), __vite__mapDeps([127, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 128, 42, 47, 129, 118, 130, 131, 18, 19, 20, 22, 17, 132, 29, 133, 31])),
  "poison-jab": () => S(() => import(`/js/attacks/poison-jab.js`).then(N), __vite__mapDeps([134, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 128, 42, 47, 69, 24, 65, 57, 33, 29, 135, 18, 14, 15, 16, 20, 21, 136, 137])),
  "sucker-punch": () => S(() => import(`/js/attacks/sucker-punch.js`).then(N), __vite__mapDeps([138, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110, 57, 81, 55, 90, 31, 139, 140, 47])),
  "dragon-tail": () => S(() => import(`/js/attacks/dragon-tail.js`).then(N), __vite__mapDeps([141, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 57, 142, 143, 93, 31])),
  crunch: () => S(() => import(`/js/attacks/crunch.js`).then(N), __vite__mapDeps([144, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 145, 146, 42])),
  "u-turn": () => S(() => import(`/js/attacks/u-turn.js`).then(N), __vite__mapDeps([147, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 67, 23, 31, 29, 33, 68, 42, 69, 24, 65, 57, 47, 148])),
  "dazzling-gleam": () => S(() => import(`/js/attacks/dazzling-gleam.js`).then(N), __vite__mapDeps([149, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 47, 24, 150, 151])),
  "x-scissor": () => S(() => import(`/js/attacks/x-scissor.js`).then(N), __vite__mapDeps([152, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 69, 42, 24, 65, 57, 47, 33, 29, 135, 18, 14, 15, 16, 20, 21, 136])),
  "air-slash": () => S(() => import(`/js/attacks/air-slash.js`).then(N), __vite__mapDeps([153, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 109, 110, 37, 36])),
  teleport: () => S(() => import(`/js/attacks/teleport.js`).then(N), __vite__mapDeps([154, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 120, 155, 42, 47, 122, 131, 18, 14, 15, 16, 19, 20, 21, 22, 17])),
  "brick-break": () => S(() => import(`/js/attacks/brick-break.js`).then(N), __vite__mapDeps([156, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 69, 42, 24, 65, 57, 47, 33, 29, 157, 31, 158, 159])),
  "hyper-beam": () => S(() => import(`/js/attacks/hyper-beam.js`).then(N), __vite__mapDeps([160, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 161, 162, 163, 15, 16, 18, 14, 19, 20, 21, 22, 17, 109, 110, 42, 55, 69, 24, 65, 57, 47, 33, 29, 75, 76, 77, 164, 96, 31, 30])),
  superpower: () => S(() => import(`/js/attacks/superpower.js`).then(N), __vite__mapDeps([165, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 22, 19, 86, 166, 89, 31, 90, 167, 47, 68, 42, 69, 24, 65, 57, 33, 29, 135, 18, 14, 15, 16, 20, 21])),
  "circle-throw": () => S(() => import(`/js/attacks/circle-throw.js`).then(N), __vite__mapDeps([168, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 86, 166, 89, 31, 90, 158, 157, 142, 135, 18, 14, 15, 16, 20, 21])),
  lick: () => S(() => import(`/js/attacks/lick.js`).then(N), __vite__mapDeps([169, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 69, 42, 24, 65, 57, 47, 33, 29, 122, 135, 18, 14, 15, 16, 20, 21, 136])),
  psybeam: () => S(() => import(`/js/attacks/psybeam.js`).then(N), __vite__mapDeps([170, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 30, 29, 69, 24, 65, 57, 47, 33, 75, 122, 76, 77])),
  "poison-sting": () => S(() => import(`/js/attacks/poison-sting.js`).then(N), __vite__mapDeps([171, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 18, 14, 15, 16, 20, 21, 22, 128, 42, 47, 69, 24, 65, 57, 33, 29, 117, 137])),
  acid: () => S(() => import(`/js/attacks/acid.js`).then(N), __vite__mapDeps([172, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 18, 14, 15, 16, 20, 21, 22, 128, 42, 47, 65, 57, 24, 33, 29])),
  "razor-leaf": () => S(() => import(`/js/attacks/razor-leaf.js`).then(N), __vite__mapDeps([173, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 126, 93, 37, 174])),
  "power-whip": () => S(() => import(`/js/attacks/power-whip.js`).then(N), __vite__mapDeps([175, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 126, 93, 176, 174, 177, 150, 178, 29, 101])),
  "solar-beam": () => S(() => import(`/js/attacks/solar-beam.js`).then(N), __vite__mapDeps([179, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 30, 29, 69, 24, 65, 57, 47, 33, 75, 174, 76, 77, 164, 96])),
  "double-edge": () => S(() => import(`/js/attacks/double-edge.js`).then(N), __vite__mapDeps([180, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 181, 23, 68, 42, 69, 24, 65, 57, 47, 33, 29, 96, 31, 30])),
  headbutt: () => S(() => import(`/js/attacks/headbutt.js`).then(N), __vite__mapDeps([182, 135, 1, 18, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 17, 183, 109, 110, 184, 42, 68, 69, 24, 65, 57, 47, 33, 29, 185, 186, 136])),
  "body-slam": () => S(() => import(`/js/attacks/body-slam.js`).then(N), __vite__mapDeps([187, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 186, 185])),
  "quick-attack": () => S(() => import(`/js/attacks/quick-attack.js`).then(N), __vite__mapDeps([188, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 189, 31, 68, 42, 69, 24, 65, 57, 47, 33, 29, 185, 186, 40])),
  "extreme-speed": () => S(() => import(`/js/attacks/extreme-speed.js`).then(N), __vite__mapDeps([190, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 189, 31, 68, 42, 69, 24, 65, 57, 47, 33, 29, 185, 186, 40])),
  "tri-attack": () => S(() => import(`/js/attacks/tri-attack.js`).then(N), __vite__mapDeps([191, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 18, 14, 15, 16, 20, 21, 22, 42, 33, 29])),
  gust: () => S(() => import(`/js/attacks/gust.js`).then(N), __vite__mapDeps([192, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 193, 42, 194, 31])),
  protect: () => S(() => import(`/js/attacks/protect.js`).then(N), __vite__mapDeps([195, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110])),
  substitute: () => S(() => import(`/js/attacks/substitute.js`).then(N), __vite__mapDeps([196, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110, 197, 120])),
  counter: () => S(() => import(`/js/attacks/counter.js`).then(N), __vite__mapDeps([198, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 199, 18, 14, 15, 16, 20, 21, 120, 109, 110, 42, 47, 86, 166, 89, 31, 90, 158, 157, 200, 201, 164])),
  "mirror-coat": () => S(() => import(`/js/attacks/mirror-coat.js`).then(N), __vite__mapDeps([202, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 199, 18, 14, 15, 16, 20, 21, 120, 109, 110, 42, 47, 86, 166, 89, 31, 90, 158, 157, 200, 201, 164])),
  roar: () => S(() => import(`/js/attacks/roar.js`).then(N), __vite__mapDeps([203, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 204, 18, 14, 15, 16, 20, 21, 42, 205, 47, 31, 200, 201, 142])),
  whirlwind: () => S(() => import(`/js/attacks/whirlwind.js`).then(N), __vite__mapDeps([206, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 204, 18, 14, 15, 16, 20, 21, 42, 205, 47, 31, 200, 201, 142])),
  roost: () => S(() => import(`/js/attacks/roost.js`).then(N), []),
  recover: () => S(() => import(`/js/attacks/recover.js`).then(N), __vite__mapDeps([209, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 208, 18, 14, 15, 16, 20, 21, 42, 31])),
  "swords-dance": () => S(() => import(`/js/attacks/swords-dance.js`).then(N), __vite__mapDeps([210, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47])),
  "bulk-up": () => S(() => import(`/js/attacks/bulk-up.js`).then(N), __vite__mapDeps([214, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47])),
  "calm-mind": () => S(() => import(`/js/attacks/calm-mind.js`).then(N), __vite__mapDeps([215, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47])),
  agility: () => S(() => import(`/js/attacks/agility.js`).then(N), __vite__mapDeps([216, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47])),
  crabhammer: () => S(() => import(`/js/attacks/crabhammer.js`).then(N), __vite__mapDeps([217, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 109, 110, 47, 69, 42, 24, 65, 57, 33, 29, 157, 31, 218, 219])),
  "ice-shard": () => S(() => import(`/js/attacks/ice-shard.js`).then(N), __vite__mapDeps([220, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 81, 82, 74, 42, 78, 29])),
  blizzard: () => S(() => import(`/js/attacks/blizzard.js`).then(N), __vite__mapDeps([221, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 74, 78, 29, 222, 31])),
  "rock-throw": () => S(() => import(`/js/attacks/rock-throw.js`).then(N), __vite__mapDeps([223, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 42, 43, 44, 45, 46, 47, 129, 118, 130, 131, 18, 19, 20, 22, 17, 112])),
  "dark-pulse": () => S(() => import(`/js/attacks/dark-pulse.js`).then(N), __vite__mapDeps([224, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110, 90, 31, 225, 47, 139])),
  "dragon-pulse": () => S(() => import(`/js/attacks/dragon-pulse.js`).then(N), __vite__mapDeps([226, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 75, 76, 77, 227, 42, 69, 24, 65, 57, 47, 33, 29, 164, 28, 30, 31, 143, 93])),
  moonblast: () => S(() => import(`/js/attacks/moonblast.js`).then(N), __vite__mapDeps([228, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 47, 36, 37, 69, 24, 65, 57, 33, 29, 229, 31, 151, 150, 230])),
  "play-rough": () => S(() => import(`/js/attacks/play-rough.js`).then(N), __vite__mapDeps([231, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 232, 101, 151, 150])),
  "bug-buzz": () => S(() => import(`/js/attacks/bug-buzz.js`).then(N), __vite__mapDeps([233, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 24, 201, 200, 205, 47, 31, 234])),
  "stealth-rock": () => S(() => import(`/js/attacks/stealth-rock.js`).then(N), __vite__mapDeps([235, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 109, 110, 42, 43, 45, 44, 130, 131, 18, 19, 20, 22, 17, 236])),
  reflect: () => S(() => import(`/js/attacks/reflect.js`).then(N), __vite__mapDeps([237, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 238, 109, 110])),
  "light-screen": () => S(() => import(`/js/attacks/light-screen.js`).then(N), __vite__mapDeps([239, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 238, 109, 110])),
  "sleep-powder": () => S(() => import(`/js/attacks/sleep-powder.js`).then(N), __vite__mapDeps([240, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 241, 59, 18, 14, 15, 16, 20, 21, 242, 109, 110, 42, 243, 47])),
  "leech-seed": () => S(() => import(`/js/attacks/leech-seed.js`).then(N), __vite__mapDeps([244, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110, 42, 93, 24, 126])),
  haze: () => S(() => import(`/js/attacks/haze.js`).then(N), __vite__mapDeps([245, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 109, 110, 42, 59, 18, 14, 15, 16, 20, 21, 243, 47])),
  "thunder-wave": () => S(() => import(`/js/attacks/thunder-wave.js`).then(N), __vite__mapDeps([246, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 92, 14, 15, 16, 93, 95, 94, 47, 31, 247, 18, 20, 21, 65, 57, 24, 33, 29, 98])),
  "will-o-wisp": () => S(() => import(`/js/attacks/will-o-wisp.js`).then(N), __vite__mapDeps([248, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 92, 14, 15, 16, 93, 247, 18, 20, 21, 65, 57, 47, 24, 33, 29, 98, 99, 31, 72])),
  taunt: () => S(() => import(`/js/attacks/taunt.js`).then(N), __vite__mapDeps([249, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 92, 14, 15, 16, 42, 93, 250, 247, 18, 20, 21, 65, 57, 47, 24, 33, 29, 98, 225, 31])),
  toxic: () => S(() => import(`/js/attacks/toxic.js`).then(N), __vite__mapDeps([251, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 92, 14, 15, 16, 42, 93, 128, 47, 247, 18, 20, 21, 65, 57, 24, 33, 29, 98])),
  "wild-charge": () => S(() => import(`/js/attacks/wild-charge.js`).then(N), __vite__mapDeps([252, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 253, 93, 92, 42, 95, 94, 47, 31, 68, 69, 24, 65, 57, 33, 29, 254])),
  "supercell-slam": () => S(() => import(`/js/attacks/supercell-slam.js`).then(N), __vite__mapDeps([255, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 109, 110, 93, 94, 47, 31, 95, 254, 42, 92])),
  discharge: () => S(() => import(`/js/attacks/discharge.js`).then(N), __vite__mapDeps([256, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 93, 92, 42, 94, 47, 31, 95, 254])),
  "raging-bull": () => S(() => import(`/js/attacks/raging-bull.js`).then(N), []),
  "liquidation": () => S(() => import(`/js/attacks/liquidation.js`).then(N), []),
  "wave-crash": () => S(() => import(`/js/attacks/wave-crash.js`).then(N), []),
  "aqua-jet": () => S(() => import(`/js/attacks/aqua-jet.js`).then(N), __vite__mapDeps([257, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 148, 258, 67, 23, 31, 29, 33, 218, 68, 42, 69, 24, 65, 57, 47, 219])),
  dive: () => S(() => import(`/js/attacks/dive.js`).then(N), __vite__mapDeps([259, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 47, 218, 219, 31, 62])),
  "flip-turn": () => S(() => import(`/js/attacks/flip-turn.js`).then(N), __vite__mapDeps([260, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 148, 258, 67, 23, 31, 29, 33, 218, 68, 42, 69, 24, 65, 57, 47, 219])),
  "icy-wind": () => S(() => import(`/js/attacks/icy-wind.js`).then(N), __vite__mapDeps([261, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 74, 47, 118])),
  bulldoze: () => S(() => import(`/js/attacks/bulldoze.js`).then(N), __vite__mapDeps([262, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 47, 118])),
  "rock-tomb": () => S(() => import(`/js/attacks/rock-tomb.js`).then(N), __vite__mapDeps([263, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 43, 45, 44, 118, 46, 47, 111])),
  "flame-charge": () => S(() => import(`/js/attacks/flame-charge.js`).then(N), __vite__mapDeps([264, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 67, 23, 31, 29, 33, 68, 69, 24, 65, 57, 47, 70, 71, 18, 20, 72, 87, 32])),
  "aerial-ace": () => S(() => import(`/js/attacks/aerial-ace.js`).then(N), __vite__mapDeps([265, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 35, 266, 37, 36, 20, 267, 17])),
  bounce: () => S(() => import(`/js/attacks/bounce.js`).then(N), __vite__mapDeps([268, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 36, 37, 38])),
  "phantom-force": () => S(() => import(`/js/attacks/phantom-force.js`).then(N), __vite__mapDeps([269, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 55, 90, 31, 139, 140, 47])),
  "mach-punch": () => S(() => import(`/js/attacks/mach-punch.js`).then(N), __vite__mapDeps([270, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 86, 166, 89, 31, 90, 85, 57, 81, 83, 18, 14, 15, 16, 20, 21])),
  "high-jump-kick": () => S(() => import(`/js/attacks/high-jump-kick.js`).then(N), __vite__mapDeps([271, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 109, 110, 86, 166, 89, 31, 90, 167, 47, 254, 42, 92, 93])),
  "scary-face": () => S(() => import(`/js/attacks/scary-face.js`).then(N), __vite__mapDeps([272, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 92, 93, 47, 176, 101, 273, 118])),
  electroweb: () => S(() => import(`/js/attacks/electroweb.js`).then(N), __vite__mapDeps([274, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 47, 129, 118, 130, 131, 18, 14, 15, 16, 19, 20, 21, 22, 17])),
  "string-shot": () => S(() => import(`/js/attacks/string-shot.js`).then(N), __vite__mapDeps([275, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 29, 177, 150, 118])),
  "stun-spore": () => S(() => import(`/js/attacks/stun-spore.js`).then(N), __vite__mapDeps([276, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 241, 59, 18, 14, 15, 16, 20, 21, 277, 242, 109, 110, 42, 243, 47])),
  "stone-edge": () => S(() => import(`/js/attacks/stone-edge.js`).then(N), __vite__mapDeps([278, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 109, 110, 47, 43, 45, 44, 46])),
  "close-combat": () => S(() => import(`/js/attacks/close-combat.js`).then(N), __vite__mapDeps([279, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 22, 19, 86, 166, 89, 31, 90, 68, 42, 69, 24, 65, 57, 47, 33, 29, 135, 18, 14, 15, 16, 20, 21])),
  megahorn: () => S(() => import(`/js/attacks/megahorn.js`).then(N), __vite__mapDeps([280, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 68, 69, 24, 65, 57, 47, 33, 29, 281, 151, 150, 282, 283, 31, 254, 92, 93])),
  "brave-bird": () => S(() => import(`/js/attacks/brave-bird.js`).then(N), __vite__mapDeps([284, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 31, 68, 69, 24, 65, 57, 47, 33, 29, 281, 151, 150, 282, 70, 71, 18, 14, 15, 16, 20, 21])),
  hurricane: () => S(() => import(`/js/attacks/hurricane.js`).then(N), __vite__mapDeps([285, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 193, 42, 194, 31])),
  "heat-wave": () => S(() => import(`/js/attacks/heat-wave.js`).then(N), __vite__mapDeps([286, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 87, 47, 33, 29, 32])),
  "energy-ball": () => S(() => import(`/js/attacks/energy-ball.js`).then(N), __vite__mapDeps([287, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 288, 194, 31])),
  psyshock: () => S(() => import(`/js/attacks/psyshock.js`).then(N), __vite__mapDeps([289, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 184, 288])),
  "focus-blast": () => S(() => import(`/js/attacks/focus-blast.js`).then(N), __vite__mapDeps([290, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 69, 42, 24, 65, 57, 47, 33, 29, 86, 166, 89, 31, 90, 167, 229, 291, 159, 230])),
  "earth-power": () => S(() => import(`/js/attacks/earth-power.js`).then(N), __vite__mapDeps([292, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 222, 31, 159, 47, 59, 18, 14, 15, 16, 20, 21])),
  "aura-sphere": () => S(() => import(`/js/attacks/aura-sphere.js`).then(N), __vite__mapDeps([293, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 266, 166, 86, 89, 31, 90, 291, 229])),
  tackle: () => S(() => import(`/js/attacks/tackle.js`).then(N), __vite__mapDeps([294, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  scratch: () => S(() => import(`/js/attacks/scratch.js`).then(N), __vite__mapDeps([297, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "water-gun": () => S(() => import(`/js/attacks/water-gun.js`).then(N), __vite__mapDeps([298, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  ember: () => S(() => import(`/js/attacks/ember.js`).then(N), __vite__mapDeps([299, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "thunder-shock": () => S(() => import(`/js/attacks/thunder-shock.js`).then(N), __vite__mapDeps([300, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 95, 93, 94, 47, 31, 301, 65, 17, 19, 57, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 158, 101, 273, 116, 117, 118, 77])),
  "vine-whip": () => S(() => import(`/js/attacks/vine-whip.js`).then(N), __vite__mapDeps([302, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "fury-swipes": () => S(() => import(`/js/attacks/fury-swipes.js`).then(N), __vite__mapDeps([303, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  peck: () => S(() => import(`/js/attacks/peck.js`).then(N), __vite__mapDeps([304, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  bubble: () => S(() => import(`/js/attacks/bubble.js`).then(N), __vite__mapDeps([305, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  growl: () => S(() => import(`/js/attacks/growl.js`).then(N), __vite__mapDeps([306, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "tail-whip": () => S(() => import(`/js/attacks/tail-whip.js`).then(N), __vite__mapDeps([307, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  bind: () => S(() => import(`/js/attacks/bind.js`).then(N), __vite__mapDeps([308, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  bite: () => S(() => import(`/js/attacks/bite.js`).then(N), __vite__mapDeps([309, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 145, 146, 42, 310])),
  confusion: () => S(() => import(`/js/attacks/confusion.js`).then(N), __vite__mapDeps([311, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  hypnosis: () => S(() => import(`/js/attacks/hypnosis.js`).then(N), __vite__mapDeps([312, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 42, 92, 14, 15, 16, 93, 69, 24, 65, 57, 47, 33, 29, 247, 18, 20, 21, 98])),
  leer: () => S(() => import(`/js/attacks/leer.js`).then(N), __vite__mapDeps([313, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  swift: () => S(() => import(`/js/attacks/swift.js`).then(N), __vite__mapDeps([314, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 39, 40])),
  "poison-powder": () => S(() => import(`/js/attacks/poison-powder.js`).then(N), __vite__mapDeps([315, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 241, 59, 18, 14, 15, 16, 20, 21, 242, 109, 110, 42, 243, 47, 277])),
  "double-kick": () => S(() => import(`/js/attacks/double-kick.js`).then(N), __vite__mapDeps([316, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "wing-attack": () => S(() => import(`/js/attacks/wing-attack.js`).then(N), __vite__mapDeps([317, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "bubble-beam": () => S(() => import(`/js/attacks/bubble-beam.js`).then(N), __vite__mapDeps([318, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 319, 69, 24, 65, 57, 47, 33, 29, 75, 320, 30, 31, 76, 77])),
  "aurora-beam": () => S(() => import(`/js/attacks/aurora-beam.js`).then(N), __vite__mapDeps([321, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 319, 69, 24, 65, 57, 47, 33, 29, 75, 320, 30, 31, 76, 77])),
  "karate-chop": () => S(() => import(`/js/attacks/karate-chop.js`).then(N), __vite__mapDeps([322, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "low-kick": () => S(() => import(`/js/attacks/low-kick.js`).then(N), __vite__mapDeps([323, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  astonish: () => S(() => import(`/js/attacks/astonish.js`).then(N), __vite__mapDeps([324, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  absorb: () => S(() => import(`/js/attacks/absorb.js`).then(N), __vite__mapDeps([325, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 125, 14, 15, 16, 21, 42, 93, 92, 24, 126])),
  "mud-slap": () => S(() => import(`/js/attacks/mud-slap.js`).then(N), __vite__mapDeps([326, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  smog: () => S(() => import(`/js/attacks/smog.js`).then(N), __vite__mapDeps([327, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 42, 128, 11, 12, 13, 47, 301, 65, 17, 19, 57, 24, 33, 29, 176, 295, 18, 14, 15, 16, 20, 21, 22, 69, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  twister: () => S(() => import(`/js/attacks/twister.js`).then(N), __vite__mapDeps([328, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 295, 18, 14, 15, 16, 20, 21, 22, 69, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 143, 93, 194])),
  pursuit: () => S(() => import(`/js/attacks/pursuit.js`).then(N), __vite__mapDeps([329, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "bug-bite": () => S(() => import(`/js/attacks/bug-bite.js`).then(N), __vite__mapDeps([330, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 68, 69, 24, 65, 57, 47, 33, 29, 145, 282, 283, 31, 281])),
  "metal-claw": () => S(() => import(`/js/attacks/metal-claw.js`).then(N), __vite__mapDeps([331, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  screech: () => S(() => import(`/js/attacks/screech.js`).then(N), __vite__mapDeps([332, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  charm: () => S(() => import(`/js/attacks/charm.js`).then(N), __vite__mapDeps([333, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "sand-attack": () => S(() => import(`/js/attacks/sand-attack.js`).then(N), __vite__mapDeps([334, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  supersonic: () => S(() => import(`/js/attacks/supersonic.js`).then(N), __vite__mapDeps([335, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 247, 18, 14, 15, 16, 20, 21, 65, 42, 57, 47, 24, 33, 29, 98, 336, 92, 93, 69])),
  "confuse-ray": () => S(() => import(`/js/attacks/confuse-ray.js`).then(N), __vite__mapDeps([337, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 247, 18, 14, 15, 16, 20, 21, 65, 42, 57, 47, 24, 33, 29, 98, 336, 92, 93, 69])),
  disable: () => S(() => import(`/js/attacks/disable.js`).then(N), __vite__mapDeps([338, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 247, 18, 14, 15, 16, 20, 21, 65, 42, 57, 47, 24, 33, 29, 98, 336, 92, 93, 69])),
  "poison-gas": () => S(() => import(`/js/attacks/poison-gas.js`).then(N), __vite__mapDeps([339, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 247, 18, 14, 15, 16, 20, 21, 65, 42, 57, 47, 24, 33, 29, 98, 336, 92, 93, 69])),
  harden: () => S(() => import(`/js/attacks/harden.js`).then(N), __vite__mapDeps([340, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47, 341, 42, 69, 24, 65, 57, 33, 29])),
  withdraw: () => S(() => import(`/js/attacks/withdraw.js`).then(N), __vite__mapDeps([342, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47, 341, 42, 69, 24, 65, 57, 33, 29])),
  "defense-curl": () => S(() => import(`/js/attacks/defense-curl.js`).then(N), __vite__mapDeps([343, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47, 341, 42, 69, 24, 65, 57, 33, 29])),
  growth: () => S(() => import(`/js/attacks/growth.js`).then(N), __vite__mapDeps([344, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47, 341, 42, 69, 24, 65, 57, 33, 29])),
  "focus-energy": () => S(() => import(`/js/attacks/focus-energy.js`).then(N), __vite__mapDeps([345, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 211, 18, 14, 15, 16, 20, 21, 120, 212, 35, 31, 213, 109, 110, 122, 86, 166, 89, 90, 167, 47, 341, 42, 69, 24, 65, 57, 33, 29])),
  "take-down": () => S(() => import(`/js/attacks/take-down.js`).then(N), __vite__mapDeps([346, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 181, 23, 68, 42, 69, 24, 65, 57, 47, 33, 29, 96, 31, 30])),
  rollout: () => S(() => import(`/js/attacks/rollout.js`).then(N), __vite__mapDeps([347, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 69, 24, 65, 57, 47, 33, 29, 68, 70, 71, 18, 14, 15, 16, 20, 21])),
  pound: () => S(() => import(`/js/attacks/pound.js`).then(N), __vite__mapDeps([348, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  stomp: () => S(() => import(`/js/attacks/stomp.js`).then(N), __vite__mapDeps([349, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  slam: () => S(() => import(`/js/attacks/slam.js`).then(N), __vite__mapDeps([350, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "horn-attack": () => S(() => import(`/js/attacks/horn-attack.js`).then(N), __vite__mapDeps([351, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  slash: () => S(() => import(`/js/attacks/slash.js`).then(N), __vite__mapDeps([352, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "fury-attack": () => S(() => import(`/js/attacks/fury-attack.js`).then(N), __vite__mapDeps([353, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "double-slap": () => S(() => import(`/js/attacks/double-slap.js`).then(N), __vite__mapDeps([354, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  rage: () => S(() => import(`/js/attacks/rage.js`).then(N), __vite__mapDeps([355, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 295, 18, 14, 15, 16, 20, 21, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "water-pulse": () => S(() => import(`/js/attacks/water-pulse.js`).then(N), __vite__mapDeps([356, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "flame-wheel": () => S(() => import(`/js/attacks/flame-wheel.js`).then(N), __vite__mapDeps([357, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 69, 24, 65, 57, 47, 33, 29, 184, 296, 68, 70, 71, 18, 14, 15, 16, 20, 21, 32])),
  spark: () => S(() => import(`/js/attacks/spark.js`).then(N), __vite__mapDeps([358, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 70, 71, 18, 14, 15, 16, 20, 21, 253, 93, 92, 42, 95, 94, 47, 31, 68, 69, 24, 65, 57, 33, 29, 254])),
  "fire-fang": () => S(() => import(`/js/attacks/fire-fang.js`).then(N), __vite__mapDeps([359, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 145, 146, 42, 310])),
  "ice-fang": () => S(() => import(`/js/attacks/ice-fang.js`).then(N), __vite__mapDeps([360, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 145, 146, 42, 310])),
  "thunder-fang": () => S(() => import(`/js/attacks/thunder-fang.js`).then(N), __vite__mapDeps([361, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 145, 146, 42, 310])),
  "zen-headbutt": () => S(() => import(`/js/attacks/zen-headbutt.js`).then(N), __vite__mapDeps([362, 1, 22, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 135, 18, 14, 15, 16, 20, 21, 183, 109, 110, 184, 42, 68, 69, 24, 65, 57, 47, 33, 29, 185, 186, 136])),
  assurance: () => S(() => import(`/js/attacks/assurance.js`).then(N), __vite__mapDeps([363, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "fire-spin": () => S(() => import(`/js/attacks/fire-spin.js`).then(N), __vite__mapDeps([364, 1, 295, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 65, 57, 47, 24, 33, 29, 69, 176, 184, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "night-shade": () => S(() => import(`/js/attacks/night-shade.js`).then(N), __vite__mapDeps([365, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 42, 184, 59, 18, 19, 20, 22, 17, 60])),
  sludge: () => S(() => import(`/js/attacks/sludge.js`).then(N), __vite__mapDeps([366, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 42, 128, 11, 12, 13, 47, 301, 65, 17, 19, 57, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 132, 133])),
  "ancient-power": () => S(() => import(`/js/attacks/ancient-power.js`).then(N), __vite__mapDeps([367, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 44, 43, 45, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  "power-gem": () => S(() => import(`/js/attacks/power-gem.js`).then(N), __vite__mapDeps([368, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 75, 76, 77, 369, 42, 95, 93, 94, 47, 31, 319, 69, 24, 65, 57, 33, 29, 232, 320, 30])),
  "silver-wind": () => S(() => import(`/js/attacks/silver-wind.js`).then(N), __vite__mapDeps([370, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 75, 76, 77, 371, 42, 36, 37, 319, 69, 24, 65, 57, 47, 33, 29, 232, 143, 93, 31, 39, 40])),
  "disarming-voice": () => S(() => import(`/js/attacks/disarming-voice.js`).then(N), []),
  "alluring-voice": () => S(() => import(`/js/attacks/alluring-voice.js`).then(N), []),
  "scale-shot": () => S(() => import(`/js/attacks/scale-shot.js`).then(N), []),
  "gyro-ball": () => S(() => import(`/js/attacks/gyro-ball.js`).then(N), []),
  "smart-strike": () => S(() => import(`/js/attacks/smart-strike.js`).then(N), []),
  "shadow-claw": () => S(() => import(`/js/attacks/shadow-claw.js`).then(N), []),
  "night-slash": () => S(() => import(`/js/attacks/night-slash.js`).then(N), []),
  "giga-impact": () => S(() => import(`/js/attacks/giga-impact.js`).then(N), []),
  "last-resort": () => S(() => import(`/js/attacks/last-resort.js`).then(N), []),
  "triple-dive": () => S(() => import(`/js/attacks/triple-dive.js`).then(N), []),
  "reflect-type": () => S(() => import(`/js/attacks/reflect-type.js`).then(N), []),
  "boomburst": () => S(() => import(`/js/attacks/boomburst.js`).then(N), []),
  "electro-ball": () => S(() => import(`/js/attacks/electro-ball.js`).then(N), []),
  "scorching-sands": () => S(() => import(`/js/attacks/scorching-sands.js`).then(N), []),
  "high-horsepower": () => S(() => import(`/js/attacks/high-horsepower.js`).then(N), []),
  "toxic-spikes": () => S(() => import(`/js/attacks/toxic-spikes.js`).then(N), []),
  venoshock: () => S(() => import(`/js/attacks/venoshock.js`).then(N), []),
  "misty-explosion": () => S(() => import(`/js/attacks/misty-explosion.js`).then(N), []),
  attract: () => S(() => import(`/js/attacks/attract.js`).then(N), []),
  captivate: () => S(() => import(`/js/attacks/captivate.js`).then(N), []),
  "grass-knot": () => S(() => import(`/js/attacks/grass-knot.js`).then(N), []),
  "heavy-slam": () => S(() => import(`/js/attacks/heavy-slam.js`).then(N), []),
  "heat-crash": () => S(() => import(`/js/attacks/heat-crash.js`).then(N), []),
  "sky-drop": () => S(() => import(`/js/attacks/sky-drop.js`).then(N), []),
  minimize: () => S(() => import(`/js/attacks/minimize.js`).then(N), []),
  pluck: () => S(() => import(`/js/attacks/pluck.js`).then(N), []),
  "weather-ball": () => S(() => import(`/js/attacks/weather-ball.js`).then(N), []),
  "terrain-pulse": () => S(() => import(`/js/attacks/terrain-pulse.js`).then(N), []),
  "tera-blast": () => S(() => import(`/js/attacks/tera-blast.js`).then(N), []),
  "return": () => S(() => import(`/js/attacks/return.js`).then(N), []),
  frustration: () => S(() => import(`/js/attacks/frustration.js`).then(N), []),
  "pika-papow": () => S(() => import(`/js/attacks/pika-papow.js`).then(N), []),
  "veevee-volley": () => S(() => import(`/js/attacks/veevee-volley.js`).then(N), []),
  "natural-gift": () => S(() => import(`/js/attacks/natural-gift.js`).then(N), []),
  "dragon-rage": () => S(() => import(`/js/attacks/dragon-rage.js`).then(N), __vite__mapDeps([373, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 42, 301, 65, 11, 12, 13, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 28, 30, 143, 93])),
  "dragon-breath": () => S(() => import(`/js/attacks/dragon-breath.js`).then(N), __vite__mapDeps([374, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 75, 76, 77, 227, 42, 69, 24, 65, 57, 47, 33, 29, 164, 28, 30, 31, 143, 93])),
  "vacuum-wave": () => S(() => import(`/js/attacks/vacuum-wave.js`).then(N), __vite__mapDeps([375, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 37, 36, 20, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77])),
  hex: () => S(() => import(`/js/attacks/hex.js`).then(N), __vite__mapDeps([376, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 184, 116, 17, 19, 22, 101, 117, 118, 77, 115, 18, 14, 15, 16, 20, 21, 25])),
  extrasensory: () => S(() => import(`/js/attacks/extrasensory.js`).then(N), __vite__mapDeps([377, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 120, 42, 121, 69, 24, 65, 57, 47, 33, 29, 122, 176, 59, 18, 20, 123])),
  "giga-drain": () => S(() => import(`/js/attacks/giga-drain.js`).then(N), __vite__mapDeps([378, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 125, 14, 15, 16, 21, 42, 93, 92, 24, 126])),
  "charge-beam": () => S(() => import(`/js/attacks/charge-beam.js`).then(N), __vite__mapDeps([379, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 75, 76, 77, 369, 42, 95, 93, 94, 47, 31, 319, 69, 24, 65, 57, 33, 29, 232, 320, 30])),
  "mud-shot": () => S(() => import(`/js/attacks/mud-shot.js`).then(N), __vite__mapDeps([380, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 12, 13, 15, 16, 21, 42, 301, 65, 11, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 20, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 132])),
  incinerate: () => S(() => import(`/js/attacks/incinerate.js`).then(N), __vite__mapDeps([381, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 99, 72])),
  "mystical-fire": () => S(() => import(`/js/attacks/mystical-fire.js`).then(N), __vite__mapDeps([382, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 288, 99, 72])),
  "sweet-kiss": () => S(() => import(`/js/attacks/sweet-kiss.js`).then(N), __vite__mapDeps([383, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 22, 17, 19, 42, 92, 14, 15, 16, 93, 31, 247, 18, 20, 21, 65, 57, 47, 24, 33, 29, 98, 384])),
  "cotton-spore": () => S(() => import(`/js/attacks/cotton-spore.js`).then(N), __vite__mapDeps([385, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 109, 110, 42, 31, 241, 384, 47, 59, 18, 14, 15, 16, 20, 21])),
  "mean-look": () => S(() => import(`/js/attacks/mean-look.js`).then(N), __vite__mapDeps([386, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 42, 92, 14, 15, 16, 93, 31, 247, 18, 19, 20, 21, 22, 17, 65, 57, 47, 24, 33, 29, 98, 384, 387])),
  "spider-web": () => S(() => import(`/js/attacks/spider-web.js`).then(N), __vite__mapDeps([388, 1, 11, 3, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 42, 92, 14, 15, 16, 93, 31, 247, 18, 19, 20, 21, 22, 17, 65, 57, 47, 24, 33, 29, 98, 384, 387])),
  spikes: () => S(() => import(`/js/attacks/spikes.js`).then(N), __vite__mapDeps([389, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 109, 110, 42, 31, 50, 51, 52, 53, 15, 16, 14, 54, 55, 118, 384, 47, 130, 236])),
  present: () => S(() => import(`/js/attacks/present.js`).then(N), __vite__mapDeps([390, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 92, 93, 31, 101, 117, 384, 47])),
  "steel-wing": () => S(() => import(`/js/attacks/steel-wing.js`).then(N), __vite__mapDeps([391, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 68, 42, 69, 24, 65, 57, 47, 33, 29, 106, 135, 18, 14, 15, 16, 20, 21, 392, 77, 393, 31, 186])),
  "iron-head": () => S(() => import(`/js/attacks/iron-head.js`).then(N), __vite__mapDeps([394, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 109, 110, 50, 51, 52, 53, 15, 16, 14, 54, 55, 68, 42, 69, 24, 65, 57, 47, 33, 29, 186, 106, 135, 18, 20, 21, 392, 77, 393, 31])),
  "cross-poison": () => S(() => import(`/js/attacks/cross-poison.js`).then(N), __vite__mapDeps([395, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 128, 42, 47, 68, 69, 24, 65, 57, 33, 29, 135, 18, 14, 15, 16, 20, 21, 392, 77, 393, 31, 186])),
  "feint-attack": () => S(() => import(`/js/attacks/feint-attack.js`).then(N), __vite__mapDeps([396, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 266, 267, 17, 68, 42, 69, 24, 65, 19, 57, 47, 33, 29, 393, 31, 186])),
  "fury-cutter": () => S(() => import(`/js/attacks/fury-cutter.js`).then(N), __vite__mapDeps([397, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 101, 68, 42, 69, 24, 65, 57, 47, 33, 29, 393, 31, 186])),
  lunge: () => S(() => import(`/js/attacks/lunge.js`).then(N), __vite__mapDeps([398, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 50, 51, 52, 53, 15, 16, 14, 54, 55, 68, 42, 69, 24, 65, 57, 47, 33, 29, 71, 18, 20, 21, 393, 31, 186])),
  "rapid-spin": () => S(() => import(`/js/attacks/rapid-spin.js`).then(N), __vite__mapDeps([399, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 50, 51, 52, 53, 54, 55, 101, 393, 31, 186, 236])),
  "triple-kick": () => S(() => import(`/js/attacks/triple-kick.js`).then(N), __vite__mapDeps([400, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 18, 14, 15, 16, 20, 21, 22, 31, 69, 42, 24, 65, 57, 47, 33, 29, 86, 166, 89, 90, 176, 101, 401])),
  "rock-smash": () => S(() => import(`/js/attacks/rock-smash.js`).then(N), __vite__mapDeps([402, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 69, 42, 24, 65, 17, 19, 57, 47, 33, 29, 86, 176, 43, 44, 45, 401, 403, 18, 14, 15, 16, 20, 21, 22])),
  "dynamic-punch": () => S(() => import(`/js/attacks/dynamic-punch.js`).then(N), __vite__mapDeps([404, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 31, 86, 89, 90, 166, 401, 85, 57, 81, 83, 18, 14, 15, 16, 20, 21])),
  "cross-chop": () => S(() => import(`/js/attacks/cross-chop.js`).then(N), __vite__mapDeps([405, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 31, 69, 42, 24, 65, 17, 19, 57, 47, 33, 29, 86, 166, 89, 90, 176, 401, 403, 18, 14, 15, 16, 20, 21, 22])),
  reversal: () => S(() => import(`/js/attacks/reversal.js`).then(N), __vite__mapDeps([406, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 31, 69, 42, 24, 65, 17, 19, 57, 47, 33, 29, 86, 166, 89, 90, 176, 401, 403, 18, 14, 15, 16, 20, 21, 22])),
  "bullet-punch": () => S(() => import(`/js/attacks/bullet-punch.js`).then(N), __vite__mapDeps([407, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 35, 86, 89, 31, 90, 401, 85, 57, 81, 106, 83, 18, 14, 15, 16, 20, 21])),
  "hydro-pump": () => S(() => import(`/js/attacks/hydro-pump.js`).then(N), __vite__mapDeps([408, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 47, 31, 30, 29, 69, 24, 65, 57, 33, 319, 75, 218, 219, 63, 26])),
  aeroblast: () => S(() => import(`/js/attacks/aeroblast.js`).then(N), __vite__mapDeps([409, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 50, 51, 52, 53, 54, 55, 30, 29, 69, 24, 65, 57, 47, 33, 319, 75])),
  octazooka: () => S(() => import(`/js/attacks/octazooka.js`).then(N), __vite__mapDeps([410, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 42, 47, 24, 31, 69, 65, 17, 19, 57, 33, 29, 301, 176, 295, 18, 20, 22, 184, 232, 296, 178, 174, 177, 150, 157, 158, 101, 273, 116, 117, 118, 77, 218, 63, 26])),
  whirlpool: () => S(() => import(`/js/attacks/whirlpool.js`).then(N), __vite__mapDeps([411, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 31, 69, 24, 65, 17, 19, 57, 47, 33, 29, 301, 176, 295, 18, 14, 15, 16, 20, 21, 22, 184, 232, 296, 178, 174, 177, 150, 157, 158, 101, 273, 116, 117, 118, 77, 63, 26])),
  "sacred-fire": () => S(() => import(`/js/attacks/sacred-fire.js`).then(N), __vite__mapDeps([412, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 47, 31, 69, 24, 65, 57, 33, 29, 59, 18, 20])),
  "icicle-crash": () => S(() => import(`/js/attacks/icicle-crash.js`).then(N), __vite__mapDeps([413, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 17, 19, 42, 81, 82, 74, 176, 59, 18, 20, 46, 47, 43, 79, 111])),
  "smack-down": () => S(() => import(`/js/attacks/smack-down.js`).then(N), __vite__mapDeps([414, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 42, 301, 65, 17, 19, 57, 47, 24, 33, 29, 176, 184, 43, 44, 45, 295, 18, 14, 15, 16, 20, 21, 22, 69, 232, 296, 178, 174, 177, 150, 157, 31, 158, 101, 273, 116, 117, 118, 77, 46, 112])),
  "powder-snow": () => S(() => import(`/js/attacks/powder-snow.js`).then(N), __vite__mapDeps([415, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 74, 65, 57, 47, 24, 33, 29, 176, 281])),
  "seed-bomb": () => S(() => import(`/js/attacks/seed-bomb.js`).then(N), __vite__mapDeps([416, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 42, 176, 184, 43, 174, 46, 47, 129, 118, 130, 131, 18, 19, 20, 22, 17])),
  "zap-cannon": () => S(() => import(`/js/attacks/zap-cannon.js`).then(N), __vite__mapDeps([417, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 22, 17, 19, 42, 93, 92, 95, 94, 47, 31, 69, 24, 65, 57, 33, 29, 176, 184, 229, 254, 418, 18, 20, 21, 101, 419])),
  "volt-switch": () => S(() => import(`/js/attacks/volt-switch.js`).then(N), __vite__mapDeps([420, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 93, 35, 95, 94, 47, 31, 69, 24, 65, 57, 33, 29, 176, 184, 229, 254, 92, 14, 15, 16, 418, 18, 20, 21, 101, 419])),
  "hidden-power": () => S(() => import(`/js/attacks/hidden-power.js`).then(N), __vite__mapDeps([421, 1, 422, 110, 4, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 423, 120, 42, 31, 69, 24, 65, 57, 47, 33, 29, 176, 184, 229, 418, 18, 14, 15, 16, 20, 21, 101])),
  "hyper-voice": () => S(() => import(`/js/attacks/hyper-voice.js`).then(N), __vite__mapDeps([424, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 69, 24, 65, 57, 47, 33, 29, 176, 184, 229, 201, 234])),
  "future-sight": () => S(() => import(`/js/attacks/future-sight.js`).then(N), __vite__mapDeps([425, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 47, 31, 69, 24, 65, 57, 33, 29, 176, 184, 101, 229, 59, 18, 14, 15, 16, 20, 21, 102])),
  "milk-drink": () => S(() => import(`/js/attacks/milk-drink.js`).then(N), __vite__mapDeps([426, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 31, 29, 427, 18, 14, 15, 16, 20, 21])),
  "soft-boiled": () => S(() => import(`/js/attacks/soft-boiled.js`).then(N), []),
  "flash": () => S(() => import(`/js/attacks/flash.js`).then(N), []),
  "sunny-day": () => S(() => import(`/js/attacks/sunny-day.js`).then(N), []),
  "rain-dance": () => S(() => import(`/js/attacks/rain-dance.js`).then(N), []),
  "sandstorm": () => S(() => import(`/js/attacks/sandstorm.js`).then(N), []),
  "snowscape": () => S(() => import(`/js/attacks/snowscape.js`).then(N), []),
  "electric-terrain": () => S(() => import(`/js/attacks/electric-terrain.js`).then(N), []),
  "grassy-terrain": () => S(() => import(`/js/attacks/grassy-terrain.js`).then(N), []),
  "psychic-terrain": () => S(() => import(`/js/attacks/psychic-terrain.js`).then(N), []),
  "trick-room": () => S(() => import(`/js/attacks/trick-room.js`).then(N), []),
  "wonder-room": () => S(() => import(`/js/attacks/wonder-room.js`).then(N), []),
  "magic-room": () => S(() => import(`/js/attacks/magic-room.js`).then(N), []),
  "gravity": () => S(() => import(`/js/attacks/gravity.js`).then(N), []),
  "defog": () => S(() => import(`/js/attacks/defog.js`).then(N), []),
  "transform": () => S(() => import(`/js/attacks/transform.js`).then(N), []),
  "self-destruct": () => S(() => import(`/js/attacks/self-destruct.js`).then(N), []),
  "explosion": () => S(() => import(`/js/attacks/explosion.js`).then(N), []),
  "thief": () => S(() => import(`/js/attacks/thief.js`).then(N), []),
  "covet": () => S(() => import(`/js/attacks/covet.js`).then(N), []),
  synthesis: () => S(() => import(`/js/attacks/synthesis.js`).then(N), __vite__mapDeps([428, 3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 31, 427, 18, 14, 15, 16, 20, 21])),
  "morning-sun": () => S(() => import(`/js/attacks/morning-sun.js`).then(N), __vite__mapDeps([429, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 31, 427, 18, 14, 15, 16, 20, 21])),
  moonlight: () => S(() => import(`/js/attacks/moonlight.js`).then(N), __vite__mapDeps([430, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 17, 19, 42, 31, 427, 18, 14, 15, 16, 20, 21])),
  "belly-drum": () => S(() => import(`/js/attacks/belly-drum.js`).then(N), __vite__mapDeps([431, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 14, 15, 16, 19, 20, 21, 22, 17, 42, 31, 213, 109, 110, 212, 35])),
  "pain-split": () => S(() => import(`/js/attacks/pain-split.js`).then(N), __vite__mapDeps([432, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 14, 15, 16, 19, 20, 21, 22, 42, 31, 281, 98])),
  "rock-polish": () => S(() => import(`/js/attacks/rock-polish.js`).then(N), []),
  "work-up": () => S(() => import(`/js/attacks/work-up.js`).then(N), []),
  sharpen: () => S(() => import(`/js/attacks/sharpen.js`).then(N), []),
  meditate: () => S(() => import(`/js/attacks/meditate.js`).then(N), []),
  amnesia: () => S(() => import(`/js/attacks/amnesia.js`).then(N), []),
  "acid-armor": () => S(() => import(`/js/attacks/acid-armor.js`).then(N), []),
  barrier: () => S(() => import(`/js/attacks/barrier.js`).then(N), []),
  "dragon-dance": () => S(() => import(`/js/attacks/dragon-dance.js`).then(N), []),
  "nasty-plot": () => S(() => import(`/js/attacks/nasty-plot.js`).then(N), []),
  "quiver-dance": () => S(() => import(`/js/attacks/quiver-dance.js`).then(N), []),
  "shell-smash": () => S(() => import(`/js/attacks/shell-smash.js`).then(N), []),
  "splash": () => S(() => import(`/js/attacks/splash.js`).then(N), []),
  "cut": () => S(() => import(`/js/attacks/cut.js`).then(N), []),
  "strength": () => S(() => import(`/js/attacks/strength.js`).then(N), []),
  "mega-punch": () => S(() => import(`/js/attacks/mega-punch.js`).then(N), []),
  "leaf-blade": () => S(() => import(`/js/attacks/leaf-blade.js`).then(N), []),
  "brutal-swing": () => S(() => import(`/js/attacks/brutal-swing.js`).then(N), []),
  "egg-bomb": () => S(() => import(`/js/attacks/egg-bomb.js`).then(N), []),
  "mega-kick": () => S(() => import(`/js/attacks/mega-kick.js`).then(N), []),
  "jump-kick": () => S(() => import(`/js/attacks/jump-kick.js`).then(N), []),
  "rolling-kick": () => S(() => import(`/js/attacks/rolling-kick.js`).then(N), []),
  "hyper-fang": () => S(() => import(`/js/attacks/hyper-fang.js`).then(N), []),
  "dizzy-punch": () => S(() => import(`/js/attacks/dizzy-punch.js`).then(N), []),
  "leech-life": () => S(() => import(`/js/attacks/leech-life.js`).then(N), []),
  "volt-tackle": () => S(() => import(`/js/attacks/volt-tackle.js`).then(N), []),
  "sonic-boom": () => S(() => import(`/js/attacks/sonic-boom.js`).then(N), []),
  "bone-club": () => S(() => import(`/js/attacks/bone-club.js`).then(N), []),
  "twineedle": () => S(() => import(`/js/attacks/twineedle.js`).then(N), []),
  "bonemerang": () => S(() => import(`/js/attacks/bonemerang.js`).then(N), []),
  "comet-punch": () => S(() => import(`/js/attacks/comet-punch.js`).then(N), []),
  "pin-missile": () => S(() => import(`/js/attacks/pin-missile.js`).then(N), []),
  "icicle-spear": () => S(() => import(`/js/attacks/icicle-spear.js`).then(N), []),
  "spike-cannon": () => S(() => import(`/js/attacks/spike-cannon.js`).then(N), []),
  "rock-blast": () => S(() => import(`/js/attacks/rock-blast.js`).then(N), []),
  "barrage": () => S(() => import(`/js/attacks/barrage.js`).then(N), []),
  "shadow-bone": () => S(() => import(`/js/attacks/shadow-bone.js`).then(N), []),
  "glare": () => S(() => import(`/js/attacks/glare.js`).then(N), []),
  "sing": () => S(() => import(`/js/attacks/sing.js`).then(N), []),
  "lovely-kiss": () => S(() => import(`/js/attacks/lovely-kiss.js`).then(N), []),
  "slack-off": () => S(() => import(`/js/attacks/slack-off.js`).then(N), []),
  "smokescreen": () => S(() => import(`/js/attacks/smokescreen.js`).then(N), []),
  "kinesis": () => S(() => import(`/js/attacks/kinesis.js`).then(N), []),
  "double-team": () => S(() => import(`/js/attacks/double-team.js`).then(N), []),
  "rest": () => S(() => import(`/js/attacks/rest.js`).then(N), []),
  "seismic-toss": () => S(() => import(`/js/attacks/seismic-toss.js`).then(N), []),
  "psywave": () => S(() => import(`/js/attacks/psywave.js`).then(N), []),
  "super-fang": () => S(() => import(`/js/attacks/super-fang.js`).then(N), []),
  "flail": () => S(() => import(`/js/attacks/flail.js`).then(N), []),
  "pay-day": () => S(() => import(`/js/attacks/pay-day.js`).then(N), []),
  "thrash": () => S(() => import(`/js/attacks/thrash.js`).then(N), []),
  "petal-dance": () => S(() => import(`/js/attacks/petal-dance.js`).then(N), []),
  "dream-eater": () => S(() => import(`/js/attacks/dream-eater.js`).then(N), []),
  "sky-attack": () => S(() => import(`/js/attacks/sky-attack.js`).then(N), []),
  "meteor-assault": () => S(() => import(`/js/attacks/meteor-assault.js`).then(N), []),
  "psystrike": () => S(() => import(`/js/attacks/psystrike.js`).then(N), []),
  "focus-punch": () => S(() => import(`/js/attacks/focus-punch.js`).then(N), []),
  "bide": () => S(() => import(`/js/attacks/bide.js`).then(N), []),
  "perish-song": () => S(() => import(`/js/attacks/perish-song.js`).then(N), []),
  "mist": () => S(() => import(`/js/attacks/mist.js`).then(N), []),
  "bone-rush": () => S(() => import(`/js/attacks/bone-rush.js`).then(N), []),
  "endure": () => S(() => import(`/js/attacks/endure.js`).then(N), []),
  "nightmare": () => S(() => import(`/js/attacks/nightmare.js`).then(N), []),

  "air-cutter": () => S(() => import(`/js/attacks/air-cutter.js`).then(N), []),
  "arm-thrust": () => S(() => import(`/js/attacks/arm-thrust.js`).then(N), []),
  "attack-order": () => S(() => import(`/js/attacks/attack-order.js`).then(N), []),
  "blast-burn": () => S(() => import(`/js/attacks/blast-burn.js`).then(N), []),
  "blaze-kick": () => S(() => import(`/js/attacks/blaze-kick.js`).then(N), []),
  "bullet-seed": () => S(() => import(`/js/attacks/bullet-seed.js`).then(N), []),
  "charge": () => S(() => import(`/js/attacks/charge.js`).then(N), []),
  "crush-claw": () => S(() => import(`/js/attacks/crush-claw.js`).then(N), []),
  "dark-void": () => S(() => import(`/js/attacks/dark-void.js`).then(N), []),
  "doom-desire": () => S(() => import(`/js/attacks/doom-desire.js`).then(N), []),
  "dragon-ascent": () => S(() => import(`/js/attacks/dragon-ascent.js`).then(N), []),
  "dragon-claw": () => S(() => import(`/js/attacks/dragon-claw.js`).then(N), []),
  "draining-kiss": () => S(() => import(`/js/attacks/draining-kiss.js`).then(N), []),
  "eruption": () => S(() => import(`/js/attacks/eruption.js`).then(N), []),
  "facade": () => S(() => import(`/js/attacks/facade.js`).then(N), []),
  "flame-burst": () => S(() => import(`/js/attacks/flame-burst.js`).then(N), []),
  "frenzy-plant": () => S(() => import(`/js/attacks/frenzy-plant.js`).then(N), []),
  "hydro-cannon": () => S(() => import(`/js/attacks/hydro-cannon.js`).then(N), []),
  "iron-defense": () => S(() => import(`/js/attacks/iron-defense.js`).then(N), []),
  "judgment": () => S(() => import(`/js/attacks/judgment.js`).then(N), []),
  "knock-off": () => S(() => import(`/js/attacks/knock-off.js`).then(N), []),
  "luster-purge": () => S(() => import(`/js/attacks/luster-purge.js`).then(N), []),
  "magical-leaf": () => S(() => import(`/js/attacks/magical-leaf.js`).then(N), []),
  "magma-storm": () => S(() => import(`/js/attacks/magma-storm.js`).then(N), []),
  "meteor-mash": () => S(() => import(`/js/attacks/meteor-mash.js`).then(N), []),
  "mist-ball": () => S(() => import(`/js/attacks/mist-ball.js`).then(N), []),
  "needle-arm": () => S(() => import(`/js/attacks/needle-arm.js`).then(N), []),
  "overheat": () => S(() => import(`/js/attacks/overheat.js`).then(N), []),
  "payback": () => S(() => import(`/js/attacks/payback.js`).then(N), []),
  "poison-tail": () => S(() => import(`/js/attacks/poison-tail.js`).then(N), []),
  "pounce": () => S(() => import(`/js/attacks/pounce.js`).then(N), []),
  "psycho-boost": () => S(() => import(`/js/attacks/psycho-boost.js`).then(N), []),
  "psycho-cut": () => S(() => import(`/js/attacks/psycho-cut.js`).then(N), []),
  "roar-of-time": () => S(() => import(`/js/attacks/roar-of-time.js`).then(N), []),
  "rock-wrecker": () => S(() => import(`/js/attacks/rock-wrecker.js`).then(N), []),
  "seed-flare": () => S(() => import(`/js/attacks/seed-flare.js`).then(N), []),
  "shadow-force": () => S(() => import(`/js/attacks/shadow-force.js`).then(N), []),
  "shadow-punch": () => S(() => import(`/js/attacks/shadow-punch.js`).then(N), []),
  "shock-wave": () => S(() => import(`/js/attacks/shock-wave.js`).then(N), []),
  "signal-beam": () => S(() => import(`/js/attacks/signal-beam.js`).then(N), []),
  "sky-uppercut": () => S(() => import(`/js/attacks/sky-uppercut.js`).then(N), []),
  "spacial-rend": () => S(() => import(`/js/attacks/spacial-rend.js`).then(N), []),
  "struggle-bug": () => S(() => import(`/js/attacks/struggle-bug.js`).then(N), []),
  "water-spout": () => S(() => import(`/js/attacks/water-spout.js`).then(N), []),
  "wood-hammer": () => S(() => import(`/js/attacks/wood-hammer.js`).then(N), []),
  "yawn": () => S(() => import(`/js/attacks/yawn.js`).then(N), []),
  "wish": () => S(() => import(`/js/attacks/wish.js`).then(N), []),
  "leaf-storm": () => S(() => import(`/js/attacks/leaf-storm.js`).then(N), []),
  "draco-meteor": () => S(() => import(`/js/attacks/draco-meteor.js`).then(N), []),
  "aqua-tail": () => S(() => import(`/js/attacks/aqua-tail.js`).then(N), []),
  "muddy-water": () => S(() => import(`/js/attacks/muddy-water.js`).then(N), []),
  "steel-beam": () => S(() => import(`/js/attacks/steel-beam.js`).then(N), []),
  "fissure": () => S(() => import(`/js/attacks/fissure.js`).then(N), []),
  "guillotine": () => S(() => import(`/js/attacks/guillotine.js`).then(N), []),
  "horn-drill": () => S(() => import(`/js/attacks/horn-drill.js`).then(N), []),
  "sheer-cold": () => S(() => import(`/js/attacks/sheer-cold.js`).then(N), []),
  "destiny-bond": () => S(() => import(`/js/attacks/destiny-bond.js`).then(N), []),
  "memento": () => S(() => import(`/js/attacks/memento.js`).then(N), []),
  "healing-wish": () => S(() => import(`/js/attacks/healing-wish.js`).then(N), []),
  "final-gambit": () => S(() => import(`/js/attacks/final-gambit.js`).then(N), []),
  "mind-reader": () => S(() => import(`/js/attacks/mind-reader.js`).then(N), []),
  "lock-on": () => S(() => import(`/js/attacks/lock-on.js`).then(N), []),
};

function N(e) {
  return e.default
}
var ia = new Map,
  aa = new Map,
  oa = new Set;

function sa(e) {
  let t = ia.get(e);
  if (t) return Promise.resolve(t);
  let n = aa.get(e);
  if (n) return n;
  let r = ra[e];
  if (!r) return Promise.reject(Error(window.PR_CONSOLA.texto(`movimientoSinModulo`, [e])));
  let i = r().then(t => (ia.set(e, t), aa.delete(e), t), t => {
    throw aa.delete(e), t
  });
  return aa.set(e, i), i
}
async function ca(e) {
  await Promise.all(e.map(sa))
}

function la(e) {
  let t = ia.get(e);
  return !t && !aa.has(e) && !oa.has(e) && sa(e).catch(t => {
    oa.add(e), window.PR_CONSOLA.error(`noMovimiento`, [e], t)
  }), t
}
ta(la);

function ua(e) {
  for (let t of e)
    for (let e of t.moves) ia.has(e.id) || la(e.id)
}

function da(n, r) {
  let i = [];
  for (let a = 0; a < r.filas; a++) {
    let o = [];
    for (let i = 0; i < r.frames; i++) o.push(new t({
      source: n.source,
      frame: new e(i * r.frameAncho, a * r.frameAlto, r.frameAncho, r.frameAlto)
    }));
    i.push(o)
  }
  return i
}
async function fa(e) {
  let n = await fetch(e);
  if (!n.ok) throw Error(window.PR_CONSOLA.texto(`noHojaEstado`, [e, n.status]));
  let r = await createImageBitmap(await n.blob());
  return new t({
    source: new Hr({
      resource: r,
      alphaMode: `premultiply-alpha-on-upload`,
      scaleMode: `nearest`
    })
  })
}
async function pa(e, t = e.archivo, n) {
  let r = await fa(cn(Vt + t)),
    i = {
      w: e.frames * e.frameAncho,
      h: e.filas * e.frameAlto
    };
  if (r.width !== i.w || r.height !== i.h) throw r.destroy(!0), Error(window.PR_CONSOLA.texto(`hojaMedidas`, [t, r.width, r.height, i.w, i.h]));
  return n?.pedir(r.source), {
    base: r,
    frames: da(r, e)
  }
}
async function ma(e, t, n) {
  if (!t) return pa(e, e.archivo, n);
  try {
    return await pa(e, un(e.archivo), n)
  } catch (t) {
    return window.PR_CONSOLA.warn(`sinHojaShiny`, [e.archivo], t), pa(e, e.archivo, n)
  }
}
async function ha(e, t, n = !1, r) {
  let i = Object.keys(e.animaciones),
    a = t.filter(e => i.includes(e)),
    o = await Promise.allSettled(a.map(t => ma(e.animaciones[t], n, r))),
    s = new Map;
  for (let e of o) e.status === `fulfilled` && s.set(e.value.frames, e.value.base);
  let c = () => {
      for (let e of s.values()) e.destroy(!0);
      s.clear()
    },
    l = {};
  for (let [t, n] of o.entries()) {
    if (n.status === `rejected`) throw c(), Error(window.PR_CONSOLA.texto(`noSeCargoHoja`, [a[t], e.nombre]), {
      cause: n.reason
    });
    l[a[t]] = n.value.frames
  }
  let u = dn(e, `Idle`),
    d = dn(e, `Attack`),
    f = Zi({
      eager: l,
      lazy: i.filter(e => !a.includes(e)),
      load: async t => {
        let i = await ma(e.animaciones[t], n, r);
        return s.set(i.frames, i.base), i.frames
      },
      fallback: e => (d ? e[d] : void 0) ?? (u ? e[u] : void 0),
      discard: e => {
        s.get(e)?.destroy(!0), s.delete(e)
      },
      onError: (t, n) => window.PR_CONSOLA.error(`noHoja`, [t, e.nombre], n)
    });
  return {
    frames: f.frames,
    cargadas: () => f.loaded(),
    pedir: e => {
      for (let t of e) Object.hasOwn(f.frames, t) && f.frames[t];
      return f.settle()
    },
    destroy: () => {
      f.close(), c()
    }
  }
}
var ga = new Set([]);

function _a(e) {
  return Object.entries(e.pokemon).filter(([e]) => !ga.has(e)).map(([e, t]) => ({
    key: e,
    dex: t.dex,
    label: `#${String(t.dex%1e3).padStart(3,`0`)} ${nn(e)}`
  })).sort((e, t) => e.dex - t.dex)
}
var va = class {
  actors = [];
  loading = new Set;
  retiring = [];
  sheets = new Map;
  details = new Map;
  manifest;
  world;
  tablas;
  subida;
  constructor(e, t, n) {
    this.manifest = e, this.world = t, this.subida = n, this.tablas = {
      fichas: e.movimientos,
      efectividad: e.efectividad,
      universales: on(e.pokemon)
    }
  }
  resolveKey(e) {
    return Object.hasOwn(this.manifest.pokemon, e) && !ga.has(e) ? e : void 0
  }
  isLoading(e) {
    return this.loading.has(e)
  }
  async swap(e, t) {
    if (!Number.isInteger(e) || e < 0 || e >= Pt.length) throw Error(window.PR_CONSOLA.texto(`slotInvalido`, [e]));
    if (!this.loading.has(e)) {
      this.loading.add(e);
      try {
        let n = await this.crearActor(t),
          r = Bt[e] ?? Bt[0];
        n.respawn(r.x, r.z, r.direction);
        let i = this.actors[e];
        return this.actors[e] = n, i && this.descartar(i), i
      } finally {
        this.loading.delete(e)
      }
    }
  }
  async crearActor(e, t, n, r = !1) {
    // MissingNo. battle forms and the Substitute doll (sprites/0000) are sprite sheets only. Species data stays missingno.
    // A child (parental-child.js) has its mother's species data
    let especie = e.startsWith(`missingno-`) || e === `sustituto` ? `missingno` : e.replace(/-child$/, ``);
    let i = this.manifest.pokemon[this.resolveKey(especie) ?? ``];
    if (!i) throw Error(window.PR_CONSOLA.texto(`manifestSinClaveExportar`, [e]));
    // The HP extremes of the game for the jump cost (nature-data.js costoSalto)
    window.__PR_NATURALEZAS?.conocerEspecies(this.manifest.pokemon);
    let a = Ut(this.manifest.movimientos, t ?? Mi(especie, i, this.tablas)),
      [o] = await Promise.all([this.detail(e), ca(a.map(e => e.id))]),
      s = {
        ...o,
        ...i
      },
      c = It[e],
      l = await ha(s, Xi(s, c ? [c] : []), r, this.subida),
      u;
    try {
      u = new Ji(e, s, l.frames, a, n)
    } catch (e) {
      throw l.destroy(), e
    }
    return this.sheets.set(u, l), this.world.addChild(u.container), u
  }
  setPorDefecto(e) {
    let t = this.manifest.pokemon[this.resolveKey(e) ?? ``];
    if (!t) throw Error(window.PR_CONSOLA.texto(`manifestSinClave`, [e]));
    return Mi(e, t, this.tablas)
  }
  hojasPedidas(e) {
    return this.sheets.get(e)?.cargadas() ?? []
  }
  pedirHojas(e, t) {
    return this.sheets.get(e)?.pedir(t) ?? Promise.resolve()
  }
  subirUnaHoja() {
    this.subida?.subirUna()
  }
  subirHojas(e, t, n) {
    return this.subida?.subirTodas(e, t, n) ?? Promise.resolve()
  }
  descartar(e) {
    // A Substitute still standing when the battle closes (nobody updates it any more) goes with its Pokémon
    let s = e.__senuelo;
    s && (e.__senuelo = null, s.container?.parent?.removeChild(s.container), s.container && !s.container.destroyed && s.destroy?.());
    e.retire(), this.world.removeChild(e.container), this.retiring.push(e)
  }
  detail(e) {
    let t = this.details.get(e);
    return t || (t = ln(e), t.catch(() => this.details.delete(e)), this.details.set(e, t)), t
  }
  flush() {
    if (this.retiring.length === 0) return;
    let e = this.retiring.splice(0);
    for (let t of e) t.destroy(), this.sheets.get(t)?.destroy(), this.sheets.delete(t)
  }
};

function ya(e, t) {
  if (!Array.isArray(e)) return [];
  let n = [];
  for (let r of e) {
    if (n.length >= 2) break;
    typeof r == `number` && Number.isInteger(r) && r >= 0 && r < t && !n.includes(r) && n.push(r)
  }
  return n
}

function ba(e, t) {
  let n = ya(e, t);
  return n.length > 0 ? n : Array.from({
    length: Math.min(2, t)
  }, (e, t) => t)
}

function xa(e, t, n) {
  let r = ya(e, t);
  return !Number.isInteger(n) || n < 0 || n >= t ? r : r.includes(n) ? r.filter(e => e !== n) : [...r, n].slice(-2)
}

function Sa(e, t) {
  return e.filter(e => e !== t).map(e => e > t ? e - 1 : e)
}
var P = window.PR_IDIOMA.dicc("savedTeams"),
  Ca = {
    max: 24,
    get defecto() {
      return P().miEquipo
    }
  },
  F = {
    get maxMiembros() {
      return window.__PR_EQUIPO?.tope() ?? Sr.porJugador
    },
    movimientos: 4
  },
  I = {
    max: 6,
    get prefijo() {
      return P().prefijo
    }
  };

function wa(e, t) {
  let n = {
    equipos: e.equipos,
    activo: e.activo
  };
  return t.length > 0 ? {
    ...n,
    favoritos: [...t]
  } : n
}
var Ta = e => !!e && typeof e == `object` && !Array.isArray(e),
  Ea = `ABCDEFGHIJKLMNOPQRSTUVWXYZ`,
  Da = e => e < 32 || e >= 127 && e <= 159 || e === 173 || e === 847 || e === 1564 || e === 4447 || e === 4448 || e === 12644 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8238 || e >= 8288 && e <= 8292 || e >= 8294 && e <= 8297 || e >= 55296 && e <= 57343 || e >= 65024 && e <= 65039 || e === 65279 || e >= 917504 && e <= 917631;

function Oa(e) {
  return typeof e == `string` ? [...[...e.slice(0, 4 * Ca.max)].filter(e => !Da(e.codePointAt(0) ?? 0)).join(``).replace(/\s+/g, ` `).trim()].slice(0, Ca.max).join(``).trim() : ``
}

function ka(e, t) {
  let n = [],
    r = Ta(e) && Array.isArray(e.miembros) ? e.miembros : null;
  if (!r) return {
    equipo: {
      miembros: []
    },
    problemas: e == null ? [] : [P().problemas.equipoIlegible]
  };
  let i = [],
    a = 0;
  for (let e of r) {
    let r = Ta(e) && typeof e.key == `string` ? e.key : ``;
    if (!t.esEspecie(r)) {
      n.push(P().problemas.especieDesconocida(String(r).slice(0, 24) || P().problemas.vacia));
      continue
    }
    if (i.some(e => e.key === r)) {
      n.push(P().problemas.repetido(r));
      continue
    }
    if (i.length >= F.maxMiembros) {
      a++;
      continue
    }
    let o = new Set(t.legalesDe(r)),
      s = Ta(e) && Array.isArray(e.movimientos) ? e.movimientos : [],
      c = [];
    for (let e of s) typeof e != `string` || !o.has(e) ? n.push(P().problemas.noPuedeLlevar(r, String(e).slice(0, 24))) : c.includes(e) ? n.push(P().problemas.movimientoRepetido(r, e)) : c.length >= F.movimientos ? n.push(P().problemas.masMovimientos(r, F.movimientos)) : c.push(e);
    i.push({
      key: r,
      movimientos: c
    })
  }
  a > 0 && n.unshift(P().problemas.ahoraEsDe(F.maxMiembros));
  let o = Ta(e) ? Oa(e.nombre) : ``;
  return {
    equipo: o ? {
      miembros: i,
      nombre: o
    } : {
      miembros: i
    },
    problemas: n
  }
}

function Aa(e) {
  let t = new Set(e.map(e => (e.nombre ?? ``).toLowerCase()));
  for (let e of Ea) {
    let n = `${I.prefijo} ${e}`;
    if (!t.has(n.toLowerCase())) return n
  }
  return `${I.prefijo} ${e.length+1}`
}

function ja(e) {
  let t = [];
  for (let n of e) t.push(n.nombre ? n : {
    ...n,
    nombre: Aa([...e, ...t])
  });
  return t
}
var Ma = (e, t) => typeof e == `number` && Number.isInteger(e) && e >= 0 && e < t ? e : 0;

function Na(e, t) {
  if (!Ta(e) || !Array.isArray(e.equipos)) return {
    guardados: null,
    problemas: [P().problemas.equiposIlegibles]
  };
  let n = [];
  e.equipos.length > I.max && n.push(P().problemas.masEquipos(I.max));
  let r = [];
  if (e.equipos.slice(0, I.max).forEach((e, i) => {
      let a = ka(e, t),
        o = a.equipo.nombre ?? `#${i+1}`;
      n.push(...a.problemas.map(e => `${o}: ${e}`)), a.equipo.miembros.length > 0 && r.push({
        i,
        equipo: a.equipo
      })
    }), r.length === 0) return {
    guardados: null,
    problemas: n
  };
  let i = Ma(e.activo, e.equipos.length),
    a = Math.max(0, r.findIndex(e => e.i === i)),
    o = ya(e.favoritos, e.equipos.length).map(e => r.findIndex(t => t.i === e)).filter(e => e >= 0);
  return {
    guardados: wa({
      equipos: ja(r.map(e => e.equipo)),
      activo: a
    }, o),
    problemas: n
  }
}


function Fa(e, t) {
  let n = new Map,
    // sinAprendiz: movimiento reservado (aún no hay especie en el juego). Nunca es legal.
    r = t => Object.hasOwn(Gt, t) && Object.hasOwn(e.movimientos, t) && !e.movimientos[t]?.sinAprendiz,
    i = t => {
      let n = Object.hasOwn(e.pokemon, t) ? e.pokemon[t] : void 0;
      return n !== void 0 && (Lt(n.dex, `kanto`) || n.dex > 151) && !ga.has(t)
    },
    a = a => {
      let o = n.get(a);
      if (o) return o;
      if (!i(a)) return {
        legales: [],
        defecto: [],
        basicos: []
      };
      // MissingNo. = union of what someone else learns. Never the whole catalog
      // ni movimientos sinAprendiz (firmas de mones que todavía no están).
      if (a === `missingno`) {
        let s = new Set;
        for (let [o, l] of Object.entries(e.pokemon)) {
          if (o === `missingno` || l.dex === 1e3 || !i(o)) continue;
          for (let n of l.movimientosArena ?? []) r(n) && s.add(n);
          for (let n of Mi(o, l, t)) r(n) && s.add(n)
        }
        return o = {
          legales: [...s],
          defecto: [],
          basicos: (e.pokemon.missingno?.movimientosBasicos ?? []).filter(r)
        }, n.set(a, o), o
      }
      let s = e.pokemon[a],
        c = Mi(a, s, t).filter(r),
        l = (s?.movimientosArena ?? []).filter(r);
      return o = {
        legales: [...new Set([...l, ...c])],
        defecto: c,
        basicos: (s?.movimientosBasicos ?? []).filter(r)
      }, n.set(a, o), o
    };
  return {
    esEspecie: i,
    legalesDe: e => a(e).legales,
    porDefecto: e => a(e).defecto,
    basicosDe: e => a(e).basicos,
    inmunidad: Ze(e.movimientos, e.efectividad)
  }
}

function Ia(e, t) {
  return {
    key: e,
    movimientos: (t.setDe?.(e) ?? t.porDefecto(e)).slice(0, F.movimientos)
  }
}


function za(e, t) {
  return {
    miembros: e.filter(e => t.esEspecie(e)).slice(0, F.maxMiembros).map(e => Ia(e, t))
  }
}

function Ba(e, t, n) {
  return !n.esEspecie(t) || e.miembros.length >= F.maxMiembros || e.miembros.some(e => e.key === t) ? e : {
    ...e,
    miembros: [...e.miembros, Ia(t, n)]
  }
}

function Va(e, t, n, r) {
  let i = e.miembros.findIndex(e => e.key === t);
  return i < 0 || !r.esEspecie(n) || e.miembros.some(e => e.key === n) ? e : {
    ...e,
    miembros: e.miembros.map((e, t) => t === i ? Ia(n, r) : e)
  }
}

function Ha(e, t, n) {
  let r = e.miembros.length;
  if (t === n || !Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= r || n >= r) return e;
  let i = [...e.miembros];
  return [i[t], i[n]] = [i[n], i[t]], {
    ...e,
    miembros: i
  }
}

function Ua(e, t, n, r) {
  let i = e.miembros.find(e => e.key === t),
    a = i?.movimientos.length ?? 0;
  if (!i || n === r || !Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || n >= a || r >= a) return e;
  let o = [...i.movimientos];
  return [o[n], o[r]] = [o[r], o[n]], {
    ...e,
    miembros: e.miembros.map(e => e.key === t ? {
      ...e,
      movimientos: o
    } : e)
  }
}

function Wa(e, t) {
  let n = Oa(t),
    {
      nombre: r,
      ...i
    } = e;
  return n ? {
    ...i,
    nombre: n
  } : i
}

function Ga(e, t, n, r, i) {
  return !Number.isInteger(n) || n < 0 || n >= F.movimientos || r !== null && !i.legalesDe(t).includes(r) ? e : {
    ...e,
    miembros: e.miembros.map(e => {
      if (e.key !== t) return e;
      let i = Array.from({
        length: F.movimientos
      }, (t, n) => e.movimientos[n] ?? null).map(e => e === r ? null : e);
      return i[n] = r, {
        ...e,
        movimientos: i.filter(e => e !== null)
      }
    })
  }
}
var Ka = `arena.equipo.v1`,
  qa = 8192;

function Ja(e, t) {
  try {
    let n = e?.getItem(Ka);
    return n ? n.length > qa ? {
      equipo: {
        miembros: []
      },
      problemas: [P().problemas.equipoGrande]
    } : ka(JSON.parse(n), t) : null
  } catch {
    return {
      equipo: {
        miembros: []
      },
      problemas: [P().problemas.equipoIlegible]
    }
  }
}

function Ya(e, t) {
  try {
    if (!e) return !1;
    let n = t.miembros.map(e => ({
        key: e.key,
        movimientos: [...e.movimientos]
      })),
      r = Oa(t.nombre);
    return e.setItem(Ka, JSON.stringify(r ? {
      miembros: n,
      nombre: r
    } : {
      miembros: n
    })), !0
  } catch {
    return !1
  }
}

function Xa(e) {
  return e.soloTactil || Math.max(e.pantallaAncho, e.pantallaAlto) < Mt.width ? `celular` : e.ancho < Mt.width || e.alto < Mt.height ? `chica` : `entra`
}

function Za() {
  let e = e => typeof matchMedia == `function` && matchMedia(e).matches;
  return {
    ancho: window.innerWidth,
    alto: window.innerHeight,
    pantallaAncho: screen.width,
    pantallaAlto: screen.height,
    soloTactil: e(`(pointer: coarse)`) && !e(`(any-pointer: fine)`)
  }
}
var Qa = 400,
  $a = () => window.innerHeight > window.innerWidth;

function eo() {
  let e = document.getElementById(`arena`);
  return e !== null && !e.hidden && e.querySelector(`.cartel-girar:not([hidden])`) !== null
}

function to() {
  let e = k(`b`, {}),
    t = k(`span`, {}),
    n = Kn((e, t) => {
      let n = k(`button`, {
        type: `button`,
        class: `pantalla-girar`
      }, e);
      return n.addEventListener(`click`, t), n
    }),
    r = k(`div`, {
      class: `cartel-girar fuera-de-la-arena`,
      role: `alert`
    }, e, t, n),
    i = () => {
      e.textContent = C().tactil.girar, t.textContent = w().celular.horizontal
    },
    a = null,
    o = () => {
      let e = $a();
      r.hidden = !e || eo(), e && a === null && (a = setInterval(o, Qa)), !e && a !== null && (clearInterval(a), a = null)
    };
  i(), Ct(i), document.body.append(r), o(), window.addEventListener(`resize`, o), window.addEventListener(`orientationchange`, o)
}

function no() {
  let e = k(`div`, {
      class: `aviso-ventana`,
      role: `status`
    }, w().celular.agrandar),
    t = () => {
      e.hidden = Xa(Za()) !== `chica`
    };
  t(), document.body.append(e), window.addEventListener(`resize`, t)
}

function ro(e) {
  no(), Xa(Za()) === `celular` && to(), e()
}
var io = new WeakSet;

function ao(e) {
  return io.add(e), e
}

function oo(e) {
  return io.has(e)
}

function so(e, t, n = !0) {
  return e === `keydown` ? `compu` : e === `pointerdown` ? t === `touch` ? `tactil` : t === `mouse` ? `compu` : null : e === `pointermove` && t === `mouse` && n ? `compu` : null
}

function co(e) {
  return e === `compu` ? `teclado` : e
}

// The mode to start with: the one the previous screen left (the page reloads between some screens); on Android touch
// (its WebView may say "fine pointer"); otherwise what the browser says
var PRModoGuardado = `arena.modoEntrada`;

function lo(e = window) {
  try {
    let t = sessionStorage.getItem(PRModoGuardado);
    if (t === `tactil` || t === `compu`) return t
  } catch {}
  if (window.__PR_SISTEMA === `android`) return `tactil`;
  try {
    return e.matchMedia(`(pointer: coarse)`).matches ? `tactil` : `compu`
  } catch {
    return `compu`
  }
}
var uo = !1,
  fo = class {
    modoActual;
    oyentes = new Set;
    soltar;
    constructor(e = window, t = gr()) {
      this.modoActual = uo && t?.hayMando ? `mando` : lo(e);
      // Only what the player really did: a key the program simulates (Android's Back is an Escape) does not mean a
      // keyboard, and neither does writing in a text field (the phone's keyboard sends real keys)
      let n = e => {
          if (oo(e) || e.isTrusted === !1) return;
          if (e.type === `keydown` && (e.key === `Unidentified` || e.keyCode === 229 || e.target?.closest?.(`input, textarea, [contenteditable]`))) return;
          let t = e;
          this.poner(so(e.type, t.pointerType, (t.movementX ?? 0) !== 0 || (t.movementY ?? 0) !== 0))
        },
        r = [`pointerdown`, `pointermove`, `keydown`];
      for (let t of r) e.addEventListener(t, n, {
        capture: !0,
        passive: !0
      });
      let i = t?.alActividad(() => this.poner(`mando`));
      this.soltar = () => {
        for (let t of r) e.removeEventListener(t, n, {
          capture: !0
        });
        i?.(), this.oyentes.clear()
      }
    }
    poner(e) {
      if (e && e !== this.modoActual) {
        this.modoActual = e, uo = e === `mando`;
        if (e !== `mando`) try {
          sessionStorage.setItem(PRModoGuardado, e)
        } catch {}
        for (let t of this.oyentes) t(e)
      }
    }
    get modo() {
      return this.modoActual
    }
    alCambiar(e) {
      this.oyentes.add(e)
    }
  },
  // Keys: ui-keys.js (window.__PR_KEYS); K() is taken in this module
  PRk = () => window.__PR_KEYS;

function mo(e, t, n) {
  let r = e[t];
  if (!r) return null;
  let i = r.x + r.w / 2,
    a = r.y + r.h / 2,
    o = null,
    s = 1 / 0;
  return e.forEach((e, c) => {
    if (c === t) return;
    let [l, u] = n === `derecha` ? [e.x - (r.x + r.w), ho(r.y, r.h, e.y, e.h)] : n === `izquierda` ? [r.x - (e.x + e.w), ho(r.y, r.h, e.y, e.h)] : n === `abajo` ? [e.y - (r.y + r.h), ho(r.x, r.w, e.x, e.w)] : [r.y - (e.y + e.h), ho(r.x, r.w, e.x, e.w)], d = Math.abs(n === `derecha` || n === `izquierda` ? e.y + e.h / 2 - a : e.x + e.w / 2 - i);
    if (l < -1) return;
    let f = (u > 0 ? 0 : 1e6) + l * 4 + d;
    f < s && (s = f, o = c)
  }), o
}

function ho(e, t, n, r) {
  return Math.max(0, Math.min(e + t, n + r) - Math.max(e, n))
}

// The stop that way from l[i] (index in l, or null), the same for the keyboard and the gamepad. Inside a switch (SÍ /
// NO, several options) left / right go to its next option that is a stop; otherwise the options of a switch count as
// the whole switch (its box), so a switch is reached and left as one piece whichever option is chosen, and it is
// entered by its option nearest to where the focus comes from
function prVecina(l, i, n) {
  let a = l[i],
    g = a?.matches?.(`.segmentos > .seg`) ? a.parentElement : null;
  if (g && (n === `derecha` || n === `izquierda`)) {
    let o = [...g.children].filter(e => l.includes(e)),
      b = o[o.indexOf(a) + (n === `derecha` ? 1 : -1)];
    if (b) return l.indexOf(b)
  }
  let k = mo(l.map(e => {
    let t = (e.matches?.(`.segmentos > .seg`) ? e.parentElement : e).getBoundingClientRect();
    return {
      x: t.left,
      y: t.top,
      w: t.width,
      h: t.height
    }
  }), i, n);
  let c = k === null ? null : l[k];
  if (c?.matches?.(`.segmentos > .seg`)) {
    let x = a.getBoundingClientRect(),
      m = x.left + x.width / 2,
      d = e => {
        let t = e.getBoundingClientRect();
        return Math.abs(t.left + t.width / 2 - m)
      };
    c = [...c.parentElement.children].filter(e => l.includes(e)).reduce((p, q) => d(q) < d(p) ? q : p), k = l.indexOf(c)
  }
  return k
}

// Arrows on a screen (t: the key event): focus goes to the nearest [data-foco] that way
function go(e, t, n) {
  let r = PRk().flecha(t);
  if (!r) return !1;
  // On a screen of #app the chat windows count too (prEnPantalla)
  let c = e.closest?.(`#app`) ? [...document.querySelectorAll(`.capa-chats [data-foco]`)] : [],
    i = [...e.querySelectorAll(PR_PARADAS), ...c].filter(e => e.offsetParent !== null && !(e instanceof HTMLButtonElement && e.disabled) && !(c.length && prTapado(e)) && !prSaltaMando(e, n)),
    a = i.findIndex(e => e === n || e.contains(n));
  if (a < 0) return i[0]?.focus(), i.length > 0;
  let o = prVecina(i, a, r);
  return o !== null && (i[o]?.focus(), !0)
}
var _o = class {
    acciones;
    estado = new Map;
    antes = new Map;
    constructor(e) {
      this.acciones = e
    }
    leer(e, t) {
      this.antes = this.estado, this.estado = new Map(this.acciones.map(n => [n, e !== null && xn(Math.max(0, ...t.mapeo[n].map(t => ar(e, t))), this.antes.get(n) ?? !1)]))
    }
    soltarTodo() {
      this.estado = new Map, this.antes = new Map
    }
    recien(e) {
      return (this.estado.get(e) ?? !1) && !(this.antes.get(e) ?? !1)
    }
    soltado(e) {
      return !(this.estado.get(e) ?? !1) && (this.antes.get(e) ?? !1)
    }
  },
  vo = {
    primera: .38,
    cada: .11
  },
  yo = .55;

function xo(e) {
  let t = t => (e.botones[t] ?? 0) >= .5;
  if (t(Cn.ARRIBA)) return `arriba`;
  if (t(Cn.ABAJO)) return `abajo`;
  if (t(Cn.IZQUIERDA)) return `izquierda`;
  if (t(Cn.DERECHA)) return `derecha`;
  let n = e.ejes[0] ?? 0,
    r = e.ejes[1] ?? 0;
  return Math.hypot(n, r) < yo ? null : Math.abs(n) > Math.abs(r) ? n > 0 ? `derecha` : `izquierda` : r > 0 ? `abajo` : `arriba`
}
var So = [`confirmar`, `volver`, `pausa`, `salir`, `sumar`, `restar`],
  Co = class {
    servicio;
    botones = new _o(So);
    direccion = null;
    proxima = 0;
    constructor(e) {
      this.servicio = e, e.alCuadro(e => this.cuadro(e))
    }
    // L / R in menus: Q / E (previous / next tab) on screens or boxes with tabs for those keys ([data-hombros]:
    // MISSIONS / ACHIEVEMENTS, POKÉDEX / ATLAS, SHOP, NETWORK BATTLE, SETTINGS). Elsewhere nothing is sent
    prHombros(e, t) {
      let l = (e.botones?.[4] ?? 0) >= .5,
        r = (e.botones?.[5] ?? 0) >= .5,
        antes = this.prAntesHombros ?? [l, r];
      this.prAntesHombros = [l, r];
      if (!t.querySelector?.(`[data-hombros]`)) return;
      let n = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : document.body;
      l && !antes[0] ? Ao(n, PRk().tecla(`pestanaAnterior`)) : r && !antes[1] && Ao(n, PRk().tecla(`pestanaSiguiente`))
    }
    // Add / subtract (Y / X by default, CONTROLS): one more / one less in a number field (held, it repeats like the
    // arrows), so amounts are set by gamepad. The focused field, else the nearest one around the focus (the amount
    // next to BUY) or a + / − pair ([data-sumar] / [data-restar], SAFARI). Number field: type number, inputmode numeric
    // or a value that is only digits; from its min (else 1) to its max
    prSumaResta(e, t) {
      let y = !!this.botones.estado.get(`sumar`),
        x = !!this.botones.estado.get(`restar`),
        d = y && !x ? 1 : x && !y ? -1 : 0,
        num = e => e instanceof HTMLInputElement && e.type !== `range` && e.type !== `search` && wo(e) && !e.disabled && !e.readOnly && (e.type === `number` || e.inputMode === `numeric` || /^\d+$/.test(e.value)),
        r = To(),
        c = document.activeElement,
        b = null;
      if (d && !num(c)) {
        let q = d > 0 ? `[data-sumar]` : `[data-restar]`;
        c = null;
        for (let a = document.activeElement instanceof HTMLElement && r.contains(document.activeElement) ? document.activeElement : r; a && !c && !b; a = a === r ? null : a.parentElement) c = [...a.querySelectorAll(`input`)].find(num) ?? null, b = c ? null : [...a.querySelectorAll(q)].find(wo) ?? null
      }
      if (!d || !c && !b) {
        this.prPaso = null;
        return
      }
      if (this.prPaso === d && t < this.prPasoProximo) return;
      this.prPasoProximo = t + (this.prPaso === d ? vo.cada : vo.primera), this.prPaso = d;
      if (b) {
        b.disabled || b.click();
        return
      }
      let mi = c.min === `` ? 1 : +c.min,
        ma = c.max === `` ? 1 / 0 : +c.max,
        v = Math.min(ma, Math.max(mi, (parseInt(c.value, 10) || 0) + d * (c.type === `number` && +c.step > 0 ? +c.step : 1)));
      if (String(v).length > (c.maxLength > 0 ? c.maxLength : 1 / 0)) return;
      // A field next to the focus: as if typed and left, and the focus stays where it was (the repaint may move it)
      let f = c !== document.activeElement && document.activeElement instanceof HTMLElement ? document.activeElement.dataset.foco : null;
      c.value = String(v), c.dispatchEvent(new Event(`input`, {
        bubbles: !0
      })), c.dispatchEvent(new Event(`change`, {
        bubbles: !0
      })), f && (c.dispatchEvent(new FocusEvent(`blur`)), r.querySelector(`[data-foco="${CSS.escape(f)}"]`)?.focus({
        preventScroll: !0
      }))
    }
    cuadro(e) {
      if (this.botones.leer(e, this.servicio.config()), !e || this.servicio.capturando || document.hidden) {
        this.direccion = null;
        return
      }
      let t = To();
      this.servicio.combateTieneElMando() && (t.id === `app` || t === document.body) ? (this.direccion = null, this.botones.recien(`pausa`) ? Fo() : this.botones.recien(`salir`) && prSalirMando()) : (this.prHombros(e, t), this.prSumaResta(e, performance.now() / 1e3), this.botones.recien(`confirmar`) ? Mo() : this.botones.recien(`volver`) ? No() : this.botones.recien(`salir`) ? window.__PR_PAUSA?.salir?.() || No() : this.botones.recien(`pausa`) && (document.documentElement.classList.contains(`con-pausa`) && !document.querySelector(`.velo-cuadro`) ? Fo() : Po()), this.flechas(xo(e), performance.now() / 1e3))
    }
    flechas(e, t) {
      e === null ? this.direccion = null : e === this.direccion && t < this.proxima || (this.proxima = t + (e === this.direccion ? vo.cada : vo.primera), this.direccion = e, Io(e))
    }
  };

function wo(e) {
  return e instanceof HTMLElement && e.getClientRects().length > 0 && !e.closest(`[hidden], [inert]`)
}

function To() {
  let e = [...document.querySelectorAll(`[aria-modal="true"], .velo-cuadro, [role="dialog"]`)].filter(wo),
    t = e[e.length - 1];
  if (t) return t;
  let n = document.getElementById(`arena-fin`);
  if (n && wo(n) && n.childElementCount > 0) return n;
  let r = document.getElementById(`app`);
  return r && !r.hidden ? r : document.body
}
var Eo = `button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])`;

// With the gamepad every focus shows as :focus-visible (Chrome only gives it after the keyboard): the focus looks of
// cards, logo, text buttons... are written for :focus-visible, and without it the gamepad's general frame showed instead
(function () {
  let e = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (t) {
    // A tab (changed with L / R), the game's title or the breadcrumb never take the gamepad's focus, whoever asks: it
    // goes to the main button, else the tab bar's "?", else the first stop of that screen or box
    // A whole switch asked for (by its data-foco): its option not chosen, else the first one
    if (this.matches(`.segmentos`)) {
      let o = this.querySelector(`:scope > .seg:not(.sel)`) ?? this.querySelector(`:scope > .seg`);
      return o?.focus(t)
    }
    if (document.documentElement.classList.contains(`modo-mando`) && this.matches(PR_SIN_MANDO)) {
      let r = this.closest(`.velo-cuadro, [role=dialog], #app`) ?? document.body,
        o = r.querySelector(`[data-foco="primario"]:not(:disabled)`) ?? r.querySelector(`.pestanas-juego .signo-ayuda`) ?? Do(r, null)[0];
      o && o !== this && o.focus(t);
      return
    }
    return e.call(this, document.documentElement.classList.contains(`modo-mando`) && t?.focusVisible === void 0 ? {
      ...t,
      focusVisible: !0
    } : t)
  }
})();

// The chat windows (friends-screen.js, outside #app) are part of the screen for the gamepad: it reaches them and leaves them.
// The box itself or a part that scrolls focused (a click on it, tabindex -1) is not being on one of its controls
function prEnPantalla(e, t) {
  return t.tabIndex >= 0 && e.contains(t) || e.id === `app` && t instanceof HTMLElement && !!t.closest(`.capa-chats`)
}

// An element of the screen under a chat window: the gamepad skips it (it goes to the window, which is on top)
function prTapado(e) {
  if (e.closest(`.capa-chats`) || !document.querySelector(`.capa-chats:not([hidden]) .ventana-chat`)) return !1;
  let t = e.getBoundingClientRect(),
    n = document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
  return !!n?.closest(`.capa-chats`)
}

// Stops it skips, so a screen offers only what is worth going to: in a switch (SÍ / NO, several options) the option
// already chosen, with the keyboard and the gamepad alike; with the gamepad also the tabs changed with L / R (their "?"
// stays), the game's title and the breadcrumb (B already goes back). Where the focus already is still counts as the
// starting point (a: the current element)
// A screen's stops: its [data-foco]; a switch (SÍ / NO, several options) with a data-foco on the whole is entered by its
// options, which are the buttons
var PR_PARADAS = `[data-foco]:not(.segmentos), .segmentos[data-foco] > .seg`;
var PR_SIN_MANDO = `.pestanas-juego > .pest-juego, .miga-ir, [data-foco="logo-home"]`;
function prSaltaMando(e, a) {
  return e !== a && e instanceof Element && (e.matches(`.segmentos > .seg.sel`) || document.documentElement.classList.contains(`modo-mando`) && e.matches(PR_SIN_MANDO))
}

// On a screen (#app) the stops are [data-foco], plus where the focus already is (a field without data-foco, such as
// the IP or the port), so the gamepad can leave it towards its neighbours
function Do(e, a) {
  let t = e.id === `app` ? [...e.querySelectorAll(PR_PARADAS), ...document.querySelectorAll(`.capa-chats [data-foco]`)].filter(e => wo(e) && !(e instanceof HTMLButtonElement && e.disabled) && !prTapado(e) && !prSaltaMando(e, a)) : [];
  t.length > 0 && a instanceof HTMLElement && e.contains(a) && a.matches(Eo) && !t.some(e => e === a || e.contains(a)) && t.push(a);
  return t.length > 0 ? t : [...e.querySelectorAll(Eo)].filter(e => wo(e) && !prSaltaMando(e, a))
}

// Keyboard arrows inside a container (dialog or screen): focus goes to the nearest element in that direction.
// todos: every focusable (dialogs, whose buttons carry no data-foco); otherwise [data-foco] and the fields (screens).
// Text fields keep left / right (and selects and text areas all arrows); a handler that already used the key wins
function prFlechas(e, t, n = !1) {
  let r = PRk().flecha(t),
    i = t.target;
  if (!r || t.defaultPrevented || t.ctrlKey || t.altKey || t.metaKey || !(i instanceof HTMLElement) || !e.contains(i)) return !1;
  if (i instanceof HTMLSelectElement || i instanceof HTMLTextAreaElement || i instanceof HTMLInputElement && !jo(i) && (r === `izquierda` || r === `derecha`)) return !1;
  let a = [...e.querySelectorAll(n ? Eo : `${PR_PARADAS}, input:not([type="hidden"]):not(:disabled)`)].filter(e => wo(e) && !(e instanceof HTMLButtonElement && e.disabled) && !prSaltaMando(e, i)),
    o = a.findIndex(e => e === i || e.contains(i));
  // A field without data-foco (IP, port) also takes part, so up / down can leave it
  if (o < 0 && i.matches(Eo)) o = a.push(i) - 1;
  if (o < 0) return !1;
  let s = prVecina(a, o, r);
  return s === null ? !1 : (t.preventDefault(), a[s].focus({
    preventScroll: !1,
    focusVisible: !0
  }), !0)
}

function Oo(e) {
  e.focus({
    focusVisible: !0
  })
}

function ko(e) {
  let t = document.activeElement;
  if (t instanceof HTMLElement && t !== document.body && prEnPantalla(e, t) && wo(t)) return {
    el: t,
    recien: !1
  };
  let n = Do(e),
    r = n.find(e => e.dataset.foco === `primario`) ?? n[0];
  return r ? (Oo(r), {
    el: r,
    recien: !0
  }) : null
}

function Ao(e, t) {
  let n = ao(new KeyboardEvent(`keydown`, {
    key: t,
    code: t,
    bubbles: !0,
    cancelable: !0
  }));
  return e.dispatchEvent(n), n
}

function jo(e) {
  return e instanceof HTMLInputElement ? e.type === `checkbox` || e.type === `radio` || e.type === `button` : e instanceof HTMLButtonElement || e instanceof HTMLAnchorElement || e.tagName === `SUMMARY` || e.getAttribute(`role`) === `button`
}

function Mo() {
  let e = To(),
    t = document.activeElement,
    n = t instanceof HTMLElement && t !== document.body && prEnPantalla(e, t);
  if (!n && e.id !== `app`) {
    ko(e);
    return
  }
  let r = n ? t : document.body;
  !Ao(r, PRk().tecla(`principal`)).defaultPrevented && r instanceof HTMLElement && r.isConnected && jo(r) && r.click()
}

function No() {
  // (what had the focus before ko: with none of the box's controls focused, B closes the box)
  let e = To(),
    n = document.activeElement,
    t = e.id === `app` ? null : ko(e);
  // B in a text field only leaves it: the focus goes to the nearest stop, its own row first (it does not go back nor
  // close the box)
  if (n instanceof HTMLElement && n.matches(`textarea, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit])`)) {
    let a = n.getBoundingClientRect(),
      c = r => (r.left + r.width / 2 - a.left - a.width / 2) ** 2 + 16 * (r.top + r.height / 2 - a.top - a.height / 2) ** 2,
      m = Do(e, n).filter(e => e !== n && !e.contains(n) && !e.matches(`textarea, input`)).sort((x, y) => c(x.getBoundingClientRect()) - c(y.getBoundingClientRect()))[0];
    m ? Oo(m) : n.blur();
    return
  }
  Ao(t?.el ?? (n instanceof HTMLElement ? n : document.body), PRk().tecla(`volver`))
}

function Po() {
  let e = [...To().querySelectorAll(`[data-foco="primario"], .btn-principal`)].find(e => wo(e) && !(e instanceof HTMLButtonElement && e.disabled) && e.getAttribute(`aria-disabled`) !== `true`);
  e ? e.click() : Ao(document.body, PRk().tecla(`principal`))
}

function Fo() {
  if (window.__PR_PAUSA?.alternar?.()) return;
  let e = [...document.querySelectorAll(`#arena-salir, .salir-red`)].find(wo);
  e && (e.click(), Oo(e))
}

// Gamepad EXIT in battle: the pause box with EXIT focused (pressed again, it leaves); without pause, the exit button
function prSalirMando() {
  if (window.__PR_PAUSA?.salir?.()) return;
  let e = [...document.querySelectorAll(`#arena-salir, .salir-red`)].find(wo);
  e && (e.click(), Oo(e))
}

function Io(e) {
  let t = To(),
    n = ko(t);
  if (!n || n.recien) return;
  let pr = Ao(n.el, PRk().tecla(e)).defaultPrevented;
  if (document.activeElement !== n.el || pr && t.id === `app`) return;
  if (n.el instanceof HTMLInputElement && n.el.type === `range` && (e === `izquierda` || e === `derecha`)) {
    let x = n.el,
      mi = +x.min || 0,
      ma = x.max === `` ? 100 : +x.max,
      v = Math.min(ma, Math.max(mi, +x.value + (e === `derecha` ? 1 : -1) * (ma - mi) / 20));
    x.value = String(v), x.dispatchEvent(new Event(`input`, {
      bubbles: !0
    })), x.dispatchEvent(new Event(`change`, {
      bubbles: !0
    }));
    return
  }
  let r = Do(t, n.el),
    i = r.findIndex(e => e === n.el || e.contains(n.el));
  if (i < 0) {
    r[0] && Oo(r[0]);
    return
  }
  let a = prVecina(r, i, e),
    o = a === null ? void 0 : r[a];
  o && Oo(o)
}
var Lo = `modo-mando`,
  Ro = `mando-ps`,
  zo = 2400,
  Bo = !1;

function Vo() {
  for (let e of [`app`, `arena-hud`, `arena-fin`]) {
    let t = document.getElementById(e);
    t && !t.hidden && E(t)
  }
}
var Ho = null,
  Uo;

function Wo(e) {
  Ho?.remove(), clearTimeout(Uo);
  let t = e.tipo === `desconectado`;
  Ho = k(`div`, {
    class: `aviso-mando${t?` fuera`:``}`,
    role: `status`
  }, t ? xr().desconectado : xr().conectado), document.body.append(Ho), Uo = setTimeout(() => {
    Ho?.remove(), Ho = null
  }, zo)
}

function Go() {
  let e = gr();
  if (Bo || !e) return;
  Bo = !0, new Co(e), e.alConexion(Wo);
  let t = () => void document.documentElement.classList.toggle(Ro, e.tipo === `ps`);
  t(), e.alCambiarConfig(() => {
    t(), vr(), requestAnimationFrame(Vo)
  })
}
var Ko = `modo-tactil`,
  qo = null;

function Jo() {
  return qo ??= new fo, qo
}

function Yo() {
  return Jo().modo === `tactil`
}

function Xo() {
  return Jo().modo === `mando`
}

function Zo() {
  let e = document.documentElement,
    t = t => {
      e.classList.toggle(Ko, t === `tactil`), e.classList.toggle(Lo, t === `mando`)
    },
    n = Jo();
  t(n.modo), n.alCambiar(e => {
    t(e), requestAnimationFrame(Vo)
  })
}
var Qo = null,
  $o = null;

function es() {
  let e = document.querySelector(`#arena-salir`);
  return e && e !== $o && ($o = e, e.addEventListener(`click`, () => Qo?.accion())), e
}

function ts(e) {
  Qo = e;
  let t = es();
  t && (t.textContent = e.texto)
}

function ns(e, t) {
  let n = es();
  n && (n.textContent = e)
}
var rs = e => C().resultado[e];

function is(e) {
  let t = e instanceof Error ? (e.stack ?? e.message).split(`
`).slice(0, 8).join(`
`) : String(e);
  try {
    localStorage.setItem(`arena.ultimoError`, `${new Date().toISOString()}\n${t}`)
  } catch {}
}
var as = e => C().contraLaCpu.cuenta(Math.max(0, Math.ceil(e / 1e3)));

function os(e, t) {
  let n, r = () => clearInterval(n),
    i = e => () => {
      r(), e()
    },
    a = k(`p`, {
      class: `cuenta-final`,
      "aria-live": `off`
    }),
    o = D(t.primario.texto, i(t.primario.accion), {
      rol: `primario`,
      tecla: `principal`
    }),
    s = k(`div`, {
      class: `escenario cartel-final`
    }, k(`div`, {
      class: `caja-final propio`,
      "data-forma": `/24 /24`
    }, k(`h2`, {
      class: t.resultado
    }, rs(t.resultado)), k(`p`, {
      class: `texto-final`
    }, t.texto), k(`div`, {
      class: `acciones-final`
    }, o, t.secundario ? D(t.secundario.texto, i(t.secundario.accion), {
      tecla: `volver`
    }) : null), t.solo ? a : null));
  let PRp = i(t.primario.accion),
    PRs = t.secundario ? i(t.secundario.accion) : null;
  s.addEventListener(`keydown`, e => {
    PRk().principal(e, PRp) || PRs && PRk().es(e, `volver`) && PRs()
  });
  e.replaceChildren(s), e.hidden = !1;
  let c = document.querySelector(`#juego canvas`);
  if (c && Jn(s, c), E(s), o.focus({
      preventScroll: !0
    }), t.solo) {
    let e = performance.now() + t.solo,
      r = () => {
        let n = e - performance.now();
        a.textContent = as(n), n <= 0 && i(t.primario.accion)()
      };
    r(), n = setInterval(r, 250)
  }
  return r
}
var L = window.PR_IDIOMA.dicc("guide"),
  ss = window.PR_IDIOMA.dicc("controls"),
  cs = [`arriba`, `abajo`, `izquierda`, `derecha`, `esquivar`, `saltar`, `mov1`, `mov2`, `mov3`, `mov4`, `bancoIzq`, `bancoDer`, `sacar`, `tira5`, `tira6`, `descansar`, `acercar`, `alejar`],
  ls = [`mov1`, `mov2`, `mov3`, `mov4`],
  // Tab + key: the team member in that place (1-4 are the move keys; 5 and 6 only throw)
  prTeclasTira = [...ls, `tira5`, `tira6`],
  us = e => typeof e == `string` ? [e] : e,
  ds = {
    arriba: us(x.up),
    abajo: us(x.down),
    izquierda: us(x.left),
    derecha: us(x.right),
    esquivar: us(x.dash),
    saltar: us(x.jump),
    mov1: [x.slots[0]],
    mov2: [x.slots[1]],
    mov3: [x.slots[2]],
    mov4: [x.slots[3]],
    bancoIzq: us(x.equipoAnterior),
    bancoDer: us(x.equipoSiguiente),
    sacar: us(x.switchPokemon),
    tira5: [x.throwSlots[0]],
    tira6: [x.throwSlots[1]],
    descansar: us(x.sleep),
    // + and − are the main ones and . and , the second ones (regions.js, part of the fight's fingerprint, has them the
    // other way round)
    acercar: [...us(x.zoomIn)].reverse(),
    alejar: [...us(x.zoomOut)].reverse()
  },
  fs = new RegExp([`^(?:Key[A-Z]|Digit[0-9]|Numpad(?:[0-9]|Add|Subtract|Multiply|Divide|Decimal)`, `|Arrow(?:Up|Down|Left|Right)|Shift(?:Left|Right)|Space|Tab|Backspace|Insert|Delete|Home|End|PageUp|PageDown`, `|Minus|Equal|Bracket(?:Left|Right)|Backslash|Semicolon|Quote|Backquote|Comma|Period|Slash|Intl(?:Backslash|Ro|Yen))$`].join(``));

function ps(e) {
  return fs.test(e)
}

function ms(e, t, n) {
  if (!ps(n)) return {
    ok: !1,
    motivo: `reservada`
  };
  let g = window.__PR_KEYS?.globalDeCodigo(n);
  if (g) return {
    ok: !1,
    motivo: `ocupada`,
    de: g
  };
  let r = e[t],
    i = r[0];
  if (i === n) return {
    ok: !0,
    mapeo: e,
    intercambio: null
  };
  let a = {
    ...e
  };
  if (r.includes(n)) return a[t] = [n, ...r.filter(e => e !== n)], {
    ok: !0,
    mapeo: a,
    intercambio: null
  };
  a[t] = [n, ...r.slice(1)];
  let o = cs.find(r => r !== t && e[r].includes(n)) ?? null;
  return o && i && (a[o] = e[o].map(e => e === n ? i : e)), {
    ok: !0,
    mapeo: a,
    intercambio: o
  }
}

function hs(e) {
  return prTeclasTira.map(t => e[t])
}

function gs(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) typeof n == `string` && ps(n) && !t.includes(n) && t.push(n);
  return t.slice(0, 2)
}

function _s(e) {
  if (typeof e != `object` || !e) return ds;
  let t = e,
    n = cs.map(e => [e, gs(t[e])]),
    // mappings saved before an action existed: it gets its default keys that are still free
    u = new Set(n.flatMap(([, e]) => e));
  for (let e of n) t[e[0]] === void 0 && (e[1] = ds[e[0]].filter(e => !u.has(e)));
  // Saved before 1.8.2 (no version) with the camera keys by default, which had . and , first: in today's order
  if (!t.version)
    for (let e of n)(e[0] === `acercar` || e[0] === `alejar`) && [...e[1]].reverse().join() === ds[e[0]].join() && (e[1] = ds[e[0]]);
  let r = n.flatMap(([, e]) => e),
    i = r.some((e, t) => r.indexOf(e) !== t),
    a = n.some(([, e]) => e.length === 0);
  return i || a ? ds : Object.fromEntries(n)
}
var vs = `poketournament.teclado`,
  // Mouse wheel when choosing a move: 1 = inverted (up goes left)
  // (do not use Is: there is already a function Is in this module)
  claveInvEleccion = `pr.invertirEleccion`,
  // Which mouse button aims/throws: 2 = right (default), 0 = left. Cancel is the other one.
  claveMouseApuntar = `pr.mouseApuntar`;

function PRinvertirEleccion(e = Gn()) {
  try {
    return e?.getItem(claveInvEleccion) === `1`
  } catch {
    return !1
  }
}

function PRponerInvertirEleccion(e, t = Gn()) {
  window.__PR_INVERTIR_ELECCION = !!e;
  try {
    t?.setItem(claveInvEleccion, e ? `1` : `0`)
  } catch {}
}
window.__PR_INVERTIR_ELECCION = PRinvertirEleccion();

function PRbotonApuntar(e = Gn()) {
  try {
    return e?.getItem(claveMouseApuntar) === `0` ? 0 : 2
  } catch {
    return 2
  }
}

function PRbotonCancelar(e = Gn()) {
  return PRbotonApuntar(e) === 0 ? 2 : 0
}

function PRponerBotonApuntar(e, t = Gn()) {
  let n = e === 0 ? 0 : 2;
  window.__PR_MOUSE_APUNTAR = n;
  try {
    t?.setItem(claveMouseApuntar, String(n))
  } catch {}
}

function PRrotuloBotonMouse(e) {
  let t = ss().fijas;
  return e === 0 ? t.botonIzquierdo : t.botonDerecho
}
window.__PR_MOUSE_APUNTAR = PRbotonApuntar();
window.__PR_botonApuntar = PRbotonApuntar;
window.__PR_botonCancelar = PRbotonCancelar;
window.__PR_ponerBotonApuntar = PRponerBotonApuntar;
window.__PR_rotuloBotonMouse = PRrotuloBotonMouse;

function ys(e = Gn()) {
  try {
    let t = e?.getItem(vs);
    return t ? _s(JSON.parse(t)) : ds
  } catch {
    return ds
  }
}

function bs(e, t) {
  try {
    t?.setItem(vs, JSON.stringify({
      ...e,
      version: 2
    }))
  } catch {}
}
var xs = null;

function Ss() {
  return xs ??= ys(), xs
}
// ui-keys.js: whether a combat key (KeyboardEvent.code) passes the test (pause / mute / fullscreen cannot take it)
window.__PR_TECLA_DE_COMBATE = e => Object.values(Ss()).some(t => t.some(e));

function Cs(e) {
  return Ss()[e]
}

function ws(e, t = Gn()) {
  xs = e, bs(e, t);
  // The rows already on screen that name these keys (the KEYBOARD box opens on top of them)
  for (let e of document.querySelectorAll(`.distancia-camara .texto-ajuste span`)) e.textContent = PRqueDistancia()
}

function Ts(e) {
  let t = Ss();
  for (let n in t)
    if (t[n].includes(e)) return !0;
  return !1
}
var Es = new Map,
  Ds = !1;

function Os(e, t) {
  typeof t == `string` && [...t].length === 1 && t.trim() !== `` && Es.set(e, t.toLocaleUpperCase())
}

function ks() {
  if (!Ds) {
    Ds = !0;
    try {
      (globalThis.navigator?.keyboard)?.getLayoutMap?.().then(e => e.forEach((e, t) => {
        Es.has(t) || Os(t, e)
      })).catch(() => void 0)
    } catch {}
  }
}

function As(e) {
  return ks(), Es.get(e)
}
var js = {
    Tab: `Tab`,
    ShiftLeft: `Shift`,
    ShiftRight: `Shift`,
    ArrowUp: `↑`,
    ArrowDown: `↓`,
    ArrowLeft: `←`,
    ArrowRight: `→`,
    NumpadAdd: `+`,
    NumpadSubtract: `−`,
    NumpadMultiply: `*`,
    NumpadDivide: `/`
  },
  Ms = {
    Minus: `-`,
    Equal: `=`,
    BracketLeft: `[`,
    BracketRight: `]`,
    Backslash: `\\`,
    Semicolon: `;`,
    Quote: `'`,
    Backquote: "`",
    Comma: `,`,
    Period: `.`,
    Slash: `/`,
    IntlBackslash: `<`,
    IntlRo: `\\`,
    IntlYen: `¥`
  };

function Ns(e) {
  let t = js[e] ?? ss().nombres[e];
  if (t !== void 0) return t;
  let n = /^Digit(\d)$/.exec(e)?.[1];
  if (n) return n;
  let r = /^Numpad(\d|Decimal)$/.exec(e)?.[1];
  return r ? ss().numerico(r === `Decimal` ? `.` : r) : As(e) ?? /^Key(.)$/.exec(e)?.[1] ?? Ms[e] ?? e
}

function R(e) {
  return Ns(Cs(e)[0] ?? ``)
}

function Ps(e) {
  return [...new Set(Cs(e).map(Ns))].join(` / `)
}

function Fs(e = ls.length) {
  return ls.slice(0, Math.max(1, Math.min(e, ls.length))).map(R)
}

// Keys of Tab + number, up to the largest team
function Is(e = window.__PR_EQUIPO?.maximo ?? prTeclasTira.length) {
  return prTeclasTira.slice(0, Math.max(1, Math.min(e, prTeclasTira.length))).map(R)
}

function Ls(e) {
  return e.length >= 2 && e.every((t, n) => /^\d$/.test(t) && Number(t) === Number(e[0]) + n) ? [e[0] ?? ``, e[e.length - 1] ?? ``] : null
}

function Rs(e, t) {
  let n = Ls(e);
  return n ? n.join(t) : e.join(` / `)
}
var zs = [`arriba`, `izquierda`, `abajo`, `derecha`],
  Bs = [`ArrowUp`, `ArrowLeft`, `ArrowDown`, `ArrowRight`];

function Vs() {
  let e = zs.map(e => Cs(e)[1]),
    t = e.filter(e => e !== void 0),
    n = e.every((e, t) => e === Bs[t]) ? ss().flechas : t.length > 0 ? t.map(Ns).join(` `) : null;
  return {
    principales: zs.map(R),
    otras: n
  }
}

function Hs() {
  let {
    principales: e,
    otras: t
  } = Vs(), n = e.join(e.every(e => [...e].length === 1) ? `` : ` `);
  return t ? ss().o(n, t) : n
}
var Us = [`moverse`, `atacar`, `rueda`, `cambiar`],
  Ws = e => e ? Us.filter(e => e !== `rueda`) : Us,
  Gs = {
    moverse: .5,
    rueda: 4,
    cambio: 18,
    hecho: 1.2,
    listo: 3
  },
  Ks = e => ({
    etapa: `moverse`,
    desde: e,
    caminado: 0,
    salto: !1,
    esquivo: !1,
    ruedaHecha: !1,
    porKo: !1
  });

function qs(e) {
  return {
    caminar: e.caminado >= Gs.moverse,
    saltar: e.salto,
    esquivar: e.esquivo
  }
}
var Js = (e, t, n, r = {}) => ({
  ...e,
  etapa: t,
  desde: n,
  ...r
});

function Ys(e, t) {
  if (e.etapa === `libre`) return e;
  if (t.termino) return Js(e, `libre`, t.ahora);
  let n = t.ahora - e.desde;
  switch (e.etapa) {
    case `moverse`: {
      let n = {
          ...e,
          caminado: e.caminado + (t.movio ? t.dt : 0),
          salto: e.salto || t.salto,
          esquivo: e.esquivo || t.esquivo
        },
        r = qs(n);
      return r.caminar && r.saltar && r.esquivar ? Js(n, `atacar`, t.ahora) : n
    }
    case `atacar`:
      return t.lanzo ? Js(e, `pelea`, t.ahora) : e;
    case `pelea`:
      return t.ko ? Xs(e, t) : n < Gs.rueda ? e : Js(e, t.tactil ? `peleaRueda` : `rueda`, t.ahora);
    case `rueda`:
      return e.ruedaHecha ? t.ko ? Xs(e, t) : t.lanzo ? Js(e, `peleaRueda`, t.ahora) : e : t.rueda ? {
        ...e,
        ruedaHecha: !0
      } : e;
    case `peleaRueda`:
      return t.ko ? Xs(e, t) : t.bancoSano ? t.vida < .5 || n >= Gs.cambio ? Js(e, `calmar`, t.ahora) : e : Js(e, `libre`, t.ahora);
    case `calmar`:
      return t.ko ? Xs(e, t) : t.puedeCambiar ? Js(e, `cambiar`, t.ahora) : e;
    case `cambiar`:
      return t.cambiando ? Js(e, `libre`, t.ahora) : e
  }
}

function Xs(e, t) {
  return t.bancoSano ? Js(e, `cambiar`, t.ahora, {
    porKo: !0
  }) : Js(e, `libre`, t.ahora)
}

function Zs(e, t) {
  let n = t - e.desde,
    r = n < Gs.hecho,
    i = {
      rival: `pelea`,
      congelada: !1,
      permite: null,
      cartel: null,
      hecho: !1
    };
  switch (e.etapa) {
    case `moverse`:
      return {
        ...i, rival: `oculto`, cartel: `moverse`
      };
    case `atacar`:
      return {
        ...i, rival: `pasivo`, cartel: `atacar`
      };
    case `pelea`:
      return r ? {
        ...i,
        cartel: `atacar`,
        hecho: !0
      } : i;
    case `rueda`:
      return {
        ...i, congelada: !e.ruedaHecha, permite: e.ruedaHecha ? null : `rueda`, cartel: `rueda`, hecho: e.ruedaHecha
      };
    case `peleaRueda`:
      return r && e.ruedaHecha ? {
        ...i,
        cartel: `rueda`,
        hecho: !0
      } : i;
    case `calmar`:
      return {
        ...i, rival: `pasivo`, cartel: `calmar`
      };
    case `cambiar`:
      return e.porKo ? {
        ...i,
        cartel: `cambiar`
      } : {
        ...i,
        rival: `pasivo`,
        congelada: !0,
        permite: `cambio`,
        cartel: `cambiar`
      };
    case `libre`:
      return n < Gs.listo ? {
        ...i,
        cartel: `listo`
      } : i
  }
}
var Qs = () => Vs().principales.map(e => T(e, ``, null));

function $s() {
  let e = L().ftue,
    t = tc(),
    n = () => [];
  return {
    ...t,
    moverse: {
      titulo: e.moverse.titulo,
      texto: e.tactil.moverse,
      teclas: n
    },
    atacar: {
      ...t.atacar,
      texto: e.tactil.atacar,
      teclas: n
    },
    cambiar: {
      titulo: e.cambiar.titulo,
      texto: e.tactil.cambiar,
      teclas: n
    }
  }
}

function ec() {
  let e = L().ftue,
    t = xr().guia,
    n = tc(),
    r = (e, t = ``) => T(Un(e), t, e);
  return {
    ...n,
    moverse: {
      titulo: e.moverse.titulo,
      texto: t.moverse(Un(`mover`), Un(`saltar`), Un(`esquivar`)),
      teclas: () => [r(`mover`), r(`saltar`), r(`esquivar`)]
    },
    atacar: {
      ...n.atacar,
      texto: t.atacar(Un(`apuntar`), Un(`lanzar`)),
      teclas: () => [...Rn.map(e => r(e)), r(`apuntar`, `cian`), r(`lanzar`, `cian`)]
    },
    cambiar: {
      titulo: e.cambiar.titulo,
      texto: t.cambiar(Un(`bancoIzq`), Un(`bancoDer`), Un(`sacar`)),
      teclas: () => [r(`bancoIzq`), r(`bancoDer`), r(`sacar`)]
    }
  }
}

function tc() {
  let e = L().ftue;
  return {
    moverse: {
      titulo: e.moverse.titulo,
      texto: e.moverse.texto(Hs(), R(`saltar`).toUpperCase(), R(`esquivar`).toUpperCase()),
      teclas: () => [...Qs(), T(R(`saltar`), ``, null), T(R(`esquivar`), ``, `esquivar`)]
    },
    atacar: {
      titulo: e.atacar.titulo,
      texto: e.atacar.texto(Rs(Fs(), e.atacar.rango), PRrotuloBotonMouse(PRbotonApuntar())),
      hecho: e.atacar.hecho,
      teclas: () => [...ls.map(e => T(R(e), ``, null)), T(PRrotuloBotonMouse(PRbotonApuntar()), `cian`)]
    },
    rueda: {
      titulo: e.rueda.titulo,
      texto: e.rueda.texto,
      hecho: e.rueda.hecho,
      teclas: () => [T(e.ruedaTecla, `cian`), T(PRrotuloBotonMouse(PRbotonApuntar()), `cian`)]
    },
    calmar: {
      titulo: e.calmar.titulo,
      texto: e.calmar.texto,
      teclas: () => []
    },
    cambiar: {
      titulo: e.cambiar.titulo,
      texto: e.cambiar.texto(R(`bancoIzq`), R(`bancoDer`), R(`sacar`).toUpperCase()),
      teclas: () => [T(R(`bancoIzq`), ``, null), T(R(`bancoDer`), ``, null), T(R(`sacar`), ``, `sacar`)]
    },
    listo: {
      titulo: e.listo.titulo,
      texto: e.listo.texto,
      teclas: () => []
    }
  }
}

function nc(e) {
  let t = (e, t) => k(`span`, {
      class: `paso-guia${t?` hecho`:``}`
    }, t ? `✓ ${e}` : e),
    n = L().ftue;
  return k(`span`, {
    class: `pasos-guia`
  }, t(n.caminar, e.caminar), t(n.saltar, e.saltar), t(n.esquivar, e.esquivar))
}
var rc = class {
    el = k(`div`, {
      class: `escenario capa-guia`,
      "aria-live": `polite`
    });
    estado = null;
    pintado = ``;
    etapa() {
      return this.estado?.etapa ?? null
    }
    cuadro(e, t, n) {
      this.estado = Ys(this.estado ?? Ks(e.ahora), {
        ...e,
        tactil: Yo() || Xo()
      });
      let r = Zs(this.estado, e.ahora);
      return this.pintar(r, t, n && r.congelada), r
    }
    cerrar() {
      this.el.replaceChildren(), this.pintado = ``
    }
    pintar(e, t, n) {
      let r = e.cartel === `cambiar` ? t : [],
        i = e.cartel === `moverse` && this.estado ? qs(this.estado) : null,
        a = Yo(),
        o = Xo(),
        s = `${St()}:${a}:${o}:${e.cartel}:${e.hecho}:${n}:${JSON.stringify(i)}:${r.map(e=>`${e.nombre}${e.elegido?`*`:``}${e.ko?`x`:``}`).join(`,`)}`;
      if (s === this.pintado) return;
      if (this.pintado = s, !e.cartel) return this.el.replaceChildren();
      let c = (a ? $s() : o ? ec() : tc())[e.cartel],
        l = Ws(a || o),
        u = l.indexOf(e.cartel),
        d = u < 0 ? null : k(`span`, {
          class: `puntos-guia`
        }, ...l.map((t, n) => k(`i`, {
          class: n < u || n === u && e.hecho ? `hecho` : n === u ? `actual` : void 0
        }))),
        f = u < 0 ? c.titulo : `${u+1}/${l.length} · ${c.titulo}`,
        p = c.teclas();
      this.el.replaceChildren(k(`div`, {
        class: `cartel-guia${e.hecho?` hecho`:``}${n?` pausa`:``}`,
        "data-forma": `/16 /16`
      }, n ? k(`span`, {
        class: `pausa-guia`
      }, L().ftue.pausa) : null, k(`span`, {
        class: `ti-guia`
      }, f), p.length > 0 ? k(`span`, {
        class: `teclas-guia`
      }, ...p) : null, k(`p`, {}, c.texto), i ? nc(i) : null, r.length > 0 ? k(`span`, {
        class: `banco-guia`
      }, ...r.map(e => k(`span`, {
        class: `del-banco${e.elegido?` elegido`:``}${e.ko?` ko`:``}`,
        "data-forma": `/ /`
      }, e.nombre.toUpperCase()))) : null, e.hecho && c.hecho ? k(`span`, {
        class: `ok-guia`
      }, c.hecho) : null, d)), this.el.isConnected && E(this.el)
    }
  },
  // Flags and names of the languages: src/languages/languages.json
  ac = 2;

function oc(e) {
  let t = St();
  for (let n of e.querySelectorAll(`.idiomas .bandera`)) {
    let e = n.lang === t;
    n.classList.toggle(`activa`, e), n.setAttribute(`aria-pressed`, String(e))
  }
}

function sc() {
  let e = St();
  return k(`div`, {
    class: `idiomas`,
    role: `group`,
    "aria-label": `Idioma / Language`
  }, ...Tt.map(t => {
    let n = window.PR_IDIOMA.datos(t),
      r = k(`button`, {
        class: `bandera${t===e?` activa`:``}`,
        type: `button`,
        lang: t,
        "aria-label": n.nombre,
        "aria-pressed": String(t === e),
        "data-foco": `idioma-${t}`
      }, tr(n.bandera.grilla, n.bandera.paleta, ac));
    return r.addEventListener(`click`, () => wt(t)), r
  }))
}
var cc = [`....W......`, `...WW....C.`, `WWWWW..C..C`, `WWWWW.C.C.C`, `WWWWW.C.C.C`, `WWWWW.C.C.C`, `WWWWW..C..C`, `...WW....C.`, `....W......`],
  lc = [`....W......`, `...WW......`, `WWWWW.R...R`, `WWWWW..R.R.`, `WWWWW...R..`, `WWWWW..R.R.`, `WWWWW.R...R`, `...WW......`, `....W......`],
  // Effects: a hit spark (fighting game / comic)
  PRchispa = [`.....W.....`, `.W...W...W.`, `..W.WWW.W..`, `...WWWWW...`, `..WWWCWWW..`, `WWWWCCCWWWW`, `..WWWCWWW..`, `...WWWWW...`, `..W.WWW.W..`, `.W...W...W.`, `.....W.....`],
  PRchispaMuda = [`R....W.....`, `.R...W...W.`, `..R.WWW.W..`, `...RWWWW...`, `..WWRCWWW..`, `WWWWCRCWWWW`, `..WWWCRWW..`, `...WWWWR...`, `..W.WWW.R..`, `.W...W...R.`, `.....W....R`],
  // Music: two beamed notes
  uc = [`...WWWWWWWW`, `...WWWWWWWW`, `...W......W`, `...W......W`, `...W......W`, `...W......W`, `.WWW....WWW`, `WWWW...WWWW`, `WWWW...WWWW`, `.WW.....WW.`],
  dc = [`R..WWWWWWWW`, `.R.WWWWWWWW`, `..RW......W`, `...R......W`, `...WR.....W`, `...W..R...W`, `.WWW...RWWW`, `WWWW...WRWW`, `WWWW...WWRW`, `.WW.....WWR`],
  fc = {
    W: `#f2f4f8`,
    C: `#19e6ff`,
    R: `#ff5c6c`
  },
  pc = 2;

function mc({
  boton: e,
  barra: t,
  nota: n,
  barraDeMusica: r
}) {
  let {
    efectosMudos: i,
    volumen: a,
    musica: o,
    musicaMuda: s
  } = se.ajustes, c = w().sonido;
  e.replaceChildren(tr(i ? PRchispaMuda : PRchispa, fc, pc)), e.setAttribute(`aria-pressed`, String(i)), e.setAttribute(`aria-label`, i ? c.activarEfectos : c.silenciarEfectos), e.classList.toggle(`mudo`, i), t.value = String(Math.round(a * 100));
  let l = s || o === 0;
  n.replaceChildren(tr(l ? dc : uc, fc, pc)), n.setAttribute(`aria-pressed`, String(l)), n.setAttribute(`aria-label`, l ? c.activarMusica : c.callarMusica), n.classList.toggle(`mudo`, l), r.value = String(Math.round(o * 100))
}

function hc(e, t, n) {
  let r = k(`input`, {
    class: `volumen ${e}`,
    type: `range`,
    min: `0`,
    max: `100`,
    step: `5`,
    "aria-label": t
  });
  return r.addEventListener(`input`, () => n(Number(r.value) / 100)), r
}

function gc() {
  let e = k(`button`, {
      class: `parlante`,
      type: `button`,
      "data-foco": `sonido`
    }),
    t = w().sonido,
    n = hc(`efectos`, t.volumen, e => se.fijarVolumen(e)),
    r = hc(`musica`, t.musica, e => se.fijarVolumenDeMusica(e)),
    i = k(`button`, {
      class: `parlante nota`,
      type: `button`,
      "data-foco": `musica`
    }),
    a = {
      boton: e,
      barra: n,
      nota: i,
      barraDeMusica: r
    },
    o = k(`div`, {
      class: `sonido`,
      role: `group`
    }, e, n, i, r);
  e.addEventListener(`click`, () => se.alternarEfectos()), i.addEventListener(`click`, () => se.alternarMusica()), mc(a);
  let s = se.escuchar(() => {
    if (!o.isConnected) return void s();
    mc(a)
  });
  return o
}
var _c = null;

function vc(e) {
  _c = e && (() => {
    window.__PR_ANTES_DE_INICIO?.(), e()
  })
}
var yc = `HOME`;

function bc(e) {
  let h = e === `HOME` || e === `INICIO`,
    t = typeof e == `string` ? h ? _c : null : e.ir,
    n = typeof e == `string` ? h ? w().inicio : e : e.texto;
  if (!t) return n;
  let r = k(`button`, {
    class: `miga-ir`,
    type: `button`,
    "data-foco": `miga-${n.toLowerCase()}`
  }, n);
  return r.addEventListener(`click`, () => t()), r
}

function xc() {
  let e = _c;
  if (!e) return Ti(`chico`);
  let t = k(`button`, {
    class: `logo-ir`,
    type: `button`,
    "data-foco": `logo-home`,
    "aria-label": w().irAlHome
  }, Ti(`chico`));
  return t.addEventListener(`click`, () => e()), t
}

function Sc(e = {}) {
  let t = e.miga ?? [],
    n = t.length > 0 ? k(`nav`, {
      class: `miga`,
      "aria-label": w().dondeEstas
    }, ...t.flatMap((e, n) => n === t.length - 1 ? [k(`b`, {
      "aria-current": `page`
    }, typeof e == `string` ? e : e.texto)] : [bc(e), k(`i`, {
      "aria-hidden": `true`
    }, `›`)])) : null;
  return k(`header`, {
    class: `cabecera`
  }, xc(), n, k(`div`, {
    class: `der`
  }, ...e.derecha ?? []))
}

function Cc(e) {
  let t = k(`button`, {
    class: `chip-cab esc`,
    type: `button`,
    "data-forma": `/ /`
  }, T(`volver`), w().volver);
  return t.addEventListener(`click`, () => e()), t
}
var wc = `button:not(:disabled), a[href], input:not(:disabled), select, textarea, [tabindex]:not([tabindex='-1'])`;

function Tc(e, t) {
  let n = [...e.querySelectorAll(wc)],
    r = n[0],
    i = n.at(-1);
  if (!r || !i) return;
  // (the box itself or a part that scrolls focused, tabindex -1: none of its controls is)
  let a = document.activeElement?.tabIndex < 0 || !e.contains(document.activeElement);
  t.shiftKey && (a || document.activeElement === r) ? (t.preventDefault(), i.focus({
    preventScroll: !0
  })) : !t.shiftKey && (a || document.activeElement === i) && (t.preventDefault(), r.focus({
    preventScroll: !0
  }))
}

// t.locked: only its own buttons close it (an update being downloaded, update-notice.js), not a click outside nor its key
function Ec(e, t) {
  let n = document.activeElement instanceof HTMLElement ? document.activeElement : null,
    r = !0,
    i = () => {
      r && (r = !1, u.disconnect(), s.remove(), n?.focus({
        preventScroll: !0
      }), t.alCerrar?.())
    },
    a = D(w().cerrar, i, {
      tecla: t.locked ? null : `volver`,
      clase: `cerrar-cuadro`
    }),
    o = ct({
      acento: `propio`,
      titulo: t.titulo,
      enLaCabeza: t.etiqueta ? [k(`span`, {
        class: `sello`
      }, t.etiqueta)] : [],
      clase: `cuadro ${t.clase??``}`.trim(),
      // tabindex: a click on an empty part leaves the focus on the box, not on the page, so its keys (ESC) go on working
      attrs: {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": t.titulo,
        tabindex: `-1`
      }
    }, k(`div`, {
      class: `cuerpo-cuadro`
    }, ...t.cuerpo), k(`div`, {
      class: `acciones-cuadro sombra-chica`
    }, ...t.acciones ?? [], a)),
    s = k(`div`, {
      class: `velo-cuadro`
    }, o),
    // A focused control that is turned off or redrawn leaves the focus on the page: it goes to the box (the top one)
    u = new MutationObserver(() => {
      let e = document.activeElement;
      e && e !== document.body && !e.disabled && wo(e) || To() !== o || o.focus({
        preventScroll: !0
      })
    });
  // (the click outside would also take the focus out of the box)
  return t.locked && s.addEventListener(`mousedown`, e => {
    e.target === s && e.preventDefault()
  }), s.addEventListener(`pointerdown`, e => {
    if (e.target === s) return t.locked ? void 0 : i();
    // The part that scrolls takes the focus of a click on it, not the box: the keys that scroll it go on working
    for (let t = e.target; t instanceof Element && t !== o; t = t.parentElement)
      if (t.scrollHeight > t.clientHeight && /auto|scroll/.test(getComputedStyle(t).overflowY)) {
        t.tabIndex < 0 && (t.tabIndex = -1);
        break
      }
  }), o.addEventListener(`keydown`, e => {
    if (PRk().es(e, `siguienteCampo`)) return Tc(o, e);
    if (prFlechas(o, e, !0) || PRk().principal(e)) return;
    PRk().es(e, `volver`) && (e.stopPropagation(), e.preventDefault(), t.locked || i())
  }), e.append(s), E(s), (t.acciones?.[0] ?? a).focus({
    preventScroll: !0
    // (its main button turned off: the box itself)
  }), o.contains(document.activeElement) || o.focus({
    preventScroll: !0
  }), u.observe(o, {
    childList: !0,
    subtree: !0,
    attributeFilter: [`disabled`, `hidden`]
  }), {
    el: s,
    cerrar: i
  }
}
// Keyboard / gamepad windows: the status note goes on the buttons row, on the left, so a message never pushes the window
function prNotaEnPie(e, t) {
  let n = e.querySelector(`.acciones-cuadro`),
    r = k(`div`, {
      class: `pie-mando`
    }, t);
  n.before(r), r.append(n)
}
window.__PR_UI = {
  modal: (e, t) => Ec(e, t),
  boton: (e, t, n) => D(e, t, n),
  formar: e => E(e),
  // The game's "?" button with its tooltip (text, {lado, alinear}); for NETWORK BATTLE (online-screen.js)
  ayuda: (e, t) => tv(e, t),
  // Arrow keys move focus to the nearest [data-foco] in that direction (container, key event, current element)
  navegar: (e, t, n) => go(e, t, n),
  // Keyboard arrows on a screen built in src/server (container, keydown event): true if focus moved
  flechas: (e, t) => prFlechas(e, t),
  // NETWORK BATTLE: your own card in the gym rivals' style (prFichaPropia)
  fichaPropia: (e, t, n, r) => prFichaPropia(e, t, n, r),
  tipo: e => mr(e),
  // Pokémon picture in HTML (combat log, combat-log.js): key, direction (frente / propio / rival), sizes, shiny
  sprite: (e, t, n, r) => jp(e, t, n, r),
  // An item's icon as the shop draws it (id, size: 2 in the inventory grid); for GIFTS (gifts.js)
  iconoObjeto: (e, t) => sg(e, t),
  // Sprite sizes of the shop's Pokémon cards (Rainbow Dust, vitamins...)
  tamCarta: () => DS,
  // HALL OF FAME: a champion team's photo (team [{dex, shiny, baya}], arena, when it was won)
  fotoCampeones: (e, t, n) => PRfotoCampeones(e, t, n),
  // A challenge mode's key by its number (run.modo: 0 the story, 10 the single tournament)
  claveModo: e => Ve[e] ?? null
};
var Dc = {
    nivel: `facil`,
    mapa: `estadio`
  },
  Oc = 4e3,
  kc = class {
    d;
    cortarCuenta = null;
    constructor(e) {
      this.d = e
    }
    prueba(e, t) {
      this.pelear(e, t)
    }
    dejar() {
      window.__PR_PAUSA?.fuera(), this.cortarCuenta?.(), this.d.terminarPrueba(`salto`)
    }
    ponerBotonDeArriba() {
      ts({
        texto: C().contraLaCpu.saltarPrueba,
        titulo: C().contraLaCpu.saltarPruebaTitulo,
        accion: () => this.dejar()
      }), window.__PR_PAUSA?.enCombate(() => !this.terminada, () => this.dejar(), `tutorial`)
    }
    async pelear(e, t) {
      this.terminada = !1;
      let {
        d: n
      } = this, r = Oi(C().contraLaCpu.preparandoLaArena);
      n.ponerPantalla({
        teclado: null,
        soltar: () => r.soltar()
      }), n.arena.hidden = !0, n.app.hidden = !1, n.montar(r.el), this.ponerBotonDeArriba();
      let i = document.getElementById(`arena-fin`);
      try {
        let a = await n.sesion();
        i && (i.hidden = !0);
        let o = {
          nivel: Dc.nivel,
          mapa: Dc.mapa,
          guia: new rc,
          skin: `oak`
        };
        await a.iniciar(e, t, ({
          resultado: n
        }) => this.final(n, e, t), {
          ...o,
          progreso: e => r.estado(C().contraLaCpu.preparandoLosEfectos(Math.round(e * 100)), null),
          alSortearArena: e => r.detalle(C().contraLaCpu.arena(e.toUpperCase())),
          alArrancar: () => {
            n.app.hidden = !0, n.arena.hidden = !1
          }
        })
      } catch (i) {
        window.PR_CONSOLA.error(`noPartida`, null, i), is(i), n.arena.hidden = !0, n.app.hidden = !1, r.error(C().contraLaCpu.errorDeCarga, () => void this.pelear(e, t), () => this.dejar()), n.ponerPantalla({
          teclado: e => PRk().es(e, `volver`) && this.dejar(),
          soltar: () => r.soltar()
        })
      }
    }
    final(e, t, n) {
      this.terminada = !0, window.__PR_PAUSA?.fuera();
      let r = document.getElementById(`arena-fin`);
      if (!r) return this.d.terminarPrueba();
      this.cortarCuenta = os(r, {
        resultado: e,
        texto: C().contraLaCpu.finDePrueba(startersCount()),
        solo: Oc,
        primario: {
          texto: C().contraLaCpu.elegirStarters(startersCount()),
          accion: () => this.d.terminarPrueba()
        }
      })
    }
  },
  // The game's connection is always the local client (server/logic/local-server.js), installed with the profile
  Ac = (e, t) => window.__PR_NUEVO(e, t),
  jc = {
    poner: (e, t) => setTimeout(e, t),
    quitar: e => clearTimeout(e)
  },
  Mc = [2e3, 4e3, 8e3, 15e3, 3e4];

function Nc(e, t) {
  return e.tipo === `apagada` ? `apagada` : e.tipo === `cargando` ? `cargando` : e.tipo === `sinSesion` ? `invitado` : !t || t.fase === `desconectado` || t.fase === `conectando` ? `conectando` : t.fase === `cerrado` ? `desconectada` : t.social?.cuenta ? `lista` : `conectando`
}

function Pc(e) {
  let t = e?.social;
  return !!(t && !t.cuenta && t.aviso?.error)
}
var Fc = class {
    cliente = null;
    soltarCliente = null;
    aviso = null;
    reintento = null;
    reintentos = 0;
    oyentes = new Set;
    sesion;
    url;
    apodoDeSala;
    crearCliente;
    reloj;
    constructor(e, t, n, r = Ac, i = jc) {
      this.sesion = e, this.url = t, this.apodoDeSala = n, this.crearCliente = r, this.reloj = i, e.alCambiar((e, t) => this.alCambiarSesion(e, t)), e.actual.tipo === `conSesion` && this.conectar()
    }
    get clienteActual() {
      return this.cliente
    }
    usuario() {
      let e = this.sesion.token();
      return e ? ti(e) : null
    }
    vista() {
      let e = this.cliente?.actual ?? null;
      return {
        fase: Nc(this.sesion.actual, e),
        lobby: e,
        aviso: this.aviso ?? (this.sesion.actual.tipo === `sinSesion` ? this.sesion.actual.error ?? null : null)
      }
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    conectar() {
      if (this.sesion.actual.tipo !== `conSesion`) return;
      let e = this.cliente?.actual;
      if (!(this.cliente && e && e.fase !== `cerrado` && e.fase !== `desconectado`)) {
        if (this.aviso = null, !this.cliente) {
          let e = this.crearCliente(this.url, () => this.sesion.token());
          this.cliente = e;
          let t = e.alCambiar(e => this.alCambiarSocket(e)),
            n = e.alMensaje(e => {
              e.t === `error` && e.codigo === `token` && this.salir(M().sesionInvalida)
            });
          this.soltarCliente = () => {
            t(), n()
          }
        }
        this.cliente.conectar(this.apodoDeSala()), this.avisar()
      }
    }
    reintentar() {
      if (this.quitarReintento(), this.sesion.actual.tipo !== `conSesion` || !this.cliente) return this.conectar();
      let e = this.cliente.actual.fase;
      if (e === `cerrado` || e === `desconectado`) return this.conectar();
      Pc(this.cliente.actual) && (this.aviso = null, this.cliente.conectar(this.apodoDeSala()))
    }
    entrar(e) {
      this.aviso = null, this.sesion.entrar(e)
    }
    async salir(e = null) {
      this.cerrarCliente(), await this.sesion.salir(), this.aviso = e, this.avisar()
    }
    alCambiarSesion(e, t) {
      e.tipo === `conSesion` ? t === `renovo` && this.cliente?.abierto && !this.cliente.saludando ? this.cliente.renovar(e.token) : this.conectar() : this.cerrarCliente(), this.avisar()
    }
    alCambiarSocket(e) {
      if (e.social?.borrada) {
        let {
          completa: t
        } = e.social.borrada;
        this.salir(t ? M().cuentaBorrada : M().cuentaBorradaParcial)
      } else e.social?.cuenta ? this.reintentos = 0 : Pc(e) && this.programarReintento(), this.avisar()
    }
    programarReintento() {
      if (this.reintento !== null) return;
      let e = Mc[Math.min(this.reintentos, Mc.length - 1)] ?? 3e4;
      this.reintentos++, this.reintento = this.reloj.poner(() => {
        this.reintento = null, Pc(this.cliente?.actual ?? null) && this.reintentar()
      }, e)
    }
    quitarReintento() {
      this.reintento !== null && this.reloj.quitar(this.reintento), this.reintento = null
    }
    cerrarCliente() {
      this.quitarReintento(), this.reintentos = 0, this.soltarCliente?.(), this.soltarCliente = null, this.cliente?.cerrar(), this.cliente = null
    }
    avisar() {
      let e = this.vista();
      for (let t of this.oyentes) t(e)
    }
  },
  Ic = `acid.aerial-ace.agility.air-slash.aqua-jet.aura-sphere.blizzard.body-slam.bounce.brave-bird.brick-break.bug-buzz.bulk-up.\
bulldoze.calm-mind.circle-throw.close-combat.counter.crabhammer.crunch.dark-pulse.dazzling-gleam.dig.discharge.dive.double-edge.\
dragon-pulse.dragon-tail.drill-peck.earth-power.earthquake.electroweb.energy-ball.extreme-speed.fire-blast.fire-punch.flame-charge.\
flamethrower.flare-blitz.flash-cannon.flip-turn.fly.focus-blast.gust.haze.headbutt.heat-wave.high-jump-kick.hurricane.hyper-beam.\
ice-beam.ice-punch.ice-shard.icy-wind.iron-tail.leech-seed.lick.light-screen.mach-punch.mega-drain.megahorn.mirror-coat.\
moonblast.outrage.phantom-force.play-rough.poison-jab.poison-sting.power-whip.protect.psybeam.psychic.psyshock.quick-attack.\
razor-leaf.recover.reflect.roar.rock-slide.rock-throw.rock-tomb.roost.scald.scary-face.shadow-ball.sleep-powder.sludge-bomb.\
solar-beam.stealth-rock.stone-edge.string-shot.stun-spore.substitute.sucker-punch.supercell-slam.superpower.surf.swords-dance.\
taunt.teleport.thunder.thunder-punch.thunder-wave.thunderbolt.toxic.tri-attack.u-turn.waterfall.whirlwind.wild-charge.will-o-wisp.\
x-scissor.tackle.scratch.water-gun.ember.thunder-shock.vine-whip.fury-swipes.peck.bubble.growl.tail-whip.bind.night-slash.bite.\
confusion.hypnosis.leer.swift.poison-powder.double-kick.wing-attack.bubble-beam.aurora-beam.karate-chop.low-kick.astonish.\
absorb.mud-slap.smog.twister.pursuit.bug-bite.metal-claw.screech.charm.sand-attack.supersonic.confuse-ray.disable.poison-gas.\
harden.withdraw.defense-curl.growth.focus-energy.take-down.rollout.pound.stomp.slam.horn-attack.slash.fury-attack.double-slap.\
rage.water-pulse.flame-wheel.spark.fire-fang.ice-fang.thunder-fang.zen-headbutt.assurance.fire-spin.night-shade.sludge.ancient-power.\
power-gem.silver-wind.disarming-voice.dragon-rage.dragon-breath.vacuum-wave.hex.extrasensory.giga-drain.charge-beam.mud-shot.\
incinerate.mystical-fire.aeroblast.belly-drum.bullet-punch.cotton-spore.cross-chop.cross-poison.dynamic-punch.feint-attack.\
fury-cutter.future-sight.hidden-power.hydro-pump.hyper-voice.icicle-crash.iron-head.lunge.mean-look.milk-drink.moonlight.\
morning-sun.octazooka.pain-split.powder-snow.present.rapid-spin.reversal.rock-smash.sacred-fire.seed-bomb.smack-down.spider-web.\
spikes.steel-wing.sweet-kiss.synthesis.triple-kick.volt-switch.whirlpool.zap-cannon.soft-boiled.flash.sunny-day.rain-dance.\
sandstorm.snowscape.defog.transform.self-destruct.explosion.thief.covet.rock-polish.work-up.sharpen.meditate.amnesia.acid-armor.\
barrier.dragon-dance.nasty-plot.quiver-dance.shell-smash.splash.cut.strength.mega-punch.leaf-blade.brutal-swing.egg-bomb.\
mega-kick.jump-kick.rolling-kick.hyper-fang.dizzy-punch.leech-life.volt-tackle.sonic-boom.bone-club.twineedle.bonemerang.\
comet-punch.pin-missile.icicle-spear.spike-cannon.rock-blast.barrage.shadow-bone.glare.sing.lovely-kiss.slack-off.smokescreen.\
kinesis.double-team.rest.seismic-toss.psywave.super-fang.flail.pay-day.thrash.petal-dance.dream-eater.sky-attack.meteor-assault.\
psystrike.focus-punch.bide.perish-song.mist.bone-rush.endure.nightmare.electric-terrain.grassy-terrain.psychic-terrain.trick-room.\
wonder-room.magic-room.gravity.liquidation.wave-crash.raging-bull.air-cutter.arm-thrust.attack-order.blast-burn.blaze-kick.\
bullet-seed.charge.crush-claw.dark-void.doom-desire.dragon-ascent.dragon-claw.draining-kiss.eruption.facade.flame-burst.\
frenzy-plant.hydro-cannon.iron-defense.judgment.knock-off.luster-purge.magical-leaf.magma-storm.meteor-mash.mist-ball.needle-arm.\
overheat.payback.poison-tail.pounce.psycho-boost.psycho-cut.roar-of-time.rock-wrecker.seed-flare.shadow-force.shadow-punch.\
shock-wave.signal-beam.sky-uppercut.spacial-rend.struggle-bug.water-spout.wood-hammer.yawn.wish.leaf-storm.draco-meteor.aqua-tail.muddy-water.steel-beam.fissure.guillotine.horn-drill.sheer-cold.destiny-bond.memento.healing-wish.final-gambit.mind-reader.lock-on.alluring-voice.scale-shot.gyro-ball.smart-strike.shadow-claw.last-resort.giga-impact.triple-dive.reflect-type.boomburst.electro-ball.scorching-sands.high-horsepower.toxic-spikes.venoshock.misty-explosion.attract.captivate.grass-knot.heavy-slam.heat-crash.sky-drop.minimize.pluck.weather-ball.terrain-pulse.tera-blast.return.frustration.pika-papow.veevee-volley.natural-gift`.split(`.`),
  Lc = new Map(Ic.flatMap((e, t) => e ? [[e, t + 1]] : [])),
  Rc = e => Lc.get(e),
  Bc = e => {
    let t = Number.isInteger(e) && e >= 1 ? Ic[e - 1] : void 0;
    return t || void 0
  },
  Vc = e => [...new Set(e.flatMap(e => Bc(e) ?? []))];

function Hc(e) {
  let t = new Map,
    n = new Map;
  for (let [r, i] of Object.entries(e)) t.set(r, i.dex), n.set(i.dex, r);
  return {
    dexDe: e => t.get(e),
    especieDe: e => n.get(e)
  }
}

function Uc(e, t) {
  let n = [];
  for (let r of e.miembros) {
    let e = t.dexDe(r.key);
    e !== void 0 && n.push({
      dex: e,
      movimientos: r.movimientos.map(Rc).filter(e => e !== void 0)
    })
  }
  return {
    nombre: e.nombre,
    miembros: n
  }
}

function Wc(e, t) {
  let n = null,
    r = [];
  for (let i of e.miembros) {
    let e = t.especieDe(i.dex);
    if (e === void 0) {
      n = `especie`;
      continue
    }
    let a = [];
    for (let e of i.movimientos) {
      let t = Bc(e);
      t === void 0 ? n ??= `movimiento` : a.includes(t) || a.push(t)
    }
    r.push({
      key: e,
      movimientos: a
    })
  }
  return {
    equipo: {
      nombre: e.nombre,
      miembros: r
    },
    desconocido: n
  }
}

function Gc(e) {
  let t = ja(e.equipos),
    n = [],
    r = new Map,
    i = null;
  t.forEach((t, a) => {
    t.miembros.length !== 0 && (a === e.activo && (i = n.length), r.set(a, n.length), n.push({
      nombre: Oa(t.nombre) || `${I.prefijo} ${a+1}`,
      miembros: t.miembros.map(e => ({
        key: e.key,
        movimientos: [...e.movimientos]
      }))
    }))
  });
  let a = ya((e.favoritos ?? []).map(e => r.get(e) ?? -1), Math.min(n.length, I.max));
  return {
    equipos: n.slice(0, I.max),
    activo: i !== null && i < I.max ? i : null,
    favoritos: a
  }
}

function Kc(e, t) {
  switch (e.t) {
    case `guardarEquipo`:
      return {
        t: e.t, n: e.n, slot: e.slot, equipo: Uc(e.equipo, t)
      };
    case `favoritosEquipos`:
      return {
        t: e.t, n: e.n, favoritos: [...e.favoritos]
      };
    default:
      return {
        ...e
      }
  }
}

function qc(e, t) {
  return {
    ...e,
    equipos: e.equipos.map(e => Wc(e, t).equipo)
  }
}
var Jc = e => ({
    equipos: e.equipos,
    activo: e.activo,
    favoritos: ya(e.favoritos, e.equipos.length)
  }),
  Yc = (e = [], t = []) => e.length === t.length && e.every((e, n) => e === t[n]),
  Xc = (e, t) => JSON.stringify(e) === JSON.stringify(t);

function Zc(e, t) {
  return e.equipos.length !== t.equipos.length || !e.equipos.every((e, n) => Xc(e, t.equipos[n])) || !Yc(e.favoritos, t.favoritos) ? !1 : t.activo === null || t.activo === e.activo
}

function Qc(e, t) {
  if (e.equipos.length !== t.equipos.length + 1) return -1;
  let n = e.equipos.findIndex((e, n) => !Xc(e, t.equipos[n]));
  return e.equipos.every((e, r) => r === n || Xc(e, t.equipos[r < n ? r : r - 1])) ? n : -1
}

function $c(e, t) {
  if (t.equipos.length === 0) return null;
  let n = Qc(e, t);
  if (n >= 0) return {
    t: `borrarEquipo`,
    slot: n
  };
  for (let [n, r] of t.equipos.entries())
    if (!Xc(e.equipos[n], r)) return {
      t: `guardarEquipo`,
      slot: n,
      equipo: r
    };
  return e.equipos.length > t.equipos.length ? {
    t: `borrarEquipo`,
    slot: e.equipos.length - 1
  } : t.activo !== null && t.activo !== e.activo ? {
    t: `activarEquipo`,
    slot: t.activo
  } : Yc(e.favoritos, t.favoritos) ? null : {
    t: `favoritosEquipos`,
    favoritos: t.favoritos ?? []
  }
}

function el(e, t) {
  return Na({
    equipos: e.equipos,
    activo: e.activo ?? 0,
    favoritos: e.favoritos
  }, t).guardados
}
var tl = `arena.equipos.cuenta.`,
  nl = {
    copia: e => `${tl}${e}`,
    ultima: `arena.equipos.ultimaCuenta`
  },
  rl = 32768,
  il = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/,
  al = /^[0-9a-f]{8}$/;

function ol(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619) >>> 0;
  return t.toString(16).padStart(8, `0`)
}

function sl(e, t, n) {
  try {
    let r = e?.getItem(nl.copia(t));
    if (!r || r.length > rl) return null;
    let i = JSON.parse(r),
      {
        guardados: a
      } = Na(i, n);
    return a ? i.usuario === void 0 ? {
      guardados: a,
      pendiente: i.pendiente === !0
    } : typeof i.usuario == `string` && al.test(i.usuario) ? {
      guardados: a,
      pendiente: i.pendiente === !0,
      usuario: i.usuario
    } : null : null
  } catch {
    return null
  }
}

function cl(e, t, n) {
  try {
    if (!e) return !1;
    let {
      equipos: r,
      activo: i,
      favoritos: a
    } = n.guardados, o = r.map(e => ({
      miembros: e.miembros.map(e => ({
        key: e.key,
        movimientos: [...e.movimientos]
      })),
      ...e.nombre ? {
        nombre: e.nombre
      } : {}
    })), s = a?.length ? {
      favoritos: [...a]
    } : {}, c = n.usuario ? {
      usuario: n.usuario
    } : {};
    return e.setItem(nl.copia(t), JSON.stringify({
      equipos: o,
      activo: i,
      ...s,
      pendiente: n.pendiente,
      ...c
    })), !0
  } catch {
    return !1
  }
}

function ll(e) {
  try {
    let t = e?.getItem(nl.ultima) ?? ``;
    return il.test(t) ? t : null
  } catch {
    return null
  }
}

function ul(e, t, n) {
  try {
    if (!e?.key || e.length === void 0) return;
    let r = [];
    for (let n = 0; n < e.length; n++) {
      let i = e.key(n);
      i?.startsWith(tl) && i !== nl.copia(t) && r.push(i)
    }
    for (let t of r) {
      let r = t.slice(21);
      (!il.test(r) || !sl(e, r, n)?.pendiente) && e.removeItem(t)
    }
  } catch {}
}

function dl(e, t, n) {
  try {
    n === null ? e?.removeItem(t) : e?.setItem(t, n)
  } catch {}
}

function fl(e) {
  let t = P().cuenta;
  return t.noGuardo(t.rechazo[e])
}
var pl = () => P().cuenta.sinCuenta,
  ml = `arena.equipos.v2`,
  hl = 32768;

function gl(e) {
  return {
    equipos: ja([e]),
    activo: 0
  }
}

function _l(e, t) {
  let n = [];
  try {
    let r = e?.getItem(ml);
    if (r && r.length > hl) n = [P().problemas.equiposGrandes];
    else if (r) {
      let {
        guardados: e,
        problemas: i
      } = Na(JSON.parse(r), t);
      if (e) return {
        guardados: e,
        problemas: i,
        migrado: !1
      };
      n = i
    }
  } catch {
    n = [P().problemas.equiposIlegibles]
  }
  let r = Ja(e, t),
    i = [...n, ...r?.problemas ?? []];
  return {
    guardados: r && r.equipo.miembros.length > 0 ? gl(r.equipo) : null,
    problemas: i,
    migrado: !0
  }
}

function vl(e, t) {
  try {
    if (!e || t.equipos.length === 0) return !1;
    let n = t.equipos.slice(0, I.max).map(e => {
        let t = e.miembros.map(e => ({
            key: e.key,
            movimientos: [...e.movimientos]
          })),
          n = Oa(e.nombre);
        return n ? {
          miembros: t,
          nombre: n
        } : {
          miembros: t
        }
      }),
      r = t.favoritos?.length ? {
        favoritos: [...t.favoritos]
      } : {};
    e.setItem(ml, JSON.stringify({
      equipos: n,
      activo: Ma(t.activo, n.length),
      ...r
    }));
    let i = t.equipos[Ma(t.activo, t.equipos.length)];
    return !i || Ya(e, i)
  } catch {
    return !1
  }
}
var yl = e => e.equipos[Ma(e.activo, e.equipos.length)],
  bl = e => e.equipos.length < I.max;

function xl(e, t) {
  return Number.isInteger(t) && t >= 0 && t < e.equipos.length && t !== e.activo ? {
    ...e,
    activo: t
  } : e
}

function Sl(e, t, n) {
  if (!Number.isInteger(t) || t < 0 || t >= e.equipos.length) return e;
  let r = n.nombre || e.equipos[t]?.nombre || Aa(e.equipos);
  return {
    ...e,
    equipos: e.equipos.map((e, i) => i === t ? {
      ...n,
      nombre: r
    } : e)
  }
}

function Cl(e, t = {
  miembros: []
}) {
  if (!bl(e)) return e;
  let n = {
    ...t,
    nombre: t.nombre || Aa(e.equipos)
  };
  return {
    ...e,
    equipos: [...e.equipos, n],
    activo: e.equipos.length
  }
}

function wl(e, t) {
  if (e.equipos.length <= 1 || !Number.isInteger(t) || t < 0 || t >= e.equipos.length) return e;
  let n = e.equipos.filter((e, n) => n !== t);
  return wa({
    equipos: n,
    activo: t < e.activo ? e.activo - 1 : t === e.activo ? Math.min(t, n.length - 1) : e.activo
  }, Sa(e.favoritos ?? [], t))
}
var El = {
    poner: (e, t) => setTimeout(e, t),
    quitar: e => clearTimeout(e)
  },
  Dl = {
    juntar: 1e3,
    respuesta: 8e3,
    reintento: 15e3,
    demasiados: 6e4
  },
  Ol = 3,
  kl = new Set([`cuentasNoDisponibles`, `sesionVencida`, `flood`, `sinCuenta`]),
  Al = new Set([`lleno`, `hueco`, `noExiste`]),
  jl = {
    equipos: [],
    activo: null,
    favoritos: []
  },
  Ml = class {
    guardados;
    usuario = null;
    codigo = null;
    pendiente = !1;
    cuenta = null;
    canal = null;
    caido = !1;
    enVuelo = null;
    espera = null;
    bloqueado = !1;
    fallosDeForma = 0;
    avisoActual = null;
    problemas = [];
    n = 0;
    deMuestra = !1;
    base = null;
    localDeArranque = !1;
    oyentes = new Set;
    op;
    reloj;
    constructor(e) {
      this.op = e, this.reloj = e.reloj ?? El, this.guardados = this.cargarLocal()
    }
    get equipos() {
      return this.guardados
    }
    get aviso() {
      return this.avisoActual
    }
    get sinArmar() {
      return this.deCuenta ? this.deMuestra : this.localDeArranque
    }
    get listaLeida() {
      return !this.deCuenta || this.cuenta !== null || this.caido && !this.deMuestra
    }
    get deCuenta() {
      return this.usuario !== null || this.codigo !== null
    }
    tomarProblemas() {
      let e = this.problemas;
      return this.problemas = [], e
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    cambiar(e) {
      this.deCuenta && this.cuenta === null && !this.pendiente && this.base === null && (this.base = this.deMuestra ? jl : Gc(this.guardados)), this.guardados = e, this.deMuestra = !1, this.localDeArranque = !1, this.deCuenta ? (this.bloqueado = !1, this.fallosDeForma = 0, this.pendiente = this.cuenta === null || this.enVuelo !== null || !Zc(this.cuenta, Gc(e)), this.guardarCopia(), this.pendiente && this.caido && this.ponerAviso(pl()), this.pendiente && this.programar(Dl.juntar)) : vl(this.op.almacen, e) || window.PR_CONSOLA.warn(`noGuardaEquipos`, null)
    }
    entrar(e) {
      let t = ol(e);
      if (this.usuario === t) return;
      this.deCuenta && this.olvidarCuenta(), this.usuario = t;
      let n = ll(this.op.almacen),
        r = n ? sl(this.op.almacen, n, this.op.reglas) : null;
      if (n && r?.usuario === t) return this.codigo = n, this.guardados = r.guardados, this.pendiente = r.pendiente, this.avisar(`equipos`);
      this.ponerDeMuestra()
    }
    conectar(e, t) {
      (this.canal !== e || this.codigo !== t) && (this.desconectar(), this.codigo !== t && this.cambiarDeCuenta(t), this.canal = e, this.caido = !1, ll(this.op.almacen) !== t && ul(this.op.almacen, t, this.op.reglas), dl(this.op.almacen, nl.ultima, t), this.pedir(`listar`))
    }
    desconectar(e = !1) {
      this.caido = e, (this.enVuelo || e && this.pendiente) && this.ponerAviso(pl()), this.enVuelo &&= (this.reloj.quitar(this.enVuelo.plazo), null), this.quitarEspera(), this.canal = null, this.cuenta = null
    }
    usarLocal() {
      if (!this.deCuenta) return;
      let e = this.codigo;
      this.desconectar(), e !== null && !this.pendiente && dl(this.op.almacen, nl.copia(e), null), dl(this.op.almacen, nl.ultima, null), this.olvidarCuenta(), this.guardados = this.cargarLocal(), this.avisar(`equipos`)
    }
    recibir(e) {
      if (this.codigo !== null && this.canal) {
        if (e.t === `equipos`) return this.alLlegarLista(e);
        e.t === `error` && this.enVuelo && kl.has(e.codigo) && this.falloDeRed()
      }
    }
    cargarLocal() {
      let e = _l(this.op.almacen, this.op.reglas);
      return e.guardados && (e.migrado || e.problemas.length > 0) && vl(this.op.almacen, e.guardados), this.problemas = e.problemas.map(e => P().problemas.deLaCuenta(e)), this.localDeArranque = e.guardados === null, e.guardados ?? this.op.porDefecto()
    }
    olvidarCuenta() {
      this.desconectar(), this.usuario = null, this.codigo = null, this.pendiente = !1, this.bloqueado = !1, this.deMuestra = !1, this.base = null, this.ponerAviso(null)
    }
    cambiarDeCuenta(e) {
      let t = this.codigo === null && this.usuario !== null && this.pendiente && !this.deMuestra,
        n = sl(this.op.almacen, e, this.op.reglas),
        r = n && (n.usuario === void 0 || n.usuario === this.usuario) ? n : null;
      if (this.codigo = e, this.bloqueado = !1, this.ponerAviso(null), t) return this.guardarCopia();
      if (this.base = null, r) return this.guardados = r.guardados, this.pendiente = r.pendiente, this.deMuestra = !1, this.avisar(`equipos`);
      this.pendiente = !1, this.ponerDeMuestra()
    }
    ponerDeMuestra() {
      this.guardados = this.op.porDefecto(), this.deMuestra = !0, this.avisar(`equipos`)
    }
    alLlegarLista(e) {
      let t = this.listaLeida;
      this.usarLista(e), !t && this.listaLeida && this.avisar(`equipos`)
    }
    usarLista(e) {
      this.cuenta = Jc(e);
      let t = this.enVuelo && e.n === this.enVuelo.n ? this.enVuelo : null;
      if (!t) return this.adoptarOSeguir();
      if (this.reloj.quitar(t.plazo), this.enVuelo = null, e.rechazo) return this.alRechazo(e.rechazo);
      this.fallosDeForma = 0, this.ponerAviso(null), this.adoptarOSeguir()
    }
    alRechazo(e) {
      if (e === `demasiados`) return this.programar(Dl.demasiados);
      if (Al.has(e) && ++this.fallosDeForma <= Ol) return this.programar(0);
      this.bloqueado = !0, this.ponerAviso(fl(e))
    }
    adoptarOSeguir() {
      if (this.enVuelo || !this.cuenta) return;
      if (this.base && !Zc(this.cuenta, this.base)) return this.descartarSinBase(this.cuenta);
      if (this.base = null, this.pendiente) return this.programar(0);
      if (this.guardados.equipos.some(e => e.miembros.length === 0)) return;
      let e = el(this.cuenta, this.op.reglas);
      e && (this.deMuestra = !1), e && JSON.stringify(e) !== JSON.stringify(this.guardados) && (this.guardados = e, this.avisar(`equipos`)), this.pendiente = e === null && !this.deMuestra && !Zc(this.cuenta, Gc(this.guardados)), this.guardarCopia(), this.pendiente && this.programar(0)
    }
    descartarSinBase(e) {
      this.base = null, this.pendiente = !1;
      let t = el(e, this.op.reglas);
      this.guardados = t ?? this.op.porDefecto(), this.deMuestra = t === null, this.deMuestra && this.codigo !== null ? dl(this.op.almacen, nl.copia(this.codigo), null) : this.guardarCopia(), this.ponerAviso(P().cuenta.cuentaDistinta), this.avisar(`equipos`)
    }
    programar(e) {
      this.quitarEspera(), this.espera = this.reloj.poner(() => this.seguir(), e)
    }
    quitarEspera() {
      this.espera !== null && this.reloj.quitar(this.espera), this.espera = null
    }
    seguir() {
      if (this.espera = null, !this.canal || this.enVuelo) return;
      if (!this.cuenta) return this.pedir(`listar`);
      if (this.bloqueado || !this.pendiente) return;
      let e = $c(this.cuenta, Gc(this.guardados));
      if (e) return this.pedir(`cambio`, e);
      this.pendiente = !1, this.guardarCopia(), this.ponerAviso(null)
    }
    pedir(e, t) {
      let n = this.canal;
      if (!n) return;
      let r = this.n = this.n % 1e6 + 1,
        i = e === `listar` || !t ? {
          t: `listarEquipos`,
          n: r
        } : {
          ...t,
          n: r
        };
      if (!n.mandarEquipos(i)) return this.falloDeRed();
      this.enVuelo = {
        n: r,
        tipo: e,
        plazo: this.reloj.poner(() => this.falloDeRed(), Dl.respuesta)
      }
    }
    falloDeRed() {
      this.enVuelo && this.reloj.quitar(this.enVuelo.plazo), this.enVuelo = null, this.cuenta = null, this.ponerAviso(pl()), this.canal && this.programar(Dl.reintento)
    }
    guardarCopia() {
      this.codigo === null || this.deMuestra || cl(this.op.almacen, this.codigo, {
        guardados: this.guardados,
        pendiente: this.pendiente,
        ...this.usuario ? {
          usuario: this.usuario
        } : {}
      })
    }
    ponerAviso(e) {
      this.avisoActual !== e && (this.avisoActual = e, this.avisar(`aviso`))
    }
    avisar(e) {
      for (let t of [...this.oyentes]) t(e)
    }
  };

function Nl(e, t, n) {
  let r = null,
    i = null,
    a = null,
    o = () => {
      a?.(), a = null, r = null, i = null
    },
    s = () => {
      let s = t.vista();
      if (s.fase === `apagada` || s.fase === `invitado`) return o(), e.usarLocal();
      if (s.fase === `cargando`) return;
      if (e.entrar(t.usuario() ?? ``), t.clienteActual !== r) {
        o();
        let s = t.clienteActual;
        r = s, i = s && {
          mandarEquipos: e => s.mandarEquipos(Kc(e, n))
        }, a = s?.alMensaje(t => e.recibir(t.t === `equipos` ? qc(t, n) : t)) ?? null
      }
      let c = s.lobby?.social?.cuenta?.codigo;
      s.fase === `lista` && i && c ? e.conectar(i, c) : e.desconectar(s.fase === `desconectada`)
    },
    c = t.alCambiar(s);
  return s(), () => {
    c(), o()
  }
}
var Pl = `poketournament.ingreso`,
  Fl = `poketournament.apodo`;

function Il(e) {
  return e.fase === `apagada` ? `saltar` : e.fase === `cargando` ? `esperar` : e.fase === `invitado` ? (e.invitado ?? !1) && (e.hecho || Fn(e.apodo).ok) ? `saltar` : `mostrar` : `saltar`
}

function Ll(e) {
  let t = e?.cuenta;
  return t ? t.apodo === null ? `falta` : `tiene` : `sinSaber`
}

function Rl(e) {
  return e.fase !== `conectando` && e.fase !== `lista` ? null : e.fase === `conectando` ? e.esperaVencida ? null : `esperar` : e.username === `falta` ? `username` : e.username === `sinSaber` && !e.esperaVencida ? `esperar` : e.historiaCargada ? e.sinEmpezar ? e.pruebaHecha ? `starters` : `prueba` : null : e.esperaVencida ? null : `esperar`
}
var zl = e => `poketournament.prueba.${e}`,
  Bl = `poketournament.historia.entrega`,
  Vl = `poketournament.historia.enCurso`,
  Hl = 1e3,
  Ul = e => new Promise(t => setTimeout(t, e));
async function Wl(e, t, n) {
  let r = o(n.registro);
  if (!r || n.firma !== void 0 && !e.mandar({
      t: `historiaRetomar`,
      pelea: t,
      firma: n.firma
    })) return !1;
  for (let [n, i] of r.entries())
    if (n > 0 && n % 50 == 0 && await Ul(Hl), !e.mandar({
        t: `historiaTramo`,
        pelea: t,
        i: n,
        e: i
      })) return !1;
  let i = Gl(n.vista);
  return e.mandar({
    t: `historiaEntrega`,
    pelea: t,
    tramos: r.length,
    ticks: n.ticks,
    dice: {
      ganador: n.ganador,
      motivo: n.motivo
    },
    ...n.usos ? {
      usos: n.usos
    } : {},
    ...i > 0 ? {
      vista: i
    } : {},
    ...n.eficaces > 0 ? {
      eficaces: Math.min(n.eficaces | 0, 999)
    } : {},
    ...Array.isArray(n.vida) ? {
      vida: n.vida.slice(0, 6)
    } : {},
    // EV (Effort Training): what each of your Pokémon did; the server checks it and decides
    ...Array.isArray(n.esfuerzo) ? {
      esfuerzo: n.esfuerzo.slice(0, 6)
    } : {},
    ...n.iluminacion ? {
      iluminacion: !0
    } : {}
  })
}

function Gl(e) {
  return typeof e == `number` && Number.isInteger(e) && e > 0 ? Math.min(e, i) : 0
}

function Kl(e) {
  eu(Bl, e)
}

function ql(e) {
  Jl()?.pelea === e && nu(Bl)
}

function Jl() {
  let e = tu(Bl);
  if (!e || typeof e.pelea != `string` || typeof e.cuenta != `string` || typeof e.vence != `number` || !e.entrega || !Array.isArray(e.entrega.registro)) return null;
  let t = $l(e.vista),
    {
      firma: n,
      ...r
    } = e.entrega,
    i = typeof n == `string` ? {
      ...r,
      firma: n
    } : r;
  return {
    pelea: e.pelea,
    cuenta: e.cuenta,
    vence: e.vence,
    entrega: i,
    ...t ? {
      vista: t
    } : {}
  }
}

function Yl(e) {
  eu(Vl, e)
}

function Xl(e) {
  let t = Ql();
  t?.pelea === e && eu(Vl, {
    ...t,
    cortada: !0
  })
}

function Zl(e) {
  Ql()?.pelea === e && nu(Vl)
}

function Ql() {
  let e = tu(Vl),
    t = $l(e?.vista);
  return !e || typeof e.pelea != `string` || typeof e.cuenta != `string` || typeof e.vence != `number` || !t ? null : {
    pelea: e.pelea,
    cuenta: e.cuenta,
    vence: e.vence,
    vista: t,
    ...e.cortada === !0 ? {
      cortada: !0
    } : {}
  }
}

function $l(e) {
  let t = e;
  if (!t || typeof t.rival != `string`) return;
  let n = t.ko && Array.isArray(t.ko.propios) && Array.isArray(t.ko.rivales) ? t.ko : void 0;
  return {
    rival: t.rival.slice(0, 40),
    ...n ? {
      ko: n
    } : {}
  }
}

function eu(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify(t))
  } catch {}
}

function tu(e) {
  try {
    let t = sessionStorage.getItem(e);
    return t ? JSON.parse(t) : null
  } catch {
    return null
  }
}

function nu(e) {
  try {
    sessionStorage.removeItem(e)
  } catch {}
}
var ru = [1e3, 2e3, 4e3, 8e3, 15e3],
  iu = [3e4, 6e4, 12e4],
  au = 4e3,
  ou = 3e3,
  su = 18e5,
  cu = new Set([`version`, `token`, `reemplazado`, `limiteConexiones`, `malformado`]);

function lu(e) {
  if (typeof window > `u` || typeof document > `u`) return () => void 0;
  let t = () => {
    document.visibilityState === `visible` && e()
  };
  return window.addEventListener(`online`, e), document.addEventListener(`visibilitychange`, t), () => {
    window.removeEventListener(`online`, e), document.removeEventListener(`visibilitychange`, t)
  }
}
var uu = e => e.actual.fase === `enSala` || e.actual.fase === `jugando`,
  du = class {
    cliente = null;
    soltarMensajes = () => void 0;
    guardada;
    enVuelo = null;
    cortada;
    preguntadaEn = -1;
    detenido = !1;
    ultimoMensaje = 0;
    sondeo = null;
    esperas = new Map;
    avisos = [];
    observadores = new Set;
    reintento = null;
    intentos = 0;
    soltarRed = null;
    d;
    ahora;
    constructor(e) {
      this.d = e, this.ahora = e.ahora ?? Date.now, this.guardada = Jl();
      let t = Ql();
      t && !t.cortada && Zl(t.pelea), this.cortada = t?.cortada ? t : null
    }
    seguir(e) {
      e !== this.cliente && (this.soltarMensajes(), this.cliente = e, this.enVuelo = null, this.soltarMensajes = e?.alMensaje(e => this.recibir(e)) ?? (() => void 0), this.intentar())
    }
    entregar(e, t, n, r) {
      this.guardada = {
        pelea: e,
        cuenta: this.d.cuenta() ?? ``,
        vence: t,
        entrega: n,
        vista: r
      }, Kl(this.guardada), this.intentar()
    }
    marcarEnCurso(e, t, n) {
      Yl({
        pelea: e,
        cuenta: this.d.cuenta() ?? ``,
        vence: t,
        vista: n
      })
    }
    cerrarLaPagina(e) {
      Xl(e)
    }
    terminarEnCurso(e) {
      Zl(e)
    }
    esperar(e, t) {
      return this.esperas.set(e, t), () => {
        this.esperas.get(e) === t && this.esperas.delete(e)
      }
    }
    tomarAvisos() {
      let e = this.d.cuenta(),
        t = [];
      for (let n = this.avisos.length - 1; n >= 0; n--) {
        let r = this.avisos[n];
        r?.cuenta === e && (t.unshift(r.r), this.avisos.splice(n, 1))
      }
      return t
    }
    get pendiente() {
      return this.propia() !== null
    }
    get lista() {
      let e = this.cliente;
      return !!(e?.abierto && e.actual.jugadorId !== null)
    }
    prepararPedido(e) {
      let t = () => this.lista && !this.pendiente;
      return this.cliente?.abierto && !this.pendiente ? Promise.resolve(!0) : new Promise(n => {
        let r = e => {
            this.d.reloj.quitar(a), this.observadores.delete(i), n(e)
          },
          i = () => {
            t() && r(!0)
          },
          a = this.d.reloj.poner(() => r(!1), e);
        this.observadores.add(i), this.detenido = !1, this.cliente?.abierto || this.d.conectar(), this.intentar(), i()
      })
    }
    propia() {
      let e = this.guardada;
      return e && e.cuenta === this.d.cuenta() ? e : null
    }
    cortadaPropia() {
      let e = this.cortada;
      return e && e.cuenta === this.d.cuenta() ? e : null
    }
    recibir(e) {
      this.ultimoMensaje = this.ahora(), e.t === `bienvenida` ? (this.detenido = !1, this.intentar()) : e.t === `error` && cu.has(e.codigo) ? this.detenido = !0 : e.t === `historiaVerificada` && this.alVerificada(e), this.notificar()
    }
    alVerificada(e) {
      let t = this.propia();
      t?.pelea === e.pelea && e.rechazo === `base` || (t?.pelea === e.pelea ? (this.olvidarEntrega(t), this.resolver({
        tipo: `verificada`,
        pelea: e.pelea,
        msg: e,
        guardada: t
      })) : this.cortadaPropia()?.pelea === e.pelea && this.resolverCortada(e.fin?.motivo === `abandono` ? e.fin.anulada === !0 : null)), this.intentar()
    }
    olvidarEntrega(e) {
      this.guardada = null, this.enVuelo = null, ql(e.pelea)
    }
    resolverCortada(e) {
      let t = this.cortada;
      t && (this.cortada = null, Zl(t.pelea), this.resolver({
        tipo: `cortada`,
        pelea: t.pelea,
        vista: t.vista,
        anulada: e
      }, t.cuenta))
    }
    resolver(e, t = e.tipo === `cortada` ? `` : e.guardada.cuenta) {
      let n = this.esperas.get(e.pelea);
      n ? (this.esperas.delete(e.pelea), n(e)) : (this.avisos.push({
        cuenta: t,
        r: e
      }), this.d.avisar()), this.notificar()
    }
    intentar() {
      let e = this.vigente(),
        t = this.cortadaPropia();
      t && this.ahora() > t.vence + su && this.resolverCortada(null);
      let n = e !== null || this.cortadaPropia() !== null;
      if (this.vigilar(n), !n) return;
      let r = this.cliente;
      r?.abierto ? this.lista && (this.preguntarPorLaCortada(r), e && this.mandar(r, e)) : this.detenido || this.d.conectar()
    }
    vigente() {
      let e = this.propia();
      return !e || e.vence > this.ahora() ? e : (this.olvidarEntrega(e), this.resolver({
        tipo: `vencida`,
        pelea: e.pelea,
        guardada: e
      }), null)
    }
    preguntarPorLaCortada(e) {
      let t = this.cortadaPropia();
      t && this.preguntadaEn !== e.conexion && (this.preguntadaEn = e.conexion, e.canalDeHistoria().mandar({
        t: `historiaAbandono`,
        pelea: t.pelea
      }))
    }
    mandar(e, t) {
      let n = e.conexion,
        r = this.enVuelo?.conexion === n ? this.enVuelo : null;
      if (r && this.ahora() - r.desde < (iu[Math.min(r.reenvios, iu.length - 1)] ?? 12e4)) return;
      let i = {
        conexion: n,
        desde: this.ahora(),
        reenvios: r ? r.reenvios + 1 : 0
      };
      this.enVuelo = i, Wl({
        mandar: t => e.conexion === n && e.canalDeHistoria().mandar(t),
        alMensaje: t => e.alMensaje(t)
      }, t.pelea, t.entrega).then(e => {
        !e && this.enVuelo === i && (this.enVuelo = null)
      })
    }
    vigilar(e) {
      if (!e) {
        this.soltarRed?.(), this.soltarRed = null, this.reintento !== null && this.d.reloj.quitar(this.reintento), this.reintento = null, this.intentos = 0;
        return
      }
      if (this.soltarRed ??= (this.d.alVolverLaRed ?? lu)(() => this.volvioLaRed()), this.reintento !== null) return;
      let t = ru[Math.min(this.intentos++, ru.length - 1)] ?? 15e3,
        n = Math.round(t * (.75 + .5 * (this.d.azar ?? Math.random)()));
      this.reintento = this.d.reloj.poner(() => {
        this.reintento = null, this.intentar()
      }, n)
    }
    volvioLaRed() {
      let e = this.cliente,
        t = this.enVuelo;
      this.intentos = 0, e?.abierto && t?.conexion === e.conexion && this.ahora() - t.desde > au && !uu(e) && this.sondear(e), this.intentar()
    }
    sondear(e) {
      if (this.sondeo !== null) return;
      let t = this.ahora(),
        n = e.conexion;
      e.canalDeHistoria().mandar({
        t: `ping`,
        n: 0
      }), this.sondeo = this.d.reloj.poner(() => {
        this.sondeo = null, this.cliente === e && e.abierto && e.conexion === n && this.ultimoMensaje < t && !uu(e) && (e.darPorCaida(), this.intentar())
      }, ou)
    }
    notificar() {
      for (let e of [...this.observadores]) e()
    }
  },
  fu = (e, t, n) => e.coleccion.some(e => e.slot === t) ? {
    ...e,
    coleccion: e.coleccion.map(e => e.slot === t ? n(e) : e)
  } : e;

function pu(e, t, n) {
  let r = (e.find(e => e.objeto === t)?.cantidad ?? 0) + n,
    i = e.filter(e => e.objeto !== t);
  return r > 0 ? [...i, {
    objeto: t,
    cantidad: r
  }].sort((e, t) => e.objeto - t.objeto) : i
}

function mu(e, t, n, r) {
  let i = e.coleccion.find(e => e.slot === t);
  if (!i || i[n] === r || r !== void 0 && !e.inventario.some(e => e.objeto === r)) return e;
  let a = i[n],
    o = a === void 0 ? e.inventario : pu(e.inventario, a, 1),
    s = r === void 0 ? o : pu(o, r, -1);
  return {
    ...fu(e, t, e => {
      let {
        [n]: t, ...i
      } = e;
      return r === void 0 ? i : {
        ...i,
        [n]: r
      }
    }),
    inventario: s
  }
}

function hu(e, t, n) {
  let r = e.progreso,
    i = e.coleccion.find(e => e.slot === t);
  if (!r || !i) return e;
  let a = Math.max(0, Math.min(n, Math.max(i.nivel, $e(r.medallas)) - i.nivel, r.caramelos));
  return a === 0 ? e : {
    ...fu(e, t, e => ({
      ...e,
      nivel: e.nivel + a
    })),
    progreso: {
      ...r,
      caramelos: r.caramelos - a
    }
  }
}

function gu(e) {
  switch (e.t) {
    case `historiaEquipos`:
      return t => t.progreso ? {
        ...t,
        equipos: {
          // Keep each team's `sets` and mark the state as a guess: until the server answers, the collection still
          // has the previous team's attacks and `ponerSetsDelEquipo` must keep covering for it (no flicker)
          equipos: e.guardados.equipos.map(e => {
            let n = t.equipos?.equipos.find(t => t.nombre === e.nombre)?.sets;
            return {
              nombre: e.nombre,
              lugares: [...e.lugares],
              ...n ? {
                sets: n
              } : {}
            }
          }),
          activo: e.guardados.activo,
          favoritos: [...e.guardados.favoritos],
          predicho: !0
        }
      } : t;
    case `historiaMovimientos`:
      return t => fu(t, e.slot, t => ({
        ...t,
        movimientos: [...e.movimientos]
      }));
    case `equipar`:
      return t => mu(t, e.slot, `objeto`, e.objeto);
    case `baya`:
      return t => mu(t, e.slot, `baya`, e.baya);
    case `historiaSubir`:
      return e.evolucionar ? null : t => hu(t, e.slot, e.niveles);
    default:
      return null
  }
}
var _u = {
  cargada: !1,
  progreso: null,
  coleccion: [],
  run: null,
  equipos: null,
  rechazo: null,
  recompensas: null,
  rival: null,
  inventario: [],
  catalogo: null,
  boleto: null,
  caramelo: null,
  polvoIris: null,
  safari: null,
  misiones: null
};

function vu(e, t) {
  return t.t === `historia` ? bu(e, t) : t.t === `estadoSafari` || t.t === `estadoMisiones` ? yu(e, t) : t.t === `marketCatalogo` ? {
    ...e,
    catalogo: t.objetos,
    boleto: t.boleto ?? null,
    repelente: t.repelente ?? null,
    superrepelente: t.superrepelente ?? null,
    caramelo: t.caramelo ?? null,
    polvoIris: t.shiny ?? null
  } : t.t === `historiaVerificada` && t.historia ? {
    ...e,
    recompensas: t.historia
  } : e
}

function yu(e, t) {
  if (t.t === `estadoSafari`) {
    let {
      t: n,
      n: r,
      rechazo: i,
      ...a
    } = t;
    return {
      ...e,
      safari: a
    }
  }
  let {
    t: n,
    n: r,
    rechazo: i,
    ...a
  } = t;
  return {
    ...e,
    misiones: a
  }
}

function bu(e, t) {
  let oculto = Array.isArray(t.shinyOculto) ? t.shinyOculto : e.shinyOculto || [];
  window.__PR_SHINY_OCULTO = new Set(oculto);
  return {
    ...e,
    cargada: !0,
    progreso: t.progreso,
    coleccion: t.coleccion,
    run: t.run,
    equipos: t.equipos ?? null,
    rechazo: t.rechazo ? {
      n: t.n ?? null,
      motivo: t.rechazo
    } : null,
    rival: t.rival ?? e.rival,
    inventario: t.inventario ?? [],
    shinyOculto: oculto,
    megasShiny: Array.isArray(t.megasShiny) ? t.megasShiny : e.megasShiny || [],
    combates: t.combates ?? e.combates ?? 0,
    tiradas: t.tiradas ?? e.tiradas ?? 0,
    levelUps: t.levelUps !== void 0 ? t.levelUps : e.levelUps ?? null
  }
}

function xu(e) {
  return Array.from({
    length: Ie
  }, (e, t) => t + 1).filter(t => dt(e.medallas, t - 1))
}

function Cu(e) {
  let t = new Set(e.map(e => e.dex));
  for (let n of window.__PR_LAB?.pokedex?.() ?? []) t.add(n);
  return [...t].sort((e, t) => e - t)
}
var wu = class {
    servidor = _u;
    visto = _u;
    predicciones = new Map;
    proximo = 1;
    oyentes = new Set;
    canal;
    soltar;
    constructor(e) {
      this.canal = e, this.soltar = e.alMensaje(e => this.recibir(e))
    }
    get actual() {
      return this.visto
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    pedir(e) {
      let t = this.proximo;
      if (!this.canal.mandar({
          ...e,
          n: t
        })) return null;
      this.proximo = this.proximo % 1e6 + 1;
      let n = gu(e);
      return n && (this.predicciones.set(t, n), this.mostrar()), t
    }
    olvidar(e) {
      this.predicciones.delete(e) && this.mostrar()
    }
    cerrar() {
      this.soltar(), this.oyentes.clear(), this.predicciones.clear()
    }
    recibir(e) {
      let t = vu(this.servidor, e),
        n = e.t === `historia` && e.n !== void 0 && this.predicciones.delete(e.n);
      (t !== this.servidor || n) && (this.servidor = t, this.mostrar())
    }
    mostrar() {
      let e = this.servidor;
      for (let t of this.predicciones.values()) e = t(e);
      this.visto = e;
      for (let t of this.oyentes) t(e)
    }
  },
  Tu = 1e4,
  Eu = () => be().estado.sinCuenta,
  Du = {
    poner: (e, t) => setTimeout(e, t),
    quitar: e => clearTimeout(e)
  },
  Ou = new Set([`flood`, `cuentasNoDisponibles`, `sinCuenta`, `sesionVencida`]);

function ku(e) {
  return e === `sinConexion` || e === `sinRespuesta` || e === `cuentasNoDisponibles` || e === `flood`
}

function Au(e) {
  return Mc[Math.min(e, Mc.length - 1)] ?? 3e4
}

function ju(e) {
  let t = be().estado.motivos;
  return t[e] ?? t.generico ?? ``
}
var Mu = class {
    cliente = null;
    historia = null;
    soltarHistoria = null;
    pedido = !1;
    reintento = null;
    reintentos = 0;
    avisoDeCarga = null;
    oyentes = new Set;
    cuenta;
    reloj;
    entregas;
    constructor(e, t = Du) {
      this.cuenta = e, this.reloj = t, this.entregas = new du({
        conectar: () => e.conectar(),
        avisar: () => this.avisar(),
        reloj: t,
        cuenta: () => {
          let t = e.usuario();
          return t ? ol(t) : null
        }
      }), e.alCambiar(() => this.enlazar()), this.enlazar()
    }
    get aviso() {
      return this.historia?.actual.cargada ? null : this.avisoDeCarga
    }
    get estado() {
      return this.historia?.actual ?? null
    }
    get socket() {
      return this.cliente
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    pedir(e) {
      let t = this.historia,
        n = this.cliente;
      return !t || !n ? Promise.resolve({
        ok: !1,
        motivo: `sinConexion`,
        estado: null
      }) : new Promise(r => {
        let i = null,
          a = e => {
            this.reloj.quitar(s), o(), i !== null && t.olvidar(i), r(e.estado ? {
              ...e,
              estado: t.actual
            } : e)
          },
          o = n.alMensaje(e => {
            if ((e.t === `historia` || e.t === `estadoSafari` || e.t === `estadoMisiones`) && i !== null && e.n === i) {
              let n = t.actual;
              a(e.rechazo ? {
                ok: !1,
                motivo: e.rechazo,
                estado: n
              } : {
                ok: !0,
                estado: n
              })
            } else e.t === `error` && Ou.has(e.codigo) && a({
              ok: !1,
              motivo: e.codigo,
              estado: t.actual
            })
          }),
          s = this.reloj.poner(() => a({
            ok: !1,
            motivo: `sinRespuesta`,
            estado: t.actual
          }), Tu);
        i = t.pedir(e), i === null && a({
          ok: !1,
          motivo: `sinConexion`,
          estado: t.actual
        })
      })
    }
    refrescarMisiones() {
      this.historia?.actual.progreso && this.historia.pedir({
        t: `misiones`
      })
    }
    enlazar() {
      let e = this.cuenta.clienteActual;
      e !== this.cliente && (this.soltarHistoria?.(), this.historia?.cerrar(), this.cliente = e, this.historia = e ? new wu(e.canalDeHistoria()) : null, this.soltarHistoria = this.historia?.alCambiar(() => this.avisar()) ?? null, this.entregas.seguir(e), this.pedido = !1, this.reintentos = 0, this.avisoDeCarga = null, this.reintento !== null && this.reloj.quitar(this.reintento), this.reintento = null, this.avisar()), this.historia && !this.historia.actual.cargada && !this.pedido && this.reintento === null && this.cuenta.vista().fase === `lista` && this.pedirEstado(this.historia)
    }
    pedirEstado(e) {
      this.pedido = !0, this.pedir({
        t: `historiaEstado`
      }).then(t => {
        if (this.historia !== e || e.actual.cargada) return this.ponerAviso(null);
        this.ponerAviso(t.ok ? null : Eu());
        let n = Au(this.reintentos++);
        this.reintento = this.reloj.poner(() => {
          this.reintento = null, this.historia === e && (this.pedido = !1, this.enlazar())
        }, n)
      })
    }
    ponerAviso(e) {
      this.avisoDeCarga !== e && (this.avisoDeCarga = e, this.avisar())
    }
    avisar() {
      for (let e of this.oyentes) e()
    }
  },
  Nu = [`bulbasaur`, `charmander`, `squirtle`, `pikachu`, `pidgey`, `nidoran-f`, `machop`, `abra`, `geodude`, `gastly`, `sandshrew`, `eevee`];

// How many starters this profile picks (its start mode, local-server.js)
var startersCount = () => window.__PR_EQUIPO?.starters?.() ?? 1;

function Pu(e, t, n = Nu) {
  if (e.length !== startersCount()) return `cuantos`;
  if (!e.every(e => n.includes(e))) return `fueraDelPool`;
  if (new Set(e).size !== e.length) return `repetido`;
  let r = e.map(t);
  return r.some(e => e === void 0) || new Set(r).size !== r.length ? `mismoTipo` : null
}
var Fu = {
    margenListo: 2,
    marcasEnElHub: 3,
    avisoDelDia: 5
  },
  Iu = e => e.length ? Math.floor(e.reduce((e, t) => e + t.nivel, 0) / e.length) : 0;

function Lu(e) {
  return e.enRun || e.jefe.nivel === null || e.titulares.length === 0 ? null : {
    equipo: Iu(e.titulares),
    jefe: e.jefe.nivel,
    listo: e.jefe.nivel - Fu.margenListo
  }
}

function Ru(e, t, n) {
  let r = Math.min(t, n);
  return e.reduce((e, t) => e + Math.max(0, r - t.nivel), 0)
}

function zu(e, t) {
  let n = Math.max(0, Ru(e.titulares, t, e.tope) - e.caramelos),
    r = Math.max(0, n * e.precioCaramelo - e.oro);
  return Math.ceil(r / g.ruta.oro.ganado)
}
var Bu = e => Math.max(0, g.combatesQuePaganPorDia - e);

function Vu(e, t) {
  let n = t !== null && t.equipo < t.listo;
  return {
    estado: Bu(e.pagadosHoy) === 0 ? `sinPremio` : n ? `sigue` : `listo`,
    jugadas: e.rutas,
    convienen: n && t ? zu(e, t.listo) : 0,
    pagadosHoy: Math.min(e.pagadosHoy, g.combatesQuePaganPorDia),
    tope: g.combatesQuePaganPorDia
  }
}

function Hu(e) {
  let t = e.find(e => at(e.nivel) > e.movimientos);
  return t ? {
    k: `huecoLibre`,
    hueco: t.hueco,
    mov: t.movimientos,
    nombre: t.nombre
  } : null
}

// Best item of the inventory for a team member's empty slot (cual: equipable / baya), like the editor's item list:
// what fits the slot and does something for it, in prRangoObj order. usados counts what other members already got.
function prMejorObjeto(inv, tit, cual, usados = new Map) {
  let lista = inv.filter(n => {
    if (n.clase === `evolucion` || n.clase === `pocion` || n.cantidad - (usados.get(n.objeto) ?? 0) <= 0) return !1;
    let o = Yt(n.objeto);
    // The item slot only gets held items here (a crystal or a policy is chosen by hand there)
    return (cual === `baya` ? prCabeEnHueco(o, `baya`) && prCabeJunto(o, tit.equipable) : o?.clase === `equipable` && prCabeJunto(o, tit.baya)) && (tit.sirve ? tit.sirve(o) : !(o?.efecto?.k === `mega` || o?.efecto?.especies || o?.efecto?.k === `zExclusivo`))
  });
  let mejor = lista.sort((x, y) => prRangoObj(Yt(x.objeto), tit.miembro) - prRangoObj(Yt(y.objeto), tit.miembro))[0];
  return mejor && usados.set(mejor.objeto, (usados.get(mejor.objeto) ?? 0) + 1), mejor
}

function Uu(e, t) {
  for (let r of e)
    for (let cual of [`equipable`, `baya`]) {
      if (cual === `baya` ? r.conBaya : r.conEquipable) continue;
      let n = prMejorObjeto(t, r, cual);
      if (n) return {
        k: `equipar`,
        hueco: r.hueco,
        cual,
        objeto: n.objeto,
        nombre: r.nombre,
        objetoNombre: prNombreObjeto(n)
      }
    }
  return null
}

function Wu(e) {
  if (e.caramelos <= 0) return null;
  let t = [...e.titulares].filter(t => t.nivel < e.tope).sort((e, t) => e.nivel - t.nivel)[0];
  return t ? {
    k: `subir`,
    hueco: t.hueco,
    nombre: t.nombre
  } : null
}

function Gu(e, t, n) {
  return e.enRun ? {
    k: `continuar`
  } : (Hu(e.titulares) ?? Uu(e.titulares, e.inventario)) || (t === null || t.equipo >= t.listo ? {
    k: `pelear`,
    sinPremioHoy: !1
  } : Wu(e) || (e.precioCaramelo > 0 && e.oro >= e.precioCaramelo ? {
    k: `market`,
    caramelos: Math.floor(e.oro / e.precioCaramelo)
  } : n.estado === `sigue` ? {
    k: `ruta`,
    hasta: t.listo
  } : {
    k: `pelear`,
    sinPremioHoy: !0
  }))
}
var Ku = (e, t) => `hueco` in e && `hueco` in t && e.k === t.k && e.hueco === t.hueco;

function qu(e, t) {
  if (e.enRun) return [];
  let n = [];
  for (let t of e.titulares) at(t.nivel) > t.movimientos && n.push({
    k: `huecoLibre`,
    hueco: t.hueco
  }), t.nuevos > 0 && n.push({
    k: `movimientoNuevo`,
    hueco: t.hueco,
    n: t.nuevos
  }), t.evoluciona && n.push({
    k: `evolucion`,
    hueco: t.hueco
  });
  let r = Wu(e);
  r && n.push({
    k: `subir`,
    hueco: r.hueco
  });
  let i = Uu(e.titulares, e.inventario);
  i && n.push({
    k: `equipar`,
    hueco: i.hueco
  });
  let a = Math.floor(e.boletos / xt.costoPorTirada);
  return a > 0 && n.push({
    k: `tiradas`,
    n: a
  }), e.misionesParaReclamar > 0 && n.push({
    k: `misiones`,
    n: e.misionesParaReclamar
  }), n.filter(e => !Ku(t, e))
}

function Ju(e) {
  let t = Lu(e),
    n = Vu(e, t),
    r = Gu(e, t, n);
  return {
    principal: r,
    marcas: qu(e, r),
    nivel: t,
    ruta: n
  }
}

function Yu(e) {
  return e.slice(0, Fu.marcasEnElHub)
}

function Xu(e, t) {
  let n = e.principal,
    r = L().guia;
  switch (n.k) {
    case `continuar`:
      return {
        texto: r.continuar, detalle: null, accion: !1
      };
    case `huecoLibre`:
      return {
        texto: r.huecoLibre(n.nombre.toUpperCase()), detalle: null, accion: !0
      };
    case `equipar`:
      return {
        texto: r.equipar(n.objetoNombre.toUpperCase(), n.nombre.toUpperCase()), detalle: null, accion: !0
      };
    case `subir`:
      return {
        texto: r.subir(n.nombre.toUpperCase()), detalle: null, accion: !0
      };
    case `market`:
      return {
        texto: r.market(n.caramelos), detalle: r.marketDetalle, accion: !0
      };
    case `ruta`:
      return {
        texto: r.ruta(n.hasta), detalle: r.rutaDetalle, accion: !0
      };
    case `pelear`:
      return n.sinPremioHoy ? {
        texto: r.rutaSinPago,
        detalle: r.rutaSinPagoDetalle,
        accion: !1
      } : {
        texto: window.__PR_DEFENSA?.activa() ? window.__PR_DEFENSA.guia() : r.listoPara(t.toUpperCase()),
        detalle: null,
        accion: !1
      }
  }
}

// Hub only: every pending thing, for every Pokémon. The single line (Xu) stays for the other screens
// and for when nobody has anything of their own (ready to fight, route, shop).
// Name of an inventory item in the player's language (the inventory keeps the id)
function prNombreObjeto(e) {
  let t = Yt(e.objeto);
  return t ? an(t) : ``
}

function prNombres(e) {
  // One name when it is just one Pokémon, "A OR B" for two, and a generic label for three or more
  // so the line stays short. One of each item, so the list is a choice, not a sum.
  let n = L().guia;
  return e.length < 2 ? e[0] ?? `` : e.length === 2 ? e.join(n.o) : n.tusPokemon
}

// One of each per Pokémon: "cristal" (Z crystal) or "seguro" (policy), they fit both slots, or "tera" (Tera item); null for the rest
function prUnico(o) {
  let k = o?.efecto?.k;
  return k === `seguro` || k === `seguroFallo` ? `seguro` : k === `zTipo` || k === `zExclusivo` ? `cristal` : k === `teraNatural` || k === `teraAstral` ? `tera` : null
}
// Whether an item fits a slot (equipable = item slot, baya = berry slot). m: the member, MissingNo. holds any item in either
function prCabeEnHueco(o, hueco, m) {
  let enObjeto = o?.clase === `equipable` || !!prUnico(o),
    enBaya = o?.clase === `baya` || o?.clase === `consumible` || o?.clase === `cristal`;
  return m?.dex === 1e3 ? enObjeto || enBaya : hueco === `equipable` ? enObjeto : enBaya
}
// It can go next to what the other slot holds (otroId): never the same item twice, two Z crystals, two policies or two Tera items
function prCabeJunto(o, otroId) {
  let otro = otroId == null ? void 0 : Yt(otroId),
    u = prUnico(o);
  return !o || !otro || o.id !== otro.id && (u === null || u !== prUnico(otro))
}
// Whether two items cannot be in the same team, one on each Pokémon: the two Tera items count as one (local-server.js)
function prClashInTeam(id, otroId) {
  return !!window.__PR_EQUIPO?.clashInTeam?.(id, otroId)
}
// Inventory to suggest items from: without the Tera item that clashes with a member's or, if nobody holds one, with the
// first one of the inventory
function prOneTera(inv, miembros) {
  let puesto = [...miembros.flatMap(m => [m?.equipable, m?.baya]), ...inv.filter(x => x.cantidad > 0).map(x => x.objeto)].find(id => prUnico(Yt(id)) === `tera`);
  return inv.filter(x => !prClashInTeam(x.objeto, puesto))
}
// Like hf, but each empty slot only takes what permite(slot, itemId) allows
function prRepartir(vacio, lista, permite) {
  let n = lista.map(e => ({
    ...e
  }));
  return vacio.map((e, r) => {
    let t = e ? n.find(e => e.cantidad > 0 && permite(r, e.objeto)) : void 0;
    return t ? (t.cantidad--, t.objeto) : null
  })
}

// Item made for some species (Mega Stone, species item, exclusive Z crystal): whether it is this member's; null for the rest
function prEsDeEspecie(o, m) {
  let f = o?.efecto;
  if (!f || !m) return null;
  if (f.k === `mega`) return m.dex === f.base;
  if (f.especies) return f.especies.includes(m.dex);
  if (f.k === `mineral` && m.dex === 1e3) return !0;
  if (f.k === `zExclusivo`) return prEncajaZEx(f, m);
  return null
}
// Whether an item does something for this member (m, at team place puesto), after the slot's own filter: a type booster
// (Z crystal, gem, type item) needs a move of its type (any move for a Z crystal, a damaging one for the rest), a resist
// berry needs a super effective hit of its type to stop (unless it holds the Tera Orb: its types may change), the
// Eviolite needs an evolution left, a Choice item at most one move, Muscle Band / Wise Glasses / Choice Band / Choice
// Specs a damaging move of their class, Heavy-Duty Boots a Pokémon that touches the floor,
// Shell Bell a contact move, Scope Lens a move with critical hits (or Sniper), and an item of a species only goes to that species.
// Choice Band and Choice Specs together: the second one always adds its charge
function prSirveA(o, m, puesto, manifest) {
  let f = o?.efecto;
  if (!f || !m || !manifest) return !0;
  let propio = prEsDeEspecie(o, m);
  if (propio !== null) return propio;
  if (f.k === `zTipo` || f.k === `gema` || f.k === `tipo`) return (m.movimientos || []).some(id => {
    let mv = manifest.movimientos[id];
    return !!mv && mv.tipo === f.tipo && (f.k === `zTipo` || mv.poder > 0)
  });
  if (f.k === `mineral`) return qt(m.dex).length > 0;
  if ((f.k === `panuelo` || f.k === `cintaEleccion` || f.k === `gafasEleccion`) && (m.movimientos || []).filter(id => id != null).length > 1) return !1;
  let lleva = k => [m.equipable, m.baya].some(id => id != null && Yt(id)?.efecto?.k === k);
  if (m.dex === 1e3 && (f.k === `cintaEleccion` && lleva(`gafasEleccion`) || f.k === `gafasEleccion` && lleva(`cintaEleccion`))) return !0;
  if (f.k === `cintaFuerte` || f.k === `gafas` || f.k === `cintaEleccion` || f.k === `gafasEleccion`) return (m.movimientos || []).some(id => {
    let mv = manifest.movimientos[id];
    return !!mv && mv.poder > 0 && mv.clase === (f.k === `gafas` || f.k === `gafasEleccion` ? `especial` : `fisico`)
  });
  // Shell Bell: a contact move; Scope Lens: a move that can already land a critical hit, or Sniper (manifest.json
  // deContacto / conCritico, the same hits the fight checks)
  if (f.k === `cascabel`) return (m.movimientos || []).some(id => !!manifest.movimientos[id]?.deContacto);
  if (f.k === `periscopio`) return window.__PR_PASIVAS_SRV?.de(m.slot)?.pasiva === `sniper` || (m.movimientos || []).some(id => manifest.movimientos[id]?.conCritico > 0);
  if (f.k === `botas`) return !(window.__PR_PASIVAS_SRV?.de(m.slot)?.pasiva === `levitate` || globalThis.__PR_NO_PISA?.((m.key || ``).split(`#`)[0]));
  if (f.k === `resiste` && f.tipo !== `normal`) {
    if (lleva(`teraAstral`)) return !0;
    return Dt(manifest.efectividad, f.tipo, prTiposEditor(m.key, manifest.pokemon[m.key]?.tipos, puesto)) >= 2
  }
  return !0
}
// Order of suggested items: the member's species items, Tera / Dynamax items, the rest of held items, Z crystals,
// policies, herbs, seeds, gems and berries last
function prRangoObj(o, m) {
  let k = o?.efecto?.k ?? ``;
  return prEsDeEspecie(o, m) === !0 ? 0 : k === `teraNatural` || k === `teraAstral` || k === `dinamax` ? 1 : o?.clase === `baya` ? 8 : prUnico(o) === `cristal` ? 3 : prUnico(o) === `seguro` ? 4 : k.startsWith(`hierba`) ? 5 : k.startsWith(`semilla`) ? 6 : k === `gema` ? 7 : 2
}
// Exclusive Z crystal ↔ team member (by species key or dex)
function prEncajaZEx(efecto, m) {
  if (!efecto || efecto.k !== `zExclusivo` || !m) return !1;
  if (efecto.especie) {
    let k = (m.key || ``).split(`#`)[0];
    if (k === efecto.especie) return !0
  }
  return efecto.dex != null && m.dex === efecto.dex
}

function prConsejosHub(e) {
  if (e.enRun) return [];
  let t = L().guia,
    r = Lu(e),
    i = r !== null && r.equipo >= r.listo,
    // Each member's best item for each empty slot (same rule as the editor), grouped by item: "EQUIP X TO A, B"
    a = new Map,
    o = new Map,
    usadosBaya = new Map,
    usadosEquipo = new Map,
    s = [],
    u = [],
    h = [],
    m = [],
    v = [];
  for (let r of e.titulares) {
    let d = r.nombre.toUpperCase();
    at(r.nivel) > r.movimientos && h.push(d);
    r.nuevos > 0 && m.push([d, r.nuevos]);
    r.evoluciona && v.push(d);
    let mb = r.conBaya ? null : prMejorObjeto(e.inventario, r, `baya`, usadosBaya),
      me = r.conEquipable ? null : prMejorObjeto(e.inventario, r, `equipable`, usadosEquipo);
    mb && (a.has(mb.objeto) || a.set(mb.objeto, [mb, []]), a.get(mb.objeto)[1].push(d));
    me && (o.has(me.objeto) || o.set(me.objeto, [me, []]), o.get(me.objeto)[1].push(d));
    !i && e.caramelos > 0 && r.nivel < e.tope && u.push(d)
  }
  // Free move slots, new moves and evolutions go in one line each however many: "DRAGONITE AND 2 MORE…"
  h.length && s.push({
    texto: h.length === 1 ? t.huecoLibre(h[0]) : t.huecoLibreVarios(h[0], h.length - 1),
    accion: !0
  });
  m.length && s.push({
    texto: m.length === 1 ? t.movimientosNuevos(m[0][1], m[0][0]) : t.movimientosNuevosVarios(m[0][0], m.length - 1),
    accion: !0
  });
  v.length && s.push({
    texto: v.length === 1 ? `${v[0]} ${t.puedeEvolucionar}` : t.puedeEvolucionarVarios(v[0], v.length - 1),
    accion: !0
  });
  for (let [n, quienes] of [...o.values(), ...a.values()]) s.push({
    texto: t.equipar(prNombreObjeto(n).toUpperCase(), prNombres(quienes)),
    accion: !0
  });
  return u.length && s.push({
    texto: t.subir(prNombres(u)),
    accion: !0
  }), s
}
var Zu = e => e.clase === `baya` ? L().guia.equiparBaya : e.clase === `consumible` && e.efecto?.k?.startsWith(`hierba`) ? L().guia.equiparHierba : e.clase === `consumible` && e.efecto?.k?.startsWith(`semilla`) ? L().guia.equiparSemilla : L().guia.equiparObjeto;

function Qu(e, t, n, r) {
  return {
    ids: e.legales.filter(e => !t.includes(e)).map(t => [t, e.desde(t)]).filter(e => e[1] !== void 0 && e[1] > n && e[1] <= r).sort((e, t) => e[1] - t[1]).map(([e]) => e),
    hueco: at(r) > at(n)
  }
}

function $u(e, t, n, r) {
  return n === void 0 ? 0 : Qu(e, t, n, r).ids.length
}

function ed(e) {
  if (e.medallas & 1) {
    let g = L().guia,
      v = (n, x) => {
        let l = x.map(([i, b]) => ({
          id: i,
          hecho: !!(e.medallas & 1 << b),
          texto: g.venceA(me(i).toUpperCase()),
          lider: !0
        }));
        return l.every(z => z.hecho) ? null : Object.assign(l, {
          titulo: n
        })
      };
    return v(g.venceALosLideres, [
      [`misty`, 1],
      [`ltsurge`, 2],
      [`erika`, 3],
      [`koga`, 4],
      [`sabrina`, 5],
      [`blaine`, 6]
    ]) ?? v(g.convierteteEnMaestro, [
      [`giovanni`, 7],
      [`lorelei`, 8],
      [`bruno`, 9],
      [`agatha`, 10],
      [`lance`, 11],
      [`azul`, 12]
    ])
  }
  let t = [...e.coleccion].sort((e, t) => e.slot - t.slot).slice(0, 3);
  return [{
    id: `starters`,
    hecho: !0
  }, {
    id: `ruta`,
    hecho: e.rutas > 0
  }, {
    id: `market`,
    hecho: e.caramelosComprados > 0
  }, {
    id: `subir`,
    // Level ups with ▲; saves from before they were counted: one of the first three above level 5
    hecho: e.levelUps === null ? t.some(e => e.nivel > 5) : e.levelUps > 0
  }, {
    id: `safari`,
    hecho: e.tiradas > 0 || e.coleccion.length > startersCount()
  }, {
    id: `medalla`,
    hecho: !1
  }]
}

function td(e, t) {
  // Leaders' list: the next leader is always the current step
  let PRl = e.find(x => x.lider && !x.hecho);
  if (PRl) return PRl.id;
  let n = t.k === `ruta` ? `ruta` : t.k === `market` ? `market` : t.k === `subir` ? `subir` : t.k === `pelear` ? e.find(x => x.lider && !x.hecho)?.id ?? `medalla` : null;
  // What the guide suggests if it is a pending step; otherwise the first pending one (the list always shows where you are)
  return n && e.some(e => e.id === n && !e.hecho) ? n : e.find(e => !e.hecho)?.id ?? null
}
var nd = {
    visto: {},
    cartel: {}
  },
  rd = ce(te().regex(/^\d{1,3}$/), ue().int().min(1).max(100)),
  id = re({
    v: rd.optional(),
    c: rd.optional()
  }),
  ad = e => `poketournament.guia.${e}`,
  od = e => Object.fromEntries(Object.entries(e ?? {}).map(([e, t]) => [Number(e), t]));

function sd(e) {
  if (!e) return nd;
  let t;
  try {
    t = JSON.parse(e)
  } catch {
    return nd
  }
  let n = id.safeParse(t);
  return n.success ? {
    visto: od(n.data.v),
    cartel: od(n.data.c)
  } : nd
}
var cd = e => JSON.stringify({
    v: e.visto,
    c: e.cartel
  }),
  ld = (e, t, n) => ({
    ...e,
    visto: {
      ...e.visto,
      [t]: n
    }
  }),
  ud = (e, t, n) => ({
    ...e,
    cartel: {
      ...e.cartel,
      [t]: n
    }
  });

function dd(e, t) {
  try {
    return sd(e?.getItem(ad(t)) ?? null)
  } catch {
    return nd
  }
}

function fd(e, t, n) {
  try {
    e?.setItem(ad(t), cd(n))
  } catch {}
}
var pd = (e, t) => ({
  legales: Ye(e, t.key),
  desde: e => bt(t.dex, e)
});

function md(e, t, n, r) {
  let i = Math.max(t.nivel, r ?? 0);
  if (n.nivel <= i) return null;
  let a = Qu(e, n.movimientos, i, n.nivel);
  return a.ids.length === 0 && !a.hueco ? null : {
    slot: n.slot,
    key: n.key,
    antes: t.nivel,
    despues: n.nivel,
    ataques: a.ids.map(t => ({
      id: t,
      desde: e.desde(t) ?? null
    })),
    lleva: a.hueco ? at(n.nivel) : null
  }
}

function hd(e, t, n) {
  let r = t.legales.filter(r => !e.legales.includes(r) && !n.movimientos.includes(r) && (t.desde(r) ?? 0) <= n.nivel);
  return r.length === 0 ? null : {
    slot: n.slot,
    key: n.key,
    antes: n.nivel,
    despues: n.nivel,
    ataques: r.map(e => ({
      id: e,
      desde: t.desde(e) ?? null
    })),
    lleva: null
  }
}
var gd = e => e.movimientos.length < at(e.nivel) ? e.movimientos.length : 0;

function _d(e, t, n) {
  return {
    nombre: t(e.key),
    antes: e.antes,
    despues: e.despues,
    lleva: e.lleva,
    ataques: e.ataques.map(e => ({
      nombre: n(e.id)?.nombre ?? e.id,
      tipo: n(e.id)?.tipo ?? `normal`,
      desde: e.desde
    }))
  }
}
var vd = class {
  learnset;
  huella;
  almacen;
  constructor(e, t, n = p) {
    this.learnset = e, this.huella = t, this.almacen = n
  }
  memoria() {
    return dd(this.almacen, this.huella())
  }
  guardar(e) {
    fd(this.almacen, this.huella(), e)
  }
  vio(e) {
    let t = this.memoria();
    t.visto[e.slot] !== e.nivel && this.guardar(ld(t, e.slot, e.nivel))
  }
  alSubir(e, t) {
    let n = this.memoria();
    n.visto[e.slot] === void 0 && (n = ld(n, e.slot, e.nivel));
    let r = md(this.learnset(t), e, t, n.cartel[e.slot]);
    return r && (n = ud(n, r.slot, r.despues)), this.guardar(n), r
  }
  alEvolucionar(e, t) {
    let n = hd(this.learnset(e), this.learnset(t), t);
    return n && this.guardar(ud(this.memoria(), n.slot, n.despues)), n
  }
};




function Sd() {
  return k(`i`, {
    class: `brillo-guia`,
    "aria-hidden": `true`
  })
}

function Cd(e, t, y) {
  // 2D: with 2 rows of cards two of them share the same X
  let d = r => Math.hypot(t[r].x - e, t[r].y - y),
    n = 0;
  for (let r = 1; r < t.length; r++) d(r) < d(n) && (n = r);
  return n
}
var wd = (e, t = 0) => Math.hypot(e, t) >= 6,
  Td = e => {
    let t = e.getBoundingClientRect();
    return {
      x: t.left + t.width / 2,
      y: t.top + t.height / 2
    }
  };

// Drag to reorder (past 6px). Touch only where t.tactil (the team strip; the editor's row scrolls with the finger)
function Ed(e, t) {
  let n = null,
    r = () => {
      if (!n) return;
      let {
        item: e,
        puntero: r
      } = n;
      e.classList.remove(`levantado`), e.style.transform = ``;
      for (let e of t.items()) e.classList.remove(`destino`);
      e.hasPointerCapture(r) && e.releasePointerCapture(r), n.arrastrando && t.alMover?.(n.desde, null), n = null, document.removeEventListener(`keydown`, i, !0)
    },
    i = e => {
      PRk().es(e, `volver`) && n?.arrastrando && (e.preventDefault(), e.stopPropagation(), r())
    },
    a = e => {
      if (e.button !== 0 || e.pointerType === `touch` && !t.tactil || !t.puede()) return;
      let r = e.target instanceof Element ? e.target : null;
      if (!r || r.closest(t.ignorar)) return;
      let i = t.items(),
        a = i.findIndex(e => e.contains(r)),
        o = i[a];
      if (!o) return;
      let s = o.getBoundingClientRect().width / (o.offsetWidth || 1) || 1;
      n = {
        item: o,
        desde: a,
        x0: e.clientX,
        y0: e.clientY,
        escala: s,
        puntero: e.pointerId,
        centros: i.map(Td),
        arrastrando: !1,
        hacia: a
      }
    },
    o = e => {
      let r = n;
      if (!r || e.pointerId !== r.puntero) return;
      let a = Math.round((e.clientX - r.x0) / r.escala),
        b = Math.round((e.clientY - r.y0) / r.escala);
      if (!r.arrastrando) {
        if (!wd(a, b)) return;
        r.arrastrando = !0, r.item.classList.add(`levantado`);
        try {
          r.item.setPointerCapture(r.puntero)
        } catch {}
        document.addEventListener(`keydown`, i, !0)
      }
      // Single row: it only slides sideways (lifted 10px), as before
      let dosFilas = new Set(r.centros.map(e => Math.round(e.y))).size > 1;
      r.item.style.transform = `translate(${a}px, ${dosFilas?b-10:-10}px)`;
      let o = Cd(e.clientX, r.centros, dosFilas ? e.clientY : r.centros[r.desde].y);
      o !== r.hacia && (r.hacia = o, t.items().forEach((e, t) => e.classList.toggle(`destino`, t === o && t !== r.desde)), t.alMover?.(r.desde, o))
    },
    s = i => {
      let a = n;
      if (!a || i.pointerId !== a.puntero) return;
      let {
        arrastrando: o,
        desde: s,
        hacia: c
      } = a;
      if (r(), !o) return;
      let l = e => {
        e.stopPropagation(), e.preventDefault()
      };
      e.addEventListener(`click`, l, {
        capture: !0,
        once: !0
      }), setTimeout(() => e.removeEventListener(`click`, l, !0), 0), c !== s && t.alSoltar(s, c)
    };
  return e.addEventListener(`pointerdown`, a), e.addEventListener(`pointermove`, o), e.addEventListener(`pointerup`, s), e.addEventListener(`pointercancel`, r), () => {
    r(), e.removeEventListener(`pointerdown`, a), e.removeEventListener(`pointermove`, o), e.removeEventListener(`pointerup`, s), e.removeEventListener(`pointercancel`, r)
  }
}
var Dd = 3,
  Od = 6,
  kd = null,
  Ad = e => L().cartel.cabeza(e.nombre.toUpperCase(), e.antes < e.despues ? L().cartel.rango(e.antes, e.despues) : window.PR_IDIOMA.seccion(`common`).nivel(e.despues));

function jd(e) {
  let t = e.ataques.length - Dd;
  return k(`div`, {
    class: `chips-cartel`
  }, ...e.ataques.slice(0, Dd).map(e => k(`span`, {
    class: `chip-ataque`,
    "data-tipo": e.tipo,
    "data-forma": `/ /`
  }, k(`b`, {}, e.nombre.toUpperCase()), e.desde === null ? null : k(`small`, {}, L().cartel.desde(e.desde)))), t > 0 ? k(`span`, {
    class: `mas-cartel`
  }, L().cartel.mas(t)) : null)
}

function Md(e, t) {
  kd?.c.cerrar();
  let n = k(`section`, {
      class: `cartel-ataques`,
      "data-forma": `/12 /12`,
      role: `status`,
      "aria-live": `polite`
    }),
    r = e => {
      (!(e.target instanceof Node) || !n.contains(e.target)) && i()
    },
    i = () => {
      kd?.c.el === n && (kd = null, document.removeEventListener(`pointerdown`, r, !0), n.remove(), t.alCerrar?.())
    },
    a = () => {
      i(), t.ver()
    },
    o = L().cartel,
    s = [k(`b`, {
      class: `cab-cartel`
    }, Ad(e)), e.lleva === null ? null : k(`p`, {
      class: `hueco-cartel`
    }, o.hueco(e.lleva)), e.ataques.length > 0 ? jd(e) : null, k(`p`, {
      class: `linea-cartel`
    }, o.linea), k(`div`, {
      class: `botones-cartel`
    }, D(o.ver, a, {
      rol: `primario`,
      chico: !0,
      tecla: `editor.movimientosNuevos`
    }), D(o.despues, i, {
      chico: !0,
      tecla: `volver`
    }))];
  n.append(...s.filter(e => e !== null));
  let c = {
    el: n,
    cerrar: i
  };
  return kd = {
    c,
    ver: a
  }, document.addEventListener(`pointerdown`, r, !0), c
}

function Nd(e) {
  if (!kd) return !1;
  let t = PRk().es(e, `editor.movimientosNuevos`);
  return !t && !PRk().es(e, `volver`) ? !1 : (e.preventDefault(), t ? kd.ver() : kd.c.cerrar(), !0)
}

function Pd(e, t, n) {
  let r = n.getBoundingClientRect(),
    i = t.getBoundingClientRect(),
    a = r.width / (n.offsetWidth || 1) || 1,
    o = (i.left - r.left) / a,
    s = (i.top - r.top) / a - e.offsetHeight - Od,
    c = Math.min(Math.max(o, Od), n.offsetWidth - e.offsetWidth - Od);
  e.style.left = `${Math.round(c)}px`, e.style.top = `${Math.round(s>=Od?s:(i.bottom-r.top)/a+Od)}px`
}
var Fd = {
  normal: {
    ctx: `#a8a878`,
    osc: `#323224`,
    tinta: `#07080c`,
    texto: `#a8a878`
  },
  fire: {
    ctx: `#f08030`,
    osc: `#48260e`,
    tinta: `#07080c`,
    texto: `#f08030`
  },
  water: {
    ctx: `#6890f0`,
    osc: `#1f2b48`,
    tinta: `#07080c`,
    texto: `#6890f0`
  },
  electric: {
    ctx: `#f8d030`,
    osc: `#4a3e0e`,
    tinta: `#07080c`,
    texto: `#f8d030`
  },
  grass: {
    ctx: `#78c850`,
    osc: `#243c18`,
    tinta: `#07080c`,
    texto: `#78c850`
  },
  ice: {
    ctx: `#98d8d8`,
    osc: `#2e4141`,
    tinta: `#07080c`,
    texto: `#98d8d8`
  },
  fighting: {
    ctx: `#c03028`,
    osc: `#3a0e0c`,
    tinta: `#f2f4f8`,
    texto: `#cd5953`
  },
  poison: {
    ctx: `#a040a0`,
    osc: `#301330`,
    tinta: `#f2f4f8`,
    texto: `#ae5dae`
  },
  ground: {
    ctx: `#e0c068`,
    osc: `#433a1f`,
    tinta: `#07080c`,
    texto: `#e0c068`
  },
  flying: {
    ctx: `#a890f0`,
    osc: `#322b48`,
    tinta: `#07080c`,
    texto: `#a890f0`
  },
  psychic: {
    ctx: `#f85888`,
    osc: `#4a1a29`,
    tinta: `#07080c`,
    texto: `#f85888`
  },
  bug: {
    ctx: `#a8b820`,
    osc: `#32370a`,
    tinta: `#07080c`,
    texto: `#a8b820`
  },
  rock: {
    ctx: `#b8a038`,
    osc: `#373011`,
    tinta: `#07080c`,
    texto: `#b8a038`
  },
  ghost: {
    ctx: `#705898`,
    osc: `#221a2e`,
    tinta: `#f2f4f8`,
    texto: `#8571a7`
  },
  dragon: {
    ctx: `#7038f8`,
    osc: `#22114a`,
    tinta: `#f2f4f8`,
    texto: `#8d60f9`
  },
  dark: {
    ctx: `#705848`,
    osc: `#221a16`,
    tinta: `#f2f4f8`,
    texto: `#8d796d`
  },
  steel: {
    ctx: `#b8b8d0`,
    osc: `#37373e`,
    tinta: `#07080c`,
    texto: `#b8b8d0`
  },
  fairy: {
    ctx: `#ee99ac`,
    osc: `#472e34`,
    tinta: `#07080c`,
    texto: `#ee99ac`
  }
};

function Id(e, t) {
  t && Fd[t] ? e.dataset.ctx = t : delete e.dataset.ctx
}

function Ld(e, t, n) {
  let r = Math.max(0, Math.min(t - e, Math.floor(n)));
  return r > 0 ? {
    niveles: r,
    hasta: e + r
  } : null
}

function Rd(e, t = !1, n = e.lugares ?? Tb.lugares) {
  return Array.from({
    length: Math.max(n, e.titulares.length)
  }, (n, r) => {
    let i = e.titulares[r] ?? null;
    return {
      slot: r,
      pokemon: i,
      subir: i && !t ? Ld(i.nivel, i.tope, e.caramelos) : null
    }
  })
}

function zd(e, t) {
  return w().tira.subir(t.niveles, e, t.hasta)
}

function Bd() {
  let e = !1;
  return {
    necesitaConfirmar: () => !e,
    confirmada: () => {
      e = !0
    }
  }
}
var Vd = Bd(),
  z = window.PR_IDIOMA.dicc("teamEditor"),
  Hd = e => z().miga[e] ?? [`HOME`],
  Ud = 3e3,
  Wd = () => F.movimientos,
  Gd = {
    marca: null,
    esperando: null,
    confirmando: null,
    selector: `cerrado`,
    deshacer: null,
    animar: null
  };

function Kd(e, t, n) {
  return !Number.isInteger(e.hueco) || e.hueco < 0 || e.hueco >= F.maxMiembros ? !1 : e.k === `pokemon` ? e.hueco <= t : e.hueco >= t ? !1 : e.k !== `movimiento` || Number.isInteger(e.mov) && e.mov >= 0 && e.mov < n(e.hueco)
}

function qd(e, t = {}) {
  let n = e.miembros.length,
    r = t.marca === void 0 ? n < F.maxMiembros ? {
      k: `pokemon`,
      hueco: n
    } : null : t.marca,
    i = r && Kd(r, n, t.abiertos ?? Wd) ? r : null;
  return {
    ...Gd,
    marca: i,
    esperando: t.esperando ?? null
  }
}
var Jd = (e, t) => JSON.stringify(e) === JSON.stringify(t);

function Yd(e, t, n = {}) {
  let r = {
    ...e,
    confirmando: null,
    animar: null
  };
  return Jd(e.marca, t) ? {
    ...r,
    marca: null
  } : Kd(t, n.miembros ?? F.maxMiembros, n.abiertos ?? Wd) ? {
    ...r,
    marca: t
  } : {
    ...r,
    marca: null
  }
}
var Xd = e => ({
  ...e,
  selector: e.selector === `cerrado` ? `abierto` : `cerrado`,
  confirmando: null
});

function Zd(e, t = {}) {
  let n = t.ahora ?? 0;
  return e.confirmando && e.confirmando.k !== `descartar` ? {
    estado: {
      ...e,
      confirmando: null
    },
    salir: !1
  } : typeof e.selector == `object` ? {
    estado: {
      ...e,
      selector: `abierto`
    },
    salir: !1
  } : e.selector === `abierto` ? {
    estado: {
      ...e,
      selector: `cerrado`
    },
    salir: !1
  } : e.marca || e.esperando ? {
    estado: {
      ...e,
      marca: null,
      esperando: null,
      animar: null
    },
    salir: !1
  } : t.aMedias ? e.confirmando?.k === `descartar` && n <= e.confirmando.hasta ? {
    estado: {
      ...e,
      confirmando: null
    },
    salir: !0
  } : {
    estado: {
      ...e,
      confirmando: {
        k: `descartar`,
        hasta: n + Ud
      }
    },
    salir: !1
  } : {
    estado: e,
    salir: !0
  }
}

function Qd(e, t) {
  return e.confirmando && t > e.confirmando.hasta ? {
    ...e,
    confirmando: null
  } : e
}

function $d(e, t, n, r) {
  let i = e.confirmando,
    a = i?.k === `subir` && i.hueco === t && n <= i.hasta;
  return r || a ? {
    estado: {
      ...e,
      confirmando: null
    },
    pedir: !0
  } : {
    estado: {
      ...e,
      marca: {
        k: `subir`,
        hueco: t
      },
      confirmando: {
        k: `subir`,
        hueco: t,
        hasta: n + Ud
      }
    },
    pedir: !1
  }
}

function ef(e, t, n) {
  let r = e.confirmando;
  return r?.k === `borrar` && r.equipo === t && n <= r.hasta ? {
    estado: {
      ...e,
      confirmando: null
    },
    borrar: !0
  } : {
    estado: {
      ...e,
      confirmando: {
        k: `borrar`,
        equipo: t,
        hasta: n + Ud
      }
    },
    borrar: !1
  }
}
var tf = (e, t) => ({
  estado: e,
  equipo: t
});

function nf(e, t, n, r) {
  let i = e.marca;
  if (i?.k !== `pokemon` || !r.esEspecie(n)) return tf(e, t);
  let a = t.miembros.length,
    o = Math.min(i.hueco, a),
    s = t.miembros.findIndex(e => e.key === n);
  if (s === o) return tf(e, t);
  let c = {
    ...e,
    esperando: null,
    confirmando: null,
    deshacer: t
  };
  if (s >= 0) return o >= a ? tf(e, t) : {
    estado: {
      ...c,
      animar: {
        que: `pokemon`,
        hueco: o,
        sale: t.miembros[o]?.key ?? null
      }
    },
    equipo: Ha(t, s, o)
  };
  if (o < a) {
    let e = t.miembros[o]?.key ?? ``;
    return {
      estado: {
        ...c,
        animar: {
          que: `pokemon`,
          hueco: o,
          sale: e
        }
      },
      equipo: Va(t, e, n, r)
    }
  }
  let l = Ba(t, n, r),
    u = l.miembros.length < F.maxMiembros ? {
      k: `pokemon`,
      hueco: l.miembros.length
    } : null;
  return {
    estado: {
      ...c,
      marca: u,
      animar: {
        que: `pokemon`,
        hueco: o,
        sale: null
      }
    },
    equipo: l
  }
}

function rf(e, t, n) {
  if (e.esperando?.k === `pokemon`) return e.esperando.key;
  if (e.marca?.k !== `pokemon` || e.marca.hueco !== n) return t.miembros[n]?.key
}

function af(e, t, n, r) {
  let i = e.esperando;
  if (i?.k !== `pokemon`) return tf(e, t);
  let a = nf({
      ...e,
      marca: {
        k: `pokemon`,
        hueco: n
      }
    }, t, i.key, r),
    o = {
      k: `pokemon`,
      hueco: Math.min(n, a.equipo.miembros.length - 1)
    };
  return {
    estado: {
      ...a.estado,
      esperando: null,
      marca: a.equipo.miembros.length > 0 ? o : null
    },
    equipo: a.equipo
  }
}

function of(e, t, n, r, i) {
  let a = e.marca;
  if (a?.k !== `movimiento`) return tf(e, t);
  let o = t.miembros[a.hueco];
  if (!o || !r.legalesDe(o.key).includes(n) || a.mov >= i(a.hueco)) return tf(e, t);
  let s = o.movimientos,
    c = Math.min(a.mov, s.length),
    l = s.indexOf(n);
  if (l === c) return tf(e, t);
  let u = {
    ...e,
    confirmando: null,
    deshacer: t,
    animar: {
      que: `movimiento`,
      hueco: c,
      sale: s[c] ?? null
    }
  };
  return l >= 0 ? c < s.length ? {
    estado: u,
    equipo: Ua(t, o.key, l, c)
  } : tf(e, t) : {
    estado: {
      ...u,
      marca: {
        ...a,
        mov: c
      }
    },
    equipo: Ga(t, o.key, c, n, r)
  }
}

function sf(e, t) {
  return e.deshacer ? {
    estado: {
      ...e,
      deshacer: null,
      animar: null
    },
    equipo: e.deshacer
  } : tf(e, t)
}

function cf(e, t, n, r) {
  let i = t.miembros.length;
  return n === r || n < 0 || r < 0 || n >= i || r >= i ? tf(e, t) : {
    estado: {
      ...e,
      deshacer: t,
      animar: null
    },
    equipo: Ha(t, n, r)
  }
}
var lf = (e, t, n, r) => cf(e, t, n, n + r);

function uf(e, t) {
  let n = t >= 1 ? 0 : 1;
  return n <= 0 ? {
    texto: e,
    listo: !0
  } : {
    texto: n === 1 ? z().primario.faltaUno : z().primario.faltan(n),
    listo: !1
  }
}
var df = (e, t) => e.equipo().miembros[t];

function ff(e) {
  return e.flatMap(e => [...e.movimientos < e.abiertos || e.nuevos > 0 ? [{
    k: `movimiento`,
    hueco: e.hueco,
    mov: e.movimientos < e.abiertos ? e.movimientos : 0
  }] : [], ...e.objetoLibre ? [{
    k: `objeto`,
    hueco: e.hueco,
    cual: e.objetoLibre
  }] : [], ...e.subir ? [{
    k: `subir`,
    hueco: e.hueco
  }] : []])
}

function pf(e, t) {
  return e[((t ? e.findIndex(e => JSON.stringify(e) === JSON.stringify(t)) : -1) + 1) % Math.max(e.length, 1)] ?? null
}
var mf = e => e.k === `movimiento` ? `mv:${e.hueco}:${e.mov}` : e.k === `objeto` ? `ob:${e.hueco}:${e.cual}` : e.k === `subir` ? `sub:${e.hueco}` : `tj:${e.hueco}`;

function hf(e, t) {
  let n = t.map(e => ({
    ...e
  }));
  return e.map(e => {
    let t = e ? n.find(e => e.cantidad > 0) : void 0;
    return t ? (t.cantidad--, t.objeto) : null
  })
}

function gf(e, t, n) {
  let r = e.ctx.historia;
  if (!r) return;
  let i = prOneTera(r.inventario(), e.equipo().miembros.map((x, k) => e.delHueco(k))).filter(e => {
      let o = Yt(e.objeto);
      // Suggested: the item slot only gets held items (a crystal or a policy is chosen by hand there)
      return n === `baya` ? prCabeEnHueco(o, `baya`) : o?.clase === n
    }).map(e => ({
      ...e
    })),
    vacio = e.equipo().miembros.map((s, r) => {
      let i = e.delHueco(r);
      return i !== void 0 && (n === `equipable` ? i.equipable : i.baya) === void 0
    });
  if (n === `equipable`) {
    let puesto = vacio.map(() => null),
      resto = [];
    for (let a of i) {
      let o = Yt(a.objeto),
        s = e.equipo().miembros.findIndex((i, r) => vacio[r] && puesto[r] == null && prEsDeEspecie(o, e.delHueco(r)) === !0 && prCabeJunto(o, e.delHueco(r)?.baya));
      s >= 0 && a.cantidad > 0 && (puesto[s] = a.objeto, a.cantidad--), o?.efecto.k !== `mega` && !o?.efecto.especies && resto.push(a)
    }
    resto.sort((x, y) => prRangoObj(Yt(x.objeto)) - prRangoObj(Yt(y.objeto)));
    let l = prRepartir(vacio.map((e, t) => e && puesto[t] == null), resto, (r, id) => prCabeJunto(Yt(id), e.delHueco(r)?.baya) && prSirveA(Yt(id), e.delHueco(r), r, e.ctx.manifest)),
      c = puesto[t] ?? l[t];
    return c == null ? void 0 : Yt(c)
  }
  // Berry / consumable slot: exclusive Z crystals only suggested for their species (like megas above)
  if (n === `baya`) {
    let puesto = vacio.map(() => null),
      resto = [];
    for (let a of i) {
      let o = Yt(a.objeto);
      if (o?.efecto?.k !== `zExclusivo`) {
        resto.push(a);
        continue
      }
      let s = e.equipo().miembros.findIndex((i, r) => vacio[r] && puesto[r] == null && prEncajaZEx(o.efecto, e.delHueco(r)) && prCabeJunto(o, e.delHueco(r)?.equipable));
      s >= 0 && a.cantidad > 0 && (puesto[s] = a.objeto, a.cantidad--)
    }
    // Never a second Z crystal or policy next to the one in the item slot; same order as the item list
    resto.sort((x, y) => prRangoObj(Yt(x.objeto)) - prRangoObj(Yt(y.objeto)));
    let l = prRepartir(vacio.map((e, t) => e && puesto[t] == null), resto, (r, id) => prCabeJunto(Yt(id), e.delHueco(r)?.equipable) && prSirveA(Yt(id), e.delHueco(r), r, e.ctx.manifest)),
      c = puesto[t] ?? l[t];
    return c == null ? void 0 : Yt(c)
  }
  let a = hf(vacio, i)[t];
  return a == null ? void 0 : Yt(a)
}

function _f(e) {
  let t = e.ctx.historia;
  if (!t) return null;
  let n = null;
  for (let r = 0; r < e.equipo().miembros.length; r++) {
    let i = e.delHueco(r);
    i && Ld(i.nivel, t.tope(), t.caramelos()) && (!n || i.nivel < n.nivel) && (n = {
      hueco: r,
      nivel: i.nivel
    })
  }
  return n?.hueco ?? null
}

function vf(e, t) {
  let n = df(e, t);
  return n && e.ctx.historia ? e.ctx.historia.nuevos(n.key).filter(e => !n.movimientos.includes(e)) : []
}

function yf(e) {
  if (!e.ctx.historia) return [];
  let t = _f(e);
  return ff(e.equipo().miembros.map((n, r) => ({
    hueco: r,
    abiertos: e.abiertos(r),
    movimientos: n.key === `ditto` ? 4 : n.movimientos.length,
    nuevos: vf(e, r).length,
    objetoLibre: gf(e, r, `equipable`) ? `equipable` : gf(e, r, `baya`) ? `baya` : null,
    subir: t === r
  })))
}
var B = {
    ancho: 34,
    alto: 48
  },
  bf = {
    x: 16,
    y: 45
  },
  V = {
    vacio: 0,
    contorno: 1,
    piel: 2,
    pielSombra: 3,
    pelo: 4,
    gorra: 5,
    visera: 6,
    campera: 7,
    camperaSombra: 8,
    remera: 9,
    pantalon: 10,
    pantalonSombra: 11,
    zapatilla: 12,
    bolaRoja: 13,
    bolaBlanca: 14
  },
  xf = {
    x: 2,
    y: 2
  },
  H = (e, t) => ({
    x: e + xf.x,
    y: t + xf.y
  }),
  Sf = {
    piernaDel: [H(15, 29), H(16, 36), H(16, 41)],
    piernaAtr: [H(13, 29), H(12, 36), H(12, 41)]
  },
  Cf = {
    piernaDel: [H(15, 29), H(19, 35), H(21, 41)],
    piernaAtr: [H(13, 29), H(10, 35), H(7, 41)]
  };

function wf(e) {
  return {
    cadera: H(14, 29),
    cuello: H(14, 19 + e),
    cabeza: H(15, 12 + e),
    brazoDel: [H(15, 21 + e), H(17, 26 + e), H(17, 30 + e)],
    brazoAtr: [H(13, 21 + e), H(11, 26 + e), H(11, 30 + e)],
    ...Sf,
    bola: !0
  }
}
var Tf = {
  quieto: [wf(0), wf(1)],
  tira: [{
    cadera: H(14, 29),
    cuello: H(12, 19),
    cabeza: H(12, 12),
    brazoDel: [H(13, 21), H(8, 19), H(4, 14)],
    brazoAtr: [H(12, 21), H(17, 22), H(21, 20)],
    ...Cf,
    bola: !0
  }, {
    cadera: H(14, 29),
    cuello: H(16, 19),
    cabeza: H(18, 12),
    brazoDel: [H(16, 21), H(21, 19), H(26, 17)],
    brazoAtr: [H(14, 21), H(10, 25), H(7, 28)],
    ...Cf
  }, {
    cadera: H(14, 29),
    cuello: H(16, 20),
    cabeza: H(17, 13),
    brazoDel: [H(16, 22), H(20, 26), H(23, 30)],
    brazoAtr: [H(14, 22), H(11, 26), H(9, 29)],
    ...Cf
  }],
  levanta: [{
    cadera: H(14, 29),
    cuello: H(13, 19),
    cabeza: H(14, 12),
    brazoDel: [H(15, 21), H(20, 19), H(25, 16)],
    brazoAtr: [H(13, 21), H(10, 25), H(12, 28)],
    piernaDel: [H(15, 29), H(18, 35), H(19, 41)],
    piernaAtr: [H(13, 29), H(11, 35), H(9, 41)],
    bola: !0
  }, {
    cadera: H(14, 29),
    cuello: H(13, 19),
    cabeza: H(14, 12),
    brazoDel: [H(15, 21), H(20, 18), H(25, 15)],
    brazoAtr: [H(13, 21), H(10, 25), H(12, 28)],
    piernaDel: [H(15, 29), H(18, 35), H(19, 41)],
    piernaAtr: [H(13, 29), H(11, 35), H(9, 41)],
    bola: !0
  }],
  festeja: [{
    cadera: H(14, 29),
    cuello: H(14, 19),
    cabeza: H(15, 12),
    brazoDel: [H(15, 21), H(19, 17), H(20, 9)],
    brazoAtr: [H(13, 21), H(11, 25), H(14, 27)],
    ...Sf,
    bola: !0
  }, {
    cadera: H(14, 26),
    cuello: H(14, 16),
    cabeza: H(15, 9),
    brazoDel: [H(15, 18), H(19, 12), H(21, 5)],
    brazoAtr: [H(13, 18), H(9, 12), H(7, 5)],
    piernaDel: [H(15, 26), H(18, 32), H(17, 38)],
    piernaAtr: [H(13, 26), H(10, 32), H(11, 38)],
    bola: !0
  }],
  lamenta: [{
    cadera: H(14, 29),
    cuello: H(15, 20),
    cabeza: H(17, 15),
    brazoDel: [H(15, 22), H(16, 28), H(17, 33)],
    brazoAtr: [H(13, 22), H(13, 28), H(14, 33)],
    piernaDel: [H(15, 29), H(17, 35), H(16, 41)],
    piernaAtr: [H(13, 29), H(12, 35), H(12, 41)],
    gacha: !0
  }, {
    cadera: H(13, 33),
    cuello: H(15, 24),
    cabeza: H(18, 19),
    brazoDel: [H(16, 26), H(20, 31), H(22, 38)],
    brazoAtr: [H(14, 26), H(13, 32), H(15, 36)],
    piernaDel: [H(14, 33), H(20, 35), H(20, 41)],
    piernaAtr: [H(12, 33), H(10, 41), H(5, 41)],
    gacha: !0
  }]
};

function Ef(e) {
  return e.brazoDel[2]
}

function Df(e, t, n, r) {
  let i = r.x - n.x,
    a = r.y - n.y,
    o = i * i + a * a,
    s = o === 0 ? 0 : Math.min(1, Math.max(0, ((e - n.x) * i + (t - n.y) * a) / o));
  return Math.hypot(e - (n.x + i * s), t - (n.y + a * s))
}
var Of = class {
  g = new Uint8Array(B.ancho * B.alto);
  set(e, t, n) {
    e < 0 || t < 0 || e >= B.ancho || t >= B.alto || (this.g[t * B.ancho + e] = n)
  }
  get(e, t) {
    return e < 0 || t < 0 || e >= B.ancho || t >= B.alto ? V.vacio : this.g[t * B.ancho + e] ?? V.vacio
  }
  capsula(e, t, n, r, i = !1) {
    let a = n + +!!i,
      o = Math.floor(Math.min(e.x, t.x) - a - 1),
      s = Math.ceil(Math.max(e.x, t.x) + a + 1),
      c = Math.floor(Math.min(e.y, t.y) - a - 1),
      l = Math.ceil(Math.max(e.y, t.y) + a + 1);
    for (let u = c; u <= l; u++)
      for (let c = o; c <= s; c++) {
        let o = Df(c, u, e, t);
        o <= n ? this.set(c, u, r) : i && o <= a && this.set(c, u, V.contorno)
      }
  }
  rect(e, t, n, r, i) {
    for (let a = t; a < t + r; a++)
      for (let t = e; t < e + n; t++) this.set(t, a, i)
  }
  contornear() {
    let e = [];
    for (let t = 0; t < B.alto; t++)
      for (let n = 0; n < B.ancho; n++) this.get(n, t) === V.vacio && (this.get(n - 1, t) || this.get(n + 1, t) || this.get(n, t - 1) || this.get(n, t + 1)) && e.push(t * B.ancho + n);
    for (let t of e) this.g[t] = V.contorno
  }
};

function kf(e, t, n, r) {
  e.capsula(t[0], t[1], 1.7, n), e.capsula(t[1], t[2], 1.5, r);
  let i = t[2];
  e.rect(Math.round(i.x) - 1, Math.round(i.y), 5, 2, V.zapatilla)
}

function Af(e, t, n, r) {
  e.capsula(t[0], t[1], 1.4, n, r), e.capsula(t[1], t[2], 1.2, n, r), e.capsula(t[2], t[2], 1.3, V.piel)
}

function jf(e, t) {
  let n = t.cabeza;
  e.capsula(n, n, 4.6, V.piel);
  for (let t = Math.round(n.y) - 1; t <= Math.round(n.y) + 3; t++)
    for (let r = Math.round(n.x) - 5; r <= Math.round(n.x) - 2; r++) e.get(r, t) === V.piel && e.set(r, t, V.pelo);
  let r = Math.round(n.y) - +!t.gacha;
  for (let t = Math.round(n.y) - 6; t <= r; t++)
    for (let r = Math.round(n.x) - 6; r <= Math.round(n.x) + 5; r++)(e.get(r, t) === V.piel || e.get(r, t) === V.pelo) && e.set(r, t, V.gorra);
  e.rect(Math.round(n.x) - 1, Math.round(n.y) - 5, 3, 3, V.visera), e.rect(Math.round(n.x) + 3, r, 4, 1, V.visera);
  let i = Math.round(n.x) + 2,
    a = Math.round(n.y) + (t.gacha ? 2 : 1);
  e.set(i, a, V.contorno), t.gacha ? e.set(i - 1, a, V.contorno) : e.set(i, a + 1, V.contorno)
}

function Mf(e, t) {
  let n = Math.round(t.x) + 1,
    r = Math.round(t.y) - 2;
  for (let t = -3; t <= 3; t++)
    for (let i = -3; i <= 3; i++) {
      let a = Math.hypot(i, t);
      a > 3.2 || e.set(n + i, r + t, a > 2.4 || t === 0 ? V.contorno : t < 0 ? V.bolaRoja : V.bolaBlanca)
    }
  e.set(n, r, V.bolaBlanca)
}

function Nf(e) {
  let t = new Of;
  Af(t, e.brazoAtr, V.camperaSombra, !1), kf(t, e.piernaAtr, V.pantalonSombra, V.pantalonSombra), kf(t, e.piernaDel, V.pantalon, V.pantalon), t.capsula(e.cadera, e.cuello, 3.6, V.campera);
  let n = {
    x: (e.cadera.x + e.cuello.x) / 2 + 2,
    y: (e.cadera.y + e.cuello.y) / 2 - 1
  };
  return t.capsula({
    x: e.cuello.x + 1.5,
    y: e.cuello.y + 1
  }, n, 1.2, V.remera), t.capsula({
    x: e.cadera.x - 3,
    y: e.cadera.y - 1
  }, {
    x: e.cuello.x - 3,
    y: e.cuello.y + 2
  }, .8, V.camperaSombra), jf(t, e), Af(t, e.brazoDel, V.campera, !0), e.bola && Mf(t, Ef(e)), t.contornear(), t.g
}
var Pf = [`quieto`, `tira`, `levanta`, `festeja`, `lamenta`],
  Ff = e => typeof e == `number` && Number.isFinite(e),
  If = e => typeof e == `object` && !!e && Ff(e.x) && Ff(e.y);

function Lf(e) {
  let t = e,
    n = e => {
      throw Error(window.PR_CONSOLA.texto(`manifiestoEntrenador`, [e]))
    };
  if (!t || typeof t != `object` || t.version !== 1) return n(`version`);
  if (!Ff(t.altura) || t.altura <= 0) return n(`altura`);
  if (!Ff(t.escala) || t.escala <= 0) return n(`escala`);
  if (!t.cuadro || !Ff(t.cuadro.ancho) || !Ff(t.cuadro.alto) || t.cuadro.ancho <= 0 || t.cuadro.alto <= 0) return n(`cuadro`);
  if (!t.pies || !Ff(t.pies.x) || !Ff(t.pies.y)) return n(`pies`);
  if (!t.filas || !Ff(t.filas.conBola) || !Ff(t.filas.sinBola)) return n(`filas`);
  if (!Array.isArray(t.cuadros) || t.cuadros.length === 0) return n(`cuadros`);
  let r = t.cuadros.length;
  if (t.cuadros.forEach((e, t) => {
      e.columna !== t && n(`cuadros[${t}].columna`), e.mano !== null && !If(e.mano) && n(`cuadros[${t}].mano`), e.salida !== void 0 && !If(e.salida) && n(`cuadros[${t}].salida`)
    }), !t.poses) return n(`poses`);
  for (let e of Pf) {
    let i = t.poses[e];
    (!Array.isArray(i) || i.length === 0 || i.some(e => !Number.isInteger(e) || e < 0 || e >= r)) && n(`poses.${e}`)
  }
  return !Number.isInteger(t.suelta) || (t.suelta ?? -1) < 0 || (t.suelta ?? 0) >= (t.poses.tira?.length ?? 0) ? n(`suelta`) : t
}

function Rf(e) {
  let t = e.cuadros.find(e => e.mano)?.mano ?? {
      x: 0,
      y: e.cuadro.alto / 2
    },
    n = n => e.cuadros[n]?.mano ?? t,
    r = {},
    i = {};
  for (let t of Pf) r[t] = [...e.poses[t]], i[t] = e.poses[t].map(n);
  let a = e.poses.tira[e.suelta];
  return {
    escala: e.escala,
    altura: e.altura,
    cuadro: {
      ...e.cuadro
    },
    pies: {
      ...e.pies
    },
    columnas: r,
    mano: i,
    salida: e.cuadros[a]?.salida ?? n(a),
    suelta: e.suelta,
    sombra: e.sombra
  }
}

function zf() {
  let e = 0,
    t = {},
    n = {};
  for (let r of Pf) t[r] = Tf[r].map(() => e++), n[r] = Tf[r].map(e => {
    let t = Ef(e);
    return {
      x: t.x + 1 - bf.x,
      y: bf.y + 1 - (t.y - 2)
    }
  });
  return {
    escala: 1,
    altura: 44,
    cuadro: {
      ...B
    },
    pies: {
      ...bf
    },
    columnas: t,
    mano: n,
    salida: n.tira[1],
    suelta: 1
  }
}
var Bf = {
  quieto: .55,
  soltar: .12,
  acompania: .1,
  vuelta: .12,
  levanta: .07,
  festeja: .2,
  lamentaPrimero: .3
};

function Vf(e, t) {
  return Math.max(1, Math.round(e / t))
}

function Hf(e, t) {
  let n = (t, n) => e.columnas[t].map((e, r, i) => ({
    pose: t,
    i: r,
    dur: n(r, i.length)
  }));
  return {
    quieto: n(`quieto`, () => Bf.quieto),
    tiro: n(`tira`, (n, r) => n < e.suelta ? t.amague / e.suelta : n === e.suelta ? Bf.soltar : n === r - 1 ? Bf.vuelta : Bf.acompania),
    levanta: n(`levanta`, () => Bf.levanta),
    festejo: n(`festeja`, () => Bf.festeja),
    lamento: n(`lamenta`, (e, n) => n === 1 ? t.gesto : e === 0 ? Bf.lamentaPrimero : (t.gesto - Bf.lamentaPrimero) / (n - 1))
  }
}

function Uf(e) {
  return e.reduce((e, t) => e + t.dur, 0)
}
var Wf = Object.fromEntries([...r, ...le].map(e => [e, e])),
  Gf = `rojo`,
  Kf = `/trainers/`,
  qf = {
    [V.contorno]: 1775138,
    [V.piel]: 15976608,
    [V.pielSombra]: 13933172,
    [V.remera]: 16052714,
    [V.visera]: 16052714,
    [V.zapatilla]: 2829110,
    [V.bolaRoja]: 15216684,
    [V.bolaBlanca]: 16185078
  },
  Jf = {
    rojo: {
      ...qf,
      [V.pelo]: 3810328,
      [V.gorra]: 14168618,
      [V.campera]: 14170412,
      [V.camperaSombra]: 10101280,
      [V.pantalon]: 3823272,
      [V.pantalonSombra]: 2636920
    },
    azul: {
      ...qf,
      [V.pelo]: 12877358,
      [V.gorra]: 12877358,
      [V.campera]: 4869206,
      [V.camperaSombra]: 3027e3,
      [V.pantalon]: 9067200,
      [V.pantalonSombra]: 6175370
    },
    giovanni: {
      ...qf,
      [V.pelo]: 2235932,
      [V.gorra]: 2235932,
      [V.campera]: 4474446,
      [V.camperaSombra]: 2763569,
      [V.pantalon]: 5263962,
      [V.pantalonSombra]: 3421499
    }
  },
  Yf = new Map,
  Xf = new Map,
  Zf = new Map,
  Qf = null,
  $f = `giovanni`;

function ep(n, r) {
  let i = Lf(r),
    a = Rf(i);
  n.source.scaleMode = `nearest`;
  let {
    ancho: o,
    alto: s
  } = i.cuadro, c = r => {
    let i = {};
    for (let c of Pf) i[c] = a.columnas[c].map(i => new t({
      source: n.source,
      frame: new e(i * o, r * s, o, s)
    }));
    return i
  };
  return {
    ...a,
    conBola: c(i.filas.conBola),
    sinBola: c(i.filas.sinBola),
    fuente: `hoja`
  }
}
async function tp(e) {
  let [t, n] = await Promise.all([fetch(cn(`${Kf}${e}.json`)).then(e => {
    if (!e.ok) throw Error(`HTTP ${e.status}`);
    return e.json()
  }), Ur.load(cn(`${Kf}${e}.png`))]);
  Xf.set(e, ep(n, t))
}

function np(e) {
  let t = Zf.get(e);
  return t || (t = tp(e).catch(t => window.PR_CONSOLA.warn(`hojaEntrenador`, [e], t)), Zf.set(e, t)), t
}

// The sheets of the given trainers (ids), to wait for them before a fight shows them
function preloadTrainerSheets(e) {
  return Promise.all([...new Set(e)].filter(e => Wf[e]).map(e => np(Wf[e])))
}

function rp() {
  return Qf ??= Promise.all([...new Set([Gf, ...r.map(e => Wf[e])])].map(np)).then(() => void 0), Qf
}

function ip(e) {
  return Xf.has(Wf[e])
}

function ap(e) {
  return Xf.get(Wf[e]) || (np(Wf[e]), Xf.get(Gf) ?? cp(e))
}

function op(e, t) {
  let n = document.createElement(`canvas`);
  n.width = e, n.height = t;
  let r = n.getContext(`2d`);
  if (!r) throw Error(window.PR_CONSOLA.texto(`sinContextoEntrenador`));
  return {
    canvas: n,
    ctx: r
  }
}

function sp(e, t, n, r) {
  for (let i = 0; i < B.alto; i++)
    for (let a = 0; a < B.ancho; a++) {
      let o = n[i * B.ancho + a] ?? 0;
      if (o === V.vacio) continue;
      let s = r[o] ?? 16711935,
        c = (i * e.width + t + a) * 4;
      e.data[c] = s >> 16 & 255, e.data[c + 1] = s >> 8 & 255, e.data[c + 2] = s & 255, e.data[c + 3] = 255
    }
}

function cp(n) {
  let r = Yf.get(n);
  if (r) return r;
  let i = Jf[n] ?? Jf[$f] ?? qf,
    a = Object.keys(Tf).flatMap(e => Tf[e].map(t => ({
      nombre: e,
      pose: t
    }))),
    {
      canvas: o,
      ctx: s
    } = op(B.ancho * a.length, B.alto * 2),
    c = s.createImageData(o.width, o.height),
    l = B.alto * o.width * 4;
  a.forEach(({
    pose: e
  }, t) => {
    sp(c, t * B.ancho, Nf(e), i);
    let n = new ImageData(o.width, B.alto);
    sp(n, t * B.ancho, Nf({
      ...e,
      bola: !1
    }), i);
    for (let e = 0; e < B.alto; e++)
      for (let r = t * B.ancho; r < (t + 1) * B.ancho; r++) {
        let t = (e * o.width + r) * 4;
        for (let e = 0; e < 4; e++) c.data[l + t + e] = n.data[t + e] ?? 0
      }
  }), s.putImageData(c, 0, 0);
  let u = t.from(o);
  u.source.scaleMode = `nearest`;
  let d = () => ({
      quieto: [],
      tira: [],
      levanta: [],
      festeja: [],
      lamenta: []
    }),
    f = d(),
    p = d();
  a.forEach(({
    nombre: n
  }, r) => {
    f[n].push(new t({
      source: u.source,
      frame: new e(r * B.ancho, 0, B.ancho, B.alto)
    })), p[n].push(new t({
      source: u.source,
      frame: new e(r * B.ancho, B.alto, B.ancho, B.alto)
    }))
  });
  let m = {
    ...zf(),
    conBola: f,
    sinBola: p,
    fuente: `codigo`
  };
  return Yf.set(n, m), m
}
var lp = 13,
  up = null;

function dp(e, t) {
  let n = e - 5,
    r = t - 5,
    i = Math.hypot(n, r);
  return i > 11 / 2 ? 0 : i > 11 / 2 - 1.1 ? qf[V.contorno] ?? 0 : i <= 1.2 ? 16777215 : i <= 2.1 || Math.abs(r) < .6 ? qf[V.contorno] ?? 0 : n < -1 && r < -1.5 && i < 3.6 ? r < 0 ? 16747130 : 16777215 : r < 0 ? qf[V.bolaRoja] ?? 0 : qf[V.bolaBlanca] ?? 0
}

function fp() {
  let {
    canvas: e,
    ctx: n
  } = op(26, lp), r = n.createImageData(e.width, e.height), i = (t, n, i) => {
    if (t < 0 || n < 0 || t >= e.width || n >= e.height) return;
    let a = (n * e.width + t) * 4;
    r.data[a] = i >> 16 & 255, r.data[a + 1] = i >> 8 & 255, r.data[a + 2] = i & 255, r.data[a + 3] = 255
  };
  for (let e = 0; e < 11; e++)
    for (let t = 0; t < 11; t++) {
      let n = dp(t, e);
      n && (i(1 + t, 1 + e, n), i(14 + t, 1 + e + (e < 11 / 2 ? -2 : 1), n))
    }
  return n.putImageData(r, 0, 0), t.from(e)
}

function pp() {
  let {
    canvas: e,
    ctx: n
  } = op(16, 64), r = n.createLinearGradient(0, 0, 0, 64);
  r.addColorStop(0, `rgba(255,255,255,0)`), r.addColorStop(.3, `rgba(255,255,255,0.25)`), r.addColorStop(.5, `rgba(255,255,255,1)`), r.addColorStop(.7, `rgba(255,255,255,0.25)`), r.addColorStop(1, `rgba(255,255,255,0)`), n.fillStyle = r, n.fillRect(0, 0, 16, 64);
  let i = t.from(e);
  return i.source.scaleMode = `linear`, i
}

function mp() {
  if (!up) {
    let n = fp();
    n.source.scaleMode = `nearest`, up = {
      cerrada: new t({
        source: n.source,
        frame: new e(0, 0, lp, lp)
      }),
      abierta: new t({
        source: n.source,
        frame: new e(lp, 0, lp, lp)
      }),
      haz: pp()
    }
  }
  return up
}
var hp = {
    frente: 0,
    propio: 1,
    rival: 7
  },
  gp = new Map,
  _p = new Map;

function vp(e) {
  let t = gp.get(e);
  return t || (t = new Promise((t, n) => {
    let r = new Image;
    r.onload = () => t(r), r.onerror = () => n(Error(window.PR_CONSOLA.texto(`noBajo`, [e]))), r.src = e
  }), t.catch(() => gp.delete(e)), gp.set(e, t)), t
}

function yp(e, t, n) {
  let r = t,
    i = n,
    a = -1,
    o = -1;
  for (let s = 0; s < n; s++)
    for (let n = 0; n < t; n++)(e[(s * t + n) * 4 + 3] ?? 0) !== 0 && (n < r && (r = n), n > a && (a = n), s < i && (i = s), s > o && (o = s));
  return a < 0 ? null : {
    x: r,
    y: i,
    w: a - r + 1,
    h: o - i + 1
  }
}
async function bp(e, t, n, r, i) {
  let a = await vp(e),
    o = document.createElement(`canvas`);
  o.width = r, o.height = i;
  let s = o.getContext(`2d`, {
    willReadFrequently: !0
  });
  if (!s) return null;
  s.drawImage(a, t, n, r, i, 0, 0, r, i);
  let c = yp(s.getImageData(0, 0, r, i).data, r, i);
  return c ? {
    img: a,
    x: t + c.x,
    y: n + c.y,
    w: c.w,
    h: c.h
  } : null
}

function xp(e, t, n = !1) {
  let r = `${e}:${t}${n?`:shiny`:``}`,
    i = _p.get(r);
  return i || (i = ln(e).then(e => {
    let r = dn(e, `Idle`),
      i = r ? e.animaciones[r] : void 0;
    if (!i) return null;
    let a = i.filas > 1 ? hp[t] : 0,
      o = e => bp(cn(`${Vt}${e}`), 0, a * i.frameAlto, i.frameAncho, i.frameAlto);
    return n ? o(pn(i, !0)).catch(() => o(i.archivo)) : o(i.archivo)
  }), i.catch(t => {
    window.PR_CONSOLA.warn(`sinRetrato`, [e], t), _p.delete(r)
  }), _p.set(r, i)), i
}

// How many px higher frame b is drawn than a: by its middle, or by its feet (someone who stays on the floor)
function riseOf(a, b, middle) {
  let e = drawingOffset(a),
    t = drawingOffset(b);
  return e.y - t.y + (middle ? 0 : (e.height - t.height) / 2)
}

// The Pokédex's picture (standing, facing the front) as a texture, for the pictures drawn on the field's canvas. Null until
// it is loaded
var frontTextures = new Map;

function frontTexture(key, shiny) {
  key = prMissingVisto(key);
  let id = `${key}|${!!shiny}`,
    found = frontTextures.get(id);
  return found === void 0 && (frontTextures.set(id, found = null), xp(key, `frente`, shiny).then(e => {
    if (!e) return;
    let c = document.createElement(`canvas`);
    c.width = e.w, c.height = e.h, c.getContext(`2d`).drawImage(e.img, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h);
    let r = t.from(c);
    r.source.scaleMode = `nearest`, frontTextures.set(id, r)
  }).catch(() => void 0)), found
}

// When a fight starts: the pictures of the switch window and of the battle cards, also those of the forms each one can take
function preloadPictures(actors) {
  for (let actor of actors)
    for (let key of new Set([prKeyHud(actor), actor.key, actor.__mega?.key, actor.__gmax?.key]))
      if (key)
        // A form can have its shiny turned off in the Pokédex: both are asked for
        for (let shiny of actor.__shiny ? [!0, !1] : [!1]) {
          frontTexture(key, shiny);
          for (let pose of [`propio`, `rival`]) xp(prMissingVisto(key), pose, shiny).catch(() => void 0)
        }
}

function Sp(e, t, n) {
  e.width = t.w * n, e.height = t.h * n, e.style.width = `${t.w*n}px`, e.style.height = `${t.h*n}px`;
  let r = e.getContext(`2d`);
  r && (r.imageSmoothingEnabled = !1, r.drawImage(t.img, t.x, t.y, t.w, t.h, 0, 0, t.w * n, t.h * n))
}
async function Cp(e) {
  let t = new Map(e.map(e => [`${e.key}:${+!!e.shiny}`, e]));
  await Promise.allSettled([...t.values()].flatMap(e => [xp(e.key, `propio`, e.shiny), xp(e.key, `rival`, e.shiny)]))
}

function wp(e, t, n, r = !1) {
  return Ep(e, t, n, 1 / 0, 1 / 0, void 0, r)
}

function Tp(e, t, n, r, i) {
  return Math.max(1, Math.min(Math.round(n), Math.floor(r / Math.max(1, e)), Math.floor(i / Math.max(1, t))))
}

function Ep(e, t, n, r, i, a, o = !1) {
  e = prMissingVisto(e);
  let s = document.createElement(`canvas`);
  return s.className = `retrato`, s.width = 1, s.height = 1, s.dataset.key = e, xp(e, t, o).then(e => {
    if (!e) return;
    let t = Tp(e.w, e.h, n, r, i);
    Sp(s, e, t), a !== void 0 && (s.style.marginLeft = `${Math.round((a-e.w*t)/2)}px`)
  }).catch(() => void 0), s
}

// A portrait at scale k. Below 1 (or with smooth) its px are not whole: it is drawn several times bigger and the browser
// brings it down, so they stay even
function drawScaled(canvas, crop, k, smooth = k < 1) {
  Sp(canvas, crop, smooth ? 4 : k), smooth && (canvas.style.width = `${crop.w*k}px`, canvas.style.height = `${crop.h*k}px`, canvas.style.imageRendering = `auto`)
}

// A portrait at its size or, if it does not fit in w × h, just as small as it takes
function fitPortrait(e, t, w, h, shiny = !1) {
  e = prMissingVisto(e);
  let s = document.createElement(`canvas`);
  return s.className = `retrato`, s.width = 1, s.height = 1, s.dataset.key = e, xp(e, t, shiny).then(e => {
    if (!e) return;
    drawScaled(s, e, Math.min(1, w / e.w, h / e.h))
  }).catch(() => void 0), s
}

function Dp(e, t, n, r, i, a, alRecortar) {
  let o = document.createElement(`canvas`);
  o.className = `retrato`, o.width = 1, o.height = 1;
  let s = Math.max(1, a);
  return bp(e, t, n, r, i).then(e => {
    e && (drawScaled(o, e, s, s % 1 > 0), alRecortar?.(e, s))
  }).catch(t => window.PR_CONSOLA.warn(`sinCuadro`, null, e, t)), o
}

function Op(e, t) {
  // At its scale, or as much smaller as it takes to be seen whole. `arriba` is what it may stick out of the top
  let n = Math.min(Math.max(1, Math.round(t.escala)), t.w / e.w, (t.h - t.piso + (t.centrar ? 0 : t.arriba ?? 0)) / e.h);
  let r = t.centrar ? Math.round((t.h - e.h * n) / 2) : t.h - t.piso - e.h * n;
  return {
    k: n,
    x: Math.round((t.w - e.w * n) / 2),
    y: r
  }
}
var kp = 64;

function Ap(e = 1) {
  let t = A(`shiny`, e);
  return t.classList.add(`brillo-shiny`), t.setAttribute(`aria-label`, `shiny`), t.setAttribute(`role`, `img`), t
}

function jp(e, t, n, r = !1) {
  e = prMissingVisto(e);
  let i = document.createElement(`span`);
  i.className = `celda-retrato`, i.style.width = `${n.w}px`, i.style.height = `${n.h}px`, n.arriba && i.style.setProperty(`--arriba`, `${n.arriba}px`);
  let a = document.createElement(`canvas`);
  return a.className = `retrato`, a.width = 1, a.height = 1, a.dataset.key = e, i.append(a), r && i.append(Ap(n.w >= kp ? 2 : 1)), xp(e, t, r).then(e => {
    if (!e) return;
    let t = Op(e, n);
    drawScaled(a, e, t.k), a.style.left = `${t.x}px`, a.style.top = `${t.y}px`
  }).catch(() => void 0), i
}
var 
  Np = new Map;

function Pp(e) {
  let t = Np.get(e);
  return t || (t = fetch(cn(`${Kf}${e}.json`)).then(e => {
    if (!e.ok) throw Error(`HTTP ${e.status}`);
    return e.json()
  }), t.catch(() => Np.delete(e)), Np.set(e, t)), t
}


var Lp = 2,
  Rp = 64,
  zp = 56;

function Bp(e, t, n) {
  let r = k(`span`, {
    class: `parado`
  }, e);
  r.style.left = `${t.x}px`, r.style.top = `${t.pie}px`;
  let i = k(`span`, {
    class: `sombra`
  });
  return i.style.left = `${t.x-n/2}px`, i.style.top = `${t.pie-4}px`, i.style.width = `${n}px`, [i, r]
}

// Login and HALL OF FAME's photo: Bp's shadow (n px wide, 8 high) made of dots like the floor's (2 px), a bit bigger from
// its center (its tone, index.css)
function dottedShadow(e, n) {
  let w = Math.round(n * .3) * 2 + 2,
    c = dottedEllipse(w, 7, (w - 2) * .72, 3.6, `#0b0d12`);
  c.style.width = `${w*2}px`, c.style.height = `14px`, c.style.margin = `-3px 0 0 ${Math.round(n/2-w)}px`, e.replaceChildren(c)
}

function Vp(e = `rojo`, t = Lp, n = !1, alCargar) {
  let r = k(`span`, {
      class: `figura-entrenador${n?` espejo`:``}`
    }),
    // "unknown" (a silhouette with a question mark) is not a playable trainer: it only pictures RANDOM
    i = e === `unknown` ? e : Wf[e];
  return Pp(i).then(e => {
    let n = e.poses.quieto[0] ?? 0,
      x0 = n * e.cuadro.ancho,
      // Its original drawing: those with a Poké Ball added for the fights show the row without it (menuRow)
      y0 = e.filas[e.menuRow ?? `conBola`] * e.cuadro.alto;
    r.append(Dp(cn(`${Kf}${i}.png`), x0, y0, e.cuadro.ancho, e.cuadro.alto, t, (c, k) => alCargar?.(e, {
      x: c.x - x0,
      y: c.y - y0,
      w: c.w,
      h: c.h
    }, k)))
  }).catch(t => window.PR_CONSOLA.warn(`sinEntrenador`, null, e, t)), r
}

function Hp(e, t = `rojo`, n = !1) {
  // The shadow as the champions' showcase does it for a Pokémon on the ground (PRvitrina): 70% of the drawing's width,
  // centered on it, on the floor line (8 px high, from the CSS)
  let r = Bp(Vp(t, Lp, n, (d, c, k) => {
    let w = Math.round(c.w * k * .7);
    r[0].style.left = `${e.x - w / 2}px`, r[0].style.top = `${e.pie - 4}px`, r[0].style.width = `${w}px`, dottedShadow(r[0], w), r[0].style.visibility = ``
  }), e, zp);
  // Hidden until it has its size: it shows up together with the figure
  return r[0].style.visibility = `hidden`, r
}

function Up(e, t, n, r = 3, i, a = !1) {
  return Bp(t.crearFijo(e, r, i, a), n, Math.round(Rp * r / 3))
}

function Wp(e, t = ``) {
  return k(`div`, {
    class: `vitrina ${t}`.trim(),
    "aria-hidden": `true`
  }, ...e)
}
var Gp = window.PR_IDIOMA.dicc("collection"),
  Kp = {
    w: 360,
    h: 220,
    pie: 190,
    escala: 4
  },
  qp = 3400;

function Jp(e, t) {
  let n = {
      x: Kp.w / 2,
      pie: Kp.pie
    },
    r = {
      w: Kp.w,
      h: Kp.pie - 2
    },
    i = k(`div`, {
      class: `evo-sprite evo-antes`
    }),
    a = k(`div`, {
      class: `evo-sprite evo-despues`
    });
  Promise.all([e.antes, e.despues].map(e => t.sprites.escalaQueEntraDe(e, Kp.escala, r))).then(r => {
    let o = Math.min(...r);
    i.append(Wp(Up(e.antes, t.sprites, n, o, void 0, e.shiny), `vitrina-evo`)), a.append(Wp(Up(e.despues, t.sprites, n, o, void 0, e.shiny), `vitrina-evo`))
  });
  let o = null,
    s = !0,
    c = () => s ? (s = !1, o && clearTimeout(o), te.remove(), !0) : !1,
    l = () => {
      c() && t.alCerrar()
    },
    u = Gp().evolucion,
    d = e.siguiente !== void 0 && t.alSeguir !== void 0,
    f = () => {
      c() && t.alSeguir?.()
    },
    p = d ? D(u.evolucionarDeNuevo(t.nombre(e.siguiente ?? ``)), f, {
      rol: `primario`,
      tecla: `editor.evolucionar`
    }) : D(u.continuar, l, {
      rol: `primario`,
      tecla: `principal`
    }),
    m = (e, n) => n.length > 0 ? k(`p`, {
      class: `cambio-evo`
    }, k(`b`, {}, e), n.map(t.movimiento).join(`, `)) : null,
    ee = d ? k(`div`, {
      class: `evo-dos`
    }, p, D(u.todaviaNo, l, {
      rol: `secundario`,
      tecla: `volver`
    })) : p,
    h = k(`div`, {
      class: `texto-evo`
    }, k(`h2`, {}, u.evoluciono(t.nombre(e.antes), t.nombre(e.despues))), e.nuevaEnDex ? k(`span`, {
      class: `nuevo-dex`
    }, u.nuevaEnDex) : null, m(u.aprendio, e.aprendio), m(u.olvido, e.olvido), d ? k(`p`, {
      class: `cambio-evo evo-otra`
    }, u.puedeOtra(t.nombre(e.siguiente ?? ``))) : null, ee),
    te = k(`div`, {
      class: `capa-evolucion`,
      "data-tipo": t.tipo(e.despues),
      role: `dialog`,
      "aria-label": u.dialogo
    }, k(`div`, {
      class: `escena-evo`
    }, k(`span`, {
      class: `rayos-evo`
    }), i, a, k(`span`, {
      class: `destello-evo`
    })), h);
  return o = setTimeout(() => {
    h.classList.add(`listo`), E(h), p.focus({
      preventScroll: !0
    })
  }, qp), {
    el: te,
    cerrar: l,
    seguir: () => {
      d && h.classList.contains(`listo`) && f()
    }
  }
}
var Yp = {
    arquetipo: null,
    busqueda: ``
  },
  Xp = e => e.normalize(`NFD`).replace(/\p{M}/gu, ``).toLowerCase();

// A number matches the one shown (#000 for MissingNo., #052 for a regional 1052)
function Zp(e, t, n, r) {
  let i = Xp(e.trim());
  return !i || Xp(t).includes(i) || n.includes(i) || /^#?\d+$/.test(i) && String(r % 1e3) === (i.replace(/^#?0*/, ``) || `0`)
}

function Qp(e, t) {
  let n = e.busqueda.trim();
  return n ? Zp(n, t.nombre, t.key, t.dex) || t.tipos.some(e => Xp(mr(e)).startsWith(Xp(n))) : e.arquetipo === null || t.arquetipo === e.arquetipo
}
var $p = (e, t) => ({
  arquetipo: e.arquetipo === t && !e.busqueda.trim() ? null : t,
  busqueda: ``
});

function em(e, t, ...n) {
  let r = k(`button`, {
    class: `chip-cab cerrar-panel`,
    type: `button`,
    "data-forma": `/ /`,
    "data-foco": `cerrar-panel`
  }, T(`volver`), w().cerrar);
  return r.addEventListener(`click`, () => e.poner({
    ...e.estado,
    marca: null,
    confirmando: null,
    esperando: null
  })), k(`section`, {
    class: `panel abierto ${t.clase}`,
    "data-forma": `/16 /16`,
    "aria-label": t.titulo
  }, k(`div`, {
    class: `panel-cab`
  }, k(`span`, {
    class: `ti`
  }, t.titulo), t.regla ? k(`span`, {
    class: `regla`
  }, t.regla) : null, k(`span`, {
    class: `der`
  }, ...t.derecha ?? [], r)), ...n)
}

function tm(e, t, n, r) {
  let i = k(`button`, {
    class: `pest${n?` activa`:``}${t===0?` cero`:``}`,
    type: `button`,
    "data-forma": `/ /`,
    "aria-pressed": String(n)
  }, e, t === null ? null : k(`small`, {}, String(t)));
  return i.addEventListener(`click`, r), i
}

function nm(e) {
  let t = e.querySelector(`.panel .pestanas`),
    n = t?.querySelector(`.pest.activa`);
  if (!t || !n) return;
  let r = n.offsetLeft + n.offsetWidth;
  r > t.scrollLeft + t.clientWidth && (t.scrollLeft = r - t.clientWidth)
}

function rm(e) {
  let t = k(`div`, {
      class: `detalle ${e}`,
      "data-forma": `/12 /12`,
      "aria-live": `polite`
    }),
    n = k(`div`, {
      class: `cuerpo-detalle`
    });
  return t.append(n), {
    el: t,
    ver: e => {
      n.replaceChildren(...e.filter(e => e !== null)), t.isConnected && (E(t), prCortarTexto(t))
    }
  }
}

// Text of an editor detail panel: what it does and when, in a block with its own scroll bar. While the
// pointer is on another candidate it cannot scroll, so then only what that one does, cut with an ellipsis
function prTextoDetalle(que, cuando, mirando) {
  if (mirando) return que ? k(`p`, {
    class: `cmp-txt texto-corte`
  }, que) : null;
  return que || cuando ? k(`div`, {
    class: `texto-detalle`
  }, que ? k(`p`, {
    class: `cmp-txt`
  }, que) : null, cuando ? k(`p`, {
    class: `cmp-txt gris`
  }, cuando) : null) : null
}

// As many lines as fit in the height that is left, the last one with an ellipsis
function prCortarTexto(e) {
  for (let t of e.querySelectorAll(`.texto-corte`)) {
    t.style.webkitLineClamp = t.style.flex = ``;
    let n = parseFloat(getComputedStyle(t).lineHeight) || 16;
    // Down to the bottom of the panel (there is no button below while comparing): it may also use part of the
    // panel's bottom padding. Once measured it takes only the lines it shows, or the cut text would still be seen
    t.style.webkitLineClamp = String(Math.max(1, Math.floor((t.clientHeight + 8) / n))), t.style.flex = `none`
  }
}
window.__PR_TEXTO_DETALLE = prTextoDetalle;

function im(e, t, n) {
  e.addEventListener(`mouseenter`, t), e.addEventListener(`focus`, t), e.addEventListener(`mouseleave`, n), e.addEventListener(`blur`, n)
}
var am = {
    get melee() {
      return z().arquetipos.melee
    },
    get controlador() {
      return z().arquetipos.controlador
    },
    get bruiser() {
      return z().arquetipos.bruiser
    },
    get speedster() {
      return z().arquetipos.speedster
    },
    get rango() {
      return z().arquetipos.rango
    },
    get tanque() {
      return z().arquetipos.tanque
    }
  },
  om = [`melee`, `controlador`, `bruiser`, `speedster`, `rango`, `tanque`],
  sm = e => new Proxy({}, {
    get: (t, n) => typeof n == `string` && Object.prototype.hasOwnProperty.call(e(), n) ? e()[n] : void 0
  }),
  cm = sm(() => z().tipoCorto),
  lm = sm(() => z().claseCorta),
  um = sm(() => z().claseLarga),
  dm = e => z().ordinales[e] ?? ``,
  fm = (e, t = ``) => k(`span`, {
    class: `lbl ${t}`.trim()
  }, e),
  pm = (e, t = ``) => k(`span`, {
    class: `n ${t}`.trim()
  }, e),
  mm = [`ps`, `ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`],
  hm = 200;

function gm(e, t) {
  return k(`div`, {
    class: `stats`
  }, ...mm.map(n => {
    let r = e[n],
      i = k(`i`);
    // fill as a share of the bar (the Pokédex stretches the bar up to the number)
    i.style.width = `${Math.round(Math.min(1,r/hm)*1000)/10}%`;
    let a = k(`span`, {
      class: `barra`
    }, i);
    return a.style.width = `${t}px`, k(`div`, {
      class: `stat`
    }, fm(z().stats[n] ?? ``), a, pm(String(r)))
  }))
}
// Team editor: the member's REAL stats at its level (IV 31, its EV and nature), not the base ones (the Pokédex keeps
// gm with the base). One scale for the six bars of THIS Pokémon: the end is the highest value any of its stats can
// reach at its level (63 EV, IV 31, favorable nature; HP has no nature). A scale for the whole game was tried and left
// low-level Pokémon with almost empty bars. The IV part measures the same in the six bars. Light blue at the
// start = what the IV adds at this level (31·level/100), green at the end = the EV points it has (raw, not by level).
// Nature: only the number is coloured, red where it raises and blue where it lowers.
// Team editor: the member's ability on the left of its types, plain text with the letter of the level / nature / effort
// line, "ABILITY:" before the name
function prChipHabilidad(m) {
  let id = m?.slot != null ? window.__PR_PASIVAS_SRV?.de(m.slot)?.pasiva : null,
    nom = id ? window.__PR_PASIVAS?.nombre(id) : ``;
  return nom ? [k(`span`, {
    class: `txt-habilidad`
  }, `${w().habilidad}: ${nom.toUpperCase()}`)] : []
}

function prStatsReales(base, m) {
  let N = window.__PR_NATURALEZAS,
    L = m.nivel > 0 ? m.nivel : 50,
    ev = m.ev ?? {},
    mult = N.multiplicadores(m.naturaleza),
    max = Math.max(...mm.map(n => N.statReal(n, base[n], L, 63, N.IDS.find(id => N.multiplicadores(id)[n] > 1) ?? `neutral`))),
    pct = (v, max) => `${Math.max(0, Math.min(100, v / max * 100)).toFixed(2)}%`;
  return k(`div`, {
    class: `stats reales`
  }, ...mm.map(n => {
    let e = ev[n] > 0 ? ev[n] : 0,
      r = N.statReal(n, base[n], L, e, m.naturaleza),
      lleno = Math.min(1, r / max),
      iv = Math.min(lleno, Math.floor(31 * L / 100) / max),
      verde = Math.min(lleno - iv, e / max),
      tono = mult[n] > 1 ? `sube` : mult[n] < 1 ? `baja` : ``,
      i = k(`i`),
      c = k(`b`, {
        class: `iv`
      }),
      v = k(`b`, {
        class: `ev`
      });
    i.style.width = pct(lleno, 1), c.style.width = pct(iv, 1), v.style.left = pct(lleno - verde, 1), v.style.width = pct(verde, 1);
    let a = k(`span`, {
      class: `barra`
    }, i, c, v);
    return k(`div`, {
      class: `stat ${tono}`.trim()
    }, fm(z().stats[n] ?? ``), a, pm(String(r)))
  }))
}
var _m = () => Gp().coleccion,
  vm = {
    w: 84,
    h: 56,
    piso: 2,
    escala: 2
  },
  ym = 150;

// MissingNo. only. Slots 1/4 Ghost, 2/5 Flying, 3/6 Rock, same rule as the battle.
function prTiposEditor(key, tipos, puesto) {
  return key === `missingno` ? [[`ghost`, `flying`, `rock`][((puesto % 3) + 3) % 3]] : tipos ?? []
}
// The picture of MissingNo. follows its type (its team slot, m.puesto): Ghost = missingno-ghost (folder 1000),
// Flying = missingno-flying (2000), Rock = missingno-rock (3000). Without a slot it stays missingno, which the
// portraits show as one of the three at random (prMissingVisto).
function prSpriteKey(m) {
  // Easter egg: Pikachu holding the Ash-Pikastal Z (156) wears Ash's cap in its portraits (sprites/0025/AshPortrait)
  if (m?.key === `pikachu` && [m?.baya, m?.objeto, m?.equipable].includes(156)) return `pikachu-gorra`;
  if (m?.key === `missingno` && typeof m.puesto === `number`) return prFormaMissing(prTiposEditor(`missingno`, null, m.puesto)[0]);
  return m?.key
}
function prFormaMissing(tipo) {
  return tipo === `flying` ? `missingno-flying` : tipo === `rock` ? `missingno-rock` : `missingno-ghost`
}
// MissingNo. outside a team (Pokédex, shop, Safari…): a random form on every screen, with its type
// (manifest.js reads window.__PR_MISSING_TIPO), so the picture and the type always go together
function prMissingSortear() {
  window.__PR_MISSING_TIPO = [`ghost`, `flying`, `rock`][Math.random() * 3 | 0]
}
prMissingSortear();
// Key of the sprite on the field (P1/P2 marks): transformation, mega/Gigamax, MissingNo. form
function prKeyCampo(e) {
  return e && (e.__transformado || (e.data?.dex >= 7e3 && (e.data.dex >= 9e3 ? e.__gmax?.key : e.__mega?.key)) || e.__spriteMissing || e.key)
}
// Key of the HUD portrait (fogged token too): the field one, plus Pikachu's cap (only on the portrait)
function prKeyHud(e) {
  return e && (e.__transformado || (e.data?.dex >= 7e3 && (e.data.dex >= 9e3 ? e.__gmax?.key : e.__mega?.key)) || e.__spriteMissing || e.__gorra || e.key)
}

function prMissingVisto(e) {
  return e === `missingno` ? prFormaMissing(window.__PR_MISSING_TIPO) : e
}
window.__PR_SPRITE_KEY = prSpriteKey;
// The combat log shows the same picture as the battle card (combat-log.js)
window.__PR_HUD_KEY = prKeyHud;
function prClaveEditor(key, puesto, miembro) {
  return prSpriteKey({ key, puesto, baya: miembro?.baya, objeto: miembro?.objeto, equipable: miembro?.equipable })
}

function bm(e) {
  let t = e.estado.marca;
  if (t?.k !== `pokemon`) return null;
  let n = e.ctx.reglas(),
    r = _a(e.ctx.manifest).filter(e => n.esEspecie(e.key)).flatMap(t => {
      let n = e.ctx.manifest.pokemon[t.key];
      return n ? [{
        key: t.key,
        dex: t.dex,
        p: n
      }] : []
    });
  // Story / hardcore: only those you have in your collection (if none is left → Safari only)
  if (e.ctx.historia) {
    let tenidos = new Set((e.ctx.historia.coleccion?.() ?? []).map(e => e.key));
    r = r.filter(e => tenidos.has(e.key))
  }
  let i = e.equipo().miembros[t.hueco]?.key ?? null,
    a = rm(`detalle-coleccion`),
    o = n => a.ver(Tm(e, n ?? i, n !== null && n !== i, t.hueco, i)),
    s = k(`div`, {
      class: `grilla`
    }),
    c = () => {
      let n = e.ui.filtro,
        i = window.__PR_FILTROS.pokemon(e, r.filter(mon => Qp(n, {
          nombre: e.nombre(mon.key),
          key: mon.key,
          dex: mon.dex,
          arquetipo: mon.p.arquetipo,
          tipos: prTiposEditor(mon.key, mon.p.tipos, t.hueco)
        })));
      s.replaceChildren(...i.map(n => Cm(e, n, t.hueco, o)), ...e.ctx.historia ? [wm(e), ...PRquitar(e, t.hueco)] : []), i.length === 0 && r.length > 0 && s.append(k(`p`, {
        class: `nada`
      }, n.busqueda.trim() ? _m().ningunoBusqueda : _m().ningunoPestana)), E(s)
    };
  return c(), o(null), em(e, {
    titulo: i ? _m().cambiandoA(e.nombre(i).toUpperCase(), t.hueco + 1) : _m().eligeQuien(t.hueco + 1),
    regla: _m().regla,
    derecha: [xm(e, c)],
    clase: `panel-coleccion`
  }, e.ctx.historia ? window.__PR_FILTROS.barraPokemon(e) : Sm(e, r), k(`div`, {
    class: `desliza desliza-coleccion con-pestanas`,
    "data-clave": `col:${e.ui.filtro.arquetipo??``}`
  }, s), a.el)
}

function xm(e, t) {
  let n = k(`input`, {
    type: `search`,
    placeholder: _m().buscar,
    maxlength: `20`,
    spellcheck: `false`,
    autocomplete: `off`,
    "aria-label": _m().buscarAria,
    "data-foco": `buscar`
  });
  return n.value = e.ui.filtro.busqueda, n.addEventListener(`input`, () => {
    e.ponerUi({
      filtro: {
        ...e.ui.filtro,
        busqueda: n.value.slice(0, 20)
      }
    }, !1), t()
  }), n.addEventListener(`keydown`, e => {
    PRk().es(e, `volver`) && n.value && (e.stopPropagation(), n.value = ``, n.dispatchEvent(new Event(`input`))), PRk().es(e, `abajo`) && (e.preventDefault(), n.closest(`.panel`)?.querySelector(`.grilla [data-foco]`)?.focus())
  }), k(`label`, {
    class: `buscar`,
    "data-forma": `/ /`
  }, n)
}

function Sm(e, t) {
  let n = e.ui.filtro;
  return k(`div`, {
    class: `pestanas pest-arquetipo`
  }, ...om.map(r => {
    let i = t.filter(e => e.p.arquetipo === r).length;
    return tm(am[r].nombre, i, !n.busqueda.trim() && n.arquetipo === r, () => e.ponerUi({
      filtro: $p(e.ui.filtro, r)
    }))
  }))
}

function Cm(e, t, n, r) {
  let i = e.equipo().miembros.findIndex(e => e.key === t.key),
    a = e.ctx.historia?.miembroDe(t.key),
    o = a?.nivel,
    s = k(`button`, {
      class: `ficha${i>=0?` en-equipo`:``}`,
      type: `button`,
      "data-tipo": prTiposEditor(t.key, t.p.tipos, n)[0],
      "data-forma": `| /12`,
      "data-foco": `pk:${t.key}`,
      "aria-label": `${o===void 0?e.nombre(t.key):w().nivelDe(e.nombre(t.key),o)}${i>=0?_m().enHueco(i+1):``}`
    }, jp(prClaveEditor(t.key, n, a), `frente`, vm, window.__PR_BRILLA?.(a) === !0), k(`span`, {
      class: `nom`
    }, e.nombre(t.key)), o === void 0 ? null : k(`span`, {
      class: `nv`
    }, `${w().nv} `, k(`b`, {}, String(o))));
  s.addEventListener(`click`, () => {
    let n = nf(e.estado, e.equipo(), t.key, e.ctx.reglas());
    n.equipo !== e.equipo() && h(t.key), e.poner(n.estado, n.equipo)
  }), im(s, () => r(t.key), () => r(null));
  let c = i === n ? null : i >= 0 ? _m().enElNumero(i + 1) : null;
  return k(`div`, {
    class: `caja`
  }, s, c ? k(`span`, {
    class: `marca gris`,
    "data-forma": `/ /`
  }, c) : null)
}

function PRquitar(e, t) {
  let n = e.equipo();
  if (!(t < n.miembros.length) || n.miembros.length < 2) return [];
  let r = k(`button`, {
    class: `ficha mas quitar`,
    type: `button`,
    "data-forma": `| /12`,
    "data-foco": `quitar-pokemon`
  }, k(`span`, {
    class: `mas-signo`,
    "aria-hidden": `true`
  }, `−`), k(`b`, {}, _m().quitarPokemon), k(`small`, {}, _m().saleDelEquipo));
  return r.addEventListener(`click`, () => {
    let n = e.equipo();
    e.poner({
      ...e.estado,
      marca: null,
      esperando: null,
      confirmando: null,
      animar: null,
      deshacer: n
    }, {
      ...n,
      miembros: n.miembros.filter((e, n) => n !== t)
    })
  }), [k(`div`, {
    class: `caja`
  }, r)]
}

function wm(e) {
  let t = k(`button`, {
    class: `ficha mas`,
    type: `button`,
    "data-forma": `| /12`,
    "data-foco": `mas-pokemon`
  }, k(`span`, {
    class: `mas-signo`,
    "aria-hidden": `true`
  }, `+`), k(`b`, {}, _m().masPokemon), k(`small`, {}, _m().salenDelSafari));
  return t.addEventListener(`click`, () => e.ctx.historia?.masPokemon()), k(`div`, {
    class: `caja`
  }, t)
}

function Tm(e, t, n, r, i) {
  let a = t ? e.ctx.manifest.pokemon[t] : void 0;
  if (!t || !a) return [k(`p`, {
    class: `gris`
  }, _m().pasaPorUno)];
  let o = e.ctx.historia?.miembroDe(t),
    s = e.ctx.reglas(),
    c = o?.movimientos ?? e.equipo().miembros.find(e => e.key === t)?.movimientos ?? (s.setDe?.(t) ?? s.porDefecto(t)).slice(0, 4),
    l = n ? _m().entraEnHueco(r + 1) + (i ? _m().sale(e.nombre(i).toUpperCase()) : ``) : _m().enElHueco(r + 1);
  return [k(`span`, {
    class: `ti`
  }, l), k(`h3`, {}, e.nombre(t), k(`small`, {}, o?.naturaleza && window.__PR_NATURALEZAS ? `${w().nivelPalabra} ${o.nivel} · ${w().naturaleza} ${window.__PR_NATURALEZAS.nombre(o.naturaleza).toUpperCase()} · ${w().esfuerzo} ${window.__PR_NATURALEZAS.total(o.ev ?? {}) >= window.__PR_NATURALEZAS.TOPE_TOTAL ? w().esfuerzoMax : window.__PR_NATURALEZAS.total(o.ev ?? {})}` : `${o?`${w().nv} ${o.nivel} · `:``}${am[a.arquetipo].nombre}`)), k(`span`, {
    class: `tipos`
  }, ...prTiposEditor(t, a.tipos, r).map(dr), ...prChipHabilidad(o)), o?.naturaleza && window.__PR_NATURALEZAS ? prStatsReales(a.stats, o) : gm(a.stats, ym), k(`div`, {
    class: `mini-movs`
  }, ...c.map(t => {
    let n = e.ctx.manifest.movimientos[t];
    return k(`span`, {
      class: `mini-mov`,
      "data-tipo": n?.tipo
    }, nn(t))
  }))]
}
var Em = {
  carga: b.corto,
  giroMax: 4.5,
  punta: 18,
  empuje: 48,
  molienda: .16,
  seguimiento: .8,
  recuperaGolpe: .14,
  recuperaFallo: .34
};

function Dm(e, t, n) {
  return {
    cuerpo: {
      x: e.x + t.x * n,
      z: e.z + t.z * n
    },
    punta: {
      x: e.x + t.x * (n + Em.punta),
      z: e.z + t.z * (n + Em.punta)
    }
  }
}

function Om(e) {
  return e + Em.punta
}

function km(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = Em.empuje * Em.seguimiento * (1 - (1 - r) * (1 - r));
  return {
    x: e.x + t.x * i,
    z: e.z + t.z * i
  }
}

function Am(e, t, n) {
  return (n.x - e.x) * t.x + (n.z - e.z) * t.z >= 0
}

function jm(e, t, n, r, i, a) {
  let o = Dm(e, t, n),
    s = Dm(e, t, r),
    c = n <= 0 ? o.cuerpo : o.punta,
    l = i.filter(n => Am(e, t, n.pos)),
    u = Et(c, s.punta, l, a);
  if (!u) return null;
  let d = (u.at.x - e.x) * t.x + (u.at.z - e.z) * t.z,
    f = Math.min(r, Math.max(n <= 0 ? 0 : n, d - Em.punta));
  return {
    id: u.id,
    at: u.at,
    cuerpo: Dm(e, t, f).cuerpo,
    recorrido: f
  }
}
var Mm = {
    carga: b.corto,
    giroMax: 6,
    zancada: .12,
    paso: 40,
    extensionInicial: .5,
    empuje: 26,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .26
  },
  Nm = {
    carga: b.instantaneo,
    giroMax: 8,
    zancada: .13,
    paso: 62,
    extensionInicial: .4,
    empuje: 14,
    parada: .04,
    recuperaGolpe: .1,
    recuperaFallo: .24
  },
  Pm = {
    carga: b.corto,
    giroMax: 6,
    zancada: .16,
    paso: 8,
    extensionInicial: .2,
    empuje: 0,
    parada: .08,
    recuperaGolpe: .14,
    recuperaFallo: .28
  },
  Fm = {
    carga: b.corto,
    giroMax: 6,
    zancada: .14,
    paso: 36,
    extensionInicial: .5,
    empuje: 0,
    parada: .12,
    recuperaGolpe: .16,
    recuperaFallo: .3
  },
  Im = {
    carga: b.corto,
    giroMax: 7,
    zancada: .17,
    paso: 76,
    extensionInicial: .4,
    empuje: 22,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .28
  },
  Lm = {
    carga: b.corto,
    giroMax: 7,
    zancada: .11,
    paso: 34,
    extensionInicial: .5,
    empuje: 20,
    parada: .06,
    recuperaGolpe: .12,
    recuperaFallo: .28
  },
  Rm = {
    carga: b.instantaneo,
    giroMax: 8,
    zancada: .12,
    paso: 32,
    extensionInicial: .5,
    empuje: 10,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .26
  },
  zm = {
    carga: b.corto,
    giroMax: 9,
    zancada: .16,
    paso: 80,
    extensionInicial: .35,
    empuje: 16,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .3
  },
  Bm = {
    carga: b.instantaneo,
    giroMax: 8,
    zancada: .1,
    paso: 30,
    extensionInicial: .5,
    empuje: 18,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .26
  },
  Vm = {
    carga: b.corto,
    giroMax: 6,
    zancada: .16,
    paso: 44,
    extensionInicial: .4,
    empuje: 26,
    parada: .07,
    recuperaGolpe: .14,
    recuperaFallo: .3
  },
  Hm = {
    carga: b.largo,
    giroMax: 5,
    zancada: .16,
    paso: 48,
    extensionInicial: .35,
    empuje: 60,
    parada: .09,
    recuperaGolpe: .18,
    recuperaFallo: .4
  },
  Um = {
    carga: b.corto,
    giroMax: 7,
    zancada: .13,
    paso: 56,
    extensionInicial: .4,
    empuje: 24,
    parada: .06,
    recuperaGolpe: .12,
    recuperaFallo: .28
  },
  Wm = {
    carga: b.corto,
    giroMax: 8,
    zancada: .14,
    paso: 60,
    extensionInicial: .4,
    empuje: 18,
    parada: .06,
    recuperaGolpe: .12,
    recuperaFallo: .28
  },
  Gm = {
    factor: 2,
    ventana: 1.5
  },
  Km = {
    carga: b.instantaneo,
    giroMax: 8,
    zancada: .12,
    paso: 40,
    extensionInicial: .45,
    empuje: 16,
    parada: .05,
    recuperaGolpe: .12,
    recuperaFallo: .26
  },
  qm = {
    arrastre: 34,
    // Bind's root: 1 → 4 s (1 s was not noticed)
    raiz: 4
  },
  Jm = {
    tackle: {
      alcance: 18,
      radio: 15
    },
    peck: {
      alcance: 22,
      radio: 10
    },
    "vine-whip": {
      alcance: 120,
      radio: 9
    },
    bind: {
      // Reach +50% (22 → 33): so it is not like Tackle
      alcance: 33,
      radio: 14
    },
    "wing-attack": {
      alcance: 26,
      radio: 18
    },
    "karate-chop": {
      alcance: 20,
      radio: 16
    },
    astonish: {
      alcance: 22,
      radio: 18
    },
    pursuit: {
      alcance: 22,
      radio: 14
    },
    pound: {
      alcance: 18,
      radio: 16
    },
    stomp: {
      alcance: 20,
      radio: 20
    },
    slam: {
      alcance: 30,
      radio: 22
    },
    "horn-attack": {
      alcance: 28,
      radio: 12
    },
    rage: {
      alcance: 20,
      radio: 16
    },
    assurance: {
      alcance: 26,
      radio: 15
    }
  };

function Ym(e, t, n, r, i) {
  let a = Fr(i),
    o = e.paso * a,
    s = r * (e.extensionInicial + (1 - e.extensionInicial) * a);
  return {
    cuerpo: {
      x: t.x + n.x * o,
      z: t.z + n.z * o
    },
    punta: {
      x: t.x + n.x * (o + s),
      z: t.z + n.z * (o + s)
    }
  }
}
var Xm = (e, t) => e.paso + t;

function Zm(e, t, n, r, i, a, o, s) {
  let c = Ym(e, t, n, r, i),
    l = Ym(e, t, n, r, a),
    u = i <= 0 ? t : c.punta,
    d = Et(u, l.punta, o.filter(e => Am(t, n, e.pos)), s);
  if (!d) return null;
  let f = Ht(u, l.punta),
    p = f > 1e-6 ? Ht(u, d.at) / f : 0,
    m = i <= 0 ? a * p : i + (a - i) * p;
  return {
    id: d.id,
    at: d.at,
    cuerpo: Ym(e, t, n, r, m).cuerpo,
    k: m
  }
}

function Qm(e, t, n, r, i, a) {
  if (!Am(t, n, a)) return !1;
  let o = Xm(e, r),
    s = a.x - t.x,
    c = a.z - t.z,
    l = s * n.x + c * n.z,
    u = -s * n.z + c * n.x;
  return Math.hypot(l - Math.max(0, Math.min(o, l)), u) <= i
}

function $m(e, t) {
  return {
    x: t.x * 2 - e.x,
    z: t.z * 2 - e.z
  }
}
var eh = {
    carga: b.instantaneo,
    intervalo: .09,
    alcance: 44,
    arco: Math.PI * .6,
    paso: 6,
    empuje: 8,
    aturdimiento: .16,
    recupera: .16,
    golpes: 3
  },
  th = {
    carga: b.instantaneo,
    intervalo: .2,
    alcance: 42,
    arco: Math.PI * .55,
    paso: 5,
    empuje: 6,
    aturdimiento: .2,
    recupera: .14,
    tabla: [{
      golpes: 2,
      prob: .35
    }, {
      golpes: 3,
      prob: .35
    }, {
      golpes: 4,
      prob: .15
    }, {
      golpes: 5,
      prob: .15
    }]
  },
  nh = {
    flail: {
      carga: b.corto,
      intervalo: .1,
      alcance: 40,
      arco: Math.PI * .5,
      paso: 10,
      empuje: 18,
      aturdimiento: .2,
      recupera: .2,
      golpes: 1
    },
    thief: {
      carga: b.instantaneo,
      intervalo: .09,
      alcance: 44,
      arco: Math.PI * .6,
      paso: 6,
      empuje: 8,
      aturdimiento: .16,
      recupera: .16,
      golpes: 1
    },
    "double-kick": {
      carga: b.instantaneo,
      intervalo: .16,
      alcance: 40,
      arco: Math.PI * .4,
      paso: 10,
      empuje: 14,
      aturdimiento: .18,
      recupera: .18,
      golpes: 2
    },
    "low-kick": {
      carga: b.corto,
      intervalo: .1,
      alcance: 46,
      arco: Math.PI * .85,
      paso: 8,
      empuje: 18,
      aturdimiento: .2,
      recupera: .2,
      golpes: 1
    },
    "metal-claw": {
      carga: b.instantaneo,
      intervalo: .1,
      alcance: 44,
      arco: Math.PI * .55,
      paso: 8,
      empuje: 14,
      aturdimiento: .18,
      recupera: .18,
      golpes: 1
    },
    cut: {
      carga: b.corto,
      intervalo: .1,
      alcance: 34,
      arco: Math.PI * .5,
      paso: 8,
      empuje: 16,
      aturdimiento: .16,
      recupera: .2,
      golpes: 1
    },
    "mega-kick": {
      carga: b.largo,
      intervalo: .1,
      alcance: 70,
      arco: Math.PI * .55,
      paso: 6,
      empuje: 24,
      aturdimiento: .22,
      recupera: .28,
      golpes: 1
    },
    slash: {
      carga: b.corto,
      intervalo: .1,
      alcance: 50,
      arco: Math.PI * .7,
      paso: 12,
      empuje: 18,
      aturdimiento: .2,
      recupera: .22,
      golpes: 1,
      critico: kr.alto
    }
  },
  rh = e => nh[e],
  ih = new Set([`fury-swipes`, `fury-attack`, `double-slap`, `comet-punch`]),
  ah = e => ih.has(e);

function oh(e) {
  return ah(e) ? th : nh[e] ?? eh
}

function sh(e) {
  let t = 0;
  for (let n of th.tabla)
    if (t += n.prob, e < t) return n.golpes;
  return th.tabla[th.tabla.length - 1]?.golpes ?? 2
}

function ch(e, t, n, r, i, a) {
  let o = a.x - e.x,
    s = a.z - e.z,
    c = Math.hypot(o, s);
  return c > n + i ? !1 : c <= i || (o * t.x + s * t.z) / c >= kt.cos(r / 2)
}
var lh = {
    "water-gun": {
      carga: b.instantaneo,
      giroMax: 8,
      empuje: 16,
      aturdimiento: .12
    },
    ember: {
      carga: b.instantaneo,
      giroMax: 8,
      empuje: 10,
      aturdimiento: .12
    },
    "thunder-shock": {
      carga: b.instantaneo,
      giroMax: 8,
      empuje: 8,
      aturdimiento: .14
    },
    bubble: {
      carga: b.corto,
      giroMax: 6,
      empuje: 6,
      aturdimiento: .1,
      // Official: −1 Speed stage, still always (it was "80% of its speed")
      // Stage rebalance: standard low duration (it was 1.5 s)
      frena: {
        etapas: 1,
        segundos: PRdur.baja
      }
    },
    confusion: {
      carga: b.corto,
      giroMax: 7,
      empuje: 12,
      aturdimiento: .14
    },
    swift: {
      carga: b.instantaneo,
      giroMax: 8,
      empuje: 10,
      aturdimiento: .12
    },
    "mud-slap": {
      carga: b.instantaneo,
      giroMax: 8,
      empuje: 8,
      aturdimiento: .12,
      ciega: 1
    },
    smog: {
      carga: b.corto,
      giroMax: 6,
      empuje: 6,
      aturdimiento: .1
    },
    twister: {
      carga: b.corto,
      giroMax: 6,
      empuje: 14,
      aturdimiento: .14,
      contraAire: 2
    },
    "water-pulse": {
      carga: b.corto,
      giroMax: 7,
      empuje: 14,
      aturdimiento: .14
    },
    "fire-spin": {
      carga: b.corto,
      giroMax: 6,
      empuje: 6,
      aturdimiento: .12,
      atrapa: {
        quemaduras: [1, 3],
        cada: 1,
        // 5% of max HP (it was 1/16)
        fraccionPs: .05,
        frena: .75
      }
    },
    whirlpool: {
      carga: b.corto,
      giroMax: 6,
      empuje: 6,
      aturdimiento: .12,
      atrapa: {
        quemaduras: [1, 3],
        cada: 1,
        // 5% of max HP (it was 1/16)
        fraccionPs: .05,
        frena: .75
      }
    },
    octazooka: {
      carga: b.corto,
      giroMax: 7,
      empuje: 18,
      aturdimiento: .16,
      ciega: 1,
      ciegaProb: .5
    },
    sludge: {
      carga: b.corto,
      giroMax: 6,
      empuje: 10,
      aturdimiento: .12
    },
    "ancient-power": {
      carga: b.corto,
      giroMax: 6,
      empuje: 16,
      aturdimiento: .14
    },
    "bone-club": {
      carga: b.corto,
      giroMax: 7,
      empuje: 18,
      aturdimiento: .16
    },
    "shadow-bone": {
      carga: b.corto,
      giroMax: 7,
      empuje: 18,
      aturdimiento: .16
    },
    twineedle: {
      carga: b.instantaneo,
      giroMax: 0,
      empuje: 6,
      aturdimiento: .1
    },
    "pin-missile": {
      carga: b.instantaneo,
      giroMax: 0,
      empuje: 6,
      aturdimiento: .1
    },
    "icicle-spear": {
      carga: b.instantaneo,
      giroMax: 0,
      empuje: 6,
      aturdimiento: .1
    },
    "bullet-seed": {
      carga: b.corto,
      giroMax: 0,
      empuje: 4,
      aturdimiento: .08
    },
    "psycho-cut": {
      carga: b.corto,
      giroMax: 0,
      empuje: 10,
      aturdimiento: .1
    },
    "attack-order": {
      carga: b.corto,
      giroMax: 0,
      empuje: 4,
      aturdimiento: .08
    },
    "spike-cannon": {
      carga: b.instantaneo,
      giroMax: 0,
      empuje: 6,
      aturdimiento: .1
    },
    "bone-rush": {
      carga: b.corto,
      giroMax: 0,
      empuje: 6,
      aturdimiento: .1
    },
    psywave: {
      carga: b.corto,
      giroMax: 7,
      empuje: 10,
      aturdimiento: .14,
      danoFijo: `psicoonda`
    },
    "pay-day": {
      carga: b.corto,
      giroMax: 7,
      empuje: 10,
      aturdimiento: .12
    },
    psystrike: {
      carga: b.corto,
      giroMax: 4,
      empuje: 22,
      aturdimiento: .2,
      defensaContra: `fisica`
    },
    "dragon-rage": {
      carga: b.corto,
      giroMax: 7,
      empuje: 14,
      aturdimiento: .14,
      // every hit ends up at 40 % (catalog scale): 100 takes off 40 HP
      danoFijo: 100
    },
    "vacuum-wave": {
      carga: b.instantaneo,
      giroMax: 9,
      empuje: 12,
      aturdimiento: .12
    },
    "mud-shot": {
      carga: b.corto,
      giroMax: 7,
      empuje: 8,
      aturdimiento: .12,
      // Official: −1 Speed stage (it was "75% of its speed")
      // Stage rebalance: standard medium duration (it was 3 s)
      frena: {
        etapas: 1,
        segundos: PRdur.media
      }
    },
    venoshock: {
      carga: b.corto,
      giroMax: 6,
      empuje: 6,
      aturdimiento: .1
    },
    incinerate: {
      carga: b.corto,
      giroMax: 6,
      empuje: 12,
      aturdimiento: .12
    },
    "mystical-fire": {
      carga: b.corto,
      giroMax: 7,
      empuje: 12,
      aturdimiento: .14
    },
    "smack-down": {
      carga: b.corto,
      giroMax: 7,
      empuje: 16,
      aturdimiento: .14,
      derriba: !0
    }
  },
  uh = {
    carga: b.corto,
    expansion: .2,
    arco: 100 / 180 * Math.PI,
    tomado: .5,
    etapas: -1,
    // Stage rebalance: standard high duration for Growl, Tail Whip, Leer, Screech and Charm (it was 5 s)
    segundos: PRdur.alta
  };

function dh(e, t, n, r) {
  return ch(e, t, n, uh.arco, 0, r)
}
var fh = {
    tackle: Mm,
    peck: Nm,
    "vine-whip": Pm,
    bind: Fm,
    "wing-attack": Im,
    "karate-chop": Lm,
    astonish: Rm,
    pursuit: zm,
    pound: Bm,
    stomp: Vm,
    slam: Hm,
    "horn-attack": Um,
    rage: Km,
    assurance: Wm
  },
  ph = new WeakMap;

function mh(e) {
  let t = e.proyectiles ?? e.fx?.projectiles;
  if (!t) return new Set;
  let n = ph.get(t);
  return n || ph.set(t, n = new Set), n
}

function hh(e, t) {
  let n = kt.cos(t),
    r = kt.sin(t);
  return {
    x: e.x * n - e.z * r,
    z: e.x * r + e.z * n
  }
}

function gh(e, t, n, r) {
  let i = n.x - e.x,
    a = n.z - e.z,
    o = Math.sqrt(i * i + a * a);
  return o <= t ? [{
    dir: o > 1e-6 ? {
      x: i / o,
      z: a / o
    } : r,
    largo: t - o
  }] : null
}

function _h(e, t, n, r) {
  let i = (r.x - e.x) * -t.z + (r.z - e.z) * t.x;
  if (!(Math.abs(i) <= n)) return null;
  let a = i >= 0 ? 1 : -1,
    o = {
      x: -t.z * a,
      z: t.x * a
    };
  return [{
    dir: o,
    largo: n - Math.abs(i)
  }, {
    dir: {
      x: -o.x,
      z: -o.z
    },
    largo: n + Math.abs(i)
  }]
}

function vh(e, t, n, r, i) {
  let a = i.x - e.x,
    o = i.z - e.z,
    s = Math.sqrt(a * a + o * o);
  if (!(s <= n)) return null;
  if (s < 1e-6) return [{
    dir: {
      x: -t.x,
      z: -t.z
    },
    largo: n
  }];
  if ((a * t.x + o * t.z) / s < kt.cos(r / 2) - 1e-9) return null;
  let c = kt.atan2(t.x * o - t.z * a, a * t.x + o * t.z),
    l = c >= 0 ? 1 : -1,
    u = hh(hh(t, l * r / 2), l * Math.PI / 2),
    d = s * kt.sin(r / 2 - Math.abs(c)),
    f = {
      dir: {
        x: a / s,
        z: o / s
      },
      largo: n - s
    },
    p = {
      dir: u,
      largo: Math.max(0, d)
    };
  return p.largo < f.largo ? [p, f] : [f, p]
}

function yh(e, t, n, r) {
  if (!(e > t) || !(n > t)) return 0;
  let i = Math.min(1, (e - t) / (n - t));
  return r * (1 - Math.sqrt(1 - i))
}

function bh(e, t, n, r) {
  return n >= r ? !1 : !e.isAlive || e.hitsTaken > t
}
var xh = {
    call: b.corto,
    fall: .16,
    pour: .95,
    fade: .4,
    alcance: 240,
    knockback: 42
  },
  Sh = new Set([`night-shade`]),
  // Variable power (it depends on the fight): the move sheets show "—" like Flail's
  prPoderVariable = new Set([`gyro-ball`, `electro-ball`, `low-kick`, `grass-knot`, `heavy-slam`, `heat-crash`, `water-spout`, `eruption`, `return`, `frustration`, `pika-papow`, `veevee-volley`]),
  // Moves whose power is one of several options: the editor shows the lowest one
  prPoderMinimo = new Map([[`present`, 40]]),
  Ch = {
    still: .6,
    dryTime: 2.4
  },
  wh = xh.pour + xh.fade + Ch.still + Ch.dryTime;

function Th(e, t, n, r, i, a) {
  let o = r.find(e => Ht(n, e) <= a) ?? n,
    s = Ht(t, o),
    c = s > i ? {
      x: t.x + (o.x - t.x) * i / s,
      z: t.z + (o.z - t.z) * i / s
    } : o;
  return jt(e, c)
}
var Eh = class {
    caster;
    move;
    target;
    radio;
    id = Nr();
    fase = `call`;
    t = 0;
    golpesAlTocar = 0;
    golpeados = new Set;
    cortada = !1;
    ctx;
    hitsAtStart;
    soltado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.target = r, this.radio = n.radio ?? 31, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), mh(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase === `fin` || this.golpeados.has(e) || !Er(this.ctx, this.caster).includes(e)) return null;
      let n = gh(this.target, this.radio + t, e.pos, At(this.caster.pos, this.target));
      if (!n) return null;
      let r = this.fase === `call` ? xh.call - this.t + xh.fall : this.fase === `fall` ? xh.fall - this.t : 0;
      return {
        salidas: n,
        falta: Math.max(0, r)
      }
    }
    update(e) {
      if (!this.caster.isAlive) return this.cortada = !0, this.terminar();
      switch (this.t += e, this.fase) {
        case `call`:
          return bh(this.caster, this.hitsAtStart, this.t - e, xh.call) ? (this.cortada = !0, this.terminar()) : (Pr(this.t, 0, xh.call) >= 1 && (this.entrar(`fall`), this.caster.playOnce(`Shoot`, `Attack`)), !1);
        case `fall`:
          return Pr(this.t, 0, xh.fall) >= 1 && this.tocarElPiso(), !1;
        case `pour`:
          return this.hitNewcomers(), Pr(this.t, 0, xh.pour) >= 1 && (this.entrar(`fin`), zr(this.ctx, this.evento(`fin`)), this.terminar());
        case `fin`:
          return !0
      }
    }
    destroy() {
      mh(this.ctx).delete(this), this.soltar()
    }
    entrar(e) {
      this.fase = e, this.t = 0
    }
    tocarElPiso() {
      this.entrar(`pour`), this.soltar();
      let e = this.golpeados.size;
      this.hitNewcomers(), this.golpesAlTocar = this.golpeados.size - e, zr(this.ctx, this.evento(`golpe`))
    }
    hitNewcomers() {
      for (let e of Er(this.ctx, this.caster)) this.golpeados.has(e) || Ht(this.target, e.pos) > this.radio || Rr(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `picado`,
        knockback: xh.knockback,
        // every hit ends up at 40 % (catalog scale): ×2.5 so the whole level goes down
        ...Sh.has(this.move.id) ? {
          danoFijo: (this.caster.nivel ?? 50) * 2.5
        } : {}
      }, this.target) && this.golpeados.add(e)
    }
    evento(e) {
      return {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      }
    }
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  };

function Oh(e) {
  // What it does and when to use it: section "moveInfo" of the language files
  let t = window.PR_IDIOMA.seccion(`moveInfo`)[e.id] ?? {};
  return {
    ...e,
    que: t.que ?? ``,
    cuando: t.cuando ?? ``
  }
}
var kh = [{
    id: `cerca`,
    get titulo() {
      return z().pestanas.cerca
    },
    categorias: [`cerca`, `alrededor`]
  }, {
    id: `distancia`,
    get titulo() {
      return z().pestanas.distancia
    },
    categorias: [`rayos`, `proyectiles`]
  }, {
    id: `areas`,
    get titulo() {
      return z().pestanas.areas
    },
    categorias: [`apuntadas`]
  }, {
    id: `entrar`,
    get titulo() {
      return z().pestanas.entrar
    },
    categorias: [`embestidas`, `movilidad`]
  }, {
    id: `control`,
    get titulo() {
      return z().pestanas.control
    },
    categorias: [`controles`]
  }, {
    id: `apoyo`,
    get titulo() {
      return z().pestanas.apoyo
    },
    categorias: [`defensa`, `subidas`]
  }, {
    id: `sanacion`,
    get titulo() {
      return z().pestanas.sanacion
    },
    categorias: [`sanacion`],
    aparte: !0
  }, {
    id: `campo`,
    get titulo() {
      return z().pestanas.campo
    },
    categorias: [`campo`],
    aparte: !0
  }, {
    id: `debilitamiento`,
    get titulo() {
      return z().pestanas.debilitamiento
    },
    categorias: [`debilitamiento`],
    aparte: !0
  }, {
    id: `danoVariable`,
    get titulo() {
      return z().pestanas.danoVariable
    },
    categorias: [`danoVariable`],
    aparte: !0
  }, {
    id: `critico`,
    get titulo() {
      return z().pestanas.critico
    },
    categorias: [`critico`],
    aparte: !0
  }, {
    id: `enEquipo`,
    get titulo() {
      return z().pestanas.enEquipo
    },
    categorias: [`enEquipo`],
    aparte: !0
  }, {
    id: `deContacto`,
    get titulo() {
      return z().pestanas.deContacto
    },
    categorias: [`deContacto`],
    aparte: !0
  }],
  Ah = {
    id: `otros`,
    get titulo() {
      return z().pestanas.otros
    },
    categorias: []
  };

// Tabs marked aparte (healing, weather, crits…) gather moves that also stay in their usual tab, so their
// categories are left out of the one-category-per-move split (hi) and read straight from the catalog
function jh(e, t) {
  let aparte = new Set(kh.filter(e => e.aparte).flatMap(e => e.categorias)),
    tiene = new Set(e),
    n = hi(e, {
      ...t,
      categorias: t.categorias.filter(e => !aparte.has(e.id))
    }),
    r = e => (e.aparte ? t.categorias.filter(t => e.categorias.includes(t.id)).flatMap(e => e.movimientos.filter(e => tiene.has(e.id))) : e.categorias.flatMap(e => n.find(t => t.categoria.id === e)?.movimientos ?? [])).map(Oh),
    i = new Set(kh.flatMap(e => e.categorias)),
    a = n.filter(e => !i.has(e.categoria.id)).flatMap(e => e.movimientos).map(Oh),
    o = kh.map(e => ({
      id: e.id,
      titulo: e.titulo,
      movimientos: r(e)
    }));
  return a.length > 0 ? [...o, {
    id: Ah.id,
    titulo: Ah.titulo,
    movimientos: a
  }] : o
}

function Mh(e, t) {
  return e.find(e => e.id === t && e.movimientos.length > 0)?.id ?? e.find(e => e.movimientos.length > 0)?.id ?? e[0]?.id ?? ``
}

function Nh(e, t) {
  for (let n of e.categorias) {
    let e = n.movimientos.find(e => e.id === t);
    if (e) return Oh(e)
  }
  return {
    id: t,
    que: ``,
    cuando: ``
  }
}

function Ph(e) {
  let t = e.trim(),
    n = /[.;:](\s|$)/.exec(t);
  return (n ? t.slice(0, n.index) : t).trim()
}

function Fh(e, t) {
  return [Ph(e), Ph(t)].filter(Boolean).join(` · `)
}

function Ih(e, t = 2) {
  return window.PR_IDIOMA.decimal(Number(e.toFixed(t)))
}

// The team screen requests it dozens of times per click with the same collection: the last one is
// reused as long as the collection, the species and the hidden shinies do not change
var LhUltima = null;

function Lh(e, t) {
  let S = window.__PR_SHINY_OCULTO,
    c = LhUltima;
  if (c && c.e === e && c.t === t && c.s === S && c.n === S?.size) return c.r.slice();
  let r = LhCalcular(e, t);
  return LhUltima = {
    e,
    t,
    s: S,
    n: S?.size,
    r
  }, r.slice()
}

function LhCalcular(e, t) {
  return e.flatMap(e => {
    let n = t.especieDe(e.dex);
    if (!n) return [];
    let r = Vc(e.movimientos);
    return [{
      slot: e.slot,
      dex: e.dex,
      key: n,
      nivel: e.nivel,
      movimientos: r,
      ...e.objeto ? {
        equipable: e.objeto
      } : {},
      ...e.baya ? {
        baya: e.baya
      } : {},
      ...window.__PR_BRILLA?.(e) ? {
        shiny: !0
      } : {},
      // EV and nature (the team editor shows the real stats with them)
      ...e.ev && e.naturaleza ? {
        ev: e.ev,
        naturaleza: e.naturaleza
      } : {}
    }]
  })
}

function Rh(e, t) {
  let n = Ye(t, e.key);
  return n.filter(t => vt(e.dex, e.nivel, t, e.movimientos, n))
}

function zh(e, t) {
  let n = Ye(t, e.key),
    r = new Map;
  for (let t of n) {
    let i = bt(e.dex, t);
    i !== void 0 && i !== 1 / 0 && !vt(e.dex, e.nivel, t, e.movimientos, n) && r.set(t, i)
  }
  return r
}

function Bh(e, t) {
  let n = bt(e.dex, t);
  return n !== void 0 && n !== 1 / 0 && n > e.nivel && e.movimientos.includes(t) ? n : void 0
}

function Vh(e) {
  let t = e.map(Rc);
  return t.every(e => e !== void 0) ? t : null
}
var U = () => Gp().movimientos,
  Hh = (e, t) => lh[t]?.danoFijo === `nivel` || Sh.has(t) || prPoderVariable.has(t) ? 0 : prPoderMinimo.get(t) ?? e.ctx.manifest.movimientos[t]?.poder ?? 0,
  Uh = (e, t) => {
    let n = gi(t);
    return {
      poder: Hh(e, t),
      aviso: n?.aviso ?? 0,
      espera: (n?.cooldown ?? 0) * $t().cooldown,
      cargas: n?.cargas ?? 1
    }
  };

function Wh(e) {
  let t = e.estado.marca,
    n = t?.k === `movimiento` ? df(e, t.hueco) : void 0;
  if (t?.k !== `movimiento` || !n) return null;
  let r = n.key,
    i = n.movimientos[t.mov] ?? null,
    a = e.ctx.historia?.bloqueados(r) ?? new Map,
    o = jh(e.ctx.reglas().legalesDe(r), e.ctx.catalogo),
    s = vf(e, t.hueco),
    c = Mh(o, e.ui.pestanaMov[r] ?? Kh(o, i ?? s[0])),
    l = rm(`comparar`),
    u = t => l.ver(Qh(e, r, i, t));
  u(null);
  let PF = window.__PR_FILTROS,
    dat = t => ({
      ...Uh(e, t),
      tipo: e.ctx.manifest.movimientos[t]?.tipo ?? `normal`,
      clase: e.ctx.manifest.movimientos[t]?.clase ?? ``,
      nombre: nn(t)
    }),
    CD, d = PF.movimientos(e, o, dat),
    f = i ? nn(i) : null;
  return em(e, {
    titulo: f ? U().cambiando(f.toUpperCase(), e.nombre(r).toUpperCase()) : U().hueco(t.mov + 1, e.nombre(r).toUpperCase()),
    regla: e.ctx.historia ? U().regla : U().tocaElQue,
    clase: `panel-movimientos`,
    derecha: [PF.buscador(e, () => {
      let x = PF.movimientos(e, o, dat);
      CD.replaceChildren(...x.map(r => qh(e, r, n.movimientos, t.mov, u, s.includes(r.id))), ...x.length ? [] : [PF.nada()], ...[a.size > 0 ? Xh(e, a) : null, ...e.ui.verBloqueados ? [...a].sort((e, t) => e[1] - t[1]).map(([t, n]) => Zh(e, t, n)) : []].filter(Boolean)), E(CD)
    })]
  }, PF.barraMovimientos(e, o, s), k(`div`, {
    class: `desliza desliza-mov`,
    "data-clave": `mov:${r}:${PF.clave(e)}`
  }, CD = k(`div`, {
    class: `candidatos`
  }, ...d.map(r => qh(e, r, n.movimientos, t.mov, u, s.includes(r.id))), ...d.length ? [] : [PF.nada()], a.size > 0 ? Xh(e, a) : null, ...e.ui.verBloqueados ? [...a].sort((e, t) => e[1] - t[1]).map(([t, n]) => Zh(e, t, n)) : [])), l.el)
}

var Kh = (e, t) => t ? e.find(e => e.movimientos.some(e => e.id === t))?.id ?? `` : ``;

function qh(e, t, n, r, i, a) {
  let o = e.ctx.manifest.movimientos[t.id],
    s = Uh(e, t.id),
    c = n.indexOf(t.id),
    l = k(`button`, {
      class: `cand${c===r?` puesto`:``}`,
      type: `button`,
      "data-tipo": o?.tipo ?? `normal`,
      "data-forma": `/16 /16`,
      "data-foco": `cand:${t.id}`
    }, k(`span`, {
      class: `txt`
    }, Jh(nn(t.id), o?.clase), k(`small`, {}, `${mr(o?.tipo??`normal`)} · ${Fh(t.que,t.cuando)}`)), k(`span`, {
      class: `nums`
    }, Yh(s.poder > 0 ? String(s.poder) : `—`, U().poder), Yh(Ih(s.aviso), U().aviso), Yh(Ih(s.espera, 1), U().espera)));
  l.addEventListener(`click`, () => {
    let n = e.estado.marca,
      r = of(e.estado, e.equipo(), t.id, e.ctx.reglas(), e.abiertos);
    e.poner(r.estado, r.equipo, n?.k === `movimiento` ? `mv:${n.hueco}:${n.mov}` : void 0)
  }), im(l, () => i(t.id), () => i(null));
  let u = c >= 0 ? k(`span`, {
    class: `marca${c===r?``:` gris`}`,
    "data-forma": `/ /`
  }, U().enElHueco(c + 1)) : a ? k(`span`, {
    class: `marca`,
    "data-forma": `/ /`
  }, U().nuevo) : null;
  return k(`div`, {
    class: `caja`
  }, l, u)
}
var Jh = (e, t) => k(`span`, {
    class: `nom`
  }, k(`b`, {}, e), t && um[t] ? k(`span`, {
    class: `clase-mov`,
    "data-clase": t
  }, um[t]) : null),
  Yh = (e, t) => k(`span`, {
    class: `n-dato`
  }, k(`span`, {
    class: `num`
  }, e), k(`span`, {
    class: `etiqueta`
  }, t));

function Xh(e, t) {
  let n = Math.min(...t.values()),
    r = [...t].filter(([, e]) => e === n).map(([t]) => nn(t)),
    i = k(`button`, {
      class: `plegado`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `bloqueados`,
      "aria-expanded": String(e.ui.verBloqueados)
    }, A(`candado`, 1), `${U().seAbrenConMasNivel} · ${t.size}`, k(`span`, {
      class: `der`
    }, U().elProximo(r.join(`, `), n)));
  return i.addEventListener(`click`, () => e.ponerUi({
    verBloqueados: !e.ui.verBloqueados
  })), i
}

function Zh(e, t, n) {
  let r = e.ctx.manifest.movimientos[t],
    tienda = prATienda(e);
  let b = k(tienda ? `button` : `div`, {
    class: `cand bloqueado`,
    ...tienda ? {
      type: `button`,
      "data-foco": `bloq:${t}`
    } : {},
    "data-tipo": r?.tipo ?? `normal`,
    "data-forma": `/16 /16`
  }, k(`span`, {
    class: `txt`
  }, Jh(nn(t), r?.clase), k(`small`, {}, mr(r?.tipo ?? `normal`))), k(`span`, {
    class: `marca gris`,
    "data-forma": `/ /`
  }, U().desde(n)));
  return tienda && b.addEventListener(`click`, () => tienda({
    id: TS
  })), b
}

// Locked move / ability: to the shop with the Rare Candy / Ability Patch selected (your own team only)
function prATienda(e) {
  return e.ctx.historia && !window.__PR_ENTRENO?.editandoRival?.() ? t => {
    // BACK in the shop reopens the editor on the same screen, on the same move / ability
    let ruta = Object.keys(yC).find(k => yC[k] === location.hash) ?? `hub`;
    t.volver = {
      ruta,
      entrada: {
        origen: e.entrada.origen,
        ...e.estado.marca ? {
          marca: e.estado.marca
        } : {},
        alVolver: () => window.__PR_IR?.(ruta)
      }
    }, e.salir(() => {
      window.__PR_TIENDA_VER = t, window.__PR_IR?.(`market`)
    })
  } : null
}
window.__PR_A_TIENDA = prATienda;

function Qh(e, t, n, r) {
  let i = r ?? n;
  if (!i) return [k(`p`, {
    class: `gris`
  }, U().pasaPorUno)];
  let a = n ? Uh(e, n) : null,
    o = r && r !== n ? Uh(e, r) : null,
    s = Nh(e.ctx.catalogo, i),
    c = n ? e.ctx.historia?.miembroDe(t) : void 0,
    l = n && c ? Bh(c, n) : void 0;
  return [l === void 0 ? null : k(`p`, {
    class: `cmp-txt cmp-ojo`
  }, U().vuelveEn(l)), k(`div`, {
    class: `cmp-tabla`
  }, n && a ? $h(e, U().sale, `sale`, n, a, null) : null, o && r ? $h(e, U().entra, `entra`, r, o, a) : null), prTextoDetalle(s.que, s.cuando ? U().cuando(s.cuando) : null, !!o), n && !r ? KhQuitar(e) : null]
}

function KhQuitar(e) {
  let marca = e.estado.marca;
  if (marca?.k !== `movimiento`) return null;
  let eq = e.equipo(), m = eq.miembros[marca.hueco];
  if (!m || m.movimientos.length < 2 || marca.mov >= m.movimientos.length) return null;
  // REMOVE with the gamepad: data-foco (the editor's arrows only go through those)
  let qm;
  return qm = D(U().quitar, () => {
    let eq2 = e.equipo(), m2 = eq2.miembros[marca.hueco];
    if (!m2 || m2.movimientos.length < 2) return;
    e.poner({
      ...e.estado,
      marca: null,
      confirmando: null,
      deshacer: eq2,
      animar: { que: `movimiento`, hueco: marca.mov, sale: m2.movimientos[marca.mov] ?? null }
    }, Ga(eq2, m2.key, marca.mov, null, e.ctx.reglas()), mf(marca))
  }, {
    rol: `peligro`,
    chico: !0,
    tecla: `borrar`,
    clase: `quitar-objeto`
  }), qm.dataset.foco = `quitar-movimiento`, qm
}

function $h(e, t, n, r, i, a) {
  let o = (e, t, n) => {
    let r = a?.[e],
      o = r === void 0 || i[e] === r ? `` : i[e] > r === t ? ` mejor` : ` peor`;
    return k(`span`, {
      class: `v num${o}`
    }, n)
  };
  let m = e.ctx.manifest.movimientos[r];
  // The name on its own line with its class and type on the right; its numbers below, in columns shared by the one
  // that goes out and the one that comes in
  return [k(`div`, {
    class: `cmp-fila`
  }, k(`span`, {
    class: `quien ${n}`
  }, t), k(`b`, {}, nn(r)), k(`small`, {}, m?.clase && um[m.clase] ? k(`span`, {
    class: `clase-mov`,
    "data-clase": m.clase
  }, um[m.clase]) : null, m?.clase && um[m.clase] && m?.tipo ? ` · ` : null, m?.tipo ? k(`span`, {
    class: `tipo-mov`,
    "data-tipo": m.tipo
  }, mr(m.tipo)) : null)), ...[U().poder, U().aviso, U().espera, U().cargas].map(e => k(`span`, {
    class: `etiqueta`
  }, e)), o(`poder`, !0, i.poder > 0 ? String(i.poder) : `—`), o(`aviso`, !1, Ih(i.aviso)), o(`espera`, !1, Ih(i.espera, 1)), o(`cargas`, !0, String(i.cargas))]
}
var W = window.PR_IDIOMA.dicc("market"),
  ig = window.PR_IDIOMA.dicc(`itemEffects`),
  // Percent of a factor (0.15 → 15) and stat stages with their percent, for the item effects
  pcg = e => Math.round(e * 100),
  etg = e => ig().etapas(e, e * 50),
  ag = 24,
  og = `/items/`;

function sg(e, t) {
  let n = ag * Math.max(1, Math.floor(t * 9 / ag)),
    r = k(`img`, {
      src: cn(`${og}${e}.png`),
      alt: ``,
      width: String(n),
      height: String(n),
      draggable: `false`
    });
  return k(`span`, {
    class: `px icono-objeto sprite-objeto`
  }, r)
}

function cg(e, t = 3) {
  return sg(e.id, t)
}

function lg(e = 3) {
  return sg(`boleto`, e)
}

function ug(e = 3) {
  return sg(`caramelo`, e)
}

function dg(e = 3) {
  return sg(`polvo`, e)
}

function fg(e, t = 3) {
  let n = e ? Yt(e) : void 0;
  return n ? cg(n, t) : null
}

function pg(e) {
  let t = e.efecto,
    n = ig();
  switch (t.k) {
    case `zidra`:
      return n.zidra(pcg(Dr.zidra.cura));
    case `ziuela`:
      return n.ziuela;
    case `lichi`:
      return n.lichi(etg(Dr.lichi.etapas), Dr.lichi.segundos);
    case `aranja`:
      return n.aranja(Dr.aranja.ps);
    case `gonlan`:
      return n.gonlan(etg(Dr.gonlan.etapas), Dr.gonlan.segundos);
    case `aslac`:
      return n.aslac(etg(Dr.aslac.etapas), Dr.aslac.segundos);
    case `resiste`:
      return t.tipo === `normal` ? n.resisteNormal : n.resiste(mr(t.tipo));
    case `mineral`:
      return n.mineral(pcg(Dr.mineral - 1));
    case `cintaFuerte`:
      return n.cintaFuerte(pcg(Dr.cinta - 1));
    case `gafas`:
      return n.gafas(pcg(Dr.cinta - 1));
    case `restos`:
      return n.restos(Dr.restos.espera, Dr.restos.porSegundo * 100);
    case `casco`:
      return n.casco(pcg(Dr.casco));
    case `tipo`:
      return n.tipo(mr(t.tipo), pcg(Dr.tipo - 1));
    case `banda`:
      return n.banda;
    case `experto`:
      return n.experto(pcg(Dr.experto - 1));
    case `vidasfera`:
      return n.vidasfera(pcg(Dr.vidasfera.factor - 1), pcg(Dr.vidasfera.costo));
    case `jaboca`:
      return n.jaboca(pcg(Dr.jaboca));
    case `rowap`:
      return n.rowap(pcg(Dr.jaboca));
    case `rocaRey`:
      return n.rocaRey(pcg(Dr.rocaRey));
    case `periscopio`:
      return n.periscopio(pcg(Dr.periscopio));
    case `lupa`:
      return n.lupa(pcg(.15));
    case `cascabel`:
      return n.cascabel(pcg(Dr.cascabel));
    case `botas`:
      return n.botas;
    case `seguro`:
      return n.seguro(etg(Dr.seguro.etapas), Dr.seguro.segundos);
    case `seguroFallo`:
      return n.seguroFallo(etg(Dr.seguroFallo.etapas), Dr.seguroFallo.segundos);
    case `panuelo`:
      return n.panuelo(pcg(Dr.eleccion - 1));
    case `cintaEleccion`:
      return n.cintaEleccion(pcg(Dr.eleccion - 1));
    case `gafasEleccion`:
      return n.gafasEleccion(pcg(Dr.eleccion - 1));
    case `hueso`:
      return n.hueso;
    case `bolaLuminosa`:
      return n.bolaLuminosa;
    case `puerro`:
      return n.puerro;
    case `punoSuerte`:
      return n.punoSuerte;
    case `polvoVeloz`:
      return n.polvoVeloz;
    case `polvoMetal`:
      return n.polvoMetal;
    case `dinamax`:
      return n.dinamax;
    case `teraNatural`:
      return n.teraNatural;
    case `teraAstral`:
      return n.teraAstral;
    case `piedra`:
      return n.piedra;
    case `cable`:
      return n.cable;
    case `pocion`:
      return t.cura === 100 ? n.pocionTodo : n.pocion(t.cura);
    case `mega`: {
      let h = window.__PR_PASIVAS?.habilidadDeMega?.(t.mega);
      return h?.nombre && h?.que ? n.megaHabilidad(window.PR_IDIOMA.nombre(t.mega), h.nombre, h.que) : n.mega(window.PR_IDIOMA.nombre(t.mega))
    }
    case `zTipo`:
      return n.zTipo(mr(t.tipo), window.PR_IDIOMA.seccion(`zMoves`).nombres.tipos[t.tipo]);
    case `zExclusivo`:
      // A regional form says its region ("forms": Alolan Raichu)
      return n.zExclusivo(window.PR_IDIOMA.t(`forms.${t.especie}`) ?? window.PR_IDIOMA.nombre(t.especie), window.PR_IDIOMA.nombre(t.move), window.PR_IDIOMA.seccion(`zMoves`).nombres.exclusivos[e.id]);
    case `hierbaMental`:
      return n.hierbaMental;
    case `hierbaBlanca`:
      return n.hierbaBlanca;
    case `hierbaPoder`:
      return n.hierbaPoder;
    case `hierbaEspejo`:
      return n.hierbaEspejo;
    case `semillaElectro`:
      return n.semillaElectro(etg(Dr.semilla.etapas), Dr.semilla.segundos);
    case `semillaHierba`:
      return n.semillaHierba(etg(Dr.semilla.etapas), Dr.semilla.segundos);
    case `semillaNiebla`:
      return n.semillaNiebla(etg(Dr.semilla.etapas), Dr.semilla.segundos);
    case `semillaPsique`:
      return n.semillaPsique(etg(Dr.semilla.etapas), Dr.semilla.segundos);
    case `gema`:
      return pcg(Dr.gema - 1) === pcg(Dr.gemaMedida - 1) ? n.gema(mr(t.tipo), pcg(Dr.gema - 1)) : n.gemaDistinta(mr(t.tipo), pcg(Dr.gema - 1), pcg(Dr.gemaMedida - 1));
  }
}
var mg = e => ({
    clase: e,
    get titulo() {
      return W().secciones[e].titulo
    },
    get nota() {
      return W().secciones[e].nota
    }
  }),
  hg = [mg(`baya`), mg(`consumible`), mg(`cristal`), mg(`equipable`), mg(`evolucion`), mg(`pocion`), mg(`mega`)],
  G = () => Gp().objetos,
  gg = (e, t) => t === `equipable` ? e.equipable : e.baya;

function _g(e) {
  let t = e.estado.marca,
    n = e.ctx.historia,
    r = t?.k === `objeto` ? e.delHueco(t.hueco) : void 0;
  if (t?.k !== `objeto` || !n || !r) return null;
  let {
    cual: i,
    hueco: a
  } = t, c = gg(r, i), l = rm(`detalle-objeto`), u = t => l.ver(yg(e, a, i, t ?? c ?? null, t !== null && t !== c, c));
  u(null);
  // What the other slot holds leaves out what cannot go next to it (prCabeJunto)
  let otroHueco = i === `equipable` ? `baya` : `equipable`,
    enOtro = gg(r, otroHueco),
    // Only Pokémon of this team: what they hold, in either slot
    enEquipo = new Set(e.equipo().miembros.map((x, k) => e.delHueco(k)?.slot).filter(x => x != null)),
    teamItems = n.coleccion().flatMap(e => e.slot !== r.slot && enEquipo.has(e.slot) ? [i, otroHueco].map(h => ({
      t: e,
      id: gg(e, h),
      h
    })) : []).filter(x => x.id !== void 0),
    // The two Tera items count as one for the team: with a teammate holding one, the other one is not free either
    bag = n.inventario().filter(x => !teamItems.some(y => prClashInTeam(x.objeto, y.id))),
    // After the slot's filter, only what does something for this Pokémon, in the order of prRangoObj (MissingNo.: its
    // own item, then the slot's usual ones, then the rest)
    cabeEnHueco = o => prCabeEnHueco(o, i, r) && prCabeJunto(o, enOtro),
    cabeEnPestana = o => cabeEnHueco(o) && prSirveA(o, r, a, e.ctx.manifest),
    rango = o => {
      let n = prRangoObj(o, r);
      return n > 0 && !prCabeEnHueco(o, i) ? n + 10 : n
    },
    primeroPropios = l => l.sort((x, y) => rango(Yt(x.objeto ?? x.id)) - rango(Yt(y.objeto ?? y.id))),
    d = e => bag.filter(t => prCabeEnHueco(Yt(t.objeto), e, r)).reduce((e, t) => e + t.cantidad, 0),
    PF = window.__PR_FILTROS,
    listaObj, pintarLista = () => {
      let ok = id => {
          let o = Yt(id);
          return !PF?.coincideObj || !!(o && PF.coincideObj(e)(an(o), pg(o)))
        },
        o = primeroPropios(bag.filter(e => cabeEnPestana(Yt(e.objeto)) && e.cantidad > 0 && ok(e.objeto))),
        // What fits the slot but does nothing for this Pokémon goes to a last list
        oSin = primeroPropios(bag.filter(e => cabeEnHueco(Yt(e.objeto)) && !cabeEnPestana(Yt(e.objeto)) && e.cantidad > 0 && ok(e.objeto))),
        // Taking it from a teammate: each item once, and not the ones already in the inventory (those of other teams
        // already count there)
        yaVisto = new Set(o.map(x => x.objeto)),
        // What fits this slot also comes from the other slot of a teammate (a Z crystal, a policy, or MissingNo.'s items).
        // The free Tera item is listed as held by the teammate that has the other one
        enOtrosDeEquipo = teamItems.flatMap(x => [x, ...n.inventario().filter(y => y.cantidad > 0 && prClashInTeam(y.objeto, x.id)).map(y => ({
          ...x,
          id: y.objeto
        }))]).filter(({
          id
        }) => cabeEnHueco(Yt(id)) && ok(id)),
        s = enOtrosDeEquipo.filter(({
          id
        }) => cabeEnPestana(Yt(id)) && !yaVisto.has(id) && (yaVisto.add(id), !0));
      oSin.forEach(x => yaVisto.add(x.objeto));
      let sSin = enOtrosDeEquipo.filter(({
        id
      }) => !yaVisto.has(id) && (yaVisto.add(id), !0));
      // Teammates' less useful items go after their useful ones
      primeroPropios(s), s.push(...primeroPropios(sSin));
      let
        q = PF?.queryObj?.(e) || ``,
        hijos = [];
      if (q && !o.length && !s.length && !oSin.length) hijos = [PF.nadaObj()];
      else {
        if (!q || o.length) {
          hijos.push(k(`span`, {
            class: `sub-lista`
          }, G().enInventario));
          o.length > 0 ? hijos.push(...o.map(t => vg(e, t.objeto, `inv:${t.objeto}`, k(`span`, {
            class: `cant num`
          }, `×${t.cantidad}`), () => e.ponerObjeto(a, i, t.objeto), u))) : hijos.push(k(`p`, {
            class: `gris`
          }, G().noTenes(i === `equipable` ? G().pluralEquipables : G().pluralBayas)))
        }
        s.length > 0 && hijos.push(k(`span`, {
          class: `sub-lista`
        }, G().enOtros), ...s.map(({
          t,
          id: n,
          h
        }) => vg(e, n, `de:${t.slot}:${h}:${n}`, k(`span`, {
          class: `quien`
        }, G().lleva(e.nombre(t.key).toUpperCase())), () => e.ponerObjeto(a, i, n, t.slot, h), u)));
        oSin.length > 0 && hijos.push(k(`span`, {
          class: `sub-lista`
        }, G().otros), ...oSin.map(t => vg(e, t.objeto, `inv:${t.objeto}`, k(`span`, {
          class: `cant num`
        }, `×${t.cantidad}`), () => e.ponerObjeto(a, i, t.objeto), u)))
      }
      listaObj.replaceChildren(...hijos), E(listaObj)
    },
    panel = em(e, {
      titulo: G().titulo(z().clase[i] ?? ``, e.nombre(r.key).toUpperCase()),
      regla: G().regla,
      clase: `panel-objetos`,
      derecha: PF?.buscadorObjeto ? [PF.buscadorObjeto(e, pintarLista)] : []
    }, k(`div`, {
      class: `pestanas pest-obj`
    }, ...[`equipable`, `baya`].map(t => tm(t === `equipable` ? G().equipables : G().bayas, d(t), t === i, () => e.poner({
      ...e.estado,
      marca: {
        k: `objeto`,
        hueco: a,
        cual: t
      }
    })))), k(`div`, {
      class: `desliza desliza-obj`,
      "data-clave": `obj:${a}:${i}`
    }, listaObj = k(`div`, {
      class: `lista-obj`
    })), l.el);
  return pintarLista(), panel
}

function vg(e, t, n, r, i, a) {
  let o = Yt(t),
    s = k(`button`, {
      class: `obj-fila`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": n
    }, fg(t, 2), k(`b`, {}, o ? an(o) : ``), k(`small`, {}, o ? pg(o) : ``), r);
  return s.disabled = e.ui.enviando.length > 0, s.addEventListener(`click`, i), im(s, () => a(t), () => a(null)), s
}

function yg(e, t, n, r, i, a) {
  let o = r ? Yt(r) : void 0,
    s = a === void 0 ? null : D(G().quitar, () => e.ponerObjeto(t, n, null), {
      rol: `peligro`,
      chico: !0,
      tecla: `borrar`,
      clase: `quitar-objeto`
    });
  // REMOVE with the gamepad (the editor's arrows only go through data-foco)
  s && (s.dataset.foco = `quitar-objeto`);
  let pie = prUnico(o) === `seguro` ? G().noSeGasta : prUnico(o) === `cristal` ? G().cristalGasta : o?.clase === `equipable` ? G().noSeGasta : G().bayaGasta;
  // Same rows as the moves' SALE / ENTRA: the one it holds like the one going out and, below it, the one being looked at like the one coming in
  let fila = (x, q, c) => k(`div`, {
      class: `cmp-fila fila-objeto`
    }, k(`span`, {
      class: `quien ${c}`
    }, q), k(`b`, {}, an(x)), fg(x.id, 2)),
    lleva = i && a ? Yt(a) : void 0;
  return o ? [k(`div`, {
    class: `filas-objeto`
  }, lleva ? fila(lleva, G().loLleva, `sale`) : null, fila(o, i ? G().mirando : G().loLleva, i ? `entra` : `sale`)), prTextoDetalle(pg(o), pie, i), i ? null : s] : [k(`p`, {
    class: `gris`
  }, n === `equipable` ? G().noLleva : G().noLlevaBaya)]
}


function xg(e, t, n) {
  if (n <= 0) return {
    motivo: be().subida.sinCaramelos
  };
  let r = e.find(e => e.nivel < t);
  return r ? {
    slot: r.slot
  } : {
    motivo: be().subida.todosAlTope(t)
  }
}

function Sg(e, t, n) {
  let o = qt(e).filter(e => n(e.a)),
    r = o.filter(e => e.nivel !== void 0 && e.nivel <= t).map(e => ({
      tipo: `ya`,
      a: e.a
    })),
    i = o.filter(e => e.nivel === void 0 || e.nivel > t).map(Cg),
    a = r.concat(i);
  return a.length ? a : [{
    tipo: `ninguno`
  }]
}

function Cg(e) {
  return e.nivel === void 0 ? {
    tipo: `objeto`,
    a: e.a,
    como: e.piedra ? xe(e) : be().lecturas.cableLink,
    objeto: Wt(e)?.id ?? 0
  } : {
    tipo: `nivel`,
    a: e.a,
    nivel: e.nivel
  }
}
var wg = 4;

function Tg(e, t, n, r, i = wg) {
  let a = new Set;
  for (let e = 0; e < 4; e++) gt(e) > t && a.add(gt(e));
  let o = qt(e).filter(e => e.nivel !== void 0 && e.nivel > t && r(e.a));
  for (let e of o) a.add(e.nivel ?? 0);
  for (let e of n.values()) e > t && a.add(e);
  return [...a].sort((e, t) => e - t).slice(0, i).map(e => ({
    nivel: e,
    hueco: [0, 1, 2, 3].find(t => gt(t) === e) ?? null,
    evoluciona: o.find(t => t.nivel === e)?.a ?? null,
    aprende: [...n].filter(([, t]) => t === e).map(([e]) => e)
  }))
}
var Eg = () => Gp().subir;

function Dg(e) {
  let t = e.estado.marca,
    n = e.ctx.historia,
    r = t?.k === `subir` ? e.delHueco(t.hueco) : void 0;
  if (t?.k !== `subir` || !n || !r) return null;
  let i = n.tope(),
    a = n.caramelos(),
    o = Ld(r.nivel, i, a),
    s = o?.hasta ?? r.nivel,
    c = Tg(r.dex, r.nivel, n.bloqueados(r.key), e => n.especieDe(e) !== void 0),
    l = e.estado.confirmando?.k === `subir` && e.estado.confirmando.hueco === t.hueco,
    u = o ? Eg().tituloHasta(e.nombre(r.key).toUpperCase(), r.nivel, o.hasta) : Eg().titulo(e.nombre(r.key).toUpperCase(), r.nivel),
    d = l ? Eg().reglaConfirmar : Eg().reglaNormal,
    f = rm(`detalle-subir`),
    p = o ? D([Eg().soloUno, _(`caramelos`, 1)], () => e.subirUno(t.hueco), {
      chico: !0,
      clase: `solo-uno`
    }) : null;
  return p && (p.dataset.foco = `solo-uno`), p && (p.disabled = e.ui.enviando.includes(t.hueco)), f.ver([k(`span`, {
    class: `ti`
  }, Eg().conTusCaramelos(a)), k(`h3`, {}, `${w().nv} ${r.nivel} → ${s}`, k(`small`, {}, Eg().nivelPorCaramelo)), k(`p`, {}, Eg().masVida), k(`p`, {
    class: `gris`
  }, Eg().tope(i)), p]), em(e, {
    titulo: u,
    regla: d,
    clase: `panel-subir`
  }, k(`div`, {
    class: `desliza desliza-hitos`,
    "data-clave": `subir:${t.hueco}`
  }, k(`div`, {
    class: `lista-hitos`
  }, k(`span`, {
    class: `sub-lista`
  }, Eg().alSubir), ...c.length > 0 ? c.map(t => Og(e, t, r.nivel, s, i)) : [k(`p`, {
    class: `gris`
  }, Eg().todosAbiertos)])), f.el)
}

function Og(e, t, n, r, i) {
  let a = [];
  t.hueco !== null && a.push(Eg().seAbreMovimiento(dm(t.hueco))), t.evoluciona !== null && a.push(Eg().puedeEvolucionar(e.nombre(e.ctx.historia?.especieDe(t.evoluciona) ?? ``)));
  let o = t.aprende.map(t => nn(t));
  o.length > 0 && a.push(Eg().aprende(o.join(`, `)));
  let s = t.nivel <= r,
    c = s ? k(`span`, {
      class: `falta llega`
    }, Eg().conEstaSubida) : t.nivel > i ? k(`span`, {
      class: `falta`
    }, Eg().conOtraMedalla) : k(`span`, {
      class: `falta`
    }, Eg().faltan, _(`caramelos`, t.nivel - r));
  return k(`div`, {
    class: `hito${s?` llega`:t.nivel-n>8?` lejos`:``}`,
    "data-forma": `/ /`
  }, k(`span`, {
    class: `nv`
  }, w().nv, k(`b`, {}, String(t.nivel))), k(`span`, {
    class: `que`
  }, a.join(` · `)), c)
}
async function kg(e, t, n) {
  e.esperar(t, !0), e.guardado(`envio`);
  let r = await e.historia.pedir(n);
  return e.guardado(r ? `error` : `ok`), e.esperar(t, !1), r && e.avisar(`error`, r), r === null
}
async function Ag(e, t, n) {
  let r = e.delHueco(t);
  if (!r || n <= 0 || !await kg(e, t, {
      t: `historiaSubir`,
      slot: r.slot,
      niveles: n,
      evolucionar: !1
    })) return;
  let i = e.historia.coleccion().find(e => e.slot === r.slot);
  if (!i) return;
  let a = at(i.nivel) - at(r.nivel) > 0 ? ` ${z().pedidos.seAbrioMovimiento(dm(at(i.nivel)-1))}` : ``;
  e.avisar(`exito`, z().pedidos.llego(e.nombre(i.key), i.nivel, a));
  let o = e.historia.ataquesAlSubir(r, i);
  o && e.mostrarCartel(t, o)
}
async function jg(e, t, n, d) {
  let r = e.delHueco(t);
  if (!r) return;
  let i = new Set(e.historia.coleccion().map(e => e.dex));
  if (!await kg(e, t, n ? {
      t: `usarPiedra`,
      slot: r.slot,
      objeto: n
    } : {
      t: `historiaSubir`,
      slot: r.slot,
      niveles: 0,
      evolucionar: !0,
      ...d ? {
        destino: d
      } : {}
    })) return;
  let a = e.historia.coleccion().find(e => e.slot === r.slot);
  if (!a || a.dex === r.dex) return;
  let o = Mg(e, a);
  e.mostrarEvolucion({
    antes: r.key,
    despues: a.key,
    nuevaEnDex: !i.has(a.dex),
    shiny: window.__PR_BRILLA?.(a) === !0,
    aprendio: a.movimientos.filter(e => !r.movimientos.includes(e)),
    olvido: r.movimientos.filter(e => !a.movimientos.includes(e)),
    ...o ? {
      siguiente: o
    } : {}
  }, e.historia.ataquesAlEvolucionar(r, a) ?? void 0, o ? () => void jg(e, t) : void 0)
}

function Mg(e, t) {
  let n = Sg(t.dex, t.nivel, t => e.historia.especieDe(t) !== void 0 && !e.historia.coleccion().some(e => e.dex === t))[0];
  return n?.tipo === `ya` ? e.historia.especieDe(n.a) : void 0
}
var Ng = (e, t, n) => e === `equipable` ? {
  t: `equipar`,
  slot: t,
  ...n ? {
    objeto: n
  } : {}
} : {
  t: `baya`,
  slot: t,
  ...n ? {
    baya: n
  } : {}
};
// h: the slot it is taken from on the teammate i (a Z crystal or a policy can come from the other one)
async function Pg(e, t, n, r, i, h = n) {
  let a = e.delHueco(t);
  if (a && (i === void 0 || await kg(e, t, Ng(h, i, null))) && !await kg(e, t, Ng(n, a.slot, r)) && i !== void 0 && r) {
    let t = Yt(r);
    e.avisar(`error`, z().pedidos.noSePuso(t ? an(t) : z().pedidos.elObjeto))
  }
}

function Fg(e, t, n) {
  let r = Object.keys(n),
    i = n,
    a = new Set(e.flatMap(e => e.movimientos).map(e => t[e]).filter(e => !!e && e.poder > 0).map(e => e.tipo));
  return {
    fuerte: r.filter(e => [...a].some(t => Dt(i, t, [e]) >= 2)),
    debil: r.map(t => ({
      tipo: t,
      n: e.filter(e => Dt(i, t, e.tipos) >= 2).length
    })).filter(e => e.n >= 2).sort((e, t) => t.n - e.n || r.indexOf(e.tipo) - r.indexOf(t.tipo))
  }
}

function Ig(e, t) {
  // UNDO: a secondary button next to the main one (it was floating text)
  let n = D(z().pie.deshacer, t.alDeshacer, {
    tecla: `editor.deshacer`,
    clase: `deshacer`
  });
  n.dataset.foco = `deshacer`, n.disabled = e.estado.deshacer === null;
  let r = D(t.primario.texto, t.alPrimario, {
    rol: `primario`,
    tecla: t.primario.listo ? `principal` : void 0,
    clase: t.primario.listo ? `` : `apagado`
  });
  r.dataset.foco = `primario`, t.primario.listo || r.setAttribute(`aria-disabled`, `true`);
  let i = t.confirmandoSalida ? vi({
    tipo: `error`,
    texto: z().pie.descartar(t.primario.texto.toLowerCase(), PRk().rotuloTexto(`volver`))
  }) : t.aviso ? vi(t.aviso) : Rg(e);
  return k(`footer`, {
    class: `pie-equipo`
  }, i, k(`div`, {
    class: `der`
  }, n, k(`span`, {
    class: t.primario.listo ? `brillo` : ``
  }, r)))
}
var Lg = e => k(`span`, {
  class: `chip-tipo corto`,
  "data-tipo": e
}, cm[e] ?? e.slice(0, 3).toUpperCase());

function Rg(e) {
  let {
    manifest: t
  } = e.ctx, n = e.equipo().miembros.map((m, i) => ({
    tipos: prTiposEditor(m.key, t.pokemon[m.key]?.tipos, i),
    movimientos: m.movimientos
  }));
  if (n.length === 0) return k(`span`);
  let r = Fg(n, t.movimientos, t.efectividad);
  return k(`div`, {
    class: `cobertura`
  }, k(`div`, {
    class: `cob-fila`
  }, k(`span`, {
    class: `etiqueta`
  }, z().pie.leLePegas), ...r.fuerte.length > 0 ? r.fuerte.map(Lg) : [k(`span`, {
    class: `gris`
  }, `—`)]), k(`div`, {
    class: `cob-fila`
  }, k(`span`, {
    class: `etiqueta`
  }, z().pie.flojoContra), ...r.debil.length > 0 ? r.debil.slice(0, 6).flatMap(e => [Lg(e.tipo), k(`span`, {
    class: `cuantos`
  }, z().pie.deMax(e.n, F.maxMiembros))]) : [k(`span`, {
    class: `gris`
  }, `—`)]))
}
var zg = (e, t) => (e.nombre ?? `${I.prefijo} ${t+1}`).toUpperCase(),
  Bg = {
    w: 38,
    h: 34,
    piso: 2,
    escala: 1
  },
  Vg = [`XXXXX`, `.XXX.`, `..X..`],
  Hg = [`....X....`, `...X.X...`, `...X.X...`, `XXX...XXX`, `.X.....X.`, `..X...X..`, `..X...X..`, `.X..X..X.`, `.XXX.XXX.`];

function Ug(e, t) {
  let n = ya(e.favoritos, e.equipos.length);
  return n.includes(t) ? `marcado` : n.length === 0 && ba(e.favoritos, e.equipos.length).includes(t) ? `defecto` : `no`
}
var Wg = e => e === `marcado` ? A(`estrella`, 1) : tr(Hg, {
  X: `currentColor`
}, 1);

function Gg(e, t) {
  let n = e.ctx.lista(),
    r = Ug(n, n.activo),
    i = n.equipos[n.activo],
    a = k(`button`, {
      class: `selector${e.estado.selector===`cerrado`?``:` abierto`}`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `selector`,
      "aria-expanded": String(e.estado.selector !== `cerrado`),
      "aria-label": z().selector.cambiarDeEquipo
    }, k(`span`, {
      class: `estrella ${r}`
    }, Wg(r)), k(`span`, {
      class: `nom-eq`
    }, i ? zg(i, n.activo) : z().selector.nuevo), tr(Vg, {
      X: `currentColor`
    }, 1), T(`editor.equipos`));
  return a.addEventListener(`click`, t), a
}

function Kg(e, t) {
  let n = e.ctx.lista(),
    r = k(`button`, {
      class: `nuevo-eq`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `nuevo-eq`,
      "aria-label": z().selector.crearNuevo
    }, z().selector.nuevoEquipoMas);
  // With the maximum number of teams the button is not shown (it used to be disabled)
  return n.equipos.length >= I.max ? null : (r.addEventListener(`click`, t), r)
}

// Training rival (not your own team opened from training): copy one of your real teams
function prCopiaRival(e) {
  return e.entrada.origen === `entrenamiento` && !!window.__PR_ENTRENO?.editandoRival?.()
}

// Training rival: + NEW TEAM and + COPY TEAM share the row (the row becomes a div with two buttons)
function prFilaNuevos(e, n, t) {
  let lleno = n.equipos.length >= I.max,
    a = k(`button`, {
      class: `sub-nuevo`,
      type: `button`,
      "data-foco": `eq:nuevo`
    }, z().selector.nuevoEquipo, T(`equipos.nuevo`)),
    i = k(`button`, {
      class: `sub-nuevo`,
      type: `button`,
      "data-foco": `eq:copiar`
    }, z().selector.copiarEquipo, T(`equipos.copiar`));
  return a.disabled = i.disabled = lleno, a.addEventListener(`click`, t.nuevo), i.addEventListener(`click`, () => e.alternarCopiar()), k(`div`, {
    class: `eq-fila nuevo doble`,
    "data-forma": `/ /`
  }, a, i, k(`small`, {}, z().selector.tenes(n.equipos.length, I.max)))
}

function prBotonCopiar(e) {
  let n = e.ctx.lista(),
    r = k(`button`, {
      class: `nuevo-eq`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `copiar-eq`,
      "aria-expanded": String(!!e.copiando),
      "aria-label": z().selector.copiarUno
    }, z().selector.copiarMas);
  return n.equipos.length >= I.max ? null : (r.addEventListener(`click`, () => e.alternarCopiar()), r)
}

function prListaCopiar(e) {
  if (!e.copiando) return null;
  let n = window.__PR_ENTRENO?.equiposReales?.() ?? [];
  return k(`div`, {
    class: `desplegable`,
    "data-forma": `/14 /14`,
    role: `dialog`,
    "aria-label": z().selector.copiarUno
  }, k(`div`, {
    class: `filas-eq`
  }, ...n.map((t, i) => {
    let a = k(`button`, {
      class: `nom`,
      type: `button`,
      "data-foco": `copiar:${i}`
    }, k(`b`, {}, zg(t, i)), k(`small`, {}, z().selector.listos(t.keys.length)));
    return a.addEventListener(`click`, () => e.copiarEquipo(i)), k(`div`, {
      class: `eq-fila`,
      "data-forma": `/ /`
    }, k(`span`, {
      class: `estrella no`,
      "aria-hidden": `true`
    }), a, k(`span`, {
      class: `minis`
    }, ...t.keys.map(t => k(`span`, {
      class: `mini`,
      "data-tipo": e.ctx.manifest.pokemon[t]?.tipos[0]
    }, jp(prSpriteKey({ key: t }), `frente`, Bg)))))
  })), k(`p`, {
    class: `nota-selector`
  }, z().selector.copiarNota(PRk().rotuloTexto(`volver`))))
}

function qg(e, t) {
  if (e.estado.selector === `cerrado`) return null;
  let n = e.ctx.lista(),
    r = typeof e.estado.selector == `object` ? e.estado.selector.renombrando : null,
    i = k(`button`, {
      class: `eq-fila nuevo`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `eq:nuevo`
    }, z().selector.nuevoEquipo, T(`equipos.nuevo`), k(`small`, {}, z().selector.tenes(n.equipos.length, I.max)));
  return i.disabled = n.equipos.length >= I.max, i.addEventListener(`click`, t.nuevo), k(`div`, {
    class: `desplegable`,
    "data-forma": `/14 /14`,
    role: `dialog`,
    "aria-label": z().selector.tusEquipos
  }, k(`div`, {
    class: `filas-eq`
  }, ...n.equipos.map((i, a) => Jg(e, n, a, r === a, t)), prCopiaRival(e) ? prFilaNuevos(e, n, t) : i), k(`p`, {
    class: `nota-selector`
  }, (PRk().tactil() ? z().selector.nota : `${z().selector.nota} · ${z().selector.notaTeclas(PRk().rotulo(`principal`))}`)))
}

function Jg(e, t, n, r, i) {
  let a = t.equipos[n] ?? {
      miembros: []
    },
    o = n === t.activo,
    idxEq = n,
    s = Ug(t, n),
    c = s === `marcado` ? z().selector.sacarFavorito : s === `defecto` ? z().selector.favoritoPorDefecto : z().selector.marcarFavorito,
    l = k(`button`, {
      class: `estrella ${s}`,
      type: `button`,
      "aria-label": c,
      "aria-pressed": String(s === `marcado`)
    }, Wg(s));
  l.addEventListener(`click`, e => {
    e.stopPropagation(), i.favorito(n)
  });
  let u = r ? Xg(a.nombre ?? ``, n, i) : k(`button`, {
    class: `nom`,
    type: `button`,
    "data-foco": `eq:${n}`,
    "aria-pressed": String(o)
  }, k(`b`, {}, zg(a, n)), k(`small`, {}, o ? z().selector.activo : z().selector.listos(a.miembros.length)));
  return r || u.addEventListener(`click`, () => i.elegir(n)), k(`div`, {
    class: `eq-fila${o?` activo`:``}`,
    "data-forma": `/ /`
  }, l, u, k(`span`, {
    class: `minis`
  }, ...Array.from({
    length: F.maxMiembros
  }, (x, t) => t).map(t => {
    let n = a.miembros[t];
    return k(`span`, {
      class: `mini`,
      "data-tipo": n ? prTiposEditor(n.key, e.ctx.manifest.pokemon[n.key]?.tipos, t)[0] : void 0
    }, n ? jp(prSpriteKey({ key: n.key, puesto: t }), `frente`, Bg) : null)
  })), r ? k(`span`, {
    class: `acc nota`
  }, ...z().selector.guardaEsc(PRk().rotulo(`principal`), PRk().rotuloTexto(`volver`)).split(` · `).map(t => k(`span`, {}, t))) : Yg(e, n, t.equipos.length, i))
}

function Yg(e, t, n, r) {
  let i = k(`button`, {
    class: `btn chico`,
    type: `button`,
    "data-forma": `/ /`,
    "aria-label": z().selector.renombrar
  }, z().selector.nombre, T(`equipos.renombrar`));
  i.addEventListener(`click`, () => r.renombrar(t));
  let a = e.estado.confirmando,
    o = a?.k === `borrar` && a.equipo === t,
    s = k(`button`, {
      class: `btn chico peligro${o?` armado`:``}`,
      type: `button`,
      "data-forma": `/ /`
    }, o ? z().selector.borrarSeguro : z().selector.borrar, T(`borrar`));
  return s.disabled = n <= 1, s.addEventListener(`click`, () => r.borrar(t)), k(`span`, {
    class: `acc`
  }, i, s)
}

function Xg(e, t, n) {
  let r = k(`input`, {
    class: `campo-nombre`,
    type: `text`,
    maxlength: String(Ca.max),
    spellcheck: `false`,
    autocomplete: `off`,
    "aria-label": z().selector.nombreDelEquipo,
    "data-foco": `renombrar`
  });
  return r.value = e, r.addEventListener(`keydown`, e => {
    PRk().principal(e, () => n.guardarNombre(t, r.value))
  }), queueMicrotask(() => {
    r.focus({
      preventScroll: !0
    }), r.select()
  }), k(`label`, {
    class: `campo`,
    "data-forma": `/ /`
  }, r)
}

function Zg(e) {
  let t = document.activeElement instanceof HTMLElement ? document.activeElement.closest(`[data-hueco]`) : null;
  return t ? Number(t.dataset.hueco) : e.estado.marca?.hueco ?? 0
}

function Qg(e, t) {
  return e?.k === `movimiento` || e?.k === `objeto` ? {
    ...e,
    hueco: t
  } : e?.k === `subir` ? {
    k: `subir`,
    hueco: t
  } : {
    k: `pokemon`,
    hueco: t
  }
}
function e_(e, t) {
  let n = e.target instanceof HTMLElement ? e.target : null;
  if (PRk().es(e, `volver`)) return e.preventDefault(), t.escape();
  // The modal swallows keys before they reach the field: the main key saves the team name here
  if (PRk().es(e, `principal`) && n?.dataset.foco === `renombrar` && t.estado.selector?.renombrando !== void 0) return e.preventDefault(), t.selector.guardarNombre(t.estado.selector.renombrando, n.value);
  if (!(n instanceof HTMLInputElement || e.ctrlKey || e.metaKey)) {
    if (e.altKey) return t_(e, t);
    if (t.estado.selector !== `cerrado` && i_(e, t) || n_(e, t)) return e.preventDefault();
    go(t.raiz.querySelector(`.desplegable`) ?? t.raiz, e, n) && (e.preventDefault(), document.activeElement instanceof HTMLElement && document.activeElement.scrollIntoView({
      block: `nearest`
    }))
  }
}

function t_(e, t) {
  let n = PRk().es(e, `ordenAntes`) ? -1 : PRk().es(e, `ordenDespues`) ? 1 : 0;
  n && (e.preventDefault(), t.moverOrden(Zg(t), n))
}

function n_(e, t) {
  let n = t.equipo().miembros.length,
    r = PRk().numeroConShift(e);
  // SHIFT + 1-4: that move of the Pokémon being edited
  if (r !== null && r >= 1 && r <= 4) return r_(t, {
    k: `movimiento`,
    hueco: Zg(t),
    mov: r - 1
  });
  let c = PRk().numero(e);
  if (c !== null && c >= 1 && c <= 3 && c - 1 <= n) return r_(t, Qg(t.estado.marca, c - 1), !0);
  let a = Zg(t),
    o = [
      [`editor.objeto`, t.ctx.historia ? () => r_(t, {
        k: `objeto`,
        hueco: a,
        cual: `equipable`
      }) : void 0],
      [`editor.baya`, t.ctx.historia ? () => r_(t, {
        k: `objeto`,
        hueco: a,
        cual: `baya`
      }) : void 0],
      [`editor.subir`, t.ctx.historia ? () => t.tocarSubir(a) : void 0],
      [`editor.evolucionar`, () => t.raiz.querySelector(`[data-foco="evo:${a}"]`)?.click()],
      [`editor.equipos`, () => t.alternarSelector()],
      [`editor.pendiente`, () => t.siguientePendiente()],
      [`editor.deshacer`, () => t.deshacer()],
      [`editor.reintentar`, () => t.reintentar()],
      [`buscar`, () => t.raiz.querySelector(`input[type="search"]`)?.focus()],
      // REMOVE (the move, the item or the Pokémon being looked at)
      [`borrar`, () => [...t.raiz.querySelectorAll(`.quitar-objeto:not(:disabled), [data-foco="quitar-pokemon"]:not(:disabled)`)].find(wo)?.click()]
    ].find(([t, n]) => n && PRk().es(e, t))?.[1];
  return o ? (o(), !0) : PRk().principal(e, () => t.primario())
}

function r_(e, t, n = !1) {
  if (n && JSON.stringify(e.estado.marca) === JSON.stringify(t)) return !0;
  let r = Yd(e.estado, t, {
    abiertos: e.abiertos,
    miembros: e.equipo().miembros.length
  });
  return r.marca ? (r.marca.k === `pokemon` && h(e.equipo().miembros[r.marca.hueco]?.key), e.poner(r, void 0, mf(t)), !0) : !1
}

function i_(e, t) {
  let n = t => PRk().es(e, `equipos.${t}`);
  if (n(`nuevo`)) return t.selector.nuevo(), !0;
  if (n(`copiar`) && prCopiaRival(t)) return t.ctx.lista().equipos.length < I.max && t.alternarCopiar(), !0;
  let r = document.activeElement instanceof HTMLElement ? document.activeElement.dataset.foco ?? `` : ``,
    i = /^eq:(\d+)$/.exec(r)?.[1];
  if (i === void 0) return !1;
  let a = Number(i);
  return n(`favorito`) ? (t.selector.favorito(a), !0) : n(`renombrar`) ? (t.selector.renombrar(a), !0) : PRk().es(e, `borrar`) && (t.selector.borrar(a), !0)
}
var a_ = {
    w: 74,
    h: 66,
    piso: 4,
    escala: 2
  },
  o_ = [`...X...`, `..XXX..`, `.XXXXX.`, `XXXXXXX`],
  s_ = [`..X`, `.XX`, `XXX`, `.XX`, `..X`],
  c_ = [`X..`, `XX.`, `XXX`, `XX.`, `X..`],
  l_ = () => tr(o_, {
    X: `currentColor`
  }, 1, `flecha-subir`),
  u_ = (e, t) => JSON.stringify(e.estado.marca) === JSON.stringify(t);

function d_(e) {
  let t = e.equipo().miembros.length,
    n = _f(e),
    v = window.__PR_TJ_SCROLL ?? 0,
    // Card being edited: its Pokemon (marked) or the one that owns the attack / item / ability being changed
    hm = e.estado.marca?.hueco,
    o = k(`div`, {
      class: `tarjetas`
    }, ...Array.from({
      length: F.maxMiembros
    }, (x, r) => r).map(r => r < t ? p_(e, r, n === r) : m_(e, r, r === t))),
    g = !1;
  return o.__prRestaurar = () => {
    if (g || !o.isConnected) return;
    g = !0, o.scrollLeft = v;
    let e = o.querySelector(`.tj.marcada`) ?? (hm === void 0 ? null : o.querySelector(`.tj[data-hueco="${hm}"]`));
    if (e) {
      let t = o.getBoundingClientRect(),
        n = e.getBoundingClientRect();
      n.left < t.left ? o.scrollLeft -= t.left - n.left + 2 : n.right > t.right && (o.scrollLeft += n.right - t.right + 2)
    }
    window.__PR_TJ_SCROLL = o.scrollLeft
  }, o.addEventListener(`scroll`, () => {
    g && (window.__PR_TJ_SCROLL = o.scrollLeft)
  }), requestAnimationFrame(() => o.__prRestaurar()), o
}

function f_(e, t) {
  return e.estado.esperando?.k === `pokemon` ? k(`span`, {
    class: `marca titila`,
    "data-forma": `/ /`
  }, z().tarjeta.quienEntra) : u_(e, {
    k: `pokemon`,
    hueco: t
  }) ? k(`span`, {
    class: `marca`,
    "data-forma": `/ /`
  }, z().tarjeta.cambiando) : null
}

function prRegTag(e, t) {
  let n = prReg(e),
    r = n && K().pokedex[n];
  return r ? t === `mini` ? k(`span`, {
    class: `marca-hito marca-region-mini`
  }, r) : k(`span`, {
    class: `chip-tipo marca-region`,
    "data-forma": `/ /`
  }, r) : null
}

function p_(e, t, n) {
  let r = df(e, t),
    i = e.ctx.manifest.pokemon[r.key],
    tiposPk = prTiposEditor(r.key, i?.tipos, t),
    a = e.estado.marca?.hueco === t && e.estado.marca.k === `pokemon`,
    o = e.delHueco(t),
    s = k(`button`, {
      class: `tj-pk`,
      type: `button`,
      "data-foco": `tj:${t}`,
      "aria-label": z().tarjeta.cambiarDe(t + 1, e.nombre(r.key))
    }, jp(prClaveEditor(r.key, t, e.ctx.historia?.miembroDe(r.key)), `frente`, a_, window.__PR_BRILLA?.(e.ctx.historia?.miembroDe(r.key)) === !0), k(`span`, {
      class: `tj-nro num`
    }, String(t + 1)), k(`b`, {
      class: `tj-nom`
    }, e.nombre(r.key), prRegTag(r.key)), k(`span`, {
      class: `tj-tipos`
    }, ...tiposPk.map(dr)));
  s.addEventListener(`click`, () => e.tocarTarjeta(t));
  let c = e.ui.enviando.includes(t);
  return k(`div`, {
    class: `tj${a?` marcada`:``}${c?` enviando`:``}`,
    "data-tipo": tiposPk[0] ?? `normal`,
    "data-hueco": String(t)
  }, k(`div`, {
    class: `tj-fondo`,
    "data-forma": `/14 /14`
  }), f_(e, t), s, o ? __(o.nivel, e.ctx.historia ? v_(e, t, o, c) : null) : null, o && e.ctx.historia ? y_(e, t, o, c, n) : null, o && e.ctx.historia ? window.__PR_PASIVAS_UI?.boton(e, t, o, c) ?? null : null, h_(vf(e, t).length), b_(e, t, r), o ? C_(e, t, o) : null, k(`div`, {
    class: `tj-pie`
  }, o ? T_(e, t, o, c) : k(`span`), E_(e, t)))
}

function m_(e, t, n) {
  let r = u_(e, {
      k: `pokemon`,
      hueco: t
    }),
    i = k(`button`, {
      class: `tj-vacio`,
      type: `button`,
      "data-foco": `tj:${t}`,
      "aria-label": z().tarjeta.huecoVacio(t + 1)
    }, k(`span`, {
      class: `num`
    }, String(t + 1)), k(`b`, {}, r ? z().tarjeta.tocaAbajo : z().tarjeta.vacio));
  return i.disabled = !n, i.addEventListener(`click`, () => e.tocarTarjeta(t)), k(`div`, {
    class: `tj vacia${r?` marcada`:``}`,
    "data-hueco": String(t)
  }, k(`div`, {
    class: `tj-fondo`,
    "data-forma": `/14 /14`
  }), r ? k(`span`, {
    class: `marca`,
    "data-forma": `/ /`
  }, t === 0 ? z().tarjeta.elegiPrimero : z().tarjeta.elegiSigue) : null, i)
}
var h_ = e => e > 0 ? k(`span`, {
    class: `marca nuevos-tj`,
    "data-forma": `/ /`
  }, z().tarjeta.nuevos(e)) : null,
  g_ = e => {
    let t = Yt(e);
    return (t ? an(t) : ``).toUpperCase()
  },
  __ = (e, t) => k(`div`, {
    class: `tj-nv`
  }, t, k(`span`, {
    class: `etiqueta`
  }, w().nv), k(`span`, {
    class: `num`
  }, String(e)));

function v_(e, t, n, r) {
  let i = e.ctx.historia;
  if (!i || !Ld(n.nivel, i.tope(), i.caramelos())) return null;
  let a = k(`button`, {
    class: `mas-uno`,
    type: `button`,
    "data-forma": `/ /`,
    "data-foco": `uno:${t}`,
    "aria-label": z().tarjeta.subirUnNivel(e.nombre(n.key))
  }, `+1`);
  return a.disabled = r, a.addEventListener(`click`, () => e.subirUno(t)), a
}

function y_(e, t, n, r, i) {
  let a = e.ctx.historia,
    o = a ? Ld(n.nivel, a.tope(), a.caramelos()) : null;
  // "No candies" / "at the cap" stays hidden for now: kept in the code, not shown
  if (!o) {
    let tope = n.nivel >= (a?.tope() ?? 0);
    return k(`span`, {
      class: `subir no`,
      "data-forma": `/ /`,
      hidden: ``
    }, tope ? z().tarjeta.alTope : z().tarjeta.sinCaramelos)
  }
  let s = e.estado.confirmando,
    c = s?.k === `subir` && s.hueco === t,
    l = z().tarjeta,
    u = r ? [l.subiendo] : c ? [l.seguro(o.hasta), _(`caramelos`, o.niveles)] : [l_(), `${w().nv} ${o.hasta}`, _(`caramelos`, o.niveles)],
    d = k(`button`, {
      class: `subir${c?` confirmar`:``}`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `sub:${t}`,
      "aria-label": w().tira.subir(o.niveles, e.nombre(n.key), o.hasta)
    }, ...u, i && !r ? k(`i`, {
      class: `punto-guia`,
      "aria-hidden": `true`
    }) : null);
  return d.disabled = r, d.addEventListener(`click`, () => e.tocarSubir(t)), d
}

function b_(e, t, n) {
  let r = e.abiertos(t);
  return k(`div`, {
    class: `tj-movs`
  }, ...[0, 1, 2, 3].map(i => {
    let a = i >= r ? e.ctx.historia?.huecoCerrado(i, n.key) : void 0;
    return x_(e, t, i, n.movimientos[i] ?? null, a ?? (i >= r ? 0 : void 0))
  }))
}

function x_(e, t, n, r, i) {
  let a = {
      k: `movimiento`,
      hueco: t,
      mov: n
    },
    o = u_(e, a),
    s = r ? e.ctx.manifest.movimientos[r] : void 0,
    c = i === void 0 ? s ? [k(`b`, {}, nn(r ?? ``)), k(`small`, {}, `${mr(s.tipo)} · ${lm[s.clase]??``}`)] : [k(`span`, {
      "aria-hidden": `true`
    }, `+`), k(`b`, {}, z().tarjeta.vacioElegi)] : [A(`candado`, 1), k(`b`, {}, i > 0 ? z().tarjeta.seAbre(i) : z().tarjeta.noAprendeMas)],
    l = i === void 0 ? s ? `` : ` vacio` : ` cerrado`,
    u = k(`button`, {
      class: `mv${l}${o?` marcado`:``}`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `mv:${t}:${n}`,
      "data-tipo": s?.tipo,
      "aria-pressed": String(o)
    }, ...c);
  u.addEventListener(`click`, () => e.poner(S_(e, i === void 0 ? a : {
    k: `subir`,
    hueco: t
  })));
  let d = o ? z().tarjeta.cambiando : l === ` vacio` && e.ctx.historia ? z().tarjeta.huecoNuevo : null;
  return k(`div`, {
    class: `mv-caja`
  }, u, d ? k(`span`, {
    class: `marca`,
    "data-forma": `/ /`
  }, d) : null)
}

function S_(e, t) {
  let n = e.estado;
  return u_(e, t) ? {
    ...n,
    marca: null,
    confirmando: null
  } : {
    ...n,
    marca: t,
    confirmando: null,
    animar: null
  }
}

function C_(e, t, n) {
  return k(`div`, {
    class: `tj-objs`
  }, w_(e, t, `equipable`, n.equipable), w_(e, t, `baya`, n.baya))
}

function w_(e, t, n, r) {
  let i = {
      k: `objeto`,
      hueco: t,
      cual: n
    },
    a = u_(e, i),
    o = r ? Yt(r) : void 0,
    s = e.estado.esperando,
    m = e.delHueco(t),
    c = s?.k === `objeto` && prCabeEnHueco(Yt(s.id), n, m) && prCabeJunto(Yt(s.id), m && gg(m, n === `equipable` ? `baya` : `equipable`)),
    l = !o && !s && !a ? gf(e, t, n) : void 0,
    u = o ?? l,
    d = l ? Zu(l) : o ? an(o) : z().clase[n] ?? ``,
    f = k(`button`, {
      class: `ob${o?``:` libre`}${l?` poner`:``}${a?` marcado`:``}${c?` destino`:``}`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `ob:${t}:${n}`,
      "aria-pressed": String(a)
    }, fg(u?.id, 2) ?? k(`span`, {
      class: `vacio-ob`,
      "aria-hidden": `true`
    }, `+`), k(`b`, {}, d));
  f.addEventListener(`click`, () => {
    if (c && s?.k === `objeto`) return e.ponerObjeto(t, n, s.id);
    if (l) return e.ponerObjeto(t, n, l.id);
    e.poner(S_(e, i))
  });
  let p = a ? z().tarjeta.eligiendo : c ? z().tarjeta.tocaA : null;
  return k(`div`, {
    class: `ob-caja`
  }, f, p ? k(`span`, {
    class: `marca`,
    "data-forma": `/ /`
  }, p) : null)
}

function T_(e, t, n, r) {
  let i = e.ctx.historia;
  if (!i) return k(`span`);
  let a = t => e.nombre(i.especieDe(t) ?? ``).toUpperCase(),
    evL = Sg(n.dex, n.nivel, e => i.especieDe(e) !== void 0 && !i.coleccion().some(t => t.dex === e)),
    evP = evL.filter(e => e.tipo === `objeto` && (i.inventario().find(t => t.objeto === e.objeto)?.cantidad ?? 0) > 0),
    yas = evL.filter(e => e.tipo === `ya`),
    o = yas[0] ?? evP[0] ?? evL[0],
    s = evP.length > 0;
  if (o?.tipo === `ya` || o?.tipo === `objeto` && s) {
    let n = z().tarjeta,
      ops = [...yas.map(n => ({
        texto: a(n.a),
        hacer: () => e.evolucionar(t, void 0, n.a)
      })), ...evP.map(n => ({
        texto: `${a(n.a)} · ${g_(n.objeto)}`,
        hacer: () => e.evolucionar(t, n.objeto)
      }))],
      i = ops.length > 1 ? n.evolucionarA(`…`) : o.tipo === `ya` ? n.evolucionarA(a(o.a)) : n.evolucionarCon(g_(o.objeto)),
      s = k(`button`, {
        class: `evolucionar`,
        type: `button`,
        "data-forma": `/ /`,
        "data-foco": `evo:${t}`
      }, l_(), k(`span`, {
        class: `pr-texto-evolucion`
      }, i), T(`editor.evolucionar`));
    return s.disabled = r, s.addEventListener(`click`, () => {
      if (ops.length < 2) return ops[0].hacer();
      let c = Ec(e.raiz, {
        titulo: i,
        clase: `cuadro-evolucion`,
        cuerpo: [k(`div`, {
          class: `opciones-evolucion`
        }, ...ops.map(n => pr(n.texto, () => {
          c.cerrar(), n.hacer()
        })))],
        acciones: []
      })
    }), s
  }
  let niveles = [...new Set(evL.filter(e => e.tipo === `nivel`).map(e => e.nivel))],
    piedras = evL.filter(e => e.tipo === `objeto`).map(e => e.como.toUpperCase()),
    sep = z().tarjeta.evolucionaANv(`X`).includes(`LV`) ? ` / LV ` : ` / NV `,
    c = niveles.length && piedras.length ? z().tarjeta.evolucionaMixto(niveles.join(sep), piedras.join(` / `)) : o?.tipo === `nivel` ? z().tarjeta.evolucionaANv(o.nivel) : o?.tipo === `objeto` ? z().tarjeta.evolucionaCon(piedras.join(` / `)) : ``;
  return k(`span`, {
    class: `nota`
  }, c)
}

function E_(e, t) {
  let n = e.equipo().miembros.length,
    r = r => {
      let i = k(`button`, {
        class: `flecha-orden`,
        type: `button`,
        "data-forma": `/ /`,
        "aria-label": r < 0 ? z().tarjeta.salirAntes : z().tarjeta.salirDespues
      }, tr(r < 0 ? s_ : c_, {
        X: `currentColor`
      }, 1));
      return i.disabled = t + r < 0 || t + r >= n, i.addEventListener(`click`, () => e.moverOrden(t, r)), i
    };
  return k(`span`, {
    class: `orden`
  }, r(-1), r(1))
}
var D_ = class {
    ctx;
    raiz = k(`div`, {
      class: `escenario equipo-unico`
    });
    e;
    u = {
      filtro: Yp,
      pestanaMov: {},
      verBloqueados: !1,
      enviando: []
    };
    entrada;
    salirDeVerdad;
    guardados = yi;
    chip = Ci(() => this.reintentar());
    avisoPie = null;
    evolucionAbierta = null;
    cartel = null;
    quitarArrastre;
    previo = null;
    reloj = null;
    quitar;
    cerrada = !1;
    constructor(e, t, n) {
      this.ctx = e, this.entrada = t, this.salirDeVerdad = n, Id(this.raiz, t.contexto), this.e = qd(this.equipo(), {
        marca: t.marca ?? void 0,
        esperando: t.esperando ?? null,
        abiertos: this.abiertos
      }), this.quitar = e.alCambiar(() => !this.cerrada && this.pintar()), this.quitarArrastre = Ed(this.raiz, {
        items: () => [...this.raiz.querySelectorAll(`.tarjetas > .tj:not(.vacia)`)],
        puede: () => !this.e.esperando && !this.evolucionAbierta && this.equipo().miembros.length > 1,
        ignorar: `.mv-caja, .ob-caja, .subir, .evolucionar, .pr-pasiva, .flecha-orden, .tj-pie, .marca`,
        alSoltar: (e, t) => {
          let n = cf(this.e, this.equipo(), e, t);
          this.poner(n.estado, n.equipo, `tj:${t}`)
        }
      })
    }
    mostrar() {
      this.pintar(this.focoInicial())
    }
    get estado() {
      return this.e
    }
    get ui() {
      return this.u
    }
    get historia() {
      return this.ctx.historia
    }
    equipo = () => {
      let e = this.ctx.lista();
      return e.equipos[e.activo] ?? {
        miembros: []
      }
    };
    nombre = e => this.ctx.nombre(e);
    movimiento = e => nn(e);
    abiertos = e => {
      let t = this.equipo().miembros[e]?.key;
      return t ? this.ctx.reglas().huecosDe?.(t) ?? F.movimientos : F.movimientos
    };
    delHueco = e => {
      let t = this.equipo().miembros[e]?.key;
      return t ? this.ctx.historia?.miembroDe(t) : void 0
    };
    poner(e, t, n) {
      t && t !== this.equipo() && (this.avisoPie = null, this.ctx.cambiar(t)), this.e = e, this.agendarVencimiento(), this.pintar(n)
    }
    ponerUi(e, t = !0) {
      this.u = {
        ...this.u,
        ...e
      }, t && this.pintar()
    }
    agendarVencimiento() {
      this.reloj && clearTimeout(this.reloj), this.reloj = null, this.e.confirmando && (this.reloj = setTimeout(() => this.poner(Qd(this.e, performance.now())), Ud + 50))
    }
    tocarTarjeta(e) {
      if (h(rf(this.e, this.equipo(), e)), this.e.esperando?.k === `pokemon`) {
        let t = af(this.e, this.equipo(), e, this.ctx.reglas());
        return this.poner(t.estado, t.equipo, `tj:${e}`)
      }
      let t = this.e.marca?.k === `pokemon` && this.e.marca.hueco === e;
      this.poner({
        ...this.e,
        marca: t ? null : {
          k: `pokemon`,
          hueco: e
        },
        confirmando: null,
        animar: null
      }, void 0, `tj:${e}`)
    }
    tocarSubir(e) {
      let t = this.delHueco(e),
        n = this.ctx.historia,
        r = t && n ? Ld(t.nivel, n.tope(), n.caramelos()) : null;
      if (!r || this.u.enviando.includes(e)) return;
      let i = $d(this.e, e, performance.now(), !Vd.necesitaConfirmar());
      this.poner(i.estado, void 0, `sub:${e}`), i.pedir && (Vd.confirmada(), Ag(this, e, r.niveles))
    }
    subirUno(e) {
      this.u.enviando.includes(e) || (Vd.confirmada(), this.e = {
        ...this.e,
        confirmando: null
      }, Ag(this, e, 1))
    }
    evolucionar(e, t, a) {
      this.u.enviando.includes(e) || jg(this, e, t, a)
    }
    ponerObjeto(e, t, n, r, h) {
      this.u.enviando.includes(e) || (this.e.esperando?.k === `objeto` && (this.e = {
        ...this.e,
        esperando: null
      }), Pg(this, e, t, n, r, h))
    }
    moverOrden(e, t) {
      let n = lf(this.e, this.equipo(), e, t);
      this.poner(n.estado, n.equipo, `tj:${e+t}`)
    }
    siguientePendiente() {
      let e = pf(yf(this), this.e.marca);
      e && this.marcarDirecto(e)
    }
    marcarDirecto(e) {
      this.poner({
        ...this.e,
        marca: e,
        confirmando: null,
        animar: null
      }, void 0, mf(e))
    }
    deshacer() {
      let e = sf(this.e, this.equipo());
      this.poner(e.estado, e.equipo)
    }
    reintentar() {
      this.chip.estado === `error` && (this.guardados = bi(this.guardados, `reintento`), this.avisoPie = null, this.ctx.reintentar(), this.pintar())
    }
    alternarSelector() {
      this.copiando = !1, this.poner(Xd(this.e), void 0, this.e.selector === `cerrado` ? `eq:${this.ctx.lista().activo}` : `selector`)
    }
    alternarCopiar() {
      this.copiando = !this.copiando, this.e.selector !== `cerrado` ? this.poner(Xd(this.e), void 0, this.copiando ? `copiar:0` : `copiar-eq`) : this.pintar(this.copiando ? `copiar:0` : `copiar-eq`)
    }
    // The server prepares the copy (sets of the rival's Pokémon) and the new team is created like + NEW
    copiarEquipo(e) {
      this.copiando = !1;
      let t = this.ctx.lista(),
        n = t.equipos.length < I.max ? window.__PR_ENTRENO?.copiarAlRival?.(e) : null;
      if (!n || !n.lugares.length) return this.pintar(`copiar-eq`);
      let r = Cl(t, {
        nombre: n.nombre,
        miembros: n.lugares.map((e, t) => ({
          key: n.keys[t],
          movimientos: [...n.movimientos[t]],
          lugar: e
        }))
      });
      r !== t && (this.previo = t.activo, this.ctx.poner(r), this.poner(qd(this.equipo(), {
        abiertos: this.abiertos
      }), void 0, `tj:0`))
    }
    esperar(e, t) {
      let n = this.u.enviando.filter(t => t !== e);
      this.ponerUi({
        enviando: t ? [...n, e] : n
      }, !this.cerrada)
    }
    guardado(e) {
      this.guardados = bi(this.guardados, e)
    }
    avisar(e, t) {
      this.avisoPie = {
        tipo: e,
        texto: t
      }, this.cerrada || this.pintar()
    }
    mostrarEvolucion(e, t, n) {
      this.cerrada || (this.evolucionAbierta?.cerrar(), this.evolucionAbierta = Jp(e, {
        sprites: this.ctx.sprites,
        nombre: this.nombre,
        movimiento: this.movimiento,
        tipo: e => this.ctx.manifest.pokemon[e]?.tipos[0] ?? `normal`,
        alCerrar: () => {
          this.evolucionAbierta = null, this.pintar();
          let e = t ? this.equipo().miembros.findIndex((e, n) => this.delHueco(n)?.slot === t.slot) : -1;
          t && e >= 0 && this.mostrarCartel(e, t)
        },
        ...n ? {
          alSeguir: () => {
            this.evolucionAbierta = null, n()
          }
        } : {}
      }), this.raiz.append(this.evolucionAbierta.el), E(this.evolucionAbierta.el), (t => setTimeout(() => {
        t.isConnected && h(e.despues)
      }, Math.round(qp * .55)))(this.evolucionAbierta.el))
    }
    mostrarCartel(e, t) {
      if (this.cerrada || this.evolucionAbierta) return;
      let n = Md(_d(t, this.nombre, e => {
        let t = this.ctx.manifest.movimientos[e];
        return t ? {
          nombre: nn(e),
          tipo: t.tipo
        } : void 0
      }), {
        ver: () => this.verAtaques(e),
        alCerrar: () => {
          this.cartel?.c === n && (this.cartel = null)
        }
      });
      this.cartel = {
        c: n,
        hueco: e
      }, this.raiz.append(n.el), this.anclarCartel()
    }
    anclarCartel() {
      let e = this.cartel ? this.raiz.querySelector(`.tarjetas > .tj[data-hueco="${this.cartel.hueco}"]`) : null;
      this.cartel && e && (E(this.cartel.c.el), Pd(this.cartel.c.el, e, this.raiz))
    }
    verAtaques(e) {
      let t = this.delHueco(e);
      t && this.marcarDirecto({
        k: `movimiento`,
        hueco: e,
        mov: Math.min(gd(t), this.abiertos(e) - 1)
      })
    }
    selector = {
      elegir: e => {
        this.ctx.poner(xl(this.ctx.lista(), e)), this.previo = null, this.e = {
          ...qd(this.equipo(), {
            abiertos: this.abiertos
          }),
          deshacer: null
        }, h(this.equipo().miembros[0]?.key), this.pintar(`tj:0`)
      },
      favorito: e => {
        let t = this.ctx.lista();
        this.ctx.poner({
          ...t,
          favoritos: xa(t.favoritos, t.equipos.length, e)
        }), this.pintar(`eq:${e}`)
      },
      renombrar: e => this.poner({
        ...this.e,
        selector: e === null ? `abierto` : {
          renombrando: e
        }
      }),
      guardarNombre: (e, t) => {
        let n = this.ctx.lista(),
          r = n.equipos[e];
        r && this.ctx.poner({
          ...n,
          equipos: n.equipos.map((n, i) => i === e ? Wa(r, t) : n)
        }), this.poner({
          ...this.e,
          selector: `abierto`
        }, void 0, `eq:${e}`)
      },
      borrar: e => {
        let t = ef(this.e, e, performance.now());
        if (t.borrar && this.ctx.lista().equipos.length > 1) return this.ctx.poner(wl(this.ctx.lista(), e)), this.poner({
          ...qd(this.equipo(), {
            abiertos: this.abiertos
          }),
          selector: `abierto`
        }, void 0, `eq:${this.ctx.lista().activo}`);
        this.poner(t.estado, void 0, `eq:${e}`)
      },
      nuevo: () => {
        let e = this.ctx.lista(),
          t = Cl(e);
        t !== e && (this.previo = e.activo, this.ctx.poner(t), this.poner(qd(this.equipo(), {
          abiertos: this.abiertos
        }), void 0, `tj:0`))
      }
    };
    get aMedias() {
      return this.equipo().miembros.length < 1
    }
    escape() {
      if (this.evolucionAbierta) return this.evolucionAbierta.cerrar();
      if (this.copiando) return this.copiando = !1, this.pintar(`copiar-eq`);
      let e = this.equipo().miembros.length === 0,
        t = Zd(this.e, {
          aMedias: this.aMedias && !e,
          ahora: performance.now()
        });
      if (t.salir) return this.salir();
      this.poner(t.estado, void 0, this.e.selector !== `cerrado` && t.estado.selector === `cerrado` ? `selector` : void 0)
    }
    primario() {
      if (this.evolucionAbierta) return this.evolucionAbierta.cerrar();
      uf(``, this.equipo().miembros.length).listo && this.salir(this.entrada.primario?.accion)
    }
    salir(e) {
      if (this.cerrada) return;
      if (this.aMedias) {
        let e = this.ctx.lista(),
          t = e.equipos.length > 1 ? wl(e, e.activo) : e;
        this.ctx.poner(this.previo !== null && t !== e ? xl(t, Math.min(this.previo, t.equipos.length - 1)) : t)
      }
      this.soltar(), this.salirDeVerdad();
      let t = () => {
        this.entrada.alVolver?.(), e?.()
      };
      this.ctx.cerrar().then(t, t)
    }
    soltar() {
      this.cerrada || (this.cerrada = !0, this.quitar(), this.quitarArrastre(), this.reloj && clearTimeout(this.reloj), this.evolucionAbierta?.cerrar(), this.cartel?.c.cerrar())
    }
    teclado(e) {
      if (window.__PR_FILTROS?.teclado?.(e)) return;
      this.evolucionAbierta ? PRk().es(e, `principal`) || PRk().es(e, `volver`) ? this.evolucionAbierta.cerrar() : PRk().es(e, `editor.evolucionar`) && this.evolucionAbierta.seguir() : Nd(e) || e_(e, this)
    }
    focoInicial() {
      let e = this.e.marca;
      return e ? e.k === `pokemon` ? `tj:${e.hueco}` : e.k === `movimiento` ? `mv:${e.hueco}:${e.mov}` : e.k === `objeto` ? `ob:${e.hueco}:${e.cual}` : e.k === `pasiva` ? `pas:${e.hueco}` : `sub:${e.hueco}` : this.e.esperando?.k === `pokemon` ? `tj:0` : `primario`
    }
    panel() {
      return window.__PR_PASIVAS_UI?.panel(this, {
        em: em,
        rm: rm,
        im: im
      }) ?? bm(this) ?? Wh(this) ?? _g(this) ?? Dg(this) ?? k(`p`, {
        class: `ayuda-vacia`
      }, this.ayuda())
    }
    ayuda() {
      let e = this.e.esperando;
      return e?.k === `pokemon` ? z().enLugarDe(this.nombre(e.key), PRk().rotuloTexto(`volver`)) : e?.k === `objeto` ? z().quienLoLleva(z().clase[e.cual] ?? ``, PRk().rotuloTexto(`volver`)) : z().ayuda
    }
    cabecera() {
      let e = [...(this.entrada.origen === `entrenamiento` ? [`HOME`, K().entrenamiento] : Hd(this.entrada.origen)).map((x, i) => i > 0 && typeof x == `string` ? {
          texto: x,
          ir: () => this.salir()
        } : x), z().equipo],
        t = yf(this).length,
        n = Sc({
          miga: e,
          derecha: [...t > 0 ? [this.chipPendientes(t)] : [], this.chip.el, ...this.ctx.historia ? [k(`span`, {
            class: `chip-cab recursos caramelos`,
            "data-forma": `/ /`
          }, _(`caramelos`, this.ctx.historia.caramelos(), {
            escala: 2
          }))] : [], Cc(() => this.escape())]
        }),
        r = n.querySelector(`.der`);
      let prNuevo = prCopiaRival(this) ? prBotonCopiar(this) : Kg(this, () => this.selector.nuevo());
      return n.insertBefore(Gg(this, () => this.alternarSelector()), r), prNuevo && n.insertBefore(prNuevo, r), n
    }
    chipPendientes(e) {
      let t = k(`button`, {
        class: `chip-cab pendientes`,
        type: `button`,
        "data-forma": `/ /`,
        "data-foco": `pendientes`
      }, k(`i`, {
        class: `punto-guia`,
        "aria-hidden": `true`
      }), z().pendientes(e), T(`editor.pendiente`));
      return t.addEventListener(`click`, () => this.siguientePendiente()), t
    }
    guiaAlPintar() {
      let e = this.e.marca,
        t = e?.k === `movimiento` ? this.equipo().miembros[e.hueco]?.key : void 0;
      t && this.ctx.historia?.vioMovimientos(t);
      let n = yf(this)[0];
      n && JSON.stringify(n) !== JSON.stringify(e) && this.raiz.querySelector(`.tarjetas [data-foco="${CSS.escape(mf(n))}"]`)?.append(Sd())
    }
    avisoDelPie() {
      let e = this.ctx.aviso();
      return this.avisoPie ?? (e ? {
        tipo: `error`,
        texto: e
      } : null)
    }
    estadoDelChip() {
      let e = xi(this.guardados),
        t = this.ctx.guardado();
      this.chip.poner([`error`, `guardando`, `guardado`, `nada`].find(n => n === e || n === t) ?? `nada`)
    }
    pintar(e) {
      if (this.cerrada) return;
      let t = this.raiz.querySelector(`.panel .desliza`),
        n = t?.dataset.clave,
        r = t?.scrollTop ?? 0,
        h = document.activeElement,
        i = h instanceof HTMLElement && this.raiz.contains(h) ? h.dataset.foco : void 0;
      if (i) {
        let {
          left: x,
          top: y
        } = h.getBoundingClientRect();
        this.chosen = h.matches(`:focus-visible`) ? {
          foco: i,
          x,
          y
        } : null
      }
      this.estadoDelChip();
      let a = this.avisoDelPie(),
        o = this.ctx.lista(),
        s = uf(this.entrada.primario?.texto ?? z().listo, this.equipo().miembros.length);
      this.raiz.replaceChildren(_t({
        modo: `lectura`
      }), this.cabecera(), d_(this), this.panel(), Ig(this, {
        aviso: a,
        primario: s,
        alPrimario: () => this.primario(),
        alDeshacer: () => this.deshacer(),
        confirmandoSalida: this.e.confirmando?.k === `descartar`
      }), qg(this, this.selector) ?? prListaCopiar(this) ?? k(`span`, {
        hidden: ``
      }), ...this.evolucionAbierta ? [this.evolucionAbierta.el] : [], ...this.cartel ? [this.cartel.c.el] : []), this.raiz.querySelector(`.tarjetas`)?.__prRestaurar?.(), this.raiz.dataset.equipos = String(o.equipos.length), this.guiaAlPintar(), E(this.raiz), this.anclarCartel();
      let c = this.raiz.querySelector(`.panel .desliza`);
      c && c.dataset.clave === n && (c.scrollTop = r), nm(this.raiz);
      let l = e ?? i;
      l && this.raiz.querySelector(`[data-foco="${CSS.escape(l)}"]`)?.focus({
        preventScroll: !0
      }), this.backToChosen(), this.e.animar && (this.e = {
        ...this.e,
        animar: null
      })
    }
    // Keyboard and gamepad: the button of an order (equip, remove, level up) is off while it is saved, and may be gone afterwards.
    // The selection goes back to it, to the slot if it was REMOVE, or to the one nearest to where it was (the shop has prRecuperarFoco)
    backToChosen() {
      let c = this.chosen;
      if (!c || this.u.enviando.length > 0 || this.raiz.contains(document.activeElement)) return;
      this.chosen = null;
      let far = e => {
          let r = e.getBoundingClientRect();
          return Math.hypot(r.left - c.x, r.top - c.y)
        },
        slot = c.foco === `quitar-objeto` ? this.focoInicial() : c.foco,
        all = [...this.raiz.querySelectorAll(`button[data-foco]`)].filter(e => e.offsetParent !== null && !e.disabled);
      (all.find(e => e.dataset.foco === slot) ?? all.sort((e, t) => far(e) - far(t))[0])?.focus()
    }
  },
  O_ = null;

function k_(e, t, n) {
  O_?.soltar();
  let r = document.activeElement instanceof HTMLElement ? document.activeElement : null,
    i = [...e.children].filter(e => e instanceof HTMLElement);
  for (let e of i) e.inert = !0;
  let a = !0,
    o = () => {
      e.hidden || br(c.raiz)
    },
    s = () => {
      a && (a = !1, window.removeEventListener(`keydown`, l, !0), window.removeEventListener(`resize`, o), c.raiz.remove(), O_ === u && (O_ = null))
    },
    c = new D_(t, n, () => {
      s();
      for (let e of i) e.inert = !1;
      r?.isConnected && r.focus({
        preventScroll: !0
      })
    }),
    l = e => {
      if (!i.some(e => e.isConnected)) return u.soltar();
      e.stopImmediatePropagation(), c.teclado(e)
    },
    u = {
      soltar: () => {
        c.soltar(), s(), t.cerrar()
      }
    };
  return e.append(c.raiz), o(), c.mostrar(), document.fonts.ready.then(() => a && E(c.raiz)), window.addEventListener(`keydown`, l, !0), window.addEventListener(`resize`, o), O_ = u, u
}

function A_(e, t) {
  let n = fe(e.modo, e.inicio);
  return n.map((r, i) => ({
    entrenador: r.entrenador,
    nombre: window.PR_IDIOMA.t(`trainers.${r.entrenador}`),
    etapa: r.etapa,
    modo: e.modo,
    lider: Ke(r.entrenador),
    jefe: i === n.length - 1,
    ganado: e.enRun && i < e.paso,
    sigue: i === e.paso,
    vencido: dt(t.primerasVictorias, pt(r.entrenador)),
    indice: i,
    oculto: !!window.__PR_TORNEO?.es(e.modo) && window.__PR_TORNEO.oculto(e.modo, i)
  }))
}

function j_(e, t, n, r) {
  if (t.tipo !== `jugado` || t.resultado === void 0 || t.aviso) return {
    tipo: `fin`,
    por: `cortado`
  };
  if (t.resultado !== `ganaste`) return {
    tipo: `fin`,
    por: `perdio`
  };
  if (e.entrenador === e.lider) return {
    tipo: `fin`,
    por: e.lider === `azul` ? `campeon` : `medalla`
  };
  if (!n || !r) return {
    tipo: `esperar`
  };
  let i = Ee(n, r);
  return i.inicio !== e.inicio || i.paso <= e.paso ? {
    tipo: `esperar`
  } : {
    tipo: `siguiente`,
    proximo: i
  }
}

function M_(e, t, n) {
  return [...new Set([...t, ...n])].slice(0, s.roster)
}

function N_(e, t) {
  if (e.length <= 5) return {
    desde: 0,
    rivales: e
  };
  let n = Math.max(0, Math.min(t - 1, e.length - 5));
  return {
    desde: n,
    rivales: e.slice(n, n + 5)
  }
}
var P_ = `arena.recargaPorVersion`,
  F_ = 6e4,
  I_ = () => w().carga.versionNueva;

function L_(e, t) {
  return e === null || !Number.isFinite(e) || t - e >= F_ || t < e
}

function R_() {
  try {
    let e = sessionStorage.getItem(P_);
    return e === null ? null : Number(e)
  } catch {
    return null
  }
}

function z_() {
  let e = Date.now();
  if (!L_(R_(), e)) return !1;
  try {
    sessionStorage.setItem(P_, String(e))
  } catch {}
  return location.reload(), !0
}

function B_() {
  window.addEventListener(`vite:preloadError`, e => {
    window.PR_CONSOLA.warn(`versionNueva`, null, e.payload), z_()
  })
}
var V_ = 15e3,
  H_ = 8e3,
  U_ = 6e4;
async function W_(e) {
  let t = e.historia.socket;
  if (!t) return {
    tipo: `noSeAbrio`,
    texto: ju(`sinConexion`),
    motivo: `sinConexion`
  };
  e.cargando(v().carga.pidiendo);
  let n = await G_(e.arena);
  if (`texto` in n) return {
    tipo: `noSeAbrio`,
    texto: n.texto
  };
  if (!await e.historia.entregas.prepararPedido(V_)) {
    let e = t.abierto ? `sinRespuesta` : `sinConexion`;
    return {
      tipo: `noSeAbrio`,
      texto: ju(e),
      motivo: e
    }
  }
  let r = q_(e.historia.socket ?? t),
    i = await e.historia.pedir(e.pedido);
  if (!i.ok) return r.soltar(), {
    tipo: `noSeAbrio`,
    texto: ju(i.motivo),
    motivo: i.motivo
  };
  let a = await r.arranque();
  return a ? n.modulo.jugarPeleaLocal({
    historia: e.historia,
    pedido: e.pedido,
    arena: e.arena,
    sesion: n.sesion,
    arranque: a,
    ...e.alMontar ? {
      alMontar: e.alMontar
    } : {}
  }) : {
    tipo: `noSeAbrio`,
    texto: v().carga.noAbrio,
    motivo: `sinRespuesta`
  }
}
async function G_(e) {
  try {
    let [t, n] = await Promise.all([e.sesion(), S(() => import(`/js/game/local-fight.js`), __vite__mapDeps([433, 434, 1, 4, 435, 110, 422, 6, 436, 53, 437, 51, 438, 439, 440, 441, 442, 443]))]);
    return {
      sesion: t,
      modulo: n
    }
  } catch (e) {
    return window.PR_CONSOLA.error(`noArenaHistoria`, null, e), {
      texto: K_(e) ? I_() : v().carga.noArena
    }
  }
}

function K_(e) {
  let t = e instanceof Error ? e.message : String(e);
  return /dynamically imported module|Importing a module script failed|error loading dynamically/i.test(t)
}

function q_(e) {
  let t = null,
    n = null,
    r = !1,
    i, a = e.alMensaje(i => {
      if (i.t === `historiaArranque`) {
        if (r) return e.canalDeHistoria().mandar({
          t: `historiaAbandono`,
          pelea: i.pelea
        }), o();
        t = i, n?.(i)
      }
    }),
    o = () => {
      clearTimeout(i), a()
    };
  return {
    soltar: o,
    arranque: () => new Promise(e => {
      if (t) return o(), e(t);
      let a = setTimeout(() => {
        r = !0, i = setTimeout(o, U_), e(null)
      }, H_);
      n = t => {
        clearTimeout(a), o(), e(t)
      }
    })
  }
}

function J_(e) {
  return k(`span`, {
    class: `sello-bloqueado`
  }, A(`candado`, 1), k(`span`, {}, e))
}


function X_(e, t, n = 4) {
  return e - t - n < 0 ? `abajo` : `arriba`
}

function Z_(e, t, n, r = 960) {
  let i = e + t / 2;
  return i - n / 2 < 0 ? `izq` : i + n / 2 > r ? `der` : `centro`
}
var Q_ = 0;

function $_(e) {
  let t = e.closest(`.escenario`);
  if (!t) return {
    x: 0,
    y: 0,
    k: 1
  };
  let n = t.getBoundingClientRect();
  return {
    x: n.left,
    y: n.top,
    k: n.width / Math.max(1, t.offsetWidth) || 1
  }
}

// The "?" opens on focus only when the player moved there (arrows / Tab / gamepad, which sends the same keys);
// a focus the game sets by itself (entering a screen, after an action) leaves it closed
var prNavAyuda = -1e9;
addEventListener(`keydown`, e => {
  (PRk().es(e, `siguienteCampo`) || PRk().flecha(e)) && (prNavAyuda = performance.now())
}, !0);
// HELP key: the next "?" of the screen or of the box on top, opened
addEventListener(`keydown`, e => {
  if (e.repeat || !PRk().es(e, `ayuda`) || PRk().escribiendo(e) || document.querySelector(`.cuadro-mando .esperando`)) return;
  let t = [...To().querySelectorAll(`.signo-ayuda`)].filter(wo);
  if (!t.length) return;
  let n = t.indexOf(document.activeElement),
    r = t[(n + 1) % t.length];
  e.preventDefault(), e.stopImmediatePropagation(), n >= 0 && document.activeElement.blur(), prNavAyuda = performance.now(), r.focus({
    focusVisible: !0
  }), r.prAbrir?.()
}, !0);

function ev(e, t, n = {}) {
  let r = `ayuda-${++Q_}`,
    i = k(`span`, {
      class: `globo-ayuda ${n.lado??`arriba`} ${n.alinear??`centro`}`,
      role: `tooltip`,
      id: r
    }, t),
    a = k(`span`, {
      class: `con-ayuda`
    }, e, i);
  e.tabIndex < 0 && !(e instanceof HTMLButtonElement) && (e.tabIndex = 0), e.setAttribute(`aria-describedby`, [e.getAttribute(`aria-describedby`), r].filter(Boolean).join(` `));
  let o = () => {
      if (n.lado && n.alinear) return;
      let t = $_(a),
        r = e.getBoundingClientRect(),
        o = n.lado ?? X_((r.top - t.y) / t.k, i.offsetHeight),
        s = n.alinear ?? Z_((r.left - t.x) / t.k, r.width / t.k, i.offsetWidth);
      i.className = `globo-ayuda ${o} ${s}`
    },
    s = () => {
      o(), a.classList.add(`abierta`)
    },
    c = () => {
      a.classList.remove(`abierta`)
    };
  e.prAbrir = () => (a.classList.remove(`cerrada`), s());
  return e.addEventListener(`mouseenter`, () => {
    a.classList.remove(`cerrada`), o()
  }), e.addEventListener(`focus`, () => {
    performance.now() - prNavAyuda < 400 && s()
  }), e.addEventListener(`blur`, c), e.addEventListener(`pointerdown`, () => {
    a.dataset.yaEnfocado = String(document.activeElement === e)
  }), e.addEventListener(`click`, () => {
    if (a.dataset.yaEnfocado === `false`) return s();
    a.classList.contains(`abierta`) ? c() : s()
  }), e.addEventListener(`keydown`, e => {
    PRk().es(e, `volver`) && a.classList.contains(`abierta`) && (e.stopPropagation(), e.preventDefault(), c(), a.classList.add(`cerrada`))
  }), {
    el: a,
    abrir: s,
    cerrar: c
  }
}

function tv(e, t = {}) {
  return ev(k(`button`, {
    class: `signo-ayuda`,
    type: `button`,
    "aria-label": w().ayuda,
    "data-foco": `ayuda`
  }, `?`), e, t).el
}

var K = window.PR_IDIOMA.dicc("hub"),
  iv = window.PR_IDIOMA.dicc("hubCards");

function av(e, t) {
  let n = K().sigue;
  return e.tipo === `sinCuenta` ? {
    texto: n.pelear,
    accion: `conCuenta`
  } : e.tipo === `cargando` ? {
    texto: n.pelear,
    accion: null
  } : e.tipo === `empezar` ? {
    texto: n.elegirStarters(startersCount()),
    accion: `starters`
  } : t ? {
    texto: e.sigue.enRun ? n.continuar(e.sigue.proximo) : n.pelearContra((e.sigue.actual ?? e.sigue.rivales.at(-1))?.nombre ?? e.sigue.proximo),
    accion: `pelear`
  } : {
    texto: n.armarEquipo,
    accion: `armar`
  }
}

function ov(e, t) {
  let n = n => Math.round(Math.max(0, Math.min(n, e.jefe)) / e.jefe * t),
    r = n(e.equipo),
    i = n(e.listo);
  return {
    lleno: r,
    falta: Math.max(0, i - r),
    listo: i
  }
}
var sv = 200,
  cv = (e, t = ``) => k(`span`, {
    class: `etq ${t}`.trim()
  }, e),
  lv = () => k(`i`, {
    class: `sep-ruta`,
    "aria-hidden": `true`
  });

function uv(e) {
  let {
    boletos: t,
    oro: n
  } = g.ruta, r = e.tope - e.pagadosHoy, i = K().sigue, a = [cv(i.hoy), k(`b`, {
    class: `dato10${r<=Fu.avisoDelDia?` poco`:``}`
  }, String(e.pagadosHoy)), cv(i.conPremio(e.tope))], o = e.estado === `sinPremio` ? [cv(i.sinPremio)] : [_(`oro`, n.ganado, {
    delta: !0
  }), _(`boletos`, t.ganado, {
    delta: !0
  }), cv(i.ganando)], s = e.estado === `listo` ? [lv(), k(`span`, {
    class: `listo-ruta`
  }, A(`tilde`, 1), cv(i.listo))] : e.estado === `sigue` && e.convienen > 0 ? [lv(), cv(i.teConvienen), k(`b`, {
    class: `dato10 cian`
  }, `~${e.convienen}`), cv(i.mas)] : [], c = k(`div`, {
    class: `cinta-ruta${e.estado===`sigue`?``:` apagada`}`,
    "data-forma": `/ /`,
    role: `group`,
    "aria-label": i.combateDeRuta
  }, cv(i.ruta, `cian`), ...o, lv(), cv(i.jugaste), k(`b`, {
    class: `dato10`
  }, String(e.jugadas)), ...s, lv(), ...a);
  return k(`div`, {
    class: `fila-ruta`
  }, c)
}
var dv = () => K().sigue.ayudaDeRuta({
  oroGanado: g.ruta.oro.ganado,
  boletosGanados: g.ruta.boletos.ganado,
  oroPerdido: g.ruta.oro.perdido,
  boletosPerdidos: g.ruta.boletos.perdido,
  porDia: g.combatesQuePaganPorDia
});

function fv(e, t) {
  let n = ov(e, sv),
    r = k(`i`, {
      class: `lleno`
    });
  r.style.width = `${n.lleno*100/sv}%`;
  let i = k(`i`, {
    class: `falta`
  });
  i.style.left = `${n.lleno*100/sv}%`, i.style.width = `${n.falta*100/sv}%`;
  let a = k(`i`, {
    class: `listo`
  });
  a.style.left = `${n.listo*100/sv}%`;
  let o = k(`span`, {
    class: `barra-nivel`,
    role: `img`,
    "aria-label": K().sigue.barra(e.equipo, e.listo, t, e.jefe)
  }, r, i, a);
  return k(`div`, {
    class: `nivel-heroe`,
    "data-forma": `/8 /8`
  }, k(`span`, {
    class: `lado propio`
  }, cv(K().sigue.tuEquipo), k(`b`, {
    class: `dato20`
  }, String(e.equipo))), o, k(`span`, {
    class: `lado rival`
  }, k(`b`, {
    class: `dato20`
  }, String(e.jefe)), k(`span`, {
    class: `pila-listo`
  }, k(`span`, {
    class: `listo-txt`
  }, K().sigue.listoN(e.listo)), cv(t))))
}

function pv(e) {
  let t = e.consejo;
  return k(`p`, {
    class: `consejo-guia${t.mal?` mal`:t.accion?``:` quieto`}`
  }, t.accion ? A(`flecha`, 1) : null, t.texto, t.detalle ? k(`span`, {
    class: `gris`
  }, ` · ${t.detalle}`) : null)
}

function mv(e) {
  let PRi = Math.max(0, e.rivales.findIndex(e => e.estado === `sigue`)),
    PRr = e.rivales.length > 5 ? 2 : 3,
    PRd = Math.max(0, PRi - PRr),
    PRh = Math.min(e.rivales.length, PRi + PRr + 1),
    PRc = () => k(`span`, {
      class: `rival-sigue`,
      "data-estado": `falta`,
      "aria-hidden": `true`
    }, `…`);
  return k(`div`, {
    class: `escalera-sigue`
  }, PRd > 0 ? PRc() : null, ...e.rivales.slice(PRd, PRh).flatMap((e, t) => [t > 0 || PRd > 0 ? k(`i`, {
    "aria-hidden": `true`
  }, `›`) : null, k(`span`, {
    class: `rival-sigue`,
    "data-estado": e.estado
  }, e.estado === `ganado` ? A(`tilde`, 1) : null, k(`span`, {
    class: `nom-sigue`
  }, e.nombre), k(`small`, {}, e.nivel === null ? K().sigue.nivelDesconocido : K().sigue.nivel(e.nivel)))]), PRh < e.rivales.length ? k(`i`, {
    "aria-hidden": `true`
  }, `›`) : null, PRh < e.rivales.length ? PRc() : null)
}

function hv(e, t, n) {
  let r = K().sigue;
  if (e.tipo === `lista`) {
    let r = e.sigue,
      i = (r.actual ?? r.rivales.at(-1))?.nombre ?? r.proximo,
      a = r.enRun ? r.etiqueta : K().sigue.proximo(r.etiqueta, mr(r.tipo)),
      o = t && !r.enRun,
      PD = window.__PR_DEFENSA?.activa() && !r.enRun;
    PD && (i = window.__PR_DEFENSA.retador().nombre, a = window.__PR_DEFENSA.marca(), n = null);
    return [k(`span`, {
      class: `marca-ctx`,
      "data-forma": `/ /`
    }, a), k(`div`, {
      class: `titulo-heroe`
    }, k(`h2`, {
      class: `px24 txt-duro`
    }, i), n), r.enRun ? mv(r) : null, o ? uv(t.guia.ruta) : null, o && !PD && t.guia.nivel ? fv(t.guia.nivel, t.jefe) : null, t ? t.consejos?.length ? k(`div`, {
      class: `consejos-guia`
    }, ...t.consejos.map(e => pv({
      consejo: e
    }))) : pv(t) : null].filter(e => e !== null)
  }
  return e.tipo === `empezar` ? [k(`span`, {
    class: `marca-ctx`,
    "data-forma": `/ /`
  }, r.empeza), k(`h2`, {
    class: `px24 txt-duro`
  }, r.eligiTusStarters(startersCount())), k(`p`, {
    class: `regla-heroe`
  }, r.tresPokemon(startersCount()))] : e.tipo === `cargando` ? [k(`span`, {
    class: `marca-ctx`,
    "data-forma": `/ /`
  }, r.sigueMarca), k(`h2`, {
    class: `px24 txt-duro`
  }, `…`), k(`p`, {
    class: `regla-heroe`
  }, r.cargandoTuProgreso)] : [k(`span`, {
    class: `marca-ctx`,
    "data-forma": `/ /`
  }, r.gimnasios), k(`h2`, {
    class: `px24 txt-duro`
  }, r.ochoLideres), J_(K().bloqueo.conCuenta)]
}

function gv(e, t, n, r) {
  let PD = window.__PR_DEFENSA?.activa() && !(e.tipo === `lista` && e.sigue.enRun),
    i = av(e, t),
    a = {
      pelear: () => PD ? window.__PR_DEFENSA.pelear(r.ruta) : r.pelear(),
      armar: r.armar,
      starters: r.starters,
      conCuenta: () => r.explicar(`conCuenta`)
    },
    o = D(PD && i.accion === `pelear` ? window.__PR_DEFENSA.boton() : i.texto, () => i.accion ? a[i.accion]() : void 0, {
      rol: `primario`,
      grande: !0,
      tecla: i.accion ? `principal` : void 0,
      clase: `pelear-heroe`
    });
  o.dataset.foco = `pelear`, i.accion || (o.disabled = !0);
  // A starter above the level cap: the gym / League button stays off (the red line on the left says why)
  i.accion === `pelear` && !PD && n?.excedidos && (o.disabled = !0, o.querySelector(`.kbd`)?.remove());
  let s = e.tipo === `lista` || e.tipo === `sinCuenta`,
    c = e.tipo === `lista` && e.sigue.enRun,
    l = n?.guia.principal.k === `ruta`,
    u = s ? D([we(`boletos`), K().sigue.combateDeRuta], e.tipo === `sinCuenta` ? () => r.explicar(`conCuenta`) : r.ruta, {
      tecla: `hub.ruta`,
      clase: `ruta-heroe${l?` recomendada`:``}`
    }) : null;
  let PEP = e.tipo === `lista` && r.eventos && !c ? window.__PR_EVENTOS?.pendiente() : null,
    PEVhay = e.tipo === `lista` && r.eventos && (PEP || e.medallas?.campeon),
    PEVt = PEP ? PEP.titulo.toUpperCase() : q().despues.titulo,
    PEV = PEVhay ? D(PEVt, r.eventos, {
      rol: `primario`,
      grande: !0,
      tecla: PEP ? `principal` : `hub.desafios`,
      clase: `eventos-heroe`
    }) : null;
  PEV && (PEV.dataset.foco = `eventos`, c && (PEV.disabled = !0));
  PEP && (o.disabled = !0, o.classList.add(`cerrado-por-evento`), o.querySelector(`.kbd`)?.remove());
  return u && (u.dataset.foco = `ruta`, c && (u.disabled = !0), l && u.append(Sd())), k(`div`, {
    class: `acciones-heroe sombra`
    // ROUTE BATTLE on the left; the main one (gym, title defense…) in the center: it is the primary goal
  }, u, o, PEV)
}

function _v(e, t, n, r) {
  let i = e.tipo === `lista` ? D(K().sigue.verGimnasio, r.gimnasio, {
    chico: !0,
    tecla: `hub.gimnasio`,
    clase: `ver-gimnasio`
  }) : null;
  i && (i.dataset.foco = `gimnasio`);
  let orden = e.tipo === `lista` && e.sigue.enMedio && r.orden ? D(v().transicion.ordenDeSalida, r.orden, {
    chico: !0,
    tecla: `hub.orden`,
    clase: `ver-gimnasio ver-orden`
  }) : null;
  orden && (orden.dataset.foco = `orden`);
  let prD = e.tipo === `lista` && window.__PR_DEFENSA?.activa() && !e.sigue.enRun,
    a = e.tipo === `lista` ? [k(`div`, {
      class: `vs-propio`,
      "aria-hidden": `true`
    }, Vp(prD ? window.__PR_DEFENSA.retador().id : `rojo`, 2)), k(`span`, {
      class: `vs-heroe px32 txt-duro`,
      "aria-hidden": `true`
    }, K().vs), k(`div`, {
      class: `vs-jefe`,
      "aria-hidden": `true`
    }, Vp(prD ? `rojo` : e.sigue.jefe, 2, !0))] : [];
  let sec = k(`section`, {
    class: `heroe-hub`,
    "aria-label": K().sigue.loQueSigue
  }, k(`div`, {
    class: `textos-heroe`
  }, ...hv(e, n, i)), ...a, gv(e, t, n, r));
  return orden && (i?.isConnected || sec.contains(i)) && i.after(orden), sec
}
var vv = {
    fila: {
      w: 64,
      h: 72,
      piso: 6,
      escala: 2,
      arriba: 14
    },
    tira: {
      w: 40,
      h: 50,
      piso: 4,
      escala: 1,
      arriba: 10
    },
    mini: {
      w: 54,
      h: 44,
      piso: 2,
      escala: 1,
      arriba: 6
    }
  },
  yv = {
    fila: `/16 /16`,
    tira: `/12 /12`,
    mini: `/8 /8`
  };

// The type colour of a card; MissingNo. in a team slot takes that slot's type
function bv(e, t = f) {
  return (e.key === `missingno` && typeof e.puesto === `number` ? prTiposEditor(`missingno`, null, e.puesto) : e.tipos ?? t(e.key))[0]
}

function xv(e) {
  return k(`span`, {
    class: `fondo-cromo`,
    "data-forma": yv[e],
    "aria-hidden": `true`
  })
}

function Sv(e) {
  let t = xv(e);
  return e === `mini` ? [t] : [t, k(`span`, {
    class: `cabeza-cromo`,
    "data-forma": e === `tira` ? `/10 /` : `/14 /`,
    "aria-hidden": `true`
  })]
}

function Cv(e, t) {
  return k(`span`, {
    class: `nv-cromo`
  }, k(`small`, {}, w().nv), k(`b`, {
    class: t === `fila` ? `dato20` : `dato10`
  }, String(e)))
}

function wv(e, t, n = `frente`, r = !1) {
  return k(`span`, {
    class: `sprite-cromo`
  }, jp(typeof e === `object` && e ? prSpriteKey(e) : e, n, vv[t], r))
}

function Tv(e, t = {}) {
  let n = t.tam ?? `fila`,
    r = bv(e),
    i = t.extra?.some(Boolean) ? `group` : `img`;
  return k(`div`, {
    class: `cromo${t.marcado?` marcado`:``} ${t.clase??``}`.trim(),
    "data-tam": n,
    "data-tipo": r,
    role: i,
    "aria-label": w().nivelDe(e.nombre, e.nivel)
  }, ...Sv(n), wv(e, n, t.mirada, e.shiny === !0), n === `mini` ? null : k(`b`, {
    class: `nombre-cromo`
  }, e.nombre), Cv(e.nivel, n), ...t.extra ?? [])
}
var Ev = [`...X...`, `..XXX..`, `.XXXXX.`, `XXXXXXX`];

function Dv(e, t = {}) {
  let n = k(`div`, {
      class: `tira-equipo${t.soloLectura?` solo-lectura`:``}`,
      role: `group`,
      "aria-label": t.etiqueta ?? w().tira.tuEquipo
    }),
    r = e => {
      let r = Ov(n, document.activeElement);
      n.replaceChildren(...Rd(e, t.soloLectura).map(e => jv(e, t))), E(n), r && kv(n, r)?.focus({
        preventScroll: !0
      })
    };
  return r(e), {
    el: n,
    actualizar: r
  }
}

function Ov(e, t) {
  if (!(t instanceof HTMLElement) || !e.contains(t) || t === e) return null;
  let n = t.closest(`.titular`)?.dataset.slot ?? ``,
    r = t.classList[0] ?? ``;
  return `${n}|${r}|${(t.parentElement?[...t.parentElement.children].filter(e=>e.classList.contains(r)):[]).indexOf(t)}`
}

function kv(e, t) {
  let [n, r, i] = t.split(`|`), a = e.querySelector(`.titular[data-slot="${n}"]`);
  return a?.querySelectorAll(`.${r}`)[Number(i)] ?? a?.querySelector(`.retrato-tira`) ?? null
}

function Av(e, t, n, ...r) {
  if (!n) return k(`span`, {
    class: e,
    "aria-label": t,
    role: `img`
  }, ...r);
  let i = k(`button`, {
    class: e,
    type: `button`,
    "aria-label": t
  }, ...r);
  return i.addEventListener(`click`, n), i
}

function jv(e, t) {
  let n = e.pokemon,
    r = t.soloLectura || !t.alTocarPokemon ? void 0 : () => {
      n && h(n.key), t.alTocarPokemon?.(e.slot)
    },
    i = e.pokemon?.movimientos ? ` con-movs` : ``;
  if (!n) return k(`div`, {
    class: `titular cromo vacio${i}`,
    "data-slot": String(e.slot),
    "data-tam": `tira`
  }, xv(`tira`), Av(`retrato-tira`, (r !== void 0 ? w().tira.huecoLibreElegir : w().tira.huecoLibre)(e.slot + 1), r, k(`span`, {
    class: `mas-tira`
  }, r ? w().tira.elegir : w().tira.libre)));
  let a = `${w().nivelDe(n.nombre,n.nivel)}${r?w().tira.abrirEnEquipo:``}`;
  return k(`div`, {
    class: `titular cromo${i}`,
    "data-slot": String(e.slot),
    "data-tam": `tira`,
    "data-tipo": bv({ ...n, puesto: e.slot })
  }, ...Sv(`tira`), k(`b`, {
    class: `nombre-cromo`,
    "aria-hidden": `true`
  }, n.nombre), Cv(n.nivel, `tira`), Av(`retrato-tira`, a, r, wv({ ...n, puesto: e.slot }, `tira`, `frente`, n.shiny === !0)), k(`div`, {
    class: `fila-tira`
  }, e.subir ? Pv(Lv(e.slot, n, e.subir, t), n) : Nv(e.slot, n, t), Fv(e.slot, n, t)), n.movimientos ? Iv(e.slot, n, t) : null)
}
var Mv = e => e.movimientos && e.guia?.huecoLibre !== void 0 && e.movimientos[e.guia.huecoLibre] === null ? e.guia.huecoLibre : null;

function Nv(e, t, n) {
  let r = t.guia;
  if (!r?.texto || Mv(t) !== null) return null;
  let i = n.soloLectura || !n.alTocarMarca ? void 0 : () => n.alTocarMarca?.(e),
    a = Av(`marca-guia${r.principal?` principal`:``}`, `${t.nombre}: ${r.texto.toLowerCase()}`, i, k(`span`, {}, r.texto), r.principal ? Sd() : null);
  return a.dataset.forma = `/ /`, a
}

function Pv(e, t) {
  return t.guia?.enSubir && e.append(k(`i`, {
    class: `punto-guia`,
    "aria-hidden": `true`
  }), ...t.guia.principal ? [Sd()] : []), e
}

function Fv(e, t, n) {
  let r = (t, r) => {
    let i = r ? Yt(r) : void 0,
      a = t === `equipable` ? w().tira.sinObjeto : w().tira.sinBaya,
      o = n.soloLectura || !n.alTocarObjeto ? void 0 : () => n.alTocarObjeto?.(e, t),
      s = o ? i ? w().tira.cambiar(an(i)) : w().tira.equipar(a) : i ? an(i) : a;
    return Av(`obj-tira${i?``:` libre`}`, s, o, fg(i?.id, 1) ?? k(`span`, {
      class: `hueco-libre`,
      "aria-hidden": `true`
    }, t === `equipable` ? w().tira.objeto : w().tira.baya))
  };
  return k(`span`, {
    class: `objetos-tira`
  }, r(`equipable`, t.objeto), r(`baya`, t.baya))
}

function Iv(e, t, n) {
  let r = Mv(t);
  return k(`span`, {
    class: `movs-tira`
  }, ...(t.movimientos ?? []).map((i, a) => {
    let o = n.soloLectura || !n.alTocarMovimiento ? void 0 : () => n.alTocarMovimiento?.(e, a),
      s = !i && a === r,
      c = Av(`mov-tira${i?``:` libre`}${s?` guia`:``}`, i ? `${i.nombre}, ${mr(i.tipo)}` : w().tira.huecoLibre(a + 1), o, k(`span`, {}, i ? i.nombre : s ? w().tira.huecoLibreMarca : `—`), s && t.guia?.principal ? Sd() : null);
    return i && (c.dataset.tipo = i.tipo), c
  }))
}

function Lv(e, t, n, r) {
  return r.alSubir ? zv(e, t, n, r) : k(`span`, {
    class: `subir-tira marca`,
    role: `img`,
    "aria-label": w().tira.puedeSubir(t.nombre, n.hasta),
    "data-forma": `/ /`
  }, ...Rv(n))
}
var Rv = e => [tr(Ev, {
  X: `currentColor`
}, 1, `flecha-subir`), _(`caramelos`, -e.niveles, {
  delta: !0
})];

function zv(e, t, n, r) {
  let i = r.sesion ?? Vd,
    a = r.ahora ?? (() => performance.now()),
    o = he(),
    s = () => Rv(n),
    c = k(`button`, {
      class: `subir-tira`,
      type: `button`,
      "aria-label": zd(t.nombre, n),
      "data-forma": `/ /`
    }, ...s()),
    l, u = () => {
      o.desarmar(), c.classList.remove(`armado`), c.replaceChildren(...s()), E(c)
    };
  return c.addEventListener(`click`, () => {
    if (!c.classList.contains(`esperando`)) {
      if (i.necesitaConfirmar() && o.tocar(a()) === `armado`) c.classList.add(`armado`), c.replaceChildren(w().tira.seguro(n.hasta)), E(c), clearTimeout(l), l = setTimeout(u, 3e3);
      else {
        clearTimeout(l), i.confirmada(), c.classList.remove(`armado`), c.classList.add(`esperando`), c.setAttribute(`aria-busy`, `true`), c.replaceChildren(`…`), E(c);
        try {
          r.alSubir?.(e, n.niveles)
        } catch (e) {
          throw c.classList.remove(`esperando`), c.removeAttribute(`aria-busy`), u(), e
        }
      }
    }
  }), c
}
var Bv = (e, t = {}) => t.conMovimientos ? e : {
    ...e,
    titulares: e.titulares.map(e => e && {
      ...e,
      movimientos: void 0
    })
  },
  Vv = (e, t) => K().tuEquipo.sale(e.toUpperCase(), t + 1);

function Hv(e, t, n) {
  return e === `guardando` ? {
    tipo: `info`,
    texto: K().tuEquipo.guardando
  } : e === `guardado` ? {
    tipo: `ok`,
    texto: t === `equipo` ? K().tuEquipo.activoGuardado(n.toUpperCase()) : K().tuEquipo.ordenGuardado
  } : null
}
var Uv = 2e3,
  Wv = 160;

function Gv(e, t = ``) {
  return k(`span`, {
    class: `nota-tu-equipo ${t}`.trim(),
    "data-forma": `/ /`
  }, t === `ok` ? A(`tilde`, 1) : null, k(`span`, {}, e))
}

function Kv(e, t, n) {
  if (e.fijo || e.equipos < 2) return k(`span`, {
    class: `flecha-eq vacia`,
    "aria-hidden": `true`
  });
  let r = D(k(`span`, {
    class: `punta-flecha`,
    "aria-hidden": `true`
  }), () => n(t), {
    rol: `secundario`,
    etiqueta: t < 0 ? K().tuEquipo.anterior : K().tuEquipo.siguiente,
    clase: `flecha-eq ${t<0?`izq`:`der`}`
  });
  return r.dataset.forma = `/8 /8`, r.dataset.foco = t < 0 ? `equipo-anterior` : `equipo-siguiente`, r
}

function qv(e, t) {
  let n = e.equipos > 1 ? k(`span`, {
      class: `pips-eq`,
      role: `img`,
      "aria-label": K().tuEquipo.equipoNDeM(e.activo + 1, e.equipos)
    }, ...Array.from({
      length: e.equipos
    }, (t, n) => k(`i`, {
      class: n === e.activo ? `si` : ``
    })), k(`small`, {}, `${e.activo+1}/${e.equipos}`)) : null,
    r = D(K().tuEquipo.editar, t, {
      chico: !0,
      tecla: e.tecla ?? `editarEquipo`,
      clase: `editar-eq`
    });
  return r.dataset.foco = e.foco ?? `editar`, [k(`span`, {
    class: `ti`
  }, e.titulo ?? K().tuEquipo.titulo, e.favorito ? k(`span`, {
    class: `estrella-eq`,
    "aria-hidden": `true`
  }, A(`estrella`, 1)) : null), k(`span`, {
    class: `nom-eq`
  }, e.nombre.toUpperCase()), ...n ? [n] : [], e.fijo ? k(`span`, {
    class: `fijo-eq`
  }, K().tuEquipo.fijo) : r]
}

function Jv(e, t) {
  Ed(e, {
    tactil: !0,
    items: () => t.titulares(),
    puede: () => !t.actual().fijo && t.actual().estado !== null,
    ignorar: `.subir-tira, .obj-tira, .marca-guia, .flecha-eq`,
    alMover: (e, n) => {
      t.titulares().forEach((t, r) => {
        r === n && r !== e ? t.dataset.pasa = K().tuEquipo.pasaAl(e + 1) : delete t.dataset.pasa
      });
      let r = t.actual().estado?.titulares[e]?.nombre;
      if (n === null || !r) return t.decir(null);
      t.decir(Gv(n === e ? K().tuEquipo.soltarSobreOtro(PRk().rotuloTexto(`volver`)) : K().tuEquipo.soltar(Vv(r, n), PRk().rotuloTexto(`volver`))))
    },
    alSoltar: (e, n) => t.ordenar(e, n)
  }), e.addEventListener(`keydown`, e => {
    let PRd = PRk().es(e, `ordenAntes`) ? -1 : PRk().es(e, `ordenDespues`) ? 1 : 0;
    if (!PRd || t.actual().fijo) return;
    let n = Number((e.target instanceof HTMLElement ? e.target.closest(`.titular`) : null)?.dataset.slot),
      r = n + PRd;
    !Number.isInteger(n) || r < 0 || r >= (t.actual().estado?.titulares.length ?? 0) || (e.preventDefault(), e.stopPropagation(), t.ordenar(n, r))
  })
}

function Yv(e, t, n, r, i) {
  return t ? Dv(e, {
    soloLectura: !0,
    etiqueta: K().tuEquipo.fijoEtiqueta
  }) : Dv(e, {
    alTocarPokemon: e => n.editar({
      k: `pokemon`,
      hueco: e
    }),
    alTocarMovimiento: (e, t) => n.editar({
      k: `movimiento`,
      hueco: e,
      mov: t
    }),
    alTocarObjeto: (e, t) => n.editar({
      k: `objeto`,
      hueco: e,
      cual: t
    }),
    alSubir: r,
    alTocarMarca: e => {
      let t = i(e);
      t && n.editar(t)
    }
  })
}

// What the team strip shows, to know whether a repaint would change anything (the save status is handled apart)
function firmaDeTira(e) {
  try {
    return JSON.stringify({
      ...e,
      guardado: 0,
      etiqueta: K().tuEquipo.etiqueta
    })
  } catch {
    return null
  }
}

function Xv(e, t, n = {}) {
  let r = k(`div`, {
      class: `cab-tu-equipo`
    }),
    i = k(`div`, {
      class: `cuerpo-tu-equipo`
    }),
    a = k(`div`, {
      class: `avisos-tu-equipo`,
      "aria-live": `polite`
    }),
    o = k(`section`, {
      class: `tu-equipo${n.conMovimientos?` con-movimientos`:``}`,
      "aria-label": K().tuEquipo.etiqueta
    }, k(`span`, {
      class: `fondo-tu-equipo`,
      "data-forma": `/12 /12`,
      "aria-hidden": `true`
    }), r, i, a),
    s = e,
    c = null,
    l = !1,
    u = null,
    d = null,
    firmaTira = null,
    ultimoAviso = null,
    f, p = (e, t = 0) => {
      ultimoAviso = null, clearTimeout(f), a.replaceChildren(...e ? [e] : []), e && E(a), e && t > 0 && (f = setTimeout(() => a.replaceChildren(), t))
    },
    m = (e, n) => {
      l = !0, p(null), t.subir(e, n).then(e => {
        l = !1, e && p(vi({
          tipo: `error`,
          texto: e,
          alCerrar: () => void 0
        })), re(s, !0)
      })
    },
    ee = e => {
      s.fijo || s.equipos < 2 || (u = `equipo`, d = e, t.pasar(e))
    },
    h = (e, n) => {
      let r = s.estado?.titulares[e]?.nombre;
      u = `orden`, t.ordenar(e, n), r && p(Gv(Vv(r, n)), Uv), c?.t.el.querySelector(`.titular[data-slot="${n}"] .retrato-tira`)?.focus({
        preventScroll: !0
      })
    },
    te = e => {
      if (!u) return;
      let t = Hv(e.guardado, u, e.nombre);
      e.guardado !== `guardando` && (u = null), t && ultimoAviso !== t.texto + t.tipo && (p(Gv(t.texto, t.tipo), t.tipo === `ok` ? Uv : 0), ultimoAviso = t.texto + t.tipo)
    },
    ne = e => {
      if (d === null) return;
      let t = d > 0 ? `entra-der` : `entra-izq`;
      e.classList.add(t), setTimeout(() => e.classList.remove(t), Wv), d = null
    },
    re = (e, a = !1) => {
      // Same strip as the last paint (the screens repaint on every history / account change, several times per arrow click):
      // do not rebuild it (it flickered and restarted the slide-in); only refresh the saved/saving message.
      let fx = firmaDeTira(e);
      if (!a && !l && c && fx !== null && fx === firmaTira) return s = e, d = null, void te(e);
      s = e, (!l || a) && (firmaTira = fx, r.replaceChildren(...qv(e, () => t.editar(null))), e.estado ? (!c || c.fijo !== e.fijo ? c = {
        t: Yv(Bv(e.estado, n), e.fijo, t, m, e => s.focos?.[e] ?? null),
        fijo: e.fijo
      } : c.t.actualizar(Bv(e.estado, n)), i.replaceChildren(Kv(e, -1, ee), c.t.el, Kv(e, 1, ee)), ne(c.t.el)) : (c = null, i.replaceChildren(k(`p`, {
        class: `vacio-eq`
      }, e.vacio ?? `…`))), te(e), o.isConnected && E(o))
    };
  return Jv(i, {
    titulares: () => [...c?.t.el.querySelectorAll(`.titular`) ?? []],
    actual: () => s,
    decir: e => p(e),
    ordenar: h
  }), re(e), {
    el: o,
    pintar: e => re(e),
    pasar: ee
  }
}

function Zv(e, t, n, modo = `apagado`) {
  let r = k(`div`, {
    class: `escenario historia-c ${e}`
  }, _t({
    modo
  }), ...n.filter(e => e !== null));
  return Id(r, t), r
}
// By default with attacks (training). Victory/defeat passes { conMovimientos: false }
// for the hub's compact strip, without touching the rest.
function $v(e, t, n = {}) {
  if (!t) return null;
  let r = null,
    i = {
      conMovimientos: n.conMovimientos !== !1
    },
    a = () => r?.pintar(t.tira());
  return r = Xv(t.tira(), t.acciones({
    el: e,
    repintar: a
  }), i), e.append(r.el), e.classList.add(`con-tira`), a
}
var q = window.PR_IDIOMA.dicc("routes"),
  ey = [`rock`, `water`, `electric`, `grass`, `poison`, `psychic`, `fire`, `ground`, `ice`, `fighting`, `ghost`, `dragon`, `normal`],
  ty = e => be().medallas[e - 1] ?? null,
  ny = e => {
    let t = ty(e);
    return t ? be().medalla(t) : null
  },
  ry = e => {
    let t = be();
    return ny(e) ?? t.liga(t.deLaLiga[e - 1 - t.medallas.length] ?? ``)
  },
  iy = e => ey[e - 1] ?? `normal`,
  ay = e => e.etapa >= 13 ? null : iy(e.modo === 0 ? e.inicio : e.etapa),
  oy = e => De(qe[e]?.mapa || `estadio`).toUpperCase(),
  sy = De,
  cy = [`...XXXXX...`, `..XCCCCCX..`, `.XCWWCCCCX.`, `XCWWCCCCCCX`, `XCWCCCCCCCX`, `XCCCCWCCCCX`, `XCCCCCCCCCX`, `XCCCCCCCCCX`, `.XCCCCCCCX.`, `..XCCCCCX..`, `...XXXXX...`],
  ly = {
    X: `#0b0d12`,
    C: `currentColor`,
    W: `#f2f4f8`
  };

function uy(e, t, n = 1, r = ``) {
  let i = tr(cy, ly, n, `medalla-px ${t?`ganada`:`apagada`} ${r}`.trim());
  return i.dataset.tipo = iy(e), i.setAttribute(`role`, `img`), i.setAttribute(`aria-label`, `${ry(e)}${t?q().ficha.ariaGanada:``}`), i
}

function dy(e, t) {
  let n = (e, t) => (e >> t - 1 & 1) == 1;
  return Le({
    etapa: e.etapa,
    lider: e.lider,
    ganado: !0,
    yaLeGano: e.vencido,
    yaTeniaMedalla: n(t.medallas, e.etapa),
    yaLlego: n(t.llegadas, e.etapa),
    pagaHoy: !0
  })
}

function fy(e, t) {
  return k(`span`, {
    class: `premio-rival`,
    role: `group`,
    "aria-label": q().ficha.ganarlePaga
  }, _(`oro`, t.oro, {
    delta: !0
  }), t.boletos > 0 ? _(`boletos`, t.boletos, {
    delta: !0
  }) : null, t.caramelos > 0 ? _(`caramelos`, t.caramelos, {
    delta: !0
  }) : null, t.medalla && ny(e.etapa) ? k(`span`, {
    class: `medalla-premio`
  }, A(`medalla`, 1), ty(e.etapa) ?? ``) : null)
}
var py = {
  w: 30,
  h: 28,
  piso: 1,
  escala: 1,
  centrar: !0
};

function my(e, t, n) {
  if (!e) return n ? k(`span`, {
    class: `pk-rival oculto`,
    role: `img`,
    "aria-label": q().ficha.seVeAlEnfrentarlo
  }, k(`b`, {
    class: `dato10`
  }, `?`)) : k(`span`, {
    class: `cromo oculto`,
    "data-tam": `mini`,
    role: `img`,
    "aria-label": q().ficha.seVeAlEnfrentarlo
  }, xv(`mini`), k(`b`, {
    class: `dato20 incognita`
  }, `?`));
  let r = e.puesto === void 0 ? t.tipos(e.especie) : prTiposEditor(e.especie, t.tipos(e.especie), e.puesto);
  return n ? k(`span`, {
    class: `pk-rival${e.prohibido?` prohibido`:``}`,
    "data-tipo": r[0],
    role: `img`,
    "aria-label": q().ficha.pokemonDelRival(t.nombre(e.especie), e.nivel, window.PR_IDIOMA.unir(r.map(mr)))
  }, jp(e.foto ?? e.especie, `rival`, py, e.shiny === !0), k(`span`, {
    class: `nv-pk`
  }, k(`small`, {}, q().ficha.nv), k(`b`, {
    class: `dato10`
  }, String(e.nivel)))) : Tv({
    key: e.especie,
    nombre: t.nombre(e.especie),
    nivel: e.nivel,
    tipos: r
  }, {
    tam: `mini`,
    mirada: `rival`
  })
}

function hy(e) {
  // Tournaments: those you have not beaten yet, with "?"
  if (window.__PR_TORNEO?.es(e.modo)) return window.__PR_TORNEO.carta(e.modo, e.indice ?? 0);
  if (e.modo === 8 && window.__PR_ULTIMA) {
    let u = window.__PR_ULTIMA.carta(e.entrenador);
    if (u) return u
  }
  let t = qe[e.entrenador]?.equipo;
  if (!t) return [null, null, null, null, null, null];
  t = t.slice(0, window.__PR_EQUIPO?.saca(e.entrenador) ?? t.length);
  return e.entrenador === `azul` && !e.vencido ? t.map(() => null) : t
}

function gy(e, t) {
  let n = q().ficha;
  return e.ganado ? k(`span`, {
    class: `sello-rival ganado`,
    "data-forma": `/ /`
  }, A(`tilde`, 1), n.ganado) : e.sigue ? k(`span`, {
    class: `sello-rival sigue`,
    "data-forma": `/ /`
  }, n.sigue) : e.jefe ? k(`span`, {
    class: `sello-rival jefe`,
    "data-forma": `/ /`
  }, t ? n.meta : e.entrenador === `azul` ? n.campeon : n.lider) : null
}

function _y(e, t, n, r = {}) {
  let i = hy(e),
    a = q().ficha,
    o = me(e.entrenador) ?? e.entrenador,
    s = o.toUpperCase();
  return k(`div`, {
    class: `ficha-rival${e.sigue?` sigue`:``}${e.ganado?` ganado`:``}${e.jefe?` jefe`:``}${r.chica?` chica`:``}`,
    "data-tipo": iy(e.etapa),
    role: `group`,
    "aria-label": `${o}${e.sigue?a.ariaSigue:``}${e.ganado?a.ariaGanado:``}`
  }, k(`span`, {
    class: `fondo-ficha`,
    "data-forma": r.chica ? `/12 /12` : `/16 /16`,
    "aria-hidden": `true`
  }), k(`div`, {
    class: `figura-rival`,
    "aria-hidden": `true`
  }, Vp(e.entrenador, r.chica ? 1 : 2, !0)), k(`div`, {
    class: `cab-rival`
  }, k(`b`, {
    class: `dato10 nom-rival`
  }, s), gy(e, r.meta === !0)), k(`div`, {
    class: `equipo-rival`,
    "data-n": !r.chica && i.length > 3 ? String(i.length) : void 0
  }, ...i.map(e => my(e, n, r.chica === !0))), r.pago ? fy(e, r.pago) : null)
}
// NETWORK BATTLE: your own card, like a gym rival's (small): your trainer and your team, without seal or prize.
// The trainer looks to the right (towards the battle), unlike a rival's.
// e: trainer id, t: the name on top, r: {tipos, nombre} of each species
// n: [{especie, nivel, shiny, baya, equipable, prohibido}] (up to 6), in the order of the team (MissingNo.'s form);
//    without especie, an empty box
function prFichaPropia(e, t, n, r) {
  return k(`div`, {
    class: `ficha-rival chica ficha-propia`,
    role: `group`,
    "aria-label": t
  }, k(`span`, {
    class: `fondo-ficha`,
    "data-forma": `/12 /12`,
    "aria-hidden": `true`
  }), k(`div`, {
    class: `figura-rival`,
    "aria-hidden": `true`
  }, Vp(e, 1, !1)), k(`div`, {
    class: `cab-rival`
  }, k(`b`, {
    class: `dato10 nom-rival`
  }, String(t).toUpperCase())), k(`div`, {
    class: `equipo-rival`
  }, ...n.slice(0, 6).map((e, i) => e.especie ? my({
    ...e,
    puesto: i,
    foto: prClaveEditor(e.especie, i, e)
  }, r, !0) : k(`span`, {
    class: `pk-rival${e.prohibido?` prohibido`:``}`,
    "aria-hidden": `true`
  }))))
}
var {
    titulares: yy
  } = s;

function by(e, t) {
  return [...e.filter(e => t.includes(e)), ...t.filter(t => !e.includes(t))]
}

function xy(e, t, n) {
  if (n < 0 || n >= e.length) return {
    orden: [...e],
    marcado: t
  };
  if (t === null) return {
    orden: [...e],
    marcado: n
  };
  if (t === n) return {
    orden: [...e],
    marcado: null
  };
  let r = [...e];
  return [r[t], r[n]] = [r[n], r[t]], {
    orden: r,
    marcado: null
  }
}
var Sy = class {
  el;
  d;
  orden;
  marcado = null;
  plazo;
  lista = k(`div`, {
    class: `orden-transicion`,
    role: `group`
  });
  pie = k(`div`, {
    class: `pie-transicion sombra-chica`
  });
  // Notices of the order (whom to swap with, where it goes out): a badge on the container's top right edge
  dicho = k(`div`, {
    class: `dicho-transicion`,
    "aria-live": `polite`
  });
  recursos = k(`span`, {
    class: `chip-cab recursos`,
    "data-forma": `/ /`,
    role: `group`
  });
  constructor(e) {
    this.d = e, this.orden = by(e.titulares, e.run.roster.map(e => e.slot));
    let t = v().transicion,
      n = k(`div`, {
        class: `cab-transicion`
      }, k(`span`, {
        class: `marca-ctx`,
        "data-forma": `/ /`
      }, t.ganado(e.numero - 1, e.de)), k(`h2`, {
        class: `px24 txt-duro`
      }, t.leGanaste(e.vencido.toUpperCase())), k(`p`, {
        class: `se-abre`
      }, k(`b`, {}, t.sigue(e.numero, e.de))), e.premio === void 0 ? null : yt(e.premio)),
      r = k(`div`, {
        class: `sigue-transicion`
      }, _y(e.rival, e.numero - 1, e.especies)),
      // The order in a container like YOUR TEAM's, with its name in a badge on the top left edge
      i = k(`div`, {
        class: `equipo-transicion`
      }, k(`span`, {
        class: `fondo-tu-equipo`,
        "data-forma": `/12 /12`,
        "aria-hidden": `true`
      }), k(`span`, {
        class: `marca marca-orden`,
        "data-forma": `/ /`
      }, t.ordenDeSalida), this.dicho, this.lista);
    // What happens between battles: in a "?" next to the buttons, like on the gym screen
    this.ayuda = tv(`${pe(e.run.modo)}${t.tocaDos}`, {
      lado: `arriba`,
      alinear: `der`
    });
    // Like the gym screen: top bar (with the potions), darkened stadium with stripes and the band in the gym's color
    let cab = Sc({
      miga: [{
        texto: w().inicio,
        ir: () => this.d.salir(!0)
      }, {
        texto: q().miga.gimnasio,
        ir: () => this.d.salir()
      }, t.ordenDeSalida],
      derecha: [this.recursos, Cc(() => this.d.salir())]
    });
    this.el = Zv(`encuentro-transicion`, e.contexto, [ge(`banda-transicion`), cab, n, r, i, this.pie], `lectura`), this.lista.addEventListener(`pointerenter`, () => this.frenar()), this.pintar()
  }
  teclado(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (window.__PR_POCIONES_UI?.teclado(e)) return;
    if (PRk().es(e, `volver`) || PRk().es(e, `hub.gimnasio`)) return this.d.salir();
    let t = PRk().numero(e);
    if (t !== null && t >= 1 && t <= this.orden.length) return this.tocar(t - 1);
    if (PRk().es(e, `principal`) || PRk().es(e, `espacio`)) {
      if (e.target instanceof HTMLButtonElement && e.target.dataset.foco !== `primario`) return;
      e.preventDefault(), this.seguir()
    }
    go(this.el, e, e.target instanceof Element ? e.target : null) && e.preventDefault()
  }
  soltar() {
    this.plazo && clearTimeout(this.plazo), this.plazo = null
  }
  frenar() {
    this.plazo && (this.soltar(), this.el.classList.add(`frenada`))
  }
  seguir() {
    this.soltar(), this.d.seguir(this.orden.slice(0, Tb.lugares))
  }
  tocar(e) {
    this.frenar();
    let t = e => {
        let t = this.d.miembros.find(t => t.slot === this.orden[e]);
        return t ? this.d.especies.nombre(t.key).toUpperCase() : `?`
      },
      n = this.marcado;
    h(this.d.miembros.find(t => t.slot === this.orden[e])?.key);
    let r = xy(this.orden, this.marcado, e);
    this.orden = r.orden, this.marcado = r.marcado, r.marcado === null && n !== null && n !== e && this.d.ordenar?.(this.orden);
    let i = v().transicion;
    let dicho = r.marcado === null ? n !== null && n !== e ? i.saleNDicho(t(e), e + 1) : `` : i.tocaConQuien(t(e));
    this.dicho.replaceChildren(...dicho ? [Gv(dicho, r.marcado === null ? `ok` : ``)] : []), this.pintar(), this.lista.querySelector(`[data-lugar="${e}"]`)?.focus({
      preventScroll: !0
    })
  }
  pintar() {
    let e = v().transicion;
    this.recursos.replaceChildren(...PRbarra([`pociones`, `superpociones`, `hiperpociones`], this.d.estado?.() ?? null)), this.lista.setAttribute(`aria-label`, e.ordenDeSalida), this.lista.replaceChildren(...this.orden.map((e, t) => this.lugar(e, t)));
    let t = D(e.pelearContra(me(this.d.rival.entrenador).toUpperCase()), () => this.seguir(), {
      rol: `primario`,
      tecla: `principal`
    });
    t.dataset.foco = `primario`;
    let n = D(e.alGimnasio, () => this.d.salir(), {
      tecla: `hub.gimnasio`
    });
    n.dataset.foco = `gimnasio`;
    this.pie.replaceChildren(t, n, this.ayuda), this.el.isConnected && E(this.el)
  }
  lugar(e, t) {
    let n = this.d.miembros.find(t => t.slot === e),
      r = this.d.run.roster.find(t => t.slot === e)?.ps ?? 0,
      i = Me(r, this.d.run.modo),
      a = t < Tb.lugares,
      o = v().transicion,
      s = i ? mt(this.d.run.modo ?? 0) ? o.seDebilito : o.seDebilitoVuelve : a ? o.saleN(t + 1) : o.banco,
      c = k(`button`, {
        class: `lugar-transicion${this.marcado===t?` marcado`:``}${a?``:` banco`}`,
        type: `button`,
        "data-lugar": String(t),
        "data-foco": `lugar-${t}`,
        "data-forma": `/16 /16`,
        "aria-pressed": String(this.marcado === t),
        "aria-label": `${t+1}: ${n?this.d.especies.nombre(n.key):`?`}, ${o.deVida(r)}, ${s.toLowerCase()}`
      }, k(`b`, {
        class: `dato20 n-lugar`
      }, String(t + 1)), n ? Tv({
        key: n.key,
        puesto: t,
        nombre: this.d.especies.nombre(n.key),
        nivel: n.nivel
      }, {
        tam: `fila`,
        marcado: this.marcado === t
      }) : null, k(`span`, {
        class: `vida-lugar`
      }, yr(r, 100), k(`b`, {
        class: `dato10${i?` baja`:``}`
      }, `${r}%`)), k(`span`, {
        class: `nota-lugar${a&&!i?` sale`:``}`
      }, s));
    return c.addEventListener(`click`, () => this.tocar(t)), window.__PR_POCIONES_UI ? window.__PR_POCIONES_UI.fila(c, {
      slot: e,
      ps: r,
      frenar: () => this.frenar(),
      curado: n => {
        let i = this.d.run.roster.find(t => t.slot === e);
        i && (i.ps = n), this.pintar()
      }
    }) : c
  }
};

function Cy(e, t = ``) {
  return k(`h2`, {
    class: `${e.length>22?`px16`:`px24`} txt-duro ${t}`.trim()
  }, e)
}

function wy(e, t, n = null) {
  return e?.guia.nivel ? k(`div`, {
    class: `guia-final`
  }, n, fv(e.guia.nivel, e.jefe), t ? pv(e) : null) : null
}

function Ty(e, t, n, PRt = `hub.ruta`) {
  let r = t?.guia.principal.k === `ruta`,
    i = D([we(`boletos`), e], n, {
      tecla: PRt,
      clase: `ruta-final${r?` recomendada`:``}`
    });
  return r && i.append(Sd()), i
}

function Ey(e, t) {
  let n = D(e, t, {
    rol: `primario`,
    tecla: `principal`
  });
  return n.dataset.foco = `primario`, n
}
var Dy = class {
  el;
  d;
  constructor(e) {
    this.d = e;
    let t = v().final,
      n = `${t.notaDerrota}${He(e.premio)?t.yaEnTuCuenta:``}`,
      r = k(`div`, {
        class: `panel-final derrota`
      }, k(`span`, {
        class: `fondo-ficha`,
        "data-forma": `/24 /24`,
        "aria-hidden": `true`
      }), k(`div`, {
        class: `figura-final`,
        "aria-hidden": `true`
      }, Vp(e.rival.id, 2)), k(`span`, {
        class: `ti`
      }, t.combateDe(e.numero, e.de)), Cy(t.perdisteContra(e.rival.nombre.toUpperCase())), k(`p`, {
        class: `nota`
      }, n), yt(e.premio), wy(e.guia, !0), k(`div`, {
        class: `acciones-final sombra-chica`
      }, Ey(t.reintentar, () => e.reintentar()), Ty(t.combateDeRuta, e.guia, () => e.ruta()), D(t.gimnasio, () => e.volver(), {
        tecla: `volver`
      })));
    this.el = Zv(`encuentro-derrota`, e.contexto, [r]), $v(this.el, e.tira, {
      conMovimientos: !1
    })
  }
  teclado(e) {
    if (!(e.ctrlKey || e.altKey || e.metaKey)) {
      if (PRk().principal(e, () => this.d.reintentar())) return;
      if (PRk().es(e, `volver`)) return this.d.volver();
      if (PRk().es(e, `hub.ruta`)) return this.d.ruta();
      PRk().es(e, `editarEquipo`) && (e.preventDefault(), this.d.armar())
    }
  }
  soltar() {}
};

function Oy(e) {
  let t = v().final,
    n = e.rival?.nombre.toUpperCase();
  return e.resultado === `ganaste` ? n ? t.leGanasteA(n) : t.ganaste : e.resultado === `perdiste` ? n ? t.perdisteContra(n) : t.perdiste : e.resultado === `empate` ? t.empate : e.resultado === `pendiente` ? t.terminado : e.resultado === `noSeAbrio` ? t.noSeAbrio : t.cortado
}

function ky(e) {
  let t = e.aviso ?? (e.evento || e.premio?.sinPago ? null : v().final.notaRuta);
  return t ? k(`p`, {
    class: `nota`
  }, t) : null
}
var Ay = class {
    el;
    d;
    cafecito;
    constructor(e) {
      this.d = e;
      let t = e.resultado === `ganaste`,
        n = e.resultado !== `noSeAbrio`,
        r = this.listo,
        i = v().final,
        PD = window.__PR_DEFENSA?.activa(),
        a = e.evento ? (t ? Ey(i.continuar, () => e.salir()) : Ey(i.reintentar, () => e.otraVez())) : PD ? Ey(window.__PR_DEFENSA.boton(), () => window.__PR_DEFENSA.pelear(() => e.otraVez())) : r ? Ey(i.pelear(e.guia?.jefe ?? ``), () => e.pelear()) : Ey(n ? i.otraRuta : i.reintentar, () => e.otraVez()),
        o = !e.evento && (r || PD) ? Ty(i.otraRuta, null, () => e.otraVez()) : null,
        s = r && !PD ? k(`b`, {
          class: `listo-final`
        }, i.listoPara(e.guia?.jefe ?? ``)) : null,
        c = k(`div`, {
          class: `panel-final ${t?`victoria`:`derrota`}`
        }, k(`span`, {
          class: `fondo-ficha`,
          "data-forma": `/24 /24`,
          "aria-hidden": `true`
        }), e.evento?.pokemon ? k(`div`, {
          class: `figura-final legendario`,
          "aria-hidden": `true`
        }, Ep(e.evento.pokemon, `frente`, 4, 280, 132, 280)) : k(`div`, {
          class: `figura-final`,
          "aria-hidden": `true`
        }, ...(e.rival?.id ? [Vp(e.rival.id, 2), ...(e.rival.extra ?? []).map(t => Vp(t, 2))] : [])), k(`span`, {
          class: `ti`
        }, e.evento ? e.evento.evento : window.__PR_DEFENSA?.titulo() ?? i.combateDeRuta), Cy(Oy(e)), ky(e), n ? yt(e.premio) : null, n ? wy(e.guia, !1, s) : null, k(`div`, {
          class: `acciones-final sombra-chica`
        }, a, o, D(i.home, () => e.salir(), {
          tecla: `volver`
        })), t ? Je(`victoria`) : null, e.sinServidor ? Je(`servidor`) : null);
      this.cafecito = t ? ze(Qn({
        historia: !1,
        campeon: !1,
        nueva: !1
      })) : null, this.el = Zv(`${t?`encuentro-victoria`:`encuentro-derrota`} fin-de-ruta`, e.contexto, [c, this.cafecito?.el ?? null]), $v(this.el, e.tira, {
        conMovimientos: !1
      })
    }
    get listo() {
      return !this.d.evento && this.d.resultado !== `noSeAbrio` && this.d.guia?.guia.ruta.estado === `listo` && !this.d.guia?.excedidos
    }
    teclado(e) {
      if (!(e.ctrlKey || e.altKey || e.metaKey) && !ht(this.cafecito, e)) {
        if (PRk().principal(e, () => this.d.evento && this.d.resultado === `ganaste` ? this.d.salir() : this.listo ? this.d.pelear() : this.d.otraVez())) return;
        // ANOTHER ROUTE: only with its button (otherwise the main one already does it)
        if (PRk().es(e, `hub.ruta`) && this.el.querySelector(`.ruta-final`)) return this.d.otraVez();
        PRk().es(e, `volver`) && this.d.salir()
      }
    }
    soltar() {}
  },
  jy = {
    escala: 4,
    ancho: 280,
    alto: 132
  };

function My(e) {
  let t = v().final,
    n = e.nombre.toUpperCase();
  return e.resultado === `ganaste` ? e.revancha ? t.ganasteA(n) : t.esTuyo(n) : e.resultado === `perdiste` ? t.gano(n) : e.resultado === `empate` ? t.empate : e.resultado === `pendiente` ? t.terminado : e.resultado === `noSeAbrio` ? t.noSeAbrio : t.cortado
}

function Ny(e) {
  if (e.aviso) return e.aviso;
  let t = v().final;
  return e.resultado === `ganaste` ? e.revancha ? t.notaRevancha : t.notaTuyo : `${t.notaReintentar}${He(e.premio)?t.yaEnTuCuenta:``}`
}
var Py = class {
    el;
    d;
    cafecito;
    constructor(e) {
      this.d = e;
      let t = e.resultado === `ganaste`,
        {
          escala: n,
          ancho: r,
          alto: i
        } = jy,
        a = v().final,
        o = t ? [Ey(a.logros, () => e.logros()), D(a.home, () => e.salir(), {
          tecla: `volver`
        })] : [Ey(a.reintentar, () => e.reintentar()), D(a.logros, () => e.logros(), {
          tecla: `finCombate.logros`
        }), D(a.home, () => e.salir(), {
          tecla: `volver`
        })],
        s = k(`div`, {
          class: `panel-final ${t?`victoria`:`derrota`}`
        }, k(`span`, {
          class: `fondo-ficha`,
          "data-forma": `/24 /24`,
          "aria-hidden": `true`
        }), k(`div`, {
          class: `figura-final legendario`,
          "aria-hidden": `true`
        }, Ep(e.key, `frente`, n, r, i, r)), k(`span`, {
          class: `ti`
        }, a.encuentroEspecial), Cy(My(e)), k(`p`, {
          class: `nota`
        }, Ny(e)), e.resultado === `noSeAbrio` ? null : yt(e.premio), k(`div`, {
          class: `acciones-final sombra-chica`
        }, ...o), t ? Je(`victoria`) : null, e.sinServidor ? Je(`servidor`) : null);
      this.cafecito = t ? ze(Qn({
        historia: !1,
        campeon: !1,
        nueva: !1
      })) : null, this.el = Zv(`${t?`encuentro-victoria`:`encuentro-derrota`} fin-de-legendario`, e.contexto, [s, this.cafecito?.el ?? null]), $v(this.el, e.tira, {
        conMovimientos: !1
      })
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || ht(this.cafecito, e)) return;
      let t = this.d.resultado === `ganaste`;
      if (PRk().principal(e, () => t ? this.d.logros() : this.d.reintentar())) return;
      if (PRk().es(e, `volver`)) return this.d.salir();
      !t && PRk().es(e, `finCombate.logros`) && this.d.logros()
    }
    soltar() {}
  },
  Fy = 8;

function Iy(e, t) {
  let n = v().final,
    r = e.modo ?? 0;
  return r === 1 ? n.vueltaCompleta : r === 0 ? e.campeon ? n.campeon : t ? n.ganasteLa(ny(e.inicio) ?? be().medallaPorDefecto) : n.gimnasioOtraVez : n.desafioSuperado(Pe(r).nombre.toUpperCase())
}
var Ly = class {
    el;
    d;
    acciones = k(`div`, {
      class: `acciones-final sombra-chica`
    });
    repintarTira;
    cafecito;
    constructor(e) {
      this.d = e;
      let t = e.premio?.medalla === !0,
        n = k(`div`, {
          class: `panel-final victoria`
        }, k(`span`, {
          class: `fondo-ficha`,
          "data-forma": `/24 /24`,
          "aria-hidden": `true`
        }), this.escenaDeMedalla(), Cy(Iy(e, t)), yt(e.premio), this.tope(), this.seAbrio(t), this.acciones, Je(`victoria`));
      this.cafecito = ze(Qn({
        historia: (e.modo ?? 0) === 0,
        campeon: e.campeon,
        nueva: t,
        etapa: e.inicio
      })), this.el = Zv(`encuentro-victoria`, e.contexto, [n, this.cafecito?.el ?? null]), this.repintarTira = $v(this.el, e.tira, {
        conMovimientos: !1
      }), this.pintarAcciones()
    }
    pintarAcciones() {
      let e = this.d.quienSube(),
        t = v().final,
        n = Ey(this.d.siguiente ? t.siguiente(this.d.siguiente) : t.continuar, () => this.d.continuar()),
        r = D(t.subirDeNivel, () => this.subir(), {
          tecla: `editor.subir`
        }),
        i = $n(r, `motivo` in e ? e.motivo : null);
      this.acciones.replaceChildren(n, i.el, D(t.home, () => this.d.salir(), {
        tecla: `volver`
      })), this.el?.isConnected && E(this.acciones)
    }
    subir() {
      let e = this.d.quienSube();
      `slot` in e && this.d.subir(e.slot, () => {
        this.pintarAcciones(), this.repintarTira?.()
      })
    }
    teclado(e) {
      if (!(e.ctrlKey || e.altKey || e.metaKey) && !ht(this.cafecito, e)) {
        if (PRk().principal(e, () => this.d.continuar())) return;
        if (PRk().es(e, `volver`)) return this.d.salir();
        PRk().es(e, `editor.subir`) && this.subir()
      }
    }
    soltar() {}
    escenaDeMedalla() {
      let e = this.d.campeon ? Array.from({
        length: 5
      }, (e, t) => uy(ke + t, !0, 3, `grande`)) : [uy(this.d.inicio, !0, 6, `grande`)];
      return k(`div`, {
        class: `escena-medalla${this.d.campeon?` liga`:``}`,
        "aria-hidden": `true`
      }, k(`span`, {
        class: `rayos`
      }), ...Array.from({
        length: Fy
      }, (e, t) => k(`i`, {
        class: `destello d${t}`
      })), k(`div`, {
        class: `medallas-ganadas`
      }, ...e))
    }
    seAbrio(e) {
      let t = this.d.campeon ? Ie : this.d.inicio;
      if (!e || (this.d.modo ?? 0) !== 0) return null;
      let n = ve(t, sy, !1);
      return n ? k(`p`, {
        class: `se-abrio`
      }, k(`b`, {}, v().final.seAbrio), n) : null
    }
    tope() {
      let {
        antes: e,
        despues: t
      } = this.d.tope;
      return t <= e ? null : k(`div`, {
        class: `tope-nuevo`
      }, k(`span`, {
        class: `ti`
      }, v().final.topeDeNivel), k(`b`, {
        class: `dato30`
      }, `${e} → ${t}`))
    }
  },
  Ry = Ie - 8 - 1;

function zy(e) {
  let t = e => e.progreso >= e.meta;
  return {
    paraReclamar: [...e.misiones, ...e.logros].filter(e => t(e) && !e.reclamada).length,
    soloLogros: !e.misiones.some(e => t(e) && !e.reclamada) && e.logros.some(e => t(e) && !e.reclamada),
    logros: e.logros.filter(t).length + e.legendarios.filter(e => e.estado === `vencido`).length,
    deLogros: e.logros.length + e.legendarios.length
  }
}

function By(e) {
  let t = Math.min(e, 8),
    n = e - 8;
  return {
    kanto: t,
    altoMando: n > 0 ? Math.min(n, Ry) : null,
    campeon: e >= Ie
  }
}
// Tournament guests (e.g. karate fighter) are not in qe: no fixed team → null level
var Vy = e => {
  let t = qe[e]?.equipo;
  return t?.length ? Math.max(...t.map(e => e.nivel)) : null
};

// Level shown by the hub: gym = fixed card; Last = 100; tournament = your highest starter
function nivelSigueHub(e, t, n) {
  if (window.__PR_TORNEO?.es(e)) {
    let r = t?.torneo?.pasos?.find(e => e.nivel);
    if (r?.nivel) return r.nivel;
    let i = n?.equipos?.equipos?.[n.equipos.activo || 0]?.lugares || [],
      a = 5;
    for (let e of i) {
      let t = n?.coleccion?.find(t => t.slot === e);
      t?.nivel > a && (a = t.nivel)
    }
    return a
  }
  return e === 8 ? 100 : null
}

function Hy(e, t, n = null) {
  let r = Ee(e, t),
    i = nivelSigueHub(r.modo, t, n),
    a = A_(r, e).map(e => ({
      entrenador: e.entrenador,
      nombre: (me(e.entrenador) ?? e.entrenador).toUpperCase(),
      nivel: e.entrenador === `azul` && !e.vencido ? null : i ?? Vy(e.entrenador),
      estado: e.ganado ? `ganado` : e.sigue ? `sigue` : `falta`
    })),
    o = r.inicio <= 8,
    pT = !!window.__PR_TORNEO?.es(r.modo),
    s = o && !pT ? null : a.find(e => e.estado === `sigue`) ?? null,
    c = o && !pT ? null : A_(r, e).find(e => e.sigue)?.etapa,
    l = s?.entrenador ?? a.at(-1)?.entrenador ?? r.lider,
    u = be().delHub,
    d = r.enRun ? u.encuentroEnCurso(r.paso + 1, r.pasos) : o ? u.gimnasio(r.inicio, 8) : u.altoMandoYCampeon,
    f = o ? ny(r.inicio) : null;
  return {
    etiqueta: d,
    titulo: o ? `${a.at(-1)?.nombre??``}${f?` · ${f}`:``}` : tt(r.etapa),
    jefe: l,
    proximo: r.nombre.toUpperCase(),
    rivales: a,
    actual: s,
    enRun: r.enRun,
    // Between two battles of the encounter: home offers SEND-OUT ORDER
    enMedio: !!r.enRun && r.paso > 0,
    tipo: iy(c ?? r.inicio)
  }
}

function Uy(e, t) {
  if (e === `apagada` || e === `invitado`) return {
    tipo: `sinCuenta`
  };
  if (e !== `lista` || !t?.cargada) return {
    tipo: `cargando`
  };
  let n = t.progreso;
  return n ? {
    tipo: `lista`,
    resumen: Oe(n),
    tenidas: Cu(t.coleccion).filter(e => e !== 1e3).length + (window.__PR_MEGAS?.vistas().length ?? 0),
    totalDex: window.__PR_POKEDEX?.completa?.() ? prTotalDex() : 151 + Cu(t.coleccion).filter(e => e > 151 && e !== 1e3).length + (window.__PR_MEGAS?.vistas().length ?? 0),
    sigue: Hy(n, t.run, t),
    medallas: By(ot(n.medallas)),
    // NEW GAME + rounds (local-server.js nuevaPartidaPlus): the lab, training and shop items are open from the start
    newGamePlus: n.newGamePlus || 0,
    pago: Te(n),
    misiones: t.misiones ? zy(t.misiones) : null
  } : {
    tipo: `empezar`
  }
}
var Wy = 4;

function Gy(e, t, n, r, i) {
  let a = $e(n.medallas);
  return {
    caramelos: n.caramelos,
    titulares: e.map(e => {
      let n = t.find(t => t.slot === e);
      return n ? {
        key: n.key,
        nombre: r(n.key),
        nivel: n.nivel,
        tope: a,
        movimientos: Array.from({
          length: Wy
        }, (e, t) => n.movimientos[t] ? i(n.movimientos[t]) : null),
        ...n.equipable ? {
          objeto: n.equipable
        } : {},
        ...n.baya ? {
          baya: n.baya
        } : {},
        ...window.__PR_BRILLA?.(n) ? {
          shiny: !0
        } : {}
      } : null
    })
  }
}

function Ky(e) {
  let t = new Map;
  for (let n of [...e].sort((e, t) => e.slot - t.slot)) {
    let e = t.get(n.key);
    (!e || n.nivel > e.nivel) && t.set(n.key, n)
  }
  return t
}

function qy(e, t, n = () => void 0) {
  let r = e.lugares.flatMap(e => {
    let r = t instanceof Map ? t.get(e) : t.find(t => t.slot === e);
    return r ? [{
      key: r.key,
      movimientos: [...n(e) ?? r.movimientos],
      lugar: e
    }] : []
  });
  return {
    nombre: e.nombre,
    miembros: r
  }
}

function Jy(e, t) {
  let n = Ky(t),
    r = new Set(t.map(e => e.slot)),
    i = e.miembros.flatMap(e => {
      let t = e.lugar !== void 0 && r.has(e.lugar) ? e.lugar : n.get(e.key)?.slot;
      return t === void 0 ? [] : [t]
    });
  return i.filter((e, t) => i.indexOf(e) === t)
}

function Yy(e, t, n) {
  let m = new Map;
  for (let x of t) m.has(x.slot) || m.set(x.slot, x);
  return wa({
    equipos: e.equipos.map(e => qy(e, m, n)),
    activo: e.activo
  }, e.favoritos)
}

function Xy(e, t) {
  return {
    equipos: e.equipos.map((e, n) => ({
      nombre: Oa(e.nombre) || `${I.prefijo} ${n+1}`,
      lugares: Jy(e, t)
    })),
    activo: e.activo,
    favoritos: [...e.favoritos ?? []]
  }
}

function Zy(e, t) {
  let n = n => {
    let r = t(n);
    return r && e.esEspecie(n) ? Rh(r, e) : []
  };
  return {
    esEspecie: n => e.esEspecie(n) && t(n) !== void 0,
    legalesDe: n,
    porDefecto: t => Ue(e, t).filter(e => n(t).includes(e)),
    ...e.basicosDe ? {
      basicosDe: t => e.basicosDe?.(t) ?? []
    } : {},
    huecosDe: e => at(t(e)?.nivel ?? 1),
    setDe: e => t(e)?.movimientos ?? []
  }
}

function Qy(e, t) {
  return t ? zh(t, e) : new Map
}

function $y(e, t) {
  let n = gt(e);
  return t && Number.isFinite(n) && n > t.nivel ? n : void 0
}

function eb(e, t, n, r = () => void 0) {
  let i = t.miembros.find(t => t.key === e)?.lugar,
    a = (i === void 0 ? void 0 : n.find(t => t.slot === i && t.key === e)) ?? Ky(n).get(e),
    o = a ? r(a.slot) : void 0;
  return a && o ? {
    ...a,
    movimientos: o
  } : a
}

function tb(e, t, n = () => void 0) {
  return e.miembros.flatMap(r => {
    let i = eb(r.key, e, t, n);
    return i ? r.movimientos.length === i.movimientos.length && r.movimientos.every((e, t) => e === i.movimientos[t]) ? [] : [
      [i.slot, r.movimientos]
    ] : []
  })
}

function nb(e, t) {
  if (!t) return [...e];
  let n = new Set(t.roster.map(e => e.slot)),
    r = e.filter(e => n.has(e)),
    i = [...t.roster].sort((e, t) => t.ps - e.ps).map(e => e.slot);
  return [...r, ...i.filter(e => !r.includes(e))].slice(0, F.maxMiembros)
}
var rb = e => e.flatMap(e => {
  let t = e.cantidad > 0 ? Yt(e.objeto) : void 0;
  return t ? [{
    objeto: t.id,
    nombre: an(t),
    clase: t.clase
  }] : []
});

function ib(e) {
  return e.titulares.flatMap((t, n) => t ? [{
    hueco: n,
    nombre: e.nombre(t.key),
    nivel: t.nivel,
    movimientos: t.key === `ditto` ? 4 : t.movimientos.length,
    nuevos: $u(e.learnset(t), t.movimientos, e.visto(t.slot), t.nivel),
    evoluciona: e.evoluciona(t),
    conEquipable: t.equipable !== void 0,
    conBaya: t.baya !== void 0,
    equipable: t.equipable,
    baya: t.baya,
    miembro: t,
    sirve: o => prSirveA(o, t, n, e.manifest)
  }] : [])
}

function ab(e) {
  let t = e.progreso,
    n = e.sigue.actual ?? e.sigue.rivales.at(-1);
  return {
    titulares: ib(e),
    enRun: e.enRun,
    jefe: {
      nombre: n?.nombre ?? e.sigue.proximo,
      nivel: n?.nivel ?? null
    },
    tope: $e(t.medallas),
    caramelos: t.caramelos,
    oro: t.oro,
    boletos: t.boletos,
    precioCaramelo: Se(t.caramelosComprados ?? 0),
    inventario: rb(prOneTera(e.inventario, e.titulares)),
    pagadosHoy: t.pagadosHoy ?? 0,
    rutas: t.rutas ?? 0,
    misionesParaReclamar: e.misionesParaReclamar
  }
}
var ob = (e, t, n) => `${e} ${e===1?t:n}`;

function sb(e, t, n) {
  let r = `hueco` in e ? t.titulares.find(t => t.hueco === e.hueco) : void 0;
  if (!r) return null;
  let i = L().guia;
  switch (e.k) {
    case `huecoLibre`:
      return {
        texto: i.huecoLibreMarca, principal: n, foco: {
          k: `movimiento`,
          hueco: r.hueco,
          mov: r.movimientos
        }, enSubir: !1, huecoLibre: r.movimientos
      };
    case `movimientoNuevo`:
      return {
        // Short on purpose ("+55 MOVES"): the long text got cut on the team cards
        texto: z().tarjeta.masMovimientos(e.n), principal: n, foco: {
          k: `movimiento`,
          hueco: r.hueco,
          mov: 0
        }, enSubir: !1
      };
    case `evolucion`:
      return {
        texto: i.puedeEvolucionar, principal: n, foco: {
          k: `pokemon`,
          hueco: r.hueco
        }, enSubir: !1
      };
    case `subir`:
      return {
        texto: null, principal: n, foco: null, enSubir: !0
      };
    case `equipar`: {
      let i = `objetoNombre` in e ? {
        nombre: e.objetoNombre,
        clase: e.cual
      } : t.inventario.find(e => e.clase === `baya` ? !r.conBaya : e.clase === `equipable` && !r.conEquipable);
      return !i || i.clase === `evolucion` ? null : {
        texto: !r.conBaya && !r.conEquipable ? L().guia.equiparCorto : !r.conBaya ? L().guia.equiparBaya : L().guia.equiparObjeto,
        principal: n,
        foco: {
          k: `objeto`,
          hueco: r.hueco,
          cual: i.clase
        },
        enSubir: !1
      }
    }
    default:
      return null
  }
}

function cb(e, t, n) {
  // One short mark per Pokémon, so it fits on the card. The old path kept only the first
  // (the main tip) plus up to 3 other marks, and equipping was a single mark.
  let r = Array.from({
      length: n
    }, () => null);
  if (t.enRun) return r;
  let i = e.nivel,
    a = i !== null && i.equipo >= i.listo,
    usadosBaya = new Map,
    usadosEquipo = new Map,
    ob,
    s;
  for (let c of t.titulares) {
    if (c.hueco >= n || r[c.hueco]) continue;
    let l = at(c.nivel) > c.movimientos ? {
      k: `huecoLibre`,
      hueco: c.hueco
    } : c.nuevos > 0 ? {
      k: `movimientoNuevo`,
      hueco: c.hueco,
      n: c.nuevos
    } : c.evoluciona ? {
      k: `evolucion`,
      hueco: c.hueco
    } : !c.conBaya && (ob = prMejorObjeto(t.inventario, c, `baya`, usadosBaya)) ? {
      k: `equipar`,
      hueco: c.hueco,
      cual: `baya`,
      objeto: ob.objeto,
      objetoNombre: prNombreObjeto(ob),
      nombre: c.nombre
    } : !c.conEquipable && (s = prMejorObjeto(t.inventario, c, `equipable`, usadosEquipo)) ? {
      k: `equipar`,
      hueco: c.hueco,
      cual: s.clase,
      objeto: s.objeto,
      objetoNombre: prNombreObjeto(s),
      nombre: c.nombre
    } : !a && t.caramelos > 0 && c.nivel < t.tope ? {
      k: `subir`,
      hueco: c.hueco
    } : null;
    l && (r[c.hueco] = sb(l, t, !1))
  }
  return r
}
var lb = (e, t) => {
  let n = Yu(e).find(e => e.k === t);
  return n && `n` in n ? n.n : 0
};

// Gym and League fights: a starter above the level cap of your badges (e.g. a legendary caught at 50 before a gym
// capped at 40) cannot fight. The Champion is free, and a run already started keeps its team.
function prExcedidos(e) {
  if (e.enRun || By(ot(e.progreso.medallas)).campeon) return [];
  let t = $e(e.progreso.medallas),
    n = e.titulares.filter(n => n && n.nivel > t).map(n => e.nombre(n.key).toUpperCase());
  // One line however many there are: "DRAGONITE AND 5 MORE CAN'T FIGHT…"
  return n.length === 0 ? [] : [n.length === 1 ? L().guia.superaTope(t, n[0]) : L().guia.superaTopeVarios(t, n[0], n.length - 1)]
}
// Hub hints: at most this many lines; past that, the last one says "AND N MORE" (the list does not fit)
var prMaxConsejos = 11;

function prRecortarConsejos(e) {
  return e.length <= prMaxConsejos ? e : [...e.slice(0, prMaxConsejos - 1), {
    texto: L().cartel.mas(e.length - prMaxConsejos + 1),
    accion: !0
  }]
}

function ub(e) {
  let t = ab(e),
    n = Ju(t),
    PX = prExcedidos(e),
    r = e.progreso,
    i = ed({
      medallas: r.medallas,
      // PLAY a route battle: any story battle played counts, won or lost (rutas counts only the won route battles)
      rutas: Math.max(e.combates ?? 0, r.rutas ?? 0),
      tiradas: e.tiradas ?? 0,
      levelUps: e.levelUps ?? null,
      caramelosComprados: r.caramelosComprados ?? 0,
      coleccion: e.coleccion.map(e => ({
        slot: e.slot,
        nivel: e.nivel
      }))
    });
  return {
    guia: n,
    consejo: Xu(n, t.jefe.nombre),
    consejos: prRecortarConsejos([...PX.map(e => ({
      texto: e,
      accion: !0,
      mal: !0
    })), ...prConsejosHub(t)]),
    excedidos: PX.length,
    jefe: t.jefe.nombre.toUpperCase(),
    tira: cb(n, t, e.titulares.length),
    tiradas: lb(n.marcas, `tiradas`),
    misiones: lb(n.marcas, `misiones`),
    pasos: i,
    resaltado: i ? td(i, n.principal) : null
  }
}

function db(e, t) {
  if (!t || !e.estado || e.fijo) return e;
  let n = e.estado.titulares.map((e, n) => {
    let r = t.tira[n];
    return e && r ? {
      ...e,
      guia: {
        texto: r.texto,
        principal: r.principal,
        enSubir: r.enSubir,
        ...r.huecoLibre === void 0 ? {} : {
          huecoLibre: r.huecoLibre
        }
      }
    } : e
  });
  return {
    ...e,
    estado: {
      ...e.estado,
      titulares: n
    },
    focos: t.tira.map(e => e?.foco ?? null)
  }
}
var {
  titulares: fb
} = s;

function pb(e, t = Tb.lugares) {
  return {
    ...e,
    titulares: Array.from({
      length: t
    }, (t, n) => e.titulares[n] ?? null)
  }
}

function mb(e) {
  let t = e.equipos.cuenta.actual(),
    n = t?.equipos[t.activo]?.lugares ?? [],
    r = e.historia.estado?.run ?? null;
  return r ? nb(n, r) : [...n]
}

// Team strip right after the arrows: the collection still has the attacks of the team the server has active
// (it loads the new team's set when it answers). While the team shown is not the server's active one, take
// attacks / item / berry from that team's set (the server sends them in `equipos[].sets`), so the strip is
// right at the same instant (no flicker). Without sets (a new team) nothing changes and `repintarAlGuardar` repaints.
function ponerSetsDelEquipo(e, t, n) {
  let r = t?.equipos[t.activo],
    i = r && n ? n.equipos.find(e => e.nombre === r.nombre)?.sets : null;
  return !i || t.activo === n.activo && !n.predicho ? e : e.map(e => {
    let t = i[e.slot];
    if (!t || !r.lugares.includes(e.slot)) return e;
    let n = {
      ...e
    };
    return Array.isArray(t.movimientos) && t.movimientos.length > 0 && (n.movimientos = Vc(t.movimientos)), t.objeto !== void 0 && (t.objeto === null ? delete n.equipable : n.equipable = t.objeto), t.baya !== void 0 && (t.baya === null ? delete n.baya : n.baya = t.baya), n
  })
}

function hb(e) {
  let t = e.equipos.cuenta.actual(),
    n = t?.equipos[t.activo]?.nombre ?? L().equipo.miEquipo,
    r = e.historia.estado;
  return !r?.cargada || !r.progreso ? {
    nombre: n,
    estado: null,
    vacio: L().equipo.cargando,
    fijo: !1,
    equipos: 0,
    activo: 0
  } : db({
    nombre: n,
    estado: pb(Gy(mb(e), ponerSetsDelEquipo(e.equipos.miembros(), t, e.historia.estado?.equipos), r.progreso, e.nombre, t => {
      let n = e.manifest.movimientos[t];
      return n ? {
        nombre: nn(t),
        tipo: n.tipo
      } : null
    })),
    fijo: r.run !== null,
    equipos: t?.equipos.length ?? 0,
    activo: t?.activo ?? 0,
    favorito: !!t && ya(t.favoritos, t.equipos.length).includes(t.activo),
    guardado: e.equipos.cuenta.guardado
  }, e.guia())
}

function gb(e, t, n, r, i) {
  let a = e.equipos.miembros().find(e => e.slot === r),
    o = a ? e.equipos.ataques.alSubir(i, a) : null,
    s = t.el.querySelector(`.tu-equipo .titular[data-slot="${n}"]`);
  if (!o || !s || !a) return;
  let c = Md(_d(o, e.nombre, t => {
    let n = e.manifest.movimientos[t];
    return n ? {
      nombre: nn(t),
      tipo: n.tipo
    } : void 0
  }), {
    ver: () => void e.abrir({
      k: `movimiento`,
      hueco: n,
      mov: gd(a)
    })
  });
  t.el.append(c.el), E(c.el), Pd(c.el, s, t.el)
}

function _b(e, t) {
  return {
    editar: t => void e.abrir(t),
    subir: async (n, r) => {
      let i = mb(e)[n];
      if (i === void 0) return L().equipo.yaNoEsta;
      let a = e.equipos.miembros().find(e => e.slot === i),
        o = await e.historia.pedir({
          t: `historiaSubir`,
          slot: i,
          niveles: r,
          evolucionar: !1
        });
      return o.ok ? (a && gb(e, t, n, i, a), null) : ju(o.motivo)
    },
    pasar: n => {
      let r = e.equipos.guardados(),
        i = r?.equipos.length ?? 0;
      !r || i < 2 || (e.equipos.ponerGuardados(xl(r, (r.activo + n + i) % i)), repintarAlGuardar(e, t), t.repintar())
    },
    ordenar: (n, r) => {
      let i = e.equipos.guardados(),
        a = i?.equipos[i.activo];
      i && a && n !== r && (e.equipos.ponerGuardados(Sl(i, i.activo, Ha(a, n, r))), t.repintar())
    }
  }
}
// Switching team with the side arrows: the strip is painted at once (with the team's sets, see
// `ponerSetsDelEquipo`). Paint again when the account has finished saving: it updates the saved / saving message, and
// rebuilds the strip only if what it shows changed (a team without sets yet): `Xv` skips identical paints.
function repintarAlGuardar(e, t) {
  let n = e.equipos.cuenta,
    r = n.alCambiar(() => {
      n.guardado !== `guardando` && (r(), t.repintar())
    })
}
var vb = 4e3,
  yb = 5,
  bb = 1e3,
  xb = class {
    d;
    constructor(e) {
      this.d = e
    }
    async entrenar(e, t, v, multi, red) {
      let n = await this.jugarUno({
        t: `historiaRuta`,
        titulares: [...e],
        entrenamiento: !0,
        ...v ? {
          ver: !0
        } : {},
        ...multi ? {
          multi: !0
        } : {},
        ...red ? {
          red
        } : {}
      });
      n !== `cortado` && t()
    }
    async ruta(e) {
      let t = this.d.historia.estado?.recompensas ?? null,
        n = await this.jugarUno({
          t: `historiaRuta`,
          titulares: [...e]
        });
      if (n === `cortado`) return;
      let r = n.tipo === `jugado` ? this.d.historia.estado?.recompensas ?? null : null,
        i = n.tipo === `jugado` && n.rival ? {
          id: n.rival,
          nombre: n.extra?.length ? window.PR_IDIOMA.unir([n.rival, ...n.extra].map(e => me(e))) : me(n.rival),
          extra: n.extra ?? []
        } : null;
      this.mostrar(new Ay({
        rival: i,
        resultado: Cb(n),
        aviso: wb(n),
        premio: r && r !== t ? r : null,
        sinServidor: Sb(n),
        guia: this.d.guia(),
        contexto: this.contextoDelGimnasio(),
        tira: this.tiraDelFinal(`finDeRuta`),
        otraVez: () => void this.ruta(e),
        pelear: () => void this.encuentro(e),
        salir: () => this.d.alHub()
      }))
    }
    async evento(e, id) {
      let t = this.d.historia.estado?.recompensas ?? null,
        n = await this.jugarUno({
          t: `historiaRuta`,
          titulares: [...e],
          evento: id
        });
      if (n === `cortado`) return;
      let r = n.tipo === `jugado` ? this.d.historia.estado?.recompensas ?? null : null,
        M = window.__PR_EVENTOS?.mision(id),
        i = M ? {
          id: M.figura,
          nombre: M.rival,
          extra: M.figuraExtra
        } : null;
      this.mostrar(new Ay({
        evento: M,
        rival: i,
        resultado: Cb(n),
        aviso: wb(n),
        premio: r && r !== t ? r : null,
        sinServidor: Sb(n),
        guia: this.d.guia(),
        contexto: this.contextoDelGimnasio(),
        tira: this.tiraDelFinal(`finDeRuta`),
        otraVez: () => void this.evento(e, id),
        pelear: () => void this.encuentro(e),
        salir: () => this.d.alHub()
      }))
    }
    async legendario(e, t, rev = !1) {
      let n = this.d.historia.estado?.recompensas ?? null,
        r = await this.jugarUno({
          t: `historiaLegendario`,
          legendario: e,
          titulares: [...t]
        });
      if (r === `cortado`) return;
      let i = r.tipo === `jugado` ? this.d.historia.estado?.recompensas ?? null : null,
        a = r.tipo === `jugado` && r.resultado === `ganaste`;
      this.mostrar(new Py({
        key: e,
        nombre: sn(e, Ne[e].nombre),
        revancha: rev,
        resultado: Cb(r),
        aviso: wb(r),
        premio: i && i !== n ? i : null,
        sinServidor: Sb(r),
        contexto: this.d.tipo(e),
        tira: this.tiraDelFinal(a ? `victoria` : `derrota`),
        reintentar: () => void this.legendario(e, t, rev),
        logros: () => this.d.aLogros(),
        salir: () => this.d.alHub()
      }))
    }
    async encuentro(e, t = 0) {
      let n = this.d.historia.estado;
      if (!n?.progreso) return;
      // A starter above the level cap cannot start a gym / League fight (the buttons are already off)
      if (t === 0 && !n.run && this.d.guia()?.excedidos) return;
      let PEc = t === 0 && !n.run ? window.__PR_EVENTOS?.pendiente() : null;
      if (PEc) {
        let x = K().gimnasioCerrado,
          c = document.querySelector(`.escenario`) ?? document.body,
          M = null;
        M = Ec(c, {
          titulo: x.titulo,
          cuerpo: [k(`p`, {}, x.cuerpo(PEc.titulo))],
          acciones: [D(x.irAlEvento, () => {
            M.cerrar(), this.d.alHub(), setTimeout(() => document.querySelector(`[data-foco=eventos]`)?.click(), 400)
          }, {
            rol: `primario`,
            tecla: `principal`
          })]
        });
        return
      }
      let r = $e(n.progreso.medallas),
        i = [...e],
        a = t !== 0 || n.run === null,
        o = a ? Ee(n.progreso, null, t) : Ee(n.progreso, n.run),
        s = this.pedidoDe(o, i, a),
        c = null;
      for (;;) {
        let e = this.d.historia.estado?.recompensas ?? null,
          t = await this.jugarUno(s);
        if (t === `cortado`) return;
        let n = this.d.historia.estado?.recompensas ?? null,
          a = n && n !== e ? n : null;
        a && (c = ye(c, a));
        let l = await this.queSigue(o, t);
        if (l.tipo !== `siguiente`) return this.terminar(l.tipo === `fin` ? l.por : `cortado`, {
          prox: o,
          fin: t,
          premio: c,
          topeAntes: r,
          titulares: i
        });
        let u = await this.transicion(o, l.proximo, a, i);
        if (!u) return;
        i = [...u], o = l.proximo, s = this.pedidoDe(o, i, !1)
      }
    }
    pedidoDe(e, t, n) {
      if (!(n && e.paso === 0)) return {
        t: `historiaPelear`,
        entrenador: e.entrenador,
        titulares: [...t]
      };
      let r = M_(e.modo, t, this.d.roster());
      return {
        t: `historiaPelear`,
        entrenador: e.entrenador,
        titulares: [...t],
        roster: r,
        ...e.modo === 0 ? {} : {
          modo: e.modo
        }
      }
    }
    async jugarUno(e) {
      let {
        d: t
      } = this;
      t.soltarSprites(), this.cartel(v().carga.pidiendo);
      let n = null,
        r = !1;
      t.ponerPantalla({
        teclado: null,
        soltar: () => {
          r = !0, n?.()
        }
      });
      for (let i = 0;; i++) {
        let a;
        try {
          a = await W_({
            historia: t.historia,
            pedido: e,
            arena: t.arena,
            cargando: e => this.cartel(e),
            alMontar: e => {
              n = e
            }
          })
        } catch (o) {
          window.PR_CONSOLA.error(`noCombateHistoria`, null, o), a = {
            tipo: `noSeAbrio`,
            texto: v().carga.noArena,
            motivo: `carga`
          }
        }
        if (n = null, r) return `cortado`;
        if (a.tipo !== `noSeAbrio` || a.motivo !== `ocupado` || i >= yb) return a;
        if (await new Promise(e => setTimeout(e, bb)), r) return `cortado`
      }
    }
    cartel(e) {
      this.d.cartel(v().carga.titulo, e)
    }
    async queSigue(e, t) {
      let n = () => j_(e, t, this.d.historia.estado?.progreso ?? null, this.d.historia.estado?.run ?? null),
        r = n();
      return r.tipo === `esperar` ? new Promise(e => {
        let t = t => {
            clearTimeout(i), r(), e(t)
          },
          r = this.d.historia.alCambiar(() => {
            let e = n();
            e.tipo !== `esperar` && t(e)
          }),
          i = setTimeout(() => t({
            tipo: `fin`,
            por: `cortado`
          }), vb)
      }) : r
    }
    contextoDelGimnasio() {
      let e = this.d.historia.estado;
      return e?.progreso ? ay(Ee(e.progreso, e.run)) : null
    }
    tiraDelFinal(e) {
      let t = null,
        n = this.d.tuEquipo(n => this.d.abrirEquipo({
          origen: e,
          ...n ? {
            marca: n
          } : {},
          alVolver: () => t?.()
        }));
      return n ? {
        tira: () => hb(n),
        acciones: e => (t = () => e.repintar(), _b(n, e))
      } : null
    }
    mostrar(e, t) {
      this.d.montar(e.el), e.el.querySelector(`[data-foco=primario]`)?.focus({
        preventScroll: !0
      }), this.d.ponerPantalla({
        teclado: t => e.teclado(t),
        soltar: () => {
          e.soltar(), t?.()
        }
      })
    }
    // SEND-OUT ORDER from home, in the middle of an encounter: the screen between battles again (to heal or
    // reorder), without the prize (it was already given)
    verOrden(titulares) {
      let i = this.d.historia.estado;
      if (!i?.run || !i.progreso) return;
      let o = Ee(i.progreso, i.run),
        lista = A_(o, i.progreso),
        a = lista[o.paso],
        antes = lista[o.paso - 1];
      if (!o.enRun || !a || !antes) return;
      let s = titulares.filter(e => i.run.roster.some(t => t.slot === e));
      this.mostrar(new Sy({
        rival: a,
        numero: o.paso + 1,
        de: o.pasos,
        vencido: antes.nombre,
        run: i.run,
        miembros: this.d.miembros(),
        titulares: s.length ? s : i.run.roster.map(e => e.slot).slice(0, Tb.lugares),
        especies: this.d.especies,
        contexto: ay(o),
        ordenar: e => this.guardarOrden(e),
        estado: () => this.d.historia.estado,
        seguir: e => void this.encuentro(e),
        salir: inicio => inicio ? this.d.alHub() : this.d.alGimnasio()
      }))
    }
    // Order chosen between battles of an encounter: also saved in the team, so going back to the gym keeps it
    guardarOrden(orden) {
      let q = this.d.tuEquipo(() => {})?.equipos,
        g = q?.guardados(),
        a = g?.equipos[g.activo];
      if (!a) return;
      let pos = new Map(orden.map((s, k) => [s, k])),
        lugares = a.miembros.flatMap((m, k) => pos.has(m.lugar) ? [k] : []),
        enOrden = lugares.map(k => a.miembros[k]).sort((x, y) => pos.get(x.lugar) - pos.get(y.lugar));
      if (enOrden.every((m, k) => m === a.miembros[lugares[k]])) return;
      let miembros = [...a.miembros];
      lugares.forEach((k, j) => miembros[k] = enOrden[j]);
      q.ponerGuardados(Sl(g, g.activo, {
        ...a,
        miembros
      }))
    }
    transicion(e, t, n, r) {
      let i = this.d.historia.estado,
        a = i?.progreso ? A_(t, i.progreso)[t.paso] : void 0;
      if (!i?.run || !a) return Promise.resolve(r);
      let o = i.run,
        s = r.filter(e => o.roster.some(t => t.slot === e));
      return new Promise(r => {
        let i = !1,
          c = e => {
            i || (i = !0, r(e))
          };
        this.mostrar(new Sy({
          rival: a,
          numero: t.paso + 1,
          de: t.pasos,
          vencido: e.nombre,
          premio: n,
          run: o,
          miembros: this.d.miembros(),
          titulares: s.length ? s : o.roster.map(e => e.slot).slice(0, Tb.lugares),
          especies: this.d.especies,
          contexto: ay(t),
          ordenar: e => this.guardarOrden(e),
          seguir: e => c(e),
          estado: () => this.d.historia.estado,
          salir: inicio => {
            c(null), inicio ? this.d.alHub() : this.d.alGimnasio()
          }
        }), () => c(null))
      })
    }
    terminar(e, t) {
      if (e === `cortado`) return this.d.alGimnasio(wb(t.fin));
      if (e === `perdio`) return this.mostrar(new Dy({
        rival: {
          id: t.prox.entrenador,
          nombre: t.prox.nombre
        },
        numero: t.prox.paso + 1,
        de: t.prox.pasos,
        premio: t.premio,
        guia: t.prox.modo === 0 ? this.d.guia() : null,
        contexto: ay(t.prox),
        tira: this.tiraDelFinal(`derrota`),
        reintentar: () => void this.encuentro(t.titulares, t.prox.modo),
        ruta: () => void this.ruta(t.titulares),
        armar: () => this.d.aEquipos(),
        volver: () => this.d.alGimnasio()
      }));
      let n = this.d.historia.estado?.progreso ?? null,
        r = n?.medallas ?? 0,
        i = n && t.prox.modo === 0 && e !== `campeon` ? Ee(n, null).lider : null;
      this.mostrar(new Ly({
        inicio: t.prox.inicio,
        campeon: e === `campeon`,
        modo: t.prox.modo,
        premio: t.premio,
        tope: {
          antes: t.topeAntes,
          despues: $e(r)
        },
        siguiente: i ? me(i).toUpperCase() : null,
        contexto: ay(t.prox),
        tira: this.tiraDelFinal(`victoria`),
        continuar: () => this.d.alGimnasio(),
        salir: () => this.d.alHub(),
        quienSube: () => {
          let e = this.d.historia.estado?.progreso;
          return xg(t.titulares.flatMap(e => this.d.miembros().find(t => t.slot === e) ?? []), $e(e?.medallas ?? 0), e?.caramelos ?? 0)
        },
        subir: (e, t) => this.d.abrirNivel(e, t)
      }))
    }
  },
  Sb = e => e.tipo === `noSeAbrio` && nr(e.motivo);

function Cb(e) {
  return e.tipo === `noSeAbrio` ? `noSeAbrio` : e.pendiente ? `pendiente` : e.resultado ?? `cortado`
}

function wb(e) {
  return e.tipo === `noSeAbrio` ? e.texto : e.aviso ?? null
}
var Tb = {
  max: 6,
  get lugares() {
    return (window.__PR_EQUIPO?.tope() ?? 3)
  },
  favoritos: 2
};

function Eb(e) {
  let t = [...e].sort((e, t) => e - t).slice(0, Tb.lugares);
  // Empty collection (e.g. hardcore): stay in the story editor, do not fall back to the free one/entire dex
  return {
    equipos: [{
      nombre: K().primerEquipo,
      lugares: t
    }],
    activo: 0,
    favoritos: []
  }
}

function Db(e, t) {
  return e.nombre.length > 0 && Oa(e.nombre) === e.nombre && e.lugares.length >= 1 && e.lugares.length <= Tb.lugares && a(e.lugares) && e.lugares.every(t)
}

function Ob(e, t) {
  let n = new Set(t),
    r = (e?.equipos ?? []).map((e, t) => ({
      e: {
        ...e,
        lugares: e.lugares.slice(0, Tb.lugares)
      },
      i: t
    })).filter(({
      e
    }) => Db(e, e => n.has(e)));
  if (!e || r.length === 0) return Eb(t);
  let i = e => r.findIndex(t => t.i === e),
    a = Math.max(0, i(e.activo)),
    o = e.favoritos.map(i).filter((e, t, n) => e >= 0 && n.indexOf(e) === t).slice(0, Tb.favoritos);
  return {
    equipos: r.map(e => e.e),
    activo: a,
    favoritos: o
  }
}
var kb = 50,
  Ab = 8,
  jb = 2,
  Mb = () => L().equipo.sinGuardar,
  Nb = () => L().equipo.sinGuardarTope,
  Pb = class {
    pendiente = null;
    movimientos = new Map;
    plazo = null;
    reintentos = 0;
    ultimoAviso = null;
    enviando = !1;
    entro = !1;
    oyentes = new Set;
    cambios = new Set;
    historia;
    reglas;
    codigos;
    constructor(e, t, n) {
      this.historia = e, this.reglas = t, this.codigos = n
    }
    get slots() {
      let e = this.historia.estado;
      return e?.progreso ? e.coleccion.map(e => e.slot) : []
    }
    actual() {
      if (this.pendiente) return this.pendiente;
      let e = this.historia.estado;
      return e?.progreso ? Ob(e.equipos ?? null, this.slots) : null
    }
    lugaresActivos() {
      let e = this.actual(),
        t = e?.equipos[e.activo],
        n = new Set(this.slots);
      return t && Db(t, e => n.has(e)) ? [...t.lugares] : null
    }
    movimientosDe(e) {
      return this.movimientos.get(e)
    }
    cambiar(e) {
      this.pendiente = e, this.agendar()
    }
    cambiarMovimientos(e, t) {
      this.movimientos.set(e, [...t]), this.agendar()
    }
    get aviso() {
      return this.ultimoAviso
    }
    olvidarAviso() {
      this.ultimoAviso = null, this.entro = !1
    }
    get guardado() {
      return this.ultimoAviso ? `error` : this.enviando || this.plazo !== null ? `guardando` : this.entro ? `guardado` : `nada`
    }
    alAviso(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    alCambiar(e) {
      this.cambios.add(e);
      let t = this.historia.alCambiar(e);
      return () => {
        this.cambios.delete(e), t()
      }
    }
    async guardarYa(e = !1) {
      this.plazo && clearTimeout(this.plazo), this.plazo = null, this.enviando = !0;
      let t = await this.mandarMovimientos(e),
        n = [...t, t.includes(`pasajero`) ? `nada` : await this.mandarEquipos(e)];
      this.enviando = !1, n.includes(`ok`) && (this.entro = !0);
      let r = n.includes(`pasajero`);
      r || (this.reintentos = 0);
      let i = r && this.reintentar(),
        a = n.find(e => typeof e == `object`),
        o = r ? this.textoDeEspera(i) : null;
      (a || o || n.includes(`ok`)) && this.avisar(a?.no ?? o);
      for (let e of this.cambios) e()
    }
    reintentar() {
      return this.plazo && clearTimeout(this.plazo), this.plazo = null, this.reintentos >= Ab ? (this.reintentos = 0, !1) : (this.plazo = setTimeout(() => void this.guardarYa(), Au(this.reintentos++)), !0)
    }
    textoDeEspera(e) {
      return e ? this.reintentos >= jb ? Mb() : null : Nb()
    }
    avisar(e) {
      this.ultimoAviso = e;
      for (let t of this.oyentes) t(e)
    }
    agendar() {
      this.plazo && clearTimeout(this.plazo), this.plazo = setTimeout(() => void this.guardarYa(), kb);
      for (let e of this.cambios) e()
    }
    async mandarEquipos(e) {
      let t = this.pendiente;
      if (!t) return `nada`;
      let n = Ob(t, this.slots),
        r = n?.equipos.length !== t.equipos.length;
      if (!n) return this.pendiente = null, `nada`;
      let i = await this.historia.pedir({
          t: `historiaEquipos`,
          guardados: {
            equipos: n.equipos.map(e => ({
              nombre: e.nombre,
              lugares: [...e.lugares]
            })),
            activo: n.activo,
            favoritos: [...n.favoritos]
          }
        }),
        a = !i.ok && ku(i.motivo);
      return this.pendiente === t && (this.pendiente = a ? e ? n : t : e || !r || !i.ok ? null : t), i.ok ? `ok` : a ? `pasajero` : {
        no: ju(i.motivo)
      }
    }
    async mandarMovimientos(e) {
      let t = [];
      for (let [n, r] of [...this.movimientos]) {
        let i = this.validos(n, r);
        if ((i === `igual` || !i && e) && this.movimientos.delete(n), !i || i === `igual`) continue;
        let a = await this.historia.pedir({
            t: `historiaMovimientos`,
            slot: n,
            movimientos: i
          }),
          o = !a.ok && ku(a.motivo);
        if (!o && this.movimientos.get(n) === r && this.movimientos.delete(n), t.push(a.ok ? `ok` : o ? `pasajero` : {
            no: ju(a.motivo)
          }), o) break
      }
      return t
    }
    validos(e, t) {
      let n = Lh(this.historia.estado?.coleccion ?? [], this.codigos).find(t => t.slot === e);
      if (!n) return null;
      if (t.length === n.movimientos.length && t.every((e, t) => e === n.movimientos[t])) return `igual`;
      let r = Vh(t);
      return r && Be(n.dex, n.nivel, n.movimientos, t, Ye(this.reglas, n.key)) === null ? r : null
    }
  },
  Fb = class {
    cuenta;
    ataques;
    d;
    constructor(e) {
      this.d = e, this.cuenta = new Pb(e.historia, e.reglas, e.codigos), this.ataques = new vd(t => pd(e.reglas, t), () => e.huella())
    }
    miembros() {
      return Lh(this.d.historia.estado?.coleccion ?? [], this.d.codigos)
    }
    guardados() {
      let e = this.cuenta.actual();
      return e ? Yy(e, this.miembros(), e => this.cuenta.movimientosDe(e)) : null
    }
    datos() {
      let e = this.miembros(),
        t = Ky(e);
      return {
        reglas: Zy(this.d.reglas, e => t.get(e)),
        nombre: this.d.nombre,
        tipo: this.d.tipo,
        nivel: t => e.find(e => e.slot === t.lugar)?.nivel
      }
    }
    ponerGuardados(e) {
      this.cuenta.cambiar(Xy(e, this.miembros()))
    }
    contexto() {
      let {
        d: e
      } = this;
      this.cuenta.olvidarAviso();
      let t = () => this.guardados() ?? {
          equipos: [],
          activo: 0
        },
        n = () => {
          let e = t();
          return e.equipos[e.activo] ?? {
            miembros: []
          }
        },
        r = e => eb(e, n(), this.miembros(), e => this.cuenta.movimientosDe(e));
      return {
        manifest: e.manifest,
        tablas: e.tablas,
        catalogo: e.catalogo,
        sprites: e.sprites,
        nombre: e.nombre,
        reglas: () => Zy(e.reglas, r),
        lista: t,
        poner: e => this.ponerGuardados(e),
        cambiar: e => {
          let t = this.guardados();
          if (t) {
            for (let [t, n] of tb(e, this.miembros(), e => this.cuenta.movimientosDe(e))) this.cuenta.cambiarMovimientos(t, n);
            this.ponerGuardados(Sl(t, t.activo, e))
          }
        },
        alCambiar: e => this.cuenta.alCambiar(e),
        guardado: () => this.cuenta.guardado,
        aviso: () => this.cuenta.aviso,
        reintentar: () => void this.cuenta.guardarYa(),
        cerrar: () => this.cuenta.guardarYa(!0),
        historia: this.historiaEnEquipo(r)
      }
    }
    historiaEnEquipo(e) {
      let {
        d: t
      } = this, n = () => t.historia.estado?.progreso ?? null, r = this.ataques.memoria().visto;
      return {
        miembroDe: e,
        coleccion: () => this.miembros(),
        caramelos: () => n()?.caramelos ?? 0,
        tope: () => $e(n()?.medallas ?? 0),
        // What this team can use: the inventory plus the items held by Pokémon that are NOT in this team
        // (they belong to their own team's set; the server takes them from there when you equip them here)
        inventario: () => {
          let e = t.historia.estado,
            r = [...(e?.inventario ?? [])],
            i = this.cuenta.lugaresActivos();
          if (!e || !i) return r;
          let sumar = id => {
            let k = r.findIndex(x => x.objeto === id);
            k >= 0 ? r[k] = {
              ...r[k],
              cantidad: r[k].cantidad + 1
            } : r.push({
              objeto: id,
              cantidad: 1
            })
          };
          for (let m of e.coleccion ?? []) i.includes(m.slot) || (m.objeto !== void 0 && sumar(m.objeto), m.baya !== void 0 && sumar(m.baya));
          return r.sort((a, b) => a.objeto - b.objeto)
        },
        pedir: async e => {
          let n = await t.historia.pedir(e);
          return n.ok ? null : ju(n.motivo)
        },
        especieDe: e => t.codigos.especieDe(e),
        bloqueados: n => Qy(t.reglas, e(n)),
        huecoCerrado: (t, n) => $y(t, e(n)),
        masPokemon: () => t.alSafari(),
        nuevos: t => {
          let n = e(t),
            i = n ? r[n.slot] : void 0;
          return n && i !== void 0 ? Qu(this.ataques.learnset(n), n.movimientos, i, n.nivel).ids : []
        },
        vioMovimientos: t => {
          let n = e(t);
          n && this.ataques.vio(n)
        },
        ataquesAlSubir: (e, t) => (r[e.slot] === void 0 && (r = {
          ...r,
          [e.slot]: e.nivel
        }), this.ataques.alSubir(e, t)),
        ataquesAlEvolucionar: (e, t) => this.ataques.alEvolucionar(e, t)
      }
    }
  };

var J = window.PR_IDIOMA.dicc("notices");

function Gb(e, t, n) {
  let r = t <= 0 ? 0 : Math.min(n, Math.round(Math.max(0, e) / t * n));
  return k(`span`, {
    class: `segmentos`,
    role: `img`,
    "aria-label": J().misiones.de(e, t)
  }, ...Array.from({
    length: n
  }, (e, t) => k(`i`, {
    class: t < r ? `lleno` : ``
  })))
}
var Kb = e => e <= 10 ? e : 10,
  qb = [`..XXXX..`, `.XCCCCX.`, `XCCHHCCX`, `XCHHHHCX`, `XCCHHCCX`, `.XCCCCX.`, `..XCCX..`, `.XCXXCX.`, `.XCX.XCX`, `XCX..XCX`, `XX....XX`],
  Jb = {
    bronce: {
      C: `#c27a3a`,
      H: `#f0b27a`
    },
    plata: {
      C: `#a9b4c8`,
      H: `#eef2f8`
    },
    oro: {
      C: `#f2c230`,
      H: `#fff1a8`
    },
    apagada: {
      C: `#3b4256`,
      H: `#4a5268`
    }
  };

function Yb(e, t, n = 2) {
  let r = Jb[t ? e : `apagada`] ?? {
    C: `#3b4256`,
    H: `#4a5268`
  };
  return tr(qb, {
    X: `#0b0d12`,
    ...r
  }, n, `cinta ${t?e:`apagada`}`)
}

function Xb(e) {
  return window.__PR_MISIONES.cinta(e) ?? `plata`
}

function Zb(e) {
  return window.__PR_MISIONES.textos(e) ?? {
    titulo: ``,
    texto: ``
  }
}


function ex(e, t) {
  let n = t.pasos > 3,
    r = n ? Ie : t.etapa,
    i = new Set(xu(e)).has(r),
    a = q().cabeza,
    o = n ? i ? a.ligaAbrio : a.ligaAbre : i ? a.medallaAbrio : a.medallaAbre;
  return k(`p`, {
    class: `se-abre`
  }, k(`b`, {}, a.rotulo(o)), ve(r, sy))
}

function tx(e, t) {
  let n = new Set(xu(e)),
    r = q().cabeza;
  if (t.pasos > 3) return k(`div`, {
    class: `premio-gimnasio liga`
  }, k(`div`, {
    class: `medallas-liga`
  }, ...Array.from({
    length: t.pasos
  }, (e, r) => uy(t.inicio + r, n.has(t.inicio + r), 2))), k(`span`, {
    class: `ti`
  }, r.combatesPorRival(t.pasos)));
  let i = n.has(t.inicio),
    a = i ? k(`span`, {
      class: `ganada`
    }, A(`tilde`, 1), r.ganada) : null;
  return k(`div`, {
    class: `premio-gimnasio`
  }, k(`span`, {
    class: `marco-medalla`,
    "data-forma": `/8 /8`
  }, uy(t.inicio, i, 4)), k(`span`, {
    class: `textos-premio`
  }, k(`span`, {
    class: `ti`
  }, r.premioDelEncuentro), k(`b`, {
    class: `dato10`
  }, ny(t.inicio) ?? ``), a))
}

function nx(e, t) {
  let n = t.pasos > 3,
    r = q().cabeza;
  return {
    marca: n ? r.marcaLiga(t.pasos) : r.marcaGimnasio(t.inicio, mr(iy(t.inicio)), oy(t.lider)),
    titulo: n ? r.altoMandoYCampeon : tt(t.inicio),
    bajada: ex(e, t),
    premio: tx(e, t)
  }
}

function rx(e, t) {
  let n = Pe(t.modo),
    r = q().cabeza,
    i = t.modo === 1;
  return {
    marca: i ? r.marcaVuelta : r.marcaDesafio,
    titulo: n.nombre.toUpperCase(),
    bajada: k(`p`, {
      class: `se-abre`
    }, k(`b`, {}, r.combateDe(t.paso + 1, t.pasos)), n.regla.toUpperCase()),
    premio: k(`div`, {
      class: `premio-gimnasio`
    }, Yb(i || t.modo >= 8 ? `oro` : `plata`, Ge(e.desafios ?? 0, t.modo), 4))
  }
}

function ix(e, t) {
  let n = t.modo === 0 ? nx(e, t) : rx(e, t);
  return [k(`div`, {
    class: `titulo-gimnasio`
  }, k(`span`, {
    class: `marca-ctx`,
    "data-forma": `/ /`
  }, n.marca), k(`h2`, {
    class: `px${n.titulo.length>18?24:32} txt-duro`
  }, n.titulo), n.bajada), n.premio]
}
var ax = (e, t = ``) => k(`span`, {
  class: `etq ${t}`.trim()
}, e);

function ox(e) {
  let t = e.guia.ruta,
    n = q().ruta;
  return t.estado === `listo` ? k(`span`, {
    class: `sello-rival ganado`,
    "data-forma": `/ /`
  }, A(`tilde`, 1), n.listo) : t.estado === `sinPremio` ? k(`span`, {
    class: `sello-rival ganado`,
    "data-forma": `/ /`
  }, n.sinPremio) : e.guia.principal.k === `ruta` ? k(`span`, {
    class: `sello-rival sigue`,
    "data-forma": `/ /`
  }, n.sigue) : null
}

function sx(e, t) {
  let n = e.guia.ruta,
    r = q().ruta,
    {
      boletos: i,
      oro: a
    } = g.ruta,
    o = n.estado === `sinPremio` ? [ax(r.fPremio), k(`b`, {
      class: `dato10 poco`
    }, r.vuelveALas21)] : [ax(r.fGanando), _(`oro`, a.ganado, {
      delta: !0
    }), _(`boletos`, i.ganado, {
      delta: !0
    })],
    s = n.estado === `sigue` && n.convienen > 0 ? [k(`span`, {
      class: `fila-escalon`
    }, ax(r.fConvienen), k(`b`, {
      class: `dato10 cian`
    }, `~${n.convienen}`))] : [],
    c = n.tope - n.pagadosHoy,
    l = k(`div`, {
      class: `escalon-ruta${n.estado===`sigue`?` conviene`:``}${t?` tocable`:``}`,
      role: `group`,
      "aria-label": r.combateDeRuta
    }, k(`span`, {
      class: `fondo-ficha`,
      "data-forma": `/16 /16`,
      "aria-hidden": `true`
    }), k(`div`, {
      class: `cab-rival`
    }, k(`b`, {
      class: `dato10 nom-rival`
    }, r.ruta), ox(e)), k(`span`, {
      class: `fila-escalon`
    }, ax(r.fRivales), k(`b`, {
      class: `dato10`
    }, r.fNivel)), k(`span`, {
      class: `fila-escalon`
    }, ...o), k(`span`, {
      class: `fila-escalon`
    }, ax(r.fJugaste), k(`b`, {
      class: `dato10`
    }, String(n.jugadas))), ...s, k(`span`, {
      class: `fila-escalon`
    }, ax(r.fPremiosHoy), k(`b`, {
      class: `dato10${c<=Fu.avisoDelDia?` poco`:``}`
    }, `${n.pagadosHoy} / ${n.tope}`)), k(`span`, {
      class: `ayuda-escalon`
    }, tv(dv(), {
      lado: `arriba`,
      alinear: `izq`
    })));
  return t && l.addEventListener(`click`, e => {
    e.target instanceof Element && e.target.closest(`.con-ayuda`) || t()
  }), l
}

function lx(e, t) {
  if (t.titulares.length < 1) return q().despues.armaTuEquipo;
  let n = M_(e, t.titulares, t.roster).flatMap(e => {
      let n = t.miembros.find(t => t.slot === e);
      return n ? [{
        tipos: t.especies.tipos(n.key),
        evoluciona: qt(n.dex).length > 0,
        conObjeto: !!(n.equipable || n.objeto || n.baya)
      }] : []
    }),
    r = ft(e, n);
  return r ? be().faltas[r] : null
}

function ux(e, t) {
  let n = st[We(e)],
    r = q().despues,
    i = Pe(e),
    a = Ge(t.progreso.desafios ?? 0, e),
    o = lx(e, t),
    s = pr(r.jugar, () => t.jugar(e), `chico`),
    PT = !!window.__PR_TORNEO?.es(e);
  return s.append(T(String(e === 7 ? 6 : e >= 8 ? e - 1 : e))), s.dataset.foco = `modo:${e}`, s.disabled = o !== null, k(`div`, {
    class: `fila-modo${a?` ganada`:``}${e===1?` vuelta`:``}`,
    "data-forma": `/8 /8`
  }, k(`span`, {
    class: `cinta-modo`
  }, Yb(e === 1 || e >= 8 ? `oro` : `plata`, a)), k(`span`, {
    class: `txt-modo`
  }, k(`b`, {}, i.nombre.toUpperCase()), k(`small`, {
    class: o ? `falta` : void 0
  }, o ?? i.regla)), k(`span`, {
    class: `paga-modo`
  }, PT ? r.oro(window.__PR_TORNEO.premio) : a ? r.completada : We(e) === `ultima` ? r.oro(5e3) : r.boletos(n.boletos), k(`small`, {}, PT ? r.cadaVez : a ? r.sinPremio : r.laPrimeraVez)), s)
}

function PRfm(M, i, j, tk, sin) {
  let r = q().despues,
    s = pr(r.jugar, () => j(M.id), `chico`);
  tk && s.append(T(String(i + 1)));
  s.dataset.foco = tk ? `ev:${i+1}` : `evm:${M.id}`;
  s.disabled = !!sin;
  return k(`div`, {
    class: `fila-modo fila-mision${M.completada?` ganada`:``}`,
    "data-forma": `/8 /8`
  }, k(`span`, {
    class: `cinta-modo`
  }, Yb(`bronce`, M.completada)), k(`span`, {
    class: `txt-modo`
  }, k(`b`, {}, M.titulo.toUpperCase()), k(`small`, {
    class: sin ? `falta` : void 0
  }, sin ? r.armaTuEquipo : M.descripcion)), k(`span`, {
    class: `paga-modo`
  }, M.completada ? r.completada : r.boletos(M.boletos), k(`small`, {}, M.completada ? r.sinPremio : r.laPrimeraVez)), s)
}

function dx(e) {
  // Tournaments go separately, in their own section (events)
  let t = Ve.map((e, t) => t).filter(e => rt(e) && !window.__PR_TORNEO?.es(e)),
    n = q().despues;
  return k(`div`, {
    class: `despues-de-blue`
  }, k(`div`, {
    class: `cab-modos`
  }, k(`span`, {
    class: `ti`
  }, n.titulo), k(`span`, {
    class: `etiqueta`
  }, n.etiqueta)), k(`div`, {
    class: `lista-modos`
  }, ...t.map(t => ux(t, e))))
}
var {
  titulares: fx
} = s;

function px(e, t) {
  return e.dataset.foco = t, e
}

function mx(e, t) {
  let n = q().gimnasio;
  if (!t) return {
    linea: PRk().tactil() ? n.necesita3Tactil : n.necesita3(PRk().rotulo(`editarEquipo`)),
    detalle: n.pelea
  };
  // What each one really heals and pays (local-server.js). The story's League (from stage 9): each rival starts with the
  // team fully healed and losing goes back to Lorelei. The gyms and the challenges: losing ends them; a challenge pays
  // the first time it is completed, and the Last Stand heals everything after each gym. A tournament heals everything
  // after each fight and only pays at the end
  let liga = e.modo === 0 && e.inicio > 8,
    torneo = !!window.__PR_TORNEO?.es(e.modo),
    r = torneo ? n.detalleTorneo(pe(e.modo), e.pasos, window.__PR_TORNEO.premio) : liga ? n.detalleLiga : We(e.modo) === `ultima` ? n.detalleUltima(pe(e.modo), window.__PR_ULTIMA.premio) : e.modo ? n.detalleDesafio(pe(e.modo), st[We(e.modo)].boletos) : n.detalle(pe(e.modo));
  if (e.enRun) return {
    linea: torneo ? n.torneoAMedias : n.aMedias,
    detalle: r
  };
  return {
    linea: liga ? n.reglasLiga(e.pasos, n.perderVuelve) : n.reglas(e.pasos, n.perderCierra),
    detalle: r
  }
}

function hx(e, t) {
  let n = mx(e, t);
  return `${n.linea}\n${n.detalle}`
}

function gx(e, t) {
  let n = px(k(`button`, {
    class: `signo-ayuda`,
    type: `button`,
    "aria-label": q().gimnasio.reglasDelEncuentro,
    "data-foco": `ayuda-reglas`
  }, `?`), `reglas`);
  return k(`span`, {
    class: `reglas-gimnasio`
  }, ev(n, hx(e, t), {
    lado: `arriba`,
    alinear: `centro`
  }).el)
}

function _x(e, t) {
  let n = q().gimnasio;
  return t ? e.enRun ? n.continuar(e.nombre.toUpperCase()) : n.empezarCon(e.nombre.toUpperCase()) : n.armarEquipo
}
var vx = {
    conMovimientos: !0
  },
  bx = class {
    el;
    o;
    cuerpo = k(`div`, {
      class: `cuerpo-gimnasio`
    });
    recursos = k(`span`, {
      class: `chip-cab recursos`,
      "data-forma": `/ /`,
      role: `group`
    });
    tuEquipo;
    aviso = null;
    soltar;
    constructor(e) {
      this.o = e, this.el = k(`div`, {
        class: `escenario historia-c gimnasio-pantalla`
      }, _t({
        modo: `lectura`
      }), ge(`banda-gimnasio`), Sc({
        miga: [`HOME`, q().miga.gimnasio],
        derecha: [this.recursos, Cc(() => e.volver())]
      }), this.cuerpo), this.tuEquipo = Xv(e.tira(), e.accionesDeTira({
        el: this.el,
        repintar: () => this.pintar()
      }), vx), this.el.append(this.tuEquipo.el), this.soltar = e.historia.alCambiar(() => this.pintar()), this.pintar(), e.historia.refrescarMisiones()
    }
    cerrar() {
      this.soltar()
    }
    repintar() {
      this.pintar()
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (document.querySelector(`.velo-cuadro`)) return;
      let t = e.target instanceof HTMLElement ? e.target : null,
        n = PRk().es(e, `equipoAnterior`) ? -1 : PRk().es(e, `equipoSiguiente`) ? 1 : 0;
      if (n) return e.preventDefault(), this.tuEquipo.pasar(n);
      if (PRk().es(e, `volver`)) return this.o.volver();
      if (PRk().es(e, `hub.ruta`)) return e.preventDefault(), this.clic(`ruta`);
      if (PRk().principal(e, () => this.clic(`primario`))) return;
      if (PRk().es(e, `editarEquipo`)) return e.preventDefault(), this.o.aEquipos();
      go(this.el, e, t) && e.preventDefault()
    }
    enfocar() {
      this.el.querySelector(`[data-foco=primario]:not(:disabled)`)?.focus({
        preventScroll: !0
      })
    }
    ponerError(e, t = `falta`) {
      this.aviso = e ? {
        texto: e,
        tono: t
      } : null, this.pintar()
    }
    clic(e) {
      this.el.querySelector(`[data-foco="${e}"]:not(:disabled)`)?.click()
    }
    pintar() {
      let e = document.activeElement?.dataset.foco,
        t = this.o.historia.estado,
        n = t?.progreso ?? null;
      if (!t?.cargada || !n) {
        this.recursos.hidden = !0, this.tuEquipo.el.hidden = !0, this.cuerpo.replaceChildren(k(`div`, {
          class: `cargando-historia`
        }, t?.cargada ? q().gimnasio.sinStarters : this.o.historia.aviso ?? q().gimnasio.cargando));
        return
      }
      // Same data as the last paint (it repaints on every history change, several times per arrow click): rebuild nothing,
      // only refresh the team strip (which skips identical paints and updates the saved / saving message)
      let fg = null;
      try {
        let gu = this.o.guia();
        // Team arrows only change the team and the attacks / items of the collection, which the body does not show
        fg = JSON.stringify([{
          ...t,
          equipos: null,
          coleccion: t.coleccion?.map(e => ({
            ...e,
            movimientos: 0,
            equipable: 0,
            baya: 0
          }))
        }, this.aviso, gu ? {
          ...gu,
          tira: 0
        } : null, this.o.lugares()])
      } catch {
        fg = null
      }
      if (fg !== null && fg === this.firmaG) return void this.tuEquipo.pintar(this.o.tira());
      this.firmaG = fg;
      let r = Ee(n, t.run);
      window.__PR_FONDO?.gimnasio(r.modo === 0 ? r.inicio : r.etapa), Id(this.el, ay(r)), this.pintarRecursos(n);
      this.cuerpo.replaceChildren(...this.partes(n, r, t.run)), this.tuEquipo.pintar(this.o.tira()), this.vidasEnLaTira(t.run?.roster ?? null), this.el.isConnected && E(this.el), e && this.el.querySelector(`[data-foco="${CSS.escape(e)}"]`)?.focus({
        preventScroll: !0
      })
    }
    partes(e, t, n) {
      let i = nb(this.o.lugares(), n),
        a = i.length > 0,
        o = t.modo === 0 ? this.o.guia() : null,
        s = this.escalera(e, t, i, a, o);
      return [...ix(e, t), s, this.acciones(e, t, i, a, o), this.aviso ? k(`div`, {
        class: `aviso-gimnasio`
      }, vi({
        tipo: this.aviso.tono === `logro` ? `exito` : `error`,
        texto: this.aviso.texto,
        alCerrar: () => this.ponerError(null)
      })) : null].filter(e => e !== null)
    }
    pintarRecursos(e) {
      let t = Oe(e),
        n = By(t.medallas);
      this.recursos.hidden = !1;
      let r = q().gimnasio,
        i = n.campeon ? r.campeon : n.altoMando === null ? null : r.altoMando(n.altoMando);
      this.recursos.setAttribute(`aria-label`, r.tusRecursos), this.recursos.replaceChildren(_(`medallas`, n.kanto, {
        de: 8
      }), ...i ? [k(`span`, {
        class: `etapa-cab`
      }, i)] : [], ...PRbarra([`pociones`, `superpociones`, `hiperpociones`], this.o.historia.estado))
    }
    vidasEnLaTira(e) {
      e && nb(this.o.lugares(), this.o.historia.estado?.run ?? null).forEach((t, n) => {
        let r = e.find(e => e.slot === t)?.ps,
          i = this.tuEquipo.el.querySelector(`.titular[data-slot="${n}"]`);
        i?.querySelector(`.vida-en-tira`)?.remove();
        r !== void 0 && i && i.append(k(`span`, {
          class: `vida-en-tira`,
          role: `img`,
          "aria-label": q().gimnasio.deVida(r)
        }, yr(r, 100), k(`b`, {
          class: `dato10${r<=33?` baja`:``}`
        }, `${r}%`)))
      })
    }
    escalera(e, t, n, r, i) {
      let {
        desde: a,
        rivales: o
      } = N_(A_(t, e), t.paso), s = o.length > 3, c = i !== null && !s, l = t.modo === 0;
      return k(`div`, {
        class: `escalera${s?` de-cinco`:``}${c?` con-ruta`:``}`
      }, c && i ? sx(i, r ? () => this.o.ruta(n) : null) : null, ...o.map((t, n) => _y(t, a + n, this.o.especies, {
        chica: !0,
        pago: l ? dy(t, e) : null,
        meta: t.jefe && i !== null
      })))
    }
    acciones(e, t, n, r, i) {
      let a = px(D(_x(t, r), () => r ? this.o.encuentro(n) : this.o.aEquipos(), {
        rol: `primario`,
        tecla: r ? `principal` : `editarEquipo`,
        clase: r ? `` : `armar`
      }), `primario`);
      !t.enRun && window.__PR_DEFENSA?.activa() && (a.disabled = !0);
      !t.enRun && r && this.o.guia?.()?.excedidos && (a.disabled = !0);
      let o = r && i?.guia.principal.k === `ruta`,
        s = px(D([we(`boletos`), q().ruta.combateDeRuta], () => this.o.ruta(n), {
          tecla: `hub.ruta`,
          clase: `ruta-gimnasio${o?` recomendada`:``}`
        }), `ruta`);
      s.disabled = !r || t.enRun, o && !t.enRun && s.append(Sd());
      let c = i?.guia.nivel ? fv(i.guia.nivel, i.jefe) : null;
      let PRd = q().despues,
        PRs = t.enRun && t.modo > 0 && window.__PR_DESAFIO ? px(D(PRd.salirDelDesafio, () => {
          let M = Ec(document.querySelector(`.escenario`) ?? document.body, {
            titulo: PRd.salirDelDesafio,
            cuerpo: [k(`p`, {}, PRd.salirDelDesafioTexto)],
            acciones: [px(D(PRd.salir, () => {
              M.cerrar(), this.o.salirDesafio().then(() => this.o.volver())
            }, {
              rol: `primario`,
              tecla: `principal`
            }), `confirmar`)]
          })
        }, {
          clase: `ruta-gimnasio salir-desafio`
        }), `salir`) : null;
      return k(`div`, {
        class: `acciones-gimnasio sombra-chica`
      }, a, s, gx(t, r), PRs, c ? k(`div`, {
        class: `lado-acciones`
      }, c) : null)
    }
  },
  xx = {
    w: 96,
    h: 80,
    piso: 2,
    escala: 1,
    centrar: !0
  },
  Sx = class {
    el;
    o;
    cuerpo = k(`div`, {
      class: `cuerpo-misiones`
    });
    recursos = k(`span`, {
      class: `chip-cab recursos`,
      "data-forma": `/ /`,
      role: `group`,
      "aria-label": J().misiones.recursos
    });
    linea = k(`div`, {
      class: `linea-historia`
    });
    soltar;
    reintento = null;
    intentos = 0;
    cerrada = !1;
    constructor(e) {
      this.o = e;
      let t = Cc(() => e.volver()),
        n = J().misiones,
        r = k(`button`, {
          class: `chip-cab`,
          type: `button`,
          "data-forma": `/ /`,
          "data-hombros": `1`
        }, T(e.modo === `misiones` ? `pestanaSiguiente` : `pestanaAnterior`), e.modo === `misiones` ? n.logros : n.misiones);
      r.addEventListener(`click`, () => e.otra()), prHombroKbd(r), this.el = k(`div`, {
        class: `escenario historia-c misiones-pantalla ${e.modo}`
      }, _t({
        modo: `lectura`
      }), Sc({
        miga: [`HOME`, e.modo === `misiones` ? n.misiones : n.logros],
        derecha: [this.recursos, r, t]
      }), this.cuerpo, this.linea), this.soltar = e.historia.alCambiar(() => this.pintar()), this.pintar(), this.pedirMisiones()
    }
    cerrar() {
      this.cerrada = !0, this.reintento && clearTimeout(this.reintento), this.soltar()
    }
    pedirMisiones() {
      this.reintento = null, this.o.historia.pedir({
        t: `misiones`
      }).then(e => {
        e.ok || this.cerrada || (this.avisar(ju(e.motivo)), ku(e.motivo) && (this.reintento = setTimeout(() => this.pedirMisiones(), Au(this.intentos++))))
      })
    }
    enfocar() {
      this.el.querySelector(`[data-foco^=reclamar]:not(:disabled)`)?.focus({
        preventScroll: !0
      })
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      let t = e.target instanceof HTMLElement ? e.target : null;
      if (PRk().es(e, `volver`)) return this.o.volver();
      if (PRk().es(e, `pestanaSiguiente`) && this.o.modo === `misiones` || PRk().es(e, `pestanaAnterior`) && this.o.modo === `logros`) return this.o.otra();
      go(this.el, e, t) && e.preventDefault()
    }
    avisar(e, t = `falta`) {
      this.linea.className = `linea-historia ${t}`, this.linea.textContent = e, window.__PR_MENSAJE?.mostrar(this.linea)
    }
    async reclamar(e) {
      let t = await this.o.historia.pedir({
        t: `reclamar`,
        id: e.id
      });
      this.avisar(t.ok ? window.__PR_MISIONES?.cobraste(e.id) ?? J().misiones.cobraste(e.boletos) : ju(t.motivo), t.ok ? `logro` : `falta`), this.enfocar()
    }
    pintar() {
      let e = document.activeElement?.dataset.foco,
        t = this.o.historia.estado,
        n = t?.progreso ?? null,
        r = t?.misiones ?? null;
      this.pintarRecursos(n), r ? this.cuerpo.replaceChildren(...this.o.modo === `misiones` ? this.piezasDeMisiones(r) : this.piezasDeLogros(r)) : this.cuerpo.replaceChildren(k(`div`, {
        class: `cargando-historia`
      }, t?.cargada && !n ? J().misiones.sinStarters : J().misiones.cargando)), this.el.isConnected && E(this.el), e && this.el.querySelector(`[data-foco="${CSS.escape(e)}"]`)?.focus({
        preventScroll: !0
      })
    }
    // Missions and achievements: no resource bar
    pintarRecursos() {
      this.recursos.hidden = !0
    }
    fila(e, n) {
      let {
        titulo: r,
        texto: i
      } = Zb(e.id), a = e.progreso >= e.meta, o = e.reclamada ? k(`span`, {
        class: `cobrada`
      }, J().misiones.cobrada) : a ? this.botonReclamar(e) : k(`span`, {
        class: `sin-reclamar`,
        "aria-hidden": `true`
      });
      return k(`div`, {
        class: `fila-mision${a?` cumplida`:``}${e.reclamada?` cobrada`:``}`,
        "data-forma": `/10 /10`
      }, n ?? null, k(`span`, {
        class: `txt-mision`
      }, k(`b`, {}, r), k(`small`, {}, i)), k(`span`, {
        class: `avance-mision`
      }, Gb(e.progreso, e.meta, Kb(e.meta)), k(`span`, {
        class: `cuenta`
      }, `${Math.min(e.progreso,e.meta)} / ${e.meta}`)), k(`span`, {
        class: `paga`
      }, e.oro ? _(`oro`, e.oro, {
        delta: !0
      }) : null, e.boletos ? _(`boletos`, e.boletos, {
        delta: !0
      }) : null), o)
    }
    botonReclamar(e) {
      let t = D(J().misiones.reclamar, () => void this.reclamar(e), {
        rol: `primario`,
        chico: !0
      });
      return t.dataset.foco = `reclamar:${e.id}`, t
    }
    piezasDeMisiones(e) {
      let r = J().misiones,
        PM = window.__PR_MISIONES;
      return [k(`div`, {
        class: `panel-misiones`,
        "data-forma": `/24 /24`
      }, k(`div`, {
        class: `cab-misiones`
      }, k(`span`, {
        class: `ti`
      }, r.misiones)), k(`div`, {
        class: `lista-misiones`
      }, ...e.misiones.map(t => this.fila(t)))), k(`div`, {
        class: `lado-misiones`,
        "data-forma": `/24 /24`
      }, k(`span`, {
        class: `ti`
      }, PM.ladoTitulo()), ...PM.ladoNotas().map(x => k(`p`, {
        class: `nota`
      }, x)), ...e.legendarios.some(l => l.paradoja) ? [k(`span`, {
        class: `ti`
      }, r.paradoja), k(`div`, {
        class: `grilla-legendarios paradoja`
      }, ...e.legendarios.filter(l => l.paradoja).map(l => this.legendario(l))), k(`p`, {
        class: `nota`
      }, r.notaParadoja)] : [])]
    }
    piezasDeLogros(e) {
      let t = J().misiones;
      return [k(`div`, {
        class: `panel-misiones`,
        "data-forma": `/24 /24`
      }, k(`div`, {
        class: `cab-misiones`
      }, k(`span`, {
        class: `ti`
      }, t.logros)), k(`div`, {
        class: `lista-misiones`
      }, ...e.logros.map(t => this.fila(t, k(`span`, {
        class: `cinta-mision`
      }, Yb(Xb(t.id), t.progreso >= t.meta)))))), k(`div`, {
        class: `lado-misiones legendarios`,
        "data-forma": `/24 /24`
      }, k(`span`, {
        class: `ti`
      }, t.legendarios), k(`div`, {
        class: `grilla-legendarios`
      }, ...e.legendarios.filter(e => !e.paradoja).map(e => this.legendario(e))), k(`p`, {
        class: `nota`
      }, t.notaLegendarios))]
    }
    legendario(e) {
      let t = Ne[e.id],
        n = this.o.especieDe(t.dex),
        r = n ? sn(n, t.nombre) : t.nombre,
        i = be().comoSeAbre[e.faltaEquipo ? `${e.id}:equipo` : e.id],
        a = J().misiones,
        o = this.o.historia.estado?.coleccion.some(e => e.dex === t.dex) ?? !1,
        rev = e.estado === `vencido`,
        s = e.estado === `disponible` && !o || rev,
        c = e.estado === `vencido` ? a.capturado : s ? a.enfrentar(e.nivel) : e.estado === `disponible` ? a.abierto(e.nivel) : i.toUpperCase(),
        l = [k(`span`, {
          class: `fig`
        }, n ? jp(n, `frente`, xx) : null), k(`span`, {
          class: `nom`
        }, e.estado === `bloqueado` ? `???` : r.toUpperCase()), k(`span`, {
          class: `estado-leg`
        }, c)];
      if (!s) return k(`div`, {
        class: `ficha-legendario ${e.estado}`,
        "data-forma": `/8 /8`
      }, ...l);
      let u = k(`button`, {
        class: `ficha-legendario ${e.estado} enfrentar`,
        type: `button`,
        "data-forma": `/8 /8`,
        "data-foco": `legendario:${e.id}`,
        "aria-label": rev ? a.revanchaA(r, e.nivel) : a.enfrentarA(r, e.nivel)
      }, ...l);
      return u.addEventListener(`click`, () => this.o.enfrentar(e.id, rev ? void 0 : e.titulares, rev)), u
    }
  },
  Cx = `.#24476a.#2f5a7c.#3f7290.#5c8fa6.#86b3bf.#dfeaee.#b3cbd4.#3d6b6b.#33604c.#1f3d2b.#2b5434.#3c7040.#3a6a2f.#4b8538.#62a046.#86c057.#2c5527.#a1845a.#7a6340.#c2a678.#5a3a22.#8a5a32.#b47c48.#ff8fb8.#ffe066.#f2f4f8.#3a2414.#55402a`.split(`.`),
  Y = {
    vacio: 0,
    nube: 6,
    nubeSombra: 7,
    lomaLejos: 8,
    lomaCerca: 9,
    arbolSombra: 10,
    arbol: 11,
    arbolLuz: 12,
    pradoOscuro: 13,
    prado: 14,
    pradoClaro: 15,
    puntas: 16,
    pastoAlto: 17,
    camino: 18,
    caminoBorde: 19,
    caminoLuz: 20,
    maderaSombra: 21,
    madera: 22,
    maderaLuz: 23,
    florRosa: 24,
    florAmarilla: 25,
    florBlanca: 26,
    letra: 27,
    tronco: 28
  },
  wx = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
  Tx = (e, t, n) => (wx[(t % 4 + 4) % 4 * 4 + (e % 4 + 4) % 4] ?? 0) < n * 16,
  // A pixel buffer of a scene of w x h; bx, by: also drawn that much past each side (x0..x1, y0..y1)
  Ex = class {
    px;
    w;
    h;
    constructor(e, t, bx = 0, by = 0) {
      this.w = e, this.h = t, this.x0 = -bx, this.x1 = e + bx, this.y0 = -by, this.y1 = t + by, this.anchoTotal = e + 2 * bx, this.altoTotal = t + 2 * by, this.px = new Uint8Array(this.anchoTotal * this.altoTotal)
    }
    pon(e, t, n) {
      let r = Math.round(e) - this.x0,
        i = Math.round(t) - this.y0;
      r < 0 || i < 0 || r >= this.anchoTotal || i >= this.altoTotal || (this.px[i * this.anchoTotal + r] = n)
    }
    de(e, t) {
      let r = e - this.x0,
        i = t - this.y0;
      return r < 0 || i < 0 || r >= this.anchoTotal || i >= this.altoTotal ? 0 : this.px[i * this.anchoTotal + r] ?? 0
    }
    disco(e, t, n, r) {
      for (let i = -n; i <= n; i++)
        for (let a = -n; a <= n; a++) a * a + i * i <= n * n + n && this.pon(e + a, t + i, r)
    }
    rect(e, t, n, r, i) {
      for (let a = t; a < t + r; a++)
        for (let t = e; t < e + n; t++) this.pon(t, a, i)
    }
  };

function Dx(e) {
  let t = [1, 2, 3, 4, 5],
    n = 60 / t.length;
  // Above the scene (bleed): the first colour
  for (let r = e.y0; r < 0; r++)
    for (let n = e.x0; n < e.x1; n++) e.pon(n, r, t[0]);
  for (let r = 0; r < 60; r++) {
    let i = r / n,
      a = Math.min(t.length - 1, Math.floor(i)),
      o = t[Math.min(t.length - 1, a + 1)] ?? 5;
    for (let n = e.x0; n < e.x1; n++) e.pon(n, r, Tx(n, r, (i - a) * .9) ? o : t[a] ?? 1)
  }
}
var Ox = (e, t, n, r) => t - n * (.6 + .4 * Math.sin(e / 23 + r)) - n / 3 * Math.sin(e / 9 + r * 2);

function kx(e) {
  for (let t = e.x0; t < e.x1; t++) {
    for (let n = Math.round(Ox(t, 54, 9, 1.3)); n < 64; n++) e.pon(t, n, Y.lomaLejos);
    for (let n = Math.round(Ox(t, 60, 6, 4.1)); n < 66; n++) e.pon(t, n, Y.lomaCerca)
  }
}

function Ax(e, t, n, r) {
  e.rect(t - 1, n - 4, 2, 4, Y.tronco);
  let i = n - 3 - r;
  e.disco(t, i, r, Y.arbolSombra), e.disco(t - 1, i - 1, r - 1, Y.arbol), e.disco(t - Math.ceil(r / 2), i - Math.ceil(r / 2), Math.max(1, Math.floor(r / 3)), Y.arbolLuz)
}

function jx(e, t) {
  for (let n = e.x0 + 4; n < e.x1; n += 9 + Math.floor(t() * 14)) Math.abs(n - Mx(60)) < 10 || Ax(e, n, 62 + Math.floor(t() * 3), 3 + Math.floor(t() * 4))
}

function Mx(e) {
  return 84 + 26 * Math.sin((e - 60) / 22) - (e - 60) * .35
}
var Nx = e => 1 + (e - 60) * .22;

function Px(e, t) {
  for (let t = 60; t < e.y1; t++)
    for (let n = e.x0; n < e.x1; n++) {
      let r = Math.sin(n / 17 + t / 7) + Math.sin(n / 31 - t / 11) * .8,
        i = r > .9 ? Tx(n, t, Math.min(1, r - .9)) ? Y.pradoClaro : Y.prado : r < -.9 && Tx(n, t, Math.min(1, -r - .9)) ? Y.pradoOscuro : Y.prado;
      e.pon(n, t, t < 63 && Tx(n, t, .5) ? Y.pradoOscuro : i)
    }
  for (let n = 61; n < e.y1; n++) {
    let r = Mx(n),
      i = Nx(n);
    for (let a = Math.floor(r - i); a <= Math.ceil(r + i); a++) {
      let o = Math.abs(a - r) > i - 1;
      e.pon(a, n, o ? Y.caminoBorde : Tx(a, n, .12) || t() < .03 ? Y.caminoLuz : Y.camino)
    }
  }
}
var Fx = [{
    x: 28,
    y: 112,
    rx: 26,
    ry: 11
  }, {
    x: 150,
    y: 104,
    rx: 22,
    ry: 9
  }, {
    x: 214,
    y: 122,
    rx: 30,
    ry: 12
  }],
  Ix = (e, t) => Fx.some(n => ((e - n.x) / n.rx) ** 2 + ((t - n.y) / n.ry) ** 2 <= 1);

function Lx(e, t, n, r, i, a) {
  let o = a ? Y.pastoAlto : Y.pradoOscuro;
  for (let a = 0; a < r; a++) {
    let s = a === r - 1,
      c = s ? i : 0,
      l = s ? Y.puntas : a === r - 2 ? Y.pradoClaro : o;
    e.pon(t - 1 - Math.floor(a / 2) + c, n - a, l), e.pon(t + 1 + Math.floor(a / 2) + c, n - a, l), a > 0 && e.pon(t + c, n - a - 1, s ? Y.puntas : o)
  }
}

function Rx(e, t, n) {
  for (let r = 64; r < e.y1 + 3; r++) {
    let i = (r - 60) / (e.h - 60);
    for (let a = e.x0; a < e.x1; a += 1) {
      let o = Ix(a, r);
      t() > (o ? .18 : .012 + .02 * i) || Math.abs(a - Mx(r)) < Nx(r) + 1 || Lx(e, a, r, Math.max(2, Math.round((o ? 4 : 2) + i * 3)), o || t() < .5 ? n : 0, o)
    }
  }
}

function zx(e, t) {
  let n = [Y.florRosa, Y.florAmarilla, Y.florBlanca];
  for (let r = 0; r < 70; r++) {
    let i = 66 + Math.floor(t() * (e.y1 - 60 - 6)),
      a = e.x0 + Math.floor(t() * (e.x1 - e.x0));
    if (Ix(a, i) || Math.abs(a - Mx(i)) < Nx(i) + 2) continue;
    let o = n[r % n.length] ?? Y.florBlanca;
    e.pon(a, i, o), i > 100 && (e.pon(a + 1, i, o), e.pon(a, i + 1, Y.pradoOscuro))
  }
}

function Bx(e) {
  let t = Mx(73),
    n = Nx(73) + 4;
  for (let r = e.x0; r < e.x1; r++)
    if (!(Math.abs(r - t) < n))
      for (let t of [73, 77]) e.pon(r, t, Y.maderaLuz), e.pon(r, t + 1, Y.madera), e.pon(r, t + 2, Y.maderaSombra);
  for (let r = 3 - 10 * Math.ceil(-e.x0 / 10); r < e.x1; r += 10) Math.abs(r - t) < n + 1 || (e.rect(r, 70, 2, 12, Y.madera), e.rect(r + 1, 70, 1, 12, Y.maderaSombra), e.pon(r, 70, Y.maderaLuz))
}
var Vx = {
  S: [`###`, `#..`, `###`, `..#`, `###`],
  A: [`.#.`, `#.#`, `###`, `#.#`, `#.#`],
  F: [`###`, `#..`, `##.`, `#..`, `#..`],
  R: [`##.`, `#.#`, `##.`, `#.#`, `#.#`],
  I: [`###`, `.#.`, `.#.`, `.#.`, `###`]
};

function Hx(e, t, n) {
  e.rect(t + 2, n + 9, 2, 10, Y.madera), e.rect(t + 27 - 4, n + 9, 2, 10, Y.madera), e.rect(t, n, 27, 10, Y.maderaSombra), e.rect(t + 1, n, 25, 9, Y.madera), e.rect(t + 1, n, 25, 1, Y.maderaLuz), [...`SAFARI`].forEach((r, i) => {
    (Vx[r] ?? []).forEach((r, a) => {
      [...r].forEach((r, o) => {
        r === `#` && e.pon(t + 2 + i * 4 + o, n + 2 + a, Y.letra)
      })
    })
  })
}

// Art drawn past the 240x135 meadow on each side (art px, shown x4): seen only on screens that are not 16:9 (the
// visual margin, hud-stages.js Nn)
var SAFARI_BLEED_X = 60,
  SAFARI_BLEED_Y = 40;

function prado(t, e) {
  return Dx(t), kx(t), jx(t, Ir(7)), Px(t, Ir(11)), Bx(t), Hx(t, 26, 65), zx(t, Ir(23)), Rx(t, Ir(31), e), t
}

// The meadow with its bleed: the wide one drawn past the edges (hills, fence, path and grass go on), with the
// 240x135 one exactly as it is in the middle (its random trees and flowers are not those of the wide one)
function Ux(e) {
  let t = prado(new Ex(240, 135, SAFARI_BLEED_X, SAFARI_BLEED_Y), e),
    n = prado(new Ex(240, 135), e);
  for (let r = 0; r < 135; r++)
    for (let i = 0; i < 240; i++) t.pon(i, r, n.de(i, r));
  return t.px
}

function Wx(e, t, n, r, i) {
  for (let a = 0; a < r; a += 4) {
    let r = 3 + Math.floor(i() * 3);
    e.disco(t + a, n + 2, r, Y.nubeSombra)
  }
  for (let a = 0; a < r; a += 4) {
    let r = 2 + Math.floor(i() * 3);
    e.disco(t + a, n, r, Y.nube)
  }
}

function Gx() {
  let e = new Ex(240, 44),
    t = Ir(41);
  for (let [n, r, i] of [
      [18, 12, 26],
      [92, 26, 18],
      [150, 9, 34],
      [212, 30, 14]
    ]) Wx(e, n, r, i, t);
  // Four times: the sky band is as wide as the screen with its visual margin, all along the scroll
  let n = new Ex(960, 44);
  for (let t = 0; t < 44; t++)
    for (let r = 0; r < 960; r++) n.pon(r, t, e.de(r % 240, t));
  return n.px
}

function Kx(e, t, n, r) {
  let i = k(`canvas`, {
      class: r,
      width: String(t),
      height: String(n),
      "aria-hidden": `true`
    }),
    a = i.getContext(`2d`);
  if (!a) return i;
  let o = a.createImageData(t, n);
  return e.forEach((e, t) => {
    let n = Cx[e] ?? ``;
    n && (o.data[t * 4] = parseInt(n.slice(1, 3), 16), o.data[t * 4 + 1] = parseInt(n.slice(3, 5), 16), o.data[t * 4 + 2] = parseInt(n.slice(5, 7), 16), o.data[t * 4 + 3] = 255)
  }), a.putImageData(o, 0, 0), i
}

function qx() {
  return k(`div`, {
    class: `fondo-safari`,
    "aria-hidden": `true`
  }, ...[Kx(Ux(0), 240 + 2 * SAFARI_BLEED_X, 135 + 2 * SAFARI_BLEED_Y, `prado`), Kx(Ux(1), 240 + 2 * SAFARI_BLEED_X, 135 + 2 * SAFARI_BLEED_Y, `prado viento`)].map(c => (c.style.left = `${-SAFARI_BLEED_X * 4}px`, c.style.top = `${-SAFARI_BLEED_Y * 4}px`, c.style.width = `${c.width * 4}px`, c.style.height = `${c.height * 4}px`, c)), k(`div`, {
    class: `cielo-safari`
  }, Kx(Gx(), 960, 44, `nubes`)), k(`div`, {
    class: `velo-safari`
  }))
}
var Jx = cn(`/items/safari-ball.png`),
  Yx = `120`;

function Xx() {
  let e = e => k(`span`, {
    class: e
  }, k(`img`, {
    src: Jx,
    alt: ``,
    width: Yx,
    height: Yx,
    draggable: `false`
  }));
  return k(`span`, {
    class: `safari-ball`
  }, e(`tapa`), e(`base`))
}

function Zx(e) {
  return e.some(e => e.shiny) ? `shiny` : e.some(e => e.intermedia && !e.repetido) ? `intermedia` : e.some(e => !e.repetido) ? `nuevo` : `repetido`
}

function Qx(e) {
  let {
    canje: t
  } = e, n = J().safari;
  return {
    intermedia: e.pool.intermedias.length > 0 ? {
      titulo: n.intermediaTitulo(e.tasaIntermedia),
      texto: n.intermediaTexto
    } : {
      titulo: n.intermediaDesde,
      texto: n.intermediaDesdeTexto
    },
    nivel: {
      titulo: n.nivelTitulo(e.nivel),
      texto: n.nivelTexto
    },
    repetido: n.repetido(t.oroPorRepetido)
  }
}

function $x(e) {
  let t = J().safari.marca;
  return e.shiny && !e.repetido ? t.shinyNuevo : e.shiny && e.slot !== void 0 ? t.tuyoBrilla : e.repetido ? t.oro(e.oro) : e.intermedia ? t.intermediaNueva : t.nuevo
}
var eS = e => e.repetido && e.oro > 0 && !(e.shiny && e.slot !== void 0);

function tS(e) {
  let t = J().safari.linea,
    n = e.filter(e => e.shiny && (!e.repetido || e.slot !== void 0)).length,
    r = e.filter(e => !e.repetido).length,
    i = n === 0 ? `` : n === 1 ? t.salioShiny : t.salieronShiny(n);
  if (r > 0) return `${i}${t.nuevos(r)}`;
  let a = e.reduce((e, t) => e + (eS(t) ? t.oro : 0), 0),
    o = e.filter(e => typeof e.desde === `number`).length;
  return i.trim() || (o > 0 ? t.subieron(a, t.subieronNivel(o)) : t.todosRepetidos(a))
}

function nS(e, t) {
  let n = new Set(t),
    r = [...e.basicos.map(e => ({
      dex: e,
      tengo: n.has(e),
      intermedia: !1
    })), ...e.intermedias.map(e => ({
      dex: e,
      tengo: n.has(e),
      intermedia: !0
    }))];
  return {
    lugares: r,
    faltan: r.filter(e => !e.tengo).length
  }
}
var rS = 1100,
  iS = 520,
  aS = 1500,
  // Safari, between two rounds: a round of 10 takes 2 s to show up whole (a shiny, the last one), and time to look at it
  ROUND_PAUSE = 6e3,
  oS = {
    w: 98,
    h: 72,
    piso: 2,
    escala: 2,
    centrar: !0
  };

function sS() {
  let e = new Uint32Array(1);
  return crypto.getRandomValues(e), (e[0] ?? 1) % (2 ** 31 - 2) + 1
}
var cS = e => new Promise(t => setTimeout(t, e)),
  lS = class {
    el;
    o;
    escena = k(`div`, {
      class: `escena-safari`,
      "data-forma": `/24 /24`
    });
    lado = k(`div`, {
      class: `lado-safari`,
      "data-forma": `/24 /24`
    });
    recursos = k(`span`, {
      class: `chip-cab recursos`,
      "data-forma": `/ /`,
      role: `group`,
      "aria-label": J().safari.recursos
    });
    linea = k(`div`, {
      class: `linea-historia`
    });
    tirando = !1;
    abriendo = !1;
    anunciando = !1;
    sacados = null;
    // How many to throw (− / + / MAX, up to 100); while a long throw goes on, «quedan» = the ones still to throw
    cantidad = 1;
    lanzando = !1;
    quedan = 0;
    // Set while a long throw waits between two rounds: starts the next one
    nextRound = null;
    cerrado = !1;
    soltar;
    constructor(e) {
      this.o = e;
      let t = Cc(() => e.volver());
      this.el = k(`div`, {
        class: `escenario historia-c safari-pantalla`
      }, qx(), Sc({
        miga: [`HOME`, K().tarjetas.safari],
        derecha: [this.recursos, t]
      }), this.escena, this.lado, this.linea), this.escena.addEventListener(`click`, e => e.target.closest(`button`) || this.nextRound?.()), this.soltar = e.historia.alCambiar(() => this.pintar()), this.pintar(), e.historia.pedir({
        t: `verSafari`
      }).then(e => {
        e.ok || this.avisar(ju(e.motivo))
      })
    }
    cerrar() {
      this.cerrado = !0, this.nextRound?.(), this.soltar()
    }
    // Most throws at once: what the tickets pay for, up to 100 (at least 1)
    maxima() {
      let e = this.o.historia.estado,
        t = e?.safari?.costo ?? 1;
      return Math.max(1, Math.min(100, Math.floor((e?.progreso?.boletos ?? 0) / t)))
    }
    elegirCantidad(e) {
      let t = Math.max(1, Math.min(this.maxima(), e));
      t !== this.cantidad && !this.lanzando && (this.cantidad = t, this.pintar())
    }
    // (not while it is in a friend's chat or in a box on top)
    enfocar() {
      let a = document.activeElement;
      a && a !== document.body && (!this.el.contains(a) || a.closest(`.velo-cuadro`)) || this.el.querySelector(`[data-foco=tirar]:not(:disabled)`)?.focus({
        preventScroll: !0
      })
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      let t = e.target instanceof HTMLElement ? e.target : null;
      if (PRk().es(e, `volver`)) return this.o.volver();
      // Held, it only repeats on − / +: it neither skips the wait between rounds nor pays more throws
      if (e.repeat && PRk().es(e, `principal`) && !t?.matches(`[data-foco=menos],[data-foco=mas]`)) return e.preventDefault();
      if (PRk().principal(e, () => this.el.querySelector(`[data-foco=tirar]:not(:disabled)`)?.click())) return;
      // ↑ / ↓ add and take one throw only on the − / + buttons; elsewhere they move like on every screen
      if ((PRk().es(e, `arriba`) || PRk().es(e, `abajo`)) && t?.matches(`[data-foco=menos],[data-foco=mas]`)) return e.preventDefault(), void this.elegirCantidad(this.cantidad + (PRk().es(e, `arriba`) ? 1 : -1));
      if (PRk().es(e, `safari.tirar10`)) return void this.elegirCantidad(this.maxima());
      go(this.el, e, t) && e.preventDefault()
    }
    avisar(e, t = `falta`) {
      this.linea.className = `linea-historia ${t}`, this.linea.textContent = e, window.__PR_MENSAJE?.mostrar(this.linea)
    }
    // Throws in rounds of 10 (what the server takes at once), one after another: each round shows what came out. Once
    // something was thrown the amount is 1 again (while they go on the button counts down the ones left), so one press too
    // many at the end does not pay for another long throw
    async tirar(e) {
      if (this.tirando || this.abriendo || this.lanzando) return;
      this.lanzando = !0, this.quedan = e;
      for (; this.quedan > 0 && !this.cerrado;) {
        let t = Math.min(10, this.quedan);
        if (!await this.tirarRonda(t)) break;
        this.cantidad = 1, this.quedan -= t, this.quedan > 0 && !this.cerrado && await this.waitRound()
      }
      this.lanzando = !1, this.quedan = 0, this.cantidad = Math.min(this.cantidad, this.maxima()), this.cerrado || (this.pintar(), this.enfocar())
    }
    // The next round starts with the main button (it counts the throws left) or a click on the scene, or by itself after
    // a while
    waitRound() {
      return new Promise(e => {
        let t = setTimeout(() => this.nextRound(), ROUND_PAUSE);
        this.nextRound = () => {
          clearTimeout(t), this.nextRound = null, e()
        }, this.pintar(), this.enfocar()
      })
    }
    async tirarRonda(e) {
      this.tirando = !0, this.sacados = null, delete this.escena.dataset.brillo, this.avisar(``), this.pintar();
      let t = sS(),
        [n] = await Promise.all([(async () => {
          let n = await this.o.historia.pedir({
            t: `safari`,
            id: t,
            tiradas: e
          });
          return !n.ok && n.motivo === `sinRespuesta` ? this.o.historia.pedir({
            t: `safari`,
            id: t,
            tiradas: e
          }) : n
        })(), cS(rS)]);
      this.tirando = !1;
      let r = this.o.historia.estado?.safari?.tirada;
      if (n.ok && r?.id === t) {
        this.abriendo = !0;
        let e = Zx(r.sacados);
        this.escena.dataset.brillo = e, this.pintar(), await cS(iS), e === `shiny` && await this.anunciarShiny(), this.abriendo = !1, this.sacados = r.sacados, this.avisar(tS(r.sacados), `logro`)
      } else n.ok || this.avisar(ju(n.motivo));
      return this.pintar(), this.enfocar(), n.ok && r?.id === t
    }
    async anunciarShiny() {
      this.anunciando = !0, this.avisar(J().safari.shinyAviso, `logro`), this.escena.querySelector(`.centro-safari`)?.append(uS()), await cS(aS), this.anunciando = !1
    }
    pintar() {
      let e = document.activeElement?.dataset.foco,
        t = this.o.historia.estado,
        n = t?.progreso ?? null,
        r = t?.safari ?? null;
      this.pintarRecursos(n), (!this.abriendo || !this.escena.querySelector(`.bola-safari.abierta`)) && this.escena.replaceChildren(...this.piezasDeEscena(n, r)), this.anunciando && !this.escena.querySelector(`.anuncio-shiny`) && this.escena.querySelector(`.centro-safari`)?.append(uS()), this.lado.replaceChildren(...r && n ? this.piezasDelLado(r) : [k(`div`, {
        class: `cargando-historia`
      }, J().safari.abriendo)]), this.el.isConnected && E(this.el), e && this.el.querySelector(`[data-foco="${CSS.escape(e)}"]`)?.focus({
        preventScroll: !0
      })
    }
    pintarRecursos(e) {
      this.recursos.hidden = !e, e && this.recursos.replaceChildren(...PRbarra([`boletos`, `repelentes`, `superrepelentes`], this.o.historia.estado))
    }
    piezasDeEscena(e, t) {
      let n = this.tirando ? ` tirando` : this.abriendo ? ` abierta` : ``,
        r = k(`div`, {
          class: `bola-safari${n}`
        }, k(`span`, {
          class: `rayos-safari`
        }), Xx(), k(`span`, {
          class: `sombra-bola`
        })),
        i = t?.costo ?? 1,
        a = J().safari,
        ocupado = this.tirando || this.abriendo || this.lanzando,
        // «THROW 10 POKÉ BALLS [ticket] [repel]»: the button already says how many; only when the repels fall short do both
        // icons get their ×N. While a long throw goes on it counts down the ones still to throw
        s = () => {
          let n = this.lanzando ? this.quedan : this.cantidad,
            c = pr(``, () => this.nextRound ? this.nextRound() : void this.tirar(this.cantidad)),
            PRr = window.__PR_REPELENTE?.enBoton(e, n);
          let PRx = PRr && PRr.n < n;
          c.append(a.tirar(n), we(`boletos`), ...PRx ? [`×${n}`] : [], ...PRr ? [we(PRr.recurso), ...PRx ? [`×${PRr.n}`] : []] : []);
          return c.append(T(`principal`)), c.dataset.foco = `tirar`, c.disabled = ocupado && !this.nextRound || !e || !t || e.boletos < n * i, c
        },
        // − / + / MAX next to it, styled like the old THROW 10. − and + go with ↓ ↑ without showing them (the arrows
        // drawn in the key chip looked like a second button)
        m = (n, r, s, c) => {
          let l = O(n, () => this.elegirCantidad(r()));
          // − / + also with the gamepad's subtract / add (prSumaResta)
          return s && l.append(T(s)), l.dataset.foco = c, c === `mas` ? l.dataset.sumar = `` : c === `menos` && (l.dataset.restar = ``), l.disabled = ocupado || !e || !t || r() === this.cantidad, l
        },
        c = this.sacados ? [k(`span`, {
          class: `rayos-safari fijos`
        }), this.revelados(this.sacados)] : [r];
      let prQ = t ? Qx(t) : null;
      return [k(`span`, {
        class: `marca-ctx`,
        "data-forma": `/ /`
      }, a.zona), prQ ? k(`span`, {
        class: `ayuda-recuadro`
      }, tv(`${prQ.intermedia.texto} ${prQ.nivel.texto} ${prQ.repetido}`, {
        lado: `abajo`,
        alinear: `der`
      })) : null, k(`div`, {
        class: `centro-safari`
      }, ...c, this.abriendo ? k(`span`, {
        class: `destello-safari`
      }) : null, ...fS(this.abriendo || this.sacados !== null)), k(`div`, {
        class: `acciones-safari`
      }, s(), k(`div`, {
        class: `cantidad-safari`,
        role: `group`
      }, m(`−`, () => Math.max(1, this.cantidad - 1), null, `menos`), m(`+`, () => Math.min(this.maxima(), this.cantidad + 1), null, `mas`), m(a.maximo, () => this.maxima(), `safari.tirar10`, `maximo`)))]
    }
    revelados(e) {
      return k(`div`, {
        class: `sacados${e.length>5?` de-diez`:``}`,
        style: `--columnas: ${e.length>5?Math.ceil(e.length/2):e.length}`
      }, ...e.map(e => {
        let t = this.o.especieDe(e.dex),
          n = e.shiny === !0;
        return k(`div`, {
          class: `sacado${e.repetido?` repetido`:` nuevo`}${e.intermedia?` intermedia`:``}${n?` shiny`:``}`,
          "data-tipo": t ? this.o.tipo(t) : void 0,
          "data-forma": `/8 /8`
        }, t ? jp(t, `frente`, oS, n) : null, k(`span`, {
          class: `nom`
        }, t ? this.o.nombre(t).toUpperCase() : `#${e.dex}`), k(`span`, {
          class: `nv${typeof e.desde === `number` ? ` subio` : ``}`
        }, typeof e.desde === `number` ? `${w().nv} ${e.desde}→${e.nivel}` : `${w().nv} ${e.nivel}`), k(`span`, {
          class: `marca`
        }, eS(e) ? _(`oro`, e.oro, {
          delta: !0,
          conNombre: !0
        }) : $x(e)), ...n ? dS() : [])
      }))
    }
    piezasDelLado(e) {
      let t = Qx(e),
        n = J().safari,
        r = nS(e.pool, Cu(this.o.historia.estado?.coleccion ?? [])),
        i = e.pool.intermedias.length > 0 ? n.regla(e.nivel, e.tasaIntermedia) : n.reglaSinIntermedias(e.nivel);
      return [k(`div`, {
        class: `cab-pool`
      }, k(`span`, {
        class: `ti`
      }, n.elPool), k(`b`, {
        class: `faltan${r.faltan===0?` completo`:``}`
      }, r.faltan === 0 ? n.todos : n.faltan(r.faltan, r.lugares.length))), k(`div`, {
        class: `pool-safari`,
        role: `list`,
        "aria-label": n.poolDeHoy
      }, ...r.lugares.map(e => this.lugarDelPool(e.dex, e.tengo, e.intermedia))), k(`p`, {
        class: `regla-safari`
      }, k(`span`, {}, i))]
    }
    lugarDelPool(e, t, n) {
      let r = this.o.especieDe(e),
        i = r ? this.o.nombre(r) : `#${e}`,
        a = J().safari;
      return k(`span`, {
        class: `pool-pk${t?``:` falta`}${n?` inter`:``}`,
        role: `listitem`,
        "aria-label": `${t?i:a.faltaUno}${n?a.intermedio:``}`
      }, r ? Ep(r, `frente`, 1, 30, 30) : null)
    }
  };

function uS() {
  let e = J().safari;
  return k(`div`, {
    class: `anuncio-shiny`,
    role: `status`,
    "aria-label": e.salioShiny
  }, k(`div`, {
    class: `cartel-shiny`
  }, Ap(4), k(`b`, {}, e.cartelShiny), Ap(4)))
}

function dS() {
  return Array.from({
    length: 4
  }, (e, t) => k(`span`, {
    class: `titila-shiny t${t+1}`
  }, Ap(1)))
}

function fS(e) {
  return e ? Array.from({
    length: 8
  }, () => k(`i`, {
    class: `chispa-safari`
  })) : []
}
// Berries, consumables and crystals no longer rise with each purchase; same as PASO_PRECIO in local-server.js.
// Policies (class cristal) still use the equipable curve (mS).
var pS = {
  baya: {
    paso: 0,
    tope: 1
  },
  consumible: {
    paso: 0,
    tope: 1
  },
  cristal: {
    paso: 0,
    tope: 1
  },
  equipable: {
    paso: .25,
    tope: 2
  },
  evolucion: {
    paso: .25,
    tope: 2
  },
  pocion: {
    paso: 0,
    tope: 1
  }
};

function mS(e, t) {
  let n = e.efecto?.k === `seguro` || e.efecto?.k === `seguroFallo` ? pS.equipable : pS[e.clase];
  return Math.round(e.precio * Math.min(n.tope, 1 + n.paso * Math.max(0, t)) / 5) * 5
}
var hS = (e, t) => e.desde === 0 || dt(t, e.desde - 1),
  gS = [`entrenamiento`, `baya`, `consumible`, `cristal`, `equipable`, `mega`, `evolucion`];

function _S(e, t) {
  let n = gS.length,
    r = gS.indexOf(e);
  return gS[(((r < 0 ? 0 : r) + t) % n + n) % n] ?? `baya`
}

function vS(e) {
  return e.efecto.k === `resiste` || e.efecto.k === `tipo` || e.efecto.k === `zTipo` || e.efecto.k === `gema` ? e.efecto.tipo : null
}

function yS(e) {
  return e.filter(e => !e.shiny).sort((e, t) => t.nivel - e.nivel || e.slot - t.slot)
}

function bS(e, t) {
  let n = e.efecto,
    r = n.k === `piedra` ? e => qt(e.dex).some(e => e.piedra === n.piedra) : n.k === `cable` ? e => qt(e.dex).some(e => e.intercambio === !0) : n.k === `tipo` || n.k === `gema` || n.k === `zTipo` ? e => e.tipos.includes(n.tipo) : n.k === `zExclusivo` ? e => e.dex === n.dex : n.k === `dinamax` ? e => window.__PR_MEGA_COMBATE?.formasParaAtlas?.(e.dex)?.some(forma => forma.key.endsWith(`-gmax`)) : n.k === `mega` ? e => e.dex === n.base : n.especies ? e => n.especies.includes(e.dex) : null;
  if (!r) return null;
  let i = new Set,
    a = [];
  for (let e of t) !i.has(e.dex) && r(e) && (i.add(e.dex), a.push(e.nombre));
  return a
}

function xS(e, t = 3) {
  if (e.length === 0) return W().loUsan.nadie;
  let n = e.slice(0, t).join(`, `);
  return e.length > t ? W().loUsan.usanYMas(n, e.length - t) : W().loUsan.usan(n)
}
var SS = 255;

function CS(e, t) {
  for (let n = 0; n <= SS; n++)
    if (mS(e, n) === t) return mS(e, n + 1);
  return t
}
var wS = 0,
  TS = -1,
  ES = -2,
  PRP = -3,
  // Repel and Super Repel (shop-repel.js)
  RPS = -4,
  SRP = -5,
  DS = {
    w: 56,
    h: 40,
    piso: 2,
    escala: 1
  },
  kS = e => e.motivo === `bloqueado` ? W().bloqueado : ju(e.motivo);

function AS(e, t) {
  return e.o ? cg(e.o, t) : window.__PR_TIENDA_ENT?.es(e.id) ? sg(window.__PR_TIENDA_ENT.icono(e.id), t) : e.id === PRP ? sg(`parche`, t) : window.__PR_REPELENTE?.es(e.id) ? sg(window.__PR_REPELENTE.icono(e.id), t) : e.id === ES ? dg(t) : e.id === TS ? ug(t) : lg(t)
}

function jS(e) {
  let t = W().queSeCompra;
  return e.o ? e.cantidad > 1 ? t.objetos(e.nombre, e.cantidad) : e.nombre : window.__PR_TIENDA_ENT?.es(e.id) ? window.__PR_TIENDA_ENT.queSeCompra(e.id) : e.id === wS ? (e.cantidad > 1 ? t.boletos(e.cantidad) : t.boleto) : window.__PR_REPELENTE?.es(e.id) ? window.__PR_REPELENTE.queSeCompra(e.cantidad, e.id) : e.id === PRP ? window.__PR_PARCHE.queSeCompra() : e.id === ES ? t.polvo : t.caramelo(e.cantidad)
}

function MS() {
  return W().textoDelBoleto
}

function NS() {
  return W().textoDelCaramelo
}

function PS() {
  return W().textoDelPolvo
}
var FS = class e {
    el;
    o;
    siempre = k(`div`, {
      class: `siempre-market`
    });
    pestanas = k(`div`, {
      class: `pestanas-market`,
      "aria-label": W().objetos
    });
    grilla = k(`div`, {
      class: `grilla-market`,
      role: `tabpanel`
    });
    ficha = k(`div`, {
      class: `ficha-market`,
      "data-forma": `/24 /24`
    });
    recursos = k(`span`, {
      class: `chip-cab recursos`,
      "data-forma": `/ /`,
      role: `group`,
      "aria-label": W().tusRecursos
    });
    linea = k(`p`, {
      class: `linea-market`,
      "aria-live": `polite`
    });
    viendo = TS;
    pestana = `entrenamiento`;
    comprado = null;
    cantidad = 1;
    cantidadTexto = null;
    paraBrillar = null;
    buscado = {
      pokemon: ``,
      objeto: ``
    };
    enviando = !1;
    quitar;
    constructor(e) {
      this.o = e;
      let pv = window.__PR_TIENDA_VER;
      window.__PR_TIENDA_VER = null, pv && (this.viendo = pv.id, pv.slot !== void 0 && (this.paraParche = pv.slot));
      let t = Cc(() => e.volver());
      this.el = k(`div`, {
        class: `escenario historia-c historia-market`,
        "data-hombros": `1`
      }, _t({
        modo: `lectura`
      }), Sc({
        miga: Hd(`market`),
        derecha: [this.recursos, t]
      }), k(`div`, {
        class: `izq-market`
      }, k(`span`, {
        class: `ti`
      }, W().cabecera), this.siempre, this.pestanas, this.grilla), this.ficha, this.linea), this.el.addEventListener(`click`, ev => this.prConMando(ev)), this.el.addEventListener(`keydown`, ev => {
        // The main key held: only its first press counts, or it would go on from the search or a card to BUY / SELL
        ev.repeat && PRk().es(ev, `principal`) && (ev.preventDefault(), ev.stopPropagation())
      }, !0), this.quitar = e.historia.alCambiar(() => this.pintar()), this.pintar(), e.historia.pedir({
        t: `market`
      }).then(e => {
        e.ok || this.decir(kS(e), !0)
      })
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || this.el.querySelector(`.velo-cuadro`)) return;
      if (PRk().es(e, `volver`)) return document.documentElement.classList.contains(`modo-mando`) && this.prAtras() ? e.preventDefault() : this.o.volver();
      // In the amount field the letters and ← → are for typing; ↑ ↓ still move between buttons
      if (e.target instanceof HTMLInputElement) return (PRk().es(e, `arriba`) || PRk().es(e, `abajo`)) && go(this.el, e, e.target) && e.preventDefault();
      if (PRk().es(e, `tienda.comprar`)) return this.confirmar();
      if (PRk().es(e, `tienda.vender`)) return this.confirmarVenta();
      if (PRk().es(e, `buscar`)) return e.preventDefault(), this.ficha.querySelector(`[data-foco="buscar"]`)?.focus();
      let t = PRk().es(e, `pestanaAnterior`) ? -1 : PRk().es(e, `pestanaSiguiente`) ? 1 : 0;
      if (t) return this.elegirPestana(_S(this.pestana, t));
      go(this.el, e, e.target instanceof HTMLElement ? e.target : null) && e.preventDefault()
    }
    enfocar() {
      this.el.querySelector(`[data-foco="ob:${this.viendo}"]`)?.focus({
        preventScroll: !0
      })
    }
    soltar() {
      this.quitar()
    }
    estado() {
      return this.o.historia.estado
    }
    oferta(e, c = 1) {
      let t = this.estado(),
        n = t?.catalogo?.find(t => t.objeto === e.id)?.precio ?? null;
      return {
        id: e.id,
        nombre: an(e),
        o: e,
        precio: n != null ? n * c : null,
        cantidad: c,
        abierto: hS(e, t?.progreso?.newGamePlus > 0 ? -1 : t?.progreso?.medallas ?? 0),
        // Shop only: "tiene" = in the inventory + equipped on a Pokémon; "libres" = only the unequipped ones (the ones that can be sold)
        tiene: (t?.inventario.find(t => t.objeto === e.id)?.cantidad ?? 0) + (e.clase === `equipable` || e.clase === `baya` || e.clase === `consumible` || e.clase === `cristal` ? this.o.coleccion().filter(t => t.equipable === e.id || t.baya === e.id).length : 0),
        libres: t?.inventario.find(t => t.objeto === e.id)?.cantidad ?? 0,
        // what can be sold: the unequipped ones minus what any team (not just the active one) still needs
        vendibles: window.__PR_VENTA?.vendibles(e.id) ?? t?.inventario.find(t => t.objeto === e.id)?.cantidad ?? 0
      }
    }
    // Ticket and Repel: the amount of the detail panel, like rare candies
    ofertaDelBoleto(c = 1) {
      let e = this.estado();
      return {
        id: wS,
        nombre: W().nombres.boleto,
        o: null,
        precio: e?.boleto?.precio != null ? e.boleto.precio * c : null,
        cantidad: c,
        abierto: !0,
        tiene: e?.progreso?.boletos ?? 0
      }
    }
    ofertaDelCaramelo(e) {
      let t = this.estado(),
        n = t?.caramelo ? Ce(t.caramelo.compras, e) : null;
      return {
        id: TS,
        nombre: W().nombres.caramelo,
        o: null,
        precio: n,
        cantidad: e,
        abierto: !0,
        tiene: t?.progreso?.caramelos ?? 0
      }
    }
    ofertaDelPolvo() {
      let e = this.estado();
      return {
        id: ES,
        nombre: W().nombres.polvo,
        o: null,
        precio: e?.polvoIris?.precio ?? null,
        cantidad: 1,
        abierto: !0,
        tiene: e?.coleccion.filter(e => e.shiny).length ?? 0
      }
    }
    elegidoParaBrillar() {
      return yS(this.o.coleccion()).find(e => e.slot === this.paraBrillar) ?? null
    }
    ofertaDe(e, enFicha) {
      if (e === wS) return this.ofertaDelBoleto(enFicha ? this.cantidad : 1);
      if (window.__PR_REPELENTE?.es(e)) return window.__PR_REPELENTE.oferta(this.estado(), enFicha ? this.cantidad : 1, e) ?? null;
      // Shop «Training» tab (shop-training.js). In the detail panel (enFicha) vitamins use the chosen amount;
      // the cards always show one
      if (window.__PR_TIENDA_ENT?.es(e)) return window.__PR_TIENDA_ENT.oferta(e, this.estado(), enFicha ? this : null);
      if (e === PRP) return window.__PR_PARCHE?.oferta(this.estado()) ?? null;
      if (e === ES) return this.ofertaDelPolvo();
      if (e === TS) return this.ofertaDelCaramelo(this.cantidad);
      // Potions: in the detail panel, the chosen amount (fixed price)
      let t = Zt.find(t => t.id === e);
      return t ? this.oferta(t, enFicha && t.clase === `pocion` ? this.cantidad : 1) : null
    }
    pintar() {
      this.recursos.replaceChildren(...PRbarra([`oro`, `caramelos`, `boletos`, `repelentes`, `superrepelentes`], this.estado()));
      let t = document.activeElement?.dataset.foco;
      this.siempre.replaceChildren(this.carta(this.ofertaDelCaramelo(1)), this.carta(this.ofertaDelBoleto()), ...window.__PR_REPELENTE ? [this.carta(this.ofertaDe(RPS)), this.carta(this.ofertaDe(SRP))] : [], ...Zt.filter(e => e.clase === `pocion`).map(e => this.carta(this.oferta(e))), this.carta(this.ofertaDelPolvo())), PRpestanas(gS.map(e => ({
        id: e,
        texto: (e === `entrenamiento` ? window.__PR_TIENDA_ENT?.titulo() : hg.find(t => t.clase === e)?.titulo) ?? e,
        ayuda: (e === `entrenamiento` ? window.__PR_TIENDA_ENT?.nota() : hg.find(t => t.clase === e)?.nota) ?? ``
      })), this.pestana, e => this.elegirPestana(e), {
        caja: this.pestanas
      });
      let n = Zt.filter(e => this.pestanaDe(e) === this.pestana);
      this.pestana === `cristal` && n.sort((e, t) => {
        // Exclusivos: Pikastal, Eeveestal, Snorlastal, Mewstal, Alo-Raistal, Ash-Pikastal
        let o = {
          155: 155,
          159: 155.1,
          160: 155.2,
          158: 155.3,
          157: 155.4,
          156: 155.5
        };
        return (o[e.id] ?? e.id) - (o[t.id] ?? t.id)
      });
      // Exclusives: the ones of a species, the two Tera items, the Dynamax Band and the Mega Stones
      let grupos = [`teraNatural`, `teraAstral`, `dinamax`, `mega`];
      this.pestana === `mega` && n.sort((e, t) => grupos.indexOf(e.efecto.k) - grupos.indexOf(t.efecto.k));
      // «Training» tab: vitamins and Mochi as big cards, the 21 mints as small ones (shop-training.js)
      let ent = this.pestana === `entrenamiento` ? window.__PR_TIENDA_ENT : null;
      this.grilla.replaceChildren(k(`div`, {
        class: `cartas-market`
      }, ...ent ? ent.grandes().map(e => this.carta(this.ofertaDe(e))) : n.filter(e => !vS(e)).map(e => this.carta(this.oferta(e)))), k(`div`, {
        class: `compactas-market`
      }, ...ent ? ent.chicas().map(e => this.carta(this.ofertaDe(e))) : n.filter(e => vS(e)).map(e => this.carta(this.oferta(e))))), this.pintarFicha(), this.el.isConnected && E(this.el), t && this.el.querySelector(`[data-foco="${CSS.escape(t)}"]`)?.focus({
        preventScroll: !0
      })
    }
    elegirPestana(e) {
      e !== this.pestana && (this.pestana = e, this.pintar(), this.prFocoPestana(e))
    }
    pestanaDe(e) {
      return e.efecto.k === `mega` || e.efecto.especies || e.efecto.k === `dinamax` || e.efecto.k === `teraNatural` || e.efecto.k === `teraAstral` ? `mega` : e.clase
    }
    carta(e) {
      let t = (ny(e.o?.desde ?? e.desde ?? 0) ?? ((e.o?.desde ?? e.desde) > 8 ? W().carta.liga : ``)),
        n = e.o ? vS(e.o) : null,
        ch = window.__PR_TIENDA_ENT?.chip(e.id, k) ?? null,
        r = e.abierto ? k(`span`, {
          class: `precio`
        }, _(`oro`, e.precio ?? 0)) : k(`span`, {
          class: `desde`
        }, W().carta.desde(t));
      e.precio === null && e.abierto && r.replaceChildren(k(`b`, {}, `…`));
      let i = k(`button`, {
        class: `carta-objeto${n||ch?` compacta`:``}${e.abierto?``:` bloqueado`}${e.id===this.viendo?` viendo`:``}`,
        type: `button`,
        "data-foco": `ob:${e.id}`,
        "data-forma": `/8 /8`,
        "aria-label": e.abierto ? e.nombre : W().carta.bloqueada(e.nombre, t)
      }, AS(e, n || ch ? 2 : 3), n ? dr(n) : ch ? ch : k(`span`, {
        class: `nom`
      }, e.nombre), r, e.tiene > 0 ? k(`span`, {
        class: `tiene`
      }, `×${e.tiene}`) : null);
      return i.addEventListener(`click`, () => this.ver(e.id)), i.addEventListener(`focus`, () => this.ver(e.id)), i
    }
    // Another item starts again from 1
    ver(e) {
      e !== this.viendo && (this.el.querySelector(`.carta-objeto.viendo`)?.classList.remove(`viendo`), this.el.querySelector(`[data-foco="ob:${e}"]`)?.classList.add(`viendo`), this.viendo = e, this.cantidad = 1, this.cantidadTexto = null, this.pintarFicha(), E(this.ficha))
    }
    trabaDe(e) {
      let t = W().ficha;
      return e.abierto ? e.precio === null ? t.cargandoPrecios : e.o && e.tiene >= (e.o.max ?? Jt.porObjeto) ? t.maximo(e.o.max ?? Jt.porObjeto) : e.o && e.tiene + e.cantidad > (e.o.max ?? Jt.porObjeto) ? t.caben((e.o.max ?? Jt.porObjeto) - e.tiene) : (this.estado()?.progreso?.oro ?? 0) < e.precio ? t.sinOro : window.__PR_TIENDA_ENT?.es(e.id) ? window.__PR_TIENDA_ENT.traba(this, e.id) : e.id === PRP ? window.__PR_PARCHE.traba(this) : e.id === ES && yS(this.o.coleccion()).length === 0 ? t.yaBrilla : e.id === ES && !this.elegidoParaBrillar() ? t.elegiA : null : t.seVendeDesde((ny(e.o?.desde ?? e.desde ?? 0) ?? ((e.o?.desde ?? e.desde) > 8 ? W().carta.liga : ``)))
    }
    static cuantos(e) {
      let t = W().ficha.tenes;
      return e.o ? t.objeto(e.tiene) : window.__PR_REPELENTE?.es(e.id) ? window.__PR_REPELENTE.cuantos(e.tiene, e.id) : e.id === ES ? t.shiny(e.tiene) : e.id === TS ? t.caramelos(e.tiene) : t.boletos(e.tiene)
    }
    // Amount of rare candies, tickets, repels and vitamins: a number field (from 1, up to 5 digits) and MAX, the most
    // the gold pays for (l = its own label, shop-training.js). What is typed stays as typed (also empty) until the
    // field loses focus, so the panel can be repainted while typing
    cantidades(l) {
      let t = k(`input`, {
        type: `text`,
        inputmode: `numeric`,
        maxlength: `5`,
        spellcheck: `false`,
        autocomplete: `off`,
        "aria-label": l ?? W().cuantosCaramelos,
        "data-foco": `cantidad`
      });
      t.value = this.cantidadTexto ?? String(this.cantidad);
      t.addEventListener(`focus`, () => t.select());
      t.addEventListener(`input`, () => {
        let n = t.value.replace(/\D/g, ``);
        n !== t.value && (t.value = n), this.cantidadTexto = n, this.elegirCantidad(Math.max(1, parseInt(n, 10) || 1), !0)
      });
      t.addEventListener(`blur`, () => {
        this.cantidadTexto = null, t.value = String(this.cantidad)
      });
      t.addEventListener(`keydown`, e => {
        PRk().es(e, `principal`) && (e.preventDefault(), e.stopPropagation(), this.confirmar())
      });
      let n = O(W().cantidadMaxima, () => this.elegirCantidad(this.cantidadMaxima()), `chico`);
      return n.dataset.foco = `cantidad-max`, k(`div`, {
        class: `cantidad-market`,
        role: `group`,
        "aria-label": l ?? W().cuantosCaramelos
      }, k(`label`, {
        class: `campo`,
        "data-forma": `/ /`
      }, t), n)
    }
    // Search over one of the card's lists, as PREPARE GIFT's but the size of the amount row: the list is filtered while
    // typing, RESET empties it and ENTER goes to the first one found. datos: the Pokémon or the item of each child of the
    // list, in order; tipo: pokemon or objeto (each one keeps its text while the shop is open)
    buscador(lista, datos, tipo) {
      let t = W().ficha.buscador,
        todos = [...lista.children],
        campo = k(`input`, {
          type: `search`,
          placeholder: t.campo[tipo],
          maxlength: `20`,
          spellcheck: `false`,
          autocomplete: `off`,
          "aria-label": t.etiqueta[tipo],
          "data-foco": `buscar`
        }),
        filtrar = () => {
          let q = this.buscado[tipo],
            vistos = todos.filter((e, i) => tipo === `pokemon` ? Zp(q, datos[i].nombre, datos[i].key, datos[i].dex) : Xp(datos[i].nombre).includes(Xp(q.trim())));
          lista.replaceChildren(...vistos.length ? vistos : [k(`p`, {
            class: `nota`
          }, t.nada[tipo])])
        },
        poner = e => {
          this.buscado[tipo] = e, filtrar(), lista.scrollTop = 0
        },
        boton = O(t.restablecer, () => {
          poner(campo.value = ``), campo.focus()
        }, `chico`);
      campo.value = this.buscado[tipo], filtrar();
      campo.addEventListener(`input`, () => poner(campo.value.slice(0, 20)));
      campo.addEventListener(`keydown`, e => {
        // (a letter as the main key is typed; the gamepad's comes from the game itself)
        if (PRk().es(e, `principal`) && (e.key.length > 1 || !e.isTrusted)) {
          let b = campo.value.trim() && lista.querySelector(`button`);
          e.preventDefault(), e.stopPropagation(), b && Oo(b)
        } else PRk().es(e, `volver`) && campo.value && (e.preventDefault(), e.stopPropagation(), poner(campo.value = ``))
      });
      return boton.dataset.foco = `restablecer`, [k(`div`, {
        class: `cantidad-market buscar-market`,
        role: `search`
      }, k(`label`, {
        class: `campo`,
        "data-forma": `/ /`
      }, campo), boton), lista]
    }
    // MAX: how many of the item being viewed the gold pays for (at least 1); vitamins also stop at the ones that still
    // add EV to the chosen Pokémon
    cantidadMaxima() {
      let e = this.estado(),
        t = this.viendo,
        ent = window.__PR_TIENDA_ENT?.es(t) ? window.__PR_TIENDA_ENT : null,
        po = Zt.find(o => o.id === t && o.clase === `pocion`),
        n = t === TS ? e?.caramelo?.precio : t === wS ? e?.boleto?.precio : window.__PR_REPELENTE?.es(t) ? window.__PR_REPELENTE.precioUno(e, t) : ent ? ent.precioUno(t) : po ? e?.catalogo?.find(c => c.objeto === t)?.precio : null,
        r = n > 0 ? Math.floor((e?.progreso?.oro ?? 0) / n) : 1,
        // Potions: also what still fits in the bag
        i = ent ? ent.utiles(this, t) : po ? (po.max ?? Jt.porObjeto) - (this.oferta(po).tiene ?? 0) : null;
      return Math.max(1, Math.min(99999, r, i ?? r))
    }
    elegirCantidad(e, escribiendo) {
      if (!escribiendo) this.cantidadTexto = null;
      if (e === this.cantidad && escribiendo) return;
      let t = escribiendo ? this.ficha.querySelector(`[data-foco="cantidad"]`) : null,
        n = t ? t.selectionStart : null;
      this.cantidad = e, this.pintarFicha(), E(this.ficha);
      let r = this.ficha.querySelector(`[data-foco="cantidad"]`);
      t && r && (r.focus({
        preventScroll: !0
      }), r.setSelectionRange(n, n))
    }
    pintarFicha() {
      let t = this.ofertaDe(this.viendo, !0);
      if (!t) return void this.ficha.replaceChildren();
      let anterior = this.ficha.querySelector(`.brillo-market, .inventario-market`),
        desplazamiento = anterior?.scrollTop ?? 0,
        n = this.trabaDe(t),
        r = t.id === ES,
        pp = t.id === PRP,
        ent = window.__PR_TIENDA_ENT?.es(t.id) ? window.__PR_TIENDA_ENT : null,
        i = t.id === TS,
        a = W(),
        o = r || pp || ent ? a.ficha.verbos.comprarYUsar : a.ficha.verbos.comprar,
        oro = e => k(`span`, {
          class: `precio-btn`
        }, k(`span`, {
          class: `precio-txt`
        }, `${e[0]} · ${e[1]}`), k(`img`, {
          class: `oro-btn`,
          src: cn(`${og}oro.png`),
          alt: ``,
          draggable: `false`
        })),
        c = D(t.precio === null ? o : oro([o, t.precio]), () => this.confirmar(), {
          rol: `primario`,
          chico: !0,
          tecla: `tienda.comprar`
        });
      c.disabled = n !== null || this.enviando, c.dataset.foco = `comprar`;
      let venta = t.o && t.precio !== null ? Math.max(5, Math.round(t.precio / 2 / 5) * 5) : null,
        // SELL: the standard secondary button next to BUY (the main one)
        v = t.o ? D(venta === null ? a.ficha.verbos.vender : oro([a.ficha.verbos.vender, venta]), () => this.confirmarVenta(), {
          chico: !0,
          tecla: `tienda.vender`,
          clase: `vender`
        }) : null;
      v && (v.disabled = (t.vendibles ?? t.libres ?? t.tiene) <= 0 || venta === null || this.enviando, v.dataset.foco = `vender`);
      let l = t.o ? hg.find(e => e.clase === t.o?.clase)?.titulo ?? `` : i ? w().recursos.visible.caramelos[1] : window.__PR_REPELENTE?.es(t.id) ? window.__PR_REPELENTE.etiqueta(t.id) : ent ? ent.etiqueta(t.id) : pp ? window.__PR_PARCHE.etiqueta() : r ? a.ficha.etiquetas.paraSiempre : w().recursos.visible.boletos[1];
      this.ficha.replaceChildren(k(`div`, {
        class: `cab-ficha`
      }, k(`span`, {
        class: `marco-objeto`
      }, AS(t, 6)), k(`div`, {}, k(`span`, {
        class: `clase`
      }, l), k(`h3`, {}, t.nombre))), k(`p`, {
        class: `efecto`
      }, t.o ? pg(t.o) : i ? NS() : window.__PR_REPELENTE?.es(t.id) ? window.__PR_REPELENTE.efecto(t.id) : ent ? ent.efecto(t.id) : pp ? window.__PR_PARCHE.efecto() : r ? PS() : MS()), k(`p`, {
        class: `nota`
      }, ent ? ent.cuantos(this, t.id) : pp ? window.__PR_PARCHE.cuantos(this) : e.cuantos(t), n && !(ent && n === ent.cuantos(this, t.id)) ? ` ${n}` : ``), ...[this.quienesLoUsan(t)].filter(e => e !== null), ...i ? [this.cantidades()] : t.id === wS ? [this.cantidades(a.cuantosBoletos)] : window.__PR_REPELENTE?.es(t.id) ? [this.cantidades(window.__PR_REPELENTE.cuantas(t.id))] : ent?.conCantidad?.(t.id) ? [this.cantidades(ent.cuantas())] : t.o?.clase === `pocion` ? [this.cantidades(a.cuantasPociones)] : [], k(`div`, {
        class: `acciones-ficha`
      }, k(`div`, {
        class: `fila-precios`
      }, c, ...v ? [v] : []), this.equiparAhora(t)), ...(ent || pp) && !t.abierto ? [k(`p`, {
        class: `nota`
      }, a.bloqueado)] : ent ? ent.seccion(this, {
        k: k,
        jp: jp,
        DS: DS,
        grito: h,
        nv: w().nv
      }, t.id) : pp ? window.__PR_PARCHE.seccion(this, {
        k: k,
        jp: jp,
        DS: DS,
        grito: h,
        nv: w().nv
      }) : r ? [k(`span`, {
        class: `ti`
      }, a.ficha.etiquetas.quien), ...this.aQuienBrillar()] : [k(`span`, {
        class: `ti`
      }, a.ficha.etiquetas.inventario), ...this.inventario()]);
      let actual = this.ficha.querySelector(`.brillo-market, .inventario-market`);
      anterior && actual && anterior.className === actual.className && anterior.getAttribute(`aria-label`) === actual.getAttribute(`aria-label`) && (actual.scrollTop = desplazamiento)
    }
    aQuienBrillar() {
      let e = yS(this.o.coleccion());
      return e.length === 0 ? [k(`p`, {
        class: `nota`
      }, W().ficha.etiquetas.todoBrilla)] : this.buscador(k(`div`, {
        class: `brillo-market`,
        role: `listbox`,
        "aria-label": W().aQuienBrillar
      }, ...e.map(e => {
        let t = e.slot === this.paraBrillar,
          n = k(`button`, {
            class: `cand-brillo${t?` elegido`:``}`,
            type: `button`,
            role: `option`,
            "aria-selected": String(t),
            "data-foco": `brillo:${e.slot}`
          }, jp(prSpriteKey(e), `frente`, DS), k(`span`, {
            class: `nv`
          }, `${w().nv} `, k(`b`, {}, String(e.nivel))));
        return n.addEventListener(`click`, () => {
          this.paraBrillar !== e.slot && h(e.key), this.paraBrillar = e.slot, this.pintarFicha(), E(this.ficha), this.ficha.querySelector(`[data-foco="brillo:${e.slot}"]`)?.focus({
            preventScroll: !0
          })
        }), n
      })), e, `pokemon`)
    }
    quienesLoUsan(e) {
      let t = e.o ? bS(e.o, this.o.coleccion()) : null;
      return t ? k(`p`, {
        class: `lo-usan${t.length===0?` nadie`:``}`
      }, xS(t)) : null
    }
    equiparAhora(e) {
      let t = e.o;
      if (!t || t.clase === `pocion` || (e.libres ?? e.tiene) <= 0) return null;
      let n = W().ficha,
        evo = t.clase === `evolucion`;
      if (evo) {
        let i = bS(t, this.o.coleccion());
        if (!i?.length) return null
      }
      let r = D(evo ? n.evolucionarEnEquipo : n.equiparAhora, () => {
        this.o.equipar(t) || this.decir(n.equipoNoAbre, !0)
      }, {
        chico: !0,
        rol: `primario`,
        clase: `equipar-ahora`
      });
      return r.dataset.foco = `equipar`, r
    }
    inventario() {
      let e = this.estado()?.inventario ?? [],
        datos = [];
      return e.length === 0 ? [k(`p`, {
        class: `nota`
      }, W().ficha.nada)] : this.buscador(k(`div`, {
        class: `inventario-market`
      }, ...e.flatMap(e => {
        let t = Zt.find(t => t.id === e.objeto);
        if (!t) return [];
        datos.push({
          nombre: an(t)
        });
        let n = k(`button`, {
          class: `en-inventario`,
          type: `button`,
          "data-foco": `inv:${e.objeto}`
        }, cg(t, 2), k(`b`, {}, `×${e.cantidad}`));
        return n.addEventListener(`click`, () => {
          let p = this.pestanaDe(t);
          gS.includes(p) && p !== this.pestana ? (this.pestana = p, this.viendo = t.id, this.cantidad = 1, this.cantidadTexto = null, this.pintar()) : this.ver(t.id), this.enfocar()
        }), [n]
      })), datos, `objeto`)
    }
    confirmar() {
      let e = this.ofertaDe(this.viendo, !0);
      if (!e || this.enviando) return;
      let t = this.trabaDe(e);
      if (t || e.precio === null) return this.decir(t ?? ``, !0);
      let n = e.precio,
        r = this.estado()?.progreso?.oro ?? 0;
      if (window.__PR_TIENDA_ENT?.es(e.id)) return window.__PR_TIENDA_ENT.confirmar(this, {
        Ec: Ec,
        pr: pr,
        jp: jp,
        k: k,
        DS: DS,
        W: W
      }, e, n, r);
      if (e.id === PRP) return window.__PR_PARCHE.confirmar(this, {
        Ec: Ec,
        pr: pr,
        jp: jp,
        k: k,
        DS: DS,
        W: W
      }, e, n, r);
      if (e.id === ES) return this.confirmarBrillo(e, n, r);
      // "The next one costs" only when the price goes up
      let i = W().confirmar,
        a = pr(W().ficha.verbos.comprar, () => {
          c.cerrar(), this.comprar(e, n)
        }),
        o = e.o ? CS(e.o, n / (e.cantidad || 1)) : window.__PR_REPELENTE?.es(e.id) ? window.__PR_REPELENTE.precioUno(this.estado(), e.id) ?? n : e.id === wS ? lt((this.estado()?.boleto?.compras ?? 0) + 1) : Ce((this.estado()?.caramelo?.compras ?? 0) + e.cantidad, 1),
        s = `${e.o?.efecto?.k===`seguro`||e.o?.efecto?.k===`seguroFallo`?i.seguros:e.o?.clase===`baya`?i.bayas:e.o?.clase===`cristal`?i.cristales:e.o?.clase===`consumible`?i.consumibles:``}${o>n/(e.cantidad||1)?i.proximo(o):``}`,
        c = Ec(this.el, {
          titulo: W().ficha.verbos.comprar,
          clase: `cuadro-compra`,
          cuerpo: [k(`div`, {
            class: `fila-compra`
          }, AS(e, 4), k(`p`, {}, i.comprasQue(jS(e), n))), k(`p`, {
            class: `nota`
          }, `${i.teQuedan(r-n)} ${s}`)],
          acciones: [a]
        })
    }
    confirmarBrillo(e, t, n) {
      let r = this.elegidoParaBrillar();
      if (!r) return;
      let i = W().confirmar,
        a = pr(W().ficha.verbos.comprarYUsar, () => {
          o.cerrar(), this.comprar(e, t, r)
        }),
        o = Ec(this.el, {
          titulo: W().nombres.polvo.toUpperCase(),
          clase: `cuadro-compra`,
          cuerpo: [k(`div`, {
            class: `fila-compra`
          }, jp(prSpriteKey(r), `frente`, DS, !0), k(`p`, {}, i.aQuien(r.nombre, t))), k(`p`, {
            class: `nota`
          }, `${i.teQuedan(n-t)} ${i.noSeDeshace}`)],
          acciones: [a]
        })
    }
    async comprar(e, t, n) {
      let r = W().compra;
      this.enviando = !0, this.pintarFicha();
      let i = await this.o.historia.pedir(this.pedidoDe(e, n));
      // Training: the chosen Pokémon stays chosen while the item still serves it (elegido() drops it otherwise)
      this.enviando = !1, n && window.__PR_TIENDA_ENT?.es(e.id) ? (this.decir(i.ok ? window.__PR_TIENDA_ENT.exito(n, e.id) : window.__PR_TIENDA_ENT.fallo(n, i, kS), !i.ok)) : n && e.id === PRP ? (i.ok && (this.paraParche = null), this.decir(i.ok ? window.__PR_PARCHE.aprendio(n) : window.__PR_PARCHE.fallo(n, i, kS), !i.ok)) : i.ok && n ? (this.paraBrillar = null, this.decir(r.brillo(n.nombre), !1)) : i.ok ? (this.comprado = e.o ? e.id : null, this.decir(r.hecha(jS(e), t), !1)) : n && i.motivo === `nada` ? this.decir(r.yaBrillaba(n.nombre), !0) : !e.o && i.motivo === `nada` ? this.decir(e.id === TS ? r.precioCambio.caramelos : r.precioCambio.boleto, !0) : this.decir(kS(i), !0), this.pintar(), this.prRecuperarFoco()
    }
    // Changing tab (L / R or Q / E) repaints: if the focus was lost, it goes to the new tab (gamepad)
    prFocoPestana(e) {
      let a = document.activeElement;
      (!a || a === document.body || !a.isConnected || !a.dataset?.foco || a.dataset.foco.startsWith(`pest:`)) && this.el.querySelector(`[data-foco="pest:${e}"]`)?.focus({
        preventScroll: !0
      })
    }
    // Gamepad / keyboard (a click without a pointer, after the button's own handler): an item's card, or one of the
    // inventory, chosen with A takes the focus on to what comes next: the Pokémon it is for if it asks for one,
    // otherwise BUY (SELL first for one from the inventory); choosing the Pokémon, on to BUY / SELL
    prConMando(ev) {
      if (ev.detail !== 0) return;
      // (the button may have been drawn again by then: it was inside, the event came here)
      let b = ev.target instanceof Element ? ev.target.closest(`button`) : null;
      if (!b) return;
      let inv = b.classList.contains(`en-inventario`);
      if (b.classList.contains(`carta-objeto`) || inv) {
        let q = this.ficha.querySelector(`.brillo-market .cand-brillo.elegido`) ?? this.ficha.querySelector(`.brillo-market .cand-brillo`);
        q ? q.focus({
          preventScroll: !0
        }) : this.prIrAAccion(inv)
      } else b.classList.contains(`cand-brillo`) && this.prIrAAccion(!1)
    }
    // Gamepad B goes back one step: from the item's buttons to the «who?» list (the Pokémon unchosen), from the list (or
    // its search) or the inventory to the item's card; only from a card it leaves the shop
    prAtras() {
      let a = document.activeElement;
      if (!(a instanceof HTMLElement) || !this.ficha.contains(a)) return !1;
      let l = this.ficha.querySelector(`.brillo-market`),
        c = this.el.querySelector(`[data-foco="ob:${this.viendo}"]`);
      if (l?.querySelector(`.cand-brillo`) && !l.contains(a) && !a.closest(`.buscar-market`)) {
        this.paraBrillar = this.paraEntrenar = this.paraParche = null, this.pintarFicha(), E(this.ficha);
        return this.ficha.querySelector(`.brillo-market .cand-brillo`)?.focus({
          preventScroll: !0
        }), !0
      }
      return c ? (c.focus({
        preventScroll: !0
      }), !0) : !1
    }
    prIrAAccion(vender) {
      let e = (vender ? [`vender`, `comprar`] : [`comprar`, `vender`]).map(e => this.ficha.querySelector(`[data-foco="${e}"]`)).find(e => e && !e.disabled);
      e?.focus({
        preventScroll: !0
      })
    }
    // The repaint after buying / selling takes away the focus: back to the item's card (gamepad)
    prRecuperarFoco() {
      let a = document.activeElement;
      (!a || a === document.body || !a.isConnected) && this.enfocar()
    }
    confirmarVenta() {
      let e = this.ofertaDe(this.viendo);
      if (!e?.o || this.enviando || (e.vendibles ?? e.libres ?? e.tiene) <= 0 || e.precio === null) return;
      let n = Math.max(5, Math.round(e.precio / 2 / 5) * 5),
        r = (this.estado()?.progreso?.oro ?? 0) + n,
        i = W().confirmar,
        a = pr(W().ficha.verbos.vender, () => {
          c.cerrar(), this.vender(e, n)
        }),
        c = Ec(this.el, {
          titulo: W().ficha.verbos.vender,
          clase: `cuadro-compra`,
          cuerpo: [k(`div`, {
            class: `fila-compra`
          }, AS(e, 4), k(`p`, {}, i.vendesQue(jS(e), n))), k(`p`, {
            class: `nota`
          }, i.teQuedan(r))],
          acciones: [a]
        })
    }
    async vender(e, t) {
      let n = W().compra;
      this.enviando = !0, this.pintarFicha();
      let r = await this.o.historia.pedir({
        t: `vender`,
        objeto: e.o.id
      });
      this.enviando = !1, r.ok ? this.decir(n.vendida(jS(e), t), !1) : this.decir(kS(r), !0), this.pintar(), this.prRecuperarFoco()
    }
    pedidoDe(e, t) {
      let n = this.estado();
      return e.o ? {
        t: `comprar`,
        objeto: e.o.id,
        cantidad: e.cantidad ?? 1
      } : t && window.__PR_TIENDA_ENT?.es(e.id) ? window.__PR_TIENDA_ENT.pedido(e.id, t, e) : t && e.id === PRP ? {
        t: `usarParche`,
        slot: t.slot
      } : t ? {
        t: `volverShiny`,
        slot: t.slot
      } : window.__PR_REPELENTE?.es(e.id) ? window.__PR_REPELENTE.pedido(e.cantidad, e.id) : e.id === wS ? {
        t: `comprarBoleto`,
        compras: n?.boleto?.compras ?? 0,
        cantidad: e.cantidad
      } : {
        t: `comprarCaramelo`,
        compras: n?.caramelo?.compras ?? 0,
        cantidad: e.cantidad
      }
    }
    decir(e, t) {
      this.linea.textContent = e, this.linea.classList.toggle(`falta`, t), window.__PR_MENSAJE?.mostrar(this.linea)
    }
  },
  IS = .22;

function LS(e, t, n, r, i = ``, a = !1) {
  let o = Math.max(6, Math.round(r.plataforma * IS)),
    s = k(`span`, {
      class: `plataforma-pk`
    });
  s.style.left = `${Math.round((r.w-r.plataforma)/2)}px`, s.style.top = `${r.pie-Math.round(o/2)}px`, s.style.width = `${r.plataforma}px`, s.style.height = `${o}px`;
  let c = Wp([s, ...Up(e, n, {
    x: Math.round(r.w / 2),
    pie: r.pie
  }, r.escala, {
    w: r.w,
    h: r.pie - 2
  }, a)], `vitrina-pk`);
  return c.style.width = `${r.w}px`, c.style.height = `${r.h}px`, k(`div`, {
    class: `pantalla-pk ${i}`.trim(),
    "data-tipo": t,
    "data-forma": `/10 /10`
  }, c)
}

function RS(e) {
  return k(`div`, {
    class: `tipos-pk`
  }, ...e.map(dr))
}

// alClic (optional): each move takes you to it (Pokédex → Atlas)
function zS(e, t, alClic) {
  return k(`ul`, {
    class: `movs-pk`
  }, ...e.map(e => {
    let n = t.movimientos[e],
      r = n?.tipo ?? `normal`;
    return prEnlace(k(`li`, {
      class: `mov-pk`,
      "data-tipo": r
    }, k(`i`, {
      class: `tipo-punto`
    }), k(`span`, {}, nn(e))), alClic ? () => alClic(e) : null, `dex-mov:${e}`)
  }))
}
var BS = e => `#${String(e%1e3).padStart(3,`0`)}`,
  VS = () => ({
    elegidos: [],
    viendo: Nu[0],
    enviando: !1,
    error: null
  });

function HS(e, t, n, r = e => e) {
  if (e.includes(t) || e.length >= startersCount()) return null;
  let i = n(t),
    a = e.find(e => n(e) === i);
  return a ? be().eleccion.yaTenes(r(a)) : null
}

function US(e, t, n) {
  return e.enviando || !Nu.includes(t) ? e : e.elegidos.includes(t) ? {
    ...e,
    elegidos: e.elegidos.filter(e => e !== t),
    viendo: t,
    error: null
  } : HS(e.elegidos, t, n) === null ? {
    ...e,
    // With all of them picked, the new one takes the place of the last
    elegidos: [...e.elegidos.slice(0, startersCount() - 1), t],
    viendo: t,
    error: null
  } : {
    ...e,
    viendo: t
  }
}
var WS = (e, t, n) => t.elegidos.includes(n) && !e.elegidos.includes(n),
  GS = (e, t) => !e.enviando && Pu(e.elegidos, t) === null;

function KS(e, t, n) {
  return {
    movimientos: window.__PR_MOVS_INICIALES?.(e, t, 5) ?? je(n, e, 5, t),
    cerrados: Array.from({
      length: 4 - at(5)
    }, (e, t) => gt(at(5) + t))
  }
}
var qS = {
    w: 90,
    h: 76,
    piso: 3,
    escala: 2
  },
  JS = {
    w: 64,
    h: 58,
    piso: 2,
    escala: 2
  },
  YS = {
    w: 56,
    h: 46,
    piso: 0,
    escala: 1,
    centrar: !0
  },
  XS = {
    w: 260,
    h: 118,
    pie: 100,
    escala: 3,
    plataforma: 150
  },
  ZS = class {
    el;
    estado = VS();
    o;
    grilla = k(`div`, {
      class: `grilla-starters`
    });
    ficha = k(`div`, {
      class: `detalle-dex ficha-starter`,
      "data-forma": `/24 /24`
    });
    elegidos = k(`div`, {
      class: `elegidos-starters`,
      "data-forma": `/24 /24`
    });
    constructor(e) {
      this.o = e;
      let t = e.volver,
        n = t ? Cc(t) : null,
        r = q();
      this.el = k(`div`, {
        class: `escenario historia-c historia-starters`
      }, _t({
        modo: `lectura`
      }), Sc({
        miga: [`HOME`, r.miga.gimnasio, r.miga.starters],
        derecha: n ? [n] : []
      }), k(`div`, {
        class: `titulo-starters`
      }, k(`h2`, {
        class: `px24 txt-duro`
      }, r.starters.titulo(startersCount())), k(`p`, {
        class: `nota`
      }, r.starters.nota(startersCount(), 5))), this.grilla, this.elegidos, this.ficha), this.pintar()
    }
    teclado(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      let t = e.target instanceof HTMLElement ? e.target : null;
      if (PRk().es(e, `volver`)) return this.o.volver?.();
      PRk().principal(e, () => this.confirmar()) || go(this.el, e, t) && e.preventDefault()
    }
    enfocar() {
      this.el.querySelector(`[data-foco]`)?.focus({
        preventScroll: !0
      })
    }
    tipo = e => {
      let t = this.o.manifest.pokemon[e]?.tipos ?? [];
      return t.length > 1 && t[0] === `normal` ? t[1] : t[0]
    };
    poner(e) {
      let t = document.activeElement?.dataset.foco;
      this.estado = e, this.pintar(), t && this.el.querySelector(`[data-foco="${CSS.escape(t)}"]`)?.focus({
        preventScroll: !0
      })
    }
    pintar() {
      this.grilla.replaceChildren(...Nu.map(e => this.tarjeta(e))), this.pintarFicha(this.estado.viendo), this.pintarElegidos(), this.el.isConnected && E(this.el)
    }
    tarjeta(e) {
      let t = this.o.manifest.pokemon[e],
        n = this.estado.elegidos.indexOf(e),
        r = HS(this.estado.elegidos, e, this.tipo, this.o.nombre),
        i = k(`button`, {
          class: `starter${n>=0?` elegido propio`:``}${r?` bloqueado`:``}`,
          type: `button`,
          "data-foco": `st:${e}`,
          "data-tipo": this.tipo(e),
          "data-forma": `/12 /12`,
          "aria-pressed": String(n >= 0)
        }, jp(e, `frente`, qS), k(`span`, {
          class: `nom`
        }, this.o.nombre(e)), k(`span`, {
          class: `tipos`
        }, dr(this.tipo(e))), n >= 0 ? k(`span`, {
          class: `orden`
        }, String(n + 1)) : null);
      i.addEventListener(`click`, () => {
        let t = US(this.estado, e, this.tipo);
        WS(this.estado, t, e) && h(e), this.poner({
          ...t,
          error: r
        })
      });
      for (let t of [`mouseenter`, `focus`, `pointerdown`]) i.addEventListener(t, () => this.verFicha(e));
      return i
    }
    verFicha(e) {
      e !== this.estado.viendo && (this.estado = {
        ...this.estado,
        viendo: e
      }, this.pintarFicha(e), E(this.ficha))
    }
    pintarFicha(e) {
      let t = this.o.manifest.pokemon[e];
      if (!t) return void this.ficha.replaceChildren();
      let n = t.tipos[0] ?? `normal`,
        r = q().starters;
      this.ficha.dataset.tipo = n, this.ficha.replaceChildren(k(`div`, {
        class: `cab-dex`
      }, k(`span`, {
        class: `nro`
      }, BS(t.dex)), prTituloDex(this.o.nombre(e))), LS(e, n, this.o.sprites, XS, `pantalla-dex`), k(`div`, {
        class: `fila-dex`
      }, RS(t.tipos), k(`span`, {
        class: `arq-chip`
      }, am[t.arquetipo].nombre)), k(`div`, {
        class: `arq`
      }, am[t.arquetipo].frase), k(`div`, {
        class: `seccion-dex`
      }, k(`span`, {
        class: `etiqueta`
      }, r.lineaEvolutiva), this.linea(t.dex)), k(`div`, {
        class: `seccion-dex`
      }, k(`span`, {
        class: `etiqueta`
      }, r.arrancaCon(5)), this.arranque(t.dex, e)))
    }
    arranque(e, t) {
      let {
        movimientos: n,
        cerrados: r
      } = KS(e, t, this.o.reglas), i = zS(n, this.o.manifest);
      return i.append(...r.map(e => k(`li`, {
        class: `mov-pk cerrado`
      }, k(`span`, {}, q().starters.seAbre(e))))), i
    }
    linea(e) {
      let t = e => Object.keys(this.o.manifest.pokemon).find(t => this.o.manifest.pokemon[t]?.dex === e),
        n = q().starters;
      // Only in starters: max. 3 per stage (Eevee and similar); catalog/Pokédex do not change.
      return k(`div`, {
        class: `linea-evo`
      }, ..._e(e).map(e => e.slice(0, 3)).map(e => k(`div`, {
        class: `col-evo`
      }, ...e.map(e => {
        let r = t(e.dex);
        return k(`span`, {
          class: `etapa-evo`
        }, k(`span`, {
          class: `como-evo`
        }, e.como ? `› ${e.como}` : `› ${n.formaBase}`), r ? jp(r, `frente`, YS) : null, k(`span`, {
          class: `nom-evo`
        }, r ? this.o.nombre(r) : BS(e.dex)))
      }))))
    }
    pintarElegidos() {
      let e = this.estado,
        t = GS(e, this.tipo),
        n = q().starters,
        total = startersCount(),
        r = D(e.enviando ? n.empezando : n.empezar(total), () => void this.confirmar(), {
          rol: `primario`,
          grande: !0,
          tecla: `principal`
        });
      r.disabled = !t, r.dataset.foco = `primario`;
      let i = Array.from({
          length: total
        }, (t, r) => {
          let i = e.elegidos[r],
            a = i ? this.tipo(i) : void 0;
          return k(`div`, {
            class: `hueco-starter${i?` lleno`:``}`,
            "data-tipo": a,
            "data-forma": `/10 /10`
          }, k(`span`, {
            class: `n`
          }, String(r + 1)), i ? jp(i, `frente`, JS) : null, k(`span`, {
            class: `nom`
          }, i ? this.o.nombre(i) : n.elegiUno), i ? k(`span`, {
            class: `nv`
          }, n.nv(5)) : null)
        }),
        a = total - e.elegidos.length,
        o = e.error ?? (a > 0 ? a === total ? n.falta(total) : n.faltan(a) : n.lista(total));
      this.elegidos.replaceChildren(k(`span`, {
        class: `ti`
      }, n.tus3(total)), k(`div`, {
        class: `huecos-starters`
      }, ...i), k(`div`, {
        class: `pie-starters`
      }, k(`span`, {
        class: e.error ? `falta` : `nota`
      }, o), r))
    }
    async confirmar() {
      if (!GS(this.estado, this.tipo)) return;
      this.poner({
        ...this.estado,
        enviando: !0,
        error: null
      });
      let e = await this.o.confirmar(this.estado.elegidos);
      e && this.poner({
        ...this.estado,
        enviando: !1,
        error: e
      })
    }
  },
  QS = {},
  $S = null,
  eC = !1,
  tC = !1,
  nC = () => Math.min(86400, Math.max(0, Math.round(performance.now() / 1e3)));

function rC() {
  return typeof document < `u` && document.wasDiscarded === !0
}

function iC(e, t) {
  try {
    if (eC) return;
    QS[e] === void 0 && (QS = {
      ...QS,
      [e]: nC()
    }), e === `pruebaFin` && t && ($S = t), !tC && typeof window < `u` && (tC = !0, window.addEventListener(`pagehide`, aC)), e === `pelea` && oC(`pelea`)
  } catch {}
}

function aC() {
  oC(`cierre`)
}

function oC(e) {
  try {
    if (eC || Object.keys(QS).length === 0) return;
    eC = !0;
    let t = {
      v: 1,
      sesion: lr(),
      embudo: {
        pasos: QS,
        motivo: e,
        descartada: rC(),
        ...$S ? {
          comoPrueba: $S
        } : {}
      }
    };
    rr(t)
  } catch {}
}
var sC = !1;

function cC() {
  sC = !0
}

function lC() {
  let e = sC;
  return sC = !1, e
}
var uC = () => K().bienvenida.pasos;

function dC(e, t) {
  iC(`bienvenida`);
  let n = null,
    r = D(K().bienvenida.jugarRuta, () => {
      n?.cerrar(), t()
    }, {
      rol: `primario`,
      tecla: `hub.ruta`
    }),
    i = Ec(e, {
      titulo: K().bienvenida.titulo,
      clase: `cuadro-bienvenida`,
      cuerpo: [k(`ol`, {
        class: `pasos-bienvenida`
      }, ...uC().map((e, t) => k(`li`, {}, k(`b`, {
        class: `num-bienvenida`
      }, String(t + 1)), k(`span`, {}, k(`b`, {}, e.donde), ` `, e.que)))), k(`p`, {
        class: `meta-bienvenida`
      }, K().bienvenida.meta)],
      acciones: [r]
    });
  n = i, i.el.addEventListener(`keydown`, e => {
    PRk().es(e, `hub.ruta`) && (e.preventDefault(), r.click())
  })
}
var fC = [`starters`, `historia`, `market`, `safari`, `misiones`, `logros`, `entrenamiento`, `laboratorio`, `enRed`],
  pC = class {
    d;
    equipos;
    combates;
    capa = null;
    constructor(e) {
      this.d = e, this.equipos = new Fb({
        manifest: e.manifest,
        tablas: e.tablas,
        reglas: e.reglas,
        catalogo: e.catalogo,
        sprites: e.sprites,
        historia: e.historia,
        codigos: e.codigos,
        nombre: e.nombre,
        tipo: e.tipo,
        huella: e.huella,
        alSafari: () => {
          this.capa?.soltar(), e.ir(`safari`)
        }
      }), this.combates = new xb({
        historia: e.historia,
        especies: this.especies,
        tipo: e.tipo,
        arena: e.arena,
        miembros: () => this.miembros(),
        roster: () => this.lugares(),
        soltarSprites: () => e.sprites.soltar(),
        cartel: (e, t) => this.cartel(e, t),
        montar: e.montar,
        ponerPantalla: e.ponerPantalla,
        alGimnasio: (e, t) => this.alGimnasio(e ?? null, t),
        aEquipos: () => void this.abrirEquipo({
          origen: `derrota`
        }),
        alHub: () => e.ir(`hub`),
        aLogros: () => e.ir(`logros`),
        abrirNivel: (e, t) => this.subirEnEquipo(e, `victoria`, t),
        guia: e.guia,
        tuEquipo: t => this.equipos.cuenta.actual() ? {
          historia: e.historia,
          equipos: this.equipos,
          manifest: e.manifest,
          nombre: e.nombre,
          guia: e.guia,
          abrir: t
        } : null,
        abrirEquipo: e => this.abrirEquipo(e)
      })
    }
    abrirEquipo(e) {
      let t = this.d.historia.estado;
      if (!t?.cargada || !t.progreso || t.run) return !1;
      let n = e.contexto === void 0 ? {
        ...e,
        contexto: ay(Ee(t.progreso, null))
      } : e;
      return this.capa = k_(this.d.app, this.equipos.contexto(), n), !0
    }
    subirEnEquipo(e, t, n) {
      let r = (this.equipos.cuenta.actual()?.equipos[this.equipos.cuenta.actual()?.activo ?? 0]?.lugares ?? []).indexOf(e);
      this.abrirEquipo({
        origen: t,
        alVolver: n,
        ...r >= 0 ? {
          marca: {
            k: `subir`,
            hueco: r
          }
        } : {}
      })
    }
    lugares = () => this.equipos.cuenta.lugaresActivos() ?? [];
    especies = {
      nombre: e => this.d.nombre(e),
      tipos: e => this.d.manifest.pokemon[e]?.tipos ?? [`normal`]
    };
    alGimnasio(e, t) {
      this.d.ir(`historia`), e && queueMicrotask(() => this.ultimaHistoria?.ponerError(e, t))
    }
    get sinEmpezar() {
      let e = this.d.historia.estado;
      return e?.cargada === !0 && e.progreso === null
    }
    ruta() {
      let e = this.d.historia.estado;
      if (!e?.cargada || !e.progreso) return this.d.ir(this.sinEmpezar ? `starters` : `historia`);
      let t = nb(this.lugares(), e.run);
      if (t.length < 1) return this.d.ir(`historia`);
      this.combates.ruta(t)
    }
    pelear() {
      let e = this.d.historia.estado;
      if (!e?.cargada || !e.progreso) return this.d.ir(this.sinEmpezar ? `starters` : `historia`);
      let t = nb(this.lugares(), e.run);
      if (t.length < 1) return this.d.ir(`historia`);
      this.combates.encuentro(t)
    }
    orden() {
      let e = this.d.historia.estado;
      e?.run && this.combates.verOrden(nb(this.lugares(), e.run))
    }
    mostrar(e) {
      window.__PR_FONDO?.publico?.(true), window.__PR_FONDO?.poner(null);
      let t = this.d.historia.estado;
      return t?.cargada ? t.progreso === null && e !== `starters` ? this.redirigir(`starters`) : t.progreso !== null && e === `starters` ? this.redirigir(`historia`) : e === `starters` ? this.starters() : e === `entrenamiento` || e === `laboratorio` || e === `enRed` ? this.modulo(e) : e === `safari` ? t.run ? this.redirigir(`hub`) : this.safari() : e === `misiones` || e === `logros` ? this.misiones(e) : e === `market` ? t.run ? this.redirigir(`hub`) : this.pantallaMarket() : this.pantallaGimnasio() : this.esperando(e)
    }
    modulo(e) {
      let t = Uy(`lista`, this.d.historia.estado),
        r = {
          teclado: null,
          soltar: () => void 0
        },
        n = PRe(this.d.xo()),
        i = n.ponerPantalla,
        a = !0,
        m = window[{
          entrenamiento: `__PR_ENTRENAMIENTO`,
          laboratorio: `__PR_LABORATORIO`,
          enRed: `__PR_ONLINE`
        }[e]];
      if (!m || e !== `enRed` && (t.tipo !== `lista` || t.sigue.enRun || (t.newGamePlus > 0 ? 99 : t.medallas.kanto) < (e === `laboratorio` ? 1 : 2))) return history.replaceState(null, ``, location.pathname + location.search), this.redirigir(`hub`);
      return n.ponerPantalla = t => {
        a ? (a = !1, r = t) : i(t)
      }, m.abrir(n), r
    }
    redirigir(e) {
      return queueMicrotask(() => this.d.ir(e)), {
        teclado: null,
        soltar: () => void 0
      }
    }
    esperando(e) {
      let t = () => this.d.historia.aviso ?? q().rutas.conectando,
        n = () => this.d.ir(`hub`);
      this.cartel(q().rutas.cargando, t(), n);
      let r = this.d.historia.alCambiar(() => {
        this.d.historia.estado?.cargada ? (r(), this.d.ponerPantalla(this.mostrar(e))) : this.cartel(q().rutas.cargando, t(), n)
      });
      return {
        teclado: e => PRk().es(e, `volver`) && this.d.ir(`hub`),
        soltar: r
      }
    }
    cartel(e, t, n) {
      this.d.montar(k(`div`, {
        class: `escenario historia-c cartel-historia`
      }, _t({
        modo: `lectura`
      }), Sc({
        derecha: n ? [Cc(n)] : []
      }), k(`div`, {
        class: `bloque-cartel`,
        "data-forma": `/24 /24`
      }, k(`h2`, {
        class: `px16 txt-duro`
      }, e), k(`p`, {
        class: `nota`
      }, t))))
    }
    miembros = () => Lh(this.d.historia.estado?.coleccion ?? [], this.d.codigos);
    starters() {
      let {
        d: e
      } = this, t = new ZS({
        manifest: e.manifest,
        reglas: e.reglas,
        sprites: e.sprites,
        nombre: e.nombre,
        confirmar: async t => {
          let n = t.map(t => e.manifest.pokemon[t]?.dex ?? 0),
            r = await e.historia.pedir({
              t: `historiaEmpezar`,
              starters: n
            });
          return r.ok ? (iC(`starters`), cC(), e.ir(`hub`), null) : ju(r.motivo)
        }
      });
      return e.montar(t.el), t.enfocar(), {
        teclado: e => t.teclado(e),
        soltar: () => e.sprites.soltar()
      }
    }
    eventos(c) {
      let {
        d: e
      } = this, h = e.historia.estado, p = h?.progreso;
      if (!p) return;
      let t = nb(this.lugares(), h.run ?? null),
        m = null,
        EV = window.__PR_EVENTOS,
        PE = EV?.pendiente(),
        J = n => {
          m?.cerrar(), this.combates.evento(t, n)
        },
        b;
      if (PE) b = k(`div`, {
        class: `despues-de-blue`
      }, k(`div`, {
        class: `cab-modos`
      }, k(`span`, {
        class: `etiqueta`
      }, PE.descripcion)), k(`div`, {
        class: `lista-modos`
      }, ...PE.misiones.map((M, i) => PRfm(M, i, J, !0, t.length < 1))));
      else {
        let DX = {
          progreso: p,
          titulares: t,
          roster: this.lugares(),
          miembros: this.miembros(),
          especies: this.especies,
          jugar: n => {
            m?.cerrar(), this.combates.encuentro(t, n)
          }
        };
        b = dx(DX);
        let L = b.querySelector(`.lista-modos`),
          TE = EV?.todos() ?? [];
        // TOURNAMENTS, before the story events
        L && window.__PR_TORNEO && L.append(k(`div`, {
          class: `titulo-misiones`
        }, q().despues.torneos), ...Ve.map((e, t) => t).filter(e => window.__PR_TORNEO.es(e)).map(e => ux(e, DX)));
        L && TE.length && (L.append(k(`div`, {
          class: `titulo-misiones`
        }, q().despues.eventosDeLaHistoria)), TE.forEach(V => V.misiones.forEach(M => L.append(PRfm(M, 0, J, !1, t.length < 1)))))
      }
      m = Ec(c, {
        titulo: PE ? PE.titulo : q().despues.titulo,
        clase: `cuadro-eventos`,
        cuerpo: [b]
      });
      m.el.addEventListener(`focusin`, e => {
        let f = e.target.closest?.(`.lista-modos .fila-modo`);
        f && f.scrollIntoView({
          block: `nearest`
        })
      });
      m.el.addEventListener(`keydown`, e => {
        if (PRk().es(e, `abajo`) || PRk().es(e, `arriba`)) {
          let t = [...m.el.querySelectorAll(`.cuadro-eventos button:not(:disabled)`)],
            n = t.indexOf(document.activeElement),
            r = t[Math.max(0, Math.min(t.length - 1, n + (PRk().es(e, `abajo`) ? 1 : -1)))];
          r && (e.preventDefault(), r.focus({
            preventScroll: !0
          }));
          return
        }
        let t = PRk().numero(e) ?? NaN;
        if (PE) {
          Number.isInteger(t) && t >= 1 && (e.preventDefault(), m.el.querySelector(`[data-foco="ev:${t}"]:not(:disabled)`)?.click());
          return
        }
        t = t >= 6 ? t + 1 : t;
        Number.isInteger(t) && rt(t) && (e.preventDefault(), m.el.querySelector(`[data-foco="modo:${t}"]:not(:disabled)`)?.click())
      }, !0);
      m.el.querySelector(`.lista-modos button:not(:disabled)`)?.focus({
        preventScroll: !0
      })
    }
    ultimaHistoria = null;
    pantallaGimnasio() {
      let {
        d: e
      } = this, t = {
        historia: e.historia,
        equipos: this.equipos,
        manifest: e.manifest,
        nombre: e.nombre,
        guia: e.guia,
        abrir: e => this.abrirEquipo({
          origen: `gimnasio`,
          ...e ? {
            marca: e
          } : {},
          alVolver: () => n.repintar()
        })
      }, n = new bx({
        historia: e.historia,
        miembros: this.miembros,
        lugares: this.lugares,
        especies: this.especies,
        tira: () => hb(t),
        accionesDeTira: e => _b(t, e),
        encuentro: (e, t) => void this.combates.encuentro(e, t),
        ruta: e => void this.combates.ruta(e),
        guia: e.guia,
        aEquipos: () => void t.abrir(null),
        volver: () => e.ir(`hub`),
        salirDesafio: () => e.historia.pedir({
          t: `historiaSalir`
        })
      });
      return this.ultimaHistoria = n, e.montar(n.el), n.enfocar(), {
        teclado: e => n.teclado(e),
        soltar: () => {
          n.cerrar(), this.ultimaHistoria === n && (this.ultimaHistoria = null)
        }
      }
    }
    safari() {
      let {
        d: e
      } = this, t = new lS({
        historia: e.historia,
        especieDe: t => e.codigos.especieDe(t),
        nombre: e.nombre,
        tipo: e.tipo,
        volver: () => e.ir(`hub`)
      });
      return e.montar(t.el), t.enfocar(), {
        teclado: e => t.teclado(e),
        soltar: () => t.cerrar()
      }
    }
    misiones(e) {
      let {
        d: t
      } = this, n = new Sx({
        modo: e,
        historia: t.historia,
        especieDe: e => t.codigos.especieDe(e),
        volver: () => t.ir(`hub`),
        otra: () => t.ir(e === `misiones` ? `logros` : `misiones`),
        enfrentar: (e, tit, rev) => {
          let n = tit?.length ? tit : nb(this.lugares(), t.historia.estado?.run ?? null);
          n.length > 0 ? this.combates.legendario(e, n, rev) : t.ir(`historia`)
        }
      });
      return t.montar(n.el), n.enfocar(), {
        teclado: e => n.teclado(e),
        soltar: () => n.cerrar()
      }
    }
    pantallaMarket() {
      let {
        d: e
      } = this, pv = window.__PR_TIENDA_VER?.volver, t = new FS({
        historia: e.historia,
        volver: () => pv ? (e.ir(pv.ruta), this.abrirEquipo(pv.entrada)) : e.ir(`hub`),
        coleccion: () => this.equipos.miembros().map(t => ({
          dex: t.dex,
          nombre: e.nombre(t.key),
          tipos: e.manifest.pokemon[t.key]?.tipos ?? [],
          slot: t.slot,
          key: t.key,
          nivel: t.nivel,
          // Shop only: the held item / berry, to count what is equipped
          equipable: t.equipable,
          baya: t.baya,
          // Shop «Training» tab: its nature and EV
          naturaleza: t.naturaleza,
          ev: t.ev,
          ...window.__PR_BRILLA?.(t) ? {
            shiny: !0
          } : {}
        })),
        equipar: e => this.abrirEquipo(e.clase === `evolucion` ? {
          origen: `market`
        } : {
          origen: `market`,
          esperando: {
            k: `objeto`,
            id: e.id,
            cual: e.clase === `equipable` ? `equipable` : `baya`
          }
        })
      });
      return e.montar(t.el), t.enfocar(), {
        teclado: e => t.teclado(e),
        soltar: () => t.soltar()
      }
    }
    // Pokédex: whether that number's species is in the active team already (SEND TO TEAM goes disabled)
    enElEquipoActivo(e) {
      let n = this.d.codigos.especieDe(e),
        r = this.equipos.guardados();
      return !!n && (r?.equipos[r.activo]?.miembros.some(e => e.key === n) ?? !1)
    }
    equipoDesdeLaPokedex(e, t) {
      let n = this.d.codigos.especieDe(e);
      if (!n) return !1;
      let r = this.equipos.guardados(),
        i = r?.equipos[r.activo]?.miembros.findIndex(e => e.key === n) ?? -1;
      return this.abrirEquipo(i >= 0 ? {
        origen: `pokedex`,
        alVolver: t,
        marca: {
          k: `pokemon`,
          hueco: i
        }
      } : {
        origen: `pokedex`,
        alVolver: t,
        esperando: {
          k: `pokemon`,
          key: n
        }
      })
    }
    soltarEquipo() {
      this.capa?.soltar(), this.capa = null
    }
  },
  mC = e => `arena.marcas.pendientes.${e}`,
  hC = (e, t) => {
    try {
      return e?.getItem(t) ?? ``
    } catch {
      return ``
    }
  };

function gC(e) {
  return new Set(e.split(`,`).flatMap(e => oe.safeParse(e).data ?? []))
}
var _C = e => e === `conectando` || e === `lista` || e === `desconectada`,
  vC = class {
    enviadas = new Set;
    memoria = new Map;
    cuenta;
    almacen;
    constructor(e, t) {
      this.cuenta = e, this.almacen = t, e.alCambiar(() => this.sincronizar()), this.sincronizar()
    }
    tiene(e) {
      let t = this.cuenta.vista();
      return _C(t.fase) ? (t.lobby?.social?.cuenta?.marcas ?? []).includes(e) || this.pendientes().has(e) : e === `comoSeJuega` && hC(this.almacen, d.ftue) === `1`
    }
    marcar(e) {
      _C(this.cuenta.vista().fase) ? this.tiene(e) || (this.guardarPendientes(new Set([...this.pendientes(), e])), this.sincronizar()) : e === `comoSeJuega` && dl(this.almacen, d.ftue, `1`)
    }
    sincronizar() {
      let e = this.cuenta.vista(),
        t = e.lobby?.social?.cuenta,
        n = this.cuenta.clienteActual;
      if (e.fase !== `lista` || !t || !n) {
        this.enviadas.clear();
        return
      }
      let r = this.pendientes();
      this.subirLoLocal(t.codigo, r);
      for (let e of t.marcas ?? []) r.delete(e);
      this.guardarPendientes(r);
      for (let e of r) this.enviadas.has(e) || n.marcar(e) && this.enviadas.add(e)
    }
    subirLoLocal(e, t) {
      hC(this.almacen, d.ftue) === `1` && t.add(`comoSeJuega`), hC(this.almacen, zl(e)) === `1` && t.add(`prueba`), this.guardarPendientes(t), dl(this.almacen, d.ftue, null), dl(this.almacen, zl(e), null)
    }
    clave() {
      return mC(ol(this.cuenta.usuario() ?? ``))
    }
    pendientes() {
      let e = this.clave();
      return new Set([...gC(hC(this.almacen, e)), ...this.memoria.get(e) ?? []])
    }
    guardarPendientes(e) {
      let t = this.clave();
      this.memoria.set(t, new Set(e)), dl(this.almacen, t, e.size > 0 ? [...e].join(`,`) : null)
    }
  },
  yC = {
    hub: ``,
    equipos: `#equipos`,
    pokemon: `#pokemon`,
    atlas: `#atlas`,
    como: `#como-se-juega`,
    prueba: `#prueba`,
    starters: `#starters`,
    historia: `#historia`,
    market: `#market`,
    safari: `#safari`,
    misiones: `#misiones`,
    logros: `#logros`,
    entrenamiento: `#entrenamiento`,
    laboratorio: `#laboratorio`,
    enRed: `#en-red`
  },
  bC = Object.keys(yC),
  xC = new Set(fC),
  SC = e => xC.has(e),
  CC = new Map(bC.filter(e => yC[e]).map(e => [yC[e].slice(1), e])),
  wC = new Map([
    [`combatir`, `hub`],
    [`equipo`, `equipos`],
    [`arena`, `hub`],
    [`roster`, `equipos`],
    [`online`, `enRed`]
  ]);

function EC(e) {
  let n = e.replace(/^#\/?/, ``);
  if (n === ``) return {
    ruta: `hub`,
    reemplazar: !1
  };
  let r = CC.get(n);
  return r ? {
    ruta: r,
    reemplazar: !1
  } : {
    ruta: wC.get(n) ?? `hub`,
    reemplazar: !0
  }
}


function OC(e, t) {
  let n = cn(`${Vt}${pn(e,!0)}`);
  return new Promise(e => {
    let r = new Image;
    r.onload = () => e(n), r.onerror = () => e(t), r.src = n
  })
}
var kC = 0,
  AC = 30;

function jC(e, t, n, r, i) {
  let a = n,
    o = r + i;
  if (t <= 0) return {
    cuadro: 0,
    ticks: 0
  };
  for (; o >= Math.max(1, e[a] ?? 1);) o -= Math.max(1, e[a] ?? 1), a = (a + 1) % t;
  return {
    cuadro: a,
    ticks: o
  }
}
var MC = class {
  defs = new Map;
  vivos = new Map;
  observador;
  ultimo = 0;
  pedido = 0;
  constructor() {
    this.observador = new IntersectionObserver(e => {
      for (let t of e) {
        let e = t.target;
        t.isIntersecting ? this.activar(e) : this.vivos.delete(e)
      }
    })
  }
  crearFijo(e, t, n, r = !1) {
    e = prMissingVisto(e);
    let i = document.createElement(`span`);
    return i.className = `sprite`, i.dataset.key = e, r && (i.dataset.shiny = `1`), i.dataset.fija = String(Math.max(1, Math.round(t))), n && (i.dataset.entra = `${n.w}x${n.h}`), this.observador.observe(i), i
  }
  async escalaQueEntraDe(e, t, n) {
    let r = await this.def(e, !1);
    return r ? Tp(r.def.frameAncho, r.def.frameAlto - NC(r), t, n.w, n.h) : Math.max(1, Math.round(t))
  }
  soltar() {
    this.observador.disconnect(), this.vivos.clear(), this.pedido && cancelAnimationFrame(this.pedido), this.pedido = 0
  }
  get animando() {
    return this.vivos.size
  }
  def(e, t) {
    let n = t ? `${e}:shiny` : e,
      r = this.defs.get(n);
    return r || (r = ln(e).then(async e => {
      let n = dn(e, `Idle`),
        r = n ? e.animaciones[n] : void 0;
      if (!r) return null;
      let i = cn(`${Vt}${r.archivo}`);
      return {
        def: r,
        pies: e.pies,
        escalaDex: e.escalaDex,
        url: t ? await OC(r, i) : i
      }
    }).catch(t => (window.PR_CONSOLA.warn(`sinSprite`, [e], t), this.defs.delete(n), null)), this.defs.set(n, r)), r
  }
  async activar(e) {
    let t = await this.def(e.dataset.key ?? ``, e.dataset.shiny === `1`);
    if (!t || !e.isConnected) return;
    let {
      def: n
    } = t, r = NC(t), i = PC(e.dataset, n.frameAncho, n.frameAlto - r);
    if (e.dataset.entra) {
      let c = await PRcontenido(t, n, r).catch(() => null);
      if (!e.isConnected) return;
      if (c) {
        let [w, h] = e.dataset.entra.split(`x`).map(Number);
        i = Tp(c.w, c.h, Number(e.dataset.fija) || 1, w + 8, h + 8)
      }
    }
    // Pokédex showcase: the species' sprite JSON can force the scale (escalaDex); otherwise the computed one
    e.dataset.entra && t.escalaDex && (i = t.escalaDex);
    // A scale that is not whole (the login's champion team: PRvitrina)
    e.dataset.real && (i = Number(e.dataset.real));
    let a = e => `${e*i}px`;
    e.style.width = a(n.frameAncho), e.style.height = a(n.frameAlto), e.style.marginBottom = `-${a(r)}`, e.style.backgroundImage = `url("${t.url}")`, e.style.backgroundSize = `${a(n.frameAncho*n.frames)} ${a(n.frameAlto*n.filas)}`;
    let o = this.vivos.get(e) ?? {
      el: e,
      def: n,
      css: i,
      cuadro: 0,
      ticks: 0
    };
    // Still (the login's champion team): the first frame, not animated
    if (this.pintar(o), e.dataset.quieto) return;
    this.vivos.set(e, o), this.pedido ||= (this.ultimo = performance.now(), requestAnimationFrame(this.paso))
  }
  pintar(e) {
    let t = e.def.filas > 1 ? kC : 0;
    e.el.style.backgroundPosition = `${-e.cuadro*e.def.frameAncho*e.css}px ${-t*e.def.frameAlto*e.css}px`
  }
  paso = e => {
    let t = Math.min(AC, (e - this.ultimo) / 1e3 * 60);
    this.ultimo = e;
    for (let e of [...this.vivos.values()]) {
      if (!e.el.isConnected) {
        this.vivos.delete(e.el);
        continue
      }
      let n = e.cuadro,
        r = jC(e.def.duraciones, e.def.frames, e.cuadro, e.ticks, t);
      e.cuadro = r.cuadro, e.ticks = r.ticks, e.cuadro !== n && this.pintar(e)
    }
    this.pedido = this.vivos.size > 0 ? requestAnimationFrame(this.paso) : 0
  }
};

function NC(e) {
  return Math.max(0, Math.round(e.def.frameAlto / 2 - e.pies))
}
var PRcont = new Map;

function PRcontenido(t, n, r) {
  let q = `${t.url}|${r}`,
    p = PRcont.get(q);
  return p || (p = new Promise((e, o) => {
    let i = new Image;
    i.onload = () => e(i), i.onerror = o, i.src = t.url
  }).then(i => {
    let f = n.filas > 1 ? kC : 0,
      W = n.frameAncho * n.frames,
      H = n.frameAlto,
      c = document.createElement(`canvas`);
    c.width = W, c.height = H;
    let g = c.getContext(`2d`, {
      willReadFrequently: !0
    });
    if (!g) return null;
    g.drawImage(i, 0, f * H, W, H, 0, 0, W, H);
    let d = g.getImageData(0, 0, W, H).data,
      y0 = H,
      ax = 0,
      // The first frame's own left and right edges (a still sprite shows only that one)
      x0 = W,
      x1 = 0;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) d[(y * W + x) * 4 + 3] && (y < y0 && (y0 = y), ax = Math.max(ax, Math.abs(x % n.frameAncho + .5 - n.frameAncho / 2)), x < n.frameAncho && (x < x0 && (x0 = x), x >= x1 && (x1 = x + 1)));
    return y0 >= H ? null : {
      w: Math.ceil(2 * ax),
      h: Math.max(1, H - r - y0),
      izq: x0 < x1 ? n.frameAncho / 2 - x0 : ax,
      der: x0 < x1 ? x1 - n.frameAncho / 2 : ax
    }
  }), p.catch(() => PRcont.delete(q)), PRcont.set(q, p)), p
}

function PC(e, t, n) {
  let r = Number(e.fija) || 1,
    [i, a] = (e.entra ?? ``).split(`x`).map(Number);
  return i && a ? Tp(t, n, r, i, a) : Math.max(1, Math.round(r))
}
var FC = `V1.9.1`,
  IC = vn({
    VITE_SERVIDOR_URL: void 0,
    defecto: _r
  }),
  LC = 8e3,
  RC = `venusaur.charizard.blastoise.butterfree.beedrill.pidgeot.raticate.fearow.arbok.raichu.sandslash.nidoqueen.nidoking.clefable.ninetales.wigglytuff.golbat.vileplume.parasect.venomoth.dugtrio.persian.golduck.primeape.arcanine.poliwrath.alakazam.machamp.victreebel.tentacruel.golem.rapidash.slowbro.magneton.farfetchd.dodrio.dewgong.muk.cloyster.gengar.onix.hypno.kingler.electrode.exeggutor.marowak.hitmonlee.hitmonchan.lickitung.weezing.rhydon.chansey.tangela.kangaskhan.seadra.seaking.starmie.mr-mime.scyther.jynx.electabuzz.magmar.pinsir.tauros.gyarados.lapras.vaporeon.jolteon.flareon.porygon.omastar.kabutops.aerodactyl.snorlax.articuno.zapdos.moltres.dragonite.mewtwo.mew`.split(`.`);


function BC() {
  let e = k(`a`, {
    href: `/${w().legal.paginaAviso}`,
    target: `_blank`,
    rel: `noopener`
  }, w().legal.aviso);
  e.dataset.foco = `legal`, e.addEventListener(`click`, t => {
    window.__PR_LEGAL && (t.preventDefault(), window.__PR_LEGAL(Ec, e.closest(`.escenario`) ?? document.body, `aviso`))
  });
  return k(`span`, {
    class: `legal`
  }, w().legal.proyecto, e)
}

function VC(...e) {
  return k(`div`, {
    class: `pie-hub`
  }, ...e, BC(), (t => (t.className = `der`, t))(prDispositivo()))
}

function HC(...e) {
  return k(`div`, {
    class: `pie-hub`
  }, ...e, BC(), (t => (t.dataset.foco = `cafecito`, t))(Xe()))
}
var UC = {
    x: 836,
    pie: 482
  };

function GC(e) {
  window.__PR_FONDO?.publico?.(true), window.__PR_FONDO?.poner(`futbol`);
  let t = k(`div`, {
      class: `error-ingreso`,
      role: `alert`
    }, e.aviso ?? ``),
    // Profiles: the messages float under the box, like the HOME notices (with × to close them), not as a red line
    av = k(`div`, {
      class: `avisos-ingreso`,
      "aria-live": `polite`
    }),
    // (a step of the import, tipo info, has no ×: it stays until the import ends)
    decir = (x, tipo) => {
      av.replaceChildren(...x ? [vi({
        tipo: tipo ?? `error`,
        texto: x,
        alCerrar: tipo === `info` ? void 0 : () => void 0
      })] : []), av.isConnected && E(av)
    },
    // Local profiles menu (profile-menu.js) in place of the online's sign-in buttons
    escena = k(`div`, {
      class: `escena`,
      "aria-hidden": `true`
    }, ...Hp(UC)),
    n = e.modo === `username` ? KC(e, t) : [window.__PR_MENU_INGRESO({
      error: t,
      decir: decir,
      boton: D,
      formar: E,
      icono: A,
      alElegir: nombre => PRvitrina(escena, nombre, e.sprites, e.manifest)
    })],
    r = k(`div`, {
      class: `caja-ingreso propio`,
      "data-forma": `/32 /32`
    }, Ti(`grande`), k(`div`, {
      class: `bajada-ingreso`
    }, M().bajada), ...n, e.modo !== `username` ? null : k(`div`, {
      class: `privacidad-ingreso`
    }, M().alEntrar.antes, k(`a`, {
      href: `/${w().legal.paginaAviso}`,
      target: `_blank`,
      rel: `noopener`
    }, M().alEntrar.avisoLegal), M().alEntrar.y, k(`a`, {
      href: `/${w().legal.paginaPrivacidad}`,
      target: `_blank`,
      rel: `noopener`
    }, M().alEntrar.privacidad), M().alEntrar.fin));
  e.modo !== `username` && e.aviso && decir(e.aviso);
  // The language flags sit on a box in the game's style (cut corners) so the stadium behind does not hide them
  return k(`div`, {
    class: `escenario ingreso`
  }, _t(), escena, r, e.modo === `username` ? null : av, VC(k(`span`, {
    class: `gris`
  }, e.version)), (t => (t.dataset.forma = `/8 /8`, t.classList.add(`propio`), t))(sc()))
}

// LOGIN: the chosen profile's last champion team (equiposCampeones), still, all at one scale (the one that makes
// Charizard, PR_VITRINA_MEDIDA, as tall as Red): the ones that walk
// on the ground up to Red, the hovering flyers in an arc above; the tallest at the ends of each line.
var PR_VITRINA_MEDIDA = `charizard`,
  PRvit = {
    pedido: 0
  };

// The team's sprites (equipo: [{dex, shiny, baya}]), measured on their still frame, all at one scale: the one
// that makes the measure Pokémon (PR_VITRINA_MEDIDA) as tall as Red. For the login's showcase and the HALL OF FAME's
// photos. Gives Red's sheet, his height and the list from the tallest to the shortest
function PRcargarCampeones(equipo, sprites, manifest) {
  let porDex = {};
  for (let [key, p] of Object.entries(manifest.pokemon)) porDex[p.dex] = key;
  return Promise.all([Pp(Wf.rojo).catch(() => null), sprites.def(PR_VITRINA_MEDIDA, !1).then(t => t && PRcontenido(t, t.def, NC(t))).catch(() => null), ...equipo.map(async (m, puesto) => {
    let key = porDex[m.dex];
    if (!key) return null;
    // MissingNo. here takes a random form (and its type) every time it is shown, not its slot's
    if (key === `missingno`) puesto = Math.floor(Math.random() * 3);
    let clave = prSpriteKey({
        key,
        puesto,
        baya: m.baya,
        objeto: m.objeto,
        equipable: m.equipable
      }),
      t = await sprites.def(clave, !!m.shiny);
    if (!t) return null;
    let tipos = prTiposEditor(key, manifest.pokemon[key].tipos, puesto),
      c = await PRcontenido(t, t.def, NC(t)).catch(() => null),
      // By the sheet shown: MissingNo.'s ghost floats, its Flying form flies and its Rock one stands
      flota = !!window.__PR_CLIMA?.flota?.({
        key: clave,
        data: manifest.pokemon[key],
        tipos,
        pasiva: null,
        isAlive: !0,
        isWalking: !1
      });
    return c ? {
      clave,
      shiny: !!m.shiny,
      kilos: manifest.pokemon[key].pesoKg ?? 0,
      // Hovers when still (weather.js flota); a Flying type that does waits in the air
      flota: flota,
      vuela: flota && tipos.includes(`flying`),
      c
    } : null
  })]).then(([rojo, medida, ...lista]) => {
    let altoRojo = (rojo?.altura ?? 68) * Lp,
      esc = medida?.h ? altoRojo / medida.h : Lp;
    return {
      rojo,
      altoRojo,
      lista: lista.filter(Boolean).map(p => ({
        ...p,
        alto: p.c.h * esc,
        esc,
        // The still frame's width, and how far its center sits from the box's left edge
        ancho: (p.c.izq + p.c.der) * esc,
        centro: p.c.izq * esc
      })).sort((a, b) => b.alto - a.alto)
    }
  })
}

// The flyers that hover wait in the air, the rest on the ground; with more flyers than ground ones, the heaviest
// flyers come down until the air has no more than the ground (lista: from PRcargarCampeones, keeps its order)
function PRaireYSuelo(lista) {
  let aire = lista.filter(p => p.vuela),
    suelo = lista.filter(p => !p.vuela);
  for (let p of [...aire].sort((a, b) => b.kilos - a.kilos)) {
    if (aire.length <= suelo.length) break;
    aire.splice(aire.indexOf(p), 1), suelo.push(p)
  }
  return {
    aire,
    suelo
  }
}

function PRvitrina(escena, nombre, sprites, manifest) {
  let capa = escena.querySelector(`.vitrina-campeones`);
  capa || (capa = k(`div`, {
    class: `vitrina-campeones`
  }), escena.prepend(capa));
  let pedido = ++PRvit.pedido;
  capa.replaceChildren();
  let equipo = nombre && sprites && manifest ? window.__PR_PERFILES?.campeones?.(nombre) ?? [] : [];
  if (!equipo.length) return;
  PRcargarCampeones(equipo, sprites, manifest).then(({
    rojo,
    altoRojo,
    lista
  }) => {
    if (pedido !== PRvit.pedido || !capa.isConnected || !lista.length) return;
    let hueco = 6,
      // Red's half width (from his sheet's feet point); his margin to the right edge is the team's to the left one
      medio = (rojo?.pies?.x ?? 43) * Lp / 2,
      inicio = Math.max(0, (escena.offsetWidth || 960) - UC.x - medio),
      limite = UC.x - medio,
      {
        aire,
        suelo
      } = PRaireYSuelo(lista);
    // On the ground, one that hovers is drawn a little lower and its shadow further down still: it seems to float, a
    // step ahead of the line, and its top stays where the others' is
    for (let p of suelo) p.baja = p.flota ? 6 : 0;
    suelo.sort((a, b) => b.alto - a.alto);
    let ancho = escena.offsetWidth || 960,
      // The flyers' arc: the middle one at its top, the ones at the ends hang this much lower
      arco = altoRojo * .45;
    // The flyers are a bit further back: ⅞ of the scale (×3.5 by ×4), and their shadow a little behind the line
    for (let p of aire) p.esc *= .875, p.alto *= .875, p.ancho *= .875, p.centro *= .875;
    let sombraAtras = UC.pie - altoRojo * .3,
      // The arc's top: just under the language bar (the scene's top without it)
      base0 = escena.getBoundingClientRect(),
      barra = escena.parentElement?.querySelector(`.idiomas`)?.getBoundingClientRect(),
      techoAire = barra ? (barra.bottom - base0.top) / (base0.width / ancho || 1) + 4 : 0;
    // One Pokémon standing (lowered by baja), or flying (its top on the arc); the shadow on the ground
    let poner = (p, x, alzado) => {
        let lado = Math.min(1, Math.abs(x + p.ancho / 2 - ancho / 2) / (ancho / 2)),
          // In the air: the middle one's top a bit over the language bar's bottom; the side ones by their middle, on the
          // arc (where a flyer as tall as Red would have its middle)
          pie = alzado === `centro` ? techoAire - 28 + p.alto : alzado ? techoAire + (altoRojo * .875 + p.alto) / 2 + arco * lado * lado : UC.pie + p.baja,
          el = sprites.crearFijo(p.clave, 1, void 0, p.shiny);
        el.dataset.real = String(p.esc), el.dataset.quieto = `1`;
        let largo = Math.round(p.ancho * (alzado ? .5 : .7)),
          [sombra, parado] = Bp(el, {
            x: Math.round(x + p.centro),
            pie
          }, largo);
        dottedShadow(sombra, largo), sombra.style.top = `${alzado ? sombraAtras + (alzado === `centro` ? -8 : 0) : UC.pie - 4 + p.baja * 2.5}px`, capa.append(sombra, parado)
      },
      // A row from desde to hasta, left to right: they fit, the spare room is shared as even gaps (also after the
      // last one); they do not, the steps shrink so the last one ends at hasta
      tramo = (grupo, desde, hasta, alzado) => {
        if (!grupo.length) return;
        let total = grupo.reduce((s, p) => s + p.ancho, 0) + hueco * (grupo.length - 1),
          sobra = hasta - desde - total,
          ultimo = grupo[grupo.length - 1].ancho,
          junta = sobra >= 0 ? 1 : Math.max(0, (hasta - desde - ultimo) / (total - ultimo)),
          paso = hueco + (sobra > 0 ? sobra / grupo.length : 0),
          x = desde;
        for (let p of grupo) poner(p, x, alzado), x += (p.ancho + paso) * junta
      },
      // Tallest at both ends, shortest in the middle: 1st left, 2nd right, 3rd left, 4th right…
      izquierda = g => g.filter((p, i) => i % 2 === 0),
      derecha = g => g.filter((p, i) => i % 2).reverse();
    // The flyers (3 at most: never more than on the ground): the tallest on the login box's left, the next on its right,
    // each centered halfway between the box's edge and the one below at that end (the first on the ground, Red), so
    // they do not stand right above it; the third in the middle
    let caja = escena.parentElement?.querySelector(`.caja-ingreso`)?.getBoundingClientRect(),
      base = escena.getBoundingClientRect(),
      escala = base.width / ancho || 1,
      cajaIzq = caja ? (caja.left - base.left) / escala : ancho / 2,
      cajaDer = caja ? (caja.right - base.left) / escala : ancho / 2;
    let abajoIzq = suelo.length ? inicio + suelo[0].ancho / 2 : inicio,
      centroEn = (p, c) => Math.min(ancho - p.ancho, Math.max(0, c - p.ancho / 2));
    aire.forEach((p, i) => i === 2 ? poner(p, (ancho - p.ancho) / 2, `centro`) : poner(p, centroEn(p, i === 0 ? (abajoIzq + cajaIzq) / 2 : (UC.x + cajaDer) / 2), `lado`));
    // The rest on the ground, from the left margin up to Red
    tramo([...izquierda(suelo), ...derecha(suelo)], inicio, limite, !1);
  })
}

// HALL OF FAME (account-summary.js): one champion team as a square team photo on its arena's stadium, full stands,
// seen from above the front railing. Crowded like a photo where nobody hides anyone, zoomed to fill it (the ones at
// the sides may be cut): an aerial curve of up to 3 hovering flyers (like the login: 1st left, 2nd right, the 3rd in
// the middle and higher); the rest on the ground, the 4 biggest of the group in the middle line (four places in a
// half moon) and the rest in the front line (three places), the biggest in each line's center; one that hovers on the
// ground a little further back. Nothing random. equipo: [{dex, shiny,
// baya}]; mapa: the arena (null: the usual floor); fecha: when it was won (the sky and the lamps of that time of day,
// the big screen on). Gives the photo at once, filled when loaded
var PR_FOTO_LADO = 288,
  // The biggest a sprite gets in a photo
  PR_FOTO_ESCALA_MAX = 3.5,
  // The stadium's strip the photo shows (960x540 stadium px): from its screen to just above the front railing
  PR_FOTO_VISTA = {
    arriba: 5,
    abajo: 505
  };

// The photo ages: a new one has no sepia, and it gets 1 % more every 2 days since it was won, up to 90 %
var PR_FOTO_SEPIA = {
  nueva: 0,
  porPaso: .01,
  diasPorPaso: 2,
  max: .9
};

function PRsepiaFoto(fecha) {
  let s = PR_FOTO_SEPIA,
    dias = fecha ? Math.max(0, (Date.now() - fecha) / 864e5) : 0;
  return Math.min(s.max, s.nueva + Math.floor(dias / s.diasPorPaso) * s.porPaso)
}

function PRfotoCampeones(equipo, mapa, fecha) {
  let lado = PR_FOTO_LADO,
    foto = k(`div`, {
      class: `foto-campeones`,
      "aria-hidden": `true`
    }),
    app = PRvit.app;
  foto.style.filter = `sepia(${PRsepiaFoto(fecha)})`;
  // The stadium (960x540) at the size that fills the square with PR_FOTO_VISTA, centered; with the arena's floor and
  // seats, and not the screen's (data-fijo: arena-background.js leaves it alone)
  let escala = lado / (PR_FOTO_VISTA.abajo - PR_FOTO_VISTA.arriba),
    cuando = fecha ? new Date(fecha) : null,
    estadio = _t({
      modo: `natural`,
      quieto: !0,
      hora: cuando ? cuando.getHours() + cuando.getMinutes() / 60 : void 0
    });
  estadio.dataset.fijo = `1`;
  let lienzo = k(`div`, {
    class: `lienzo-foto-campeones`
  }, estadio);
  lienzo.style.transform = `translate(${Math.round((lado - 960 * escala) / 2)}px, ${Math.round(-PR_FOTO_VISTA.arriba * escala)}px) scale(${escala})`;
  let piso = estadio.querySelector(`.piso`),
    url = mapa && window.__PR_PISO ? (() => {
      try {
        return window.__PR_PISO(mapa)
      } catch (err) {
        return null
      }
    })() : null;
  if (piso && url) {
    piso.style.backgroundImage = `url("${url}")`;
    let img = new Image;
    img.onload = () => piso.style.backgroundSize = `${img.naturalWidth*2}px ${img.naturalHeight*2}px`, img.src = url
  }
  let butacas = mapa && window.__PR_ARENAS ? window.__PR_ARENAS.decorado(mapa)?.butacas ?? null : null;
  [
    [`high-stands`, `gradasAltas`],
    [`low-stands`, `gradasBajas`]
  ].forEach(([capa, nombre]) => {
    let g = estadio.querySelector(`[data-capa="${capa}"]`);
    g && window.__PR_ESTADIO && (g.src = window.__PR_ESTADIO.urlCapa(nombre, 1, 1, butacas))
  });
  let escena = k(`div`, {
    class: `escena`
  });
  foto.append(lienzo, escena);
  // Ready (data-lista and the "lista" event): the stadium shown with the team placed. Until then hidden (the stadium
  // moves by the team): the HALL OF FAME's flash stays white for the wait
  let listo = () => (lienzo.style.visibility = ``, foto.dataset.lista = `1`, foto.dispatchEvent(new Event(`lista`)));
  if (!app || !equipo?.length) return foto.dataset.lista = `1`, foto;
  lienzo.style.visibility = `hidden`;
  PRcargarCampeones(equipo, app.sprites, app.manifest).then(({
    altoRojo,
    lista
  }) => {
    if (!lista.length) return void listo();
    let achicar = (p, f) => (p.esc *= f, p.alto *= f, p.ancho *= f, p.centro *= f, p),
      copia = lista.map(p => ({
        ...p
      })),
      // The air: up to 3 hovering flyers (the heaviest come down); the rest go to the ground lines
      aire = copia.filter(p => p.vuela).sort((a, b) => a.kilos - b.kilos).slice(0, 3),
      suelo = copia.filter(p => aire.indexOf(p) === -1).sort((a, b) => b.alto - a.alto);
    // The flyers a bit further back: ⅞ of the others
    aire.forEach(p => achicar(p, .875));
    // Big and small within the ground group (from the tallest): the biggest 4 in the middle line, the rest (the
    // smallest, up to 3) in the front line; the biggest in each line's center
    let medio = suelo.slice(0, 4),
      frente = suelo.slice(4, 7),
      pisoY = ((parseFloat(piso?.style.top) || 372) - PR_FOTO_VISTA.arriba) * escala,
      pieMedio = frente.length ? pisoY + (lado - pisoY) * .4 : pisoY + (lado - pisoY) * .6,
      // The middle line in a half moon: its ends this much forward
      curva = (lado - pisoY) * .2,
      altoDe = g => g.reduce((m, p) => Math.max(m, p.alto), 0),
      monta = .15,
      anchoDe = g => g.reduce((s, p, i) => s + p.ancho * (i < g.length - 1 ? 1 - monta : 1), 0);
    // Zoom: four of the middle line's average width, a little over each other, a little wider than the photo (the ends
    // cut), unless the line with the flyers over it (only their lowest quarter over its heads) would not fit under the
    // photo's top, and never past PR_FOTO_ESCALA_MAX (bigger, the pixels show): then the middle line spreads instead
    let caida = lado * .08,
      ancho = medio.length ? anchoDe(medio) / medio.length * (4 * (1 - monta) + monta) : 0,
      zoom = ancho ? lado * 1.06 / ancho : 1,
      alto = altoDe(medio) + (aire.length ? caida + altoDe(aire) * .75 : 0);
    alto && (zoom = Math.min(zoom, (pieMedio - 2) / alto));
    zoom = Math.min(zoom, PR_FOTO_ESCALA_MAX / copia.reduce((m, p) => Math.max(m, p.esc), 0));
    copia.forEach(p => achicar(p, zoom));
    // The stadium a little to a side, by the team (looks random, it is not; the same team, the same photo), in stadium
    // px: each flyer to the right, a full middle line to the left, each one in front a little to the right, the
    // team's Pokédex numbers a touch, and when it was won another: an even hour to the right, an odd one to the left,
    // and the day of the month by thirds (left, center, right)
    let corrimiento = aire.length * 18 - (medio.length === 4 ? 12 : 0) + frente.length * 5 +
      (equipo.reduce((s, m) => s + (+m.dex || 0), 0) % 7 - 3) * 6 +
      (cuando ? (cuando.getHours() % 2 ? -10 : 10) + (cuando.getDate() % 3 - 1) * 8 : 0);
    corrimiento = Math.max(-70, Math.min(70, corrimiento));
    lienzo.style.transform = `translate(${Math.round((lado - 960 * escala) / 2 + corrimiento * escala)}px, ${Math.round(-PR_FOTO_VISTA.arriba * escala)}px) scale(${escala})`;
    listo();
    let poner = (p, x, pie, sombraY) => {
      let el = app.sprites.crearFijo(p.clave, 1, void 0, p.shiny);
      el.dataset.real = String(p.esc), el.dataset.quieto = `1`;
      let largo = Math.round(p.ancho * .6),
        [sombra, parado] = Bp(el, {
          x: Math.round(x + p.centro),
          pie
        }, largo);
      dottedShadow(sombra, largo), sombra.style.top = `${Math.round(sombraY ?? pie - 4)}px`, escena.append(sombra, parado)
    };
    // The aerial curve, like the login: the 1st on the left, the 2nd on the right, lower; the 3rd in the middle,
    // touching the top
    // Each one a hair to a side and up or down by another rule of when it was won (weekday, month and the ten minutes),
    // so they do not follow the ground's pattern: -4 to +4 px across, -2 to +2 px up and down
    // The two at the sides come a little closer to the middle: 6 px when no third one is between them, and 0 to 6 px
    // more by the hour (every 4 hours the cycle starts again)
    let vuelo = cuando ? cuando.getDay() + cuando.getMonth() * 2 + Math.floor(cuando.getMinutes() / 10) : 0,
      junta = (aire.length < 3 ? 6 : 0) + (cuando ? cuando.getHours() % 4 * 2 : 0);
    aire.forEach((p, i) => {
      let cx = (i === 2 ? lado / 2 : i === 0 ? lado * .2 + junta : lado * .8 - junta) + ((vuelo + i * 2) % 5 - 2) * 2,
        arriba = (i === 2 ? 2 : 2 + caida) + ((vuelo + i) % 3 - 1) * 2;
      poner(p, cx - p.ancho / 2, arriba + p.alto, pisoY + 2)
    });
    // The middle line: four places across the photo, in a half moon (the ends forward, and a little further out); the
    // biggest in the two middle ones, then the left end, then the right one (3-1-2-4). Drawn from the back to the front.
    // One that hovers stands a little further back, its shadow on its line
    // With four, the line fills the photo's width (the ends a little out of it): the gaps between them even, wider when
    // they are small
    let afuera = Math.round(lado * .03),
      lugares = [1, 2, 0, 3].slice(0, medio.length),
      centros = [];
    if (medio.length === 4) {
      let fila = [2, 0, 1, 3].map(i => medio[i]),
        largo = lado * 1.06 + 2 * afuera,
        hueco = (largo - fila.reduce((s, p) => s + p.ancho, 0)) / 3,
        x = (lado - largo) / 2;
      fila.forEach(p => (centros.push(x + p.ancho / 2), x += p.ancho + hueco))
    } else lugares.forEach(lugar => centros[lugar] = lado * (2 * lugar + 1) / 8);
    // Each place on the ground a hair to a side by when it was won (minute, hour and day; the same win, the same
    // photo): -4 to +4 px, so they come a little closer or further apart
    let pulso = cuando ? cuando.getMinutes() + cuando.getHours() * 7 + cuando.getDate() * 3 : 0,
      toque = k => ((pulso + k * 3) % 5 - 2) * 2;
    lugares.forEach(lugar => centros[lugar] += toque(lugar));
    lugares.map((lugar, i) => {
      let p = medio[i],
        cx = centros[lugar],
        t = Math.min(1, Math.abs(cx - lado / 2) / (lado / 2));
      return {
        p,
        x: cx - p.ancho / 2,
        pie: pieMedio + curva * t * t
      }
    }).sort((a, b) => a.pie - b.pie).forEach(({
      p,
      x,
      pie
    }) => poner(p, x, pie - (p.flota ? Math.round(lado * .04) : 0), pie - 4));
    // The front line, its feet just above the photo's bottom, in the gaps between the middle line's places (-3-1-2-):
    // the biggest in the middle gap, the 2nd on the right, the 3rd on the left; two go in the outer gaps
    let pieFrente = lado - 8,
      entre = (a, b) => centros.length === 4 ? (centros[a] + centros[b]) / 2 : lado * (a + b + 1) / 8,
      huecos = frente.length === 1 ? [entre(1, 2)] : frente.length === 2 ? [entre(0, 1), entre(2, 3)] : [entre(1, 2), entre(2, 3), entre(0, 1)];
    frente.forEach((p, i) => poner(p, huecos[i] + toque(4 + i) - p.ancho / 2, pieFrente - (p.flota ? Math.round(lado * .04) : 0), pieFrente - 4))
  }).catch(listo);
  return foto
}

function KC(e, t) {
  let n = k(`input`, {
    type: `text`,
    maxlength: `16`,
    autocomplete: `nickname`,
    spellcheck: `false`,
    placeholder: M().username.placeholder,
    "aria-label": M().username.etiqueta,
    "data-foco": `username`
  });
  n.addEventListener(`input`, () => {
    t.textContent = ``
  });
  let r = () => {
    let r = Tn(n.value);
    if (r.ok) return e.elegir(r.apodo);
    t.textContent = r.error, n.focus()
  };
  return n.addEventListener(`keydown`, e => {
    PRk().principal(e, r) && e.stopPropagation()
  }), [k(`div`, {
    class: `etiqueta-ingreso`
  }, M().username.eligi), k(`label`, {
    class: `campo campo-ingreso`,
    "data-forma": `/ /`
  }, n), k(`div`, {
    class: `nota-ingreso`
  }, M().username.nota), t, D(M().username.continuar, r, {
    rol: `primario`,
    tecla: `principal`,
    clase: `proveedor-ingreso`
  }), D(M().username.otraCuenta, () => e.salir(), {
    rol: `fantasma`,
    clase: `otra-cuenta`
  })]
}

function qC(e) {
  let t = e.cuenta.vista(),
    n = e.historia.estado;
  return {
    fase: t.fase,
    username: t.fase === `lista` ? Ll(t.lobby?.social) : `sinSaber`,
    historiaCargada: n?.cargada === !0,
    sinEmpezar: e.rutas.sinEmpezar,
    pruebaHecha: e.marcas.tiene(`prueba`),
    esperaVencida: e.cuentaResuelta || e.esperaDesde !== null && performance.now() - e.esperaDesde > 8e3
  }
}

function JC(e) {
  return Rl(qC(e))
}

function YC(e, t) {
  e.cuenta.vista().fase === `lista` && iC(`cuenta`);
  let n = JC(e);
  if (n === null && e.cuenta.vista().fase === `lista` && e.historia.estado?.cargada && (e.cuentaResuelta = !0), n === `esperar`) QC(e);
  else if (n === `username`) XC(e);
  else if (n === `prueba`) $C(e);
  else if (n === `starters` && t !== `starters`) history.replaceState(null, ``, yC.starters), e.mostrar();
  else return !1;
  return !0
}

function XC(e) {
  let t = e.cuenta.vista().lobby?.social,
    n = e.usernameSinRespuesta ? M().servidorTardo : t?.aviso?.error ? t.aviso.texto : null;
  e.usernameSinRespuesta = !1, e.montar(GC({
    modo: `username`,
    version: FC,
    aviso: n,
    elegir: t => ZC(e, t),
    salir: () => void e.cuenta.salir().then(() => e.mostrar())
  })), e.app.querySelector(`.ingreso input`)?.focus({
    preventScroll: !0
  }), e.soltarPantalla = e.cuenta.alCambiar(() => {
    e.cuenta.vista().lobby?.social?.cuenta?.apodo && e.mostrar()
  })
}

function ZC(e, t) {
  e.soltarPantalla?.();
  let n = e.cargando(M().guardandoUsername),
    r = e.cuenta.vista().lobby?.social?.aviso ?? null,
    i = () => {
      a(), clearTimeout(o), e.mostrar()
    },
    a = e.cuenta.alCambiar(() => {
      let t = e.cuenta.vista().lobby?.social;
      (t?.cuenta?.apodo || t?.aviso && t.aviso !== r) && (t?.cuenta?.apodo && iC(`username`), i())
    }),
    o = setTimeout(() => {
      e.usernameSinRespuesta = !0, i()
    }, LC);
  e.soltarPantalla = () => {
    a(), clearTimeout(o), n()
  }, !e.cuenta.clienteActual?.elegirApodo(t) && (e.usernameSinRespuesta = !0, i())
}

function QC(e) {
  e.esperaDesde ??= performance.now();
  let t = e.cargando(M().cargandoCuenta),
    n = `esperar`,
    r = () => {
      let t = JC(e);
      t !== n && (n = t, t === null && (e.cuentaResuelta = !0), e.mostrar())
    },
    i = e.cuenta.alCambiar(r),
    a = e.historia.alCambiar(r),
    o = setTimeout(r, LC + 100);
  e.soltarPantalla = () => {
    i(), a(), clearTimeout(o), t()
  }
}

function $C(e) {
  iC(`prueba`), location.hash !== yC.prueba && history.replaceState(null, ``, yC.prueba);
  // Tutorial only: cap +1 (3) and classic starters first; does not change Nt nor the story's cap.
  // The rival is fixed (Jolteon, Flareon, Vaporeon). The random list may come out with Sand Tomb and the tutorial teaches how to switch.
  window.__PR_EQUIPO?.paraTutorial?.(true);
  window.__PR_MUSICA?.paraPelea?.({ entrenador: `oak` });
  let t = za([`charizard`, `blastoise`, `venusaur`], e.reglas).miembros.slice(0, 3);
  // 0 EV and a neutral nature on both sides (what the fight used anyway; without them it is logged as a bug)
  let limpio = () => ({
    ev: window.__PR_NATURALEZAS.vacio(),
    naturaleza: `neutral`
  });
  e.contraLaIa.prueba(t.map(e => ({
    key: e.key,
    movimientos: e.movimientos,
    ...limpio()
  })), [`jolteon`, `flareon`, `vaporeon`].map(key => ({
    key,
    ...limpio()
  })))
}

function ew(e, t = `pelea`) {
  window.__PR_EQUIPO?.paraTutorial?.(false), e.rutaActual().ruta === `prueba` && (iC(`pruebaFin`, t), t === `pelea` && e.marcas.marcar(`tutorialPlayed`), e.marcas.marcar(`prueba`), e.marcas.marcar(`comoSeJuega`), e.ir(`starters`))
}
var tw = 5e3,
  nw = class {
    s;
    cuerpo = k(`div`, {
      class: `cuerpo-mando`
    });
    grupos = k(`div`, {
      class: `grupos-mando`
    });
    nota = k(`p`, {
      class: `nota-mando`,
      role: `status`,
      "aria-live": `polite`
    });
    captura = null;
    constructor(e) {
      this.s = e
    }
    abrir(e) {
      let t = xr(),
        n = D(t.restablecer, () => {
          this.cambiar(Vn(), t.restablecido), this.pintar()
        }, {
          chico: !0,
          rol: `peligro`
        });
      // Paint before the modal: otherwise the frame's clip-path stays at ~124px and covers CLOSE
      this.pintar();
      let r = Ec(e, {
        titulo: t.titulo,
        clase: `cuadro-mando`,
        cuerpo: [this.cuerpo],
        acciones: [n],
        alCerrar: () => this.terminarCaptura()
      });
      prNotaEnPie(r.el, this.nota), r.el.addEventListener(`keydown`, e => {
        let t = this.captura?.accion;
        PRk().es(e, `volver`) && t && (e.stopPropagation(), e.preventDefault(), this.terminarCaptura(), this.decir(null, !1), this.pintarGrupos(t))
      }, {
        capture: !0
      }), E(r.el), this.cuerpo.querySelector(`[data-foco]`)?.focus({
        preventScroll: !0
      })
    }
    config() {
      return this.s.config()
    }
    pintar() {
      let e = xr(),
        t = this.s.nombre;
      this.pintarGrupos(null), this.cuerpo.replaceChildren(k(`p`, {
        class: `estado-mando`
      }, t ? e.conMando(t.replace(/\s*\(.*$/, ``)) : e.sinMando), this.grupos, this.opciones()), this.cuerpo.isConnected && E(this.cuerpo)
    }
    pintarGrupos(e) {
      let t = xr();
      this.grupos.replaceChildren(this.grupo(t.combate, Mn, !0), this.grupo(t.menus, Pn, !1)), this.grupos.isConnected && E(this.grupos), e && this.grupos.querySelector(`[data-foco="mando:${e}"]`)?.focus({
        preventScroll: !0
      })
    }
    grupo(e, t, n) {
      let r = xr(),
        i = this.config(),
        // The sticks (fixed): aim and move in one row
        a = () => k(`div`, {
          class: `fila-mando`
        }, k(`span`, {}, `${r.acciones.apuntar} / ${r.acciones.mover}`), k(`span`, {
          class: `fijo`
        }, `${_n(`apuntar`, i, this.s.tipo)} / ${_n(`mover`, i, this.s.tipo)}`));
      return k(`div`, {
        class: `grupo-mando`
      }, k(`h3`, {}, e), ...n ? [a()] : [], ...t.map(e => this.fila(e)))
    }
    fila(e) {
      let t = xr(),
        n = this.captura?.accion === e,
        r = n ? t.apreta : this.rotulo(e),
        i = D(k(`span`, {
          class: `boton-mando`,
          "data-cara": String(In(this.config().mapeo[e][0]) ?? ``)
        }, r), () => this.empezarCaptura(e), {
          chico: !0,
          clase: n ? `esperando` : ``,
          etiqueta: t.cambiarAccion(t.acciones[e], this.rotulo(e))
        });
      return i.dataset.foco = `mando:${e}`, k(`div`, {
        class: `fila-mando`
      }, k(`span`, {}, t.acciones[e]), i)
    }
    rotulo(e) {
      let t = this.config();
      return t.mapeo[e].map(n => _n(e, {
        ...t,
        mapeo: {
          ...t.mapeo,
          [e]: [n]
        }
      }, this.s.tipo, xr().eje)).join(` / `)
    }
    opciones() {
      let e = xr(),
        t = this.config(),
        n = (e, t) => PRsiNo(e, e => this.cambiar(t(e), null)),
        r = (e, t, n) => k(`div`, {
          class: `fila-ajuste`
        }, k(`div`, {
          class: `texto-ajuste`
        }, k(`b`, {}, e), k(`span`, {}, t)), n);
      return k(`div`, {
        class: `opciones-mando`
      }, k(`h3`, {}, e.opciones), r(e.zona, e.zonaQue, PRopciones(En.map(t => ({
        valor: t,
        texto: e.zonas[t]
      })), t.zona, e => this.cambiar({
        ...this.config(),
        zona: e
      }, null))), r(e.invertirY, e.invertirYQue, n(t.invertirY, e => ({
        ...this.config(),
        invertirY: e
      }))), r(e.vibracion, e.vibracionQue, n(t.vibracion, e => ({
        ...this.config(),
        vibracion: e
      }))), r(e.zurdo, e.zurdoQue, n(t.sticksCruzados, e => ({
        ...this.config(),
        sticksCruzados: e
      }))), r(e.autoapuntado, e.autoapuntadoQue, n(t.autoapuntado, e => ({
        ...this.config(),
        autoapuntado: e
      }))))
    }
    cambiar(e, t) {
      this.s.ponerConfig(e), this.decir(t, !1), this.pintarGrupos(null)
    }
    decir(e, t) {
      // Fades out like the other interface messages; "press the new key" stays while waiting for it
      this.nota.textContent = e ?? ``, this.nota.classList.toggle(`error`, t), this.captura ? window.__PR_MENSAJE?.quitar(this.nota) : window.__PR_MENSAJE?.mostrar(this.nota)
    }
    empezarCaptura(e) {
      this.terminarCaptura();
      let t = xr();
      this.s.capturando = !0;
      let n = setTimeout(() => {
          this.terminarCaptura(), this.decir(null, !1), this.pintarGrupos(e)
        }, tw),
        r = this.s.alCuadro((t, n) => {
          let r = t ? yn(n, t) : null;
          r && this.alCapturar(e, r)
        });
      this.captura = {
        accion: e,
        soltar: () => {
          clearTimeout(n), r()
        }
      }, this.decir(t.apretaQue(t.acciones[e], PRk().rotulo(`volver`)), !1), this.pintarGrupos(e)
    }
    alCapturar(e, t) {
      let n = xr();
      this.terminarCaptura();
      let r = An(this.config(), e, t);
      if (!r.ok) return this.decir(n.rechazo[r.motivo], !0), this.pintarGrupos(e);
      this.s.ponerConfig(r.config);
      let i = r.intercambio;
      this.decir(i ? n.intercambio(n.acciones[i], this.rotulo(i)) : n.asignado(n.acciones[e], this.rotulo(e)), !1), this.pintarGrupos(e)
    }
    terminarCaptura() {
      this.captura?.soltar(), this.captura = null, setTimeout(() => {
        this.captura || (this.s.capturando = !1)
      }, 0)
    }
  },
  rw = 5e3;

function iw() {
  let e = ss();
  return [{
    titulo: e.moverse,
    acciones: [`arriba`, `abajo`, `izquierda`, `derecha`, `esquivar`, `saltar`],
    fijas: []
  }, {
    titulo: e.atacar,
    acciones: [`mov1`, `mov2`, `mov3`, `mov4`, `tira5`, `tira6`],
    // Choose+wheel | Invert; Cancel | Aim (Invert is inserted in grupo())
    fijas: [
      [`elegir`, `rueda`],
      [`cancelar`, `botonIzquierdo`],
      [`apuntar`, `botonDerecho`]
    ]
  }, {
    titulo: e.cambiar,
    acciones: [`bancoIzq`, `bancoDer`, `sacar`],
    fijas: []
  }, {
    titulo: e.otras,
    acciones: [`acercar`, `alejar`, ...Qt() ? [`descansar`] : []],
    fijas: [],
    globales: [`global.pausa`]
  }]
}
var aw = e => e !== `descansar` || Qt(),
  ow = class {
    cuerpo = k(`div`, {
      class: `grupos-mando`
    });
    nota = k(`p`, {
      class: `nota-mando`,
      role: `status`,
      "aria-live": `polite`
    });
    captura = null;
    abrir(e) {
      let t = ss(),
        n = D(t.restablecer, () => {
          this.terminarCaptura(), ws(ds), window.__PR_KEYS.restablecer([`global.pausa`]), PRponerInvertirEleccion(!1), PRponerBotonApuntar(2), this.decir(t.restablecido, !1), this.pintar(null)
        }, {
          chico: !0,
          rol: `peligro`
        });
      this.pintar(null);
      let r = Ec(e, {
        titulo: t.titulo,
        clase: `cuadro-mando cuadro-teclado`,
        cuerpo: [k(`div`, {
          class: `cuerpo-mando`
        }, k(`p`, {
          class: `estado-mando`
        }, t.intro), this.cuerpo)],
        acciones: [n],
        alCerrar: () => this.terminarCaptura()
      });
      prNotaEnPie(r.el, this.nota);
      // Recompute the frame's clip-path with the real height (otherwise it covers RESET/CLOSE)
      E(r.el), this.cuerpo.querySelector(`[data-foco]`)?.focus({
        preventScroll: !0
      })
    }
    pintar(e) {
      this.cuerpo.replaceChildren(...iw().map(e => this.grupo(e))), this.cuerpo.isConnected && E(this.cuerpo), e && this.cuerpo.querySelector(`[data-foco="teclado:${e}"]`)?.focus({
        preventScroll: !0
      })
    }
    grupo(e) {
      let t = ss(),
        n = ([e, n]) => {
          if (e === `apuntar` || e === `cancelar`) {
            let r = e === `apuntar` ? PRbotonApuntar() : PRbotonCancelar(),
              i = k(`span`, {
                class: `fijo fijo-mouse`,
                role: `button`,
                tabindex: `0`
              }, PRrotuloBotonMouse(r));
            return i.addEventListener(`pointerdown`, n => {
              if (n.button !== 0 && n.button !== 2) return;
              n.preventDefault(), n.stopPropagation();
              let r = n.button === 0 ? 0 : 2;
              e === `apuntar` ? PRponerBotonApuntar(r) : PRponerBotonApuntar(r === 0 ? 2 : 0), this.decir(t.asignado(t.fijas[e], PRrotuloBotonMouse(r)), !1), this.pintar(null)
            }), i.addEventListener(`contextmenu`, e => e.preventDefault()), k(`div`, {
              class: `fila-mando`
            }, k(`span`, {}, t.fijas[e]), i)
          }
          return k(`div`, {
            class: `fila-mando`
          }, k(`span`, {}, t.fijas[e]), k(`span`, {
            class: `fijo`
          }, t.fijas[n]))
        },
        r = e.fijas.flatMap(e => e[0] === `elegir` ? [n(e), this.filaInvertir()] : [n(e)]);
      return k(`div`, {
        class: `grupo-mando`
      }, k(`h3`, {}, e.titulo), ...e.acciones.map(e => this.fila(e)), ...(e.globales ?? []).map(e => this.fila(e)), ...r)
    }
    filaInvertir() {
      let e = ss(),
        t = !!window.__PR_INVERTIR_ELECCION;
      return k(`div`, {
        class: `fila-mando`
      }, k(`span`, {}, e.invertirEleccion), PRsiNo(t, e => PRponerInvertirEleccion(e)))
    }
    // Name and label of an action: combat ones here, pause / mute / fullscreen in ui-keys.js
    nombre(e) {
      return e.startsWith(`global.`) ? window.__PR_KEYS.textos().acciones.global[e.slice(7)] : ss().acciones[e]
    }
    rotulo(e) {
      return e.startsWith(`global.`) ? window.__PR_KEYS.rotulo(e) : Ps(e)
    }
    fila(e) {
      let t = ss(),
        n = this.captura?.accion === e,
        r = D(k(`span`, {
          class: `boton-mando`
        }, n ? t.apreta : this.rotulo(e)), () => this.empezarCaptura(e), {
          chico: !0,
          clase: n ? `esperando` : ``,
          etiqueta: t.cambiarAccion(this.nombre(e), this.rotulo(e))
        });
      return r.dataset.foco = `teclado:${e}`, k(`div`, {
        class: `fila-mando`
      }, k(`span`, {}, this.nombre(e)), r)
    }
    decir(e, t) {
      // Fades out like the other interface messages; "press the new key" stays while waiting for it
      this.nota.textContent = e ?? ``, this.nota.classList.toggle(`error`, t), this.captura ? window.__PR_MENSAJE?.quitar(this.nota) : window.__PR_MENSAJE?.mostrar(this.nota)
    }
    empezarCaptura(e) {
      this.terminarCaptura();
      let t = ss(),
        n = t => {
          if (t.preventDefault(), t.stopImmediatePropagation(), !t.repeat) {
            if (window.__PR_KEYS.es(t, `volver`)) return this.terminarCaptura(), this.decir(null, !1), this.pintar(e);
            if (e.startsWith(`global.`)) return this.alCapturarGlobal(e, t);
            t.shiftKey || Os(t.code, t.key), this.alCapturar(e, t.code)
          }
        },
        r = setTimeout(() => {
          this.terminarCaptura(), this.decir(null, !1), this.pintar(e)
        }, rw);
      window.addEventListener(`keydown`, n, !0), this.captura = {
        accion: e,
        soltar: () => {
          clearTimeout(r), window.removeEventListener(`keydown`, n, !0)
        }
      }, this.decir(t.apretaQue(this.nombre(e), window.__PR_KEYS.rotulo(`volver`)), !1), this.pintar(e)
    }
    alCapturarGlobal(e, t) {
      let n = ss(),
        r = window.__PR_KEYS,
        i = r.textos();
      if (t.ctrlKey || t.metaKey || t.altKey) return;
      this.terminarCaptura();
      let a = r.poner(e, t.key);
      if (!a.ok) return this.decir(a.motivo === `ocupada` ? i.ocupada(this.nombreInterfaz(a.de)) : a.motivo === `combate` ? i.combate : n.reservada, !0), this.pintar(e);
      let o = a.intercambio;
      this.decir(o ? n.intercambio(this.nombre(o), this.rotulo(o)) : n.asignado(this.nombre(e), this.rotulo(e)), !1), this.pintar(e)
    }
    nombreInterfaz(e) {
      let [t, n] = e.split(`.`);
      return window.__PR_KEYS.textos().acciones[t]?.[n] ?? e
    }
    alCapturar(e, t) {
      let n = ss();
      this.terminarCaptura();
      let r = ms(Ss(), e, t);
      if (!r.ok) return this.decir(r.motivo === `ocupada` ? window.__PR_KEYS.textos().ocupada(this.nombreInterfaz(r.de)) : n.reservada, !0), this.pintar(e);
      ws(r.mapeo);
      let i = r.intercambio;
      this.decir(i && aw(i) ? n.intercambio(n.acciones[i], Ps(i)) : n.asignado(n.acciones[e], Ps(e)), !1), this.pintar(e)
    }
    terminarCaptura() {
      this.captura?.soltar(), this.captura = null
    }
  };

// The game's option switch: joined buttons, their diagonals touching, the chosen one lit. Every one-of-several
// option uses it (also the screens in server/, through window.__PR_OPCIONES). lista: [{ valor, texto }]; actual:
// the chosen valor; cambiar(valor); o.nombre: its label for screen readers; o.bloqueado: shown but it cannot be
// changed. With two options it is a switch: pressing the chosen one also flips it
function PRopciones(lista, actual, cambiar, o = {}) {
  let r = sr(lista, actual, cambiar);
  if (r.classList.add(`si-no`), lista.length > 2 && r.classList.add(`varias`), o.nombre && r.setAttribute(`aria-label`, o.nombre), o.bloqueado)
    for (let e of r.children) e.disabled = !0;
  // Keyboard and gamepad (prSaltaMando): after choosing one of two, the focus goes to the other one, the only stop, so
  // the main key switches back
  lista.length === 2 && r.addEventListener(`click`, () => {
    if (!r.contains(document.activeElement)) return;
    let o = [...r.children].find(e => !e.classList.contains(`sel`) && !e.disabled);
    o && o !== document.activeElement && o.focus({
      preventScroll: !0
    })
  });
  // Keeping the focus where it was
  lista.length === 2 && r.addEventListener(`click`, ev => {
    let b = ev.target.closest?.(`.seg`);
    if (!b || !b.classList.contains(`sel`) || b.disabled) return;
    ev.stopPropagation();
    let k = [...r.children].indexOf(b),
      f = document.activeElement === b;
    r.children[1 - k]?.click(), f && r.children[k]?.focus({
      preventScroll: !0
    })
  }, !0);
  return r
}
window.__PR_OPCIONES = PRopciones;
// The game's pixel icons for the scripts outside this module (friends-screen.js): name, scale
window.__PR_ICONO = (e, t) => A(e, t);

// YES / NO: PRopciones with those two. on: the current value; cambiar(bool)
function PRsiNo(e, t, n = {}) {
  return PRopciones([{
    valor: `si`,
    texto: w().si
  }, {
    valor: `no`,
    texto: w().no
  }], e ? `si` : `no`, e => t(e === `si`), n)
}
window.__PR_SI_NO = PRsiNo;

function sw(e) {
  let n = PRsiNo(e.prendido, t => e.cambiar(t), {
    nombre: e.nombre,
    bloqueado: !!e.bloqueado
  });
  return k(`div`, {
    class: `fila-ajuste${e.clase?` ${e.clase}`:``}`
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, e.nombre), k(`span`, {}, e.bloqueado ?? e.que)), n)
}

// SOUND on NO: EFFECTS, MUSIC and NOTIFICATIONS greyed out and locked, like the LOCAL MULTIPLAYER options
// (settings-tabs.js); only what this unlocks again is unlocked. GENERAL is not: its mute is that same NO
function PRsonidoDepende(raiz) {
  let filas = [...raiz.querySelectorAll(`.depende-sonido`)],
    n = null,
    t = () => {
      if (!raiz.isConnected && n) return void n();
      let off = se.ajustes.silencio;
      filas.forEach(f => {
        f.classList.toggle(`multi-apagado`, off);
        f.querySelectorAll(`button, input`).forEach(c => {
          off && !c.disabled ? (c.disabled = !0, c.dataset.sinSonido = `1`) : !off && c.dataset.sinSonido && (c.disabled = !1, delete c.dataset.sinSonido)
        })
      })
    };
  t(), n = se.escuchar(t)
}

function PRsonido() {
  let e = gc(),
    [t, n, r, i] = [...e.children];
  return [e, k(`div`, {
    class: `sonido`,
    role: `group`
  }, r, i)]
}

// GENERAL: one bar over every sound (effects, music, chat notice). Its mute and SOUND YES / NO are one state (trainers.js,
// silencio)
function PRvolumenGeneral() {
  let e = hc(`general`, w().ajustes.general, e => se.fijarVolumenGeneral(e)),
    b = k(`button`, {
      class: `parlante`,
      type: `button`,
      "data-foco": `sonido-general`
    }),
    g = k(`div`, {
      class: `sonido`,
      role: `group`
    }, b, e),
    t = () => {
      if (!g.isConnected && n) return void n();
      let m = se.ajustes.silencio,
        c = w().sonido;
      b.replaceChildren(tr(m ? lc : cc, fc, pc)), b.setAttribute(`aria-pressed`, String(m)), b.setAttribute(`aria-label`, m ? c.activarGeneral : c.silenciarGeneral), b.classList.toggle(`mudo`, m), e.value = String(Math.round(se.ajustes.general * 100))
    },
    n = null;
  return b.addEventListener(`click`, () => se.alternarSilencio()), t(), n = se.escuchar(t), g
}

// SOUND as YES / NO. When it changes from elsewhere (GENERAL's icon or bar, the mute key) it is made again with the new
// value
function PRsonidoSiNo() {
  let v,
    e = () => (v = se.ajustes.silencio, PRsiNo(!v, e => {
      v = !e, se.ajustes.silencio === e && se.alternarSilencio()
    }, {
      nombre: w().ajustes.sonido
    })),
    t = e(),
    n = se.escuchar(() => {
      if (!t.isConnected) return void n();
      if (se.ajustes.silencio === v) return;
      let r = e(),
        f = t.contains(document.activeElement);
      t.replaceWith(r), t = r, E(r.parentElement), f && r.focus({
        preventScroll: !0
      })
    });
  return t
}

// The bar of a camera setting, 1% at a time. escuchar: what moves it from elsewhere (the camera keys)
function PRbarraCamara(nombre, leer, poner, escuchar) {
  let e = hc(`camara`, nombre, e => poner(e * 100)),
    g = k(`div`, {
      class: `sonido`,
      role: `group`
    }, e),
    t = () => {
      if (!g.isConnected && n) return void n();
      e.value = String(leer())
    },
    n = null;
  return e.step = `1`, t(), n = escuchar(t), g
}

// Rows that are the same in SETTINGS and in the pause: the name, what it does and its control
function PRfilaAjuste(nombre, que, control, clase = ``) {
  return k(`div`, {
    class: `fila-ajuste ${clase}`.trim()
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, nombre), k(`span`, {}, que)), control)
}

// What a row does and its keys, except on touch
function PRconTeclas(que, teclas) {
  return PRk().tactil() ? que : `${que} ${teclas}`
}

function PRfilaSonido(control) {
  let e = w().ajustes;
  return PRfilaAjuste(e.sonido, PRconTeclas(e.sonidoQue, e.sonidoTecla(PRk().rotulo(`global.silenciar`))), control)
}

function PRqueDistancia() {
  let e = w().ajustes;
  return PRconTeclas(e.distanciaCamaraQue, e.distanciaCamaraTeclas(tO(`acercar`), tO(`alejar`)))
}

function PRfilaDistancia() {
  let e = w().ajustes.distanciaCamara;
  return PRfilaAjuste(e, PRqueDistancia(), PRbarraCamara(e, cameraDistance, setCameraDistance, onCameraDistance), `distancia-camara`)
}

function PRfilaAltura() {
  let e = w().ajustes;
  // A fight started by touch keeps that interface while it is played with the gamepad (arena.js interfazTactil)
  let tactil = () => PRk().tactil() || !!document.getElementById(`arena`)?.classList.contains(`tactil`);
  return PRfilaAjuste(e.alturaCamara, e.alturaCamaraQue, PRbarraCamara(e.alturaCamara, () => cameraHeight(tactil()), setCameraHeight, onCameraHeight), `altura-camara`)
}

function cw(e, t) {
  let n = cr(),
    // .pantalla-completa: settings-tabs.js finds the row by it
    r = PRpantallaSiNo((e, t) => {
      let n = PRsiNo(e, t, {
        nombre: w().ajustes.pantalla
      });
      return n.classList.add(`pantalla-completa`), n
    });
  PRsonidoDepende(Ec(e, {
    titulo: w().ajustes.titulo,
    clase: `cuadro-ajustes`,
    alCerrar: t,
    cuerpo: [sw({
      nombre: w().ajustes.pixelExacto,
      prendido: Dn() === `exacto`,
      cambiar: Xn,
      que: w().ajustes.pixelExactoQue
    }), k(`div`, {
      class: `fila-ajuste`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, w().ajustes.pantalla), k(`span`, {}, PRk().tactil() ? w().ajustes.pantallaQue : `${w().ajustes.pantallaQue} ${w().ajustes.pantallaTecla(PRk().rotulo(`global.pantallaCompleta`))}`)), r), PRfilaSonido(PRsonidoSiNo()), k(`div`, {
      class: `fila-ajuste fila-general`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, w().ajustes.general), k(`span`, {}, w().ajustes.generalQue)), PRvolumenGeneral()), ...(([e, t]) => [k(`div`, {
      class: `fila-ajuste depende-sonido`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, w().ajustes.efectos), k(`span`, {}, w().ajustes.efectosQue)), e), k(`div`, {
      class: `fila-ajuste depende-sonido`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, w().ajustes.musica), k(`span`, {}, w().ajustes.musicaQue)), t)])(PRsonido()), sw({
      nombre: w().ajustes.notificaciones,
      prendido: se.ajustes.notificaciones,
      cambiar: e => se.fijarNotificaciones(e),
      que: w().ajustes.notificacionesQue,
      clase: `fila-notificaciones depende-sonido`
    }), sw({
      nombre: w().ajustes.segundoPlano,
      prendido: se.ajustes.muteInBackground,
      cambiar: e => se.setMuteInBackground(e),
      que: w().ajustes.segundoPlanoQue,
      clase: `fila-segundo-plano depende-sonido`
    }), k(`div`, {
      class: `fila-ajuste`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, w().ajustes.idioma), k(`span`, {}, w().ajustes.idiomaQue)), (() => {
      let i = sc();
      return i.addEventListener(`click`, a => {
        a.target.closest(`.bandera:not(.activa)`) && setTimeout(() => document.querySelector(`.cabecera [data-foco="ajustes"], .abrir-ajustes`)?.click(), 50)
      }, !0), i
    })()), PRfilaInterfaz(e), lw(e), PRfilaTactil(e), uw(e), sw({
      nombre: w().ajustes.camaraLenta,
      prendido: localStorage.getItem(`pr.camaraLenta`) === `1`,
      cambiar: e => localStorage.setItem(`pr.camaraLenta`, e ? `1` : `0`),
      que: w().ajustes.camaraLentaQue,
      clase: `camara-lenta`
    }), PRfilaDistancia(), PRfilaAltura(), ...(window.__PR_SALIR_JUEGO?.ajuste ? (a => [k(`div`, {
      class: `fila-ajuste salir-juego`
    }, k(`div`, {
      class: `texto-ajuste`
    }, k(`b`, {}, a.nombre), k(`span`, {}, a.que)), D(a.nombre, () => window.__PR_SALIR_JUEGO({
      modal: Ec,
      boton: D,
      contenedor: e
    }), {
      chico: !0
    }))])(window.__PR_SALIR_JUEGO.ajuste()) : [])]
  }).el)
}

function lw(e) {
  let t = ss(),
    n = D(t.configurar, () => new ow().abrir(e), {
      chico: !0,
      clase: `abrir-teclado`
    });
  return k(`div`, {
    class: `fila-ajuste fila-teclado`
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, t.fila), k(`span`, {}, t.filaQue)), n)
}

// TOUCH CONTROLS row: in KEYBOARD's place while on touch (index.css .fila-teclado / .fila-tactil follow the device)
var PRtt = window.PR_IDIOMA.dicc(`touchControls`);

function PRfilaTactil(e) {
  let t = PRtt(),
    n = D(t.configurar, () => new PReditorTactil().abrir(e), {
      chico: !0,
      clase: `abrir-tactil`
    });
  return k(`div`, {
    class: `fila-ajuste fila-tactil`
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, t.fila), k(`span`, {}, t.filaQue)), n)
}

// Some Pokémon on the bench, drawn as in battle (touch-buttons.js wo), so its opacity can be seen
var PRmuestraTactil = [`bulbasaur`, `charmander`, `squirtle`, `pikachu`, `pidgey`];

// Whether two controls' shapes overlap (touching is fine): circles {x, y, r} or boxes {x, y, w, h}
var PRsePisan = (a, b) => {
  let ca = `r` in a,
    cb = `r` in b;
  if (ca && cb) return Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r - .5;
  if (!ca && !cb) return a.x < b.x + b.w - .5 && b.x < a.x + a.w - .5 && a.y < b.y + b.h - .5 && b.y < a.y + a.h - .5;
  let c = ca ? a : b,
    r = ca ? b : a,
    x = Math.max(r.x, Math.min(c.x, r.x + r.w)),
    y = Math.max(r.y, Math.min(c.y, r.y + r.h));
  return Math.hypot(c.x - x, c.y - y) < c.r - .5
};

// Which see-through level a control follows (touch-layout.js opacity); the cancel zone has none of its own
var PRgrupoTactil = e => e === `bench` ? `bench` : e === `stick` ? `stick` : e === `cancel` ? null : `buttons`;

// TOUCH CONTROLS box: the opacity bars, RESET and CLOSE. The controls go at full screen over it, drawn as in battle
// without text, each in a frame with a square on each corner: dragging moves it, a corner resizes it, kept inside the
// screen. Touching one (or moving an "in use" bar) shows that level. Saved on this device (touch-layout.js)
var PReditorTactil = class {
  nota = k(`p`, {
    class: `nota-mando`,
    role: `status`,
    "aria-live": `polite`
  });
  plantilla = k(`div`, {
    class: `capa-tactil plantilla-tactil`,
    "aria-hidden": `true`
  });
  piezas = {};
  barras = [];
  usando = null;
  tocado = null;
  abrir(e) {
    let t = PRtt();
    this.margen = marginOf(e), this.acomodo = loadTouchLayout();
    let fila = (g, i, nombre) => {
        let b = k(`input`, {
          class: `volumen`,
          type: `range`,
          min: `0`,
          max: `100`,
          step: `5`,
          "aria-label": nombre
        });
        return b.addEventListener(`input`, () => {
          this.acomodo.opacity[g][i] = Number(b.value) / 100, this.usando = i ? g : null, this.colocar()
        }), b.addEventListener(`change`, () => {
          this.usando = null, this.colocar(), this.guardar()
        }), this.barras.push([g, i, b]), k(`div`, {
          class: `fila-mando`
        }, k(`span`, {}, nombre), k(`div`, {
          class: `sonido`
        }, b))
      },
      n = D(t.restablecer, () => {
        resetTouchLayout(), this.acomodo = loadTouchLayout(), this.colocar(), this.decir(t.restablecido)
      }, {
        chico: !0,
        rol: `peligro`
      }),
      r = Ec(e, {
        titulo: t.titulo,
        clase: `cuadro-mando cuadro-tactil`,
        cuerpo: [k(`div`, {
          class: `cuerpo-mando`
        }, k(`p`, {
          class: `estado-mando`
        }, t.intro), k(`div`, {
          class: `grupo-mando`
        }, k(`h3`, {}, t.opacidad), fila(`buttons`, 0, t.botonesReposo), fila(`buttons`, 1, t.botonesUso), fila(`stick`, 0, t.palancaReposo), fila(`stick`, 1, t.palancaUso), fila(`bench`, 0, t.equipoReposo), fila(`bench`, 1, t.equipoUso)))],
        acciones: [n]
      });
    prNotaEnPie(r.el, this.nota), this.cuadro = r.el.querySelector(`.cuadro-tactil`), this.armar(), r.el.append(this.plantilla), this.colocar(),
      // Touching the veil around the box would close it: here that is where the controls are placed (and the focus stays
      // in the box, so ESC / BACK still closes it)
      r.el.addEventListener(`pointerdown`, e => {
        e.target === r.el && (e.preventDefault(), e.stopImmediatePropagation())
      }, !0), E(r.el)
  }
  decir(e) {
    this.nota.textContent = e ?? ``, window.__PR_MENSAJE?.mostrar(this.nota)
  }
  guardar() {
    saveTouchLayout(this.ver)
  }
  // The pieces, once (they are only moved after that, so a drag keeps its finger)
  armar() {
    let t = PRtt(),
      // The battle's sizes for a long name (touch-buttons.js Eo)
      largo = e => {
        let t = Math.max(0, ...e.split(/\s+/).map(e => e.length));
        return t <= 6 ? `corto` : t <= 8 ? `medio` : `largo`
      },
      puntas = () => [`nw`, `ne`, `sw`, `se`].map(e => k(`i`, {
        class: `punta-t`,
        "data-punta": e
      })),
      pieza = (id, ...hijos) => this.piezas[id] = k(`div`, {
        class: `pieza-t`,
        "data-pieza": id
      }, ...hijos, ...puntas()),
      boton = (e, n) => k(`div`, {
        class: `boton-t ${e}`,
        "data-largo": largo(n)
      }, k(`b`, {}, n));
    this.plantilla.replaceChildren(...[0, 1, 2, 3].map(e => pieza(`mov${e}`, boton(`mov-t`, t[`mov${e+1}`]))), pieza(`dodge`, boton(`esq-t`, t.esquiva)), pieza(`jump`, boton(`salto-t`, t.salto)), pieza(`bench`, k(`div`, {
      class: `banco-t`
    }, ...PRmuestraTactil.slice(0, BENCH_SLOTS).map(e => k(`div`, {
      class: `ret-t`
    }, jp(e, `frente`, {
      w: 60,
      h: 60,
      piso: 0,
      escala: vv.mini.escala,
      centrar: !0
    }))), k(`b`, {
      class: `rotulo-t`
    }, t.equipo))), pieza(`cancel`, k(`div`, {
      class: `cancelar-t visible`
    }, k(`b`, {}, t.cancelar))), pieza(`stick`, k(`span`, {
      class: `zona-t`
    }, k(`span`, {
      class: `joy-base`
    }), k(`span`, {
      class: `joy-perilla`
    })))), this.plantilla.addEventListener(`pointerdown`, e => this.tomar(e)), this.colocar()
  }
  colocar() {
    let a = this.ver = fitTouchLayout(this.acomodo, this.margen),
      b = benchGeometry(a.bench),
      caja = (id, c) => Object.assign(this.piezas[id].style, {
        left: `${c.x}px`,
        top: `${c.y}px`,
        width: `${c.w}px`,
        height: `${c.h}px`
      }),
      circulo = c => ({
        x: c.x - c.r,
        y: c.y - c.r,
        w: 2 * c.r,
        h: 2 * c.r
      });
    // A button grows or shrinks whole, text included, as in battle (touch-buttons.js acomodar): base radius
    let boton = (id, c, base) => {
        caja(id, circulo(c)), Object.assign(this.piezas[id].firstChild.style, {
          width: `${2*base}px`,
          height: `${2*base}px`,
          transform: `scale(${c.r/base})`
        })
      };
    a.moves.forEach((c, i) => boton(`mov${i}`, c, i === 0 ? 40 : 35)), boton(`dodge`, a.dodge, 34), boton(`jump`, a.jump, 30), caja(`bench`, b.box), caja(`cancel`, a.cancel), caja(`stick`, a.stick), this.piezas.bench.firstChild.style.transform = `scale(${b.scale})`;
    let p = stickRest(a.stick),
      [base, perilla] = this.piezas.stick.firstChild.children;
    base.style.transform = `translate(${Math.round(p.x-a.stick.x-STICK_RADIUS)}px, ${Math.round(p.y-a.stick.y-STICK_RADIUS)}px)`, perilla.style.transform = `translate(${Math.round(p.x-a.stick.x-26)}px, ${Math.round(p.y-a.stick.y-26)}px)`;
    for (let [e, t] of Object.entries(this.piezas)) t.classList.toggle(`usando`, this.usando !== null && PRgrupoTactil(e) === this.usando);
    // The cancel zone, while touched, as when a move is released on it (magenta)
    this.piezas.cancel.firstChild.classList.toggle(`activa`, this.tocado === `cancel`);
    // A control 90% or more under the box goes over it, so it can still be taken; otherwise it stays under it
    let m = this.cajaDelCuadro();
    for (let e of Object.values(this.piezas)) {
      let t = parseFloat(e.style.left),
        n = parseFloat(e.style.top),
        r = parseFloat(e.style.width),
        i = parseFloat(e.style.height),
        o = m ? Math.max(0, Math.min(t + r, m.x + m.w) - Math.max(t, m.x)) * Math.max(0, Math.min(n + i, m.y + m.h) - Math.max(n, m.y)) : 0;
      e.classList.toggle(`encima`, r * i > 0 && o >= .9 * r * i)
    }
    // The smaller ones on top, so one in among bigger ones can still be taken (under the box 1-9, over it 21-29)
    Object.values(this.piezas).sort((e, t) => parseFloat(t.style.width) * parseFloat(t.style.height) - parseFloat(e.style.width) * parseFloat(e.style.height)).forEach((e, t) => e.style.zIndex = String((e.classList.contains(`encima`) ? 21 : 1) + t));
    setOpacityVars(this.plantilla, a.opacity);
    for (let [e, t, n] of this.barras) n.value = String(Math.round(a.opacity[e][t] * 100))
  }
  // The box in game px of the controls' area, or null before it is on screen
  cajaDelCuadro() {
    let e = this.plantilla.getBoundingClientRect(),
      t = this.cuadro?.getBoundingClientRect();
    if (!t || !e.width || !t.width) return null;
    let n = 960 / e.width;
    return {
      x: (t.left - e.left) * n,
      y: (t.top - e.top) * n,
      w: t.width * n,
      h: t.height * n
    }
  }
  punto(e) {
    let t = this.plantilla.getBoundingClientRect(),
      n = t.width > 0 ? 960 / t.width : 1;
    return {
      x: (e.clientX - t.left) * n,
      y: (e.clientY - t.top) * n
    }
  }
  tomar(e) {
    let t = e.target instanceof Element ? e.target.closest(`.pieza-t`) : null;
    if (!t) return;
    e.preventDefault(), e.stopPropagation();
    try {
      t.setPointerCapture(e.pointerId)
    } catch {}
    let n = t.dataset.pieza,
      r = e.target.closest(`.punta-t`)?.dataset.punta ?? null,
      i = this.punto(e),
      a = structuredClone(this.ver),
      // Controls it already overlaps (as the defaults do) do not stop it
      f = this.formas(a),
      sueltos = new Set(Object.keys(f).filter(e => e !== n && PRsePisan(f[n], f[e])));
    this.usando = PRgrupoTactil(n), this.tocado = n, this.colocar();
    let o = s => {
        if (s.pointerId !== e.pointerId) return;
        let c = this.punto(s);
        this.sinPisar(n, r, a, c.x - i.x, c.y - i.y, sueltos), this.colocar()
      },
      s = c => {
        c.pointerId === e.pointerId && (t.removeEventListener(`pointermove`, o), t.removeEventListener(`pointerup`, s), t.removeEventListener(`pointercancel`, s), this.usando = null, this.tocado = null, this.colocar(), this.guardar())
      };
    t.addEventListener(`pointermove`, o), t.addEventListener(`pointerup`, s), t.addEventListener(`pointercancel`, s)
  }
  // Each control's shape in layout l (circles and boxes, PRsePisan)
  formas(l) {
    let e = {
      bench: benchGeometry(l.bench).box,
      cancel: l.cancel,
      stick: l.stick,
      dodge: l.dodge,
      jump: l.jump
    };
    return l.moves.forEach((t, n) => e[`mov${n}`] = t), e
  }
  // Like arrastrar, but a control stops at another one as at the screen edge (sueltos: the ones it may overlap).
  // Along one axis first and then the other, so it slides along what stops it
  sinPisar(id, c, a, dx, dy, sueltos) {
    let vale = (x, y) => {
        this.arrastrar(id, c, a, x, y);
        let e = this.formas(fitTouchLayout(this.acomodo, this.margen));
        return Object.keys(e).every(t => t === id || sueltos.has(t) || !PRsePisan(e[id], e[t]))
      },
      hasta = (x0, y0, x, y) => {
        if (vale(x0 + x, y0 + y)) return 1;
        let e = 0,
          t = 1;
        for (let n = 0; n < 12; n++) {
          let r = (e + t) / 2;
          vale(x0 + x * r, y0 + y * r) ? e = r : t = r
        }
        return e
      },
      bx = dx * hasta(0, 0, dx, 0),
      by = dy * hasta(bx, 0, 0, dy);
    this.arrastrar(id, c, a, bx, by)
  }
  // From the layout a (when the finger went down), moved by dx, dy: the whole piece, or the corner c with the opposite
  // one fixed (circles and the bench keep their shape)
  arrastrar(id, c, a, dx, dy) {
    let l = structuredClone(a),
      sx = c?.includes(`e`) ? 1 : -1,
      sy = c?.includes(`s`) ? 1 : -1,
      opuesta = b => ({
        x: sx > 0 ? b.x : b.x + b.w,
        y: sy > 0 ? b.y : b.y + b.h
      }),
      punta = b => ({
        x: (sx > 0 ? b.x + b.w : b.x) + dx,
        y: (sy > 0 ? b.y + b.h : b.y) + dy
      }),
      circulo = e => {
        if (!c) return {
          x: e.x + dx,
          y: e.y + dy,
          r: e.r
        };
        let b = {
            x: e.x - e.r,
            y: e.y - e.r,
            w: 2 * e.r,
            h: 2 * e.r
          },
          o = opuesta(b),
          p = punta(b),
          r = Math.max(8, (Math.abs(dx) >= Math.abs(dy) ? sx * (p.x - o.x) : sy * (p.y - o.y)) / 2);
        return {
          x: o.x + sx * r,
          y: o.y + sy * r,
          r: r
        }
      },
      rect = e => {
        if (!c) return {
          ...e,
          x: e.x + dx,
          y: e.y + dy
        };
        let o = opuesta(e),
          p = punta(e),
          w = Math.max(8, sx * (p.x - o.x)),
          h = Math.max(8, sy * (p.y - o.y));
        return {
          x: sx > 0 ? o.x : o.x - w,
          y: sy > 0 ? o.y : o.y - h,
          w: w,
          h: h
        }
      };
    if (id.startsWith(`mov`)) l.moves[Number(id.slice(3))] = circulo(a.moves[Number(id.slice(3))]);
    else if (id === `dodge` || id === `jump`) l[id] = circulo(a[id]);
    else if (id === `cancel` || id === `stick`) l[id] = rect(a[id]);
    else if (c) {
      let b = benchGeometry(a.bench).box,
        o = opuesta(b),
        p = punta(b),
        // The shape is kept: the axis the finger moved most decides the size
        w = Math.max(8, Math.abs(dx) >= Math.abs(dy) * b.w / b.h ? sx * (p.x - o.x) : b.w / b.h * sy * (p.y - o.y)),
        side = a.bench.side * w / b.w;
      l.bench = {
        x: o.x + sx * w / 2,
        y: sy > 0 ? o.y : o.y - side,
        side: side
      }
    } else l.bench = {
      ...a.bench,
      x: a.bench.x + dx,
      y: a.bench.y + dy
    };
    this.acomodo = l
  }
};

// INTERFACE row (SETTINGS > CONTROLS, above KEYBOARD): the keys of menus and screens (ui-keys.js)
function PRfilaInterfaz(e) {
  let t = window.__PR_KEYS.textos(),
    n = D(ss().configurar, () => new PRcuadroInterfaz().abrir(e), {
      chico: !0,
      clase: `abrir-interfaz`
    });
  return k(`div`, {
    class: `fila-ajuste`
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, t.fila), k(`span`, {}, t.filaQue)), n)
}

// Like the KEYBOARD box, in sections: the general keys (and the fixed ones, only shown), then each screen's
var PRcuadroInterfaz = class {
  cuerpo = k(`div`, {
    class: `grupos-mando`
  });
  nota = k(`p`, {
    class: `nota-mando`,
    role: `status`,
    "aria-live": `polite`
  });
  captura = null;
  abrir(e) {
    let t = window.__PR_KEYS.textos(),
      n = D(ss().restablecer, () => {
        this.terminarCaptura(), window.__PR_KEYS.restablecer(), this.decir(ss().restablecido, !1), this.pintar(null)
      }, {
        chico: !0,
        rol: `peligro`
      });
    this.pintar(null);
    let r = Ec(e, {
      titulo: t.titulo,
      clase: `cuadro-mando cuadro-teclado cuadro-interfaz`,
      cuerpo: [k(`div`, {
        class: `cuerpo-mando`
      }, k(`p`, {
        class: `estado-mando`
      }, t.intro), this.cuerpo)],
      acciones: [n],
      alCerrar: () => this.terminarCaptura()
    });
    prNotaEnPie(r.el, this.nota), E(r.el), this.cuerpo.querySelector(`[data-foco]`)?.focus({
      preventScroll: !0
    })
  }
  nombre(e) {
    let [t, n] = e.split(`.`);
    return window.__PR_KEYS.textos().acciones[t]?.[n] ?? e
  }
  pintar(e) {
    let t = window.__PR_KEYS,
      n = t.textos(),
      // Loose actions of a very specific moment (otros) go together at the end, under OTHER CONTROLS
      PRsec = t.secciones.filter(e => e.id !== `fijas` && e.id !== `global`).map(e => ({
        id: e.id,
        ids: e.acciones.filter(t => !t.otros).map(t => `${e.id}.${t.id}`)
      })).concat([{
        id: `otros`,
        ids: t.secciones.flatMap(e => e.acciones.filter(t => t.otros).map(t => `${e.id}.${t.id}`))
      }]),
      r = PRsec.filter(e => e.ids.length).map(e => k(`div`, {
        class: `grupo-mando`
      }, k(`h3`, {}, n.secciones[e.id] ?? e.id), ...e.id === `general` ? [`global.silenciar`, `global.pantallaCompleta`].map(e => this.fila(e)) : [], ...e.ids.map(t => this.fila(t))));
    // The fixed keys that are only shown (move, team, order, log, numbers, move slots), under NAVIGATION after the
    // general ones
    r.splice(1, 0, k(`div`, {
      class: `grupo-mando`
    }, k(`h3`, {}, n.secciones.navegacion), ...t.informativas.map(e => k(`div`, {
      class: `fila-mando`
    }, k(`span`, {}, n.informativas[e.id]), k(`span`, {
      class: `fijo`
    }, e.teclas.map(t.rotuloTecla).join(` `))))));
    this.cuerpo.replaceChildren(...r), this.cuerpo.isConnected && E(this.cuerpo), e && this.cuerpo.querySelector(`[data-foco="interfaz:${e}"]`)?.focus({
      preventScroll: !0
    })
  }
  fila(e) {
    let t = ss(),
      n = this.captura?.accion === e,
      r = window.__PR_KEYS.rotulo(e),
      i = D(k(`span`, {
        class: `boton-mando`
      }, n ? t.apreta : r), () => this.empezarCaptura(e), {
        chico: !0,
        clase: n ? `esperando` : ``,
        etiqueta: t.cambiarAccion(this.nombre(e), r)
      });
    return i.dataset.foco = `interfaz:${e}`, k(`div`, {
      class: `fila-mando`
    }, k(`span`, {}, this.nombre(e)), i)
  }
  decir(e, t) {
    this.nota.textContent = e ?? ``, this.nota.classList.toggle(`error`, t), this.captura ? window.__PR_MENSAJE?.quitar(this.nota) : window.__PR_MENSAJE?.mostrar(this.nota)
  }
  empezarCaptura(e) {
    this.terminarCaptura();
    let t = ss(),
      n = window.__PR_KEYS,
      // BACK cancels, unless BACK itself is being changed (then only the 5 s do)
      i = e !== `general.volver`,
      r = t => {
        if (t.preventDefault(), t.stopImmediatePropagation(), !t.repeat && !t.ctrlKey && !t.metaKey && !t.altKey) {
          if (i && n.es(t, `volver`)) return this.terminarCaptura(), this.decir(null, !1), this.pintar(e);
          this.alCapturar(e, t.key)
        }
      },
      a = setTimeout(() => {
        this.terminarCaptura(), this.decir(null, !1), this.pintar(e)
      }, rw);
    window.addEventListener(`keydown`, r, !0), this.captura = {
      accion: e,
      soltar: () => {
        clearTimeout(a), window.removeEventListener(`keydown`, r, !0)
      }
    }, this.decir(t.apretaQue(this.nombre(e), n.rotulo(`volver`)), !1), this.pintar(e)
  }
  alCapturar(e, t) {
    let n = ss(),
      r = window.__PR_KEYS,
      i = r.textos();
    this.terminarCaptura();
    let a = r.poner(e, t);
    if (!a.ok) return this.decir(a.motivo === `ocupada` ? i.ocupada(a.de === `cantidades` ? i.informativas.cantidades : this.nombre(a.de)) : a.motivo === `combate` ? i.combate : n.reservada, !0), this.pintar(e);
    let o = a.intercambio;
    this.decir(o ? n.intercambio(this.nombre(o), r.rotulo(o)) : n.asignado(this.nombre(e), r.rotulo(e)), !1), this.pintar(e)
  }
  terminarCaptura() {
    this.captura?.soltar(), this.captura = null
  }
};

function uw(e) {
  let t = gr();
  if (!t) return null;
  let n = xr(),
    r = D(n.configurar, () => new nw(t).abrir(e), {
      chico: !0,
      clase: `abrir-mando`
    });
  return k(`div`, {
    class: `fila-ajuste`
  }, k(`div`, {
    class: `texto-ajuste`
  }, k(`b`, {}, n.fila), k(`span`, {}, n.filaQue)), r)
}
// Battle pause: same actions as SETTINGS (sound, camera distance and height, slow motion, keyboard, gamepad). SOUND brings
// GENERAL's icon and bar there
Object.assign(window.__PR_UI, {
  filaSonido: () => PRfilaSonido(PRvolumenGeneral()),
  filaDistancia: () => PRfilaDistancia(),
  filaAltura: () => PRfilaAltura(),
  camaraLenta: () => localStorage.getItem(`pr.camaraLenta`) === `1`,
  ponerCamaraLenta: e => {
    localStorage.setItem(`pr.camaraLenta`, e ? `1` : `0`)
  },
  abrirTeclado: e => new ow().abrir(e),
  abrirTactil: e => new PReditorTactil().abrir(e),
  textosTactil: () => PRtt(),
  abrirMando: e => {
    let t = gr();
    t && new nw(t).abrir(e)
  },
  hayMando: () => !!gr(),
  textosAjustes: () => w().ajustes,
  textosTeclado: () => ss(),
  textosMando: () => xr()
});
var X = window.PR_IDIOMA.dicc("account");

// ACCOUNT box: USERNAME (with the hardcore / NEW GAME + marks) and CHANGE USERNAME. The local profile always has a
// name (the profile's), so there is nothing else to show here.
function _w(e) {
  let r = e.cuenta;
  if (!r?.apodo) return null;
  let i = X(),
    o = window.__PR_PERFILES,
    s = o?.activo?.(),
    pm = window.PR_IDIOMA.dicc(`profileMenu`),
    // Hardcore (red skull) and one gold plus per NEW GAME + round (at most 5, as in the login) next to the name; the
    // text stays for screen readers
    c = [s && o.hardcore?.(s) ? [`calavera`, `hardcore`, pm.marcaHardcore] : null, ...Array.from({
      length: s ? Math.min(o.newGamePlus?.(s) || 0, 5) : 0
    }, () => [`mas`, `nueva-partida-plus`, pm.marcaNuevaPartidaPlus])].filter(Boolean).map(([e, t, n]) => k(`span`, {
      class: `marca-perfil ${t}`,
      "aria-label": n,
      role: `img`
    }, A(e, 1)));
  return k(`div`, {
    class: `fila-usuario fila-apodo-cuenta`
  }, k(`span`, {
    class: `etiqueta`
  }, i.usuario), k(`span`, {
    class: `apodo-cuenta`
  }, r.apodo, ...c))
}


function Cw(e, t, n, r) {
  let i = X(),
    a = t.cuenta?.cambioDeApodoEn ?? 0,
    c = t.cuenta?.apodo ?? ``,
    o = k(`div`, {
      class: `pie-amigos`
    });
  if (e.cambiandoApodo) {
    // Starts with the current name, to edit it without typing it again
    let t = k(`input`, {
      type: `text`,
      maxlength: `16`,
      spellcheck: `false`,
      value: c,
      placeholder: i.usernameNuevo,
      "aria-label": i.usernameNuevoAria
    });
    // Focused with the cursor at the end, ready to edit (once the box has put it on screen)
    requestAnimationFrame(() => {
      t.isConnected && (t.focus({
        preventScroll: !0
      }), t.setSelectionRange(t.value.length, t.value.length))
    });
    return o.append(k(`label`, {
      class: `campo`,
      "data-forma": `/ /`
    }, t), pr(i.guardar, () => {
      // Cleaned without warning, like when creating the profile; if nothing is left, the name stays as it was
      let i = window.__PR_PERFILES.nombreVisible(t.value);
      i && n.elegirApodo(i), e.cambiandoApodo = !1, r()
    }, `chico`), O(w().no, () => {
      e.cambiandoApodo = !1, r()
    }, `chico`)), o
  }
  let s = O(a > 0 ? i.cambiarUsernameEn(Sn(a).toUpperCase()) : i.cambiarUsername, () => {
    e.cambiandoApodo = !0, r()
  }, `chico`);
  return s.disabled = a > 0 || t.cuenta?.apodo === null, o.append(s), o
}

function kw(e, t, n, r) {
  let i = e.fase === `lista` ? e.lobby?.social ?? null : null,
    a = t.control.clienteActual;
  return [i ? _w(i) : null, i && a ? Cw(n, i, a, r) : null].filter(e => e !== null)
}


function Mw(e, t, n, r, i, a = []) {
  let o = {
      cambiandoApodo: !1
    },
    s = k(`div`, {
      class: `contenido-usuario`
    }),
    c = !1,
    l = null,
    u = () => {
      s.contains(document.activeElement) && document.activeElement instanceof HTMLInputElement ? c = !0 : (c = !1, s.replaceChildren(...i(r.control.vista(), o, u, () => l?.cerrar())), E(s))
    };
  s.addEventListener(`focusout`, e => {
    let t = e.relatedTarget instanceof HTMLInputElement && s.contains(e.relatedTarget);
    c && !t && queueMicrotask(u)
  }), u();
  let d = r.control.alCambiar(u);
  return l = Ec(e, {
    titulo: t,
    clase: n,
    cuerpo: [s],
    acciones: a,
    alCerrar: d
  }), s.querySelector(`input, .btn-principal, .btn`)?.focus({
    preventScroll: !0
  }), l
}

// NEW GAME + row of the account box (before LAST BATTLE), with its gold button: opens PRngModal on top
function PRngFila(e, t) {
  if (!t || !window.__PR_NG_PLUS?.disponible()) return [];
  let n = K().nuevaPartidaPlus;
  return [k(`div`, {
    class: `fila-usuario fila-nueva-partida-plus`
  }, k(`span`, {
    class: `etiqueta`
  }, n.titulo), k(`span`, {
    class: `nota-cuenta`
  }, n.descripcion), D(n.abrir, () => PRngModal(e, t), {
    clase: `chico nueva-partida-plus`
  }))]
}

function Nw(e, t, app) {
  let n = null,
    r = D(X().salir, () => {
      // (the loading screen that follows says SIGNING OUT, not LOADING)
      window.__PR_CERRANDO = !0, n?.cerrar(), t.control.salir()
    }, {
      clase: `cerrar-cuadro`
    }),
    i = e => {
      // LOG OUT only with a session (not guest / off / loading): lives in the modal's footer.
      let t = e.fase !== `apagada` && e.fase !== `invitado` && e.fase !== `cargando`;
      r.hidden = !t, r.disabled = !t
    };
  // LAST BATTLE row with VIEW LOG (combat log, combat-log.js): it opens on top of this box (e)
  return n = Mw(e, X().tituloCuenta, `usuario`, t, (v, n, a) => (i(v), [...kw(v, t, n, a), ...(v.fase === `lista` ? window.__PR_AMIGOS_UI?.filaCuenta?.() ?? [] : []), ...(v.fase === `lista` ? window.__PR_TRASPASO_UI?.filaCuenta?.(e) ?? [] : []), ...(v.fase === `lista` ? window.__PR_RESUMEN_UI?.filaCuenta?.(e) ?? [] : []), ...PRngFila(e, app), ...(window.__PR_REGISTRO?.filaCuenta?.(e) ?? []), ...(window.__PR_REGALOS_UI?.filaCuenta?.(e) ?? [])]), [r]), i(t.control.vista()), n
}


function Lw(e) {
  let t = v().entrega;
  if (e.tipo === `cortada`) {
    let n = e.anulada === !0 ? t.anulada : e.anulada === !1 ? t.abandono : t.sinDato;
    return {
      titulo: t.cortado,
      resultado: null,
      lineas: [n(e.vista.rival)]
    }
  }
  let n = e.guardada.vista?.rival ?? Qe().fin.elRival;
  if (e.tipo === `vencida`) return {
    titulo: t.sinGuardar,
    resultado: null,
    lineas: [t.vencida(n)]
  };
  let r = e.msg.fin;
  if (!r) return {
    titulo: t.sinGuardar,
    resultado: null,
    lineas: [t.rechazada(n)]
  };
  if (r.noVerificada) return {
    titulo: t.anulado,
    resultado: null,
    lineas: [t.noVerificada(n)]
  };
  let i = nt(r.ganador, 0),
    a = r.ganador === e.guardada.entrega.ganador && r.motivo !== `abandono` ? `vs ${n} · ${ut(e.guardada.entrega.ticks/60)}` : `vs ${n}`,
    o = r.motivo === `tiempo` ? Qe().fin.seTermino : null;
  return {
    titulo: t.guardado,
    resultado: i,
    lineas: [a, o, t.seGuardo].filter(e => e !== null),
    premio: e.msg.historia ?? null
  }
}

function Rw(e, t, n) {
  let r = Lw(t),
    i = r.resultado ? k(`h2`, {
      class: `resultado-entrega fin-${r.resultado} px24 txt-duro`
    }, C().resultado[r.resultado]) : null;
  Ec(e, {
    titulo: r.titulo,
    clase: `cuadro-entrega`,
    cuerpo: [i, ...r.lineas.map(e => k(`p`, {}, e)), r.premio === void 0 ? null : yt(r.premio)],
    ...n ? {
      alCerrar: n
    } : {}
  })
}

function zw(e, t) {
  let [n, ...r] = t;
  n && Rw(e, n, r.length > 0 ? () => zw(e, r) : void 0)
}
var Bw = window.PR_IDIOMA.dicc("slowBrowser"),
  Vw = /microsoft basic render driver|swiftshader|llvmpipe|softpipe|software rasterizer|mesa offscreen/i;

function Hw(e) {
  return typeof e == `string` && Vw.test(e)
}
var Uw = `pokerivals.sinAceleracion`;

function Ww() {
  try {
    let e = document.createElement(`canvas`).getContext(`webgl`);
    if (!e) return null;
    let t = e.getExtension(`WEBGL_debug_renderer_info`),
      n = t ? e.getParameter(t.UNMASKED_RENDERER_WEBGL) : e.getParameter(e.RENDERER);
    return e.getExtension(`WEBGL_lose_context`)?.loseContext(), typeof n == `string` ? n : null
  } catch {
    return null
  }
}
var Gw = null;

function Kw() {
  return Gw ??= {
    valor: Ww()
  }, Gw.valor
}

function qw() {
  try {
    return sessionStorage.getItem(Uw) === `1`
  } catch {
    return !1
  }
}

function Jw() {
  try {
    sessionStorage.setItem(Uw, `1`)
  } catch {}
}

function Yw(e) {
  if (qw() || !Hw(Kw())) return !1;
  Jw();
  let t = Bw();
  return Ec(e, {
    titulo: t.titulo,
    clase: `cuadro-aceleracion`,
    cuerpo: t.lineas.map(e => k(`p`, {}, e))
  }), !0
}
var Xw = {
  ruta: `hub.ruta`,
  medalla: `principal`
};

function Zw(e, t, PRx) {
  // The main key only on the leader's step when it starts that fight: not with a story event pending (the main key
  // opens the event) nor with starters above the level cap (the fight button is off)
  let PRev = !!window.__PR_EVENTOS?.pendiente() || PRx,
    n = e.filter(e => e.hecho).length,
    r = e.map(e => {
      let n = e.id === t,
        r = n ? Xw[e.id] ?? (e.lider ? `principal` : void 0) : void 0;
      r === `principal` && PRev && (r = void 0);
      return k(`li`, {
        class: e.hecho ? `hecho` : n ? `ahora` : ``
      }, e.hecho ? A(`tilde`, 1) : k(`i`, {
        class: `por-hacer`,
        "aria-hidden": `true`
      }), k(`span`, {}, e.texto ?? (e.id === `starters` ? K().primerosPasos.pasos.starters(startersCount()) : K().primerosPasos.pasos[e.id])), r ? T(r) : null)
    });
  return ct({
    acento: `propio`,
    titulo: e.titulo ?? K().primerosPasos.titulo,
    chaflan: 12,
    clase: `pasos-hub`,
    enLaCabeza: [k(`span`, {
      class: `dato10 cuenta-pasos`
    }, `${n}/${e.length}`)],
    attrs: {
      role: `region`,
      "aria-label": K().primerosPasos.etiqueta(n, e.length)
    }
  }, k(`ol`, {}, ...r))
}

function Qw(e, t) {
  let n = {
    id: `pokemon`,
    nombre: K().tarjetas.pokedex,
    icono: `rombo`,
    abre: `pokemon`
  };
  return e.tipo === `lista` ? {
    ...n,
    num: String(e.tenidas),
    sub: K().tarjetas.de(e.totalDex ?? 151)
  } : e.tipo === `cargando` ? {
    ...n,
    num: `…`
  } : {
    ...n,
    num: String(t),
    sub: K().tarjetas.disponibles
  }
}
var $w = e => e.tipo === `sinCuenta` ? K().bloqueo.conCuenta : e.tipo === `empezar` ? K().bloqueo.conStarters : void 0;

function eT(e, t) {
  let n = $w(e),
    r = e.tipo === `lista` ? e : null,
    i = r?.misiones ?? null,
    a = e.tipo === `cargando`,
    o = a || !r ? a ? `…` : `—` : null;
  return [Qw(e, t), {
    id: `safari`,
    nombre: K().tarjetas.safari,
    icono: `destello`,
    num: r ? {
      recurso: `boletos`,
      n: r.resumen.boletos
    } : o,
    bloqueo: n,
    proximo: `safari`,
    abre: `safari`
  }, {
    id: `market`,
    nombre: K().tarjetas.market,
    icono: `moneda`,
    num: r ? {
      recurso: `oro`,
      n: r.resumen.oro
    } : o,
    bloqueo: n,
    proximo: `market`,
    abre: `market`
  }, {
    id: `misiones`,
    nombre: K().tarjetas.misiones,
    icono: `mision`,
    num: i ? String(i.paraReclamar) : o ?? `…`,
    sub: i ? K().tarjetas.paraReclamar : void 0,
    bloqueo: n,
    proximo: `misiones`,
    abre: i?.soloLogros ? `logros` : `misiones`
  }, {
    id: `logros`,
    nombre: K().tarjetas.logros,
    icono: `estrella`,
    num: i ? String(i.logros) : o ?? `…`,
    sub: i ? K().tarjetas.de(i.deLogros) : void 0,
    bloqueo: n,
    proximo: `logros`,
    abre: `logros`
  }]
}

function tT(e, t) {
  // A mark next to a resource (SAFARI: ticket icon + rolls) keeps the resource's icon
  if (t.marca) return k(`span`, {
    class: `lado-cinta`
  }, e.num && typeof e.num == `object` ? we(e.num.recurso) : null, k(`span`, {
    class: `marca-cinta`,
    "data-forma": `/ /`
  }, t.marca));
  if (t.tecla) return k(`span`, {
    class: `lado-cinta`
  }, T(t.tecla));
  let n = typeof e.num == `string` ? [k(`b`, {
    class: `dato10`
  }, e.num)] : [_(e.num.recurso, e.num.n)];
  return k(`span`, {
    class: `lado-cinta`
  }, ...n, e.sub ? k(`small`, {}, e.sub) : null)
}

function nT(e, t, n = {}) {
  let r = k(`button`, {
    class: `cinta-menu`,
    type: `button`,
    "data-foco": e.id,
    "data-forma": `/ /`,
    "aria-label": e.bloqueo ? `${e.nombre}, ${e.bloqueo.toLowerCase()}` : e.nombre
  }, A(e.bloqueo ? `candado` : e.icono, 1), k(`span`, {
    class: `nom-cinta`
  }, e.nombre), e.bloqueo ? k(`span`, {
    class: `lado-cinta`
  }, k(`small`, {}, e.bloqueo)) : tT(e, n), n.brillo ? Sd() : null);
  return r.addEventListener(`click`, t), e.bloqueo && (r.classList.add(`bloqueada`), r.setAttribute(`aria-disabled`, `true`)), r
}

function aT(e) {
  return iv()[e]
}
var oT = {
  conMovimientos: !1
};

function sT(e) {
  let t = K();
  return e === t.bloqueo.conCuenta ? t.porque.conCuenta : e === t.bloqueo.conStarters ? t.porque.conStarters : e === t.bloqueo.enEncuentro ? t.porque.enEncuentro : null
}
var cT = e => e.tipo === `lista` ? e.sigue.tipo : null;

function lT(e) {
  let t = k(`div`, {
      class: `escenario hub`
    }),
    // While the profile's data has not arrived (signing in or out of a profile), the loading screen covers the
    // half-built home
    PRcarga = null,
    PRcubrir = () => {
      let c = r.historia?.tipo === `cargando`;
      c && !PRcarga ? (PRcarga = Oi(window.__PR_CERRANDO ? X().cerrandoSesion : K().sigue.cargandoTuProgreso.replace(/…$/, ``)), t.append(PRcarga.el), t.isConnected && E(PRcarga.el)) : !c && PRcarga && (PRcarga.soltar(), PRcarga.el.remove(), PRcarga = null)
    },
    n = k(`div`, {
      class: `chips`
    }),
    r = {
      historia: e.historia,
      cuenta: e.cuenta,
      tira: e.tira,
      guia: e.guia
    },
    i = (e, n) => {
      let r = aT(e),
        i = sT(n);
      Ec(t, {
        titulo: r.titulo,
        etiqueta: n ?? K().proximamente,
        cuerpo: [k(`p`, {}, r.frase), i ? k(`p`, {
          class: `nota`
        }, i) : null]
      })
    },
    a = {
      pelear: e.pelear,
      gimnasio: e.gimnasio,
      orden: e.orden,
      ruta: e.ruta,
      eventos: e.eventos,
      starters: e.starters,
      armar: () => e.editar(null),
      explicar: e => e === `entrenamiento` ? i(`entrenamiento`) : void(location.hash = `arena`, location.reload())
    },
    o = n => n.bloqueo && n.proximo ? () => i(n.proximo, n.bloqueo) : r.historia.tipo === `cargando` && n.abre !== `pokemon` ? () => void Ec(t, {
      titulo: n.nombre,
      cuerpo: [k(`p`, {}, K().cargandoProgreso)]
    }) : n.abre === `pokemon` ? e.pokemon : n.abre === `market` ? e.market : n.abre ? () => e.coleccion(n.abre) : () => void 0,
    s = () => (r.tira.estado?.titulares.filter(Boolean).length ?? 0) >= 1,
    c = Xv(e.tira, {
      editar: e.editar,
      subir: e.subir,
      pasar: e.pasar,
      ordenar: e.ordenar
    }, oT),
    l = _v(e.historia, s(), e.guia, a),
    ultimaFirmaHub = null,
    u = k(`div`, {
      class: `derecha-hub`
    }),
    d = () => {
      let t = r.guia,
        n = t?.pasos ? Zw(t.pasos, t.resaltado, !!t.excedidos) : null,
        a = dT(r, e.disponibles, n !== null, {
          accionDe: o,
          entrenamiento: e.entrenamiento,
          laboratorio: e.laboratorio
        });
      u.replaceChildren(...n ? [n] : [], a)
    };
  d();
  let f = k(`div`, {
      class: `avisos-hub`,
      "aria-live": `polite`
    }),
    p = e => {
      f.replaceChildren(...e.slice(0, 2).map(e => vi({
        tipo: `error`,
        texto: e,
        alCerrar: () => void 0
      })))
    };
  p(e.avisos);
  let m = i => {
    r = {
      ...r,
      cuenta: i
    }, n.replaceChildren(...hT(r.historia), PRonline(e.online), ...vT(i, e), bT(e.ajustes)), d(), t.isConnected && E(t)
  };
  return Id(t, cT(e.historia)), t.append(_t({
    modo: `lectura`
  }), k(`div`, {
    class: `hero-band-shadow sombra`,
    "aria-hidden": `true`
  }, ge(`banda-heroe`)), Sc({
    derecha: [n]
  }), l, u, c.el, f, HC(k(`span`, {
    class: `gris`
  }, e.version), pT(K().comoSeJuega, `hub.comoSeJuega`, e.comoSeJuega, `como`))), m(e.cuenta), PRcubrir(), {
    el: t,
    pintarCuenta: m,
    pintar: e => {
      // Same data as the last full paint: do nothing (the hub is repainted several times per arrow click and
      // rebuilt the side panel, the chips and the trainer figure each time, which looked like shaking)
      let hs = e.historia || e.tira || e.guia !== void 0,
        fh = null;
      if (hs) {
        try {
          // `guardado` (saving / saved) changes during the arrow click but does not change what the hub shows
          fh = JSON.stringify([e.historia ?? r.historia, {
            ...e.tira ?? r.tira,
            guardado: 0
          }, e.guia === void 0 ? r.guia : e.guia, e.avisos ?? null])
        } catch {
          fh = null
        }
        if (fh !== null && fh === ultimaFirmaHub) return void(e.tira && c.pintar(e.tira))
      }
      ultimaFirmaHub = hs ? fh : null;
      let n = document.activeElement?.dataset.foco;
      r = {
        ...r,
        ...e.historia ? {
          historia: e.historia
        } : {},
        ...e.tira ? {
          tira: e.tira
        } : {},
        ...e.guia === void 0 ? {} : {
          guia: e.guia
        }
      }, e.tira && c.pintar(e.tira), (e.historia || e.tira || e.guia !== void 0) && (l = fT(l, _v(r.historia, s(), r.guia, a)), Id(t, cT(r.historia)), d()), e.historia && m(r.cuenta), e.avisos && p(e.avisos), PRcubrir(), t.isConnected && E(t), n && t.querySelector(`[data-foco="${n}"]`)?.focus({
        preventScroll: !0
      })
    },
    pasarEquipo: c.pasar
  }
}

// The SAFARI roll mark only before the first badge (the "roll 10 times" mission); after that, the ticket count
function uT(e, t, primera) {
  return t ? e.id === `safari` && primera && t.tiradas > 0 ? {
    marca: ob(t.tiradas, K().tirada, K().tiradas)
  } : e.id === `misiones` && t.misiones > 0 ? {
    marca: K().nParaReclamar(t.misiones)
  } : e.id === `market` && t.guia.principal.k === `market` ? {
    brillo: !0
  } : {} : {}
}

function dT(e, t, n, r) {
  let i = gT(e.cuenta),
    PM = e.historia.tipo === `lista` ? e.historia.medallas.kanto : e.historia.tipo === `cargando` ? 99 : 0,
    PMng = e.historia.tipo === `lista` && e.historia.newGamePlus > 0 ? 99 : PM,
    PB = m => PMng >= m ? void 0 : K().conMedallas(m),
    PC = (m, nom, lider) => PMng >= m ? null : () => void 0,
    PL = K().laboratorio,
    // Gym or challenge in progress (run): same criterion as the fixed team. Elite Four releases
    // the run between leaders, so there you can go to the shop / safari / lab / training.
    PE = e.historia.tipo === `lista` && e.historia.sigue.enRun,
    // Cards of the menu that lock during a run (the safari levels Pokémon up too)
    PEcarta = t => PE && (t.id === `market` || t.id === `safari`),
    PEb = PE ? K().bloqueo.enEncuentro : void 0,
    PEnull = () => void 0;
  let PRnav = k(`nav`, {
    class: `menu-hub sombra-chica${n?` bajo`:``}`,
    "aria-label": K().menu
  }, ...eT(e.historia, t).flatMap(t => {
    // In an encounter: same empty click as lab/training (lock + cursor, no modal).
    let carta = PEcarta(t) ? {
      ...t,
      bloqueo: t.bloqueo || PEb,
      proximo: void 0
    } : t,
      n = nT(carta, PEcarta(t) ? PEnull : r.accionDe(carta), PEcarta(t) ? {} : uT(carta, e.guia, PM === 0));
    // Order: ... Market, Laboratory, Training, then Missions and Achievements at the end
    return t.id === `market` ? [n, ...(r.laboratorio ? [nT({
      id: `laboratorio`,
      nombre: PL,
      icono: `matraz`,
      num: ``,
      bloqueo: PB(1) || PEb
    }, PC(1, PL, `BROCK`) ?? (PE ? PEnull : r.laboratorio), !PB(1) && !PE && window.__PR_LAB?.marca?.() ? {
      marca: window.__PR_LAB.marca()
    } : {})] : []), nT({
      id: `entrenamiento`,
      nombre: K().entrenamiento,
      icono: `muneco`,
      num: ``,
      bloqueo: PB(2) || PEb
    }, PC(2, K().entrenamiento, `MISTY`) ?? (PE ? PEnull : r.entrenamiento))] : [n]
  }));
  // Shortcuts (not shown): 1-9 and 0 open the menu cards in order (GD)
  return PRnav
}

function fT(e, t) {
  return e.replaceWith(t), t
}

function pT(e, t, n, r) {
  let i = D(e, n, {
    rol: `fantasma`,
    tecla: t,
    clase: `btn-pie`
  });
  return i.dataset.foco = r, i
}

// Header resource bar: each screen shows only what it needs there, in its order. The values
// come from the profile (progreso) and the potions from the inventory. Badges go apart (with the title).
function PRbarra(lista, estado) {
  let p = estado?.progreso ?? {},
    inv = id => estado?.inventario?.find(x => x.objeto === id)?.cantidad ?? 0,
    v = {
      oro: p.oro ?? 0,
      caramelos: p.caramelos ?? 0,
      boletos: p.boletos ?? 0,
      repelentes: p.repelentes | 0,
      superrepelentes: p.superrepelentes | 0,
      pociones: inv(99),
      superpociones: inv(100),
      hiperpociones: inv(101),
      // Same count as the shop's Iris Dust card: shiny Pokémon in the collection
      shiny: estado?.coleccion?.filter(x => x.shiny).length ?? 0
    };
  return lista.map(k => _(k, v[k]))
}

function mT(e) {
  let t = _(`medallas`, e.kanto, {
    de: 8
  });
  return e.campeon ? [t, k(`span`, {
    class: `etapa-cab`
  }, K().campeon)] : e.altoMando === null ? [t] : [t, k(`span`, {
    class: `etapa-cab`
  }, K().altoMando(e.altoMando))]
}

function hT(e) {
  if (e.tipo !== `lista`) return [];
  let t = e.resumen;
  return [k(`span`, {
    class: `chip-cab recursos`,
    "data-forma": `/ /`,
    role: `group`,
    "aria-label": K().tusRecursos
  }, ...mT(e.medallas), _(`oro`, t.oro), _(`caramelos`, t.caramelos), _(`boletos`, t.boletos))]
}

function gT(e) {
  return e.tipo === `lista` ? {
    num: String(e.amigos.filter(e => e.estado !== `desconectado`).length),
    sub: K().enLinea
  } : e.tipo === `conectando` ? {
    num: `…`,
    sub: K().conectando
  } : e.tipo === `desconectada` ? {
    num: `—`,
    sub: K().desconectado
  } : {
    num: `—`,
    sub: e.tipo === `invitado` ? K().bloqueo.conCuenta : K().pronto
  }
}

// Grey note after the name only when something is off (connecting, disconnected, guest); a ready account
// shows just its name, like the bar's other buttons
function _T(e) {
  let t = K().detalleDeCuenta;
  return e.tipo === `conectando` ? t.conectando : e.tipo === `desconectada` ? t.desconectado : e.tipo === `lista` ? null : t.invitado
}

function vT(e, t) {
  let n = [],
    P = window.__PR_PERFILES,
    s = P?.activo?.(),
    r = k(`button`, {
      // Gold when NEW GAME + can start (CHAMPION CHALLENGES, outside a gym or challenge): it is in the account box.
      // Hardcore: red icon; a profile already in NEW GAME +: gold text (ui-tweaks.css)
      class: `chip-cab usuario${e.tipo===`desconectada`?` desconectada`:``}${window.__PR_NG_PLUS?.disponible()?` nueva-partida-plus`:``}${s&&P.hardcore?.(s)?` hardcore`:``}${s&&P.newGamePlus?.(s)>0?` new-game-plus-round`:``}`,
      type: `button`,
      "data-forma": `/ /`,
      "data-foco": `usuario`,
      "aria-label": e.tipo === `desconectada` ? K().chipDeCuenta.desconectada : K().chipDeCuenta.normal
    }, A(`persona`, 1), (e.apodo || (e.tipo === `conectando` || e.tipo === `desconectada` ? K().chipDeCuenta.suCuenta : K().chipDeCuenta.sinUsername)).toUpperCase(), _T(e) ? k(`span`, {
      class: `gris`
    }, `· ${_T(e)}`) : null);
  return r.addEventListener(`click`, e.tipo === `desconectada` ? t.reconectar : t.usuario), n.push(r), n
}

function PRonline(e) {
  let t = k(`button`, {
    class: `chip-cab online`,
    type: `button`,
    "data-forma": `/ /`,
    "data-foco": `online`,
    "aria-label": K().combateEnRedEtiqueta
  }, A(`red`, 1), K().combateEnRed);
  // Always visible. It is disabled only once the check says a battle cannot be hosted here
  // (exe: never; browser: serve-network.py is not running). Hiding it made it pop in late.
  // NETWORK GAME off (SETTINGS > MULTIPLAYER): disabled too, and nothing is checked
  let prRed = window.__PR_RED,
    prA = window.__PR_AMIGOS,
    prHay = !0,
    prPoner = ok => {
      prHay = ok, t.disabled = !ok || prA?.network?.() === !1
    },
    prQuitar = prA?.on?.(e => {
      if (e.t !== `ajustes`) return;
      if (!t.isConnected) return void prQuitar?.();
      prPoner(prHay), prA.network() && !prPedido && pedir()
    }),
    prPedido = !1,
    pedir = () => {
      prPedido = !0, prRed?.disponible && prRed.disponible(prPoner)
    };
  prPoner(!0);
  // Checked once per page load (network-client.js keeps the answer): no polling.
  prA?.network?.() !== !1 && pedir();
  return t.addEventListener(`click`, e), t
}


// The NEW GAME + window, like the shop's (MOCHI RESET...): the Pokémon that stays, the question, the rules
// and START. On starting, the profile is rebuilt and the login screen opens (local-server.js)
function PRngModal(e, t) {
  let n = window.__PR_NG_PLUS,
    r = n?.inicial(),
    i = r ? t.rutas.equipos.miembros().find(e => e.slot === r.slot) : null;
  if (!i) return;
  let a = K().nuevaPartidaPlus,
    o = pr(a.comenzar, () => {
      s.cerrar(), n.comenzar()
    }),
    s = Ec(e, {
      titulo: a.titulo,
      clase: `cuadro-compra cuadro-nueva-partida-plus`,
      cuerpo: [k(`div`, {
        class: `fila-compra`
      }, jp(prSpriteKey(i), `frente`, DS, !!i.shiny), k(`p`, {}, a.pregunta)), k(`ul`, {
        class: `reglas-nueva-partida-plus`
      }, ...a.reglas.map(e => k(`li`, {}, typeof e == `function` ? e(t.nombre(i.key)) : e)))],
      acciones: [o]
    })
}

function bT(e) {
  let t = k(`button`, {
    class: `chip-cab ajustes`,
    type: `button`,
    "data-forma": `/ /`,
    "data-foco": `ajustes`
  }, A(`engranaje`, 1), K().ajustes);
  return t.addEventListener(`click`, e), t
}


// Floors drawn by code: they come from the arena files (js/arenas, field "pisos")
var MT = PISOS_DE_ARENAS.paletas,
  NT = PISOS_DE_ARENAS.oscuros,
  Z = 200;

function IT(e) {
  let t = MT[e],
    n = Qr(Z, Z);
  return LT[e](n, t), {
    lienzo: n,
    paleta: t,
    oscuro: NT[e]
  }
}
var LT = PISOS_DE_ARENAS.pintores;


var ZT = new Map;

function QT(e) {
  let t = ZT.get(e);
  if (t) return t;
  let n = XT(IT(e).lienzo).toDataURL(`image/png`);
  return ZT.set(e, n), n
}

function $T(e) {
  let t = Gr(On(e));
  if (!t || t.pisoDeEstadio) return DEFAULT_FLOOR;
  let n = t.porCodigo;
  return n && !n.imagenes?.includes(`piso`) ? {
    porCodigo: n.piso
  } : arenaImage(t.carpeta, `piso`)
}
window.__PR_PISO = e => {
  let t = $T(e);
  return typeof t == `string` ? t : QT(t.porCodigo)
};


var Q = window.PR_IDIOMA.dicc("lobby");


var kE = de.map(e => ({
  valor: e,
  get texto() {
    return Yn(e)
  },
  get frase() {
    return C().nivelDeBot.frases[e]
  }
}));


var JE = new WeakMap;


var fD = e => e === `salaLibre` || e === `libre`;

function pD(e) {
  return yl(e.misEquipos.equipos) ?? {
    miembros: []
  }
}

function mD(e) {
  return e.cuenta.vista().fase !== `apagada` && e.cuenta.vista().fase !== `invitado`
}


function gD(e) {
  return e.rutas.equipos.guardados() ?? e.misEquipos.equipos
}

function _D(e) {
  return t => {
    if (!fD(t.origen) && mD(e)) {
      if (e.rutas.equipos.guardados() !== null) return e.rutas.abrirEquipo(t);
      if (e.rutas.sinEmpezar) return !1;
      // Progress with an empty collection: story editor (Safari), not the free one
      if (e.historia?.estado?.progreso) return e.rutas.abrirEquipo(t)
    }
    return k_(e.app, vD(e), {
      ...t,
      origen: fD(t.origen) ? t.origen : `libre`
    }), !0
  }
}

function vD(e) {
  return {
    manifest: e.manifest,
    tablas: e.tablas,
    catalogo: e.catalogo,
    sprites: e.sprites,
    nombre: e.nombre,
    reglas: () => e.reglas,
    lista: () => e.misEquipos.equipos,
    poner: t => e.cambiarEquipos(t),
    cambiar: t => e.cambiarEquipos(Sl(e.misEquipos.equipos, e.misEquipos.equipos.activo, t)),
    alCambiar: t => e.misEquipos.alCambiar(t),
    guardado: () => `nada`,
    aviso: () => e.misEquipos.aviso,
    reintentar: () => void 0,
    cerrar: () => Promise.resolve()
  }
}


function DD(e) {
  let t = e.cuenta.vista(),
    n = Fn(e.apodo).ok ? e.apodo : ``;
  if (t.fase === `apagada`) return {
    tipo: `apagada`,
    apodo: n
  };
  if (t.fase === `invitado` || t.fase === `cargando`) return {
    tipo: `invitado`,
    apodo: n
  };
  let r = t.lobby?.social ?? null,
    i = r?.cuenta?.apodo ?? ``;
  return t.fase === `desconectada` ? {
    tipo: `desconectada`,
    apodo: i,
    proveedor: m()
  } : t.fase !== `lista` || !r?.cuenta ? {
    tipo: `conectando`,
    apodo: i,
    proveedor: m()
  } : {
    tipo: `lista`,
    apodo: i,
    proveedor: m(),
    amigos: r.amigos
  }
}

function OD(e) {
  return {
    control: e.cuenta
  }
}

function kD(e) {
  return Uy(e.cuenta.vista().fase, e.historia.estado)
}

function AD(e) {
  let t = e.historia.estado,
    n = e.rutas.equipos.cuenta.actual(),
    r = n?.equipos[n.activo]?.lugares ?? [];
  return t?.run ? nb(r, t.run) : [...r]
}

function jD(e) {
  let t = kD(e),
    n = e.historia.estado;
  if (t.tipo !== `lista` || !n?.progreso || !mD(e)) return null;
  let r = ponerSetsDelEquipo(e.rutas.equipos.miembros(), e.rutas.equipos.cuenta.actual(), n.equipos),
    i = e.rutas.equipos.ataques.memoria(),
    a = t => e.codigos.especieDe(t) !== void 0;
  return ub({
    progreso: n.progreso,
    enRun: n.run !== null,
    sigue: t.sigue,
    coleccion: n.coleccion,
    inventario: n.inventario,
    titulares: AD(e).map(e => r.find(t => t.slot === e)),
    misionesParaReclamar: t.misiones?.paraReclamar ?? 0,
    combates: n.combates ?? 0,
    tiradas: n.tiradas ?? 0,
    levelUps: n.levelUps ?? null,
    nombre: e.nombre,
    learnset: t => e.rutas.equipos.ataques.learnset(t),
    evoluciona: e => Sg(e.dex, e.nivel, t => a(t) && !n.coleccion.some(e => e.dex === t))[0]?.tipo === `ya`,
    visto: e => i.visto[e],
    manifest: e.manifest
  })
}

function MD(e) {
  let t = gD(e),
    n = t.equipos[t.activo]?.nombre ?? Ca.defecto,
    r = K().principal,
    i = {
      equipos: t.equipos.length,
      activo: t.activo,
      favorito: ya(t.favoritos, t.equipos.length).includes(t.activo),
      guardado: e.rutas.equipos.cuenta.guardado
    },
    a = e.historia.estado,
    o = t => {
      let n = e.manifest.movimientos[t];
      return n ? {
        nombre: nn(t),
        tipo: n.tipo
      } : null
    };
  return mD(e) ? a?.cargada ? a.progreso ? {
    nombre: n,
    estado: Gy(AD(e), ponerSetsDelEquipo(e.rutas.equipos.miembros(), e.rutas.equipos.cuenta.actual(), a.equipos), a.progreso, e.nombre, o),
    fijo: a.run !== null,
    ...i
  } : {
    nombre: r.sinEquipo,
    estado: null,
    vacio: r.saleDeStarters,
    fijo: !1,
    equipos: 0,
    activo: 0
  } : {
    nombre: n,
    estado: null,
    vacio: r.cargandoTuEquipo,
    fijo: !1,
    equipos: 0,
    activo: 0
  } : {
    nombre: n,
    estado: {
      titulares: pD(e).miembros.slice(0, Sr.porJugador).map(t => ({
        key: t.key,
        nombre: e.nombre(t.key),
        nivel: 50,
        tope: 50,
        movimientos: t.movimientos.map(o)
      })),
      caramelos: 0
    },
    fijo: !1,
    equipos: t.equipos.length,
    activo: t.activo
  }
}

function ND(e, t, n) {
  _D(e)({
    origen: `hub`,
    ...t ? {
      marca: t
    } : {},
    alVolver: () => n.pintar(BD(e))
  }) || n.pintar({
    avisos: [K().principal.equipoFijo]
  })
}
async function PD(e, t, n, r) {
  let i = AD(e)[t];
  if (i === void 0) return K().principal.yaNoEsta;
  let a = () => e.rutas.equipos.miembros().find(e => e.slot === i),
    o = a(),
    s = await e.historia.pedir({
      t: `historiaSubir`,
      slot: i,
      niveles: n,
      evolucionar: !1
    });
  if (!s.ok) return ju(s.motivo);
  let c = a(),
    l = o && c ? e.rutas.equipos.ataques.alSubir(o, c) : null;
  return l && FD(e, r, t, l), null
}

function FD(e, t, n, r) {
  let i = t.el.querySelector(`.tu-equipo .titular[data-slot="${n}"]`),
    a = e.rutas.equipos.miembros().find(e => e.slot === r.slot);
  if (!i || !a) return;
  let o = Md(_d(r, e.nombre, t => {
    let n = e.manifest.movimientos[t];
    return n ? {
      nombre: nn(t),
      tipo: n.tipo
    } : void 0
  }), {
    ver: () => ND(e, {
      k: `movimiento`,
      hueco: n,
      mov: gd(a)
    }, t)
  });
  t.el.append(o.el), E(o.el), Pd(o.el, i, t.el)
}

function ID(e, t, n) {
  let r = gD(e),
    i = r.equipos.length;
  i < 2 || RD(e, xl(r, (r.activo + t + i) % i), n)
}

function LD(e, t, n, r) {
  let i = gD(e),
    a = i.equipos[i.activo];
  a && t !== n && RD(e, Sl(i, i.activo, Ha(a, t, n)), r)
}

function RD(e, t, n) {
  e.rutas.equipos.guardados() ? e.rutas.equipos.ponerGuardados(t) : e.cambiarEquipos(t), n.pintar(BD(e))
}

function zD(e) {
  return e.misEquipos.aviso ? [e.misEquipos.aviso] : []
}

function BD(e) {
  let t = jD(e);
  return {
    tira: db(MD(e), t),
    avisos: zD(e),
    guia: t
  }
}

function VD(e) {
  history.replaceState(null, ``, yC.hub || location.pathname + location.search), HD(e), _D(e)({
    origen: `hub`
  })
}

function PRe(e) {
  let t = () => {
    let t = e.rutas.equipos.miembros();
    return Math.max(5, ...AD(e).map(e => t.find(t => t.slot === e)?.nivel ?? 0))
  };
  return {
    montar: t => e.montar(t),
    ponerPantalla: t => e.ponerPantalla(t),
    alHub: () => e.ir(`hub`),
    alEnRed: () => e.ir(`enRed`),
    // The same stadium as the gym's (tinted with the screen's color, darkened and striped); { modo: `natural` }
    // gives it as it is (training's arena preview)
    fondo: o => _t({
      modo: `lectura`,
      ...o
    }),
    cabecera: e => Sc(e),
    volver: e => Cc(e),
    boton: D,
    modal: Ec,
    tira: Xv,
    formar: E,
    tuEquipo: (t, o) => $v(t, e.rutas.combates.tiraDelFinal(`entrenamiento`), o),
    titulares: () => AD(e),
    nivel: t,
    entrenar: (t, n, v, multi) => e.rutas.combates.entrenar(t, n, v, multi),
    // NETWORK BATTLE: the same training battle, with the room's two teams (network)
    entrenarRed: (t, n, red) => e.rutas.combates.entrenar(t, n, !1, !1, red),
    abrirEquipo: t => e.rutas.abrirEquipo(t),
    // NETWORK BATTLE: the active saved team's name, and the arrows that change it (the same as the hub's)
    equipoActivo: () => {
      let r = gD(e);
      return r.equipos[r.activo]?.nombre ?? ``
    },
    pasarEquipo: t => {
      let r = gD(e),
        i = r.equipos.length;
      if (i < 2) return;
      let n = xl(r, (r.activo + t + i) % i);
      e.rutas.equipos.guardados() ? e.rutas.equipos.ponerGuardados(n) : e.cambiarEquipos(n)
    },
    // Gym or event half-way: the team stays fixed (same as the training strip and the editor)
    equipoFijo: () => !!e.historia.estado?.run,
    // A Pokémon's small sprite (same cell as the team strips) and its main type, for the network lobby
    retrato: (k, shiny, cfg) => jp(k, `frente`, cfg, shiny === !0),
    tipoDe: k => bv({
      key: k
    }),
    nombre: e.nombre,
    movimiento: t => {
      let n = e.manifest.movimientos[t];
      return n ? {
        nombre: nn(t),
        tipo: n.tipo
      } : null
    },
    mapa: e => e === `azar` ? C().selectorDeArena.alAzar : hn(e),
    historia: e.historia,
    ayuda: tv,
    version: FC,
    // The profile's username (the one changed in the profile); if there is none, the usual guest one
    apodo: () => {
      try {
        let t = e.cuenta.vista().lobby?.social?.cuenta?.apodo;
        if (typeof t == `string` && t.trim()) return t.trim().slice(0, 24)
      } catch {}
      return e.apodoDelHola()
    },
    // The account's code (NETWORK BATTLE: what the host blocks, not the username, which can change)
    codigo: () => {
      try {
        return String(e.cuenta.vista().lobby?.social?.cuenta?.codigo ?? ``)
      } catch {
        return ``
      }
    },
    equipoActual: () => {
      let t = e.rutas.equipos.miembros();
      return AD(e).map(e => t.find(t => t.slot === e)).filter(Boolean)
    },
    entrenadores: () => Object.keys(Wf),
    entrenador: (t, n, r) => Vp(t, n, r === !0),
    pokebola: (t, n) => pokebolaPR({ ko: t === !0 }, n),
    // The game's pixel icons ("candado"...), at a scale
    icono: (t, n) => A(t, n),
    // Name with the region of a regional form, like the Atlas: "Zapdos (Galar)"
    nombreRegional: t => prAtlasNombre(e.nombre(t), t),
    sprite: (t, n, r) => jp(t, `frente`, n, r === !0),
    cromo: Tv,
    keyDe: t => e.codigos.especieDe(t),
    dexDe: t => e.manifest.pokemon[t]?.dex,
    tipos: t => e.manifest.pokemon[t]?.tipos ?? [],
    chipTipo: dr,
    recurso: _,
    manifest: e.manifest,
    objeto: (t, n = 2) => {
      let r = Yt(t);
      return r ? {
        nombre: an(r),
        icono: cg(r, n)
      } : null
    }
  }
}

function HD(e) {
  window.__PR_FONDO?.publico?.(true), window.__PR_FONDO?.poner(null), iC(`hub`);
  // ACCOUNT SUMMARY (account-summary.js): the home screen's numbers (Pokédex, badges) and the missions
  // HALL OF FAME's photos (PRfotoCampeones): the app's sprites and manifest
  PRvit.app = e;
  window.__PR_HUB_RESUMEN = () => ({
    hub: kD(e),
    misiones: e.historia.estado?.misiones ?? null
  });
  let t = jD(e),
    n = lT({
      version: FC,
      tira: db(MD(e), t),
      guia: t,
      disponibles: Object.keys(e.manifest.pokemon).filter(t => e.reglas.esEspecie(t)).length,
      avisos: [...e.problemas, ...zD(e)],
      cuenta: DD(e),
      historia: kD(e),
      pelear: () => e.rutas.pelear(),
      gimnasio: () => e.ir(e.rutas.sinEmpezar ? `starters` : `historia`),
      orden: () => e.rutas.orden(),
      starters: () => e.ir(`starters`),
      ruta: () => e.rutas.ruta(),
      eventos: () => e.rutas.eventos(n.el),
      entrenamiento: () => e.historia.estado?.run ? n.pintar({
        avisos: [K().principal.equipoFijo]
      }) : e.ir(`entrenamiento`),
      laboratorio: () => e.historia.estado?.run ? n.pintar({
        avisos: [K().principal.equipoFijo]
      }) : e.ir(`laboratorio`),
      online: () => e.ir(`enRed`),
      editar: t => ND(e, t, n),
      subir: (t, r) => PD(e, t, r, n),
      pasar: t => ID(e, t, n),
      ordenar: (t, r) => LD(e, t, r, n),
      market: () => e.historia.estado?.run ? n.pintar({
        avisos: [K().principal.equipoFijo]
      }) : e.ir(`market`),
      pokemon: () => e.ir(`pokemon`),
      coleccion: t => e.ir(t),
      usuario: () => void Nw(n.el, OD(e), e),
      reconectar: () => e.cuenta.conectar(),
      ajustes: () => cw(n.el),
      comoSeJuega: () => e.ir(`como`)
    });
  e.problemas = [], e.montar(n.el), e.cuenta.conectar(), e.historia.refrescarMisiones(), WD(e, n), (n.el.querySelector(`[data-foco=pelear]:not(:disabled)`) ?? n.el.querySelector(`[data-foco=eventos]:not(:disabled)`))?.focus({
    preventScroll: !0
  }), lC() && dC(n.el, () => e.rutas.ruta()), UD(e, n) || Yw(n.el) || window.__PR_AVISO_VERSION?.revisar({
    modal: Ec,
    boton: D,
    contenedor: n.el,
    version: FC
  })
}

function UD(e, t) {
  let n = e.historia.entregas.tomarAvisos();
  return n.length !== 0 && (zw(t.el, n), !0)
}

function WD(e, t) {
  let r = () => {
      let t = JC(e);
      (t === `prueba` || t === `starters`) && queueMicrotask(() => e.mostrar())
    },
    i = e.cuenta.alCambiar(() => {
      t.pintarCuenta(DD(e)), r()
    }),
    a = e.misEquipos.alCambiar(() => t.pintar(BD(e))),
    o = e.rutas.equipos.cuenta.alCambiar(() => t.pintar(BD(e))),
    s = e.historia.alCambiar(() => {
      t.pintar({
        ...BD(e),
        historia: kD(e)
      }), UD(e, t), r()
    });
  e.soltarPantalla = () => {
    i(), a(), o(), s(), e.rutas.equipos.cuenta.guardarYa(!0), e.sprites.soltar()
  }, e.teclado = n => GD(e, n, t)
}

function GD(e, t, n) {
  let r = t.target instanceof HTMLElement ? t.target : null;
  if (r instanceof HTMLInputElement || n.el.querySelector(`.velo-cuadro`) || t.ctrlKey || t.altKey || t.metaKey || Nd(t)) return;
  let i = e => n.el.querySelector(`[data-foco="${e}"]:not(:disabled)`)?.click(),
    a = [
      [`editarEquipo`, () => ND(e, null, n)],
      [`hub.gimnasio`, () => i(`gimnasio`)],
      [`hub.orden`, () => i(`orden`)],
      [`hub.ruta`, () => i(`ruta`)],
      [`hub.desafios`, () => i(`eventos`)],
      [`hub.comoSeJuega`, () => e.ir(`como`)],
      [`hub.configurar`, () => i(`ajustes`)]
    ],
    c = PRk().es(t, `equipoAnterior`) ? -1 : PRk().es(t, `equipoSiguiente`) ? 1 : 0;
  if (c) return t.preventDefault(), n.pasarEquipo(c);
  if (PRk().es(t, `volver`) && window.__PR_SALIR_JUEGO) return t.preventDefault(), window.__PR_SALIR_JUEGO({
    modal: Ec,
    boton: D,
    contenedor: n.el
  });
  // In the browser (there is no quitting the game): back on HOME opens SETTINGS
  if (PRk().es(t, `volver`)) return t.preventDefault(), i(`ajustes`);
  let o = a.find(([e]) => PRk().es(t, e))?.[1];
  if (o) return t.preventDefault(), o();
  // 1-9 and 0: the cards of the menu, in order
  let PRn = PRk().numero(t),
    PRc = PRn === null ? null : n.el.querySelectorAll(`.menu-hub .cinta-menu`)[(PRn + 9) % 10];
  if (PRc) return t.preventDefault(), PRc.click();
  if (PRk().principal(t, () => window.__PR_EVENTOS?.pendiente() ? i(`eventos`) : i(`pelear`))) return;
  go(n.el, t, r) && t.preventDefault()
}
var $ = window.PR_IDIOMA.dicc("howToPlay"),
  KD = e => T(e, `raton`),
  qD = (e, t = R(e)) => T(t, ``, e === `esquivar` || e === `sacar` ? e : null);

// Gamepad in use (the last device used, like the shortcuts): the chips show its configured buttons; the sticks
// (move, aim) as text, like the mouse ones, so they are not taken for the stick press
var prComoMando = () => Jo().modo === `mando`,
  // Touch: gestures in violet (like the mouse ones) and the on-screen buttons of the battle as chips
  prComoTactil = () => Jo().modo === `tactil`,
  prBotonMando = e => T(Un(e), ``, e),
  prBotonesMando = e => e.flatMap((e, t) => t > 0 ? [` / `, prBotonMando(e)] : [prBotonMando(e)]);

function JD(e) {
  let t = Ls(e);
  return t ? [T(t[0], ``, null), $().rango, T(t[1], ``, null)] : e.flatMap((e, t) => t > 0 ? [` / `, T(e, ``, null)] : [T(e, ``, null)])
}

function YD(e, t) {
  return k(`li`, {}, k(`span`, {
    class: `teclas`
  }, ...e), k(`span`, {
    class: `que`
  }, t))
}
var XD = e => k(`li`, {
  class: `nota`
}, e);

function ZD(e, t, ...n) {
  return k(`section`, {
    class: `grupo-teclas${t?` ${t}`:``}`,
    "data-forma": `/16 /16`
  }, k(`h3`, {}, e), k(`ul`, {}, ...n))
}

function prGrupoMec(e) {
  // {oro} / {boletos} / {caramelos} in the text are replaced by the resource's icon. A text with them is a
  // function in the language section (they look like variables): it gets the same marks back, then they are cut
  let t = typeof e.texto == `function` ? e.texto({
    oro: `{oro}`,
    boletos: `{boletos}`,
    caramelos: `{caramelos}`
  }) : e.texto;
  return k(`section`, {
    class: `grupo-teclas grupo-mec`,
    "data-forma": `/16 /16`
  }, k(`h3`, {}, e.titulo), k(`p`, {
    class: `mec-txt`
  }, ...t.split(/\{(\w+)\}/).map((s, i) => i % 2 ? we(s) : s)))
}

function QD() {
  // The second key of each direction after the main ones: the arrows (default) as text, like the wheel
  let e = Vs(),
    o = zs.map(e => Cs(e)[1]).filter(e => e !== void 0),
    j = e => T(e, ``, null);
  let PRt = $().tactil;
  if (prComoTactil()) return ZD($().moverse.titulo, `grupo-grande`, YD([KD(PRt.arrastra)], PRt.mover), YD([T(PRt.esquiva, ``, null)], $().moverse.esquivar), YD([T(PRt.salto, ``, null)], $().moverse.saltar));
  if (prComoMando()) return ZD($().moverse.titulo, `grupo-grande`, YD([KD(Un(`mover`))], $().moverse.mover), YD([prBotonMando(`esquivar`)], $().moverse.esquivar), YD([prBotonMando(`saltar`)], $().moverse.saltar));
  return ZD($().moverse.titulo, `grupo-grande`, YD([...e.principales.map(j), ...o.length ? [$().atacar.o, ...o.every((e, t) => e === Bs[t]) ? [KD($().moverse.flechas)] : o.map(e => j(Ns(e)))] : []], $().moverse.mover), YD([qD(`esquivar`)], $().moverse.esquivar), YD([qD(`saltar`)], $().moverse.saltar))
}

function $D() {
  let e = $().atacar,
    t = PRrotuloBotonMouse(PRbotonApuntar()),
    n = PRrotuloBotonMouse(PRbotonCancelar());
  if (prComoTactil()) return ZD(e.titulo, `grupo-grande`, YD([KD($().tactil.manten)], $().tactil.apuntar), YD([KD($().tactil.toca)], $().tactil.tocar), YD([T($().tactil.cancelar, ``, null)], e.cancelar), XD(e.nota));
  if (prComoMando()) return ZD(e.titulo, `grupo-grande`, YD([...prBotonesMando(Rn), e.o, KD(`${Un(`movAnterior`)} ${Un(`movSiguiente`)}`)], e.elegir), YD([KD(Un(`apuntar`)), ` / `, prBotonMando(`lanzar`)], e.apuntarMando), YD([prBotonMando(`cancelar`)], e.cancelar), XD(e.nota));
  return ZD(e.titulo, `grupo-grande`, YD([...JD(Fs()), e.o, KD(e.rueda)], e.elegir), YD([KD(t)], e.apuntar), YD([KD(n)], e.cancelar), XD(e.nota))
}

function eO() {
  // Gamepad: no throw to a point while holding (that one is with the mouse)
  if (prComoTactil()) return ZD($().cambiar.titulo, `grupo-grande`, YD([KD($().tactil.toca)], $().tactil.sacar), YD([KD($().tactil.arrastra)], $().tactil.soltar), XD($().cambiar.nota));
  if (prComoMando()) return ZD($().cambiar.titulo, `grupo-grande`, YD(prBotonesMando([`bancoIzq`, `bancoDer`]), $().cambiar.elegir), YD([prBotonMando(`sacar`)], $().cambiar.alElegido), XD($().cambiar.nota));
  return ZD($().cambiar.titulo, `grupo-grande`, YD([qD(`bancoIzq`), ` / `, qD(`bancoDer`)], $().cambiar.elegir), YD([qD(`sacar`)], $().cambiar.alElegido), YD([qD(`sacar`), ` + `, ...JD(Is()), $().atacar.o, KD($().atacar.rueda)], $().cambiar.manteniendo(R(`sacar`))), XD($().cambiar.nota))
}
var tO = e => ({
  ".": $().camara.punto,
  ",": $().camara.coma
})[R(e)] ?? R(e);

function nO() {
  // Touch: no gesture for the camera or to rest
  if (prComoTactil()) return null;
  return ZD($().camara.titulo, ``, YD([qD(`acercar`, tO(`acercar`)), ` / `, qD(`alejar`, tO(`alejar`))], $().camara.zoom), Qt() ? YD([qD(`descansar`)], $().camara.descansar) : null)
}

function rO() {
  let e = $().mecanicas.map(prGrupoMec),
    // Izq: Ruta + Gimnasios; der: Safari + Tienda + Laboratorio
    t = e.slice(0, 2),
    n = e.slice(2);
  return [k(`div`, {
    class: `columna-como`
  }, QD(), $D(), ...t), k(`div`, {
    class: `columna-como`
  }, eO(), nO(), ...n)]
}

// Fixed sizes, the same in every language (the text never changes them): each column is 3 large cards + 2 gaps
// (2 small + gap = 1 large), so a large one is (column - 2 gaps) / 3. The small ones of each column share what is
// left (the same size when the column is full; taller in touch, which has no camera card)
function prFijarAltoControlesComo(e) {
  let r = e.querySelector(`.columna-como`);
  if (!r || !r.clientHeight) return;
  let i = parseFloat(getComputedStyle(r).gap) || 12,
    a = Math.floor((r.clientHeight - 2 * i) / 3);
  for (let c of e.querySelectorAll(`.columna-como`)) {
    let t = [...c.querySelectorAll(`.grupo-grande`)],
      n = [...c.querySelectorAll(`.grupo-teclas:not(.grupo-grande)`)],
      o = `${Math.floor((c.clientHeight - t.length * a - (t.length + n.length - 1) * i) / Math.max(1, n.length))}px`;
    for (let e of t) e.style.minHeight = e.style.height = `${a}px`;
    for (let e of n) e.style.minHeight = e.style.height = o
  }
}

// Footer of the login and of how to play: what it is played with, by the last device used (keyboard and mouse,
// gamepad, touch), like the shortcuts. A gamepad connected meanwhile counts as used. alCambiar: also repaints (how to
// play's key chips)
function prDispositivo(alCambiar) {
  let el = k(`span`, {}),
    conectar = () => Jo().poner(`mando`),
    pintar = () => {
      if (el.dataset.puesto && !el.isConnected) return Jo().oyentes.delete(pintar), void removeEventListener(`gamepadconnected`, conectar);
      let m = Jo().modo;
      el.textContent = m === `tactil` ? w().legal.tactil : m === `mando` ? w().legal.mando : w().legal.tecladoYMouse;
      el.dataset.puesto && alCambiar?.(), el.dataset.puesto = `1`
    };
  return pintar(), Jo().alCambiar(pintar), addEventListener(`gamepadconnected`, conectar), el
}

function iO(e) {
  let t = k(`div`, {
      class: `escenario como-se-juega`
    }),
    n = k(`div`, {
      class: `columnas-como`
    }, ...rO()),
    r = () => {
      n.replaceChildren(...rO()), prFijarAltoControlesComo(n), E(n)
    };
  return t.append(k(`div`, {
    class: `fondo-hub`
  }), Sc({
    miga: [yc, $().titulo],
    derecha: [Cc(e)]
  }), n, k(`div`, {
    class: `pie-como`
  }, prDispositivo(r), D($().ajustes, () => cw(t, r), {
    rol: `fantasma`,
    clase: `abrir-ajustes`,
    tecla: `hub.configurar`
  }))), t.querySelectorAll(`.pie-como a, .pie-como button`).forEach((x, i) => x.dataset.foco = `pie-${i}`), requestAnimationFrame(() => {
    prFijarAltoControlesComo(n), E(n)
  }), t
}

// Full Pokédex (Mew beaten): Kanto, babies, new evolutions, regional forms and megas
// (248). MissingNo. shows up from here too (shadow, last, as a milestone) but does not count for the totals. null: Kanto only.
function prDexCompleta(e) {
  if (!window.__PR_POKEDEX?.completa?.()) return null;
  let M = window.__PR_MISIONES?.especies ?? {},
    s = new Set;
  for (let d = 1; d <= 151; d++) s.add(d);
  for (let d of [...M.bebes ?? [], ...M.evolucionesNuevas ?? [], ...M.convergentes ?? [], ...M.paradoja ?? []]) s.add(d);
  for (let p of Object.values(e?.pokemon ?? {})) p.dex > 1e3 && s.add(p.dex);
  return s
}

function prTotalDex() {
  let M = window.__PR_MISIONES?.especies ?? {};
  return 151 + (M.bebes?.length ?? 0) + (M.evolucionesNuevas?.length ?? 0) + (M.formasRegionales ?? 37) + (M.convergentes?.length ?? 4) + (M.paradoja?.length ?? 2) + 23 + 12
}

// Who each species evolves from (also the forms: Galarian Farfetch'd → Sirfetch'd)
var prPadres = null;

function prPadre(d) {
  if (!prPadres) {
    prPadres = {};
    let E = window.__PR_EVOLUCIONA ?? {};
    for (let de in E)
      for (let ev of E[de]) prPadres[ev.a] ??= {
        de: Number(de),
        ev: ev
      }
  }
  return prPadres[d] ?? null
}

// How to obtain what is not from Kanto: megas; if it evolves from another, from which and how; babies;
// regional forms that do not evolve from anyone. Kanto: the usual (et)
function prOrigenExtra(d, nom) {
  let L = be().lecturas;
  if (d >= 9e3) return L.gigamaxizaDe(nom(d - 9e3));
  if (d >= 7e3) {
    let M = window.__PR_MEGA_COMBATE,
      pid = M?.piedraDe?.(d),
      o = pid != null ? Zt.find(e => e.id === pid) : null,
      base = pid != null ? M.piedra(pid)?.base : null;
    if (o && base) return L.megaevolucionaDe(nom(base), an(o));
    return L.megaevolucion
  }
  if (d <= 151) return null;
  let p = prPadre(d);
  if (p) {
    let o = p.ev,
      de = nom(p.de);
    return o.nivel !== void 0 ? L.evolucionaPorNivel(de, o.nivel) : o.piedra ? L.evolucionaConPiedra(de, L.piedras[o.piedra] ?? o.piedra) : L.evolucionaPorCambio(de)
  }
  if (window.__PR_MISIONES?.especies?.bebes?.includes(d)) return L.saleDeCrianza;
  // Convergent Pokémon: their own species, got by trading the Kanto one they converge with
  let conv = { 948: 72, 949: 73, 960: 50, 961: 51 }[d];
  if (conv) return L.especieConvergente(nom(conv));
  if (d > 1e3 && d < 7e3) return L.formaRegional;
  return null
}

function aO(e, t, n, enEquipo) {
  if (e?.progreso) return {
    enEquipo: enEquipo,
    tenidas: new Set([...Cu(e.coleccion), ...window.__PR_MEGAS?.vistas() ?? []]),
    origen: e => prOrigenExtra(e, t) ?? et(e, t),
    enColeccion: new Set(e.coleccion.map(e => e.dex)),
    subir: n,
    shiny: new Set([...e.coleccion.filter(e => e.shiny).map(e => e.dex), ...(Array.isArray(e.megasShiny) ? e.megasShiny : [])]),
    shinyOculto: new Set(Array.isArray(e.shinyOculto) ? e.shinyOculto : [])
  }
}
var oO = [`normal`, `fire`, `water`, `electric`, `grass`, `ice`, `fighting`, `poison`, `ground`, `flying`, `psychic`, `bug`, `rock`, `ghost`, `dragon`, `fairy`, `steel`, `dark`],
  sO = {
    w: 66,
    h: 52,
    piso: 0,
    escala: 1,
    centrar: !0
  };

// Search text and filters of the Pokédex and the Atlas: they stay while you move between screens (Atlas, team…)
// and are cleared when you go back to the hub (yO)
var prBuscaDex = null;
function prBuscaDe(pantalla) {
  prBuscaDex ??= { pokemon: { texto: ``, filtros: [] }, atlas: { texto: ``, filtros: [] } };
  return prBuscaDex[pantalla]
}

// Jump to the Pokédex or the Atlas with the search ready: its text, its filters and the entry to select (if it is in
// the list; if not, the first one)
function prSaltarA(ir, pantalla, texto, filtros, elegido) {
  let b = prBuscaDe(pantalla);
  b.texto = texto, b.filtros = filtros, b.elegido = elegido ?? null, ir(pantalla)
}
// The Pokémon number searched in the other screen, without the region thousands (#003)
var prNroBusca = d => String(d % 1e3).padStart(3, `0`);

// A text of the Pokédex or the Atlas that takes you somewhere: click, or the main key with the focus on it
function prEnlace(el, fn, foco) {
  if (!fn) return el;
  el.classList.add(`enlace-dex`), el.tabIndex = 0, el.setAttribute(`role`, `button`), foco && (el.dataset.foco = foco), el.addEventListener(`click`, fn), el.addEventListener(`keydown`, ev => {
    PRk().es(ev, `principal`) && (ev.preventDefault(), ev.stopPropagation(), fn())
  });
  return el
}
// The chosen entry in sight when the screen opens (it can be far down the list), and with the focus (the first one
// unless the screen was opened on another), so the gamepad starts in the list
function prVerElegido(lista) {
  requestAnimationFrame(() => {
    let e = lista.querySelector(`.elegido[data-foco]`) ?? lista.querySelector(`[data-foco]`);
    e?.scrollIntoView({
      block: `center`
    }), e && lista.isConnected && !lista.contains(document.activeElement) && e.focus({
      preventScroll: !0
    })
  })
}

// MissingNo. (#1000, shown as #000) always goes last, whatever gets added before it
function prOrdenDex(d) {
  return d === 1e3 ? 1e9 : d % 1e3
}

function cO(e) {
  let PD = e.cuenta ? prDexCompleta(e.manifest) : null,
    t = Object.entries(e.manifest.pokemon).filter(([, t]) => t.dex === 1e3 ? PD !== null : (PD ? PD.has(t.dex) : Lt(t.dex, `kanto`)) || e.cuenta?.tenidas.has(t.dex) === !0).map(([e, t]) => ({
      key: e,
      p: t,
      extra: !Lt(t.dex, `kanto`) || t.dex === 1e3
    })).sort((e, t) => prOrdenDex(e.p.dex) - prOrdenDex(t.p.dex) || e.p.dex - t.p.dex),
    n = new Set(t.flatMap(({
      p: e
    }) => e.tipos)),
    // Filters add up: a Pokémon must match all the chosen ones; ALL clears them
    busca = prBuscaDe(`pokemon`),
    r = new Set(busca.filtros),
    i = busca.texto,
    a = k(`div`, {
      class: `grilla-dex`
    }),
    o = k(`span`, {
      class: `etiqueta`
    }),
    s = k(`div`, {
      class: `detalle-dex`,
      "data-forma": `/24 /24`
    }),
    c = null,
    // What the search and the filters leave in the grid. The number goes without the region thousands, as the grid
    // shows it: 103 finds Exeggutor and its Alola form, 6 Charizard and its Megas
    ve = ({
      key: kk,
      p: pp
    }) => [...r].every(f => f === `especiales` ? Fe(pp.dex) !== void 0 || pp.dex >= 7e3 || pp.dex === 1e3 || /^(?:articuno|zapdos|moltres)-/.test(kk) && !!prReg(kk) : f === `regionales` ? !!prReg(kk) : pp.tipos.includes(f)) && Zp(i, e.nombre(kk), kk, pp.dex % 1e3),
    l = t => {
      if (t !== c) {
        c = t;
        for (let e of a.querySelectorAll(`[data-foco]`)) e.classList.toggle(`elegido`, e.dataset.foco === `dex:${t}`);
        u(), lO(e, t)
      }
    },
    u = () => {
      let n = t.find(e => e.key === c);
      s.replaceChildren(...n ? fO(e, n.key, n.p) : []), n?.p.tipos[0] && (s.dataset.tipo = n.p.tipos[0]), E(s)
    },
    d = () => {
      let n = t.filter(ve);
      o.textContent = e.cuenta ? K().pokedex.tenidas(t.filter(t => t.p.dex !== 1e3 && e.cuenta.tenidas.has(t.p.dex)).length, t.filter(t => t.p.dex !== 1e3).length) : K().pokedex.deTotal(n.length, t.length), a.replaceChildren(...n.map(({
        key: t,
        p: n
      }) => {
        let r = ga.has(t),
          i = e.cuenta !== void 0 && !e.cuenta.tenidas.has(n.dex),
          a = Fe(n.dex) !== void 0 || n.dex === 1e3,
          o = k(`button`, {
            class: `ficha-dex${r?` fuera`:``}${i?` sombra`:``}${a?` hito`:``}${t===c?` elegido`:``}`,
            type: `button`,
            "data-foco": `dex:${t}`,
            "data-tipo": n.tipos[0]
          }, jp(t, `frente`, sO, e.cuenta?.shiny?.has(n.dex) === !0 && e.cuenta?.shinyOculto?.has(n.dex) !== !0), k(`span`, {
            class: `nro`
          }, BS(n.dex)), a ? k(`span`, {
            class: `marca-hito`
          }, K().pokedex.hito) : null, prRegTag(t, `mini`), n.dex >= 7e3 ? k(`span`, {
            class: n.dex >= 9e3 ? `marca-hito marca-gigamax-mini` : `marca-hito marca-mega-mini`
          }, n.dex >= 9e3 ? K().pokedex.gigamax : K().pokedex.mega) : null, k(`span`, {
            class: `nom`
          }, i ? `???` : e.nombre(t)), k(`span`, {
            class: `tipos`
          }, ...n.tipos.map(e => k(`i`, {
            class: `tipo-punto`,
            "data-tipo": e
          }))));
        for (let e of [`click`, `focus`]) o.addEventListener(e, () => l(t));
        return o
      })), n.length === 0 && a.append(k(`div`, {
        class: `nada`
      }, K().pokedex.ninguno))
    };
  uO(a, s);
  // Opens on the one asked by a jump from the Atlas, or on the first one the search leaves
  let vis = t.filter(ve);
  c = (busca.elegido && vis.some(x => x.key === busca.elegido) ? busca.elegido : vis[0]?.key) ?? t[0]?.key ?? null, busca.elegido = null;
  let f = k(`div`, {
      class: `chips-dex`
    }),
    p = () => {
      // Repainting takes away the focus: it goes back to the same filter (gamepad)
      let antes = f.contains(document.activeElement) ? [...f.children].indexOf(document.activeElement) : -1;
      f.replaceChildren(...[null, ...oO, `especiales`, `regionales`].map(e => {
        let n = e === `especiales` || e === `regionales`,
          t = k(`button`, {
            class: `chip-filtro${n?` filtro-${e}`:``}${(e === null ? r.size === 0 : r.has(e))?` sel`:``}`,
            type: `button`,
            "data-tipo": n ? void 0 : e ?? void 0,
            "data-foco": `filtro:${e??`todos`}`
          }, e ? n ? K().pokedex[e] : mr(e) : K().pokedex.todos);
        return t.addEventListener(`click`, () => {
          // At most 4 filters: a fifth one replaces the oldest
          e === null ? r.clear() : r.has(e) ? r.delete(e) : (r.size >= 4 && r.delete(r.values().next().value), r.add(e)), busca.filtros = [...r], p(), d()
        }), t
      })), antes >= 0 && f.children[antes]?.focus({
        preventScroll: !0
      })
    },
    m = k(`input`, {
      type: `search`,
      placeholder: K().pokedex.buscar,
      maxlength: `20`,
      spellcheck: `false`,
      autocomplete: `off`,
      "aria-label": K().pokedex.buscarEtiqueta
    });
  m.value = i, m.addEventListener(`input`, () => {
    i = busca.texto = m.value.slice(0, 20), d()
  }), m.addEventListener(`keydown`, e => {
    PRk().es(e, `volver`) && m.value ? (e.stopPropagation(), m.value = ``, m.dispatchEvent(new Event(`input`))) : PRk().es(e, `abajo`) && (e.preventDefault(), a.querySelector(`[data-foco]`)?.focus())
  });
  let ee = Cc(e.volver),
    ea = e.ir ? prChipDexAtlas(`pokemon`, e.ir) : null,
    // Header resource bar: shiny count, only with a profile
    eb = e.estado?.progreso ? k(`span`, {
      class: `chip-cab recursos`,
      "data-forma": `/ /`,
      role: `group`,
      "aria-label": K().tusRecursos
    }, ...PRbarra([`shiny`], e.estado)) : null;
  e.cuenta && (e.cuenta.repintar = () => {
    u(), d()
  });
  return p(), d(), u(), prVerElegido(a), prVolverDex(k(`div`, {
    class: `escenario pokedex`
  }, k(`div`, {
    class: `fondo-hub`
  }), Sc({
    miga: [yc, K().tarjetas.pokedex],
    derecha: [eb, ea, ee].filter(Boolean)
  }), k(`div`, {
    class: `barra-dex`
  }, k(`label`, {
    class: `campo buscar-dex`,
    "data-forma": `/ /`
  }, m), o, e.cuenta ? prEtiquetaLineas(K().pokedex.enSombra) : k(`span`, {
    class: `etiqueta der`
  }, K().pokedex.soloMirar)), f, k(`div`, {
    class: `desliza-dex`
  }, a), s), m, a, s)
}

function lO(e, t) {
  let n = e.manifest.pokemon[t]?.dex;
  n !== void 0 && (!e.cuenta || e.cuenta.tenidas.has(n)) && h(t)
}

// Back (B / ESC) in the Pokédex and the Atlas, one step at a time: from the card to the chosen one of the list; in
// the list it clears the search text first; otherwise it leaves
function prVolverDex(raiz, campo, lista, ficha) {
  return raiz.addEventListener(`keydown`, e => {
    if (!PRk().es(e, `volver`) || e.defaultPrevented) return;
    let a = document.activeElement,
      el = ficha.contains(a) ? lista.querySelector(`.elegido[data-foco]`) : null;
    if (el) return e.preventDefault(), e.stopPropagation(), el.focus({
      preventScroll: !0
    }), void el.scrollIntoView({
      block: `nearest`
    });
    if (!campo.value || !lista.contains(a)) return;
    e.preventDefault(), e.stopPropagation(), campo.value = ``, campo.dispatchEvent(new Event(`input`));
    // The list is drawn again: the focus goes back to the chosen one
    (document.activeElement === document.body || !document.activeElement?.isConnected) && (lista.querySelector(`.elegido[data-foco]`) ?? lista.querySelector(`[data-foco]`))?.focus({
      preventScroll: !0
    })
  }), raiz
}

// The main key (A / ENTER) on a Pokémon of the list: to its card, on MORE INFO (SEND TO TEAM only with its button)
function uO(e, t) {
  e.addEventListener(`keydown`, e => {
    let n = t.querySelector(`[data-foco="info-dex"]`);
    PRk().es(e, `principal`) && n && e.target instanceof HTMLElement && e.target.dataset.foco && (e.preventDefault(), n.focus({
      preventScroll: !0
    }))
  })
}
var dO = {
  w: 260,
  h: 132,
  pie: 112,
  escala: 3,
  plataforma: 150
};

function fO(e, t, n) {
  if (e.cuenta && !e.cuenta.tenidas.has(n.dex)) return mO(e, e.cuenta.origen(n.dex), t, n);
  let r = ga.has(t),
    // Ditto only learns Transform and Tackle; the Pokédex shows 4 like the others
    i = r ? [] : t === `ditto` ? [`transform`, `tackle`, `charm`, `sweet-kiss`] : t === `missingno` ? [`hyper-beam`, `fire-blast`, `thunder`, `hydro-pump`] : e.reglas.porDefecto(t),
    a = n.tipos[0] ?? `normal`,
    o = e.cuenta?.shiny?.has(n.dex) === !0 && e.cuenta?.shinyOculto?.has(n.dex) !== !0;
  return [k(`div`, {
    class: `cab-dex`
  }, k(`span`, {
    class: `nro`
  }, BS(n.dex)), prTituloDex(e.nombre(t)), prEstrellaShiny(e, n.dex), prRegTag(t)), LS(t, a, e.sprites, dO, `pantalla-dex`, o), k(`div`, {
    class: `fila-dex`
  }, RS(n.tipos), k(`span`, {
    class: `arq-chip`
  }, r ? K().pokedex.fuera : am[n.arquetipo].nombre)), r ? k(`div`, {
    class: `falta`
  }, K().pokedex.fueraDeLaArena) : k(`div`, {
    class: `arq`
  }, am[n.arquetipo].frase), ...prDatosEInfo(e, n, [k(`div`, {
    class: `seccion-dex`
  }, k(`span`, {
    class: `etiqueta`
  }, K().pokedex.statsBase), gm(n.stats, 160)), i.length > 0 ? k(`div`, {
    class: `seccion-dex`
  }, k(`span`, {
    class: `etiqueta`
  }, K().pokedex.movimientosDelSet), zS(i, e.manifest, e.ir ? id => prSaltarA(e.ir, `atlas`, prNroBusca(n.dex), [], `mov:${id}`) : null)) : null, r ? null : prHabDex(e, n)], r, t)].filter(e => e !== null)
}

// The ability under the move set; clicking it opens it in the Atlas (that Pokémon's abilities)
function prHabDex(e, n) {
  let el = window.__PR_PASIVAS_UI?.dex(n.dex) ?? null,
    li = el?.querySelector(`[data-pasiva]`);
  li && e.ir && prEnlace(li, () => prSaltarA(e.ir, `atlas`, prNroBusca(n.dex), [`habilidad`], `hab:${li.dataset.pasiva}`), `dex-hab`);
  return el
}

// MORE INFO: hides the data (stats, moves, ability) and shows the description box in their place. It stays as it
// was when another Pokémon is chosen
var prInfoDex = !1,
  prTextoDex = window.PR_IDIOMA.dicc(`dexEntries`);

function prDatosEInfo(e, n, datos, fuera, clave) {
  datos = datos.filter(e => e !== null);
  let P = K().pokedex,
    seccion = (titulo, cuerpo) => k(`div`, {
      class: `seccion-dex`
    }, k(`span`, {
      class: `etiqueta`
    }, titulo), cuerpo),
    info = k(`div`, {
      class: `info-dex`
    }, seccion(P.descripcion, k(`div`, {
      class: `texto-info-dex`
    }, prTextoDex()[clave] ?? ``)), seccion(P.otrosDatos, prOtrosDatos(e, clave, n)), seccion(P.detallesAdicionales, prDetallesDex(e, clave, n))),
    boton = O(K().pokedex.masInfo, () => ver(!prInfoDex), `chico boton-info-dex`),
    ver = abierta => {
      prInfoDex = abierta, datos.forEach(e => e.hidden = abierta), info.hidden = !abierta, boton.classList.toggle(`prendido`, abierta), boton.setAttribute(`aria-pressed`, String(abierta))
    };
  boton.dataset.foco = `info-dex`, ver(prInfoDex);
  // MORE INFO always; SEND TO TEAM only for one in your collection that can play
  return [...datos, info, k(`div`, {
    class: `acciones-dex`
  }, boton, fuera ? null : pO(e, n.dex))]
}

// GROUP in OTHER DATA: one word, the first that fits in this order (forms, the lists of the missions and the
// legendaries, then the evolution stage from catalog.js evoluciona)
function prGrupoDex(e, clave, n) {
  let M = window.__PR_MISIONES?.especies ?? {},
    L = Object.values(window.__PR_LEGENDARIOS ?? {}),
    d = n.dex,
    especie = d % 1e3;
  if (clave === `missingno`) return `error`;
  if (d >= 9e3) return `gigamax`;
  if (d >= 7e3) return `mega`;
  if (M.paradoja?.includes(d)) return `paradoja`;
  if (L.some(x => !x.paradoja && x.dex === especie)) return `legendario`;
  if (M.convergentes?.includes(d)) return `convergente`;
  // One of several evolutions of the same Pokémon (Eevee, Tyrogue, Gloom...): before regional and final
  let padre = Object.values(e.manifest.pokemon).find(p => qt(p.dex).some(x => x.a === d));
  if (padre && new Set(qt(padre.dex).map(x => x.a)).size > 1) return `ramificacion`;
  // Regional by its name, like the Pokédex filter (names.js regionDe): Mr. Rime too
  if (prReg(clave)) return `regional`;
  if (M.bebes?.includes(d)) return `bebe`;
  let viene = Object.values(e.manifest.pokemon).some(p => qt(p.dex).some(x => x.a === d)),
    va = qt(d).length > 0;
  return viene ? va ? `intermedia` : `final` : va ? `base` : `unica`
}

// Languages that show weight and height in pounds and feet (the official Pokédex of that language does)
var UNIDADES_IMPERIALES = new Set([`en`]);

// OTHER DATA: what no other screen shows (official weight, height and sex from the manifest, and its group), in two
// columns: weight and height, then sex and group
function prOtrosDatos(e, clave, n) {
  let P = K().pokedex,
    lang = document.documentElement.lang || `es`,
    num = v => new Intl.NumberFormat(lang, {
      maximumFractionDigits: 1
    }).format(v),
    imperial = UNIDADES_IMPERIALES.has(lang.slice(0, 2)),
    pulgadas = Math.round(n.alturaM / .0254),
    peso = imperial ? `${num(n.pesoKg / .45359237)} lbs.` : `${num(n.pesoKg)} kg`,
    altura = imperial ? `${Math.floor(pulgadas / 12)}′${String(pulgadas % 12).padStart(2, `0`)}″` : `${num(n.alturaM)} m`,
    fila = (t, v) => [k(`span`, {
      class: `lbl`
    }, t), k(`span`, {
      class: `v`
    }, v)];
  return k(`div`, {
    class: `otros-datos-dex`
  }, ...fila(P.peso, peso), ...fila(P.sexo, P.sexos[n.gender] ?? P.sexos.none), ...fila(P.altura, altura), ...fila(P.grupo, P.grupos[prGrupoDex(e, clave, n)]))
}

// Forms of one species, counting itself, from which it can take many shapes (the manifest numbers the forms of a
// species as its dex plus thousands: 7006 Mega Charizard X, 9006 Gigamax Charizard; a convergent Pokémon counts as a
// regional form of the one its manifest convergeDe names)
var FORMAS_MUCHAS = 3,
  // Items made for it (exclusive items, Mega Stones, Z crystals of its own; a Gigamax form counts as one): one, the
  // merchants love it; from OBJETOS_PROPIOS on, it likes items instead
  OBJETOS_PROPIOS = 2,
  // Members of its evolution family (the first stage and all its evolutions, catalog.js evoluciona) from which it can
  // take many forms
  FAMILIA_MUCHOS = 4,
  // The list shows only the most important ones: one more would cover the buttons
  DETALLES_MAX = 5,
  // Base stats of a pseudo-legendary (Dragonite)
  PSEUDO_TOTAL = 600;

// ADDITIONAL DETAILS: asked from the fight rules themselves (weather.js __PR_CLIMA, curves.js __PR_EXTREMOS) with a
// stand-in actor, so a new Pokémon added to those lists gets its line on its own
function prDetallesDex(e, clave, n) {
  let C = window.__PR_CLIMA,
    X = window.__PR_EXTREMOS,
    // The keys of the texts: the list keeps keys and the texts are made at the end, with the sex of the species
    D = Object.fromEntries(Object.keys(K().pokedex.detalles).map(c => [c, c])),
    especie = n.dex % 1e3,
    // The passives it can have (passive-data.js). A Mega uses its own Mega passive (passive-data.js megas,
    // battle-passives.js alMega); a Gigamax keeps the passives of its species
    PD = window.__PR_PASIVAS_DATOS,
    mega = n.dex >= 7e3 && n.dex < 9e3,
    suyas = mega ? [PD?.megas?.[String(n.dex)]].filter(Boolean) : Object.values(PD?.especies[String(n.dex >= 9e3 ? especie : n.dex)] ?? {}),
    // pasiva null: the stand-in has none (without it the fight would draw one at random)
    // MissingNo.: the form shown now (prMissingVisto), so what it does goes with its picture and type
    quieto = {
      key: clave,
      __spriteMissing: prMissingVisto(clave),
      data: n,
      tipos: n.tipos,
      pasiva: null,
      isAlive: !0,
      isWalking: !1
    },
    andando = {
      ...quieto,
      isWalking: !0
    },
    vuela = n.tipos.includes(`flying`),
    l = [];
  // First, what only one Pokémon has: types that change with its team slot (MissingNo.: prTiposEditor)
  new Set([0, 1, 2].map(p => prTiposEditor(clave, n.tipos, p).join())).size > 1 && l.push(D.muchosColores);
  if (C && X) {
    let bajo = C.bajoTierra(quieto),
      flotaQuieto = C.flota(quieto),
      flotaAndando = C.flota(andando),
      salto = X.salto(quieto),
      cruza = C.cruzaBordes(quieto),
      vuelta = X.retirada(quieto),
      // A Gigamax form only exists Dynamaxed, and Dynamax does not jump (curves.js, __PR_DINAMAX.bloqueaEsquiva)
      dinamax = /-gmax$/.test(clave),
      cansa = window.__PR_NATURALEZAS?.cansancioSalto?.(n.stats.ps),
      esquiva = window.__PR_NATURALEZAS?.esquivaDex?.(n.stats.velocidad);
    dinamax && l.push(D.gigante);
    bajo || dinamax || C.sinSalto(quieto) ? l.push(D.noSalta) : (salto && !(salto === `mucho` && cansa === `nada`) && l.push(salto === `poco` ? D.saltaPoco : D.saltaMucho), cansa && !(cansa === `mucho` && salto === `poco`) && l.push(cansa === `mucho` ? D.cansaSalto : D.noSeCansa));
    // Flying or Ghost that walks; one that floats although it does not fly; one that only floats standing still
    (vuela || n.tipos.includes(`ghost`)) && !bajo && !flotaQuieto && !flotaAndando && l.push(D.pisa);
    !vuela && flotaQuieto && flotaAndando && l.push(D.noPisa);
    flotaQuieto && !flotaAndando && l.push(D.flotaQuieto);
    C.atraviesaMuros(quieto) && l.push(D.atraviesa);
    cruza && l.push(cruza === `excavar` ? D.cruzaCavando : D.cruzaTeletransporte);
    // Dynamax does not dodge either
    // A passive that brings its dodge back sooner (passive-data.js esquiva) can dodge anything too, unless it is very slow
    C.sinEsquiva(quieto) ? l.push(D.noEsquiva) : !dinamax && (esquiva === `lenta` ? l.push(D.esquivaLenta) : (esquiva === `rapida` || suyas.some(p => PD?.pasivas[p]?.esquiva)) && l.push(D.esquivaRapida));
    // Sandstorm wind (weather.js sinEmpujeArena): types and the shape, or any passive it can have. A Gigamax does not
    // say it: «so huge it can barely move» already does
    !dinamax && [null, ...suyas].some(p => C.sinEmpujeArena({ ...quieto, pasiva: p })) && l.push(D.sinViento);
    // A Gigamax cannot be switched out at all (dynamax.js bloqueaCambio)
    // Run Away (passive-data.js hogar) can always switch: its Poké Ball is its second home too
    dinamax ? l.push(D.noCabe) : suyas.some(p => PD?.pasivas[p]?.hogar) ? l.push(D.vuelveRapido) : vuelta && l.push(vuelta === `rapida` ? D.vuelveRapido : D.vuelveLento);
  }
  let familia = p => p.convergeDe ?? p.dex % 1e3,
    formas = Object.values(e.manifest.pokemon).filter(p => familia(p) === familia(n)).length,
    // Only the items that name this very form: those of the species are not for its Megas or Gigamax, except that a Mega
    // Stone counts for the species and for its Mega. A Gigamax form of its own (9000 + dex) counts as one more, like its
    // Mega Stone, and so does each item that evolves something into it
    // (stones, Metal Coat...: catalog.js evoluciona, piedra; it counts for the evolution, not for who uses it)
    propios = Zt.filter(o => {
      let f = o.efecto ?? {};
      return [...(f.especies ?? []), f.k === `mega` ? f.base : null, f.k === `zExclusivo` ? f.dex : null].includes(n.dex) || f.k === `mega` && f.mega === clave
    }).length + (n.dex < 1e3 && Object.values(e.manifest.pokemon).some(p => p.dex === 9e3 + n.dex) ? 1 : 0) +
      new Set(Object.values(e.manifest.pokemon).flatMap(p => qt(p.dex)).filter(x => x.a === n.dex && x.piedra).map(x => x.piedra)).size,
    // Its whole evolution family (from the first stage, its Megas and Gigamax by their species)
    raiz = d => {
      let p = Object.values(e.manifest.pokemon).find(q => qt(q.dex).some(x => x.a === d));
      return p ? raiz(p.dex) : d
    },
    hay = new Set(Object.values(e.manifest.pokemon).map(p => p.dex)),
    miembros = d => (hay.has(d) ? 1 : 0) + qt(d).reduce((s, x) => s + miembros(x.a), 0);
  // The base form and its regional and convergent forms say it, not its Megas or Gigamax. With fewer forms, the base
  // form of a family with a regional or convergent member has relatives in other regions (not the regional one)
  // Regional or convergent by its name, like the Pokédex filter (names.js regionDe)
  let parientes = Object.keys(e.manifest.pokemon).filter(k => k !== clave && e.manifest.pokemon[k].dex < 7e3 && familia(e.manifest.pokemon[k]) === familia(n));
  // The only one in the game with its types (MissingNo., whose types change, does not count); it takes the place of
  // «favored by nature»
  let mios = [...n.tipos].sort().join(),
    unico = clave !== `missingno` && !Object.entries(e.manifest.pokemon).some(([k, p]) => k !== clave && k !== `missingno` && [...p.tipos].sort().join() === mios);
  unico && l.push(D.unico);
  // A Mega of a species with two (X and Y) chose one of the two paths; it takes the place of «favored by nature»
  let mega2 = n.dex >= 7e3 && n.dex < 9e3 && Object.values(e.manifest.pokemon).some(p => p !== n && p.dex >= 7e3 && p.dex < 9e3 && p.dex % 1e3 === especie);
  mega2 && l.push(D.caminos);
  // A convergent one (manifest convergeDe) always says it has relatives in other regions, never «favored by nature»
  !mega2 && n.dex < 7e3 && (n.convergeDe != null ? l.push(D.otrasRegiones) : formas >= FORMAS_MUCHAS ? !unico && l.push(D.muchasFormas) : !prReg(clave) && parientes.some(k => prReg(k)) && l.push(D.otrasRegiones));
  // Every member of a big evolution family (Eevee, Tyrogue, Oddish, Poliwag)
  miembros(raiz(n.dex >= 7e3 ? especie : n.dex)) >= FAMILIA_MUCHOS && l.push(D.familiaNumerosa);
  // «Chose one of two paths» already says it needs its own Mega Stone
  propios === 1 && !mega2 && l.push(D.comerciantes);
  // It can be left in the LABORATORY daycare (local-server.js __PR_LAB.criable); only the Kanto forms say it, not the
  // regional ones (names.js regionDe), Megas or Gigamax
  n.dex < 1e3 && !prReg(clave) && window.__PR_LAB?.criable?.(n.dex) && l.push(D.crianza);
  // The babies and the paradox Pokémon of the missions (local-server.js __PR_MISIONES.especies)
  let M = window.__PR_MISIONES?.especies ?? {};
  M.bebes?.includes(n.dex) && l.push(D.huevo);
  M.paradoja?.includes(n.dex) && l.push(D.paradoja);
  // Marked in the manifest: the fossils and the three classic starters with their evolutions
  n.fossil && l.push(D.fosil);
  n.starter && l.push(D.inicial);
  // Pseudo-legendary: its species' base stats add up to PSEUDO_TOTAL and it is not a legendary (its Megas and
  // Gigamax too, by their species)
  let base = Object.values(e.manifest.pokemon).find(p => p.dex === especie),
    leyenda = Object.values(window.__PR_LEGENDARIOS ?? {}).some(x => x.dex === especie);
  base && !leyenda && Object.values(base.stats).reduce((s, v) => s + v, 0) === PSEUDO_TOTAL && l.push(D.pseudo);
  // Sex (battle-passives.js chanceEnamorar): none never; a single sex always against the other one
  n.gender === `none` ? l.push(D.nuncaSeEnamora) : (n.gender === `male` || n.gender === `female`) && l.push(D.seEnamora);
  propios >= OBJETOS_PROPIOS && l.push(D.objetos);
  // Another form of its species (not a Mega or Gigamax) sets a different weather on entering (passive-data.js clima)
  let climas = d => new Set(Object.values(PD?.especies[String(d)] ?? {}).map(p => PD.pasivas[p]?.clima).filter(Boolean)),
    suClima = climas(n.dex);
  n.dex < 7e3 && suClima.size && Object.values(e.manifest.pokemon).some(p => p.dex < 7e3 && p.dex !== n.dex && p.dex % 1e3 === especie && [...climas(p.dex)].some(c => !suClima.has(c))) && l.push(D.climaRegion);
  // Last, what depends on its passives: the ones marked in passive-data.js (bayas, roba, apuros, refleja, entorno,
  // absorbe, vista, intimida, cara, insomnio, encanto)
  let marca = m => suyas.some(p => PD.pasivas[p]?.[m]);
  marca(`bayas`) && l.push(D.bayas);
  marca(`roba`) && l.push(D.roba);
  marca(`apuros`) && l.push(D.apuros);
  marca(`refleja`) && l.push(D.refleja);
  marca(`entorno`) && l.push(D.entorno);
  marca(`absorbe`) && l.push(D.absorbe);
  marca(`vista`) && l.push(D.vista);
  marca(`intimida`) && l.push(D.intimida);
  marca(`cara`) && l.push(D.cara);
  marca(`insomnio`) && l.push(D.insomnio);
  marca(`encanto`) && l.push(D.encanto);
  marca(`suerte`) && l.push(D.suerte);
  marca(`alejado`) && l.push(D.alejado);
  marca(`arrepentir`) && l.push(D.arrepentir);
  marca(`golpes`) && l.push(D.golpes);
  marca(`ineludible`) && l.push(D.ineludible);
  marca(`resiste`) && l.push(D.resiste);
  marca(`aclimata`) && l.push(D.aclimata);
  marca(`fantasmas`) && l.push(D.fantasmas);
  for (let c of [`enojo`, `agallas`, `piel`, `sinEstados`, `punteria`, `atrapa`]) marca(c) && l.push(D[c]);
  // By importance: what only one has, the only one with its types, family and region, the special rules of the fight,
  // the shop, its stats (weight, HP, Speed, height, sex) and last its passives
  let orden = [`muchosColores`, `unico`,
    `caminos`, `muchasFormas`, `otrasRegiones`, `familiaNumerosa`, `crianza`, `huevo`, `fosil`, `inicial`, `pseudo`, `paradoja`,
    `gigante`, `noSalta`, `pisa`, `noPisa`, `flotaQuieto`, `atraviesa`, `cruzaCavando`, `cruzaTeletransporte`, `noEsquiva`, `sinViento`, `noCabe`,
    `comerciantes`, `objetos`,
    `saltaPoco`, `saltaMucho`, `cansaSalto`, `noSeCansa`, `esquivaRapida`, `esquivaLenta`, `vuelveRapido`, `vuelveLento`, `nuncaSeEnamora`, `seEnamora`, `climaRegion`,
    `bayas`, `roba`, `apuros`, `refleja`, `entorno`, `arrepentir`, `absorbe`, `vista`, `intimida`, `cara`, `insomnio`, `encanto`, `suerte`, `alejado`, `golpes`, `ineludible`, `resiste`, `aclimata`, `fantasmas`, `enojo`, `agallas`, `piel`, `sinEstados`, `punteria`, `atrapa`].map(c => D[c]);
  l.sort((a, b) => orden.indexOf(a) - orden.indexOf(b)), l.splice(DETALLES_MAX);
  // A species that is only female says «ella» ({0#él|f:ella}: the word «Hembra» is feminine in the section genders)
  let I = window.PR_IDIOMA,
    sexo = n.gender === `female` ? { ref: `hub.pokedex.sexos.female` } : null;
  return k(`ul`, {
    class: `detalles-dex`
  }, ...(l.length ? l : [D.nada]).map(c => k(`li`, {}, I.rellenar(I.t(`hub.pokedex.detalles.${c}`), [sexo]))))
}

// The shiny star next to the name: clicking it turns the shiny off (only its edge is left) or on again
function prEstrellaShiny(e, dex) {
  let n = e.cuenta;
  if (!n?.shiny?.has(dex)) return null;
  let oculto = n.shinyOculto?.has(dex) === !0,
    texto = oculto ? K().pokedex.habilitarShiny : K().pokedex.deshabilitarShiny,
    estrella = oculto ? A(`shinyContorno`, 2) : Ap(2);
  estrella.classList.add(`brillo-shiny`);
  let b = k(`button`, {
    class: `estrella-shiny`,
    type: `button`,
    "aria-label": texto,
    "aria-pressed": String(!oculto),
    "data-foco": `shiny-dex`
  }, estrella);
  return b.addEventListener(`click`, () => {
    let ahora = window.__PR_SHINY?.alternar(dex);
    if (ahora == null) return;
    ahora ? n.shinyOculto.add(dex) : n.shinyOculto.delete(dex);
    let conFoco = document.activeElement === b;
    n.repintar?.();
    // The repaint takes away the focus: back to the new star (gamepad)
    conFoco && document.querySelector(`.estrella-shiny`)?.focus({
      preventScroll: !0
    })
  }), b
}

function pO(e, t) {
  let n = e.cuenta;
  if (!n?.subir || !n.enColeccion?.has(t)) return null;
  let b = O(K().pokedex.enviarAlEquipo, () => n.subir?.(t), `chico subir-dex`);
  // Already in the active team: nothing to send
  return b.dataset.foco = `subir-dex`, b.disabled = n.enEquipo?.(t) === !0, b
}

// Pokédex / Atlas title: a name that does not fit gets a smaller letter instead of being cut. Only the name inside
// shrinks: the title keeps its size and its line, so the base of the letters does not move
function prTituloDex(e) {
  let n = k(`span`, {
      class: `nombre-titulo`
    }, e),
    t = k(`h3`, {}, n),
    // It is measured as soon as it is on screen and laid out, before it is drawn
    o = new ResizeObserver(() => {
      if (!t.isConnected || !t.clientWidth) return;
      o.disconnect(), prAjustarTitulo(t, n)
    });
  return o.observe(t), t
}

function prAjustarTitulo(t, n) {
  // Room it has in its row: the title takes the width of its text, so it is stretched for a moment to measure
  t.style.flexGrow = `1`;
  let lugar = t.clientWidth - 1,
    // The game is scaled to the window: the measured width is on screen, the room is not
    escala = t.getBoundingClientRect().width / t.offsetWidth || 1;
  t.style.flexGrow = ``;
  // Real width of the name (with decimals), leaving 1 px: names that fit by a hair in one browser are cut in another
  let ancho = () => n.getBoundingClientRect().width / escala,
    f = parseFloat(getComputedStyle(t).fontSize);
  for (let i = 0; i < 4 && lugar > 0 && ancho() > lugar; i++) f = Math.floor(f * lugar / ancho() * 2) / 2 - (i ? .5 : 0), n.style.fontSize = `${f}px`
}

function mO(e, t, n, r) {
  return [k(`div`, {
    class: `cab-dex`
  }, k(`span`, {
    class: `nro`
  }, BS(r.dex)), k(`h3`, {}, `???`)), k(`div`, {
    class: `sombra-dex`
  }, LS(n, `normal`, e.sprites, dO, `pantalla-dex`)), k(`div`, {
    class: `seccion-dex`
  }, k(`span`, {
    class: `etiqueta`
  }, K().pokedex.deDondeSale), k(`div`, {
    class: `origen-dex`
  }, t))]
}

// Tab-switch hint: the previous / next tab keys with the keyboard, L / R with the gamepad (its shoulders send those keys)
function prHombroKbd(chip) {
  let kb = chip.querySelector(`.kbd`),
    tx = kb?.dataset.tecla;
  if (!kb || tx !== `pestanaAnterior` && tx !== `pestanaSiguiente`) return chip;
  kb.dataset.accionMando = `hombro`, kb.replaceChildren(k(`span`, {
    class: `rotulo-tecla`
  }, PRk().rotulo(tx)), k(`span`, {
    class: `rotulo-mando`,
    "aria-hidden": `true`,
    "data-mando": tx === `pestanaAnterior` ? `L` : `R`
  }));
  return chip
}

// The game's tab bar (the SHOP's is the model): buttons, the chosen one lit; the previous / next tab key (gamepad
// L / R) on the first tab, to the left of its text, and on the last one, to the right; at the right end the "?" of
// the chosen tab (its ayuda; none, no "?"). Also for the screens in server/ (window.__PR_PESTANAS). lista:
// [{ id, texto, ayuda }]; elegir(id) on clicking; o.caja: an existing box to fill. Q / E stay with each screen:
// vecina(id, step) gives the tab beside it, going round. marcar(id) lights another one without repainting
function PRpestanas(lista, actual, elegir, o = {}) {
  let n = lista.length,
    caja = o.caja ?? k(`div`, {}),
    ayuda = null,
    botones = lista.map((p, i) => {
      let tecla = n > 1 && i === 0 ? `pestanaAnterior` : n > 1 && i === n - 1 ? `pestanaSiguiente` : void 0,
        b = D(p.texto, () => elegir(p.id), {
          chico: !0,
          clase: `pest-juego${tecla === `pestanaAnterior` ? ` tecla-izq` : ``}`,
          ...tecla ? {
            tecla: tecla
          } : {}
        });
      b.setAttribute(`role`, `tab`), b.dataset.foco = `pest:${p.id}`, prHombroKbd(b);
      let kb = tecla === `pestanaAnterior` && b.querySelector(`.kbd`);
      return kb && b.prepend(kb), b
    }),
    marcar = id => {
      botones.forEach((b, i) => {
        let s = lista[i].id === id;
        b.classList.toggle(`activa`, s), b.setAttribute(`aria-selected`, String(s))
      }), ayuda?.remove(), ayuda = null;
      let t = lista.find(p => p.id === id)?.ayuda;
      t && (ayuda = tv(t, {
        lado: `abajo`,
        alinear: `der`
      }), ayuda.querySelector(`.signo-ayuda`)?.setAttribute(`data-foco`, `ayuda-seccion`), caja.append(ayuda))
    };
  return caja.classList.add(`pestanas-juego`), o.clase && caja.classList.add(...o.clase.split(` `)), caja.setAttribute(`role`, `tablist`), caja.dataset.hombros = `1`, o.nombre && caja.setAttribute(`aria-label`, o.nombre), caja.replaceChildren(...botones), marcar(actual), {
    el: caja,
    botones: botones,
    marcar: marcar,
    vecina: (id, d) => {
      let i = lista.findIndex(p => p.id === id);
      return lista[(((i < 0 ? 0 : i) + d) % n + n) % n].id
    }
  }
}
window.__PR_PESTANAS = PRpestanas;

function prChipDexAtlas(modo, ir) {
  let t = K(),
    n = k(`button`, {
      class: `chip-cab`,
      type: `button`,
      "data-forma": `/ /`,
      "data-atlas-switch": `1`,
      "data-hombros": `1`
    }, T(modo === `pokemon` ? `pestanaSiguiente` : `pestanaAnterior`), modo === `pokemon` ? t.tarjetas.atlas : t.tarjetas.pokedex);
  return n.addEventListener(`click`, () => ir(modo === `pokemon` ? `atlas` : `pokemon`)), prHombroKbd(n)
}

function prAtlasStats(manifest, id) {
  let n = gi(id),
    r = lh[id]?.danoFijo === `nivel` || Sh.has(id) || prPoderVariable.has(id) ? 0 : prPoderMinimo.get(id) ?? manifest.movimientos[id]?.poder ?? 0;
  return {
    poder: r,
    aviso: n?.aviso ?? 0,
    espera: (n?.cooldown ?? 0) * $t().cooldown,
    cargas: n?.cargas ?? 1
  }
}

// Atlas: a regional form (or a species of another region, like the Pokédex tags) shows its region in
// parentheses, e.g. "Mr. Mime (Galar)", "Mr. Rime (Galar)"
function prAtlasNombre(nombre, key) {
  let reg = prReg(key);
  if (!reg) return nombre;
  let a = K().atlas,
    m = key.match(/-(combat|blaze|aqua)$/);
  return a.formaRegional(nombre, m ? `${a.regiones[reg]} ${a.formasTauros[m[1]]}` : a.regiones[reg])
}

// Atlas: "learned by" only lists species already seen (in your Pokédex). With none, a placeholder row.
// Without an account (preview mode) everything is listed, like the Pokédex.
function prAtlasAprenden(lista, tenidas) {
  if (!tenidas) return lista;
  let vistos = lista.filter(r => tenidas.has(r.dex));
  return vistos.length ? vistos : [{
    oculto: !0,
    nivel: null
  }]
}

function prAtlasTenidas(estado) {
  return estado?.progreso ? new Set([...Cu(estado.coleccion), ...window.__PR_MEGAS?.vistas() ?? []]) : void 0
}

function prAtlasIndice(e) {
  let t = new Map,
    n = new Map,
    r = window.__PR_PASIVAS,
    i = window.__PR_PASIVAS_DATOS,
    a = new Map;
  for (let [n, r] of Object.entries(e.manifest.pokemon)) a.set(r.dex, n);
  for (let [i, a] of Object.entries(e.manifest.pokemon)) {
    // Megas are not in the atlas' "learned by" (neither moves nor species abilities).
    // MissingNo. only shows up in its ability (Error), not in the moves.
    let missing = i === `missingno`;
    if (!missing && (a.dex === 1e3 || ga.has(i) || i.includes(`-mega`) || i.includes(`-gmax`) || !e.reglas.esEspecie(i))) continue;
    for (let n of missing ? [] : e.reglas.legalesDe(i)) {
      let r = bt(a.dex, n);
      if (r === 1 / 0) continue;
      let o = t.get(n);
      o || (o = [], t.set(n, o)), o.push({
        key: i,
        dex: a.dex,
        nivel: typeof r == `number` && Number.isFinite(r) ? r : null
      })
    }
    if (r?.deEspecie) {
      for (let t of r.deEspecie(a.dex)) {
        let r = n.get(t);
        r || (r = [], n.set(t, r)), r.some(e => e.dex === a.dex && e.key === i) || r.push({
          key: i,
          dex: a.dex,
          nivel: null
        })
      }
    }
  }
  // Catálogo completo de pasivas (aunque nadie del roster la lleve).
  if (i?.pasivas) for (let e of Object.keys(i.pasivas)) n.has(e) || n.set(e, []);
  // Pasivas solo-mega (Aerilate, Mega Lanzador…): sí figuran en habilidades, no en movimientos.
  if (i?.megas) for (let [t, r] of Object.entries(i.megas)) {
    let i = +t,
      o = a.get(i);
    if (!o || !o.includes(`-mega`)) continue;
    let s = n.get(r);
    s || (s = [], n.set(r, s)), s.some(e => e.dex === i && e.key === o) || s.push({
      key: o,
      dex: i,
      nivel: null
    })
  }
  // Por número de Pokédex sin la unidad de 1000 (las formas regionales quedan junto a su especie)
  for (let e of t.values()) e.sort((e, t) => e.dex % 1e3 - t.dex % 1e3 || e.dex - t.dex || e.key.localeCompare(t.key) || (e.nivel ?? 999) - (t.nivel ?? 999));
  for (let e of n.values()) e.sort((e, t) => e.dex % 1e3 - t.dex % 1e3 || e.dex - t.dex || e.key.localeCompare(t.key));
  return {
    movs: t,
    habs: n
  }
}

function prAtlasItems(e, t) {
  let n = [],
    r = {
      ctx: {
        manifest: e.manifest,
        catalogo: e.catalogo
      }
    };
  for (let [i, a] of t.movs) {
    if (!Gt[i] || !e.manifest.movimientos[i]) continue;
    let t = Nh(e.catalogo, i),
      o = prAtlasStats(e.manifest, i),
      s = e.manifest.movimientos[i];
    n.push({
      kind: `mov`,
      id: i,
      nombre: nn(i),
      tipo: s.tipo ?? `normal`,
      clase: s.clase ?? ``,
      que: t.que,
      cuando: t.cuando,
      poder: o.poder,
      aviso: o.aviso,
      espera: o.espera,
      cargas: o.cargas,
      aprenden: a
    })
  }
  let i = window.__PR_PASIVAS;
  for (let [a, o] of t.habs) {
    if (!i) break;
    let t = i.texto?.(a) || {
        que: ``,
        cuando: ``
      },
      s = i.nombre?.(a) ?? a;
    n.push({
      kind: `hab`,
      id: a,
      nombre: s,
      tipo: `habilidad`,
      clase: ``,
      que: t.que || ``,
      cuando: t.cuando || ``,
      poder: -1,
      aviso: 0,
      espera: 0,
      cargas: 0,
      aprenden: o
    })
  }
  // Gigamax: one card per G-Max effect (gigamax.js), informative, like the abilities
  let G = window.__PR_GIGAMAX;
  if (G?.fichas) {
    let porDex = new Map(Object.entries(e.manifest.pokemon).map(([k, p]) => [p.dex, k]));
    for (let f of G.fichas()) {
      let key = porDex.get(f.dex);
      key && n.push({
        kind: `gmax`,
        id: key,
        nombre: f.nombre,
        tipo: f.tipo,
        clase: ``,
        que: f.que,
        cuando: f.cuando,
        poder: -2,
        aviso: 0,
        espera: 0,
        cargas: 0,
        aprenden: [{
          key,
          dex: f.dex,
          nivel: null
        }]
      })
    }
  }
  // Dynamax: one card per Max move (dynamax.js), informative. Nobody "learns" them: no list of learners
  let D = window.__PR_DINAMAX;
  if (D?.fichas)
    for (let f of D.fichas()) n.push({
      kind: `dmax`,
      id: f.id,
      nombre: f.nombre,
      tipo: f.tipo,
      clase: ``,
      que: f.que,
      cuando: f.cuando,
      poder: -3,
      aviso: 0,
      espera: 0,
      cargas: 0,
      aprenden: []
    });
  // Z-Moves: one card per Z crystal (z-moves.js). Type ones are informative; exclusives list the species.
  let Z = window.__PR_Z;
  if (Z?.fichas)
    for (let f of Z.fichas()) n.push({
      kind: `z`,
      id: f.id,
      nombre: f.nombre,
      tipo: f.tipo,
      clase: ``,
      que: f.que,
      cuando: f.cuando,
      poder: -4,
      aviso: 0,
      espera: 0,
      cargas: 0,
      estado: f.estado || [],
      tablaZ: f.tablaZ || [],
      aprenden: f.aprenden || []
    });
  return n.sort((e, t) => t.poder - e.poder || t.espera - e.espera || t.aviso - e.aviso || e.nombre.localeCompare(t.nombre, window.PR_IDIOMA.codigo())), n
}

// Long lists of the Atlas panel (LEARNED BY, Z moves): with the gamepad they get the focus and the
// d-pad scrolls them; at the edge the arrow goes on and moves the focus
function prListasMando(panel) {
  panel.querySelectorAll(`.aprenden-atlas`).forEach((l, i) => {
    // (a list whose rows are stops already scrolls by itself, following the focus)
    if (l.scrollHeight <= l.clientHeight + 2 || l.querySelector(`[data-foco]`)) return;
    l.tabIndex = 0, l.dataset.foco = `atlas-lista-${i}`, l.addEventListener(`keydown`, e => {
      let paso = PRk().es(e, `abajo`) ? 60 : PRk().es(e, `arriba`) ? -60 : 0;
      if (!paso) return;
      let max = l.scrollHeight - l.clientHeight;
      if (paso > 0 ? l.scrollTop >= max - 1 : l.scrollTop <= 0) return;
      l.scrollTop += paso, e.preventDefault(), e.stopPropagation()
    })
  })
}

function prAtlasFila(e, t, n) {
  let r = e.kind !== `mov`,
    g = e.kind === `gmax` || e.kind === `dmax` || e.kind === `z`,
    tag = e.kind === `gmax` ? K().atlas.gigamaxTag : e.kind === `dmax` ? K().atlas.dinamaxTag : e.kind === `z` ? K().atlas.zTag : K().atlas.habilidadTag,
    i = r ? null : Uh({
      ctx: {
        manifest: t.manifest
      }
    }, e.id),
    a = k(`button`, {
      class: `cand atlas-fila${e.kind === `hab` ? ` atlas-hab` : ``}${n ? ` elegido` : ``}`,
      type: `button`,
      "data-foco": `atlas:${e.kind}:${e.id}`,
      "data-tipo": r && !g ? void 0 : e.tipo,
      "data-forma": `/16 /16`
    }, k(`span`, {
      class: `txt`
    }, r ? k(`span`, {
      class: `nom`
    }, k(`b`, {}, e.nombre), k(`span`, {
      class: `clase-mov`,
      "data-clase": `estado`
    }, tag)) : Jh(e.nombre, e.clase), k(`small`, {}, g ? `${mr(e.tipo)} · ${Fh(e.que, e.cuando)}` : r ? Fh(e.que, e.cuando) || tag : `${mr(e.tipo)} · ${Fh(e.que,e.cuando)}`)), r ? null : k(`span`, {
      class: `nums`
    }, Yh(i.poder > 0 ? String(i.poder) : `—`, U().poder), Yh(Ih(i.aviso), U().aviso), Yh(Ih(i.espera, 1), U().espera)));
  return a
}

function prEtiquetaLineas(e) {
  let t = Array.isArray(e) ? e : [e];
  return k(`span`, {
    class: `etiqueta der`
  }, ...t.flatMap((e, t) => t ? [k(`br`), e] : [e]))
}

function prAtlasDetalle(e, t) {
  let n = K().atlas,
    r = U();
  if (!e) return [k(`p`, {
    class: `gris`
  }, n.ninguno)];
  let i = e.kind !== `mov`,
    a = i ? null : Uh({
      ctx: {
        manifest: t.manifest
      }
    }, e.id),
    esp = e.kind === `gmax` || e.kind === `dmax` || e.kind === `z`,
    o = i && !esp ? null : esp ? [{
      l: n.tipo,
      v: mr(e.tipo)
    }] : [{
      l: n.tipo,
      v: mr(e.tipo)
    }, {
      l: r.poder,
      v: a.poder > 0 ? String(a.poder) : `—`
    }, {
      l: r.aviso,
      v: Ih(a.aviso)
    }, {
      l: r.espera,
      v: Ih(a.espera, 1)
    }, {
      l: r.cargas,
      v: String(a.cargas)
    }],
    tagEsp = e.kind === `gmax` ? n.gigamaxTag : e.kind === `dmax` ? n.dinamaxTag : e.kind === `z` ? n.zTag : n.habilidadTag,
    sinAprenden = e.kind === `dmax` || (e.kind === `z` && !(e.aprenden && e.aprenden.length)),
    conEstado = e.kind === `z` && e.estado && e.estado.length > 0,
    s = [k(`div`, {
      class: `cab-dex`
    }, k(`span`, {
      class: `nro`
    }, i ? tagEsp : e.clase && um[e.clase] ? um[e.clase] : ``), prTituloDex(e.nombre)), o ? k(`div`, {
      class: `atlas-stats`
    }, ...o.map(e => k(`div`, {
      class: `atlas-stat`
    }, k(`span`, {
      class: `etiqueta`
    }, e.l), k(`span`, {
      class: `num`
    }, e.v)))) : null, ...e.que ? String(e.que).split(`\n`).map(par => k(`p`, {
      class: `cmp-txt`
    }, par)) : [], e.cuando ? k(`p`, {
      class: `cmp-txt gris`
    }, r.cuando ? r.cuando(e.cuando) : e.cuando) : null, e.kind === `z` && e.tablaZ?.length ? k(`div`, {
      class: `seccion-dex seccion-z-estado`
    }, k(`span`, {
      class: `etiqueta`
    }, n.poderZ), k(`div`, {
      class: `aprenden-atlas`
    }, ...e.tablaZ.map(fila => k(`div`, {
      class: `aprende-fila`
    }, k(`span`, {
      class: `nom`
    }, fila.ataque), k(`span`, {
      class: `ef`
    }, fila.efecto))))) : null, conEstado ? k(`div`, {
      class: `seccion-dex seccion-z-estado` + (sinAprenden ? ` sola` : ``)
    }, k(`span`, {
      class: `etiqueta`
    }, n.estadoZ), k(`div`, {
      class: `aprenden-atlas`
    }, ...e.estado.map(fila => prEnlace(k(`div`, {
      class: `aprende-fila`
    }, k(`span`, {
      class: `nom`
    }, fila.ataque), k(`span`, {
      class: `ef`
    }, fila.efecto)), fila.id && t.irAMov ? () => t.irAMov(t.manifest.movimientos[fila.id]?.tipo ?? e.tipo, fila.id) : null)))) : null, sinAprenden ? null : k(`div`, {
      class: `seccion-dex seccion-aprenden`
    }, k(`span`, {
      class: `etiqueta`
    }, n.aprenden), k(`div`, {
      class: `aprenden-atlas`
    }, ...prAtlasAprenden(e.aprenden, t.tenidas).map(r => prEnlace(k(`div`, {
      class: `aprende-fila`
    }, k(`span`, {
      class: `nro`
    }, r.oculto ? `#???` : BS(r.dex)), k(`span`, {
      class: `nom`
    }, r.oculto ? `?????` : prAtlasNombre(t.nombre(r.key), r.key)), k(`span`, {
      class: `nv`
    }, i ? n.sinNivel : r.nivel != null && r.nivel >= 1 ? n.nivel(String(r.nivel).padStart(2, `0`)) : n.sinNivel)), !r.oculto && t.ir ? () => prSaltarA(t.ir, `pokemon`, prNroBusca(r.dex), [], null) : null, `aprende:${r.key}`))))];
  return s.filter(Boolean)
}

// Atlas search: besides the move/ability name, a Pokémon NUMBER (exact, e.g. 151 or #151) finds what that
// species learns (only the ones the player has seen, like the list). The region digit is ignored, so 122
// finds Mr. Mime and its Galar form. Names are not matched on purpose: "me" would match half the roster.
function prAtlasBuscaAprendiz(q, item, ctx) {
  let n = q.trim().replace(/^#/, ``);
  return /^\d+$/.test(n) && prAtlasAprenden(item.aprenden, ctx.tenidas).some(r => !r.oculto && r.dex % 1e3 === +n)
}

function prAtlasPantalla(e) {
  let t = K().atlas,
    ctx = e,
    n = prAtlasIndice(e),
    r = prAtlasItems(e, n),
    // Filters add up: an entry must match all the chosen ones; ALL clears them
    busca = prBuscaDe(`atlas`),
    i = new Set(busca.filtros),
    a = busca.texto,
    o = busca.elegido ?? (r[0] ? `${r[0].kind}:${r[0].id}` : null),
    s = k(`div`, {
      class: `lista-atlas`
    }),
    c = k(`span`, {
      class: `etiqueta`
    }),
    l = k(`div`, {
      class: `detalle-dex detalle-atlas`,
      "data-forma": `/24 /24`
    }),
    u = () => {
      let n = r.find(e => `${e.kind}:${e.id}` === o);
      l.replaceChildren(...prAtlasDetalle(n, e)), (n?.kind === `mov` || n?.kind === `gmax` || n?.kind === `dmax` || n?.kind === `z`) && n.tipo ? (l.dataset.tipo = n.tipo, l.classList.remove(`atlas-hab-detalle`)) : (delete l.dataset.tipo, l.classList.toggle(`atlas-hab-detalle`, n?.kind === `hab`)), E(l), prListasMando(l)
    },
    d = t => {
      if (t !== o) {
        o = t;
        for (let e of s.querySelectorAll(`[data-foco]`)) e.classList.toggle(`elegido`, e.dataset.foco === `atlas:${t}`);
        u()
      }
    },
    f = () => {
      let n = r.filter(e => {
        for (let f of i)
          if (f === `habilidad` ? e.kind !== `hab` : f === `especial` ? e.kind !== `gmax` && e.kind !== `dmax` && e.kind !== `z` : e.kind === `hab` || e.tipo !== f) return !1;
        return Zp(a, e.nombre, e.id) || prAtlasBuscaAprendiz(a, e, ctx)
      });
      c.textContent = t.deTotal(n.length, r.length), s.replaceChildren(...n.map(t => {
        let n = `${t.kind}:${t.id}`,
          r = prAtlasFila(t, e, n === o);
        for (let e of [`click`, `focus`]) r.addEventListener(e, () => d(n));
        // A with the gamepad: to the first one of LEARNED BY, if it has any
        r.addEventListener(`click`, ev => {
          ev.detail === 0 && document.documentElement.classList.contains(`modo-mando`) && l.querySelector(`.seccion-aprenden [data-foco]`)?.focus({
            preventScroll: !0
          })
        });
        return r
      })), n.length === 0 && s.append(k(`div`, {
        class: `nada`
      }, t.ninguno)), (!o || !n.some(e => `${e.kind}:${e.id}` === o)) && (o = n[0] ? `${n[0].kind}:${n[0].id}` : null), u()
    },
    p = k(`div`, {
      class: `chips-dex chips-atlas`
    }),
    m = () => {
      // Repainting takes away the focus: it goes back to the same filter (gamepad)
      let antes = p.contains(document.activeElement) ? [...p.children].indexOf(document.activeElement) : -1;
      p.replaceChildren(...[null, ...oO, `especial`, `habilidad`].map(e => {
        let n = e === `habilidad`,
          g = e === `especial`,
          r = k(`button`, {
            class: `chip-filtro${n?` filtro-habilidad`:``}${g?` filtro-especial`:``}${(e === null ? i.size === 0 : i.has(e))?` sel`:``}`,
            type: `button`,
            "data-tipo": n || g || !e ? void 0 : e,
            "data-foco": `filtro:${e??`todos`}`
          }, e ? n ? t.habilidad : g ? t.especial : mr(e) : t.todos);
        return r.addEventListener(`click`, () => {
          // At most 4 filters: a fifth one replaces the oldest
          e === null ? i.clear() : i.has(e) ? i.delete(e) : (i.size >= 4 && i.delete(i.values().next().value), i.add(e)), busca.filtros = [...i], m(), f()
        }), r
      })), antes >= 0 && p.children[antes]?.focus({
        preventScroll: !0
      })
    },
    h = k(`input`, {
      type: `search`,
      placeholder: t.buscar,
      maxlength: `24`,
      spellcheck: `false`,
      autocomplete: `off`,
      "aria-label": t.buscarEtiqueta
    });
  h.value = a, h.addEventListener(`input`, () => {
    a = busca.texto = h.value.slice(0, 24), f()
  }), h.addEventListener(`keydown`, e => {
    PRk().es(e, `volver`) && h.value ? (e.stopPropagation(), h.value = ``, h.dispatchEvent(new Event(`input`))) : PRk().es(e, `abajo`) && (e.preventDefault(), s.querySelector(`[data-foco]`)?.focus())
  });
  // Z crystals: a move of the status table opens here, filtered by its type
  e.irAMov = (tipo, id) => {
    i.clear(), i.add(tipo), busca.filtros = [...i], a = busca.texto = h.value = ``, o = `mov:${id}`, m(), f(), prVerElegido(s)
  };
  let g = Cc(e.volver),
    _ = prChipDexAtlas(`atlas`, e.ir);
  return m(), f(), busca.elegido = null, prVerElegido(s), prVolverDex(k(`div`, {
    class: `escenario pokedex atlas`
  }, k(`div`, {
    class: `fondo-hub`
  }), Sc({
    miga: [yc, K().tarjetas.atlas],
    derecha: [_, g]
  }), k(`div`, {
    class: `barra-dex`
  }, k(`label`, {
    class: `campo buscar-dex`,
    "data-forma": `/ /`
  }, h), c, prEtiquetaLineas(t.soloMirar)), p, k(`div`, {
    class: `desliza-dex desliza-atlas`
  }, s), l), h, s, l)
}

function prAtlasAbrir(e) {
  let t = prAtlasPantalla({
    manifest: e.manifest,
    reglas: e.reglas,
    catalogo: e.catalogo,
    nombre: e.nombre,
    tenidas: prAtlasTenidas(e.historia?.estado),
    volver: () => e.ir(`hub`),
    ir: t => e.ir(t)
  });
  e.montar(t), e.soltarPantalla = null, e.teclado = n => {
    if (!PRk().escribiendo(n)) {
      if (PRk().es(n, `volver`)) return e.ir(`hub`);
      if (PRk().es(n, `pestanaAnterior`)) return e.ir(`pokemon`);
      if (PRk().es(n, `buscar`)) return n.preventDefault(), t.querySelector(`input[type="search"], .buscar input`)?.focus();
      go(t, n, n.target instanceof Element ? n.target : null) && n.preventDefault()
    }
  }
}

function hO(e) {
  let t = aO(e.historia.estado, t => e.nombre(e.codigos.especieDe(t) ?? ``), t => void e.rutas.equipoDesdeLaPokedex(t, () => void 0), t => e.rutas.enElEquipoActivo?.(t) === !0),
    n = cO({
      manifest: e.manifest,
      reglas: e.reglas,
      nombre: e.nombre,
      sprites: e.sprites,
      volver: () => e.ir(`hub`),
      ir: t => e.ir(t),
      estado: e.historia.estado,
      ...t ? {
        cuenta: t
      } : {}
    });
  e.montar(n), e.soltarPantalla = () => e.sprites.soltar(), e.teclado = t => {
    if (!PRk().escribiendo(t)) {
      if (PRk().es(t, `volver`)) return e.ir(`hub`);
      if (PRk().es(t, `pestanaSiguiente`)) return e.ir(`atlas`);
      if (PRk().es(t, `buscar`)) return t.preventDefault(), n.querySelector(`input[type="search"], .buscar input`)?.focus();
      go(n, t, t.target instanceof Element ? t.target : null) && t.preventDefault()
    }
  }
}

function gO(e) {
  let t = () => {
    e.marcas.marcar(`comoSeJuega`), e.ir(`hub`)
  };
  let el = iO(t);
  e.montar(el), e.teclado = n => {
    e.app.querySelector(`.velo-cuadro`) || (PRk().es(n, `volver`) ? t() : PRk().es(n, `hub.configurar`) ? (n.preventDefault(), e.app.querySelector(`.abrir-ajustes`)?.click()) : go(el, n, n.target instanceof Element ? n.target : null) && n.preventDefault())
  }
}

function yO(e, t) {
  let n = e.cuenta.alCambiar(() => {
    Il({
      hecho: c(`poketournament.ingreso`) === `1`,
      apodo: e.apodo,
      fase: e.cuenta.vista().fase
    }) === (t ? `esperar` : `mostrar`) ? t || bO(e) : e.mostrar()
  });
  if (e.soltarPantalla = n, t) {
    let t = e.cargando(M().conectandoCuenta);
    e.soltarPantalla = () => {
      n(), t()
    }
  } else bO(e)
}

function bO(e) {
  iC(`ingreso`), e.montar(GC({
    modo: `cuenta`,
    sprites: e.sprites,
    manifest: e.manifest,
    version: FC,
    aviso: e.cuenta.vista().aviso,
    elegir: () => void 0,
    salir: () => void 0
  })), e.teclado = t => {
    // ESC on the login screen of the exe: back from creating a profile, otherwise close the program (no dialog:
    // there is nothing to lose here). The browser has no way out of a tab, so it does nothing there.
    if (t.defaultPrevented || !PRk().es(t, `volver`) || document.querySelector(`.velo-cuadro`) || !window.__PR_SALIR_JUEGO?.ya) return;
    t.preventDefault();
    let n = e.app.querySelector(`[data-foco="volver-perfiles"]:not(:disabled)`);
    n ? n.click() : window.__PR_SALIR_JUEGO.ya()
  }
}
var xO = class {
  app;
  arenaEl;
  manifest;
  tablas;
  reglas;
  catalogo;
  codigos;
  nombre;
  tipo;
  sprites;
  misEquipos;
  cuenta;
  marcas;
  historia;
  rutas;
  contraLaIa;
  apodo;
  problemas;
  sesionArena = null;
  soltarPantalla = null;
  teclado = null;
  fijaAlCambiarIdioma = null;
  esperaDesde = null;
  cuentaResuelta = !1;
  usernameSinRespuesta = !1;
  constructor(e) {
    this.app = e.app, this.arenaEl = e.arenaEl, this.manifest = e.manifest, this.tablas = e.tablas, this.reglas = e.reglas, this.catalogo = e.catalogo, this.nombre = t => sn(t), this.tipo = t => e.manifest.pokemon[t]?.tipos[0] ?? `normal`, this.misEquipos = new Ml({
      almacen: p,
      reglas: e.reglas,
      porDefecto: () => gl(za(Nt, e.reglas))
    }), this.problemas = this.misEquipos.tomarProblemas(), this.apodo = c(Fl), this.sprites = new MC, this.cuenta = new Fc(e.sesionDeCuenta, IC, () => this.apodoDelHola()), this.codigos = Hc(e.manifest.pokemon), Nl(this.misEquipos, this.cuenta, this.codigos), this.marcas = new vC(this.cuenta, p), this.historia = new Mu(this.cuenta), this.rutas = new pC({
      app: e.app,
      manifest: e.manifest,
      tablas: e.tablas,
      reglas: e.reglas,
      catalogo: e.catalogo,
      sprites: this.sprites,
      historia: this.historia,
      codigos: this.codigos,
      nombre: this.nombre,
      tipo: this.tipo,
      arena: {
        app: e.app,
        el: e.arenaEl,
        sesion: () => this.sesionDeArena(),
        montar: e => this.montar(e)
      },
      guia: () => jD(this),
      huella: () => {
        let e = this.cuenta.usuario();
        return e ? ol(e) : `invitado`
      },
      montar: e => this.montar(e),
      ir: e => this.ir(e),
      ponerPantalla: e => this.ponerPantalla(e),
      xo: () => this
    }), this.contraLaIa = new kc({
      app: e.app,
      arena: e.arenaEl,
      sesion: () => this.sesionDeArena(),
      montar: e => this.montar(e),
      terminarPrueba: e => ew(this, e),
      ponerPantalla: e => this.ponerPantalla(e)
    })
  }
  ir(e) {
    let t = yC[e];
    location.hash !== t && history.pushState(null, ``, t || location.pathname + location.search), this.mostrar()
  }
  mostrar() {
    prMissingSortear();
    ie(`pantalla`), this.sesionArena?.then(e => e.salir()).catch(() => void 0), this.rutas.soltarEquipo(), this.soltarPantalla?.(), this.soltarPantalla = null, this.teclado = null, this.fijaAlCambiarIdioma = null, this.arenaEl.hidden = !0, this.app.hidden = !1, window.scrollTo(0, 0);
    let e = Il({
      hecho: c(Pl) === `1`,
      apodo: this.apodo,
      fase: this.cuenta.vista().fase
    });
    if (e !== `saltar`) return yO(this, e === `esperar`);
    let t = this.rutaActual();
    let {
      ruta: n
    } = t;
    // Leaving the team editor while editing the training rival (Safari button, back…): back to your own account first
    n !== `equipos` && window.__PR_ANTES_DE_INICIO?.();
    // Back in the hub the Pokédex is closed: its search and filters start empty next time
    n === `hub` && (prBuscaDex = null);
    if (t.reemplazar && history.replaceState(null, ``, yC[n] || location.pathname + location.search), n === `como` || !YC(this, n)) {
      if (n === `equipos`) return VD(this);
      if (n === `pokemon`) return hO(this);
      if (n === `atlas`) return prAtlasAbrir(this);
      if (n === `como`) return gO(this);
      if (n === `prueba`) return history.replaceState(null, ``, location.pathname + location.search), this.mostrar();
      if (SC(n)) return this.ponerPantalla(this.rutas.mostrar(n));
      HD(this)
    }
  }
  repintarPorIdioma() {
    if (!this.app.hidden) {
      if (this.fijaAlCambiarIdioma?.()) return oc(this.app);
      this.mostrar()
    }
  }
  rutaActual() {
    return EC(location.hash)
  }
  // Leaving HOME for a section (mouse, keyboard or gamepad) and coming back, the focus is where it was, not on the main
  // button (FIGHT): a slip of A / ENTER must not start a battle
  montar(e) {
    let a = document.activeElement,
      v = this.app.firstElementChild;
    v?.classList.contains(`hub`) && v.contains(a) && a.dataset?.foco && (this.prFocoHub = a.dataset.foco);
    this.app.replaceChildren(e), br(e), E(e), document.fonts.ready.then(() => E(e));
    let f = e.classList.contains(`hub`) && this.prFocoHub;
    f && requestAnimationFrame(() => {
      let x = e.isConnected && e.querySelector(`[data-foco="${CSS.escape(f)}"]`);
      x && wo(x) && !x.disabled && x.focus({
        preventScroll: !0
      })
    })
  }
  ponerPantalla(e) {
    this.soltarPantalla?.(), this.soltarPantalla = () => e.soltar(), this.teclado = e.teclado
  }
  cargando(e) {
    let t = Oi(e, Di());
    return this.montar(t.el), () => t.soltar()
  }
  apodoDelHola() {
    let e = Fn(this.apodo);
    return e.ok ? e.apodo : w().jugador
  }
  sesionDeArena() {
    let e = document.getElementById(`juego`),
      t = document.getElementById(`arena-hud`);
    if (!e || !t) throw Error(window.PR_CONSOLA.texto(`faltanJuegoHud`));
    this.sesionArena ??= S(() => import(`/js/game/arena.js`).then(n => n.crearSesionDeArena(e, this.manifest, t)), __vite__mapDeps([451, 3, 434, 1, 4, 422, 110, 436, 53, 437, 2, 5, 6, 7, 8, 9, 10, 444, 12, 13, 11, 445, 14, 15, 16, 446, 161, 162, 163, 447, 448, 17, 18, 19, 20, 21, 22, 423, 120, 54, 52, 109, 155, 440, 42, 57, 81, 82, 74, 92, 93, 128, 47, 24, 35, 212, 250, 95, 94, 31, 449, 51, 50, 55, 49, 197, 450, 439, 459]));
    let n = this.sesionArena;
    return n.catch(() => {
      this.sesionArena = null
    }), n
  }
  cambiarEquipos(e) {
    this.misEquipos.cambiar(e)
  }
};

function SO(e) {
  let t = document.getElementById(`arena-salir`);
  t?.after(Kn((e, t) => {
    let n = k(`button`, {
      id: `arena-pantalla`,
      type: `button`
    }, e);
    return n.addEventListener(`click`, t), n
  }, wn)), vc(() => e.ir(`hub`)), window.__PR_IR = t => e.ir(t), window.addEventListener(`popstate`, () => e.mostrar()), Ct(() => {
    e.repintarPorIdioma()
  }), window.addEventListener(`resize`, () => {
    let t = e.app.querySelector(`.escenario`);
    // The shapes again: the bands' width follows the visual margin
    t && !e.app.hidden && (br(t), E(t))
  }), window.addEventListener(`keydown`, t => {
    if (e.app.hidden) return;
    e.teclado?.(t);
    // EDIT TEAM on any screen with the YOUR TEAM strip that does not handle it itself
    if (t.defaultPrevented || !PRk().es(t, `editarEquipo`) || PRk().escribiendo(t) || document.querySelector(`.velo-cuadro`)) return;
    let n = [...e.app.querySelectorAll(`.editar-eq:not(:disabled)`)].find(wo);
    n && (t.preventDefault(), n.click())
  })
}

function CO() {
  return null
}
var wO = null;
async function TO() {
  let e = document.getElementById(`app`),
    t = document.getElementById(`arena`);
  if (!e || !t) throw Error(window.PR_CONSOLA.texto(`faltanAppArena`));
  let r = Oi(w().carga.cargandoElJuego);
  e.replaceChildren(r.el), br(r.el), E(r.el);
  let [i, a] = await Promise.all([fn(), pi()]);
  n(i.pokemon);
  let o = {
      fichas: i.movimientos,
      efectividad: i.efectividad,
      universales: on(i.pokemon)
    },
    s = (window.__PR_FICHAS = i.movimientos, new xO({
      app: e,
      arenaEl: t,
      manifest: i,
      catalogo: a,
      tablas: o,
      reglas: window.__PR_REGLAS = Fa(i, o),
      sesionDeCuenta: li({
        supabase: wO,
        tokenDev: CO()
      })
    }));
  SO(s), l(), s.mostrar()
}

function EO(e) {
  window.PR_CONSOLA.error(null, null, e);
  let t = document.getElementById(`app`);
  if (!t) return;
  let n = Oi(``);
  t.replaceChildren(n.el), br(n.el), n.error(w().carga.noSePudo, () => location.reload()), E(n.el)
}
B_(), Go(), Zo(), ro(() => void TO().catch(EO));
export {
  prKeyCampo,
  prKeyHud,
  preloadTrainerSheets,
  fitPortrait,
  frontTexture,
  preloadPictures,
  Em as $, lh as A, ns as At, Vm as B, na as Bt, Hm as C, Is as Ct, qm as D, Cs as Dt, uh as E, Ss as Et, Rm as F, va as Ft, dh as G, Xm as H, ki as Ht, Pm as I, sh as J, ch as K, Jm as L, ua as Lt, Km as M, _o as Mt, th as N, fo as Nt, Um as O, ls as Ot, Lm as P, co as Pt, Zm as Q, zm as R, Im as S, R as St, Gm as T, Ts as Tt, Qm as U, Oi as Ut, Mm as V, Ji as Vt, $m as W, oh as X, Ym as Y, rh as Z, _h as _, Hf as _t, IT as a, eh as b, Rc as bt, fg as c, wp as ct, wh as d, ap as dt, Om as et, xh as f, rp as ft, vh as g, Vf as gt, yh as h, Uf as ht, jm as it, fh as j, ts as jt, Bm as k, hs as kt, Ch as l, jp as lt, bh as m, ip as mt, Am as nt, iC as o, Th as p, mp as pt, ah as q, NT as r, Dm as rt, vv as s, Cp as st, km as tt, Eh as u, gh as v, Wm as w, Os as wt, Fm as x, Rs as xt, mh as y, Nm as z, la as zt
};
