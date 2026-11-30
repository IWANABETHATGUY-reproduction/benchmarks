// Simulates loading a bundler's output in a browser, to measure what a user
// actually downloads rather than the total size of everything emitted.
//
// Usage: node --experimental-vm-modules scripts/simulate.mjs <bench> <outDir>
// Prints JSON to stdout. Requires benches/<bench>/bench.json to have a `routes`
// map of { entryFile: [routeName, ...] }; each entry must set window.navigate,
// and may set window.ready to a promise for work done on startup (e.g. loading
// the initial route), which counts towards the initial load.
//
// Each page is run in a fresh vm context with just enough of a DOM for the
// bundlers' chunk loaders (script tags, <link rel=preload>, import()). Every file
// fetched is recorded along with its round-trip depth: a file requested by
// another file fetched in the same phase is one round trip deeper (e.g. ESM
// static imports discovered after parsing), while files requested together
// (e.g. webpack's parallel script tags) share a depth.
//
// Scenarios:
//   initial  - cold load of an entry page.
//   nav      - starting from a freshly loaded page, navigate to one route.
//              Measured per route (each in its own fresh page), then averaged.
//   session  - load the page, then visit every one of its routes in order with
//              a warm cache, so modules duplicated across chunks are paid for
//              again but shared chunks are not.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';

const [bench, outDir] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'benches', bench, 'bench.json'), 'utf8'));
if (!config.routes) throw new Error(`benches/${bench}/bench.json has no "routes"`);
const dist = path.resolve(root, outDir);
const BASE = 'http://bench.local/';

// Per-file compressed sizes, computed once.
const sizeCache = new Map();
function sizeOf(url) {
  let s = sizeCache.get(url);
  if (!s) {
    const buf = fs.readFileSync(fileOf(url));
    s = {
      raw: buf.length,
      gzip: zlib.gzipSync(buf, { level: 9 }).length,
      brotli: zlib.brotliCompressSync(buf, {
        params: {
          [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
          [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length,
        },
      }).length,
    };
    sizeCache.set(url, s);
  }
  return s;
}

function fileOf(url) {
  const u = new URL(url);
  if (u.origin + '/' !== BASE) throw new Error(`Request outside dist: ${url}`);
  return path.join(dist, decodeURIComponent(u.pathname));
}

const isModuleSource = (src) => {
  try {
    new vm.Script(src);
    return false;
  } catch (e) {
    if (e instanceof SyntaxError && /import|export/.test(e.message)) return true;
    throw e;
  }
};

// A fresh browser-ish page. `phase` groups requests for depth/size accounting.
function createPage() {
  const fetched = new Map(); // url -> { phase, depth }
  let phase = 0;
  const modules = new Map(); // url -> Promise<vm.Module>
  let current = null; // url of the classic script being evaluated synchronously
  const executed = new Set(); // classic scripts already run

  // Depth of the deepest code that has run in the current phase. Anything
  // requested afterwards (e.g. an import() in a route's render function, called
  // after its chunk loaded) is at least one round trip deeper, even when the
  // request can't be attributed to a specific parent script.
  let floor = { phase, depth: 0 };
  const ran = (depth) => {
    if (floor.phase !== phase) floor = { phase, depth: 0 };
    floor.depth = Math.max(floor.depth, depth);
  };

  function fetchFile(url, parent) {
    if (fetched.has(url)) return false;
    const p = parent && fetched.get(parent);
    const fromParent = p && p.phase === phase ? p.depth + 1 : 1;
    const fromFloor = floor.phase === phase ? floor.depth + 1 : 1;
    fetched.set(url, { phase, depth: Math.max(fromParent, fromFloor) });
    return true;
  }

  const noop = () => {};
  const head = {
    appendChild(el) {
      // The request starts now; the script runs once it has "loaded". Recording
      // it here keeps scripts appended together at the same depth.
      if (el.tagName === 'SCRIPT' && el.src && el.type !== 'module') fetchFile(new URL(el.src, BASE).href, el._parent);
      queueMicrotask(() => load(el));
      return el;
    },
    insertBefore(el) {
      return head.appendChild(el);
    },
    removeChild: noop,
  };
  const makeEl = (tagName) => {
    const attrs = {};
    const el = {
      tagName: tagName.toUpperCase(),
      setAttribute: (k, v) => (attrs[k] = String(v)),
      removeAttribute: (k) => delete attrs[k],
      hasAttribute: (k) => k in attrs,
      getAttribute: (k) => attrs[k] ?? (k === 'src' ? el.src : k === 'href' ? el.href : null),
      relList: { contains: (r) => (el.rel || '').split(/\s+/).includes(r), supports: () => true },
      remove: noop,
      // Libraries feature-detect on elements at load time (e.g. react-dom).
      style: {},
      _listeners: {},
      addEventListener: (type, fn) => (el._listeners[type] ||= []).push(fn),
      removeEventListener: (type, fn) => (el._listeners[type] = (el._listeners[type] || []).filter((f) => f !== fn)),
      appendChild: (child) => child,
      insertBefore: (child) => child,
      removeChild: (child) => child,
      parentNode: head,
      _parent: current,
    };
    return el;
  };
  const document = {
    head,
    body: head,
    documentElement: head,
    currentScript: null,
    baseURI: BASE,
    createElement: makeEl,
    createElementNS: (ns, tagName) => makeEl(tagName),
    createTextNode: (text) => ({ nodeType: 3, textContent: text }),
    addEventListener: noop,
    removeEventListener: noop,
    getElementById: () => null,
    getElementsByTagName: () => [],
    querySelectorAll: () => [],
    querySelector: () => null,
  };

  const sandbox = {
    document,
    location: new URL(BASE),
    console: { log: noop, info: noop, warn: noop, error: noop, debug: noop },
    setTimeout: (fn, ms, ...args) => setTimeout(fn, ms, ...args).unref(),
    clearTimeout,
    queueMicrotask,
    Promise,
    addEventListener: noop,
    removeEventListener: noop,
    // Enough for client-side routers to set up browser history on load.
    history: { state: null, length: 1, pushState: noop, replaceState: noop, back: noop, forward: noop, go: noop },
    navigator: { userAgent: 'simulate', language: 'en-US', languages: ['en-US'] },
    requestAnimationFrame: (fn) => setTimeout(fn, 0).unref(),
    cancelAnimationFrame: clearTimeout,
    // Web APIs that libraries use at load time; Node's implementations will do.
    URL, URLSearchParams, TextEncoder, TextDecoder, AbortController, Event, EventTarget,
    structuredClone, crypto, performance,
  };
  const context = vm.createContext(sandbox);
  vm.runInContext('globalThis.window = globalThis.self = globalThis;', context);

  const evaluated = new Map(); // url -> Promise<vm.Module>, shared by concurrent imports
  const linker = (spec, ref) => getModule(new URL(spec, ref.identifier).href, ref.identifier);
  const importDynamic = (referrer) => (specifier) => {
    const url = new URL(specifier, referrer).href;
    if (!evaluated.has(url)) {
      evaluated.set(url, (async () => {
        const mod = await getModule(url, referrer);
        if (mod.status === 'unlinked') await mod.link(linker);
        await mod.evaluate();
        // The module graph has been fetched and run.
        ran(Math.max(0, ...[...fetched.values()].filter((f) => f.phase === phase).map((f) => f.depth)));
        return mod;
      })());
    }
    return evaluated.get(url);
  };

  function getModule(url, parent) {
    if (!modules.has(url)) {
      fetchFile(url, parent);
      const source = fs.readFileSync(fileOf(url), 'utf8');
      const mod = new vm.SourceTextModule(source, {
        context,
        identifier: url,
        initializeImportMeta: (meta) => (meta.url = url),
        importModuleDynamically: (spec, ref) => importDynamic(ref.identifier)(spec),
      });
      modules.set(url, Promise.resolve(mod));
    }
    return modules.get(url);
  }

  function runClassic(url, parent) {
    fetchFile(url, parent);
    if (executed.has(url)) return;
    executed.add(url);
    ran(fetched.get(url).depth);
    const source = fs.readFileSync(fileOf(url), 'utf8');
    const script = new vm.Script(source, {
      filename: url,
      importModuleDynamically: (spec) => importDynamic(url)(spec),
    });
    const prev = [current, document.currentScript];
    current = url;
    document.currentScript = { tagName: 'SCRIPT', src: url, getAttribute: (k) => (k === 'src' ? url : null) };
    try {
      script.runInContext(context);
    } finally {
      [current, document.currentScript] = prev;
    }
  }

  async function load(el) {
    const parent = el._parent;
    let url;
    try {
      if (el.tagName === 'SCRIPT' && el.src) {
        url = new URL(el.src, BASE).href;
        if (el.type === 'module') await importDynamic(BASE)(url);
        else runClassic(url, parent);
      } else if (el.tagName === 'LINK' && el.href && /\b(preload|modulepreload|prefetch|stylesheet)\b/.test(el.rel)) {
        if (!/prefetch/.test(el.rel)) fetchFile(new URL(el.href, BASE).href, parent);
      }
      // Anything the onload handler requests was discovered by this script.
      const prev = current;
      current = url ?? null;
      try {
        const event = { type: 'load', target: el };
        el.onload?.(event);
        for (const fn of el._listeners.load || []) fn(event);
      } finally {
        current = prev;
      }
    } catch (err) {
      const event = { type: 'error', target: el, error: err };
      el.onerror?.(event);
      for (const fn of el._listeners.error || []) fn(event);
    }
  }

  return {
    context,
    async loadEntry(file) {
      const url = new URL(file, BASE).href;
      if (isModuleSource(fs.readFileSync(fileOf(url), 'utf8'))) await importDynamic(BASE)(url);
      else runClassic(url, null);
      await settle();
      await context.window.ready;
      await settle();
    },
    async navigate(route) {
      phase++;
      const r = await context.window.navigate(route);
      if (typeof r !== 'number' || Number.isNaN(r)) throw new Error(`navigate(${route}) returned ${r}`);
      await settle();
    },
    // Stats for the current phase.
    stats() {
      const s = { requests: 0, depth: 0, raw: 0, gzip: 0, brotli: 0 };
      for (const [url, f] of fetched) {
        if (f.phase !== phase) continue;
        const z = sizeOf(url);
        s.requests++;
        s.depth = Math.max(s.depth, f.depth);
        s.raw += z.raw;
        s.gzip += z.gzip;
        s.brotli += z.brotli;
      }
      return s;
    },
    total() {
      const s = { requests: 0, raw: 0, gzip: 0, brotli: 0 };
      for (const url of fetched.keys()) {
        const z = sizeOf(url);
        s.requests++;
        s.raw += z.raw;
        s.gzip += z.gzip;
        s.brotli += z.brotli;
      }
      return s;
    },
  };
}

// Let pending script loads/microtasks drain.
const settle = () => new Promise((r) => setImmediate(r));

const keys = ['requests', 'depth', 'raw', 'gzip', 'brotli'];
const avg = (xs) => Object.fromEntries(keys.map((k) => [k, xs.reduce((a, x) => a + (x[k] ?? 0), 0) / xs.length]));
const max = (xs) => Object.fromEntries(keys.map((k) => [k, Math.max(...xs.map((x) => x[k] ?? 0))]));

const initial = [];
const nav = [];
const session = [];
for (const [entry, routes] of Object.entries(config.routes)) {
  const file = path.basename(entry, path.extname(entry)) + '.js';

  let page = createPage();
  await page.loadEntry(file);
  initial.push(page.stats());
  for (const route of routes) await page.navigate(route);
  session.push(page.total());

  for (const route of routes) {
    page = createPage();
    await page.loadEntry(file);
    await page.navigate(route);
    nav.push(page.stats());
  }
}

console.log(JSON.stringify({ initial: avg(initial), nav: avg(nav), navMax: max(nav), session: avg(session) }));
