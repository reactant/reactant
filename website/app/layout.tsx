import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Provider } from '@/components/provider';
import { asset, siteDescription, siteUrl } from '@/lib/site';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Reactant', template: '%s | Reactant' },
  description: siteDescription,
  icons: { icon: asset('/img/favicon.ico') },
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
