'use client';

import { X, Trash2 } from 'lucide-react';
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
import { format } from 'date-fns';

type CartDrawerProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function CartDrawer({ isOpen, onOpenChange }: CartDrawerProps) {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const getImageUrl = (imageId: string) => {
    const image = PlaceHolderImages.find((img) => img.id === imageId);
    return image ? image.imageUrl : 'https://picsum.photos/seed/placeholder/100/100';
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] bg-background/90 backdrop-blur-md border-primary/20 flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl text-glow">
            Your Cart
          </SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4 pr-6">
              <div className="flex flex-col gap-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-start gap-4">
                    <Image
                      src={getImageUrl(item.imageId)}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="rounded-md border border-primary/20"
                    />
                    <div className="flex-grow">
                      <h3 className="font-headline text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.customization?.text && `Text: "${item.customization.text}"`}{' '}
                        {item.customization?.color && `Color: ${item.customization.color}`}
                      </p>
                      <p className="text-primary font-bold text-lg">${item.price.toFixed(2)}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            className="h-8 w-14 text-center"
                          />
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto flex-col gap-4">
               <div className="flex justify-between items-center font-headline text-xl">
                <span>Subtotal</span>
                <span className='text-glow'>${totalPrice.toFixed(2)}</span>
               </div>
              <Button
                size="lg"
                className="w-full font-headline text-lg gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow"
                onClick={() => {
                  onOpenChange(false);
                  window.location.href = '/checkout';
                }}
              >
                Checkout
              </Button>
              <Button variant="outline" className="w-full" onClick={clearCart}>
                Clear Cart
              </Button>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center">
            <h3 className="font-headline text-2xl text-muted-foreground">Your cart is empty.</h3>
            <p className="text-muted-foreground mt-2">Time to find your next favorite piece.</p>
            <SheetClose asChild>
                <Button variant="link" className="mt-4 text-primary">Continue Shopping</Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
