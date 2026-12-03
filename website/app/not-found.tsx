import Link from 'next/link';
import { Brand } from '@/components/brand';

export default function NotFound() {
  return (
    <main className="page-width inner-page missing-page">
      <Link href="/">
        <Brand />
      </Link>
      <h1>Page not found</h1>
      <p className="text-fd-muted-foreground">
        This Reactant page may have moved.
      </p>
      <Link className="site-button" href="/docs">
        Browse the docs
      </Link>
    </main>
  );
}
