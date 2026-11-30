# Apple M3 Max benchmark results

Measured on November 30, 2026, on an Apple M3 Max with 14 CPU cores (10 performance and four efficiency) and 36 GiB of RAM, on AC power. Environment was macOS 26.6.2 (25G83), Node.js 22.19.0, and Hyperfine 2.0.0. [Benchmark revision](https://github.com/IWANABETHATGUY-reproduction/benchmarks/commit/4e11abee3f6380fb789ad5d24d6ffcad8d27889f)

## React 10,000

| Tool | Mean build ± SD (ms) | Mean peak RSS (MiB) | Raw (MiB) | Brotli (KiB) |
| --- | ---: | ---: | ---: | ---: |
| Parcel 3.0.0-alpha.5 | 1,065 ± 7 | 356 | 5.83 | 550.0 |
| esbuild 0.28.2 | 1,455 ± 14 | 1,097 | 5.50 | 750.6 |
| Standalone Rolldown 1.3.3 | 818 ± 9 | 1,273 | 5.44 | 613.3 |
| Rspack 2.3.3 | 1,280 ± 7 | 736 | 4.95 | 606.8 |

[React 10,000 chart](react-10000.svg)

## React dashboard

| Tool | Mean build ± SD (ms) | Mean peak RSS (MiB) | Raw (MiB) | Brotli (KiB) |
| --- | ---: | ---: | ---: | ---: |
| Parcel 3.0.0-alpha.5 | 1,422 ± 9 | 713 | 11.76 | 849.8 |
| esbuild 0.28.2 | 2,097 ± 532 | 2,136 | 9.00 | 974.1 |
| Standalone Rolldown 1.3.3 | 1,231 ± 14 | 2,173 | 8.30 | 776.6 |
| Vite 8.4.0 | 1,492 ± 16 | 2,368 | 8.30 | 778.6 |
| Rspack 2.3.3 | 1,607 ± 539 | 1,182 | 8.22 | 852.7 |

Standalone Rolldown uses the fixture’s Lightning CSS plugin to compile CSS Modules and emit one stylesheet. The dashboard load simulation starts from the emitted JavaScript entry. [Build config](../rolldown-dashboard.config.mjs) · [Dashboard chart](react-dashboard.svg)

## Reproduce

Use Hyperfine 2.0.0 on `PATH` and run from the repository root at the benchmark revision above.

```sh
npm ci
mkdir -p m3-max
node scripts/run.mjs --bench react-10000 --bench react-dashboard --warmup 1 \
  --json m3-max/results.json --chart m3-max
```

The runner clears and reuses each tool’s output directory before every build. Build times include process startup and JavaScript source maps. Size totals exclude source maps. [Results JSON](results.json)
