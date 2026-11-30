# Apple M3 Max benchmark results

Measured on November 30, 2026, on an Apple M3 Max with 14 CPU cores (10 performance and four efficiency) and 36 GiB of RAM, on AC power. Environment was macOS 26.6.2 (25G83), Node.js 22.19.0, and Hyperfine 2.0.0. [Benchmark revision](https://github.com/IWANABETHATGUY-reproduction/benchmarks/commit/4e11abee3f6380fb789ad5d24d6ffcad8d27889f)

## React dashboard

| Tool | Mean build ± SD (ms) | Mean peak RSS (MiB) | Raw (MiB) | Brotli (KiB) |
| --- | ---: | ---: | ---: | ---: |
| Parcel 3.0.0-alpha.5 | 1,422 ± 9 | 713 | 11.76 | 849.8 |
| esbuild 0.28.2 | 2,097 ± 532 | 2,136 | 9.00 | 974.1 |
| Standalone Rolldown 1.3.3 | 1,231 ± 14 | 2,173 | 8.30 | 776.6 |
| Vite 8.4.0 | 1,492 ± 16 | 2,368 | 8.30 | 778.6 |
| Rspack 2.3.3 | 1,607 ± 539 | 1,182 | 8.22 | 852.7 |

Standalone Rolldown uses the fixture’s Lightning CSS plugin to compile CSS Modules and emit one stylesheet. The dashboard load simulation starts from the emitted JavaScript entry. [Build config](../rolldown-dashboard.config.mjs) · [Dashboard chart](react-dashboard.svg)

## Output directory check

The suite runner clears and reuses each tool’s output directory before every build. A spot check alternated Parcel and Rolldown with a fresh output directory for each build. It used one warmup round followed by three timed rounds.

| Fixture | Parcel runner median (ms) | Rolldown runner median (ms) | Parcel fresh-directory median (ms) | Rolldown fresh-directory median (ms) |
| --- | ---: | ---: | ---: | ---: |
| `react-10000` | 1,066 | 817 | 548 | 680 |
| `react-dashboard` | 1,421 | 1,233 | 886 | 1,048 |

In a follow-up `react-10000` control with the same Parcel CLI, alternating between fresh directories and a cleared fixed directory gave medians of 544 ms and 1,043 ms respectively, across four timed builds per mode. Cleanup ran before the timer.

## Full suite

[Results JSON](results.json) includes build timing statistics, peak RSS, output sizes, and route-load simulations.

- [three](three.svg), [barrel](barrel.svg), [code-splitting](code-splitting.svg), [rome](rome.svg)
- [react-1000](react-1000.svg), [react-3000](react-3000.svg), [react-5000](react-5000.svg), [react-10000](react-10000.svg), [react-dashboard](react-dashboard.svg)

## Reproduce the suite

Use Hyperfine 2.0.0 on `PATH` and run from the repository root at the benchmark revision above.

```sh
npm ci
mkdir -p m3-max
node scripts/run.mjs --warmup 1 --json m3-max/results.json --chart m3-max
```

The runner uses each tool’s default workers and times production builds with process startup and JavaScript source maps included. Raw and compressed sizes cover application files and assets. Source map bytes have a separate total. Compression runs independently per file at gzip level 9 and Brotli quality 11.

Hyperfine flagged slow first samples for Parcel 3 on `three` and Rspack on `react-3000`. The dashboard’s esbuild and Rspack timings also had wide spreads. The JSON records the medians, standard deviations, and ranges.
