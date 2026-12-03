import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
} from 'fumadocs-mdx/config';
import { z } from 'zod';

export const guides = defineDocs({ dir: 'docs' });
export const api = defineDocs({ dir: '.cache/api' });
export const posts = defineDocs({
  dir: 'blog',
  docs: {
    schema: frontmatterSchema.extend({
      date: z.iso.date(),
      author: z.string(),
    }),
  },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
    },
    remarkNpmOptions: {
      persist: { id: 'package-manager' },
    },
  },
});
