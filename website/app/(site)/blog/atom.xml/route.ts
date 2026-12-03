import { feed } from '@/lib/feed';

export const dynamic = 'force-static';
export function GET() {
  return feed('atom');
}
