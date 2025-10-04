'use client';

import { useState } from 'react';
import { products, categories } from '@/lib/products';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

const ProductCard = ({ product }: { product: (typeof products)[0] }) => {
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Link href={`/products/${product.slug}`}>
      <Card className="group glassmorphism overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
        <CardHeader className="p-0">
          <div className="relative h-60 w-full">
            <Image
              src={image?.imageUrl || ''}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={image?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
             <Badge variant="secondary" className='absolute top-2 right-2 glassmorphism font-bold text-primary'>${product.price.toFixed(2)}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="font-headline text-xl truncate">{product.name}</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

const ProductShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | (typeof categories)[number]>('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="w-full container mx-auto py-16 md:py-24 px-4 md:px-6">
      <h2 className="font-headline text-3xl md:text-5xl text-center text-glow-primary mb-4">
        The Arsenal
      </h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
        Browse our collection of high-tech gear, ready for your personal touch.
      </p>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        <Button
          variant={selectedCategory === 'All' ? 'default' : 'outline'}
          onClick={() => setSelectedCategory('All')}
          className={cn('rounded-full', selectedCategory === 'All' && 'neon-glow-primary')}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            className={cn('rounded-full', selectedCategory === category && 'neon-glow-primary')}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
