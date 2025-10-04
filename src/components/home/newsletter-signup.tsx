import { Button } from '../ui/button';
import { Input } from '../ui/input';

const NewsletterSignup = () => {
  return (
    <section className="w-full bg-card/60 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-5xl text-center text-glow mb-4">
          Join The List
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          Get exclusive access to new drops, special events, and style inspiration.
        </p>
        <form className="max-w-md mx-auto flex gap-2">
          <Input
            type="email"
            placeholder="Enter your email..."
            className="flex-grow bg-background/80 focus:ring-primary focus:border-primary"
          />
          <Button type="submit" className="font-headline tracking-widest gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;
