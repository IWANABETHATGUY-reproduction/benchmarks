import { defineConfig } from 'rolldown';
import { entries, outDir } from './bench.config.mjs';

export default defineConfig({
  input: entries,
  platform: 'browser',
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
