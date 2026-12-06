import type { Metadata } from 'next';
import { Archivo, DM_Sans } from 'next/font/google';

import './globals.css';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Linkbase — One link for everything you make',
  description:
    'Put your videos, shop, posts and socials on a single page. Share it in your bio in under a minute.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
