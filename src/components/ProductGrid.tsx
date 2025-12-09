'use client';

import { products } from '@/lib/data/products';
import { ProductCard } from './ProductCard';
import { Container } from '@/components/shared/Container';
import { Section } from '@/components/shared/Section';
import { t } from '@/lib/i18n';

export function ProductGrid() {
  return (
    <Section spacing="lg" ariaLabelledBy="products-heading">
      <Container>
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 id="products-heading" className="text-4xl mb-2">
              {t('product.featuredProducts')}
            </h2>
            <p className="text-gray-600">{t('product.handpickedSelection')}</p>
          </div>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {products.map((product, index) => (
            <li key={product.id} role="listitem">
              <ProductCard {...product} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
