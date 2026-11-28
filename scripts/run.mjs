// Runs every benchmark with every tool and prints an ASCII table of build time
// and output sizes.
//
// Usage: node scripts/run.mjs [options]
//   --bench <name>   only run this benchmark (repeatable)
//   --tool <name>    only run this tool (repeatable)
//   --runs <n>       timed runs per bench/tool; the median is reported (default 3)
//   --warmup <n>     untimed runs before timing, to warm the OS file cache (default 1)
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

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import zlib from 'node:zlib';

const root = path.resolve(import.meta.dirname, '..');
const bin = (name) => path.join(root, 'node_modules', '.bin', name);

const BENCHES = ['three', 'react-tsx', 'many-modules', 'barrel', 'code-splitting'];

// Each tool returns the command for one bench. Rolldown and Rspack read the
// bench from the BENCH env var via bench.config.mjs.
const TOOLS = {
  parcel3: ({ entries, out }) => ['/Users/devongovett/dev/parcel/target/release/parcel', ['build', ...entries, '--dist-dir', out]],
  esbuild: ({ entries, out }) => [
    bin('esbuild'),
    [...entries, '--bundle', '--minify', '--sourcemap', '--platform=browser',
      '--format=esm', '--splitting', '--jsx=automatic', `--outdir=${out}`, '--log-level=warning'],
  ],
  rolldown: () => [bin('rolldown'), ['-c', 'rolldown.config.mjs']],
  rspack: () => [bin('rspack'), ['build', '-c', 'rspack.config.mjs']],
};

const { values: opts } = parseArgs({
  options: {
    bench: { type: 'string', multiple: true },
    tool: { type: 'string', multiple: true },
    runs: { type: 'string', default: '3' },
    warmup: { type: 'string', default: '1' },
    verbose: { type: 'boolean', default: false },
  },
});

const benches = opts.bench ?? BENCHES;
const tools = opts.tool ?? Object.keys(TOOLS);
const runs = Math.max(1, Number(opts.runs));
const warmup = Math.max(0, Number(opts.warmup));
for (const t of tools) if (!TOOLS[t]) fail(`Unknown tool "${t}". Available: ${Object.keys(TOOLS).join(', ')}`);
for (const b of benches) {
  if (!fs.existsSync(path.join(root, 'benches', b, 'bench.json'))) {
    fail(`Missing benches/${b}/bench.json${BENCHES.includes(b) ? ' (run `make generate`?)' : ''}`);
  }
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

function run(cmd, args, env) {
  return new Promise((resolve) => {
    const start = process.hrtime.bigint();
    const child = spawn(cmd, args, {
      cwd: root,
      env: { ...process.env, ...env },
      stdio: opts.verbose ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    child.stdout?.on('data', (d) => (output += d));
    child.stderr?.on('data', (d) => (output += d));
    child.on('close', (code) => {
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      resolve({ code, ms, output });
    });
  });
}

function measureOutput(dir) {
  const sizes = { files: 0, raw: 0, gzip: 0, brotli: 0 };
  if (!fs.existsSync(dir)) return sizes;
  for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || entry.name.endsWith('.map')) continue;
    const buf = fs.readFileSync(path.join(entry.parentPath, entry.name));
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

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// results[bench][tool] = { ms, raw, gzip, brotli, files } | { error }
const results = {};
for (const bench of benches) {
  results[bench] = {};
  const config = JSON.parse(fs.readFileSync(path.join(root, 'benches', bench, 'bench.json'), 'utf8'));
  const { entries } = config;
  for (const tool of tools) {
    const out = path.join('dist', bench, tool);
    const [cmd, args] = TOOLS[tool]({ entries: entries.map((e) => path.join('benches', bench, e)), out });
    const times = [];
    let error;
    for (let i = 0; i < warmup + runs; i++) {
      const timed = i >= warmup;
      process.stderr.write(`\r\x1b[K${bench} / ${tool}: ${timed ? `run ${i - warmup + 1}/${runs}` : 'warmup'}`);
      fs.rmSync(path.join(root, out), { recursive: true, force: true });
      const r = await run(cmd, args, { BENCH: bench });
      if (r.code !== 0) {
        error = `exit code ${r.code}`;
        process.stderr.write(`\r\x1b[K${bench} / ${tool} failed (${error})\n${r.output}\n`);
        break;
      }
      if (timed) times.push(r.ms);
    }
    results[bench][tool] = error ? { error } : { ms: median(times), ...measureOutput(path.join(root, out)) };
    if (!error && config.routes) {
      process.stderr.write(`\r\x1b[K${bench} / ${tool}: simulating page loads`);
      const r = await run(process.execPath, ['--experimental-vm-modules', '--no-warnings', 'scripts/simulate.mjs', bench, out]);
      if (r.code === 0) results[bench][tool].sim = JSON.parse(r.output);
      else process.stderr.write(`\r\x1b[K${bench} / ${tool} simulation failed\n${r.output}\n`);
    }
  }
}
process.stderr.write('\r\x1b[K');

// ---------------------------------------------------------------------------
// Table

const fmtTime = (ms) => (ms < 1000 ? `${ms.toFixed(0)}ms` : `${(ms / 1000).toFixed(2)}s`);
const fmtSize = (b) =>
  b < 1024 ? `${b} B` : b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1024 / 1024).toFixed(2)} MB`;

const metrics = [
  { key: 'ms', label: 'time', fmt: fmtTime },
  { key: 'raw', label: 'raw', fmt: fmtSize },
  { key: 'gzip', label: 'gzip', fmt: fmtSize },
  { key: 'brotli', label: 'brotli', fmt: fmtSize },
];

// Highlight the best value of each metric per bench when writing to a terminal.
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const best = (s) => (color ? `\x1b[1;32m${s}\x1b[0m` : `${s}*`);
const visibleLength = (s) => s.replace(/\x1b\[[0-9;]*m/g, '').length;
const pad = (s, w, left = false) => {
  const fill = ' '.repeat(Math.max(0, w - visibleLength(s)));
  return left ? s + fill : fill + s;
};

const rows = benches.map((bench) => {
  const cells = [];
  for (const tool of tools) {
    const r = results[bench][tool];
    for (const m of metrics) {
      if (r.error) {
        cells.push(m.key === 'ms' ? 'FAIL' : '-');
        continue;
      }
      const values = tools.map((t) => results[bench][t]).filter((x) => !x.error).map((x) => x[m.key]);
      const text = m.fmt(r[m.key]);
      cells.push(values.length > 1 && r[m.key] === Math.min(...values) ? best(text) : text);
    }
  }
  return [bench, ...cells];
});

const subHeader = ['benchmark', ...tools.flatMap(() => metrics.map((m) => m.label))];
const widths = subHeader.map((h, i) => Math.max(visibleLength(h), ...rows.map((r) => visibleLength(r[i]))));

// Widen each tool's group so the tool name fits above its metric columns.
tools.forEach((tool, t) => {
  const cols = metrics.map((_, m) => 1 + t * metrics.length + m);
  const groupWidth = cols.reduce((sum, c) => sum + widths[c], 0) + 3 * (cols.length - 1);
  if (tool.length > groupWidth) widths[cols.at(-1)] += tool.length - groupWidth;
});

const groupWidth = (t) =>
  metrics.reduce((sum, _, m) => sum + widths[1 + t * metrics.length + m], 0) + 3 * (metrics.length - 1);

const line = (ch = '-', joint = '+', w = widths) =>
  joint + w.map((w) => ch.repeat(w + 2)).join(joint) + joint;
const groupLine = () =>
  '+' + '-'.repeat(widths[0] + 2) + '+' + tools.map((_, t) => '-'.repeat(groupWidth(t) + 2)).join('+') + '+';
const center = (s, w) => {
  const left = Math.floor((w - s.length) / 2);
  return ' '.repeat(left) + s + ' '.repeat(w - s.length - left);
};

const out = [];
out.push(groupLine());
out.push('| ' + ' '.repeat(widths[0]) + ' | ' + tools.map((tool, t) => center(tool, groupWidth(t))).join(' | ') + ' |');
out.push(line());
out.push('| ' + subHeader.map((h, i) => (i === 0 ? pad(h, widths[i], true) : pad(h, widths[i]))).join(' | ') + ' |');
out.push(line('='));
for (const row of rows) {
  out.push('| ' + row.map((c, i) => (i === 0 ? pad(c, widths[i], true) : pad(c, widths[i]))).join(' | ') + ' |');
}
out.push(line());

console.log(out.join('\n'));
console.log(
  `\ntime = median of ${runs} run${runs > 1 ? 's' : ''} (after ${warmup} warmup), wall clock incl. process startup. ` +
    `Sizes exclude source maps; gzip -9 / brotli q11 per file. ${color ? 'Bold green' : '*'} = best per benchmark.`
);

// ---------------------------------------------------------------------------
// Load simulation tables (one per bench with routes): tools as rows.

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

for (const bench of benches) {
  const simTools = tools.filter((t) => results[bench][t].sim);
  if (!simTools.length) continue;
  const simRows = simTools.map((tool) => [
    tool,
    ...simCols.map((c) => {
      const v = c.get(results[bench][tool].sim);
      const all = simTools.map((t) => c.get(results[bench][t].sim));
      const text = c.fmt(v);
      return all.length > 1 && c.fmt(v) === c.fmt(Math.min(...all)) ? best(text) : text;
    }),
  ]);
  const head = [bench, ...simCols.map((c) => c.label)];
  const w = head.map((h, i) => Math.max(visibleLength(h), ...simRows.map((r) => visibleLength(r[i]))));
  // Widen groups so their titles fit.
  const groups = [...new Set(simCols.map((c) => c.group))].map((g) => ({
    g,
    cols: simCols.flatMap((c, i) => (c.group === g ? [i + 1] : [])),
  }));
  const gWidth = ({ cols }) => cols.reduce((sum, c) => sum + w[c], 0) + 3 * (cols.length - 1);
  for (const grp of groups) if (grp.g.length > gWidth(grp)) w[grp.cols.at(-1)] += grp.g.length - gWidth(grp);

  const t = [];
  const gLine = '+' + '-'.repeat(w[0] + 2) + '+' + groups.map((grp) => '-'.repeat(gWidth(grp) + 2)).join('+') + '+';
  t.push(gLine);
  t.push('| ' + ' '.repeat(w[0]) + ' | ' + groups.map((grp) => center(grp.g, gWidth(grp))).join(' | ') + ' |');
  t.push(line('-', '+', w));
  t.push('| ' + head.map((h, i) => (i === 0 ? pad(h, w[i], true) : pad(h, w[i]))).join(' | ') + ' |');
  t.push(line('=', '+', w));
  for (const row of simRows) t.push('| ' + row.map((c, i) => (i === 0 ? pad(c, w[i], true) : pad(c, w[i]))).join(' | ') + ' |');
  t.push(line('-', '+', w));
  console.log('\n' + t.join('\n'));
}
if (benches.some((b) => tools.some((t) => results[b][t].sim))) {
  console.log(
    `\nLoad simulation: bytes/requests a browser fetches. initial = cold page load; route navigation = load page, ` +
      `then navigate to one route (averaged over all routes); full session = load page, then visit every route ` +
      `with a warm cache. RTTs = sequential request round trips (waterfall depth).`
  );
}
