'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import type { Product } from '@/lib/schemas/product.schema'
import { useIsMounted } from '@/hooks/useIsMounted'
import { getProductSlugById } from '@/lib/data/products'

interface ProductCardProps extends Product {
    index?: number
}

export function ProductCard({
    id,
    title,
    price,
    image,
    category,
    rating,
    index = 0,
}: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem)
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
    const isFavorite = useFavoritesStore((state) => state.isFavorite(id))
    const isMounted = useIsMounted()
    const slug = getProductSlugById(id) || String(id)
    const product: Product = {
        id,
        title,
        price,
        image,
        category,
        rating,
        inStock: true,
        stock: 0,
    }

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        addItem(product, 1)
    }

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault()
        toggleFavorite(product)
    }

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className='group'>
            <Link
                href={`/product/${slug}`}
                className='block cursor-pointer focus-visible-ring rounded-lg'
                aria-label={`Ver detalles de ${title}`}>
                <div className='relative overflow-hidden rounded-lg mb-4 bg-gray-100 aspect-square'>
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className='object-cover group-hover:scale-105 transition-transform duration-300'
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    />
                    <div className='absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity'>
                        <button
                            onClick={handleToggleFavorite}
                            className='bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors focus-visible-ring'
                            aria-label={
                                isMounted && isFavorite
                                    ? `Eliminar ${title} de favoritos`
                                    : `Añadir ${title} a favoritos`
                            }
                            aria-pressed={isMounted ? isFavorite : false}>
                            <Heart
                                className={`w-5 h-5 ${
                                    isMounted && isFavorite
                                        ? 'fill-red-500 text-red-500'
                                        : ''
                                }`}
                                aria-hidden='true'
                            />
                        </button>
                        <button
                            onClick={handleAddToCart}
                            className='bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors focus-visible-ring'
                            aria-label={`Añadir ${title} al carrito`}>
                            <ShoppingCart
                                className='w-5 h-5'
                                aria-hidden='true'
                            />
                        </button>
                    </div>
                    <div className='absolute top-4 left-4'>
                        <span className='bg-black text-white px-3 py-1 rounded-full text-sm'>
                            {category}
                        </span>
                    </div>
                </div>
                <div className='space-y-2'>
                    <h3 className='text-lg font-medium'>{title}</h3>
                    <div
                        className='flex items-center gap-2'
                        role='img'
                        aria-label={`Calificación: ${rating} de 5 estrellas`}>
                        <div className='flex items-center' aria-hidden='true'>
                            {[...Array(5)].map((_, i) => (
                                <span
                                    key={i}
                                    className={
                                        i < rating
                                            ? 'text-yellow-400'
                                            : 'text-gray-300'
                                    }>
                                    ★
                                </span>
                            ))}
                        </div>
                        <span className='text-sm text-gray-500 sr-only'>
                            Calificación: {rating} de 5
                        </span>
                        <span
                            className='text-sm text-gray-500'
                            aria-hidden='true'>
                            ({rating}.0)
                        </span>
                    </div>
                    <p className='text-xl font-semibold'>${price}</p>
                </div>
            </Link>
        </motion.article>
    )
}
