import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Provider } from '@/components/provider';
import { asset, siteDescription, siteUrl } from '@/lib/site';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Reactant', template: '%s | Reactant' },
  description: siteDescription,
  icons: {
    icon: [
      { url: asset('/img/favicon.ico'), sizes: 'any' },
      { url: asset('/img/favicon.svg'), type: 'image/svg+xml' },
    ],
    apple: asset('/img/apple-touch-icon.png'),
  },
  openGraph: {
    siteName: 'Reactant',
    type: 'website',
    title: 'Reactant',
    description: siteDescription,
    images: [
      {
        url: asset('/img/reactant-optics.jpg'),
        width: 1400,
        height: 788,
        alt: 'A glass hexagon with three illuminated nodes',
      },
    ],
  },
};

// Browser chrome matches the page background of each theme.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#060a14' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
