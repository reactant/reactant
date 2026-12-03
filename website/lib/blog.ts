import { blog } from '@/lib/source';

export type Post = ReturnType<typeof blog.getPages>[number];

/** Posts, newest first. */
export function getPosts() {
  return [...blog.getPages()].sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}

const wordsPerMinute = 220;

/** Minutes to read the prose of a post; code blocks are not counted. */
export function readingTime(post: Post) {
  const words = post.data.structuredData.contents.reduce(
    (count, { content }) => count + content.split(/\s+/).filter(Boolean).length,
    0
  );
  return Math.max(1, Math.round(words / wordsPerMinute));
}
