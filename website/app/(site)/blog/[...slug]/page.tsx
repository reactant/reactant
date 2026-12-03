import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleToc } from '@/components/blog/article-toc';
import { PostCard } from '@/components/blog/post-card';
import { PostCover } from '@/components/blog/post-cover';
import { BlogIndex } from '@/components/blog-index';
import { contentComponents } from '@/components/mdx';
import { formatDate, getPosts, readingTime } from '@/lib/blog';
import { asset } from '@/lib/site';
import { blog } from '@/lib/source';
import '@/app/prose.css';
import '@/components/blog/blog.css';

type Props = { params: Promise<{ slug: string[] }> };

const archives = ['archive', 'tags', 'tags/reactant'];
const isArchive = (slug: string[]) => archives.includes(slug.join('/'));

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  if (isArchive(slug)) return <BlogIndex />;
  const post = blog.getPage(slug);
  if (!post) notFound();
  const Content = post.data.body;
  const more = getPosts()
    .filter((other) => other.url !== post.url)
    .slice(0, 2);

  return (
    <article className="page-width article">
      <header className="article-header">
        <Link className="article-back" href="/blog">
          <ArrowLeft aria-hidden="true" />
          Reactant blog
        </Link>
        <h1>{post.data.title}</h1>
        {post.data.description && (
          <p className="article-lede">{post.data.description}</p>
        )}
        <div className="article-byline">
          <span className="article-avatar" aria-hidden="true">
            {post.data.author.charAt(0)}
          </span>
          <a href="https://github.com/unadlib">{post.data.author}</a>
          <span aria-hidden="true">·</span>
          <time dateTime={post.data.date}>{formatDate(post.data.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime(post)} min read</span>
        </div>
      </header>
      <PostCover seed={post.url} className="article-cover" />
      <div className="article-body">
        <div className="prose article-copy">
          <Content components={contentComponents(blog, post)} />
        </div>
        <aside className="article-aside">
          <ArticleToc toc={post.data.toc} />
        </aside>
      </div>
      {more.length > 0 && (
        <section className="article-more" aria-labelledby="article-more">
          <h2 className="section-eyebrow" id="article-more">
            Keep reading
          </h2>
          <div className="post-grid">
            {more.map((other) => (
              <PostCard post={other} level={3} key={other.url} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export function generateStaticParams() {
  return [
    ...blog.generateParams('slug'),
    ...archives.map((path) => ({ slug: path.split('/') })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (isArchive(slug))
    return { title: 'Blog', alternates: { canonical: asset('/blog/') } };
  const post = blog.getPage(slug);
  if (!post) notFound();
  return {
    title: post.data.title,
    description: post.data.description,
    alternates: { canonical: asset(post.url as `/${string}`) },
  };
}
