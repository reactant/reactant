import { contentComponents } from '@/components/mdx';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blog } from '@/lib/source';
import { asset } from '@/lib/site';
import { BlogIndex, formatDate } from '@/components/blog-index';

type Props = { params: Promise<{ slug: string[] }> };

const archives = ['archive', 'tags', 'tags/reactant'];
const isArchive = (slug: string[]) => archives.includes(slug.join('/'));

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  if (isArchive(slug)) return <BlogIndex />;
  const post = blog.getPage(slug);
  if (!post) notFound();
  const Content = post.data.body;

  return (
    <article className="page-width article-page">
      <header className="inner-heading">
        <Link className="article-back" href="/blog">
          Reactant blog
        </Link>
        <h1>{post.data.title}</h1>
        <div className="article-byline">
          <time dateTime={post.data.date}>{formatDate(post.data.date)}</time>
          <a href="https://github.com/unadlib">{post.data.author}</a>
        </div>
      </header>
      <div className="prose article-copy">
        <Content components={contentComponents(blog, post)} />
      </div>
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
