'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/contexts/auth-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema, CheckoutInput } from '@/lib/validations';
import { OrdersService } from '@/lib/services/orders.service';
import { AnalyticsService } from '@/lib/services/analytics.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CreditCard, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerEmail: user?.email || '',
      customerName: user?.displayName || '',
      sameAsShipping: true,
      paymentMethod: 'card',
    },
  });

  useEffect(() => {
    if (cartItems.length === 0) {
      router.push('/');
    }
  }, [cartItems, router]);

  useEffect(() => {
    if (user) {
      setValue('customerEmail', user.email);
      if (user.displayName) {
        setValue('customerName', user.displayName);
      }
    }
  }, [user, setValue]);

  const subtotal = totalPrice;
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + tax + shipping;

  const onSubmit = async (data: CheckoutInput) => {
    setIsProcessing(true);

    try {
      // Log begin checkout
      AnalyticsService.logBeginCheckout(
        cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total
      );

      // Create order
      const order = await OrdersService.createOrder({
        userId: user?.id,
        customerEmail: data.customerEmail,
        customerName: data.customerName,
        items: cartItems.map((item) => ({
          productId: item.id,
          productName: item.name,
          productSlug: item.slug,
          quantity: item.quantity,
          price: item.price,
          customization: item.customization,
        })),
        subtotal,
        tax,
        shipping,
        total,
        status: 'pending',
        shippingAddress: data.shippingAddress,
        billingAddress: data.sameAsShipping ? data.shippingAddress : data.billingAddress,
        paymentMethod: data.paymentMethod,
        paymentStatus: 'pending',
      });

      // Log purchase
      await AnalyticsService.logPurchase(
        order.id,
        cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total,
        tax,
        shipping
      );

      // Clear cart
      clearCart();

      // Show success message
      toast({
        title: 'Order Placed Successfully!',
        description: `Your order #${order.id.slice(0, 8)} has been confirmed.`,
      });

      // Redirect to order confirmation
      router.push(`/orders/${order.id}`);
    } catch (error) {
      console.error('Checkout error:', error);
      toast({
        title: 'Checkout Failed',
        description: error instanceof Error ? error.message : 'An error occurred during checkout',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-headline text-4xl text-center text-glow mb-8">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            <Card className="glassmorphism">
              <CardHeader>
                <CardTitle className="font-headline">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customerEmail">Email *</Label>
                  <Input
                    id="customerEmail"
                    type="email"
                    {...register('customerEmail')}
                    className="bg-background/80"
                  />
                  {errors.customerEmail && (
                    <p className="text-sm text-destructive mt-1">{errors.customerEmail.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="customerName">Full Name *</Label>
                  <Input
                    id="customerName"
                    {...register('customerName')}
                    className="bg-background/80"
                  />
                  {errors.customerName && (
                    <p className="text-sm text-destructive mt-1">{errors.customerName.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="glassmorphism">
              <CardHeader>
                <CardTitle className="font-headline">Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Label htmlFor="shippingFullName">Full Name *</Label>
                    <Input
                      id="shippingFullName"
                      {...register('shippingAddress.fullName')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.fullName && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.fullName.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="shippingAddress1">Address Line 1 *</Label>
                    <Input
                      id="shippingAddress1"
                      {...register('shippingAddress.addressLine1')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.addressLine1 && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.addressLine1.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="shippingAddress2">Address Line 2</Label>
                    <Input
                      id="shippingAddress2"
                      {...register('shippingAddress.addressLine2')}
                      className="bg-background/80"
                    />
                  </div>
                  <div>
                    <Label htmlFor="shippingCity">City *</Label>
                    <Input
                      id="shippingCity"
                      {...register('shippingAddress.city')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.city && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.city.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="shippingState">State *</Label>
                    <Input
                      id="shippingState"
                      {...register('shippingAddress.state')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.state && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.state.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="shippingZipCode">ZIP Code *</Label>
                    <Input
                      id="shippingZipCode"
                      {...register('shippingAddress.zipCode')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.zipCode && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.zipCode.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="shippingCountry">Country *</Label>
                    <Input
                      id="shippingCountry"
                      {...register('shippingAddress.country')}
                      defaultValue="USA"
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.country && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.country.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="shippingPhone">Phone *</Label>
                    <Input
                      id="shippingPhone"
                      {...register('shippingAddress.phone')}
                      className="bg-background/80"
                    />
                    {errors.shippingAddress?.phone && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.shippingAddress.phone.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glassmorphism">
              <CardHeader>
                <CardTitle className="font-headline">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  defaultValue="card"
                  onValueChange={(value) => setValue('paymentMethod', value as any)}
                >
                  <div className="flex items-center space-x-2 p-3 rounded-md border border-primary/20 hover:bg-primary/5">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5" />
                      Credit / Debit Card
                    </Label>
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground mt-4">
                  Payment processing is secure and encrypted.
                </p>
              </CardContent>
            </Card>

            <Button
              onClick={handleSubmit(onSubmit)}
              disabled={isProcessing}
              size="lg"
              className="w-full font-headline text-lg tracking-widest gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                `Place Order - $${total.toFixed(2)}`
              )}
            </Button>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="glassmorphism sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
                <CardDescription>{cartItems.length} items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {cartItems.map((item) => {
                    const image = PlaceHolderImages.find((img) => img.id === item.imageId);
                    return (
                      <div key={`${item.id}-${JSON.stringify(item.customization)}`} className="flex gap-3">
                        <div className="relative w-20 h-20 rounded-md overflow-hidden border border-primary/20">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          {item.customization && (
                            <p className="text-xs text-muted-foreground">
                              {item.customization.text && `"${item.customization.text}" `}
                              {item.customization.color && `(${item.customization.color})`}
                            </p>
                          )}
                        </div>
                        <p className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    );
                  })}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {subtotal < 50 && (
                    <p className="text-xs text-muted-foreground">
                      Free shipping on orders over $50
                    </p>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between font-headline text-xl">
                  <span>Total</span>
                  <span className="text-glow">${total.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
