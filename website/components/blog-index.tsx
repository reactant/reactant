import { Rss } from 'lucide-react';
import { PostCard } from '@/components/blog/post-card';
import { getPosts } from '@/lib/blog';
import { asset } from '@/lib/site';
import './blog/blog.css';

export function BlogIndex() {
  const posts = getPosts();
  // Published listings included the full articles, so old links point at
  // their headings. Each id goes on the first post that has it.
  const seen = new Set<string>();
  const anchors = posts.map((post) =>
    post.data.toc
      .map(({ url }) => url.slice(1))
      .filter((id) => {
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      })
  );
  return (
    <div className="page-width blog-page">
      <header className="blog-heading">
        <p className="section-eyebrow">Blog</p>
        <h1>
          Reactant <span className="text-gradient">blog</span>
        </h1>
        <p>Articles on the architecture and ideas behind Reactant.</p>
        {/* Feeds are files, so they skip client navigation. */}
        <a className="blog-feed" href={asset('/blog/rss.xml')}>
          <Rss aria-hidden="true" />
          Subscribe with RSS
        </a>
      </header>
      <div className="post-grid">
        {posts.map((post, index) => (
          <PostCard
            post={post}
            featured={index === 0}
            anchors={anchors[index]}
            key={post.url}
          />
        ))}
      </div>
    </div>
  );
}
