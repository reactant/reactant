import { HomeLayout } from 'fumadocs-ui/layouts/home';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Brand } from '@/components/brand';
import { GitHubIcon } from '@/components/github-icon';
import { baseOptions } from '@/lib/layout';
import { asset, repository, siteDescription } from '@/lib/site';
import './landing.css';

const footerLinks = [
  {
    title: 'Docs',
    links: [
      ['Installation', '/docs/getting-started/installation'],
      ['Concepts', '/docs/getting-started/concepts'],
      ['Shared apps', '/docs/shared-app'],
      ['API reference', '/docs/api'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Examples', '/examples'],
      ['Blog', '/blog'],
      ['RSS feed', '/blog/rss.xml'],
      ['FAQ', '/docs/resources/faq'],
    ],
  },
  {
    title: 'Project',
    links: [
      ['GitHub', repository],
      ['Issues', `${repository}/issues`],
      ['Releases', `${repository}/releases`],
      ['MIT License', `${repository}/blob/master/LICENSE`],
    ],
  },
];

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
          <div className="site-footer-brand">
            <Link href="/" aria-label="Reactant home">
              <Brand />
            </Link>
            <p>{siteDescription}</p>
            <a className="site-footer-github" href={repository}>
              <GitHubIcon />
              {repository.replace('https://github.com/', '')}
            </a>
          </div>
          <nav aria-label="Footer">
            {footerLinks.map(({ title, links }) => (
              <div key={title}>
                <p className="site-footer-title">{title}</p>
                <ul>
                  {links.map(([text, url]) => (
                    <li key={text}>
                      {/* Feeds are files, so they skip client navigation. */}
                      {url.startsWith('/') && !url.endsWith('.xml') ? (
                        <Link href={url}>{text}</Link>
                      ) : (
                        <a
                          href={
                            url.startsWith('/')
                              ? asset(url as `/${string}`)
                              : url
                          }
                        >
                          {text}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="page-width site-footer-bottom">
          <span>Released under the MIT License.</span>
          <span>Built with Next.js and Fumadocs.</span>
        </div>
      </footer>
    </HomeLayout>
  );
}
