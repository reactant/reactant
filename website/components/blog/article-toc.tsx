'use client';

import {
  AnchorProvider,
  TOCItem,
  type TableOfContents,
} from 'fumadocs-core/toc';

export function ArticleToc({ toc }: { toc: TableOfContents }) {
  if (toc.length === 0) return null;
  return (
    <AnchorProvider toc={toc} single>
      <nav className="article-toc" aria-labelledby="article-toc-title">
        <p className="article-toc-title" id="article-toc-title">
          On this page
        </p>
        <ul>
          {toc.map((item) => (
            <li key={item.url} data-depth={item.depth}>
              <TOCItem href={item.url}>{item.title}</TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
