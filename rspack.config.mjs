import { config, entries, outDir, platform, tsconfig } from './bench.config.mjs';

export default {
  mode: 'production',
  entry: entries,
  target: platform === 'node' ? 'node' : 'web',
  devtool: 'source-map',
  performance: false,
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
    tsConfig: tsconfig,
  },
  module: {
    parser: {
      ...(config.tolerantTypeReexports && { javascript: { typeReexportsPresence: 'tolerant' } }),
      // `import styles from './x.module.css'` (default export of class names).
      'css/auto': { namedExports: false },
    },
    rules: [
      { test: /\.css$/, type: 'css/auto' },
      { test: /\.svg$/, type: 'asset/resource' },
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          // Required by typeReexportsPresence: 'tolerant'.
          collectTypeScriptInfo: config.tolerantTypeReexports ? { typeExports: true } : undefined,
          jsc: {
            target: 'esnext',
            parser: { syntax: 'typescript', tsx: true },
            transform: { react: { runtime: 'automatic' } },
          },
        },
        type: 'javascript/auto',
      },
    ],
  },
  output: {
    path: outDir('rspack'),
    filename: '[name].js',
    clean: true,
  },
};
