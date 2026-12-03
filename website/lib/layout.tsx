import { Brand } from '@/components/brand';
import { repository } from './site';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Brand /> },
    githubUrl: repository,
    links: [
      { text: 'Docs', url: '/docs' },
      { text: 'API', url: '/docs/api', active: 'nested-url' },
      { text: 'Examples', url: '/examples', active: 'nested-url' },
      { text: 'Blog', url: '/blog', active: 'nested-url' },
    ],
  };
}
