import { createFromSource } from 'fumadocs-core/search/server';
import { search } from '@/lib/source';

export const dynamic = 'force-static';

export const { staticGET: GET } = createFromSource(search, {
  buildIndex(page) {
    const { title, description, structuredData } = page.data;
    const excluded = new Set(
      page.type === 'reference'
        ? structuredData.headings
            .filter(({ id }) =>
              /^(defined-in|inherited-from|overrides)(-\d+)?$/.test(id)
            )
            .map(({ id }) => id)
        : []
    );
    return {
      id: page.url,
      url: page.url,
      title,
      description,
      structuredData: {
        headings: structuredData.headings.filter(({ id }) => !excluded.has(id)),
        contents: structuredData.contents.filter(
          ({ heading }) => !heading || !excluded.has(heading)
        ),
      },
    };
  },
});
