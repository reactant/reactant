import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  test: { environment: 'jsdom' },
  server: { port: 7000 },
  resolve: {
    // Reactant 0.150.0 references an omitted copy of tslib in its ESM output.
    alias: [
      {
        find: /^(?:\.{1,2}\/)+node_modules\/tslib\/tslib\.es6\.js$/,
        replacement: 'tslib',
      },
    ],
  },
  oxc: {
    include: /\.[jt]sx?$/,
    exclude: /node_modules/,
    decorator: { legacy: true, emitDecoratorMetadata: true },
    assumptions: { setPublicClassFields: true },
  },
  worker: { format: 'es' },
});
