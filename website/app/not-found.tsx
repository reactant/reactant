import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Brand } from '@/components/brand';
import { LogoCube } from '@/components/logo-cube';
import './not-found.css';

const popular = [
  ['Installation', '/docs/getting-started/installation'],
  ['Concepts', '/docs/getting-started/concepts'],
  ['Examples', '/examples'],
  ['Blog', '/blog'],
] as const;

export default function NotFound() {
  return (
    <main className="missing-page">
      <header className="page-width missing-header">
        <Link href="/">
          <Brand />
        </Link>
      </header>
      <div className="page-width missing-body">
        {/* The zero is the logo cube. */}
        <div className="missing-code" aria-hidden="true">
          <span>4</span>
          <LogoCube className="missing-cube" />
          <span>4</span>
        </div>
        <p className="section-eyebrow">Error 404</p>
        <h1>Page not found</h1>
        <p className="missing-lede">
          No module is registered for this route. The page may have moved, or
          the link may be out of date.
        </p>
        <div className="missing-actions">
          <Link className="site-button" href="/docs">
            Browse the docs
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="site-button site-button-ghost" href="/">
            Back to home
          </Link>
        </div>
        <nav className="missing-links" aria-label="Popular pages">
          {popular.map(([text, href]) => (
            <Link href={href} key={href}>
              {text}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
