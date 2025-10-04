'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';
import { NewsletterService } from '@/lib/services/newsletter.service';
import { Loader2 } from 'lucide-react';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast({
        title: 'Email Required',
        description: 'Please enter your email address',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      await NewsletterService.subscribe(email);
      toast({
        title: 'Successfully Subscribed!',
        description: 'Thank you for joining our newsletter.',
      });
      setEmail('');
    } catch (error) {
      console.error('Newsletter subscription error:', error instanceof Error ? error.message : error);
      toast({
        title: 'Subscription Failed',
        description: error instanceof Error ? error.message : 'Please try again later',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full bg-card/60 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-5xl text-center text-glow mb-4">
          Join The List
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          Get exclusive access to new drops, special events, and style inspiration.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-2">
          <Input
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="flex-grow bg-background/80 focus:ring-primary focus:border-primary"
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="font-headline tracking-widest gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Subscribing...
              </>
            ) : (
              'Subscribe'
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;
