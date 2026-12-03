import { blog } from './source';
import { asset, siteUrl } from './site';

export function feed(format: 'rss' | 'atom') {
  const escape = (value: string) =>
    value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const url = (path: string) => escape(siteUrl + asset(path as `/${string}`));
  const posts = [...blog.getPages()].sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );
  const title = 'Reactant blog';
  const description = 'Articles on the architecture and ideas behind Reactant.';
  const home = url('/blog/');
  const updated = new Date(posts[0].data.date);
  const header = '<?xml version="1.0" encoding="utf-8"?>';

  if (format === 'rss') {
    const items = posts.map(
      (post) => `<item>
      <title>${escape(post.data.title)}</title>
      <link>${url(`${post.url}/`)}</link>
      <guid>${url(`${post.url}/`)}</guid>
      <description>${escape(post.data.description ?? '')}</description>
      <pubDate>${new Date(post.data.date).toUTCString()}</pubDate>
    </item>`
    );
    return new Response(
      `${header}<rss version="2.0"><channel>
      <title>${title}</title><link>${home}</link><description>${description}</description>
      <lastBuildDate>${updated.toUTCString()}</lastBuildDate>
      ${items.join('')}
    </channel></rss>`,
      { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
    );
  }

  const entries = posts.map(
    (post) => `<entry>
    <title>${escape(post.data.title)}</title>
    <id>${url(`${post.url}/`)}</id>
    <link href="${url(`${post.url}/`)}" />
    <summary>${escape(post.data.description ?? '')}</summary>
    <updated>${new Date(post.data.date).toISOString()}</updated>
    <author><name>${escape(post.data.author)}</name></author>
  </entry>`
  );
  return new Response(
    `${header}<feed xmlns="http://www.w3.org/2005/Atom">
    <title>${title}</title><id>${home}</id><link href="${home}" />
    <updated>${updated.toISOString()}</updated>
    ${entries.join('')}
  </feed>`,
    { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } }
  );
}
