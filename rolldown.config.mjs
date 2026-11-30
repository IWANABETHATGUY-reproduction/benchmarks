import { defineConfig } from 'rolldown';
import { config, entries, outDir, platform, tsconfig } from './bench.config.mjs';

export default defineConfig({
  input: entries,
  // Rolldown no longer bundles CSS or emits assets; leave those imports in place.
  external: [/\.css$/, /\.svg$/],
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
