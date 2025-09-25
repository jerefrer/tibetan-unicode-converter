import { nodeResolve } from '@rollup/plugin-node-resolve';

export default [
  // UMD build for browsers
  {
    input: 'index.js',
    output: {
      file: 'dist/tibetan-unicode-converter.umd.js',
      format: 'umd',
      name: 'TibetanUnicodeConverter',
      exports: 'default'
    },
    plugins: [nodeResolve()]
  },
  // CommonJS build
  {
    input: 'index.js',
    output: {
      file: 'index.cjs',
      format: 'cjs',
      exports: 'default'
    },
    plugins: [nodeResolve()]
  }
];