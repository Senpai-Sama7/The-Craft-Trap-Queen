import { Button } from '../ui/button';
import { Input } from '../ui/input';

const NewsletterSignup = () => {
  return (
    <section className="w-full bg-card/60 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-5xl text-center text-glow-accent mb-4">
          Join The Uprising
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          Get insider access to new drops, exclusive mods, and transmissions from the underground.
        </p>
        <form className="max-w-md mx-auto flex gap-2">
          <Input
            type="email"
            placeholder="Enter your dataport ID (email)..."
            className="flex-grow bg-background/80 focus:ring-accent focus:border-accent"
          />
          <Button type="submit" className="font-headline tracking-widest neon-glow-accent hover:shadow-lg hover:shadow-accent/50 transition-shadow">
            Transmit
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;
