import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const packages = readdirSync('packages').filter((name) =>
  existsSync(resolve('packages', name, 'index.ts'))
);

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: packages.map((name) => ({
      find: new RegExp(`^${name}$`),
      replacement: resolve('packages', name, 'src/index.ts'),
    })),
  },
  tsconfig:
    mode === 'define-fields'
      ? './scripts/vitest/define-fields.json'
      : './tsconfig.json',
  oxc: { target: mode === 'es2015' ? 'es2015' : 'es2021' },
  define: { __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production') },
  plugins: [
    {
      name: 'reactant-doc-examples',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('?doctest')) return;
        const blocks = [
          ...source.matchAll(/^ \* ```(?:ts|typescript)\n([\s\S]*?)^ \* ```/gm),
        ];
        if (blocks.length !== 1)
          throw new Error(`Expected one executable example in ${id}`);
        return blocks[0][1].replace(/^ \* ?/gm, '');
      },
    },
  ],
  test: {
    environment: 'jsdom',
    environmentOptions: { jsdom: { url: 'http://localhost/' } },
    globals: true,
    setupFiles: ['./scripts/vitest/setup.ts'],
    include: [
      mode === 'es2015'
        ? 'packages/*/test/**/*.es2015.ts'
        : 'packages/*/test/**/*.test.{ts,tsx}',
    ],
  },
}));
