'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/lib/products';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { AnalyticsService } from '@/lib/services/analytics.service';

const colorPalettes = {
  basic: ['#FFFFFF', '#000000', '#D4AF37', '#808080'],
  vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FED766'],
  earth: ['#A87C7C', '#8C7853', '#708238', '#6B4226'],
};

const ProductCustomizer = ({ product }: { product: Product }) => {
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [selectedColor, setSelectedColor] = useState(colorPalettes.basic[0]);

  // Track product view
  useEffect(() => {
    AnalyticsService.logProductView(product.id, product.name);
  }, [product.id, product.name]);

  const handleAddToCart = () => {
    // Log add to cart event
    AnalyticsService.logAddToCart(product.id, product.name, product.price, quantity);

    addToCart(product, quantity, { text: customText, color: selectedColor });
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <Card className="glassmorphism p-4 md:p-8 flex items-center justify-center">
        <div className="relative w-full max-w-md aspect-square">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-contain"
              data-ai-hint={image.imageHint}
            />
          )}
          {product.customizationOptions.text && customText && (
            <div
              className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 pointer-events-none text-4xl font-bold text-center break-words font-headline"
              )}
              style={{ color: selectedColor, textShadow: `0 0 8px ${selectedColor}` }}
            >
              {customText}
            </div>
          )}
        </div>
      </Card>

      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-headline text-4xl lg:text-5xl text-glow">{product.name}</h1>
          <p className="text-muted-foreground mt-2">{product.description}</p>
          <p className="font-headline text-3xl text-primary mt-4">${product.price.toFixed(2)}</p>
        </div>

        <Card className="glassmorphism">
          <CardContent className="p-6 flex flex-col gap-6">
            {product.customizationOptions.text && (
              <div className="grid gap-2">
                <Label htmlFor="custom-text" className="font-headline text-lg">Custom Text</Label>
                <Input
                  id="custom-text"
                  placeholder="Add your text..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  maxLength={15}
                  className="bg-background/80"
                />
              </div>
            )}

            {product.customizationOptions.colors && (
              <div className="grid gap-2">
                <Label className="font-headline text-lg">Color</Label>
                <div className="flex flex-col gap-2">
                  {(Object.keys(colorPalettes) as Array<keyof typeof colorPalettes>).map((paletteName) => (
                    <RadioGroup key={paletteName} value={selectedColor} onValueChange={setSelectedColor} className="flex gap-2">
                       {colorPalettes[paletteName].map((color) => (
                        <RadioGroupItem key={color} value={color} id={color} className="sr-only" />
                       ))}
                       {colorPalettes[paletteName].map((color) => (
                         <Label key={`label-${color}`} htmlFor={color} className={cn(
                          "h-8 w-8 rounded-full border-2 cursor-pointer",
                          selectedColor === color ? "border-primary gold-glow" : "border-transparent"
                         )} style={{ backgroundColor: color }} />
                       ))}
                    </RadioGroup>
                  ))}
                </div>
              </div>
            )}
            
            <div className="grid gap-2">
              <Label htmlFor="quantity" className="font-headline text-lg">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-24 bg-background/80"
              />
            </div>
          </CardContent>
        </Card>

        <Button onClick={handleAddToCart} size="lg" className="w-full font-headline text-lg tracking-widest gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow">
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCustomizer;
