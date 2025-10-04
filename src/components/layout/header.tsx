'use client';

import Link from 'next/link';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { useCart } from '@/hooks/use-cart.tsx';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import Logo from '@/components/ui/logo';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import CartDrawer from '../cart-drawer';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#products', label: 'Products' },
  { href: '/admin-craft-trap', label: 'Admin' },
];

export default function Header() {
  const { cartCount, isCartOpen, setIsCartOpen, isCartInitialized } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 w-full glassmorphism">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-headline text-sm tracking-wider transition-colors hover:text-primary',
                   (pathname === link.href || (link.href === '/#products' && pathname.startsWith('/product'))) ? 'text-primary text-glow-primary' : 'text-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full hover:bg-primary/20"
            >
              <ShoppingCart className="h-6 w-6 text-primary" />
              {isCartInitialized && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-white neon-glow-accent">
                  {cartCount}
                </span>
              )}
              <span className="sr-only">Open cart</span>
            </Button>
            <div className="md:hidden">
              <Sheet
                open={isMobileMenuOpen}
                onOpenChange={setIsMobileMenuOpen}
              >
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/20">
                    <Menu className="h-6 w-6 text-primary" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="bg-background/90 backdrop-blur-sm border-primary/20">
                  <SheetHeader>
                    <Logo />
                  </SheetHeader>
                  <nav className="mt-8 flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="font-headline text-lg tracking-wider transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <CartDrawer isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}
