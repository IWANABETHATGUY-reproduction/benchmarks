# Rolldown vs. Parcel 3 benchmark findings

On `react-10000`, Parcel 3’s per-module packaging explains most of its additional speedup when both tools go from 1 to 14 workers on the same Mac. Rolldown’s scan scales well when its Tokio pool is included in the control. At 14 workers, most of the local one-shot CLI gap falls outside Rolldown’s timed native build. For output size, Parcel’s relative module IDs and repeated resolver names have a measurable Brotli benefit on this fixture.

## Benchmark and setup

Devon Govett’s November 29, 2026 chart reports a production build of the `react-10000` fixture with 19,013 modules on a 30-core M5 Ultra. Its runner includes process startup and source-map generation in build time. It measures output after the build, compresses each file independently at Brotli quality 11 and gzip level 9, and excludes `.map` files from its size totals. [Published chart](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/charts/react-10000.svg) · [Runner](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/scripts/run.mjs)

| Published M5 Ultra result | Parcel 3 | Rolldown |
| --- | ---: | ---: |
| Build wall time | 289 ms | 636 ms |
| Brotli output | 550.0 KiB | 613.3 KiB |
| Peak RSS as labeled in the chart | 366.31 MB | 1.27 GB |

The local runs used the same benchmark checkout at `1ab88b6`, an Apple M3 Max, Node 22.19.0, and the locked versions Rolldown 1.3.3 and Parcel 3.0.0-alpha.5. The fixture produces one JS file per tool. The benchmark configures Rolldown for ESM and external CSS. The observed Parcel JS uses an IIFE with a module table. The fixture’s CSS input is empty. Results capture the published fixture configurations, including those differences in emitted format. [Lockfile](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/package-lock.json) · [Rolldown benchmark config](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/rolldown.config.mjs)

The final timing series uses five interleaved fresh-process runs per setting after one warm-up per setting. It launches Parcel’s native executable directly. Both phase probes are release builds from the pinned sources with coarse Rust `Instant::now()` timers. Their measurements use fresh output directories and defer artifact reads and hashing until after the timed series. A separate control with a fixed output path confirmed byte-for-byte parity for all emitted files between each tool’s stock binary and its phase probe. Parcel generates some entry and CSS IDs from the destination, so the fixed path matters for that check.

## Output size

### Local production output

The following totals cover the emitted JS file with source maps enabled. The map rows show map files separately.

| Metric | Rolldown | Parcel 3 |
| --- | ---: | ---: |
| Raw JS bytes | 5,705,595 | 6,116,071 |
| Gzip JS bytes | 1,403,387 | 1,285,939 |
| Brotli JS bytes | 627,993 | 563,238 |
| Brotli JS, rounded | 613.3 KiB | 550.0 KiB |
| Total source-map file bytes | 14,238,273 | 16,573,102 |

The size ranking reverses after compression. Parcel’s size changes deliberately repeat patterns across modules. SWC assigns local names per module with character-frequency sorting disabled. The runtime also refers to nearby modules using their relative offsets in the module table, so many similar modules can emit identical short references. Inner-module tree shaking and interop pruning can change the code retained alongside those encoding choices. [Parcel’s size changes](https://github.com/parcel-bundler/parcel/pull/10403)

A text check found 29,001 guarded `.jsx` or `.jsxs` property calls in each output. That puts guard frequency below naming, helper code, and retained code as a candidate for the size difference. Changes to guarded calls need to preserve named-import call semantics.

### Controlled changes to Parcel’s emitted JS

The experiment used the maps-off Parcel bundle, with the minified module bodies and module layout held fixed. One variant replaced all 19,007 relative module references with their absolute table indices and adjusted the resolver. Another varied the resolver’s one-character local name in 10,005 wrappers, with the raw length held fixed. All four variants made the same sequence of 49,014 module lookup calls through the React root lookup, where the startup smoke test stopped.

| Parcel JS variant | Raw bytes | Gzip bytes | Brotli q11 | Brotli change |
| --- | ---: | ---: | ---: | ---: |
| Original | 6,116,036 | 1,285,909 | 550.0 KiB | |
| Absolute module IDs | 6,175,072 | 1,353,302 | 598.1 KiB | +48.2 KiB |
| Varied resolver names | 6,116,036 | 1,343,937 | 567.7 KiB | +17.8 KiB |
| Both changes | 6,175,072 | 1,382,982 | 615.6 KiB | +65.7 KiB |

Rolldown’s maps-off JS was 613.6 KiB Brotli. The two Parcel output changes together have a byte cost comparable to the observed 63.6 KiB gap. They quantify the effect of those encodings on the existing Parcel output. The exact contribution of SWC’s character-frequency setting needs a compiler-level toggle, and measuring Oxc and SWC on identical pre-minified input would help isolate how much comes from the minifier.

## Build time

### How the production paths differ

- **Rolldown** links and scope-hoists modules into chunks, renders the JS, and runs `renderChunk`. It then schedules one minification job per minifiable chunk. The job reparses the rendered text, runs Oxc, prints the result, and composes the new source map. A one-chunk build exposes one such job. [Chunk scheduling](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown/src/utils/render_chunks.rs#L78) · [Chunk minifier](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown/src/stages/generate_stage/minify_chunks.rs#L79) · [Oxc entry point](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown_ecmascript/src/ecma_compiler.rs#L113)
- **Parcel 3** builds the asset graph before packaging. Its app packager runs module dependency lookup, tree shaking, SWC optimization, and code and map generation per asset through Rayon, then assembles the results into the bundle. It can spread this work across workers even when the build has one JS output file. [Parcel packager](https://github.com/parcel-bundler/parcel/blob/v3.0.0-alpha.5/crates/js/src/packager/mod.rs#L145) · [Per-module SWC call](https://github.com/parcel-bundler/parcel/blob/v3.0.0-alpha.5/crates/js/src/packager/tree_shake.rs#L246)

### Native phase timings on the M3 Max

The final run enabled source maps. Rolldown’s worker counts set both `ROLLDOWN_WORKER_THREADS` for Tokio and `RAYON_NUM_THREADS` for Rayon. Parcel’s set Rayon. Both tools retain their auxiliary I/O threads. The table reports median wall-clock milliseconds. The nested rows contribute to their parent stages, and independently measured medians need not sum exactly. [Rolldown’s Tokio settings](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown_binding/src/runtime.rs) · [Rolldown’s native build stages](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown/src/bundle/bundle.rs)

| Phase | 1 worker per pool | 14 workers per pool |
| --- | ---: | ---: |
| **Rolldown CLI total** | **1,412.4** | **650.9** |
| Rolldown native build | 1,303.6 | 542.0 |
| ↳ Scan | 985.9 | 267.4 |
| ↳ Link | 82.4 | 74.5 |
| ↳ Generate | 220.9 | 183.1 |
| ↳ ↳ Chunk minification and final map composition | 74.9 | 75.1 |
| ↳ ↳ ↳ Chunk parse, optimize, and print | 70.1 | 70.0 |
| ↳ ↳ ↳ Final map composition | 5.0 | 4.9 |
| ↳ Filesystem write | 11.9 | 7.2 |
| Rolldown outside the native build timer | 107.8 | 109.0 |
| **Parcel CLI total** | **1,607.5** | **528.2** |
| Parcel configure | 0.2 | 0.2 |
| Parcel asset graph | 1,072.1 | 387.7 |
| Parcel bundle layout | 6.3 | 9.5 |
| Parcel package and write | 520.6 | 117.3 |
| ↳ Parallel JS module jobs | 498.3 | 92.6 |
| ↳ JS assembly | 5.6 | 6.6 |
| ↳ Waiting for output writers after packaging | 14.6 | 16.2 |
| Parcel outside the timed phases | 9.3 | 10.0 |

The published binaries run locally without timers went from 1,427.3 to 645.9 ms for Rolldown and from 1,606.7 to 540.7 ms for Parcel. The speedups were about 2.2× and 3.0×. The Parcel samples include asset-graph outliers, so the table uses medians and the raw data preserves the ranges.

Both tools saved about 700 ms in scanning or asset-graph construction. Parcel saved another 405.7 ms in its parallel module pass, and Rolldown saved 37.8 ms across generation. That accounts for most of the difference in their scaling on this host. Parcel’s module-job timer includes preparation, tree shaking, code generation, and maps as well as SWC minification. Rolldown’s single-chunk minifier stayed at about 75 ms.

An earlier run with per-module timers counted 19,012 SWC calls. At one worker, those calls summed to about 313 ms during a 500 ms module pass. At 14 workers, they summed to about 442 ms across workers during a 90 ms module pass. The summed times overlap on different workers, so the module pass wall time is the measure of elapsed speedup. [Supplemental SWC measurements](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/measurements-uujl2D/results.json)

### The Tokio control

An early test varied Rayon while leaving Rolldown’s Tokio pool at its default. The resulting 1.13× Rolldown speedup measured the effect of Rayon in that setup. The later factorial test measures both pools independently.

| Rolldown Rayon workers | Tokio workers | Scan | Generate | CLI wall |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 985.9 ms | 220.9 ms | 1,412.4 ms |
| 1 | 14 | 275.8 ms | 227.2 ms | 716.5 ms |
| 14 | 1 | 973.0 ms | 180.7 ms | 1,350.5 ms |
| 14 | 14 | 267.4 ms | 183.1 ms | 650.9 ms |

Increasing Tokio accounts for most of the scan improvement. Increasing Rayon primarily helps generation here, with little change in the final chunk minifier.

### The one-shot CLI gap

At 14 workers, the roughly 99 ms difference outside the native timers accounts for most of the 123 ms difference between the timed CLIs. That residual includes process startup, configuration and binding work, and teardown outside the instrumented boundaries. A separate prestarted Node run constructed a fresh Rolldown bundle on each iteration with the same fixture config. It took a median **540 ms** through the API, including writing and closing the bundle, and produced the same JS as the published Rolldown CLI. The published Parcel binary took **541 ms** in the local stock CLI series.

### Source-map cost

In the earlier five-run map comparison on the M3 Max, switching off maps saved 74 ms for Rolldown and 20 ms for Parcel. The local gap narrowed by 54 ms.

| Setting | Rolldown CLI | Parcel CLI | Gap |
| --- | ---: | ---: | ---: |
| Maps on | 678 ms | 539 ms | 139 ms |
| Maps off | 604 ms | 519 ms | 85 ms |

A separate five-run Rolldown phase comparison saw 667 ms with maps and 609 ms without them. Generate went from 186 to 149 ms and the chunk-minifier span went from 77 to 63 ms. In the later native maps-on run, final map composition alone took about 5 ms. The map-setting difference warrants investigating map emission, joining, serialization, and writes as well as final composition.

### M3 Max to M5 Ultra

The local 1-to-14-worker experiment holds the host fixed. The published M5 Ultra result also changes the hardware and benchmark environment. Parcel’s full package-and-write phase took 117 ms on the M3 Max, so that phase has roughly half the time needed to explain the 239 ms drop from the local 528 ms build to the published 289 ms build, even if it became free. The M3 asset graph alone took 388 ms. With comparable builds, substantial savings therefore occur before packaging as well. A matched M5 phase run at both 14 and 30 Rayon workers would separate hardware differences from worker-count effects. [M5 benchmark setup](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/README.md)

### Timing and memory caveats

- Verbose tracing introduced enough log traffic at one Tokio worker to affect measurement. The final timing series uses coarse native timers with the per-module SWC timer disabled.
- Reading and hashing all artifacts between builds and moving a fixed output directory aside perturbed subsequent timings. A small control repeatedly returned Parcel’s 14-worker build to about 529 ms with a fresh destination and a light verification step. The final timing series keeps the destinations fresh and performs all artifact reads afterward.
- The published peak RSS gap motivates an allocation profile. Both tools retain ASTs in production. Parcel’s change to keep generated JS instead of a JS AST applies to development. Its release also uses chunked text and vectored writes, which are separate leads for allocation and I/O comparisons. [Parcel performance changes](https://github.com/parcel-bundler/parcel/pull/10393)

## Trade-offs and engineering implications

- **Parallel work has a cost.** Scheduling and coordination add overhead, and more workers keep ASTs, generated text, and maps live concurrently. The packager still has assembly and output work with dependencies between jobs. Larger graphs with independent modules offer more opportunity to use the workers.
- **Per-module minification changes what the optimizer sees.** Graph-level tree shaking still works. Cross-module inlining and constant folding require separate analysis when each SWC job sees one module. Module wrappers add code and runtime lookups, and repeated names can recover compressed bytes. The fixture measures emitted size and build time. The runtime impact would need its own measurement.
- **The first lever for the local one-shot timing gap is outside the timed native build.** A persistent Node process amortizes initialization across builds. A CLI improvement should separately measure Node and binding startup, config loading, and teardown before changing them.
- **For native work, use the phase budget.** If maps are optional, `output.sourcemap: false` provides a measured saving. With maps required, trace map creation and assembly before changing representation. Scan is the largest Rolldown phase, so measure resolve, parse, transform, and scope reconstruction within it. Reuse valid scope information where possible and preserve dead-branch pruning before dependency resolution.
- **A scope-hoisted pipeline can still parallelize module-local work.** An earlier minification pass changes cross-module folding and the treatment of code introduced by `renderChunk`. Any reparse shortcut needs to preserve plugin behavior, property mangling, source maps, module execution order, and live bindings. Compare changes on a real React app, a split-entry app, and a library. For split output, measure initial and route-transfer bytes, request count, and cache reuse alongside total output. [Split-entry fixture](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/scripts/generate.mjs)

## Follow-up on `react-dashboard`

Benchmark commit `9c1c3d6` adds a synthetic TypeScript and TSX dashboard with CSS Modules, 37 libraries, and 60 lazy routes including the initial overview. The published configuration uses Vite for the Rolldown-based build so it can bundle CSS and assets. The lockfile pins Vite 8.4.0, Rolldown 1.3.3, and Parcel 3.0.0-alpha.5. The benchmark feeds both tools a JS entry. [Benchmark commit](https://github.com/parcel-bundler/benchmarks/commit/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602) · [Vite config](https://github.com/parcel-bundler/benchmarks/blob/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602/vite.config.mjs)

| Metric | Parcel 3 | Vite with Rolldown |
| --- | ---: | ---: |
| Published M5 Ultra build | 417 ms | 1.33 s |
| Published M5 Ultra peak RSS, chart labels | 747.15 MB | 2.40 GB |
| Published total Brotli | 849.8 KiB | 778.6 KiB |
| Local M3 Max build, median | 863 ms | 1,398 ms |
| Local M3 Max peak RSS, median | 716 MiB | 2.30 GiB |
| Local raw output, excluding maps | 12.33 MB | 8.70 MB |
| Local total Brotli | 849.9 KiB | 778.6 KiB |
| Local JS chunks | 63 | 67 |

The local run used five interleaved fresh-process builds per command after warm-up, with the published settings and fresh destinations. A fixed-destination validation matched every emitted file between the published binaries and the timer builds for each tool. Vite took about 3.19× as long in the M5 chart and 1.62× as long locally. The total Brotli result reproduced within rounding noise. [Published chart](https://github.com/parcel-bundler/benchmarks/blob/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602/charts/react-dashboard.svg)

### Bytes fetched by the dashboard

The pinned commit includes a VM loader simulation that loads the overview, then measures 59 route navigations and a session through all routes. This starts from a JS entry, so HTML-linked styles and real network latency require separate measurement. The initial Vite trace included two CSS fetches. The initial Parcel trace fetched three JS files. [Simulator](https://github.com/parcel-bundler/benchmarks/blob/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602/scripts/simulate.mjs)

| Simulated metric | Parcel 3 | Vite with Rolldown |
| --- | ---: | ---: |
| Initial Brotli | 455.4 KiB | 371.5 KiB |
| Initial requests | 3 | 6 |
| Initial dependency discovery depth | 2 | 3 |
| Mean incremental route Brotli | 8.17 KiB | 8.08 KiB |
| Mean incremental route requests | 1.03 | 1.39 |
| Maximum incremental route Brotli | 95.6 KiB | 47.4 KiB |
| Full-session Brotli | 846.5 KiB | 777.1 KiB |
| Full-session requests | 63 | 70 |

On this workload, Vite’s smaller total also translates into fewer bytes on startup and over a full session. Parcel uses fewer requests and has a shallower startup dependency chain. Among canonical on-disk sources in the JS maps, 248 Parcel sources appeared in multiple chunks, and every Vite source appeared in a single chunk. Those counts establish repeated source contributions. Attributing the byte gap to duplication would require measuring the rendered code.

### Native phase comparison

| Local phase with timers | Parcel 3 | Vite with Rolldown |
| --- | ---: | ---: |
| CLI wall time | 859 ms | 1,345 ms |
| Asset graph or scan | 567 ms | 533 ms |
| Bundle layout or link | 32 ms | 137 ms |
| Package and write, or generate | 241 ms | 307 ms |
| Vite filesystem write | Included above | 39 ms |
| Time outside instrumented native build phases | 17 ms | 216 ms |

The stage boundaries differ. Parcel performs symbol work within its asset graph and writes bundles while packaging. Within Vite’s timed Rolldown build, another 114 ms fell outside the scan, link, generate, and filesystem-write timers. The local gap spans linking, generation, and time outside the native build. Vite ran 67 chunk-minification jobs, with a median longest job of 53 ms. The earlier single-chunk minification result describes a different workload. These measurements leave the individual cost of CSS transforms and plugin callbacks open.

The local Parcel asset graph alone exceeded the published 417 ms total. A matched M5 phase run would be needed to attribute the larger published gap. The local stage, byte, and request data are available below.

- [Dashboard timing samples and output totals](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-measurements-DdxdtX/results.json)
- [Parcel dashboard simulation](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-measurements-DdxdtX/parcel-stock-simulation.json)
- [Vite dashboard simulation](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-measurements-DdxdtX/vite-stock-simulation.json)

### Worker sensitivity on the M3 Max

A same-host sweep used the same dashboard configuration, native phase timers, and five interleaved runs per setting. CPU equivalents are the sum of user and system CPU time divided by wall time for each build.

| Tool | Rayon | Tokio | CLI wall | Scan or asset graph | Generate or package and write | Average CPU equivalents |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Vite | 8 | 8 | 1,313 ms | 514 ms | 307 ms | 5.3 |
| Vite | 14 | 8 | 1,310 ms | 516 ms | 307 ms | 5.6 |
| Vite | 8 | 21 | 1,350 ms | 539 ms | 311 ms | 5.6 |
| Vite | 14 | 14 | 1,320 ms | 535 ms | 303 ms | 5.9 |
| Vite | 14 | 21 | 1,334 ms | 535 ms | 305 ms | 5.9 |
| Vite | 14 | 30 | 1,341 ms | 535 ms | 308 ms | 5.9 |
| Parcel | 8 | — | 839 ms | 492 ms | 295 ms | 7.1 |
| Parcel | 14 | — | 853 ms | 578 ms | 232 ms | 11.5 |

Vite’s scan and generation times stayed close across the sweep. Linking took 135–142 ms, and 203–214 ms fell outside the timed native build. Raising worker counts increased aggregate CPU time without shortening wall time in this range. One separate V8 profile sampled the Node main thread as idle for roughly 1.10 seconds of a 1.51-second profile. That sample leaves the native scheduling and wait time to be attributed.

Parcel’s package-and-write phase gained 63 ms from 8 to 14 workers. Asset-graph time increased by 86 ms, offsetting that gain. The sweep held the physical machine fixed. The published M5 Vite result of 1.33 seconds falls inside the range of local stock Vite runs, so a matched M5 run with phase timers is still needed to measure hardware uplift.

Vite’s peak RSS was about 2.3 GiB on the 36 GiB host. The system swap-in and swap-out counters stayed fixed during the sweep. The data point to available parallel work and time outside those worker pools as the next places to investigate. A capacity increase would have more impact on a workload under active memory pressure.

- [Worker sweep timings and resource usage](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-worker-sweep-4JYR9G/results.json)
- [Supplemental Vite Node CPU profile](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-node-profile.6q5k1X/dashboard.cpuprofile)

### Where Vite spends time on the dashboard

Five interleaved fresh-process builds on the M3 Max used Vite 8.4.0, Rolldown 1.3.3 with Rust `Instant` phase timers, 14 Rayon workers, and 21 Tokio workers. A baseline build from the deeper probe and one from the JS hook probe each matched all 139 emitted files from a stock build byte for byte. The timings below are wall-clock medians from runs without Samply.

| Vite build phase | Median wall time | Largest measured costs |
| --- | ---: | --- |
| Scan | 519 ms | 502 ms inside the module loader loop, including the module tasks it waits for |
| Link | 138 ms | 50 ms for statement inclusion and 33 ms for binding imports and exports |
| Generate | 306 ms | 138 ms for render callbacks and overlapping chunk minification, 59 ms for chunk planning, 57 ms for instantiating chunks, and 31 ms for finalizing assets |
| `generateBundle` hooks | 103 ms | Vite import analysis and entry sourcemap rewriting |
| Filesystem output and scan cache merge | 52 ms | 41 ms writing output and 11 ms merging the cache |
| Outside Rolldown’s core build | ~204 ms | 87 ms before core entry and 117 ms after it returns |
| **Whole CLI build** | **1,323 ms** | |

**Scan.** Three 1 kHz, symbolicated Samply recordings showed module file reads and resolver filesystem metadata checks as the largest native hot paths. The blocking jobs spawned by `load_source` accumulated about 2.37 CPU-seconds per build in the samples, mostly under `open`. Vite's native resolver accumulated about 1.09 CPU-seconds, mostly under `lstat` through Oxc's symlink metadata lookup. Module AST analysis in `create_ecma_view` accumulated about 0.33 CPU-seconds. These inclusive sample weights accumulate across threads and can assign the interval before a sample to a stack caught at a syscall. The wall timer for scan is 519 ms. The separate hook report recorded 76,447 Vite resolver calls. [Samply summary](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-native-samples.n2kOej/summary.txt) · [Hook call counts](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/node_modules/.rolldown/report/dashboard-build-report.tT8Ra5/out/timing.md)

**Blocking workers.** The binding's default maximum is four. Holding Tokio and Rayon fixed, changing only `ROLLDOWN_MAX_BLOCKING_THREADS` yielded these medians across five runs per setting.

| Blocking worker limit | Scan wall | CLI wall | System CPU time |
| ---: | ---: | ---: | ---: |
| 2 | 570 ms | 1,383 ms | 2.81 s |
| 4 | 526 ms | 1,353 ms | 3.77 s |
| 8 | 578 ms | 1,391 ms | 5.27 s |
| 16 | 623 ms | 1,436 ms | 5.92 s |
| 32 | 706 ms | 1,532 ms | 7.16 s |

From four to 32 workers, scan added 180 ms and system CPU time nearly doubled. Link and generation stayed close. The filesystem-heavy scan gets more expensive with added read concurrency on this host. The sample stacks and worker sweep identify where scaling stalls. The precise kernel contention mechanism and the M5 Ultra phase split are still unmeasured.

**Source maps.** A second set of five interleaved builds timed the JS adapter around each `generateBundle` hook. Vite's `vite:build-import-analysis` took 82 ms, including 60 ms regenerating and serializing the entry chunk's map after edits for dynamic imports. With maps disabled, the hook took 15 ms. In the low-overhead phase runs, disabling maps reduced total wall time from 1,323 to 1,148 ms. Generation saved 62 ms, `generateBundle` saved 72 ms, and writes saved 33 ms. These figures come from an option change that removes sourcemap output.

**Shutdown.** The JS timings put the return from native core to `bundle.write()` completion below 1 ms, `bundle.close()` at 25 ms, and process exit another 92 ms later. The tail of the Samply profiles shows Node's N-API environment cleanup releasing native data, with mimalloc frees and resolver-cache destruction on the stacks. Those costs matter to fresh CLI builds.

**Minification.** Rolldown processed 67 chunk jobs, with a median longest job of 50 ms. Disabling full JS minification while retaining CSS minification left the JS cleanup and printing path active and gave a 1,337 ms median. The render/minify window fell by 13 ms and the larger outputs increased postprocessing and write time. The option test found no end-to-end savings.

Parcel took 567 ms in its local asset graph and about 292 ms across the rest of its 859 ms timed run. The equivalent time outside Vite's 519 ms scan was about 804 ms. The graph scopes differ. Locally the extra time is in the rest of the Vite build, including linking, output generation, source maps, and CLI lifecycle. Reducing file operations is the biggest scan optimization target. With maps required, the measured Vite-specific target is rewriting and serializing the entry map.

- [Detailed native and CLI phase timings, including both option tests](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-deep-measurements-IZQbNp/results.json)
- [JS hook and shutdown timings](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-hook-measurements-4pu1o5u6/results.json)
- [Blocking-worker sweep](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-blocking-sweep-tijxftaz/results.json)
- [Vite Samply recording](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-native-samples.n2kOej/profile.json.gz) · [Symbol table](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-native-samples.n2kOej/profile.json.syms.json)
- [Samply stack aggregation script](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-samply-hotspots.py)

### Standalone Rolldown dashboard build

The benchmark's existing standalone config externalizes CSS and SVG. Running that config emitted JS chunks with imports of the original styles and logo. The working standalone build used Rolldown 1.3.3 with a fixture-specific Lightning CSS 1.33.0 plugin to compile the eight CSS Modules and global stylesheet. Rolldown's `asset` module type emitted the logo. The plugin emitted one stylesheet and a small HTML entry that loads it up front. The Vite JS-entry benchmark emitted four stylesheets with its CSS chunking and loading pipeline. Both builds used JS minification, source maps, and Vite's output settings for comments, generated code, and top-level declarations. [Standalone config](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/rolldown-dashboard.config.mjs)

Chromium rendered the dashboard, applied the scoped sidebar styles, loaded the logo, and navigated from Overview to Customers, Reports, and Approvals. The benchmark VM simulator loaded the overview and all 59 subsequent routes. The 137 standalone output files matched byte for byte across a repeat CLI build, the Node API build, and the instrumented CLI build.

| Stock build on the M3 Max | Median wall | Range |
| --- | ---: | ---: |
| Vite CLI | 1,302 ms | 1,294–1,337 ms |
| Rolldown standalone CLI | 1,005 ms | 990–1,036 ms |
| Rolldown standalone Node API | 945 ms | 930–975 ms |
| Parcel 3 CLI | 847 ms | 831–1,306 ms |

Each row uses five interleaved fresh processes and fresh destinations after warm-up. The Rolldown cases used 14 Rayon workers, 21 Tokio workers, and four blocking workers. The API runner imports the standalone config directly and calls `bundle.write()` and `bundle.close()`. The standalone CLI saved 297 ms, or 23% of Vite's wall time, and finished 158 ms behind Parcel locally.

| Wall phase with native timers | Vite | Standalone Rolldown |
| --- | ---: | ---: |
| Scan | 517 ms | 429 ms |
| Link | 134 ms | 134 ms |
| Generate | 302 ms | 221 ms |
| Render hooks and minification within generate | 137 ms | 65 ms |
| `generateBundle` hooks | 102 ms | 2 ms |
| Filesystem write | 18 ms | 18 ms |

The matching release probe shows most of the reduction in scan, generation, and post-generation hooks. The render window includes overlapping hook and minifier work. Standalone uses the core resolver and one stylesheet, so this comparison measures a change in the production pipeline as well as the CLI.

| Dashboard output | Raw, excluding maps | Brotli, excluding maps | Sourcemaps, raw | JS chunks | Stylesheets |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standalone Rolldown | 8.70 MB | 776.6 KiB | 35.88 MB | 67 | 1 |
| Vite with Rolldown | 8.70 MB | 778.6 KiB | 36.12 MB | 67 | 4 |
| Parcel 3 | 12.33 MB | 849.7 KiB | 41.31 MB | 63 | 4 |

These sizes come from the same interleaved build set, with Brotli quality 11 applied per file. Standalone was 1.9 KiB smaller than Vite and 73.1 KiB smaller than Parcel after compression. The first standalone run kept about 929 KB of purity annotations that Vite strips. The table uses matched Rolldown output settings and includes the small HTML entry emitted by the standalone config.

Run from the benchmark checkout to reproduce the standalone build.

```sh
BENCH=react-dashboard ./node_modules/.bin/rolldown -c rolldown-dashboard.config.mjs
```

- [Built HTML entry](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-standalone-measurements-87jn4eob/standalone-cli-1/index.html)
- [Interleaved build and phase timings](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-standalone-measurements-87jn4eob/results.json) · [Output sizes for all three builds](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-standalone-measurements-87jn4eob/all-output-sizes.json)
- [Chromium verification](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-standalone-measurements-87jn4eob/browser.json) · [Route simulation](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-standalone-measurements-87jn4eob/simulation.json)

### Module-level versus chunk-level minification

Parcel 3 runs SWC on each wrapped module and assembles the results into a module table. Rolldown links and scope-hoists modules before running Oxc on each chunk. A larger minifier input can enable optimizations across the code it sees. Parcel's module tables call their wrappers through the runtime, so the larger input still contains those boundaries. [Parcel module optimizer](https://github.com/parcel-bundler/parcel/blob/v3.0.0-alpha.5/crates/js/src/packager/tree_shake.rs#L196) · [Rolldown chunk minifier](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown/src/stages/generate_stage/minify_chunks.rs#L79)

The test ran the same SWC minifier Parcel ships, `swc_ecma_minifier` 64.0.4, over the 63 already-emitted Parcel JS chunks. Chunk names, boundaries, CSS, and the logo stayed fixed. The full pass used the same ES2024 compression setting and disabled character-frequency ordering for mangled names as Parcel does in its module pass. It preserved classic-script globals. A printing-only control measured changes from SWC's code generator. Brotli quality 11 was applied per file, with source maps excluded.

| Parcel dashboard variant | Raw output | Brotli |
| --- | ---: | ---: |
| Production output | 12,326,613 B | 849.7 KiB |
| Reprint each chunk with SWC | 12,281,673 B | 848.5 KiB |
| Compress each chunk without mangling | 12,266,428 B | 846.0 KiB |
| Compress and mangle each chunk | 12,254,485 B | 845.7 KiB |

The full pass saved 72,128 raw bytes and 4.0 KiB Brotli. Standalone Rolldown was 776.6 KiB Brotli, so the pass recovered about 5.5% of the original gap. The benchmark simulator loaded the overview and all 59 navigations from the re-minified output. This measures the headroom left after Parcel's existing module pass at the same bundle layout.

An AST count found 25,606 module wrappers in Parcel's output. The wrapper syntax and module-table keys accounted for about 258 KB of raw text. Matching wrapper positions to Parcel's indexed sourcemaps found 245 mapped sources with byte-identical copies in multiple chunks, totaling about 254 KB of raw copies beyond the first. These counts describe the emitted structure. The corresponding compressed savings from changing linkage or layout depend on the replacement code and how each chunk compresses.

- [Chunk-pass measurements](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-chunk-pass-mp7n5K/results.json) · [Route simulation](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-chunk-pass-mp7n5K/full-simulation.json)
- [Wrapper and repeated-source counts](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-chunk-pass-mp7n5K/wrappers.json)
- [Pinned SWC chunk-pass helper](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-swc-chunk-pass.rs) · [Measurement runner](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/compare-dashboard-chunk-pass.mjs)

#### Deferring minification until after bundling

A second control skipped the built-in JS minification before applying the same SWC build to each emitted chunk. The Parcel probe skips SWC compression and mangling during module packaging. Production tree shaking, module wrappers, relative require IDs, CSS optimization, and AST hygiene still run. With the switch off, the probe matched all 135 production output files byte for byte. With it on, the module optimizer went from 25,483 calls to zero. Both variants emitted 63 chunks and identical non-JS assets. Comparing indexed sourcemaps by source lists matched 62 chunks exactly and found one additional `query-string/index.js` mapping in the remaining chunk.

Rolldown and Vite used `output.minify: false` and kept purity annotations in the intermediate JS. The native traces confirmed zero minification jobs for the dashboard chunks in both builds. The external pass used SWC 64.0.4 with the same compression and naming settings across all three builds and honored the classic-script or ESM semantics of each input. CSS and other assets passed through unchanged. Sizes use Brotli quality 11 per file and exclude map files.

| Dashboard build | Built-in minification, Brotli | Deferred SWC, Brotli | Deferred SWC, raw |
| --- | ---: | ---: | ---: |
| Parcel 3 | 849.6 KiB | 846.4 KiB | 12.26 MB |
| Standalone Rolldown | 776.6 KiB | 698.9 KiB | 8.20 MB |
| Vite with Rolldown | 778.6 KiB | 700.7 KiB | 8.20 MB |

Moving Parcel's SWC pass from module to chunk scope saved 3.2 KiB Brotli. For comparison, applying the same helper to its already-minified output gave 845.7 KiB. With a common chunk minifier, Parcel still emitted 147.5 KiB more than standalone Rolldown. The remaining comparison includes differences in linking, output format, and chunk layout. SWC reduced the scope-hoisted outputs by roughly 10% compared with their built-in results on this fixture.

All three SWC outputs passed the benchmark's full route simulation. The standalone result also rendered its logo, scoped styles, and sample lazy routes in Chromium.

- [Parcel probe patch](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/parcel-defer-js-minification.patch) · [Control and call counts](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/parcel-control.json) · [Mapped chunk memberships](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/mapped-chunk-membership.json)
- [Parcel sizes](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/swc-parcel.json) · [Standalone sizes](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/swc-rolldown.json) · [Vite sizes](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/parcel-dashboard-deferred-9y6pu5fd/swc-vite.json)
- [SWC helper](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/dashboard-swc-fresh-pass.rs) · [Shared measurement runner](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/parcel-vite-dashboard.JNioX7Vj3y/compare-deferred-dashboard-swc.mjs)

## Local evidence

The probe sources, scripts, and results below live in scratch space. The tables above preserve the measurements if the temporary files are cleared.

- [Native timing samples and summaries](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/measurements-TIXIcJ/results.json)
- [Native timing runner](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/compare-native-phases.mjs)
- [Fixed-destination output parity control](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/measurements-b4q2xo/results.json)
- [Rolldown phase probe](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/rolldown/crates/rolldown/src/phase_probe.rs)
- [Parcel phase probe](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-stages.kdrFlHVRkU/parcel/crates/core/src/phase_probe.rs)
- [Parcel emitted-code compression experiment](/private/var/folders/bp/xmc9rq6d7lg60ph7h4z6spzw0000gn/T/rolldown-parcel-council.CdCUy5jlqZ/council-compression-check.XNjklT/check.mjs)
