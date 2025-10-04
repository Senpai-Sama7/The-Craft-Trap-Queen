import type {Metadata} from 'next';
import {Playfair_Display, Poppins, Source_Code_Pro, Orbitron} from 'next/font/google';
import './globals.css';
import {cn} from '@/lib/utils';
import {Toaster} from '@/components/ui/toaster';
import {CartProvider} from '@/components/cart-provider';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const fontHeadline = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-headline',
});

const fontBody = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
});

const fontCode = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-code',
});

const fontOrbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: 'Craft Trap Queen: Cyberpunk Edition',
  description: 'A modern, cinematic cyberpunk e-commerce platform.',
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
          fontBody.variable,
          fontCode.variable,
          fontOrbitron.variable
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
