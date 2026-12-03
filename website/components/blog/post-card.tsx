import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { formatDate, readingTime, type Post } from '@/lib/blog';
import { PostCover } from './post-cover';

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="post-meta">
      <time dateTime={post.data.date}>{formatDate(post.data.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime(post)} min read</span>
    </p>
  );
}

export function PostCard({
  post,
  featured = false,
  level = 2,
  anchors = [],
}: {
  post: Post;
  featured?: boolean;
  level?: 2 | 3;
  /** Heading ids that old links to the blog index point at. */
  anchors?: string[];
}) {
  const Title = level === 2 ? 'h2' : 'h3';
  return (
    <Link
      className="post-card"
      href={post.url}
      data-featured={featured ? '' : undefined}
    >
      {anchors.map((id) => (
        <span className="post-anchor" id={id} key={id} aria-hidden="true" />
      ))}
      <PostCover seed={post.url} />
      <div className="post-card-body">
        <PostMeta post={post} />
        <Title>{post.data.title}</Title>
        {post.data.description && <p>{post.data.description}</p>}
        <span className="post-card-more">
          Read the article
          <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
