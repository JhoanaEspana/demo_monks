'use client'

import { products } from '@/lib/data/products'
import { ProductCard } from './ProductCard'

export function ProductGrid() {
    return (
        <section className='py-16' aria-labelledby='products-heading'>
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between mb-10'>
                    <div>
                        <h2 id='products-heading' className='text-4xl mb-2'>
                            Featured Products
                        </h2>
                        <p className='text-gray-600'>
                            Discover our handpicked selection
                        </p>
                    </div>
                </div>
                <ul
                    className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                    role='list'>
                    {products.map((product, index) => (
                        <li key={product.id} role='listitem'>
                            <ProductCard {...product} index={index} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
