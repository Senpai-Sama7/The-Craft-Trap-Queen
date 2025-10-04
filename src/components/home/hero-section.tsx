'use client';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const Typewriter = ({ text, speed = 100 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      let i = 0;
      setDisplayedText(''); // Reset text when it changes
      const intervalId = setInterval(() => {
        setDisplayedText((prev) => {
          if (i < text.length) {
            i++;
            return text.substring(0, i);
          }
          clearInterval(intervalId);
          return prev;
        });
      }, speed);

      return () => clearInterval(intervalId);
    }
  }, [text, speed, isMounted]);

  if (!isMounted) {
    return null;
  }

  return <span>{displayedText}</span>;
};


const HeroSection = () => {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center text-center overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt="Stylish urban fashion"
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/60 backdrop-brightness-75" />
      <div className="relative z-10 p-4">
        <h1 className="font-headline text-4xl md:text-7xl text-white drop-shadow-lg">
          <Typewriter text="Style That Speaks." />
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80 font-body">
          Own your look with premium urban apparel. Authentically you.
        </p>
        <div className="mt-8">
          <Link href="/#products">
            <Button size="lg" className="font-headline text-lg tracking-widest gold-glow hover:shadow-lg hover:shadow-primary/50 transition-shadow">
              Shop The Collection
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
