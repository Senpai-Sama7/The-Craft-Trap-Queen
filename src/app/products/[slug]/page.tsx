import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductCustomizer from '@/components/product/product-customizer';
import ScanLines from '@/components/ui/scan-lines';

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <ScanLines />
      <ProductCustomizer product={product} />
    </div>
  );
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}
