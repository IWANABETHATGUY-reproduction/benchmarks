import { defineConfig } from 'rolldown';
import { config, entries, outDir, platform, tsconfig } from './bench.config.mjs';

export default defineConfig({
  input: entries,
  // Rolldown no longer bundles CSS; leave CSS imports in place.
  external: [/\.css$/],
  platform,
  tsconfig,
  shimMissingExports: !!config.tolerantTypeReexports,
  checks: { moduleLevelDirective: false },
  transform: {
    define: { 'process.env.NODE_ENV': '"production"' },
  },
  output: {
    dir: outDir('rolldown'),
    format: 'esm',
    minify: true,
    sourcemap: true,
    cleanDir: true,
  },
});
