# Rolldown vs. Parcel 3: Benchmark Summary

> **Setup:** Parcel `3.0.0-alpha.5`, Rolldown `1.3.3`, and Vite `8.4.0` (where shown). All CLI timings include process startup and sourcemap generation; size totals exclude `.map` files.
> For raw runs, methodology, and scripts, see the [full report](rolldown-vs-parcel3-findings.md).

## TL;DR

1. **`react-10000` (1 giant chunk):** The gap shrinks by two-thirds on an M3 Max (**105 ms** vs. **347 ms** on M5 Ultra). Locally at 14 workers, most of the one-shot CLI gap (**99 of 123 ms**) is outside Rolldown's timed native build — not minification — though Parcel's parallel per-module packaging drives its bigger 1→14 worker speedup, and sourcemaps add **54 ms** to the gap. Attributing the full M5 Ultra gap still requires M5 phase timings.
2. **`react-dashboard` (67 chunks):** **Not** the same single-chunk minification bottleneck. Rolldown already minifies 67 chunks in parallel (longest job: **50 ms**), and disabling JS minification did not speed up Vite. Locally, **Vite overhead (297 ms)** and **sourcemaps (174 ms)** are the big levers; standalone Rolldown drops Vite's **1,302 ms** build to **1,005 ms** (vs. Parcel's **847 ms**).
3. **Module-level vs. chunk-level minification:** Parcel 3 can minify per module in parallel because it **removed scope hoisting** (keeping graph-level tree shaking). That scales well even on 1-chunk apps and compresses nicely on repetitive graphs (`react-10000`), but adds wrapper/lookup overhead and gives up cross-module folding — costing **73.1 KiB more Brotli** (and **3.63 MB more raw JS**) on `react-dashboard`.

---

## 1. `react-10000` (Single-Chunk Stress Test)

| Machine | Parcel 3 | Rolldown | Wall-Time Gap |
| :--- | ---: | ---: | ---: |
| M5 Ultra (published, 30 cores) | 289 ms | 636 ms | **347 ms** |
| M3 Max (local stock medians, 14 cores) | 541 ms | 646 ms | **105 ms** |

*Sources: [Published chart](https://github.com/parcel-bundler/benchmarks/blob/1ab88b6fb431c828236e67fcbe4d518b4db57c45/charts/react-10000.svg) · [Local phase timings](rolldown-vs-parcel3-findings.md#native-phase-timings-on-the-m3-max)*

**What actually drives the gap:**
- **One-shot CLI overhead dominates locally at 14 workers:** In the instrumented M3 Max run, **99 ms of the 123 ms** CLI gap sat *outside* the timed native phases (Node/CLI startup, config load, binding teardown). A prestarted Rolldown Node API build took **540 ms**, essentially tied with Parcel's **541 ms** stock CLI. ([CLI timing](rolldown-vs-parcel3-findings.md#the-one-shot-cli-gap))
- **Per-module packaging drives Parcel's worker scaling, not the whole 14-worker gap:** Going from 1 to 14 workers cut Parcel's per-module packaging (dependency lookup, tree shaking, SWC minification, codegen, and maps) from **498 ms to 93 ms**. Rolldown's single final chunk-minification job stayed flat near **75 ms**.
- **Sourcemaps add a real tax:** In a separate M3 Max test, disabling sourcemaps saved **74 ms** for Rolldown vs. **20 ms** for Parcel, narrowing that gap from **139 ms to 85 ms**. ([Sourcemap test](rolldown-vs-parcel3-findings.md#source-map-cost))
- **M5 Ultra still needs direct phase profiling:** Parcel's entire M3 package-and-write phase was **117 ms** — roughly half the **239 ms** drop between its instrumented M3 build and published M5 build — so the **347 ms** M5 gap cannot be pinned solely on packaging or maps without matched M5 phase timings. ([Cross-machine comparison](rolldown-vs-parcel3-findings.md#m3-max-to-m5-ultra))

---

## 2. `react-dashboard` (Multi-Chunk App)

On the M5 Ultra, the published benchmark compares Parcel (**417 ms**) against **Vite with Rolldown** (**1.33 s**) because Vite handles CSS Modules and asset emission. ([Published chart](https://github.com/parcel-bundler/benchmarks/blob/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602/charts/react-dashboard.svg) · [Vite config](https://github.com/parcel-bundler/benchmarks/blob/9c1c3d6fff6f3dc06b1332b9eb6d279a68293602/vite.config.mjs))

### Local M3 Max Comparison (Medians)

| Build | CLI Wall Time | Raw Output | Total Brotli |
| :--- | ---: | ---: | ---: |
| **Parcel 3** | **847 ms** | 12.33 MB | 849.7 KiB |
| **Standalone Rolldown** | **1,005 ms** | **8.70 MB** | **776.6 KiB** |
| **Vite with Rolldown** | 1,302 ms | 8.70 MB | 778.6 KiB |

*Sources: [Standalone benchmark & phases](rolldown-vs-parcel3-findings.md#standalone-rolldown-dashboard-build) · [Vite hook timings](rolldown-vs-parcel3-findings.md#where-vite-spends-time-on-the-dashboard)*

**Why this is different from `react-10000`:**
- **Chunk minification is *not* the bottleneck here:** Rolldown already runs **67 chunk minification jobs in parallel** (median longest job: **50 ms**). Setting `build.minify: false` in Vite kept Rolldown's chunk cleanup pass and saved only **13 ms** in rendering/minification — which was outweighed by **~14 ms** extra postprocessing and **~6 ms** extra disk writes from the larger output (**1.32 s → 1.34 s**). ([Option tests](rolldown-vs-parcel3-findings.md#where-vite-spends-time-on-the-dashboard))
- **Vite adds measurable overhead (-297 ms in standalone):** Switching to standalone Rolldown cut **297 ms** off Vite's wall time (leaving a **158 ms** gap to Parcel). Post-generation hooks dropped from **102 ms** in Vite to **2 ms** in standalone — **60 ms** of Vite's cost was import analysis rewriting the entry sourcemap. *(Note: standalone uses Rolldown's core resolver and a Lightning CSS plugin emitting 1 stylesheet up front, whereas Vite emits 4 stylesheets.)*
- **Sourcemaps remain expensive:** Disabling sourcemaps in Vite saved **174 ms** in a separate run.

---

## 3. Module-Level vs. Chunk-Level Minification

**Why Parcel 3 can minify per module:** Parcel 3 **removed scope hoisting** while keeping graph-level tree shaking. Because every module stays inside its own function scope, Parcel's app packager can optimize, mangle, and print each module independently across Rayon workers — even when outputting a single JS bundle. ([Parcel 3 migration guide](https://v3.parceljs.org/migration/parcel-2/#scope-hoisting) · [App packager](https://github.com/parcel-bundler/parcel/blob/v3.0.0-alpha.5/crates/js/src/packager/mod.rs#L145))

**How Rolldown differs:** Rolldown **scope-hoists** eligible modules into shared chunks first, then schedules one Oxc minification job per JS chunk. ([Rolldown scheduling](https://github.com/rolldown/rolldown/blob/v1.3.3/crates/rolldown/src/utils/render_chunks.rs#L78))

### Trade-Offs at a Glance

| Dimension | Per-Module (Parcel 3, no scope hoisting) | Per-Chunk (Rolldown, scope-hoisted) |
| :--- | :--- | :--- |
| **Parallelism** | Scales across cores even on **1-chunk** apps (`498 → 93 ms` on `react-10000`). | Parallelizes **across chunks** (67 jobs on `react-dashboard`), but 1-chunk apps expose 1 minifier job (`75 ms`). |
| **Cross-module optimization** | Minifier sees one wrapped module at a time; relies on graph-level tree shaking beforehand. | Shared scope exposes cross-module inlining, folding, and direct bindings to the minifier. |
| **Raw JS size & runtime** | Larger raw output due to module wrappers and runtime lookups (`6.12 vs. 5.71 MB` on `react-10000`; `12.33 vs. 8.70 MB` on `react-dashboard`). | Smaller raw output and no per-module wrapper/lookup indirection. |
| **Compressed size (Brotli)** | Can win on uniform, repetitive graphs via repeated local names and relative module IDs (**550.0 vs. 613.3 KiB** on `react-10000`). | Smaller on multi-chunk `react-dashboard` (**776.6 vs. 849.7 KiB**, `-73.1 KiB`). |

*Supporting experiments:*
- **`react-10000` compression check:** Replacing Parcel's relative module IDs and repeated resolver names erased its Brotli lead, confirming those encodings drove the `550.0 vs. 613.3 KiB` flip. ([Compression experiment](rolldown-vs-parcel3-findings.md#controlled-changes-to-parcels-emitted-js))
- **`react-dashboard` shared SWC test:** Deferring both tools' JS minification to the *same* post-bundle whole-chunk SWC pass saved Parcel only **3.2 KiB** (`849.6 → 846.4 KiB`), while shrinking standalone Rolldown's scope-hoisted chunks by **77.7 KiB** (`776.6 → 698.9 KiB`) — leaving Parcel **147.5 KiB larger** with each bundler's linking and chunk layout in place. ([Shared SWC test](rolldown-vs-parcel3-findings.md#deferring-minification-until-after-bundling))
