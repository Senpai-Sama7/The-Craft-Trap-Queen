import type {Metadata} from 'next';
import { Montserrat, Lato } from 'next/font/google';
import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {CartProvider} from '@/components/cart-provider';
import {AuthProvider} from '@/contexts/auth-context';
import {ErrorBoundary} from '@/components/error-boundary';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const fontHeadline = Montserrat({
  subsets: ['latin'],
  variable: '--font-headline',
});

const fontBody = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: {
    default: 'Craft Trap Queen | Premium Urban Apparel & Accessories',
    template: '%s | Craft Trap Queen'
  },
  description: 'High-end urban apparel and accessories. Customize your style with premium products, AI-powered design, and exclusive drops. Own your look with authenticity.',
  keywords: ['urban fashion', 'streetwear', 'custom apparel', 'accessories', 'high-end fashion', 'premium clothing'],
  authors: [{ name: 'Craft Trap Queen' }],
  creator: 'Craft Trap Queen',
  publisher: 'Craft Trap Queen',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002'),
  openGraph: {
    title: 'Craft Trap Queen | Premium Urban Apparel & Accessories',
    description: 'High-end urban apparel and accessories. Customize your style with premium products.',
    url: '/',
    siteName: 'Craft Trap Queen',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Craft Trap Queen - Premium Urban Fashion',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Craft Trap Queen | Premium Urban Apparel & Accessories',
    description: 'High-end urban apparel and accessories. Customize your style.',
    images: ['/og-image.jpg'],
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
    <html lang="en" className="dark">
      <head>
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased relative',
          fontHeadline.variable,
          fontBody.variable
        )}
        suppressHydrationWarning={true}
      >
        <ErrorBoundary>
          <AuthProvider>
            <CartProvider>
              <div className="relative flex min-h-dvh flex-col">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
              <Toaster />
            </CartProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
