'use client';

import { useState, useMemo, useCallback } from 'react';
import { products, categories } from '@/lib/products';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { Search, SlidersHorizontal, Heart, ShoppingCart, Eye, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'name-asc' | 'name-desc';

const ProductCard = ({ product, index }: { product: (typeof products)[0]; index: number }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <div
      className="animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <Card
        className="group glassmorphism overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardHeader className="p-0 relative">
          <div className="relative h-60 w-full overflow-hidden">
            <Image
              src={image?.imageUrl || ''}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              data-ai-hint={image?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <Badge variant="secondary" className="absolute top-2 right-2 glassmorphism font-bold text-primary backdrop-blur-md">
              ${product.price.toFixed(2)}
            </Badge>

            {/* Wishlist button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              className={cn(
                'absolute top-2 left-2 p-2 rounded-full backdrop-blur-md transition-all duration-300',
                isWishlisted
                  ? 'bg-red-500/90 text-white'
                  : 'bg-white/20 text-white hover:bg-white/30'
              )}
              aria-label="Add to wishlist"
            >
              <Heart
                className={cn('w-4 h-4 transition-all', isWishlisted && 'fill-current')}
              />
            </button>

            {/* Quick action overlay */}
            <div
              className={cn(
                'absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-2 transition-all duration-300',
                isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
              )}
            >
              <Link href={`/products/${product.slug}`}>
                <Button
                  size="sm"
                  className="bg-primary/90 hover:bg-primary text-white backdrop-blur-md"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Quick View
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <Link href={`/products/${product.slug}`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <CardTitle className="font-headline text-xl truncate group-hover:text-primary transition-colors">
                  {product.name}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground/80 mt-2 line-clamp-2">
              {product.description}
            </p>
            {(product.customizationOptions.text || product.customizationOptions.colors) && (
              <div className="mt-3 flex gap-2">
                {product.customizationOptions.text && (
                  <Badge variant="outline" className="text-xs">
                    Custom Text
                  </Badge>
                )}
                {product.customizationOptions.colors && (
                  <Badge variant="outline" className="text-xs">
                    Color Options
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Link>
      </Card>
    </div>
  );
};

const ProductShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | (typeof categories)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<'all' | 'under-50' | '50-100' | 'over-100'>('all');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Filter by price range
    if (priceRange !== 'all') {
      filtered = filtered.filter((p) => {
        if (priceRange === 'under-50') return p.price < 50;
        if (priceRange === '50-100') return p.price >= 50 && p.price <= 100;
        if (priceRange === 'over-100') return p.price > 100;
        return true;
      });
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // featured - keep original order
        break;
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  const clearFilters = useCallback(() => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setPriceRange('all');
  }, []);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'All') count++;
    if (searchQuery) count++;
    if (priceRange !== 'all') count++;
    return count;
  }, [selectedCategory, searchQuery, priceRange]);

  return (
    <section id="products" className="w-full container mx-auto py-16 md:py-24 px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl md:text-5xl text-glow mb-4">
          The Collection
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Curated pieces that define your style. Explore the latest in urban fashion.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 h-12 bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-full md:w-[200px] h-12 bg-background/50 backdrop-blur-sm border-primary/20">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name-asc">Name: A to Z</SelectItem>
              <SelectItem value="name-desc">Name: Z to A</SelectItem>
            </SelectContent>
          </Select>

          {/* Price Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-auto h-12 bg-background/50 backdrop-blur-sm border-primary/20 gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Price Range</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={priceRange} onValueChange={(value) => setPriceRange(value as any)}>
                <DropdownMenuRadioItem value="all">All Prices</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="under-50">Under $50</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="50-100">$50 - $100</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="over-100">Over $100</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              {activeFiltersCount > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="w-full justify-start text-muted-foreground hover:text-foreground"
                  >
                    Clear all filters
                  </Button>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant={selectedCategory === 'All' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('All')}
            size="sm"
            className={cn(
              'rounded-full transition-all duration-300',
              selectedCategory === 'All' && 'gold-glow'
            )}
          >
            All
            <Badge variant="secondary" className="ml-2 bg-primary/20">
              {products.length}
            </Badge>
          </Button>
          {categories.map((category) => {
            const count = products.filter((p) => p.category === category).length;
            return (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                size="sm"
                className={cn(
                  'rounded-full transition-all duration-300',
                  selectedCategory === category && 'gold-glow'
                )}
              >
                {category}
                <Badge variant="secondary" className="ml-2 bg-primary/20">
                  {count}
                </Badge>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 text-center text-muted-foreground">
        Showing {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? 'product' : 'products'}
        {(searchQuery || selectedCategory !== 'All' || priceRange !== 'all') && (
          <button
            onClick={clearFilters}
            className="ml-2 text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredAndSortedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-headline text-2xl mb-2">No products found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search or filter criteria
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear all filters
          </Button>
        </div>
      )}
    </section>
  );
};

export default ProductShowcase;
