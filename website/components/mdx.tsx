import type { LoaderConfig, LoaderOutput, Page } from 'fumadocs-core/source';
import defaults, { createRelativeLink } from 'fumadocs-ui/mdx';
import type { ComponentProps } from 'react';

export function contentComponents<C extends LoaderConfig>(
  source: LoaderOutput<C>,
  page: Page | C['page']
) {
  const Link = createRelativeLink(source, page);
  return {
    ...defaults,
    a({ href, ...props }: ComponentProps<'a'>) {
      // TypeDoc also emits relative Markdown paths without a leading "./".
      const relativeFile = href && /^[\w-][^:]*\.mdx?(#.*)?$/.test(href);
      return <Link {...props} href={relativeFile ? `./${href}` : href} />;
    },
  };
}
