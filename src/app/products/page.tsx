import { Header } from '@/components/Header';
import { ProductGrid } from '@/components/ProductGrid';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our complete collection of premium products.',
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl mb-4">All Products</h1>
            <p className="text-gray-600 mb-8">
              Discover our complete collection of premium products
            </p>
          </div>
        </section>
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}

