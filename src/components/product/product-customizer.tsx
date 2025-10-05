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
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import {
  ShoppingCart,
  Check,
  ZoomIn,
  RotateCcw,
  Sparkles,
  Heart,
  Share2,
  Package,
  Truck,
  Shield,
} from 'lucide-react';

const colorPalettes = {
  basic: [
    { name: 'White', value: '#FFFFFF' },
    { name: 'Black', value: '#000000' },
    { name: 'Gold', value: '#D4AF37' },
    { name: 'Gray', value: '#808080' },
  ],
  vibrant: [
    { name: 'Red', value: '#FF6B6B' },
    { name: 'Teal', value: '#4ECDC4' },
    { name: 'Blue', value: '#45B7D1' },
    { name: 'Yellow', value: '#FED766' },
  ],
  earth: [
    { name: 'Rose', value: '#A87C7C' },
    { name: 'Brown', value: '#8C7853' },
    { name: 'Olive', value: '#708238' },
    { name: 'Chestnut', value: '#6B4226' },
  ],
};

const ProductCustomizer = ({ product }: { product: Product }) => {
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [selectedColor, setSelectedColor] = useState(colorPalettes.basic[0].value);
  const [selectedPalette, setSelectedPalette] = useState<keyof typeof colorPalettes>('basic');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageZoom, setImageZoom] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Track product view
  useEffect(() => {
    AnalyticsService.logProductView(product.id, product.name);
  }, [product.id, product.name]);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);

    // Log add to cart event
    AnalyticsService.logAddToCart(product.id, product.name, product.price, quantity);

    await new Promise(resolve => setTimeout(resolve, 300));

    addToCart(product, quantity, { text: customText, color: selectedColor });

    toast({
      title: "Added to Cart!",
      description: (
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-600" />
          <span>{quantity}x {product.name} added successfully</span>
        </div>
      ),
    });

    setIsAddingToCart(false);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: isWishlisted
        ? `${product.name} removed from your wishlist`
        : `${product.name} added to your wishlist`,
    });
  };

  const resetCustomization = () => {
    setCustomText('');
    setSelectedColor(colorPalettes.basic[0].value);
    setSelectedPalette('basic');
    setQuantity(1);
  };

  const currentColorInfo = Object.values(colorPalettes)
    .flat()
    .find(c => c.value === selectedColor);

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      {/* Product Image Preview */}
      <div className="space-y-4">
        <Card className="glassmorphism p-4 md:p-8 flex items-center justify-center relative group overflow-hidden">
          <div
            className="relative w-full max-w-md aspect-square transition-transform duration-300"
            style={{ transform: `scale(${imageZoom})` }}
          >
            {image && (
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
                data-ai-hint={image.imageHint}
                priority
              />
            )}
            {product.customizationOptions.text && customText && (
              <div
                className={cn(
                  "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 pointer-events-none text-3xl md:text-5xl font-bold text-center break-words font-headline animate-in fade-in zoom-in duration-500"
                )}
                style={{
                  color: selectedColor,
                  textShadow: `0 0 12px ${selectedColor}, 0 2px 4px rgba(0,0,0,0.5)`,
                  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
                }}
              >
                {customText}
              </div>
            )}
          </div>

          {/* Image Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 backdrop-blur-md bg-background/80"
              onClick={() => setImageZoom(zoom => Math.min(2, zoom + 0.25))}
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 backdrop-blur-md bg-background/80"
              onClick={() => setImageZoom(1)}
              disabled={imageZoom === 1}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>

          {/* Stock Badge */}
          <Badge
            variant="secondary"
            className="absolute top-4 left-4 backdrop-blur-md bg-background/80"
          >
            <Package className="w-3 h-3 mr-1" />
            In Stock
          </Badge>
        </Card>

        {/* Product Features */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="glassmorphism p-3 text-center">
            <Truck className="w-6 h-6 mx-auto mb-1 text-primary" />
            <p className="text-xs font-semibold">Free Shipping</p>
            <p className="text-xs text-muted-foreground">On orders $100+</p>
          </Card>
          <Card className="glassmorphism p-3 text-center">
            <Shield className="w-6 h-6 mx-auto mb-1 text-primary" />
            <p className="text-xs font-semibold">Secure</p>
            <p className="text-xs text-muted-foreground">SSL Encrypted</p>
          </Card>
          <Card className="glassmorphism p-3 text-center">
            <RotateCcw className="w-6 h-6 mx-auto mb-1 text-primary" />
            <p className="text-xs font-semibold">30 Day</p>
            <p className="text-xs text-muted-foreground">Returns</p>
          </Card>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <Badge variant="outline" className="mb-2">
                {product.category}
              </Badge>
              <h1 className="font-headline text-4xl lg:text-5xl text-glow leading-tight">
                {product.name}
              </h1>
            </div>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="outline"
                className={cn(
                  "transition-all",
                  isWishlisted && "bg-red-500/10 border-red-500 text-red-500"
                )}
                onClick={handleWishlist}
              >
                <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
              </Button>
              <Button size="icon" variant="outline">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <p className="text-muted-foreground mt-3 leading-relaxed">{product.description}</p>
          <div className="flex items-baseline gap-3 mt-6">
            <p className="font-headline text-4xl text-primary">${product.price.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground line-through">
              ${(product.price * 1.15).toFixed(2)}
            </p>
            <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
              Save 15%
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Customization Options */}
        <Card className="glassmorphism">
          <CardContent className="p-6 flex flex-col gap-6">
            {product.customizationOptions.text && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="custom-text" className="font-headline text-lg flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Custom Text
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {customText.length}/15
                  </span>
                </div>
                <Input
                  id="custom-text"
                  placeholder="Add your personalized text..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  maxLength={15}
                  className="bg-background/80 text-lg font-headline"
                />
                <p className="text-xs text-muted-foreground">
                  Preview your text on the product above
                </p>
              </div>
            )}

            {product.customizationOptions.colors && (
              <div className="space-y-3">
                <Label className="font-headline text-lg">Color Selection</Label>
                <div className="flex gap-2 mb-3">
                  {(Object.keys(colorPalettes) as Array<keyof typeof colorPalettes>).map((paletteName) => (
                    <Button
                      key={paletteName}
                      variant={selectedPalette === paletteName ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPalette(paletteName)}
                      className="capitalize"
                    >
                      {paletteName}
                    </Button>
                  ))}
                </div>
                <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="grid grid-cols-4 gap-3">
                  {colorPalettes[selectedPalette].map((color) => (
                    <div key={color.value} className="relative">
                      <RadioGroupItem value={color.value} id={color.value} className="sr-only" />
                      <Label
                        htmlFor={color.value}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:scale-105",
                          selectedColor === color.value
                            ? "border-primary gold-glow bg-primary/5"
                            : "border-muted hover:border-primary/50"
                        )}
                      >
                        <div
                          className="h-10 w-10 rounded-full border-2 border-white/30 shadow-lg"
                          style={{ backgroundColor: color.value }}
                        />
                        <span className="text-xs font-medium">{color.name}</span>
                        {selectedColor === color.value && (
                          <Check className="absolute top-1 right-1 w-4 h-4 text-primary" />
                        )}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {currentColorInfo && (
                  <p className="text-sm text-muted-foreground">
                    Selected: <span className="font-semibold text-foreground">{currentColorInfo.name}</span>
                  </p>
                )}
              </div>
            )}

            <div className="space-y-3">
              <Label htmlFor="quantity" className="font-headline text-lg">Quantity</Label>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    -
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-0 bg-transparent font-semibold"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    +
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetCustomization}
                  className="text-muted-foreground"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Total: <span className="font-bold text-primary text-lg">${(product.price * quantity).toFixed(2)}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            size="lg"
            className="flex-1 font-headline text-lg tracking-widest gold-glow hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-[1.02] group"
          >
            {isAddingToCart ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Adding...
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCustomizer;
