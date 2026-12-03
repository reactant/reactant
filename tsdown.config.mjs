import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transform } from '@swc/core';
import { defineConfig } from 'tsdown';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const camelCase = (name) =>
  name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const globals = { react: 'React', 'react-dom': 'ReactDom' };

// Keep the published constructors subclassable by applications compiled to ES5.
// SWC emits legacy decorators and their runtime metadata before tsdown bundles JS.
const legacyClasses = {
  name: 'reactant-legacy-classes',
  transform: {
    filter: { id: /\.tsx?$/ },
    async handler(code, id) {
      return transform(code, {
        filename: id,
        swcrc: false,
        configFile: false,
        sourceMaps: true,
        jsc: {
          target: 'es5',
          parser: {
            syntax: 'typescript',
            tsx: id.endsWith('.tsx'),
            decorators: true,
          },
          transform: {
            legacyDecorator: true,
            decoratorMetadata: true,
            useDefineForClassFields: false,
            react: { runtime: 'classic' },
          },
        },
        module: { type: 'es6' },
      });
    },
  },
};

// Downlevel the final wrapper and keep minification from reintroducing ES2015 syntax.
const legacyUmd = {
  name: 'reactant-legacy-umd',
  renderChunk(code, chunk) {
    return transform(code, {
      filename: chunk.fileName,
      swcrc: false,
      configFile: false,
      isModule: false,
      sourceMaps: true,
      minify: true,
      jsc: {
        target: 'es5',
        minify: { compress: true, mangle: true },
      },
    });
  },
};

const variants = pkg.bin
  ? ['modules', 'cjs']
  : ['modules', 'esm', 'cjs', 'umd'];

export default defineConfig(
  variants.map((variant) => {
    const modules = variant === 'modules';
    const umd = variant === 'umd';
    const format = modules ? 'esm' : variant;
    return {
      name: `${pkg.name}-${variant}`,
      cwd: process.cwd(),
      entry: 'src/index.ts',
      format,
      platform: pkg.bin || format === 'cjs' ? 'node' : 'browser',
      target: 'es2015',
      outDir: modules ? 'dist/esm' : 'dist',
      clean: false,
      dts: false,
      sourcemap: true,
      unbundle: modules,
      root: 'src',
      globalName: umd ? camelCase(pkg.name) : undefined,
      banner: pkg.bin && !modules ? '#!/usr/bin/env node' : undefined,
      define: {
        __DEV__: umd ? 'false' : '(process.env.NODE_ENV !== "production")',
        ...(umd && { 'process.env.NODE_ENV': '"production"' }),
      },
      deps: {
        neverBundle: true,
        alwaysBundle: umd
          ? [
              'redux-persist/integration/react',
              ...(pkg.umdBundledDependencies ?? []),
              'isarray',
            ]
          : [],
      },
      inputOptions: {
        onwarn(warning, forward) {
          if (warning.code === 'UNRESOLVED_IMPORT')
            throw new Error(warning.message);
          forward(warning);
        },
      },
      outputOptions: {
        entryFileNames: modules ? '[name].js' : `index.${format}.js`,
        chunkFileNames: '[name].js',
        exports: 'named',
        paths: {
          'redux-persist/integration/react':
            'redux-persist/lib/integration/react.js',
        },
        globals: (id) => globals[id] ?? camelCase(id),
      },
      plugins: umd ? [legacyClasses, legacyUmd] : [legacyClasses],
      onSuccess: modules
        ? () =>
            writeFileSync(
              resolve('dist/esm/package.json'),
              JSON.stringify({ type: 'module', sideEffects: pkg.sideEffects }) +
                '\n'
            )
        : undefined,
    };
  })
);
