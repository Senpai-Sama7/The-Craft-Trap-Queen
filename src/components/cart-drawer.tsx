'use client';

import { Trash2, Plus, Minus, ShoppingBag, Tag, TrendingUp, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useState, useMemo } from 'react';
import { products } from '@/lib/products';
import Link from 'next/link';

type CartDrawerProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function CartDrawer({ isOpen, onOpenChange }: CartDrawerProps) {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);

  const getImageUrl = (imageId: string) => {
    const image = PlaceHolderImages.find((img) => img.id === imageId);
    return image ? image.imageUrl : 'https://picsum.photos/seed/placeholder/100/100';
  };

  const handleRemoveItem = (itemId: string) => {
    setRemovingItemId(itemId);
    setTimeout(() => {
      removeFromCart(itemId);
      setRemovingItemId(null);
    }, 300);
  };

  const estimatedTax = totalPrice * 0.08;
  const estimatedShipping = totalPrice > 100 ? 0 : 9.99;
  const estimatedTotal = totalPrice + estimatedTax + estimatedShipping;

  const savings = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const originalPrice = item.price * 1.15;
      return acc + (originalPrice - item.price) * item.quantity;
    }, 0);
  }, [cartItems]);

  const recommendedProducts = useMemo(() => {
    if (cartItems.length === 0) return [];

    const cartCategories = new Set(cartItems.map(item => item.category));
    return products
      .filter(p => !cartItems.some(ci => ci.id === p.id) && cartCategories.has(p.category))
      .slice(0, 2);
  }, [cartItems]);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] bg-background/95 backdrop-blur-xl border-primary/20 flex flex-col p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-headline text-2xl text-glow flex items-center gap-2">
              <ShoppingBag className="w-6 h-6" />
              Shopping Cart
            </SheetTitle>
            {cartItems.length > 0 && (
              <Badge variant="secondary" className="text-sm px-3 py-1">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
              </Badge>
            )}
          </div>
          {totalPrice > 100 && (
            <div className="mt-2 p-2 rounded-lg bg-primary/10 border border-primary/20 flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-primary font-semibold">Free shipping unlocked!</span>
            </div>
          )}
          {totalPrice > 0 && totalPrice <= 100 && (
            <div className="mt-2 p-2 rounded-lg bg-muted/50 border border-muted flex items-start gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-muted-foreground mt-0.5" />
              <span className="text-muted-foreground">
                Add <span className="font-bold text-foreground">${(100 - totalPrice).toFixed(2)}</span> more for free shipping
              </span>
            </div>
          )}
        </SheetHeader>

        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow px-6">
              <div className="flex flex-col gap-4 pb-4">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn(
                      'flex items-start gap-4 p-3 rounded-lg border border-primary/10 bg-card/50 backdrop-blur-sm transition-all duration-300 animate-in fade-in slide-in-from-right-4',
                      removingItemId === item.id && 'opacity-0 translate-x-full'
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative group">
                      <Image
                        src={getImageUrl(item.imageId)}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-md border border-primary/20 transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
                        <Badge variant="secondary" className="text-xs">View</Badge>
                      </div>
                    </div>

                    <div className="flex-grow min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-headline text-base font-semibold truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.category}
                          </p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      {(item.customization?.text || item.customization?.color) && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {item.customization?.text && (
                            <Badge variant="outline" className="text-xs">
                              Text: {item.customization.text}
                            </Badge>
                          )}
                          {item.customization?.color && (
                            <Badge variant="outline" className="text-xs">
                              <div
                                className="w-3 h-3 rounded-full mr-1 border border-white/30"
                                style={{ backgroundColor: item.customization.color }}
                              />
                              {item.customization.color}
                            </Badge>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 hover:bg-primary/10"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 hover:bg-primary/10"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-primary">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${item.price.toFixed(2)} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Recommended Products */}
                {recommendedProducts.length > 0 && (
                  <div className="mt-4">
                    <Separator className="mb-4" />
                    <h4 className="font-headline text-sm text-muted-foreground mb-3 flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      You might also like
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {recommendedProducts.map((product) => {
                        const image = PlaceHolderImages.find((img) => img.id === product.imageId);
                        return (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={() => onOpenChange(false)}
                            className="group"
                          >
                            <div className="border border-primary/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all hover:-translate-y-1">
                              <div className="relative h-24 w-full">
                                <Image
                                  src={image?.imageUrl || ''}
                                  alt={product.name}
                                  fill
                                  className="object-cover group-hover:scale-110 transition-transform"
                                />
                              </div>
                              <div className="p-2">
                                <p className="text-xs font-semibold truncate">{product.name}</p>
                                <p className="text-xs text-primary font-bold">${product.price.toFixed(2)}</p>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="px-6 pb-6 mt-auto space-y-4 border-t border-primary/10 pt-4 bg-gradient-to-t from-background to-transparent">
              {/* Order Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Savings
                    </span>
                    <span>-${savings.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Est. Tax</span>
                  <span>${estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className={cn(estimatedShipping === 0 && 'text-green-600 font-semibold')}>
                    {estimatedShipping === 0 ? 'FREE' : `$${estimatedShipping.toFixed(2)}`}
                  </span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-headline text-lg">
                  <span>Total</span>
                  <span className="text-glow">${estimatedTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button
                  size="lg"
                  className="w-full font-headline text-lg gold-glow hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-[1.02] group"
                  onClick={() => {
                    onOpenChange(false);
                    window.location.href = '/checkout';
                  }}
                >
                  Proceed to Checkout
                  <Sparkles className="ml-2 w-5 h-5 group-hover:animate-pulse" />
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
            <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="font-headline text-2xl text-muted-foreground mb-2">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground mb-6">
              Time to find your next favorite piece
            </p>
            <SheetClose asChild>
              <Button variant="default" className="gold-glow">
                Continue Shopping
              </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
