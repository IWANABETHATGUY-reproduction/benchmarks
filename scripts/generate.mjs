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

// Spread modules across nested directories, 100 per folder.
const modPath = (prefix, i, ext) => `src/${prefix}${Math.floor(i / 100)}/${prefix}${i}${ext}`;

function relImport(from, to) {
  let rel = path.posix.relative(path.posix.dirname(from), to);
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel;
}

// ---------------------------------------------------------------------------
// react-tsx: a large React + TypeScript app. Each component is a .tsx file
// with interfaces, enums, generics, hooks and JSX, rendering a few children.
// Exercises TS stripping + JSX transform, which three.js doesn't.
function reactTsx(count = 5000) {
  const random = rng(1);
  const files = new Map();
  const strip = (p) => p.replace(/\.tsx?$/, ''); // TS-style extensionless imports
  const typesPath = 'src/types.ts';

  files.set(
    typesPath,
    `export enum Status { Idle = 'idle', Loading = 'loading', Ready = 'ready', Error = 'error' }

export interface BaseProps {
  id: string;
  depth: number;
  className?: string;
  onSelect?: (id: string) => void;
}

export type Maybe<T> = T | null | undefined;

export function assertNever(x: never): never {
  throw new Error('Unexpected value: ' + x);
}

export function classNames(...names: Array<Maybe<string | false>>): string {
  return names.filter(Boolean).join(' ');
}
`
  );

  for (let i = 0; i < count; i++) {
    const file = modPath('c', i, '.tsx');
    // Tree of components: each renders up to 3 children with higher indices.
    const children = [];
    for (let k = 1; k <= 3; k++) {
      const child = i * 3 + k;
      if (child < count) children.push(child);
    }
    const n = Math.floor(random() * 1000);
    const imports = children
      .map((c) => `import { Component${c} } from '${strip(relImport(file, modPath('c', c, '.tsx')))}';`)
      .join('\n');
    const childJsx = children
      .map((c) => `        <Component${c} id={id + '-${c}'} depth={depth + 1} onSelect={onSelect} />`)
      .join('\n');

    files.set(
      file,
      `import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '${strip(relImport(file, typesPath))}';
${imports}

interface Item${i}<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode${i} { Compact, Expanded, Hidden }

export interface Component${i}Props extends BaseProps {
  label?: string;
  initialMode?: Mode${i};
  children?: ReactNode;
}

function computeItems${i}(seed: number, size: number): Item${i}[] {
  const items: Item${i}[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: \`item-\${seed}-\${i}\`, value: (seed * 31 + i * ${n}) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component${i}({ id, depth, className, onSelect, label = 'Component ${i}', initialMode = Mode${i}.Compact }: Component${i}Props) {
  const [mode, setMode] = useState<Mode${i}>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems${i}(${n}, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode${i}.Compact ? Mode${i}.Expanded : Mode${i}.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode${i}.Hidden) return null;

  return (
    <section className={classNames('component-${i}', className, mode === Mode${i}.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode${i}.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
${childJsx}
      </div>
    </section>
  );
}
`
    );
  }

  files.set(
    'entry.tsx',
    `import { createRoot } from 'react-dom/client';
import { Component0 } from './src/c0/c0';

createRoot(document.getElementById('root')!).render(
  <Component0 id="root" depth={0} onSelect={(id: string) => console.log(id)} />
);
`
  );

  writeBench('react-tsx', { entries: ['entry.tsx'] }, files);
}

// ---------------------------------------------------------------------------
// many-modules: a large graph of tiny plain-JS modules. Each module does very
// little work, so build time is dominated by per-module overhead: resolution,
// graph construction, scheduling and linking.
function manyModules(count = 30000) {
  const random = rng(2);
  const files = new Map();

  for (let i = 0; i < count; i++) {
    const file = modPath('m', i, '.js');
    // Tree edges guarantee every module is reachable from the entry...
    const deps = new Set();
    for (let k = 1; k <= 2; k++) {
      const child = i * 2 + k;
      if (child < count) deps.add(child);
    }
    // ...plus a few random cross edges to deeper modules to form a DAG with sharing.
    const extra = Math.floor(random() * 3);
    for (let k = 0; k < extra && i + 1 < count; k++) {
      deps.add(i + 1 + Math.floor(random() * (count - i - 1)));
    }
    const depList = [...deps];
    files.set(
      file,
      depList.map((d) => `import { m${d} } from '${relImport(file, modPath('m', d, '.js'))}';`).join('\n') +
        `\nexport const m${i} = [${depList.map((d) => `m${d}`).concat(i).join(', ')}];\n`
    );
  }

  files.set('entry.js', `import { m0 } from './src/m0/m0.js';\nconsole.log(m0);\n`);
  writeBench('many-modules', { entries: ['entry.js'] }, files);
}

// ---------------------------------------------------------------------------
// code-splitting: several entry points (pages), each lazily importing many
// routes, which in turn share modules from a common pool. Exercises chunk
// graph construction, shared chunk extraction and dynamic import handling.
function codeSplitting({ pages = 5, routesPerPage = 40, shared = 1000, routeDepth = 10 } = {}) {
  const random = rng(3);
  const files = new Map();

  // Shared module pool. Each shared module imports up to 2 lower-index shared modules.
  for (let i = 0; i < shared; i++) {
    const file = modPath('shared', i, '.js');
    const deps = [];
    for (let k = 0; k < 2 && i > 0; k++) deps.push(Math.floor(random() * i));
    const uniq = [...new Set(deps)];
    files.set(
      file,
      uniq.map((d) => `import { shared${d} } from '${relImport(file, modPath('shared', d, '.js'))}';`).join('\n') +
        `\nexport function shared${i}(x) { return x + ${i} + [${uniq.map((d) => `shared${d}`).join(', ')}].length; }\n`
    );
  }

  let routeId = 0;
  const routes = {};
  for (let p = 0; p < pages; p++) {
    const routeImports = [];
    routes[`page${p}.js`] = [];
    for (let r = 0; r < routesPerPage; r++) {
      const id = routeId++;
      // Each route is a small chain of private modules plus several shared ones.
      for (let d = 0; d < routeDepth; d++) {
        const file = `src/routes/route${id}/part${d}.js`;
        const next = d + 1 < routeDepth ? `import { part${d + 1} } from './part${d + 1}.js';\n` : '';
        const sharedDeps = [...new Set(Array.from({ length: 3 }, () => Math.floor(random() * shared)))];
        files.set(
          file,
          next +
            sharedDeps.map((s) => `import { shared${s} } from '${relImport(file, modPath('shared', s, '.js'))}';`).join('\n') +
            `\nexport function part${d}(x) { return ${d + 1 < routeDepth ? `part${d + 1}(x) + ` : ''}${sharedDeps.map((s) => `shared${s}(x)`).join(' + ')}; }\n`
        );
      }
      // Some routes lazily load a nested sub-route, producing multi-level async chunks.
      const nested = random() < 0.3 ? `\nexport const loadDetails = () => import('../route${id}/details.js');` : '';
      if (nested) {
        const s = Math.floor(random() * shared);
        files.set(
          `src/routes/route${id}/details.js`,
          `import { shared${s} } from '${relImport(`src/routes/route${id}/details.js`, modPath('shared', s, '.js'))}';\nexport default function details(x) { return shared${s}(x) * 2; }\n`
        );
      }
      files.set(
        `src/routes/route${id}/index.js`,
        `import { part0 } from './part0.js';\nexport default function render(x) { return part0(x); }${nested}\n`
      );
      routes[`page${p}.js`].push(`route${id}`);
      routeImports.push(`  route${id}: () => import('./src/routes/route${id}/index.js'),`);
    }
    // Each page also statically imports a few shared modules.
    const pageShared = [...new Set(Array.from({ length: 10 }, () => Math.floor(random() * shared)))];
    files.set(
      `page${p}.js`,
      pageShared.map((s) => `import { shared${s} } from './${modPath('shared', s, '.js')}';`).join('\n') +
        `\n\nconst routes = {\n${routeImports.join('\n')}\n};\n\n` +
        `console.log(${pageShared.map((s) => `shared${s}(1)`).join(' + ')});\n` +
        `export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }\n` +
        `window.navigate = navigate;\n`
    );
  }

  // `routes` lets scripts/simulate.mjs call window.navigate(route) on each page.
  writeBench('code-splitting', { entries: Object.keys(routes), routes }, files);
}

const generators = { 'react-tsx': reactTsx, 'many-modules': manyModules, 'code-splitting': codeSplitting };
const names = process.argv.slice(2);
for (const name of names.length ? names : Object.keys(generators)) {
  if (!generators[name]) {
    console.error(`Unknown bench "${name}". Available: ${Object.keys(generators).join(', ')}`);
    process.exit(1);
  }
  generators[name]();
}
