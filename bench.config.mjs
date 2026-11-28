// Shared helper for tool configs: reads benches/$BENCH/bench.json.
//
// bench.json fields:
//   entries                 entry files, relative to the bench directory
//   platform                "browser" (default) or "node"
//   tsconfig                tsconfig path relative to the bench directory (for path mapping / baseUrl)
//   tolerantTypeReexports   allow `export { SomeType } from ...` without the `type` keyword
//   routes                  { entryFile: [routeName, ...] }, enables the load simulation
import fs from 'node:fs';
import path from 'node:path';

export const bench = process.env.BENCH || 'three';
export const benchDir = path.resolve(import.meta.dirname, 'benches', bench);
export const config = JSON.parse(fs.readFileSync(path.join(benchDir, 'bench.json'), 'utf8'));

export const platform = config.platform || 'browser';
export const tsconfig = config.tsconfig ? path.join(benchDir, config.tsconfig) : undefined;

// { name: absolutePath } — name is the entry file name without extension.
export const entries = Object.fromEntries(
  config.entries.map((e) => [path.basename(e, path.extname(e)), path.join(benchDir, e)])
);
export const outDir = (tool) => path.resolve(import.meta.dirname, 'dist', bench, tool);
