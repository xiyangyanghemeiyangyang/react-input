import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    sourcemap: true,
    clean: true,
    injectStyle: false,
  },
  {
    entry: ['src/index.css'],
    format: ['esm'],
    dts: false,
    sourcemap: false,
    clean: false,
    injectStyle: false,
  },
]);
