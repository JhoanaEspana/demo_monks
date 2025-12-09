import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'StyleHub - Premium Products & Exceptional Style',
    template: '%s | StyleHub',
  },
  description:
    'Discover our curated collection of premium products. From fashion to tech, find everything you need to express yourself.',
  keywords: ['fashion', 'tech', 'premium products', 'style', 'shopping'],
  authors: [{ name: 'StyleHub' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stylehub.com',
    siteName: 'StyleHub',
    title: 'StyleHub - Premium Products & Exceptional Style',
    description:
      'Discover our curated collection of premium products. From fashion to tech, find everything you need to express yourself.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StyleHub - Premium Products & Exceptional Style',
    description:
      'Discover our curated collection of premium products. From fashion to tech, find everything you need to express yourself.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

