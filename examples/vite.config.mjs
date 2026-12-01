import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pages = readdirSync('.').filter((name) => name.endsWith('.html'));

export default defineConfig({
  base: './',
  server: { port: 7000 },
  resolve: { dedupe: ['react', 'react-dom', 'react-redux'] },
  oxc: {
    include: /\.[jt]sx?$/,
    exclude: /node_modules/,
    decorator: { legacy: true, emitDecoratorMetadata: true },
    assumptions: { setPublicClassFields: true },
  },
  worker: { format: 'es' },
  build: {
    rolldownOptions: { input: pages.map((name) => resolve(name)) },
  },
});
