// Shared helper for tool configs: reads benches/$BENCH/bench.json.
import fs from 'node:fs';
import path from 'node:path';

export const bench = process.env.BENCH || 'three';
export const benchDir = path.resolve(import.meta.dirname, 'benches', bench);
const config = JSON.parse(fs.readFileSync(path.join(benchDir, 'bench.json'), 'utf8'));

// { name: absolutePath } — name is the entry file name without extension.
export const entries = Object.fromEntries(
  config.entries.map((e) => [path.basename(e, path.extname(e)), path.join(benchDir, e)])
);
export const outDir = (tool) => path.resolve(import.meta.dirname, 'dist', bench, tool);
