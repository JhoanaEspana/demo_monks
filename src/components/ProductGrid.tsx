'use client'

import { useState, useMemo } from 'react'
import { products } from '@/lib/data/products'
import { ProductCard } from './ProductCard'
import { motion, AnimatePresence } from 'framer-motion'

export function ProductGrid() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null
    )

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(
            new Set(products.map((product) => product.category))
        )
        return uniqueCategories.sort()
    }, [])

    const filteredProducts = useMemo(() => {
        if (!selectedCategory) {
            return products
        }
        return products.filter(
            (product) => product.category === selectedCategory
        )
    }, [selectedCategory])

    return (
        <section className='py-16' aria-labelledby='products-heading'>
            <div className='container mx-auto px-4'>
                <div className='mb-10'>
                    <h2 id='products-heading' className='text-4xl mb-2'>
                        Productos Destacados
                    </h2>
                    <p className='text-gray-600 mb-6'>
                        Descubre nuestra selección de productos destacados
                    </p>

                    <div className='flex flex-wrap gap-3'>
                        <button
                            onClick={() => setSelectedCategory(null)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus-visible-ring ${
                                selectedCategory === null
                                    ? 'bg-black text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                            aria-pressed={selectedCategory === null}
                            aria-label='Mostrar todos los productos'>
                            Todos
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus-visible-ring ${
                                    selectedCategory === category
                                        ? 'bg-black text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                                aria-pressed={selectedCategory === category}
                                aria-label={`Filtrar por categoría ${category}`}>
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode='wait'>
                    <motion.ul
                        key={selectedCategory || 'all'}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                        role='list'>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product, index) => (
                                <li key={product.id} role='listitem'>
                                    <ProductCard {...product} index={index} />
                                </li>
                            ))
                        ) : (
                            <li className='col-span-full text-center py-12 text-gray-500'>
                                No se encontraron productos en esta categoría.
                            </li>
                        )}
                    </motion.ul>
                </AnimatePresence>
            </div>
        </section>
    )
}
