import HeroSection from '@/components/home/hero-section';
import NewsletterSignup from '@/components/home/newsletter-signup';
import ProductShowcase from '@/components/home/product-showcase';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <HeroSection />
      <ProductShowcase />
      <NewsletterSignup />
    </div>
  );
}
