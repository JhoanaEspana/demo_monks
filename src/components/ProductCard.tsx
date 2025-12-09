'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import type { Product } from '@/lib/schemas/product.schema'
import { useIsMounted } from '@/hooks/useIsMounted'
import { IconButton } from '@/components/shared/IconButton'
import { StarRating } from '@/components/shared/StarRating'
import { t } from '@/lib/i18n'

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
    stock,
    inStock,
    index = 0,
}: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem)
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
    const isFavorite = useFavoritesStore((state) => state.isFavorite(id))
    const isMounted = useIsMounted()

    const product: Product = {
        id,
        title,
        price,
        image,
        category,
        rating,
        inStock,
        stock,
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
                href={`/products/${id}`}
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
                        <IconButton
                            icon={Heart}
                            variant="default"
                            onClick={handleToggleFavorite}
                            ariaLabel={
                                isMounted && isFavorite
                                    ? `Eliminar ${title} de favoritos`
                                    : `Añadir ${title} a favoritos`
                            }
                            isPressed={isMounted ? isFavorite : false}
                            className={`shadow-lg ${
                                isMounted && isFavorite ? '[&_svg]:fill-red-500 [&_svg]:text-red-500' : ''
                            }`}
                        />
                        <IconButton
                            icon={ShoppingCart}
                            variant="default"
                            onClick={handleAddToCart}
                            ariaLabel={`Añadir ${title} al carrito`}
                            className="shadow-lg"
                        />
                    </div>
                    <div className='absolute top-4 left-4'>
                        <span className='bg-black text-white px-3 py-1 rounded-full text-sm'>
                            {category}
                        </span>
                    </div>
                </div>
                <div className='space-y-2'>
                    <h3 className='text-lg font-medium'>{title}</h3>
                    <StarRating rating={rating} />
                    <p className='text-xl font-semibold'>${price}</p>
                </div>
            </Link>
        </motion.article>
    )
}
