# Parcel v3 Benchmarks

Forked from [Rolldown's benchmarks](https://github.com/rolldown/benchmarks):

- Apps containing a mix of React JSX components and plain JS from `node_modules`, with total modules ranging from 2.4k to 19k:
  - `react-1000`: 2413 modules (1000 JSX components + 1413 JS modules in node_modules)
  - `react-3000`: 5714 modules (3000 JSX components + 2714 JS modules in node_modules)
  - `react-5000`: 9014 modules (5000 JSX components + 4014 JS modules in node_modules)
  - `react-10000`: 19014 modules (10000 JSX components + 9014 JS modules in node_modules)
- `three`: The original esbuild Three.js x 10 benchmark
- `rome`: based on https://github.com/rome/tools/tree/archived-js, total 1195 typescript files

Forked from [rspack's benchmarks](https://github.com/rspack-contrib/build-tools-performance):

- `react-dashboard`: A synthetic dashboard app with 60 lazy routes, ~24k generated TSX/TS modules, CSS modules, and 37 common libraries (TanStack Router, Zod, Recharts, etc.).

Additional benchmarks:

- `code-splitting`: Multiple entries with many dynamically imported routes. Total size highlights different tradeoffs bundlers make between initial load, subsequent route navigation, and HTTP requests.
- `barrel`: Imports a handful of names from libraries with very large barrel files.

Configuration:

- All benchmarks test production bundling (as close to default settings as possible) with source maps enabled.
- Process startup time is included. This advantages fully native tools but is a reflection of real-world user experience.

## Running

0. Install [hyperfine](https://github.com/sharkdp/hyperfine) (`brew install hyperfine`)
1. Install dependencies with `npm install`
2. Run `node scripts/run.mjs`. Use the `--bench` option to run a specific benchmark.

## Results

See the `charts` folder.

![react-10000 benchmark](charts/react-10000.svg)

Benchmark machine: Apple M5 Ultra Mac Studio, 30 cores, 96 GB RAM
