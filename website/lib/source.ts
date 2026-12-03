import { loader } from 'fumadocs-core/source';
import { api, guides, posts } from 'fumadocs-mdx:collections/server';

export const docs = loader({
  baseUrl: '/docs',
  source: {
    guide: guides.toFumadocsSource(),
    reference: api.toFumadocsSource({ baseDir: 'api' }),
  },
});

export const blog = loader({
  baseUrl: '/blog',
  source: posts.toFumadocsSource(),
});

export const search = loader({
  baseUrl: '/',
  source: {
    guide: guides.toFumadocsSource({ baseDir: 'docs' }),
    reference: api.toFumadocsSource({ baseDir: 'docs/api' }),
    post: posts.toFumadocsSource({ baseDir: 'blog' }),
  },
});

export const categories = [
  ['getting-started', 'Getting started'],
  ['basic-tutorial', 'Tutorial'],
  ['advanced-guides', 'Advanced guides'],
  ['shared-app', 'Shared apps'],
  ['tooling', 'Tooling'],
  ['resources', 'Resources'],
] as const;
