import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/docs/page';
import { Card, Cards } from 'fumadocs-ui/components/card';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentComponents } from '@/components/mdx';
import { categories, docs } from '@/lib/source';
import { asset, repository } from '@/lib/site';

type Props = {
  params: Promise<{ slug?: string[] }>;
};

const legacyRouter = [
  'api',
  'reactant-router',
  'classes',
  'BaseReactantRouter',
];

const aliases = [
  [legacyRouter, ['api', 'reactant-router', 'classes', 'Router']],
  [
    ['shared-app', 'shared-app- isolated-state'],
    ['shared-app', 'shared-app-isolated-state'],
  ],
];

function getPage(slugs?: string[]) {
  const path = slugs?.join('/');
  const alias = aliases.find(([old]) => {
    const previousPath = old.join('/');
    return path === previousPath || path === encodeURI(previousPath);
  });
  return docs.getPage(alias?.[1] ?? slugs);
}

function findCategory(slugs: string[] = []) {
  if (slugs[0] !== 'category' || slugs.length !== 2) return;
  return categories.find(([key]) => key === slugs[1]);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (category) {
    const [, title] = category;
    const folder = docs
      .getPageTree()
      .children.find((node) => node.type === 'folder' && node.name === title);
    return (
      <DocsPage>
        <DocsTitle>{title}</DocsTitle>
        <DocsBody>
          <Cards>
            {folder?.type === 'folder' &&
              [folder.index, ...folder.children].map((entry) => {
                if (entry?.type !== 'page') return null;
                const page = docs.getPageByHref(entry.url)?.page;
                return (
                  <Card
                    key={entry.url}
                    href={entry.url}
                    title={entry.name}
                    description={page?.data.description}
                  />
                );
              })}
          </Cards>
        </DocsBody>
      </DocsPage>
    );
  }

  const page = getPage(slug);
  if (!page) notFound();
  const Content = page.data.body;
  const components = contentComponents(docs, page);
  const Heading = components.h4 ?? 'h4';
  const legacy = slug?.join('/') === legacyRouter.join('/');

  return (
    <DocsPage toc={page.data.toc} tableOfContent={{ style: 'clerk' }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <Content
          components={
            legacy
              ? {
                  ...components,
                  h4: (props) => (
                    <>
                      {props.id === 'overrides-2' && <span id="overrides-3" />}
                      <Heading {...props} />
                    </>
                  ),
                }
              : components
          }
        />
      </DocsBody>
      {page.type === 'guide' && (
        <EditOnGitHub
          href={`${repository}/edit/master/website/docs/${encodeURI(page.path)}`}
        />
      )}
    </DocsPage>
  );
}

export function generateStaticParams() {
  return [
    ...docs.generateParams('slug'),
    ...categories.map(([key]) => ({ slug: ['category', key] })),
    ...aliases.map(([slug]) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);
  if (category) return { title: category[1] };
  const page = getPage(slug);
  if (!page) notFound();
  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: asset(page.url as `/${string}`) },
  };
}
