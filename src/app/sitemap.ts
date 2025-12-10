import { MetadataRoute } from 'next';
import { products } from '@/lib/data/products';
import { getProductSlugById } from '@/lib/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls = products.map((product) => {
    const slug = getProductSlugById(product.id) || String(product.id);
    return {
      url: `https://stylehub.com/product/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    };
  });

  return [
    {
      url: 'https://stylehub.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://stylehub.com/products',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...productUrls,
  ];
}

