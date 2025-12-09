import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'StyleHub - Productos Premium y Estilo Excepcional',
    template: '%s | StyleHub',
  },
  description:
    'Descubre nuestra colección curada de productos premium. Desde moda hasta tecnología, encuentra todo lo que necesitas para expresarte.',
  keywords: ['moda', 'tecnología', 'productos premium', 'estilo', 'compras'],
  authors: [{ name: 'StyleHub' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://stylehub.com',
    siteName: 'StyleHub',
    title: 'StyleHub - Productos Premium y Estilo Excepcional',
    description:
      'Descubre nuestra colección curada de productos premium. Desde moda hasta tecnología, encuentra todo lo que necesitas para expresarte.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StyleHub - Productos Premium y Estilo Excepcional',
    description:
      'Descubre nuestra colección curada de productos premium. Desde moda hasta tecnología, encuentra todo lo que necesitas para expresarte.',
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

