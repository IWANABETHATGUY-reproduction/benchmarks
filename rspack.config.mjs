import { entries, outDir } from './bench.config.mjs';

export default {
  mode: 'production',
  entry: entries,
  target: 'web',
  devtool: 'source-map',
  performance: false,
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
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
