import { HomeLayout } from 'fumadocs-ui/layouts/home';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Brand } from '@/components/brand';
import { baseOptions } from '@/lib/layout';
import { repository } from '@/lib/site';
import './landing.css';

export default function SiteLayout({ children }: { children: ReactNode }) {
  const options = baseOptions();
  return (
    <HomeLayout
      {...options}
      // The navigation floats over the hero until the page scrolls.
      nav={{ ...options.nav, transparentMode: 'top' }}
      className="site-layout"
    >
      <div id="nd-page" tabIndex={-1}>
        {children}
      </div>
      <footer className="site-footer">
        <div className="page-width site-footer-inner">
          <Link href="/" aria-label="Reactant home">
            <Brand />
          </Link>
          <nav aria-label="Footer">
            <Link href="/docs">Documentation</Link>
            <Link href="/examples">Examples</Link>
            <a href={`${repository}/blob/master/LICENSE`}>MIT License</a>
          </nav>
        </div>
      </footer>
    </HomeLayout>
  );
}
