import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { CartDrawer } from '@/components/cart-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Providers } from '@/components/providers';
import { WishlistDrawer } from '@/components/wishlist-drawer';
import './globals.css';

export const metadata: Metadata = {
  title: 'KierroX - Premium Textiles for Women & Kids',
  description: 'Discover beautiful, high-quality textiles for women and children. From elegant dresses to playful kids wear, find your perfect fabric at KierroX.',
  keywords: 'textiles, womens fashion, kids clothing, fabrics, organic cotton, sustainable fashion, KierroX',
  authors: [{ name: 'KierroX' }],
  openGraph: {
    title: 'KierroX - Premium Textiles for Women & Kids',
    description: 'Discover beautiful, high-quality textiles for women and children.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KierroX - Premium Textiles',
    description: 'Premium textiles for women and kids',
  },
  manifest: '/manifest.json',
  themeColor: '#FF3D68',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  // Optional: userScalable: false, themeColor: '#000000'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <CartDrawer />
          <WishlistDrawer />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
