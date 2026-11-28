// Generates the synthetic benchmarks under benches/.
// Usage: node scripts/generate.mjs [name...]   (default: all generated benches)
//
// Output is deterministic (seeded PRNG) so results are comparable across runs.

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', 'benches');

// Small seeded PRNG (mulberry32) so output is identical on every run.
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function writeBench(name, config, files) {
  const dir = path.join(root, name);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const [file, contents] of files) {
    const p = path.join(dir, file);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, contents);
  }
  fs.writeFileSync(path.join(dir, 'bench.json'), JSON.stringify(config, null, 2) + '\n');
  console.log(`${name}: ${files.size} files`);
}

function relImport(from, to) {
  let rel = path.posix.relative(path.posix.dirname(from), to);
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel;
}

// ---------------------------------------------------------------------------
// Random but plausible-looking code. Modules made by stamping out one template
// have uniform sizes and compress unrealistically well; this varies identifiers,
// strings, statement shapes and module sizes instead.

const WORDS = (
  'account action active address amount anchor apply asset audit badge balance banner batch billing block ' +
  'border bound branch buffer button cache calendar cancel caption card cart category cell channel chart check ' +
  'child city client close cluster code collapse color column comment commit config confirm contact content ' +
  'context count cursor customer dashboard data date debounce delete delta detail device dialog digest display ' +
  'document domain draft drawer edge editor email entry error event expand export feature field file filter flag ' +
  'focus folder footer format frame group handle header height hidden history hover icon image index input ' +
  'invoice issue item label layout limit link list loader locale lookup margin marker media member menu merge ' +
  'message metric mode modal model month notice number offset option order owner padding page panel param parent ' +
  'path payment pending period picker pixel plan point policy popup position preview price primary profile ' +
  'progress project query queue quota range rate record region report request result review role route row rule ' +
  'sample scale schedule scope score screen search section select series session setting shadow share sheet shift ' +
  'size slot sort source span status step store stream style summary support tab table tag target task team ' +
  'template theme thread ticket timer title toggle token tooltip total track trend update upload user value vendor ' +
  'version view visible width window workspace zone'
).split(' ');

function codeGen(random) {
  const pick = (arr) => arr[Math.floor(random() * arr.length)];
  const int = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
  const cap = (w) => w[0].toUpperCase() + w.slice(1);
  const phrase = (lo, hi) => Array.from({ length: int(lo, hi) }, () => pick(WORDS)).join(' ');
  let uid = 0;
  const local = () => `${pick(WORDS)}${cap(pick(WORDS))}${uid++}`;

  // Standard normal via Box-Muller, for log-normal module sizes.
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const logNormal = (median, sigma, max) => Math.min(max, Math.max(1, Math.round(median * Math.exp(sigma * normal()))));

  // Each statement folds a value into `acc`, so minifiers can't drop it as dead code.
  // Divisors are always non-zero constants so the result is never NaN.
  const statements = [
    () => {
      const v = local();
      return `const ${v} = (x * ${int(3, 97)} + ${int(0, 999)}) % ${int(11, 499)};\n  acc += ${v} > ${int(5, 200)} ? ${v} - ${int(1, 50)} : ${v};`;
    },
    () => {
      const v = local();
      return (
        `const ${v} = { title: '${phrase(2, 6)}', ${pick(WORDS)}: '${pick(WORDS)}', size: ${int(1, 64)}, enabled: ${random() < 0.5} };\n` +
        `  acc += ${v}.title.length + (${v}.enabled ? ${v}.size : ${int(1, 9)});`
      );
    },
    () => {
      const v = local();
      const items = Array.from({ length: int(3, 8) }, () => int(0, 500)).join(', ');
      return (
        `const ${v} = [${items}].map((n) => n * x + ${int(1, 9)}).filter((n) => n % ${int(2, 5)} === 0);\n` +
        `  acc += ${v}.reduce((sum, n) => sum + n, 0) % ${int(100, 9999)};`
      );
    },
    () => `if (acc > ${int(100, 5000)}) {\n    acc -= ${int(50, 999)};\n  } else {\n    acc += '${phrase(1, 4)}'.length;\n  }`,
    () =>
      `switch (x % ${int(3, 5)}) {\n    case 0: acc += ${int(1, 99)}; break;\n    case 1: acc -= ${int(1, 99)}; break;\n` +
      `    default: acc = (acc ^ ${int(1, 255)}) >>> 0;\n  }`,
    () => {
      const v = local();
      return `const ${v} = \`${phrase(1, 5)} \${x} ${phrase(1, 5)}\`;\n  acc += ${v}.length;`;
    },
    () => `for (let i = 0; i < ${int(2, 4)}; i++) {\n    acc += (i * ${int(3, 77)} + x) % ${int(7, 31)};\n  }`,
    () => `try {\n    acc += JSON.parse('{"${pick(WORDS)}": ${int(1, 999)}}').${pick(WORDS)} ?? ${int(1, 9)};\n  } catch {\n    acc -= 1;\n  }`,
    () => {
      const v = local();
      const keys = Array.from({ length: int(2, 5) }, () => `${pick(WORDS)}${cap(pick(WORDS))}`);
      return (
        `const ${v} = new Map([${keys.map((k) => `['${k}', ${int(0, 99)}]`).join(', ')}]);\n` +
        `  acc += (${v}.get('${keys[0]}') ?? 0) + ${v}.size;`
      );
    },
  ];
  const statement = () => pick(statements)();

  function fn(name, count, exported = false) {
    const body = Array.from({ length: count }, statement).join('\n  ');
    return `${exported ? 'export ' : ''}function ${name}(x) {\n  let acc = x;\n  ${body}\n  return acc;\n}`;
  }

  // A class whose methods share `count` statements; returns the code and the
  // method to call. The first method calls the others so all of it is live.
  function cls(name, count) {
    const methods = [...new Set(Array.from({ length: int(1, 3) }, () => `${pick(WORDS)}${cap(pick(WORDS))}`))];
    const per = Math.max(1, Math.round(count / methods.length));
    const body = (m, i) => {
      const stmts = Array.from({ length: per }, statement);
      if (i === 0) stmts.push(...methods.slice(1).map((other) => `acc += this.${other}();`));
      return `  ${m}() {\n    const x = this.x;\n    let acc = x;\n    ${stmts.join('\n    ')}\n    return acc;\n  }\n`;
    };
    return {
      code: `class ${name} {\n  constructor(x) {\n    this.x = x;\n  }\n${methods.map(body).join('')}}`,
      method: methods[0],
    };
  }

  // A whole module: imports, private helpers (functions and classes), and one
  // exported function that uses every helper and every import. Imported
  // bindings are referenced (`.length`) rather than called, so evaluating a
  // route stays cheap no matter how widely modules are shared.
  function module({ exportName, imports, statementCount, call }) {
    const parts = [];
    const uses = [];
    let left = statementCount;
    while (left > 0) {
      const n = Math.min(left, int(3, 9));
      left -= n;
      if (random() < 0.15) {
        const name = cap(local());
        const { code, method } = cls(name, n);
        parts.push(code);
        uses.push(`new ${name}(x).${method}()`);
      } else {
        const name = local();
        parts.push(fn(name, n));
        uses.push(`${name}(x)`);
      }
    }
    const importLines = [];
    for (const imp of imports) {
      const names = imp.names.map((n) => (n.alias ? `${n.name} as ${n.alias}` : n.name));
      importLines.push(`import { ${names.join(', ')} } from '${imp.from}';`);
      for (const n of imp.names) uses.push(`${n.alias || n.name}.length`);
    }
    if (call) uses.push(call);
    return (
      (importLines.length ? importLines.join('\n') + '\n\n' : '') +
      parts.join('\n\n') +
      `\n\nexport function ${exportName}(x) {\n  return ${uses.join(' +\n    ')};\n}\n`
    );
  }

  return { pick, int, cap, logNormal, module, local };
}

// Picks distinct indices in [0, n), with index i weighted 1/(i+1)^s: a few
// low indices are used everywhere and most are used rarely, as in real apps.
function zipf(random, n, s = 1.1) {
  const cum = [];
  let total = 0;
  for (let i = 0; i < n; i++) cum.push((total += 1 / Math.pow(i + 1, s)));
  const one = () => {
    const r = random() * total;
    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < r) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return (k) => {
    k = Math.min(k, n);
    const out = new Set();
    while (out.size < k) out.add(one());
    return [...out];
  };
}

// ---------------------------------------------------------------------------
// code-splitting: a multi-page app with lazily loaded routes. Exercises chunk
// graph construction, shared chunk extraction and dynamic import handling, and
// is shaped so that the load simulation (scripts/simulate.mjs) is meaningful:
//
//   - pages (entries) are app sections, each with a few feature areas of routes
//   - modules come in tiers with realistic sharing: app-wide core (design system,
//     utils), common modules used across pages, feature modules shared within one
//     area, and route-private modules. Picks within a tier are Zipf-weighted, so
//     some modules are hot and most are used by a few routes
//   - module sizes are log-normal (median ~2.5 KB, long tail)
//   - some feature areas use real npm libraries (lodash-es, date-fns, rxjs)
//   - some routes render a heavy, lazily loaded widget shared with other routes
//     (a second, nested waterfall step), and some have an on-demand details view
//     that isn't loaded during navigation
function codeSplitting({
  pages = 5,
  areasPerPage = 3,
  routesPerArea = 12,
  core = 40,
  common = 150,
  featuresPerArea = 40,
  widgets = 3,
  modulesPerWidget = 15,
} = {}) {
  const random = rng(3);
  const g = codeGen(random);
  const files = new Map();
  const exportsOf = new Map(); // file -> exported function name

  const VENDOR = {
    'lodash-es': { prefix: 'lo', names: ['debounce', 'groupBy', 'sortBy', 'uniqBy', 'chunk', 'merge', 'cloneDeep', 'throttle', 'pick', 'omit', 'isEqual', 'orderBy', 'keyBy', 'partition', 'zip'] },
    'date-fns': { prefix: 'df', names: ['format', 'addDays', 'differenceInCalendarDays', 'parseISO', 'startOfWeek', 'endOfMonth', 'isAfter', 'subMonths', 'formatDistance', 'eachDayOfInterval'] },
    rxjs: { prefix: 'rx', names: ['fromEvent', 'map', 'filter', 'debounceTime', 'switchMap', 'merge', 'BehaviorSubject', 'combineLatest'] },
  };
  const vendorImport = (pkg, count) => {
    const { prefix, names } = VENDOR[pkg];
    const chosen = zipf(random, names.length, 0.8)(count).map((i) => names[i]);
    return { from: pkg, names: chosen.map((name) => ({ name, alias: prefix + g.cap(name) })) };
  };

  // Defines a module whose dependencies are already defined.
  function define(file, { deps = [], vendor = [], median = 15, sigma = 0.8, call, exportName } = {}) {
    exportName ??= g.local();
    exportsOf.set(file, exportName);
    const imports = [
      ...vendor,
      ...[...new Set(deps)].filter((d) => d !== file).map((d) => ({ from: relImport(file, d), names: [{ name: exportsOf.get(d) }] })),
    ];
    files.set(file, g.module({ exportName, imports, statementCount: g.logNormal(median, sigma, 400), call: call?.(file) }));
    return file;
  }
  const maybe = (p, fn) => (random() < p ? fn() : []);

  // App-wide core modules: design system and utilities. Low indices are hottest.
  const coreFiles = [];
  const pickCore = zipf(random, core);
  for (let i = 0; i < core; i++) {
    const deps = i > 0 ? zipf(random, i)(g.int(0, 2)).map((d) => coreFiles[d]) : [];
    coreFiles.push(define(`src/core/m${i}.js`, { deps, vendor: maybe(0.25, () => [vendorImport('lodash-es', g.int(1, 3))]) }));
  }

  // Common modules shared across pages.
  const commonFiles = [];
  const pickCommon = zipf(random, common);
  for (let i = 0; i < common; i++) {
    const deps = [...pickCore(g.int(1, 2)).map((d) => coreFiles[d]), ...(i > 0 ? zipf(random, i)(g.int(0, 1)).map((d) => commonFiles[d]) : [])];
    commonFiles.push(define(`src/common/${Math.floor(i / 50)}/m${i}.js`, { deps, vendor: maybe(0.1, () => [vendorImport('lodash-es', g.int(1, 2))]) }));
  }

  // Heavy widgets (e.g. a chart or rich text editor), loaded lazily by some routes.
  const widgetFiles = [];
  for (let w = 0; w < widgets; w++) {
    const internal = [];
    for (let i = 0; i < modulesPerWidget; i++) {
      const deps = i > 0 ? zipf(random, i)(g.int(1, 3)).map((d) => internal[d]) : [];
      internal.push(define(`src/widgets/widget${w}/m${i}.js`, { deps, median: 50, vendor: maybe(0.3, () => [vendorImport('lodash-es', g.int(2, 5))]) }));
    }
    const index = `src/widgets/widget${w}/index.js`;
    define(index, { deps: [...internal, ...pickCore(2).map((d) => coreFiles[d])], median: 10 });
    files.set(index, files.get(index) + `\nexport default ${exportsOf.get(index)};\n`);
    widgetFiles.push(index);
  }

  let routeId = 0;
  let areaId = 0;
  const routes = {};
  for (let p = 0; p < pages; p++) {
    const page = `page${p}.js`;
    routes[page] = [];
    const routeImports = [];
    for (let a = 0; a < areasPerPage; a++, areaId++) {
      // Feature modules for this area; some areas lean on a particular library.
      const lib = ['lodash-es', 'date-fns', null, 'rxjs', null][areaId % 5];
      const featureFiles = [];
      const pickFeature = zipf(random, featuresPerArea);
      for (let i = 0; i < featuresPerArea; i++) {
        const deps = [
          ...(i > 0 ? zipf(random, i)(g.int(0, 2)).map((d) => featureFiles[d]) : []),
          ...pickCore(1).map((d) => coreFiles[d]),
          ...maybe(0.4, () => pickCommon(1).map((d) => commonFiles[d])),
        ];
        const vendor = lib ? maybe(0.35, () => [vendorImport(lib, g.int(1, 3))]) : [];
        featureFiles.push(define(`src/features/area${areaId}/m${i}.js`, { deps, vendor }));
      }

      for (let r = 0; r < routesPerArea; r++) {
        const id = routeId++;
        const dir = `src/routes/route${id}`;
        // A chain of route-private modules (page component, sub-components, hooks).
        const chain = [];
        for (let d = g.int(2, 8) - 1; d >= 0; d--) {
          const deps = [
            ...chain.slice(-1),
            ...pickFeature(g.int(2, 4)).map((f) => featureFiles[f]),
            ...maybe(0.6, () => pickCommon(1).map((c) => commonFiles[c])),
            ...maybe(0.3, () => pickCore(1).map((c) => coreFiles[c])),
          ];
          chain.push(define(`${dir}/part${d}.js`, { deps }));
        }
        const top = chain.at(-1);

        // On-demand details view: lazily loaded on interaction, not during navigation.
        let extra = '';
        if (random() < 0.3) {
          define(`${dir}/details.js`, { deps: pickFeature(g.int(1, 3)).map((f) => featureFiles[f]) });
          extra += `\nexport const loadDetails = () => import('./details.js');\n`;
        }
        // Heavy widget rendered by the route: a second, nested request.
        const widget = random() < 0.15 ? widgetFiles[Math.floor(random() * widgetFiles.length)] : null;

        const index = `${dir}/index.js`;
        define(index, { deps: [top, ...pickCore(g.int(1, 2)).map((c) => coreFiles[c])], median: 6 });
        const name = exportsOf.get(index);
        files.set(
          index,
          files.get(index) +
            extra +
            (widget
              ? `\nexport default async function render(x) {\n  const widget = await import('${relImport(index, widget)}');\n  return ${name}(x) + widget.default(x);\n}\n`
              : `\nexport default function render(x) {\n  return ${name}(x);\n}\n`)
        );

        routes[page].push(`route${id}`);
        routeImports.push(`  route${id}: () => import('./${index}'),`);
      }
    }

    // The page shell statically imports the hottest core modules and a few common ones.
    const shell = [...new Set([...pickCore(8), 0, 1].map((d) => coreFiles[d]))].concat(pickCommon(2).map((d) => commonFiles[d]));
    files.set(
      page,
      shell.map((f) => `import { ${exportsOf.get(f)} } from './${f}';`).join('\n') +
        `\n\nconst routes = {\n${routeImports.join('\n')}\n};\n\n` +
        `console.log(${shell.map((f) => `${exportsOf.get(f)}(1)`).join(' + ')});\n` +
        `export async function navigate(name) {\n  const mod = await routes[name]();\n  return mod.default(1);\n}\n` +
        `window.navigate = navigate;\n`
    );
  }

  // `routes` lets scripts/simulate.mjs call window.navigate(route) on each page.
  writeBench('code-splitting', { entries: Object.keys(routes), routes }, files);
}

const generators = { 'code-splitting': codeSplitting };
const names = process.argv.slice(2);
for (const name of names.length ? names : Object.keys(generators)) {
  if (!generators[name]) {
    console.error(`Unknown bench "${name}". Available: ${Object.keys(generators).join(', ')}`);
    process.exit(1);
  }
  generators[name]();
}
