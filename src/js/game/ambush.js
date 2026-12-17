import "/js/game/scatter-points.js";
import "/js/arenas/common/column.js";
import "/js/game/shape-bounds.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/engine/bitmap-font.js", "js/engine/canvas-pool.js", "js/engine/canvas-utils.js", "js/engine/cache.js", "js/engine/graphics-context.js", "js/engine/get-texture-batch-bind-group.js", "js/engine/gc-managed-hash.js"]))) => i.map(i => d[i]);
import {
  G as e,
  K as t,
  h as n,
  w as r,
  x as i
} from "/js/engine/canvas-pool.js";
import {
  ja as c,
  ka as l
} from "/js/rules/regions.js";
import {
  s as u
} from "/js/game/catalog.js";
import {
  decorado as decoradoDeArena
} from "/js/arenas/index.js";
import {
  azarDePunto as X,
  punto as Y,
  umbral as xt
} from "/js/arenas/common/pixels.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  s as ee,
  t as te
} from "/js/engine/init.js";
import {
  r as v
} from "/js/engine/canvas-utils.js";
import {
  n as y,
  t as b
} from "/js/engine/cache.js";
import {
  t as ne
} from "/js/engine/graphics-context.js";
var x = {
    test(e) {
      return typeof e == `string` && e.startsWith(`info face=`)
    },
    parse(e) {
      let t = e.match(/^[a-z]+\s+.+$/gm),
        n = {
          info: [],
          common: [],
          page: [],
          char: [],
          chars: [],
          kerning: [],
          kernings: [],
          distanceField: []
        };
      for (let e in t) {
        let r = t[e].match(/^[a-z]+/gm)[0],
          i = t[e].match(/[a-zA-Z]+=([^\s"']+|"([^"]*)")/gm),
          a = {};
        for (let e in i) {
          let t = i[e].split(`=`),
            n = t[0],
            r = t[1].replace(/"/gm, ``),
            o = parseFloat(r);
          a[n] = isNaN(o) ? r : o
        }
        n[r].push(a)
      }
      let r = {
          chars: {},
          pages: [],
          lineHeight: 0,
          fontSize: 0,
          fontFamily: ``,
          distanceField: null,
          baseLineOffset: 0
        },
        [i] = n.info,
        [a] = n.common,
        [o] = n.distanceField ?? [];
      o && (r.distanceField = {
        range: parseInt(o.distanceRange, 10),
        type: o.fieldType
      }), r.fontSize = parseInt(i.size, 10), r.fontFamily = i.face, r.lineHeight = parseInt(a.lineHeight, 10);
      let s = n.page;
      for (let e = 0; e < s.length; e++) r.pages.push({
        id: parseInt(s[e].id, 10) || 0,
        file: s[e].file
      });
      let c = {};
      r.baseLineOffset = a.base === void 0 ? 0 : r.lineHeight - parseInt(a.base, 10);
      let l = n.char;
      for (let e = 0; e < l.length; e++) {
        let t = l[e],
          n = parseInt(t.id, 10),
          i = t.letter ?? t.char ?? String.fromCharCode(n);
        i === `space` && (i = ` `), c[n] = i, r.chars[i] = {
          id: n,
          page: parseInt(t.page, 10) || 0,
          x: parseInt(t.x, 10),
          y: parseInt(t.y, 10),
          width: parseInt(t.width, 10),
          height: parseInt(t.height, 10),
          xOffset: parseInt(t.xoffset, 10),
          yOffset: parseInt(t.yoffset, 10),
          xAdvance: parseInt(t.xadvance, 10),
          kerning: {}
        }
      }
      let u = n.kerning || [];
      for (let e = 0; e < u.length; e++) {
        let t = parseInt(u[e].first, 10),
          n = parseInt(u[e].second, 10),
          i = parseInt(u[e].amount, 10);
        r.chars[c[n]] && (r.chars[c[n]].kerning[c[t]] = i)
      }
      return r
    }
  },
  S = {
    test(e) {
      let t = e;
      return typeof t != `string` && `getElementsByTagName` in t && t.getElementsByTagName(`page`).length && t.getElementsByTagName(`info`)[0].getAttribute(`face`) !== null
    },
    parse(e) {
      let t = {
          chars: {},
          pages: [],
          lineHeight: 0,
          fontSize: 0,
          fontFamily: ``,
          distanceField: null,
          baseLineOffset: 0
        },
        n = e.getElementsByTagName(`info`)[0],
        r = e.getElementsByTagName(`common`)[0],
        i = e.getElementsByTagName(`distanceField`)[0];
      i && (t.distanceField = {
        type: i.getAttribute(`fieldType`),
        range: parseInt(i.getAttribute(`distanceRange`), 10)
      });
      let a = e.getElementsByTagName(`page`),
        o = e.getElementsByTagName(`char`),
        s = e.getElementsByTagName(`kerning`);
      t.fontSize = parseInt(n.getAttribute(`size`), 10), t.fontFamily = n.getAttribute(`face`), t.lineHeight = parseInt(r.getAttribute(`lineHeight`), 10);
      for (let e = 0; e < a.length; e++) t.pages.push({
        id: parseInt(a[e].getAttribute(`id`), 10) || 0,
        file: a[e].getAttribute(`file`)
      });
      let c = {},
        l = r.getAttribute(`base`);
      t.baseLineOffset = l === null ? 0 : t.lineHeight - parseInt(l, 10);
      for (let e = 0; e < o.length; e++) {
        let n = o[e],
          r = parseInt(n.getAttribute(`id`), 10),
          i = n.getAttribute(`letter`) ?? n.getAttribute(`char`) ?? String.fromCharCode(r);
        i === `space` && (i = ` `), c[r] = i, t.chars[i] = {
          id: r,
          page: parseInt(n.getAttribute(`page`), 10) || 0,
          x: parseInt(n.getAttribute(`x`), 10),
          y: parseInt(n.getAttribute(`y`), 10),
          width: parseInt(n.getAttribute(`width`), 10),
          height: parseInt(n.getAttribute(`height`), 10),
          xOffset: parseInt(n.getAttribute(`xoffset`), 10),
          yOffset: parseInt(n.getAttribute(`yoffset`), 10),
          xAdvance: parseInt(n.getAttribute(`xadvance`), 10),
          kerning: {}
        }
      }
      for (let e = 0; e < s.length; e++) {
        let n = parseInt(s[e].getAttribute(`first`), 10),
          r = parseInt(s[e].getAttribute(`second`), 10),
          i = parseInt(s[e].getAttribute(`amount`), 10);
        t.chars[c[r]] && (t.chars[c[r]].kerning[c[n]] = i)
      }
      return t
    }
  },
  C = {
    test(e) {
      return typeof e == `string` && e.match(/<font(\s|>)/) ? S.test(n.get().parseXML(e)) : !1
    },
    parse(e) {
      return S.parse(n.get().parseXML(e))
    }
  },
  re = [`.xml`, `.fnt`],
  ie = {
    extension: {
      type: e.CacheParser,
      name: `cacheBitmapFont`
    },
    test: e => !!e?.pages && !!e?.chars && typeof e?.fontFamily == `string` && e.fontFamily !== ``,
    getCacheableAssets(e, t) {
      let n = {};
      return e.forEach(e => {
        n[e] = t, n[`${e}-bitmap`] = t
      }), n[`${t.fontFamily}-bitmap`] = t, n
    }
  },
  ae = {
    extension: {
      type: e.LoadParser,
      priority: p.Normal
    },
    name: `loadBitmapFont`,
    id: `bitmap-font`,
    test(e) {
      return re.includes(m.extname(e).toLowerCase())
    },
    async testParse(e) {
      return x.test(e) || C.test(e)
    },
    async parse(e, t, n) {
      let r = x.test(e) ? x.parse(e) : C.parse(e),
        {
          src: i
        } = t,
        {
          pages: a
        } = r,
        o = [],
        s = r.distanceField ? {
          scaleMode: `linear`,
          alphaMode: `premultiply-alpha-on-upload`,
          autoGenerateMipmaps: !1,
          resolution: 1
        } : {};
      for (let e = 0; e < a.length; ++e) {
        let t = a[e].file,
          n = m.join(m.dirname(i), t);
        n = te(n, i), o.push({
          src: n,
          data: s
        })
      }
      let [c, {
        BitmapFont: l
      }] = await Promise.all([n.load(o), u(() => import(`/js/engine/bitmap-font.js`).then(e => e.t), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]))]);
      return new l({
        data: r,
        textures: o.map(e => c[e.src])
      }, i)
    },
    async load(e, t) {
      return await (await n.get().fetch(e)).text()
    },
    async unload(e, t, n) {
      await Promise.all(e.pages.map(e => n.unload(e.texture.source._sourceOrigin))), e.destroy()
    }
  },
  oe = class {
    constructor(e, t = !1) {
      this._loader = e, this._assetList = [], this._isLoading = !1, this._maxConcurrent = 1, this.verbose = t
    }
    add(e) {
      e.forEach(e => {
        this._assetList.push(e)
      }), this.verbose && console.log(`[BackgroundLoader] assets: `, this._assetList), this._isActive && !this._isLoading && this._next()
    }
    async _next() {
      if (this._assetList.length && this._isActive) {
        this._isLoading = !0;
        let e = [],
          t = Math.min(this._assetList.length, this._maxConcurrent);
        for (let n = 0; n < t; n++) e.push(this._assetList.pop());
        await this._loader.load(e), this._isLoading = !1, this._next()
      }
    }
    get active() {
      return this._isActive
    }
    set active(e) {
      this._isActive !== e && (this._isActive = e, e && !this._isLoading && this._next())
    }
  },
  se = {
    extension: {
      type: e.CacheParser,
      name: `cacheTextureArray`
    },
    test: e => Array.isArray(e) && e.every(e => e instanceof r),
    getCacheableAssets: (e, t) => {
      let n = {};
      return e.forEach(e => {
        t.forEach((t, r) => {
          n[e + (r === 0 ? `` : r + 1)] = t
        })
      }), n
    }
  };
async function w(e) {
  if (`Image` in globalThis) return new Promise(t => {
    let n = new Image;
    n.onload = () => {
      t(!0)
    }, n.onerror = () => {
      t(!1)
    }, n.src = e
  });
  if (`createImageBitmap` in globalThis && `fetch` in globalThis) {
    try {
      let t = await (await fetch(e)).blob();
      await createImageBitmap(t)
    } catch {
      return !1
    }
    return !0
  }
  return !1
}
var ce = {
    extension: {
      type: e.DetectionParser,
      priority: 1
    },
    test: async () => w(`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=`),
    add: async e => [...e, `avif`],
    remove: async e => e.filter(e => e !== `avif`)
  },
  T = [`png`, `jpg`, `jpeg`],
  le = {
    extension: {
      type: e.DetectionParser,
      priority: -1
    },
    test: () => Promise.resolve(!0),
    add: async e => [...e, ...T],
    remove: async e => e.filter(e => !T.includes(e))
  },
  ue = `WorkerGlobalScope` in globalThis && globalThis instanceof globalThis.WorkerGlobalScope;

function E(e) {
  return !ue && document.createElement(`video`).canPlayType(e) !== ``
}
var de = {
    extension: {
      type: e.DetectionParser,
      priority: 0
    },
    test: async () => E(`video/mp4`),
    add: async e => [...e, `mp4`, `m4v`],
    remove: async e => e.filter(e => e !== `mp4` && e !== `m4v`)
  },
  fe = {
    extension: {
      type: e.DetectionParser,
      priority: 0
    },
    test: async () => E(`video/ogg`),
    add: async e => [...e, `ogv`],
    remove: async e => e.filter(e => e !== `ogv`)
  },
  pe = {
    extension: {
      type: e.DetectionParser,
      priority: 0
    },
    test: async () => E(`video/webm`),
    add: async e => [...e, `webm`],
    remove: async e => e.filter(e => e !== `webm`)
  },
  me = {
    extension: {
      type: e.DetectionParser,
      priority: 0
    },
    test: async () => w(`data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=`),
    add: async e => [...e, `webp`],
    remove: async e => e.filter(e => e !== `webp`)
  },
  he = class e {
    constructor() {
      this.loadOptions = {
        ...e.defaultOptions
      }, this._parsers = [], this._parsersValidated = !1, this.parsers = new Proxy(this._parsers, {
        set: (e, t, n) => (this._parsersValidated = !1, e[t] = n, !0)
      }), this.promiseCache = {}
    }
    reset() {
      this._parsersValidated = !1, this.promiseCache = {}
    }
    _getLoadPromiseAndParser(e, t) {
      let n = {
        promise: null,
        parser: null
      };
      return n.promise = (async () => {
        let r = null,
          a = null;
        if ((t.parser || t.loadParser) && (a = this._parserHash[t.parser || t.loadParser], t.loadParser && i(`[Assets] "loadParser" is deprecated, use "parser" instead for ${e}`), a || i(`[Assets] specified load parser "${t.parser||t.loadParser}" not found while loading ${e}`)), !a) {
          for (let n = 0; n < this.parsers.length; n++) {
            let r = this.parsers[n];
            if (r.load && r.test?.(e, t, this)) {
              a = r;
              break
            }
          }
          if (!a) return i(`[Assets] ${e} could not be loaded as we don't know how to parse it, ensure the correct parser has been added`), null
        }
        r = await a.load(e, t, this), n.parser = a;
        for (let e = 0; e < this.parsers.length; e++) {
          let i = this.parsers[e];
          i.parse && i.parse && await i.testParse?.(r, t, this) && (r = await i.parse(r, t, this) || r, n.parser = i)
        }
        return r
      })(), n
    }
    async load(t, n) {
      this._parsersValidated || this._validateParsers();
      let {
        onProgress: r,
        onError: i,
        strategy: a,
        retryCount: o,
        retryDelay: s
      } = typeof n == `function` ? {
        ...e.defaultOptions,
        ...this.loadOptions,
        onProgress: n
      } : {
        ...e.defaultOptions,
        ...this.loadOptions,
        ...n || {}
      }, c = 0, l = {}, u = _(t), d = y(t, e => ({
        alias: [e],
        src: e,
        data: {}
      })), f = d.reduce((e, t) => e + (t.progressSize || 1), 0), p = d.map(async e => {
        let t = m.toAbsolute(e.src);
        l[e.src] || (await this._loadAssetWithRetry(t, e, {
          onProgress: r,
          onError: i,
          strategy: a,
          retryCount: o,
          retryDelay: s
        }, l), c += e.progressSize || 1, r && r(c / f))
      });
      return await Promise.all(p), u ? l[d[0].src] : l
    }
    async unload(e) {
      let t = y(e, e => ({
        alias: [e],
        src: e
      })).map(async e => {
        let t = m.toAbsolute(e.src),
          n = this.promiseCache[t];
        if (n) {
          let r = await n.promise;
          delete this.promiseCache[t], await n.parser?.unload?.(r, e, this)
        }
      });
      await Promise.all(t)
    }
    _validateParsers() {
      this._parsersValidated = !0, this._parserHash = this._parsers.filter(e => e.name || e.id).reduce((e, t) => (!t.name && !t.id ? i(`[Assets] parser should have an id`) : (e[t.name] || e[t.id]) && i(`[Assets] parser id conflict "${t.id}"`), e[t.name] = t, t.id && (e[t.id] = t), e), {})
    }
    async _loadAssetWithRetry(e, t, n, r) {
      let i = 0,
        {
          onError: a,
          strategy: o,
          retryCount: s,
          retryDelay: c
        } = n,
        l = e => new Promise(t => setTimeout(t, e));
      for (;;) try {
        this.promiseCache[e] || (this.promiseCache[e] = this._getLoadPromiseAndParser(e, t)), r[t.src] = await this.promiseCache[e].promise;
        return
      } catch (n) {
        if (delete this.promiseCache[e], delete r[t.src], i++, o === `retry` && !(o !== `retry` || i > s)) {
          a && a(n, t), await l(c);
          continue
        }
        if (o === `skip`) {
          a && a(n, t);
          return
        }
        a && a(n, t);
        let u = Error(`[Loader.load] Failed to load ${e}.
${n}`);
        throw n instanceof Error && n.stack && (u.stack = n.stack), u
      }
    }
  };
he.defaultOptions = {
  onProgress: void 0,
  onError: void 0,
  strategy: `throw`,
  retryCount: 3,
  retryDelay: 250
};
var ge = he;

function D(e, t) {
  if (Array.isArray(t)) {
    for (let n of t)
      if (e.startsWith(`data:${n}`)) return !0;
    return !1
  }
  return e.startsWith(`data:${t}`)
}

function O(e, t) {
  let n = e.split(`?`)[0],
    r = m.extname(n).toLowerCase();
  return Array.isArray(t) ? t.includes(r) : r === t
}
var _e = `.json`,
  ve = `application/json`,
  ye = {
    extension: {
      type: e.LoadParser,
      priority: p.Low
    },
    name: `loadJson`,
    id: `json`,
    test(e) {
      return D(e, ve) || O(e, _e)
    },
    async load(e) {
      return await (await n.get().fetch(e)).json()
    }
  },
  be = `.txt`,
  xe = `text/plain`,
  Se = {
    name: `loadTxt`,
    id: `text`,
    extension: {
      type: e.LoadParser,
      priority: p.Low,
      name: `loadTxt`
    },
    test(e) {
      return D(e, xe) || O(e, be)
    },
    async load(e) {
      return await (await n.get().fetch(e)).text()
    }
  },
  Ce = [`normal`, `bold`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`],
  we = [`.ttf`, `.otf`, `.woff`, `.woff2`],
  Te = [`font/ttf`, `font/otf`, `font/woff`, `font/woff2`],
  Ee = /^(--|-?[A-Z_])[0-9A-Z_-]*$/i;

function De(e) {
  let t = m.extname(e),
    n = m.basename(e, t).replace(/(-|_)/g, ` `).toLowerCase().split(` `).map(e => e.charAt(0).toUpperCase() + e.slice(1)),
    r = n.length > 0;
  for (let e of n)
    if (!e.match(Ee)) {
      r = !1;
      break
    } let i = n.join(` `);
  return r || (i = `"${i.replace(/[\\"]/g,`\\$&`)}"`), i
}
var Oe = /^[0-9A-Za-z%:/?#\[\]@!\$&'()\*\+,;=\-._~]*$/;

function ke(e) {
  return Oe.test(e) ? e : encodeURI(e)
}
var Ae = {
  extension: {
    type: e.LoadParser,
    priority: p.Low
  },
  name: `loadWebFont`,
  id: `web-font`,
  test(e) {
    return D(e, Te) || O(e, we)
  },
  async load(e, t) {
    let r = n.get().getFontFaceSet();
    if (r) {
      let n = [],
        i = t.data?.family ?? De(e),
        a = t.data?.weights?.filter(e => Ce.includes(e)) ?? [`normal`],
        o = t.data ?? {};
      for (let t = 0; t < a.length; t++) {
        let s = a[t],
          c = new FontFace(i, `url('${ke(e)}')`, {
            ...o,
            weight: s
          });
        await c.load(), r.add(c), n.push(c)
      }
      return b.has(`${i}-and-url`) ? b.get(`${i}-and-url`).entries.push({
        url: e,
        faces: n
      }) : b.set(`${i}-and-url`, {
        entries: [{
          url: e,
          faces: n
        }]
      }), n.length === 1 ? n[0] : n
    }
    return i(`[loadWebFont] FontFace API is not supported. Skipping loading font`), null
  },
  unload(e) {
    let t = Array.isArray(e) ? e : [e],
      r = t[0].family,
      i = b.get(`${r}-and-url`),
      a = i.entries.find(e => e.faces.some(e => t.indexOf(e) !== -1));
    a.faces = a.faces.filter(e => t.indexOf(e) === -1), a.faces.length === 0 && (i.entries = i.entries.filter(e => e !== a)), t.forEach(e => {
      n.get().getFontFaceSet().delete(e)
    }), i.entries.length === 0 && b.remove(`${r}-and-url`)
  }
};

function k(e, t = 1) {
  let n = h.RETINA_PREFIX?.exec(e);
  return n ? parseFloat(n[1]) : t
}

function A(e, t, n) {
  e.label = n, e._sourceOrigin = n;
  let a = new r({
      source: e,
      label: n
    }),
    o = () => {
      delete t.promiseCache[n], b.has(n) && b.remove(n)
    };
  return a.source.once(`destroy`, () => {
    t.promiseCache[n] && (i(`[Assets] A TextureSource managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the TextureSource.`), o())
  }), a.once(`destroy`, () => {
    e.destroyed || (i(`[Assets] A Texture managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the Texture.`), o())
  }), a
}
var je = `.svg`,
  Me = `image/svg+xml`,
  Ne = {
    extension: {
      type: e.LoadParser,
      priority: p.Low,
      name: `loadSVG`
    },
    name: `loadSVG`,
    id: `svg`,
    config: {
      crossOrigin: `anonymous`,
      parseAsGraphicsContext: !1
    },
    test(e) {
      return D(e, Me) || O(e, je)
    },
    async load(e, t, n) {
      return t.data?.parseAsGraphicsContext ?? this.config.parseAsGraphicsContext ? Fe(e) : Pe(e, t, n, this.config.crossOrigin)
    },
    unload(e) {
      e.destroy(!0)
    }
  };
async function Pe(e, t, r, i) {
  let a = await n.get().fetch(e),
    o = n.get().createImage();
  o.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(await a.text())}`, o.crossOrigin = i, await o.decode();
  let s = t.data?.width ?? o.width,
    c = t.data?.height ?? o.height,
    l = t.data?.resolution || k(e),
    u = Math.ceil(s * l),
    d = Math.ceil(c * l),
    f = n.get().createCanvas(u, d),
    p = f.getContext(`2d`);
  p.imageSmoothingEnabled = !0, p.imageSmoothingQuality = `high`, p.drawImage(o, 0, 0, s * l, c * l);
  let {
    parseAsGraphicsContext: m,
    ...h
  } = t.data ?? {};
  return A(new v({
    resource: f,
    alphaMode: `premultiply-alpha-on-upload`,
    resolution: l,
    ...h
  }), r, e)
}
async function Fe(e) {
  let t = await (await n.get().fetch(e)).text(),
    r = new ne;
  return r.svg(t), r
}
var Ie = `(function () {
    'use strict';

    const WHITE_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    async function checkImageBitmap() {
      try {
        if (typeof createImageBitmap !== "function") return false;
        const response = await fetch(WHITE_PNG);
        const imageBlob = await response.blob();
        const imageBitmap = await createImageBitmap(imageBlob);
        return imageBitmap.width === 1 && imageBitmap.height === 1;
      } catch (_e) {
        return false;
      }
    }
    void checkImageBitmap().then((result) => {
      self.postMessage(result);
    });

})();
`,
  j = null,
  M = class {
    constructor() {
      j ||= URL.createObjectURL(new Blob([Ie], {
        type: `application/javascript`
      })), this.worker = new Worker(j)
    }
  };
M.revokeObjectURL = function() {
  j &&= (URL.revokeObjectURL(j), null)
};
var Le = `(function () {
    'use strict';

    async function loadImageBitmap(url, alphaMode) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`[WorkerManager.loadImageBitmap] Failed to fetch \${url}: \${response.status} \${response.statusText}\`);
      }
      const imageBlob = await response.blob();
      return alphaMode === "premultiplied-alpha" ? createImageBitmap(imageBlob, { premultiplyAlpha: "none" }) : createImageBitmap(imageBlob);
    }
    self.onmessage = async (event) => {
      try {
        const imageBitmap = await loadImageBitmap(event.data.data[0], event.data.data[1]);
        self.postMessage({
          data: imageBitmap,
          uuid: event.data.uuid,
          id: event.data.id
        }, [imageBitmap]);
      } catch (e) {
        self.postMessage({
          error: e,
          uuid: event.data.uuid,
          id: event.data.id
        });
      }
    };

})();
`,
  N = null,
  P = class {
    constructor() {
      N ||= URL.createObjectURL(new Blob([Le], {
        type: `application/javascript`
      })), this.worker = new Worker(N)
    }
  };
P.revokeObjectURL = function() {
  N &&= (URL.revokeObjectURL(N), null)
};
var F = 0,
  I, Re = new class {
    constructor() {
      this._initialized = !1, this._createdWorkers = 0, this._workerPool = [], this._queue = [], this._resolveHash = {}
    }
    isImageBitmapSupported() {
      return this._isImageBitmapSupported === void 0 && (this._isImageBitmapSupported = new Promise(e => {
        let {
          worker: t
        } = new M;
        t.addEventListener(`message`, n => {
          t.terminate(), M.revokeObjectURL(), e(n.data)
        })
      })), this._isImageBitmapSupported
    }
    loadImageBitmap(e, t) {
      return this._run(`loadImageBitmap`, [e, t?.data?.alphaMode])
    }
    async _initWorkers() {
      this._initialized ||= !0
    }
    _getWorker() {
      I === void 0 && (I = navigator.hardwareConcurrency || 4);
      let e = this._workerPool.pop();
      return !e && this._createdWorkers < I && (this._createdWorkers++, e = new P().worker, e.addEventListener(`message`, e => {
        this._complete(e.data), this._returnWorker(e.target), this._next()
      })), e
    }
    _returnWorker(e) {
      this._workerPool.push(e)
    }
    _complete(e) {
      this._resolveHash[e.uuid] && (e.error === void 0 ? this._resolveHash[e.uuid].resolve(e.data) : this._resolveHash[e.uuid].reject(e.error), delete this._resolveHash[e.uuid])
    }
    async _run(e, t) {
      await this._initWorkers();
      let n = new Promise((n, r) => {
        this._queue.push({
          id: e,
          arguments: t,
          resolve: n,
          reject: r
        })
      });
      return this._next(), n
    }
    _next() {
      if (!this._queue.length) return;
      let e = this._getWorker();
      if (!e) return;
      let t = this._queue.pop(),
        n = t.id;
      this._resolveHash[F] = {
        resolve: t.resolve,
        reject: t.reject
      }, e.postMessage({
        data: t.arguments,
        uuid: F++,
        id: n
      })
    }
    reset() {
      this._workerPool.forEach(e => e.terminate()), this._workerPool.length = 0, Object.values(this._resolveHash).forEach(({
        reject: e
      }) => {
        e?.(Error(`WorkerManager has been reset before completion`))
      }), this._resolveHash = {}, this._queue.length = 0, this._initialized = !1, this._createdWorkers = 0
    }
  },
  ze = [`.jpeg`, `.jpg`, `.png`, `.webp`, `.avif`],
  Be = [`image/jpeg`, `image/png`, `image/webp`, `image/avif`];
async function Ve(e, t) {
  let r = await n.get().fetch(e);
  if (!r.ok) throw Error(`[loadImageBitmap] Failed to fetch ${e}: ${r.status} ${r.statusText}`);
  let i = await r.blob();
  return t?.data?.alphaMode === `premultiplied-alpha` ? createImageBitmap(i, {
    premultiplyAlpha: `none`
  }) : createImageBitmap(i)
}
var He = {
    name: `loadTextures`,
    id: `texture`,
    extension: {
      type: e.LoadParser,
      priority: p.High,
      name: `loadTextures`
    },
    config: {
      preferWorkers: !0,
      preferCreateImageBitmap: !0,
      crossOrigin: `anonymous`
    },
    test(e) {
      return D(e, Be) || O(e, ze)
    },
    async load(e, t, r) {
      let i = null;
      return i = globalThis.createImageBitmap && this.config.preferCreateImageBitmap ? this.config.preferWorkers && await Re.isImageBitmapSupported() ? await Re.loadImageBitmap(e, t) : await Ve(e, t) : await new Promise((t, r) => {
        i = n.get().createImage(), i.crossOrigin = this.config.crossOrigin, i.src = e, i.complete ? t(i) : (i.onload = () => {
          t(i)
        }, i.onerror = r)
      }), A(new v({
        resource: i,
        alphaMode: `premultiply-alpha-on-upload`,
        resolution: t.data?.resolution || k(e),
        ...t.data
      }), r, e)
    },
    unload(e) {
      e.destroy(!0)
    }
  },
  Ue = [`.mp4`, `.m4v`, `.webm`, `.ogg`, `.ogv`, `.h264`, `.avi`, `.mov`],
  L, R;

function We(e, t, n) {
  n === void 0 && !t.startsWith(`data:`) ? e.crossOrigin = Ke(t) : n !== !1 && (e.crossOrigin = typeof n == `string` ? n : `anonymous`)
}

function Ge(e) {
  return new Promise((t, n) => {
    e.addEventListener(`canplaythrough`, r), e.addEventListener(`error`, i), e.load();

    function r() {
      a(), t()
    }

    function i(e) {
      a(), n(e)
    }

    function a() {
      e.removeEventListener(`canplaythrough`, r), e.removeEventListener(`error`, i)
    }
  })
}

function Ke(e, t = globalThis.location) {
  if (e.startsWith(`data:`)) return ``;
  t ||= globalThis.location;
  let n = new URL(e, document.baseURI);
  return n.hostname !== t.hostname || n.port !== t.port || n.protocol !== t.protocol ? `anonymous` : ``
}

function qe() {
  let e = [],
    t = [];
  for (let n of Ue) {
    let r = g.MIME_TYPES[n.substring(1)] || `video/${n.substring(1)}`;
    E(r) && (e.push(n), t.includes(r) || t.push(r))
  }
  return {
    validVideoExtensions: e,
    validVideoMime: t
  }
}
var Je = {
    name: `loadVideo`,
    id: `video`,
    extension: {
      type: e.LoadParser,
      name: `loadVideo`
    },
    test(e) {
      if (!L || !R) {
        let {
          validVideoExtensions: e,
          validVideoMime: t
        } = qe();
        L = e, R = t
      }
      let t = D(e, R),
        n = O(e, L);
      return t || n
    },
    async load(e, t, n) {
      let r = {
          ...g.defaultOptions,
          resolution: t.data?.resolution || k(e),
          alphaMode: t.data?.alphaMode || await ee(),
          ...t.data
        },
        i = document.createElement(`video`),
        a = {
          preload: r.autoLoad === !1 ? void 0 : `auto`,
          "webkit-playsinline": r.playsinline === !1 ? void 0 : ``,
          playsinline: r.playsinline === !1 ? void 0 : ``,
          muted: r.muted === !0 ? `` : void 0,
          loop: r.loop === !0 ? `` : void 0,
          autoplay: r.autoPlay === !1 ? void 0 : ``
        };
      Object.keys(a).forEach(e => {
        let t = a[e];
        t !== void 0 && i.setAttribute(e, t)
      }), r.muted === !0 && (i.muted = !0), We(i, e, r.crossorigin);
      let o = document.createElement(`source`),
        s;
      if (r.mime) s = r.mime;
      else if (e.startsWith(`data:`)) s = e.slice(5, e.indexOf(`;`));
      else if (!e.startsWith(`blob:`)) {
        let t = e.split(`?`)[0].slice(e.lastIndexOf(`.`) + 1).toLowerCase();
        s = g.MIME_TYPES[t] || `video/${t}`
      }
      return o.src = e, s && (o.type = s), new Promise((a, s) => {
        r.preload && !r.autoPlay && i.load(), i.addEventListener(`canplay`, c), i.addEventListener(`error`, l), o.addEventListener(`error`, l), i.appendChild(o);
        async function c() {
          let o = new g({
            ...r,
            resource: i
          });
          u(), t.data.preload && await Ge(i), a(A(o, n, e))
        }

        function l(e) {
          u(), s(e)
        }

        function u() {
          i.removeEventListener(`canplay`, c), i.removeEventListener(`error`, l), o.removeEventListener(`error`, l)
        }
      })
    },
    unload(e) {
      e.destroy(!0)
    }
  },
  z = {
    extension: {
      type: e.ResolveParser,
      name: `resolveTexture`
    },
    test: He.test,
    parse: e => ({
      resolution: parseFloat(h.RETINA_PREFIX.exec(e)?.[1] ?? `1`),
      format: e.split(`.`).pop(),
      src: e
    })
  },
  Ye = {
    extension: {
      type: e.ResolveParser,
      priority: -2,
      name: `resolveJson`
    },
    test: e => h.RETINA_PREFIX.test(e) && e.endsWith(`.json`),
    parse: z.parse
  },
  B = new class {
    constructor() {
      this._detections = [], this._initialized = !1, this.resolver = new h, this.loader = new ge, this.cache = b, this._backgroundLoader = new oe(this.loader), this._backgroundLoader.active = !0, this.reset()
    }
    async init(e = {}) {
      if (this._initialized) {
        i(`[Assets]AssetManager already initialized, did you load before calling this Assets.init()?`);
        return
      }
      if (this._initialized = !0, e.defaultSearchParams && this.resolver.setDefaultSearchParams(e.defaultSearchParams), e.basePath && (this.resolver.basePath = e.basePath), e.bundleIdentifier && this.resolver.setBundleIdentifier(e.bundleIdentifier), e.manifest) {
        let t = e.manifest;
        typeof t == `string` && (t = await this.load(t)), this.resolver.addManifest(t)
      }
      let t = e.texturePreference?.resolution ?? 1,
        n = typeof t == `number` ? [t] : t,
        r = await this._detectFormats({
          preferredFormats: e.texturePreference?.format,
          skipDetections: e.skipDetections,
          detections: this._detections
        });
      this.resolver.prefer({
        params: {
          format: r,
          resolution: n
        }
      }), e.preferences && this.setPreferences(e.preferences), e.loadOptions && (this.loader.loadOptions = {
        ...this.loader.loadOptions,
        ...e.loadOptions
      })
    }
    add(e) {
      this.resolver.add(e)
    }
    async load(e, t) {
      this._initialized || await this.init();
      let n = _(e),
        r = y(e).map(e => {
          if (typeof e != `string`) {
            let t = this.resolver.getAlias(e);
            return t.some(e => !this.resolver.hasKey(e)) && this.add(e), Array.isArray(t) ? t[0] : t
          }
          return this.resolver.hasKey(e) || this.add({
            alias: e,
            src: e
          }), e
        }),
        i = this.resolver.resolve(r),
        a = await this._mapLoadToResolve(i, t);
      return n ? a[r[0]] : a
    }
    addBundle(e, t) {
      this.resolver.addBundle(e, t)
    }
    async loadBundle(e, t) {
      this._initialized || await this.init();
      let n = !1;
      typeof e == `string` && (n = !0, e = [e]);
      let r = this.resolver.resolveBundle(e),
        i = {},
        a = Object.keys(r),
        o = 0,
        s = [],
        c = () => {
          t?.(s.reduce((e, t) => e + t, 0) / o)
        },
        l = a.map((e, t) => {
          let n = r[e],
            a = Object.values(n),
            l = [...new Set(a.flat())].reduce((e, t) => e + (t.progressSize || 1), 0);
          return s.push(0), o += l, this._mapLoadToResolve(n, e => {
            s[t] = e * l, c()
          }).then(t => {
            i[e] = t
          })
        });
      return await Promise.all(l), n ? i[e[0]] : i
    }
    async backgroundLoad(e) {
      this._initialized || await this.init(), typeof e == `string` && (e = [e]);
      let t = this.resolver.resolve(e);
      this._backgroundLoader.add(Object.values(t))
    }
    async backgroundLoadBundle(e) {
      this._initialized || await this.init(), typeof e == `string` && (e = [e]);
      let t = this.resolver.resolveBundle(e);
      Object.values(t).forEach(e => {
        this._backgroundLoader.add(Object.values(e))
      })
    }
    reset() {
      this.resolver.reset(), this.loader.reset(), this.cache.reset(), this._initialized = !1
    }
    get(e) {
      if (typeof e == `string`) return b.get(e);
      let t = {};
      for (let n = 0; n < e.length; n++) t[n] = b.get(e[n]);
      return t
    }
    async _mapLoadToResolve(e, t) {
      let n = [...new Set(Object.values(e))];
      this._backgroundLoader.active = !1;
      let r = await this.loader.load(n, t);
      this._backgroundLoader.active = !0;
      let i = {};
      return n.forEach(e => {
        let t = r[e.src],
          n = [e.src];
        e.alias && n.push(...e.alias), n.forEach(e => {
          i[e] = t
        }), b.set(n, t)
      }), i
    }
    async unload(e) {
      this._initialized || await this.init();
      let t = y(e).map(e => typeof e == `string` ? e : e.src),
        n = this.resolver.resolve(t);
      await this._unloadFromResolved(n)
    }
    async unloadBundle(e) {
      this._initialized || await this.init(), e = y(e);
      let t = this.resolver.resolveBundle(e),
        n = Object.keys(t).map(e => this._unloadFromResolved(t[e]));
      await Promise.all(n)
    }
    async _unloadFromResolved(e) {
      let t = Object.values(e);
      t.forEach(e => {
        b.remove(e.src)
      }), await this.loader.unload(t)
    }
    async _detectFormats(e) {
      let t = [];
      e.preferredFormats && (t = Array.isArray(e.preferredFormats) ? e.preferredFormats : [e.preferredFormats]);
      for (let n of e.detections) e.skipDetections || await n.test() ? t = await n.add(t) : e.skipDetections || (t = await n.remove(t));
      return t = t.filter((e, n) => t.indexOf(e) === n), t
    }
    get detections() {
      return this._detections
    }
    setPreferences(e) {
      this.loader.parsers.forEach(t => {
        t.config && Object.keys(t.config).filter(t => t in e).forEach(n => {
          t.config[n] = e[n]
        })
      })
    }
  };
t.handleByList(e.LoadParser, B.loader.parsers).handleByList(e.ResolveParser, B.resolver.parsers).handleByList(e.CacheParser, B.cache.parsers).handleByList(e.DetectionParser, B.detections), t.add(se, le, ce, me, de, fe, pe, ye, Se, Ae, Ne, He, Je, ae, ie, z, Ye);
var V = {
  loader: e.LoadParser,
  resolver: e.ResolveParser,
  cache: e.CacheParser,
  detection: e.DetectionParser
};
t.handle(e.Asset, e => {
  let n = e.ref;
  Object.entries(V).filter(([e]) => !!n[e]).forEach(([e, r]) => t.add(Object.assign(n[e], {
    extension: n[e].extension ?? r
  })))
}, e => {
  let n = e.ref;
  Object.keys(V).filter(e => !!n[e]).forEach(e => t.remove(n[e]))
});
// The decoration of a map: its arena's (js/arenas/<id>.js, or a variant's with that id); without one, the one of
// the arena it is drawn like ("dibujo"); null for the plain stadium
function ut(e) {
  return decoradoDeArena(e.id) ?? (e.dibujo !== void 0 ? decoradoDeArena(e.dibujo) : null)
}


function pt(e, t, n, r, i) {
  let a = c(e.x, e.z, i),
    o = l(e.z),
    s = a.sx - r * o;
  return {
    x0: s,
    x1: s + t * o,
    y0: a.sy - n * o,
    y1: a.sy
  }
}


function ht(e, t, n, r, i) {
  return n <= e || r.x < t.x0 || r.x > t.x1 ? !1 : r.y > t.y0 && r.y - i < t.y1
}


function Tt(e) {
  return `#${e.toString(16).padStart(6,`0`)}`
}
var kt = {
    fondo: 197380,
    hondo: 724242
  },
  $ = {
    desde: .2,
    hasta: .45,
    mordida: 5
  };

function At(e, t, n, r, i) {
  let a = i.forma === `circulo` ? i.radio : 0,
    o = (X(Math.floor(t / 4), Math.floor(n / 4), 90) - .5) * $.mordida,
    s = (-r - o) / Math.max(1, a),
    c = Math.min(1, Math.max(0, (s - $.desde) / ($.hasta - $.desde)));
  if (c <= 0) return;
  let l = xt(t, n);
  l >= c || Y(e, t, n, l < c * .7 ? kt.fondo : kt.hondo)
}


export {
  B as S, At as a, pt as b, Tt as c, ut as g, ht as y
};
