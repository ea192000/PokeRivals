// Building and swapping the arena scene (floor, art, parts) and freeing its textures
import { l as C } from "/js/engine/filter.js";
import { i as Cn, a as gn } from "/js/game/earthquake-palette.js";
import { Lr } from "/js/game/arena-art-loading.js";
import { Ma } from "/js/game/arena-floor.js";
import { ID_LOCAL as O } from "/js/game/battle-sides.js";
import { Ri } from "/js/arenas/common/parts/fog.js";
import { t as T } from "/js/game/textures.js";
import { Yn } from "/js/game/switch-strip.js";
import { r as _t, T as dt, i as ht, w as vt } from "/js/game/battle-scene.js";
import { br } from "/js/game/switch-picker.js";
import { stageFilterArea } from "/js/game/visual-margin.js";
import { t as en } from "/js/game/charge-aura.js";
import { _o as g, Pa as ne } from "/js/rules/regions.js";
import { ur } from "/js/game/offscreen-indicator.js";
import { i as ut } from "/js/engine/render-target-system.js";
import { g as wt, S as xt } from "/js/game/ambush.js";
import { Ft as zt } from "/js/game/index.js";

var kr = 8;

var Ar = class {
    cola = [];
    renderer;
    constructor(e) {
      this.renderer = e
    }
    pedir(e) {
      this.cola.push(e)
    }
    get pendientes() {
      return this.cola.length
    }
    subirUna() {
      for (let e = this.cola.shift(); e; e = this.cola.shift())
        if (!e.destroyed) {
          this.renderer.texture.initSource(e);
          return
        }
    }
    async subirTodas(e, t, n = () => !0) {
      let r = performance.now() + t;
      for (; this.cola.length > 0 && performance.now() < r && n();) {
        let t = performance.now();
        do this.subirUna(); while (this.cola.length > 0 && performance.now() - t < kr);
        await e()
      }
    }
  };

async function Ia(e, t, n = ne) {
  let r = new C;
  r.sortableChildren = !0;
  let i = new zt(t, r, new Ar(e.renderer)),
    a = [],
    o = await La(n);
  T();
  let s = new vt,
    {
      arena: c,
      escenario: l
    } = Ra(n, o, r, s),
    u = new C;
  u.addChild(c.back, c.floor, s.floor, s.behind, r, s.world, c.front);
  let d = [O, `bot`, `aliado2`, `bot2`, `aliado3`, `bot3`, `aliado4`, `bot4`].map(e => ({
    id: e,
    inset: new ur
  })),
    // What the trainers say (trainer-speech.js), over their portraits
    speech = new C;
  e.stage.addChild(u, s.overlay, ...d.map(e => e.inset.container), speech);
  // The aim marks (the line on the floor and the charging aura) of the two people who may play on this PC: both can aim
  // at the same time
  let aims = [0, 1].map(() => {
    let aimIndicator = new dt,
      aimAura = new en;
    return s.floor.addChild(aimIndicator.container), s.world.addChild(aimAura.container), {
      aimIndicator,
      aimAura
    }
  });
  e.stage.filterArea = stageFilterArea(e);
  let m = new Yn,
    m2 = new Yn;
  // The switch strips go over the screen, like the HP bars: they do not shake or rise with the diorama
  return s.floor.addChild(m.piso, m2.piso), s.overlay.addChild(m.tira, m2.tira), {
    world: r,
    roster: i,
    actors: a,
    arena: c,
    mapa: n,
    escenario: l,
    fx: s,
    diorama: u,
    retratos: d,
    speechLayer: speech,
    aims: aims,
    picker: m,
    pickerP2: m2,
    gesto: new br
  }
}

var PRtex = [];

function La(e) {
  let t = wt(e);
  return Promise.all([gn(e), t ? Lr(t, e) : null]).then(r => (PRtex = [...Object.values(r[0] ?? {}), ...Object.values(r[1]?.texturas ?? {})], r))
}

function PRsoltarTexturas() {
  let u = [...new Set(PRtex.map(e => e?.source?._sourceOrigin).filter(Boolean))];
  PRtex = [], window.__PR_ARENA_CACHE?.limpiar();
  for (let e of u) try {
    let t = new URL(e, location.href);
    for (let n of new Set([e, t.href, t.pathname + t.search])) delete xt.loader.promiseCache[n], xt.cache.has(n) && xt.cache.remove(n)
  } catch (t) {
    window.PR_CONSOLA.warn(`noCache`, null, e, t)
  }
  return Promise.resolve()
}

function Ra(e, [t, n], r, i) {
  let a = wt(e),
    o = new Cn(t, e),
    s = a && n ? new Ma(e, a, n, r, i) : null;
  s && o.floor.addChild(s.piso);
  if (!e.niebla) {
    let PRn = null,
      PRa = 0,
      PRt = 0,
      PRf = {
        update: (c1, c2, c3, c4, c5, c6, c7) => {
          let PRon = !!window.__PR_NIEBLA_CLIMA;
          if (PRon && !PRn) PRn = new Ri(e, r, i.behind);
          if (!PRn) return;
          let PRh = performance.now(),
            PRp = PRt ? Math.min(.1, (PRh - PRt) / 1e3) / 1.5 : 0;
          PRt = PRh;
          PRa = PRon ? Math.min(1, PRa + PRp) : Math.max(0, PRa - PRp);
          let PRv = PRa > 0.001;
          PRn.capa.visible = PRv;
          for (let PRx of PRn.capa.filters || []) "alpha" in PRx && (PRx.alpha = PRa);
          for (let PRg of PRn.fantasmas) PRg.sprite.visible = PRv;
          if (PRv) PRn.update(c1, c2, c3, c4[0], c7);
          else
            for (let PRs of PRn.siluetas) PRs && (PRs.visible = !1)
        },
        destroy: () => {
          PRn && PRn.destroy(), PRn = null
        }
      };
    if (s) {
      let PRu = s.update.bind(s),
        PRd = s.destroy ? s.destroy.bind(s) : () => {};
      s.update = (...PRa) => {
        PRu(...PRa), PRf.update(...PRa)
      }, s.destroy = () => {
        PRd(), PRf.destroy()
      }
    } else s = PRf
  }
  return {
    arena: o,
    escenario: s
  }
}

async function za(e, t, n = async e => e()) {
  let o = e.diorama,
    s = e.arena;
  if (s) {
    e.prLugares = [s.back, s.floor, s.front].map(e => o.getChildIndex(e));
    for (let e of [s.back, s.floor, s.front]) o.removeChild(e);
    e.escenario?.destroy(), s.destroy(), e.arena = null, e.escenario = null
  }
  await PRsoltarTexturas();
  let r = await La(t),
    {
      arena: i,
      escenario: a
    } = await n(() => Ra(t, r, e.world, e.fx)),
    l = e.prLugares ?? [0, 1, 2];
  [
    [i.back, l[0]],
    [i.floor, l[1]],
    [i.front, l[2]]
  ].sort((e, t) => e[1] - t[1]).forEach(([e, t]) => o.addChildAt(e, Math.min(t, o.children.length)));
  e.arena = i, e.escenario = a, e.mapa = t
}

var Ba = 4e3;

async function Va(e, t) {
  let n = _t(e),
    r;
  try {
    r = await t()
  } finally {
    n?.soltar()
  }
  return {
    valor: r,
    async calentar(t) {
      let r = performance.now() + Ba;
      for (; n && n.pendientes > 0 && performance.now() < r;) n.recoger(), n.pendientes > 0 && await ht();
      let i = ut.create({
        width: g.width,
        height: g.height
      });
      try {
        e.render({
          container: t,
          target: i,
          clear: !0
        })
      } finally {
        i.destroy(!0)
      }
    }
  }
}

export { Ia, za, Va };
