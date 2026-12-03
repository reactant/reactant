import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  resolve: { dedupe: ['react', 'react-dom', 'react-redux'] },
  oxc: {
    decorator: { legacy: true, emitDecoratorMetadata: true },
    assumptions: { setPublicClassFields: true },
  },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    minify: 'oxc',
    lib: {
      entry: 'src/index.tsx',
      formats: ['es'],
      fileName: () => 'runtime.js',
    },
  },
});
