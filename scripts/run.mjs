// Runs every benchmark with every tool and prints an ASCII table of build time,
// peak memory and output sizes. Timing is done by hyperfine
// (https://github.com/sharkdp/hyperfine), which must be on PATH.
//
// Usage: node scripts/run.mjs [options]
//   --bench <name>   only run this benchmark (repeatable)
//   --tool <name>    only run this tool (repeatable; default: bench.json `tools`, else parcel3/esbuild/rolldown/rspack)
//   --warmup <n>     untimed runs before timing, to warm the OS file cache (default 1)
//   --json <file>    also write the full results as JSON
//   --chart <dir>    also write an SVG chart per benchmark to <dir>/<bench>.svg
//   --verbose        stream each tool's own output
//
// Sizes are summed over every emitted file except source maps. Each file is
// compressed on its own (as it would be served), gzip at level 9 and brotli at
// quality 11.
//
// Benches whose bench.json has a `routes` map also get a load simulation
// (scripts/simulate.mjs): total output size is misleading when bundlers trade
// duplication for fewer requests, so this measures what a browser downloads
// on initial load, per route navigation, and over a session visiting every route.

import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import zlib from 'node:zlib';
import { generateChart } from './chart.mjs';

const root = path.resolve(import.meta.dirname, '..');
const bin = (name) => path.join(root, 'node_modules', '.bin', name);

const BENCHES = [
  'three',
  'barrel',
  'code-splitting',
  'react-1000',
  'react-3000',
  'react-5000',
  'react-10000',
  'rome',
  'react-dashboard',
];

const PARCEL = process.env.PARCEL || bin('parcel');

// Each tool returns the command for one bench. Rolldown, Rspack and Vite read the
// bench from the BENCH env var via bench.config.mjs.
const TOOLS = {
  parcel3: ({ entries, out }) => [PARCEL, ['build', ...entries, '--dist-dir', out]],
  esbuild: ({ entries, out, config }) => [
    bin('esbuild'),
    [...entries, '--bundle', '--minify', '--sourcemap', `--platform=${config.platform || 'browser'}`,
      '--format=esm', '--splitting', '--jsx=automatic', '--loader:.svg=file', `--outdir=${out}`, '--log-level=warning'],
  ],
  rolldown: ({ bench }) => [
    bin('rolldown'),
    ['-c', bench === 'react-dashboard' ? 'rolldown-dashboard.config.mjs' : 'rolldown.config.mjs'],
  ],
  rspack: () => [bin('rspack'), ['build', '-c', 'rspack.config.mjs']],
  // Vite uses Rolldown for JS and adds its own CSS and asset pipeline.
  vite: () => [bin('vite'), ['build', '--config', 'vite.config.mjs', '--logLevel', 'warn']],
};

// Tools run when neither --tool nor the bench's bench.json `tools` says otherwise.
const DEFAULT_TOOLS = ['parcel3', 'esbuild', 'rolldown', 'rspack'];

const { values: opts } = parseArgs({
  options: {
    bench: { type: 'string', multiple: true },
    tool: { type: 'string', multiple: true },
    warmup: { type: 'string', default: '1' },
    json: { type: 'string' },
    chart: { type: 'string' },
    verbose: { type: 'boolean', default: false },
  },
});

const benches = opts.bench ?? BENCHES;
const warmup = Math.max(0, Number(opts.warmup));
// benchTools[bench] = tools to run on that bench.
const benchTools = {};
for (const b of benches) {
  const benchJson = path.join(root, 'benches', b, 'bench.json');
  // Synthetic benches aren't committed; generate them on first use.
  if (!fs.existsSync(benchJson)) {
    spawnSync(process.execPath, [path.join(root, 'scripts', 'generate.mjs'), b], { stdio: ['ignore', 'inherit', 'ignore'] });
  }
  if (!fs.existsSync(benchJson)) fail(`Missing benches/${b}/bench.json`);
  // Benches with their own generator (bench.json `generate`) don't commit their
  // generated sources. Generators are expected to be no-ops when up to date.
  const { generate, tools } = JSON.parse(fs.readFileSync(benchJson, 'utf8'));
  benchTools[b] = opts.tool ?? tools ?? DEFAULT_TOOLS;
  for (const t of benchTools[b]) if (!TOOLS[t]) fail(`Unknown tool "${t}". Available: ${Object.keys(TOOLS).join(', ')}`);
  if (generate) {
    const r = spawnSync(process.execPath, [path.join(root, 'benches', b, generate)], { stdio: ['ignore', 'ignore', 'inherit'] });
    if (r.status !== 0) fail(`benches/${b}/${generate} failed`);
  }
}
if (spawnSync('hyperfine', ['--version']).error) {
  fail('hyperfine is not installed: https://github.com/sharkdp/hyperfine (macOS: brew install hyperfine)');
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const shellQuote = (s) => (/^[\w@%+=:,./-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`);

function run(cmd, args, env, { inherit = opts.verbose } = {}) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd: root,
      env: { ...process.env, ...env },
      stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    child.stdout?.on('data', (d) => (output += d));
    child.stderr?.on('data', (d) => (output += d));
    child.on('close', (code) => resolve({ code, output }));
  });
}

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) yield path.join(entry.parentPath, entry.name);
  }
}

function measureOutput(dir) {
  const sizes = { files: 0, raw: 0, gzip: 0, brotli: 0, maps: 0 };
  for (const file of walk(dir)) {
    const buf = fs.readFileSync(file);
    if (file.endsWith('.map')) {
      sizes.maps += buf.length;
      continue;
    }
    sizes.files++;
    sizes.raw += buf.length;
    sizes.gzip += zlib.gzipSync(buf, { level: 9 }).length;
    sizes.brotli += zlib.brotliCompressSync(buf, {
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
        [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length,
      },
    }).length;
  }
  return sizes;
}

// Count the modules in a bench's module graph, as the union of the source files
// listed in every tool's source maps. Each tool omits a few modules that end up
// contributing no code to its output, so no single tool's map is complete.
function countModules(bench) {
  const modules = new Set();
  const addSources = (map, mapDir) => {
    // Indexed source maps (e.g. parcel) nest regular maps in sections.
    for (const section of map.sections || []) addSources(section.map, mapDir);
    for (const source of map.sources || []) {
      if (!source) continue;
      // webpack://namespace/path sources (rspack) are relative to the cwd.
      const webpackPath = source.match(/^webpack:\/\/[^/]*\/(.*)$/)?.[1];
      const file = webpackPath != null
        ? path.resolve(root, webpackPath)
        : path.resolve(mapDir, (map.sourceRoot || '') + source);
      // Skip virtual modules such as bundler runtime code.
      if (fs.existsSync(file)) modules.add(file);
    }
  };
  for (const file of walk(path.join(root, 'dist', bench))) {
    if (!file.endsWith('.map')) continue;
    try {
      addSources(JSON.parse(fs.readFileSync(file, 'utf8')), path.dirname(file));
    } catch {
      // Ignore unreadable or malformed source maps.
    }
  }
  return modules.size;
}

function toolVersion(tool) {
  const [cmd] = TOOLS[tool]({ entries: [], out: '', config: {} });
  try {
    const output = execFileSync(cmd, ['--version'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    return output.match(/(\d+\.\d+\.\d+(?:-[^\s]+)?)/)?.[1] ?? output.trim();
  } catch {
    return 'unknown';
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'parcel-bench-'));
process.on('exit', () => fs.rmSync(tmpDir, { recursive: true, force: true }));

// results[bench][tool] = { ms, stddev, memory, raw, gzip, brotli, maps, files, sim? } | { error }
const results = {};
for (const bench of benches) {
  results[bench] = {};
  const config = JSON.parse(fs.readFileSync(path.join(root, 'benches', bench, 'bench.json'), 'utf8'));
  const entries = config.entries.map((e) => path.join('benches', bench, e));
  for (const tool of benchTools[bench]) {
    const out = path.join('dist', bench, tool);
    const [cmd, args] = TOOLS[tool]({ bench, entries, out, config });
    const command = [cmd, ...args].map(shellQuote).join(' ');
    const jsonFile = path.join(tmpDir, `${bench}-${tool}.json`);
    console.error(`\n\x1b[1m${bench} / ${tool}\x1b[0m`);
    const hf = await run('hyperfine', [
      '--warmup', String(warmup),
      '--prepare', `rm -rf ${shellQuote(out)}`,
      '--export-json', jsonFile,
      ...(opts.verbose ? ['--show-output'] : []),
      '--command-name', tool,
      command,
    ], { BENCH: bench }, { inherit: true });
    if (hf.code !== 0) {
      // Re-run once without hyperfine to show why the tool failed.
      const r = await run(cmd, args, { BENCH: bench }, { inherit: false });
      results[bench][tool] = { error: `exit code ${r.code}` };
      console.error(`${bench} / ${tool} failed (exit code ${r.code})\n${r.output}`);
      continue;
    }
    const { summary } = JSON.parse(fs.readFileSync(jsonFile, 'utf8')).results[0];
    const time = summary.time_wall_clock;
    results[bench][tool] = {
      ms: time.mean * 1000,
      stddev: time.stddev * 1000,
      median: time.median * 1000,
      min: time.min * 1000,
      max: time.max * 1000,
      memory: summary.memory_peak_resident?.mean ?? 0,
      ...measureOutput(path.join(root, out)),
    };
    if (config.routes) {
      process.stderr.write(`${bench} / ${tool}: simulating page loads\n`);
      const r = await run(process.execPath, ['--experimental-vm-modules', '--no-warnings', 'scripts/simulate.mjs', bench, out], {}, { inherit: false });
      if (r.code === 0) results[bench][tool].sim = JSON.parse(r.output);
      else process.stderr.write(`${bench} / ${tool} simulation failed\n${r.output}\n`);
    }
  }
}
console.error('');

// ---------------------------------------------------------------------------
// Tables: one per benchmark, tools as rows.

const fmtTime = (ms) => (ms < 1000 ? `${ms.toFixed(0)}ms` : `${(ms / 1000).toFixed(2)}s`);
const fmtSize = (b) =>
  b < 1024 ? `${Math.round(b)} B` : b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1024 / 1024).toFixed(2)} MB`;

// Highlight the best value of each column when writing to a terminal.
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const best = (s) => (color ? `\x1b[1;32m${s}\x1b[0m` : `${s}*`);
const visibleLength = (s) => s.replace(/\x1b\[[0-9;]*m/g, '').length;
const pad = (s, w, left = false) => {
  const fill = ' '.repeat(Math.max(0, w - visibleLength(s)));
  return left ? s + fill : fill + s;
};
const center = (s, w) => {
  const left = Math.floor((w - s.length) / 2);
  return ' '.repeat(left) + s + ' '.repeat(w - s.length - left);
};

// Renders an ASCII table. `cols` are { label, group?, get(row) -> number, fmt };
// `items` are { name, data } where data is null for a failed row. Each cell shows
// its value (or `detail(data)` if set) and its ratio to the lowest value in the
// column, which is highlighted.
function renderTable(title, cols, items) {
  const ok = items.filter((it) => it.data);
  const rows = items.map(({ name, data }) => [
    name,
    ...cols.map((c, i) => {
      if (!data) return i === 0 ? 'FAIL' : '-';
      const value = c.get(data);
      const min = Math.min(...ok.map((it) => c.get(it.data)));
      // Comparison to the best (lowest) value in the column.
      const ratio = min > 0 ? `${(value / min).toFixed(1)}x` : value > 0 ? '-' : '1.0x';
      const text = `${c.detail ? c.detail(data) : c.fmt(value)} (${ratio})`;
      return ok.length > 1 && c.fmt(value) === c.fmt(min) ? best(text) : text;
    }),
  ]);
  const head = [title, ...cols.map((c) => c.label)];
  const w = head.map((h, i) => Math.max(visibleLength(h), ...rows.map((r) => visibleLength(r[i]))));
  const line = (ch = '-') => '+' + w.map((x) => ch.repeat(x + 2)).join('+') + '+';
  const row = (cells) => '| ' + cells.map((c, i) => pad(c, w[i], i === 0)).join(' | ') + ' |';

  const t = [];
  const groups = cols.some((c) => c.group)
    ? [...new Set(cols.map((c) => c.group))].map((g) => ({ g, cols: cols.flatMap((c, i) => (c.group === g ? [i + 1] : [])) }))
    : null;
  if (groups) {
    // Widen groups so their titles fit.
    const gWidth = ({ cols }) => cols.reduce((sum, c) => sum + w[c], 0) + 3 * (cols.length - 1);
    for (const grp of groups) if (grp.g.length > gWidth(grp)) w[grp.cols.at(-1)] += grp.g.length - gWidth(grp);
    t.push('+' + '-'.repeat(w[0] + 2) + '+' + groups.map((grp) => '-'.repeat(gWidth(grp) + 2)).join('+') + '+');
    t.push('| ' + ' '.repeat(w[0]) + ' | ' + groups.map((grp) => center(grp.g, gWidth(grp))).join(' | ') + ' |');
  }
  t.push(line());
  t.push(row(head));
  t.push(line('='));
  for (const r of rows) t.push(row(r));
  t.push(line());
  return t.join('\n');
}

const buildCols = [
  { label: 'time', get: (r) => r.ms, fmt: fmtTime, detail: (r) => `${fmtTime(r.ms)} ± ${fmtTime(r.stddev)}` },
  { label: 'mem', get: (r) => r.memory, fmt: fmtSize },
  { label: 'raw', get: (r) => r.raw, fmt: fmtSize },
  { label: 'gzip', get: (r) => r.gzip, fmt: fmtSize },
  { label: 'brotli', get: (r) => r.brotli, fmt: fmtSize },
];

const simCols = [
  { group: 'initial load', label: 'brotli', get: (s) => s.initial.brotli, fmt: fmtSize },
  { group: 'initial load', label: 'reqs', get: (s) => s.initial.requests, fmt: (n) => n.toFixed(1) },
  { group: 'initial load', label: 'RTTs', get: (s) => s.initial.depth, fmt: (n) => n.toFixed(1) },
  { group: 'route navigation (avg)', label: 'brotli', get: (s) => s.nav.brotli, fmt: fmtSize },
  { group: 'route navigation (avg)', label: 'reqs', get: (s) => s.nav.requests, fmt: (n) => n.toFixed(1) },
  { group: 'route navigation (avg)', label: 'RTTs', get: (s) => s.nav.depth, fmt: (n) => n.toFixed(1) },
  { group: 'full session', label: 'brotli', get: (s) => s.session.brotli, fmt: fmtSize },
  { group: 'full session', label: 'reqs', get: (s) => s.session.requests, fmt: (n) => n.toFixed(0) },
];

const sections = [];
for (const bench of benches) {
  const tools = benchTools[bench];
  const items = tools.map((t) => ({ name: t, data: results[bench][t].error ? null : results[bench][t] }));
  sections.push(renderTable(bench, buildCols, items));
  const simTools = tools.filter((t) => results[bench][t].sim);
  if (simTools.length) {
    sections.push(renderTable(`${bench} (load simulation)`, simCols, simTools.map((t) => ({ name: t, data: results[bench][t].sim }))));
  }
}
console.log(sections.join('\n\n'));

console.log(
  `\ntime = hyperfine mean ± standard deviation, wall clock incl. process startup. (Nx) = ratio to the best value in the column. ` +
    `mem = mean peak RSS. Sizes exclude source maps; gzip -9 / brotli q11 per file. ${color ? 'Bold green' : '*'} = best per benchmark.`
);
if (benches.some((b) => benchTools[b].some((t) => results[b][t].sim))) {
  console.log(
    `\nLoad simulation: bytes/requests a browser fetches. initial = cold page load; route navigation = load page, ` +
      `then navigate to one route (averaged over all routes); full session = load page, then visit every route ` +
      `with a warm cache. RTTs = sequential request round trips (waterfall depth).`
  );
}

// ---------------------------------------------------------------------------
// JSON and chart output

if (opts.json) {
  const allTools = [...new Set(benches.flatMap((b) => benchTools[b]))];
  const versions = Object.fromEntries(allTools.map((t) => [t, toolVersion(t)]));
  const json = {
    date: new Date().toISOString(),
    platform: `${os.platform()} ${os.arch()}`,
    cpu: os.cpus()[0]?.model,
    warmup,
    versions,
    results,
  };
  fs.writeFileSync(opts.json, JSON.stringify(json, null, 2) + '\n');
  console.log(`\nResults written to ${opts.json}`);
}

if (opts.chart) {
  fs.mkdirSync(opts.chart, { recursive: true });
  for (const bench of benches) {
    const rows = benchTools[bench]
      .filter((t) => !results[bench][t].error)
      .map((t) => {
        const r = results[bench][t];
        return { tool: t, mean: r.ms / 1000, stddev: r.stddev / 1000, memory: r.memory, brotliSize: r.brotli };
      })
      .sort((a, b) => a.mean - b.mean);
    if (!rows.length) continue;
    const modules = countModules(bench);
    const subtitle = modules ? `${modules.toLocaleString('en-US')} modules · Lower is better` : 'Lower is better';
    const file = path.join(opts.chart, `${bench}.svg`);
    fs.writeFileSync(file, generateChart(rows, { title: bench, subtitle }));
    console.log(`Chart written to ${file}`);
  }
}
