import type {Metadata} from 'next';
import { Montserrat, Lato } from 'next/font/google';
import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {CartProvider} from '@/components/cart-provider';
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
  title: 'Craft Trap Queen',
  description: 'High-end urban apparel and accessories.',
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
      >
        <CartProvider>
          <div className="relative flex min-h-dvh flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
