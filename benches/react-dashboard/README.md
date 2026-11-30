# React dashboard

A synthetic enterprise operations dashboard with 60 lazy routes across 8 business domains, CSS Modules, and 37 common libraries, including React, TanStack Router, Zod, and Recharts.

Imported from [rspack's build-tools-performance](https://github.com/rspack-contrib/build-tools-performance) (`cases/react-dashboard`, MIT).

Run from the repository root:

```bash
node scripts/run.mjs --bench react-dashboard
node scripts/run.mjs --bench react-dashboard --tool rolldown
# Regenerate sources after manual edits or partial deletion
node benches/react-dashboard/generate.mjs --force
```

Standalone Rolldown compiles the fixture's CSS Modules with Lightning CSS and
emits one stylesheet. Its `index.html` links that stylesheet. The load simulation
starts from the JavaScript entry and measures requests initiated by that entry.

`src/generated/` is not committed; `scripts/run.mjs` runs `generate.mjs` before building (a no-op when the
generated sources are up to date).

- The fixture generates over 24,000 reachable application modules before timing
  and memory sampling; dependencies, declarations, CSS, and assets are excluded
  from this count. Edit `workload.mjs` or `generate.mjs` to change its size.
  Repeated panels reuse a shared CSS Module; global CSS provides the reset and
  theme variables.
- Generated panels include domain-specific records, validation, filtering,
  statistics, budget utilization, review alerts, and activity details.
- Approvals, procurement, and releases include a state-machine-driven approval
  workflow. Reports and forecasts provide revenue distributions, CSV downloads,
  shareable filters, and report presets stored in IndexedDB. Audit and
  notifications show a session activity log. The shell and workspaces include
  bundled English/Chinese translations.
- Additional libraries are used by these features: D3 Array/Scale for analytics,
  XState for approvals, Dexie for presets, Headless UI for report tabs,
  i18next/react-i18next for translations, query-string for report links, and
  Nano ID/mitt for activity identifiers and notifications.
- Startup loads only the overview route and waits for its data; production builds
  include all routes. Data is deterministic and requires no backend. This is a
  client-rendered SPA, not an SSR/RSC benchmark.

