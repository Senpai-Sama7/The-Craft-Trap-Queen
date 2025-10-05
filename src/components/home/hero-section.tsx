'use client';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const Typewriter = ({ text, speed = 100 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      let i = 0;
      setDisplayedText('');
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
    return <span>{text}</span>;
  }

  return <span>{displayedText}</span>;
};


const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.5;
  const opacityValue = Math.max(0, 1 - scrollY / 500);

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center text-center overflow-hidden">
      {heroImage && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            transform: `translateY(${parallaxOffset}px)`,
            willChange: 'transform'
          }}
        >
          <Image
            src={heroImage.imageUrl}
            alt="Stylish urban fashion"
            fill
            sizes="100vw"
            className="object-cover scale-110"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80" />

      {/* Animated accent shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div
        className={`relative z-10 p-4 max-w-5xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ opacity: opacityValue }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium text-primary">New Collection Available</span>
        </div>

        <h1 className="font-headline text-5xl md:text-8xl lg:text-9xl text-white drop-shadow-2xl mb-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <Typewriter text="Style That Speaks." speed={80} />
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl text-white/90 font-body leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          Own your look with premium urban apparel. <br className="hidden md:block" />
          <span className="text-primary font-semibold">Authentically you.</span>
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <Link href="/#products">
            <Button
              size="lg"
              className="font-headline text-lg tracking-widest px-8 py-6 gold-glow hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 group"
            >
              Shop The Collection
              <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/#new-arrivals">
            <Button
              size="lg"
              variant="outline"
              className="font-headline text-lg tracking-widest px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300 hover:scale-105"
            >
              View New Arrivals
            </Button>
          </Link>
        </div>

        {/* Social proof badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/80 animate-in fade-in duration-1000 delay-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary text-sm font-bold">✓</span>
            </div>
            <span className="text-sm">Free Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary text-sm font-bold">✓</span>
            </div>
            <span className="text-sm">30-Day Returns</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary text-sm font-bold">✓</span>
            </div>
            <span className="text-sm">Premium Quality</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  );
};

export default HeroSection;
