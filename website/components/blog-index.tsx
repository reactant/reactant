import { NotebookText } from 'lucide-react';
import Link from 'next/link';
import { blog } from '@/lib/source';

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}

export function BlogIndex() {
  const posts = [...blog.getPages()].sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );
  const anchors = new Set<string>();
  return (
    <div className="page-width inner-page">
      <header className="inner-heading">
        <h1>Reactant blog</h1>
        <p>Articles on the architecture and ideas behind Reactant.</p>
      </header>
      <div className="post-list">
        {posts.map((post) => (
          <Link href={post.url} className="post-link" key={post.url}>
            {/* Published blog listings previously included the full articles. */}
            {post.data.toc.map(({ url }) => {
              if (anchors.has(url)) return null;
              anchors.add(url);
              return (
                <span
                  className="post-anchor"
                  id={url.slice(1)}
                  key={url}
                  aria-hidden="true"
                />
              );
            })}
            <NotebookText aria-hidden="true" />
            <div>
              <time dateTime={post.data.date}>
                {formatDate(post.data.date)}
              </time>
              <h2>{post.data.title}</h2>
              {post.data.description && <p>{post.data.description}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
